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
  const seriesOviedo = [
    {
      slug: "jornadas-desarme-oviedo-2026",
      titulo: "Jornadas Gastronómicas del Desarme",
      producto: "El menú tradicional del Desarme",
      descripcion: "La gran cita gastronómica de Oviedo gira en torno a los garbanzos con bacalao y espinacas, los callos al estilo local y el arroz con leche. El 19 de octubre es el día tradicional de esta celebración, declarada Fiesta de Interés Turístico Nacional.",
      proxima: `Día tradicional: 19 de octubre de ${Number(hoy.slice(0, 4)) + (hoy.slice(5) > "10-19" ? 1 : 0)}. Fechas de las jornadas pendientes de confirmación.`,
      ultimaEdicion: "Edición 2026: del 15 al 25 de octubre."
    },
    {
      slug: "jornadas-callos-estilo-oviedo-2026",
      titulo: "Jornadas de los Callos al Estilo Oviedo",
      producto: "Callos al estilo Oviedo",
      descripcion: "Una celebración dedicada a una de las elaboraciones más reconocibles de la cocina ovetense. Los establecimientos participantes ofrecen distintas formas de disfrutar los callos, desde raciones y cazuelitas hasta menús.",
      proxima: `Próxima edición prevista en marzo de ${Number(hoy.slice(0, 4)) + (Number(hoy.slice(5, 7)) > 3 ? 1 : 0)}. Fechas pendientes de publicación.`,
      ultimaEdicion: "Última edición documentada: del 5 al 16 de marzo de 2026."
    },
    {
      slug: "jornadas-fabes-manxoya-oviedo-2026",
      titulo: "Jornadas Gastronómicas de las Fabes de la Manxoya",
      producto: "Fabes de la Manxoya",
      descripcion: "Estas jornadas ponen el foco en las Fabes de la Manxoya y en el producto agrícola del entorno rural de Oviedo. Su cuarta edición formó parte del calendario gastronómico del concejo en noviembre de 2026.",
      proxima: `Próxima edición prevista en noviembre de ${Number(hoy.slice(0, 4)) + (Number(hoy.slice(5, 7)) > 11 ? 1 : 0)}. Fechas pendientes de publicación.`,
      ultimaEdicion: "Última edición documentada: del 13 al 15 de noviembre de 2026."
    }
  ];
  const slugsSeries = new Set(seriesOviedo.map((serie) => serie.slug));
  const anteriores = eventosOviedo
    .filter((evento) => evento.fecha_fin < hoy && !slugsSeries.has(evento.slug))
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
        <span className="eyebrow">CELEBRACIONES RECURRENTES</span>
        <h2>Jornadas gastronómicas que vuelven cada año a Oviedo</h2>
        <p>Oviedo cuenta con un calendario propio de celebraciones en torno a platos y productos muy ligados a la ciudad y a su entorno. Aquí reunimos las citas recurrentes, explicamos qué las hace especiales e indicamos cuándo se espera la próxima edición. Las fechas concretas solo se darán por confirmadas cuando las publiquen sus organizadores.</p>
        <div className="oviedo-series-grid">
          {seriesOviedo.map((serie) => {
            const edicionAnterior = eventosOviedo.find((evento) => evento.slug === serie.slug);
            return (
              <article className="oviedo-series-card" key={serie.slug}>
                <span className="eyebrow">{serie.producto}</span>
                <h3>{serie.titulo}</h3>
                <p>{serie.descripcion}</p>
                <div className="oviedo-series-next">{serie.proxima}</div>
                <span className="oviedo-series-last">{serie.ultimaEdicion}</span>
                {edicionAnterior ? (
                  <Link className="text-link" href={`/jornadas/${edicionAnterior.slug}/`}>Consultar ficha de la edición 2026 <span aria-hidden="true">↗</span></Link>
                ) : (
                  <span className="oviedo-series-pending">La ficha de la edición anterior se incorporará a la agenda.</span>
                )}
              </article>
            );
          })}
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
