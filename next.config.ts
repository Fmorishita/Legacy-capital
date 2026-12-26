import type { NextConfig } from "next";

/** [ruta, utm_source, utm_medium, utm_campaign] — ver README, sección "Links por canal". */
const SHORT_LINKS: [string, string, string, string][] = [
  ["/ig", "instagram", "bio", "legacy_capital"],
  ["/fran", "instagram", "bio", "fran_morishita"],
  ["/fb", "facebook", "pagina", "legacy_capital"],
  ["/wa", "whatsapp", "perfil", "fran_personal"],
];

/** [link corto, página] de cada oportunidad; deben coincidir con `short` y `path` en lib/oportunidades. */
const OPPORTUNITY_LINKS: [string, string][] = [
  ["/sancarlos", "/oportunidades/casa-san-carlos"],
  ["/en/sancarlos", "/en/opportunities/san-carlos-home"],
  ["/valle", "/oportunidades/lote-valle-de-guadalupe"],
  ["/en/valle", "/en/opportunities/valle-de-guadalupe-lot"],
  ["/vistamar", "/oportunidades/terrenos-vista-al-mar"],
  ["/en/vistamar", "/en/opportunities/ocean-view-lots"],
  // Índice de todas las oportunidades
  ["/indice-propiedades", "/oportunidades"],
  ["/%C3%ADndice-propiedades", "/oportunidades"],
  ["/en/properties-index", "/en/opportunities"],
  // Casas y departamentos con entrega inmediata (página del sitio, también en el índice)
  ["/estrena", "/entrega-inmediata"],
  ["/en/estrena", "/en/move-in-ready"],
];

const nextConfig: NextConfig = {
  experimental: {
    // 404 con marca para rutas inexistentes (el sitio tiene dos layouts raíz: es / en)
    globalNotFound: true,
    // Tareas de la capacitación con archivo adjunto (máx. 4 MB)
    serverActions: { bodySizeLimit: "5mb" },
  },
  // Tipografías del certificado PDF
  outputFileTracingIncludes: { "/capacitacion/certificado/pdf": ["./lib/cap/fonts/*.ttf"] },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
    remotePatterns: [{ protocol: "https", hostname: "lpdqksuvccsocntditik.supabase.co" }],
  },
  poweredByHeader: false,
  async redirects() {
    // Links cortos para cada canal: llegan a la portada con UTM, y el lead (correo y Supabase), Clarity
    // y Vercel Analytics registran de dónde vino. Temporales (307) para poder cambiar los UTM después.
    const short = SHORT_LINKS.map(([path, source, medium, campaign]) => ({
      source: path,
      destination: `/?utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}`,
      permanent: false,
    }));
    // El dominio oficial es legacycapitalmx.com: los .vercel.app de producción redirigen ahí
    // (los previews de ramas, con otro host, no se tocan).
    const official = ["legacycapitalmx.vercel.app", "legacycapitalrealestate.vercel.app", "legacy-capital-rho.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://legacycapitalmx.com/:path*",
      permanent: true,
    }));
    // Links cortos de las oportunidades fuera del portafolio (lib/oportunidades). Temporales para poder
    // reasignar el link si la propiedad se vende.
    const opportunities = OPPORTUNITY_LINKS.map(([source, destination]) => ({ source, destination, permanent: false }));
    return [...official, ...short, ...opportunities];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Capacitación privada y verificación de certificados: fuera de buscadores
        source: "/(capacitacion|certificados)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/capacitacion",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Portal del cliente y panel de obra: privados, fuera de buscadores
        source: "/(mi-inversion|obra)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/obra",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        // Oportunidades fuera del portafolio: solo para quien tiene el link (no van en robots.txt
        // para no revelar la ruta; el noindex basta)
        source: "/(oportunidades|en/opportunities)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        // Terreno en Ejido Chapultepec: página independiente, también solo con link
        source: "/:page(terreno-vista-al-mar|en/ocean-view-lot)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/(img|video|models|brand|media)/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
