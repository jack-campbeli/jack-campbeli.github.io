import { Link } from 'react-router-dom'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className="page-shell">
      <section className={`${styles.hero} section-card`}>
        <div>
          <h1 className={styles.title}>Hi, I’m Jack.<br />I turn complex data into working software.</h1>
          <p className={styles.intro}>I’m a Bay Area engineer at Tendo Systems, building healthcare data pipelines and taking analytics features into production. Before that, I built tools that helped civil engineers turn weeks of work into days.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#selected-work">Explore my work</a>
            <Link to="/resume" className={styles.secondary}>Resume &amp; experience</Link>
          </div>
        </div>
        <figure className={styles.portrait}>
          <img src="/images/profile_photo.jpeg" alt="Jack Campbell" width="600" height="750" />
          <figcaption>Jack Campbell<br /><span>Software &amp; data engineering · Bay Area</span></figcaption>
        </figure>
      </section>

      <section id="selected-work" className={styles.work}>
        <div className={styles.sectionIntro}>
          <h2>From an idea to production.</h2>
          <p>Three projects at Tendo, and three different kinds of ownership: integrating an existing system, delivering alongside a team, and designing a new foundation.</p>
        </div>
        <article className={`${styles.case} section-card`}>
          <div><p className={styles.context}>Tendo Systems · Production integration</p><h3>Making patient safety analytics a product feature</h3></div>
          <div><p>I owned the production integration of an existing PSI-90 calculator into Tendo’s healthcare analytics pipeline. PSI-90 is a composite patient safety measure.</p><p>The difficult part was working out what was ready, what was missing, and how the pieces should fit. I identified gaps, worked with our senior architect to resolve dependencies, and drove implementation, validation, and release.</p><p className={styles.takeaway}>My contribution: taking an existing calculator into production as a usable analytics capability.</p></div>
        </article>
        <article className={`${styles.case} section-card`}>
          <div><p className={styles.context}>Tendo Systems · Collaborative delivery</p><h3>A new CMS analytics pipeline in one month</h3></div>
          <div><p>I co-developed a greenfield healthcare analytics pipeline in a month, bringing a long-planned product initiative into delivery.</p><p>My responsibility was core distributed processing: patient risk-factor analysis, clinical evidence generation, and scoring and prioritization of documentation improvement opportunities.</p><p className={styles.takeaway}>My contribution: independently implementing substantial processing stages within a shared delivery effort.</p></div>
        </article>
        <article className={`${styles.case} section-card`}>
          <div><p className={styles.context}>Tendo Systems · Independent system design</p><h3>Different hospitals. Data that can work together.</h3></div>
          <div><p>Clinical measurements arrive in different forms across hospital systems. Downstream analytics need a consistent foundation without losing the meaning of the original data.</p><p>I independently designed and built an end-to-end clinical observations ingestion pipeline and an extensible standardization framework, with architectural review. The work made observations available for downstream processing while preserving source data and transformation traceability.</p><p className={styles.takeaway}>My contribution: a reusable foundation for standardizing more clinical measurements over time.</p></div>
        </article>
        <p className={styles.tools}>Working with Python, PySpark, Databricks, SQL, and AWS.</p>
      </section>

      <section className={`${styles.career} section-card`}>
        <h2>How I got here</h2>
        <div>
          <article><span>2025–present</span><h3>Healthcare data at Tendo</h3><p>Associate Product Engineer, formerly Associate Software Engineer. Building on a progression from implementation to feature ownership and independent design.</p></article>
          <article><span>2024–2025</span><h3>Software for civil engineers</h3><p>At VWHousen &amp; Associates, I independently designed, built, and deployed automation for municipal water and wastewater engineering. Working directly with civil engineers meant understanding their process before deciding what to automate.</p></article>
          <article><span>2023–2024</span><h3>Computer science, then data science</h3><p>A B.A. in Computer Science and M.S. in Data Science at Boston University, alongside work as a teaching assistant for Product Management for Data Science.</p></article>
          <Link to="/resume">Full experience and education</Link>
        </div>
      </section>

      <section className={styles.other}>
        <h2>A few other things I’ve made</h2>
        <div className={styles.otherGrid}>
          <article className="section-card"><h3><Link to="/apps/desktop-please">Desktop Please</Link></h3><p>A small Safari extension for requesting desktop Reddit. Setup, support, and privacy information live here.</p></article>
          <article className="section-card"><h3><a href="https://github.com/jack-campbeli/Synth-Sense" target="_blank" rel="noopener noreferrer">Synth Sense</a></h3><p>A BU SPARK! team project combining computer vision, environmental APIs, and generative art. I led the Scrum team and contributed to development.</p></article>
          <article className="section-card"><h3><a href="https://github.com/jack-campbeli/DoD-ds701" target="_blank" rel="noopener noreferrer">Following federal spending</a></h3><p>University research exploring defense budgets and contracts through the USASpending.gov API.</p></article>
        </div>
      </section>
      <section className={`${styles.close} section-card`}><h2>Let’s talk software, data,<br />or a process worth improving.</h2><a href="mailto:jackwilliamleecampbell@gmail.com">Email me</a><Link to="/about">More about me</Link></section>
    </div>
  )
}
