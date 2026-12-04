import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre Asturias a la Mesa",
  description: "Conoce Asturias a la Mesa, una agenda independiente dedicada a las jornadas gastronómicas que se celebran en Asturias.",
  alternates: { canonical: "/sobre-nosotros/" },
  robots: { index: true, follow: true }
};

export default function SobrePage() {
  return (
    <article className="content-page about-page">
      <span className="eyebrow">EL PROYECTO</span>
      <h1>Sobre Asturias a la Mesa</h1>
      <p>Asturias a la Mesa es una agenda independiente dedicada a reunir las jornadas gastronómicas que se celebran en Asturias. El objetivo es que resulte sencillo saber qué se organiza, en qué fechas y en qué localidad.</p>
      <h2>Una agenda especializada</h2>
      <p>La web se centra en jornadas gastronómicas: citas organizadas alrededor de un producto, una receta o una tradición culinaria. No pretende ser un listado de cualquier evento, feria o actividad turística.</p>
      <h2>Información útil y contrastada</h2>
      <p>Cada ficha reúne los datos disponibles sobre fechas, ubicación, producto protagonista y establecimientos participantes. Siempre que es posible, incluimos la fuente original para que puedas consultar los detalles y confirmar la información antes de desplazarte.</p>
      <h2>Descubrir Asturias a través de su gastronomía</h2>
      <p>Las jornadas son también una oportunidad para conocer los concejos, sus productos y los establecimientos que mantienen viva la cocina local.</p>
      <p><Link href="/jornadas-gastronomicas/">Consulta las jornadas gastronómicas de Asturias</Link> o accede al <Link href="/calendario/">calendario por meses</Link>.</p>
    </article>
  );
}
