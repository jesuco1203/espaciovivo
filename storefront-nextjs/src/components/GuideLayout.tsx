import Link from "next/link";
import type { Metadata } from "next";
import { SITE, whatsappUrl } from "@/lib/site";

/**
 * Plantilla de las guías.
 *
 * Cada guía responde una pregunta concreta que la gente busca antes de
 * comprar (cuánto cuesta, cómo medir, qué material). Llevan `Article` y
 * `FAQPage` en JSON-LD porque son el formato que los buscadores y los
 * motores generativos citan con más frecuencia.
 */

export type GuideFaq = { q: string; a: string };

export type GuideProps = {
  slug: string;
  /** Título visible (H1). El del <title> va aparte. */
  title: string;
  /** Respuesta corta, en una o dos frases: es lo que se cita. */
  answer: string;
  updated: string;
  /** Bloques con H2. */
  sections: { heading: string; paragraphs: string[] }[];
  faq: GuideFaq[];
  /** Enlaces internos al final, para no dejar la guía como callejón sin salida. */
  related: { href: string; label: string }[];
};

const SITE_URL = SITE.url;

export function guideMetadata(props: {
  slug: string;
  metaTitle: string;
  metaDescription: string;
}): Metadata {
  const url = `/guias/${props.slug}`;
  return {
    title: props.metaTitle,
    description: props.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: props.metaTitle,
      description: props.metaDescription,
      type: "article",
      url: `${SITE_URL}${url}`,
    },
  };
}

export default function GuideLayout({
  slug,
  title,
  answer,
  updated,
  sections,
  faq,
  related,
}: GuideProps) {
  const url = `${SITE_URL}/guias/${slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description: answer,
      dateModified: updated,
      inLanguage: "es-PE",
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE.name, url: SITE.url },
      publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guías",
          item: `${SITE_URL}/guias`,
        },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  ];

  return (
    <main className="bg-[#F6F3EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="container mx-auto max-w-3xl px-4 py-14">
        <nav aria-label="Ruta" className="text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:underline">
            Inicio
          </Link>
          {" / "}
          <Link href="/guias" className="hover:underline">
            Guías
          </Link>
        </nav>

        <h1 className="title-font text-3xl md:text-4xl font-bold mb-4">
          {title}
        </h1>

        {/* Respuesta directa: es lo que se cita en un resumen generativo. */}
        <p className="text-lg text-gray-800 leading-relaxed border-l-4 border-[#B08D57] pl-4 mb-8">
          {answer}
        </p>

        {sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="title-font text-xl md:text-2xl font-semibold mb-3">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-gray-700 leading-relaxed mb-3">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="title-font text-xl md:text-2xl font-semibold mb-3">
            Preguntas frecuentes
          </h2>
          <div className="divide-y divide-gray-200 border-t border-gray-200">
            {faq.map((item) => (
              <details key={item.q} className="py-4">
                <summary className="cursor-pointer font-medium text-[#1A1A1A]">
                  {item.q}
                </summary>
                <p className="mt-2 text-gray-700 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-10 rounded-xl bg-white border border-gray-200 p-6">
          <h2 className="title-font text-xl font-semibold mb-2">
            Cotiza con tus medidas
          </h2>
          <p className="text-gray-700 mb-4">
            Envíanos el ancho, el alto y una foto del espacio. Te respondemos con
            precio, acabado y fecha de instalación. Plazo de {SITE.delivery} y
            garantía de {SITE.warranty}.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl(
                `Hola, leí la guía "${title}" y quiero cotizar con mis medidas.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-track="guia-whatsapp"
              className="bg-[#B08D57] hover:bg-[#96763f] text-gray-900 font-semibold py-3 px-6 rounded-full transition"
            >
              Cotizar por WhatsApp
            </a>
            <Link
              href="/cotizar"
              data-track="guia-cotizador"
              className="border border-[#1A1A1A] text-[#1A1A1A] font-semibold py-3 px-6 rounded-full hover:bg-[#F6F3EE] transition"
            >
              Usar el cotizador
            </Link>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="title-font text-lg font-semibold mb-3">Sigue leyendo</h2>
          <ul className="space-y-2 text-[#1A1A1A]">
            {related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline hover:no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-8 text-xs text-gray-500">
          Actualizado el {updated}. Precios referenciales en soles peruanos;
          el precio final depende de las medidas y el acabado.
        </p>
      </article>
    </main>
  );
}
