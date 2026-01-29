import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Umbrella Rental — MVP',
  description: 'Free umbrella rental powered by ads (MVP)'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-slate-50 text-slate-900">
          <div className="max-w-6xl mx-auto p-4">{children}</div>
        </main>
      </body>
    </html>
  )
}
