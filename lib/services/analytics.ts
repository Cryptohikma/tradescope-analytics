import type {
  Trade,
  PerformanceMetrics,
  EquityPoint,
  DailyPerformance,
  HourlyPerformance,
  WeeklyPerformance,
  FeeBreakdown,
} from "@/lib/types/trade"
import { format, startOfWeek, endOfWeek } from "date-fns"

export function calculatePerformanceMetrics(trades: Trade[]): PerformanceMetrics {
  if (trades.length === 0) {
    return {
      totalPnl: 0,
      winRate: 0,
      averageWin: 0,
      averageLoss: 0,
      largestGain: 0,
      largestLoss: 0,
      longShortRatio: 0,
      totalTrades: 0,
      averageDuration: 0,
    }
  }

  const wins = trades.filter((t) => t.pnl > 0)
  const losses = trades.filter((t) => t.pnl <= 0)
  const longs = trades.filter((t) => t.side === "long")

  return {
    totalPnl: trades.reduce((sum, t) => sum + t.pnl, 0),
    winRate: (wins.length / trades.length) * 100,
    averageWin: wins.length > 0 ? wins.reduce((sum, t) => sum + t.pnl, 0) / wins.length : 0,
    averageLoss: losses.length > 0 ? losses.reduce((sum, t) => sum + t.pnl, 0) / losses.length : 0,
    largestGain: trades.length > 0 ? Math.max(...trades.map((t) => t.pnl)) : 0,
    largestLoss: trades.length > 0 ? Math.min(...trades.map((t) => t.pnl)) : 0,
    longShortRatio: longs.length / Math.max(trades.length - longs.length, 1),
    totalTrades: trades.length,
    averageDuration: trades.reduce((sum, t) => sum + t.duration, 0) / trades.length,
  }
}

export function calculateEquityCurve(trades: Trade[]): EquityPoint[] {
  const sorted = [...trades].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  let cumulative = 10000 // Starting equity
  let peak = cumulative
  const points: EquityPoint[] = []

  for (const trade of sorted) {
    cumulative += trade.pnl - trade.fees
    peak = Math.max(peak, cumulative)
    const drawdown = ((peak - cumulative) / peak) * 100

    points.push({
      date: format(new Date(trade.date), "MMM dd"),
      equity: Math.round(cumulative * 100) / 100,
      drawdown: Math.round(drawdown * 100) / 100,
    })
  }

  return points
}

export function calculateDailyPerformance(trades: Trade[]): DailyPerformance[] {
  const dailyMap = new Map<string, { pnl: number; trades: number }>()

  for (const trade of trades) {
    const day = format(new Date(trade.date), "MMM dd")
    const existing = dailyMap.get(day) || { pnl: 0, trades: 0 }
    existing.pnl += trade.pnl
    existing.trades += 1
    dailyMap.set(day, existing)
  }

  return Array.from(dailyMap.entries())
    .map(([date, data]) => ({ date, ...data }))
    .sort((a, b) => {
      const tradeA = trades.find((t) => format(new Date(t.date), "MMM dd") === a.date)
      const tradeB = trades.find((t) => format(new Date(t.date), "MMM dd") === b.date)
      return (tradeA ? new Date(tradeA.date).getTime() : 0) - (tradeB ? new Date(tradeB.date).getTime() : 0)
    })
}

export function calculateHourlyPerformance(trades: Trade[]): HourlyPerformance[] {
  const hourlyMap = new Map<number, { pnl: number; trades: number }>()

  for (let h = 0; h < 24; h++) {
    hourlyMap.set(h, { pnl: 0, trades: 0 })
  }

  for (const trade of trades) {
    const hour = new Date(trade.date).getHours()
    const existing = hourlyMap.get(hour)!
    existing.pnl += trade.pnl
    existing.trades += 1
  }

  return Array.from(hourlyMap.entries()).map(([hour, data]) => ({ hour, ...data }))
}

export function calculateWeeklyPerformance(trades: Trade[]): WeeklyPerformance[] {
  const weeklyMap = new Map<string, { pnl: number; trades: number; wins: number }>()

  for (const trade of trades) {
    const tradeDate = new Date(trade.date)
    const weekStart = startOfWeek(tradeDate, { weekStartsOn: 1 })
    const weekEnd = endOfWeek(tradeDate, { weekStartsOn: 1 })
    const weekLabel = `${format(weekStart, "MMM dd")} - ${format(weekEnd, "MMM dd")}`

    const existing = weeklyMap.get(weekLabel) || { pnl: 0, trades: 0, wins: 0 }
    existing.pnl += trade.pnl
    existing.trades += 1
    if (trade.pnl > 0) existing.wins += 1
    weeklyMap.set(weekLabel, existing)
  }

  return Array.from(weeklyMap.entries()).map(([week, data]) => ({
    week,
    pnl: data.pnl,
    trades: data.trades,
    winRate: data.trades > 0 ? (data.wins / data.trades) * 100 : 0,
  }))
}

export function calculateFeeBreakdown(trades: Trade[]): FeeBreakdown[] {
  const feeMap = new Map<string, { totalFees: number; tradeCount: number }>()

  for (const trade of trades) {
    const existing = feeMap.get(trade.symbol) || { totalFees: 0, tradeCount: 0 }
    existing.totalFees += trade.fees
    existing.tradeCount += 1
    feeMap.set(trade.symbol, existing)
  }

  return Array.from(feeMap.entries())
    .map(([symbol, data]) => ({ symbol, ...data }))
    .sort((a, b) => b.totalFees - a.totalFees)
}

export function calculateTotalFees(trades: Trade[]): number {
  return trades.reduce((sum, t) => sum + t.fees, 0)
}

export function calculateFeeEfficiency(trades: Trade[]): number {
  const totalFees = calculateTotalFees(trades)
  const totalPnl = trades.reduce((sum, t) => sum + t.pnl, 0)
  if (totalPnl <= 0) return 0
  return (totalFees / totalPnl) * 100
}

export function calculateFeesOverTime(trades: Trade[]): { date: string; fees: number }[] {
  const sorted = [...trades].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const dailyMap = new Map<string, number>()

  for (const trade of sorted) {
    const day = format(new Date(trade.date), "MMM dd")
    dailyMap.set(day, (dailyMap.get(day) || 0) + trade.fees)
  }

  return Array.from(dailyMap.entries()).map(([date, fees]) => ({ date, fees: Math.round(fees * 100) / 100 }))
}

export function calculateDrawdownSeries(trades: Trade[]): { date: string; drawdown: number }[] {
  return calculateEquityCurve(trades).map((p) => ({ date: p.date, drawdown: -p.drawdown }))
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)}m`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ${Math.round(minutes % 60)}m`
  return `${Math.floor(minutes / 1440)}d ${Math.floor((minutes % 1440) / 60)}h`
}

export function formatCurrency(value: number): string {
  const abs = Math.abs(value)
  if (abs >= 1000000) return `${(value / 1000000).toFixed(2)}M`
  if (abs >= 1000) return `${(value / 1000).toFixed(2)}K`
  return value.toFixed(2)
}

export function formatPrice(value: number): string {
  if (value < 0.001) return value.toFixed(8)
  if (value < 1) return value.toFixed(4)
  if (value < 100) return value.toFixed(2)
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
