import React, { useState } from 'react'
import { PageHeader, Card, Input, Badge, EmptyState } from '../components/ui.jsx'
import { searchPMB, PMB_EXAMPLES } from '../lib/pmbData.js'

export default function PMBChecker() {
  const [query, setQuery] = useState('')
  const results = query.trim() ? searchPMB(query) : PMB_EXAMPLES

  return (
    <div>
      <PageHeader
        eyebrow="Medical scheme rights"
        title="PMB Checker"
        subtitle="Prescribed Minimum Benefits are conditions every SA medical scheme must cover in full, regardless of your plan option."
      />

      <Card className="mb-4">
        <Input
          placeholder="Search a condition, e.g. diabetes, appendicitis, HIV"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </Card>

      {results.length === 0 ? (
        <EmptyState title="No matches" body="Try a different condition name, or check the Chronic Disease List directly." />
      ) : (
        <div className="space-y-3">
          {results.map((r, i) => (
            <Card key={i}>
              <div className="flex items-start justify-between gap-3">
                <p className="font-display font-semibold text-ink">{r.condition}</p>
                <Badge tone={r.category.includes('Emergency') ? 'alert' : r.category.includes('CDL') ? 'gold' : 'teal'}>
                  {r.category}
                </Badge>
              </div>
              <p className="text-sm text-ink/60 mt-2">{r.note}</p>
            </Card>
          ))}
        </div>
      )}

      <Card className="mt-6 !bg-teal/5 !border-teal/20">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal mb-2">What counts as a PMB</p>
        <ul className="text-sm text-ink/70 space-y-1 list-disc list-inside">
          <li>All 26 Chronic Disease List (CDL) conditions</li>
          <li>270+ Diagnosis Treatment Pairs (DTPs) for defined conditions</li>
          <li>Any emergency medical condition, regardless of diagnosis</li>
        </ul>
        <p className="text-xs text-ink/40 mt-3">
          Reference only — your scheme makes the final PMB determination. Contact your medical aid or the Council for Medical Schemes (0861 123 267) to confirm.
        </p>
      </Card>
    </div>
  )
}
