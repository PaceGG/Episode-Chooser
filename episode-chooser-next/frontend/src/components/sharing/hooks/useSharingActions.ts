import { useState } from 'react'
import { api } from '@/store/api'
import { useWorkspace } from '@/providers/context'
import type { Member } from '@shared/model'
export function useSharingActions() {
  const {
    user: { uid },
  } = useWorkspace()
  const { data: members = [], isError } = api.useMembersQuery(uid)
  const [grant, { isLoading, error }] = api.useGrantMutation()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Member['role']>('viewer')
  async function invite() {
    const result = await grant({ uid, email: email.trim(), role })
    if (!result.error) setEmail('')
  }
  return {
    members,
    email,
    setEmail,
    role,
    setRole,
    invite,
    isLoading,
    error: isError ? 'Не удалось загрузить участников' : error ? String(error) : null,
    remove: (remove: string) => grant({ uid, remove }),
    toggle: (member: Member) =>
      grant({ uid, email: member.email, role: member.role === 'editor' ? 'viewer' : 'editor' }),
  }
}
