import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { FileText, Search, Download, Plus } from 'lucide-react'
import { t } from '../../utils/theme'

const defaultCustomers = [
  { name: 'Sana Boutique', total: 42000, paid: 42000, pending: 0, orders: 42, last: '28 May 2026', status: 'paid' },
  { name: 'Home Chef Fatima', total: 30000, paid: 15000, pending: 15000, orders: 18, last: '30 May 2026', status: 'pending' },
  { name: 'Meena Cosmetics', total: 9600, paid: 6400, pending: 3200, orders: 11, last: '29 May 2026', status: 'partial' },
  { name: 'Aunty Tiffin Wali', total: 18000, paid: 12000, pending: 6000, orders: 24, last: '27 May 2026', status: 'pending' },
  { name: 'Raza General Store', total: 28500, paid: 28500, pending: 0, orders: 31, last: '25 May 2026', status: 'paid' },
]

const statusLabel = { paid: 'Cleared', pending: 'Pending', partial: 'Partial' }
const filters = ['All', 'Pending', 'Cleared']

export default function KhataTable() {
  const navigate = useNavigate()
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')
  const [customers, setCustomers] = useState(defaultCustomers)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('customers') || '[]')
    if (saved.length > 0) {
      const merged = [...defaultCustomers]
      saved.forEach(c => {
        if (!merged.find(m => m.name === c.name)) {
          merged.push({ name: c.name, total: c.totalSales || 0, paid: c.status === 'Paid' ? c.totalSales : 0, pending: c.status === 'Pending' ? c.totalSales : 0, orders: c.orders || 1, last: c.last || 'Today', status: c.status?.toLowerCase() || 'pending' })
        }
      })
      setCustomers(merged)
    }
  }, [])

  const filtered = customers.filter(c => {
    const matchF = active === 'All' ? true : active === 'Pending' ? c.pending > 0 : c.pending === 0
    const matchS = c.name.toLowerCase().includes(search.toLowerCase())
    return matchF && matchS
  })

  const totalBusiness = filtered.reduce((s, c) => s + c.total, 0)
  const totalPaid = filtered.reduce((s, c) => s + c.paid, 0)
  const totalPending = filtered.reduce((s, c) => s + c.pending, 0)

  const handleExport = () => {
    const csv = [['Customer', 'Total', 'Paid', 'Pending', 'Orders', 'Last Date', 'Status'], ...filtered.map(c => [c.name, c.total, c.paid, c.pending, c.orders, c.last, c.status])].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'khata-book.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const th = { textAlign: 'left', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: t.text4, padding: '9px 12px', borderBottom: `1px solid ${t.border}`, whiteSpace: 'nowrap', background: t.bgCard2 }

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '22px', boxShadow: t.shadowSm }}>

      {/* Header */}
      <div className="accounts-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: t.text1 }}>All Accounts</div>
          <div style={{ fontSize: 11, color: t.text4, marginTop: 2 }}>{filtered.length} customers · Complete payment history</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', border: `1px solid ${t.border}`, borderRadius: 9, background: t.bgInput }}>
            <Search size={13} color={t.text4} />
            <input type="text" placeholder="Search customer..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ fontSize: 12, border: 'none', background: 'transparent', outline: 'none', color: t.text1, width: 130, fontFamily: 'inherit' }} />
          </div>

          <div style={{ display: 'flex', background: t.bgInput, borderRadius: 9, padding: '3px', gap: 2, border: `1px solid ${t.border}` }}>
            {filters.map(f => (
              <button key={f} onClick={() => setActive(f)} style={{
                padding: '6px 14px', fontSize: 11, fontWeight: active === f ? 700 : 500,
                borderRadius: 7, border: 'none',
                background: active === f ? t.green : 'transparent',
                color: active === f ? 'white' : t.text3,
                cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
              }}>{f}</button>
            ))}
          </div>
<div className="headerButtons">
          <button  className="headerBtn" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 11, fontWeight: 600, color: t.text2, background: t.bgInput, border: `1px solid ${t.border}`, borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.background = t.greenLight}
            onMouseLeave={e => e.currentTarget.style.background = t.bgInput}
          >
            <Download size={13} /> Export
          </button>

          <button  className="headerBtn" onClick={() => navigate('/invoice')} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 11, fontWeight: 600, color: 'white', background: t.green, border: 'none', borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen }}>
            <Plus size={13} /> New Invoice
          </button>
          </div>
        </div>
      </div>

      {/* Summary Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 18, padding: '14px 16px', background: t.bgCard2, borderRadius: 10, border: `1px solid ${t.border}` }}>
        {[
          { label: 'Total Business', value: totalBusiness, color: t.text1 },
          { label: 'Total Collected', value: totalPaid, color: t.greenText },
          { label: 'Total Pending', value: totalPending, color: t.redText },
        ].map(k => (
          <div key={k.label}>
            <div style={{ fontSize: 10, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>{k.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: k.color, fontFamily: t.fontSerif }}>₨{k.value.toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 640 }}>
          <thead>
            <tr>
              {['Customer', 'Total Sale', 'Collected', 'Pending', 'Orders', 'Last Transaction', 'Status', ''].map(h => (
                <th key={h} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, idx) => (
              <tr key={c.name} style={{ transition: 'background 0.12s', cursor: 'default' }}
                onMouseEnter={e => e.currentTarget.style.background = t.bgHover}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={c.name} />
                    <div style={{ fontWeight: 600, color: t.text1, fontSize: 12 }}>{c.name}</div>
                  </div>
                </td>
                <td style={{ padding: '13px 12px', fontWeight: 600, color: t.text1, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>₨{c.total.toLocaleString()}</td>
                <td style={{ padding: '13px 12px', fontWeight: 600, color: t.greenText, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>₨{c.paid.toLocaleString()}</td>
                <td style={{ padding: '13px 12px', fontWeight: 700, color: c.pending > 0 ? t.redText : t.greenText, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                  {c.pending > 0 ? '₨' + c.pending.toLocaleString() : '—'}
                </td>
                <td style={{ padding: '13px 12px', color: t.text3, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>{c.orders}</td>
                <td style={{ padding: '13px 12px', color: t.text3, borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}`, whiteSpace: 'nowrap' }}>{c.last}</td>
                <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                  <Badge type={c.status}>{statusLabel[c.status]}</Badge>
                </td>
                <td style={{ padding: '13px 12px', borderBottom: idx === filtered.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                  <button style={{ width: 28, height: 28, border: `1px solid ${t.border}`, borderRadius: 7, background: 'none', color: t.text4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = t.greenLight; e.currentTarget.style.color = t.greenText }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.text4 }}
                  >
                    <FileText size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: t.text4 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>No customers found</div>
            <div style={{ fontSize: 11, marginTop: 4 }}>Try adjusting your search or filter</div>
          </div>
        )}
      </div>
    </div>
  )
}