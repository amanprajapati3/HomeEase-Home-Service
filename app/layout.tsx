import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Layout/header/Header";
import Footer from "./components/Layout/footer/Footer";
import SmoothScroll from "./components/common/SmoothScroll";

export const metadata: Metadata = {
  title: "HomeEase | Trusted Home Services",
  description: "Professional home services at your doorstep. Fast, reliable and affordable.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans text-[#173c69]">
        <SmoothScroll/>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
