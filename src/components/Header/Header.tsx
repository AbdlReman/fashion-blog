"use client";

import { useState } from "react";
import HeaderNav from "./HeaderNav";
import LogoLink from "./LogoLink";
import TopBar from "../TopBar/TopBar";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import styles from "./Header.module.css";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <TopBar />
      <header className={styles.header}>
        <div className={styles.container}>
          <LogoLink />
          <div className={styles.mobileControls}>
            <div className={styles.mobileLanguageSwitcher}>
              <LanguageSwitcher />
            </div>
            <button
              className={styles.mobileMenuToggle}
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className={styles.hamburger}>
                <span className={`${styles.line} ${isMobileMenuOpen ? styles.line1Open : ""}`}></span>
                <span className={`${styles.line} ${isMobileMenuOpen ? styles.line2Open : ""}`}></span>
                <span className={`${styles.line} ${isMobileMenuOpen ? styles.line3Open : ""}`}></span>
              </span>
            </button>
          </div>
          <HeaderNav isMobileMenuOpen={isMobileMenuOpen} onCloseMobileMenu={() => setIsMobileMenuOpen(false)} />
        </div>
      </header>
    </>
  );
}
