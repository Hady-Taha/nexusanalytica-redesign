import { onBeforeUnmount, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const QUERIES = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 1024px)',
  // Matches the `tall:` variant in style.css.
  tall: '(min-width: 1024px) and (min-height: 700px)',
}

/**
 * Headline reveal: each line slides up out of its own mask the first time the
 * element scrolls into view. Lines are re-measured when fonts load or the
 * layout width changes.
 */
function revealLines(targets, vars = {}) {
  gsap.utils.toArray(targets).forEach((element) => {
    SplitText.create(element, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (split) =>
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.08,
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          ...vars,
        }),
    })
  })
}

/** Fades elements up, staggered per group, the first time they enter the viewport. */
function revealUp(targets, vars = {}) {
  const items = gsap.utils.toArray(targets)
  if (!items.length) return

  gsap.set(items, { opacity: 0, y: 40 })
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        ...vars,
      }),
  })
}

/**
 * Runs `setup` once the component is mounted and cleans up after it.
 *
 * - Selector strings used inside `setup` only match elements inside `scope`.
 * - Every tween, ScrollTrigger and SplitText created inside `setup` is reverted
 *   when the component unmounts, and `setup` runs again when the layout crosses
 *   a breakpoint (`desktop` and `tall` tell you which side you are on).
 * - Nothing runs for visitors who ask for reduced motion, so write animations
 *   with `from` / `fromTo`: the markup's normal state is then the fallback.
 *
 * @param {import('vue').Ref<HTMLElement | null>} scope template ref of the component root
 * @param {(tools: object) => void} setup
 */
export function useGsap(scope, setup) {
  let media

  onMounted(() => {
    media = gsap.matchMedia(scope.value)
    media.add(QUERIES, (context) => {
      if (!context.conditions.motion) return
      // A function returned by `setup` runs as extra cleanup on revert.
      return setup({
        gsap,
        ScrollTrigger,
        SplitText,
        desktop: context.conditions.desktop,
        tall: context.conditions.tall,
        revealLines,
        revealUp,
      })
    })
  })

  onBeforeUnmount(() => media?.revert())
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
