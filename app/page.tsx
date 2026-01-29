import Link from 'next/link'
import AuthButtons from '../components/AuthButtons'

export default function Home() {
  return (
    <div>
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Umbrella Rental — MVP</h1>
        <AuthButtons />
      </header>

      <section className="mt-8 p-6 bg-white rounded shadow">
        <h2 className="text-xl font-semibold">How it works</h2>
        <ol className="list-decimal list-inside mt-3 text-slate-700">
          <li>Find a station on the map</li>
          <li>Pick up an umbrella (free, ad-supported)</li>
          <li>Return within 24 hours to earn points</li>
        </ol>
        <div className="mt-4 flex gap-4">
          <Link href="/map" className="btn">Open Map</Link>
          <Link href="/login" className="btn-ghost">Sign in</Link>
        </div>
      </section>
    </div>
  )
}
