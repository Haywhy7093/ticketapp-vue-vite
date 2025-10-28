<template>
  <div class="auth-page">
    <form class="auth-form" @submit.prevent="handle" aria-label="Register form">
      <h2>Create account</h2>
      <label>
        Email
        <input v-model="email" required />
      </label>
      <label>
        Password
        <input type="password" v-model="password" required />
      </label>
      <div v-if="error" class="field-error">{{ error }}</div>
      <button class="btn" type="submit">Get Started</button>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../../services/auth'
import { pushToast } from '../../store/toast'

export default {
  setup() {
    const email = ref('')
    const password = ref('')
    const error = ref(null)
    const router = useRouter()

    async function handle() {
      error.value = null
      if (password.value.length < 6) {
        error.value = 'Password must be at least 6 chars'
        return
      }
      try {
        await register({ email: email.value, password: password.value })
        pushToast('Account created', 'success')
        router.push('/dashboard')
      } catch (err) {
        error.value = err.message
        pushToast('Registration failed', 'error')
      }
    }

    return { email, password, error, handle }
  }
}
</script>
