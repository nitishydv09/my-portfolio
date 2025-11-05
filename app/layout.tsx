import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";

export const metadata: Metadata = {
  title: "John Doe - Full Stack Developer & UI/UX Enthusiast",
  description:
    "Portfolio of John Doe - A passionate full-stack developer specializing in React, Next.js, and TypeScript. Building modern web applications with clean code and great user experiences.",
  keywords: [
    "John Doe",
    "Full Stack Developer",
    "Rea    ct Developer",
    "Next.js",
    "TypeScript",
    "Web Development",
    "Portfolio",
    "UI/UX",
  ],
  authors: [{ name: "John Doe" }],
  creator: "John Doe",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://johndoe.dev",
    title: "John Doe - Full Stack Developer",

    description:
      "Portfolio showcasing modern web applications built with React, Next.js, and TypeScript.",
    siteName: "John Doe Portfolio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "John Doe Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Doe - Full Stack Developer",
    description:
      "Portfolio showcasing modern web applications built with React, Next.js, and TypeScript.",
    creator: "@johndoe",
    images: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=630&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
