import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = jornadas as Jornada[];

export default function HomePage() {
  const hoy = new Date();
  const finDeSemana = eventos.filter((evento) => {
    const inicio = new Date(evento.fecha_inicio + "T00:00:00");
    const fin = new Date(evento.fecha_fin + "T23:59:59");
    return fin >= hoy;
  });

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="eyebrow">AGENDA GASTRONÓMICA DE ASTURIAS</span>
          <h1>Asturias,<br /><em>servida en la mesa.</em></h1>
          <p>Las jornadas gastronómicas que merecen una escapada. Descubre qué se cocina en Asturias y dónde disfrutarlo.</p>
          <a className="text-link hero-link" href="/jornadas-gastronomicas/">Explorar jornadas <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-note"><span>01</span><span>Descubre<br />el sabor de aquí</span></div>
      </section>

      <section className="section weekend-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PLANES CON SABOR</span>
            <h2>Este fin de semana</h2>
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
                  <h3><a href={`/jornadas/${evento.slug}/`}>{evento.nombre}</a></h3>
                  <p>{evento.descripcion_corta}</p>
                  <span className="event-dates">{evento.fecha_inicio} — {evento.fecha_fin}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">✳</span>
            <h3>Estamos preparando la próxima agenda.</h3>
            <p>Estamos recopilando y verificando las próximas jornadas gastronómicas de Asturias. Vuelve pronto para descubrir nuevos planes.</p>
            <a className="text-link" href="/jornadas-gastronomicas/">Consultar todas las jornadas <span aria-hidden="true">↗</span></a>
          </div>
        )}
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
