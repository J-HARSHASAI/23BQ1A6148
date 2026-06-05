import React, { useEffect, useState } from 'react'
import { fetchNotifications } from '../lib/api'
import { Container, Typography, Select, MenuItem, Box, Card, CardContent, Button, Pagination } from '@mui/material'

const TYPES = ['All','Event','Result','Placement']

export default function Notifications(){
  const [type, setType] = useState('All')
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)

  const viewedKey = 'viewed_notifications_v1'

  useEffect(()=>{
    let mounted = true
    const qtype = type==='All' ? undefined : type
    fetchNotifications({ limit, page, notification_type: qtype }).then(data=>{
      if(!mounted) return
      setItems(data)
      setTotal(100) // unknown from API; sample fallback
    })
    return ()=> mounted=false
  },[type, page, limit])

  const markViewed = (id) =>{
    const raw = localStorage.getItem(viewedKey) || '[]'
    const arr = new Set(JSON.parse(raw))
    arr.add(id)
    localStorage.setItem(viewedKey, JSON.stringify(Array.from(arr)))
  }

  const isViewed = (id)=>{
    try{
      const raw = localStorage.getItem(viewedKey) || '[]'
      const arr = JSON.parse(raw)
      return arr.includes(id)
    }catch{ return false }
  }

  return (
    <Container maxWidth="md" sx={{py:4}}>
      <Box sx={{display:'flex', justifyContent:'space-between', alignItems:'center', mb:2}}>
        <Typography variant="h5">All Notifications</Typography>
        <Box sx={{display:'flex', gap:2}}>
          <Select value={type} onChange={e=>{ setPage(1); setType(e.target.value) }} size="small">
            {TYPES.map(t=> <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </Select>
          <Button href="/">Priority Top-N</Button>
        </Box>
      </Box>

      {items.map(n=> (
        <Card key={n.ID} variant="outlined" sx={{mb:1, backgroundColor: isViewed(n.ID) ? 'background.paper' : '#f0f8ff' }} onClick={()=>markViewed(n.ID)}>
          <CardContent sx={{display:'flex', justifyContent:'space-between'}}>
            <div>
              <Typography fontWeight={700}>{n.Type} — {n.Message}</Typography>
              <Typography variant="body2" color="text.secondary">{n.Timestamp}</Typography>
            </div>
            <div style={{textAlign:'right'}}>
              <Typography variant="body2">{n.ID}</Typography>
            </div>
          </CardContent>
        </Card>
      ))}

      <Box sx={{display:'flex', justifyContent:'center', mt:2}}>
        <Pagination count={10} page={page} onChange={(e,v)=>setPage(v)} />
      </Box>
    </Container>
  )
}
