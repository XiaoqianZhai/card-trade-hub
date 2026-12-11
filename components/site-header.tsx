"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/logo";
import MemberPicker from "@/components/member-picker";

const NAV_LINKS = [
  { href: "/", label: "Trades" },
  { href: "/cards", label: "Cards" },
  { href: "/market", label: "Market" },
  { href: "/meetups", label: "Meetups" },
  { href: "/members", label: "Members" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link href="/" className="logo-lockup" aria-label="Card Trade Hub home">
        <Logo />
        <span className="site-logo">Card Trade Hub</span>
      </Link>

      <nav className="site-nav" aria-label="Main">
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} className={isActive(link.href) ? "active" : ""} aria-current={isActive(link.href) ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>

      <form className="nav-search" action="/cards" method="get" role="search">
        <input
          type="search"
          name="q"
          placeholder="Search cards…"
          aria-label="Search cards by name"
        />
      </form>

      <MemberPicker />

      <button
        type="button"
        className="nav-burger"
        aria-expanded={menuOpen}
        aria-controls="nav-mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          {menuOpen ? (
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          )}
        </svg>
      </button>

      {menuOpen && (
        <nav id="nav-mobile-menu" className="nav-mobile" aria-label="Mobile">
          <form className="nav-search" action="/cards" method="get" role="search" onSubmit={closeMenu}>
            <input type="search" name="q" placeholder="Search cards…" aria-label="Search cards by name" />
          </form>
          <div className="site-nav">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(link.href) ? "active" : ""}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
