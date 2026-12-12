import { useRef, useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  AwardIcon,
  BriefcaseIcon,
  Building2Icon,
  FolderGit2Icon,
  PresentationIcon,
  TrophyIcon,
} from 'lucide-react'

type ExpCategory =
  | 'All'
  | 'Projek Pribadi'
  | 'Projek Klien'
  | 'Sertifikat'
  | 'Projek Lomba'
  | 'Webinar'
  | 'Praktik Kerja Lapangan'

interface ExperienceEntry {
  id: string
  category: Exclude<ExpCategory, 'All'>
  title: string
  org: string
  year: string
  stack: string[]
  note: string
}

const CATEGORY_META: Record<Exclude<ExpCategory, 'All'>, React.ComponentType<{ className?: string }>> = {
  'Projek Pribadi': FolderGit2Icon,
  'Projek Klien': BriefcaseIcon,
  'Sertifikat': AwardIcon,
  'Projek Lomba': TrophyIcon,
  'Webinar': PresentationIcon,
  'Praktik Kerja Lapangan': Building2Icon,
}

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

const CATEGORIES: ExpCategory[] = [
  'All',
  'Projek Pribadi',
  'Projek Klien',
  'Praktik Kerja Lapangan',
  'Projek Lomba',
  'Sertifikat',
  'Webinar',
]

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [activeCat, setActiveCat] = useState<ExpCategory>('All')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [24, -24])

  const visibleItems =
    activeCat === 'All' ? EXPERIENCES : EXPERIENCES.filter((item) => item.category === activeCat)

  return (
    <LazyMotion features={domAnimation}>
      <section
        id='experience'
        ref={sectionRef}
        aria-label='Experience'
        className='relative z-10 w-full bg-[#171412] py-16 text-[#f6f4f0] sm:py-24'
      >
        <div className='mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10'>
          <div className='flex flex-col gap-4 border-b border-[#f6f4f0]/15 pb-6 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-[12px] font-bold tracking-[0.14em] text-[#ff4829] uppercase'>
              Experience · Projects, Certificates &amp; Work
            </p>
            <span className='text-[11px] font-semibold tracking-[0.16em] text-[#f6f4f0]/60 uppercase whitespace-nowrap'>
              {visibleItems.length} Entries
            </span>
          </div>

          {/* Sharp Category Filter */}
          <div className='mt-6 flex flex-wrap gap-2' role='tablist' aria-label='Filter experience'>
            {CATEGORIES.map((cat) => {
              const selected = activeCat === cat
              return (
                <button
                  key={cat}
                  type='button'
                  role='tab'
                  aria-selected={selected}
                  onClick={() => setActiveCat(cat)}
                  className={`cursor-pointer border px-3.5 py-2 text-[11px] font-bold tracking-[0.08em] uppercase transition-colors whitespace-nowrap ${
                    selected
                      ? 'border-[#ff4829] bg-[#ff4829] text-[#f6f4f0]'
                      : 'border-[#f6f4f0]/20 bg-[#221e1b] text-[#f6f4f0]/80 hover:border-[#ff4829] hover:text-[#f6f4f0]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <m.div
            style={{ y: parallaxY }}
            className='mt-8 grid grid-cols-1 gap-4 md:grid-cols-2'
          >
            <AnimatePresence mode='popLayout'>
              {visibleItems.map((item, idx) => {
                const Icon = CATEGORY_META[item.category]
                const highlight = idx === 0
                return (
                  <m.article
                    key={item.id}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className={`flex flex-col justify-between border p-6 transition-colors ${
                      highlight
                        ? 'border-[#ff4829] bg-[#efe9df] text-[#171412]'
                        : 'border-[#f6f4f0]/15 bg-[#201c19] text-[#f6f4f0] hover:border-[#ff4829]'
                    }`}
                  >
                    <div>
                      <div className='flex items-center justify-between gap-2'>
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase ${
                            highlight ? 'text-[#ff4829]' : 'text-[#ff4829]'
                          }`}
                        >
                          <Icon className='h-3.5 w-3.5' />
                          <span>{item.category}</span>
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[11px] font-bold ${
                            highlight
                              ? 'bg-[#171412] text-[#f6f4f0]'
                              : 'bg-[#f6f4f0]/10 text-[#f6f4f0]/80'
                          }`}
                        >
                          {item.year}
                        </span>
                      </div>

                      <h3 className='mt-3 text-lg font-extrabold tracking-tight'>{item.title}</h3>
                      <p
                        className={`text-xs font-medium ${
                          highlight ? 'text-[#77716e]' : 'text-[#f6f4f0]/60'
                        }`}
                      >
                        {item.org}
                      </p>
                      <p
                        className={`mt-3 text-xs leading-relaxed ${
                          highlight ? 'text-[#171412]/80' : 'text-[#f6f4f0]/75'
                        }`}
                      >
                        {item.note}
                      </p>
                    </div>

                    <div className='mt-5 flex flex-wrap gap-1.5'>
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
                            highlight
                              ? 'border-[#171412]/20 bg-[#f6f4f0] text-[#171412]'
                              : 'border-[#f6f4f0]/15 bg-[#171412] text-[#f6f4f0]/90'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </m.article>
                )
              })}
            </AnimatePresence>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  )
}

export default ExperienceSection
