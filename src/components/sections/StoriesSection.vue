<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_URL, stories, storyFilters } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import PillLink from '../ui/PillLink.vue'
import SectionHeader from '../ui/SectionHeader.vue'

const root = ref(null)
const active = ref('All')
const filters = ['All', ...storyFilters]

const visible = computed(() =>
  active.value === 'All' ? stories : stories.filter((item) => item.tags.includes(active.value)),
)

const countFor = (filter) =>
  filter === 'All' ? stories.length : stories.filter((item) => item.tags.includes(filter)).length

const pad = (value) => String(value).padStart(2, '0')

// The list changes height when filtered, so everything below must be re-measured.
watch(active, async () => {
  await nextTick()
  window.setTimeout(() => ScrollTrigger.refresh(), 600)
})

useGsap(root, ({ revealUp }) => {
  revealUp('.stories-reveal')
})
</script>

<template>
  <section id="stories" ref="root" class="bg-paper px-5 py-28 text-ink md:px-10 md:py-40">
    <SectionHeader index="04" label="Success stories" light>
      A sample of our<br />expertise portfolio
      <template #aside>A testament to our commitment to innovation &amp; impact.</template>
    </SectionHeader>

    <div class="stories-reveal mt-12 flex flex-wrap gap-2 md:mt-16" role="group" aria-label="Filter by topic">
      <button
        v-for="filter in filters"
        :key="filter"
        type="button"
        class="label cursor-pointer rounded-full border px-4 py-2 transition-colors duration-300"
        :class="
          active === filter
            ? 'border-ink bg-ink text-paper'
            : 'border-ink/25 hover:border-ink'
        "
        :aria-pressed="active === filter"
        @click="active = filter"
      >
        {{ filter }}
        <span :class="active === filter ? 'text-paper/60' : 'text-smoke'">{{ pad(countFor(filter)) }}</span>
      </button>
    </div>

    <TransitionGroup tag="ol" name="story" class="stories-reveal relative mt-10 border-t border-ink">
      <li v-for="(item, index) in visible" :key="item.url" class="story border-b border-ink/20">
        <a
          :href="item.url"
          target="_blank"
          rel="noopener"
          data-surface="red"
          class="group relative grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-6 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:py-8"
        >
          <!-- Red sweep behind the row on hover. -->
          <span
            class="absolute inset-0 -mx-5 origin-bottom scale-y-0 bg-red transition-transform duration-500 ease-expo group-hover:scale-y-100 md:-mx-10"
            aria-hidden="true"
          />
          <span class="label relative text-smoke transition-colors duration-300 group-hover:text-chalk/70">
            {{ pad(index + 1) }}
          </span>
          <span class="relative">
            <span
              class="block text-[clamp(1.15rem,2.2vw,2.1rem)] leading-[1.08] font-semibold tracking-tight transition-[color,translate] duration-500 ease-expo group-hover:translate-x-3 group-hover:text-chalk"
            >
              {{ item.title }}
            </span>
            <span
              class="label mt-3 block text-smoke transition-[color,translate] duration-500 ease-expo group-hover:translate-x-3 group-hover:text-chalk/80"
            >
              {{ item.tags.join(' · ') }}
            </span>
          </span>
          <svg
            viewBox="0 0 24 24"
            class="relative size-6 self-center transition-[color,rotate] duration-500 ease-expo group-hover:rotate-45 group-hover:text-chalk md:size-8"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path d="M5 19L19 5M8 5h11v11" />
          </svg>
        </a>
      </li>
    </TransitionGroup>

    <div class="mt-12 flex justify-end">
      <PillLink :href="`${SITE_URL}/projects/`" variant="ghost-dark" external>All success stories</PillLink>
    </div>
  </section>
</template>

<style scoped>
.story-move,
.story-enter-active,
.story-leave-active {
  transition:
    opacity 0.5s var(--ease-expo),
    transform 0.5s var(--ease-expo);
}
.story-enter-from,
.story-leave-to {
  opacity: 0;
  transform: translateY(1.5rem);
}
/* Leaving rows step out of the flow so the rest can slide into place. */
.story-leave-active {
  position: absolute;
  inset-inline: 0;
}

@media (prefers-reduced-motion: reduce) {
  .story-move,
  .story-enter-active,
  .story-leave-active {
    transition: none;
  }
}
</style>
