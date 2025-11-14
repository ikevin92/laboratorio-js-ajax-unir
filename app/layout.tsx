import Footer from "@/components/Footer";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laboratorio JS + AJAX",
  description: "Laboratorio de JavaScript y AJAX con Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-slate-100">
        {children}
        <Footer />
      </body>
    </html>
  );
}
