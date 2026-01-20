import type { Metadata } from "next";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import BlogPostCard from "@/src/components/BlogPostCard/BlogPostCard";
import BlogSidebar from "@/src/components/BlogSidebar/BlogSidebar";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "All Blog Posts | Fashion & Jewelry Blog",
  description: "Browse all our fashion and jewelry blog posts. Discover the latest trends, styling tips, and shopping guides from USA and UAE.",
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/blog"),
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
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>All Blog Posts</h1>
            <p className={styles.description}>
              Explore our complete collection of fashion and jewelry articles
            </p>
          </div>
          <div className={styles.layout}>
            <div className={styles.postsContainer}>
              {posts.length === 0 ? (
                <p className={styles.empty}>No posts found.</p>
              ) : (
                <div className={styles.postsList}>
                  {posts.map((post) => (
                    <BlogPostCard key={post.slug} post={post} />
                  ))}
                </div>
              )}
            </div>
            <aside className={styles.sidebarContainer}>
              <BlogSidebar allPosts={posts} />
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
