"use client"

const transactions = [
  {
    name: "Dribbble Design",
    change: "+18.67%",
    date: "16 Jun 2025",
    time: "10: 30 PM",
    status: "Successful",
    amount: "89, 345. 23 USD",
    icon: "dribbble",
    color: "#ea4c89",
  },
  {
    name: "Google Pay",
    change: "+9.34%",
    date: "15 Jun 2025",
    time: "11: 45 PM",
    status: "Successful",
    amount: "12, 345. 89 USD",
    icon: "google",
    color: "#4285f4",
  },
  {
    name: "Amazon Shopping",
    change: "+12.23%",
    date: "14 Jun 2025",
    time: "10: 15 PM",
    status: "Successful",
    amount: "32, 123. 67 USD",
    icon: "amazon",
    color: "#ff9900",
  },
]

export function PaymentHistory() {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-sm relative">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Payment History</h3>
          <p className="text-sm text-muted-foreground">Recent payments history</p>
        </div>
        <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-5 gap-4 text-sm text-muted-foreground mb-4 px-2">
        <span>Name</span>
        <span>Date</span>
        <span>Time</span>
        <span>Status</span>
        <span className="text-right">Amount</span>
      </div>

      {/* Transactions */}
      <div className="divide-y divide-border/50">
        {transactions.map((transaction, index) => (
          <div
            key={index}
            className="grid grid-cols-5 gap-4 items-center py-3 px-2 hover:bg-muted/30 transition-colors"
          >
            {/* Name */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${transaction.color}18` }}
              >
                <TransactionIcon icon={transaction.icon} color={transaction.color} />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm leading-tight">{transaction.name}</p>
                <p className="text-xs text-primary">{transaction.change}</p>
              </div>
            </div>

            {/* Date */}
            <span className="text-sm text-foreground">{transaction.date}</span>

            {/* Time */}
            <span className="text-sm text-foreground">{transaction.time}</span>

            {/* Status - pill badge */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-muted/40 text-sm text-foreground">
                <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                {transaction.status}
              </span>
            </div>

            {/* Amount */}
            <span className="text-sm font-medium text-foreground text-right">{transaction.amount}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TransactionIcon({ icon, color }: { icon: string; color: string }) {
  switch (icon) {
    case "dribbble":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill={color}>
          <circle cx="12" cy="12" r="10" />
          <path fill="#fff" d="M19.13 5.09C17.22 7.17 14.11 9 9.93 9.54c-.05-.61-.07-1.23-.07-1.86 0-1.84.22-3.61.62-5.27a10 10 0 0 1 8.65 2.68z"/>
        </svg>
      )
    case "google":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      )
    case "amazon":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path fill={color} d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.118c.138-.045.26-.053.366-.022.106.03.16.114.16.253 0 .195-.12.39-.358.586-.936.77-2.068 1.418-3.394 1.944-1.327.526-2.604.906-3.834 1.14-1.229.235-2.364.353-3.402.353-4.134 0-7.879-.99-11.231-2.972-.226-.134-.34-.296-.34-.486 0-.122.02-.212.053-.274zm5.766-3.55c0-.64.16-1.25.483-1.833.322-.58.756-1.03 1.3-1.35-.025-.254-.038-.46-.038-.622 0-.58.165-1.09.495-1.535.33-.445.79-.715 1.38-.81-.015-.14-.023-.257-.023-.353 0-.626.2-1.13.602-1.513.403-.383.904-.575 1.508-.575.68 0 1.2.252 1.563.756s.53 1.114.503 1.83c.586.198 1.067.602 1.44 1.212.372.61.558 1.29.558 2.043 0 1.04-.356 1.9-1.067 2.59-.712.687-1.567 1.03-2.567 1.03-.746 0-1.378-.127-1.897-.38v.85c0 .524-.047.91-.14 1.162-.094.25-.287.506-.58.768-.293.263-.587.395-.882.395-.52 0-.874-.303-1.062-.91-.19-.608-.285-1.553-.285-2.84V14.47zm7.28 4.3c-.025.076-.025.15 0 .22.028.072.057.115.092.128.033.015.09.01.163-.012.073-.023.143-.03.21-.018.68.12 1.42.18 2.22.18 1.473 0 2.908-.307 4.307-.92.143-.063.275-.096.394-.096.118 0 .196.05.235.15.04.1.008.222-.098.367-.105.144-.27.327-.495.55-.225.222-.543.467-.956.734-.413.267-.883.505-1.412.715-.528.21-1.17.38-1.924.51-.755.13-1.56.195-2.417.195-.41 0-.787-.02-1.134-.06-.347-.04-.65-.08-.91-.12-.26-.04-.473-.077-.64-.113-.166-.035-.327-.075-.48-.117-.155-.043-.258-.07-.313-.08l-.26-.055c-.137-.028-.236-.09-.296-.186-.06-.095-.08-.196-.06-.302.02-.106.09-.182.21-.228.12-.045.28-.067.48-.067.73 0 1.335-.17 1.818-.512.482-.34.74-.82.772-1.44 0-.06.02-.108.058-.144.04-.037.09-.047.153-.033.062.015.11.053.145.117z"/>
        </svg>
      )
    default:
      return null
  }
}
