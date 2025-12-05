import { NextAuthOptions } from 'next-auth'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { prisma } from './prisma'
import CredentialsProvider from 'next-auth/providers/credentials'

export function getAuthOptions(): NextAuthOptions {
  return {
    adapter: PrismaAdapter(prisma),
    providers: [
      CredentialsProvider({
        name: 'Guest',
        credentials: {
          name: { label: 'Guest Name', type: 'text' },
        },
        async authorize(credentials) {
          if (!credentials?.name) return null

          // Create or find guest user
          const user = await prisma.user.upsert({
            where: { email: `guest-${credentials.name}@foxmessenger.local` },
            update: {},
            create: {
              email: `guest-${credentials.name}@foxmessenger.local`,
              name: credentials.name,
              isGuest: true,
            },
          })

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            isGuest: user.isGuest,
          }
        },
      }),
      // Add other providers like Google, GitHub here
    ],
    session: {
      strategy: 'jwt',
    },
    callbacks: {
      async jwt({ token, user }) {
        if (user) {
          token.isGuest = user.isGuest
        }
        return token
      },
      async session({ session, token }) {
        if (token) {
          session.user.id = token.sub!
          session.user.isGuest = token.isGuest as boolean
        }
        return session
      },
    },
    pages: {
      signIn: '/auth',
    },
  }
}