import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en allemand. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'S', B: 'L', R: 'T', Q: 'D', K: 'K' },
  formes: {
    nu: formes('Bauer', 'Springer', 'Läufer', 'Turm', 'Dame', 'König', 'Figur'),
    der: formes(
      'der Bauer',
      'der Springer',
      'der Läufer',
      'der Turm',
      'die Dame',
      'der König',
      'die Figur',
    ),
    den: formes(
      'den Bauern',
      'den Springer',
      'den Läufer',
      'den Turm',
      'die Dame',
      'den König',
      'die Figur',
    ),
    dem: formes(
      'dem Bauern',
      'dem Springer',
      'dem Läufer',
      'dem Turm',
      'der Dame',
      'dem König',
      'der Figur',
    ),
    dein: formes(
      'dein Bauer',
      'dein Springer',
      'dein Läufer',
      'dein Turm',
      'deine Dame',
      'dein König',
      'deine Figur',
    ),
    deinen: formes(
      'deinen Bauern',
      'deinen Springer',
      'deinen Läufer',
      'deinen Turm',
      'deine Dame',
      'deinen König',
      'deine Figur',
    ),
    gegner: formes(
      'der gegnerische Bauer',
      'der gegnerische Springer',
      'der gegnerische Läufer',
      'der gegnerische Turm',
      'die gegnerische Dame',
      'der gegnerische König',
      'die gegnerische Figur',
    ),
    zum: formes(
      'zum Bauern',
      'zum Springer',
      'zum Läufer',
      'zum Turm',
      'zur Dame',
      'zum König',
      'zur Figur',
    ),
  },
  points: { one: '{n} Punkt Material', other: '{n} Punkte Material' },
  phrases: {
    cible: '{p|den} auf {c}',
    avec: '{p|dem} auf {c}',
    defenseur: '{p|den} auf {c}',
    et: ' und ',
    ou: ' oder ',
    'pourquoi.deux': '{p|Der} auf {c} greift gleichzeitig {x} und {y} an: Eines von beiden fällt.',
    'pourquoi.un': '{p|Der} auf {c} greift {x} an.',
    'pourquoi.defendu': ' Gedeckt durch {x}.',
    'mots.petitRoque': 'kurze Rochade: Der König bringt sich am Königsflügel in Sicherheit',
    'mots.grandRoque': 'lange Rochade: Der König bringt sich am Damenflügel in Sicherheit',
    'mots.va': '{p|der} zieht nach {c}',
    'mots.prend': '{p|der} schlägt auf {c}',
    'mots.promotion': ' und wird {p|zum}',
    'mots.echec': ', mit Schach',
    'mots.mat': ', und das ist Schachmatt',
    'hangingPiece.toi':
      '{p|Dein} auf {c} ist nicht ausreichend gedeckt und geht verloren: {points} weniger.',
    'hangingPiece.lui':
      '{p|Gegner} auf {c} ist nicht ausreichend gedeckt und geht verloren: {points} zu holen.',
    'hangingPiece.gain': '{p|Gegner} auf {c} hängt: {points} zu holen.',
    'hangingPiece.perte': '{p|Dein} auf {c} ist in Gefahr: Es geht um {points}.',
    fork: 'Gabel: {p|der} auf {c} greift {n} Figuren auf einmal an ({cases}). Der Gegner kann nicht alles retten.',
    'fork.subie': 'Gabel: {p|der} auf {c} greift {n} Figuren auf einmal an ({cases}).',
    'pin.absolu':
      'Absolute Fesselung: {p|der} auf {c} steht vor dem eigenen König auf {d} und kann überhaupt nicht mehr ziehen. Ein ideales Angriffsziel.',
    pin: 'Fesselung: {p|der} auf {c} kann nicht wegziehen, ohne {x} preiszugeben.',
    skewer: 'Spieß: {p|der} auf {c} muss weichen und gibt dabei {x} preis.',
    'discoveredAttack.echec':
      'Abzugsschach: Weil {d} frei wird, öffnet sich die Linie für {p|den} auf {c} zum König. Das Schach muss pariert werden, nichts anderes ist möglich.',
    discoveredAttack:
      'Abzugsangriff: Das frei gewordene Feld {d} öffnet {p|dem} auf {c} die Linie nach {e}.',
    doubleCheck:
      'Doppelschach! Schlagen oder dazwischenziehen geht nicht: Der König muss ziehen, Punkt.',
    removingTheDefender:
      'Beseitigung des Verteidigers: Das Schlagen auf {c} nimmt {cases} den Schutz, jetzt kann man dort schlagen.',
    overloadedPiece:
      '{p|Der} auf {c} ist überlastet und deckt gleichzeitig {cases}. Greif eines davon an, dann fällt das andere.',
    trappedPiece:
      '{p|Der} auf {c} ist gefangen: Alle Fluchtfelder sind gedeckt. Es gibt keine Rettung.',
    backRankMate:
      'Vorsicht, Grundreihe: Der König auf {c} ist von den eigenen Bauern eingesperrt. Ein Turm oder eine Dame auf dieser Reihe setzt sofort matt.',
    smotheredMate:
      'Ersticktes Matt: Der König ist von den eigenen Figuren eingesperrt, und der Springer springt über jede Verteidigung.',
    'mateIn1.toi': 'Es gibt ein Matt in einem Zug, und es gehört dir.',
    'mateIn1.lui': 'Vorsicht: Dein Gegner hat ein Matt in einem Zug.',
    'mateIn.toi': 'Du hast ein erzwungenes Matt in {n} Zügen{ligne}.',
    'mateIn.lui': 'Dein Gegner hat ein erzwungenes Matt in {n} Zügen{ligne}.',
    'mateThreat.toi': 'Du drohst matt: Wenn der Gegner nicht pariert, ist es vorbei.',
    'mateThreat.lui': 'Dir droht ein Matt: Du musst es sofort parieren.',
    'sacrifice.perdant':
      'Opfer auf {c}: {points} gegeben und nichts dafür bekommen. Die Engine sieht weder Angriff noch offene Linie, die das wert wären.',
    'sacrifice.gagnant':
      'Opfer auf {c}: {points} gegeben, und sie sind es wert. Was die Stellung dafür bietet, wiegt schwerer als die Figur.',
    sacrifice:
      'Opfer auf {c}: {points} gegeben für einen Vorteil an anderer Stelle: Zeit, offene Linien, ein ungeschützter König.',
    promotion: 'Der Bauer erreicht {c} und wird zur Dame.',
    underPromotion: 'Unterverwandlung {p|zum}: Eine Dame würde hier nicht passen.',
    enPassant: 'En passant: {c} schlägt den Bauern, der gerade zwei Felder vorgerückt ist.',
    passedPawn:
      'Freibauer auf {c}: Kein gegnerischer Bauer kann ihn mehr aufhalten. Im Endspiel ist das oft entscheidend.',
    protectedPassedPawn:
      '**Gedeckter** Freibauer auf {c}: von einem Bauern gestützt, einer der größten Trümpfe überhaupt.',
    isolatedPawn:
      'Isolierter Bauer auf {c}: Kein eigener Bauer kann ihn je decken. Ein langfristiges Ziel.',
    doubledPawns: 'Doppelbauern auf {c}: Sie blockieren sich gegenseitig.',
    backwardPawn:
      'Rückständiger Bauer auf {c}: Kein Bauer kann ihn mehr stützen, und das Feld vor ihm ist kontrolliert.',
    outpost:
      'Vorposten auf {c}: Die Figur wird von einem Bauern gestützt, und kein gegnerischer Bauer kann sie vertreiben.',
    'bishopPair.toi':
      'Du hast das Läuferpaar: Öffne die Stellung, dann werden die Läufer immer stärker.',
    'bishopPair.lui':
      'Dein Gegner hat das Läuferpaar: Halte die Stellung geschlossen, sonst werden die Läufer immer stärker.',
    'badBishop.toi':
      'Schlechter Läufer auf {c}: Deine Bauern stehen auf Feldern seiner Farbe und ersticken ihn.',
    'badBishop.lui':
      'Schlechter Läufer auf {c}: Die Bauern deines Gegners stehen auf Feldern seiner Farbe und ersticken ihn.',
    'openFile.toi': 'Dein Turm auf {c} steht auf einer offenen Linie, seinem idealen Platz.',
    'openFile.lui':
      'Der gegnerische Turm auf {c} steht auf einer offenen Linie, seinem idealen Platz.',
    semiOpenFile:
      'Halboffene Linie für den Turm auf {c}: Der gegnerische Bauer auf dieser Linie ist ein Ziel.',
    seventhRank:
      'Turm auf der siebten Reihe, auf {c}: Er räumt Bauern ab und hält den König auf der Grundreihe fest.',
    exposedKing:
      'Der gegnerische König auf {c} steht ungeschützt. Jetzt lohnt es sich, Figuren zu ihm zu bringen, statt Material zu zählen.',
    'exposedKing.subi':
      'Dein König auf {c} steht ungeschützt. Bring ihn in Sicherheit, bevor du angreifst.',
    'kingSafety.toi': 'Dein König steht sicher: Du kannst unbesorgt an den Flügeln spielen.',
    'kingSafety.lui':
      'Der gegnerische König steht sicher: Ein direkter Angriff auf ihn wird teuer.',
    development:
      '{n} Figuren stehen noch auf ihren Ausgangsfeldern ({cases}). Entwickle sie, bevor du angreifst.',
    'development.adverse':
      'Beim Gegner stehen noch {n} Figuren auf ihrem Ausgangsfeld ({cases}). Öffne das Spiel, bevor sie herauskommen.',
    'centreControl.toi':
      'Du beherrschst das Zentrum: Deine Figuren haben mehr Felder als die gegnerischen.',
    'centreControl.lui':
      'Dein Gegner beherrscht das Zentrum: Seine Figuren haben mehr Felder als deine.',
    oppositeCastling:
      'Entgegengesetzte Rochaden: Schick deine Bauern gegen den gegnerischen König und zähl die Tempi. Es ist ein Wettrennen.',
    fianchetto: 'Fianchettierter Läufer auf {c}: Er beherrscht die ganze lange Diagonale.',
    'opposition.toi': 'Du hast die Opposition: Der gegnerische König muss weichen.',
    'opposition.lui': 'Dein Gegner hat die Opposition: Dein König wird weichen müssen.',
    'rookBehindPasser.toi':
      'Dein Turm auf {c} steht hinter dem Freibauern, genau dort, wo er hingehört.',
    'rookBehindPasser.lui':
      'Der gegnerische Turm auf {c} steht hinter dem Freibauern, genau dort, wo er hingehört.',
    'wrongBishop.toi':
      'Läufer der falschen Farbe: Deiner kontrolliert das Umwandlungsfeld nicht, das Endspiel ist theoretisch remis.',
    'wrongBishop.lui':
      'Läufer der falschen Farbe: Der gegnerische kontrolliert das Umwandlungsfeld nicht, das Endspiel ist theoretisch remis.',
    kingActivity:
      'Im Endspiel gehört dein König nach vorn: Er zählt wie eine zusätzliche Leichtfigur.',
    zugzwang: 'Zugzwang: Der Gegner muss ziehen, und jeder Zug verschlechtert seine Stellung.',
    blockade: 'Blockade auf {c}: Der gegnerische Freibauer ist gestoppt.',
    'spaceAdvantage.toi': 'Du hast mehr Raum: Vermeide Abtausch, deinem Gegner fehlen Felder.',
    'spaceAdvantage.lui':
      'Dein Gegner hat mehr Raum: Such den Abtausch, deinen Figuren fehlen Felder.',
    xRayAttack: 'Röntgenangriff auf {cases}.',
    connu: 'Du bist noch in bekannten Zügen: Diese Stellung hat einen Namen, {nom}.',
    mieux: 'Besser war {coup}.',
    exemple: 'Zum Beispiel: {ligne}.',
    'suite.tuJoues': 'du spielst {c}',
    'suite.ilJoue': 'dein Gegner spielt {c}',
    'suite.tuReponds': 'du antwortest {c}',
    'suite.ilRepond': 'dein Gegner antwortet {c}',
    cetaitMat: 'Das war matt.',
    ceCoupPrend: 'Dieser Zug schlägt {p|den} auf {c}.',
    'titre.brilliant': '{san} — brillant!',
    'titre.great': '{san} — der einzige Zug, der hält.',
    'titre.best': '{san} — Bester Zug.',
    'titre.excellent': '{san} — Ausgezeichnet.',
    'titre.good': '{san} — Guter Zug.',
    'titre.book': '{san} — Buchzug.',
    'titre.forced': '{san} — Erzwungener Zug.',
    'titre.inaccuracy': '{san} — Ungenauigkeit.',
    'titre.mistake': '{san} — Fehler.',
    'titre.miss': '{san} — Verpasste Gelegenheit.',
    'titre.blunder': '{san} — grober Fehler: {n} Punkte Gewinnchance verloren.',
    'verdict.brilliant': 'Brillant',
    'verdict.great': 'Einziger Zug',
    'verdict.best': 'Bester Zug',
    'verdict.excellent': 'Ausgezeichnet',
    'verdict.good': 'Guter Zug',
    'verdict.book': 'Buchzug',
    'verdict.forced': 'Erzwungener Zug',
    'verdict.inaccuracy': 'Ungenauigkeit',
    'verdict.mistake': 'Fehler',
    'verdict.miss': 'Verpasste Gelegenheit',
    'verdict.blunder': 'Grober Fehler',
    'apres.blancGagne': 'Nach diesem Zug steht Weiß auf Gewinn.',
    'apres.blancMieux': 'Nach diesem Zug steht Weiß klar besser.',
    'apres.blancLeger': 'Nach diesem Zug steht Weiß etwas besser.',
    'apres.egal': 'Nach diesem Zug bleibt die Stellung ausgeglichen.',
    'apres.noirLeger': 'Nach diesem Zug steht Schwarz etwas besser.',
    'apres.noirMieux': 'Nach diesem Zug steht Schwarz klar besser.',
    'apres.noirGagne': 'Nach diesem Zug steht Schwarz auf Gewinn.',
    'apres.matBlanc': 'Nach diesem Zug gewinnt Weiß: Matt in {n}.',
    'apres.matNoir': 'Nach diesem Zug gewinnt Schwarz: Matt in {n}.',
    'roque.petit.toi':
      'Dein König bringt sich am Königsflügel hinter seinen Bauern in Sicherheit, und dein Turm kommt übers Zentrum ins Spiel. Der lohnendste Zug der Eröffnung: zwei Probleme auf einmal gelöst.',
    'roque.petit.lui':
      'Der gegnerische König bringt sich am Königsflügel hinter seinen Bauern in Sicherheit, und der Turm kommt übers Zentrum ins Spiel.',
    'roque.grand.toi':
      'Dein König bringt sich am Damenflügel hinter seinen Bauern in Sicherheit, und dein Turm kommt übers Zentrum ins Spiel. Der lohnendste Zug der Eröffnung: zwei Probleme auf einmal gelöst.',
    'roque.grand.lui':
      'Der gegnerische König bringt sich am Damenflügel hinter seinen Bauern in Sicherheit, und der Turm kommt übers Zentrum ins Spiel.',
    'attaque.toi': 'Von {c} aus greift {p|dein} {liste} an.',
    'attaque.lui': 'Von {c} aus greift {p|gegner} {liste} an.',
    'centre.toi':
      'Dieser Zug nimmt {cases} im Zentrum unter Kontrolle: Raum entscheidet, wie frei sich deine Figuren bewegen.',
    'centre.lui':
      'Dieser Zug nimmt {cases} im Zentrum unter Kontrolle: Raum entscheidet, wie frei sich die gegnerischen Figuren bewegen.',
    'protege.toi': '{p|Dein} auf {c} deckt jetzt {x}.',
    'protege.lui': '{p|Gegner} auf {c} deckt jetzt {x}.',
    'reste.un.toi':
      'Eine Figur mehr im Spiel. Eine steht noch zu Hause: Entwickle sie, bevor du irgendetwas startest.',
    'reste.un.lui': 'Der Gegner hat eine Figur mehr im Spiel. Eine steht noch zu Hause.',
    'reste.toi':
      'Eine Figur mehr im Spiel. {n} stehen noch zu Hause: Ein Angriff mit zwei Figuren scheitert fast immer.',
    'reste.lui':
      'Der Gegner hat eine Figur mehr im Spiel. {n} stehen noch zu Hause: Ein Angriff mit zwei Figuren scheitert fast immer.',
    'ouvreLeFou.toi':
      'Dieser Zug öffnet die Diagonale: Dein Läufer kann nach {c} und die lange Diagonale aus sicherer Entfernung bestreichen.',
    'ouvreLeFou.lui':
      'Dieser Zug öffnet die Diagonale: Der gegnerische Läufer kann nach {c} und die lange Diagonale aus sicherer Entfernung bestreichen.',
    attente:
      'Dieser Zug nimmt den Figuren der anderen Seite das Feld {c}. Ein Wartezug: Er schafft nichts, er verhindert.',
    'soutien.toi':
      'Dein Bauer auf {c} stützt einen anderen auf {d}: Zwei Bauern, die sich halten, sind viel mehr wert als zwei vereinzelte.',
    'soutien.lui':
      'Der gegnerische Bauer auf {c} stützt einen anderen auf {d}: Zwei Bauern, die sich halten, sind viel mehr wert als zwei vereinzelte.',
    avance:
      'Dieser Bauer rückt nach {c} vor und gewinnt Raum: Jedes gewonnene Feld fehlt den Figuren der anderen Seite.',
    prepare:
      'Dieser Bauer bereitet den Boden, ohne sich zu exponieren: Er öffnet seinen Figuren ein Feld und bleibt außer Reichweite.',
    'colonneLibre.toi': 'Die {c}-Linie ist vor deinem Turm frei: Dort ist er am meisten wert.',
    'colonneLibre.lui':
      'Die {c}-Linie ist vor dem gegnerischen Turm frei: Dort ist er am meisten wert.',
    'prise.toi': 'Du schlägst {p|den} auf {c}.',
    'prise.lui': 'Dein Gegner schlägt {p|deinen} auf {c}.',
    'sansReprise.toi': 'Keine gegnerische Figur kann auf {c} zurückschlagen.',
    'sansReprise.lui': 'Keine deiner Figuren kann auf {c} zurückschlagen.',
    'echange.toi':
      'Dein Gegner kann auf {c} mit {liste} zurückschlagen, aber das ist ein Abtausch: {a|nu} gegen {b|nu}, das Material bleibt gleich.',
    'echange.lui':
      'Du kannst auf {c} mit {liste} zurückschlagen: ein Abtausch, {a|nu} gegen {b|nu}, das Material bleibt gleich.',
    'change.toi':
      'Selbst wenn dein Gegner auf {c} zurückschlägt, machst du Gewinn: {a|nu} gegen {b|nu}.',
    'change.lui':
      'Selbst wenn du auf {c} zurückschlägst, macht dein Gegner Gewinn: {a|nu} gegen {b|nu}.',
    'bilan.ouverture': 'Du hast {nom} ({eco}) gespielt, {n} Halbzüge lang nach Theorie.',
    'bilan.remarquables':
      'Bemerkenswerte Züge: {n}. Du hast Möglichkeiten gefunden, die viele übersehen.',
    'bilan.phase.opening': '{n} deiner Fehler fielen in der Eröffnung.',
    'bilan.phase.middlegame': '{n} deiner Fehler fielen im Mittelspiel.',
    'bilan.phase.endgame': '{n} deiner Fehler fielen im Endspiel.',
    'bilan.titre.tresHaut': 'Partie auf sehr hohem Niveau: {pct} % Genauigkeit.',
    'bilan.titre.belle': 'Schöne Partie: {pct} % Genauigkeit und kaum verlorene Zeit.',
    'bilan.titre.inegale':
      'Wechselhafte Partie: echte Glanzlichter, aber auch grobe Fehler zum Ausbessern ({n}).',
    'bilan.titre.sansGaffe':
      'Kein grober Fehler: Das ist die Grundlage, und du hast sie gehalten. {pct} % Genauigkeit.',
    'bilan.titre.progres': '{pct} % Genauigkeit. Hier kannst du schnell besser werden.',
    'bilan.conseil.enPrise':
      'Deine Schwachstelle heute: hängende Figuren. Nimm dir vor jedem Zug zwei Sekunden und prüf, was der Gegner angreift.',
    'bilan.conseil.fourchette':
      'Gabeln haben dich viel gekostet. Achte auf Felder, von denen ein Springer zwei deiner Figuren zugleich erreicht.',
    'bilan.conseil.clouage':
      'Vorsicht vor Fesselungen: Eine Figur vor deinem König oder deiner Dame kann nicht mehr ziehen, und alle können sie angreifen.',
    'bilan.conseil.couloir':
      'Die Grundreihe. Gib deinem König ein Luftloch, sobald deine Türme die letzte Reihe verlassen.',
    'bilan.conseil.ralentir':
      'Oberste Priorität: langsamer spielen. Die meisten verlorenen Punkte kommen von zu schnellen Zügen in ruhigen Stellungen.',
    'bilan.conseil.calcul':
      'Übe das kurze Rechnen: Immer zwei Züge vorauszudenken würde die meisten dieser Fehler vermeiden.',
    'bilan.conseil.continuer':
      'Weiter so, und dazu täglich ein paar Taktikaufgaben, um den Blick zu schärfen.',
  },
}
