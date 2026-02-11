export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Welcome back to SELF.</p>
      </header>

      <div className="grid gap-4">
        {/* Quick summary cards placeholder */}
        <div className="h-32 rounded-xl bg-card border shadow-sm p-4">
          <p className="text-sm text-muted-foreground">Total Spending</p>
          <p className="text-2xl font-bold">$0.00</p>
        </div>
        <div className="h-32 rounded-xl bg-card border shadow-sm p-4">
          <p className="text-sm text-muted-foreground">This Month's Income</p>
          <p className="text-2xl font-bold">$0.00</p>
        </div>
      </div>
    </div>
  )
}
