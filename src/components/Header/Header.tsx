import Link from "next/link";
import { Category } from "@/src/types/post";
import styles from "./Header.module.css";

const CATEGORIES: Category[] = ["USA", "UAE", "Fashion"];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <h1>Fashion & Jewelry Blog</h1>
        </Link>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          <Link href="/blog" className={styles.navLink}>
            Blog
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/category/${category.toLowerCase()}`}
              className={styles.navLink}
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
