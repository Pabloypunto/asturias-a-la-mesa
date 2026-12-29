import type { Metadata } from "next";
import Link from "next/link";
import site from "@/data/site.json";
import { getEstablecimientos, getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const pageTitle = "Jornadas gastronómicas en Oviedo | Agenda y fechas";
const pageDescription = "Consulta las jornadas gastronómicas de Oviedo: Desarme, callos al estilo local, Fabes de la Manxoya, próximas ediciones y fechas.";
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
  const feriasLocalidad = todosLosEventos
    .filter((evento) =>
      normalizePlace(evento.concejo) === "oviedo" &&
      evento.tipo_evento === "feria" &&
      evento.fecha_fin >= hoy
    )
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const seriesOviedo = [
    {
      match: "desarme",
      titulo: "Jornadas Gastronómicas del Desarme",
      producto: "El menú tradicional del Desarme",
      descripcion: "La gran cita gastronómica de Oviedo gira en torno a los garbanzos con bacalao y espinacas, los callos al estilo local y el arroz con leche. El 19 de octubre es el día tradicional de esta celebración, declarada Fiesta de Interés Turístico Nacional.",
      proxima: `Día tradicional: 19 de octubre. La convocatoria y el programa de cada edición deben confirmarse.`,
      mes: 10,
      diaFinHabitual: "10-19"
    },
    {
      match: "callos",
      titulo: "Jornadas de los Callos al Estilo Oviedo",
      producto: "Callos al estilo Oviedo",
      descripcion: "Una celebración dedicada a una de las elaboraciones más reconocibles de la cocina ovetense. Los establecimientos participantes ofrecen distintas formas de disfrutar los callos, desde raciones y cazuelitas hasta menús.",
      proxima: `Suele celebrarse en marzo. La próxima convocatoria y sus fechas están pendientes de confirmación.`,
      mes: 3,
      diaFinHabitual: "03-16"
    },
    {
      match: "manxoya",
      titulo: "Jornadas Gastronómicas de las Fabes de la Manxoya",
      producto: "Fabes de la Manxoya",
      descripcion: "Estas jornadas ponen el foco en las Fabes de la Manxoya y en el producto agrícola del entorno rural de Oviedo. Su cuarta edición formó parte del calendario gastronómico del concejo en noviembre de 2026.",
      proxima: `Cuenta con ediciones documentadas en noviembre. La próxima convocatoria y sus fechas están pendientes de confirmación.`,
      mes: 11,
      diaFinHabitual: "11-15"
    }
  ];
  const anteriores = eventosOviedo
    .filter((evento) => evento.fecha_fin < hoy && !seriesOviedo.some((serie) => evento.nombre.toLowerCase().includes(serie.match)))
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
        <p className="oviedo-agenda-lead">Una agenda para seguir las celebraciones gastronómicas de Oviedo, entender sus platos más ligados a la ciudad y elegir el mejor momento para descubrirlos: del menú del Desarme a las fiestas de primavera y la cultura sidrera.</p>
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

      <section className="oviedo-agenda-section" aria-labelledby="mercados-oviedo">
        <span className="eyebrow">FERIAS Y MERCADOS</span>
        <h2 id="mercados-oviedo">Ferias agroalimentarias y mercados en Oviedo</h2>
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
          <p>En este momento no hay ferias o mercados con fechas futuras confirmadas en Oviedo. La agenda se actualizará cuando se publiquen nuevas convocatorias.</p>
        )}
        <Link className="text-link" href="/ferias-agroalimentarias/">Ver todas las ferias y mercados de Asturias ↗</Link>
      </section>

      <section className="oviedo-agenda-section territory-editorial-section" aria-labelledby="oviedo-gastronomia-guia">
        <span className="eyebrow">CLAVES DE LA GASTRONOMÍA OVETENSE</span>
        <h2 id="oviedo-gastronomia-guia">Oviedo también se descubre siguiendo su calendario de mesa</h2>
        <p>En la capital, algunas de las citas gastronómicas están ligadas a fiestas populares muy concretas. Otras permiten acercarse a recetas que forman parte de la cocina cotidiana de la ciudad. Estas son algunas pistas para elegir cuándo venir y qué buscar.</p>
        <div className="territory-guide-grid">
          <article>
            <span>19 DE OCTUBRE · OTOÑO</span>
            <h3>El menú del Desarme</h3>
            <p>Es la celebración más reconocible del calendario ovetense. El menú reúne garbanzos con bacalao y espinacas, callos y arroz con leche. No es solo una jornada de restaurantes: es una tradición compartida que se celebra cada 19 de octubre y que cuenta con reconocimiento turístico nacional.</p>
          </article>
          <article>
            <span>MAYO · FIESTAS DE PRIMAVERA</span>
            <h3>Ascensión y Martes de Campo</h3>
            <p>La Ascensión acerca el campo a la ciudad con feria ganadera y mercado agroalimentario; su menú tradicional incluye menestra, carne gobernada y tarta de queso y cerezas. En el Martes de Campo, el protagonismo pasa al bollu preñau y a la comida al aire libre. Son dos momentos distintos para conocer la relación de Oviedo con su entorno rural.</p>
          </article>
          <article>
            <span>COMIENZOS DE JUNIO · SIDRA</span>
            <h3>La Preba y la calle Gascona</h3>
            <p>La Preba de la Sidra reúne en Gascona a quienes quieren probar la sidra de la nueva temporada. Es una buena ocasión para acercarse a la cultura sidrera y completar el paseo por las sidrerías de la ciudad, más allá de las jornadas gastronómicas con fechas cerradas.</p>
          </article>
        </div>
        <p className="territory-guide-note">Consejo para organizar la visita: si buscas una celebración con fecha fija, el Desarme se conmemora el 19 de octubre. Para las fiestas de primavera y la Preba, consulta el programa anual antes de desplazarte.</p>
      </section>

      <section className="oviedo-agenda-section oviedo-tradition-section">
        <span className="eyebrow">CELEBRACIONES RECURRENTES</span>
        <h2>Jornadas gastronómicas que vuelven cada año a Oviedo</h2>
        <p>Oviedo cuenta con un calendario propio de celebraciones en torno a platos y productos muy ligados a la ciudad y a su entorno. Aquí reunimos las citas recurrentes, explicamos qué las hace especiales e indicamos cuándo se espera la próxima edición. Las fechas concretas solo se darán por confirmadas cuando las publiquen sus organizadores.</p>
        <div className="oviedo-series-grid">
          {seriesOviedo.map((serie) => {
            const ediciones = eventosOviedo
              .filter((evento) => evento.nombre.toLowerCase().includes(serie.match))
              .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
            const edicionAnterior = ediciones.find((evento) => evento.fecha_fin < hoy);
            const proximaEdicion = ediciones
              .filter((evento) => evento.fecha_fin >= hoy)
              .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio))[0];
            const siguienteAnio = Number(hoy.slice(0, 4)) + (hoy.slice(5) > serie.diaFinHabitual ? 1 : 0);
            const textoProxima = proximaEdicion
              ? `Próximas jornadas confirmadas: del ${formatDate(proximaEdicion.fecha_inicio, true)} al ${formatDate(proximaEdicion.fecha_fin, true)}.`
              : serie.match === "desarme"
                ? `Día tradicional: 19 de octubre. Las fechas y el programa de la próxima edición están pendientes de confirmación.`
                : `Periodo de referencia: ${serie.match === "callos" ? "marzo" : "noviembre"}. La próxima convocatoria está pendiente de confirmación.`;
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

      <section className="oviedo-agenda-section oviedo-establishments-section">
          <span className="eyebrow">DÓNDE DESCUBRIR LA GASTRONOMÍA LOCAL</span>
          <h2>Establecimientos gastronómicos en Oviedo</h2>
          <p>Consulta los establecimientos de Oviedo incluidos en nuestro directorio y las jornadas en las que participan.</p>
          {establecimientosOviedo.length > 0 ? (
            <div className="oviedo-establishments-list">
              {establecimientosOviedo.map((item) => (
                <Link href={`/establecimientos/${item.slug}/`} key={item.slug}>
                  <span>{item.nombre}</span><span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          ) : (
            <p>Estamos incorporando establecimientos de Oviedo al directorio. Mientras tanto, puedes consultar todos los locales gastronómicos que ya tenemos publicados.</p>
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
          <Link href="/jornadas-gastronomicas/gijon/">Jornadas gastronómicas en Gijón <span>↗</span></Link>
          <Link href="/jornadas-gastronomicas/mieres/">Jornadas gastronómicas en Mieres <span>↗</span></Link>
          <Link href="/jornadas-gastronomicas/llanes/">Jornadas gastronómicas en Llanes <span>↗</span></Link>
          <Link href="/ferias-agroalimentarias/">Ferias agroalimentarias y mercados <span>↗</span></Link>
          <Link href="/calendario/">Calendario gastronómico <span>↗</span></Link>
          <Link href="/turismo-gastronomico-asturias/">Guía de turismo gastronómico <span>↗</span></Link>
        </nav>
      </section>
    </article>
  );
}
