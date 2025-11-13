import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Library - Personal Book Collection",
  description: "Discover, organize, and cherish your personal book collection with elegant bookstore-inspired design",
  keywords: ["books", "library", "collection", "reading", "bookstore"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
