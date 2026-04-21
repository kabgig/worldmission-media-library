// Pericope coverage data for the Library v2 hero map.
// 66 canonical books (+ NT). Each has N pericopes, each with a coverage state,
// plus optional seal, LUMO, and Publius indicators.
// Counts are representative (not exhaustive) — enough to show a dense, legible map.

window.PERICOPE_DATA = (function () {
  // state: 'empty' | 'c' (Mode C exists in some language) | 'b' (Mode B exists)
  // inprog: true if commissioned but not delivered
  // seals: array of agency codes — subset of ['bib','bec','ubs','wyc','abs']
  // lumo: gospel pericope has LUMO film
  // pub:  Publius audio exists

  const BOOKS = [
    // Pentateuch / Torah
    { id:'gen',  name:'Genesis',        abbr:'Gen',  testament:'OT', group:'Torah',         pericopes: 48 },
    { id:'exo',  name:'Exodus',         abbr:'Exo',  testament:'OT', group:'Torah',         pericopes: 40 },
    { id:'lev',  name:'Leviticus',      abbr:'Lev',  testament:'OT', group:'Torah',         pericopes: 27 },
    { id:'num',  name:'Numbers',        abbr:'Num',  testament:'OT', group:'Torah',         pericopes: 36 },
    { id:'deu',  name:'Deuteronomy',    abbr:'Deu',  testament:'OT', group:'Torah',         pericopes: 34 },

    // Former Prophets / Histories
    { id:'jos',  name:'Joshua',         abbr:'Jos',  testament:'OT', group:'History',       pericopes: 24 },
    { id:'jdg',  name:'Judges',         abbr:'Jdg',  testament:'OT', group:'History',       pericopes: 21 },
    { id:'rut',  name:'Ruth',           abbr:'Rut',  testament:'OT', group:'History',       pericopes:  4 },
    { id:'1sa',  name:'1 Samuel',       abbr:'1Sa',  testament:'OT', group:'History',       pericopes: 31 },
    { id:'2sa',  name:'2 Samuel',       abbr:'2Sa',  testament:'OT', group:'History',       pericopes: 24 },
    { id:'1ki',  name:'1 Kings',        abbr:'1Ki',  testament:'OT', group:'History',       pericopes: 22 },
    { id:'2ki',  name:'2 Kings',        abbr:'2Ki',  testament:'OT', group:'History',       pericopes: 25 },
    { id:'1ch',  name:'1 Chronicles',   abbr:'1Ch',  testament:'OT', group:'History',       pericopes: 29 },
    { id:'2ch',  name:'2 Chronicles',   abbr:'2Ch',  testament:'OT', group:'History',       pericopes: 36 },
    { id:'ezr',  name:'Ezra',           abbr:'Ezr',  testament:'OT', group:'History',       pericopes: 10 },
    { id:'neh',  name:'Nehemiah',       abbr:'Neh',  testament:'OT', group:'History',       pericopes: 13 },
    { id:'est',  name:'Esther',         abbr:'Est',  testament:'OT', group:'History',       pericopes: 10 },

    // Wisdom
    { id:'job',  name:'Job',            abbr:'Job',  testament:'OT', group:'Wisdom',        pericopes: 28 },
    { id:'psa',  name:'Psalms',         abbr:'Psa',  testament:'OT', group:'Wisdom',        pericopes: 75 },
    { id:'pro',  name:'Proverbs',       abbr:'Pro',  testament:'OT', group:'Wisdom',        pericopes: 31 },
    { id:'ecc',  name:'Ecclesiastes',   abbr:'Ecc',  testament:'OT', group:'Wisdom',        pericopes: 12 },
    { id:'sng',  name:'Song of Songs',  abbr:'Sng',  testament:'OT', group:'Wisdom',        pericopes:  8 },

    // Major Prophets
    { id:'isa',  name:'Isaiah',         abbr:'Isa',  testament:'OT', group:'Prophets',      pericopes: 52 },
    { id:'jer',  name:'Jeremiah',       abbr:'Jer',  testament:'OT', group:'Prophets',      pericopes: 48 },
    { id:'lam',  name:'Lamentations',   abbr:'Lam',  testament:'OT', group:'Prophets',      pericopes:  5 },
    { id:'ezk',  name:'Ezekiel',        abbr:'Ezk',  testament:'OT', group:'Prophets',      pericopes: 38 },
    { id:'dan',  name:'Daniel',         abbr:'Dan',  testament:'OT', group:'Prophets',      pericopes: 13 },

    // Minor Prophets
    { id:'hos',  name:'Hosea',          abbr:'Hos',  testament:'OT', group:'Prophets',      pericopes: 12 },
    { id:'jol',  name:'Joel',           abbr:'Jol',  testament:'OT', group:'Prophets',      pericopes:  3 },
    { id:'amo',  name:'Amos',           abbr:'Amo',  testament:'OT', group:'Prophets',      pericopes:  9 },
    { id:'oba',  name:'Obadiah',        abbr:'Oba',  testament:'OT', group:'Prophets',      pericopes:  1 },
    { id:'jon',  name:'Jonah',          abbr:'Jon',  testament:'OT', group:'Prophets',      pericopes:  4 },
    { id:'mic',  name:'Micah',          abbr:'Mic',  testament:'OT', group:'Prophets',      pericopes:  7 },
    { id:'nah',  name:'Nahum',          abbr:'Nah',  testament:'OT', group:'Prophets',      pericopes:  3 },
    { id:'hab',  name:'Habakkuk',       abbr:'Hab',  testament:'OT', group:'Prophets',      pericopes:  3 },
    { id:'zep',  name:'Zephaniah',      abbr:'Zep',  testament:'OT', group:'Prophets',      pericopes:  3 },
    { id:'hag',  name:'Haggai',         abbr:'Hag',  testament:'OT', group:'Prophets',      pericopes:  2 },
    { id:'zec',  name:'Zechariah',      abbr:'Zec',  testament:'OT', group:'Prophets',      pericopes: 14 },
    { id:'mal',  name:'Malachi',        abbr:'Mal',  testament:'OT', group:'Prophets',      pericopes:  4 },

    // Gospels
    { id:'mat',  name:'Matthew',        abbr:'Mat',  testament:'NT', group:'Gospels',       pericopes: 98, gospel:true },
    { id:'mrk',  name:'Mark',           abbr:'Mrk',  testament:'NT', group:'Gospels',       pericopes: 68, gospel:true },
    { id:'luk',  name:'Luke',           abbr:'Luk',  testament:'NT', group:'Gospels',       pericopes:114, gospel:true },
    { id:'jhn',  name:'John',           abbr:'Jhn',  testament:'NT', group:'Gospels',       pericopes: 78, gospel:true },

    // Acts + Pauline
    // (act carries gospel:true as a LUMO-availability flag — LUMO covers
    //  the four Gospels + Acts; see ReferenceMediaStrip.)
    { id:'act',  name:'Acts',           abbr:'Act',  testament:'NT', group:'History',       pericopes: 58, gospel:true },
    { id:'rom',  name:'Romans',         abbr:'Rom',  testament:'NT', group:'Pauline',       pericopes: 32 },
    { id:'1co',  name:'1 Corinthians',  abbr:'1Co',  testament:'NT', group:'Pauline',       pericopes: 28 },
    { id:'2co',  name:'2 Corinthians',  abbr:'2Co',  testament:'NT', group:'Pauline',       pericopes: 19 },
    { id:'gal',  name:'Galatians',      abbr:'Gal',  testament:'NT', group:'Pauline',       pericopes: 12 },
    { id:'eph',  name:'Ephesians',      abbr:'Eph',  testament:'NT', group:'Pauline',       pericopes: 10 },
    { id:'php',  name:'Philippians',    abbr:'Php',  testament:'NT', group:'Pauline',       pericopes:  8 },
    { id:'col',  name:'Colossians',     abbr:'Col',  testament:'NT', group:'Pauline',       pericopes:  7 },
    { id:'1th',  name:'1 Thessalonians',abbr:'1Th',  testament:'NT', group:'Pauline',       pericopes:  6 },
    { id:'2th',  name:'2 Thessalonians',abbr:'2Th',  testament:'NT', group:'Pauline',       pericopes:  4 },
    { id:'1ti',  name:'1 Timothy',      abbr:'1Ti',  testament:'NT', group:'Pauline',       pericopes:  7 },
    { id:'2ti',  name:'2 Timothy',      abbr:'2Ti',  testament:'NT', group:'Pauline',       pericopes:  5 },
    { id:'tit',  name:'Titus',          abbr:'Tit',  testament:'NT', group:'Pauline',       pericopes:  3 },
    { id:'phm',  name:'Philemon',       abbr:'Phm',  testament:'NT', group:'Pauline',       pericopes:  1 },

    // General epistles + Rev
    { id:'heb',  name:'Hebrews',        abbr:'Heb',  testament:'NT', group:'General',       pericopes: 18 },
    { id:'jas',  name:'James',          abbr:'Jas',  testament:'NT', group:'General',       pericopes:  8 },
    { id:'1pe',  name:'1 Peter',        abbr:'1Pe',  testament:'NT', group:'General',       pericopes:  8 },
    { id:'2pe',  name:'2 Peter',        abbr:'2Pe',  testament:'NT', group:'General',       pericopes:  4 },
    { id:'1jn',  name:'1 John',         abbr:'1Jn',  testament:'NT', group:'General',       pericopes:  8 },
    { id:'2jn',  name:'2 John',         abbr:'2Jn',  testament:'NT', group:'General',       pericopes:  1 },
    { id:'3jn',  name:'3 John',         abbr:'3Jn',  testament:'NT', group:'General',       pericopes:  1 },
    { id:'jud',  name:'Jude',           abbr:'Jud',  testament:'NT', group:'General',       pericopes:  1 },
    { id:'rev',  name:'Revelation',     abbr:'Rev',  testament:'NT', group:'Apocalyptic',   pericopes: 38 },

    // Preterocanonical overlay (off by default)
    { id:'1en',   name:'1 Enoch',               abbr:'1En',  testament:'PT', group:'Enochic',        pericopes: 36, pretero:true },
    { id:'giants',name:'Book of Giants',        abbr:'BGi',  testament:'PT', group:'Enochic',        pericopes:  8, pretero:true },
    { id:'apocr-gen',name:'Genesis Apocryphon', abbr:'1Qap', testament:'PT', group:'Enochic',        pericopes:  6, pretero:true },
    { id:'jub',   name:'Jubilees',              abbr:'Jub',  testament:'PT', group:'Enochic',        pericopes: 50, pretero:true },
    { id:'asc-moses',name:'Assumption of Moses',abbr:'AsMo', testament:'PT', group:'Enochic',        pericopes:  4, pretero:true },
    { id:'t12p',  name:'T. XII Patriarchs',     abbr:'T12P', testament:'PT', group:'Testaments',     pericopes: 22, pretero:true },
    { id:'t-amram',name:'Visions of Amram',     abbr:'VAm',  testament:'PT', group:'Testaments',     pericopes:  3, pretero:true },
    { id:'t-kohath',name:'Testament of Kohath', abbr:'TKo',  testament:'PT', group:'Testaments',     pericopes:  2, pretero:true },
    { id:'t-abr', name:'Testament of Abraham',  abbr:'TAb',  testament:'PT', group:'Testaments',     pericopes:  7, pretero:true },
    { id:'t-job', name:'Testament of Job',      abbr:'TJo',  testament:'PT', group:'Testaments',     pericopes:  8, pretero:true },
    { id:'t-sol', name:'Testament of Solomon',  abbr:'TSo',  testament:'PT', group:'Testaments',     pericopes:  7, pretero:true },
    { id:'vita-adae',name:'Vita Adae et Evae',  abbr:'VAd',  testament:'PT', group:'Testaments',     pericopes:  5, pretero:true },
    { id:'jos-as',name:'Joseph and Aseneth',    abbr:'JoAs', testament:'PT', group:'Testaments',     pericopes:  8, pretero:true },
    { id:'wis-sol',name:'Wisdom of Solomon',    abbr:'WSo',  testament:'PT', group:'Wisdom',         pericopes: 12, pretero:true },
    { id:'sirach',name:'Sirach',                abbr:'Sir',  testament:'PT', group:'Wisdom',         pericopes: 51, pretero:true },
    { id:'pss-sol',name:'Psalms of Solomon',    abbr:'PsSo', testament:'PT', group:'Wisdom',         pericopes: 18, pretero:true },
    { id:'odes', name:'Odes of Solomon',        abbr:'Ode',  testament:'PT', group:'Wisdom',         pericopes: 42, pretero:true },
    { id:'gad-seer',name:'Words of Gad the Seer',abbr:'GdSe',testament:'PT', group:'Wisdom',         pericopes:  4, pretero:true },
    { id:'pr-man',name:'Prayer of Manasseh',    abbr:'PrMa', testament:'PT', group:'Wisdom',         pericopes:  1, pretero:true },
    { id:'4ezra',name:'4 Ezra (2 Esdras)',      abbr:'4Ez',  testament:'PT', group:'Apocalyptic',    pericopes: 16, pretero:true },
    { id:'2bar', name:'2 Baruch',               abbr:'2Ba',  testament:'PT', group:'Apocalyptic',    pericopes: 14, pretero:true },
    { id:'3bar', name:'3 Baruch',               abbr:'3Ba',  testament:'PT', group:'Apocalyptic',    pericopes:  5, pretero:true },
    { id:'4bar', name:'4 Baruch',               abbr:'4Ba',  testament:'PT', group:'Apocalyptic',    pericopes:  6, pretero:true },
    { id:'apoc-abr',name:'Apocalypse of Abraham',abbr:'ApAb',testament:'PT', group:'Apocalyptic',    pericopes:  8, pretero:true },
    { id:'asc-is',name:'Ascension of Isaiah',   abbr:'AsIs', testament:'PT', group:'Apocalyptic',    pericopes:  6, pretero:true },
    { id:'ladder-jac',name:'Ladder of Jacob',   abbr:'LdJ',  testament:'PT', group:'Apocalyptic',    pericopes:  2, pretero:true },
    { id:'lives-prop',name:'Lives of the Prophets',abbr:'LvP',testament:'PT',group:'Apocalyptic',    pericopes:  5, pretero:true },
    { id:'barn', name:'Epistle of Barnabas',    abbr:'Bar',  testament:'PT', group:'Early Christian',pericopes: 12, pretero:true },
    { id:'thom', name:'Gospel of Thomas',       abbr:'GTh',  testament:'PT', group:'Early Christian',pericopes:  7, pretero:true },
  ];

  // Seeded pseudo-random for deterministic-looking coverage
  // (no Math.random — layout must stay stable between renders)
  function hash(s, salt) {
    let h = 2166136261 ^ salt;
    for (let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 0xffffffff;
  }

  // Build pericopes per book.
  // Coverage density varies: some books are nearly complete (Rom, Jhn),
  // some sparse (minor prophets, Lam). A few pericopes are sealed.
  const PERICOPES = [];
  BOOKS.forEach(b => {
    // Tuned density so the map shows clear variety.
    const density = ({
      rom:.92, jhn:.84, mrk:.78, mat:.70, luk:.72, gal:.80, eph:.72, php:.70, heb:.62,
      act:.58, 'psa':.45, isa:.52, gen:.55, exo:.48, dan:.48, rev:.52,
      '1co':.68, '2co':.52, col:.58, '1pe':.50, '1jn':.55, jas:.48,
    }[b.id]) || 0.32;
    const bDensity = 0.40; // share of coverage that's Mode B rather than Mode C

    for (let i=1; i<=b.pericopes; i++) {
      const r1 = hash(b.id+':'+i, 1);
      const r2 = hash(b.id+':'+i, 2);
      const r3 = hash(b.id+':'+i, 3);
      const r4 = hash(b.id+':'+i, 4);

      let state = 'empty';
      if (r1 < density) state = (r2 < bDensity) ? 'b' : 'c';

      const inprog = state==='empty' && r3 < 0.05;

      const seals = [];
      if (state !== 'empty') {
        // Seal rate ~22% of covered pericopes; multi-seal rare
        if (r2 < 0.22) seals.push('bib');
        if (r3 < 0.12) seals.push('bec');
        if (r4 < 0.08) seals.push('ubs');
        if (r1 > 0.92) seals.push('wyc');
        if (r2 > 0.95) seals.push('abs');
      }

      // Promote sealed+analysed pericopes to the top tier for the map.
      if (state === 'b' && seals.length > 0) state = 'sealed';

      const lumo = b.gospel && r4 > 0.20; // Gospels + Acts only
      const pub  = false;                 // Publius audio removed from product

      // Human-readable reference for common short books
      const ref = b.abbr + ' ' + i;

      PERICOPES.push({
        id: b.id + '-p' + i,
        book: b.id,
        idx: i,
        ref,
        state,
        inprog,
        seals,
        lumo,
        pub,
      });
    }
  });

  // Hand-tuned featured pericope — Rom 8:28–30 lives at Romans pericope #20
  const featured = PERICOPES.find(p => p.book==='rom' && p.idx===20);
  if (featured) {
    featured.state = 'sealed';
    featured.seals = ['bib','ubs'];
    featured.ref = 'Rom 8:28–30';
    featured.id = 'rom-8-28-30';
  }

  // A few recognizable Gospel pericopes get LUMO + Publius explicitly
  const namedLumo = [['mat','5-1'],['mat','6-9'],['luk','15-11'],['jhn','1-1'],['jhn','3-16'],['mrk','4-35']];
  namedLumo.forEach(([bk,ix])=>{
    const idx = parseInt(ix, 10) || 1;
    const found = PERICOPES.find(p=>p.book===bk && p.idx===idx);
    if (found){ found.lumo = true; found.state = found.state==='empty'?'c':found.state; }
  });

  const AGENCIES = [
    { code:'bib', name:'Biblica',                      mono:'B'  },
    { code:'bec', name:'La Bíblia Catalana Ecumènica', mono:'Bc' },
    { code:'ubs', name:'United Bible Societies',       mono:'U'  },
    { code:'wyc', name:'Wycliffe',                     mono:'W'  },
    { code:'abs', name:'American Bible Society',       mono:'A'  },
  ];

  return { BOOKS, PERICOPES, AGENCIES };
})();
