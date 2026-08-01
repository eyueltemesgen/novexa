'use client'

import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/Avatar'
import { Bell, LogOut, Settings } from 'lucide-react'
import Link from 'next/link'

export default function AdminTopNav() {
  const { data: session } = useSession()

  return (
    <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="flex items-center justify-end px-6 h-16 gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </Button>
        <div className="flex items-center gap-3">
          <span className="text-sm">{session?.user?.name}</span>
          <Avatar>
            <AvatarImage src={session?.user?.avatar || ''} />
            <AvatarFallback>{session?.user?.name?.charAt(0) || 'A'}</AvatarFallback>
          </Avatar>
        </div>
        <Button variant="ghost" size="icon" onClick={() => signOut({ callbackUrl: '/login' })}>
          <LogOut size={20} />
        </Button>
      </div>
    </header>
  )
}
