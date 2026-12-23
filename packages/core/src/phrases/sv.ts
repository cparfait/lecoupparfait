import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en suédois. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'S', B: 'L', R: 'T', Q: 'D', K: 'K' },
  formes: {
    nu: formes('bonde', 'springare', 'löpare', 'torn', 'dam', 'kung', 'pjäs'),
    den: formes('bonden', 'springaren', 'löparen', 'tornet', 'damen', 'kungen', 'pjäsen'),
    din: formes(
      'din bonde',
      'din springare',
      'din löpare',
      'ditt torn',
      'din dam',
      'din kung',
      'din pjäs',
    ),
    en: formes('en bonde', 'en springare', 'en löpare', 'ett torn', 'en dam', 'en kung', 'en pjäs'),
    bunden: formes('bunden', 'bunden', 'bunden', 'bundet', 'bunden', 'bunden', 'bunden'),
    belastad: formes(
      'överlastad',
      'överlastad',
      'överlastad',
      'överlastat',
      'överlastad',
      'överlastad',
      'överlastad',
    ),
    fangad: formes('fångad', 'fångad', 'fångad', 'fånget', 'fångad', 'fångad', 'fångad'),
  },
  points: { one: '{n} poäng material', other: '{n} poäng material' },
  phrases: {
    cible: '{p|den} på {c}',
    avec: '{p|den} på {c}',
    defenseur: '{p|den} på {c}',
    et: ' och ',
    ou: ' eller ',
    'pourquoi.deux': '{p|Den} på {c} angriper {x} och {y} samtidigt: en av dem faller.',
    'pourquoi.un': '{p|Den} på {c} angriper {x}.',
    'pourquoi.defendu': ' Rutan försvaras av {x}.',
    'mots.petitRoque': 'kort rockad: kungen kommer i säkerhet på kungsflygeln',
    'mots.grandRoque': 'lång rockad: kungen kommer i säkerhet på damflygeln',
    'mots.va': '{p|den} går till {c}',
    'mots.prend': '{p|den} slår på {c}',
    'mots.promotion': ' och förvandlas till {p|en}',
    'mots.echec': ', med schack',
    'mots.mat': ', och det är schackmatt',
    'hangingPiece.toi':
      '{p|Din} på {c} saknar tillräckligt försvar och faller: en förlust på {points}.',
    'hangingPiece.lui':
      'Motståndarens {p|nu} på {c} saknar tillräckligt försvar och faller: en förlust på {points}.',
    'hangingPiece.gain': 'Motståndarens {p|nu} på {c} står utan försvar: {points} att vinna.',
    'hangingPiece.perte': '{p|Din} på {c} är i fara: {points} står på spel.',
    fork: 'Gaffel: {p|den} på {c} angriper {n} pjäser på en gång ({cases}). Motståndaren kan inte rädda allt.',
    'fork.subie': 'Gaffel: {p|den} på {c} angriper {n} pjäser på en gång ({cases}).',
    'pin.absolu':
      'Absolut bindning: {p|den} på {c} är {p|bunden} framför sin egen kung på {d}. Inget drag är möjligt, så du kan angripa i lugn och ro.',
    pin: 'Bindning: {p|den} på {c} kan inte flytta utan att ge upp {x}.',
    skewer: 'Spett: {p|den} på {c} måste flytta och lämnar då {x}.',
    'discoveredAttack.echec':
      'Avdragsschack: när {d} blir fri öppnas linjen från {p|den} på {c} till kungen. Schacken måste pareras, inget annat går.',
    discoveredAttack:
      'Avdragsattack: rutan {d}, som nu är fri, öppnar linjen från {p|den} på {c} till {e}.',
    doubleCheck:
      'Dubbelschack! Det går varken att slå eller ställa emellan: kungen måste flytta, punkt slut.',
    removingTheDefender:
      'Undanröjd försvarare: slaget på {c} tar bort den som vaktar {cases}, som nu kan slås.',
    overloadedPiece:
      '{p|Den} på {c} är {p|belastad} och försvarar {cases} samtidigt. Angrip en av dem, så faller den andra.',
    trappedPiece:
      '{p|Den} på {c} är {p|fangad}: alla flyktrutor är täckta. Det finns ingen räddning.',
    backRankMate:
      'Se upp med bakraden: kungen på {c} är instängd av sina egna bönder. Ett torn eller en dam på den raden ger matt direkt.',
    smotheredMate:
      'Kvävmatt: kungen är instängd av sina egna pjäser, och springaren hoppar över varje försvar.',
    'mateIn1.toi': 'Det finns en matt i ett drag, och den är din.',
    'mateIn1.lui': 'Se upp: motståndaren har matt i ett drag.',
    'mateIn.toi': 'Du har en forcerad matt i {n} drag{ligne}.',
    'mateIn.lui': 'Motståndaren har en forcerad matt i {n} drag{ligne}.',
    'mateThreat.toi': 'Du hotar med matt: om motståndaren inte parerar är det slut.',
    'mateThreat.lui': 'Du är hotad med matt: det måste pareras genast.',
    'sacrifice.perdant':
      'Offer på {c}: {points} bort och ingenting tillbaka. Motorn ser varken något angrepp eller någon öppen linje som är värd det.',
    'sacrifice.gagnant':
      'Offer på {c}: {points} bort, och väl värt det. Det ställningen ger tillbaka väger tyngre än pjäsen.',
    sacrifice:
      'Offer på {c}: {points} bort för att vinna något annat: tid, öppna linjer, en blottad kung.',
    promotion: 'Bonden når {c} och blir dam.',
    underPromotion: 'Underförvandling till {p|nu}: en dam skulle inte fungera här.',
    enPassant: 'En passant: på {c} slås bonden som just gick två rutor.',
    passedPawn:
      'Fribonde på {c}: ingen fientlig bonde kan stoppa den längre. I slutspelet är den ofta avgörande.',
    protectedPassedPawn:
      '**Försvarad** fribonde på {c}: stödd av en annan bonde är den en av de bästa tillgångar som finns.',
    isolatedPawn:
      'Isolerad bonde på {c}: ingen egen bonde kan någonsin försvara den. Den är ett mål på lång sikt.',
    doubledPawns: 'Dubbelbönder på {c}: de står i vägen för varandra.',
    backwardPawn:
      'Eftersläpande bonde på {c}: ingen bonde kan stödja den längre, och rutan framför är täckt.',
    outpost: 'Utpost på {c}: pjäsen stöds av en bonde, och ingen fientlig bonde kan jaga bort den.',
    'bishopPair.toi': 'Du har löparparet: öppna ställningen, så blir löparna värda mer och mer.',
    'bishopPair.lui':
      'Motståndaren har löparparet: håll ställningen stängd, annars blir löparna värda mer och mer.',
    'badBishop.toi': 'Dålig löpare på {c}: dina bönder står på rutor av samma färg och kväver den.',
    'badBishop.lui':
      'Dålig löpare på {c}: motståndarens bönder står på rutor av samma färg och kväver den.',
    'openFile.toi': 'Ditt torn på {c} håller en öppen linje, sin idealiska plats.',
    'openFile.lui': 'Motståndarens torn på {c} håller en öppen linje, sin idealiska plats.',
    semiOpenFile: 'Halvöppen linje för tornet på {c}: den fientliga bonden på linjen är ett mål.',
    seventhRank:
      'Torn på sjunde raden, på {c}: det plockar bönder och stänger in kungen på bakraden.',
    exposedKing:
      'Motståndarens kung på {c} är blottad. Det är dags att föra pjäser mot den, snarare än att räkna material.',
    'exposedKing.subi': 'Din kung på {c} är blottad. Sätt den i säkerhet innan du angriper.',
    'kingSafety.toi': 'Din kung är säker: du kan spela på flyglarna utan oro.',
    'kingSafety.lui': 'Motståndarens kung är säker: ett direkt angrepp på den blir dyrt.',
    development:
      '{n} pjäser står kvar på sina utgångsrutor ({cases}). Få ut dem innan du angriper.',
    'development.adverse':
      'Motståndaren har {n} pjäser kvar på sina utgångsrutor ({cases}). Öppna spelet innan de kommer ut.',
    'centreControl.toi': 'Du behärskar centrum: dina pjäser har fler rutor än motståndarens.',
    'centreControl.lui':
      'Motståndaren behärskar centrum: motståndarens pjäser har fler rutor än dina.',
    oppositeCastling:
      'Rockader åt olika håll: storma med bönderna mot motståndarens kung och räkna tempon. Det är en kapplöpning.',
    fianchetto: 'Fianchetterad löpare på {c}: den behärskar hela långdiagonalen.',
    'opposition.toi': 'Du har oppositionen: det är motståndarens kung som måste ge vika.',
    'opposition.lui': 'Motståndaren har oppositionen: din kung måste ge vika.',
    'rookBehindPasser.toi': 'Ditt torn på {c} står bakom fribonden, precis där det ska vara.',
    'rookBehindPasser.lui':
      'Motståndarens torn på {c} står bakom fribonden, precis där det ska vara.',
    'wrongBishop.toi':
      'Löpare av fel färg: din täcker inte förvandlingsrutan, slutspelet är teoretiskt remi.',
    'wrongBishop.lui':
      'Löpare av fel färg: motståndarens täcker inte förvandlingsrutan, slutspelet är teoretiskt remi.',
    kingActivity: 'I slutspelet ska kungen framåt: den är värd en extra lätt pjäs.',
    zugzwang: 'Dragtvång: motståndaren måste dra, och varje drag gör ställningen sämre.',
    blockade: 'Blockad på {c}: motståndarens fribonde är helt stoppad.',
    'spaceAdvantage.toi': 'Du har mer utrymme: undvik byten, motståndaren har ont om rutor.',
    'spaceAdvantage.lui': 'Motståndaren har mer utrymme: sök byten, dina pjäser har ont om rutor.',
    xRayAttack: 'Röntgenattack mot {cases}.',
    connu: 'Det är fortfarande kända drag: ställningen har ett namn, {nom}.',
    mieux: 'Bättre var {coup}.',
    exemple: 'Till exempel: {ligne}.',
    'suite.tuJoues': 'du spelar {c}',
    'suite.ilJoue': 'motståndaren spelar {c}',
    'suite.tuReponds': 'du svarar {c}',
    'suite.ilRepond': 'motståndaren svarar {c}',
    cetaitMat: 'Det var matt.',
    ceCoupPrend: 'Draget slår {p|den} på {c}.',
    'titre.brilliant': '{san} — briljant!',
    'titre.great': '{san} — det enda draget som håller.',
    'titre.best': '{san} — bästa draget.',
    'titre.excellent': '{san} — utmärkt.',
    'titre.good': '{san} — bra drag.',
    'titre.book': '{san} — bokdrag.',
    'titre.forced': '{san} — tvingat drag.',
    'titre.inaccuracy': '{san} — onoggrannhet.',
    'titre.mistake': '{san} — misstag.',
    'titre.miss': '{san} — missad chans.',
    'titre.blunder': '{san} — grovt fel: {n} procentenheter av vinstchansen förlorade.',
    'verdict.brilliant': 'Briljant',
    'verdict.great': 'Enda draget',
    'verdict.best': 'Bästa draget',
    'verdict.excellent': 'Utmärkt',
    'verdict.good': 'Bra drag',
    'verdict.book': 'Bokdrag',
    'verdict.forced': 'Tvingat drag',
    'verdict.inaccuracy': 'Onoggrannhet',
    'verdict.mistake': 'Misstag',
    'verdict.miss': 'Missad chans',
    'verdict.blunder': 'Grovt fel',
    'apres.blancGagne': 'Efter draget har vit vinstställning.',
    'apres.blancMieux': 'Efter draget står vit klart bättre.',
    'apres.blancLeger': 'Efter draget står vit något bättre.',
    'apres.egal': 'Efter draget är ställningen fortfarande jämn.',
    'apres.noirLeger': 'Efter draget står svart något bättre.',
    'apres.noirMieux': 'Efter draget står svart klart bättre.',
    'apres.noirGagne': 'Efter draget har svart vinstställning.',
    'apres.matBlanc': 'Efter draget vinner vit: matt i {n}.',
    'apres.matNoir': 'Efter draget vinner svart: matt i {n}.',
    'roque.petit.toi':
      'Din kung kommer i säkerhet på kungsflygeln bakom sina bönder, och tornet kommer in i spelet via centrum. Öppningens lönsammaste drag: två problem lösta på en gång.',
    'roque.petit.lui':
      'Motståndarens kung kommer i säkerhet på kungsflygeln bakom sina bönder, och tornet kommer in i spelet via centrum.',
    'roque.grand.toi':
      'Din kung kommer i säkerhet på damflygeln bakom sina bönder, och tornet kommer in i spelet via centrum. Öppningens lönsammaste drag: två problem lösta på en gång.',
    'roque.grand.lui':
      'Motståndarens kung kommer i säkerhet på damflygeln bakom sina bönder, och tornet kommer in i spelet via centrum.',
    'attaque.toi': 'Från {c} angriper {p|din} {liste}.',
    'attaque.lui': 'Från {c} angriper motståndarens {p|nu} {liste}.',
    'centre.toi':
      'Draget tar kontroll över {cases} i centrum: utrymmet avgör hur fritt dina pjäser rör sig.',
    'centre.lui':
      'Draget tar kontroll över {cases} i centrum: utrymmet avgör hur fritt motståndarens pjäser rör sig.',
    'protege.toi': '{p|Din} på {c} försvarar nu {x}.',
    'protege.lui': 'Motståndarens {p|nu} på {c} försvarar nu {x}.',
    'reste.un.toi':
      'En pjäs till i spel. En står kvar hemma: få ut den innan du sätter i gång något.',
    'reste.un.lui': 'Motståndaren har en pjäs till i spel. En står kvar hemma.',
    'reste.toi':
      'En pjäs till i spel. {n} står kvar hemma: ett angrepp med två pjäser misslyckas nästan alltid.',
    'reste.lui':
      'Motståndaren har en pjäs till i spel. {n} står kvar hemma: ett angrepp med två pjäser misslyckas nästan alltid.',
    'ouvreLeFou.toi':
      'Draget öppnar diagonalen: din löpare kan gå till {c} och behärska långdiagonalen från en säker plats.',
    'ouvreLeFou.lui':
      'Draget öppnar diagonalen: motståndarens löpare kan gå till {c} och behärska långdiagonalen från en säker plats.',
    attente:
      'Draget tar {c} från den andra sidans pjäser. Det är ett väntedrag: det skapar ingenting, det hindrar.',
    'soutien.toi':
      'Din bonde på {c} stöder en annan på {d}: två bönder som håller ihop är värda mycket mer än två isolerade.',
    'soutien.lui':
      'Motståndarens bonde på {c} stöder en annan på {d}: två bönder som håller ihop är värda mycket mer än två isolerade.',
    avance:
      'Bonden går till {c} och vinner utrymme: varje vunnen ruta är en mindre för den andra sidans pjäser.',
    prepare:
      'Bonden förbereder utan risk: den öppnar en ruta för sina pjäser och håller sig utom räckhåll.',
    'colonneLibre.toi': '{c}-linjen är fri framför ditt torn: där är det mest värt.',
    'colonneLibre.lui': '{c}-linjen är fri framför motståndarens torn: där är det mest värt.',
    'prise.toi': 'Du slår {p|den} på {c}.',
    'prise.lui': 'Motståndaren slår {p|din} på {c}.',
    'sansReprise.toi': 'Ingen av motståndarens pjäser kan slå tillbaka på {c}.',
    'sansReprise.lui': 'Ingen av dina pjäser kan slå tillbaka på {c}.',
    'echange.toi':
      'Motståndaren kan slå tillbaka på {c} med {liste}, men det är ett byte: {a|nu} mot {b|nu}, materialet är fortfarande jämnt.',
    'echange.lui':
      'Du kan slå tillbaka på {c} med {liste}: det är ett byte, {a|nu} mot {b|nu}, materialet är fortfarande jämnt.',
    'change.toi': 'Även om motståndaren slår tillbaka på {c} går du med vinst: {a|nu} mot {b|nu}.',
    'change.lui': 'Även om du slår tillbaka på {c} går motståndaren med vinst: {a|nu} mot {b|nu}.',
    'bilan.ouverture': 'Du spelade {nom} ({eco}) och följde teorin i {n} halvdrag.',
    'bilan.remarquables':
      'Anmärkningsvärda drag: {n}. Du hittade möjligheter som många skulle ha missat.',
    'bilan.phase.opening': '{n} av dina misstag ligger i öppningen.',
    'bilan.phase.middlegame': '{n} av dina misstag ligger i mittspelet.',
    'bilan.phase.endgame': '{n} av dina misstag ligger i slutspelet.',
    'bilan.titre.tresHaut': 'Ett parti på mycket hög nivå: {pct} % precision.',
    'bilan.titre.belle': 'Bra parti: {pct} % precision och lite bortkastad tid.',
    'bilan.titre.inegale':
      'Ett ojämnt parti: verkliga fynd, men också grova fel att arbeta med ({n}).',
    'bilan.titre.sansGaffe': 'Inga grova fel: det är grunden, och du höll den. {pct} % precision.',
    'bilan.titre.progres': '{pct} % precision. Här finns utrymme att förbättras snabbt.',
    'bilan.conseil.enPrise':
      'Dagens svaga punkt: oförsvarade pjäser. Ta två sekunder före varje drag och se vad motståndaren angriper.',
    'bilan.conseil.fourchette':
      'Gafflarna har kostat dig dyrt. Leta upp rutorna där en springare skulle nå två av dina pjäser samtidigt.',
    'bilan.conseil.clouage':
      'Se upp med bindningar: en pjäs framför din kung eller dam kan inte flytta längre, och alla kan angripa den.',
    'bilan.conseil.couloir': 'Bakraden. Ge kungen en luftlucka så fort tornen lämnar bakraden.',
    'bilan.conseil.ralentir':
      'Högsta prioritet: sakta ner. De flesta av dina förlorade poäng kommer från för snabba drag i lugna ställningar.',
    'bilan.conseil.calcul':
      'Träna korta beräkningar: alltid två drag framåt räcker för att undvika de flesta av de här misstagen.',
    'bilan.conseil.continuer':
      'Fortsätt så, och lägg till några taktikproblem varje dag för att skärpa blicken.',
  },
}
