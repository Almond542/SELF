"use client"

import { useAuth } from "@/lib/auth/auth-context"
import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"

export function AuthGuard({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth()
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        if (!loading && !user && pathname !== "/login") {
            router.replace("/login")
        }
        if (!loading && user && pathname === "/login") {
            router.replace("/")
        }
    }, [user, loading, pathname, router])

    if (loading) {
        return (
            <div className="flex h-screen w-screen items-center justify-center bg-background text-foreground">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                    <p className="text-sm font-medium">Validating session...</p>
                </div>
            </div>
        )
    }

    // If not logged in and not on login page, don't render children to prevent flash
    if (!user && pathname !== "/login") {
        return null
    }

    return <>{children}</>
}
