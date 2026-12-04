import { useEffect, useRef, useState } from 'react'
import body from '../assets/pip.webp'
import eyes from '../assets/pip-eyes.webp'
import styles from './Pip.module.css'

export default function Pip() {
  const [greeting, setGreeting] = useState(false)
  const greetingTimer = useRef<number>()

  useEffect(() => () => window.clearTimeout(greetingTimer.current), [])

  function sayHello() {
    if (greetingTimer.current !== undefined) return
    setGreeting(true)
    greetingTimer.current = window.setTimeout(() => {
      greetingTimer.current = undefined
      setGreeting(false)
    }, 1000)
  }

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Say hello to Pip"
      title="Say hello to Pip"
      data-greeting={greeting || undefined}
      onClick={sayHello}
    >
      <span className={styles.float} aria-hidden="true">
        <span className={styles.character}>
          <img className={styles.body} src={body} alt="" draggable={false} />
          <span className={styles.gaze}>
            <img className={styles.eyes} src={eyes} alt="" draggable={false} />
          </span>
        </span>
      </span>
    </button>
  )
}
