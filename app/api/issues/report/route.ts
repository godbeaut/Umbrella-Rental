import { NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'

export async function POST(req: Request) {
  const body = await req.json()
  const { type, description, rentalId, umbrellaId, stationId } = body
  const user = await prisma.user.findUnique({ where: { email: 'demo@demo' } })
  if (!user) return NextResponse.json({ message: 'Not signed in' }, { status: 401 })

  const report = await prisma.issueReport.create({ data: { userId: user.id, type, description: description || '', rentalId, umbrellaId, stationId } })
  return NextResponse.json({ ok: true, report })
}
