"use client"

import { WalletGate } from "@/components/wallet-gate"
import { EmptyTradeState } from "@/components/empty-trade-state"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { EquityCurveChart } from "@/components/dashboard/equity-curve-chart"
import { DrawdownChart } from "@/components/dashboard/drawdown-chart"
import { DailyPnlChart } from "@/components/dashboard/daily-pnl-chart"
import { LongShortChart } from "@/components/dashboard/long-short-chart"
import { useTradeData } from "@/hooks/use-trade-data"

function DashboardContent() {
  const { metrics, equityCurve, dailyPnl, drawdown, trades, loading, hasTrades } =
    useTradeData()

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!hasTrades || !metrics) {
    return <EmptyTradeState />
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your trading performance
        </p>
      </div>

      <KpiCards metrics={metrics} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <EquityCurveChart data={equityCurve} />
        <DrawdownChart data={drawdown} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DailyPnlChart data={dailyPnl} />
        </div>
        <LongShortChart trades={trades} />
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <WalletGate>
      <DashboardContent />
    </WalletGate>
  )
}
