import type { GameEntry } from '@/hooks/useGames'
import type { Part } from '@shared/model'
export type EditorProps = { entry?: GameEntry; focus?: string; close: () => void }
export type Field = Omit<Part, 'seconds' | 'episodes'> & {
  time: string
  episodes: string
  original?: number
}
export type Draft = { name: string; parts: Field[] }
export type History = { past: Draft[]; draft: Draft; future: Draft[] }
