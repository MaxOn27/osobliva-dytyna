// Читає суму банки Monobank і пише public/raised.json.
// Потрібен секрет MONO_TOKEN (токен з https://api.monobank.ua).
// Без токена або при помилці нічого не ламає: сайт покаже config.raised.
import { writeFileSync, mkdirSync } from 'node:fs'

const token = process.env.MONO_TOKEN
const jarId = process.env.JAR_ID || 'AY81jbvdgb'

if (!token) {
  console.log('MONO_TOKEN не задано — пропускаю оновлення суми.')
  process.exit(0)
}

try {
  const res = await fetch('https://api.monobank.ua/personal/client-info', {
    headers: { 'X-Token': token },
  })
  if (!res.ok) throw new Error(`Monobank API: ${res.status}`)
  const { jars = [] } = await res.json()

  // Monobank віддає sendId з префіксом "jar/", тому порівнюємо без нього.
  const norm = (v) => String(v ?? '').replace(/^jar\//, '')
  const jar = jars.find((j) => norm(j.sendId) === norm(jarId) || j.id === jarId)
  if (!jar) {
    console.log('Банку не знайдено. Доступні банки (sendId — назва):')
    for (const j of jars) console.log(` - ${j.sendId} — ${j.title}`)
    process.exit(0)
  }

  mkdirSync('public', { recursive: true })
  writeFileSync(
    'public/raised.json',
    JSON.stringify({ raised: jar.balance / 100, updatedAt: new Date().toISOString() }),
  )
  console.log(`Оновлено: ${jar.balance / 100} ₴ ("${jar.title}")`)
} catch (e) {
  console.log('Не вдалося оновити суму:', e.message)
  process.exit(0)
}
