"use client"

import { useGameStore } from '@/lib/store'

const bundles = [
  { id: 'b1', amount: 2500, label: 'Starter' },
  { id: 'b2', amount: 10000, label: 'Pro' },
  { id: 'b3', amount: 50000, label: 'Whale' },
]

export function BuyCoinsPanel() {
  const { addCoins } = useGameStore()
  return (
    <div className="panel p-5">
      <h3 className="mb-1 text-lg font-medium">Buy Coins</h3>
      <p className="mb-4 text-sm text-white/60">Fake microtransactions. No real payments.</p>
      <div className="grid grid-cols-3 gap-3">
        {bundles.map(b => (
          <button
            key={b.id}
            onClick={() => addCoins(b.amount)}
            className="accent-outline rounded-xl bg-black/40 p-3 text-center hover:bg-black/50 transition"
          >
            <div className="text-sm text-white/70">{b.label}</div>
            <div className="text-lg font-semibold text-accent-600">+{b.amount.toLocaleString()}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
