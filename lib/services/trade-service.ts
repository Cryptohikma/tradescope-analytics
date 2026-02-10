/**
 * Trade Service - Abstraction layer for trade data fetching.
 *
 * Currently uses mock data. In production, replace the implementation
 * with real Solana on-chain data fetching via Helius, Shyft, or
 * direct RPC calls.
 *
 * Architecture:
 * - All components consume data through hooks/use-trade-data.ts
 * - This service is the ONLY place that touches raw data sources
 * - The interface remains stable regardless of data source
 * - Swap mock imports for real API calls when ready
 */

import type { Trade } from "@/lib/types/trade"
import { mockTrades } from "@/lib/mock-data"

export interface TradeFilters {
  symbol?: string
  dateFrom?: Date
  dateTo?: Date
  side?: "long" | "short"
}

/**
 * Fetch trades for a specific wallet address.
 *
 * In production, replace with:
 * ```
 * const response = await fetch(
 *   `https://api.helius.xyz/v0/addresses/${walletAddress}/transactions?api-key=${API_KEY}`
 * )
 * const transactions = await response.json()
 * return parseSolanaTransactions(transactions)
 * ```
 */
export async function fetchTradesForWallet(_walletAddress: string): Promise<Trade[]> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300))

  // In production: fetch from Helius/Shyft/RPC based on walletAddress
  // For now, return mock data to simulate a real wallet's history
  return mockTrades
}

/**
 * Get unique symbols for a wallet's trade history.
 * In production, derived from on-chain token metadata.
 */
export async function fetchSymbolsForWallet(walletAddress: string): Promise<string[]> {
  const trades = await fetchTradesForWallet(walletAddress)
  return [...new Set(trades.map((t) => t.symbol))].sort()
}

/**
 * Apply client-side filters to a trade array.
 * Keeps filtering logic separate from fetching.
 */
export function filterTrades(trades: Trade[], filters?: TradeFilters): Trade[] {
  if (!filters) return trades

  let filtered = [...trades]

  if (filters.symbol) {
    filtered = filtered.filter((t) => t.symbol === filters.symbol)
  }
  if (filters.dateFrom) {
    filtered = filtered.filter((t) => new Date(t.date) >= filters.dateFrom!)
  }
  if (filters.dateTo) {
    filtered = filtered.filter((t) => new Date(t.date) <= filters.dateTo!)
  }
  if (filters.side) {
    filtered = filtered.filter((t) => t.side === filters.side)
  }

  return filtered
}
