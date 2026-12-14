import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AwwwardsEffects } from "@/components/awwwards-effects";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Loader } from "@/components/loader";
import { ScrollProgress } from "@/components/scroll-progress";
import { CommandPalette } from "@/components/command-palette";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parv Modi — Full-Stack MERN Developer",
  description: "Parv Modi is a full-stack MERN developer in Bhopal, India, building production web apps with React, Next.js, Node.js and MongoDB.",
  openGraph: {
    title: "Parv Modi — Full-Stack MERN Developer",
    description: "Projects, experience and live GitHub activity.",
    images: ["/parv.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <Loader />
            <ScrollProgress />
            <AwwwardsEffects />
            <CommandPalette />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}

