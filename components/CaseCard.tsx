"use client"

import type { Case } from '@/lib/types'
import { RarityTag } from './RarityTag'

export function CaseCard({ data, selected, onSelect }: { data: Case; selected?: boolean; onSelect: () => void }) {
  return (
    <button onClick={onSelect} className={`panel p-4 text-left transition ${selected ? 'ring-2 ring-accent-600' : 'hover:ring-1 hover:ring-white/10'}`}>
      <div className="mb-2 flex items-center justify-between">
        <div className="text-white/80">{data.name}</div>
        <div className="rounded-md bg-accent-600/20 px-2 py-0.5 text-xs text-accent-600">{data.price.toLocaleString()}c</div>
      </div>
      <div className="h-20 rounded-lg bg-gradient-to-br from-accent-600/20 via-transparent to-purple-500/10 shiny animate-shine" />
      <div className="mt-3 flex flex-wrap gap-1">
        {data.rates.slice(1).map(r => <RarityTag key={r.rarity} rarity={r.rarity} />)}
      </div>
    </button>
  )
}
