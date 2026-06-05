import React, { useEffect, useState } from 'react'
import NotificationList from './NotificationList'

const API_URL = 'http://4.224.186.213/evaluation-service/notifications'

export default function App() {
  const [notifications, setNotifications] = useState([])
  const [topN, setTopN] = useState(10)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    fetch(API_URL)
      .then(r => {
        if (!r.ok) throw new Error('Network response not ok')
        return r.json()
      })
      .then(data => {
        if (!mounted) return
        setNotifications(data.notifications || [])
      })
      .catch(() => {
        // fallback to bundled sample data
        import('./sample_notifications.json').then(mod => {
          if (!mounted) return
          setNotifications(mod.notifications || [])
          setError('Using local sample data (remote fetch failed or blocked)')
        })
      })
    return () => { mounted = false }
  }, [])

  return (
    <div className="app">
      <h1>Campus Notifications — Priority Inbox (Stage 1)</h1>
      <div className="controls">
        <label>Show top</label>
        <input type="number" min={1} value={topN} onChange={e=>setTopN(Number(e.target.value)||1)} style={{width:64}} />
        <div className="download" />
      </div>
      {error && <p style={{color:'crimson'}}>{error}</p>}
      <NotificationList notifications={notifications} topN={topN} />
    </div>
  )
}
