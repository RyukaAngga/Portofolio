import { Marquee } from '@/components/ui/marquee'

interface TechItem {
  name: string
  slug: string
  color: string
}

const TECH_STACK: TechItem[] = [
  { name: 'HTML5', slug: 'html5', color: 'E34F26' },
  { name: 'CSS3', slug: 'css', color: '1572B6' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4' },
  { name: 'TypeScript', slug: 'typescript', color: '3178C6' },
  { name: 'React', slug: 'react', color: '087EA4' },
  { name: 'Next.js', slug: 'nextdotjs', color: '171412' },
  { name: 'Node.js', slug: 'nodedotjs', color: '339933' },
  { name: 'Laravel', slug: 'laravel', color: 'FF2D20' },
  { name: 'MySQL', slug: 'mysql', color: '4479A1' },
  { name: 'PostgreSQL', slug: 'postgresql', color: '336791' },
  { name: 'Supabase', slug: 'supabase', color: '3ECF8E' },
  { name: 'Docker', slug: 'docker', color: '2496ED' },
]

export function TechStackMarquee() {
  return (
    <section
      id='stack'
      aria-label='Tech Stack'
      className='relative z-10 w-full border-y border-[#171412]/10 bg-[#f6f4f0] py-10 text-[#171412] sm:py-14'
    >
      <div className='sticky top-4 z-20 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10'>
        <p className='inline-block bg-[#f6f4f0]/90 py-1 text-[12px] font-bold tracking-[0.14em] text-[#171412]/75 uppercase backdrop-blur-xs'>
          Tech Stack · Core Technologies
        </p>
      </div>

      <Marquee pauseOnHover speed={32} className='mt-4 sm:mt-6'>
        {TECH_STACK.map((item) => (
          <div
            key={item.name}
            className='mx-7 flex shrink-0 items-center gap-3 whitespace-nowrap sm:mx-10'
          >
            <img
              src={`https://cdn.simpleicons.org/${item.slug}/${item.color}`}
              alt={item.name}
              width={24}
              height={24}
              loading='lazy'
              decoding='async'
              className='h-6 w-6 shrink-0 object-contain'
            />
            <span className='text-base font-semibold tracking-tight text-[#171412] whitespace-nowrap sm:text-lg'>
              {item.name}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  )
}

export default TechStackMarquee
