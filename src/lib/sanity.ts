import { createClient } from "@sanity/client";

// El ID del proyecto y el dataset son identificadores públicos.
// No hace falta incluir un token para leer documentos publicados
// de un dataset público.
export const sanityClient = createClient({
  projectId: "0klidosb",
  dataset: "production",
  apiVersion: "2026-03-01",
  useCdn: true,
});

// Consulta de comprobación y base para la futura integración.
// Solo devuelve jornadas publicadas en el panel de Sanity.
export async function comprobarConexionSanity() {
  return sanityClient.fetch(
    '*[_type == "jornada" && publicada == true][0...1]{ _id, nombre }'
  );
}
