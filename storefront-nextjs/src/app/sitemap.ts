import { MetadataRoute } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createPublicClient(3600);
  const { data: products, error } = await supabase
    .from("products")
    .select("id");

  if (error) {
    console.error("Error fetching products for sitemap:", error);
  }

  const now = new Date();

  const staticPages = [
    { path: "", priority: 1 },
    { path: "/catalogo", priority: 0.9 },
    { path: "/cotizar", priority: 0.9 },
    { path: "/espejos-a-medida-lima", priority: 0.9 },
    { path: "/mamparas-de-bano-lima", priority: 0.9 },
    { path: "/estructuras-metalicas-lima", priority: 0.9 },
    { path: "/nosotros", priority: 0.6 },
    { path: "/preguntas-frecuentes", priority: 0.7 },
    { path: "/envios-y-cobertura", priority: 0.6 },
    { path: "/garantia", priority: 0.6 },
  ];

  const productUrls = (products ?? []).map((product: { id: number }) => ({
    url: `${SITE.url}/product/${product.id}`,
    lastModified: now,
    priority: 0.7,
  }));

  return [
    ...staticPages.map((page) => ({
      url: `${SITE.url}${page.path}`,
      lastModified: now,
      priority: page.priority,
    })),
    ...productUrls,
  ];
}
