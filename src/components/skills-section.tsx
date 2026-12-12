import { useRef, useState } from 'react'
import { domAnimation, LazyMotion, m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { TerminalIcon } from 'lucide-react'

interface SkillItem {
  name: string
  slug: string
  color: string
  usage: string
}

const SKILLS: SkillItem[] = [
  { name: 'HTML5', slug: 'html5', color: 'E34F26', usage: 'Semantic markup & accessible DOM structure' },
  { name: 'CSS3', slug: 'css', color: '1572B6', usage: 'Responsive grid, flexbox & custom animations' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4', usage: 'Utility-first design systems & rapid UI' },
  { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E', usage: 'ES2023+, async flows & browser APIs' },
  { name: 'TypeScript', slug: 'typescript', color: '3178C6', usage: 'End-to-end type safety across client & server' },
  { name: 'React', slug: 'react', color: '087EA4', usage: 'Interactive SPAs, hooks & component architecture' },
  { name: 'Next.js', slug: 'nextdotjs', color: '171412', usage: 'App Router, SSR/SSG & full stack endpoints' },
  { name: 'Laravel', slug: 'laravel', color: 'FF2D20', usage: 'REST APIs, Eloquent ORM, Auth & Blade/Inertia' },
  { name: 'PHP', slug: 'php', color: '777BB4', usage: 'Backend business logic & server scripting' },
  { name: 'Node.js', slug: 'nodedotjs', color: '339933', usage: 'Express APIs, WebSockets & background jobs' },
  { name: 'MySQL', slug: 'mysql', color: '4479A1', usage: 'Relational schema design & query optimization' },
  { name: 'PostgreSQL', slug: 'postgresql', color: '336791', usage: 'ACID transactions, indexing & migrations' },
  { name: 'Supabase', slug: 'supabase', color: '3ECF8E', usage: 'Auth, Postgres RLS, Realtime & Storage' },
  { name: 'Docker', slug: 'docker', color: '2496ED', usage: 'Containerized local dev & production builds' },
  { name: 'Git', slug: 'git', color: 'F05032', usage: 'Branching workflows & CI/CD integration' },
]

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [selected, setSelected] = useState<SkillItem>(SKILLS[0])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -20])

  return (
    <LazyMotion features={domAnimation}>
      <section
        id='skills'
        ref={sectionRef}
        aria-label='Technical Skills'
        className='relative z-10 w-full border-b border-[#171412]/10 bg-[#f6f4f0] py-16 text-[#171412] sm:py-24'
      >
        <div className='mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10'>
          <p className='text-[12px] font-bold tracking-[0.14em] text-[#171412]/75 uppercase'>
            Technical Skills · Tools &amp; Frameworks
          </p>

          <m.div style={{ y: parallaxY }} className='mt-8'>
            <div className='grid grid-cols-2 border-t border-l border-[#171412]/15 sm:grid-cols-3 md:grid-cols-5'>
              {SKILLS.map((skill) => {
                const active = selected.name === skill.name
                return (
                  <button
                    key={skill.name}
                    type='button'
                    onClick={() => setSelected(skill)}
                    onMouseEnter={() => setSelected(skill)}
                    className={`flex cursor-pointer items-center gap-3 border-r border-b border-[#171412]/15 px-4 py-4 text-left transition-colors ${
                      active
                        ? 'bg-[#171412] text-[#f6f4f0]'
                        : 'bg-[#fbf9f5] text-[#171412] hover:bg-[#efe9df]'
                    }`}
                  >
                    <img
                      src={`https://cdn.simpleicons.org/${skill.slug}/${active && skill.slug === 'nextdotjs' ? 'f6f4f0' : skill.color}`}
                      alt=''
                      aria-hidden='true'
                      width={20}
                      height={20}
                      loading='lazy'
                      decoding='async'
                      className='h-5 w-5 shrink-0 object-contain'
                    />
                    <span className='text-sm font-semibold tracking-tight whitespace-nowrap'>
                      {skill.name}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className='mt-4 flex items-center justify-between gap-4 border border-[#171412]/15 bg-[#fbf9f5] px-4 py-3'>
              <div className='flex items-center gap-2.5 text-sm'>
                <TerminalIcon className='h-4 w-4 shrink-0 text-[#ff4829]' />
                <span className='font-bold text-[#171412] whitespace-nowrap'>{selected.name}</span>
                <span className='text-[#77716e]'>—</span>
                <span className='text-[#171412]/80'>{selected.usage}</span>
              </div>
              <span className='hidden text-[11px] font-semibold tracking-[0.14em] text-[#77716e] uppercase sm:inline whitespace-nowrap'>
                {SKILLS.length} Skills
              </span>
            </div>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  )
}

export default SkillsSection
