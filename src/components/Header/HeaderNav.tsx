"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Language } from "@/src/types/post";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import styles from "./Header.module.css";

const translations = {
  en: {
    home: "Home",
    blog: "Blog",
    fashion: "Fashion",
    contact: "Contact",
  },
  es: {
    home: "Inicio",
    blog: "Blog",
    fashion: "Moda",
    contact: "Contacto",
  },
  ar: {
    home: "الرئيسية",
    blog: "المدونة",
    fashion: "الموضة",
    contact: "اتصل بنا",
  },
};

interface HeaderNavProps {
  isMobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
}

export default function HeaderNav({ isMobileMenuOpen = false, onCloseMobileMenu }: HeaderNavProps) {
  const pathname = usePathname();

  // Detect current language from pathname
  const getCurrentLanguage = (): Language => {
    if (pathname.startsWith("/es/") || pathname === "/es") return "es";
    if (pathname.startsWith("/ar/") || pathname === "/ar") return "ar";
    return "en";
  };

  // Get base path (without language prefix)
  const getBasePath = (): string => {
    if (pathname.startsWith("/es/")) return pathname.replace("/es", "");
    if (pathname.startsWith("/ar/")) return pathname.replace("/ar", "");
    return pathname;
  };

  // Get language-aware link
  const getLink = (path: string): string => {
    const lang = getCurrentLanguage();
    // Ensure path starts with /
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    if (lang === "en") return cleanPath;
    return `/${lang}${cleanPath}`;
  };

  const lang = getCurrentLanguage();
  const t = translations[lang];

  const handleLinkClick = () => {
    if (onCloseMobileMenu) {
      onCloseMobileMenu();
    }
  };

  return (
    <div className={`${styles.navContainer} ${isMobileMenuOpen ? styles.navOpen : ""}`}>
      <nav className={styles.nav}>
        <Link href={getLink("/")} className={styles.navLink} onClick={handleLinkClick}>
          {t.home}
        </Link>
        <Link href={getLink("/blog")} className={styles.navLink} onClick={handleLinkClick}>
          {t.blog}
        </Link>
        <Link href={getLink("/category/fashion")} className={styles.navLink} onClick={handleLinkClick}>
          {t.fashion}
        </Link>
        <Link href={getLink("/contact")} className={styles.navLink} onClick={handleLinkClick}>
          {t.contact}
        </Link>
      </nav>
      <div className={styles.desktopLanguageSwitcher}>
        <LanguageSwitcher />
      </div>
    </div>
  );
}
