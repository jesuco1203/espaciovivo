type ProductFaqProps = { productName: string; category?: string | null };
function items(name: string, category?: string | null) { return [
  { q: `¿${name} se fabrica a medida?`, a: "Sí. Coordinamos medidas y acabado antes de fabricar la pieza." },
  { q: `¿Qué material tiene ${name}?`, a: category?.toLowerCase().includes("mamp") ? "Vidrio templado según medidas y configuración." : category?.toLowerCase().includes("metal") ? "Acero o metal y, cuando corresponde, espejo." : "Vidrio y espejo según el diseño." },
  { q: "¿Cuánto demora la entrega?", a: "El plazo estimado es de 3 a 7 días. En Lima coordinamos la instalación." },
  { q: "¿Tiene garantía e instalación?", a: "Ofrecemos garantía de 1 año para fabricación e instalación. El costo de instalación depende de las medidas." },
]; }
export function productFaqSchema(name: string, category?: string | null) { return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items(name, category).map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) }; }
export default function ProductFaq({ productName, category }: ProductFaqProps) { return <section className="mt-12 border-t border-[#d8d0c4] pt-8"><h2 className="title-font text-2xl">Preguntas frecuentes sobre {productName}</h2>{items(productName, category).map((x) => <details key={x.q} className="border-b border-[#d8d0c4] py-4"><summary className="cursor-pointer font-medium">{x.q}</summary><p className="mt-2 text-[#625c53]">{x.a}</p></details>)}</section>; }
