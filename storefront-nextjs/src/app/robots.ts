import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/stats",
        "/checkout",
        "/order-confirmation",
        "/wishlist",
        "/search",
      ],
    },
    sitemap: "https://espaciovivo.vip/sitemap.xml",
  };
}
