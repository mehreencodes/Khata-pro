import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'
import { t } from '../../utils/theme'

const colorMap = {
  green: { bar: '#059669', iconBg: 'rgba(5,150,105,0.2)', iconColor: '#34D399', textColor: '#34D399' },
  amber: { bar: '#F59E0B', iconBg: 'rgba(245,158,11,0.2)', iconColor: '#FCD34D', textColor: '#FCD34D' },
  blue: { bar: '#3B82F6', iconBg: 'rgba(59,130,246,0.2)', iconColor: '#93C5FD', textColor: '#93C5FD' },
  purple: { bar: '#8B5CF6', iconBg: 'rgba(139,92,246,0.2)', iconColor: '#C4B5FD', textColor: '#C4B5FD' },
}

export default function KpiCard({ label, value, delta, deltaType = 'up', icon: Icon, color = 'green' }) {
  const c = colorMap[color]

  return (
    <div style={{
      background: t.bgCard,
      border: `1px solid ${t.border}`,
      borderRadius: 14, padding: '20px',
      position: 'relative', overflow: 'hidden',
      boxShadow: t.shadowSm,
      cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = t.shadowSm }}
    >
      {/* Top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: c.bar, borderRadius: '14px 14px 0 0' }} />
      {/* Glow */}
      <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, background: c.bar, borderRadius: '50%', opacity: 0.07 }} />

      <div style={{ width: 38, height: 38, background: c.iconBg, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
        <Icon size={19} color={c.iconColor} strokeWidth={1.8} />
      </div>

      <div style={{ fontSize: 10, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: t.text1, fontFamily: t.fontSerif, letterSpacing: '-0.02em', marginBottom: 8, lineHeight: 1 }}>{value}</div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: c.textColor }}>
        {deltaType === 'up' && <TrendingUp size={12} />}
        {deltaType === 'down' && <TrendingDown size={12} />}
        {deltaType === 'warn' && <AlertTriangle size={12} />}
        {delta}
      </div>
    </div>
  )
}