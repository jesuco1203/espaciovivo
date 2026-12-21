import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "cuanto-cuesta-mampara-vidrio-templado-lima",
  metaTitle: "¿Cuánto cuesta una mampara de vidrio en Lima? (2027)",
  metaDescription:
    "Precio de una mampara de baño a medida en Lima: desde S/ 400, qué incluye, cómo se calcula según medidas y por qué el vidrio templado cambia el costo.",
});

const sections = [
  {
    heading: "Qué determina el precio de una mampara",
    paragraphs: [
      "Una mampara de baño a medida en Lima parte de S/ 400. No hay un precio único porque no hay una medida única: el costo se calcula sobre la superficie de vidrio, el tipo de apertura y los herrajes que necesita cada vano.",
      "Los cuatro factores que mueven la aguja son el ancho y el alto del vano, el espesor del vidrio (8 o 10 mm), el sistema de apertura (fija, corrediza o plegable) y el acabado de los perfiles. Una mampara fija usa menos herrajes que una corrediza; una plegable usa más que ambas.",
    ],
  },
  {
    heading: "Qué incluye normalmente la cotización",
    paragraphs: [
      "Una cotización completa detalla: vidrio templado del espesor indicado, perfiles y herrajes, burletes de sellado, y el servicio de instalación con su costo aparte. Pedí siempre que el desglose diga qué está incluido y qué no.",
      "La instalación no suele venir incluida en el precio del vidrio: es un servicio adicional que depende de la medida, del acceso al baño y de si hay que retirar una mampara anterior. En nuestro caso se cotiza junto con la pieza y se coordina antes de fabricar.",
    ],
  },
  {
    heading: "Por qué el vidrio templado no es un extra",
    paragraphs: [
      "El templado es un tratamiento térmico que deja el vidrio varias veces más resistente que el recocido y, si se rompe, lo hace en fragmentos pequeños en lugar de láminas con filo. En un baño, donde hay agua, jabón y golpes con el codo, eso no es un lujo: es la diferencia entre un susto y una visita a emergencias.",
      "Una consecuencia práctica: el vidrio templado se corta y se perfora ANTES del templado. Después ya no se puede ajustar. Por eso las medidas se toman en obra, con el vano terminado, y se confirman antes de mandar a fabricar.",
    ],
  },
  {
    heading: "Cómo se mide para que el precio sea el final",
    paragraphs: [
      "Se mide el ancho en tres puntos (arriba, centro y abajo) y se toma el menor. Lo mismo con el alto. Una pared que parece recta puede tener uno o dos centímetros de diferencia, y ese centímetro decide si la mampara entra o hay que rehacerla.",
      "También hay que definir el sentido de apertura, hacia dónde queda la ducha, dónde están los puntos de agua y si el piso tiene desnivel. Todo eso se resuelve en la visita o con fotos y un croquis claro por WhatsApp.",
    ],
  },
  {
    heading: "Cuánto demora y qué garantía tiene",
    paragraphs: [
      "El plazo de fabricación e instalación es de 3 a 7 días hábiles desde que se confirman las medidas y el adelanto. La garantía es de 1 año y cubre defectos de fabricación e instalación, no golpes ni mal uso.",
      "Para empezar solo hace falta una foto del baño, el ancho y el alto aproximados, y saber si la ducha es sobre piso o sobre bañera. Con eso se da un precio referencial en el mismo día.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿La instalación está incluida en el precio?",
    a: "No. El precio de la mampara cubre vidrio, perfiles y herrajes. La instalación es un servicio aparte que se cotiza según la medida y el acceso al baño, y se coordina antes de fabricar.",
  },
  {
    q: "¿Cuánto demora una mampara a medida en Lima?",
    a: "Entre 3 y 7 días hábiles desde la confirmación de medidas y el adelanto del 50 %. El plazo incluye fabricación e instalación.",
  },
  {
    q: "¿Conviene vidrio de 8 mm o de 10 mm?",
    a: "El de 8 mm alcanza para la mayoría de mamparas de baño. El de 10 mm se recomienda cuando el panel es grande, cuando la mampara no lleva marco vertical o cuando se busca menos vibración al abrir y cerrar.",
  },
  {
    q: "¿Se puede instalar sobre una bañera?",
    a: "Sí. Las mamparas sobre bañera se fabrican con la altura y el quiebre necesarios para que el agua no salga. Hay que indicar el alto desde el borde de la bañera hasta el techo o hasta donde termina la mampara.",
  },
  {
    q: "¿Qué pasa si la pared no está a plomo?",
    a: "Se corrige con perfiles de ajuste y sellado. Por eso se mide en tres puntos y se toma la medida menor: la holgura se absorbe con perfil, no con vidrio más chico.",
  },
];

const related = [
  {
    href: "/mamparas-de-bano-lima",
    label: "Mamparas de baño a medida en Lima",
  },
  {
    href: "/guias/mampara-corrediza-plegable-fija",
    label: "Corrediza, plegable o fija: cuál conviene",
  },
  {
    href: "/guias/vidrio-templado-8mm-vs-10mm",
    label: "Vidrio templado de 8 mm vs 10 mm",
  },
  { href: "/cotizar", label: "Cotizar con tus medidas" },
];

export default function Page() {
  return (
    <GuideLayout
      slug="cuanto-cuesta-mampara-vidrio-templado-lima"
      title="¿Cuánto cuesta una mampara de vidrio templado en Lima?"
      answer="Una mampara de baño a medida en Lima parte de S/ 400. El precio final depende del ancho y alto del vano, del espesor del vidrio (8 o 10 mm), del sistema de apertura y de los herrajes. La instalación se cotiza aparte."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
