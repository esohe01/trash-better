import type { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  ariaLabel?: string;
};

export function PhoneFrame({ children, tone = "light", className = "", ariaLabel }: PhoneFrameProps) {
  return (
    <div className={`tb-phone-frame tb-phone-frame--${tone} ${className}`.trim()} role={ariaLabel ? "group" : undefined} aria-label={ariaLabel}>
      <span className="tb-phone-frame__side tb-phone-frame__side--volume-one" aria-hidden="true" />
      <span className="tb-phone-frame__side tb-phone-frame__side--volume-two" aria-hidden="true" />
      <span className="tb-phone-frame__side tb-phone-frame__side--power" aria-hidden="true" />
      <div className="tb-phone-frame__screen">
        <span className="tb-phone-frame__island" aria-hidden="true" />
        <div className="tb-phone-frame__status">
          <span className="tb-phone-frame__time">9:41</span>
          <div className="tb-phone-frame__indicators" aria-hidden="true">
            <svg className="tb-phone-frame__signal" viewBox="0 0 16 12" focusable="false">
              <rect x="1" y="8" width="2.5" height="3" rx=".5" />
              <rect x="5" y="6" width="2.5" height="5" rx=".5" />
              <rect x="9" y="4" width="2.5" height="7" rx=".5" />
              <rect x="13" y="1" width="2.5" height="10" rx=".5" />
            </svg>
            <svg className="tb-phone-frame__wifi" viewBox="0 0 16 12" focusable="false">
              <path d="M1 4.2a10.5 10.5 0 0 1 14 0M3.7 7a6.5 6.5 0 0 1 8.6 0M6.4 9.7a2.5 2.5 0 0 1 3.2 0" />
              <circle cx="8" cy="11" r=".75" />
            </svg>
            <svg className="tb-phone-frame__battery" viewBox="0 0 21 12" focusable="false">
              <rect className="tb-phone-frame__battery-outline" x=".75" y="1.25" width="17" height="9.5" rx="2" />
              <rect className="tb-phone-frame__battery-level" x="2.5" y="3" width="12.5" height="6" rx="1" />
              <path className="tb-phone-frame__battery-nub" d="M19 4v4" />
            </svg>
          </div>
        </div>
        <div className="tb-phone-frame__content">{children}</div>
        <span className="tb-phone-frame__home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}
