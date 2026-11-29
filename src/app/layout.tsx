import type { Metadata } from "next";
import "./globals.css";
import { getPortfolioData } from "@/lib/content-store";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPortfolioData();
  const { seo, siteName } = data.settings;
  return {
    title: seo.title || siteName,
    description: seo.description,
    openGraph: {
      title: seo.title || siteName,
      description: seo.description,
      images: [{ url: seo.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title || siteName,
      description: seo.description,
      images: [seo.ogImage],
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-paper text-ink selection:bg-accent selection:text-white">
        {/* Subtle Film Grain Noise Overlay */}
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
