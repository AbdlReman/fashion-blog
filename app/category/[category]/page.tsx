import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPostsByCategory,
  getAllCategories,
  isValidCategory,
} from "@/src/lib/posts";
import { Category } from "@/src/types/post";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: category.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  // Convert URL slug to category name: "usa-fashion" -> "USA Fashion", "uae-fashion" -> "UAE Fashion", "fashion" -> "Fashion"
  const categoryNormalized = category
    .split("-")
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "usa") return "USA";
      if (lower === "uae") return "UAE";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");

  if (!isValidCategory(categoryNormalized as Category)) {
    return {
      title: "Category Not Found",
    };
  }

  const canonicalUrl = getAbsoluteUrl(`/category/${category}`);
  const title = `${categoryNormalized} Posts | Fashion & Jewelry Blog`;
  const description = `Browse all ${categoryNormalized} fashion and jewelry posts. Discover the latest trends, styling tips, and shopping guides.`;

  return {
    title,
    description,
    keywords: [
      ...siteMetadata.keywords.split(", "),
      categoryNormalized.toLowerCase(),
      `${categoryNormalized} fashion`,
      `${categoryNormalized} jewelry`,
    ],
    robots: "index, follow",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: getAbsoluteUrl(`/category/${category}`),
        es: getAbsoluteUrl(`/es/category/${category}`),
        ar: getAbsoluteUrl(`/ar/category/${category}`),
        "x-default": getAbsoluteUrl(`/category/${category}`),
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: getAbsoluteImageUrl(siteMetadata.logo),
          width: 1200,
          height: 630,
          alt: `${categoryNormalized} Posts`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [getAbsoluteImageUrl(siteMetadata.logo)],
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  // Convert URL slug to category name: "usa-fashion" -> "USA Fashion", "uae-fashion" -> "UAE Fashion", "fashion" -> "Fashion"
  const categoryNormalized = category
    .split("-")
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "usa") return "USA";
      if (lower === "uae") return "UAE";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");

  if (!isValidCategory(categoryNormalized as Category)) {
    notFound();
  }

  const posts = await getPostsByCategory(categoryNormalized as Category, "en");

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.heading}>{categoryNormalized} Posts</h1>
          {posts.length === 0 ? (
            <p className={styles.empty}>No posts found in this category.</p>
          ) : (
            <div className={styles.grid}>
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
