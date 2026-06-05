import React, {useEffect, useState, useMemo} from 'react'
import { fetchNotifications } from '../lib/api'
import { Container, Typography, TextField, Button, Card, CardContent, Box } from '@mui/material'

const weightForType = type => {
  switch((type||'').toLowerCase()){
    case 'placement': return 3
    case 'result': return 2
    case 'event': return 1
    default: return 0
  }
}

export default function Home(){
  const [notifications, setNotifications] = useState([])
  const [topN, setTopN] = useState(10)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let mounted = true
    fetchNotifications({ limit: 100 }).then(data=>{
      if(!mounted) return
      setNotifications(data)
    }).catch(e=> setError(String(e)))
    return ()=> mounted=false
  },[])

  const ranked = useMemo(()=>{
    const normalized = (notifications||[]).map(n=>({ ...n, _w: weightForType(n.Type), _ts: new Date(n.Timestamp.replace(' ','T')).getTime() }))
    normalized.sort((a,b)=> b._w - a._w || b._ts - a._ts)
    return normalized.slice(0, topN)
  },[notifications, topN])

  return (
    <Container maxWidth="md" sx={{py:4}}>
      <Typography variant="h4" gutterBottom>Priority Inbox — Top N</Typography>
      <Box sx={{display:'flex', gap:2, alignItems:'center', mb:2}}>
        <TextField label="Top N" type="number" value={topN} onChange={e=>setTopN(Math.max(1, Number(e.target.value)||1))} sx={{width:120}} />
        <Button href="/notifications" variant="outlined">All Notifications</Button>
      </Box>
      {error && <Typography color="error">{error}</Typography>}
      {ranked.map(n=> (
        <Card key={n.ID} variant="outlined" sx={{mb:1}}>
          <CardContent sx={{display:'flex', justifyContent:'space-between'}}>
            <Box>
              <Typography component="div" fontWeight={700}>{n.Type} — {n.Message}</Typography>
            </Box>
            <Box sx={{color:'text.secondary'}}>{`weight: ${n._w} · ${n.Timestamp}`}</Box>
          </CardContent>
        </Card>
      ))}
    </Container>
  )
}
