import { useState } from 'react'
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { t } from '../../utils/theme'

const fmt = v => '₨' + (v >= 1000 ? Math.round(v / 1000) + 'k' : v)
const tip = {
  fontSize: 12, borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.1)',
  background: '#1E293B', color: '#F1F5F9', fontFamily: 'inherit',
}

export default function RevenueChart({ data, filterLabel }) {
  const [type, setType] = useState('bar')

  // Use static data if no prop passed
  const chartData = data || [
    { month: 'Jan', revenue: 28000, collections: 22000 },
    { month: 'Feb', revenue: 35000, collections: 30000 },
    { month: 'Mar', revenue: 42000, collections: 38000 },
    { month: 'Apr', revenue: 38000, collections: 33000 },
    { month: 'May', revenue: 52000, collections: 46000 },
    { month: 'Jun', revenue: 47200, collections: 40000 },
  ]

  return (
    <div style={{
      background: t.bgCard, border: `1px solid ${t.border}`,
      borderRadius: 14, padding: '20px', boxShadow: t.shadowSm,
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>
            {filterLabel === 'This Month' ? 'Weekly Revenue — May 2026'
              : filterLabel === 'Last Month' ? 'Weekly Revenue — April 2026'
                : 'Monthly Revenue — Jan to Jun 2026'}
          </div>
          <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>
            {filterLabel === 'This Year' ? '6-month performance' : 'Revenue breakdown'}
          </div>
        </div>

        {/* Bar / Line toggle */}
        <div style={{
          display: 'flex', background: t.bg,
          borderRadius: 8, padding: '3px', gap: 2,
          border: `1px solid ${t.border}`,
        }}>
          {['bar', 'line'].map(tp => (
            <button key={tp} onClick={() => setType(tp)} style={{
              padding: '5px 12px', fontSize: 11,
              fontWeight: type === tp ? 600 : 500,
              borderRadius: 6, border: 'none',
              background: type === tp ? 'var(--accent)' : 'transparent',
              color: type === tp ? 'white' : t.text3,
              cursor: 'pointer', fontFamily: 'inherit',
              textTransform: 'capitalize', transition: 'all 0.15s',
            }}>{tp}</button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
        {[['var(--accent)', 'Revenue'], ['var(--accent-light)', 'Collections']].map(([c, l]) => (
          <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: t.text3 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: c, display: 'inline-block' }} />
            {l}
          </span>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={210}>
        {type === 'bar' ? (
          <BarChart data={chartData} barGap={4} barCategoryGap="32%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} width={46} />
            <Tooltip formatter={v => ['₨' + v.toLocaleString()]} contentStyle={tip} />
            <Bar dataKey="revenue" fill="var(--accent)" radius={[5, 5, 0, 0]} />
            <Bar dataKey="collections" fill="var(--accent-light)" radius={[5, 5, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: t.text4 }} axisLine={false} tickLine={false} width={46} />
            <Tooltip formatter={v => ['₨' + v.toLocaleString()]} contentStyle={tip} />
            <Line
              dataKey="revenue"
              stroke="var(--accent)"
              strokeWidth={12}
              dot={{ fill: 'var(--accent)', r: 8, strokeWidth: 3, stroke: '#1E293B' }}
              activeDot={{ r: 12 }}
            />
            <Line
              dataKey="collections"
              stroke="var(--accent-light)"
              strokeWidth={6}
              strokeOpacity={0.6}
              dot={{ fill: 'var(--accent-light)', r: 5, strokeWidth: 2, stroke: '#1E293B' }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}