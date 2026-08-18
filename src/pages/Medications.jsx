import React, { useState } from 'react'
import { PageHeader, Card, Field, Input, Button, EmptyState, Badge } from '../components/ui.jsx'
import { store } from '../lib/store.js'

export default function Medications() {
  const [meds, setMeds] = useState(store.getMedications())
  const [form, setForm] = useState({ name: '', dosage: '', frequency: '' })

  function add(e) {
    e.preventDefault()
    if (!form.name.trim()) return
    setMeds(store.addMedication(form))
    setForm({ name: '', dosage: '', frequency: '' })
  }

  function toggleActive(m) {
    setMeds(store.updateMedication(m.id, { active: !m.active }))
  }

  function remove(id) {
    setMeds(store.removeMedication(id))
  }

  return (
    <div>
      <PageHeader eyebrow="Track" title="Medications" subtitle="What you're taking, dosage and frequency." />

      <Card className="mb-6">
        <form onSubmit={add}>
          <Field label="Medication name">
            <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Metformin" required />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Dosage">
              <Input value={form.dosage} onChange={e => setForm(f => ({ ...f, dosage: e.target.value }))} placeholder="e.g. 500mg" />
            </Field>
            <Field label="Frequency">
              <Input value={form.frequency} onChange={e => setForm(f => ({ ...f, frequency: e.target.value }))} placeholder="e.g. Twice daily" />
            </Field>
          </div>
          <Button type="submit">Add medication</Button>
        </form>
      </Card>

      {meds.length === 0 ? (
        <EmptyState title="No medications logged" body="Add your current medications to keep them on hand." />
      ) : (
        <div className="space-y-2">
          {meds.map(m => (
            <Card key={m.id} className="flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-ink">{m.name}</p>
                <p className="text-xs text-ink/50">{[m.dosage, m.frequency].filter(Boolean).join(' · ')}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleActive(m)}>
                  <Badge tone={m.active ? 'teal' : 'gold'}>{m.active ? 'Active' : 'Paused'}</Badge>
                </button>
                <button onClick={() => remove(m.id)} className="focus-ring text-xs text-alert/70 hover:text-alert">Remove</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
