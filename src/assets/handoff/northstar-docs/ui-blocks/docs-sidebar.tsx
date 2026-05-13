export function DocsSidebar() {
  return (
    <nav className='rounded-2xl border bg-card p-4 shadow-sm'>
      <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground'>Docs Navigation</h3>
      <ul className='mt-4 flex flex-col gap-2 text-sm'>
        <li>Getting started</li>
        <li>Token setup</li>
        <li>Component handoff</li>
      </ul>
    </nav>
  )
}
