import "./obra.css";
import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { site } from "@/lib/site";

const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-news", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hanken", display: "swap" });

// Contenido privado: nunca se indexa ni se cachea como estático
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Mi inversión · Legacy Capital", template: "%s · Legacy Capital" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "same-origin",
};

export const viewport: Viewport = { themeColor: "#03060D", viewportFit: "cover" };

export default function ObraLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
