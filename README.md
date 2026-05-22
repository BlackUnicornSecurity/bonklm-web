# bonklm-web

Marketing site + live in-browser playground for [BonkLM](https://github.com/BlackUnicornSecurity/bonklm) — LLM Security Guardrails for Node.js.

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS v4
- `@blackunicorn/bonklm` (live in browser via dynamic import)

## Dev

```bash
pnpm install
pnpm dev      # http://localhost:4200
pnpm build
pnpm start
```

## Routes

- `/` — landing (hero, 9 layers, connector matrix, code example)
- `/playground` — paste prompts, run validators in-browser, see verdict

## Brand

Palette + assets adapted from BU-WEB. Logos under `public/images/`.
