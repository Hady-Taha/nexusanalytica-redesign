<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../composables/useGsap'

const dot = ref(null)
let detach = () => {}

onMounted(() => {
  // Mouse users only: no trailing dot on touch screens or with reduced motion.
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!mouse || prefersReducedMotion()) return

  gsap.set(dot.value, { xPercent: -50, yPercent: -50 })
  const moveX = gsap.quickTo(dot.value, 'x', { duration: 0.45, ease: 'power3' })
  const moveY = gsap.quickTo(dot.value, 'y', { duration: 0.45, ease: 'power3' })
  let shown = false

  const onMove = (event) => {
    moveX(event.clientX)
    moveY(event.clientY)
    if (!shown) {
      shown = true
      gsap.to(dot.value, { opacity: 1, duration: 0.3 })
    }
  }

  // The dot swells over anything clickable.
  const onOver = (event) => {
    const interactive = event.target.closest?.('a, button, [data-cursor]')
    gsap.to(dot.value, { scale: interactive ? 4 : 1, duration: 0.4, ease: 'power3.out' })
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerover', onOver, { passive: true })
  detach = () => {
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerover', onOver)
  }
})

onBeforeUnmount(() => detach())
</script>

<template>
  <div
    ref="dot"
    class="pointer-events-none fixed top-0 left-0 z-[70] size-3.5 rounded-full bg-paper opacity-0 mix-blend-difference"
    aria-hidden="true"
  />
</template>
