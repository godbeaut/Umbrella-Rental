import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '../../../../lib/prisma'

const handler = NextAuth({
  session: { strategy: 'jwt' },
  providers: [
    CredentialsProvider({
      name: 'Demo Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const email = credentials?.email
        const password = credentials?.password
        if (email === 'demo@demo' && password === 'demo') {
          // Ensure demo user exists
          let user = await prisma.user.findUnique({ where: { email } })
          if (!user) user = await prisma.user.create({ data: { email, name: 'Demo User', authProvider: 'demo' } })
          // The object returned will be saved in the JWT and session
          return { id: user.id, name: user.name, email: user.email }
        }
        return null
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async session({ session, token }) {
      // Attach user id
      return { ...session, user: { ...session.user, id: token.sub } }
    }
  }
})

export { handler as GET, handler as POST }
