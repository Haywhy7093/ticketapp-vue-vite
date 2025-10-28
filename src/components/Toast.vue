<template>
  <div v-if="toasts.length" class="toast-root" aria-live="polite">
    <div v-for="t in toasts" :key="t.id" :class="['toast', t.type]">{{ t.msg }}</div>
  </div>
</template>

<script>
import { toasts } from '../store/toast'
export default {
  setup() {
    return { toasts }
  }
}
</script>
