// test_fetch.js — simple script to validate backend endpoints
const fetch = global.fetch || require('node-fetch')

async function main() {
  try {
    console.log('GET /api/notifications')
    let r = await fetch('http://localhost:4000/api/notifications')
    console.log('status', r.status)
    let j = await r.json()
    console.log('notifications count', Array.isArray(j.notifications) ? j.notifications.length : 0)

    console.log('\nGET /api/top?limit=5')
    r = await fetch('http://localhost:4000/api/top?limit=5')
    console.log('status', r.status)
    j = await r.json()
    console.log('top keys:', Object.keys(j))
    console.log('top length:', Array.isArray(j.top) ? j.top.length : 0)
  } catch (err) {
    console.error('error', err.message || err)
    process.exitCode = 1
  }
}

main()
