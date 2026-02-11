"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { User } from "@/lib/db/validation"
import { UserRepository } from "@/lib/db/repos/user"

interface AuthContextType {
    user: User | null
    loading: boolean
    setAuthenticatedUser: (user: User) => void
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const savedUserId = localStorage.getItem("self_user_id")

        async function loadUser() {
            if (savedUserId) {
                try {
                    const foundUser = await UserRepository.findById(savedUserId)
                    if (foundUser) {
                        setUser(foundUser)
                    } else {
                        localStorage.removeItem("self_user_id")
                    }
                } catch (error) {
                    console.error("Failed to load user session:", error)
                }
            }
            setLoading(false)
        }

        loadUser()
    }, [])

    const setAuthenticatedUser = (user: User) => {
        setUser(user)
        localStorage.setItem("self_user_id", user.id!)
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("self_user_id")
    }

    return (
        <AuthContext.Provider value={{ user, loading, setAuthenticatedUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
