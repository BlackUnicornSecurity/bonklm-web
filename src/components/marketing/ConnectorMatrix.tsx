import { CONNECTOR_GROUPS } from '@/data/connectors'

export function ConnectorMatrix() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {CONNECTOR_GROUPS.map((group) => (
        <div
          key={group.group}
          className="rounded-xl bg-[var(--color-bg-secondary)] border border-[rgba(34,232,232,0.16)] p-6"
        >
          <h3 className="font-display text-lg font-semibold mb-4 text-[var(--color-text-primary)]">
            {group.group}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((c) => (
              <span key={c} className="connector-pill">
                <span className="connector-dot" />
                {c}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
