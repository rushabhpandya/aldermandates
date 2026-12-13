/**
 * Centralized business configuration for Aldermandates.
 * Update contact details, booking URLs, and brand metadata here
 * without modifying any UI components.
 */
export const siteConfig = {
  companyName: "Aldermandates",
  domain: "aldermandates.com",
  contactEmail: "rushabh@aldermandates.com",
  bookingUrl: "https://calendly.com/pandyarushabh19/30min", // Update to /15min if you change your Calendly event URL
  copyrightYear: "2027",
} as const;

export const navLinks = [
  { label: "Why Outbound", targetId: "why-outbound" },
  { label: "Process", targetId: "process" },
  { label: "Deliverables", targetId: "deliverables" },
  { label: "FAQ", targetId: "faq" },
] as const;
