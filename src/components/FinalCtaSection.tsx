import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "../config";

interface FinalCtaSectionProps {
  onOpenSampleLeads: () => void;
}

export function FinalCtaSection({ onOpenSampleLeads }: FinalCtaSectionProps) {
  return (
    <section id="book" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#09090B] px-6 py-10 text-[#FAFAFA] sm:px-12 sm:py-12">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
              Want two free sample leads for your practice?
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              Book a 15-minute intro call or email us your core stack and we
              will send two live accounts over.
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-6 py-3 text-sm font-medium text-[#09090B] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                Schedule 15-Min Call
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>

              <button
                type="button"
                onClick={onOpenSampleLeads}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[#27272A] bg-[#18181B] px-5 py-3 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#27272A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <Mail className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.75} />
                <span>Email {siteConfig.contactEmail}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
