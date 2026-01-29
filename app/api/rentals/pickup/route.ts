import { NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'

export async function POST(req: Request) {
  const body = await req.json()
  const stationId = body.stationId

  // Demo user
  const user = await prisma.user.findUnique({ where: { email: 'demo@demo' } })
  if (!user) return NextResponse.json({ message: 'Not signed in' }, { status: 401 })

  // Checks
  if (user.status === 'BLOCKED') return NextResponse.json({ message: 'You are blocked' }, { status: 403 })
  const existing = await prisma.rental.findFirst({ where: { userId: user.id, status: { in: ['OPEN', 'OVERDUE'] } } })
  if (existing) return NextResponse.json({ message: 'You already have an active rental' }, { status: 400 })

  const station = await prisma.station.findUnique({ where: { id: stationId } })
  if (!station) return NextResponse.json({ message: 'Station not found' }, { status: 404 })
  if (station.availableCount <= 0) return NextResponse.json({ message: 'No umbrellas available' }, { status: 400 })

  // Pick an available umbrella from station
  const umbrella = await prisma.umbrella.findFirst({ where: { currentStationId: stationId, status: 'AVAILABLE' } })
  if (!umbrella) return NextResponse.json({ message: 'No umbrella available' }, { status: 400 })

  const dueAt = new Date(Date.now() + 1000 * 60 * 60 * 24) // 24h

  // Transaction: create rental, update umbrella status, decrement station
  const result = await prisma.$transaction(async (tx) => {
    const rental = await tx.rental.create({ data: { userId: user.id, umbrellaId: umbrella.id, pickupStationId: stationId, dueAt, status: 'OPEN' } })
    await tx.umbrella.update({ where: { id: umbrella.id }, data: { status: 'BORROWED', currentStationId: null } })
    await tx.station.update({ where: { id: stationId }, data: { availableCount: { decrement: 1 } } })
    return rental
  })

  return NextResponse.json({ ok: true, rental: result })
}
