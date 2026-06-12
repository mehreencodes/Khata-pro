import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { t } from '../../utils/theme'

const data = [
  { name: 'Sana Boutique', paid: 42000, pending: 0 },
  { name: 'Home Chef Fatima', paid: 15000, pending: 15000 },
  { name: 'Meena Cosmetics', paid: 6400, pending: 3200 },
  { name: 'Aunty Tiffin', paid: 12000, pending: 6000 },
  { name: 'Raza Store', paid: 28500, pending: 0 },
]

const fmt = v => '₨' + (v >= 1000 ? Math.round(v / 1000) + 'k' : v)
const tip = { fontSize: 12, borderRadius: 10, border: `1px solid rgba(255,255,255,0.1)`, background: '#1E293B', color: '#F1F5F9', fontFamily: 'inherit' }

export default function KhataChart() {
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '22px', boxShadow: t.shadowSm }}>

      <div className="paid-pending-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
        <div >
          <div style={{ fontSize: 14, fontWeight: 700, color: t.text1 }}>Paid vs Pending — Customer Overview</div>
          <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Stacked bar showing recovery per customer</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ padding: '5px 12px', background: t.greenLight, border: `1px solid rgba(5,150,105,0.3)`, borderRadius: 20, fontSize: 11, fontWeight: 600, color: t.greenText, display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.green, display: 'inline-block' }} />
            Collected ₨1,03,900
          </div>
          <div style={{ padding: '5px 12px', background: t.amberLight, border: `1px solid rgba(245,158,11,0.3)`, borderRadius: 20, fontSize: 11, fontWeight: 600, color: t.amberText, display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.amber, display: 'inline-block' }} />
            Pending ₨24,200
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        {[['#059669', 'Paid'], ['#F59E0B', 'Pending']].map(([c, l]) => (
          <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: t.text3 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: c, display: 'inline-block' }} />{l}
          </span>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={36} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} width={48} />
          <Tooltip formatter={(v, name) => ['₨' + v.toLocaleString(), name === 'paid' ? 'Paid' : 'Pending']} contentStyle={tip} />
          <Bar dataKey="paid" fill="#059669" radius={[0, 0, 0, 0]} stackId="s" />
          <Bar dataKey="pending" fill="#F59E0B" radius={[5, 5, 0, 0]} stackId="s" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}