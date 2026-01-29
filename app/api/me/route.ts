import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

// Very simple demo auth: read an Authorization header 'Demo <email>' or default demo user
const DEMO_EMAIL = 'demo@demo'

export async function GET() {
  // In real app, use next-auth getServerSession
  const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } })
  if (!user) return NextResponse.json({ message: 'Not signed in' }, { status: 401 })

  // Find active rental
  const activeRental = await prisma.rental.findFirst({ where: { userId: user.id, status: { in: ['OPEN', 'OVERDUE'] } }, include: { umbrella: true } })

  // Points history (simple derived list from rentals and redemptions)
  const rentals = await prisma.rental.findMany({ where: { userId: user.id, status: 'RETURNED' }, take: 10, orderBy: { returnAt: 'desc' } })
  const redemptions = await prisma.redemption.findMany({ where: { userId: user.id }, take: 10, orderBy: { redeemedAt: 'desc' } })

  const pointsHistory = [
    ...rentals.map((r) => ({ id: r.id, label: 'Returned umbrella', points: r.pointsEarned })),
    ...redemptions.map((r) => ({ id: r.id, label: 'Redeemed reward', points: -1 }))
  ]

  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    status: user.status,
    blockedReason: user.blockedReason,
    pointsBalance: user.pointsBalance,
    activeRental,
    pointsHistory
  }

  return NextResponse.json(payload)
}
