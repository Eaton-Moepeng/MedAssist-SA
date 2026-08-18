import React, { useState } from 'react'
import { PageHeader, Card, Field, Input, Textarea, Select, Button } from '../components/ui.jsx'
import { store } from '../lib/store.js'

const BLOOD_TYPES = ['Unknown', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']

export default function Profile() {
  const [profile, setProfile] = useState(store.getProfile())
  const [saved, setSaved] = useState(false)

  function set(field, value) {
    setProfile(p => ({ ...p, [field]: value }))
    setSaved(false)
  }

  function save(e) {
    e.preventDefault()
    store.saveProfile(profile)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <PageHeader eyebrow="Your details" title="Medical Profile" subtitle="Kept on this device only, ready to show a paramedic or doctor." />
      <form onSubmit={save}>
        <Card className="mb-4">
          <Field label="Full name">
            <Input value={profile.fullName} onChange={e => set('fullName', e.target.value)} placeholder="Full legal name" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date of birth">
              <Input type="date" value={profile.dateOfBirth} onChange={e => set('dateOfBirth', e.target.value)} />
            </Field>
            <Field label="ID number">
              <Input value={profile.idNumber} onChange={e => set('idNumber', e.target.value)} placeholder="13-digit SA ID" />
            </Field>
          </div>
          <Field label="Blood type">
            <Select value={profile.bloodType} onChange={e => set('bloodType', e.target.value)}>
              {BLOOD_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
            </Select>
          </Field>
        </Card>

        <Card className="mb-4">
          <Field label="Allergies">
            <Textarea rows={2} value={profile.allergies} onChange={e => set('allergies', e.target.value)} placeholder="e.g. Penicillin, peanuts" />
          </Field>
          <Field label="Chronic conditions">
            <Textarea rows={2} value={profile.chronicConditions} onChange={e => set('chronicConditions', e.target.value)} placeholder="e.g. Type 2 diabetes, hypertension" />
          </Field>
        </Card>

        <Card className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/50 mb-3">Medical aid</p>
          <Field label="Scheme name">
            <Input value={profile.medicalAidScheme} onChange={e => set('medicalAidScheme', e.target.value)} placeholder="e.g. Discovery Health" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Membership number">
              <Input value={profile.medicalAidNumber} onChange={e => set('medicalAidNumber', e.target.value)} />
            </Field>
            <Field label="Plan option">
              <Input value={profile.medicalAidPlan} onChange={e => set('medicalAidPlan', e.target.value)} placeholder="e.g. Classic Saver" />
            </Field>
          </div>
        </Card>

        <div className="flex items-center gap-3">
          <Button type="submit">Save profile</Button>
          {saved && <span className="text-sm text-teal font-medium">Saved</span>}
        </div>
      </form>
    </div>
  )
}
