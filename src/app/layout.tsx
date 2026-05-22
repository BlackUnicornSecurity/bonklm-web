import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Fraunces } from 'next/font/google'
import { Nav } from '@/components/marketing/Nav'
import { Footer } from '@/components/marketing/Footer'
import './globals.css'

const inter = Inter({ variable: '--font-body', subsets: ['latin'], weight: ['400', '500', '600', '700'] })
const mono = JetBrains_Mono({ variable: '--font-mono', subsets: ['latin'], weight: ['400', '500', '600', '700'] })
const fraunces = Fraunces({ variable: '--font-display', subsets: ['latin'], weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'BonkLM — LLM Security Guardrails for Node.js',
  description:
    'Framework-agnostic, provider-agnostic security library for LLM apps. 9 defensive layers, 22 connector packages, MIT licensed. One-command install via npx @blackunicorn/bonklm.',
  metadataBase: new URL('https://bonklm.dev'),
  openGraph: {
    title: 'BonkLM — LLM Security Guardrails',
    description: 'Your LLM application\'s immune system. 9 security layers, 22 connectors, MIT.',
    images: ['/images/hero-card.webp'],
  },
  icons: { icon: '/favicon.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${fraunces.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
