import type { Rarity } from '@/lib/types'

export function RarityTag({ rarity }: { rarity: Rarity }) {
  const color = {
    'consumer': 'text-rarity-consumer',
    'mil-spec': 'text-rarity-milspec',
    'restricted': 'text-rarity-restricted',
    'classified': 'text-rarity-classified',
    'covert': 'text-rarity-covert',
    'exceedingly_rare': 'text-rarity-exceedingly',
  }[rarity]
  return (
    <span className={`rounded-md bg-black/40 px-2 py-0.5 text-xs font-medium ${color}`}>{rarity.replace('_',' ')}</span>
  )
}
