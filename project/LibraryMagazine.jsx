// Library v2 — Editorial Magazine view
function LibraryMagazine({ onOpenDoc }) {
  const { ISSUE, FEATURE, AUTHORS, TRADITIONS, SHELF, MODES } = window.LIBRARY_V2;

  const navItems = ['The Library','Authors','Traditions','Translation Modes','Reading Plans','About'];

  return React.createElement('div', { className:'mag' },

    // ── Top nav ───────────────────────────────
    React.createElement('nav', { className:'mag-top' },
      React.createElement('div', { className:'mag-top-left' },
        React.createElement('span', { className:'meta' }, 'WorldMission.Media'),
        ...navItems.map((n,i) => React.createElement('a', { key:n, className: i===0?'on':'' }, n))
      ),
      React.createElement('div', { className:'mag-top-right' },
        React.createElement('span', { className:'meta' }, ISSUE.date),
        React.createElement('div', { className:'search-btn' }, window.I.search(13), 'Search the corpus', React.createElement('kbd', null, '⌘K')),
        React.createElement('div', { className:'acc-btn' },
          React.createElement('div', { className:'avatar' }, 'DN'),
          React.createElement('span', { style:{font:'500 12.5px Roboto', color:'rgba(6,31,39,.8)'} }, 'Dan')
        )
      )
    ),

    // ── Masthead wordmark ─────────────────────
    React.createElement('header', { className:'mag-wordmark' },
      React.createElement('div', null,
        React.createElement('div', { className:'mag-wordmark-title' },
          'The ', React.createElement('em', null, 'Library'),
          React.createElement('span', { className:'ornament' }, '·'),
          ' of WorldMission'
        )
      ),
      React.createElement('div', { className:'mag-wordmark-meta' },
        React.createElement('div', { className:'issue' }, ISSUE.vol, ' ', ISSUE.no),
        React.createElement('div', { className:'date' }, ISSUE.date),
        React.createElement('div', { className:'tagline' }, ISSUE.tagline)
      )
    ),

    // ── Feature eyebrow + hero ────────────────
    React.createElement('div', { className:'mag-eyebrow' },
      React.createElement('span', { className:'line' }),
      React.createElement('span', { className:'stamp' }, FEATURE.eyebrow),
      React.createElement('span', { className:'line' })
    ),
    React.createElement('section', { className:'mag-hero' },
      React.createElement('div', { className:'hero-text' },
        React.createElement('div', { className:'hero-kicker' }, 'The Opening · Romans 8:28–30'),
        React.createElement('h2', null,
          FEATURE.title_pre, ' ', React.createElement('em', null, FEATURE.title_em), FEATURE.title_post
        ),
        React.createElement('div', { className:'dek' }, FEATURE.dek),
        React.createElement('div', { className:'hero-byline' },
          FEATURE.byline, React.createElement('strong', null, FEATURE.byline_name), FEATURE.byline_date
        ),
        React.createElement('div', { className:'hero-tools' },
          React.createElement('button', { className:'btn btn-primary', onClick: onOpenDoc }, window.I.open(14), 'Open the reader'),
          React.createElement('button', { className:'btn btn-outline' }, window.I.layers(14), '7 fathers · 4 witnesses'),
          React.createElement('button', { className:'btn btn-outline' }, window.I.sparkle(14), 'Analytical translation')
        ),
        React.createElement('div', { className:'passage-quote' },
          FEATURE.quote,
          React.createElement('small', null, FEATURE.quote_cite)
        )
      ),
      React.createElement('div', { className:'hero-cover cvr-patristic', onClick: onOpenDoc, style:{cursor:'pointer'} },
        React.createElement('span', { className:'cover-band' }),
        React.createElement('span', { className:'cover-ornament' }, 'I'),
        React.createElement('div', { className:'cover-meta' },
          React.createElement('span', null, FEATURE.cover_meta_l),
          React.createElement('span', null, FEATURE.cover_meta_r)
        ),
        React.createElement('div', { className:'cover-title' }, FEATURE.cover_title_pre, ' ', React.createElement('em', null, FEATURE.cover_title_em)),
        React.createElement('div', { className:'cover-byline' }, FEATURE.cover_author),
        React.createElement('div', { className:'cover-foot' },
          React.createElement('span', null, FEATURE.cover_foot_l),
          React.createElement('span', { className:'n' }, FEATURE.cover_foot_n)
        )
      )
    ),

    // ── Authors section ──────────────────────
    React.createElement('section', { className:'mag-authors' },
      React.createElement('div', { className:'mag-authors-head' },
        React.createElement('h3', null, 'Four voices, ', React.createElement('em', null, 'opened')),
        React.createElement('div', { className:'h-sub' },
          'The library browses by the mind behind the page. Each author is their own reading room — bio, themes, and the works we hold in the original and in translation.'),
        React.createElement('span', { className:'h-more' }, 'All 44 authors')
      ),
      AUTHORS.map((a, i) => React.createElement('div', { key:a.id, className:'author-row'+(i%2?' flip':'') },
        React.createElement('div', { className:'author-meta' },
          React.createElement('div', { className:'supra' },
            React.createElement('span', null, a.supra),
            React.createElement('span', { className:'roman' }, a.roman)
          ),
          React.createElement('h4', null, a.name_pre, React.createElement('em', null, a.name_em)),
          React.createElement('div', { className:'lived' }, a.lived),
          React.createElement('div', { className:'bio', dangerouslySetInnerHTML: { __html: a.bio } }),
          React.createElement('div', { className:'stats' },
            a.stats.map((s,si) => React.createElement('div', { key:si, className:'s' },
              React.createElement('div', { className:'n' }, s.n),
              React.createElement('div', { className:'l' }, s.l)
            ))
          ),
          React.createElement('div', { className:'topics' },
            a.topics.map(t => React.createElement('span', { key:t, className:'topic' }, t))
          )
        ),
        React.createElement('div', { className:'author-works' },
          React.createElement('div', { className:'author-works-head' },
            React.createElement('span', { className:'l' }, 'In the library'),
            React.createElement('span', { className:'r' }, a.works.length + ' works · ' + a.stats[1].n + ' words')
          ),
          a.works.map((w, wi) => React.createElement('div', { key:wi, className:'work-item', onClick: onOpenDoc },
            React.createElement('div', { className:'spine-mini cvr-'+w.tradition },
              React.createElement('div', { className:'glyph' }, w.glyph),
              React.createElement('div', null, a.roman+'·'+(wi+1))
            ),
            React.createElement('div', null,
              React.createElement('div', { className:'wi-title' }, w.title_pre, React.createElement('em', null, w.title_em)),
              React.createElement('div', { className:'wi-sub' }, w.sub)
            ),
            React.createElement('div', { className:'wi-meta' },
              w.meta + ' · ' + w.words,
              React.createElement('div', { className:'langs' }, w.langs.map(l => React.createElement('span', { key:l, className:'lp' }, l)))
            )
          ))
        )
      ))
    ),

    // ── Traditions ───────────────────────────
    React.createElement('section', { className:'mag-traditions' },
      React.createElement('h3', null, 'The corpus, ', React.createElement('em', null, 'by tradition')),
      React.createElement('div', { className:'sub' }, 'Eight traditions shape the library. Each is its own reading room with its own apparatus, tagged witnesses, and cross-references. Pick the one that pulls you in.'),
      React.createElement('div', { className:'tradition-wall' },
        TRADITIONS.map(t => React.createElement('div', { key:t.roman, className:'tradition-cell' },
          React.createElement('div', { style:{display:'flex', justifyContent:'space-between', alignItems:'flex-start'} },
            React.createElement('span', { className:'roman' }, t.roman),
            React.createElement('span', { className:'swatch', style:{background:t.swatch} })
          ),
          React.createElement('div', { className:'tc-name' }, t.name_pre, React.createElement('em', null, t.name_em)),
          React.createElement('div', { className:'tc-sub' }, t.sub),
          React.createElement('div', { className:'tc-foot' },
            React.createElement('span', null, 'Documents'),
            React.createElement('span', { className:'n' }, t.n)
          )
        ))
      )
    ),

    // ── Editor's Shelf ───────────────────────
    React.createElement('section', { className:'mag-shelf' },
      React.createElement('div', { className:'shelf-head' },
        React.createElement('h3', null, 'On the ', React.createElement('em', null, 'editor\u2019s shelf')),
        React.createElement('div', { className:'sh-sub' }, 'Ten pieces chosen for the season — two from each of the five traditions we\u2019ve been reading through most. Click any spine to open.')
      ),
      React.createElement('div', { className:'shelf-row' },
        SHELF.slice(0,5).map((s,i) => React.createElement('div', { key:i, className:'shelf-book', onClick: onOpenDoc },
          React.createElement('div', { className:'sb-cover cvr-'+s.tradition },
            React.createElement('span', { className:'sbb' }),
            React.createElement('span', { className:'sb-glyph' }, s.glyph),
            React.createElement('div', { className:'sb-tt' }, s.title_pre, React.createElement('em', null, s.title_em)),
            React.createElement('div', { className:'sb-au' }, s.author),
            React.createElement('div', { className:'sb-n' }, s.n)
          ),
          React.createElement('div', { className:'sb-under' },
            React.createElement('div', { className:'t' }, s.title_pre, React.createElement('em', null, s.title_em)),
            React.createElement('div', { className:'s' }, s.author),
            React.createElement('div', { className:'m' }, s.meta)
          )
        ))
      ),
      React.createElement('div', { className:'shelf-row', style:{marginTop:32} },
        SHELF.slice(5,10).map((s,i) => React.createElement('div', { key:i, className:'shelf-book', onClick: onOpenDoc },
          React.createElement('div', { className:'sb-cover cvr-'+s.tradition },
            React.createElement('span', { className:'sbb' }),
            React.createElement('span', { className:'sb-glyph' }, s.glyph),
            React.createElement('div', { className:'sb-tt' }, s.title_pre, React.createElement('em', null, s.title_em)),
            React.createElement('div', { className:'sb-au' }, s.author),
            React.createElement('div', { className:'sb-n' }, s.n)
          ),
          React.createElement('div', { className:'sb-under' },
            React.createElement('div', { className:'t' }, s.title_pre, React.createElement('em', null, s.title_em)),
            React.createElement('div', { className:'s' }, s.author),
            React.createElement('div', { className:'m' }, s.meta)
          )
        ))
      )
    ),

    // ── Translation modes ────────────────────
    React.createElement('section', { className:'mag-modes' },
      React.createElement('div', { className:'inner' },
        React.createElement('div', null,
          React.createElement('h3', null, 'Four ways to ', React.createElement('em', null, 'read a verse')),
          React.createElement('p', null, 'Every passage in the library opens into four translation modes — from the base text to a layered apparatus. Pick the register that matches how you\u2019re reading.'),
          React.createElement('button', { className:'btn btn-primary open-btn', onClick: onOpenDoc }, window.I.sparkle(14), 'Try modes on Romans 8:28')
        ),
        React.createElement('div', { className:'mode-stack' },
          MODES.map(m => React.createElement('div', { key:m.letter, className:'mode-card', onClick: onOpenDoc },
            React.createElement('div', { className:'letter' }, m.letter),
            React.createElement('div', null,
              React.createElement('h5', null, m.kicker),
              React.createElement('div', { className:'mc-name' }, m.name),
              React.createElement('div', { className:'mc-desc' }, m.desc)
            )
          ))
        )
      )
    ),

    // ── Footer ───────────────────────────────
    React.createElement('footer', { className:'mag-footer' },
      React.createElement('div', { className:'ft-left' },
        React.createElement('div', { className:'ft-logo' }, 'World', React.createElement('em', null, 'Mission'), '.Media'),
        React.createElement('div', { className:'ft-desc' }, 'A localization and media production platform for the mission of the church. The Library is the reading side of the house.')
      ),
      React.createElement('div', { className:'ft-cols' },
        [
          { h:'The Library', l:['All documents','By author','By tradition','By era','Reading plans','Semantic search'] },
          { h:'Translation', l:['Baseline (A)','Analytical (B)','Readable (C)','Layered (D)','Retranslation queue','Pipeline status'] },
          { h:'Corpus', l:['Pre-Nicene Fathers','Parabiblical','Greek NT','Hebrew Scriptures','LXX & Vulgate','Qumran · DSS','Vernacular','Nag Hammadi'] },
          { h:'Platform', l:['corpus.tanhub','LUMO Studio','Distribution','API & schemas','Partner access','Changelog'] },
        ].map(c => React.createElement('div', { key:c.h, className:'ft-col' },
          React.createElement('h6', null, c.h),
          c.l.map(a => React.createElement('a', { key:a }, a))
        ))
      ),
      React.createElement('div', { className:'ft-bottom' },
        React.createElement('span', null, '© 2026 Accent Network · WorldMission.Media'),
        React.createElement('span', null, 'Library · Volume III · No. 12 · Spring 2026')
      )
    )
  );
}
Object.assign(window, { LibraryMagazine });
