import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata = {
  title: "Fortune Cosmos | Distinctive Homes & Estate Properties",
  description:
    "Fortune Cosmos curates a portfolio of distinctive homes, vineyard estates and waterfront residences. Explore listings, schedule a private tour, and work with our advisory team.",
  keywords: [
    "real estate",
    "luxury homes",
    "estate properties",
    "Fortune Cosmos",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body className="min-h-screen antialiased">
        <SmoothScrollProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}