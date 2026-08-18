import React from 'react'

export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="mb-6">
      {eyebrow && <p className="text-xs font-semibold tracking-wide uppercase text-teal mb-1">{eyebrow}</p>}
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink">{title}</h1>
      {subtitle && <p className="text-ink/60 mt-1.5 text-sm">{subtitle}</p>}
    </header>
  )
}

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-card shadow-card border border-line/60 p-5 ${className}`}>
      {children}
    </div>
  )
}

export function Field({ label, children }) {
  return (
    <label className="block mb-4">
      <span className="block text-xs font-semibold text-ink/60 uppercase tracking-wide mb-1.5">{label}</span>
      {children}
    </label>
  )
}

export function Input(props) {
  return (
    <input
      {...props}
      className={`focus-ring w-full rounded-lg border border-line bg-sand/40 px-3 py-2 text-sm text-ink placeholder:text-ink/35 ${props.className || ''}`}
    />
  )
}

export function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`focus-ring w-full rounded-lg border border-line bg-sand/40 px-3 py-2 text-sm text-ink placeholder:text-ink/35 ${props.className || ''}`}
    />
  )
}

export function Select({ children, ...props }) {
  return (
    <select {...props} className="focus-ring w-full rounded-lg border border-line bg-sand/40 px-3 py-2 text-sm text-ink">
      {children}
    </select>
  )
}

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-teal text-white hover:bg-teal-dark',
    ghost: 'bg-transparent text-teal border border-teal/30 hover:bg-teal/10',
    danger: 'bg-alert text-white hover:bg-alert-dark',
  }
  return (
    <button
      {...props}
      className={`focus-ring rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export function Badge({ children, tone = 'teal' }) {
  const tones = {
    teal: 'bg-teal/10 text-teal',
    gold: 'bg-gold/15 text-gold',
    alert: 'bg-alert-light text-alert-dark',
  }
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>
}

export function EmptyState({ title, body }) {
  return (
    <div className="text-center py-10 px-4 border border-dashed border-line rounded-card">
      <p className="font-display text-lg font-medium text-ink/80">{title}</p>
      {body && <p className="text-sm text-ink/50 mt-1">{body}</p>}
    </div>
  )
}
