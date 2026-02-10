"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import type { EquityPoint } from "@/lib/types/trade"

interface EquityCurveChartProps {
  data: EquityPoint[]
}

export function EquityCurveChart({ data }: EquityCurveChartProps) {
  if (data.length === 0) return null

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-foreground">
          Cumulative PnL - Equity Curve
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(224, 76%, 52%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(224, 76%, 52%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 14%, 14%)" />
              <XAxis
                dataKey="date"
                tick={{ fill: "hsl(220, 14%, 50%)", fontSize: 11 }}
                axisLine={{ stroke: "hsl(225, 14%, 15%)" }}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: "hsl(220, 14%, 50%)", fontSize: 11 }}
                axisLine={{ stroke: "hsl(225, 14%, 15%)" }}
                tickLine={false}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(225, 18%, 10%)",
                  border: "1px solid hsl(225, 14%, 15%)",
                  borderRadius: "8px",
                  color: "hsl(210, 20%, 95%)",
                  fontSize: 12,
                }}
                labelStyle={{ color: "hsl(220, 14%, 50%)" }}
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Equity"]}
              />
              <Area
                type="monotone"
                dataKey="equity"
                stroke="hsl(224, 76%, 52%)"
                fill="url(#equityGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
