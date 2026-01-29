import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@demo' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@demo',
      authProvider: 'demo',
      pointsBalance: 50
    }
  })

  // Some station seeds (London approx coords)
  const stationsData = [
    { name: 'Paddington Station', address: 'Paddington, London', lat: 51.515, lng: -0.175, type: 'TUBE', capacity: 20, availableCount: 10, hours: '06:00-23:00' },
    { name: 'King\'s Cross', address: 'King\'s Cross, London', lat: 51.530, lng: -0.123, type: 'TUBE', capacity: 30, availableCount: 25, hours: '24/7' },
    { name: 'Soho Hotel', address: 'Soho, London', lat: 51.513, lng: -0.136, type: 'HOTEL', capacity: 10, availableCount: 6, hours: '24/7' },
    { name: 'Westfield London', address: 'White City, London', lat: 51.507, lng: -0.223, type: 'MALL', capacity: 40, availableCount: 32, hours: '10:00-22:00' },
    { name: 'Covent Garden', address: 'Covent Garden, London', lat: 51.512, lng: -0.125, type: 'TOURIST', capacity: 15, availableCount: 10, hours: '08:00-22:00' },
    { name: 'Canary Wharf', address: 'Canary Wharf, London', lat: 51.505, lng: -0.023, type: 'OFFICE', capacity: 25, availableCount: 12, hours: '06:00-20:00' },
    { name: 'Victoria Station', address: 'Victoria, London', lat: 51.495, lng: -0.144, type: 'TUBE', capacity: 25, availableCount: 18, hours: '24/7' },
    { name: 'Leadenhall Market', address: 'City of London', lat: 51.5125, lng: -0.0837, type: 'TOURIST', capacity: 8, availableCount: 4, hours: '09:00-18:00' },
    { name: 'Oxford Circus', address: 'Oxford Circus, London', lat: 51.5154, lng: -0.1419, type: 'TUBE', capacity: 20, availableCount: 12, hours: '24/7' },
    { name: 'Southbank', address: 'South Bank, London', lat: 51.5045, lng: -0.1167, type: 'TOURIST', capacity: 12, availableCount: 8, hours: '08:00-22:00' }
  ]

  const stations = []
  for (const s of stationsData) {
    const st = await prisma.station.create({ data: { ...s } as any })
    stations.push(st)
  }

  // Create 100 umbrellas distributed
  const umbrellas = []
  let uCount = 0
  for (const st of stations) {
    const toCreate = Math.min(15, Math.max(5, Math.floor(Math.random() * 12)))
    for (let i = 0; i < toCreate; i++) {
      uCount++
      umbrellas.push(
        prisma.umbrella.create({ data: { id: `UMB-${uCount.toString().padStart(4, '0')}`, currentStationId: st.id, status: 'AVAILABLE' } })
      )
    }
  }
  await Promise.all(umbrellas)

  // Rewards
  const now = new Date()
  const rewards = [
    { title: 'Pret Coffee - 50% off', description: 'Half price hot drink at Pret', partnerName: 'Pret', pointsCost: 100, validFrom: now, validTo: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 90), terms: 'One per user', stock: 100 },
    { title: 'Boots £5 Voucher', description: '£5 off your Boots purchase', partnerName: 'Boots', pointsCost: 150, validFrom: now, validTo: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 180), terms: 'Use in-store', stock: 50 },
    { title: 'Tube Day Pass', description: '1-day travel card', partnerName: 'TfL (fictional)', pointsCost: 500, validFrom: now, validTo: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 365), terms: 'Subject to availability', stock: 10 },
    { title: 'Waterstones 10% off', description: '10% off books', partnerName: 'Waterstones', pointsCost: 80, validFrom: now, validTo: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 200), terms: 'Exclusions apply', stock: 200 },
    { title: 'Café Voucher', description: 'Free pastry (up to £3)', partnerName: 'Local café', pointsCost: 60, validFrom: now, validTo: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 120), terms: '', stock: 150 },
    { title: 'Cinema Snack Deal', description: 'Popcorn + Drink discount', partnerName: 'Cinema', pointsCost: 120, validFrom: now, validTo: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 180), terms: '', stock: 80 }
  ]

  for (const r of rewards) {
    await prisma.reward.create({ data: r as any })
  }

  console.log('Seed finished.')
}

main()
  .catch((e) => {
    console.error(e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
