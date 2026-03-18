export function WeeklyRevenueCard() {
  return (
    <div className="bg-card rounded-2xl px-5 py-4 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground mb-1">Weekly Revenue</p>
        <p className="text-2xl font-bold text-foreground">+3,945 USD</p>
      </div>
      <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
        +12.8%
      </span>
    </div>
  )
}
