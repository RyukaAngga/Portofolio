import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

const HelixRibbonHero = lazy(() => import('@/components/ui/helix-ribbon-hero'))
const TechStackMarquee = lazy(() => import('@/components/tech-stack-marquee'))
const SkillsSection = lazy(() => import('@/components/skills-section'))
const ExperienceSection = lazy(() => import('@/components/experience-section'))
const Footer1 = lazy(() => import('@/components/ui/footer-section-1'))

const PORTFOLIO_DATA: EliasProps = {
  brand: { name: 'Fachri Angga', href: '#top' },
  navStatus: { label: 'Available', detail: 'Full Stack' },
  navLinks: {
    left: [
      { label: 'Home', href: '#top', active: true },
      { label: 'Projects', href: '#projects' },
    ],
    right: [
      { label: 'Skills', href: '#skills' },
      { label: 'Experience', href: '#experience' },
    ],
  },
  navCta: { label: 'Contact', href: 'mailto:afachri717@gmail.com' },
  name: { first: 'Fachri', last: 'Angga' },
  intro: {
    roles: ['Full Stack Developer', 'UI Engineer', 'System Architect'],
    headline: ['Building fast,', 'scalable web', 'applications.'],
    description:
      'Fachri Angga Pratama - TypeScript, React, Laravel, and backend systems.',
  },
  portrait: {
    src: '/shelby.webp',
    alt: 'Portrait of Fachri Angga Pratama',
    width: 480,
    height: 600,
  },
  bookCard: {
    href: '#projects',
    open: 'Open',
    close: 'Close and show the next build',
    folio: '01',
  },
  books: [
    {
      label: 'Featured Build',
      title: 'CloudPOS SaaS',
      coverLines: ['CloudPOS', 'SaaS', 'Platform'],
      topics: ['Next.js', 'PostgreSQL'],
      art: 'sunrise',
      colors: { cover: '#171412', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Architecture',
      chapterTitle: 'Multi-tenant Core',
      text: 'Point-of-sale and inventory engine with real-time stock sync and sub-50ms API responses.',
    },
    {
      label: 'Backend System',
      title: 'Pulse API Gateway',
      coverLines: ['Pulse API', 'Gateway'],
      topics: ['Node.js', 'Redis'],
      art: 'lamp',
      colors: { cover: '#233227', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Performance',
      chapterTitle: 'Rate & Cache Layer',
      text: 'Distributed REST & WebSocket gateway with Redis token-bucket rate limiting.',
    },
    {
      label: 'Frontend Craft',
      title: 'Lumen Design System',
      coverLines: ['Lumen', 'Design', 'System'],
      topics: ['React', 'Tailwind'],
      art: 'path',
      colors: { cover: '#2d263d', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Components',
      chapterTitle: 'Accessible Primitives',
      text: 'Lightweight component library tuned for smooth 2GB RAM mobile performance.',
    },
    {
      label: 'DevOps & CI/CD',
      title: 'DeployFlow CLI',
      coverLines: ['DeployFlow', 'Pipeline'],
      topics: ['Docker', 'TypeScript'],
      art: 'days',
      colors: { cover: '#1d2d38', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Automation',
      chapterTitle: 'Zero-Config Ship',
      text: 'Containerized preview environments, automated migrations, and rollbacks.',
    },
  ],
  letter: {
    eyebrow: 'Dev log · Fachri Angga Pratama',
    greeting: 'Hi, I’m Fachri Angga Pratama.',
    stamp: 'Shipped\nTo\nProd',
    postmark: 'Build',
    seal: 'FA',
    sealing: 'Deploying',
    counter: 'Note',
    messages: [
      'Clean TypeScript contracts between frontend and backend prevent production bugs.',
      'Performance is a feature: lean bundles keep apps instant on 2GB RAM devices.',
      'From database schema to pixel-accurate UI, built end-to-end.',
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/RyukaAngga' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Email', href: 'mailto:afachri717@gmail.com' },
  ],
}

export function App() {
  const footerSentinelRef = useRef<HTMLDivElement>(null)
  const [footerPlayKey, setFooterPlayKey] = useState(0)

  useEffect(() => {
    const sentinel = footerSentinelRef.current
    if (!sentinel) return

    let wasVisible = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) {
          wasVisible = true
          setFooterPlayKey((k) => k + 1)
        } else if (!entry.isIntersecting) {
          wasVisible = false
        }
      },
      { threshold: 0.1 }
    )
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <div className='relative z-10 bg-[#f6f4f0]'>
        <Elias {...PORTFOLIO_DATA} />
        <Suspense fallback={null}>
          <HelixRibbonHero id='projects' />
          <TechStackMarquee />
          <SkillsSection />
          <ExperienceSection />
        </Suspense>
        <div ref={footerSentinelRef} aria-hidden='true' className='h-px w-full' />
      </div>
      <Suspense fallback={null}>
        <Footer1 signatureKey={footerPlayKey} />
      </Suspense>
    </>
  )
}

export default App
