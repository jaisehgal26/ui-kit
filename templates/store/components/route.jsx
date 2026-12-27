import { stages } from '@/data/shop'

/* From the island to your door. step: 0 to 4 */
export function Route({ step, className = '' }) {
  return (
    <div className={`route ${className}`} data-route={step} style={{ '--step': step }}>
      <svg viewBox="0 0 1000 260" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
        <rect width="1000" height="260" fill="var(--sky)" /><circle cx="520" cy="66" r="26" fill="var(--sun)" />
        <path d="M0 190h1000v70H0z" fill="var(--sea)" /><path d="M0 260V150c60-14 130-6 190 20l50 30v60z" fill="var(--land)" /><path d="M1000 260V140c-90-16-190-10-260 26l-50 34v60z" fill="var(--land)" />
        <g><path d="M40 98h84v62H40z" fill="var(--rail)" /><path d="M32 100l50-36 50 36z" fill="var(--roof)" /><path d="M70 122h24v38H70z" fill="var(--roof)" /><path d="M150 176h96v8h-96zM170 184h7v40h-7zM216 184h7v40h-7z" fill="var(--floor)" /></g>
        <g><path d="M862 90h76v66h-76z" fill="var(--rail)" /><path d="M854 92l46-38 46 38z" fill="var(--roof)" /><path d="M890 118h20v38h-20z" fill="var(--roof)" /><path d="M790 116h44v44h-44zM784 118l28-24 28 24z" fill="var(--floor)" /></g>
        <path d="M276 226h390" stroke="var(--foam)" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
      </svg>
      <svg className="route-boat" viewBox="0 0 120 80" aria-hidden="true"><path d="M6 46h108l-14 26H20z" fill="var(--roof)" /><path d="M26 26h62v20H26z" fill="var(--rail)" /><path d="M68 8h14v18H68z" fill="var(--sun)" /><g fill="var(--sea)"><circle cx="38" cy="36" r="4" /><circle cx="54" cy="36" r="4" /><circle cx="70" cy="36" r="4" /></g></svg>
      <ol className="steps">{stages.map((name, i) => <li aria-current={i === step ? 'step' : undefined} key={name}>{name}</li>)}</ol>
    </div>
  )
}
