<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { contact, offices } from '../../data/site'
import { useGsap } from '../../composables/useGsap'

const root = ref(null)

const blank = () => ({ name: '', email: '', subject: '', message: '', newsletter: false })
const form = reactive(blank())
// idle | sending | sent | error | offline (no endpoint configured in data/site.js)
const status = ref('idle')

const notices = {
  sent: 'Thank you. Your message is on its way.',
  error: 'Your message could not be sent. Please try again, or call one of our offices.',
  offline: 'This form is not connected to a mail service yet. Please call one of our offices instead.',
}

async function submit() {
  if (!contact.formEndpoint) {
    status.value = 'offline'
    return
  }

  status.value = 'sending'
  try {
    const response = await fetch(contact.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
    Object.assign(form, blank())
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}

// Local time in each office, refreshed while the page is open.
const clocks = ref({})
let timer

function tick() {
  const now = new Date()
  clocks.value = Object.fromEntries(
    offices.map((office) => [
      office.city,
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: office.timeZone,
      }).format(now),
    ]),
  )
}

onMounted(() => {
  tick()
  timer = window.setInterval(tick, 20_000)
})
onBeforeUnmount(() => window.clearInterval(timer))

useGsap(root, ({ gsap, revealUp }) => {
  // The headline widens from Archivo's narrowest cut to its widest as it scrolls in.
  gsap.fromTo(
    '.contact-title',
    { fontStretch: '62%' },
    {
      fontStretch: '125%',
      ease: 'none',
      scrollTrigger: { trigger: '.contact-title', start: 'top 100%', end: 'top 30%', scrub: true },
    },
  )
  revealUp('.contact-reveal')
})
</script>

<template>
  <section id="contact" ref="root" data-surface="red" class="keep-dark overflow-hidden bg-red px-5 py-28 text-paper md:px-10 md:py-40">
    <p class="label mb-6"><span class="text-ink">(08)</span> Contact</p>
    <h2 class="contact-title display text-[clamp(3rem,11.5vw,13rem)] whitespace-nowrap">
      Let’s work<br />together
    </h2>
    <p class="mt-8 max-w-xl text-xl leading-snug md:text-2xl">
      We would love to work with you, so visit or write us.
    </p>

    <div class="mt-16 grid gap-16 md:mt-24 lg:grid-cols-2 lg:gap-20">
      <div class="grid content-start gap-10 sm:grid-cols-2">
        <address
          v-for="office in offices"
          :key="office.city"
          class="contact-reveal border-t border-paper/50 pt-6 not-italic"
        >
          <div class="flex items-baseline justify-between gap-4">
            <h3 class="display text-3xl">{{ office.city }}</h3>
            <span class="label tabular-nums" :title="`Local time in ${office.city}`">
              {{ clocks[office.city] }}
            </span>
          </div>
          <p class="mt-6 text-lg leading-snug">
            <span v-for="line in office.lines" :key="line" class="block">{{ line }}</span>
          </p>
          <a
            :href="`tel:${office.tel}`"
            class="mt-6 inline-block border-b border-paper/60 pb-0.5 text-lg font-semibold transition-colors hover:border-ink hover:text-ink"
          >
            {{ office.phone }}
          </a>
        </address>
      </div>

      <form class="contact-reveal grid gap-8 sm:grid-cols-2" @submit.prevent="submit">
        <label class="field">
          <span class="label">Name *</span>
          <input v-model="form.name" type="text" name="name" autocomplete="name" required />
        </label>
        <label class="field">
          <span class="label">E-mail *</span>
          <input v-model="form.email" type="email" name="email" autocomplete="email" required />
        </label>
        <label class="field sm:col-span-2">
          <span class="label">Subject *</span>
          <input v-model="form.subject" type="text" name="subject" required />
        </label>
        <label class="field sm:col-span-2">
          <span class="label">Message *</span>
          <textarea v-model="form.message" name="message" rows="4" required />
        </label>

        <label class="flex cursor-pointer items-center gap-3 sm:col-span-2">
          <input v-model="form.newsletter" type="checkbox" name="newsletter" class="size-4 accent-ink" />
          <span>Subscribe me to the newsletter as well</span>
        </label>

        <div class="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
          <button type="submit" class="pill pill-ink self-start" :disabled="status === 'sending'">
            {{ status === 'sending' ? 'Sending…' : 'Send message' }}
          </button>
          <p v-if="notices[status]" class="font-semibold" role="status">{{ notices[status] }}</p>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.field {
  display: grid;
  gap: 0.6rem;
}
.field input,
.field textarea {
  width: 100%;
  border-bottom: 1px solid color-mix(in srgb, var(--color-paper) 55%, transparent);
  background: transparent;
  padding: 0.5rem 0;
  font-size: 1.15rem;
  color: var(--color-paper);
  resize: vertical;
  transition: border-color 0.3s;
}
.field input:focus-visible,
.field textarea:focus-visible {
  outline: none;
  border-color: var(--color-ink);
  box-shadow: 0 1px 0 var(--color-ink);
}
</style>
