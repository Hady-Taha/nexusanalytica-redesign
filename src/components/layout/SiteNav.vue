<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { careersUrl, nav } from '../../data/site'
import { lockScroll } from '../../composables/useLenis'
import NexusMark from '../ui/NexusMark.vue'
import ThemeToggle from '../ui/ThemeToggle.vue'

const stuck = ref(false) // past the top: the bar gets a backdrop
const hidden = ref(false) // scrolling down: the bar slides away
const open = ref(false) // mobile menu

let lastY = 0

function onScroll() {
  const y = window.scrollY
  stuck.value = y > 40
  if (y !== lastY) hidden.value = y > 600 && y > lastY
  lastY = y
}

function onKeydown(event) {
  if (event.key === 'Escape') open.value = false
}

watch(open, (isOpen) => lockScroll(isOpen))

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-expo motion-reduce:transition-none"
    :class="{ '-translate-y-full': hidden && !open }"
  >
    <div
      class="flex items-center justify-between gap-6 border-b px-5 py-4 transition-colors duration-500 md:px-10"
      :class="stuck && !open ? 'border-line/70 bg-ink/75 backdrop-blur-md' : 'border-transparent'"
    >
      <a href="#top" class="flex items-center gap-3" aria-label="Nexus Analytica, back to top">
        <NexusMark class="size-9" />
        <span class="text-[0.95rem] leading-[0.95] font-extrabold tracking-tight uppercase [font-stretch:112%]">
          Nexus<br />Analytica
        </span>
      </a>

      <nav class="hidden items-center gap-8 lg:flex" aria-label="Primary">
        <a v-for="link in nav" :key="link.href" :href="link.href" class="nav-link label">
          {{ link.label }}
        </a>
        <a :href="careersUrl" target="_blank" rel="noopener" class="nav-link label">Careers ↗</a>
      </nav>

      <div class="flex items-center gap-3">
        <ThemeToggle />
        <a href="#contact" class="pill pill-red hidden sm:inline-flex">Let's talk</a>
        <button
          type="button"
          class="flex items-center gap-3 py-2 lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <span class="label">{{ open ? 'Close' : 'Menu' }}</span>
          <span class="relative block h-3 w-7" aria-hidden="true">
            <span
              class="absolute inset-x-0 top-0 h-0.5 bg-paper transition-transform duration-500 ease-expo"
              :class="{ 'translate-y-[5px] rotate-45': open }"
            />
            <span
              class="absolute inset-x-0 bottom-0 h-0.5 bg-paper transition-transform duration-500 ease-expo"
              :class="{ '-translate-y-[5px] -rotate-45': open }"
            />
          </span>
        </button>
      </div>
    </div>

    <!-- Mobile menu: a full-screen sheet wiped in from the top, behind the bar. -->
    <div
      id="mobile-menu"
      class="menu fixed inset-0 -z-10 flex h-dvh flex-col justify-between bg-ink px-5 pt-28 pb-8 lg:hidden"
      :class="{ 'is-open': open }"
    >
      <ul>
        <li v-for="(link, index) in nav" :key="link.href" class="overflow-hidden border-b border-line">
          <a
            :href="link.href"
            class="menu-link display flex items-baseline gap-4 py-4 text-[9vw]"
            :style="{ transitionDelay: `${open ? 120 + index * 60 : 0}ms` }"
            @click="open = false"
          >
            <span class="label text-flare">0{{ index + 1 }}</span>
            {{ link.label }}
          </a>
        </li>
      </ul>
      <div class="flex items-center justify-between">
        <a :href="careersUrl" target="_blank" rel="noopener" class="label text-fog">Careers ↗</a>
        <a href="#contact" class="pill pill-red" @click="open = false">Let's talk</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav-link {
  position: relative;
  color: color-mix(in srgb, var(--color-paper) 75%, transparent);
  transition: color 0.3s;
}
.nav-link:hover {
  color: var(--color-paper);
}
.nav-link::after {
  content: '';
  position: absolute;
  inset: auto 0 -6px;
  height: 1px;
  background: var(--color-flare);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s var(--ease-expo);
}
.nav-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.menu {
  visibility: hidden;
  clip-path: inset(0 0 100% 0);
  transition:
    clip-path 0.8s var(--ease-expo),
    visibility 0s 0.8s;
}
.menu.is-open {
  visibility: visible;
  clip-path: inset(0);
  transition:
    clip-path 0.8s var(--ease-expo),
    visibility 0s;
}

.menu-link {
  transform: translateY(110%);
  transition: transform 0.8s var(--ease-expo);
}
.is-open .menu-link {
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .menu,
  .menu-link {
    transition: none;
  }
}
</style>
