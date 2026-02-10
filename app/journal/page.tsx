"use client"

import { useState, useMemo } from "react"
import { WalletGate } from "@/components/wallet-gate"
import { EmptyTradeState } from "@/components/empty-trade-state"
import { TradeTable } from "@/components/journal/trade-table"
import { JournalFilters } from "@/components/journal/journal-filters"
import { useTradeData } from "@/hooks/use-trade-data"

function JournalContent() {
  const { trades, symbols, loading, hasTrades } = useTradeData()
  const [selectedSymbol, setSelectedSymbol] = useState("all")
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined)
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined)

  const filteredTrades = useMemo(() => {
    let filtered = trades

    if (selectedSymbol !== "all") {
      filtered = filtered.filter((t) => t.symbol === selectedSymbol)
    }
    if (dateFrom) {
      filtered = filtered.filter((t) => new Date(t.date) >= dateFrom)
    }
    if (dateTo) {
      const end = new Date(dateTo)
      end.setHours(23, 59, 59, 999)
      filtered = filtered.filter((t) => new Date(t.date) <= end)
    }

    return filtered
  }, [trades, selectedSymbol, dateFrom, dateTo])

  function clearFilters() {
    setSelectedSymbol("all")
    setDateFrom(undefined)
    setDateTo(undefined)
  }

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading trades...</p>
        </div>
      </div>
    )
  }

  if (!hasTrades) {
    return <EmptyTradeState />
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold text-foreground">
          Trading Journal
        </h1>
        <p className="text-sm text-muted-foreground">
          Review, sort, and annotate your trade history
        </p>
      </div>

      <JournalFilters
        symbols={symbols}
        selectedSymbol={selectedSymbol}
        onSymbolChange={setSelectedSymbol}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onClearFilters={clearFilters}
        totalResults={filteredTrades.length}
      />

      <TradeTable trades={filteredTrades} />
    </div>
  )
}

export default function JournalPage() {
  return (
    <WalletGate>
      <JournalContent />
    </WalletGate>
  )
}
