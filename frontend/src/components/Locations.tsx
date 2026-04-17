import { useEffect, useState } from 'react'
import { getLocations } from '../api'
import Card from './Card'
import { MapPin } from 'lucide-react'

export default function Locations() {
  const [locations, setLocations] = useState<any[]>([])

  useEffect(() => {
    getLocations().then(setLocations).catch(() => {})
  }, [])

  const max = locations[0]?.trips || 1

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0f0' }}>Locations</h1>
        <p style={{ color: '#555', fontSize: 13, marginTop: 4 }}>Top pickup locations in Bangalore</p>
      </div>

      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 24, color: '#ccc' }}>Top 10 Pickup Locations</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {locations.map((loc, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6,
                    background: i === 0 ? '#ffffff' : '#1a1a1a',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700, color: i === 0 ? '#000' : '#555',
                    flexShrink: 0,
                  }}>{i + 1}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={13} color="#555" />
                    <span style={{ fontSize: 13, color: '#ccc' }}>{loc.location}</span>
                  </div>
                </div>
                <span style={{ fontSize: 13, color: '#888' }}>{loc.trips.toLocaleString()} trips</span>
              </div>
              <div style={{ height: 4, background: '#1a1a1a', borderRadius: 2 }}>
                <div style={{
                  height: '100%', borderRadius: 2,
                  background: i === 0 ? '#ffffff' : i < 3 ? '#888888' : '#333333',
                  width: `${(loc.trips / max) * 100}%`,
                  transition: 'width 0.5s ease',
                }} />
              </div>
            </div>
          ))}
          {locations.length === 0 && (
            <div style={{ color: '#333', fontSize: 13 }}>No location data. Initialize the database first.</div>
          )}
        </div>
      </Card>

      {/* Grid cards */}
      {locations.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {locations.map((loc, i) => (
            <div key={i} style={{
              background: '#111', border: '1px solid #1e1e1e', borderRadius: 10,
              padding: '16px', textAlign: 'center',
            }}>
              <MapPin size={18} color={i === 0 ? '#fff' : '#444'} style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: 12, color: '#ccc', fontWeight: 500 }}>{loc.location}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#f0f0f0', marginTop: 4 }}>{loc.trips}</div>
              <div style={{ fontSize: 10, color: '#444' }}>trips</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
