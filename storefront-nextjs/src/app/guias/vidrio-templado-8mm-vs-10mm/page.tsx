import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "vidrio-templado-8mm-vs-10mm",
  metaTitle: "Vidrio templado 8 mm vs 10 mm: qué cambia",
  metaDescription:
    "Diferencias entre vidrio templado de 8 mm y 10 mm para mamparas y espejos: rigidez, peso, herrajes, cuándo conviene cada uno y por qué el templado no se puede cortar después.",
});

const sections = [
  {
    heading: "Qué significa “templado”",
    paragraphs: [
      "El templado es un tratamiento térmico: el vidrio se calienta y se enfría rápido, lo que genera tensiones internas que lo hacen mucho más resistente al impacto que el vidrio recocido.",
      "La diferencia práctica más importante es cómo se rompe. El templado se fragmenta en trozos pequeños y romos; el recocido se quiebra en láminas grandes con filo. En un baño, eso cambia el riesgo real de un accidente.",
    ],
  },
  {
    heading: "8 mm: el estándar que alcanza para casi todo",
    paragraphs: [
      "Para una mampara de baño de medidas normales, 8 mm es suficiente. Es más liviano, exige menos refuerzo en el anclaje y los herrajes estándar lo manejan sin problema.",
      "Su límite aparece en paneles muy grandes: cuanto más ancho el vidrio, más se flexiona al abrir y cerrar, y esa flexión se siente en el herraje y en el sellado.",
    ],
  },
  {
    heading: "10 mm: más rígido, más pesado, más exigente",
    paragraphs: [
      "El 10 mm se justifica cuando el panel es ancho, cuando la mampara no lleva perfil vertical en el borde libre, o cuando se busca que el conjunto no vibre al moverse.",
      "El costo no está solo en el vidrio: pesa más, así que los herrajes, las bisagras y los puntos de anclaje tienen que ser más robustos. Poner 10 mm con herrajes de 8 mm es un error que se nota con el tiempo.",
    ],
  },
  {
    heading: "Lo que hay que decidir antes de templar",
    paragraphs: [
      "El vidrio templado se corta, se pule y se perfora ANTES del templado. Después ya no se puede modificar: si la medida está mal, se rehace la pieza completa.",
      "Por eso las medidas se toman con el vano terminado, se confirman por escrito y recién entonces se manda a fabricar. Un cambio de último minuto no es un ajuste, es una pieza nueva.",
    ],
  },
  {
    heading: "Cómo saber cuál te conviene",
    paragraphs: [
      "Si la mampara es de medidas habituales (hasta aproximadamente 1,20 m de ancho) y lleva perfiles, 8 mm es la elección sensata. Si el panel es grande, si va sin marco o si el baño es de uso intenso, conviene 10 mm.",
      "Con las medidas y una foto del vano se puede definir en la misma conversación. No hace falta adivinar: el tipo de apertura y el ancho del panel deciden casi todo.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿Se puede cortar un vidrio templado si queda grande?",
    a: "No. El templado se hace después del corte y del perforado; una vez templado, cualquier corte lo destruye. Si la medida está mal, se fabrica de nuevo.",
  },
  {
    q: "¿El vidrio de 10 mm es más seguro que el de 8 mm?",
    a: "Los dos son templados y ambos cumplen la función de seguridad. El 10 mm es más rígido y se flexiona menos, lo que ayuda en paneles grandes, pero no reemplaza un buen herraje ni una instalación correcta.",
  },
  {
    q: "¿Cuánto pesa una mampara de 10 mm?",
    a: "Aproximadamente 25 kg por metro cuadrado. Una puerta de 70 × 190 cm ronda los 33 kg, así que el anclaje y las bisagras tienen que estar calculados para ese peso.",
  },
  {
    q: "¿Sirve el 8 mm para una mampara sin marco?",
    a: "En paneles chicos puede funcionar con separadores adecuados, pero sin perfiles la rigidez importa más: en general se recomienda 10 mm cuando no hay marco vertical.",
  },
];

const related = [
  { href: "/mamparas-de-bano-lima", label: "Mamparas de baño a medida en Lima" },
  {
    href: "/guias/mampara-corrediza-plegable-fija",
    label: "Corrediza, plegable o fija: cuál conviene",
  },
  {
    href: "/guias/cuanto-cuesta-mampara-vidrio-templado-lima",
    label: "¿Cuánto cuesta una mampara en Lima?",
  },
  { href: "/cotizar", label: "Cotizar con tus medidas" },
];

export default function Page() {
  return (
    <GuideLayout
      slug="vidrio-templado-8mm-vs-10mm"
      title="Vidrio templado de 8 mm vs 10 mm"
      answer="El 8 mm alcanza para mamparas de medidas habituales con perfiles. El 10 mm conviene cuando el panel es grande, cuando la mampara va sin marco o cuando se busca menos flexión; exige herrajes y anclajes más robustos."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
