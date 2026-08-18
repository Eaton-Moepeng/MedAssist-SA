import React from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, Card, Badge } from '../components/ui.jsx'
import { store } from '../lib/store.js'

const TILES = [
  { to: '/profile', title: 'Medical Profile', desc: 'Your key health details, always on hand' },
  { to: '/symptom-checker', title: 'Symptom Checker', desc: 'Quick guidance on what to do next' },
  { to: '/pmb-checker', title: 'PMB Checker', desc: 'Check Prescribed Minimum Benefit eligibility' },
  { to: '/icd10', title: 'ICD-10 Lookup', desc: 'Search diagnosis codes' },
  { to: '/medical-history', title: 'Medical History', desc: 'Log conditions, procedures and visits' },
  { to: '/medications', title: 'Medications', desc: 'Track what you\u2019re taking and when' },
  { to: '/emergency-contacts', title: 'Emergency Contacts', desc: 'People to call in a crisis' },
  { to: '/emergency-numbers', title: 'Emergency Numbers', desc: 'National and private response lines' },
  { to: '/education', title: 'Health Education', desc: 'Plain-language guides on common conditions' },
]

export default function Dashboard() {
  const profile = store.getProfile()
  const meds = store.getMedications().filter(m => m.active)

  return (
    <div>
      <PageHeader
        eyebrow="MedAssist SA"
        title={profile.fullName ? `Hi, ${profile.fullName.split(' ')[0]}` : 'Welcome'}
        subtitle="Your comprehensive South African healthcare companion."
      />

      <Link to="/emergency-mode">
        <Card className="!bg-alert !border-alert-dark mb-6 flex items-center justify-between">
          <div>
            <p className="text-white font-display font-semibold text-lg">In an emergency?</p>
            <p className="text-white/80 text-sm mt-0.5">Open Emergency Mode for one-tap numbers and your critical info</p>
          </div>
          <Badge tone="gold">SOS</Badge>
        </Card>
      </Link>

      {meds.length > 0 && (
        <Card className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/50 mb-2">Active medications</p>
          <ul className="text-sm divide-y divide-line">
            {meds.slice(0, 4).map(m => (
              <li key={m.id} className="py-1.5 flex justify-between">
                <span>{m.name}</span>
                <span className="text-ink/50">{m.dosage}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {TILES.map(t => (
          <Link key={t.to} to={t.to}>
            <Card className="h-full hover:border-teal/50 transition-colors">
              <p className="font-display font-semibold text-ink">{t.title}</p>
              <p className="text-sm text-ink/55 mt-1">{t.desc}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
