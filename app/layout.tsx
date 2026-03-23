import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mohith Reddy Pune — Software Engineer',
  description: 'Software Engineer building high-throughput distributed systems for financial infrastructure. Currently at Morgan Stanley. Previously Airbnb.',
  keywords: ['Software Engineer', 'Java', 'Spring Boot', 'Kafka', 'Next.js', 'Morgan Stanley', 'Fintech'],
  authors: [{ name: 'Mohith Reddy Pune' }],
  openGraph: {
    title: 'Mohith Reddy Pune — Software Engineer',
    description: 'Building high-throughput distributed systems for financial infrastructure.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
