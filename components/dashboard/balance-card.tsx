"use client"

import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts"

const chartData = [
  { value: 2400 },
  { value: 1398 },
  { value: 3200 },
  { value: 2780 },
  { value: 1890 },
  { value: 2390 },
  { value: 3490 },
  { value: 2000 },
  { value: 2780 },
  { value: 3890 },
  { value: 2390 },
  { value: 3490 },
]

export function BalanceCard() {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-sm relative">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-foreground">Payment Goal</h3>
          <p className="text-sm text-muted-foreground">Total amount goal</p>
        </div>
        <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </button>
      </div>

      {/* Total Balance */}
      <div className="text-center mb-2">
        <p className="text-sm text-muted-foreground">Total Balance</p>
        <p className="text-3xl font-bold text-foreground">$32,678.90</p>
      </div>

      {/* Chart */}
      <div className="h-20 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <YAxis domain={['dataMin', 'dataMax']} hide />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4">
        <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors">
          Send
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 bg-muted text-foreground py-2.5 rounded-xl font-medium text-sm hover:bg-muted/80 transition-colors">
          Receive
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
