/**
 * All page text, in English and Arabic.
 * Placeholders such as {year} are filled in with `fillTemplate` (see utils/format.js).
 */

const ARABIC_MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];

export const TRANSLATIONS = {
  en: {
    // Site header
    navHome: 'Gherbal home',
    navLanguage: 'Language',
    navSearch: 'Search',
    navDashboards: 'Dashboards',
    sections: 'Sections',

    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],

    // Hero
    title: 'Fewer ships, more boxes: a walk through the Port of Beirut',
    lede: 'Every month from January 2022 to August 2026, drawn as the harbour itself. The port’s own tables become ships on the horizon, boxes in the yard, cars on the quay and a hull that sinks with the weight it carries.',
    statContainers: 'containers (TEU) in 2025, a record',
    statVessels: 'vessel calls in 2025',
    statGoods: 'thousand tonnes of goods in 2025',
    statPassengers: 'passengers since 2022, none after April 2023',

    // Harbour section
    harbourTitle: 'Step into the harbour',
    harbourIntro: 'Pick a month on the log below or press play. Tap anything marked in the harbour (the ships, the cranes, the yard, the terminal, the car park) to zoom in and read its manifest.',
    panHint: 'Swipe sideways to see the whole harbour.',
    play: '▶ Play the months',
    pause: '❚❚ Pause',
    wholeHarbour: '← Whole harbour',
    harbourLog: 'Harbour log',
    manifestHint: 'Tap a line, or anything in the harbour, to zoom in. Percentages compare with the same month a year earlier.',
    sameMonthLastYear: 'Same month a year earlier',
    yearToDate: '{year} so far ({months} months)',
    recordMonth: 'Record month',
    notYetPublished: 'Not yet published',
    inHarbour: 'In the harbour',
    sparkHint: 'Tap the line to jump to a month.',
    barsShow: 'Bars show: {metric}',

    // Screen-reader labels
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    monthStrip: 'Months',
    sceneDescription: 'An illustrated Port of Beirut whose ships, containers, cars and lights change with the chosen month.',

    // Month log legend
    keyLocal: 'Local containers',
    keyTranship: 'Transshipment',
    keyShip: '🚢 small ship = 10 vessels',
    keyCar: '🚗 car = 250 cars',
    keyBox: 'box = 2,500 TEU',

    // Labels drawn inside the harbour
    labelLocal: 'Local',
    labelTranship: 'Transship',
    labelTerminal: 'Passenger terminal',
    labelCarPark: 'Car park',
    terminalClosed: 'Closed',
    containerReportPending: 'Container report not out yet',

    // What each metric looks like in the drawing
    inHarbourExplainer: {
      vessels: 'Each small ship on the horizon stands for 10 vessel calls.',
      teuTotal: 'The cranes handle every box: local and transshipment, in and out, full and empty.',
      teuLocal: 'Each teal box in the yard stands for 2,500 TEU.',
      teuTranship: 'Each amber box stands for 2,500 TEU.',
      goods: 'The heavier the month, the lower the ship sits: watch the red hull paint slip under the water.',
      cars: 'Each car on the quay stands for 250 cars.',
      passengers: 'The terminal lights up only in months that had passengers.',
    },

    // Yard by year
    yardTitle: 'The yard, year by year',
    yardIntro: 'Each box is 10,000 containers (TEU). Teal boxes begin or end their journey in Lebanon; amber boxes only change ships here. Tap a year to open it.',
    filterAll: 'All boxes',
    filterLocal: 'Local only',
    filterTranship: 'Transship only',
    partialYear: 'Jan – Jul',
    yardSummary: '{year}: {total} TEU, {local} local and {tranship} transshipment ({share}% transshipment).',
    yardComparison: '{change} on {previousYear}.',
    yardComparisonPartial: 'January to July only: {change} on the same months of 2025.',
    yardFirstYear: 'The first year in the series.',

    // Stamps
    stampsTitle: 'Six figures worth stamping',
    stampsIntro: 'Tap a stamp to turn it over.',

    // Passenger seats
    seatsTitle: '784 passengers. Then, silence.',
    seatsIntro: 'Each seat is one month since January 2022. A seat lights up only if the passenger terminal saw anyone at all.',
    seatsPrompt: 'Tap a seat. Only three ever lit up: December 2022, January 2023 and April 2023. That is 784 passengers in all, and not one since.',
    seatEmpty: '{month}: no passengers.',
    seatFilled: '{month}: {count} passengers.',

    // Footer
    source: 'Source: Port of Beirut, CAMALL reports issued 4 November 2026. Compiled by the Gherbal Initiative.',
    sourceLink: 'See the original dashboard',
  },

  ar: {
    months: ARABIC_MONTHS,

    navHome: 'الصفحة الرئيسية لغربال',
    navLanguage: 'اللغة',
    navSearch: 'بحث',
    navDashboards: 'لوحات البيانات',
    sections: 'الأقسام',

    title: 'بواخر أقلّ، حاويات أكثر: جولة في مرفأ بيروت',
    lede: 'كلّ شهر من كانون الثاني 2022 إلى آب 2026، مرسومًا على هيئة المرفأ نفسه. جداول المرفأ تصير سفنًا في الأفق، وحاويات في الساحة، وسيارات على الرصيف، وباخرة تغوص بقدر ما تحمل.',
    statContainers: 'حاوية نمطية في 2025، رقم قياسي',
    statVessels: 'باخرة في 2025',
    statGoods: 'ألف طن من البضائع في 2025',
    statPassengers: 'راكبًا منذ 2022، ولا أحد بعد نيسان 2023',

    harbourTitle: 'ادخل إلى المرفأ',
    harbourIntro: 'اختر شهرًا من السجلّ في الأسفل أو اضغط تشغيل. اضغط على أيّ علامة في المرفأ (البواخر، الرافعات، الساحة، المحطة، موقف السيارات) لتقترب منها وتقرأ بيانها.',
    panHint: 'اسحب جانبًا لترى المرفأ كلّه.',
    play: '▶ تشغيل الأشهر',
    pause: '❚❚ إيقاف',
    wholeHarbour: '→ المرفأ كاملًا',
    harbourLog: 'سجلّ المرفأ',
    manifestHint: 'اضغط على سطر، أو على أيّ شيء في المرفأ، للاقتراب. النسب مقارنة بالشهر نفسه من العام السابق.',
    sameMonthLastYear: 'الشهر نفسه قبل عام',
    yearToDate: '{year} حتى الآن ({months} أشهر)',
    recordMonth: 'الشهر القياسي',
    notYetPublished: 'لم يُنشر بعد',
    inHarbour: 'في المرفأ',
    sparkHint: 'اضغط على الخطّ للانتقال إلى شهر.',
    barsShow: 'الأعمدة تُظهر: {metric}',

    previousMonth: 'الشهر السابق',
    nextMonth: 'الشهر التالي',
    monthStrip: 'الأشهر',
    sceneDescription: 'رسم لمرفأ بيروت تتغيّر فيه البواخر والحاويات والسيارات والأضواء بحسب الشهر المختار.',

    keyLocal: 'حاويات محلية',
    keyTranship: 'حاويات عابرة',
    keyShip: '🚢 سفينة صغيرة = 10 بواخر',
    keyCar: '🚗 سيارة = 250 سيارة',
    keyBox: 'مربّع = 2,500 حاوية نمطية',

    labelLocal: 'محلية',
    labelTranship: 'عابرة',
    labelTerminal: 'محطة الركّاب',
    labelCarPark: 'موقف السيارات',
    terminalClosed: 'مقفل',
    containerReportPending: 'تقرير الحاويات لم يصدر بعد',

    inHarbourExplainer: {
      vessels: 'كلّ سفينة صغيرة في الأفق تمثّل 10 بواخر.',
      teuTotal: 'الرافعات تنقل كلّ الحاويات: المحلية والعابرة، الداخلة والخارجة، الممتلئة والفارغة.',
      teuLocal: 'كلّ مربّع فيروزي في الساحة يمثّل 2,500 حاوية نمطية.',
      teuTranship: 'كلّ مربّع برتقالي يمثّل 2,500 حاوية نمطية.',
      goods: 'كلّما ثقل الشهر غاصت الباخرة أكثر: راقب الطلاء الأحمر يختفي تحت الماء.',
      cars: 'كلّ سيارة على الرصيف تمثّل 250 سيارة.',
      passengers: 'تضيء المحطة فقط في الأشهر التي شهدت ركّابًا.',
    },

    yardTitle: 'ساحة الحاويات، سنة بعد سنة',
    yardIntro: 'كلّ مربّع يساوي 10,000 حاوية نمطية. المربّعات الفيروزية يبدأ مسارها أو ينتهي في لبنان، والبرتقالية تبدّل باخرتها هنا فقط. اضغط على سنة لفتحها.',
    filterAll: 'كلّ الحاويات',
    filterLocal: 'المحلية فقط',
    filterTranship: 'العابرة فقط',
    partialYear: 'كانون الثاني – تموز',
    yardSummary: '{year}: {total} حاوية نمطية، منها {local} محلية و{tranship} عابرة ({share}% عابرة).',
    yardComparison: '{change} مقارنة بـ{previousYear}.',
    yardComparisonPartial: 'من كانون الثاني إلى تموز فقط: {change} مقارنة بالأشهر نفسها من 2025.',
    yardFirstYear: 'السنة الأولى في السلسلة.',

    stampsTitle: 'ستّة أرقام تستحقّ الختم',
    stampsIntro: 'اضغط على الختم لقلبه.',

    seatsTitle: '784 راكبًا. ثمّ الصمت.',
    seatsIntro: 'كلّ مقعد شهر منذ كانون الثاني 2022. يضيء المقعد فقط إذا استقبلت محطة الركّاب أحدًا.',
    seatsPrompt: 'اضغط على مقعد. ثلاثة مقاعد فقط أضاءت: كانون الأول 2022، كانون الثاني 2023 ونيسان 2023. أي 784 راكبًا في المجموع، ولا أحد بعدها.',
    seatEmpty: '{month}: لا ركّاب.',
    seatFilled: '{month}: {count} راكبًا.',

    source: 'المصدر: مرفأ بيروت، تقارير CAMALL الصادرة في 4 تشرين الثاني 2026. جمعتها مبادرة غربال.',
    sourceLink: 'الاطّلاع على لوحة البيانات الأصلية',
  },
};

/** Display name of each metric. */
export const METRIC_NAMES = {
  vessels: { en: 'Vessels', ar: 'عدد البواخر' },
  teuTotal: { en: 'Total containers', ar: 'إجمالي الحاويات' },
  teuLocal: { en: 'Local containers', ar: 'الحاويات المحلية' },
  teuTranship: { en: 'Transshipment containers', ar: 'الحاويات العابرة' },
  goods: { en: 'Goods imported and exported', ar: 'البضائع المستوردة والمصدَّرة' },
  cars: { en: 'Cars', ar: 'السيارات' },
  passengers: { en: 'Passengers', ar: 'الركّاب' },
};

/** Unit shown after the big number in the manifest. */
export const METRIC_UNITS = {
  vessels: { en: 'vessels', ar: 'باخرة' },
  teuTotal: { en: 'TEU', ar: 'حاوية نمطية' },
  teuLocal: { en: 'TEU', ar: 'حاوية نمطية' },
  teuTranship: { en: 'TEU', ar: 'حاوية نمطية' },
  goods: { en: 'thousand tonnes', ar: 'ألف طن' },
  cars: { en: 'cars', ar: 'سيارة' },
  passengers: { en: 'passengers', ar: 'راكب' },
};

/** Short definition shown above the number, for the metrics that need one. */
export const METRIC_NOTES = {
  teuTotal: { en: 'Local and transshipment, in and out, full and empty.', ar: 'المحلية والعابرة، الداخلة والخارجة، الممتلئة والفارغة.' },
  teuLocal: { en: 'Containers whose journey begins or ends in Lebanon.', ar: 'الحاويات التي يبدأ مسارها أو ينتهي في لبنان.' },
  teuTranship: { en: 'Containers passing through on their way to another port.', ar: 'حاويات تمرّ بالمرفأ في طريقها إلى ميناء آخر.' },
  goods: { en: 'General cargo and containers.', ar: 'بضائع عامة وحاويات.' },
};

/** The six flip stamps: front shows icon, figure and label; back shows the detail. */
export const KEY_FIGURES = [
  {
    icon: '📦',
    figure: '+7.6%',
    label: { en: 'more containers in Jan–Jul 2026 than a year earlier', ar: 'زيادة في الحاويات بين كانون الثاني وتموز 2026 مقارنة بالعام السابق' },
    detail: { en: '542,036 TEU against 503,586 in the same seven months of 2025.', ar: '542,036 حاوية نمطية مقابل 503,586 في الأشهر السبعة نفسها من 2025.' },
  },
  {
    icon: '🚢',
    figure: '−12.3%',
    label: { en: 'fewer vessels in Jan–Aug 2026', ar: 'تراجع في عدد البواخر بين كانون الثاني وآب 2026' },
    detail: {
      en: '1,195 vessels against 1,363. Each call brings more: about 525 TEU per vessel in Jan–Jul 2026, against 422 a year earlier.',
      ar: '1,195 باخرة مقابل 1,363. وكلّ باخرة باتت تحمل أكثر: نحو 525 حاوية نمطية للباخرة بين كانون الثاني وتموز 2026، مقابل 422 قبل عام.',
    },
  },
  {
    icon: '🏆',
    figure: '944,242',
    label: { en: 'containers in 2025, the strongest year on record', ar: 'حاوية نمطية في 2025، أقوى سنة مسجّلة' },
    detail: {
      en: '24% above 2024. The busiest single month ever was December 2025, with 102,054 TEU.',
      ar: 'أعلى بـ24% من 2024. وأكثر الأشهر ازدحامًا على الإطلاق كان كانون الأول 2025 بـ102,054 حاوية نمطية.',
    },
  },
  {
    icon: '🔁',
    figure: '+29.2%',
    label: { en: 'in transshipment, the port’s fastest-growing line', ar: 'في الحاويات العابرة، أسرع خطوط المرفأ نموًّا' },
    detail: {
      en: '149,087 TEU in Jan–Jul 2026 against 115,362: containers that never enter the Lebanese market, moving from one ship to another.',
      ar: '149,087 حاوية نمطية بين كانون الثاني وتموز 2026 مقابل 115,362: حاويات لا تدخل السوق اللبنانية، بل تنتقل من باخرة إلى أخرى.',
    },
  },
  {
    icon: '🔀',
    figure: '28%',
    label: { en: 'of the port’s containers in 2026 are transshipment', ar: 'من حاويات المرفأ في 2026 عابرة' },
    detail: {
      en: 'Up from 20% in 2022. A growing share of the yard is a relay between ships rather than Lebanon’s own trade.',
      ar: 'بعدما كانت 20% في 2022. حصّة متزايدة من الساحة صارت محطة بين باخرة وأخرى لا تجارة لبنان نفسه.',
    },
  },
  {
    icon: '⚖️',
    figure: '−4.8%',
    label: { en: 'in cargo tonnage, Jan–Aug 2026', ar: 'في وزن البضائع بين كانون الثاني وآب 2026' },
    detail: {
      en: '4,785 thousand tonnes against 5,027. The weight fell while container counts rose: lighter loads, or more empty boxes.',
      ar: '4,785 ألف طن مقابل 5,027. تراجع الوزن فيما ارتفع عدد الحاويات: حمولات أخفّ، أو حاويات فارغة أكثر.',
    },
  },
];
