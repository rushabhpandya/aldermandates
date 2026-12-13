import { Check, Copy } from "lucide-react";
import { siteConfig } from "../config";
import type { LegalDocType } from "./LegalModal";

interface FooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ copied, onCopyEmail, onOpenLegal }: FooterProps) {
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
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#52525B] transition-colors hover:text-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] rounded-sm px-1 py-0.5"
            title="Copy email address"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#10B981]" strokeWidth={2.5} />
                <span className="text-[#10B981]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" strokeWidth={1.75} />
                <span>{siteConfig.contactEmail}</span>
              </>
            )}
          </button>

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
