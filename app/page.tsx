"use client"

import { Header } from "@/components/dashboard/header"
import { Sidebar } from "@/components/dashboard/sidebar"
import { PaymentGoalVisaCard } from "@/components/dashboard/payment-goal-visa-card"
import { WeeklyRevenueCard } from "@/components/dashboard/weekly-revenue-card"
import { EngagementRateChart } from "@/components/dashboard/engagement-rate-chart"
import { BalanceCard } from "@/components/dashboard/balance-card"
import { CreditCard } from "@/components/dashboard/credit-card"
import { PaymentHistory } from "@/components/dashboard/payment-history"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 pl-28">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-normal text-foreground">
              Welcome Back, <span className="text-muted-foreground">Sujon</span>
            </h1>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 text-sm border border-border rounded-lg bg-card hover:bg-muted transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                29 Jun, 2025 - 29 August, 2025
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add New Wallet
              </button>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-12 gap-6 items-start">
            {/* Left + Center columns stacked together */}
            <div className="col-span-9 flex flex-col gap-6">
              {/* Top row: VISA Card + Engagement Rate */}
              <div className="grid grid-cols-7 gap-6 items-stretch">
                <div className="col-span-3 flex flex-col gap-4">
                  <PaymentGoalVisaCard />
                  <WeeklyRevenueCard />
                </div>
                <div className="col-span-4 flex h-full">
                  <EngagementRateChart />
                </div>
              </div>

              {/* Payment History full width below */}
              <PaymentHistory />
            </div>

            {/* Right Column */}
            <div className="col-span-3 flex flex-col gap-6">
              <BalanceCard />
              <CreditCard />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
