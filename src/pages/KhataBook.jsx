import KhataChart from '../components/khata/KhataChart'
import KhataTable from '../components/khata/KhataTable'
import { t } from '../utils/theme'

export default function KhataBook() {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', background: t.bg, display: 'flex', flexDirection: 'column', gap: '20px', minHeight: 0 }}>
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif }}>
          Khata Book
        </h1>
        <p style={{ fontSize: 12, color: t.text4, marginTop: 4 }}>
          Complete payment history — all customers at a glance
        </p>
      </div>
      <KhataChart />
      <KhataTable />
    </div>
  )
}