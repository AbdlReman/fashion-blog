import type { Metadata } from "next";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "../../blog/page.module.css";

export const metadata: Metadata = {
  title: "جميع مقالات المدونة | مدونة الموضة والمجوهرات",
  description: "تصفح جميع مقالات الموضة والمجوهرات. اكتشف أحدث الاتجاهات ونصائح التنسيق وأدلة التسوق من الولايات المتحدة والإمارات.",
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/ar/blog"),
    languages: {
      en: getAbsoluteUrl("/blog"),
      es: getAbsoluteUrl("/es/blog"),
      ar: getAbsoluteUrl("/ar/blog"),
      "x-default": getAbsoluteUrl("/blog"),
    },
  },
  openGraph: {
    type: "website",
    url: getAbsoluteUrl("/ar/blog"),
    title: "جميع مقالات المدونة | مدونة الموضة والمجوهرات",
    description: "تصفح جميع مقالات الموضة والمجوهرات. اكتشف أحدث الاتجاهات ونصائح التنسيق وأدلة التسوق من الولايات المتحدة والإمارات.",
    locale: "ar_AE",
    images: [
      {
        url: getAbsoluteImageUrl(siteMetadata.logo),
        width: 1200,
        height: 630,
        alt: "جميع مقالات المدونة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "جميع مقالات المدونة | مدونة الموضة والمجوهرات",
    description: "تصفح جميع مقالات الموضة والمجوهرات. اكتشف أحدث الاتجاهات ونصائح التنسيق وأدلة التسوق من الولايات المتحدة والإمارات.",
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

export default async function BlogPageAr() {
  const posts = await getAllPosts("ar");

  return (
    <>
      <Header />
      <main>
        <section className={styles.postsSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h1 className={styles.sectionTitle}>جميع مقالات المدونة</h1>
              <p className={styles.sectionDescription}>
                استكشف مجموعتنا الكاملة من مقالات الموضة والمجوهرات
              </p>
            </div>
            {posts.length === 0 ? (
              <p className={styles.empty}>لم يتم العثور على مقالات.</p>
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
