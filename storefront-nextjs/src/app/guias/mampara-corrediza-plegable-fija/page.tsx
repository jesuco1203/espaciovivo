import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "mampara-corrediza-plegable-fija",
  metaTitle: "Mampara corrediza, plegable o fija: cuál elegir",
  metaDescription:
    "Diferencias reales entre mampara corrediza, plegable y fija: espacio que ocupa, limpieza, herrajes y en qué baño conviene cada una.",
});

const sections = [
  {
    heading: "Corrediza: la más común, y por buenas razones",
    paragraphs: [
      "La mampara corrediza desliza un panel sobre otro. No necesita espacio libre hacia afuera, así que es la que mejor funciona cuando el baño es chico y la puerta queda cerca.",
      "Su punto débil son los rieles: acumulan sarro y hay que limpiarlos con cierta frecuencia. Un riel de buena calidad y un ajuste fino hacen que ruede suave durante años; un riel barato empieza a saltar en meses.",
    ],
  },
  {
    heading: "Plegable: cuando el baño es muy angosto",
    paragraphs: [
      "La plegable se abre como un acordeón y libera casi todo el vano, lo que ayuda cuando hay que entrar con una silla, un bebé o simplemente cuando el espacio es mínimo.",
      "Usa más bisagras y más puntos de sellado que una corrediza, por eso suele costar más y conviene revisar que los herrajes sean de acero inoxidable. Con el uso, las bisagras son lo primero que pide ajuste.",
    ],
  },
  {
    heading: "Fija: la más limpia y la más simple",
    paragraphs: [
      "Un panel fijo no se mueve: cubre una parte del vano y deja libre el paso. Es la opción con menos piezas móviles y, por lo tanto, la que menos mantenimiento pide.",
      "Funciona muy bien en duchas amplias donde el agua no salpica hacia la puerta, y en baños donde se quiere una línea visual limpia. Si el vano es el único acceso a la ducha, una fija sola no alcanza: se combina con una puerta o con un panel corredizo.",
    ],
  },
  {
    heading: "Cómo decidir en dos preguntas",
    paragraphs: [
      "Primera: ¿cuánto espacio libre hay frente a la mampara? Si hay menos de 60 cm, corrediza o plegable. Si hay espacio de sobra, la fija es la más simple.",
      "Segunda: ¿el baño lo usa alguien que necesita entrar con apoyo o con un bebé en brazos? Si la respuesta es sí, la plegable gana porque abre todo el vano.",
    ],
  },
  {
    heading: "Lo que no cambia entre las tres",
    paragraphs: [
      "En las tres el vidrio debe ser templado, las medidas se toman en obra y la instalación se cotiza aparte. En las tres conviene sellar con burlete para que el agua no se escape por el borde.",
      "Y en las tres el enemigo real es el sarro: una pasada de squeegee después de cada ducha alarga la vida del vidrio más que cualquier producto.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿Cuál es más barata: corrediza, plegable o fija?",
    a: "La fija usa menos herrajes y suele ser la más económica; la plegable es la que más piezas móviles lleva. La diferencia exacta depende de las medidas y del espesor del vidrio.",
  },
  {
    q: "¿La corrediza pierde agua?",
    a: "No si está bien medida y sellada. El agua se escapa cuando el traslape entre paneles es corto o cuando el burlete está vencido; ambas cosas se corrigen en la instalación.",
  },
  {
    q: "¿Puedo cambiar de fija a corrediza sin rehacer todo?",
    a: "En general sí, si el vano y los refuerzos lo permiten. Hay que revisar la pared: una corrediza carga distinto que una fija y a veces necesita puntos de anclaje adicionales.",
  },
  {
    q: "¿Qué espesor de vidrio necesita una plegable?",
    a: "8 mm es el mínimo habitual. En paneles grandes o con muchas bisagras conviene 10 mm, porque el conjunto se flexiona menos al abrir y cerrar.",
  },
];

const related = [
  { href: "/mamparas-de-bano-lima", label: "Mamparas de baño a medida en Lima" },
  {
    href: "/guias/cuanto-cuesta-mampara-vidrio-templado-lima",
    label: "¿Cuánto cuesta una mampara en Lima?",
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
      slug="mampara-corrediza-plegable-fija"
      title="Mampara corrediza, plegable o fija: cuál elegir"
      answer="Corrediza si hay poco espacio frente a la ducha; plegable si el vano es muy angosto o hay que entrar con apoyo; fija si el baño es amplio y se busca lo más simple de mantener. Las tres van en vidrio templado y con instalación aparte."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
