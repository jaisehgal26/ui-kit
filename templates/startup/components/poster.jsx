/* A poster for each customer, drawn with a few shapes in the colors of the theme. */
const art = {
  /* Marrow: a plate, a moon of sauce */
  plate: ['var(--ui-primary)', 'var(--ui-primary-content)', <><circle cx="120" cy="150" r="96" fill="currentColor" /><circle cx="120" cy="150" r="70" fill="var(--bg)" opacity=".16" /><path d="M120 98a52 52 0 1 0 52 52 40 40 0 1 1-52-52z" fill="var(--ui-accent)" /></>],
  /* Hotel Alder: windows at night, some lit */
  windows: ['var(--ui-secondary)', 'var(--ui-secondary-content)', <>{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${28 + (i % 4) * 48} ${70 + Math.floor(i / 4) * 44}v-12a16 16 0 0 1 32 0v12z`} fill={[2, 5, 6, 12, 15, 19].includes(i) ? 'var(--ui-accent)' : 'currentColor'} opacity={[2, 5, 6, 12, 15, 19].includes(i) ? 1 : 0.2} />)}</>],
  /* Common Loaf: three loaves */
  loaves: ['var(--ui-accent)', 'var(--ui-accent-content)', <>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${i * 76})`}><path d="M28 104a92 52 0 0 1 184 0z" fill="currentColor" /><path d="m78 92 14-26M113 88l14-30M148 92l14-26" stroke="var(--bg)" strokeWidth="7" strokeLinecap="round" /></g>)}</>],
  /* Quay Clinic: a cross over water */
  cross: ['var(--ui-primary-deep)', 'var(--ui-primary-content)', <><path d="M92 40h56v52h52v56h-52v52H92v-52H40V92h52z" fill="currentColor" /><path d="M0 232q30-22 60 0t60 0 60 0 60 0M0 262q30-22 60 0t60 0 60 0 60 0" fill="none" stroke="var(--ui-accent)" strokeWidth="9" /></>],
  /* Ninth Bell: a bell in rings */
  bell: ['var(--ui-neutral)', 'var(--ui-neutral-content)', <><path d="M60 176c12-14 14-36 14-58a46 46 0 0 1 92 0c0 22 2 44 14 58z" fill="var(--ui-accent)" /><circle cx="120" cy="196" r="13" fill="var(--ui-accent)" />{[82, 104, 126].map((r) => <circle key={r} cx="120" cy="132" r={r} fill="none" stroke="currentColor" strokeWidth="3" opacity=".35" />)}</>],
  /* The Orpheum: a curtain, just open */
  curtain: ['var(--ui-secondary)', 'var(--ui-accent)', <><path d="M120 70 62 300h116z" fill="currentColor" />{[0, 1, 2, 3, 4].map((i) => <g key={i} fill="var(--ui-primary)" stroke="var(--bg)" strokeWidth="3"><path d={`M${i * 24 - 6} 0h26q0 170 ${-14 - i * 7} 300h-30q20-150 ${18 + i * 7}-300z`} /><path d={`M${246 - i * 24} 0h-26q0 170 ${14 + i * 7} 300h30q-20-150 ${-18 - i * 7}-300z`} /></g>)}</>],
}

export function Poster({ kind, className = '' }) {
  const [bg, ink, shapes] = art[kind]
  return (
    <svg className={`block w-full rounded-md ${className}`} viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" style={{ '--bg': bg, color: ink }} aria-hidden="true">
      <rect width="240" height="300" fill={bg} />
      {shapes}
    </svg>
  )
}
