<template>
  <div class="dashboard">
    <h2>Dashboard</h2>
    <div class="stats-grid">
      <div class="card stat">
        <h3>Total tickets</h3>
        <div class="stat-value">{{ stats.total }}</div>
      </div>
      <div class="card stat">
        <h3>Open</h3>
        <div class="stat-value status-open">{{ stats.open }}</div>
      </div>
      <div class="card stat">
        <h3>In Progress</h3>
        <div class="stat-value status-warning">{{ stats.in_progress }}</div>
      </div>
      <div class="card stat">
        <h3>Closed</h3>
        <div class="stat-value status-closed">{{ stats.closed }}</div>
      </div>
    </div>

    <div style="margin-top:20px">
      <router-link to="/tickets" class="btn">Manage Tickets</router-link>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { getTickets } from '../services/tickets'

export default {
  setup() {
    const stats = ref({ total:0, open:0, in_progress:0, closed:0 })
    async function load() {
      try {
        const list = await getTickets()
        stats.value.total = list.length
        stats.value.open = list.filter(t=>t.status==='open').length
        stats.value.in_progress = list.filter(t=>t.status==='in_progress').length
        stats.value.closed = list.filter(t=>t.status==='closed').length
      } catch(e) {
        // could push toast
      }
    }
    onMounted(load)
    return { stats }
  }
}
</script>
