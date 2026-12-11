import Link from "next/link";
import MemberPicker from "@/components/member-picker";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        Card Trade Hub
      </Link>
      <nav className="site-nav">
        <Link href="/">Trades</Link>
        <Link href="/cards">Cards</Link>
        <Link href="/meetups">Meetups</Link>
      </nav>
      <MemberPicker />
    </header>
  );
}
