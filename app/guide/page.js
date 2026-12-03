'use client';
// Step-by-step setup of the iPhone Shortcut + daily automation.
// Keep in sync with docs/SHORTCUT.md.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '../../components/AppProvider.js';

const STEPS = {
  en: [
    ['Create the Shortcut', 'Open the Shortcuts app → tap + (top right) → tap the name at the top and call it “Road to Mordor”.'],
    ['Find today’s steps', 'Tap “Add Action”, search for Find Health Samples and add it. Set: Type is Steps, Start Date is Today. Wear an Apple Watch too? Tap “Add Filter” → Source is your iPhone, so steps aren’t counted twice.'],
    ['Add them up', 'Search for Calculate Statistics and add it. Change it so it says Sum of Health Samples (tap the word next to it if it shows Average).'],
    ['Send them to the journey', 'Search for Get Contents of URL and add it. Tap the URL field and paste the address above. Then put the cursor at the very end of the address and tap Statistics in the bar above the keyboard, so the number is added after “steps=”. Tap the arrow (Show More) → Method: POST.'],
    ['See where you are', 'Search for Show Notification and add it. Tap its text and choose Contents of URL. Now tap ▶ at the bottom to test: you get a message saying how far you have walked.'],
    ['Run it every evening', 'Automation tab → + → Time of Day → 21:30, Daily → Next → choose “Road to Mordor” → set Run Immediately (turn off “Notify When Run”). Add a second one at 23:50 for late walks. Sending the same day again is safe: it replaces that day’s number.'],
    ['Missed a day?', 'If the phone didn’t sync, add or fix the day in the Journal (tap the day → Edit).'],
  ],
  ru: [
    ['Создайте команду', 'Откройте приложение «Команды» → нажмите + (справа вверху) → нажмите на название и назовите «Дорога в Мордор».'],
    ['Найдите шаги за сегодня', 'Нажмите «Добавить действие», найдите «Найти образцы Здоровья» и добавьте. Укажите: Тип — Шаги, Дата начала — Сегодня. Носите Apple Watch? «Добавить фильтр» → Источник — ваш iPhone, чтобы шаги не считались дважды.'],
    ['Сложите их', 'Найдите «Вычислить статистику» и добавьте. Должно быть: Сумма образцов Здоровья (нажмите на слово рядом, если там «Среднее»).'],
    ['Отправьте их в поход', 'Найдите «Получить содержимое URL» и добавьте. Нажмите на поле URL и вставьте адрес выше. Поставьте курсор в самый конец адреса и нажмите «Статистика» над клавиатурой, чтобы число добавилось после «steps=». Нажмите стрелку (Ещё) → Метод: POST.'],
    ['Узнайте, где вы', 'Найдите «Показать уведомление» и добавьте. Нажмите на его текст и выберите «Содержимое URL». Нажмите ▶ внизу для проверки: придёт сообщение, сколько вы прошли.'],
    ['Запуск каждый вечер', 'Вкладка «Автоматизация» → + → Время суток → 21:30, Ежедневно → Далее → выберите «Дорога в Мордор» → «Запускать сразу» (выключите «Уведомлять при запуске»). Добавьте вторую на 23:50 для поздних прогулок. Повторная отправка безопасна: она заменяет число за день.'],
    ['Пропустили день?', 'Если телефон не отправил шаги, добавьте или исправьте день в Дневнике (нажмите на день → Изменить).'],
  ],
};

export default function GuidePage() {
  const { t, lang, key, me } = useApp();
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(location.origin), []);
  const url = `${origin}/api/steps?key=${key || 'YOUR-KEY'}${me && me.id !== 'w1' ? `&walker=${me.id}` : ''}&format=text${lang === 'ru' ? '&lang=ru' : ''}&steps=`;

  return (
    <div className="page guide">
      <Link href="/settings" className="back">‹ {t('back')}</Link>
      <h1 className="title">{t('guideTitle')}</h1>

      <section className="card">
        <p className="label">{t('guideAddress')}</p>
        <Copy text={url} masked={key ? url.replace(key, '••••••') : url} />
        <p className="muted small">{t('guideAddressNote')}</p>
      </section>

      <ol className="steps">
        {STEPS[lang].map(([title, body], i) => (
          <li key={i} className="card">
            <span className="num-badge">{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p className="muted small">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Copy({ text, masked }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="copy">
      <code>{masked}</code>
      <button
        className="btn small"
        onClick={async () => {
          try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
        }}
      >
        {copied ? '✓' : 'Copy'}
      </button>
    </div>
  );
}
