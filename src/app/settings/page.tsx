export default function SettingsPage() {
    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground text-sm">Manage your profile and app preferences.</p>
            </header>

            <div className="flex flex-col gap-4">
                <div className="rounded-xl border bg-card p-4">
                    <p className="font-medium">User Profile</p>
                    <p className="text-sm text-muted-foreground">Local Session</p>
                </div>
            </div>
        </div>
    )
}
