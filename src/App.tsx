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
  navStatus: { label: 'Tersedia', detail: 'Full Stack' },
  navLinks: {
    left: [
      { label: 'Beranda', href: '#top', active: true },
      { label: 'Projek', href: '#projects' },
    ],
    right: [
      { label: 'Keahlian', href: '#skills' },
      { label: 'Pengalaman', href: '#experience' },
    ],
  },
  navCta: { label: 'Kontak', href: 'mailto:afachri717@gmail.com' },
  name: { first: 'Fachri', last: 'Angga' },
  intro: {
    roles: ['Full Stack Developer', 'UI Engineer', 'System Architect'],
    headline: ['Membangun web', 'yang cepat', 'dan terukur.'],
    description:
      'Fachri Angga Pratama - TypeScript, React, Laravel, dan arsitektur backend modern.',
  },
  portrait: {
    src: '/shelby.webp',
    alt: 'Potret Fachri Angga Pratama',
    width: 480,
    height: 600,
  },
  bookCard: {
    href: '#projects',
    open: 'Buka',
    close: 'Tutup dan lihat projek berikutnya',
    folio: '01',
  },
  books: [
    {
      label: 'Projek Unggulan',
      title: 'WhisperCart',
      coverLines: ['Whisper', 'Cart', 'AI Store'],
      topics: ['Intent AI', 'Supabase'],
      art: 'sunrise',
      colors: { cover: '#171412', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Arsitektur',
      chapterTitle: 'Intent-Based AI',
      text: 'E-commerce berbasis AI yang menyusun keranjang belanja otomatis sesuai kebutuhan dan anggaran.',
    },
    {
      label: 'Riset & Trading',
      title: 'QuantForge',
      coverLines: ['Quant', 'Forge Lab'],
      topics: ['TypeScript', 'SQLite'],
      art: 'lamp',
      colors: { cover: '#233227', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Performa',
      chapterTitle: 'Mesin Lokal',
      text: 'Terminal paper-trading deterministik dan laboratorium riset kuantitatif dengan 482 uji otomatis.',
    },
    {
      label: 'Layanan Publik',
      title: 'KOMUNITAS AI',
      coverLines: ['Komunitas', 'Publik', 'AI Portal'],
      topics: ['React', 'Hono'],
      art: 'path',
      colors: { cover: '#2d263d', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Validasi AI',
      chapterTitle: 'RAG & Spasial',
      text: 'Portal warga dengan asisten RAG, cek fakta web grounding, dan peta pengaduan real-time.',
    },
    {
      label: 'Sistem Restoran',
      title: 'Avenoir Kitchen',
      coverLines: ['Avenoir', 'Kitchen'],
      topics: ['Laravel 12', 'MySQL'],
      art: 'days',
      colors: { cover: '#1d2d38', type: '#f6f4f0', spine: '#075BE8' },
      chapter: 'Operasional',
      chapterTitle: 'Order QR & KDS',
      text: 'Pemesanan mandiri via QR meja, Kitchen Display real-time, serta verifikasi pembayaran kasir.',
    },
  ],
  letter: {
    eyebrow: 'Catatan Dev · Fachri Angga Pratama',
    greeting: 'Halo, saya Fachri Angga Pratama.',
    stamp: 'Siap\nRilis\nProd',
    postmark: 'Rilis',
    seal: 'FA',
    sealing: 'Memublikasikan',
    counter: 'Catatan',
    messages: [
      'Kontrak TypeScript yang rapi antara frontend dan backend menjaga sistem tetap stabil saat produksi.',
      'Arsitektur kode yang bersih dan terstruktur memudahkan pengembangan fitur jangka panjang.',
      'Dari perancangan skema basis data hingga antarmuka presisi, semuanya dibangun secara menyeluruh.',
    ],
  },
  motion: {
    cursor: { readLabel: 'Klik' },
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
