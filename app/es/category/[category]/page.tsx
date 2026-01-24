import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPostsByCategory,
  getAllCategories,
  isValidCategory,
} from "@/src/lib/posts";
import { Category } from "@/src/types/post";
import { getCategoryLabel } from "@/src/lib/categoryTranslations";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import PostCard from "@/src/components/PostCard/PostCard";
import { siteMetadata, getAbsoluteUrl, getAbsoluteImageUrl } from "@/src/lib/siteMetadata";
import styles from "../../../category/[category]/page.module.css";

interface PageProps {
  params: Promise<{ category: string }>;
}

function normalizeCategorySlug(category: string): string {
  return category
    .split("-")
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "usa") return "USA";
      if (lower === "uae") return "UAE";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: category.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryNormalized = normalizeCategorySlug(category);

  if (!isValidCategory(categoryNormalized as Category)) {
    return {
      title: "Categoría no encontrada",
    };
  }

  const label = getCategoryLabel(categoryNormalized as Category, "es");
  const canonicalUrl = getAbsoluteUrl(`/es/category/${category}`);
  const title = `Artículos de ${label} | Blog de Moda y Joyería`;
  const description = `Explora todos los artículos de ${label}. Descubre las últimas tendencias, consejos de estilo y guías de compra de USA y UAE.`;

  return {
    title,
    description,
    keywords: [
      ...siteMetadata.keywords.split(", "),
      categoryNormalized.toLowerCase(),
      `${categoryNormalized} fashion`,
      `${categoryNormalized} jewelry`,
    ],
    robots: "index, follow",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: getAbsoluteUrl(`/category/${category}`),
        es: getAbsoluteUrl(`/es/category/${category}`),
        ar: getAbsoluteUrl(`/ar/category/${category}`),
        "x-default": getAbsoluteUrl(`/category/${category}`),
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      locale: "es_ES",
      images: [
        {
          url: getAbsoluteImageUrl(siteMetadata.logo),
          width: 1200,
          height: 630,
          alt: `Artículos de ${label}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [getAbsoluteImageUrl(siteMetadata.logo)],
    },
  };
}

export default async function CategoryPageEs({ params }: PageProps) {
  const { category } = await params;
  const categoryNormalized = normalizeCategorySlug(category);

  if (!isValidCategory(categoryNormalized as Category)) {
    notFound();
  }

  const posts = await getPostsByCategory(categoryNormalized as Category, "es");
  const label = getCategoryLabel(categoryNormalized as Category, "es");

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.heading}>Artículos de {label}</h1>
          {posts.length === 0 ? (
            <p className={styles.empty}>No se encontraron artículos en esta categoría.</p>
          ) : (
            <div className={styles.grid}>
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
