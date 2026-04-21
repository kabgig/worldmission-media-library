// Completed Mode B analytical studies.
// Each study is a structured, section-based document that the reader renders
// as the "Analytical study" view. Content is a lightly edited, condensed
// adaptation of source .md files — keeps the substance, tuned for the UI.

window.ANALYTICAL_STUDIES = (function(){

  const STUDIES = [
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'didache-1-1-2',
      ref: 'Didakhé 1:1–2',
      title: 'Didakhé 1:1–2',
      subtitle: 'The Two Ways and the Golden Rule — the catechetical gate of the manuscript',
      lang: 'CAT',
      langLabel: 'Català (IEC)',
      baseText: 'jTauber-Lake · Apostolic Fathers Greek',
      mode: 'B',
      modeLabel: 'Mode B · Autonomous analytical',
      readingTime: '22 min',
      completedOn: '2026-04-20',
      completedBy: 'Marta Vilà',
      signature: 'The catechetical formula shared by 1QS, T. Asher, and the Western text of Acts 15',
      stats: [
        { n: '2',  l: 'verses'  },
        { n: '4',  l: 'parallel witnesses' },
        { n: '3',  l: 'Zadokite links' },
        { n: '12', l: 'key lemmata' }
      ],
      traditionClass: 'patristic',

      map: [
        { id:'standard',  label:'Translation' },
        { id:'greek',     label:'Greek text (Apostolic Fathers)' },
        { id:'word',      label:'Word-by-word' },
        { id:'structure', label:'Two Ways — tradition & structure' },
        { id:'patristic', label:'Zadokite & Western-text parallels' },
        { id:'compare',   label:'Negative vs. positive Golden Rule' }
      ],

      sections: [
        {
          id: 'standard',
          kind: 'passage-plain',
          heading: 'I. Translation',
          note: 'Catalan rendering tuned to the catechetical register. Verse 2 is one long Greek period — preserved here as a single block.',
          verses: [
            { n:1, t:'Hi ha dos camins: un de la vida i un de la mort, i una gran diferència entre els dos camins.' },
            { n:2, t:'Aquest és, doncs, el camí de la vida: primer, estimaràs Déu qui t\u2019ha fet; segon, el teu proïsme com a tu mateix. I tot el que no voldries que et passés a tu, tampoc tu ho facis a un altre.' }
          ]
        },
        {
          id: 'greek',
          kind: 'greek-text',
          heading: 'II. Greek text (Apostolic Fathers, jTauber-Lake)',
          note: 'Codex Hierosolymitanus (1056 CE) is the sole complete Greek witness. Bryennios 1883.',
          blocks: [
            { label:'Didakhé 1.1', t:'Ὁδοὶ δύο εἰσί, μία τῆς ζωῆς καὶ μία τοῦ θανάτου, διαφορὰ δὲ πολλὴ μεταξὺ τῶν δύο ὁδῶν.' },
            { label:'Didakhé 1.2', t:'Ἡ μὲν οὖν ὁδὸς τῆς ζωῆς ἐστιν αὕτη· πρῶτον ἀγαπήσεις τὸν θεὸν τὸν ποιήσαντά σε, δεύτερον τὸν πλησίον σου ὡς σεαυτόν· πάντα δὲ ὅσα ἐὰν θελήσῃς μὴ γίνεσθαί σοι, καὶ σὺ ἄλλῳ μὴ ποίει.' }
          ]
        },
        {
          id: 'word',
          kind: 'word-by-word',
          heading: 'III. Word-by-word',
          pericopes: [
            {
              label: 'The Two Ways heading (1.1)',
              entries: [
                { gk:'ὁδοὶ δύο',            en:'two ways',                   risk:false, parse:'NP',
                  notes:'Catechetical formula, not a Didakhé coinage. Fixed header of a tradition circulating in 1st-c. Palestine — found in 1QS III.13–IV.26 ("two spirits"), T. Asher 1 ("two ways"), Epistle of Barnabas 18–20, Doctrina Apostolorum. The Didakhé is RECEIVING, not inventing.' },
                { gk:'τῆς ζωῆς / τοῦ θανάτου', en:'of the life / of the death', risk:false, parse:'gen qualitative',
                  notes:'Articular genitives: qualitative, not partitive. Not "a way that leads to life" but "THE way whose quality is life." Echoes Dt 30:15 (ראה נתתי לפניך היום את־החיים ואת־הטוב).' },
                { gk:'διαφορὰ δὲ πολλή',    en:'but a great difference',    risk:false, parse:'NP pred',
                  notes:'Apparently redundant, catechetically essential. Warns catechumens the two ways are NOT variants of one tradition or parallel routes to the same end — they are INCOMPATIBLE. No partial commitment is possible.' }
              ]
            },
            {
              label: 'The double commandment (1.2a)',
              entries: [
                { gk:'ἀγαπήσεις',           en:'you shall love',            risk:false, parse:'fut ind act 2sg',
                  notes:'NOT imperative (ἀγάπα/ἀγαπήσον are available). LXX-register future with jussive force — the grammatical voice of the Decalogue and the Shema. The Didakhé pronounces a DIVINE COMMAND, not a suggestion. Same form as οὐ φονεύσεις at 2.2.' },
                { gk:'τὸν θεὸν τὸν ποιήσαντά σε', en:'God who has made you', risk:true, parse:'acc + art participle',
                  notes:'KEY ADDITION. The Shema (Dt 6:5) has only "the LORD your God." The Didakhé compresses to "God" and ADDS the participial epithet "who has made you." The god to be loved is not generic but specifically the CREATOR of the hearer — a catechetical move aimed at Gentile converts abandoning the Greco-Roman pantheon. Parallel move: Paul at Athens (Acts 17:24), Lystra (Acts 14:15), 1 Thess 1:9.' },
                { gk:'τὸν πλησίον σου ὡς σεαυτόν', en:'your neighbor as yourself', risk:false, parse:'LXX quotation',
                  notes:'Lev 19:18 cited VERBATIM from the Septuagint, with no modification. Deliberate: catechumens learn their new faith is direct continuation of Moses\u2019 revelation, not replacement.' }
              ]
            },
            {
              label: 'The negative Golden Rule (1.2b)',
              entries: [
                { gk:'πάντα ὅσα ἐὰν θελήσῃς μὴ γίνεσθαί σοι', en:'whatever you would not want to happen to you', risk:false, parse:'correlative + subj',
                  notes:'Subjunctive protasis with ἐάν + aorist. θελήσῃς — "would-come-to-wish." γίνεσθαι — passive "be done / happen." The construction is Hillel\'s idiom, not Matthew\'s: centered on what happens TO the self, not what one wishes FOR the other.' },
                { gk:'μὴ ποίει',             en:'do not do (keep not doing)',  risk:false, parse:'pres impv act 2sg',
                  notes:'PRESENT imperative of prohibition — durative force: "make it your habit not to do." Different from aorist prohibition (μὴ ποιήσῃς — a single act). The Didakhé asks for an habituated disposition, not one-time restraint.' },
                { gk:'ἄλλῳ',                  en:'to another',               risk:false, parse:'dat sg',
                  notes:'Generic "another" — not restricted to ἀδελφός ("brother") or πλησίον ("neighbor"). Universalizes the rule beyond the covenant community. Important: the Two Ways ethic is being presented to Gentile catechumens, so the scope must extend past Jewish kinship boundaries.' }
              ]
            }
          ]
        },
        {
          id: 'structure',
          kind: 'structure',
          heading: 'IV. Two Ways — tradition & structure',
          movements: [
            { n:'A', label:'Received, not invented', t:'The "two ways" formula is a consolidated 1st-c. Palestinian catechetical tradition. 1QS III.13–IV.26 (Zadokite Community Rule, "two spirits"); Testament of Asher 1 ("two ways, two inclinations"); Epistle of Barnabas 18–20 (near-identical wording); Doctrina Apostolorum (Latin, separate preservation). The Didakhé is a node in this web, not its origin.' },
            { n:'B', label:'Zadokite → Didakhé refinement', t:'1QS speaks of TWO SPIRITS placed by God INSIDE the human — anthropological-metaphysical, tending toward determinism. The Didakhé speaks of TWO WAYS to be chosen — practical-itinerary, voluntarist. The Jesus movement has inherited the Zadokite dualist frame but opened it to moral freedom.' },
            { n:'C', label:'Double commandment + Golden Rule', t:'Verse 2 is a single period with three parts. (1) First commandment sets DIRECTION toward God. (2) Second commandment sets DIRECTION toward neighbor. (3) The negative Golden Rule gives the OPERATIVE CRITERION to translate direction into concrete conduct. Direction × criterion — a complete ethical seed.' }
          ],
          chiasm: {
            title: 'Pedagogical progression across 1.1–2',
            lines: [
              { k:'A',  t:'Two ways (ὁδοί) — the frame' },
              { k:'B',  t:'Love God the Creator (πρῶτον)' },
              { k:'B\u2032', t:'Love the neighbor as self (δεύτερον)' },
              { k:'A\u2032', t:'Negative Golden Rule — the operative criterion' }
            ],
            conclusion: 'Chapters 2–3 then expand the negative rule into concrete prohibitions (οὐ φονεύσεις, οὐ μοιχεύσεις…). The pedagogy moves prohibition → precept before moving to positive command — the Sermon echoes arrive only at 1.3–5.'
          }
        },
        {
          id: 'patristic',
          kind: 'patristic',
          heading: 'V. Zadokite & Western-text parallels',
          thesis: 'The Didakhé\u2019s opening pericope is a node in a catechetical web: 1QS, T. Asher, Barnabas, the Doctrina Apostolorum, and — most consequentially — the Western text of Acts 15 all preserve the same fused formula of "two ways + Golden Rule." The Alexandrian text of Acts 15 has dropped the Golden Rule; Codex Bezae preserves it.',
          voices: [
            { name:'Community Rule (1QS)', dates:'c. 100 BCE', work:'Cave 1 · Serekh ha-Yaḥad III.13–IV.26',
              points:[
                'The Maskil is to teach the sons of light concerning "two spirits" God has placed in man — the spirit of truth and the spirit of falsehood — and the moral catalogues attached to each.',
                'Didakhé 1.1 inherits the dualist frame almost verbatim but substitutes ὁδοί (ways) for רוחות (spirits): a shift from metaphysical determinism to voluntarist choice.',
                'The vice/virtue catalogues in 1QS IV closely parallel Didakhé chapters 2–5 — the same inventory, reorganized under the two-way header.'
              ]
            },
            { name:'Testament of Asher', dates:'2nd–1st c. BCE', work:'T. Asher 1:3, 1:5 (T12P)',
              points:[
                '"Two ways God has given the sons of men, and two inclinations, and two modes of action… there are two ways, of good and of evil."',
                'Uses the exact idiom ὁδοὶ δύο — the same lexical header the Didakhé will adopt.',
                'T12P is preterocanonical, probably pre-Christian in its core strata, already circulating in Greek when the Didakhé is compiled.'
              ]
            },
            { name:'Hillel the Elder', dates:'c. 20 BCE', work:'b. Shabbat 31a',
              points:[
                '"That which is hateful to you, do not do to your neighbor — this is the whole Torah; the rest is commentary."',
                'The negative-form Golden Rule is rabbinic idiom, anterior to Jesus. Tobit 4:15 ("What you hate, do to no one") attests it in the 3rd–2nd c. BCE.',
                'Philo, Hypothetica 7.6 ("What one does not wish to suffer, let him not do to another") shows it in Alexandrian Jewish literature by the early 1st c. CE.'
              ]
            },
            { name:'Codex Bezae at Acts 15:29', dates:'5th c. ms, 2nd c. text', work:'Western text of Acts',
              points:[
                'Bezae appends to the Apostolic Decree: καὶ ὅσα μὴ θέλουσιν ἑαυτοῖς γίνεσθαι, ἑτέροις μὴ ποιεῖτε — "and whatever they would not wish to happen to themselves, let them not do to others."',
                'Lexically and syntactically IDENTICAL to Didakhé 1.2b. Same verb (γίνεσθαι), same structure (ὅσα μὴ θέλουσιν γίνεσθαι… μὴ ποιεῖτε), same negative form.',
                'Best hypothesis: both draw independently on a shared Judeo-Palestinian catechetical formula. Neither can be the source of the other (the Didakhé is 50–100 CE; the Western text of Acts is 2nd c. or earlier). The Alexandrian text, lacking the Golden Rule, is an abbreviation — not the Bezae expansion.',
                'Implication for Acts 15: the Jerusalem decree in its primitive form was not only four ritual prohibitions (idol-meat, blood, strangled, porneia) but also a POSITIVE ETHICAL SUMMARY — the Golden Rule. Alexandrian transmission lost this. Bezae preserved it.'
              ]
            }
          ]
        },
        {
          id: 'compare',
          kind: 'comparison-table',
          heading: 'VI. Negative vs. positive Golden Rule',
          note: 'Two formulations, two moral logics. The Didakhé and the Western text of Acts preserve the negative; Matthew and Luke transmit the positive.',
          rows: [
            { greek:'ὅσα μὴ θέλουσιν… μὴ ποιεῖτε',                      standard:'Negative Golden Rule',               analytical:'Harm-limitation rule',   gain:'Compliance possible without any action. Jewish, pre-Christian; attested in Tobit, Hillel, Philo, 2 Enoch.' },
            { greek:'πάντα ὅσα ἂν θέλητε… οὕτως ποιεῖτε (Mt 7:12)',    standard:'Positive Golden Rule',               analytical:'Benefit-initiation rule',gain:'Requires active initiative. Mt and Lk (6:31) — widely regarded as a Jesuanic inversion of the inherited negative form.' },
            { greek:'Didakhé 1.2b vs. Acts 15:29 (Bezae)',               standard:'Near-verbatim parallel',             analytical:'Shared catechetical source', gain:'Both draw on a pre-existing Judeo-Palestinian formula; neither depends on the other.' },
            { greek:'Alexandrian Acts 15:29',                            standard:'Four prohibitions only',             analytical:'Formula truncated',      gain:'Western text is primitive; Alexandrian omits the ethical summary. Reverses the usual "Bezae expands" assumption for this verse.' },
            { greek:'Didakhé 1.2a "God who has made you"',               standard:'Shema of Dt 6:5',                    analytical:'Creator-specific addition', gain:'Gentile-catechumen adaptation: the God to be loved is the personal Creator, not the local deity. Mirrors Acts 14:15 and 17:24.' },
            { greek:'Didakhé order: God → neighbor → Golden Rule',       standard:'Mk 12:29–31 / Mt 22:37–39',          analytical:'Standard apostolic order', gain:'Not controversial — the Didakhé codifies what was already the apostolic catechetical pattern.' }
          ]
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────────
    {
      id: 'rom-9',
      ref: 'Romans 9:1–33',
      title: 'Romans 9',
      subtitle: 'Election, hardening, and the righteousness that comes from faithfulness',
      lang: 'CAT',
      langLabel: 'Català (IEC)',
      baseText: 'THGNT',
      mode: 'B',
      modeLabel: 'Mode B · Complete analytical apparatus',
      readingTime: '38 min',
      completedOn: '2026-03-14',
      completedBy: 'Marta Vilà',
      signature: 'The patristic consensus reads Paul against Augustine and Calvin',
      stats: [
        { n: '33',  l: 'verses'     },
        { n: '8',   l: 'OT citations'},
        { n: '6',   l: 'pre-Nicene voices' },
        { n: '871', l: 'source lines'}
      ],
      traditionClass: 'greek',

      // Movement headers for the vertical "map" on the left of the study.
      map: [
        { id:'standard',   label:'Standard translation' },
        { id:'retrans',    label:'Analytical retranslation' },
        { id:'greek',      label:'Greek text (THGNT)' },
        { id:'word',       label:'Word-by-word' },
        { id:'structure',  label:'Structural observation' },
        { id:'patristic',  label:'Pre-Nicene patristic reception' },
        { id:'compare',    label:'Augustine / Calvin vs. the Greek' }
      ],

      // Rendered in order. Each section has a kind + payload.
      sections: [
        {
          id: 'standard',
          kind: 'passage-plain',
          heading: 'I. Standard translation (BCI-orientation)',
          note: 'Included only for orientation. The analytical retranslation below is the working text.',
          verses: [
            { n:1,  t:'Us parlo amb veritat en Crist — no menteixo; la meva consciència m\u2019ho testifica en l\u2019Esperit Sant —' },
            { n:2,  t:'que tinc gran tristor i dolor incessant en el cor.' },
            { n:3,  t:'Perquè jo mateix hauria desitjat repetidament ser anatema, apartat de Crist, a favor dels meus germans, dels meus consanguinis segons la carn.' },
            { n:4,  t:'Són israelites, i els pertanyen l\u2019adopció, la glòria, els pactes, la legislació, el culte i les promeses.' },
            { n:13, t:'Tal com roman escrit: «Vaig estimar Jacob, i vaig rebutjar Esaú.»' },
            { n:16, t:'Per tant, no depèn del qui vol ni del qui s\u2019esforça, sinó de Déu, qui fa misericòrdia.' },
            { n:18, t:'Així doncs, té misericòrdia de qui vol, i endureix constantment qui vol.' },
            { n:22, t:'I si Déu, volent manifestar la seva ira i donar a conèixer el seu poder, ha suportat amb gran paciència uns vasos d\u2019ira disposats per a la destrucció,' },
            { n:23, t:'per tal de manifestar la riquesa de la seva glòria sobre uns vasos de misericòrdia que havia preparat d\u2019antuvi per a la glòria —' },
            { n:33, t:'tal com roman escrit: «Heus aquí que poso a Sió una pedra d\u2019entrebanc i una roca d\u2019escàndol; i qui cregui en ella no quedarà decebut.»' }
          ]
        },
        {
          id: 'retrans',
          kind: 'passage-annotated',
          heading: 'II. Analytical retranslation (Mode B)',
          note: 'Bracketed gloss surfaces the Greek information that standard translations silently drop. Bolded terms are high-risk double-register words.',
          verses: [
            { n:3,  t:'Perquè jo mateix estava ',           tags:[{t:'repetidament desitjant',gk:'ηὐχόμην — imperfect iteratiu'}], t2:' que jo mateix fos ', tags2:[{t:'anatema',gk:'ἀνάθεμα — self-anathema, covenantal cut-off'}], t3:', apartat de Crist, a favor dels meus germans.' },
            { n:11, t:'Mentre encara no eren nascuts i no havien fet res de bo ni de dolent — per tal que el ', tags:[{t:'propòsit',gk:'πρόθεσις — "set-before", teleological design'}], t2:' de Déu segons l\u2019', tags2:[{t:'elecció',gk:'ἐκλογή — covenant-designation, not arbitrary selection'}], t3:' es mantingués dempeus, no per obres sinó per qui crida —' },
            { n:18, t:'Així doncs, té misericòrdia de qui vol, i ', tags:[{t:'endureix constantment',gk:'σκληρύνει — present iterative: continuing action, not eternal decree'}], t2:' qui vol.' },
            { n:22, t:'I si Déu, volent manifestar la seva ira, ha suportat amb gran paciència uns vasos d\u2019ira ', tags:[{t:'disposats',gk:'κατηρτισμένα — perfect passive, AGENT AMBIGUOUS'}], t2:' per a la destrucció —' },
            { n:23, t:'per tal de manifestar la riquesa de la seva glòria sobre uns vasos de misericòrdia que ', tags:[{t:'Ell havia preparat d\u2019antuvi',gk:'προητοίμασεν — aorist active: GOD is explicit agent'}], t2:' per a la glòria —' },
            { n:30, t:'Els pobles pagans que no perseguien la justícia l\u2019han aconseguida, és a dir, una ', tags:[{t:'justícia que procedeix de la confiança-lleialtat',gk:'δικαιοσύνη ἐκ πίστεως — πίστις holds both "faith" and "covenant fidelity"'}], t2:';' }
          ]
        },
        {
          id: 'greek',
          kind: 'greek-text',
          heading: 'III. Greek text (THGNT)',
          note: 'Tyndale House Greek New Testament, 2017. Full pericope.',
          blocks: [
            { label:'Rom 9:1–5',   t:'Ἀλήθειαν λέγω ἐν Χριστῷ, οὐ ψεύδομαι, συμμαρτυρούσης μοι τῆς συνειδήσεώς μου ἐν πνεύματι ἁγίῳ, ὅτι λύπη μοί ἐστιν μεγάλη καὶ ἀδιάλειπτος ὀδύνη τῇ καρδίᾳ μου. ηὐχόμην γὰρ αὐτὸς ἐγὼ ἀνάθεμα εἶναι ἀπὸ τοῦ Χριστοῦ ὑπὲρ τῶν ἀδελφῶν μου, τῶν συγγενῶν μου κατὰ σάρκα…' },
            { label:'Rom 9:10–13', t:'Οὐ μόνον δέ, ἀλλὰ καὶ Ῥεβέκκα ἐξ ἑνὸς κοίτης ἔχουσα, Ἰσαὰκ τοῦ πατρὸς ἡμῶν· μήπω γὰρ γεννηθέντων μηδὲ πράξαντων τι ἀγαθὸν ἢ κακόν, ἵνα ἡ κατ\u2019 ἐκλογὴν πρόθεσις τοῦ θεοῦ μένῃ, οὐκ ἐξ ἔργων ἀλλ\u2019 ἐκ τοῦ καλοῦντος… Τὸν Ἰακὼβ ἠγάπησα, τὸν δὲ Ἠσαῦ ἐμίσησα.' },
            { label:'Rom 9:19–24', t:'Ἐρεῖς μοι οὖν, Τί ἔτι μέμφεται; τῷ γὰρ βουλήματι αὐτοῦ τίς ἀνθέστηκεν;… εἰ δὲ θέλων ὁ θεὸς ἐνδείξασθαι τὴν ὀργὴν καὶ γνωρίσαι τὸ δυνατὸν αὐτοῦ, ἤνεγκεν ἐν πολλῇ μακροθυμίᾳ σκεύη ὀργῆς κατηρτισμένα εἰς ἀπώλειαν, ἵνα γνωρίσῃ τὸν πλοῦτον τῆς δόξης αὐτοῦ ἐπὶ σκεύη ἐλέους, ἃ προητοίμασεν εἰς δόξαν…' },
            { label:'Rom 9:30–33', t:'Τί οὖν ἐροῦμεν; ὅτι ἔθνη τὰ μὴ διώκοντα δικαιοσύνην κατέλαβεν δικαιοσύνην, δικαιοσύνην δὲ τὴν ἐκ πίστεως· Ἰσραὴλ δὲ διώκων νόμον δικαιοσύνης εἰς νόμον οὐκ ἔφθασεν… καθὼς γέγραπται, Ἰδοὺ τίθημι ἐν Σιὼν λίθον προσκόμματος καὶ πέτραν σκανδάλου, καὶ ὁ πιστεύων ἐπ\u2019 αὐτῷ οὐ καταισχυνθήσεται.' }
          ]
        },
        {
          id: 'word',
          kind: 'word-by-word',
          heading: 'IV. Word-by-word per pericope',
          pericopes: [
            {
              label: 'Pericope 1 · Rom 9:1–5 · Paul\u2019s lament and Israel\u2019s privilege',
              entries: [
                { gk:'ἀνάθεμα',  en:'anathema',        risk:false, parse:'noun',
                  notes:'Judicial-covenantal formula: total cut-off from covenant people, expulsion. Paul\u2019s ηὐχόμην (imperfect iterative) means "I was repeatedly wishing" — a recurrent, contemplative longing, not a sustained volition.' },
                { gk:'υἱοθεσία', en:'adoption',        risk:false, parse:'noun',
                  notes:'Corporate adoption; a juridical-covenantal incorporation into God\u2019s family (cf. Ex 6:7). Not individual predestination — a collective conferral of status.' },
                { gk:'κατὰ σάρκα', en:'according to the flesh', risk:false, parse:'prep + acc',
                  notes:'Marks the boundary between ethnic descent and covenant election. Sets up the central tension: covenant privilege ≠ blood descent alone.' }
              ]
            },
            {
              label: 'Pericope 2 · Rom 9:6–13 · Election as covenantal designation, not lineage',
              entries: [
                { gk:'σπέρμα vs. τέκνα', en:'seed vs. children', risk:false, parse:'noun pair',
                  notes:'σπέρμα = the covenant line (bearers of the promise). τέκνα = potential family members, the biologically born. Paul\u2019s paradox: not all τέκνα of Abraham are σπέρμα.' },
                { gk:'ἐκλογή',   en:'election',        risk:true, parse:'noun',
                  notes:'HIGH-RISK double register. (A) Forensic: "selection, act of choosing". (B) Relational: "called-out, designation for a role". Pre-Nicene fathers uniformly took the RELATIONAL sense — designation of Jacob and Esau for different covenant roles, not arbitrary predestination. Augustine and Calvin imported a forensic predestinationism; the Greek permits but does not demand it.' },
                { gk:'πρόθεσις', en:'purpose, set-before', risk:false, parse:'noun',
                  notes:'"Placing-before" (verbal noun of πρό-τίθημι). Indicates God\u2019s teleological intention: the pairing κατ\u2019 ἐκλογὴν πρόθεσις = "according to (covenant) election, his purpose-design." Not abstract prescience — purposive planning of salvation history.' },
                { gk:'ἐμίσησα',  en:'I hated / rejected', risk:true, parse:'aor act ind 1s',
                  notes:'In Semitic covenant language, not emotional but functional designation (cf. Lk 14:26: "hate" = non-priority). At Malachi 1:2–3 it is a retrospective evaluation of national trajectories — Israel chosen, Edom excluded. NOT individualized.' }
              ]
            },
            {
              label: 'Pericope 4 · Rom 9:19–23 · The potter analogy; asymmetry of vessels',
              entries: [
                { gk:'κατηρτισμένα', en:'having been prepared (pass.)', risk:true, parse:'perf mid/pass ptcp',
                  notes:'Perfect passive; AGENT UNSPECIFIED. Can be reflexive (they prepared themselves), permissive (were allowed to be), or divine. Pre-Nicene consensus: the passive reflects God\u2019s permissive action — not primary causation.' },
                { gk:'προητοίμασεν', en:'he prepared beforehand', risk:false, parse:'aor act ind 3s',
                  notes:'Aorist ACTIVE voice with GOD as explicit agent. The deliberate asymmetry with κατηρτισμένα (v.22 passive) is textually significant: mercy is God\u2019s primary will; hardening is reactive.' },
                { gk:'μακροθυμία', en:'longsuffering',  risk:false, parse:'noun',
                  notes:'Patient endurance. "Endured with great μακροθυμία" describes God\u2019s TEMPORAL posture — implies duration, toleration, possibility of change. Cannot coexist with eternal, immutable predestination.' }
              ]
            },
            {
              label: 'Pericope 6 · Rom 9:30–33 · Righteousness by faithfulness vs. works',
              entries: [
                { gk:'πίστις', en:'faith / fidelity', risk:true, parse:'noun',
                  notes:'HIGH-RISK double register. Subjective (faith, trust) + objective (faithfulness, covenant fidelity). The Hebrew underneath (אֱמוּנָה) holds both simultaneously. "Confiança-lleialtat" in the retranslation preserves both registers.' },
                { gk:'λίθος προσκόμματος', en:'stone of stumbling', risk:false, parse:'NP',
                  notes:'Citation of Is 8:14 LXX. Israel stumbled because it pursued δικαιοσύνη by works, not faithfulness. The stone is Christ (cf. 1 Cor 10:4, 1 Pet 2:6–8).' }
              ]
            }
          ]
        },
        {
          id: 'structure',
          kind: 'structure',
          heading: 'V. Structural observation',
          movements: [
            { n:'I',   label:'Rom 9:1–5 — Lament',              t:'Paul\u2019s pastoral and emotional preface. Establishes the stakes: Israel\u2019s corporate privilege is irrevocable. Eight privileges enumerated.' },
            { n:'II',  label:'Rom 9:6–13 — Genealogical sieve', t:'Redefinition of "Israel" and "seed" as covenant terms, not fleshly. Resolved by appeal to the Jacob/Esau parable and the OT election narratives.' },
            { n:'III', label:'Rom 9:14–23 — Defense of divine justice', t:'Diatribe format with anticipated objections. Culminates in the ASYMMETRY: passive "vessels of wrath" vs. active "prepared vessels of mercy" (vv.22–23).' },
            { n:'IV',  label:'Rom 9:24–33 — Remnant & calling', t:'Extension to Gentiles, salvation of the remnant, and the final paradox: Gentiles received righteousness without pursuing it; Israel pursued it and stumbled.' }
          ],
          chiasm: {
            title: 'Chiasm at vv.30–33',
            lines: [
              { k:'A',  t:'Gentiles (μὴ διώκοντα) attained δικαιοσύνην ἐκ πίστεως (v.30)' },
              { k:'B',  t:'Israel (διώκων) νόμον δικαιοσύνης did not reach νόμον (v.31)' },
              { k:'B′', t:'Why? Not ἐκ πίστεως but ὡς ἐξ ἔργων (v.32a)' },
              { k:'A′', t:'Israel stumbled over λίθον προσκόμματος (v.32b–33)' }
            ],
            conclusion: 'Active pursuit (διώκω) failed; passive non-pursuit (μὴ διώκω) attained. The pivot is METHOD: πίστις vs. ἔργα.'
          }
        },
        {
          id: 'patristic',
          kind: 'patristic',
          heading: 'VI. Pre-Nicene patristic reception',
          thesis: 'No pre-Nicene father read Romans 9 as unconditional individual predestination to heaven or hell. That doctrine emerges with Augustine\u2019s anti-Pelagian polemic (post-412 CE) and is systematized by Calvin (Institutio III.21–24, 1559). The patristic tradition read Romans 9 corporately — God elects Israel as a people, foreknows their responses, and executes mercy or judgment in view of covenant stance. Hardening is therapeutic and responsive; election serves a purpose (πρόθεσις), not an arbitrary will.',
          voices: [
            {
              name: 'Origen of Alexandria',
              dates: 'c. 184–253',
              work: 'Commentary on Romans 7–8; De Principiis 2–3',
              points: [
                'Foreknowledge ≠ causation. God knows future choices without compelling them.',
                'The sun/wax/clay principle: the SAME sun melts wax and hardens clay. Difference is in the MATERIAL (human response), not the CAUSE (divine action).',
                'Pharaoh hardens himself (Ex 8:15, 32; 9:34) AND God hardens him (Ex 7:3; 10:1, 20, 27) — mutual causality, not monadic decree.',
                'The v.22 passive (κατηρτισμένα) vs. v.23 active (προητοίμασεν) asymmetry shows God\u2019s bias toward mercy: hardening is reactive, mercy is primary.'
              ]
            },
            {
              name: 'Irenaeus of Lyon',
              dates: 'c. 130–202',
              work: 'Adversus Haereses 3–4; Demonstration of Apostolic Preaching',
              points: [
                'Election is corporate, not individualized. Israel chosen as a people to be "firstfruits of the nations."',
                'God does not force Pharaoh\u2019s heart closed — God WITHDRAWS prevenient grace. Hardening = permission of the chosen resistance.',
                'Sovereignty works by persuasion, not coercion (foundational principle).',
                'Israel\u2019s rejection is not final: Romans 11 (olive tree) shows Israel can be "re-grafted." The hardening of Romans 9 is provisional, not eternal damnation.'
              ]
            },
            {
              name: 'Justin Martyr',
              dates: 'c. 100–165',
              work: 'First Apology; Dialogue with Trypho',
              points: [
                'God\u2019s foreknowledge is CERTAIN but does not NECESSITATE outcomes.',
                'Prophecy DESCRIBES what will happen; it does not FORCE it.',
                '"If the Spirit foresaw all men would be evil, he would not have created them… God foreknew what would happen, but gave free will to all" (Dialogue 141).'
              ]
            },
            {
              name: 'Clement of Alexandria',
              dates: 'c. 150–215',
              work: 'Stromata 4.23, 4.26; Protrepticus 10',
              points: [
                'God foreknows those who will believe (προγινώσκει τοὺς πιστεύσοντας). Foreknowledge is based on foresight of free choice.',
                '"God saves those who wish to be saved; he does not force the unwilling" (Stromata 4.23).',
                'Grace is attractive (ἑλκτική), not coercive. Christ draws all to himself (John 12:32), but individuals must consent.'
              ]
            },
            {
              name: 'Tertullian of Carthage',
              dates: 'c. 155–240',
              work: 'Adversus Marcionem; Adversus Praxean',
              points: [
                'The potter analogy demonstrates ONE God (not two) with sovereign authority — functional designation, not ontological condemnation.',
                'Pharaoh\u2019s hardening is God\u2019s response to obstinacy, not arbitrary action.',
                'Jacob and Esau represent nations/covenant streams — Tertullian resists reading Romans 9 as proof of individual predestination.'
              ]
            }
          ]
        },
        {
          id: 'compare',
          kind: 'greek-vs-calvin',
          heading: 'VII. Greek reading vs. Calvinist reading',
          note: 'Where Calvin\u2019s Institutio (1559) silently rewrites the grammar.',
          rows: [
            { feature:'κατηρτισμένα (v.22)',  greek:'Perfect passive; AGENT AMBIGUOUS',              calvin:'Divine predestination to damnation',      comment:'Erases the passive ambiguity' },
            { feature:'προητοίμασεν (v.23)',  greek:'Aorist active; God explicitly prepares mercy',  calvin:'Same — both actively predestined by God', comment:'Erases the asymmetry' },
            { feature:'σκληρύνει (v.18)',     greek:'Present iterative; temporal process',            calvin:'Eternal decree in present-tense dress',   comment:'Eliminates the temporal dimension' },
            { feature:'ἤνεγκεν (v.22)',       greek:'Aorist; endured with patience',                  calvin:'Eternal purpose unfolding in time',       comment:'Collapses the temporal narrative' },
            { feature:'ἐκλογή (v.11)',        greek:'Covenant designation',                           calvin:'Predestination (individual selection)',   comment:'Shifts register from forensic-relational to metaphysical' }
          ]
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────────
    {
      id: 'zech-14',
      ref: 'Zechariah 14:16–19',
      title: 'Zechariah 14',
      subtitle: 'The nations go up to keep the feast',
      lang: 'EN',
      langLabel: 'English',
      baseText: 'LXX (Rahlfs-Hanhart) + MT (BHS)',
      mode: 'B',
      modeLabel: 'Mode B · Complete analytical apparatus',
      readingTime: '24 min',
      completedOn: '2026-03-22',
      completedBy: 'Marta Vilà',
      signature: 'A stunning reversal: attackers become worshipers',
      stats: [
        { n: '4',   l: 'verses'          },
        { n: '4',   l: 'LXX-MT divergences' },
        { n: '7',   l: 'library witnesses' },
        { n: '2',   l: 'traditions traced' }
      ],
      traditionClass: 'hebrew',

      map: [
        { id:'standard',  label:'Standard translation (NRSV)' },
        { id:'greek',     label:'Greek text (LXX) + MT parallel' },
        { id:'word',      label:'Word-by-word (Greek)' },
        { id:'structure', label:'Structural observation' },
        { id:'retrans',   label:'Analytical retranslation' },
        { id:'patristic', label:'Pre-Nicene reception' }
      ],

      sections: [
        {
          id:'standard',
          kind:'passage-plain',
          heading:'I. Standard translation (NRSV)',
          verses:[
            { n:16, t:'Then all who survive of all the nations that have come against Jerusalem shall go up year after year to worship the King, the LORD of hosts, and to keep the festival of booths.' },
            { n:17, t:'If any of the families of the earth do not go up to Jerusalem to worship the King, the LORD of hosts, there will be no rain upon them.' },
            { n:18, t:'And if the family of Egypt do not go up and present themselves, then on them shall come the plague that the LORD inflicts on the nations that do not go up to keep the festival of booths.' },
            { n:19, t:'Such shall be the punishment of Egypt and the punishment of all the nations that do not go up to keep the festival of booths.' }
          ]
        },
        {
          id:'greek',
          kind:'lxx-mt-parallel',
          heading:'II. Greek text (LXX) with MT parallel',
          rows:[
            { n:16, lxx:'Καὶ ἔσται ὅσοι ἐὰν ὑπολειφθῶσιν ἐκ πάντων τῶν ἐθνῶν τῶν ἐλθόντων ἐπὶ Ιερουσαλημ, καὶ ἀναβήσονται κατ\u2019 ἐνιαυτὸν τοῦ προσκυνῆσαι τῷ βασιλεῖ κυρίῳ παντοκράτορι καὶ τοῦ ἑορτάσαι τὴν ἑορτὴν τῆς σκηνοπηγίας.',
                   mt:'וְהָיָה֗ כָּל־הַנּוֹתָר֙ מִכָּל־הַגּוֹיִ֔ם הַבָּאִ֖ים עַל־יְרוּשָׁלָ֑͏ִם וְעָל֞וּ מִדֵּ֧י שָׁנָ֣ה בְשָׁנָ֗ה לְהִשְׁתַּחֲוֺ֛ת לְמֶ֥לֶךְ יְהוָ֖ה צְבָא֑וֹת וְלָחֹ֖ג אֶת־חַ֥ג הַסֻּכּֽוֹת׃' },
            { n:17, lxx:'Καὶ ἔσται ὅσοι ἐὰν μὴ ἀναβῶσιν… καὶ οὗτοι ἐκείνοις προστεθήσονται· οὐκ ἔσται ἐπ\u2019 αὐτοὺς ὑετός.',
                   mt:'וְהָיָ֡ה אֲשֶׁ֣ר לֹֽא־יַעֲלֶה֩ … וְלֹ֥א עֲלֵיהֶ֖ם יִהְיֶ֥ה הַגָּֽשֶׁם׃' },
            { n:18, lxx:'Ἐὰν δὲ φυλὴ Αἰγύπτου μὴ ἀναβῇ μηδὲ ἔλθῃ, καὶ ἐπὶ τούτους ἔσται ἡ πτῶσις…',
                   mt:'וְאִם־מִשְׁפַּ֤חַת מִצְרַ֙יִם֙ לֹֽא־תַעֲלֶ֣ה … תִּהְיֶ֣ה הַמַּגֵּפָ֗ה …' },
            { n:19, lxx:'Αὕτη ἔσται ἡ ἁμαρτία Αἰγύπτου καὶ ἡ ἁμαρτία πάντων τῶν ἐθνῶν…',
                   mt:'זֹ֥את תִּהְיֶ֖ה חַטַּ֣את מִצְרָ֑יִם וְחַטַּאת֙ כָּל־הַגּוֹיִ֔ם…' }
          ],
          divergences:[
            { token:'LORD of hosts (v.16)',  lxx:'κυρίῳ παντοκράτορι ("Lord Almighty")', mt:'יְהוָ֖ה צְבָאוֹת ("YHWH of Armies")',
              cls:'Class 4', note:'LXX translates צְבָאוֹת with παντοκράτωρ — cosmic sovereignty rather than the martial register.' },
            { token:'plague (v.18)',         lxx:'ἡ πτῶσις ("the fall / ruin")',          mt:'הַמַּגֵּפָה ("the plague / blow")',
              cls:'Class 3', note:'MT uses מַגֵּפָה (same root as the Egyptian plagues). LXX uses πτῶσις — broader collapse, not specifically disease.' },
            { token:'sin (v.19)',             lxx:'ἡ ἁμαρτία ("sin")',                     mt:'חַטַּאת ("sin" or "sin-offering")',
              cls:'Class 4', note:'Hebrew חַטַּאת is double-register: both the offense AND the purification-offering. LXX renders only the sin-register. MT may be saying: the refusal IS ITSELF the sin-offering they owe.' },
            { token:'v.17 structure',         lxx:'+ καὶ οὗτοι ἐκείνοις προστεθήσονται',    mt:'(absent)',
              cls:'Class 3', note:'LXX adds: those who don\u2019t go up will be "added to" the punished nations. Creates a cumulative judgment logic absent from MT.' }
          ]
        },
        {
          id:'word',
          kind:'word-by-word',
          heading:'III. Word-by-word',
          pericopes:[
            {
              label: 'Verse 16 · Survivors go up to worship',
              entries: [
                { gk:'ὑπολειφθῶσιν',   en:'may be left behind', risk:false, parse:'aor pass subj 3p',
                  notes:'Remnant theology (שְׁאֵרִית / ὑπόλειμμα). Survivors of a prior disaster. Here: survivors of the eschatological battle of Zech 14:1–15.' },
                { gk:'ἀναβήσονται',     en:'they shall go up',    risk:false, parse:'fut mid ind 3p',
                  notes:'Pilgrimage verb. Direct echo of Is 2:2–3 / Mic 4:1–2 ("let us go up to the mountain of the Lord"). The prophet is deliberately citing.' },
                { gk:'προσκυνῆσαι',     en:'to prostrate-before', risk:true, parse:'aor act inf',
                  notes:'HIGH-RISK double register. (A) Physical prostration, body-act before a king. (B) Spiritual submission. Greek holds both; English "worship" has lost the bodily dimension.' },
                { gk:'παντοκράτορι',    en:'Almighty, All-Ruler', risk:false, parse:'noun dat sg',
                  notes:'LXX\u2019s re-interpretive rendering of צְבָאוֹת. Replaces military imagery with cosmic sovereignty. Received into Christian liturgy via the Sanctus.' },
                { gk:'σκηνοπηγία',      en:'tent-pitching (Tabernacles)', risk:false, parse:'noun gen sg',
                  notes:'Compound: σκηνή ("tent") + πήγνυμι ("to fix, pitch"). Literally "pitching of tents" — an action-noun. "Booths" / "Tabernacles" lose the verb inside the noun.' }
              ]
            },
            {
              label: 'Verse 18–19 · Egypt and the sin-offering',
              entries: [
                { gk:'πατάξει',   en:'he will strike',          risk:false, parse:'fut act ind 3s',
                  notes:'LXX standard rendering of נָכָה / נָגַף. Exodus language: God "struck" Egypt with plagues. The typology is deliberate — Egypt archetypally struck by God.' },
                { gk:'πτῶσις',    en:'fall, ruin, calamity',    risk:false, parse:'noun nom sg',
                  notes:'LXX chose πτῶσις rather than the more specific πληγή ("plague"). Broadens from pestilence to comprehensive ruin.' },
                { gk:'ἁμαρτία',   en:'sin (also: sin-offering)', risk:true, parse:'noun nom sg',
                  notes:'CRITICAL loss in LXX. MT חַטַּאת means BOTH "sin" AND "sin-offering" (purification sacrifice). LXX renders only the sin-register. NRSV/ESV/KJV all paraphrase as "punishment" — a word in neither Hebrew nor Greek, silently eliminating both registers.' }
              ]
            }
          ]
        },
        {
          id:'structure',
          kind:'structure',
          heading:'IV. Structural observation',
          movements:[
            { n:'A', label:'Conditional eschatology',       t:'Survivors of the eschatological battle (vv.1–15) — those who came AGAINST Jerusalem — go up annually to worship. Refusal → no rain. Egypt (rain-independent via the Nile) gets a different punishment: the πτῶσις/מַגֵּפָה.' },
            { n:'B', label:'The σκηνοπηγία inclusio',       t:'"Feast of Tabernacles" appears in vv.16, 18, 19 — framing the whole passage. The feast IS the subject. Harvest + dwelling + consummation + water/light.' },
            { n:'C', label:'The Egypt exception',           t:'Egypt = typological. Delivered from (first exodus), plagued (מַגֵּפָה / πτῶσις), rain-independent. The Exodus pattern is not over — it continues into the eschaton.' },
            { n:'D', label:'The paradox (the heart of it)', t:'The "survivors" are EXPLICITLY the nations that came up against Jerusalem (τῶν ἐλθόντων ἐπὶ Ιερουσαλημ, attributive participle). Former enemies survive judgment, then return as pilgrims to worship the very King they fought. Enmity → worship.' }
          ]
        },
        {
          id:'retrans',
          kind:'passage-annotated',
          heading:'V. Analytical retranslation',
          note:'Dual LXX / MT renderings are shown where the traditions diverge meaningfully.',
          verses:[
            { n:16, t:'And it shall be that all-who-may-be-left-behind from all the nations — ', tags:[{t:'those having come against Jerusalem',gk:'τῶν ἐλθόντων ἐπὶ Ιερουσαλημ — attributive participle: enemies, not neutrals'}], t2:' — they shall also go up, year by year, to ', tags2:[{t:'prostrate-themselves-before',gk:'προσκυνῆσαι — body + soul act'}], t3:' the King, the Lord, the ', tags3:[{t:'All-Ruler',gk:'παντοκράτωρ — cosmic sovereignty (LXX) / ṣĕbāʾōt "of Hosts" (MT)'}], t4:', and to celebrate the feast of the Tent-Pitching.' },
            { n:18, t:'And if the clan of Egypt does not go up and does not come, then upon these also shall be ', tags:[{t:'the fall [LXX] / the plague-blow [MT]',gk:'πτῶσις / מַגֵּפָה — existential collapse vs. covenantal pestilence'}], t2:' with which the Lord shall strike all the nations that may not go up.' },
            { n:19, t:'This shall be the ', tags:[{t:'sin [LXX] / sin-offering [MT double-register]',gk:'ἁμαρτία / חַטַּאת — Hebrew holds both; NRSV/ESV/KJV paraphrase as "punishment," destroying both registers'}], t2:' of Egypt, and of all the nations that may not go up to celebrate the feast of the Tent-Pitching.' }
          ]
        },
        {
          id:'patristic',
          kind:'patristic',
          heading:'VI. Pre-Nicene reception',
          thesis: 'The patristic reception of Zechariah 14:16–19 splits along the millenarian / allegorical fault line: Justin and Irenaeus read it literally (earthly kingdom, physical pilgrimage, real feast); Origen spiritualizes. But all agree on one thing that later theology lost: judgment is not the last word. Attackers become worshipers. The nations are not destroyed — they are converted.',
          voices:[
            {
              name: 'Irenaeus of Lyon',
              dates: 'c. 130–202',
              work: 'Adversus Haereses 5.33–36',
              points: [
                'Millenarian reading: physical nations physically ascend to a physical Jerusalem in the millennium.',
                'The feast-cycle continues — nations come back year after year — because worship is a PRACTICE, a discipline.',
                'The rain/drought sanctions are pedagogical. Those who refuse the feast learn (over time) that covenant obedience brings blessing.',
                'Universal restoration is the trajectory: judgment is a stage in the larger drama of mercy.'
              ]
            },
            {
              name: 'Justin Martyr',
              dates: 'c. 100–165',
              work: 'Dialogue with Trypho 80–81',
              points: [
                '"There will be a resurrection of the dead, and a thousand years in Jerusalem, which will then be built, adorned, and enlarged, as the prophets Ezekiel and Isaiah and others declare."',
                'Honest note: holds the millenarian position but acknowledges not all "pure and pious" Christians share it.',
                'The "King, the Lord Almighty" of Zech 14:16 is identified with Christ enthroned.'
              ]
            },
            {
              name: 'Origen of Alexandria',
              dates: 'c. 184–253',
              work: 'Commentary on John 10.18, 10.24–28',
              points: [
                'Spiritualizing reading: "going up" is the soul\u2019s ascent to contemplation. "Booths" are temporary dwellings of the soul in mortal bodies.',
                'Worship "in spirit and truth" (John 4:23–24) is the true fulfillment of the nations\u2019 pilgrimage.',
                'The pattern — judgment followed by restoration — is God\u2019s pedagogy. Fire that destroys also refines (cf. 1 Cor 3:12–15).',
                'The basis of apokatastasis: eventually, all the nations will come to recognize the King.'
              ]
            },
            {
              name: 'Tertullian',
              dates: 'c. 155–240',
              work: 'Adversus Marcionem 3.24, 4.30',
              points: [
                'The prophets speak of Christ\u2019s kingdom to come — refuting Marcion\u2019s separation of OT and NT gods.',
                'God\u2019s sovereignty over natural phenomena (rain, drought, plague) proves the Creator God of the OT is the same God who acts in Christ.'
              ]
            }
          ]
        }
      ]
    },

    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gal-3',
      ref: 'Galatians 3:10–14',
      title: 'Galatians 3',
      subtitle: 'The curse of the law and the redemption-purchase',
      lang: 'CAT',
      langLabel: 'Català (IEC)',
      baseText: 'THGNT',
      mode: 'B',
      modeLabel: 'Mode B · Autonomous analytical',
      readingTime: '18 min',
      completedOn: '2026-04-02',
      completedBy: 'Marta Vilà',
      signature: '«ἐξηγόρασεν» — buying someone out of the slave market',
      stats: [
        { n: '5',  l: 'verses' },
        { n: '4',  l: 'OT citations' },
        { n: '10', l: 'key terms' },
        { n: '2',  l: 'confessional-risk words' }
      ],
      traditionClass: 'greek',

      map: [
        { id:'standard',  label:'Standard translation' },
        { id:'greek',     label:'Greek text (THGNT)' },
        { id:'word',      label:'Word-by-word' },
        { id:'structure', label:'Structural observation' },
        { id:'retrans',   label:'Analytical retranslation' },
        { id:'compare',   label:'Where the Greek is stronger' }
      ],

      sections: [
        {
          id:'standard',
          kind:'passage-plain',
          heading:'I. Standard translation (BCI, adapted)',
          verses:[
            { n:10, t:'Perquè tots els qui es basen en les obres de la llei estan sota maledicció, ja que està escrit: «Maleït tothom qui no persevera en totes les coses escrites en el llibre de la llei per complir-les.»' },
            { n:11, t:'I que per la llei ningú no és justificat davant de Déu, és evident, perquè «el just viurà per la fe.»' },
            { n:12, t:'Però la llei no procedeix de la fe, sinó que «el qui faci aquestes coses viurà per elles.»' },
            { n:13, t:'Crist ens va redimir de la maledicció de la llei, fent-se maledicció per nosaltres — perquè està escrit: «Maleït tothom qui penja d\u2019un fust» —' },
            { n:14, t:'a fi que en Crist Jesús la benedicció d\u2019Abraham arribés als gentils, a fi que rebéssim la promesa de l\u2019Esperit mitjançant la fe.' }
          ]
        },
        {
          id:'greek',
          kind:'greek-text',
          heading:'II. Greek text (THGNT)',
          blocks:[
            { label:'Gal 3:10', t:'Ὅσοι γὰρ ἐξ ἔργων νόμου εἰσίν, ὑπὸ κατάραν εἰσίν· γέγραπται γὰρ ὅτι· ἐπικατάρατος πᾶς ὃς οὐκ ἐμμένει πᾶσιν τοῖς γεγραμμένοις ἐν τῷ βιβλίῳ τοῦ νόμου τοῦ ποιῆσαι αὐτά.' },
            { label:'Gal 3:11', t:'ὅτι δὲ ἐν νόμῳ οὐδεὶς δικαιοῦται παρὰ τῷ θεῷ δῆλον, ὅτι· ὁ δίκαιος ἐκ πίστεως ζήσεται·' },
            { label:'Gal 3:12', t:'ὁ δὲ νόμος οὐκ ἔστιν ἐκ πίστεως, ἀλλ\u2019· ὁ ποιήσας αὐτὰ ζήσεται ἐν αὐτοῖς.' },
            { label:'Gal 3:13', t:'Χριστὸς ἡμᾶς ἐξηγόρασεν ἐκ τῆς κατάρας τοῦ νόμου γενόμενος ὑπὲρ ἡμῶν κατάρα, ὅτι γέγραπται· ἐπικατάρατος πᾶς ὁ κρεμάμενος ἐπὶ ξύλου·' },
            { label:'Gal 3:14', t:'ἵνα εἰς τὰ ἔθνη ἡ εὐλογία τοῦ Ἀβραὰμ γένηται ἐν Χριστῷ Ἰησοῦ, ἵνα τὴν ἐπαγγελίαν τοῦ πνεύματος λάβωμεν διὰ τῆς πίστεως.' }
          ]
        },
        {
          id:'word',
          kind:'word-by-word',
          heading:'III. Word-by-word',
          pericopes:[
            {
              label:'The problem — curse and the works of the law (vv.10–12)',
              entries:[
                { gk:'ἔργα νόμου',     en:'works of law',          risk:true,  parse:'NP',
                  notes:'Paper 4QMMT (מעשי התורה) uses the exact phrase for halakhic identity-markers — circumcision, diet, calendar. Paul is not debating "good works" in general but a specific system of community identity markers.' },
                { gk:'γέγραπται',      en:'it has been written (and remains so)', risk:false, parse:'perf pass ind 3s',
                  notes:'Perfect with stative force. NOT "it was written" (aorist — past fact) but "it is scripture-in-force." Standard translations say "it is written" and lose the perfective vigor.' },
                { gk:'δικαιοῦται',     en:'is justified / vindicated', risk:true, parse:'pres pass ind 3s',
                  notes:'HIGH-RISK confessional term. (A) Forensic: "declared just." (B) Relational: "put into right relation, vindicated." Protestant tradition reads A; patristic tradition reads B. Catalan "vindicar" preserves both registers better than "justificar."' },
                { gk:'πίστις',          en:'faith / faithfulness',  risk:true,  parse:'noun',
                  notes:'Double register. (A) Subjective: faith, trust. (B) Objective: faithfulness, fidelity. Hebrew underneath (אֱמוּנָה) holds both. Cat. "confiança-lleialtat" makes both visible.' }
              ]
            },
            {
              label:'The rescue — Christ becomes curse (v.13)',
              entries:[
                { gk:'ἐξηγόρασεν',    en:'he bought-out-of-the-market', risk:false, parse:'aor act ind 3s',
                  notes:'Compound: ἐξ (out of) + ἀγοράζω (buy at the agora). Slave-market vocabulary: "pay the price to remove someone from the market." A first-century Greek hears "manumission transaction," not "spiritual salvation." The price and the transaction are part of the meaning.' },
                { gk:'γενόμενος κατάρα', en:'having become curse', risk:false, parse:'aor ptcp + pred nom',
                  notes:'Aorist participle — not "being" but "having-become." Christ does not merely BEAR the curse — he is TRANSFORMED INTO it. κατάρα is anarthrous (no article) — predicative: not "THE curse" but "curse" as quality, as condition.' },
                { gk:'ὑπὲρ ἡμῶν',      en:'on behalf of us',     risk:false, parse:'prep + gen',
                  notes:'ὑπέρ + gen. = "for the benefit of," NOT ἀντί ("in place of," substitution). The text says "in our benefit," not necessarily "in our stead." Both interpretations are possible, but the Greek does not impose penal substitution.' },
                { gk:'ἐπὶ ξύλου',      en:'on a tree / wood',    risk:false, parse:'prep + gen',
                  notes:'ξύλον ("tree, wood, post"), not σταυρός ("cross"). Citation of Dt 21:23. The apostolic tradition consistently uses ξύλον when echoing Deuteronomy (Acts 5:30, 10:39, 13:29). Links to the Edenic tree of life (Gen 2–3, 1 Enoch 24–25) — curse on the tree inverts the blessing of the tree of life.' }
              ]
            },
            {
              label:'The purpose — double movement (v.14)',
              entries:[
                { gk:'εἰς τὰ ἔθνη',   en:'INTO the nations',    risk:false, parse:'prep + acc',
                  notes:'εἰς = penetration, not mere arrival. The blessing doesn\u2019t just "reach" the Gentiles — it PENETRATES them. Centrifugal dynamic.' },
                { gk:'ἵνα ... ἵνα',    en:'in order that ... in order that', risk:false, parse:'double purpose',
                  notes:'TWO parallel purpose clauses, not subordinate. First = centrifugal (blessing flows out to the nations). Second = centripetal (the Spirit is received by us). Christ\u2019s redemption generates expansion AND interiorization simultaneously.' }
              ]
            }
          ]
        },
        {
          id:'structure',
          kind:'structure',
          heading:'IV. Structural observation',
          movements:[
            { n:'A',  label:'The exegetical chain', t:'Four Scripture citations in gezera shawa: Dt 27:26 (curse) → Hab 2:4 (life by faithfulness) → Lev 18:5 (life by works) → Dt 21:23 (curse on the hanged one).' },
            { n:'B',  label:'Fronting',             t:'v.13: Χριστὸς fronted — Paul marks the PERSON of the Messiah as most prominent, not the act of redeeming. v.14: εἰς τὰ ἔθνη fronted — the destination, the nations, is most prominent, not the blessing itself.' },
            { n:'C',  label:'Foreground / background', t:'Foreground = v.13 redemptive act (aorist narrative, single event). Background = vv.10–12 scriptural argument (gnomic presents, general truths). Thematic peak = v.14 — where the whole passage converges.' }
          ],
          chiasm:{
            title:'Thematic chiasm',
            lines:[
              { k:'A',  t:'Curse on those operating from the law (v.10)' },
              { k:'B',  t:'No one is vindicated within the law; the just lives by πίστις (v.11)' },
              { k:'B′', t:'The law does not operate from πίστις; it lives by execution (v.12)' },
              { k:'A′', t:'The Messiah absorbs the curse (v.13)' }
            ],
            conclusion: 'v.14 resolves outside the chiasm — opens the closed law/curse circuit toward the nations.'
          }
        },
        {
          id:'retrans',
          kind:'passage-annotated',
          heading:'V. Analytical retranslation',
          verses:[
            { n:10, t:'Perquè tots els qui ', tags:[{t:'[operen] a partir d\u2019obres de llei',gk:'ἐξ ἔργων νόμου — halakhic identity-markers, 4QMMT terminology'}], t2:' es troben sota [el domini d\u2019]una maledicció; car ', tags2:[{t:'ha-estat-i-roman-escrit',gk:'γέγραπται — perfect: scripture in force, not past fact'}], t3:'…' },
            { n:11, t:'I que dins de [l\u2019esfera de] la llei ningú no és ', tags:[{t:'vindicat',gk:'δικαιοῦται — forensic + relational register; Cat. avoids confessional "justificat"'}], t2:' al-costat de Déu [és] evident, perquè: «El just viurà a partir de ', tags2:[{t:'confiança-lleialtat',gk:'πίστις — subjective + objective register'}], t3:'.»' },
            { n:13, t:'EL MESSIES ens va ', tags:[{t:'recomprar-del-mercat',gk:'ἐξηγόρασεν — slave-market manumission vocabulary'}], t2:' fora de la maledicció de la llei, ', tags2:[{t:'havent-se-convertit-en maledicció',gk:'γενόμενος κατάρα — participle: transformation, not mere bearing'}], t3:' ', tags3:[{t:'a favor nostre',gk:'ὑπὲρ ἡμῶν — benefit (ὑπέρ), not substitution (ἀντί)'}], t4:' — perquè ha-estat-i-roman-escrit: «Sota-maledicció [cau sobre] tothom el qui penja sobre un ', tags4:[{t:'fust',gk:'ξύλον — not σταυρός; links to Edenic tree of life'}], t5:'» —' },
            { n:14, t:'a fi que ', tags:[{t:'cap-a-dins de les nacions',gk:'εἰς τὰ ἔθνη — penetration, not arrival'}], t2:' la benedicció d\u2019Abraham es materialitzés dins de [l\u2019esfera del] Messies Jesús; a fi que la promesa de l\u2019Esperit rebéssim per canal de la confiança-lleialtat.' }
          ]
        },
        {
          id:'compare',
          kind:'comparison-table',
          heading:'VI. Where the Greek is stronger',
          note:'Compared against the Catalan BCI and Spanish Reina-Valera 1960.',
          rows:[
            { greek:'γέγραπται',          standard:'està escrit / está escrito', analytical:'ha-estat-i-roman-escrit', gain:'Perfect stative force — scripture in force, not past fact' },
            { greek:'ἐξ ἔργων νόμου',    standard:'les obres de la llei',        analytical:'a partir d\u2019obres de llei', gain:'No article: quality, not object. Halakhic identity-markers, not "good works."' },
            { greek:'δικαιοῦται',         standard:'és justificat',                analytical:'és vindicat',            gain:'Preserves both forensic and relational registers' },
            { greek:'ἐκ πίστεως',         standard:'per la fe',                    analytical:'a partir de confiança-lleialtat', gain:'Double register visible: subjective + objective' },
            { greek:'ἐξηγόρασεν',        standard:'ens va redimir',                analytical:'ens va recomprar-del-mercat', gain:'Recovers slave-market manumission metaphor' },
            { greek:'ὑπὲρ ἡμῶν',         standard:'per nosaltres',                analytical:'a favor nostre',           gain:'Benefit (ὑπέρ), not substitution (ἀντί)' },
            { greek:'ἐπὶ ξύλου',          standard:'en un arbre / madero',         analytical:'sobre un fust',             gain:'ξύλον links to Edenic tree, apostolic kerygma (Acts 5:30, 10:39, 13:29)' },
            { greek:'εἰς τὰ ἔθνη',       standard:'als gentils',                   analytical:'cap-a-dins de les nacions', gain:'Penetration dynamic — blessing enters into, does not merely reach' }
          ]
        }
      ]
    }
  ];

  // Map each study to a source doc id — so clicking a doc with studies opens them.
  const DOC_STUDIES = {
    'thgnt-rom':  ['rom-9'],
    'tagnt-rom':  ['rom-9'],
    'sblgnt-rom': ['rom-9'],
    'esv-rom':    ['rom-9'],
    'rv60-rom':   ['rom-9'],
    'bci-rom':    ['rom-9', 'gal-3'],
    'lxx-gen':    ['zech-14'],
    'vul-gen':    ['zech-14'],
    'tahot-gen':  ['zech-14']
  };

  return { STUDIES, DOC_STUDIES };
})();
