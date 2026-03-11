import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { person } from "@/lib/site";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${person.name} | ${person.headline}`,
  description: person.summaryWithMetrics,
  openGraph: {
    title: `${person.name} | ${person.headline}`,
    description: person.summaryWithMetrics,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
