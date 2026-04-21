// CoverageMap — the v2 hero.
// Two layouts: 'rail' (book-rail scroll, default) and 'mosaic' (dense canvas).
// Pin color = max depth anywhere: empty / c (light accent) / b (deep accent).
// Seal, LUMO, Publius indicators layered on top. Clock icon for in-progress.

function CoverageMap({ onOpenPericope, onCommission, onOpenBiblica }) {
  const I = window.useI18n();
  const { BOOKS, PERICOPES } = window.PERICOPE_DATA;
  const [layout, setLayout] = React.useState('mosaic');
  const [showPretero, setShowPretero] = React.useState(true);
  const [pop, setPop] = React.useState(null);
  // Local target-language for coverage lens. Seeds from UI lang but is
  // independent afterwards — changing it must NOT change the UI language.
  const [coverLang, setCoverLang] = React.useState(I.getLang());
  const [langMenuOpen, setLangMenuOpen] = React.useState(false);

  const coverLangObj = I.LANGUAGES.find(l => l.code === coverLang) || I.LANGUAGES[0];

  // Close the lang menu on outside click
  const headRef = React.useRef(null);
  React.useEffect(() => {
    if (!langMenuOpen) return;
    const h = (e) => {
      if (headRef.current && !headRef.current.contains(e.target)) setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [langMenuOpen]);

  const books = BOOKS.filter(b => showPretero ? true : !b.pretero);

  // Group pericopes by book
  const byBook = React.useMemo(() => {
    const m = {};
    PERICOPES.forEach(p => { (m[p.book] = m[p.book] || []).push(p); });
    return m;
  }, []);

  // Project a pericope's raw state through the coverLang lens.
  // English is the reference: most work happens there first, so EN sees
  // the full state. Other gateway languages step down by tier.
  const LANG_TIERS = {
    en:1.00, es:0.72, pt:0.58, fr:0.55, de:0.48, zh:0.38,
    ar:0.34, hi:0.32, ru:0.30, sw:0.22, bn:0.18, ca:0.14, am:0.10
  };
  const viewState = React.useCallback((p) => {
    if (coverLang === 'en') return p.state;
    const tier = LANG_TIERS[coverLang] != null ? LANG_TIERS[coverLang] : 0.10;
    // deterministic hash per (pericope × lang) so toggling is stable
    let h = 2166136261;
    const key = p.id + '|' + coverLang;
    for (let i=0;i<key.length;i++){ h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    const r = (h >>> 0) / 0xffffffff;
    // Degradation ladder: sealed → b → c → empty
    if (p.state === 'empty') return 'empty';
    if (r > tier) return 'empty';
    if (p.state === 'sealed') return r < tier * 0.5 ? 'sealed' : (r < tier * 0.85 ? 'b' : 'c');
    if (p.state === 'b')      return r < tier * 0.65 ? 'b' : 'c';
    return 'c';
  }, [coverLang]);

  // Proxy pin object with projected state
  const project = (p) => ({ ...p, state: viewState(p) });

  // Group books by OT/NT/PT for headers
  const sections = [
    { id:'ot', label:'Old Testament · Hebrew Scriptures' },
    { id:'nt', label:'New Testament · Greek Scriptures' },
    { id:'pt', label:'Preterocanonical overlay' },
  ];

  const showPop = (p, ev) => {
    const r = ev.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width/2 - 140, 12), window.innerWidth - 292);
    const y = r.bottom + 8 > window.innerHeight - 240 ? r.top - 180 : r.bottom + 8;
    setPop({ p, x, y });
  };
  const closePop = () => setPop(null);

  const Pin = ({ p, featured }) => {
    const cls = [
      'peri',
      p.state === 'sealed' ? 'state-sealed' :
      p.state === 'b'      ? 'state-b'      :
      p.state === 'c'      ? 'state-c'      : '',
      featured ? 'featured' : '',
    ].filter(Boolean).join(' ');
    return React.createElement('div', {
      className: cls,
      title: p.ref,
      onClick: (e) => { e.stopPropagation(); showPop(p, e); },
    });
  };

  // Rail layout: one row per book with pericope cells
  const RailRow = ({ b }) => {
    const ps = (byBook[b.id] || []).map(project);
    return React.createElement('div', { className: 'cov-rail-row' },
      React.createElement('div', { className: 'crr-book' },
        React.createElement('span', null, b.name)
      ),
      React.createElement('div', { className: 'crr-cells' },
        ps.map(p => React.createElement(Pin, {
          key: p.id, p, featured: p.id === 'rom-8-28-30'
        }))
      )
    );
  };

  // Group books by section
  const otBooks = books.filter(b => b.testament === 'OT');
  const ntBooks = books.filter(b => b.testament === 'NT');
  const ptBooks = books.filter(b => b.testament === 'PT');

  return React.createElement('section', { className: 'wmm-cov', onClick: closePop },
    React.createElement('div', { className: 'cov-head', ref: headRef },
      React.createElement('div', null,
        React.createElement('div', { className: 'ch-kicker' }, 'Library coverage'),
        React.createElement('h3', null,
          'What\u2019s already translated, analysed or yet to commission in ',
          React.createElement('button', {
            className: 'cov-lang-btn',
            onClick: (e) => { e.stopPropagation(); setLangMenuOpen(o => !o); },
            title: 'Change coverage language — does not change UI language'
          },
            React.createElement('span', { className: 'cl-name' }, coverLangObj.native),
            React.createElement('span', { className: 'cl-chev' }, window.I.chevronDown(14))
          )
        ),
        React.createElement('div', { className: 'ch-sub' },
          'Click any pericope to see its state. Empty cells open a ',
          React.createElement('em', null, 'Biblica courtesy preview'),
          ' so the passage still reads in ', coverLangObj.native,
          ' while you decide what to commission.'
        ),
        langMenuOpen && React.createElement('div', { className: 'cov-lang-menu', onClick: (e) => e.stopPropagation() },
          React.createElement('div', { className: 'clm-hint' }, 'Coverage language · lens only'),
          React.createElement('div', { className: 'clm-grid' },
            I.GATEWAY.map(l => React.createElement('button', {
              key: l.code,
              className: 'clm-item ' + (coverLang === l.code ? 'on' : ''),
              onClick: () => { setCoverLang(l.code); setLangMenuOpen(false); }
            },
              React.createElement('span', { className: 'c' }, l.code),
              React.createElement('span', { className: 'n' }, l.native)
            ))
          )
        )
      ),
      React.createElement('div', { className: 'ch-ctrl' },
        React.createElement('div', { className: 'ch-seg' },
          React.createElement('button', {
            className: layout === 'rail' ? 'on' : '',
            onClick: () => setLayout('rail')
          }, window.I.list(13), 'Book-rail'),
          React.createElement('button', {
            className: layout === 'mosaic' ? 'on' : '',
            onClick: () => setLayout('mosaic')
          }, window.I.grid(13), 'Canon mosaic')
        ),
        React.createElement('button', {
          className: 'ch-check ' + (showPretero ? 'on' : ''),
          onClick: () => setShowPretero(!showPretero)
        },
          showPretero ? '✓' : '+',
          ' Preterocanonical'
        )
      )
    ),

    React.createElement('div', { className: 'cov-legend' },
      React.createElement('span', { className: 'lg' },
        React.createElement('span', { className: 'sw' }), 'No work yet'
      ),
      React.createElement('span', { className: 'lg c' },
        React.createElement('span', { className: 'sw' }), 'Translation'
      ),
      React.createElement('span', { className: 'lg b' },
        React.createElement('span', { className: 'sw' }), 'Analytical apparatus'
      ),
      React.createElement('span', { className: 'lg sealed' },
        React.createElement('span', { className: 'sw' }), 'Agency-reviewed'
      )
    ),

    layout === 'rail' && React.createElement('div', { className: 'cov-rail' },
      React.createElement('div', { className: 'cov-rail-group' }, 'Old Testament · Hebrew Scriptures'),
      otBooks.map(b => React.createElement(RailRow, { key: b.id, b })),
      React.createElement('div', { className: 'cov-rail-group' }, 'New Testament · Greek Scriptures'),
      ntBooks.map(b => React.createElement(RailRow, { key: b.id, b })),
      showPretero && React.createElement('div', { className: 'cov-rail-group' }, 'Preterocanonical overlay'),
      showPretero && ptBooks.map(b => React.createElement(RailRow, { key: b.id, b }))
    ),

    layout === 'mosaic' && (() => {
      const renderBook = (b, opts = {}) => {
        const ps = (byBook[b.id] || []).map(project);
        const done = ps.filter(p => p.state === 'sealed' || p.state === 'b').length;
        const missing = ps.filter(p => p.state === '-').length;
        const bookStatus =
          done === ps.length && ps.length > 0 ? 'has' :
          missing === ps.length              ? 'missing' : 'partial';
        return React.createElement('div', { key: b.id, className: 'cov-mosaic-book status-' + bookStatus },
          React.createElement('div', { className: 'cmb-head' },
            React.createElement('span', { className: 'name' }, b.name),
            React.createElement('span', { className: 'count' },
              React.createElement('span', { className: 'book-dot ' + bookStatus, title: bookStatus }),
              React.createElement('b', null, done), ' / ', ps.length
            )
          ),
          React.createElement('div', { className: 'cells' },
            ps.map(p => React.createElement(Pin, {
              key: p.id, p, featured: opts.showFeatured && p.id === 'rom-8-28-30'
            }))
          ),
          bookStatus === 'missing' && React.createElement('button', {
            className: 'cmb-commission-book',
            onClick: (e) => {
              e.stopPropagation();
              onCommission && onCommission({ id: b.id + '-all', ref: b.name + ' (whole book)', book: b.id, whole: true });
            },
            title: 'Commission the whole book'
          }, '+ Commission book')
        );
      };
      return React.createElement('div', { className: 'cov-mosaic' },
        React.createElement('div', { className: 'cov-mosaic-sec' }, 'Old Testament'),
        otBooks.map(b => renderBook(b)),
        React.createElement('div', { className: 'cov-mosaic-sec' }, 'New Testament'),
        ntBooks.map(b => renderBook(b, { showFeatured: true })),
        showPretero && React.createElement('div', { className: 'cov-mosaic-sec' }, 'Preterocanonical overlay'),
        showPretero && ptBooks.map(b => renderBook(b))
      );
    })(),

    // Hover / click popover
    pop && React.createElement('div', {
      className: 'peri-pop',
      style: { left: pop.x, top: pop.y },
      onClick: (e) => e.stopPropagation()
    },
      React.createElement('div', { className: 'pp-head' },
        React.createElement('div', { className: 'pp-ref' }, pop.p.ref),
        pop.p.lumo && React.createElement('span', {
          className: 'pp-media-chip',
          title: 'LUMO video segment available'
        },
          React.createElement('svg', { viewBox:'0 0 24 24', width:11, height:11, fill:'none', stroke:'currentColor', strokeWidth:2 },
            React.createElement('polygon', { points:'5 3 19 12 5 21', fill:'currentColor', stroke:'none' })
          ),
          'Video'
        )
      ),
      React.createElement('div', { className: 'pp-state ' + pop.p.state },
        pop.p.state === 'sealed' ? React.createElement('span', null, React.createElement('b', null, 'Agency-reviewed'), ' · analytical apparatus + seal') :
        pop.p.state === 'b'      ? React.createElement('span', null, React.createElement('b', null, 'Analytical apparatus'), ' · Mode B complete') :
        pop.p.state === 'c'      ? React.createElement('span', null, React.createElement('b', null, 'Translation'), ' · Mode C text available')
                                 : React.createElement('span', null, React.createElement('b', null, 'No work yet'), ' · nothing commissioned')
      ),
      pop.p.seals && pop.p.seals.length > 0 && React.createElement('div', { className: 'pp-seals' },
        pop.p.seals.map(s => React.createElement(window.SealBadge, { key: s, code: s, sm: true }))
      ),
      React.createElement('div', { className: 'pp-actions' },
        pop.p.state !== 'empty' && React.createElement('button', {
          className: 'btn btn-primary btn-sm',
          onClick: () => { closePop(); onOpenPericope && onOpenPericope(pop.p); }
        }, window.I.open(13), 'Open'),
        pop.p.state === 'empty' && React.createElement('button', {
          className: 'btn btn-primary btn-sm',
          onClick: () => { closePop(); onOpenBiblica && onOpenBiblica(pop.p, coverLang); }
        }, window.I.open(13), 'Read preview'),
        React.createElement('button', {
          className: 'btn btn-outline btn-sm',
          onClick: () => { closePop(); onCommission && onCommission(pop.p); }
        }, 'Commission')
      )
    )
  );
}
Object.assign(window, { CoverageMap });
