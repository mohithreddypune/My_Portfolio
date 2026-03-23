'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Experience.module.css'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    company: 'Morgan Stanley',
    role: 'Software Engineer',
    location: 'New York, USA',
    period: 'Mar 2025 – Present',
    current: true,
    highlights: [
      '1.6M+ equity transactions/day via Java + Spring Boot microservice',
      'Event-driven Kafka pipelines supporting 35K market order updates at peak',
      'Eliminated 70 min from overnight batch with Oracle SQL optimization',
      'XGBoost anomaly detection via AWS Lambda — 180 fewer reconciliations/quarter',
      'React + TypeScript trading dashboards tracking 4 live modules',
    ],
    tags: ['Java', 'Spring Boot', 'Apache Kafka', 'PostgreSQL', 'AWS Lambda', 'Docker', 'Python', 'XGBoost', 'React', 'TypeScript'],
  },
  {
    company: 'Airbnb',
    role: 'Software Developer',
    location: 'India',
    period: 'Jan 2021 – Dec 2022',
    current: false,
    highlights: [
      'Pricing service processing 150K+ listing updates daily in Java + MySQL',
      'Kafka + Protobuf pipelines generating ~250K reservation records/day',
      'PostgreSQL + Redis caching for 90K+ weekly guest review submissions',
      '9 production releases on AWS EC2, RDS, and CloudWatch',
    ],
    tags: ['Java', 'Spring Boot', 'Kafka', 'Protobuf', 'PostgreSQL', 'Redis', 'AWS EC2', 'TypeScript', 'Hibernate'],
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.exp-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} id="experience">
      <div className={styles.header}>
        <span className={styles.sectionLabel}>Career</span>
        <h2 className={styles.sectionTitle}>Experience</h2>
      </div>

      <div className={styles.cards}>
        {experiences.map((exp, i) => (
          <article key={i} className={`${styles.card} exp-card`}>
            <div className={styles.cardTop}>
              <div className={styles.cardLeft}>
                <div className={styles.companyRow}>
                  <h3 className={styles.company}>{exp.company}</h3>
                  {exp.current && <span className={styles.currentBadge}>Current</span>}
                </div>
                <p className={styles.role}>{exp.role} · {exp.location}</p>
              </div>
              <span className={styles.period}>{exp.period}</span>
            </div>

            <ul className={styles.highlights}>
              {exp.highlights.map((h, j) => (
                <li key={j} className={styles.highlight}>
                  <span className={styles.bullet} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>

            <div className={styles.tags}>
              {exp.tags.map(tag => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
