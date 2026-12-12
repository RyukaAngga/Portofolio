import { useRef, useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRightIcon, TerminalIcon } from 'lucide-react'

interface SkillItem {
  name: string
  slug: string
  color: string
  category: string
  usage: string
}

const SKILLS: SkillItem[] = [
  { name: 'HTML5', slug: 'html5', color: 'E34F26', category: 'Markup', usage: 'Semantic DOM & accessible structure' },
  { name: 'CSS3', slug: 'css', color: '1572B6', category: 'Styling', usage: 'Responsive grid, flexbox & animations' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4', category: 'UI System', usage: 'Utility-first tokens & sharp layouts' },
  { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E', category: 'Language', usage: 'ES2023+, async flows & Web APIs' },
  { name: 'TypeScript', slug: 'typescript', color: '3178C6', category: 'Language', usage: 'End-to-end type safety across stack' },
  { name: 'React', slug: 'react', color: '087EA4', category: 'Frontend', usage: 'Interactive SPAs, hooks & state' },
  { name: 'Next.js', slug: 'nextdotjs', color: '171412', category: 'Full Stack', usage: 'App Router, SSR/SSG & API routes' },
  { name: 'Laravel', slug: 'laravel', color: 'FF2D20', category: 'Backend', usage: 'REST APIs, Eloquent ORM & Auth' },
  { name: 'PHP', slug: 'php', color: '777BB4', category: 'Backend', usage: 'Server logic & MVC architecture' },
  { name: 'Node.js', slug: 'nodedotjs', color: '339933', category: 'Runtime', usage: 'Express APIs, WebSockets & workers' },
  { name: 'MySQL', slug: 'mysql', color: '4479A1', category: 'Database', usage: 'Relational schemas & query tuning' },
  { name: 'PostgreSQL', slug: 'postgresql', color: '336791', category: 'Database', usage: 'ACID transactions & indexing' },
  { name: 'Supabase', slug: 'supabase', color: '3ECF8E', category: 'BaaS', usage: 'Auth, Postgres RLS & Realtime' },
  { name: 'Docker', slug: 'docker', color: '2496ED', category: 'DevOps', usage: 'Containerized dev & deployments' },
  { name: 'Git', slug: 'git', color: 'F05032', category: 'Workflow', usage: 'Branching & automated CI/CD' },
]

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [selected, setSelected] = useState<SkillItem>(SKILLS[7])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const leftY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -20])
  const rightY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [36, -28])

  return (
    <LazyMotion features={domAnimation}>
      <section
        id='skills'
        ref={sectionRef}
        aria-label='Technical Skills'
        className='relative z-10 w-full bg-[#f6f4f0] py-16 text-[#171412] sm:py-24'
      >
        <div className='mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10'>
          <p className='sticky top-4 z-20 inline-block bg-[#f6f4f0]/90 py-1 text-[12px] font-bold tracking-[0.14em] text-[#171412]/75 uppercase backdrop-blur-xs'>
            Technical Skills · Tools &amp; Frameworks
          </p>

          <div className='mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8'>
            {/* Left 5 cols: Dark Ink Spotlight Card with Orange Accent */}
            <m.div style={{ y: leftY }} className='lg:col-span-5'>
              <div className='flex h-full flex-col justify-between border border-[#171412] bg-[#171412] p-6 text-[#f6f4f0] sm:p-8'>
                <div>
                  <div className='flex items-center justify-between border-b border-[#f6f4f0]/15 pb-4'>
                    <span className='inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#ff4829] uppercase'>
                      <TerminalIcon className='h-3.5 w-3.5' />
                      <span>Active Skill</span>
                    </span>
                    <ArrowUpRightIcon className='h-4 w-4 text-[#ff4829]' />
                  </div>

                  <AnimatePresence mode='wait'>
                    <m.div
                      key={selected.name}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className='mt-8'
                    >
                      <div className='flex items-center gap-4'>
                        <div className='grid h-14 w-14 shrink-0 place-items-center bg-[#f6f4f0] p-2.5'>
                          <img
                            src={`https://cdn.simpleicons.org/${selected.slug}/${selected.color}`}
                            alt={selected.name}
                            width={32}
                            height={32}
                            className='h-8 w-8 object-contain'
                          />
                        </div>
                        <div>
                          <span className='text-[11px] font-semibold tracking-[0.16em] text-[#ff4829] uppercase'>
                            {selected.category}
                          </span>
                          <h3 className='text-2xl font-black tracking-tight text-[#f6f4f0] uppercase sm:text-3xl'>
                            {selected.name}
                          </h3>
                        </div>
                      </div>

                      <p className='mt-6 border-l-2 border-[#ff4829] pl-4 text-sm leading-relaxed text-[#f6f4f0]/80'>
                        {selected.usage}
                      </p>
                    </m.div>
                  </AnimatePresence>
                </div>

                <div className='mt-10 flex items-center justify-between border-t border-[#f6f4f0]/15 pt-4 text-[11px] font-semibold tracking-[0.16em] text-[#f6f4f0]/60 uppercase'>
                  <span>Hover or tap skill</span>
                  <span className='text-[#ff4829]'>{SKILLS.length} Tools</span>
                </div>
              </div>
            </m.div>

            {/* Right 7 cols: Warm Paper Grid with Sharp Corners & Orange Active State */}
            <m.div style={{ y: rightY }} className='lg:col-span-7'>
              <div className='grid grid-cols-2 gap-2.5 sm:grid-cols-3'>
                {SKILLS.map((skill) => {
                  const active = selected.name === skill.name
                  return (
                    <button
                      key={skill.name}
                      type='button'
                      onClick={() => setSelected(skill)}
                      onMouseEnter={() => setSelected(skill)}
                      className={`group flex cursor-pointer items-center justify-between gap-3 border px-4 py-4 text-left transition-colors ${
                        active
                          ? 'border-[#ff4829] bg-[#ff4829] text-[#f6f4f0]'
                          : 'border-[#171412]/15 bg-[#efe9df] text-[#171412] hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                      }`}
                    >
                      <div className='flex items-center gap-3 min-w-0'>
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center ${
                            active ? 'bg-[#f6f4f0]' : 'bg-[#f6f4f0]'
                          }`}
                        >
                          <img
                            src={`https://cdn.simpleicons.org/${skill.slug}/${skill.color}`}
                            alt=''
                            aria-hidden='true'
                            width={18}
                            height={18}
                            loading='lazy'
                            decoding='async'
                            className='h-4.5 w-4.5 object-contain'
                          />
                        </span>
                        <span className='truncate text-sm font-bold tracking-tight whitespace-nowrap'>
                          {skill.name}
                        </span>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 ${
                          active ? 'bg-[#f6f4f0]' : 'bg-[#ff4829] opacity-0 group-hover:opacity-100'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </m.div>
          </div>
        </div>
      </section>
    </LazyMotion>
  )
}

export default SkillsSection
