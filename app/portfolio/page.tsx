"use client"

import {
  Wallet,
  PieChart,
  TrendingUp,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { WalletGate } from "@/components/wallet-gate"
import { useTradeData } from "@/hooks/use-trade-data"
import { EmptyTradeState } from "@/components/empty-trade-state"
import { cn } from "@/lib/utils"

function PortfolioContent() {
  const { metrics, trades, loading, hasTrades } = useTradeData()

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">
            Loading portfolio...
          </p>
        </div>
      </div>
    )
  }

  if (!hasTrades || !metrics) {
    return <EmptyTradeState />
  }

  const uniqueSymbols = [...new Set(trades.map((t) => t.symbol))]
  const symbolBreakdown = uniqueSymbols.map((symbol) => {
    const symbolTrades = trades.filter((t) => t.symbol === symbol)
    const pnl = symbolTrades.reduce((sum, t) => sum + t.pnl, 0)
    const volume = symbolTrades.reduce(
      (sum, t) => sum + t.entryPrice * t.size,
      0
    )
    const wins = symbolTrades.filter((t) => t.pnl > 0).length
    const winRate =
      symbolTrades.length > 0 ? (wins / symbolTrades.length) * 100 : 0
    return { symbol, pnl, volume, tradeCount: symbolTrades.length, winRate }
  })

  symbolBreakdown.sort((a, b) => b.volume - a.volume)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold text-foreground">Portfolio</h1>
        <p className="text-sm text-muted-foreground">
          Asset allocation and position breakdown
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Coins className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Assets Traded</p>
              <p className="font-mono text-xl font-semibold text-foreground">
                {uniqueSymbols.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10">
              <PieChart className="h-5 w-5 text-chart-2" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Volume</p>
              <p className="font-mono text-xl font-semibold text-foreground">
                $
                {symbolBreakdown
                  .reduce((s, b) => s + b.volume, 0)
                  .toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg",
                metrics.totalPnl >= 0 ? "bg-profit/10" : "bg-loss/10"
              )}
            >
              <TrendingUp
                className={cn(
                  "h-5 w-5",
                  metrics.totalPnl >= 0 ? "text-profit" : "text-loss"
                )}
              />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Net PnL</p>
              <p
                className={cn(
                  "font-mono text-xl font-semibold",
                  metrics.totalPnl >= 0 ? "text-profit" : "text-loss"
                )}
              >
                ${metrics.totalPnl.toFixed(2)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Per-Symbol Breakdown Table */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-foreground">
            Per-Asset Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Symbol</th>
                  <th className="px-4 py-2.5 font-medium text-right">
                    Trades
                  </th>
                  <th className="px-4 py-2.5 font-medium text-right">
                    Volume
                  </th>
                  <th className="px-4 py-2.5 font-medium text-right">
                    Win Rate
                  </th>
                  <th className="px-4 py-2.5 font-medium text-right">PnL</th>
                </tr>
              </thead>
              <tbody>
                {symbolBreakdown.map((row) => (
                  <tr
                    key={row.symbol}
                    className="border-b border-border/50 transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3 font-mono font-medium text-foreground">
                      {row.symbol}
                    </td>
                    <td className="px-4 py-3 font-mono text-right text-muted-foreground">
                      {row.tradeCount}
                    </td>
                    <td className="px-4 py-3 font-mono text-right text-muted-foreground">
                      $
                      {row.volume.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </td>
                    <td className="px-4 py-3 font-mono text-right text-muted-foreground">
                      {row.winRate.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 font-mono font-medium",
                          row.pnl >= 0 ? "text-profit" : "text-loss"
                        )}
                      >
                        {row.pnl >= 0 ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        ${Math.abs(row.pnl).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function PortfolioPage() {
  return (
    <WalletGate>
      <PortfolioContent />
    </WalletGate>
  )
}
