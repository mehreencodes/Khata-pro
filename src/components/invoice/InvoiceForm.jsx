import { useState } from 'react'
import ReceiptPreview from './ReceiptPreview'
import { Plus, Trash2, Save, CheckCircle } from 'lucide-react'
import { t } from '../../utils/theme'

export default function InvoiceForm() {
  const [saved, setSaved] = useState(false)
  const [customer, setCustomer] = useState({ name: '', phone: '', status: 'Pending' })
  const [items, setItems] = useState([{ id: 1, desc: '', price: 0, qty: 1 }])

  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const addItem = () => setItems(p => [...p, { id: Date.now(), desc: '', price: 0, qty: 1 }])
  const removeItem = id => items.length > 1 && setItems(p => p.filter(i => i.id !== id))
  const updateItem = (id, field, value) => setItems(p => p.map(i => i.id === id ? { ...i, [field]: value } : i))

  const handleSave = () => {
    if (!customer.name) return alert('Please enter customer name')
    const existing = JSON.parse(localStorage.getItem('invoices') || '[]')
    const invoice = {
      id: Date.now(),
      invNo: '#INV-' + (150 + existing.length),
      customer, items, total,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: customer.status,
    }
    localStorage.setItem('invoices', JSON.stringify([invoice, ...existing]))
    const customers = JSON.parse(localStorage.getItem('customers') || '[]')
    if (!customers.find(c => c.phone === customer.phone) && customer.phone) {
      localStorage.setItem('customers', JSON.stringify([
        { id: Date.now(), ...customer, totalSales: total, orders: 1, last: invoice.date },
        ...customers
      ]))
    }
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      setCustomer({ name: '', phone: '', status: 'Pending' })
      setItems([{ id: 1, desc: '', price: 0, qty: 1 }])
    }, 2500)
  }

  const card = {
    background: t.bgCard, border: `1px solid ${t.border}`,
    borderRadius: 14, padding: '22px', boxShadow: t.shadowSm,
  }

  const inputStyle = {
    width: '100%', padding: '10px 14px', fontSize: 13,
    border: `1px solid ${t.border2}`, borderRadius: 10,
    background: t.bgInput, color: t.text1,
    fontFamily: 'inherit', outline: 'none', transition: 'all 0.15s',
  }

  const onFocus = e => {
    e.target.style.borderColor = t.green
    e.target.style.background = t.bgCard
    e.target.style.boxShadow = `0 0 0 3px ${t.greenLight}`
  }
  const onBlur = e => {
    e.target.style.borderColor = t.border2
    e.target.style.background = t.bgInput
    e.target.style.boxShadow = 'none'
  }

  const labelStyle = {
    display: 'block', fontSize: 10, fontWeight: 700,
    color: t.text3, textTransform: 'uppercase',
    letterSpacing: '0.07em', marginBottom: 6,
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}>

      {/* LEFT */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {saved && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: t.greenLight, border: `1px solid rgba(5,150,105,0.3)`, borderRadius: 10, fontSize: 13, fontWeight: 600, color: t.greenText }}>
            <CheckCircle size={16} /> Invoice saved successfully!
          </div>
        )}

        {/* Customer Card */}
        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{ width: 3, height: 20, background: t.green, borderRadius: 4 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Customer Details</div>
              <div style={{ fontSize: 11, color: t.text4, marginTop: 1 }}>Who is this invoice for?</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={labelStyle}>Customer Name *</label>
              <input type="text" value={customer.name}
                onChange={e => setCustomer({ ...customer, name: e.target.value })}
                placeholder="e.g. Sana Boutique"
                style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label style={labelStyle}>WhatsApp Number</label>
              <input type="tel" value={customer.phone}
                onChange={e => setCustomer({ ...customer, phone: e.target.value })}
                placeholder="+92 3XX XXXXXXX"
                style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label style={labelStyle}>Payment Status</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { label: 'Pending', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)' },
                  { label: 'Paid', color: '#059669', bg: 'rgba(5,150,105,0.15)', border: 'rgba(5,150,105,0.4)' },
                  { label: 'Partial', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.4)' },
                ].map(s => (
                  <button key={s.label} onClick={() => setCustomer({ ...customer, status: s.label })} style={{
                    flex: 1, padding: '9px 0', fontSize: 12, fontWeight: 600,
                    borderRadius: 10, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
                    border: customer.status === s.label ? `1.5px solid ${s.border}` : `1.5px solid ${t.border}`,
                    background: customer.status === s.label ? s.bg : t.bgInput,
                    color: customer.status === s.label ? s.color : t.text3,
                  }}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Items Card */}
        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 3, height: 20, background: t.green, borderRadius: 4 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Items</div>
                <div style={{ fontSize: 11, color: t.text4, marginTop: 1 }}>{items.length} item{items.length > 1 ? 's' : ''} added</div>
              </div>
            </div>
            <button onClick={addItem} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', fontSize: 12, fontWeight: 600,
              color: t.greenText, background: t.greenLight,
              border: `1.5px solid rgba(5,150,105,0.3)`,
              borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = t.green; e.currentTarget.style.color = 'white' }}
              onMouseLeave={e => { e.currentTarget.style.background = t.greenLight; e.currentTarget.style.color = t.greenText }}
            >
              <Plus size={14} /> Add Item
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px 70px 36px', gap: 8, marginBottom: 8 }}>
            {['Description', 'Price ₨', 'Qty', ''].map(h => (
              <div key={h} style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: t.text4 }}>{h}</div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.map(item => (
              <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '1fr 90px 70px 36px', gap: 8, alignItems: 'center' }}>
                <input type="text" value={item.desc}
                  onChange={e => updateItem(item.id, 'desc', e.target.value)}
                  placeholder="Item name"
                  style={{ ...inputStyle, padding: '9px 12px', fontSize: 12 }}
                  onFocus={onFocus} onBlur={onBlur} />
                <input type="number" value={item.price || ''}
                  onChange={e => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  style={{ ...inputStyle, padding: '9px 10px', fontSize: 12 }}
                  onFocus={onFocus} onBlur={onBlur} />
                <input type="number" value={item.qty}
                  onChange={e => updateItem(item.id, 'qty', parseInt(e.target.value) || 1)}
                  style={{ ...inputStyle, padding: '9px 10px', fontSize: 12 }}
                  onFocus={onFocus} onBlur={onBlur} />
                <button onClick={() => removeItem(item.id)} style={{
                  width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${t.border}`, borderRadius: 9,
                  background: 'none', color: t.text4, cursor: 'pointer', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = t.redLight; e.currentTarget.style.color = t.redText }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.text4 }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, paddingTop: 16, borderTop: `1px dashed ${t.border2}` }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Total Amount</div>
              <div style={{ fontSize: 10, color: t.text4, marginTop: 2 }}>{items.length} items · auto calculated</div>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: t.greenText, fontFamily: t.fontSerif, letterSpacing: '-0.02em' }}>
              ₨{total.toLocaleString('en-PK')}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button onClick={handleSave} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          padding: '13px', background: saved ? t.greenDark : t.green,
          color: 'white', border: 'none', borderRadius: 12,
          fontSize: 14, fontWeight: 700, cursor: 'pointer',
          fontFamily: 'inherit', boxShadow: t.shadowGreen, transition: 'all 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = t.greenDark}
          onMouseLeave={e => e.currentTarget.style.background = saved ? t.greenDark : t.green}
        >
          {saved ? <CheckCircle size={17} /> : <Save size={17} />}
          {saved ? 'Invoice Saved!' : 'Save Invoice'}
        </button>
      </div>

      {/* RIGHT */}
      <ReceiptPreview customer={customer} items={items} total={total} />
    </div>
  )
}