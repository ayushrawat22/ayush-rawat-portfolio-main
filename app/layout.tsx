import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

import { CommandMenu } from "@/components/CommandMenu";
import Nav from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ayush-rawat-portfolio.netlify.app"),
  title: "Ayush Rawat | Portfolio",
  description: "Portfolio of Ayush Rawat, a backend software engineer working with AWS Lambda, Node.js and MySQL.",
  keywords: ["Ayush Rawat", "Portfolio", "Backend Engineer", "AWS Lambda", "Node.js", "MySQL", "Software Engineer"],
  authors: [{ name: "Ayush Rawat" }],
  openGraph: {
    title: "Ayush Rawat | Portfolio",
    description: "Backend engineer: AWS Lambda, Node.js, MySQL.",
    url: "https://ayush-rawat-portfolio.netlify.app",
    siteName: "Ayush Rawat Portfolio",
    images: [
      {
        url: "/assets/profile.jpeg",
        width: 1200,
        height: 630,
        alt: "Ayush Rawat Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Rawat | Portfolio",
    description: "Backend engineer: AWS Lambda, Node.js, MySQL.",
    images: ["/assets/profile.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} antialiased`}
        suppressHydrationWarning
      >
        <SmoothScroll>
          <Nav />
          <CommandMenu />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
