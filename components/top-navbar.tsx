"use client"

import { Wallet, LogOut, Copy, ExternalLink, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useWallet, shortenAddress } from "@/components/wallet-provider"

export function TopNavbar() {
  const { wallet, connect, disconnect } = useWallet()

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-profit" />
          <span className="text-xs text-muted-foreground">
            Solana Mainnet
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {wallet.connected && wallet.address ? (
          <div className="flex items-center gap-2">
            {wallet.balance !== null && (
              <span className="font-mono text-xs text-muted-foreground">
                {wallet.balance.toFixed(2)} SOL
              </span>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-border bg-secondary text-foreground hover:bg-accent"
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                    <Wallet className="h-3 w-3 text-primary" />
                  </div>
                  <span className="font-mono text-xs">
                    {shortenAddress(wallet.address)}
                  </span>
                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 border-border bg-popover text-popover-foreground"
              >
                <DropdownMenuItem className="gap-2 text-popover-foreground focus:bg-accent focus:text-accent-foreground">
                  <Copy className="h-3.5 w-3.5" />
                  Copy Address
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 text-popover-foreground focus:bg-accent focus:text-accent-foreground">
                  <ExternalLink className="h-3.5 w-3.5" />
                  View on Solscan
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem
                  onClick={disconnect}
                  className="gap-2 text-loss focus:bg-accent focus:text-loss"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Disconnect
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <Button
            onClick={connect}
            size="sm"
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </Button>
        )}
      </div>
    </header>
  )
}
