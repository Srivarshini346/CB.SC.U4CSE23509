// priorityService.js
// Simple in-memory priority selection helper used by backend

const TYPE_WEIGHTS = { Placement: 3, Result: 2, Event: 1 }

function parseTimestamp(ts) {
	const d = new Date(ts)
	return isNaN(d) ? null : d
}

function topN(notifications, n = 10) {
	if (!Array.isArray(notifications)) return []
	const parsed = notifications.map(it => {
		const ts = parseTimestamp(it.Timestamp || it.timestamp || '')
		return { ...it, __ts: ts ? ts.getTime() : 0, __weight: TYPE_WEIGHTS[it.Type] || 0 }
	})
	const tsValues = parsed.map(p => p.__ts).filter(Boolean)
	const minTs = tsValues.length ? Math.min(...tsValues) : 0
	const maxTs = tsValues.length ? Math.max(...tsValues) : 0
	const range = maxTs - minTs || 1

	const scored = parsed.map(p => {
		const recency = p.__ts ? (p.__ts - minTs) / range : 0
		const score = (p.__weight * 0.7) + (recency * 0.3)
		return { ...p, __score: score }
	})
	scored.sort((a, b) => b.__score - a.__score)
	return scored.slice(0, n)
}

module.exports = { topN }
