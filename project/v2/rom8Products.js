// Rom 8:28–30 — the four-product reference content
// Drives the product switcher inside the reader drawer.
// Copy is verbatim from the design addendum ("Naming, Cards, Drawer Artifacts").

window.ROM8_PRODUCTS = (function () {

  // ─── C · Reader's · Castellano ────────────────────────────
  const readersES = {
    key: 'C',
    letter: 'C',
    productName: "Reader's",
    productNameLocal: 'Lectura',
    lang: 'Castellano',
    langCode: 'es',
    baseLabel: 'Lectura · Castellano · compilada el 10 de marzo de 2026',
    passage: [
      { n: 28, text: 'Y sabemos que, para los que aman a Dios, todas las cosas cooperan para el bien — para los que son llamados según su propósito.' },
      { n: 29, text: 'Porque a los que conoció de antemano, también los destinó a ser conformados a la imagen de su Hijo, para que él fuera el primogénito entre muchos hermanos.' },
      { n: 30, text: 'Y a los que destinó, a esos también llamó; y a los que llamó, a esos también justificó; y a los que justificó, a esos también glorificó.' }
    ],
    notesHeader: 'Notas de lectura',
    notes: [
      'Hemos traducido συνεργεῖ como "cooperan" en vez de "obran juntamente para." La voz activa del griego sugiere una agencia más directa de la que el castellano tradicional deja ver. Para la versión con el apoyo gramatical completo, véase la Analítica.'
    ]
  };

  // ─── B · Analytical · Català ──────────────────────────────
  // Glossed spans: {t: "text"} plain, {hot: "λέξη", gloss: "[bracket note]"} for hot lemma + bracketed gloss
  const analyticalCA = {
    key: 'B',
    letter: 'B',
    productName: 'Analytical',
    productNameLocal: 'Analítica',
    lang: 'Català',
    langCode: 'ca',
    baseLabel: 'Analítica · Català (IEC) · basada en THGNT · compilada el 14 de març de 2026',
    // Verse-by-verse tokens. `tok` renders plain; `hot` renders as clickable hot lemma;
    // `gloss` renders as a greyed bracketed aside.
    verses: [
      {
        n: 28,
        tokens: [
          { t: 'I sabem que, per als qui estimen Déu, totes les coses ' },
          { gloss: '[actives, no passivament]' },
          { t: ' ' },
          { hot: 'cooperen', lemma: 'συνεργεῖ', morph: '3sg present actiu', note: '"works together" — agency cooperativa, no simple coincidència' },
          { gloss: '[συνεργεῖ — 3sg present actiu]' },
          { t: ' cap al bé — per als qui són anomenats segons el seu ' },
          { hot: 'propòsit', lemma: 'πρόθεσις', morph: 'nom, acc sg', note: 'intenció establerta d\u2019avançada — ús septuagintal al pa de la presència (Ex 25:30)' },
          { gloss: '[πρόθεσις — intenció establerta d\u2019avançada]' },
          { t: '.' }
        ]
      },
      {
        n: 29,
        tokens: [
          { t: 'Perquè els qui ell va ' },
          { hot: 'conèixer d\u2019avançada', lemma: 'προέγνω', morph: 'aorist actiu 3sg', note: 'coneixement relacional de persones, no proposicional sobre elles' },
          { gloss: '[προέγνω — aorist, coneixement relacional de persones, no proposicional sobre elles]' },
          { t: ', també els va ' },
          { hot: 'predestinar', lemma: 'προώρισεν', morph: 'aorist actiu 3sg', note: '"marcar un límit d\u2019avançada" — metàfora arquitectònica' },
          { gloss: '[προώρισεν — "marcar un límit d\u2019avançada", metàfora arquitectònica]' },
          { t: ' a ser conformats a la imatge del seu Fill, per tal que ell fos el primogènit entre molts germans.' }
        ]
      },
      {
        n: 30,
        tokens: [
          { t: 'I els qui va predestinar, aquests també va cridar; i els qui va cridar, aquests també va justificar; i els qui va justificar, aquests també va glorificar.' }
        ]
      }
    ],
    observacionsH: 'Observacions estructurals',
    observacions: [
      'La cadena de verbs en aorist de v. 29–30 (προέγνω → προώρισεν → ἐκάλεσεν → ἐδικαίωσεν → ἐδόξασεν) forma una seqüència tancada: cinc actes divins presentats com a completats, tots amb el mateix subjecte implícit.',
      'συνεργεῖ és singular. El subjecte gramatical pot ser Déu (implícit del v. anterior) o "totes les coses" col·lectivament. Les traduccions modernes trien per l\u2019autor; el grec manté l\u2019ambigüitat.'
    ]
  };

  // ─── D · Annotated · Català ───────────────────────────────
  // Wraps analyticalCA + 4 layers
  const annotatedCA = {
    key: 'D',
    letter: 'D',
    productName: 'Annotated',
    productNameLocal: 'Anotada',
    lang: 'Català',
    langCode: 'ca',
    baseLabel: 'Anotada · Català · aparell de quatre capes sobre l\u2019Analítica · 14 de març de 2026',
    analytical: analyticalCA,
    layers: [
      {
        key: 'lex', title: 'Lexical', titleLocal: 'Lèxica',
        count: 4,
        notes: [
          { anchor: 'συνεργεῖ (v. 28)', body: 'present actiu indicatiu 3sg. La veu activa és el quid: Déu (o totes les coses) co-opera activament, no "cohereix passivament." La Vulgata preserva això amb cooperatur; moltes versions modernes ho aplanen.' },
          { anchor: 'πρόθεσις (v. 28)', body: '"setting-before," "set-intention." La LXX fa servir aquest terme per al pa d\u2019ofrena posat davant el Senyor (Èx 25:30). L\u2019ús paulí arrossega aquest pes: no decret arbitrari sinó intenció establerta.' },
          { anchor: 'προέγνω (v. 29)', body: 'aorist indicatiu 3sg. L\u2019objecte del conèixer són persones, no fets sobre persones. Relacional, no proposicional.' },
          { anchor: 'προώρισεν (v. 29)', body: '"marcar un límit d\u2019avançada." El verb és arquitectònic: traçar una línia al voltant d\u2019alguna cosa abans que passi.' }
        ]
      },
      {
        key: 'syn', title: 'Syntactic', titleLocal: 'Sintàctica',
        count: 2,
        notes: [
          { anchor: 'v. 28', body: 'τοῖς ἀγαπῶσιν ... κλητοῖς οὖσιν forma un quiasme amb el propòsit diví al seu centre.' },
          { anchor: 'vv. 29–30', body: 'Els cinc verbs en aorist es lliguen sense conjuncions entre parelles, donant a la cadena el seu moment.' }
        ]
      },
      {
        key: 'rhet', title: 'Rhetorical', titleLocal: 'Retòrica',
        count: 1,
        notes: [
          { anchor: 'pericope', body: 'Culminació de l\u2019argument paulí des de 8:18 — sofriment → glòria → intercessió de l\u2019Esperit → cadena divina. Rom 8:28–30 és el pivot on l\u2019argument gira de la nostra feblesa a l\u2019acció prèvia de Déu.' }
        ]
      },
      {
        key: 'rec', title: 'Reception', titleLocal: 'Recepció',
        count: 7,
        notes: [
          { anchor: 'Irenaeus · Adv. Haer. IV.37.4', body: 'cita v. 29 glossant "els qui l\u2019estimen segons la seva presciència" com a fonament de la predestinació, no a l\u2019inrevés.' },
          { anchor: 'Origen · Comm. Rom. VII.8', body: 'llegeix προέγνω com a coneixement diví de les futures eleccions dels qui l\u2019estimarien; rebutja la lectura que fa de la presciència una coacció.' },
          { anchor: 'Clement d\u2019Alexandria · Stromata V.14', body: 'cita v. 28 com a prova que totes les coses serveixen el patró providencial, no que la providència anul·li l\u2019agència.' },
          { anchor: 'Tertul·lià · Adv. Marc. V.14', body: 'Omnia in bonum cooperari diligentibus Deum — preservant l\u2019ambigüitat subjectiva del grec.' },
          { anchor: 'Agustí · De Praed. Sanct. 17', body: 'llegeix la cadena aorística com a prova de l\u2019economia predestinació-vocació-justificació-glorificació.' },
          { anchor: 'Joan Crisòstom · Hom. in Rom. XV', body: 'posa l\u2019èmfasi retòric sobre "als qui estimen Déu" com a qualificador del cooperen: Déu co-opera amb els qui cooperen amb ell.' },
          { anchor: 'Ambrosiàster · Comm. in Rom. 8:28', body: 'subratlla el πρόθεσις com a propòsit benèvol anterior; no com a decret absolut.' }
        ]
      }
    ]
  };

  // ─── A · Linguist Reviewed (overlay on Reader's Castellano) ───
  const reviewedOverlay = {
    key: 'A',
    letter: 'A',
    productName: 'Linguist Reviewed',
    productNameLocal: 'Revisada por lingüista',
    reviewer: {
      name: 'Dr. Marta Vilà',
      affiliation: 'Facultat de Teologia de Catalunya',
      kind: 'Individual · credencial acadèmica',
      date: '14 de marzo de 2026',
      scope: 'Traducción completa'
    },
    // Alt reviewer for demonstration (agency-affiliated)
    altReviewer: {
      name: 'J. García',
      affiliation: 'Biblica España',
      kind: 'Agency-affiliated',
      date: '22 de marzo de 2026',
      scope: 'Revisión ligera — v. 28'
    },
    observacionesH: 'Observaciones del revisor',
    observaciones: [
      'v. 28: "cooperan" es una traducción defendible; se consideraron también "obran juntamente" (tradicional) y "colaboran" (demasiado colegial). La voz activa está correctamente preservada.',
      'v. 29: "destinó" para προώρισεν — preferido sobre "predestinó" para este registro. El peso teológico completo se lleva con más naturalidad en la Analítica.',
      'Valoración general: aprobada como traducción de lectura. Para instrucción doctrinal, emparéjese con la Analítica catalana.'
    ]
  };

  return { readersES, analyticalCA, annotatedCA, reviewedOverlay };
})();
