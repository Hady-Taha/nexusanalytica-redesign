<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { glyphs } from '../../data/glyphs'
import { topics } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import SectionHeader from '../ui/SectionHeader.vue'

const root = ref(null)
const viewport = ref(null)
const track = ref(null)
const bar = ref(null)
const current = ref(1)

const pad = (value) => String(value).padStart(2, '0')

/** Moves the counter and the progress line. `progress` runs 0..1 along the track. */
function setProgress(progress) {
  current.value = Math.round(progress * (topics.length - 1)) + 1
  if (bar.value) bar.value.style.transform = `scaleX(${progress})`
}

// Phones and tablets, and reduced motion on any screen: the row is swiped by hand.
function onSwipe() {
  const element = viewport.value
  const distance = element.scrollWidth - element.clientWidth
  if (distance > 0) setProgress(element.scrollLeft / distance)
}

// The card under the pointer gets a red glow that follows it.
function onGlow(event) {
  const card = event.currentTarget
  const box = card.getBoundingClientRect()
  card.style.setProperty('--x', `${event.clientX - box.left}px`)
  card.style.setProperty('--y', `${event.clientY - box.top}px`)
}

let watcher

onMounted(() => {
  // Each drawing strokes itself in the first time its card is seen.
  watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-seen')
        watcher.unobserve(entry.target)
      })
    },
    { threshold: 0.35 },
  )
  root.value.querySelectorAll('.topic').forEach((card) => watcher.observe(card))
  setProgress(0)
})

onBeforeUnmount(() => watcher?.disconnect())

useGsap(root, ({ gsap, desktop }) => {
  if (!desktop) return

  // Desktop: the section pins and vertical scrolling carries the row sideways.
  const distance = () => track.value.scrollWidth - viewport.value.clientWidth

  gsap.to(track.value, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.expertise-pin',
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => setProgress(self.progress),
    },
  })

  return () => setProgress(0)
})
</script>

<template>
  <section id="expertise" ref="root" class="overflow-x-clip border-t border-line">
    <!-- On desktop this block is exactly one screen high, so the card row gets
         whatever height is left under the nav and the title. -->
    <div class="expertise-pin flex flex-col justify-center py-24 lg:h-svh lg:pt-22 lg:pb-7">
      <SectionHeader index="02" label="Expertise" class="px-5 md:px-10">
        Nine thematic topics
      </SectionHeader>

      <div
        ref="viewport"
        class="no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto lg:mt-8 lg:h-[min(29rem,calc(100svh-17.5rem))] lg:snap-none lg:overflow-visible"
        @scroll.passive="onSwipe"
      >
        <div ref="track" class="flex h-full w-max gap-4 px-5 md:px-10 lg:gap-5">
          <div class="flex w-[74vw] shrink-0 snap-center flex-col justify-end pr-4 sm:w-80 lg:w-[23rem] lg:pr-8">
            <p class="text-xl leading-snug text-fog lg:text-2xl lg:short:text-xl">
              We have forged <span class="text-paper">countless strategic partnerships</span> with
              numerous public and private entities covering these
              <span class="text-paper">thematic topics</span>.
            </p>
            <p class="label mt-8 text-flare">
              <span class="lg:hidden">Swipe →</span>
              <span class="hidden lg:inline">Keep scrolling →</span>
            </p>
          </div>

          <article
            v-for="(topic, index) in topics"
            :key="topic.title"
            class="topic relative flex w-[82vw] shrink-0 snap-center flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-line bg-coal p-6 sm:w-[26rem] lg:w-[29rem] lg:p-8 lg:short:p-6"
            @pointermove="onGlow"
          >
            <div class="flex items-start justify-between">
              <span class="label text-fog">{{ pad(index + 1) }}</span>
              <!-- Static drawings from src/data/glyphs.js -->
              <svg
                viewBox="0 0 120 120"
                class="glyph size-24 lg:size-28 lg:short:size-16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                v-html="glyphs[topic.glyph]"
              />
            </div>
            <div>
              <h3
                class="text-[1.7rem] leading-[1.02] font-bold tracking-tight uppercase lg:short:text-[1.35rem]"
              >
                {{ topic.title }}
              </h3>
              <p class="mt-4 leading-snug text-fog lg:short:mt-2.5 lg:short:text-sm">
                {{ topic.text }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <div class="mt-8 flex items-center gap-6 px-5 md:px-10 lg:mt-7">
        <span class="label tabular-nums">
          {{ pad(current) }} <span class="text-fog">/ {{ pad(topics.length) }}</span>
        </span>
        <div class="h-px flex-1 bg-line">
          <div ref="bar" class="h-full origin-left bg-flare" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.topic {
  transition: border-color 0.5s;
}
.topic::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    24rem circle at var(--x, 50%) var(--y, 0%),
    color-mix(in srgb, var(--color-red) 30%, transparent),
    transparent 65%
  );
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.topic > * {
  position: relative;
}
.topic:hover {
  border-color: color-mix(in srgb, var(--color-flare) 60%, transparent);
}
.topic:hover::before {
  opacity: 1;
}

.glyph {
  color: var(--color-paper);
  transition: color 0.5s;
}
.topic:hover .glyph {
  color: var(--color-flare);
}

/* Every shape has pathLength="1", so a dash of 1 is exactly the whole stroke. */
.glyph :deep(*) {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.6s var(--ease-expo);
}
.is-seen .glyph :deep(*) {
  stroke-dashoffset: 0;
}

@media (prefers-reduced-motion: reduce) {
  .glyph :deep(*) {
    stroke-dashoffset: 0;
    transition: none;
  }
}
</style>
