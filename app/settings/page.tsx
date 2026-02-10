"use client"

import {
  Wallet,
  Bell,
  Globe,
  Shield,
  Palette,
  Copy,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { WalletGate } from "@/components/wallet-gate"
import { useWallet, shortenAddress } from "@/components/wallet-provider"

function SettingsContent() {
  const { wallet } = useWallet()

  const settingsGroups = [
    {
      title: "Notifications",
      description: "Configure trade alerts and performance summaries",
      icon: Bell,
      items: [
        { label: "Trade execution alerts", enabled: true },
        { label: "Daily PnL summary", enabled: false },
        { label: "Drawdown warnings", enabled: true },
      ],
    },
    {
      title: "Display",
      description: "Customize dashboard appearance and data format",
      icon: Palette,
      items: [
        { label: "Dark mode", enabled: true },
        { label: "Show fees in PnL", enabled: true },
        { label: "Compact table rows", enabled: false },
      ],
    },
    {
      title: "Network",
      description: "Blockchain connection and RPC configuration",
      icon: Globe,
      items: [
        { label: "Solana Mainnet-Beta", enabled: true },
        { label: "Use custom RPC", enabled: false },
      ],
    },
    {
      title: "Privacy",
      description: "Control data visibility and export options",
      icon: Shield,
      items: [
        { label: "Hide wallet balance", enabled: false },
        { label: "Anonymize addresses", enabled: false },
      ],
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">
          User preferences and wallet settings
        </p>
      </div>

      {/* Connected Wallet Card */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Wallet className="h-4 w-4 text-primary" />
            Connected Wallet
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
                <Wallet className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-mono text-sm font-medium text-foreground">
                  {wallet.address ? shortenAddress(wallet.address) : "--"}
                </p>
                <p className="text-xs text-muted-foreground">Solana Mainnet</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
              >
                <Copy className="h-3.5 w-3.5" />
                <span className="sr-only">Copy address</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="sr-only">View on Solscan</span>
              </Button>
            </div>
          </div>
          {wallet.balance !== null && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Balance</span>
              <span className="font-mono font-medium text-foreground">
                {wallet.balance?.toFixed(2)} SOL
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preference Sections */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {settingsGroups.map((group) => (
          <Card key={group.title} className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-foreground">
                <group.icon className="h-4 w-4 text-muted-foreground" />
                {group.title}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {group.description}
              </p>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-muted-foreground">
                    {item.label}
                  </span>
                  <button
                    type="button"
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      item.enabled ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={item.enabled}
                    aria-label={item.label}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-foreground transition-transform ${
                        item.enabled ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <WalletGate>
      <SettingsContent />
    </WalletGate>
  )
}
