"use client"

import { useState, useEffect, useCallback } from "react"
import { useAuth } from "@/lib/auth/auth-context"
import { TransactionRepository } from "@/lib/db/repos/transaction"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()
  const [summary, setSummary] = useState<{ totalSpending: number; totalIncome: number; netSavings: number } | null>(null)
  const [categoryData, setCategoryData] = useState<{ name: string; value: number }[] | null>(null)
  const [dailyData, setDailyData] = useState<{ date: string; amount: number }[] | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const loadDashboardData = useCallback(async () => {
    if (!user) return
    const now = new Date()
    const month = now.getMonth() + 1
    const year = now.getFullYear()

    try {
      const [summ, cats, daily] = await Promise.all([
        TransactionRepository.getMonthlySummary(month, year, user.id!),
        TransactionRepository.getCategorySummary(month, year, user.id!),
        TransactionRepository.getDailySpendingSummary(month, year, user.id!)
      ])
      setSummary(summ)
      setCategoryData(cats)
      setDailyData(daily)
    } catch (error) {
      console.error("Dashboard load failed:", error)
    }
  }, [user])

  useEffect(() => {
    loadDashboardData()
  }, [loadDashboardData, refreshTrigger])

  const handleUpdate = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="flex flex-col gap-8 pb-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Welcome back, {user?.username}!</p>
        </div>
      </header>

      <SummaryCards summary={summary} />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">Spending Insights</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/insights" className="text-xs font-medium flex items-center gap-1">
              Details <ArrowRight className="w-3 h-3" />
            </Link>
          </Button>
        </div>
        <DashboardCharts
          categoryData={categoryData || []}
          dailyData={dailyData || []}
        />
      </div>

      <RecentTransactions refreshTrigger={refreshTrigger} />

      <AddTransactionDialog onTransactionAdded={handleUpdate} />
    </div>
  )
}
