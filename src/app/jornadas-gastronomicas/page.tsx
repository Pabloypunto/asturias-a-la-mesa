import type { Metadata } from "next";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

export const metadata: Metadata = { title: "Jornadas gastronómicas en Asturias", description: "Consulta las jornadas gastronómicas de Asturias y descubre propuestas para disfrutar de la cocina y los productos asturianos." };

export default function JornadasPage() {
  const eventos = jornadas as Jornada[];
  return <section className="content-page">
    <span className="eyebrow">AGENDA COMPLETA</span>
    <h1>Jornadas gastronómicas</h1>
    <p>Una selección de jornadas gastronómicas que se celebran en Asturias, con información práctica para que puedas organizar tu próxima escapada.</p>
    {eventos.length === 0 && <div className="empty-state" style={{ marginTop: 45 }}><span className="empty-icon">✳</span><h3>La agenda está en preparación.</h3><p>Incorporaremos aquí las jornadas a medida que confirmemos sus fechas y la información de cada celebración.</p></div>}
  </section>;
}
