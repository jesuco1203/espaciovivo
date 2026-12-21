import { createPublicClient } from "@/lib/supabase/public";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductOptions from "@/components/ProductOptions";
import ProductFaq, { productFaqSchema } from "@/components/ProductFaq";
import { getPublicFromStorageKey, PLACEHOLDER } from "@/lib/images";
import { SITE } from "@/lib/site";
import { lowestPrice } from "@/lib/price";

const SITE_URL = "https://espaciovivo.vip";

// Ficha cacheable: el contenido no depende de la sesión del visitante.
export const revalidate = 300;

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

/**
 * Rutas que se generan en build. Sin esto, Next trata el segmento dinámico
 * como render por request: la ficha queda en `no-store` aunque declare
 * `revalidate`. Las piezas nuevas se renderizan igual bajo demanda.
 */
export async function generateStaticParams() {
  const supabase = createPublicClient();
  const { data } = await supabase.from("products").select("id");
  return (data ?? []).map((product) => ({ id: String(product.id) }));
}

async function getProduct(id: string) {
  const supabase = createPublicClient();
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



function absoluteImage(product: {
  image_url: string | null;
  storage_key: string | null;
  product_images?: { storage_key: string | null; image_url?: string | null }[];
}) {
  const gallery = (product.product_images ?? [])
    .map(
      (img) =>
        getPublicFromStorageKey(img.storage_key) ?? img.image_url ?? null,
    )
    .find((src) => src && !src.includes(PLACEHOLDER));

  const src =
    getPublicFromStorageKey(product.storage_key) ??
    product.image_url ??
    gallery ??
    null;

  if (!src || src.includes(PLACEHOLDER)) return null;
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.id);
  if (!product) {
    return { title: "Producto no encontrado | Espacio Vivo" };
  }

  /**
   * El título lleva el precio "desde" porque es lo que decide el clic en la
   * página 2: sin cifra, la ficha compite con tiendas que sí la muestran.
   */
  const from = lowestPrice(product.variants);

  // Nombres largos rompen el título en los resultados: se acortan con elipsis.
  const cleanName = product.name.trim().replace(/\s+/g, " ");
  const shortName =
    cleanName.length > 40 ? `${cleanName.slice(0, 38).trimEnd()}…` : cleanName;

  const title =
    from !== null
      ? `${shortName} a medida desde S/ ${from.toFixed(0)}`
      : `${shortName} a medida | Espacio Vivo`;

  const price = from !== null ? ` Desde S/ ${from.toFixed(0)}.` : "";
  const description =
    `${shortName} a medida en Lima.${price}` +
    " Entrega en 3 a 7 días con garantía de 1 año. Cotiza por WhatsApp.";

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
  const image = absoluteImage(product);
  const isQuoteOnly = from === null;
  const url = `${SITE_URL}/product/${product.id}`;

  /**
   * Si la pieza no tiene precio, no es un Product con Offer: es un servicio
   * de fabricación a medida que se cotiza. Un Product sin offers/review/
   * aggregateRating es inválido para Google y genera errores críticos cada
   * semana. En ese caso se emite Service, que describe correctamente la
   * cotización.
   */
  const productJsonLd = isQuoteOnly
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: product.name,
        description: product.description ?? undefined,
        category: product.category ?? undefined,
        serviceType: product.category ?? "Pieza a medida",
        url,
        ...(image ? { image: [image] } : {}),
        provider: {
          "@type": "Organization",
          name: "Espacio Vivo",
          url: SITE_URL,
        },
        areaServed: [
          { "@type": "City", name: "Lima" },
          { "@type": "Country", name: "Perú" },
        ],
      }
    : {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description ?? undefined,
        category: product.category ?? undefined,
        sku: String(product.id),
        brand: { "@type": "Brand", name: "Espacio Vivo" },
        url,
        ...(image ? { image: [image] } : {}),
        offers: {
          "@type": "Offer",
          priceCurrency: "PEN",
          /** El precio del catálogo es el mínimo: cada pieza se cotiza. */
          price: from,
          availability: "https://schema.org/InStock",
          url,
          priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
          seller: { "@type": "Organization", name: "Espacio Vivo" },
          /** Envío y entrega: la instalación va incluida en Lima y el costo
              se informa en la cotización, tal como el resto del sitio. */
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "PE",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 2,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 2,
                maxValue: 5,
                unitCode: "DAY",
              },
            },
          },
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "PE",
            returnPolicyCategory:
              "https://schema.org/MerchantReturnNotPermitted",
            merchantReturnDays: 0,
            description: `Piezas fabricadas a medida. La garantía de ${SITE.warranty} cubre fabricación e instalación.`,
          },
        },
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
        item: url,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productFaqSchema(product.name, product.category)),
        }}
      />
    </div>
  );
}