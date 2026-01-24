import Link from "next/link";
import Image from "next/image";
import HeaderNav from "./HeaderNav";
import LogoLink from "./LogoLink";
import TopBar from "../TopBar/TopBar";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <>
      <TopBar />
      <header className={styles.header}>
        <div className={styles.container}>
          <LogoLink />
          <HeaderNav />
        </div>
      </header>
    </>
  );
}
