import { clothSvg, weave } from '@/lib/heddle'

/* A box filled with cloth */
export function Cloth({ code, id, size, className = '', ...props }) {
  return <div className={`cloth ${className}`} {...props} dangerouslySetInnerHTML={{ __html: clothSvg(weave(code), { id, size }) }} />
}
/* The address of the playground with this text in it */
export const openIn = (code) => `/playground#${encodeURIComponent(code)}`
