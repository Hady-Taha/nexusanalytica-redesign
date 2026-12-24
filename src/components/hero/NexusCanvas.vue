<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { prefersReducedMotion } from '../../composables/useGsap'
import { theme } from '../../composables/useTheme'
import { edges, geodesic, neighbours, vertices } from '../../lib/icosahedron'

// The living logo: the Nexus icosahedron turning in space inside a geodesic
// shell, with current running along its edges. Drawn on a 2D canvas.

// Colours per theme, as "r, g, b". On dark the current is added light
// ('lighter'); on paper that would vanish, so there it is drawn as red ink.
const PALETTES = {
  dark: { line: '242, 238, 231', current: '255, 68, 51', spark: '255, 214, 190', heat: 0.34, blend: 'lighter' },
  light: { line: '7, 7, 8', current: '213, 10, 24', spark: '213, 10, 24', heat: 0.13, blend: 'source-over' },
}
const RED = '213, 10, 24'
const CAMERA = 4.6 // camera distance, in sphere radii
const SHELL = 1.72 // radius of the outer geodesic shell

const canvas = ref(null)

/**
 * Values the hero animates from outside:
 * reveal 0..1 draws the wireframe in, spin adds rotation (radians),
 * zoom scales the object, dim fades the whole scene.
 */
const state = { reveal: 1, spin: 0, zoom: 1, dim: 1 }
defineExpose({ state })

const shell = geodesic()

const randomOnSphere = () => {
  const z = Math.random() * 2 - 1
  const angle = Math.random() * Math.PI * 2
  const flat = Math.sqrt(1 - z * z)
  return [flat * Math.cos(angle), flat * Math.sin(angle), z]
}

const dust = Array.from({ length: 120 }, () => ({
  point: randomOnSphere(),
  radius: 2.1 + Math.random() * 2.2,
  size: 0.5 + Math.random() * 1.3,
}))

const pulses = Array.from({ length: 8 }, (_, index) => {
  const from = index % vertices.length
  return { from, to: neighbours[from][index % 5], progress: Math.random(), speed: 0.45 + Math.random() * 0.6 }
})

const pointer = { x: 0, y: 0 }
const eased = { x: 0, y: 0 }

let context = null
let width = 0
let height = 0
let ratio = 1
let frame = 0
let lastTime = 0
let turn = 0
let onScreen = true
let animated = false
let observers = []

function rotate([x, y, z], pitch, yaw) {
  const cosYaw = Math.cos(yaw)
  const sinYaw = Math.sin(yaw)
  const x1 = x * cosYaw + z * sinYaw
  const z1 = -x * sinYaw + z * cosYaw
  const cosPitch = Math.cos(pitch)
  const sinPitch = Math.sin(pitch)
  return [x1, y * cosPitch - z1 * sinPitch, y * sinPitch + z1 * cosPitch]
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

function draw(time) {
  const delta = Math.min((time - lastTime) / 1000 || 0, 0.05)
  lastTime = time
  turn += delta * 0.16
  eased.x += (pointer.x - eased.x) * 0.05
  eased.y += (pointer.y - eased.y) * 0.05

  // Zero rotation is the logo pose, which is what a static frame shows.
  const yaw = turn + state.spin + eased.x * 0.5
  const pitch = Math.sin(time * 0.00022) * 0.14 + eased.y * 0.35 + state.spin * 0.3

  const wide = width >= 1024
  const centerX = width * (wide ? 0.71 : 0.5)
  const centerY = height * (wide ? 0.47 : 0.33)
  const unit = Math.min(width, height) * (wide ? 0.25 : 0.2) * state.zoom
  const reveal = state.reveal
  const colors = PALETTES[theme.value]

  // 3D point (already rotated) to screen: [x, y, depth 0 (back) .. 1 (front), scale]
  const project = (point, radius) => {
    const scale = CAMERA / (CAMERA - point[2] * radius)
    return [
      centerX + point[0] * radius * unit * scale,
      centerY - point[1] * radius * unit * scale,
      (point[2] + 1) / 2,
      scale,
    ]
  }

  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, width, height)
  context.globalAlpha = state.dim
  context.globalCompositeOperation = 'source-over'
  context.lineCap = 'round'

  // Heat behind the object.
  const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, unit * 3)
  glow.addColorStop(0, `rgba(${RED}, ${colors.heat * reveal})`)
  glow.addColorStop(0.4, `rgba(${RED}, ${colors.heat * 0.3 * reveal})`)
  glow.addColorStop(1, `rgba(${RED}, 0)`)
  context.fillStyle = glow
  context.fillRect(0, 0, width, height)

  // Dust drifting at half the rotation speed, for depth.
  for (const mote of dust) {
    const [x, y, depth] = project(rotate(mote.point, pitch * 0.5, yaw * 0.5), mote.radius)
    context.fillStyle = `rgba(${colors.line}, ${(0.1 + depth * 0.45) * reveal})`
    context.beginPath()
    context.arc(x, y, mote.size * (0.6 + depth), 0, Math.PI * 2)
    context.fill()
  }

  // Outer shell, turning the other way.
  const shellPoints = shell.vertices.map((point) => project(rotate(point, pitch, -yaw * 0.55), SHELL))
  context.lineWidth = 1
  for (const [a, b] of shell.edges) {
    const depth = (shellPoints[a][2] + shellPoints[b][2]) / 2
    context.strokeStyle = `rgba(${colors.line}, ${(0.03 + depth * depth * 0.17) * reveal})`
    context.beginPath()
    context.moveTo(shellPoints[a][0], shellPoints[a][1])
    context.lineTo(shellPoints[b][0], shellPoints[b][1])
    context.stroke()
  }
  for (const [x, y, depth] of shellPoints) {
    context.fillStyle = `rgba(${colors.line}, ${(0.08 + depth * 0.4) * reveal})`
    context.beginPath()
    context.arc(x, y, 1 + depth * 1.2, 0, Math.PI * 2)
    context.fill()
  }

  // The icosahedron itself, far edges first.
  const core = vertices.map((point) => rotate(point, pitch, yaw))
  const corePoints = core.map((point) => project(point, 1))
  const sorted = edges
    .map(([a, b]) => ({ a, b, depth: (corePoints[a][2] + corePoints[b][2]) / 2 }))
    .sort((first, second) => first.depth - second.depth)

  for (const { a, b, depth } of sorted) {
    const [startX, startY] = corePoints[a]
    const endX = startX + (corePoints[b][0] - startX) * reveal
    const endY = startY + (corePoints[b][1] - startY) * reveal
    context.strokeStyle = `rgba(${colors.line}, ${0.16 + Math.pow(depth, 1.6) * 0.84})`
    context.lineWidth = 0.8 + depth * 1.6
    context.beginPath()
    context.moveTo(startX, startY)
    context.lineTo(endX, endY)
    context.stroke()
  }

  // Current running from node to node.
  context.globalCompositeOperation = colors.blend
  for (const pulse of pulses) {
    pulse.progress += delta * pulse.speed
    if (pulse.progress >= 1) {
      const options = neighbours[pulse.to].filter((index) => index !== pulse.from)
      pulse.from = pulse.to
      pulse.to = options[Math.floor(Math.random() * options.length)]
      pulse.progress = 0
    }
    const head = project(mix(core[pulse.from], core[pulse.to], pulse.progress), 1)
    const tail = project(mix(core[pulse.from], core[pulse.to], Math.max(0, pulse.progress - 0.4)), 1)
    const strength = (0.35 + head[2] * 0.65) * reveal

    const trail = context.createLinearGradient(tail[0], tail[1], head[0], head[1])
    trail.addColorStop(0, `rgba(${colors.current}, 0)`)
    trail.addColorStop(1, `rgba(${colors.current}, ${strength})`)
    context.strokeStyle = trail
    context.lineWidth = 2 + head[2] * 2
    context.beginPath()
    context.moveTo(tail[0], tail[1])
    context.lineTo(head[0], head[1])
    context.stroke()

    const size = 10 + head[2] * 16
    const spark = context.createRadialGradient(head[0], head[1], 0, head[0], head[1], size)
    spark.addColorStop(0, `rgba(${colors.spark}, ${strength})`)
    spark.addColorStop(0.25, `rgba(${colors.current}, ${strength * 0.7})`)
    spark.addColorStop(1, `rgba(${colors.current}, 0)`)
    context.fillStyle = spark
    context.fillRect(head[0] - size, head[1] - size, size * 2, size * 2)
  }
  context.globalCompositeOperation = 'source-over'

  // Nodes on top.
  for (const [x, y, depth] of corePoints) {
    context.fillStyle = `rgba(${colors.line}, ${0.3 + depth * 0.7})`
    context.beginPath()
    context.arc(x, y, (1.8 + depth * 3.4) * reveal, 0, Math.PI * 2)
    context.fill()
  }

  context.globalAlpha = 1
}

function loop(time) {
  draw(time)
  frame = requestAnimationFrame(loop)
}

function play() {
  cancelAnimationFrame(frame)
  if (animated && onScreen) frame = requestAnimationFrame(loop)
}

function resize() {
  const element = canvas.value
  ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = element.clientWidth
  height = element.clientHeight
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  if (!animated) draw(0)
}

// While the loop is not running (off screen, or reduced motion) a theme switch
// still has to repaint the frame that is showing.
watch(theme, () => {
  if (context && !(animated && onScreen)) draw(lastTime)
})

function onPointerMove(event) {
  pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
  pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
}

onMounted(() => {
  context = canvas.value.getContext('2d')
  animated = !prefersReducedMotion()

  const resizer = new ResizeObserver(resize)
  resizer.observe(canvas.value)
  resize()

  // Only burn frames while the hero is actually on screen.
  const watcher = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    play()
  })
  watcher.observe(canvas.value)
  observers = [resizer, watcher]

  if (animated && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
  }
  play()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observers.forEach((observer) => observer.disconnect())
  window.removeEventListener('pointermove', onPointerMove)
})
</script>

<template>
  <canvas ref="canvas" class="block size-full" aria-hidden="true" />
</template>
