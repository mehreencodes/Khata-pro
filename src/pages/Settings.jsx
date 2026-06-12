import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Shield, Palette, Save, CheckCircle, Trash2,
  Download, AlertTriangle, Info, FileText,
  Users, BarChart2, Globe, Bell
} from 'lucide-react'
import { t } from '../utils/theme'

export default function Settings() {
  const navigate = useNavigate()
  const [saved,        setSaved]        = useState(false)
  const [clearConfirm, setClearConfirm] = useState(false)
  const [toast,        setToast]        = useState(null)
  const [storageInfo,  setStorageInfo]  = useState({ invoices: 0, customers: 0, size: '0 KB' })

  const [settings, setSettings] = useState({
    receiptFooter:  true,
    dateFormat:     'DD/MM/YYYY',
    invoicePrefix:  'INV',
    nextInvoiceNo:  '144',
    currency:       '₨',
    fontSize:       'medium',
    sidebarWidth:   'normal',
  })

  // ── Load on mount ──
  useEffect(() => {
    const saved = localStorage.getItem('appSettings')
    if (saved) {
      const s = JSON.parse(saved)
      setSettings(prev => ({ ...prev, ...s }))
      if (s.fontSize) {
        const sizeMap = { small: '13px', medium: '14px', large: '16px' }
        document.body.style.fontSize = sizeMap[s.fontSize] || '14px'
      }
    }
    updateStorageInfo()
  }, [])

  const updateStorageInfo = () => {
    const invoices  = JSON.parse(localStorage.getItem('invoices')  || '[]')
    const customers = JSON.parse(localStorage.getItem('customers') || '[]')
    const total     = JSON.stringify(localStorage).length
    const kb        = (total / 1024).toFixed(1)
    setStorageInfo({ invoices: invoices.length, customers: customers.length, size: kb + ' KB' })
  }

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const toggle = key => setSettings(p => ({ ...p, [key]: !p[key] }))

  const handleSave = () => {
    localStorage.setItem('appSettings', JSON.stringify(settings))
    setSaved(true)
    showToast('Settings saved successfully!')
    setTimeout(() => setSaved(false), 3000)
  }

  const saveAndApply = (updated) => {
    setSettings(updated)
    localStorage.setItem('appSettings', JSON.stringify(updated))
  }

  const handleExportJSON = () => {
    const data = {
      invoices:   JSON.parse(localStorage.getItem('invoices')  || '[]'),
      customers:  JSON.parse(localStorage.getItem('customers') || '[]'),
      shopInfo:   JSON.parse(localStorage.getItem('shopInfo')  || '{}'),
      settings,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = `quick-khata-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Data exported successfully!')
  }

  const handleExportCSV = () => {
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]')
    if (invoices.length === 0) { showToast('No invoices to export', 'warn'); return }
    const rows = [['Invoice No','Customer','Amount','Status','Date']]
    invoices.forEach(inv => rows.push([inv.invNo, inv.customer?.name, '₨' + inv.total, inv.status, inv.date]))
    const csv  = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = 'invoices.csv'; a.click()
    URL.revokeObjectURL(url)
    showToast('CSV exported successfully!')
  }

  const handleClearInvoices = () => {
    localStorage.removeItem('invoices')
    updateStorageInfo()
    showToast('All invoices cleared!')
  }

  const handleClearAll = () => {
    if (!clearConfirm) {
      setClearConfirm(true)
      setTimeout(() => setClearConfirm(false), 4000)
      return
    }
    const user = localStorage.getItem('qk_user')
    localStorage.clear()
    if (user) localStorage.setItem('qk_user', user)
    setClearConfirm(false)
    updateStorageInfo()
    showToast('All data cleared!')
  }

  const handleImport = e => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result)
        if (data.invoices)  localStorage.setItem('invoices',  JSON.stringify(data.invoices))
        if (data.customers) localStorage.setItem('customers', JSON.stringify(data.customers))
        if (data.shopInfo)  localStorage.setItem('shopInfo',  JSON.stringify(data.shopInfo))
        updateStorageInfo()
        showToast('Data imported successfully!')
      } catch {
        showToast('Invalid backup file!', 'error')
      }
    }
    reader.readAsText(file)
  }

  const card = {
    background: t.bgCard, border: `1px solid ${t.border}`,
    borderRadius: 14, padding: '22px', boxShadow: t.shadowSm,
  }
  const inputStyle = {
    padding: '9px 13px', fontSize: 13,
    border: `1px solid ${t.border2}`, borderRadius: 9,
    background: t.bgInput, color: t.text1,
    fontFamily: 'inherit', outline: 'none', transition: 'all 0.15s',
  }
  const labelStyle = {
    display: 'block', fontSize: 10, fontWeight: 700,
    color: t.text3, textTransform: 'uppercase',
    letterSpacing: '0.07em', marginBottom: 6,
  }
  const onFocus = e => {
    e.target.style.borderColor = t.green
    e.target.style.background  = t.bgCard
    e.target.style.boxShadow   = `0 0 0 3px ${t.greenLight}`
  }
  const onBlur = e => {
    e.target.style.borderColor = t.border2
    e.target.style.background  = t.bgInput
    e.target.style.boxShadow   = 'none'
  }

  const storagePercent = Math.min((parseFloat(storageInfo.size) / 50) * 100, 100).toFixed(1)

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', background: t.bg, display: 'flex', flexDirection: 'column', gap: 20, minHeight: 0 }}>

      {/* ── Toast — center top ── */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20,
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 9999,
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 20px',
          background: toast.type === 'error' ? 'rgba(239,68,68,0.15)'
            : toast.type === 'warn' ? 'rgba(245,158,11,0.15)'
              : t.greenLight,
          border: `1px solid ${toast.type === 'error' ? 'rgba(239,68,68,0.4)'
            : toast.type === 'warn' ? 'rgba(245,158,11,0.4)'
              : 'rgba(5,150,105,0.4)'}`,
          borderRadius: 12, fontSize: 13, fontWeight: 600,
          color: toast.type === 'error' ? t.redText
            : toast.type === 'warn' ? t.amberText
              : t.greenText,
          boxShadow: t.shadow,
          animation: 'slideIn 0.2s ease',
          whiteSpace: 'nowrap',
        }}>
          {toast.type === 'error' ? <AlertTriangle size={15} /> : <CheckCircle size={15} />}
          {toast.msg}
        </div>
      )}

      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif }}>Settings</h1>
          <p style={{ fontSize: 12, color: t.text4, marginTop: 4 }}>Customize your Quick Khata experience</p>
        </div>
        <button onClick={handleSave} style={{
          display: 'flex', alignItems: 'center', gap: 7, padding: '10px 20px',
          background: saved ? t.greenDark : t.green, color: 'white',
          border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600,
          cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen, transition: 'all 0.2s',
        }}>
          {saved ? <CheckCircle size={15} /> : <Save size={15} />}
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* ════ LEFT ════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Appearance */}
          <div style={card}>
            <SectionHead
              icon={<Palette size={16} color={t.purpleText} />}
              bg={t.purpleLight}
              title="Appearance"
              sub="Display preferences"
            />

            {/* Font Size */}
            <div style={{ marginBottom: 16, paddingBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
              <label style={labelStyle}>Font Size</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { key: 'small',  label: 'Small',  size: '13px' },
                  { key: 'medium', label: 'Medium', size: '14px' },
                  { key: 'large',  label: 'Large',  size: '16px' },
                ].map(f => (
                  <button key={f.key}
                    onClick={() => {
                      const updated = { ...settings, fontSize: f.key }
                      saveAndApply(updated)
                      document.body.style.fontSize = f.size
                      showToast(`Font size: ${f.label}`)
                    }}
                    style={{
                      flex: 1, padding: '10px', fontSize: 12, fontWeight: 600,
                      borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
                      border: settings.fontSize === f.key ? `1.5px solid ${t.green}` : `1.5px solid ${t.border}`,
                      background: settings.fontSize === f.key ? t.greenLight : t.bgInput,
                      color: settings.fontSize === f.key ? t.greenText : t.text3,
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sidebar Width */}
            <div>
              <label style={labelStyle}>Sidebar Width</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { key: 'compact', label: '⬅ Compact' },
                  { key: 'normal',  label: '↔ Normal'  },
                ].map(s => (
                  <button key={s.key}
                    onClick={() => {
                      const updated = { ...settings, sidebarWidth: s.key }
                      saveAndApply(updated)
                      showToast(`Sidebar: ${s.label}`)
                    }}
                    style={{
                      flex: 1, padding: '10px', fontSize: 12, fontWeight: 600,
                      borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
                      border: settings.sidebarWidth === s.key ? `1.5px solid ${t.purple}` : `1.5px solid ${t.border}`,
                      background: settings.sidebarWidth === s.key ? t.purpleLight : t.bgInput,
                      color: settings.sidebarWidth === s.key ? t.purpleText : t.text3,
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Invoice Settings */}
          <div style={card}>
            <SectionHead icon={<Shield size={16} color={t.amberText} />} bg={t.amberLight} title="Invoice Settings" sub="Numbering and format" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={labelStyle}>Invoice Prefix</label>
                  <input value={settings.invoicePrefix} onChange={e => setSettings({ ...settings, invoicePrefix: e.target.value })} style={{ ...inputStyle, width: '100%' }} onFocus={onFocus} onBlur={onBlur} />
                </div>
                <div>
                  <label style={labelStyle}>Next Invoice No.</label>
                  <input value={settings.nextInvoiceNo} onChange={e => setSettings({ ...settings, nextInvoiceNo: e.target.value })} style={{ ...inputStyle, width: '100%' }} onFocus={onFocus} onBlur={onBlur} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Date Format</label>
                <select value={settings.dateFormat} onChange={e => setSettings({ ...settings, dateFormat: e.target.value })} style={{ ...inputStyle, width: '100%' }}>
                  {['DD/MM/YYYY','MM/DD/YYYY','YYYY-MM-DD'].map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Default Currency</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['₨','$','€','£'].map(c => (
                    <button key={c}
                      onClick={() => setSettings({ ...settings, currency: c })}
                      style={{
                        flex: 1, padding: '8px 0', fontSize: 14, fontWeight: 700,
                        borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
                        border: settings.currency === c ? `1.5px solid ${t.green}` : `1.5px solid ${t.border}`,
                        background: settings.currency === c ? t.greenLight : t.bgInput,
                        color: settings.currency === c ? t.greenText : t.text3,
                      }}
                    >{c}</button>
                  ))}
                </div>
              </div>
              <ToggleRow
                icon={<Shield size={15} color={t.amberText} />}
                label="Show Receipt Footer"
                sub='Show "Generated via Quick Khata"'
                value={settings.receiptFooter}
                onToggle={() => toggle('receiptFooter')}
                last
              />
            </div>
          </div>

          {/* Quick Navigation */}
          <div style={card}>
            <SectionHead icon={<FileText size={16} color={t.blueText} />} bg={t.blueLight} title="Quick Navigation" sub="Jump to any page" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'New Invoice', icon: <FileText size={14} />,  path: '/invoice',   color: t.green  },
                { label: 'Khata Book',  icon: <BarChart2 size={14} />, path: '/khata',     color: t.blue   },
                { label: 'Customers',   icon: <Users size={14} />,     path: '/customers', color: t.purple },
                { label: 'Shop Info',   icon: <Globe size={14} />,     path: '/shop',      color: t.amber  },
              ].map(item => (
                <button key={item.path}
                  onClick={() => navigate(item.path)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px',
                    background: t.bgInput, border: `1px solid ${t.border}`,
                    borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit',
                    color: item.color, fontSize: 12, fontWeight: 600, transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = t.bgHover; e.currentTarget.style.borderColor = item.color + '50' }}
                  onMouseLeave={e => { e.currentTarget.style.background = t.bgInput; e.currentTarget.style.borderColor = t.border }}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ════ RIGHT ════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Storage Overview */}
          <div style={card}>
            <SectionHead icon={<Bell size={16} color={t.blueText} />} bg={t.blueLight} title="Storage Overview" sub="Local data summary" />
            <div style={{ padding: '14px', background: t.bgCard2, borderRadius: 10, border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: t.text1 }}>Storage Used</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: t.greenText }}>{storageInfo.size} / 5 MB</span>
              </div>
              <div style={{ height: 6, background: t.bgInput, borderRadius: 10, overflow: 'hidden' }}>
                <div style={{
                  width: `${storagePercent}%`, height: '100%',
                  background: parseFloat(storagePercent) > 80 ? t.red : t.green,
                  borderRadius: 10, transition: 'width 0.5s',
                }} />
              </div>
              <div style={{ fontSize: 10, color: t.text4, marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
                <span>{storageInfo.invoices} invoices · {storageInfo.customers} customers</span>
                <span>{storagePercent}% used</span>
              </div>
            </div>
          </div>

          {/* Import / Export */}
          <div style={card}>
            <SectionHead icon={<Download size={16} color={t.greenText} />} bg={t.greenLight} title="Import & Export" sub="Backup and restore your data" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

              <Row
                title="Export JSON Backup"
                sub="Full data backup as JSON file"
                btn={
                  <Btn color={t.greenText} bg={t.greenLight} hoverBg={t.green} onClick={handleExportJSON}>
                    <Download size={13} /> Export
                  </Btn>
                }
              />
              <Row
                title="Export Invoices CSV"
                sub="Download invoices as spreadsheet"
                btn={
                  <Btn color={t.blueText} bg={t.blueLight} hoverBg={t.blue} onClick={handleExportCSV}>
                    <Download size={13} /> CSV
                  </Btn>
                }
              />
              <Row
                title="Import Backup"
                sub="Restore from JSON backup file"
                btn={
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', fontSize: 11, fontWeight: 600, background: t.purpleLight, color: t.purpleText, border: `1px solid rgba(139,92,246,0.3)`, borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit' }}>
                    <Download size={13} style={{ transform: 'rotate(180deg)' }} /> Import
                    <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
                  </label>
                }
              />
            </div>
          </div>

          {/* Danger Zone */}
          <div style={{ ...card, border: `1px solid rgba(239,68,68,0.25)` }}>
            <SectionHead icon={<Trash2 size={16} color={t.redText} />} bg={t.redLight} title="Danger Zone" sub="Irreversible actions — be careful" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'rgba(245,158,11,0.08)', borderRadius: 10, border: `1px solid rgba(245,158,11,0.2)` }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: t.amberText }}>Clear Invoices</div>
                  <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>Delete all invoices only</div>
                </div>
                <button onClick={handleClearInvoices} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', fontSize: 11, fontWeight: 600, background: 'rgba(245,158,11,0.15)', color: t.amberText, border: `1px solid rgba(245,158,11,0.3)`, borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit' }}>
                  <Trash2 size={13} /> Clear
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'rgba(239,68,68,0.08)', borderRadius: 10, border: `1px solid rgba(239,68,68,0.2)` }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: t.redText }}>Clear All Data</div>
                  <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>
                    {clearConfirm ? '⚠️ Click again to confirm!' : 'Delete everything — invoices, customers, shop'}
                  </div>
                </div>
                <button onClick={handleClearAll} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', fontSize: 11, fontWeight: 600, background: clearConfirm ? t.red : t.redLight, color: clearConfirm ? 'white' : t.redText, border: `1px solid rgba(239,68,68,0.3)`, borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}>
                  <Trash2 size={13} /> {clearConfirm ? 'Confirm?' : 'Clear All'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: t.bgCard2, borderRadius: 10, border: `1px solid ${t.border}` }}>
                <Info size={14} color={t.text4} />
                <div style={{ fontSize: 10, color: t.text4 }}>
                  Quick Khata v1.0.0 · React + Vite · Data stored locally
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Helper Components ──

function Row({ title, sub, btn }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: '#162032', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)' }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#F1F5F9' }}>{title}</div>
        <div style={{ fontSize: 10, color: '#64748B', marginTop: 1 }}>{sub}</div>
      </div>
      {btn}
    </div>
  )
}

function Btn({ children, onClick, color, bg, hoverBg }) {
  return (
    <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', fontSize: 11, fontWeight: 600, background: bg, color, border: `1px solid ${color}40`, borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
      onMouseEnter={e => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = 'white' }}
      onMouseLeave={e => { e.currentTarget.style.background = bg; e.currentTarget.style.color = color }}
    >
      {children}
    </button>
  )
}

function SectionHead({ icon, bg, title, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
      <div style={{ width: 32, height: 32, background: bg, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#F1F5F9' }}>{title}</div>
        <div style={{ fontSize: 11, color: '#64748B', marginTop: 1 }}>{sub}</div>
      </div>
    </div>
  )
}

function ToggleRow({ icon, label, sub, value, onToggle, last }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 28, height: 28, background: 'rgba(255,255,255,0.05)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#F1F5F9' }}>{label}</div>
          <div style={{ fontSize: 10, color: '#64748B', marginTop: 1 }}>{sub}</div>
        </div>
      </div>
      <button onClick={onToggle} style={{ width: 44, height: 24, borderRadius: 20, border: 'none', background: value ? '#059669' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
        <div style={{ position: 'absolute', top: 3, left: value ? 22 : 3, width: 18, height: 18, background: 'white', borderRadius: '50%', boxShadow: '0 1px 4px rgba(0,0,0,0.3)', transition: 'left 0.2s' }} />
      </button>
    </div>
  )
}