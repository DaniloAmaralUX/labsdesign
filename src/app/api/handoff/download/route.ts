import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

import { zipSync, strToU8 } from 'fflate'
import { NextResponse } from 'next/server'

import { handoffProjectMap } from '@/data/handoff-projects'

const allowedItems = new Set(['github', 'tokens', 'blocks'])

async function collectDirectoryFiles(rootDirectory: string, zipRoot: string) {
  const files: Record<string, Uint8Array> = {}

  async function walk(currentDirectory: string) {
    const entries = await readdir(currentDirectory, { withFileTypes: true })

    for (const entry of entries) {
      const absolutePath = path.join(currentDirectory, entry.name)

      if (entry.isDirectory()) {
        await walk(absolutePath)

        continue
      }

      const relativePath = path.relative(rootDirectory, absolutePath).replaceAll('\\', '/')

      files[`${zipRoot}/${relativePath}`] = new Uint8Array(await readFile(absolutePath))
    }
  }

  await walk(rootDirectory)

  return files
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const projectId = searchParams.get('project')
  const itemsParam = searchParams.get('items')

  if (!projectId || !itemsParam) {
    return NextResponse.json({ message: 'Missing project or items query parameters.' }, { status: 400 })
  }

  const project = handoffProjectMap.get(projectId)

  if (!project) {
    return NextResponse.json({ message: 'Unknown project.' }, { status: 404 })
  }

  const selectedItems = itemsParam
    .split(',')
    .map(item => item.trim())
    .filter(item => allowedItems.has(item))

  if (selectedItems.length === 0) {
    return NextResponse.json({ message: 'No valid handoff items were selected.' }, { status: 400 })
  }

  const files: Record<string, Uint8Array> = {}

  const selectedLabels = selectedItems.map(item => {
    if (item === 'github') {
      return 'Projeto no GitHub'
    }

    if (item === 'tokens') {
      return 'Theme & Design Tokens'
    }

    return 'Shadcn & UI Blocks'
  })

  const manifest = {
    project: {
      id: project.id,
      name: project.name,
      status: project.status,
      previewUrl: project.previewUrl,
      repoUrl: project.repoUrl
    },
    includedItems: selectedItems,
    generatedAt: new Date().toISOString()
  }

  const readme = [
    `# ${project.name} Handoff`,
    '',
    `This handoff package was generated from the Labs Design workspace on ${new Date().toISOString()}.`,
    '',
    '## Included',
    ...selectedLabels.map(label => `- ${label}`),
    '',
    '## Project Links',
    `- Repository: ${project.repoUrl}`,
    `- Preview: ${project.previewUrl}`,
    ''
  ].join('\n')

  files['README.md'] = strToU8(readme)
  files['manifest.json'] = strToU8(JSON.stringify(manifest, null, 2))

  if (selectedItems.includes('github')) {
    files['links/project-repository.url'] = strToU8(`[InternetShortcut]\nURL=${project.repoUrl}\n`)
  }

  if (selectedItems.includes('tokens')) {
    const tokenFiles = await collectDirectoryFiles(path.join(process.cwd(), project.tokensAssetPath), 'tokens')

    Object.assign(files, tokenFiles)
  }

  if (selectedItems.includes('blocks')) {
    const blockFiles = await collectDirectoryFiles(path.join(process.cwd(), project.uiBlocksAssetPath), 'ui-blocks')

    Object.assign(files, blockFiles)
  }

  const archive = zipSync(files, { level: 6 })

  return new NextResponse(Buffer.from(archive), {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${project.defaultZipName}"`,
      'Cache-Control': 'no-store'
    }
  })
}
