import React from 'react'
import { PageHeader, Card } from '../components/ui.jsx'
import { EMERGENCY_NUMBERS } from '../lib/emergencyNumbers.js'

export default function EmergencyNumbers() {
  return (
    <div>
      <PageHeader eyebrow="Always available" title="Emergency Numbers" subtitle="Tap a number to call directly." />
      <div className="space-y-2">
        {EMERGENCY_NUMBERS.map(n => (
          <a key={n.name} href={`tel:${n.number.replace(/\s/g, '')}`}>
            <Card className="flex items-center justify-between hover:border-alert/40 transition-colors">
              <div>
                <p className="font-display font-semibold text-ink">{n.name}</p>
                <p className="text-xs text-ink/50 mt-0.5">{n.note}</p>
              </div>
              <span className="font-mono font-semibold text-alert text-sm">{n.number}</span>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}
