"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { person } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.scss";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export const Header = () => {
  const pathname = usePathname() ?? "";

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.name}>
        {person.name}
      </Link>
      <nav aria-label="Main">
        {LINKS.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>
            {label}
          </Link>
        ))}
        <a href={`mailto:${person.email}`}>Contact</a>
        <ThemeToggle />
      </nav>
    </header>
  );
};
