import { t } from '../../utils/theme'

const variants = {
  paid: { bg: 'rgba(5,150,105,0.15)', color: '#34D399' },
  pending: { bg: 'rgba(245,158,11,0.15)', color: '#FCD34D' },
  partial: { bg: 'rgba(59,130,246,0.15)', color: '#93C5FD' },
  vip: { bg: 'rgba(139,92,246,0.15)', color: '#C4B5FD' },
  clear: { bg: 'rgba(5,150,105,0.15)', color: '#34D399' },
}

export default function Badge({ type = 'paid', children }) {
  const v = variants[type] || variants.paid
  return (
    <span style={{
      display: 'inline-flex',
      padding: '3px 9px',
      borderRadius: 20,
      fontSize: 10, fontWeight: 700,
      letterSpacing: '0.02em',
      background: v.bg,
      color: v.color,
    }}>
      {children}
    </span>
  )
}