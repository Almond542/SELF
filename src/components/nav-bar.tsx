"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ReceiptText, LineChart, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Transactions", href: "/transactions", icon: ReceiptText },
  { name: "Insights", href: "/insights", icon: LineChart },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function NavBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background px-4 pb-8 pt-2 md:pb-2">
      <div className="mx-auto flex max-w-lg justify-between items-center">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors hover:text-primary",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-6 w-6" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
