import type { Metadata } from "next";
import { Syne, Fira_Code, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-fira",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Claude Code 实战案例分享",
  description: "从需求分析到代码实现，完整展示 Claude Code 在报表平台开发中的应用",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${syne.variable} ${firaCode.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-full flex flex-col antialiased noise">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
