import type { Metadata } from "next";
import localFont from "next/font/local";
import data from "@/data/data.json";
import "./globals.css";
import "./property-design.css";
import "./home-layout.css";
import "./inner-pages.css";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import PageMotion from "@/components/common/PageMotion";

const displayFont = localFont({
  src: "../public/fonts/forma/instrument-serif.woff2",
  weight: "400",
  display: "swap",
  variable: "--site-display",
});
const headingFont = localFont({
  src: "../public/fonts/forma/space-grotesk.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--site-heading",
});
const bodyFont = localFont({
  src: "../public/fonts/forma/dm-sans.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--site-body",
});

const metadataData = data.common.Metadata;
const headerData = data.common.Header.variants.RealEstateHeader1;
const footerData = data.common.Footer.variants.RealEstateFooter1;

export const metadata: Metadata = {
  title: metadataData.title,
  description: metadataData.description,
  icons: {
    icon: { url: "/images/brand-icon.webp", type: "image/webp", sizes: "512x512" },
    apple: { url: "/images/brand-icon.webp", type: "image/webp", sizes: "512x512" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={metadataData.language}
      className={`${headingFont.variable} ${bodyFont.variable} ${displayFont.variable}`}
    >
      <body className="antialiased leading-[1.6] flex min-h-screen flex-col">
        <a className="site-skip-link" href="#main-content">Skip to content</a>
        <Header data={headerData} />
        <PageMotion>{children}</PageMotion>
        <Footer data={footerData} />
      </body>
    </html>
  );
}

