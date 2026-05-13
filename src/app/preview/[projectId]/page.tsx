import { notFound } from 'next/navigation'

import { handoffProjectMap } from '@/data/handoff-projects'
import { Badge } from '@/components/ui/badge'

type PreviewPageProps = {
  params: Promise<{
    projectId: string
  }>
}

const previewThemes = {
  'atlas-commerce': {
    shell:
      'bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.22),transparent_26%),linear-gradient(180deg,#fffdf9_0%,#f4efe7_100%)] text-slate-950',
    panel: 'bg-white/85 border-white/70',
    accent: 'bg-amber-600',
    accentSoft: 'bg-amber-100 text-amber-950',
    secondary: 'bg-slate-950 text-white',
    label: 'Preview de comércio'
  },
  'northstar-docs': {
    shell:
      'bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_22%),linear-gradient(180deg,#fbfdff_0%,#eef4fb_100%)] text-slate-950',
    panel: 'bg-white/88 border-white/75',
    accent: 'bg-blue-600',
    accentSoft: 'bg-blue-100 text-blue-950',
    secondary: 'bg-slate-950 text-white',
    label: 'Preview de documentação'
  },
  'canvas-ops': {
    shell:
      'bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_24%),linear-gradient(180deg,#101a1f_0%,#081116_100%)] text-white',
    panel: 'bg-white/6 border-white/10',
    accent: 'bg-emerald-400',
    accentSoft: 'bg-emerald-400/14 text-emerald-100',
    secondary: 'bg-white text-slate-950',
    label: 'Preview operacional'
  }
} as const

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { projectId } = await params
  const project = handoffProjectMap.get(projectId)

  if (!project) {
    notFound()
  }

  const theme = previewThemes[projectId as keyof typeof previewThemes]

  return (
    <main className={`min-h-screen ${theme.shell}`}>
      <div className='mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-6'>
        <header className={`rounded-[2rem] border px-6 py-5 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur ${theme.panel}`}>
          <div className='flex items-center justify-between gap-4'>
            <div>
              <p className='text-xs uppercase tracking-[0.28em] opacity-70'>{theme.label}</p>
              <h1 className='mt-3 text-3xl font-semibold text-balance'>{project.name}</h1>
            </div>
            <Badge className='rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.2em]' variant='secondary'>
              {project.status}
            </Badge>
          </div>
          <p className='mt-4 max-w-3xl text-sm leading-6 opacity-75'>{project.description}</p>
        </header>

        <section className='grid gap-5 lg:grid-cols-[1.35fr_0.9fr]'>
          <article className={`rounded-[2rem] border p-7 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur ${theme.panel}`}>
            <div className='flex items-center justify-between gap-4'>
              <div>
                <p className='text-xs uppercase tracking-[0.24em] opacity-65'>Momento principal do handoff</p>
                <h2 className='mt-3 text-4xl font-semibold text-balance'>Fidelidade de design com estrutura pronta para produção.</h2>
              </div>
              <div className={`hidden size-16 rounded-3xl ${theme.accent} shadow-xl lg:block`} />
            </div>
            <div className='mt-8 grid gap-4 md:grid-cols-3'>
              <div className={`rounded-[1.5rem] border p-5 shadow-sm ${theme.panel}`}>
                <div className='text-xs uppercase tracking-[0.22em] opacity-60'>Tokens</div>
                <div className='mt-4 text-3xl font-semibold tabular-nums'>24</div>
              </div>
              <div className={`rounded-[1.5rem] border p-5 shadow-sm ${theme.panel}`}>
                <div className='text-xs uppercase tracking-[0.22em] opacity-60'>Blocos</div>
                <div className='mt-4 text-3xl font-semibold tabular-nums'>08</div>
              </div>
              <div className={`rounded-[1.5rem] border p-5 shadow-sm ${theme.panel}`}>
                <div className='text-xs uppercase tracking-[0.22em] opacity-60'>Cobertura</div>
                <div className='mt-4 text-3xl font-semibold tabular-nums'>92%</div>
              </div>
            </div>
          </article>

          <aside className='grid gap-5'>
            <div className={`rounded-[2rem] border p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur ${theme.panel}`}>
              <p className='text-xs uppercase tracking-[0.24em] opacity-65'>Incluído no handoff</p>
              <div className='mt-5 flex flex-col gap-3'>
                <div className={`rounded-[1.25rem] px-4 py-3 text-sm ${theme.accentSoft}`}>Theme & Design Tokens prontos para `shadcn create`</div>
                <div className={`rounded-[1.25rem] px-4 py-3 text-sm ${theme.accentSoft}`}>Shadcn & UI Blocks prontos para produção</div>
                <div className={`rounded-[1.25rem] px-4 py-3 text-sm ${theme.accentSoft}`}>Contexto do repositório e consistência com o preview</div>
              </div>
            </div>
            <div className={`rounded-[2rem] border p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur ${theme.panel}`}>
              <p className='text-xs uppercase tracking-[0.24em] opacity-65'>Vista de validação</p>
              <div className='mt-5 grid gap-3'>
                <div className={`rounded-[1.4rem] border px-4 py-5 ${theme.secondary}`}>
                  <div className='text-xs uppercase tracking-[0.22em] opacity-65'>Ação principal</div>
                  <div className='mt-3 text-lg font-semibold'>Pronto para handoff de engenharia</div>
                </div>
                <div className={`rounded-[1.4rem] border p-4 ${theme.panel}`}>
                  <div className='text-sm opacity-75'>Preview renderizado dentro da aplicação para validar o projeto correto antes de baixar o ZIP final.</div>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  )
}
