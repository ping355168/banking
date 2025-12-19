// Next.js 的型別：設定網頁標題、描述用
import type { Metadata } from "next";

// 從 Google Fonts 載入 Geist 字體
import { Noto_Sans_TC } from "next/font/google";

// 全站共用的 CSS
import "./globals.css";

// 載入 Noto Sans TC（中文字體）
const noto = Noto_Sans_TC({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-noto",
});

// 設定整個網站的基本資訊
export const metadata: Metadata = {
  title: "Horizon",
  description: "Horizon 是個適用於所有人的現代化銀行平台。",
  icons:{
    icon:'/icons/logo.svg'
  }
};

// RootLayout：整個網站最外層
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className={`${noto.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
