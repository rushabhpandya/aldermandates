import { siteConfig } from "../config";

interface BrandLogoProps {
  dark?: boolean;
}

export function BrandLogo({ dark = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="6"
          fill={dark ? "#FAFAFA" : "#09090B"}
        />
        <path
          d="M16 7L24 24H20.4L18.7 20.1H13.3L11.6 24H8L16 7ZM16 12.2L14.4 16.9H17.6L16 12.2Z"
          fill={dark ? "#09090B" : "#FAFAFA"}
        />
        <rect x="21.5" y="7.5" width="3" height="3" rx="1.5" fill="#10B981" />
      </svg>
      <span
        className={`font-semibold tracking-[0.14em] text-[13px] uppercase ${
          dark ? "text-[#FAFAFA]" : "text-[#09090B]"
        }`}
      >
        {siteConfig.companyName.toUpperCase()}
      </span>
    </span>
  );
}
