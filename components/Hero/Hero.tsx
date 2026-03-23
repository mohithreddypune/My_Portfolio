'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import styles from './Hero.module.css'

const timeline = [
  {
    company: 'Morgan Stanley',
    role: 'Software Engineer',
    period: 'Mar 2025 → Present',
    current: true,
    color: '#1C5FD1',
    tag: 'Fintech · Trading Systems',
  },
  {
    company: 'Pace University',
    role: 'MS Computer Science',
    period: 'Jan 2023 → Dec 2024',
    current: false,
    color: '#7F77DD',
    tag: 'GPA 3.77 · New York',
  },
  {
    company: 'Airbnb',
    role: 'Software Developer',
    period: 'Jan 2021 → Dec 2022',
    current: false,
    color: '#B4B2AB',
    tag: 'Marketplace · Backend',
  },
]

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.hero-badge',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }, 0.3)
       .fromTo('.hero-name-line',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }, 0.5)
       .fromTo('.hero-tagline',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }, 1.0)
       .fromTo('.hero-action',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, 1.2)
       .fromTo('.hero-right',
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.7)
       .fromTo('.tl-item',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'power2.out' }, 1.0)
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className={styles.hero} id="home">
      <div className={styles.bgBlob} aria-hidden="true" />

      {/* LEFT */}
      <div className={styles.left}>
        <div className={`${styles.badge} hero-badge`}>
          <span className={styles.badgeDot} />
          Open to new opportunities
        </div>

        <h1 className={styles.name}>
          <span className={`${styles.nameLine} hero-name-line`}>Mohith</span>
          <span className={`${styles.nameLine} ${styles.nameItalic} hero-name-line`}>
            Reddy Pune
          </span>
        </h1>

   <p className={`${styles.tagline} hero-tagline`}>
          I&apos;m a software engineer who likes working on hard backend and frontend
  problems — the kind where latency matters and things break at scale.
  Doing that right now at <strong>Morgan Stanley</strong>. Before this,{' '}
  <strong>Airbnb</strong>.
</p>


        <div className={styles.actions}>
          <a href="#projects" className={`${styles.btnPrimary} hero-action`}>
            View My Work →
          </a>
          <a
            href="https://linkedin.com/in/mohith-reddy-pune"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btnSecondary} hero-action`}
          >
            LinkedIn ↗
          </a>
          <a
            href="/resume.pdf"
            download="MohithReddyPune_Resume.pdf"
            className={`${styles.btnDownload} hero-action`}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v8M4 6l3 3 3-3M2 11h10" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Resume PDF
          </a>
        </div>
      </div>

      {/* RIGHT — Career Timeline */}
      <div className={`${styles.right} hero-right`}>
        <div className={styles.tlCard}>

          <div className={styles.tlHeader}>
            <div>
              <span className={styles.tlHeaderLabel}>Career Path</span>
              <p className={styles.tlHeaderSub}>3 years · 2 companies · 1 degree</p>
            </div>
            <div className={styles.tlYearsChip}>2021 → Now</div>
          </div>

          <div className={styles.tlBody}>
            {timeline.map((item, i) => (
              <div key={i} className={`${styles.tlItem} tl-item`}>

                {/* Line + dot column */}
                <div className={styles.tlLineCol}>
                  <div
                    className={styles.tlDot}
                    style={{ background: item.color,
                      boxShadow: item.current ? `0 0 0 4px ${item.color}22` : 'none'
                    }}
                  />
                  {i < timeline.length - 1 && (
                    <div className={styles.tlConnector} />
                  )}
                </div>

                {/* Content */}
                <div className={`${styles.tlContent} ${i < timeline.length - 1 ? styles.tlContentSpaced : ''}`}>
                  <div className={styles.tlCompanyRow}>
                    <span className={styles.tlCompany}>{item.company}</span>
                    {item.current && (
                      <span className={styles.tlCurrentBadge}>
                        <span className={styles.tlCurrentDot} />
                        Current
                      </span>
                    )}
                  </div>
                  <p className={styles.tlRole}>{item.role}</p>
                  <p className={styles.tlPeriod}>{item.period}</p>
                  <span className={styles.tlTag}>{item.tag}</span>
                </div>

              </div>
            ))}
          </div>

          <div className={styles.tlFooter}>
            <div className={styles.tlFooterStat}>
              <span className={styles.tlFooterVal}>St. Pete, FL</span>
              <span className={styles.tlFooterLbl}>Based in</span>
            </div>
            <div className={styles.tlFooterDivider} />
            <div className={styles.tlFooterStat}>
              <span className={styles.tlFooterVal}>Remote · Hybrid</span>
              <span className={styles.tlFooterLbl}>Open to</span>
            </div>
            <div className={styles.tlFooterDivider} />
            <div className={styles.tlFooterStat}>
              <span className={styles.tlFooterVal}>Relocation</span>
              <span className={styles.tlFooterLbl}>Also open to</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
