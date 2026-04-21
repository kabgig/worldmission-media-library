// Library main view — header, toolbar, rails, grid/list

function LibraryMain({ onOpenDoc, onOpenStudy }) {
  const { TRADITIONS, DOCS } = window.LIBRARY_DATA;
  const STUDIES = (window.ANALYTICAL_STUDIES && window.ANALYTICAL_STUDIES.STUDIES) || [];
  const [view, setView] = React.useState('rails'); // rails | grid | list
  const [tradFilter, setTradFilter] = React.useState(null);
  const [langFilter, setLangFilter] = React.useState(null);
  const [tierFilter, setTierFilter] = React.useState(null);

  const filtered = DOCS.filter(d =>
    (!tradFilter || d.tradition===tradFilter) &&
    (!langFilter || d.langs.includes(langFilter)) &&
    (!tierFilter || d.tier===tierFilter)
  );

  const byTrad = (tkey) => DOCS.filter(d=>d.tradition===tkey);

  const RailHead = ({t}) => React.createElement('div', { className:'wmm-rail-head' },
    React.createElement('span', { className:`wmm-rail-tag trad-${t.class}-bg` }, t.tag + ' · ' + t.name.toUpperCase()),
    React.createElement('span', { className:'wmm-rail-title' }, t.name),
    React.createElement('span', { className:'wmm-rail-sub' }, t.sub),
    React.createElement('span', { className:'wmm-rail-more' }, t.docs + ' documents', window.I.arrowRight(13))
  );

  return React.createElement('div', { className:'wmm-main' },
    // Topbar
    React.createElement('div', { className:'wmm-topbar' },
      React.createElement('div', { className:'wmm-crumbs' },
        React.createElement('span', null, 'WorldMission.Media'),
        React.createElement('span', { className:'sep' }, '›'),
        React.createElement('span', null, 'Library'),
        React.createElement('span', { className:'sep' }, '›'),
        React.createElement('span', { className:'here' }, 'All Documents')
      ),
      React.createElement('div', { className:'wmm-topbar-right' },
        React.createElement('button', { className:'wmm-icon-btn' }, window.I.sliders(16)),
        React.createElement('button', { className:'wmm-icon-btn' }, window.I.bell(16)),
        React.createElement('button', { className:'wmm-icon-btn' }, window.I.settings(16))
      )
    ),

    // Hero
    React.createElement('section', { className:'wmm-hero' },
      React.createElement('div', { className:'wmm-hero-top' },
        React.createElement('div', null,
          React.createElement('h1', null, 'The ', React.createElement('em', null, 'Library')),
          React.createElement('div', { className:'sub' }, 'A reading room for the corpus. 1,070 documents across seven traditions, with the originals, translations, and the apparatus beside them — ready to open.')
        ),
        React.createElement('div', { className:'wmm-hero-stats' },
          React.createElement('div', { className:'wmm-hero-stat' }, React.createElement('div', { className:'n' }, '1,070'), React.createElement('div', { className:'l' }, 'Documents')),
          React.createElement('div', { className:'wmm-hero-stat' }, React.createElement('div', { className:'n' }, '32.9M'), React.createElement('div', { className:'l' }, 'Words')),
          React.createElement('div', { className:'wmm-hero-stat' }, React.createElement('div', { className:'n' }, '44'), React.createElement('div', { className:'l' }, 'Named Authors')),
          React.createElement('div', { className:'wmm-hero-stat' }, React.createElement('div', { className:'n' }, '18,514'), React.createElement('div', { className:'l' }, 'Citations'))
        )
      )
    ),

    // Toolbar
    React.createElement('div', { className:'wmm-toolbar' },
      React.createElement('button', { className:'wmm-chip '+(!tradFilter?'on':''), onClick:()=>setTradFilter(null) }, 'All traditions'),
      ...TRADITIONS.map(t=>React.createElement('button', { key:t.key, className:'wmm-chip '+(tradFilter===t.key?'on':''), onClick:()=>setTradFilter(t.key) },
        React.createElement('span', { style:{width:8,height:8,borderRadius:4, background: ({patristic:'#b8443a',parabiblical:'#8b6d9e',greek:'#5b7aa8',hebrew:'#7a9579',latin:'#d4a24c',qumran:'#8a7b58',vernacular:'#26828F'})[t.key]}}),
        t.name.replace(/ · .*/,'')
      )),
      React.createElement('div', { className:'wmm-divider-v' }),
      React.createElement('button', { className:'wmm-chip' }, window.I.filter(13), 'Language · ', langFilter||'Any', window.I.chevronDown(13)),
      React.createElement('button', { className:'wmm-chip' }, window.I.filter(13), 'Tier · ', tierFilter||'Any', window.I.chevronDown(13)),
      React.createElement('button', { className:'wmm-chip' }, window.I.filter(13), 'Era', window.I.chevronDown(13)),
      React.createElement('button', { className:'wmm-sort' }, window.I.sort(13), 'Sort · Tradition'),
      React.createElement('div', { className:'wmm-view-switch' },
        React.createElement('button', { className:view==='rails'?'on':'', onClick:()=>setView('rails'), title:'Rails' }, window.I.layers(14)),
        React.createElement('button', { className:view==='authors'?'on':'', onClick:()=>setView('authors'), title:'Authors' }, window.I.users ? window.I.users(14) : window.I.layers(14)),
        React.createElement('button', { className:view==='grid'?'on':'', onClick:()=>setView('grid'), title:'Grid' }, window.I.grid(14)),
        React.createElement('button', { className:view==='list'?'on':'', onClick:()=>setView('list'), title:'List' }, window.I.list(14))
      )
    ),

    // Featured
    view!=='authors' && React.createElement('div', { style:{padding:'24px 0 0'} }, React.createElement(FeaturedPassage, { onOpen: () => onOpenStudy && onOpenStudy('rom-9') })),

    // Translation Modes explainer band (rails view only)
    view==='rails' && window.TranslationModesBand && React.createElement(window.TranslationModesBand, { onOpenDoc }),

    // Analytical Studies rail (rails view only)
    view==='rails' && STUDIES.length > 0 && React.createElement('section', { className:'wmm-rail studies-rail' },
      React.createElement('div', { className:'wmm-rail-head' },
        React.createElement('span', { className:'wmm-rail-tag', style:{background:'#3DCADC', color:'#061f27'} }, '★ · ANALYTICAL STUDIES'),
        React.createElement('span', { className:'wmm-rail-title' }, 'Studies completed in Mode B'),
        React.createElement('span', { className:'wmm-rail-sub' }, 'Passages worked all the way through — word, structure, reception'),
        React.createElement('span', { className:'wmm-rail-more' }, STUDIES.length + ' studies', window.I.arrowRight(13))
      ),
      React.createElement('div', { className:'studies-rail-grid' },
        STUDIES.map(s => React.createElement('article', {
          key: s.id,
          className: 'study-tile tradition-' + s.traditionClass,
          onClick: () => onOpenStudy && onOpenStudy(s.id)
        },
          React.createElement('div', { className:'st-top' },
            React.createElement('span', { className:'st-badge' }, 'Mode ' + s.mode),
            React.createElement('span', { className:'st-lang' }, s.langLabel)
          ),
          React.createElement('div', { className:'st-ref' }, s.ref),
          React.createElement('div', { className:'st-sub' }, s.subtitle),
          React.createElement('div', { className:'st-sig' }, '“', s.signature, '”'),
          React.createElement('div', { className:'st-foot' },
            React.createElement('span', { className:'st-stats' },
              s.stats.map((st, i) => React.createElement(React.Fragment, { key:i },
                React.createElement('b', null, st.n), ' ', st.l,
                i < s.stats.length - 1 ? ' · ' : ''
              ))
            ),
            React.createElement('span', { className:'st-cta' }, 'Open →')
          )
        ))
      )
    ),

    // Body
    view==='authors' && window.AuthorsView && React.createElement(window.AuthorsView, { onOpenDoc }),
    view==='rails' && React.createElement('div', null,
      TRADITIONS.map(t => {
        const docs = byTrad(t.key);
        if (!docs.length) return null;
        return React.createElement('section', { key:t.key, className:'wmm-rail' },
          React.createElement(RailHead, { t }),
          React.createElement('div', { className:'wmm-rail-scroll' },
            docs.map(d => React.createElement(DocCard, { key:d.id, d, onOpen: onOpenDoc }))
          )
        );
      })
    ),
    view==='grid' && React.createElement('div', { className:'wmm-grid' },
      filtered.map(d => React.createElement(DocCard, { key:d.id, d, onOpen: onOpenDoc }))
    ),
    view==='list' && React.createElement('div', { className:'wmm-list' },
      React.createElement('div', { className:'wmm-list-head' },
        React.createElement('div', null, ''),
        React.createElement('div', null, 'Title'),
        React.createElement('div', null, 'Collection'),
        React.createElement('div', { style:{textAlign:'right'} }, 'Words'),
        React.createElement('div', null, 'Languages'),
        React.createElement('div', null, 'Tier'),
        React.createElement('div', null, '')
      ),
      filtered.map(d => React.createElement(DocListRow, { key:d.id, d, onOpen: onOpenDoc }))
    )
  );
}
Object.assign(window, { LibraryMain });
