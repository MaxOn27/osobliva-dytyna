import { useEffect, useState } from 'react'
import { config } from './config'

const POLL_MS = 60_000

async function getJson(url) {
  const r = await fetch(url, { cache: 'no-store' })
  if (!r.ok) throw new Error(String(r.status))
  return r.json()
}

// Порядок: Worker (актуально до хвилини) → raised.json (оновлює GitHub Actions) → config.raised.
export function useRaised() {
  const [raised, setRaised] = useState(config.raised)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const sources = []
      if (config.raisedApi) sources.push(config.raisedApi)
      sources.push(`./raised.json?t=${Date.now()}`)
      for (const url of sources) {
        try {
          const d = await getJson(url)
          if (Number.isFinite(d.raised) && d.raised >= 0) {
            if (!cancelled) setRaised(Math.round(d.raised))
            return
          }
        } catch { /* пробуємо наступне джерело */ }
      }
    }

    load()
    const id = setInterval(load, POLL_MS)
    return () => { cancelled = true; clearInterval(id) }
  }, [])

  return raised
}
