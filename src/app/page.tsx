import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getJornadas } from "@/lib/sanity";

export const revalidate = 300;

const homeTitle = "Jornadas gastronómicas en Asturias este fin de semana";
const homeDescription = "Jornadas gastronómicas, ferias y mercados en Asturias este fin de semana. Consulta fechas, localidades y propuestas para disfrutar de la gastronomía asturiana.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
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
  const localParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const localValues = Object.fromEntries(localParts.map((part) => [part.type, part.value]));
  const today = new Date(Number(localValues.year), Number(localValues.month) - 1, Number(localValues.day));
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
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function formatWeekendRange(start: Date, end: Date) {
  const startMonth = start.toLocaleDateString("es-ES", { month: "long" });
  const endMonth = end.toLocaleDateString("es-ES", { month: "long" });
  const startYear = start.getFullYear();
  const endYear = end.getFullYear();
  if (startMonth === endMonth && startYear === endYear) {
    return `Del ${start.getDate()} al ${end.getDate()} de ${endMonth} de ${endYear}`;
  }
  return `Del ${start.getDate()} de ${startMonth} de ${startYear} al ${end.getDate()} de ${endMonth} de ${endYear}`;
}

export default async function HomePage() {
  const eventos = await getJornadas();
  const { start, end } = getWeekendRange();
  const weekendLabel = formatWeekendRange(start, end);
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
          {finDeSemana[0]?.imagen ? <Image src={finDeSemana[0].imagen} alt={finDeSemana[0].producto_protagonista || finDeSemana[0].nombre} fill priority sizes="(max-width: 900px) 100vw, 50vw" /> : <div className="hero-art-placeholder"><span>ASTURIAS · CUADERNO GASTRONÓMICO</span><strong>A / M</strong><em>Una mesa, muchos lugares.</em></div>}
        </div>
        <div className="hero-note"><span>01</span><span>Agenda actualizada<br />con fuentes verificadas</span></div>
      </section>

      <section className="section weekend-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PLANES CON SABOR</span>
            <h2>Jornadas gastronómicas este fin de semana</h2>
          </div>
          <span className="section-aside">Lo que se celebra en Asturias · {weekendLabel}</span>
        </div>
        {finDeSemana.length > 0 ? (
          <div className="event-grid">
            {finDeSemana.map((evento) => (
              <article className="event-card" key={evento.slug}>
                {evento.imagen ? <div className="event-card-image"><Image src={evento.imagen} alt={evento.producto_protagonista || evento.nombre} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div> : <div className="event-card-index" aria-hidden="true"><strong>{String(new Date(evento.fecha_inicio + "T00:00:00").getDate()).padStart(2, "0")}</strong><span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { month: "long" })}</span></div>}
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

      <section className="home-discover section" aria-labelledby="home-discover-title">
        <div className="home-discover-heading">
          <span className="eyebrow">ASTURIAS A LA MESA</span>
          <h2 id="home-discover-title">La gastronomía asturiana, de muchas maneras</h2>
          <p>Una agenda para descubrir las celebraciones, los productos y los lugares que mantienen viva la cocina del Principado.</p>
        </div>
        <nav className="home-discover-links" aria-label="Explorar contenidos">
          <Link href="/jornadas-gastronomicas/">
            <span className="home-discover-number">01</span>
            <span className="home-discover-copy"><strong>Jornadas gastronómicas</strong><small>Menús especiales y celebraciones en torno a la cocina asturiana.</small></span>
            <span className="home-discover-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link href="/ferias-agroalimentarias/">
            <span className="home-discover-number">02</span>
            <span className="home-discover-copy"><strong>Ferias y mercados</strong><small>Productos locales, productores y encuentros agroalimentarios.</small></span>
            <span className="home-discover-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link href="/calendario/">
            <span className="home-discover-number">03</span>
            <span className="home-discover-copy"><strong>Calendario gastronómico</strong><small>Consulta las citas gastronómicas a lo largo de todo el año.</small></span>
            <span className="home-discover-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link href="/turismo-gastronomico-asturias/">
            <span className="home-discover-number">04</span>
            <span className="home-discover-copy"><strong>Turismo gastronómico</strong><small>Una guía para descubrir Asturias a través de su cocina y sus productos.</small></span>
            <span className="home-discover-arrow" aria-hidden="true">↗</span>
          </Link>
        </nav>
      </section>

      <section className="territory-directory-section section">
        <div className="territory-directory-heading">
          <span className="eyebrow">AGENDA POR CONCEJOS</span>
          <h2>Jornadas gastronómicas en las principales localidades</h2>
          <p>Consulta las celebraciones recurrentes, las últimas ediciones documentadas y las próximas convocatorias de cada concejo.</p>
        </div>
        <div className="territory-directory-grid">
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/oviedo/">
            <span className="territory-directory-kicker">CENTRO DE ASTURIAS</span>
            <strong>Jornadas gastronómicas en Oviedo</strong>
            <span className="territory-directory-description">Desarme, callos al estilo Oviedo y Fabes de la Manxoya.</span>
            <span className="territory-directory-cta">Explorar Oviedo ↗</span>
          </Link>
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/gijon/">
            <span className="territory-directory-kicker">COSTA CENTRAL</span>
            <strong>Jornadas gastronómicas en Gijón</strong>
            <span className="territory-directory-description">Oricios, pinchos, cocina marinera y cultura sidrera.</span>
            <span className="territory-directory-cta">Explorar Gijón ↗</span>
          </Link>
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/mieres/">
            <span className="territory-directory-kicker">MONTAÑA CENTRAL</span>
            <strong>Jornadas gastronómicas en Mieres</strong>
            <span className="territory-directory-description">Pote de Turón, cazuelina, callos y pinchos.</span>
            <span className="territory-directory-cta">Explorar Mieres ↗</span>
          </Link>
          <Link className="territory-directory-card" href="/jornadas-gastronomicas/llanes/">
            <span className="territory-directory-kicker">ORIENTE DE ASTURIAS</span>
            <strong>Jornadas gastronómicas en Llanes</strong>
            <span className="territory-directory-description">Fabes y verdinas, pescados del Cantábrico, pote y tortos.</span>
            <span className="territory-directory-cta">Explorar Llanes ↗</span>
          </Link>
        </div>
      </section>

      <section className="couple-discovery-section section" aria-labelledby="couple-discovery-title">
        <div className="couple-discovery-index" aria-hidden="true">OTRA FORMA<br />DE DESCUBRIR<br />ASTURIAS</div>
        <div className="couple-discovery-copy">
          <span className="eyebrow">MÁS ALLÁ DE LA MESA</span>
          <h2 id="couple-discovery-title">Una buena mesa también puede ser el comienzo de un viaje.</h2>
          <p>Hay lugares a los que merece la pena ir por su gastronomía, pero también quedarse para descubrir todo lo que los rodea. Si estáis pensando en una escapada, podéis encontrar rutas, alojamientos y experiencias para recorrer Asturias a vuestro ritmo.</p>
          <div className="couple-discovery-footer">
            <span><strong>Asturias en Pareja</strong><small>Rutas · Escapadas · Alojamientos · Experiencias</small></span>
            <a href="https://asturias-en-pareja.netlify.app/" target="_blank" rel="noopener noreferrer">Descubrir Asturias en pareja <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
