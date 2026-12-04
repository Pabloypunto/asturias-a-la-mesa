import type { Metadata } from "next";
import Link from "next/link";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

const eventos = jornadas as Jornada[];
export const metadata: Metadata = {
  title: "Calendario de jornadas gastronómicas en Asturias",
  description: "Consulta por fechas las jornadas gastronómicas de Asturias. Planifica tu visita y descubre qué se celebra cada fin de semana.",
  alternates: { canonical: "/calendario/" },
  robots: { index: true, follow: true }
};

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
}

export default function CalendarioPage() {
  const inicioMes = "2026-12-01";
  const finMes = "2026-12-31";
  const diciembre = eventos.filter(e => e.fecha_inicio <= finMes && e.fecha_fin >= inicioMes).sort((a,b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const fines = [
    { titulo: "4–6 de diciembre · Puente de diciembre", inicio: "2026-12-04", fin: "2026-12-06" },
    { titulo: "11–13 de diciembre", inicio: "2026-12-11", fin: "2026-12-13" },
    { titulo: "18–20 de diciembre", inicio: "2026-12-18", fin: "2026-12-20" },
    { titulo: "25–27 de diciembre · Navidad", inicio: "2026-12-25", fin: "2026-12-27" }
  ];
  return <section className="content-page">
    <span className="eyebrow">PLANIFICA TU PRÓXIMA VISITA</span>
    <h1>Calendario gastronómico de Asturias</h1>
    <p>Consulta las jornadas gastronómicas previstas en Asturias durante diciembre de 2026. Puedes ver qué citas coinciden con cada fin de semana y acceder a su información práctica.</p>
    <h2>Diciembre de 2026: jornadas por fin de semana</h2>
    {fines.map(fin => {
      const delFin = diciembre.filter(e => e.fecha_inicio <= fin.fin && e.fecha_fin >= fin.inicio);
      return <section key={fin.inicio} style={{ marginTop: 34 }}>
        <h3>{fin.titulo}</h3>
        {delFin.length ? <ul>
          {delFin.map(e => <li key={e.slug}><Link href={`/jornadas/${e.slug}/`}>{e.nombre}</Link> — {e.localidad}{e.concejo ? ` (${e.concejo})` : ""}. <span>{formatDate(e.fecha_inicio)}–{formatDate(e.fecha_fin)}.</span></li>)}
        </ul> : <p>No tenemos jornadas gastronómicas confirmadas para estas fechas. Actualizaremos el calendario cuando se publiquen nuevas convocatorias.</p>}
      </section>;
    })}
    <h2>Todas las jornadas de diciembre</h2>
    <ul>{diciembre.map(e => <li key={e.slug}><Link href={`/jornadas/${e.slug}/`}>{e.nombre}</Link> — {e.localidad} · {formatDate(e.fecha_inicio)}–{formatDate(e.fecha_fin)}</li>)}</ul>
    <p>También puedes consultar la <Link href="/jornadas-gastronomicas/">agenda completa de jornadas gastronómicas en Asturias</Link> o volver a <Link href="/">los planes de este fin de semana</Link>.</p>
  </section>;
}