import { Link } from 'react-router-dom'
import styles from './AboutPage.module.css'

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className={`${styles.hero} section-card`}>
        <div className={styles.photoWrap}><img src="/images/profile_photo.jpeg" alt="Jack Campbell" className={styles.photo} width="600" height="750" /></div>
        <div className={styles.copy}>
          <h1 className="page-title">Hi, I’m Jack.</h1>
          <p className={styles.lead}>My work has taken me from water and wastewater engineering workflows to healthcare analytics. In both, the first job is understanding the problem well enough to build something useful.</p>
          <p>I’m based in the San Francisco Bay Area. I studied Computer Science and Data Science at Boston University, earning my B.A. in 2023 and M.S. in 2024.</p>
          <p>At VWHousen &amp; Associates, I worked directly with civil engineers and independently built software to automate their workflows. Today, as an Associate Product Engineer at Tendo Systems, I work on distributed data processing, production integrations, and clinical data standardization.</p>
          <p>The PSI-90 integration taught me that writing code can be the straightforward part. Figuring out the state of an existing system, identifying dependencies, and working through decisions with an architect mattered just as much.</p>
          <div className={styles.actions}><Link to="/resume" className={styles.primaryLink}>View resume</Link><a href="mailto:jackwilliamleecampbell@gmail.com" className={styles.secondaryLink}>Get in touch</a></div>
        </div>
      </section>
      <section className={styles.grid}>
        <article className={`${styles.card} section-card`}><h2 className="section-heading">A creative side to the technical work</h2><p>During my BU SPARK! fellowship, I helped build <a href="https://github.com/jack-campbeli/Synth-Sense" target="_blank" rel="noopener noreferrer">Synth Sense</a>, a generative art application using computer vision and environmental APIs. I led the Scrum team and contributed to the application itself.</p><p>I also build small tools like <Link to="/apps/desktop-please">Desktop Please</Link>, a Safari extension for requesting desktop Reddit.</p></article>
        <article className={`${styles.card} section-card`}><h2 className="section-heading">Making technical ideas understandable</h2><p>As a teaching assistant for Product Management for Data Science, I helped shape a hands-on course focused on communicating with non-technical stakeholders.</p><p>That same thread runs through my engineering work: understanding someone else’s process, making technical decisions clear, and delivering software they can use.</p></article>
      </section>
    </div>
  )
}
