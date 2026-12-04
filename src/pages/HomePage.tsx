import { Link } from 'react-router-dom'
import NavCard from '../components/NavCard'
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
          <h2>Selected work at Tendo</h2>
          <p>I build the data pipelines behind Tendo’s healthcare analytics, from bringing new measures into the product to making hospital data usable across systems.</p>
        </div>

        <div className={`${styles.caseList} section-card`}>
          <article className={styles.case}>
            <div>
              <p className={styles.context}>Patient safety</p>
              <h3>Bringing PSI-90 into production</h3>
            </div>
            <div>
              <p>I led the integration of an existing calculator for PSI-90, a measure that combines several indicators of hospital patient safety, into Tendo’s analytics pipeline.</p>
              <p>I identified what the calculator still needed before it could run in the pipeline, worked with our senior architect to close those gaps, and led the implementation, testing, and release.</p>
            </div>
          </article>

          <article className={styles.case}>
            <div>
              <p className={styles.context}>Clinical documentation</p>
              <h3>Building a CMS analytics pipeline in one month</h3>
            </div>
            <div>
              <p>Our team built a new healthcare analytics pipeline in a month to help prioritize cases where clinical documentation could be improved.</p>
              <p>I built core processing stages that analyze patient risk factors, gather the supporting clinical evidence, and score which cases to review first.</p>
            </div>
          </article>

          <article className={styles.case}>
            <div>
              <p className={styles.context}>Hospital data</p>
              <h3>Standardizing clinical measurements across hospitals</h3>
            </div>
            <div>
              <p>Hospitals record clinical measurements in different formats, which makes them hard to use together. I independently designed and built a pipeline to bring those observations into Tendo and standardize them for analysis.</p>
              <p>The framework keeps the original values and records how they were transformed. It also gives us a way to add new measurement types over time.</p>
            </div>
          </article>
        </div>

        <p className={styles.tools}>Tools I used across these projects include Python, PySpark, Databricks, SQL, and AWS.</p>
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

      <section id="other-projects" className={styles.other}>
        <h2>A few other things I’ve made</h2>
        <div className={styles.otherGrid}>
          <NavCard
            to="/apps/desktop-please"
            label="Desktop Please"
            description="A Safari extension I built to request the desktop version of Reddit on iPhone and iPad."
          />
          <NavCard
            href="https://github.com/jack-campbeli/Synth-Sense"
            label="Synth Sense"
            description="At BU SPARK!, I led the Scrum team and helped build an app that turns computer vision and environmental data into generative art."
          />
          <NavCard
            href="https://github.com/jack-campbeli/DoD-ds701"
            label="Following federal spending"
            description="I used public spending data to explore how defense budgets changed over time and where the largest contracts went."
          />
        </div>
      </section>

      <section className={styles.close}>
        <div>
          <h2>Thanks for stopping by.</h2>
          <p>If one of these projects reminds you of something you’re working on, I’d love to hear about it.</p>
        </div>
        <div className={styles.contactLinks}>
          <a className={styles.primary} href="mailto:jackwilliamleecampbell@gmail.com">Say hello by email</a>
          <Link to="/about">More about me</Link>
        </div>
      </section>
    </div>
  )
}
