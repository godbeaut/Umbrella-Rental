import { prisma } from '../../../../lib/prisma'

export default async function RewardPage({ params }: { params: { id: string } }) {
  const reward = await prisma.reward.findUnique({ where: { id: params.id } })
  if (!reward) return <div>Not found</div>

  return (
    <div>
      <h2 className="text-xl font-semibold">{reward.title}</h2>
      <p className="text-sm text-slate-600">{reward.description}</p>
      <p className="mt-2">Cost: {reward.pointsCost} points</p>
      <form action={async () => {
        await fetch('/api/rewards/redeem', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ rewardId: reward.id }) })
        alert('Redeem requested (check API response)')
      }}>
        <button className="btn mt-3">Redeem</button>
      </form>
    </div>
  )
}
