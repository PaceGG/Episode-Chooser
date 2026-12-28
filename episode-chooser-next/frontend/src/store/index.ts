import { configureStore, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import type { Status } from '@shared/model'
import { api } from './api'
type Filters = {
  search: string
  hidden: Status[] | null
  order: 'default' | 'name' | 'seconds' | 'episodes'
  flat: boolean
  reverse: boolean
}
const initialState: Filters = {
  search: '',
  hidden: null,
  order: 'default',
  flat: false,
  reverse: false,
}
const filters = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    update: (state, action: PayloadAction<Partial<Filters>>) => Object.assign(state, action.payload),
    clear: () => initialState,
  },
})
export const filterActions = filters.actions
export function makeStore() {
  return configureStore({
    reducer: { filters: filters.reducer, [api.reducerPath]: api.reducer },
    middleware: (get) => get().concat(api.middleware),
  })
}
export const useAppDispatch = useDispatch.withTypes<ReturnType<typeof makeStore>['dispatch']>()
export const useAppSelector =
  useSelector.withTypes<ReturnType<ReturnType<typeof makeStore>['getState']>>()
