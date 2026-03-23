'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Metrics.module.css'

gsap.registerPlugin(ScrollTrigger)

const metrics = [
  { value: 1.6, suffix: 'M+', label: 'Equity transactions handled per day', company: 'Morgan Stanley' },
  { value: 35, suffix: 'K', label: 'Market order updates at peak load', company: 'Morgan Stanley' },
  { value: 250, suffix: 'K', label: 'Reservation records generated daily', company: 'Airbnb' },
  { value: 140, suffix: '+', label: 'Manual ops hours saved per quarter', company: 'Combined' },
]

export default function Metrics() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.metric-card',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )

      // Counter animation
      metrics.forEach((m, i) => {
        const el = document.querySelector(`#metric-val-${i}`)
        if (!el) return
        gsap.fromTo({ val: 0 }, { val: m.value }, {
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: function() {
            el.textContent = m.value % 1 !== 0
              ? this.targets()[0].val.toFixed(1)
              : Math.round(this.targets()[0].val).toString()
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.section}>
      {metrics.map((m, i) => (
        <div key={i} className={`${styles.card} metric-card`}>
          <div className={styles.value}>
            <span id={`metric-val-${i}`}>0</span>
            <span className={styles.suffix}>{m.suffix}</span>
          </div>
          <p className={styles.label}>{m.label}</p>
          <span className={styles.company}>{m.company}</span>
        </div>
      ))}
    </section>
  )
}
