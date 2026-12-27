export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Isolated Infrastructure (Days 1–21)",
    description:
      "Dedicated secondary domains, strict SPF/DKIM/DMARC records, and gradual warmup so your primary domain is never touched.",
  },
  {
    step: "02",
    title: "Signal-Led Targeting",
    description:
      "Hand-checked lists of US and UK technical buyers matched to your exact practice using live hiring, funding, and cloud or AI migration signals.",
  },
  {
    step: "03",
    title: "Plain-Text Outreach & Handoff",
    description:
      "Short, plain-text emails with zero links or tracking pixels. We handle follow-ups, opt-outs, and reply triage, then put qualified calls directly on your calendar.",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "domain-safety",
    question: "Will cold outreach put our main domain at risk?",
    answer:
      "No. We never send from your primary domain. All outreach runs on isolated secondary domains with strict DNS authentication and low daily per-inbox caps.",
  },
  {
    id: "stack-match",
    question: "How do you match our stack and deal size?",
    answer:
      "We filter US and UK companies by headcount, funding stage, and active hiring or tech signals tied directly to your practice (such as AWS, Databricks, Snowflake, or applied AI).",
  },
  {
    id: "compliance",
    question: "Is this compliant with US CAN-SPAM and UK PECR / GDPR?",
    answer:
      "Yes. We only contact verified corporate business addresses with a clear B2B legitimate interest. Every email includes accurate sender details, a physical business address, and instant permanent opt-out suppression.",
  },
  {
    id: "sample-leads",
    question: "Can we check your targeting quality before committing?",
    answer:
      "Yes. Email rushabh@aldermandates.com with your core practice and we will send over two real target accounts showing live buying signals for free.",
  },
];
