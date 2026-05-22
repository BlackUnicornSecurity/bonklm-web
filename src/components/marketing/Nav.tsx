import Link from 'next/link'
import Image from 'next/image'
import { Github, Package, BookOpen } from 'lucide-react'

export function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#061418]/85 border-b border-[rgba(34,232,232,0.18)]">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-square.png"
            alt="BonkLM"
            width={32}
            height={32}
            className="rounded-md"
          />
          <span className="font-display text-xl font-semibold tracking-tight">BonkLM</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4 text-sm">
          <Link
            href="/playground"
            className="px-3 py-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-bonk-cyan)] transition-colors"
          >
            Playground
          </Link>
          <a
            href="https://github.com/BlackUnicornSecurity/bonklm#readme"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-bonk-cyan)] transition-colors"
          >
            <BookOpen className="size-4" /> Docs
          </a>
          <a
            href="https://www.npmjs.com/package/@blackunicorn/bonklm"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-bonk-cyan)] transition-colors"
          >
            <Package className="size-4" /> npm
          </a>
          <a
            href="https://github.com/BlackUnicornSecurity/bonklm"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Github className="size-4" /> GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
