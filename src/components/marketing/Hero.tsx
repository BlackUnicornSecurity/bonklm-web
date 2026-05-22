import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Github, Terminal } from 'lucide-react'

const STATS = [
  { n: '9', l: 'security layers' },
  { n: '57', l: 'jailbreak patterns' },
  { n: '36', l: 'secret types' },
  { n: '22', l: 'connector packages' },
]

export function Hero() {
  return (
    <section className="bg-topo">
      <div className="bg-grid">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
            <div>
              <div className="eyebrow mb-6">DEFEND · OSS · MIT</div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight">
                Your LLM app&rsquo;s
                <br />
                <span className="bonk-accent">immune system.</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
                Nine ship-ready security layers chain into a single{' '}
                <code className="font-mono text-[var(--color-bonk-cyan-light)]">
                  GuardrailEngine
                </code>{' '}
                that catches prompt injection, jailbreaks, secret leaks, PII, and
                command-injection across <strong>22 framework, LLM, and RAG connectors</strong>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.npmjs.com/package/@blackunicorn/bonklm"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <Terminal className="size-4" />
                  npx @blackunicorn/bonklm
                </a>
                <Link href="/playground" className="btn-secondary">
                  Try the playground <ArrowRight className="size-4" />
                </Link>
                <a
                  href="https://github.com/BlackUnicornSecurity/bonklm"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Github className="size-4" /> Star on GitHub
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STATS.map((s) => (
                  <div key={s.l} className="stat-tile">
                    <dd className="stat-n">{s.n}</dd>
                    <dt className="stat-l">{s.l}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="hidden lg:block">
              <Image
                src="/images/logo-square.png"
                alt="BonkLM mark"
                width={320}
                height={320}
                className="rounded-3xl shadow-[var(--shadow-glow-cyan)]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
