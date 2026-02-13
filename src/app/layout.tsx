import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "G-SHOCK GA-110",
  description: "Toughness Redefined. Experience the absolute toughness of the GA-110.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-casio-bg text-foreground`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
