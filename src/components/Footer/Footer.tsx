import Link from "next/link";
import Image from "next/image";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/assets/images/logo.png"
                alt="GlowFash"
                width={200}
                height={80}
                className={styles.logoImage}
              />
            </Link>
            <p className={styles.footerDescription}>
              Your destination for the latest fashion and jewelry trends from USA and UAE.
              Discover timeless elegance and modern style.
            </p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSectionTitle}>Quick Links</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/" className={styles.footerLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className={styles.footerLink}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/category/fashion" className={styles.footerLink}>
                  Fashion
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSectionTitle}>Categories</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/category/usa" className={styles.footerLink}>
                  USA Trends
                </Link>
              </li>
              <li>
                <Link href="/category/uae" className={styles.footerLink}>
                  UAE Trends
                </Link>
              </li>
              <li>
                <Link href="/category/fashion" className={styles.footerLink}>
                  Fashion
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSectionTitle}>Contact Us</h4>
            <ul className={styles.footerLinks}>
              <li>
                <a
                  href={`mailto:${siteMetadata.contactEmail}`}
                  className={styles.footerLink}
                >
                  {siteMetadata.contactEmail}
                </a>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  Send us a message
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} GlowFash. All rights reserved.
          </p>
          <p className={styles.brand}>
            <a href={siteMetadata.siteUrl} className={styles.brandLink}>
              {siteMetadata.siteUrl.replace(/^https?:\/\//, "")}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
