<script setup>
import { ref } from 'vue'
import { about } from '../../data/site'
import { useGsap } from '../../composables/useGsap'

const root = ref(null)
const pad = (value) => String(value).padStart(2, '0')

useGsap(root, ({ gsap, SplitText, revealUp }) => {
  // The statement lights up word by word as it is scrolled through.
  const split = SplitText.create('.about-statement', { type: 'words' })
  gsap.fromTo(
    split.words,
    { opacity: 0.14 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: '.about-statement', start: 'top 78%', end: 'bottom 55%', scrub: true },
    },
  )

  // Figures count up once, when the row arrives.
  gsap.utils.toArray('.stat-value').forEach((element) => {
    const target = Number(element.dataset.value)
    const counter = { value: 0 }
    gsap.to(counter, {
      value: target,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => (element.textContent = pad(Math.round(counter.value))),
      scrollTrigger: { trigger: element, start: 'top 92%', once: true },
    })
    element.textContent = pad(0)
  })

  gsap.from('.stat-rule', {
    scaleX: 0,
    transformOrigin: 'left center',
    duration: 1.4,
    ease: 'power4.out',
    stagger: 0.1,
    scrollTrigger: { trigger: '.stats', start: 'top 90%', once: true },
  })

  revealUp('.pillar')
})
</script>

<template>
  <section id="about" ref="root" class="px-5 py-28 md:px-10 md:py-44">
    <div class="grid gap-8 lg:grid-cols-12">
      <p class="label text-fog lg:col-span-3">
        <span class="text-flare">(01)</span> About us
      </p>
      <p
        class="about-statement text-[clamp(1.55rem,3.4vw,3.4rem)] leading-[1.1] font-medium tracking-[-0.02em] lg:col-span-9"
      >
        {{ about.statement }}
      </p>
    </div>

    <dl class="stats mt-24 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-36 lg:grid-cols-4">
      <!-- justify-end packs a reversed column to the top, so a two-line label
           does not push its figure out of line with the others. -->
      <div v-for="stat in about.stats" :key="stat.label" class="flex flex-col-reverse justify-end">
        <dt class="label mt-4 max-w-[14rem] text-fog">{{ stat.label }}</dt>
        <dd>
          <span class="stat-rule mb-5 block h-px bg-paper/40" />
          <span
            class="stat-value display block text-[clamp(3.5rem,9vw,9rem)] tabular-nums"
            :data-value="stat.value"
          >
            {{ pad(stat.value) }}
          </span>
        </dd>
      </div>
    </dl>

    <div class="mt-24 grid gap-10 md:mt-36 md:grid-cols-3 md:gap-8">
      <article
        v-for="(pillar, index) in about.pillars"
        :key="pillar.title"
        class="pillar border-t border-line pt-6"
      >
        <p class="label text-flare">0{{ index + 1 }}</p>
        <h3 class="display mt-10 text-3xl">{{ pillar.title }}</h3>
        <p class="mt-4 text-lg leading-snug text-fog">{{ pillar.text }}</p>
      </article>
    </div>
  </section>
</template>
