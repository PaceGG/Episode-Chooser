import { token } from './auth'
export class ApiError extends Error {
  constructor(
    public status: number,
    reason: string,
  ) {
    super(reason)
  }
}
const origin = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4100/api'
export async function request<T>(
  uid: string,
  path: string,
  method = 'GET',
  body?: unknown,
): Promise<T> {
  const bearer = await token(uid)
  const response = await fetch(origin + path, {
    method,
    headers: { Authorization: 'Bearer ' + bearer, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok) {
    const message = await response.json().catch(() => null)
    throw new ApiError(response.status, message?.message || 'Ошибка сервера')
  }
  const data = await response.text()
  return JSON.parse(data || 'null') as T
}
