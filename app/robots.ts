import { MetadataRoute } from "next";
import { siteMetadata, getAbsoluteUrl } from "@/src/lib/siteMetadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/"],
    },
    sitemap: getAbsoluteUrl("/sitemap.xml"),
  };
}
