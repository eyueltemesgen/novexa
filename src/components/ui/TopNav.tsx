"use client"

import { useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar"
import { Button } from "@/components/ui/Button"
import { Search, Bell, Moon, Sun, Command } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"

export default function TopNav() {
  const { data: session } = useSession()
  const { theme, setTheme } = useTheme()

  return (
    <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 h-16">
        <div className="flex items-center flex-1">
          <Button
            variant="outline"
            className="flex items-center text-muted-foreground w-64 justify-start gap-2"
          >
            <Search size={16} />
            <span>Search...</span>
            <kbd className="ml-auto text-xs bg-muted p-1 rounded">⌘K</kbd>
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>
          {session?.user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm">{session.user.name}</span>
              <Avatar>
                <AvatarImage src={session.user.avatar || ""} />
                <AvatarFallback>{session.user.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
            </div>
          ) : (
            <Button variant="default" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
