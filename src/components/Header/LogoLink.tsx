"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Language } from "@/src/types/post";
import { siteMetadata } from "@/src/lib/siteMetadata";
import styles from "./Header.module.css";

export default function LogoLink() {
  const pathname = usePathname();

  // Detect current language from pathname
  const getCurrentLanguage = (): Language => {
    if (pathname.startsWith("/es/") || pathname === "/es") return "es";
    if (pathname.startsWith("/ar/") || pathname === "/ar") return "ar";
    return "en";
  };

  // Get language-aware home link
  const getHomeLink = (): string => {
    const lang = getCurrentLanguage();
    if (lang === "en") return "/";
    return `/${lang}/`;
  };

  return (
    <Link href={getHomeLink()} className={styles.logo}>
      <Image
        src="/assets/images/logoblack.png"
        alt={siteMetadata.siteName}
        width={200}
        height={80}
        className={styles.logoImage}
        priority
      />
    </Link>
  );
}
