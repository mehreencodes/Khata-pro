

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Sidebar  from './components/layout/Sidebar'
import Topbar   from './components/layout/Topbar'
import Dashboard  from './pages/Dashboard'
import NewInvoice from './pages/NewInvoice'
import KhataBook  from './pages/KhataBook'
import Reports    from './pages/Reports'
import Customers  from './pages/Customers'
import ShopInfo   from './pages/ShopInfo'
import Settings   from './pages/Settings'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <BrowserRouter>
      <div style={{
        display: 'flex', height: '100vh',
        overflow: 'hidden', background: '#0F172A',
      }}>
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div style={{
          flex: 1, display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden', minWidth: 0,
        }}>
          <Topbar onMenuToggle={() => setSidebarOpen(prev => !prev)} />
          <div style={{
            flex: 1, overflow: 'hidden',
            display: 'flex', flexDirection: 'column', minHeight: 0,
          }}>
            <Routes>
              <Route path="/"          element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/invoice"   element={<NewInvoice />} />
              <Route path="/khata"     element={<KhataBook />} />
              <Route path="/reports"   element={<Reports />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/shop"      element={<ShopInfo />} />
              <Route path="/settings"  element={<Settings />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}