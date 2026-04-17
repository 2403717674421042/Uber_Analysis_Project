import type { ReactNode } from 'react'

export default function Card({ children, style = {} }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: '#111111',
      border: '1px solid #1e1e1e',
      borderRadius: 12,
      padding: 24,
      ...style,
    }}>
      {children}
    </div>
  )
}

export function StatCard({ label, value, sub, color = '#f0f0f0' }: {
  label: string; value: string | number; sub?: string; color?: string
}) {
  return (
    <Card>
      <div style={{ fontSize: 12, color: '#555', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: '#444', marginTop: 6 }}>{sub}</div>}
    </Card>
  )
}
