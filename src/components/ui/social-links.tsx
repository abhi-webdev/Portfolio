"use client";

import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Tooltip } from "@/components/ui/tooltip";
import { socialsData } from "@/data/socials";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/portfolio";

interface SocialLinksProps {
  className?: string;
  size?: "sm" | "md";
  tone?: "dark" | "light";
}

function getPlatformIcon(platform: SocialLink["platform"]) {
  switch (platform) {
    case "github":
      return <GitHubIcon className="h-4 w-4" aria-hidden="true" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" aria-hidden="true" />;
    case "email":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

/**
 * Circular social icon buttons with tooltips, magnetic hover, and rich-black/orange tokens.
 */
export function SocialLinks({ className, size = "md", tone = "dark" }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {socialsData.map((social) => (
        <Tooltip key={social.platform} content={`${social.label}: ${social.handle}`}>
          <MagneticButton strength={0.18}>
            <a
              href={social.href}
              target={social.platform === "email" ? undefined : "_blank"}
              rel={social.platform === "email" ? undefined : "noreferrer"}
              aria-label={`${social.label} (${social.handle})`}
              className={cn(
                "inline-flex items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5",
                tone === "dark"
                  ? "border-surface-dark bg-surface-dark hover:border-primary hover:bg-primary hover:text-primary-foreground text-[#F1F2E7]"
                  : "hover:border-primary hover:bg-primary hover:text-primary-foreground border-white/15 bg-white/10 text-[#F1F2E7]",
                size === "sm" ? "h-9 w-9" : "h-10 w-10"
              )}
            >
              {getPlatformIcon(social.platform)}
            </a>
          </MagneticButton>
        </Tooltip>
      ))}
    </div>
  );
}
