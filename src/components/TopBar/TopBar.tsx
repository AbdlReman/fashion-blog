"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Language } from "@/src/types/post";
import styles from "./TopBar.module.css";

const translations = {
  en: { blog: "Blog", contact: "Contact" },
  es: { blog: "Blog", contact: "Contacto" },
  ar: { blog: "المدونة", contact: "اتصل بنا" },
};

function getLang(pathname: string): Language {
  if (pathname.startsWith("/es/") || pathname === "/es") return "es";
  if (pathname.startsWith("/ar/") || pathname === "/ar") return "ar";
  return "en";
}

function getLink(path: string, lang: Language): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return lang === "en" ? p : `/${lang}${p}`;
}

function formatDate(lang: Language): string {
  const now = new Date();
  const locale = lang === "es" ? "es-ES" : lang === "ar" ? "ar-AE" : "en-US";
  return now.toLocaleDateString(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function TopBar() {
  const pathname = usePathname();
  const lang = getLang(pathname);
  const t = translations[lang];

  return (
    <div className={styles.topBar}>
      <div className={styles.container}>
        <p className={styles.date}>{formatDate(lang)}</p>
        <nav className={styles.links}>
          <Link href={getLink("/blog", lang)} className={styles.link}>
            {t.blog}
          </Link>
          <Link href={getLink("/contact", lang)} className={styles.link}>
            {t.contact}
          </Link>
        </nav>
      </div>
    </div>
  );
}
