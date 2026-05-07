import React from 'react'

export default function PriorityInbox({ items = [] }) {
	if (!items || items.length === 0) {
		return <div className="empty-state">No priority notifications yet.</div>
	}
	return (
		<ol className="priority-list">
				{items.map(it => (
					<li key={it.ID} className="priority-item">
						<div className="priority-rank">{String(items.indexOf(it) + 1).padStart(2, '0')}</div>
						<div className="priority-copy">
							<div className="priority-topline">
								<span className="priority-type">{it.Type}</span>
								<span className="priority-time">{it.Timestamp}</span>
							</div>
							<div className="priority-message">{it.Message}</div>
						</div>
					</li>
				))}
		</ol>
	)
}
