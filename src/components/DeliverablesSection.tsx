import {
  CalendarCheck,
  Database,
  FileCode2,
  Inbox,
  Server,
  ShieldAlert,
} from "lucide-react";
import { deliverables } from "../data/content";

const deliverableIcons = [
  Server,
  ShieldAlert,
  Database,
  FileCode2,
  Inbox,
  CalendarCheck,
] as const;

export function DeliverablesSection() {
  return (
    <section
      id="deliverables"
      className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#52525B] uppercase">
            WHAT&apos;S INCLUDED
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-4xl">
            Full-stack outbound deliverables, operated for you.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            Every technical layer required to launch, scale, and maintain
            deliverability-first B2B email outreach without hiring internal SDR
            or RevOps headcount.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item, idx) => {
            const Icon = deliverableIcons[idx];
            return (
              <div
                key={item.code}
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 transition-colors hover:border-[#D4D4D8]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#52525B] uppercase">
                      {item.code}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B]">
                      <Icon className="h-4 w-4" strokeWidth={1.65} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-base font-semibold tracking-[-0.015em] text-[#09090B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
