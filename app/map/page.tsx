import dynamic from 'next/dynamic'
import { useState } from 'react'
import StationDrawer from '../../components/StationDrawer'

const Map = dynamic(() => import('../../components/Map'), { ssr: false })

export default function MapPage() {
  const [selected, setSelected] = useState<any>(null)
  const [me, setMe] = useState<any>(null)

  async function handleStationClick(s: any) {
    setSelected(s)
    const res = await fetch('/api/me')
    const data = await res.json()
    setMe(data)
  }

  async function pickUp(station: any) {
    const res = await fetch('/api/rentals/pickup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ stationId: station.id }) })
    const data = await res.json()
    if (!res.ok) alert(data.message || 'Error')
    else alert('Rental created')
  }

  async function returnHere(station: any) {
    const res = await fetch('/api/rentals/return', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ stationId: station.id }) })
    const data = await res.json()
    if (!res.ok) alert(data.message || 'Error')
    else alert('Returned successfully')
  }

  return (
    <div>
      <header className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">London Map</h2>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Map onStationClick={handleStationClick} />
        </div>
        <aside>
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-semibold">Station details</h3>
            <p className="text-sm text-slate-600">Click a marker to view details</p>
            <StationDrawer station={selected} onPickUp={pickUp} onReturn={returnHere} userHasOpenRental={!!me?.activeRental} />
          </div>
        </aside>
      </div>
    </div>
  )
}
