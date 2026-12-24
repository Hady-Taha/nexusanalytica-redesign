<script setup>
import { ref } from 'vue'
import { careersUrl, legal, nav, socials } from '../../data/site'
import { useGsap } from '../../composables/useGsap'
import NexusMark from '../ui/NexusMark.vue'

const root = ref(null)
const year = new Date().getFullYear()

useGsap(root, ({ gsap }) => {
  // The wordmark rises into place as the footer scrolls into view.
  gsap.from('.footer-word', {
    yPercent: 60,
    ease: 'none',
    scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom bottom', scrub: true },
  })
})
</script>

<template>
  <footer ref="root" class="overflow-hidden bg-ink px-5 pt-20 md:px-10 md:pt-28">
    <div class="grid gap-12 border-b border-line pb-16 md:grid-cols-12">
      <div class="md:col-span-5">
        <NexusMark class="size-14 text-flare" />
        <p class="mt-6 max-w-sm text-lg text-fog">
          Consultancy services and data-driven solutions for the energy and industrial sectors.
        </p>
      </div>

      <nav class="md:col-span-3" aria-label="Footer">
        <p class="label mb-5 text-fog">Sitemap</p>
        <ul class="space-y-2">
          <li v-for="link in nav" :key="link.href">
            <a :href="link.href" class="footer-link">{{ link.label }}</a>
          </li>
          <li><a href="#contact" class="footer-link">Contact</a></li>
          <li>
            <a :href="careersUrl" target="_blank" rel="noopener" class="footer-link">Careers ↗</a>
          </li>
        </ul>
      </nav>

      <div class="md:col-span-2">
        <p class="label mb-5 text-fog">Follow</p>
        <ul class="space-y-2">
          <li v-for="social in socials" :key="social.label">
            <a :href="social.url" target="_blank" rel="noopener" class="footer-link">
              {{ social.label }} ↗
            </a>
          </li>
        </ul>
      </div>

      <div class="md:col-span-2">
        <p class="label mb-5 text-fog">Legal</p>
        <ul class="space-y-2">
          <li v-for="item in legal" :key="item.label">
            <a :href="item.url" target="_blank" rel="noopener" class="footer-link">
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="label flex flex-col gap-3 py-6 text-fog sm:flex-row sm:items-center sm:justify-between">
      <span>© {{ year }} Nexus Analytica LLC</span>
      <span>“Nexus Analytica” is a registered EU trademark</span>
      <a href="#top" class="text-paper transition-colors hover:text-flare">Back to top ↑</a>
    </div>

    <!-- textLength stretches the wordmark to the exact width of the page. -->
    <svg viewBox="0 0 1000 112" class="footer-word -mb-[1.2%] block w-full" aria-hidden="true">
      <text
        x="0"
        y="104"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        class="display fill-paper text-[124px]"
      >
        NEXUS ANALYTICA
      </text>
    </svg>
  </footer>
</template>

<style scoped>
.footer-link {
  font-size: 1.05rem;
  transition: color 0.3s;
}
.footer-link:hover {
  color: var(--color-flare);
}
</style>
