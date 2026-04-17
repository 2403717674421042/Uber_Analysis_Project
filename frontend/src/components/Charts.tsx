import { useEffect, useState } from 'react'
import { getDaily, getHourly, getByDow } from '../api'
import Card from './Card'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts'

const tooltipStyle = {
  contentStyle: { background: '#111', border: '1px solid #222', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#888' },
  itemStyle: { color: '#f0f0f0' },
}

export default function Charts() {
  const [daily, setDaily] = useState<any[]>([])
  const [hourly, setHourly] = useState<any[]>([])
  const [dow, setDow] = useState<any[]>([])

  useEffect(() => {
    getDaily().then(d => setDaily(d.slice(-30))).catch(() => {})
    getHourly().then(setHourly).catch(() => {})
    getByDow().then(setDow).catch(() => {})
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0' }}>Charts</h1>
        <p style={{ color: '#555', fontSize: 13, marginTop: 4 }}>Visual analytics across time dimensions</p>
      </div>

      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Daily Trips (Last 30 Days)</div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={daily}>
            <defs>
              <linearGradient id="tripGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="date" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false}
              tickFormatter={v => v?.slice(5)} />
            <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip {...tooltipStyle} />
            <Area type="monotone" dataKey="trips" stroke="#ffffff" strokeWidth={1.5}
              fill="url(#tripGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Trips by Hour</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={hourly} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
              <XAxis dataKey="hour" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="trips" fill="#ffffff" radius={[3, 3, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Avg Fare by Day</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dow} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} formatter={(v: any) => [`₹${v}`, 'Avg Fare']} />
              <Bar dataKey="avg_fare" fill="#888888" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Avg Fare by Hour</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={hourly}>
            <defs>
              <linearGradient id="fareGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#888888" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#888888" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="hour" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip {...tooltipStyle} formatter={(v: any) => [`₹${v}`, 'Avg Fare']} />
            <Area type="monotone" dataKey="avg_fare" stroke="#aaaaaa" strokeWidth={1.5}
              fill="url(#fareGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
