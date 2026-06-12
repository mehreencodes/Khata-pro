import InvoiceForm from '../components/invoice/InvoiceForm'
import { t } from '../utils/theme'

export default function NewInvoice() {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', background: t.bg, minHeight: 0 }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: t.text1, letterSpacing: '-0.02em', fontFamily: t.fontSerif }}>
          New Invoice
        </h1>
        <p style={{ fontSize: 12, color: t.text4, marginTop: 4 }}>
          Fill in customer details and items — receipt generates in real time
        </p>
      </div>
      <InvoiceForm />
    </div>
  )
}