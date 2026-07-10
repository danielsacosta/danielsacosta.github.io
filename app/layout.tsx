import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daniel Santiago — DevOps & Platform Engineering",
  description:
    "A DevOps and platform engineering portfolio by Daniel Santiago Acosta: delivery systems, cloud architecture, observability and security-minded operations.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Daniel Santiago — DevOps & Platform Engineering",
    description:
      "Make complex feel calm. Explore Daniel Santiago's systems, delivery loops and platform work.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Daniel Santiago — DevOps / Platform Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Santiago — DevOps & Platform Engineering",
    description: "Make complex feel calm.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
