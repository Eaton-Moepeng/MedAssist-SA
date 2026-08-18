import React, { useState } from 'react'
import { PageHeader, Card, Button } from '../components/ui.jsx'
import { store } from '../lib/store.js'

export default function Settings() {
  const [settings, setSettings] = useState(store.getSettings())

  function toggle(key) {
    const updated = { ...settings, [key]: !settings[key] }
    setSettings(updated)
    store.saveSettings(updated)
  }

  function exportData() {
    const data = {
      profile: store.getProfile(),
      contacts: store.getContacts(),
      medications: store.getMedications(),
      history: store.getHistory(),
      settings: store.getSettings(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'medassist-sa-export.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function clearAll() {
    if (!confirm('This removes all locally stored data on this device. Continue?')) return
    Object.keys(localStorage)
      .filter(k => k.startsWith('medassist-sa:v1:'))
      .forEach(k => localStorage.removeItem(k))
    window.location.reload()
  }

  return (
    <div>
      <PageHeader eyebrow="Preferences" title="Settings" subtitle="All your data stays on this device unless you export it." />

      <Card className="mb-4 divide-y divide-line">
        <ToggleRow label="Large text" desc="Increase base font size app-wide" checked={settings.largeText} onChange={() => toggle('largeText')} />
        <ToggleRow label="High contrast" desc="Stronger colour contrast for readability" checked={settings.highContrast} onChange={() => toggle('highContrast')} />
        <ToggleRow label="Offline reminder" desc="Show a note that this app works without internet" checked={settings.offlineReminder} onChange={() => toggle('offlineReminder')} />
      </Card>

      <Card className="mb-4">
        <p className="font-display font-semibold text-ink mb-1">Export your data</p>
        <p className="text-sm text-ink/55 mb-3">Download everything you've entered as a JSON file.</p>
        <Button variant="ghost" onClick={exportData}>Export as JSON</Button>
      </Card>

      <Card className="!border-alert/30">
        <p className="font-display font-semibold text-ink mb-1">Clear all data</p>
        <p className="text-sm text-ink/55 mb-3">Permanently removes everything stored on this device.</p>
        <Button variant="danger" onClick={clearAll}>Clear all data</Button>
      </Card>
    </div>
  )
}

function ToggleRow({ label, desc, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
      <div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        <p className="text-xs text-ink/50">{desc}</p>
      </div>
      <button
        onClick={onChange}
        className={`focus-ring w-11 h-6 rounded-full transition-colors relative ${checked ? 'bg-teal' : 'bg-line'}`}
        aria-pressed={checked}
      >
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )
}
