import { getAllPosts } from "@/src/lib/posts";
import Header from "@/src/components/Header/Header";
import PostCard from "@/src/components/PostCard/PostCard";
import styles from "./page.module.css";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.heading}>Latest Posts</h1>
          {posts.length === 0 ? (
            <p className={styles.empty}>No posts found.</p>
          ) : (
            <div className={styles.grid}>
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
