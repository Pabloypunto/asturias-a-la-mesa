import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEstablecimientoBySlug, getEstablecimientos } from "@/lib/sanity";

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };

function recortarDescripcion(texto: string): string {
  if (texto.length <= 160) return texto;
  const fragmento = texto.slice(0, 157);
  const ultimoEspacio = fragmento.lastIndexOf(" ");
  return `${fragmento.slice(0, ultimoEspacio > 0 ? ultimoEspacio : 157)}…`;
}

export async function generateStaticParams() {
  return (await getEstablecimientos()).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getEstablecimientoBySlug(slug);
  if (!item) return { title: "Establecimiento no encontrado", robots: { index: false, follow: false } };

  const seoTitle = `${item.nombre} | Asturias`;
  const ubicacion = [item.localidad, item.concejo].filter(Boolean).join(", ");
  const descripcionBase = item.descripcion
    || `Información de ${item.nombre}${ubicacion ? ` en ${ubicacion}` : " en Asturias"}: ubicación, contacto y jornadas gastronómicas vinculadas.`;
  const seoDescription = recortarDescripcion(
    item.estado === "cerrado" ? `Ficha histórica de ${item.nombre}. ${descripcionBase}` : descripcionBase
  );

  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    alternates: { canonical: `/establecimientos/${item.slug}/` },
    openGraph: { title: seoTitle, description: seoDescription, type: "website", url: `/establecimientos/${item.slug}/` },
    twitter: { card: "summary", title: seoTitle, description: seoDescription },
    robots: { index: true, follow: true },
  };
}

export default async function EstablecimientoPage({ params }: Props) {
  const { slug } = await params;
  const item = await getEstablecimientoBySlug(slug);
  if (!item) notFound();

  const estadoTexto = item.estado === "cerrado"
    ? "Establecimiento cerrado"
    : item.estado === "cerrado_temporalmente"
      ? "Cierre temporal"
      : null;

  return (
    <article className="content-page establishment-page">
      <div className="detail-topline">
        <Link href="/">Inicio</Link><span>/</span><Link href="/establecimientos/">Establecimientos</Link><span>/</span><span>{item.nombre}</span>
      </div>
      <span className="eyebrow">ESTABLECIMIENTO · ASTURIAS</span>
      <h1>{item.nombre}</h1>
      {estadoTexto && <p className="establishment-status">{estadoTexto}</p>}
      {item.descripcion ? (
        <p>{item.descripcion}</p>
      ) : (
        <p>{item.localidad ? `${item.nombre} se encuentra en ${item.localidad}` : item.nombre}{item.concejo ? `, en el concejo de ${item.concejo}` : ""}. Consulta aquí sus datos de contacto y las citas gastronómicas vinculadas a este establecimiento.</p>
      )}
      {item.estado === "cerrado" && (
        <p className="establishment-historical-note">Esta ficha se conserva como referencia histórica. La información sobre su participación en jornadas anteriores permanece disponible.</p>
      )}

      <section className="establishment-facts">
        <h2>Información del establecimiento</h2>
        <dl>
          {item.localidad && <div><dt>Localidad</dt><dd>{item.localidad}</dd></div>}
          {item.concejo && <div><dt>Concejo</dt><dd>{item.concejo}</dd></div>}
          {item.direccion && <div><dt>Dirección</dt><dd>{item.direccion}</dd></div>}
          {item.telefono && <div><dt>Teléfono</dt><dd>{item.estado !== "cerrado" && <a href={`tel:${item.telefono.replaceAll(" ", "").replaceAll("-", "")}`}>{item.telefono}</a>}{item.estado === "cerrado" && item.telefono}</dd></div>}
          {item.matanza_2026_desde && item.matanza_2026_hasta && <div><dt>Participación en la Matanza 2026</dt><dd>{new Date(item.matanza_2026_desde + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" })} – {new Date(item.matanza_2026_hasta + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" })}</dd></div>}
          {item.web && <div><dt>Web</dt><dd><a href={item.web} target="_blank" rel="noopener noreferrer">Web oficial ↗</a></dd></div>}
          {item.ultima_verificacion && <div><dt>Información revisada</dt><dd>{new Date(item.ultima_verificacion + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</dd></div>}
        </dl>
      </section>

      <section className="establishment-events">
        <span className="eyebrow">AGENDA VINCULADA</span>
        <h2>Jornadas y eventos vinculados</h2>
        {item.jornadas?.length ? (
          <ul>{item.jornadas.map((evento) => (
            <li key={evento.slug}>
              <span>{new Date(evento.fecha_inicio + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</span>
              <Link href={`/jornadas/${evento.slug}/`}>{evento.nombre} ↗</Link>
              <p>{evento.descripcion_corta}</p>
            </li>
          ))}</ul>
        ) : <p>Por el momento no hay jornadas publicadas vinculadas a este establecimiento.</p>}
      </section>

      <div className="detail-footer-links">
        <Link href="/establecimientos/">← Ver todos los establecimientos</Link>
        <Link href="/jornadas-gastronomicas/">Ver todas las jornadas</Link>
        <Link href="/calendario/">Consultar calendario ↗</Link>
        <Link href="/turismo-gastronomico-asturias/">Guía de turismo gastronómico ↗</Link>
      </div>
    </article>
  );
}