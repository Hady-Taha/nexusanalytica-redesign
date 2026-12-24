<script setup>
import { partners } from '../../data/site'
import MarqueeRow from '../ui/MarqueeRow.vue'
import SectionHeader from '../ui/SectionHeader.vue'

// Three rows of names, the middle one running the other way.
const third = Math.ceil(partners.length / 3)
const rows = [partners.slice(0, third), partners.slice(third, third * 2), partners.slice(third * 2)]
</script>

<template>
  <section id="partners" class="overflow-hidden py-28 md:py-40">
    <SectionHeader index="05" label="Strategic partners" class="mb-14 px-5 md:mb-20 md:px-10">
      In good<br />company
      <template #aside>
        {{ partners.length }} public and private entities we have worked alongside, from ministries
        and regulators to development banks and industry.
      </template>
    </SectionHeader>

    <!-- The marquee repeats every name, so screen readers get this plain list instead. -->
    <ul class="sr-only">
      <li v-for="partner in partners" :key="partner">{{ partner }}</li>
    </ul>

    <div class="space-y-2 md:space-y-3" aria-hidden="true">
      <MarqueeRow
        v-for="(row, index) in rows"
        :key="index"
        :items="row"
        :duration="52 + index * 8"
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
  </section>
</template>
