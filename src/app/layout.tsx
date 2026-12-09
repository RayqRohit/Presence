import type { Metadata } from "next";
import localFont from "next/font/local";
import ScrollIndicator from "@/components/ScrollIndicator";
import "./globals.css";

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rohit Kumar — Minimal Personal Portfolio",
  description:
    "Personal portfolio of Rohit Kumar. Web Designer, Music Artist & Photographer.",
  icons: {
    icon: "/images/vNTpC54tAMX1qyqFOcFM30s417f5.webp",
  },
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
