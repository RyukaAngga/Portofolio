import { useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'motion/react'
import { XIcon } from 'lucide-react'
import GlassFolder from '@/components/ui/glass-folder-cards'
import type { ArtPreset, FolderFile } from '@/components/ui/glass-folder-cards'
import { ProjectCard } from '@/components/ui/project-card'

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
  linkText: string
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
    description:
      'Multi-branch point-of-sale and inventory engine built with Next.js, PostgreSQL, and Tailwind CSS for real-time stock sync.',
    imgSrc: '/projects/project-01.svg',
    link: '#projects',
    linkText: 'View Project',
    year: '2024',
  },
  {
    id: 'exp-2',
    category: 'Projek Klien',
    title: 'Company Profile & Booking Portal',
    description:
      'Custom CMS, automated scheduling, and WhatsApp/email notifications built with Laravel, MySQL, and responsive CSS3.',
    imgSrc: '/projects/project-05.svg',
    link: '#projects',
    linkText: 'View Project',
    year: '2024',
  },
  {
    id: 'exp-3',
    category: 'Projek Pribadi',
    title: 'Pulse API Gateway & Rate Limiter',
    description:
      'Distributed REST and WebSocket gateway with Redis token-bucket rate limiting and Dockerized zero-downtime deploys.',
    imgSrc: '/projects/project-02.svg',
    link: '#projects',
    linkText: 'View Project',
    year: '2024',
  },
  {
    id: 'exp-4',
    category: 'Projek Pribadi',
    title: 'ChatStream Realtime Workspace',
    description:
      'Real-time team messaging and presence platform powered by React, TypeScript, and Supabase Realtime with Row Level Security.',
    imgSrc: '/projects/project-06.svg',
    link: '#projects',
    linkText: 'View Project',
    year: '2024',
  },
  {
    id: 'exp-5',
    category: 'Praktik Kerja Lapangan',
    title: 'Full Stack Web Developer Intern (PKL)',
    description:
      'Built internal CRUD modules, database migrations, and UI refinements using Laravel, MySQL, HTML5, and CSS3.',
    imgSrc: '/projects/project-03.svg',
    link: '#projects',
    linkText: 'View Experience',
    year: '2023',
  },
  {
    id: 'exp-6',
    category: 'Projek Lomba',
    title: 'Smart Waste & Route Tracker',
    description:
      'Competition web app for reporting and mapping waste collection points built with React, Node.js, and PostgreSQL.',
    imgSrc: '/projects/project-08.svg',
    link: '#projects',
    linkText: 'Explore Build',
    year: '2023',
  },
  {
    id: 'exp-7',
    category: 'Sertifikat',
    title: 'Full Stack Web Development & REST API',
    description:
      'Verified competency certification covering JavaScript, Node.js REST APIs, relational MySQL design, and modern frontend.',
    imgSrc: '/projects/project-07.svg',
    link: '#skills',
    linkText: 'View Credential',
    year: '2024',
  },
  {
    id: 'exp-8',
    category: 'Webinar',
    title: 'Modern TypeScript, Next.js & Scalable DB',
    description:
      'Active workshop participation on full stack TypeScript architecture, Next.js App Router, and Supabase query optimization.',
    imgSrc: '/projects/project-10.svg',
    link: '#stack',
    linkText: 'View Topic',
    year: '2024',
  },
]

export function ExperienceSection() {
  const reduceMotion = useReducedMotion()
  const [activeCat, setActiveCat] = useState<ExpCategory | null>(null)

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

  return (
    <LazyMotion features={domAnimation}>
      <section
        id='experience'
        aria-label='Experience'
        className='relative z-10 w-full border-t border-[#171412]/10 bg-[#f6f4f0] py-16 text-[#171412] sm:py-24'
      >
        <div className='mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10'>
          <div className='sticky top-4 z-20 flex flex-col gap-2 bg-[#f6f4f0]/90 py-1 backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-[12px] font-bold tracking-[0.14em] text-[#171412]/75 uppercase'>
              Experience · Projects, Certificates &amp; Work
            </p>
            <span className='text-[11px] font-semibold tracking-[0.14em] text-[#77716e] uppercase whitespace-nowrap'>
              {activeCat ? `${visibleItems.length} Entries` : 'Click a folder'}
            </span>
          </div>

          {/* 7 Compact Glass Folders in 1 Horizontal Row (no scrollbars, overflow visible) */}
          <div className='mt-6 grid grid-cols-2 justify-items-center gap-x-3 gap-y-10 overflow-visible pt-16 pb-4 sm:grid-cols-4 lg:grid-cols-7'>
            {FOLDERS.map((folder, idx) => {
              const isOpen = activeCat === folder.id
              return (
                <div key={folder.id} className='flex flex-col items-center overflow-visible'>
                  <GlassFolder
                    label={folder.label}
                    tone={folder.tone}
                    art={folder.art}
                    seed={folder.seed}
                    width={148}
                    action='none'
                    labelPlacement='bottom-left'
                    appearDelay={idx * 50}
                    files={filesFor(folder.id)}
                    open={isOpen}
                    onOpenChange={(next) => setActiveCat(next ? folder.id : null)}
                  />
                </div>
              )
            })}
          </div>

          {/* Warm Editorial Panel with 2-Column Spacious ProjectCard Grid */}
          <AnimatePresence initial={false}>
            {activeCat !== null && (
              <m.div
                key={activeCat}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}
                transition={{ duration: 0.28 }}
                className='mt-8 border border-[#171412]/15 bg-[#efe9df] p-5 text-[#171412] sm:p-8'
              >
                <div className='flex items-center justify-between border-b border-[#171412]/15 pb-4'>
                  <span className='text-[11px] font-bold tracking-[0.18em] text-[#ff4829] uppercase'>
                    {activeCat === 'All' ? 'Semua Experience' : activeCat} ({visibleItems.length})
                  </span>
                  <button
                    type='button'
                    onClick={() => setActiveCat(null)}
                    aria-label='Close folder items'
                    className='inline-flex cursor-pointer items-center gap-1.5 border border-[#171412]/20 bg-[#f6f4f0] px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0]'
                  >
                    <XIcon className='h-3.5 w-3.5' />
                    <span>Close</span>
                  </button>
                </div>

                <div className='mt-5 grid grid-cols-1 gap-4 md:grid-cols-2'>
                  {visibleItems.map((item) => (
                    <ProjectCard
                      key={item.id}
                      imgSrc={item.imgSrc}
                      title={item.title}
                      description={item.description}
                      link={item.link}
                      linkText={item.linkText}
                      imageClassName='aspect-auto h-28 sm:h-32'
                      contentClassName='p-4'
                      className='rounded-xl'
                    />
                  ))}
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
