import type { Metadata } from "next";
import GuideLayout, { guideMetadata, type GuideFaq } from "@/components/GuideLayout";

export const metadata: Metadata = guideMetadata({
  slug: "como-medir-espejo-a-medida",
  metaTitle: "Cómo medir para un espejo a medida (guía práctica)",
  metaDescription:
    "Guía para medir un espejo a medida: qué herramientas usar, cómo medir la pared en tres puntos, qué margen dejar para marco o LED y cómo enviar las medidas.",
});

const sections = [
  {
    heading: "Lo que necesitas antes de medir",
    paragraphs: [
      "Una cinta métrica de al menos 3 metros, lápiz y papel. Si el espejo va sobre un mueble o lavamanos, conviene tener a mano el alto del mueble y la posición de la toma de luz, porque el espejo tiene que encajar con ambos.",
      "Mide siempre en centímetros y anota el ancho primero, el alto después. Es el orden que usamos en la cotización y evita confusiones al fabricar.",
    ],
  },
  {
    heading: "Cómo medir la pared en tres puntos",
    paragraphs: [
      "El error más común es medir una sola vez, en el centro. Las paredes casi nunca son perfectas: un mismo muro puede variar uno o dos centímetros entre la parte alta y la baja.",
      "Mide el ancho arriba, al centro y abajo. Mide el alto a la izquierda, al centro y a la derecha. De cada grupo, quédate con el número menor. Ese es el espacio real donde el espejo entra sin pelearse con la pared.",
      "Si hay zócalo, guardas, tomacorrientes o un mueble, mide desde el obstáculo más cercano, no desde el piso ni desde el techo.",
    ],
  },
  {
    heading: "Qué margen dejar según el tipo de espejo",
    paragraphs: [
      "Con marco de metal: el marco suma entre 1 y 2 cm por lado según el perfil. Si querés que el espejo llegue justo al borde del espacio, hay que restar ese margen a la medida del vidrio.",
      "Sin marco: el espejo va pegado o con separadores. Necesita un borde de 5 a 10 mm de holgura para que no quede forzado contra la pared ni contra el mueble.",
      "Con luz LED: además del espesor del espejo, hay que dejar espacio para el difusor y para el cable de alimentación. Si no hay toma cerca, hay que prever una; el espejo LED no funciona con pilas.",
    ],
  },
  {
    heading: "A qué altura se instala",
    paragraphs: [
      "La referencia práctica es que el centro del espejo quede a la altura de los ojos de quien lo usa, alrededor de 1,55 a 1,65 m del piso. En un baño con lavamanos, el borde inferior suele quedar entre 15 y 25 cm por encima del mueble o del borde del lavadero.",
      "En un espejo de cuerpo entero la lógica cambia: se busca que refleje desde la cabeza hasta los pies, así que el borde inferior se acerca al piso y el alto manda más que el ancho.",
    ],
  },
  {
    heading: "Cómo enviarnos las medidas",
    paragraphs: [
      "Con una foto del espacio, dos o tres medidas anotadas y una idea del acabado alcanza para dar un precio referencial el mismo día. Si el espacio es complicado, coordinamos una visita para medir en obra antes de fabricar.",
      "Cuando las medidas están bien tomadas, la pieza llega y entra. Cuando se toman apuradas, se corrige en obra con perfiles, se rehace o se pierde el plazo. Medir dos veces es más barato que fabricar dos veces.",
    ],
  },
];

const faq: GuideFaq[] = [
  {
    q: "¿Mido en centímetros o en milímetros?",
    a: "En centímetros. Es la unidad que usamos en la cotización y la que aparece en las fichas. Si tenés milímetros, dividí entre 10 antes de enviar.",
  },
  {
    q: "¿Qué hago si la pared está inclinada?",
    a: "Medí en tres puntos y tomá el menor. Esa diferencia se absorbe con perfiles de ajuste o con separadores, no con un vidrio más chico.",
  },
  {
    q: "¿El espejo con LED necesita una toma de corriente?",
    a: "Sí. Necesita alimentación eléctrica cerca. Si no hay toma en la pared, conviene preverla antes de instalar; se puede dejar el cable oculto o usar una canaleta discreta.",
  },
  {
    q: "¿Puedo reutilizar el espejo si me mudo?",
    a: "Depende del sistema de fijación. Los espejos con perfiles y grapas se pueden retirar con cuidado; los pegados directamente a la pared normalmente no sobreviven al desmontaje.",
  },
];

const related = [
  { href: "/espejos-a-medida-lima", label: "Espejos a medida en Lima" },
  {
    href: "/guias/espejo-para-bano-pequeno",
    label: "Espejo para baño pequeño: 7 ideas con medidas",
  },
  { href: "/guias/espejo-con-luz-led", label: "Espejo con luz LED: qué mirar" },
  { href: "/cotizar", label: "Cotizar con tus medidas" },
];

export default function Page() {
  return (
    <GuideLayout
      slug="como-medir-espejo-a-medida"
      title="Cómo medir para un espejo a medida"
      answer="Mide el ancho y el alto en tres puntos de la pared y quédate con el menor de cada grupo. Suma el margen del marco (1–2 cm por lado) o del LED, y anota todo en centímetros antes de cotizar."
      updated="21 de diciembre de 2026"
      sections={sections}
      faq={faq}
      related={related}
    />
  );
}
