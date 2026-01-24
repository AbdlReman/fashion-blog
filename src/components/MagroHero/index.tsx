import { Post } from "@/src/types/post";
import HeroFeature from "./HeroFeature";
import HeroGridCard from "./HeroGridCard";
import styles from "./MagroHero.module.css";

interface MagroHeroProps {
  feature: Post;
  gridPosts: Post[];
  basePath: string;
  readMore: string;
  byFormat: (d: Date) => string;
}

export default function MagroHero({
  feature,
  gridPosts,
  basePath,
  readMore,
  byFormat,
}: MagroHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroGrid}>
          <HeroFeature
            post={feature}
            basePath={basePath}
            readMore={readMore}
            byFormat={byFormat}
          />
          <div className={styles.grid}>
            {gridPosts.slice(0, 4).map((post) => (
              <HeroGridCard
                key={post.slug}
                post={post}
                basePath={basePath}
                byFormat={byFormat}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
