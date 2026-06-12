import { useState } from 'react'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import { Eye, UserPlus, Search, Phone, TrendingUp, Users } from 'lucide-react'
import { t } from '../utils/theme'

const allCustomers = [
  { name: 'Sana Boutique', type: 'Fashion & Clothing', phone: '+92 333 1234567', sales: 42000, orders: 42, last: '28 May 2026', status: 'paid', trend: '+12%' },
  { name: 'Home Chef Fatima', type: 'Food Delivery', phone: '+92 301 9876543', sales: 30000, orders: 18, last: '30 May 2026', status: 'pending', trend: '+8%' },
  { name: 'Raza General Store', type: 'Grocery & Retail', phone: '+92 321 5554321', sales: 28500, orders: 31, last: '25 May 2026', status: 'paid', trend: '+5%' },
  { name: 'Aunty Tiffin Wali', type: 'Tiffin Service', phone: '+92 311 7778888', sales: 18000, orders: 24, last: '27 May 2026', status: 'pending', trend: '+18%' },
  { name: 'Meena Cosmetics', type: 'Beauty & Skincare', phone: '+92 345 2223344', sales: 9600, orders: 11, last: '29 May 2026', status: 'partial', trend: '+3%' },
]

const statusLabel = { paid: 'Cleared', pending: 'Pending', partial: 'Partial' }
const filters = ['All', 'Cleared', 'Pending', 'Partial']

export default function Customers() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [hovered, setHovered] = useState(null)

  const filtered = allCustomers.filter(c => {
    const ms = c.name.toLowerCase().includes(search.toLowerCase()) || c.type.toLowerCase().includes(search.toLowerCase())
    const mf = filter === 'All' ? true : filter === 'Cleared' ? c.status === 'paid' : filter === 'Pending' ? c.status === 'pending' : c.status === 'partial'
    return ms && mf
  })

  const totalSales = allCustomers.reduce((s, c) => s + c.sales, 0)
  const totalPending = allCustomers.filter(c => c.status !== 'paid').length
  const totalOrders = allCustomers.reduce((s, c) => s + c.orders, 0)

  const card = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '22px', boxShadow: t.shadowSm }
  const th = { textAlign: 'left', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: t.text4, padding: '9px 12px', borderBottom: `1px solid ${t.border}`, whiteSpace: 'nowrap', background: t.bgCard2 }

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', background: t.bg, display: 'flex', flexDirection: 'column', gap: '20px', minHeight: 0 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif }}>Customers</h1>
          <p style={{ fontSize: 12, color: t.text4, marginTop: 4 }}>Manage all your customers and payment history</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px', background: t.green, color: 'white', border: 'none', borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen, transition: 'all 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = t.greenDark}
          onMouseLeave={e => e.currentTarget.style.background = t.green}
        >
          <UserPlus size={15} /> Add Customer
        </button>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[
          { label: 'Total Customers', value: allCustomers.length, sub: '4 new this month', icon: Users, color: '#059669', bg: 'rgba(5,150,105,0.15)' },
          { label: 'Total Revenue', value: '₨' + totalSales.toLocaleString(), sub: 'All time sales', icon: TrendingUp, color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
          { label: 'Pending Accounts', value: totalPending, sub: 'Need follow-up', icon: Phone, color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
        ].map(k => (
          <div key={k.label} style={{ ...card, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 42, height: 42, background: k.bg, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <k.icon size={20} color={k.color} strokeWidth={1.8} />
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 3 }}>{k.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: t.text1, fontFamily: t.fontSerif, lineHeight: 1 }}>{k.value}</div>
              <div style={{ fontSize: 10, color: t.text4, marginTop: 3 }}>{k.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div style={card} className="customerCard">
        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>All Customers</div>
            <div style={{ fontSize: 11, color: t.text4, marginTop: 2 }}>Showing {filtered.length} of {allCustomers.length} customers</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', border: `1px solid ${t.border}`, borderRadius: 9, background: t.bgInput }}>
              <Search size={13} color={t.text4} />
              <input type="text" placeholder="Search by name or type..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ fontSize: 12, border: 'none', background: 'transparent', outline: 'none', color: t.text1, width: 170, fontFamily: 'inherit' }} />
            </div>
            <div style={{ display: 'flex', background: t.bgInput, borderRadius: 9, padding: '3px', gap: 2, border: `1px solid ${t.border}` }}>
              {filters.map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 12px', fontSize: 11, fontWeight: filter === f ? 700 : 500, borderRadius: 7, border: 'none', background: filter === f ? t.green : 'transparent', color: filter === f ? 'white' : t.text3, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 700 }}>
            <thead>
              <tr>
                {['#', 'Customer', 'Business Type', 'Contact', 'Total Sales', 'Orders', 'Last Order', 'Status', ''].map(h => (
                  <th key={h} style={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => (
                <tr key={c.name}
                  style={{ background: hovered === idx ? t.bgHover : 'transparent', transition: 'background 0.12s', cursor: 'default' }}
                  onMouseEnter={() => setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}`, color: t.text4, fontWeight: 600, fontSize: 11 }}>{idx + 1}</td>
                  <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar name={c.name} />
                      <div>
                        <div style={{ fontWeight: 700, color: t.text1, fontSize: 12 }}>{c.name}</div>
                        <div style={{ fontSize: 10, color: t.text4, marginTop: 1, display: 'flex', alignItems: 'center', gap: 3 }}>
                          <TrendingUp size={9} color={t.greenText} /> {c.trend} this month
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '13px 12px', color: t.text3, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>{c.type}</td>
                  <td style={{ padding: '13px 12px', color: t.text3, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}`, whiteSpace: 'nowrap' }}>{c.phone}</td>
                  <td style={{ padding: '13px 12px', fontWeight: 700, color: t.text1, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>₨{c.sales.toLocaleString()}</td>
                  <td style={{ padding: '13px 12px', color: t.text3, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>{c.orders}</td>
                  <td style={{ padding: '13px 12px', color: t.text3, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}`, whiteSpace: 'nowrap' }}>{c.last}</td>
                  <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                    <Badge type={c.status}>{statusLabel[c.status]}</Badge>
                  </td>
                  <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                    <button style={{ width: 30, height: 30, border: `1px solid ${t.border}`, borderRadius: 8, background: hovered === idx ? t.greenLight : 'none', color: hovered === idx ? t.greenText : t.text4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s' }}>
                      <Eye size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: t.text4 }}>
              <Users size={32} style={{ margin: '0 auto 10px', display: 'block', opacity: 0.3 }} />
              <div style={{ fontSize: 13, fontWeight: 600 }}>No customers found</div>
              <div style={{ fontSize: 11, marginTop: 4 }}>Try adjusting your search or filter</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}