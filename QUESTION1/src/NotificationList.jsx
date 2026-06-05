import React, { useMemo } from 'react'

const weightForType = type => {
  switch((type||'').toLowerCase()){
    case 'placement': return 3
    case 'result': return 2
    case 'event': return 1
    default: return 0
  }
}

const parseTimestamp = ts => {
  // expected format: "YYYY-MM-DD HH:MM:SS"
  if (!ts) return 0
  const s = ts.replace(' ', 'T')
  const d = new Date(s)
  return isNaN(d.getTime()) ? 0 : d.getTime()
}

export default function NotificationList({ notifications = [], topN = 10 }){
  const ranked = useMemo(()=>{
    const normalized = (notifications||[]).map(n=>({
      ...n,
      _weight: weightForType(n.Type),
      _ts: parseTimestamp(n.Timestamp)
    }))
    normalized.sort((a,b)=>{
      if (b._weight !== a._weight) return b._weight - a._weight
      return b._ts - a._ts
    })
    return normalized.slice(0, topN)
  },[notifications, topN])

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify({ notifications: ranked }, null, 2)], {type:'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `top-${topN}-notifications.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
        <strong>Top {topN}</strong>
        <button onClick={downloadJSON}>Download JSON</button>
      </div>
      {ranked.map(n=> (
        <div className="card" key={n.ID}>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <div><strong>{n.Type}</strong> — {n.Message}</div>
            <div className="meta">weight: {n._weight} · {n.Timestamp}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
