import { Injectable, UnauthorizedException, createParamDecorator } from '@nestjs/common'
import type { CanActivate, ExecutionContext } from '@nestjs/common'
import { identity } from '../firebase/firebase'
import { id } from '../../../shared/src/model'
export interface User {
  uid: string
  email: string
}
interface Request {
  headers: { authorization?: string }
  user: User
}
@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>()
    const token = request.headers.authorization?.match(/^Bearer (\S+)$/i)?.[1]
    if (!token) throw new UnauthorizedException()
    try {
      const data = await identity.verifyIdToken(token, true)
      if (!data.email_verified || !data.email || data.firebase.sign_in_provider !== 'google.com')
        throw new UnauthorizedException()
      request.user = { uid: id.parse(data.uid), email: data.email }
      return true
    } catch {
      throw new UnauthorizedException()
    }
  }
}
export const CurrentUser = createParamDecorator(
  (_, ctx: ExecutionContext) => ctx.switchToHttp().getRequest<Request>().user,
)
