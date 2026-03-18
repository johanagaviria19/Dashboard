"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const users = [
  { name: "Alex", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
  { name: "Sarah", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" },
  { name: "Mike", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" },
  { name: "John", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" },
]

export function CreditCard() {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-sm flex flex-col gap-4">

      {/* Header row */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm leading-tight">Amount of credit</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Total refund amount with fee</p>
          </div>
        </div>
      </div>

      {/* Amount */}
      <div className="flex items-center gap-2.5">
        <span className="text-[2rem] font-bold text-foreground tracking-tight leading-none">$8,945.89</span>
        <span className="text-xs text-primary font-semibold bg-accent px-2.5 py-1 rounded-full whitespace-nowrap">+12.8%</span>
      </div>

      {/* Mandatory Payments - nested rounded box */}
      <div className="bg-muted/50 rounded-2xl p-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="font-semibold text-foreground text-sm leading-tight">Mandatory Payments</h4>
            <p className="text-xs text-muted-foreground mt-0.5">Recent payments</p>
          </div>
          <button className="w-7 h-7 rounded-lg border border-border bg-card flex items-center justify-center hover:bg-muted transition-colors shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </button>
        </div>

        {/* Overlapping avatars */}
        <div className="flex items-center -space-x-3">
          {users.map((user, index) => (
            <Avatar key={index} className="w-11 h-11 border-[3px] border-card" style={{ zIndex: users.length - index }}>
              <AvatarImage src={user.image} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
          ))}
          <div
            className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold border-[3px] border-card"
            style={{ zIndex: users.length + 1 }}
          >
            +2
          </div>
        </div>
      </div>

    </div>
  )
}
