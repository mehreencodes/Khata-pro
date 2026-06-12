import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, FileText, BookOpen,
  BarChart2, Users, Settings, Store,
  CloudCheck, WifiOff, X
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { t } from '../../utils/theme'

const mainNav = [
  { label: 'Dashboard',   icon: LayoutDashboard, path: '/dashboard' },
  { label: 'New Invoice', icon: FileText,         path: '/invoice'   },
  { label: 'Khata Book',  icon: BookOpen,         path: '/khata', badge: 3 },
]
const analyticsNav = [
  { label: 'Reports',   icon: BarChart2, path: '/reports'   },
  { label: 'Customers', icon: Users,     path: '/customers' },
]
const settingsNav = [
  { label: 'Shop Info', icon: Store,    path: '/shop'     },
  { label: 'Settings',  icon: Settings, path: '/settings' },
]

export default function Sidebar({ isOpen, onClose }) {
  const [offline, setOffline] = useState(false)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const checkCompact = () => {
      const saved = localStorage.getItem('appSettings')
      if (saved) {
        const s = JSON.parse(saved)
        setCompact(s.sidebarWidth === 'compact')
      }
    }
    checkCompact()
    window.addEventListener('storage', checkCompact)
    const interval = setInterval(checkCompact, 1000)
    return () => {
      window.removeEventListener('storage', checkCompact)
      clearInterval(interval)
    }
  }, [])

  return (
    <>
      {/* ── Mobile Overlay ── */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 40,
            backdropFilter: 'blur(2px)',
            display: 'none',
          }}
          className="sidebar-overlay open"
        />
      )}

      <aside
        className={isOpen ? 'open' : ''}
        style={{
          width: compact ? 64 : 224,
          height: '100vh',
          // background: '#111827',
            background: 'rgb(15, 23, 42)',
          borderRight: `1px solid ${t.border}`,
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          transition: 'width 0.3s ease, left 0.3s ease',
          overflow: 'hidden',
          zIndex: 50,
        }}
      >

        {/* ── Logo ── */}
        <div style={{
          padding: compact ? '16px 12px' : '20px 16px 18px',
          borderBottom: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center',
          gap: 12, overflow: 'hidden',
          justifyContent: compact ? 'center' : 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 38, height: 38,
              background: 'var(--accent)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              boxShadow: 'var(--accent-shadow)',
            }}>
              <BookOpen size={18} color="white" strokeWidth={2} />
            </div>
            {!compact && (
              <div className="sidebar-logo-text" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontFamily: t.fontSerif, fontSize: 17, color: t.text1, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                  Quick Khata
                </div>
                <div style={{ fontSize: 10.5, color: t.text4, marginTop: 2, whiteSpace: 'nowrap' }}>
                  Smart Business Ledger
                </div>
              </div>
            )}
          </div>

          {/* Mobile close button */}
          {!compact && (
            <button
              onClick={onClose}
              className="mobile-close-btn"
              style={{
                display: 'none',
                width: 28, height: 28,
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${t.border}`,
                borderRadius: 7,
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: t.text3,
                flexShrink: 0,
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* ── Nav ── */}
        <div style={{
          flex: 1,
          padding: compact ? '8px 6px' : '8px',
          overflowY: 'auto', overflowX: 'hidden',
        }}>
          {!compact && <SectionLabel>Main</SectionLabel>}
          {compact  && <div style={{ height: 12 }} />}
          {mainNav.map(item => (
            <NavItem key={item.path} {...item} compact={compact} onClick={onClose} />
          ))}

          {!compact && <SectionLabel>Analytics</SectionLabel>}
          {compact  && <div style={{ height: 8 }} />}
          {analyticsNav.map(item => (
            <NavItem key={item.path} {...item} compact={compact} onClick={onClose} />
          ))}

          {!compact && <SectionLabel>Settings</SectionLabel>}
          {compact  && <div style={{ height: 8 }} />}
          {settingsNav.map(item => (
            <NavItem key={item.path} {...item} compact={compact} onClick={onClose} />
          ))}
        </div>

        {/* ── Sync Indicator ── */}
        <div style={{ padding: compact ? '12px 8px' : '12px', borderTop: `1px solid ${t.border}` }}>
          {compact ? (
            <button
              onClick={() => setOffline(!offline)}
              title={offline ? 'Offline' : 'Synced'}
              style={{
                width: '100%', height: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: offline ? 'rgba(245,158,11,0.1)' : 'rgba(5,150,105,0.1)',
                border: `1px solid ${offline ? 'rgba(245,158,11,0.3)' : 'rgba(5,150,105,0.3)'}`,
                borderRadius: 10, cursor: 'pointer',
                color: offline ? '#FCD34D' : '#34D399',
                transition: 'all 0.2s',
              }}
            >
              {offline ? <WifiOff size={16} /> : <CloudCheck size={16} />}
            </button>
          ) : (
            <button
              onClick={() => setOffline(!offline)}
              style={{
                width: '100%',
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '9px 12px', borderRadius: 10,
                border: `1px solid ${offline ? 'rgba(245,158,11,0.3)' : 'rgba(5,150,105,0.3)'}`,
                background: offline ? 'rgba(245,158,11,0.1)' : 'rgba(5,150,105,0.1)',
                color: offline ? '#FCD34D' : '#34D399',
                fontSize: 11.5, fontWeight: 500,
                cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s',
              }}
            >
              {offline ? <WifiOff size={14} /> : <CloudCheck size={14} />}
              <span className="sidebar-sync-text" style={{ whiteSpace: 'nowrap' }}>
                {offline ? 'Offline — LocalDB' : 'IndexedDB Synced'}
              </span>
              <span style={{
                marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%',
                background: offline ? '#F59E0B' : 'var(--accent)',
                animation: offline ? 'none' : 'pulse 2s infinite',
                flexShrink: 0,
              }} />
            </button>
          )}
        </div>
      </aside>
    </>
  )
}

function SectionLabel({ children }) {
  return (
    <div
      className="sidebar-section-label"
      style={{
        fontSize: '9.5px', fontWeight: 700,
        color: t.text4,
        textTransform: 'uppercase', letterSpacing: '0.1em',
        padding: '14px 10px 5px',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  )
}

function NavItem({ label, icon: Icon, path, badge, compact, onClick }) {
  return (
    <NavLink
      to={path}
      title={compact ? label : ''}
      onClick={onClick}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: compact ? 'center' : 'flex-start',
        gap: compact ? 0 : 10,
        padding: compact ? '10px 0' : '9px 12px',
        marginBottom: 2,
        borderRadius: 10,
        fontSize: 13,
        fontWeight: isActive ? 600 : 500,
        color: isActive ? '#ffffff' : t.text3,
        background: isActive ? 'rgba(var(--accent-rgb),0.2)' : 'transparent',
        border: isActive ? '1px solid rgba(var(--accent-rgb),0.35)' : '1px solid transparent',
        textDecoration: 'none',
        transition: 'all 0.15s',
        position: 'relative',
      })}
      onMouseEnter={e => {
        if (!e.currentTarget.style.background.includes('accent-rgb')) {
          e.currentTarget.style.background = t.bgHover
          e.currentTarget.style.color = t.text2
        }
      }}
      onMouseLeave={e => {
        if (!e.currentTarget.style.background.includes('accent-rgb')) {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.color = t.text3
        }
      }}
    >
      <Icon size={compact ? 20 : 17} strokeWidth={1.8} />

      {!compact && (
        <span style={{ flex: 1, whiteSpace: 'nowrap' }}>{label}</span>
      )}

      {!compact && badge && (
        <span style={{
          background: 'var(--accent)', color: 'white',
          fontSize: 10, fontWeight: 700,
          padding: '1px 7px', borderRadius: 20,
        }}>
          {badge}
        </span>
      )}

      {compact && badge && (
        <span style={{
          position: 'absolute', top: 6, right: 6,
          width: 8, height: 8,
          background: t.red, borderRadius: '50%',
          border: '1.5px solid #111827',
        }} />
      )}
    </NavLink>
  )
}