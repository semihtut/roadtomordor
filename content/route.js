// The road from Bag End to Mount Doom — the single source of truth for the journey.
//
// Distances (`mi`) are miles from Bag End along Frodo's route, based on popular
// atlas-style estimates (total ≈ 1,779 mi ≈ 2,863 km). They are approximations,
// not canon. See docs/ROUTE.md before changing them.
//
// Map positions (`x`, `y`) are in MAP UNITS: the map image is drawn on a
// 900 × 1205 canvas (see MAP below), whatever the real pixel size of the file.
// Calibrate with `npm run map:debug` (skill: calibrate-map).
//
// `scene` is a file name in public/scenes/<scene>.webp. The scene of the last
// waypoint you passed is the picture on the Journey screen.
// `major: true` waypoints get a label on the map and an arrival card.
// `labelSide: 'left'` puts the map label on the left of the dot (near the right edge).

export const MILE_KM = 1.609344;

export const MAP = {
  src: '/map/middle-earth.webp',
  width: 900,
  height: 1205,
};

export const WAYPOINTS = [
  {
    id: 'bag-end', mi: 0, x: 130, y: 230, scene: 'shire', major: true,
    name: { en: 'Bag End, the Shire', ru: 'Бэг-Энд, Шир' },
    short: { en: 'The Shire', ru: 'Шир' },
    text: {
      en: 'A round green door, a last look at the garden, and the road goes ever on. Your journey begins.',
      ru: 'Круглая зелёная дверь, последний взгляд на сад — и дорога уходит вдаль. Ваше путешествие начинается.',
    },
  },
  {
    id: 'woody-end', mi: 18, x: 170, y: 295, scene: 'shire',
    name: { en: 'Woody End', ru: 'Лесистый Край' },
    text: {
      en: 'Under the trees of the Woody End a dark rider sniffs the air. Best to keep off the road for a while.',
      ru: 'Под деревьями Лесистого Края чёрный всадник принюхивается к ветру. Лучше на время сойти с дороги.',
    },
  },
  {
    id: 'bucklebury-ferry', mi: 42, x: 214, y: 335, scene: 'bucklebury-ferry', major: true,
    name: { en: 'Bucklebury Ferry', ru: 'Баклбери-перевоз' },
    text: {
      en: 'A lantern swings over the Brandywine. You leap onto the raft just as a shadow reaches the far bank.',
      ru: 'Над Брендивином качается фонарь. Вы запрыгиваете на паром, когда тень уже у другого берега.',
    },
  },
  {
    id: 'old-forest', mi: 52, x: 240, y: 170, scene: 'old-forest', major: true,
    name: { en: 'The Old Forest', ru: 'Старый лес' },
    text: {
      en: 'The trees lean in and the paths shift behind you. This forest is awake, and it is not friendly.',
      ru: 'Деревья склоняются над тропой, а дорожки за спиной меняются. Этот лес не спит — и он недобрый.',
    },
  },
  {
    id: 'bombadil', mi: 62, x: 290, y: 115, scene: 'old-forest',
    name: { en: "Tom Bombadil's House", ru: 'Дом Тома Бомбадила' },
    text: {
      en: 'Singing, firelight and a supper of bread and honey. A strange, merry refuge at the edge of the forest.',
      ru: 'Песни, огонь в очаге, хлеб и мёд на ужин. Странное и весёлое убежище на краю леса.',
    },
  },
  {
    id: 'barrow-downs', mi: 78, x: 325, y: 180, scene: 'barrow-downs', major: true,
    name: { en: 'The Barrow-downs', ru: 'Могильники' },
    text: {
      en: 'Fog rolls over the old mounds and the standing stones look like watchers. Walk quickly and do not linger.',
      ru: 'Туман стелется над древними курганами, а стоячие камни похожи на стражей. Идите быстрее и не задерживайтесь.',
    },
  },
  {
    id: 'bree', mi: 135, x: 298, y: 250, scene: 'bree', major: true,
    name: { en: 'Bree', ru: 'Бри' },
    text: {
      en: 'Rain, a crowded inn and warm beer. In the corner a hooded stranger is watching you over his pipe.',
      ru: 'Дождь, шумный трактир и тёплое пиво. В углу незнакомец в капюшоне следит за вами поверх трубки.',
    },
  },
  {
    id: 'midgewater', mi: 165, x: 350, y: 222, scene: 'bree',
    name: { en: 'Midgewater Marshes', ru: 'Комариные топи' },
    text: {
      en: 'Endless reeds and endless midges. Every step squelches, and the hills ahead never seem to come closer.',
      ru: 'Бесконечные камыши и бесконечная мошкара. Каждый шаг хлюпает, а холмы впереди всё не приближаются.',
    },
  },
  {
    id: 'weathertop', mi: 245, x: 380, y: 168, scene: 'weathertop', major: true,
    name: { en: 'Weathertop', ru: 'Заверть' },
    text: {
      en: 'A ring of broken stones on a bald hill. You keep the fire small tonight, and your back to the wall.',
      ru: 'Кольцо разбитых камней на лысом холме. Этой ночью костёр маленький, а спина — у стены.',
    },
  },
  {
    id: 'last-bridge', mi: 300, x: 395, y: 262, scene: 'trollshaws',
    name: { en: 'The Last Bridge', ru: 'Последний мост' },
    text: {
      en: 'Three old arches over the Hoarwell. On the bridge lies something green and shining — a sign from a friend.',
      ru: 'Три старых арки над Буйной. На мосту блестит что-то зелёное — знак от друга.',
    },
  },
  {
    id: 'trollshaws', mi: 330, x: 345, y: 318, scene: 'trollshaws', major: true,
    name: { en: 'The Trollshaws', ru: 'Троллистое нагорье' },
    text: {
      en: 'Three huge trolls stand in a clearing, turned to stone long ago. Birds nest on their heads now.',
      ru: 'На поляне стоят три огромных тролля, давным-давно обращённых в камень. Теперь на их головах гнездятся птицы.',
    },
  },
  {
    id: 'ford-of-bruinen', mi: 450, x: 318, y: 368, scene: 'ford-of-bruinen', major: true,
    name: { en: 'The Ford of Bruinen', ru: 'Брод через Бруинен' },
    text: {
      en: 'The riders are right behind you — and then the river rises in a white roar of foaming horses.',
      ru: 'Всадники уже за спиной — и тут река встаёт белой стеной, пенясь, как табун коней.',
    },
  },
  {
    id: 'rivendell', mi: 458, x: 342, y: 412, scene: 'rivendell', major: true,
    name: { en: 'Rivendell', ru: 'Ривенделл' },
    text: {
      en: 'A hidden valley of waterfalls, music and soft beds. Rest here — the hardest roads are still ahead.',
      ru: 'Тайная долина водопадов, музыки и мягких постелей. Отдохните — самые трудные дороги ещё впереди.',
    },
  },
  {
    id: 'hollin', mi: 600, x: 250, y: 515, scene: 'caradhras',
    name: { en: 'Hollin', ru: 'Остранна' },
    text: {
      en: 'Holly trees and empty ruins. Black crows circle overhead — someone wants to know where you are going.',
      ru: 'Остролист и пустые руины. Над головой кружат чёрные вороны — кто-то хочет знать, куда вы идёте.',
    },
  },
  {
    id: 'caradhras', mi: 650, x: 432, y: 468, scene: 'caradhras', major: true,
    name: { en: 'The Pass of Caradhras', ru: 'Перевал Карадраса' },
    text: {
      en: 'Snow up to your waist and a wind that wants you gone. The mountain is against you; you must turn back.',
      ru: 'Снег по пояс и ветер, который гонит прочь. Гора против вас — придётся повернуть назад.',
    },
  },
  {
    id: 'moria-gate', mi: 705, x: 365, y: 590, scene: 'moria-doors', major: true,
    name: { en: 'The Doors of Moria', ru: 'Врата Мории' },
    short: { en: 'Moria', ru: 'Мория' },
    text: {
      en: 'Silver lines glow on the cliff by a dark, still lake. Speak the right word, and the doors will open.',
      ru: 'У тёмного неподвижного озера на скале светятся серебряные линии. Скажи верное слово — и двери откроются.',
    },
  },
  {
    id: 'khazad-dum', mi: 745, x: 460, y: 600, scene: 'moria-halls', major: true,
    name: { en: 'The Bridge of Khazad-dûm', ru: 'Мост Казад-дума' },
    text: {
      en: 'Endless pillars in the dark, drums in the deep, and a narrow bridge over fire. Do not look down.',
      ru: 'Бесконечные колонны во тьме, барабаны в глубине и узкий мост над огнём. Не смотрите вниз.',
    },
  },
  {
    id: 'dimrill-dale', mi: 752, x: 530, y: 540, scene: 'moria-halls',
    name: { en: 'Dimrill Dale', ru: 'Димрильский дол' },
    text: {
      en: 'Daylight again, a cold lake under the mountains, and a long silence for those who did not come out.',
      ru: 'Снова дневной свет, холодное озеро под горами и долгое молчание о тех, кто не вышел.',
    },
  },
  {
    id: 'lothlorien', mi: 800, x: 555, y: 405, scene: 'lothlorien', major: true,
    name: { en: 'Lothlórien', ru: 'Лотлориэн' },
    text: {
      en: 'Golden leaves, silver trunks and lanterns high in the branches. Time moves differently in this wood.',
      ru: 'Золотые листья, серебряные стволы и фонари высоко в ветвях. В этом лесу время течёт иначе.',
    },
  },
  {
    id: 'brown-lands', mi: 950, x: 632, y: 382, scene: 'anduin-argonath',
    name: { en: 'The Great River', ru: 'Великая река' },
    text: {
      en: 'Grey elven boats on the Anduin. Days of paddling between bare brown lands — and something swimming behind.',
      ru: 'Серые эльфийские лодки на Андуине. Дни на вёслах среди бурых пустошей — и кто-то плывёт следом.',
    },
  },
  {
    id: 'sarn-gebir', mi: 1120, x: 660, y: 420, scene: 'anduin-argonath',
    name: { en: 'The Rapids of Sarn Gebir', ru: 'Пороги Сарн-Гебир' },
    text: {
      en: 'White water and arrows in the night. You carry the boats around the rapids along an old portage-way.',
      ru: 'Бурная вода и стрелы в ночи. Вы обносите лодки мимо порогов по старой волоковой тропе.',
    },
  },
  {
    id: 'argonath', mi: 1150, x: 681, y: 456, scene: 'anduin-argonath', major: true,
    name: { en: 'The Argonath', ru: 'Аргонат' },
    text: {
      en: 'Two stone kings rise from the river, hands raised in warning. You pass between them in awe.',
      ru: 'Из реки поднимаются два каменных короля с поднятыми в предостережении руками. Вы проплываете между ними в трепете.',
    },
  },
  {
    id: 'amon-hen', mi: 1170, x: 645, y: 615, scene: 'amon-hen', major: true,
    name: { en: 'Amon Hen', ru: 'Амон Хен' },
    labelSide: 'left',
    text: {
      en: 'The Fellowship breaks here. Two hobbits push a small boat into the water and turn east, alone.',
      ru: 'Здесь Братство распадается. Два хоббита сталкивают лодку в воду и поворачивают на восток — одни.',
    },
  },
  {
    id: 'emyn-muil', mi: 1200, x: 755, y: 560, scene: 'emyn-muil', major: true,
    labelSide: 'left',
    name: { en: 'Emyn Muil', ru: 'Эмин Муил' },
    text: {
      en: 'A maze of sharp grey rock. A rope, a storm, and a thin creature crawling down the cliff after you.',
      ru: 'Лабиринт острых серых скал. Верёвка, гроза и тощее существо, ползущее за вами по отвесной стене.',
    },
  },
  {
    id: 'dead-marshes', mi: 1290, x: 800, y: 665, scene: 'dead-marshes', major: true,
    labelSide: 'left',
    name: { en: 'The Dead Marshes', ru: 'Мёртвые топи' },
    text: {
      en: 'Pale lights flicker over the water. Do not follow them, and do not look into the pools.',
      ru: 'Над водой мерцают бледные огоньки. Не идите за ними и не заглядывайте в омуты.',
    },
  },
  {
    id: 'black-gate', mi: 1360, x: 625, y: 855, scene: 'black-gate', major: true,
    name: { en: 'The Black Gate', ru: 'Чёрные Врата' },
    text: {
      en: 'Iron gates between two dark towers, and armies marching in. There is no way in here — there must be another.',
      ru: 'Железные ворота между двумя тёмными башнями и марширующие войска. Здесь не пройти — нужен другой путь.',
    },
  },
  {
    id: 'ithilien', mi: 1400, x: 440, y: 925, scene: 'ithilien', major: true,
    name: { en: 'Ithilien', ru: 'Итилиэн' },
    text: {
      en: 'Herbs, cedars and spring flowers — a green, fragrant land on the very doorstep of the Shadow.',
      ru: 'Травы, кедры и весенние цветы — зелёный, благоухающий край у самого порога Тьмы.',
    },
  },
  {
    id: 'henneth-annun', mi: 1450, x: 430, y: 1000, scene: 'ithilien',
    name: { en: 'Henneth Annûn', ru: 'Хеннет Аннун' },
    text: {
      en: 'A hidden cave behind a curtain of falling water. Rangers, a hot meal and a hard question.',
      ru: 'Тайная пещера за завесой водопада. Следопыты, горячая еда и трудный разговор.',
    },
  },
  {
    id: 'crossroads', mi: 1500, x: 490, y: 1040, scene: 'ithilien',
    name: { en: 'The Crossroads', ru: 'Перекрёсток' },
    text: {
      en: 'A headless statue of an old king — but someone has crowned it with flowers. Hope is not gone yet.',
      ru: 'Статуя древнего короля без головы — но кто-то увенчал её цветами. Надежда ещё жива.',
    },
  },
  {
    id: 'minas-morgul', mi: 1530, x: 575, y: 1055, scene: 'minas-morgul', major: true,
    name: { en: 'Minas Morgul', ru: 'Минас Моргул' },
    text: {
      en: 'A pale city glowing a sickly green. Creep past along the high path, and do not look at the tower.',
      ru: 'Бледный город светится мертвенно-зелёным. Крадитесь по верхней тропе и не смотрите на башню.',
    },
  },
  {
    id: 'cirith-ungol-stairs', mi: 1545, x: 600, y: 1010, scene: 'cirith-ungol-stairs',
    name: { en: 'The Stairs of Cirith Ungol', ru: 'Лестница Кирит Унгола' },
    text: {
      en: 'Steps cut into a sheer black cliff, climbing into the dark. Your guide seems strangely eager.',
      ru: 'Ступени, вырубленные в отвесной чёрной скале, уходят во тьму. Проводник подозрительно оживлён.',
    },
  },
  {
    id: 'shelobs-lair', mi: 1560, x: 630, y: 975, scene: 'shelobs-lair', major: true,
    labelSide: 'left',
    name: { en: "Shelob's Lair", ru: 'Логово Шелоб' },
    text: {
      en: 'Thick webs and a stench in the dark. Hold up the star-glass — something huge is waiting.',
      ru: 'Густая паутина и смрад во тьме. Поднимите звёздный фиал — впереди ждёт что-то огромное.',
    },
  },
  {
    id: 'cirith-ungol-tower', mi: 1575, x: 680, y: 940, scene: 'mordor',
    name: { en: 'The Tower of Cirith Ungol', ru: 'Башня Кирит Унгола' },
    text: {
      en: 'Orcs quarrelling in a tower on the pass. Slip through the gate while they fight each other.',
      ru: 'Орки грызутся в башне на перевале. Проскользните в ворота, пока они дерутся между собой.',
    },
  },
  {
    id: 'gorgoroth', mi: 1650, x: 692, y: 1080, scene: 'mordor', major: true,
    labelSide: 'left',
    name: { en: 'The Plateau of Gorgoroth', ru: 'Плато Горгорот' },
    text: {
      en: 'Ash, cracked earth and no water. One step, then another. You can see the Mountain now.',
      ru: 'Пепел, растрескавшаяся земля и ни капли воды. Шаг, потом ещё один. Гора уже видна.',
    },
  },
  {
    id: 'mount-doom', mi: 1779, x: 732, y: 995, scene: 'final-ring', major: true,
    labelSide: 'left',
    name: { en: 'Mount Doom', ru: 'Роковая гора' },
    text: {
      en: 'The Crack of Doom. The fire roars, the Ring falls, and the long road is finally done.',
      ru: 'Трещина Рока. Ревёт пламя, Кольцо падает — и долгая дорога наконец позади.',
    },
  },
];

// Frodo & Sam's own pace: [day of the quest, miles from Bag End].
// Day 1 = 23 September (leaving Bag End), day 184 = 25 March (Mount Doom).
// Flat stretches are rests (Bombadil, Rivendell, Lothlórien).
export const FRODO_TIMELINE = [
  [1, 0], [2, 18], [3, 42], [4, 62], [6, 62], [6.5, 78], [7, 135],
  [14, 245], [21, 300], [28, 450], [29, 458], [94, 458],
  [108, 600], [112, 650], [113, 705], [115, 745], [117, 800], [147, 800],
  [156, 1150], [157, 1170], [159, 1200], [161, 1290], [164, 1360],
  [165, 1400], [166, 1450], [169, 1530], [171, 1545], [172, 1560],
  [173, 1575], [177, 1650], [184, 1779],
];

export const TOTAL_MI = WAYPOINTS[WAYPOINTS.length - 1].mi;
export const TOTAL_KM = TOTAL_MI * MILE_KM;
