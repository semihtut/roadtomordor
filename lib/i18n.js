// All interface text, in English and Russian. Place names and stories live in
// content/route.js. Add a key to BOTH languages (tests check they match).

export const LANGS = ['en', 'ru'];

export const STRINGS = {
  en: {
    appName: 'Road to Mordor',
    tabJourney: 'Journey',
    tabMap: 'Map',
    tabJournal: 'Journal',
    tabSettings: 'Settings',

    dayOfQuest: 'Day {day} of your quest',
    youAreAt: 'You are at',
    youAreNear: 'On the road to',
    walked: 'You walked',
    inMiddleEarth: 'In Middle-earth',
    kmLeftLine: '{km} km to Mount Doom · 1 km of yours = {scale} km there',
    toMountDoom: 'To Mount Doom',
    today: 'Today',
    stepsUnit: 'steps',
    nextStop: 'Next stop',
    inKm: 'in {km} km ≈ {steps} steps',
    frodoAhead: 'Frodo & Sam are {km} km ahead',
    frodoBehind: 'You are {km} km ahead of Frodo & Sam',
    frodoSame: 'You are walking right beside Frodo & Sam',
    frodoAt: '{state} near {place}',
    frodoResting: 'resting',
    frodoWalking: 'walking',
    goalReached: 'Daily goal reached',
    ofGoal: '{pct}% of your daily goal',
    noStepsYet: 'No steps yet today. Go for a walk!',

    mapTitle: 'Map of the Journey',
    between: 'Between',
    toGo: '{km} km to go',
    you: 'You',
    frodo: 'Frodo & Sam',
    centerOnMe: 'Show me',

    arrivedLabel: 'New place reached · day {day}',
    continueJourney: 'Continue the journey',
    arrivedStats: '{km} km · {steps} steps',
    frodoArrivedOn: 'Frodo arrived on day {day}',

    journalTitle: 'Journal',
    thisWeek: 'This week',
    distance: 'Distance',
    goal: 'goal',
    viaShortcut: 'Shortcut',
    viaManual: 'Added by hand',
    addByHand: 'Add steps by hand',
    date: 'Date',
    steps: 'Steps',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    stepsOn: 'Steps on {date}',
    tapToEdit: 'Tap a day to edit or delete it.',
    saved: 'Saved',
    noHistory: 'Your journal is empty. Steps appear here once the Shortcut sends them or you add them by hand.',
    replaceNote: 'This replaces the steps already saved for that day.',

    settingsTitle: 'Settings',
    shortcutTitle: 'iPhone Shortcut',
    connected: 'Connected',
    notSynced: 'Waiting for the first sync',
    lastSync: 'Last sync {when}',
    howToShortcut: 'How to set up the Shortcut',
    lastCall: 'Last Shortcut call {when}',
    lastCallNone: 'No Shortcut call has reached the server yet. Check the address in the Shortcut: it must start with this app’s address.',
    questStarted: 'Quest started',
    stepLength: 'Step length',
    dailyKm: 'Daily walk',
    showFrodo: 'Show Frodo & Sam',
    language: 'Language',
    on: 'On',
    off: 'Off',
    metres: 'm',
    totalNote: 'Walk {daily} km a day (≈{goal} steps) and you reach Mount Doom on day {days}, together with Frodo & Sam. Your real walk is {real} km (≈{steps} steps); every real km takes you {scale} km through Middle-earth ({km} km in all).',
    newJourney: 'Start a new journey',
    newJourneyConfirm: 'Start again from Bag End? Your old steps stay in the journal, but the journey begins today.',
    resetAll: 'Erase everything',
    resetConfirm: 'Erase all steps and settings? This cannot be undone.',
    storageMemory: 'Warning: the server has no database yet, so steps are only kept until it restarts. See docs/DEPLOY.md.',
    keyTitle: 'Journey key',
    keyHint: 'The secret key from your server settings. The Shortcut uses the same key.',
    keyPlaceholder: 'Paste your journey key',
    connect: 'Connect',
    wrongKey: 'That key did not work. Check it and try again.',
    offline: 'Offline — showing your last saved journey.',
    loading: 'Opening the map…',
    errorLoading: 'Could not reach the server.',
    retry: 'Try again',

    finaleTitle: 'The Ring is destroyed',
    finaleText: 'You walked every step from the Shire to the fires of Mount Doom. The quest is done.',
    finaleDay: 'Day {day}',
    days: 'days',
    km: 'km',
    seeMap: 'See the whole road',

    walkerN: 'Walker {n}',
    walkersTitle: 'Walkers',
    thisPhone: 'This phone belongs to',
    yourName: 'Your name',
    namePlaceholder: 'e.g. Semih',
    addWalker: 'Add a walker',
    addWalkerPrompt: 'Name of the new walker (e.g. your spouse):',
    setupLink: 'Invite link for {name}’s phone (not for the Shortcut)',
    setupLinkNote: 'Send this to {name}. Opening it on their iPhone connects the app to their own journey; then they set up their own Shortcut from Settings.',
    otherAhead: '{name} is {km} km ahead of you',
    otherBehind: 'You are {km} km ahead of {name}',
    otherSame: '{name} is walking right beside you',
    otherAt: 'near {place} · {steps} steps today',
    guideTitle: 'Set up the iPhone Shortcut',
    back: 'Back',
    guideAddress: 'Your address for the Shortcut',
    guideAddressNote: 'It contains your secret key, so don’t share it. In the Shortcut, put the Health Samples variable at the very end, after “steps=”.',
  },

  ru: {
    appName: 'Дорога в Мордор',
    tabJourney: 'Путь',
    tabMap: 'Карта',
    tabJournal: 'Дневник',
    tabSettings: 'Настройки',

    dayOfQuest: 'День {day} вашего похода',
    youAreAt: 'Вы здесь',
    youAreNear: 'В пути к',
    walked: 'Вы прошли',
    inMiddleEarth: 'В Средиземье',
    kmLeftLine: 'до Роковой горы {km} км · ваш 1 км = {scale} км там',
    toMountDoom: 'До Роковой горы',
    today: 'Сегодня',
    stepsUnit: 'шагов',
    nextStop: 'Следующая остановка',
    inKm: 'через {km} км ≈ {steps} шагов',
    frodoAhead: 'Фродо и Сэм впереди на {km} км',
    frodoBehind: 'Вы опережаете Фродо и Сэма на {km} км',
    frodoSame: 'Вы идёте плечом к плечу с Фродо и Сэмом',
    frodoAt: '{state} у места «{place}»',
    frodoResting: 'отдыхают',
    frodoWalking: 'идут',
    goalReached: 'Дневная цель выполнена',
    ofGoal: '{pct}% дневной цели',
    noStepsYet: 'Сегодня шагов пока нет. Пора на прогулку!',

    mapTitle: 'Карта похода',
    between: 'Между',
    toGo: 'осталось {km} км',
    you: 'Вы',
    frodo: 'Фродо и Сэм',
    centerOnMe: 'Где я',

    arrivedLabel: 'Новое место · день {day}',
    continueJourney: 'Продолжить путь',
    arrivedStats: '{km} км · {steps} шагов',
    frodoArrivedOn: 'Фродо пришёл сюда на {day}-й день',

    journalTitle: 'Дневник',
    thisWeek: 'Эта неделя',
    distance: 'Расстояние',
    goal: 'цель',
    viaShortcut: 'Команда',
    viaManual: 'Вручную',
    addByHand: 'Добавить шаги вручную',
    date: 'Дата',
    steps: 'Шаги',
    save: 'Сохранить',
    cancel: 'Отмена',
    delete: 'Удалить',
    edit: 'Изменить',
    stepsOn: 'Шаги за {date}',
    tapToEdit: 'Нажмите на день, чтобы изменить или удалить его.',
    saved: 'Сохранено',
    noHistory: 'Дневник пока пуст. Шаги появятся здесь, когда их пришлёт команда или вы добавите их вручную.',
    replaceNote: 'Это заменит шаги, уже сохранённые за этот день.',

    settingsTitle: 'Настройки',
    shortcutTitle: 'Команда iPhone',
    connected: 'Подключено',
    notSynced: 'Ждём первую синхронизацию',
    lastSync: 'Последняя синхронизация {when}',
    howToShortcut: 'Как настроить команду',
    lastCall: 'Последний вызов команды {when}',
    lastCallNone: 'Ни один вызов команды ещё не дошёл до сервера. Проверьте адрес в команде: он должен начинаться с адреса этого приложения.',
    questStarted: 'Начало похода',
    stepLength: 'Длина шага',
    dailyKm: 'Прогулка в день',
    showFrodo: 'Показывать Фродо и Сэма',
    language: 'Язык',
    on: 'Вкл',
    off: 'Выкл',
    metres: 'м',
    totalNote: 'Проходите {daily} км в день (≈{goal} шагов) — и вы дойдёте до Роковой горы на {days}-й день, вместе с Фродо и Сэмом. Ваш настоящий путь — {real} км (≈{steps} шагов); каждый реальный километр — это {scale} км по Средиземью (всего {km} км).',
    newJourney: 'Начать новый поход',
    newJourneyConfirm: 'Начать заново из Бэг-Энда? Старые шаги останутся в дневнике, но поход начнётся сегодня.',
    resetAll: 'Стереть всё',
    resetConfirm: 'Стереть все шаги и настройки? Это нельзя отменить.',
    storageMemory: 'Внимание: у сервера пока нет базы данных, шаги хранятся только до его перезапуска. См. docs/DEPLOY.md.',
    keyTitle: 'Ключ похода',
    keyHint: 'Секретный ключ из настроек сервера. Команда использует тот же ключ.',
    keyPlaceholder: 'Вставьте ключ похода',
    connect: 'Подключить',
    wrongKey: 'Ключ не подошёл. Проверьте его и попробуйте ещё раз.',
    offline: 'Нет сети — показан последний сохранённый поход.',
    loading: 'Разворачиваем карту…',
    errorLoading: 'Не удалось связаться с сервером.',
    retry: 'Повторить',

    finaleTitle: 'Кольцо уничтожено',
    finaleText: 'Вы прошли каждый шаг от Шира до огня Роковой горы. Поход завершён.',
    finaleDay: 'День {day}',
    days: 'дней',
    km: 'км',
    seeMap: 'Посмотреть весь путь',

    walkerN: 'Путник {n}',
    walkersTitle: 'Путники',
    thisPhone: 'Этот телефон принадлежит',
    yourName: 'Ваше имя',
    namePlaceholder: 'например, Анна',
    addWalker: 'Добавить путника',
    addWalkerPrompt: 'Имя нового путника (например, супруга):',
    setupLink: 'Ссылка-приглашение для телефона: {name} (не для команды)',
    setupLinkNote: 'Отправьте её: {name}. Если открыть её на iPhone, приложение подключится к собственному походу; затем в Настройках можно настроить свою команду.',
    otherAhead: '{name} впереди вас на {km} км',
    otherBehind: 'Вы впереди: {name} отстаёт на {km} км',
    otherSame: '{name} идёт рядом с вами',
    otherAt: 'у места «{place}» · сегодня {steps} шагов',
    guideTitle: 'Настройка команды iPhone',
    back: 'Назад',
    guideAddress: 'Ваш адрес для команды',
    guideAddressNote: 'В нём ваш секретный ключ — никому его не показывайте. В команде вставьте переменную «Образцы Здоровья» в самый конец, после «steps=».',
  },
};

export function translate(lang, key, vars = {}) {
  const s = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
}

export const locale = (lang) => (lang === 'ru' ? 'ru-RU' : 'en-GB');

export function fmtInt(lang, n) {
  return new Intl.NumberFormat(locale(lang)).format(Math.round(n));
}

export function fmtKm(lang, km) {
  return new Intl.NumberFormat(locale(lang), { maximumFractionDigits: km < 100 ? 1 : 0 }).format(km);
}

/** 1.43M / 1,43 млн for big step counts. */
export function fmtBig(lang, n) {
  if (n < 100000) return fmtInt(lang, n);
  return new Intl.NumberFormat(locale(lang), { notation: 'compact', maximumFractionDigits: 2 }).format(n);
}

export function fmtDate(lang, key, opts = { day: 'numeric', month: 'short' }) {
  const [y, m, d] = key.split('-').map(Number);
  return new Intl.DateTimeFormat(locale(lang), { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function fmtWhen(lang, iso) {
  return new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
}

/** The text the Shortcut can show as a notification after syncing. */
export function shortcutMessage(lang, entries, s) {
  const steps = entries.length === 1 ? fmtInt(lang, entries[0].steps) : `${entries.length} ${lang === 'ru' ? 'дн.' : 'days'}`;
  const place = s.loc.current.name[lang];
  if (s.loc.done) {
    return lang === 'ru'
      ? `Сохранено: ${steps}. Кольцо уничтожено — вы дошли до Роковой горы!`
      : `Saved ${steps}. The Ring is destroyed — you reached Mount Doom!`;
  }
  return lang === 'ru'
    ? `Сохранено: ${steps} шагов. Всего вы прошли ${fmtKm(lang, s.realKm)} км — это ${fmtKm(lang, s.km)} км по Средиземью. Вы у места «${place}», до Роковой горы ${fmtKm(lang, s.loc.kmLeft)} км.`
    : `Saved ${steps} steps. You have walked ${fmtKm(lang, s.realKm)} km — that is ${fmtKm(lang, s.km)} km in Middle-earth. You are at ${place}, ${fmtKm(lang, s.loc.kmLeft)} km from Mount Doom.`;
}
