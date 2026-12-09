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
      <p className="cookie-policy-lead">En Asturias a la Mesa utilizamos un número limitado de tecnologías de almacenamiento. Las cookies no necesarias, destinadas a medir el uso de la web, solo se activan cuando prestas tu consentimiento.</p>
      <h2>¿Qué son las cookies?</h2>
      <p>Las cookies son pequeños archivos o identificadores que un sitio web puede almacenar en el navegador o dispositivo del visitante. Permiten, por ejemplo, recordar preferencias o medir cómo se utiliza una página.</p>
      <h2>¿Qué tecnologías utilizamos?</h2>
      <h3>Almacenamiento necesario</h3>
      <p>Guardamos tu elección en el almacenamiento local del navegador para recordar si has aceptado o rechazado la analítica. Este almacenamiento es necesario para respetar tu decisión y no se utiliza para elaborar perfiles publicitarios.</p>
      <h3>Cookies analíticas (opcionales)</h3>
      <p>Si las aceptas, utilizamos Google Analytics 4, un servicio de analítica web de Google, para obtener estadísticas sobre la utilización del sitio y mejorar sus contenidos. Si las rechazas, Google Analytics no se carga.</p>
      <h2>Cookies de Google Analytics</h2>
      <p>El proveedor es Google. Entre los identificadores que Google Analytics puede utilizar se encuentran <code>_ga</code> y <code>_ga_*</code>. Su presencia y duración pueden variar según la configuración del servicio y del navegador. La conservación de los datos de analítica depende también de los ajustes establecidos en la cuenta de Google Analytics.</p>
      <p>La activación de esta categoría puede implicar el tratamiento de datos técnicos y de navegación por Google, así como transferencias internacionales de datos conforme a las condiciones y garantías aplicables de dicho proveedor. Puedes consultar la <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">política de privacidad de Google</a>.</p>
      <h2>¿Cómo puedes cambiar tu elección?</h2>
      <p>Puedes aceptar, rechazar o configurar las cookies analíticas desde el aviso inicial. Después, puedes modificar o retirar tu consentimiento en cualquier momento mediante el acceso permanente «Preferencias de cookies», situado en la parte inferior de la web.</p>
      <p>La elección se guarda en el almacenamiento local de tu navegador para recordar tus preferencias. Si borras los datos del navegador o utilizas otro dispositivo o navegador, es posible que volvamos a mostrarte el aviso.</p>
      <h2>¿Quién es el responsable?</h2>
      <p>Este sitio web es Asturias a la Mesa. La presente política describe las tecnologías implementadas en la web en el momento de su publicación. El titular del sitio debe completar y mantener accesibles sus datos de identificación y contacto, así como la correspondiente política de privacidad.</p>
      <p className="cookie-policy-updated">Última actualización: 9 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
