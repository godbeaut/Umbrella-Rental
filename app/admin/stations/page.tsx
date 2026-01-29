import { prisma } from '../../../../lib/prisma'

export default async function AdminStations() {
  const stations = await prisma.station.findMany({ take: 50 })
  return (
    <div>
      <h2 className="text-xl font-semibold">Admin — Stations</h2>
      <div className="mt-4">
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="text-left"><th className="p-2">Name</th><th>Available</th><th>Capacity</th></tr>
          </thead>
          <tbody>
            {stations.map((s) => (
              <tr key={s.id}><td className="p-2">{s.name}</td><td>{s.availableCount}</td><td>{s.capacity}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
