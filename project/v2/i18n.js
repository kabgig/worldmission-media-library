// ─────────────────────────────────────────────────────────────
// WorldMission.Media — UI language catalog + book names + strings
// ─────────────────────────────────────────────────────────────
// Three things live here:
//   1. LANGUAGES: the full pill list shown in the language modal,
//      split into "gateway" languages (door43-style) and the long tail.
//   2. BOOK_NAMES: canonical 66-book (+ preterocanonical) names,
//      localized for ui langs we actually translate (en / ca / es).
//      Other ui languages fall back to the English book name but
//      the availability signal is still accurate.
//   3. UI_STRINGS: chrome copy (nav, buttons, chips, headings).
//
// The runtime exposes window.I18n with:
//   - current lang code (two-letter)
//   - setLang(code)  → updates and broadcasts
//   - t(key)         → string lookup with EN fallback
//   - book(id)       → localized book name with EN fallback
//   - subscribe(fn)  → re-render hook
window.I18n = (function(){

  // ── Language directory ────────────────────────────────────
  // `code` is the 2-letter tag we show in the pill.
  // `native` is the name shown large in the language modal (self-reference).
  // `en`     is the English name, as reference.
  // `country` is the primary country for disambiguation.
  // `script` optional — for RTL flag on the modal card.
  const GATEWAY = [
    { code:'en',  native:'English',                 en:'English',        country:'United Kingdom' },
    { code:'es',  native:'Español',                 en:'Spanish',        country:'Spain' },
    { code:'ca',  native:'Català',                  en:'Catalan',        country:'Catalonia' },
    { code:'pt',  native:'Português',               en:'Portuguese',     country:'Portugal' },
    { code:'fr',  native:'français',                en:'French',         country:'France' },
    { code:'zh',  native:'官话',                     en:'Chinese, Mandarin', country:'China' },
    { code:'hi',  native:'हिन्दी',                     en:'Hindi',          country:'India' },
    { code:'bn',  native:'বাংলা',                    en:'Bengali, Bangla',country:'Bangladesh' },
    { code:'ar',  native:'العربية',                   en:'Arabic',         country:'Egypt',  script:'rtl' },
    { code:'sw',  native:'Kiswahili',               en:'Swahili',        country:'Tanzania' },
    { code:'am',  native:'አማርኛ',                    en:'Amharic',        country:'Ethiopia' },
    { code:'ru',  native:'Русский',                  en:'Russian',        country:'Russia' },
  ];

  // A curated "all languages" list — enough to fill the long grid
  // convincingly. Flags are inferred in the card component.
  const TAIL = [
    { code:'as',  native:'অসমীয়া',                   en:'Assamese',       country:'India' },
    { code:'bi',  native:'Bislama',                 en:'Bislama',        country:'Vanuatu' },
    { code:'my',  native:'ဗမာ',                      en:'Burmese',        country:'Myanmar' },
    { code:'ceb', native:'Cebuano',                 en:'Cebuano',        country:'Philippines' },
    { code:'gu',  native:'ગુજરાતી',                   en:'Gujarati',       country:'India' },
    { code:'ha',  native:'هَوُسَ (Hausa)',            en:'Hausa',          country:'Nigeria', script:'rtl' },
    { code:'id',  native:'Bahasa Indonesia',        en:'Indonesian',     country:'Indonesia' },
    { code:'it',  native:'Italiano',                en:'Italian',        country:'Italy' },
    { code:'ja',  native:'日本語',                    en:'Japanese',       country:'Japan' },
    { code:'kn',  native:'ಕನ್ನಡ',                    en:'Kannada',        country:'India' },
    { code:'ko',  native:'한국어',                     en:'Korean',         country:'South Korea' },
    { code:'ml',  native:'മലയാളം',                   en:'Malayalam',      country:'India' },
    { code:'mr',  native:'मराठी',                     en:'Marathi',        country:'India' },
    { code:'ne',  native:'नेपाली',                    en:'Nepali',         country:'Nepal' },
    { code:'or',  native:'ଓଡ଼ିଆ',                    en:'Odia',           country:'India' },
    { code:'pa',  native:'ਪੰਜਾਬੀ',                   en:'Punjabi',        country:'India' },
    { code:'ta',  native:'தமிழ்',                     en:'Tamil',          country:'India' },
    { code:'te',  native:'తెలుగు',                    en:'Telugu',         country:'India' },
    { code:'th',  native:'ไทย',                      en:'Thai',           country:'Thailand' },
    { code:'tl',  native:'Tagalog',                 en:'Tagalog',        country:'Philippines' },
    { code:'tr',  native:'Türkçe',                  en:'Turkish',        country:'Turkey' },
    { code:'ur',  native:'اردو',                    en:'Urdu',           country:'Pakistan', script:'rtl' },
    { code:'vi',  native:'Tiếng Việt',              en:'Vietnamese',     country:'Vietnam' },
    { code:'yo',  native:'Yorùbá',                  en:'Yoruba',         country:'Nigeria' },
    { code:'zu',  native:'isiZulu',                 en:'Zulu',           country:'South Africa' },
    { code:'he',  native:'עברית',                    en:'Hebrew',         country:'Israel',  script:'rtl' },
    { code:'el',  native:'Ελληνικά',                en:'Greek',          country:'Greece' },
    { code:'la',  native:'Latina',                  en:'Latin',          country:'Vatican' },
    { code:'de',  native:'Deutsch',                 en:'German',         country:'Germany' },
    { code:'nl',  native:'Nederlands',              en:'Dutch',          country:'Netherlands' },
    { code:'pl',  native:'Polski',                  en:'Polish',         country:'Poland' },
    { code:'uk',  native:'Українська',              en:'Ukrainian',      country:'Ukraine' },
    { code:'fa',  native:'فارسی',                   en:'Persian, Farsi', country:'Iran',    script:'rtl' },
  ];

  const ALL = [...GATEWAY, ...TAIL];

  // ── Book names (en / ca / es) ─────────────────────────────
  // id → { en, ca, es }
  const BOOKS = {
    // OT (Torah)
    gen:  { en:'Genesis',         ca:'Gènesi',           es:'Génesis' },
    exo:  { en:'Exodus',          ca:'Èxode',            es:'Éxodo' },
    lev:  { en:'Leviticus',       ca:'Levític',          es:'Levítico' },
    num:  { en:'Numbers',         ca:'Nombres',          es:'Números' },
    deu:  { en:'Deuteronomy',     ca:'Deuteronomi',      es:'Deuteronomio' },
    // OT (Historical)
    jos:  { en:'Joshua',          ca:'Josuè',            es:'Josué' },
    jdg:  { en:'Judges',          ca:'Jutges',           es:'Jueces' },
    rut:  { en:'Ruth',             ca:'Rut',              es:'Rut' },
    '1sa':{ en:'1 Samuel',        ca:'1 Samuel',         es:'1 Samuel' },
    '2sa':{ en:'2 Samuel',        ca:'2 Samuel',         es:'2 Samuel' },
    '1ki':{ en:'1 Kings',         ca:'1 Reis',           es:'1 Reyes' },
    '2ki':{ en:'2 Kings',         ca:'2 Reis',           es:'2 Reyes' },
    '1ch':{ en:'1 Chronicles',    ca:'1 Cròniques',      es:'1 Crónicas' },
    '2ch':{ en:'2 Chronicles',    ca:'2 Cròniques',      es:'2 Crónicas' },
    ezr:  { en:'Ezra',            ca:'Esdres',           es:'Esdras' },
    neh:  { en:'Nehemiah',        ca:'Nehemies',         es:'Nehemías' },
    est:  { en:'Esther',          ca:'Ester',            es:'Ester' },
    // OT (Wisdom)
    job:  { en:'Job',             ca:'Job',              es:'Job' },
    psa:  { en:'Psalms',          ca:'Salms',            es:'Salmos' },
    pro:  { en:'Proverbs',        ca:'Proverbis',        es:'Proverbios' },
    ecc:  { en:'Ecclesiastes',    ca:'Eclesiastès',      es:'Eclesiastés' },
    sng:  { en:'Song of Songs',   ca:'Càntic dels Càntics', es:'Cantar de los Cantares' },
    // OT (Prophets)
    isa:  { en:'Isaiah',          ca:'Isaïes',           es:'Isaías' },
    jer:  { en:'Jeremiah',        ca:'Jeremies',         es:'Jeremías' },
    lam:  { en:'Lamentations',    ca:'Lamentacions',     es:'Lamentaciones' },
    ezk:  { en:'Ezekiel',         ca:'Ezequiel',         es:'Ezequiel' },
    dan:  { en:'Daniel',          ca:'Daniel',           es:'Daniel' },
    hos:  { en:'Hosea',           ca:'Osees',            es:'Oseas' },
    jol:  { en:'Joel',            ca:'Joel',             es:'Joel' },
    amo:  { en:'Amos',            ca:'Amós',             es:'Amós' },
    oba:  { en:'Obadiah',         ca:'Abdies',           es:'Abdías' },
    jon:  { en:'Jonah',           ca:'Jonàs',            es:'Jonás' },
    mic:  { en:'Micah',           ca:'Miquees',          es:'Miqueas' },
    nam:  { en:'Nahum',           ca:'Nahum',            es:'Nahúm' },
    hab:  { en:'Habakkuk',        ca:'Habacuc',          es:'Habacuc' },
    zep:  { en:'Zephaniah',       ca:'Sofonies',         es:'Sofonías' },
    hag:  { en:'Haggai',          ca:'Ageu',             es:'Hageo' },
    zec:  { en:'Zechariah',       ca:'Zacaries',         es:'Zacarías' },
    mal:  { en:'Malachi',         ca:'Malaquies',        es:'Malaquías' },
    // NT
    mat:  { en:'Matthew',         ca:'Mateu',            es:'Mateo' },
    mrk:  { en:'Mark',            ca:'Marc',             es:'Marcos' },
    luk:  { en:'Luke',            ca:'Lluc',             es:'Lucas' },
    jhn:  { en:'John',            ca:'Joan',             es:'Juan' },
    act:  { en:'Acts',            ca:'Fets dels Apòstols', es:'Hechos' },
    rom:  { en:'Romans',          ca:'Romans',           es:'Romanos' },
    '1co':{ en:'1 Corinthians',   ca:'1 Corintis',       es:'1 Corintios' },
    '2co':{ en:'2 Corinthians',   ca:'2 Corintis',       es:'2 Corintios' },
    gal:  { en:'Galatians',       ca:'Gàlates',          es:'Gálatas' },
    eph:  { en:'Ephesians',       ca:'Efesis',           es:'Efesios' },
    php:  { en:'Philippians',     ca:'Filipencs',        es:'Filipenses' },
    col:  { en:'Colossians',      ca:'Colossencs',       es:'Colosenses' },
    '1th':{ en:'1 Thessalonians', ca:'1 Tessalonicencs', es:'1 Tesalonicenses' },
    '2th':{ en:'2 Thessalonians', ca:'2 Tessalonicencs', es:'2 Tesalonicenses' },
    '1ti':{ en:'1 Timothy',       ca:'1 Timoteu',        es:'1 Timoteo' },
    '2ti':{ en:'2 Timothy',       ca:'2 Timoteu',        es:'2 Timoteo' },
    tit:  { en:'Titus',           ca:'Titus',            es:'Tito' },
    phm:  { en:'Philemon',        ca:'Filèmon',          es:'Filemón' },
    heb:  { en:'Hebrews',         ca:'Hebreus',          es:'Hebreos' },
    jas:  { en:'James',           ca:'Jaume',            es:'Santiago' },
    '1pe':{ en:'1 Peter',         ca:'1 Pere',           es:'1 Pedro' },
    '2pe':{ en:'2 Peter',         ca:'2 Pere',           es:'2 Pedro' },
    '1jn':{ en:'1 John',          ca:'1 Joan',           es:'1 Juan' },
    '2jn':{ en:'2 John',          ca:'2 Joan',           es:'2 Juan' },
    '3jn':{ en:'3 John',          ca:'3 Joan',           es:'3 Juan' },
    jud:  { en:'Jude',            ca:'Judes',            es:'Judas' },
    rev:  { en:'Revelation',      ca:'Apocalipsi',       es:'Apocalipsis' },
    // Preterocanonical
    enoch:{ en:'1 Enoch',         ca:'1 Henoc',          es:'1 Enoc' },
    jub:  { en:'Jubilees',        ca:'Jubileus',         es:'Jubileos' },
    t12:  { en:'Testaments of the Twelve', ca:'Testaments dels Dotze', es:'Testamentos de los Doce' },
    odes: { en:'Odes of Solomon', ca:'Odes de Salomó',   es:'Odas de Salomón' },
    tob:  { en:'Tobit',           ca:'Tobit',            es:'Tobías' },
    wis:  { en:'Wisdom',          ca:'Saviesa',          es:'Sabiduría' },
    sir:  { en:'Sirach',          ca:'Siràcida',         es:'Eclesiástico' },
  };

  // ── UI strings ────────────────────────────────────────────
  const STR = {
    'nav.home':            { en:'Home',            ca:'Inici',               es:'Inicio' },
    'nav.library':         { en:'All Documents',   ca:'Tots els documents',  es:'Todos los documentos' },
    'nav.recent':          { en:'Recently Opened', ca:'Oberts recentment',   es:'Abiertos recientemente' },
    'nav.saved':           { en:'Saved Studies',   ca:'Estudis desats',      es:'Estudios guardados' },
    'nav.library_sec':     { en:'Library',         ca:'Biblioteca',          es:'Biblioteca' },
    'nav.corpus':          { en:'Corpus',          ca:'Corpus',              es:'Corpus' },
    'nav.specialized':     { en:'Specialized tools', ca:'Eines especialitzades', es:'Herramientas especializadas' },
    'nav.search':          { en:'Semantic Search', ca:'Cerca semàntica',     es:'Búsqueda semántica' },
    'nav.cite':            { en:'Citation Tracing',ca:'Traça de citacions',  es:'Rastreo de citas' },
    'nav.lex':             { en:'Lexical Lookup',  ca:'Consulta lèxica',     es:'Consulta léxica' },
    'nav.var':             { en:'Variant Compare', ca:'Compara variants',    es:'Comparar variantes' },
    'nav.trans':           { en:'Analytical Translation', ca:'Traducció analítica', es:'Traducción analítica' },

    'topbar.reader':       { en:'Reader',          ca:'Lector',              es:'Lector' },
    'topbar.sign_in':      { en:'Sign in',         ca:'Entra',               es:'Iniciar sesión' },
    'topbar.my_account':   { en:'My account',      ca:'El meu compte',       es:'Mi cuenta' },
    'topbar.my_commissions':{ en:'My commissions', ca:'Els meus encàrrecs',  es:'Mis encargos' },
    'topbar.saved':        { en:'Saved studies',   ca:'Estudis desats',      es:'Estudios guardados' },
    'topbar.preferences':  { en:'Preferences',     ca:'Preferències',        es:'Preferencias' },
    'topbar.sign_out':     { en:'Sign out',        ca:'Surt',                es:'Cerrar sesión' },

    'lang.modal.title':    { en:'Select language', ca:'Trieu l’idioma',      es:'Selecciona idioma' },
    'lang.modal.search':   { en:'Search by language or country…', ca:'Cerca per idioma o país…', es:'Buscar por idioma o país…' },
    'lang.modal.gateway':  { en:'Gateway languages', ca:'Idiomes pont',       es:'Idiomas puente' },
    'lang.modal.all':      { en:'All languages',   ca:'Tots els idiomes',    es:'Todos los idiomas' },

    'crumbs.library':      { en:'Library',         ca:'Biblioteca',          es:'Biblioteca' },
    'crumbs.all_docs':     { en:'All Documents',   ca:'Tots els documents',  es:'Todos los documentos' },

    'hero.title_a':        { en:'The',             ca:'La',                  es:'La' },
    'hero.title_b':        { en:'Library',         ca:'Biblioteca',          es:'Biblioteca' },
    'hero.sub':            {
      en:'A reading room for the corpus. Open any pericope in every language and mode the library holds — or commission what is not yet made.',
      ca:'Una sala de lectura per al corpus. Obriu qualsevol perícopa en tots els idiomes i modes que la biblioteca tingui — o encarregueu allò que encara no existeix.',
      es:'Una sala de lectura para el corpus. Abre cualquier perícopa en todos los idiomas y modos que la biblioteca posea — o encarga lo que aún no existe.'
    },

    'filter.all_trad':     { en:'All traditions',  ca:'Totes les tradicions',es:'Todas las tradiciones' },
    'filter.language':     { en:'Language',        ca:'Idioma',              es:'Idioma' },
    'filter.any':          { en:'Any',             ca:'Qualsevol',           es:'Cualquiera' },
    'filter.completeness': { en:'Completeness',    ca:'Completesa',          es:'Completitud' },
    'filter.seal':         { en:'Seal',            ca:'Segell',              es:'Sello' },
    'filter.era':          { en:'Era',             ca:'Època',               es:'Época' },
    'filter.sort_trad':    { en:'Sort · Tradition',ca:'Ordena · Tradició',   es:'Ordenar · Tradición' },

    'coverage.title':      { en:'Canon coverage', ca:'Cobertura del cànon', es:'Cobertura del canon' },
    'coverage.sub':        {
      en:'Every pericope in the Library — editorial state at a glance.',
      ca:'Cada perícopa de la Biblioteca — estat editorial d’un cop d’ull.',
      es:'Cada perícopa de la Biblioteca — estado editorial de un vistazo.'
    },
    'coverage.legend.empty':   { en:'No work yet',          ca:'Sense feina encara',    es:'Sin trabajo aún' },
    'coverage.legend.trans':   { en:'Translation',          ca:'Traducció',             es:'Traducción' },
    'coverage.legend.analysis':{ en:'Analytical apparatus', ca:'Aparat analític',       es:'Aparato analítico' },
    'coverage.legend.sealed':  { en:'Agency-reviewed',      ca:'Revisat per agència',   es:'Revisado por agencia' },

    'book.availability.has':     { en:'Available in {lang}',    ca:'Disponible en {lang}',    es:'Disponible en {lang}' },
    'book.availability.missing': { en:'Not yet in {lang}',      ca:'Encara no en {lang}',     es:'Todavía no en {lang}' },
    'book.availability.partial': { en:'Partial · {lang}',       ca:'Parcial · {lang}',        es:'Parcial · {lang}' },
    'book.availability.only':    { en:'Only in {list}',         ca:'Només en {list}',         es:'Solo en {list}' },

    'commission.whole_book':      { en:'Commission full-book translation', ca:'Encarrega la traducció del llibre sencer', es:'Encargar traducción de libro completo' },
    'commission.modal.title':     { en:'Commission a book', ca:'Encarrega un llibre', es:'Encargar un libro' },
    'commission.modal.sub':       {
      en:'Books are commissioned whole — not pericope-by-pericope. Pick the target language and mode.',
      ca:'Els llibres s’encarreguen sencers — no perícopa a perícopa. Trieu l’idioma i el mode.',
      es:'Los libros se encargan completos — no perícopa por perícopa. Elige idioma y modo.'
    },
    'commission.request':         { en:'Request commission', ca:'Demana encàrrec', es:'Solicitar encargo' },

    'signin.title':         { en:'Sign in to WorldMission.Media', ca:'Entra a WorldMission.Media', es:'Entra en WorldMission.Media' },
    'signin.sub':           { en:'Your reading, commissions and saved studies travel with you.', ca:'Les teves lectures, encàrrecs i estudis desats et segueixen.', es:'Tus lecturas, encargos y estudios guardados viajan contigo.' },
    'signin.email':         { en:'Email address', ca:'Correu electrònic', es:'Correo electrónico' },
    'signin.continue':      { en:'Continue with email', ca:'Continua amb correu', es:'Continuar con correo' },
    'signin.or':            { en:'or', ca:'o', es:'o' },
    'signin.google':        { en:'Sign in with Google', ca:'Entra amb Google', es:'Entra con Google' },
    'signin.apple':         { en:'Sign in with Apple',  ca:'Entra amb Apple',  es:'Entra con Apple' },
    'signin.footer':        { en:'No account? We’ll create one for you.', ca:'Sense compte? En crearem un per a tu.', es:'¿Sin cuenta? Crearemos una para ti.' },
  };

  // ── Runtime ───────────────────────────────────────────────
  const LS_KEY = 'wmm.ui.lang';
  let current = (function(){
    try { return localStorage.getItem(LS_KEY) || 'en'; }
    catch(e){ return 'en'; }
  })();
  const subs = new Set();

  const t = (key) => {
    const row = STR[key];
    if (!row) return key;
    return row[current] || row.en || key;
  };
  const tf = (key, vars) => {
    let s = t(key);
    Object.keys(vars || {}).forEach(k => { s = s.split('{'+k+'}').join(vars[k]); });
    return s;
  };
  const book = (id) => {
    const row = BOOKS[id];
    if (!row) return id;
    return row[current] || row.en || id;
  };
  const setLang = (code) => {
    if (!ALL.find(l => l.code === code)) return;
    current = code;
    try { localStorage.setItem(LS_KEY, code); } catch(e){}
    document.documentElement.lang = code;
    subs.forEach(fn => fn(code));
  };
  const getLang = () => current;
  const getLangObj = () => ALL.find(l => l.code === current) || GATEWAY[0];
  const subscribe = (fn) => { subs.add(fn); return () => subs.delete(fn); };

  return {
    LANGUAGES: ALL,
    GATEWAY, TAIL, BOOKS, STR,
    t, tf, book, setLang, getLang, getLangObj, subscribe
  };
})();

// Convenience React hook-like helper — components use useI18n() to
// re-render when the language changes.
window.useI18n = function useI18n() {
  const [, force] = React.useState(0);
  React.useEffect(() => window.I18n.subscribe(() => force(n => n + 1)), []);
  return window.I18n;
};
