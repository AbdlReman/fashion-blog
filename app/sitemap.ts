import { MetadataRoute } from "next";
import { getAllPosts, getAllCategories } from "@/src/lib/posts";
import { siteMetadata, getAbsoluteUrl } from "@/src/lib/siteMetadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const postsEn = await getAllPosts("en");
  const postsEs = await getAllPosts("es");
  const postsAr = await getAllPosts("ar");
  const categories = getAllCategories();

  // Home page
  const routes: MetadataRoute.Sitemap = [
    {
      url: getAbsoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: getAbsoluteUrl("/es"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: getAbsoluteUrl("/ar"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: getAbsoluteUrl("/blog"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl("/es/blog"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl("/ar/blog"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl("/contact"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: getAbsoluteUrl("/es/contact"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: getAbsoluteUrl("/ar/contact"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Category pages (en, es, ar)
  const categorySlug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");
  categories.forEach((category) => {
    const slug = categorySlug(category);
    routes.push({
      url: getAbsoluteUrl(`/category/${slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
    routes.push({
      url: getAbsoluteUrl(`/es/category/${slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
    routes.push({
      url: getAbsoluteUrl(`/ar/category/${slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  // English blog post pages
  postsEn.forEach((post) => {
    routes.push({
      url: getAbsoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  // Spanish blog post pages
  postsEs.forEach((post) => {
    routes.push({
      url: getAbsoluteUrl(`/es/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  // Arabic blog post pages
  postsAr.forEach((post) => {
    routes.push({
      url: getAbsoluteUrl(`/ar/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  return routes;
}
