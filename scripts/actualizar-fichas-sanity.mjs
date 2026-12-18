import {createClient} from "@sanity/client";

const token = process.env.SANITY_AUTH_TOKEN;
if (!token) throw new Error("Falta el secreto SANITY_AUTH_TOKEN.");
const client = createClient({projectId:"0klidosb",dataset:"production",apiVersion:"2026-12-04",token,useCdn:false});

const participantesCaso = [
  {id:"establecimiento-los-arrudos", nombre:"Los Arrudos", slug:"los-arrudos", telefono:"985 906 645", desde:"2026-12-03", hasta:"2026-12-18", localidad:"Caleao"},
  {id:"establecimiento-la-campa", nombre:"La Campa", slug:"la-campa", telefono:"623 265 832", desde:"2026-12-04", hasta:"2026-12-08", localidad:"Campo de Caso"},
  {id:"establecimiento-el-xierru", nombre:"El Xierru", slug:"el-xierru", telefono:"985 612 915", desde:"2026-12-04", hasta:"2026-12-08", localidad:"Caleao"},
  {id:"establecimiento-la-encruceyada", nombre:"La Encruceyada", slug:"la-encruceyada", telefono:"985 612 803", desde:"2026-12-04", hasta:"2026-12-13"},
  {id:"establecimiento-el-mirador-de-tanes", nombre:"El Mirador de Tanes", slug:"el-mirador-de-tanes", telefono:"984 514 939", desde:"2026-12-05", hasta:"2026-12-08", localidad:"Tanes"},
  {id:"establecimiento-casa-zulima", nombre:"Casa Zulima", slug:"casa-zulima", telefono:"985 612 834", desde:"2026-12-05", hasta:"2026-12-13", localidad:"Campo de Caso"}
];

// Asegura los seis registros sin reemplazar sus datos existentes. Solo actualiza el teléfono
// contrastado y completa campos vacíos de ubicación y notas de participación.
for (const item of participantesCaso) {
  const existing = await client.fetch('*[_id == $id][0]{_id}', {id:item.id});
  if (!existing) {
    await client.createIfNotExists({_id:item.id,_type:"establecimiento",nombre:item.nombre,slug:{current:item.slug},concejo:"Caso",...(item.localidad?{localidad:item.localidad}:{})});
  }
  await client.patch(item.id)
     .set({telefono:item.telefono,matanza_2026_desde:item.desde,matanza_2026_hasta:item.hasta})
    .setIfMissing({concejo:"Caso",...(item.localidad?{localidad:item.localidad}:{}),notas:`Participa en las Jornadas de la Matanza de Caso del ${item.desde} al ${item.hasta} (edición 2026). Fechas y teléfono contrastados con Turismo Asturias.`})
    .commit();
}

// La Encruceyada cerró en mayo de 2026. Conservamos su ficha y sus enlaces históricos,
 // pero dejamos claro en la web que ya no es un establecimiento activo.
await client.patch("establecimiento-la-encruceyada")
  .set({
    estado: "cerrado",
    fuente_url: "https://www.lavozdeasturias.es/noticia/asturias/2026/03/28/restaurante-encruceyada-cierra-puertas-tras-dos-decadas-sirviendo-comida/00031774693771152750544.htm",
    ultima_verificacion: "2026-12-18"
  })
  .setIfMissing({
    descripcion: "La Encruceyada fue una casa de comidas situada en Caleao, concejo de Caso. Tras más de dos décadas de actividad, el establecimiento cerró sus puertas en mayo de 2026 por la jubilación de su responsable. Esta ficha se conserva como referencia histórica de su participación en las Jornadas Gastronómicas de la Matanza de Caso de 2026."
  })
  .commit();

// Completa descripciones públicas solo cuando el campo está vacío.
 // Las fuentes quedan guardadas en Sanity para facilitar futuras revisiones.
const perfilesConDescripcion = [
  {
    slug: "el-xierru",
    descripcion: "El Xierru es el proyecto gastronómico de Fran Montes y Patricia Mera en Caleao, en el entorno de Tierra del Agua y del Parque Natural de Redes. Su cocina combina producto de temporada, platos de cuchara y elaboraciones a la brasa y al kamado, junto con una selección de sidras y vinos.",
    fuente_url: "https://www.origenonline.es/actualidad/el-xierru-fran-montes-y-patricia-mera-consolidan-su-proyecto-en-caleao-asturias/"
  },
  {
    slug: "el-mirador-de-tanes",
    descripcion: "Restaurante y alojamiento en Tanes, concejo de Caso, con una propuesta de cocina asturiano-mediterránea. En su carta conviven platos tradicionales como fabada, pote, callos y cachopo, y el establecimiento organiza jornadas gastronómicas a lo largo del año.",
    fuente_url: "https://www.elmiradordetanes.com/"
  },
  {
    slug: "casa-zulima",
    descripcion: "Restaurante de cocina tradicional asturiana situado en una casa centenaria de Caleao, en el concejo de Caso. Entre sus referencias gastronómicas destaca el queso Casín acompañado de dulce de manzana.",
    fuente_url: "https://www.turismoasturias.es/organiza-tu-viaje/donde-comer/restaurantes/casa-zulima"
  },
  {
    slug: "los-arrudos",
    descripcion: "Bar-restaurante situado en Caleao, junto al entorno del desfiladero de Los Arrudos y del Parque Natural de Redes. El establecimiento forma parte de la oferta hostelera de Caleao, en el concejo de Caso, junto al entorno del desfiladero de Los Arrudos.",
    fuente_url: "https://www.tripadvisor.es/Hotel_Review-g2470019-d23877696-Reviews-Camping_Restaurante_Los_Arrudos-Caleao_Caso_Municipality_Redes_Natural_Park_Asturias.html"
  },
  {
    slug: "casa-nando",
    descripcion: "Bar restaurante situado en Urbiés, en el valle de Turón, concejo de Mieres. Su propuesta se basa en la cocina tradicional asturiana y el establecimiento también anuncia comidas, bodas y banquetes.",
    fuente_url: "https://www.bars10.com/ES/Mieres/120270208124373/Restaurante-Casa-Nando"
  }
];

for (const perfil of perfilesConDescripcion) {
  const documento = await client.fetch(
    '*[_type == "establecimiento" && slug.current == $slug][0]{_id, descripcion, fuente_url, ultima_verificacion}',
    {slug: perfil.slug}
  );
  if (!documento?._id) {
    console.warn(`No existe la ficha ${perfil.slug}; se omite sin crear documentos.`);
    continue;
  }

  // Completa únicamente los campos vacíos: conserva cualquier dato ya editado en Sanity.
  const campos = {};
  if (typeof documento.descripcion !== "string" || !documento.descripcion.trim()) {
    campos.descripcion = perfil.descripcion;
  }
  if (typeof documento.fuente_url !== "string" || !documento.fuente_url.trim()) {
    campos.fuente_url = perfil.fuente_url;
  }
  if (typeof documento.ultima_verificacion !== "string" || !documento.ultima_verificacion.trim()) {
    campos.ultima_verificacion = "2026-12-18";
  }

  if (Object.keys(campos).length) {
    await client.patch(documento._id).set(campos).commit();
    console.log(`Ficha ${perfil.slug}: completados ${Object.keys(campos).join(", ")}.`);
  } else {
    console.log(`Ficha ${perfil.slug}: ya tenía los campos completos; no se modifica.`);
  }
}

// Concejos contrastados con fuentes municipales y Turismo Asturias.
const concejosVerificados = [
  ...["los-arrudos", "la-campa", "el-xierru", "la-encruceyada", "el-mirador-de-tanes", "casa-zulima"].map((slug) => ({slug, concejo:"Caso"})),
  ...["casa-ita", "casa-migio", "casa-nando", "centro-de-mayores-de-turon", "coimbra", "la-caleyuca", "meson-de-carlos", "rincon-de-gabi", "vatur"].map((slug) => ({slug, concejo:"Mieres"})),
  ...["bar-la-campa-san-juan", "albergue-de-peyacoves", "cafe-bar-la-vega", "bar-vigil", "palacio-marques-de-casa-gomez", "bar-valle-astur", "bar-el-llugar", "bar-el-diablu-burlon", "bar-la-ginatical"].map((slug) => ({slug, concejo:"Bimenes"}))
];

for (const item of concejosVerificados) {
  const documento = await client.fetch(
    '*[_type == "establecimiento" && slug.current == $slug][0]{_id, concejo}',
    {slug:item.slug}
  );
  if (!documento?._id) {
    console.warn(`No existe la ficha ${item.slug}; no se crea ni se modifica.`);
    continue;
  }
  if (documento.concejo !== item.concejo) {
    await client.patch(documento._id).set({concejo:item.concejo}).commit();
    console.log(`Ficha ${item.slug}: concejo verificado y establecido como ${item.concejo}.`);
  }
}

const fabadaId = "jornada-su-excelencia-fabada-langreo-2026";
const fabada = await client.fetch('*[_id == $id][0]{_id}',{id:fabadaId});
if (!fabada) throw new Error(`No existe ${fabadaId}; se cancela para no crear una ficha duplicada.`);
await client.patch(fabadaId).set({
  nombre:"XLVI Fiesta Gastronómica Su Excelencia La Fabada",
  descripcion_corta:"La Felguera celebra la 46.ª edición de su fiesta gastronómica dedicada a la fabada, con menús en 19 establecimientos y un programa de actividades durante diez días.",
  descripcion:"La Felguera acoge la XLVI edición de Su Excelencia La Fabada, Fiesta de Interés Turístico del Principado de Asturias. Del 4 al 13 de diciembre, 19 establecimientos hosteleros ofrecen menús con la fabada como protagonista. La programación se completa con un mercado de productos asturianos, visitas teatralizadas, actuaciones musicales y el tradicional concurso de fabada. El sábado 12 tendrá lugar el primer capítulo de la Cofradía Gastronómica Su Excelencia La Fabada. Se recomienda reservar mesa con antelación.",
  fecha_inicio:"2026-12-04", fecha_fin:"2026-12-13", localidad:"La Felguera", concejo:"Langreo", comarca:"Valle del Nalón", producto_protagonista:"Fabada asturiana",
  fuente_url:"https://www.turismoasturias.es/agenda-de-asturias/gastronomia/-/calendarsuite/event/xlvi-fiesta-gastronomica-su-excelencia-la-fabada-langreo/6349493/jr0cMeS144cd",
  ultima_verificacion:"2026-12-09", seo_title:"Su Excelencia La Fabada 2026 en La Felguera | Asturias",
  seo_description:"La XLVI Fiesta Su Excelencia La Fabada se celebra en La Felguera del 4 al 13 de diciembre, con menús en 19 establecimientos y actividades."
}).commit();

const matanzaId = "jornada-matanza-caso-2026";
const matanza = await client.fetch('*[_id == $id][0]{_id}',{id:matanzaId});
if (!matanza) throw new Error(`No existe ${matanzaId}; se cancela para no crear una ficha duplicada.`);
const participantesActuales = await client.fetch('*[_id == $id][0]{ "refs": participantes[]._ref }',{id:matanzaId});
const refsConservadas = (participantesActuales?.refs ?? []).filter(Boolean);
const refsNuevas = participantesCaso.map((item)=>item.id);
const participantesUnicos = [...new Set([...refsConservadas,...refsNuevas])].map((id)=>({_type:"reference",_ref:id,_key:(`est${id.replace(/[^a-z0-9]/gi,"").slice(-9)}`).slice(0,12)}));
await client.patch(matanzaId).set({
  nombre:"Jornadas Gastronómicas de la Matanza de Caso",
  descripcion_corta:"Seis establecimientos de Caso ofrecen un menú tradicional de matanza, con fechas y teléfonos de participación diferenciados para cada restaurante.",
  descripcion:"Las Jornadas de la Matanza recuperan los sabores de la cocina tradicional de Caso con un menú de sopa de hígado, morcilla fresca, manos de cerdo, picadillo, chuletas y postres caseros. El menú cuesta 30 € por persona e incluye postre, pan, vino y café. Los seis establecimientos participantes tienen calendarios distintos: Los Arrudos del 3 al 18 de diciembre; La Campa y El Xierru del 4 al 8; La Encruceyada del 4 al 13; y El Mirador de Tanes y Casa Zulima del 5 al 8 y del 5 al 13, respectivamente. Se recomienda reservar directamente con cada establecimiento.",
  fecha_inicio:"2026-12-03", fecha_fin:"2026-12-18", localidad:"Caso", concejo:"Caso", comarca:"Parque Natural de Redes",
  producto_protagonista:"Productos del cerdo y cocina de matanza",
  menu:"Sopa de hígado, morcilla fresca, manos de cerdo, picadillo, chuletas y postres caseros. Precio: 30 € por persona; incluye postre, pan, vino y café.",
  precio:"30 € por persona",
  participantes:participantesUnicos,
  fuente_url:"https://www.turismoasturias.es/agenda-de-asturias/gastronomia/-/calendarsuite/event/jornadas-de-la-matanza-caso/21524303/jr0cMeS144cd",
  ultima_verificacion:"2026-12-09", seo_title:"Jornadas de la Matanza de Caso 2026 | Restaurantes y menú",
  seo_description:"Consulta el menú, precio, fechas y teléfonos de los seis restaurantes participantes en las Jornadas de la Matanza de Caso 2026."
}).commit();

// Nueva ficha separada: createIfNotExists evita duplicados y no toca documentos existentes.
await client.createIfNotExists({
  _id:"jornada-xxi-feria-agroalimentaria-artesania-bimenes-2026", _type:"jornada",
  nombre:"XXI Feria Agroalimentaria y d’Artesanía de Bimenes", slug:{current:"xxi-feria-agroalimentaria-artesania-bimenes-2026"}, tipo_evento:"feria",
  descripcion_corta:"Productores agroalimentarios y artesanos se reúnen en Santuyano en una feria vinculada a las Xornaes del Gochu.",
  descripcion:"La XXI Feria Agroalimentaria y d’Artesanía de Bimenes complementa las Xornaes Gastronómiques del Gochu con puestos de productos agroalimentarios locales y piezas de artesanía. La feria se celebra al aire libre en la calle principal de Santuyano/San Julián. En caso de mal tiempo, los puestos se trasladan a un espacio cubierto.",
  fecha_inicio:"2026-12-06", fecha_fin:"2026-12-06", localidad:"Santuyano / San Julián", concejo:"Bimenes", comarca:"Comarca de la Sidra",
  producto_protagonista:"Productos agroalimentarios locales y artesanía", horario:"10:00–15:00", direccion:"Calle principal de Santuyano / San Julián, Bimenes", organizador:"Ayuntamiento de Bimenes",
  fuente_url:"https://www.turismoasturias.es/agenda-de-asturias/gastronomia/-/calendarsuite/event/xxix-xornaes-gastronomiques-del-gochu/21436991/jr0cMeS144cd",
  ultima_verificacion:"2026-12-09", publicada:true,
  seo_title:"XXI Feria Agroalimentaria y d’Artesanía de Bimenes 2026",
  seo_description:"La XXI Feria Agroalimentaria y d’Artesanía de Bimenes se celebra el 6 de diciembre de 2026 en Santuyano, de 10:00 a 15:00."
});

// El documento ya existía: asignamos la categoría sin sustituir sus demás campos.
await client.patch("jornada-xxi-feria-agroalimentaria-artesania-bimenes-2026")
  .set({tipo_evento:"feria", publicada:true})
  .setIfMissing({
    nombre:"XXI Feria Agroalimentaria y d’Artesanía de Bimenes",
    slug:{current:"xxi-feria-agroalimentaria-artesania-bimenes-2026"},
    fecha_inicio:"2026-12-06", fecha_fin:"2026-12-06",
    localidad:"Santuyano / San Julián", concejo:"Bimenes",
    descripcion_corta:"Productores agroalimentarios y artesanos se reúnen en Santuyano en una feria vinculada a las Xornaes del Gochu.",
    horario:"10:00–15:00", producto_protagonista:"Productos agroalimentarios locales y artesanía",
    ultima_verificacion:"2026-12-09"
  })
  .commit();

console.log("Actualización selectiva completada: 1 ficha de fabada actualizada, 6 establecimientos completados, ficha de la Matanza enlazada a sus 6 participantes y feria de Bimenes creada si no existía.");
