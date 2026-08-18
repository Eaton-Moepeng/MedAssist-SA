import React, { useState } from 'react'
import { PageHeader, Card, Field, Input, Select, Button, EmptyState } from '../components/ui.jsx'
import { store } from '../lib/store.js'

const RELATIONS = ['Spouse/Partner', 'Parent', 'Child', 'Sibling', 'Friend', 'Doctor', 'Other']

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState(store.getContacts())
  const [form, setForm] = useState({ name: '', relation: RELATIONS[0], phone: '' })

  function add(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setContacts(store.addContact(form))
    setForm({ name: '', relation: RELATIONS[0], phone: '' })
  }

  function remove(id) {
    setContacts(store.removeContact(id))
  }

  return (
    <div>
      <PageHeader eyebrow="Who to call" title="Emergency Contacts" subtitle="People who should be notified if something happens to you." />

      <Card className="mb-6">
        <form onSubmit={add}>
          <Field label="Name">
            <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Relationship">
              <Select value={form.relation} onChange={e => setForm(f => ({ ...f, relation: e.target.value }))}>
                {RELATIONS.map(r => <option key={r}>{r}</option>)}
              </Select>
            </Field>
            <Field label="Phone number">
              <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="082 000 0000" required />
            </Field>
          </div>
          <Button type="submit">Add contact</Button>
        </form>
      </Card>

      {contacts.length === 0 ? (
        <EmptyState title="No emergency contacts yet" body="Add at least one — it shows up in Emergency Mode too." />
      ) : (
        <div className="space-y-2">
          {contacts.map(c => (
            <Card key={c.id} className="flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-ink">{c.name}</p>
                <p className="text-xs text-ink/50">{c.relation}</p>
              </div>
              <div className="flex items-center gap-3">
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="font-mono text-sm text-teal font-semibold">{c.phone}</a>
                <button onClick={() => remove(c.id)} className="focus-ring text-xs text-alert/70 hover:text-alert">Remove</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
