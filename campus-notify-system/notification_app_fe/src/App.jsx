import React, { useMemo, useState } from 'react'
import useNotifications from './hooks/useNotifications'
import PriorityInbox from './components/PriorityInbox'

export default function App() {
	const [token] = useState(null)
	const { notifications, loading, error, fetchNotifications, topN } = useNotifications({ token })

	const top = topN(5)
	const stats = useMemo(() => ({
		all: notifications.length,
		top: top.length,
		latest: notifications[0]?.Timestamp || '—'
	}), [notifications, top])

	return (
		<main className="page-shell">
			<section className="hero-card">
				<div>
					<p className="eyebrow">Campus Hiring Evaluation</p>
					<h1>Campus Notifications</h1>
					<p className="subtitle">
						A polished view of the latest notifications with priority sorting for submission screenshots.
					</p>
				</div>
				<div className="hero-actions">
					<button className="primary-button" onClick={() => fetchNotifications()} disabled={loading}>
						{loading ? 'Refreshing…' : 'Refresh data'}
					</button>
					<div className="status-pill">{loading ? 'Loading' : 'Live preview'}</div>
				</div>
			</section>

			{error && (
				<section className="error-banner">
					<strong>Unable to load notifications.</strong>
					<span>{String(error)}</span>
				</section>
			)}

			<section className="stats-grid">
				<div className="stat-card">
					<span className="stat-label">All notifications</span>
					<strong>{stats.all}</strong>
				</div>
				<div className="stat-card">
					<span className="stat-label">Priority inbox</span>
					<strong>{stats.top}</strong>
				</div>
				<div className="stat-card">
					<span className="stat-label">Latest timestamp</span>
					<strong>{stats.latest}</strong>
				</div>
			</section>

			<section className="content-grid">
				<div className="panel-card">
					<div className="panel-header">
						<div>
							<p className="panel-kicker">Priority Inbox</p>
							<h2>Top 5 most important notifications</h2>
						</div>
						<span className="panel-badge">Sorted by weight + recency</span>
					</div>
					<PriorityInbox items={top} />
				</div>

				<div className="panel-card">
					<div className="panel-header">
						<div>
							<p className="panel-kicker">All notifications</p>
							<h2>Incoming feed</h2>
						</div>
						<span className="panel-badge">{notifications.length} items</span>
					</div>
					<ul className="feed-list">
						{notifications.map(n => (
							<li key={n.ID} className="feed-item">
								<div className="feed-chip">{n.Type}</div>
								<div className="feed-body">
									<strong>{n.Message}</strong>
									<span>{n.Timestamp}</span>
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>
		</main>
	)
}
