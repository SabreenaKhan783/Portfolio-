import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import IntroLoader from "@/components/animations/IntroLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sabreena-khan.vercel.app"),
  title: {
    default: "Sabreena Khan | MERN Stack Developer & UI/UX Designer",
    template: "%s | Sabreena Khan",
  },
  description:
    "Portfolio of Sabreena Khan — MERN Stack Developer and UI/UX Designer crafting modern, responsive, scalable digital experiences with React, Next.js, Node.js, Express, and MongoDB.",
  keywords: [
    "MERN Stack Developer",
    "UI/UX Designer",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Sabreena Khan",
  ],
  authors: [{ name: "Sabreena Khan" }],
  openGraph: {
    type: "website",
    title: "Sabreena Khan | MERN Stack Developer & UI/UX Designer",
    description:
      "I build modern digital experiences where thoughtful design meets powerful development.",
    url: "https://sabreena-khan.vercel.app",
    siteName: "Sabreena Khan Portfolio",
    images: [{ url: "/me%20Ai.jpg", width: 600, height: 600, alt: "Sabreena Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabreena Khan | MERN Stack Developer & UI/UX Designer",
    description:
      "I build modern digital experiences where thoughtful design meets powerful development.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${space.variable} ${inter.variable} ${jetbrains.variable} noise bg-ink font-sans text-slate-200 antialiased`}
      >
        <IntroLoader />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
