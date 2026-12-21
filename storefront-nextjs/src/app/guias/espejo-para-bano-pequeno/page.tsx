import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "espejo-para-bano-pequeno",
  metaTitle: "Espejo para baño pequeño: 7 ideas con medidas",
  metaDescription:
    "Siete formas de resolver el espejo de un baño pequeño con medidas concretas: vertical, redondo, con repisa, con luz, de cuerpo entero en puerta y más.",
});

const sections = [
  {
    heading: "1. Vertical en lugar de horizontal",
    paragraphs: [
      "En un baño angosto, ganar altura es más fácil que ganar ancho. Un espejo vertical de 40 × 80 cm o 45 × 90 cm ocupa poco frente a la pared y hace que el ambiente se lea más alto.",
      "Es la solución más eficiente cuando hay poco espacio entre el lavamanos y la ducha, o cuando el mueble es de pared a pared.",
    ],
  },
  {
    heading: "2. Redondo de 60 cm sobre lavamanos",
    paragraphs: [
      "Un círculo de 60 cm de diámetro es el tamaño que mejor funciona sobre un lavamanos de 60 a 80 cm de ancho: cubre el rostro sin invadir los bordes del mueble.",
      "Si el lavamanos es de 50 cm, bajá a 50–55 cm de diámetro. Un espejo más grande que el mueble se ve desproporcionado y complica la instalación de la grifería.",
    ],
  },
  {
    heading: "3. Con repisa integrada",
    paragraphs: [
      "Un espejo con repisa de metal resuelve dos problemas de un baño chico: no suma un mueble al piso y da un lugar para el cepillo, el jabón o el perfume.",
      "La repisa conviene de 10 a 12 cm de profundidad, no más: si sobresale demasiado, estorba al inclinarse sobre el lavamanos.",
    ],
  },
  {
    heading: "4. Con luz perimetral en vez de apliques",
    paragraphs: [
      "Un espejo con LED perimetral reemplaza a los apliques y libera la pared. Además ilumina el rostro de frente, que es lo que hace falta para afeitarse o maquillarse.",
      "Ojo con dos datos: la temperatura de color (3000 K es cálido, 4000 K es neutro) y el índice de reproducción cromática (CRI). Por debajo de 90, los colores se ven lavados.",
    ],
  },
  {
    heading: "5. De cuerpo entero en la puerta",
    paragraphs: [
      "Si el baño es muy chico, el espejo grande no tiene por qué estar adentro: un espejo de cuerpo entero en la puerta del dormitorio o del clóset cumple la función sin ocupar pared del baño.",
      "Para eso conviene un espejo liviano, con perfil delgado y fijación reforzada, porque una puerta recibe golpes que una pared no recibe.",
    ],
  },
  {
    heading: "6. Marco fino para no comer espacio",
    paragraphs: [
      "En ambientes chicos, un marco delgado (1 a 2 cm) deja más superficie de espejo en la misma pared. Un marco ancho y oscuro achica visualmente el ambiente.",
      "Si el baño ya es oscuro, un perfil claro o un espejo sin marco refleja más luz y ayuda a que el espacio no se sienta encerrado.",
    ],
  },
  {
    heading: "7. Dos espejos en vez de uno grande",
    paragraphs: [
      "Cuando hay dos lavamanos en poco ancho, dos espejos individuales de 50 × 70 cm suelen verse mejor que un solo espejo de 1,20 m, y permiten ajustar cada uno a su usuario.",
      "También resuelve el caso de paredes con columnas o ductos: cada espejo se adapta al tramo libre en lugar de forzar una pieza que salte el obstáculo.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿Qué tamaño de espejo para un baño de 2 m²?",
    a: "Con un lavamanos de 60 cm, un espejo de 50 a 60 cm de ancho por 70 a 80 cm de alto funciona bien. Si el espacio es muy justo, conviene un vertical de 40 × 80 cm.",
  },
  {
    q: "¿Es mejor un espejo con marco o sin marco en un baño chico?",
    a: "Sin marco o con marco fino: deja más superficie reflejada en la misma pared y el ambiente se ve más amplio. El marco ancho conviene cuando se busca un acento decorativo y hay espacio.",
  },
  {
    q: "¿El espejo LED hace que el baño se vea más grande?",
    a: "La luz ayuda, pero lo que realmente amplía es la superficie de espejo. Un LED perimetral suma claridad; el tamaño del espejo es lo que cambia la percepción del espacio.",
  },
  {
    q: "¿Se puede poner un espejo frente a la ducha?",
    a: "Sí, siempre que no reciba agua directa. Con el vapor conviene un espejo con tratamiento antiempañante o dejar ventilación; el vapor no daña el espejo, pero lo empaña.",
  },
];

const related = [
  { href: "/espejos-a-medida-lima", label: "Espejos a medida en Lima" },
  {
    href: "/guias/como-medir-espejo-a-medida",
    label: "Cómo medir para un espejo a medida",
  },
  { href: "/guias/espejo-con-luz-led", label: "Espejo con luz LED: qué mirar" },
  { href: "/cotizar", label: "Cotizar con tus medidas" },
];

export default function Page() {
  return (
    <GuideLayout
      slug="espejo-para-bano-pequeno"
      title="Espejo para baño pequeño: 7 ideas con medidas"
      answer="En un baño pequeño conviene un espejo vertical de 40 × 80 cm o un redondo de 60 cm sobre el lavamanos, con marco fino o sin marco. Si no hay pared libre, un espejo de cuerpo entero en la puerta resuelve el problema."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
