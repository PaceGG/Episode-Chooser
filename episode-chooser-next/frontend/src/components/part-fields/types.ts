import type { Field } from '../game-editor/types'
export type FieldProps = {
  part: Field
  series: boolean
  autoFocus: boolean
  index: number
  total: number
  update: (id: string, data: Partial<Field>) => void
  apply: (id: string) => void
  drop: (id: string) => void
  move: (index: number, delta: number) => void
}
