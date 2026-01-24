"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Post, Category, Language } from "@/src/types/post";
import { CATEGORIES } from "@/src/lib/posts";
import styles from "./BlogSidebar.module.css";

const TRANSLATIONS = {
  en: {
    search: "Search",
    searchPlaceholder: "Search articles...",
    searchButton: "Search",
    foundResults: (n: number) => `Found ${n} result${n !== 1 ? "s" : ""}`,
    categories: "Categories",
    latestPosts: "Latest Posts",
    categoryNames: {
      "USA Fashion": "USA Fashion",
      "UAE Fashion": "UAE Fashion",
      Fashion: "Fashion",
    },
  },
  es: {
    search: "Buscar",
    searchPlaceholder: "Buscar artículos...",
    searchButton: "Buscar",
    foundResults: (n: number) => (n === 1 ? "1 resultado encontrado" : `${n} resultados encontrados`),
    categories: "Categorías",
    latestPosts: "Últimos artículos",
    categoryNames: {
      "USA Fashion": "Moda USA",
      "UAE Fashion": "Moda UAE",
      Fashion: "Moda",
    },
  },
  ar: {
    search: "بحث",
    searchPlaceholder: "البحث في المقالات...",
    searchButton: "بحث",
    foundResults: (n: number) => n === 1 ? "نتيجة واحدة" : `${n} نتائج`,
    categories: "التصنيفات",
    latestPosts: "أحدث المقالات",
    categoryNames: {
      "USA Fashion": "موضة الولايات المتحدة",
      "UAE Fashion": "موضة الإمارات",
      Fashion: "موضة",
    },
  },
} as const;

function getCategorySlug(category: Category): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

interface BlogSidebarProps {
  allPosts: Post[];
  lang?: Language;
}

export default function BlogSidebar({ allPosts, lang = "en" }: BlogSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const latestPosts = allPosts.slice(0, 10);
  const t = TRANSLATIONS[lang];
  const basePath = lang === "en" ? "" : `/${lang}`;
  const blogBase = basePath ? `${basePath}/blog` : "/blog";
  const categoryBase = basePath ? `${basePath}/category` : "/category";
  const dateLocale = lang === "es" ? "es-ES" : lang === "ar" ? "ar-AE" : "en-US";

  // Filter posts based on search query
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    return allPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [searchQuery, allPosts]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredPosts.length > 0) {
      window.location.href = `${blogBase}/${filteredPosts[0].slug}`;
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      "USA Fashion": 0,
      "UAE Fashion": 0,
      Fashion: 0,
    };
    allPosts.forEach((post) => {
      counts[post.category]++;
    });
    return counts;
  }, [allPosts]);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.searchSection}>
        <h3 className={styles.sectionTitle}>{t.search}</h3>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            {t.searchButton}
          </button>
        </form>
        {searchQuery && filteredPosts.length > 0 && (
          <div className={styles.searchResults}>
            <p className={styles.resultsCount}>
              {t.foundResults(filteredPosts.length)}
            </p>
            <ul className={styles.resultsList}>
              {filteredPosts.slice(0, 5).map((post) => (
                <li key={post.slug}>
                  <Link href={`${blogBase}/${post.slug}`} className={styles.resultItem}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={styles.categoriesSection}>
        <h3 className={styles.sectionTitle}>{t.categories}</h3>
        <ul className={styles.categoriesList}>
          {CATEGORIES.map((category) => {
            const count = categoryCounts[category];
            const slug = getCategorySlug(category);
            return (
              <li key={category}>
                <Link
                  href={`${categoryBase}/${slug}`}
                  className={styles.categoryItem}
                >
                  <span className={styles.categoryName}>{t.categoryNames[category]}</span>
                  <span className={styles.categoryCount}>({count})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.latestSection}>
        <h3 className={styles.sectionTitle}>{t.latestPosts}</h3>
        <ul className={styles.latestList}>
          {latestPosts.map((post) => (
            <li key={post.slug} className={styles.latestItem}>
              <Link href={`${blogBase}/${post.slug}`} className={styles.latestLink}>
                <div className={styles.latestImage}>
                  <Image
                    src={post.coverImageUrl}
                    alt={post.title}
                    fill
                    className={styles.latestImg}
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                </div>
                <div className={styles.latestContent}>
                  <h4 className={styles.latestTitle}>{post.title}</h4>
                  <time dateTime={post.date} className={styles.latestDate}>
                    {new Date(post.date).toLocaleDateString(dateLocale, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
