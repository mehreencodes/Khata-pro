import { t } from '../../utils/theme'

const customers = [
  { name: 'Sana Boutique', orders: 42, amount: '₨42,000', raw: 42000, color: '#059669' },
  { name: 'Home Chef Fatima', orders: 18, amount: '₨30,000', raw: 30000, color: '#8B5CF6' },
  { name: 'Raza General Store', orders: 31, amount: '₨28,500', raw: 28500, color: '#F59E0B' },
  { name: 'Aunty Tiffin Wali', orders: 24, amount: '₨18,000', raw: 18000, color: '#EC4899' },
  { name: 'Meena Cosmetics', orders: 11, amount: '₨9,600', raw: 9600, color: '#3B82F6' },
]

const max = Math.max(...customers.map(c => c.raw))

const avatarColors = [
  { bg: 'rgba(5,150,105,0.2)', text: '#34D399' },
  { bg: 'rgba(139,92,246,0.2)', text: '#C4B5FD' },
  { bg: 'rgba(245,158,11,0.2)', text: '#FCD34D' },
  { bg: 'rgba(236,72,153,0.2)', text: '#F9A8D4' },
  { bg: 'rgba(59,130,246,0.2)', text: '#93C5FD' },
]

export default function TopCustomers() {
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px', boxShadow: t.shadowSm }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Top Customers</div>
        <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Ranked by total sales</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {customers.map((c, i) => {
          const ac = avatarColors[i]
          const initials = c.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
          const pct = Math.round((c.raw / max) * 100)

          return (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i === customers.length - 1 ? 'none' : `1px solid ${t.border}` }}>
              <div style={{ width: 20, fontSize: 11, fontWeight: 700, color: t.text4, flexShrink: 0, textAlign: 'center' }}>{i + 1}</div>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: ac.bg, color: ac.text, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                {initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: t.text1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: t.text1, marginLeft: 8, flexShrink: 0 }}>{c.amount}</div>
                </div>
                <div style={{ width: '100%', height: 5, background: t.bg, borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ width: pct + '%', height: '100%', background: c.color, borderRadius: 10, transition: 'width 0.6s ease' }} />
                </div>
                <div style={{ fontSize: 10, color: t.text4, marginTop: 3 }}>{c.orders} orders</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}