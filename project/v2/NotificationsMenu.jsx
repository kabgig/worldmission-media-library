// NotificationsMenu — dropdown anchored under the bell icon in the topbar.
// Shows the user's active "notify-me" subscriptions + recent updates.
// For the v3 mockup, we surface ONE entry: the user has asked to be
// notified when Matthew becomes available in French.
//
// Open state is managed locally by NotificationsBell (the wrapper). The
// menu closes on outside-click and Escape.

function NotificationsMenu({ open, onClose, anchorRef }) {
  const I = window.useI18n();
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current && ref.current.contains(e.target)) return;
      if (anchorRef && anchorRef.current && anchorRef.current.contains(e.target)) return;
      onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    const id = setTimeout(() => document.addEventListener('mousedown', onDoc), 0);
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(id);
      document.removeEventListener('mousedown', onDoc);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  // Small French flag glyph (tricolor bars) — pure SVG, no deps.
  const FrFlag = React.createElement('svg', {
    width: 18, height: 13, viewBox: '0 0 18 13',
    style: { borderRadius: 2, boxShadow: '0 0 0 1px rgba(6,31,39,.14)' }
  },
    React.createElement('rect', { x: 0,  y: 0, width: 6, height: 13, fill: '#0055A4' }),
    React.createElement('rect', { x: 6,  y: 0, width: 6, height: 13, fill: '#FFFFFF' }),
    React.createElement('rect', { x: 12, y: 0, width: 6, height: 13, fill: '#EF4135' })
  );

  // "Matthew" localization — show the book name in the user's current UI language.
  const bookNameLocal = (() => {
    const lang = I.getLang && I.getLang();
    // Tiny local map; falls back to "Matthew".
    const map = {
      en: 'Matthew', es: 'Mateo', ca: 'Mateu',
      fr: 'Matthieu', pt: 'Mateus', de: 'Matthäus',
      it: 'Matteo', nl: 'Matteüs', sw: 'Mathayo'
    };
    return map[lang] || 'Matthew';
  })();

  return React.createElement('div', { className: 'wmm-notif-menu', ref },
    // ── Header
    React.createElement('div', { className: 'wnm-head' },
      React.createElement('div', { className: 'wnm-title' },
        'Notificaciones'
      ),
      React.createElement('button', {
        className: 'wnm-mark-read',
        onClick: (e) => { e.stopPropagation(); /* noop for mockup */ }
      }, 'Marcar como leídas')
    ),

    // ── Tabs (decorative, 1 active)
    React.createElement('div', { className: 'wnm-tabs' },
      React.createElement('button', { className: 'wnm-tab on' }, 'Suscripciones ', React.createElement('span', { className: 'wnm-count' }, '1')),
      React.createElement('button', { className: 'wnm-tab' }, 'Actividad'),
      React.createElement('button', { className: 'wnm-tab' }, 'Encargos')
    ),

    // ── Pending subscription entry ──
    React.createElement('div', { className: 'wnm-section' },
      React.createElement('div', { className: 'wnm-section-head' },
        React.createElement('span', { className: 'wnm-dot pending' }),
        'Esperando disponibilidad',
        React.createElement('span', { className: 'wnm-when' }, 'Solicitado hace 3 días')
      ),

      React.createElement('article', { className: 'wnm-card pending' },
        // left rail — flag + icon badge
        React.createElement('div', { className: 'wnm-card-left' },
          React.createElement('div', { className: 'wnm-flag-stack' },
            FrFlag,
            React.createElement('div', { className: 'wnm-lang-code' }, 'FR')
          )
        ),

        // body
        React.createElement('div', { className: 'wnm-card-body' },
          React.createElement('div', { className: 'wnm-kicker' },
            React.createElement('span', { className: 'wnm-kicker-tag' }, 'Aviso de disponibilidad'),
            React.createElement('span', { className: 'wnm-kicker-sep' }, '·'),
            React.createElement('span', null, 'Evangelio · Nuevo Testamento')
          ),
          React.createElement('h4', { className: 'wnm-card-title' },
            'Te avisaremos cuando ', React.createElement('em', null, bookNameLocal), ' esté disponible en ',
            React.createElement('strong', null, 'francés'), '.'
          ),
          React.createElement('p', { className: 'wnm-card-body-text' },
            'Hoy, 12 de los 28 pasajes de ', bookNameLocal, ' tienen una lectura en francés ',
            '(Mode C · cortesía de Biblica). Te enviaremos un aviso en cuanto se complete ',
            'la primera versión revisada por un lingüista acreditado.'
          ),

          // Progress strip — 12/28
          React.createElement('div', { className: 'wnm-progress' },
            React.createElement('div', { className: 'wnm-progress-bar' },
              React.createElement('span', { style: { width: '43%' } })
            ),
            React.createElement('div', { className: 'wnm-progress-meta' },
              React.createElement('span', null, React.createElement('b', null, '12'), ' / 28 pasajes'),
              React.createElement('span', { className: 'wnm-progress-eta' }, 'ETA aprox. 4–6 semanas')
            )
          ),

          // Actions
          React.createElement('div', { className: 'wnm-actions' },
            React.createElement('button', { className: 'wnm-btn wnm-btn-primary' },
              window.I.bell(13), 'Ajustar aviso'
            ),
            React.createElement('button', { className: 'wnm-btn wnm-btn-ghost' },
              'Ver mapa de cobertura'
            ),
            React.createElement('button', { className: 'wnm-btn wnm-btn-ghost wnm-btn-danger' },
              'Cancelar suscripción'
            )
          ),

          // fine print
          React.createElement('div', { className: 'wnm-fineprint' },
            'Canal: correo a ', React.createElement('strong', null, 'jordan@readsonthetrain.org'),
            ' · Frecuencia: un solo aviso por hito · ',
            React.createElement('a', { className: 'wnm-link' }, 'cambiar preferencias')
          )
        )
      )
    ),

    // ── Recent updates (lighter) ──
    React.createElement('div', { className: 'wnm-section muted' },
      React.createElement('div', { className: 'wnm-section-head' },
        React.createElement('span', { className: 'wnm-dot' }),
        'Actividad reciente'
      ),
      React.createElement('div', { className: 'wnm-mini-row' },
        React.createElement('span', { className: 'wnm-mini-ico' }, window.I.check(12)),
        React.createElement('span', { className: 'wnm-mini-text' },
          'Tu encargo ', React.createElement('strong', null, 'Rom 8:28–30 · Analítico (ca)'),
          ' está listo.'
        ),
        React.createElement('span', { className: 'wnm-mini-time' }, 'ayer')
      ),
      React.createElement('div', { className: 'wnm-mini-row' },
        React.createElement('span', { className: 'wnm-mini-ico seal' }, '✍'),
        React.createElement('span', { className: 'wnm-mini-text' },
          React.createElement('strong', null, 'Martí Cardona'),
          ' ha sellado 3 pasajes nuevos en Romanos.'
        ),
        React.createElement('span', { className: 'wnm-mini-time' }, 'hace 2 días')
      )
    ),

    // ── Footer
    React.createElement('div', { className: 'wnm-foot' },
      React.createElement('a', { className: 'wnm-link' }, 'Ver todas las notificaciones'),
      React.createElement('a', { className: 'wnm-link subtle' }, 'Preferencias de notificación')
    )
  );
}

// NotificationsBell — the topbar button + menu wrapper.
// Drop-in replacement for the plain bell button; shows a red dot when
// there's a pending subscription (always in this mockup).
function NotificationsBell() {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);

  return React.createElement('div', { className: 'wmm-notif-wrap' },
    React.createElement('button', {
      ref: anchorRef,
      className: 'wmm-icon-btn wmm-notif-btn' + (open ? ' on' : ''),
      title: 'Notificaciones',
      'aria-label': 'Notificaciones',
      onClick: (e) => { e.stopPropagation(); setOpen(o => !o); }
    },
      window.I.bell(16),
      // unread indicator
      React.createElement('span', { className: 'wmm-notif-badge' })
    ),
    React.createElement(NotificationsMenu, {
      open,
      onClose: () => setOpen(false),
      anchorRef
    })
  );
}

Object.assign(window, { NotificationsMenu, NotificationsBell });
