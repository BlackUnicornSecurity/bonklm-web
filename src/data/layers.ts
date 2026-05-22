export interface Layer {
  code: string
  title: string
  desc: string
  module: string
  count?: string
}

export const BONKLM_LAYERS: readonly Layer[] = [
  {
    code: 'PROMPT-INJ',
    title: 'Prompt Injection',
    desc: 'Blocks instruction override, system-prompt leak, and roleplay escapes.',
    module: 'validators/prompt-injection',
    count: '30 patterns',
  },
  {
    code: 'JAILBREAK',
    title: 'Jailbreak Detection',
    desc: 'Catches DAN, social engineering, adversarial framings, and persona attacks.',
    module: 'validators/jailbreak',
    count: '57 patterns',
  },
  {
    code: 'REFORM',
    title: 'Reformulation Guard',
    desc: 'Decodes base64, hex, leetspeak, and HTML-comment smuggling before scanning.',
    module: 'validators/reformulation',
    count: 'multi-layer',
  },
  {
    code: 'BOUNDARY',
    title: 'Boundary Detector',
    desc: 'Spots context-overflow and delimiter abuse used to pivot tool calls.',
    module: 'validators/boundary',
  },
  {
    code: 'PII',
    title: 'PII Guard',
    desc: 'Detects SSN, email, phone, addresses across US, EU, and international formats.',
    module: 'guards/pii',
    count: '30+ patterns',
  },
  {
    code: 'SECRET',
    title: 'Secret Guard',
    desc: 'Flags leaked API keys, tokens, AWS creds, GitHub tokens, JWT, and more.',
    module: 'guards/secret',
    count: '36 types',
  },
  {
    code: 'XSS',
    title: 'XSS Safety',
    desc: 'Strips reflected XSS, DOM-based payloads, and svg/script smuggles.',
    module: 'guards/xss',
  },
  {
    code: 'BASH',
    title: 'Bash Safety',
    desc: 'Blocks command-injection patterns in shell-execution tool calls.',
    module: 'guards/bash',
  },
  {
    code: 'STREAM',
    title: 'Streaming Validator',
    desc: 'Chunk-level inspection of LLM streams. Cuts off mid-flight if a layer trips.',
    module: 'engine/streaming',
  },
] as const
