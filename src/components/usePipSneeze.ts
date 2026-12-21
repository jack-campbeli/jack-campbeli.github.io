import { useEffect, useRef } from 'react'
import sheet from '../assets/pip-sneeze.webp'

type Playback = {
  interrupt: (greet: () => void) => void
  cancel: () => void
}

type Release = {
  time: number
  from: number
  to: number
  drift: number
  greet: () => void
}

const columns = 16
const rows = 13
const lastFrame = columns * rows - 1
const activity = ['pointerdown', 'pointermove', 'keydown', 'click', 'scroll', 'wheel']

// Release a held breath backwards. Once the cap is loose, finish the
// catch instead. The toss always starts with one cap seated on Pip.
function releaseRange(frame: number) {
  if (frame < 25) return [frame, 0]
  if (frame < 50) return [frame, 42]
  if (frame < 99) return [Math.min(frame, 76), 50]
  if (frame < 106) return [frame, 100]
  if (frame < 140) return [frame, 140]
  if (frame < 180) return [frame, 155]
  return [frame, lastFrame]
}

function play(
  button: HTMLButtonElement,
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  done: () => void,
): Playback {
  const tileWidth = image.naturalWidth / columns
  const tileHeight = image.naturalHeight / rows
  // Keep the full tile at 2x and above. Firefox filters the canvas again
  // when compositing Pip's rotation. At 1x, halve it to smooth the outline.
  const scale = Math.min(1, window.devicePixelRatio / 2)
  const width = Math.round(tileWidth * scale)
  const height = Math.round(tileHeight * scale)
  context.canvas.width = width
  context.canvas.height = height
  context.imageSmoothingQuality = 'high'
  const start = performance.now()
  let raf = 0
  let frame = -1
  let drift = 1
  let release: Release | undefined

  function finish() {
    cancelAnimationFrame(raf)
    delete button.dataset.sneezing
    button.style.removeProperty('--pip-drift')
    done()
    release?.greet()
  }

  function tick(now: number) {
    const previous = frame
    if (release) {
      const t = (performance.now() - release.time) / 90
      if (t >= 1) return finish()
      frame = Math.round(release.from + (release.to - release.from) * t)
      drift = release.drift + (1 - release.drift) * t
    } else {
      const pose = Math.max(0, now - start) * 60 / 1000
      if (pose > lastFrame) return finish()
      frame = Math.round(pose)
      // Ease the live float out and back in without restarting its clock.
      const t = Math.min(pose, lastFrame - pose, 22) / 22
      drift = 1 - t * t * (3 - 2 * t)
    }

    if (frame !== previous) {
      const x = (frame % columns) * tileWidth
      const y = Math.floor(frame / columns) * tileHeight
      context.clearRect(0, 0, width, height)
      context.drawImage(image, x, y, tileWidth, tileHeight, 0, 0, width, height)
    }
    button.style.setProperty('--pip-drift', String(drift))
    raf = requestAnimationFrame(tick)
  }

  tick(start)
  button.dataset.sneezing = 'true'
  return {
    cancel: finish,
    interrupt(greet) {
      if (release) return
      const [from, to] = releaseRange(frame)
      release = { time: performance.now(), from, to, drift, greet }
      if (drift > 0.9) finish()
    },
  }
}

export default function usePipSneeze() {
  const button = useRef<HTMLButtonElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const idleEyes = useRef<HTMLImageElement>(null)
  const sneeze = useRef<Playback | null>(null)

  useEffect(() => {
    const target = button.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let timer = 0
    let cooldown = 0

    function eligible() {
      return visible && !document.hidden && !motion.matches
    }

    function schedule(repeat = false) {
      window.clearTimeout(timer)
      timer = 0
      if (!eligible() || sneeze.current) return
      const quiet = repeat ? 60000 + Math.random() * 40000 : 20000 + Math.random() * 20000
      timer = window.setTimeout(start, Math.max(quiet, cooldown - performance.now()))
    }

    async function start() {
      // Activity or a visibility change can invalidate a slow download.
      const pending = timer
      const image = new Image()
      image.src = sheet
      try {
        await image.decode()
      } catch {
        // The normal idle and click animation work independently.
        return
      }
      if (pending !== timer || !eligible() || target.dataset.greeting) return
      const blink = idleEyes.current?.getAnimations()[0]?.effect?.getComputedTiming().progress
      if (blink != null && blink >= 0.58 && blink < 0.61) {
        timer = window.setTimeout(start, 220)
        return
      }
      const context = canvas.current?.getContext('2d')
      if (!context) return
      sneeze.current = play(target, context, image, () => {
        sneeze.current = null
        cooldown = performance.now() + 30000
        schedule(true)
      })
    }

    function reset() {
      if (!eligible()) sneeze.current?.cancel()
      schedule()
    }

    // Leave room above the button for the full flight of the cap.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 1
      reset()
    }, { threshold: 1, rootMargin: '-22px 0px 0px' })
    observer.observe(target)
    document.addEventListener('visibilitychange', reset)
    motion.addEventListener('change', reset)
    for (const name of activity) window.addEventListener(name, reset, { passive: true, capture: true })
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', reset)
      motion.removeEventListener('change', reset)
      for (const name of activity) window.removeEventListener(name, reset, true)
      visible = false
      reset()
    }
  }, [])

  return { button, canvas, idleEyes, sneeze }
}
