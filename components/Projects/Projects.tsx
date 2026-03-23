'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Projects.module.css'

gsap.registerPlugin(ScrollTrigger)

const personalProject = {
  name: 'NotifyMe',
  description: 'Full-stack AI-powered reminder app deployed natively on iOS and Android via Capacitor. Groq + Llama 3 lets users create reminders through natural conversation. Fires background notifications even when the app is closed — fully offline capable.',
  metrics: [
    { val: '10', label: 'Custom UI themes' },
    { val: '55', label: 'Activity categories' },
    { val: 'AI', label: 'Natural language input' },
    { val: 'iOS+', label: 'Android native' },
  ],
  tags: ['React', 'Capacitor', 'Groq API', 'Llama 3', 'Vite', 'PWA', 'Web Audio API', 'LocalNotifications'],
  github: 'https://github.com/mohithreddypune',
  demo: 'https://notifyme-three.vercel.app',
}

const academicProjects = [
  {
    num: '02',
    name: 'ElderLink',
    category: 'Healthcare · Full Stack',
    description: 'Elderly care platform with doctor directories, hospital locators, and event notifications. JWT-based auth with role-based access control.',
    metric: '35% faster API response via MySQL indexing + caching',
    tags: ['React', 'JWT', 'MySQL', 'Material-UI', 'Tailwind CSS'],
    github: 'https://github.com/mohithreddypune',
  },
  {
    num: '03',
    name: 'WeatherHub',
    category: 'Data & APIs · Team Project',
    description: 'Real-time weather forecasting with interactive maps, geolocation, and severe weather alerts. Custom analytics dashboard for historical patterns.',
    metric: 'Redis server-side caching for optimized API calls',
    tags: ['Node.js', 'MySQL', 'Redis', 'OpenWeather API', 'Google Maps'],
    github: 'https://github.com/mohithreddypune',
  },
  {
    num: '04',
    name: 'TaskGenie',
    category: 'Marketplace · Full Stack',
    description: 'Local service marketplace with booking, payments, and reviews. Provider analytics tracking earnings, ad performance, and customer feedback.',
    metric: '40% fewer payment errors via EmailJS automation',
    tags: ['React', 'Node.js', 'EmailJS', 'CSS'],
    github: 'https://github.com/mohithreddypune',
  },
  {
    num: '05',
    name: 'IdeaShake',
    category: 'Mobile · Cross-Platform',
    description: 'Cross-platform ideation app using device motion sensors to generate project ideas. Firebase real-time sync with bookmark and progress tracking.',
    metric: 'iOS + Android via Ionic React + Cordova plugins',
    tags: ['Ionic React', 'Firebase', 'Cordova', 'JavaScript'],
    github: 'https://github.com/mohithreddypune',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.proj-animate',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} id="projects">
      <div className={styles.header}>
        <div>
          <span className={styles.sectionLabel}>Portfolio</span>
          <h2 className={styles.sectionTitle}>Things I&apos;ve <span>Built</span></h2>
        </div>
      </div>

      {/* Personal Project - Dark Hero */}
      <div className={`${styles.personalCard} proj-animate`}>
        <div className={styles.personalBg} aria-hidden="true" />
        <div className={styles.personalEyebrow}>
          <span className={styles.eyebrowDot} />
          Personal Project 
        </div>

        <div className={styles.personalGrid}>
          <div className={styles.personalLeft}>
            <h3 className={styles.personalName}>NotifyMe</h3>
            <p className={styles.personalDesc}>{personalProject.description}</p>
            <div className={styles.personalTags}>
              {personalProject.tags.map(tag => (
                <span key={tag} className={styles.personalTag}>{tag}</span>
              ))}
            </div>
            <div className={styles.personalLinks}>
              <a href={personalProject.github} target="_blank" rel="noopener noreferrer"
                className={styles.linkWhite}>GitHub ↗</a>
              <a href={personalProject.demo} className={styles.linkGhost}>Live Demo ↗</a>
            </div>
          </div>
          <div className={styles.personalMetrics}>
            {personalProject.metrics.map((m, i) => (
              <div key={i} className={styles.metricPill}>
                <span className={styles.metricVal}>{m.val}</span>
                <span className={styles.metricLbl}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Academic Projects */}
      <div className={styles.academicHeader}>
        <div className={styles.academicLabel}>Academic Projects · Pace University</div>
        <div className={styles.academicSub}>MS Computer Science · GPA 3.77</div>
      </div>

      <div className={styles.academicGrid}>
        {academicProjects.map((p, i) => (
          <article key={i} className={`${styles.academicCard} proj-animate`}>
            <a href={p.github} target="_blank" rel="noopener noreferrer"
              className={styles.cardArrow} aria-label={`${p.name} on GitHub`}>↗</a>
            <span className={styles.academicTag}>{p.category}</span>
            <h3 className={styles.academicName}>{p.name}</h3>
            <p className={styles.academicDesc}>{p.description}</p>
            <div className={styles.academicMetric}>{p.metric}</div>
            <div className={styles.academicStack}>
              {p.tags.map(tag => (
                <span key={tag} className={styles.academicChip}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className={styles.githubCta}>
        <p className={styles.ctaText}>
          <strong>All source code on GitHub</strong> — with READMEs, architecture notes, and setup guides
        </p>
        <a href="https://github.com/mohithreddypune" target="_blank" rel="noopener noreferrer"
          className={styles.ctaBtn}>
          github.com/mohithreddypune ↗
        </a>
      </div>
    </section>
  )
}
