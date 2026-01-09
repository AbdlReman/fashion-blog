import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { getPostBySlug, getAllSlugs } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import TagList from "@/src/components/TagList/TagList";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      images: [post.coverImageUrl],
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const categoryClass =
    styles[`category${post.category}`] || styles.categoryDefault;

  return (
    <>
      <Header />
      <article className={styles.article}>
        <div className={styles.container}>
          <div className={styles.header}>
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
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.excerpt}>{post.excerpt}</p>
            <TagList tags={post.tags} />
          </div>

          <div className={styles.imageContainer}>
            <Image
              src={post.coverImageUrl}
              alt={post.title}
              fill
              className={styles.image}
              priority
              sizes="100vw"
            />
          </div>

          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>
      </article>
    </>
  );
}
