<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { partners } from '../../data/site'
import { prefersReducedMotion, useGsap } from '../../composables/useGsap'
import MarqueeRow from '../ui/MarqueeRow.vue'
import SectionHeader from '../ui/SectionHeader.vue'

// Logo files live in src/assets/partners, named after each partner's `logo` key.
const files = import.meta.glob('../../assets/partners/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const logoOf = (partner) => files[`../../assets/partners/${partner.logo}.webp`]

// Two rows of names, running in opposite directions.
const names = partners.map((partner) => partner.name)
const half = Math.ceil(names.length / 2)
const rows = [names.slice(0, half), names.slice(half)]

const pad = (number) => String(number).padStart(2, '0')

const root = ref(null)
const wall = ref(null)

// Logos rest in grey and show their colours on hover. While the wall is on
// screen a few of them also light up on their own, so it works without a mouse.
const LIT_AT_ONCE = 4
const lit = ref([])
let timer = 0
let watcher = null

function lightOne() {
  let index
  do index = Math.floor(Math.random() * partners.length)
  while (lit.value.includes(index))
  lit.value = [index, ...lit.value].slice(0, LIT_AT_ONCE)
}

onMounted(() => {
  if (prefersReducedMotion()) return // they are shown in colour instead (see the style block)

  watcher = new IntersectionObserver(([entry]) => {
    clearInterval(timer)
    if (entry.isIntersecting) timer = setInterval(lightOne, 700)
    else lit.value = []
  })
  watcher.observe(wall.value)
})

onBeforeUnmount(() => {
  clearInterval(timer)
  watcher?.disconnect()
})

useGsap(root, ({ revealUp }) => {
  revealUp('.partner', { stagger: 0.03, duration: 0.7 })
})
</script>

<template>
  <section id="partners" ref="root" class="overflow-hidden py-28 md:py-40">
    <SectionHeader index="05" label="Strategic partners" class="mb-14 px-5 md:mb-20 md:px-10">
      In good<br />company
      <template #aside>
        {{ partners.length }} public and private entities we have worked alongside, from ministries
        and regulators to development banks and industry.
      </template>
    </SectionHeader>

    <!-- Decoration only: the logo wall below is the list screen readers get. -->
    <div class="space-y-2 md:space-y-3" aria-hidden="true">
      <MarqueeRow
        v-for="(row, index) in rows"
        :key="index"
        :items="row"
        :duration="72 + index * 10"
        :reverse="index === 1"
      >
        <template #default="{ item, index: position }">
          <span
            class="display px-5 text-[clamp(2rem,5vw,4.6rem)] whitespace-nowrap md:px-8"
            :class="(position + index) % 2 ? 'outline-text' : ''"
          >
            {{ item }}
          </span>
          <span class="size-2 shrink-0 rounded-full bg-flare md:size-3" />
        </template>
      </MarqueeRow>
    </div>

    <!-- Logo wall. Light in both themes: the logos are drawn for white paper.
         31 logos plus the closing tile fill every row at each column count. -->
    <div class="mt-14 px-5 md:mt-20 md:px-10">
      <ul
        ref="wall"
        class="grid grid-cols-3 gap-px overflow-hidden rounded-3xl bg-night/15 text-night sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8"
      >
        <li v-for="(partner, index) in partners" :key="partner.logo" class="partner">
          <div
            class="tile relative flex aspect-[4/3] items-center justify-center sm:aspect-[3/2]"
            :class="{ 'is-lit': lit.includes(index) }"
          >
            <span class="label absolute top-3 left-3.5 hidden text-night/35 sm:block" aria-hidden="true">
              {{ pad(index + 1) }}
            </span>
            <img
              :src="logoOf(partner)"
              :alt="partner.name"
              loading="lazy"
              decoding="async"
              class="logo max-h-[50%] max-w-[66%] object-contain"
            />
          </div>
        </li>

        <!-- Takes its height from the logo tiles in its row. -->
        <li class="partner relative col-span-2 sm:col-span-1 lg:col-span-5 xl:col-span-1">
          <a
            href="#contact"
            data-surface="red"
            class="group absolute inset-0 flex flex-col justify-end bg-red p-3.5 text-chalk transition-colors duration-500 ease-expo hover:bg-night sm:justify-between lg:p-4"
          >
            <span class="label hidden text-chalk/70 sm:block">{{ pad(partners.length + 1) }}</span>
            <span class="flex items-end justify-between gap-3">
              <span class="text-[1.05rem] leading-none font-extrabold tracking-tight uppercase [font-stretch:112%]">
                Your name<br />here?
              </span>
              <svg
                viewBox="0 0 24 24"
                class="size-5 shrink-0 transition-transform duration-500 ease-expo group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.tile {
  background-color: var(--color-chalk);
  transition: background-color 0.6s var(--ease-expo);
}

/* Some files carry a white box behind the logo: multiply melts it into the tile. */
.logo {
  mix-blend-mode: multiply;
  filter: grayscale(1);
  opacity: 0.7;
  transition:
    filter 0.6s,
    opacity 0.6s,
    scale 0.6s var(--ease-expo);
}

.tile:hover,
.tile.is-lit {
  background-color: #fff;
}
.tile:hover .logo,
.tile.is-lit .logo {
  filter: none;
  opacity: 1;
  scale: 1.06;
}

@media (prefers-reduced-motion: reduce) {
  .logo {
    filter: none;
    opacity: 1;
    transition: none;
  }
  .tile:hover .logo {
    scale: 1;
  }
}
</style>
