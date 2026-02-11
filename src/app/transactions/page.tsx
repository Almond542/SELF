"use client"

import { useState } from "react"
import { TransactionList } from "@/components/transactions/transaction-list"
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function TransactionsPage() {
    const [refreshTrigger, setRefreshTrigger] = useState(0)

    const handleUpdate = () => {
        setRefreshTrigger((prev) => prev + 1)
    }

    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
                <p className="text-muted-foreground text-sm">Your recent spending history.</p>
            </header>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    className="pl-9 bg-card border shadow-sm h-11"
                    placeholder="Search merchants or notes..."
                    disabled
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-muted px-1.5 py-0.5 rounded border font-mono">
                    COMING SOON
                </div>
            </div>

            <TransactionList refreshTrigger={refreshTrigger} onUpdate={handleUpdate} />

            <AddTransactionDialog onTransactionAdded={handleUpdate} />
        </div>
    )
}
