import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPostsByCategory,
  getAllCategories,
  isValidCategory,
} from "@/src/lib/posts";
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
  const categoryUpper = category.toUpperCase();

  if (!isValidCategory(categoryUpper)) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${categoryUpper} Posts | Fashion & Jewelry Blog`,
    description: `Browse all ${categoryUpper} fashion and jewelry posts. Discover the latest trends, styling tips, and shopping guides.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryUpper = category.toUpperCase();

  if (!isValidCategory(categoryUpper)) {
    notFound();
  }

  const posts = await getPostsByCategory(categoryUpper);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.heading}>{categoryUpper} Posts</h1>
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
