import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "../config";

interface HeroProps {
  onOpenSampleLeads: () => void;
}

export function Hero({ onOpenSampleLeads }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E4E4E7] bg-[#FAFAFA]"
    >
      {/* Subtle architectural Swiss grid fade */}
      <div
        aria-hidden="true"
        className="swiss-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        {/* Status Pill */}
        <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(9,9,11,0.03)]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#09090B] uppercase">
            US &amp; UK AI, DATA &amp; CLOUD CONSULTANCIES
          </span>
        </div>

        {/* Hero Headline */}
        <div className="max-w-4xl">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
            Booked sales calls for boutique AI, data, and cloud consultancies.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg sm:leading-[1.6]">
            We run isolated plain-text email infrastructure that puts your
            partners in front of funded founders, CTOs, and VPs of Data or
            Engineering, without referrals or internal SDR headcount.
          </p>
        </div>

        {/* CTA Row */}
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#09090B] px-6 py-3.5 text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#18181B] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            Book a 15-Min Intro Call
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>

          <button
            type="button"
            onClick={onOpenSampleLeads}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-6 py-3.5 text-sm font-medium text-[#09090B] transition-all duration-150 hover:border-[#D4D4D8] hover:bg-[#F4F4F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            <Mail className="h-4 w-4 text-[#52525B]" strokeWidth={1.75} />
            Request 2 Free Sample Leads
          </button>
        </div>
      </div>
    </section>
  );
}
