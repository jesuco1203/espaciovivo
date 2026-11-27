import { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();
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