import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './useGsap'

let lenis = null

/**
 * Starts inertia scrolling and keeps ScrollTrigger in step with it.
 * Skipped for reduced motion, where the browser's own scrolling is used.
 */
export function startLenis() {
  if (lenis || prefersReducedMotion()) return lenis

  lenis = new Lenis({ lerp: 0.1, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  return lenis
}

/** Freezes or releases page scrolling (preloader, mobile menu). */
export function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}
