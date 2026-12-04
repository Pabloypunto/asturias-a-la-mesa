import { createClient } from "@sanity/client";
import type { Jornada } from "@/lib/types";

export const sanityClient = createClient({
  projectId: "0klidosb",
  dataset: "production",
  apiVersion: "2026-12-04",
  useCdn: false,
});

const jornadaProjection = `
  _id,
  "slug": slug.current,
  nombre,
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
  "participantes": participantes[]->{
    nombre,
    web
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
  participantes?: { nombre?: string; web?: string }[];
};

function normalizarJornada(documento: SanityJornada): Jornada {
  const establecimientos = (documento.participantes ?? []).filter(
    (establecimiento): establecimiento is { nombre: string; web: string } =>
      Boolean(establecimiento.nombre && establecimiento.web)
  );

  return {
    ...documento,
    participantes: (documento.participantes ?? [])
      .map((establecimiento) => establecimiento.nombre)
      .filter((nombre): nombre is string => Boolean(nombre)),
    enlaces_establecimientos: establecimientos.map(({ nombre, web }) => ({
      nombre,
      url: web,
    })),
  };
}

const cacheOptions = { next: { revalidate: 300, tags: ["jornadas"] } };

export async function getJornadas(): Promise<Jornada[]> {
  const documentos = await sanityClient.fetch<SanityJornada[]>(
    `*[_type == "jornada" && publicada == true] | order(fecha_inicio asc) { ${jornadaProjection} }`,
    {},
    cacheOptions
  );

  return documentos.map(normalizarJornada);
}

export async function getJornadaBySlug(slug: string): Promise<Jornada | undefined> {
  const documento = await sanityClient.fetch<SanityJornada | null>(
    `*[_type == "jornada" && publicada == true && slug.current == $slug][0] { ${jornadaProjection} }`,
    { slug },
    cacheOptions
  );

  return documento ? normalizarJornada(documento) : undefined;
}

// Consulta sencilla para comprobar que la web puede leer el dataset público.
export async function comprobarConexionSanity() {
  return sanityClient.fetch(
    '*[_type == "jornada" && publicada == true][0...1]{ _id, nombre }',
    {},
    cacheOptions
  );
}
