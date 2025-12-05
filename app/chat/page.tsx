'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { ChatInterface } from '@/components/ChatInterface'

interface User {
  id: string
  name: string
  isGuest?: boolean
}

export default function ChatPage() {
  const { data: session, status } = useSession()
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  useEffect(() => {
    // Fetch users for chat list
    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/users')
        const data = await response.json()
        setUsers(data.filter((user: any) => user.id !== session?.user?.id))
      } catch (error) {
        console.error('Failed to fetch users:', error)
      }
    }

    if (session) {
      fetchUsers()
    }
  }, [session])

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">Loading...</div>
  }

  if (!session) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">Access denied</div>
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="flex h-screen">
        {/* User List Sidebar */}
        <div className="w-1/4 bg-gray-800 border-r border-gray-700">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-orange-500">Users</h2>
            {session.user?.isGuest && (
              <span className="text-xs bg-orange-600 text-white px-2 py-1 rounded ml-2">[Guest]</span>
            )}
          </div>
          <div className="overflow-y-auto h-full">
            {users.map((user: User) => (
              <div
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className={`p-4 cursor-pointer hover:bg-gray-700 ${
                  selectedUser?.id === user.id ? 'bg-gray-700' : ''
                }`}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    {user.isGuest && (
                      <span className="text-xs bg-gray-600 text-gray-300 px-2 py-1 rounded">[Guest]</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1">
          {selectedUser ? (
            <ChatInterface user={selectedUser} currentUser={session.user} />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              Select a user to start chatting
            </div>
          )}
        </div>
      </div>
    </div>
  )
}