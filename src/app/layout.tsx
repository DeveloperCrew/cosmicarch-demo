import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/data/site";
import { ProjectModal } from "@/components/ui/ProjectModal/ProjectModal";
import "./globals.css";

const switzer = localFont({
  src: [
    { path: "../fonts/switzer-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/switzer-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-switzer",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Architecture and interiors`,
  description: siteConfig.description,
};

export const viewport: Viewport = {
  themeColor: "#ede8e1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={switzer.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <ProjectModal />
      </body>
    </html>
  );
}
