import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "SNKRBASE | スニーカー情報メディア",
    template: "%s | SNKRBASE",
  },
  description:
    "SNKRBASEは、スニーカー好きのためのメディアサイトです。最新モデル情報、おすすめスニーカー、購入ガイドなど、スニーカーにまつわる情報を幅広く発信しています。",
  keywords: ["スニーカー", "Nike", "Adidas", "New Balance", "スニーカー情報", "おすすめスニーカー"],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "SNKRBASE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-gray-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
