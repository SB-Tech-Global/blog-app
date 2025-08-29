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
  title: "NTGEN1 Blogs | Future-Driven Insights & Stories",
  description: "Explore thought-provoking articles, insights, and stories on technology, innovation, and modern life. NTGEN1 Blogs – where the next generation shares their voice.",
  keywords: [
    "NTGEN1 Blogs",
    "tech blog",
    "next-gen stories",
    "innovation",
    "technology",
    "future trends",
    "digital lifestyle",
    "blogging platform",
  ],
  authors: [
    { name: "NTGEN1", url: "https://blogs.ntgen1.in" }
  ],
  creator: "NTGEN1",
  publisher: "NTGEN1",
  metadataBase: new URL("https://blogs.ntgen1.in"),
  openGraph: {
    title: "NTGEN1 Blogs | Future-Driven Insights & Stories",
    description: "Read the latest blogs about technology, digital culture, and future trends.",
    url: "https://blogs.ntgen1.in",
    siteName: "NTGEN1 Blogs",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://blogs.ntgen1.in/og-image.jpg", // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "NTGEN1 Blogs – Cover Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NTGEN1 Blogs | Future-Driven Insights & Stories",
    description: "Explore thought-provoking articles on tech, trends, and modern life by NTGEN1.",
    creator: "@blogs_ntgen1", // Replace with your Twitter handle if available
    images: ["https://ntgen1.com/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  themeColor: "#ffffff",
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
