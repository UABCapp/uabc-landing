import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import "@/components/mirage-landing/landing.css";

export const metadata: Metadata = {
  title: "UABC.app",
  icons: { icon: { url: "/uabc-icon-green.svg", type: "image/svg+xml" } },
  description: "App estudiantil de campus. No es un producto oficial de la UABC.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
