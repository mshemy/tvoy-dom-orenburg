export const ORENBURG_DISTRICTS = [
  'Ленинский',
  'Центральный',
  'Дзержинский',
  'Промышленный',
  'Оренбургский район (Пригород)'
];

export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Квартира' },
  { value: 'house', label: 'Дом' },
  { value: 'cottage', label: 'Коттедж' },
  { value: 'commercial', label: 'Коммерческая недвижимость' }
];

export const DEAL_TYPES = [
  { value: 'Покупка', label: 'Покупка' },
  { value: 'Продажа', label: 'Продажа' },
  { value: 'Аренда', label: 'Аренда' }
];

export const AVAILABLE_FEATURES = [
  'Дизайнерский ремонт',
  'Панорамные окна',
  'Подземный паркинг',
  'Закрытая территория',
  'Индивидуальное отопление',
  'Мебель и техника',
  'Гардеробная',
  'Терраса / Балкон',
  'Собственный участок',
  'Первая линия'
];

export const DEMO_USERS = [
  {
    id: 'realtor-1',
    name: 'Алексей Воронцов',
    email: 'realtor@tvoydom56.ru',
    password: 'password123',
    phone: '+7 (3532) 44-88-10',
    role: 'realtor',
    position: 'Ведущий эксперт по элитной и жилой недвижимости',
    experience: '9 лет в недвижимости Оренбурга',
    avatar: '/uploads/realtor-1.jpg',
    agencyBranch: 'Центральный офис — ул. Советская, 48'
  },
  {
    id: 'realtor-2',
    name: 'Екатерина Смирнова',
    email: 'smirnova@tvoydom56.ru',
    password: 'password123',
    phone: '+7 (3532) 44-88-15',
    role: 'realtor',
    position: 'Руководитель отдела загородной и коммерческой недвижимости',
    experience: '7 лет опыта',
    avatar: '/uploads/realtor-2.jpg',
    agencyBranch: 'Филиал СВЖР — ул. Салмышская, 67/1'
  },
  {
    id: 'user-1',
    name: 'Дмитрий Коваленко',
    email: 'client@tvoydom56.ru',
    password: 'password123',
    phone: '+7 (922) 845-19-20',
    role: 'user',
    avatar: '/uploads/client-1.jpg',
    preferredDistrict: 'Ленинский'
  }
];

export const INITIAL_PROPERTIES = [
  {
    id: 'prop-101',
    title: 'Видовая 3-комнатная квартира в ЖК «Ривьера» у набережной Урала',
    type: 'apartment',
    typeLabel: 'Квартира',
    dealType: 'Покупка',
    price: 12800000,
    area: 96.4,
    livingArea: 62.0,
    kitchenArea: 21.5,
    rooms: 3,
    floor: 14,
    totalFloors: 17,
    district: 'Ленинский',
    address: 'ул. Чкалова, 18/2',
    residentialComplex: 'ЖК «Ривьера»',
    coordinates: [51.7654, 55.1218],
    status: 'active',
    isFeatured: true,
    createdAt: '2026-11-12',
    yearBuilt: 2024,
    ceilingHeight: '3.05 м',
    bathroom: '2 санузла',
    features: [
      'Дизайнерский ремонт',
      'Панорамные окна',
      'Подземный паркинг',
      'Закрытая территория',
      'Мебель и техника',
      'Гардеробная'
    ],
    description:
      'Эксклюзивная видовая квартира с авторским ремонтом в премиальном жилом комплексе на ул. Чкалова. Из панорамных окон открывается захватывающий вид на исторический центр Оренбурга и пойму реки Урал. Пространство спланировано до мелочей: просторная кухня-гостиная 21,5 м² со встроенной техникой Bosch, мастер-спальня с собственной гардеробной и санузлом, детская комната или кабинет. В отделке использованы керамогранит крупного формата, инженерная доска из дуба и теневой профиль освещения.',
    images: [
      '/uploads/prop-101-1.jpg',
      '/uploads/prop-101-2.jpg',
      '/uploads/prop-101-3.jpg',
      '/uploads/prop-101-4.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  },
  {
    id: 'prop-102',
    title: 'Современный двухэтажный коттедж с террасой в пос. Пригородный',
    type: 'cottage',
    typeLabel: 'Коттедж',
    dealType: 'Покупка',
    price: 21500000,
    area: 224.0,
    livingArea: 145.0,
    kitchenArea: 36.0,
    plotArea: '10 соток',
    rooms: 5,
    floor: 2,
    totalFloors: 2,
    district: 'Оренбургский район (Пригород)',
    address: 'пос. Пригородный, ул. Лесная Поляна, 14',
    residentialComplex: 'КП «Европейский квартал»',
    coordinates: [51.7812, 55.2645],
    status: 'active',
    isFeatured: true,
    createdAt: '2026-11-14',
    yearBuilt: 2025,
    ceilingHeight: '3.20 м',
    bathroom: '3 санузла',
    features: [
      'Дизайнерский ремонт',
      'Панорамные окна',
      'Закрытая территория',
      'Индивидуальное отопление',
      'Терраса / Балкон',
      'Собственный участок'
    ],
    description:
      'Респектабельный коттедж в самом престижном пригороде Оренбурга — посёлке Пригородный. Дом построен из керамического блока Porotherm с облицовкой баварской кладкой и архитектурной подсветкой фасада. На первом этаже расположена гостиная со вторым светом и камином, столовая с выходом на крытую всесезонную террасу и гостевая спальня. Тёплый гараж на 2 автомобиля, ландшафтный дизайн участка с автополивом и вековыми соснами.',
    images: [
      '/uploads/prop-102-1.jpg',
      '/uploads/prop-102-2.jpg',
      '/uploads/prop-102-3.jpg',
      '/uploads/prop-102-4.jpg'
    ],
    realtorId: 'realtor-2',
    realtorName: 'Екатерина Смирнова',
    realtorPhone: '+7 (3532) 44-88-15',
    realtorEmail: 'smirnova@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-2.jpg'
  },
  {
    id: 'prop-103',
    title: 'Стильная 2-комнатная квартира в ЖК «Дубки» с видом на эко-парк',
    type: 'apartment',
    typeLabel: 'Квартира',
    dealType: 'Продажа',
    price: 6950000,
    area: 64.8,
    livingArea: 38.2,
    kitchenArea: 15.4,
    rooms: 2,
    floor: 9,
    totalFloors: 16,
    district: 'Ленинский',
    address: 'ул. Уральская, 2/14',
    residentialComplex: 'ЖК «Дубки»',
    coordinates: [51.7518, 55.1490],
    status: 'active',
    isFeatured: true,
    createdAt: '2026-11-10',
    yearBuilt: 2023,
    ceilingHeight: '2.80 м',
    bathroom: 'Раздельный',
    features: [
      'Дизайнерский ремонт',
      'Мебель и техника',
      'Терраса / Балкон',
      'Гардеробная'
    ],
    description:
      'Уютная светлая квартира в востребованном микрорайоне ЖК «Дубки». Выполнен качественный современный ремонт в светлых скандинавских тонах. Остаётся вся встроенная мебель и бытовая техника. Во дворе — новая школа, два детских сада, благоустроенные прогулочные аллеи и спортивные площадки. Один взрослый собственник, без обременений, быстрый выход на сделку.',
    images: [
      '/uploads/prop-103-1.jpg',
      '/uploads/prop-103-2.jpg',
      '/uploads/prop-103-3.jpg',
      '/uploads/prop-103-4.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  },
  {
    id: 'prop-104',
    title: 'Премиальный семейный дом в КП «Экодолье» с баней и гаражом',
    type: 'house',
    typeLabel: 'Дом',
    dealType: 'Продажа',
    price: 15400000,
    area: 168.0,
    livingArea: 112.0,
    kitchenArea: 28.0,
    plotArea: '8 соток',
    rooms: 4,
    floor: 2,
    totalFloors: 2,
    district: 'Оренбургский район (Пригород)',
    address: 'пос. Экодолье, ул. Татищева, 31',
    residentialComplex: 'КП «Экодолье»',
    coordinates: [51.8155, 55.3112],
    status: 'active',
    isFeatured: true,
    createdAt: '2026-11-08',
    yearBuilt: 2022,
    ceilingHeight: '3.00 м',
    bathroom: '2 санузла',
    features: [
      'Закрытая территория',
      'Индивидуальное отопление',
      'Мебель и техника',
      'Терраса / Балкон',
      'Собственный участок'
    ],
    description:
      'Просторный кирпичный дом для большой семьи в закрытом охраняемом коттеджном посёлке «Экодолье». Центральные коммуникации (газ, вода, канализация), двухконтурный газовый котёл Vaillant, система водяных тёплых полов по всему первому этажу. На участке расположен банный комплекс из лиственницы, зона барбекю и плодоносящий сад. В посёлке работают школа, детский сад, супермаркеты и парковая зона.',
    images: [
      '/uploads/prop-104-1.jpg',
      '/uploads/prop-104-2.jpg',
      '/uploads/prop-104-3.jpg',
      '/uploads/prop-104-4.jpg'
    ],
    realtorId: 'realtor-2',
    realtorName: 'Екатерина Смирнова',
    realtorPhone: '+7 (3532) 44-88-15',
    realtorEmail: 'smirnova@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-2.jpg'
  },
  {
    id: 'prop-105',
    title: 'Торгово-офисное помещение с витражным остеклением в СВЖР',
    type: 'commercial',
    typeLabel: 'Коммерческая недвижимость',
    dealType: 'Покупка',
    price: 18900000,
    area: 142.5,
    livingArea: 120.0,
    kitchenArea: 10.0,
    rooms: 4,
    floor: 1,
    totalFloors: 19,
    district: 'Дзержинский',
    address: 'ул. Салмышская, 71',
    residentialComplex: 'БЦ «Северные Ворота»',
    coordinates: [51.8364, 55.1642],
    status: 'active',
    isFeatured: false,
    createdAt: '2026-11-05',
    yearBuilt: 2023,
    ceilingHeight: '3.80 м',
    bathroom: '2 санузла',
    features: [
      'Панорамные окна',
      'Первая линия',
      'Индивидуальное отопление'
    ],
    description:
      'Ликвидное коммерческое помещение свободного назначения на первой линии улицы Салмышской с высочайшим пешеходным и автомобильным трафиком. Отдельная входная группа с круглосуточным доступом, место под рекламную вывеску на фасаде, электрическая мощность 35 кВт, приточно-вытяжная вентиляция и кондиционирование. Идеально подходит под медицинский центр, шоурум, банковское отделение или представительство компании.',
    images: [
      '/uploads/prop-105-1.jpg',
      '/uploads/prop-105-2.jpg',
      '/uploads/prop-105-3.jpg',
      '/uploads/prop-105-4.jpg'
    ],
    realtorId: 'realtor-2',
    realtorName: 'Екатерина Смирнова',
    realtorPhone: '+7 (3532) 44-88-15',
    realtorEmail: 'smirnova@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-2.jpg'
  },
  {
    id: 'prop-106',
    title: 'Дизайнерские апартаменты в историческом центре на Советской',
    type: 'apartment',
    typeLabel: 'Квартира',
    dealType: 'Аренда',
    price: 65000,
    area: 74.0,
    livingArea: 46.0,
    kitchenArea: 16.0,
    rooms: 2,
    floor: 4,
    totalFloors: 6,
    district: 'Центральный',
    address: 'ул. Советская, 52',
    residentialComplex: 'Клубный дом «Губернский»',
    coordinates: [51.7621, 55.1008],
    status: 'active',
    isFeatured: true,
    createdAt: '2026-11-13',
    yearBuilt: 2021,
    ceilingHeight: '3.15 м',
    bathroom: 'Совмещенный',
    features: [
      'Дизайнерский ремонт',
      'Подземный паркинг',
      'Закрытая территория',
      'Мебель и техника',
      'Гардеробная'
    ],
    description:
      'Сдаётся впервые на длительный срок эксклюзивная двухкомнатная квартира в клубном доме на главной пешеходной улице Оренбурга — Советской. В шаговой доступности Драматический театр, парки, лучшие рестораны и набережная Урала. Квартира полностью укомплектована премиальной мебелью, кофемашиной, посудомоечной и сушильной машинами. В стоимость включено машиноместо в тёплом паркинге.',
    images: [
      '/uploads/prop-106-1.jpg',
      '/uploads/prop-106-2.jpg',
      '/uploads/prop-106-3.jpg',
      '/uploads/prop-106-4.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  },
  {
    id: 'prop-107',
    title: 'Коттедж в стиле Хай-Тек в мкр. Ростошинские пруды',
    type: 'cottage',
    typeLabel: 'Коттедж',
    dealType: 'Продажа',
    price: 17900000,
    area: 195.0,
    livingArea: 128.0,
    kitchenArea: 32.0,
    plotArea: '7.5 соток',
    rooms: 4,
    floor: 2,
    totalFloors: 2,
    district: 'Ленинский',
    address: 'мкр. Ростошинские пруды, ул. Волжская, 19',
    residentialComplex: 'КП «Ростошинские пруды»',
    coordinates: [51.7975, 55.2398],
    status: 'active',
    isFeatured: false,
    createdAt: '2026-11-11',
    yearBuilt: 2025,
    ceilingHeight: '3.10 м',
    bathroom: '2 санузла',
    features: [
      'Панорамные окна',
      'Индивидуальное отопление',
      'Терраса / Балкон',
      'Собственный участок',
      'Гардеробная'
    ],
    description:
      'Современный архитектурный коттедж с плоской эксплуатируемой кровлей и панорамным алюминиевым остеклением Alutech в динамично развивающемся микрорайоне Ростошинские пруды. Продуманная планировка без лишних коридоров: мастер-блок со своей гардеробной и ванной, две детские спальни, кабинет и просторная кухня-гостиная с выходом во внутренний двор.',
    images: [
      '/uploads/prop-107-1.jpg',
      '/uploads/prop-107-2.jpg',
      '/uploads/prop-107-3.jpg',
      '/uploads/prop-107-4.jpg'
    ],
    realtorId: 'realtor-2',
    realtorName: 'Екатерина Смирнова',
    realtorPhone: '+7 (3532) 44-88-15',
    realtorEmail: 'smirnova@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-2.jpg'
  },
  {
    id: 'prop-108',
    title: 'Просторная 1-комнатная квартира-евродвушка на ул. Поляничко',
    type: 'apartment',
    typeLabel: 'Квартира',
    dealType: 'Покупка',
    price: 4650000,
    area: 44.2,
    livingArea: 18.5,
    kitchenArea: 16.2,
    rooms: 1,
    floor: 11,
    totalFloors: 17,
    district: 'Дзержинский',
    address: 'ул. Поляничко, 12/1',
    residentialComplex: 'ЖК «Времена Года»',
    coordinates: [51.8295, 55.1820],
    status: 'active',
    isFeatured: false,
    createdAt: '2026-11-09',
    yearBuilt: 2023,
    ceilingHeight: '2.75 м',
    bathroom: 'Совмещенный',
    features: [
      'Дизайнерский ремонт',
      'Мебель и техника',
      'Терраса / Балкон'
    ],
    description:
      'Функциональная квартира евро-формата в новом доме в Северо-Восточном жилом районе. Большая кухня-гостиная 16,2 м² с зоной отдыха и изолированная спальня с нишей под шкаф-купе. Лоджия с панорамным остеклением утеплена. Рядом ТРЦ «Кит», фермерский базар «Петровский», новые школы и удобная транспортная развязка в любую точку города.',
    images: [
      '/uploads/prop-108-1.jpg',
      '/uploads/prop-108-2.jpg',
      '/uploads/prop-108-3.jpg',
      '/uploads/prop-108-4.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  },
  {
    id: 'prop-109',
    title: 'Офисный блок класса «А» на проспекте Победы под IT-компанию',
    type: 'commercial',
    typeLabel: 'Коммерческая недвижимость',
    dealType: 'Аренда',
    price: 135000,
    area: 160.0,
    livingArea: 140.0,
    kitchenArea: 12.0,
    rooms: 5,
    floor: 5,
    totalFloors: 9,
    district: 'Центральный',
    address: 'пр-т Победы, 75',
    residentialComplex: 'БЦ «Премьер Плаза»',
    coordinates: [51.7875, 55.1154],
    status: 'active',
    isFeatured: false,
    createdAt: '2026-11-06',
    yearBuilt: 2022,
    ceilingHeight: '3.40 м',
    bathroom: '2 санузла',
    features: [
      'Дизайнерский ремонт',
      'Панорамные окна',
      'Подземный паркинг',
      'Закрытая территория',
      'Первая линия'
    ],
    description:
      'Преставительский офисный блок с готовым дизайнерским ремонтом, стеклянной переговорной комнатой, зоной open-space, кабинетом руководителя и собственной кухней-кофе-поинтом. Высокоскоростной оптоволоконный интернет от 3 провайдеров, система контроля доступа по Face-ID, охраняемая парковка для сотрудников и гостей.',
    images: [
      '/uploads/prop-109-1.jpg',
      '/uploads/prop-109-2.jpg',
      '/uploads/prop-109-4.jpg'
    ],
    realtorId: 'realtor-2',
    realtorName: 'Екатерина Смирнова',
    realtorPhone: '+7 (3532) 44-88-15',
    realtorEmail: 'smirnova@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-2.jpg'
  },
  {
    id: 'prop-110',
    title: 'Одноэтажный кирпичный дом с чистовой отделкой в Ростошах',
    type: 'house',
    typeLabel: 'Дом',
    dealType: 'Покупка',
    price: 11200000,
    area: 128.0,
    livingArea: 84.0,
    kitchenArea: 26.0,
    plotArea: '6.5 соток',
    rooms: 3,
    floor: 1,
    totalFloors: 1,
    district: 'Ленинский',
    address: 'мкр. Ростоши, ул. Цветной бульвар, 24',
    residentialComplex: 'Посёлок «Ростоши»',
    coordinates: [51.7920, 55.2140],
    status: 'active',
    isFeatured: false,
    createdAt: '2026-11-03',
    yearBuilt: 2024,
    ceilingHeight: '3.05 м',
    bathroom: '2 санузла',
    features: [
      'Индивидуальное отопление',
      'Терраса / Балкон',
      'Собственный участок',
      'Гардеробная'
    ],
    description:
      'Добротный одноэтажный дом в благоустроенном микрорайоне Ростоши. Асфальтированный подъезд, все коммуникации центральные. Три изолированные спальни, просторная кухня-гостиная с панорамным выходом на террасу, котельная-прачечная и гардеробная. Подходит под семейную и стандартную ипотеку.',
    images: [
      '/uploads/prop-110-1.jpg',
      '/uploads/prop-110-2.jpg',
      '/uploads/prop-110-3.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  },
  {
    id: 'prop-111',
    title: 'Уютная 2-комнатная квартира в районе Малой Земли',
    type: 'apartment',
    typeLabel: 'Квартира',
    dealType: 'Аренда',
    price: 34000,
    area: 54.0,
    livingArea: 32.5,
    kitchenArea: 11.0,
    rooms: 2,
    floor: 6,
    totalFloors: 12,
    district: 'Промышленный',
    address: 'ул. Пролетарская, 288/2',
    residentialComplex: 'ЖК «Триумф»',
    coordinates: [51.8012, 55.0865],
    status: 'active',
    isFeatured: false,
    createdAt: '2026-11-01',
    yearBuilt: 2020,
    ceilingHeight: '2.70 м',
    bathroom: 'Раздельный',
    features: [
      'Мебель и техника',
      'Терраса / Балкон',
      'Закрытая территория'
    ],
    description:
      'Сдаётся на длительный срок чистая и полностью меблированная двухкомнатная квартира в кирпичном доме на улице Пролетарской. В наличии кондиционер, холодильник, стиральная машина, микроволновая печь, двуспальная кровать с ортопедическим матрасом и раскладной диван.',
    images: [
      '/uploads/prop-111-1.jpg',
      '/uploads/prop-111-2.jpg',
      '/uploads/prop-111-3.jpg',
      '/uploads/prop-111-4.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  },
  {
    id: 'prop-112',
    title: 'Пентхаус 4-комнатный с видовой террасой на ул. Володарского',
    type: 'apartment',
    typeLabel: 'Квартира',
    dealType: 'Продажа',
    price: 16200000,
    area: 132.0,
    livingArea: 86.0,
    kitchenArea: 24.5,
    rooms: 4,
    floor: 10,
    totalFloors: 10,
    district: 'Центральный',
    address: 'ул. Володарского, 39',
    residentialComplex: 'ЖК «Оренбургский дворик»',
    coordinates: [51.7698, 55.0982],
    status: 'sold',
    isFeatured: false,
    createdAt: '2026-10-25',
    yearBuilt: 2022,
    ceilingHeight: '3.30 м',
    bathroom: '2 санузла',
    features: [
      'Дизайнерский ремонт',
      'Панорамные окна',
      'Подземный паркинг',
      'Закрытая территория',
      'Терраса / Балкон',
      'Гардеробная'
    ],
    description:
      'Редкое предложение в деловом и историческом сердце Оренбурга — просторная четырехкомнатная квартира на верхнем этаже с приватной террасой 18 м². Индивидуальное поквартирное отопление, бесшумные скоростные лифты, круглосуточный консьерж-сервис и закрытый благоустроенный двор без машин.',
    images: [
      '/uploads/prop-112-1.jpg',
      '/uploads/prop-112-2.jpg',
      '/uploads/prop-112-3.jpg',
      '/uploads/prop-112-4.jpg'
    ],
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    realtorPhone: '+7 (3532) 44-88-10',
    realtorEmail: 'realtor@tvoydom56.ru',
    realtorAvatar: '/uploads/realtor-1.jpg'
  }
];

export const INITIAL_REQUESTS = [
  {
    id: 'req-1',
    propertyId: 'prop-101',
    propertyTitle: 'Видовая 3-комнатная квартира в ЖК «Ривьера» у набережной Урала',
    propertyAddress: 'ул. Чкалова, 18/2',
    propertyPrice: 12800000,
    propertyImage: '/uploads/prop-101-1.jpg',
    userId: 'user-1',
    clientName: 'Дмитрий Коваленко',
    clientPhone: '+7 (922) 845-19-20',
    clientEmail: 'client@tvoydom56.ru',
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    preferredDate: '2026-11-18',
    preferredTime: '18:00',
    comment: 'Здравствуйте! Хотели бы посмотреть квартиру вместе с супругой и обсудить покупку с использованием материнского капитала.',
    status: 'confirmed',
    createdAt: '2026-11-14 15:30'
  },
  {
    id: 'req-2',
    propertyId: 'prop-103',
    propertyTitle: 'Стильная 2-комнатная квартира в ЖК «Дубки» с видом на эко-парк',
    propertyAddress: 'ул. Уральская, 2/14',
    propertyPrice: 6950000,
    propertyImage: '/uploads/prop-103-1.jpg',
    userId: 'user-1',
    clientName: 'Дмитрий Коваленко',
    clientPhone: '+7 (922) 845-19-20',
    clientEmail: 'client@tvoydom56.ru',
    realtorId: 'realtor-1',
    realtorName: 'Алексей Воронцов',
    preferredDate: '2026-11-20',
    preferredTime: '14:30',
    comment: 'Интересует состояние документов и возможен ли небольшой торг при расчёте наличными.',
    status: 'new',
    createdAt: '2026-11-15 11:15'
  }
];

export const formatPrice = (price, dealType) => {
  if (!price && price !== 0) return 'По запросу';
  const formatted = new Intl.NumberFormat('ru-RU').format(Number(price));
  return dealType === 'Аренда' ? `${formatted} ₽ / мес.` : `${formatted} ₽`;
};

export const formatPricePerSqm = (price, area, dealType) => {
  if (!price || !area || dealType === 'Аренда') return null;
  const perSqm = Math.round(Number(price) / Number(area));
  return `${new Intl.NumberFormat('ru-RU').format(perSqm)} ₽/м²`;
};

export const getStatusBadge = (status) => {
  switch (status) {
    case 'sold':
      return { label: 'Продано', className: 'status-sold' };
    case 'rented':
      return { label: 'Сдано', className: 'status-rented' };
    case 'active':
    default:
      return { label: 'Активно', className: 'status-active' };
  }
};
