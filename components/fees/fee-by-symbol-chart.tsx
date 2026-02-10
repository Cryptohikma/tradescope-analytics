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
import type { FeeBreakdown } from "@/lib/types/trade"

interface FeeBySymbolChartProps {
  data: FeeBreakdown[]
}

const COLORS = [
  "hsl(224, 76%, 52%)",
  "hsl(262, 60%, 58%)",
  "hsl(35, 92%, 55%)",
  "hsl(155, 70%, 45%)",
  "hsl(0, 68%, 55%)",
  "hsl(170, 65%, 45%)",
  "hsl(45, 85%, 55%)",
  "hsl(300, 50%, 50%)",
]

export function FeeBySymbolChart({ data }: FeeBySymbolChartProps) {
  if (data.length === 0) return null

  const chartData = data.map((d) => ({
    name: d.symbol,
    value: Math.round(d.totalFees * 100) / 100,
  }))

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-foreground">
          Fees by Symbol
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    fillOpacity={0.85}
                  />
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
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Fees"]}
              />
              <Legend
                wrapperStyle={{ fontSize: 11, color: "hsl(220, 14%, 50%)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
