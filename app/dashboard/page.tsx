import { useEffect, useState } from 'react'

export default function Dashboard() {
  const [me, setMe] = useState<any>(null)

  useEffect(() => {
    fetch('/api/me').then((r) => r.json()).then(setMe)
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <div className="mt-4 bg-white p-4 rounded shadow">
        <p>Status: <strong className={me?.status === 'BLOCKED' ? 'text-red-600' : 'text-green-600'}>{me?.status || '—'}</strong></p>
        <p>Points: <strong>{me?.pointsBalance ?? '—'}</strong></p>
        <p className="mt-2">Active rental: {me?.activeRental ? <span>{me.activeRental.id} (due {new Date(me.activeRental.dueAt).toLocaleString()})</span> : 'None'}</p>
      </div>
    </div>
  )
}
