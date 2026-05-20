import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Utkarsh Trivedi | Backend Engineer & Distributed Systems Architect',
  description: 'Backend Engineer specializing in distributed systems, Apache Spark pipelines, and ML infrastructure. Currently at Deloitte India building scalable enterprise data systems.',
  keywords: ['Backend Engineer', 'Distributed Systems', 'Apache Spark', 'Data Engineering', 'Machine Learning', 'Python', 'Microservices'],
  authors: [{ name: 'Utkarsh Trivedi' }],
  openGraph: {
    title: 'Utkarsh Trivedi | Backend Engineer',
    description: 'Building scalable backends and intelligent data systems',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utkarsh Trivedi | Backend Engineer',
    description: 'Building scalable backends and intelligent data systems',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
