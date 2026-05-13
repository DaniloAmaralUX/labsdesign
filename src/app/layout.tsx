import type { ReactNode } from 'react'

import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata } from 'next'

import { ThemeProvider } from '@/components/theme-provider'

import { cn } from '@/lib/utils'

import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: {
    template: '%s | Labs Design',
    default: 'Seleção de Projeto para Handoff Técnico | Labs Design'
  },
  description:
    'Tela de seleção de projeto que conecta design no Figma ao handoff técnico de código, tokens e blocos de UI.',
  robots: 'index,follow',
  keywords: ['handoff técnico', 'figma', 'design tokens', 'shadcn/ui', 'front-end'],
  icons: {
    icon: [
      {
        url: '/favicon/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png'
      },
      {
        url: '/favicon/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png'
      },
      {
        url: '/favicon/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon'
      }
    ],
    apple: [
      {
        url: '/favicon/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png'
      }
    ],
    other: [
      {
        url: '/favicon/android-chrome-192x192.png',
        rel: 'icon',
        sizes: '192x192',
        type: 'image/png'
      },
      {
        url: '/favicon/android-chrome-512x512.png',
        rel: 'icon',
        sizes: '512x512',
        type: 'image/png'
      }
    ]
  },
  metadataBase: new URL(`${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}`),
  openGraph: {
    title: {
      template: '%s | Labs Design',
      default: 'Seleção de Projeto para Handoff Técnico | Labs Design'
    },
    description:
      'Escolha um projeto, selecione ações de handoff e baixe o ZIP final com repositório, tokens e blocos de UI.',
    type: 'website',
    siteName: 'Labs Design',
    url: `${process.env.NEXT_PUBLIC_APP_URL}`,
    images: [
      {
        url: '/images/og-image.png',
        type: 'image/png',
        width: 1200,
        height: 630,
        alt: 'Seleção de Projeto para Handoff Técnico'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: {
      template: '%s | Labs Design',
      default: 'Seleção de Projeto para Handoff Técnico | Labs Design'
    },
    description:
      'Ponto único de handoff entre design e código com preview ao vivo e download do ZIP final.'
  }
}

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html
      lang='pt-BR'
      className={cn(geistSans.variable, geistMono.variable, 'flex min-h-full w-full scroll-smooth antialiased')}
      suppressHydrationWarning
    >
      <body className='flex min-h-full w-full flex-auto flex-col'>
        <ThemeProvider attribute='class' defaultTheme='light' enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

export default RootLayout
