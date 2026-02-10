"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import type { Trade } from "@/lib/types/trade"

interface LongShortChartProps {
  trades: Trade[]
}

export function LongShortChart({ trades }: LongShortChartProps) {
  if (trades.length === 0) return null

  const longs = trades.filter((t) => t.side === "long")
  const shorts = trades.filter((t) => t.side === "short")
  const longWins = longs.filter((t) => t.pnl > 0).length
  const shortWins = shorts.filter((t) => t.pnl > 0).length

  const data = [
    { name: "Long", value: longs.length, wins: longWins },
    { name: "Short", value: shorts.length, wins: shortWins },
  ]

  const COLORS = ["hsl(224, 76%, 52%)", "hsl(262, 60%, 58%)"]

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-foreground">
          Long vs Short Distribution
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} fillOpacity={0.85} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(225, 18%, 10%)",
                  border: "1px solid hsl(225, 14%, 15%)",
                  borderRadius: "8px",
                  color: "hsl(210, 20%, 95%)",
                  fontSize: 12,
                }}
                formatter={(value: number, name: string) => [
                  `${value} trades`,
                  name,
                ]}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, color: "hsl(220, 14%, 50%)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex justify-center gap-6">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Long Win Rate</p>
            <p className="font-mono text-sm font-medium text-primary">
              {longs.length > 0
                ? ((longWins / longs.length) * 100).toFixed(1)
                : "0"}
              %
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Short Win Rate</p>
            <p className="font-mono text-sm font-medium text-chart-2">
              {shorts.length > 0
                ? ((shortWins / shorts.length) * 100).toFixed(1)
                : "0"}
              %
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
