"use client"

import { TrendingUp, Target, Hash, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { PerformanceMetrics } from "@/lib/types/trade"
import { formatCurrency, formatDuration } from "@/lib/services/analytics"
import { cn } from "@/lib/utils"

interface KpiCardsProps {
  metrics: PerformanceMetrics
}

export function KpiCards({ metrics }: KpiCardsProps) {
  const cards = [
    {
      label: "Total PnL",
      value: `$${formatCurrency(metrics.totalPnl)}`,
      icon: TrendingUp,
      color: metrics.totalPnl >= 0 ? "text-profit" : "text-loss",
      bgColor: metrics.totalPnl >= 0 ? "bg-profit/10" : "bg-loss/10",
    },
    {
      label: "Win Rate",
      value: `${metrics.winRate.toFixed(1)}%`,
      icon: Target,
      color: metrics.winRate >= 50 ? "text-profit" : "text-loss",
      bgColor: metrics.winRate >= 50 ? "bg-profit/10" : "bg-loss/10",
    },
    {
      label: "Total Trades",
      value: metrics.totalTrades.toString(),
      icon: Hash,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      label: "Avg Duration",
      value: formatDuration(metrics.averageDuration),
      icon: Clock,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", card.bgColor)}>
              <card.icon className={cn("h-5 w-5", card.color)} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{card.label}</p>
              <p className={cn("text-xl font-semibold font-mono tracking-tight", card.color)}>
                {card.value}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
