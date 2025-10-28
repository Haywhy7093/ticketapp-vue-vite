<template>
  <div class="tickets-page">
    <h2>Tickets</h2>
    <div class="tickets-grid">
      <div class="card ticket-form">
        <h3>{{ form.id ? 'Edit Ticket' : 'Create Ticket' }}</h3>
        <form @submit.prevent="handleSubmit">
          <label>Title
            <input v-model="form.title" />
            <div v-if="errors.title" class="field-error">{{ errors.title }}</div>
          </label>
          <label>Status
            <select v-model="form.status">
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <div v-if="errors.status" class="field-error">{{ errors.status }}</div>
          </label>
          <label>Description
            <textarea v-model="form.description"></textarea>
            <div v-if="errors.description" class="field-error">{{ errors.description }}</div>
          </label>
          <label>Priority
            <select v-model="form.priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <div style="display:flex; gap:8px; margin-top:8px">
            <button class="btn" type="submit">{{ form.id ? 'Update' : 'Create' }}</button>
            <button type="button" class="btn-ghost" @click="resetForm">Reset</button>
          </div>
        </form>
      </div>

      <div class="card tickets-list">
        <h3>All Tickets</h3>
        <div v-if="loading">Loading…</div>
        <div v-else>
          <div v-if="tickets.length===0" class="muted">No tickets yet.</div>
          <div v-else>
            <div v-for="t in tickets" :key="t.id" class="ticket-card">
              <div class="ticket-main">
                <div class="ticket-title">{{ t.title }}</div>
                <div :class="['tag', t.status]">{{ t.status.replace('_',' ') }}</div>
              </div>
              <div class="ticket-sub">{{ t.description }}</div>
              <div class="ticket-actions">
                <button class="btn-ghost" @click="startEdit(t)">Edit</button>
                <button class="btn-danger" @click="handleDelete(t.id)">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { getTickets, createTicket, updateTicket, deleteTicket } from '../services/tickets'
import { pushToast } from '../store/toast'

const VALID_STATUSES = ['open','in_progress','closed']

export default {
  setup() {
    const tickets = ref([])
    const loading = ref(true)
    const form = ref({ title:'', status:'open', description:'', priority:'low', id:null })
    const errors = ref({})

    async function load() {
      loading.value = true
      try {
        tickets.value = await getTickets()
      } catch(e) {
        pushToast('Failed to load tickets. Please retry.', 'error')
      } finally {
        loading.value = false
      }
    }

    function validate(f){
      const e = {}
      if(!f.title || f.title.trim()==='') e.title = 'Title is required.'
      if(!VALID_STATUSES.includes(f.status)) e.status = 'Status must be open, in_progress or closed.'
      if(f.description && f.description.length>500) e.description='Max 500 chars.'
      return e
    }

    async function handleSubmit() {
      errors.value = validate(form.value)
      if(Object.keys(errors.value).length) return
      try {
        if(form.value.id) {
          await updateTicket(form.value.id, form.value)
          pushToast('Ticket updated','success')
        } else {
          await createTicket(form.value)
          pushToast('Ticket created','success')
        }
        resetForm()
        await load()
      } catch(err) {
        pushToast('Failed: ' + err.message, 'error')
      }
    }

    function resetForm() {
      form.value = { title:'', status:'open', description:'', priority:'low', id:null }
      errors.value = {}
    }

    function startEdit(t) {
      form.value = { ...t }
    }

    async function handleDelete(id) {
      if(!confirm('Delete this ticket?')) return
      try {
        await deleteTicket(id)
        pushToast('Deleted','success')
        await load()
      } catch(e) {
        pushToast('Delete failed','error')
      }
    }

    onMounted(load)
    return { tickets, loading, form, errors, handleSubmit, resetForm, startEdit, handleDelete }
  }
}
</script>
