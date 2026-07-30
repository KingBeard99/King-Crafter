import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "King Crafter by Birr",
  description: "Personal Craft Manager for Albion Online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}