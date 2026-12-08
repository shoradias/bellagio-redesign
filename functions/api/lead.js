// Серверная функция Cloudflare Pages: POST /api/lead
// Принимает заявку из демо-формы и пересылает её Диасу в Telegram.
// Секреты не в коде: TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID задаются
// в настройках Cloudflare Pages (Settings → Variables and Secrets),
// а для запуска у себя — в файле .dev.vars (он в .gitignore).

const LIMITS = { name: 80, phone: 30, date: 10, time: 5, guests: 4, occasion: 40, comment: 1000 };

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

// Telegram с parse_mode HTML: экранируем всё, что ввёл посетитель.
// Ответы посетителю — на языке страницы, с которой пришла заявка (ru или kk).
const MSG = {
  ru: {
    unreadable: 'Не удалось прочитать заявку.',
    required: 'Заполните имя, телефон, дату и число гостей.',
    phone: 'Проверьте номер телефона: нужно не меньше 10 цифр, например +7 701 123 45 67.',
    send: 'Не получилось отправить заявку. Попробуйте позвонить.',
  },
  kk: {
    unreadable: 'Өтінімді оқу мүмкін болмады.',
    required: 'Атыңызды, телефонды, күнді және қонақтар санын толтырыңыз.',
    phone: 'Телефон нөмірін тексеріңіз: кемінде 10 цифр болуы керек, мысалы +7 701 123 45 67.',
    send: 'Өтінімді жіберу мүмкін болмады. Қоңырау шалып көріңіз.',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function onRequestPost({ request, env }) {
  // Называем только имена отсутствующих переменных (без значений) — чтобы было видно, что не так в настройках.
  const missing = ['TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID'].filter((k) => !env[k]);
  if (missing.length) {
    return json(500, { ok: false, error: 'Отправка не настроена на сервере.', missing });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: MSG.ru.unreadable });
  }

  // Ловушка для спам-ботов: скрытое поле, человек его не видит и не заполняет.
  if (data.website) return json(200, { ok: true });

  const f = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    f[key] = String(data[key] ?? '').trim().slice(0, max);
  }
  const kind = data.kind === 'banquet' ? 'banquet' : 'table';
  const lang = data.lang === 'kk' ? 'kk' : 'ru';
  const m = MSG[lang];

  const digits = f.phone.replace(/\D/g, '');
  if (!f.name || !f.phone || !f.date || !f.guests) {
    return json(400, { ok: false, error: m.required });
  }
  if (digits.length < 10 || digits.length > 15) {
    return json(400, { ok: false, error: m.phone });
  }

  const lines = [
    `<b>${kind === 'banquet' ? '🎉 Заявка на банкет' : '🍽 Бронь стола'}</b> (демо, концепт Bellagio)${lang === 'kk' ? ' · с казахской версии' : ''}`,
    '',
    `Имя: ${esc(f.name)}`,
    `Телефон: ${esc(f.phone)}`,
    `Дата: ${esc(f.date)}${f.time ? ' в ' + esc(f.time) : ''}`,
    `Гостей: ${esc(f.guests)}`,
  ];
  if (kind === 'banquet' && f.occasion) lines.push(`Повод: ${esc(f.occasion)}`);
  if (f.comment) lines.push(`Комментарий: ${esc(f.comment)}`);

  const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: lines.join('\n'), parse_mode: 'HTML' }),
  }).catch(() => null);

  if (!tg || !tg.ok) {
    return json(502, { ok: false, error: m.send });
  }
  return json(200, { ok: true });
}
