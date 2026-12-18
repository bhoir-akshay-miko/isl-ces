import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const body = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const display = localFont({
  variable: "--font-gothic-no60",
  src: "../assets/fonts/gothic-no60.woff2",
  weight: "400",
  display: "block",
});

export const metadata: Metadata = {
  title: "Inner Sky Labs at CES 2027",
  description:
    "Perception, action and safety models for machines that work in the real world, with Kavach checking every action before a machine moves.",
};

export const viewport: Viewport = {
  themeColor: "#0a0e0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
