// Sidebar for WorldMission.Media Library
function WmmSidebar({ active='library-all', onNav }) {
  const { TRADITIONS } = window.LIBRARY_DATA;
  const navTop = [
    { key:'home',        label:'Home',         icon:'home' },
    { key:'library-all', label:'All Documents',icon:'library' },
    { key:'recent',      label:'Recently Opened', icon:'book' },
    { key:'saved',       label:'Saved Studies',icon:'bookmark' },
  ];
  const navTools = [
    { key:'search',  label:'Semantic Search',  icon:'search' },
    { key:'cite',    label:'Citation Tracing', icon:'cite' },
    { key:'lex',     label:'Lexical Lookup',   icon:'hash' },
    { key:'var',     label:'Variant Compare',  icon:'layers' },
    { key:'trans',   label:'Analytical Translation', icon:'sparkle' },
  ];

  const Item = ({k, label, icon, count, indent}) =>
    React.createElement('div', { className:`wmm-item ${active===k?'active':''}`, style: indent?{paddingLeft:34}:null, onClick:()=>onNav && onNav(k) },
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
    React.createElement('div', { className:'wmm-sec' }, 'Library'),
    ...navTop.map(n=>React.createElement(Item, { key:n.key, k:n.key, label:n.label, icon:n.icon })),

    React.createElement('div', { className:'wmm-sec' }, 'Corpus'),
    ...TRADITIONS.map(t=>React.createElement(Item, { key:t.key, k:`trad-${t.key}`, label:t.name.replace(/ · .*/,''), icon: ({
      patristic:'feather', parabiblical:'scroll', greek:'book', hebrew:'book', latin:'amphora', qumran:'fragments', vernacular:'globe'
    })[t.key], count:t.docs })),

    React.createElement('div', { className:'wmm-sec' }, 'Study Tools'),
    ...navTools.map(n=>React.createElement(Item, { key:n.key, k:n.key, label:n.label, icon:n.icon })),

    React.createElement('div', { className:'wmm-user' },
      React.createElement('div', { className:'avatar' }, 'DN'),
      React.createElement('div', null,
        React.createElement('div', { className:'name' }, 'Dan Nichols'),
        React.createElement('div', { className:'role' }, 'Accent Network')
      )
    )
  );
}
Object.assign(window, { WmmSidebar });
