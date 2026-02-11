"use client"

import { useAuth } from "@/lib/auth/auth-context"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function SettingsPage() {
    const { user, logout } = useAuth()

    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground text-sm">Manage your profile and app preferences.</p>
            </header>

            <div className="flex flex-col gap-4">
                <div className="rounded-xl border bg-card p-4 flex items-center justify-between">
                    <div>
                        <p className="font-medium">{user?.username || "Local User"}</p>
                        <p className="text-sm text-muted-foreground">Local Session</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={logout} className="text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </div>
            </div>
        </div>
    )
}
