export type TradeSide = "long" | "short"
export type OrderType = "market" | "limit" | "stop-loss" | "take-profit"

export interface Trade {
  id: string
  symbol: string
  side: TradeSide
  entryPrice: number
  exitPrice: number
  size: number
  pnl: number
  fees: number
  duration: number // in minutes
  orderType: OrderType
  date: string // ISO date string
  notes?: string
}

export interface PerformanceMetrics {
  totalPnl: number
  winRate: number
  averageWin: number
  averageLoss: number
  largestGain: number
  largestLoss: number
  longShortRatio: number
  totalTrades: number
  averageDuration: number
}

export interface EquityPoint {
  date: string
  equity: number
  drawdown: number
}

export interface DailyPerformance {
  date: string
  pnl: number
  trades: number
}

export interface HourlyPerformance {
  hour: number
  pnl: number
  trades: number
}

export interface WeeklyPerformance {
  week: string
  pnl: number
  trades: number
  winRate: number
}

export interface FeeBreakdown {
  symbol: string
  totalFees: number
  tradeCount: number
}

export interface WalletState {
  connected: boolean
  address: string | null
  balance: number | null
}
