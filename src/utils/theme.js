const applyAccent = (hex) => {
  const r = parseInt(hex.slice(1,3),16)
  const g = parseInt(hex.slice(3,5),16)
  const b = parseInt(hex.slice(5,7),16)
  const rgb = `${r},${g},${b}`
  document.documentElement.style.setProperty('--accent',        hex)
  document.documentElement.style.setProperty('--accent-dark',   shadeColor(hex, -15))
  document.documentElement.style.setProperty('--accent-rgb',    rgb)
  document.documentElement.style.setProperty('--accent-light',  `rgba(${rgb},0.15)`)
  document.documentElement.style.setProperty('--accent-text',   hex)
  document.documentElement.style.setProperty('--accent-shadow', `0 4px 20px rgba(${rgb},0.35)`)
}

const shadeColor = (hex, percent) => {
  const num  = parseInt(hex.replace('#',''), 16)
  const amt  = Math.round(2.55 * percent)
  const R    = Math.min(255, Math.max(0, (num >> 16) + amt))
  const G    = Math.min(255, Math.max(0, (num >> 8 & 0x00FF) + amt))
  const B    = Math.min(255, Math.max(0, (num & 0x0000FF) + amt))
  return '#' + (0x1000000 + R*0x10000 + G*0x100 + B).toString(16).slice(1)
}

// Apply on load
const saved = JSON.parse(localStorage.getItem('appSettings') || '{}')
applyAccent(saved.accentColor || '#059669')

export { applyAccent }

export const t = {
  bg:          '#0F172A',
  bgCard:      '#1E293B',
  bgCard2:     '#162032',
  bgHover:     '#243044',
  bgInput:     '#162032',
  border:      'rgba(255,255,255,0.08)',
  border2:     'rgba(255,255,255,0.13)',
  text1:       '#F1F5F9',
  text2:       '#CBD5E1',
  text3:       '#94A3B8',
  text4:       '#64748B',

  // ── These now use CSS variables ──
  green:       'var(--accent)',
  greenDark:   'var(--accent-dark)',
  greenLight:  'var(--accent-light)',
  greenMid:    'var(--accent-light)',
  greenText:   'var(--accent-text)',
  shadowGreen: 'var(--accent-shadow)',

  // fixed colors
  amber:       '#F59E0B',
  amberLight:  'rgba(245,158,11,0.15)',
  amberText:   '#FCD34D',
  blue:        '#3B82F6',
  blueLight:   'rgba(59,130,246,0.15)',
  blueText:    '#93C5FD',
  purple:      '#8B5CF6',
  purpleLight: 'rgba(139,92,246,0.15)',
  purpleText:  '#C4B5FD',
  red:         '#EF4444',
  redLight:    'rgba(239,68,68,0.15)',
  redText:     '#FCA5A5',

  font:        "'Plus Jakarta Sans', sans-serif",
  fontSerif:   "'Lora', serif",
  shadow:      '0 4px 24px rgba(0,0,0,0.4)',
  shadowSm:    '0 2px 8px rgba(0,0,0,0.3)',
}