import { NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'

export async function POST(req: Request) {
  const body = await req.json()
  const stationId = body.stationId
  const user = await prisma.user.findUnique({ where: { email: 'demo@demo' } })
  if (!user) return NextResponse.json({ message: 'Not signed in' }, { status: 401 })

  const rental = await prisma.rental.findFirst({ where: { userId: user.id, status: { in: ['OPEN', 'OVERDUE'] } } })
  if (!rental) return NextResponse.json({ message: 'No active rental' }, { status: 400 })

  const station = await prisma.station.findUnique({ where: { id: stationId } })
  if (!station) return NextResponse.json({ message: 'Station not found' }, { status: 404 })

  // Transaction: update umbrella, rental, station, award points
  const result = await prisma.$transaction(async (tx) => {
    await tx.rental.update({ where: { id: rental.id }, data: { status: 'RETURNED', returnAt: new Date(), returnStationId: stationId, pointsEarned: 10 } })
    await tx.umbrella.update({ where: { id: rental.umbrellaId }, data: { status: 'AVAILABLE', currentStationId: stationId } })
    await tx.station.update({ where: { id: stationId }, data: { availableCount: { increment: 1 } } })
    await tx.user.update({ where: { id: user.id }, data: { pointsBalance: { increment: 10 } } })
  })

  return NextResponse.json({ ok: true })
}
