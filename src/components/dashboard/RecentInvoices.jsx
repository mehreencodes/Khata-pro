import { useNavigate } from 'react-router-dom'
import Badge from '../ui/Badge'
import Avatar from '../ui/Avatar'
import { MessageCircle, FileText, ArrowRight } from 'lucide-react'
import { t } from '../../utils/theme'

const invoices = [
  { id: '#INV-043', customer: 'Sana Boutique', items: 'Lawn suits × 3', amount: '₨8,400', status: 'paid' },
  { id: '#INV-042', customer: 'Home Chef Fatima', items: 'Catering order', amount: '₨15,000', status: 'pending' },
  { id: '#INV-041', customer: 'Meena Cosmetics', items: 'Lipstick, Foundation', amount: '₨3,200', status: 'partial' },
  { id: '#INV-040', customer: 'Aunty Tiffin Wali', items: 'Monthly tiffin', amount: '₨6,000', status: 'pending' },
  { id: '#INV-039', customer: 'Raza General Store', items: 'Grocery × 12', amount: '₨4,750', status: 'paid' },
]

export default function RecentInvoices() {
  const navigate = useNavigate()

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px', boxShadow: t.shadowSm, overflowX: 'auto' }}>
      <div className="recentInvoicesList"  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
       
          <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Recent Invoices</div>
          <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Last 5 transactions</div>
        </div>
        <button onClick={() => navigate('/khata')} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '6px 12px', fontSize: 11, fontWeight: 600,
          color: t.greenText, background: t.greenLight,
          border: '1px solid rgba(5,150,105,0.2)',
          borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
        }}>
          View All <ArrowRight size={12} />
        </button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 460 }}>
        <thead>
          <tr>
            {['Customer', 'Items', 'Amount', 'Status', ''].map(h => (
              <th key={h} style={{ textAlign: 'left', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: t.text4, padding: '0 12px 10px', borderBottom: `1px solid ${t.border}` }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv, idx) => (
            <tr key={inv.id}
              style={{ transition: 'background 0.12s' }}
              onMouseEnter={e => e.currentTarget.style.background = t.bgHover}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <td style={{ padding: '11px 12px', borderBottom: idx === invoices.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={inv.customer} size="sm" />
                  <div>
                    <div style={{ fontWeight: 600, color: t.text1, fontSize: 12 }}>{inv.customer}</div>
                    <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>{inv.id}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding: '11px 12px', color: t.text3, borderBottom: idx === invoices.length - 1 ? 'none' : `1px solid ${t.border}` }}>{inv.items}</td>
              <td style={{ padding: '11px 12px', fontWeight: 700, color: t.text1, borderBottom: idx === invoices.length - 1 ? 'none' : `1px solid ${t.border}` }}>{inv.amount}</td>
              <td style={{ padding: '11px 12px', borderBottom: idx === invoices.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                <Badge type={inv.status}>{inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}</Badge>
              </td>
              <td style={{ padding: '11px 12px', borderBottom: idx === invoices.length - 1 ? 'none' : `1px solid ${t.border}` }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[
                    { icon: <MessageCircle size={11} />, hBg: t.greenLight, hC: t.greenText },
                    { icon: <FileText size={11} />, hBg: 'rgba(239,68,68,0.15)', hC: '#FCA5A5' },
                  ].map(({ icon, hBg, hC }, i) => (
                    <button key={i} style={{
                      width: 26, height: 26, border: `1px solid ${t.border}`,
                      borderRadius: 7, background: 'none', color: t.text4,
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.15s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = hBg; e.currentTarget.style.color = hC }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.text4 }}
                    >{icon}</button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}