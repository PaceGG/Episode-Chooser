import type { CardDraft, PatchCard } from '../showcase/types'
export type CardProps = {
  card: CardDraft
  editing: boolean
  patch: PatchCard
  remove: (id: string) => void
}
export type ArtworkProps = { color: string; disabled: boolean }
export type Controls = Omit<CardProps, 'editing'>
