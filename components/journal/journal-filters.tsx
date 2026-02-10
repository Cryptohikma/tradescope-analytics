"use client"

import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { CalendarIcon, X } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface JournalFiltersProps {
  symbols: string[]
  selectedSymbol: string
  onSymbolChange: (symbol: string) => void
  dateFrom: Date | undefined
  dateTo: Date | undefined
  onDateFromChange: (date: Date | undefined) => void
  onDateToChange: (date: Date | undefined) => void
  onClearFilters: () => void
  totalResults: number
}

export function JournalFilters({
  symbols,
  selectedSymbol,
  onSymbolChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClearFilters,
  totalResults,
}: JournalFiltersProps) {
  const hasFilters = selectedSymbol !== "all" || dateFrom || dateTo

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Symbol Filter */}
      <Select value={selectedSymbol} onValueChange={onSymbolChange}>
        <SelectTrigger className="w-40 border-border bg-secondary text-foreground text-xs">
          <SelectValue placeholder="All Symbols" />
        </SelectTrigger>
        <SelectContent className="border-border bg-popover text-popover-foreground">
          <SelectItem value="all" className="text-xs">All Symbols</SelectItem>
          {symbols.map((s) => (
            <SelectItem key={s} value={s} className="text-xs font-mono">
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Date From */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-36 justify-start border-border bg-secondary text-xs text-muted-foreground hover:bg-accent hover:text-foreground",
              dateFrom && "text-foreground"
            )}
          >
            <CalendarIcon className="mr-1.5 h-3 w-3" />
            {dateFrom ? format(dateFrom, "MMM dd, yyyy") : "From date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto border-border bg-popover p-0" align="start">
          <Calendar
            mode="single"
            selected={dateFrom}
            onSelect={onDateFromChange}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      {/* Date To */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-36 justify-start border-border bg-secondary text-xs text-muted-foreground hover:bg-accent hover:text-foreground",
              dateTo && "text-foreground"
            )}
          >
            <CalendarIcon className="mr-1.5 h-3 w-3" />
            {dateTo ? format(dateTo, "MMM dd, yyyy") : "To date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto border-border bg-popover p-0" align="start">
          <Calendar
            mode="single"
            selected={dateTo}
            onSelect={onDateToChange}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      {/* Clear */}
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <X className="h-3 w-3" />
          Clear
        </Button>
      )}

      <span className="ml-auto text-xs text-muted-foreground">
        {totalResults} trades
      </span>
    </div>
  )
}
