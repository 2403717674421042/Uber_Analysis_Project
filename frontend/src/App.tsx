import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Overview from './components/Overview'
import TripAnalytics from './components/TripAnalytics'
import Charts from './components/Charts'
import Predictor from './components/Predictor'
import Models from './components/Models'
import Locations from './components/Locations'

const pages: Record<string, React.ReactElement> = {
  overview: <Overview />,
  trips: <TripAnalytics />,
  charts: <Charts />,
  predict: <Predictor />,
  models: <Models />,
  locations: <Locations />,
}

export default function App() {
  const [active, setActive] = useState('overview')

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#000' }}>
      <Sidebar active={active} setActive={setActive} />
      <main style={{
        marginLeft: 220,
        flex: 1,
        padding: '40px 40px',
        minHeight: '100vh',
        maxWidth: 'calc(100vw - 220px)',
      }}>
        {pages[active]}
      </main>
    </div>
  )
}
