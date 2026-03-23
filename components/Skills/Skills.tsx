'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Skills.module.css'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    label: 'Backend & Systems',
    skills: [
      { name: 'Java', highlight: true },
      { name: 'Spring Boot', highlight: true },
      { name: 'Apache Kafka', highlight: true },
      { name: 'Microservices', highlight: false },
      { name: 'Hibernate ORM', highlight: false },
      { name: 'RESTful APIs', highlight: false },
      { name: 'Event-Driven Systems', highlight: false },
    ],
  },
  {
    label: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', highlight: true },
      { name: 'EC2 · S3 · RDS · Lambda', highlight: false },
      { name: 'Docker', highlight: true },
      { name: 'Jenkins', highlight: false },
      { name: 'CloudWatch', highlight: false },
    ],
  },
  {
    label: 'Frontend',
    skills: [
      { name: 'Next.js', highlight: true },
      { name: 'React', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'JavaScript', highlight: false },
      { name: 'HTML5 · CSS3', highlight: false },
      { name: 'Tailwind CSS', highlight: false },
    ],
  },
  {
    label: 'Databases & Caching',
    skills: [
      { name: 'PostgreSQL', highlight: true },
      { name: 'MySQL', highlight: false },
      { name: 'Oracle SQL', highlight: false },
      { name: 'Redis', highlight: true },
    ],
  },
  {
    label: 'Data & Machine Learning',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'scikit-learn', highlight: false },
      { name: 'XGBoost', highlight: false },
      { name: 'Pandas', highlight: false },
      { name: 'Anomaly Detection', highlight: false },
      { name: 'Feature Engineering', highlight: false },
    ],
  },
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-row',
        { x: -20, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} id="skills">
      <div className={styles.sidebar}>
        <h2 className={styles.sidebarTitle}>
          Full<br /><span>Stack</span><br />Engineer.
        </h2>
        <p className={styles.sidebarDesc}>
          Backend-first. From Kafka event pipelines and Spring Boot microservices
          to React dashboards and ML inference on AWS Lambda.
        </p>
        <div className={styles.sidebarStat}>
          <span className={styles.statVal}>3+</span>
          <span className={styles.statLbl}>Years of production experience</span>
        </div>
      </div>

      <div className={styles.skillsContent}>
        <div className={styles.skillsHeader}>
          <span className={styles.sectionLabel}>Technical Skills</span>
        </div>
        {skillGroups.map((group, i) => (
          <div key={i} className={`${styles.skillRow} skill-row`}>
            <span className={styles.rowLabel}>{group.label}</span>
            <div className={styles.chips}>
              {group.skills.map(skill => (
                <span
                  key={skill.name}
                  className={`${styles.chip} ${skill.highlight ? styles.chipHighlight : ''}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
