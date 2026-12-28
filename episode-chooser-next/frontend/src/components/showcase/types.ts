import type { Entry, Feature } from '@shared/model'
export type FeatureEntry = Entry & { value: Feature }
export type CardDraft = { id: string; initial?: FeatureEntry; value: Feature; removed?: boolean }
export type PatchCard = (id: string, changes: Partial<Feature>) => void
