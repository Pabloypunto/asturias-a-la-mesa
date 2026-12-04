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
      establecimientos.set(id, {_id: id, _type: "establecimiento", nombre: info.nombre, slug: {current: slugify(info.nombre)}, ...(info.notas ? {notas: info.notas} : {})});
    }
  }
}

for (const establecimiento of establecimientos.values()) {
  await client.createOrReplace(establecimiento);
}

for (const jornada of jornadas) {
  const doc = {
    _id: `jornada-${jornada.slug}`,
    _type: "jornada",
    nombre: jornada.nombre,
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
    ...(jornada.participantes?.length ? {
      participantes: jornada.participantes.map((raw) => {
        const nombre = participanteInfo(raw).nombre;
        return {_type: "reference", _ref: `establecimiento-${slugify(nombre)}`, _key: slugify(nombre)};
      }),
    } : {}),
    ...(jornada.organizador ? {organizador: jornada.organizador} : {}),
    ...(jornada.reservas_url ? {reservas_url: jornada.reservas_url} : {}),
    fuente_url: jornada.fuente_url,
    ultima_verificacion: jornada.ultima_verificacion,
    publicada: true,
  };
  await client.createOrReplace(doc);
  console.log(`Importada: ${jornada.nombre}`);
}

console.log(`\nImportación completada: ${jornadas.length} jornadas y ${establecimientos.size} establecimientos.`);
