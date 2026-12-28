import type { Metadata } from "next";
import Link from "next/link";
import { getJornadas } from "@/lib/sanity";

export const revalidate = 300;
const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

export const metadata: Metadata = {
  title: "Calendario gastronómico de Asturias",
  description: "Consulta el calendario anual de eventos gastronómicos en Asturias. Selecciona un mes para ver las fechas, localidades y detalles de cada cita.",
  alternates: { canonical: "/calendario/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Calendario gastronómico de Asturias",
    description: "La agenda anual de eventos gastronómicos, organizada mes a mes."
  }
};

function monthHref(month: number, year: number) {
  return `/calendario/${meses[month]}-${year}/`;
}

export default async function CalendarioPage() {
  const eventos = await getJornadas();
  const now = new Date();
  const localParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit"
  }).formatToParts(now);
  const localValues = Object.fromEntries(localParts.map((part) => [part.type, part.value]));
  const currentYear = Number(localValues.year);
  const currentMonth = Number(localValues.month) - 1;
  // En diciembre adelantamos la portada anual al siguiente ciclo para que enero
  // y sus eventos de Año Nuevo sean la primera referencia del calendario.
  const nextYearPreview = currentMonth === 11;
  const year = currentYear + (nextYearPreview ? 1 : 0);
  const monthDestacado = nextYearPreview ? 0 : currentMonth;
  const eventosAnio = eventos.filter(e => Number(e.fecha_inicio.slice(0, 4)) === year || Number(e.fecha_fin.slice(0, 4)) === year);
  const conteos = meses.map((_, month) => eventos.filter(e => {
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0, 23, 59, 59);
    const from = new Date(e.fecha_inicio + "T00:00:00");
    const to = new Date(e.fecha_fin + "T23:59:59");
    return from <= end && to >= start;
  }).length);

  return <div className="calendar-page calendar-year-page">
    <header className="calendar-masthead calendar-year-masthead">
      <div className="calendar-masthead-copy">
        <span className="eyebrow">ASTURIAS A LA MESA · AGENDA ANUAL</span>
        <h1>Calendario gastronómico de Asturias</h1>
        <p>Consulta los eventos gastronómicos previstos a lo largo del año. Selecciona un mes para ver las citas confirmadas, sus fechas y dónde se celebran.</p>
        <div className="calendar-masthead-meta"><span>{year}</span><i /><span>12 MESES</span><i /><span>{eventosAnio.length} EVENTOS EN AGENDA</span></div>
      </div>
      <aside className="calendar-index" aria-label="Resumen del calendario">
        <span className="calendar-index-label">{nextYearPreview ? "EL PRÓXIMO AÑO" : "EL AÑO EN CURSO"}</span>
        <strong>{year}</strong>
        <span>enero — diciembre</span>
        <div className="calendar-index-rule" />
        <p>Una vista clara de la agenda, mes a mes.</p>
        <Link href="/jornadas-gastronomicas/">Ver todos los eventos</Link>
      </aside>
    </header>

    <main className="calendar-content calendar-year-content">
      <div className="calendar-section-intro">
        <span className="eyebrow">SELECCIONA UN MES</span>
        <h2>La agenda del año</h2>
        <p>Entra en cada mes para consultar los eventos que coinciden con esas fechas. Los meses sin citas confirmadas se mantienen visibles y se actualizarán cuando haya nueva información.</p>
      </div>

      <div className="calendar-month-grid">
        {meses.map((mes, index) => {
          return <Link className={`calendar-month-cell${index === monthDestacado ? " is-current" : ""}`} href={monthHref(index, year)} key={mes}>
            <span className="calendar-month-number">{String(index + 1).padStart(2, "0")}</span>
            <strong>{mes}</strong>
            <span className="calendar-month-status">{conteos[index] ? `${conteos[index]} ${conteos[index] === 1 ? "evento" : "eventos"}` : "Consultar mes"}</span>
            {index === monthDestacado && <span className="calendar-current-label">{nextYearPreview ? "PRÓXIMO MES" : "MES ACTUAL"}</span>}
            <span className="calendar-month-arrow" aria-hidden="true">↗</span>
          </Link>;
        })}
      </div>

      <div className="calendar-year-note">
        <span className="eyebrow">CÓMO SE ACTUALIZA</span>
        <p>La agenda se completa a medida que ayuntamientos, asociaciones y organizadores anuncian sus eventos. Cuando una fecha todavía no está confirmada, no la damos por hecha.</p>
        {nextYearPreview && <p><Link href={monthHref(11, currentYear)}>Consultar diciembre de {currentYear} ↗</Link></p>}
      </div>
      <nav className="calendar-bottom-nav" aria-label="Más información">
        <Link href="/jornadas-gastronomicas/"><span>01 / EXPLORAR</span><strong>Todos los eventos</strong><i>↗</i></Link>
        <Link href="/"><span>02 / ESTE FIN DE SEMANA</span><strong>Volver a la portada</strong><i>↗</i></Link>
        <Link href="/turismo-gastronomico-asturias/"><span>03 / DESCUBRIR</span><strong>Turismo gastronómico en Asturias</strong><i>↗</i></Link>
      </nav>
    </main>
  </div>;
}
