import { useState } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { t } from '../utils/theme'
// {name:'Clothing',value:42000,color:'#059669'}
const weekData = [{ day: 'Mon', txn: 4, amount: 8400 }, { day: 'Tue', txn: 7, amount: 15200 }, { day: 'Wed', txn: 5, amount: 9800 }, { day: 'Thu', txn: 9, amount: 22000 }, { day: 'Fri', txn: 6, amount: 13500 }, { day: 'Sat', txn: 12, amount: 31000 }, { day: 'Sun', txn: 8, amount: 18700 }]
const catData = [{ name: 'Clothing', value: 42000, color: 'var(--accent)' }, { name: 'Grocery', value: 28500, color: '#3B82F6' }, { name: 'Food/Tiffin', value: 18000, color: '#F59E0B' }, { name: 'Cosmetics', value: 9600, color: '#EC4899' }, { name: 'Handicrafts', value: 7400, color: '#8B5CF6' }]
const trendData = [{ month: 'Jan', revenue: 28000, target: 30000 }, { month: 'Feb', revenue: 35000, target: 32000 }, { month: 'Mar', revenue: 42000, target: 40000 }, { month: 'Apr', revenue: 38000, target: 40000 }, { month: 'May', revenue: 52000, target: 50000 }, { month: 'Jun', revenue: 47200, target: 50000 }]
const recoveryData = [{ name: 'Collected', value: 103900, color: '#059669' }, { name: 'Pending', value: 24200, color: '#F59E0B' }]

const volumeData = [{ month: 'Jan', vol: 18 }, { month: 'Feb', vol: 22 }, { month: 'Mar', vol: 26 }, { month: 'Apr', vol: 24 }, { month: 'May', vol: 31 }, { month: 'Jun', vol: 28 }]

const fmt = v => '₨' + (v >= 1000 ? Math.round(v / 1000) + 'k' : v)
const tip = { fontSize: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: '#1E293B', color: '#F1F5F9', fontFamily: 'inherit' }

const kpis = [
  { label: 'Total Revenue', value: '₨1,28,100', delta: '+22% vs last month', color: '#059669', bg: 'rgba(5,150,105,0.15)' },
  { label: 'Total Collected', value: '₨1,03,900', delta: '81% recovery rate', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
  { label: 'Pending Amount', value: '₨24,200', delta: '5 customers pending', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  { label: 'Avg Order Value', value: '₨896', delta: 'Per transaction', color: '#8B5CF6', bg: 'rgba(139,92,246,0.15)' },
]


export default function Reports() {
  const [activeWeek, setActiveWeek] = useState('txn')

  const card = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '22px', boxShadow: t.shadowSm }

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', background: t.bg, display: 'flex', flexDirection: 'column', gap: '20px', minHeight: 0 }}>

      {/* Header */}
      <div  className="reports-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif }}>Reports & Analytics</h1>
          <p style={{ fontSize: 12, color: t.text4, marginTop: 4 }}>Sales performance, trends, and recovery insights — May 2026</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', background: t.green, color: 'white', border: 'none', borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: t.shadowGreen }}>
          Export Report
        </button>
      </div>

      {/* KPI Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px', boxShadow: t.shadowSm, borderTop: `3px solid ${k.color}` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: t.text4, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>{k.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: t.text1, fontFamily: t.fontSerif, marginBottom: 8 }}>{k.value}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 8px', background: k.bg, borderRadius: 20, fontSize: 10, fontWeight: 600, color: k.color }}>{k.delta}</div>
          </div>
        ))}
      </div>

      {/* Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Weekly Activity</div>
              <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Last 7 days performance</div>
            </div>
            <div style={{ display: 'flex', background: t.bgInput, borderRadius: 8, padding: '3px', gap: 2, border: `1px solid ${t.border}` }}>
              {[['txn', 'Transactions'], ['amount', 'Revenue']].map(([val, label]) => (
                <button key={val} onClick={() => setActiveWeek(val)} style={{ padding: '5px 10px', fontSize: 11, fontWeight: activeWeek === val ? 600 : 500, borderRadius: 6, border: 'none', background: activeWeek === val ? t.green : 'transparent', color: activeWeek === val ? 'white' : t.text3, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} tickFormatter={activeWeek === 'amount' ? fmt : v => v} width={activeWeek === 'amount' ? 46 : 28} />
              <Tooltip formatter={v => [activeWeek === 'amount' ? '₨' + v.toLocaleString() : v + ' transactions']} contentStyle={tip} />
              <Line dataKey={activeWeek} stroke="#8B5CF6" strokeWidth={2.5} dot={{ fill: '#8B5CF6', r: 4 }} activeDot={{ r: 6 }} />


            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Sales by Category</div>
            <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Revenue breakdown by product type</div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={catData} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" tickFormatter={fmt} tick={{ fontSize: 10, fill: t.text4 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: t.text4 }} axisLine={false} tickLine={false} width={75} />
              <Tooltip formatter={v => ['₨' + v.toLocaleString()]} contentStyle={tip} />
              <Bar dataKey="value" radius={[0, 5, 5, 0]}>
                {catData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trend */}
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Revenue vs Target</div>
            <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>6-month performance — Jan to Jun 2026</div>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            {[['#059669', 'Actual Revenue'], ['#6EE7B7', 'Target']].map(([c, l]) => (
              <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: t.text3 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: c, display: 'inline-block' }} />{l}
              </span>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} width={46} />
            <Tooltip formatter={v => ['₨' + v.toLocaleString()]} contentStyle={tip} />
            <Line dataKey="revenue" stroke="#059669" strokeWidth={2.5} dot={{ fill: '#059669', r: 4 }} activeDot={{ r: 6 }} />
            <Line dataKey="target" stroke="#6EE7B7" strokeWidth={1.5} strokeDasharray="6 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Row 3 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={card}>
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Recovery Rate</div>
            <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Collected vs pending this month</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={recoveryData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={4} dataKey="value" strokeWidth={0}>
                  {recoveryData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={v => ['₨' + v.toLocaleString()]} contentStyle={tip} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {recoveryData.map(d => (
                <div key={d.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 11, color: t.text3, fontWeight: 600 }}>{d.name}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: d.color }}>₨{d.value.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 6, background: t.bgInput, borderRadius: 10 }}>
                    <div style={{ width: d.name === 'Collected' ? '81%' : '19%', height: '100%', background: d.color, borderRadius: 10 }} />
                  </div>
                </div>
              ))}
              <div style={{ padding: '8px 12px', background: t.greenLight, borderRadius: 8, fontSize: 11, fontWeight: 700, color: t.greenText, textAlign: 'center' }}>
                81% Recovery Rate ✓
              </div>

            </div>
          </div>
        </div>

        <div style={card}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Invoice Volume</div>
            <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Monthly invoices issued Jan–Jun 2026</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={volumeData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip contentStyle={tip} />
              <Bar dataKey="vol" fill="#3B82F6" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 12, padding: '10px 14px', background: t.bgCard2, borderRadius: 9, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: t.text3 }}>Monthly Average</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>24.8 invoices</span>
          </div>
        </div>
      </div>
    </div>
  )
}