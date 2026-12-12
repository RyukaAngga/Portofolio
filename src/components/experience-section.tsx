import { useRef, useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowUpRightIcon, XIcon } from 'lucide-react'
import GlassFolder from '@/components/ui/glass-folder-cards'
import type { ArtPreset, FolderFile } from '@/components/ui/glass-folder-cards'

type ExpCategory =
  | 'All'
  | 'Projek Pribadi'
  | 'Projek Klien'
  | 'Praktik Kerja Lapangan'
  | 'Projek Lomba'
  | 'Sertifikat'
  | 'Webinar'

interface ExperienceEntry {
  id: string
  category: Exclude<ExpCategory, 'All'>
  title: string
  description: string
  imgSrc: string
  link: string
  year: string
}

interface FolderConfig {
  id: ExpCategory
  label: string
  art: ArtPreset | 'none'
  tone: 'light' | 'dark'
  seed: number
}

const FOLDERS: FolderConfig[] = [
  { id: 'All', label: 'Semua', art: 'ember', tone: 'dark', seed: 1 },
  { id: 'Projek Pribadi', label: 'Projek Pribadi', art: 'aurora', tone: 'light', seed: 3 },
  { id: 'Projek Klien', label: 'Projek Klien', art: 'dusk', tone: 'dark', seed: 7 },
  { id: 'Praktik Kerja Lapangan', label: 'PKL', art: 'verdant', tone: 'dark', seed: 11 },
  { id: 'Projek Lomba', label: 'Projek Lomba', art: 'ember', tone: 'light', seed: 15 },
  { id: 'Sertifikat', label: 'Sertifikat', art: 'glacier', tone: 'light', seed: 19 },
  { id: 'Webinar', label: 'Webinar', art: 'aurora', tone: 'dark', seed: 23 },
]

const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'exp-1',
    category: 'Projek Klien',
    title: 'CloudPOS & Inventory Web App',
    description: 'Multi-branch point-of-sale and real-time stock engine with Next.js & PostgreSQL.',
    imgSrc: '/projects/project-01.svg',
    link: '#projects',
    year: '2024',
  },
  {
    id: 'exp-2',
    category: 'Projek Klien',
    title: 'Company Profile & Booking Portal',
    description: 'Custom CMS, automated scheduling, and notifications built with Laravel & MySQL.',
    imgSrc: '/projects/project-05.svg',
    link: '#projects',
    year: '2024',
  },
  {
    id: 'exp-3',
    category: 'Projek Pribadi',
    title: 'Pulse API Gateway & Rate Limiter',
    description: 'Distributed REST & WebSocket gateway with Redis token-bucket rate limiting.',
    imgSrc: '/projects/project-02.svg',
    link: '#projects',
    year: '2024',
  },
  {
    id: 'exp-4',
    category: 'Projek Pribadi',
    title: 'ChatStream Realtime Workspace',
    description: 'Real-time team messaging powered by React, TypeScript, and Supabase Realtime.',
    imgSrc: '/projects/project-06.svg',
    link: '#projects',
    year: '2024',
  },
  {
    id: 'exp-5',
    category: 'Praktik Kerja Lapangan',
    title: 'Full Stack Web Developer Intern (PKL)',
    description: 'Internal CRUD modules, database migrations, and UI polish using Laravel & MySQL.',
    imgSrc: '/projects/project-03.svg',
    link: '#projects',
    year: '2023',
  },
  {
    id: 'exp-6',
    category: 'Projek Lomba',
    title: 'Smart Waste & Route Tracker',
    description: 'Competition web app for reporting and mapping waste collection points.',
    imgSrc: '/projects/project-08.svg',
    link: '#projects',
    year: '2023',
  },
  {
    id: 'exp-7',
    category: 'Sertifikat',
    title: 'Full Stack Web Development & REST API',
    description: 'Verified competency certification in Node.js APIs, MySQL, and modern frontend.',
    imgSrc: '/projects/project-07.svg',
    link: '#skills',
    year: '2024',
  },
  {
    id: 'exp-8',
    category: 'Webinar',
    title: 'Modern TypeScript, Next.js & Scalable DB',
    description: 'Workshop on full stack TypeScript architecture and Supabase query optimization.',
    imgSrc: '/projects/project-10.svg',
    link: '#stack',
    year: '2024',
  },
]

const PREVIEW_SPRING = { stiffness: 280, damping: 28, mass: 0.5 }

export function ExperienceSection() {
  const reduceMotion = useReducedMotion()
  const listRef = useRef<HTMLDivElement>(null)
  const [activeCat, setActiveCat] = useState<ExpCategory | null>(null)
  const [hoveredItem, setHoveredItem] = useState<ExperienceEntry | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const previewX = useSpring(mouseX, PREVIEW_SPRING)
  const previewY = useSpring(mouseY, PREVIEW_SPRING)

  const visibleItems =
    activeCat === null
      ? []
      : activeCat === 'All'
        ? EXPERIENCES
        : EXPERIENCES.filter((item) => item.category === activeCat)

  const filesFor = (cat: ExpCategory): FolderFile[] => {
    const list = cat === 'All' ? EXPERIENCES : EXPERIENCES.filter((item) => item.category === cat)
    return list.map((item) => ({ name: item.title, meta: item.year }))
  }

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = listRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left + 24)
    mouseY.set(e.clientY - rect.top - 96)
  }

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

          {/* 7 Compact Glass Folders in 1 Horizontal Row (mobile: 2 cols, tablet: 4 cols, desktop: 7 cols) */}
          <div className='mt-6 grid grid-cols-2 justify-items-center gap-x-3 gap-y-12 overflow-visible pt-14 pb-4 sm:grid-cols-4 lg:grid-cols-7'>
            {FOLDERS.map((folder, idx) => {
              const isOpen = activeCat === folder.id
              return (
                <div key={folder.id} className='flex flex-col items-center overflow-visible'>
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
                      setActiveCat(next ? folder.id : null)
                    }}
                  />
                </div>
              )
            })}
          </div>

          {/* Hover-Preview List (matching Selected Work reference) */}
          <AnimatePresence initial={false}>
            {activeCat !== null && (
              <m.div
                key={activeCat}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.25 }}
                className='mt-8 border border-[#171412]/12 bg-[#efe9df] p-4 text-[#171412] sm:p-8'
              >
                <div className='flex items-center justify-between pb-4'>
                  <span className='text-[11px] font-bold tracking-[0.18em] text-[#ff4829] uppercase'>
                    {activeCat === 'All' ? 'Semua Experience' : activeCat} ({visibleItems.length})
                  </span>
                  <button
                    type='button'
                    onClick={() => {
                      setHoveredItem(null)
                      setActiveCat(null)
                    }}
                    aria-label='Close folder items'
                    className='inline-flex cursor-pointer items-center gap-1.5 border border-[#171412]/20 bg-[#f6f4f0] px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0]'
                  >
                    <XIcon className='h-3.5 w-3.5' />
                    <span>Close</span>
                  </button>
                </div>

                <div
                  ref={listRef}
                  onMouseMove={handleListMouseMove}
                  onMouseLeave={() => setHoveredItem(null)}
                  className='relative divide-y divide-[#171412]/10 border-t border-[#171412]/10'
                >
                  {visibleItems.map((item) => {
                    const isHovered = hoveredItem?.id === item.id
                    return (
                      <a
                        key={item.id}
                        href={item.link}
                        onMouseEnter={() => setHoveredItem(item)}
                        className='group flex items-center justify-between gap-4 px-3 py-5 transition-colors hover:bg-[#f6f4f0]/80 sm:px-5 sm:py-6'
                      >
                        <div className='min-w-0 flex-1'>
                          <div className='flex items-center gap-2'>
                            <h3 className='truncate text-base font-bold tracking-tight text-[#171412] underline-offset-4 group-hover:underline sm:text-lg'>
                              {item.title}
                            </h3>
                            <ArrowUpRightIcon
                              className={`h-4 w-4 shrink-0 text-[#ff4829] transition-all duration-200 ${
                                isHovered
                                  ? 'translate-x-0.5 -translate-y-0.5 opacity-100'
                                  : 'opacity-40 sm:opacity-0'
                              }`}
                            />
                          </div>
                          <p className='mt-1 line-clamp-2 text-xs leading-relaxed text-[#77716e] sm:line-clamp-1 sm:text-sm'>
                            {item.description}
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
                          <span className='text-xs font-semibold text-[#77716e] tabular-nums sm:text-sm'>
                            {item.year}
                          </span>
                        </div>
                      </a>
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
                        transition={{ duration: 0.18 }}
                        className='pointer-events-none absolute top-0 left-0 z-30 hidden w-72 overflow-hidden rounded-xl border border-[#171412]/20 bg-[#171412] p-1.5 shadow-2xl md:block'
                      >
                        <img
                          src={hoveredItem.imgSrc}
                          alt={hoveredItem.title}
                          width={720}
                          height={480}
                          className='aspect-[3/2] w-full rounded-lg object-cover'
                        />
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </LazyMotion>
  )
}

export default ExperienceSection
