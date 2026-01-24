"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Language } from "@/src/types/post";
import styles from "./LanguageSwitcher.module.css";

const languages: { code: Language; name: string; nativeName: string; flag: string }[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇦🇪" },
];

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Detect current language from pathname
  const getCurrentLanguage = (): Language => {
    // Check for language prefixes with or without trailing slash
    if (pathname.startsWith("/es/") || pathname === "/es") return "es";
    if (pathname.startsWith("/ar/") || pathname === "/ar") return "ar";
    return "en";
  };

  // Convert pathname to target language
  const getPathForLanguage = (targetLang: Language): string => {
    const currentLang = getCurrentLanguage();
    
    // Get the base path without language prefix
    let basePath = pathname;
    
    // Remove current language prefix if exists
    if (currentLang !== "en") {
      const langPrefix = `/${currentLang}`;
      
      // Check if path starts with language prefix
      if (basePath.startsWith(langPrefix)) {
        // Remove the language prefix
        basePath = basePath.substring(langPrefix.length);
        
        // Handle the remaining path
        // If it's empty or just "/", make it "/"
        if (basePath === "" || basePath === "/") {
          basePath = "/";
        } else if (!basePath.startsWith("/")) {
          // If it doesn't start with /, add it
          basePath = "/" + basePath;
        }
        // If it already starts with /, keep it as is
      }
    }
    
    // Normalize basePath: ensure it starts with /
    if (basePath === "") {
      basePath = "/";
    } else if (!basePath.startsWith("/")) {
      basePath = "/" + basePath;
    }
    
    // If switching to English, return base path
    if (targetLang === "en") {
      return basePath;
    }
    
    // For non-English languages, add language prefix
    // If basePath is just "/", return "/{lang}/"
    // Otherwise return "/{lang}{basePath}"
    if (basePath === "/") {
      return `/${targetLang}/`;
    }
    return `/${targetLang}${basePath}`;
  };

  const currentLang = getCurrentLanguage();
  const currentLanguage = languages.find(lang => lang.code === currentLang) || languages[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLanguageChange = (langCode: Language) => {
    const newPath = getPathForLanguage(langCode);
    setIsOpen(false);
    router.push(newPath);
  };

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <button
        className={styles.dropdownButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Select language"
      >
        <span className={styles.flag}>{currentLanguage.flag}</span>
        <span className={styles.currentLang}>{currentLanguage.code.toUpperCase()}</span>
        <svg
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      
      {isOpen && (
        <div className={styles.dropdownMenu}>
          {languages.map((lang) => {
            const isActive = currentLang === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`${styles.menuItem} ${isActive ? styles.menuItemActive : ""}`}
                aria-selected={isActive}
              >
                <span className={styles.menuFlag}>{lang.flag}</span>
                <span className={styles.menuText}>
                  <span className={styles.menuNativeName}>{lang.nativeName}</span>
                  <span className={styles.menuEnglishName}>{lang.name}</span>
                </span>
                {isActive && (
                  <svg
                    className={styles.checkIcon}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13 4L6 11L3 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
