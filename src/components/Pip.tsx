import { useEffect, useState, type AnimationEvent } from 'react'
import body from '../assets/pip.webp'
import eyes from '../assets/pip-eyes.webp'
import toss from '../assets/pip-cap.webp'
import styles from './Pip.module.css'

export default function Pip() {
  const [greeting, setGreeting] = useState(false)
  const [sheetReady, setSheetReady] = useState(false)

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
      type="button"
      className={styles.button}
      aria-label="Say hello to Pip"
      title="Say hello to Pip"
      data-greeting={greeting || undefined}
      data-ready={sheetReady || undefined}
      onClick={() => setGreeting(true)}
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
              <img className={styles.eyes} src={eyes} alt="" draggable={false} />
            </span>
          </span>
        </span>
      </span>
    </button>
  )
}
