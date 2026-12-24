# Nexus Analytica — website redesign

A redesign of [nexusanalytica.com](https://nexusanalytica.com/) as one long, animated page.
Built with Vue 3, Vite, Tailwind CSS 4 and GSAP (ScrollTrigger + SplitText), with Lenis for
smooth scrolling.

**Live preview:** https://hady-taha.github.io/nexusanalytica-redesign/

This is a preview build. It carries a `noindex` tag so it stays out of search results, and the
detail pages (single projects, news articles, product pages, legal pages) still link to the
current site.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # serve the build locally
```

Node 20.19+ or 22.12+ is required (Vite 8).

## Where things are

```
src/
  data/site.js        all text and links: nav, topics, products, stories, partners, news, offices
  data/glyphs.js      the nine line drawings used in the expertise cards
  style.css           design tokens (@theme), type utilities, buttons, film grain
  App.vue             page order
  components/
    hero/             headline and the animated 3D mark (canvas)
    sections/         one file per section of the page
    layout/           nav, footer, preloader, cursor
    ui/               shared pieces: section header, pill link, marquee, logo mark
    mocks/            product illustrations (drawn in code, not real data)
  composables/
    useGsap.js        scoped GSAP setup with automatic cleanup
    useLenis.js       smooth scrolling, wired to ScrollTrigger
```

### Changing content

Edit `src/data/site.js`. Sections read everything from there, so no markup changes are needed to
add a story, a partner or a news item.

### Contact form

The form has no backend yet. Until one is set it tells the visitor to use phone or the current
site instead of pretending to send. To connect it, put a URL that accepts a JSON `POST` in
`contact.formEndpoint` in `src/data/site.js`.

### Adding an animation

```vue
<script setup>
import { ref } from 'vue'
import { useGsap } from '../../composables/useGsap'

const root = ref(null)

useGsap(root, ({ gsap, desktop, revealLines, revealUp }) => {
  revealLines('.title') // lines rise in when scrolled into view
  revealUp('.card') // items fade up in batches
  if (desktop) gsap.to('.thing', { x: 200, scrollTrigger: { trigger: '.thing', scrub: true } })
})
</script>
```

Selectors are scoped to `root`, everything is reverted when the component unmounts, and nothing
runs for visitors who ask for reduced motion: they get the plain layout.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). Asset paths are relative (`base: './'` in `vite.config.js`), so
the same build also works at a domain root.

Before this replaces the live site, remove the `robots` meta tag in `index.html`.

## Notes

- No photos or logo files were copied from the current site. The mark is redrawn as SVG and
  partners are set as names.
- Fonts are Archivo and JetBrains Mono, bundled through Fontsource (SIL Open Font License).
