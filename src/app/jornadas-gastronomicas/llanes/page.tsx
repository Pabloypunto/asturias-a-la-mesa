import type { Metadata } from "next";
import Link from "next/link";
import site from "@/data/site.json";
import { getEstablecimientos, getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const pageTitle = "Jornadas gastronómicas en Llanes | Agenda y fechas";
const pageDescription = "Consulta las jornadas gastronómicas de Llanes: fabada, fabes y verdinas, merluza y pixín, pote y tortos y cachopo.";
const siteUrl = site.url;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/jornadas-gastronomicas/llanes/" },
  openGraph: {
    type: "website",
    url: "/jornadas-gastronomicas/llanes/",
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

export default async function JornadasLlanesPage() {
  const [todosLosEventos, establecimientos] = await Promise.all([
    getJornadas(),
    getEstablecimientos()
  ]);
  const hoy = getAsturiasToday();
  const eventosLlanes = todosLosEventos.filter((evento) =>
    (normalizePlace(evento.concejo) === "llanes" || (!evento.concejo && normalizePlace(evento.localidad) === "llanes")) &&
    (evento.tipo_evento || "jornada") !== "feria"
  );
  const proximas = eventosLlanes
    .filter((evento) => evento.fecha_fin >= hoy)
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const feriasLocalidad = todosLosEventos
    .filter((evento) =>
      normalizePlace(evento.concejo) === "llanes" &&
      evento.tipo_evento === "feria" &&
      evento.fecha_fin >= hoy
    )
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const seriesLlanes = [
    { match: "fabada, fabes y verdinas", titulo: "Jornadas Gastronómicas de la Fabada, Fabes y Verdinas", producto: "Fabada, fabes y verdinas", descripcion: "Una de las convocatorias gastronómicas vinculadas a la identidad culinaria de Llanes. Reúne restaurantes del concejo alrededor de la fabada, las fabes y las verdinas, desde recetas tradicionales hasta elaboraciones con productos del mar y de temporada.", periodo: "fecha variable; última edición documentada en abril de 2026" },
    { match: "merluza y el pixín", titulo: "Jornadas Gastronómicas de la Merluza y el Pixín", producto: "Merluza y pixín", descripcion: "Una cita dedicada a dos pescados muy presentes en la cocina marinera del concejo. En su segunda edición, celebrada en 2026, participaron trece restaurantes de Llanes y varias localidades próximas.", periodo: "mayo; las jornadas del marisco se sitúan habitualmente entre mayo y junio" },
    { match: "harina y el maíz", titulo: "Jornadas Gastronómicas de la Harina y el Maíz", producto: "Harina de maíz, tortos y borona", descripcion: "Una convocatoria histórica que pone en valor ingredientes esenciales de la cocina llanisca, como los tortos, la borona y el pantruque. Hay ediciones documentadas hasta 2019 y una edición prevista en 2020 que fue aplazada; no hemos localizado una convocatoria reciente confirmada.", periodo: "marzo en ediciones anteriores; sin nueva fecha confirmada" }
  ];
  const anteriores = eventosLlanes
    .filter((evento) => evento.fecha_fin < hoy && !seriesLlanes.some((serie) => evento.nombre.toLowerCase().includes(serie.match)))
    .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
  const establecimientosLlanes = establecimientos
    .filter((item) => (normalizePlace(item.concejo) === "llanes" || (!item.concejo && normalizePlace(item.localidad) === "llanes")) && item.estado !== "cerrado")
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Jornadas gastronómicas", item: `${siteUrl}/jornadas-gastronomicas/` },
      { "@type": "ListItem", position: 3, name: "Llanes", item: `${siteUrl}/jornadas-gastronomicas/llanes/` }
    ]
  };

  return (
    <article className="content-page oviedo-agenda-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <div className="detail-topline">
        <Link href="/">Inicio</Link><span>/</span><Link href="/jornadas-gastronomicas/">Jornadas gastronómicas</Link><span>/</span><span>Llanes</span>
      </div>

      <header className="oviedo-agenda-hero">
        <span className="eyebrow">AGENDA GASTRONÓMICA · LLANES / ORIENTE DE ASTURIAS</span>
        <h1>Jornadas gastronómicas en Llanes</h1>
        <p className="oviedo-agenda-lead">Una agenda para descubrir la cocina de Llanes desde sus dos despensas: el Cantábrico y el interior del concejo. Pescados, mariscos, verdinas, maíz y quesos locales ayudan a entender las jornadas y a organizar una visita con más criterio.</p>
        <div className="oviedo-agenda-meta">
          <span>{proximas.length} {proximas.length === 1 ? "próxima cita confirmada" : "próximas citas confirmadas"}</span>
          <Link href="/calendario/">Consultar calendario de Asturias ↗</Link>
        </div>
      </header>

      <section className="oviedo-agenda-section" aria-labelledby="proximas-llanes">
        <span className="eyebrow">AGENDA ACTUALIZADA</span>
        <h2 id="proximas-llanes">Próximas jornadas gastronómicas en Llanes</h2>
        {proximas.length ? (
          <div className="event-grid">
            {proximas.map((evento) => (
              <article className="event-card" key={evento.slug}>
                <div className="event-card-index" aria-hidden="true">
                  <strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong>
                  <span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span>
                </div>
                <div className="event-card-content">
                  <span className="event-location">{evento.localidad} · Llanes</span>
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
            <p>En este momento no tenemos nuevas jornadas gastronómicas de Llanes con fechas futuras confirmadas en nuestra agenda. Incorporaremos aquí las próximas ediciones cuando sus organizadores publiquen la información.</p>
            <p>Mientras tanto, puedes consultar las <Link href="/jornadas-gastronomicas/">jornadas anunciadas en el resto de Asturias</Link> y el <Link href="/calendario/">calendario gastronómico</Link>.</p>
          </div>
        )}
      </section>

      <section className="oviedo-agenda-section" aria-labelledby="mercados-llanes">
        <span className="eyebrow">FERIAS Y MERCADOS</span>
        <h2 id="mercados-llanes">Ferias agroalimentarias y mercados en Llanes</h2>
        <p>Además de las jornadas de restaurantes, puedes consultar los mercados y encuentros con producto local que se celebran en el concejo.</p>
        {feriasLocalidad.length > 0 ? (
          <div className="oviedo-past-list">
            {feriasLocalidad.map((evento) => (
              <article key={evento.slug}>
                <div><strong>{evento.nombre}</strong><span>{formatDate(evento.fecha_inicio, true)} — {formatDate(evento.fecha_fin, true)}</span></div>
                <Link href={`/jornadas/${evento.slug}/`}>Ver mercado ↗</Link>
              </article>
            ))}
          </div>
        ) : (
          <p>En este momento no hay ferias o mercados con fechas futuras confirmadas en Llanes. La agenda se actualizará cuando se publiquen nuevas convocatorias.</p>
        )}
        <Link className="text-link" href="/ferias-agroalimentarias/">Ver todas las ferias y mercados de Asturias ↗</Link>
      </section>

      <section className="oviedo-agenda-section territory-editorial-section" aria-labelledby="llanes-gastronomia-guia">
        <span className="eyebrow">DEL CANTÁBRICO A LA SIERRA DEL CUERA</span>
        <h2 id="llanes-gastronomia-guia">Llanes sabe a mar, a maíz y a producto de proximidad</h2>
        <p>La cocina llanisca reúne productos de la costa y del interior del concejo. Esa combinación explica que su calendario gastronómico alterne jornadas de pescado y marisco con otras dedicadas a las legumbres, la harina de maíz y las recetas tradicionales.</p>
        <div className="territory-guide-grid">
          <article>
            <span>LA COSTA · PESCADO Y MARISCO</span>
            <h3>Qué buscar en una jornada marinera</h3>
            <p>Pixín, merluza, xáragu, bonito, bocartes y mariscos del Cantábrico forman parte de la despensa local. Si el establecimiento identifica el producto como «Pescado de Rula», el distintivo señala pescado o marisco procedente de la pesca artesanal de bajura de la costa asturiana.</p>
          </article>
          <article>
            <span>EL INTERIOR · FABES Y MAÍZ</span>
            <h3>Verdinas, tortos y pantruque</h3>
            <p>Las verdinas tienen una vinculación especial con el valle de Ardisana y suelen prepararse con pescado, marisco o caza. Los tortos y la borona preñada muestran la importancia histórica del maíz; además, la fabada llanisca puede incorporar pantruque, una elaboración de harina de maíz.</p>
          </article>
          <article>
            <span>QUESOS Y REPOSTERÍA</span>
            <h3>Un final muy local</h3>
            <p>El concejo cuenta con quesos de perfiles distintos, como el fresco de Porrúa, el queso de Vidiago y el ahumado de Pría. Para terminar, merece la pena buscar las especialidades de las confiterías llaniscas, entre ellas los conocidos Cubos de Chocolate inspirados en los Cubos de la Memoria.</p>
          </article>
        </div>
        <p className="territory-guide-note">Para aprovechar una jornada, comprueba si los restaurantes participantes están en la villa o en pueblos del concejo como Barro, Cué, San Roque del Acebal o Vidiago. Así podrás organizar mejor los desplazamientos y no confundir una cita del concejo con una actividad concentrada en el centro de Llanes.</p>
      </section>

      <section className="oviedo-agenda-section oviedo-tradition-section">
        <span className="eyebrow">CELEBRACIONES RECURRENTES</span>
        <h2>Celebraciones gastronómicas y productos del calendario llanisco</h2>
        <p>El calendario gastronómico de Llanes combina jornadas de restaurantes y campañas vinculadas a productos del territorio. Recogemos las convocatorias con ediciones documentadas y distinguimos los periodos habituales de las fechas que todavía no han sido anunciadas. También señalamos cuando una cita no cuenta con una edición reciente confirmada.</p>
        <div className="oviedo-series-grid">
          {seriesLlanes.map((serie) => {
            const ediciones = eventosLlanes
              .filter((evento) => evento.nombre.toLowerCase().includes(serie.match))
              .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
            const edicionAnterior = ediciones.find((evento) => evento.fecha_fin < hoy);
            const proximaEdicion = ediciones
              .filter((evento) => evento.fecha_fin >= hoy)
              .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio))[0];
            const textoProxima = proximaEdicion
              ? `Próximas jornadas confirmadas: del ${formatDate(proximaEdicion.fecha_inicio, true)} al ${formatDate(proximaEdicion.fecha_fin, true)}.`
              : `Calendario orientativo: ${serie.periodo}. Próxima convocatoria pendiente de confirmación.`;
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
                  <span className="oviedo-series-pending">No hay una ficha reciente de esta convocatoria en la agenda.</span>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {anteriores.length > 0 && (
        <section className="oviedo-agenda-section">
          <span className="eyebrow">EDICIONES ANTERIORES</span>
          <h2>Otras jornadas gastronómicas celebradas en Llanes</h2>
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

      <section className="oviedo-agenda-section oviedo-establishments-section">
          <span className="eyebrow">DÓNDE DESCUBRIR LA GASTRONOMÍA LOCAL</span>
          <h2>Establecimientos gastronómicos en Llanes</h2>
          {establecimientosLlanes.length > 0 ? (
            <>
              <p>Consulta los establecimientos de Llanes incluidos en nuestro directorio y las jornadas en las que participan.</p>
              <div className="oviedo-establishments-list">
                {establecimientosLlanes.map((item) => (
                  <Link href={`/establecimientos/${item.slug}/`} key={item.slug}>
                    <span>{item.nombre}</span><span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <p>Estamos incorporando establecimientos de Llanes al directorio. Mientras tanto, puedes consultar todos los locales gastronómicos que ya tenemos publicados.</p>
          )}
          <Link className="text-link" href="/establecimientos/">Ver el directorio completo de Asturias ↗</Link>
      </section>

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
          <Link href="/jornadas-gastronomicas/mieres/">Jornadas gastronómicas en Mieres <span>↗</span></Link>
          <Link href="/ferias-agroalimentarias/">Ferias agroalimentarias y mercados <span>↗</span></Link>
          <Link href="/calendario/">Calendario gastronómico <span>↗</span></Link>
          <Link href="/turismo-gastronomico-asturias/">Guía de turismo gastronómico <span>↗</span></Link>
        </nav>
      </section>
    </article>
  );
}
