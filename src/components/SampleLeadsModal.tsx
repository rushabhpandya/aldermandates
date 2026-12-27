import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { siteConfig } from "../config";
import { useEmailCopy } from "../hooks/useEmailCopy";

interface SampleLeadsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SampleLeadsModal({ open, onClose }: SampleLeadsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { copied, triggerCopy } = useEmailCopy(siteConfig.contactEmail, 2000);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const subject = "Sample%20leads%20for%20our%20practice";
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${siteConfig.contactEmail}&su=${subject}`;
  const mailtoHref = `mailto:${siteConfig.contactEmail}?subject=${subject}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-leads-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-4">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#52525B] uppercase">
              {siteConfig.domain} · SAMPLE LEADS
            </p>
            <h2
              id="sample-leads-modal-title"
              className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#09090B]"
            >
              Request 2 Free Sample Leads
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-md border border-[#E4E4E7] bg-[#FAFAFA] p-1.5 text-[#52525B] transition-colors hover:bg-[#F4F4F5] hover:text-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#52525B]">
          Send over your core practice (for example, AWS, Databricks,
          Snowflake, or applied AI) and we will reply with two US or UK accounts
          showing live hiring or funding signals.
        </p>

        {/* Direct Email Box */}
        <div className="mt-5 flex flex-col items-stretch justify-between gap-3 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 sm:flex-row sm:items-center">
          <span className="truncate font-mono text-xs font-medium text-[#09090B] sm:text-sm">
            {siteConfig.contactEmail}
          </span>

          <button
            type="button"
            onClick={triggerCopy}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs font-medium text-[#09090B] transition-colors hover:bg-[#F4F4F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          >
            {copied ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-[#10B981]"
                  strokeWidth={2.5}
                />
                <span className="text-[#065F46]">Copied</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-3.5 w-3.5 text-[#52525B]"
                  strokeWidth={1.75}
                />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#09090B] px-4 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#18181B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            Open in Gmail
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-4 py-2.5 text-sm font-medium text-[#09090B] transition-colors hover:border-[#D4D4D8] hover:bg-[#F4F4F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            <Mail className="h-4 w-4 text-[#52525B]" strokeWidth={1.75} />
            Open Mail App
          </a>
        </div>
      </div>
    </div>
  );
}
