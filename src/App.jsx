import React, { useState } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'
import SymptomChecker from './pages/SymptomChecker.jsx'
import PMBChecker from './pages/PMBChecker.jsx'
import ICD10Lookup from './pages/ICD10Lookup.jsx'
import MedicalHistory from './pages/MedicalHistory.jsx'
import Education from './pages/Education.jsx'
import EmergencyNumbers from './pages/EmergencyNumbers.jsx'
import EmergencyContacts from './pages/EmergencyContacts.jsx'
import Medications from './pages/Medications.jsx'
import Settings from './pages/Settings.jsx'
import EmergencyMode from './pages/EmergencyMode.jsx'

const NAV = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/profile', label: 'Medical Profile' },
  { to: '/symptom-checker', label: 'Symptom Checker' },
  { to: '/pmb-checker', label: 'PMB Checker' },
  { to: '/icd10', label: 'ICD-10 Lookup' },
  { to: '/medical-history', label: 'Medical History' },
  { to: '/education', label: 'Health Education' },
  { to: '/emergency-numbers', label: 'Emergency Numbers' },
  { to: '/emergency-contacts', label: 'Emergency Contacts' },
  { to: '/medications', label: 'Medications' },
  { to: '/settings', label: 'Settings' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-sand text-ink font-body flex">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex md:flex-col md:w-64 border-r border-line bg-white/60 px-5 py-6 shrink-0">
        <Brand />
        <nav className="mt-8 flex-1 flex flex-col gap-1">
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `focus-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-teal text-white' : 'text-ink/70 hover:bg-teal/10 hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <SOSButton onClick={() => navigate('/emergency-mode')} compact />
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-30 bg-sand/95 backdrop-blur border-b border-line px-4 py-3 flex items-center justify-between">
        <Brand small />
        <button
          className="focus-ring text-sm font-semibold text-teal px-3 py-1.5 rounded-lg border border-teal/30"
          onClick={() => setMenuOpen(o => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden fixed top-14 inset-x-0 z-20 bg-white border-b border-line px-4 py-3 flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `focus-ring rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-teal text-white' : 'text-ink/70'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 min-w-0 pt-16 md:pt-0 pb-24 md:pb-0">
        <div className="max-w-3xl mx-auto px-5 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
            <Route path="/pmb-checker" element={<PMBChecker />} />
            <Route path="/icd10" element={<ICD10Lookup />} />
            <Route path="/medical-history" element={<MedicalHistory />} />
            <Route path="/education" element={<Education />} />
            <Route path="/emergency-numbers" element={<EmergencyNumbers />} />
            <Route path="/emergency-contacts" element={<EmergencyContacts />} />
            <Route path="/medications" element={<Medications />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/emergency-mode" element={<EmergencyMode />} />
          </Routes>
        </div>
      </main>

      {/* Mobile floating SOS */}
      <div className="md:hidden fixed bottom-5 right-5 z-30">
        <SOSButton onClick={() => navigate('/emergency-mode')} />
      </div>
    </div>
  )
}

function Brand({ small }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`rounded-full bg-teal text-gold-light flex items-center justify-center font-display font-semibold ${small ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm'}`}>
        M
      </div>
      <div>
        <p className={`font-display font-semibold leading-none ${small ? 'text-base' : 'text-lg'}`}>MedAssist SA</p>
        {!small && <p className="text-[11px] text-ink/50 mt-0.5">Your healthcare companion</p>}
      </div>
    </div>
  )
}

function SOSButton({ onClick, compact }) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring sos-pulse rounded-full bg-alert text-white font-display font-semibold shadow-card flex items-center justify-center gap-2 hover:bg-alert-dark transition-colors ${
        compact ? 'w-full py-3 text-sm' : 'w-16 h-16 text-xs flex-col'
      }`}
      aria-label="Open Emergency Mode"
    >
      {compact ? 'SOS · Emergency Mode' : <>SOS</>}
    </button>
  )
}
