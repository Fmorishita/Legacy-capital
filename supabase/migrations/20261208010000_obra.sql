-- Portal del cliente (avance de obra) y panel para quien sube los avances.
-- Igual que la capacitación: el esquema obra no se expone por la API ni tiene políticas.
-- El único punto de entrada es public.obra_rpc(payload), que exige private.settings.obra_secret,
-- que solo conoce el servidor del sitio. Fotos y videos viven en el bucket público "obra";
-- el navegador solo puede subir dentro de una carpeta con un token de subida vigente.

create schema if not exists obra;
revoke all on schema obra from public, anon, authenticated;

create table obra.proyectos (
  id text primary key,
  nombre text not null,
  zona text not null,
  modelo text not null default '',
  entrega text not null default '',
  acceso_token text not null unique,
  etapa_actual int not null default 1,
  pct_etapa int not null default 0 check (pct_etapa between 0 and 100),
  actualizado_en timestamptz not null default now()
);

create table obra.etapas (
  proyecto text not null references obra.proyectos(id) on delete cascade,
  orden int not null,
  nombre text not null,
  peso int not null check (peso >= 0),
  fecha_plan text not null default '',
  primary key (proyecto, orden)
);

create table obra.avances (
  id uuid primary key default gen_random_uuid(),
  proyecto text not null references obra.proyectos(id) on delete cascade,
  etapa int not null,
  titulo text not null check (char_length(titulo) between 3 and 140),
  texto text not null default '' check (char_length(texto) <= 1200),
  fecha date not null default current_date,
  publicado boolean not null default true,
  autor text not null default '',
  creado_en timestamptz not null default now()
);
create index on obra.avances (proyecto, fecha desc);

create table obra.media (
  id uuid primary key default gen_random_uuid(),
  avance uuid not null references obra.avances(id) on delete cascade,
  tipo text not null check (tipo in ('foto', 'video')),
  ruta text not null,
  orden int not null default 0
);

create table obra.tokens_subida (
  token text primary key,
  expira timestamptz not null
);

do $$ declare t text; begin
  foreach t in array array['proyectos','etapas','avances','media','tokens_subida'] loop
    execute format('alter table obra.%I enable row level security', t);
    execute format('revoke all on obra.%I from public, anon, authenticated', t);
  end loop;
end $$;

-- ¿La carpeta de un archivo nuevo es un token de subida vigente? (lo usa la política del bucket)
create or replace function public.obra_token_ok(carpeta text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from obra.tokens_subida where token = carpeta and expira > now());
$$;
revoke all on function public.obra_token_ok(text) from public;
grant execute on function public.obra_token_ok(text) to anon, authenticated, service_role;

-- Datos de un proyecto para el portal (con o sin avances ocultos)
create or replace function obra.datos(p_id text, p_todo boolean)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'proyecto', (select to_jsonb(p) - 'acceso_token' from obra.proyectos p where p.id = p_id),
    'etapas', coalesce((select jsonb_agg(to_jsonb(e) - 'proyecto' order by e.orden) from obra.etapas e where e.proyecto = p_id), '[]'),
    'avances', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', a.id, 'etapa', a.etapa, 'titulo', a.titulo, 'texto', a.texto, 'fecha', a.fecha,
        'publicado', a.publicado, 'autor', a.autor,
        'media', coalesce((select jsonb_agg(jsonb_build_object('tipo', m.tipo, 'ruta', m.ruta) order by m.orden) from obra.media m where m.avance = a.id), '[]')
      ) order by a.fecha desc, a.creado_en desc)
      from obra.avances a where a.proyecto = p_id and (p_todo or a.publicado)
    ), '[]')
  );
$$;

create or replace function public.obra_rpc(payload jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  fn text := payload ->> 'fn';
  pid text;
  tok text;
  nuevo uuid;
  m jsonb;
  i int := 0;
begin
  if coalesce(payload ->> 'secret', '') <> coalesce((select value from private.settings where key = 'obra_secret'), '#') then
    raise exception 'prohibido';
  end if;

  if fn = 'portal' then
    select id into pid from obra.proyectos where acceso_token = payload ->> 'token';
    if pid is null then return jsonb_build_object('error', 'no_existe'); end if;
    return obra.datos(pid, false);

  elsif fn = 'login' then
    if encode(extensions.digest(coalesce(payload ->> 'codigo', ''), 'sha256'), 'hex')
       = (select value from private.settings where key = 'obra_panel_hash') then
      return jsonb_build_object('ok', true);
    end if;
    return jsonb_build_object('error', 'codigo');

  elsif fn = 'proyectos' then
    return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'nombre', nombre, 'acceso_token', acceso_token) order by nombre) from obra.proyectos), '[]');

  elsif fn = 'panel' then
    return obra.datos(payload ->> 'proyecto', true)
      || jsonb_build_object('acceso_token', (select acceso_token from obra.proyectos where id = payload ->> 'proyecto'));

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

-- Bucket público de fotos y videos de obra (lectura por URL; subida solo con token vigente)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('obra', 'obra', true, 52428800, array['image/jpeg','image/png','image/webp','image/heic','video/mp4','video/quicktime','video/webm'])
on conflict (id) do nothing;

create policy obra_subir on storage.objects for insert to anon
  with check (bucket_id = 'obra' and public.obra_token_ok((storage.foldername(name))[1]));

-- Proyecto inicial: preventa con vista al mar en El Sauzal. Etapas y pesos de referencia,
-- ajustables con el programa de obra del desarrollador.
insert into obra.proyectos (id, nombre, zona, modelo, entrega, acceso_token)
values ('punta-pacifico', 'Preventa con vista al mar', 'El Sauzal, Ensenada', 'Casa de un nivel con roof garden', 'Mediados de 2028',
        encode(extensions.gen_random_bytes(12), 'hex'))
on conflict (id) do nothing;

insert into obra.etapas (proyecto, orden, nombre, peso, fecha_plan) values
  ('punta-pacifico', 1, 'Urbanización y trazo', 10, ''),
  ('punta-pacifico', 2, 'Cimentación', 15, ''),
  ('punta-pacifico', 3, 'Muros y estructura', 25, ''),
  ('punta-pacifico', 4, 'Losa y roof garden', 15, ''),
  ('punta-pacifico', 5, 'Instalaciones', 10, ''),
  ('punta-pacifico', 6, 'Acabados', 20, ''),
  ('punta-pacifico', 7, 'Entrega de llaves', 5, 'Mediados de 2028')
on conflict do nothing;

-- Nota: private.settings.obra_secret (igual a OBRA_RPC_SECRET en Vercel) y obra_panel_hash
-- (sha256 del código de acceso al panel) se insertan fuera de esta migración.
