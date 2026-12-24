import { nextTick, ref } from 'vue'

const STORAGE_KEY = 'theme'
const root = document.documentElement

/**
 * 'dark' (the default) or 'light'. A saved choice is applied by the inline
 * script in index.html before first paint; the colours themselves are the
 * "Themes" block in style.css.
 */
export const theme = ref(root.dataset.theme === 'light' ? 'light' : 'dark')

function apply(next) {
  theme.value = next
  if (next === 'light') root.dataset.theme = 'light'
  else delete root.dataset.theme

  // The mobile browser bar follows the page colour.
  const pageColour = getComputedStyle(root).getPropertyValue('--color-ink').trim()
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColour)

  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Storage is blocked (private mode): the choice lasts for this visit only.
  }
}

/**
 * Switches between dark and light. Given the element that was pressed, the new
 * theme grows out of it as a circle. Browsers without view transitions, and
 * visitors who ask for reduced motion, get an instant switch.
 *
 * @param {HTMLElement} [origin]
 */
export function toggleTheme(origin) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!origin || !document.startViewTransition || reduced) {
    apply(next)
    return
  }

  const box = origin.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  const transition = document.startViewTransition(() => {
    apply(next)
    return nextTick() // components repaint in the new colours before the snapshot
  })

  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 900, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {
      // The transition was skipped (hidden tab, another one started): the theme is already applied.
    })
}
