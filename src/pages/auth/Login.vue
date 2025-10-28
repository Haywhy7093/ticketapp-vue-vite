<template>
  <div class="auth-page">
    <form class="auth-form" @submit.prevent="handle" aria-label="Login form">
      <h2>Login</h2>
      <label>
        Email
        <input v-model="email" required />
      </label>
      <label>
        Password
        <input type="password" v-model="password" required />
      </label>
      <div v-if="error" class="field-error">{{ error }}</div>
      <button class="btn" type="submit">Login</button>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../../services/auth'
import { pushToast } from '../../store/toast'

export default {
  setup() {
    const email = ref('')
    const password = ref('')
    const error = ref(null)
    const router = useRouter()

    async function handle() {
      error.value = null
      try {
        await login({ email: email.value, password: password.value })
        pushToast('Logged in successfully', 'success')
        router.push('/dashboard')
      } catch (err) {
        error.value = err.message
        pushToast('Login failed: ' + err.message, 'error')
      }
    }

    return { email, password, error, handle }
  }
}
</script>
