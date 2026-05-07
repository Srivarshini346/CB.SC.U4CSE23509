// logging_middleware/index.js
// Reusable Log function that posts structured logs to the evaluation test server.
// Usage:
// const { Log } = require('../logging_middleware');
// await Log('backend','error','handler','received string, expected bool', { token: process.env.EVAL_TOKEN })

const VALID_STACKS = new Set(['backend', 'frontend'])
const VALID_LEVELS = new Set(['debug', 'info', 'warn', 'error', 'fatal'])
const VALID_PACKAGES = new Set([
	'cache','controller','cron_job','db','domain','handler','repository','route','service',
	'api','component','hook','page','state','style',
	'auth','config','middleware','utils'
])

const DEFAULT_ENDPOINT = process.env.LOCAL_LOG_ENDPOINT || 'http://20.207.122.201/evaluation-service/logs'

async function Log(stack, level, packageName, message, opts = {}) {
	if (!stack || !level || !packageName || !message) {
		throw new Error('Log requires stack, level, packageName and message')
	}
	stack = String(stack).toLowerCase()
	level = String(level).toLowerCase()
	packageName = String(packageName).toLowerCase()

	if (!VALID_STACKS.has(stack)) throw new Error('invalid stack')
	if (!VALID_LEVELS.has(level)) throw new Error('invalid level')
	if (!VALID_PACKAGES.has(packageName)) throw new Error('invalid package')

	const body = {
		stack,
		level,
		package: packageName,
		message: String(message)
	}

	const endpoint = opts.endpoint || DEFAULT_ENDPOINT
	const token = opts.token || process.env.EVAL_SERVER_TOKEN || opts.accessToken

	const headers = { 'Content-Type': 'application/json' }
	if (token) headers['Authorization'] = `Bearer ${token}`

	// Use global fetch if available (Node 18+, browsers). Otherwise expect caller to polyfill.
	if (typeof fetch !== 'function') {
		throw new Error('fetch is not available in this environment. In Node.js run with Node 18+ or polyfill fetch.')
	}

	const res = await fetch(endpoint, {
		method: 'POST',
		headers,
		body: JSON.stringify(body)
	})

	if (!res.ok) {
		const text = await res.text().catch(() => '')
		const err = new Error(`Log API responded ${res.status}: ${text}`)
		err.status = res.status
		err.body = text
		throw err
	}

	return res.json().catch(() => ({ message: 'log created (no-json-response)' }))
}

module.exports = { Log }
