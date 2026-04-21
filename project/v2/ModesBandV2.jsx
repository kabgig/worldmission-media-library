// ModesBandV2 — renamed band matching the design addendum:
//   Three peer products (Analytical · Reader's · Annotated) above,
//   Linguist Reviewed as a distinct card below.
// Letters (B / C / D / A) remain as compact shorthand eyebrows.

function ModesBandV2({ onOpenDoc, onOpenAnalytical, onOpenReaders, onOpenAnnotated, onOpenReviewed }) {

  const peers = [
    {
      letter: 'B',
      kicker: 'ANALYTICAL',
      title: 'The Greek where it matters',
      desc: 'A philological read: source word order retained where it clarifies, hot lemmata marked, grammatical voice and aspect preserved. For scholars and serious students.',
      cta: 'Open on Rom 8:28',
      onClick: onOpenAnalytical || onOpenDoc,
    },
    {
      letter: 'C',
      kicker: "READER'S",
      title: 'The prose where it reads',
      desc: 'Naturalized target-language prose with explicit agency and modern register. For public reading and devotional use.',
      cta: 'Open on Rom 8:28',
      onClick: onOpenReaders || onOpenDoc,
    },
    {
      letter: 'D',
      kicker: 'ANNOTATED',
      title: 'The apparatus where you need it',
      desc: 'Four annotation layers over the analytical text — lexical, syntactic, rhetorical, reception. Activates on pericopes where an Analytical exists.',
      cta: 'Open on Rom 8:28',
      onClick: onOpenAnnotated || onOpenDoc,
    }
  ];

  return React.createElement('section', { className: 'wmb-v2' },
    React.createElement('div', { className: 'wmb-head' },
      React.createElement('div', null,
        React.createElement('div', { className: 'wmb-kicker' }, 'Translation products'),
        React.createElement('div', { className: 'wmb-title' },
          'Three ways to read a pericope · ',
          React.createElement('em', null, 'one way to verify')
        )
      ),
      React.createElement('span', {
        className: 'wmb-more',
        onClick: onOpenDoc,
        style: { font: '600 12.5px Roboto', color: 'var(--tan-cyan-600)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }
      }, 'Try on Rom 8:28 ', window.I.arrowRight(13))
    ),

    React.createElement('div', { className: 'wmb-v2-consumer' },
      peers.map(p => React.createElement('div', { key: p.letter, className: 'wmb-card', onClick: p.onClick },
        React.createElement('div', { className: 'wmb-letter' }, p.letter),
        React.createElement('div', { className: 'wmb-k' }, p.kicker),
        React.createElement('div', { className: 'wmb-n' }, p.title),
        React.createElement('div', { className: 'wmb-d' }, p.desc),
        React.createElement('div', { className: 'wmb-cta' }, p.cta + ' ', window.I.arrowRight(13))
      ))
    ),

    // Linguist Reviewed — distinct card below, unchanged aesthetic instinct from prior partner band
    React.createElement('div', { className: 'wmb-v2-partner' },
      React.createElement('div', { className: 'pa-mark' }, 'A'),
      React.createElement('div', { className: 'pa-copy' },
        React.createElement('div', { className: 'pa-kicker' }, 'A · REVIEWED · LINGUIST REVIEWED'),
        React.createElement('h4', null,
          'When an ', React.createElement('em', null, 'expert has stood behind it')
        ),
        React.createElement('p', null,
          'A verification state that attaches to any translation or apparatus. The reviewer — an individual credentialed linguist or a representative from a partner agency (Biblica, La BEC, UBS, Wycliffe, ABS) — signs the pericope and their observations are surfaced alongside the text.'
        ),
        React.createElement('div', { className: 'pa-agencies' },
          ['bib', 'bec', 'ubs', 'wyc', 'abs'].map(c =>
            React.createElement(window.SealBadge, { key: c, code: c, sm: true })
          )
        )
      ),
      React.createElement('div', { className: 'pa-cta' },
        React.createElement('button', { onClick: onOpenReviewed || onOpenDoc },
          'See reviewed pericopes ',
          window.I.arrowRight(13)
        ),
        React.createElement('a', {
          href: '#',
          className: 'pa-cta-sub',
          onClick: (e) => { e.preventDefault(); }
        },
          'For translation agencies — apply for access →'
        )
      )
    )
  );
}
Object.assign(window, { ModesBandV2 });
