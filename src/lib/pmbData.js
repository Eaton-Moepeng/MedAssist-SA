// Reference data only — not a substitute for a medical scheme's official PMB
// determination. PMBs are set out in the Medical Schemes Act 131 of 1998,
// Annexure A, and include the Diagnosis Treatment Pairs (DTPs), the 26
// Chronic Disease List (CDL) conditions, and all emergency medical conditions.

export const CDL_CONDITIONS = [
  'Addison\u2019s disease', 'Asthma', 'Bipolar mood disorder', 'Bronchiectasis',
  'Cardiac failure', 'Cardiomyopathy', 'Chronic kidney disease', 'Chronic obstructive pulmonary disease (COPD)',
  'Coronary artery disease', 'Crohn\u2019s disease', 'Diabetes insipidus', 'Diabetes mellitus type 1',
  'Diabetes mellitus type 2', 'Dysrhythmias', 'Epilepsy', 'Glaucoma',
  'Haemophilia', 'HIV/AIDS', 'Hyperlipidaemia', 'Hypertension',
  'Hypothyroidism', 'Multiple sclerosis', 'Parkinson\u2019s disease', 'Rheumatoid arthritis',
  'Schizophrenia', 'Systemic lupus erythematosus (SLE)', 'Ulcerative colitis',
]

export const EMERGENCY_INDICATORS = [
  'Sudden and unexpected onset of a health condition',
  'Requires immediate medical or surgical treatment to avert death or serious impairment',
  'Includes trauma, poisoning, and acute complications of chronic conditions',
]

export const PMB_EXAMPLES = [
  { condition: 'Type 2 diabetes', category: 'Chronic Disease List (CDL)', note: 'Scheme must fund diagnosis, medicine and monitoring per the CDL algorithm, using Designated Service Providers where applicable.' },
  { condition: 'Heart attack (acute MI)', category: 'Emergency medical condition', note: 'Immediate emergency treatment and stabilisation must be funded in full, regardless of plan option or benefit limits.' },
  { condition: 'Appendicitis', category: 'Diagnosis Treatment Pair (DTP)', note: 'Surgical treatment for appendicitis is a listed DTP and must be covered as a PMB.' },
  { condition: 'HIV', category: 'Chronic Disease List (CDL)', note: 'Includes antiretroviral therapy and defined monitoring tests under the HIV PMB algorithm.' },
  { condition: 'Epilepsy', category: 'Chronic Disease List (CDL)', note: 'Chronic medication and monitoring for seizure control is a PMB-funded CDL condition.' },
  { condition: 'Motor vehicle accident trauma', category: 'Emergency medical condition', note: 'Emergency stabilisation is a PMB. Ongoing rehabilitation may fall outside PMB cover depending on scheme rules.' },
]

export function searchPMB(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const cdlHits = CDL_CONDITIONS
    .filter(c => c.toLowerCase().includes(q))
    .map(c => ({ condition: c, category: 'Chronic Disease List (CDL)', note: 'This condition appears on the 26 CDL conditions. Chronic medicine and monitoring should be funded by your scheme\u2019s PMB benefit, often via a Designated Service Provider (DSP) and formulary.' }))
  const exampleHits = PMB_EXAMPLES.filter(e => e.condition.toLowerCase().includes(q))
  const merged = [...exampleHits, ...cdlHits.filter(c => !exampleHits.some(e => e.condition.toLowerCase() === c.condition.toLowerCase()))]
  return merged
}
