import {createClient} from "@sanity/client";
import {readFile} from "node:fs/promises";

const token = process.env.SANITY_AUTH_TOKEN;
if (!token) throw new Error("Falta el secreto SANITY_AUTH_TOKEN.");

const client = createClient({
  projectId: "0klidosb",
  dataset: "production",
  apiVersion: "2026-12-04",
  token,
  useCdn: false,
});

const jornadas = JSON.parse(
  await readFile(new URL("../src/data/jornadas.json", import.meta.url), "utf8")
);

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function participanteInfo(value) {
  const match = value.match(/^(.*?)\s*\((.*?)\)\s*$/);
  return {
    nombre: match ? match[1].trim() : value.trim(),
    notas: match ? `Fechas indicadas en la fuente: ${match[2].trim()}` : undefined,
  };
}

const establecimientos = new Map();

for (const jornada of jornadas) {
  for (const raw of jornada.participantes ?? []) {
    const info = participanteInfo(raw);
    const id = `establecimiento-${slugify(info.nombre)}`;
    if (!establecimientos.has(id)) {
      establecimientos.set(id, {
        _id: id,
        _type: "establecimiento",
        nombre: info.nombre,
        slug: {current: slugify(info.nombre)},
        ...(info.notas ? {notas: info.notas} : {}),
      });
    }
  }
}

let establecimientosNuevos = 0;
for (const establecimiento of establecimientos.values()) {
  const existing = await client.fetch('*[_id == $id][0]{_id}', {id: establecimiento._id});
  if (!existing) {
    await client.createIfNotExists(establecimiento);
    establecimientosNuevos++;
  }
}

let jornadasNuevas = 0;
let jornadasExistentes = 0;

for (const jornada of jornadas) {
  const doc = {
    _id: `jornada-${jornada.slug}`,
    _type: "jornada",
    nombre: jornada.nombre,
    tipo_evento: jornada.tipo_evento || "jornada",
    slug: {current: jornada.slug},
    descripcion_corta: jornada.descripcion_corta,
    ...(jornada.descripcion ? {descripcion: jornada.descripcion} : {}),
    ...(jornada.producto_protagonista ? {producto_protagonista: jornada.producto_protagonista} : {}),
    fecha_inicio: jornada.fecha_inicio,
    fecha_fin: jornada.fecha_fin,
    localidad: jornada.localidad,
    ...(jornada.concejo ? {concejo: jornada.concejo} : {}),
    ...(jornada.comarca ? {comarca: jornada.comarca} : {}),
    ...(jornada.direccion ? {direccion: jornada.direccion} : {}),
    ...(jornada.menu ? {menu: jornada.menu} : {}),
    ...(jornada.precio ? {precio: jornada.precio} : {}),
    ...(jornada.horario ? {horario: jornada.horario} : {}),
    ...(jornada.participantes?.length ? {
      participantes: jornada.participantes.map((raw) => {
        const nombre = participanteInfo(raw).nombre;
        return {_type: "reference", _ref: `establecimiento-${slugify(nombre)}`, _key: slugify(nombre)};
      }),
    } : {}),
    ...(jornada.organizador ? {organizador: jornada.organizador} : {}),
    ...(jornada.reservas_url ? {reservas_url: jornada.reservas_url} : {}),
    ...(jornada.seo_title ? {seo_title: jornada.seo_title} : {}),
    ...(jornada.seo_description ? {seo_description: jornada.seo_description} : {}),
    fuente_url: jornada.fuente_url,
    ultima_verificacion: jornada.ultima_verificacion,
    publicada: true,
  };

  const existing = await client.fetch('*[_id == $id][0]{_id}', {id: doc._id});
  if (existing) {
    jornadasExistentes++;
    console.log(`Sin cambios (ya existe en Sanity): ${jornada.nombre}`);
    continue;
  }

  await client.createIfNotExists(doc);
  jornadasNuevas++;
  console.log(`Creada en Sanity: ${jornada.nombre}`);
}

console.log(`\nImportación completada: ${jornadasNuevas} jornadas nuevas, ${jornadasExistentes} ya existentes sin modificar y ${establecimientosNuevos} establecimientos creados.`);
