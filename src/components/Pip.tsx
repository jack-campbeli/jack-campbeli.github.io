import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import body from '../assets/pip.webp'
import eyes from '../assets/pip-eyes.webp'
import toss from '../assets/pip-cap.webp'
import usePipSneeze from './usePipSneeze'
import { preparePipCanvas } from './pipCanvas'
import styles from './Pip.module.css'

export default function Pip() {
  const [greeting, setGreeting] = useState(false)
  const [sheetReady, setSheetReady] = useState(false)
  const { button, canvas, idleEyes, sneeze } = usePipSneeze()

  const flip = useRef<HTMLCanvasElement>(null)
  const source = useRef<HTMLImageElement>(null)
  const paintedDensity = useRef(0)

  // Paint once per density change. CSS still advances the flip and
  // occlusion mask together, with no animation loop while Pip is idle.
  function paintFlip() {
    const image = source.current
    const context = flip.current?.getContext('2d')
    if (!image?.naturalWidth || image.currentSrc !== image.src || !context) {
      setSheetReady(false)
      return
    }
    preparePipCanvas(context, image, 4, 12)
    context.drawImage(image, 0, 0, context.canvas.width, context.canvas.height)
    paintedDensity.current = window.devicePixelRatio
    setSheetReady(true)
  }

  // A display switch can leave the CSS viewport unchanged. Recheck on
  // the existing drift cycle as well as on resize, without polling.
  function refreshDensity() {
    if (paintedDensity.current !== window.devicePixelRatio) paintFlip()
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

  function finishToss(event: AnimationEvent<HTMLSpanElement>) {
    if (event.target === event.currentTarget) setGreeting(false)
  }

  return (
    <button
      ref={button}
      type="button"
      className={styles.button}
      aria-label="Say hello to Pip"
      title="Say hello to Pip"
      data-greeting={greeting || undefined}
      data-ready={sheetReady || undefined}
      onClick={event => {
        if (greeting) return
        if (sneeze.current) {
          sneeze.current.interrupt(() => setGreeting(true))
          return
        }
        // Resolve the previous animation's removal if replay lands before
        // the browser has painted the first idle frame.
        if (sheetReady) event.currentTarget.getAnimations({ subtree: true })
        setGreeting(true)
      }}
    >
      <span className={styles.float} aria-hidden="true" onAnimationIteration={refreshDensity}>
        <span className={styles.character}>
          <img className={styles.body} src={body} alt="" draggable={false} />
          <picture hidden>
            <source media="(prefers-reduced-motion: reduce)" srcSet={body} />
            <img ref={source} src={toss} alt="" onLoad={paintFlip} onError={() => setSheetReady(false)} />
          </picture>
          <span className={styles.frame}>
            <span className={styles.columns} onAnimationEnd={finishToss}>
              <canvas ref={flip} className={styles.sheet} />
            </span>
          </span>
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
