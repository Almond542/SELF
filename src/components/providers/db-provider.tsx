"use client"

import { useEffect, useState } from "react"
import { getDb } from "@/lib/db"
import { seedDefaultUser, seedDefaultCategories } from "@/lib/db/seed"

export function DbProvider({ children }: { children: React.ReactNode }) {
    const [isInitialized, setIsInitialized] = useState(false)

    useEffect(() => {
        async function init() {
            try {
                await getDb()
                await seedDefaultUser()
                await seedDefaultCategories()
                setIsInitialized(true)
            } catch (error) {
                console.error("Failed to initialize database:", error)
            }
        }
        init()
    }, [])

    if (!isInitialized) {
        return (
            <div className="flex h-screen w-screen items-center justify-center bg-background text-foreground">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                    <p className="text-sm font-medium">Initializing SELF...</p>
                </div>
            </div>
        )
    }

    return <>{children}</>
}
