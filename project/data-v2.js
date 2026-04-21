// Library v2 — editorial/magazine · author-led
// Fresh data shape: authors with bios + their works. Also a featured "issue" hero.

window.LIBRARY_V2 = (function(){

  const ISSUE = {
    vol: 'Vol. III',
    no:  'No. 12',
    date: 'Spring 2026',
    tagline: 'A reading room for the early church, the parabiblical canon, and the originals behind the Scriptures.',
  };

  const FEATURE = {
    eyebrow: 'The Feature · Pre-Nicene Fathers',
    title_pre: 'On the body of Christ and the',
    title_em: 'working-together',
    title_post: ' of all things',
    dek: 'Irenaeus reads Romans 8 through the lens of recapitulation — and so the pre-Nicene tradition will hand the passage on. We open Against Heresies V.36 beside Paul, beside the six fathers who cite him, beside four textual witnesses to a single Greek verb: συνεργεῖ.',
    byline: 'Opening by ', byline_name: 'Irenaeus of Lyon', byline_date: ' · c. 180 CE · translated from Greek via Latin',
    quote: '"He calls those who love him according to his foreknowledge, and to those so called he predestined, that they be conformed to the image of his Son."',
    quote_cite: 'Adv. Haer. IV.37.4 · citing Rom 8:29',
    cover_title_pre: 'Against', cover_title_em: 'Heresies',
    cover_author: 'Irenaeus of Lyon',
    cover_meta_l: 'Vol. I', cover_meta_r: 'ANF · Bk V',
    cover_foot_l: 'c. 180', cover_foot_n: 'I',
  };

  const AUTHORS = [
    {
      id: 'irenaeus',
      roman: 'I',
      supra: 'Pre-Nicene · Gaul',
      name_pre: 'Irenaeus', name_em: 'of Lyon',
      lived: 'c. 130 — c. 202',
      bio: 'Bishop of Lugdunum, disciple of Polycarp, last living link to the apostolic generation. His great polemic, <strong>Against Heresies</strong>, refutes Valentinian gnosticism by insisting that salvation happens in the flesh — that the Word became what we are so that we might become what he is. His citations of Paul are the earliest extended patristic reception we have of Romans.',
      stats: [
        { n:'4', l:'Works' },
        { n:'312K', l:'Words in corpus' },
        { n:'GRC · LAT', l:'Source languages' },
        { n:'1,847', l:'Citations logged' },
      ],
      topics: ['Recapitulation', 'Rule of Faith', 'Valentinianism', 'Apostolic succession', 'Flesh & spirit', 'Romans reception'],
      works: [
        { glyph:'I', tradition:'patristic', title_pre:'Against ', title_em:'Heresies', sub:'Adversus Haereses', meta:'c. 180', words:'248K', langs:['GRC','LAT','EN'] },
        { glyph:'D', tradition:'patristic', title_pre:'On the Apostolic ', title_em:'Preaching', sub:'Epideixis', meta:'c. 190', words:'18K', langs:['ARM','EN'] },
        { glyph:'F', tradition:'patristic', title_pre:'Fragments', title_em:'', sub:'of the lost Greek works', meta:'—', words:'22K', langs:['GRC','EN'] },
        { glyph:'L', tradition:'patristic', title_pre:'Letter to ', title_em:'Florinus', sub:'apud Eusebius HE V.20', meta:'c. 195', words:'2.4K', langs:['GRC','EN'] },
      ],
    },
    {
      id: 'origen',
      roman: 'II',
      supra: 'Pre-Nicene · Alexandria & Caesarea',
      name_pre: 'Origen', name_em: 'of Alexandria',
      lived: 'c. 185 — c. 253',
      bio: 'The most prolific mind of the ante-Nicene age — Eusebius credits him with six thousand scrolls. Origen invented biblical philology as we know it: the <strong>Hexapla</strong> set six versions of the Old Testament in parallel columns, and his <em>Commentary on Romans</em> is the first sustained verse-by-verse treatment of the epistle. His speculative theology (De Principiis) is condemned in the sixth century; his exegesis never is.',
      stats: [
        { n:'11', l:'Works' },
        { n:'584K', l:'Words in corpus' },
        { n:'GRC · LAT', l:'Source languages' },
        { n:'4,238', l:'Citations logged' },
      ],
      topics: ['Allegory', 'Hexapla', 'Apokatastasis', 'Paul', 'Spiritual sense', 'Pre-existence of souls'],
      works: [
        { glyph:'Ὠ', tradition:'patristic', title_pre:'Contra ', title_em:'Celsum', sub:'Against the pagan Celsus', meta:'c. 248', words:'212K', langs:['GRC','EN'] },
        { glyph:'Π', tradition:'patristic', title_pre:'De ', title_em:'Principiis', sub:'On First Principles', meta:'c. 230', words:'128K', langs:['GRC','LAT','EN'] },
        { glyph:'Ρ', tradition:'patristic', title_pre:'Commentary on ', title_em:'Romans', sub:'via Rufinus', meta:'c. 246', words:'168K', langs:['LAT','EN'] },
        { glyph:'H', tradition:'patristic', title_pre:'Homilies on ', title_em:'Genesis & Exodus', sub:'16 + 13 homilies', meta:'c. 244', words:'76K', langs:['LAT','EN'] },
      ],
    },
    {
      id: 'clement',
      roman: 'III',
      supra: 'Pre-Nicene · Alexandria',
      name_pre: 'Clement', name_em: 'of Alexandria',
      lived: 'c. 150 — c. 215',
      bio: 'Head of the Catechetical School before Origen, lover of Greek philosophy, convinced that Plato and Moses travelled the same road by different lamps. The <strong>Stromata</strong> — literally "patchworks" — read like a commonplace book of a mind reading everything and giving it to Christ. He is the tradition\'s first great apologist for learning.',
      stats: [
        { n:'4', l:'Works' },
        { n:'276K', l:'Words in corpus' },
        { n:'GRC', l:'Source language' },
        { n:'1,124', l:'Citations logged' },
      ],
      topics: ['Logos', 'Greek philosophy', 'Catechesis', 'True gnosis', 'Pedagogy', 'Hellenic recovery'],
      works: [
        { glyph:'Σ', tradition:'patristic', title_pre:'', title_em:'Stromata', sub:'Miscellanies · 8 books', meta:'c. 198', words:'176K', langs:['GRC','EN'] },
        { glyph:'Π', tradition:'patristic', title_pre:'', title_em:'Paedagogus', sub:'The Instructor', meta:'c. 198', words:'72K', langs:['GRC','EN'] },
        { glyph:'Λ', tradition:'patristic', title_pre:'', title_em:'Protrepticus', sub:'Exhortation to the Greeks', meta:'c. 195', words:'22K', langs:['GRC','EN'] },
        { glyph:'Q', tradition:'patristic', title_pre:'Who is the ', title_em:'rich man that shall be saved?', sub:'Quis dives salvetur', meta:'c. 200', words:'6.4K', langs:['GRC','EN'] },
      ],
    },
    {
      id: 'enoch',
      roman: 'IV',
      supra: 'Parabiblical · Anonymous corpus',
      name_pre: 'The Book of ', name_em: 'Enoch',
      lived: '3rd c. BCE — 1st c. CE',
      bio: 'Five pseudepigraphic books gathered under the name of the seventh from Adam — preserved complete only in Ge\'ez, quoted by the epistle of Jude, echoed in Matthew and 2 Peter. Its <strong>Book of the Watchers</strong> gives the post-biblical world its angelology; the <strong>Book of Parables</strong> is where "Son of Man" becomes an eschatological title the gospels can reach for. Lost to the Greek and Latin west for a thousand years, read continuously in Ethiopia.',
      stats: [
        { n:'3', l:'Books in WMM' },
        { n:'66K', l:'Words in corpus' },
        { n:'GEZ · GRC · HEB', l:'Witnesses' },
        { n:'892', l:'Citations logged' },
      ],
      topics: ['Watchers', 'Son of Man', 'Pseudepigrapha', 'Apocalyptic', 'Ethiopic tradition', 'Qumran parallels'],
      works: [
        { glyph:'ה', tradition:'parabiblical', title_pre:'', title_em:'1 Enoch', sub:'Ethiopic · 108 chapters', meta:'3rd c. BCE', words:'42K', langs:['GEZ','GRC','EN','ES'] },
        { glyph:'ג', tradition:'parabiblical', title_pre:'', title_em:'Book of Giants', sub:'Qumran fragments + Manichaean', meta:'2nd c. BCE', words:'6.8K', langs:['ARC','GRC','EN'] },
        { glyph:'ע', tradition:'parabiblical', title_pre:'', title_em:'4 Ezra', sub:'2 Esdras · Latin & Syriac', meta:'late 1st c. CE', words:'18K', langs:['LAT','SYR','EN'] },
        { glyph:'F', tradition:'parabiblical', title_pre:'Aramaic ', title_em:'Enoch fragments', sub:'4Q201–212 · from Qumran', meta:'2nd c. BCE', words:'1.8K', langs:['ARC','EN'] },
      ],
    },
  ];

  const TRADITIONS = [
    { roman:'I',   name_pre:'Pre-Nicene ', name_em:'Fathers', sub:'Irenaeus, Clement, Origen, Tertullian — the generation that hands the apostolic deposit on.', n:118, swatch:'#b8443a' },
    { roman:'II',  name_pre:'Parabiblical ', name_em:'Library', sub:'Enoch, Jubilees, the Testaments, the Odes, and the wider pseudepigraphic world.', n:66, swatch:'#8b6d9e' },
    { roman:'III', name_pre:'Greek ', name_em:'New Testament', sub:'TAGNT, THGNT, SBLGNT — the critical editions with morphological tagging and apparatus.', n:139, swatch:'#5b7aa8' },
    { roman:'IV',  name_pre:'Hebrew ', name_em:'Scriptures', sub:'MT with Aramaic witnesses, Targums, full morphological tagging.', n:92, swatch:'#7a9579' },
    { roman:'V',   name_pre:'Septuagint & ', name_em:'Vulgate', sub:'LXX, Peshitta, Old Latin, Jerome — the ancient translations that shape the western tradition.', n:104, swatch:'#d4a24c' },
    { roman:'VI',  name_pre:'Qumran · ', name_em:'Dead Sea Scrolls', sub:'Sectarian writings, pesharim, variant scriptures from the caves above the Dead Sea.', n:72, swatch:'#8a7b58' },
    { roman:'VII', name_pre:'Vernacular ', name_em:'Reference', sub:'Modern translations for cross-reference — English, Spanish, Catalan, Portuguese.', n:479, swatch:'#26828F' },
    { roman:'VIII', name_pre:'Nag Hammadi & ', name_em:'Coptic', sub:'The Coptic library recovered from Upper Egypt — Gospel of Thomas and forty-five more.', n:58, swatch:'#3e5b52' },
  ];

  const SHELF = [
    { glyph:'T', tradition:'patristic', title_pre:'Adversus ', title_em:'Marcionem', author:'Tertullian', meta:'c. 207 · LAT · 134K', n:'II' },
    { glyph:'J', tradition:'patristic', title_pre:'Dialogus cum ', title_em:'Tryphone', author:'Justin Martyr', meta:'c. 155 · GRC · 98K', n:'III' },
    { glyph:'י', tradition:'parabiblical', title_pre:'The Book of ', title_em:'Jubilees', author:'Pseudepigraphic', meta:'2nd c. BCE · GEZ · 50K', n:'IV' },
    { glyph:'Ω', tradition:'greek', title_pre:'Romans · ', title_em:'TAGNT', author:'Translators GNT', meta:'critical ed. · GRC · 28K', n:'V' },
    { glyph:'V', tradition:'latin', title_pre:'Biblia ', title_em:'Vulgata', author:'Jerome', meta:'c. 400 · LAT · 760K', n:'VI' },
    { glyph:'ק', tradition:'qumran', title_pre:'Community ', title_em:'Rule', author:'1QS · Qumran', meta:'c. 100 BCE · HEB · 3.8K', n:'VII' },
    { glyph:'ܩ', tradition:'latin', title_pre:'The ', title_em:'Peshitta', author:'Syriac tradition', meta:'5th c. CE · SYR · 698K', n:'VIII' },
    { glyph:'ϯ', tradition:'parabiblical', title_pre:'Gospel of ', title_em:'Thomas', author:'Anon. · Coptic', meta:'2nd c. CE · COP · 5.6K', n:'IX' },
    { glyph:'H', tradition:'patristic', title_pre:'Refutation of ', title_em:'All Heresies', author:'Hippolytus', meta:'c. 222 · GRC · 112K', n:'X' },
    { glyph:'ܛ', tradition:'parabiblical', title_pre:'Odes of ', title_em:'Solomon', author:'Anon. · Syriac', meta:'1st–2nd c. · SYR · 8.4K', n:'XI' },
  ];

  const MODES = [
    { letter:'A', kicker:'Mode A',     name:'Baseline translation',   desc:'Straight, faithful rendering of the base text. What most Bibles give you. Transparent; little editorial intervention.' },
    { letter:'B', kicker:'Mode B',     name:'Analytical translation', desc:'A philological read: retain Greek word order where it clarifies, mark hot lemmata, preserve grammatical voice and aspect. For study.' },
    { letter:'C', kicker:'Mode C',     name:'Readable translation',   desc:'Naturalised target-language prose with explicit agency and modern register. For public reading.' },
    { letter:'D', kicker:'Mode D',     name:'Layered apparatus',      desc:'Lexical, syntactic, rhetorical, reception — four apparatus layers annotated against the full library.' },
  ];

  return { ISSUE, FEATURE, AUTHORS, TRADITIONS, SHELF, MODES };
})();
