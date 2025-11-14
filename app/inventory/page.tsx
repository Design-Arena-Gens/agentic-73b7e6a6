"use client"

import { useMemo, useState } from 'react'
import { useGameStore } from '@/lib/store'
import { rarityOrder, rarityToClass, type InventoryItem } from '@/lib/types'
import { BalanceBadge } from '@/components/BalanceBadge'
import { RarityTag } from '@/components/RarityTag'

export default function InventoryPage() {
  const { inventory, sellItem } = useGameStore()
  const [rarity, setRarity] = useState<string>('all')
  const [weaponType, setWeaponType] = useState<string>('all')
  const [sort, setSort] = useState<'newest' | 'value'>('newest')

  const filtered = useMemo(() => {
    let items = [...inventory]
    if (rarity !== 'all') items = items.filter(i => i.item.rarity === rarity)
    if (weaponType !== 'all') items = items.filter(i => i.item.weaponType === weaponType)
    if (sort === 'newest') items.sort((a,b) => b.acquiredAt - a.acquiredAt)
    else items.sort((a,b) => b.item.value - a.item.value)
    return items
  }, [inventory, rarity, weaponType, sort])

  const weaponTypes = useMemo(() => Array.from(new Set(inventory.map(i => i.item.weaponType))), [inventory])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Inventory</h1>
        <BalanceBadge />
      </div>

      <div className="panel p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm text-white/60">Rarity</label>
            <select value={rarity} onChange={e=>setRarity(e.target.value)} className="w-full rounded-xl bg-black/40 p-2.5">
              <option value="all">All</option>
              {rarityOrder.map(r => <option key={r} value={r}>{r.replace('_',' ')}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-white/60">Weapon Type</label>
            <select value={weaponType} onChange={e=>setWeaponType(e.target.value)} className="w-full rounded-xl bg-black/40 p-2.5">
              <option value="all">All</option>
              {weaponTypes.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-white/60">Sort</label>
            <select value={sort} onChange={e=>setSort(e.target.value as any)} className="w-full rounded-xl bg-black/40 p-2.5">
              <option value="newest">Newest</option>
              <option value="value">Most Valuable</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel p-10 text-center text-white/60">No items yet. Open some cases!</div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((inv) => (
            <div key={inv.id} className={`panel p-3 border-l-4 ${rarityToClass(inv.item.rarity)} flex flex-col`}> 
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm text-white/70">{inv.item.weapon}</div>
                  <div className="text-lg font-semibold">{inv.item.name}</div>
                </div>
                <RarityTag rarity={inv.item.rarity} />
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-white/70">
                <span>{inv.item.weaponType}</span>
                <span className="font-medium text-white">{inv.item.value.toLocaleString()} coins</span>
              </div>
              <button
                onClick={() => sellItem(inv.id)}
                className="mt-4 rounded-xl bg-red-500/20 py-2 text-sm text-red-300 hover:bg-red-500/30 transition"
              >Sell</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
