import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Información sobre las cookies necesarias, analíticas y publicitarias de Asturias a la Mesa y cómo configurar las preferencias.",
  alternates: { canonical: "/politica-de-cookies/" },
  robots: { index: true, follow: true }
};

export default function CookiesPage() {
  return (
    <article className="content-page cookie-policy-page">
      <span className="eyebrow">INFORMACIÓN LEGAL</span>
      <h1>Política de cookies</h1>
      <p className="cookie-policy-lead">Esta política explica el uso de cookies y tecnologías similares en Asturias a la Mesa, sus finalidades y las opciones disponibles para gestionarlas.</p>

      <h2>1. ¿Qué son las cookies?</h2>
      <p>Las cookies son pequeños archivos que se almacenan en el dispositivo al visitar determinadas páginas. También pueden utilizarse tecnologías similares, como identificadores en línea, etiquetas o almacenamiento local del navegador, para recordar preferencias, obtener estadísticas o gestionar publicidad.</p>

      <h2>2. ¿Qué categorías pueden utilizarse?</h2>
      <h3>Almacenamiento y tecnologías necesarias</h3>
      <p>Se utiliza el almacenamiento local del navegador para recordar la elección realizada sobre las cookies y preferencias de privacidad. Esta tecnología permite respetar tu decisión y no se utiliza por sí sola para personalizar publicidad.</p>

      <h3>Cookies analíticas (opcionales)</h3>
      <p>Si las autorizas, Google Analytics 4 puede utilizar cookies como <code>_ga</code> y <code>_ga_*</code> para distinguir usuarios y elaborar estadísticas sobre el uso de la web. Su finalidad es comprender qué contenidos se consultan y mejorar el sitio. La duración y presencia de estas cookies pueden variar según la configuración del servicio y del navegador.</p>

      <h3>Cookies y tecnologías publicitarias (opcionales cuando requieren consentimiento)</h3>
      <p>Cuando se active Google AdSense u otro servicio publicitario, Google y los proveedores que participen en la selección y medición de anuncios podrán utilizar cookies o identificadores para mostrar anuncios, limitar su frecuencia, medir su rendimiento, prevenir actividad no válida y, cuando lo permitas, personalizar la publicidad según tus intereses o actividad.</p>
      <p>Estas tecnologías pueden incluir cookies propias o de terceros y sus nombres y duración pueden cambiar según los servicios, proveedores, configuración y navegador. Por ese motivo, la información detallada y actualizada sobre proveedores, finalidades y tecnologías se facilitará en la plataforma de gestión del consentimiento que se encuentre activa en el sitio.</p>
      <p>La publicidad no personalizada también puede requerir determinados tratamientos técnicos para seleccionar el anuncio contextual, limitar su frecuencia, medir resultados y prevenir fraude. Las tecnologías que requieran consentimiento no se activarán antes de obtenerlo.</p>

      <h2>3. ¿Cómo se obtiene y modifica el consentimiento?</h2>
      <p>Al entrar en la web se ofrece la posibilidad de aceptar, rechazar o configurar las categorías opcionales. Puedes cambiar o retirar tu elección en cualquier momento mediante el enlace permanente «Preferencias de cookies» situado en la parte inferior de la web, siempre que esté disponible en la versión publicada.</p>
      <p>Cuando se utilice publicidad dirigida a visitantes del Espacio Económico Europeo, Reino Unido o Suiza, el sitio deberá utilizar una plataforma de gestión del consentimiento certificada por Google e integrada con el Marco de Transparencia y Consentimiento (TCF) de IAB para servir anuncios personalizados. La interfaz de dicha plataforma permitirá consultar y modificar las opciones correspondientes.</p>

      <h2>4. Cómo desactivar las cookies desde el navegador</h2>
      <p>También puedes permitir, bloquear o eliminar cookies mediante la configuración de tu navegador. Si bloqueas tecnologías necesarias, algunas preferencias o funciones del sitio podrían no comportarse como se espera. La eliminación de cookies no sustituye al mecanismo de retirada del consentimiento disponible en la web.</p>

      <h2>5. Terceros y transferencias internacionales</h2>
      <p>Los servicios de Google y otros proveedores tecnológicos pueden tratar información desde distintos países. Cuando existan transferencias internacionales de datos personales, deberán aplicarse las garantías previstas en la normativa. Puedes consultar la <a href="https://policies.google.com/technologies/cookies?hl=es" target="_blank" rel="noopener noreferrer">información de Google sobre cookies</a>, su <a href="https://policies.google.com/technologies/ads?hl=es" target="_blank" rel="noopener noreferrer">información sobre publicidad</a> y su <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">política de privacidad</a>.</p>

      <h2>6. Responsable y más información</h2>
      <p>El responsable de Asturias a la Mesa es Pablo Naves Pérez. Para consultas sobre privacidad puedes escribir a <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>. Consulta también la <Link href="/politica-de-privacidad/">política de privacidad</Link> y el <Link href="/aviso-legal/">aviso legal</Link>.</p>

      <p className="cookie-policy-updated">Última actualización: 24 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
