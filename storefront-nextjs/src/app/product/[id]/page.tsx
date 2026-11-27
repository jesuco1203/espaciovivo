import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductOptions from "@/components/ProductOptions";
import ProductFaq, { productFaqSchema } from "@/components/ProductFaq";

const SITE_URL = "https://espaciovivo.vip";

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

async function getProduct(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, name, description, category, tag, image_url, storage_key, product_images(storage_key), variants(id, price, color, size, image_url, stock_quantity)",
    )
    .eq("id", id)
    .single();

  if (error || !data) return null;
  return data;
}

function lowestPrice(variants: { price: number }[] | null) {
  const prices = (variants ?? [])
    .map((v) => Number(v.price))
    .filter((p) => Number.isFinite(p) && p > 0);
  if (prices.length === 0) return null;
  return Math.min(...prices);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.id);
  if (!product) {
    return { title: "Producto no encontrado | Espacio Vivo" };
  }

  const category = product.category ? ` — ${product.category}` : "";
  const title = `${product.name}${category} | A medida en Lima | Espacio Vivo`;
  const description =
    product.description?.slice(0, 155) ??
    `${product.name} fabricado a medida en Lima por Espacio Vivo. Cotiza medidas y acabados por WhatsApp.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/product/${product.id}` },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${SITE_URL}/product/${product.id}`,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.id);

  if (!product) {
    console.error(`Error fetching product with id ${params.id}`);
    notFound();
  }

  const from = lowestPrice(product.variants);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description ?? undefined,
    category: product.category ?? undefined,
    sku: String(product.id),
    brand: { "@type": "Brand", name: "Espacio Vivo" },
    url: `${SITE_URL}/product/${product.id}`,
    ...(from
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "PEN",
            price: from,
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/product/${product.id}`,
            seller: { "@type": "Organization", name: "Espacio Vivo" },
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Catálogo",
        item: `${SITE_URL}/catalogo`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_URL}/product/${product.id}`,
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductOptions product={product} />
      <ProductFaq productName={product.name} category={product.category} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productFaqSchema(product.name, product.category)) }} />
    </div>
  );
}
