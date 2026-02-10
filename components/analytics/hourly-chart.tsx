"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import type { HourlyPerformance } from "@/lib/types/trade"

interface HourlyChartProps {
  data: HourlyPerformance[]
}

export function HourlyChart({ data }: HourlyChartProps) {
  if (data.length === 0) return null

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-foreground">
          Hour of Day Profitability
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 14%, 14%)" />
              <XAxis
                dataKey="hour"
                tick={{ fill: "hsl(220, 14%, 50%)", fontSize: 10 }}
                axisLine={{ stroke: "hsl(225, 14%, 15%)" }}
                tickLine={false}
                tickFormatter={(h) => `${h}:00`}
              />
              <YAxis
                tick={{ fill: "hsl(220, 14%, 50%)", fontSize: 10 }}
                axisLine={{ stroke: "hsl(225, 14%, 15%)" }}
                tickLine={false}
                tickFormatter={(v) => `$${v.toFixed(0)}`}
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
                labelFormatter={(h) => `${h}:00 - ${h}:59`}
                formatter={(value: number) => [`$${value.toFixed(2)}`, "PnL"]}
              />
              <Bar dataKey="pnl" radius={[2, 2, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.pnl >= 0 ? "hsl(155, 70%, 45%)" : "hsl(0, 68%, 55%)"}
                    fillOpacity={0.8}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
