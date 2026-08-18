// Small curated ICD-10 sample set for offline lookup. Not exhaustive —
// the full ICD-10 has ~14,000 4th/5th character codes. For production use,
// import the WHO or NDOH ICD-10 CSV and load it the same way.

export const ICD10_SAMPLE = [
  { code: 'A09', desc: 'Diarrhoea and gastroenteritis of presumed infectious origin' },
  { code: 'B20', desc: 'HIV disease resulting in infectious and parasitic diseases' },
  { code: 'E10', desc: 'Type 1 diabetes mellitus' },
  { code: 'E11', desc: 'Type 2 diabetes mellitus' },
  { code: 'E66', desc: 'Obesity' },
  { code: 'F32', desc: 'Depressive episode' },
  { code: 'F41', desc: 'Other anxiety disorders' },
  { code: 'G40', desc: 'Epilepsy' },
  { code: 'I10', desc: 'Essential (primary) hypertension' },
  { code: 'I21', desc: 'Acute myocardial infarction' },
  { code: 'I50', desc: 'Heart failure' },
  { code: 'J18', desc: 'Pneumonia, organism unspecified' },
  { code: 'J45', desc: 'Asthma' },
  { code: 'K35', desc: 'Acute appendicitis' },
  { code: 'K29', desc: 'Gastritis and duodenitis' },
  { code: 'M06', desc: 'Rheumatoid arthritis' },
  { code: 'M54', desc: 'Dorsalgia (back pain)' },
  { code: 'N39', desc: 'Other disorders of urinary system (incl. UTI)' },
  { code: 'O80', desc: 'Single spontaneous delivery' },
  { code: 'R10', desc: 'Abdominal and pelvic pain' },
  { code: 'R50', desc: 'Fever of other and unknown origin' },
  { code: 'S06', desc: 'Intracranial injury' },
  { code: 'S72', desc: 'Fracture of femur' },
  { code: 'T14', desc: 'Injury, unspecified body region' },
  { code: 'Z00', desc: 'General examination and investigation of persons without complaint or diagnosis' },
]

export function searchICD10(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return ICD10_SAMPLE.filter(e =>
    e.code.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q)
  )
}
