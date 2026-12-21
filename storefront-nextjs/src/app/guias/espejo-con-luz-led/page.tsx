import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "espejo-con-luz-led",
  metaTitle: "Espejo con luz LED: qué mirar antes de comprar",
  metaDescription:
    "Temperatura de color, CRI, protección IP, difusor y transformador: los datos que definen si un espejo con LED sirve para un baño o solo se ve bonito.",
});

const sections = [
  {
    heading: "Temperatura de color: 3000 K o 4000 K",
    paragraphs: [
      "Los kelvin definen qué tan cálida o fría se ve la luz. A 3000 K la luz es cálida, parecida a una lámpara de sala; a 4000 K es neutra, más parecida a la luz de día.",
      "Para un baño donde uno se maquilla o se afeita, 4000 K muestra los colores con más fidelidad. Para un baño de descanso, 3000 K resulta más amable. Lo que conviene evitar es una luz muy azul (5000 K o más) en un espacio donde el rostro es el protagonista.",
    ],
  },
  {
    heading: "CRI: el dato que casi nadie pregunta",
    paragraphs: [
      "El índice de reproducción cromática mide qué tan fielmente la luz muestra los colores, en una escala de 0 a 100. Por debajo de 80, un rojo se ve marrón y el maquillaje queda distinto al salir del baño.",
      "Para un espejo de baño, buscar CRI 90 o más. Es el número que separa un espejo útil de una lámpara decorativa.",
    ],
  },
  {
    heading: "Protección IP: obligatoria en zona húmeda",
    paragraphs: [
      "Un espejo con LED en un baño está en zona húmeda, y eso exige una protección mínima IP44: resistente a salpicaduras. Un espejo sin protección, por lindo que sea, es un riesgo eléctrico.",
      "Si el espejo va dentro de la zona de la ducha, la exigencia sube y conviene consultarlo antes de instalar. No es un detalle estético: es seguridad.",
    ],
  },
  {
    heading: "Difusor y transformador",
    paragraphs: [
      "El difusor es la pieza que evita ver los puntos de LED. Sin difusor, el reflejo en el espejo muestra una fila de puntos brillantes en lugar de una línea continua de luz.",
      "El transformador es lo que convierte la corriente y suele ser lo primero que falla. Conviene que sea de calidad y accesible, porque cambiarlo no debería implicar desmontar el espejo completo.",
    ],
  },
  {
    heading: "Encendido: táctil, sensor o interruptor de pared",
    paragraphs: [
      "El interruptor táctil integrado es cómodo pero obliga a tocar el espejo con las manos mojadas; el sensor de proximidad evita el contacto. El interruptor de pared es el más simple y el que menos se rompe.",
      "Si el baño tiene dos usuarios con horarios distintos, un sensor puede encenderse solo al pasar. Vale la pena pensarlo antes de elegir.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿Cuántos lúmenes necesita un espejo de baño?",
    a: "Para iluminar el rostro de frente, entre 400 y 800 lúmenes suele alcanzar en un baño doméstico. Un baño grande o un espejo de cuerpo entero pide más.",
  },
  {
    q: "¿El espejo LED funciona con baterías?",
    a: "No. Necesita alimentación eléctrica. Hay que prever una toma cerca o dejar el cable canalizado antes de instalar.",
  },
  {
    q: "¿Se empaña el espejo con la ducha?",
    a: "Puede empañarse. Si el espejo está cerca de la ducha, conviene una zona con tratamiento antiempañante y buena ventilación; el LED no evita el vapor.",
  },
  {
    q: "¿Qué pasa si falla el LED?",
    a: "Depende de cómo esté construido. Con transformador accesible se reemplaza; con el LED sellado dentro del espejo, hay que reemplazar la pieza. Es una de las preguntas que conviene hacer antes de comprar.",
  },
];

const related = [
  { href: "/espejos-a-medida-lima", label: "Espejos a medida en Lima" },
  {
    href: "/guias/como-medir-espejo-a-medida",
    label: "Cómo medir para un espejo a medida",
  },
  {
    href: "/guias/espejo-para-bano-pequeno",
    label: "Espejo para baño pequeño: 7 ideas",
  },
  { href: "/cotizar", label: "Cotizar con tus medidas" },
];

export default function Page() {
  return (
    <GuideLayout
      slug="espejo-con-luz-led"
      title="Espejo con luz LED: qué mirar antes de comprar"
      answer="Busca 4000 K si el espejo es para maquillarse o afeitarse, CRI de 90 o más para que los colores sean fieles, protección IP44 por estar en zona húmeda y un transformador accesible. El espejo LED necesita toma de corriente: no funciona con pilas."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
