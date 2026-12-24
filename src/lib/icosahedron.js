// Geometry behind the Nexus mark: an icosahedron seen down one of its three-fold
// axes, which is exactly the hexagon-with-a-star outline of the logo.

const PHI = (1 + Math.sqrt(5)) / 2

function normalize([x, y, z]) {
  const length = Math.hypot(x, y, z)
  return [x / length, y / length, z / length]
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
const keyOf = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`)

// Basis that turns the (1, 1, 1) axis towards the viewer: the logo pose.
const U = normalize([1, -1, 0])
const V = normalize([1, 1, -2])
const W = normalize([1, 1, 1])

const raw = []
for (const a of [-1, 1]) {
  for (const b of [-PHI, PHI]) raw.push([0, a, b], [a, b, 0], [b, 0, a])
}

/** 12 unit-length vertices, already rotated into the logo pose. */
export const vertices = raw.map(normalize).map((p) => [dot(p, U), dot(p, V), dot(p, W)])

const EDGE_LENGTH = 2 / Math.hypot(1, PHI)

/** 30 edges as pairs of vertex indices. */
export const edges = []
for (let i = 0; i < vertices.length; i++) {
  for (let j = i + 1; j < vertices.length; j++) {
    if (Math.abs(distance(vertices[i], vertices[j]) - EDGE_LENGTH) < 1e-6) edges.push([i, j])
  }
}

const linked = new Set(edges.map(([a, b]) => keyOf(a, b)))

/** 20 triangular faces as triples of vertex indices. */
export const faces = []
for (let i = 0; i < vertices.length; i++) {
  for (let j = i + 1; j < vertices.length; j++) {
    for (let k = j + 1; k < vertices.length; k++) {
      if (linked.has(keyOf(i, j)) && linked.has(keyOf(j, k)) && linked.has(keyOf(i, k))) {
        faces.push([i, j, k])
      }
    }
  }
}

/** For every vertex, the five vertices it shares an edge with. */
export const neighbours = vertices.map((_, index) =>
  edges.filter((edge) => edge.includes(index)).map(([a, b]) => (a === index ? b : a)),
)

/** The icosahedron with every face split in four: a 42-point geodesic sphere. */
export function geodesic() {
  const points = vertices.map((p) => [...p])
  const midpoints = new Map()
  const lines = new Map()

  const midpoint = (a, b) => {
    const key = keyOf(a, b)
    if (!midpoints.has(key)) {
      const [p, q] = [points[a], points[b]]
      points.push(normalize([p[0] + q[0], p[1] + q[1], p[2] + q[2]]))
      midpoints.set(key, points.length - 1)
    }
    return midpoints.get(key)
  }
  const link = (a, b) => lines.set(keyOf(a, b), [a, b])

  for (const [a, b, c] of faces) {
    const ab = midpoint(a, b)
    const bc = midpoint(b, c)
    const ca = midpoint(c, a)
    link(a, ab), link(ab, b), link(b, bc), link(bc, c), link(c, ca), link(ca, a)
    link(ab, bc), link(bc, ca), link(ca, ab)
  }

  return { vertices: points, edges: [...lines.values()] }
}
