import type { Metadata } from "next";
import localFont from "next/font/local";
import ScrollIndicator from "@/components/ScrollIndicator";
import "./globals.css";

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
  preload: true,
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Adrian Blake | Portfolio",
  description:
    "Personal portfolio of Adrian Blake. Designing and building fast web products, clean interfaces, and digital experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f9f9f9] text-black selection:bg-black/15 selection:text-black">
        {children}
        <ScrollIndicator />
      </body>
    </html>
  );
}
