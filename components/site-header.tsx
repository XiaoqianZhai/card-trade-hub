"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/logo";
import MemberPicker from "@/components/member-picker";

function NavIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="nav-icon"
    >
      {children}
    </svg>
  );
}

const NAV_LINKS = [
  {
    href: "/",
    label: "Trades",
    icon: (
      <NavIcon>
        <path d="M4 8h12m0 0-3-3m3 3-3 3" />
        <path d="M20 16H8m0 0 3-3m-3 3 3 3" />
      </NavIcon>
    ),
  },
  {
    href: "/cards",
    label: "Cards",
    icon: (
      <NavIcon>
        <rect x="4" y="5" width="16" height="14" rx="2.5" />
        <polygon
          points="12,8.8 12.91,11.35 15.61,11.44 13.47,13.08 14.23,15.67 12,14.15 9.77,15.67 10.53,13.08 8.39,11.44 11.09,11.35"
          fill="currentColor"
          stroke="none"
        />
      </NavIcon>
    ),
  },
  {
    href: "/market",
    label: "Market",
    icon: (
      <NavIcon>
        <path d="M4 17l5-5 3 3 7-7" />
        <path d="M15.5 8H19v3.5" />
      </NavIcon>
    ),
  },
  {
    href: "/meetups",
    label: "Meetups",
    icon: (
      <NavIcon>
        <rect x="4" y="6" width="16" height="14" rx="2.5" />
        <path d="M8 3.5V7m8-3.5V7M4 11h16" />
      </NavIcon>
    ),
  },
  {
    href: "/members",
    label: "Members",
    icon: (
      <NavIcon>
        <circle cx="9" cy="9" r="3" />
        <path d="M4 19c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5" />
        <circle cx="16.5" cy="9.5" r="2.4" />
        <path d="M16.5 14.5c2.4 0 4.5 1.4 4.5 3.8" />
      </NavIcon>
    ),
  },
];

export default function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <Link href="/" className="logo-lockup" aria-label="Card Trade Hub home">
        <Logo />
        <span className="site-logo">Card Trade Hub</span>
      </Link>

      <form className="nav-search" action="/cards" method="get" role="search">
        <input
          type="search"
          name="q"
          placeholder="Search cards…"
          aria-label="Search cards by name"
        />
      </form>

      <MemberPicker />

      <nav className="site-nav" aria-label="Main">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={isActive(link.href) ? "active" : ""}
            aria-current={isActive(link.href) ? "page" : undefined}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
