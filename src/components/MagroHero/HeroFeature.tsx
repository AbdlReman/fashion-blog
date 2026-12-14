import Link from "next/link";
import Image from "next/image";
import { Post } from "@/src/types/post";
import { getCategoryLabel } from "@/src/lib/categoryTranslations";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "./MagroHero.module.css";

interface HeroFeatureProps {
  post: Post;
  basePath: string;
  readMore: string;
  byFormat: (d: Date) => string;
}

export default function HeroFeature({
  post,
  basePath,
  readMore,
  byFormat,
}: HeroFeatureProps) {
  const url = `${basePath}/${post.slug}`;
  const categoryLabel = getCategoryLabel(post.category, post.lang ?? "en");

  return (
    <Link href={url} className={styles.feature}>
      <div className={styles.featureImage}>
        <Image
          src={post.coverImageUrl}
          alt={post.title}
          fill
          className={styles.featureImg}
          sizes="(max-width: 1024px) 100vw, 65vw"
          priority
        />
        <div className={styles.featureOverlay} />
      </div>
      <div className={styles.featureContent}>
        <span className={styles.featureCategory}>{categoryLabel}</span>
        <h2 className={styles.featureTitle}>{post.title}</h2>
        <p className={styles.featureByline}>
          By {siteMetadata.siteName} &middot; {byFormat(new Date(post.date))}
        </p>
        <span className={styles.featureReadMore}>{readMore}</span>
      </div>
    </Link>
  );
}
