// Local-first data layer.
// Base44 apps normally persist entities (Profile, MedicalHistory, Medication, etc.)
// to a hosted backend. Since this app runs standalone, everything here is
// persisted to localStorage instead. Swap `read`/`write` for real API calls
// later if you want a server (see README for notes on adding Supabase/Express).

const NS = 'medassist-sa:v1:'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(NS + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(NS + key, JSON.stringify(value))
  return value
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export const store = {
  // ---- Medical profile (single record) ----
  getProfile: () => read('profile', {
    fullName: '', dateOfBirth: '', idNumber: '', bloodType: '',
    allergies: '', chronicConditions: '', medicalAidScheme: '',
    medicalAidNumber: '', medicalAidPlan: '',
  }),
  saveProfile: (profile) => write('profile', profile),

  // ---- Emergency contacts (list) ----
  getContacts: () => read('contacts', []),
  saveContacts: (list) => write('contacts', list),
  addContact: (c) => {
    const list = store.getContacts()
    list.push({ id: uid(), ...c })
    return write('contacts', list)
  },
  removeContact: (id) => write('contacts', store.getContacts().filter(c => c.id !== id)),

  // ---- Medications (list) ----
  getMedications: () => read('medications', []),
  addMedication: (m) => {
    const list = store.getMedications()
    list.push({ id: uid(), active: true, ...m })
    return write('medications', list)
  },
  updateMedication: (id, patch) => {
    const list = store.getMedications().map(m => m.id === id ? { ...m, ...patch } : m)
    return write('medications', list)
  },
  removeMedication: (id) => write('medications', store.getMedications().filter(m => m.id !== id)),

  // ---- Medical history entries (list) ----
  getHistory: () => read('history', []),
  addHistoryEntry: (e) => {
    const list = store.getHistory()
    list.unshift({ id: uid(), date: new Date().toISOString(), ...e })
    return write('history', list)
  },
  removeHistoryEntry: (id) => write('history', store.getHistory().filter(e => e.id !== id)),

  // ---- Symptom checker log (list) ----
  getSymptomLogs: () => read('symptomLogs', []),
  addSymptomLog: (entry) => {
    const list = store.getSymptomLogs()
    list.unshift({ id: uid(), date: new Date().toISOString(), ...entry })
    return write('symptomLogs', list)
  },

  // ---- Settings ----
  getSettings: () => read('settings', {
    largeText: false, highContrast: false, offlineReminder: true,
  }),
  saveSettings: (s) => write('settings', s),
}
