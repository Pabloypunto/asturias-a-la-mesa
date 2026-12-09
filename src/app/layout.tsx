import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import site from "@/data/site.json";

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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5Z6DSZVW1K"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];\n            function gtag(){window.dataLayer.push(arguments);}\n            gtag('js', new Date());\n            gtag('config', 'G-5Z6DSZVW1K');`}
        </Script>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Asturias a la Mesa, inicio">
            <span className="brand-mark">AM</span>
            <span>Asturias a la Mesa</span>
          </Link>
          <nav aria-label="Navegación principal">
            <Link href="/">Este fin de semana</Link>
            <Link href="/jornadas-gastronomicas/">Jornadas</Link>
            <Link href="/ferias-agroalimentarias/">Ferias y mercados</Link>
            <Link href="/calendario/">Calendario</Link>
            <Link href="/sobre-nosotros/">El proyecto</Link>
          </nav>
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
              <Link href="/calendario/">Calendario gastronómico</Link>
              <Link href="/ferias-agroalimentarias/">Ferias y mercados</Link>
              <Link href="/sobre-nosotros/">Sobre el proyecto</Link>
            </nav>
          </div>
          <span>Agenda de jornadas gastronómicas · Asturias</span>
        </footer>
      </body>
    </html>
  );
}
