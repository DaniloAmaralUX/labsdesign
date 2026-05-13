export type ProjectHandoff = {
  id: string
  name: string
  description: string
  repoUrl: string
  previewUrl: string
  tokensAssetPath: string
  uiBlocksAssetPath: string
  defaultZipName: string
  status: 'ready' | 'beta'
  tags: string[]
  metrics: {
    tokenFiles: number
    uiBlocks: number
    updatedAt: string
  }
}

export const handoffProjects: ProjectHandoff[] = [
  {
    id: 'atlas-commerce',
    name: 'Atlas Commerce',
    description:
      'Handoff de e-commerce com base de interface para vitrine, produto e checkout, pronto para consumo de front-end.',
    repoUrl: 'https://github.com/example/atlas-commerce',
    previewUrl: '/preview/atlas-commerce',
    tokensAssetPath: 'src/assets/handoff/atlas-commerce/tokens',
    uiBlocksAssetPath: 'src/assets/handoff/atlas-commerce/ui-blocks',
    defaultZipName: 'atlas-commerce-handoff.zip',
    status: 'ready',
    tags: ['handoff', 'e-commerce', 'produção'],
    metrics: {
      tokenFiles: 2,
      uiBlocks: 2,
      updatedAt: '2026-05-10'
    }
  },
  {
    id: 'northstar-docs',
    name: 'Northstar Docs',
    description:
      'Handoff de documentação de produto com foco em leitura, navegação clara e blocos reutilizáveis para times técnicos.',
    repoUrl: 'https://github.com/example/northstar-docs',
    previewUrl: '/preview/northstar-docs',
    tokensAssetPath: 'src/assets/handoff/northstar-docs/tokens',
    uiBlocksAssetPath: 'src/assets/handoff/northstar-docs/ui-blocks',
    defaultZipName: 'northstar-docs-handoff.zip',
    status: 'ready',
    tags: ['handoff', 'documentação', 'design system'],
    metrics: {
      tokenFiles: 2,
      uiBlocks: 2,
      updatedAt: '2026-05-07'
    }
  },
  {
    id: 'canvas-ops',
    name: 'Canvas Ops',
    description:
      'Handoff operacional com hierarquia de informação mais densa, cartões de monitoramento e blocos orientados a ação.',
    repoUrl: 'https://github.com/example/canvas-ops',
    previewUrl: '/preview/canvas-ops',
    tokensAssetPath: 'src/assets/handoff/canvas-ops/tokens',
    uiBlocksAssetPath: 'src/assets/handoff/canvas-ops/ui-blocks',
    defaultZipName: 'canvas-ops-handoff.zip',
    status: 'beta',
    tags: ['handoff', 'operações', 'beta'],
    metrics: {
      tokenFiles: 2,
      uiBlocks: 2,
      updatedAt: '2026-05-02'
    }
  }
]

export const handoffProjectMap = new Map(handoffProjects.map(project => [project.id, project]))
