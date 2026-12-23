import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en néerlandais. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'P', B: 'L', R: 'T', Q: 'D', K: 'K' },
  formes: {
    nu: formes('pion', 'paard', 'loper', 'toren', 'dame', 'koning', 'stuk'),
    de: formes('de pion', 'het paard', 'de loper', 'de toren', 'de dame', 'de koning', 'het stuk'),
    een: formes(
      'een pion',
      'een paard',
      'een loper',
      'een toren',
      'een dame',
      'een koning',
      'een stuk',
    ),
    rivaal: formes(
      'de vijandelijke pion',
      'het vijandelijke paard',
      'de vijandelijke loper',
      'de vijandelijke toren',
      'de vijandelijke dame',
      'de vijandelijke koning',
      'het vijandelijke stuk',
    ),
  },
  points: { one: '{n} punt materiaal', other: '{n} punten materiaal' },
  phrases: {
    cible: '{p|de} op {c}',
    avec: '{p|de} op {c}',
    defenseur: '{p|de} op {c}',
    et: ' en ',
    ou: ' of ',
    'pourquoi.deux': '{p|De} op {c} valt {x} en {y} tegelijk aan: een van de twee valt.',
    'pourquoi.un': '{p|De} op {c} valt {x} aan.',
    'pourquoi.defendu': ' De dekking komt van {x}.',
    'mots.petitRoque': 'korte rokade: de koning brengt zich in veiligheid op de koningsvleugel',
    'mots.grandRoque': 'lange rokade: de koning brengt zich in veiligheid op de damevleugel',
    'mots.va': '{p|de} gaat naar {c}',
    'mots.prend': '{p|de} slaat op {c}',
    'mots.promotion': ' en wordt {p|een}',
    'mots.echec': ', met schaak',
    'mots.mat': ', en dat is schaakmat',
    'hangingPiece.toi': 'Je {p|nu} op {c} is onvoldoende gedekt en gaat verloren: {points} minder.',
    'hangingPiece.lui':
      '{p|Rivaal} op {c} is onvoldoende gedekt en gaat verloren: {points} te winnen.',
    'hangingPiece.gain': '{p|Rivaal} op {c} hangt: {points} te winnen.',
    'hangingPiece.perte': 'Je {p|nu} op {c} is in gevaar: er staan {points} op het spel.',
    fork: 'Vork: {p|de} op {c} valt {n} stukken tegelijk aan ({cases}). Je tegenstander kan niet alles redden.',
    'fork.subie': 'Vork: {p|de} op {c} valt {n} stukken tegelijk aan ({cases}).',
    'pin.absolu':
      'Absolute penning: {p|de} op {c} staat vast voor de eigen koning op {d} en kan helemaal niet meer weg. Een ideaal doelwit.',
    pin: 'Penning: {p|de} op {c} kan niet opzij zonder {x} weg te geven.',
    skewer: 'Röntgenaanval: {p|de} op {c} moet weg en laat daarmee {x} vallen.',
    'discoveredAttack.echec':
      'Aftrekschaak: doordat {d} vrijkomt, gaat de lijn van {p|de} op {c} naar de koning open. Het schaak moet gepareerd worden, iets anders kan niet.',
    discoveredAttack:
      'Aftrekaanval: het vrijgekomen veld {d} opent de lijn van {p|de} op {c} naar {e}.',
    doubleCheck: 'Dubbelschaak! Slaan of ertussen plaatsen kan niet: de koning moet weg, punt uit.',
    removingTheDefender:
      'Uitschakelen van de verdediger: het slaan op {c} haalt de dekking van {cases} weg, dat nu te nemen is.',
    overloadedPiece:
      '{p|De} op {c} is overbelast en dekt tegelijk {cases}. Val er een aan en het andere valt.',
    trappedPiece: '{p|De} op {c} zit in de val: alle vluchtvelden zijn gedekt. Er is geen redding.',
    backRankMate:
      'Pas op voor de onderste rij: de koning op {c} zit opgesloten achter zijn eigen pionnen. Een toren of dame op die rij geeft meteen mat.',
    smotheredMate:
      'Stikmat: de koning zit gevangen tussen zijn eigen stukken, en het paard springt over elke verdediging heen.',
    'mateIn1.toi': 'Er is mat in één zet, en die is voor jou.',
    'mateIn1.lui': 'Pas op: je tegenstander heeft mat in één zet.',
    'mateIn.toi': 'Je hebt een gedwongen mat in {n} zetten{ligne}.',
    'mateIn.lui': 'Je tegenstander heeft een gedwongen mat in {n} zetten{ligne}.',
    'mateThreat.toi': 'Je dreigt mat: pareert je tegenstander niet, dan is het voorbij.',
    'mateThreat.lui': 'Er dreigt mat tegen jou: je moet het meteen pareren.',
    'sacrifice.perdant':
      'Offer op {c}: {points} weggegeven en niets ervoor terug. De engine ziet geen aanval of open lijn die dat waard is.',
    'sacrifice.gagnant':
      'Offer op {c}: {points} weggegeven, en dat is het waard: wat de stelling teruggeeft, weegt zwaarder dan het stuk.',
    sacrifice:
      'Offer op {c}: {points} weggegeven voor voordeel elders: tijd, open lijnen, een blote koning.',
    promotion: 'De pion bereikt {c} en wordt een dame.',
    underPromotion: 'Minorpromotie tot {p|nu}: een dame zou hier niet werken.',
    enPassant: 'En passant: {c} slaat de pion die net twee velden vooruitging.',
    passedPawn:
      'Vrijpion op {c}: geen vijandelijke pion kan hem nog tegenhouden. In het eindspel is dat vaak beslissend.',
    protectedPassedPawn:
      '**Gedekte** vrijpion op {c}: gesteund door een pion, een van de beste troeven die er zijn.',
    isolatedPawn:
      'Geïsoleerde pion op {c}: geen eigen pion kan hem ooit dekken. Een doelwit op lange termijn.',
    doubledPawns: 'Dubbelpionnen op {c}: ze staan elkaar in de weg.',
    backwardPawn:
      'Achtergebleven pion op {c}: geen pion kan hem nog steunen en het veld ervoor is onder controle.',
    outpost:
      'Voorpost op {c}: het stuk wordt gesteund door een pion en geen vijandelijke pion kan het verjagen.',
    'bishopPair.toi':
      'Je hebt het loperpaar: open de stelling, dan worden de lopers steeds sterker.',
    'bishopPair.lui':
      'Je tegenstander heeft het loperpaar: houd de stelling gesloten, anders worden de lopers steeds sterker.',
    'badBishop.toi':
      'Slechte loper op {c}: je pionnen staan op velden van zijn kleur en verstikken hem.',
    'badBishop.lui':
      'Slechte loper op {c}: de vijandelijke pionnen staan op velden van zijn kleur en verstikken hem.',
    'openFile.toi': 'Je toren op {c} staat op een open lijn, zijn ideale plek.',
    'openFile.lui': 'De vijandelijke toren op {c} staat op een open lijn, zijn ideale plek.',
    semiOpenFile:
      'Halfopen lijn voor de toren op {c}: de vijandelijke pion op die lijn is een doelwit.',
    seventhRank: 'Toren op de zevende rij, op {c}: hij ruimt pionnen op en sluit de koning op.',
    exposedKing:
      'De vijandelijke koning op {c} staat bloot. Nu is het tijd om stukken naar hem toe te brengen, niet om materiaal te tellen.',
    'exposedKing.subi': 'Je koning op {c} staat bloot. Breng hem in veiligheid voordat je aanvalt.',
    'kingSafety.toi': 'Je koning staat veilig: je kunt zonder zorgen op de vleugels spelen.',
    'kingSafety.lui': 'De vijandelijke koning staat veilig: een directe aanval op hem wordt duur.',
    development:
      'Er staan nog {n} stukken op hun beginveld ({cases}). Breng ze eruit voor je aanvalt.',
    'development.adverse':
      'Je tegenstander heeft nog {n} stukken op hun beginveld ({cases}). Open het spel voordat ze eruit komen.',
    'centreControl.toi':
      'Je beheerst het centrum: je stukken hebben meer velden dan die van je tegenstander.',
    'centreControl.lui':
      'Je tegenstander beheerst het centrum en heeft meer velden voor zijn stukken dan jij.',
    oppositeCastling:
      'Tegengestelde rokades: stuur je pionnen op de vijandelijke koning af en tel de tempi. Het is een race.',
    fianchetto: 'Loper in fianchetto op {c}: hij beheerst de hele lange diagonaal.',
    'opposition.toi': 'Je hebt de oppositie: de vijandelijke koning moet terrein prijsgeven.',
    'opposition.lui':
      'Je tegenstander heeft de oppositie: jouw koning zal terrein moeten prijsgeven.',
    'rookBehindPasser.toi': 'Je toren op {c} staat achter de vrijpion, precies waar hij hoort.',
    'rookBehindPasser.lui':
      'De vijandelijke toren op {c} staat achter de vrijpion, precies waar hij hoort.',
    'wrongBishop.toi':
      'Loper van de verkeerde kleur: de jouwe controleert het promotieveld niet, het eindspel is theoretisch remise.',
    'wrongBishop.lui':
      'Loper van de verkeerde kleur: die van je tegenstander controleert het promotieveld niet, het eindspel is theoretisch remise.',
    kingActivity: 'Breng in het eindspel je koning naar voren: hij telt als een extra licht stuk.',
    zugzwang: 'Zetdwang: je tegenstander moet zetten, en elke zet maakt het erger.',
    blockade: 'Blokkade op {c}: de vijandelijke vrijpion staat stil.',
    'spaceAdvantage.toi':
      'Je hebt meer ruimte: vermijd afruil, je tegenstander komt velden tekort.',
    'spaceAdvantage.lui':
      'Je tegenstander heeft meer ruimte: zoek afruil, je stukken komen velden tekort.',
    xRayAttack: 'Röntgenaanval op {cases}.',
    connu: 'Je zit nog in de bekende zetten: deze stelling heeft een naam, {nom}.',
    mieux: 'Beter was {coup}.',
    exemple: 'Bijvoorbeeld: {ligne}.',
    'suite.tuJoues': 'jij speelt {c}',
    'suite.ilJoue': 'je tegenstander speelt {c}',
    'suite.tuReponds': 'jij antwoordt {c}',
    'suite.ilRepond': 'je tegenstander antwoordt {c}',
    cetaitMat: 'Dat was mat.',
    ceCoupPrend: 'Deze zet slaat {p|de} op {c}.',
    'titre.brilliant': '{san} — briljant!',
    'titre.great': '{san} — de enige zet die standhoudt.',
    'titre.best': '{san} — beste zet.',
    'titre.excellent': '{san} — uitstekend.',
    'titre.good': '{san} — goede zet.',
    'titre.book': '{san} — theoriezet.',
    'titre.forced': '{san} — gedwongen zet.',
    'titre.inaccuracy': '{san} — onnauwkeurigheid.',
    'titre.mistake': '{san} — fout.',
    'titre.miss': '{san} — gemiste kans.',
    'titre.blunder': '{san} — blunder: {n} punten winstkans verloren.',
    'verdict.brilliant': 'Briljant',
    'verdict.great': 'Enige zet',
    'verdict.best': 'Beste zet',
    'verdict.excellent': 'Uitstekend',
    'verdict.good': 'Goede zet',
    'verdict.book': 'Theoriezet',
    'verdict.forced': 'Gedwongen zet',
    'verdict.inaccuracy': 'Onnauwkeurigheid',
    'verdict.mistake': 'Fout',
    'verdict.miss': 'Gemiste kans',
    'verdict.blunder': 'Blunder',
    'apres.blancGagne': 'Na deze zet staat wit gewonnen.',
    'apres.blancMieux': 'Na deze zet staat wit duidelijk beter.',
    'apres.blancLeger': 'Na deze zet staat wit iets beter.',
    'apres.egal': 'Na deze zet blijft de stelling in evenwicht.',
    'apres.noirLeger': 'Na deze zet staat zwart iets beter.',
    'apres.noirMieux': 'Na deze zet staat zwart duidelijk beter.',
    'apres.noirGagne': 'Na deze zet staat zwart gewonnen.',
    'apres.matBlanc': 'Na deze zet wint wit: mat in {n}.',
    'apres.matNoir': 'Na deze zet wint zwart: mat in {n}.',
    'roque.petit.toi':
      'Je koning brengt zich in veiligheid op de koningsvleugel, achter zijn pionnen, en je toren komt via het centrum in het spel. De nuttigste zet van de opening: twee problemen in één keer opgelost.',
    'roque.petit.lui':
      'De vijandelijke koning brengt zich in veiligheid op de koningsvleugel, achter zijn pionnen, en de toren komt via het centrum in het spel.',
    'roque.grand.toi':
      'Je koning brengt zich in veiligheid op de damevleugel, achter zijn pionnen, en je toren komt via het centrum in het spel. De nuttigste zet van de opening: twee problemen in één keer opgelost.',
    'roque.grand.lui':
      'De vijandelijke koning brengt zich in veiligheid op de damevleugel, achter zijn pionnen, en de toren komt via het centrum in het spel.',
    'attaque.toi': 'Vanaf {c} valt je {p|nu} {liste} aan.',
    'attaque.lui': 'Vanaf {c} valt {p|rivaal} {liste} aan.',
    'centre.toi':
      'Deze zet neemt {cases} in het centrum onder controle: ruimte bepaalt hoe vrij je stukken bewegen.',
    'centre.lui':
      'Deze zet neemt {cases} in het centrum onder controle: ruimte bepaalt hoe vrij de vijandelijke stukken bewegen.',
    'protege.toi': 'Je {p|nu} op {c} dekt nu {x}.',
    'protege.lui': '{p|Rivaal} op {c} dekt nu {x}.',
    'reste.un.toi':
      'Weer een stuk in het spel. Er staat er nog één thuis: breng het eruit voor je iets begint.',
    'reste.un.lui': 'Je tegenstander heeft weer een stuk in het spel. Er staat er nog één thuis.',
    'reste.toi':
      'Weer een stuk in het spel. Er staan er nog {n} thuis: een aanval met twee stukken mislukt bijna altijd.',
    'reste.lui':
      'Je tegenstander heeft weer een stuk in het spel. Er staan er nog {n} thuis: een aanval met twee stukken mislukt bijna altijd.',
    'ouvreLeFou.toi':
      'Deze zet opent de diagonaal: je loper kan naar {c} en vanaf een veilige plek de lange diagonaal bestrijken.',
    'ouvreLeFou.lui':
      'Deze zet opent de diagonaal: de vijandelijke loper kan naar {c} en vanaf een veilige plek de lange diagonaal bestrijken.',
    attente:
      'Deze zet ontneemt {c} aan de stukken van de andere kant. Een wachtzet: hij schept niets, hij verhindert.',
    'soutien.toi':
      'Je pion op {c} steunt een andere op {d}: twee pionnen die elkaar vasthouden zijn veel meer waard dan twee losse.',
    'soutien.lui':
      'De vijandelijke pion op {c} steunt een andere op {d}: twee pionnen die elkaar vasthouden zijn veel meer waard dan twee losse.',
    avance:
      'Deze pion gaat naar {c} en wint terrein: elk gewonnen veld is er een minder voor de stukken van de andere kant.',
    prepare:
      'Deze pion bereidt het terrein voor zonder zich bloot te geven: hij opent een veld voor zijn stukken en blijft buiten schot.',
    'colonneLibre.toi': 'De {c}-lijn is vrij voor je toren: daar is hij het meest waard.',
    'colonneLibre.lui':
      'De {c}-lijn is vrij voor de vijandelijke toren: daar is hij het meest waard.',
    'prise.toi': 'Je slaat {p|de} op {c}.',
    'prise.lui': 'Je tegenstander slaat je {p|nu} op {c}.',
    'sansReprise.toi': 'Geen enkel vijandelijk stuk kan terugslaan op {c}.',
    'sansReprise.lui': 'Geen van je stukken kan terugslaan op {c}.',
    'echange.toi':
      'Je tegenstander kan op {c} terugslaan met {liste}, maar dat is een ruil: {a|nu} tegen {b|nu}, het materiaal blijft gelijk.',
    'echange.lui':
      'Je kunt op {c} terugslaan met {liste}: een ruil, {a|nu} tegen {b|nu}, het materiaal blijft gelijk.',
    'change.toi': 'Zelfs als je tegenstander op {c} terugslaat, win je erbij: {a|nu} tegen {b|nu}.',
    'change.lui':
      'Zelfs als je op {c} terugslaat, wint je tegenstander erbij: {a|nu} tegen {b|nu}.',
    'bilan.ouverture': 'Je speelde {nom} ({eco}), {n} halve zetten lang volgens de theorie.',
    'bilan.remarquables': 'Opvallende zetten: {n}. Je vond mogelijkheden die velen zouden missen.',
    'bilan.phase.opening': '{n} van je fouten vielen in de opening.',
    'bilan.phase.middlegame': '{n} van je fouten vielen in het middenspel.',
    'bilan.phase.endgame': '{n} van je fouten vielen in het eindspel.',
    'bilan.titre.tresHaut': 'Partij van heel hoog niveau: {pct}% nauwkeurigheid.',
    'bilan.titre.belle': 'Mooie partij: {pct}% nauwkeurigheid en weinig tijd verloren.',
    'bilan.titre.inegale':
      'Wisselvallige partij: echte vondsten, maar ook blunders om weg te werken ({n}).',
    'bilan.titre.sansGaffe':
      'Geen enkele blunder: dat is de basis, en je hield eraan vast. {pct}% nauwkeurigheid.',
    'bilan.titre.progres': '{pct}% nauwkeurigheid. Hier kun je snel vooruitgaan.',
    'bilan.conseil.enPrise':
      'Je zwakke punt vandaag: hangende stukken. Neem voor elke zet twee seconden om te kijken wat je tegenstander aanvalt.',
    'bilan.conseil.fourchette':
      'Vorken hebben je veel gekost. Let op de velden vanwaar een paard twee van je stukken tegelijk zou raken.',
    'bilan.conseil.clouage':
      'Pas op voor penningen: een stuk voor je koning of je dame kan niet meer weg, en iedereen kan het aanvallen.',
    'bilan.conseil.couloir':
      'De onderste rij. Geef je koning een luchtgat zodra je torens de laatste rij verlaten.',
    'bilan.conseil.ralentir':
      'Hoogste prioriteit: vertragen. De meeste verloren punten komen van te snelle zetten in rustige stellingen.',
    'bilan.conseil.calcul':
      'Oefen kort rekenen: altijd twee zetten vooruit zou de meeste van deze fouten voorkomen.',
    'bilan.conseil.continuer':
      'Ga zo door en doe er elke dag een paar tactische puzzels bij om je blik te scherpen.',
  },
}
