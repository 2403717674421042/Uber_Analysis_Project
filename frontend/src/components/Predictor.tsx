import { useState } from 'react'
import { predictFare } from '../api'
import Card from './Card'
import { Zap } from 'lucide-react'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 8,
  background: '#0a0a0a', border: '1px solid #2a2a2a',
  color: '#f0f0f0', fontSize: 13, outline: 'none',
}

export default function Predictor() {
  const [form, setForm] = useState({ distance_km: 10, duration_minutes: 30, hour: 9, day_of_week: 0 })
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k: string, v: number) => setForm(f => ({ ...f, [k]: v }))

  const handlePredict = async () => {
    setLoading(true); setError('')
    try {
      const res = await predictFare(form)
      setResult(res)
    } catch {
      setError('Backend not connected. Start the server first.')
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0' }}>Fare Predictor</h1>
        <p style={{ color: '#555', fontSize: 13, marginTop: 4 }}>Real-time fare prediction using XGBoost</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <Card>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Trip Details</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: '#555', display: 'block', marginBottom: 6 }}>Distance (km)</label>
              <input type="number" style={inputStyle} value={form.distance_km} min={1} max={50}
                onChange={e => set('distance_km', +e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#555', display: 'block', marginBottom: 6 }}>Duration (minutes)</label>
              <input type="number" style={inputStyle} value={form.duration_minutes} min={5} max={120}
                onChange={e => set('duration_minutes', +e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#555', display: 'block', marginBottom: 6 }}>Hour of Day (0–23)</label>
              <input type="number" style={inputStyle} value={form.hour} min={0} max={23}
                onChange={e => set('hour', +e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#555', display: 'block', marginBottom: 6 }}>Day of Week</label>
              <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.day_of_week}
                onChange={e => set('day_of_week', +e.target.value)}>
                {days.map((d, i) => <option key={i} value={i}>{d}</option>)}
              </select>
            </div>

            <button onClick={handlePredict} disabled={loading} style={{
              padding: '12px', borderRadius: 8, border: 'none',
              background: loading ? '#1a1a1a' : '#ffffff', color: loading ? '#555' : '#000',
              fontSize: 13, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              marginTop: 4,
            }}>
              <Zap size={15} />
              {loading ? 'Predicting...' : 'Predict Fare'}
            </button>

            {error && <div style={{ fontSize: 12, color: '#f87171', padding: '10px 14px', background: '#1a0a0a', borderRadius: 8, border: '1px solid #3a1a1a' }}>{error}</div>}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Result */}
          <Card style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: '#ccc' }}>Prediction Result</div>
            {result ? (
              <div>
                <div style={{ fontSize: 56, fontWeight: 800, color: '#f0f0f0', lineHeight: 1 }}>
                  ₹{result.predicted_fare}
                </div>
                <div style={{ fontSize: 13, color: '#555', marginTop: 8 }}>Estimated fare</div>
                <div style={{ marginTop: 20, padding: '12px 16px', background: '#0a0a0a', borderRadius: 8, border: '1px solid #1a1a1a' }}>
                  <div style={{ fontSize: 11, color: '#444', marginBottom: 4 }}>Model Used</div>
                  <div style={{ fontSize: 13, color: '#ccc', textTransform: 'capitalize' }}>
                    {result.model_used.replace(/_/g, ' ')}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 160, gap: 12 }}>
                <Zap size={32} color="#222" />
                <div style={{ fontSize: 13, color: '#333' }}>Fill in trip details and predict</div>
              </div>
            )}
          </Card>

          {/* Trip Summary */}
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: '#ccc' }}>Trip Summary</div>
            {[
              ['Distance', `${form.distance_km} km`],
              ['Duration', `${form.duration_minutes} min`],
              ['Time', `${form.hour}:00`],
              ['Day', days[form.day_of_week]],
              ['Peak Hour', [7,8,9,17,18,19].includes(form.hour) ? 'Yes (+30%)' : 'No'],
              ['Weekend', form.day_of_week >= 5 ? 'Yes (-10%)' : 'No'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: '#555' }}>{k}</span>
                <span style={{ fontSize: 12, color: '#ccc' }}>{v}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  )
}
