import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Library, Member, Change } from '@shared/model'
import { read, directory } from '@/integrations/cache'
import type { Scope, Cache } from '@/integrations/cache'
import { request } from '@/integrations/http'
import { save, resolve } from '@/integrations/sync'
import type { Profile } from '@/integrations/auth'
async function attempt<T>(run: () => Promise<T>) {
  try {
    return { data: await run() }
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Ошибка операции' }
  }
}
export const api = createApi({
  baseQuery: fakeBaseQuery<string>(),
  keepUnusedDataFor: 0,
  tagTypes: ['Cache', 'Members'],
  endpoints: (build) => ({
    libraries: build.query<Library[], Profile>({
      queryFn: (user) =>
        attempt(async () => {
          const own: Library = { id: user.uid, name: 'Моя библиотека', role: 'owner' }
          if (user.local) return [own]
          try {
            if (!navigator.onLine) throw new Error('offline')
            return await directory(user.uid, await request<Library[]>(user.uid, '/libraries'))
          } catch {
            const cached = await directory(user.uid)
            return cached.length ? cached : [own]
          }
        }),
    }),
    members: build.query<Member[], string>({
      queryFn: (uid) => attempt(() => request<Member[]>(uid, '/libraries/mine/members')),
      providesTags: ['Members'],
    }),
    grant: build.mutation<
      boolean,
      { uid: string; email: string; role: Member['role'] } | { uid: string; remove: string }
    >({
      queryFn: (args) =>
        attempt(async () => {
          if ('remove' in args)
            await request(args.uid, '/libraries/mine/members/' + args.remove, 'DELETE')
          else
            await request(args.uid, '/libraries/mine/members', 'POST', {
              email: args.email,
              role: args.role,
            })
          return true
        }),
      invalidatesTags: ['Members'],
    }),
    cache: build.query<Cache, Scope>({
      queryFn: (scope) => attempt(() => read(scope)),
      providesTags: ['Cache'],
    }),
    save: build.mutation<boolean, { scope: Scope; changes: Change[] }>({
      queryFn: ({ scope, changes }) =>
        attempt(async () => {
          await save(scope, changes)
          return true
        }),
      invalidatesTags: ['Cache'],
    }),
    resolve: build.mutation<boolean, { scope: Scope; id: string; keep: boolean }>({
      queryFn: ({ scope, id, keep }) =>
        attempt(async () => {
          await resolve(scope, id, keep)
          return true
        }),
      invalidatesTags: ['Cache'],
    }),
  }),
})
