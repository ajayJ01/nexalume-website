import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";
import { navigation } from "@/lib/navigation";
import { capabilities } from "@/lib/capabilities";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...navigation.map(({ href }) => href), ...capabilities.map(({ id }) => `/services/${id}`)].map((path) => ({
    url: new URL(path, siteConfig.domain).href,
  }));
}
