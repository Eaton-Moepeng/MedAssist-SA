// A simple, transparent rules-based triage helper. This is NOT a diagnostic
// tool — it maps selected symptoms to an urgency band and suggests next
// steps. Replace with a licensed triage algorithm (e.g. SATS) for clinical use.

export const SYMPTOMS = [
  { id: 'chest_pain', label: 'Chest pain or pressure', weight: 'emergency' },
  { id: 'breathing', label: 'Difficulty breathing', weight: 'emergency' },
  { id: 'unconscious', label: 'Loss of consciousness / unresponsive', weight: 'emergency' },
  { id: 'severe_bleeding', label: 'Severe or uncontrolled bleeding', weight: 'emergency' },
  { id: 'stroke_signs', label: 'Sudden weakness, slurred speech or facial droop', weight: 'emergency' },
  { id: 'high_fever', label: 'High fever (over 39\u00b0C)', weight: 'urgent' },
  { id: 'persistent_vomiting', label: 'Persistent vomiting or diarrhoea', weight: 'urgent' },
  { id: 'severe_pain', label: 'Severe abdominal pain', weight: 'urgent' },
  { id: 'dehydration', label: 'Signs of dehydration', weight: 'urgent' },
  { id: 'headache', label: 'Persistent headache', weight: 'routine' },
  { id: 'mild_fever', label: 'Mild fever (under 38.5\u00b0C)', weight: 'routine' },
  { id: 'cough', label: 'Cough or sore throat', weight: 'routine' },
  { id: 'rash', label: 'Skin rash', weight: 'routine' },
  { id: 'fatigue', label: 'Fatigue or general unwellness', weight: 'routine' },
  { id: 'joint_pain', label: 'Joint or muscle pain', weight: 'routine' },
]

export function triage(selectedIds) {
  const selected = SYMPTOMS.filter(s => selectedIds.includes(s.id))
  if (selected.some(s => s.weight === 'emergency')) {
    return {
      level: 'emergency',
      title: 'Seek emergency care now',
      advice: 'These symptoms can indicate a life-threatening condition. Call an ambulance immediately or get to your nearest emergency centre.',
      action: 'Call 10177 (ambulance) or 112 (mobile emergency) now.',
    }
  }
  if (selected.some(s => s.weight === 'urgent')) {
    return {
      level: 'urgent',
      title: 'See a doctor today',
      advice: 'These symptoms should be assessed by a healthcare professional within the next few hours. Visit an urgent care clinic, your GP, or an emergency centre if symptoms worsen.',
      action: 'Contact your GP, nearest clinic, or medical aid\u2019s telephonic nurse line today.',
    }
  }
  if (selected.length > 0) {
    return {
      level: 'routine',
      title: 'Monitor and manage at home',
      advice: 'These symptoms are usually manageable at home with rest and over-the-counter care. See a doctor if symptoms persist beyond a few days or worsen.',
      action: 'Rest, stay hydrated, and monitor. Book a routine GP appointment if it does not improve.',
    }
  }
  return {
    level: 'none',
    title: 'Select your symptoms',
    advice: 'Choose the symptoms you\u2019re experiencing above to get guidance.',
    action: '',
  }
}
