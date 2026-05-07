const express = require('express')
const fetch = global.fetch || require('node-fetch')
const { Log } = require('../../logging_middleware')

const router = express.Router()

// Simple proxy to test server notifications endpoint
router.get('/', async (req, res) => {
	try {
		const qs = []
		if (req.query.limit) qs.push(`limit=${encodeURIComponent(req.query.limit)}`)
		if (req.query.page) qs.push(`page=${encodeURIComponent(req.query.page)}`)
		if (req.query.notification_type) qs.push(`notification_type=${encodeURIComponent(req.query.notification_type)}`)
		const url = `http://20.207.122.201/evaluation-service/notifications${qs.length ? ('?' + qs.join('&')) : ''}`

		const headers = {}
		if (req.headers.authorization) headers['Authorization'] = req.headers.authorization

		const r = await fetch(url, { headers })
		if (!r.ok) {
			await Log('backend', 'error', 'route', `Notifications fetch failed ${r.status}`)
			return res.status(502).json({ error: 'upstream error' })
		}

		const data = await r.json()
		return res.json(data)
	} catch (err) {
		try { await Log('backend', 'fatal', 'route', String(err.message || err)) } catch (_) {}
		return res.status(500).json({ error: 'internal' })
	}
})

module.exports = router
