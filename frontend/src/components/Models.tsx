import { useEffect, useState } from 'react'
import { getMetrics, getFeatureImportance, getModelComparison } from '../api'
import Card from './Card'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const tooltipStyle = {
  contentStyle: { background: '#111', border: '1px solid #222', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#888' }, itemStyle: { color: '#f0f0f0' },
}

export default function Models() {
  const [metrics, setMetrics] = useState<any[]>([])
  const [importance, setImportance] = useState<any[]>([])
  const [comparison, setComparison] = useState<any[]>([])

  useEffect(() => {
    getMetrics().then(setMetrics).catch(() => {})
    getFeatureImportance().then((d: any) => {
      if (d && !d.error) setImportance(Object.entries(d).map(([k, v]) => ({ feature: k, importance: +(+(v as number) * 100).toFixed(1) })).sort((a, b) => b.importance - a.importance))
    }).catch(() => {})
    getModelComparison().then((d: any[]) => {
      const seen = new Set()
      setComparison(d.filter((r: any) => { if (seen.has(r.model)) return false; seen.add(r.model); return true }))
    }).catch(() => {})
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0' }}>ML Models</h1>
        <p style={{ color: '#555', fontSize: 13, marginTop: 4 }}>Model performance and feature analysis</p>
      </div>

      {/* Model Comparison Table */}
      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Model Comparison</div>
        {comparison.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Model', 'R² Score', 'RMSE', 'MAE', 'Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', fontSize: 11, color: '#444', padding: '0 0 12px', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((m, i) => (
                <tr key={i} style={{ borderTop: '1px solid #1a1a1a' }}>
                  <td style={{ padding: '14px 0', fontSize: 13, color: '#ccc', textTransform: 'capitalize' }}>{m.model.replace(/_/g, ' ')}</td>
                  <td style={{ padding: '14px 0', fontSize: 13, color: m.r2 > 0.9 ? '#4ade80' : m.r2 > 0.8 ? '#f0f0f0' : '#888' }}>{m.r2}</td>
                  <td style={{ padding: '14px 0', fontSize: 13, color: '#888' }}>{m.rmse}</td>
                  <td style={{ padding: '14px 0', fontSize: 13, color: '#888' }}>{m.mae}</td>
                  <td style={{ padding: '14px 0' }}>
                    <span style={{
                      fontSize: 11, padding: '3px 10px', borderRadius: 20,
                      background: i === 0 ? '#0f2a1a' : '#1a1a1a',
                      color: i === 0 ? '#4ade80' : '#555',
                      border: `1px solid ${i === 0 ? '#1a4a2a' : '#2a2a2a'}`
                    }}>{i === 0 ? 'Best' : 'Trained'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ color: '#333', fontSize: 13 }}>No metrics yet. Train models first.</div>
        )}
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Feature Importance */}
        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Feature Importance (XGBoost)</div>
          {importance.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={importance} layout="vertical" barSize={10}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="feature" tick={{ fill: '#888', fontSize: 11 }} tickLine={false} axisLine={false} width={110} />
                <Tooltip {...tooltipStyle} formatter={(v: any) => [`${v}%`, 'Importance']} />
                <Bar dataKey="importance" fill="#ffffff" radius={[0, 3, 3, 0]} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ color: '#333', fontSize: 13 }}>Train XGBoost model to see feature importance.</div>
          )}
        </Card>

        {/* R² Comparison Bar */}
        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>R² Score Comparison</div>
          {comparison.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={comparison} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="model" tick={{ fill: '#444', fontSize: 10 }} tickLine={false} axisLine={false}
                  tickFormatter={v => v.replace(/_/g, ' ').replace('linear regression', 'LR').replace('random forest', 'RF').replace('xgboost', 'XGB')} />
                <YAxis domain={[0, 1]} tick={{ fill: '#444', fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="r2" fill="#888888" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ color: '#333', fontSize: 13 }}>No comparison data yet.</div>
          )}
        </Card>
      </div>

      {/* Recent Training History */}
      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Training History</div>
        {metrics.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {metrics.map((m, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 16px', background: '#0a0a0a', borderRadius: 8, border: '1px solid #1a1a1a'
              }}>
                <span style={{ fontSize: 13, color: '#ccc', textTransform: 'capitalize', minWidth: 160 }}>{m.model.replace(/_/g, ' ')}</span>
                <div style={{ display: 'flex', gap: 24 }}>
                  {[['R²', m.r2], ['RMSE', m.rmse], ['MAE', m.mae]].map(([k, v]) => (
                    <div key={k as string}>
                      <div style={{ fontSize: 10, color: '#444' }}>{k}</div>
                      <div style={{ fontSize: 13, color: '#888' }}>{v}</div>
                    </div>
                  ))}
                </div>
                <span style={{ fontSize: 11, color: '#333' }}>{m.trained_at ? new Date(m.trained_at).toLocaleDateString() : ''}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ color: '#333', fontSize: 13 }}>No training history. Train models from the Overview page.</div>
        )}
      </Card>
    </div>
  )
}
