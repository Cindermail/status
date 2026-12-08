import { useEffect, useState } from 'react'

// Running totals from the bot. Public numbers: counts only, no addresses.
const COUNTERS_URL = 'https://cinderbox.yerettehq.workers.dev/counters'

const TILES = [
  ['created', 'Addresses created'],
  ['received', 'Emails received'],
  ['torched', 'Torched'],
  ['users', 'Users with active addresses'],
] as const

export default function Totals() {
  const [counts, setCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    fetch(COUNTERS_URL)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setCounts(data as Record<string, number>))
      .catch(() => {})
  }, [])

  return (
    <div className="cm-wrap">
      <h2 className="cm-heading">All time</h2>
      <div className="cm-stats">
        {TILES.map(([key, label]) => (
          <div className="cm-stat" key={key}>
            <b>{counts[key]?.toLocaleString() ?? '-'}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
