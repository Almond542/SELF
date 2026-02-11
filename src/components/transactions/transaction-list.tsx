"use client"

import { useState, useEffect, useCallback } from "react"
import { format, isToday, isYesterday } from "date-fns"
import { Transaction, Category } from "@/lib/db/validation"
import { TransactionRepository } from "@/lib/db/repos/transaction"
import { CategoryRepository } from "@/lib/db/repos/category"
import { useAuth } from "@/lib/auth/auth-context"
import { TransactionItem } from "./transaction-item"
import { ScrollArea } from "@/components/ui/scroll-area"

interface TransactionListProps {
    refreshTrigger: number
    onUpdate: () => void
}

export function TransactionList({ refreshTrigger, onUpdate }: TransactionListProps) {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()

    const loadData = useCallback(async () => {
        if (!user) return
        setLoading(true)
        try {
            const [txs, cats] = await Promise.all([
                TransactionRepository.list(user.id!),
                CategoryRepository.list(user.id!)
            ])
            setTransactions(txs)
            setCategories(cats)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }, [user])

    useEffect(() => {
        loadData()
    }, [loadData, refreshTrigger])

    if (loading) {
        return (
            <div className="flex flex-col gap-4 py-8">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 rounded-xl bg-muted animate-pulse" />
                ))}
            </div>
        )
    }

    if (transactions.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <span className="text-2xl">💸</span>
                </div>
                <h3 className="text-lg font-medium">No transactions yet</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    Add your first expense or income to see it here.
                </p>
            </div>
        )
    }

    // Group transactions by date
    const groupedTransactions: Record<string, Transaction[]> = {}
    transactions.forEach((tx) => {
        const dateKey = format(new Date(tx.date), "yyyy-MM-dd")
        if (!groupedTransactions[dateKey]) {
            groupedTransactions[dateKey] = []
        }
        groupedTransactions[dateKey].push(tx)
    })

    const sortedDates = Object.keys(groupedTransactions).sort((a, b) => b.localeCompare(a))

    function getDateLabel(dateStr: string) {
        const date = new Date(dateStr)
        if (isToday(date)) return "Today"
        if (isYesterday(date)) return "Yesterday"
        return format(date, "MMMM d, yyyy")
    }

    return (
        <ScrollArea className="h-[calc(100vh-280px)]">
            <div className="flex flex-col gap-6 pt-2">
                {sortedDates.map((dateStr) => (
                    <div key={dateStr}>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
                            {getDateLabel(dateStr)}
                        </h4>
                        <div className="space-y-2">
                            {groupedTransactions[dateStr].map((tx) => (
                                <TransactionItem
                                    key={tx.id}
                                    transaction={tx}
                                    categories={categories}
                                    onUpdate={onUpdate}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
}
