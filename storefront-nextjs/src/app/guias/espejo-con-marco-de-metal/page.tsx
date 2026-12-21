import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "espejo-con-marco-de-metal",
  metaTitle: "Espejo con marco de metal: cómo elegirlo bien",
  metaDescription:
    "Perfil, acabado y fijación: cómo elegir un espejo con marco de metal para que dure en un baño y no se vea desproporcionado en la pared.",
});

const sections = [
  {
    heading: "El perfil define el estilo y el peso",
    paragraphs: [
      "Un perfil delgado (1 a 2 cm) se ve moderno y deja más superficie de espejo. Un perfil ancho (3 a 5 cm) pesa visualmente más y funciona bien en ambientes amplios o con decoración clásica.",
      "El ancho del perfil también cambia la estructura: un marco fino necesita más precisión en la soldadura y en el esquinero. Es más delicado de fabricar y de transportar.",
    ],
  },
  {
    heading: "Acabados que aguantan un baño",
    paragraphs: [
      "En un baño hay humedad y vapor todos los días. Un acabado pintado sin tratamiento puede ampollarse; el acero inoxidable o el aluminio anodizado resisten mucho mejor.",
      "Si el acabado es negro mate o dorado, conviene preguntar qué tratamiento tiene: los buenos llevan una capa que evita que el agua deje marcas permanentes.",
    ],
  },
  {
    heading: "Cómo se fija a la pared",
    paragraphs: [
      "Hay dos familias: espejo apoyado en el marco (el marco sostiene el vidrio) y espejo pegado al marco con el conjunto anclado a la pared. La primera permite cambiar el vidrio si se rompe; la segunda queda más rígida y más cerca de la pared.",
      "En paredes de drywall o con humedad, la fijación importa más que el diseño. Un espejo grande mal anclado es un riesgo real, no un detalle.",
    ],
  },
  {
    heading: "Proporción: el error más común",
    paragraphs: [
      "Un espejo chico en una pared grande se ve perdido; uno demasiado grande sobre un mueble chico aplasta el ambiente. La referencia práctica es que el espejo sea igual o apenas más ancho que el mueble o lavamanos que tiene debajo.",
      "En un espejo sobre consola o recibidor, lo habitual es que el ancho ronde entre la mitad y dos tercios del mueble, y que el borde inferior quede a la altura de los ojos de quien está de pie.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿Qué metal conviene para un baño?",
    a: "Acero inoxidable o aluminio con tratamiento. Resisten la humedad mejor que un metal pintado sin protección, sobre todo cerca de la ducha.",
  },
  {
    q: "¿Se puede cambiar solo el vidrio si se rompe?",
    a: "Sí, si el espejo está apoyado en el marco en lugar de pegado. Es una razón práctica para preferir ese sistema en piezas grandes.",
  },
  {
    q: "¿Marco fino o ancho?",
    a: "Fino en ambientes chicos o de estilo moderno; ancho en espacios amplios o cuando el espejo tiene que leerse como mueble. En baños chicos, el marco ancho achica.",
  },
  {
    q: "¿Cuánto demora un espejo con marco a medida?",
    a: "Entre 3 y 7 días hábiles desde la confirmación de medidas y el adelanto, incluyendo fabricación e instalación en Lima.",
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
      slug="espejo-con-marco-de-metal"
      title="Espejo con marco de metal: cómo elegirlo bien"
      answer="Elegí acero inoxidable o aluminio con tratamiento para un baño, un perfil delgado si el ambiente es chico y una fijación calculada para el peso real. El espejo debe ser igual o apenas más ancho que el mueble que tiene debajo."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
