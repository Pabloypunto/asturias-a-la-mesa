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
      <p>Asturias a la Mesa es un proyecto independiente creado para reunir en un mismo lugar las jornadas gastronómicas, ferias y otras citas vinculadas a la cultura alimentaria de Asturias. Su propósito es facilitar el acceso a información práctica y ayudar a descubrir los productos, las localidades y los establecimientos que forman parte de la gastronomía asturiana.</p>

      <h2>Una agenda especializada en Asturias</h2>
      <p>La web recopila eventos organizados alrededor de productos, recetas y tradiciones culinarias, además de otras propuestas agroalimentarias de interés. La información se organiza por fechas, concejos y establecimientos para que cada persona pueda encontrar con facilidad las citas que le interesan.</p>

      <h2>Cómo elaboramos la información</h2>
      <p>Las fichas se preparan a partir de información pública y de los datos difundidos por organizadores, entidades locales y establecimientos participantes. Cuando está disponible, se enlaza la fuente original para facilitar la consulta directa.</p>
      <p>Se procura revisar y actualizar los datos publicados, aunque las fechas, horarios, menús, precios y condiciones pueden cambiar. Por eso recomendamos confirmar siempre los detalles con la organización antes de acudir. Si detectas un error o dispones de información actualizada, puedes escribirnos para que lo revisemos.</p>

      <h2>Un proyecto independiente</h2>
      <p>Asturias a la Mesa no es una administración pública, una asociación de hostelería ni una entidad organizadora de los eventos que aparecen en la agenda. La publicación de una ficha tiene una finalidad informativa y no supone necesariamente una recomendación ni una relación comercial con el establecimiento o la organización mencionados.</p>
      <p>El proyecto puede incorporar publicidad de terceros para contribuir a su mantenimiento. La publicidad y los posibles contenidos patrocinados se diferenciarán de la información editorial.</p>

      <h2>Contacto</h2>
      <p>Para comunicar correcciones, proponer una jornada o feria, solicitar una actualización o plantear cualquier consulta relacionada con la web, puedes escribir a <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>.</p>

      <h2>Descubrir Asturias a través de su gastronomía</h2>
      <p>Creemos que las jornadas gastronómicas son una forma de acercarse a los concejos, conocer sus productos y poner en valor los establecimientos y las personas que mantienen viva la cocina local.</p>
      <p><Link href="/jornadas-gastronomicas/">Consulta las jornadas gastronómicas de Asturias</Link> o accede al <Link href="/calendario/">calendario por meses</Link>.</p>
    </article>
  );
}
