<script setup>
import { ref } from 'vue'
import { news, newsUrl } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import PillLink from '../ui/PillLink.vue'
import SectionHeader from '../ui/SectionHeader.vue'

const root = ref(null)

// Dates are stored as YYYY-MM-DD; formatting in UTC keeps the day from shifting.
const parts = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
function split(date) {
  const [day, month, year] = parts.format(new Date(`${date}T00:00:00Z`)).split(' ')
  return { day, rest: `${month} ${year}` }
}

useGsap(root, ({ revealUp }) => {
  revealUp('.news-item')
})
</script>

<template>
  <section id="news" ref="root" class="border-t border-line px-5 py-28 md:px-10 md:py-40">
    <SectionHeader index="06" label="News" class="mb-14 md:mb-20">
      Latest news<br />&amp; updates
      <template #action>
        <PillLink :href="newsUrl" variant="ghost" external>All news</PillLink>
      </template>
    </SectionHeader>

    <div class="grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-3">
      <a
        v-for="item in news"
        :key="item.url"
        :href="item.url"
        target="_blank"
        rel="noopener"
        class="news-item group flex min-h-[22rem] flex-col justify-between bg-ink p-6 transition-colors duration-500 hover:bg-coal md:p-8"
      >
        <time :datetime="item.date" class="flex items-end gap-3">
          <span class="display text-7xl text-paper transition-colors duration-500 group-hover:text-flare">
            {{ split(item.date).day }}
          </span>
          <span class="label pb-1.5 text-fog">{{ split(item.date).rest }}</span>
        </time>
        <div>
          <h3 class="text-xl leading-tight font-semibold tracking-tight md:text-[1.35rem]">
            {{ item.title }}
          </h3>
          <span class="label mt-6 inline-flex items-center gap-2 text-fog transition-colors duration-300 group-hover:text-paper">
            Read more
            <span class="transition-transform duration-500 ease-expo group-hover:translate-x-1.5">→</span>
          </span>
        </div>
      </a>
    </div>
  </section>
</template>
