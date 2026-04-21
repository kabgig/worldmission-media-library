// StudyView — renders a completed Mode B analytical study inside the reader drawer.
// Uses React.createElement (Babel-free nested safe) — matching the ReaderDrawer style.

function StudyView({ study, onBack }) {
  const [activeMap, setActiveMap] = React.useState(study.sections[0].id);
  const bodyRef = React.useRef(null);
  const sectionRefs = React.useRef({});

  // Observe which section is in view — update the left-hand map.
  React.useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActiveMap(e.target.dataset.sid);
      });
    }, { root: body, rootMargin: '-20% 0px -60% 0px', threshold: 0 });
    Object.values(sectionRefs.current).forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, [study.id]);

  const jumpTo = (id) => {
    const el = sectionRefs.current[id];
    if (el && bodyRef.current) {
      bodyRef.current.scrollTo({ top: el.offsetTop - 16, behavior: 'smooth' });
    }
  };

  return React.createElement('div', { className: 'study-shell' },

    // ── Left rail: study map ──
    React.createElement('aside', { className: 'study-map' },
      React.createElement('button', { className: 'study-back', onClick: onBack },
        React.createElement('span', { style: { display:'inline-block', transform:'rotate(180deg)', lineHeight: 0 } }, window.I.chevron(14)),
        ' Back to document'
      ),
      React.createElement('div', { className: 'study-map-kicker' }, 'Analytical study'),
      React.createElement('div', { className: 'study-map-ref' }, study.ref),
      React.createElement('div', { className: 'study-map-list' },
        study.map.map(m =>
          React.createElement('div', {
            key: m.id,
            className: 'study-map-item ' + (activeMap === m.id ? 'on' : ''),
            onClick: () => jumpTo(m.id)
          },
            React.createElement('span', { className: 'dot' }),
            React.createElement('span', { className: 'lbl' }, m.label)
          )
        )
      ),
      React.createElement('div', { className: 'study-map-footer' },
        React.createElement('div', { className: 'author' },
          React.createElement('div', { className: 'avatar-chip' }, study.completedBy.split(' ').map(s=>s[0]).join('').slice(0,2)),
          React.createElement('div', null,
            React.createElement('div', { className: 'nm' }, study.completedBy),
            React.createElement('div', { className: 'dt' }, 'Completed ', new Date(study.completedOn).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}))
          )
        )
      )
    ),

    // ── Main scrolling column ──
    React.createElement('div', { className: 'study-main', ref: bodyRef },

      // Cover / title card
      React.createElement('div', { className: 'study-cover tradition-' + study.traditionClass },
        React.createElement('div', { className: 'sc-top' },
          React.createElement('span', { className: 'sc-chip' }, study.modeLabel),
          React.createElement('span', { className: 'sc-chip muted' }, 'Base: ' + study.baseText),
          React.createElement('span', { className: 'sc-chip muted' }, study.langLabel),
          React.createElement('span', { className: 'sc-chip muted' }, study.readingTime)
        ),
        React.createElement('h1', { className: 'sc-title' }, study.ref),
        React.createElement('p',  { className: 'sc-subtitle' }, study.subtitle),
        React.createElement('blockquote', { className: 'sc-signature' },
          '“', study.signature, '”'
        ),
        React.createElement('div', { className: 'sc-stats' },
          study.stats.map((s, i) =>
            React.createElement('div', { key: i, className: 'sc-stat' },
              React.createElement('div', { className: 'n' }, s.n),
              React.createElement('div', { className: 'l' }, s.l)
            )
          )
        )
      ),

      // Sections
      study.sections.map(sec =>
        React.createElement('section', {
          key: sec.id,
          'data-sid': sec.id,
          ref: el => sectionRefs.current[sec.id] = el,
          className: 'study-section'
        },
          React.createElement('h2', { className: 'sec-head' }, sec.heading),
          sec.note && React.createElement('p', { className: 'sec-note' }, sec.note),
          renderSectionBody(sec)
        )
      ),

      // End mark
      React.createElement('div', { className: 'study-endmark' },
        React.createElement('span', null, '❧'),
        React.createElement('div', { className: 'em-line' }),
        React.createElement('div', { className: 'em-meta' },
          'Mode B · ', study.baseText, ' · ', study.langLabel
        )
      )
    )
  );
}

function renderSectionBody(sec) {
  switch (sec.kind) {
    case 'passage-plain':       return renderPassagePlain(sec);
    case 'passage-annotated':   return renderPassageAnnotated(sec);
    case 'greek-text':          return renderGreekText(sec);
    case 'lxx-mt-parallel':     return renderLxxMt(sec);
    case 'word-by-word':        return renderWordByWord(sec);
    case 'structure':           return renderStructure(sec);
    case 'patristic':           return renderPatristic(sec);
    case 'greek-vs-calvin':     return renderGreekVsCalvin(sec);
    case 'comparison-table':    return renderComparison(sec);
    default: return null;
  }
}

// ─── Renderers ──────────────────────────────────────────

function renderPassagePlain(sec) {
  return React.createElement('div', { className: 'sty-passage plain' },
    sec.verses.map(v => React.createElement('p', { key: v.n, className: 'vline' },
      React.createElement('span', { className: 'vn' }, v.n),
      ' ', v.t
    ))
  );
}

function renderPassageAnnotated(sec) {
  const renderSegments = (v) => {
    // Re-assemble alternating t / tags / t2 / tags2 / ... using index numbering
    const parts = [];
    const keys = ['t','tags','t2','tags2','t3','tags3','t4','tags4','t5','tags5'];
    keys.forEach((k, i) => {
      const val = v[k];
      if (!val) return;
      if (k.startsWith('tags')) {
        val.forEach((tag, j) =>
          parts.push(React.createElement('span', { key: k+j, className: 'gk-gloss' },
            React.createElement('span', { className: 'gg-term' }, tag.t),
            React.createElement('span', { className: 'gg-tip'  }, tag.gk)
          ))
        );
      } else {
        parts.push(React.createElement('span', { key: k }, val));
      }
    });
    return parts;
  };

  return React.createElement('div', { className: 'sty-passage annotated' },
    sec.verses.map(v => React.createElement('p', { key: v.n, className: 'vline' },
      React.createElement('span', { className: 'vn' }, v.n),
      ' ', renderSegments(v)
    ))
  );
}

function renderGreekText(sec) {
  return React.createElement('div', { className: 'sty-greek' },
    sec.blocks.map((b, i) => React.createElement('div', { key: i, className: 'gk-block' },
      React.createElement('div', { className: 'gk-label' }, b.label),
      React.createElement('div', { className: 'gk-body'  }, b.t)
    ))
  );
}

function renderLxxMt(sec) {
  return React.createElement('div', { className: 'sty-lxxmt' },
    React.createElement('div', { className: 'lm-head' },
      React.createElement('div', { className: 'lm-col lxx-col' }, 'LXX · Greek'),
      React.createElement('div', { className: 'lm-col mt-col'  }, 'MT · Hebrew')
    ),
    sec.rows.map(r => React.createElement('div', { key: r.n, className: 'lm-row' },
      React.createElement('div', { className: 'lm-vn' }, 'v.' + r.n),
      React.createElement('div', { className: 'lm-col lxx-col gk' }, r.lxx),
      React.createElement('div', { className: 'lm-col mt-col heb' }, r.mt)
    )),
    sec.divergences && React.createElement('div', { className: 'lm-divergences' },
      React.createElement('h4', null, 'LXX-MT divergences'),
      sec.divergences.map((d, i) => React.createElement('div', { key: i, className: 'div-row' },
        React.createElement('div', { className: 'div-head' },
          React.createElement('span', { className: 'div-token' }, d.token),
          React.createElement('span', { className: 'div-cls ' + d.cls.toLowerCase().replace(' ','-') }, d.cls)
        ),
        React.createElement('div', { className: 'div-two' },
          React.createElement('div', { className: 'div-cell lxx-cell' },
            React.createElement('div', { className: 'dc-label' }, 'LXX'),
            React.createElement('div', { className: 'dc-body gk'  }, d.lxx)
          ),
          React.createElement('div', { className: 'div-cell mt-cell' },
            React.createElement('div', { className: 'dc-label' }, 'MT'),
            React.createElement('div', { className: 'dc-body heb' }, d.mt)
          )
        ),
        React.createElement('div', { className: 'div-note' }, d.note)
      ))
    )
  );
}

function renderWordByWord(sec) {
  return React.createElement('div', { className: 'sty-wxw' },
    sec.pericopes.map((p, pi) => React.createElement('div', { key: pi, className: 'wxw-pericope' },
      React.createElement('div', { className: 'wxw-head' }, p.label),
      React.createElement('div', { className: 'wxw-entries' },
        p.entries.map((e, ei) => React.createElement('div', { key: ei, className: 'wxw-entry ' + (e.risk ? 'risk' : '') },
          React.createElement('div', { className: 'wxw-left' },
            React.createElement('div', { className: 'wxw-gk' }, e.gk,
              e.risk && React.createElement('span', { className: 'risk-pill' }, 'double register')
            ),
            React.createElement('div', { className: 'wxw-en' }, e.en),
            e.parse && React.createElement('div', { className: 'wxw-parse' }, e.parse)
          ),
          React.createElement('div', { className: 'wxw-notes' }, e.notes)
        ))
      )
    ))
  );
}

function renderStructure(sec) {
  return React.createElement('div', { className: 'sty-struct' },
    sec.movements && React.createElement('div', { className: 'mvmts' },
      sec.movements.map((m, i) => React.createElement('div', { key: i, className: 'mvmt' },
        React.createElement('div', { className: 'mv-n' }, m.n),
        React.createElement('div', null,
          React.createElement('div', { className: 'mv-label' }, m.label),
          React.createElement('div', { className: 'mv-body'  }, m.t)
        )
      ))
    ),
    sec.chiasm && React.createElement('div', { className: 'chiasm-box' },
      React.createElement('div', { className: 'ch-title' }, sec.chiasm.title),
      React.createElement('div', { className: 'ch-lines' },
        sec.chiasm.lines.map((l, i) => React.createElement('div', { key: i, className: 'ch-line' },
          React.createElement('span', { className: 'ch-k' }, l.k),
          React.createElement('span', { className: 'ch-t' }, l.t)
        ))
      ),
      sec.chiasm.conclusion && React.createElement('div', { className: 'ch-concl' }, sec.chiasm.conclusion)
    )
  );
}

function renderPatristic(sec) {
  return React.createElement('div', { className: 'sty-patristic' },
    sec.thesis && React.createElement('div', { className: 'pt-thesis' },
      React.createElement('div', { className: 'pt-thesis-label' }, 'Thesis'),
      React.createElement('p', null, sec.thesis)
    ),
    React.createElement('div', { className: 'pt-voices' },
      sec.voices.map((v, i) => React.createElement('article', { key: i, className: 'pt-voice' },
        React.createElement('header', { className: 'pv-head' },
          React.createElement('div', { className: 'pv-mono' }, (i+1).toString().padStart(2, '0')),
          React.createElement('div', null,
            React.createElement('div', { className: 'pv-name'  }, v.name),
            React.createElement('div', { className: 'pv-dates' }, v.dates, ' · ', v.work)
          )
        ),
        React.createElement('ul', { className: 'pv-points' },
          v.points.map((p, pi) => React.createElement('li', { key: pi }, p))
        )
      ))
    )
  );
}

function renderGreekVsCalvin(sec) {
  return React.createElement('div', { className: 'sty-gvc' },
    sec.note && React.createElement('p', { className: 'gvc-note' }, sec.note),
    React.createElement('div', { className: 'gvc-table' },
      React.createElement('div', { className: 'gvc-row head' },
        React.createElement('div', null, 'Feature'),
        React.createElement('div', null, 'The Greek'),
        React.createElement('div', null, 'Calvin / Augustine'),
        React.createElement('div', null, 'Comment')
      ),
      sec.rows.map((r, i) => React.createElement('div', { key: i, className: 'gvc-row' },
        React.createElement('div', { className: 'gvc-feature gk' }, r.feature),
        React.createElement('div', { className: 'gvc-greek' }, r.greek),
        React.createElement('div', { className: 'gvc-calvin' }, r.calvin),
        React.createElement('div', { className: 'gvc-comment' }, r.comment)
      ))
    )
  );
}

function renderComparison(sec) {
  return React.createElement('div', { className: 'sty-cmp' },
    sec.note && React.createElement('p', { className: 'cmp-note' }, sec.note),
    React.createElement('div', { className: 'cmp-table' },
      React.createElement('div', { className: 'cmp-row head' },
        React.createElement('div', null, 'Greek'),
        React.createElement('div', null, 'Standard'),
        React.createElement('div', null, 'Analytical'),
        React.createElement('div', null, 'What\u2019s recovered')
      ),
      sec.rows.map((r, i) => React.createElement('div', { key: i, className: 'cmp-row' },
        React.createElement('div', { className: 'cmp-greek gk' }, r.greek),
        React.createElement('div', { className: 'cmp-standard' }, r.standard),
        React.createElement('div', { className: 'cmp-analytical' }, r.analytical),
        React.createElement('div', { className: 'cmp-gain' }, r.gain)
      ))
    )
  );
}

Object.assign(window, { StudyView });
