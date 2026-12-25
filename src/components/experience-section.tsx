import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  AwardIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  RotateCwIcon,
  SmartphoneIcon,
  XIcon,
} from 'lucide-react'
import GlassFolder from '@/components/ui/glass-folder-cards'
import type { FolderFile } from '@/components/ui/glass-folder-cards'
import InkReveal from '@/components/ui/ink-reveal'
import PerspectiveFlipCard from '@/components/ui/card-14'
import {
  ALL_EXPERIENCES,
  CERTIFICATES,
  FOLDERS,
  type ExpCategory,
  type ExperienceEntry,
} from '@/data/experience-data'

const Drawer = lazy(() => import('@/components/ui/hairline-drawer'))

const PREVIEW_SPRING = { stiffness: 280, damping: 28, mass: 0.5 }
const LIST_PAGE_SIZE = 10
const CERT_PAGE_SIZE = 9

interface PaginationBarProps {
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (next: number) => void
}

function PaginationBar({ page, totalPages, totalItems, pageSize, onPageChange }: PaginationBarProps) {
  if (totalPages <= 1) return null
  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalItems)

  return (
    <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171412]/10 pt-5'>
      <span className='font-mono text-[11px] tracking-[0.12em] text-[#77716e] uppercase tabular-nums'>
        Showing {start}-{end} of {totalItems}
      </span>

      <div className='flex items-center gap-1.5'>
        <button
          type='button'
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label='Halaman sebelumnya'
          className='inline-flex h-8 cursor-pointer items-center gap-1 border border-[#171412]/20 bg-[#f6f4f0] px-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#171412]/20 disabled:hover:bg-[#f6f4f0] disabled:hover:text-[#171412]'
        >
          <ChevronLeftIcon className='h-3.5 w-3.5' />
          <span className='hidden sm:inline'>Prev</span>
        </button>

        {Array.from({ length: totalPages }, (_, idx) => {
          const p = idx + 1
          const active = p === page
          return (
            <button
              key={p}
              type='button'
              onClick={() => onPageChange(p)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex h-8 min-w-8 cursor-pointer items-center justify-center border px-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                active
                  ? 'border-[#075BE8] bg-[#075BE8] text-[#f6f4f0]'
                  : 'border-[#171412]/20 bg-[#f6f4f0] text-[#171412] hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
              }`}
            >
              {p}
            </button>
          )
        })}

        <button
          type='button'
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label='Halaman berikutnya'
          className='inline-flex h-8 cursor-pointer items-center gap-1 border border-[#171412]/20 bg-[#f6f4f0] px-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#171412]/20 disabled:hover:bg-[#f6f4f0] disabled:hover:text-[#171412]'
        >
          <span className='hidden sm:inline'>Next</span>
          <ChevronRightIcon className='h-3.5 w-3.5' />
        </button>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  const reduceMotion = useReducedMotion()
  const folderTrackRef = useRef<HTMLDivElement>(null)
  const [activeCat, setActiveCat] = useState<ExpCategory | null>(null)
  const [page, setPage] = useState(1)
  const [hoveredItem, setHoveredItem] = useState<ExperienceEntry | null>(null)
  const [selectedItem, setSelectedItem] = useState<ExperienceEntry | null>(null)
  const [flippedCertId, setFlippedCertId] = useState<string | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const previewX = useSpring(mouseX, PREVIEW_SPRING)
  const previewY = useSpring(mouseY, PREVIEW_SPRING)

  const visibleItems =
    activeCat === null
      ? []
      : activeCat === 'All'
        ? ALL_EXPERIENCES
        : ALL_EXPERIENCES.filter((item) => item.category === activeCat)

  const listTotalPages = Math.max(1, Math.ceil(visibleItems.length / LIST_PAGE_SIZE))
  const safeListPage = Math.min(page, listTotalPages)
  const paginatedListItems = visibleItems.slice(
    (safeListPage - 1) * LIST_PAGE_SIZE,
    safeListPage * LIST_PAGE_SIZE,
  )

  const certTotalPages = Math.max(1, Math.ceil(CERTIFICATES.length / CERT_PAGE_SIZE))
  const safeCertPage = Math.min(page, certTotalPages)
  const paginatedCerts = CERTIFICATES.slice(
    (safeCertPage - 1) * CERT_PAGE_SIZE,
    safeCertPage * CERT_PAGE_SIZE,
  )

  const filesFor = (cat: ExpCategory): FolderFile[] => {
    const list = cat === 'All' ? ALL_EXPERIENCES : ALL_EXPERIENCES.filter((item) => item.category === cat)
    return list.map((item) => ({ name: item.title, meta: item.year }))
  }

  const updatePreviewPosition = (clientX: number, clientY: number, rect: DOMRect, snap = false) => {
    const targetX = clientX - rect.left + 24
    const targetY = clientY - rect.top - 96
    if (snap) {
      mouseX.jump(targetX)
      mouseY.jump(targetY)
      previewX.jump(targetX)
      previewY.jump(targetY)
    } else {
      mouseX.set(targetX)
      mouseY.set(targetY)
    }
  }

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePreviewPosition(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), false)
  }

  const handleRowMouseEnter = (item: ExperienceEntry, e: React.MouseEvent<HTMLButtonElement>) => {
    const container = e.currentTarget.parentElement
    if (container) {
      updatePreviewPosition(e.clientX, e.clientY, container.getBoundingClientRect(), !hoveredItem)
    }
    setHoveredItem(item)
  }

  // Mobile/tablet horizontal folder rail: edge-to-edge smooth auto-sliding loop with instant resume
  // (0ms delay after touch/drag release) and real bounded scroll limits.
  useEffect(() => {
    const track = folderTrackRef.current
    if (!track || reduceMotion) return

    let rafId = 0
    let wheelTimer = 0
    let interacting = false
    let onScreen = true
    let dir = 1 // 1 = gliding right (folders move left), -1 = smoothly returning to start
    let pos = track.scrollLeft
    let lastTs = 0

    const pauseForInteraction = () => {
      interacting = true
      window.clearTimeout(wheelTimer)
    }

    const resumeImmediately = () => {
      window.clearTimeout(wheelTimer)
      interacting = false
      pos = track.scrollLeft
      lastTs = 0
    }

    const onPointerDown = () => pauseForInteraction()
    const onPointerUp = () => resumeImmediately()
    const onTouchStart = () => pauseForInteraction()
    const onTouchEnd = () => resumeImmediately()
    const onWheel = () => {
      if (track.scrollWidth <= track.clientWidth + 4) return
      pauseForInteraction()
      wheelTimer = window.setTimeout(resumeImmediately, 120)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = !!entry?.isIntersecting
        if (!onScreen) lastTs = 0
      },
      { threshold: 0.05 },
    )
    io.observe(track)

    const step = (ts: number) => {
      const maxScroll = track.scrollWidth - track.clientWidth
      if (onScreen && !interacting && activeCat === null && maxScroll > 4) {
        if (!lastTs) {
          lastTs = ts
          pos = track.scrollLeft
        }
        const dt = Math.min(0.05, (ts - lastTs) / 1000)
        lastTs = ts

        // Keep in sync with browser scroll position
        if (Math.abs(track.scrollLeft - pos) > 2) {
          pos = track.scrollLeft
        }
        const speed = dir === 1 ? 30 : 46
        pos += dir * speed * dt
        if (pos >= maxScroll) {
          pos = maxScroll
          dir = -1
        } else if (pos <= 0) {
          pos = 0
          dir = 1
        }
        track.scrollLeft = pos
      } else {
        lastTs = 0
      }
      rafId = requestAnimationFrame(step)
    }

    track.addEventListener('pointerdown', onPointerDown, { passive: true })
    track.addEventListener('pointerup', onPointerUp, { passive: true })
    track.addEventListener('pointercancel', onPointerUp, { passive: true })
    track.addEventListener('touchstart', onTouchStart, { passive: true })
    track.addEventListener('touchend', onTouchEnd, { passive: true })
    track.addEventListener('touchcancel', onTouchEnd, { passive: true })
    track.addEventListener('wheel', onWheel, { passive: true })
    rafId = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(wheelTimer)
      io.disconnect()
      track.removeEventListener('pointerdown', onPointerDown)
      track.removeEventListener('pointerup', onPointerUp)
      track.removeEventListener('pointercancel', onPointerUp)
      track.removeEventListener('touchstart', onTouchStart)
      track.removeEventListener('touchend', onTouchEnd)
      track.removeEventListener('touchcancel', onTouchEnd)
      track.removeEventListener('wheel', onWheel)
    }
  }, [reduceMotion, activeCat])

  // Close modal on Escape and lock body scroll while open
  useEffect(() => {
    if (!selectedItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedItem])

  return (
    <LazyMotion features={domAnimation}>
      <section
        id='experience'
        aria-label='Experience'
        className='relative z-10 w-full border-t border-[#171412]/10 bg-[#f6f4f0] py-14 text-[#171412] sm:py-24'
      >
        <div className='mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10'>
          <div className='sticky top-4 z-20 pointer-events-none flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-[12px] font-bold tracking-[0.14em] text-[#171412]/75 uppercase'>
              Experience · Projects, Certificates &amp; Work
            </p>
            <span className='text-[11px] font-semibold tracking-[0.14em] text-[#77716e] uppercase whitespace-nowrap'>
              {activeCat ? `${visibleItems.length} Entries` : 'Click a folder'}
            </span>
          </div>

          {/* 6 Compact Glass Folders: full-bleed edge-to-edge auto-sliding rail on mobile/tablet, 6-col row on desktop */}
          <div
            ref={folderTrackRef}
            className='no-scrollbar -mx-4 mt-4 flex flex-nowrap items-end gap-5 overflow-x-auto px-4 pt-20 pb-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-6 lg:grid lg:grid-cols-6 lg:justify-items-center lg:gap-x-3 lg:overflow-visible lg:px-0 lg:pt-14 lg:pb-4'
          >
            {FOLDERS.map((folder, idx) => {
              const isOpen = activeCat === folder.id
              return (
                <div key={folder.id} className='flex shrink-0 flex-col items-center overflow-visible'>
                  <GlassFolder
                    label={folder.label}
                    tone={folder.tone}
                    art={folder.art}
                    seed={folder.seed}
                    width={144}
                    action='none'
                    labelPlacement='bottom-left'
                    appearDelay={idx * 50}
                    files={filesFor(folder.id)}
                    open={isOpen}
                    onOpenChange={(next) => {
                      setHoveredItem(null)
                      setPage(1)
                      setActiveCat(next ? folder.id : null)
                    }}
                  />
                </div>
              )
            })}
          </div>

          <AnimatePresence mode='wait' initial={false}>
            {activeCat === 'Sertifikat' ? (
              /* Dedicated InkReveal Landscape 3-Column Certificate Gallery (paginates after 9 certs) */
              <m.div
                key='sertifikat-gallery'
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.22 }}
                className='mt-8 border border-[#171412]/12 bg-[#f6f4f0] px-5 py-8 text-[#171412] sm:px-8 sm:py-10'
              >
                <header className='mb-8 flex flex-wrap items-end justify-between gap-4'>
                  <div>
                    <p className='font-mono text-[11px] uppercase tracking-[0.18em] text-[#77716e]'>
                      Ink reveal · Hover or tap a certificate
                    </p>
                    <h2 className='mt-2.5 font-serif text-3xl leading-tight tracking-[-0.01em] text-[#171412] sm:text-4xl'>
                      Certificates &amp; Credentials
                    </h2>
                  </div>

                  <button
                    type='button'
                    onClick={() => {
                      setHoveredItem(null)
                      setActiveCat(null)
                    }}
                    aria-label='Close certificates'
                    className='inline-flex cursor-pointer items-center gap-1.5 border border-[#171412]/20 bg-[#efe9df] px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0]'
                  >
                    <XIcon className='h-3.5 w-3.5' />
                    <span>Close</span>
                  </button>
                </header>

                <ul className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7'>
                  {paginatedCerts.map((cert) => (
                    <li key={cert.id} className='relative'>
                      {cert.backImgSrc ? (
                        <div className='group'>
                          <div className='relative aspect-[10/7] w-full'>
                            <a
                              href={cert.href}
                              target='_blank'
                              rel='noopener noreferrer'
                              aria-label={`${cert.title} (buka PDF 2 halaman)`}
                              className='block size-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075BE8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f4f0]'
                            >
                              <PerspectiveFlipCard
                                h='h-full'
                                w='w-full'
                                flipped={flippedCertId === cert.id}
                                front={
                                  <div className='relative size-full overflow-hidden rounded-lg'>
                                    <img
                                      src={cert.imgSrc}
                                      alt={cert.title}
                                      loading='lazy'
                                      className='size-full object-cover'
                                    />
                                    <span className='pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#171412]/15 bg-[#f6f4f0]/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#171412] uppercase backdrop-blur-xs'>
                                      <RotateCwIcon className='h-3 w-3 text-[#075BE8]' />
                                      <span>3D Flip · Depan</span>
                                    </span>
                                  </div>
                                }
                                back={
                                  <div className='relative size-full overflow-hidden rounded-lg'>
                                    <img
                                      src={cert.backImgSrc}
                                      alt={`${cert.title} — Nilai Kompetensi`}
                                      loading='lazy'
                                      className='size-full object-cover'
                                    />
                                    <span className='pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#075BE8]/40 bg-[#171412]/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#f6f4f0] uppercase backdrop-blur-xs'>
                                      <span>Nilai Ujikom · 94</span>
                                    </span>
                                  </div>
                                }
                              />
                            </a>
                            <button
                              type='button'
                              onClick={() =>
                                setFlippedCertId((prev) => (prev === cert.id ? null : cert.id))
                              }
                              aria-label='Putar kartu sertifikat'
                              className='absolute top-2.5 right-2.5 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#171412]/20 bg-[#f6f4f0]/90 text-[#171412] shadow-sm backdrop-blur-xs transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0] lg:hidden'
                            >
                              <RotateCwIcon className='h-3.5 w-3.5' />
                            </button>
                          </div>

                          <a
                            href={cert.href}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='mt-3 flex items-start justify-between gap-2'
                          >
                            <p className='font-serif text-lg leading-snug text-[#171412] transition-colors group-hover:text-[#075BE8]'>
                              {cert.title}
                            </p>
                            <ArrowUpRightIcon className='mt-1 h-4 w-4 shrink-0 text-[#77716e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#075BE8]' />
                          </a>
                          <p className='mt-0.5 text-xs text-[#77716e]'>{cert.issuer}</p>
                        </div>
                      ) : (
                        <a
                          href={cert.href}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075BE8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f4f0]'
                        >
                          <InkReveal
                            src={cert.imgSrc}
                            alt={cert.title}
                            trigger='hover'
                            origin='pointer'
                            ease='ink'
                            duration={1200}
                            rest={0.22}
                            feather={0.14}
                            grain={0.25}
                            noiseScale={5}
                            inkColor='#1b1613'
                            aspectRatio='10 / 7'
                            dprCap={1.5}
                            className='rounded-lg border border-[#171412]/10 bg-[#f6f4f0]'
                          />
                          <div className='mt-3 flex items-start justify-between gap-2'>
                            <p className='font-serif text-lg leading-snug text-[#171412] transition-colors group-hover:text-[#075BE8]'>
                              {cert.title}
                            </p>
                            <ArrowUpRightIcon className='mt-1 h-4 w-4 shrink-0 text-[#77716e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#075BE8]' />
                          </div>
                          <p className='mt-0.5 text-xs text-[#77716e]'>{cert.issuer}</p>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>

                <PaginationBar
                  page={safeCertPage}
                  totalPages={certTotalPages}
                  totalItems={CERTIFICATES.length}
                  pageSize={CERT_PAGE_SIZE}
                  onPageChange={(next) => setPage(next)}
                />
              </m.div>
            ) : activeCat === 'Praktik Kerja Lapangan' ? (
              /* Dedicated Hairline Drawer Empty State for PKL */
              <m.div
                key='pkl-empty'
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.22 }}
                className='mt-8 border border-[#171412]/12 bg-[#f6f4f0] p-5 text-[#171412] sm:p-8'
              >
                <div className='flex items-center justify-between pb-4'>
                  <span className='text-[11px] font-bold tracking-[0.18em] text-[#075BE8] uppercase'>
                    Praktik Kerja Lapangan (0)
                  </span>
                  <button
                    type='button'
                    onClick={() => {
                      setHoveredItem(null)
                      setActiveCat(null)
                    }}
                    aria-label='Close PKL folder'
                    className='inline-flex cursor-pointer items-center gap-1.5 border border-[#171412]/20 bg-[#efe9df] px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0]'
                  >
                    <XIcon className='h-3.5 w-3.5' />
                    <span>Close</span>
                  </button>
                </div>

                <div className='flex flex-col items-center justify-center border-t border-[#171412]/10 py-14 text-center sm:py-16'>
                  <Suspense fallback={<div className='h-[180px] w-[200px]' />}>
                    <Drawer style={{ width: 200 }} label='A filing cabinet of three drawers' />
                  </Suspense>
                  <h3 className='mt-5 font-serif text-2xl font-medium tracking-tight text-[#171412]'>
                    Belum ada projek PKL
                  </h3>
                  <p className='mt-2 max-w-md text-xs leading-relaxed text-[#77716e] sm:text-sm'>
                    Arsip Praktik Kerja Lapangan masih kosong.
                  </p>
                </div>
              </m.div>
            ) : activeCat !== null ? (
              /* Hover-Preview List (10 items per page, mouse-following preview across all folders) */
              <m.div
                key={activeCat}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.22 }}
                className='mt-8 border border-[#171412]/12 bg-[#efe9df] p-4 text-[#171412] sm:p-8'
              >
                <div className='flex items-center justify-between pb-4'>
                  <span className='text-[11px] font-bold tracking-[0.18em] text-[#075BE8] uppercase'>
                    {activeCat === 'All' ? 'Semua Experience' : activeCat} ({visibleItems.length})
                  </span>
                  <button
                    type='button'
                    onClick={() => {
                      setHoveredItem(null)
                      setActiveCat(null)
                    }}
                    aria-label='Close folder items'
                    className='inline-flex cursor-pointer items-center gap-1.5 border border-[#171412]/20 bg-[#f6f4f0] px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0]'
                  >
                    <XIcon className='h-3.5 w-3.5' />
                    <span>Close</span>
                  </button>
                </div>

                <div
                  onMouseMove={handleListMouseMove}
                  onMouseLeave={() => setHoveredItem(null)}
                  className='relative divide-y divide-[#171412]/10 border-t border-[#171412]/10'
                >
                  {paginatedListItems.map((item) => {
                    const isHovered = hoveredItem?.id === item.id
                    return (
                      <button
                        key={item.id}
                        type='button'
                        onClick={() => {
                          setHoveredItem(null)
                          setSelectedItem(item)
                        }}
                        onMouseEnter={(e) => handleRowMouseEnter(item, e)}
                        className='group flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-5 text-left transition-colors hover:bg-[#f6f4f0]/80 sm:px-5 sm:py-6'
                      >
                        <div className='min-w-0 flex-1'>
                          <div className='flex flex-wrap items-center gap-2'>
                            <h3 className='truncate text-base font-bold tracking-tight text-[#171412] underline-offset-4 group-hover:underline sm:text-lg'>
                              {item.title}
                            </h3>
                            {item.badge ? (
                              <span className='inline-flex items-center gap-1 border border-[#075BE8]/30 bg-[#075BE8]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#075BE8] uppercase'>
                                {item.badge.toLowerCase().includes('hp') ? (
                                  <SmartphoneIcon className='h-3 w-3 shrink-0' />
                                ) : (
                                  <AwardIcon className='h-3 w-3 shrink-0' />
                                )}
                                {item.badge}
                              </span>
                            ) : null}
                            <ArrowUpRightIcon
                              className={`h-4 w-4 shrink-0 text-[#075BE8] transition-all duration-200 ${
                                isHovered
                                  ? 'translate-x-0.5 -translate-y-0.5 opacity-100'
                                  : 'opacity-40 sm:opacity-0'
                              }`}
                            />
                          </div>
                          <p className='mt-1 line-clamp-2 text-xs leading-relaxed text-[#77716e] sm:line-clamp-1 sm:text-sm'>
                            {item.subtitle}
                          </p>
                        </div>

                        <div className='flex shrink-0 items-center gap-3'>
                          <img
                            src={item.imgSrc}
                            alt=''
                            aria-hidden='true'
                            width={64}
                            height={42}
                            loading='lazy'
                            className='h-10 w-16 rounded border border-[#171412]/10 object-cover md:hidden'
                          />
                          <span className='font-mono text-xs font-semibold text-[#77716e] tabular-nums sm:text-sm'>
                            {item.year}
                          </span>
                        </div>
                      </button>
                    )
                  })}

                  {/* Desktop Mouse-Following Floating Preview Showcase */}
                  <AnimatePresence>
                    {hoveredItem && (
                      <m.div
                        aria-hidden='true'
                        style={{ x: previewX, y: previewY }}
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.16 }}
                        className='pointer-events-none absolute top-0 left-0 z-30 hidden w-72 overflow-hidden rounded-xl border border-[#171412]/20 bg-[#171412] p-1.5 shadow-2xl md:block'
                      >
                        {hoveredItem.videoSrc ? (
                          <div className='relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden rounded-lg bg-[#0d0f14]'>
                            <video
                              src={hoveredItem.videoSrc}
                              poster={hoveredItem.imgSrc}
                              autoPlay
                              loop
                              muted
                              playsInline
                              preload='metadata'
                              className='h-full w-auto max-w-full rounded-md object-contain shadow-lg'
                            />
                            <span className='absolute right-2 bottom-2 rounded bg-[#075BE8] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#f6f4f0] uppercase'>
                              Portrait Demo
                            </span>
                          </div>
                        ) : (
                          <img
                            src={hoveredItem.imgSrc}
                            alt={hoveredItem.title}
                            width={720}
                            height={480}
                            className='aspect-[3/2] w-full rounded-lg object-cover'
                          />
                        )}
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>

                <PaginationBar
                  page={safeListPage}
                  totalPages={listTotalPages}
                  totalItems={visibleItems.length}
                  pageSize={LIST_PAGE_SIZE}
                  onPageChange={(next) => {
                    setHoveredItem(null)
                    setPage(next)
                  }}
                />
              </m.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Project Detail Pop-up Modal */}
        <AnimatePresence>
          {selectedItem && (
            <m.div
              role='dialog'
              aria-modal='true'
              aria-labelledby='project-modal-title'
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedItem(null)}
              className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/70 p-4 backdrop-blur-xs sm:p-6'
            >
              <m.div
                data-lenis-prevent=''
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                onClick={(e) => e.stopPropagation()}
                className='relative max-h-[88svh] w-full max-w-2xl overflow-y-auto border border-[#171412]/18 bg-[#f6f4f0] text-[#171412] shadow-2xl'
              >
                {/* Modal Top Bar */}
                <div className='sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#171412]/10 bg-[#f6f4f0]/95 px-5 py-3.5 backdrop-blur-xs sm:px-7'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='font-mono text-[11px] font-semibold tracking-[0.16em] text-[#77716e] uppercase'>
                      {selectedItem.category} · {selectedItem.year}
                    </span>
                    {selectedItem.badge ? (
                      <span className='inline-flex items-center gap-1 border border-[#075BE8]/30 bg-[#075BE8]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#075BE8] uppercase'>
                        {selectedItem.badge.toLowerCase().includes('hp') ? (
                          <SmartphoneIcon className='h-3 w-3 shrink-0' />
                        ) : (
                          <AwardIcon className='h-3 w-3 shrink-0' />
                        )}
                        {selectedItem.badge}
                      </span>
                    ) : null}
                  </div>
                  <button
                    type='button'
                    onClick={() => setSelectedItem(null)}
                    aria-label='Tutup detail projek'
                    className='inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#171412]/20 bg-[#efe9df] text-[#171412] transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0]'
                  >
                    <XIcon className='h-4 w-4' />
                  </button>
                </div>

                {/* Preview Video Portrait / Image / GIF / Scrollable Full-Page Preview */}
                <div className='relative border-b border-[#171412]/10 bg-[#171412]'>
                  {selectedItem.videoSrc ? (
                    <div className='relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1118] via-[#171412] to-[#0a1529] px-4 py-4'>
                      <video
                        src={selectedItem.videoSrc}
                        poster={selectedItem.imgSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        className='h-full w-auto max-w-full rounded-xl border border-[#f6f4f0]/20 object-contain shadow-2xl'
                      />
                      <span className='pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 border border-[#f6f4f0]/15 bg-[#171412]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#f6f4f0] uppercase backdrop-blur-xs'>
                        <SmartphoneIcon className='h-3 w-3 text-[#075BE8]' />
                        <span>Mobile Portrait App</span>
                      </span>
                    </div>
                  ) : selectedItem.fullImgSrc ? (
                    <>
                      <div
                        data-lenis-prevent=''
                        className='aspect-[16/9] w-full overflow-y-auto overscroll-contain bg-[#f6f4f0]'
                      >
                        <img
                          src={selectedItem.fullImgSrc}
                          alt={selectedItem.title}
                          className='block h-auto w-full'
                        />
                      </div>
                      <span className='pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#f6f4f0]/20 bg-[#171412]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#f6f4f0] uppercase backdrop-blur-xs'>
                        <ArrowDownIcon className='h-3 w-3 text-[#075BE8]' />
                        <span>Scroll preview</span>
                      </span>
                    </>
                  ) : (
                    <img
                      src={selectedItem.imgSrc}
                      alt={selectedItem.title}
                      className='aspect-[16/9] w-full object-cover'
                    />
                  )}
                </div>

                {/* Modal Content */}
                <div className='p-5 sm:p-7'>
                  <h3
                    id='project-modal-title'
                    className='font-serif text-2xl font-medium leading-tight tracking-[-0.01em] text-[#171412] sm:text-3xl'
                  >
                    {selectedItem.title}
                  </h3>

                  <p className='mt-3 text-sm leading-relaxed text-[#171412]/80 sm:text-[15px]'>
                    {selectedItem.overview}
                  </p>

                  {/* Highlights */}
                  {selectedItem.highlights.length > 0 && (
                    <div className='mt-6'>
                      <p className='font-mono text-[11px] font-semibold tracking-[0.16em] text-[#77716e] uppercase'>
                        Fitur &amp; Sorotan Utama
                      </p>
                      <ul className='mt-3 space-y-2'>
                        {selectedItem.highlights.map((point) => (
                          <li key={point} className='flex items-start gap-2.5 text-sm leading-relaxed text-[#171412]/85'>
                            <CheckIcon className='mt-1 h-3.5 w-3.5 shrink-0 text-[#075BE8]' />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Stack */}
                  {selectedItem.stack.length > 0 && (
                    <div className='mt-6'>
                      <p className='font-mono text-[11px] font-semibold tracking-[0.16em] text-[#77716e] uppercase'>
                        Tech Stack
                      </p>
                      <div className='mt-2.5 flex flex-wrap gap-1.5'>
                        {selectedItem.stack.map((tech) => (
                          <span
                            key={tech}
                            className='border border-[#171412]/15 bg-[#efe9df] px-2.5 py-1 font-mono text-[11px] font-medium text-[#171412]'
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Links */}
                  <div className='mt-7 flex flex-wrap items-center gap-3 border-t border-[#171412]/10 pt-5'>
                    {selectedItem.liveUrl && (
                      <a
                        href={selectedItem.liveUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 border border-[#075BE8] bg-[#075BE8] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f6f4f0] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412]'
                      >
                        {selectedItem.liveLabel?.toLowerCase().includes('download') ? (
                          <DownloadIcon className='h-3.5 w-3.5' />
                        ) : (
                          <ExternalLinkIcon className='h-3.5 w-3.5' />
                        )}
                        <span>{selectedItem.liveLabel ?? 'Live Demo'}</span>
                      </a>
                    )}
                    {selectedItem.githubUrl && (
                      <a
                        href={selectedItem.githubUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 border border-[#171412]/25 bg-[#efe9df] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                      >
                        <svg viewBox='0 0 24 24' className='h-3.5 w-3.5 fill-current' aria-hidden='true'>
                          <path d='M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.7 5.39-5.27 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z' />
                        </svg>
                        <span>Lihat di GitHub</span>
                        <ArrowUpRightIcon className='h-3.5 w-3.5' />
                      </a>
                    )}
                    {selectedItem.reportUrl && (
                      <a
                        href={selectedItem.reportUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 border border-[#171412]/25 bg-[#f6f4f0] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#075BE8] hover:bg-[#075BE8] hover:text-[#f6f4f0]'
                      >
                        <FileTextIcon className='h-3.5 w-3.5' />
                        <span>Laporan / Proposal</span>
                        <ArrowUpRightIcon className='h-3.5 w-3.5' />
                      </a>
                    )}
                    {selectedItem.documentUrl && (
                      <a
                        href={selectedItem.documentUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 border border-[#075BE8] bg-[#075BE8] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f6f4f0] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412]'
                      >
                        <ExternalLinkIcon className='h-3.5 w-3.5' />
                        <span>Buka Sertifikat</span>
                      </a>
                    )}
                  </div>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </section>
    </LazyMotion>
  )
}

export default ExperienceSection
