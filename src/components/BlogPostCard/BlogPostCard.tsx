import Link from "next/link";
import Image from "next/image";
import { Post } from "@/src/types/post";
import styles from "./BlogPostCard.module.css";

interface BlogPostCardProps {
  post: Post;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const categoryClass = styles[`category${post.category}`] || styles.categoryDefault;

  return (
    <article className={styles.card}>
      <Link href={`/blog/${post.slug}`} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            width={1200}
            height={1200}
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 45vw"
            unoptimized={true}
          />
        </div>
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={`${styles.category} ${categoryClass}`}>
            {post.category}
          </span>
          <time dateTime={post.date} className={styles.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
        <Link href={`/blog/${post.slug}`} className={styles.titleLink}>
          <h2 className={styles.title}>{post.title}</h2>
        </Link>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <div className={styles.footer}>
          <Link href={`/blog/${post.slug}`} className={styles.readMore}>
            Read More →
          </Link>
        </div>
      </div>
    </article>
  );
}
