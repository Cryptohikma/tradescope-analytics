"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { EquityPoint } from "@/lib/types/trade"
import { cn } from "@/lib/utils"

interface RiskMetricsPanelProps {
  equityCurve: EquityPoint[]
}

export function RiskMetricsPanel({ equityCurve }: RiskMetricsPanelProps) {
  if (equityCurve.length === 0) return null

  const maxDrawdown = Math.max(...equityCurve.map((p) => p.drawdown), 0)

  // Calculate equity volatility (standard deviation of returns)
  const returns: number[] = []
  for (let i = 1; i < equityCurve.length; i++) {
    if (equityCurve[i - 1].equity !== 0) {
      const ret =
        (equityCurve[i].equity - equityCurve[i - 1].equity) /
        equityCurve[i - 1].equity
      returns.push(ret)
    }
  }
  const meanReturn =
    returns.length > 0 ? returns.reduce((s, r) => s + r, 0) / returns.length : 0
  const variance =
    returns.length > 0
      ? returns.reduce((s, r) => s + (r - meanReturn) ** 2, 0) / returns.length
      : 0
  const volatility = Math.sqrt(variance) * 100

  // Risk score: 0-100, lower is better
  const riskScore = Math.min(
    100,
    Math.round(maxDrawdown * 3 + volatility * 10)
  )

  const riskLevel =
    riskScore < 30 ? "Low" : riskScore < 60 ? "Moderate" : "High"
  const riskColor =
    riskScore < 30 ? "text-profit" : riskScore < 60 ? "text-chart-3" : "text-loss"
  const progressColor =
    riskScore < 30
      ? "[&>div]:bg-profit"
      : riskScore < 60
        ? "[&>div]:bg-chart-3"
        : "[&>div]:bg-loss"

  const returnRisk =
    volatility > 0 ? (meanReturn / (volatility / 100)).toFixed(2) : "N/A"

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">
          Risk Metrics
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {/* Risk Score Gauge */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Risk Score</span>
            <span className={cn("font-mono text-lg font-bold", riskColor)}>
              {riskScore}
            </span>
          </div>
          <Progress
            value={riskScore}
            className={cn("h-2 bg-secondary", progressColor)}
          />
          <div className="flex justify-between">
            <span className="text-[10px] text-muted-foreground">Low Risk</span>
            <span className={cn("text-xs font-medium", riskColor)}>
              {riskLevel}
            </span>
            <span className="text-[10px] text-muted-foreground">High Risk</span>
          </div>
        </div>

        {/* Max Drawdown */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Max Drawdown</span>
            <span className="font-mono text-sm font-semibold text-loss">
              -{maxDrawdown.toFixed(2)}%
            </span>
          </div>
          <Progress
            value={Math.min(maxDrawdown * 5, 100)}
            className="h-1.5 bg-secondary [&>div]:bg-loss"
          />
        </div>

        {/* Equity Volatility */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Equity Volatility
            </span>
            <span className="font-mono text-sm font-semibold text-chart-3">
              {volatility.toFixed(2)}%
            </span>
          </div>
          <Progress
            value={Math.min(volatility * 15, 100)}
            className="h-1.5 bg-secondary [&>div]:bg-chart-3"
          />
        </div>

        {/* Return / Risk */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Return / Risk</span>
          <span className="font-mono text-sm font-semibold text-chart-2">
            {returnRisk}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
