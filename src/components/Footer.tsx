import { Check, Mail } from "lucide-react";
import { siteConfig } from "../config";
import { useEmailCopy } from "../hooks/useEmailCopy";
import type { LegalDocType } from "./LegalModal";

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const mailtoHref = `mailto:${siteConfig.contactEmail}?subject=Outbound%20Pipeline%20Inquiry`;
  const { copied, triggerCopy } = useEmailCopy(siteConfig.contactEmail, 2500);

  return (
    <footer className="border-t border-[#E4E4E7] bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <span className="font-semibold tracking-[0.14em] text-xs text-[#09090B] uppercase">
            {siteConfig.companyName.toUpperCase()}
          </span>
          <span className="hidden text-[#D4D4D8] sm:inline" aria-hidden="true">
            /
          </span>
          <p className="text-xs text-[#52525B]">
            &copy; {siteConfig.copyrightYear} {siteConfig.companyName}. All
            rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#52525B]">
          <a
            href={mailtoHref}
            onClick={triggerCopy}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B] transition-colors hover:text-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] rounded-sm px-1 py-0.5"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#10B981]" strokeWidth={2.5} />
                <span className="text-[#10B981]">
                  {siteConfig.contactEmail} (Copied)
                </span>
              </>
            ) : (
              <>
                <Mail className="h-3 w-3" strokeWidth={1.75} />
                <span>{siteConfig.contactEmail}</span>
              </>
            )}
          </a>

          <button
            type="button"
            onClick={() => onOpenLegal("privacy")}
            className="cursor-pointer transition-colors hover:text-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] rounded-sm px-1 py-0.5"
          >
            Privacy Policy
          </button>

          <button
            type="button"
            onClick={() => onOpenLegal("terms")}
            className="cursor-pointer transition-colors hover:text-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] rounded-sm px-1 py-0.5"
          >
            Terms
          </button>
        </div>
      </div>
    </footer>
  );
}
