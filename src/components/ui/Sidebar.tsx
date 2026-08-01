"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  ShoppingBag,
  CreditCard,
  Wallet,
  User,
  Bell,
  HelpCircle,
  Gift,
  Users,
  Star,
  Bookmark,
  PlusCircle,
} from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/order/new", label: "New Order", icon: PlusCircle },
  { href: "/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/support", label: "Support", icon: HelpCircle },
  { href: "/referral", label: "Referral", icon: Gift },
  { href: "/affiliates", label: "Affiliate", icon: Users },
  { href: "/favorites", label: "Favorites", icon: Star },
  { href: "/saved-orders", label: "Saved Orders", icon: Bookmark },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-card border-r h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <Link href="/dashboard" className="text-2xl font-bold text-primary">
          Novexa
        </Link>
      </div>
      <nav className="px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
