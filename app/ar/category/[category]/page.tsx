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
      title: "الفئة غير موجودة",
    };
  }

  const label = getCategoryLabel(categoryNormalized as Category, "ar");
  const canonicalUrl = getAbsoluteUrl(`/ar/category/${category}`);
  const title = `مقالات ${label} | مدونة الموضة والمجوهرات`;
  const description = `تصفح جميع مقالات ${label}. اكتشف أحدث الاتجاهات ونصائح التنسيق وأدلة التسوق من الولايات المتحدة والإمارات.`;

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
      locale: "ar_AE",
      images: [
        {
          url: getAbsoluteImageUrl(siteMetadata.logo),
          width: 1200,
          height: 630,
          alt: `مقالات ${label}`,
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

export default async function CategoryPageAr({ params }: PageProps) {
  const { category } = await params;
  const categoryNormalized = normalizeCategorySlug(category);

  if (!isValidCategory(categoryNormalized as Category)) {
    notFound();
  }

  const posts = await getPostsByCategory(categoryNormalized as Category, "ar");
  const label = getCategoryLabel(categoryNormalized as Category, "ar");

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.heading}>مقالات {label}</h1>
          {posts.length === 0 ? (
            <p className={styles.empty}>لم يتم العثور على مقالات في هذه الفئة.</p>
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
