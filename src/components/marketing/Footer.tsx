import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-[rgba(34,232,232,0.16)] mt-24">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[var(--color-text-secondary)]">
        <div>
          <div className="font-display text-lg text-[var(--color-text-primary)] mb-1">
            BonkLM
          </div>
          <div>
            LLM Security Guardrails · Built by{' '}
            <a
              href="https://blackunicorn.security"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-bonk-cyan)] hover:underline"
            >
              Black Unicorn
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          <Link href="/playground" className="hover:text-[var(--color-bonk-cyan)]">
            Playground
          </Link>
          <a
            href="https://github.com/BlackUnicornSecurity/bonklm"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--color-bonk-cyan)]"
          >
            GitHub
          </a>
          <a
            href="https://www.npmjs.com/package/@blackunicorn/bonklm"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--color-bonk-cyan)]"
          >
            npm
          </a>
          <a
            href="/prez/bonklm-pitch.pdf"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--color-bonk-cyan)]"
          >
            Pitch deck
          </a>
        </div>
        <div className="font-mono text-xs">
          MIT · v0.2.0 · &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  )
}
