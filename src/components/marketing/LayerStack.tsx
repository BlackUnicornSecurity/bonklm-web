import { BONKLM_LAYERS } from '@/data/layers'

export function LayerStack() {
  return (
    <ol className="grid gap-3" aria-label="BonkLM 9 security layers">
      {BONKLM_LAYERS.map((layer, i) => (
        <li key={layer.code} className="bonk-row">
          <div className="bonk-idx">{String(i + 1).padStart(2, '0')}</div>
          <div className="bonk-code">{layer.code}</div>
          <div>
            <div className="bonk-title">
              {layer.title}
              {layer.count && (
                <span className="ml-2 text-xs font-mono text-[var(--color-text-tertiary)]">
                  · {layer.count}
                </span>
              )}
            </div>
            <div className="bonk-desc">{layer.desc}</div>
          </div>
          <code className="bonk-module">{layer.module}</code>
        </li>
      ))}
    </ol>
  )
}
