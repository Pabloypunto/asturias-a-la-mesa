import type { Metadata } from "next";
import Link from "next/link";
import { getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const homeTitle = "Jornadas gastronómicas en Asturias este fin de semana";
const homeDescription = "Descubre jornadas gastronómicas, ferias agroalimentarias y mercados de productos locales en Asturias. Consulta fechas, localidades y propuestas para disfrutar de la gastronomía asturiana.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: homeTitle,
    description: homeDescription
  },
  twitter: {
    card: "summary",
    title: homeTitle,
    description: homeDescription
  },
  robots: { index: true, follow: true }
};

function getWeekendRange() {
  const today = new Date();
  const day = today.getDay();
  const friday = new Date(today);

  // La agenda de fin de semana incluye viernes, sábado y domingo.
  // De lunes a jueves apunta al viernes próximo; de viernes a domingo,
  // mantiene el rango del fin de semana en curso.
  if (day === 6) friday.setDate(today.getDate() - 1);
  else if (day === 0) friday.setDate(today.getDate() - 2);
  else friday.setDate(today.getDate() + ((5 - day + 7) % 7));

  friday.setHours(0, 0, 0, 0);
  const sunday = new Date(friday);
  sunday.setDate(friday.getDate() + 2);
  sunday.setHours(23, 59, 59, 999);

  return { start: friday, end: sunday };
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
}

export default async function HomePage() {
  const eventos = await getJornadas();
  const { start, end } = getWeekendRange();
  const finDeSemana = eventos.filter((evento) => {
    const inicio = new Date(evento.fecha_inicio + "T00:00:00");
    const fin = new Date(evento.fecha_fin + "T23:59:59");
    return inicio <= end && fin >= start;
  }).sort((a,b) => a.fecha_inicio.localeCompare(b.fecha_inicio));

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="eyebrow">AGENDA GASTRONÓMICA · ASTURIAS</span>
          <h1>Jornadas gastronómicas en Asturias <em>este fin de semana</em></h1>
          <p>Descubre las jornadas gastronómicas, ferias agroalimentarias y mercados de productos locales que se celebran en Asturias. Reunimos propuestas de distintos concejos para acercarte a sus productos, recetas y tradiciones.</p>
          <p>Consulta las próximas citas, conoce dónde se celebran y encuentra nuevas ocasiones para disfrutar de la gastronomía asturiana.</p>
          <Link className="text-link hero-link" href="/jornadas-gastronomicas/">Explorar la agenda <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art">
          {finDeSemana[0]?.imagen ? <img src={finDeSemana[0].imagen} alt={finDeSemana[0].producto_protagonista || finDeSemana[0].nombre} /> : <div className="hero-art-placeholder"><span>ASTURIAS · CUADERNO GASTRONÓMICO</span><strong>A / M</strong><em>Una mesa, muchos lugares.</em></div>}
        </div>
        <div className="hero-note"><span>01</span><span>Agenda actualizada<br />con fuentes verificadas</span></div>
      </section>

      <section className="section weekend-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PLANES CON SABOR</span>
            <h2>Jornadas gastronómicas este fin de semana</h2>
          </div>
          <span className="section-aside">Lo que se celebra en Asturias</span>
        </div>
        {finDeSemana.length > 0 ? (
          <div className="event-grid">
            {finDeSemana.map((evento) => (
              <article className="event-card" key={evento.slug}>
                {evento.imagen ? <div className="event-card-image"><img src={evento.imagen} alt={evento.producto_protagonista || evento.nombre} loading="lazy" /></div> : <div className="event-card-index" aria-hidden="true"><strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong><span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span></div>}
                <div className="event-card-content">
                  <span className="event-location">{evento.localidad}{evento.concejo ? ` · ${evento.concejo}` : ""}</span>
                  <h3><Link href={`/jornadas/${evento.slug}/`}>{evento.nombre}</Link></h3>
                  <p>{evento.descripcion_corta}</p>
                  <span className="event-dates">{formatDate(evento.fecha_inicio)} — {formatDate(evento.fecha_fin)}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">✳</span>
            <h3>Estamos preparando la próxima agenda.</h3>
            <p>Estamos recopilando y verificando las próximas jornadas gastronómicas de Asturias. Vuelve pronto para descubrir nuevos planes.</p>
            <Link className="text-link" href="/jornadas-gastronomicas/">Consultar todas las jornadas <span aria-hidden="true">↗</span></Link>
          </div>
        )}
        <p className="section-aside" style={{ marginTop: 24 }}>Consulta también el <Link href="/calendario/">calendario gastronómico de Asturias</Link>, las <Link href="/jornadas-gastronomicas/">jornadas gastronómicas</Link> y las <Link href="/ferias-agroalimentarias/">ferias y mercados</Link>.</p>
      </section>

      <section className="intro-band">
        <div className="intro-number">A / M</div>
        <div>
          <span className="eyebrow">MÁS QUE UNA AGENDA</span>
          <h2>El placer de descubrir Asturias<br />a través de su gastronomía.</h2>
        </div>
        <p>Reunimos las citas que ponen en valor la gastronomía del Principado: desde las jornadas organizadas por restaurantes hasta las ferias agroalimentarias y los mercados tradicionales. Una agenda para descubrir productos, establecimientos y celebraciones que forman parte de la cultura gastronómica asturiana.</p>
      </section>

      <section className="home-discover section" aria-labelledby="home-discover-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DESCUBRE ASTURIAS A LA MESA</span>
            <h2 id="home-discover-title">Encuentra tu próximo plan gastronómico</h2>
          </div>
          <span className="section-aside">Una gastronomía, muchas formas de vivirla</span>
        </div>
        <div className="home-discover-grid">
          <article className="home-discover-card">
            <span className="home-discover-number">01</span>
            <h3>Jornadas gastronómicas</h3>
            <p>Celebraciones dedicadas a recetas, ingredientes y productos de la cocina asturiana, con menús especiales y propuestas de restaurantes.</p>
            <Link href="/jornadas-gastronomicas/" className="text-link">Ver jornadas <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="home-discover-card">
            <span className="home-discover-number">02</span>
            <h3>Ferias y mercados</h3>
            <p>Encuentros con productores, artesanos y elaboradores que acercan los alimentos y sabores del territorio.</p>
            <Link href="/ferias-agroalimentarias/" className="text-link">Explorar ferias y mercados <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="home-discover-card">
            <span className="home-discover-number">03</span>
            <h3>Calendario gastronómico</h3>
            <p>Una visión organizada de las citas gastronómicas a lo largo del año para descubrir qué se celebra en cada época.</p>
            <Link href="/calendario/" className="text-link">Consultar calendario <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>

      <section className="home-faq section" aria-labelledby="home-faq-title">
        <div className="home-faq-heading">
          <span className="eyebrow">PREGUNTAS FRECUENTES</span>
          <h2 id="home-faq-title">Todo sobre las jornadas y la gastronomía asturiana</h2>
          <p>Resolvemos algunas dudas habituales para ayudarte a descubrir las citas gastronómicas de Asturias.</p>
        </div>
        <div className="home-faq-list">
          <details>
            <summary>¿Qué son las jornadas gastronómicas?</summary>
            <p>Son encuentros organizados alrededor de uno o varios productos, recetas o tradiciones culinarias. Suelen incluir menús especiales en restaurantes y, en ocasiones, degustaciones o actividades relacionadas con la gastronomía local.</p>
          </details>
          <details>
            <summary>¿Qué diferencia hay entre unas jornadas gastronómicas y una feria agroalimentaria?</summary>
            <p>Las jornadas gastronómicas suelen centrarse en disfrutar de una propuesta culinaria, como un menú o una receta en establecimientos participantes. Las ferias y mercados agroalimentarios reúnen principalmente a productores, elaboradores y puestos de venta o degustación de productos.</p>
          </details>
          <details>
            <summary>¿Cómo puedo encontrar jornadas gastronómicas en mi concejo?</summary>
            <p>Puedes consultar las fichas de la agenda y el calendario gastronómico para localizar eventos por su lugar de celebración. Cada ficha reúne la información disponible sobre la localidad y el concejo en el que tiene lugar.</p>
          </details>
          <details>
            <summary>¿Dónde puedo consultar los menús, precios y horarios?</summary>
            <p>Cuando esos datos han sido publicados por la organización o los establecimientos participantes, los incorporamos a la ficha del evento. Si algún detalle no aparece, lo más fiable es consultar directamente con el establecimiento u organizador mediante los datos de contacto disponibles.</p>
          </details>
          <details>
            <summary>¿De dónde procede la información de Asturias a la Mesa?</summary>
            <p>Recopilamos información difundida por organizadores, establecimientos, ayuntamientos y fuentes turísticas. Contrastamos los datos disponibles y enlazamos las fuentes de referencia para que puedas ampliar la información y confirmar los detalles antes de acudir.</p>
          </details>
        </div>
      </section>
    </>
  );
}
