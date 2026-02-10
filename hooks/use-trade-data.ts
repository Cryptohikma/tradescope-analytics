"use client"

import { useState, useEffect, useMemo } from "react"
import { useWallet } from "@/components/wallet-provider"
import { fetchTradesForWallet, fetchSymbolsForWallet } from "@/lib/services/trade-service"
import {
  calculatePerformanceMetrics,
  calculateEquityCurve,
  calculateDailyPerformance,
  calculateHourlyPerformance,
  calculateWeeklyPerformance,
  calculateDrawdownSeries,
  calculateFeeBreakdown,
  calculateTotalFees,
  calculateFeeEfficiency,
  calculateFeesOverTime,
} from "@/lib/services/analytics"
import type {
  Trade,
  PerformanceMetrics,
  EquityPoint,
  DailyPerformance,
  HourlyPerformance,
  WeeklyPerformance,
  FeeBreakdown,
} from "@/lib/types/trade"

export interface TradeDataState {
  // Raw
  trades: Trade[]
  symbols: string[]

  // Computed analytics (null when no wallet or no data)
  metrics: PerformanceMetrics | null
  equityCurve: EquityPoint[]
  dailyPnl: DailyPerformance[]
  hourlyPnl: HourlyPerformance[]
  weeklyPnl: WeeklyPerformance[]
  drawdown: { date: string; drawdown: number }[]
  feeBreakdown: FeeBreakdown[]
  totalFees: number
  feeEfficiency: number
  feesOverTime: { date: string; fees: number }[]

  // State
  loading: boolean
  isConnected: boolean
  hasTrades: boolean
}

export function useTradeData(): TradeDataState {
  const { wallet } = useWallet()
  const [trades, setTrades] = useState<Trade[]>([])
  const [symbols, setSymbols] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!wallet.connected || !wallet.address) {
      setTrades([])
      setSymbols([])
      setLoading(false)
      return
    }

    let cancelled = false

    async function loadData() {
      setLoading(true)
      try {
        const [fetchedTrades, fetchedSymbols] = await Promise.all([
          fetchTradesForWallet(wallet.address!),
          fetchSymbolsForWallet(wallet.address!),
        ])
        if (!cancelled) {
          setTrades(fetchedTrades)
          setSymbols(fetchedSymbols)
        }
      } catch {
        if (!cancelled) {
          setTrades([])
          setSymbols([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [wallet.connected, wallet.address])

  const analytics = useMemo(() => {
    if (trades.length === 0) {
      return {
        metrics: null,
        equityCurve: [],
        dailyPnl: [],
        hourlyPnl: [],
        weeklyPnl: [],
        drawdown: [],
        feeBreakdown: [],
        totalFees: 0,
        feeEfficiency: 0,
        feesOverTime: [],
      }
    }

    return {
      metrics: calculatePerformanceMetrics(trades),
      equityCurve: calculateEquityCurve(trades),
      dailyPnl: calculateDailyPerformance(trades),
      hourlyPnl: calculateHourlyPerformance(trades),
      weeklyPnl: calculateWeeklyPerformance(trades),
      drawdown: calculateDrawdownSeries(trades),
      feeBreakdown: calculateFeeBreakdown(trades),
      totalFees: calculateTotalFees(trades),
      feeEfficiency: calculateFeeEfficiency(trades),
      feesOverTime: calculateFeesOverTime(trades),
    }
  }, [trades])

  return {
    trades,
    symbols,
    ...analytics,
    loading,
    isConnected: wallet.connected,
    hasTrades: trades.length > 0,
  }
}
