import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Información sobre los datos personales, analítica, publicidad y derechos de las personas usuarias de Asturias a la Mesa.",
  alternates: { canonical: "/politica-de-privacidad/" },
  robots: { index: true, follow: true }
};

export default function PrivacidadPage() {
  return (
    <article className="content-page legal-page">
      <span className="eyebrow">INFORMACIÓN LEGAL</span>
      <h1>Política de privacidad</h1>
      <p className="cookie-policy-lead">Esta política explica qué datos pueden tratarse al visitar Asturias a la Mesa, con qué finalidades, qué proveedores pueden intervenir y cómo ejercer tus derechos.</p>

      <h2>1. Responsable del tratamiento</h2>
      <p><strong>Responsable:</strong> Pablo Naves Pérez, titular de Asturias a la Mesa.</p>
      <p><strong>Domicilio:</strong> Calle Gozón, 1, 33012 Oviedo (Asturias), España.</p>
      <p><strong>Contacto:</strong> <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>.</p>

      <h2>2. Datos tratados y procedencia</h2>
      <p>Asturias a la Mesa es una agenda informativa. No dispone de cuentas de usuario, comentarios, registro ni suscripción.</p>
      <ul>
        <li><strong>Comunicaciones:</strong> si escribes voluntariamente al correo de contacto, trataremos tu dirección de correo, el contenido del mensaje y los datos que decidas incluir.</li>
        <li><strong>Datos técnicos y de navegación:</strong> los servidores y proveedores técnicos pueden tratar datos necesarios para entregar las páginas, mantener la seguridad y diagnosticar incidencias, como dirección IP, fecha y hora de acceso, navegador, dispositivo y registros técnicos.</li>
        <li><strong>Analítica:</strong> si aceptas las cookies analíticas, Google Analytics 4 puede recoger identificadores en línea e información estadística sobre la navegación, como páginas consultadas, interacciones, dispositivo, navegador y ubicación aproximada.</li>
        <li><strong>Publicidad:</strong> si se activa Google AdSense u otro servicio publicitario, el proveedor y sus socios podrán tratar datos del dispositivo, identificadores en línea, dirección IP, información del navegador y actividad relacionada con los anuncios para limitar su repetición, medir su rendimiento, prevenir el fraude y, cuando exista consentimiento válido, seleccionar o personalizar publicidad.</li>
        <li><strong>Preferencias de privacidad:</strong> se almacena en el navegador la elección realizada sobre cookies y tecnologías similares para poder respetarla en visitas posteriores.</li>
      </ul>

      <h2>3. Finalidades y bases jurídicas</h2>
      <ul>
        <li><strong>Atender mensajes:</strong> responder a consultas y comunicaciones. La base jurídica será la aplicación de medidas precontractuales cuando proceda o el interés legítimo en gestionar y contestar los mensajes recibidos.</li>
        <li><strong>Prestar y proteger la web:</strong> garantizar el funcionamiento, la seguridad y la prevención de usos abusivos. La base jurídica es el interés legítimo del responsable.</li>
        <li><strong>Analizar el uso de la web:</strong> elaborar estadísticas y mejorar contenidos mediante Google Analytics 4. La base jurídica es el consentimiento, cuando sea exigible, que puedes retirar en cualquier momento.</li>
        <li><strong>Mostrar y medir publicidad:</strong> gestionar anuncios, limitar su frecuencia, medir resultados, prevenir fraude y, si lo autorizas, personalizar anuncios. Las operaciones que requieran consentimiento se basarán en tu elección, que podrás modificar o retirar desde las preferencias de privacidad.</li>
        <li><strong>Recordar preferencias:</strong> conservar la configuración de privacidad para respetar tu decisión y cumplir las obligaciones aplicables.</li>
      </ul>

      <h2>4. Google Analytics y servicios publicitarios</h2>
      <p>La herramienta Google Analytics 4 se utiliza para obtener estadísticas de uso. Su activación debe respetar la elección realizada en el sistema de preferencias de cookies.</p>
      <p>Asturias a la Mesa puede utilizar Google AdSense para mostrar publicidad. Cuando este servicio esté activo, Google y los proveedores de tecnología publicitaria que intervengan podrán utilizar cookies, identificadores u otras tecnologías para prestar y medir los anuncios, detectar tráfico no válido, limitar la frecuencia y, cuando exista consentimiento, personalizar la publicidad. La publicidad no personalizada también puede implicar tratamientos técnicos necesarios para mostrar y medir anuncios.</p>
      <p>La lista de proveedores, finalidades y opciones de consentimiento que correspondan se mostrará en la plataforma de gestión del consentimiento utilizada por el sitio. No se activarán tecnologías publicitarias que requieran consentimiento antes de obtenerlo. Puedes consultar la <a href="https://policies.google.com/technologies/ads?hl=es" target="_blank" rel="noopener noreferrer">información de Google sobre publicidad</a>, su <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">política de privacidad</a> y la <Link href="/politica-de-cookies/">política de cookies</Link> de esta web.</p>

      <h2>5. Destinatarios y proveedores</h2>
      <p>Los datos podrán ser tratados por proveedores que prestan servicios de alojamiento, infraestructura, analítica, seguridad y publicidad, únicamente en la medida necesaria para sus respectivos servicios y conforme a los acuerdos y garantías aplicables. Entre ellos pueden encontrarse Google y los proveedores tecnológicos que se identifiquen en el sistema de consentimiento cuando se utilice publicidad programática.</p>
      <p>No vendemos datos personales. También podrán comunicarse datos cuando exista una obligación legal o sea necesario para formular, ejercer o defender reclamaciones.</p>

      <h2>6. Transferencias internacionales</h2>
      <p>Algunos proveedores tecnológicos pueden tratar datos desde países situados fuera del Espacio Económico Europeo. Cuando se produzcan transferencias internacionales, se realizarán conforme a los mecanismos previstos en la normativa de protección de datos, como decisiones de adecuación, cláusulas contractuales tipo u otras garantías legalmente válidas. Puedes consultar la información de privacidad de cada proveedor en sus propias políticas.</p>

      <h2>7. Conservación</h2>
      <p>Los mensajes se conservarán durante el tiempo necesario para atenderlos y, posteriormente, durante los plazos exigidos para atender posibles responsabilidades. Los datos técnicos se conservarán durante el periodo necesario para seguridad y diagnóstico. Los datos de analítica y publicidad se conservarán conforme a la configuración de los servicios y a las opciones disponibles en ellos. Las preferencias se conservarán durante el plazo indicado en la política de cookies o hasta que las borres o cambies.</p>

      <h2>8. Derechos de las personas usuarias</h2>
      <p>Puedes solicitar el acceso a tus datos, su rectificación o supresión, la limitación u oposición al tratamiento y, cuando corresponda, la portabilidad. Cuando el tratamiento se base en tu consentimiento, puedes retirarlo en cualquier momento sin que ello afecte a la licitud del tratamiento anterior.</p>
      <p>Para ejercer tus derechos, escribe a <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>, indicando el derecho que deseas ejercer y aportando la información necesaria para verificar tu solicitud. También puedes presentar una reclamación ante la <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos (AEPD)</a>.</p>

      <h2>9. Menores</h2>
      <p>Este sitio no está dirigido específicamente a menores ni solicita deliberadamente datos personales de menores. Si tienes conocimiento de que un menor nos ha enviado datos personales, puedes comunicarlo para que podamos valorar su supresión.</p>

      <h2>10. Seguridad y cambios</h2>
      <p>Se aplican medidas técnicas y organizativas razonables para proteger la información frente a accesos no autorizados, pérdida o alteración. Ningún sistema conectado a Internet puede garantizar una seguridad absoluta.</p>
      <p>Esta política podrá actualizarse si cambian las funcionalidades de la web, los proveedores, las tecnologías publicitarias o la normativa. La versión vigente estará disponible en esta página.</p>

      <p className="cookie-policy-updated">Última actualización: 24 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
