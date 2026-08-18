import React, { useState, useMemo } from 'react'
import { PageHeader, Card, Button, Badge } from '../components/ui.jsx'
import { SYMPTOMS, triage } from '../lib/symptomData.js'
import { store } from '../lib/store.js'

export default function SymptomChecker() {
  const [selected, setSelected] = useState([])
  const result = useMemo(() => triage(selected), [selected])

  function toggle(id) {
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  }

  function logResult() {
    store.addSymptomLog({ symptoms: selected.map(id => SYMPTOMS.find(s => s.id === id)?.label), level: result.level })
    setSelected([])
  }

  const toneMap = { emergency: 'alert', urgent: 'gold', routine: 'teal', none: 'teal' }

  return (
    <div>
      <PageHeader
        eyebrow="Not a diagnosis"
        title="Symptom Checker"
        subtitle="Select what you're experiencing for general guidance on urgency. This does not replace professional medical advice."
      />

      <Card className="mb-4">
        <div className="flex flex-wrap gap-2">
          {SYMPTOMS.map(s => (
            <button
              key={s.id}
              onClick={() => toggle(s.id)}
              className={`focus-ring rounded-full px-3 py-1.5 text-sm border transition-colors ${
                selected.includes(s.id)
                  ? 'bg-teal text-white border-teal'
                  : 'bg-sand/40 text-ink/70 border-line hover:border-teal/40'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="font-display font-semibold text-lg">{result.title}</p>
          {result.level !== 'none' && <Badge tone={toneMap[result.level]}>{result.level}</Badge>}
        </div>
        <p className="text-sm text-ink/70">{result.advice}</p>
        {result.action && <p className="text-sm font-semibold text-ink mt-3">{result.action}</p>}
      </Card>

      {selected.length > 0 && (
        <Button variant="ghost" onClick={logResult}>Save this check to my history</Button>
      )}

      <p className="text-xs text-ink/40 mt-6">
        If symptoms are severe or rapidly worsening, don't wait — call 10177 or 112 immediately.
      </p>
    </div>
  )
}
