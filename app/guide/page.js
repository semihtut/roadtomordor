'use client';
// Step-by-step setup of the iPhone Shortcut + daily automation.
// Keep in sync with docs/SHORTCUT.md.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '../../components/AppProvider.js';

const STEPS = {
  en: [
    ['Create the Shortcut', 'Open the Shortcuts app → tap + → name it “Road to Mordor”.'],
    ['Read today’s steps', 'Add “Find Health Samples”: Type is Steps, Start Date is Today. If you also wear an Apple Watch, add the filter Source is your iPhone, so steps are not counted twice. Then add “Calculate Statistics”: Sum of Health Samples.'],
    ['Send them to the journey', 'Add “Get Contents of URL” with the address below. Method: POST. Headers: Authorization = Bearer + your key. Request Body: JSON with one field: steps (Number) = Statistics.'],
    ['See where you are (optional)', 'Add “Get Dictionary Value” for the key message, then “Show Notification”. After every sync you will see where you are on the road.'],
    ['Run it every evening', 'Automation tab → + → Time of Day → e.g. 21:30, Daily → choose the Shortcut → set “Run Immediately”. Add a second one at 23:50 to catch late steps. Sending the same day again is safe: it replaces that day’s total.'],
    ['Missed days', 'If the phone was off, add the steps by hand in the Journal, or send {"date": "2026-12-01", "steps": 8000} from the Shortcut.'],
  ],
  ru: [
    ['Создайте команду', 'Откройте приложение «Команды» → нажмите + → назовите её «Дорога в Мордор».'],
    ['Прочитайте шаги за сегодня', 'Добавьте «Найти образцы Здоровья»: Тип — Шаги, Дата начала — Сегодня. Если вы носите Apple Watch, добавьте фильтр Источник — ваш iPhone, чтобы шаги не считались дважды. Затем «Вычислить статистику»: Сумма образцов.'],
    ['Отправьте их в поход', 'Добавьте «Получить содержимое URL» с адресом ниже. Метод: POST. Заголовки: Authorization = Bearer + ваш ключ. Тело запроса: JSON с одним полем steps (Число) = Статистика.'],
    ['Узнайте, где вы (необязательно)', 'Добавьте «Получить значение из словаря» для ключа message, затем «Показать уведомление». После каждой синхронизации вы увидите, где вы на дороге.'],
    ['Запуск каждый вечер', 'Вкладка «Автоматизация» → + → Время суток → например 21:30, Ежедневно → выберите команду → «Запускать сразу». Добавьте вторую на 23:50 для поздних шагов. Повторная отправка безопасна: она заменяет итог за день.'],
    ['Пропущенные дни', 'Если телефон был выключен, добавьте шаги вручную в Дневнике или отправьте из команды {"date": "2026-12-01", "steps": 8000}.'],
  ],
};

export default function GuidePage() {
  const { t, lang, key } = useApp();
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(location.origin), []);
  const url = `${origin}/api/steps${lang === 'ru' ? '?lang=ru' : ''}`;

  return (
    <div className="page guide">
      <Link href="/settings" className="back">‹ {t('back')}</Link>
      <h1 className="title">{t('guideTitle')}</h1>

      <section className="card">
        <p className="label">URL</p>
        <Copy text={url} />
        <p className="label">Authorization</p>
        <Copy text={`Bearer ${key || '…'}`} secret={Boolean(key)} />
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

function Copy({ text, secret }) {
  const [shown, setShown] = useState(!secret);
  const [copied, setCopied] = useState(false);
  return (
    <div className="copy">
      <code onClick={() => setShown(true)}>{shown ? text : 'Bearer ••••••••'}</code>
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
