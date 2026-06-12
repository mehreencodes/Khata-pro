import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Coins, Clock4, Users2, FileCheck2,
  ArrowRight, Plus, TrendingUp, TrendingDown,
  AlertTriangle, FileText, BookOpen, BarChart2, Users
} from 'lucide-react'
import KpiCard from '../components/ui/KpiCard'
import RevenueChart from '../components/dashboard/RevenueChart'
import DonutChart from '../components/dashboard/DonutChart'
import RecentInvoices from '../components/dashboard/RecentInvoices'
import TopCustomers from '../components/dashboard/TopCustomers'
import { t } from '../utils/theme'

// ─── DATA PER FILTER ───
const filterData = {
  'This Month': {
    kpis: {
      revenue: { value: '₨47,200', delta: '+18% from last month', deltaType: 'up' },
      pending: { value: '₨12,500', delta: '3 invoices overdue', deltaType: 'warn' },
      customers: { value: '28', delta: '4 new this week', deltaType: 'up' },
      invoices: { value: '143', delta: '12 this month', deltaType: 'up' },
    },
    chart: [
      { month: 'Week 1', revenue: 10200, collections: 8400 },
      { month: 'Week 2', revenue: 12800, collections: 11000 },
      { month: 'Week 3', revenue: 14600, collections: 13200 },
      { month: 'Week 4', revenue: 9600, collections: 8800 },
    ],
    donut: [
      { name: 'Paid', value: 68, color: '#059669', light: 'rgba(5,150,105,0.2)' },
      { name: 'Pending', value: 22, color: '#F59E0B', light: 'rgba(245,158,11,0.2)' },
      { name: 'Partial', value: 10, color: '#3B82F6', light: 'rgba(59,130,246,0.2)' },
    ],
  },
  'Last Month': {
    kpis: {
      revenue: { value: '₨39,800', delta: '+8% from prev month', deltaType: 'up' },
      pending: { value: '₨8,200', delta: '2 invoices overdue', deltaType: 'warn' },
      customers: { value: '24', delta: '2 new that week', deltaType: 'up' },
      invoices: { value: '118', delta: '9 that month', deltaType: 'up' },
    },
    chart: [
      { month: 'Week 1', revenue: 8400, collections: 7200 },
      { month: 'Week 2', revenue: 11200, collections: 9800 },
      { month: 'Week 3', revenue: 12600, collections: 11400 },
      { month: 'Week 4', revenue: 7600, collections: 6800 },
    ],
    donut: [
      { name: 'Paid', value: 72, color: '#059669', light: 'rgba(5,150,105,0.2)' },
      { name: 'Pending', value: 18, color: '#F59E0B', light: 'rgba(245,158,11,0.2)' },
      { name: 'Partial', value: 10, color: '#3B82F6', light: 'rgba(59,130,246,0.2)' },
    ],
  },
  'This Year': {
    kpis: {
      revenue: { value: '₨4,82,400', delta: '+34% from last year', deltaType: 'up' },
      pending: { value: '₨24,200', delta: '8 invoices overdue', deltaType: 'warn' },
      customers: { value: '142', delta: '28 new this year', deltaType: 'up' },
      invoices: { value: '1,243', delta: '143 this month', deltaType: 'up' },
    },
    chart: [
      { month: 'Jan', revenue: 28000, collections: 22000 },
      { month: 'Feb', revenue: 35000, collections: 30000 },
      { month: 'Mar', revenue: 42000, collections: 38000 },
      { month: 'Apr', revenue: 38000, collections: 33000 },
      { month: 'May', revenue: 52000, collections: 46000 },
      { month: 'Jun', revenue: 47200, collections: 40000 },
    ],
    donut: [
      { name: 'Paid', value: 74, color: '#059669', light: 'rgba(5,150,105,0.2)' },
      { name: 'Pending', value: 16, color: '#F59E0B', light: 'rgba(245,158,11,0.2)' },
      { name: 'Partial', value: 10, color: '#3B82F6', light: 'rgba(59,130,246,0.2)' },
    ],
  },
}

const quickActions = [
  { label: 'New Invoice', sub: 'Create & share receipt', color: '#059669', bg: 'rgba(5,150,105,0.15)', border: 'rgba(5,150,105,0.3)', icon: FileText, path: '/invoice' },
  { label: 'Khata Book', sub: 'View all accounts', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.3)', icon: BookOpen, path: '/khata' },
  { label: 'Reports', sub: 'Analytics & trends', color: '#8B5CF6', bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)', icon: BarChart2, path: '/reports' },
  { label: 'Customers', sub: 'Manage your clients', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', icon: Users, path: '/customers' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('This Month')
  const filters = ['This Month', 'Last Month', 'This Year']

  // Active data based on filter
  const data = useMemo(() => filterData[activeFilter], [activeFilter])

  const kpiList = [
    { label: 'Total Revenue', ...data.kpis.revenue, icon: Coins, color: 'green', path: '/reports' },
    { label: 'Pending Recovery', ...data.kpis.pending, icon: Clock4, color: 'amber', path: '/khata' },
    { label: 'Active Customers', ...data.kpis.customers, icon: Users2, color: 'blue', path: '/customers' },
    { label: 'Invoices Issued', ...data.kpis.invoices, icon: FileCheck2, color: 'purple', path: '/khata' },
  ]

  return (
    <div style={{
      flex: 1, overflowY: 'auto',
      padding: '24px 28px',
      background: t.bg,
      display: 'flex', flexDirection: 'column',
      gap: '20px', minHeight: 0,
    }}>

      {/* ── Header ── */}
      <div className="dashboard-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif, lineHeight: 1.2 }}>
            Good Morning!
          </h1>
          <p style={{ fontSize: 13, color: t.text4, marginTop: 5 }}>
            {activeFilter === 'This Month' && "Here's your business overview for May 2026"}
            {activeFilter === 'Last Month' && "Here's your business overview for April 2026"}
            {activeFilter === 'This Year' && "Here's your business overview for 2026"}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Filter Tabs */}
          <div style={{
            display: 'flex', background: t.bgCard,
            border: `1px solid ${t.border}`,
            borderRadius: 10, padding: '3px', gap: 2,
          }}>
            {filters.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} style={{
                padding: '6px 14px', fontSize: 12,
                fontWeight: activeFilter === f ? 600 : 500,
                borderRadius: 8, border: 'none',
                background: activeFilter === f ? t.green : 'transparent',
                color: activeFilter === f ? 'white' : t.text3,
                cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}>
                {f}
              </button>
            ))}
          </div>

          {/* New Invoice Button */}
          <button onClick={() => navigate('/invoice')} style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '9px 18px', background: t.green, color: 'white',
            border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit',
            boxShadow: t.shadowGreen, transition: 'all 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = t.greenDark}
            onMouseLeave={e => e.currentTarget.style.background = t.green}
          >
            <Plus size={16} strokeWidth={2.5} /> New Invoice
          </button>
        </div>
      </div>
      {/* ── KPI Cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {kpiList.map(k => (
          <div key={k.label} onClick={() => navigate(k.path)} style={{ cursor: 'pointer' }}>
            <KpiCard {...k} />
          </div>
        ))}
      </div>
      {/* ── Charts Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
        <RevenueChart data={data.chart} filterLabel={activeFilter} />
        <DonutChart data={data.donut} />
      </div>



      {/* ── Quick Actions ── */}
      <div style={{
        background: t.bgCard, border: `1px solid ${t.border}`,
        borderRadius: 16, padding: '20px 24px', boxShadow: t.shadowSm,
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>
          Quick Actions
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {quickActions.map(a => (
            <button key={a.label} onClick={() => navigate(a.path)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', background: a.bg,
              border: `1.5px solid ${a.border}`,
              borderRadius: 12, cursor: 'pointer',
              fontFamily: 'inherit', transition: 'all 0.18s', textAlign: 'left',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 6px 20px ${a.color}30` }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ width: 36, height: 36, background: `${a.color}25`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <a.icon size={17} color={a.color} strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: a.color }}>{a.label}</div>
                <div style={{ fontSize: 10, color: a.color, opacity: 0.65, marginTop: 1 }}>{a.sub}</div>
              </div>
              <ArrowRight size={14} color={a.color} style={{ opacity: 0.6 }} />
            </button>
          ))}
        </div>
      </div>

      {/* ── Bottom Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16 }}>
        <RecentInvoices />
        <TopCustomers />
      </div>

    </div>
  )
}