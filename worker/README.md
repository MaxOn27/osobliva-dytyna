# Worker: актуальна сума банки

1. Акаунт на https://dash.cloudflare.com (безкоштовно).
2. У папці `worker`:
   - `npx wrangler login`
   - `npx wrangler secret put MONO_TOKEN`  (вставте токен Monobank у запит)
   - `npx wrangler deploy`
3. Wrangler виведе адресу на кшталт `https://osobliva-dytyna-jar.<ім'я>.workers.dev`.
4. Вставте її в `src/config.js` у поле `raisedApi`, потім `git add . && git commit && git push`.
5. Коли підключите власний домен, додайте його в `ALLOWED_ORIGINS` у `wrangler.toml` і виконайте `npx wrangler deploy`.
