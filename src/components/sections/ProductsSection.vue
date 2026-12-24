<script setup>
import { ref } from 'vue'
import { products } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import MockCharge from '../mocks/MockCharge.vue'
import MockMonitor from '../mocks/MockMonitor.vue'
import MockSensors from '../mocks/MockSensors.vue'
import PillLink from '../ui/PillLink.vue'
import SectionHeader from '../ui/SectionHeader.vue'

const root = ref(null)

// Per product: card colours, the pill style that reads on them, and the illustration.
// The red card is .keep-dark, so it (and the phone on it) looks the same in both themes.
const looks = {
  charge: { card: 'keep-dark bg-red text-paper', soft: 'text-paper/85', pill: 'ink', mock: MockCharge },
  monitor: { card: 'bg-paper text-ink', soft: 'text-smoke', pill: 'ink', mock: MockMonitor },
  industrial: {
    card: 'bg-graphite text-paper ring-1 ring-line ring-inset',
    soft: 'text-fog',
    pill: 'solid',
    mock: MockSensors,
  },
}

useGsap(root, ({ gsap, tall, revealUp }) => {
  if (!tall) {
    revealUp('.product')
    return
  }

  // Tall desktop screens: cards stick and stack. Each one sinks back and
  // fades towards the page colour as the next slides over it.
  const cards = gsap.utils.toArray('.product')
  cards.slice(0, -1).forEach((card, index) => {
    const covering = {
      trigger: cards[index + 1],
      start: 'top bottom',
      end: 'top 12%',
      scrub: true,
    }
    gsap.to(card.querySelector('.product-body'), { scale: 0.92, ease: 'none', scrollTrigger: covering })
    gsap.to(card.querySelector('.product-shade'), { opacity: 0.6, ease: 'none', scrollTrigger: covering })
  })
})
</script>

<template>
  <section id="products" ref="root" class="border-t border-line px-5 py-28 md:px-10 md:py-40">
    <SectionHeader index="03" label="Products" class="mb-14 md:mb-20">
      Platforms that put<br />the data to work
      <template #aside>
        <p class="label">Only available in Africa and the MENA region</p>
      </template>
    </SectionHeader>

    <div class="flex flex-col gap-6 lg:gap-8">
      <!-- `tall:` cards are sized to the screen so a stuck card is never cut off. -->
      <article
        v-for="(product, index) in products"
        :key="product.id"
        class="product tall:sticky"
        :style="{ top: `calc(5rem + ${index} * 0.75rem)` }"
      >
        <div
          class="product-body relative grid origin-top gap-10 overflow-hidden rounded-3xl p-6 md:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 tall:h-[calc(100svh-7rem)] tall:max-h-[44rem]"
          :class="looks[product.id].card"
          :data-surface="product.id === 'charge' ? 'red' : null"
        >
          <div class="flex flex-col">
            <div class="label flex items-center justify-between" :class="looks[product.id].soft">
              <span>{{ product.kind }}</span>
              <span>0{{ index + 1 }} / 0{{ products.length }}</span>
            </div>

            <h3 class="display mt-8 text-[clamp(2.2rem,4.2vw,4rem)] lg:mt-auto lg:pt-6">
              {{ product.name }}
              <span v-if="product.edition" class="mt-1.5 block text-[0.42em] tracking-normal">
                {{ product.edition }}
              </span>
            </h3>
            <p class="mt-4 max-w-xl text-xl leading-tight font-semibold md:text-[1.4rem]">
              {{ product.headline }}
            </p>
            <p class="mt-3 max-w-xl leading-snug" :class="looks[product.id].soft">
              {{ product.text }}
            </p>

            <ul class="mt-5 grid max-w-xl gap-x-6 gap-y-2 sm:grid-cols-2">
              <li v-for="feature in product.features" :key="feature" class="label flex gap-2.5">
                <span class="mt-[0.45em] size-1 shrink-0 bg-current" aria-hidden="true" />
                {{ feature }}
              </li>
            </ul>

            <div class="mt-7">
              <PillLink :href="product.url" :variant="looks[product.id].pill" external>
                Explore {{ product.name }}
              </PillLink>
            </div>
          </div>

          <div class="flex min-h-0 items-center justify-center">
            <component :is="looks[product.id].mock" />
          </div>

          <div class="product-shade pointer-events-none absolute inset-0 bg-page opacity-0" aria-hidden="true" />
        </div>
      </article>
    </div>
  </section>
</template>
