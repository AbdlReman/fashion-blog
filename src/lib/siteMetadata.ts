/**
 * Site metadata configuration
 * Update siteUrl with your actual production domain
 */
export const siteMetadata = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://fashion-blog-glowfash.vercel.app",
  siteName: "fashion-blog-glowfash",
  title: "fashion-blog-glowfash | USA & UAE Fashion & Jewelry Trends",
  description:
    "Fashion and jewelry blog covering USA & UAE trends, styling guides, gift ideas, and modern jewelry essentials.",
  keywords:
    "fashion jewelry blog, jewelry trends, USA fashion, UAE fashion, stacking rings, layered necklaces, minimalist jewelry, gift guide, fashion-blog-glowfash",
  author: "fashion-blog-glowfash",
  contactEmail: "info@glowfash.com",
  logo: "/assets/images/jan/Top_Fashion_Jewellery_Trends_for_2025_Every_Woman_Should_Know_5db3e4dc-f4d6-4a85-b924-776d735fa05e.jpg", // Default logo/image
};

/**
 * Gets absolute URL for a given path
 */
export function getAbsoluteUrl(path: string): string {
  let baseUrl = siteMetadata.siteUrl.replace(/\/$/, "");
  // Ensure protocol is present
  if (!baseUrl.startsWith("http://") && !baseUrl.startsWith("https://")) {
    baseUrl = `https://${baseUrl}`;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}

/**
 * Gets absolute image URL
 */
export function getAbsoluteImageUrl(imagePath: string): string {
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  let baseUrl = siteMetadata.siteUrl.replace(/\/$/, "");
  // Ensure protocol is present
  if (!baseUrl.startsWith("http://") && !baseUrl.startsWith("https://")) {
    baseUrl = `https://${baseUrl}`;
  }
  const cleanPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${baseUrl}${cleanPath}`;
}

/**
 * Gets alternate language URLs for hreflang tags
 * @param slug Post slug
 * @returns Object with language codes as keys and URLs as values
 */
export function getAlternateLanguageUrls(slug: string): Record<string, string> {
  return {
    en: getAbsoluteUrl(`/blog/${slug}`),
    es: getAbsoluteUrl(`/es/blog/${slug}`),
    ar: getAbsoluteUrl(`/ar/blog/${slug}`),
    "x-default": getAbsoluteUrl(`/blog/${slug}`),
  };
}
