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
} from "recharts"
import type { FeeBreakdown } from "@/lib/types/trade"

interface FeePerTradeChartProps {
  data: FeeBreakdown[]
}

export function FeePerTradeChart({ data }: FeePerTradeChartProps) {
  if (data.length === 0) return null

  const chartData = data.map((d) => ({
    symbol: d.symbol,
    avgFee:
      d.tradeCount > 0
        ? Math.round((d.totalFees / d.tradeCount) * 100) / 100
        : 0,
  }))

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-foreground">
          Average Fee Per Trade
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 14%, 14%)" />
              <XAxis
                dataKey="symbol"
                tick={{ fill: "hsl(220, 14%, 50%)", fontSize: 10 }}
                axisLine={{ stroke: "hsl(225, 14%, 15%)" }}
                tickLine={false}
                angle={-20}
                textAnchor="end"
                height={45}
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
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Avg Fee"]}
              />
              <Bar
                dataKey="avgFee"
                fill="hsl(262, 60%, 58%)"
                fillOpacity={0.8}
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
