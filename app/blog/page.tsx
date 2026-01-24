import type { Metadata } from "next";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";

const getAlternateLanguageUrls = () => ({
  en: getAbsoluteUrl("/blog"),
  es: getAbsoluteUrl("/es/blog"),
  ar: getAbsoluteUrl("/ar/blog"),
  "x-default": getAbsoluteUrl("/blog"),
});
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "All Blog Posts | Fashion & Jewelry Blog",
  description: "Browse all our fashion and jewelry blog posts. Discover the latest trends, styling tips, and shopping guides from USA and UAE.",
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/blog"),
    languages: getAlternateLanguageUrls(),
  },
  openGraph: {
    type: "website",
    url: getAbsoluteUrl("/blog"),
    title: "All Blog Posts | Fashion & Jewelry Blog",
    description: "Browse all our fashion and jewelry blog posts. Discover the latest trends, styling tips, and shopping guides from USA and UAE.",
    images: [
      {
        url: getAbsoluteImageUrl(siteMetadata.logo),
        width: 1200,
        height: 630,
        alt: "All Blog Posts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Blog Posts | Fashion & Jewelry Blog",
    description: "Browse all our fashion and jewelry blog posts. Discover the latest trends, styling tips, and shopping guides from USA and UAE.",
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <>
      <Header />
      <main>
        <section className={styles.postsSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h1 className={styles.sectionTitle}>All Blog Posts</h1>
              <p className={styles.sectionDescription}>
                Explore our complete collection of fashion and jewelry articles
              </p>
            </div>
            {posts.length === 0 ? (
              <p className={styles.empty}>No posts found.</p>
            ) : (
              <div className={styles.postsGrid}>
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
