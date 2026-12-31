import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJornadas, getJornadaBySlug } from "@/lib/sanity";

export const revalidate = 300;
import site from "@/data/site.json";

const siteUrl = site.url;

export async function generateStaticParams() {
  const eventos = await getJornadas();
  return eventos.map((evento) => ({ slug: evento.slug }));
}

function getAsturiasToday() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function getSchemaEventStatus(evento: { estado_evento?: string; fecha_fin: string }) {
  if (evento.estado_evento === "cancelado") return "https://schema.org/EventCancelled";
  if (evento.estado_evento === "aplazado") return "https://schema.org/EventPostponed";
  return evento.fecha_fin < getAsturiasToday()
    ? "https://schema.org/EventCompleted"
    : "https://schema.org/EventScheduled";
}

function formatDate(date: string, year = false) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", ...(year ? { year: "numeric" } : {}) });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const evento = await getJornadaBySlug(slug);
  if (!evento) return { title: "Jornada no encontrada", robots: { index: false, follow: false } };
  const rawTitle = evento.seo_title || `${evento.nombre} | Asturias`;
  const seoTitle = rawTitle.length > 60 && rawTitle.endsWith(" | Asturias a la Mesa")
    ? rawTitle.replace(" | Asturias a la Mesa", " | Asturias")
    : rawTitle;
  const rawDescription = evento.seo_description || evento.descripcion_corta;
  const seoDescription = rawDescription.length > 160
    ? `${rawDescription.slice(0, 157).replace(/\s+\S*$/, "")}…`
    : rawDescription;
  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    alternates: { canonical: `/jornadas/${evento.slug}/` },
    openGraph: { title: seoTitle, description: seoDescription, type: "article", url: `/jornadas/${evento.slug}/` },
    twitter: { card: "summary", title: seoTitle, description: seoDescription },
    robots: { index: true, follow: true }
  };
}

export default async function JornadaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [evento, eventos] = await Promise.all([getJornadaBySlug(slug), getJornadas()]);
  if (!evento) notFound();

  const relacionadas = eventos
    .filter(e => e.slug !== evento.slug && (e.tipo_evento || "jornada") === (evento.tipo_evento || "jornada"))
    .sort((a, b) => {
      const relevancia = (e: typeof evento) =>
        e.concejo && e.concejo === evento.concejo ? 0 :
        e.comarca && e.comarca === evento.comarca ? 1 : 2;
      return relevancia(a) - relevancia(b) || a.fecha_inicio.localeCompare(b.fecha_inicio);
    })
    .slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Event",
    name: evento.nombre, description: evento.descripcion || evento.descripcion_corta,
    startDate: evento.fecha_inicio, endDate: evento.fecha_fin,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: getSchemaEventStatus(evento),
    location: { "@type": "Place", name: evento.localidad, address: { "@type": "PostalAddress", ...(evento.direccion ? { streetAddress: evento.direccion } : {}), addressLocality: evento.localidad, addressRegion: "Asturias", addressCountry: "ES" } },
    url: `${siteUrl}/jornadas/${evento.slug}/`,
    ...(evento.imagen ? { image: evento.imagen } : {}),
    ...(evento.organizador ? { organizer: { "@type": "Organization", name: evento.organizador } } : {}),
    inLanguage: "es-ES"
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
      { "@type": "ListItem", position: 2, name: evento.tipo_evento === "feria" ? "Ferias agroalimentarias" : "Jornadas gastronómicas", item: `${siteUrl}${evento.tipo_evento === "feria" ? "/ferias-agroalimentarias/" : "/jornadas-gastronomicas/"}` },
      { "@type": "ListItem", position: 3, name: evento.nombre, item: `${siteUrl}/jornadas/${evento.slug}/` }
    ]
  };
  const enlacesEstablecimientos = evento.enlaces_establecimientos || [];
  const esFeria = evento.tipo_evento === "feria";
  const categoriaHref = esFeria ? "/ferias-agroalimentarias/" : "/jornadas-gastronomicas/";
  const categoriaLabel = esFeria ? "Ferias agroalimentarias" : "Jornadas gastronómicas";
  const descripcionCorta = evento.descripcion_corta?.trim() || evento.descripcion?.trim() || "";
  const descripcionCompleta = evento.descripcion?.trim() || "";
  const descripcionAmpliada = descripcionCompleta && descripcionCompleta.replace(/\s+/g, " ") !== descripcionCorta.replace(/\s+/g, " ")
    ? descripcionCompleta
    : null;
  const mapsUrl = evento.direccion
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([evento.direccion, evento.localidad, evento.concejo, "Asturias"].filter(Boolean).join(", "))}`
    : null;
  const concejoNormalizado = (evento.concejo || evento.localidad)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
  const agendaTerritorial = concejoNormalizado === "oviedo"
    ? { href: "/jornadas-gastronomicas/oviedo/", label: "Oviedo" }
    : concejoNormalizado === "gijon"
      ? { href: "/jornadas-gastronomicas/gijon/", label: "Gijón" }
      : concejoNormalizado === "mieres"
        ? { href: "/jornadas-gastronomicas/mieres/", label: "Mieres" }
        : concejoNormalizado === "llanes"
          ? { href: "/jornadas-gastronomicas/llanes/", label: "Llanes" }
          : null;

  return <article className="event-detail-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
    <div className="detail-topline"><Link href={categoriaHref}>{categoriaLabel}</Link><span>/</span><Link href="/calendario/">Calendario</Link><span>/</span><span>{evento.localidad}</span></div>
    <header className="detail-hero">
      <div className="detail-hero-copy">
        <span className="eyebrow">{esFeria ? "FERIA AGROALIMENTARIA" : "JORNADA GASTRONÓMICA"} · {evento.comarca?.toUpperCase() || "ASTURIAS"}</span>
        <h1>{evento.nombre}</h1>
        <p className="detail-lead">{descripcionCorta}</p>
        <div className="detail-hero-meta"><span>{evento.localidad}{evento.concejo && evento.concejo !== evento.localidad ? ` · ${evento.concejo}` : ""}</span><i /> <span>{formatDate(evento.fecha_inicio)} — {formatDate(evento.fecha_fin)}</span></div>
      </div>
      <aside className="detail-date-stamp">
        <span>EN EL CALENDARIO</span>
        <strong>{new Date(evento.fecha_inicio + "T00:00:00").getDate().toString().padStart(2,"0")}</strong>
        <em>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</em>
        <small>{evento.localidad.toUpperCase()}</small>
      </aside>
    </header>
    <div className="detail-layout">
      <div className="detail-article">
        {descripcionAmpliada && <section className="detail-story">
          <span className="eyebrow">EL CONTEXTO DE LA CITA</span>
          <h2>{evento.producto_protagonista ? `Una celebración dedicada a ${evento.producto_protagonista.toLowerCase()}.` : "Qué hace especial esta celebración."}</h2>
          <p>{descripcionAmpliada}</p>
        </section>}
        {(evento.menu || evento.producto_protagonista) && <section className="detail-food-note">
          <span className="eyebrow">{evento.producto_protagonista ? "EL PRODUCTO PROTAGONISTA" : "LA PROPUESTA GASTRONÓMICA"}</span>
          <h2>{evento.producto_protagonista || "La propuesta gastronómica"}</h2>
          {evento.menu && <p>{evento.menu}</p>}
        </section>}
        {evento.participantes && evento.participantes.length > 0 && <section className="detail-participants">
          <span className="eyebrow">DÓNDE DISFRUTARLA</span>
          <h2>Establecimientos participantes</h2>
          <ul>{evento.participantes.map(nombre => { const enlace = enlacesEstablecimientos.find(item => item.nombre === nombre); return <li key={nombre}>{enlace?.slug ? <Link href={`/establecimientos/${enlace.slug}/`}>{nombre} ↗</Link> : enlace?.url ? <a href={enlace.url} target="_blank" rel="noopener noreferrer">{nombre} ↗</a> : nombre}{enlace?.desde && enlace?.hasta ? <small className="participant-dates"> · {formatDate(enlace.desde)}–{formatDate(enlace.hasta)}</small> : null}</li>; })}</ul>
        </section>}
        <section className="detail-source">
          <div><span className="eyebrow">INFORMACIÓN CONTRASTADA</span><p>Última comprobación: {formatDate(evento.ultima_verificacion, true)}.</p></div>
          <a href={evento.fuente_url} target="_blank" rel="noopener noreferrer">Consultar fuente original ↗</a>
          {evento.imagen_credito && <p className="detail-image-credit">Imagen: {evento.imagen_credito}{evento.imagen_licencia ? ` · ${evento.imagen_licencia}` : ""}{evento.imagen_fuente_url ? <> · <a href={evento.imagen_fuente_url} target="_blank" rel="noopener noreferrer">Licencia y procedencia</a></> : null}</p>}
        </section>
      </div>
      <aside className="detail-sidebar">
        <div className="detail-facts">
          <span className="eyebrow">PREPARA LA VISITA</span>
          <h2>En la agenda</h2>
          <dl>
            <div><dt>Fechas</dt><dd>{formatDate(evento.fecha_inicio, true)} — {formatDate(evento.fecha_fin, true)}</dd></div>
            <div><dt>Localidad</dt><dd>{evento.localidad}</dd></div>
            {evento.concejo && <div><dt>Concejo</dt><dd>{evento.concejo}</dd></div>}
            {evento.comarca && <div><dt>Comarca</dt><dd>{evento.comarca}</dd></div>}
            {evento.organizador && <div><dt>Organiza</dt><dd>{evento.organizador}</dd></div>}
            {evento.precio && <div><dt>Precio</dt><dd>{evento.precio}</dd></div>}
            {evento.direccion && <div><dt>Dirección</dt><dd>{evento.direccion}{mapsUrl && <a className="detail-directions-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">Ver cómo llegar ↗</a>}</dd></div>}
            {evento.horario && <div><dt>Horario</dt><dd>{evento.horario}</dd></div>}
            {evento.telefono && <div><dt>Teléfono</dt><dd><a href={`tel:${evento.telefono.replace(/[^\d+]/g, "")}`}>{evento.telefono}</a></dd></div>}
          </dl>
          <p className="detail-advice">{esFeria ? "Antes de desplazarte, comprueba los horarios y la programación en la fuente oficial." : "Antes de acudir, confirma horarios, disponibilidad y condiciones de reserva con la organización o los establecimientos."}</p>
          {evento.reservas_url && <a className="detail-reserve-link" href={evento.reservas_url} target="_blank" rel="noreferrer">Información y reservas ↗</a>}
        </div>
        <div className="detail-back-card"><span>¿BUSCAS MÁS PLANES?</span><p>Consulta las próximas citas gastronómicas de Asturias.</p><Link href="/calendario/">Abrir calendario ↗</Link></div>
      </aside>
    </div>

    {relacionadas.length > 0 && <section className="detail-related">
      <div className="detail-related-heading">
        <div><span className="eyebrow">SIGUE DESCUBRIENDO</span><h2>Otras citas gastronómicas</h2><p>Más eventos para seguir recorriendo Asturias a través de su gastronomía.</p></div>
        <Link className="detail-related-all" href={categoriaHref}>Ver {esFeria ? "todas las ferias" : "todas las jornadas"} ↗</Link>
      </div>
      <div className="detail-related-track" aria-label="Otras jornadas gastronómicas">
        {relacionadas.map(e => <article className="detail-related-card" key={e.slug}>
          <Link className="detail-related-card-link" href={`/jornadas/${e.slug}/`}>
            <div className="detail-related-placeholder"><strong>{String(new Date(e.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong><span>{new Date(e.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span></div>
            <div className="detail-related-card-content">
              <span>{e.localidad}{e.concejo && e.concejo !== e.localidad ? ` · ${e.concejo}` : ""}</span>
              <strong>{e.nombre}</strong>
              <small>{formatDate(e.fecha_inicio)} — {formatDate(e.fecha_fin)}</small>
              <i aria-hidden="true">↗</i>
            </div>
          </Link>
        </article>)}
      </div>
    </section>}
    <footer className="detail-footer-links">
      <Link href={categoriaHref}>← Volver a {esFeria ? "todas las ferias" : "todas las jornadas"}</Link>
      {agendaTerritorial && <Link href={agendaTerritorial.href}>Agenda gastronómica de {agendaTerritorial.label} ↗</Link>}
      <Link href="/calendario/">Ver calendario de Asturias ↗</Link>
      <Link href="/turismo-gastronomico-asturias/">Guía de turismo gastronómico ↗</Link>
    </footer>
  </article>;
}
