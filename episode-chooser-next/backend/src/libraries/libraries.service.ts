import { BadRequestException, Injectable, Inject, NotFoundException } from '@nestjs/common'
import { z } from 'zod'
import { batchSchema, id } from '../../../shared/src/model'
import type { User } from '../auth/auth.guard'
import { identity } from '../firebase/firebase'
import { LibrariesRepository } from './libraries.repository'
function parse<T>(schema: z.ZodType<T>, input: unknown) {
  const result = schema.safeParse(input)
  if (!result.success) throw new BadRequestException('Некорректные параметры')
  return result.data
}
@Injectable()
export class LibrariesService {
  constructor(@Inject(LibrariesRepository) private readonly repository: LibrariesRepository) {}
  list(user: User) {
    return this.repository.list(user)
  }
  members(user: User) {
    return this.repository.members(user.uid)
  }
  async invite(user: User, input: unknown) {
    const { email, role } = parse(
      z.object({ email: z.email(), role: z.enum(['viewer', 'editor']) }),
      input,
    )
    const account = await identity.getUserByEmail(email).catch(() => {
      throw new NotFoundException('Пользователь ещё не вошёл через Google')
    })
    const uid = parse(id, account.uid)
    if (
      uid === user.uid ||
      !account.emailVerified ||
      account.disabled ||
      !account.providerData.some((d) => d.providerId === 'google.com')
    )
      throw new BadRequestException('Недоступный аккаунт')
    await this.repository.grant(user, uid, { uid, email, role })
  }
  remove(user: User, uid: string) {
    return this.repository.grant(user, parse(id, uid), null)
  }
  async snapshot(user: User, owner: string, since?: string) {
    const snapshot = await this.repository.read(parse(id, owner), user.uid, since)
    return { snapshot }
  }
  save(user: User, owner: string, input: unknown) {
    return this.repository.write(parse(id, owner), user.uid, parse(batchSchema, input))
  }
}
