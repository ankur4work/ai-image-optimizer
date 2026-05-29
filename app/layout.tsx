import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ALT AI Image Optimizer – AI-Powered SEO Alt Text for Shopify",
  description:
    "Automatically generate descriptive, keyword-rich alt text for your Shopify store images using AI. Boost SEO rankings, improve accessibility, and grow organic traffic.",
  keywords: "shopify image optimizer, alt text generator, SEO, AI, image optimization",
  openGraph: {
    title: "ALT AI Image Optimizer",
    description: "AI-powered alt text & image optimization for Shopify stores.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
