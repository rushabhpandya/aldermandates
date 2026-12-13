import { processSteps } from "../data/content";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#E4E4E7] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#52525B] uppercase">
              EXECUTION ARCHITECTURE
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-4xl">
              How we build and run your outbound system.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
            Three sequential phases designed to protect domain health, target
            high-intent US &amp; UK buyers, and hand off sales-ready calls.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 sm:p-7 transition-colors hover:border-[#D4D4D8]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#E4E4E7] pb-4">
                  <span className="shrink-0 whitespace-nowrap font-mono text-sm font-semibold tracking-[0.06em] text-[#09090B]">
                    {item.step} /
                  </span>
                  <span className="text-right font-mono text-[10px] font-medium tracking-[0.06em] text-[#52525B] uppercase">
                    {item.meta}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-[-0.015em] text-[#09090B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E4E4E7]/80 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span className="font-mono text-[11px] text-[#52525B] uppercase tracking-[0.06em]">
                  Managed end-to-end
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
