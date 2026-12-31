// جلسة الأدمن: كوكي موقّع بـ HMAC (يعمل في Node و Edge)

export const SESSION_COOKIE = 'admin_session'
export const SESSION_MAX_AGE = 60 * 60 * 12 // 12 ساعة

const MIN_SECRET_LENGTH = 32
const encoder = new TextEncoder()

const getConfig = () => {
  const username = process.env.ADMIN_USERNAME
  const password = process.env.ADMIN_PASSWORD
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!username || !password || !secret || secret.length < MIN_SECRET_LENGTH) return null
  return { username, password, secret }
}

export const isAdminConfigured = () => getConfig() !== null

const hmacKey = (secret: string) =>
  crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')

const fromHex = (hex: string) => {
  if (!/^[0-9a-f]{64}$/.test(hex)) return null
  return new Uint8Array(hex.match(/../g)!.map((b) => parseInt(b, 16)))
}

// ربط الجلسة ببيانات الدخول: تغيير كلمة المرور يلغي الجلسات القديمة
const sessionPayload = (expires: string, username: string, password: string) =>
  encoder.encode(JSON.stringify(['session', expires, username, password]))

export async function verifyCredentials(username: unknown, password: unknown): Promise<boolean> {
  const config = getConfig()
  if (!config || typeof username !== 'string' || typeof password !== 'string') return false

  // المقارنة عبر HMAC حتى لا يكشف وقت الاستجابة شيئاً عن القيم الصحيحة
  const key = await hmacKey(config.secret)
  const expected = await crypto.subtle.sign('HMAC', key, encoder.encode(JSON.stringify([config.username, config.password])))
  return crypto.subtle.verify('HMAC', key, expected, encoder.encode(JSON.stringify([username, password])))
}

export async function createSessionToken(): Promise<string> {
  const config = getConfig()
  if (!config) throw new Error('Admin login is not configured')

  const expires = String(Date.now() + SESSION_MAX_AGE * 1000)
  const key = await hmacKey(config.secret)
  const signature = await crypto.subtle.sign('HMAC', key, sessionPayload(expires, config.username, config.password))
  return `${expires}.${toHex(signature)}`
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const config = getConfig()
  if (!config || !token) return false

  const [expires, hex, ...rest] = token.split('.')
  const signature = fromHex(hex ?? '')
  if (rest.length > 0 || !signature || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false

  const key = await hmacKey(config.secret)
  return crypto.subtle.verify('HMAC', key, signature, sessionPayload(expires, config.username, config.password))
}
