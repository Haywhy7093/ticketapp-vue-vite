const KEY = 'ticketapp_tickets'

function readAll(){
  try { return JSON.parse(localStorage.getItem(KEY)) || [] }
  catch(e){ return [] }
}
function writeAll(arr){ localStorage.setItem(KEY, JSON.stringify(arr)) }

export function getTickets(){
  return new Promise((res, rej) => {
    setTimeout(()=> res(readAll()), 240)
  })
}

export function createTicket(payload){
  return new Promise((res, rej) => {
    setTimeout(()=> {
      if(!payload.title || !payload.status) return rej(new Error('Title and status required'))
      const all = readAll()
      const id = Date.now().toString()
      const ticket = {...payload, id, createdAt: new Date().toISOString()}
      all.unshift(ticket)
      writeAll(all)
      res(ticket)
    }, 320)
  })
}

export function updateTicket(id, payload){
  return new Promise((res, rej) => {
    setTimeout(()=> {
      const all = readAll()
      const idx = all.findIndex(t => t.id === id)
      if(idx === -1) return rej(new Error('Ticket not found'))
      all[idx] = {...all[idx], ...payload}
      writeAll(all)
      res(all[idx])
    }, 320)
  })
}

export function deleteTicket(id){
  return new Promise((res, rej) => {
    setTimeout(()=> {
      const all = readAll()
      const filtered = all.filter(t => t.id !== id)
      writeAll(filtered)
      res(true)
    }, 200)
  })
}
