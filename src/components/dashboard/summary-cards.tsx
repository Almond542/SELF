"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react"

interface SummaryCardsProps {
    summary: {
        totalSpending: number
        totalIncome: number
        netSavings: number
    } | null
}

export function SummaryCards({ summary }: SummaryCardsProps) {
    if (!summary) return null

    return (
        <div className="grid grid-cols-1 gap-4">
            <Card className="bg-primary text-primary-foreground border-none shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-medium opacity-90">Net Savings</CardTitle>
                    <Wallet className="w-4 h-4 opacity-90" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">${summary.netSavings.toFixed(2)}</div>
                    <p className="text-xs opacity-80 mt-1">Total balance for this month</p>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Income</CardTitle>
                        <ArrowDownLeft className="w-4 h-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl font-bold text-green-500">+${summary.totalIncome.toFixed(2)}</div>
                    </CardContent>
                </Card>

                <Card className="bg-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Expenses</CardTitle>
                        <ArrowUpRight className="w-4 h-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl font-bold text-red-500">-${summary.totalSpending.toFixed(2)}</div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
