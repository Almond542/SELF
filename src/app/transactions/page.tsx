export default function TransactionsPage() {
    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
                <p className="text-muted-foreground text-sm">Your recent spending history.</p>
            </header>

            <div className="flex flex-col gap-3">
                <div className="rounded-xl border bg-card p-4 text-center text-muted-foreground">
                    No transactions yet.
                </div>
            </div>
        </div>
    )
}
