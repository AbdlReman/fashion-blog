import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "GlowFash | Tendencias de Moda y Joyería USA y UAE",
  description: "Blog de moda y joyería que cubre tendencias de USA y UAE, guías de estilo, ideas de regalos y esenciales de joyería moderna.",
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/es"),
    languages: {
      en: getAbsoluteUrl("/"),
      es: getAbsoluteUrl("/es"),
      ar: getAbsoluteUrl("/ar"),
      "x-default": getAbsoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    url: getAbsoluteUrl("/es"),
    title: "GlowFash | Tendencias de Moda y Joyería USA y UAE",
    description: "Blog de moda y joyería que cubre tendencias de USA y UAE, guías de estilo, ideas de regalos y esenciales de joyería moderna.",
    locale: "es_ES",
    images: [
      {
        url: getAbsoluteImageUrl(siteMetadata.logo),
        width: 1200,
        height: 630,
        alt: "GlowFash",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowFash | Tendencias de Moda y Joyería USA y UAE",
    description: "Blog de moda y joyería que cubre tendencias de USA y UAE, guías de estilo, ideas de regalos y esenciales de joyería moderna.",
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

export default async function HomeEs() {
  const posts = await getAllPosts("es");
  const latestPosts = posts.slice(0, 3);
  const morePosts = posts.slice(3, 12);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GlowFash",
    url: siteMetadata.siteUrl,
    logo: getAbsoluteImageUrl(siteMetadata.logo),
    sameAs: [],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GlowFash",
    url: siteMetadata.siteUrl,
    inLanguage: "es-ES",
  };

  return (
    <>
      <Script
        id="organization-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Script
        id="website-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src="/assets/images/jan/Golden_Moments-_Estele_s_Sophisticated_Necklaces_to_Dazzle_and_Adore_2ea2d581-9358-4b49-b64a-ca30b7e54d37.jpg"
              alt="Colección de Collares Sofisticados"
              fill
              priority
              className={styles.heroImg}
              sizes="100vw"
            />
            <div className={styles.heroOverlay} />
          </div>
          <div className={styles.heroContent}>
            <div className={styles.container}>
              <h1 className={styles.heroTitle}>
                Descubre la Elegancia Atemporal
              </h1>
              <p className={styles.heroSubtitle}>
                Explora las últimas tendencias de moda y joyería de USA y UAE.
                Guías expertas sobre estilo, compras y cuidado de tus piezas preciosas.
              </p>
              <div className={styles.heroButtons}>
                <Link href="/es/category/fashion" className={styles.heroButtonPrimary}>
                  Explorar Tendencias
                </Link>
                {latestPosts.length > 0 && (
                  <Link
                    href={`/es/blog/${latestPosts[0].slug}`}
                    className={styles.heroButtonSecondary}
                  >
                    Leer Más Reciente
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Artículos Recientes</h2>
              <p className={styles.sectionDescription}>
                Mantente actualizado con lo último en moda y joyería
              </p>
            </div>
            <div className={styles.featuredGrid}>
              {latestPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <div className={styles.viewAllLink}>
              <Link href="/es/blog" className={styles.viewAllButton}>
                Ver Todos los Artículos →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.categorySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Explorar por Categoría</h2>
              <p className={styles.sectionDescription}>
                Descubre contenido curado para tu estilo
              </p>
            </div>
            <div className={styles.categoryGrid}>
              <Link href="/es/category/usa-fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Accessorize_It_All-_How_Rings_Complete_Your_Style_Story.jpg"
                    alt="Moda USA"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>Moda USA</h3>
                  <p className={styles.categoryDescription}>
                    Últimas tendencias y consejos de estilo de América
                  </p>
                </div>
              </Link>

              <Link href="/es/category/uae-fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Necklace_Sets_That_Steal_the_Spotlight_Because_You_Deserve_Nothing_Less_04b2ce65-0b00-4ad9-908f-3cc0ff6712f0.png"
                    alt="Moda UAE"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>Moda UAE</h3>
                  <p className={styles.categoryDescription}>
                    Moda y joyería elegante de Medio Oriente
                  </p>
                </div>
              </Link>

              <Link href="/es/category/fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Top_Fashion_Jewellery_Trends_for_2025_Every_Woman_Should_Know_5db3e4dc-f4d6-4a85-b924-776d735fa05e.jpg"
                    alt="Tendencias de Moda"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>Moda</h3>
                  <p className={styles.categoryDescription}>
                    Tendencias de moda globales e inspiración de estilo
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <div className={styles.ctaImageContainer}>
              <Image
                src="/assets/images/jan/cta-big-image.jpg"
                alt="Únete a Nuestra Comunidad"
                fill
                className={styles.ctaImage}
                sizes="50vw"
              />
              <div className={styles.ctaOverlay} />
            </div>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Mantente Actualizado</h2>
              <p className={styles.ctaDescription}>
                Recibe las últimas ideas de moda y joyería en tu bandeja de entrada.
                Descubre tendencias, consejos de estilo y contenido exclusivo.
              </p>
              <Link href="/es/blog" className={styles.ctaButton}>
                Explora Nuestro Blog →
              </Link>
            </div>
          </div>
        </section>

        {morePosts.length > 0 && (
          <section id="posts" className={styles.postsSection}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Más Artículos</h2>
                <p className={styles.sectionDescription}>
                  Descubre más ideas de moda y joyería
                </p>
              </div>
              <div className={styles.postsGrid}>
                {morePosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              <div className={styles.viewAllLink}>
                <Link href="/es/blog" className={styles.viewAllButton}>
                  Ver Todos los Artículos →
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
