import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Información sobre el responsable, los datos tratados y los derechos de las personas usuarias de Asturias a la Mesa.",
  alternates: { canonical: "/politica-de-privacidad/" },
  robots: { index: true, follow: true }
};

export default function PrivacidadPage() {
  return (
    <article className="content-page legal-page">
      <span className="eyebrow">INFORMACIÓN LEGAL</span>
      <h1>Política de privacidad</h1>
      <p className="cookie-policy-lead">En Asturias a la Mesa respetamos la privacidad de las personas que visitan la web. Esta política explica qué datos pueden tratarse, con qué finalidad y cómo puedes ejercer tus derechos.</p>

      <h2>1. Responsable del tratamiento</h2>
      <p><strong>Responsable:</strong> Pablo Naves Pérez, titular y responsable de Asturias a la Mesa.</p>
      <p><strong>Contacto:</strong> <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>.</p>

      <h2>2. Qué datos tratamos y de dónde proceden</h2>
      <p>Asturias a la Mesa es una agenda informativa. No dispone de cuentas de usuario, no ofrece un sistema de comentarios y no cuenta actualmente con formularios de registro o suscripción.</p>
      <ul>
        <li><strong>Comunicaciones por correo electrónico:</strong> si escribes voluntariamente al contacto indicado, trataremos la dirección de correo, el contenido del mensaje y los datos que decidas incluir.</li>
        <li><strong>Datos de navegación y analítica:</strong> únicamente si aceptas las cookies analíticas, Google Analytics 4 puede recoger identificadores en línea e información técnica y estadística sobre la navegación, como páginas consultadas, interacción, dispositivo, navegador y datos aproximados de ubicación.</li>
        <li><strong>Almacenamiento de preferencias:</strong> guardamos en el almacenamiento local de tu navegador la elección que realices sobre las cookies para poder respetarla en visitas posteriores. No se utiliza para identificarte ni para publicidad.</li>
      </ul>

      <h2>3. Finalidades y bases jurídicas</h2>
      <ul>
        <li><strong>Responder a los mensajes que nos envíes:</strong> atender tu consulta y mantener la comunicación. La base jurídica será la aplicación de medidas precontractuales cuando proceda o, en los demás casos, nuestro interés legítimo en responder a las comunicaciones recibidas.</li>
        <li><strong>Elaborar estadísticas de uso:</strong> mejorar los contenidos y el funcionamiento de la web mediante Google Analytics 4. La base jurídica es tu consentimiento, que puedes retirar en cualquier momento desde «Preferencias de cookies».</li>
        <li><strong>Recordar tu elección de cookies:</strong> conservar la configuración que hayas seleccionado para respetar tu decisión.</li>
      </ul>

      <h2>4. Google Analytics y destinatarios</h2>
      <p>La analítica se encuentra desactivada por defecto y Google Analytics 4 solo se carga cuando aceptas expresamente las cookies analíticas. Si las rechazas, no se activa esta herramienta.</p>
      <p>Cuando autorizas la analítica, determinados datos de navegación pueden ser tratados por Google para prestar el servicio. Google puede tratar datos desde distintos países y aplicar los mecanismos legales correspondientes a las transferencias internacionales. Puedes consultar la <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">política de privacidad de Google</a> y la <Link href="/politica-de-cookies/">política de cookies</Link> de este sitio.</p>
      <p>No vendemos datos personales ni los cedemos para que terceros realicen publicidad propia. Solo se comunicarán datos cuando sea necesario para prestar servicios técnicos, exista una obligación legal o hayas dado tu consentimiento.</p>

      <h2>5. Conservación de los datos</h2>
      <p>Los mensajes de correo se conservarán durante el tiempo necesario para atenderlos y, posteriormente, durante los plazos necesarios para atender posibles responsabilidades legales. Los datos estadísticos se conservarán conforme a los ajustes de conservación configurados en Google Analytics. La preferencia de cookies permanece en tu navegador hasta que la borres o cambies tu elección.</p>

      <h2>6. Tus derechos</h2>
      <p>Puedes solicitar el acceso a tus datos personales, su rectificación o supresión, la limitación u oposición al tratamiento y, cuando corresponda, la portabilidad. Cuando el tratamiento se base en tu consentimiento, puedes retirarlo en cualquier momento, sin que ello afecte a la licitud del tratamiento anterior.</p>
      <p>Para ejercer estos derechos, escribe a <a href="mailto:pablonape@gmail.com">pablonape@gmail.com</a>, indicando el derecho que deseas ejercer y aportando la información necesaria para tramitar la solicitud. Si consideras que tus derechos no han sido atendidos, puedes presentar una reclamación ante la <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos (AEPD)</a>.</p>

      <h2>7. Seguridad</h2>
      <p>Se aplican medidas técnicas y organizativas razonables para proteger la información frente a accesos no autorizados, pérdida o alteración. Ningún sistema conectado a Internet puede garantizar una seguridad absoluta.</p>

      <h2>8. Cambios en esta política</h2>
      <p>Esta política podrá actualizarse si cambian las funcionalidades de la web, los proveedores utilizados o la normativa aplicable. Si se incorporan nuevas finalidades o tecnologías que requieran consentimiento, se informará de ello y se solicitará cuando corresponda.</p>

      <p className="cookie-policy-updated">Última actualización: 9 de diciembre de 2026.</p>
      <p><Link href="/">Volver a Asturias a la Mesa</Link></p>
    </article>
  );
}
