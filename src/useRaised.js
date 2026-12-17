import { useEffect, useState } from 'react'
import { config } from './config'

// Бере актуальну суму з raised.json (його оновлює GitHub Actions).
// Якщо файлу немає або він зламаний — показує config.raised.
export function useRaised() {
  const [raised, setRaised] = useState(config.raised)

  useEffect(() => {
    let cancelled = false
    fetch(`./raised.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!cancelled && Number.isFinite(d.raised) && d.raised >= 0) {
          setRaised(Math.round(d.raised))
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  return raised
}
