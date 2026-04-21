// Reader drawer: opens when user clicks a doc. Hi-fi mock of Romans 8:28-30.
function ReaderDrawer({ open, onClose, openStudyId }) {
  const [mode, setMode] = React.useState('read'); // read | translations | tools | apparatus | studies
  const [view, setView] = React.useState('toggle'); // toggle | parallel | interlinear | layered
  const [lang, setLang] = React.useState('GRC');
  const [selectedVerse, setSelectedVerse] = React.useState(28);
  const [pop, setPop] = React.useState(null);
  const [activeStudyId, setActiveStudyId] = React.useState(null);

  // When a study is explicitly requested (e.g. from a doc card), jump straight into it.
  React.useEffect(() => {
    if (openStudyId && open) {
      setMode('studies');
      setActiveStudyId(openStudyId);
    } else if (!open) {
      setActiveStudyId(null);
    } else if (open && !openStudyId) {
      setActiveStudyId(null);
    }
  }, [openStudyId, open]);

  const studies = (window.ANALYTICAL_STUDIES && window.ANALYTICAL_STUDIES.STUDIES) || [];
  const activeStudy = studies.find(s => s.id === activeStudyId);

  React.useEffect(()=>{
    const h = (e)=> { if (e.key==='Escape') onClose(); };
    window.addEventListener('keydown', h);
    return ()=> window.removeEventListener('keydown', h);
  }, [onClose]);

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

  return React.createElement(React.Fragment, null,
    React.createElement('div', { className:'wmm-drawer-backdrop '+(open?'open':''), onClick: onClose }),
    React.createElement('aside', { className:'wmm-drawer '+(open?'open':'')+(activeStudy?' study-open':'') },
      // When a study is active, replace the entire drawer contents with the study shell.
      activeStudy
        ? React.createElement(window.StudyView, {
            study: activeStudy,
            onBack: () => setActiveStudyId(null)
          })
        : React.createElement(React.Fragment, null,
      React.createElement('div', { className:'wmm-drawer-head' },
        React.createElement('div', null,
          React.createElement('div', { className:'wmm-drawer-eyebrow' }, 'Pre-Nicene Fathers · Irenaeus of Lyon · Against Heresies · opened via Rom 8:28–30'),
          React.createElement('div', { className:'wmm-drawer-title' }, 'Adversus Haereses ', React.createElement('em', null, '· V.36.2 — citing Paul'))
        ),
        React.createElement('div', { className:'wmm-drawer-actions' },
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
          React.createElement('div', { className:'reader-ref' }, 'ΠΡΟΣ ΡΩΜΑΙΟΥΣ · VIII · 28–30  ·  TAGNT'),
          React.createElement('div', { className:'reader-view-sw' },
            ['toggle','parallel','interlinear','layered'].map(v =>
              React.createElement('button', { key:v, className:view===v?'on':'', onClick:()=>setView(v) },
                ({toggle:'Toggle', parallel:'Parallel', interlinear:'Interlinear', layered:'Layered'})[v]
              )
            )
          ),
          view==='toggle' && React.createElement('div', null,
            React.createElement('div', { style:{display:'flex', gap:8, marginBottom:14} },
              ['GRC','LAT','EN','ES'].map(l => React.createElement('button', { key:l, className:'wmm-chip '+(lang===l?'on':''), onClick:()=>setLang(l) }, l))
            ),
            React.createElement('div', { className:'reader-passage' },
              lang==='GRC' ? verses.GRC.map(v =>
                React.createElement('div', { key:v.n, className:'verse '+(selectedVerse===v.n?'selected':''), onClick:(e)=>{e.stopPropagation(); setSelectedVerse(v.n);} },
                  React.createElement('span', { className:'v-num' }, v.n),
                  v.words.map((w,i) => React.createElement(React.Fragment, { key:i },
                    React.createElement('span', { className:'w '+(w.hot?'hot':''), onClick:(e)=>{e.stopPropagation(); showPop(w,e);} }, w.t),
                    ' '
                  ))
                )
              ) : verses.EN.map(v =>
                React.createElement('div', { key:v.n, className:'verse '+(selectedVerse===v.n?'selected':''), onClick:(e)=>{e.stopPropagation(); setSelectedVerse(v.n);} },
                  React.createElement('span', { className:'v-num' }, v.n),
                  v.text,
                  v.em && React.createElement('em', { style:{color:'var(--tan-cyan-600)', fontStyle:'italic', fontWeight:500} }, v.em),
                  v.tail,
                  v.em2 && React.createElement('em', { style:{color:'var(--tan-cyan-600)', fontStyle:'italic', fontWeight:500} }, v.em2),
                  v.tail2
                )
              )
            )
          ),
          view==='parallel' && React.createElement('div', { className:'reader-parallel' },
            React.createElement('div', null,
              React.createElement('h5', null, 'GREEK · TAGNT'),
              React.createElement('div', { className:'reader-passage' },
                verses.GRC.map(v=> React.createElement('div', { key:v.n, className:'verse' },
                  React.createElement('span', { className:'v-num' }, v.n),
                  v.words.map(w=>w.t).join(' ')
                ))
              )
            ),
            React.createElement('div', null,
              React.createElement('h5', null, 'ENGLISH · ANALYTICAL'),
              React.createElement('div', { className:'reader-passage' },
                verses.EN.map(v=> React.createElement('div', { key:v.n, className:'verse' },
                  React.createElement('span', { className:'v-num' }, v.n),
                  v.text, v.em?React.createElement('em',{style:{color:'var(--tan-cyan-600)', fontWeight:500}},v.em):null, v.tail,
                  v.em2?React.createElement('em',{style:{color:'var(--tan-cyan-600)', fontWeight:500}},v.em2):null, v.tail2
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
              verses.EN.map(v=> React.createElement('div', { key:v.n, className:'verse' },
                React.createElement('span', { className:'v-num' }, v.n),
                v.text, v.em?React.createElement('em',{style:{color:'var(--tan-cyan-600)', fontWeight:500, cursor:'pointer'}},v.em):null, v.tail
              ))
            ),
            React.createElement('div', { className:'apparatus-box' },
              React.createElement('div', { className:'apparatus-layer' },
                React.createElement('h6', null, 'Where the Greek is stronger'),
                React.createElement('p', null, 'συνεργεῖ is active, 3sg — "works together." Read naturally: God (implicit subject, or "all things" grammatically) actively co-operates, not passively coheres. Modern renderings flatten the agency.'))
            )
          )
        ),
        mode==='translations' && React.createElement('div', null,
          React.createElement('h5', { style:{font:'600 10.5px Figtree',letterSpacing:'.14em',textTransform:'uppercase',color:'rgba(6,31,39,.5)',margin:'0 0 14px'} }, 'Witnesses open for Romans 8:28–30'),
          ['TAGNT (GRC)','THGNT (GRC)','SBLGNT (GRC)','Vulgate (LAT)','Peshitta (SYR)','ESV (EN)','RV1960 (ES)','BCI (CA)'].map(w =>
            React.createElement('div', { key:w, className:'citation', style:{cursor:'pointer'} },
              React.createElement('div', { className:'by' }, w),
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
          ),
          React.createElement('div', { className:'tools-section' },
            React.createElement('h5', null, window.I.layers(14), 'Variants · v. 28 (συνεργεῖ)'),
            React.createElement('div', null,
              [
                {w:'𝔓⁴⁶', t:'συνεργεῖ ὁ θεός — adds ὁ θεός as explicit subject', n:'c. 200 CE · important witness'},
                {w:'ℵ A B', t:'συνεργεῖ — verb alone, "works together"', n:'majority reading'},
                {w:'Vg.', t:'cooperatur Deus — "God cooperates"', n:'follows 𝔓⁴⁶ reading'},
                {w:'Pesh.', t:'ܡܥܕܪ ܐܠܗܐ — "God helps"', n:'Syriac paraphrase'}
              ].map((v,i)=>React.createElement('div', { key:i, className:'variant-row' },
                React.createElement('div', { className:'witness' }, v.w),
                React.createElement('div', { className:'text' }, v.t),
                React.createElement('div', { className:'note' }, v.n)
              ))
            )
          ),
          React.createElement('div', { className:'tools-section' },
            React.createElement('h5', null, window.I.hash(14), 'Lexical hot words'),
            React.createElement('div', { style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10} },
              [
                {gk:'συνεργέω', en:'work together, co-operate', freq:'NT·5'},
                {gk:'πρόθεσις', en:'set-intention, purpose', freq:'NT·12'},
                {gk:'προγινώσκω', en:'foreknow', freq:'NT·5'},
                {gk:'προορίζω', en:'mark out beforehand', freq:'NT·6'}
              ].map((w,i)=>React.createElement('div', { key:i, className:'citation' },
                React.createElement('div', { className:'by' }, React.createElement('span', { style:{fontFamily:"'Roboto Slab',Georgia,serif",fontWeight:500, fontSize:15} }, w.gk), React.createElement('span', { className:'date' }, w.freq)),
                React.createElement('div', { className:'quote', style:{fontStyle:'italic',borderLeftColor:'rgba(142,104,255,.4)'} }, w.en)
              ))
            )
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
                i===4 && 'English "work together for good" loses the active, intentional cooperation encoded in συνεργεῖ. Spanish RV "ayudan a bien" weakens further. A retranslation preserving agency: "God co-works all things unto good for those who love him…"',
                i===5 && '“And we know that God actively co-works all things into good for those who love him, those called according to his set-intention…”'
              )
            )
          )
        ),
        mode==='studies' && React.createElement('div', { className:'studies-picker' },
          React.createElement('h5', { className:'sp-kicker' }, 'Completed analytical studies'),
          React.createElement('p', { className:'sp-intro' },
            'Mode B studies — complete, word-by-word analytical apparatus with pre-Nicene patristic reception. Select one to enter the study view.'
          ),
          React.createElement('div', { className:'sp-grid' },
            studies.map(s =>
              React.createElement('article', {
                key: s.id,
                className: 'sp-card tradition-' + s.traditionClass,
                onClick: () => setActiveStudyId(s.id)
              },
                React.createElement('div', { className:'spc-top' },
                  React.createElement('span', { className:'spc-badge' }, 'Mode ' + s.mode),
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
      React.createElement('div', { className:'wp-note' },
        'Occurs in NT · patristic reception · LXX concordance available. Click to open the full lexical profile in the drawer.'),
      React.createElement('div', { className:'wp-foot' },
        React.createElement('button', { className:'btn btn-outline btn-sm' }, 'Full entry'),
        React.createElement('button', { className:'btn btn-ghost btn-sm' }, 'Concordance')
      )
    )
  );
}
Object.assign(window, { ReaderDrawer });
