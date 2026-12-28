import { createClient } from "@sanity/client";
import type { Establecimiento, Jornada } from "@/lib/types";

export const sanityClient = createClient({
  projectId: "0klidosb",
  dataset: "production",
  apiVersion: "2026-12-04",
  useCdn: false,
});

const jornadaProjection = `
  _id,
  "actualizado_en": _updatedAt,
  "slug": slug.current,
  nombre,
  "tipo_evento": coalesce(tipo_evento, "jornada"),
  estado_evento,
  descripcion_corta,
  descripcion,
  fecha_inicio,
  fecha_fin,
  localidad,
  concejo,
  comarca,
  producto_protagonista,
  "imagen": imagen.asset->url,
  menu,
  precio,
  horario,
  "participantes": participantes[]->{
    nombre,
    web,
    "slug": slug.current,
    matanza_2026_desde,
    matanza_2026_hasta
  },
  organizador,
  imagen_credito,
  imagen_licencia,
  imagen_fuente_url,
  direccion,
  telefono,
  reservas_url,
  fuente_url,
  ultima_verificacion,
  seo_title,
  seo_description
`;

type SanityJornada = Omit<Jornada, "participantes" | "enlaces_establecimientos"> & {
  participantes?: { nombre?: string; web?: string; slug?: string; matanza_2026_desde?: string; matanza_2026_hasta?: string }[];
};

function normalizarJornada(documento: SanityJornada): Jornada {
  const establecimientos = (documento.participantes ?? []).filter(
    (establecimiento) => Boolean(establecimiento.nombre && (establecimiento.slug || establecimiento.web))
  );
  return {
    ...documento,
    tipo_evento: documento.tipo_evento || "jornada",
    participantes: (documento.participantes ?? []).map((establecimiento) => establecimiento.nombre).filter((nombre): nombre is string => Boolean(nombre)),
    enlaces_establecimientos: establecimientos.map(({ nombre, slug, web, matanza_2026_desde, matanza_2026_hasta }) => ({ nombre: nombre!, ...(slug ? { slug } : {}), ...(web ? { url: web } : {}), ...(matanza_2026_desde ? { desde: matanza_2026_desde } : {}), ...(matanza_2026_hasta ? { hasta: matanza_2026_hasta } : {}) })),
  };
}

const cacheOptions = { next: { revalidate: 300, tags: ["jornadas", "establecimientos"] } };

export async function getJornadas(): Promise<Jornada[]> {
  const documentos = await sanityClient.fetch<SanityJornada[]>(
    `*[_type == "jornada" && publicada == true] | order(fecha_inicio asc) { ${jornadaProjection} }`, {}, cacheOptions
  );
  return documentos.map(normalizarJornada);
}

export async function getJornadasGastronomicas(): Promise<Jornada[]> {
  return (await getJornadas()).filter((evento) => evento.tipo_evento !== "feria");
}

export async function getFeriasAgroalimentarias(): Promise<Jornada[]> {
  return (await getJornadas()).filter((evento) => evento.tipo_evento === "feria");
}

export async function getJornadaBySlug(slug: string): Promise<Jornada | undefined> {
  const documento = await sanityClient.fetch<SanityJornada | null>(
    `*[_type == "jornada" && publicada == true && slug.current == $slug][0] { ${jornadaProjection} }`, { slug }, cacheOptions
  );
  return documento ? normalizarJornada(documento) : undefined;
}

const establecimientoProjection = `
  nombre,
  "actualizado_en": _updatedAt,
  "slug": slug.current,
  descripcion,
  estado,
  localidad,
  concejo,
  direccion,
  telefono,
  matanza_2026_desde,
  matanza_2026_hasta,
  web,
  fuente_url,
  ultima_verificacion,
  notas,
  "jornadas": *[_type == "jornada" && publicada == true && references(^._id)] | order(fecha_inicio desc) {
    "slug": slug.current, nombre, fecha_inicio, fecha_fin, descripcion_corta,
    "tipo_evento": coalesce(tipo_evento, "jornada")
  }
`;

export type EstablecimientoListado = Pick<Establecimiento, "nombre" | "slug" | "localidad" | "concejo" | "estado" | "descripcion" | "actualizado_en">;

// Estos registros son fichas duplicadas; sus URL se conservan mediante
// redirecciones permanentes hacia la ficha principal correspondiente.
const slugsEstablecimientosDuplicados = new Set([
  "restaurante-la-consistorial",
  "rte-cafe-consistorial",
  "vinoteca-planta-14",
  "meson-la-llera",
]);

export async function getEstablecimientos(): Promise<EstablecimientoListado[]> {
  const establecimientos = await sanityClient.fetch<EstablecimientoListado[]>(
    `*[_type == "establecimiento" && defined(slug.current)] | order(nombre asc) {
      nombre, "actualizado_en": _updatedAt, "slug": slug.current, localidad, concejo, estado, descripcion
    }`, {}, cacheOptions
  );
  return establecimientos.filter((item) => !slugsEstablecimientosDuplicados.has(item.slug));
}

export async function getEstablecimientoBySlug(slug: string): Promise<Establecimiento | undefined> {
  return (await sanityClient.fetch<Establecimiento | null>(
    `*[_type == "establecimiento" && slug.current == $slug][0] { ${establecimientoProjection} }`, { slug }, cacheOptions
  )) || undefined;
}

export async function comprobarConexionSanity() {
  return sanityClient.fetch('*[_type == "jornada" && publicada == true][0...1]{ _id, nombre }', {}, cacheOptions);
}
