import { useState, useEffect, useCallback } from 'react'

const NOTIFICATIONS_API = import.meta.env.VITE_NOTIFICATIONS_API || 'http://localhost:4000/api/notifications'

const TYPE_WEIGHTS = {
	Placement: 3,
	Result: 2,
	Event: 1
}

function parseTimestamp(ts) {
	// Accepts "YYYY-MM-DD hh:mm:ss" or ISO strings
	const d = new Date(ts)
	if (isNaN(d)) return null
	return d
}

export default function useNotifications({ token } = {}) {
	const [notifications, setNotifications] = useState([])
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)

	const fetchNotifications = useCallback(async (opts = {}) => {
		setLoading(true)
		setError(null)
		try {
			const params = new URLSearchParams()
			if (opts.limit) params.set('limit', String(opts.limit))
			if (opts.page) params.set('page', String(opts.page))
			if (opts.notification_type) params.set('notification_type', opts.notification_type)

			const url = params.toString() ? `${NOTIFICATIONS_API}?${params.toString()}` : NOTIFICATIONS_API

			const headers = { 'Content-Type': 'application/json' }
			if (token) headers['Authorization'] = `Bearer ${token}`

			const res = await fetch(url, { headers })
			if (!res.ok) throw new Error(`Notifications API ${res.status}`)
			const data = await res.json()
			setNotifications(Array.isArray(data.notifications) ? data.notifications : [])
			setLoading(false)
			return data.notifications
		} catch (err) {
			setError(err)
			setLoading(false)
			return null
		}
	}, [token])

	// Compute priority score and return top N (default 10)
	const topN = useCallback((n = 10) => {
		if (!notifications || notifications.length === 0) return []

		const parsed = notifications.map((it) => {
			const ts = parseTimestamp(it.Timestamp || it.timestamp || it.time || '')
			return { ...it, __ts: ts ? ts.getTime() : 0, __weight: TYPE_WEIGHTS[it.Type] || 0 }
		})

		const tsValues = parsed.map(p => p.__ts).filter(Boolean)
		const minTs = tsValues.length ? Math.min(...tsValues) : 0
		const maxTs = tsValues.length ? Math.max(...tsValues) : 0
		const range = maxTs - minTs || 1

		const scored = parsed.map(p => {
			const recency = p.__ts ? (p.__ts - minTs) / range : 0
			// score: weight 0.7 + recency 0.3
			const score = (p.__weight * 0.7) + (recency * 0.3)
			return { ...p, __score: score }
		})

		scored.sort((a, b) => b.__score - a.__score)
		return scored.slice(0, n)
	}, [notifications])

	useEffect(() => {
		// fetch initial notifications once when token or hook mounts
		fetchNotifications().catch(() => {})
	}, [fetchNotifications])

	return {
		notifications,
		loading,
		error,
		fetchNotifications,
		topN
	}
}
