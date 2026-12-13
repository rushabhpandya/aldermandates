import { ArrowUpRight, Check, Mail } from "lucide-react";
import { siteConfig } from "../config";
import { useEmailCopy } from "../hooks/useEmailCopy";

export function FinalCtaSection() {
  const mailtoHref = `mailto:${siteConfig.contactEmail}?subject=Outbound%20Pipeline%20Inquiry`;
  const { copied, triggerCopy } = useEmailCopy(siteConfig.contactEmail, 2500);

  return (
    <section id="book" className="bg-[#FAFAFA] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#09090B] px-6 py-12 text-[#FAFAFA] sm:px-12 sm:py-16 lg:px-16">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#18181B] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#D4D4D8] uppercase">
                DIRECT PARTNER INTAKE · US &amp; UK
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
              Ready to add a repeatable outbound channel?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Book a 15-minute intro call to map your target US/UK buyer
              profile, deal size, and monthly outbound capacity.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-6 py-3.5 text-sm font-medium text-[#09090B] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                Schedule 15-Min Call
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>

              <a
                href={mailtoHref}
                onClick={triggerCopy}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#27272A] bg-[#18181B] px-5 py-3.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#27272A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#10B981]"
                      strokeWidth={2.5}
                    />
                    <span className="text-[#10B981]">
                      Copied {siteConfig.contactEmail}
                    </span>
                  </>
                ) : (
                  <>
                    <Mail
                      className="h-3.5 w-3.5 text-[#A1A1AA]"
                      strokeWidth={1.75}
                    />
                    <span>Email {siteConfig.contactEmail}</span>
                  </>
                )}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
