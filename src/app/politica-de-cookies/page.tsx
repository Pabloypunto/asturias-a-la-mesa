import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Información sobre las cookies necesarias y analíticas utilizadas en Asturias a la Mesa y cómo configurar las preferencias.",
  alternates: { canonical: "/politica-de-cookies/" },
  robots: { index: true, follow: true }
};

export default function CookiesPage() {
  return (
    <article className="content-page cookie-policy-page">
      <span className="eyebrow">INFORMACIÓN LEGAL</span>
      <h1>Política de cookies</h1>
      <p className="cookie-policy-lead">En Asturias a la Mesa utilizamos almacenamiento local para recordar tus preferencias y, únicamente si lo autorizas, cookies analíticas de Google Analytics 4.</p>

      <h2>¿Qué son las cookies y tecnologías similares?</h2>
      <p>Son tecnologías que permiten almacenar o consultar información en el dispositivo del usuario. Esta política informa tanto de las cookies como del almacenamiento local utilizado por esta web.</p>

      <h2>¿Qué tecnologías utilizamos?</h2>
      <h3>Almacenamiento local necesario</h3>
      <p>Utilizamos el almacenamiento local del navegador (localStorage) para recordar si has aceptado o rechazado las cookies analíticas. No es una cookie y su finalidad es respetar tu elección.</p>

      <h3>Cookies analíticas (opcionales)</h3>
      <p>Si las aceptas, utilizamos Google Analytics 4, un servicio de analítica web de Google, para obtener estadísticas de uso y mejorar los contenidos. Google Analytics no se carga antes de que otorgues tu consentimiento.</p>
      <p>Entre los identificadores que puede utilizar se encuentran <code>_ga</code> y <code>_ga_*</code>. Su presencia y duración pueden variar según la configuración del servicio y del navegador. La conservación de los datos de analítica depende también de los ajustes establecidos en la cuenta de Google Analytics.</p>
      <p>La activación de esta categoría puede implicar el tratamiento de datos técnicos y de navegación por Google, así como transferencias internacionales conforme a las condiciones y garantías aplicables. Puedes consultar la <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">política de privacidad de Google</a>.</p>

      <h2>¿Cómo puedes cambiar tu elección?</h2>
      <p>Puedes aceptar, rechazar o configurar las cookies analíticas desde el aviso inicial. Después, puedes modificar o retirar tu consentimiento en cualquier momento mediante el acceso permanente «Preferencias de cookies», situado en la parte inferior de la web.</p>
      <p>La elección se guarda en el almacenamiento local de tu navegador durante un máximo de 24 meses. Después de ese plazo, o si borras los datos del navegador o utilizas otro dispositivo o navegador, volveremos a mostrarte el aviso para que puedas elegir de nuevo.</p>

      <h2>Responsable y más información</h2>
      <p>El responsable de Asturias a la Mesa es Pablo Naves Pérez. Para cualquier consulta sobre privacidad puedes escribir a <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>. Consulta también la <Link href="/politica-de-privacidad/">política de privacidad</Link>.</p>

      <p className="cookie-policy-updated">Última actualización: 9 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
