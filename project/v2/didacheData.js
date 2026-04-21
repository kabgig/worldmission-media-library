// didacheData.js — Didache content for the long-form reader demo.
//
// English: a new translation in plain, modern idiom (composed for this prototype).
// Greek: fetched on demand from a simulated TANhub API (see didacheApi below).
// Commentary: editorial voice — brief, historically grounded, non-sectarian.

window.DIDACHE_DATA = (function(){

  // ── Chapters ────────────────────────────────────────
  // Each chapter: english paragraphs, commentary bullets, footnote refs, reception events.
  const CHAPTERS = [
    {
      n: 1, title: 'The Way of Life',
      section: 'The Two Ways',
      summary: 'The book opens with a stark proposition: there are two paths, and the difference between them is vast. The first is life; the second is death.',
      en: [
        { v: 1, text: 'There are two ways, one of life and one of death; and the difference between the two ways is great.' },
        { v: 2, text: 'Now this is the way of life: first, you shall love the God who made you; second, you shall love your neighbor as yourself; and whatever you do not want done to you, do not do to another.' },
        { v: 3, text: 'The teaching flowing from these words is this: Bless those who curse you and pray for your enemies, and fast for those who persecute you. For what credit is it if you love those who love you? Even the pagans do that. But love those who hate you, and you will have no enemy.' },
        { v: 4, text: 'Abstain from the cravings of the flesh and body. If anyone strikes you on the right cheek, turn the other also, and you will be perfect. If anyone compels you to go one mile, go two; if anyone takes your coat, give your shirt as well; if anyone takes from you what is yours, do not demand it back — you cannot anyway.', fn: 'fn1-4a' },
        { v: 5, text: 'Give to everyone who asks of you, and do not demand it back, for the Father wants gifts given from his own bounty. Blessed is the giver who gives according to the commandment, for he is innocent. But woe to the one who receives: for if anyone receives who is in need, he is innocent; but the one who receives without need shall give an account why he took it and to what end. Put into custody, he shall be examined about what he has done, and shall not come out until he has paid the last penny.', fn: 'fn1-5' },
        { v: 6, text: 'Concerning this it has also been said: "Let your alms sweat in your hands until you know to whom you are giving."' }
      ],
      commentary: [
        { anchor: 1, text: '"Two Ways" is older than the Didache — it is present in Deuteronomy 30, Psalm 1, Jeremiah 21, and the Qumran Community Rule. The Didache is the earliest Christian use we have.' },
        { anchor: 3, text: 'Verses 3–5 are a tight paraphrase of the Sermon on the Mount, but the compiler never quotes a Gospel by name. The material is there; the citation apparatus is not.' },
        { anchor: 6, text: '"Let your alms sweat" — the aphorism is proverbial in Second Temple Judaism; Hermas cites it too.' }
      ],
      footnotes: {
        'fn1-4a': 'The closing clause ("you cannot anyway") is disputed. Codex Hierosolymitanus has οὐδὲ γὰρ δύνασαι; several early citations omit it. The omission is probably a smoothing.',
        'fn1-5': 'The "last penny" echoes Matt 5:26; the surrounding alms logic does not match any canonical parallel exactly and reads as sapiential tradition.'
      },
      reception: [
        { era: 'Patristic', source: 'Hermas, Mandates 2.4–6', note: 'Reuses the alms aphorism almost verbatim.' },
        { era: 'Patristic', source: 'Epistle of Barnabas 19', note: 'Parallel two-ways material, independent recension.' }
      ]
    },
    {
      n: 2, title: 'The Commandments',
      section: 'The Two Ways',
      summary: 'The second commandment of the teaching: a catalog of prohibitions that expand the Decalogue into the texture of ordinary life.',
      en: [
        { v: 1, text: 'And this is the second commandment of the teaching:' },
        { v: 2, text: 'You shall not murder. You shall not commit adultery. You shall not corrupt boys. You shall not be sexually immoral. You shall not steal. You shall not practice magic. You shall not use potions. You shall not procure an abortion, nor commit infanticide. You shall not covet what belongs to your neighbor.' },
        { v: 3, text: 'You shall not swear falsely, nor give false testimony. You shall not speak evil, nor bear grudges.' },
        { v: 4, text: 'You shall not be double-minded or double-tongued, for the double tongue is a snare of death.' },
        { v: 5, text: 'Your word shall not be false or empty, but filled with action.' },
        { v: 6, text: 'You shall not be greedy, or rapacious, or hypocritical, or malicious, or proud. You shall make no evil plan against your neighbor.' },
        { v: 7, text: 'You shall hate no one; but some you shall reprove, and for others you shall pray, and some you shall love more than your own life.' }
      ],
      commentary: [
        { anchor: 2, text: '"You shall not procure an abortion, nor commit infanticide" — the Didache is the earliest Christian text to name both practices explicitly.' },
        { anchor: 4, text: '"Double-minded" (δίψυχος) is a Didache signature; James 1:8 uses the same compound.' },
        { anchor: 7, text: 'Verse 7 is tonally different from the surrounding prohibitions — it ends the catalog with a triad of positive dispositions.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Tertullian, Apology 9', note: 'Cites the abortion prohibition as primitive Christian consensus.' },
        { era: 'Medieval', source: 'Canon Law collections (9th c.)', note: 'Didache 2 appears in the Excarpsus Cummeani via Barnabas.' }
      ]
    },
    {
      n: 3, title: 'Flee From Every Evil',
      section: 'The Two Ways',
      summary: 'A second catalog, arranged not by act but by temperament: the chains of disposition that lead to the acts already prohibited.',
      en: [
        { v: 1, text: 'My child, flee from every evil thing, and from everything that resembles it.' },
        { v: 2, text: 'Do not become angry, for anger leads to murder; nor jealous, nor quarrelsome, nor hot-tempered, for from all these things murders are born.' },
        { v: 3, text: 'My child, do not be lustful, for lust leads to sexual immorality; nor foul-mouthed, nor of lofty eyes, for from all these things adulteries are born.' },
        { v: 4, text: 'My child, do not be an augur, since it leads to idolatry; nor an enchanter, nor an astrologer, nor a purifier; do not wish to see or hear such things, for from all these things idolatry is born.' },
        { v: 5, text: 'My child, do not be a liar, since lying leads to theft; nor a lover of money, nor vain, for from all these things thefts are born.' },
        { v: 6, text: 'My child, do not be a grumbler, since it leads to blasphemy; nor self-willed, nor evil-minded, for from all these things blasphemies are born.' },
        { v: 7, text: 'Rather, be meek, for the meek shall inherit the earth.' },
        { v: 8, text: 'Be long-suffering and merciful and innocent and gentle and good, and tremble continually at the words you have heard.' },
        { v: 9, text: 'You shall not exalt yourself, nor give arrogance to your soul. Your soul shall not be joined with the proud, but you shall walk with the righteous and the humble.' },
        { v: 10, text: 'Accept as good the things that happen to you, knowing that nothing happens without God.' }
      ],
      commentary: [
        { anchor: 2, text: 'The "from this, that" structure — anger → murder, lust → adultery — is a mishnaic pattern. The Didache reads like a Christian midrash on dispositions.' },
        { anchor: 10, text: 'Verse 10 is often mis-translated as fatalism; the Greek is providential, not Stoic. "Without God" (ἄνευ θεοῦ) means "outside his knowledge," not "outside his control."' }
      ],
      footnotes: {},
      reception: []
    },
    {
      n: 4, title: 'Church Life and the Confession',
      section: 'The Two Ways',
      summary: 'Instruction for common life: honor teachers, seek out the saints daily, do not be divided in yourself, confess honestly.',
      en: [
        { v: 1, text: 'My child, remember day and night the one who speaks the word of God to you, and honor him as the Lord; for where the Lordship is spoken of, there the Lord is.' },
        { v: 2, text: 'Seek out daily the company of the saints, to find refreshment in their words.' },
        { v: 3, text: 'You shall not cause division, but make peace between those who fight. You shall judge justly; you shall not favor persons in reproving transgressions.' },
        { v: 4, text: 'You shall not waver whether something shall come to pass, or not.' },
        { v: 5, text: 'Do not be one who stretches out the hands to receive, and closes them when the time comes to give.' },
        { v: 6, text: 'If you have anything, through your hands you shall give a ransom for your sins.' },
        { v: 7, text: 'You shall not hesitate to give, nor grumble when giving; for you shall know who is the good paymaster of your reward.' },
        { v: 8, text: 'You shall not turn away from the one in need, but share everything with your brother, and not say it is your own; for if you are sharers in the immortal, how much more in the mortal?' },
        { v: 9, text: 'You shall not remove your hand from your son or daughter, but from their youth you shall teach them the fear of God.' },
        { v: 10, text: 'You shall not give orders in bitterness to your slave or servant, who hopes in the same God, lest they cease to fear the God who is over you both; for he does not come to call according to status, but upon those the Spirit has prepared.' },
        { v: 11, text: 'And you who are slaves shall be subject to your masters as to a type of God, in modesty and fear.' },
        { v: 12, text: 'You shall hate all hypocrisy and everything that is not pleasing to the Lord.' },
        { v: 13, text: 'You shall not abandon the commandments of the Lord, but shall keep what you have received, neither adding to it nor taking away.' },
        { v: 14, text: 'In the assembly you shall confess your transgressions, and shall not come to your prayer with an evil conscience. This is the way of life.', fn: 'fn4-14' }
      ],
      commentary: [
        { anchor: 1, text: '"Where the Lordship is spoken of, there the Lord is" — an aphorism about teaching authority. The bishop is not yet a mature institution in this text; the teacher is.' },
        { anchor: 8, text: '"Sharers in the immortal" is Didache-idiomatic for baptism and eucharist. The inference (how much more the mortal?) is koinonia logic.' },
        { anchor: 14, text: 'Public confession in the assembly — the oldest Christian witness to congregational confession, antedating the later penitential systems.' }
      ],
      footnotes: {
        'fn4-14': 'The phrase "evil conscience" (συνειδήσει πονηρᾷ) matches Heb 10:22 lexically but the context is congregational, not individual.'
      },
      reception: [
        { era: 'Patristic', source: 'Clement of Alexandria, Stromata 2.18', note: 'Cites the "no partiality" injunction.' }
      ]
    },
    {
      n: 5, title: 'The Way of Death',
      section: 'The Two Ways',
      summary: 'The inverse of the Way of Life. A dark catalog, but syntactically terse: the compiler does not sermonize against death; he lists it.',
      en: [
        { v: 1, text: 'The way of death is this: first of all, it is evil and full of cursing — murders, adulteries, lusts, sexual immoralities, thefts, idolatries, magic arts, sorceries, robberies, false testimonies, hypocrisies, double-heartedness, deceit, arrogance, malice, self-will, greed, foul speech, jealousy, insolence, haughtiness, boastfulness.' },
        { v: 2, text: 'Persecutors of the good, haters of truth, lovers of lies, not knowing the reward of righteousness, not clinging to good or just judgment, keeping vigil not for the good but for evil, from whom meekness and patience are far away, loving worthless things, chasing after reward, not showing mercy to the poor, not laboring for the oppressed, not knowing the one who made them, murderers of children, corrupters of God\u2019s creation, turning away from the one in need, oppressing the afflicted, advocates of the rich, unjust judges of the poor, altogether sinful. My children, be delivered from all these.' }
      ],
      commentary: [
        { anchor: 1, text: 'A "vice list" of the kind common in Hellenistic Jewish literature (Wisdom of Solomon 14, 4 Maccabees 1). The Didache is unusual in leaving off the rhetorical frame.' },
        { anchor: 2, text: '"Murderers of children" (τεκνοφόνοι) in v. 2 is the second reference to infanticide; combined with 2:2, the Didache is the strongest early Christian testimony on this.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Epistle of Barnabas 20', note: 'Parallel death-path catalog.' }
      ]
    },
    {
      n: 6, title: 'Closing the Two Ways',
      section: 'The Two Ways',
      summary: 'A short transitional chapter — the hinge between the moral instruction and the sacramental instruction that follows.',
      en: [
        { v: 1, text: 'See that no one leads you astray from this way of the teaching, since such a one teaches you apart from God.' },
        { v: 2, text: 'For if you can bear the whole yoke of the Lord, you will be perfect; but if you cannot, do what you can.' },
        { v: 3, text: 'And concerning food, bear what you can; but keep strictly away from what is offered to idols, for that is the worship of dead gods.' }
      ],
      commentary: [
        { anchor: 2, text: '"Do what you can" — a pastoral accommodation unique to the Didache among early Christian moral compendia. It is the first explicit gradient in Christian ethics.' },
        { anchor: 3, text: 'The food rule (idol-meat only) is narrower than Acts 15:29 and broader than Paul in 1 Cor 8. The Didache stands closer to Acts.' }
      ],
      footnotes: {},
      reception: []
    },
    {
      n: 7, title: 'Baptism',
      section: 'Sacramental Life',
      summary: 'The first explicit early-Christian instruction for how to baptize. The triune formula, the water preference, the fast before.',
      en: [
        { v: 1, text: 'Concerning baptism, baptize this way: having first recited all these things, baptize into the name of the Father and of the Son and of the Holy Spirit in running water.' },
        { v: 2, text: 'But if you have no running water, baptize in other water; and if you cannot in cold, then in warm.' },
        { v: 3, text: 'But if you have neither, pour water on the head three times, in the name of the Father and of the Son and of the Holy Spirit.' },
        { v: 4, text: 'Before the baptism, let the one baptizing and the one being baptized fast, and any others who can; and you shall order the one being baptized to fast one or two days beforehand.' }
      ],
      commentary: [
        { anchor: 1, text: '"Running water" (ὕδωρ ζῶν) is literally "living water." This is the earliest canonical-shaped triune baptismal formula outside the Gospels.' },
        { anchor: 3, text: 'The allowance for pouring (affusion) when immersion is not possible is the earliest explicit concession; later liturgical tradition sometimes forgets that it is there.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Tertullian, De Baptismo 4', note: 'Echoes the running-water preference.' },
        { era: 'Patristic', source: 'Cyprian, Epistle 69.12', note: 'Cites the affusion allowance to defend clinic baptism.' }
      ]
    },
    {
      n: 8, title: 'Fasting and Prayer',
      section: 'Sacramental Life',
      summary: 'Instruction on weekly fasts and daily prayer. The Didache distinguishes Christian practice from the hypocrites — without naming who they are.',
      en: [
        { v: 1, text: 'Do not let your fasts be with the hypocrites, for they fast on Monday and Thursday; but you shall fast on Wednesday and Friday.' },
        { v: 2, text: 'Nor pray as the hypocrites do, but as the Lord commanded in his gospel, pray thus: "Our Father in heaven, hallowed be your name; your kingdom come; your will be done on earth as in heaven; give us today our daily bread; and forgive us our debt as we also forgive our debtors; and lead us not into temptation, but deliver us from the evil one; for yours is the power and the glory forever."' },
        { v: 3, text: 'Pray thus three times a day.' }
      ],
      commentary: [
        { anchor: 1, text: 'The "hypocrites" are almost certainly a specific Jewish group, not Jews generally — Monday-Thursday fasting was widespread. The shift to Wednesday-Friday may commemorate the betrayal and crucifixion.' },
        { anchor: 2, text: 'This is the oldest liturgical use of the Lord\u2019s Prayer. The doxology ("for yours is the power and glory") is shorter than later Byzantine forms.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Tertullian, De Oratione', note: 'Commends the three-times-daily practice.' }
      ]
    },
    {
      n: 9, title: 'The Eucharist — Thanksgiving Prayers',
      section: 'Sacramental Life',
      summary: 'The earliest eucharistic prayers in Christian literature. The order is cup-then-bread, unusual against later patterns.',
      en: [
        { v: 1, text: 'Concerning the eucharist, give thanks this way:' },
        { v: 2, text: 'First, concerning the cup: "We thank you, our Father, for the holy vine of David your servant, which you made known to us through Jesus your servant. To you be the glory forever."' },
        { v: 3, text: 'And concerning the broken bread: "We thank you, our Father, for the life and knowledge which you made known to us through Jesus your servant. To you be the glory forever."' },
        { v: 4, text: '"As this broken bread was scattered over the hills and, having been gathered, became one, so let your church be gathered from the ends of the earth into your kingdom. For yours is the glory and the power through Jesus Christ forever."' },
        { v: 5, text: 'But let no one eat or drink of your eucharist except those baptized in the Lord\u2019s name; for concerning this the Lord has said, "Do not give what is holy to the dogs."' }
      ],
      commentary: [
        { anchor: 2, text: 'Cup-before-bread order matches Luke 22 (shorter text) and 1 Cor 10, but diverges from 1 Cor 11 and later liturgies. Some scholars argue this is not the eucharist proper but an agape meal.' },
        { anchor: 4, text: 'The "scattered grain" imagery is the oldest explicit ecclesiological use of the harvest metaphor. It reappears in Irenaeus.' },
        { anchor: 5, text: 'Closed communion is already a hard rule. The "dogs" citation is from Matt 7:6, the only unmarked Matthean quotation in the Didache.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Apostolic Constitutions 7.25', note: 'Reworks the prayers into a longer Trinitarian form.' }
      ]
    },
    {
      n: 10, title: 'After the Meal',
      section: 'Sacramental Life',
      summary: 'A post-communion thanksgiving, longer than the prayers that precede the elements. Ends with the Maranatha.',
      en: [
        { v: 1, text: 'After being filled, give thanks this way:' },
        { v: 2, text: '"We thank you, Holy Father, for your holy name which you caused to dwell in our hearts, and for the knowledge and faith and immortality which you made known to us through Jesus your servant. To you be the glory forever."' },
        { v: 3, text: '"You, Almighty Master, created all things for your name\u2019s sake; you gave food and drink to human beings for enjoyment, so they might give you thanks. But to us you freely gave spiritual food and drink and eternal life through your servant."' },
        { v: 4, text: '"Above all we thank you because you are mighty. To you be the glory forever."' },
        { v: 5, text: '"Remember, Lord, your church, to deliver her from all evil and to perfect her in your love; and gather her, the one sanctified, from the four winds into your kingdom, which you have prepared for her. For yours is the power and the glory forever."' },
        { v: 6, text: '"Let grace come, and let this world pass away. Hosanna to the God of David! If anyone is holy, let him come; if anyone is not, let him repent. Maranatha. Amen."' },
        { v: 7, text: 'But let the prophets give thanks as much as they wish.' }
      ],
      commentary: [
        { anchor: 5, text: '"Gather her from the four winds" — apocalyptic ecclesiology. The gathering motif binds Chapters 9 and 10 together.' },
        { anchor: 6, text: '"Maranatha" is the only Aramaic retained in the Greek text. Its placement at the end of the eucharistic prayer is probably liturgically original.' },
        { anchor: 7, text: 'Prophetic free prayer is explicitly protected. Institutional form is not yet finished.' }
      ],
      footnotes: {},
      reception: []
    },
    {
      n: 11, title: 'Testing the Itinerants',
      section: 'Church Order',
      summary: 'How to tell a true itinerant teacher from a fraud. The text is unmistakably practical — fraud was common.',
      en: [
        { v: 1, text: 'Whoever comes and teaches you all these things previously mentioned, receive him;' },
        { v: 2, text: 'but if the teacher himself turns aside and teaches another teaching so as to dissolve these, do not listen to him. But if his teaching is for the increase of righteousness and knowledge of the Lord, receive him as the Lord.' },
        { v: 3, text: 'Concerning the apostles and prophets, act this way according to the decree of the gospel:' },
        { v: 4, text: 'Let every apostle who comes to you be received as the Lord;' },
        { v: 5, text: 'but he shall not stay more than one day, or if need be, the next also; but if he stays three days, he is a false prophet.' },
        { v: 6, text: 'And when the apostle departs, let him take nothing except bread, until he reaches his lodging; but if he asks for money, he is a false prophet.' },
        { v: 7, text: 'Any prophet speaking in the Spirit you shall not test or judge; for every sin shall be forgiven, but this sin shall not be forgiven.' },
        { v: 8, text: 'However, not everyone who speaks in the Spirit is a prophet, but only one who has the ways of the Lord. By their ways, then, the false prophet and the prophet shall be known.' },
        { v: 9, text: 'And every prophet ordering a meal in the Spirit shall not eat of it; otherwise he is a false prophet.' },
        { v: 10, text: 'And every prophet who teaches the truth, if he does not do what he teaches, is a false prophet.' },
        { v: 11, text: 'But every approved and true prophet, enacting a worldly mystery of the church, but not teaching others to do what he himself does, shall not be judged by you; for his judgment is with God. For so the ancient prophets also behaved.' },
        { v: 12, text: 'But whoever says in the Spirit, "Give me money," or anything else, you shall not listen to him; but if he tells you to give for others in need, let no one judge him.' }
      ],
      commentary: [
        { anchor: 5, text: '"Three days, he is a false prophet" — this is the most cited single line from the Didache. A concrete operational rule for a traveling-apostle economy.' },
        { anchor: 11, text: 'The "worldly mystery" (κοσμικὸν μυστήριον) has resisted consensus interpretation for a century. Prophetic symbolic action is the most defensible reading.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Eusebius, Hist. Eccl. 3.37', note: 'Reflects Didache\u2019s itinerant taxonomy without citing the text.' }
      ]
    },
    {
      n: 12, title: 'Receiving the Traveler',
      section: 'Church Order',
      summary: 'Non-prophetic travelers: how long to shelter them, how to test them, when to put them to work.',
      en: [
        { v: 1, text: 'Let everyone who comes in the name of the Lord be received; then, when you have tested him, you shall know — for you shall have discernment — right and left.' },
        { v: 2, text: 'If the one who comes is passing through, help him as much as you can; but he shall not remain with you more than two or three days, if need be.' },
        { v: 3, text: 'But if he wishes to settle with you, being a craftsman, let him work and eat.' },
        { v: 4, text: 'But if he has no craft, provide according to your discernment, so that no Christian may live with you idle.' },
        { v: 5, text: 'But if he does not wish to do this, he is trafficking in Christ. Beware of such.' }
      ],
      commentary: [
        { anchor: 5, text: '"Trafficking in Christ" (χριστέμπορος) — a Didache coinage, the first Christian word for what will later be called simony.' }
      ],
      footnotes: {},
      reception: []
    },
    {
      n: 13, title: 'Supporting the Prophets',
      section: 'Church Order',
      summary: 'The prophet who settles: tithes as firstfruits, treated as the high priest is treated.',
      en: [
        { v: 1, text: 'But every true prophet who wishes to settle with you is worthy of his food.' },
        { v: 2, text: 'Likewise, a true teacher is worthy, as is the worker, of his food.' },
        { v: 3, text: 'Every firstfruit, then, of the produce of the winepress and of the threshing floor, of oxen and sheep, you shall take and give as firstfruits to the prophets; for they are your high priests.' },
        { v: 4, text: 'But if you have no prophet, give to the poor.' },
        { v: 5, text: 'If you make a batch of dough, take the firstfruits and give according to the commandment.' },
        { v: 6, text: 'Likewise when you open a jar of wine or oil, take the firstfruits and give to the prophets.' },
        { v: 7, text: 'And of money and clothing and every possession, take the firstfruits as seems good to you, and give according to the commandment.' }
      ],
      commentary: [
        { anchor: 3, text: '"They are your high priests" — a startling phrase: the prophet inherits the priestly entitlement. This clause pressures the view that 1st-century churches were already sacramentally clericalized.' }
      ],
      footnotes: {},
      reception: []
    },
    {
      n: 14, title: 'The Lord\u2019s Day',
      section: 'Church Order',
      summary: 'The Sunday assembly: confession before communion, reconciliation before offering.',
      en: [
        { v: 1, text: 'On the Lord\u2019s own day, gather together and break bread and give thanks, having first confessed your transgressions, so that your sacrifice may be pure.' },
        { v: 2, text: 'But let no one who has a dispute with his fellow join you until they are reconciled, so that your sacrifice is not defiled.' },
        { v: 3, text: 'For this is the saying spoken by the Lord: "In every place and time offer to me a pure sacrifice; for I am a great king, says the Lord, and my name is marvelous among the nations."' }
      ],
      commentary: [
        { anchor: 1, text: '"The Lord\u2019s own day" (κυριακὴν κυρίου) is the earliest Christian name for Sunday. The redundant genitive is not a scribal error but emphasis.' },
        { anchor: 3, text: 'The citation is Malachi 1:11, the only explicit OT citation in the Didache — and it names the eucharist as sacrifice, centuries before sacrificial language becomes contested.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Justin Martyr, Dial. 41', note: 'Uses Mal 1:11 for the same eucharistic reading.' },
        { era: 'Patristic', source: 'Irenaeus, Adv. Haer. 4.17', note: 'Develops the same sacrifice language explicitly.' }
      ]
    },
    {
      n: 15, title: 'Bishops and Deacons',
      section: 'Church Order',
      summary: 'The first glimpse in the text of a settled local ministry — but still subordinated to the prophetic-teacher office.',
      en: [
        { v: 1, text: 'Appoint for yourselves, therefore, bishops and deacons worthy of the Lord, men who are meek and not lovers of money, and true and approved; for they also render you the service of the prophets and teachers.' },
        { v: 2, text: 'Do not, therefore, despise them, for they are your honored ones, together with the prophets and teachers.' },
        { v: 3, text: 'Reprove one another not in anger, but in peace, as you find in the gospel. Let no one speak to anyone who has sinned against his neighbor, nor let him hear a word, until he repents.' },
        { v: 4, text: 'Your prayers and alms and all your deeds perform as you find in the gospel of our Lord.' }
      ],
      commentary: [
        { anchor: 1, text: '"They also render you the service of the prophets and teachers" — the Didache is explaining, not simply decreeing. Local ministry is still justifying itself against charismatic ministry.' },
        { anchor: 4, text: '"As you find in the gospel" — cited three times in this short chapter. The Didache has a gospel text but never quotes it by chapter and verse.' }
      ],
      footnotes: {},
      reception: []
    },
    {
      n: 16, title: 'Watchfulness — The Coming of the Lord',
      section: 'Eschatology',
      summary: 'The eschatological coda. A sustained apocalyptic passage, lexically close to Matthew 24 but structurally distinct.',
      en: [
        { v: 1, text: 'Watch over your life; do not let your lamps go out, and let your loins not be ungirded; but be ready, for you do not know the hour in which your Lord is coming.' },
        { v: 2, text: 'Gather together frequently, seeking what is fitting for your souls; for the whole time of your faith shall not profit you unless you are made perfect at the last moment.' },
        { v: 3, text: 'For in the last days the false prophets and corrupters shall be multiplied, and the sheep shall be turned into wolves, and love shall be turned into hate.' },
        { v: 4, text: 'For as lawlessness increases they shall hate and persecute and betray one another; and then shall appear the deceiver of the world as a son of God, and he shall do signs and wonders, and the earth shall be given into his hands, and he shall commit iniquities which have never been done since the age began.' },
        { v: 5, text: 'Then shall the creation of men come into the fire of trial, and many shall be offended and perish; but those who endure in their faith shall be saved from the curse itself.' },
        { v: 6, text: 'And then shall appear the signs of the truth: first, the sign of an opening in heaven, then the sign of the voice of a trumpet, and the third — a resurrection of the dead —' },
        { v: 7, text: 'yet not of all, but as it was said: "The Lord shall come, and all his saints with him."' },
        { v: 8, text: 'Then shall the world see the Lord coming upon the clouds of heaven.' }
      ],
      commentary: [
        { anchor: 4, text: '"The deceiver of the world as a son of God" (κοσμοπλανής) is a Didache coinage. Antichrist language in its sharpest early form.' },
        { anchor: 8, text: 'The book ends mid-apocalypse. The Jerusalem manuscript closes here — it is possible the original continued but is lost.' }
      ],
      footnotes: {},
      reception: [
        { era: 'Patristic', source: 'Apostolic Constitutions 7.32', note: 'Expands the eschatological scene considerably.' },
        { era: 'Modern', source: 'Harnack (1884)', note: 'The recovery of the Didache in 1873 upended the Antichrist dossier; ch. 16 became a textual key.' }
      ]
    }
  ];

  // ── Greek text (for on-demand fetch) ─────────────────
  // Abbreviated sample per chapter; the API "returns" whichever chapter is asked.
  const GRC = {
    1: [
      { v:1, text:'Ὁδοὶ δύο εἰσί, μία τῆς ζωῆς καὶ μία τοῦ θανάτου, διαφορὰ δὲ πολλὴ μεταξὺ τῶν δύο ὁδῶν.' },
      { v:2, text:'Ἡ μὲν οὖν ὁδὸς τῆς ζωῆς ἐστιν αὕτη· πρῶτον, ἀγαπήσεις τὸν θεὸν τὸν ποιήσαντά σε· δεύτερον, τὸν πλησίον σου ὡς σεαυτόν· πάντα δὲ ὅσα ἐὰν θελήσῃς μὴ γίνεσθαί σοι, καὶ σὺ ἄλλῳ μὴ ποίει.' },
      { v:3, text:'Τούτων δὲ τῶν λόγων ἡ διδαχή ἐστιν αὕτη· εὐλογεῖτε τοὺς καταρωμένους ὑμῖν καὶ προσεύχεσθε ὑπὲρ τῶν ἐχθρῶν ὑμῶν, νηστεύετε δὲ ὑπὲρ τῶν διωκόντων ὑμᾶς· ποία γὰρ χάρις ἐὰν ἀγαπᾶτε τοὺς ἀγαπῶντας ὑμᾶς; οὐχὶ καὶ τὰ ἔθνη τοῦτο ποιοῦσιν; ὑμεῖς δὲ ἀγαπᾶτε τοὺς μισοῦντας ὑμᾶς, καὶ οὐχ ἕξετε ἐχθρόν.' },
      { v:4, text:'Ἀπέχου τῶν σαρκικῶν καὶ σωματικῶν ἐπιθυμιῶν· ἐάν τίς σοι δῷ ῥάπισμα εἰς τὴν δεξιὰν σιαγόνα, στρέψον αὐτῷ καὶ τὴν ἄλλην, καὶ ἔσῃ τέλειος· ἐὰν ἀγγαρεύσῃ σέ τις μίλιον ἕν, ὕπαγε μετ\u2019 αὐτοῦ δύο· ἐὰν ἄρῃ τις τὸ ἱμάτιόν σου, δὸς αὐτῷ καὶ τὸν χιτῶνα· ἐὰν λάβῃ τις ἀπὸ σοῦ τὸ σόν, μὴ ἀπαίτει· οὐδὲ γὰρ δύνασαι.' },
      { v:5, text:'Παντὶ τῷ αἰτοῦντί σε δίδου, καὶ μὴ ἀπαίτει· πᾶσι γὰρ θέλει δίδοσθαι ὁ πατὴρ ἐκ τῶν ἰδίων χαρισμάτων. Μακάριος ὁ διδοὺς κατὰ τὴν ἐντολήν· ἀθῷος γάρ ἐστιν.' },
      { v:6, text:'Περὶ τούτου δὲ εἴρηται· ἱδρωσάτω ἡ ἐλεημοσύνη σου εἰς τὰς χεῖράς σου, μέχρι ἂν γνῷς τίνι δῷς.' }
    ],
    2: [
      { v:1, text:'Δευτέρα δὲ ἐντολὴ τῆς διδαχῆς·' },
      { v:2, text:'Οὐ φονεύσεις, οὐ μοιχεύσεις, οὐ παιδοφθορήσεις, οὐ πορνεύσεις, οὐ κλέψεις, οὐ μαγεύσεις, οὐ φαρμακεύσεις, οὐ φονεύσεις τέκνον ἐν φθορᾷ οὐδὲ γεννηθὲν ἀποκτενεῖς, οὐκ ἐπιθυμήσεις τὰ τοῦ πλησίον.' },
      { v:3, text:'Οὐκ ἐπιορκήσεις, οὐ ψευδομαρτυρήσεις, οὐ κακολογήσεις, οὐ μνησικακήσεις.' },
      { v:4, text:'Οὐκ ἔσῃ διγνώμων οὐδὲ δίγλωσσος· παγὶς γὰρ θανάτου ἡ διγλωσσία.' },
      { v:5, text:'Οὐκ ἔσται ὁ λόγος σου ψευδής, οὐ κενός, ἀλλὰ μεμεστωμένος πράξει.' },
      { v:6, text:'Οὐκ ἔσῃ πλεονέκτης οὐδὲ ἅρπαξ οὐδὲ ὑποκριτὴς οὐδὲ κακοήθης οὐδὲ ὑπερήφανος. Οὐ λήψῃ βουλὴν πονηρὰν κατὰ τοῦ πλησίον σου.' },
      { v:7, text:'Οὐ μισήσεις πάντα ἄνθρωπον· ἀλλὰ οὓς μὲν ἐλέγξεις, περὶ δὲ ὧν προσεύξῃ, οὓς δὲ ἀγαπήσεις ὑπὲρ τὴν ψυχήν σου.' }
    ],
    // Remaining chapters get a representative opening verse; the API shim returns what exists,
    // and missing chapters fall back to a "Greek not yet published" notice.
    7: [
      { v:1, text:'Περὶ δὲ τοῦ βαπτίσματος, οὕτω βαπτίσατε· ταῦτα πάντα προειπόντες, βαπτίσατε εἰς τὸ ὄνομα τοῦ Πατρὸς καὶ τοῦ Υἱοῦ καὶ τοῦ Ἁγίου Πνεύματος ἐν ὕδατι ζῶντι.' },
      { v:2, text:'Ἐὰν δὲ μὴ ἔχῃς ὕδωρ ζῶν, εἰς ἄλλο ὕδωρ βάπτισον· εἰ δ\u2019 οὐ δύνασαι ἐν ψυχρῷ, ἐν θερμῷ.' },
      { v:3, text:'Ἐὰν δὲ ἀμφότερα μὴ ἔχῃς, ἔκχεον εἰς τὴν κεφαλὴν τρὶς ὕδωρ εἰς ὄνομα Πατρὸς καὶ Υἱοῦ καὶ Ἁγίου Πνεύματος.' },
      { v:4, text:'Πρὸ δὲ τοῦ βαπτίσματος προνηστευσάτω ὁ βαπτίζων καὶ ὁ βαπτιζόμενος καὶ εἴ τινες ἄλλοι δύνανται· κελεύεις δὲ νηστεῦσαι τὸν βαπτιζόμενον πρὸ μιᾶς ἢ δύο.' }
    ],
    8: [
      { v:1, text:'Αἱ δὲ νηστεῖαι ὑμῶν μὴ ἔστωσαν μετὰ τῶν ὑποκριτῶν· νηστεύουσι γὰρ δευτέρᾳ σαββάτων καὶ πέμπτῃ· ὑμεῖς δὲ νηστεύσατε τετράδα καὶ παρασκευήν.' },
      { v:2, text:'Μηδὲ προσεύχεσθε ὡς οἱ ὑποκριταί, ἀλλ\u2019 ὡς ἐκέλευσεν ὁ κύριος ἐν τῷ εὐαγγελίῳ αὐτοῦ, οὕτω προσεύχεσθε· Πάτερ ἡμῶν ὁ ἐν τῷ οὐρανῷ, ἁγιασθήτω τὸ ὄνομά σου, ἐλθέτω ἡ βασιλεία σου, γενηθήτω τὸ θέλημά σου ὡς ἐν οὐρανῷ καὶ ἐπὶ γῆς· τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον, καὶ ἄφες ἡμῖν τὴν ὀφειλὴν ἡμῶν ὡς καὶ ἡμεῖς ἀφίεμεν τοῖς ὀφειλέταις ἡμῶν, καὶ μὴ εἰσενέγκῃς ἡμᾶς εἰς πειρασμόν, ἀλλὰ ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ· ὅτι σοῦ ἐστιν ἡ δύναμις καὶ ἡ δόξα εἰς τοὺς αἰῶνας.' },
      { v:3, text:'Τρὶς τῆς ἡμέρας οὕτω προσεύχεσθε.' }
    ],
    9: [
      { v:1, text:'Περὶ δὲ τῆς εὐχαριστίας, οὕτως εὐχαριστήσατε·' },
      { v:2, text:'Πρῶτον περὶ τοῦ ποτηρίου· Εὐχαριστοῦμέν σοι, πάτερ ἡμῶν, ὑπὲρ τῆς ἁγίας ἀμπέλου Δαυὶδ τοῦ παιδός σου, ἧς ἐγνώρισας ἡμῖν διὰ Ἰησοῦ τοῦ παιδός σου· σοὶ ἡ δόξα εἰς τοὺς αἰῶνας.' },
      { v:3, text:'Περὶ δὲ τοῦ κλάσματος· Εὐχαριστοῦμέν σοι, πάτερ ἡμῶν, ὑπὲρ τῆς ζωῆς καὶ γνώσεως, ἧς ἐγνώρισας ἡμῖν διὰ Ἰησοῦ τοῦ παιδός σου· σοὶ ἡ δόξα εἰς τοὺς αἰῶνας.' },
      { v:4, text:'Ὥσπερ ἦν τοῦτο τὸ κλάσμα διεσκορπισμένον ἐπάνω τῶν ὀρέων καὶ συναχθὲν ἐγένετο ἕν, οὕτω συναχθήτω σου ἡ ἐκκλησία ἀπὸ τῶν περάτων τῆς γῆς εἰς τὴν σὴν βασιλείαν· ὅτι σοῦ ἐστιν ἡ δόξα καὶ ἡ δύναμις διὰ Ἰησοῦ Χριστοῦ εἰς τοὺς αἰῶνας.' },
      { v:5, text:'Μηδεὶς δὲ φαγέτω μηδὲ πιέτω ἀπὸ τῆς εὐχαριστίας ὑμῶν ἀλλ\u2019 οἱ βαπτισθέντες εἰς ὄνομα κυρίου· καὶ γὰρ περὶ τούτου εἴρηκεν ὁ κύριος· Μὴ δῶτε τὸ ἅγιον τοῖς κυσί.' }
    ],
    14: [
      { v:1, text:'Κατὰ κυριακὴν δὲ κυρίου συναχθέντες κλάσατε ἄρτον καὶ εὐχαριστήσατε, προεξομολογησάμενοι τὰ παραπτώματα ὑμῶν, ὅπως καθαρὰ ἡ θυσία ὑμῶν ᾖ.' },
      { v:2, text:'Πᾶς δὲ ἔχων τὴν ἀμφιβολίαν μετὰ τοῦ ἑταίρου αὐτοῦ μὴ συνελθέτω ὑμῖν, ἕως οὗ διαλλαγῶσιν, ἵνα μὴ κοινωθῇ ἡ θυσία ὑμῶν.' },
      { v:3, text:'Αὕτη γάρ ἐστιν ἡ ῥηθεῖσα ὑπὸ κυρίου· Ἐν παντὶ τόπῳ καὶ χρόνῳ προσφέρειν μοι θυσίαν καθαράν· ὅτι βασιλεὺς μέγας εἰμί, λέγει κύριος, καὶ τὸ ὄνομά μου θαυμαστὸν ἐν τοῖς ἔθνεσι.' }
    ],
    16: [
      { v:1, text:'Γρηγορεῖτε ὑπὲρ τῆς ζωῆς ὑμῶν· οἱ λύχνοι ὑμῶν μὴ σβεσθήτωσαν, καὶ αἱ ὀσφύες ὑμῶν μὴ ἐκλυέσθωσαν, ἀλλὰ γίνεσθε ἕτοιμοι· οὐ γὰρ οἴδατε τὴν ὥραν ἐν ᾗ ὁ κύριος ἡμῶν ἔρχεται.' },
      { v:2, text:'Πυκνῶς δὲ συναχθήσεσθε ζητοῦντες τὰ ἀνήκοντα ταῖς ψυχαῖς ὑμῶν· οὐ γὰρ ὠφελήσει ὑμᾶς ὁ πᾶς χρόνος τῆς πίστεως ὑμῶν, ἐὰν μὴ ἐν τῷ ἐσχάτῳ καιρῷ τελειωθῆτε.' }
    ]
  };

  return { CHAPTERS, GRC };
})();

// ── TANhub API shim ─────────────────────────────────
// Simulates the real `/document` endpoint. Returns a Promise with artificial
// latency so loading states are visible. Caches in sessionStorage per chapter.
window.tanhubApi = {
  // GET /document?id=didache&lang=grc&chapter=N
  getGreek: function(chapter) {
    const key = 'tanhub:didache:grc:' + chapter;
    // in-memory session cache
    try {
      const cached = sessionStorage.getItem(key);
      if (cached) return Promise.resolve({ cached: true, chapter, verses: JSON.parse(cached) });
    } catch(e) {}
    return new Promise((resolve, reject) => {
      const latency = 320 + Math.random() * 380; // 320–700ms
      setTimeout(() => {
        const verses = window.DIDACHE_DATA.GRC[chapter];
        if (!verses) {
          resolve({ cached: false, chapter, verses: null, notice: 'Greek text for chapter ' + chapter + ' is still being prepared. The next TANhub release will include it.' });
          return;
        }
        try { sessionStorage.setItem(key, JSON.stringify(verses)); } catch(e) {}
        resolve({ cached: false, chapter, verses });
      }, latency);
    });
  },

  // GET /citations?doc=didache&chapter=N  (reception events already in data)
  getCitations: function(chapter) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const ch = window.DIDACHE_DATA.CHAPTERS.find(c => c.n === chapter);
        resolve({ chapter, events: (ch && ch.reception) || [] });
      }, 240);
    });
  }
};
