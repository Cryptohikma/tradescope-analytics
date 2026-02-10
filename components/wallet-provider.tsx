"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import type { WalletState } from "@/lib/types/trade"

interface WalletContextType {
  wallet: WalletState
  connect: () => void
  disconnect: () => void
}

const WalletContext = createContext<WalletContextType | null>(null)

export function useWallet() {
  const context = useContext(WalletContext)
  if (!context) throw new Error("useWallet must be used within WalletProvider")
  return context
}

// Placeholder wallet address for UI behavior simulation
const MOCK_FULL_ADDRESS = "7xKXpbGqoRebKMyztJE4eUYGHJ4Rch3N9f4D"

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
    address: null,
    balance: null,
  })

  const connect = useCallback(() => {
    // Placeholder: Replace with @solana/wallet-adapter-react
    // In production, this would trigger a wallet modal (Phantom, Solflare, etc.)
    setWallet({
      connected: true,
      address: MOCK_FULL_ADDRESS,
      balance: 142.58,
    })
  }, [])

  const disconnect = useCallback(() => {
    setWallet({
      connected: false,
      address: null,
      balance: null,
    })
  }, [])

  return (
    <WalletContext.Provider value={{ wallet, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  )
}

export function shortenAddress(address: string): string {
  if (!address || address.length < 8) return address || ""
  return `${address.slice(0, 4)}...${address.slice(-4)}`
}
