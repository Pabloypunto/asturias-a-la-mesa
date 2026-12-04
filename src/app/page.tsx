import type { Metadata } from "next";
import Link from "next/link";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = jornadas as Jornada[];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  title: "Jornadas gastronómicas en Asturias este fin de semana | Agenda",
  description: "Descubre qué jornadas gastronómicas hay este fin de semana en Asturias: fechas, concejos, platos protagonistas y toda la información para organizar tu escapada.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true }
};

function getWeekendRange() {
  const today = new Date();
  const day = today.getDay();
  const daysUntilSaturday = (6 - day + 7) % 7;
  const saturday = new Date(today);
  saturday.setDate(today.getDate() + daysUntilSaturday);
  saturday.setHours(0, 0, 0, 0);
  const sunday = new Date(saturday);
  sunday.setDate(saturday.getDate() + 1);
  sunday.setHours(23, 59, 59, 999);
  return { start: saturday, end: sunday };
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
}

export default function HomePage() {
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
          <span className="eyebrow">AGENDA GASTRONÓMICA DE ASTURIAS</span>
          <h1>Asturias,<br /><em>servida en la mesa.</em></h1>
          <p>Las jornadas gastronómicas que merecen una escapada. Descubre qué se cocina en Asturias y dónde disfrutarlo.</p>
          <Link className="text-link hero-link" href="/jornadas-gastronomicas/">Explorar jornadas <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-note"><span>01</span><span>Descubre<br />el sabor de aquí</span></div>
      </section>

      <section className="section weekend-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PLANES CON SABOR</span>
            <h2>Jornadas gastronómicas este fin de semana</h2>
          </div>
          <span className="section-aside">Lo que se cuece en Asturias</span>
        </div>
        {finDeSemana.length > 0 ? (
          <div className="event-grid">
            {finDeSemana.map((evento) => (
              <article className="event-card" key={evento.slug}>
                <div className="event-card-image" aria-hidden="true"><span>ASTURIAS A LA MESA</span></div>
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
        <p className="section-aside" style={{ marginTop: 24 }}>Consulta también el <Link href="/calendario/">calendario gastronómico de Asturias</Link> y las <Link href="/jornadas-gastronomicas/">próximas jornadas confirmadas</Link>.</p>
      </section>

      <section className="intro-band">
        <div className="intro-number">A / M</div>
        <div>
          <span className="eyebrow">MÁS QUE UNA AGENDA</span>
          <h2>El placer de descubrir Asturias<br />a través de su gastronomía.</h2>
        </div>
        <p>Un punto de encuentro para quienes disfrutan de la cocina asturiana, sus productos y las iniciativas que mantienen viva nuestra cultura gastronómica.</p>
      </section>
    </>
  );
}