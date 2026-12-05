import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/motion/PageTransition";
import { ThemedWebGLBackdropLoader } from "@/components/three/ThemedWebGLBackdropLoader";
import { createMetadata } from "@/lib/seo";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = createMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="mission-control"
      className={`${orbitron.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="relative flex min-h-full flex-col bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <ThemeProvider>
          <ThemedWebGLBackdropLoader />
          <SiteHeader />
          <main id="main-content" className="relative z-10 flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <div className="relative z-10">
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
