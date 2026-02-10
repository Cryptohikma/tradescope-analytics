"use client"

import { DollarSign, TrendingDown, Percent, BarChart3 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { WalletGate } from "@/components/wallet-gate"
import { EmptyTradeState } from "@/components/empty-trade-state"
import { FeesOverTimeChart } from "@/components/fees/fees-over-time-chart"
import { FeeBySymbolChart } from "@/components/fees/fee-by-symbol-chart"
import { FeePerTradeChart } from "@/components/fees/fee-per-trade-chart"
import { useTradeData } from "@/hooks/use-trade-data"
import { cn } from "@/lib/utils"

function FeesContent() {
  const {
    feeBreakdown,
    totalFees,
    feeEfficiency,
    feesOverTime,
    metrics,
    loading,
    hasTrades,
  } = useTradeData()

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading fee data...</p>
        </div>
      </div>
    )
  }

  if (!hasTrades || !metrics) {
    return <EmptyTradeState />
  }

  const avgFeePerTrade =
    metrics.totalTrades > 0 ? totalFees / metrics.totalTrades : 0
  const netPnl = metrics.totalPnl - totalFees

  const kpis = [
    {
      label: "Total Fees Paid",
      value: `$${totalFees.toFixed(2)}`,
      icon: DollarSign,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      label: "Avg Fee / Trade",
      value: `$${avgFeePerTrade.toFixed(2)}`,
      icon: BarChart3,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      label: "Fee Efficiency",
      value: `${feeEfficiency.toFixed(1)}%`,
      description: "fees as % of gross profit",
      icon: Percent,
      color: feeEfficiency < 15 ? "text-profit" : "text-loss",
      bgColor: feeEfficiency < 15 ? "bg-profit/10" : "bg-loss/10",
    },
    {
      label: "Net PnL (after fees)",
      value: `$${netPnl.toFixed(2)}`,
      icon: TrendingDown,
      color: netPnl >= 0 ? "text-profit" : "text-loss",
      bgColor: netPnl >= 0 ? "bg-profit/10" : "bg-loss/10",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold text-foreground">Fees & Costs</h1>
        <p className="text-sm text-muted-foreground">
          Analyze your trading costs and fee efficiency
        </p>
      </div>

      {/* Fee KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="border-border bg-card">
            <CardContent className="flex items-center gap-4 p-4">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg",
                  kpi.bgColor
                )}
              >
                <kpi.icon className={cn("h-5 w-5", kpi.color)} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
                <p
                  className={cn(
                    "font-mono text-xl font-semibold tracking-tight",
                    kpi.color
                  )}
                >
                  {kpi.value}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <FeesOverTimeChart data={feesOverTime} />
        <FeeBySymbolChart data={feeBreakdown} />
      </div>

      {/* Charts Row 2 */}
      <FeePerTradeChart data={feeBreakdown} />
    </div>
  )
}

export default function FeesPage() {
  return (
    <WalletGate>
      <FeesContent />
    </WalletGate>
  )
}
