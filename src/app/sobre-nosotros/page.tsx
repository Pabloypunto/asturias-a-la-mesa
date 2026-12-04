import type { Metadata } from "next";
export const metadata: Metadata = { title: "Sobre Asturias a la Mesa", description: "Conoce Asturias a la Mesa, una agenda independiente para descubrir las jornadas gastronómicas de Asturias y organizar escapadas alrededor de su gastronomía.", alternates: { canonical: "/sobre-nosotros/" }, robots: { index: true, follow: true } };
export default function SobrePage() {
  return <section className="content-page"><span className="eyebrow">EL PROYECTO</span><h1>Asturias a la Mesa</h1><p>Asturias se descubre también alrededor de una mesa. Este proyecto nace para reunir en un mismo lugar las jornadas gastronómicas que se celebran en nuestros pueblos y ciudades: una forma de poner en valor los productos, la cocina y a las personas que mantienen viva nuestra cultura gastronómica.</p><p>La información de cada jornada se incorpora tras comprobar sus fechas y los datos disponibles, para que puedas organizar tus planes con confianza.</p></section>;
}
