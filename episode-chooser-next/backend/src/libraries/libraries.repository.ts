import { ForbiddenException, Injectable } from '@nestjs/common'
import { randomUUID } from 'node:crypto'
import type { Transaction } from 'firebase-admin/firestore'
import { database } from '../firebase/firebase'
import type { User } from '../auth/auth.guard'
import type { Change, Entry, Library, Member, Snapshot, WriteResult } from '../../../shared/src/model'
import { decide } from '../../../shared/src/model'

@Injectable()
export class LibrariesRepository {
  private library(uid: string) {
    return database.collection('libraries').doc(uid)
  }
  private invitations(uid: string) {
    return database.collection('access').doc(uid).collection('libraries')
  }
  private async check(tx: Transaction, owner: string, uid: string, edit = false) {
    if (owner === uid) return
    const role = (await tx.get(this.library(owner).collection('members').doc(uid))).get('role')
    if (role !== 'editor' && (edit || role !== 'viewer')) throw new ForbiddenException()
  }
  async list(user: User): Promise<Library[]> {
    const keys = await this.invitations(user.uid).get()
    return [
      { id: user.uid, name: 'Моя библиотека', role: 'owner' },
      ...keys.docs.map((d) => d.data() as Library),
    ]
  }
  async members(uid: string): Promise<Member[]> {
    return (await this.library(uid).collection('members').get()).docs.map((d) => d.data() as Member)
  }
  async grant(user: User, uid: string, member: Member | null) {
    const detail = this.library(user.uid).collection('members').doc(uid)
    const index = this.invitations(uid).doc(user.uid)
    const batch = database.batch()
    if (member) {
      batch.set(detail, member)
      batch.set(index, { id: user.uid, name: user.email, role: member.role })
    } else {
      batch.delete(detail)
      batch.delete(index)
    }
    await batch.commit()
  }
  async read(owner: string, uid: string, since?: string): Promise<Snapshot | null> {
    return database.runTransaction(
      async (tx) => {
        await this.check(tx, owner, uid)
        const root = this.library(owner)
        const revision: string = (await tx.get(root)).get('revision') ?? 'empty'
        if (revision === since) return null
        const entries = (await tx.get(root.collection('entries'))).docs.map((d) => d.data() as Entry)
        return { revision, entries }
      },
      { readOnly: true },
    )
  }
  async write(owner: string, uid: string, changes: Change[]): Promise<WriteResult> {
    return database.runTransaction(async (tx) => {
      await this.check(tx, owner, uid, true)
      const root = this.library(owner)
      const docs = await tx.getAll(...changes.map((c) => root.collection('entries').doc(c.id)))
      const result: WriteResult = { accepted: [], conflicts: [] }
      let dirty = false
      docs.forEach((doc, i) => {
        const current = doc.data() as Entry | undefined
        const change = changes[i]
        const decision = decide(change, current)
        if (decision === 'conflict') {
          result.conflicts.push(current ?? { id: change.id, version: 'missing', value: null })
          return
        }
        if (decision === 'write') {
          tx.set(doc.ref, { id: change.id, version: change.version, value: change.value })
          dirty = true
        }
        result.accepted.push(change.version)
      })
      if (dirty) tx.set(root, { revision: randomUUID() })
      return result
    })
  }
}
