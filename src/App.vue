<template>
  <div class="app-root">
    <header class="site-header">
      <div class="container header-inner">
        <router-link to="/" class="brand">TicketApp</router-link>
        <nav class="main-nav">
          <router-link to="/">Home</router-link>
          <template v-if="session">
            <router-link to="/dashboard">Dashboard</router-link>
            <router-link to="/tickets">Tickets</router-link>
            <button class="btn-ghost" @click="logout">Logout</button>
          </template>
          <template v-else>
            <router-link to="/auth/login">Login</router-link>
            <router-link to="/auth/register" class="cta">Get Started</router-link>
          </template>
        </nav>
      </div>
    </header>

    <main class="container main-content">
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="container">© {{ year }} TicketApp — Built for the Stage 2 task</div>
    </footer>

    <Toast />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getSession, clearSession } from './services/auth'
import Toast from './components/Toast.vue'

export default {
  components: { Toast },
  setup() {
    const router = useRouter()
    const logout = () => {
      clearSession()
      router.push('/auth/login')
    }
    return {
      logout,
      session: computed(() => getSession()),
      year: new Date().getFullYear()
    }
  }
}
</script>
