import type { Metadata } from "next";
import Link from "next/link";
import { getJornadasGastronomicas } from "@/lib/sanity";
import type { Jornada } from "@/lib/types";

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

function getTodayInAsturias() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function dateAtNoon(date: string) {
  return new Date(`${date}T12:00:00`);
}

function formatDate(date: string, includeYear = true) {
  return dateAtNoon(date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    ...(includeYear ? { year: "numeric" } : {})
  });
}

function formatDateRange(start: string, end: string) {
  if (start === end) return formatDate(start);
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  if (sameMonth) {
    const endDate = dateAtNoon(end);
    return `${dateAtNoon(start).getDate()}–${endDate.getDate()} de ${endDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" })}`;
  }
  if (sameYear) return `${formatDate(start, false)} – ${formatDate(end)}`;
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function groupByMonth(events: Jornada[]) {
  const groups = new Map<string, Jornada[]>();
  for (const event of events) {
    const key = event.fecha_inicio.slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), event]);
  }
  return Array.from(groups.entries()).map(([key, items]) => ({
    key,
    label: dateAtNoon(`${key}-15`).toLocaleDateString("es-ES", { month: "long", year: "numeric" }),
    items
  }));
}

function EventCard({ evento, today }: { evento: Jornada; today: string }) {
  const ongoing = evento.fecha_inicio <= today && evento.fecha_fin >= today;
  const start = dateAtNoon(evento.fecha_inicio);
  return (
    <article className="agenda-event-card">
      <div className="agenda-event-date" aria-label={formatDate(evento.fecha_inicio)}>
        <strong>{String(start.getDate()).padStart(2, "0")}</strong>
        <span>{start.toLocaleDateString("es-ES", { month: "short" }).replace(".", "")}</span>
      </div>
      <div className="agenda-event-body">
        <div className="agenda-event-overline">
          <span>{evento.localidad}{evento.concejo && evento.concejo !== evento.localidad ? ` · ${evento.concejo}` : ""}</span>
          <span className={ongoing ? "agenda-event-status is-live" : "agenda-event-status"}>
            {ongoing ? "En curso" : "Próximamente"}
          </span>
        </div>
        <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
        <p>{evento.descripcion_corta}</p>
        <div className="agenda-event-bottom">
          <span className="agenda-event-range">{formatDateRange(evento.fecha_inicio, evento.fecha_fin)}</span>
          {evento.producto_protagonista && <span className="agenda-event-product">{evento.producto_protagonista}</span>}
          <Link className="agenda-event-more" href={`/jornadas/${evento.slug}/`} aria-label={`Ver detalles de ${evento.nombre}`}>
            Ver jornada <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function JornadasPage() {
  const today = getTodayInAsturias();
  const allEvents = await getJornadasGastronomicas();
  const upcoming = allEvents
    .filter((event) => event.fecha_fin >= today)
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio) || a.nombre.localeCompare(b.nombre));
  const past = allEvents
    .filter((event) => event.fecha_fin < today)
    .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio) || a.nombre.localeCompare(b.nombre));
  const monthGroups = groupByMonth(upcoming);

  return (
    <main className="content-page gastronomic-listing">
      <header className="agenda-listing-hero">
        <span className="eyebrow">AGENDA GASTRONÓMICA · ASTURIAS</span>
        <h1>Una mesa, muchos planes.<br /><em>¿Cuál te espera?</em></h1>
        <p className="agenda-listing-intro">
          Recorre Asturias a través de sus jornadas gastronómicas. Aquí encontrarás las próximas citas ordenadas por fecha, con sus localidades, productos protagonistas y toda la información para organizar tu visita.
        </p>
        <div className="agenda-listing-paths" aria-label="Otras formas de explorar la agenda">
          <Link href="/calendario/"><span>01</span> Explorar por meses <span aria-hidden="true">↗</span></Link>
          <Link href="/ferias-agroalimentarias/"><span>02</span> Ferias y mercados <span aria-hidden="true">↗</span></Link>
          <Link href="/turismo-gastronomico-asturias/"><span>03</span> Conocer la gastronomía asturiana <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="agenda-listing-count">
          <strong>{upcoming.length}</strong>
          <span>{upcoming.length === 1 ? "cita por venir" : "citas por venir"}</span>
          <i aria-hidden="true" />
          <span>Actualizado con las fechas anunciadas</span>
        </div>
      </header>

      <section className="agenda-upcoming-section" aria-labelledby="agenda-upcoming-title">
        <div className="agenda-section-heading">
          <div>
            <span className="eyebrow">LO PRÓXIMO EN ASTURIAS</span>
            <h2 id="agenda-upcoming-title">Prepara tu próxima escapada</h2>
          </div>
          <span className="agenda-section-aside">En orden de celebración</span>
        </div>

        {monthGroups.length > 0 ? (
          <div className="agenda-month-groups">
            {monthGroups.map((group) => (
              <section className="agenda-month-group" key={group.key} aria-label={group.label}>
                <div className="agenda-month-heading">
                  <h3>{group.label}</h3>
                  <span>{group.items.length} {group.items.length === 1 ? "celebración" : "celebraciones"}</span>
                </div>
                <div className="agenda-event-list">
                  {group.items.map((evento) => <EventCard key={evento.slug} evento={evento} today={today} />)}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="agenda-listing-empty">
            <span className="eyebrow">PRÓXIMAMENTE</span>
            <h3>La próxima cita aún está por anunciarse.</h3>
            <p>Mientras llegan nuevas fechas, puedes consultar el calendario mensual y descubrir las celebraciones gastronómicas habituales de cada concejo.</p>
            <Link href="/calendario/">Ir al calendario gastronómico <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section className="agenda-archive-section" aria-labelledby="agenda-archive-title">
          <div className="agenda-section-heading">
            <div>
              <span className="eyebrow">EL ARCHIVO DE LA MESA</span>
              <h2 id="agenda-archive-title">Celebraciones recientes</h2>
              <p>Las jornadas que ya han tenido lugar siguen disponibles para consultar sus ediciones, participantes y referencias.</p>
            </div>
            <span className="agenda-section-aside">{past.length} jornadas celebradas</span>
          </div>
          <div className="agenda-archive-list">
            {past.map((evento) => (
              <article className="agenda-archive-item" key={evento.slug}>
                <time dateTime={evento.fecha_inicio}>{formatDate(evento.fecha_inicio)}</time>
                <div>
                  <span>{evento.localidad}{evento.concejo && evento.concejo !== evento.localidad ? ` · ${evento.concejo}` : ""}</span>
                  <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
                </div>
                <Link className="agenda-archive-arrow" href={`/jornadas/${evento.slug}/`} aria-label={`Consultar ${evento.nombre}`}>↗</Link>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="agenda-discover-section">
        <div className="agenda-discover-intro">
          <span className="eyebrow">ASTURIAS, CON CALMA</span>
          <h2>También puedes seguir el sabor de cada lugar.</h2>
          <p>Hay celebraciones que regresan cada año y forman parte de la identidad de sus concejos. Explora sus agendas locales y descubre qué merece una visita en cada época.</p>
        </div>
        <nav className="agenda-territory-links" aria-label="Jornadas gastronómicas por concejo">
          <Link href="/jornadas-gastronomicas/oviedo/"><span>01</span><strong>Oviedo</strong><small>El Desarme, callos y cocina ovetense</small><i aria-hidden="true">↗</i></Link>
          <Link href="/jornadas-gastronomicas/gijon/"><span>02</span><strong>Gijón</strong><small>Oricios, pinchos y sabor marinero</small><i aria-hidden="true">↗</i></Link>
          <Link href="/jornadas-gastronomicas/mieres/"><span>03</span><strong>Mieres</strong><small>Pote, callos y cocina de las Cuencas</small><i aria-hidden="true">↗</i></Link>
          <Link href="/jornadas-gastronomicas/llanes/"><span>04</span><strong>Llanes</strong><small>Fabes, verdinas y sabores del Oriente</small><i aria-hidden="true">↗</i></Link>
        </nav>
      </section>

      <footer className="agenda-listing-note">
        <div>
          <span className="eyebrow">ANTES DE PONERTE EN CAMINO</span>
          <h2>Fechas confirmadas, planes mejor preparados.</h2>
        </div>
        <p>La agenda se actualiza a medida que organizadores e instituciones anuncian sus programas. Las fechas y condiciones pueden cambiar; consulta siempre la ficha de cada celebración y confirma los detalles con el establecimiento antes de acudir.</p>
      </footer>
    </main>
  );
}
