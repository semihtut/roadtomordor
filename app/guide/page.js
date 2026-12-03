'use client';
// Step-by-step setup of the iPhone Shortcut + daily automation.
// Keep in sync with docs/SHORTCUT.md.
import Link from 'next/link';
import { useApp } from '../../components/AppProvider.js';
import { CopyBox, useShortcutUrl } from '../../components/ui.js';

const STEPS = {
  en: [
    ['Create the Shortcut', 'Open the Shortcuts app → tap + (top right) → tap the name at the top and call it “Road to Mordor”.'],
    ['Find today’s steps', 'Tap “Add Action”, search for Health Samples and add Find Health Samples. At the top, choose “where All of the following are true” (not Any). Keep only two filters: Type is Steps and Start Date is Today. Remove any other filter such as “Value is anything”, or you send every health sample you ever recorded. Wear an Apple Watch too? Add the filter Source is your iPhone, so steps aren’t counted twice.'],
    ['Send them to the journey', 'Search for Get Contents of URL and add it. Tap the URL field and paste the address above. Put the cursor at the very end, after “steps=”, and tap Health Samples in the bar above the keyboard: a blue bubble appears. The server adds the samples up for you. (If you added “Calculate the Sum”, use its result instead: it is called Calculation Result.)'],
    ['See where you are', 'Search for Show Notification and add it. Tap its text and choose Contents of URL. Now tap ▶ at the bottom to test: you get a message saying how far you have walked.'],
    ['Run it every evening', 'Automation tab → + → Time of Day → 21:30, Daily → Next → choose “Road to Mordor” → set Run Immediately (turn off “Notify When Run”). Add a second one at 23:50 for late walks. Sending the same day again is safe: it replaces that day’s number.'],
    ['Something wrong?', 'Settings → iPhone Shortcut shows exactly what the server received last time. Missed a day? Add or fix it in the Journal (tap the day → Edit).'],
  ],
  ru: [
    ['Создайте команду', 'Откройте приложение «Команды» → нажмите + (справа вверху) → нажмите на название и назовите «Дорога в Мордор».'],
    ['Найдите шаги за сегодня', 'Нажмите «Добавить действие», найдите «образцы Здоровья» и добавьте «Найти образцы Здоровья». Вверху выберите «если Все из следующих условий верны» (не «Любое»). Оставьте только два фильтра: Тип — Шаги и Дата начала — Сегодня. Удалите другие фильтры, например «Значение — что угодно», иначе отправятся все записи Здоровья за всё время. Носите Apple Watch? Добавьте фильтр Источник — ваш iPhone, чтобы шаги не считались дважды.'],
    ['Отправьте их в поход', 'Найдите «Получить содержимое URL» и добавьте. Нажмите на поле URL и вставьте адрес выше. Поставьте курсор в самый конец, после «steps=», и нажмите «Образцы Здоровья» над клавиатурой — появится синий значок. Сервер сам сложит все образцы. (Если вы добавили «Вычислить сумму», используйте её результат — «Результат вычисления».)'],
    ['Узнайте, где вы', 'Найдите «Показать уведомление» и добавьте. Нажмите на его текст и выберите «Содержимое URL». Нажмите ▶ внизу для проверки: придёт сообщение, сколько вы прошли.'],
    ['Запуск каждый вечер', 'Вкладка «Автоматизация» → + → Время суток → 21:30, Ежедневно → Далее → выберите «Дорога в Мордор» → «Запускать сразу» (выключите «Уведомлять при запуске»). Добавьте вторую на 23:50 для поздних прогулок. Повторная отправка безопасна: она заменяет число за день.'],
    ['Что-то не так?', 'Настройки → Команда iPhone показывают, что сервер получил в последний раз. Пропустили день? Добавьте или исправьте его в Дневнике (нажмите на день → Изменить).'],
  ],
};

export default function GuidePage() {
  const { t, lang } = useApp();
  const { url, masked } = useShortcutUrl();

  return (
    <div className="page guide">
      <Link href="/settings" className="back">‹ {t('back')}</Link>
      <h1 className="title">{t('guideTitle')}</h1>

      <section className="card">
        <p className="label">{t('guideAddress')}</p>
        <CopyBox text={url} masked={masked} />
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
