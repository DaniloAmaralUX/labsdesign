'use client'

import { useMemo, useState } from 'react'

import {
  ArrowUpRightIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  HashIcon,
  Layers2Icon,
  LinkIcon,
  PaletteIcon
} from 'lucide-react'
import Link from 'next/link'

import { handoffProjects } from '@/data/handoff-projects'
import { ModeToggle } from '@/components/layout/mode-toggle'
import Logo from '@/components/logo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'

type ActionStatus = 'ready' | 'beta' | 'experimental'

const handoffActions = [
  {
    value: 'github',
    title: 'Projeto no GitHub',
    description: 'Acesso direto ao repositório com o código-fonte estruturado para implementação.',
    icon: GithubIcon,
    status: 'ready',
    defaultOn: true
  },
  {
    value: 'tokens',
    title: 'Theme & Design Tokens',
    description: 'Tokens de tema prontos para aplicar no `shadcn create` sem reconfiguração extra.',
    icon: PaletteIcon,
    status: 'ready',
    defaultOn: true
  },
  {
    value: 'blocks',
    title: 'Shadcn & UI Blocks',
    description: 'Biblioteca de blocos `shadcn/ui` pronta para produção e aceleração da entrega.',
    icon: Layers2Icon,
    status: 'beta',
    defaultOn: true
  }
] as const

const statusConfig: Record<ActionStatus, { label: string; variant: ActionStatus }> = {
  ready:        { label: 'Pronto',       variant: 'ready' },
  beta:         { label: 'Beta',         variant: 'beta' },
  experimental: { label: 'Experimental', variant: 'experimental' }
}

const defaultProject = handoffProjects[0]

export function HandoffWorkspace() {
  const [selectedProjectId, setSelectedProjectId] = useState(defaultProject.id)
  const [isPreviewLoading, setIsPreviewLoading] = useState(true)
  const [previewFailed, setPreviewFailed] = useState(false)

  const [actionMessage, setActionMessage] = useState<string>(
    'Use as ações de handoff para abrir o link, copiar o link ou copiar o ID técnico.'
  )

  const [flags, setFlags] = useState<Record<string, boolean>>(() => {
    const next: Record<string, boolean> = {}

    for (const action of handoffActions) {
      next[action.value] = action.defaultOn
    }

    return next
  })

  const project = useMemo(
    () => handoffProjects.find(item => item.id === selectedProjectId) ?? defaultProject,
    [selectedProjectId]
  )

  const selectedItems = useMemo(
    () => Object.entries(flags).filter(([, enabled]) => enabled).map(([key]) => key),
    [flags]
  )

  const downloadHref = useMemo(() => {
    if (selectedItems.length === 0) {
      return '#'
    }

    const params = new URLSearchParams({
      project: project.id,
      items: selectedItems.join(',')
    })

    return `/api/handoff/download?${params.toString()}`
  }, [project.id, selectedItems])

  const handleProjectChange = (projectId: string) => {
    setSelectedProjectId(projectId)
    setIsPreviewLoading(true)
    setPreviewFailed(false)
  }

  const toggleFlag = (key: string) => {
    setFlags(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const resolveActionLink = (actionValue: string) => {
    if (actionValue === 'github') {
      return project.repoUrl
    }

    const params = new URLSearchParams({
      project: project.id,
      items: actionValue
    })

    return `/api/handoff/download?${params.toString()}`
  }

  const copyToClipboard = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setActionMessage(`${label} copiado com sucesso.`)
    } catch {
      setActionMessage(`Não foi possível copiar ${label.toLowerCase()}.`)
    }
  }

  return (
    <div className='min-h-svh bg-background text-foreground'>
      <div className='mx-auto max-w-4xl px-6 py-10 sm:px-8 sm:py-12'>
        <header className='flex flex-wrap items-start justify-between gap-4'>
          <h1 className='sr-only'>Labs Design — Design to Code Handoff</h1>
          <div>
            <div className='mt-2 flex items-center gap-3'>
              <Logo className='gap-2' />
              <Badge variant='outline' className='font-mono text-[10px] uppercase tracking-[0.2em]'>
                Design to Code Handoff
              </Badge>
            </div>
            <p className='text-muted-foreground mt-2 max-w-2xl text-sm'>
              Handoff técnico de design, código, tokens e blocos de UI.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Button variant='outline' size='sm' asChild>
              <Link href={project.repoUrl} target='_blank' rel='noreferrer'>
                <ArrowUpRightIcon data-icon='inline-start' />
                Abrir repositório
              </Link>
            </Button>
            <ModeToggle />
          </div>
        </header>

        <Separator className='my-8' />

        <section>
          <div className='flex items-baseline justify-between gap-2'>
            <div>
              <h2 className='text-base font-semibold'>Seleção de projeto</h2>
              <p className='text-muted-foreground mt-0.5 text-xs'>
                Escolha entre múltiplos projetos para iniciar o handoff correto sem trocar de ferramenta.
              </p>
            </div>
            <span className='text-muted-foreground font-mono text-[10px] uppercase tracking-[0.25em] tabular-nums'>
              {project.metrics.updatedAt}
            </span>
          </div>

          <div className='mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3'>
            {handoffProjects.map(item => {
              const active = project.id === item.id

              return (
                <button
                  key={item.id}
                  type='button'
                  onClick={() => handleProjectChange(item.id)}
                  className={
                    'flex items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-[color,background-color,border-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] ' +
                    (active
                      ? 'border-foreground/40 bg-foreground/[0.03]'
                      : 'border-border/60 bg-background/40 hover:border-foreground/20')
                  }
                >
                  <span className='mt-1.5 size-2 rounded-full bg-primary/80' />
                  <span className='min-w-0 flex-1'>
                    <span className='block truncate text-sm font-medium'>{item.name}</span>
                    <span className='text-muted-foreground mt-0.5 block truncate font-mono text-[11px]'>{item.id}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <Separator className='my-10' />

        <section>
          <div className='flex items-baseline justify-between'>
            <div>
              <h2 className='text-base font-semibold'>Ações de handoff</h2>
              <p className='text-muted-foreground mt-0.5 text-xs'>
                Selecione os itens para o pacote final: GitHub, Theme & Design Tokens e Shadcn & UI Blocks.
              </p>
            </div>
            <span className='text-muted-foreground font-mono text-[10px] uppercase tracking-[0.25em] tabular-nums'>
              {selectedItems.length} / {handoffActions.length} selecionadas
            </span>
          </div>

          <ul className='mt-5 divide-y divide-border/50 rounded-xl border border-border/60 bg-background/40'>
            {handoffActions.map((action, index) => {
              const Icon = action.icon
              const status = statusConfig[action.status]
              const actionLink = resolveActionLink(action.value)
              const actionId = `${project.id}:${action.value}`

              return (
                <li
                  key={action.value}
                  className='flex items-start gap-3 px-4 py-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-300 motion-safe:fill-mode-both motion-safe:ease-[var(--ease-out)]'
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className='mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border bg-background/80'>
                    <Icon aria-hidden />
                  </div>

                  <div className='min-w-0 flex-1'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <span className='text-foreground text-sm font-medium'>{action.title}</span>
                      <Badge
                        variant={status.variant}
                        className='font-mono text-[9px] uppercase tracking-[0.18em]'
                      >
                        {status.label}
                      </Badge>
                    </div>
                    <p className='text-muted-foreground mt-0.5 text-xs'>{action.description}</p>
                    <p className='text-muted-foreground mt-1 font-mono text-[10px] tabular-nums'>ID técnico: {actionId}</p>
                  </div>

                  <div className='flex items-center gap-1'>
                    <Button variant='ghost' size='icon' aria-label={`Abrir link de ${action.title}`} asChild>
                      <Link href={actionLink} target='_blank' rel='noreferrer'>
                        <LinkIcon aria-hidden />
                      </Link>
                    </Button>
                    <Button
                      variant='ghost'
                      size='icon'
                      aria-label={`Copiar link de ${action.title}`}
                      onClick={() => void copyToClipboard(actionLink, 'Link')}
                    >
                      <CopyIcon aria-hidden />
                    </Button>
                    <Button
                      variant='ghost'
                      size='icon'
                      aria-label={`Copiar ID de ${action.title}`}
                      onClick={() => void copyToClipboard(actionId, 'ID')}
                    >
                      <HashIcon aria-hidden />
                    </Button>
                    <Switch
                      checked={!!flags[action.value]}
                      onCheckedChange={() => toggleFlag(action.value)}
                      aria-label={`Incluir ${action.title} no pacote`}
                    />
                  </div>
                </li>
              )
            })}
          </ul>

          <p role='status' aria-live='polite' className='text-muted-foreground mt-3 font-mono text-[10px] uppercase tracking-[0.2em]'>{actionMessage}</p>
        </section>

        <Separator className='my-10' />

        <section>
          <h2 className='text-base font-semibold'>Baixar ZIP final</h2>
          <p className='text-muted-foreground mt-0.5 text-xs'>
            Leve o handoff completo para o seu ambiente com tudo o que foi selecionado.
          </p>

          <div className='mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/40 px-4 py-3'>
            <div className='min-w-0'>
              <p className='text-sm font-medium'>
                {selectedItems.length} item{selectedItems.length === 1 ? '' : 'ns'} pronto{selectedItems.length === 1 ? '' : 's'} para exportação.
              </p>
              <p className='text-muted-foreground mt-0.5 text-xs'>
                Inclui manifesto, estrutura de pastas, links úteis e os artefatos técnicos selecionados.
              </p>
            </div>
            <div className='flex items-center gap-2'>
              <Button variant='outline' size='sm' asChild>
                <Link href={project.repoUrl} target='_blank' rel='noreferrer'>
                  <ArrowUpRightIcon data-icon='inline-start' />
                  Projeto no GitHub
                </Link>
              </Button>
              {selectedItems.length === 0 ? (
                <Button size='sm' disabled>
                  <DownloadIcon data-icon='inline-start' />
                  Baixar ZIP final
                </Button>
              ) : (
                <Button size='sm' asChild>
                  <Link href={downloadHref}>
                    <DownloadIcon data-icon='inline-start' />
                    Baixar ZIP final
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </section>

        <Separator className='my-10' />

        <section>
          <h2 className='text-base font-semibold'>Preview ao vivo do projeto</h2>
          <p className='text-muted-foreground mt-0.5 text-xs'>
            Confirme se este é o handoff correto antes de finalizar o download.
          </p>

          <div className='mt-4 overflow-hidden rounded-xl border border-[--preview-border] bg-[--preview-surface] shadow-xs/5'>
            <div className='flex items-center justify-between border-b border-[--preview-border] bg-[--preview-surface-raised] px-3 py-1.5'>
              <div className='flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[--preview-text-muted]'>
                <span aria-hidden className='size-1.5 motion-safe:animate-pulse rounded-full bg-emerald-500' />
                janela de preview ao vivo
              </div>
              <div className='flex items-center gap-2'>
                <span className='font-mono text-[10px] tabular-nums text-[--preview-text-dim]'>{project.previewUrl}</span>
                <Button variant='ghost' size='icon' aria-label='Abrir preview em nova aba' className='text-[--preview-text] opacity-60 hover:opacity-100' asChild>
                  <Link href={project.previewUrl} target='_blank' rel='noreferrer'>
                    <ArrowUpRightIcon aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>

            <div className='relative min-h-[24rem] bg-[--preview-surface-loading]'>
              {isPreviewLoading && (
                <div className='absolute inset-0 z-10 flex flex-col gap-3 p-4'>
                  <Skeleton className='h-6 w-32 bg-[--preview-skeleton]' />
                  <Skeleton className='h-36 w-full bg-[--preview-skeleton]' />
                  <Skeleton className='h-20 w-full bg-[--preview-skeleton]' />
                </div>
              )}

              {previewFailed ? (
                <div className='flex min-h-[24rem] flex-col items-center justify-center gap-3 p-6 text-center'>
                  <p className='text-sm font-medium text-[--preview-text]'>Não foi possível carregar o preview embutido.</p>
                  <Button size='sm' asChild>
                    <Link href={project.previewUrl} target='_blank' rel='noreferrer'>
                      <ArrowUpRightIcon data-icon='inline-start' />
                      Abrir em nova aba
                    </Link>
                  </Button>
                </div>
              ) : (
                <iframe
                  key={project.id}
                  title={`Preview of ${project.name}`}
                  src={project.previewUrl}
                  className='h-[28rem] w-full border-0'
                  onLoad={() => setIsPreviewLoading(false)}
                  onError={() => {
                    setIsPreviewLoading(false)
                    setPreviewFailed(true)
                  }}
                />
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
