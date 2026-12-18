import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { ThingCursor } from "@/components/thing-cursor";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio — HR Systems, Operations & Technical Builds",
  description:
    "HR operations and talent systems portfolio: ATS/HRIS implementation, workflow optimization, data governance, API integrations, and Cadence Metadata Hub.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} bg-foreground h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <ThingCursor />
      </body>
    </html>
  );
}
