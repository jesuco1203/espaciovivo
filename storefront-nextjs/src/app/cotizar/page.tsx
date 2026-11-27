import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { SITE, DISTRICTS, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cotiza tu pieza a medida en Lima",
  description:
    "Cotiza espejos, mamparas y estructuras metálicas a medida en Lima. Envía tus medidas y fotos por WhatsApp y recibe precio y plazo de entrega en 3 a 7 días.",
  alternates: { canonical: "/cotizar" },
};

const PASOS = [
  {
    titulo: "Envía tus medidas",
    texto:
      "Ancho, alto y una foto del espacio. No necesitas medidas exactas: si tienes dudas, te guiamos.",
  },
  {
    titulo: "Definimos el acabado",
    texto:
      "Marco de metal, vidrio templado de 8 mm o 10 mm, color y tipo de instalación.",
  },
  {
    titulo: "Recibes precio y plazo",
    texto: `Precio referencial ajustado a medida, ${SITE.delivery} con instalación incluida y garantía de ${SITE.warranty}.`,
  },
];

export default function CotizarPage() {
  const faq = [
    {
      q: "¿Cuánto cuesta un espejo a medida?",
      a: "El precio depende del tamaño, el espesor del vidrio y el marco. Envíanos las medidas y te damos un precio referencial el mismo día por WhatsApp.",
    },
    {
      q: "¿Atienden en todo Lima?",
      a: "Sí. Atendemos Lima Metropolitana y enviamos a todo el Perú. Instalamos en Lima con costo adicional según las medidas.",
    },
    {
      q: "¿Cuánto tarda la entrega?",
      a: `Entre ${SITE.delivery} con instalación incluida, una vez aprobada la medida final.`,
    },
    {
      q: "¿Qué garantía tienen las piezas?",
      a: `Todas las piezas llevan garantía de ${SITE.warranty} por fabricación e instalación.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main className="min-h-screen bg-[#F6F3EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-[980px] px-6 py-16 md:py-24">
        <Link
          href="/"
          className="text-[13px] uppercase tracking-[0.14em] text-[#8a8378] hover:text-[#B08D57]"
        >
          Volver al inicio
        </Link>

        <header className="mt-8 max-w-[680px]">
          <p className="text-[12px] uppercase tracking-[0.16em] text-[#B08D57]">
            Cotizador
          </p>
          <h1 className="title-font mt-3 text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] text-[#1A1A1A]">
            Cotiza tu pieza <span className="text-[#8a8378]">a medida</span>
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#5f5951]">
            En tres pasos tienes tu precio referencial. Fabricamos espejos,
            mamparas y estructuras metálicas con las medidas exactas de tu
            espacio. {SITE.coverage}.
          </p>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PASOS.map((paso, i) => (
            <div
              key={paso.titulo}
              className="rounded-[4px] border border-[#e2ded6] bg-white p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1A1A1A] text-[13px] font-semibold text-[#E4D2AE]">
                {i + 1}
              </span>
              <h2 className="mt-4 text-[17px] font-semibold text-[#1A1A1A]">
                {paso.titulo}
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#6f695f]">
                {paso.texto}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-[4px] bg-[#1A1A1A] p-8 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="title-font text-[22px]">Empieza tu cotización</h2>
            <p className="mt-2 text-[14px] text-white/70">
              Respuesta el mismo día en horario de atención. {SITE.hours}.
            </p>
          </div>
          <a
            href={whatsappUrl(
              "Hola, quiero cotizar una pieza a medida. Te envío medidas y fotos:",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#B08D57] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:bg-[#c9a46c]"
          >
            Cotizar por WhatsApp <FiArrowRight size={15} />
          </a>
        </div>

        <section className="mt-14">
          <h2 className="title-font text-[24px] text-[#1A1A1A]">
            Distritos donde atendemos con prioridad
          </h2>
          <p className="mt-3 max-w-[640px] text-[14px] leading-relaxed text-[#6f695f]">
            Instalamos en toda Lima Metropolitana. Estos son los distritos donde
            más proyectos realizamos:
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {DISTRICTS.map((d) => (
              <li
                key={d.slug}
                className="rounded-full border border-[#d9d3c8] bg-white px-3.5 py-1.5 text-[12.5px] text-[#5f5951]"
              >
                {d.name}
              </li>
            ))}
            <li className="rounded-full border border-[#B08D57]/40 bg-[#f5eee1] px-3.5 py-1.5 text-[12.5px] text-[#8a6b32]">
              + todo Lima Metropolitana
            </li>
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="title-font text-[24px] text-[#1A1A1A]">
            Preguntas frecuentes
          </h2>
          <div className="mt-6 divide-y divide-[#e2ded6] border-y border-[#e2ded6]">
            {faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="cursor-pointer list-none text-[15.5px] font-medium text-[#1A1A1A] marker:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 max-w-[720px] text-[14.5px] leading-relaxed text-[#6f695f]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}