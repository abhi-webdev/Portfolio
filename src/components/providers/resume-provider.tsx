"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ResumeModal } from "@/components/modals/ResumeModal";

interface ResumeContextValue {
  hasResumeFile: boolean;
  resumeUrl: string;
  openResumeModal: () => void;
  closeResumeModal: () => void;
}

const ResumeContext = createContext<ResumeContextValue>({
  hasResumeFile: false,
  resumeUrl: "/resume/Abhimanyu-Kumar-Resume.pdf",
  openResumeModal: () => {},
  closeResumeModal: () => {},
});

export function useResume() {
  return useContext(ResumeContext);
}

interface ResumeProviderProps {
  children: ReactNode;
  hasResumeFile: boolean;
  resumeUrl?: string;
}

/**
 * Provides global ResumeModal state while keeping resume file existence synced from the server.
 */
export function ResumeProvider({
  children,
  hasResumeFile,
  resumeUrl = "/resume/Abhimanyu-Kumar-Resume.pdf",
}: ResumeProviderProps) {
  const [open, setOpen] = useState(false);

  return (
    <ResumeContext.Provider
      value={{
        hasResumeFile,
        resumeUrl,
        openResumeModal: () => setOpen(true),
        closeResumeModal: () => setOpen(false),
      }}
    >
      {children}
      <ResumeModal
        open={open}
        onClose={() => setOpen(false)}
        hasResumeFile={hasResumeFile}
        resumeUrl={resumeUrl}
      />
    </ResumeContext.Provider>
  );
}
