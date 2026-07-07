const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// Ledger form: 2026-07-07 — time as material, set in mono.
export function stamp(date: string | Date): string {
  const d = new Date(date)
  const m = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${d.getUTCFullYear()}-${m}-${day}`
}

// Reading form: 7 Jul 2026
export function prettyDate(date: string | Date): string {
  const d = new Date(date)
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

export function monthYear(date: string | Date): string {
  const d = new Date(date)
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

export const STATUS_LABEL: Record<string, string> = {
  live: 'Live',
  building: 'In development',
  experiment: 'Experiment',
  paused: 'Paused',
}

export const KIND_LABEL: Record<string, string> = {
  milestone: 'Milestone',
  progress: 'Progress',
  launch: 'Launch',
  note: 'Note',
}
