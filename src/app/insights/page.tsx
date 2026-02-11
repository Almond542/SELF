export default function InsightsPage() {
    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Insights</h1>
                <p className="text-muted-foreground text-sm">Spending trends and analytics.</p>
            </header>

            <div className="grid gap-4">
                <div className="h-48 rounded-xl border bg-card p-4 flex items-center justify-center text-muted-foreground">
                    Charts will appear here.
                </div>
            </div>
        </div>
    )
}
