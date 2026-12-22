import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getJornadasGastronomicas } from "@/lib/sanity";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Jornadas gastronómicas en Asturias | Agenda y fechas" },
  description: "Consulta jornadas gastronómicas en Asturias: fechas, concejos, platos protagonistas y establecimientos participantes. Descubre cada celebración y sus detalles.",
  openGraph: {
    type: "website",
    url: "/jornadas-gastronomicas/",
    title: "Jornadas gastronómicas en Asturias | Agenda y fechas",
    description: "Encuentra jornadas gastronómicas en Asturias: fechas, concejos, platos protagonistas y establecimientos participantes."
  },
  twitter: {
    card: "summary",
    title: "Jornadas gastronómicas en Asturias | Agenda y fechas",
    description: "Fechas, concejos, platos protagonistas y establecimientos participantes en las jornadas gastronómicas de Asturias."
  },
  alternates: { canonical: "/jornadas-gastronomicas/" },
  robots: { index: true, follow: true }
};

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

export default async function JornadasPage() {
  const eventos = await getJornadasGastronomicas();

  return (
    <section className="content-page listing-page">
      <span className="eyebrow">AGENDA · ASTURIAS</span>
      <h1>Jornadas gastronómicas en Asturias</h1>
      <p>Consulta las jornadas gastronómicas anunciadas en Asturias, sus fechas y las localidades participantes. Cada ficha incluye la información disponible y un enlace a la fuente original.</p>
      <div className="listing-summary"><strong>{eventos.length}</strong><span>jornadas en la agenda</span><Link href="/calendario/">Consultar por mes ↗</Link><Link href="/ferias-agroalimentarias/">Ferias y mercados ↗</Link></div>
      <h2>Jornadas incluidas en la agenda</h2>
      {eventos.length > 0 ? <div className="event-grid">
        {eventos.map((evento) => (
          <article className="event-card" key={evento.slug}>
            {evento.imagen ? <div className="event-card-image"><Image src={evento.imagen} alt={evento.producto_protagonista || evento.nombre} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div> : <div className="event-card-index" aria-hidden="true"><strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong><span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span></div>}
            <div className="event-card-content">
              <span className="event-location">{evento.localidad}{evento.concejo ? ` · ${evento.concejo}` : ""}</span>
              <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
              <p>{evento.descripcion_corta}</p>
              <span className="event-dates">{formatDate(evento.fecha_inicio)} — {formatDate(evento.fecha_fin)}</span>
              {evento.producto_protagonista && <p className="listing-product"><strong>Producto:</strong> {evento.producto_protagonista}</p>}
              <Link className="text-link" href={`/jornadas/${evento.slug}/`}>Consultar jornada <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </div> : <div className="empty-state"><h3>Estamos preparando la próxima agenda.</h3><p>En cuanto se anuncien nuevas jornadas gastronómicas confirmadas, aparecerán aquí.</p></div>}

      <div className="listing-footnote">
        <h2>Fechas y actualizaciones</h2>
        <p>La agenda se actualiza a medida que las organizaciones y las instituciones publican sus programas. Las fechas pueden variar según el establecimiento; consulta siempre la fuente y confirma los detalles antes de acudir.</p>
        <p>Para localizar jornadas en un periodo concreto, utiliza el <Link href="/calendario/">calendario gastronómico por meses</Link>. También puedes consultar las <Link href="/ferias-agroalimentarias/">ferias agroalimentarias y mercados</Link> o nuestra <Link href="/turismo-gastronomico-asturias/">guía de turismo gastronómico en Asturias</Link>.</p>
      </div>

      <section className="territory-directory-section">
        <div className="territory-directory-heading">
          <span className="eyebrow">AGENDA POR CONCEJOS</span>
          <h2>Encuentra jornadas gastronómicas por localidad</h2>
          <p>Además de consultar todas las citas de Asturias, puedes explorar las celebraciones gastronómicas habituales de cada concejo y acceder a sus jornadas concretas.</p>
        </div>
        <div className="territory-directory-grid">
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/oviedo/">
            <span className="territory-directory-kicker">OVIEDO / UVIÉU</span>
            <strong>Jornadas gastronómicas en Oviedo</strong>
            <span className="territory-directory-description">El Desarme, los callos al estilo Oviedo, las Fabes de la Manxoya y otras citas del calendario gastronómico ovetense.</span>
            <span className="territory-directory-cta">Explorar jornadas de Oviedo <span aria-hidden="true">↗</span></span>
          </Link>
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/gijon/">
            <span className="territory-directory-kicker">GIJÓN / XIXÓN</span>
            <strong>Jornadas gastronómicas en Gijón</strong>
            <span className="territory-directory-description">La Mar de Oricios, Gijón a Calladas, el Antroxu, Gijón de Pinchos, Sabe a Mar, Gijón de Sidra y cocina tradicional.</span>
            <span className="territory-directory-cta">Explorar jornadas de Gijón <span aria-hidden="true">↗</span></span>
          </Link>
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/llanes/">
            <span className="territory-directory-kicker">LLANES · ORIENTE DE ASTURIAS</span>
            <strong>Jornadas gastronómicas en Llanes</strong>
            <span className="territory-directory-description">Fabada, fabes y verdinas, merluza y pixín, pote y tortos y otras campañas gastronómicas del concejo.</span>
            <span className="territory-directory-cta">Explorar jornadas de Llanes <span aria-hidden="true">↗</span></span>
          </Link>
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/mieres/">
            <span className="territory-directory-kicker">MIERES / MIERES DEL CAMÍN</span>
            <strong>Jornadas gastronómicas en Mieres</strong>
            <span className="territory-directory-description">El Pote de Turón, De Callos por Mieres, la Cazuelina y Mieres de Pinchu.</span>
            <span className="territory-directory-cta">Explorar jornadas de Mieres <span aria-hidden="true">↗</span></span>
          </Link>
        </div>
      </section>
    </section>
  );
}
