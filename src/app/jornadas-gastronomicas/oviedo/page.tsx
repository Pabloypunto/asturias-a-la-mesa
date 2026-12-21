import type { Metadata } from "next";
import Link from "next/link";
import site from "@/data/site.json";
import { getEstablecimientos, getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const pageTitle = "Jornadas gastronómicas en Oviedo | Agenda y fechas";
const pageDescription = "Consulta las jornadas gastronómicas de Oviedo: próximas citas, celebraciones tradicionales como el Desarme, fechas y establecimientos participantes.";
const siteUrl = site.url;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/jornadas-gastronomicas/oviedo/" },
  openGraph: {
    type: "website",
    url: "/jornadas-gastronomicas/oviedo/",
    title: pageTitle,
    description: pageDescription
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription
  },
  robots: { index: true, follow: true }
};

function getAsturiasToday() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function normalizePlace(value?: string) {
  return (value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\/uvi[eé]u/g, "")
    .trim();
}

function formatDate(date: string, includeYear = false) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    ...(includeYear ? { year: "numeric" } : {})
  });
}

export default async function JornadasOviedoPage() {
  const [todosLosEventos, establecimientos] = await Promise.all([
    getJornadas(),
    getEstablecimientos()
  ]);
  const hoy = getAsturiasToday();
  const eventosOviedo = todosLosEventos.filter((evento) =>
    (normalizePlace(evento.concejo) === "oviedo" || (!evento.concejo && normalizePlace(evento.localidad) === "oviedo")) &&
    (evento.tipo_evento || "jornada") !== "feria"
  );
  const proximas = eventosOviedo
    .filter((evento) => evento.fecha_fin >= hoy)
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const anteriores = eventosOviedo
    .filter((evento) => evento.fecha_fin < hoy)
    .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
  const establecimientosOviedo = establecimientos
    .filter((item) => (normalizePlace(item.concejo) === "oviedo" || (!item.concejo && normalizePlace(item.localidad) === "oviedo")) && item.estado !== "cerrado")
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Jornadas gastronómicas", item: `${siteUrl}/jornadas-gastronomicas/` },
      { "@type": "ListItem", position: 3, name: "Oviedo", item: `${siteUrl}/jornadas-gastronomicas/oviedo/` }
    ]
  };

  return (
    <article className="content-page oviedo-agenda-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <div className="detail-topline">
        <Link href="/">Inicio</Link><span>/</span><Link href="/jornadas-gastronomicas/">Jornadas gastronómicas</Link><span>/</span><span>Oviedo</span>
      </div>

      <header className="oviedo-agenda-hero">
        <span className="eyebrow">AGENDA GASTRONÓMICA · OVIEDO / UVIÉU</span>
        <h1>Jornadas gastronómicas en Oviedo</h1>
        <p className="oviedo-agenda-lead">Una agenda para seguir las celebraciones gastronómicas de Oviedo, descubrir los platos que forman parte de su identidad y localizar las próximas citas en restaurantes y establecimientos de la ciudad.</p>
        <div className="oviedo-agenda-meta">
          <span>{proximas.length} {proximas.length === 1 ? "próxima cita confirmada" : "próximas citas confirmadas"}</span>
          <Link href="/calendario/">Consultar calendario de Asturias ↗</Link>
        </div>
      </header>

      <section className="oviedo-agenda-section" aria-labelledby="proximas-oviedo">
        <span className="eyebrow">AGENDA ACTUALIZADA</span>
        <h2 id="proximas-oviedo">Próximas jornadas gastronómicas en Oviedo</h2>
        {proximas.length ? (
          <div className="event-grid">
            {proximas.map((evento) => (
              <article className="event-card" key={evento.slug}>
                <div className="event-card-index" aria-hidden="true">
                  <strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong>
                  <span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span>
                </div>
                <div className="event-card-content">
                  <span className="event-location">Oviedo · {evento.concejo}</span>
                  <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
                  <p>{evento.descripcion_corta}</p>
                  <span className="event-dates">{formatDate(evento.fecha_inicio, true)} — {formatDate(evento.fecha_fin, true)}</span>
                  {evento.producto_protagonista && <p className="listing-product"><strong>Producto:</strong> {evento.producto_protagonista}</p>}
                  <Link className="text-link" href={`/jornadas/${evento.slug}/`}>Consultar jornada <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="oviedo-agenda-empty">
            <h3>Estamos pendientes de las próximas convocatorias.</h3>
            <p>En este momento no tenemos nuevas jornadas gastronómicas de Oviedo con fechas futuras confirmadas en nuestra agenda. Incorporaremos aquí las próximas ediciones cuando sus organizadores publiquen la información.</p>
            <p>Mientras tanto, puedes consultar las <Link href="/jornadas-gastronomicas/">jornadas anunciadas en el resto de Asturias</Link> y el <Link href="/calendario/">calendario gastronómico</Link>.</p>
          </div>
        )}
      </section>

      <section className="oviedo-agenda-section oviedo-tradition-section">
        <span className="eyebrow">GASTRONOMÍA Y TRADICIÓN</span>
        <h2>El Desarme, una de las grandes citas gastronómicas de Oviedo</h2>
        <p>Hablar de gastronomía ovetense es hablar del Desarme. Cada 19 de octubre, la ciudad recuerda esta celebración con un menú tradicional compuesto por garbanzos con bacalao y espinacas, callos al estilo de Oviedo y arroz con leche. La fiesta cuenta con una larga trayectoria y está reconocida como Fiesta de Interés Turístico Nacional.</p>
        <p>La programación y las actividades pueden variar en cada edición. Cuando se anuncien nuevas jornadas, menús o propuestas vinculadas al Desarme, añadiremos sus fechas y establecimientos a esta agenda.</p>
        <a className="text-link" href="https://www.spain.info/es/agenda/fiesta-desarme-oviedo/" target="_blank" rel="noopener noreferrer">Información turística sobre el Desarme ↗</a>
      </section>


      <section className="oviedo-agenda-section oviedo-recent-events">
        <span className="eyebrow">OTRAS CITAS DOCUMENTADAS</span>
        <h2>Callos y fabes: jornadas gastronómicas recientes</h2>
        <p>El calendario gastronómico de Oviedo también se construye alrededor de productos y platos concretos. En 2026 se anunciaron, entre otras, estas celebraciones. Sus fechas corresponden a ediciones ya celebradas y no son convocatorias vigentes.</p>
        <div className="oviedo-recent-event-grid">
          <article>
            <span>5–16 DE MARZO DE 2026</span>
            <h3>Jornadas de los Callos al estilo Oviedo</h3>
            <p>Una cita dedicada a una de las elaboraciones más reconocibles de la cocina ovetense, con propuestas en distintos establecimientos de la ciudad.</p>
            <a href="https://www.turismoasturias.es/agenda-de-asturias/gastronomia?_as_asac_calendar_suite_CalendarSuitePortlet_INSTANCE_jr0cMeS144cd_calendarBookingId=15978633&_as_asac_calendar_suite_CalendarSuitePortlet_INSTANCE_jr0cMeS144cd_calendarPath=%2Fhtml%2Fsuite%2Fdisplays%2Fdetail.jsp&_as_asac_calendar_suite_CalendarSuitePortlet_INSTANCE_jr0cMeS144cd_orientation=portrait&_as_asac_calendar_suite_CalendarSuitePortlet_INSTANCE_jr0cMeS144cd_template=ddmTemplate_4052002&_as_asac_calendar_suite_CalendarSuitePortlet_INSTANCE_jr0cMeS144cd_time=&_as_asac_calendar_suite_CalendarSuitePortlet_INSTANCE_jr0cMeS144cd_urlTitle=jornadas-de-los-callos-al-estilo-oviedo" target="_blank" rel="noopener noreferrer">Consultar referencia en Turismo Asturias ↗</a>
          </article>
          <article>
            <span>13–15 DE NOVIEMBRE DE 2026</span>
            <h3>IV Jornadas Gastronómicas de las Fabes de la Manxoya</h3>
            <p>Una cita dedicada a las Fabes de la Manxoya, incorporada al calendario gastronómico ovetense en su cuarta edición.</p>
            <a href="https://www.fiestastur.es/iv-jornadas-gastronomicas-fabes-de-la-manxoya-oviedo-2026/fiestas" target="_blank" rel="noopener noreferrer">Consultar información de la edición de 2026 ↗</a>
          </article>
        </div>
      </section>

      {anteriores.length > 0 && (
        <section className="oviedo-agenda-section">
          <span className="eyebrow">EDICIONES ANTERIORES</span>
          <h2>Jornadas gastronómicas celebradas en Oviedo</h2>
          <p>Estas citas ya han terminado, pero forman parte del calendario gastronómico de la ciudad y permiten consultar cómo han sido otras ediciones.</p>
          <div className="oviedo-past-list">
            {anteriores.map((evento) => (
              <article key={evento.slug}>
                <div><strong>{evento.nombre}</strong><span>{formatDate(evento.fecha_inicio, true)} — {formatDate(evento.fecha_fin, true)}</span></div>
                <Link href={`/jornadas/${evento.slug}/`}>Ver ficha ↗</Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {establecimientosOviedo.length > 0 && (
        <section className="oviedo-agenda-section oviedo-establishments-section">
          <span className="eyebrow">DÓNDE DESCUBRIR LA GASTRONOMÍA LOCAL</span>
          <h2>Establecimientos gastronómicos en Oviedo</h2>
          <p>Consulta los establecimientos de Oviedo incluidos en nuestro directorio y las jornadas en las que participan.</p>
          <div className="oviedo-establishments-list">
            {establecimientosOviedo.map((item) => (
              <Link href={`/establecimientos/${item.slug}/`} key={item.slug}>
                <span>{item.nombre}</span><span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <Link className="text-link" href="/establecimientos/">Ver el directorio completo de Asturias ↗</Link>
        </section>
      )}

      <section className="oviedo-agenda-bottom">
        <div>
          <span className="eyebrow">SIGUE EXPLORANDO</span>
          <h2>Más jornadas y ferias gastronómicas en Asturias</h2>
          <p>La agenda reúne celebraciones de distintos concejos, mercados de productores y propuestas para descubrir la gastronomía asturiana durante todo el año.</p>
        </div>
        <nav aria-label="Otras secciones gastronómicas">
          <Link href="/jornadas-gastronomicas/">Todas las jornadas gastronómicas <span>↗</span></Link>
          <Link href="/ferias-agroalimentarias/">Ferias agroalimentarias y mercados <span>↗</span></Link>
          <Link href="/calendario/">Calendario gastronómico <span>↗</span></Link>
          <Link href="/turismo-gastronomico-asturias/">Guía de turismo gastronómico <span>↗</span></Link>
        </nav>
      </section>
    </article>
  );
}
