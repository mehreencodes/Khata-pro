import { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { t } from '../../utils/theme'

const tip = { fontSize: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: '#1E293B', color: '#F1F5F9', fontFamily: 'inherit' }

export default function DonutChart({ data }) {
  const [accentColor, setAccentColor] = useState(
    getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#059669'
  )

  // Watch for accent color changes
  useState(() => {
    const observer = new MutationObserver(() => {
      const color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
      if (color) setAccentColor(color)
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })
    return () => observer.disconnect()
  })

  // Override first slice color with accent
  const chartData = data.map((d, i) => ({
    ...d,
    color: i === 0 ? accentColor : d.color,
    light: i === 0 ? `${accentColor}25` : d.light,
  }))

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px', boxShadow: t.shadowSm, display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: t.text1 }}>Payment Status</div>
        <div style={{ fontSize: 11, color: t.text4, marginTop: 3 }}>Breakdown by filter period</div>
      </div>

      <ResponsiveContainer width="100%" height={170}>
        <PieChart>
          <Pie data={chartData} cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={4} dataKey="value" strokeWidth={0}>
            {chartData.map((e, i) => <Cell key={i} fill={e.color} />)}
          </Pie>
          <Tooltip formatter={v => [v + '%']} contentStyle={tip} />
        </PieChart>
      </ResponsiveContainer>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
        {chartData.map(d => (
          <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: d.light, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
            </div>
            <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: t.text1 }}>{d.name}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: d.color }}>{d.value}%</div>
          </div>
        ))}
      </div>
    </div>
  )
}