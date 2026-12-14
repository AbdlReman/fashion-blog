"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Language } from "@/src/types/post";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "./Footer.module.css";

const translations = {
  en: {
    description:
      "Your destination for the latest fashion and jewelry trends from USA and UAE. Discover timeless elegance and modern style.",
    quickLinks: "Quick Links",
    home: "Home",
    blog: "Blog",
    fashion: "Fashion",
    contact: "Contact",
    categories: "Categories",
    usaTrends: "USA Fashion",
    uaeTrends: "UAE Fashion",
    contactUs: "Contact Us",
    sendMessage: "Send us a message",
    copyright: "All rights reserved.",
    designedBy: "Design by",
  },
  es: {
    description:
      "Tu destino para las últimas tendencias de moda y joyería de USA y UAE. Descubre elegancia atemporal y estilo moderno.",
    quickLinks: "Enlaces rápidos",
    home: "Inicio",
    blog: "Blog",
    fashion: "Moda",
    contact: "Contacto",
    categories: "Categorías",
    usaTrends: "Moda USA",
    uaeTrends: "Moda UAE",
    contactUs: "Contáctanos",
    sendMessage: "Envíanos un mensaje",
    copyright: "Todos los derechos reservados.",
    designedBy: "Diseñado por",
  },
  ar: {
    description:
      "وجهتك لأحدث اتجاهات الموضة والمجوهرات من الولايات المتحدة والإمارات. اكتشف الأناقة الخالدة والأسلوب العصري.",
    quickLinks: "روابط سريعة",
    home: "الرئيسية",
    blog: "المدونة",
    fashion: "الموضة",
    contact: "اتصل بنا",
    categories: "الفئات",
    usaTrends: "موضة الولايات المتحدة",
    uaeTrends: "موضة الإمارات",
    contactUs: "تواصل معنا",
    sendMessage: "أرسل لنا رسالة",
    copyright: "جميع الحقوق محفوظة.",
    designedBy: "تصميم بواسطة",
  },
};

function getCurrentLanguage(pathname: string): Language {
  if (pathname.startsWith("/es/") || pathname === "/es") return "es";
  if (pathname.startsWith("/ar/") || pathname === "/ar") return "ar";
  return "en";
}

function getLink(path: string, lang: Language): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return cleanPath;
  return `/${lang}${cleanPath}`;
}

function getHomeLink(lang: Language): string {
  return lang === "en" ? "/" : `/${lang}/`;
}

export default function Footer() {
  const pathname = usePathname();
  const lang = getCurrentLanguage(pathname);
  const t = translations[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <Link href={getHomeLink(lang)} className={styles.logo}>
              <Image
                src="/assets/images/logo.png"
                alt={siteMetadata.siteName}
                width={200}
                height={80}
                className={styles.logoImage}
              />
            </Link>
            <p className={styles.footerDescription}>{t.description}</p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSectionTitle}>{t.quickLinks}</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href={getHomeLink(lang)} className={styles.footerLink}>
                  {t.home}
                </Link>
              </li>
              <li>
                <Link href={getLink("/blog", lang)} className={styles.footerLink}>
                  {t.blog}
                </Link>
              </li>
              <li>
                <Link href={getLink("/category/fashion", lang)} className={styles.footerLink}>
                  {t.fashion}
                </Link>
              </li>
              <li>
                <Link href={getLink("/contact", lang)} className={styles.footerLink}>
                  {t.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSectionTitle}>{t.categories}</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href={getLink("/category/usa-fashion", lang)} className={styles.footerLink}>
                  {t.usaTrends}
                </Link>
              </li>
              <li>
                <Link href={getLink("/category/uae-fashion", lang)} className={styles.footerLink}>
                  {t.uaeTrends}
                </Link>
              </li>
              <li>
                <Link href={getLink("/category/fashion", lang)} className={styles.footerLink}>
                  {t.fashion}
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerSectionTitle}>{t.contactUs}</h4>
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
                <Link href={getLink("/contact", lang)} className={styles.footerLink}>
                  {t.sendMessage}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} {siteMetadata.siteName}. {t.copyright}
          </p>
          <p className={styles.brand}>
            <a href={siteMetadata.siteUrl} className={styles.brandLink}>
              {siteMetadata.siteUrl.replace(/^https?:\/\//, "")}
            </a>
          </p>
          <p className={styles.credit}>
            {t.designedBy}{" "}
            <a
              href="https://devtyx.com"
              className={styles.creditLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              DEVTYX
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
