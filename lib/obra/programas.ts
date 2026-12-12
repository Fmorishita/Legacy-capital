// Comunicación por programa. Los datos de obra son los mismos; cambia cómo se cuentan.
// Beneficios del club: versión general en Legacy Capital y versión para médicos en Doctors Investment Club (aprobadas por Fran).

export type ProgramaId = "legacy" | "dic";

export type Programa = {
  id: ProgramaId;
  marca: string;
  sub: string;
  titulo: string;
  rangoK: string;
  rangos: string[];
  rangoNext: string;
  invitarBtn: string;
  invitar: (wa: string) => string;
  oppsH: string;
  oppsLead: string;
  beneficios?: { h: string; lead: string; items: { icon: string; h: string; p: string }[]; cta: string };
  asesorMsg: string;
  pie: string;
};

export const PROGRAMAS: Record<ProgramaId, Programa> = {
  legacy: {
    id: "legacy",
    marca: "Legacy Capital",
    sub: "Mi inversión",
    titulo: "Avance de tu casa",
    rangoK: "Tu rango como cliente",
    rangos: ["Member", "Insider", "Partner", "Embajador", "Founder"],
    rangoNext: "Recomienda a 2 personas para subir a <b>Insider</b>: cena de maridaje en Valle de Guadalupe.",
    invitarBtn: "Recomendar a alguien",
    invitar: (wa) => `Te recomiendo Legacy Capital: estoy invirtiendo en una casa con vista al mar en Ensenada y veo cada avance de la obra. Escríbele a Fran: ${wa}`,
    oppsH: "Oportunidades para clientes",
    oppsLead: "Como ya invertiste con nosotros, las ves primero y con apartado preferente.",
    beneficios: {
      h: "Beneficios del club de inversión",
      lead: "Pensado para quien tiene un negocio o un portafolio que atender: tú sigues con lo tuyo, nosotros cuidamos tu inversión.",
      items: [
        { icon: "cal", h: "Asesoría a tu ritmo", p: "Llamadas y visitas a obra cuando te acomode, entre juntas o en fin de semana." },
        { icon: "users", h: "Red de inversionistas", p: "Encuentros privados con empresarios e inversionistas que invierten en Baja California." },
        { icon: "key", h: "Acceso anticipado", p: "Nuevas preventas y terrenos para clientes antes de abrirlas al público." },
        { icon: "cam", h: "Obra sin perder tiempo", p: "Cada avance con fotos y video aquí, sin tener que pedirlo." },
      ],
      cta: "Hola Fran, soy cliente de Legacy Capital y quiero saber más de los beneficios del club.",
    },
    asesorMsg: "Hola Fran, tengo una pregunta sobre el avance de mi casa en la preventa con vista al mar.",
    pie: "Legacy Capital Real Estate",
  },
  dic: {
    id: "dic",
    marca: "Doctors Investment Club",
    sub: "by Legacy Capital",
    titulo: "Avance de tu casa · Doctors Investment Club",
    rangoK: "Tu rango en el club",
    rangos: ["Member", "Fellow", "Attending", "Embajador", "Chief"],
    rangoNext: "Invita a 2 colegas para subir a <b>Fellow</b>: cena de maridaje en Valle de Guadalupe.",
    invitarBtn: "Invitar a un colega",
    invitar: (wa) => `Doctor, te invito al Doctors Investment Club de Legacy Capital: estoy invirtiendo en una casa con vista al mar en Ensenada y veo cada avance de la obra desde mi celular. Escríbele a Fran: ${wa}`,
    oppsH: "Oportunidades para el club",
    oppsLead: "Los miembros del club las ven antes que nadie, con apartado preferente.",
    beneficios: {
      h: "Beneficios del club",
      lead: "Pensado para la agenda de un médico: tú atiendes pacientes, nosotros cuidamos tu patrimonio.",
      items: [
        { icon: "cal", h: "Asesoría a tu horario", p: "Llamadas y visitas a obra cuando sales de consulta o de guardia, incluso fines de semana." },
        { icon: "users", h: "Red de colegas", p: "Encuentros privados con otros médicos que invierten en Baja California." },
        { icon: "key", h: "Acceso anticipado", p: "Nuevas preventas y terrenos para el club antes de abrirlas al público." },
        { icon: "cam", h: "Obra sin perder tiempo", p: "Cada avance con fotos y video aquí, sin tener que pedirlo." },
      ],
      cta: "Hola Fran, soy miembro del Doctors Investment Club y quiero saber más de los beneficios.",
    },
    asesorMsg: "Hola Fran, soy miembro del Doctors Investment Club y tengo una pregunta sobre el avance de mi casa.",
    pie: "Doctors Investment Club · Legacy Capital Real Estate",
  },
};

export const programa = (id?: string): Programa => PROGRAMAS[id === "dic" ? "dic" : "legacy"];
