import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET() {
  const rewards = await prisma.reward.findMany({ take: 100 })
  return NextResponse.json(rewards)
}
