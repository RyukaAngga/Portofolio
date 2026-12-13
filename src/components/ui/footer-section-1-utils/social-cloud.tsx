import { MailIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SocialCloud({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <a
        href='https://github.com/RyukaAngga'
        target='_blank'
        rel='noreferrer'
        aria-label='GitHub'
        className='grid h-10 w-10 place-items-center border border-[#f6f4f0]/20 text-[#f6f4f0]/80 transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0]'
      >
        <svg viewBox='0 0 24 24' className='h-4 w-4 fill-current' aria-hidden='true'>
          <path d='M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.7 5.39-5.27 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z' />
        </svg>
      </a>
      <a
        href='https://linkedin.com'
        target='_blank'
        rel='noreferrer'
        aria-label='LinkedIn'
        className='grid h-10 w-10 place-items-center border border-[#f6f4f0]/20 text-[#f6f4f0]/80 transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0]'
      >
        <svg viewBox='0 0 24 24' className='h-4 w-4 fill-current' aria-hidden='true'>
          <path d='M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM2.8 9.8h4.36v11.4H2.8V9.8Zm7.1 0h4.18v1.56h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.22 2.9 5.22 6.67v5.43h-4.35v-4.82c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.9H9.9V9.8Z' />
        </svg>
      </a>
      <a
        href='mailto:afachri717@gmail.com'
        aria-label='Email'
        className='grid h-10 w-10 place-items-center border border-[#f6f4f0]/20 text-[#f6f4f0]/80 transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0]'
      >
        <MailIcon className='h-4 w-4' />
      </a>
    </div>
  )
}
