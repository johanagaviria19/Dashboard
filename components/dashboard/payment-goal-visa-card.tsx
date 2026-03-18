"use client"

export function PaymentGoalVisaCard() {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-sm flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-semibold text-foreground text-base">Payment Goal</h3>
          <p className="text-sm text-muted-foreground">Total amount goal</p>
        </div>
        <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </button>
      </div>

      {/* Visa Card */}
      <div className="bg-primary rounded-2xl p-5 text-primary-foreground flex-1">
        {/* Top row: VISA + NFC icon */}
        <div className="flex items-center justify-between mb-8">
          <span className="text-xl font-extrabold italic tracking-tight">VISA</span>
          {/* NFC / Contactless icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12.5a7 7 0 0 1 14 0" strokeLinecap="round"/>
            <path d="M8.5 12.5a3.5 3.5 0 0 1 7 0" strokeLinecap="round"/>
            <circle cx="12" cy="12.5" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </div>

        {/* Credit Card label */}
        <p className="text-xs text-primary-foreground/70 mb-1">Credit Card</p>

        {/* Amount */}
        <p className="text-2xl font-bold mb-6">$ 78,989.09</p>

        {/* Footer: card number + expiry */}
        <div className="flex items-center justify-between text-sm">
          <span className="tracking-widest text-primary-foreground/90">•••• 909090</span>
          <span className="text-primary-foreground/90">EXP 09/26</span>
        </div>
      </div>
    </div>
  )
}
