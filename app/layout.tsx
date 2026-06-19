import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spotlight T2 — Asset Management Portal",
  description: "AB InBev Carriers Asset Management Super Admin Console",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
