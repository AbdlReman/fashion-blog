import type { Metadata } from "next";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "../../blog/page.module.css";

export const metadata: Metadata = {
  title: "Todos los Artículos del Blog | Blog de Moda y Joyería",
  description: "Explora todos nuestros artículos de moda y joyería. Descubre las últimas tendencias, consejos de estilo y guías de compra de USA y UAE.",
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/es/blog"),
    languages: {
      en: getAbsoluteUrl("/blog"),
      es: getAbsoluteUrl("/es/blog"),
      ar: getAbsoluteUrl("/ar/blog"),
      "x-default": getAbsoluteUrl("/blog"),
    },
  },
  openGraph: {
    type: "website",
    url: getAbsoluteUrl("/es/blog"),
    title: "Todos los Artículos del Blog | Blog de Moda y Joyería",
    description: "Explora todos nuestros artículos de moda y joyería. Descubre las últimas tendencias, consejos de estilo y guías de compra de USA y UAE.",
    locale: "es_ES",
    images: [
      {
        url: getAbsoluteImageUrl(siteMetadata.logo),
        width: 1200,
        height: 630,
        alt: "Todos los Artículos del Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Todos los Artículos del Blog | Blog de Moda y Joyería",
    description: "Explora todos nuestros artículos de moda y joyería. Descubre las últimas tendencias, consejos de estilo y guías de compra de USA y UAE.",
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

export default async function BlogPageEs() {
  const posts = await getAllPosts("es");

  return (
    <>
      <Header />
      <main>
        <section className={styles.postsSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h1 className={styles.sectionTitle}>Todos los Artículos del Blog</h1>
              <p className={styles.sectionDescription}>
                Explora nuestra colección completa de artículos de moda y joyería
              </p>
            </div>
            {posts.length === 0 ? (
              <p className={styles.empty}>No se encontraron artículos.</p>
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
