"use client"

import { WalletGate } from "@/components/wallet-gate"
import { EmptyTradeState } from "@/components/empty-trade-state"
import { PerformanceMetricsPanel } from "@/components/analytics/performance-metrics-panel"
import { HourlyChart } from "@/components/analytics/hourly-chart"
import { WeeklyChart } from "@/components/analytics/weekly-chart"
import { RiskMetricsPanel } from "@/components/analytics/risk-metrics-panel"
import { DailyPnlChart } from "@/components/dashboard/daily-pnl-chart"
import { DrawdownChart } from "@/components/dashboard/drawdown-chart"
import { useTradeData } from "@/hooks/use-trade-data"

function AnalyticsContent() {
  const { metrics, dailyPnl, hourlyPnl, weeklyPnl, drawdown, equityCurve, loading, hasTrades } =
    useTradeData()

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading analytics...</p>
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
        <h1 className="text-lg font-semibold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Advanced performance analysis and risk assessment
        </p>
      </div>

      {/* Performance + Daily PnL */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PerformanceMetricsPanel metrics={metrics} />
        <div className="lg:col-span-2">
          <DailyPnlChart data={dailyPnl} />
        </div>
      </div>

      {/* Time-Based Analysis */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <HourlyChart data={hourlyPnl} />
        <WeeklyChart data={weeklyPnl} />
      </div>

      {/* Risk */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RiskMetricsPanel equityCurve={equityCurve} />
        <div className="lg:col-span-2">
          <DrawdownChart data={drawdown} />
        </div>
      </div>
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <WalletGate>
      <AnalyticsContent />
    </WalletGate>
  )
}
