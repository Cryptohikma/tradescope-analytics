import type { Trade } from "@/lib/types/trade"

const symbols = ["SOL/USDT", "BTC/USDT", "ETH/USDT", "BONK/USDT", "JTO/USDT", "WIF/USDT", "JUP/USDT", "PYTH/USDT"]
const orderTypes: Trade["orderType"][] = ["market", "limit", "stop-loss", "take-profit"]
const sides: Trade["side"][] = ["long", "short"]

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

function generateTrade(index: number): Trade {
  const symbol = symbols[index % symbols.length]
  const side = sides[Math.floor(Math.random() * 2)]
  const orderType = orderTypes[Math.floor(Math.random() * 4)]

  let entryPrice: number
  let priceRange: number

  switch (symbol) {
    case "BTC/USDT":
      entryPrice = randomBetween(38000, 72000)
      priceRange = entryPrice * randomBetween(0.005, 0.04)
      break
    case "ETH/USDT":
      entryPrice = randomBetween(2000, 4200)
      priceRange = entryPrice * randomBetween(0.005, 0.05)
      break
    case "SOL/USDT":
      entryPrice = randomBetween(80, 260)
      priceRange = entryPrice * randomBetween(0.01, 0.08)
      break
    case "BONK/USDT":
      entryPrice = randomBetween(0.000008, 0.00005)
      priceRange = entryPrice * randomBetween(0.02, 0.15)
      break
    case "WIF/USDT":
      entryPrice = randomBetween(0.5, 4.5)
      priceRange = entryPrice * randomBetween(0.02, 0.12)
      break
    default:
      entryPrice = randomBetween(0.5, 10)
      priceRange = entryPrice * randomBetween(0.01, 0.08)
  }

  const isWin = Math.random() > 0.42 // ~58% win rate
  const exitPrice = side === "long"
    ? isWin ? entryPrice + priceRange : entryPrice - priceRange
    : isWin ? entryPrice - priceRange : entryPrice + priceRange

  const size = symbol === "BTC/USDT"
    ? randomBetween(0.01, 0.5)
    : symbol === "ETH/USDT"
      ? randomBetween(0.1, 5)
      : symbol === "BONK/USDT"
        ? randomBetween(1000000, 50000000)
        : randomBetween(1, 500)

  const pnl = side === "long"
    ? (exitPrice - entryPrice) * size
    : (entryPrice - exitPrice) * size

  const fees = Math.abs(pnl) * randomBetween(0.02, 0.06)
  const duration = Math.floor(randomBetween(2, 1440))

  const daysAgo = Math.floor(randomBetween(0, 90))
  const hoursOffset = Math.floor(randomBetween(0, 24))
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hoursOffset, Math.floor(Math.random() * 60), 0, 0)

  const noteOptions = [
    "Strong momentum breakout on high volume.",
    "Entered on retest of support level.",
    "Took profit at resistance. Clean setup.",
    "Stopped out - false breakout pattern.",
    "Followed the trend, good R:R ratio.",
    "Scalp trade during consolidation.",
    "News catalyst drove the move.",
    "Faded the pump, worked perfectly.",
    "Should have held longer, left money on the table.",
    "Emotional entry - need to stick to plan.",
    "",
    "",
    "",
  ]

  return {
    id: `trade-${index.toString().padStart(4, "0")}`,
    symbol,
    side,
    entryPrice,
    exitPrice,
    size,
    pnl,
    fees,
    duration,
    orderType,
    date: date.toISOString(),
    notes: noteOptions[Math.floor(Math.random() * noteOptions.length)] || undefined,
  }
}

// Generate 150 realistic trades
export const mockTrades: Trade[] = Array.from({ length: 150 }, (_, i) => generateTrade(i))
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
