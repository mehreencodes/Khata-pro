import { useState, useRef } from 'react'
import { Store, Phone, MapPin, Mail, Globe, Camera, Save, CheckCircle } from 'lucide-react'
import { t } from '../utils/theme'

export default function ShopInfo() {
  const [saved, setSaved] = useState(false)
  const [logoPreview, setLogoPreview] = useState(null)
  const fileRef = useRef(null)

  const [shop, setShop] = useState({
    name: 'My Quick Khata Shop', owner: 'Ahmed Khan',
    phone: '+92 301 1234567', email: 'ahmed@email.com',
    address: 'Main Bazaar, Lahore, Punjab', city: 'Lahore',
    website: 'www.myshop.com', tagline: 'Quality products at best prices',
    currency: '₨', category: 'Retail',
  })

  const handleSave = () => {
    localStorage.setItem('shopInfo', JSON.stringify({ ...shop, logo: logoPreview }))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleImageUpload = e => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setLogoPreview(ev.target.result)
    reader.readAsDataURL(file)
  }

  const card = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '22px', boxShadow: t.shadowSm }
  const inputStyle = { width: '100%', padding: '10px 14px', fontSize: 13, border: `1px solid ${t.border2}`, borderRadius: 10, background: t.bgInput, color: t.text1, fontFamily: 'inherit', outline: 'none', transition: 'all 0.15s' }
  const labelStyle = { display: 'block', fontSize: 10, fontWeight: 700, color: t.text3, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }
  const onFocus = e => { e.target.style.borderColor = t.green; e.target.style.background = t.bgCard; e.target.style.boxShadow = `0 0 0 3px ${t.greenLight}` }
  const onBlur = e => { e.target.style.borderColor = t.border2; e.target.style.background = t.bgInput; e.target.style.boxShadow = 'none' }

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', background: t.bg, display: 'flex', flexDirection: 'column', gap: 20, minHeight: 0 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif }}>Shop Info</h1>
          <p style={{ fontSize: 12, color: t.text4, marginTop: 4 }}>Your business details — shown on every receipt</p>
        </div>
        <button onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 20px', background: saved ? t.greenDark : t.green, color: 'white', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen, transition: 'all 0.2s' }}>
          {saved ? <CheckCircle size={15} /> : <Save size={15} />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {saved && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: t.greenLight, border: `1px solid rgba(5,150,105,0.3)`, borderRadius: 10, fontSize: 13, fontWeight: 500, color: t.greenText }}>
          <CheckCircle size={16} /> Shop information saved successfully!
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Identity */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{ width: 3, height: 20, background: t.green, borderRadius: 4 }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Shop Identity</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ position: 'relative' }}>
                {logoPreview ? (
                  <img src={logoPreview} alt="logo" style={{ width: 72, height: 72, borderRadius: 16, objectFit: 'cover', boxShadow: t.shadow }} />
                ) : (
                  <div style={{ width: 72, height: 72, background: t.green, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: t.shadowGreen }}>
                    <Store size={30} color="white" strokeWidth={1.5} />
                  </div>
                )}
                <button onClick={() => fileRef.current.click()} style={{ position: 'absolute', bottom: -4, right: -4, width: 26, height: 26, background: t.bgCard, border: `1.5px solid ${t.border}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: t.shadowSm, transition: 'all 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = t.greenLight}
                  onMouseLeave={e => e.currentTarget.style.background = t.bgCard}
                >
                  <Camera size={12} color={t.greenText} />
                </button>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: t.text1, fontFamily: t.fontSerif }}>{shop.name}</div>
                <div style={{ fontSize: 11, color: t.text4, marginTop: 2 }}>{shop.tagline}</div>
                <div style={{ fontSize: 11, color: t.greenText, marginTop: 2, fontWeight: 600 }}>{shop.category}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                  <button onClick={() => fileRef.current.click()} style={{ fontSize: 10, fontWeight: 600, color: t.greenText, background: t.greenLight, border: `1px solid rgba(5,150,105,0.3)`, borderRadius: 6, padding: '3px 10px', cursor: 'pointer', fontFamily: 'inherit' }}>
                    {logoPreview ? 'Change Logo' : 'Upload Logo'}
                  </button>
                  {logoPreview && (
                    <button onClick={() => setLogoPreview(null)} style={{ fontSize: 10, fontWeight: 600, color: t.redText, background: t.redLight, border: `1px solid rgba(239,68,68,0.3)`, borderRadius: 6, padding: '3px 10px', cursor: 'pointer', fontFamily: 'inherit' }}>
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div><label style={labelStyle}>Shop Name</label><input type="text" value={shop.name} onChange={e => setShop({ ...shop, name: e.target.value })} style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
              <div><label style={labelStyle}>Tagline</label><input type="text" value={shop.tagline} onChange={e => setShop({ ...shop, tagline: e.target.value })} placeholder="Quality products at best prices" style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
              <div>
                <label style={labelStyle}>Business Category</label>
                <select value={shop.category} onChange={e => setShop({ ...shop, category: e.target.value })} style={inputStyle}>
                  {['Retail', 'Food & Beverage', 'Fashion', 'Grocery', 'Electronics', 'Beauty & Cosmetics', 'Services', 'Other'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Owner */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{ width: 3, height: 20, background: t.blue, borderRadius: 4 }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Owner Details</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div><label style={labelStyle}>Owner Name</label><input type="text" value={shop.owner} onChange={e => setShop({ ...shop, owner: e.target.value })} style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
              <div>
                <label style={labelStyle}>Currency</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[['₨', 'PKR'], ['$', 'USD'], ['€', 'EUR'], ['£', 'GBP']].map(([sym, code]) => (
                    <button key={sym} onClick={() => setShop({ ...shop, currency: sym })} style={{ flex: 1, padding: '9px 0', fontSize: 13, fontWeight: 600, borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s', border: shop.currency === sym ? `1.5px solid ${t.green}` : `1.5px solid ${t.border}`, background: shop.currency === sym ? t.greenLight : t.bgInput, color: shop.currency === sym ? t.greenText : t.text3 }}>
                      {sym}<div style={{ fontSize: 9, marginTop: 1 }}>{code}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Contact */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{ width: 3, height: 20, background: t.amber, borderRadius: 4 }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Contact Information</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div><label style={labelStyle}><Phone size={10} style={{ display: 'inline', marginRight: 4 }} />Phone / WhatsApp</label><input type="tel" value={shop.phone} onChange={e => setShop({ ...shop, phone: e.target.value })} placeholder="+92 3XX XXXXXXX" style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
              <div><label style={labelStyle}><Mail size={10} style={{ display: 'inline', marginRight: 4 }} />Email Address</label><input type="email" value={shop.email} onChange={e => setShop({ ...shop, email: e.target.value })} placeholder="your@email.com" style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
              <div><label style={labelStyle}><Globe size={10} style={{ display: 'inline', marginRight: 4 }} />Website</label><input type="text" value={shop.website} onChange={e => setShop({ ...shop, website: e.target.value })} placeholder="www.yourshop.com" style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
            </div>
          </div>

          {/* Location */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{ width: 3, height: 20, background: t.purple, borderRadius: 4 }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Location</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div><label style={labelStyle}><MapPin size={10} style={{ display: 'inline', marginRight: 4 }} />Full Address</label><textarea value={shop.address} onChange={e => setShop({ ...shop, address: e.target.value })} rows={3} style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }} onFocus={onFocus} onBlur={onBlur} /></div>
              <div><label style={labelStyle}>City</label><input type="text" value={shop.city} onChange={e => setShop({ ...shop, city: e.target.value })} style={inputStyle} onFocus={onFocus} onBlur={onBlur} /></div>
            </div>
          </div>

          {/* Receipt Preview */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 3, height: 20, background: '#EC4899', borderRadius: 4 }} />
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Receipt Header Preview</div>
            </div>
            <div style={{ background: t.bgCard2, border: `1.5px dashed rgba(255,255,255,0.1)`, borderRadius: 10, padding: '16px', fontFamily: "'Courier New', monospace", textAlign: 'center' }}>
              {logoPreview && <img src={logoPreview} alt="logo" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', margin: '0 auto 8px', display: 'block' }} />}
              <div style={{ fontSize: 15, fontWeight: 700, color: t.text1 }}>{shop.name}</div>
              <div style={{ fontSize: 10, color: t.text3, marginTop: 3 }}>{shop.tagline}</div>
              <div style={{ fontSize: 10, color: t.text3, marginTop: 2 }}>{shop.phone} · {shop.email}</div>
              <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>{shop.address}, {shop.city}</div>
              <div style={{ borderTop: `1px dashed rgba(255,255,255,0.1)`, margin: '10px 0' }} />
              <div style={{ fontSize: 10, color: t.text4 }}>Generated via <span style={{ color: t.greenText, fontWeight: 700 }}>Quick Khata</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}