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
    category: category.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  // Convert to proper case: "fashion" -> "Fashion", "usa" -> "USA", "uae" -> "UAE"
  const categoryProper = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
  
  // Handle special cases for USA and UAE (should be all uppercase)
  const categoryNormalized = categoryProper === "Usa" ? "USA" : 
                            categoryProper === "Uae" ? "UAE" : 
                            categoryProper;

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
  // Convert to proper case: "fashion" -> "Fashion", "usa" -> "USA", "uae" -> "UAE"
  const categoryProper = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
  
  // Handle special cases for USA and UAE (should be all uppercase)
  const categoryNormalized = categoryProper === "Usa" ? "USA" : 
                            categoryProper === "Uae" ? "UAE" : 
                            categoryProper;

  if (!isValidCategory(categoryNormalized as Category)) {
    notFound();
  }

  const posts = await getPostsByCategory(categoryNormalized as Category);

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
