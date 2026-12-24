// Lets the preloader tell the rest of the page when it is out of the way,
// so the hero's entrance starts as the curtain lifts instead of behind it.

let done = false
const waiting = []

/** Runs `callback` when the preloader has finished (immediately if it already has). */
export function onIntro(callback) {
  if (done) callback()
  else waiting.push(callback)
}

export function finishIntro() {
  if (done) return
  done = true
  waiting.splice(0).forEach((callback) => callback())
}
