import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/"),
    languages: {
      en: getAbsoluteUrl("/"),
      es: getAbsoluteUrl("/es"),
      ar: getAbsoluteUrl("/ar"),
      "x-default": getAbsoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    url: getAbsoluteUrl("/"),
    title: siteMetadata.title,
    description: siteMetadata.description,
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
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

export default async function Home() {
  const posts = await getAllPosts();
  const latestPosts = posts.slice(0, 3);
  const morePosts = posts.slice(3, 12); // Next 9 posts

  // JSON-LD structured data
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
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src="/assets/images/jan/Golden_Moments-_Estele_s_Sophisticated_Necklaces_to_Dazzle_and_Adore_2ea2d581-9358-4b49-b64a-ca30b7e54d37.jpg"
              alt="Sophisticated Necklaces Collection"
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
                Discover Timeless Elegance
              </h1>
              <p className={styles.heroSubtitle}>
                Explore the latest fashion and jewelry trends from USA and UAE.
                Expert guides on styling, shopping, and caring for your precious pieces.
              </p>
              <div className={styles.heroButtons}>
                <Link href="/category/fashion" className={styles.heroButtonPrimary}>
                  Explore Trends
                </Link>
                {latestPosts.length > 0 && (
                  <Link
                    href={`/blog/${latestPosts[0].slug}`}
                    className={styles.heroButtonSecondary}
                  >
                    Read Latest
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Latest Articles Section - First 3 Posts */}
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Latest Articles</h2>
              <p className={styles.sectionDescription}>
                Stay updated with the latest in fashion and jewelry
              </p>
            </div>
            <div className={styles.featuredGrid}>
              {latestPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <div className={styles.viewAllLink}>
              <Link href="/blog" className={styles.viewAllButton}>
                View All Posts →
              </Link>
            </div>
          </div>
        </section>

        {/* Category Showcase */}
        <section className={styles.categorySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Explore by Category</h2>
              <p className={styles.sectionDescription}>
                Discover curated content for your style
              </p>
            </div>
            <div className={styles.categoryGrid}>
              <Link href="/category/usa-fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Accessorize_It_All-_How_Rings_Complete_Your_Style_Story.jpg"
                    alt="USA Fashion"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>USA Fashion</h3>
                  <p className={styles.categoryDescription}>
                    Latest trends and styling tips from America
                  </p>
                </div>
              </Link>

              <Link href="/category/uae-fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Necklace_Sets_That_Steal_the_Spotlight_Because_You_Deserve_Nothing_Less_04b2ce65-0b00-4ad9-908f-3cc0ff6712f0.png"
                    alt="UAE Fashion"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>UAE Fashion</h3>
                  <p className={styles.categoryDescription}>
                    Elegant Middle Eastern fashion and jewelry
                  </p>
                </div>
              </Link>

              <Link href="/category/fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Top_Fashion_Jewellery_Trends_for_2025_Every_Woman_Should_Know_5db3e4dc-f4d6-4a85-b924-776d735fa05e.jpg"
                    alt="Fashion Trends"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>Fashion</h3>
                  <p className={styles.categoryDescription}>
                    Global fashion trends and style inspiration
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Image Gallery Section */}
        {/* <section className={styles.gallerySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Inspired Collections</h2>
              <p className={styles.sectionDescription}>
                Beautiful jewelry pieces that inspire our content
              </p>
            </div>
            <div className={styles.galleryGrid}>
              <div className={styles.galleryItem}>
                <Image
                  src="/assets/images/jan/blog-11-510x560.jpg"
                  alt="Jewelry Collection"
                  width={400}
                  height={450}
                  className={styles.galleryImage}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/assets/images/jan/blog-2-510x560.jpg"
                  alt="Jewelry Collection"
                  width={400}
                  height={450}
                  className={styles.galleryImage}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/assets/images/jan/blog-3-510x560.jpg"
                  alt="Jewelry Collection"
                  width={400}
                  height={450}
                  className={styles.galleryImage}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/assets/images/jan/blog-4-510x560.jpg"
                  alt="Jewelry Collection"
                  width={400}
                  height={450}
                  className={styles.galleryImage}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/assets/images/jan/blog-5-510x560.jpg"
                  alt="Jewelry Collection"
                  width={400}
                  height={450}
                  className={styles.galleryImage}
                />
              </div>
              <div className={styles.galleryItem}>
                <Image
                  src="/assets/images/jan/blog-6-510x560.jpg"
                  alt="Jewelry Collection"
                  width={400}
                  height={450}
                  className={styles.galleryImage}
                />
              </div>
            </div>
          </div>
        </section> */}

        {/* Call to Action Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <div className={styles.ctaImageContainer}>
              <Image
                src="/assets/images/jan/cta-big-image.jpg"
                alt="Join Our Community"
                fill
                className={styles.ctaImage}
                sizes="50vw"
              />
              <div className={styles.ctaOverlay} />
            </div>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Stay Updated</h2>
              <p className={styles.ctaDescription}>
                Get the latest fashion and jewelry insights delivered to your inbox.
                Discover trends, styling tips, and exclusive content.
              </p>
              <Link href="/blog" className={styles.ctaButton}>
                Explore Our Blog →
              </Link>
            </div>
          </div>
        </section>

        {/* More Articles Section - Next 9 Posts */}
        {morePosts.length > 0 && (
          <section id="posts" className={styles.postsSection}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>More Articles</h2>
                <p className={styles.sectionDescription}>
                  Discover more fashion and jewelry insights
                </p>
              </div>
              <div className={styles.postsGrid}>
                {morePosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              <div className={styles.viewAllLink}>
                <Link href="/blog" className={styles.viewAllButton}>
                  View All Posts →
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
