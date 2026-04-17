import { useEffect, useState } from 'react'
import { getDaily, getHourly, getByDow, getStats } from '../api'
import Card from './Card'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts'

const tooltipStyle = {
  contentStyle: { background: '#111', border: '1px solid #222', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#888' }, itemStyle: { color: '#f0f0f0' },
}

export default function TripAnalytics() {
  const [stats, setStats] = useState<any>(null)
  const [hourly, setHourly] = useState<any[]>([])
  const [dow, setDow] = useState<any[]>([])
  const [daily, setDaily] = useState<any[]>([])

  useEffect(() => {
    getStats().then(setStats).catch(() => {})
    getHourly().then(setHourly).catch(() => {})
    getByDow().then(setDow).catch(() => {})
    getDaily().then(d => setDaily(d.slice(-14))).catch(() => {})
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0' }}>Trip Analytics</h1>
        <p style={{ color: '#555', fontSize: 13, marginTop: 4 }}>Detailed breakdown of trip patterns</p>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {[
          { label: 'Total Trips', value: stats ? stats.total_trips.toLocaleString() : '—' },
          { label: 'Avg Fare', value: stats ? `₹${stats.avg_fare}` : '—' },
          { label: 'Avg Distance', value: stats ? `${stats.avg_distance_km} km` : '—' },
          { label: 'Peak Hour', value: hourly.length ? `${hourly.reduce((a, b) => a.trips > b.trips ? a : b).hour}:00` : '—' },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: '#111', border: '1px solid #1e1e1e', borderRadius: 12, padding: '20px 24px'
          }}>
            <div style={{ fontSize: 11, color: '#444', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#f0f0f0' }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Hourly trips */}
      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Trips by Hour of Day</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={hourly} barSize={14}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
            <XAxis dataKey="hour" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false}
              tickFormatter={v => `${v}h`} />
            <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip {...tooltipStyle} />
            <Bar dataKey="trips" fill="#ffffff" radius={[3, 3, 0, 0]} opacity={0.85} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Day of week */}
        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Trips by Day of Week</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dow} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="trips" fill="#888888" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Daily trend */}
        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Daily Trip Trend (14 days)</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="date" tick={{ fill: '#444', fontSize: 10 }} tickLine={false} axisLine={false}
                tickFormatter={v => v?.slice(5)} />
              <YAxis tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="trips" stroke="#ffffff" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Fare by hour table */}
      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Hourly Fare Summary</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
          {hourly.map((h, i) => (
            <div key={i} style={{
              background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: 8,
              padding: '12px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 11, color: '#444', marginBottom: 4 }}>{h.hour}:00</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: [7,8,9,17,18,19].includes(h.hour) ? '#f0f0f0' : '#666' }}>
                ₹{h.avg_fare}
              </div>
              <div style={{ fontSize: 10, color: '#333', marginTop: 2 }}>{h.trips} trips</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
