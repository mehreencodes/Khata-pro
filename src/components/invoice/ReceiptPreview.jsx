// import { MessageCircle, Download, Database, Printer } from 'lucide-react'
import { MessageCircle, Download, Database, Printer } from 'lucide-react'
import { jsPDF } from 'jspdf'
import { t } from '../../utils/theme'

export default function ReceiptPreview({ customer, items, total }) {
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  const invNum = '#INV-150'



  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = () => {
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.text(customer.name || 'Customer Name', 20, 20)

    doc.setFontSize(11)
    doc.text(customer.phone || '+92 3XX XXXXXXX', 20, 30)
    doc.text(`${today} - ${invNum}`, 20, 40)

    let y = 60

    items.forEach(item => {
      doc.text(
        `${item.desc || 'Item'} x${item.qty}`,
        20,
        y
      )

      doc.text(
        `Rs. ${(item.price * item.qty).toLocaleString('en-PK')}`,
        140,
        y
      )

      y += 10
    })

    y += 10

    doc.setFontSize(14)
    doc.text(
      `TOTAL: Rs. ${total.toLocaleString('en-PK')}`,
      20,
      y
    )

    doc.save(`receipt-${Date.now()}.pdf`)
  }

  return (
    <div style={{
      background: t.bgCard, border: `1px solid ${t.border}`,
      borderRadius: 14, padding: '22px',
      boxShadow: t.shadowSm,
      position: 'sticky', top: 24,
      display: 'flex', flexDirection: 'column', gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 3, height: 20, background: t.green, borderRadius: 4 }} />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Receipt Preview</div>
          <div style={{ fontSize: 11, color: t.text4, marginTop: 1 }}>Updates in real time</div>
        </div>
      </div>

      {/* Paper */}
      <div style={{
        background: '#162032',
        border: `1.5px dashed rgba(255,255,255,0.1)`,
        borderRadius: 12, padding: '20px',
        fontFamily: "'Courier New', monospace",
        fontSize: 11.5, color: t.text2, lineHeight: 1.7,
      }}>
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: t.text1 }}>
            {customer.name || 'Customer Name'}
          </div>
          <div style={{ fontSize: 10.5, color: t.text3, marginTop: 3 }}>{customer.phone || '+92 3XX XXXXXXX'}</div>
          <div style={{ fontSize: 10.5, color: t.text4, marginTop: 2 }}>{today} · {invNum}</div>
        </div>

        <div style={{ borderTop: `1px dashed rgba(255,255,255,0.1)`, margin: '12px 0' }} />

        {items.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0' }}>
            <span style={{ color: t.text2 }}>{item.desc || 'Item'} × {item.qty}</span>
            <span style={{ fontWeight: 600, color: t.text1 }}>₨{(item.price * item.qty).toLocaleString('en-PK')}</span>
          </div>
        ))}

        <div style={{ borderTop: `1px dashed rgba(255,255,255,0.1)`, margin: '12px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14, color: t.text1 }}>
          <span>TOTAL</span>
          <span style={{ color: t.greenText }}>₨{total.toLocaleString('en-PK')}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: t.text4, marginTop: 4 }}>
          <span>Status</span>
          <span style={{
            fontWeight: 700,
            color: customer.status === 'Paid' ? '#34D399' : customer.status === 'Pending' ? '#FCD34D' : '#93C5FD',
          }}>
            {customer.status}
          </span>
        </div>

        <div style={{ borderTop: `1px dashed rgba(255,255,255,0.1)`, margin: '12px 0' }} />

        <div style={{ textAlign: 'center', fontSize: 10, color: t.text4 }}>
          Generated via <span style={{ color: t.greenText, fontWeight: 700 }}>Quick Khata</span>
          <br /><span style={{ color: t.text4 }}>quickkhata.app</span>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          padding: '11px', background: '#25D366', color: 'white',
          border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600,
          cursor: 'pointer', fontFamily: 'inherit',
          boxShadow: '0 2px 8px rgba(37,211,102,0.3)', transition: 'all 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#1da851'}
          onMouseLeave={e => e.currentTarget.style.background = '#25D366'}
        >
          <MessageCircle size={16} /> Share on WhatsApp
        </button>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {/* [
            { bg: t.blueLight, color: t.blueText, icon: <Download size={14} />, label: 'Download PDF' },
            { bg: t.purpleLight, color: t.purpleText, icon: <Printer size={14} />, label: 'Print' },
          ] */}
          {
            [
              {
                bg: t.blueLight,
                color: t.blueText,
                icon: <Download size={14} />,
                label: 'Download PDF',
                onClick: handleDownloadPDF,
              },
              {
                bg: t.purpleLight,
                color: t.purpleText,
                icon: <Printer size={14} />,
                label: 'Print',
                onClick: handlePrint,
              },
            ]

              .map(btn => (
                <button key={btn.label} onClick={btn.onClick} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  padding: '9px', background: btn.bg, color: btn.color,
                  border: `1px solid ${btn.color}30`,
                  borderRadius: 10, fontSize: 12, fontWeight: 600,
                  cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
                }}>
                  {btn.icon} {btn.label}
                </button>
              ))}
        </div>
      </div>

      {/* IndexedDB */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', background: t.greenLight,
        border: `1px solid rgba(5,150,105,0.3)`, borderRadius: 10,
      }}>
        <Database size={14} color={t.greenText} style={{ flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: t.greenText }}>Auto-saved to IndexedDB</div>
          <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>Safe even when offline</div>
        </div>
      </div>
    </div>
  )
}