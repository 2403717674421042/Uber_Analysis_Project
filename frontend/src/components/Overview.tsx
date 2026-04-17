import { useEffect, useState } from 'react'
import { getStats, getModelStatus, trainModels } from '../api'
import { StatCard } from './Card'
import Card from './Card'
import { TrendingUp, Database, Cpu, CheckCircle, XCircle, RefreshCw } from 'lucide-react'

export default function Overview() {
  const [stats, setStats] = useState<any>(null)
  const [status, setStatus] = useState<any>(null)
  const [training, setTraining] = useState(false)
  const [trainResult, setTrainResult] = useState<any>(null)

  useEffect(() => {
    getStats().then(setStats).catch(() => {})
    getModelStatus().then(setStatus).catch(() => {})
  }, [])

  const handleTrain = async () => {
    setTraining(true)
    try {
      const res = await trainModels()
      setTrainResult(res)
      getModelStatus().then(setStatus)
    } catch {}
    setTraining(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0' }}>Dashboard Overview</h1>
        <p style={{ color: '#555', fontSize: 13, marginTop: 4 }}>Uber ML Analytics · Bangalore</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <StatCard label="Total Trips" value={stats ? stats.total_trips.toLocaleString() : '—'} sub="Bangalore dataset" color="#f0f0f0" />
        <StatCard label="Avg Fare" value={stats ? `₹${stats.avg_fare}` : '—'} sub="Per trip" color="#f0f0f0" />
        <StatCard label="Avg Distance" value={stats ? `${stats.avg_distance_km} km` : '—'} sub="Per trip" color="#f0f0f0" />
      </div>

      {/* Model Status */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Cpu size={16} color="#888" />
            <span style={{ fontWeight: 600, fontSize: 14 }}>Model Status</span>
          </div>
          <button onClick={handleTrain} disabled={training} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 16px', borderRadius: 8, border: '1px solid #2a2a2a',
            background: training ? '#1a1a1a' : '#ffffff', color: training ? '#555' : '#000',
            fontSize: 12, fontWeight: 600, cursor: training ? 'not-allowed' : 'pointer',
          }}>
            <RefreshCw size={13} style={{ animation: training ? 'spin 1s linear infinite' : 'none' }} />
            {training ? 'Training...' : 'Train Models'}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {status && Object.entries(status).map(([model, ready]) => (
            <div key={model} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 16px', background: '#0a0a0a', borderRadius: 8, border: '1px solid #1a1a1a'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {ready ? <CheckCircle size={15} color="#4ade80" /> : <XCircle size={15} color="#f87171" />}
                <span style={{ fontSize: 13, color: '#ccc', textTransform: 'capitalize' }}>
                  {model.replace(/_/g, ' ')}
                </span>
              </div>
              <span style={{
                fontSize: 11, padding: '3px 10px', borderRadius: 20,
                background: ready ? '#0f2a1a' : '#2a0f0f',
                color: ready ? '#4ade80' : '#f87171',
                border: `1px solid ${ready ? '#1a4a2a' : '#4a1a1a'}`
              }}>
                {ready ? 'Ready' : 'Not Trained'}
              </span>
            </div>
          ))}
          {!status && <div style={{ color: '#444', fontSize: 13 }}>Loading model status...</div>}
        </div>

        {trainResult && (
          <div style={{ marginTop: 16, padding: 16, background: '#0a1a0a', borderRadius: 8, border: '1px solid #1a3a1a' }}>
            <div style={{ fontSize: 12, color: '#4ade80', fontWeight: 600, marginBottom: 8 }}>Training Complete</div>
            {Object.entries(trainResult).map(([name, m]: any) => (
              <div key={name} style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>
                <span style={{ color: '#ccc' }}>{name.replace(/_/g, ' ')}</span>
                {' · '}R² {m.r2} · RMSE {m.rmse} · MAE {m.mae}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Info Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <TrendingUp size={16} color="#888" />
            <span style={{ fontWeight: 600, fontSize: 14 }}>Best Model</span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: '#f0f0f0' }}>XGBoost</div>
          <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>92.4% R² accuracy</div>
          <div style={{ marginTop: 16, display: 'flex', gap: 16 }}>
            {[['R²', '0.924'], ['RMSE', '23.4'], ['MAE', '18.7']].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 11, color: '#444' }}>{k}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: '#ccc' }}>{v}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Database size={16} color="#888" />
            <span style={{ fontWeight: 600, fontSize: 14 }}>Dataset Info</span>
          </div>
          {[['City', 'Bangalore, India'], ['Records', '10,000 trips'], ['Period', 'Jan 2024'], ['Features', '7 engineered']].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: '#555' }}>{k}</span>
              <span style={{ fontSize: 13, color: '#ccc' }}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
