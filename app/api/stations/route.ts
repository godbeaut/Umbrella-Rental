import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET() {
  const stations = await prisma.station.findMany({ take: 200 })
  return NextResponse.json(stations)
}
