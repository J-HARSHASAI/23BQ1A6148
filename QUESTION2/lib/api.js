const API_BASE = 'http://4.224.186.213/evaluation-service/notifications'

export async function fetchNotifications({ limit=10, page=1, notification_type } = {}){
  const params = new URLSearchParams()
  if (limit) params.set('limit', String(limit))
  if (page) params.set('page', String(page))
  if (notification_type) params.set('notification_type', notification_type)
  const url = `${API_BASE}?${params.toString()}`

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error('Network response not ok')
    const json = await res.json()
    return json.notifications || []
  } catch (e) {
    // fallback to local sample data
    const mod = await import('../public/sample_notifications.json')
    return mod.notifications || []
  }
}
