import Link from "next/link";
import Header from "@/src/components/Header/Header";
import Footer from "@/src/components/Footer/Footer";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>404</h1>
          <p className={styles.message}>Page not found</p>
          <Link href="/" className={styles.link}>
            Return to home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
