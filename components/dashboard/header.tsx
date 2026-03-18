"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Header() {
  return (
    <header className="px-6 pt-4 pb-2">
      {/* Full pill container */}
      <div className="bg-card rounded-full shadow-sm border border-border/60 px-5 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 min-w-[140px]">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="currentColor" />
            </svg>
          </div>
          <span className="font-bold text-lg text-foreground tracking-tight">Quixotic</span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1 bg-muted/60 rounded-full px-1.5 py-1.5">
          <button className="px-5 py-2 text-sm font-semibold bg-card text-foreground rounded-full shadow-sm border border-border/40">
            Dashboard
          </button>
          <button className="px-5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full">
            Reports
          </button>
          <button className="px-5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full">
            Documents
          </button>
          <button className="px-5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full">
            History
          </button>
          <button className="px-5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full">
            Contacts
          </button>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3 min-w-[140px] justify-end">
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-muted-foreground">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-muted-foreground">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <div className="flex items-center gap-1.5 cursor-pointer">
            <Avatar className="w-8 h-8 border-2 border-border">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback>SU</AvatarFallback>
            </Avatar>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-muted-foreground">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

      </div>
    </header>
  )
}
