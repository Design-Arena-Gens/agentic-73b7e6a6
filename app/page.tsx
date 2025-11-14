"use client"

import { useMemo, useState } from 'react'
import { cases, type Case, rollItem } from '@/lib/cases'
import { BalanceBadge } from '@/components/BalanceBadge'
import { CaseCard } from '@/components/CaseCard'
import { CaseCarousel } from '@/components/CaseCarousel'
import { BuyCoinsPanel } from '@/components/BuyCoinsPanel'
import { useGameStore } from '@/lib/store'

export default function Home() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0].id)
  const selectedCase = useMemo<Case>(() => cases.find(c => c.id === selectedCaseId)!, [selectedCaseId])
  const { coins, openCase } = useGameStore()

  const handleOpen = () => {
    openCase(selectedCase)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Case Opening</h1>
          <BalanceBadge />
        </div>

        <div className="panel p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium">{selectedCase.name}</h2>
              <p className="text-sm text-white/60">Price: {selectedCase.price.toLocaleString()} coins</p>
            </div>
            <button
              onClick={handleOpen}
              disabled={coins < selectedCase.price}
              className="accent-outline rounded-xl bg-accent-600 px-5 py-2.5 font-medium text-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              {coins < selectedCase.price ? 'Insufficient Coins' : 'Open Case'}
            </button>
          </div>
          <CaseCarousel selectedCase={selectedCase} />
        </div>

        <div>
          <h2 className="mb-3 text-lg font-medium">Browse Cases</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {cases.map(c => (
              <CaseCard key={c.id} data={c} selected={c.id === selectedCaseId} onSelect={() => setSelectedCaseId(c.id)} />
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <BuyCoinsPanel />
        <div className="panel p-5">
          <h3 className="mb-2 text-lg font-medium">Drop Rates</h3>
          <ul className="space-y-1 text-sm text-white/70">
            {selectedCase.rates.map(r => (
              <li key={r.rarity} className="flex items-center justify-between">
                <span className="capitalize">{r.rarity.replace('_',' ')}</span>
                <span className="font-mono">{(r.weight*100).toFixed(2)}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
