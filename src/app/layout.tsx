import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Abhimanyu Kumar | Generative AI & Full Stack Developer",
    template: "%s | Abhimanyu Kumar",
  },
  description:
    "Abhimanyu Kumar is a Generative AI and Full Stack Developer specializing in RAG systems, agentic AI workflows, Next.js, Python, LangChain and intelligent web applications.",
  authors: [{ name: "Abhimanyu Kumar", url: "https://github.com/abhi-webdev/" }],
  creator: "Abhimanyu Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Abhimanyu Kumar | Generative AI & Full Stack Developer",
    description:
      "Abhimanyu Kumar is a Generative AI and Full Stack Developer specializing in RAG systems, agentic AI workflows, Next.js, Python, LangChain and intelligent web applications.",
    siteName: "Abhimanyu Kumar Portfolio",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1F2E7" },
    { media: "(prefers-color-scheme: dark)", color: "#19140E" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const hasResumeFile = fs.existsSync(
    path.join(process.cwd(), "public/resume/Abhimanyu-Kumar-Resume.pdf")
  );

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground selection:bg-primary/35 selection:text-foreground relative flex min-h-full flex-col font-sans">
        <AppProviders hasResumeFile={hasResumeFile}>
          <ScrollProgress />
          <Navbar />
          <div className="relative z-10 flex flex-1 flex-col">{children}</div>
          <Footer />
          <BackToTop />
        </AppProviders>
      </body>
    </html>
  );
}
