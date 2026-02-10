"use client"

import type { ReactNode } from "react"
import { Wallet, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWallet } from "@/components/wallet-provider"

interface WalletGateProps {
  children: ReactNode
}

export function WalletGate({ children }: WalletGateProps) {
  const { wallet, connect } = useWallet()

  if (!wallet.connected) {
    return (
      <div className="flex flex-1 items-center justify-center py-20">
        <div className="flex max-w-md flex-col items-center gap-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
            <BarChart3 className="h-10 w-10 text-primary" />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-foreground text-balance">
              Connect your Solana wallet to view your trading analytics
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Link your wallet to automatically import your on-chain trading
              history and unlock detailed performance insights.
            </p>
          </div>
          <Button
            onClick={connect}
            size="lg"
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </Button>
          <p className="text-xs text-muted-foreground">
            Supports Phantom, Solflare, Backpack, and other Solana wallets
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
