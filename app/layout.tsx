import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sekiguchi Nori | Business-use nori supplier",
  description:
    "Sekiguchi Nori supplies, processes, manufactures, and wholesales nori products for retail, foodservice, and corporate customers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
