import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Asturias a la Mesa | Jornadas gastronómicas en Asturias",
    template: "%s | Asturias a la Mesa"
  },
  description: "Descubre las jornadas gastronómicas que se celebran en Asturias. Fechas, localidades y propuestas para saborear Asturias.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Asturias a la Mesa",
    title: "Asturias a la Mesa",
    description: "Una agenda gastronómica para descubrir Asturias."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <a className="brand" href="/" aria-label="Asturias a la Mesa, inicio">
            <span className="brand-mark">AM</span>
            <span>Asturias <i>a la</i> Mesa</span>
          </a>
          <nav aria-label="Navegación principal">
            <a href="/">Este fin de semana</a>
            <a href="/jornadas-gastronomicas/">Jornadas</a>
            <a href="/calendario/">Calendario</a>
            <a href="/sobre-nosotros/">El proyecto</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <a className="footer-brand" href="/">Asturias a la Mesa</a>
          <p>Una agenda gastronómica para descubrir Asturias.</p>
          <span>Descubre · Disfruta · Saborea Asturias</span>
        </footer>
      </body>
    </html>
  );
}
