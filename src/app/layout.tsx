import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import site from "@/data/site.json";
import CookieBanner from "@/components/CookieBanner";

const siteUrl = site.url;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  url: siteUrl,
  logo: { "@type": "ImageObject", url: `${siteUrl}/icon.svg` },
  description: site.description,
  areaServed: { "@type": "AdministrativeArea", name: "Asturias, España" }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: site.name,
  url: siteUrl,
  inLanguage: "es-ES",
  publisher: { "@id": `${siteUrl}/#organization` }
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "gtSf8MbvQNK0NBQ97ulKbRAVbwistnjhMKp-ine77q4",
  },
  other: {
    "google-adsense-account": "ca-pub-9099069819865654",
  },
  title: {
    default: "Jornadas gastronómicas en Asturias | Asturias a la Mesa",
    template: "%s | Asturias a la Mesa"
  },
  description: site.description,
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    title: site.name,
    description: site.description
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <Script
          id="google-adsense"
          async
          strategy="beforeInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9099069819865654"
          crossOrigin="anonymous"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Asturias a la Mesa, inicio">
            <span className="brand-mark">AM</span>
            <span>Asturias a la Mesa</span>
          </Link>
          <nav className="site-nav-desktop" aria-label="Navegación principal">
            <Link href="/">Este fin de semana</Link>
            <Link href="/jornadas-gastronomicas/">Jornadas</Link>
            <Link href="/ferias-agroalimentarias/">Ferias y mercados</Link>
            <Link href="/establecimientos/">Establecimientos</Link>
            <Link href="/calendario/">Calendario</Link>
            <Link href="/sobre-nosotros/">El proyecto</Link>
          </nav>
          <details className="site-menu">
            <summary aria-label="Abrir o cerrar el menú de navegación">
              <span>Menú</span>
              <span className="site-menu-icon" aria-hidden="true"><i></i><i></i></span>
            </summary>
            <nav aria-label="Navegación móvil">
              <Link href="/">Este fin de semana</Link>
              <Link href="/jornadas-gastronomicas/">Jornadas</Link>
              <Link href="/ferias-agroalimentarias/">Ferias y mercados</Link>
              <Link href="/establecimientos/">Establecimientos</Link>
              <Link href="/calendario/">Calendario</Link>
              <Link href="/sobre-nosotros/">El proyecto</Link>
            </nav>
          </details>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-main">
            <div>
              <Link className="footer-brand" href="/">Asturias a la Mesa</Link>
              <p>Una agenda gastronómica para descubrir Asturias.</p>
            </div>
            <nav className="footer-nav" aria-label="Enlaces del pie de página">
              <Link href="/jornadas-gastronomicas/">Todas las jornadas</Link>
              <Link href="/jornadas-gastronomicas/oviedo/">Jornadas gastronómicas en Oviedo</Link>
              <Link href="/jornadas-gastronomicas/gijon/">Jornadas gastronómicas en Gijón</Link>
              <Link href="/jornadas-gastronomicas/mieres/">Jornadas gastronómicas en Mieres</Link>
              <Link href="/jornadas-gastronomicas/llanes/">Jornadas gastronómicas en Llanes</Link>
              <Link href="/calendario/">Calendario gastronómico</Link>
              <Link href="/turismo-gastronomico-asturias/">Turismo gastronómico en Asturias</Link>
              <Link href="/ferias-agroalimentarias/">Ferias y mercados</Link>
              <Link href="/establecimientos/">Establecimientos</Link>
              <Link href="/sobre-nosotros/">Sobre el proyecto</Link>
              <Link href="/aviso-legal/">Aviso legal</Link>
              <Link href="/politica-de-privacidad/">Política de privacidad</Link>
              <Link href="/politica-de-cookies/">Política de cookies</Link>
            </nav>
          </div>
          <span>Agenda de jornadas gastronómicas · Asturias</span>
        </footer>
        <CookieBanner />
      </body>
    </html>
  );
}
