<script setup>
import { ref } from 'vue'
import { focusAreas } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import { onIntro } from '../../composables/useIntro'
import PillLink from '../ui/PillLink.vue'
import NexusCanvas from './NexusCanvas.vue'

const root = ref(null)
const canvas = ref(null)

useGsap(root, ({ gsap }) => {
  const visual = canvas.value.state

  // Entrance, held back until the preloader lifts.
  visual.reveal = 0
  const intro = gsap
    .timeline({ paused: true })
    .to(visual, { reveal: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
    .from('.hero-line', { yPercent: 115, duration: 1.3, ease: 'power4.out', stagger: 0.09 }, 0.15)
    .from('.hero-fade', { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0.8)
  onIntro(() => intro.play())

  // Leaving the hero: the object spins up and swells, the copy lifts away.
  const leaving = { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
  gsap.to(visual, { spin: 1.7, zoom: 1.55, dim: 0.2, ease: 'none', scrollTrigger: leaving })
  gsap.to('.hero-copy', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: leaving })

  // The focus areas take turns in one slot.
  const words = gsap.utils.toArray('.focus-word')
  gsap.set(words, { opacity: 1, yPercent: 110 })
  const cycle = gsap.timeline({ repeat: -1, delay: 1 })
  words.forEach((word) => {
    cycle
      .to(word, { yPercent: 0, duration: 0.7, ease: 'power3.out' })
      .to(word, { yPercent: -110, duration: 0.5, ease: 'power3.in' }, '+=1.7')
      .set(word, { yPercent: 110 })
  })
})
</script>

<template>
  <section id="top" ref="root" class="relative h-svh min-h-[40rem] overflow-hidden">
    <NexusCanvas ref="canvas" class="absolute inset-0" />
    <!-- Keeps the copy readable where it crosses the wireframe. -->
    <div
      class="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent"
      aria-hidden="true"
    />

    <div class="hero-copy relative z-10 flex h-full flex-col justify-end px-5 pb-8 md:px-10 md:pb-10">
      <p class="hero-fade label mb-5 text-flare">
        Energy consultancy <span class="text-fog">/</span> Data-driven solutions
        <span class="text-fog">/</span> MENA
      </p>

      <!-- The label keeps the lines reading as one sentence for screen readers. -->
      <h1
        aria-label="Your ideal consultant in the energy sector"
        class="display text-[9.4vw] md:text-[7.1vw] 2xl:text-[6.6rem]"
      >
        <span class="hero-mask" aria-hidden="true"><span class="hero-line">Your ideal</span></span>
        <span class="hero-mask" aria-hidden="true"><span class="hero-line">consultant</span></span>
        <span class="hero-mask" aria-hidden="true">
          <span class="hero-line">in the <span class="text-flare">energy</span></span>
        </span>
        <span class="hero-mask" aria-hidden="true"><span class="hero-line">sector</span></span>
      </h1>

      <div
        class="mt-8 grid items-end gap-6 border-t border-paper/15 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)_auto] md:gap-10"
      >
        <div class="hero-fade">
          <p class="label text-fog">Fields of focus</p>
          <div class="relative mt-2 h-[1.35em] overflow-hidden text-xl font-semibold md:text-2xl">
            <span
              v-for="(area, index) in focusAreas"
              :key="area"
              class="focus-word absolute inset-0 whitespace-nowrap"
              :class="{ 'opacity-0': index > 0 }"
            >
              {{ area }}
            </span>
          </div>
        </div>

        <p class="hero-fade text-fog">
          Consultancy services and data-driven solutions with a strong focus on the energy and
          industrial sectors.
        </p>

        <div class="hero-fade flex flex-wrap gap-3">
          <PillLink href="#expertise">Our expertise</PillLink>
          <PillLink href="#contact" variant="ghost">Get in touch</PillLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Each headline line sits in its own mask so it can slide up into view. */
.hero-mask {
  display: block;
  overflow: hidden;
  margin-bottom: -0.1em;
  padding-bottom: 0.1em;
}
.hero-line {
  display: block;
}
</style>
