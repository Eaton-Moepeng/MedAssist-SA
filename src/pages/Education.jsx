import React, { useState } from 'react'
import { PageHeader, Card } from '../components/ui.jsx'

const ARTICLES = [
  {
    title: 'Managing hypertension day to day',
    tag: 'Chronic care',
    body: 'High blood pressure often has no symptoms, which is why regular checks matter. Reduce salt intake, stay active most days, take medication consistently even when you feel fine, and monitor readings at home if you can. Uncontrolled hypertension raises your risk of stroke and heart failure.',
  },
  {
    title: 'Living well with type 2 diabetes',
    tag: 'Chronic care',
    body: 'Blood sugar management combines diet, activity and, for many people, medication. Aim for consistent meal timing, more fibre and fewer refined carbohydrates, and regular movement. Check your feet daily for cuts or sores, since diabetes can reduce sensation and slow healing.',
  },
  {
    title: 'When a fever needs urgent attention',
    tag: 'Symptoms',
    body: 'Most fevers resolve with rest, fluids and paracetamol. Seek care urgently if a fever is above 39.5\u00b0C, lasts more than three days, comes with a stiff neck or rash, or occurs in an infant under three months.',
  },
  {
    title: 'Understanding your medical aid PMBs',
    tag: 'Medical aid',
    body: 'Prescribed Minimum Benefits are a legal floor of cover every registered medical scheme must provide, regardless of which plan you\u2019re on. They cover the 26 Chronic Disease List conditions, defined Diagnosis Treatment Pairs, and all emergencies. Knowing this helps you challenge an unfair claim rejection.',
  },
  {
    title: 'First aid basics for the home',
    tag: 'Emergency prep',
    body: 'Keep a basic kit with plasters, gauze, antiseptic, gloves and a thermometer. For burns, cool with running water for 20 minutes. For bleeding, apply firm direct pressure. For suspected fractures, immobilise and avoid moving the person unnecessarily.',
  },
  {
    title: 'Recognising the signs of a stroke',
    tag: 'Emergency prep',
    body: 'Use FAST: Face drooping, Arm weakness, Speech difficulty, Time to call emergency services. Stroke treatment is time-critical — the sooner someone gets to hospital, the better the chance of limiting lasting damage.',
  },
]

export default function Education() {
  const [open, setOpen] = useState(null)

  return (
    <div>
      <PageHeader eyebrow="Learn" title="Health Education" subtitle="Plain-language guides on common conditions and emergency basics." />
      <div className="space-y-2">
        {ARTICLES.map((a, i) => (
          <Card key={i} className="cursor-pointer" >
            <button className="w-full text-left focus-ring" onClick={() => setOpen(open === i ? null : i)}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-teal uppercase tracking-wide">{a.tag}</p>
                  <p className="font-display font-semibold text-ink mt-0.5">{a.title}</p>
                </div>
                <span className="text-ink/40 text-sm">{open === i ? '\u2212' : '+'}</span>
              </div>
              {open === i && <p className="text-sm text-ink/65 mt-3 leading-relaxed">{a.body}</p>}
            </button>
          </Card>
        ))}
      </div>
    </div>
  )
}
