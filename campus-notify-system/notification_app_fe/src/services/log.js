// Frontend logging wrapper for evaluation test server
// Usage: import { log } from '../services/log'
// await log('frontend','info','component','Loaded notifications', { token })

const VALID_STACKS = new Set(['backend','frontend'])
const VALID_LEVELS = new Set(['debug','info','warn','error','fatal'])
const VALID_PACKAGES = new Set(['api','component','hook','page','state','style','auth','config','middleware','utils'])

const LOG_ENDPOINT = 'http://20.207.122.201/evaluation-service/logs'

export async function log(stack, level, packageName, message, opts = {}) {
  stack = String(stack || '').toLowerCase()
  level = String(level || '').toLowerCase()
  packageName = String(packageName || '').toLowerCase()
  if (!VALID_STACKS.has(stack)) throw new Error('invalid stack')
  if (!VALID_LEVELS.has(level)) throw new Error('invalid level')
  if (!VALID_PACKAGES.has(packageName)) throw new Error('invalid package')

  const body = { stack, level, package: packageName, message: String(message) }
  const headers = { 'Content-Type': 'application/json' }
  const token = opts.token || opts.accessToken
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(LOG_ENDPOINT, { method: 'POST', headers, body: JSON.stringify(body) })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Log failed ${res.status}: ${text}`)
  }
  return res.json().catch(() => ({ message: 'ok' }))
}

export default log
