import type { Metadata } from "next";
import Link from "next/link";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = (jornadas as Jornada[]).sort((a,b) => a.fecha_inicio.localeCompare(b.fecha_inicio));

export const metadata: Metadata = {
  title: "Jornadas gastronómicas en Asturias: agenda y fechas",
  description: "Consulta las jornadas gastronómicas de Asturias. Fechas, localidades, productos protagonistas y detalles de cada celebración.",
  alternates: { canonical: "/jornadas-gastronomicas/" },
  robots: { index: true, follow: true }
};

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

export default function JornadasPage() {
  return (
    <section className="content-page listing-page">
      <span className="eyebrow">AGENDA · ASTURIAS</span>
      <h1>Jornadas gastronómicas en Asturias</h1>
      <p>Consulta las jornadas gastronómicas anunciadas en Asturias, sus fechas y las localidades participantes. Cada ficha incluye la información disponible y un enlace a la fuente original.</p>
      <div className="listing-summary"><strong>{eventos.length}</strong><span>jornadas en la agenda</span><Link href="/calendario/">Consultar por mes ↗</Link></div>
      <h2>Jornadas incluidas en la agenda</h2>
      <div className="event-grid">
        {eventos.map((evento) => (
          <article className="event-card" key={evento.slug}>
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
      </div>
      <div className="listing-footnote">
        <h2>Fechas y actualizaciones</h2>
        <p>La agenda se actualiza a medida que las organizaciones y las instituciones publican sus programas. Las fechas pueden variar según el establecimiento; consulta siempre la fuente y confirma los detalles antes de acudir.</p>
        <p>Para localizar jornadas en un periodo concreto, utiliza el <Link href="/calendario/">calendario gastronómico por meses</Link>.</p>
      </div>
    </section>
  );
}
