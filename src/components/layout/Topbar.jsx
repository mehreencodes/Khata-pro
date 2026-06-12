import { useLocation, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import {
  Menu, Plus, Search, Bell, X, FileText,
  BookOpen, Users, BarChart2, User,
  Settings, LogOut, ChevronRight
} from 'lucide-react'
import { t } from '../../utils/theme'

const pageMeta = {
  '/dashboard': { title: 'Dashboard', sub: 'May 2026 — Business overview' },
  '/invoice': { title: 'New Invoice', sub: 'Create and share receipts instantly' },
  '/khata': { title: 'Khata Book', sub: 'Complete payment ledger' },
  '/reports': { title: 'Reports & Analytics', sub: 'Sales trends and performance' },
  '/customers': { title: 'Customers', sub: 'Manage your client relationships' },
  '/shop': { title: 'Shop Info', sub: 'Business identity and details' },
  '/settings': { title: 'Settings', sub: 'Customize your experience' },
}

const notifications = [
  { id: 1, title: 'Payment Received', sub: 'Sana Boutique paid ₨8,400', time: '2 min ago', color: '#059669', unread: true },
  { id: 2, title: 'Invoice Overdue', sub: 'Home Chef Fatima — ₨15,000 due', time: '1 hr ago', color: '#F59E0B', unread: true },
  { id: 3, title: 'New Customer Added', sub: 'Raza General Store registered', time: '3 hrs ago', color: '#3B82F6', unread: false },
  { id: 4, title: 'Monthly Report Ready', sub: 'May 2026 report is available', time: '1 day ago', color: '#8B5CF6', unread: false },
]

const searchItems = [
  { label: 'New Invoice', icon: FileText, path: '/invoice', sub: 'Create a new invoice' },
  { label: 'Khata Book', icon: BookOpen, path: '/khata', sub: 'View all accounts' },
  { label: 'Customers', icon: Users, path: '/customers', sub: 'Manage customers' },
  { label: 'Reports', icon: BarChart2, path: '/reports', sub: 'Analytics & trends' },
]

export default function Topbar({ onMenuToggle }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const meta = pageMeta[pathname] || { title: 'Quick Khata', sub: '' }

  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifs, setNotifs] = useState(notifications)
  const [profileOpen, setProfileOpen] = useState(false)
  const [loginModal, setLoginModal] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [formError, setFormError] = useState('')
  const [activeTab, setActiveTab] = useState('login')

  const searchRef = useRef(null)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const unreadCount = notifs.filter(n => n.unread).length

  useEffect(() => {
    const saved = localStorage.getItem('qk_user')
    if (saved) { setUser(JSON.parse(saved)); setIsLoggedIn(true) }
  }, [])

  useEffect(() => {
    const handler = e => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const markAllRead = () => setNotifs(p => p.map(n => ({ ...n, unread: false })))

  const handleLogin = () => {
    if (!form.email || !form.password) { setFormError('Please fill all required fields'); return }
    const userData = { name: form.name || form.email.split('@')[0], email: form.email, avatar: form.name?.charAt(0).toUpperCase() || 'U' }
    localStorage.setItem('qk_user', JSON.stringify(userData))
    setUser(userData); setIsLoggedIn(true)
    setLoginModal(false); setFormError('')
    setForm({ name: '', email: '', password: '' })
  }

  const handleLogout = () => {
    localStorage.removeItem('qk_user')
    setUser(null); setIsLoggedIn(false)
    setProfileOpen(false)
  }

  const filtered = searchQuery
    ? searchItems.filter(i => i.label.toLowerCase().includes(searchQuery.toLowerCase()) || i.sub.toLowerCase().includes(searchQuery.toLowerCase()))
    : searchItems

  const iconBtnStyle = active => ({
    width: 36, height: 36,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: active ? 'rgba(5,150,105,0.2)' : 'rgba(255,255,255,0.05)',
    border: `1px solid ${active ? 'rgba(5,150,105,0.4)' : t.border}`,
    borderRadius: 9, cursor: 'pointer',
    color: active ? '#34D399' : t.text3,
    transition: 'all 0.15s', position: 'relative', flexShrink: 0,
  })

  // Top mein add karo
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640)

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 640)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  // dropdownStyle update karo:
  const dropdownStyle = isMobile ? {
    position: 'fixed',
    top: 62,
    left: 12,
    right: 12,
    width: 'auto',
    background: '#1E293B',
    border: `1px solid ${t.border}`,
    borderRadius: 14,
    zIndex: 1000,
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    animation: 'slideUp 0.2s ease',
  } : {
    position: 'absolute',
    top: 44,
    right: 0,
    width: 320,
    background: '#1E293B',
    border: `1px solid ${t.border}`,
    borderRadius: 14,
    zIndex: 1000,
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    animation: 'slideIn 0.15s ease',
  }
  return (
    <>


      <div style={{
        height: 58,
        background: '#1E293B',
        borderBottom: `1px solid ${t.border}`,
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px', flexShrink: 0,
        boxShadow: '0 1px 8px rgba(0,0,0,0.3)',
        position: 'relative', zIndex: 50,
      }}>
        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={onMenuToggle}
          style={{ marginRight: 4 }}
        >
          <Menu size={18} />
        </button>

        {/* Left — Page Title */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: t.text1, letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {meta.title}
          </div>
          <div className="topbar-sub" style={{ fontSize: 11, color: t.text4, marginTop: 1 }}>{meta.sub}</div>
        </div>



        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>

          {/* Search */}

          <div ref={searchRef} style={{ position: 'relative' }}>
            <button style={iconBtnStyle(searchOpen)}
              onClick={() => { setSearchOpen(!searchOpen); setNotifOpen(false); setProfileOpen(false) }}
              onMouseEnter={e => { if (!searchOpen) e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { if (!searchOpen) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
            >
              <Search size={16} />
            </button>

            {searchOpen && (
              <div style={{
                ...dropdownStyle,
                width: 'min(320px, calc(100vw - 24px))',
                right: 'auto',
                left: '50%',
                transform: 'translateX(-50%)',
              }}>
                <div style={{ padding: '12px 14px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Search size={14} color={t.text4} />
                  <input autoFocus type="text" placeholder="Search pages, customers..."
                    value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                    style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: t.text1, fontSize: 13, fontFamily: 'inherit' }}
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.text4, display: 'flex' }}>
                      <X size={13} />
                    </button>
                  )}
                </div>
                <div style={{ padding: '8px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '4px 8px 8px' }}>
                    {searchQuery ? 'Results' : 'Quick Navigation'}
                  </div>
                  {filtered.map(item => (
                    <button key={item.path}
                      onClick={() => { navigate(item.path); setSearchOpen(false); setSearchQuery('') }}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px', borderRadius: 9, background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.12s', textAlign: 'left' }}
                      onMouseEnter={e => e.currentTarget.style.background = t.bgHover}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <div style={{ width: 32, height: 32, background: t.greenLight, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <item.icon size={15} color={t.greenText} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: t.text1 }}>{item.label}</div>
                        <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>{item.sub}</div>
                      </div>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <div style={{ padding: '16px', textAlign: 'center', color: t.text4, fontSize: 12 }}>No results found</div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div ref={notifRef} style={{ position: 'relative' }}>
            <button style={iconBtnStyle(notifOpen)}
              onClick={() => { setNotifOpen(!notifOpen); setSearchOpen(false); setProfileOpen(false) }}
              onMouseEnter={e => { if (!notifOpen) e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { if (!notifOpen) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, background: '#EF4444', borderRadius: '50%', border: '1.5px solid #1E293B' }} />
              )}
            </button>


            {notifOpen && (
              <div style={{
                ...dropdownStyle,
                width: 'min(320px, calc(100vw - 24px))',
                right: 'auto',
                left: '50%',
                transform: 'translateX(-50%)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: `1px solid ${t.border}` }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Notifications</div>
                    <div style={{ fontSize: 10, color: t.text4, marginTop: 1 }}>{unreadCount} unread</div>
                  </div>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} style={{ fontSize: 11, fontWeight: 600, color: t.greenText, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                      Mark all read
                    </button>
                  )}
                </div>
                <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                  {notifs.map(n => (
                    <div key={n.id}
                      onClick={() => setNotifs(p => p.map(x => x.id === n.id ? { ...x, unread: false } : x))}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', background: n.unread ? 'rgba(5,150,105,0.05)' : 'transparent', borderBottom: `1px solid ${t.border}`, cursor: 'pointer', transition: 'background 0.12s' }}
                      onMouseEnter={e => e.currentTarget.style.background = t.bgHover}
                      onMouseLeave={e => e.currentTarget.style.background = n.unread ? 'rgba(5,150,105,0.05)' : 'transparent'}
                    >
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: n.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Bell size={14} color={n.color} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: t.text1 }}>{n.title}</div>
                          {n.unread && <div style={{ width: 7, height: 7, borderRadius: '50%', background: t.green, flexShrink: 0 }} />}
                        </div>
                        <div style={{ fontSize: 11, color: t.text3, marginTop: 2 }}>{n.sub}</div>
                        <div style={{ fontSize: 10, color: t.text4, marginTop: 3 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <button style={{ width: '100%', padding: '8px', background: t.greenLight, color: t.greenText, border: `1px solid rgba(5,150,105,0.2)`, borderRadius: 9, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar */}
          <div ref={profileRef} style={{ position: 'relative' }}>
            <button
              onClick={() => { setProfileOpen(!profileOpen); setSearchOpen(false); setNotifOpen(false) }}
              style={{
                width: 34, height: 34,
                background: isLoggedIn ? 'linear-gradient(135deg, #059669, #047857)' : 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', flexShrink: 0,
                border: isLoggedIn ? '2px solid rgba(5,150,105,0.5)' : `2px solid ${t.border}`,
                fontSize: 12, fontWeight: 700, color: 'white',
                transition: 'all 0.15s',
              }}
            >
              {isLoggedIn ? (user?.avatar || user?.name?.charAt(0)?.toUpperCase() || 'U') : <User size={16} color={t.text3} />}
            </button>

            {profileOpen && (
              <div style={{ ...dropdownStyle, width: 220 }}>
                {isLoggedIn ? (
                  <>
                    {/* User Info */}
                    <div style={{ padding: '14px 16px', borderBottom: `1px solid ${t.border}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg,#059669,#047857)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: 'white', flexShrink: 0 }}>
                          {user?.avatar || user?.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: t.text1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
                          <div style={{ fontSize: 10, color: t.text4, marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
                        </div>
                      </div>
                      <div style={{ marginTop: 10, padding: '5px 10px', background: t.greenLight, borderRadius: 20, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: t.green, animation: 'pulse 2s infinite' }} />
                        <span style={{ fontSize: 10, fontWeight: 600, color: t.greenText }}>Active</span>
                      </div>
                    </div>

                    {/* Menu items */}
                    {[
                      { icon: <User size={14} />, label: 'My Profile', action: () => { setProfileOpen(false) } },
                      { icon: <Settings size={14} />, label: 'Settings', action: () => { navigate('/settings'); setProfileOpen(false) } },
                    ].map(item => (
                      <button key={item.label}
                        onClick={item.action}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', color: t.text2, fontSize: 13, transition: 'background 0.12s' }}
                        onMouseEnter={e => e.currentTarget.style.background = t.bgHover}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ color: t.text4 }}>{item.icon}</span>
                          {item.label}
                        </div>
                        <ChevronRight size={12} color={t.text4} />
                      </button>
                    ))}

                    {/* Logout */}
                    <div style={{ padding: '8px', borderTop: `1px solid ${t.border}` }}>
                      <button
                        onClick={handleLogout}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'rgba(239,68,68,0.1)', border: `1px solid rgba(239,68,68,0.2)`, borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit', color: t.redText, fontSize: 13, fontWeight: 600, transition: 'all 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)' }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)' }}
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </div>
                  </>
                ) : (
                  /* Not logged in */
                  <div style={{ padding: '8px' }}>
                    <div style={{ padding: '12px 8px 8px', textAlign: 'center' }}>
                      <div style={{ width: 44, height: 44, background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                        <User size={20} color={t.text4} />
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Not signed in</div>
                      <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Sign in to save your data</div>
                    </div>
                    <button
                      onClick={() => { setLoginModal(true); setProfileOpen(false) }}
                      style={{ width: '100%', padding: '10px', background: t.green, color: 'white', border: 'none', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen, marginTop: 4 }}
                    >
                      Sign In
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* New Invoice */}
          <button onClick={() => navigate('/invoice')} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 16px',
            background: t.green, color: 'white',
            border: 'none', borderRadius: 9,
            fontSize: 12.5, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit',
            boxShadow: t.shadowGreen, transition: 'all 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = t.greenDark}
            onMouseLeave={e => e.currentTarget.style.background = t.green}
          >
            <Plus size={15} strokeWidth={2.5} /> New Invoice
          </button>

        </div>
      </div>

      {/* LOGIN MODAL — fixed, outside topbar */}
      {loginModal && (
        <div
          onClick={() => { setLoginModal(false); setFormError('') }}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999, backdropFilter: 'blur(4px)',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 380,
              background: '#1E293B',
              border: `1px solid ${t.border}`,
              borderRadius: 16, overflow: 'hidden',
              boxShadow: '0 25px 80px rgba(0,0,0,0.6)',
              animation: 'fadeIn 0.2s ease',
            }}
          >
            {/* Modal Header */}
            <div style={{ padding: '20px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: t.text1, fontFamily: t.fontSerif }}>Welcome back</div>
                <div style={{ fontSize: 12, color: t.text4, marginTop: 3 }}>Sign in to your Quick Khata account</div>
              </div>
              <button onClick={() => { setLoginModal(false); setFormError('') }} style={{ width: 30, height: 30, background: 'rgba(255,255,255,0.05)', border: `1px solid ${t.border}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.text3 }}>
                <X size={14} />
              </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', padding: '16px 24px 0', gap: 4 }}>
              {['login', 'register'].map(tab => (
                <button key={tab}
                  onClick={() => { setActiveTab(tab); setFormError('') }}
                  style={{
                    flex: 1, padding: '8px', fontSize: 12, fontWeight: 600,
                    borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    background: activeTab === tab ? t.green : 'rgba(255,255,255,0.05)',
                    color: activeTab === tab ? 'white' : t.text3,
                    textTransform: 'capitalize', transition: 'all 0.15s',
                  }}
                >
                  {tab === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>

            {/* Form */}
            <div style={{ padding: '20px 24px 24px' }}>
              {formError && (
                <div style={{ padding: '10px 14px', background: 'rgba(239,68,68,0.1)', border: `1px solid rgba(239,68,68,0.3)`, borderRadius: 9, fontSize: 12, color: t.redText, marginBottom: 14 }}>
                  {formError}
                </div>
              )}

              {activeTab === 'register' && (
                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: t.text3, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Full Name</label>
                  <input type="text" placeholder="Ahmed Khan" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', fontSize: 13, border: `1px solid ${t.border2}`, borderRadius: 9, background: t.bgInput, color: t.text1, fontFamily: 'inherit', outline: 'none' }}
                    onFocus={e => { e.target.style.borderColor = t.green; e.target.style.boxShadow = `0 0 0 3px ${t.greenLight}` }}
                    onBlur={e => { e.target.style.borderColor = t.border2; e.target.style.boxShadow = 'none' }}
                  />
                </div>
              )}

              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: t.text3, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Email Address</label>
                <input type="email" placeholder="you@example.com" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', fontSize: 13, border: `1px solid ${t.border2}`, borderRadius: 9, background: t.bgInput, color: t.text1, fontFamily: 'inherit', outline: 'none' }}
                  onFocus={e => { e.target.style.borderColor = t.green; e.target.style.boxShadow = `0 0 0 3px ${t.greenLight}` }}
                  onBlur={e => { e.target.style.borderColor = t.border2; e.target.style.boxShadow = 'none' }}
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: t.text3, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Password</label>
                <input type="password" placeholder="••••••••" value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  style={{ width: '100%', padding: '10px 14px', fontSize: 13, border: `1px solid ${t.border2}`, borderRadius: 9, background: t.bgInput, color: t.text1, fontFamily: 'inherit', outline: 'none' }}
                  onFocus={e => { e.target.style.borderColor = t.green; e.target.style.boxShadow = `0 0 0 3px ${t.greenLight}` }}
                  onBlur={e => { e.target.style.borderColor = t.border2; e.target.style.boxShadow = 'none' }}
                />
              </div>

              <button onClick={handleLogin} style={{ width: '100%', padding: '11px', background: t.green, color: 'white', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen, marginBottom: 10 }}>
                {activeTab === 'login' ? 'Sign In' : 'Create Account'}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ flex: 1, height: 1, background: t.border }} />
                <span style={{ fontSize: 11, color: t.text4 }}>or</span>
                <div style={{ flex: 1, height: 1, background: t.border }} />
              </div>

              <button
                onClick={() => {
                  const gUser = { name: 'Google User', email: 'user@gmail.com', avatar: 'G' }
                  localStorage.setItem('qk_user', JSON.stringify(gUser))
                  setUser(gUser); setIsLoggedIn(true)
                  setLoginModal(false)
                }}
                style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', color: t.text1, border: `1px solid ${t.border}`, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                Continue with Google
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}