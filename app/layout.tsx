import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Zen_Kaku_Gothic_New } from "next/font/google";
import { logo, site } from "@/lib/site";
import "./globals.css";

/**
 * 本文・見出しともに Zen Kaku Gothic New。
 * 日本語の可読性を優先しつつ、少し人の手の感じが残る書体を選んでいる。
 * subsets に "japanese" は指定できないが、和文の unicode-range も self-host されるため
 * 日本語は表示される（先読みされるのはラテンのみ）。
 */
const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}｜${site.tagline}`,
    template: `%s｜${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "tonaribito",
    "Design Engineer",
    "UIデザイン",
    "UXデザイン",
    "Webサイト制作",
    "Webサービス",
    "プロトタイプ",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    title: `${site.name}｜${site.tagline}`,
    description: site.description,
    images: [
      {
        url: logo.horizontal.src,
        width: logo.horizontal.width,
        height: logo.horizontal.height,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}｜${site.tagline}`,
    description: site.description,
    images: [logo.horizontal.src],
  },
  icons: {
    icon: [{ url: logo.vertical.src, type: "image/png" }],
    apple: [{ url: logo.vertical.src }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `${site.name}｜${site.tagline}`,
  inLanguage: "ja",
  description: site.description,
  mainEntity: {
    "@type": "Organization",
    name: site.name,
    description: site.description,
    logo: `${site.url}${logo.vertical.src}`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className={`${zenKaku.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* JS 無効時にスクロール演出で本文が隠れないようにする */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-ink focus:shadow-lift"
        >
          本文へスキップ
        </a>

        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
