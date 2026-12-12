-- Programas: un mismo proyecto de obra se muestra con la comunicación de Legacy Capital
-- o de Doctors Investment Club, según el link (acceso) con que entra el comprador.
-- Los avances, fotos y etapas son los mismos para ambos.

create table obra.accesos (
  token text primary key check (token ~ '^[a-f0-9]{16,64}$'),
  proyecto text not null references obra.proyectos(id) on delete cascade,
  programa text not null check (programa in ('legacy', 'dic')),
  etiqueta text not null default '',
  creado_en timestamptz not null default now()
);
alter table obra.accesos enable row level security;
revoke all on obra.accesos from public, anon, authenticated;

-- El link que ya se compartió sigue funcionando como acceso Legacy
insert into obra.accesos (token, proyecto, programa, etiqueta)
select acceso_token, id, 'legacy', 'Compradores Legacy Capital' from obra.proyectos;

insert into obra.accesos (token, proyecto, programa, etiqueta)
select encode(extensions.gen_random_bytes(12), 'hex'), id, 'dic', 'Doctors Investment Club' from obra.proyectos;

create or replace function public.obra_rpc(payload jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  fn text := payload ->> 'fn';
  pid text;
  tok text;
  prog text;
  nuevo uuid;
  m jsonb;
  i int := 0;
begin
  if coalesce(payload ->> 'secret', '') <> coalesce((select value from private.settings where key = 'obra_secret'), '#') then
    raise exception 'prohibido';
  end if;

  if fn = 'portal' then
    select proyecto, programa into pid, prog from obra.accesos where token = payload ->> 'token';
    if pid is null then return jsonb_build_object('error', 'no_existe'); end if;
    return obra.datos(pid, false) || jsonb_build_object('programa', prog);

  elsif fn = 'login' then
    if encode(extensions.digest(coalesce(payload ->> 'codigo', ''), 'sha256'), 'hex')
       = (select value from private.settings where key = 'obra_panel_hash') then
      return jsonb_build_object('ok', true);
    end if;
    return jsonb_build_object('error', 'codigo');

  elsif fn = 'proyectos' then
    return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'nombre', nombre) order by nombre) from obra.proyectos), '[]');

  elsif fn = 'panel' then
    return obra.datos(payload ->> 'proyecto', true)
      || jsonb_build_object('programa', 'legacy',
           'acceso_token', (select acceso_token from obra.proyectos where id = payload ->> 'proyecto'),
           'accesos', coalesce((
           select jsonb_agg(jsonb_build_object('token', a.token, 'programa', a.programa, 'etiqueta', a.etiqueta) order by a.programa desc, a.creado_en)
           from obra.accesos a where a.proyecto = payload ->> 'proyecto'), '[]'));

  elsif fn = 'set_etapa' then
    update obra.proyectos set
      etapa_actual = (payload ->> 'etapa')::int,
      pct_etapa = greatest(0, least(100, (payload ->> 'pct')::int)),
      actualizado_en = now()
    where id = payload ->> 'proyecto'
      and exists (select 1 from obra.etapas e where e.proyecto = payload ->> 'proyecto' and e.orden = (payload ->> 'etapa')::int);
    return jsonb_build_object('ok', found);

  elsif fn = 'token_subida' then
    delete from obra.tokens_subida where expira < now() - interval '1 day';
    tok := encode(extensions.gen_random_bytes(18), 'hex');
    insert into obra.tokens_subida values (tok, now() + interval '3 hours');
    return jsonb_build_object('token', tok);

  elsif fn = 'crear_avance' then
    tok := payload ->> 'token';
    if not exists (select 1 from obra.tokens_subida where token = tok and expira > now()) then
      return jsonb_build_object('error', 'token');
    end if;
    insert into obra.avances (proyecto, etapa, titulo, texto, fecha, publicado, autor)
    values (payload ->> 'proyecto', (payload ->> 'etapa')::int, payload ->> 'titulo', coalesce(payload ->> 'texto', ''),
            coalesce((payload ->> 'fecha')::date, current_date), coalesce((payload ->> 'publicado')::boolean, true), coalesce(payload ->> 'autor', ''))
    returning id into nuevo;
    for m in select * from jsonb_array_elements(coalesce(payload -> 'media', '[]')) loop
      if split_part(m ->> 'ruta', '/', 1) <> tok then raise exception 'ruta'; end if;
      insert into obra.media (avance, tipo, ruta, orden) values (nuevo, m ->> 'tipo', m ->> 'ruta', i);
      i := i + 1;
    end loop;
    return jsonb_build_object('id', nuevo);

  elsif fn = 'publicar' then
    update obra.avances set publicado = (payload ->> 'publicado')::boolean where id = (payload ->> 'id')::uuid;
    return jsonb_build_object('ok', found);

  elsif fn = 'borrar' then
    return jsonb_build_object('rutas', coalesce((
      with d as (delete from obra.avances where id = (payload ->> 'id')::uuid returning id)
      select jsonb_agg(m.ruta) from obra.media m where m.avance in (select id from d)
    ), '[]'));
  end if;

  return jsonb_build_object('error', 'fn');
end $$;

revoke execute on all functions in schema obra from public, anon, authenticated;
revoke all on function public.obra_rpc(jsonb) from public;
revoke execute on function public.obra_rpc(jsonb) from authenticated;
grant execute on function public.obra_rpc(jsonb) to anon, service_role;
comment on function public.obra_rpc(jsonb) is 'Portal de obra: expuesta a anon a propósito; exige private.settings.obra_secret, que solo conoce el servidor del sitio.';
