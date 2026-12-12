import { useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'motion/react'
import {
  AwardIcon,
  BriefcaseIcon,
  Building2Icon,
  FolderGit2Icon,
  LayersIcon,
  PresentationIcon,
  TrophyIcon,
  XIcon,
} from 'lucide-react'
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
  org: string
  year: string
  stack: string[]
  note: string
}

interface FolderConfig {
  id: ExpCategory
  label: string
  art: ArtPreset | 'none'
  tone: 'light' | 'dark'
  seed: number
}

const CATEGORY_META: Record<ExpCategory, React.ComponentType<{ className?: string }>> = {
  'All': LayersIcon,
  'Projek Pribadi': FolderGit2Icon,
  'Projek Klien': BriefcaseIcon,
  'Praktik Kerja Lapangan': Building2Icon,
  'Projek Lomba': TrophyIcon,
  'Sertifikat': AwardIcon,
  'Webinar': PresentationIcon,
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
    org: 'Retail Client',
    year: '2024',
    stack: ['Next.js', 'PostgreSQL', 'Tailwind CSS'],
    note: 'Multi-branch POS, stok real-time & laporan transaksi.',
  },
  {
    id: 'exp-2',
    category: 'Projek Klien',
    title: 'Company Profile & Booking Portal',
    org: 'Service Business Client',
    year: '2024',
    stack: ['Laravel', 'MySQL', 'CSS3'],
    note: 'CMS custom, manajemen jadwal & notifikasi otomatis.',
  },
  {
    id: 'exp-3',
    category: 'Projek Pribadi',
    title: 'Pulse API Gateway & Rate Limiter',
    org: 'Personal Build',
    year: '2024',
    stack: ['Node.js', 'Redis', 'Docker'],
    note: 'Gateway REST/WebSocket dengan token-bucket rate limit.',
  },
  {
    id: 'exp-4',
    category: 'Projek Pribadi',
    title: 'ChatStream Realtime Workspace',
    org: 'Personal Build',
    year: '2024',
    stack: ['React', 'Supabase', 'TypeScript'],
    note: 'Messaging real-time dengan Supabase Realtime & RLS.',
  },
  {
    id: 'exp-5',
    category: 'Praktik Kerja Lapangan',
    title: 'Full Stack Web Developer Intern',
    org: 'Praktik Kerja Lapangan (PKL)',
    year: '2023',
    stack: ['Laravel', 'MySQL', 'HTML5', 'CSS3'],
    note: 'Pengembangan modul CRUD internal, migrasi database & bug fixing.',
  },
  {
    id: 'exp-6',
    category: 'Projek Lomba',
    title: 'Smart Waste & Route Tracker',
    org: 'Web Development Competition',
    year: '2023',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    note: 'Aplikasi web pelaporan & pemetaan titik pengumpulan.',
  },
  {
    id: 'exp-7',
    category: 'Sertifikat',
    title: 'Full Stack Web Development & REST API',
    org: 'Online Certification',
    year: '2024',
    stack: ['JavaScript', 'Node.js', 'MySQL'],
    note: 'Sertifikasi kompetensi backend API & frontend modern.',
  },
  {
    id: 'exp-8',
    category: 'Webinar',
    title: 'Modern TypeScript, Next.js & Scalable DB',
    org: 'Tech Community Webinar',
    year: '2024',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    note: 'Workshop arsitektur full stack modern & optimasi query.',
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
          <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-[12px] font-bold tracking-[0.14em] text-[#171412]/75 uppercase'>
              Experience · Projects, Certificates &amp; Work
            </p>
            <span className='text-[11px] font-semibold tracking-[0.14em] text-[#77716e] uppercase whitespace-nowrap'>
              {activeCat ? `${visibleItems.length} Entries` : 'Click a folder'}
            </span>
          </div>

          {/* 7 Compact Glass Folders in 1 Horizontal Row */}
          <div className='mt-8 flex items-end justify-between gap-4 overflow-x-auto pt-4 pb-4'>
            {FOLDERS.map((folder, idx) => {
              const isOpen = activeCat === folder.id
              return (
                <div key={folder.id} className='flex shrink-0 flex-col items-center'>
                  <GlassFolder
                    label={folder.label}
                    tone={folder.tone}
                    art={folder.art}
                    seed={folder.seed}
                    width={166}
                    action='none'
                    labelPlacement='bottom-left'
                    appearDelay={idx * 60}
                    files={filesFor(folder.id)}
                    open={isOpen}
                    onOpenChange={(next) => setActiveCat(next ? folder.id : null)}
                  />
                </div>
              )
            })}
          </div>

          {/* Revealed Experience Cards when a Folder is Clicked */}
          <AnimatePresence initial={false}>
            {activeCat !== null && (
              <m.div
                key={activeCat}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}
                transition={{ duration: 0.28 }}
                className='mt-8 border border-[#171412] bg-[#171412] p-5 text-[#f6f4f0] sm:p-8'
              >
                <div className='flex items-center justify-between border-b border-[#f6f4f0]/15 pb-4'>
                  <span className='text-[11px] font-bold tracking-[0.18em] text-[#ff4829] uppercase'>
                    {activeCat === 'All' ? 'Semua Experience' : activeCat} ({visibleItems.length})
                  </span>
                  <button
                    type='button'
                    onClick={() => setActiveCat(null)}
                    aria-label='Close folder items'
                    className='inline-flex cursor-pointer items-center gap-1.5 border border-[#f6f4f0]/20 px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829]'
                  >
                    <XIcon className='h-3.5 w-3.5' />
                    <span>Close</span>
                  </button>
                </div>

                <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2'>
                  {visibleItems.map((item) => {
                    const Icon = CATEGORY_META[item.category]
                    return (
                      <article
                        key={item.id}
                        className='flex flex-col justify-between border border-[#f6f4f0]/15 bg-[#201c19] p-5 transition-colors hover:border-[#ff4829]'
                      >
                        <div>
                          <div className='flex items-center justify-between gap-2'>
                            <span className='inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-[#ff4829] uppercase'>
                              <Icon className='h-3.5 w-3.5' />
                              <span>{item.category}</span>
                            </span>
                            <span className='bg-[#f6f4f0]/10 px-2 py-0.5 text-[11px] font-bold text-[#f6f4f0]/80'>
                              {item.year}
                            </span>
                          </div>
                          <h3 className='mt-2.5 text-base font-extrabold tracking-tight text-[#f6f4f0]'>
                            {item.title}
                          </h3>
                          <p className='text-xs font-medium text-[#f6f4f0]/60'>{item.org}</p>
                          <p className='mt-2.5 text-xs leading-relaxed text-[#f6f4f0]/75'>{item.note}</p>
                        </div>

                        <div className='mt-4 flex flex-wrap gap-1.5'>
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className='border border-[#f6f4f0]/15 bg-[#171412] px-2.5 py-1 text-[11px] font-semibold text-[#f6f4f0]/90 whitespace-nowrap'
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </article>
                    )
                  })}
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
