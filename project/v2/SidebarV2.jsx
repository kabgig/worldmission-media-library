// SidebarV2 — v1 sidebar with:
//  - renamed tradition labels (Preterocanonical, Zadokite Settlement)
//  - Study Tools demoted into a "Specialized tools" subsection
//  - generic user (Jordan Reed — Reader)
function WmmSidebarV2({ active='library-all', onNav, onOpenCollection }) {
  const NON_CANONICAL_KEYS = ['patristic','parabiblical','qumran','vernacular'];
  const I = window.useI18n();
  const { TRADITIONS } = window.LIBRARY_DATA;

  // Label overrides — v2 editorial voice
  const traditionLabelOverrides = {
    patristic:    { name: 'Pre-Nicene Fathers' },
    parabiblical: { name: 'Preterocanonical Library' },
    greek:        { name: 'Greek New Testament' },
    hebrew:       { name: 'Hebrew Scriptures' },
    latin:        { name: 'Septuagint & Vulgate' },
    qumran:       { name: 'Zadokite Settlement · DSS' },
    vernacular:   { name: 'Vernacular Reference Bibles' },
  };

  const navTop = [
    { key:'home',        labelKey:'nav.home',    icon:'home' },
    { key:'library-all', labelKey:'nav.library', icon:'library' },
    { key:'recent',      labelKey:'nav.recent',  icon:'book' },
    { key:'saved',       labelKey:'nav.saved',   icon:'bookmark' },
  ];
  const specialized = [
    { key:'search',  labelKey:'nav.search', icon:'search' },
    { key:'cite',    labelKey:'nav.cite',   icon:'cite' },
    { key:'lex',     labelKey:'nav.lex',    icon:'hash' },
    { key:'var',     labelKey:'nav.var',    icon:'layers' },
    { key:'trans',   labelKey:'nav.trans',  icon:'sparkle' },
  ];

  const Item = ({k, label, icon, count, extraClass}) =>
    React.createElement('div', {
      className: `wmm-item ${active===k?'active':''} ${extraClass||''}`,
      onClick:()=>onNav && onNav(k)
    },
      icon && window.I[icon](15),
      React.createElement('span', { style:{flex:1} }, label),
      count != null && React.createElement('span', { className:'count' }, count.toLocaleString())
    );

  return React.createElement('aside', { className:'wmm-sidebar' },
    React.createElement('div', { className:'wmm-brand' },
      React.createElement('div', { className:'wmm-brand-mark' }, 'WM'),
      React.createElement('div', { className:'wmm-brand-word' },
        'WorldMission',
        React.createElement('small', null, 'library · .media')
      )
    ),
    React.createElement('div', { className:'wmm-search' },
      React.createElement('div', { className:'input' },
        window.I.search(14),
        React.createElement('input', { placeholder:'Search the corpus…' }),
        React.createElement('kbd', null, '⌘K')
      )
    ),
    React.createElement('div', { className:'wmm-sec' }, I.t('nav.library_sec')),
    ...navTop.map(n=>React.createElement(Item, { key:n.key, k:n.key, label:I.t(n.labelKey), icon:n.icon })),

    React.createElement('div', { className:'wmm-sec' }, I.t('nav.corpus')),
    ...TRADITIONS.map(t => {
      const override = traditionLabelOverrides[t.key] || {};
      const isNonCanonical = NON_CANONICAL_KEYS.includes(t.key);
      return React.createElement('div', {
        key: t.key,
        className: `wmm-item ${active===`trad-${t.key}`?'active':''}`,
        onClick: () => {
          if (isNonCanonical && onOpenCollection) onOpenCollection(t.key);
          else onNav && onNav(`trad-${t.key}`);
        },
        title: isNonCanonical ? 'Open collection page' : undefined
      },
        window.I[({
          patristic:'feather', parabiblical:'scroll', greek:'book', hebrew:'book',
          latin:'amphora', qumran:'fragments', vernacular:'globe'
        })[t.key]](15),
        React.createElement('span', { style:{flex:1} }, override.name || t.name.replace(/ · .*/,'')),
        React.createElement('span', { className:'count' }, t.docs.toLocaleString())
      );
    }),

    React.createElement('div', { className:'wmm-sec specialized' }, I.t('nav.specialized')),
    ...specialized.map(n => React.createElement(Item, {
      key: n.key, k: n.key, label: I.t(n.labelKey), icon: n.icon, extraClass: 'specialized'
    })),

    React.createElement('div', { className:'wmm-user' },
      React.createElement('div', { className:'avatar' }, 'JR'),
      React.createElement('div', null,
        React.createElement('div', { className:'name' }, 'Jordan Reed'),
        React.createElement('div', { className:'role' }, I.t('topbar.reader'))
      )
    )
  );
}
Object.assign(window, { WmmSidebarV2 });
