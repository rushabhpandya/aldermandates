import { ArrowDown, ArrowUpRight, Globe2, MailCheck, ShieldCheck } from "lucide-react";
import { siteConfig } from "../config";
import { trustItems } from "../data/content";

interface HeroProps {
  onSeeProcess: () => void;
}

const trustIcons = [ShieldCheck, Globe2, MailCheck] as const;

export function Hero({ onSeeProcess }: HeroProps) {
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

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        {/* Status Pill */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(9,9,11,0.03)]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#09090B] uppercase">
            B2B CLIENT ACQUISITION FOR US &amp; UK SOFTWARE SHOPS
          </span>
        </div>

        {/* Hero Headline */}
        <div className="max-w-4xl">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
            Predictable Enterprise Pipeline for Custom Software Agencies.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg sm:leading-[1.65]">
            We build and operate dedicated outbound cold email infrastructure
            that puts your engineering team in front of funded founders, CTOs,
            and VPs of Engineering—without relying on referrals, Upwork, or
            bloated SDR teams.
          </p>
        </div>

        {/* CTA Row */}
        <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#09090B] px-6 py-3.5 text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#18181B] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            Book a 30-Min Intro Call
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>

          <button
            type="button"
            onClick={onSeeProcess}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-6 py-3.5 text-sm font-medium text-[#09090B] transition-all duration-150 hover:border-[#D4D4D8] hover:bg-[#F4F4F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            See How It Works
            <ArrowDown className="h-4 w-4 text-[#52525B]" strokeWidth={1.75} />
          </button>
        </div>

        {/* Trust / Standards Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-16">
          {trustItems.map((item, idx) => {
            const Icon = trustIcons[idx];
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-lg border border-[#E4E4E7] bg-white p-5 transition-colors hover:border-[#D4D4D8]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </div>
                  <h2 className="text-sm font-semibold tracking-[-0.01em] text-[#09090B]">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
