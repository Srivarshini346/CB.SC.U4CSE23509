const { Log } = require('../logging_middleware')

async function main() {
  try {
    const res = await Log('backend', 'info', 'handler', 'test log from test_log.js', { endpoint: 'http://localhost:4000/logs' })
    console.log('Log response:', res)
  } catch (err) {
    console.error('Log error:', err.message || err)
    process.exitCode = 1
  }
}

main()
