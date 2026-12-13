import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "../data/content";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[#E4E4E7] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#52525B] uppercase">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#09090B]">
              Common questions from technical founders.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
              Direct answers on domain isolation, technical buyer targeting,
              partner time commitment, and launch timelines.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-[#FAFAFA]">
              {faqItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-button-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className="bg-white first:rounded-t-xl last:rounded-b-xl">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#09090B]"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span className="font-mono text-xs font-medium text-[#52525B]">
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-semibold tracking-[-0.01em] text-[#09090B] sm:text-base">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#09090B]" : ""
                          }`}
                          strokeWidth={2}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="accordion-panel"
                      data-open={isOpen}
                    >
                      <div>
                        <p className="px-6 pb-6 pl-12 text-sm leading-relaxed text-[#52525B] sm:pl-14">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
