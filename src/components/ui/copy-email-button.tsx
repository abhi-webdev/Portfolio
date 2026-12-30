"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

/**
 * Accessible copy-to-clipboard button for Abhimanyu Kumar's email address.
 */
export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      className={cn(
        "border-surface-dark/20 bg-surface-dark hover:bg-surface-dark-elevated inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F1F2E7] transition-colors",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="text-primary h-3.5 w-3.5" aria-hidden="true" />
          <span role="status" aria-live="polite">
            Copied!
          </span>
        </>
      ) : (
        <>
          <Copy className="text-primary h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
