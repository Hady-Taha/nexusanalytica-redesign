// Line drawings for the expertise cards, on a 120 x 120 grid.
// Every shape carries pathLength="1" so one CSS rule can draw them all in.

const shape = (markup) => markup.replaceAll('/>', ' pathLength="1"/>')

export const glyphs = {
  hydrogen: shape(`
    <circle cx="44" cy="62" r="20"/>
    <circle cx="86" cy="62" r="13"/>
    <path d="M64 62h9"/>
    <ellipse cx="62" cy="62" rx="56" ry="24" transform="rotate(-24 62 62)"/>
    <path d="M38 55v14M50 55v14M38 62h12"/>
  `),
  renewables: shape(`
    <circle cx="36" cy="44" r="14"/>
    <path d="M36 16v8M36 64v8M8 44h8M56 44h8M16 24l6 6M50 58l6 6M56 24l-6 6M22 58l-6 6"/>
    <path d="M88 106V60"/>
    <path d="M88 60l-6-34M88 60l31 14M88 60L63 82"/>
    <circle cx="88" cy="60" r="4"/>
    <path d="M10 106h100"/>
  `),
  mobility: shape(`
    <rect x="14" y="38" width="84" height="46" rx="9"/>
    <path d="M98 52h8v18h-8"/>
    <path d="M61 46L46 64h13l-5 14 17-20H58z"/>
    <path d="M26 96h60"/>
  `),
  emissions: shape(`
    <path d="M36 76a18 18 0 0 1 2-36 25 25 0 0 1 47 6 15.5 15.5 0 0 1 1 30z"/>
    <path d="M60 84v24M50 99l10 10 10-10"/>
    <path d="M40 88v10M80 88v10"/>
  `),
  data: shape(`
    <path d="M22 102V78M42 102V60M62 102V70M82 102V44M102 102V54"/>
    <path d="M16 56l22-18 22 10 24-26 20 10"/>
    <circle cx="38" cy="38" r="4"/>
    <circle cx="60" cy="48" r="4"/>
    <circle cx="84" cy="22" r="4"/>
    <path d="M12 102h98"/>
  `),
  market: shape(`
    <path d="M16 14v90h92"/>
    <path d="M26 28c28 8 46 44 76 62"/>
    <path d="M26 90c28-8 46-44 76-62"/>
    <circle cx="63" cy="59" r="6"/>
    <path d="M63 59v45M16 59h47"/>
  `),
  strategy: shape(`
    <circle cx="60" cy="60" r="46"/>
    <path d="M60 24l11 36-11 36-11-36z"/>
    <circle cx="60" cy="60" r="4"/>
    <path d="M60 8v8M60 104v8M8 60h8M104 60h8"/>
  `),
  policy: shape(`
    <path d="M32 14h40l18 18v74H32z"/>
    <path d="M72 14v18h18"/>
    <path d="M44 48h34M44 62h34M44 76h14"/>
    <circle cx="74" cy="86" r="11"/>
    <path d="M68 86l4 4 8-8"/>
  `),
  grid: shape(`
    <circle cx="60" cy="60" r="9"/>
    <circle cx="60" cy="16" r="5"/>
    <circle cx="98" cy="38" r="5"/>
    <circle cx="98" cy="82" r="5"/>
    <circle cx="60" cy="104" r="5"/>
    <circle cx="22" cy="82" r="5"/>
    <circle cx="22" cy="38" r="5"/>
    <path d="M60 51V21M68 55l26-15M68 65l26 15M60 69v30M52 65L26 80M52 55L26 40"/>
    <path d="M64 18l30 17M98 43v34M94 85L64 102M56 102L26 85M22 77V43M26 35l30-17"/>
  `),
}
