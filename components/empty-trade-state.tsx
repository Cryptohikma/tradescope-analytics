"use client"

import { LineChart, ArrowUpRight } from "lucide-react"

export function EmptyTradeState() {
  return (
    <div className="flex flex-1 items-center justify-center py-16">
      <div className="flex max-w-sm flex-col items-center gap-5 text-center">
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary ring-1 ring-border">
            <LineChart className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
            <ArrowUpRight className="h-3 w-3 text-primary" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3 className="text-base font-semibold text-foreground">
            No trading history found for this wallet yet.
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Start trading on supported Solana DEXs to see your analytics
            appear here automatically.
          </p>
        </div>
      </div>
    </div>
  )
}
