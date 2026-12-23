"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/icons/LogoMark";
import { Button } from "@/components/ui/Button/Button";
import { headerCta, navItems, siteConfig } from "@/data/site";
import styles from "./Header.module.css";

const MENU_ID = "mobile-menu";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const headerClass = [styles.header, isOpen ? styles.open : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logo}
          aria-label={`${siteConfig.name} home`}
          onClick={closeMenu}
        >
          <LogoMark className={styles.mark} />
          <span>{siteConfig.name}</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Button href={headerCta.href} className={styles.cta}>
          {headerCta.label}
        </Button>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={MENU_ID}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div id={MENU_ID} className={styles.panel} hidden={!isOpen}>
        <ul className={styles.panelList}>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={styles.panelLink}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button href={headerCta.href} onClick={closeMenu}>
          {headerCta.label}
        </Button>
      </div>
    </header>
  );
}
