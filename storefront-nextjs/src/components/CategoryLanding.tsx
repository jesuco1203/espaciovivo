import Image from "next/image";
import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";
import { COVERAGE_NOTE, DISTRICTS, SITE, whatsappUrl } from "@/lib/site";
import ProductCard from "@/components/ProductCard";

export const revalidate = 3600;

type Feature = { titulo: string; texto: string };
export type CategoryLandingProps = {
  title: string;
  lead: string;
  cantable: string;
  features: Feature[];
  faq: { q: string; a: string }[];
  whatsappMessage: string;
  categoryFilter?: string;
  heroImage: string;
};

const siteUrl = SITE.url;

export default async function CategoryLanding({
  title, lead, cantable, features, faq, whatsappMessage, categoryFilter, heroImage,
}: CategoryLandingProps) {
  let products: any[] = [];
  if (categoryFilter) {
    const supabase = createPublicClient();
    const result = await supabase.from("products").select("id,name,category,tag,image_url,storage_key,product_images(storage_key,image_url),variants(id,price,color,size,image_url,storage_key)").eq("category", categoryFilter).limit(12);
    products = result.data ?? [];
  }
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
    { "@type": "ListItem", position: 2, name: title, item: `${siteUrl}${typeof window === "undefined" ? "" : window.location.pathname}` },
  ] };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) };
  return <main className="min-h-screen bg-[#F6F3EE] text-[#1A1A1A]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <div className="mx-auto max-w-[1200px] px-6 py-12 md:py-20">
      <nav className="mb-8 text-sm text-[#756e64]"><Link href="/" className="hover:text-[#B08D57]">Inicio</Link><span className="mx-2">/</span><span>{title}</span></nav>
      <div className="grid items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
        <header><p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-[#B08D57]">Espacio Vivo · a medida</p><h1 className="title-font text-4xl leading-tight md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5f5951]">{lead}</p><p className="mt-5 border-l-2 border-[#B08D57] pl-4 text-base leading-relaxed text-[#403b35]">{cantable}</p></header>
        <Image src={heroImage} alt={`${title} — inspiración de interiores`} width={900} height={700} className="h-[320px] w-full rounded-sm object-cover md:h-[420px]" priority />
      </div>
      {products.length > 0 && <section className="mt-20"><h2 className="title-font mb-7 text-3xl">Piezas disponibles para cotizar</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>}
      <section className="mt-20 grid gap-5 md:grid-cols-3">{features.map((feature) => <article key={feature.titulo} className="border-t border-[#d8d0c4] pt-5"><h2 className="title-font text-xl">{feature.titulo}</h2><p className="mt-3 leading-relaxed text-[#625c53]">{feature.texto}</p></article>)}</section>
      <section className="mt-20 border-y border-[#d8d0c4] py-10"><h2 className="title-font text-3xl">Atención en Lima Metropolitana</h2><p className="mt-3 text-[#625c53]">{COVERAGE_NOTE} Priorizamos consultas en:</p><ul className="mt-5 flex flex-wrap gap-2">{DISTRICTS.map((district) => <li key={district.slug} className="rounded-full border border-[#d8d0c4] px-4 py-2 text-sm">{district.name}</li>)}</ul></section>
      <section className="mt-20"><h2 className="title-font mb-7 text-3xl">Preguntas frecuentes</h2><div className="divide-y divide-[#d8d0c4]">{faq.map((item) => <details key={item.q} className="py-5"><summary className="cursor-pointer font-medium">{item.q}</summary><p className="mt-3 max-w-3xl leading-relaxed text-[#625c53]">{item.a}</p></details>)}</div></section>
      <section className="mt-16 rounded-sm bg-[#1A1A1A] px-7 py-10 text-center text-white md:px-12"><h2 className="title-font text-3xl">¿Tienes una medida o idea?</h2><p className="mx-auto mt-3 max-w-xl text-[#ddd5ca]">Cuéntanos qué necesitas y te orientamos con materiales, medidas y acabados.</p><a href={whatsappUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full bg-[#B08D57] px-7 py-3 font-semibold text-[#1A1A1A]">Cotizar por WhatsApp</a></section>
    </div>
  </main>;
}
