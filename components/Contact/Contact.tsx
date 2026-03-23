'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Contact.module.css'

gsap.registerPlugin(ScrollTrigger)

const links = [
  { label: 'Email', value: 'punemohithreddy@gmail.com', href: 'mailto:punemohithreddy@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/mohith-reddy-pune', href: 'https://linkedin.com/in/mohith-reddy-pune' },
  { label: 'GitHub', value: 'github.com/mohithreddypune', href: 'https://github.com/mohithreddypune' },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-animate',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={sectionRef} className={styles.footer} id="contact">
      <div className={styles.top}>
        <div className={`${styles.heading} contact-animate`}>
          <span className={styles.sectionLabel}>Get in touch</span>
          <h2 className={styles.title}>
            Let&apos;s build<br /><span>something.</span>
          </h2>
          <p className={styles.sub}>
            Open to Full-stack, Frontend, Backend and fintech engineering roles.
            Always happy to connect.
          </p>
        </div>

        <div className={styles.linksCol}>
          {links.map((l, i) => (
            <a
              key={i}
              href={l.href}
              target={l.label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`${styles.contactLink} contact-animate`}
            >
              <span className={styles.linkLabel}>{l.label}</span>
              <span className={styles.linkValue}>{l.value} ↗</span>
            </a>
          ))}

          <a
            href="/resume.pdf"
            download="MohithReddyPune_Resume.pdf"
            className={`${styles.resumeDownload} contact-animate`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v8M4 6l3 3 3-3M2 11h10" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download Full Resume (PDF)
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span className={styles.copyright}>
          © {new Date().getFullYear()} Mohith Reddy Pune
        </span>
        <span className={styles.built}>Built with Next.js + GSAP</span>
      </div>
    </footer>
  )
}
