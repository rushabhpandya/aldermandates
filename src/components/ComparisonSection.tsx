import { Check, Minus } from "lucide-react";
import { comparisonData } from "../data/content";

export function ComparisonSection() {
  const { bottleneck, system } = comparisonData;

  return (
    <section
      id="why-outbound"
      className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#52525B] uppercase">
            00 / THE PROBLEM VS. THE SYSTEM
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-4xl">
            Stop letting referrals dictate your engineering utilization.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            Strong agencies rarely have a delivery problem—they have an
            outbound consistency problem. Replace ad-hoc networking with a
            repeatable acquisition channel built for technical buyers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E4E4E7] bg-white lg:grid-cols-2 lg:divide-x lg:divide-[#E4E4E7]">
          {/* Left Column: The Referral Bottleneck */}
          <div className="border-b border-[#E4E4E7] bg-[#FAFAFA]/60 p-6 sm:p-9 lg:border-b-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#52525B] uppercase">
                {bottleneck.label}
              </span>
              <span className="rounded-full border border-[#E4E4E7] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[#52525B] uppercase">
                REACTIVE
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#09090B]">
              {bottleneck.tag}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
              {bottleneck.summary}
            </p>

            <ul className="mt-8 space-y-5">
              {bottleneck.points.map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#E4E4E7] bg-white text-[#71717A]"
                    aria-hidden="true"
                  >
                    <Minus className="h-3 w-3" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#09090B]">
                      {point.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                      {point.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: The Aldermandates System */}
          <div className="bg-white p-6 sm:p-9">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#09090B] uppercase">
                {system.label}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[#065F46] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                SYSTEMIZED
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#09090B]">
              {system.tag}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
              {system.summary}
            </p>

            <ul className="mt-8 space-y-5">
              {system.points.map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#09090B] text-white"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#09090B]">
                      {point.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                      {point.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
