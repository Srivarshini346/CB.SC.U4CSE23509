const express = require('express')
const bodyParser = require('body-parser')
const notificationsRoute = require('./routes/notifications')
const { topN } = require('./services/priorityService')

const app = express()
app.use(bodyParser.json())

// Minimal CORS headers so the frontend running on a different port can fetch
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Headers', 'Authorization,Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

// Simple in-memory sample notifications (taken from provided screenshots)
const SAMPLE_NOTIFICATIONS = [
  { ID: 'd146095a-0d86-4a34-9e69-3900a14576bc', Type: 'Result', Message: 'mid-sem', Timestamp: '2026-04-22 17:51:30' },
  { ID: 'b283218f-ea5a-4b7c-93a9-1f2f240d64b0', Type: 'Placement', Message: 'CSX Corporation hiring', Timestamp: '2026-04-22 17:51:18' },
  { ID: '81589ada-0ad3-4f77-9554-f52fb558e09d', Type: 'Event', Message: 'farewell', Timestamp: '2026-04-22 17:51:06' },
  { ID: '0005513a-142b-4bbc-8678-eefec65e1ede', Type: 'Result', Message: 'mid-sem', Timestamp: '2026-04-22 17:50:54' },
  { ID: 'ea836726-c25e-4f21-a72f-544a6af8a37f', Type: 'Result', Message: 'project-review', Timestamp: '2026-04-22 17:50:42' },
  { ID: '003cb427-8fc6-47f7-bb00-be228f6b0d2c', Type: 'Result', Message: 'external', Timestamp: '2026-04-22 17:50:30' },
  { ID: 'e5c4ff20-31bf-4d40-8f02-72fda59e8918', Type: 'Result', Message: 'project-review', Timestamp: '2026-04-22 17:50:18' },
  { ID: '1cfce5ee-ad37-4894-8946-d707627176a5', Type: 'Event', Message: 'tech-fest', Timestamp: '2026-04-22 17:50:06' },
  { ID: 'cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8', Type: 'Result', Message: 'project-review', Timestamp: '2026-04-22 17:49:54' },
  { ID: '8a7412bd-6065-4d09-8501-a37f11cc848b', Type: 'Placement', Message: 'Advanced Micro Devices Inc. hiring', Timestamp: '2026-04-22 17:49:42' }
]

app.use('/routes/notifications', notificationsRoute) // keep original path if used

app.get('/api/notifications', (req, res) => {
  // return sample notifications, support query params limit/page/notification_type
  let items = SAMPLE_NOTIFICATIONS.slice()
  if (req.query.notification_type) {
    items = items.filter(i => i.Type === req.query.notification_type)
  }
  if (req.query.limit) items = items.slice(0, Number(req.query.limit) || 10)
  res.json({ notifications: items })
})

app.get('/api/top', (req, res) => {
  const n = Number(req.query.limit) || 10
  const top = topN(SAMPLE_NOTIFICATIONS, n)
  res.json({ top })
})

// Simple local logs capture for development/testing
const LOG_STORE = []
app.post('/logs', (req, res) => {
  const { stack, level, package: pkg, message } = req.body || {}
  if (!stack || !level || !pkg || !message) return res.status(400).json({ error: 'invalid' })
  const id = `log_${Date.now()}_${Math.random().toString(36).slice(2,8)}`
  LOG_STORE.push({ logID: id, stack, level, package: pkg, message, ts: new Date().toISOString() })
  res.json({ logID: id, message: 'log created successfully' })
})

app.get('/logs', (req, res) => {
  res.json({ logs: LOG_STORE.slice().reverse() })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))
// server.js
