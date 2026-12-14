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
          <p>Consulta las jornadas gastronómicas, ferias agroalimentarias y mercados de productos locales que se celebran en los concejos asturianos. Fechas, lugares y propuestas para descubrir la gastronomía del Principado.</p>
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

      <section className="home-explore section" aria-labelledby="home-explore-title">
        <div>
          <span className="eyebrow">ASTURIAS A LA MESA</span>
          <h2 id="home-explore-title">Descubre más gastronomía asturiana</h2>
          <p>Además de jornadas gastronómicas, reúne ferias agroalimentarias, mercados y citas ligadas a los productos y tradiciones del Principado.</p>
        </div>
        <nav className="home-explore-links" aria-label="Explorar la agenda">
          <Link href="/jornadas-gastronomicas/">Jornadas gastronómicas <span aria-hidden="true">↗</span></Link>
          <Link href="/ferias-agroalimentarias/">Ferias y mercados <span aria-hidden="true">↗</span></Link>
          <Link href="/calendario/">Calendario gastronómico <span aria-hidden="true">↗</span></Link>
        </nav>
      </section>

      <section className="home-faq section" aria-labelledby="home-faq-title">
        <div className="home-faq-heading">
          <span className="eyebrow">PREGUNTAS FRECUENTES</span>
          <h2 id="home-faq-title">Sobre la agenda gastronómica</h2>
        </div>
        <div className="home-faq-list">
          <article>
            <h3>¿Qué puedes encontrar en Asturias a la Mesa?</h3>
            <p>Jornadas gastronómicas, ferias agroalimentarias y mercados relacionados con los productos, la cocina y las tradiciones de Asturias.</p>
          </article>
          <article>
            <h3>¿Cómo se consulta la información de cada evento?</h3>
            <p>En cada ficha reunimos los datos disponibles sobre fechas, localidad, establecimientos, menús y horarios, junto con enlaces a las fuentes de información.</p>
          </article>
          <article>
            <h3>¿Cómo se seleccionan los eventos?</h3>
            <p>Priorizamos convocatorias con una relación clara con la gastronomía asturiana y contrastamos la información con organizadores, establecimientos y fuentes oficiales.</p>
          </article>
        </div>
      </section>
    </>
  );
}
