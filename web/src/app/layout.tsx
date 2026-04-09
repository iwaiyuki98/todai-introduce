import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GA_ID = "G-94JYCCNPGX";

export const metadata: Metadata = {
  title: "東大交換留学ナビ | USTEP条件フィルター",
  description:
    "東京大学の交換留学（USTEP）プログラムを学部・学年・地域・語学スコアで絞り込み。散在する公式情報を一箇所で比較。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
