"use client"

import { useState, useMemo } from "react"
import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  ChevronRight,
  MessageSquare,
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import type { Trade } from "@/lib/types/trade"
import { formatDuration, formatPrice } from "@/lib/services/analytics"
import { format } from "date-fns"

type SortKey = keyof Trade
type SortDir = "asc" | "desc"

interface TradeTableProps {
  trades: Trade[]
}

export function TradeTable({ trades }: TradeTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("date")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    for (const t of trades) {
      if (t.notes) initial[t.id] = t.notes
    }
    return initial
  })

  const sorted = useMemo(() => {
    return [...trades].sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDir === "asc" ? aVal - bVal : bVal - aVal
      }
      return 0
    })
  }, [trades, sortKey, sortDir])

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("desc")
    }
  }

  function SortIcon({ column }: { column: SortKey }) {
    if (sortKey !== column) return <ChevronsUpDown className="h-3 w-3 text-muted-foreground" />
    return sortDir === "asc" ? (
      <ChevronUp className="h-3 w-3 text-primary" />
    ) : (
      <ChevronDown className="h-3 w-3 text-primary" />
    )
  }

  const columns: { key: SortKey; label: string; className?: string }[] = [
    { key: "symbol", label: "Symbol" },
    { key: "side", label: "Side" },
    { key: "entryPrice", label: "Entry Price", className: "text-right" },
    { key: "exitPrice", label: "Exit Price", className: "text-right" },
    { key: "size", label: "Size", className: "text-right" },
    { key: "pnl", label: "PnL", className: "text-right" },
    { key: "fees", label: "Fees", className: "text-right" },
    { key: "duration", label: "Duration", className: "text-right" },
    { key: "orderType", label: "Order Type" },
    { key: "date", label: "Date" },
  ]

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="w-8" />
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className={cn(
                  "cursor-pointer select-none whitespace-nowrap text-xs font-medium text-muted-foreground hover:text-foreground",
                  col.className
                )}
                onClick={() => handleSort(col.key)}
              >
                <div className={cn("flex items-center gap-1", col.className === "text-right" && "justify-end")}>
                  {col.label}
                  <SortIcon column={col.key} />
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((trade) => {
            const isExpanded = expandedId === trade.id
            const hasNote = Boolean(notes[trade.id])
            return (
              <TradeTableRow
                key={trade.id}
                trade={trade}
                isExpanded={isExpanded}
                hasNote={hasNote}
                note={notes[trade.id] || ""}
                onToggle={() => setExpandedId(isExpanded ? null : trade.id)}
                onNoteChange={(value) =>
                  setNotes((prev) => ({ ...prev, [trade.id]: value }))
                }
              />
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

function TradeTableRow({
  trade,
  isExpanded,
  hasNote,
  note,
  onToggle,
  onNoteChange,
}: {
  trade: Trade
  isExpanded: boolean
  hasNote: boolean
  note: string
  onToggle: () => void
  onNoteChange: (v: string) => void
}) {
  return (
    <>
      <TableRow
        className={cn(
          "cursor-pointer border-border text-xs transition-colors hover:bg-accent/50",
          isExpanded && "bg-accent/30"
        )}
        onClick={onToggle}
      >
        <TableCell className="w-8 px-2">
          <div className="flex items-center gap-1">
            <ChevronRight
              className={cn(
                "h-3.5 w-3.5 text-muted-foreground transition-transform",
                isExpanded && "rotate-90"
              )}
            />
            {hasNote && <MessageSquare className="h-3 w-3 text-primary" />}
          </div>
        </TableCell>
        <TableCell className="whitespace-nowrap font-medium text-foreground font-mono text-xs">
          {trade.symbol}
        </TableCell>
        <TableCell>
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] font-medium uppercase",
              trade.side === "long"
                ? "border-profit/30 bg-profit/10 text-profit"
                : "border-loss/30 bg-loss/10 text-loss"
            )}
          >
            {trade.side}
          </Badge>
        </TableCell>
        <TableCell className="text-right font-mono text-xs text-muted-foreground">
          ${formatPrice(trade.entryPrice)}
        </TableCell>
        <TableCell className="text-right font-mono text-xs text-muted-foreground">
          ${formatPrice(trade.exitPrice)}
        </TableCell>
        <TableCell className="text-right font-mono text-xs text-muted-foreground">
          {trade.size < 1 ? trade.size.toFixed(4) : trade.size.toFixed(2)}
        </TableCell>
        <TableCell
          className={cn(
            "text-right font-mono text-xs font-medium",
            trade.pnl >= 0 ? "text-profit" : "text-loss"
          )}
        >
          {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
        </TableCell>
        <TableCell className="text-right font-mono text-xs text-muted-foreground">
          ${trade.fees.toFixed(2)}
        </TableCell>
        <TableCell className="text-right font-mono text-xs text-muted-foreground">
          {formatDuration(trade.duration)}
        </TableCell>
        <TableCell>
          <Badge
            variant="outline"
            className="border-border bg-secondary text-[10px] font-normal text-secondary-foreground capitalize"
          >
            {trade.orderType}
          </Badge>
        </TableCell>
        <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
          {format(new Date(trade.date), "MMM dd, yyyy HH:mm")}
        </TableCell>
      </TableRow>

      {isExpanded && (
        <TableRow className="border-border bg-accent/20 hover:bg-accent/20">
          <TableCell colSpan={11} className="p-4">
            <div className="flex flex-col gap-2">
              <label
                className="text-xs font-medium text-muted-foreground"
                htmlFor={`note-${trade.id}`}
              >
                Trade Notes & Annotations
              </label>
              <Textarea
                id={`note-${trade.id}`}
                placeholder="Add your trade notes here... What was the setup? What could be improved?"
                value={note}
                onChange={(e) => onNoteChange(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="min-h-20 resize-none border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
              />
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  )
}
