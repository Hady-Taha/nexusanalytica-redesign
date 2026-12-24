<script setup>
defineProps({
  href: { type: String, required: true },
  // solid | red | ink | ghost | ghost-dark (see .pill-* in style.css)
  variant: { type: String, default: 'solid' },
  external: { type: Boolean, default: false },
})
</script>

<template>
  <a
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    class="pill group"
    :class="[`pill-${variant}`, { 'pill-ghost': variant === 'ghost-dark' }]"
  >
    <!-- The label rolls up and its copy rolls in on hover. -->
    <span class="relative block overflow-hidden">
      <span class="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
        <slot />
      </span>
      <span
        class="absolute inset-0 block translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0"
        aria-hidden="true"
      >
        <slot />
      </span>
    </span>
    <svg
      viewBox="0 0 12 12"
      class="size-3 transition-transform duration-500 ease-expo group-hover:rotate-45"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      aria-hidden="true"
    >
      <path d="M2 10L10 2M3.5 2H10v6.5" />
    </svg>
  </a>
</template>
