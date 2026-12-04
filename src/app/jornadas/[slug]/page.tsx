import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = jornadas as Jornada[];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
export function generateStaticParams() {
  return eventos.map((evento) => ({ slug: evento.slug }));
}
export const dynamicParams = false;
function getEvent(slug: string) {
  return eventos.find((evento) => evento.slug === slug);
}
function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const evento = getEvent(slug);
  if (!evento) return { title: "Jornada no encontrada", robots: { index: false, follow: false } };
  return {
    title: `${evento.nombre} | Fechas y dónde disfrutarla`,
    description: evento.descripcion_corta,
    alternates: { canonical: `/jornadas/${evento.slug}/` },
    openGraph: { title: evento.nombre, description: evento.descripcion_corta, type: "article" },
    robots: { index: true, follow: true }
  };
}
export default async function JornadaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const evento = getEvent(slug);
  if (!evento) notFound();
  const relacionadas = eventos.filter(e => e.slug !== evento.slug && e.concejo === evento.concejo).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: evento.nombre,
    description: evento.descripcion || evento.descripcion_corta,
    startDate: evento.fecha_inicio,
    endDate: evento.fecha_fin,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: evento.localidad, address: { "@type": "PostalAddress", addressLocality: evento.localidad, addressRegion: "Asturias", addressCountry: "ES" } },
    url: `${siteUrl}/jornadas/${evento.slug}/`
  };
  return <article className="content-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <span className="eyebrow">JORNADA GASTRONÓMICA · {evento.localidad.toUpperCase()}</span>
    <h1>{evento.nombre}</h1>
    <p>{evento.descripcion || evento.descripcion_corta}</p>
    <h2>Fechas y dónde se celebra</h2>
    <div className="event-details">
      <p><strong>Fechas</strong><br />{formatDate(evento.fecha_inicio)} — {formatDate(evento.fecha_fin)}</p>
      <p><strong>Localidad</strong><br />{evento.localidad}{evento.concejo ? ` · ${evento.concejo}` : ""}</p>
      {evento.comarca && <p><strong>Comarca</strong><br />{evento.comarca}</p>}
      {evento.producto_protagonista && <p><strong>Producto protagonista</strong><br />{evento.producto_protagonista}</p>}
      {evento.precio && <p><strong>Precio</strong><br />{evento.precio}</p>}
      {evento.menu && <p><strong>Menú</strong><br />{evento.menu}</p>}
      {evento.participantes && <p><strong>Establecimientos participantes</strong><br />{evento.participantes.join(" · ")}</p>}
      {evento.direccion && <p><strong>Dirección</strong><br />{evento.direccion}</p>}
      {evento.telefono && <p><strong>Teléfono</strong><br />{evento.telefono}</p>}
      {evento.reservas_url && <p><a className="text-link" href={evento.reservas_url} target="_blank" rel="noreferrer">Información y reservas ↗</a></p>}
    </div>
    <h2>Información y recomendaciones</h2>
    <p>Las fechas y los detalles de esta ficha se han contrastado con la fuente indicada. Si vas a desplazarte, confirma previamente horarios, disponibilidad y condiciones directamente con los establecimientos u organizadores.</p>
    <p className="source-note">Última comprobación: {formatDate(evento.ultima_verificacion)}. <a href={evento.fuente_url} target="_blank" rel="noreferrer">Consultar fuente original ↗</a></p>
    {relacionadas.length > 0 && <><h2>Más jornadas en {evento.concejo}</h2><ul>{relacionadas.map(e => <li key={e.slug}><Link href={`/jornadas/${e.slug}/`}>{e.nombre}</Link></li>)}</ul></>}
    <h2>Descubre más jornadas gastronómicas en Asturias</h2>
    <p>Consulta el <Link href="/calendario/">calendario gastronómico</Link> para encontrar otras fechas o vuelve a la <Link href="/jornadas-gastronomicas/">agenda de jornadas gastronómicas en Asturias</Link>.</p>
  </article>;
}