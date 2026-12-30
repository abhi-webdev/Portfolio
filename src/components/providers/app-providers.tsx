"use client";

import type { ReactNode } from "react";
import { ResumeProvider } from "@/components/providers/resume-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

interface AppProvidersProps {
  children: ReactNode;
  hasResumeFile: boolean;
}

/**
 * Combines global theming, smooth scrolling, and accessible Resume modal providers.
 */
export function AppProviders({ children, hasResumeFile }: AppProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <SmoothScrollProvider>
        <ResumeProvider hasResumeFile={hasResumeFile}>{children}</ResumeProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
