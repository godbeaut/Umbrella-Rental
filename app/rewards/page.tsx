import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function RewardsPage() {
  const [rewards, setRewards] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/rewards').then((r) => r.json()).then(setRewards)
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold">Rewards</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {rewards.map((r) => (
          <div key={r.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{r.title}</h3>
            <p className="text-sm text-slate-600">{r.description}</p>
            <p className="mt-2">Cost: <strong>{r.pointsCost}</strong> points</p>
            <Link href={`/rewards/${r.id}`} className="btn-ghost mt-2 inline-block">View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
