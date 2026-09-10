import type { CSSProperties } from "react";

type IconName =
  | "arrow"
  | "arrow-right"
  | "back"
  | "chevron"
  | "search"
  | "menu"
  | "more"
  | "send"
  | "clip"
  | "smile"
  | "close"
  | "check"
  | "lock"
  | "file"
  | "volume";

export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 19 19 5M5 5h14v14" />
      </>
    ),
    "arrow-right": (
      <>
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </>
    ),
    back: <path d="M20 12H4m6-6-6 6 6 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    more: (
      <>
        <circle cx="12" cy="5" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="12" cy="19" r="1" />
      </>
    ),
    send: (
      <>
        <path d="m21 3-7 18-4-7-7-4 18-7ZM10 14 21 3" />
      </>
    ),
    clip: (
      <path d="m9 14 7-7a3 3 0 0 1 4 4l-9 9a5 5 0 0 1-7-7L14 3a2 2 0 0 1 3 3l-9 9a1 1 0 0 0 2 2l7-7" />
    ),
    smile: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14c2 3 6 3 8 0M8 8h.01M16 8h.01" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    check: (
      <>
        <path d="m3 12 4 4L17 6m-6 10L21 6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2" />
      </>
    ),
    file: (
      <>
        <path d="M14 3H6v18h12V7l-4-4Zm0 0v5h4M9 13h6m-6 4h6" />
      </>
    ),
    volume: (
      <>
        <path d="M11 4 5 9H2v6h3l6 5V4Zm5 5 6 6m0-6-6 6" />
      </>
    ),
  };
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function Crest({
  size = 38,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        <circle cx="32" cy="32" r="28" />
        <circle cx="32" cy="32" r="24" strokeOpacity=".45" />
        <path d="M32 12c-10 13-10 27 0 40 10-13 10-27 0-40ZM15 22c7 16 18 22 34 20-7-16-18-22-34-20ZM15 42c16 2 27-4 34-20-16-2-27 4-34 20Z" />
        <circle cx="32" cy="32" r="5" fill="#08070a" />
      </g>
    </svg>
  );
}
