"use client"

import { useGameStore } from '@/lib/store'

export function BalanceBadge() {
  const { coins } = useGameStore()
  return (
    <div className="rounded-xl bg-black/40 px-3 py-1.5 text-sm text-white/80">
      Coins: <span className="font-semibold text-white">{coins.toLocaleString()}</span>
    </div>
  )
}
