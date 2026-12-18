import type { Metadata } from "next";
import Link from "next/link";
import { getEstablecimientos } from "@/lib/sanity";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Establecimientos gastronómicos en Asturias | Directorio" },
  description: "Consulta establecimientos gastronómicos de Asturias: restaurantes, bares y casas de comidas vinculados a jornadas y productos de la región.",
  alternates: { canonical: "/establecimientos/" },
  openGraph: {
    type: "website",
    url: "/establecimientos/",
    title: "Establecimientos gastronómicos en Asturias | Directorio",
    description: "Restaurantes, bares y casas de comidas de Asturias vinculados a la agenda gastronómica."
  },
  twitter: {
    card: "summary",
    title: "Establecimientos gastronómicos en Asturias | Directorio",
    description: "Descubre los establecimientos vinculados a las jornadas y citas gastronómicas de Asturias."
  },
  robots: { index: true, follow: true }
};

export default async function EstablecimientosPage() {
  const establecimientos = await getEstablecimientos();
  const ordenados = [...establecimientos].sort((a, b) => {
    const cerradosA = a.estado === "cerrado" ? 1 : 0;
    const cerradosB = b.estado === "cerrado" ? 1 : 0;
    return cerradosA - cerradosB || a.nombre.localeCompare(b.nombre, "es");
  });

  return (
    <section className="content-page listing-page establishments-directory">
      <div className="detail-topline">
        <Link href="/">Inicio</Link><span>/</span><span>Establecimientos</span>
      </div>
      <span className="eyebrow">DIRECTORIO · ASTURIAS</span>
      <h1>Establecimientos gastronómicos en Asturias</h1>
      <p>Un directorio de restaurantes, bares y casas de comidas que participan o han participado en las jornadas y citas gastronómicas recogidas en Asturias a la Mesa. Consulta su ubicación, información disponible y eventos vinculados.</p>
      <div className="listing-summary">
        <strong>{establecimientos.length}</strong>
        <span>establecimientos en el directorio</span>
        <Link href="/jornadas-gastronomicas/">Consultar jornadas ↗</Link>
      </div>
      {ordenados.length ? (
        <div className="event-grid">
          {ordenados.map((item) => (
            <article className="event-card establishment-directory-card" key={item.slug}>
              <div className="event-card-content">
                <span className="event-location">{[item.localidad, item.concejo].filter(Boolean).join(" · ") || "Asturias"}</span>
                <h2><Link href={`/establecimientos/${item.slug}/`}>{item.nombre}</Link></h2>
                {item.estado === "cerrado" && <span className="establishment-status">Establecimiento cerrado · ficha histórica</span>}
                {item.estado === "cerrado_temporalmente" && <span className="establishment-status">Cierre temporal</span>}
                {item.descripcion && <p>{item.descripcion}</p>}
                {!item.descripcion && <p>Consulta la información disponible y las jornadas gastronómicas vinculadas a este establecimiento.</p>}
                <Link className="text-link" href={`/establecimientos/${item.slug}/`}>Consultar establecimiento <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><h2>Estamos preparando el directorio.</h2><p>Los establecimientos aparecerán aquí a medida que se incorporen a la agenda.</p></div>
      )}
      <div className="listing-footnote">
        <h2>Establecimientos y agenda gastronómica</h2>
        <p>Las fichas reúnen la información disponible de cada local y sus participaciones en jornadas publicadas. Comprueba los datos de contacto y las condiciones de cada cita antes de desplazarte.</p>
        <p>También puedes consultar las <Link href="/jornadas-gastronomicas/">jornadas gastronómicas</Link>, las <Link href="/ferias-agroalimentarias/">ferias y mercados</Link> y el <Link href="/calendario/">calendario gastronómico</Link>.</p>
      </div>
    </section>
  );
}
