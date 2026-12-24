import { useId } from "react";

interface ProviderGlyphProps {
  id: string;
  size?: number;
}

/** Full-colour inline SVG brand icon for mail providers using collision-safe gradient IDs. */
export default function ProviderGlyph({ id, size = 20 }: ProviderGlyphProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = (name: string) => `tuulik-pg-${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className="inline-block shrink-0"
    >
      {id === "gmail" && (
        <>
          <path d="M2.5 8.5v9.25A1.75 1.75 0 0 0 4.25 19.5H7v-8.1L2.5 8.1v.4Z" fill="#4285F4" />
          <path d="M21.5 8.5v9.25a1.75 1.75 0 0 1-1.75 1.75H17v-8.1l4.5-3.3v.4Z" fill="#34A853" />
          <path d="M2.5 8.1V6.65a2.15 2.15 0 0 1 3.44-1.72L7 5.73v5.67L2.5 8.1Z" fill="#C5221F" />
          <path d="M7 5.73 12 9.48l5-3.75v5.67L12 15.15 7 11.4V5.73Z" fill="#EA4335" />
          <path d="M21.5 8.1V6.65a2.15 2.15 0 0 0-3.44-1.72L17 5.73v5.67l4.5-3.3Z" fill="#FBBC04" />
        </>
      )}
      {id === "outlook" && (
        <>
          <defs>
            <linearGradient
              id={gradId("outlook")}
              x1="2"
              y1="6"
              x2="14"
              y2="18"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#28A8EA" />
              <stop offset="100%" stopColor="#0F6CBD" />
            </linearGradient>
          </defs>
          <rect x="7" y="4.5" width="14.5" height="15" rx="2.4" fill="#0078D4" />
          <path
            d="M8 6.4 14.25 11.2 20.5 6.4"
            stroke="#50E6FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="2.25"
            y="6.25"
            width="11.5"
            height="11.5"
            rx="2.4"
            fill={`url(#${gradId("outlook")})`}
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="0.6"
          />
          <circle cx="8" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.9" />
        </>
      )}
      {id === "icloud" && (
        <>
          <defs>
            <linearGradient
              id={gradId("icloud")}
              x1="4"
              y1="5.5"
              x2="20"
              y2="18.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#60D5FF" />
              <stop offset="100%" stopColor="#0A84FF" />
            </linearGradient>
          </defs>
          <path
            d="M6.75 18.5h10.8a3.95 3.95 0 0 0 .52-7.86A5.55 5.55 0 0 0 7.15 9.1a4.45 4.45 0 0 0-.4 9.4Z"
            fill={`url(#${gradId("icloud")})`}
          />
          <path
            d="M7.5 11.75c.65-1.6 2.15-2.65 3.95-2.65"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      )}
      {id === "qq" && (
        <>
          <defs>
            <linearGradient
              id={gradId("qq")}
              x1="3"
              y1="2.5"
              x2="21"
              y2="21.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={`url(#${gradId("qq")})`} />
          <path d="M7.4 11.4a4.6 4.6 0 0 1 9.2 0v1.9H7.4v-1.9Z" fill="#0F172A" />
          <ellipse cx="12" cy="11.1" rx="3.2" ry="2.3" fill="#FFFFFF" />
          <circle cx="10.7" cy="10.65" r="0.65" fill="#0F172A" />
          <circle cx="13.3" cy="10.65" r="0.65" fill="#0F172A" />
          <path d="M10.55 11.7h2.9L12 13.05l-1.45-1.35Z" fill="#F59E0B" />
          <rect x="6.9" y="13.2" width="10.2" height="2.4" rx="1.2" fill="#EF4444" />
          <path d="M8.1 15.6h7.8a3.9 3.9 0 0 1-7.8 0Z" fill="#FFFFFF" />
        </>
      )}
      {id === "netease_163" && (
        <>
          <defs>
            <linearGradient
              id={gradId("163")}
              x1="2.5"
              y1="4.5"
              x2="21.5"
              y2="19.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill={`url(#${gradId("163")})`} />
          <path
            d="m4.75 7.6 7.25 5.2 7.25-5.2"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="14.75" r="2.1" fill="#FFFFFF" />
        </>
      )}
      {id === "feishu" && (
        <>
          <defs>
            <linearGradient
              id={gradId("feishu")}
              x1="4"
              y1="3.5"
              x2="20.5"
              y2="20.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00D6B9" />
              <stop offset="100%" stopColor="#1456F0" />
            </linearGradient>
          </defs>
          <path d="M4.2 3.75c3.55 1.35 7.4 4.1 9.65 7.55l-5.7 2.85L4.2 3.75Z" fill="#00D6B9" />
          <path
            d="m8.15 14.15 5.7-2.85c2.25 1.3 4.35 2.05 6.45 2.25-2.75 4.45-7.45 6.85-12.55 6.85l-3.25-3.2 3.65-3.05Z"
            fill={`url(#${gradId("feishu")})`}
          />
          <path d="m4.5 17.2 3.65-3.05 4.1 2.7-4.5 3.55L4.5 17.2Z" fill="#133C9A" />
        </>
      )}
      {id === "alimail_qiye" && (
        <>
          <defs>
            <linearGradient
              id={gradId("alimail")}
              x1="2.5"
              y1="4.5"
              x2="21.5"
              y2="19.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF941A" />
              <stop offset="100%" stopColor="#FF5500" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill={`url(#${gradId("alimail")})`} />
          <path
            d="m4.8 8 7.2 4.85L19.2 8"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m14.2 15.2 4.6-2.4-1.5 4.9-1.2-1.55-1.9-.95Z"
            fill="#0089FF"
            stroke="#FFFFFF"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
        </>
      )}
      {id === "fastmail" && (
        <>
          <defs>
            <linearGradient
              id={gradId("fastmail")}
              x1="2.5"
              y1="4.5"
              x2="21.5"
              y2="19.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect
            x="2.5"
            y="4.5"
            width="19"
            height="15"
            rx="3"
            fill={`url(#${gradId("fastmail")})`}
          />
          <path
            d="M4.75 7.5 12 13.1l7.25-5.6"
            stroke="#FBBF24"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 15.5h5.25"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </>
      )}
      {id === "sina" && (
        <>
          <path
            d="M15.8 4.4a6.4 6.4 0 0 1 4.8 4.8"
            stroke="#FF8200"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M15.2 7.3a3.6 3.6 0 0 1 2.5 2.5"
            stroke="#FF8200"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M3 13.8c0-3.35 3.7-6.05 8.25-6.05 4.55 0 8.25 2.7 8.25 6.05s-3.7 5.7-8.25 5.7S3 17.15 3 13.8Z"
            fill="#E6162D"
          />
          <ellipse cx="10.8" cy="14.1" rx="4.1" ry="3.1" fill="#FFFFFF" />
          <circle cx="10.8" cy="14.1" r="1.65" fill="#1E293B" />
          <circle cx="11.4" cy="13.5" r="0.55" fill="#FFFFFF" />
        </>
      )}
      {id === "mail_139" && (
        <>
          <defs>
            <linearGradient
              id={gradId("139")}
              x1="2.5"
              y1="4.5"
              x2="21.5"
              y2="19.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00A8E8" />
              <stop offset="100%" stopColor="#0077B6" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill={`url(#${gradId("139")})`} />
          <path
            d="m4.75 7.75 7.25 5.1 7.25-5.1"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 14.1c1.1-.85 2.9-.85 4 0 1.1.85 1.1 2.4 0 3.25-1.1.85-2.9.85-4 0"
            stroke="#E5007F"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="15.1" cy="15.7" r="1.25" fill="#FFFFFF" />
        </>
      )}
      {id === "yahoo" && (
        <>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#6001D2" />
          <path
            d="M7.2 7.2h2.4l2.15 5.1 2.15-5.1h2.4l-3.45 7.45v2.9h-2.2v-2.9L7.2 7.2Z"
            fill="#FFFFFF"
          />
          <circle cx="17.2" cy="15.9" r="1.35" fill="#FFFFFF" />
        </>
      )}
      {id === "naver" && (
        <>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#03C75A" />
          <path
            d="M14.15 12.6 9.85 6.8H6.8v10.4h3.05v-5.8l4.3 5.8h3.05V6.8h-3.05v5.8Z"
            fill="#FFFFFF"
          />
        </>
      )}
      {id === "custom" && (
        <>
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="m5 7.75 7 5 7-5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
