import type { Metadata } from "next";
import "./globals.css";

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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
