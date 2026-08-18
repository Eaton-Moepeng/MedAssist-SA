import React, { useState } from 'react'
import { PageHeader, Card, Input, EmptyState } from '../components/ui.jsx'
import { searchICD10 } from '../lib/icd10Data.js'

export default function ICD10Lookup() {
  const [query, setQuery] = useState('')
  const results = searchICD10(query)

  return (
    <div>
      <PageHeader
        eyebrow="Diagnosis codes"
        title="ICD-10 Lookup"
        subtitle="Search a small offline sample set. For the full code list, use the NDOH ICD-10 reference."
      />

      <Card className="mb-4">
        <Input
          placeholder="Search by code or description, e.g. J45 or asthma"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </Card>

      {query.trim() === '' ? (
        <EmptyState title="Start typing to search" body="Try a code like I10, or a condition like 'diabetes'." />
      ) : results.length === 0 ? (
        <EmptyState title="No matches in the sample set" body="This offline dataset covers common conditions only." />
      ) : (
        <div className="space-y-2">
          {results.map(r => (
            <Card key={r.code} className="flex items-center gap-4 !py-3">
              <span className="font-mono font-semibold text-teal text-sm bg-teal/10 rounded-md px-2 py-1">{r.code}</span>
              <span className="text-sm text-ink/80">{r.desc}</span>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
