import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SupportChat from "@/components/support-chat";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Card Trade Hub",
  description: "Trade listings, card art ratings and meetups for the local Pokemon TCG community",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <footer>
          Not affiliated with Nintendo or The Pokemon Company. Not affiliated with PSA. PSA
          population and price trend figures are sample data, not real PSA or market data. Card
          images belong to their owners.
        </footer>
        <SupportChat />
      </body>
    </html>
  );
}
