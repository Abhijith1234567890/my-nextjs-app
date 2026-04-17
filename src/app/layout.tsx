import "./globals.css";
import type { Metadata } from "next";
import Footer from "../app/components/Footer";
import Header from "../app/components/Header";

export const metadata: Metadata = {
  title: "Blog App",
  description: "Next.js Routing Assignment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Header />
        <main className="min-h-screen p-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
