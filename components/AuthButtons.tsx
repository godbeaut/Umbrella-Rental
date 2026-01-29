'use client'

import { signIn, signOut, useSession } from 'next-auth/react'

export default function AuthButtons() {
  const { data: session } = useSession()

  if (session?.user) {
    return (
      <div className="flex gap-2">
        <button className="btn" onClick={() => signOut()}>Sign out</button>
      </div>
    )
  }

  return (
    <div className="flex gap-2">
      <button className="btn" onClick={() => signIn()}>Sign in</button>
      <button
        className="btn-ghost"
        onClick={() => signIn('credentials', { email: 'demo@demo', password: 'demo' })}
      >
        Demo Sign In
      </button>
    </div>
  )
}
