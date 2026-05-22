const SNIPPET = `// Express + Anthropic — drop-in protection
import { GuardrailEngine } from '@blackunicorn/bonklm'
import { anthropicConnector } from '@blackunicorn/bonklm-anthropic'
import { expressMiddleware } from '@blackunicorn/bonklm-express'

const guard = new GuardrailEngine({
  sensitivity: 'standard',          // 'strict' | 'standard' | 'permissive'
  action: 'block',                  // 'block' | 'sanitize' | 'log' | 'allow'
  validators: ['prompt-injection', 'jailbreak', 'pii', 'secret'],
})

app.use(expressMiddleware(guard))
app.post('/chat', anthropicConnector(guard, anthropic))`

export function CodeExample() {
  return (
    <pre className="code-block" aria-label="Drop-in BonkLM example with Express and Anthropic">
      <code>{SNIPPET}</code>
    </pre>
  )
}
