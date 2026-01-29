import { useState } from 'react'

export default function ReturnPage() {
  const [stationId, setStationId] = useState('')

  async function doReturn() {
    const res = await fetch('/api/rentals/return', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ stationId }) })
    const data = await res.json()
    if (!res.ok) alert(data.message)
    else alert('Returned successfully')
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Return umbrella</h2>
      <p className="mt-2 text-sm text-slate-600">Enter a station ID (from map) for demo</p>
      <input className="w-full p-2 border mt-2" value={stationId} onChange={(e) => setStationId(e.target.value)} />
      <button className="btn mt-3" onClick={doReturn}>Return</button>
    </div>
  )
}
