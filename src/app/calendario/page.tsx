import type { Metadata } from "next";
export const metadata: Metadata = { title: "Calendario gastronómico de Asturias", description: "Organiza tus planes y consulta el calendario de jornadas gastronómicas en Asturias." };
export default function CalendarioPage() {
  return <section className="content-page"><span className="eyebrow">PLANIFICA TU PRÓXIMA VISITA</span><h1>Calendario gastronómico</h1><p>Estamos organizando el calendario de jornadas gastronómicas de Asturias. Muy pronto podrás consultar las próximas citas por fecha.</p></section>;
}
