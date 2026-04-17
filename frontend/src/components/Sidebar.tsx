import { BarChart2, Car, Brain, MapPin, Zap, Activity } from 'lucide-react'

const nav = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'trips', label: 'Trip Analytics', icon: Car },
  { id: 'predict', label: 'Fare Predictor', icon: Zap },
  { id: 'models', label: 'ML Models', icon: Brain },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { id: 'charts', label: 'Charts', icon: BarChart2 },
]

export default function Sidebar({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  return (
    <aside style={{
      width: 220,
      minHeight: '100vh',
      background: '#0a0a0a',
      borderRight: '1px solid #1a1a1a',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '0 24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Car size={20} color="#000" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#f0f0f0' }}>Uber ML</div>
            <div style={{ fontSize: 11, color: '#555' }}>Analytics Dashboard</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {nav.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <button key={id} onClick={() => setActive(id)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: isActive ? '#1a1a1a' : 'transparent',
              color: isActive ? '#f0f0f0' : '#666',
              fontSize: 13, fontWeight: isActive ? 600 : 400,
              transition: 'all 0.15s', textAlign: 'left', width: '100%',
            }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = '#111' }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
            >
              <Icon size={16} />
              {label}
              {isActive && <div style={{ marginLeft: 'auto', width: 4, height: 4, borderRadius: '50%', background: '#fff' }} />}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid #1a1a1a' }}>
        <div style={{ fontSize: 11, color: '#444' }}>Bangalore, India</div>
        <div style={{ fontSize: 11, color: '#333', marginTop: 2 }}>10,000 trips · 3 models</div>
      </div>
    </aside>
  )
}
