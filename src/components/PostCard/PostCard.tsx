import Link from "next/link";
import Image from "next/image";
import { Post } from "@/src/types/post";
import { getCategoryLabel } from "@/src/lib/categoryTranslations";
import styles from "./PostCard.module.css";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const categoryClass = styles[`category${post.category}`] || styles.categoryDefault;
  
  // Determine the base path based on language
  const lang = post.lang || "en";
  const basePath = lang === "en" ? "/blog" : `/${lang}/blog`;
  const postUrl = `${basePath}/${post.slug}`;
  const dateLocale = lang === "es" ? "es-ES" : lang === "ar" ? "ar-AE" : "en-US";
  const categoryLabel = getCategoryLabel(post.category, lang);

  return (
    <article className={styles.card}>
      <Link href={postUrl} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className={styles.imageOverlay} />
        </div>
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={`${styles.category} ${categoryClass}`}>
            {categoryLabel}
          </span>
          <time dateTime={post.date} className={styles.date}>
            {new Date(post.date).toLocaleDateString(dateLocale, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
        </div>
        <Link href={postUrl} className={styles.titleLink}>
          <h2 className={styles.title}>{post.title}</h2>
        </Link>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <div className={styles.footer}>
          <Link href={postUrl} className={styles.readMore}>
            {lang === "es" ? "Leer más →" : lang === "ar" ? "اقرأ المزيد ←" : "Read More →"}
          </Link>
        </div>
      </div>
    </article>
  );
}
