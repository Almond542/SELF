"use client"

import { useState, useEffect, useCallback } from "react"
import { useAuth } from "@/lib/auth/auth-context"
import { TransactionRepository } from "@/lib/db/repos/transaction"
import { CategoryRepository } from "@/lib/db/repos/category"
import { Transaction, Category } from "@/lib/db/validation"
import { TransactionItem } from "@/components/transactions/transaction-item"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function RecentTransactions({ refreshTrigger }: { refreshTrigger: number }) {
    const { user } = useAuth()
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)

    const loadData = useCallback(async () => {
        if (!user) return
        setLoading(true)
        try {
            const allTxs = await TransactionRepository.list(user.id!)
            const allCats = await CategoryRepository.list(user.id!)
            setTransactions(allTxs.slice(0, 3))
            setCategories(allCats)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }, [user])

    useEffect(() => {
        loadData()
    }, [loadData, refreshTrigger])

    if (loading) return null
    if (transactions.length === 0) return null

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/transactions" className="text-xs font-medium flex items-center gap-1">
                        View All <ArrowRight className="w-3 h-3" />
                    </Link>
                </Button>
            </div>
            <div className="space-y-0">
                {transactions.map((tx) => (
                    <TransactionItem
                        key={tx.id}
                        transaction={tx}
                        categories={categories}
                        onUpdate={loadData}
                    />
                ))}
            </div>
        </div>
    )
}
