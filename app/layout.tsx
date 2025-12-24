import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrintVibe - Design. Print. Delivered.",
  description: "Online print and design service for entrepreneurs, creators, and small businesses in Kerala. Business cards, posters, stickers, packaging & more.",
  keywords: "printing kochi, online printing kerala, business cards, posters, stickers, graphic design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
