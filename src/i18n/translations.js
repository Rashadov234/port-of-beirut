/**
 * Text shared by every port, in English and Arabic: buttons, labels, metric names.
 *
 * Port-specific text (title, intro, passenger story, stamps…) lives in the port
 * JSON (src/ports/<port>.json, "text") and overrides keys of the same name here.
 *
 * Placeholders:
 * - {portName}, {country}, {vesselsPerShip}, {teuPerYardBox}, {carsPerCar},
 *   {teuPerYearBox} are filled in automatically from the port JSON;
 * - the others ({year}, {change}…) are filled by the component that shows the text.
 */

const ARABIC_MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];

export const TRANSLATIONS = {
  en: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],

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
    sceneDescription: 'An illustrated {portName} whose ships, containers, cars and lights change with the chosen month.',

    // Month log legend
    keyLocal: 'Local containers',
    keyTranship: 'Transshipment',
    keyShip: '🚢 small ship = {vesselsPerShip} vessels',
    keyCar: '🚗 car = {carsPerCar} cars',
    keyBox: 'box = {teuPerYardBox} TEU',

    // Labels drawn inside the harbour
    labelLocal: 'Local',
    labelTranship: 'Transship',
    labelContainers: 'Containers',
    labelTerminal: 'Passenger terminal',
    labelCarPark: 'Car park',
    terminalClosed: 'Closed',
    containerReportPending: 'Container report not out yet',

    // What each metric looks like in the drawing
    inHarbourExplainer: {
      vessels: 'Each small ship on the horizon stands for {vesselsPerShip} vessel calls.',
      teuTotal: 'The cranes handle every box: local and transshipment, in and out, full and empty.',
      teuLocal: 'Each teal box in the yard stands for {teuPerYardBox} TEU.',
      teuTranship: 'Each amber box stands for {teuPerYardBox} TEU.',
      goods: 'The heavier the month, the lower the ship sits: watch the red hull paint slip under the water.',
      cars: 'Each car on the quay stands for {carsPerCar} cars.',
      passengers: 'The terminal lights up only in months that had passengers.',
    },

    // Yard by year
    yardTitle: 'The yard, year by year',
    yardIntro: 'Each box is {teuPerYearBox} containers (TEU). Teal boxes begin or end their journey in {country}; amber boxes only change ships here. Tap a year to open it.',
    yardIntroTotal: 'Each box is {teuPerYearBox} containers (TEU). Tap a year to open it.',
    filterAll: 'All boxes',
    filterLocal: 'Local only',
    filterTranship: 'Transship only',
    partialYear: '{firstMonth} – {lastMonth}',
    yardSummary: '{year}: {total} TEU, {local} local and {tranship} transshipment ({share}% transshipment).',
    yardSummaryTotal: '{year}: {total} TEU.',
    yardComparison: '{change} on {previousYear}.',
    yardComparisonPartial: '{firstMonth} to {lastMonth} only: {change} on the same months of {previousYear}.',
    yardFirstYear: 'The first year in the series.',

    // Stamps (the title is in the port JSON)
    stampsIntro: 'Tap a stamp to turn it over.',

    // Passenger seats (title, intro and prompt are in the port JSON)
    seatEmpty: '{month}: no passengers.',
    seatFilled: '{month}: {count} passengers.',

    // Short definition shown above the number in the manifest, for the metrics that need one
    metricNotes: {
      teuTotal: 'Local and transshipment, in and out, full and empty.',
      teuLocal: 'Containers whose journey begins or ends in {country}.',
      teuTranship: 'Containers passing through on their way to another port.',
      goods: 'General cargo and containers.',
    },
  },

  ar: {
    months: ARABIC_MONTHS,
    monthsShort: ARABIC_MONTHS,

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
    sceneDescription: 'رسم ل{portName} تتغيّر فيه البواخر والحاويات والسيارات والأضواء بحسب الشهر المختار.',

    keyLocal: 'حاويات محلية',
    keyTranship: 'حاويات عابرة',
    keyShip: '🚢 سفينة صغيرة = {vesselsPerShip} بواخر',
    keyCar: '🚗 سيارة = {carsPerCar} سيارة',
    keyBox: 'مربّع = {teuPerYardBox} حاوية نمطية',

    labelLocal: 'محلية',
    labelTranship: 'عابرة',
    labelContainers: 'حاويات',
    labelTerminal: 'محطة الركّاب',
    labelCarPark: 'موقف السيارات',
    terminalClosed: 'مقفل',
    containerReportPending: 'تقرير الحاويات لم يصدر بعد',

    inHarbourExplainer: {
      vessels: 'كلّ سفينة صغيرة في الأفق تمثّل {vesselsPerShip} بواخر.',
      teuTotal: 'الرافعات تنقل كلّ الحاويات: المحلية والعابرة، الداخلة والخارجة، الممتلئة والفارغة.',
      teuLocal: 'كلّ مربّع فيروزي في الساحة يمثّل {teuPerYardBox} حاوية نمطية.',
      teuTranship: 'كلّ مربّع برتقالي يمثّل {teuPerYardBox} حاوية نمطية.',
      goods: 'كلّما ثقل الشهر غاصت الباخرة أكثر: راقب الطلاء الأحمر يختفي تحت الماء.',
      cars: 'كلّ سيارة على الرصيف تمثّل {carsPerCar} سيارة.',
      passengers: 'تضيء المحطة فقط في الأشهر التي شهدت ركّابًا.',
    },

    yardTitle: 'ساحة الحاويات، سنة بعد سنة',
    yardIntro: 'كلّ مربّع يساوي {teuPerYearBox} حاوية نمطية. المربّعات الفيروزية يبدأ مسارها أو ينتهي في {country}، والبرتقالية تبدّل باخرتها هنا فقط. اضغط على سنة لفتحها.',
    yardIntroTotal: 'كلّ مربّع يساوي {teuPerYearBox} حاوية نمطية. اضغط على سنة لفتحها.',
    filterAll: 'كلّ الحاويات',
    filterLocal: 'المحلية فقط',
    filterTranship: 'العابرة فقط',
    partialYear: '{firstMonth} – {lastMonth}',
    yardSummary: '{year}: {total} حاوية نمطية، منها {local} محلية و{tranship} عابرة ({share}% عابرة).',
    yardSummaryTotal: '{year}: {total} حاوية نمطية.',
    yardComparison: '{change} مقارنة بـ{previousYear}.',
    yardComparisonPartial: 'من {firstMonth} إلى {lastMonth} فقط: {change} مقارنة بالأشهر نفسها من {previousYear}.',
    yardFirstYear: 'السنة الأولى في السلسلة.',

    stampsIntro: 'اضغط على الختم لقلبه.',

    seatEmpty: '{month}: لا ركّاب.',
    seatFilled: '{month}: {count} راكبًا.',

    metricNotes: {
      teuTotal: 'المحلية والعابرة، الداخلة والخارجة، الممتلئة والفارغة.',
      teuLocal: 'الحاويات التي يبدأ مسارها أو ينتهي في {country}.',
      teuTranship: 'حاويات تمرّ بالمرفأ في طريقها إلى ميناء آخر.',
      goods: 'بضائع عامة وحاويات.',
    },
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
