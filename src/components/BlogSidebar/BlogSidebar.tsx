"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Post, Category } from "@/src/types/post";
import { CATEGORIES } from "@/src/lib/posts";
import styles from "./BlogSidebar.module.css";

interface BlogSidebarProps {
  allPosts: Post[];
}

export default function BlogSidebar({ allPosts }: BlogSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const latestPosts = allPosts.slice(0, 10);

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
      window.location.href = `/blog/${filteredPosts[0].slug}`;
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      "USA Fashion": 0,
      "UAE Fashion": 0,
      "Fashion": 0,
    };
    allPosts.forEach((post) => {
      counts[post.category]++;
    });
    return counts;
  }, [allPosts]);

  return (
    <aside className={styles.sidebar}>
      {/* Search Section */}
      <div className={styles.searchSection}>
        <h3 className={styles.sectionTitle}>Search</h3>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            Search
          </button>
        </form>
        {searchQuery && filteredPosts.length > 0 && (
          <div className={styles.searchResults}>
            <p className={styles.resultsCount}>
              Found {filteredPosts.length} result{filteredPosts.length !== 1 ? "s" : ""}
            </p>
            <ul className={styles.resultsList}>
              {filteredPosts.slice(0, 5).map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className={styles.resultItem}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Categories Section */}
      <div className={styles.categoriesSection}>
        <h3 className={styles.sectionTitle}>Categories</h3>
        <ul className={styles.categoriesList}>
          {CATEGORIES.map((category) => {
            const count = categoryCounts[category];
            return (
              <li key={category}>
                <Link
                  href={`/category/${category.toLowerCase()}`}
                  className={styles.categoryItem}
                >
                  <span className={styles.categoryName}>{category}</span>
                  <span className={styles.categoryCount}>({count})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Latest Posts Section */}
      <div className={styles.latestSection}>
        <h3 className={styles.sectionTitle}>Latest Posts</h3>
        <ul className={styles.latestList}>
          {latestPosts.map((post) => (
            <li key={post.slug} className={styles.latestItem}>
              <Link href={`/blog/${post.slug}`} className={styles.latestLink}>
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
                    {new Date(post.date).toLocaleDateString("en-US", {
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
