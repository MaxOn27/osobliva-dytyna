// Усі налаштування збору — в одному місці.
export const config = {
  centerName: 'Буковинський центр комплексної реабілітації для дітей з інвалідністю «Особлива дитина»',
  centerShort: 'Особлива дитина',
  city: 'Чернівці',
  address: 'бульвар Героїв Крут, 11/13, м. Чернівці',

  jarUrl: 'https://send.monobank.ua/jar/AY81jbvdgb',
  goal: 41000,
  // Запасне значення, якщо raised.json недоступний.
  // Автоматично оновлюється з Monobank (див. scripts/fetch-jar.mjs).
  raised: 100,
  // Адреса Cloudflare Worker, що віддає суму банки (див. worker/README.md).
  // Порожньо — сайт бере суму з raised.json.
  raisedApi: 'https://osobliva-dytyna-jar.osobliva-dytyna.workers.dev',
  defaultAmount: 500,
  quickAmounts: [100, 200, 500, 1000],
  deadline: '2026-12-30T23:59:59+02:00',
}
