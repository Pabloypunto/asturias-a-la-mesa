import type { Metadata } from "next";
import Link from "next/link";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = jornadas as Jornada[];
export const metadata: Metadata = {
  title: "Calendario de jornadas gastronómicas en Asturias · Diciembre 2026",
  description: "Consulta el calendario de jornadas gastronómicas de Asturias en diciembre de 2026. Fechas por fin de semana, localidades y enlaces a cada celebración.",
  alternates: { canonical: "/calendario/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Calendario gastronómico de Asturias · Diciembre 2026",
    description: "Todas las jornadas gastronómicas de diciembre, ordenadas por fin de semana."
  }
};

function formatDate(date: string, year = false) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", {
    day: "numeric", month: "long", ...(year ? { year: "numeric" } : {})
  });
}

const fines = [
  { titulo: "El puente de diciembre", numero: "01", fechas: "4 — 6 DIC", inicio: "2026-12-04", fin: "2026-12-06", nota: "El primer gran fin de semana gastronómico del mes." },
  { titulo: "Un fin de semana para seguir la ruta", numero: "02", fechas: "11 — 13 DIC", inicio: "2026-12-11", fin: "2026-12-13", nota: "La fabada toma el relevo en el valle del Nalón." },
  { titulo: "Antes de Navidad", numero: "03", fechas: "18 — 20 DIC", inicio: "2026-12-18", fin: "2026-12-20", nota: "Últimos días de algunas jornadas que arrancaron a principios de mes." },
  { titulo: "Navidad en Asturias", numero: "04", fechas: "25 — 27 DIC", inicio: "2026-12-25", fin: "2026-12-27", nota: "Seguimos pendientes de nuevas convocatorias." }
];

export default function CalendarioPage() {
  const diciembre = eventos.filter(e => e.fecha_inicio <= "2026-12-31" && e.fecha_fin >= "2026-12-01").sort((a,b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  return <div className="calendar-page">
    <header className="calendar-masthead">
      <div className="calendar-masthead-copy">
        <span className="eyebrow">LA AGENDA · 12 / 2026</span>
        <h1>Un diciembre<br /><em>para sentarse a la mesa.</em></h1>
        <p>Las jornadas gastronómicas de Asturias, ordenadas para que sepas qué se celebra, dónde y cuándo. Elige un fin de semana y encuentra tu próximo plan.</p>
        <div className="calendar-masthead-meta"><span>ASTURIAS</span><i /> <span>DICIEMBRE 2026</span><i /> <span>{diciembre.length} CITAS EN AGENDA</span></div>
      </div>
      <aside className="calendar-index" aria-label="Resumen del calendario">
        <span className="calendar-index-label">EN ESTA EDICIÓN</span>
        <strong>04</strong>
        <span>fines de semana</span>
        <div className="calendar-index-rule" />
        <p>De la cocina de las Cuencas a los sabores del Oriente.</p>
        <Link href="/jornadas-gastronomicas/">Ver todas las jornadas ↗</Link>
      </aside>
    </header>

    <main className="calendar-content">
      <div className="calendar-section-intro">
        <span className="eyebrow">AGENDA POR FECHAS</span>
        <h2>El mes, semana a semana.</h2>
        <p>Las jornadas se muestran en todos los fines de semana con los que coinciden, aunque hayan comenzado días antes o continúen después.</p>
      </div>

      <div className="calendar-week-list">
        {fines.map(fin => {
          const delFin = diciembre.filter(e => e.fecha_inicio <= fin.fin && e.fecha_fin >= fin.inicio);
          return <section className="calendar-week" key={fin.inicio}>
            <div className="calendar-week-date">
              <span className="calendar-week-number">{fin.numero}</span>
              <span className="calendar-week-range">{fin.fechas}</span>
            </div>
            <div className="calendar-week-main">
              <div className="calendar-week-heading">
                <div><h3>{fin.titulo}</h3><p>{fin.nota}</p></div>
                <span className="calendar-week-count">{delFin.length.toString().padStart(2, "0")} {delFin.length === 1 ? "JORNADA" : "JORNADAS"}</span>
              </div>
              {delFin.length ? <div className="calendar-event-list">
                {delFin.map(e => <article className="calendar-event" key={e.slug}>
                  <div className="calendar-event-date">{formatDate(e.fecha_inicio)}<span>—</span>{formatDate(e.fecha_fin)}</div>
                  <div className="calendar-event-info">
                    <span className="calendar-event-place">{e.localidad}{e.concejo && e.concejo !== e.localidad ? ` · ${e.concejo}` : ""}</span>
                    <h4><Link href={`/jornadas/${e.slug}/`}>{e.nombre}</Link></h4>
                    <p>{e.descripcion_corta}</p>
                    {e.producto_protagonista && <span className="calendar-event-product">EN LA MESA: {e.producto_protagonista}</span>}
                  </div>
                  <Link className="calendar-event-arrow" href={`/jornadas/${e.slug}/`} aria-label={`Ver detalles de ${e.nombre}`}>↗</Link>
                </article>)}
              </div> : <div className="calendar-empty"><span>AGENDA ABIERTA</span><p>Aún no hay jornadas confirmadas para este fin de semana. Incorporaremos nuevas citas cuando los organizadores publiquen sus fechas.</p></div>}
            </div>
          </section>;
        })}
      </div>

      <section className="calendar-month-index">
        <div><span className="eyebrow">VISTA GENERAL</span><h2>Diciembre en una mirada.</h2></div>
        <ol>{diciembre.map(e => <li key={e.slug}><span>{formatDate(e.fecha_inicio)} — {formatDate(e.fecha_fin)}</span><Link href={`/jornadas/${e.slug}/`}>{e.nombre}</Link><small>{e.localidad}</small></li>)}</ol>
      </section>
      <nav className="calendar-bottom-nav" aria-label="Más información">
        <Link href="/jornadas-gastronomicas/"><span>01 / EXPLORAR</span><strong>Todas las jornadas</strong><i>↗</i></Link>
        <Link href="/"><span>02 / AHORA</span><strong>Este fin de semana</strong><i>↗</i></Link>
      </nav>
      <p className="calendar-update-note">Agenda revisada el 4 de diciembre de 2026. Las fechas y condiciones pueden cambiar; consulta la ficha de cada jornada y confirma los detalles con la organización antes de desplazarte.</p>
    </main>
  </div>;
}