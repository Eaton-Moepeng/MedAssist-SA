import React from 'react'
import { Link } from 'react-router-dom'
import { store } from '../lib/store.js'
import { EMERGENCY_NUMBERS } from '../lib/emergencyNumbers.js'

export default function EmergencyMode() {
  const profile = store.getProfile()
  const contacts = store.getContacts()
  const primary = EMERGENCY_NUMBERS.slice(0, 3)

  return (
    <div className="fixed inset-0 z-40 bg-alert-dark text-white overflow-y-auto">
      <div className="max-w-md mx-auto px-5 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="font-display font-semibold text-lg">Emergency Mode</p>
          <Link to="/" className="focus-ring text-sm text-white/70 border border-white/30 rounded-lg px-3 py-1.5">Exit</Link>
        </div>

        <div className="space-y-2 mb-8">
          {primary.map(n => (
            <a key={n.name} href={`tel:${n.number.replace(/\s/g, '')}`} className="block">
              <div className="bg-white text-alert-dark rounded-card px-5 py-4 flex items-center justify-between shadow-card">
                <div>
                  <p className="font-display font-bold text-lg">{n.name}</p>
                  <p className="text-xs text-alert-dark/60">{n.note}</p>
                </div>
                <p className="font-mono font-bold text-xl">{n.number}</p>
              </div>
            </a>
          ))}
        </div>

        {(profile.fullName || profile.bloodType || profile.allergies || profile.chronicConditions) && (
          <div className="bg-white/10 rounded-card p-4 mb-6 border border-white/20">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60 mb-2">Critical info — show this to responders</p>
            {profile.fullName && <InfoRow label="Name" value={profile.fullName} />}
            {profile.bloodType && <InfoRow label="Blood type" value={profile.bloodType} />}
            {profile.allergies && <InfoRow label="Allergies" value={profile.allergies} />}
            {profile.chronicConditions && <InfoRow label="Chronic conditions" value={profile.chronicConditions} />}
            {profile.medicalAidScheme && <InfoRow label="Medical aid" value={`${profile.medicalAidScheme} ${profile.medicalAidNumber ? '· ' + profile.medicalAidNumber : ''}`} />}
          </div>
        )}

        {contacts.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60 mb-2">Your emergency contacts</p>
            <div className="space-y-2">
              {contacts.map(c => (
                <a key={c.id} href={`tel:${c.phone.replace(/\s/g, '')}`} className="block">
                  <div className="bg-white/10 border border-white/20 rounded-card px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{c.name}</p>
                      <p className="text-xs text-white/60">{c.relation}</p>
                    </div>
                    <p className="font-mono text-sm">{c.phone}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {contacts.length === 0 && !profile.fullName && (
          <p className="text-sm text-white/60 text-center mt-6">
            Add your profile and emergency contacts so they show up here when it matters most.
          </p>
        )}
      </div>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-1 text-sm">
      <span className="text-white/60">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  )
}
