import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Turismo gastronómico en Asturias: guía para descubrir su cocina",
  description: "Descubre Asturias a través de su gastronomía: jornadas, ferias agroalimentarias, mercados, productos locales y planes para organizar una escapada con sabor.",
  alternates: { canonical: "/turismo-gastronomico-asturias/" },
  openGraph: { type: "article", url: "/turismo-gastronomico-asturias/", title: "Turismo gastronómico en Asturias: guía para descubrir su cocina", description: "Una guía para conocer la gastronomía asturiana a través de sus jornadas, ferias, mercados y productos locales." },
  twitter: { card: "summary", title: "Turismo gastronómico en Asturias", description: "Jornadas, ferias, mercados y productos locales para descubrir Asturias a través de su cocina." },
  robots: { index: true, follow: true }
};

const breadcrumbSchema = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://asturias-a-la-mesa.netlify.app/" },
    { "@type": "ListItem", position: 2, name: "Turismo gastronómico en Asturias", item: "https://asturias-a-la-mesa.netlify.app/turismo-gastronomico-asturias/" }
  ]
};

export default function TurismoGastronomicoPage() {
  return <article className="content-page tourism-page">
    <span className="eyebrow">DESCUBRIR ASTURIAS · GASTRONOMÍA Y TERRITORIO</span>
    <h1>Turismo gastronómico en Asturias: una forma de descubrir el territorio</h1>
    <p className="tourism-lead">La gastronomía permite acercarse a Asturias desde sus pueblos, sus mercados, sus productores y sus celebraciones. Una escapada puede empezar alrededor de una mesa, pero también continuar en una feria, una jornada gastronómica o un mercado donde conocer lo que se elabora en cada lugar.</p>
    <nav className="tourism-contents" aria-label="Contenido de la guía">
      <span>EN ESTA GUÍA</span>
      <a href="#cocina-territorio">Cocina y territorio</a><a href="#jornadas">Jornadas gastronómicas</a><a href="#ferias-mercados">Ferias y mercados</a><a href="#temporada">Gastronomía de temporada</a><a href="#organizar">Organizar una escapada</a>
    </nav>
    <section className="tourism-section" id="cocina-territorio">
      <span className="eyebrow">01 · COCINA Y TERRITORIO</span>
      <h2>Una gastronomía que se descubre viajando</h2>
      <p>En Asturias, la cocina está ligada a paisajes y formas de vida muy diferentes. La costa, los valles, las aldeas y las zonas de montaña ofrecen productos, recetas y costumbres que forman parte de la identidad de cada comarca. Recorrer el territorio permite entender esa diversidad mejor que cualquier lista de platos.</p>
      <p>Por eso, el turismo gastronómico no consiste únicamente en buscar dónde comer. También puede significar visitar una localidad durante sus fiestas, acercarse a un mercado, conocer un producto en su entorno o descubrir cómo una asociación vecinal mantiene viva una celebración alrededor de una receta.</p>
      <p>La mejor experiencia no tiene por qué ser la más grande ni la más conocida: a menudo está en las citas locales que reúnen a vecinos, cocineros, productores y visitantes alrededor de la mesa.</p>
    </section>
    <section className="tourism-section" id="jornadas">
      <span className="eyebrow">02 · JORNADAS GASTRONÓMICAS</span>
      <h2>Jornadas gastronómicas: una buena razón para visitar un concejo</h2>
      <p>Las jornadas gastronómicas son una de las maneras más directas de conocer la cocina de un lugar. Restaurantes, sidrerías y otros establecimientos preparan propuestas vinculadas a un producto, una receta o una tradición culinaria. Algunas se concentran en un fin de semana; otras se prolongan durante varios días o semanas.</p>
      <p>Además de probar un menú, estas celebraciones permiten descubrir localidades que quizá no estaban en el itinerario inicial. Antes de desplazarte, conviene revisar las fechas, los establecimientos participantes, las condiciones de reserva y la información publicada por la organización.</p>
      <p><Link href="/jornadas-gastronomicas/">Consulta las jornadas gastronómicas de Asturias</Link> que tenemos recogidas en la agenda, con sus fechas, localidades y enlaces a las fuentes de información.</p>
    </section>
    <section className="tourism-section" id="ferias-mercados">
      <span className="eyebrow">03 · PRODUCTORES Y MERCADOS</span>
      <h2>Ferias agroalimentarias y mercados para conocer el producto local</h2>
      <p>Las ferias y los mercados ofrecen otra perspectiva: acercan al visitante a quienes producen, elaboran y comercializan alimentos. En ellos pueden encontrarse productos del entorno, elaboraciones artesanas y actividades que ponen en valor la cultura agroalimentaria de cada municipio.</p>
      <p>No todos los mercados tienen el mismo enfoque. Algunos reúnen principalmente productores; otros combinan alimentación, artesanía y actividades culturales. Por eso es útil consultar el programa de cada edición y comprobar qué puestos, degustaciones o actividades están anunciados.</p>
      <p>En <Link href="/ferias-agroalimentarias/">la agenda de ferias agroalimentarias y mercados de Asturias</Link> reunimos estas citas en una sección propia, diferenciada de las jornadas centradas en menús y establecimientos hosteleros.</p>
    </section>
    <section className="tourism-section" id="temporada">
      <span className="eyebrow">04 · EL CALENDARIO DEL PRODUCTO</span>
      <h2>Seguir la temporada también es una forma de viajar</h2>
      <p>La gastronomía cambia a lo largo del año. Los productos disponibles, las costumbres de cada zona y las celebraciones vinculadas a la cocina hacen que una misma localidad pueda ofrecer experiencias distintas según el momento de la visita.</p>
      <p>Planificar una escapada teniendo en cuenta la temporada ayuda a encontrar jornadas, ferias y mercados relacionados con lo que se está celebrando o produciendo en ese periodo. Las fechas concretas varían cada año, así que es importante distinguir entre una tradición que se repite y una edición que ya ha sido anunciada.</p>
      <p>En Asturias a la Mesa damos prioridad a la información contrastada: cuando una fecha o un programa no está confirmado, no lo presentamos como una cita segura.</p>
    </section>
    <section className="tourism-section" id="organizar">
      <span className="eyebrow">05 · PREPARAR LA VISITA</span>
      <h2>Cómo organizar una escapada gastronómica por Asturias</h2>
      <ol className="tourism-steps">
        <li><strong>Elige una fecha.</strong><span>Empieza por el fin de semana o el periodo en el que quieres viajar y consulta qué eventos están anunciados.</span></li>
        <li><strong>Localiza la celebración.</strong><span>Comprueba el concejo, la localidad y el lugar exacto. En algunos casos, una feria puede desarrollarse en varias calles o espacios.</span></li>
        <li><strong>Revisa el programa.</strong><span>Confirma horarios, actividades, degustaciones, precios y posibles cambios en la fuente de la organización.</span></li>
        <li><strong>Contacta antes de desplazarte.</strong><span>Si se trata de una jornada con menú, consulta directamente con el establecimiento las reservas y la disponibilidad.</span></li>
        <li><strong>Deja espacio para descubrir.</strong><span>Completa la visita con el mercado local, el entorno y otros lugares del concejo, sin convertir el viaje en una carrera de eventos.</span></li>
      </ol>
      <p>Para encontrar propuestas por fechas, puedes empezar por el <Link href="/calendario/">calendario gastronómico de Asturias</Link>. También puedes volver a la <Link href="/">agenda de este fin de semana</Link> para consultar las citas más próximas.</p>
    </section>
    <section className="tourism-more" aria-labelledby="tourism-more-title">
      <div><span className="eyebrow">ASTURIAS A LA MESA</span><h2 id="tourism-more-title">Encuentra tu próxima cita gastronómica</h2><p>Una guía para inspirarte y una agenda para pasar a la práctica. Consulta los eventos publicados y comprueba siempre los detalles antes de organizar el viaje.</p></div>
      <div className="tourism-more-links">
        <Link href="/jornadas-gastronomicas/"><span>01</span><strong>Jornadas gastronómicas</strong><i>↗</i></Link>
        <Link href="/ferias-agroalimentarias/"><span>02</span><strong>Ferias y mercados</strong><i>↗</i></Link>
        <Link href="/calendario/"><span>03</span><strong>Calendario gastronómico</strong><i>↗</i></Link>
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
  </article>;
}
