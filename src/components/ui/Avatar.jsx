const colors = [
  { bg: 'rgba(5,150,105,0.2)', text: '#34D399' },
  { bg: 'rgba(139,92,246,0.2)', text: '#C4B5FD' },
  { bg: 'rgba(245,158,11,0.2)', text: '#FCD34D' },
  { bg: 'rgba(236,72,153,0.2)', text: '#F9A8D4' },
  { bg: 'rgba(59,130,246,0.2)', text: '#93C5FD' },
]

export default function Avatar({ name = '', size = 'md' }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const color = colors[name.charCodeAt(0) % colors.length]
  const sz = size === 'sm'
    ? { width: 28, height: 28, fontSize: 10 }
    : { width: 32, height: 32, fontSize: 11 }

  return (
    <div style={{
      ...sz,
      background: color.bg, color: color.text,
      borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, flexShrink: 0,
      border: '1px solid rgba(255,255,255,0.08)',
    }}>
      {initials}
    </div>
  )
}