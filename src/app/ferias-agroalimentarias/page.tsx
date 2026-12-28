import type { Metadata } from "next";
import Link from "next/link";
import { getFeriasAgroalimentarias } from "@/lib/sanity";

export const revalidate = 300;
export const metadata: Metadata = {
  title: { absolute: "Ferias agroalimentarias en Asturias | Mercados y fechas" },
  description: "Ferias agroalimentarias y mercados en Asturias: fechas, localidades, productores y productos locales. Consulta próximos encuentros y organiza tu visita.",
  openGraph: {
    type: "website",
    url: "/ferias-agroalimentarias/",
    title: "Ferias agroalimentarias en Asturias | Mercados y fechas",
    description: "Fechas, localidades, productores y productos locales en las ferias agroalimentarias y mercados de Asturias."
  },
  twitter: {
    card: "summary",
    title: "Ferias agroalimentarias en Asturias | Mercados y fechas",
    description: "Descubre mercados y encuentros agroalimentarios en Asturias, con fechas y localidades."
  },
  alternates: { canonical: "/ferias-agroalimentarias/" },
  robots: { index: true, follow: true },
};
function formatDate(date: string) { return new Date(date + "T00:00:00").toLocaleDateString("es-ES", {day:"numeric",month:"long",year:"numeric"}); }
export default async function FeriasPage() {
  const ferias = await getFeriasAgroalimentarias();
  return <section className="content-page listing-page">
    <span className="eyebrow">AGENDA · PRODUCTORES Y ARTESANÍA</span>
    <h1>Ferias agroalimentarias y mercados en Asturias</h1>
    <p>Una agenda complementaria a las jornadas gastronómicas para descubrir mercados de productores, ferias agroalimentarias y encuentros de artesanía vinculados al producto local.</p>
    <div className="listing-summary"><strong>{ferias.length}</strong><span>ferias y mercados en la agenda</span><Link href="/jornadas-gastronomicas/">Ver jornadas gastronómicas ↗</Link></div>
    <h2>Ferias incluidas en la agenda</h2>
    {ferias.length ? <div className="event-grid">{ferias.map((evento) => <article className="event-card" key={evento.slug}>
      <div className="event-card-index" aria-hidden="true"><strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2,"0")}</strong><span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES",{month:"long"})}</span></div>
      <div className="event-card-content"><span className="event-location">{evento.localidad}{evento.concejo ? ` · ${evento.concejo}` : ""}</span><h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3><p>{evento.descripcion_corta}</p><span className="event-dates">{formatDate(evento.fecha_inicio)}{evento.fecha_fin !== evento.fecha_inicio ? ` — ${formatDate(evento.fecha_fin)}` : ""}</span><Link className="text-link" href={`/jornadas/${evento.slug}/`}>Consultar feria <span aria-hidden="true">↗</span></Link></div>
    </article>)}</div> : <div className="empty-state"><h3>Estamos preparando la próxima agenda.</h3><p>Incorporaremos nuevas ferias y mercados cuando sus fechas estén confirmadas.</p></div>}
    <div className="listing-footnote"><h2>También te puede interesar</h2><div><p>Las ferias y los mercados complementan las <Link href="/jornadas-gastronomicas/">jornadas gastronómicas de Asturias</Link>, donde restaurantes y sidrerías elaboran menús alrededor de un producto o una receta.</p><p>Consulta el <Link href="/calendario/">calendario gastronómico</Link> para localizar las citas por mes y la <Link href="/turismo-gastronomico-asturias/">guía de turismo gastronómico en Asturias</Link> para descubrir el territorio a través de sus productos y mercados.</p></div></div>
    <section className="territory-directory-section">
      <div className="territory-directory-heading">
        <span className="eyebrow">AGENDA POR CONCEJOS</span>
        <h2>Descubre también las jornadas gastronómicas por localidad</h2>
        <p>Las ferias y mercados forman parte de un calendario más amplio de celebraciones gastronómicas. Explora las agendas locales para conocer sus productos y convocatorias habituales.</p>
      </div>
      <div className="territory-directory-grid">
        <Link className="territory-directory-card" href="/jornadas-gastronomicas/oviedo/"><span className="territory-directory-kicker">CENTRO</span><strong>Jornadas gastronómicas en Oviedo</strong><span className="territory-directory-cta">Consultar agenda ↗</span></Link>
        <Link className="territory-directory-card" href="/jornadas-gastronomicas/gijon/"><span className="territory-directory-kicker">COSTA CENTRAL</span><strong>Jornadas gastronómicas en Gijón</strong><span className="territory-directory-cta">Consultar agenda ↗</span></Link>
        <Link className="territory-directory-card" href="/jornadas-gastronomicas/mieres/"><span className="territory-directory-kicker">MONTAÑA CENTRAL</span><strong>Jornadas gastronómicas en Mieres</strong><span className="territory-directory-cta">Consultar agenda ↗</span></Link>
        <Link className="territory-directory-card" href="/jornadas-gastronomicas/llanes/"><span className="territory-directory-kicker">ORIENTE</span><strong>Jornadas gastronómicas en Llanes</strong><span className="territory-directory-cta">Consultar agenda ↗</span></Link>
      </div>
    </section>
  </section>;
}
