"use client"

import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun, Menu } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useState } from "react"

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary">
          Novexa
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="#services" className="text-sm hover:text-primary">Services</Link>
          <Link href="#pricing" className="text-sm hover:text-primary">Pricing</Link>
          <Link href="/blog" className="text-sm hover:text-primary">Blog</Link>
          <Link href="/contact" className="text-sm hover:text-primary">Contact</Link>
          <Button variant="outline" size="sm" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/register">Get Started</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      {isOpen && (
        <div className="md:hidden border-t p-4 space-y-2">
          <Link href="#services" className="block text-sm hover:text-primary">Services</Link>
          <Link href="#pricing" className="block text-sm hover:text-primary">Pricing</Link>
          <Link href="/blog" className="block text-sm hover:text-primary">Blog</Link>
          <Link href="/contact" className="block text-sm hover:text-primary">Contact</Link>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" asChild className="w-full">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild className="w-full">
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
