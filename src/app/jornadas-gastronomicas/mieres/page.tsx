import type { Metadata } from "next";
import Link from "next/link";
import site from "@/data/site.json";
import { getEstablecimientos, getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const pageTitle = "Jornadas gastronómicas en Mieres | Agenda y fechas";
const pageDescription = "Consulta las jornadas gastronómicas de Mieres: Pote de Turón, De Callos por Mieres, la Cazuelina y Mieres de Pinchu.";
const siteUrl = site.url;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/jornadas-gastronomicas/mieres/" },
  openGraph: {
    type: "website",
    url: "/jornadas-gastronomicas/mieres/",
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
    .trim();
}

function formatDate(date: string, includeYear = false) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    ...(includeYear ? { year: "numeric" } : {})
  });
}

export default async function JornadasMieresPage() {
  const [todosLosEventos, establecimientos] = await Promise.all([
    getJornadas(),
    getEstablecimientos()
  ]);
  const hoy = getAsturiasToday();
  const eventosMieres = todosLosEventos.filter((evento) =>
    (normalizePlace(evento.concejo) === "mieres" || (!evento.concejo && normalizePlace(evento.localidad) === "mieres")) &&
    (evento.tipo_evento || "jornada") !== "feria"
  );
  const proximas = eventosMieres
    .filter((evento) => evento.fecha_fin >= hoy)
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const seriesMieres = [
    {
      match: "callos por mieres",
      titulo: "Jornadas Gastronómicas «De Callos por Mieres»",
      producto: "Callos",
      descripcion: "Una cita de cocina tradicional que reúne a establecimientos del concejo en torno a los callos, con distintas interpretaciones de este plato y propuestas para disfrutarlo en restaurantes y sidrerías.",
      mes: "febrero y marzo",
      diaFinHabitual: "03-08"
    },
    {
      match: "cazuelina",
      titulo: "Jornadas Gastronómicas de la Cazuelina",
      producto: "Cocina en cazuela",
      descripcion: "Una de las convocatorias hosteleras de primavera de Mieres. Los establecimientos participantes presentan elaboraciones servidas en cazuela y convierten la degustación en un recorrido por la cocina local.",
      mes: "mayo",
      diaFinHabitual: "05-24"
    },
    {
      match: "mieres de pinchu",
      titulo: "Mieres de Pinchu",
      producto: "Pinchos y cocina en miniatura",
      descripcion: "El concurso invita a recorrer los bares y restaurantes de Mieres a través de pinchos creados para la ocasión. El público puede participar en la elección de la propuesta más popular.",
      mes: "octubre y noviembre",
      diaFinHabitual: "11-02"
    },
    {
      match: "pote de turón",
      titulo: "Jornadas Gastronómicas del Pote de Turón",
      producto: "Pote minero de Turón",
      descripcion: "La cita gastronómica más arraigada del valle de Turón rinde homenaje al pote minero y coincide con la festividad de Santa Bárbara. Está declarada Fiesta de Interés Turístico del Principado de Asturias y reúne a establecimientos hosteleros del valle.",
      mes: "noviembre y diciembre",
      diaFinHabitual: "12-08"
    }
  ];
  const anteriores = eventosMieres
    .filter((evento) => evento.fecha_fin < hoy && !seriesMieres.some((serie) => evento.nombre.toLowerCase().includes(serie.match)))
    .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
  const establecimientosMieres = establecimientos
    .filter((item) => (normalizePlace(item.concejo) === "mieres" || (!item.concejo && normalizePlace(item.localidad) === "mieres")) && item.estado !== "cerrado")
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Jornadas gastronómicas", item: `${siteUrl}/jornadas-gastronomicas/` },
      { "@type": "ListItem", position: 3, name: "Mieres", item: `${siteUrl}/jornadas-gastronomicas/mieres/` }
    ]
  };

  return (
    <article className="content-page oviedo-agenda-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <div className="detail-topline">
        <Link href="/">Inicio</Link><span>/</span><Link href="/jornadas-gastronomicas/">Jornadas gastronómicas</Link><span>/</span><span>Mieres</span>
      </div>

      <header className="oviedo-agenda-hero">
        <span className="eyebrow">AGENDA GASTRONÓMICA · MIERES / MIERES DEL CAMÍN</span>
        <h1>Jornadas gastronómicas en Mieres</h1>
        <p className="oviedo-agenda-lead">Una agenda para recorrer la gastronomía de Mieres y sus valles: del pote minero de Turón a los callos, las cazuelinas y los pinchos. Aquí encontrarás las próximas convocatorias y las claves para entender qué hace singular a cada celebración.</p>
        <div className="oviedo-agenda-meta">
          <span>{proximas.length} {proximas.length === 1 ? "próxima cita confirmada" : "próximas citas confirmadas"}</span>
          <Link href="/calendario/">Consultar calendario de Asturias ↗</Link>
        </div>
      </header>

      <section className="oviedo-agenda-section" aria-labelledby="proximas-mieres">
        <span className="eyebrow">AGENDA ACTUALIZADA</span>
        <h2 id="proximas-mieres">Próximas jornadas gastronómicas en Mieres</h2>
        {proximas.length ? (
          <div className="event-grid">
            {proximas.map((evento) => (
              <article className="event-card" key={evento.slug}>
                <div className="event-card-index" aria-hidden="true">
                  <strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong>
                  <span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span>
                </div>
                <div className="event-card-content">
                  <span className="event-location">{evento.localidad} · Mieres</span>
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
            <p>En este momento no tenemos nuevas jornadas gastronómicas de Mieres con fechas futuras confirmadas en nuestra agenda. Incorporaremos aquí las próximas ediciones cuando sus organizadores publiquen la información.</p>
            <p>Mientras tanto, puedes consultar las <Link href="/jornadas-gastronomicas/">jornadas anunciadas en el resto de Asturias</Link> y el <Link href="/calendario/">calendario gastronómico</Link>.</p>
          </div>
        )}
      </section>

      <section className="oviedo-agenda-section territory-editorial-section" aria-labelledby="mieres-gastronomia-guia">
        <span className="eyebrow">COCINA Y MEMORIA DEL TERRITORIO</span>
        <h2 id="mieres-gastronomia-guia">En Mieres, la gastronomía también cuenta la historia de sus valles</h2>
        <p>Las jornadas del concejo tienen personalidad propia porque no se concentran en una sola localidad ni en un único formato. El pote de Turón conecta la cocina con la memoria minera; las citas del centro de Mieres invitan a recorrer bares, sidrerías y restaurantes.</p>
        <div className="territory-guide-grid">
          <article>
            <span>TURÓN · FINAL DE OTOÑO</span>
            <h3>Qué hace singular al pote minero</h3>
            <p>Las Jornadas del Pote de Turón coinciden tradicionalmente con Santa Bárbara, patrona de los mineros. El pote del valle tiene una identidad reconocible: un caldo más ligero y con fabes deshechas que ayudan a darle cuerpo. La celebración está declarada Fiesta de Interés Turístico del Principado de Asturias.</p>
          </article>
          <article>
            <span>MIERES · COCINA DE CUCHARA</span>
            <h3>Callos y cazuelinas</h3>
            <p>«De Callos por Mieres» pone el foco en una receta de cocina lenta y de tradición hostelera. Las jornadas de la Cazuelina, por su parte, permiten descubrir distintas elaboraciones servidas en este recipiente. Son propuestas diferentes: una gira alrededor de un plato concreto y la otra invita a comparar recetas de varios establecimientos.</p>
          </article>
          <article>
            <span>MIERES · RECORRIDO DE BARES</span>
            <h3>La cocina en formato pequeño</h3>
            <p>Mieres de Pinchu propone otro ritmo: recorrer varios locales y probar creaciones individuales. Es una opción práctica para quien quiere conocer distintos establecimientos en una misma salida, sin plantear la visita como una comida de menú.</p>
          </article>
        </div>
        <p className="territory-guide-note">Si vienes por las Jornadas del Pote, la visita puede completarse con el patrimonio industrial del valle de Turón, incluido el Pozu Santa Bárbara. Comprueba previamente los horarios y condiciones de visita de los equipamientos.</p>
      </section>

      <section className="oviedo-agenda-section oviedo-tradition-section">
        <span className="eyebrow">CELEBRACIONES RECURRENTES</span>
        <h2>Jornadas gastronómicas que vuelven cada año a Mieres</h2>
        <p>El calendario gastronómico de Mieres se reparte entre el centro del concejo y localidades como Turón. Aquí reunimos las citas recurrentes con ediciones recientes documentadas e indicamos cuándo se espera la siguiente convocatoria. Las fechas concretas solo se darán por confirmadas cuando las publiquen sus organizadores.</p>
        <div className="oviedo-series-grid">
          {seriesMieres.map((serie) => {
            const ediciones = eventosMieres
              .filter((evento) => evento.nombre.toLowerCase().includes(serie.match))
              .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
            const edicionAnterior = ediciones.find((evento) => evento.fecha_fin < hoy);
            const proximaEdicion = ediciones
              .filter((evento) => evento.fecha_fin >= hoy)
              .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio))[0];
            const siguienteAnio = Number(hoy.slice(0, 4)) + (hoy.slice(5) > serie.diaFinHabitual ? 1 : 0);
            const textoProxima = proximaEdicion
              ? `Próximas jornadas confirmadas: del ${formatDate(proximaEdicion.fecha_inicio, true)} al ${formatDate(proximaEdicion.fecha_fin, true)}.`
              : `Periodo habitual orientativo: ${serie.mes}. La próxima convocatoria y sus fechas están pendientes de confirmación.`;
            return (
              <article className="oviedo-series-card" key={serie.match}>
                <span className="eyebrow">{serie.producto}</span>
                <h3>{serie.titulo}</h3>
                <p>{serie.descripcion}</p>
                <div className="oviedo-series-next">{textoProxima}</div>
                {edicionAnterior ? (
                  <>
                    <span className="oviedo-series-last">Última edición: del {formatDate(edicionAnterior.fecha_inicio, true)} al {formatDate(edicionAnterior.fecha_fin, true)}.</span>
                    <Link className="text-link" href={`/jornadas/${edicionAnterior.slug}/`}>Consultar ficha de la última edición <span aria-hidden="true">↗</span></Link>
                  </>
                ) : (
                  <span className="oviedo-series-pending">La ficha de la última edición se incorporará a la agenda.</span>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {anteriores.length > 0 && (
        <section className="oviedo-agenda-section">
          <span className="eyebrow">EDICIONES ANTERIORES</span>
          <h2>Otras jornadas gastronómicas celebradas en Mieres</h2>
          <p>Estas citas ya han terminado, pero forman parte del calendario gastronómico del concejo y permiten consultar otras propuestas celebradas en sus establecimientos.</p>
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

      {establecimientosMieres.length > 0 && (
        <section className="oviedo-agenda-section oviedo-establishments-section">
          <span className="eyebrow">DÓNDE DESCUBRIR LA GASTRONOMÍA LOCAL</span>
          <h2>Establecimientos gastronómicos en Mieres</h2>
          <p>Consulta los establecimientos de Mieres incluidos en nuestro directorio y las jornadas en las que participan.</p>
          <div className="oviedo-establishments-list">
            {establecimientosMieres.map((item) => (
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
          <Link href="/jornadas-gastronomicas/oviedo/">Jornadas gastronómicas en Oviedo <span>↗</span></Link>
          <Link href="/jornadas-gastronomicas/gijon/">Jornadas gastronómicas en Gijón <span>↗</span></Link>
          <Link href="/jornadas-gastronomicas/llanes/">Jornadas gastronómicas en Llanes <span>↗</span></Link>
          <Link href="/ferias-agroalimentarias/">Ferias agroalimentarias y mercados <span>↗</span></Link>
          <Link href="/calendario/">Calendario gastronómico <span>↗</span></Link>
          <Link href="/turismo-gastronomico-asturias/">Guía de turismo gastronómico <span>↗</span></Link>
        </nav>
      </section>
    </article>
  );
}
