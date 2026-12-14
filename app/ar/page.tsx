import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import MagroHero from "@/src/components/MagroHero";
import BlogSidebar from "@/src/components/BlogSidebar/BlogSidebar";
import { getCategoryLabel } from "@/src/lib/categoryTranslations";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: `${siteMetadata.siteName} | اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات`,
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
    title: `${siteMetadata.siteName} | اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات`,
    description: "مدونة الموضة والمجوهرات التي تغطي اتجاهات الولايات المتحدة والإمارات، أدلة التنسيق، أفكار الهدايا وأساسيات المجوهرات الحديثة.",
    locale: "ar_AE",
    images: [
      {
        url: getAbsoluteImageUrl(siteMetadata.logo),
        width: 1200,
        height: 630,
        alt: siteMetadata.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMetadata.siteName} | اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات`,
    description: "مدونة الموضة والمجوهرات التي تغطي اتجاهات الولايات المتحدة والإمارات، أدلة التنسيق، أفكار الهدايا وأساسيات المجوهرات الحديثة.",
    images: [getAbsoluteImageUrl(siteMetadata.logo)],
  },
};

const arTranslations = {
  "Top of The Week": "أبرز الأسبوع",
  "Latest Blog Posts": "أحدث مقالات المدونة",
  "Lifestyle": "نمط الحياة",
  "Most Popular Posts": "أكثر المقالات شهرة",
  "Top Content": "محتوى مشهور",
  "What's New": "ما هو جديد",
  "Weekend Top": "أفضل الأسبوع",
  "Editor's Choice": "اختيار المحرر",
  "Read More": "اقرأ المزيد",
  "View All Posts": "عرض جميع المقالات",
};

function byFormat(d: Date) {
  return d.toLocaleDateString("ar-AE", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function HomeAr() {
  const posts = await getAllPosts("ar");
  const basePath = "/ar/blog";

  const feature = posts[0];
  const gridPosts = posts.slice(1, 5);
  const topOfWeekLarge = posts[5];
  const topOfWeekSmall = posts.slice(6, 12);
  const lifestyleBannerPost = posts[11] ?? posts[0];
  const lifestyleGridPosts = posts.slice(12, 15);
  const darkFeaturePost = posts[2] ?? posts[0];
  const darkColPosts = posts.slice(0, 12);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteMetadata.siteName,
    url: siteMetadata.siteUrl,
    logo: getAbsoluteImageUrl(siteMetadata.logo),
    sameAs: [],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteMetadata.siteName,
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
        {feature && gridPosts.length >= 4 && (
          <MagroHero
            feature={feature}
            gridPosts={gridPosts}
            basePath={basePath}
            readMore={arTranslations["Read More"]}
            byFormat={byFormat}
          />
        )}

        <section className={styles.magroTopOfWeek}>
          <div className={styles.container}>
            <h2 className={styles.magroTopOfWeekTitle}>{arTranslations["Top of The Week"]}</h2>
            <div className={styles.magroTopOfWeekGrid}>
              {topOfWeekLarge && (
                <Link
                  href={`${basePath}/${topOfWeekLarge.slug}`}
                  className={styles.magroTopOfWeekLarge}
                >
                  <div className={styles.magroTopOfWeekLargeImage}>
                    <Image
                      src={topOfWeekLarge.coverImageUrl}
                      alt={topOfWeekLarge.title}
                      fill
                      className={styles.magroTopOfWeekLargeImg}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className={styles.magroTopOfWeekLargeContent}>
                    <span className={styles.magroTopOfWeekLargeCategory}>
                      {getCategoryLabel(topOfWeekLarge.category, "ar")}
                    </span>
                    <h3 className={styles.magroTopOfWeekLargeTitle}>
                      {topOfWeekLarge.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.813rem", color: "#666" }}>
                      بقلم {siteMetadata.siteName} &middot; {byFormat(new Date(topOfWeekLarge.date))}
                    </p>
                  </div>
                </Link>
              )}
              <div className={styles.magroTopOfWeekSmallGrid}>
                {topOfWeekSmall.slice(0, 6).map((p) => (
                  <Link
                    key={p.slug}
                    href={`${basePath}/${p.slug}`}
                    className={styles.magroTopOfWeekSmall}
                  >
                    <div className={styles.magroTopOfWeekSmallImage}>
                      <Image
                        src={p.coverImageUrl}
                        alt={p.title}
                        fill
                        className={styles.magroTopOfWeekSmallImg}
                        sizes="100px"
                      />
                    </div>
                    <div className={styles.magroTopOfWeekSmallContent}>
                      <span className={styles.magroTopOfWeekSmallCategory}>
                        {getCategoryLabel(p.category, "ar")}
                      </span>
                      <h4 className={styles.magroTopOfWeekSmallTitle}>
                        {p.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <Link href={basePath} className={styles.magroPromoBanner}>
              اكتشف جميع المقالات &middot; أحدث الموضة والمجوهرات
            </Link>
          </div>
        </section>

        <section className={styles.magroLifestyle}>
          <div className={styles.container}>
            <h2 className={styles.magroLifestyleTitle}>{arTranslations["Lifestyle"]}</h2>
            <div className={styles.magroLifestyleCards}>
              <Link
                href="/ar/category/usa-fashion"
                className={`${styles.magroLifestyleCard} ${styles.magroLifestyleCardYellow}`}
              >
                موضة الولايات المتحدة
              </Link>
              <Link
                href="/ar/category/uae-fashion"
                className={`${styles.magroLifestyleCard} ${styles.magroLifestyleCardPurple}`}
              >
                موضة الإمارات
              </Link>
              <Link
                href="/ar/category/fashion"
                className={`${styles.magroLifestyleCard} ${styles.magroLifestyleCardOrange}`}
              >
                الموضة
              </Link>
            </div>
            <Link
              href={`${basePath}/${lifestyleBannerPost.slug}`}
              className={styles.magroLifestyleBanner}
            >
              <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
                <Image
                  src={lifestyleBannerPost.coverImageUrl}
                  alt={lifestyleBannerPost.title}
                  fill
                  className={styles.magroLifestyleBannerImg}
                  sizes="100vw"
                />
              </div>
              <div className={styles.magroLifestyleBannerOverlay} />
              <div className={styles.magroLifestyleBannerContent}>
                <span className={styles.magroLifestyleBannerCategory}>
                  {getCategoryLabel(lifestyleBannerPost.category, "ar")}
                </span>
                <h3 className={styles.magroLifestyleBannerTitle}>
                  {lifestyleBannerPost.title}
                </h3>
              </div>
            </Link>
          </div>
        </section>

        {darkFeaturePost && (
          <section className={styles.magroDarkFeature}>
            <div className={styles.magroDarkFeatureGrid}>
              <div>
                <span className={styles.magroDarkFeatureCategory}>
                  {getCategoryLabel(darkFeaturePost.category, "ar")}
                </span>
                <h2 className={styles.magroDarkFeatureTitle}>
                  {darkFeaturePost.title}
                </h2>
                <p className={styles.magroDarkFeatureExcerpt}>
                  {darkFeaturePost.excerpt}
                </p>
                <Link
                  href={`${basePath}/${darkFeaturePost.slug}`}
                  className={styles.magroDarkFeatureBtn}
                >
                  {arTranslations["Read More"]}
                </Link>
              </div>
              <div className={styles.magroDarkFeatureImgWrap}>
                <Image
                  src={darkFeaturePost.coverImageUrl}
                  alt={darkFeaturePost.title}
                  fill
                  className={styles.magroDarkFeatureImg}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </section>
        )}

        <section className={styles.magroMainSidebar}>
          <div className={styles.magroMainSidebarGrid}>
            <div>
              <h2 className={styles.magroMainTitle}>{arTranslations["Most Popular Posts"]}</h2>
              <div className={styles.magroMainGrid}>
                {posts.slice(0, 21).map((p) => {
                  const postUrl = `${basePath}/${p.slug}`;
                  return (
                    <article key={p.slug} className={styles.magroPopularCard}>
                      <Link href={postUrl} className={styles.magroPopularImageLink}>
                        <div className={styles.magroPopularImageContainer}>
                          <Image
                            src={p.coverImageUrl}
                            alt={p.title}
                            fill
                            className={styles.magroPopularImage}
                            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          />
                        </div>
                      </Link>
                      <div className={styles.magroPopularContent}>
                        <Link href={postUrl} className={styles.magroPopularTitleLink}>
                          <h3 className={styles.magroPopularTitle}>{p.title}</h3>
                        </Link>
                        <Link href={postUrl} className={styles.magroPopularReadMore}>
                          {arTranslations["Read More"]} ←
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className={styles.viewAllLink} style={{ marginTop: "1.5rem" }}>
                <Link href={basePath} className={styles.viewAllButton}>
                  {arTranslations["View All Posts"]} ←
                </Link>
              </div>
            </div>
            <BlogSidebar allPosts={posts} lang="ar" />
          </div>
        </section>

        <section className={styles.magroDarkColumns}>
          <div className={styles.magroDarkColumnsInner}>
            <div>
              <h3 className={styles.magroDarkColTitle}>{arTranslations["Top Content"]}</h3>
              <ul className={styles.magroDarkColList}>
                {darkColPosts.slice(0, 3).map((p) => (
                  <li key={p.slug} className={styles.magroDarkColItem}>
                    <Link href={`${basePath}/${p.slug}`} className={styles.magroDarkColLink}>
                      <span className={styles.magroDarkColCategory}>
                        {getCategoryLabel(p.category, "ar")}
                      </span>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.magroDarkColTitle}>{arTranslations["What's New"]}</h3>
              <ul className={styles.magroDarkColList}>
                {darkColPosts.slice(3, 6).map((p) => (
                  <li key={p.slug} className={styles.magroDarkColItem}>
                    <Link href={`${basePath}/${p.slug}`} className={styles.magroDarkColLink}>
                      <span className={styles.magroDarkColCategory}>
                        {getCategoryLabel(p.category, "ar")}
                      </span>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.magroDarkColTitle}>{arTranslations["Weekend Top"]}</h3>
              <ul className={styles.magroDarkColList}>
                {darkColPosts.slice(6, 9).map((p) => (
                  <li key={p.slug} className={styles.magroDarkColItem}>
                    <Link href={`${basePath}/${p.slug}`} className={styles.magroDarkColLink}>
                      <span className={styles.magroDarkColCategory}>
                        {getCategoryLabel(p.category, "ar")}
                      </span>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.magroDarkColTitle}>{arTranslations["Editor's Choice"]}</h3>
              <ul className={styles.magroDarkColList}>
                {darkColPosts.slice(9, 12).map((p) => (
                  <li key={p.slug} className={styles.magroDarkColItem}>
                    <Link href={`${basePath}/${p.slug}`} className={styles.magroDarkColLink}>
                      <span className={styles.magroDarkColCategory}>
                        {getCategoryLabel(p.category, "ar")}
                      </span>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
