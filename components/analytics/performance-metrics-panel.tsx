"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PerformanceMetrics } from "@/lib/types/trade"
import { formatCurrency } from "@/lib/services/analytics"
import { cn } from "@/lib/utils"

interface PerformanceMetricsPanelProps {
  metrics: PerformanceMetrics
}

export function PerformanceMetricsPanel({ metrics }: PerformanceMetricsPanelProps) {
  const items = [
    {
      label: "Total PnL",
      value: `$${formatCurrency(metrics.totalPnl)}`,
      color: metrics.totalPnl >= 0 ? "text-profit" : "text-loss",
    },
    {
      label: "Win Rate",
      value: `${metrics.winRate.toFixed(1)}%`,
      color: metrics.winRate >= 50 ? "text-profit" : "text-loss",
    },
    {
      label: "Average Win",
      value: `+$${formatCurrency(metrics.averageWin)}`,
      color: "text-profit",
    },
    {
      label: "Average Loss",
      value: `-$${formatCurrency(Math.abs(metrics.averageLoss))}`,
      color: "text-loss",
    },
    {
      label: "Largest Gain",
      value: `+$${formatCurrency(metrics.largestGain)}`,
      color: "text-profit",
    },
    {
      label: "Largest Loss",
      value: `-$${formatCurrency(Math.abs(metrics.largestLoss))}`,
      color: "text-loss",
    },
    {
      label: "Long/Short Ratio",
      value: `${metrics.longShortRatio.toFixed(2)}`,
      color: "text-chart-2",
    },
  ]

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">
          Performance Metrics
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{item.label}</span>
            <span className={cn("font-mono text-sm font-semibold", item.color)}>
              {item.value}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
