import Link from 'next/link'
import { ArrowRight, ShieldCheck, Zap, Boxes } from 'lucide-react'
import { Hero } from '@/components/marketing/Hero'
import { LayerStack } from '@/components/marketing/LayerStack'
import { ConnectorMatrix } from '@/components/marketing/ConnectorMatrix'
import { CodeExample } from '@/components/marketing/CodeExample'
import { CONNECTOR_TOTAL } from '@/data/connectors'

export default function Home() {
  return (
    <>
      <Hero />

      <Section eyebrow="Why BonkLM" title="Defense that ships with your code.">
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <Card
            icon={<ShieldCheck className="size-6 text-[var(--color-bonk-cyan)]" />}
            title="Deterministic by default"
            body="Pattern-based detection — no LLM-in-the-loop tax, no second model to run. Every verdict is reproducible."
          />
          <Card
            icon={<Zap className="size-6 text-[var(--color-bonk-cyan)]" />}
            title="Sub-millisecond hot path"
            body="Validators run in-process. No network hop, no rate limit, no provider outage to cascade."
          />
          <Card
            icon={<Boxes className="size-6 text-[var(--color-bonk-cyan)]" />}
            title={`${CONNECTOR_TOTAL} drop-in connectors`}
            body="Express, Fastify, Next.js, OpenAI, Anthropic, LangChain, ElizaOS, MCP — wire it once, protect everywhere."
          />
        </div>
      </Section>

      <Section eyebrow="Layer stack" title="Nine gates. One verdict.">
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mb-8">
          Each layer is a named module under{' '}
          <code className="bonk-module">packages/core/src</code>. Chain them, swap them, override
          them. Every call leaves a tamper-evident trace.
        </p>
        <LayerStack />
      </Section>

      <Section eyebrow="Connector matrix" title="Drop into any stack.">
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mb-8">
          {CONNECTOR_TOTAL} connector packages cover frameworks, LLM providers, agent runtimes,
          and RAG stores. Auto-detection in the install wizard wires the right pieces in seconds.
        </p>
        <ConnectorMatrix />
      </Section>

      <Section eyebrow="Drop-in example" title="Three sensitivity levels, four action modes.">
        <CodeExample />
      </Section>

      <Section eyebrow="Try it live" title="Paste a prompt. See it bonked.">
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mb-6">
          Stateless playground — runs the same validators you&rsquo;d ship in production against
          prompt injection, jailbreaks, secret leaks, and PII. No prompt is logged or persisted.
        </p>
        <Link href="/playground" className="btn-primary">
          Open playground <ArrowRight className="size-4" />
        </Link>
      </Section>
    </>
  )
}

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
      <div className="eyebrow mb-4">{eyebrow}</div>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight max-w-3xl mb-6">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Card({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-xl bg-[var(--color-bg-secondary)] border border-[rgba(34,232,232,0.16)] p-6">
      <div className="mb-4">{icon}</div>
      <h3 className="font-display text-xl font-semibold mb-2">{title}</h3>
      <p className="text-[var(--color-text-secondary)] leading-relaxed">{body}</p>
    </div>
  )
}
