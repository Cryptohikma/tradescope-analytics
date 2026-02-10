import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { WalletProvider } from "@/components/wallet-provider"
import { DashboardLayout } from "@/components/dashboard-layout"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

export const metadata: Metadata = {
  title: "TradeScope - Crypto Trading Analytics",
  description:
    "Professional crypto trading analytics, journal, and performance tracking for Solana traders.",
}

export const viewport: Viewport = {
  themeColor: "#0c0e15",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <WalletProvider>
          <DashboardLayout>{children}</DashboardLayout>
        </WalletProvider>
      </body>
    </html>
  )
}
