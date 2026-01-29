import { useEffect, useState } from 'react'

export default function WalletPage() {
  const [me, setMe] = useState<any>(null)

  useEffect(() => {
    fetch('/api/me').then((r) => r.json()).then(setMe)
  }, [])

  return (
    <div>
      <h2 className="text-xl font-semibold">Wallet</h2>
      <div className="bg-white p-4 rounded shadow mt-4">
        <p>Points: <strong>{me?.pointsBalance ?? 0}</strong></p>
        <h3 className="mt-4">Recent activity</h3>
        <ul className="mt-2">
          {(me?.pointsHistory || []).map((h: any) => (
            <li key={h.id} className="text-sm">{h.label} — {h.points}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
