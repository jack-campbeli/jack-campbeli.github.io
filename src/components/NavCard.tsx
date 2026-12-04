import { Link } from 'react-router-dom'
import styles from './NavCard.module.css'

type NavCardProps = {
  label: string
  description: string
} & (
  | {
      to: string
      href?: never
    }
  | {
      href: string
      to?: never
    }
)

export default function NavCard({ to, href, label, description }: NavCardProps) {
  const content = (
    <>
      <h3 className={styles.label}>
        {label}
        <svg className={styles.arrow} aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={href ? 'M6 18 18 6M7 6h11v11' : 'M4 12h15m-6-6 6 6-6 6'} />
        </svg>
      </h3>
      <span className={styles.desc}>{description}</span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={`${styles.card} section-card`} aria-label={label}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return (
    <Link to={to!} className={`${styles.card} section-card`} aria-label={label}>
      {content}
    </Link>
  )
}
