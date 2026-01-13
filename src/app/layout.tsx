import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hilya Busana",
  description: "Family Clothing Store",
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
