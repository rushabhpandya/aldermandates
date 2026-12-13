import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { siteConfig } from "../config";

export type LegalDocType = "privacy" | "terms";

interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!docType) return;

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
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === "privacy";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-4">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#52525B] uppercase">
              {siteConfig.domain} · LEGAL
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#09090B]"
            >
              {isPrivacy ? "Privacy Policy" : "Terms of Service"}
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

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#52525B]">
          {isPrivacy ? (
            <>
              <p>
                {siteConfig.companyName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
                or &ldquo;us&rdquo;) operates {siteConfig.domain}. We respect
                your privacy and collect only the information necessary to
                respond to B2B inquiries, schedule introductory consultations,
                and deliver contracted outbound acquisition services.
              </p>
              <div>
                <h3 className="font-semibold text-[#09090B]">
                  1. Information We Collect
                </h3>
                <p className="mt-1">
                  When you schedule a call through our booking link or email{" "}
                  <span className="font-mono text-xs text-[#09090B]">
                    {siteConfig.contactEmail}
                  </span>
                  , we collect your name, business email address, company name,
                  and any project context you choose to share.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#09090B]">
                  2. How We Use Information
                </h3>
                <p className="mt-1">
                  Information is used exclusively to evaluate fit, conduct
                  discovery calls, manage client campaigns, and fulfill legal or
                  contractual obligations. We do not sell personal data to third
                  parties.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#09090B]">
                  3. Data Retention &amp; Requests
                </h3>
                <p className="mt-1">
                  You may request access, correction, or deletion of your
                  contact details at any time by writing to{" "}
                  <span className="font-mono text-xs text-[#09090B]">
                    {siteConfig.contactEmail}
                  </span>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                By accessing {siteConfig.domain}, you agree to these Terms of
                Service governing the informational website operated by{" "}
                {siteConfig.companyName}.
              </p>
              <div>
                <h3 className="font-semibold text-[#09090B]">
                  1. Scope of Information
                </h3>
                <p className="mt-1">
                  Content published on {siteConfig.domain} describes our B2B
                  outbound infrastructure and client acquisition services.
                  Specific deliverables, timelines, and commercial terms are
                  governed exclusively by a mutually executed Master Services
                  Agreement or Statement of Work.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#09090B]">
                  2. Intellectual Property
                </h3>
                <p className="mt-1">
                  All site copy, architectural frameworks, and brand marks
                  belong to {siteConfig.companyName} and may not be reproduced
                  for commercial use without prior written consent.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#09090B]">3. Contact</h3>
                <p className="mt-1">
                  Questions regarding these terms may be directed to{" "}
                  <span className="font-mono text-xs text-[#09090B]">
                    {siteConfig.contactEmail}
                  </span>
                  .
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E4E4E7] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md bg-[#09090B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#18181B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
