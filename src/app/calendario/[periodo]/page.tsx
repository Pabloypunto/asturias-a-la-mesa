import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJornadas } from "@/lib/sanity";

export const revalidate = 300;
const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function parsePeriodo(periodo: string) {
  const match = periodo.match(/^([a-z]+)-(\d{4})$/);
  if (!match) return null;
  const month = meses.indexOf(match[1]);
  const year = Number(match[2]);
  if (month < 0 || year < 2000 || year > 2100) return null;
  return { month, year, nombre: meses[month] };
}

function formatDate(date: string, year: number) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", {
    day: "numeric", month: "long", ...(Number(date.slice(0, 4)) !== year ? { year: "numeric" } : {})
  });
}

type Props = { params: Promise<{ periodo: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { periodo } = await params;
  const parsed = parsePeriodo(periodo);
  if (!parsed) return { title: "Mes no encontrado" };
  const title = `Agenda gastronómica en ${parsed.nombre} de ${parsed.year} | Asturias`;
  return {
    title,
    description: `Consulta los eventos gastronómicos previstos en Asturias durante ${parsed.nombre} de ${parsed.year}: fechas, localidades y detalles.`,
    alternates: { canonical: `/calendario/${periodo}/` },
    robots: { index: true, follow: true }
  };
}

export default async function MesCalendarioPage({ params }: Props) {
  const { periodo } = await params;
  const parsed = parsePeriodo(periodo);
  if (!parsed) notFound();

  const eventos = await getJornadas();
  const start = new Date(parsed.year, parsed.month, 1);
  const end = new Date(parsed.year, parsed.month + 1, 0, 23, 59, 59);
  const delMes = eventos.filter(e => {
    const from = new Date(e.fecha_inicio + "T00:00:00");
    const to = new Date(e.fecha_fin + "T23:59:59");
    return from <= end && to >= start;
  }).sort((a,b) => a.fecha_inicio.localeCompare(b.fecha_inicio));

  return <div className="calendar-page calendar-month-page">
    <header className="calendar-masthead calendar-month-masthead">
      <div className="calendar-masthead-copy">
        <Link className="calendar-back-link" href="/calendario/">← Calendario anual</Link>
        <span className="eyebrow">AGENDA MENSUAL · ASTURIAS</span>
        <h1>{parsed.nombre.charAt(0).toUpperCase() + parsed.nombre.slice(1)} de {parsed.year}</h1>
        <p>Eventos gastronómicos que se celebran en Asturias durante este mes. Las citas se ordenan por fecha de inicio e incluyen jornadas y mercados con actividad en estas fechas.</p>
        <div className="calendar-masthead-meta"><span>{delMes.length} {delMes.length === 1 ? "EVENTO" : "EVENTOS"}</span><i /><span>ASTURIAS</span></div>
      </div>
      <aside className="calendar-index" aria-label="Resumen del mes">
        <span className="calendar-index-label">MES {String(parsed.month + 1).padStart(2, "0")}</span>
        <strong>{String(parsed.month + 1).padStart(2, "0")}</strong>
        <span>{parsed.year}</span>
        <div className="calendar-index-rule" />
        <p>{delMes.length ? "Citas gastronómicas incluidas en la agenda." : "Todavía no hay eventos gastronómicos confirmados para este mes."}</p>
        <Link href="/calendario/">Ver los doce meses</Link>
      </aside>
    </header>
    <main className="calendar-content calendar-month-content">
      <div className="calendar-month-toolbar">
        <span className="eyebrow">EVENTOS DEL MES</span>
        <div><Link href={`/calendario/${meses[(parsed.month + 11) % 12]}-${parsed.month === 0 ? parsed.year - 1 : parsed.year}/`}>← Mes anterior</Link><Link href={`/calendario/${meses[(parsed.month + 1) % 12]}-${parsed.month === 11 ? parsed.year + 1 : parsed.year}/`}>Mes siguiente →</Link></div>
      </div>
      {delMes.length ? <div className="calendar-month-events">
        {delMes.map(e => <article className="calendar-month-event" key={e.slug}>
          <div className="calendar-month-event-date"><strong>{new Date(e.fecha_inicio + "T00:00:00").getDate()}</strong><span>{formatDate(e.fecha_inicio, parsed.year)}{e.fecha_fin !== e.fecha_inicio ? ` — ${formatDate(e.fecha_fin, parsed.year)}` : ""}</span></div>
          <div className="calendar-month-event-main">
            <span className="calendar-event-place">{e.localidad}{e.concejo && e.concejo !== e.localidad ? ` · ${e.concejo}` : ""}</span>
            <h2><Link href={`/jornadas/${e.slug}/`}>{e.nombre}</Link></h2>
            <p>{e.descripcion_corta}</p>
            {e.producto_protagonista && <span className="calendar-event-product">PRODUCTO: {e.producto_protagonista}</span>}
          </div>
          <Link className="calendar-event-arrow" href={`/jornadas/${e.slug}/`} aria-label={`Ver detalles de ${e.nombre}`}>↗</Link>
        </article>)}
      </div> : <div className="calendar-empty calendar-month-empty"><span>SIN EVENTOS CONFIRMADOS</span><p>Por el momento no tenemos eventos gastronómicos confirmados para {parsed.nombre} de {parsed.year}. Actualizaremos esta página cuando los organizadores publiquen nuevas fechas.</p><Link href="/jornadas-gastronomicas/">Consultar todas las jornadas →</Link></div>}
      <div className="calendar-month-footer"><Link href="/calendario/">← Volver al calendario anual</Link><Link href="/jornadas-gastronomicas/">Ver todas las jornadas →</Link></div>
      <p className="calendar-month-explore">Explora también la agenda por concejo: <Link href="/jornadas-gastronomicas/oviedo/">Oviedo</Link>, <Link href="/jornadas-gastronomicas/gijon/">Gijón</Link>, <Link href="/jornadas-gastronomicas/mieres/">Mieres</Link> y <Link href="/jornadas-gastronomicas/llanes/">Llanes</Link>.</p>
    </main>
  </div>;
}
