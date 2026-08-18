import React, { useState } from 'react'
import { PageHeader, Card, Field, Input, Textarea, Select, Button, EmptyState } from '../components/ui.jsx'
import { store } from '../lib/store.js'

const TYPES = ['Condition', 'Procedure', 'Hospital visit', 'Vaccination', 'Test result']

export default function MedicalHistory() {
  const [entries, setEntries] = useState(store.getHistory())
  const [form, setForm] = useState({ type: TYPES[0], title: '', notes: '', occurredOn: '' })

  function add(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    const updated = store.addHistoryEntry(form)
    setEntries(updated)
    setForm({ type: TYPES[0], title: '', notes: '', occurredOn: '' })
  }

  function remove(id) {
    setEntries(store.removeHistoryEntry(id))
  }

  return (
    <div>
      <PageHeader eyebrow="Your record" title="Medical History" subtitle="A running log of conditions, procedures and visits." />

      <Card className="mb-6">
        <form onSubmit={add}>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type">
              <Select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </Select>
            </Field>
            <Field label="Date">
              <Input type="date" value={form.occurredOn} onChange={e => setForm(f => ({ ...f, occurredOn: e.target.value }))} />
            </Field>
          </div>
          <Field label="Title">
            <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Appendectomy" required />
          </Field>
          <Field label="Notes">
            <Textarea rows={2} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Details, hospital, doctor..." />
          </Field>
          <Button type="submit">Add entry</Button>
        </form>
      </Card>

      {entries.length === 0 ? (
        <EmptyState title="No history yet" body="Entries you add will appear here, newest first." />
      ) : (
        <div className="space-y-2">
          {entries.map(e => (
            <Card key={e.id}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display font-semibold text-ink">{e.title}</p>
                  <p className="text-xs text-ink/50 mt-0.5">{e.type}{e.occurredOn ? ` · ${e.occurredOn}` : ''}</p>
                  {e.notes && <p className="text-sm text-ink/60 mt-1.5">{e.notes}</p>}
                </div>
                <button onClick={() => remove(e.id)} className="focus-ring text-xs text-alert/70 hover:text-alert">Remove</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
