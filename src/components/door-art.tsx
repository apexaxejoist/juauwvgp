export function DoorArt({ kind }: { kind: "orb" | "veil" | "flower" }) {
  if (kind === "orb")
    return (
      <svg viewBox="0 0 320 270" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="door-orb">
            <stop stopColor="#4e355d" />
            <stop offset=".4" stopColor="#27192f" />
            <stop offset=".8" stopColor="#120d18" />
            <stop offset="1" stopColor="#08070a" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="130" r="65" fill="url(#door-orb)" />
        <g stroke="#7a7285" strokeWidth=".65">
          <ellipse
            cx="160"
            cy="130"
            rx="90"
            ry="34"
            transform="rotate(-35 160 130)"
            opacity=".27"
          />
          <ellipse
            cx="160"
            cy="130"
            rx="87"
            ry="35"
            transform="rotate(43 160 130)"
            opacity=".17"
          />
          <circle
            cx="160"
            cy="130"
            r="92"
            strokeDasharray="1 9"
            opacity=".24"
          />
          <path
            d="M129 88c61-7-19 76 40 76 28 0-4-33 13-48M130 171c27-9-6-34 20-52 39-26 38 1 29 13"
            opacity=".32"
          />
        </g>
        <g fill="#b89b3e" opacity=".5">
          <circle cx="92" cy="176" r="2" />
          <circle cx="237" cy="84" r="1.5" />
        </g>
        <path d="M160 17v18m0 192v18" stroke="#b89b3e" opacity=".3" />
      </svg>
    );
  if (kind === "veil")
    return (
      <svg viewBox="0 0 320 270" fill="none" aria-hidden="true">
        <defs>
          <linearGradient
            id="door-veil"
            x1="160"
            y1="30"
            x2="160"
            y2="242"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4c3557" stopOpacity=".55" />
            <stop offset="1" stopColor="#0f0d12" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M83 238V59l77-30 77 30v179"
          stroke="#7a7285"
          strokeOpacity=".17"
        />
        <path
          d="M104 238V76l56-23 56 23v162"
          stroke="#b89b3e"
          strokeOpacity=".17"
        />
        <path
          d="M126 235V87l34-15 34 15v148"
          stroke="#7a7285"
          strokeOpacity=".24"
        />
        <path
          d="M160 53c-54 65 13 119-58 190 49-32 60-21 73-66 16 35 36 52 75 61-67-84-55-130-90-185Z"
          fill="url(#door-veil)"
        />
        <path
          d="M160 57c-30 77 15 115-44 173m46-158c10 44-12 87 54 151M160 93v121"
          stroke="#7a7285"
          strokeOpacity=".25"
          strokeWidth=".8"
        />
        <circle cx="160" cy="145" r="6" fill="#b89b3e" fillOpacity=".3" />
        <path
          d="M152 145h16m-8-8v16"
          stroke="#b89b3e"
          strokeOpacity=".4"
          strokeWidth=".6"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 320 270" fill="none" aria-hidden="true">
      <g transform="translate(160 132)">
        <circle r="90" stroke="#b89b3e" strokeOpacity=".16" strokeWidth=".7" />
        <circle
          r="75"
          stroke="#7a7285"
          strokeOpacity=".16"
          strokeDasharray="1 8"
        />
        {Array.from({ length: 8 }, (_, index) => (
          <g key={index} transform={`rotate(${index * 45})`}>
            <path
              d="M0-65C-42-34-43 9 0 35 43 9 42-34 0-65Z"
              fill="#291b30"
              fillOpacity=".2"
              stroke="#7a7285"
              strokeOpacity=".28"
              strokeWidth=".7"
            />
            <path
              d="M0-64v95"
              stroke="#b89b3e"
              strokeOpacity=".17"
              strokeWidth=".5"
            />
          </g>
        ))}
        <circle
          r="12"
          fill="#0f0d12"
          stroke="#b89b3e"
          strokeOpacity=".45"
          strokeWidth=".7"
        />
        <circle r="4" fill="#b89b3e" fillOpacity=".4" />
        <path
          d="M0-108v13m0 190v13m-108-108h13m190 0h13"
          stroke="#b89b3e"
          strokeOpacity=".3"
          strokeWidth=".7"
        />
      </g>
    </svg>
  );
}
