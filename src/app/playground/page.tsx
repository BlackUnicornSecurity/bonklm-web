import type { Metadata } from 'next'
import { Playground } from '@/components/playground/Playground'

export const metadata: Metadata = {
  title: 'Playground — BonkLM',
  description:
    'Run BonkLM\'s 5 detection layers (prompt injection, jailbreak, reformulation, secrets, PII) against any prompt. Stateless server-side route, nothing logged.',
}

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="eyebrow mb-4">Stateless · zero logging</div>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
        Playground
      </h1>
      <p className="text-lg text-[var(--color-text-secondary)] mb-10 max-w-2xl">
        Paste a prompt, pick which BonkLM layers to run, and get a verdict in milliseconds. Routed
        through a stateless Next.js handler that executes the same validators you&rsquo;d ship in
        production. No prompt is logged or persisted.
      </p>
      <Playground />
    </div>
  )
}
