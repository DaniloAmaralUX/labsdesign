import LogoSvg from '@/assets/svg/logo'

import { cn } from '@/lib/utils'

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoSvg />
      <span className='text-xl font-semibold'>Labs Design</span>
    </div>
  )
}

export default Logo
