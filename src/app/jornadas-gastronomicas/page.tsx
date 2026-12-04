import type { Metadata } from "next";
import Link from "next/link";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = (jornadas as Jornada[]).sort((a,b) => a.fecha_inicio.localeCompare(b.fecha_inicio));

export const metadata: Metadata = {
  title: "Jornadas gastronómicas en Asturias: agenda y fechas",
  description: "Toda la agenda de jornadas gastronómicas en Asturias. Encuentra fechas, localidades, productos protagonistas y detalles de cada celebración.",
  alternates: { canonical: "/jornadas-gastronomicas/" },
  robots: { index: true, follow: true }
};

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
}

export default function JornadasPage() {
  return <section className="content-page">
    <span className="eyebrow">AGENDA GASTRONÓMICA · ASTURIAS</span>
    <h1>Jornadas gastronómicas en Asturias</h1>
    <p>Encuentra qué jornadas gastronómicas se celebran en Asturias, cuándo tienen lugar y cuál es el producto que las hace especiales. Una agenda práctica, con fechas y fuentes consultables para organizar tu próxima escapada.</p>
    <h2>Próximas jornadas gastronómicas</h2>
    <div className="event-grid">
      {eventos.map((evento) => <article className="event-card" key={evento.slug}>
        <div className="event-card-image" aria-hidden="true"><span>ASTURIAS A LA MESA</span></div>
        <div className="event-card-content">
          <span className="event-location">{evento.localidad}{evento.concejo ? ` · ${evento.concejo}` : ""}</span>
          <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
          <p>{evento.descripcion_corta}</p>
          <span className="event-dates">{formatDate(evento.fecha_inicio)} — {formatDate(evento.fecha_fin)}</span>
          {evento.producto_protagonista && <p><strong>Protagonista:</strong> {evento.producto_protagonista}</p>}
          <Link className="text-link" href={`/jornadas/${evento.slug}/`}>Ver fechas y detalles <span aria-hidden="true">↗</span></Link>
        </div>
      </article>)}
    </div>
    <h2>Consulta el calendario por fechas</h2>
    <p>Si estás pensando en una escapada para un día concreto, puedes consultar el <Link href="/calendario/">calendario de jornadas gastronómicas</Link> y localizar las citas que coinciden con tu visita.</p>
    <p>Actualizamos la agenda a medida que las organizaciones y las instituciones publican sus programas. En cada ficha encontrarás la fuente de la información y la fecha de la última comprobación.</p>
  </section>;
}