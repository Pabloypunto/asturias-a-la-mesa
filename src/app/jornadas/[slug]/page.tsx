import type { Metadata } from "next";
import { notFound } from "next/navigation";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = jornadas as Jornada[];

export function generateStaticParams() {
  return eventos.map((evento) => ({ slug: evento.slug }));
}

export const dynamicParams = false;

function getEvent(slug: string) {
  return eventos.find((evento) => evento.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const evento = getEvent(slug);
  if (!evento) return { title: "Jornada no encontrada" };
  return {
    title: evento.nombre,
    description: evento.descripcion_corta,
    openGraph: { title: evento.nombre, description: evento.descripcion_corta, type: "article" }
  };
}

export default async function JornadaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const evento = getEvent(slug);
  if (!evento) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: evento.nombre,
    description: evento.descripcion || evento.descripcion_corta,
    startDate: evento.fecha_inicio,
    endDate: evento.fecha_fin,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: evento.localidad,
      address: {
        "@type": "PostalAddress",
        addressLocality: evento.localidad,
        addressRegion: "Asturias",
        addressCountry: "ES"
      }
    },
    url: `/jornadas/${evento.slug}/`
  };

  return (
    <article className="content-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <span className="eyebrow">JORNADA GASTRONÓMICA · {evento.localidad.toUpperCase()}</span>
      <h1>{evento.nombre}</h1>
      <p>{evento.descripcion || evento.descripcion_corta}</p>
      <div className="event-details">
        <p><strong>Fechas</strong><br />{evento.fecha_inicio} — {evento.fecha_fin}</p>
        <p><strong>Localidad</strong><br />{evento.localidad}{evento.concejo ? ` · ${evento.concejo}` : ""}</p>
        {evento.producto_protagonista && <p><strong>Producto protagonista</strong><br />{evento.producto_protagonista}</p>}
        {evento.precio && <p><strong>Precio</strong><br />{evento.precio}</p>}
        {evento.menu && <p><strong>Menú</strong><br />{evento.menu}</p>}
        {evento.direccion && <p><strong>Dirección</strong><br />{evento.direccion}</p>}
        {evento.telefono && <p><strong>Teléfono</strong><br />{evento.telefono}</p>}
        {evento.reservas_url && <p><a className="text-link" href={evento.reservas_url} target="_blank" rel="noreferrer">Información y reservas ↗</a></p>}
      </div>
      <p className="source-note">Información comprobada el {evento.ultima_verificacion}. <a href={evento.fuente_url} target="_blank" rel="noreferrer">Consultar fuente original ↗</a></p>
    </article>
  );
}
