import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { getPostBySlug, getAllSlugs, getAllPosts } from "@/src/lib/posts";
import { getCategoryLabel } from "@/src/lib/categoryTranslations";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import TagList from "@/src/components/TagList/TagList";
import BlogSidebar from "@/src/components/BlogSidebar/BlogSidebar";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl, getAlternateLanguageUrls } from "@/src/lib/siteMetadata";
import styles from "../../../blog/[slug]/page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs("es");
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "es");

  if (!post) {
    return {
      title: "Artículo No Encontrado",
    };
  }

  const canonicalUrl = getAbsoluteUrl(`/es/blog/${slug}`);
  const imageUrl = getAbsoluteImageUrl(post.coverImageUrl);
  const alternateUrls = getAlternateLanguageUrls(slug);

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: [
      ...siteMetadata.keywords.split(", "),
      ...post.tags,
      post.category,
    ],
    robots: "index, follow",
    alternates: {
      canonical: canonicalUrl,
      languages: alternateUrls,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.seoTitle,
      description: post.seoDescription,
      locale: "es_ES",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostEs({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "es");
  const allPosts = await getAllPosts("es");

  if (!post) {
    notFound();
  }

  const categoryClass =
    styles[`category${post.category}`] || styles.categoryDefault;

  const canonicalUrl = getAbsoluteUrl(`/es/blog/${post.slug}`);
  const imageUrl = getAbsoluteImageUrl(post.coverImageUrl);

  // JSON-LD structured data for BlogPosting
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: imageUrl,
    datePublished: post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Person",
      name: siteMetadata.siteName,
    },
    publisher: {
      "@type": "Organization",
      name: siteMetadata.siteName,
      logo: {
        "@type": "ImageObject",
        url: getAbsoluteImageUrl(siteMetadata.logo),
      },
    },
    keywords: post.tags.join(", "),
    articleSection: post.category,
    inLanguage: "es-ES",
  };

  return (
    <>
      <Script
        id="blogposting-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <Header />
      <article className={styles.article}>
        <div className={styles.container}>
          <div className={styles.layout}>
            <div className={styles.contentWrapper}>
              <div className={styles.header}>
                <div className={styles.meta}>
                  <span className={`${styles.category} ${categoryClass}`}>
                    {getCategoryLabel(post.category, "es")}
                  </span>
                  <time dateTime={post.date} className={styles.date}>
                    {new Date(post.date).toLocaleDateString("es-ES", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h1 className={styles.title}>{post.title}</h1>
                <p className={styles.excerpt}>{post.excerpt}</p>
              </div>

              <div className={styles.imageContainer}>
                <Image
                  src={post.coverImageUrl}
                  alt={post.title}
                  width={1920}
                  height={1080}
                  className={styles.image}
                  priority
                  sizes="100vw"
                  unoptimized={true}
                />
              </div>

              <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
              <div className={styles.tagsSection}>
                <h3 className={styles.tagsHeading}>Etiquetas</h3>
                <TagList tags={post.tags} />
              </div>
            </div>
            <aside className={styles.sidebarContainer}>
              <BlogSidebar allPosts={allPosts} lang="es" />
            </aside>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
