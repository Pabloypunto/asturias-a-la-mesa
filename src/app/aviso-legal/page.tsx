import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Información sobre la titularidad y las condiciones de uso de Asturias a la Mesa.",
  alternates: { canonical: "/aviso-legal/" },
  robots: { index: true, follow: true }
};

export default function AvisoLegalPage() {
  return (
    <article className="content-page legal-page">
      <span className="eyebrow">INFORMACIÓN LEGAL</span>
      <h1>Aviso legal</h1>

      <h2>1. Titularidad del sitio web</h2>
      <p>Asturias a la Mesa es un proyecto personal e independiente, de carácter informativo, dedicado a recopilar y difundir información sobre jornadas gastronómicas, ferias y mercados agroalimentarios de Asturias.</p>
      <p><strong>Titular:</strong> Pablo Naves Pérez.</p>
      <p><strong>Contacto:</strong> <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>.</p>
      <p>En la actualidad, el proyecto no desarrolla actividades comerciales ni obtiene ingresos por publicidad, patrocinios, afiliación o prestación de servicios. Si esta situación cambia, se actualizará la información legal del sitio antes de iniciar la actividad económica correspondiente.</p>

      <h2>2. Finalidad de la web</h2>
      <p>El sitio ofrece información divulgativa sobre eventos gastronómicos celebrados en Asturias. Los datos se recopilan a partir de fuentes públicas y de la información facilitada por organizadores y establecimientos. Aunque se procura mantenerlos actualizados, las fechas, horarios, precios, disponibilidad y condiciones pueden cambiar. Se recomienda comprobar los detalles con la organización correspondiente antes de acudir.</p>

      <h2>3. Propiedad intelectual y contenidos de terceros</h2>
      <p>Los textos originales, diseño, estructura y elementos propios de Asturias a la Mesa están protegidos por la normativa aplicable. Las marcas, nombres comerciales, fotografías y materiales de terceros pertenecen a sus respectivos titulares. Su inclusión tiene una finalidad informativa o identificativa y no implica relación, patrocinio ni aprobación, salvo que se indique expresamente.</p>
      <p>Si eres titular de derechos sobre algún contenido y consideras que su publicación no está autorizada, puedes comunicarlo a través del correo de contacto para revisar la incidencia.</p>

      <h2>4. Enlaces externos</h2>
      <p>La web puede incluir enlaces a páginas de organizadores, establecimientos y otros terceros. Asturias a la Mesa no controla sus contenidos, disponibilidad ni políticas de privacidad, por lo que corresponde al usuario consultar las condiciones de esos sitios externos.</p>

      <h2>5. Uso del sitio</h2>
      <p>La persona usuaria se compromete a utilizar la web de forma lícita y a no realizar actuaciones que puedan dañar, sobrecargar o impedir su funcionamiento normal, ni vulnerar derechos de terceros.</p>

      <h2>6. Actualizaciones</h2>
      <p>Este aviso podrá modificarse cuando cambien las características del proyecto, su titularidad, la normativa aplicable o se incorporen actividades económicas. Si el sitio comienza a obtener ingresos directos o indirectos, se revisarán y completarán los datos identificativos y demás obligaciones que resulten exigibles, incluida la información prevista en la Ley de Servicios de la Sociedad de la Información cuando sea aplicable.</p>

      <p className="cookie-policy-updated">Última actualización: 9 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
