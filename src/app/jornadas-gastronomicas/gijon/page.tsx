import type { Metadata } from "next";
import Link from "next/link";
import site from "@/data/site.json";
import { getEstablecimientos, getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const pageTitle = "Jornadas gastronómicas en Gijón | Agenda y fechas";
const pageDescription = "Consulta las jornadas gastronómicas de Gijón: La Mar de Oricios, Antroxu, Gijón de Pinchos, Sabe a Mar, Gijón de Sidra y cocina tradicional.";
const siteUrl = site.url;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/jornadas-gastronomicas/gijon/" },
  openGraph: {
    type: "website",
    url: "/jornadas-gastronomicas/gijon/",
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

export default async function JornadasGijonPage() {
  const [todosLosEventos, establecimientos] = await Promise.all([
    getJornadas(),
    getEstablecimientos()
  ]);
  const hoy = getAsturiasToday();
  const eventosGijon = todosLosEventos.filter((evento) =>
    (normalizePlace(evento.concejo) === "gijon" || (!evento.concejo && normalizePlace(evento.localidad) === "gijon")) &&
    (evento.tipo_evento || "jornada") !== "feria"
  );
  const proximas = eventosGijon
    .filter((evento) => evento.fecha_fin >= hoy)
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const concejosCercanos = ["aviles", "carreno", "gozon", "villaviciosa", "siero", "llanera", "corvera", "norena", "mieres"];
  const eventosCercanos = todosLosEventos
    .filter((evento) =>
      concejosCercanos.includes(normalizePlace(evento.concejo)) &&
      evento.fecha_fin >= hoy
    )
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio))
    .slice(0, 4);
  const feriasLocalidad = todosLosEventos
    .filter((evento) =>
      normalizePlace(evento.concejo) === "gijon" &&
      evento.tipo_evento === "feria" &&
      evento.fecha_fin >= hoy
    )
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const seriesGijon = [
    {
      match: "oricios",
      titulo: "La Mar de Oricios",
      producto: "Oricios del Cantábrico",
      descripcion: "Una de las citas gastronómicas de invierno más reconocibles de Gijón, dedicada al oricio o erizo de mar. Reúne a sidrerías y restaurantes que ofrecen el producto en preparaciones tradicionales y propuestas propias.",
      mes: "enero y febrero",
      diaFinHabitual: "02-08"
    },
    {
      match: "antroxu",
      titulo: "Menús Gastronómicos del Antroxu",
      producto: "Cocina tradicional de Carnaval",
      descripcion: "El Antroxu gijonés también se celebra en la mesa con platos muy ligados al Carnaval asturiano, como el pote, el picadillo, los frixuelos y los picatostes.",
      mes: "febrero",
      diaFinHabitual: "02-17"
    },
    {
      match: "calladas",
      titulo: "Gijón a Calladas",
      producto: "Callos a la asturiana",
      descripcion: "Una convocatoria dedicada a los callos, una elaboración muy arraigada en la cocina asturiana, que reúne a establecimientos hosteleros de la ciudad.",
      mes: "febrero y marzo",
      diaFinHabitual: "03-08"
    },
    {
      match: "pinchos",
      titulo: "Gijón de Pinchos",
      producto: "Pinchos y tapas",
      descripcion: "La ruta convierte la ciudad en un recorrido de pequeños bocados y propuestas de cocina en miniatura, con la participación de bares y restaurantes gijoneses.",
      mes: "mayo",
      diaFinHabitual: "05-24"
    },
    {
      match: "sabe a mar",
      titulo: "Gijón/Xixón Sabe a Mar",
      producto: "Pescados y mariscos del Cantábrico",
      descripcion: "Estas jornadas ponen en primer plano la tradición marinera de Gijón mediante elaboraciones con pescados, mariscos y otros productos del mar, en rutas, tapas y menús.",
      mes: "junio",
      diaFinHabitual: "06-29"
    },
    {
      match: "gijón de sidra",
      titulo: "Gijón de Sidra",
      producto: "Sidra asturiana y gastronomía",
      descripcion: "Una cita otoñal que une la cultura sidrera con la hostelería local y propone descubrir la ciudad a través de sus sidrerías y de la gastronomía que acompaña a la sidra.",
      mes: "octubre",
      diaFinHabitual: "10-18"
    },
    {
      match: "cocina tradicional",
      titulo: "Jornadas de la Cocina Tradicional",
      producto: "Recetas tradicionales asturianas",
      descripcion: "Una celebración de las recetas de siempre, con especial atención a las elaboraciones históricas de la cocina asturiana y a los platos vinculados a la identidad gastronómica gijonesa.",
      mes: "noviembre",
      diaFinHabitual: "11-29"
    }
  ];
  const anteriores = eventosGijon
    .filter((evento) => evento.fecha_fin < hoy && !seriesGijon.some((serie) => evento.nombre.toLowerCase().includes(serie.match)))
    .sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
  const establecimientosGijon = establecimientos
    .filter((item) => (normalizePlace(item.concejo) === "gijon" || (!item.concejo && normalizePlace(item.localidad) === "gijon")) && item.estado !== "cerrado")
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Jornadas gastronómicas", item: `${siteUrl}/jornadas-gastronomicas/` },
      { "@type": "ListItem", position: 3, name: "Gijón", item: `${siteUrl}/jornadas-gastronomicas/gijon/` }
    ]
  };

  return (
    <article className="content-page oviedo-agenda-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <div className="detail-topline">
        <Link href="/">Inicio</Link><span>/</span><Link href="/jornadas-gastronomicas/">Jornadas gastronómicas</Link><span>/</span><span>Gijón</span>
      </div>

      <header className="oviedo-agenda-hero">
        <span className="eyebrow">AGENDA GASTRONÓMICA · GIJÓN / XIXÓN</span>
        <h1>Jornadas gastronómicas en Gijón</h1>
        <p className="oviedo-agenda-lead">Una guía de las jornadas gastronómicas de Gijón/Xixón y de los sabores que las explican: producto del Cantábrico, sidra, pinchos y una tradición confitera propia. Consulta las convocatorias confirmadas y descubre qué probar en cada visita.</p>
        <div className="oviedo-agenda-meta">
          <span>{proximas.length} {proximas.length === 1 ? "próxima cita confirmada" : "próximas citas confirmadas"}</span>
          <Link href="/calendario/">Consultar calendario de Asturias ↗</Link>
        </div>
      </header>

      <section className="oviedo-agenda-section" aria-labelledby="proximas-gijon">
        <span className="eyebrow">AGENDA ACTUALIZADA</span>
        <h2 id="proximas-gijon">Próximas jornadas gastronómicas en Gijón</h2>
        {proximas.length ? (
          <div className="event-grid">
            {proximas.map((evento) => (
              <article className="event-card" key={evento.slug}>
                <div className="event-card-index" aria-hidden="true">
                  <strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong>
                  <span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span>
                </div>
                <div className="event-card-content">
                  <span className="event-location">Gijón · Asturias</span>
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
            <p>En este momento no tenemos nuevas jornadas gastronómicas de Gijón con fechas futuras confirmadas en nuestra agenda. Incorporaremos aquí las próximas ediciones cuando sus organizadores publiquen la información.</p>
            <p>Mientras tanto, puedes consultar las <Link href="/jornadas-gastronomicas/">jornadas anunciadas en el resto de Asturias</Link> y el <Link href="/calendario/">calendario gastronómico</Link>.</p>
          </div>
        )}
      </section>

      {eventosCercanos.length > 0 && (
        <section className="oviedo-agenda-section">
          <span className="eyebrow">TAMBIÉN CERCA DE GIJÓN</span>
          <h2>Jornadas y ferias gastronómicas en concejos próximos</h2>
          <p>Además de las celebraciones de Gijón, esta selección recoge citas gastronómicas anunciadas en municipios próximos. Cada evento se identifica con su localidad y concejo para distinguirlo de las jornadas que se celebran en la ciudad.</p>
          <div className="event-grid">
            {eventosCercanos.map((evento) => (
              <article className="event-card" key={evento.slug}>
                <div className="event-card-index" aria-hidden="true">
                  <strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong>
                  <span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span>
                </div>
                <div className="event-card-content">
                  <span className="event-location">{evento.localidad} · {evento.concejo}</span>
                  <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
                  <p>{evento.descripcion_corta}</p>
                  <span className="event-dates">{formatDate(evento.fecha_inicio, true)} — {formatDate(evento.fecha_fin, true)}</span>
                  <Link className="text-link" href={`/jornadas/${evento.slug}/`}>Consultar evento <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="oviedo-agenda-section" aria-labelledby="mercados-gijon">
        <span className="eyebrow">FERIAS Y MERCADOS</span>
        <h2 id="mercados-gijon">Ferias agroalimentarias y mercados en Gijón</h2>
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
          <p>En este momento no hay ferias o mercados con fechas futuras confirmadas en Gijón. La agenda se actualizará cuando se publiquen nuevas convocatorias.</p>
        )}
        <Link className="text-link" href="/ferias-agroalimentarias/">Ver todas las ferias y mercados de Asturias ↗</Link>
      </section>

      <section className="oviedo-agenda-section territory-editorial-section" aria-labelledby="gijon-gastronomia-guia">
        <span className="eyebrow">SABORES QUE DEFINEN XIXÓN</span>
        <h2 id="gijon-gastronomia-guia">Mar, sidra y tradición dulce: tres formas de conocer Gijón</h2>
        <p>La agenda de Gijón no se entiende solo por el nombre de sus jornadas. La ciudad combina cocina marinera, cultura sidrera y una tradición confitera muy reconocible. Esta guía ayuda a identificar qué hay detrás de cada tipo de convocatoria.</p>
        <div className="territory-guide-grid">
          <article>
            <span>COCINA MARINERA</span>
            <h3>Del pescado de costa a los oricios</h3>
            <p>En las cartas gijonesas conviven pescados y mariscos del Cantábrico: bocartes, parrochas, calamares, pulpo de pedreru, llámpares, chopa y oricios. Cuando una jornada se centra en el producto del mar, fíjate en si propone tapas, raciones o menús: son formatos distintos para probar varias elaboraciones o sentarse a una comida completa.</p>
          </article>
          <article>
            <span>CULTURA SIDRERA</span>
            <h3>La sidra también forma parte del menú</h3>
            <p>Gijón mantiene una relación estrecha con las sidrerías y con citas como Gijón de Sidra. La sidra natural acompaña platos como tortos, quesos, chorizo a la sidra y pescados; la cultura sidrera asturiana fue reconocida por la UNESCO como patrimonio cultural inmaterial en 2024.</p>
          </article>
          <article>
            <span>REPOSTERÍA LOCAL</span>
            <h3>Guarda sitio para el postre</h3>
            <p>La identidad gastronómica gijonesa también se expresa en sus confiterías. La tarta gijonesa, la charlota y las princesitas son especialidades locales que permiten completar una ruta gastronómica sin limitarla a las jornadas de restaurantes.</p>
          </article>
        </div>
        <p className="territory-guide-note">Una forma sencilla de organizar el recorrido: elige primero una jornada o un producto protagonista, comprueba el formato de la propuesta y reserva tiempo para conocer una sidrería o una confitería de la ciudad.</p>
      </section>

      <section className="oviedo-agenda-section oviedo-tradition-section">
        <span className="eyebrow">CELEBRACIONES RECURRENTES</span>
        <h2>Jornadas gastronómicas que vuelven a Gijón</h2>
        <p>Gijón cuenta con un calendario gastronómico repartido a lo largo del año, con citas dedicadas al producto del Cantábrico, la cocina tradicional, los pinchos y la sidra. Aquí reunimos las celebraciones con ediciones recientes documentadas e indicamos cuándo se espera la siguiente convocatoria. Las fechas concretas solo se darán por confirmadas cuando las publiquen sus organizadores.</p>
        <div className="oviedo-series-grid">
          {seriesGijon.map((serie) => {
            const ediciones = eventosGijon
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
          <h2>Otras jornadas gastronómicas celebradas en Gijón</h2>
          <p>Estas citas ya han terminado, pero forman parte del calendario gastronómico de la ciudad y permiten consultar otras propuestas celebradas en el concejo.</p>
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
          <h2>Establecimientos gastronómicos en Gijón</h2>
          <p>Consulta los establecimientos de Gijón incluidos en nuestro directorio y las jornadas en las que participan.</p>
          {establecimientosGijon.length > 0 ? (
            <div className="oviedo-establishments-list">
              {establecimientosGijon.map((item) => (
                <Link href={`/establecimientos/${item.slug}/`} key={item.slug}>
                  <span>{item.nombre}</span><span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          ) : (
            <p>Estamos incorporando establecimientos de Gijón al directorio. Mientras tanto, puedes consultar todos los locales gastronómicos que ya tenemos publicados.</p>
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
