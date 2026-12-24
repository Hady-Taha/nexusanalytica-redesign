<script setup>
import { startLenis } from './composables/useLenis'
import HeroSection from './components/hero/HeroSection.vue'
import CursorFollower from './components/layout/CursorFollower.vue'
import PagePreloader from './components/layout/PagePreloader.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import SiteNav from './components/layout/SiteNav.vue'
import AboutSection from './components/sections/AboutSection.vue'
import CommitmentsSection from './components/sections/CommitmentsSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import ExpertiseSection from './components/sections/ExpertiseSection.vue'
import FocusBand from './components/sections/FocusBand.vue'
import NewsSection from './components/sections/NewsSection.vue'
import PartnersSection from './components/sections/PartnersSection.vue'
import ProductsSection from './components/sections/ProductsSection.vue'
import StoriesSection from './components/sections/StoriesSection.vue'

// Started before any section mounts, so the preloader can hold the scroll.
startLenis()
</script>

<template>
  <SiteNav />

  <!-- Keep sections in page order: ScrollTrigger measures them in the order they mount. -->
  <main>
    <HeroSection />
    <FocusBand />
    <AboutSection />
    <ExpertiseSection />
    <ProductsSection />
    <StoriesSection />
    <PartnersSection />
    <NewsSection />
    <CommitmentsSection />
    <ContactSection />
  </main>

  <SiteFooter />

  <div class="grain" aria-hidden="true" />
  <CursorFollower />
  <PagePreloader />
</template>
