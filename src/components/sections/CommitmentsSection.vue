<script setup>
import { ref } from 'vue'
import { commitments } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import SectionHeader from '../ui/SectionHeader.vue'

const root = ref(null)

useGsap(root, ({ revealUp }) => {
  revealUp('.commitment')
})
</script>

<template>
  <section id="responsibility" ref="root" class="bg-paper px-5 py-28 text-ink md:px-10 md:py-40">
    <SectionHeader index="07" label="Responsibility" light>
      A catalyst for<br />positive change
      <template #aside>
        Our responsibilities extend beyond business operations. Corporate social responsibility is a
        fundamental cornerstone of our identity.
      </template>
    </SectionHeader>

    <ol class="mt-14 grid border-t border-l border-ink/20 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
      <li
        v-for="(item, index) in commitments"
        :key="item.title"
        class="group relative overflow-hidden border-r border-b border-ink/20"
      >
        <!-- Ink rises from the bottom of the cell on hover. -->
        <span
          class="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-expo group-hover:scale-y-100"
          aria-hidden="true"
        />
        <div class="commitment relative flex h-full min-h-[17rem] flex-col justify-between p-6 md:p-8">
          <span class="label text-signal transition-colors duration-500 group-hover:text-flare">
            0{{ index + 1 }}
          </span>
          <div>
            <h3 class="text-2xl leading-[1.05] font-bold tracking-tight uppercase transition-colors duration-500 group-hover:text-paper">
              {{ item.title }}
            </h3>
            <p class="mt-3 leading-snug text-smoke transition-colors duration-500 group-hover:text-fog">
              {{ item.text }}
            </p>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>
