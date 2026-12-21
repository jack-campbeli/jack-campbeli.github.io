import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import body from '../assets/pip.webp'
import eyes from '../assets/pip-eyes.webp'
import toss from '../assets/pip-cap.webp'
import usePipSneeze from './usePipSneeze'
import { preparePipCanvas } from './pipCanvas'
import styles from './Pip.module.css'

const columns = 4
const rows = 12
const poses = columns * rows
const poseDuration = 1380 / poses
const maxLag = 4 // poses, or 115 ms

export default function Pip() {
  const [greeting, setGreeting] = useState(false)
  const [sheetReady, setSheetReady] = useState(false)
  const { button, canvas, idleEyes, sneeze } = usePipSneeze()

  const flip = useRef<HTMLCanvasElement>(null)
  const source = useRef<HTMLImageElement>(null)
  const paintedDensity = useRef(0)
  const currentPose = useRef(0)

  // Keep just one tile on the canvas. Moving the full sheet during the
  // flip can stall Firefox, especially on high-density displays.
  function paintFlip(pose: number) {
    const image = source.current
    const context = flip.current?.getContext('2d')
    if (!image?.naturalWidth || image.currentSrc !== image.src || !context) {
      setSheetReady(false)
      return
    }

    if (paintedDensity.current !== window.devicePixelRatio) {
      preparePipCanvas(context, image, columns, rows)
      paintedDensity.current = window.devicePixelRatio
    }
    const { width, height } = context.canvas
    const tileWidth = image.naturalWidth / columns
    const tileHeight = image.naturalHeight / rows
    const x = Math.floor(pose / rows) * tileWidth
    const y = (pose % rows) * tileHeight
    context.clearRect(0, 0, width, height)
    context.drawImage(image, x, y, tileWidth, tileHeight, 0, 0, width, height)
    currentPose.current = pose
    if (pose === 0) button.current?.style.removeProperty('--flip-progress')
    else button.current?.style.setProperty('--flip-progress', String(pose / (poses - 1)))
    if (!sheetReady) setSheetReady(true)
  }

  // A display switch can leave the CSS viewport unchanged. Recheck on
  // the existing drift cycle as well as on resize, without polling.
  function refreshDensity() {
    if (paintedDensity.current !== window.devicePixelRatio) paintFlip(currentPose.current)
  }

  useEffect(() => {
    window.addEventListener('resize', refreshDensity)
    return () => window.removeEventListener('resize', refreshDensity)
  }, [])

  useEffect(() => {
    if (!greeting || sheetReady) return
    const blink = window.setTimeout(() => setGreeting(false), 370)
    return () => window.clearTimeout(blink)
  }, [greeting, sheetReady])

  useLayoutEffect(() => {
    if (!greeting || !sheetReady) return
    let raf: number
    const start = performance.now()

    function tick(now: number) {
      const due = Math.floor((now - start) / poseDuration)
      if (due > currentPose.current) {
        // Preserve the next pose across a brief stall. Bound the delay
        // on slower displays and after returning from a background tab.
        const pose = Math.max(currentPose.current + 1, due - maxLag)
        if (pose >= poses) {
          setGreeting(false)
          return
        }
        paintFlip(pose)
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      currentPose.current = 0
      if (flip.current) paintFlip(0)
    }
  }, [greeting, sheetReady])

  return (
    <button
      ref={button}
      type="button"
      className={styles.button}
      aria-label="Say hello to Pip"
      title="Say hello to Pip"
      data-greeting={greeting || undefined}
      data-ready={sheetReady || undefined}
      onClick={() => {
        if (greeting) return
        if (sneeze.current) {
          sneeze.current.interrupt(() => setGreeting(true))
          return
        }
        setGreeting(true)
      }}
    >
      <span className={styles.float} aria-hidden="true" onAnimationIteration={refreshDensity}>
        <span className={styles.character}>
          <img className={styles.body} src={body} alt="" draggable={false} />
          <picture hidden>
            <source media="(prefers-reduced-motion: reduce)" srcSet={body} />
            <img ref={source} src={toss} alt="" onLoad={() => paintFlip(currentPose.current)} onError={() => setSheetReady(false)} />
          </picture>
          <canvas ref={flip} className={styles.frame} />
          <span className={styles.face}>
            <span className={styles.gaze}>
              <img ref={idleEyes} className={styles.eyes} src={eyes} alt="" draggable={false} />
            </span>
          </span>
          <canvas ref={canvas} className={styles.sneeze} />
        </span>
      </span>
    </button>
  )
}
