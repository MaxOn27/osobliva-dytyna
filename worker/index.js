// Cloudflare Worker: віддає суму банки Monobank для сайту.
// Секрети/змінні (див. worker/README.md): MONO_TOKEN (секрет), JAR_ID, ALLOWED_ORIGINS.
// Monobank дозволяє 1 запит/хв на токен, тому відповідь кешується на 60 с.

const TTL_MS = 60_000
let cache = { at: 0, data: null }

const norm = (v) => String(v ?? '').replace(/^jar\//, '')

async function loadJar(env) {
  const res = await fetch('https://api.monobank.ua/personal/client-info', {
    headers: { 'X-Token': env.MONO_TOKEN },
  })
  if (!res.ok) throw new Error(`Monobank API: ${res.status}`)
  const { jars = [] } = await res.json()
  const jar = jars.find((j) => norm(j.sendId) === norm(env.JAR_ID) || j.id === env.JAR_ID)
  if (!jar) throw new Error('jar not found')
  return { raised: jar.balance / 100, updatedAt: new Date().toISOString() }
}

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || ''
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)
  const h = { Vary: 'Origin' }
  if (allowed.includes(origin)) h['Access-Control-Allow-Origin'] = origin
  return h
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env)
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: { ...cors, 'Access-Control-Allow-Methods': 'GET', 'Access-Control-Max-Age': '86400' },
      })
    }
    if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405, headers: cors })

    const now = Date.now()
    if (!cache.data || now - cache.at > TTL_MS) {
      try {
        cache = { at: now, data: await loadJar(env) }
      } catch (e) {
        // Віддаємо останнє відоме значення, якщо воно є.
        if (!cache.data) {
          return new Response(JSON.stringify({ error: 'unavailable' }), {
            status: 502,
            headers: { ...cors, 'Content-Type': 'application/json' },
          })
        }
      }
    }
    return new Response(JSON.stringify(cache.data), {
      headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=30' },
    })
  },
}
