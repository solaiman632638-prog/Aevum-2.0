/** Soft product-forward pouch illustration for the hero plane. */
export function ProductPouch() {
  return (
    <svg
      className="hero__product"
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vitae daily foundation drink pouch"
    >
      <defs>
        <linearGradient id="pouchBody" x1="60" y1="40" x2="310" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1F7A55" />
          <stop offset="0.5" stopColor="#176B4A" />
          <stop offset="1" stopColor="#0F5138" />
        </linearGradient>
        <linearGradient id="pouchSheen" x1="90" y1="90" x2="170" y2="360" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="labelWash" x1="100" y1="160" x2="260" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7FAF8" />
          <stop offset="1" stopColor="#EAF3EC" />
        </linearGradient>
      </defs>

      <ellipse cx="180" cy="414" rx="118" ry="14" fill="#0F3D2E" opacity="0.12" />

      {/* Soft pouch silhouette — rounded top seal, tapered body */}
      <path
        d="M92 96
           C92 70 112 52 140 48
           L220 48
           C248 52 268 70 268 96
           L276 128
           C292 138 304 158 304 184
           L304 330
           C304 372 270 404 228 408
           L132 408
           C90 404 56 372 56 330
           L56 184
           C56 158 68 138 84 128
           Z"
        fill="url(#pouchBody)"
      />
      <path
        d="M110 86h140c10 0 18 8 18 18v10H92v-10c0-10 8-18 18-18Z"
        fill="#0F5138"
      />
      <path
        d="M128 70h104c6 0 10 4 10 10v8H118v-8c0-6 4-10 10-10Z"
        fill="#125C40"
      />

      {/* Label panel */}
      <path
        d="M108 168
           H252
           C262 168 270 176 270 186
           V292
           C270 302 262 310 252 310
           H108
           C98 310 90 302 90 292
           V186
           C90 176 98 168 108 168Z"
        fill="url(#labelWash)"
      />

      <path
        d="M100 120c22 80 34 150 24 250"
        stroke="url(#pouchSheen)"
        strokeWidth="26"
        strokeLinecap="round"
        opacity="0.5"
      />

      <text
        x="180"
        y="228"
        textAnchor="middle"
        fill="#12241C"
        style={{
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 700,
          fontSize: 36,
          letterSpacing: '-0.04em',
        }}
      >
        Vitae
      </text>
      <text
        x="180"
        y="252"
        textAnchor="middle"
        fill="#4A6357"
        style={{
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          fontWeight: 600,
          fontSize: 8,
          letterSpacing: '0.12em',
        }}
      >
        DAILY FOUNDATION
      </text>
      <circle cx="180" cy="272" r="2.5" fill="#1A6B4A" />
      <text
        x="180"
        y="292"
        textAnchor="middle"
        fill="#7A9186"
        style={{
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          fontWeight: 500,
          fontSize: 9,
        }}
      >
        Performance Biochemistry
      </text>
    </svg>
  )
}
