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
  title: "GlowFash | اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات",
  description: "مدونة الموضة والمجوهرات التي تغطي اتجاهات الولايات المتحدة والإمارات، أدلة التنسيق، أفكار الهدايا وأساسيات المجوهرات الحديثة.",
  keywords: siteMetadata.keywords.split(", "),
  robots: "index, follow",
  alternates: {
    canonical: getAbsoluteUrl("/ar"),
    languages: {
      en: getAbsoluteUrl("/"),
      es: getAbsoluteUrl("/es"),
      ar: getAbsoluteUrl("/ar"),
      "x-default": getAbsoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    url: getAbsoluteUrl("/ar"),
    title: "GlowFash | اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات",
    description: "مدونة الموضة والمجوهرات التي تغطي اتجاهات الولايات المتحدة والإمارات، أدلة التنسيق، أفكار الهدايا وأساسيات المجوهرات الحديثة.",
    locale: "ar_AE",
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
    title: "GlowFash | اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات",
    description: "مدونة الموضة والمجوهرات التي تغطي اتجاهات الولايات المتحدة والإمارات، أدلة التنسيق، أفكار الهدايا وأساسيات المجوهرات الحديثة.",
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

export default async function HomeAr() {
  const posts = await getAllPosts("ar");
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
    inLanguage: "ar-AE",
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
              alt="مجموعة القلائد الأنيقة"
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
                اكتشف الأناقة الخالدة
              </h1>
              <p className={styles.heroSubtitle}>
                استكشف أحدث اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات.
                أدلة الخبراء حول التنسيق والتسوق والعناية بقطعك الثمينة.
              </p>
              <div className={styles.heroButtons}>
                <Link href="/ar/category/fashion" className={styles.heroButtonPrimary}>
                  استكشف الاتجاهات
                </Link>
                {latestPosts.length > 0 && (
                  <Link
                    href={`/ar/blog/${latestPosts[0].slug}`}
                    className={styles.heroButtonSecondary}
                  >
                    اقرأ الأحدث
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>أحدث المقالات</h2>
              <p className={styles.sectionDescription}>
                ابق على اطلاع بآخر أخبار الموضة والمجوهرات
              </p>
            </div>
            <div className={styles.featuredGrid}>
              {latestPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <div className={styles.viewAllLink}>
              <Link href="/ar/blog" className={styles.viewAllButton}>
                عرض جميع المقالات ←
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.categorySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>استكشف حسب الفئة</h2>
              <p className={styles.sectionDescription}>
                اكتشف محتوى مختارًا لأسلوبك
              </p>
            </div>
            <div className={styles.categoryGrid}>
              <Link href="/ar/category/usa-fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Accessorize_It_All-_How_Rings_Complete_Your_Style_Story.jpg"
                    alt="موضة الولايات المتحدة"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>موضة الولايات المتحدة</h3>
                  <p className={styles.categoryDescription}>
                    أحدث الاتجاهات ونصائح التنسيق من أمريكا
                  </p>
                </div>
              </Link>

              <Link href="/ar/category/uae-fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Necklace_Sets_That_Steal_the_Spotlight_Because_You_Deserve_Nothing_Less_04b2ce65-0b00-4ad9-908f-3cc0ff6712f0.png"
                    alt="موضة الإمارات"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>موضة الإمارات</h3>
                  <p className={styles.categoryDescription}>
                    الموضة والمجوهرات الأنيقة من الشرق الأوسط
                  </p>
                </div>
              </Link>

              <Link href="/ar/category/fashion" className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <Image
                    src="/assets/images/jan/Top_Fashion_Jewellery_Trends_for_2025_Every_Woman_Should_Know_5db3e4dc-f4d6-4a85-b924-776d735fa05e.jpg"
                    alt="اتجاهات الموضة"
                    fill
                    className={styles.categoryImage}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={styles.categoryOverlay} />
                </div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryTitle}>الموضة</h3>
                  <p className={styles.categoryDescription}>
                    اتجاهات الموضة العالمية وإلهام الأسلوب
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
                alt="انضم إلى مجتمعنا"
                fill
                className={styles.ctaImage}
                sizes="50vw"
              />
              <div className={styles.ctaOverlay} />
            </div>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>ابق على اطلاع</h2>
              <p className={styles.ctaDescription}>
                احصل على أحدث رؤى الموضة والمجوهرات في بريدك الوارد.
                اكتشف الاتجاهات ونصائح التنسيق والمحتوى الحصري.
              </p>
              <Link href="/ar/blog" className={styles.ctaButton}>
                استكشف مدونتنا ←
              </Link>
            </div>
          </div>
        </section>

        {morePosts.length > 0 && (
          <section id="posts" className={styles.postsSection}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>المزيد من المقالات</h2>
                <p className={styles.sectionDescription}>
                  اكتشف المزيد من رؤى الموضة والمجوهرات
                </p>
              </div>
              <div className={styles.postsGrid}>
                {morePosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              <div className={styles.viewAllLink}>
                <Link href="/ar/blog" className={styles.viewAllButton}>
                  عرض جميع المقالات ←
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
