'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const [guestName, setGuestName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!guestName.trim()) return

    setIsLoading(true)
    try {
      const result = await signIn('credentials', {
        name: guestName,
        redirect: false,
      })
      if (result?.ok) {
        router.push('/chat')
      }
    } catch (error) {
      console.error('Guest login failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-orange-500">
          狐 (Fox) Messenger
        </h1>

        <form onSubmit={handleGuestLogin} className="space-y-4">
          <div>
            <label htmlFor="guestName" className="block text-sm font-medium text-gray-300">
              Guest Name
            </label>
            <input
              id="guestName"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
              placeholder="Enter your guest name"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Enter as Guest'}
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-800 text-gray-400">Or</span>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={() => signIn('google')}
              className="w-full flex justify-center py-2 px-4 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600"
            >
              Sign in with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}