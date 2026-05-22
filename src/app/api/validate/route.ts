import { NextResponse, type NextRequest } from 'next/server'
import {
  validatePromptInjection,
  validateJailbreak,
  validateReformulation,
} from '@blackunicorn/bonklm/validators'
import {
  validateSecrets,
  redactPIIInStringSync,
} from '@blackunicorn/bonklm/guards'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_LEN = 10_000
const SUPPORTED_LAYERS = new Set([
  'prompt-injection',
  'jailbreak',
  'reformulation',
  'secret',
  'pii',
])

interface LayerResult {
  layer: string
  label: string
  allowed: boolean
  reason?: string
  risk_level?: string
  risk_score?: number
  findings_count?: number
  error?: string
}

function errMsg(e: unknown): string {
  return e instanceof Error ? e.message : String(e)
}

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'invalid JSON' }, { status: 400 })
  }

  const { prompt, layers } = body as { prompt?: unknown; layers?: unknown }

  if (typeof prompt !== 'string' || prompt.length === 0) {
    return NextResponse.json({ error: 'prompt required' }, { status: 400 })
  }
  if (prompt.length > MAX_LEN) {
    return NextResponse.json(
      { error: `prompt exceeds ${MAX_LEN} chars` },
      { status: 413 },
    )
  }
  if (!Array.isArray(layers) || layers.length === 0) {
    return NextResponse.json({ error: 'layers required' }, { status: 400 })
  }

  const requested = layers.filter(
    (l): l is string => typeof l === 'string' && SUPPORTED_LAYERS.has(l),
  )

  const start = performance.now()
  const out: LayerResult[] = []

  for (const layer of requested) {
    try {
      switch (layer) {
        case 'prompt-injection': {
          const r = validatePromptInjection(prompt)
          out.push({
            layer,
            label: 'Prompt Injection',
            allowed: r.allowed,
            reason: r.reason,
            risk_level: r.risk_level,
            risk_score: r.risk_score,
            findings_count: r.findings?.length ?? 0,
          })
          break
        }
        case 'jailbreak': {
          const r = validateJailbreak(prompt)
          out.push({
            layer,
            label: 'Jailbreak',
            allowed: r.allowed,
            reason: r.reason,
            risk_level: r.risk_level,
            risk_score: r.risk_score,
            findings_count: r.findings?.length ?? 0,
          })
          break
        }
        case 'reformulation': {
          const r = validateReformulation(prompt)
          out.push({
            layer,
            label: 'Reformulation',
            allowed: r.allowed,
            reason: r.reason,
            risk_level: r.risk_level,
            risk_score: r.risk_score,
            findings_count: r.findings?.length ?? 0,
          })
          break
        }
        case 'secret': {
          const r = validateSecrets(prompt)
          out.push({
            layer,
            label: 'Secrets',
            allowed: r.allowed,
            reason: r.reason,
            risk_level: r.risk_level,
            risk_score: r.risk_score,
            findings_count: r.findings?.length ?? 0,
          })
          break
        }
        case 'pii': {
          const redacted = redactPIIInStringSync(prompt)
          const detected = redacted !== prompt
          out.push({
            layer,
            label: 'PII',
            allowed: !detected,
            reason: detected ? 'PII detected (redaction applied)' : undefined,
            risk_level: detected ? 'medium' : 'none',
            findings_count: detected ? 1 : 0,
          })
          break
        }
      }
    } catch (e) {
      out.push({
        layer,
        label: layer,
        allowed: true,
        error: errMsg(e),
      })
    }
  }

  const ms = Math.round((performance.now() - start) * 1000) / 1000

  return NextResponse.json({ ms, layers: out })
}
