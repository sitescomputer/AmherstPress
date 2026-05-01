import type { Metadata } from "next";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/lib/constants";
import { ourFileRouter } from "@/app/api/uploadthing/core";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Amherst Press | Old Photo Restoration & Document to Text Services",
    template: "%s | Amherst Press"
  },
  description:
    "Amherst Press restores old photos, colorizes black-and-white images, and converts historical documents, letters, scans, and PDFs into clean digital text.",
  openGraph: {
    title: "Amherst Press",
    description:
      "Old photo restoration, colorization, OCR cleanup, and document-to-text services.",
    url: siteConfig.url,
    siteName: "Amherst Press",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

