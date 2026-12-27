import { processSteps } from "../data/content";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#E4E4E7] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#52525B] uppercase">
            HOW IT WORKS
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-4xl">
            Three steps from setup to booked calls.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 transition-colors hover:border-[#D4D4D8]"
            >
              <div className="border-b border-[#E4E4E7] pb-3.5">
                <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#09090B]">
                  {item.step} /
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-[#09090B]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
