import Link from "next/link";
import Image from "next/image";
import { Post } from "@/src/types/post";
import { getCategoryLabel } from "@/src/lib/categoryTranslations";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "./MagroHero.module.css";

interface HeroGridCardProps {
  post: Post;
  basePath: string;
  byFormat: (d: Date) => string;
}

export default function HeroGridCard({
  post,
  basePath,
  byFormat,
}: HeroGridCardProps) {
  const url = `${basePath}/${post.slug}`;
  const categoryLabel = getCategoryLabel(post.category, post.lang ?? "en");

  return (
    <Link href={url} className={styles.gridCard}>
      <div className={styles.gridCardImage}>
        <Image
          src={post.coverImageUrl}
          alt={post.title}
          fill
          className={styles.gridCardImg}
          sizes="(max-width: 1024px) 50vw, 17vw"
        />
        <div className={styles.gridCardOverlay} />
      </div>
      <div className={styles.gridCardContent}>
        <span className={styles.gridCardCategory}>{categoryLabel}</span>
        <h3 className={styles.gridCardTitle}>{post.title}</h3>
        <p className={styles.gridCardByline}>
          By {siteMetadata.siteName} &middot; {byFormat(new Date(post.date))}
        </p>
      </div>
    </Link>
  );
}
