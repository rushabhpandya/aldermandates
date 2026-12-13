export interface TrustItem {
  title: string;
  description: string;
}

export interface ComparisonSide {
  label: string;
  tag: string;
  summary: string;
  points: {
    title: string;
    detail: string;
  }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  meta: string;
  footerTag: string;
}

export interface DeliverableItem {
  code: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const trustItems: TrustItem[] = [
  {
    title: "100% Isolated Infrastructure",
    description:
      "Secondary domains protect your primary brand reputation.",
  },
  {
    title: "US & UK Decision-Makers",
    description:
      "Verified CTOs, Founders, and VPs of Engineering matched to your stack.",
  },
  {
    title: "Done-For-You Execution",
    description:
      "From domain warmup to reply triage and calendar handoff.",
  },
];

export const comparisonData: {
  bottleneck: ComparisonSide;
  system: ComparisonSide;
} = {
  bottleneck: {
    label: "THE OLD MODEL",
    tag: "The Referral Bottleneck",
    summary:
      "Word-of-mouth carries early growth, then stalls when you need predictable utilization across a 10–100 person engineering team.",
    points: [
      {
        title: "Feast-or-famine bench utilization",
        detail:
          "Projects end simultaneously, leaving senior engineers on the bench while leadership scrambles to fill the next quarter.",
      },
      {
        title: "Low-margin RFP and marketplace bidding",
        detail:
          "Competing on Upwork, Clutch directories, or generic RFPs forces rate compression against undifferentiated offshore bidders.",
      },
      {
        title: "Founders stuck context-switching",
        detail:
          "Managing partner and CTO time gets split between architecture reviews, client delivery, and inconsistent manual outreach.",
      },
      {
        title: "Zero control over deal timing or ICP",
        detail:
          "Referrals dictate when conversations happen and what tech stack walks in the door—rarely matching your highest-margin work.",
      },
    ],
  },
  system: {
    label: "THE ALDERMANDATES MODEL",
    tag: "The Aldermandates System",
    summary:
      "A standalone outbound acquisition engine engineered for technical credibility, inbox placement, and steady weekly discovery calls.",
    points: [
      {
        title: "Consistent weekly outreach from warmed domains",
        detail:
          "Dedicated secondary sending infrastructure operates daily in the background to keep top-of-funnel pipeline steady year-round.",
      },
      {
        title: "Signal-led US & UK account targeting",
        detail:
          "We reach companies showing active product launches, funding milestones, legacy modernization needs, or engineering hiring signals.",
      },
      {
        title: "Plain-text peer-to-peer technical copy",
        detail:
          "Concise messages written in the voice of an engineering partner—anchored in relevant delivery experience, never generic fluff.",
      },
      {
        title: "Qualified calendar handoff only",
        detail:
          "We handle bounce filtering, positive reply triage, and scheduling so your partners only join pre-qualified intro conversations.",
      },
    ],
  },
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Isolated Infrastructure & Warmup",
    description:
      "Dedicated secondary domains, strict SPF/DKIM/DMARC authentication, multi-inbox rotation, and gradual automated warmup before sending a single cold email.",
    meta: "DAYS 1–21 · DELIVERABILITY FOUNDATION",
    footerTag: "DNS & WARMUP VERIFIED",
  },
  {
    step: "02",
    title: "Signal-Led ICP Sourcing",
    description:
      "Hand-curated prospect lists of US & UK technology leaders filtered by company size, growth stage, and technical alignment with your shop's core capabilities.",
    meta: "VERIFIED ACCOUNTS · STACK & SIGNAL MATCHED",
    footerTag: "ICP & SIGNAL AUDITED",
  },
  {
    step: "03",
    title: "Technical Outbound & Calendar Handoff",
    description:
      "Concise, plain-text outreach written like a technical peer—no spam templates. We manage follow-ups and book qualified discovery calls directly onto your calendar.",
    meta: "ONGOING · REPLY TRIAGE & BOOKING",
    footerTag: "QUALIFIED CALLS BOOKED",
  },
];

export const deliverables: DeliverableItem[] = [
  {
    code: "SPEC 01",
    title: "Secondary Domain & Workspace Architecture",
    description:
      "Provisioning and DNS configuration of isolated lookalike domains and dedicated sending mailboxes completely separated from your primary corporate domain.",
  },
  {
    code: "SPEC 02",
    title: "SPF, DKIM, DMARC & Reputation Monitoring",
    description:
      "Strict SPF, DKIM, and DMARC authentication, zero-pixel plain-text sending, automated warmup cadence, and ongoing inbox placement monitoring.",
  },
  {
    code: "SPEC 03",
    title: "Custom US/UK Lead List Curation & Verification",
    description:
      "Multi-source prospect research targeting CTOs, Founders, and VPs of Engineering across target verticals, with waterfall email verification to minimize bounces.",
  },
  {
    code: "SPEC 04",
    title: "Multi-Step Plain-Text Copywriting & A/B Testing",
    description:
      "Direct, low-friction email sequences referencing relevant engineering capabilities and case studies, continuously tested across subject lines and angles.",
  },
  {
    code: "SPEC 05",
    title: "Daily Master Inbox & Reply Management",
    description:
      "Same-day triage of all responses, objection handling, referral routing inside target organizations, and prompt suppression of opt-outs.",
  },
  {
    code: "SPEC 06",
    title: "Direct Calendar Booking & Weekly Pipeline Reporting",
    description:
      "Warm leads scheduled straight onto your partner calendar with full context, backed by transparent weekly reporting on volume, replies, and booked calls.",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "domain-safety",
    question: "Will cold outreach put our main domain (youragency.com) at risk?",
    answer:
      "No. We never send outbound campaigns from your primary corporate domain. We purchase and configure dedicated secondary domains (for example, variations aligned with your brand) on isolated workspaces, apply strict SPF, DKIM, and DMARC records, and cap daily volume per mailbox. Your primary domain and day-to-day client communication remain completely insulated.",
  },
  {
    id: "icp-alignment",
    question:
      "How do you ensure prospects actually match our tech stack and project minimums?",
    answer:
      "Before writing a single line of copy, we map your ideal project profile—typical engagement size, target industries, preferred technology stacks, and engineering headcount range. Every US and UK prospect list is filtered by firmographics, active hiring or product signals, and technical context, then manually reviewed before entering any sequence.",
  },
  {
    id: "founder-time",
    question: "How much time is required from our founding team?",
    answer:
      "Roughly 60 to 90 minutes during onboarding to align on your positioning, past client wins, target buyer profile, and calendar routing. Once campaigns launch, we handle list building, inbox management, follow-ups, and scheduling—your team simply shows up to qualified discovery calls.",
  },
  {
    id: "launch-timeline",
    question: "How long before the first campaigns go live?",
    answer:
      "Expect 14 to 21 days from kickoff to first outbound send. That window is non-negotiable because new secondary domains require proper DNS propagation and gradual automated warmup to establish strong sender reputation and primary-inbox placement. During warmup, we finalize your ICP lists and technical messaging.",
  },
];
