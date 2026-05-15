export const baseBtn = 'font-display-lg text-body-md uppercase tracking-wider scale-95 active:scale-90 transition-transform'
export const navLink = `${baseBtn} text-on-surface hover:text-primary-container transition-colors duration-300 hover:skew-x-[-8deg] hover:bg-primary-container hover:text-on-primary-container transition-all px-4 py-2`
export const navLinkActive = `${navLink} text-primary-container border-b-2 border-primary-container pb-1 font-bold italic`

export const TEX_SVG = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E"

export function tierBadgeColor(tier) {
  const map = { S: 'bg-primary-container text-on-primary-container', A: 'bg-surface-variant text-on-surface', B: 'bg-surface-variant text-on-surface' }
  return map[tier] || map.B
}

export function tierBorderColor(tier) {
  const map = { S: 'border-tertiary-container', A: 'border-secondary-container', B: 'border-tertiary-container' }
  return map[tier] || 'border-surface-variant'
}

export function typeTagColor(type) {
  const map = { optimal: 'bg-tertiary-container text-on-tertiary-container', highDamage: 'bg-error-container text-error', 'high-damage': 'bg-error-container text-error', meterless: 'bg-surface-variant text-on-surface', corner: 'bg-secondary-container/20 text-secondary-fixed' }
  return map[type] || 'bg-surface-variant text-outline'
}
