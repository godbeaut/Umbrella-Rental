import { NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'

export async function POST(req: Request) {
  const body = await req.json()
  const rewardId = body.rewardId
  const user = await prisma.user.findUnique({ where: { email: 'demo@demo' } })
  if (!user) return NextResponse.json({ message: 'Not signed in' }, { status: 401 })

  if (user.status === 'BLOCKED') return NextResponse.json({ message: 'You are blocked and cannot redeem' }, { status: 403 })

  const reward = await prisma.reward.findUnique({ where: { id: rewardId } })
  if (!reward) return NextResponse.json({ message: 'Reward not found' }, { status: 404 })

  if (user.pointsBalance < reward.pointsCost) return NextResponse.json({ message: 'Not enough points' }, { status: 400 })

  const result = await prisma.$transaction(async (tx) => {
    await tx.user.update({ where: { id: user.id }, data: { pointsBalance: { decrement: reward.pointsCost } } })
    const redemption = await tx.redemption.create({ data: { userId: user.id, rewardId: reward.id } })
    if (reward.stock !== null) {
      await tx.reward.update({ where: { id: reward.id }, data: { stock: { decrement: 1 } } })
    }
    return redemption
  })

  return NextResponse.json({ ok: true, redemption: result })
}
