import type { ReactNode } from 'react'

const PagesLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return <div className='relative min-h-screen'>{children}</div>
}

export default PagesLayout
