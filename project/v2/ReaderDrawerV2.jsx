// ReaderDrawerV2 — four-product drawer
//
// Read tab now carries a PRODUCT switcher above the view chips:
//   • Reader's (C) · Castellano  — readable prose; Toggle/Parallel/Interlinear/Layered apply
//   • Analytical (B) · Català     — philological read with hot lemmata and bracketed glosses
//   • Annotated (D) · Català      — Analytical + four toggleable apparatus layers
//   • ✓ Linguist Reviewed (A)     — overlay state that attaches to any product
//
// Every artifact ends with a three-tier action row: primary + secondary + utility icons.

function ReaderDrawerV2({ open, onClose, openStudyId, pericopeMeta }) {
  const [mode, setMode] = React.useState('read');
  const [view, setView] = React.useState('toggle');
  const [lang, setLang] = React.useState('GRC');
  const [selectedVerse, setSelectedVerse] = React.useState(28);
  const [pop, setPop] = React.useState(null);
  const [activeStudyId, setActiveStudyId] = React.useState(null);
  const [commissionTarget, setCommissionTarget] = React.useState(null); // { kind: 'ai'|'review', pericope, mode, lang }

  // NEW: product switcher state for the Read tab
  const [product, setProduct] = React.useState('C');          // 'B' | 'C' | 'D'
  const [reviewed, setReviewed] = React.useState(false);       // A overlay toggle
  const [activeLayers, setActiveLayers] = React.useState({
    lex: true, syn: true, rhet: true, rec: true
  });

  React.useEffect(() => {
    if (openStudyId && open) {
      setMode('studies'); setActiveStudyId(openStudyId);
    } else if (!open) {
      setActiveStudyId(null);
    } else if (open && !openStudyId) {
      setActiveStudyId(null); setMode('read');
    }
  }, [openStudyId, open]);

  // Honor initialProduct / initialReviewed when drawer opens
  React.useEffect(() => {
    if (!open || !pericopeMeta) return;
    if (pericopeMeta.initialProduct) setProduct(pericopeMeta.initialProduct);
    if (pericopeMeta.initialReviewed != null) setReviewed(!!pericopeMeta.initialReviewed);
  }, [open, pericopeMeta && pericopeMeta.initialProduct, pericopeMeta && pericopeMeta.initialReviewed]);

  const studies = (window.ANALYTICAL_STUDIES && window.ANALYTICAL_STUDIES.STUDIES) || [];
  const activeStudy = studies.find(s => s.id === activeStudyId);

  React.useEffect(()=>{
    const h = (e)=> { if (e.key==='Escape') onClose(); };
    window.addEventListener('keydown', h);
    return ()=> window.removeEventListener('keydown', h);
  }, [onClose]);

  const meta = pericopeMeta || { label: 'Romans 8:28–30', hasLumo: false };
  const R = window.ROM8_PRODUCTS || {};

  // Greek verses (for Toggle/Parallel/Interlinear under Reader's)
  const verses = {
    GRC: [
      { n:28, words:[
        {t:'οἴδαμεν', lemma:'οἶδα', m:['V','PAI','1P'], g:'we know'},
        {t:'δὲ'},{t:'ὅτι'},{t:'τοῖς'},
        {t:'ἀγαπῶσιν', lemma:'ἀγαπάω', m:['V','PAP','DPM'], g:'to those loving'},
        {t:'τὸν'},{t:'θεὸν', lemma:'θεός', m:['N','ASM'], g:'God'},
        {t:'πάντα', lemma:'πᾶς', m:['A','NPN'], g:'all things'},
        {t:'συνεργεῖ', lemma:'συνεργέω', m:['V','PAI','3S'], g:'works together', hot:true},
        {t:'εἰς'},{t:'ἀγαθόν,', lemma:'ἀγαθός', m:['A','ASN'], g:'good'},
        {t:'τοῖς'},{t:'κατὰ'},{t:'πρόθεσιν', lemma:'πρόθεσις', m:['N','ASF'], g:'purpose, set-intention', hot:true},
        {t:'κλητοῖς', lemma:'κλητός', m:['A','DPM'], g:'called (ones)'},
        {t:'οὖσιν.'}
      ]},
      { n:29, words:[
        {t:'ὅτι'},{t:'οὓς'},
        {t:'προέγνω,', lemma:'προγινώσκω', m:['V','AAI','3S'], g:'foreknew', hot:true},
        {t:'καὶ'},
        {t:'προώρισεν', lemma:'προορίζω', m:['V','AAI','3S'], g:'predestined', hot:true},
        {t:'συμμόρφους', lemma:'σύμμορφος', m:['A','APM'], g:'conformed (to)'},
        {t:'τῆς'},{t:'εἰκόνος', lemma:'εἰκών', m:['N','GSF'], g:'image'},
        {t:'τοῦ'},{t:'υἱοῦ'},{t:'αὐτοῦ,'},
        {t:'εἰς'},{t:'τὸ'},{t:'εἶναι'},{t:'αὐτὸν'},
        {t:'πρωτότοκον', lemma:'πρωτότοκος', m:['A','ASM'], g:'firstborn'},
        {t:'ἐν'},{t:'πολλοῖς'},{t:'ἀδελφοῖς·'}
      ]},
      { n:30, words:[
        {t:'οὓς'},{t:'δὲ'},{t:'προώρισεν,'},{t:'τούτους'},{t:'καὶ'},
        {t:'ἐκάλεσεν·'},{t:'καὶ'},{t:'οὓς'},{t:'ἐκάλεσεν,'},{t:'τούτους'},{t:'καὶ'},
        {t:'ἐδικαίωσεν·'},{t:'οὓς'},{t:'δὲ'},{t:'ἐδικαίωσεν,'},{t:'τούτους'},{t:'καὶ'},
        {t:'ἐδόξασεν.'}
      ]}
    ],
    EN: [
      { n:28, text:'And we know that ', em:'for those who love God all things work together unto good', tail:', for those who are called according to his purpose.' },
      { n:29, text:'Because those he ', em:'foreknew', tail:', he also ', em2:'foreordained', tail2:' to be conformed to the image of his Son, so that he might be the firstborn among many brothers.' },
      { n:30, text:'And those he foreordained, these he also called; and those he called, these he also justified; and those he justified, these he also glorified.' }
    ]
  };

  const showPop = (w, ev) => {
    if (!w.lemma) return;
    const r = ev.currentTarget.getBoundingClientRect();
    setPop({ w, x: Math.min(r.left, window.innerWidth-360), y: r.bottom + 8 });
  };

  const witnesses = [
    { name:'TAGNT',   lang:'GRC', seals:[] },
    { name:'THGNT',   lang:'GRC', seals:['ubs'] },
    { name:'SBLGNT',  lang:'GRC', seals:[] },
    { name:'Vulgate', lang:'LAT', seals:[] },
    { name:'Peshitta',lang:'SYR', seals:[] },
    { name:'ESV',     lang:'EN',  seals:['bib'] },
    { name:'RV1960',  lang:'ES',  seals:['abs'] },
    { name:'BCI',     lang:'CA',  seals:['bec'] },
  ];

  // ── availability gated by coverage state ──
  //   'sealed' → C, B, D + Reviewed
  //   'b'      → C, B
  //   'c'      → C only
  const state = (meta && meta.state) || 'sealed';
  const avail = {
    C: true,
    B: state === 'sealed' || state === 'b',
    D: state === 'sealed',
    reviewed: state === 'sealed',
  };

  // If the selected product is no longer available (user came in with an
  // initialProduct that doesn't exist for this pericope), clamp to C.
  React.useEffect(() => {
    if (!open) return;
    if (product === 'B' && !avail.B) setProduct('C');
    if (product === 'D' && !avail.D) setProduct('C');
    if (reviewed && !avail.reviewed) setReviewed(false);
  }, [open, state]);

  // ── product switcher (rendered at the top of the Read tab)
  const productRail = React.createElement('div', { className:'prod-rail' },
    React.createElement('div', { className:'prod-rail-label' }, 'Product'),
    React.createElement('div', { className:'prod-chips' },
      [
        { k:'C', letter:'C', name:"Reader's",   sub:'Castellano', commissionCopy:null },
        { k:'B', letter:'B', name:'Analytical', sub:'Català', commissionCopy:'Commission analytical apparatus' },
        { k:'D', letter:'D', name:'Annotated',  sub:'Català', commissionCopy:'Build Annotated from this Analytical' },
      ].map(p => {
        const isAvail = avail[p.k];
        return React.createElement('button', {
          key: p.k,
          className: 'prod-chip ' + (product===p.k ? 'on' : '') + (isAvail ? '' : ' is-unavailable'),
          disabled: !isAvail,
          title: isAvail ? p.name + ' · ' + p.sub : (p.commissionCopy || 'Not available yet'),
          onClick: () => isAvail ? setProduct(p.k) : setCommissionTarget({ kind:'ai', pericope: pericopeMeta && pericopeMeta.label, mode: p.k, lang: 'ca' })
        },
          React.createElement('span', { className:'prod-chip-letter' }, p.letter),
          React.createElement('span', { className:'prod-chip-body' },
            React.createElement('span', { className:'prod-chip-name' }, p.name),
            React.createElement('span', { className:'prod-chip-sub' },
              isAvail ? p.sub : 'Not available · commission'
            )
          )
        );
      })
    ),
    React.createElement('button', {
      className: 'review-toggle ' + (reviewed ? 'on' : '') + (avail.reviewed ? '' : ' is-unavailable'),
      disabled: !avail.reviewed,
      onClick: () => avail.reviewed ? setReviewed(r => !r) : setCommissionTarget({ kind:'review', pericope: pericopeMeta && pericopeMeta.label }),
      title: avail.reviewed ? 'Toggle the Linguist Reviewed overlay' : 'No linguist available — click to request review (raises priority)'
    },
      React.createElement('span', { className:'rt-box' }, reviewed ? '✓' : ''),
      React.createElement('span', { className:'rt-label' },
        React.createElement('span', { className:'rt-letter' }, 'A'),
        ' Linguist Reviewed'
      )
    )
  );

  // ── review header strip (shown above passage when `reviewed` is on)
  const reviewStrip = reviewed && R.reviewedOverlay
    ? React.createElement('div', { className:'review-strip' },
        React.createElement('div', { className:'rs-top' },
          React.createElement('span', { className:'rs-check' }, '✓'),
          React.createElement('span', { className:'rs-label' }, 'Revisada por lingüista'),
          React.createElement('span', { className:'rs-dot' }, '·'),
          React.createElement('span', { className:'rs-name' }, R.reviewedOverlay.reviewer.name),
          React.createElement('span', { className:'rs-dot' }, '·'),
          React.createElement('em', { className:'rs-aff' }, R.reviewedOverlay.reviewer.affiliation),
          React.createElement('span', { className:'rs-dot' }, '·'),
          React.createElement('span', { className:'rs-date' }, R.reviewedOverlay.reviewer.date)
        ),
        React.createElement('div', { className:'rs-scope' },
          'Scope: ' + R.reviewedOverlay.reviewer.scope + '. Observaciones del revisor abajo.'
        )
      )
    : null;

  // ── observaciones block (below passage when reviewed)
  const observacionesBlock = reviewed && R.reviewedOverlay
    ? React.createElement('div', { className:'obs-block' },
        React.createElement('h6', null, R.reviewedOverlay.observacionesH),
        R.reviewedOverlay.observaciones.map((o, i) =>
          React.createElement('p', { key: i }, o)
        )
      )
    : null;

  // ── action-row builder
  const ActionRow = (props) => React.createElement('div', { className:'action-row' },
    React.createElement('button', { className:'ar-primary', onClick: props.primaryOnClick }, props.primary, ' ', window.I.arrowRight(13)),
    React.createElement('div', { className:'ar-secondary' },
      (props.secondary || []).map((s, i) => React.createElement('button', { key: i, className:'ar-sec-btn', onClick: s.onClick }, s.label))
    ),
    React.createElement('div', { className:'ar-utils' },
      React.createElement('button', { className:'ar-util', title:'Download as PDF' }, window.I.download ? window.I.download(14) : '↓'),
      React.createElement('button', { className:'ar-util', title:'Share' }, window.I.share ? window.I.share(14) : '↗'),
      React.createElement('button', { className:'ar-util', title:'Bookmark' }, window.I.bookmark(14))
    )
  );

  // ─────────────────────────────────────────────────────────
  // PRODUCT · C · Reader's · Castellano
  // ─────────────────────────────────────────────────────────
  const renderReadersC = () => {
    const d = R.readersES;
    if (!d) return null;
    return React.createElement(React.Fragment, null,
      reviewStrip,
      React.createElement('div', { className:'prod-header' },
        React.createElement('div', { className:'prod-header-left' },
          React.createElement('span', { className:'prod-header-letter' }, 'C'),
          React.createElement('div', null,
            React.createElement('div', { className:'prod-header-name' }, "Reader's"),
            React.createElement('div', { className:'prod-header-lang' }, d.lang)
          )
        ),
        React.createElement('div', { className:'prod-header-meta' }, d.baseLabel)
      ),
      React.createElement('div', { className:'reader-view-sw compact' },
        ['toggle','parallel','interlinear','layered'].map(v =>
          React.createElement('button', { key:v, className:view===v?'on':'', onClick:()=>setView(v) },
            ({toggle:'Toggle', parallel:'Parallel', interlinear:'Interlinear', layered:'Layered'})[v]
          )
        )
      ),
      view==='toggle' && React.createElement('div', { className:'reader-passage readers-passage' },
        d.passage.map(v => React.createElement('div', { key:v.n, className:'verse' },
          React.createElement('span', { className:'v-num' }, v.n),
          v.text
        ))
      ),
      view==='parallel' && React.createElement('div', { className:'reader-parallel' },
        React.createElement('div', null,
          React.createElement('h5', null, "READER'S · CASTELLANO"),
          React.createElement('div', { className:'reader-passage' },
            d.passage.map(v => React.createElement('div', { key:v.n, className:'verse' },
              React.createElement('span', { className:'v-num' }, v.n), v.text
            ))
          )
        ),
        React.createElement('div', null,
          React.createElement('h5', null, 'GREEK · TAGNT'),
          React.createElement('div', { className:'reader-passage' },
            verses.GRC.map(v => React.createElement('div', { key:v.n, className:'verse' },
              React.createElement('span', { className:'v-num' }, v.n),
              v.words.map(w=>w.t).join(' ')
            ))
          )
        )
      ),
      view==='interlinear' && React.createElement('div', null,
        verses.GRC.map(v => React.createElement('div', { key:v.n, style:{marginBottom:8} },
          React.createElement('div', { className:'reader-ref', style:{marginBottom:4} }, 'verse ' + v.n),
          React.createElement('div', { className:'reader-interlinear' },
            v.words.filter(w=>w.lemma).map((w,i) => React.createElement('div', { key:i, className:'ili' },
              React.createElement('div', { className:'gk' }, w.t),
              React.createElement('div', { className:'morph' }, (w.m||[]).join(' · ')),
              React.createElement('div', { className:'gloss' }, w.g)
            ))
          )
        ))
      ),
      view==='layered' && React.createElement('div', null,
        React.createElement('div', { className:'reader-passage', style:{marginBottom:18} },
          d.passage.map(v => React.createElement('div', { key:v.n, className:'verse' },
            React.createElement('span', { className:'v-num' }, v.n), v.text
          ))
        ),
        React.createElement('div', { className:'apparatus-box' },
          React.createElement('div', { className:'apparatus-layer' },
            React.createElement('h6', null, 'Donde el griego es más fuerte'),
            React.createElement('p', null, 'συνεργεῖ es activo, 3sg — "cooperan." La voz activa sostiene una agencia más directa. Para la versión con soporte gramatical completo, consulte la Analítica catalana.')
          )
        )
      ),
      observacionesBlock,
      React.createElement('details', { className:'prod-notes', open:false },
        React.createElement('summary', null, d.notesHeader),
        d.notes.map((n,i) => React.createElement('p', { key:i }, n))
      ),
      React.createElement(ActionRow, {
        primary: 'Open Analytical (Català)',
        secondary: [
          { label: 'Commission in another language', onClick: () => setCommissionTarget({ kind:'ai', pericope: pericopeMeta && pericopeMeta.label, mode: 'C', lang: 'en' }) },
          { label: reviewed ? 'Request a second opinion' : 'Request Linguist Review',
            onClick: () => setCommissionTarget({ kind:'review', pericope: pericopeMeta && pericopeMeta.label }) },
        ]
      })
    );
  };

  // ─────────────────────────────────────────────────────────
  // PRODUCT · B · Analytical · Català
  // ─────────────────────────────────────────────────────────
  const renderAnalyticalB = () => {
    const d = R.analyticalCA;
    if (!d) return null;
    return React.createElement(React.Fragment, null,
      reviewStrip,
      React.createElement('div', { className:'prod-header' },
        React.createElement('div', { className:'prod-header-left' },
          React.createElement('span', { className:'prod-header-letter' }, 'B'),
          React.createElement('div', null,
            React.createElement('div', { className:'prod-header-name' }, 'Analytical'),
            React.createElement('div', { className:'prod-header-lang' }, d.lang)
          )
        ),
        React.createElement('div', { className:'prod-header-meta' }, d.baseLabel)
      ),
      React.createElement('div', { className:'reader-passage analytical-passage' },
        d.verses.map(v => React.createElement('div', { key:v.n, className:'verse' },
          React.createElement('span', { className:'v-num' }, v.n),
          v.tokens.map((tok, i) => {
            if (tok.t) return React.createElement('span', { key:i }, tok.t);
            if (tok.gloss) return React.createElement('span', { key:i, className:'gloss-bracket' }, tok.gloss);
            if (tok.hot) return React.createElement('span', {
              key: i,
              className: 'w hot',
              onClick: (e) => {
                e.stopPropagation();
                showPop({ t: tok.lemma, lemma: tok.lemma, m: (tok.morph||'').split(/\s+/), g: tok.note }, e);
              }
            }, tok.hot);
            return null;
          })
        ))
      ),
      React.createElement('div', { className:'obs-block' },
        React.createElement('h6', null, d.observacionsH),
        d.observacions.map((o,i) => React.createElement('p', { key:i }, React.createElement('em', null, o)))
      ),
      observacionesBlock,
      React.createElement(ActionRow, {
        primary: 'Activate Annotated',
        secondary: [
          { label: "Commission Reader's in another language", onClick: () => setCommissionTarget({ kind:'ai', pericope: pericopeMeta && pericopeMeta.label, mode: 'C', lang: 'en' }) },
          { label: reviewed ? 'Request a second opinion' : 'Request Linguist Review',
            onClick: () => setCommissionTarget({ kind:'review', pericope: pericopeMeta && pericopeMeta.label }) },
          { label: 'Compare against Augustine / Calvin' },
        ]
      })
    );
  };

  // ─────────────────────────────────────────────────────────
  // PRODUCT · D · Annotated · Català
  // ─────────────────────────────────────────────────────────
  const renderAnnotatedD = () => {
    const d = R.annotatedCA;
    if (!d) return null;
    const a = d.analytical;
    const toggle = (k) => setActiveLayers(L => ({ ...L, [k]: !L[k] }));
    return React.createElement(React.Fragment, null,
      reviewStrip,
      React.createElement('div', { className:'prod-header' },
        React.createElement('div', { className:'prod-header-left' },
          React.createElement('span', { className:'prod-header-letter' }, 'D'),
          React.createElement('div', null,
            React.createElement('div', { className:'prod-header-name' }, 'Annotated'),
            React.createElement('div', { className:'prod-header-lang' }, d.lang)
          )
        ),
        React.createElement('div', { className:'prod-header-meta' }, d.baseLabel)
      ),
      // Analytical passage (same rendering)
      React.createElement('div', { className:'reader-passage analytical-passage' },
        a.verses.map(v => React.createElement('div', { key:v.n, className:'verse' },
          React.createElement('span', { className:'v-num' }, v.n),
          v.tokens.map((tok, i) => {
            if (tok.t) return React.createElement('span', { key:i }, tok.t);
            if (tok.gloss) return React.createElement('span', { key:i, className:'gloss-bracket' }, tok.gloss);
            if (tok.hot) return React.createElement('span', {
              key: i, className: 'w hot',
              onClick: (e) => { e.stopPropagation();
                showPop({ t: tok.lemma, lemma: tok.lemma, m: (tok.morph||'').split(/\s+/), g: tok.note }, e);
              }
            }, tok.hot);
            return null;
          })
        ))
      ),
      // Layer toggle strip
      React.createElement('div', { className:'layer-strip' },
        d.layers.map(L => React.createElement('button', {
          key: L.key,
          className: 'layer-chip ' + (activeLayers[L.key] ? 'on' : ''),
          onClick: () => toggle(L.key)
        },
          React.createElement('span', { className:'lc-tick' }, activeLayers[L.key] ? '●' : '○'),
          React.createElement('span', { className:'lc-title' }, L.title),
          React.createElement('span', { className:'lc-count' }, L.count)
        ))
      ),
      // Active layer content
      React.createElement('div', { className:'layers-body' },
        d.layers.filter(L => activeLayers[L.key]).map(L =>
          React.createElement('div', { key: L.key, className:'layer-block layer-' + L.key },
            React.createElement('div', { className:'layer-block-head' },
              React.createElement('span', { className:'lb-dot' }),
              React.createElement('span', { className:'lb-title' }, L.title),
              React.createElement('span', { className:'lb-sub' }, L.count + ' notes')
            ),
            L.notes.map((n, i) => React.createElement('div', { key: i, className:'layer-note' },
              React.createElement('div', { className:'ln-anchor' }, n.anchor),
              React.createElement('div', { className:'ln-body' }, n.body)
            ))
          )
        )
      ),
      observacionesBlock,
      React.createElement(ActionRow, {
        primary: 'Request Linguist Review of this apparatus',
        primaryOnClick: () => setCommissionTarget({ kind:'review', pericope: pericopeMeta && pericopeMeta.label }),
        secondary: [
          { label: 'Open in Analytical studies view' },
          { label: 'Export pericope with full apparatus' },
        ]
      })
    );
  };

  const readView =
    product === 'B' ? renderAnalyticalB() :
    product === 'D' ? renderAnnotatedD() :
                      renderReadersC();

  return React.createElement(React.Fragment, null,
    React.createElement('div', { className:'wmm-drawer-backdrop '+(open?'open':''), onClick: onClose }),
    React.createElement('aside', { className:'wmm-drawer '+(open?'open':'')+(activeStudy?' study-open':'') },
      activeStudy
        ? React.createElement(window.StudyView, {
            study: activeStudy,
            onBack: () => setActiveStudyId(null)
          })
        : React.createElement(React.Fragment, null,
      React.createElement('div', { className:'wmm-drawer-head' },
        React.createElement('div', null,
          React.createElement('div', { className:'wmm-drawer-eyebrow' }, 'Paul · Epistle to the Romans · ' + meta.label),
          React.createElement('div', { className:'wmm-drawer-title' }, meta.label,
            React.createElement('em', null, '  · election · hardening · divine co-working'))
        ),
        React.createElement('div', { className:'wmm-drawer-actions' },
          React.createElement(window.CiteButton, { compact:true, refFor: () => ({
            kind:'study',
            title:'Paul · Romans · ' + (meta.label || ''),
            subtitle:'Pericope deep study',
            edition:'WMM Analytical Studies',
            editor:'World Mission Media',
            year:2026,
            url:'https://worldmission.media/study/' + (meta.label || '').toLowerCase().replace(/\W+/g,'-'),
            description:'Analytical commentary: election · hardening · divine co-working.'
          }) }),
          React.createElement(window.ShareButton, { compact:true, refFor: () => ({
            kind:'study',
            title:'Romans ' + (meta.label || ''),
            subtitle:'Deep study on WorldMission.Media',
            edition:'WMM Analytical Studies',
            editor:'World Mission Media',
            year:2026,
            url:'https://worldmission.media/study/' + (meta.label || '').toLowerCase().replace(/\W+/g,'-')
          }) }),
          React.createElement('button', { className:'wmm-icon-btn' }, window.I.bookmark(16)),
          React.createElement('button', { className:'wmm-icon-btn' }, window.I.sparkle(16)),
          React.createElement('button', { className:'wmm-icon-btn', onClick:onClose }, window.I.x(16))
        )
      ),
      React.createElement('div', { className:'wmm-drawer-modes' },
        ['read','translations','tools','apparatus','studies'].map(k =>
          React.createElement('div', { key:k, className:'wmm-drawer-mode '+(mode===k?'on':''), onClick:()=>setMode(k) },
            ({read:'Read', translations:'Translations', tools:'Study tools', apparatus:'Apparatus', studies:'Analytical studies'})[k],
            k==='studies' && React.createElement('span', { className:'mode-count' }, studies.length)
          )
        )
      ),
      React.createElement('div', { className:'wmm-drawer-body', onClick:()=>setPop(null) },
        mode==='read' && React.createElement(React.Fragment, null,
          React.createElement(window.ReferenceMediaStrip, {
            hasLumo: meta.hasLumo,
            pericopeLabel: meta.label,
            lang: meta.displayLang || 'English'
          }),
          productRail,
          readView
        ),
        mode==='translations' && React.createElement('div', null,
          React.createElement('h5', { style:{font:'600 10.5px Figtree',letterSpacing:'.14em',textTransform:'uppercase',color:'rgba(6,31,39,.5)',margin:'0 0 14px'} }, 'Witnesses open for ' + meta.label),
          witnesses.map(w =>
            React.createElement('div', { key: w.name, className:'citation', style:{cursor:'pointer'} },
              React.createElement('div', { className:'by' },
                w.name + ' (' + w.lang + ')',
                w.seals.length > 0 && React.createElement('span', { className: 'reader-witness-seals' },
                  w.seals.map(s => React.createElement(window.SealBadge, { key: s, code: s, sm: true }))
                )
              ),
              React.createElement('div', { className:'quote' }, 'opens parallel pane →')
            )
          )
        ),
        mode==='tools' && React.createElement('div', null,
          React.createElement('div', { className:'tools-section' },
            React.createElement('h5', null, window.I.cite(14), 'Patristic citations of v. 28', React.createElement('span', { className:'count' }, '7')),
            [
              { by:'Irenaeus', date:'c. 180', ref:'Adv. Haer. IV.37.4', q:'He calls those who love him according to his foreknowledge…' },
              { by:'Origen', date:'c. 246', ref:'Comm. Rom. VII.7', q:'Non enim omnibus cooperatur, sed iis tantum qui diligunt Deum…' },
              { by:'Clement', date:'c. 198', ref:'Strom. IV.14', q:'γινώσκει γὰρ ὁ θεὸς τοὺς ἰδίους πρὸ καταβολῆς κόσμου…' },
              { by:'Tertullian', date:'c. 207', ref:'Adv. Marc. V.14', q:'omnia in bonum cooperari diligentibus Deum…' },
            ].map((c,i)=>React.createElement('div', { key:i, className:'citation' },
              React.createElement('div', { className:'by' }, c.by, React.createElement('span', { className:'date' }, c.date)),
              React.createElement('div', { className:'ref' }, c.ref),
              React.createElement('div', { className:'quote' }, c.q)
            ))
          )
        ),
        mode==='apparatus' && React.createElement('div', { className:'apparatus-box' },
          ['Pericope identification','Base text & witness','Word-by-word analysis','Four-layer apparatus','Where the Greek is stronger','Retranslation'].map((h,i)=>
            React.createElement('div', { key:i, className:'apparatus-layer' },
              React.createElement('h6', null, h),
              React.createElement('p', null,
                i===0 && 'Romans 8:28–30 · Paul\u2019s chain of divine agency. Sits within 8:18–39 (suffering → glory). Pericope boundary confirmed by T4T, GNT, and patristic grouping.',
                i===1 && 'Base: TAGNT with morphological markup. Witnesses: ℵ A B C D, 𝔓⁴⁶, Vulgate, Peshitta. Variant at 28 (addition of ὁ θεός) is external but likely scribal clarification.',
                i===2 && 'συνεργέω (28) — present active indicative 3sg. Subject ambiguous: θεός (𝔓⁴⁶) or πάντα (ℵ A B). Middle-voice force of the cognate family. προέγνω (29) — aorist active, no cognitive gloss in patristic reception.',
                i===3 && 'Lexical · Syntactic · Rhetorical · Reception. Each layer resolved against the library. Reception: 7 pre-Nicene fathers cite v. 28 with explicit "God" reading.',
                i===4 && 'English "work together for good" loses the active, intentional cooperation encoded in συνεργεῖ. Spanish RV "ayudan a bien" weakens further.',
                i===5 && '“And we know that God actively co-works all things into good for those who love him, those called according to his set-intention…”'
              )
            )
          )
        ),
        mode==='studies' && React.createElement('div', { className:'studies-picker' },
          React.createElement('h5', { className:'sp-kicker' }, 'Completed analytical studies'),
          React.createElement('p', { className:'sp-intro' },
            'Completed analytical studies — full word-by-word apparatus with pre-Nicene patristic reception. Select one to enter the study view.'
          ),
          React.createElement('div', { className:'sp-grid' },
            studies.map(s =>
              React.createElement('article', {
                key: s.id,
                className: 'sp-card tradition-' + s.traditionClass,
                onClick: () => setActiveStudyId(s.id)
              },
                React.createElement('div', { className:'spc-top' },
                  React.createElement('span', { className:'spc-badge' }, 'Analytical · ' + s.mode),
                  React.createElement('span', { className:'spc-lang' }, s.langLabel),
                  React.createElement('span', { className:'spc-time' }, s.readingTime)
                ),
                React.createElement('h3', { className:'spc-ref' }, s.ref),
                React.createElement('p',  { className:'spc-sub' }, s.subtitle),
                React.createElement('blockquote', { className:'spc-sig' }, '“', s.signature, '”'),
                React.createElement('div', { className:'spc-foot' },
                  React.createElement('div', { className:'spc-by' },
                    React.createElement('span', { className:'spc-av' }, s.completedBy.split(' ').map(x=>x[0]).join('').slice(0,2)),
                    s.completedBy
                  ),
                  React.createElement('span', { className:'spc-open' }, 'Open study →')
                )
              )
            )
          )
        )
      )
    )
    ),
    pop && React.createElement('div', { className:'word-pop', style:{ left:pop.x, top:pop.y }, onClick:(e)=>e.stopPropagation() },
      React.createElement('div', { className:'wp-head' },
        React.createElement('div', { className:'wp-greek' }, pop.w.t),
        React.createElement('div', { className:'wp-lemma' }, 'lemma · ', pop.w.lemma)
      ),
      React.createElement('div', { className:'wp-morph-row' }, (pop.w.m||[]).map((m,i)=>React.createElement('span',{key:i},m))),
      React.createElement('div', { className:'wp-gloss' }, pop.w.g),
      React.createElement('div', { className:'wp-foot' },
        React.createElement('button', { className:'btn btn-outline btn-sm' }, 'Full entry'),
        React.createElement('button', { className:'btn btn-ghost btn-sm' }, 'Concordance')
      )
    ),
    commissionTarget && window.PericopeCommissionModal && React.createElement(window.PericopeCommissionModal, {
      target: commissionTarget,
      onClose: () => setCommissionTarget(null),
      onSubmit: () => setCommissionTarget(null)
    })
  );
}
Object.assign(window, { ReaderDrawerV2 });
