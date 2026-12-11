import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-heading",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Card Trade Hub",
  description: "Trade listings, card art ratings and meetups for the local Pokemon TCG community",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <footer>
          Not affiliated with Nintendo or The Pokemon Company. Not affiliated with PSA. PSA
          population and price trend figures are sample data, not real PSA or market data. Card
          images belong to their owners.
        </footer>
      </body>
    </html>
  );
}
