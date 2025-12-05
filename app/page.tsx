import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { getAuthOptions } from '@/lib/auth'

export default async function HomePage() {
  const session = await getServerSession(getAuthOptions())

  if (!session) {
    redirect('/auth')
  }

  redirect('/chat')
}