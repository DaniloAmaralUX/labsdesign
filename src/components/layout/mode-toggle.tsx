'use client'

import { MoonStarIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'

const ModeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant='outline'
      size='icon'
      className='relative'
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
    >
      <MoonStarIcon className='transition-[transform,opacity] duration-200 ease-[var(--ease-out)] scale-100 opacity-100 dark:scale-[0.85] dark:opacity-0' />
      <SunIcon className='absolute transition-[transform,opacity] duration-200 ease-[var(--ease-out)] scale-[0.85] opacity-0 dark:scale-100 dark:opacity-100' />
      <span className='sr-only'>Toggle theme</span>
    </Button>
  )
}

export { ModeToggle }
