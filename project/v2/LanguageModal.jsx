// LanguageModal — full-screen-ish centered overlay for picking UI language.
// Matches the pasted reference: search field at top, two sections
// (Gateway / All), each a 3-col grid of cards with:
//   • native name (serif-ish, large)
//   • English name (medium)
//   • country (smaller, muted)
// Current language is highlighted. Clicking commits and closes.

function LanguageModal({ open, onClose }) {
  const I = window.I18n;
  const [q, setQ] = React.useState('');
  const [hover, setHover] = React.useState(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const matches = (l) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return l.native.toLowerCase().includes(s)
        || l.en.toLowerCase().includes(s)
        || l.country.toLowerCase().includes(s)
        || l.code.toLowerCase().includes(s);
  };

  const current = I.getLang();

  const Card = (l) => React.createElement('button', {
    key: l.code,
    className: 'wmm-lang-card ' + (current === l.code ? 'on' : '') + (l.script === 'rtl' ? ' rtl' : ''),
    onClick: () => { I.setLang(l.code); onClose(); },
    onMouseEnter: () => setHover(l.code),
    onMouseLeave: () => setHover(null),
  },
    React.createElement('div', { className:'wl-native', dir: l.script==='rtl'?'rtl':undefined }, l.native),
    React.createElement('div', { className:'wl-en' }, l.en),
    React.createElement('div', { className:'wl-country' }, l.country),
    current === l.code && React.createElement('div', { className:'wl-check' }, window.I.check ? window.I.check(14) : '✓')
  );

  const gw = I.GATEWAY.filter(matches);
  const all = I.LANGUAGES.filter(matches);

  return React.createElement('div', { className:'wmm-modal-backdrop', onClick: onClose },
    React.createElement('div', { className:'wmm-lang-modal', onClick: (e) => e.stopPropagation() },
      React.createElement('div', { className:'wlm-head' },
        React.createElement('h2', null, I.t('lang.modal.title')),
        React.createElement('button', { className:'wlm-close', onClick: onClose, 'aria-label':'Close' }, window.I.x(18))
      ),
      React.createElement('div', { className:'wlm-search' },
        window.I.search(16),
        React.createElement('input', {
          autoFocus: true,
          value: q,
          onChange: (e) => setQ(e.target.value),
          placeholder: I.t('lang.modal.search')
        })
      ),
      React.createElement('div', { className:'wlm-body' },
        gw.length > 0 && React.createElement('div', { className:'wlm-sec-title' }, I.t('lang.modal.gateway')),
        gw.length > 0 && React.createElement('div', { className:'wlm-grid' }, gw.map(Card)),
        all.length > 0 && React.createElement('div', { className:'wlm-sec-title' }, I.t('lang.modal.all')),
        all.length > 0 && React.createElement('div', { className:'wlm-grid' }, all.map(Card)),
        gw.length === 0 && all.length === 0 && React.createElement('div', { className:'wlm-empty' },
          'No matches for “', q, '”'
        )
      )
    )
  );
}

Object.assign(window, { LanguageModal });
