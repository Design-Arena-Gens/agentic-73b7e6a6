"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Case, ItemDef } from '@/lib/types'
import { rollItem } from '@/lib/cases'
import { useGameStore } from '@/lib/store'
import { RarityTag } from './RarityTag'

const CARD_W = 160
const VISIBLE = 9

export function CaseCarousel({ selectedCase }: { selectedCase: Case }) {
  const { coins } = useGameStore()
  const [items, setItems] = useState<ItemDef[]>([])
  const [offset, setOffset] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // initial deck of random items
    const pool = Array.from({ length: 40 }, () => rollItem(selectedCase))
    setItems(pool)
    setOffset(0)
    setSpinning(false)
  }, [selectedCase.id])

  // Listen to inventory changes indirectly via coins spent to trigger new spin animation is handled in store
  const { openCase } = useGameStore()

  const startSpin = () => {
    if (spinning) return
    if (coins < selectedCase.price) return
    setSpinning(true)
    // build a long list that ends with the winning item centered
    const pre = Array.from({ length: 30 }, () => rollItem(selectedCase))
    const win = rollItem(selectedCase)
    const post = Array.from({ length: 8 }, () => rollItem(selectedCase))
    const deck = [...pre, ...post]
    // target index we'll stop on
    const targetIndex = pre.length + Math.floor(post.length / 2)
    setItems(deck)
    // animate transform to land target at center
    const viewportCenter = Math.floor(VISIBLE / 2)
    const targetOffset = (targetIndex - viewportCenter) * CARD_W
    // force reflow before applying transition
    requestAnimationFrame(() => {
      setOffset(0)
      requestAnimationFrame(() => {
        const track = trackRef.current
        if (track) {
          track.style.transition = 'transform 1.6s cubic-bezier(0.18, 0.75, 0.2, 1)'
          setOffset(targetOffset)
        }
      })
    })
    // call store to actually process opening (coins + inventory + sounds)
    openCase(selectedCase)
    setTimeout(() => {
      const track = trackRef.current
      if (track) track.style.transition = ''
      setSpinning(false)
    }, 1700)
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-black/30 p-4">
        <div className="relative">
          <div className="absolute left-1/2 top-0 z-20 h-24 -translate-x-1/2">
            <div className="caret mx-auto h-3 w-5 bg-accent-600 shadow-glow" />
          </div>
          <div className="relative mx-auto h-24 overflow-hidden">
            <div
              ref={trackRef}
              className="flex will-change-transform"
              style={{ transform: `translateX(-${offset}px)` }}
            >
              {items.map((it, idx) => (
                <div key={idx} className="mx-1 flex h-24 w-[160px] items-center justify-center rounded-xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                  <div className="px-2 text-center">
                    <div className="text-xs text-white/70">{it.weapon}</div>
                    <div className="truncate text-sm font-semibold">{it.name}</div>
                    <div className="mt-1"><RarityTag rarity={it.rarity} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <button
          onClick={startSpin}
          className="accent-outline rounded-xl bg-accent-600 px-6 py-2.5 font-semibold text-black hover:bg-accent-700"
        >
          Spin
        </button>
      </div>
    </div>
  )
}
