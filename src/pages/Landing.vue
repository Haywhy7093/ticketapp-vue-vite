<template>
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-body">
        <h1>TicketApp — Manage issues with ease</h1>
        <p class="lead">A friendly ticket management app. Built for the Stage 2 frontend task.</p>
        <div class="hero-cta">
          <router-link to="/auth/login" class="btn">Login</router-link>
          <router-link to="/auth/register" class="btn btn-outline">Get Started</router-link>
        </div>
      </div>
      <div class="hero-deco">
        <div class="circle small" aria-hidden></div>
        <div class="circle large" aria-hidden></div>
      </div>
    </div>

    <svg class="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
      <path d="M0,40 C200,120 400,0 720,40 C1040,80 1240,10 1440,60 L1440 120 L0 120 Z"></path>
    </svg>

    <div class="features container">
      <div class="card">Responsive layout with hero wave</div>
      <div class="card">Authentication (localStorage)</div>
      <div class="card">Ticket CRUD with inline validation</div>
    </div>
  </section>
</template>

<script>
export default { name: 'Landing' }
</script>
