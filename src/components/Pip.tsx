import { useEffect, useState, type AnimationEvent } from 'react'
import body from '../assets/pip.webp'
import eyes from '../assets/pip-eyes.webp'
import toss from '../assets/pip-cap.webp'
import usePipSneeze from './usePipSneeze'
import styles from './Pip.module.css'

export default function Pip() {
  const [greeting, setGreeting] = useState(false)
  const [sheetReady, setSheetReady] = useState(false)
  const { button, canvas, idleEyes, sneeze } = usePipSneeze()

  useEffect(() => {
    if (!greeting || sheetReady) return
    const blink = window.setTimeout(() => setGreeting(false), 370)
    return () => window.clearTimeout(blink)
  }, [greeting, sheetReady])

  function finishToss(event: AnimationEvent<HTMLPictureElement>) {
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
      <span className={styles.float} aria-hidden="true">
        <span className={styles.character}>
          <img className={styles.body} src={body} alt="" draggable={false} />
          <span className={styles.frame}>
            <picture className={styles.columns} onAnimationEnd={finishToss}>
              <source media="(prefers-reduced-motion: reduce)" srcSet={body} />
              <img
                className={styles.sheet}
                src={toss}
                alt=""
                draggable={false}
                onLoad={({ currentTarget }) => setSheetReady(currentTarget.currentSrc === currentTarget.src)}
                onError={() => setSheetReady(false)}
              />
            </picture>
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
