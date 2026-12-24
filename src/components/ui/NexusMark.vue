<script setup>
// The Nexus mark: an icosahedron seen down a three-fold axis. Six vertices land
// on a hexagon, the other six on a smaller one inside it (ratio 0.618).
const CENTER = 50
const RADIUS = 45
const ANGLES = [30, 90, 150, 210, 270, 330]

const point = (radius, degrees) => {
  const angle = (degrees * Math.PI) / 180
  return [CENTER + radius * Math.cos(angle), CENTER - radius * Math.sin(angle)]
}

const outer = ANGLES.map((angle) => point(RADIUS, angle))
const inner = ANGLES.map((angle) => point(RADIUS * 0.618, angle))

const frame = []
const web = []
ANGLES.forEach((_, i) => {
  const next = (i + 1) % 6
  const previous = (i + 5) % 6
  frame.push([outer[i], outer[next]])
  web.push(
    [inner[i], outer[i]],
    [inner[i], inner[(i + 2) % 6]],
    [inner[i], outer[next]],
    [inner[i], outer[previous]],
  )
})

const nodes = [...outer, ...inner]
</script>

<template>
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
    <line
      v-for="([a, b], i) in web"
      :key="`web-${i}`"
      :x1="a[0]"
      :y1="a[1]"
      :x2="b[0]"
      :y2="b[1]"
      stroke-width="2"
    />
    <line
      v-for="([a, b], i) in frame"
      :key="`frame-${i}`"
      :x1="a[0]"
      :y1="a[1]"
      :x2="b[0]"
      :y2="b[1]"
      stroke-width="3.4"
    />
    <circle
      v-for="([x, y], i) in nodes"
      :key="`node-${i}`"
      :cx="x"
      :cy="y"
      r="3.6"
      fill="currentColor"
      stroke="none"
    />
  </svg>
</template>
