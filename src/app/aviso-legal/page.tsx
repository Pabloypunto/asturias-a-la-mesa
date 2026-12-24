import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Información sobre la titularidad, los datos identificativos y las condiciones de uso de Asturias a la Mesa.",
  alternates: { canonical: "/aviso-legal/" },
  robots: { index: true, follow: true }
};

export default function AvisoLegalPage() {
  return (
    <article className="content-page legal-page">
      <span className="eyebrow">INFORMACIÓN LEGAL</span>
      <h1>Aviso legal</h1>

      <h2>1. Titularidad del sitio web</h2>
      <p><strong>Titular:</strong> Pablo Naves Pérez.</p>
      <p><strong>Domicilio:</strong> Calle Gozón, 1, 33012 Oviedo (Asturias), España.</p>
      <p><strong>Correo electrónico:</strong> <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>.</p>
      <p><strong>Número de identificación fiscal:</strong> pendiente de incorporar antes de publicar esta versión. La información definitiva deberá coincidir con el dato fiscal real del titular.</p>

      <h2>2. Naturaleza y finalidad del sitio</h2>
      <p>Asturias a la Mesa es un proyecto independiente de carácter informativo y divulgativo dedicado a recopilar y difundir información sobre jornadas gastronómicas, ferias, mercados agroalimentarios y establecimientos de Asturias. La web no vende entradas, productos ni servicios ni actúa como organizadora de los eventos publicados.</p>
      <p>Los datos se recopilan a partir de fuentes públicas y de la información facilitada por organizadores y establecimientos. Se procura mantenerlos actualizados, pero las fechas, horarios, precios, disponibilidad y condiciones pueden cambiar. Se recomienda comprobar los detalles con la organización correspondiente antes de acudir.</p>

      <h2>3. Publicidad y financiación</h2>
      <p>El proyecto puede financiarse mediante publicidad de terceros, incluida la publicidad gestionada por Google AdSense, así como mediante colaboraciones o contenidos patrocinados que, en su caso, se identificarán de forma clara. La incorporación de publicidad no implica que Asturias a la Mesa organice, recomiende o respalde los productos, servicios o anunciantes mostrados.</p>
      <p>Los anuncios pueden seleccionarse mediante tecnologías que utilizan información sobre el dispositivo o la navegación, de acuerdo con las opciones de consentimiento disponibles y la normativa aplicable. Para más información, consulta la <Link href="/politica-de-privacidad/">política de privacidad</Link> y la <Link href="/politica-de-cookies/">política de cookies</Link>.</p>

      <h2>4. Propiedad intelectual y contenidos de terceros</h2>
      <p>Los textos originales, diseño, estructura y elementos propios de Asturias a la Mesa están protegidos por la normativa aplicable. Las marcas, nombres comerciales, fotografías y materiales de terceros pertenecen a sus respectivos titulares. Su inclusión tiene una finalidad informativa o identificativa y no implica relación, patrocinio ni aprobación, salvo que se indique expresamente.</p>
      <p>Si eres titular de derechos sobre algún contenido y consideras que su publicación no está autorizada, puedes comunicarlo a través del correo de contacto para revisar la incidencia.</p>

      <h2>5. Enlaces externos</h2>
      <p>La web puede incluir enlaces a páginas de organizadores, establecimientos, anunciantes y otros terceros. Asturias a la Mesa no controla sus contenidos, disponibilidad ni políticas de privacidad, por lo que corresponde al usuario consultar las condiciones de esos sitios externos.</p>

      <h2>6. Uso del sitio y responsabilidad</h2>
      <p>La persona usuaria se compromete a utilizar la web de forma lícita y a no realizar actuaciones que puedan dañar, sobrecargar o impedir su funcionamiento normal, ni vulnerar derechos de terceros.</p>
      <p>Asturias a la Mesa procura ofrecer información útil y correcta, pero no garantiza la ausencia de errores ni asume la responsabilidad por cambios realizados por los organizadores o por decisiones tomadas exclusivamente a partir de la información publicada. La información de cada evento debe confirmarse con su fuente organizadora.</p>

      <h2>7. Protección de datos y cookies</h2>
      <p>El tratamiento de datos personales y el uso de cookies o tecnologías similares se describen en la <Link href="/politica-de-privacidad/">política de privacidad</Link> y en la <Link href="/politica-de-cookies/">política de cookies</Link>. Las tecnologías no esenciales se activarán conforme a las preferencias expresadas por cada visitante y a los requisitos legales y de las plataformas utilizadas.</p>

      <h2>8. Legislación aplicable y actualizaciones</h2>
      <p>Este aviso se rige por la legislación española. Podrá modificarse cuando cambien las características del proyecto, su titularidad, los servicios utilizados o la normativa aplicable. La información identificativa deberá mantenerse completa y actualizada conforme a las obligaciones legales que resulten aplicables.</p>

      <p className="cookie-policy-updated">Última actualización: 24 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
