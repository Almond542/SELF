"use client"

import { format } from "date-fns"
import { MoreVertical, Pencil, Trash2 } from "lucide-react"
import { Transaction, Category } from "@/lib/db/validation"
import { TransactionRepository } from "@/lib/db/repos/transaction"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"

interface TransactionItemProps {
    transaction: Transaction
    categories: Category[]
    onUpdate: () => void
}

export function TransactionItem({ transaction, categories, onUpdate }: TransactionItemProps) {
    const category = categories.find((c) => c.id === transaction.category_id)
    const isExpense = transaction.type === "expense"

    async function handleDelete() {
        if (confirm("Are you sure you want to delete this transaction?")) {
            try {
                await TransactionRepository.delete(transaction.id!, transaction.user_id)
                toast.success("Transaction deleted")
                onUpdate()
            } catch (error) {
                toast.error("Failed to delete")
            }
        }
    }

    return (
        <div className="flex items-center justify-between p-4 border rounded-xl bg-card shadow-sm mb-2">
            <div className="flex items-center gap-3">
                <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold",
                    isExpense ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
                )}>
                    {category?.name?.[0] || "?"}
                </div>
                <div>
                    <p className="font-medium">{transaction.merchant || "Untitled"}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{category?.name || "Uncategorized"}</span>
                        <span>•</span>
                        <span>{format(new Date(transaction.date), "h:mm a")}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <span className={cn(
                    "font-bold",
                    isExpense ? "text-red-500" : "text-green-500"
                )}>
                    {isExpense ? "-" : "+"}${Number(transaction.amount).toFixed(2)}
                </span>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast.info("Edit feature coming soon!")}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    )
}
