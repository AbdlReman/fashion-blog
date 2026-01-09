import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPostsByCategory,
  getAllCategories,
  isValidCategory,
} from "@/src/lib/posts";
import { Category } from "@/src/types/post";
import Header from "@/src/components/Header/Header";
import PostCard from "@/src/components/PostCard/PostCard";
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

  return {
    title: `${categoryNormalized} Posts | Fashion & Jewelry Blog`,
    description: `Browse all ${categoryNormalized} fashion and jewelry posts. Discover the latest trends, styling tips, and shopping guides.`,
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
    </>
  );
}
