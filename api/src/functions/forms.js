/* =====================================================================
   API сайта: принимает заявки с форм и отправляет их в Telegram.

   POST /api/booking  — бронь щенка      { puppy, name, phone, city }
   POST /api/request  — лист ожидания    { name, phone, breed, city }

   Нужны две переменные окружения (Azure Portal → Static Web App →
   Settings → Environment variables):
     TELEGRAM_BOT_TOKEN — токен бота от @BotFather
     TELEGRAM_CHAT_ID   — id чата, куда слать заявки (сестра / группа)
   ===================================================================== */
const { app } = require('@azure/functions');

const MAX = 200;

const clean = (v, max = MAX) =>
  String(v ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, max);

// Telegram parse_mode HTML требует экранировать эти символы
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const line = (label, value) => (value ? `${label}: ${html(value)}` : null);

async function sendToTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    const err = new Error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не заданы');
    err.code = 'not_configured';
    throw err;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });
  if (!res.ok) {
    const err = new Error(`Telegram ответил ${res.status}: ${await res.text()}`);
    err.code = 'send_failed';
    throw err;
  }
}

const langName = (v) => ({ uk: 'українська', en: 'англійська' }[clean(v, 5)] || '');

function buildBooking(b) {
  const data = { lang: langName(b.lang), puppy: clean(b.puppy, 300), name: clean(b.name), phone: clean(b.phone, 40), city: clean(b.city) };
  if (!data.name) return { error: 'missing_fields' };
  if (data.phone.replace(/\D/g, '').length < 7) return { error: 'bad_phone' };
  const text = [
    '🐶 <b>Бронь цуценяти</b>',
    line('Цуценя', data.puppy),
    line('Ім’я', data.name),
    line('Телефон', data.phone),
    line('Місто', data.city),
    line('Мова сайту', data.lang),
  ]
    .filter(Boolean)
    .join('\n');
  return { text };
}

function buildRequest(b) {
  const data = { lang: langName(b.lang), name: clean(b.name), phone: clean(b.phone, 40), breed: clean(b.breed, 60), city: clean(b.city) };
  if (!data.name) return { error: 'missing_fields' };
  if (data.phone.replace(/\D/g, '').length < 7) return { error: 'bad_phone' };
  const breeds = { poodle: 'Той-пудель', maltese: 'Мальтезе', bichon: 'Бішон фрізе', cavalier: 'Кавалер кінг чарльз спанієль', spitz: 'Померанський шпіц' };
  const text = [
    '📝 <b>Лист очікування</b>',
    line('Ім’я', data.name),
    line('Телефон', data.phone),
    line('Порода', breeds[data.breed] || data.breed || 'ще не вирішили'),
    line('Місто', data.city),
    line('Мова сайту', data.lang),
  ]
    .filter(Boolean)
    .join('\n');
  return { text };
}

function makeHandler(build) {
  return async (request, context) => {
    let body;
    try {
      body = await request.json();
    } catch {
      return { status: 400, jsonBody: { ok: false, error: 'bad_json' } };
    }
    if (!body || typeof body !== 'object') return { status: 400, jsonBody: { ok: false, error: 'bad_json' } };

    // Ловушка для ботов: скрытое поле, которое человек не видит и не заполняет
    if (clean(body.website)) return { status: 200, jsonBody: { ok: true } };

    const result = build(body);
    if (result.error) return { status: 400, jsonBody: { ok: false, error: result.error } };

    try {
      await sendToTelegram(result.text);
      return { status: 200, jsonBody: { ok: true } };
    } catch (err) {
      context.error(err);
      return { status: err.code === 'not_configured' ? 500 : 502, jsonBody: { ok: false, error: err.code || 'error' } };
    }
  };
}

app.http('booking', { route: 'booking', methods: ['POST'], authLevel: 'anonymous', handler: makeHandler(buildBooking) });
app.http('request', { route: 'request', methods: ['POST'], authLevel: 'anonymous', handler: makeHandler(buildRequest) });

// для локальной проверки
module.exports = { buildBooking, buildRequest, makeHandler };
