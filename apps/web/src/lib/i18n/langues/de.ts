/**
 * Deutsch.
 *
 * L'allemand est la langue du plus ancien club du monde et de la plus grosse
 * fédération d'Europe : l'Allemagne compte à elle seule plus de licenciés que
 * la France, l'Italie et l'Espagne réunies. Traduction complète.
 *
 * Tutoiement assumé, comme dans toute l'application. Le « Sie » serait plus
 * conventionnel en allemand ; il serait aussi plus froid qu'un coach qui
 * t'explique un clouage.
 */

import type { Traduction } from '../dictionary.ts'

export const de: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Finde ihn. Jedes Mal.',
    description:
      'Die freie Schachplattform: geführte Lektionen mit Stimme, Zug für Zug erklärte Analyse, Partien gegen den Computer oder mit Freunden. Kostenlos, ohne Werbung, ohne Pflichtkonto.',
  },

  nav: {
    restOfSection: 'Der Rest des Bereichs {rubrique}',
    home: 'Start',
    play: 'Spielen',
    career: 'Karriere',
    careerHint: 'Zwölf Kapitel, vom ersten Zug bis zum ersten klaren Sieg',
    puzzles: 'Taktikaufgaben',
    openings: 'Eröffnungen',
    endgames: 'Endspiele',
    analysis: 'Analyse',
    vision: 'Brettblick',
    glossary: 'Glossar',
    glossaryIntro:
      '{n} Begriffe, einfach erklärt – die Regeln, das Material, die Partiephasen und die Motive, die der Coach in deinen Partien erkennt und benennt. {illustres} davon zeigen sich auf einem Brett: Ihr Name trägt einen Punkt. Der Lautsprecher rechts neben jedem Wort liest die Erklärung vor.',
    famRegles: 'Regeln',
    famPieces: 'Figuren und Material',
    famPhases: 'Partiephasen',
    famEvaluation: 'Bewertung und Spiel',
    famMotifs: 'Taktische Motive',
    leaderboard: 'Rangliste',
    friends: 'Freunde',
    editor: 'Editor',
    studies: 'Studien',
    settings: 'Einstellungen',
    signIn: 'Anmelden',
    signUp: 'Konto erstellen',
    signOut: 'Abmelden',
    menu: 'Menü',
    community: 'Gemeinschaft',
    tools: 'Werkzeuge',
    more: 'Mehr',
    moreHint: 'Gemeinschaft, Werkzeuge, Konto und Einstellungen',
    account: 'Konto',
    about: 'Über',
    credits: 'Danksagungen & Lizenzen',
    installDesktop: 'Auf dem Computer installieren',
    privacy: 'Datenschutz',
    admin: 'Verwaltung',
    updatesAvailable: '{n} Update(s) verfügbar',
    vsComputer: 'Gegen den Computer',
    vsFriend: 'Gegen jemanden',
    lichess: 'Gegen jemanden auf Lichess',
    localGame: 'Zu zweit an diesem Bildschirm',
    correspondence: 'Meine Fernpartien',
    tournaments: 'Turniere',
    watch: 'Eine Partie zuschauen',
    lessons: 'Geführte Lektionen',
    palier: 'Deine Stufe',
    principes: 'Grundsätze und Merkzettel',
    puzzleRush: 'Puzzle Rush',
    dailyChallenge: 'Tagesaufgabe',
    analyseGame: 'Eine Partie analysieren',
    stats: 'Statistiken',
    myProfile: 'Mein Profil',
    clock: 'Schachuhr',
    eloCalculator: 'Elo-Rechner',
    draw: 'Auslosung',
    arbiter: 'Schiedsrichter-Spickzettel',
    vsComputerHint: '20 Stufen, 7 Persönlichkeiten',
    vsFriendHint: 'ein Link, oder mehrere Tage pro Zug',
    lichessHint: 'echte Gegner, zu jeder Uhrzeit',
    localGameHint: 'zu zweit, an einem Gerät',
    clockHint: 'die Uhr für deine Partie am echten Brett',
    eloCalculatorHint: 'was ein Turnier dir bringt oder kostet',
    drawHint: 'Farben, Paarungen, Startreihenfolge',
    arbiterHint: 'die umstrittenen Regeln, auf einer Seite',
    correspondenceHint: 'die Partien, in denen du am Zug bist',
    tournamentsHint: 'eine Arena: man kommt und geht, wann man will',
    leaderboardHint: 'wer hier spielt, und wie stark',
    friendsHint: 'dein Adressbuch und die erhaltenen Herausforderungen',
    statsHint: 'was deine Partien über dein Spiel sagen',
    watchHint: 'die laufenden Partien',
    lessonsHint: '{n} Lektionen, von null bis zum Repertoire',
    palierHint: 'was dich auf deiner Stufe Punkte kostet',
    principesHint: 'der Merkzettel vor jedem Zug, und die Grundsätze',
    openingsHint: '3810 benannte Eröffnungen',
    endgamesHint: '3568 sortierte Stellungen',
    visionHint: 'Felder auf einen Blick erkennen',
    glossaryHint: 'das Vokabular, erklärt',
    puzzlesHint: 'Taktik, auf deiner Stufe',
    puzzleRushHint: 'so viele wie möglich, gegen die Uhr',
    puzzleDuel: 'Aufgabenduell',
    puzzleDuelHint: 'gegen jemanden, den du kennst, in drei Minuten',
    dailyChallengeHint: 'dieselbe Stellung für alle',
    analyseGameHint: 'Zug für Zug, mit Begründung',
    studiesHint: 'deine kommentierten Stellungen',
    editorHint: 'eine Stellung aufbauen',
    levelTest: 'Einstufungstest',
    levelTestHint: 'sechs Minuten, um zu wissen, wo du stehst',
    progress: 'Besser werden',
    listen: 'Lehrgang anhören',
    listenHint: 'die Lektionen, laut vorgelesen',
    groupLearn: 'Lernen',
    groupTrain: 'Trainieren',
    groupReference: 'Nachschlagen',
  },

  home: {
    statsLevels: 'Gegnerstufen, von {min} bis {max} Elo',
    statsTablebase: 'Steine: Endspiele perfekt gelöst',
    heroTitle: 'Schach, endlich erklärt.',
    heroSubtitle:
      'Eine Engine, die nicht nur sagt, welcher Zug der beste ist, sondern **warum**. Eine Stimme, die dich begleitet. Und null Euro, für immer.',
    ctaGuest: 'Ohne Registrierung',
    features: {
      coachTitle: 'Ein Trainer, der spricht',
      coachBody:
        'Jeder Zug wird laut kommentiert. Fesselung, Gabel, Grundreihenmatt: Du hörst ihre Namen genau dann, wenn sie auf deinem Brett auftauchen.',
      analysisTitle: 'Erklärte Analyse',
      analysisBody:
        'Stockfish 19 läuft mit voller Kraft auf dem Server. Jeder Fehler wird eingeordnet, der beste Zug gezeigt — und vor allem steht der Grund ausgeschrieben da.',
      levelsTitle: '20 Stufen, 7 Charaktere',
      levelsBody:
        'Von 100 bis 3200 Elo. Gegner mit eigenem Stil: einer stürmt, einer erdrosselt, ein dritter opfert alles. Wähle deinen Sparringspartner.',
      dataTitle: 'Millionen von Stellungen',
      dataBody:
        '3810 benannte Eröffnungen, sechs Millionen bewertete und verschlagwortete Aufgaben, perfekte Endspiele bis sieben Steine. Alles frei verwendbar.',
      friendsTitle: 'Deine Freunde, ein Link',
      friendsBody:
        'Partie erstellen, Adresse teilen, spielen. Keine Registrierung für den Gast, keine Werbung, kein Limit.',
      freeTitle: '100 % kostenlos, 100 % frei',
      freeBody:
        'Keine Bezahlfunktion, kein Tracker, keine verkauften Daten. Der Quelltext steht unter AGPL: Hoste ihn selbst, wenn du willst.',
    },
    badge: '100 % kostenlos · Open Source · werbefrei',
    heroTitleTop: 'Schach,',
    heroTitleBottom: 'endlich erklärt.',
    noSignup: 'Keine Anmeldung nötig, um zu spielen oder zu lernen.',
    accountBefore: 'Ein Konto —',
    accountLink: 'kostenlos, ein Benutzername und ein Passwort',
    accountAfter:
      '— bringt die Tagesaufgabe, deine Serie, deine Wertung je Bedenkzeit und den Verlauf deiner Partien.',
    goFurther: 'Weitergehen',
    statsGames: 'gespielte Partien',
    statsPuzzles: 'verfügbare Aufgaben',
    statsOpenings: 'erfasste Eröffnungen',
    startTitle: 'Wo anfangen?',
    discoverTitle: 'Ich entdecke Schach neu',
    discoverHint: 'Erste Lektion · {lecon} · {minutes} Min.',
    knowTitle: 'Ich kann schon spielen',
    knowHint: 'Einstufungstest · {n} Stellungen',
    playTitle: 'Ich will einfach spielen',
    playHint: 'Gegen den Computer · {n} Stufen · ohne Konto',
    catalogTitle: 'Genug, um jahrelang besser zu werden',
    dailyNeedsAccount: 'Braucht ein kostenloses Konto — es führt deine Tagesserie',
  },

  opponent: {
    levelBadge: '≈ {elo} · Nr. {niveau}',
    notFound: 'Gegner nicht gefunden',
    metaTitle: '{nom} — künstlicher Gegner',
    all: 'Alle Gegner',
    galleryIntro:
      'Sieben Charaktere, verteilt auf {total} Stufen. Jeder bewertet Züge auf seine Art, und seine Seite zeigt die Zahlen dahinter und wie man ihn schlägt.',
    whereYouMeet: 'Wo du ihn triffst',
    atLevel: 'Auf Stufe {numeros} von {total}, also {min} Elo.',
    atLevels: 'Auf den Stufen {numeros} von {total}, also {min} bis {max} Elo.',
    playAgainst: 'Gegen {nom} spielen',
    character: 'Sein Charakter',
    characterHint:
      'Was seine Bewertung einem Zug hinzufügt oder abzieht, in Hundertsteln eines Bauern. Diese Zahl lässt ihn so spielen.',
    noBias:
      'Keine Neigung, auf keiner Achse. Als Einziger der Gruppe, und genau das macht ihn so unangenehm.',
    howToBeat: 'So schlägst du ihn',
  },

  credits: {
    title: 'Danksagungen & Lizenzen',
    engines: 'Engines und Regeln',
    datasets: 'Datensätze',
    assets: 'Grafik und Töne',
    libraries: 'Bibliotheken',
    intro:
      'Le Coup Parfait gäbe es nicht ohne die freie Arbeit anderer. Alles Folgende wird gemäß seiner Lizenz verwendet, und diese Seite gehört dazu: Mehrere dieser Lizenzen verlangen ausdrücklich die Namensnennung.',
    licenceTitle: 'Die Lizenz von Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait steht unter der',
    licenceStrong: 'GNU Affero General Public License v3 oder neuer',
    licenceAfter:
      '. Das ist kein Zufall: Stockfish steht unter der GPL, und jedes Werk, das es einbindet, braucht eine kompatible Lizenz. Die AGPL ergänzt eine für Onlinedienste entscheidende Klausel: Wer eine geänderte Version hostet, muss ihren Quellcode veröffentlichen.',
    licenceConcretely:
      'Praktisch heißt das: Du kannst es nutzen, ändern, für deine Freunde hosten und weitergeben. Einzige Pflicht: Lass den Nächsten dieselbe Freiheit.',
    nonCommercialBefore: 'Figurensätze unter der Lizenz',
    nonCommercialAfter:
      '(nicht kommerziell) wurden bewusst weggelassen, so schön sie sind: Ihre Klausel würde die freie Weitergabe unmöglich machen.',
    moreAboutProject: 'Mehr über das Projekt',
    by: 'von {auteur}',
    librariesCount: 'Die {n} in der App enthaltenen Bibliotheken.',
  },

  play: {
    title: 'Spielen',
    vsComputer: 'Gegen den Computer',
    vsComputerBlurb: 'Fünfundzwanzig Stufen, vom allerersten Zug bis zum Großmeister.',
    vsFriend: 'Gegen jemanden',
    vsFriendBlurb: 'Von fünfzehn Sekunden bis vierzehn Tagen pro Zug. Ein Link, oder ein Freund.',
    localGame: 'Am selben Bildschirm',
    localBlurb: 'Zwei Spieler, ein Gerät.',
    watchGame: 'Eine Partie zuschauen',
    watchBlurb: 'Verfolge laufende Partien anderer live, Zug für Zug.',
    correspondence: 'Fernschach',
    correspondenceShort: 'ein Zug, wann du kannst, über mehrere Tage',
    correspondenceBlurb: 'Ein Zug, wenn du kannst, über Tage. Niemand wartet vor dem Bildschirm.',
    arena: 'Arena',
    arenaBlurb:
      'Ein Turnier, bei dem man kommt und geht, wann man will, und nach jeder Partie neu gepaart wird.',
    lobbyIntro:
      'Gegen die Maschine, um in deinem Tempo zu üben, gegen einen Freund zum Spaß oder zu zweit an einem Bildschirm.',
    vsComputerDetail: '20 Stufen · 7 Charaktere · von 100 bis 3200 Elo',
    vsFriendDetail: 'Von 15 Sekunden bis 14 Tage pro Zug · ein Link oder ein Freund',
    correspondenceDetail: 'Ein Zug, wann du kannst · 1 bis 14 Tage pro Zug',
    localDetail: 'Auf Wunsch dreht sich das Brett nach jedem Zug',
    arenaDetail: 'Komm, wann du willst, geh, wann du willst',
    watchDetail: 'Laufende Partien, Zug für Zug verfolgt',
    opponentsTitle: 'Deine künstlichen Gegner',
    opponentsHint: 'Jeder spielt wirklich anders: Bei der Zugwahl neigt jeder zu dem, was er mag.',
    allPortraits: 'Alle Porträts',
    white: 'Weiß',
    black: 'Schwarz',
    timeControl: 'Bedenkzeit',
    start: 'Partie beginnen',
  },

  computer: {
    back: 'Zurück zur Moduswahl',
    intro: '{n} Stufen, {p} Charaktere. Wähle einen Gegner knapp über dir.',
    badFen: 'Diese Stellung ist nicht spielbar.',
    badFenHint:
      'Vielleicht fehlt ein König, oder eine Seite steht schon im Schach. Die Partie beginnt normal.',
    resume: 'Du hast eine laufende Partie',
    resumeDetail: 'Gegen {moteur}, Stufe {niveau} · mit {couleur} · {coups} Halbzüge, {depuis}.',
    forget: 'Verwerfen',
    step1: 'Gegen wen spielst du?',
    opponentGroup: 'Gegner',
    noneBeaten:
      'Noch keine Stufe geschlagen. Fang mit der ersten an — sie lernt gleichzeitig mit dir.',
    bestBeaten: 'Höchste geschlagene Stufe:',
    winsOf: '{victoires} Siege aus {parties} Partien.',
    oneWinOf: '{victoires} Sieg aus {parties} Partien.',
    nextToBeat: 'Gegen Stufe {niveau} antreten, die nächste, die es zu schlagen gilt',
    playStyle: 'Spielstil',
    styleHuman: 'Menschlich (Maia)',
    styleHumanHint: 'Ein Netz, trainiert mit Millionen echter Partien',
    styleEngine: 'Engine (Stockfish)',
    styleEngineHint: 'Die stärkste der Welt, auf die gewählte Stufe gedrosselt',
    styleHumanNote: 'Maia macht die Fehler, die Menschen auf diesem Niveau wirklich machen.',
    styleEngineNote:
      'Stockfish spielt genau und macht dann aus heiterem Himmel einen schwachen Zug.',
    styleOutOfRange:
      'Maia hat aus Partien von Menschen zwischen {min} und {max} Elo gelernt und spielt nur in diesem Bereich: Auf Stufe {niveau} spielt Stockfish. Für Maia wähle eine Stufe zwischen {premier} und {dernier}.',
    step2: 'Deine Farbe und die Bedenkzeit',
    yourColour: 'Deine Farbe',
    colour: 'Farbe',
    whiteStarts: 'Weiß beginnt. Zum Lernen: abwechseln.',
    randomColour: 'Zufällige Farbe',
    step3: 'Während der Partie',
    ratedNeedsAccount: 'Braucht ein Konto: Dort wird die Wertung geführt.',
    ratedHint:
      'Das Ergebnis ändert deine Wertung in dieser Bedenkzeit. Dafür: keine Rücknahme, keine Tipps, keine Kommentare.',
    commentaryEach: 'Jeden Zug kommentieren',
    commentaryRated: 'In gewerteten Partien nicht verfügbar: Der Kommentar zeigt den besten Zug.',
    commentaryHint:
      'Was dein Zug wert ist, die besten Möglichkeiten und warum, laut vorgelesen. Für den Einstieg empfohlen.',
    commentaryOpponent: 'Auch den Gegner kommentieren',
    commentaryOpponentHint:
      'Doppelt so viele Kommentare. Eher zum Zerlegen einer Partie als zum Spielen.',
    summaryRated: 'gewertete Partie',
    summaryCoach: 'Trainer an',
    summaryPlain: 'ohne Kommentar',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Engine wird geladen…',
    thinking: 'denkt nach…',
    engineLevel: 'Stufe {niveau}',
    backToGame: 'Zurück zur Partie',
    continuePlays: 'Weiter — {adversaire} zieht',
    reviewingGame: 'Du siehst dir die Partie noch einmal an. Nichts wird gelöscht.',
    reviewingMove: 'Du siehst dir die Partie noch einmal an — Zug {coup}. Nichts wird gelöscht.',
    shouldHavePlayed:
      'Besser war {conseille} statt {joue} — der blaue Pfeil zeigt diesen Zug in der Stellung davor, nicht einen Zug für jetzt.',
    enginePreferred:
      'Dein Zug ist gut. Die Engine zog {conseille} knapp vor — der blaue Pfeil zeigt ihn in der Stellung davor, nicht als Zug für jetzt.',
    gameOptions: 'Partieoptionen',
    yourMove: 'Dein Zug',
    advisedMove: 'Empfohlener Zug (Nr. {rang})',
    evaluation: 'Bewertung: {score}.',
    expectedLine: 'Erwartete Fortsetzung: {coups}.',
    engineTop: 'Die Engine setzt ihn bei dieser Tiefe an die erste Stelle.',
    hintFailed: 'Gerade lässt sich kein Tipp berechnen.',
    hintTitle: 'Die Engine nach dem besten Zug fragen',
    undoTitle: 'Nimmt deinen letzten Zug und die Antwort des Computers zurück',
    undoAria: 'Deinen letzten Zug zurücknehmen',
    backToChapter: 'Zurück zu Kapitel {n}',
    backToTournament: 'Zurück zum Turnier',
    otherSession: 'Andere Einheit',
    usedHint:
      'du hast einen Tipp angefordert. Keine Wertung, keine Karriere, keine Tagesaufgabe, aber du verlierst auch nichts.',
    usedTakeback:
      'du hast einen Zug zurückgenommen. Keine Wertung, keine Karriere, keine Tagesaufgabe, aber du verlierst auch nichts.',
    ratedAnnounceFailed: 'diese Partie wird nicht gewertet',
    ratedAnnounceFailedHint:
      'Der Server konnte die Ankündigung nicht speichern. Geh zurück und starte die Partie neu, damit sie zählt.',
    unratedNoOpponent: 'der Gegner hat keine angegebene Elo.',
    unratedUnverifiable:
      'ein Sieg auf Zeit oder durch Aufgabe des Computers ist auf dem Brett nicht zu sehen: Er lässt sich nicht prüfen.',
    unratedSetupPosition: 'die Partie begann nicht aus der Grundstellung.',
    unratedNotAnnounced:
      'sie war vor dem Start nicht angemeldet. Starte sie neu aus der Einrichtung.',
    unratedMismatch:
      'sie passt nicht zur Anmeldung: Stufe, Bedenkzeit oder Farbe haben sich geändert.',
    unratedTooFast: 'sie ging zu schnell, um gespielt worden zu sein.',
    unratedTooShort: 'sie hat weniger als zehn Halbzüge.',
    unratedTooSoon: 'nur eine gewertete Partie pro Minute.',
    unratedOpponentMoves:
      'die empfangenen Züge sind nicht die, die der Server gespielt hat. Die Partie bleibt in deinem Verlauf.',
    ratedServerLost:
      'Der Server antwortet nicht mehr. Die Partie geht weiter, wird aber nicht gewertet.',
    unratedUnavailable: 'der Wertungsdienst war nicht erreichbar. Die Partie bleibt gespeichert.',
    unratedUnknown: 'der Server hat sie nicht gezählt.',
    tcMinutes: '{m} min',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Ohne Limit',
    tcHelp3: 'Je drei Minuten, ohne Inkrement. Für die Reflexe.',
    tcHelp5: 'Je fünf Minuten, ohne Inkrement.',
    tcHelp5i3: 'Fünf Minuten zu Beginn, drei Sekunden mehr pro Zug.',
    tcHelp10: 'Je zehn Minuten: das richtige Tempo zum Lernen.',
    tcHelp10i5: 'Zehn Minuten zu Beginn, fünf Sekunden mehr pro Zug.',
    tcHelp15i10: 'Fünfzehn Minuten, zehn Sekunden pro Zug: Zeit zum Rechnen.',
    tcHelp30: 'Je dreißig Minuten, für eine richtig lange Partie.',
    tcHelpNone: 'Keine Uhr. Nimm dir so viel Zeit, wie du brauchst.',
    opponentStrength: '≈ {elo} Elo · Stufe {n} von {total}',
    ladderLabel: 'Stufe des Gegners wählen, von 1 bis {n}',
    ladderCard: 'Stufe {n}, {nom}, etwa {elo} Elo',
    ladderLevel: 'Stufe {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'schon geschlagen',
    ladderTier: 'Etappe „{palier}“. Unsicher, wo du stehst?',
    ladderTest: 'Der Einstufungstest sagt es dir',
    sessionToggle: 'Themensitzung',
    sessionHint: 'Ein Thema zu Beginn und am Ende eine Bilanz, wo es vorkam.',
    sessionRated: 'Nicht in gewerteten Partien: Eine Sitzung ist Übung.',
    leaveTitle: 'Laufende Partie verlassen?',
    leaveHint: 'Du kehrst zu den Einstellungen zurück, um eine neue zu starten.',
    leaveAction: 'Partie verlassen',
    sessionThemes: 'Themen für die Stufe „{palier}“',
    ratedSession: 'In einer Themenstunde nicht möglich: Das ist Training.',
    summarySession: 'Themenstunde „{theme}“',
  },

  live: {
    errors: {
      tooFast: 'Zu viele Aktionen auf einmal. Warte kurz.',
      missingSlug: 'Die Kennung der Partie fehlt.',
      linkUsed: 'Dieser Link gehört zu einer beendeten Partie. Erstelle eine neue.',
      serverFull: 'Der Server ist mit Partien ausgelastet. Versuch es gleich noch einmal.',
      tooManyRooms:
        'Du hast schon zu viele offene Partien. Beende eine, bevor du eine neue erstellst.',
      notAPlayer: 'Du spielst in dieser Partie nicht mit.',
      notPlaying: 'Die Partie läuft nicht.',
      notYourTurn: 'Du bist nicht am Zug.',
      flagged: 'Die Zeit ist abgelaufen.',
      illegal: 'Unzulässiger Zug.',
      unknown: 'Der Server hat die Anfrage abgelehnt.',
    },
    connecting: 'Verbindung zur Partie…',
    gameLabel: 'Partie {slug}',
    serverDown: 'Spielserver nicht erreichbar',
    serverDownHint:
      'Der Live-Dienst antwortet nicht. Spiel solange gegen den Computer: Das läuft ganz in deinem Browser.',
    reconnecting:
      'Verbindung verloren, neuer Versuch. Dein Platz bleibt frei: Du verlierst nur, wenn dein Gegenüber wartet, und nie vor der halben Bedenkzeit.',
    waitingPlayer: 'Warten…',
    disconnected: 'getrennt',
    reviewOver: 'Du siehst einen früheren Zug. Die Partie ist vorbei, keine Eile.',
    reviewLive: 'Du siehst einen früheren Zug. Die Uhr läuft weiter.',
    backToLive: 'Zurück zur Partie',
    hintFailed: 'Gerade lässt sich kein Tipp berechnen.',
    hintAlreadyTold: 'Dein Gegenüber weiß schon Bescheid. Fordere einen weiteren Tipp an.',
    hintWillTell: 'Frag die Engine nach dem besten Zug. Dein Gegenüber wird informiert.',
    hintAria: 'Tipp anfordern',
    resignConfirm: 'Partie aufgeben?',
    resignAria: 'Partie aufgeben',
    drawOffered: 'Dein Gegenüber bietet Remis an.',
    drawOfferedHint: 'Unten annehmen oder ablehnen.',
    chat: 'Chat',
    chatDialog: 'Partie-Chat',
    chatClose: 'Chat schließen',
    chatEmpty: 'Sag deinem Gegenüber Hallo.',
    messageActions: '{nom} melden oder blockieren',
    report: 'Melden',
    reported: 'Gemeldet',
    block: '{nom} blockieren',
    reportedToast: 'Nachricht gemeldet. Danke: Die Verwaltung liest sie.',
    reportFailed: 'Die Meldung konnte nicht gesendet werden. Versuch es noch einmal.',
    blockedToast: 'Du siehst keine Nachrichten von {nom} mehr.',
    blockedLine: '{nom} ist blockiert: Die Nachrichten sind ausgeblendet.',
    unblock: 'Freigeben',
    chatPlaceholder: 'Nachricht…',
    chatAria: 'Chatnachricht',
    chatSend: 'Senden',
    waitingOpponent: 'Warten auf dein Gegenüber…',
    waitingOpponentHint:
      'Teile die Adresse dieser Seite. Die Partie beginnt, sobald jemand dazukommt.',
    copyLink: 'Link kopieren',
    coachPanel: 'Der Trainer',
    aboutMove: 'Zu {coup} ·',
  },

  appariement: {
    row: 'Gegner finden',
    rowDetail: 'Jemand, der gerade dieselbe Bedenkzeit sucht. Kein Link nötig.',
    rowImpossible: 'Die Suche läuft in Echtzeit: Wähle eine Bedenkzeit in Minuten.',
    title: 'Gegner finden',
    intro: 'Wähle eine Bedenkzeit: Du spielst gegen die erste Person, die dieselbe sucht.',
    timeControl: 'Gesuchte Bedenkzeit',
    categoryNote: '{categorie}. Gewertet, wenn ihr beide angemeldet seid, sonst freundschaftlich.',
    search: 'Suchen',
    back: 'Zurück',
    searching: 'Gegner wird gesucht…',
    searchingHint:
      'Bei {cadence}. Je länger du wartest, desto größer darf der Wertungsabstand sein.',
    elapsed: 'Wartezeit: {duree}',
    cancel: 'Abbrechen',
    found: 'Gegner gefunden: {pseudo}',
    errors: {
      badTimeControl: 'Diese Bedenkzeit gibt es bei der Schnellsuche nicht.',
      queueFull: 'Gerade suchen zu viele. Versuch es gleich noch einmal.',
      replaced: 'Deine Suche läuft jetzt in einem anderen Tab.',
    },
  },

  lichess: {
    title: 'Auf Lichess spielen',
    intro: 'Echte Gegner, ohne dieses Brett zu verlassen.',
    blurb: 'Echte Gegner zu jeder Zeit, mit deinem kostenlosen Lichess-Konto.',
    detail: '10 bis 30 Minuten · ungewertet oder gewertet',
    link: 'Mein Lichess-Konto verbinden',
    linkHint: 'Lichess ist kostenlos und werbefrei. Es fragt dich ein einziges Mal um Erlaubnis.',
    signUp: 'Noch kein Konto? Erstelle eins',
    linkedAs: 'Verbunden mit {pseudo}',
    unlink: 'Trennen',
    linkErrors: {
      refusee: 'Du hast den Zugriff abgelehnt. Dein Konto ist nicht verbunden.',
      echec: 'Die Verbindung hat nicht geklappt. Versuch es noch einmal.',
      expiree: 'Die Erlaubnis ist abgelaufen. Verbinde dein Konto neu.',
      appli: 'Aktualisiere die App, um dein Konto zu verbinden.',
    },
    ongoing: 'Deine laufenden Partien',
    stakes: 'Wertung der Partie',
    ratedHint: 'Zählt für deine Lichess-Wertung.',
    noHelp: 'Kein Trainer, keine Tipps: So sind die Lichess-Regeln.',
    searchErrors: {
      reseau: 'Lichess antwortet nicht. Prüfe deine Verbindung.',
      attendre: 'Lichess bittet um eine Pause. Versuch es in einer Minute.',
      refus: 'Lichess hat die Suche abgelehnt. Vielleicht läuft schon eine andere Partie.',
      personne: 'Gerade niemand da. Versuch es erneut oder wähle eine andere Bedenkzeit.',
    },
    newSearch: 'Neue Suche',
    notFound: 'Diese Partie kann hier nicht gespielt werden.',
    firstMove: 'Du bist dran: zieh bald',
    reconnecting: 'Verbindung zu Lichess wird wiederhergestellt…',
    moveFailed: 'Dein Zug kam nicht an. Spiel ihn noch einmal.',
    actionFailed: 'Lichess hat das nicht angenommen. Versuch es noch einmal.',
    claimWin: 'Sieg beanspruchen',
    abort: 'Partie abbrechen',
    aborted: 'Partie abgebrochen, ohne Folgen.',
  },

  friendGame: {
    title: 'Gegen jemanden spielen',
    spectating: 'Du schaust dieser Partie zu. Du kannst im Chat schreiben, aber nicht spielen.',
    spectatingWithOthers:
      'Du schaust dieser Partie zu, Zuschauer: {n}. Du kannst im Chat schreiben, aber nicht spielen.',
    introLive: 'Wähle eine Bedenkzeit, dann sende einen Link oder fordere einen Kontakt heraus.',
    introDays:
      'Ein Zug alle {jours} Tage. Beide brauchen ein Konto: Die Partie muss auf euch warten können.',
    introOneDay:
      'Ein Zug pro Tag. Beide brauchen ein Konto: Die Partie muss auf euch warten können.',
    timeControl: 'Bedenkzeit',
    timeControlHint:
      '„3 | 2“ heißt: 3 Minuten zu Beginn und 2 Sekunden mehr für jeden deiner Züge.',
    orOverDays: 'Oder über mehrere Tage',
    daysShort: 'Fern',
    dayUnit: '{n} T.',
    sendLink: 'Partie-Link senden',
    sendLinkDetail:
      'Eine Partie mit wem du willst. Ein Konto ist nicht nötig: klicken und spielen.',
    sendLinkImpossible: 'Über mehrere Tage musst du jemanden aus deiner Liste wählen.',
    inviteSomeone: 'Lade jemanden ein',
    inviteSomeoneDetail: 'Schick deinen Link: Nach der Anmeldung seid ihr sofort befreundet.',
    signInToChallenge: 'Melde dich an, um Freunde herauszufordern',
    signInToChallengeDetail:
      'Ohne Konto klappt die Partie per Link bestens, aber es gibt keine Freundesliste.',
    yourFriends: 'Deine Freunde',
    nobodyYet: 'noch niemand',
    manageBook: 'Liste verwalten',
    emptyBookBefore: 'Deine Liste ist leer. Schick den Einladungslink oder',
    emptyBookLink: 'such jemanden nach Namen',
    emptyBookAfter: '(falls schon ein Konto besteht).',
    online: 'online',
    offline: 'offline',
    challenge: 'Herausfordern',
    yourColour: 'Deine Farbe',
    colourRandom: 'Zufall',
    colourWhite: 'Weiß',
    colourBlack: 'Schwarz',
    colourNote: 'Dein Gegner bekommt die andere Farbe. Ist die Partie offen, steht sie fest.',
    guestName: 'Dein Name (freiwillig)',
    guestNameHint: 'Nur damit dein Gegner weiß, gegen wen er spielt.',
    ratedLabel: 'Gewertete Partie',
    ratedHint: 'Beide Wertungen werden angepasst. Beide brauchen ein Konto.',
    noAccountBefore:
      'Du spielst ohne Konto: Die Partie läuft, zählt aber nicht und ist später nicht auffindbar.',
    noAccountLink: 'Anmelden oder Konto erstellen',
    noAccountAfter: '— ein Name, ein Passwort, fertig.',
    categoryNote:
      'Die Kategorie richtet sich danach, wie lange eine Partie mit vierzig Zügen dauern würde: unter drei Minuten Bullet, unter acht Blitz, unter fünfundzwanzig Schnellschach, darüber klassisch. Jede hat ihre eigene Wertung.',
    ready: 'Die Partie ist bereit',
    readyHint: 'Sende diesen Link. Die Partie beginnt, sobald er geöffnet wird.',
    enterGame: 'Zur Partie',
    rated: 'Gewertet',
    casual: 'Freie Partie',
    shareTitle: 'Eine Schachpartie auf Le Coup Parfait',
    shareText: 'Komm, spiel eine Partie!',
    inviteTitle: 'Komm zu mir auf Le Coup Parfait',
    inviteText: 'Spiel eine Partie Schach mit mir.',
    linkCopied: 'Link kopiert',
    linkCopiedHint: 'Sende ihn deinem Gegenüber.',
    inviteCopied: 'Einladungslink kopiert',
    copyFailed: 'Kopieren nicht möglich',
    copyFailedHint: 'Markiere den Link und kopiere ihn von Hand.',
    challengeFailed: 'Herausforderung fehlgeschlagen.',
    challengeSent: 'Herausforderung an {pseudo} gesendet.',
    challengeSentHint: 'Warten auf die Antwort.',
    createFailed: 'Die Partie konnte nicht erstellt werden.',
    started: 'Partie gestartet.',
    startedHint: 'Die Farben wurden ausgelost.',
    serverUnreachable: 'Der Server ist nicht erreichbar.',
  },

  board3d: {
    noWebgl:
      'Dieser Browser bietet keine Grafikbeschleunigung. Die 2D-Ansicht spielt genau dieselbe Partie.',
    switchTo2d: 'Zu 2D wechseln',
    contextLost:
      'Dein Gerät hat den Grafikspeicher zurückgeholt. Die Partie geht weiter, nichts ist verloren.',
    backTo2d: 'Zurück zu 2D',
  },

  vision: {
    mistakes: '{n} Fehler',
    mistakesOne: '{n} Fehler',
    intro:
      'Ein Feld wird genannt, du klickst es an. Dreißig Sekunden. Solange du überlegen musst, wo „f6“ liegt, fehlt dir diese Zeit beim Rechnen.',
    foundAndAccuracy: 'Felder gefunden · {taux} % Genauigkeit',
    over: 'Runde beendet.',
    ready: 'Bereit? Das erste Feld erscheint hier.',
    time: 'Zeit',
    found: 'Gefunden',
    record: 'Rekord',
    fromBlack: 'Aus Sicht von Schwarz',
    fromBlackHint:
      'Eine andere Übung, und die, die am häufigsten fehlt: Die eigene Seite kennst du auswendig, die andere nie.',
    noPenalty:
      'Ein Fehler kostet keine Zeit: Es geht um einen Reflex, nicht um Druck. Ziel sind dreißig Felder in dreißig Sekunden.',
  },

  next: {
    dailyWorth:
      'Dieselbe für alle auf deinem Niveau, und sie bringt {xp} der {total} Tagespunkte. ',
    careerChapter: 'Karriere · Kapitel {n}',
    someoneWaits: 'Jemand wartet auf dich',
    yourTurnAgainst: 'Du bist am Zug gegen {adversaire}',
    opponentOnline: 'Online, am Brett.',
    opponentOffline: 'Verbindung getrennt, aber die Partie läuft weiter.',
    playMyMove: 'Meinen Zug machen',
    gamesWaiting: '{n} Partien warten auf deinen Zug',
    oneGameWaiting: 'Eine Partie wartet auf deinen Zug',
    correspondenceDetail: 'Im Fernschach spielt man, wann man will — aber man spielt.',
    goThere: 'Hingehen',
    gameInProgress: 'Laufende Partie',
    gameContinues: 'Deine Partie gegen {adversaire} geht weiter',
    gameWaitsOpponent: 'Deine Partie wartet auf einen Gegner',
    thinking: 'Dein Gegner denkt nach. Dein Platz bleibt frei.',
    nobodyOpened: 'Noch hat niemand deinen Link geöffnet.',
    backToBoard: 'Zurück zum Brett',
    gameLeftOpen: 'Offene Partie',
    computerLeftOpen: 'Deine Partie gegen den Computer ist noch offen',
    halfMovesPlayed: '{n} Halbzüge gespielt. Sie wartet unverändert auf dich.',
    oneHalfMovePlayed: '{n} Halbzug gespielt. Sie wartet unverändert auf dich.',
    resume: 'Fortsetzen',
    dailyChallenge: 'Die Tagesaufgabe',
    onePositionOnly: 'Eine Stellung, nur eine, bis Mitternacht',
    otherQuestsWait: '{n} weitere Aufträge warten unten.',
    oneOtherQuestWaits: '{n} weiterer Auftrag wartet unten.',
    lastQuest: 'Es ist dein letzter Auftrag für heute.',
    findTheMove: 'Zug finden',
    aDailyQuest: 'Ein Tagesauftrag',
    pointsOfDay: '{xp} / {total} Punkte für heute.',
    questsLeft: ' Noch {n} Aufträge bis Mitternacht.',
    lastQuestBefore: ' Letzter Auftrag vor Mitternacht.',
    careerResumes: 'Dein Weg geht dort weiter, wo du aufgehört hast.',
    nothingUrgent: 'Nichts Dringendes',
    allUpToDate: 'Alles erledigt',
    allUpToDateDetail: 'Die Aufgabe ist gelöst, keine Partie wartet. Bleibt die Freude am Spiel.',
    playAGame: 'Partie spielen',
  },

  local: {
    flipBoard: 'Brett drehen',
    undoLast: 'Letzten Zug zurücknehmen',
    gameOver: 'Partie beendet',
    boardTurning: 'Zug gespielt: Das Brett dreht sich…',
    turnTo: '{couleur} am Zug',
    toMove: 'Am Zug',
    autoFlip: 'Automatisch drehen',
    autoFlipHint:
      'Das Brett dreht sich nach jedem Zug, damit alle es von ihrer Seite sehen. Es wartet eine Sekunde, damit man den Zug noch sieht. Praktisch, wenn das Handy zwischen euch liegt.',
  },

  today: {
    title: 'Heute',
    pointsAria: 'Punkte von heute',
  },

  myGames: {
    yourUsernameOn: 'dein {service}-Name',
    usernameOn: 'Benutzername bei {service}',
    vsComputer: 'Gegen den Computer',
    local: 'Zu zweit an einem Bildschirm',
    vsSomeone: 'Gegen jemanden',
    won: 'Gewonnen',
    lost: 'Verloren',
    title: 'Deine Partien',
    hint: 'Die Partien, die du hier gespielt hast. Ein Klick lädt sie, dann nur noch die Analyse starten.',
    collapse: 'Liste einklappen',
    versus: 'gegen {nom}',
    someOpponent: 'einen Gegner',
    level: '· Stufe {n}',
    showOthers: 'Die {n} weiteren Partien zeigen',
  },

  moveReport: {
    analysingProgress: 'Analyse {n}/{total}',
    centipawnsLost: '{n} Centibauern verloren',
    title: 'Zugqualität',
    acplTitle: 'Durchschnittlicher Verlust pro Zug in Centibauern: Ein Bauer ist hundert wert.',
    hideDetail: 'Details ausblenden',
    showDetail: 'Details Zug für Zug anzeigen',
  },

  guided2: {
    foundIt: 'Gefunden – das war der Zug.',
    startPosition: 'Die Grundstellung. Drück auf „Weiter“, um zu beginnen.',
    otherSide: 'Das Brett von der anderen Seite sehen',
    seeAnswer: 'Antwort ansehen',
    endOfGame: 'Ende der Partie',
    skip: 'Überspringen',
    next: 'Weiter',
  },

  next2: {
    title: 'Und jetzt?',
    andMistakes: ' und {n} schwere Fehler.',
    andOneMistake: ' und {n} schwerer Fehler.',
    noSeriousMistake: ' ohne schweren Fehler, aber auch ohne Genauigkeit.',
    phaseLine: '{phase} – {taux} % Genauigkeit über {coups} Züge,{suite}',
    costliestPhase: 'Diese Phase hat dich am meisten gekostet.',
    whereItRecurs: 'Stellungen, in denen dieses Motiv wiederkehrt',
    whatProgresses: 'Was dich auf deinem Niveau weiterbringt',
  },

  guided: {
    lostGround: 'Hier hast du an Boden verloren. Finde etwas Besseres.',
    tryFirst: 'Spiel den Zug, den du hättest spielen sollen, direkt auf dem Brett.',
    trySecond: 'Der nicht. Schau, was dein Gegenüber droht und was ungedeckt ist.',
    tryMore:
      'Immer noch nicht – {n} Versuche. Die Antwort wartet, wenn du sie lieber sehen willst.',
  },

  career2: {
    pointsSuffix: 'Karrierepunkte',
    pointsAria: 'Karrierepunkte: {n}',
    pointsBefore: '{n} Pkt. bis {rang}',
    rankProgress: 'Fortschritt im Rang',
    lastRank: 'Letzter Rang: Darüber kommt nichts mehr.',
    oldScale:
      'Punkte aus einer früheren Skala, die sich in der Aufstellung oben nicht rekonstruieren lassen.',
    dayPointsNote:
      'Die „Punkte von heute“ auf der Karte Heute sind ein anderer Zähler: Sie zählen deine Tagesaufgaben, von {total}, und springen um Mitternacht auf null.',
    seeCareerMap: 'Karrierekarte ansehen',
    scale:
      'Eine Lektion bringt {lecon}, ein Karriere-Puzzle {puzzle}, ein Sieg im Duell {victoire}. Ein beendetes Kapitel bringt {chapitre}, plus {etoile} pro Stern – und Sterne gibt es für Erfolge {sansAide}.',
    noHelp: 'ohne Hilfe',
    xpLines: {
      lecon: 'Lektionen absolviert',
      leconOne: 'Lektion absolviert',
      puzzle: 'Puzzles gelöst',
      puzzleOne: 'Puzzle gelöst',
      victoire: 'Siege im Duell',
      victoireOne: 'Sieg im Duell',
      chapitre: 'Kapitel beendet',
      chapitreOne: 'Kapitel beendet',
      etoile: 'Sterne gewonnen',
      etoileOne: 'Stern gewonnen',
    },
    steps: {
      lecon: 'Die Lektion',
      leconDetail: 'Zwei bis fünf Minuten, am Brett',
      puzzles: 'Das Training',
      puzzlesDetail: '{n} Puzzles zum Thema',
      puzzlesDetailOne: '{n} Puzzle zum Thema',
      duel: 'Das Duell',
      duelDetail: '{n} Siege nötig',
      duelDetailOne: '{n} Sieg nötig',
      bilan: 'Die Bilanz',
    },
    nextLesson: 'Lektion beginnen',
    nextPuzzles: 'Zu den Puzzles',
    morePuzzles: 'Noch {n} Puzzles',
    morePuzzlesOne: 'Noch {n} Puzzle',
    nextDuel: 'Gegen den Gegner antreten',
    moreDuel: 'Noch ein Sieg',
    pointsTowards: '{acquis} / {requis} Punkte bis {rang}',
    maxRank: 'Höchster Rang erreicht',
    pointsWord: 'Punkte',
    newRank: 'Neuer Rang: {rang}',
    starsOutOf3: '{n}/3 Sterne',
    starsOutOf3One: '{n}/3 Sterne',
  },

  moves: {
    start: 'Anfang',
    previous: 'Vorheriger Zug',
    stopPlayback: 'Wiedergabe anhalten',
    playThrough: 'Partie abspielen',
    playThroughLong: 'Partie Zug für Zug abspielen',
    list: 'Zugliste',
    empty: 'Die gespielten Züge erscheinen hier.',
    reviewGroup: 'Züge ansehen',
    firstMove: 'Erster Zug (Pos1)',
    previousArrow: 'Vorheriger Zug (Pfeil links)',
    nextArrow: 'Nächster Zug (Pfeil rechts)',
    lastMove: 'Letzter Zug (Ende)',
  },

  gate: {
    stillFree:
      'Spielen, Lernen, Puzzles lösen und Partien analysieren bleibt alles frei, ohne dass du etwas anlegst. Das Konto ist kostenlos: ein Name, ein Passwort, die E-Mail-Adresse ist freiwillig.',
    lookAnyway: 'Trotzdem ansehen',
  },

  appli: {
    title: 'Die Android-App',
    intro:
      'Le Coup Parfait auf deinem Handy: ein Symbol auf dem Startbildschirm, Vollbild und kein Browser mehr.',
    download: 'App herunterladen',
    fileLine: 'Version {version} · APK-Datei für Android',
    installTitle: 'Installation',
    step1:
      'Tippe auf deinem Android-Handy auf „App herunterladen“. Warnt der Browser, dass solche Dateien schädlich sein können, bestätige den Download.',
    step2:
      'Öffne die Datei le-coup-parfait.apk über die Download-Mitteilung oder in der Dateien-App unter Downloads.',
    step3:
      'Beim ersten Mal blockiert Android Apps, die nicht aus dem Play Store kommen: Tippe auf „Einstellungen“, erlaube diese Quelle und geh zurück.',
    step4: 'Tippe auf „Installieren“. Der Springer erscheint auf deinem Startbildschirm.',
    fromComputer: 'Am Computer? Öffne diese Seite auf deinem Handy.',
    iphone:
      'Auf iPhone oder iPad gibt es keine Datei: Füge die Seite in Safari über „Teilen“ und „Zum Home-Bildschirm“ hinzu.',
    updatesTitle: 'Updates',
    updatesContent:
      'Die Inhalte aktualisieren sich selbst: Die App zeigt die Website live, jede Neuerung ist sofort da.',
    updatesShell:
      'Die App selbst ändert sich seltener. Kommt eine neue Version, bietet sie sie dir an und installiert sie über die alte: Konto, Partien und Einstellungen bleiben.',
    notificationsTitle: 'Mitteilungen',
    notificationsInApp:
      'Die App meldet sich wie jede andere: Einladung zu einer Partie, Freundschaftsanfrage, Fernschachzug, Tagesaufgabe. Schalte sie in den Einstellungen unter Mitteilungen ein.',
    yourApp: 'Deine App',
    installedVersion: 'Version {version}',
    upToDate: 'Aktuell',
    newVersion: 'Version {version} ist bereit.',
    update: 'Aktualisieren',
    auto: 'Automatische Updates',
    updatesByPlay: 'Updates kommen über den Play Store, wie bei deinen anderen Apps.',
    autoHint:
      'Kommt eine neue Version, lädt die App sie selbst herunter und öffnet die Installation. Android fragt dich immer nach einer Bestätigung.',
    stepAuthorize:
      'Erlaube „Le Coup Parfait“, Apps zu installieren, und komm zurück: Das Update läuft dann von selbst weiter.',
    stepDownload: 'Update wird heruntergeladen…',
    stepDownloadPercent: 'Update wird heruntergeladen… {pourcentage} %',
    stepInstaller: 'Bestätige das Update im Android-Fenster.',
    stepError:
      'Das Update konnte nicht geladen werden. Prüfe deine Verbindung und versuch es noch einmal.',
    signInTitle: 'Mitteilungen auf diesem Handy',
    signInBlurb:
      'Melde dich in der App an: Dann bekommst du Einladungen, Fernschachzüge und die Erinnerung an die Tagesaufgabe.',
    bannerTitle: 'Neue Version der App',
    bannerBlurb: 'Version {version} wird über diese installiert: Konto und Partien bleiben.',
  },

  suppressionCompte: {
    title: 'Dein Konto löschen',
    intro: 'Das ist endgültig: Es gibt kein Zurück.',
    erased:
      'Gelöscht werden: E-Mail-Adresse, Passwort, Fortschritt, Analysen und Studien, Freunde, Herausforderungen, Mitteilungen, deine Wertung und ihr Verlauf.',
    kept: 'Es bleiben: deine Partien unter einem anonymen Namen (joueur-…), weil sie auch deinen Gegnern gehören. Nichts darin verweist noch auf dein Konto.',
    password: 'Dein Passwort',
    confirmName: 'Gib zur Bestätigung deinen Benutzernamen {pseudo} ein',
    button: 'Mein Konto endgültig löschen',
    done: 'Dein Konto ist gelöscht. Mach’s gut!',
    signedOut: 'Melde dich zuerst an: Das Löschen wird mit deinem Passwort bestätigt.',
    admin:
      'Ein Admin-Konto lässt sich hier nicht löschen: Der Name verleiht Rechte, und wer ihn danach nimmt, bekäme sie geschenkt.',
    forgot: 'Passwort vergessen? Stell es zuerst wieder her und komm dann zurück.',
    link: 'Mein Konto löschen',
  },

  confidentialite: {
    title: 'Datenschutzerklärung',
    intro:
      'Was Le Coup Parfait über dich weiß, warum, wie lange und wie du alles löschst. Keine Werbung, keine Reichweitenmessung, kein Weiterverkauf: Nichts davon gibt es hier.',
    updated: 'Aktualisiert: {date}',
    whoTitle: 'Wer verantwortlich ist',
    who: 'Diese Website ist eine Instanz von Le Coup Parfait, einer freien Software. Betrieben wird sie von ihrer Administration, die als Einzige Zugang zum Server und seiner Datenbank hat.',
    contact: 'Bei Fragen zu deinen Daten: {contact}.',
    contactUnknown: 'Bei Fragen zu deinen Daten schreib der Administration dieser Instanz.',
    withoutAccountTitle: 'Ohne Konto',
    withoutAccount:
      'Du kannst ohne Konto spielen, lernen und analysieren. Deine Einstellungen und dein Fortschritt bleiben dann in deinem Browser: Der Server sieht sie nicht. Es wird ein einziges Cookie gesetzt, für deine Sprache, damit Servermeldungen in der richtigen erscheinen (ein Jahr).',
    accountTitle: 'Mit Konto',
    accountPublic:
      'Dein Benutzername, Avatar, deine Wertungen, Statistiken und letzten Partien. Sie sind öffentlich: So funktioniert eine Rangliste.',
    accountPassword: 'Ein Hash deines Passworts, nie das Passwort selbst.',
    accountGoogle:
      'Wenn du dich mit Google anmeldest: die Kennung deines Google-Kontos und, falls bestätigt, deine E-Mail-Adresse. Google erfährt seinerseits, dass du dich bei Le Coup Parfait anmeldest.',
    accountEmail:
      'Deine E-Mail-Adresse, wenn du eine angibst: Sie dient nur zum Zurücksetzen des Passworts.',
    accountProgress:
      'Deine Partien, dein Fortschritt (Lektionen, Puzzles, Karriere, Tagesaufgabe), deine gespeicherten Analysen und Studien, die Konten, denen dein Trainer folgt, deine Freundschaften und Herausforderungen.',
    accountSessions:
      'Deine Sitzungen mit dem Namen des Browsers, damit du deine Geräte erkennst, und das Cookie, das dich angemeldet hält (30 Tage).',
    notificationsTitle: 'Mitteilungen',
    notifications:
      'Wenn du sie einschaltest, wird das Gerät mit deiner Zeitzone registriert, damit die tägliche Erinnerung zur richtigen Zeit kommt. In einem Browser ist der Inhalt nur für ihn verschlüsselt: Google, Mozilla oder Apple leiten ihn weiter, ohne ihn lesen zu können. In der Android-App läuft er über Firebase Cloud Messaging von Google, das Titel und Text lesen kann, zum Beispiel „Jemand lädt dich zum Spielen ein“. „Nicht mehr empfangen“ löscht die Registrierung.',
    outsideTitle: 'Was den Server verlässt',
    outsideTablebase:
      'Endspiele mit höchstens sieben Figuren: Nur die Stellung geht an die Endspieldatenbanken von Lichess.',
    outsideImport:
      'Import deiner Partien: Der eingegebene Benutzername geht an chess.com oder Lichess.',
    outsideLichess:
      'Spielen auf Lichess, wenn du dein Konto verknüpfst: Dein Browser spricht direkt mit Lichess, das deine Partien und deine IP-Adresse sieht. Die Berechtigung bleibt auf deinem Gerät und erreicht diesen Server nie. „Trennen“ widerruft sie.',
    outsideCoach:
      'Dein Trainer, wenn er einem Konto folgen darf: Dein Benutzername bei Chess.com oder Lichess wird hier gespeichert, und unser Server liest deine Partien dort regelmäßig, bis du es beendest.',
    outsideAi:
      'Der KI-Assistent, wenn du ihn einrichtest: Stellung oder Züge, die Analyse und deine Frage gehen an den gewählten Anbieter (OpenAI, Anthropic, Google, Mistral, OVHcloud…), ohne die Namen der Spieler. Dein Schlüssel, falls nötig, läuft über diesen Server, der ihn weder speichert noch protokolliert. Ein lokales Modell wie Ollama wird direkt aus deinem Browser aufgerufen.',
    outsideEmail: 'E-Mails zum Zurücksetzen des Passworts, an deine Adresse.',
    outsideVoice:
      'Die Sprachausgabe deines Browsers kann je nach System einen Onlinedienst nutzen. Die eigene Stimme des Servers bleibt auf dem Server.',
    outsideNothingElse:
      'Sonst nichts: Keine Schrift, kein Skript und kein Bild wird von einer anderen Website geladen.',
    chatTitle: 'Der Chat in Partien',
    chat: 'Nachrichten einer Live-Partie werden nur während der Partie aufbewahrt. Meldest du eine, wird sie mit dem Benutzernamen des Absenders gespeichert, damit die Administration sie lesen kann, und nach höchstens 90 Tagen gelöscht. Blockierte Spieler bleiben in deinem Browser gespeichert.',
    retentionTitle: 'Wie lange',
    retention:
      'Deine Daten bleiben, solange dein Konto besteht. Sitzungen laufen nach 30 Tagen ab. Die Datenbank wird täglich gesichert, jede Sicherung wird 14 Tage aufbewahrt: Gelöschte Daten sind also nach zwei Wochen vollständig weg.',
    deleteTitle: 'Dein Konto löschen',
    delete:
      'Du kannst dein Konto jederzeit löschen, im Profil oder auf der eigenen Seite, in der App wie im Browser. Alles, was nur dir gehört, wird gelöscht. Deine Partien, die auch deinen Gegnern gehören, bleiben unter einem anonymen Namen, ohne jeden Hinweis auf dich.',
    rightsTitle: 'Deine Rechte',
    rights:
      'Du kannst eine Kopie deiner Daten, ihre Berichtigung oder Löschung verlangen: Schreib an den oben genannten Kontakt. Bist du nicht einverstanden, kannst du dich auch an deine Datenschutzbehörde wenden.',
  },

  horsLigne: {
    title: 'Keine Verbindung',
    pageNeedsNetwork: 'Diese Seite braucht eine. Solange kannst du nutzen:',
    stillWorks: 'Was offline funktioniert',
    retry: 'Noch einmal versuchen',
    ratedNeedsNetwork: 'Gewertete Partien brauchen eine Verbindung.',
    engineTakesOver: 'Keine Verbindung: Der Computer spielt mit der Engine deines Geräts weiter.',
    settingTitle: 'Offline',
    settingBlurb: 'Lektionen, deine Eröffnungen und Partien gegen den Computer, sogar im Zug.',
    ready: 'Bereit',
    downloading: 'Wird geladen… {n} %',
    failed: 'Der Download wurde unterbrochen. Versuch es noch einmal.',
    download: 'Herunterladen',
    downloadSize: 'Herunterladen ({mo} MB)',
  },

  installDesktop: {
    title: 'Auf deinem Computer',
    intro:
      'Ein Symbol auf dem Desktop und ein eigenes Fenster, ohne Tabs und Adressleiste. Nichts herunterzuladen: Es ist dieselbe Seite.',
    button: 'Auf diesem Computer installieren',
    done: 'Installiert: Le Coup Parfait wartet auf deinem Desktop.',
    chrome: 'Chrome oder Edge: Klicke auf das Installationssymbol rechts in der Adressleiste.',
    safari: 'Safari auf dem Mac: Menü „Ablage“, dann „Zum Dock hinzufügen“.',
    firefox: 'Firefox kann keine Seite installieren: Öffne sie in Chrome oder Edge.',
  },

  install: {
    alreadyDone: 'Schon erledigt: Du liest das gerade in der installierten App.',
    ios: 'Auf iPhone und iPad: „Teilen“ antippen, dann „Zum Home-Bildschirm“. Das schaltet auch Mitteilungen frei.',
    blurb:
      'Ein Symbol auf dem Startbildschirm, Vollbild, keine Adressleiste – und nichts aus einem Store zu laden: Es ist dieselbe Website.',
    manual: 'Suche im Browsermenü nach „Installieren“ oder „Zum Startbildschirm“.',
  },

  leaderboard: {
    unavailable: 'Rangliste nicht verfügbar',
    unavailableHint: 'Gleich wieder da. Der Rest der Seite funktioniert.',
    empty: 'Noch niemand in der Rangliste',
    intro:
      'Glicko-2-Wertung wie auf den großen Plattformen. Du brauchst mindestens {n} Partien, um hier zu stehen.',
    gamesAndWinRate: '{n} Partien · {taux} % Siege',
    emptyHint:
      'Spiel {n} gewertete Partien mit dieser Bedenkzeit, um hier zu stehen. Beide Spieler brauchen ein Konto.',
    conservativeBefore: 'Sortiert wird nach einer',
    conservativeStrong: 'vorsichtigen Wertung',
    conservativeAfter:
      ' — zwei Standardabweichungen werden abgezogen. Wer gerade drei Partien gewonnen hat, ist noch schwer einzuschätzen und landet nicht gleich auf Platz eins. Regelmäßiges Spielen senkt die Unsicherheit und bringt dich nach oben.',
    provisionalNote:
      'Das Fragezeichen heißt: vorläufige Wertung, sie schwankt noch stark. Etwa zehn Partien machen sie genauer, mehr bei Gegnern weit weg von deinem Niveau.',
  },

  verify: {
    alreadyDoneText: 'Die Adresse von {pseudo} war schon bestätigt. Mehr ist nicht zu tun.',
    thanksText:
      'Danke, {pseudo}. Mit deiner Adresse kannst du ein verlorenes Passwort zurücksetzen, und sonst wird sie für nichts genutzt.',
    incompleteLink: 'Dieser Link ist unvollständig.',
    serverUnreachable: 'Der Server ist nicht erreichbar.',
    alreadyDone: 'Das war schon erledigt',
    confirmed: 'Adresse bestätigt',
    accountWorks: 'Dein Konto funktioniert: Nur die Adresse ist noch zu bestätigen.',
  },

  stakesList: {
    pageIntro:
      '{n} Eröffnungen, erklärt durch ihr Ziel statt durch Varianten: die Idee, die Bauernstruktur, der Plan jeder Seite und die Falle in den ersten zehn Zügen.',
    afterE4: 'Nach 1.e4',
    afterE4Sub: 'Das Zentrum sofort besetzt, und sechs Arten zu antworten.',
    afterD4: 'Nach 1.d4',
    afterD4Sub: 'Langsamer, geschlossener, mit Plänen über dreißig Züge.',
    noCentrePawn: 'Kein Bauer im Zentrum',
    noCentrePawnSub: 'Englisch und Réti: Das Zentrum wird aus der Ferne mit Figuren kontrolliert.',
    title: 'Worum es in den Eröffnungen geht',
    intro:
      'Keine Variante zum Auswendiglernen. Zehn Züge Theorie nützen nichts, wenn du im elften nicht weißt, was du willst, und der Gegner verlässt das Buch fast immer im vierten. Was bleibt, ist der Plan: Er passt in drei Sätze je Eröffnung und gilt für die ganze Partie.',
    searchPlaceholder: 'Eröffnung, ECO-Code oder Falle suchen…',
    searchAria: 'In den Eröffnungsblättern suchen',
    noMatch:
      'Kein Blatt passt zu „{recherche}“. Der Explorer kennt alle 3810 benannten Eröffnungen.',
    explorerNote:
      'Deine Eröffnung fehlt? Der Explorer kennt 3810, erkennt sie auch durch Zugumstellung und zeigt Statistiken nach Spielstärke.',
  },

  game: {
    timeLeftOf: 'Restzeit von {nom}',
    writesToYou: '{nom} schreibt dir',
    unreadMessages: '{n} ungelesene Nachrichten',
    unreadMessagesOne: '{n} ungelesene Nachricht',
    yourTurn: 'Du bist am Zug',
    opponentTurn: 'Der Gegner denkt nach…',
    thinking: 'Denkt nach…',
    check: 'Schach!',
    checkmate: 'Schachmatt',
    stalemate: 'Patt — remis',
    draw: 'Remis',
    resign: 'Aufgeben',
    offerDraw: 'Remis anbieten',
    drawOffered: 'Remis angeboten',
    acceptDraw: 'Remis annehmen',
    declineDraw: 'Ablehnen',
    takeback: 'Zug zurücknehmen',
    takebackRequested: 'Rücknahme angefragt',
    rematch: 'Revanche',
    newGame: 'Neue Partie',
    flipBoard: 'Brett drehen',
    analyse: 'Partie analysieren',
    moves: 'Züge',
    captured: 'Geschlagene Figuren',
    hint: 'Tipp',
    showThreats: 'Drohungen anzeigen',
    youWon: 'Du hast gewonnen!',
    youLost: 'Du hast verloren',
    itsADraw: 'Remis',
    byCheckmate: 'durch Schachmatt',
    byResignation: 'durch Aufgabe',
    byTimeout: 'auf Zeit',
    byStalemate: 'durch Patt',
    byRepetition: 'durch Stellungswiederholung',
    byFiftyMoves: 'durch die Fünfzig-Züge-Regel',
    byInsufficientMaterial: 'ungenügendes Material',
    ratingChange: 'Wertung',
    over: {
      whiteWins: 'Weiß gewinnt',
      blackWins: 'Schwarz gewinnt',
      win: 'Gewonnen!',
      loss: 'Niederlage',
      draw: 'Remis',
      close: 'Schließen',
      against: 'gegen {adversaire}',
      moveCount: '{n} Züge',
      moveCountOne: '{n} Zug',
      share: 'Teilen',
      shareWin: 'Ich habe {adversaire} im Schach geschlagen ({coups}). Du bist dran!',
      shareLoss: '{adversaire} hat mich im Schach geschlagen ({coups}). Kannst du es besser?',
      shareDraw: 'Remis gegen {adversaire} ({coups}). Kannst du es besser?',
      shareLocal: 'Eine Schachpartie ist zu Ende ({coups}). Spielen wir eine?',
      shareCopied: 'Ergebnis kopiert',
      shareCopiedHint: 'Füge es ein, wo du willst.',
      shareFailed: 'Kopieren nicht möglich',
      notRated: 'Ungewertete Partie:',
      timeoutNoMate: 'die Zeit ist abgelaufen, aber der Gegner konnte nicht mehr mattsetzen',
      continueUntimed: 'Ohne Uhr weiterspielen',
      continueUntimedHint:
        'Das Ergebnis nach Zeit bleibt; der Rest zählt nicht in deiner Statistik.',
      continuedUntimed:
        'Partie nach dem Ende fortgesetzt: Dieser Ausgang zählt nicht in deiner Statistik.',
      rewindMate: 'Zurück vor das Matt',
      rewindMateHint:
        'Die Niederlage zählt weiter. Spiel das Ende anders, um zu sehen, was möglich war. „Zurücknehmen“ geht weiter zurück.',
      pgnEvent: 'Partie auf Le Coup Parfait',
      seanceTheme: 'Thema der Sitzung',
      seanceNever:
        'Das Thema kam in dieser Partie nicht vor. Das passiert: Versuch dieselbe Sitzung in einer anderen.',
      seanceFor: 'für dich',
      seanceAgainst: 'gegen dich',
      seanceMovesBefore: 'Aufgetaucht bei deinen Zügen',
      seanceMovesAfter: '— du findest sie in der Zugliste oder in der Analyse.',
      questTitle: 'Tagesauftrag',
      questDone: '— erledigt',
      questAllDone: 'Alle Tagesaufträge sind erledigt.',
      questRemaining: 'Heute bleibt dir noch {n} Auftrag.',
      questRemainingPlural: 'Heute bleiben dir noch {n} Aufträge.',
      questTodo: 'Noch nicht: Es braucht einen Sieg. Noch eine Partie, und es ist geschafft.',
      backToQuests: 'Zurück zu den Tagesaufträgen',
      playAgain: 'Noch eine Partie',
      backToMenu: 'Zurück zum Menü',
    },
    reasons: {
      checkmate: 'durch Schachmatt',
      stalemate: 'durch Patt — der König steht nicht im Schach, aber kein Zug ist möglich',
      resign: 'durch Aufgabe',
      timeout: 'auf Zeit',
      draw: 'durch Vereinbarung',
      insufficientMaterial: 'zu wenig Material zum Mattsetzen',
      threefold: 'durch dreifache Stellungswiederholung',
      fiftyMoves: 'nach der Fünfzig-Züge-Regel',
      aborted: 'Partie abgebrochen',
      abandoned: 'Partie verlassen',
    },
    view2D: '2D-Ansicht',
    view3D: '3D-Ansicht',
    switchView: 'Ansicht wechseln',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\noder ein ganzes PGN oder eine FEN-Stellung.',
    doneServer: 'Analyse fertig (Engine auf dem Server).',
    doneBrowser: 'Analyse fertig (Engine im Browser).',
    engineServer: 'Stockfish auf dem Server',
    engineBrowser: 'Stockfish im Browser',
    hideWhy: 'Ausblenden',
    why: 'Warum?',
    winLossPoints: '−{n} Pkt.',
    title: 'Analyse',
    pageTitle: 'Die Analyse, erklärt',
    tagShort: 'Zug für Zug: was die Partie gewendet hat und was besser war.',
    moveLine: 'Zug {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} Gewinnpunkte',
    tagLong:
      'Füge eine Partie ein und sieh Zug für Zug, was sie gedreht hat: der beste Zug auf dem Brett, der Grund ausgeschrieben.',
    noMove: 'Kein Zug erkannt.',
    noMoveHint: 'Füge ein PGN, eine FEN oder eine Zugliste ein.',
    failed: 'Die Analyse ist fehlgeschlagen.',
    tryAgainSoon: 'Versuch es gleich noch einmal.',
    notFound: 'Analyse nicht gefunden.',
    notFoundHint: 'Vielleicht wurde sie gelöscht.',
    reopenFailed: 'Diese Analyse ließ sich nicht öffnen.',
    handedOverEmpty: 'Die übergebene Partie enthielt keine Züge.',
    handedOverEmptyHint: 'Füge das PGN von Hand ein oder spiel noch eine Partie.',
    clipboardUnavailable: 'Die Zwischenablage ist nicht verfügbar.',
    clipboardUnavailableHint: 'Füge den Text von Hand ein.',
    onlineGames: 'Deine Online-Partien',
    onlineGamesHint:
      'Chess.com oder Lichess, nur mit dem Benutzernamen. Hier ist kein Konto nötig, und nichts wird gespeichert.',
    gameToAnalyse: 'Zu analysierende Partie',
    halfMoves: '{n} Halbzüge',
    pastePlaceholder: 'PGN, Zugliste oder FEN einfügen',
    whichSide: 'Welche Seite bist du?',
    neitherSide: 'Keine',
    sideHint: 'Die Erklärungen richten sich an diesen Spieler, auch bei den Zügen des Gegners.',
    depthLabel: 'Analysetiefe',
    depthHint:
      'Tiefer = zuverlässiger, aber langsamer. 18 reicht für alle Fehler eines Vereinsspielers; 24, um zwei gute Züge zu trennen.',
    handedOverReady:
      'Deine Partie ist bereit, deine Farbe ist eingestellt. Passe bei Bedarf die Tiefe an und starte die Analyse.',
    sharedServer:
      'Die Engine prüft jede Stellung auf einem gemeinsamen Server: etwa dreißig Sekunden pro Partie. Kostenlos und ohne Limit, aber es ist nur eine Maschine.',
    phasePositionsServer: 'Stellungen werden bewertet (Server-Engine)',
    phasePositionsBrowser: 'Stellungen werden bewertet (Browser-Engine)',
    phaseWriting: 'Erklärungen werden geschrieben',
    abort: 'Analyse abbrechen',
    engineNote:
      'Die Analyse läuft zuerst mit Stockfish auf dem Server. Ist er nicht verfügbar, geht es in deinem Browser weiter, etwas weniger tief.',
    pgnEvent: 'Analyse von Le Coup Parfait',
    pgnCopied: 'PGN kopiert',
    pgnCopiedHint: 'Füge es ein, wo du willst: Die Anmerkungen sind dabei.',
    copyRefused: 'Der Browser hat das Kopieren verweigert',
    copyRefusedHint: 'Nimm „PGN“ für die Datei.',
    imageFailed: 'Bild nicht möglich',
    imageFailedHint: 'Der Browser wollte die Stellung nicht zeichnen.',
    imageSaved: 'Bild gespeichert',
    imageSavedHint: 'Die Stellung mit markiertem letztem Zug.',
    gameResult: 'Ergebnis der Partie',
    backToDashboard: 'Zurück zur Übersicht: Kurve, Alternativen, Schlüsselmomente',
    stepByStepTitle: 'Schritt für Schritt: ein Brett, ein Satz, ein Knopf',
    stepByStep: 'Schritt für Schritt',
    voiceOn: 'Stimme an',
    voiceOff: 'Stimme aus',
    copyPgnTitle: 'Kommentiertes PGN kopieren, um es anderswo zu analysieren',
    downloadPgnTitle: 'Kommentierte Partie als PGN herunterladen',
    saveImageTitle: 'Angezeigte Stellung als PNG-Bild speichern',
    analyseAGame: 'Eine Partie analysieren',
    otherGame: 'Andere Partie',
    recommendedLine: 'Empfohlene Variante',
    notReplayable:
      'Dieser Zug lässt sich in dieser Stellung nicht nachspielen: Eine Erklärung wäre erfunden.',
    whatYouCouldPlay: 'Was du hättest spielen können',
    rankTitle: 'Zug auf Rang {rang} von {total} laut Engine',
    moveNotationTitle: 'Der Zug in Schachnotation',
    scoreTitle: 'Bewertung nach diesem Zug, in Bauern. Positiv: Weiß steht besser.',
    engineLineTitle: 'Von der Engine erwartete Variante: {coups}',
    playedTitle: 'Der Zug, den du in der Partie gespielt hast',
    played: 'gespielt',
    bestTitle: 'Die erste Wahl der Engine in dieser Stellung: der richtige Zug',
    best: 'bester',
    summary: 'Partiebilanz',
    accuracy: 'Genauigkeit',
    noTurningPoint:
      'Kein Zug hat die Partie gedreht: Der Vorteil wechselte nie plötzlich die Seite.',
    keyMoments: 'Schlüsselmomente',
    winner: 'Sieger der Partie',
    averageLossOf: 'durchschnittlicher Verlust: {acpl} Centibauern ·',
    performanceOf: 'Leistung in dieser Partie ≈ {elo} Elo',
    performanceTitle:
      'Was die Züge dieser Partie wert sind, nicht deine Wertung. Ein einziger grober Fehler verliert eine gute Partie, und ein schwacher Gegner schönt den Wert.',
    import: 'Partie importieren',
    importPlaceholder: 'Füge hier ein PGN, ein FEN oder eine Zugliste ein…',
    analyse: 'Analyse starten',
    analysing: 'Analysiere…',
    depth: 'Tiefe',
    bestMove: 'Bester Zug',
    yourMove: 'Dein Zug',
    evaluation: 'Bewertung',
    evalBar: 'Bewertungsbalken',
    whyBetter: 'Warum das besser ist',
    engineLines: 'Engine-Varianten',
    openingPlayed: 'Gespielte Eröffnung',
    estimatedLevel: 'Geschätzte Stärke',
    averageLoss: 'Durchschnittlicher Verlust',
    exportPgn: 'Als PGN exportieren',
    speak: 'Vorlesen',
    stopSpeaking: 'Vorlesen beenden',
  },

  ia: {
    title: 'KI-Assistent',
    optional: 'Freiwillig. Alles andere in der App funktioniert auch ohne ihn.',
    blurbBefore:
      'Die Erklärung jedes Zuges schreibt die App selbst, offline und ohne Schlüssel. Mit deinem eigenen Konto kommt etwas dazu:',
    blurbStrong: 'eine ganze Partie durchgehen lassen und eigene Fragen stellen',
    blurbAfter: ': „Und wenn ich etwas anderes gespielt hätte?“, „Warum ist dieses Feld schwach?“.',
    enable: 'Assistenten einschalten',
    enableHint: 'Mit deinem eigenen Konto oder einem kostenlosen Dienst, der keines braucht.',
    provider: 'Anbieter',
    onYourMachine: 'auf deinem Gerät',
    keyRequired: 'Schlüssel nötig',
    keyOptional: 'Schlüssel optional',
    apiKey: 'API-Schlüssel',
    pasteKey: 'Schlüssel hier einfügen',
    keyOptionalPlaceholder: 'Leer lassen, wenn der Dienst keinen verlangt',
    keyStorage:
      'Nur in diesem Browser gespeichert, nie auf unseren Servern und nie mit deinem Konto verknüpft.',
    model: 'Modell',
    refreshList: 'Liste aktualisieren',
    pickModel: '— Modell wählen —',
    savedModel: '{modele} (gespeichert)',
    noModelLocal:
      'Kein Modell gefunden. Starte den Dienst, lade ein Modell herunter und aktualisiere dann.',
    noModelRemote:
      'Gib deinen Schlüssel ein, um die Liste zu sehen, oder tippe die Modellkennung deines Anbieters.',
    retiredModel:
      'Dieses Modell gehört zu einer abgeschalteten Generation. Es scheitert beim ersten Aufruf: Wähle ein neueres.',
    seeModels: 'Modelle von {fournisseur} ansehen ↗',
    answerLength: 'Länge der Antworten',
    lengthShort: 'sehr kurz',
    lengthMedium: 'ausgewogen',
    lengthLong: 'ausführlich',
    testConnection: 'Verbindung testen',
    testOk: 'antwortet',
    testKo: 'fehlgeschlagen',
    answers: 'Der Assistent antwortet.',
    noAnswer: 'Der Assistent antwortet nicht.',
    remoteKeyBefore: 'Dein Schlüssel ist in diesem Browser gespeichert und wird nur gesendet an',
    remoteKeyMiddle: '. Da Browser den direkten Aufruf dieser Dienste verbieten, läuft die Anfrage',
    remoteKeyStrong: 'über diesen Server',
    remoteKeyAfter:
      ', der sie weiterreicht, ohne etwas zu behalten. Bei einer Instanz, die du nicht selbst betreibst, musst du dafür dem Betreiber vertrauen; ein lokaler Dienst hat diesen Nachteil nicht.',
    localKeyBefore:
      'Dieser Dienst läuft auf deinem Gerät: Dein Browser spricht direkt mit ihm, und',
    localKeyStrong: 'nichts läuft über unsere Server',
    localKeyAfter:
      '. Scheitert der Aufruf, muss man ihm meist erlauben, Webseiten zu antworten (Variable',
    localKeyEnd: 'für Ollama).',
    keysCleared: 'Schlüssel aus diesem Browser gelöscht.',
    clearKeys: 'Alle meine Schlüssel aus diesem Browser löschen',
    otherService: 'Anderer Dienst',
    removeProvider: '{nom} entfernen',
    customName: 'Name',
    customUrl: 'API-Adresse',
    customUrlHint: 'Die OpenAI-kompatible Basisadresse, ohne „/chat/completions“.',
    customAdd: 'Hinzufügen',
    addOpenAiService: 'OpenAI-kompatiblen Dienst hinzufügen',
    badAddress: 'Ungültige Adresse.',
    badAddressHint: 'Zum Beispiel: https://api.groq.com/openai/v1',
    defaultCustomName: 'OpenAI-kompatibler Dienst',
    groupFree: 'Kostenlos',
    groupAccount: 'Mit deinem Konto',
    noKeyNeeded: 'ohne Schlüssel',
    freeKey: 'kostenloser Schlüssel',
    someModelsFree: 'teils kostenlos',
    getKey: 'Schlüssel bei {fournisseur} erstellen ↗',
    mayLog: 'Dieser Anbieter kann kostenlose Anfragen speichern.',
    nonCommercial: 'Kostenloses Angebot nur für nicht kommerzielle Nutzung.',
    keyIsBilled: 'Ohne Schlüssel kostenlos. Gibst du einen ein, wird die Nutzung berechnet.',
    emptyAnswer:
      'Das Modell hat nichts geantwortet. Versuch es noch einmal oder wähle in den Einstellungen des Assistenten ein anderes.',
    freeLimit:
      'Das kostenlose Limit dieses Dienstes ist erreicht. Wähle einen anderen kostenlosen Anbieter oder versuch es später.',
    cutShort: 'Die Antwort brach vor dem Ende ab.',
    gameTitle: 'Partierückblick durch eine KI',
    gameInvite:
      'Eine KI geht deine Partie anhand der Engine-Analyse durch: was sie entschieden hat und woran du arbeiten kannst.',
    gameConnect: 'KI verbinden',
    gameStart: 'Partie besprechen lassen',
    gameWarning: 'Von einer KI geschrieben: Sie kann sich irren. Es gelten die Zahlen der Engine.',
    gameSettings: 'Einstellungen des KI-Assistenten',
    askHabit: 'Welcher Fehler kommt am häufigsten vor?',
    askTraining: 'Woran sollte ich diese Woche arbeiten?',
  },

  commentary: {
    winChancesLost: ' · −{n} Pkt. Gewinnchance',
    best: 'bester',
    listenWhy: 'Anhören, warum {coup}',
    listenExplanationOf: 'Erklärung zu {coup} anhören',
    playInstead: '{coup} – spiel lieber das',
    notReplayable: 'Dieser Zug lässt sich in dieser Stellung nicht wiederholen.',
    notReplayableHint: 'Eine Erklärung wäre nur geraten.',
    placeholder:
      'Der Kommentarmodus ist an. Nach jedem Zug siehst du, was möglich war: die drei besten Optionen und den Grund dafür.',
    staleBefore: 'Zu deinem Zug',
    staleAfter: '– die Stellung hat sich seitdem geändert.',
    check: 'Schach',
    mate: 'Matt',
    review: 'Noch einmal ansehen',
    analysing: 'Zug wird analysiert…',
    muteVoice: 'Stimme stummschalten',
    unmuteVoice: 'Stimme einschalten',
    replayFull: 'Vollständige Erklärung noch einmal hören',
    replay: 'Erklärung noch einmal hören',
    hideBestMove: 'Vorgeschlagenen Zug auf dem Brett ausblenden',
    showBestMove: 'Vorgeschlagenen Zug auf dem Brett zeigen',
    bestMoveAria: 'Vorgeschlagenen Zug zeigen',
    resume: 'Partie fortsetzen',
    pauseToRead: 'Zum Lesen anhalten',
    resumeShort: 'Fortsetzen',
    pauseShort: 'Pause',
    whatYouCouldPlay: 'Was du hättest spielen können',
    played: 'gespielt',
    yourMoveBest: 'Dein Zug – der beste',
    nothingBetter: 'Die Engine hatte nichts Besseres.',
    disable: 'Kommentarmodus ausschalten',
    toggleTitle: 'Jeden Zug live kommentieren',
    mode: 'Kommentarmodus',
  },

  quality: {
    brilliant: 'Brillant',
    great: 'Einziger Zug',
    best: 'Bester Zug',
    excellent: 'Ausgezeichnet',
    good: 'Guter Zug',
    book: 'Theorie',
    forced: 'Erzwungener Zug',
    inaccuracy: 'Ungenauigkeit',
    mistake: 'Fehler',
    blunder: 'Grober Fehler',
    miss: 'Verpasste Gelegenheit',
  },

  legend: {
    aria: 'Was die Pfeile bedeuten',
    safeWins: 'Du gewinnst Material',
    safeWinsTitle: 'Dieser Zug gewinnt mehr, als er riskiert.',
    safeSquare: 'Sicheres Feld',
    safeSquareTitle: 'Dort ist die Figur nicht angegriffen oder sie ist gedeckt.',
    evenTrade: 'Gleicher Abtausch',
    evenTradeTitle: 'Du verlierst so viel, wie du schlägst.',
    losesPiece: 'Du verlierst die Figur',
    losesPieceTitle: 'Die Figur würde dort ohne genügend Ausgleich geschlagen.',
    played: 'Dein Zug',
    playedTitle: 'Der Zug, den du gerade gespielt hast.',
    playedBad: 'Dein Zug (Fehler)',
    playedBadTitle: 'Der gespielte Zug: Die Engine hält ihn für klar schlechter.',
    best: 'Spiel lieber das',
    bestTitle: 'Was in der vorigen Stellung besser gewesen wäre als dein Zug.',
    hint: 'Tipp',
    hintTitle: 'Der Zug, den der Tipp vorschlägt.',
    look: 'Sieh hier hin',
    lookTitle: 'Was dir der Coach zeigt.',
    danger: 'Drohung',
    dangerTitle: 'Ein gegnerischer Zug, auf den du achten solltest.',
    solution: 'Die Lösung',
    solutionTitle: 'Der erwartete Zug.',
    yourMoveNamed: '{coup} – dein Zug',
    insteadNamed: '{coup} – statt deines Zuges',
    playedNamed: '{coup} – der gespielte Zug',
    mistakeNamed: '{coup} – Fehler',
  },

  learn: {
    title: 'Lernen',
    subtitle: 'Geführte Lektionen, in deinem Tempo, mit Brett und Stimme.',
    pageTitle: 'Schach lernen',
    intro:
      '{lecons} geführte Lektionen, {etapes} Schritte und eine Stimme, die jeden Zug erklärt. Du kannst ohne Vorkenntnisse anfangen: Die erste Lektion beginnt mit einem leeren Brett.',
    yourProgress: 'Dein Fortschritt',
    lessonsOf: '{faites} / {total} Lektionen',
    resumeWhere: 'Mach weiter, wo du aufgehört hast',
    whereToStart: 'Womit anfangen',
    chapterN: 'Kapitel {n}',
    stepOf: 'Schritt {n} / {total}',
    stepsCount: '{n} Schritte',
    chaptersCount: 'Kapitel: {n}',
    expandAll: 'Alles ausklappen',
    collapseAll: 'Alles einklappen',
    chapterHeading: 'Kapitel {n}',
    doneOf: '{faites} / {total} erledigt',
    resumable: 'kann fortgesetzt werden',
    totalHours:
      'Insgesamt etwa {n} Stunden Inhalt. Keine Lektion ist gesperrt: Geh, wohin du willst, in jeder Reihenfolge.',
    palierTitle: 'Deine Stufe',
    palierBlurb:
      'Der Lehrgang, geordnet nach dem, was auf deinem Niveau die meisten Punkte kostet, und die Motive, die dir wirklich entgehen.',
    palierDetail: 'Nach deiner Wertung oder einem Test mit zwölf Stellungen',
    principesTitle: 'Grundsätze und Checkliste',
    principesBlurb:
      'Vier Fragen vor jedem Zug und die Grundsätze der drei Phasen, jeder mit seiner Ausnahme.',
    principesDetail: 'Die Checkliste erscheint auch während deiner Partien',
    ecouteTitle: 'Lehrgang anhören',
    ecouteBlurb:
      'Die Lektionen, laut vorgelesen, ohne dass du etwas tun musst. Zum Wiederholen nebenbei.',
    ecouteDetail: '{etapes} Schritte, einer nach dem anderen',
    seanceTitle: 'Trainingspartie',
    seanceShort: 'eine Partie rund um ein Thema',
    seanceBlurb:
      'Eine Partie mit einem vorher angekündigten Thema und einer Nachbesprechung, die zeigt, wo es aufgetaucht ist.',
    seanceDetail: 'Gegner passend zu deiner Stufe',
    chapters: 'Kapitel',
    lessons: 'Lektionen',
    minutes: 'Min.',
    start: 'Beginnen',
    resume: 'Fortsetzen',
    completed: 'Abgeschlossen',
    locked: 'Noch gesperrt',
    nextLesson: 'Nächste Lektion',
    previousLesson: 'Vorige Lektion',
    yourTurnToPlay: 'Du bist dran: spiele den angezeigten Zug.',
    correct: 'Genau!',
    tryAgain: 'Nicht ganz — versuch es noch einmal.',
    showMe: 'Zeig es mir',
    replay: 'Noch einmal ansehen',
    progress: 'Fortschritt',
    levels: {
      beginner: 'Anfänger',
      intermediate: 'Fortgeschritten',
      advanced: 'Erfahren',
    },
  },

  train: {
    title: 'Trainieren',
    intro:
      'Dieselben Stellungen, vier Arten, sie zu nutzen: den richtigen Zug suchen, ihn schnell erkennen, täglich eine lösen – oder dein Niveau messen.',
    puzzles: 'Taktikaufgaben',
    puzzlesBlurb:
      'Eine Stellung, ein Zug zu finden. Die Schwierigkeit folgt deiner Stärke, und ein Fehler beendet die Aufgabe nicht.',
    puzzlesDetail: '6 Millionen Stellungen · 12 Themen · eigene Wertung',
    rush: 'Puzzle Rush',
    rushBlurb:
      'So viele Stellungen wie möglich, bevor die Zeit abläuft. Hier wird nicht mehr gerechnet, sondern erkannt.',
    rushDetail: '3 Minuten, 5 Minuten oder Überleben · nach drei Fehlern ist die Runde vorbei',
    daily: 'Tagesaufgabe',
    dailyBlurb:
      'Eine einzige Stellung, dieselbe für alle auf deinem Niveau. Die nächste kommt um Mitternacht.',
    dailyDetail: 'Zählt für die Serie und die Tagesaufgaben',
    dailyDone: 'erledigt',
    levelTest: 'Einstufungstest',
    levelTestBlurb:
      'Zwölf Stellungen, je nach Antwort schwerer oder leichter. Am Ende ein geschätztes Niveau und das, woran du arbeiten solltest.',
    levelTestDetail: 'Sechs Minuten · ändert weder deine Elo noch deine Puzzle-Wertung',
  },

  progress: {
    title: 'Besser werden',
    intro:
      'Lektionen und Karriere zum Lernen, Stellungen zum Üben, Nachschlagewerke griffbereit. Deine Stufe sagt dir, wo du anfängst.',
    metaDesc:
      'Deine Stufe, der Einstufungstest, geführte Lektionen, Karriere und Puzzles an einem Ort.',
    palier: 'Deine Stufe',
    palierBlurb: 'Was auf deinem Niveau am meisten Punkte kostet und welche Motive du übersiehst.',
    palierDetail: 'Nach deiner Wertung oder dem Einstufungstest',
    levelTest: 'Einstufungstest',
    levelTestBlurb:
      'Stellungen, die sich deinen Antworten anpassen. Am Ende eine Stufe und was zu üben ist.',
    levelTestDetail: 'Ändert weder deine Elo noch deine Puzzle-Wertung',
    lessons: 'Geführte Lektionen',
    lessonsBlurb: 'Ein Brett, eine Stimme, die jeden Zug erklärt, und nichts ist gesperrt.',
    lessonsDetail: '{n} Lektionen, von den Regeln bis zum Eröffnungsrepertoire',
    career: 'Karriere',
    careerBlurb: 'Kapitel zum Durchspielen, jedes mit Lektion, Aufgaben und einem Duell.',
    careerDetail: 'Braucht ein Konto, damit dein Fortschritt erhalten bleibt',
    puzzles: 'Taktikaufgaben',
    puzzlesBlurb: 'Eine Stellung, ein Zug zu finden. Die Schwierigkeit folgt dir.',
    puzzlesDetail: 'Ein Fehler beendet die Aufgabe nicht',
    daily: 'Tagesaufgabe',
    dailyBlurb: 'Dieselbe Stellung für alle auf deinem Niveau. Die nächste kommt um Mitternacht.',
    dailyDetail: 'Zählt für deine Serie',
    dailyDone: 'erledigt',
  },

  level: {
    title: 'Einstufungstest',
    intro:
      'Zwölf Stellungen, je nach Antwort schwerer oder leichter. Am Ende stehen ein geschätztes Niveau und das, was dich weiterbringt.',
    howItWorks: 'So funktioniert es',
    how1: 'Eine Stellung, ein Zug, dann die nächste. Gefunden: Die nächste ist schwerer, sonst leichter. Keine Tipps, kein zweiter Versuch.',
    how2: 'Die Stellungen stammen aus dem Lichess-Katalog, ihre Schwierigkeit wurde an Millionen Versuchen gemessen. Keine Meinung, eine Messung.',
    how3: 'Dieser Test ändert weder deine Puzzle-Wertung noch deine Elo. Plane sechs Minuten ein.',
    lastTest: 'Letzter Test: {elo} am {date}. Ein neuer Test ersetzt dieses Ergebnis.',
    start: 'Test starten',
    seeMyTier: 'Meine Stufe ansehen',
    loadFailed: 'Die Stellung konnte nicht geladen werden.',
    serviceDown: 'Der Puzzle-Dienst ist nicht erreichbar.',
    needsCatalogue: 'Der Test ist bald zurück. Inzwischen kannst du eine Partie spielen.',
    levelSetFailed:
      'Dein Niveau ist gemessen, aber der Startgegner konnte nicht eingestellt werden.',
    positionOf: 'Stellung {n} von {total}',
    positionRating: 'Wertung {cote}',
    whiteToPlay: 'Weiß am Zug: Finde den besten Zug.',
    blackToPlay: 'Schwarz am Zug: Finde den besten Zug.',
    found: 'Gefunden',
    missed: 'Verfehlt',
    theMoveWas: 'Der Zug war',
    nothingToFix:
      'Jetzt nichts zu verbessern: Der Test misst, er lehrt nicht. Du findest dieses Motiv am Ende in der Liste wieder.',
    nextPosition: 'Nächste Stellung',
    seeMyLevel: 'Mein Niveau ansehen',
    whereWeAre: 'Stand der Messung',
    nextAround: 'Nächste Stellung bei etwa',
    narrowing: 'Mit jeder Antwort wird die Schätzung genauer.',
    yourLevel: 'Dein geschätztes Niveau',
    foundOf: '{reussies} / {total} gefunden',
    inGame: 'in Partien, ungefähr: die Skala der App-Wertung',
    range: 'zwischen {bas} und {haut}',
    pickedUp: 'Dein Einstufungstest wurde übernommen',
    pickedUpHint:
      'Deine Startwertung ist {elo}, statt bei null zu beginnen. Deine ersten Partien passen sie an.',
    unknownPosition: 'Eine Stellung aus dem Test wurde nicht gefunden.',
    incoherentRun: 'Dieser Verlauf sieht nicht nach einem vollständig gespielten Test aus.',
    onPuzzleScale: 'auf der Puzzle-Skala',
    twoNumbers:
      'Die beiden Zahlen unterscheiden sich, und das ist normal: Ein Puzzle verrät, dass es etwas zu finden gibt, eine Partie nie. Nimm die erste für Gegner, die zweite für Übungen.',
    yourTier: 'Deine Stufe',
    firstOpponentBefore: 'Erster Vorschlag gegen den Computer:',
    firstOpponentAfter:
      'Alle {paliers} Stufen bleiben über den Regler erreichbar, in beide Richtungen, und deine Wertung ändert sich nur durchs Spielen.',
    whatProgresses: 'Was mich jetzt weiterbringt',
    playAtThisLevel: 'Auf diesem Niveau spielen',
    retake: 'Test wiederholen',
  },

  tier: {
    sources: {
      partie: 'nach deiner Partiewertung',
      puzzle: 'geschätzt nach deiner Aufgabenwertung',
      test: 'nach deinem Einstufungstest',
      declare: 'nach deiner Angabe bei der Anmeldung',
    },
    title: 'Deine Stufe',
    intro:
      'Der Lehrplan, geordnet nicht nach Kapiteln, sondern danach, was dich auf deinem Niveau am meisten Punkte kostet. Hier gibt es nichts Neues zu lernen, nur die Reihenfolge.',
    yourLevel: 'Dein Niveau',
    nextTierFrom: 'Nächste Stufe ab {min}: {nom}.',
    takeTest: 'Einstufungstest machen',
    retake: 'Test wiederholen',
    fromDeclaration:
      'Diese Zahl stammt aus deiner Antwort bei der Anmeldung, nicht aus einer Messung. Zwölf Stellungen genügen zur Prüfung.',
    stale:
      'Deine Messung ist {jours} Tage alt. Hast du seitdem trainiert, passt dieses Programm nicht mehr zu dir.',
    testNeutral:
      'Zwölf Stellungen, sechs Minuten. Der Test ändert weder deine Wertung noch deine Puzzle-Wertung.',
    unknown:
      'Wir kennen dein Niveau noch nicht: keine gewertete Partie, kein Puzzle. Zwölf Stellungen genügen, und keine Wertung ändert sich.',
    showAnyway: 'Ich fange gerade an, trotzdem zeigen',
    weaknesses: 'Was du wirklich übersiehst',
    weaknessesCount: '{n} Motive gemessen',
    weaknessesHint:
      'Berechnet aus deinen Puzzles, Motiv für Motiv. Weniger als fünfmal gesehene zählen nicht: Zwei Fehler aus zwei besagen nichts.',
    weaknessFound: '{n} von {total} gefunden',
    bestReturn: 'Was sich jetzt am meisten lohnt',
    tierNamed: 'Stufe',
    eloAndAbove: 'ab {min} Elo',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} Hebel, nach Ertrag geordnet',
    practise: 'In die Praxis umsetzen',
    practiseHint:
      'Eine Trainingspartie auf deiner Stufe: passender Gegner, vorab angesagtes Thema, Kommentarmodus und eine Auswertung, wo das Thema auftauchte.',
    session: 'Trainingspartie',
    sixTiers: 'Die sechs Stufen',
    backToMine: 'Zurück zu meiner Stufe',
    alreadySeen: 'schon gesehen',
    lessonNamed: 'Lektion · {titre}',
    guidedLesson: 'Geführte Lektion',
    puzzlesOnTheme: 'Puzzles zu diesem Thema',
    inGameSpeed: '({cadence}, Partien: {parties})',
    inGameSpeedOne: '({cadence}, Partien: {parties})',
    provisionalLeft: '— noch vorläufig: mindestens {n} Partien bis zur festen Zahl',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Grundsätze und Checkliste',
    intro:
      'Vier Fragen vor jedem Zug und {n} Leitsätze – jeder mit dem Fall, in dem er nicht gilt.',
    theMemo: 'die Checkliste',
    beforeEveryMove: 'Vor jedem Zug.',
    memoHint:
      'Zehn Sekunden, in dieser Reihenfolge. Die erste Frage ist die wichtigste und die am häufigsten vergessene: Auf niedrigem Niveau ist der häufigste Fehler, den eigenen Plan zu verfolgen, ohne den Zug gegenüber angesehen zu haben.',
    showInGame: 'Checkliste während meiner Partien anzeigen',
    showInGameHint:
      'Eine einklappbare Leiste unter dem Brett, gegen den Computer. Schalte sie aus, sobald es zur Gewohnheit geworden ist – darum geht es bei jeder Hilfe.',
    listTitle: 'Die Grundsätze und ihre Ausnahmen',
    shownCount: '{n} angezeigt',
    opening: 'Eröffnung',
    endgame: 'Endspiel',
    positional: 'Positionsspiel',
    phase: 'Partiephase',
    allPhases: 'Alle',
    middlegameShort: 'Mittelspiel',
    spokenPrinciple: '{regle} {pourquoi} Ausnahme: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'In die Praxis umsetzen',
    practiseHint:
      'Ein gelesener Grundsatz ändert nichts; einer, den man zwanzigmal hintereinander anwenden musste, ändert alles. Genau dafür kündigen die Lehrpartien vorher ein Thema an.',
    readAloud: 'Jeder Grundsatz lässt sich vorlesen – über den Lautsprecher rechts.',
  },

  elo: {
    title: 'Elo-Rechner',
    intro:
      'Deine Elo-Zahl, dein K-Faktor, deine Partien: was dir das Turnier bringt oder kostet, Partie für Partie, dazu deine Leistung. Gerechnet wird wie bei der FIDE.',
    yourRating: 'Deine Elo-Zahl',
    ratingRange: 'Zwischen 1000 und 3500.',
    coefficient: 'K-Faktor',
    k40: 'weniger als 30 gewertete Partien, oder unter 18 Jahren und unter 2300',
    k20: 'der Normalfall, unter 2400',
    k10: 'sobald 2400 erreicht wurde, auch nach einem Rückgang',
    win: 'Sieg',
    drawResult: 'Remis',
    loss: 'Niederlage',
    gamesHint: 'Elo des Gegners, dann das Ergebnis',
    yourGames: 'Deine Partien',
    opponentRating: 'Elo von Gegner {n}',
    gameResult: 'Ergebnis von Partie {n}',
    removeGame: 'Partie {n} entfernen',
    addGame: 'Partie hinzufügen',
    summary: 'Bilanz',
    change: 'Änderung',
    newRating: 'neue Elo-Zahl',
    score: 'Punkte',
    expected: 'erwartet',
    performance: 'Leistung',
    opponentsAt: 'Gegner mit',
    onAverage: 'im Schnitt',
    formulaNote:
      'Erwartete Punkte nach der logistischen Formel, Abstand wie bei der FIDE auf 400 Punkte begrenzt; Leistung aus ihrer Umrechnungstabelle, begrenzt auf ±800. Der französische Verband rechnet für seine nationale Wertung genauso.',
  },

  listen: {
    stepHeader: 'Schritt {n} / {total}',
    playing: 'läuft',
    paused: 'pausiert',
    stepOf: 'Schritt {n} / {total}',
    title: 'Lehrgang anhören',
    intro:
      'Der Lehrgang, laut vorgelesen, ohne dass du etwas tun musst: Der Coach spricht, das Brett folgt, der nächste Schritt kommt, wenn der Satz zu Ende ist. Zum Wiederholen nebenbei.',
    revisionBefore:
      'Schritte, bei denen du sonst selbst ziehen müsstest, werden für dich gespielt: Du hörst die Lösung, statt sie zu suchen. Es ist also eine',
    revisionStrong: 'Wiederholung',
    revisionMiddle: ' und kein Lernen. Nimm',
    revisionLink: 'die geführten Lektionen',
    revisionAfter: 'für das erste Mal und hör sie dir danach an.',
    wholeCurriculum: 'Der ganze Lehrgang',
    wouldAskYou:
      'In der Lektion würdest du hier gefragt: {consigne}. Der Zug wird für dich gespielt.',
    previousStep: 'Voriger Schritt',
    nextStep: 'Nächster Schritt',
    pause: 'Pause',
    listen: 'Anhören',
    previousLesson: 'Vorige Lektion',
    nextLesson: 'Nächste Lektion',
    doItForReal:
      'Interessiert dich diese Lektion? Mach sie richtig: {lecon}. Hängen bleibt, was man gespielt hat, nicht, was man gehört hat.',
  },

  puzzles: {
    solutionSpoken: 'Die Lösung ist {coup}',
    title: 'Taktikaufgaben',
    streakChip: 'Serie von {n}',
    subtitle: 'Sechs Millionen taktische Stellungen, nach Thema und Stärke sortiert.',
    yourRating: 'Deine Taktikwertung',
    findTheMove: 'Finde den besten Zug',
    whiteToPlay: 'Weiß am Zug',
    blackToPlay: 'Schwarz am Zug',
    correct: 'Gut gesehen!',
    incorrect: 'Das ist es nicht.',
    solved: 'Gelöst',
    next: 'Nächste Aufgabe',
    retry: 'Noch einmal',
    showSolution: 'Lösung zeigen',
    themes: 'Themen',
    allThemes: 'Alle Themen',
    streak: 'Serie',
    loadFailed: 'Aufgabe konnte nicht geladen werden.',
    unusable: 'Dieses Puzzle ist unbrauchbar',
    unusableHint: 'Die Stellung dieses Puzzles passt nicht zur Lösung. Das nächste wird stimmen.',
    noneAvailable: 'Keine Aufgabe verfügbar',
    emptyBase: 'Die Puzzles sind bald zurück. Versuch es gleich noch einmal.',
    serviceDown: 'Der Puzzle-Dienst ist nicht erreichbar.',
    spokenWhite: 'Weiß am Zug. Finde den besten Zug.',
    spokenBlack: 'Schwarz am Zug. Finde den besten Zug.',
    onlyOne: 'Finde den besten Zug. Es gibt nur einen.',
    findBest: '— finde den besten Zug',
    notIt: 'Das ist er nicht. Noch ein Versuch.',
    solutionIs: 'Lösung:',
    dailyDone: 'Tagesaufgabe geschafft!',
    dailyAlreadyDone: 'heute schon erledigt',
    dailyOnlyOne: 'eine einzige Stellung',
    timedRun: 'Lauf auf Zeit',
    solvedTitle: 'Gelöst!',
    solvedDaily:
      'Das war die Stellung des Tages, dieselbe für alle auf deinem Niveau. Die nächste kommt um Mitternacht.',
    solvedFirstTry: 'Auf Anhieb gefunden. Genau das gab es zu sehen.',
    solvedAfterTries: 'Gut gespielt. Löse noch eins zum selben Thema, um das Motiv zu festigen.',
    failedTitle: 'Verfehlt',
    shouldHavePlayed: 'Der Zug war',
    replayRevealed:
      'Spiel die Stellung noch einmal: Wer den Zug selbst ausführt, erkennt das Motiv irgendwann auf einen Blick.',
    replayOrReveal:
      'Spiel die Stellung noch einmal oder lass dir die Lösung zeigen: Wer den Zug selbst ausführt, erkennt das Motiv irgendwann auf einen Blick.',
    whatToSee: 'Was es zu sehen gab',
    puzzleRating: 'Aufgabenwertung: {cote}',
    skip: 'Überspringen',
    restart: 'Von vorn',
    myQuests: 'Meine Aufträge',
    leaveDaily: 'Andere Aufgaben',
    seeCategory: 'Kategorie anzeigen',
    accountHint:
      'Erstelle ein Konto, um deine Puzzle-Wertung zu verfolgen und Stellungen nicht doppelt zu sehen.',
    themeNames: {
      all: 'Alle',
      fork: 'Gabel',
      pin: 'Fesselung',
      skewer: 'Spieß',
      discoveredAttack: 'Abzugsangriff',
      hangingPiece: 'Hängende Figur',
      mateIn1: 'Matt in 1',
      mateIn2: 'Matt in 2',
      backRankMate: 'Grundreihenmatt',
      sacrifice: 'Opfer',
      promotion: 'Umwandlung',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Gefangene Figur',
      quietMove: 'Stiller Zug',
    },
    dailyPuzzle: 'Aufgabe des Tages',
  },

  session: {
    badge: 'Training',
    opponentLevel: '{elo} Elo · Stufe {niveau}',
    atThisTier: 'auf dieser Stufe: {n}',
    title: 'Trainingspartie',
    countOne: 'Trainings: {n}',
    countMany: 'Trainings: {n}',
    intro:
      'Eine Partie gegen den Computer mit passendem Gegner, einem vorher genannten Thema und einer Nachbesprechung, die zeigt, wo das Thema vorkam.',
    whichLevel: 'Auf welcher Stufe',
    opponentBefore: 'Dein Gegner:',
    opponentAfter:
      ', rund {elo} Elo, also etwa dein Niveau. Ein Training ist keine Kraftprobe: Ist der Gegner zu stark, kommt das Thema nie vor.',
    whichTheme: 'Zu welchem Thema',
    pickForMe: 'Such mir eins aus',
    beforeStarting: 'Bevor du anfängst',
    commentEachMove: 'Jeden Zug kommentieren',
    commentEachMoveHint:
      'Nach jedem deiner Züge die drei besten Möglichkeiten mit Begründung und der Vorschlag als Pfeil. Es geht auch gut ohne.',
    whatYouWatch: 'Worauf du achtest',
    atTheEnd: 'Am Ende',
    debriefPromise:
      'Die Nachbesprechung zählt die Stellungen, in denen „{theme}“ vorkam, für dich und gegen dich, und nennt die Züge.',
    start: 'Training starten',
    pickTheme: 'Thema wählen',
  },

  coach: {
    nav: 'Mein Coach',
    navHint: 'Verfolgt deine Partien auf Chess.com und Lichess',
    metaTitle: 'Mein Coach',
    metaDesc:
      'Der Coach liest deine Partien von Chess.com und Lichess, analysiert sie und sagt dir, woran du arbeiten solltest.',
    title: 'Mein Coach',
    intro: 'Er analysiert deine Partien von Chess.com und Lichess, auch wenn du nicht da bist.',
    gateTitle: 'Der Coach braucht ein Konto',
    gateWhy: 'Er legt deine Partien und Fehler unter deinem Namen ab.',
    gain1: 'Deine Partien von Chess.com und Lichess, automatisch analysiert',
    gain2: 'Deine Fehler, bereit zum Wiederholen',
    gain3: 'Woran du zuerst arbeiten solltest',
    loadFailed: 'Dein Coach ist nicht erreichbar.',
    saveFailed: 'Das lässt sich gerade nicht ändern.',
    toWorkOn: 'Zu üben',
    opening: 'Eröffnung',
    middlegame: 'Mittelspiel',
    endgame: 'Endspiel',
    adviceOpening: 'Am Anfang der Partie verlierst du am meisten.',
    adviceMiddlegame: 'In der Mitte der Partie verlierst du am meisten.',
    adviceEndgame: 'Am Ende der Partie verlierst du am meisten.',
    trainOpening: 'Meine Eröffnungen üben',
    trainMiddlegame: 'Puzzles lösen',
    trainEndgame: 'Endspiele spielen',
    yourMistakes: 'Deine Fehler',
    nothingStandsOut: 'Nichts Auffälliges',
    keepPlaying: 'Spiel weiter: Mit mehr Partien kann dein Coach mehr sagen.',
    review: 'Meine {n} Fehler ansehen',
    reviewOne: 'Meinen Fehler ansehen',
    won: 'Gewonnen',
    drawn: 'Remis',
    lost: 'Verloren',
    accuracy: 'Genauigkeit',
    percent: '{n} %',
    lastGames: 'Letzte Partien',
    noMistake: 'keine Fehler',
    mistakes: '{n} Fehler',
    mistakesOne: '1 Fehler',
    accounts: 'Verfolgte Konten',
    follow: 'Folgen',
    stop: 'Beenden',
    stopAria: '{service} nicht mehr folgen',
    homeLink: 'Mein Coach · {n} Fehler zu wiederholen',
    homeLinkOne: 'Mein Coach · 1 Fehler zu wiederholen',
    followThis: 'Meine Partien vom Coach verfolgen lassen',
    unknownPlayer: 'Name nicht gefunden.',
    stateWaiting: 'Der Coach sucht deine Partien…',
    stateAnalysing: '{n} Partien werden analysiert…',
    stateAnalysingOne: '1 Partie wird analysiert…',
    stateUpToDate: 'Auf dem neuesten Stand',
    stateTrouble: 'Keine Antwort, neuer Versuch folgt.',
  },

  revoir: {
    nav: 'Meine Fehler zum Wiederholen',
    navHint: 'Deine eigenen Fehler, im richtigen Moment wieder vorgelegt',
    metaTitle: 'Meine Fehler zum Wiederholen',
    metaDesc:
      'Die Fehler aus deinen Analysen kommen in wachsenden Abständen wieder, bis du sie richtig spielst.',
    title: 'Meine Fehler zum Wiederholen',
    intro:
      'Die Fehler aus deinen Analysen kommen hierher. Findest du den Zug, kommt die Stellung später wieder; sonst morgen.',
    dueToday: 'Heute zu wiederholen: {n}',
    box: 'Fach {n} von {max}',
    findBetter: 'Finde etwas Besseres als {coup}',
    findBetterHint: 'Das hast du in dieser Stellung gespielt. Es gab etwas Besseres.',
    dontKnow: 'Ich sehe es nicht',
    notThis: 'Der ist es nicht.',
    foundTitle: 'Gefunden',
    foundHint: 'Kommt wieder: {date}.',
    missedTitle: 'Diesmal nicht',
    missedHint: 'Kommt morgen wieder.',
    bestWas: 'Bester Zug:',
    youPlayed: 'In deiner Partie:',
    why: 'Warum',
    next: 'Nächste Stellung',
    finish: 'Fertig',
    doneTitle: 'Wiederholung beendet',
    doneScore: 'Heute gefunden: {ok} von {n}.',
    doneHint: 'Verfehlte kommen morgen wieder, die anderen später.',
    backToProgress: 'Zurück zu „Besser werden“',
    nothingDue: 'Heute nichts zu wiederholen',
    nothingDueHint: 'Nächste Wiederholung: {date}.',
    noAnalysis: 'Noch keine Analyse',
    noAnalysisHint:
      'Analysiere angemeldet eine deiner Partien: Ihre Fehler kommen hierher, bis du sie richtig spielst.',
    analyse: 'Eine Partie analysieren',
    noMistake: 'Kein Fehler gefunden',
    noMistakeHint:
      'Deine gespeicherten Analysen enthalten keinen Fehler von dir, oder deine Farbe war nicht bekannt.',
    catchingUp: 'Fehler in deinen Analysen werden gesucht…',
    loadFailed: 'Deine Fehler konnten nicht geladen werden.',
    needsAccount: 'Fehler zu wiederholen braucht ein Konto',
    needsAccountHint:
      'Deine Fehler stammen aus deinen gespeicherten Analysen, und die Wiederholung muss dich am nächsten Tag wiederfinden.',
    gateTitle: 'Fehler zu wiederholen braucht ein Konto',
    gateWhy:
      'Die Stellungen stammen aus deinen gespeicherten Analysen, und der Zeitplan muss sich an dich erinnern.',
    gain1: 'Deine Fehler aus jeder Partie, die du analysierst',
    gain2: 'Wieder nach 1, 2, 4, 8, dann 16 Tagen, solange du sie findest',
    gain3: 'Die Erklärung zu jedem Fehler, sobald du die Stellung gespielt hast',
  },

  mesOuvertures: {
    nav: 'Meine Eröffnungen',
    navHint: 'Wähle sie und spiel sie, bis sie sitzen',
    metaTitle: 'Meine Eröffnungen',
    metaDesc:
      'Wähle deine Eröffnungen und spiel sie Zug für Zug in wachsenden Abständen nach, bis sie sitzen.',
    title: 'Meine Eröffnungen',
    intro: 'Wähle deine Eröffnungen und spiel sie, bis sie sitzen.',
    asWhite: 'Mit Weiß',
    asBlack: 'Mit Schwarz',
    pickOne: 'Wähle unten eine erste Eröffnung.',
    upToDate: 'Alles erledigt. Nächste Einheit am {date}.',
    today: '{n} Varianten zu spielen',
    todayOne: '1 Variante zu spielen',
    start: "Los geht's",
    progressOf: 'Fortschritt: {nom}',
    replay: 'Nachspielen: {nom}',
    quit: 'Verlassen',
    doneTitle: 'Einheit beendet',
    doneHint: 'Deine Varianten kommen zur richtigen Zeit wieder.',
    backToList: 'Meine Eröffnungen',
    yourMove: 'Was ist dein Zug?',
    playThis: 'Spiel {coup}',
    alsoPlayed: 'Das wird auch gespielt. Such den anderen Zug.',
    showMe: 'Zeig ihn mir',
    seen: 'Jetzt du, ohne Hilfe',
    clean: 'Fehlerfrei',
    again: 'Kommt am Ende der Einheit noch einmal',
    fromMemory: 'Aus dem Gedächtnis spielen',
    next: 'Weiter',
    train: 'Üben',
  },

  rush: {
    errorsOf: '{n} von {max} Fehlern',
    errorsOfOne: '{n} von {max} Fehlern',
    title: 'Lauf auf Zeit',
    whiteToPlay: 'Weiß am Zug: finde den Zug, schnell.',
    blackToPlay: 'Schwarz am Zug: finde den Zug, schnell.',
    hint: 'Eine Aufgabe nach der anderen, immer schwerer. Nach drei Fehlern ist Schluss.',
    threeMinutes: '3 Minuten',
    threeMinutesHint: 'Am intensivsten. Du rechnest nicht mehr, du erkennst.',
    fiveMinutes: '5 Minuten',
    fiveMinutesHint: 'Genug, um in den Rhythmus zu kommen.',
    survival: 'Überleben',
    survivalHint: 'Keine Uhr. Drei Fehler, und es ist vorbei.',
    preparing: 'Wird vorbereitet…',
    start: 'Beginnen',
    footer:
      'Puzzles lehren finden, dieser Lauf lehrt erkennen. Genau das fehlt in schnellen Partien am meisten.',
    backToPuzzles: 'Zurück zu den Aufgaben',
    solvedCount: 'gelöste Puzzles',
    solvedOne: 'Puzzle gelöst',
    recordIs: 'Dein Rekord:',
    puzzlesWord: 'Puzzles.',
    solvedWord: 'gelöst',
    newRecord: 'Neuer Rekord',
    recordStays: 'Dein Rekord bleibt bei {n}.',
    playAgain: 'Noch einmal spielen',
    changeMode: 'Modus wechseln',
    stopRun: 'Lauf beenden',
  },

  duel: {
    title: 'Aufgabenduell',
    hint: 'Dieselben Aufgaben, drei Minuten, höchstens drei Fehler. Wer mehr löst, gewinnt.',
    challenge: 'Herausfordern',
    challengeFriend: 'Freund herausfordern',
    noFriends: 'Noch niemand zum Herausfordern',
    noFriendsHint: 'Füge einen Freund hinzu und komm dann zurück.',
    addFriend: 'Freund hinzufügen',
    needsAccount: 'Ein Duell braucht ein Konto',
    from: '{pseudo} fordert dich zum Aufgabenduell',
    detail: '{n} Min. · dieselben Aufgaben',
    waitingAnswer: 'Warten auf die Antwort von {pseudo}…',
    waitingPlayer: 'Warten auf {pseudo}…',
    waitingHint: 'Das Duell beginnt, sobald ihr beide da seid.',
    declined: '{pseudo} hat abgelehnt.',
    gone: 'Dieses Duell gibt es nicht mehr',
    allDuels: 'Freund wählen',
    getReady: 'Bereit?',
    seriesOver: 'Du bist fertig!',
    waitingEnd: '{pseudo} spielt noch.',
    won: 'Du hast gewonnen!',
    lost: 'Du hast verloren',
    draw: 'Unentschieden',
    fewerErrors: 'Die Fehler haben entschieden.',
    rematch: 'Revanche',
    stop: 'Beenden',
    offline: 'Verbindung verloren. Neuer Versuch…',
  },

  correspondence: {
    daysLeft: 'noch {n} Tage',
    dayLeftOne: 'noch {n} Tag',
    title: 'Fernschach',
    hint: 'Ein Zug, wann du kannst. Niemand wartet vor dem Bildschirm.',
    needsAccount: 'Fernschach erfordert ein Konto',
    needsAccountHint: 'Eine Partie über Wochen muss dich von Sitzung zu Sitzung wiederfinden.',
    moveRefused: 'Zug abgelehnt.',
    noGame: 'Keine Partie. Starte eine mit jemandem aus deinem Adressbuch.',
    newGame: 'Neue Partie',
    newGameHint: 'Du startest sie im Spielbildschirm mit einer Bedenkzeit in Tagen.',
    playSomeone: 'Gegen jemanden spielen',
    yourTurnIn: 'Du bist am Zug: {temps}',
    waiting: 'Wartet',
    finished: 'beendet · {resultat}',
    yourTurnShort: 'du bist dran · {temps}',
    waitingShort: 'wartet',
    overdue: 'Frist abgelaufen',
    hoursLeft: 'noch {n} Std.',
    resignConfirm: 'Diese Partie aufgeben?',
    pickAGame: 'Wähle links eine Partie oder beginne eine mit jemandem aus deiner Liste.',
    versus: 'gegen {nom}',
    youPlayDay: '· du spielst {couleur} · Tage pro Zug: {n}',
    youPlayDays: '· du spielst {couleur} · Tage pro Zug: {n}',
    gameOver: 'Partie beendet: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Elementare Matts',
        texte:
          'Einen einzelnen König mattsetzen: mit Dame, mit Turm, mit zwei Türmen, mit zwei Läufern und schließlich mit Läufer und Springer, dem einzigen Matt, das eine echte Methode verlangt. Ohne diese Techniken nützt Materialgewinn nichts.',
      },
      pawn: {
        nom: 'Bauernendspiele',
        texte:
          'Nur Könige und Bauern. Scheinbar die einfachsten und zugleich die gnadenlosesten: Ein einziger ungenauer Zug macht aus einem Gewinn ein Remis. Hier lernt man die Opposition und die Quadratregel.',
      },
      bishop: {
        nom: 'Läuferendspiele',
        texte:
          'Der Läufer ist stark in offenen Stellungen, beherrscht aber nur die Hälfte der Felder. Daher die Falle des falschfarbigen Läufers, die Endspiele mit einem Mehrbauern remis macht.',
      },
      knight: {
        nom: 'Springerendspiele',
        texte:
          'Der Springer ist langsam: Er braucht mehrere Züge, um das Brett zu überqueren. In diesen Endspielen zählt die Stellung des Königs weit mehr als die des Springers.',
      },
      'knight-bishop': {
        nom: 'Läufer gegen Springer',
        texte:
          'Das klassische Duell. Offene Stellung und Bauern auf beiden Flügeln: Der Läufer dominiert. Geschlossene Stellung und blockierte Bauern: Der Springer ist im Vorteil.',
      },
      'rook-pawn': {
        nom: 'Turmendspiele mit Bauern',
        texte:
          'Mit Abstand die häufigsten in der Praxis. Lucena, Philidor, der Turm hinter dem Freibauern: Wenige Schlüsselstellungen genügen, um Hunderte Partien zu retten oder zu gewinnen.',
      },
      'rook-pieces': {
        nom: 'Turm gegen Figuren',
        texte:
          'Turm gegen Läufer, gegen Springer, gegen zwei Leichtfiguren. Ungleiche Kräfte, bei denen das Zählen der Punkte fast nichts aussagt.',
      },
      queen: {
        nom: 'Damenendspiele',
        texte:
          'Die Dame gibt ein Schach nach dem anderen: Diese Endspiele stehen auf Messers Schneide, zwischen erzwungenem Gewinn und Dauerschach.',
      },
    },
    configurations: '{n} Konstellationen',
    solvedOf: '{n} / {total} gelöst',
    drawHeld: 'Remis gehalten!',
    missingBase: 'Endspiele nicht verfügbar',
    source: 'Stellungen aus {depot}, unter der Lizenz GPL-3.0.',
    missingBaseHint: 'Die Endspiele sind bald wieder da. Versuch es gleich noch einmal.',
    title: 'Endspieltraining',
    intro:
      '{n} geordnete Stellungen. Du bekommst ein Ziel – gewinnen oder Remis halten – und der Computer verteidigt sich, so gut er kann. Du musst es ausspielen: Es gibt keine Lösung zum Aufsagen.',
    yourObjective: 'Dein Ziel',
    piecesCount: '{n} Figuren',
    solved: 'gelöstes Endspiel',
    difficultyOf: 'Schwierigkeit {n}/5',
    spokenDraw: 'Du spielst {couleur}. Halte das Remis.',
    spokenMate: ' Das Matt dauert bestenfalls {n} Züge.',
    playAndWin: 'Du spielst {couleur}. Gewinne diese Stellung.{mat}',
    allFamilies: 'Alle Gruppen',
    win: 'Gewinnen',
    holdDraw: 'Remis halten',
    mateIn: ' · Matt in {n}',
    winWithMate: 'Gewinnen – Matt in bestenfalls {n} Zügen',
    wonMessage: 'Gewonnen. Die Technik sitzt.',
    drawnMessage: 'Remis gehalten. Genau das war gefragt.',
    thisExercise: 'diese Übung',
    listenInstruction: 'Aufgabe anhören',
    youPlay:
      'Du spielst {couleur}. Der Computer verteidigt sich nach besten Kräften – er schenkt dir nichts.',
    won: 'Gewonnen!',
    missed: 'Ziel verfehlt',
    lost: 'Stellung verloren',
    retryWin:
      'Die Stellung war gewonnen. Versuch es noch einmal: Im Endspiel reicht eine Ungenauigkeit, um alles zu verderben.',
    retryDraw:
      'Du musstest halten. Versuch es noch einmal und such genau das richtige Feld für deinen König.',
    acquired: 'Technik gemeistert. Weiter zur nächsten Stellung, eine Stufe schwerer.',
    fiftyMoves:
      'Es gilt die Fünfzig-Züge-Regel: Machst du keinen Fortschritt, wird die Partie remis – und das ist ein Misserfolg, wenn das Ziel der Sieg ist.',
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Kein Zug aufgezeichnet.',
    noMoveHint: 'Verbinde ein elektronisches Brett, dann schreibt sich die Partie von selbst mit.',
    intro:
      'Leg das Gerät zwischen euch. Nach dem Zug tippt jeder auf seine Seite, wie bei einer mechanischen Uhr. Mit einem elektronischen Brett musst du nichts berühren: Es sieht den Zug, stellt die Uhr um und schreibt die Partie mit.',
    start: 'Start: Weiß am Zug',
    startHint: 'Das erste Tippen startet die Uhr von Weiß, ohne Zeit abzuziehen.',
    analyse: 'Partie analysieren',
    asSeenByBoard: 'Die Partie, wie das Brett sie sah',
  },

  savedAnalyses: {
    sourceLocal: 'Hier gespielte Partie',
    sourceChesscom: 'Importiert von Chess.com',
    sourceLichess: 'Importiert von Lichess',
    sourcePgn: 'Eingefügtes PGN',
    depth: 'Tiefe {n}',
    accuracy: 'Genauigkeit: {n} %',
    unshareAria: 'Analyse {blancs} – {noirs} nicht mehr teilen',
    shareAria: 'Analyse {blancs} – {noirs} teilen',
    title: 'Deine Analysen',
    unshare: 'Nicht mehr teilen: Der Link funktioniert dann nicht mehr',
    share: 'Per Link teilen, ohne Konto',
    forget: 'Diese Analyse löschen',
    forgetNamed: 'Analyse {blancs} – {noirs} löschen',
    removeFailed: 'Konnte nicht zurückgezogen werden.',
    linkRemoved: 'Link zurückgezogen',
    linkRemovedHint: 'Die Analyse ist über diesen Link nicht mehr erreichbar.',
    shareFailed: 'Konnte nicht geteilt werden.',
    linkCopied: 'Link kopiert',
    shareLink: 'Link zum Teilen',
    deleteFailed: 'Konnte nicht gelöscht werden.',
    hint: 'Schon berechnet: Sie öffnen sich sofort, die Engine rechnet nicht noch einmal.',
  },

  streak: {
    days: '{n} Tage',
    dayOne: '{n} Tag',
    daysShort: '{n} T.',
    record: 'Rekord: {n}',
    inARow: '{n} Tage in Folge',
    inARowOne: '{n} Tag in Folge',
    goToDaily: 'Tage in Folge – zur Tagesaufgabe',
    seeStreak: 'Tage in Folge – deine Serie ansehen',
    streakOf: 'Serie: {n}',
    lastSevenDays: 'die letzten sieben Tage · heute rechts',
    resetsToZero: 'Ein Tag ohne alles, und die Flamme beginnt wieder bei null.',
    todayBefore: 'Heute:',
    questsOf: 'Aufträge von {total}.',
    questOf: 'Auftrag von {total}.',
    atStake: ' Deine Serie steht auf dem Spiel.',
    dailyAlreadyDone: 'Tagesaufgabe schon erledigt',
    takeDaily: 'Zur Tagesaufgabe',
    ofOneDay: '{n} Tag Serie',
    ofDays: '{n} Tage Serie',
    dayCounts:
      'Ein Tag zählt, sobald einer der {n} Aufträge erledigt ist, und die Tagesaufgabe gehört dazu.',
    otherQuests: 'Die {n} anderen Aufträge ansehen',
  },

  stakes: {
    listenStakes: 'Anhören, worum es geht: {nom}',
    spoken:
      '{nom}. {idee} Die Struktur: {structure} Der Plan von Weiß: {planBlancs} Der Plan von Schwarz: {planNoirs} Die Falle: {piege}',
    forWhite: 'für Weiß',
    forBlack: 'für Schwarz',
    whitePlan: 'Der Plan von Weiß',
    blackPlan: 'Der Plan von Schwarz',
    structure: 'Die Struktur',
    trap: 'Die Falle',
    guidedLesson: 'Die geführte Lektion',
    seeOnBoard: 'Auf dem Brett ansehen',
  },

  errors: {
    somethingWrong: 'Etwas ist schiefgelaufen',
    somethingWrongHint:
      'Der Bildschirm konnte nicht angezeigt werden. Das liegt nicht an dir und ist wohl nicht von Dauer: Meist genügt ein neuer Versuch.',
    notFound: 'Diese Seite gibt es nicht',
    notFoundHint:
      'Die Adresse ist vielleicht veraltet, oder die gesuchte Partie, das Profil oder die Studie wurde gelöscht.',
    incidentRef: 'Vorfallnummer:',
    backHome: 'Zurück zur Startseite',
    playAGame: 'Partie spielen',
  },

  arenas: {
    running: 'Laufend',
    scheduled: 'Demnächst',
    finished: 'Beendet',
    createFailed: 'Erstellen nicht möglich.',
    created: 'Arena erstellt.',
    createdHint: 'Sie beginnt in fünf Minuten.',
    soloBlurb:
      'Du allein gegen den Computer. Drei bis sieben Gegner, gleich stark oder gemischt, gewertet nach Punkten.',
    title: 'Arenen',
    hint: 'Komm und geh, wann du willst. Nach jeder Partie wirst du neu gepaart.',
    namePlaceholder: 'Name der Arena, z. B. „Donnerstagsblitz“',
    nameAria: 'Name der neuen Arena',
    create: 'Erstellen',
    createHint: '3 Minuten pro Partie, 45 Minuten Arena, Start in 5 Minuten.',
    none: 'Keine Arena',
    noneSignedIn: 'Erstelle eine: Sie startet in fünf Minuten, genug Zeit für die anderen.',
    noneSignedOut: 'Melde dich an, um eine zu erstellen.',
    footer:
      'Eine Arena lohnt sich nur mit vielen: Zu dritt ist sie ein verkleidetes Wartezimmer. Sag deinen Freunden Bescheid, bevor du eine startest.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Flankeneröffnungen',
        texte:
          'Alles, was weder mit 1.e4 noch mit 1.d4 d5 beginnt: Englisch, Réti, Holländisch, Benoni.',
      },
      B: {
        nom: 'Halboffene Spiele',
        texte:
          '1.e4, gefolgt von etwas anderem als 1…e5: Sizilianisch, Caro-Kann, Pirc, Skandinavisch.',
      },
      C: {
        nom: 'Offene Spiele und Französisch',
        texte: '1.e4 e5: Spanisch, Italienisch, Königsgambit, dazu die Französische Verteidigung.',
      },
      D: {
        nom: 'Geschlossene Spiele und Grünfeld',
        texte:
          '1.d4 d5: das Damengambit mit seinen unzähligen Verzweigungen, dazu Grünfeld-Indisch.',
      },
      E: {
        nom: 'Indische Verteidigungen',
        texte: '1.d4 Sf6 ohne 2…d5: Nimzo-Indisch, Damenindisch, Königsindisch, Katalanisch.',
      },
    },
    englishName: 'Englischer Name: {nom}',
    movesCount: '{n} Züge',
    movesCountOne: '{n} Zug',
    gamesCount: '{n} Partien',
    moveGames: '{coup}: {n} Partien',
    title: 'Eröffnungen',
    subtitle: '3810 erfasste Eröffnungen, erklärt und spielbar.',
    explorer: 'Explorer',
    searchPlaceholder: 'Eröffnung oder ECO-Code suchen…',
    variations: 'Varianten',
    playThis: 'Diese Variante spielen',
    mainLine: 'Hauptvariante',
    popularity: 'Beliebtheit',
    whiteWins: 'Weiß',
    draws: 'Remis',
    blackWins: 'Schwarz',
    catalogued: '{n} Eröffnungen im Katalog.',
    bothColours: 'Du spielst beide Farben',
    bothColoursAfter:
      '— Das ist ein Studienbrett, niemand antwortet. Geh Zug für Zug und sieh, wohin jeder Zweig führt.',
    stakesLink: 'Worum es in den {n} Vereinseröffnungen geht',
    exactlyListed: 'Stellung genau verzeichnet.',
    lastKnown: 'Letzte bekannte Stellung im {n}. Zug. Du hast die Theorie verlassen.',
    startHint:
      'Spiele einen ersten Zug auf dem Brett oder wähle eine Eröffnung aus der Liste. Jeder Ast trägt Namen und Code: Du siehst, wie die Eröffnung klarer wird.',
    unlisted:
      'Diese Stellung ist nicht verzeichnet. Spiel einen bekannten Zug oder wähle eine Eröffnung.',
    continuations: 'Theoretische Fortsetzungen',
    searchOpening: 'Eröffnung oder ECO-Code suchen…',
    searchAria: 'Eröffnung suchen',
    searchTitle: 'Eröffnung nachschlagen',
    searchHint:
      'Tippe einen Namen (Sizilianisch, Französisch, Damengambit) oder wähle oben einen ECO-Band.',
    datasetNote: 'Datensatz {source}, gemeinfrei (CC0).',
    bandBeginner: 'Anfänger',
    bandClub: 'Verein',
    bandStrong: 'Stark',
    whatIsPlayed: 'Was hier gespielt wird',
    coverageBefore: 'Die Statistik umfasst die ersten',
    coverageStrong: '{n} Züge',
    coverageAfter: '. Danach ist jede Stellung zu selten, als dass ein Prozentsatz etwas aussagt.',
    tooRare:
      'Weniger als vierzig Partien auf diesem Niveau aus dieser Stellung: zu wenig für eine ehrliche Aussage. Du bist schon abseits der bekannten Wege.',
    footer:
      '{parties} Partien · Zug {coup} von {total} erfasst · der zweite Prozentsatz ist die Ausbeute der Seite am Zug, Remis zählt halb.',
    masterGames: 'Meisterpartien',
  },

  chapitres: {
    c1: {
      titre: 'Die Figuren und ihre Wege',
      objectif: 'Jede Figur ziehen können und ein Schachmatt erkennen.',
    },
    c2: {
      titre: 'Nichts hängen lassen',
      objectif: 'Vor jedem Zug prüfen, was der Gegner schlagen kann.',
    },
    c3: {
      titre: 'Die Figuren entwickeln',
      objectif: 'Entwickeln, rochieren, das Zentrum besetzen, in dieser Reihenfolge.',
    },
    c4: {
      titre: 'Gabel und Fesselung',
      objectif: 'Die zwei Motive erkennen, die die meisten Partien gewinnen.',
    },
    c5: {
      titre: 'Eine gewonnene Partie beenden',
      objectif: 'Mit der Dame mattsetzen, dann mit dem Turm. Ohne Zögern.',
    },
    c6: {
      titre: 'Einem Angriff standhalten',
      objectif: 'Keine Panik: verteidigen, dann im Zentrum zuschlagen.',
    },
    c7: {
      titre: 'Material zählen',
      objectif: 'Wissen, ob ein Tausch gut ist, bevor man ihn macht.',
    },
    c8: {
      titre: 'Eine eigene Eröffnung',
      objectif: 'Die ersten acht Züge ohne Nachdenken spielen, mit beiden Farben.',
    },
    c9: {
      titre: 'Ein Gambit annehmen oder ablehnen',
      objectif: 'Abwägen: der angebotene Bauer oder die Zeit, die er kostet.',
    },
    c10: {
      titre: 'Bauernendspiele',
      objectif: 'Das Endspiel gewinnen, das alle verlieren: König und Bauern.',
    },
    c11: {
      titre: 'Der Plan, nicht der Zug',
      objectif: 'Eine gegnerische Schwäche wählen und drei Züge auf sie zu spielen.',
    },
    c12: {
      titre: 'Ohne Netz',
      objectif: 'Eine ganze Partie ohne Tipps und ohne Kommentar. Nur du.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Erster Schritt',
      condition: 'Kapitel 1 abschließen',
    },
    'sans-faute': {
      nom: 'Fehlerfrei',
      condition: 'Drei Sterne in einem Kapitel holen',
    },
    triplette: {
      nom: 'Dreierpack',
      condition: 'Drei Sterne in drei Kapiteln',
    },
    tacticien: {
      nom: 'Taktikgespür',
      condition: '25 Karriere-Aufgaben lösen',
    },
    erudit: {
      nom: 'Bücherwissen',
      condition: 'Alle zwölf Lektionen der Karriere ansehen',
    },
    revanche: {
      nom: 'Revanche',
      condition: 'Nach drei Niederlagen in Folge gewinnen',
    },
    expeditif: {
      nom: 'Eiltempo',
      condition: 'Eine Partie in weniger als 25 Zügen gewinnen',
    },
    chirurgien: {
      nom: 'Ruhige Hand',
      condition: 'Ein Duell ohne Hilfe gewinnen',
    },
    'mi-chemin': {
      nom: 'Halbzeit',
      condition: 'Kapitel 7 erreichen',
    },
    'sans-filet': {
      nom: 'Ohne Netz',
      condition: 'Kapitel 12 abschließen',
    },
    couronne: {
      nom: 'Die Krone',
      condition: 'Die ganze Karriere abschließen',
    },
  },

  career: {
    tag: 'Karrieremodus',
    intro:
      'Von „wissen, wie die Figuren ziehen“ bis „eine ganze Partie ohne Netz“. Jedes Kapitel hat eine Lektion, fünf Puzzles und einen Gegner, ausgewählt nach dem, was er dich üben lässt.',
    needsAccount: 'Die Karriere merkt sich deinen Stand.',
    needsAccountHint:
      'Ein Konto merkt sich deinen Weg durch die zwölf Kapitel. Es ist kostenlos: Benutzername und Passwort.',
    restartConfirm: 'Karriere wieder beim ersten Kapitel beginnen?',
    restartHint: 'Deine Sterne, Punkte und Erfolge der Karriere werden gelöscht.',
    restartAction: 'Neu beginnen',
    restarted: 'Karriere zurückgesetzt.',
    restartFailed: 'Neustart nicht möglich.',
    finished: 'Karriere abgeschlossen.',
    finishedHint:
      'Die zwölf Kapitel liegen hinter dir. Weiter geht es gegen Menschen: Dort beginnen die echten Überraschungen.',
    challengeSomeone: 'Jemanden herausfordern',
    doItAllAgain: 'Alles noch einmal',
    restart: 'Neu starten',
    starsTitle: 'Sterne aus allen Kapiteln',
    badgesTitle: 'Freigeschaltete Erfolge',
    losingStreak: '{n} Niederlagen in Folge – das kommt vor.',
    easedBefore: 'Der Gegner sinkt auf',
    easedAfter:
      'für diesen Versuch, damit du dich wieder fangen kannst. Die Lektion noch einmal anzusehen hilft oft mehr als eine weitere Partie: Dort wird erklärt, was dich Punkte kostet.',
    easedNone:
      'Dein Gegner ist schon der schwächste der Skala: Einen sanfteren gibt es nicht. Die Lektion noch einmal anzusehen hilft oft mehr als eine weitere Partie: Dort wird erklärt, was dich Punkte kostet.',
    reviewLesson: 'Lektion wiederholen',
    playAnyway: 'Trotzdem spielen',
    comingUp: 'demnächst',
    starsOf3: '{n}/3 Sterne',
    chapterOf: 'Kapitel {n} von {total}',
    allDone: 'Alles erledigt: Das nächste Kapitel öffnet sich.',
    streakNote: '{n} Niederlage – sie zählt nicht gegen dich, nur Siege bringen dich weiter.',
    streakNotePlural:
      '{n} Niederlagen – sie zählen nicht gegen dich, nur Siege bringen dich weiter.',
    badges: 'Erfolge · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Anfrage von {pseudo} ablehnen',
    nowFriends: '{pseudo} hatte dich auch angefragt: Ihr seid jetzt befreundet.',
    requestSent: 'Anfrage an {pseudo} gesendet.',
    watchGameOf: 'Partie von {pseudo} gegen {adversaire} ansehen',
    seeProfileOf: 'Profil von {pseudo} ansehen',
    title: 'Meine Freunde',
    hint: 'Füge Leute hinzu, mit denen du spielst, und starte mit einem Klick eine Partie.',
    needsAccount: 'Das Adressbuch erfordert ein Konto',
    needsAccountHint:
      'Freunde findet man über den Benutzernamen, also brauchst du einen. Das dauert zehn Sekunden, ohne E-Mail-Adresse.',
    challengeSent: 'Herausforderung an {pseudo} gesendet.',
    challengeSentHint: 'Warten auf die Antwort.',
    copyRefused: 'Der Browser hat das Kopieren verweigert.',
    copyRefusedHint: 'Markiere den Link von Hand.',
    inviteTitle: 'Jemanden einladen, der noch nicht hier ist',
    inviteHint: 'Schick diesen Link. Mit dem neuen Konto seid ihr sofort befreundet.',
    oneRequest: 'Eine Freundschaftsanfrage',
    manyRequests: 'Freundschaftsanfragen: {n}',
    accept: 'Annehmen',
    decline: 'Ablehnen',
    addExisting: 'Jemanden mit Konto hinzufügen',
    searchPlaceholder: 'Benutzername…',
    searchAria: 'Spieler suchen',
    nobodyNamed: 'Niemand mit diesem Namen. Schick lieber den Einladungslink.',
    add: 'Hinzufügen',
    myBook: 'Mein Adressbuch',
    timeControl: 'Bedenkzeit',
    emptyBook:
      'Noch niemand. Verschicke den Einladungslink oder suche den Benutzernamen, wenn schon ein Konto besteht.',
    cancelChallenge: 'Herausforderung zurückziehen',
    challengeSomeone: '{pseudo} herausfordern',
    play: 'Spielen',
    removeFromBook: '{pseudo} aus der Liste entfernen',
    remove: '{pseudo} entfernen',
    pendingRequests: 'Offene Freundschaftsanfragen:',
    pendingGames: 'Wartende Partien',
    linkGame: 'Partie per Link',
    ratedSuffix: ' · gewertet',
    join: 'Beitreten',
    deleteGame: 'Diese Partie löschen',
    expired: 'abgelaufen',
    expiresIn: 'läuft ab in {temps}',
    online: 'Online',
    offline: 'Offline',
  },

  password: {
    title: 'Passwort vergessen',
    disabled: 'Die Wiederherstellung per E-Mail ist auf diesem Server nicht aktiv.',
    intro: 'Gib die Adresse deines Kontos ein: Wir schicken dir einen Link für ein neues Passwort.',
    notPossible: 'Hier noch nicht möglich',
    notPossibleHint:
      'Dieser Server verschickt zurzeit keine E-Mails und kann dir also keinen Link senden.',
    askTheHost:
      'Schreib den Betreibern dieser Seite: Sie können dir den Zugang zurückgeben. Dein Passwort ist unverändert.',
    backToSignIn: 'Zurück zur Anmeldung',
    sent: 'Gesendet',
    sentBody: 'Gehört diese Adresse zu einem Konto, ist ein Link unterwegs. Er gilt eine Stunde.',
    checkSpam: 'Nach ein paar Minuten nichts da? Schau im Spam-Ordner nach.',
    emailLabel: 'E-Mail-Adresse',
    emailHint: 'Die Adresse von deiner Anmeldung.',
    sending: 'Wird gesendet…',
    sendLink: 'Link senden',
    requestFailed: 'Anfrage fehlgeschlagen.',
    serverUnreachable: 'Der Server ist nicht erreichbar.',
    noEmailNote: 'Nur ein Konto mit bestätigter Adresse lässt sich wiederherstellen.',
  },

  profile: {
    unavailable: 'Profil nicht verfügbar',
    addressConfirmed: 'Adresse bestätigt: {adresse}',
    title: 'Profil',
    rating: 'Wertung',
    eloAndPeak: 'Elo {elo} · Höchstwert {record}',
    winsShort: '{n} S',
    drawsShort: '{n} R',
    lossesShort: '{n} N',
    provisional: 'vorläufig',
    gamesPlayed: 'Partien',
    winRate: 'Siege',
    bestWin: 'Bester Sieg',
    statistics: 'Statistiken',
    ratingHistory: 'Wertungsverlauf',
    strengths: 'Stärken',
    weaknesses: 'Zu verbessern',
    memberSinceDate: 'Mitglied seit {date}',
    sinceGames: 'seit {date}, über {parties} gewertete Partien.',
    seeYouSoon: 'Bis bald!',
    deleteFailed: 'Konnte nicht gelöscht werden.',
    gameNotFound: 'Partie nicht gefunden.',
    gameNotFoundHint: 'Vielleicht wurde sie gelöscht.',
    analysisFailed: 'Analyse nicht möglich.',
    noSuchAccount: 'Kein Konto mit dem Namen „{pseudo}“.',
    serviceDown: 'Der Profildienst antwortet nicht. Versuch es gleich noch einmal.',
    seeLeaderboard: 'Rangliste ansehen',
    yourRatings: 'Deine Wertungen',
    theirRatings: 'Die Wertungen',
    detailedStats: 'Ausführliche Statistik',
    noRatedGame: 'Keine gewertete Partie',
    noRatedGameHint:
      'Wertungen erscheinen nach der ersten gewerteten Partie gegen ein anderes Konto.',
    challengeFriend: 'Einen Freund herausfordern',
    ratingHistoryTitle: 'Verlauf der Wertung',
    recentGames: 'Letzte Partien',
    noGameSaved: 'Keine Partie gespeichert',
    unlistedOpening: 'nicht erfasste Eröffnung',
    halfMoves: '{n} Halbzüge',
    accuracySuffix: ' · {n} % Genauigkeit',
    analyseThisGame: 'Diese Partie analysieren',
    analyseAgainst: 'Partie gegen {adversaire} analysieren',
    forgetThisGame: 'Diese Partie aus deinem Verlauf löschen',
    forgetAgainst: 'Partie gegen {adversaire} löschen',
    collapseList: 'Liste einklappen',
    showOthers: 'Die anderen {n} Partien zeigen',
    yourAccount: 'Dein Konto',
    signOut: 'Abmelden',
    highestLowest: 'Höchste: {max} · niedrigste: {min}',
    today: 'heute',
    yesterday: 'gestern',
    daysAgo: 'vor {n} T.',
    weeksAgo: 'vor {n} Wo.',
    emailToConfirm: 'Adresse noch zu bestätigen',
    emailNoMail:
      ' Dieser Server verschickt noch keine E-Mails: Die Bestätigung ist im Moment nicht möglich, die Adresse bleibt aber gespeichert.',
    emailUntilThen: ' Bis dahin kann sie nicht zum Zurücksetzen deines Passworts dienen.',
    linkResent: 'Link erneut gesendet.',
    linkResentHint: 'Schau in dein Postfach.',
    emailSent: 'Gesendet',
    emailUnavailable: 'Nicht verfügbar',
    emailConfirm: 'Bestätigen',
    memberSince: 'Mitglied seit',
  },

  stats: {
    whatMeans: 'Was {mot} bedeutet',
    colourSplit: '{blancs} mit Weiß, {noirs} mit Schwarz',
    title: 'Meine Statistik',
    hint: 'Aus deinen {n} beendeten Partien.',
    needsAccount: 'Statistiken brauchen ein Konto',
    needsAccountHint:
      'Sie werden aus deinen gespeicherten Partien berechnet. Dafür müssen wir wissen, welche deine sind.',
    noGame: 'Noch keine gewertete Partie',
    noGameHint: 'Spiel ein paar Partien gegen einen Freund: Deine Statistik erscheint hier.',
    days30: '30 Tage',
    year1: '1 Jahr',
    all: 'Alle',
    allGames: 'Alle Partien',
    asWhite: 'Mit Weiß',
    asBlack: 'Mit Schwarz',
    gamesCount: '{n} Partien',
    weakSpot: 'Deine Schwachstelle:',
    thisOpening: 'diese Eröffnung',
    unlistedOpening: 'Nicht verzeichnete Eröffnung',
    weakSpotAfter:
      '— {taux} % Punkte aus {parties} Partien. An dieser Variante zu arbeiten lohnt sich am meisten.',
    byOpening: 'Nach Eröffnung',
    noOpening: 'Keine Eröffnung mindestens dreimal gespielt: zu früh für Schlüsse.',
    bySpeed: 'Nach Bedenkzeit',
    howGamesEnd: 'Wie deine Partien enden',
    wonCount: '{n} gewonnen',
    wonOne: '{n} gewonnen',
    scoreBefore: 'Beste Ausbeute:',
    scoreAround: '(gegen {heure} Uhr). Schwächste:',
    scoreAgainst: '(gegen {heure} Uhr).',
    serverHour:
      'Serverzeit, nicht deine: Zeitzonen werden nicht gespeichert. Der Unterschied sagt trotzdem etwas aus, die genaue Stunde weniger.',
    clickToExplain:
      'Der Name einer Eröffnung, einer Bedenkzeit oder eines Endspiels lässt sich öffnen: Dort steht, was er bedeutet.',
    endings: {
      checkmate: 'Schachmatt',
      resigned: 'Aufgabe',
      timeout: 'Zeit abgelaufen',
      draw: 'Remis',
      stalemate: 'Patt',
      abandoned: 'Gegner gegangen',
      aborted: 'Abgebrochen',
    },
  },

  systeme: {
    salon: {
      joined: '{name} ist der Partie beigetreten.',
      disconnected: '{name} hat die Verbindung verloren.',
      declined: '{name} möchte nicht spielen. Die Partie wird abgebrochen.',
      left: '{name} hat die Partie verlassen.',
      drawDeclined: 'Remis abgelehnt.',
      takeback: 'Zug zurückgenommen.',
      hint: '{name} hat die Engine um einen Tipp gebeten.',
      hintSomeone: 'Jemand hat die Engine um einen Tipp gebeten.',
      noShow: '{name} ist nicht geblieben. Die Partie wird abgebrochen.',
      notReconnected: '{name} hat sich nicht wieder verbunden.',
      idleAborted: 'Niemand hat gezogen: Die Partie wird abgebrochen.',
      aborted: 'Partie abgebrochen.',
      restarting: 'Der Server startet neu; die Partie geht gleich weiter.',
    },
  },

  notifications: {
    title: 'Mitteilungen',
    thisDeviceOnly: 'Nur auf diesem Gerät.',
    channelInvitation: 'Einladungen zu Partien',
    channelFriends: 'Freunde',
    channelCorrespondence: 'Fernschach',
    channelDailyChallenge: 'Tagesaufgabe',
    iosNeedsInstall:
      'Auf iPhone und iPad funktionieren Benachrichtigungen erst, wenn die App installiert ist. Tippe auf „Teilen“, dann auf „Zum Home-Bildschirm“, und öffne sie über das Symbol.',
    unsupported: 'Dieser Browser kann keine Mitteilungen empfangen.',
    needsAccount: 'Dafür brauchst du ein Konto: Eine Einladung richtet sich an jemanden.',
    refused:
      'Mitteilungen sind für diese Seite abgelehnt. Erlaube sie in den Browser-Einstellungen neben der Adresse.',
    refusedApp:
      'Benachrichtigungen sind für die App ausgeschaltet. Schalte sie in den Telefoneinstellungen ein: Apps, Le Coup Parfait, Benachrichtigungen.',
    active: 'Dieses Gerät wird benachrichtigt.',
    whenWaiting: 'Wenn jemand auf dich wartet',
    whenWaitingHint: 'Ein Partieangebot, eine Freundschaftsanfrage, ein Zug in einer Fernpartie.',
    dailyChallenge: 'Tagesaufgabe',
    dailyChallengeHint: 'Eine Erinnerung am Abend, wenn du sie noch nicht angerührt hast.',
    sendTest: 'Test senden',
    stop: 'Nicht mehr empfangen',
    blurb:
      'Eine Nachricht, wenn dich jemand einlädt, und eine Erinnerung an die Tagesaufgabe. Sonst nichts.',
    enable: 'Mitteilungen aktivieren',
  },

  settings: {
    title: 'Einstellungen',
    subtitle: 'Alles gilt sofort und bleibt in deinem Browser gespeichert.',
    tabsLabel: 'Einstellungsgruppen',
    tabs: {
      apparence: 'Erscheinungsbild',
      echiquier: 'Brett',
      son: 'Ton',
      ia: 'KI-Assistent',
      notifications: 'Mitteilungen',
    },
    appearance: 'Erscheinungsbild',
    theme: 'Design',
    themeHint: 'Ändert die Stimmung der ganzen App.',
    themes: {
      aurora: 'Dunkel',
      clair: 'Hell',
    },
    board: 'Brett',
    boardTexture: 'Brettmuster',
    pieceSet: 'Figurensatz',
    pieceSetHint: 'Alle frei lizenziert, siehe Credits.',
    display: 'Anzeige',
    defaultView: 'Standardansicht',
    pieceMaterial: 'Material der Figuren',
    material: 'Material',
    pieceColours: 'Farben der Figuren',
    whitePiecesColour: 'Farbe der weißen Figuren',
    blackPiecesColour: 'Farbe der schwarzen Figuren',
    white: 'Weiß',
    black: 'Schwarz',
    colours3dOnly: 'Nur für die 3D-Ansicht: 2D-Figuren haben feste Farben.',
    coordinates: 'Koordinaten anzeigen',
    coordinatesHint: 'Buchstaben und Zahlen am Brettrand.',
    legalMoveHints: 'Legale Züge anzeigen',
    legalMoveHintsHint: 'Zeigt die Felder, auf die die gewählte Figur ziehen kann.',
    safetyHints: 'Züge nach Gefahr einfärben',
    safetyHintsHint:
      'Grün: Das Feld ist sicher. Rot: Die Figur ginge verloren. Gold: Du gewinnst Material. Eine Lernhilfe, die du später ausschalten kannst.',
    memo: 'Checkliste vor jedem Zug',
    memoHint:
      'Vier Fragen unter dem Brett, ohne Antworten: was der Zug ändert, was er angreift, was du hängen lässt und was die schlimmste Antwort ist. Auch in gewerteten Partien.',
    openingName: 'Name der Eröffnung während der Partie',
    openingNameHint: 'Zeigt den Namen der gespielten Eröffnung, Zug für Zug.',
    announceOpening: 'Eröffnung laut ansagen',
    announceOpeningHint: 'Der Trainer sagt den Namen, sobald er sich ändert.',
    commentary: 'Kommentarmodus',
    commentaryHint:
      'Nach jedem Zug zeigt die Engine, was möglich gewesen wäre und warum. Nicht gegen Freunde verfügbar.',
    commentaryPause: 'Warten, bis du gelesen hast',
    commentaryPauseHint: 'Im Kommentarmodus wartet dein Gegner, bis du „Weiter“ sagst.',
    lastMoveHighlight: 'Letzten Zug hervorheben',
    notation: 'Zugnotation',
    notationLetters: 'Buchstaben — Nf3, Qxd5+',
    notationFigurine: 'Figurinen — ♘f3, ♕xd5+',
    notationHint: 'Figurinen stehen in Büchern: Sie hängen von keiner Sprache ab.',
    whiteAlwaysBottom: 'Weiß immer unten',
    whiteAlwaysBottomHint: 'Hält das Brett fest, statt es zu deiner Farbe zu drehen.',
    highlightCheck: 'Schach anzeigen',
    highlightCheckHint: 'Roter Schein um den angegriffenen König.',
    premove: 'Vorzüge erlauben',
    premoveHint: 'Zieh, während dein Gegner dran ist; der Zug folgt sofort nach seinem.',
    evalBarInGame: 'Bewertungsbalken während der Partie',
    evalBarInGameHint:
      'Nicht empfohlen: Wer die Bewertung beim Spielen sieht, lernt nicht, selbst zu bewerten.',
    animationSpeed: 'Animationsgeschwindigkeit',
    animationInstant: 'sofort',
    effects: 'Visuelle Effekte',
    effectsHint: 'Weniger Effekte, wenn die Oberfläche ruckelt.',
    effectsHigh: 'Spektakulär',
    effectsLow: 'Leistung',
    effectsDetail:
      'Spektakulär: Glas, Schatten, Leuchten und Spiegelungen. Leistung: alles aus, dieselbe App, nur leichter.',
    sound: 'Ton',
    soundEffects: 'Geräusche',
    soundEffectsHint: 'Ein eigener Klang für Zug, Schlagen und Schach.',
    haptics: 'Vibration',
    hapticsHint: 'Dein Handy vibriert bei Zügen, Schlagen und Matt.',
    voiceEnabled: 'Gesprochener Kommentar',
    voiceEnabledHint: 'Der Trainer liest seine Erklärungen in Lektionen und Analyse vor.',
    volume: 'Lautstärke',
    speechEngine: 'Sprachausgabe',
    engineNeural: 'Neuronale Stimme (empfohlen)',
    engineSystem: 'Stimme des Browsers',
    engineHint:
      'Die neuronale Stimme entsteht auf deinem eigenen Server, ohne Dritte. Natürlicher, startet aber etwas später.',
    neuralVoice: 'Neuronale Stimme',
    neuralVoiceFirst: 'Erste verfügbare Stimme',
    browserVoiceFallback: 'Stimme des Browsers (Ersatz)',
    voiceSelect: 'Stimme',
    systemDefaultVoice: 'Standardstimme des Systems',
    voiceOnline: '(online)',
    noVoices: 'Keine Stimme für diese Sprache. Installiere eine in den Systemeinstellungen.',
    voiceRate: 'Tempo',
    voicePitch: 'Tonhöhe',
    announceMoves: 'Jeden Zug ansagen',
    announceMovesHint: 'Liest den Zug vor. Praktisch, um ohne Blick auf den Bildschirm zu spielen.',
    testVoice: 'Stimme testen',
    testVoiceNeural: 'Neuronale Stimme',
    testVoiceBrowser: 'Stimme des Browsers',
    neuralUnavailable: 'Die natürliche Stimme ist nicht verfügbar: Dein Gerät spricht.',
    language: 'Sprache',
    languageHint:
      'Die Sprache der Oberfläche. Lektionen und Erklärungen bleiben auf Französisch oder Englisch.',
    languageGroupLabel: 'Sprache der Oberfläche',
    languageCoverage:
      'Französisch und Englisch sind vollständig. In den anderen Sprachen erscheint Fehlendes auf Englisch.',
    account: 'Konto',
    reset: 'Alles zurücksetzen',
    resetConfirm: 'Alle Einstellungen zurücksetzen?',
    preview: 'Live-Vorschau',
    previewHint:
      'Felder „{damier}“, Figuren „{pieces}“. Klicke eine Figur an, um ihre Züge zu sehen.',
  },

  editor: {
    emptySquare: '{c}, leer',
    pieces: {
      wp: 'Weißer Bauer',
      wn: 'Weißer Springer',
      wb: 'Weißer Läufer',
      wr: 'Weißer Turm',
      wq: 'Weiße Dame',
      wk: 'Weißer König',
      bp: 'Schwarzer Bauer',
      bn: 'Schwarzer Springer',
      bb: 'Schwarzer Läufer',
      br: 'Schwarzer Turm',
      bq: 'Schwarze Dame',
      bk: 'Schwarzer König',
    },
    legalMoves: '{n} legale Züge.',
    legalMovesOne: '{n} legaler Zug.',
    title: 'Stellungseditor',
    hint: 'Bau eine Stellung nach, die du woanders gesehen hast, und analysiere oder spiel sie.',
    needAKing: 'Es muss von jeder Farbe einen König geben.',
    oneKingEach: 'Es darf nur einen König pro Farbe geben.',
    pawnOnEdge: 'Ein Bauer kann nicht auf der ersten oder letzten Reihe stehen.',
    impossible: 'Unmögliche Stellung: Ein König könnte schon geschlagen werden.',
    incomplete: 'Stellung unvollständig.',
    startingPosition: 'Grundstellung',
    analyseThis: 'Diese Stellung analysieren',
    playVsComputer: 'Gegen den Computer spielen',
    pieceToPlace: 'Zu setzende Figur',
    fenAria: 'Stellung im FEN-Format',
  },

  board: {
    arrowExplanation: 'Erklärung des Zuges {coup}',
    title: 'Elektronisches Brett',
    hint: 'Spiel auf deinem eigenen Brett, die Partie folgt.',
    connect: 'Elektronisches Brett verbinden',
    promotionOn: 'Umwandlung auf {case}: welche Figur?',
    pieceQueen: 'Dame',
    pieceRook: 'Turm',
    pieceBishop: 'Läufer',
    pieceKnight: 'Springer',
    pieceKing: 'König',
    piecePawn: 'Bauer',
    disconnect: 'Trennen',
    upsideDown: 'Brett andersherum aufgestellt: Das wird berücksichtigt, du musst nichts ändern.',
    noLeds:
      'Dieses Brett hat keine LEDs: Die zu korrigierenden Felder stehen hier statt auf dem Brett.',
    toFix: 'Zu korrigieren',
    pieceInHand: 'Figur in der Hand',
    ready: 'Bereit',
  },

  explain: {
    seeOnBoard: '„{terme}“ auf dem Brett ansehen',
    noExplanation: 'Keine Erklärung für „{cle}“: Diesen Fall kann die App noch nicht benennen.',
    yourGamesBefore: 'Deine Partien:',
    yourGamesAfter: ', dabei',
    pointsScored: '% der Punkte geholt.',
    endedThusBefore: 'Deine Partien, die so endeten:',
    endedThusMiddle: ', davon',
    wonSuffix: 'gewonnen.',
    wonSuffixOne: 'gewonnen.',
    definingMoves: 'Die Züge, die sie ausmachen',
    youPlayedItBefore: 'Du hast sie',
    youPlayedItAfter: 'Mal gespielt, davon',
    inGlossary: '„{terme}“ im Glossar ansehen',
    readingBook: 'Eröffnungsbuch wird gelesen…',
    notInBook: 'Diese Eröffnung steht nicht im Buch: Der Name stammt aus der gespeicherten Partie.',
    withWhite: '{n} mit Weiß, dabei',
    exploreOpening: 'Diese Eröffnung erkunden',
  },

  homeIn: {
    seeTheMap: 'Karte ansehen',
    hello: 'Hallo {pseudo}',
    startCareer: 'Deine Karriere beginnen',
    reviewPath: 'Den Weg noch einmal ansehen',
    start: 'Beginnen',
    analyseAGame: 'Eine Partie analysieren',
  },

  chemin: {
    rankPoints: '{rang} · {xp} P.',
    nextRankAt: '{rang} bei {seuil}',
    topRank: 'der höchste Rang',
    rankAria: 'Karriererang: {rang}, {xp} Punkte. Karriere ansehen',
    tierOf: 'Deine Stufe · {n} von {total}',
    tierUnknown: 'Deine Stufe',
    tierBounds: '{min} – {max}',
    tierBoundsTop: 'ab {min}',
    estimatedAt: 'geschätzt auf {elo}',
    tierAria: 'Stufe {n} von {total}, {pct} % des Weges zur nächsten',
    whatCostsPoints: 'Was dich Punkte kostet',
    noLevelTitle: 'Wo stehst du?',
    noLevelText:
      '{n} Stellungen genügen, um dich einer der {total} Stufen zuzuordnen und zu wissen, woran du arbeiten solltest.',
    takeTest: 'Einstufungstest machen',
    nextStep: 'Nächster Schritt · Kapitel {n} von {total}',
    chaptersAria: 'Kapitel {n} von {total}',
    stepDone: 'erledigt',
    duelAgainst: 'Duell gegen {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Weiter',
    careerDone: 'Karriere abgeschlossen',
    careerBlurb: '{n} Kapitel, vom ersten Zug bis zum ersten klaren Sieg.',
    daily: 'Tagesaufgabe',
    dailyTodo: 'Zu erledigen',
    dailyDone: 'Gelöst',
    dailyTodoHint: 'Eine Stellung · spielen',
    dailyDoneHint: 'Heute {xp} / {total} Punkte',
    streak: 'Serie',
    days: '{n} Tage',
    daysOne: '{n} Tag',
    alsoForYou: 'Auch für dich',
    reviewLastGame: 'Deine letzte Partie ansehen',
    reviewLastGameAgainst: 'Deine Partie gegen {adversaire} ansehen',
  },

  daily: {
    pointsOf: '{n} / {total} Punkte',
    title: 'Heute',
    questsDone:
      'Aufgaben: {faites} / {total} · {xp} / {max} Punkte · die nächste Stellung kommt um Mitternacht',
    oneQuestDone:
      'Aufgaben: {faites} / {total} · {xp} / {max} Punkte · die nächste Stellung kommt um Mitternacht',
    drawing: 'Die Stellung des Tages wird gezogen…',
    unavailable:
      'Die Tagesaufgabe ist nicht verfügbar: Vielleicht fehlt die Aufgabendatenbank noch.',
    hint: 'Eine gemeinsame Aufgabe auf deinem Niveau und drei Tagesziele, bis Mitternacht.',
    doneToday: 'Tagesaufgabe geschafft',
    harder: 'Schwerer:',
    otherQuests: 'Die anderen Tagesziele',
    pointsAria: 'Punkte von heute',
    collapse: 'Tagesaufgabe einklappen',
    done: 'Aufgabe geschafft',
    findTheMove: 'Finde den Gewinnzug',
    tierLevel: '{tranche} · Stufe {cote}',
    levelOnly: 'Stufe {cote}',
    comeBackTomorrow: ' · komm morgen wieder',
    onePosition: ' · eine einzige Stellung',
    needsAccount: 'Die Tagesaufgabe braucht ein Konto, kostenlos und ohne Werbung.',
    needsAccountHint:
      'Sie ist für alle gleich und zählt für deine Serie: Ohne Konto lässt sie sich niemandem zuordnen. Spielen, Lernen und Analysieren gehen weiter ohne Konto.',
  },

  auth: {
    signIn: 'Anmelden',
    signUp: 'Konto erstellen',
    username: 'Benutzername',
    email: 'E-Mail-Adresse',
    password: 'Passwort',
    passwordConfirm: 'Passwort bestätigen',
    submitSignIn: 'Anmelden',
    submitSignUp: 'Mein Konto erstellen',
    noAccount: 'Noch kein Konto?',
    hasAccount: 'Schon registriert?',
    orGuest: 'oder ohne Konto weitermachen',
    emailOptional: 'optional — dient nur dazu, dein Passwort wiederherzustellen',
    usernameHint: '3 bis 20 Zeichen: Buchstaben, Ziffern, Binde- und Unterstrich.',
    passwordHint: 'Mindestens 8 Zeichen.',
    signInTitle: 'Schön, dich wiederzusehen',
    signUpTitle: 'Werde Teil von **Le Coup Parfait**',
    signInBlurb: 'Deine Wertung, deine Partien und dein Fortschritt warten auf dich.',
    signUpBlurb:
      'Ein Benutzername, ein Passwort. Das ist alles, und es bleibt für immer kostenlos.',
    usernameHintLong: '3 bis 20 Zeichen: Buchstaben, Ziffern, Bindestrich, Unterstrich.',
    passwordHintLong: 'Mindestens 8 Zeichen. Länge zählt mehr als Sonderzeichen.',
    forgotPassword: 'Passwort vergessen?',
    emailHint: 'Optional. Nur um dein Passwort wiederzubekommen. Wird nie weitergegeben.',
    emailHintNoMail:
      'Freiwillig und zurzeit ohne Nutzen: Dieser Server verschickt noch keine E-Mails, ein verlorenes Passwort ist also nicht zu retten. Nimm eins, das du dir merkst.',
    trySuggestion: 'Versuch „{pseudo}“',
    continueWithout: 'oder ohne Konto weitermachen →',
    whatAccountAdds:
      'Spielen, Lernen, Puzzles und Analyse gehen ohne Konto. Mit Konto kommen Karriere, gespeicherte Analysen, Tagesaufgabe, Serie, Wertung und Verlauf dazu.',
    invitesYou: '{pseudo} lädt dich zu einer Partie ein',
    pickNameAndPlay: 'Wähle einen Namen und spiel mit. Kein Konto nötig.',
    yourName: 'Dein Name',
    play: 'Spielen',
    orSignUpBelow:
      'Oder erstelle unten ein Konto: {pseudo} kommt in deine Liste, und deine Wertung bleibt von Partie zu Partie.',
    gameFailed: 'Die Partie konnte nicht gestartet werden.',
    serverUnreachable: 'Der Server ist nicht erreichbar.',
    accountsUnreachable:
      'Der Kontodienst ist nicht erreichbar. Du kannst ohne Konto weiterspielen.',
    welcome: 'Willkommen, {pseudo}.',
    welcomeBack: 'Schön, dich wiederzusehen, {pseudo}.',
    language: 'Sprache',
    languageHint:
      'Die Sprache deines Kontos: Sie gilt auf jedem Gerät, auf dem du dich anmeldest. In den Einstellungen kannst du sie jederzeit ändern.',
    welcomeHint: 'Dein Konto ist erstellt. Noch ein paar Einstellungen, dann geht es los.',
    skipAll: 'Überspringen, das mache ich später',
    nothingFinal: 'Alles steht in den Einstellungen und im Profil. Nichts ist endgültig.',
    avatarTitle: 'Das ist dein Avatar',
    avatarHint:
      'Zufällig gewählt, damit man dich gleich erkennt. Tippe auf einen anderen, wenn er dir nicht gefällt.',
    avatarYours: 'Dein Avatar',
    avatarPick: 'Diesen Avatar wählen',
    avatarFailed: 'Änderung nicht möglich.',
    levelTitle: 'Wo stehst du ungefähr?',
    levelHint: 'Das bestimmt den ersten vorgeschlagenen Gegner. Deine Wertung erspielst du dir.',
    levelBeginner: 'Ich fange an',
    levelBeginnerHint: 'Ich entdecke das Spiel oder kenne gerade die Regeln.',
    levelCasual: 'Ich spiele ab und zu',
    levelCasualHint: 'Mit Familie oder Freunden, ohne zu üben.',
    levelRegular: 'Ich spiele regelmäßig',
    levelRegularHint: 'Online gewinne ich etwa jede zweite Partie.',
    levelClub: 'Ich spiele im Verein',
    levelClubHint: 'Ich kenne Eröffnungen und sehe übliche Taktiken.',
    levelStrong: 'Ich spiele stark',
    levelStrongHint: 'Mit Wertungszahl oder etwas Vergleichbarem online.',
    eloTitle: 'Wie hoch ist deine Elo?',
    eloHint:
      'Falls bekannt, vom Verband oder von einer anderen Seite. Sie bestimmt nur den ersten Gegner.',
    eloField: 'Meine Elo',
    orPlaceYourself: 'Oder schätze dich ein',
    orYourRating: 'Oder deine Elo:',
    yourEloAria: 'Deine Elo-Zahl',
    dontKnow: 'Weiß ich nicht: messen',
    dontKnowHint: 'Zwölf Stellungen, sechs Minuten. Deine Wertung bleibt unverändert.',
    firstOpponentBefore: 'Erster Gegner:',
    firstOpponentLevel: 'Stufe {niveau}',
    firstOpponentElo: 'etwa {elo} Elo',
    firstOpponentAfter: 'Alle {paliers} Stufen bleiben über den Regler erreichbar.',
    themeTitle: 'Wähle deine Stimmung',
    themeHint: 'Die Änderung wirkt sofort. „Kontrast“ hilft bei praller Sonne und müden Augen.',
    coachTitle: 'Soll der Trainer dabei sein?',
    coachHint: 'Nach jedem Zug: was er wert war, was möglich gewesen wäre und warum.',
    coachCommentaryHint:
      'Für den Anfang empfohlen. Lässt sich in der Partie mit einem Klick abschalten.',
    coachVoice: 'Erklärungen vorlesen',
    coachVoiceHint: 'Praktisch, um aufs Brett zu schauen. Wirkt nicht bei stummgeschaltetem Gerät.',
    notificationsTitle: 'Erfahre, wenn dich ein Freund einlädt',
    notificationsHint:
      'Eine Einladung läuft nach fünf Minuten ab: Ohne Mitteilung verpasst du sie. Mehr schicken wir nicht.',
    notificationsOn: 'Auf diesem Gerät aktiviert.',
    notificationsEnable: 'Mitteilungen aktivieren',
    notificationsRefused:
      'Dein Browser hat sie für diese Seite abgelehnt. Neben der Adresse kannst du sie erlauben.',
    installManualTitle: 'Auf den Startbildschirm legen',
    installManualHint:
      'Tippe im Browser auf „Teilen“, dann auf „Zum Home-Bildschirm“. Auf iPhone und iPad schaltet das auch Mitteilungen frei.',
    installNoStore:
      'Nichts aus einem Store laden: Es ist dieselbe Seite, neben deinen anderen Apps.',
    installTitle: 'App installieren',
    installHint: 'Ein Symbol auf dem Startbildschirm, im Vollbild. Kein Store nötig.',
    install: 'Installieren',
    installDone: 'Erledigt, oder dein Browser macht es über sein Menü.',
    errors: {
      usernameTaken: 'Dieser Benutzername ist bereits vergeben.',
      invalidCredentials: 'Benutzername oder Passwort falsch.',
      weakPassword: 'Passwort zu kurz (mindestens 8 Zeichen).',
      invalidUsername: 'Ungültiger Name: 3 bis 20 alphanumerische Zeichen.',
      usernameTooShort: 'Name zu kurz: mindestens drei Zeichen.',
      usernameTooLong: 'Name zu lang: höchstens zwanzig Zeichen.',
      usernameCharacters:
        'Ein Benutzername hat weder Leerzeichen noch Akzente: Er ist auch die Adresse deines Profils. Nur Buchstaben, Ziffern, Binde- und Unterstrich.',
      linkExpired: 'Dieser Link ist abgelaufen oder passt zu nichts. Fordere einen neuen an.',
      emailTaken: 'Diese Adresse wird bereits verwendet.',
      generic: 'Etwas ist schiefgelaufen. Versuch es noch einmal.',
    },
    google: {
      button: 'Weiter mit Google',
      or: 'oder',
      expired: 'Die Zeit ist um: Beginne neu mit „Weiter mit Google“.',
      alreadyUsed: 'Dieses Google-Konto ist schon mit einem anderen Konto dieser Seite verbunden.',
      failCancelled: 'Google-Anmeldung abgebrochen.',
      failRefused: 'Google konnte dich nicht bestätigen. Versuch es noch einmal.',
      failUnavailable: 'Die Anmeldung mit Google gibt es auf diesem Server nicht.',
      failKnownEmail:
        'Ein Konto dieser Seite nutzt schon die Adresse dieses Google-Kontos und lässt sich nicht damit verbinden. Melde dich mit deinem Benutzernamen an.',
      chooseTitle: 'Nur noch ein Benutzername',
      chooseHello: 'Hallo {nom}!',
      chooseBlurb:
        'Dein Google-Konto ist bestätigt. Wähle den Namen für deine Partien und die Rangliste.',
      chooseSubmit: 'Mein Konto erstellen',
      chooseExpired: 'Diese Anmeldung ist abgelaufen.',
      chooseRestart: 'Neu beginnen mit Google',
      mergeTitle: 'Hast du schon ein Konto?',
      mergeBlurb:
        'Das Konto „{pseudo}“ nutzt schon die Adresse deines Google-Kontos. Ist es deins, gib sein Passwort ein: Danach kannst du dich dort mit Google anmelden.',
      mergeSubmit: 'Mit meinem Konto verbinden',
      mergeOtherQuestion: 'Nicht dein Konto?',
      mergeOtherLink: 'Neues erstellen',
      mergeWrongPassword: 'Das ist nicht das Passwort dieses Kontos.',
      mergeDone:
        'Google ist mit deinem Konto {pseudo} verbunden: Du kannst dich jetzt damit anmelden.',
      link: 'Mein Google-Konto verknüpfen',
      linked: 'Google-Anmeldung aktiv',
      linkedNow: 'Dein Google-Konto ist verbunden: Du kannst dich jetzt damit anmelden.',
      linkedElsewhere:
        'Dieses Google-Konto ist schon mit einem anderen Konto dieser Seite verbunden.',
      noPasswordDelete:
        'Dein Konto wurde mit Google erstellt und hat kein Passwort: Dein Benutzername genügt zur Bestätigung.',
    },
  },

  about: {
    licence: 'Freie Software · AGPL-3.0',
    title: 'Über Le Coup Parfait',
    whatBefore: 'Le Coup Parfait ist eine Schachplattform, gemacht zum',
    whatStrong: 'Lernen',
    whatAfter:
      ', nicht nur zum Spielen. Der Unterschied liegt in einer Sache: Machst du einen Fehler, zeigt das Werkzeug nicht bloß eine Zahl, sondern sagt dir, was du übersehen hast, in den Worten, die Schachspieler benutzen.',
    freeTitle: 'Warum es kostenlos ist',
    free1:
      'Weil hier nichts teuer ist. Die Engine, Stockfish, ist frei und kostenlos. Die Daten zu Eröffnungen und Puzzles sind gemeinfrei, ein Geschenk von Lichess. Figuren und Töne stehen unter freien Lizenzen. Die Stimme kommt aus einem freien Modell auf diesem Server oder aus deinem Betriebssystem: Kein kostenpflichtiger Dienst ist beteiligt.',
    free2:
      'Bleibt nur das Hosting, und diese App läuft auch auf einem bescheidenen Rechner. Es gibt also keine Bezahlfunktion, kein Abo, kein Tageslimit, und nichts davon ist für später geplant.',
    dataTitle: 'Was mit deinen Daten geschieht',
    data1:
      'Kein Tracker, keine Werbung, keine Reichweitenmessung. Die Schriften kommen von diesem Server, damit deine IP-Adresse nicht anderswo landet. Was doch hinausgeht, und nur, wenn du es nutzt (Endspiele an die Lichess-Datenbanken, Import deiner Partien, KI-Assistent, Mitteilungen), steht in der Datenschutzerklärung.',
    data2:
      'Deine Einstellungen liegen in deinem Browser. Legst du ein Konto an, speichern wir Benutzernamen, einen Hash deines Passworts, Wertungen, Partien und Fortschritt. Die E-Mail-Adresse ist freiwillig und dient nur dazu, ein vergessenes Passwort zurückzusetzen. Dein Konto kannst du jederzeit löschen.',
    privacyLink: 'Datenschutzerklärung lesen',
    howTitle: 'So funktioniert es',
    how1: 'Zwei Engines arbeiten zusammen. In deinem Browser gibt eine WebAssembly-Version von Stockfish nach jedem Zug sofort ihre Meinung ab, ohne irgendetwas zu versenden. Auf dem Server rechnet eine native Version mit voller Kraft für komplette Partieanalysen.',
    how2Before: 'Die Erklärungen stammen nicht aus einem Sprachmodell, sondern aus einem',
    how2Strong: 'geometrischen Analysator,',
    how2After:
      'der für dieses Projekt geschrieben wurde: Er erkennt auf dem Brett Gabeln, Fesselungen, Spieße, Freibauern und Vorposten, rund vierzig Motive, und schreibt daraus seinen Text. Deshalb lässt sich alles am Brett nachprüfen, und dieselbe Stellung ergibt immer dieselbe Erklärung.',
    selfHostTitle: 'Selbst hosten',
    selfHostBefore:
      'Der Code steht unter der AGPL. Du kannst ihn herunterladen, ändern und zu Hause betreiben: Ein',
    selfHostAfter:
      'genügt. Genau so ist es gedacht: eine Instanz für dich und deine Freunde, von niemandem abhängig.',
    numbersTitle: 'In Zahlen',
    openings: 'benannte Eröffnungen',
    puzzles: 'Taktik-Puzzles',
    lessons: 'geführte Lektionen',
    levels: 'Gegnerstufen',
    personalities: 'Persönlichkeiten, jede mit eigenem Stil',
    chapters: 'Karrierekapitel',
    words: 'verständlich erklärte Begriffe',
    tablebases: 'Figuren: perfekt gespielte Endspiele',
    credits: 'Mitwirkende und Lizenzen der verwendeten Ressourcen',
  },

  lesson: {
    stepOf: 'Schritt {n} / {total}',
    wrongMove: 'Das ist nicht der erwartete Zug. Versuch es noch einmal.',
    cannotShow: 'Der Zug kann hier nicht gezeigt werden.',
    notFound: 'Lektion nicht gefunden',
    notFoundHint: 'Diese Lektion gibt es nicht, oder sie wurde umbenannt.',
    backToCurriculum: 'Zurück zum Lehrplan',
    yourTurn: 'Du bist dran.',
    coach: 'Der Trainer',
    muteCoach: 'Trainer stumm schalten',
    unmuteCoach: 'Stimme des Trainers einschalten',
    replay: 'Noch einmal hören',
    previous: 'Zurück',
    nextLesson: 'Nächste Lektion',
    replayStep: 'Schritt wiederholen',
    trapBrief: 'Bevor du anfängst',
    trapOpening: 'Eröffnung',
    trapSide: 'Du spielst',
    trapSideWhite: 'Du spielst Weiß',
    trapSideBlack: 'Du spielst Schwarz',
    trapRisk: 'Falls der Gegner nicht darauf eingeht',
    trapTheme: 'Motiv',
    trapLength: '{minutes} min · {steps} Schritte',
    trapDiscover: 'Kennenlernen',
    trapDiscoverHint: 'der Trainer erklärt jeden Zug',
    trapResume: 'Fortsetzen',
    trapResumeHint: 'du bist bei Schritt {n}',
    trapRevise: 'Wiederholen',
    trapReviseHint: 'die Variante ohne Hilfe nachspielen',
    trapVerified: 'Variante Zug für Zug geprüft',
    trapBackToBrief: 'Zurück zur Übersicht',
    revisionBadge: 'Wiederholung',
    revisionSilent: 'Der Trainer schweigt. Spiel die Variante aus dem Gedächtnis.',
    revisionWatch: 'Schau zu: Dieser Zug spielt sich von selbst.',
  },

  lessonNew: {
    appendixHeading: 'Anhang',
    appendixInline: 'Anhang',
  },

  lessonExtra: {
    theMoveWas: 'Der Zug war {coup}. Spiel ihn, um weiterzumachen.',
    showMe: 'Zeig es mir',
    finish: 'Fertig',
    carryOn: 'Weiter',
  },

  draw: {
    namesPlaceholder: 'Anna\nLukas\nEmma\nFelix',
    title: 'Auslosung',
    intro:
      'Die Farben einer Partie, die Paarungen einer Runde, die Reihenfolge. Eine Auslosung, die alle sehen und niemand anzweifelt.',
    what: 'Was auslosen',
    colours: 'Farben',
    pairs: 'Paarungen',
    firstPlayer: 'Erster Spieler',
    secondPlayer: 'Zweiter Spieler',
    player1: 'Spieler 1',
    player2: 'Spieler 2',
    drawAgain: 'Neu auslosen',
    white: 'Weiß',
    black: 'Schwarz',
    hasColour: 'hat {couleur}',
    playersCount: '{n} Spieler',
    onePlayer: '{n} Spieler',
    table: 'Brett {n}',
    sitsOut: 'setzt diese Runde aus.',
    drawOrder: 'Reihenfolge auslosen',
    order: 'Reihenfolge',
    drawColours: 'Farben auslosen',
    result: 'Ergebnis der Auslosung',
    playersOnePerLine: 'Die Spieler, einer pro Zeile',
    noName: 'Noch kein Name.',
    oddNumber: '— ungerade Zahl: Jemand hat spielfrei.',
    redoPairs: 'Neu paaren',
    makePairs: 'Paarungen erstellen',
    tables: 'Die Bretter',
    reshuffle: 'Neu mischen',
  },

  arena: {
    soloTitle: 'Turnier gegen den Computer',
    howMany: 'Wie viele Gegner',
    opponentsCount: '{n} Gegner',
    gamesToPlay: '{n} Partien zu spielen',
    theirStrength: 'Ihre Stärke',
    level: 'Niveau',
    randomRange: 'Die Gegner werden zwischen etwa {min} und {max} Elo ausgelost.',
    sameStrength: 'Alle Gegner liegen bei etwa {elo} Elo.',
    opponentMissing: 'Gegner nicht gefunden.',
    roundOf: 'Runde {n} von {total}',
    rankOf: 'Platz {rang} von {total}. Punkte: {points}.',
    rankOfOne: 'Platz {rang} von {total}. Punkte: {points}.',
    newTournament: 'Neues Turnier',
    standings: 'Tabelle',
    eloGamesPlayed: '{elo} Elo · Partien: {n}',
    eloOneGamePlayed: '{elo} Elo · Partien: {n}',
    yourRound: 'Runde {n} · deine Partie',
    youPlay: '{elo} Elo · du spielst {couleur}',
    round: 'Runde {n}',
    back: '← Zurück zu den Turnieren',
    onlyHuman:
      'Du bist der einzige Mensch. Du spielst einmal gegen jeden, gewertet wird nach Punkten.',
    levelHint:
      'Das Niveau ist ein Richtwert: Im Zufallsmodus wird jeder Gegner darum herum gewählt.',
    variedStrengths: 'Gemischte Stärken',
    sameLevel: 'Alle auf gleichem Niveau',
    aroundLevel: 'Um das Niveau herum',
    composeField: 'Feld zusammenstellen',
    recompose: 'Stelle das Feld neu zusammen.',
    yourTournament: 'Dein Turnier',
    youWin: 'Du gewinnst das Turnier.',
    tryStronger: 'Komm mit einem stärkeren Feld wieder: So lernt man.',
    fullStandings: 'Die vollständige Tabelle steht unten, Partie für Partie.',
    abandon: 'Dieses Turnier aufgeben',
    playThisGame: 'Diese Partie spielen',
    results: 'Ergebnisse',
    simulatedTitle: 'Ergebnis nach Elo-Abstand ausgelost; die Partie wurde nicht gespielt.',
    simulated: 'simuliert',
  },

  studies: {
    noChapterShort: 'Kein Kapitel',
    defaultChapterTitle: 'Kapitel {n}',
    title: 'Meine Studien',
    hint: 'Bewahre kommentierte Stellungen auf: deine Eröffnungen, eine Partie, ein Endspielthema.',
    needsAccount: 'Studien brauchen ein Konto',
    needsAccountHint:
      'Eine Studie gehört dir und soll beim nächsten Mal noch da sein: Wir müssen wissen, wem sie gehört.',
    createFailed: 'Erstellen nicht möglich.',
    newTitlePlaceholder: 'Titel der Studie: „Meine Verteidigung gegen 1.e4“',
    newTitleAria: 'Titel der neuen Studie',
    create: 'Erstellen',
    empty:
      'Noch keine Studie. Fang mit der nützlichsten an: der Eröffnung, die du spielst und noch nicht verstehst.',
    chapters: 'Kapitel: {n}',
    oneChapter: 'Kapitel: {n}',
    updatedOn: ' · aktualisiert: ',
    shareable: 'Per Link geteilt',
    private: 'Privat',
    shareableShort: 'Geteilt',
    linkCopied: 'Link kopiert.',
    linkCopiedHint: 'Wer den Link öffnet, sieht jetzt die Studie.',
    copyRefused: 'Kopieren verweigert.',
    copyRefusedHint: 'Markiere die Adresse von Hand.',
    notFound: 'Studie nicht gefunden',
    notFoundHint: 'Es gibt sie nicht, oder sie wurde nicht geteilt.',
    noMoveYet: 'Noch kein Zug.',
    noNoteOnMove: 'Keine Notiz zu diesem Zug.',
    copiedShort: 'Link kopiert',
    share: 'Teilen',
    playMoves: 'Zieh auf dem Brett: Die Züge kommen ins Kapitel.',
    browseMoves: 'Geh die Züge des Kapitels durch.',
    addChapter: 'Füge zum Start ein Kapitel hinzu: eine Stellung und was darauf folgt.',
    noChapter: 'Diese Studie hat noch kein Kapitel.',
    commentedMove: 'Zu diesem Zug gibt es eine Notiz',
    noteOnStart: 'Notiz zur Ausgangsstellung',
    noteOnMove: 'Notiz zu diesem Zug',
    notePlaceholder: 'Warum dieser Zug? Was bereitet er vor?',
    noteAria: 'Notiz zum Zug',
    deleteChapter: 'Dieses Kapitel löschen',
  },

  reset: {
    incompleteLink: 'Link unvollständig',
    incompleteLinkHint: 'Öffne den Link genau so, wie er in der E-Mail steht, ohne ihn abzutippen.',
    askNewLink: 'Neuen Link anfordern',
    title: 'Neues Passwort',
    rule: 'Mindestens acht Zeichen. Das ist die einzige Regel.',
    newPassword: 'Neues Passwort',
    repeat: 'Noch einmal eingeben',
    mismatch: 'Die beiden Passwörter stimmen nicht überein.',
    failed: 'Zurücksetzen fehlgeschlagen.',
    changed: 'Passwort geändert.',
    changedHint: 'Melde dich mit dem neuen an.',
    serverUnreachable: 'Der Server ist nicht erreichbar.',
    sessionsClosed:
      'Alle offenen Sitzungen werden beendet, auch auf anderen Geräten. Du musst dich überall neu anmelden.',
    saving: 'Wird gespeichert…',
    submit: 'Passwort ändern',
  },

  tournament: {
    streakDoubled: '{n} Siege in Folge: Punkte zählen doppelt',
    notFound: 'Arena nicht gefunden',
    arenaLine: '{cadence} · Arena {duree} min · {debut}',
    notFoundHint: 'Sie existiert nicht, oder die Adresse ist unvollständig.',
    allArenas: 'Alle Arenen',
    nobodyRegistered: 'Noch niemand angemeldet.',
    over: 'Arena beendet. Die Tabelle ist endgültig.',
    signIn: 'Anmelden',
    signInAfter: '— um mitzuspielen. Der Tabelle kannst du auch ohne Konto folgen.',
    started: 'Die Arena läuft: Du kannst einsteigen und spielst ab der nächsten Runde.',
    startsAt: 'Beginn um {heure}.',
    gameRunning: 'Deine Partie läuft: Du wirst hingeleitet.',
    inQueue: 'In der Warteschlange. Sobald jemand frei ist, wirst du gepaart.',
    registered: 'Angemeldet. Die Arena beginnt zur geplanten Zeit.',
    takeABreak: 'Pause machen',
    paused: 'Pausiert. Deine Punkte bleiben erhalten.',
    scoring:
      'Zwei Punkte für einen Sieg, einer für Remis. Ab dem zweiten Sieg in Folge zählt jeder doppelt: So bleibt die Arena bis zuletzt offen.',
  },

  watch: {
    freeSeatName: 'freier Platz',
    versusWord: 'gegen',
    yourFriend: 'dein Freund',
    join: 'beitreten',
    spectators: '{n} schauen zu',
    spectatorsOne: '{n} schauen zu',
    secondsAgo: 'vor {n} s',
    minutesAgo: 'vor {n} min',
    intro: 'Laufende Partien, offene Partien und was deine Freunde gegen den Computer spielen.',
    backToLiveOne: 'Zurück zu live: {n} Züge zurück',
    backToLiveMany: 'Zurück zu live: {n} Züge zurück',
    noEval:
      'Während der Partie wird keine Bewertung gezeigt: {raison} Die Auswertung kommt am Ende.',
    noEvalReason: 'So könnte man den Zug über den Chat einflüstern.',
    serverDown: 'Spielserver nicht erreichbar',
    serverDownHint: 'Wir können nicht sehen, wer spielt. Prüfe, ob der Partieserver läuft.',
    noFriendPlaying: 'Keiner deiner Freunde spielt gerade',
    noFriendPlayingHint:
      'Sobald jemand eine Partie beginnt, erscheint sie hier, und du kannst sie Zug für Zug verfolgen.',
    seeAllGames: 'Alle Partien ansehen',
    nobodyPlaying: 'Gerade spielt niemand',
    nobodyPlayingHint:
      'Begonnene Partien erscheinen hier, und du kannst sie Zug für Zug verfolgen.',
    freeSeat: ' · ein freier Platz',
    rated: ' · gewertet',
    gameGone:
      'Die Partie ist vielleicht beendet oder älter als zwanzig Minuten. Hier siehst du nur aktuelle Partien deiner Freunde.',
    notPlaying: '{pseudo} spielt gerade nicht',
    youAreWatching: 'Du siehst die Partie von',
    seeWhoPlays: 'Sehen, wer spielt',
    readOnly: '. Nur zum Zuschauen: Du kannst nicht für andere ziehen.',
  },

  entetes: {
    tournois: 'Allein gegen den Computer, sofort, oder in einer Arena mit allen, die online sind.',
  },

  tools: {
    clockBlurb:
      'Zwei Uhren, ein Inkrement, jeder tippt nach dem Zug auf seine Seite. Mit einem elektronischen Brett verbunden, schreibt sie die Partie mit.',
    eloBlurb:
      'Deine Wertungszahl, dein K-Faktor, deine Partien: was dir das Turnier bringt oder kostet, und deine Leistung. Nach der FIDE-Formel.',
    drawTitle: 'Auslosung',
    drawBlurb:
      'Wer hat Weiß, wer spielt gegen wen, in welcher Reihenfolge. Eine Auslosung, die alle sehen.',
    arbiterTitle: 'Schiedsrichter-Spickzettel',
    arbiterBlurb:
      'Berührte Figur, regelwidriger Zug, Blättchen, reklamiertes Remis: was die FIDE-Regeln sagen, auf einer Seite.',
    intro:
      'Was rund ums Brett nützt: als Begleitung einer Partie mit echten Figuren und echtem Gegenüber.',
  },

  community: {
    title: 'Gemeinschaft',
    leaderboardBlurb:
      'Wer hier spielt und wie stark. Jede Bedenkzeit hat ihre eigene Liste, Puzzles zählen getrennt.',
    statsBlurb:
      'Was deine Partien über dein Spiel sagen: die Eröffnung, die dir am wenigsten bringt, die Bedenkzeit, die dir liegt, die Stunde, in der du schlecht spielst.',
    intro:
      'Die anderen Spieler und was du mit ihnen machst: dich vergleichen, euch wiederfinden und sehen, was deine Partien über dein Spiel sagen.',
  },

  misc: {
    collapse: 'Einklappen',
    readMore: 'Weiterlesen',
    searchGlossary: 'Ein Wort oder eine Idee in den Definitionen suchen…',
    searchGlossaryAria: 'Im Glossar suchen',
    alsoIn: 'Auch in {rubrique}',
    glossaryNotOurWord: 'Das Wort „{mot}“ verwenden wir hier nicht. Was du suchst, heißt {termes}.',
    glossaryNoMatch: 'Kein Begriff passt zu „{mot}“.',
    loading3d: '3D wird geladen…',
    exitFullscreen: 'Vollbild verlassen',
    fullscreen: 'Vollbild',
    dailyQuest: 'Tagesauftrag',
    allQuestsDone: 'Alle Tagesaufträge sind erledigt. Der nächste kommt um Mitternacht.',
    seeMyDay: 'Meinen Tag ansehen',
    backToQuests: 'Zurück zu den Aufgaben',
    opponentThinking: 'Dein Gegner denkt nach…',
    yourTurn: 'Du bist am Zug',
    whiteToMove: 'Weiß am Zug',
    blackToMove: 'Schwarz am Zug',
    noRecentGame: 'Keine aktuelle Standardpartie auf diesem Konto.',
    fetchFailed: 'Abruf fehlgeschlagen.',
    readingPublic: 'Öffentliche Partien werden gelesen…',
    notSaved:
      'Diese Partien werden nicht gespeichert: Sie verschwinden, wenn du die Seite verlässt.',
    wonShort: 'gewonnen',
    noResult: 'ohne Ergebnis',
    seeAtSource: 'Partie auf der Ursprungsseite ansehen',
    stopReading: 'Vorlesen beenden',
    listenDefinitionOf: 'Definition von „{quoi}“ anhören',
    listenDefinition: 'Definition anhören',
    threeD: {
      unavailable: 'Die 3D-Ansicht ist hier nicht verfügbar',
      interrupted: 'Die 3D-Ansicht wurde unterbrochen',
    },
    yourAccountsElsewhere: 'Deine Konten anderswo',
    accountsElsewhereHint:
      'Die Analyse findet deine Partien von Chess.com und Lichess anhand des Benutzernamens. Trag ihn hier einmal ein.',
    chesscomHandle: 'dein Chess.com-Name',
    lichessHandle: 'dein Lichess-Benutzername',
    analyseOneOfThese: 'Eine dieser Partien analysieren',
    challengeExpired: 'Herausforderung abgelaufen.',
    busyPlaying: 'Du bist in einer Partie: Beim Annehmen verlässt du sie.',
    careerSuffix: 'Karriere',
    nothingYet: 'Noch nichts. Die erste Lektion bringt {n}.',
    whereTheyComeFrom: 'Woher sie kommen',
    undetailed: 'nicht aufgeschlüsselt',
    footer:
      'Le Coup Parfait – freie Software unter der AGPL-3.0-Lizenz. Keine Werbung, kein Tracking, kein Datenverkauf.',
    wholeSection: 'der ganze Bereich, groß gezeigt',
  },

  quests: {
    left: 'Heute bleiben dir noch {n} Aufträge.',
    leftOne: 'Heute bleibt dir noch {n} Auftrag.',
    doneToast: '+{xp} Punkte',
    doneToastStreak: '+{xp} Punkte · Serie: {jours}',
    daily: 'Die Tagesaufgabe lösen',
    dailyAction: 'Zug finden',
    play: 'Partie spielen',
    win: 'Eine Partie gewinnen',
    threePuzzles: '3 Aufgaben in Folge lösen',
    threePuzzlesDetail: 'drei am selben Tag gelöst',
    solvePuzzles: 'Aufgaben lösen',
  },

  last: {
    inProgress: '{n} laufend',
    hide: 'Einklappen',
    lastMoveSecondsAgo: 'letzter Zug vor {n} s',
    lastMoveMinutesAgo: 'letzter Zug vor {n} min',
    readMore: 'Weiterlesen',
    wholeSection: 'der ganze Bereich, groß gezeigt',
    installTitle: 'Le Coup Parfait installieren',
    installIos:
      'Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Das schaltet auf dem iPhone auch die Benachrichtigungen frei.',
    installBlurb: 'Ein Symbol auf dem Startbildschirm, im Vollbild. Ganz ohne App-Store.',
    notifyTitle: 'Erfahre, wenn dich ein Freund einlädt',
    notifyBlurb:
      'Eine Einladung läuft nach fünf Minuten ab. Sonst bekommst du nichts, und du kannst es mit einem Klick abschalten.',
    later: 'Später',
    askWhatToSee: 'Was hätte ich sehen sollen?',
    askWhatThreatens: 'Was droht mein Gegner jetzt?',
    askThePlan: 'Was ist jetzt der Plan?',
    askWhatToWatch: 'Worauf muss ich achten?',
    muteCoach: 'Trainer stumm schalten',
    unmuteCoach: 'Stimme des Trainers einschalten',
    seatKept:
      'Dein Platz bleibt frei, solange am Brett niemand auf dich wartet. Wartet dein Gegenüber schon, ist die Partie nach der halben Bedenkzeit verloren.',
    clickOn: 'Klicke auf',
    train: 'üben',
    board: 'Brett',
    pointsCount: '{n} Punkte',
    careerWord: 'Karriere',
    careerSuffix2: 'Karrierepunkte',
    deadLink: 'Dieser Link führt nirgendwohin',
    deadLinkHint:
      'Vielleicht wird die Analyse nicht mehr geteilt, oder der Link ist unvollständig.',
    howRatingWorks: 'So wird diese Wertung berechnet',
    seeThePage: 'Seite ansehen',
    confirming: 'Wird bestätigt…',
    beforeYouPlay: 'Vor dem Zug',
    tenSeconds: 'Zehn Sekunden, in dieser Reihenfolge.',
    theirTurn: 'Die Gegenseite ist am Zug: Schau dich in Ruhe um.',
    whatEachLooksAt: 'Worauf jede Frage achtet',
    whyThisMove: 'Warum dieser Zug?',
    replayMove: 'Zug wiederholen',
    ratedShort: ' · gewertet',
    nowYourFriend: '{pseudo} ist jetzt mit dir befreundet.',
    friendRequests: 'Freundschaftsanfragen: {n}',
    youCanChallenge: 'Du kannst sie herausfordern.',
    oneFriendRequest: 'Eine Freundschaftsanfrage',
    online: 'Online',
    friendsVsComputer: 'Deine Freunde gegen den Computer',
    followGame: 'Partie verfolgen →',
    gameInProgress: 'Laufende Partie',
    liveGameContinues: 'Deine Live-Partie läuft weiter',
    gameGone:
      'Die Partie ist vielleicht beendet oder älter als zwanzig Minuten. Hier siehst du nur aktuelle Partien deiner Freunde.',
    seeWhoPlays: 'Sehen, wer spielt',
    readOnly: '. Nur zum Zuschauen: Du kannst nicht für andere ziehen.',
  },

  mail: {
    verifySubject: 'Bestätige deine Adresse, {pseudo}',
    hello: 'Hallo {pseudo},',
    verifyCreated: 'dein Konto ist angelegt: Du kannst sofort spielen und lernen.',
    verifyOpenLink:
      'Jetzt musst du nur noch deine Adresse bestätigen, indem du diesen Link öffnest:',
    verifyValidity:
      'Der Link gilt vierundzwanzig Stunden. Dein Konto funktioniert auch ohne ihn, aber deine Adresse kann dir dann nicht helfen, ein verlorenes Passwort zurückzusetzen.',
    verifyNoTracking: 'Kein Newsletter, kein Tracking, kein Datenverkauf.',
    verifyNotYou: 'Wenn du dich nicht angemeldet hast, ignoriere diese Nachricht.',
    signature: 'Le Coup Parfait – freie Software unter der AGPL-3.0-Lizenz.',
    resetSubject: 'Setz dein Passwort zurück',
    resetAsked:
      'Jemand möchte das Passwort dieses Kontos zurücksetzen. Wenn du das warst, öffne diesen Link und wähle ein neues:',
    resetValidity: 'Der Link gilt eine Stunde und funktioniert nur einmal.',
    resetNotYou:
      'Wenn du nichts angefordert hast, ignoriere diese Nachricht: Solange der Link nicht geöffnet wird, bleibt dein Passwort unverändert.',
  },

  api: {
    deleteAccountAdmin: 'Ein Administratorkonto lässt sich hier nicht löschen.',
    deleteAccountWrongName: 'Der Benutzername stimmt nicht überein.',
    deleteAccountWrongPassword: 'Falsches Passwort.',
    unreadable: 'Unlesbare Anfrage.',
    signInRequired: 'Anmeldung erforderlich.',
    notFound: 'Nicht gefunden.',
    unavailable: 'Nicht verfügbar.',
    actionFailed: 'Aktion nicht möglich.',
    saveFailed: 'Speichern nicht möglich.',
    accountNotFound: 'Konto nicht gefunden.',
    passwordTooShort: 'Passwort zu kurz (mindestens 8 Zeichen).',
    gameNotFoundOrRated:
      'Partie nicht gefunden oder gewertet: Eine gewertete Partie lässt sich nicht löschen.',
    noMoveToAnalyse: 'Kein Zug zu analysieren.',
    gameTooLongAnalysis: 'Partie zu lang (höchstens 300 Halbzüge).',
    tooManyRequests: 'Zu viele Anfragen. Versuche es in ein paar Minuten wieder.',
    tooManyResends: 'Zu oft erneut gesendet. Versuche es in ein paar Minuten wieder.',
    tooManyAttempts: 'Zu viele Versuche. Versuche es in ein paar Minuten wieder.',
    tooManyInvites: 'Zu viele Einladungen gesendet. Versuche es in ein paar Minuten wieder.',
    noAddressOnFile: 'Keine Adresse hinterlegt.',
    noMailYet: 'Dieser Server verschickt noch keine E-Mails.',
    nameAndPasswordRequired: 'Benutzername und Passwort sind erforderlich.',
    accountsDown: 'Der Kontodienst ist nicht verfügbar. Du kannst ohne Konto weiterspielen.',
    leaderboardDown: 'Die Rangliste ist gerade nicht verfügbar.',
    gameNotFound: 'Partie nicht gefunden.',
    notYourTurn: 'Du bist nicht am Zug.',
    illegalMove: 'Unzulässiger Zug.',
    gameFinished: 'Diese Partie ist beendet.',
    gameCorrupt: 'Diese Partie ist nicht mehr lesbar: Ihre gespeicherten Züge sind beschädigt.',
    gameChanged: 'Die Partie hat sich inzwischen geändert. Lade sie neu, bevor du ziehst.',
    friendUnknownUser: 'Hier heißt niemand so.',
    friendSelf: 'Mit sich selbst befreundet sein ist schwierig.',
    friendAlready: 'Ihr seid schon verbunden.',
    analysisRefused: 'Der Analyseserver hat die Anfrage abgelehnt.',
    analysisTimeout: 'Die Analyse hat zu lange gedauert.',
    analysisUnreachable:
      'Der Analyseserver ist nicht erreichbar. Die Analyse läuft in deinem Browser weiter, mit geringerer Tiefe.',
    verifyLinkExpired: 'Dieser Link ist abgelaufen. Fordere in deinem Profil einen neuen an.',
    verifyLinkUnknown: 'Dieser Link passt zu nichts. Vielleicht wurde er schon benutzt.',
    providerRefused: 'Der Anbieter hat die Anfrage abgelehnt.',
    notInYourList: 'Diese Person steht nicht in deinem Adressbuch.',
    playerNotFound: 'Spieler nicht gefunden.',
    dailyUnavailable: 'Die Tagesaufgabe ist nicht verfügbar.',
    noPuzzle: 'Die Puzzles sind bald zurück. Versuch es gleich noch einmal.',
    pickAName: 'Wähle einen Benutzernamen.',
    inviteMatchesNobody: 'Dieser Einladungslink passt zu niemandem.',
    gameNotSaved: 'Partie nicht gespeichert.',
    challengeGoneOrExpired: 'Herausforderung nicht gefunden oder abgelaufen.',
    challengeNotFound: 'Herausforderung nicht gefunden.',
    chapterNotFound: 'Kapitel nicht gefunden.',
    studyNotFound: 'Studie nicht gefunden.',
    requestTooLarge: 'Anfrage zu groß.',
    invalidName: 'Ungültiger Name: nur Buchstaben, Ziffern, Binde- und Unterstriche.',
    directoryDown: 'Verzeichnis nicht verfügbar.',
    gameServerDown: 'Der Spielserver ist nicht erreichbar.',
    pushFailed:
      'Senden fehlgeschlagen. Prüfe die Benachrichtigungen in den Einstellungen deines Telefons.',
    notificationsUnconfigured: 'Benachrichtigungen sind auf diesem Server nicht eingerichtet.',
    deviceNotSubscribed: 'Dieses Gerät ist nicht angemeldet.',
    gameTooLong: 'Partie zu lang.',
    profilesDown: 'Der Profildienst ist nicht verfügbar.',
    puzzlesDown: 'Der Puzzle-Dienst ist nicht verfügbar.',
    statsUnavailable: 'Statistik nicht verfügbar.',
    tournamentNotFound: 'Turnier nicht gefunden.',
    tournamentGoneOrOver: 'Turnier nicht gefunden oder beendet.',
    neuralVoiceUnavailable: 'Neuronale Stimme nicht verfügbar.',
  },

  motifs: {
    hangingPiece: {
      name: 'Hängende Figur',
      definition:
        'Eine Figur, die angegriffen und nicht ausreichend gedeckt ist: Die Gegenseite kann sie schlagen und Material gewinnen.',
    },
    fork: {
      name: 'Gabel',
      definition:
        'Eine einzige Figur greift zwei oder mehr Ziele zugleich an. Da sich nur eins retten lässt, geht das andere verloren.',
    },
    pin: {
      name: 'Fesselung',
      definition:
        'Eine Figur kann nicht ziehen, ohne eine wertvollere dahinter freizugeben. Steht dahinter der König, darf sie gar nicht ziehen.',
    },
    skewer: {
      name: 'Spieß',
      definition:
        'Die umgekehrte Fesselung: Die wertvolle Figur steht vorn. Sie muss fliehen und lässt dabei die hinter ihr im Stich.',
    },
    discoveredAttack: {
      name: 'Abzugsangriff',
      definition:
        'Eine Figur zieht und öffnet die Linie einer anderen, die plötzlich ein Ziel trifft. Zwei Drohungen aus einem einzigen Zug.',
    },
    doubleCheck: {
      name: 'Doppelschach',
      definition:
        'Zwei Figuren geben gleichzeitig Schach. Dazwischenziehen hilft nicht: Der König muss ziehen.',
    },
    removingTheDefender: {
      name: 'Beseitigung des Verteidigers',
      definition:
        'Du schlägst oder vertreibst die Figur, die ein Ziel deckt, und im nächsten Zug fällt es.',
    },
    overloadedPiece: {
      name: 'Überlastete Figur',
      definition:
        'Eine Figur erledigt allein zwei Verteidigungsaufgaben. Lenk sie auf einer Seite ab, und die andere bricht zusammen.',
    },
    trappedPiece: {
      name: 'Gefangene Figur',
      definition:
        'Eine angegriffene Figur ohne sicheres Feld: Sie ist verloren, auch wenn sie noch niemand geschlagen hat.',
    },
    backRankMate: {
      name: 'Grundreihenmatt',
      definition:
        'Der rochierte König ist durch eigene Bauern auf der Grundreihe eingesperrt. Ein Turm oder eine Dame auf dieser Reihe setzt matt.',
    },
    smotheredMate: {
      name: 'Ersticktes Matt',
      definition:
        'Der König ist ganz von eigenen Figuren umgeben; dann kann nur ein Springer mattsetzen, weil nur er über sie springt.',
    },
    mateIn1: {
      name: 'Matt in eins',
      definition: 'Ein einziger Zug beendet die Partie.',
    },
    mateIn2: {
      name: 'Matt in zwei',
      definition: 'Ein erzwungenes Matt in zwei Zügen, egal was die Gegenseite antwortet.',
    },
    mateIn3: {
      name: 'Matt in drei',
      definition: 'Ein erzwungenes Matt in drei Zügen: Keine Verteidigung hält es auf.',
    },
    mateThreat: {
      name: 'Mattdrohung',
      definition: 'Im nächsten Zug kommt das Matt, wenn nichts geschieht.',
    },
    sacrifice: {
      name: 'Opfer',
      definition:
        'Material wird absichtlich gegeben, um etwas anderes zu bekommen: einen Angriff, eine offene Linie, einen entblößten König.',
    },
    promotion: {
      name: 'Umwandlung',
      definition:
        'Ein Bauer, der die letzte Reihe erreicht, wird zu etwas anderem, fast immer zur Dame.',
    },
    underPromotion: {
      name: 'Unterverwandlung',
      definition:
        'Umwandlung in etwas anderes als eine Dame, oft in einen Springer für ein entscheidendes Schach oder in einen Turm, um Patt zu vermeiden.',
    },
    enPassant: {
      name: 'En passant',
      definition:
        'Ein Bauer, der zwei Felder vorrückt, kann von einem gegnerischen Bauern geschlagen werden, als wäre er nur eins gezogen, und zwar nur im allernächsten Zug.',
    },
    passedPawn: {
      name: 'Freibauer',
      definition:
        'Ein Bauer, den kein gegnerischer Bauer aufhalten kann, weder auf seiner Linie noch auf den benachbarten. Im Endspiel ist er Gold wert.',
    },
    protectedPassedPawn: {
      name: 'Gedeckter Freibauer',
      definition:
        'Ein Freibauer, den ein anderer Bauer stützt: Die Gegenseite kann ihn mit dem König nicht einmal blockieren, ohne zu verlieren.',
    },
    isolatedPawn: {
      name: 'Isolierter Bauer',
      definition:
        'Ein Bauer ohne Nachbarn auf den angrenzenden Linien: Kein Bauer kann ihn decken, also muss es eine Figur tun.',
    },
    doubledPawns: {
      name: 'Doppelbauern',
      definition:
        'Zwei Bauern auf derselben Linie: Sie stehen sich im Weg, kommen schlecht voran und decken schlechter.',
    },
    backwardPawn: {
      name: 'Rückständiger Bauer',
      definition:
        'Ein zurückgebliebener Bauer, den die Nachbarn nicht mehr stützen können und dessen Vorrückfeld die Gegenseite beherrscht.',
    },
    outpost: {
      name: 'Vorposten',
      definition:
        'Ein vorgeschobenes, von einem Bauern gedecktes Feld, das kein gegnerischer Bauer angreifen kann. Ein Springer dort ist fast unantastbar.',
    },
    bishopPair: {
      name: 'Läuferpaar',
      definition:
        'Beide Läufer, wenn die Gegenseite nur einen hat: Sie decken alle Felder ab und sind in offener Stellung gefürchtet.',
    },
    badBishop: {
      name: 'Schlechter Läufer',
      definition:
        'Ein Läufer, den die eigenen Bauern einsperren, weil sie alle auf Feldern seiner Farbe stehen.',
    },
    openFile: {
      name: 'Offene Linie',
      definition:
        'Eine Linie ganz ohne Bauern: die Autobahn der Türme, über die sie ins gegnerische Lager kommen.',
    },
    semiOpenFile: {
      name: 'Halboffene Linie',
      definition:
        'Eine Linie ohne eigenen Bauern, aber mit einem gegnerischen: ein Ziel zum Angreifen.',
    },
    seventhRank: {
      name: 'Turm auf der siebten Reihe',
      definition:
        'Ein Turm auf der 7. Reihe (für Schwarz der 2.) frisst Bauern und sperrt den König ein. Zwei Türme dort gewinnen oft allein.',
    },
    exposedKing: {
      name: 'Entblößter König',
      definition:
        'Ein König ohne Bauernschild, umgeben von Feldern, die die Gegenseite beherrscht: Der Angriff ist unterwegs.',
    },
    kingSafety: {
      name: 'Königssicherheit',
      definition:
        'Ein rochierter König, geschützt von seinen Bauern, weit weg von jeder offenen Linie.',
    },
    development: {
      name: 'Entwicklungsrückstand',
      definition:
        'Figuren, die noch auf ihren Ausgangsfeldern stehen. Jeder Eröffnungszug sollte eine neue herausbringen.',
    },
    centreControl: {
      name: 'Zentrumskontrolle',
      definition:
        'Die vier Zentrumsfelder: Wer sie hält, bestimmt die Partie, weil die Figuren von dort in alle Richtungen wirken.',
    },
    oppositeCastling: {
      name: 'Entgegengesetzte Rochaden',
      definition:
        'Die Könige haben auf verschiedenen Seiten rochiert: Jede Seite kann ihre Bauern auf den anderen König werfen, ohne den eigenen zu entblößen. Die Partien werden sehr scharf.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Ein Läufer auf b2/g2 (oder b7/g7), hinter einem vorgerückten Bauern, der die lange Diagonale bestreicht.',
    },
    opposition: {
      name: 'Opposition',
      definition:
        'Im Bauernendspiel stehen sich die Könige mit einem Feld Abstand gegenüber. Wer nicht am Zug ist, gewinnt Raum, und das entscheidet oft die ganze Partie.',
    },
    rookBehindPasser: {
      name: 'Turm hinter dem Freibauern',
      definition:
        'Die Tarrasch-Regel: Türme gehören hinter Freibauern, hinter die eigenen, um sie vorzuschieben, hinter die gegnerischen, um sie aufzuhalten.',
    },
    wrongBishop: {
      name: 'Falschfarbiger Läufer',
      definition:
        'Mit einem Randbauern und einem Läufer, der das Umwandlungsfeld nicht beherrscht, ist das Endspiel remis, sogar mit einem Mehrbauern.',
    },
    kingActivity: {
      name: 'Aktiver König',
      definition:
        'Im Endspiel wird der König zur Angriffsfigur. Ihn ins Zentrum zu bringen ist oft mehr wert als ein Bauer.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Ziehen müssen, obwohl jeder Zug die eigene Stellung verschlechtert. Aussetzen würde dich retten, ist aber nicht erlaubt.',
    },
    blockade: {
      name: 'Blockade',
      definition:
        'Eine Figur direkt vor einen gegnerischen Freibauern stellen, um ihn festzuhalten. Der Springer blockiert am besten.',
    },
    spaceAdvantage: {
      name: 'Raumvorteil',
      definition:
        'Mehr Felder beherrschen als die Gegenseite: Deren Figuren treten sich auf die Füße, deine können manövrieren.',
    },
    xRayAttack: {
      name: 'Röntgenangriff',
      definition:
        'Eine weitreichende Figur wirkt durch eine andere hindurch: Die Drohung besteht schon, bevor die Linie frei ist.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Brillant',
      description:
        'Ein korrektes Opfer: Du gibst Material, und die Stellung zahlt es reichlich zurück.',
    },
    great: {
      label: 'Einziger Zug',
      description: 'Der einzige Zug, der hielt: Alles andere gab einen Teil des Vorteils ab.',
    },
    best: {
      label: 'Bester Zug',
      description: 'Die erste Wahl der Engine.',
    },
    excellent: {
      label: 'Ausgezeichnet',
      description: 'So gut wie der beste, mit kaum spürbarem Abstand.',
    },
    good: {
      label: 'Guter Zug',
      description: 'Ein gesunder Zug, der fast nichts kostet.',
    },
    book: {
      label: 'Buchzug',
      description: 'Ein Zug der Eröffnungstheorie, seit Langem gespielt.',
    },
    forced: {
      label: 'Erzwungener Zug',
      description: 'Der einzige legale Zug: Es gab keine Wahl.',
    },
    inaccuracy: {
      label: 'Ungenauigkeit',
      description: 'Spielbar, aber schwächer: Ein Teil des Vorteils geht verloren.',
    },
    mistake: {
      label: 'Fehler',
      description: 'Ein klarer Fehler: Die Bewertung kippt spürbar.',
    },
    blunder: {
      label: 'Grober Fehler',
      description: 'Material verloren oder die Stellung mit einem Zug ruiniert.',
    },
    miss: {
      label: 'Verpasste Gelegenheit',
      description: 'Eine verpasste Chance: Ein Gewinn oder Matt war möglich.',
    },
  },

  bots: {
    novice: {
      devise: 'Darf ich das nehmen?',
      contre:
        'Lass ihm Material dort, wo du es im nächsten Zug zurückholst: Er beißt fast immer an. Und entwickle dich, während er einsammelt, denn genau das vergisst er.',
      lore1:
        'Die erste Schnitzerei der Reihe und die einzige, die nie überarbeitet wurde. Im Lindenholz sieht man noch die Spuren des Hohleisens, die Ohren sind zu groß für den Hals, und alles neigt sich nach vorn. Nichts wurde korrigiert: Aus diesem Ungleichgewicht kommt sein Drang nach vorn.',
      lore2:
        'Auf dem Brett ergibt das jemanden, der eine Figur sieht und sie nimmt. Nicht aus Gier, aus Vertrauen. Er hat noch nicht gelernt, dass eine Figur absichtlich dort stehen kann. Er ist der Gegner deiner ersten Partien und lernt zur selben Zeit wie du.',
      name: 'Pip',
      blurb: 'Lernt mit dir. Schnappt sich gern Figuren, auch wenn er es lassen sollte.',
    },
    prudent: {
      devise: 'Nach dir.',
      contre:
        'Gib ihm nicht die Tauschgeschäfte, auf die er wartet: Behalte deine Figuren, nimm Raum und eröffne eine zweite Front. Seine Festigkeit hält, solange er nur einen Ort verteidigen muss.',
      lore1:
        'Aus einem blaugrauen Granitblock gehauen, der den Winter draußen verbracht hatte; das Moos in den Vertiefungen blieb dran. Die am Hals vernieteten Eisenplatten haben nie einen Zweck erfüllt: So weit ist nie etwas gekommen.',
      lore2:
        'Er rochiert früh, tauscht, sooft man es anbietet, und lehnt alles ab, was nach Risiko aussieht. Gegen Bollwerk verliert man nicht durch eine Kombination, sondern aus Erschöpfung, nach vierzig Zügen Suche nach einer Lücke, die es nicht gab.',
      name: 'Bollwerk',
      blurb: 'Solide und geduldig. Rochiert früh, tauscht gern und geht kein Risiko ein.',
    },
    fonceur: {
      devise: 'Das sehen wir dann.',
      contre:
        'Weich nicht vor den vorrückenden Bauern zurück: Jeder vorgeschobene Bauer kommt nicht zum Verteidigen zurück. Tausche seine Angreifer, halte das Zentrum, und sein Sturm wird zu einer Reihe von Schwächen.',
      lore1:
        'Zu heiß gegossen, zu schnell abgekühlt. Die Bronze riss beim Erstarren, und noch immer dringt Licht durch die Risse. Das misslungene Stück blieb: Keines der späteren hatte diese Bewegung, die Ohren angelegt, die Nüstern gebläht, schon unterwegs.',
      lore2:
        'Er schiebt seine Bauern auf deinen König, ohne zu fragen, was er zurücklässt. Das klappt oft, weil ein schneller Angriff selten auf eine fertige Verteidigung trifft. Klappt es nicht, hat er gar keine Stellung mehr.',
      name: 'Glut',
      blurb:
        'Greift erst an und denkt danach. Schiebt Bauern auf deinen König, ohne zurückzuschauen.',
    },
    tacticien: {
      devise: 'Hast du gesehen, was du da stehen gelassen hast?',
      contre:
        'Eine Gewohnheit genügt: Schau nach jedem seiner Züge, was hängt und was worauf zielt. Er schafft die Risse nicht, er sammelt sie ein.',
      lore1:
        'Mattiertes Kristall mit sauberen Facetten. Ein einziger Riss läuft quer durch den Hals: Er entstand in der Form, war nicht geplant und ist das Erste, worauf man schaut.',
      lore2:
        'Er versucht nicht, seine Figuren besser zu stellen, er wartet. Eine ungedeckte Figur, zwei Figuren auf derselben Diagonale, ein König, der einmal zu oft gezogen hat: Er findet es, und zwar vor dir. Gegen eine gesunde Stellung hat er nichts Besonderes zu sagen; er lebt von der Unordnung.',
      name: 'Funke',
      blurb: 'Sieht überall Kombinationen. Lass eine Figur hängen, und du bereust es.',
    },
    positionnel: {
      devise: 'Keine Eile.',
      contre:
        'Lass ihn nicht in Ruhe aufräumen. Nimm früh Raum, schaffe ein Ungleichgewicht, während er sich noch entwickelt: In Stellungen, die sich nicht ordnen lassen, spielt er schlecht.',
      lore1:
        'Patiniertes Messing und dunkles Palisander, mit dem Lot ausgerichtet. Seitlich am Hals ist eine Windrose eingraviert; sie zeigt in eine Richtung, der nichts an der Skulptur folgt. Es ist ein Instrument, kein Reisender.',
      lore2:
        'Er wird dich nicht angreifen. Er verbessert eine Figur, dann noch eine, dann nimmt er ein Feld, dessen Nutzen du nicht gesehen hast. Dreißig Züge später suchst du einen Zug, und es gibt keinen.',
      name: 'Kompass',
      blurb:
        'Spielt langsam, verbessert eine Figur nach der anderen und erstickt dich, ohne dass du es merkst.',
    },
    gambiteur: {
      devise: 'Na los, nimm schon.',
      contre:
        'Du darfst annehmen, unter einer Bedingung: Gib das Material zurück, sobald es dich Tempi kostet. Ein Mehrbauer ist nichts wert gegen drei entwickelte Figuren und eine offene Linie zu deinem König.',
      lore1:
        'Rauchiges Harz, zweimal gegossen: Der Umriss verdoppelt sich, die Farbe verrutscht um ein Haar, und der Nacken löst sich in der Luft auf. Niemand konnte je genau sagen, wo das Objekt aufhört, auch das automatische Freistellen nicht.',
      lore2:
        'Er bietet in der Eröffnung einen Bauern an, manchmal eine Figur. Das ist keine Großzügigkeit: Er kauft offene Linien und zwei Tempi und weiß, was er damit anfängt. Ablehnen ist oft richtig. Selten tut man es.',
      name: 'Fata Morgana',
      blurb: 'Bietet in der Eröffnung Material, um Linien zu öffnen. Annahme auf eigene Gefahr.',
    },
    machine: {
      devise: 'Nichts hinzuzufügen.',
      contre:
        'Es gibt keine Stilschwäche zum Ausnutzen, und genau darum geht es: Senk die Stufe, wenn du gewinnen willst, lass sie oben, wenn du wissen willst, wo du stehst. Gegen Orakel zu verlieren sagt nichts über dich.',
      lore1:
        'Polierter Obsidian, keine Maserung, keine Werkzeugspur. Als Einzige der Reihe schaut sie geradeaus, und als Einzige ist sie streng symmetrisch: Aus keinem Winkel wirkt sie schmeichelhafter.',
      lore2:
        'Keine Vorlieben, keine schlechten Tage. Es spielt den besten Zug, den die Engine findet, nicht mehr und nicht weniger, gegen dich genauso gut wie gegen alle anderen. Die sechs anderen wurden gebremst, damit sie dir ein wenig ähneln. Dieses nicht.',
      name: 'Orakel',
      blurb: 'Kein Stil, keine Gnade. Immer der beste Zug. Viel Glück.',
    },
  },

  niveaux: {
    debutant: 'Anfänger',
    apprenti: 'Lehrling',
    club: 'Verein',
    confirme: 'Erfahren',
    fort: 'Stark',
    expert: 'Experte',
  },

  rangs: {
    poulain: 'Fohlen',
    cavale: 'Streitross',
    eclaireur: 'Späher',
    francTireur: 'Freischütze',
    stratege: 'Stratege',
    maitre: 'Meister des Rosses',
  },

  axes: {
    capture: {
      attire: 'Material schlagen',
      repousse: 'Schlagzüge auslassen',
    },
    check: {
      attire: 'Schach geben',
      repousse: 'Schachs vermeiden',
    },
    pawnPush: {
      attire: 'die Bauern vorrücken',
      repousse: 'die Bauern stehen lassen',
    },
    development: {
      attire: 'die Figuren entwickeln',
      repousse: 'die Entwicklung vernachlässigen',
    },
    sacrifice: {
      attire: 'Material opfern',
      repousse: 'jedes Opfer ablehnen',
    },
    quiet: {
      attire: 'ruhige Züge spielen',
      repousse: 'nie ruhig bleiben',
    },
  },

  arbitrage: {
    title: 'Schiedsrichter-Merkblatt',
    intro:
      'Situationen aus dem Turnier und was die FIDE-Schachregeln, Ausgabe 2023, dazu sagen. Die Turnierordnung kann Punkte genauer regeln: Sie hat Vorrang. Im Zweifel die Uhren anhalten und den Schiedsrichter rufen.',
    sections: 'Abschnitte',
    disclaimer:
      'Eine Zusammenfassung, nicht der amtliche Text: Es gelten die FIDE-Schachregeln in der aktuellen Fassung, und jede Ausschreibung kann eigene Bestimmungen hinzufügen.',
    paceSlow: 'Langsam',
    paceRapid: 'Schnellschach',
    paceBlitz: 'Blitz',
    'touche-joue': {
      titre: 'Berührt, geführt',
      p1: 'Eine absichtlich berührte Figur muss gezogen werden, wenn es die eigene ist, und geschlagen, wenn es eine gegnerische ist, sofern ein regelgemäßer Zug das erlaubt.',
      p2: 'Zum Zurechtrücken sagt man vor dem Berühren „j’adoube“, und nur, wenn man selbst am Zug ist.',
      p3: 'Ein Zug ist ausgeführt, wenn die Figur auf ihrem Feld losgelassen wurde, und abgeschlossen, wenn die Uhr gedrückt ist. Dazwischen gibt es kein Zurück.',
      p4: 'Zur Rochade berührt man zuerst den König oder König und Turm zugleich. Zuerst den Turm berührt: Mit ihm ist in diesem Zug keine Rochade mehr möglich, er muss ziehen.',
      p5: 'Man zieht mit einer Hand, und dieselbe Hand drückt die Uhr.',
    },
    'coup-illegal': {
      titre: 'Regelwidriger Zug',
      p1: 'König bleibt im Schach, Figur abseits ihrer Linie, unerlaubte Rochade, vergessene Umwandlung: Man kehrt zur Stellung davor zurück, und für das Berührte gilt „berührt, geführt“.',
      p2: 'Erster abgeschlossener regelwidriger Zug: zwei Minuten mehr für den Gegner. Zweiter desselben Spielers: Partie verloren, remis, wenn der Gegner nicht mattsetzen kann.',
      p3: 'Sobald es bemerkt wird, auch mehrere Züge später: Man kehrt zur Stellung davor zurück.',
      p4: 'Nur solange der Gegner seinen nächsten Zug noch nicht gemacht hat. Danach gilt der regelwidrige Zug, und die Partie geht weiter.',
      p5: 'Der König wird nie geschlagen: Ihn zu schlagen ist ein regelwidriger Zug, kein Sieg.',
      p6: 'Mit zwei Händen ziehen oder die Uhr drücken, ohne gezogen zu haben, wird wie ein regelwidriger Zug bestraft.',
    },
    pendule: {
      titre: 'Uhr und Zeitüberschreitung',
      p1: 'Zeit abgelaufen, Partie verloren, außer der Gegner kann mit keiner Folge regelgemäßer Züge mattsetzen: remis.',
      p2: 'Der Schiedsrichter stellt das Fallen des Blättchens fest und gibt es bekannt.',
      p3: 'Ohne Schiedsrichter an jedem Brett muss der Spieler die Zeitüberschreitung reklamieren; der Schiedsrichter weist nicht darauf hin.',
      p4: 'Beide Blättchen gefallen, Reihenfolge unbekannt: remis in der letzten Zeitperiode und immer im Schnell- oder Blitzschach.',
      p5: 'Man drückt die Uhr nicht vor dem Zug, lässt den Finger nicht darauf, hebt sie nicht hoch und schlägt nicht darauf.',
      p6: 'Um den Schiedsrichter zu rufen, hält man beide Uhren an. Kein anderer Grund erlaubt das.',
    },
    nulle: {
      titre: 'Remis: anbieten, beantragen, feststellen',
      p1: 'Remis bietet man nach dem eigenen Zug und vor dem Drücken der Uhr an. Der Gegner nimmt mündlich an oder lehnt durch einen Zug ab. Ständiges Anbieten stört und wird bestraft.',
      p2: 'Dreifache Wiederholung: dieselbe Stellung, derselbe Spieler am Zug, dieselben Rochade- und En-passant-Rechte, dreimal, nicht unbedingt hintereinander.',
      p3: 'Fünfzig Züge: fünfzig Züge jeder Seite ohne Schlagen und ohne Bauernzug.',
      p4: 'Zum Beantragen schreibt der Spieler am Zug den Zug auf, der die Stellung herbeiführt, spielt ihn nicht, hält die Uhren an und ruft den Schiedsrichter. Richtig: remis. Falsch: zwei Minuten für den Gegner, und der notierte Zug muss gespielt werden.',
      p5: 'Ohne Antrag erklärt der Schiedsrichter bei der fünften Wiederholung oder nach 75 Zügen ohne Schlagen und Bauernzug remis.',
      p6: 'Tote Stellung: Niemand kann mehr mattsetzen (König allein, König und Läufer, König und Springer). Die Partie ist sofort remis, auch wenn danach ein Blättchen fällt.',
      p7: 'Hier online: Dreifache Wiederholung und Fünfzig-Züge-Regel greifen automatisch, ohne Antrag. Bei Zeitablauf gilt die Ausnahme von Artikel 6.9: remis, wenn der Gegner nicht mehr mattsetzen konnte.',
    },
    'coups-speciaux': {
      titre: 'Rochade, Umwandlung, en passant',
      p1: 'Keine Rochade, wenn König oder Turm schon gezogen haben, der König im Schach steht oder über ein angegriffenes Feld zieht oder dort landet. Der Turm dagegen darf angegriffen sein oder ein angegriffenes Feld überqueren.',
      p2: 'Die Umwandlung ist Pflicht, die Figur frei wählbar, nicht unbedingt eine Dame. Die Wahl gilt, sobald die neue Figur das Feld berührt.',
      p3: 'Ein umgedrehter Turm ist ein Turm. Fehlt die gewünschte Figur, hält man die Uhren an und bittet den Schiedsrichter darum.',
      p4: 'En passant geht nur im Zug unmittelbar nach dem Doppelschritt des Bauern.',
    },
    notation: {
      titre: 'Partie mitschreiben',
      p1: 'Zug für Zug, leserlich und in algebraischer Notation, die eigenen und die gegnerischen. Den eigenen Zug vorher aufzuschreiben ist verboten, außer um Remis zu beantragen.',
      p2: 'Unter fünf Minuten Restzeit und ohne mindestens dreißig Sekunden Zugabe darf man aufhören mitzuschreiben. Nach der Zeitkontrolle ergänzt man das Formular.',
      p3: 'Keine Pflicht zum Mitschreiben.',
      p4: 'Das Partieformular gehört dem Veranstalter. Am Ende tragen beide das Ergebnis ein und unterschreiben.',
    },
    telephone: {
      titre: 'Telefone, Verlassen, Verhalten',
      p1: 'Telefone und alles, was kommuniziert: im Turnierbereich verboten. Die Turnierordnung kann ein ausgeschaltetes Gerät erlauben, in einer Tasche und außer Reichweite.',
      p2: 'Ein Telefon klingelt oder wird benutzt: Partie verloren, sofern keine mildere Strafe vorgesehen ist. Der Gegner gewinnt, oder remis, wenn er nicht mattsetzen kann.',
      p3: 'Wer am Zug ist, verlässt den Turniersaal nicht. Niemand verlässt den Turnierbereich ohne Erlaubnis des Schiedsrichters.',
      p4: 'Keine Notizen, keine Analyse im Saal, kein Rat von Dritten, nichts, was den Gegner stört. Dem Schiedsrichter nicht zu folgen ist schon ein Verstoß.',
    },
    resultat: {
      titre: 'Verspätung, Aufgabe, Ergebnis',
      p1: 'Verspätung: Es gilt die Wartezeit der Turnierordnung, bei der FIDE null als Vorgabe, in französischen Ordnungen oft dreißig Minuten oder eine Stunde. Danach kampflos verloren, sofern der Schiedsrichter nicht anders entscheidet.',
      p2: 'Matt beendet die Partie im Augenblick des Zuges, wenn er regelgemäß ist: Ein später fallendes Blättchen ändert nichts.',
      p3: 'Man gibt auf, indem man es sagt. Den König umlegen oder die Hand reichen ist kein Ergebnis: Man sagt es an und schreibt es dann auf.',
      p4: 'Die Strafen des Schiedsrichters, von leicht bis schwer: Verwarnung, Zeitgutschrift für den Gegner, Zeitabzug, Partieverlust, Ausschluss vom Turnier.',
    },
  },

  glossaire: {
    cadence: {
      name: 'Bedenkzeit',
      definition:
        'Die Zeit, die jede Seite hat. Man schreibt sie mit zwei Zahlen: **„3 | 2“ heißt 3 Minuten zu Beginn und 2 Sekunden zusätzlich auf deiner Uhr für jeden gespielten Zug**. Eine einzelne Zahl, „5 min“, heißt, dass nichts dazukommt: Fällt das Blättchen, ist die Partie verloren, sogar mit einer ganzen Dame mehr. Die Bedenkzeit bestimmt auch die Kategorie, und jede hat ihre eigene Wertung: Bullet unter 3 Minuten, Blitz bis 10, Schnellschach bis 60, darüber klassisch. Viel schneller besser wirst du, wenn du langsam spielst.',
    },
    increment: {
      name: 'Inkrement',
      definition:
        'Die Sekunden, die man pro Zug zurückbekommt, die zweite Zahl der Bedenkzeit. Sie haben einen klaren Zweck: nicht in gewonnener Stellung auf Zeit zu verlieren, weil für die offensichtlichen Züge am Ende ein paar Sekunden fehlen. Mit 2 Sekunden Inkrement gibt dir eine Partie von dreißig Zügen unterwegs eine Minute zurück.',
    },
    roque: {
      name: 'Rochade',
      definition:
        'Der einzige Zug, der zwei Figuren zugleich bewegt: Der König geht zwei Schritte auf einen Turm zu, der über ihn springt. Beide dürfen noch nicht gezogen haben, die Felder dazwischen müssen leer sein, und der König darf weder im Schach stehen noch über ein angegriffenes Feld ziehen. Kurz auf der Königsseite, lang auf der Damenseite.',
    },
    'prise-en-passant': {
      name: 'En passant',
      definition:
        'Zieht ein Bauer zwei Felder vor und landet neben einem gegnerischen Bauern, darf dieser ihn schlagen, als wäre er nur ein Feld gezogen. Das muss **sofort** geschehen, im allernächsten Zug, sonst verfällt das Recht. Keine Regel übersehen Anfänger öfter.',
    },
    promotion: {
      name: 'Umwandlung',
      definition:
        'Ein Bauer auf der letzten Reihe wird zwingend zu Dame, Turm, Läufer oder Springer, nach deiner Wahl und unabhängig von den schon geschlagenen Figuren. Fast alle nehmen die Dame; nur der Springer ist manchmal ebenfalls nützlich, weil er Züge macht, die eine Dame nicht kann.',
    },
    'echec-et-mat': {
      name: 'Schachmatt',
      definition:
        'Der König ist angegriffen, und kein legaler Zug hilft: Er kann nicht fliehen, den Angreifer nicht schlagen und nichts dazwischenziehen. Die Partie endet sofort. Es ist das einzige Ziel des Spiels, alles andere ist Mittel zum Zweck.',
    },
    pat: {
      name: 'Patt',
      definition:
        'Die Seite am Zug hat **keinen einzigen legalen Zug**, aber ihr König steht nicht im Schach. Die Partie ist remis, egal wie groß der Materialunterschied ist. Das ist die klassische Enttäuschung am Anfang, wenn man eine Dame mehr hat: Patt ist der Rettungsring der verlierenden Seite.',
    },
    'nulle-par-repetition': {
      name: 'Remis durch Wiederholung',
      definition:
        'Dieselbe Stellung mit derselben Seite am Zug und denselben Rochaderechten kommt dreimal vor: Die Partie ist remis. Oft entsteht es durch Dauerschach, wenn eine Seite endlos Schach gibt, weil sie sonst verlieren würde.',
    },
    'regle-des-cinquante': {
      name: 'Fünfzig-Züge-Regel',
      definition:
        'Fünfzig Züge auf jeder Seite ohne Schlagen und ohne Bauernzug: Die Partie ist remis. So dauert ein Endspiel, das niemand zu gewinnen weiß, nicht ewig.',
    },
    'valeur-des-pieces': {
      name: 'Figurenwerte',
      definition:
        'Der allgemeine Maßstab: Bauer 1, Springer und Läufer 3, Turm 5, Dame 9. Der König hat keinen Wert, denn man kann ihn nicht tauschen. Diese Zahlen sind eine nützliche Näherung, keine Wahrheit: Ein gut stehender Springer ist oft mehr wert als ein eingesperrter Turm.',
    },
    'paire-de-fous': {
      name: 'Läuferpaar',
      definition:
        'Beide Läufer zu haben, wenn die Gegenseite nur einen hat. Jeder Läufer sieht nur eine Feldfarbe, zusammen decken sie das ganze Brett ab. Der Vorteil gilt als etwa ein halber Bauer, in offener Stellung mehr.',
    },
    'mauvais-fou': {
      name: 'Schlechter Läufer',
      definition:
        'Ein Läufer, dessen eigene Bauern auf seiner Feldfarbe stehen. Er kommt nicht an ihnen vorbei: eine Figur, für drei Punkte gekauft, die jetzt einen wert ist. Im Endspiel macht ein falschfarbiger Läufer Stellungen mit Mehrbauern remis.',
    },
    qualite: {
      name: 'Die Qualität',
      definition:
        'Der Abstand zwischen einem Turm und einer Leichtfigur, etwa zwei Bauern. „Die Qualität gewinnen“ heißt, einen Turm für einen Läufer oder Springer zu nehmen. „Die Qualität opfern“ tut man absichtlich, für eine bessere Stellung.',
    },
    'pion-passe': {
      name: 'Freibauer',
      definition:
        'Ein Bauer, den kein gegnerischer Bauer mehr aufhalten kann, weder auf seiner Linie noch auf den beiden daneben. Er droht, Dame zu werden, und die Gegenseite muss ihn bewachen. Im Endspiel entscheidet oft er allein.',
    },
    'pions-doubles': {
      name: 'Doppelbauern',
      definition:
        'Zwei Bauern derselben Seite auf derselben Linie, entstanden durch Schlagen. Sie können sich nicht gegenseitig decken und kommen schlecht voran. Der Makel ist echt, aber selten entscheidend: Die offene Linie, die dazugehört, gleicht ihn oft aus.',
    },
    'pion-isole': {
      name: 'Isolierter Bauer',
      definition:
        'Ein Bauer ohne Nachbarn auf den angrenzenden Linien: Kein Bauer wird ihn je decken können. Im Endspiel eine Schwäche, aber Raum und Felder im Mittelspiel machen ihn zur Waffe für alle, die angreifen können.',
    },
    ouverture: {
      name: 'Eröffnung',
      definition:
        'Die ersten zehn bis fünfzehn Züge, in denen man eher drei Grundsätze anwendet als rechnet: Zentrum besetzen, Figuren entwickeln, König in Sicherheit bringen. Eröffnungen haben Namen, weil man sie seit Jahrhunderten studiert.',
    },
    developpement: {
      name: 'Entwicklung',
      definition:
        'Deine Figuren von den Ausgangsfeldern auf Felder bringen, auf denen sie etwas tun. Eine Figur, die hinten bleibt, zählt nicht, auch wenn sie auf dem Brett steht. Wer in der Eröffnung Zeit verliert, spielt mit drei Figuren gegen fünf.',
    },
    'milieu-de-partie': {
      name: 'Mittelspiel',
      definition:
        'Die Phase, in der die Theorie aufhört und du selbst Pläne finden musst. Hier passiert fast die ganze Taktik, und hier bringt dir am Anfang das Üben mit Aufgaben am meisten.',
    },
    finale: {
      name: 'Endspiel',
      definition:
        'Wenige Figuren sind übrig, und der König ist kein Ziel mehr, sondern eine starke Figur, die man ins Zentrum führt. Die Regeln des Mittelspiels kehren sich um: Genauigkeit ersetzt Initiative.',
    },
    transposition: {
      name: 'Zugumstellung',
      definition:
        'Eine bekannte Stellung über eine andere Zugfolge als üblich erreichen. Darum erkennt man eine Eröffnung an der erreichten Stellung, nie an der Reihenfolge der Züge.',
    },
    evaluation: {
      name: 'Bewertung',
      definition:
        'Die Note der Engine, gezählt in Bauern: +1.0 heißt „Weiß hat so viel wie einen Mehrbauern“. Positiv ist gut für Weiß, negativ für Schwarz. „M3“ kündigt Matt in drei an. Unter einem halben Bauern bedeutet der Abstand nichts.',
    },
    centipion: {
      name: 'Centibauer',
      definition:
        'Ein Hundertstel Bauer, die interne Einheit der Engines. Ein „durchschnittlicher Verlust von 40 Centibauern“ heißt, dass jeder Zug im Schnitt vier Zehntel Bauern gegenüber dem besten gekostet hat.',
    },
    precision: {
      name: 'Genauigkeit',
      definition:
        'Ein Prozentwert, der eine Partie zusammenfasst: wie nah die Züge an den besten waren. Er beruht auf den Gewinnchancen, nicht auf der reinen Bewertung: Ein verlorener Bauer zählt in gewonnener Stellung nicht so viel wie in ausgeglichener.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Die Wertung der Spielenden. Ein Sieg gegen Stärkere bringt viel, eine Niederlage gegen Schwächere kostet ebenso viel. Am Anfang liegt man etwa bei 400 bis 800, im Verein um 1600, Großmeister über 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Eine feinere Version von Elo, die auch die **Unsicherheit** über dein Niveau verfolgt. Nach langer Pause bewegt sich die Wertung schneller: Das System weiß, dass es dich weniger gut kennt. Sie wird hier verwendet.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Eine Lage, in der du ziehen musst, obwohl jeder Zug deine Stellung verschlechtert: Aussetzen wäre besser, aber die Regeln verbieten es. Im Endspiel häufig, oft ist es genau das Mittel zum Gewinn.',
    },
    initiative: {
      name: 'Initiative',
      definition:
        'Das Spiel bestimmen: die Gegenseite zwingen, auf deine Drohungen zu antworten, statt eigene aufzubauen. Man zählt sie nicht in Material, aber oft wird Material daraus.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Ein Zug als Zeiteinheit. „Ein Tempo gewinnen“ heißt, das eigene Spiel voranzubringen und die Gegenseite zu einem Zug zu zwingen, der ihres nicht voranbringt, zum Beispiel, indem du beim Entwickeln eine Figur angreifst.',
    },
  },

  paliers: {
    regles: {
      nom: 'Eine ganze Partie durchhalten',
      promesse:
        'Du weißt, wie die Figuren ziehen. Was dich Partien kostet, ist noch nicht die Strategie, sondern eine vergessene Regel oder eine gewonnene Partie, die du nicht zu Ende bringst.',
      leviers: {
        'les-trois-regles': {
          titre: 'Die drei Regeln, die alle vergessen',
          pourquoi:
            'Rochade, en passant und Umwandlung entscheiden auf diesem Niveau mehr Partien als alles andere zusammen. Wer ein Schlagen en passant für illegal hält, verliert einen Bauern und glaubt, der Gegner habe betrogen.',
        },
        'mater-avec-roi': {
          titre: 'Matt mit König und Turm',
          pourquoi:
            'Das Endspiel, das man am häufigsten erreicht, ohne es gewinnen zu können. Remis nach der Fünfzig-Züge-Regel trotz großem Vorteil: Das kommt vor, und zehn Minuten verhindern es.',
        },
        'mater-avec-la': {
          titre: 'Matt mit der Dame ohne Patt',
          pourquoi:
            'Patt ist die klassische Enttäuschung mit einer Mehrdame. Es gibt eine Methode dagegen, immer dieselbe.',
        },
        'combien-vaut-chaque': {
          titre: 'Was jede Figur wert ist',
          pourquoi:
            'Einen Turm gegen einen Springer zu tauschen, „weil es ein Tausch ist“, kostet zwei Bauern. Die Skala errät man nicht, man lernt sie einmal.',
        },
        'reconnaitre-un-mat': {
          titre: 'Matt in einem Zug erkennen',
          pourquoi:
            'Bevor du einen Plan suchst, musst du das Matt sehen, wenn es da ist. Es ist auch am schnellsten zu üben: fünfzig Stellungen, und das Auge macht es allein.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Keine Figuren mehr verschenken',
      promesse:
        'Du kommst durch eine Partie und kannst mattsetzen. Die meisten Punkte kostet jetzt nichts Feines: eine Figur auf einem angegriffenen Feld, und die Partie kippt.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Sehen, was hängt',
          pourquoi:
            'Auf dieser Stufe entscheidet meist eine ungedeckte Figur, keine Kombination. Es ist der eine Reflex, der mehrere Hundert Wertungspunkte bringt.',
        },
        'la-fourchette-de': {
          titre: 'Die Springergabel',
          pourquoi:
            'Die Züge des Springers sehen Anfänger am schlechtesten, und er bestraft am härtesten. Eine Gabel entscheidet hier jede dritte Partie.',
        },
        'les-quatre-mats': {
          titre: 'Die vier Matts, in die man läuft',
          pourquoi:
            'Schäfermatt, Narrenmatt, Légal, Shilling: Du erlebst alle in deinen ersten zehn Partien und weißt nicht, was geschehen ist. Wer sie kennt, pariert sie ohne Nachdenken.',
        },
        'le-mat-du': {
          titre: 'Das Grundreihenmatt',
          pourquoi:
            'Drei Bauern vor dem rochierten König und ein Turm auf der letzten Reihe. Das häufigste Mattbild auf jedem Niveau.',
        },
        'les-trois-principes': {
          titre: 'Die drei Eröffnungsprinzipien',
          pourquoi:
            'Keine Theorie: ein Bauer im Zentrum, die Figuren heraus, der König in Sicherheit. Drei Ideen genügen, um im zehnten Zug nie mehr verloren zu stehen.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Sehen, was der Gegner vorhat',
      promesse:
        'Du verschenkst keine Figuren mehr. Jetzt bremst dich, dass du auf deine Züge schaust und nicht auf seine: Teuer sind die Taktiken, die du nicht kommen sahst.',
      leviers: {
        'le-clouage': {
          titre: 'Die Fesselung',
          pourquoi:
            'Eine Figur vor dem König kann nicht mehr ziehen, und alle dürfen sie angreifen. Um 1000 Punkte erleidet man kein Motiv öfter, ohne es zu benennen.',
        },
        'l-attaque-a': {
          titre: 'Der Abzugsangriff',
          pourquoi:
            'Ein Zug, der die Linie einer anderen Figur öffnet: zwei Drohungen auf einmal. Nicht zu parieren, wenn man ihn nie gesehen hat.',
        },
        'le-memo-avant': {
          titre: 'Die Checkliste vor jedem Zug',
          pourquoi:
            'Vier Fragen, zehn Sekunden: Was hat sich geändert, was greift er an, was lasse ich hängen, hält mein Zug? Das ist der messbare Unterschied zwischen 1000 und 1300.',
        },
        'le-mat-en': {
          titre: 'Matt in zwei Zügen',
          pourquoi:
            'Zwei erzwungene Züge voraus. Die Übung lehrt das Rechnen und hilft auch in Stellungen ohne Matt.',
        },
        'les-quatre-erreurs': {
          titre: 'Die vier klassischen Eröffnungsfehler',
          pourquoi:
            'Die Dame zu früh, dieselbe Figur zweimal, Randbauern ziehen, die Rochade vergessen. Vier Gewohnheiten, und jede kostet ein Tempo pro Partie.',
        },
      },
    },
    'un-plan': {
      nom: 'Mit einem Plan spielen',
      promesse:
        'Du siehst die Taktik auf beiden Seiten. Das Problem liegt woanders: Gibt es nichts zu schlagen, weißt du nicht weiter und wartest auf einen Fehler.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Offene Linien',
          pourquoi:
            'Die erste Frage im ruhigen Mittelspiel: Wohin mit den Türmen? Die Antwort ist fast immer dieselbe und steht in der Bauernstruktur.',
        },
        'l-avant-poste': {
          titre: 'Der Vorposten',
          pourquoi:
            'Ein Springer auf einem Feld, das kein Bauer angreifen kann, ist mehr wert als ein schlecht stehender Turm. Die erste Positionsidee, die Partien wirklich verändert.',
        },
        'les-enjeux-de': {
          titre: 'Was deine Eröffnung will',
          pourquoi:
            'Zehn Züge Theorie nützen nichts, wenn du im elften nicht weißt, was du suchst. Der Plan passt in drei Sätze je Eröffnung.',
        },
        'eliminer-le-defenseur': {
          titre: 'Den Verteidiger beseitigen',
          pourquoi:
            'Taktik im Dienst eines Plans: Du nimmst die Figur weg, die alles zusammenhält, und die Stellung bricht von selbst ein.',
        },
        'la-securite-du': {
          titre: 'Königssicherheit auf beiden Seiten',
          pourquoi:
            'Wissen, wann man den König angreift und wann der eigene in Gefahr ist. Verfrühte Angriffe kosten mehr als verpasste.',
        },
      },
    },
    technique: {
      nom: 'Verwerten und standhalten',
      promesse:
        'Du spielst mit Plan und lässt dich nicht mehr überraschen. Es fehlt Technik: Gewinnstellungen, die remis enden, und Endspiele nach Gefühl.',
      leviers: {
        'l-opposition': {
          titre: 'Die Opposition',
          pourquoi:
            'Ohne diese Idee wird kein Bauernendspiel gewonnen oder gehalten. Man lernt sie in einer Lektion, und sie dient ein Leben lang.',
        },
        'la-regle-du': {
          titre: 'Die Quadratregel',
          pourquoi:
            'Auf einen Blick wissen, ob der König den Bauern einholt. Sie ersetzt eine Rechnung von sechs Zügen und irrt nie.',
        },
        'les-finales-objectif': {
          titre: 'Endspiele mit klarem Ziel',
          pourquoi:
            '3568 geordnete Stellungen mit genanntem Ziel (gewinnen oder remis halten) und einem Computer, der bestmöglich verteidigt. Das lohnendste Training auf dieser Stufe.',
        },
        'le-sacrifice-qui': {
          titre: 'Das berechenbare Opfer',
          pourquoi:
            'Um 1600 verpasst man weniger Opfer, als man schlechte spielt. Die Übung lehrt, vor dem Geben zu prüfen.',
        },
        'le-roi-devient': {
          titre: 'Der König wird zur Figur',
          pourquoi:
            'Im Endspiel greift der König an. Wer hier stehen bleibt, versteckt ihn aus Reflex und verliert mit jedem Zug Tempo.',
        },
      },
    },
    prophylaxie: {
      nom: 'Vorbeugen vor dem Vorgehen',
      promesse:
        'Du hast Technik und Pläne. Bis 2200 fehlt noch, gegen die Ideen des anderen zu spielen, nicht nur für deine, und nie wieder eine gewonnene Partie zu verlieren.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Spieße und Röntgenangriffe',
          pourquoi:
            'Motive, die auch auf hohem Niveau teuer bleiben, weil sie durch Figuren hindurch wirken und in Zeitnot schlecht geprüft werden.',
        },
        'le-zugzwang': {
          titre: 'Zugzwang',
          pourquoi:
            'In vielen Endspielen der einzige Weg zum Gewinn: Der Gegner muss ziehen, und jeder Zug verschlechtert alles. Man bereitet ihn vor, man findet ihn nicht.',
        },
        'relire-ses-propres': {
          titre: 'Die eigenen Partien nachlesen',
          pourquoi:
            'Hier bringen allgemeine Lektionen wenig: Was bleibt, ist persönlich und steht nur an einem Ort, in deinen Partien.',
        },
        'les-positions-ou': {
          titre: 'Stellungen, in denen alles gedeckt ist',
          pourquoi:
            'Positionsopfer und langfristiger Angriff: was bleibt, wenn es keine Taktik gibt. Dort holt man die Punkte über 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Nichts hängen lassen',
      consigne:
        'Geh vor jedem Zug deine Figuren durch: Welche sind angegriffen, und wovon? Zieh erst, wenn du die Antwort hast.',
      aRegarder:
        'Sobald der Kommentar von einer hängenden Figur spricht, deiner oder seiner, zeigt sich das Thema.',
    },
    fourchettes: {
      nom: 'Gabeln',
      consigne:
        'Such Felder, von denen ein Springer zwei Figuren zugleich erreicht, deine wie die gegnerischen. Auch Damen und Bauern geben Gabeln.',
      aRegarder:
        'Achte auf Figurenpaare auf gleichfarbigen Feldern, einen Springerzug voneinander entfernt.',
    },
    clouages: {
      nom: 'Fesselungen und Spieße',
      consigne:
        'Stell deine Schwerfiguren auf eine Linie mit den gegnerischen und stell deine nicht vor deinen König oder deine Dame.',
      aRegarder:
        'Die Diagonalen und Linien, auf denen König und Dame des Gegners stehen: Dort entstehen Fesselungen.',
    },
    couloir: {
      nom: 'Die Grundreihe',
      consigne:
        'Behalte beide Grundreihen im Blick: seine zum Eindringen, deine, um nicht eingesperrt zu werden. Früh ein Luftloch für den König.',
      aRegarder: 'Frag dich nach jedem Tausch von Schwerfiguren, wer die achte Reihe beherrscht.',
    },
    developpement: {
      nom: 'Alle Figuren entwickeln',
      consigne:
        'Ein Bauer ins Zentrum, dann mit jedem Zug eine neue Figur, bis alles draußen und der König sicher ist. Keine Figur zweimal.',
      aRegarder:
        'Zähl im zehnten Zug deine entwickelten Figuren. Acht sind hervorragend; bei vier bleibt es auch nächstes Mal bei diesem Thema.',
    },
    colonnes: {
      nom: 'Offene Linien',
      consigne:
        'Finde die Linie ohne Bauern und stell einen Turm darauf. Dann den zweiten dahinter, und dring auf die siebte Reihe ein.',
      aRegarder:
        'Die Bauernstruktur: Die offene Linie ist darin schon vorgezeichnet, zu rechnen gibt es nichts.',
    },
    'avant-poste': {
      nom: 'Der Vorposten',
      consigne:
        'Such ein vorgeschobenes Feld, das kein gegnerischer Bauer angreifen kann, und setz einen Springer darauf. Dort bleibt er bis zum Schluss.',
      aRegarder:
        'Die Felder vor den rückständigen Bauern des Gegners und die, die seine Struktur endgültig aufgegeben hat.',
    },
    'roi-expose': {
      nom: 'Den König angreifen',
      consigne:
        'Zähl vor dem Angriff Angreifer und Verteidiger. Drei gegen zwei reicht; zwei gegen drei klappt nie.',
      aRegarder: 'Sein Bauernschutz: Sobald sich ein Feld vor dem König öffnet, ist das Thema da.',
    },
    'pion-passe': {
      nom: 'Der Freibauer',
      consigne:
        'Bilde einen Freibauern, wo du die Mehrheit hast, schieb ihn vor und stell den Turm dahinter. Den gegnerischen blockiert ein Springer.',
      aRegarder:
        'Sobald die Damen weg sind, zähl die Bauern auf jedem Flügel: Die Mehrheit sagt, wo du spielst.',
    },
    'deux-faiblesses': {
      nom: 'Das Prinzip der zwei Schwächen',
      consigne:
        'Leg eine erste Schwäche fest und eröffne dann am anderen Ende eine zweite Front. Beides kann die Verteidigung nicht decken.',
      aRegarder:
        'Isolierte, doppelte und rückständige Bauern auf beiden Seiten: Das sind die Schwächen, die man festlegt.',
    },
  },

  positions: {
    roque: {
      legende:
        'Kurze Rochade von Weiß: Der König geht von e1 nach g1, und der Turm von h1 springt über ihn nach f1. Ein Zug, zwei Figuren.',
    },
    'prise-en-passant': {
      legende:
        'Der schwarze Bauer ist gerade zwei Felder vorgerückt, um am weißen Bauern vorbeizuschlüpfen. Der weiße schlägt ihn trotzdem und landet auf dem übersprungenen Feld, als wäre er nur eins gezogen.',
    },
    promotion: {
      legende:
        'Der Bauer erreicht die letzte Reihe und verwandelt sich. Fast immer in eine Dame, aber die Wahl ist frei, und manchmal gewinnt nur der Springer.',
    },
    'echec-et-mat': {
      legende:
        'Das Grundreihenmatt: Der schwarze König ist von eigenen Bauern eingesperrt, der Turm kommt auf die achte Reihe, und es gibt weder Flucht noch Blockade noch Schlagen.',
    },
    pat: {
      legende:
        'Schwarz ist am Zug und hat keinen einzigen legalen Zug, und doch steht der König nicht im Schach. Die Partie ist remis: Die weiße Dame hat sich selbst um den Sieg gebracht.',
    },
    'pion-passe': {
      legende:
        'Kein schwarzer Bauer kann ihn mehr aufhalten: nicht vor ihm, nicht auf den Nachbarlinien. Sein Weg zur Umwandlung ist frei, und das macht ihn im Endspiel so wertvoll.',
    },
    'pions-doubles': {
      legende:
        'Zwei Bauern auf derselben Linie: Der hintere wird den vorderen nie decken, und sie ziehen hintereinander her. Der übliche Preis für ein Schlagen zum Zentrum hin.',
    },
    'pion-isole': {
      legende:
        'Kein eigener Bauer auf den Nachbarlinien: Niemand wird ihn je decken können. Eine Figur muss es tun, und eine Figur, die verteidigt, tut nichts anderes.',
    },
    'mauvais-fou': {
      legende:
        'Der Läufer zieht auf den weißen Feldern, und seine eigenen Bauern stehen auf den weißen Feldern vor ihm. Er schaut durch die eigenen Gitterstäbe: Das halbe Brett versperren ihm die eigenen Leute.',
    },
    zugzwang: {
      legende:
        'Schwarz ist nicht wegen der Stellung verloren, sondern wegen des Zugzwangs: Jeder Königszug lässt den weißen Bauern durch. Aussetzen zu dürfen wäre die Rettung.',
    },
    'paire-de-fous': {
      legende:
        'Ein Läufer auf den weißen Feldern, einer auf den schwarzen: Zusammen entgeht ihnen kein Feld. Darum sind sie in offener Stellung mehr wert als Läufer und Springer.',
    },
    fork: {
      legende:
        'Eine Figur, zwei Ziele zugleich: Der Springer gibt dem König Schach und greift den Turm an. Der König muss reagieren, und im nächsten Zug fällt der Turm.',
    },
    pin: {
      legende:
        'Der Springer kann nicht mehr ziehen: Er würde den eigenen König entblößen. Er bleibt ungedeckt stehen, und du kannst ihn in Ruhe angreifen.',
    },
    skewer: {
      legende:
        'Die umgekehrte Fesselung: Die wertvolle Figur steht vorn, sie muss aus dem Schach gehen, und was sie dahinter schützte, wird geschlagen.',
    },
    discoveredAttack: {
      legende:
        'Der Springer tritt zur Seite und gibt den Turm frei, der Schach bietet. Dabei greift er die Dame an: Das Schach muss beantwortet werden, und niemand rettet die Dame.',
    },
    doubleCheck: {
      legende:
        'Zwei Figuren geben gleichzeitig Schach. Kein Schlagen und kein Dazwischenziehen beantwortet beide: Der König muss ziehen, koste es, was es wolle.',
    },
    smotheredMate: {
      legende:
        'Der König ist von eigenen Figuren eingesperrt, und der Springer, der einzige, der springt, setzt ihn in der Ecke matt. Nichts kann den Springer schlagen.',
    },
    backRankMate: {
      legende:
        'Die drei Bauern haben nie gezogen, und der König hat kein Luftloch: Der Turm kommt auf die Reihe, und die Partie ist aus. Das ist das häufigste Matt unter Anfängern.',
    },
    mateIn1: {
      legende:
        'Ein Zug, und es ist vorbei. Matts in eins zu suchen ist die Übung, mit der man am schnellsten die Felder sieht, die dem gegnerischen König fehlen.',
    },
    removingTheDefender: {
      legende:
        'Der schwarze Turm hielt die Grundreihe: Du tauschst ihn ab, der Springer schlägt zurück und verlässt das wichtige Feld, und der zweite Turm dringt ein. Man greift nicht das Ziel an, sondern das, was es bewacht.',
    },
    hangingPiece: {
      legende:
        'Der Läufer greift den Springer an, und niemand deckt ihn: Er wird umsonst geschlagen. Das ist das erste Motiv, nach dem man sucht, in jedem Zug, auf beiden Seiten.',
    },
    xRayAttack: {
      legende:
        'Die beiden Türme schauen sich auf der Linie an: Was zwischen sie gerät, wird von beiden Seiten angegriffen, und der Angriff geht durch die Figur „hindurch“.',
    },
    underPromotion: {
      legende:
        'Umwandlung in einen Springer statt in eine Dame: Hier gibt nur der Springer Schach. Selten, aber genau für solche Fälle lässt die Regel die Wahl.',
    },
    opposition: {
      legende:
        'Die Könige stehen sich mit einem Feld Abstand gegenüber, und Schwarz ist am Zug: Er muss ausweichen, und der weiße König rückt vor. Die Opposition hat, wer nicht ziehen muss.',
    },
    fianchetto: {
      legende:
        'Der Läufer steht auf der langen Diagonale, hinter seinem um ein Feld vorgerückten Bauern. Dort hält er die längste Linie des Brettes und bleibt beim rochierten König.',
    },
    outpost: {
      legende:
        'Ein Springer im gegnerischen Lager, von einem Bauern gedeckt, den kein Bauer vertreiben kann. Dort ist er weit mehr wert als ein schlecht stehender Turm.',
    },
    openFile: {
      legende:
        'Kein Bauer mehr auf der Linie: Der Turm sieht von einem Ende zum anderen. Dort gehören Türme hin, und oft führt da der Weg ins gegnerische Lager.',
    },
    seventhRank: {
      legende:
        'Der Turm steht auf der Reihe der gegnerischen Bauern: Er greift alle zugleich an und sperrt den König auf der Grundreihe ein. Ein Turm auf der siebten ist oft einen Bauern wert.',
    },
    protectedPassedPawn: {
      legende:
        'Ein Freibauer, den ein anderer Bauer deckt: Der gegnerische König kann ihn weder schlagen noch allein lassen. Das ist der entscheidendste Vorteil im Bauernendspiel.',
    },
    rookBehindPasser: {
      legende:
        'Der Turm schiebt seinen Bauern von hinten: Er gewinnt Reichweite, je weiter der Bauer kommt, während der gegnerische Turm sie verliert. Die Tarrasch-Regel, und sie stimmt.',
    },
    backwardPawn: {
      legende:
        'Der Bauer auf c3 ist hinter seinen Nachbarn zurückgeblieben und kann nicht vorrücken, ohne verloren zu gehen: Kein eigener Bauer wird ihn je decken. Das Feld davor ist ein geschenkter Vorposten.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Schachmatt',
      texte:
        'Der König ist angegriffen, und kein legaler Zug hilft: Er kann nicht fliehen, den Angreifer nicht schlagen und nichts dazwischenziehen. Die Partie endet sofort.',
      terme: 'Schachmatt',
    },
    stalemate: {
      titre: 'Patt',
      texte:
        'Die Seite am Zug hat **keinen einzigen legalen Zug**, aber ihr König steht nicht im Schach: Die Partie ist remis, egal wie groß der Materialunterschied ist. In deinen Statistiken lohnt sich der Blick auf diese Zeile: Ein Patt ist fast immer ein am Ende verschenkter Sieg, weil dem gegnerischen König kein Feld blieb.',
      terme: 'Patt',
    },
    resigned: {
      titre: 'Aufgabe',
      texte:
        'Jemand hat die Partie verloren gegeben und vor dem Matt beendet. Das ist unter Erfahrenen das häufigste Ende: In hoffnungsloser Stellung lernt niemand etwas aus den letzten zwanzig Zügen. **Zu früh aufzugeben ist dagegen eine teure Gewohnheit**: Viele „verlorene“ Stellungen rettet man noch gegen jemanden auf dem eigenen Niveau.',
    },
    timeout: {
      titre: 'Zeit abgelaufen',
      texte:
        'Das Blättchen ist gefallen. Die Partie ist sogar mit einer ganzen Dame mehr verloren, außer die Gegenseite hat nicht mehr genug zum Mattsetzen, dann ist sie remis. **Viele Niederlagen auf Zeit in derselben Spalte bedeuten eine zu kurze Bedenkzeit für deine Spielweise**, nicht fehlendes Tempo: Zeit gewinnt man nicht durch schnelleres Spielen, sondern durch weniger Zögern.',
      terme: 'Bedenkzeit',
    },
    draw: {
      titre: 'Remis',
      texte:
        'Niemand gewinnt: Einigung, dreimal dieselbe Stellung, fünfzig Züge ohne Schlagen und ohne Bauernzug oder zu wenig Material zum Mattsetzen. Jede Seite bekommt einen halben Punkt.',
      terme: 'Remis durch Wiederholung',
    },
    abandoned: {
      titre: 'Partie verlassen',
      texte:
        'Jemand hat die Partie verlassen, ohne sie zu beenden, und die Wartezeit lief ab. Das Ergebnis richtet sich nach der Stellung und den Spielregeln: **Es ist also nicht immer ein Sieg**, und darum zählt diese Zeile Partien und Siege getrennt.',
    },
    aborted: {
      titre: 'Abgebrochen',
      texte:
        'Die Partie endete, bevor sie richtig begonnen hatte: zu wenige Züge, um zu zählen. Sie berührt weder Wertung noch Ergebnis und steht nur der Vollständigkeit halber hier.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Unter 30 Sekunden für die ganze Partie. Das ist eher ein Geschicklichkeitsspiel als Schach: Man spielt nach erkannten Mustern und aus dem Handgelenk, nie nach Berechnung.',
      terme: 'Bedenkzeit',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Unter 3 Minuten pro Seite. Man rechnet nicht mehr, man erkennt: Diese Bedenkzeit belohnt das Üben mit Aufgaben am besten und eignet sich am schlechtesten, um eine Eröffnung zu lernen.',
      terme: 'Bedenkzeit',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        '3 bis 10 Minuten pro Seite. Genug für einen Plan, zu wenig, um ihn zu prüfen. Das ist online die meistgespielte Bedenkzeit, und nirgends liegen Wissen und Spiel weiter auseinander.',
      terme: 'Bedenkzeit',
    },
    rapid: {
      titre: 'Schnellschach',
      texte:
        '10 bis 60 Minuten pro Seite. Die erste Bedenkzeit, in der man eine Variante zu Ende rechnen kann. **Hier verbessert man sich am schnellsten**: Eine Partie enthält mehr durchdachte Entscheidungen als zehn Bullet-Partien.',
      terme: 'Bedenkzeit',
    },
    classical: {
      titre: 'Klassisch',
      texte:
        'Mehr als eine Stunde pro Seite. Die Bedenkzeit der Turniere am Brett: Man spielt wenige Partien, aber jede wird danach Zug für Zug analysiert.',
      terme: 'Bedenkzeit',
    },
    correspondence: {
      titre: 'Fernschach',
      texte:
        'Ein bis vierzehn Tage pro Zug. Du spielst zwischendurch und darfst die Figuren zum Ausprobieren bewegen: Kein Format lehrt Endspiele besser.',
      terme: 'Bedenkzeit',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Schlicht und modern.',
    },
    'pieces-rhos': {
      note: 'Flächige Farben, gemeinfrei.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Was hat der letzte Zug geändert?',
      comment:
        'Ein freies Feld, eine offene Linie, eine Figur, die jetzt etwas angreift, was sie vorher nicht angriff. Ein Zug bewirkt immer etwas – auch ein schlechter.',
    },
    'qu-est-ce-qu': {
      question: 'Was wird angegriffen?',
      comment:
        'Geh deine Figuren durch: Welche sind angegriffen, welche gedeckt, und wovon? Eine Figur, die zweimal angegriffen und einmal gedeckt ist, geht verloren.',
    },
    'qu-est-ce-que-mon': {
      question: 'Was lässt mein Zug ungedeckt?',
      comment:
        'Die Figur, die du ziehst, deckt nicht mehr, was sie gedeckt hat, und ihr neues Feld kann angegriffen sein. Dieser Fehler kostet unter 1200 die meisten Punkte.',
    },
    's-il-joue-le': {
      question: 'Hält es dem unangenehmsten Zug stand?',
      comment:
        'Nur ein Zug zu prüfen: der aggressivste, den es gibt. Ein Schach, ein Schlagen, eine Mattdrohung. Hält die Stellung dagegen, dann hält sie.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Besetze das Zentrum mit einem Bauern.',
      pourquoi:
        'Ein Bauer im Zentrum gewinnt Raum, öffnet Linien für deine Figuren und gibt ihnen doppelt so viele Felder wie einer am Brettrand.',
      sauf: 'Eröffnungen, die es aus der Ferne kontrollieren (Königsindisch, Sizilianisch), geben es absichtlich auf, um danach zuzuschlagen.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Bring die Springer vor den Läufern heraus.',
      pourquoi:
        'Ein Springer hat in den meisten Eröffnungen nur ein gutes Feld, ein Läufer drei oder vier. Man spielt zuerst, was man weiß, und hält sich die Wahl offen.',
      sauf: 'Systeme, in denen der Läufer zuerst herauskommt, sind genau dafür gebaut: London, Fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Zieh nicht ohne Grund zweimal mit derselben Figur.',
      pourquoi:
        'Jeder verlorene Zug ist ein verschenkter Zug. Acht Figuren in acht Zügen zu entwickeln heißt, das Mittelspiel mit einer ganzen Armee zu erreichen.',
      sauf: 'Greift ein gegnerischer Zug diese Figur an und ist der Rückzug das kleinere Übel, dann zieh sie zurück.',
    },
    'roque-tot-et-du': {
      regle: 'Rochiere früh und auf der richtigen Seite.',
      pourquoi:
        'Ein König im Zentrum ist das Ziel jeder geöffneten Linie. Die Rochade bringt in einem Zug den König in Sicherheit und den Turm ins Spiel.',
      sauf: 'Wenn die Gegenseite schon auf der anderen Seite rochiert hat und das Bauernrennen läuft, kann der König im Zentrum bleiben, um kein Ziel zu bieten.',
    },
    'ne-sors-pas-la': {
      regle: 'Bring die Dame nicht zu früh heraus.',
      pourquoi:
        'Sie ist neun Punkte wert: Alles, was sie angreift, gewinnt ein Tempo. Eine Dame, die im dritten Zug herauskommt, läuft die nächsten zehn davon.',
      sauf: 'Einige Eröffnungen bringen sie sofort heraus und stehen dazu: Skandinavisch etwa, wo sie sich mit einem Plan auf a5 niederlässt.',
    },
    'ne-pousse-pas-les': {
      regle: 'Zieh die Flügelbauern nicht vor, bevor du entwickelt bist.',
      pourquoi:
        'Ein Bauer, der vorrückt, kommt nicht zurück und lässt Felder hinter sich, die niemand mehr deckt.',
      sauf: 'Ein klarer Gewinn an Zeit oder Raum (h3 gegen eine Fesselung, a4 gegen die gegnerische Ausdehnung) ist den Zug wert.',
    },
    'connecte-tes-tours': {
      regle: 'Verbinde deine Türme.',
      pourquoi:
        'Wenn nichts mehr zwischen ihnen steht, ist die Entwicklung fertig: Das ist das Zeichen, dass du auf Gewinn spielen kannst.',
      sauf: 'Nichts oder fast nichts. Das ist der verlässlichste Grundsatz der Liste.',
    },
    'ne-cherche-pas-le': {
      regle: 'Such nicht nach dem Matt in vier.',
      pourquoi:
        'Das Schäfermatt und seine Verwandten verlieren gegen alle, die sie kennen, und dich kosten sie drei Entwicklungstempi.',
      sauf: 'Kennen musst du sie trotzdem, um sie abzuwehren: Dafür ist das Kapitel „Die Eröffnungsmatts“ da.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Verbessere deine schlechteste Figur.',
      pourquoi:
        'Wenn sich kein Plan aufdrängt, liefert die Frage „Welche meiner Figuren arbeitet am wenigsten?“ jedes Mal einen.',
      sauf: 'Gibt es eine Taktik, geht sie vor: Ein Plan wiegt keine gewonnene Figur auf, die liegen bleibt.',
    },
    'les-tours-vont-sur': {
      regle: 'Türme gehören auf offene Linien.',
      pourquoi:
        'Ein Turm ist seine fünf Punkte nur wert, wenn er weit sieht. Auf einer geschlossenen Linie starrt er auf den eigenen Bauern.',
      sauf: 'Eine halboffene Linie mit einem schwachen gegnerischen Bauern ist besser als eine offene, die nirgendwohin führt.',
    },
    'attaque-du-cote-ou': {
      regle: 'Greif auf der Seite an, auf der du mehr Raum hast.',
      pourquoi:
        'Raum zählt man in vorgerückten Bauern. Wer angreift, wo es eng ist, greift mit zwei Figuren gegen vier an.',
      sauf: 'Ein entblößter gegnerischer König rechtfertigt einen Angriff überall, sogar eins gegen drei.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Sichere das Zentrum, bevor du am Flügel angreifst.',
      pourquoi:
        'Ein Flügelangriff wird durch einen Zug im Zentrum widerlegt: Die Linien öffnen sich dort, wo dein König steht, und der Angriff kommt nicht mehr rechtzeitig.',
      sauf: 'Bei entgegengesetzten Rochaden läuft das Rennen, und das Zählen der Tempi ersetzt den Grundsatz.',
    },
    'n-echange-pas-sans': {
      regle: 'Tausche nicht, ohne zu wissen, was dir der Tausch lässt.',
      pourquoi:
        'Jeder Tausch vereinfacht, und Vereinfachung hilft der Seite mit mehr Material. Ist das die andere, kostet es dich.',
      sauf: 'Der Tausch der Figur, die deinen König angreift, ist fast immer gut, auch wenn du schlechter stehst.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Zwei Schwächen sind besser als eine.',
      pourquoi:
        'Eine Stellung fällt fast nie an einem einzigen Schwachpunkt: Schaffe einen zweiten am anderen Ende, und die Verteidigung kann nicht mehr beide decken.',
      sauf: 'Reicht die erste Schwäche, um sofort Material zu gewinnen, such nicht nach der zweiten.',
    },
    'regarde-le-coup-le': {
      regle: 'Schau dir den gemeinsten Zug an, bevor du deinen spielst.',
      pourquoi:
        'Das ist die Kurzfassung der Checkliste. Ein einziger geprüfter Zug, der aggressivste der Gegenseite, schließt fast alle Patzer aus.',
      sauf: 'Nichts. Hier gibt es keine Ausnahme.',
    },
    'quand-tu-as-gagne': {
      regle: 'Hast du Material gewonnen, vereinfache.',
      pourquoi:
        'Eine Mehrfigur auf leerem Brett entscheidet die Partie, dieselbe Figur geht in einer komplizierten Stellung in einem Zug verloren.',
      sauf: 'Vereinfache nicht in ein Endspiel, das von Natur aus remis ist: falschfarbiger Läufer, einzelner Randbauer.',
    },
    'active-ton-roi': {
      regle: 'Aktiviere deinen König.',
      pourquoi:
        'Ohne Damen wird der König zu einer starken, freien Figur. Wer ihn hinten lässt, spielt mit einer Figur weniger.',
      sauf: 'Solange Damen oder je zwei Türme auf dem Brett sind, ist der König ein Ziel.',
    },
    'la-tour-se-place': {
      regle: 'Der Turm gehört hinter den Freibauern.',
      pourquoi:
        'Dahinter gewinnt der Turm Raum, je weiter der Bauer vorrückt, ob deiner oder der gegnerische. Davor wird er zurückgedrängt.',
      sauf: 'Auf der siebten Reihe ist ein Turm, der Bauern frisst, oft besser als die Regel.',
    },
    'cree-un-pion-passe': {
      regle: 'Bilde einen Freibauern auf der Seite, auf der du die Mehrheit hast.',
      pourquoi:
        'Zwei Bauern gegen einen ergeben zwangsläufig einen Freibauern. Das ist der mechanischste Plan im ganzen Endspiel.',
      sauf: 'Liegt deine Mehrheit auf der Seite des gegnerischen Königs, entsteht nur ein Freibauer, den er sofort aufhält.',
    },
    'prends-l-opposition': {
      regle: 'Nimm die Opposition.',
      pourquoi:
        'Im Bauernendspiel gewinnt, wer die andere Seite zum Weichen zwingt. An der Opposition erkennst du es im Voraus.',
      sauf: 'Stellungen mit mehreren Bauern entscheidet zuerst das Zählen der Tempi, die Opposition klärt nur die einfachen Fälle.',
    },
    'compte-avant-de-courir': {
      regle: 'Zähle, bevor du losläufst.',
      pourquoi:
        'Die Quadratregel oder zwei Spalten Rechnen: In fünf Sekunden weißt du, ob der König den Bauern einholt. Das ist verlässlicher als jedes Gefühl.',
      sauf: 'Bauern, die sich gegenseitig im Weg stehen, zerstören das Quadrat: Dann musst du richtig rechnen.',
    },
    'ne-te-precipite-pas': {
      regle: 'Überstürze nichts.',
      pourquoi:
        'Ein gewonnenes Endspiel gewinnt man, indem man die Stellung Zug für Zug verbessert. Eile ist die häufigste Ursache für Remis in gewonnenen Stellungen.',
      sauf: 'Es gibt die Fünfzig-Züge-Regel: Bewegt sich nichts, muss irgendwann ein Bauer vor.',
    },
    'cherche-le-pat-quand': {
      regle: 'Such das Patt, wenn du verlierst.',
      pourquoi:
        'Es ist der Rettungsring für die Seite, die hinten liegt, und er wirkt umso besser, je sicherer sich die andere des Gewinns ist.',
      sauf: 'Spiel nicht auf Patt, wenn die Stellung noch zu halten ist: Man tauscht kein wahrscheinliches Remis gegen ein Wunder.',
    },
    'echange-les-pieces-pas': {
      regle: 'Tausche Figuren, keine Bauern.',
      pourquoi:
        'Mit einem Mehrbauern bringt dich jeder Figurentausch dem Gewinn näher, jeder Bauerntausch weiter weg.',
      sauf: 'Genau umgekehrt, wenn dir ein Bauer fehlt: Tausche Bauern und behalte die Figuren.',
    },
    'un-cavalier-veut-un': {
      regle: 'Ein Springer will einen Vorposten.',
      pourquoi:
        'Ein vorgeschobenes Feld, das kein Bauer angreifen kann und das einer von deinen deckt: Der Springer, der sich dort niederlässt, geht nicht mehr weg.',
      sauf: 'Ein Vorposten, der auf nichts Wichtiges schaut, ist nur ein hübsches Feld.',
    },
    'un-fou-veut-des': {
      regle: 'Ein Läufer will offene Diagonalen.',
      pourquoi:
        'Ihn hinzustellen kostet nichts, ihn zu befreien alles: Man bewegt die Bauern, nicht den Läufer.',
      sauf: 'Ein Läufer kann hinter seinen Bauern bleiben und sie halten, bis sich die Stellung öffnet.',
    },
    'la-paire-de-fous': {
      regle: 'Das Läuferpaar mag offene Stellungen.',
      pourquoi:
        'Zusammen decken sie beide Feldfarben ab: Der Vorteil ist etwa einen halben Bauern wert und zählt umso mehr, je offener die Stellung ist.',
      sauf: 'In einer blockierten Stellung ist ein guter Springer mehr wert als zwei Läufer, die nichts sehen.',
    },
    'ne-cree-pas-de': {
      regle: 'Schaffe keine Bauernschwäche ohne Ausgleich.',
      pourquoi:
        'Ein isolierter, doppelter oder rückständiger Bauer ist ein dauerhaftes Ziel: Er bewegt sich nicht mehr und muss bewacht werden.',
      sauf: 'Der Isolani gibt im Mittelspiel Raum und Felder. Er ist ein Endspielmakel, der mit Aktivität bezahlt wird.',
    },
    'les-cases-faibles-se': {
      regle: 'Schwache Felder nimmt man, man bedauert sie nicht.',
      pourquoi:
        'Ein Feld, das kein gegnerischer Bauer mehr deckt, besetzt man mit einer Figur, statt es zu bestaunen.',
      sauf: 'Wenn deine einzige aktive Figur ein schwaches Feld besetzt, kann sie dabei selbst passiv werden.',
    },
    'empeche-avant-de-faire': {
      regle: 'Verhindern kommt vor Handeln.',
      pourquoi:
        'Prophylaxe: sehen, was die Gegenseite will, und es unmöglich machen. Diese Fähigkeit trennt 1900 von 2200.',
      sauf: 'Wer zu viel verhindert, tut nichts. Du brauchst auch einen eigenen Plan.',
    },
    'le-pion-passe-protege': {
      regle: 'Der gedeckte Freibauer ist ein bleibender Vorteil.',
      pourquoi:
        'Man kann ihn nicht schlagen, man muss ihn bewachen, und er bindet für den Rest der Partie eine gegnerische Figur.',
      sauf: 'Allein gewinnt er nichts: Es braucht eine zweite Schwäche anderswo.',
    },
    'une-colonne-se-prend': {
      regle: 'Eine Linie erobert man mit zwei Türmen.',
      pourquoi:
        'Der erste Turm besetzt, der zweite verdoppelt. So wird aus einer offenen Linie ein Einbruch auf der siebten Reihe.',
      sauf: 'Beherrscht die Gegenseite das Einbruchsfeld, bringt das Verdoppeln nichts, bis du es ihr streitig machst.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Bauern kommen nicht zurück.',
      pourquoi:
        'Jeder Bauernzug ist endgültig. Darum erzählt eine Bauernstruktur den Rest der Partie besser als die Stellung der Figuren.',
      sauf: 'Nichts. Das ist eine Spielregel, kein Grundsatz.',
    },
    'bloque-le-pion-passe': {
      regle: 'Blockiere den gegnerischen Freibauern, am besten mit einem Springer.',
      pourquoi:
        'Ein blockierter Bauer wird keine Dame mehr, und der blockierende Springer behält seine ganze Aktivität, anders als ein Turm.',
      sauf: 'Kannst du ihn gewinnen statt blockieren, dann gewinne ihn.',
    },
    'un-roi-expose-change': {
      regle: 'Ein entblößter König ändert jede Rechnung.',
      pourquoi:
        'Gegen einen König ohne Schutz zählt Material weniger als die Zahl der Figuren, die auf ihn schauen. Es ist die einzige Lage, in der man aus dem Gefühl opfert.',
      sauf: 'Ein offener, aber gut verteidigter König hält sehr viel aus: Zähl Angreifer und Verteidiger, bevor du etwas hergibst.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Entgegengesetzte Rochaden wollen Bauern, keine Figuren.',
      pourquoi:
        'Greift jede Seite an ihrem Flügel an, kommen die Bauern, ohne den eigenen König zu schwächen. Die schnellere Seite gewinnt.',
      sauf: 'Ist der gegnerische Angriff schneller als deiner, musst du verteidigen, und das rechnet man Zug für Zug.',
    },
    'echange-le-fou-qui': {
      regle: 'Tausche den Läufer, der die Feldfarbe deckt, die du angreifst.',
      pourquoi:
        'Ist der Verteidiger der schwarzen Felder um den König weg, werden alle deine Figuren auf den schwarzen Feldern plötzlich nützlich.',
      sauf: 'Nicht zum Preis von zwei Tempi, wenn der Angriff ein Rennen ist.',
    },
    'quand-tu-ne-sais': {
      regle: 'Wenn du nicht weißt, was du tun sollst, schau auf die Bauern.',
      pourquoi:
        'Die Struktur sagt, wo man angreift, auf welcher Seite der Raum ist und welches Endspiel dich erwartet. Sie antwortet, wenn sonst nichts antwortet.',
      sauf: 'Nichts: Das ist der Reservegrundsatz, und er ist genau für den Fall da, dass die anderen schweigen.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Italienische Partie',
      alias: 'italienische partie, italienisch, italienische, giuoco piano',
      idee: 'Die direkteste Entwicklung, die es gibt: Bauer ins Zentrum, Springer, Läufer, und der Läufer schaut auf f7, das schwächste Feld, solange der schwarze König nicht rochiert hat.',
      structure:
        'Bauern e4 gegen e5, ein symmetrisches Zentrum, das geschlossen bleibt, bis jemand d4 oder d5 spielt. Alles entscheidet sich in dem Moment, in dem es sich öffnet.',
      planBlancs:
        'Rochieren, dann c3 und d4 für ein großes Bauernzentrum. Sonst die langsame Version: d3, Sbd2, Sf1-g3 und ein Bauernangriff am Königsflügel.',
      planNoirs:
        'Dasselbe gespiegelt, c6 und d5, oder aber ...Sf6 in Richtung Zweispringerspiel, das schärfer ist.',
      piege:
        'Spiel nie Dh5 in der Hoffnung auf das Schäfermatt: Schwarz wehrt ab und entwickelt sich dabei, und du brauchst drei Züge, um die Dame nach Hause zu bringen.',
    },
    espagnole: {
      nom: 'Spanische Partie',
      alias: 'spanische partie, spanisch, spanische, spanier, ruy lopez',
      idee: 'Den Verteidiger angreifen statt den Bauern: Der Läufer auf b5 schlägt e5 nicht, er neutralisiert den Springer, der ihn deckt.',
      structure:
        'Zentrum e4 gegen e5, von Weiß oft mit d3 und c3 wieder geschlossen. Diese Partien laufen lange ohne einen einzigen Bauerntausch.',
      planBlancs:
        'c3, d3, Sbd2, dann das Springermanöver nach f1 und g3 oder e3. Man gruppiert langsam um und greift danach am Königsflügel an.',
      planNoirs:
        'a6, um den Läufer zu vertreiben, dann d6, Le7, 0-0 und der Vorstoß ...b5, der am Damenflügel Raum gewinnt.',
      piege:
        'Die Arche Noah: Nach a6, b5 und c4 sperren die schwarzen Bauern den weißen Läufer auf b3 ein und gewinnen ihn glatt.',
    },
    'deux-cavaliers': {
      nom: 'Zweispringerspiel',
      alias: 'zweispringerspiel, zweispringerspiel im nachzuge, fegatello',
      idee: 'Schwarz ignoriert die Drohung gegen f7 und entwickelt sich. Eine Wette auf das Rechnen: Die Stellung wird sofort scharf.',
      structure:
        'Ein offenes Zentrum, sobald d4 oder d5 kommt. In den ersten zehn Zügen zählen Bauern weniger als Zeit.',
      planBlancs:
        'Sg5, um sofort auf f7 zu schlagen, oder das ruhige d4. Das erste führt zum Fegatello, das zweite zu einer normalen Partie.',
      planNoirs:
        'Nach Sg5 ist d5 die Antwort, und auf keinen Fall schlägt man auf d5 mit dem Springer zurück.',
      piege:
        'Das Fegatello: 4.Sg5 d5 5.exd5 Sxd5 verliert wegen 6.Sxf7 Kxf7 7.Df3+. Richtig ist 5…Sa5, das den Läufer vertreibt und alles behält.',
    },
    ecossaise: {
      nom: 'Schottische Partie',
      alias: 'schottische partie, schottisch, schottische',
      idee: 'Das Zentrum im dritten Zug öffnen, bevor Schwarz sich eingerichtet hat. Nichts auswendig zu lernen: Die Figuren kommen auf naheliegende Felder.',
      structure:
        'Das Zentrum öffnet sich sofort. Weiße und schwarze Bauern tauschen sich auf d4, übrig bleiben zwei Lager mit freien Figuren.',
      planBlancs:
        'Mit dem Springer auf d4 zurückschlagen, dann schnell entwickeln und die offenen Linien besetzen. Die Stellungen sind einfach, Fallen selten.',
      planNoirs:
        '...Lc5 oder ...Sf6, um den Springer auf d4 anzugreifen und dieselbe freie Entwicklung zu bekommen.',
      piege:
        'Spiel nach 4…Lc5 nicht automatisch Sxc6: Schwarz schlägt mit dxc6 zurück, und der Läufer auf c5 wird auf der Diagonale sehr stark.',
    },
    'gambit-roi': {
      nom: 'Königsgambit',
      alias: 'königsgambit',
      idee: 'Einen Bauern geben, um das ganze Zentrum zu nehmen und die f-Linie zum schwarzen König zu öffnen. Die romantischste aller Eröffnungen und die riskanteste.',
      structure:
        'Offene f-Linie für Weiß, ein Mehrbauer für Schwarz, und die Diagonale e1-h4 gefährlich entblößt.',
      planBlancs: 'Sf3, d4, Lc4 und Angriff auf der f-Linie, bevor Schwarz den Mehrbauern sichert.',
      planNoirs:
        'Den Bauern im richtigen Moment zurückgeben und auf den weißen König zielen: Das Feld g3 und die Diagonale nach e1 sind die Schwachpunkte.',
      piege:
        'Spiel nach 2.f4 exf4 nicht 3.Sf3 g5 4.h4, ohne zu wissen, wohin dein Turm geht: Die h-Linie öffnet sich in beide Richtungen.',
    },
    petroff: {
      nom: 'Russische Verteidigung',
      alias: 'russische verteidigung, russisch, russische, petrow',
      idee: 'Auf einen Angriff mit einem symmetrischen Angriff antworten. Die solideste Eröffnung gegen 1.e4 und die mit den meisten Remis.',
      structure:
        'Oft ein Tausch der Zentrumsbauern und eine fast symmetrische Stellung, in der der kleinste Vorteil auf einer einzigen Linie ausgespielt wird.',
      planBlancs:
        'Sxe5 und dann d4, oder das ruhige Sc3. Der Vorteil ist minimal, und es braucht viel Zeit, ihn zu verwerten.',
      planNoirs:
        'Nach 3.Sxe5 erst d6 spielen und den Springer vertreiben, bevor man auf e4 schlägt. Nie sofort 3…Sxe4.',
      piege:
        '3.Sxe5 Sxe4 verliert Material wegen 4.De2: Der schwarze Springer ist angegriffen, und die e-Linie wendet sich gegen ihn.',
    },
    philidor: {
      nom: 'Philidor-Verteidigung',
      alias: 'philidor, philidor-verteidigung',
      idee: 'e5 mit einem Bauern halten statt mit einer Figur. Solide und bewusst passiv: Später braucht es einen aktiven Plan.',
      structure:
        'Schwarze Bauern auf e5 und d6, die den Läufer auf f8 einsperren. Weiß hat mehr Raum, ohne etwas dafür zu geben.',
      planBlancs:
        'd4 zum Öffnen, Sc3, Lc4, und den Raum nutzen, während Schwarz den Läufer sortiert.',
      planNoirs:
        'Sf6, Le7, 0-0, dann ...c6 und ...d5 anstreben, um sich zu befreien. Ohne diesen Vorstoß bleibt die Stellung gedrückt.',
      piege:
        'Das Légal-Matt: Nach 3…d6 4.Lc4 Lg4 5.h3 Lh5 schenkt das Schlagen des Springers auf f3 ein Matt in drei. Fessle keinen Springer, den du nicht halten kannst.',
    },
    sicilienne: {
      nom: 'Sizilianische Verteidigung',
      alias: 'sizilianische verteidigung, sizilianisch, sizilianische, sizilianischen',
      idee: 'Vom ersten Zug an die Symmetrie ablehnen. Schwarz tauscht einen Flügelbauern gegen einen Zentrumsbauern und bekommt die c-Linie.',
      structure:
        'Nach dem Tausch auf d4 hat Weiß einen Bauern auf e4 und die d-Linie, Schwarz die offene c-Linie und eine Mehrheit im Zentrum.',
      planBlancs:
        'Angriff am Königsflügel: f4, g4 und oft die lange Rochade, um die Bauern vorzuwerfen. Das Rennen ist das Thema der Eröffnung.',
      planNoirs:
        'Die c-Linie zum weißen König, der Vorstoß ...b5 und ein Springer auf c4 oder d4. Zähl die Tempi, bevor du verteidigst.',
      piege:
        'Schlag den Bauern auf b2 nicht mit der Dame, ohne zu rechnen: Oft wird sie gefangen, und Weiß bekommt den Angriff für einen Bauern.',
    },
    najdorf: {
      nom: 'Sizilianische Najdorf-Variante',
      alias: 'najdorf, najdorf-variante',
      idee: 'Der Zug a6 vor allem anderen: Er nimmt den weißen Figuren das Feld b5 und bereitet ...b5 und ...e5 ohne Zugeständnis vor.',
      structure:
        'Ein offenes Zentrum, schwarze Bauern auf d6 und e6 oder e5 und ein dauerhaftes Loch auf d5, auf das Weiß zielt.',
      planBlancs:
        'Le3, f3, Dd2, lange Rochade, dann g4 und h4. Oder das klassische Lg5, das sofort angreift.',
      planNoirs:
        '...e5 oder ...e6, ...b5 und der Gegenangriff auf der c-Linie. Das Feld d5 verteidigt man mit Figuren, nicht mit Bauern.',
      piege:
        'Der Englische Angriff kommt schnell: Lässt du g4 und h4 tatenlos zu, fällt dein rochierter König in zehn Zügen.',
    },
    francaise: {
      nom: 'Französische Verteidigung',
      alias: 'französische verteidigung, französisch, französische, französischen',
      idee: '...d5 vorbereiten, um im nächsten Zug auf e4 zu schlagen, und einen bekannten Nachteil akzeptieren: Der Läufer auf c8 bleibt lange eingesperrt.',
      structure:
        'Eine Bauernkette e6-d5 gegen e4-d4, nach e5 oft blockiert. Weiß hat Raum am Königsflügel, Schwarz die c-Linie und die Basis d4 als Angriffsziel.',
      planBlancs:
        'e5 zum Schließen, dann Angriff auf den König: f4, Sf3 und die Figuren nach h5 und g5.',
      planNoirs:
        'Mit ...c5 auf die Basis der Kette schlagen und ein Feld für den Läufer auf c8 finden: b7 nach ...b6, oder a6.',
      piege:
        'Lass nach 2.d4 d5 3.Sc3 Sf6 4.e5 deinen Springer auf f6 nicht ohne Feld: Er landet auf d7, und das schwarze Spiel erstickt.',
    },
    'caro-kann': {
      nom: 'Caro-Kann-Verteidigung',
      alias: 'caro-kann, caro kann, caro-kann-verteidigung',
      idee: 'Französisch ohne den Makel: Man bereitet ...d5 mit dem Bauern c6 statt e6 vor, und der Läufer auf c8 behält seine Diagonale.',
      structure:
        'Oft wird ein schwarzer Bauer auf d5 gegen e4 getauscht, die Struktur ist gesund und ohne Schwächen. Die Endspiele sind gut für Schwarz.',
      planBlancs:
        'Die Vorstoßvariante heißt e5 und c4, die Abtauschvariante exd5 und ein Kampf um Raum. In beiden Fällen schnell spielen, damit Schwarz sich nicht festigt.',
      planNoirs:
        'Den Läufer auf c8 vor e6 nach f5 oder g4 bringen, sauber entwickeln und das Endspiel anstreben.',
      piege:
        'Antworte nach 2.d4 d5 3.exd5 cxd5 4.Ld3 nicht mit Lg4: f3 vertreibt den Läufer, und du verlierst das eben gewonnene Tempo.',
    },
    scandinave: {
      nom: 'Skandinavische Verteidigung',
      alias: 'skandinavische verteidigung, skandinavisch, skandinavische',
      idee: 'Den Zentrumsbauern sofort tauschen, um den Preis eines frühen Damenausflugs, den man in Kauf nimmt. Die am leichtesten zu lernende Verteidigung gegen 1.e4.',
      structure:
        'Ein weißer Bauer auf d4, kein schwarzer Bauer im Zentrum und eine aktive schwarze Dame auf a5 oder d6.',
      planBlancs:
        'Sc3 mit Tempogewinn gegen die Dame, dann d4, Sf3, Lc4 und Rochade: Der ganze Vorteil ist die schnellere Entwicklung.',
      planNoirs:
        'Die Dame nach a5 oder d6, wo sie nicht mehr gejagt wird, dann Sf6, c6, Lf5, e6 und Rochade. Der Plan ist in jeder Partie derselbe.',
      piege:
        'Die Dame nach 3.Sc3 zurück nach d8 verschenkt zwei Tempi. Und steht sie auf a5, pass auf Ld2 mit folgendem Sd5 auf.',
    },
    pirc: {
      nom: 'Pirc-Verteidigung',
      alias: 'pirc, pirc-verteidigung',
      idee: 'Weiß das ganze Zentrum nehmen lassen und dann mit ...e5 oder ...c5 darauf schlagen, wenn es zu groß geworden ist, um es zu halten.',
      structure:
        'Ein großes weißes Zentrum auf e4-d4, ein schwarzer Läufer auf g7 an der langen Diagonale und ein solider schwarzer König.',
      planBlancs:
        'f4 und der Österreichische Angriff, oder das ruhige Le2 und 0-0. Das Zentrum zu halten ist die einzige Pflicht.',
      planNoirs:
        'Lg7, 0-0, dann ...c5 oder ...e5, je nachdem, was Weiß gespielt hat. Der Läufer auf g7 muss am Ende d4 sehen.',
      piege:
        'Vergisst du, das Zentrum anzugreifen, spielt Weiß e5, und dein Läufer auf g7 starrt bis zum Schluss auf den eigenen Springer.',
    },
    alekhine: {
      nom: 'Aljechin-Verteidigung',
      alias: 'aljechin-verteidigung, aljechin, alekhine',
      idee: 'e5 provozieren, damit der weiße Bauer einen Vorstoß macht, den er verteidigen muss, und ihn dann mit ...d6 stören.',
      structure:
        'Sehr weit vorgerückte weiße Bauern, oft e5 und d4 oder sogar c4: viel Raum und ebenso viele Punkte, die gehalten werden müssen.',
      planBlancs:
        'Die vier Bauern e5, d4, c4 und f4, wenn du das Risiko magst, sonst Sf3, Le2 und eine ruhige Raumpartie.',
      planNoirs:
        '...d6 gegen e5, tauschen und die Felder nutzen, die die weißen Bauern hinter sich gelassen haben.',
      piege:
        'Der schwarze Springer wird am Anfang dreimal hintereinander verjagt: Zähl genau seine Rückzugsfelder, bevor du ihn losschickst.',
    },
    'gambit-dame': {
      nom: 'Damengambit',
      alias: 'damengambit',
      idee: 'Kein echtes Gambit: Schlägt Schwarz auf c4, holt sich Weiß den Bauern mit e3 oder Da4 zurück, wann es will.',
      structure:
        'Spannung im Zentrum zwischen c4 und d5. Alles hängt davon ab, wer zuerst schlägt und womit.',
      planBlancs:
        'Sc3, Sf3, Lg5, e3: Du entwickelst, hältst die Spannung, und der Minoritätsangriff am Damenflügel kommt später.',
      planNoirs:
        'd5 mit e6 oder c6 halten, oder auf c4 schlagen und das Zentrum gegen Entwicklung zurückgeben.',
      piege:
        'Die Elefantenfalle: Nach Lg5 Sbd7 verliert Sxd5 eine Figur wegen Sxd5 Lxd8 Lb4+. Schlag keinen „gefesselten“ Bauern, der gar nicht gefesselt ist.',
    },
    'gambit-dame-accepte': {
      nom: 'Angenommenes Damengambit',
      alias: 'angenommenes damengambit',
      idee: 'Das Zentrum sofort zurückgeben, um Zeit zu gewinnen und die Figuren aufzustellen. Schwarz behält den Bauern nicht, und darum geht es auch nicht.',
      structure:
        'Weiße Bauern auf e3-d4 gegen einen schwarzen Bauern irgendwo auf der c-Linie; Weiß hat ein bewegliches Zentrum, Schwarz die c-Linie.',
      planBlancs:
        'e3 oder e4, auf c4 zurückschlagen und im richtigen Moment d4-d5 vorstoßen. Der entstehende Isolani ist eine Waffe, kein Makel.',
      planNoirs:
        '...e6, ...c5 und ...Sc6 gegen d4. Der Läufer auf c8 kommt heraus, bevor er eingesperrt wird.',
      piege:
        'Versuch nicht, den Bauern auf c4 mit ...b5 zu behalten: Weiß spielt a4, und deine Struktur am Damenflügel bricht zusammen.',
    },
    slave: {
      nom: 'Slawische Verteidigung',
      alias: 'slawische verteidigung, slawisch, slawische',
      idee: 'd5 mit c6 statt mit e6 decken: Der Läufer auf c8 behält seinen Ausweg, und das ist der ganze Unterschied zum normalen Damengambit.',
      structure:
        'Sehr solide Bauern auf c6 und d5. Schwarz hat keine Schwächen, aber auch kein Spiel, bis ...dxc4 oder ...e6 kommt.',
      planBlancs: 'Sf3, Sc3, e3, dann Ld3 und 0-0; danach sucht man e4, um das Zentrum zu öffnen.',
      planNoirs:
        '...dxc4 mit folgendem ...Lf5 oder ...b5, oder der langsame Plan ...e6, ...Sbd7 und später ...dxc4.',
      piege:
        'Die Abtauschfalle: Nach 3…c6 4.cxd5 cxd5 ist die Stellung streng symmetrisch und gibt Weiß nichts. Tausch nur so, wenn du remis willst.',
    },
    londres: {
      nom: 'Londoner System',
      alias: 'londoner system, london',
      idee: 'Den Läufer vor e3 herausbringen, um ihn nicht einzusperren. Ein System: dieselben sechs Züge, egal was Schwarz spielt.',
      structure:
        'Weiße Bauern auf d4 und e3, ein schwarzer Bauer auf d5, ein geschlossenes Zentrum. Gespielt wird um das Feld e5 und am Königsflügel.',
      planBlancs:
        'e3, Ld3, Sbd2, c3, dann Se5 und ein langsamer Angriff auf den schwarzen König. Nichts auswendig zu lernen, alles zu verstehen.',
      planNoirs:
        'Mit ...Sbd7 und ...c5 um e5 kämpfen oder den Läufer auf f4 mit ...Ld6 tauschen. Ist dieser Läufer weg, verliert das System seinen Biss.',
      piege:
        'Spiel nicht Ld3, bevor der Läufer auf c8 herausgekommen ist: Schwarz antwortet Lf5 und tauscht deinen besten Angreifer.',
    },
    'nimzo-indienne': {
      nom: 'Nimzowitsch-Indische Verteidigung',
      alias: 'nimzowitsch-indische verteidigung, nimzoindisch, nimzo-indisch, nimzo',
      idee: 'Den Springer auf c3 fesseln, um e4 zu verhindern. Schwarz tauscht einen Läufer gegen einen Springer und bekommt die Kontrolle über die weißen Felder.',
      structure:
        'Oft weiße Doppelbauern auf der c-Linie nach ...Lxc3: eine Schwäche gegen das Läuferpaar. Die ganze Partie beginnt mit diesem Tausch.',
      planBlancs:
        'a3, um den Tausch zu erzwingen, oder Dc2, um die Doppelbauern zu vermeiden. Dann e4 um jeden Preis und das Läuferpaar in offener Stellung.',
      planNoirs:
        'e4 so lange wie möglich verhindern, die Doppelbauern auf der c-Linie festlegen und ...c5, ...d6, ...Sc6 spielen.',
      piege:
        'Gib den Läufer auf b4 nicht umsonst her: Geht er, ohne a3 provoziert oder die Bauern verdoppelt zu haben, hat Schwarz das Läuferpaar verschenkt.',
    },
    'est-indienne': {
      nom: 'Königsindische Verteidigung',
      alias: 'königsindische verteidigung, königsindisch, königsindische',
      idee: 'Weiß das ganze Zentrum nehmen lassen, hinter dem Läufer auf g7 rochieren und dann alles mit ...e5 sprengen.',
      structure:
        'Ein großes weißes Zentrum, eine Bauernkette und ein Kampf der Flügel: Weiß am Damenflügel, Schwarz am Königsflügel.',
      planBlancs:
        'e4, Le2, 0-0, dann d5 und der Vorstoß c5 am Damenflügel. Halt das Zentrum und sorg dich nicht zu früh um den schwarzen Angriff.',
      planNoirs:
        '...e5, dann ...f5, ...g4 und die Bauern gegen den weißen König. Die schärfste Eröffnung, die es gegen 1.d4 gibt.',
      piege:
        'Schließt sich das Zentrum mit d5 und du hast ...f5 nicht gespielt, fehlt deinem Angriff die Munition: Das Rennen ist verloren, bevor es beginnt.',
    },
    grunfeld: {
      nom: 'Grünfeld-Verteidigung',
      alias: 'grünfeld-verteidigung, grünfeld, grunfeld, grünfeld-indisch',
      idee: 'Das Zentrum angreifen, noch bevor man rochiert. Schwarz überlässt das Zentrum, um es mit Figuren anzugreifen: die hypermoderne Eröffnung schlechthin.',
      structure:
        'Ein großes weißes Bauernzentrum auf c3-d4-e4 gegen einen Läufer auf g7 und den Bauern ...c5. Alles hängt davon ab, wie fest dieses Zentrum ist.',
      planBlancs:
        'e4-d4-c3 aufbauen und vorrücken: Hält das Zentrum, erdrückt es. Le3, Sf3, Le2, 0-0.',
      planNoirs:
        '...Lg7, ...c5, ...Sc6 und Druck auf d4. Um den Läufer auf g7 dreht sich die ganze Partie.',
      piege:
        'Schlag den Bauern auf d4 nicht zu früh mit der Dame: Weiß gewinnt zwei Tempi, und dein König hat noch nicht rochiert.',
    },
    catalane: {
      nom: 'Katalanische Eröffnung',
      alias: 'katalanische eröffnung, katalanisch, katalanische',
      idee: 'Ein Läufer auf g2, der quer über das Brett auf d5 schaut. Langsamer Druck ohne Risiko, und ohne Plan sehr schwer zu begegnen.',
      structure:
        'Ein weißer Bauer auf d4, ein schwarzer Bauer auf d5, der oft auf c4 getauscht wird, und eine offene lange weiße Diagonale.',
      planBlancs:
        'Lg2, 0-0, Dc2 oder Da4, um c4 zurückzuholen, dann e4 oder Druck auf der c-Linie und gegen d5.',
      planNoirs:
        'c4 mit ...b5 und ...Lb7 halten, oder den Bauern zurückgeben und ...c5 spielen, um die Diagonale des eigenen Läufers zu öffnen.',
      piege:
        'Wer den Bauern auf c4 zurückgibt, ohne dafür ...c5 zu bekommen, hat als Schwarzer zwanzig Züge lang kein Spiel.',
    },
    hollandaise: {
      nom: 'Holländische Verteidigung',
      alias: 'holländische verteidigung, holländisch, holländische',
      idee: 'Vom ersten Zug an auf ...e5 spielen und einen Angriff am Königsflügel bekommen. Der Preis ist bekannt: Das Feld e6 und die Diagonale zum König sind geschwächt.',
      structure:
        'Schwarze Bauern auf f5 und e6 oder g6, ein geschlossenes Zentrum und eine f-Linie, die beiden Seiten dient.',
      planBlancs:
        'g3 und Lg2, um die weißen Felder zu nutzen, oder das Staunton-Gambit e4, um sofort zu öffnen.',
      planNoirs:
        '...Sf6, ...e6, ...Le7, 0-0, dann ...De8 und ...e5. Der Vorstoß e5 ist der ganze Sinn der Eröffnung.',
      piege:
        'Pass in den ersten Zügen auf Dh5+ und den Läufer auf g5 auf: Das Loch auf e6 und die Diagonale h5-e8 sind der Makel des ersten Zuges.',
    },
    anglaise: {
      nom: 'Englische Eröffnung',
      alias: 'englische eröffnung, englisch, englische',
      idee: 'Sizilianisch mit vertauschten Farben und einem Mehrtempo. Man bringt d5 unter Kontrolle, ohne einen einzigen Zentrumsbauern festzulegen.',
      structure:
        'Sehr vielfältig: Sie geht in fast alles über. Das ist ihre Stärke und der Grund, warum man sie eher als System denn nach Theorie spielt.',
      planBlancs:
        'Sc3, g3, Lg2, Sf3, 0-0, dann der Vorstoß d4 oder b4, je nachdem, was Schwarz aufgebaut hat.',
      planNoirs:
        '...e5 für die Symmetrie, ...Sf6 und ...e6, um ins Damengambit überzugehen, oder ...c5 für einen Kampf am Damenflügel.',
      piege:
        'Spiel d4 nicht zu früh: Der Übergang ins Damengambit nimmt der Eröffnung ihren Sinn und führt dich in die Theorie, die Englisch vermeiden wollte.',
    },
    reti: {
      nom: 'Réti-Eröffnung',
      alias: 'réti-eröffnung, reti-eröffnung, réti, reti',
      idee: 'Den Bauern auf d5 aus der Ferne angreifen, ohne einen einzigen Bauern ins Zentrum zu stellen. Das Zentrum nimmt man mit Figuren, nicht mit Bauern.',
      structure:
        'Zu Beginn kein weißer Bauer im Zentrum, ein Läufer auf g2 und dauerhafter Druck auf d5 und c6.',
      planBlancs:
        'g3, Lg2, 0-0, b3 und Lb2: zwei Läufer auf den langen Diagonalen, dann d4 oder e4, wenn die Stellung reif ist.',
      planNoirs:
        'd5 mit ...c6 und ...e6 halten, oder auf c4 schlagen und ...Lf5 spielen, um den Läufer vor dem Schließen herauszubringen.',
      piege:
        'Auf c4 zu schlagen und den Bauern behalten zu wollen kostet den Damenflügel: Weiß spielt a4, und die schwarze Struktur zerfällt.',
    },
  },

  lecons: {
    bases: {
      title: 'Die Grundlagen',
      description:
        'Das Brett, die sechs Figuren, die drei Sonderregeln. In einer Stunde kannst du eine ganze Partie spielen, ohne dich je zu fragen, ob ein Zug erlaubt ist.',
      echiquier: {
        title: 'Das Brett und seine Felder',
        summary:
          'Vierundsechzig Felder, und jedes hat einen Namen. Das ist die Sprache des Spiels.',
        e1: {
          say: 'Das ist ein Schachbrett. Vierundsechzig Felder, acht Linien und acht Reihen. Eine Regel vor allem anderen: Das Feld unten rechts muss immer hell sein.',
        },
        e2: {
          say: 'Die Linien tragen Buchstaben, von a bis h, von links an. Die Reihen tragen Zahlen, von 1 bis 8, von unten an.',
        },
        e3: {
          say: 'So hat jedes Feld einen Namen: den Buchstaben seiner Linie, dann die Zahl seiner Reihe. Hier ist e4, im Herzen des Bretts.',
        },
        e4: {
          say: 'Diese vier Zentralfelder — d4, d5, e4, e5 — sind die wichtigsten des Bretts. Eine Figur im Zentrum beherrscht viel mehr Felder als eine Figur in der Ecke. Merk es dir: Das ist die erste Regel der Strategie.',
        },
        e5: {
          say: 'Das ist die Grundstellung. Weiß unten, Schwarz oben. Ein kleiner Trick, damit es immer stimmt: Die Dame steht auf dem Feld ihrer Farbe. Weiße Dame auf hellem Feld, schwarze Dame auf dunklem.',
        },
      },
      tour: {
        title: 'Der Turm',
        summary: 'Er zieht geradeaus, so weit er will. Die einfachste Figur, und eine gefürchtete.',
        e1: {
          say: 'Der Turm zieht geradeaus: auf seiner Linie oder auf seiner Reihe. So weit er will, solange der Weg frei ist.',
        },
        e2: {
          say: 'Du bist dran. Bring den Turm ans obere Ende seiner Linie, nach d8.',
          instruction: 'Spiel den Turm nach d8',
          hint: 'Nimm den Turm und schieb ihn nach oben, bis d8.',
        },
        e3: {
          say: 'Der Turm springt nie über eine Figur. Hier versperrt ihm der schwarze Bauer auf g4 den Weg: Er kann bis g4 ziehen und ihn schlagen, aber nicht weiter.',
        },
        e4: {
          say: 'Schlag diesen Bauern. Um eine Figur zu schlagen, stellst du deine einfach an ihren Platz.',
          instruction: 'Schlag den Bauern auf g4',
          hint: 'Schieb den Turm von d4 nach g4, auf den Bauern.',
        },
        e5: {
          say: 'Genau. Der Turm ist fünf Bauern wert: eine schwere, wertvolle Figur. Er wird sehr stark, wenn sich im Endspiel die Linien öffnen.',
        },
      },
      fou: {
        title: 'Der Läufer',
        summary:
          'Er läuft auf den Diagonalen — und bleibt sein Leben lang auf Feldern einer Farbe.',
        e1: {
          say: 'Der Läufer zieht auf den Diagonalen, so weit er will. Auch er springt über nichts.',
        },
        e2: {
          say: 'Schau genau hin: Dieser Läufer steht auf einem dunklen Feld, und jedes Feld, das er erreicht, ist dunkel. Ein Läufer wechselt nie die Feldfarbe. In der ganzen Partie nicht ein Mal.',
        },
        e3: {
          say: 'Darum spricht man vom Läuferpaar: Mit beiden deckst du alle Felder des Bretts ab. Mit nur einem entgeht dir die Hälfte für immer.',
        },
        e4: {
          say: 'Du bist dran. Schlag den schwarzen Bauern auf f6.',
          instruction: 'Schlag den Bauern auf f6',
          hint: 'Folge der Diagonale nach rechts oben: d4, e5, f6.',
        },
        e5: {
          say: 'Der Läufer ist etwa drei Bauern wert, wie der Springer. In einer offenen Stellung mit wenigen Bauern im Zentrum ist er oft der stärkere von beiden.',
        },
      },
      dame: {
        title: 'Die Dame',
        summary: 'Turm und Läufer in einem. Die mächtigste Figur — und deshalb die verletzlichste.',
        e1: {
          say: 'Die Dame vereint Turm und Läufer: Geraden und Diagonalen, so weit sie will. Vom Zentrum aus beherrscht sie siebenundzwanzig Felder.',
        },
        e2: {
          say: 'Sie ist neun Bauern wert. Das ist enorm, und genau da liegt das Problem: Jede gegnerische Figur kann sie schlagen, und dann ist die Partie auf der Stelle verloren. Auf eine Dame muss man aufpassen.',
        },
        e3: {
          say: 'Dieser schwarze Turm auf d8 ist von niemandem gedeckt, und er steht auf der Linie deiner Dame. Schlag ihn.',
          instruction: 'Schlag den Turm auf d8',
          hint: 'Die Dame geht auf der d-Linie geradewegs nach oben.',
        },
        e4: {
          say: 'Ein sehr häufiger Anfängerfehler: die Dame in den ersten Zügen herauszubringen. Dann wird sie von weniger wertvollen Figuren gejagt, und du verlierst Zeit, um sie zu retten. Bring sie spät heraus.',
        },
      },
      cavalier: {
        title: 'Der Springer',
        summary: 'Der Einzige, der springt. Anfangs verwirrend, gezähmt gefürchtet.',
        e1: {
          say: 'Der Springer zieht in L-Form: zwei Felder in eine Richtung, dann eins im rechten Winkel. Von d4 aus erreicht er acht Felder.',
        },
        e2: {
          say: 'Der Trick, damit es immer stimmt: Der Springer wechselt jedes Mal die Feldfarbe. Von einem dunklen Feld geht er auf ein helles, und umgekehrt. Immer.',
        },
        e3: {
          say: 'Und vor allem: Er ist die einzige Figur, die über andere springt. Hier ist der Springer völlig eingemauert, und doch kommt er heraus. Schau.',
        },
        e4: {
          say: 'Du bist dran. Hol ihn aus dieser Mauer: Spiel den Springer nach c6, über die Bauern hinweg.',
          instruction: 'Spiel den Springer nach c6',
          hint: 'Zwei Felder nach oben, eins nach links. Der Springer kommt über alles hinweg.',
        },
        e5: {
          say: 'Der Springer ist drei Bauern wert. Er ist hervorragend in geschlossenen Stellungen voller Bauern, wo Läufer und Türme keine Luft bekommen.',
        },
      },
      pion: {
        title: 'Der Bauer',
        summary: 'Er zieht geradeaus, schlägt aber schräg. Und er geht nie zurück.',
        e1: {
          say: 'Der Bauer ist die seltsamste Figur. Er zieht ein Feld, geradeaus, und nie rückwärts. Ein vorgerückter Bauer kehrt nicht um.',
        },
        e2: {
          say: 'Eine Ausnahme: Von seinem Ausgangsfeld darf er zwei Felder auf einmal vorrücken. Nur einmal, bei seinem ersten Zug.',
        },
        e3: {
          say: 'Rück den Bauern zwei Felder vor, nach d4.',
          instruction: 'Spiel den Bauern nach d4',
          hint: 'Nimm den Bauern und stell ihn zwei Felder höher.',
        },
        e4: {
          say: 'Das verwirrt am Anfang alle: Der Bauer zieht geradeaus, aber er schlägt **schräg**. Diese beiden schwarzen Bauern sind in seiner Reichweite.',
        },
        e5: {
          say: 'Schau: Der weiße Bauer auf d2 kann auf c3 oder auf e3 schlagen, aber nicht eine Figur, die direkt vor ihm auf d3 steht. Die würde ihn einfach blockieren.',
        },
        e6: {
          say: 'Schlag einen der beiden Bauern.',
          instruction: 'Schlag schräg einen Bauern',
          hint: 'Der Bauer schlägt schräg, nur ein Feld weit.',
        },
        e7: {
          say: 'Der Bauer ist eins wert. Er ist die Maßeinheit des ganzen Spiels. Aber ein Bauer, der das andere Ende des Bretts erreicht, wird zur Dame — dazu kommen wir in zwei Lektionen.',
        },
      },
      roi: {
        title: 'Der König',
        summary: 'Er zieht nur ein Feld — aber die ganze Partie dreht sich um ihn.',
        e1: {
          say: 'Der König zieht nur ein Feld, aber in jede Richtung. Acht mögliche Felder vom Zentrum aus.',
        },
        e2: {
          say: 'Der König wird nie geschlagen. Wird er angegriffen, steht er im Schach, und das muss abgewehrt werden. Drei Wege: den König ziehen, den Angreifer schlagen oder eine Figur dazwischenstellen.',
        },
        e3: {
          say: 'Gibt es keine dieser drei Antworten, ist es Schachmatt: Die Partie ist vorbei. Das ist das einzige Ziel des Spiels.',
        },
        e4: {
          say: 'Eine letzte Regel: Zwei Könige dürfen sich nie berühren. Zwischen ihnen muss immer mindestens ein Feld liegen, sonst stünden sie sich gegenseitig im Schach.',
        },
      },
      roque: {
        title: 'Die Rochade',
        summary: 'Zwei Figuren in einem Zug: der einzige solche Zug im ganzen Spiel.',
        e1: {
          say: 'Die Rochade bringt den König in Sicherheit. Es ist der einzige Zug, bei dem sich zwei Figuren zugleich bewegen: der König und ein Turm.',
        },
        e2: {
          say: 'Kurze Rochade: Der König geht zwei Schritte auf den Turm zu, und der Turm springt über ihn und landet direkt neben ihm. Schau.',
        },
        e3: {
          say: 'Rochiere kurz. Nimm den König und stell ihn nach g1: Der Turm folgt von selbst.',
          instruction: 'Rochiere kurz',
          hint: 'Nimm den König auf e1 und stell ihn auf g1.',
        },
        e4: {
          say: 'Perfekt. Dein König steht jetzt hinter drei unberührten Bauern, und dein Turm ist aus seiner Ecke heraus. Zwei Probleme mit einem Zug gelöst.',
        },
        e5: {
          say: 'Vier Bedingungen für die Rochade. Der König hat noch nie gezogen. Der betreffende Turm hat noch nie gezogen. Die Felder dazwischen sind leer. Und der König steht nicht im Schach, überquert kein angegriffenes Feld und landet auf keinem.',
        },
        e6: {
          say: 'Es gibt auch die lange Rochade: Der König geht nach c1, der Turm von a1 kommt nach d1. Der König steht dann etwas weniger geschützt, aber der Turm wird früher aktiv.',
        },
      },
      'regles-speciales': {
        title: 'En passant und Umwandlung',
        summary: 'Die zwei Regeln, auf die niemand von allein kommt.',
        e1: {
          say: 'Das Schlagen en passant. Der schwarze Bauer ist gerade zwei Felder auf einmal vorgerückt, an deinem Bauern vorbei. Die Regel sagt: Du darfst ihn schlagen, als wäre er nur eins vorgerückt.',
        },
        e2: {
          say: 'Dein Bauer auf e5 schlägt also auf d6, und der schwarze Bauer verschwindet von d5. Probier es.',
          instruction: 'Schlag en passant: Spiel den Bauern nach d6',
          hint: 'Stell deinen Bauern von e5 auf d6, direkt hinter den schwarzen Bauern.',
        },
        e3: {
          say: 'Achtung: Dieses Schlagen ist nur **sofort** möglich. Spielst du etwas anderes, ist die Gelegenheit für immer vorbei.',
        },
        e4: {
          say: 'Jetzt die Umwandlung. Ein Bauer, der die letzte Reihe erreicht, wird zu einer anderen Figur. Du wählst: Dame, Turm, Läufer oder Springer.',
        },
        e5: {
          say: 'Rück den Bauern nach d8 vor und nimm eine Dame — das ist die Wahl in mehr als neunundneunzig Prozent der Fälle.',
          instruction: 'Wandle den Bauern in eine Dame um',
          hint: 'Rück den Bauern ein Feld vor und wähl dann im Menü die Dame.',
        },
        e6: {
          say: 'Ein Bauer, der eins wert ist, wird zu einer Figur, die neun wert ist. Darum zählt im Endspiel jeder Bauer so viel: Er ist eine künftige Dame.',
        },
      },
      'echec-mat-pat': {
        title: 'Schach, Matt und Patt',
        summary: 'Wie man gewinnt, und wie man den Sieg um Haaresbreite verpasst.',
        e1: {
          say: 'Ein Turm auf der Linie des gegnerischen Königs: Das ist Schach. Der schwarze König ist angegriffen und muss reagieren.',
        },
        e2: {
          say: 'Mit zwei Türmen kannst du das Matt erzwingen. Das ist die Treppentechnik: Der Turm auf h7 sperrt schon die siebte Reihe, es fehlt nur noch das Schach auf der letzten.',
        },
        e3: {
          say: 'Spiel den Turm nach a8: Er gibt Schach auf der letzten Reihe, und der andere Turm lässt den König nicht herunter.',
          instruction: 'Spiel den Turm nach a8',
          hint: 'Der Turm auf a1 geht ans obere Ende seiner Linie.',
        },
        e4: {
          say: 'Schachmatt. Der schwarze König ist angegriffen, er kann nicht auf die siebte Reihe fliehen, weil der andere Turm sie beherrscht, und er kann nichts schlagen und nichts dazwischenstellen. Die Partie ist vorbei.',
        },
        e5: {
          say: 'Und nun die Falle, die am Anfang alle zur Verzweiflung bringt: das Patt. Hier ist Schwarz am Zug. Der König steht **nicht** im Schach. Aber jedes Feld um ihn herum ist beherrscht, und Schwarz hat keine andere Figur.',
        },
        e6: {
          say: 'Kein legaler Zug und kein Schach: Das ist Patt, und die Partie ist remis. Weiß hatte eine ganze Dame mehr und hat nichts gewonnen. Merk dir gut: Wenn auf der anderen Seite fast nichts mehr steht, lass immer ein Feld frei.',
        },
      },
      valeurs: {
        title: 'Was jede Figur wert ist',
        summary: 'Eine einfache Skala, die dir bei jedem Abtausch sagt, ob er sich für dich lohnt.',
        e1: {
          say: 'Die allgemeine Skala. Der Bauer ist eins wert. Springer und Läufer sind drei wert. Der Turm ist fünf wert. Die Dame ist neun wert. Der König hat keinen Wert: Er steht über allem und wird nie getauscht.',
        },
        e2: {
          say: 'Wozu das gut ist? Um in einer Sekunde zu entscheiden, ob ein Tausch gut ist. Einen Springer für einen Turm geben heißt drei gegen fünf: hervorragend. Das nennt man die Qualität gewinnen.',
        },
        e3: {
          say: 'Aber diese Zahlen sind nur ein Ausgangspunkt. Ein gut stehender Springer im Zentrum ist mehr wert als ein Turm, der in der Ecke festsitzt. Und wenn du mattsetzen kannst, zählt das Material gar nicht mehr.',
        },
        e4: {
          say: 'Ein Beispiel: Weiß hat gerade einen Läufer gegeben, drei Punkte, für einen einzigen Bauern. Auf den ersten Blick absurd. Aber der schwarze König wird aus seinem Schutz gezerrt, und der folgende Angriff ist weit mehr als drei Punkte wert.',
        },
        e5: {
          say: 'Das ist die ganze Schönheit des Spiels: Material ist ein Kompass, kein Gesetz. Du wirst lernen, wann du ihm folgst und wann nicht.',
        },
      },
    },
    mats: {
      title: 'Mattsetzen können',
      description:
        'Eine Dame zu gewinnen nützt nichts, wenn du nicht abschließen kannst. Die fünf Techniken, die eine Partie beenden, vom Grundreihenmatt bis zu den zwei Läufern.',
      'mat-couloir': {
        title: 'Das Grundreihenmatt',
        summary: 'Das häufigste Matt von allen. Und das, in das man am leichtesten hineinläuft.',
        e1: {
          say: 'Schau dir den schwarzen König an. Er hat rochiert, er steht schön geschützt … nur versperren ihm seine eigenen Bauern jeden Ausweg. Er ist auf seiner Grundreihe eingesperrt.',
        },
        e2: {
          say: 'Ein Turm, der auf diese Reihe kommt, setzt sofort matt. Los.',
          instruction: 'Finde das Matt in einem Zug',
          hint: 'Der Turm geht ans obere Ende seiner Linie.',
        },
        e3: {
          say: 'Schachmatt. Der König kann nicht hinauf, er steht schon ganz oben, und nicht hinunter, seine Bauern besetzen die Felder. Das nennt man Grundreihenmatt.',
        },
        e4: {
          say: 'Das Gegenmittel kostet einen Zug: einen Bauern vorrücken und ein Fluchtfeld schaffen. Hier hat Schwarz h6 gespielt, und der König kann jetzt nach h7 entwischen.',
        },
        e5: {
          say: 'Mach es dir zur Gewohnheit, sobald deine Türme die Grundreihe verlassen: Gib deinem König Luft. Das rettet dir Partien, die du schon gewonnen hattest.',
        },
      },
      'mat-escalier': {
        title: 'Das Treppenmatt',
        summary: 'Zwei Türme, kein Rechnen: Die Technik wiederholt sich bis zum Matt.',
        e1: {
          say: 'Zwei Türme genügen, um einen einzelnen König mattzusetzen, sogar ohne Hilfe deines eigenen. Das Prinzip: Ein Turm drängt den König zurück, der andere lässt ihn nicht wieder her.',
        },
        e2: {
          say: 'Beginne mit einem Schach des Turms von a2 auf der siebten Reihe. Der schwarze König muss nach oben.',
          instruction: 'Spiel den Turm nach a7',
          hint: 'Der Turm auf a2 geht hinauf nach a7.',
        },
        e3: {
          say: 'Dem schwarzen König bleibt nur der Weg auf die achte Reihe. Der Turm auf a7 verbietet ihm jetzt den Weg zurück.',
        },
        e4: {
          say: 'Nun gibt der andere Turm Schach auf der achten Reihe. Das ist matt.',
          instruction: 'Spiel den Turm nach b8',
          hint: 'Der Turm auf b1 geht ganz nach oben.',
        },
        e5: {
          say: 'Das ist die Treppe: Die Türme steigen abwechselnd eine Stufe, der König weicht zurück, und am Ende ist er eingeklemmt. Kein Rechnen, nur die Methode. Kommt der König einem Turm zu nahe, schickst du ihn ans andere Ende seiner Reihe.',
        },
      },
      'mat-tour-roi': {
        title: 'Matt mit König und Turm',
        summary:
          'Das häufigste Endspiel. Ein Turm setzt nie allein matt: Auf den König kommt es an.',
        e1: {
          say: 'König und Turm gegen den einzelnen König. Ein Turm setzt nie von selbst matt: Versuch es, so lange du willst, immer fehlt ein Feld. Die Arbeit macht dein König, der Turm versetzt nur den letzten Schlag.',
        },
        e2: {
          say: 'Die Methode hat drei Etappen. Der Turm sperrt eine Reihe, damit der schwarze König nicht wieder herunterkommt. Dein König läuft zu ihm hinauf. Und wenn sich die beiden Könige gegenüberstehen, setzt der Turm matt.',
        },
        e3: {
          say: 'Das ist die Stellung, die du erkennen musst, und die einzige, die du dir merken musst. Die beiden Könige stehen sich gegenüber, ein Feld dazwischen. Dein König allein verbietet die drei Felder vor sich: d7, e7 und f7. Dem schwarzen König bleiben nur d8 und f8, auf seiner eigenen Reihe.',
        },
        e4: {
          say: 'Und ein Turm nimmt mit einem Zug eine ganze Reihe. Los.',
          instruction: 'Finde das Matt in einem Zug',
          hint: 'Der Turm geht ans obere Ende seiner Linie, so weit wie möglich weg vom schwarzen König.',
        },
        e5: {
          say: 'Schachmatt. Der Turm hält d8, e8 und f8; dein König hält d7, e7 und f7. Sechs Felder zu zweit, und keines mehr ist nötig.',
        },
        e6: {
          say: 'Der erste Fehler, und mit Abstand der häufigste: zu früh Schach geben. Hier stehen sich die Könige nicht gegenüber, sie stehen versetzt. Der Turm auf h8 gäbe zwar Schach, aber der schwarze König liefe nach c7, und alles ginge von vorn los.',
        },
        e7: {
          say: 'Gib dieses Schach also nicht. Bring erst deinen König in Position, dann setz matt. Ein Schach ohne Matt bringt in diesem Endspiel nichts: Es schenkt dem gegnerischen König nur die Freiheit zurück.',
        },
        e8: {
          say: 'Der zweite Fehler, und er kostet die ganze Partie: den Turm direkt neben den König stellen. Schau. Der schwarze König steht nicht im Schach, und er hat keinen Zug. Das ist Patt. Remis, mit einem ganzen Turm mehr.',
        },
        e9: {
          say: 'Daher die Regel: Der Turm setzt von der anderen Seite des Bretts matt, nie neben dem König. Weit weg ist er unantastbar und hält die ganze Reihe. Zu nah wird er geschlagen oder es ist remis.',
        },
      },
      'mat-dame-roi': {
        title: 'Matt mit der Dame',
        summary:
          'Das häufigste Endspiel nach einer Umwandlung. Das musst du ganz sicher beherrschen.',
        e1: {
          say: 'König und Dame gegen den einzelnen König. Die Methode: Mit der Dame machst du den Käfig um den gegnerischen König immer kleiner, dann holst du deinen eigenen König für den letzten Schlag heran.',
        },
        e2: {
          say: 'Ein Trick, um das Feld zu finden, und sein Name führt in die Irre: **der Springersprung**. Hier ist kein Springer; gemeint ist die **Form des Zugs**, das L. Die acht markierten Felder liegen einen Springersprung vom schwarzen König entfernt. Eine Dame auf einem davon nimmt ihm fast alles, ohne ihn je ganz einzusperren: So vermeidest du das Patt.',
        },
        e3: {
          say: 'Von diesen acht Feldern erreicht deine Dame auf d1 nur vier: d3, f3, g4 und d7. Nimm **d3**, zwei Felder geradeaus vor ihr.',
          instruction: 'Spiel die Dame nach d3',
          hint: 'Die Dame geht auf ihrer Linie zwei Felder nach oben: von d1 nach d3.',
        },
        e4: {
          say: 'Schau dir das Ergebnis an: Der schwarze König hatte acht Felder, jetzt hat er nur noch drei: e6, f6 und f4. Und er steht nicht im Schach, aber es ist kein Patt. Das wiederholst du bei jedem seiner Züge, und der Käfig schließt sich von selbst.',
        },
        e5: {
          say: 'Vorsicht, Falle: Hier steht die Dame auf f2 direkt am schwarzen König, aber Schwarz ist am Zug und hat keinen einzigen. Patt. Remis. Eine ganze Dame mehr, und kein Sieg.',
        },
        e6: {
          say: 'Die goldene Regel: Stell deine Dame nie neben den gegnerischen König, wenn dein eigener König sie nicht deckt. Hol ihn erst heran, danach setzt du matt.',
        },
      },
      'mat-deux-fous': {
        title: 'Matt mit den zwei Läufern',
        summary:
          'Zwei Läufer nebeneinander bilden eine Wand, durch die kein König kommt. Man muss sie nur sehen.',
        e1: {
          say: 'Zwei Läufer setzen einen einzelnen König matt, und sie sind das einzige Paar Leichtfiguren, das es immer schafft. Das Prinzip: Jeder sieht nur eine Feldfarbe, aber zusammen sehen sie alles.',
        },
        e2: {
          say: 'Das Matt gelingt nur in einer Ecke oder direkt am Rand. Hier steht der schwarze König schon auf h8, und dein König auf g6 verbietet ihm g7 und h7. Ihm bleibt ein Feld: g8.',
        },
        e3: {
          say: 'Und dieses Feld bewacht schon dein Läufer auf c4, vom anderen Ende seiner Diagonale. Der schwarze König ist also eingesperrt, ohne im Schach zu stehen. Es fehlt nur noch das Schach.',
        },
        e4: {
          say: 'Dein zweiter Läufer, der schwarzfeldrige, muss nur auf die lange Diagonale kommen, um h8 zu treffen.',
          instruction: 'Spiel den Läufer nach c3',
          hint: 'Der Läufer auf d2 geht auf der Diagonale ein Feld weiter, nach c3.',
        },
        e5: {
          say: 'Schachmatt. Da ist die Wand: Ein Läufer gibt Schach auf einer Diagonale, der andere deckt das Fluchtfeld auf der Nachbardiagonale, und dein König hält die zwei übrigen Felder. Alle drei Figuren sind unverzichtbar.',
        },
        e6: {
          say: 'Die Technik in einem Satz: Stell deine beiden Läufer nebeneinander, sie bilden eine Sperre, die der König nicht überquert, und schieb die Sperre dann an den Rand, mit deinem König dahinter. Trenne die Läufer nie — das ist das ganze Geheimnis.',
        },
      },
      'mat-etouffe': {
        title: 'Das erstickte Matt',
        summary:
          'Ein Springer setzt einen König matt, den seine eigenen Figuren eingesperrt haben. Das schönste Matt des Spiels.',
        e1: {
          say: 'Schau dir den schwarzen König an. Er hat rochiert, er ist in Sicherheit, und er ist eingesperrt — von seinem eigenen Turm auf g8 und seinen eigenen Bauern auf g7 und h7. Er hat kein einziges freies Feld.',
        },
        e2: {
          say: 'Gegen so einen König zählt nur der Springer. Einen Turm oder eine Dame kann man schlagen oder mit einer Figur dazwischen abblocken. Einen Springer nicht: Er springt, und sein Schach lässt sich nie abblocken.',
        },
        e3: {
          say: 'Der Springer springt nach f7. Von dort trifft er h8, und nichts kann ihn schlagen oder dazwischentreten.',
          instruction: 'Spiel den Springer nach f7',
          hint: 'Der Springer auf g5 macht ein L nach f7.',
        },
        e4: {
          say: 'Schachmatt mit einem Springer und sonst nichts. Das nennt man ersticktes Matt: Der König erstickt an seinen eigenen Verteidigern.',
        },
        e5: {
          say: 'Nun die berühmte Fassung, und hier fehlt etwas. Die Bauern sperren den König immer noch ein, aber der Turm steht auf f8: Das Feld g8 ist frei. Der Springer auf f7 gäbe nur Schach.',
        },
        e6: {
          say: 'g8 muss also blockiert werden, und die einzige Figur, die dorthin kann, ist deine Dame. Wir werden sie dort opfern.',
        },
        e7: {
          say: 'Die Dame geht nach g8 und lässt sich schlagen. Sie ist nicht verschenkt: Dein Springer auf h6 bewacht g8, der König kann sie also nicht nehmen. Nur der Turm kann es.',
          instruction: 'Spiel die Dame nach g8',
          hint: 'Die Dame auf b3 läuft die Diagonale entlang bis g8.',
        },
        e8: {
          say: 'Der Turm musste schlagen, das war sein einziger legaler Zug. Und dabei ist er genau auf dem Feld gelandet, über das sein König hätte entkommen können.',
        },
        e9: {
          say: 'Schwarz hat den Käfig selbst geschlossen. Mach Schluss.',
          instruction: 'Finde das Matt',
          hint: 'Der Springer auf h6 springt nach f7.',
        },
        e10: {
          say: 'Eine Dame für ein Matt. Das heißt Philidors Vermächtnis und ist die älteste überlieferte Kombination des Spiels. Den Reflex solltest du behalten: Hat ein gegnerischer König rochiert und kein Fluchtfeld, such einen Springer.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Die Eröffnungsmatts',
      description:
        'Die Matts, die in den ersten zehn Zügen fallen. Jedes mit seinen Varianten: die Folge, die mattsetzt, die Antworten, die sie widerlegen, und der Preis, wenn du es umsonst versucht hast.',
      'mat-imbecile': {
        title: 'Das Narrenmatt',
        summary:
          'Zwei Züge. Das schnellste Matt, das es gibt, und das, das du vermeiden können musst.',
        opening: 'Barnes-Eröffnung',
        risk: 'Nichts',
        theme: 'Die Diagonale e1-h4',
        caution:
          'Niemand wird es dir schenken: Es braucht zwei absurde Züge hintereinander. In dieser Lektion geht es darum, es nie zu erleiden, nicht darum, es zu versuchen.',
        e1: {
          say: 'Das schnellste Matt im Spiel dauert zwei Züge. Du wirst es wahrscheinlich nie geben, denn die Gegenseite muss mitspielen, aber es zeigt dir die gefährlichste Diagonale des Bretts.',
        },
        e2: {
          say: 'Weiß hat den f-Bauern vorgezogen. Sieh, was das gerade geöffnet hat: eine Diagonale, die bei h4 beginnt und über g3 und f2 direkt auf den weißen König zuläuft.',
        },
        e3: {
          say: 'Du hast Schwarz. Antworte e5, ein ganz normaler Zug: Er besetzt das Zentrum und befreit deine Dame auf genau dieser Diagonale.',
          instruction: 'Spiele den Bauern nach e5',
          hint: 'Der Bauer auf e7 zieht zwei Felder vor.',
        },
        e4: {
          say: 'Und Weiß zieht den g-Bauern vor. Das ist der zweite fatale Zug: g3 wird von niemandem mehr gedeckt, f2 ist leer, und die Diagonale steht von h4 bis zum weißen König weit offen.',
        },
        e5: {
          say: 'Du bist dran. Deine Dame muss nur die Diagonale hinunterlaufen.',
          instruction: 'Finde das Matt',
          hint: 'Die Dame auf d8 läuft die Diagonale hinunter: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Schachmatt in zwei Zügen. Der weiße König ist angegriffen und kann nichts tun: f2 ist das einzige freie Feld um ihn herum, und deine Dame beherrscht es. Nichts kann auf g3 oder f2 dazwischenziehen, und nichts erreicht deine Dame.',
        },
        e7: {
          say: 'Die Varianten ändern nichts. Erst f3 und dann g4, erst f4 und dann g4 oder erst g4 und dann f3: Das Matt ist dasselbe. Es zählt nicht die Reihenfolge, sondern das Ergebnis: f- und g-Bauer weg, und niemand mehr auf der Diagonale des Königs.',
        },
        e8: {
          say: 'Jetzt dreh das Brett um, denn da zahlt sich die Lektion aus. Du hast Weiß, und Schwarz hat gerade f6 und dann g5 gespielt. Genau derselbe Fehler, einen Zug später.',
        },
        e9: {
          say: 'Bestrafe ihn.',
          instruction: 'Finde das Matt',
          hint: 'Die Dame auf d1 läuft die Diagonale hinunter nach h5.',
        },
        e10: {
          say: 'Das ist die eigentliche Lektion, und sie passt in einen Satz: Zieh nie f- und g-Bauer zusammen vor, bevor du rochiert hast. Sie bewachen deinen König, und das tun sie nur zu zweit oder gar nicht.',
        },
      },
      'mat-berger': {
        title: 'Das Schäfermatt',
        summary:
          'Vier Züge, und die Partie ist vorbei. Man kennt es vor allem, um nie hineinzulaufen.',
        opening: 'Parham-Angriff',
        risk: 'Deine Dame kommt zu früh heraus',
        theme: 'Matt auf f7',
        caution:
          'Die Dame im zweiten Zug herauszubringen ist ein grundsätzlicher Fehler. Gegen alle, die die Verteidigung kennen, verlierst du Tempi beim Rückzug und spielst eine schlechtere Stellung.',
        e1: {
          say: 'Ganz am Anfang der Partie ist ein Feld schwächer als alle anderen: f7. Schau, wer es deckt. Niemand außer dem König selbst.',
        },
        e2: {
          say: 'Der Läufer kommt nach c4. Von dort schaut er über die Diagonale quer übers Brett auf f7.',
          instruction: 'Spiele den Läufer nach c4',
          hint: 'Der Läufer auf f1 kommt über die Diagonale heraus: e2, d3, c4.',
        },
        e3: {
          say: 'Schwarz hat einen Springer entwickelt, aber der deckt f7 nicht. Bring jetzt deine Dame nach h5: Auch sie zielt auf f7. Zwei Angreifer gegen einen einzigen Verteidiger.',
          instruction: 'Spiele die Dame nach h5',
          hint: 'Die Dame auf d1 läuft die Diagonale hinunter nach h5.',
        },
        e4: {
          say: 'Schwarz bringt den zweiten Springer heraus. Der Zug sieht natürlich aus, er entwickelt eine Figur und greift deine Dame an, und er verliert im nächsten Zug die Partie.',
        },
        e5: {
          say: 'Du bist dran. Die Dame schlägt auf f7, und der Läufer deckt sie.',
          instruction: 'Finde das Matt',
          hint: 'Die Dame auf h5 holt sich den Bauern auf f7.',
        },
        e6: {
          say: 'Schachmatt. Der König kann die Dame nicht schlagen, der Läufer auf c4 deckt sie. Fliehen kann er auch nicht: Die Dame verbietet ihm e7 und d7, und seine eigenen Figuren stehen auf d8 und f8.',
        },
        e7: {
          say: 'Die erste Variante, und sie ist die wichtigste Verteidigung. Statt des Springers zieht Schwarz den Bauern nach g6. Das vertreibt die Dame und versperrt ihre Diagonale in einem einzigen Zug. Es gibt kein Matt mehr.',
        },
        e8: {
          say: 'Eine zweite Verteidigung, genauso gut: die schwarze Dame nach e7. Sie deckt f7 ein zweites Mal, und zwei Angreifer gegen zwei Verteidiger erreichen gar nichts.',
        },
        e9: {
          say: 'Eine dritte Variante, und diese bestraft. Hat Schwarz den Springer sofort nach f6 gebracht, dann spiel auf keinen Fall die Dame nach h5: Dieser Springer beherrscht h5 und würde sie einfach schlagen.',
        },
        e10: {
          say: 'Und das erwartet dich, wenn die Verteidigung kommt. Deine Dame musste nach f3 zurück, sie hat zwei Züge verloren, Schwarz hat zwei Springer entwickelt und g6 gespielt. Du liegst drei Tempi zurück, mit einer Dame, die deinem eigenen Springer im Weg steht.',
        },
        e11: {
          say: 'Merk dir also beide Seiten. Zielt eine Dame auf dein Feld f7, antworte g6 oder decke mit deiner Dame auf e7. Und verlass dich selbst nicht auf dieses Matt: Sobald die Gegenseite es kennt, hast du nur deine Dame zu früh herausgebracht und läufst die ganze Partie mit ihr davon.',
        },
      },
      'mat-shilling': {
        title: 'Die Schilling-Falle',
        summary:
          'Schwarz bietet einen Bauern an. Wer ihn nimmt, wird in sieben Zügen matt, durch die eigenen Figuren.',
        opening: 'Italienische Partie',
        risk: 'Ein Bauer',
        theme: 'Ersticktes Matt',
        caution:
          'Der Zug Sd4 ist objektiv zweifelhaft. Spielt Weiß Sxd4, statt auf e5 zu schlagen, hast du für nichts einen Bauern weniger.',
        e1: {
          say: 'Italienisch, die meistgespielte von allen. Du hast Schwarz. Diese Falle wurde in den Londoner Schachcafés für einen Schilling verkauft: Du hast die Münze auf die Partie gesetzt, und du hast sie gewonnen.',
        },
        e2: {
          say: 'Spiele deinen Springer nach d4. Er wirkt verloren mitten im Nirgendwo, und genau das ist der Köder: Er greift den Springer auf f3 an und lässt deinen Bauern auf e5 ungedeckt.',
          instruction: 'Spiele den Springer nach d4',
          hint: 'Der Springer auf c6 zieht im L nach d4.',
        },
        e3: {
          say: 'Und Weiß nimmt den Bauern. Das ist der natürliche Zug: Der Bauer ist umsonst, und der weiße Springer war ohnehin angegriffen. Es ist auch der Zug, der verliert.',
        },
        e4: {
          say: 'Deine Dame kommt nach g5. Sie greift gleichzeitig den Springer auf e5 und den Bauern auf g2 an, und beides kann Weiß nicht decken.',
          instruction: 'Spiele die Dame nach g5',
          hint: 'Die Dame auf d8 läuft die Diagonale hinunter: e7, f6, g5.',
        },
        e5: {
          say: 'Weiß sucht Verwicklungen: Der Springer schlägt auf f7 und greift mit einem Zug deine Dame und deinen Turm an. Rette keinen von beiden.',
        },
        e6: {
          say: 'Schlage den Bauern auf g2 mit deiner Dame. Sie bedroht jetzt den Turm auf h1 und hat sich im weißen Lager eingenistet.',
          instruction: 'Schlage den Bauern auf g2',
          hint: 'Die Dame auf g5 läuft ihre ganze Linie hinunter nach g2.',
        },
        e7: {
          say: 'Weiß stellt den Turm nach f1, wo der König ihn deckt. Schau genau auf das Feld, das damit verstellt ist: f1. Der weiße König hätte es gebraucht.',
        },
        e8: {
          say: 'Hol dir den Bauern auf e4 mit Schach. Deine Dame landet auf der Linie des weißen Königs.',
          instruction: 'Schlage den Bauern auf e4',
          hint: 'Die Dame auf g2 schlägt auf der Diagonale: f3, e4.',
        },
        e9: {
          say: 'Weiß zieht den Läufer auf e2 dazwischen. Und dieser Läufer ist gefesselt: Er steht zwischen deiner Dame und dem weißen König und kann sich die ganze Partie nicht mehr bewegen.',
        },
        e10: {
          say: 'Dein Springer auf d4, den alle für einen Patzer hielten, springt nach f3.',
          instruction: 'Spiele den Springer nach f3',
          hint: 'Der Springer auf d4 zieht im L nach f3.',
        },
        e11: {
          say: 'Schachmatt. Zähl die Felder um den weißen König: d1 seine Dame, d2 sein Bauer, e2 sein Läufer, f1 sein Turm, f2 sein Bauer. Alle von den eigenen Leuten besetzt. Und niemand kann deinen Springer schlagen: Der Läufer auf e2 ist gefesselt, der Turm auf f1 durch den eigenen Bauern versperrt.',
        },
        e12: {
          say: 'Es ist dasselbe Bild wie das erstickte Matt, von der anderen Seite gesehen: ein König, den seine eigenen Verteidiger umbringen, mit einem Springer. Ab jetzt erkennst du es in beide Richtungen.',
        },
        e13: {
          say: 'Und die Variante, die die Falle ablehnt und die du von der anderen Seite kennen solltest: den Springer schlagen statt des Bauern. Weiß tauscht auf d4, keine Dame auf g5, kein Matt, und Weiß steht besser.',
        },
        e14: {
          say: 'Zwei Regeln zum Mitnehmen. Wenn dir jemand in der Eröffnung einen Bauern anbietet, frag dich, warum, bevor du ihn nimmst. Und wenn du schon in der Falle steckst, gib sofort Material zurück, den Läufer auf f7 mit Schach, statt der gegnerischen Dame nachzujagen.',
        },
      },
      'mat-legal': {
        title: 'Das Matt von Légal',
        summary: 'Eine gefesselte Figur kann ziehen. Wer das vergisst, verliert in sieben Zügen.',
        opening: 'Philidor-Verteidigung',
        risk: 'Deine Dame',
        theme: 'Ersticktes Matt',
        caution:
          'Du gibst wirklich deine Dame her. Lehnt Schwarz ab und zieht den Läufer zurück, hast du umsonst geopfert: Prüfe, ob alle Mattfiguren bereitstehen, bevor du Sxe5 spielst.',
        e1: {
          say: 'Der schwarze Läufer auf g4 zielt auf deinen Springer auf f3, und hinter diesem Springer steht deine Dame auf d1. Der Springer ist also gefesselt: Zieht er, verlierst du die Dame.',
        },
        e2: {
          say: 'Nur ist diese Fesselung nicht absolut. Dahinter steht nicht dein König, sondern deine Dame, und der Springer darf sehr wohl weg. Die Frage ist nur, ob das neun Punkte wert ist.',
        },
        e3: {
          say: 'Der gefesselte Springer schlägt den Bauern auf e5. Dabei greift er den Springer auf c6 an und öffnet deinem Läufer die Diagonale nach f7.',
          instruction: 'Schlage den Bauern auf e5 mit dem Springer',
          hint: 'Der Springer auf f3 springt auf den Bauern auf e5.',
        },
        e4: {
          say: 'Schwarz hat die Dame geschlagen. Neun Punkte mehr, und die Partie ist in zwei Zügen verloren. Das ist die ganze Falle: Der gierige Zug ist der Verlustzug.',
        },
        e5: {
          say: 'Der Läufer opfert sich auf f7. Der König kann ihn nicht schlagen, dein Springer auf e5 deckt das Feld.',
          instruction: 'Schlage den Bauern auf f7 mit dem Läufer',
          hint: 'Der Läufer auf c4 holt sich den Bauern auf f7.',
        },
        e6: {
          say: 'Der schwarze König hatte nur einen legalen Zug. Er geht nach e7, mitten zwischen seine eigenen Figuren, und dort ist er eingesperrt.',
        },
        e7: {
          say: 'Dein dritter Angreifer kommt. Der Springer von c3 landet auf d5, und niemand kann ihn vertreiben.',
          instruction: 'Spiele den Springer nach d5',
          hint: 'Der Springer auf c3 zieht im L nach d5.',
        },
        e8: {
          say: 'Schachmatt, mit einem Läufer und zwei Springern gegen eine Dame. Der schwarze König wird von den eigenen Leuten eingeengt: Seine Dame besetzt d8, sein Läufer f8, und deine drei Figuren beherrschen den Rest.',
        },
        e9: {
          say: 'Und die Variante, die alles rettet, die einzige: den Springer zurückschlagen statt die Dame zu nehmen. Schwarz gibt die Figur zurück, behält den König, und die Partie geht etwa ausgeglichen weiter. Man musste nur das Geschenk ablehnen.',
        },
        e10: {
          say: 'Zwei Dinge zum Behalten. Ist eine gegnerische Figur gegen etwas anderes als den König gefesselt, kann sie ziehen: Prüfe immer, was sie dabei droht. Und wenn dir jemand in der Eröffnung eine Dame anbietet, zähl die Figuren, die auf deinen König schauen, bevor du sie nimmst.',
        },
      },
    },
    pieges: {
      title: 'Fallen stellen und vermeiden',
      description:
        'Vierzehn Eröffnungsfallen, von beiden Seiten gelernt: Du stellst sie bis zum Gewinn, dann siehst du sie kommen und weichst aus. Jede lebt in einer Eröffnung, die wirklich gespielt wird, und jede Beschreibung sagt dir, was es kostet, wenn niemand anbeißt.',
      'piege-fegatello': {
        title: 'Der Fegatello',
        summary:
          'Zwei Figuren gegen f7, ein geopferter Springer und der schwarze König im siebten Zug im Freien. Und dann der einzige Zug, der alles widerlegt.',
        opening: 'Italienische Partie, Zweispringerspiel',
        risk: 'Ein Springer',
        theme: 'Hervorgezerrter König',
        caution:
          'Du gibst eine Figur für einen Angriff, nicht für Material. Kennt Schwarz die Verteidigung Sa5, hast du einfach eine Figur weniger und nichts dafür.',
        e1: {
          say: 'Der Fegatello, auf Italienisch „gebratene Leber“. Weiß gibt auf f7 einen Springer, um den schwarzen König hervorzuzerren. Wir stellen die Falle zuerst selbst.',
        },
        e2: {
          say: 'Königsbauer, wie immer.',
          instruction: 'Spiele e4',
        },
        e3: {
          say: 'Springer nach f3, mit Angriff auf e5.',
          instruction: 'Spiele den Springer nach f3',
        },
        e4: {
          say: 'Und der Läufer nach c4. Schau dir seine Diagonale genau an: Sie endet auf f7.',
          instruction: 'Spiele den Läufer nach c4',
        },
        e5: {
          say: 'Schwarz entwickelt den Springer und kümmert sich nicht um f7. Das ist spielbar, aber man muss wissen, was kommt.',
        },
        e6: {
          say: 'Springer nach g5. Jetzt greifen zwei Figuren f7 an, und f7 wird nur vom König gedeckt.',
          instruction: 'Spiele den Springer nach g5',
        },
        e7: {
          say: 'Schwarz schlägt im Zentrum zurück. Nimm den Bauern.',
          instruction: 'Schlage auf d5 mit dem e-Bauern',
        },
        e8: {
          say: 'Da ist der Fehler. Wer auf d5 mit dem Springer zurückschlägt, lässt f7 ohne genügend Deckung. Die ganze Falle beruht auf diesem einen Zug.',
        },
        e9: {
          say: 'Springer schlägt f7. Du gibst eine Figur her, und du weißt, warum.',
          instruction: 'Schlage auf f7 mit dem Springer',
        },
        e10: {
          say: 'Dame nach f3. Schach, und zugleich greift sie den gefesselten Springer auf d5 an.',
          instruction: 'Spiele die Dame nach f3',
        },
        e11: {
          say: 'Der schwarze König steht im achten Zug mitten auf dem Brett, der Springer auf d5 ist zweimal angegriffen, und Weiß hat noch alle Figuren zu entwickeln. Das ist mehr als genug für eine Figur.',
        },
        e12: {
          say: 'Jetzt wechseln wir die Seite. Du spielst Schwarz und musst all das vermeiden.',
        },
        e13: {
          say: 'Antworte im Zentrum.',
          instruction: 'Spiele e5',
        },
        e14: {
          say: 'Decke deinen Bauern.',
          instruction: 'Spiele den Springer nach c6',
        },
        e15: {
          say: 'Entwickle deinen Königsspringer.',
          instruction: 'Spiele den Springer nach f6',
        },
        e16: {
          say: 'Der Springer kommt nach g5. Die einzige Antwort ist der Gegenschlag im Zentrum.',
          instruction: 'Spiele d5',
          hint: 'Der Bauer auf d7 zieht zwei Felder vor: Er greift dabei den Läufer auf c4 an.',
        },
        e17: {
          say: 'Und hier ist der Zug, der die ganze Falle widerlegt: Springer nach a5. Er greift den Läufer auf c4 an, statt auf d5 zurückzuschlagen.',
          instruction: 'Spiele den Springer von c6 nach a5',
          hint: 'Nimm den Bauern nicht zurück: Genau darauf wartet Weiß. Geh auf den Läufer los.',
        },
        e18: {
          say: 'Der Läufer muss fliehen, f7 ist nur noch von einer Figur angegriffen, und Schwarz gibt schlimmstenfalls den Bauern auf d5 zurück. Ein Zug, und den Fegatello gibt es nicht mehr.',
        },
      },
      'piege-elephant': {
        title: 'Die Elefantenfalle',
        summary:
          'Ein Bauer, der scheinbar von selbst fällt, und eine Dame, die für eine Figur hergegeben wird. Die lohnendste Falle im Damengambit.',
        opening: 'Abgelehntes Damengambit',
        risk: 'Nichts',
        theme: 'Überlasteter Verteidiger',
        caution:
          'Du provozierst nichts: Du wartest auf ein Schlagen auf d5, für das Weiß keinen Grund hat. Diese Falle nutzt man aus, man stellt sie nicht.',
        e1: {
          say: 'Diese Falle wird öfter erlitten als gestellt. Du spielst Schwarz und lässt Weiß einen Bauern nehmen, den man nicht nehmen darf.',
        },
        e2: {
          say: 'Antworte symmetrisch.',
          instruction: 'Spiele d5',
        },
        e3: {
          say: 'Das Damengambit. Stütze deinen Bauern auf d5 mit dem e-Bauern.',
          instruction: 'Spiele e6',
        },
        e4: {
          say: 'Entwickle deinen Königsspringer.',
          instruction: 'Spiele den Springer nach f6',
        },
        e5: {
          say: 'Der Läufer fesselt deinen Springer auf f6 an deine Dame. An diese Fesselung wird Weiß glauben.',
        },
        e6: {
          say: 'Springer von b8 nach d7. Er gibt f6 einen weiteren Verteidiger, und er stellt die Falle.',
          instruction: 'Spiele den Springer von b8 nach d7',
          hint: 'Der Springer von b8 geht nach d7, nirgendwohin sonst.',
        },
        e7: {
          say: 'Schlage mit deinem e-Bauern zurück.',
          instruction: 'Schlage auf d5 mit dem Bauern von e6',
        },
        e8: {
          say: 'Da ist es. Weiß schlägt auf d5, weil dein Springer auf f6 gefesselt ist. Nur ist er es nicht wirklich: Was dahinter steht, ist weniger wert als das, was du gleich gewinnst.',
        },
        e9: {
          say: 'Nimm den Springer mit deinem Springer auf f6. Ja, du verlierst die Dame.',
          instruction: 'Schlage auf d5 mit dem Springer von f6',
          hint: 'Der gefesselte Springer zieht trotzdem. Mach es.',
        },
        e10: {
          say: 'Und jetzt der Zug, um den sich die ganze Falle dreht: Läufer nach b4, Schach.',
          instruction: 'Spiele den Läufer von f8 nach b4',
        },
        e11: {
          say: 'Weiß muss die Dame dazwischenziehen. Nimm sie.',
          instruction: 'Schlage die Dame auf d2',
        },
        e12: {
          say: 'Und du holst dir den Läufer, der auf deinem Feld d8 sitzt.',
          instruction: 'Schlage auf d8 mit dem König',
        },
        e13: {
          say: 'Rechne nach: Du hast eine Dame und einen Läufer gegeben und eine Dame, einen Springer und einen Läufer zurückbekommen. Eine Figur mehr, und die Partie ist gewonnen. Merk dir die allgemeine Lektion: Eine Fesselung an die Dame verbietet das Ziehen nicht, sie verlangt Rechnen.',
        },
      },
      'piege-kieninger': {
        title: 'Die Kieninger-Falle',
        summary:
          'Ein ersticktes Matt im achten Zug, mitten in der Eröffnung, weil ein am Flügel geschlagener Bauer eine Linie öffnet, auf die niemand geachtet hat.',
        opening: 'Budapester Gambit',
        risk: 'Ein Bauer',
        theme: 'Ersticktes Matt',
        caution:
          'Das Budapester gibt im zweiten Zug einen Bauern und bekommt ihn nicht immer zurück. Gegen eine korrekte Verteidigung spielst du eine etwas schlechtere Stellung.',
        e1: {
          say: 'Das Budapester Gambit und das schönste Eröffnungsmatt, das es gibt. Du spielst Schwarz.',
        },
        e2: {
          say: 'Zuerst Springer nach f6.',
          instruction: 'Spiele den Springer nach f6',
        },
        e3: {
          say: 'Und jetzt das Gambit: e5. Du bietest einen Bauern an, um deine Figuren zu aktivieren.',
          instruction: 'Spiele e5',
        },
        e4: {
          say: 'Springer nach g4. Er holt sich den Bauern auf e5 zurück.',
          instruction: 'Spiele den Springer von f6 nach g4',
        },
        e5: {
          say: 'Weiß deckt den Bauern. Bring einen zweiten Angreifer heran.',
          instruction: 'Spiele den Springer nach c6',
        },
        e6: {
          say: 'Läufer nach b4, Schach. Das ist kein leerer Zug: Er zwingt Weiß, den Springer von b1 dazwischenzustellen.',
          instruction: 'Spiele den Läufer nach b4',
        },
        e7: {
          say: 'Dame nach e7. Sie besetzt die e-Linie. Merk dir diese Linie, das ganze Matt liegt dort.',
          instruction: 'Spiele die Dame nach e7',
        },
        e8: {
          say: 'Weiß greift deinen Läufer mit a3 an. Ein natürlicher Zug, und er ist der Fehler: Weiß beschäftigt sich am Flügel, während der eigene König noch im Zentrum steht.',
        },
        e9: {
          say: 'Beachte den Läufer nicht. Hol dir den Bauern auf e5 mit dem Springer von g4.',
          instruction: 'Schlage auf e5 mit dem Springer von g4',
          hint: 'Es schlägt der Springer von g4, nicht der auf c6.',
        },
        e10: {
          say: 'Weiß nimmt den Läufer. Jetzt: Springer nach d3. Schachmatt.',
          instruction: 'Spiele den Springer von e5 nach d3',
          hint: 'Der Springer auf e5 springt nach d3. Schau dir die e-Linie an, bevor du zweifelst.',
        },
        e11: {
          say: 'Ersticktes Matt. Der König hat kein Feld: Seine Dame, sein Läufer und sein Springer umgeben ihn. Und der Bauer auf e2 kann den Springer nicht schlagen, denn verlässt er e2, öffnet er die Linie zu deiner Dame auf e7.',
        },
      },
      'piege-lasker': {
        title: 'Die Lasker-Falle',
        summary:
          'Die einzige Eröffnungsfalle, in der die Umwandlung in eine Dame verliert und die in einen Springer gewinnt. Eine Unterverwandlung im siebten Zug.',
        opening: 'Abgelehntes Damengambit, Albins Gegengambit',
        risk: 'Ein Bauer',
        theme: 'Unterverwandlung',
        caution:
          'Albins Gegengambit ist ein Gambit: Du gibst einen Bauern ohne Garantie. Die Falle schnappt nur zu, wenn Weiß im fünften Zug das natürliche Ld2 spielt.',
        e1: {
          say: 'Albins Gegengambit. Du spielst Schwarz, und am Ende verwandelst du einen Bauern in einen Springer, nicht in eine Dame.',
        },
        e2: {
          say: 'Antworte d5.',
          instruction: 'Spiele d5',
        },
        e3: {
          say: 'Und Albin: e5.',
          instruction: 'Spiele e5',
        },
        e4: {
          say: 'Zieh deinen d-Bauern nach d4 vor. Dort ist er sehr schwer zu vertreiben.',
          instruction: 'Spiele d4',
        },
        e5: {
          say: 'Weiß spielt e3, um den Bauern auf d4 loszuwerden. Das ist der Fehler der Falle: Der Zug öffnet eine Diagonale zum weißen König.',
        },
        e6: {
          say: 'Läufer nach b4, Schach.',
          instruction: 'Spiele den Läufer nach b4',
        },
        e7: {
          say: 'Schlage auf e3 mit deinem Bauern von d4.',
          instruction: 'Schlage auf e3',
        },
        e8: {
          say: 'Weiß nimmt deinen Läufer und glaubt, gut zu stehen. Dein Bauer auf e3 ist inzwischen zwei Felder von der Umwandlung entfernt, und f2 wird nur vom König gehalten.',
        },
        e9: {
          say: 'Schlage auf f2, Schach.',
          instruction: 'Schlage auf f2 mit dem Bauern von e3',
        },
        e10: {
          say: 'Und jetzt der Zug, um den es hier geht: Nimm den Springer auf g1 und verwandle in einen **Springer**. Mit Schach.',
          instruction: 'Schlage auf g1 und verwandle in einen Springer',
          hint: 'Auf dem Feld g1 steht der weiße Springer. Wähle bei der Umwandlung den Springer, nicht die Dame.',
        },
        e11: {
          say: 'Der Turm schlägt zurück. Läufer nach g4, Schach, und die weiße Dame ist verloren.',
          instruction: 'Spiele den Läufer nach g4',
        },
        e12: {
          say: 'Der König steht auf der Diagonale im Schach, und was er auch tut, der Läufer nimmt die Dame auf d1. Die Umwandlung in eine Dame hätte auch Schach gegeben, aber Weiß hätte sie geschlagen, und nichts wäre geblieben. Das ist die eine Unterverwandlung in der Eröffnung, die du kennen musst.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Die Arche Noah',
        summary:
          'Drei schwarze Bauern rücken vor, und der weiße Läufer hat kein einziges Feld mehr. Die älteste Falle im Spanier.',
        opening: 'Spanische Partie',
        risk: 'Nichts',
        theme: 'Gefangene Figur',
        caution:
          'Dafür muss der weiße Läufer nach b3 zurückgehen, und deine a- und b-Bauern müssen ohne Gegenspiel vorrücken. Das passiert nicht gegen alle.',
        e1: {
          say: 'Die Spanische Partie. Du spielst Schwarz und wirst den weißen Läufer mit Bauern einsperren. Sie heißt Arche Noah, weil die Falle so alt ist wie die Sintflut.',
        },
        e2: {
          say: 'Antworte e5.',
          instruction: 'Spiele e5',
        },
        e3: {
          say: 'Decke deinen Bauern.',
          instruction: 'Spiele den Springer nach c6',
        },
        e4: {
          say: 'Der Läufer auf b5 greift den Verteidiger von e5 an. Vertreibe ihn mit a6.',
          instruction: 'Spiele a6',
        },
        e5: {
          say: 'Stütze deinen Bauern auf e5 ein zweites Mal.',
          instruction: 'Spiele d6',
        },
        e6: {
          say: 'Weiß öffnet das Zentrum. Antworte b5: Dem Läufer gehen schon die Felder aus.',
          instruction: 'Spiele b5',
        },
        e7: {
          say: 'Der Läufer flüchtet nach b3. Schau dir seine Fluchtfelder an: a2 und c2 sind von eigenen Bauern besetzt, a4 und c4 werden deine beherrschen. Ihm bleibt nichts.',
        },
        e8: {
          say: 'Tausche im Zentrum: Springer schlägt d4.',
          instruction: 'Schlage auf d4 mit dem Springer',
        },
        e9: {
          say: 'Schlage mit deinem Bauern zurück.',
          instruction: 'Schlage auf d4 mit dem Bauern von e5',
        },
        e10: {
          say: 'Da ist der Fehler: Die Dame schlägt auf d4 zurück, statt dass Weiß sich um den Läufer kümmert. Jetzt jagst du sie, und jeder Zug dabei bringt deine Bauern näher an den Läufer.',
        },
        e11: {
          say: 'Bauer nach c5: Er greift die Dame an.',
          instruction: 'Spiele c5',
        },
        e12: {
          say: 'Läufer nach e6: Du vertreibst sie noch einmal und entwickelst dich dabei.',
          instruction: 'Spiele den Läufer nach e6',
        },
        e13: {
          say: 'Wehre das Schach mit deinem Läufer ab.',
          instruction: 'Spiele den Läufer nach d7',
        },
        e14: {
          say: 'Und der letzte Bauer: c4. Der Läufer auf b3 zappelt im Netz.',
          instruction: 'Spiele c4',
        },
        e15: {
          say: 'Der Läufer hat kein Feld: Seine eigenen Bauern versperren a2 und c2, deine beherrschen a4 und c4. Er fällt im nächsten Zug. Merk dir den Mechanismus und nicht die Zugfolge: Bauern können eine Figur fangen, und ein Läufer, der sich an den Flügel zurückzieht, ist oft schon verloren.',
        },
      },
      'piege-englund': {
        title: 'Die Englund-Falle',
        summary:
          'Du gibst im ersten Zug einen Bauern, und wenn Weiß den Läufer ganz natürlich entwickelt, ist im achten Zug Matt.',
        opening: 'Englund-Gambit',
        risk: 'Ein Bauer',
        theme: 'Grundreihenmatt',
        caution:
          'Diese Falle kostet sofort einen Bauern, und gute Spieler geben ihn nicht zurück. Kommt im sechsten Zug Sc3, stehst du schlechter und hast nichts dafür. Heb sie dir für schnelle Partien auf.',
        e1: {
          say: 'Weiß eröffnet mit d4. Das Englund-Gambit bietet sofort einen Bauern an und stellt eine Falle, die im Matt endet.',
        },
        e2: {
          say: 'Zieh e5. Weiß wird schlagen, und genau das wollen wir.',
          instruction: 'Spiele e5',
        },
        e3: {
          say: 'Der Bauer ist weg. Wir holen ihn nicht zurück, wir greifen an. Springer nach c6, gegen den Bauern auf e5.',
          instruction: 'Spiele den Springer nach c6',
        },
        e4: {
          say: 'Weiß deckt mit dem Springer auf f3. Nimm einen weiteren Angreifer dazu: Dame nach e7.',
          instruction: 'Spiele die Dame nach e7',
        },
        e5: {
          say: 'Weiß deckt noch einmal mit dem Läufer auf f4. Jetzt schlägt die Dame auf b4 zu: Schach, und sie trifft zugleich den Läufer auf f4 und den Bauern auf b2.',
          instruction: 'Spiele die Dame nach b4, mit Schach',
        },
        e6: {
          say: 'Weiß zieht den Läufer auf d2 dazwischen. Nimm den Bauern auf b2: Deine Dame spaziert ins weiße Lager.',
          instruction: 'Schlage auf b2 mit der Dame',
        },
        e7: {
          say: 'Hier ist der Fehler. Der Läufer geht nach c3, um deine Dame anzugreifen und die Linie zu schließen. Es sieht stark aus. Es verliert.',
        },
        e8: {
          say: 'Läufer nach b4. Du fesselst den Läufer auf c3 an den König: Er kann nicht ziehen, und deine Dame ist in Sicherheit.',
          instruction: 'Spiele den Läufer nach b4',
          hint: 'Der Läufer auf f8 kommt nach b4, auf die Diagonale zum weißen König auf e1.',
        },
        e9: {
          say: 'Weiß deckt den Läufer mit der Dame. Nimm ihn trotzdem.',
          instruction: 'Schlage auf c3 mit dem Läufer',
        },
        e10: {
          say: 'Weiß schlägt mit der Dame zurück, und das Feld c1 ist leer. Dame nach c1: Schachmatt.',
          instruction: 'Spiele die Dame nach c1',
          hint: 'Die weiße Grundreihe ist durch den eigenen Springer auf b1 versperrt. Der Turm auf a1 kann nicht zu Hilfe kommen.',
        },
        e11: {
          say: 'Schau, warum es matt ist: Der Springer auf b1 hat nie gezogen, und er hindert den eigenen Turm auf a1 daran, nach c1 zu kommen. Der König hat weder Ausweg noch Verteidiger. Ein Grundreihenmatt, in acht Zügen.',
        },
        e12: {
          say: 'Jetzt spielst du Weiß, mit der schwarzen Dame auf b2. Der Läufer nach c3 verliert. Es gibt einen Zug, der hält.',
        },
        e13: {
          say: 'Springer nach c3. Er versperrt die Diagonale genau wie der Läufer, aber er lässt sich nicht so tödlich an den König fesseln.',
          instruction: 'Spiele den Springer nach c3',
          hint: 'Eine Leichtfigur muss nach c3. Nicht die, an die du denkst.',
        },
        e14: {
          say: 'Der Läufer kommt trotzdem nach b4, aber die Fesselung ist nicht mehr tödlich: Dein Turm auf a1 hält die Grundreihe, und deine Dame ist nicht eingesperrt. Du behältst einen Mehrbauern. Die allgemeine Lektion: Wenn dir jemand sehr früh einen Bauern anbietet, ist nicht der Bauer die Gefahr, sondern die Figur, zu deren Zug du eingeladen wirst.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Die Angelrute',
        summary:
          'Du hängst einen Springer als Köder nach g4, stellst den Bauern nach h5, und wer anbeißt, wird über die h-Linie mattgesetzt.',
        opening: 'Spanische Partie',
        risk: 'Ein Springer',
        theme: 'Offene Linie auf den rochierten König',
        caution:
          'Nimmt Weiß den Springer nicht, hast du einen hängenden Springer und einen vorgerückten h-Bauern für nichts. Die Falle wirkt nur gegen jemanden, der aus Reflex schlägt.',
        e1: {
          say: 'Die Angelrute: Ein Springer auf g4 ist der Köder, der Bauer auf h5 ist die Schnur. Wer anbeißt, öffnet die h-Linie auf den eigenen König.',
        },
        e2: {
          say: 'Wir beginnen mit einem ganz normalen Spanier. Antworte im Zentrum.',
          instruction: 'Spiele e5',
        },
        e3: {
          say: 'Decke deinen Bauern mit dem Springer.',
          instruction: 'Spiele den Springer nach c6',
        },
        e4: {
          say: 'Der Läufer kommt nach b5. Entwickle deinen Königsspringer.',
          instruction: 'Spiele den Springer nach f6',
        },
        e5: {
          say: 'Weiß rochiert. Jetzt der Köder: Springer nach g4. Er droht fast nichts, und er kann angegriffen werden.',
          instruction: 'Spiele den Springer nach g4',
        },
        e6: {
          say: 'Der Bauer auf h3 greift deinen Springer an. Normal wäre, ihn zurückzuziehen. Du lässt ihn stehen.',
        },
        e7: {
          say: 'Zieh h5. Du deckst den Springer einmal, und vor allem bereitest du die Öffnung der h-Linie vor.',
          instruction: 'Spiele h5',
          hint: 'Der Bauer auf h7 zieht zwei Felder. Der Springer bleibt, wo er ist.',
        },
        e8: {
          say: 'Der Springer ist geschlagen. Nimm mit dem h-Bauern zurück: Die h-Linie öffnet sich, und dein Turm auf h8 schaut schon auf den weißen König.',
          instruction: 'Schlage auf g4 mit dem h-Bauern',
        },
        e9: {
          say: 'Der weiße Springer geht nach e1 zurück, um h4 zu decken. Bring die Dame trotzdem nach h4.',
          instruction: 'Spiele die Dame nach h4',
        },
        e10: {
          say: 'Weiß spielt f3, um deinen Bauern zu vertreiben. Zieh ihn nach g3: Er greift h2 an, das Feld, das deine Dame will.',
          instruction: 'Spiele g3',
          hint: 'Der Bauer auf g4 zieht ein Feld vor. Er schlägt nichts, er deckt.',
        },
        e11: {
          say: 'Dame nach h2. Der Bauer auf g3 deckt sie, der König kann nicht schlagen, und er hat kein Feld. Matt.',
          instruction: 'Spiele die Dame nach h2',
        },
        e12: {
          say: 'Der Mechanismus reicht weit über diese Falle hinaus: Ein Bauer, der das Zielfeld der Dame deckt, macht aus einem gewöhnlichen Schach ein Matt. Hier ist es der Bauer auf g3, und er entstand aus einem drei Züge zuvor geopferten Springer.',
        },
        e13: {
          say: 'Du spielst Weiß. Der Springer auf g4 ist angegriffen und von h5 gedeckt. Ihn zu schlagen öffnet deine eigene h-Linie. Nimm ihn nicht.',
        },
        e14: {
          say: 'Spiele d4, im Zentrum. Du ignorierst den Köder und öffnest deine Stellung: immer die richtige Antwort auf einen verfrühten Flügelangriff.',
          instruction: 'Spiele d4',
          hint: 'Beantworte einen Flügelangriff mit einem Zug im Zentrum.',
        },
        e15: {
          say: 'Der Springer geht auf f2 auf die Jagd, aber das ist nur ein Bauer, und deine Stellung ist gesund. Merk dir die Regel: Einen Flügelangriff beantwortet man im Zentrum. Das gilt in beide Richtungen.',
        },
      },
      'piege-damiano': {
        title: 'Die Damiano-Verteidigung',
        summary:
          'Schwarz deckt den Bauern mit f6. Du gibst einen Springer und bekommst vier Züge später einen Turm.',
        opening: 'Offenes Spiel',
        risk: 'Nichts',
        theme: 'König ohne Fluchtfeld',
        caution:
          'Das ist keine Falle, die du stellst: Es ist eine Strafe, die du beherrschen musst, wenn sich die Gelegenheit bietet. f6 ist ein schlechter Zug, kein Köder.',
        e1: {
          say: 'Die Damiano-Verteidigung ist keine Verteidigung, sie ist ein Fehler. Aber unter 1000 ist sie so häufig, dass du wissen musst, wie man sie bestraft.',
        },
        e2: {
          say: 'Königsbauer.',
          instruction: 'Spiele e4',
        },
        e3: {
          say: 'Springer nach f3, mit Angriff auf e5.',
          instruction: 'Spiele den Springer nach f3',
        },
        e4: {
          say: 'Und da ist f6. Schwarz deckt den Bauern mit dem einen Zug, der dem eigenen König f6 nimmt und deiner Dame die Diagonale nach e8 öffnet.',
        },
        e5: {
          say: 'Schlage auf e5 mit dem Springer. Du gibst ihn her, und du weißt, warum.',
          instruction: 'Schlage auf e5 mit dem Springer',
          hint: 'Der Springer auf f3 schlägt den Bauern auf e5. Ja, er wird sofort zurückgeschlagen.',
        },
        e6: {
          say: 'Schwarz hat zurückgeschlagen. Dame nach h5, Schach. Der König hat kein Feld: f6 ist vom eigenen Bauern besetzt.',
          instruction: 'Spiele die Dame nach h5, mit Schach',
        },
        e7: {
          say: 'Schwarz zieht g6 dazwischen. Nimm den Bauern auf e5 mit Schach und schau auf die Diagonale: Deine Dame zielt jetzt auf den Turm auf h8.',
          instruction: 'Schlage auf e5 mit der Dame',
        },
        e8: {
          say: 'Schwarz wehrt das Schach mit der Dame ab. Nimm den Turm.',
          instruction: 'Schlage auf h8 mit der Dame',
          hint: 'Die Dame auf e5 läuft über f6 und g7 nach h8.',
        },
        e9: {
          say: 'Rechne nach: Du hast einen Springer gegeben und zwei Bauern und einen Turm genommen. Das ist ein klarer Gewinn, und die schwarze Stellung ist eine Ruine.',
        },
        e10: {
          say: 'Jetzt spielst du Schwarz, und der Springer hat gerade auf e5 geschlagen. Mit dem Bauern zurückzuschlagen verliert. Es gibt einen Zug, der hält.',
        },
        e11: {
          say: 'Dame nach e7. Du schlägst nicht zurück: Du greifst den Springer an, fesselst ihn an den Bauern auf e4 und hältst deinen König gedeckt.',
          instruction: 'Spiele die Dame nach e7',
          hint: 'Nimm den Springer nicht. Greif ihn an.',
        },
        e12: {
          say: 'Der Springer muss weg, und danach gewinnst du den Bauern auf e4. Du stehst noch etwas schlechter, aber du lebst. Die Lektion: Wenn dir jemand nahe deinem König eine Figur schenkt, rechne zuerst aus, was passiert, wenn du sie nicht nimmst.',
        },
      },
      'piege-petroff': {
        title: 'Die Russische Falle',
        summary:
          'Schwarz ahmt deine Züge einmal zu oft nach. Ein Abzugsschach, und die schwarze Dame fällt.',
        opening: 'Russische Verteidigung',
        risk: 'Nichts',
        theme: 'Abzugsschach',
        caution:
          'Schwarz hat eine einfache, bekannte Verteidigung. Verlass dich nicht darauf gegen jemanden, der wirklich Russisch spielt: Es ist eine Falle gegen das Nachahmen, nicht gegen die Theorie.',
        e1: {
          say: 'Russisch: Schwarz beantwortet einen Springer mit einem Springer. Die Idee ist gesund, aber ein nachgeahmter Zug zu viel kostet die Dame.',
        },
        e2: {
          say: 'Königsbauer.',
          instruction: 'Spiele e4',
        },
        e3: {
          say: 'Springer nach f3. Die Antwort ist Springer nach f6: Schwarz deckt den eigenen Bauern nicht, sondern greift deinen an.',
          instruction: 'Spiele den Springer nach f3',
        },
        e4: {
          say: 'Schlage auf e5. Die Versuchung ist groß, symmetrisch zurückzuschlagen.',
          instruction: 'Schlage auf e5 mit dem Springer',
        },
        e5: {
          say: 'Und Schwarz hat auf e4 geschlagen. Das ist der klassische Fehler: Beide Springer stehen im Zentrum, aber du bist am Zug.',
        },
        e6: {
          say: 'Dame nach e2. Sie steht auf der Linie des schwarzen Königs, mit deinem eigenen Springer dazwischen, und genau das willst du.',
          instruction: 'Spiele die Dame nach e2',
          hint: 'Stell deine Dame auf der e-Linie in eine Reihe mit dem schwarzen König.',
        },
        e7: {
          say: 'Der schwarze Springer geht nach f6 zurück. Jetzt steht zwischen deiner Dame und dem schwarzen König nur noch dein Springer auf e5. Zieht er, ist es Schach.',
        },
        e8: {
          say: 'Springer nach c6. Abzugsschach, und der Springer greift bei der Ankunft die Dame an.',
          instruction: 'Spiele den Springer nach c6',
          hint: 'Der Springer auf e5 zieht mit Angriff auf die Dame auf d8 und deckt das Schach deiner Dame auf.',
        },
        e9: {
          say: 'Schwarz muss auf das Schach antworten. Die Dame hängt weiter.',
          instruction: 'Schlage die Dame auf d8',
        },
        e10: {
          say: 'Eine Dame für einen Springer. Der Mechanismus zum Merken: Eine Figur, die mit Abzugsschach zieht, kann überallhin, auch auf ein gedecktes Feld.',
        },
        e11: {
          say: 'Du spielst Schwarz. Dein Springer steht auf e4, die weiße Dame auf e2, und dein König steht dahinter. Den Springer zurückzuziehen verliert die Dame.',
        },
        e12: {
          say: 'Dame nach e7. Du stellst deine Dame vor deinen König: Zieht jetzt der weiße Springer weg, gibt es keinen Abzug auf den König, nur einen Damentausch.',
          instruction: 'Spiele die Dame nach e7',
          hint: 'Zieh den Springer nicht. Schütze die e-Linie anders.',
        },
        e13: {
          say: 'Weiß muss zurück, du holst den Bauern wieder, und die Partie ist ausgeglichen. Merk dir: Wird deine Figur von einer fernen Dame gefesselt, ist die Antwort oft, die eigene Dame dazwischenzustellen, nicht wegzulaufen.',
        },
      },
      'piege-mortimer': {
        title: 'Die Mortimer-Falle',
        summary:
          'Du ziehst absichtlich einen entwickelten Springer zurück, um einen Bauern anzubieten. Wer ihn nimmt, verliert eine Figur.',
        opening: 'Spanische Partie',
        risk: 'Ein Bauer und ein Tempo',
        theme: 'Doppelangriff mit Schach',
        caution:
          'Den Springer nach e7 zurückzuziehen ist objektiv ein schlechter Zug: Du verlierst ein Tempo und versperrst deinen eigenen Läufer. Lehnt Weiß ab, stehst du einfach schlechter.',
        e1: {
          say: 'Die Mortimer-Falle verlangt einen hässlichen Zug: einen entwickelten Springer zurückziehen, um einen Bauern anzubieten, den man nicht nehmen darf.',
        },
        e2: {
          say: 'Ein normaler Spanier. Antworte im Zentrum.',
          instruction: 'Spiele e5',
        },
        e3: {
          say: 'Decke deinen Bauern.',
          instruction: 'Spiele den Springer nach c6',
        },
        e4: {
          say: 'Läufer nach b5. Entwickle deinen Königsspringer.',
          instruction: 'Spiele den Springer nach f6',
        },
        e5: {
          say: 'Weiß spielt ruhig d3. Schau genau hin: Das Feld d2 ist jetzt leer, und die Diagonale a5-e1 reicht bis zum weißen König. Die ganze Falle steckt genau dort.',
        },
        e6: {
          say: 'Zieh deinen Springer von c6 nach e7 zurück. Du gibst den Bauern auf e5 auf. Das ist Absicht.',
          instruction: 'Spiele den Springer von c6 nach e7',
          hint: 'Zurück geht der Springer auf c6, nicht der auf f6.',
        },
        e7: {
          say: 'Der Bauer ist geschlagen. Spiele c6: Du greifst den Läufer an, und vor allem machst du deiner Dame das Feld a5 frei.',
          instruction: 'Spiele c6',
          hint: 'Der Bauer auf c7 zieht ein Feld vor und greift den Läufer auf b5 an.',
        },
        e8: {
          say: 'Der Läufer geht nach c4 zurück, und b5 ist frei. Dame nach a5: Schach, und sie schaut über die fünfte Reihe auf den Springer auf e5.',
          instruction: 'Spiele die Dame nach a5, mit Schach',
        },
        e9: {
          say: 'Weiß stellt den Springer auf c3 dazwischen. Nimm den Springer auf e5.',
          instruction: 'Schlage auf e5 mit der Dame',
        },
        e10: {
          say: 'Eine Figur für einen Bauern. Möglich macht das alles der Zug d3: Ohne ihn wäre a5 kein Schach gewesen, und die Falle gäbe es nicht.',
        },
        e11: {
          say: 'Du spielst Weiß. Der schwarze Springer ist gerade nach e7 zurückgegangen, und der Bauer auf e5 ist umsonst. Nimm ihn nicht.',
        },
        e12: {
          say: 'Rochiere. Du lässt den vergifteten Bauern stehen und bringst deinen König in Sicherheit: Was dir Schwarz gerade geschenkt hat, ist ein Tempo, kein Bauer.',
          instruction: 'Rochiere kurz',
          hint: 'Der Bauer auf e5 ist ein Köder. Spiele den gesündesten Zug der Stellung.',
        },
        e13: {
          say: 'Dein König steht sicher, der schwarze Springer hat zwei Züge verloren, und der Bauer auf e5 fällt später unter guten Bedingungen. Die Regel: Ein Bauer, der mit einem schlecht aussehenden Zug angeboten wird, ist fast immer vergiftet.',
        },
      },
      'piege-siberien': {
        title: 'Die Sibirische Falle',
        summary:
          'Gegen das Smith-Morra-Gambit treffen sich deine Dame und ein Springer auf h2. Das Matt kommt im zehnten Zug.',
        opening: 'Sizilianisch, Smith-Morra-Gambit',
        risk: 'Nichts: Du hast schon einen Mehrbauern',
        theme: 'Unterstütztes Damenmatt',
        caution:
          'Die Falle schnappt nur zu, wenn Weiß im neunten Zug h3 spielt. Wer das Smith-Morra kennt, spielt g3, und du bekommst nichts, behältst aber deinen Bauern.',
        e1: {
          say: 'Das Smith-Morra-Gambit: Weiß gibt einen Bauern für Entwicklung. Die Sibirische Falle ist die Strafe dafür, es zu spielen, ohne es zu kennen.',
        },
        e2: {
          say: 'Sizilianisch.',
          instruction: 'Spiele c5',
        },
        e3: {
          say: 'Weiß zieht d4. Schlage.',
          instruction: 'Schlage auf d4 mit dem c-Bauern',
        },
        e4: {
          say: 'Und da ist das Gambit: c3, ein zweiter Bauer wird angeboten, um Linien zu öffnen. Wir nehmen an.',
        },
        e5: {
          say: 'Schlage auf c3.',
          instruction: 'Schlage auf c3 mit dem d-Bauern',
        },
        e6: {
          say: 'Weiß schlägt mit dem Springer zurück. Entwickle deinen.',
          instruction: 'Spiele den Springer nach c6',
        },
        e7: {
          say: 'Spiele e6. Solide, und es macht deinen Königsläufer frei.',
          instruction: 'Spiele e6',
        },
        e8: {
          say: 'Der weiße Läufer kommt nach c4. Dame nach c7: Sie steht auf der Diagonale, die direkt nach h2 führt, hinter den bald rochierten König.',
          instruction: 'Spiele die Dame nach c7',
          hint: 'Die Dame kommt nach c7, auf die Diagonale c7-h2.',
        },
        e9: {
          say: 'Weiß rochiert. Entwickle deinen Königsspringer.',
          instruction: 'Spiele den Springer nach f6',
        },
        e10: {
          say: 'Weiß spielt Dame nach e2. Jetzt der Köder: Springer nach g4. Er deckt das Feld h2, wohin deine Dame will.',
          instruction: 'Spiele den Springer nach g4',
          hint: 'Der Springer auf f6 springt nach g4. Schau, welches Feld er dort deckt.',
        },
        e11: {
          say: 'Weiß spielt h3, um ihn zu vertreiben. Das ist der Fehler: Der Bauer verlässt h2, und deine Dame muss dort nur noch landen, sofern du ein Tempo gewinnst.',
        },
        e12: {
          say: 'Springer nach d4. Du ziehst dich nicht zurück: Du greifst die weiße Dame an und gewinnst genau das Tempo, das du brauchst.',
          instruction: 'Spiele den Springer von c6 nach d4',
          hint: 'Der Springer auf c6 springt nach d4 und greift die Dame auf e2 an.',
        },
        e13: {
          say: 'Dein Springer wird geschlagen. Dame nach h2: Der Springer auf g4 deckt sie, der König kann nicht schlagen. Matt.',
          instruction: 'Spiele die Dame nach h2',
        },
        e14: {
          say: 'Zwei Figuren reichen, wenn eine das Zielfeld der anderen deckt. Es ist das lohnendste Muster im Schach, und du wirst es überall sehen.',
        },
        e15: {
          say: 'Du spielst Weiß. Der schwarze Springer ist gerade auf g4 gelandet, und die schwarze Dame schaut auf h2. h3 verliert auf der Stelle.',
        },
        e16: {
          say: 'Spiele g3. Der Bauer tritt in die Diagonale c7-h2: Die Dame hat keinen Weg mehr, und die Falle gibt es nicht mehr.',
          instruction: 'Spiele g3',
          hint: 'Vertreibe nicht den Springer. Schneide der Dame die Diagonale ab.',
        },
        e17: {
          say: 'Die Drohung ist tot, und du kannst dein Gambit fortsetzen. Merk dir die allgemeine Antwort: Gegen eine Batterie aus Dame und Figur ist es besser, die Linie zu versperren, als die Figur zu jagen.',
        },
      },
      'piege-francaise-avance': {
        title: 'Die Falle in der Französischen Vorstoßvariante',
        summary:
          'Du greifst den Bauern auf d4 dreimal an. Entwickelt Weiß den Läufer nach d3, bricht die Kette zusammen, und du gewinnst einen Bauern.',
        opening: 'Französische Verteidigung, Vorstoßvariante',
        risk: 'Nichts',
        theme: 'Überlasteter Verteidiger',
        caution:
          'Diese Falle gewinnt einen Bauern, keine Figur. Dafür kommt sie ständig vor, und der Verlustzug Ld3 ist vollkommen natürlich.',
        e1: {
          say: 'Die Französische Vorstoßvariante. Weiß schließt das Zentrum, und die ganze Partie dreht sich um einen einzigen Bauern: den auf d4.',
        },
        e2: {
          say: 'Französisch beginnt mit e6.',
          instruction: 'Spiele e6',
        },
        e3: {
          say: 'Und d5, um das Zentrum anzugreifen.',
          instruction: 'Spiele d5',
        },
        e4: {
          say: 'Weiß zieht e5 und schließt das Zentrum. Der Bauer auf e5 wird von d4 gedeckt, und d4 ist das eigentliche Ziel der ganzen Variante.',
        },
        e5: {
          say: 'Greif die Basis an: c5.',
          instruction: 'Spiele c5',
        },
        e6: {
          say: 'Weiß deckt mit c3. Nimm einen Angreifer dazu: Springer nach c6.',
          instruction: 'Spiele den Springer nach c6',
        },
        e7: {
          say: 'Und der dritte: Dame nach b6. Der Bauer auf d4 ist dreimal angegriffen und zweimal gedeckt.',
          instruction: 'Spiele die Dame nach b6',
          hint: 'Die Dame kommt nach b6, auf die Diagonale, die auf d4 und f2 zielt.',
        },
        e8: {
          say: 'Hier ist der Fehler: Läufer nach d3. Es sieht nach Entwicklung aus, aber es nimmt dem Springer auf b1 das Feld und deckt auf d4 nichts.',
        },
        e9: {
          say: 'Schlage auf d4.',
          instruction: 'Schlage auf d4 mit dem c-Bauern',
        },
        e10: {
          say: 'Weiß schlägt mit dem c-Bauern zurück. Schlage noch einmal, mit dem Springer.',
          instruction: 'Schlage auf d4 mit dem Springer',
          hint: 'Der Springer auf c6 schlägt auf d4, auch wenn er sofort zurückgeschlagen wird.',
        },
        e11: {
          say: 'Und du schlägst mit der Dame zurück. Sie landet auf d4 und greift dabei den Läufer auf d3 an.',
          instruction: 'Schlage auf d4 mit der Dame',
        },
        e12: {
          say: 'Ein sauberer Bauer, und der weiße Läufer muss auch noch ziehen. Der Mechanismus: Zähl Angreifer und Verteidiger eines Bauern und schlag zu, sobald die Rechnung kippt.',
        },
        e13: {
          say: 'Du spielst Weiß. Der Bauer auf d4 ist dreimal angegriffen. Ld3 verliert einen Bauern. Finde den Zug, der die Rechnung hält.',
        },
        e14: {
          say: 'Läufer nach e2. Bescheiden, aber er lässt d3 für den Springer frei und nimmt d4 keinen Verteidiger.',
          instruction: 'Spiele den Läufer nach e2',
          hint: 'Der Läufer auf f1 kommt heraus, aber nicht auf das Feld, das am aktivsten aussieht.',
        },
        e15: {
          say: 'Die Rechnung geht auf, und die Stellung bleibt spielbar. Merk dir: In einer geschlossenen Struktur ist das aktivste Feld nicht immer das richtige, es entscheidet die Zahl der Verteidiger.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Die Falle im Angenommenen Damengambit',
        summary:
          'Schwarz nimmt deinen Bauern auf c4 und will ihn mit b5 behalten. Zwei Züge später nimmst du den Turm.',
        opening: 'Angenommenes Damengambit',
        risk: 'Ein Bauer',
        theme: 'Offene lange Diagonale',
        caution:
          'Die Falle schnappt nur zu, wenn Schwarz b5 spielt und dann auf b5 mit dem c-Bauern zurückschlägt. Wer korrekt spielt, gibt den Bauern zurück, und nichts passiert.',
        e1: {
          say: 'Das Damengambit: Du bietest den Bauern auf c4 an. Ihn zu nehmen ist völlig spielbar, ihn behalten zu wollen nicht.',
        },
        e2: {
          say: 'Wir beginnen mit d4.',
          instruction: 'Spiele d4',
        },
        e3: {
          say: 'Und c4, das Gambit. Schwarz nimmt.',
          instruction: 'Spiele c4',
        },
        e4: {
          say: 'Spiele ruhig e3. Du bereitest vor, den Bauern mit dem Läufer zurückzuholen, und wartest ab, ob Schwarz ihn halten will.',
          instruction: 'Spiele e3',
          hint: 'Ein bescheidener Bauernzug, der die Diagonale des Läufers auf f1 öffnet.',
        },
        e5: {
          say: 'Und da ist b5. Schwarz will den Bauern um jeden Preis behalten. Sieh, was das bewirkt hat: Das Feld b7 ist leer, und die lange Diagonale führt zum Turm auf a8.',
        },
        e6: {
          say: 'a4. Du greifst die Kette an der Basis an.',
          instruction: 'Spiele a4',
        },
        e7: {
          say: 'Schwarz deckt mit c6. Schlage auf b5.',
          instruction: 'Schlage auf b5 mit dem a-Bauern',
        },
        e8: {
          say: 'Schwarz schlägt mit dem c-Bauern zurück, und das ist der entscheidende Fehler. Jetzt ist auch das Feld c6 leer: Die Diagonale f3-a8 ist völlig frei.',
        },
        e9: {
          say: 'Dame nach f3. Sie schaut quer übers ganze Brett auf den Turm auf a8.',
          instruction: 'Spiele die Dame nach f3',
          hint: 'Die Dame kommt nach f3, auf die Diagonale über e4, d5, c6 und b7.',
        },
        e10: {
          say: 'Schwarz stellt den Springer auf c6 dazwischen, aber nichts deckt ihn. Nimm ihn mit Schach.',
          instruction: 'Schlage auf c6 mit der Dame',
        },
        e11: {
          say: 'Schwarz zieht den Läufer auf d7 dazwischen. Nimm den Turm.',
          instruction: 'Schlage auf a8 mit der Dame',
        },
        e12: {
          say: 'Ein Turm für einen Bauern. Die Lektion gilt für jedes Gambit: Nicht der genommene Bauer ist das Problem, sondern die Reihe von Bauernzügen, die du erfindest, um ihn zu behalten.',
        },
        e13: {
          say: 'Du spielst Schwarz, du hast den Bauern auf c4, und Weiß spielt a4. Mit c6 zu decken öffnet die Diagonale. Es gibt etwas viel Besseres.',
        },
        e14: {
          say: 'Spiele e6. Du lässt den Bauern los und entwickelst dich: So wurde das Angenommene Damengambit immer gespielt.',
          instruction: 'Spiele e6',
          hint: 'Hör auf, den Bauern zu decken. Öffne deinen Königsläufer.',
        },
        e15: {
          say: 'Weiß holt den Bauern zurück, du hast eine gesunde Stellung, und dein Turm auf a8 steht noch da. Ein im richtigen Moment zurückgegebener Bauer ist besser als ein im falschen behaltener.',
        },
      },
      'piege-ecossaise': {
        title: 'Die Schottische Falle',
        summary:
          'Weiß tauscht zu früh auf c6. Deine Dame trifft zugleich f2 und den Springer, und du kommst mit einem Mehrbauern heraus, während der weiße König in der Mitte feststeckt.',
        opening: 'Schottische Partie',
        risk: 'Nichts',
        theme: 'Doppelangriff mit der Dame',
        caution:
          'Diese Falle gewinnt einen Bauern und das weiße Rochaderecht, keine Figur. Weiß hat eine bessere Verteidigung als die hier gezeigte: Der Gewinn ist bescheiden, aber echt.',
        e1: {
          say: 'Schottisch öffnet das Zentrum sehr früh. Das gibt beiden Seiten Spiel, und es hinterlässt ein schwaches Feld: f2.',
        },
        e2: {
          say: 'Antworte im Zentrum.',
          instruction: 'Spiele e5',
        },
        e3: {
          say: 'Decke deinen Bauern.',
          instruction: 'Spiele den Springer nach c6',
        },
        e4: {
          say: 'Weiß zieht d4, Schottisch. Schlage.',
          instruction: 'Schlage auf d4 mit dem e-Bauern',
        },
        e5: {
          say: 'Weiß schlägt mit dem Springer zurück. Läufer nach c5: Er kommt heraus und zielt auf f2, das schwächste Feld im weißen Lager.',
          instruction: 'Spiele den Läufer nach c5',
        },
        e6: {
          say: 'Und hier ist der Fehler: Weiß tauscht auf c6. Es sieht harmlos aus, gibt aber die Deckung von f2 auf und lässt einen Springer ungeschützt.',
        },
        e7: {
          say: 'Dame nach f6. Sie greift f2 und den Springer auf c6 in einem Zug an.',
          instruction: 'Spiele die Dame nach f6',
          hint: 'Die Dame kommt nach f6: Schau auf die f-Linie und die sechste Reihe.',
        },
        e8: {
          say: 'Weiß deckt f2 mit der Dame auf d2. Der Springer auf c6 ist jetzt völlig ungedeckt, aber es gibt etwas Besseres, als ihn zu nehmen.',
        },
        e9: {
          say: 'Schlage auf f2 mit Schach. Du gibst deine Dame her, und du weißt, was du zurückbekommst.',
          instruction: 'Schlage auf f2 mit der Dame, mit Schach',
          hint: 'Zähl die Figuren, die fallen werden, bevor du über den Zug urteilst.',
        },
        e10: {
          say: 'Weiß schlägt zurück. Läufer nach f2, wieder Schach, und diesmal nimmst du die weiße Dame.',
          instruction: 'Schlage auf f2 mit dem Läufer',
        },
        e11: {
          say: 'Der König schlägt zurück. Und jetzt holst du dir den Springer auf c6.',
          instruction: 'Schlage auf c6 mit dem d-Bauern',
        },
        e12: {
          say: 'Rechne zusammen: ein Mehrbauer, und der weiße König in der Mitte, der nie mehr rochieren kann. Das ist wenig, und es ist viel: Auf diesem Niveau verliert ein König, der nie rochiert, oft von allein.',
        },
        e13: {
          say: 'Du spielst Weiß, Springer auf d4, schwarzer Läufer auf c5. Der Tausch auf c6 verschenkt einen Bauern. Entwickle dich stattdessen.',
        },
        e14: {
          say: 'Läufer nach e3. Du deckst deinen Springer auf d4, stützt indirekt f2 und bietest den Tausch des lästigen Läufers an.',
          instruction: 'Spiele den Läufer nach e3',
          hint: 'Entwickle den Damenläufer und stütze dabei den Springer auf d4.',
        },
        e15: {
          say: 'Die schwarze Dame kommt nach f6, aber f2 ist gedeckt, und nichts hängt. Merk dir: Ein Tausch, der „vereinfacht“, ist oft ein geschenktes Tempo. Prüfe, was er nicht mehr deckt.',
        },
      },
    },
    repertoire: {
      title: 'Die Eröffnungen verstehen',
      description:
        'Die sechs Eröffnungen, denen du am häufigsten begegnest, erklärt über ihre Ideen und nicht über ihre Varianten. Das Ziel: im 8. Zug wissen, was zu tun ist, auch wenn die Gegenseite nicht nach Buch gespielt hat.',
      italienne: {
        title: 'Die Italienische Partie',
        summary: 'Die älteste, die natürlichste. Alle Figuren Richtung Zentrum, ohne Umwege.',
        e1: {
          say: 'Italienisch ist die direkteste Entwicklung, die es gibt. Bauer ins Zentrum, Springer, Läufer. Drei Züge, drei beachtete Grundsätze.',
        },
        e2: {
          say: 'Beginne mit dem Königsbauern.',
          instruction: 'Spiele e4',
        },
        e3: {
          say: 'Springer nach f3. Er greift den Bauern auf e5 an und schaut aufs Zentrum.',
          instruction: 'Spiele den Springer nach f3',
        },
        e4: {
          say: 'Und jetzt der Zug, der der Eröffnung ihren Namen gibt: Läufer nach c4. Er zielt auf f7, das schwächste Feld im schwarzen Lager, solange der König nicht rochiert hat.',
          instruction: 'Spiele den Läufer nach c4',
          hint: 'Der Läufer auf f1 kommt über die Diagonale nach c4.',
        },
        e5: {
          say: 'Das ist die typische Stellung. Beide Seiten haben einen Bauern im Zentrum, einen Springer und einen Läufer draußen. Das ist das Giuoco Piano, „das ruhige Spiel“.',
        },
        e6: {
          say: 'Die weiße Idee ab hier: rochieren, dann c3 und d4, um ein großes Bauernzentrum zu errichten. Die schwarze Idee: dasselbe gespiegelt, mit c6 und d5.',
        },
        e7: {
          say: 'Die Falle, die du kennen musst: Spiele nie die Dame nach h5 in der Hoffnung auf ein schnelles Matt. Schwarz pariert und jagt die Dame, während er sich entwickelt. Du verlierst drei Tempi, er gewinnt drei.',
        },
      },
      espagnole: {
        title: 'Die Spanische Partie',
        summary: 'Seit hundertfünfzig Jahren die meistgespielte Eröffnung auf höchstem Niveau.',
        e1: {
          say: 'Derselbe Anfang wie im Italiener, aber der Läufer geht nach b5 statt nach c4. Diese kleine Änderung verwandelt die ganze Partie.',
        },
        e2: {
          say: 'Spiele den Läufer nach b5. Er greift den Springer auf c6 an, der den Bauern auf e5 deckt.',
          instruction: 'Spiele den Läufer nach b5',
        },
        e3: {
          say: 'Schwarz antwortet fast immer a6, um den Läufer zu vertreiben. Das ist der Morphy-Zug, und er stellt eine Frage: Schlägt der Läufer oder zieht er sich zurück?',
        },
        e4: {
          say: 'Das Schlagen auf c6 gibt Schwarz Doppelbauern, aber das Läuferpaar: Das ist die Abtauschvariante, spielbar und einfach. Der Rückzug nach a4 hält die Spannung: Das ist die Hauptvariante, die alle Weltmeister gespielt haben.',
        },
        e5: {
          say: 'Die tiefe Idee des Spaniers: Die Drohung gegen c6 wirkt nicht sofort, denn wer gleich den Bauern auf e5 nimmt, verliert eine Figur auf d4. Es ist ein **langfristiger** Druck, der Schwarz zwanzig Züge lang stört.',
        },
        e6: {
          say: 'Merk dir vor allem das: Im Spanier spielt Weiß langsam. c3, d3, Sbd2, Sf1, Sg3: Der Springer wandert um das ganze Brett, um beim Angriff dabei zu sein. Das nennt man das spanische Manöver.',
        },
      },
      sicilienne: {
        title: 'Die Sizilianische Verteidigung',
        summary: 'Die kämpferischste Antwort auf 1.e4. Unausgewogen ab dem ersten Zug.',
        e1: {
          say: 'Auf 1.e4 antwortet Sizilianisch mit c5. Nicht mit e5, das ein symmetrisches Spiel ergibt: c5 schafft sofort ein Ungleichgewicht.',
        },
        e2: {
          say: 'Spiele c5. Dieser eine Zug öffnet die Tür zu Tausenden Varianten, aber die Idee dahinter ist immer dieselbe.',
          instruction: 'Spiele den Bauern nach c5',
        },
        e3: {
          say: 'Warum c5 statt e5? Weil der c-Bauer d4 angreift, ohne die Diagonale des schwarzen Läufers zu versperren, und vor allem, weil Schwarz nach dem Tausch auf d4 zwei Zentrumsbauern gegen einen hat.',
        },
        e4: {
          say: 'Nach d4 cxd4 nimmt Weiß mit dem Springer zurück. Schau dir die Struktur an: Schwarz hat einen Flügelbauern gegen einen Zentrumsbauern getauscht. Das ist ein kleiner dauerhafter Gewinn.',
        },
        e5: {
          say: 'Dafür liegt Weiß in der Entwicklung vorn und hat die offene d-Linie. Sizilianisch ist eine Wette: Struktur gegen Zeit.',
        },
        e6: {
          say: 'Weiß greift meist am Königsflügel an, Schwarz am Damenflügel über die c-Linie. Es sind zwei parallele Wettrennen, und das macht diese Partien so scharf.',
        },
        e7: {
          say: 'Wenn du anfängst, merk dir nur: Spiele c5, d6, Sf6, Sc6, e6, dann Le7 und rochiere. Das ist der Scheveninger Aufbau, und er hält gegen alles.',
        },
      },
      francaise: {
        title: 'Die Französische Verteidigung',
        summary: 'Fest wie ein Fels, mit einem einzigen Makel und einem Plan, ihn zu beheben.',
        e1: {
          say: 'Französisch antwortet auf 1.e4 mit e6. Ein bescheidener Zug, der d5 vorbereitet, um sofort das Zentrum anzugreifen.',
        },
        e2: {
          say: 'Spiele e6. Ein ruhiger Zug, der aber die eigentliche Antwort im nächsten vorbereitet.',
          instruction: 'Spiele den Bauern nach e6',
        },
        e3: {
          say: 'Und jetzt d5, der eigentliche Zug des Franzosen: Schwarz greift das weiße Zentrum frontal an.',
          instruction: 'Spiele den Bauern nach d5',
        },
        e4: {
          say: 'Die Struktur ist sehr solide: zwei Bauern, die sich gegenseitig decken. Aber sie hat einen berühmten Makel: Der weißfeldrige Läufer ist hinter den eigenen Bauern auf e6 und d5 eingesperrt.',
        },
        e5: {
          say: 'Man nennt ihn den „schlechten französischen Läufer“. Der ganze schwarze Plan besteht darin, ihm einen Ausweg zu finden: entweder mit b6 und La6 oder mit f6, um die Diagonale zu öffnen.',
        },
        e6: {
          say: 'Der andere, systematische Plan von Schwarz: die Basis der weißen Bauernkette mit c5 angreifen. Im Franzosen kommt c5 früher oder später fast immer.',
        },
      },
      'gambit-dame': {
        title: 'Das Damengambit',
        summary:
          'Ein angebotener Bauer, der gar nicht wirklich angeboten wird. Die solideste Eröffnung nach 1.d4.',
        e1: {
          say: 'Nach 1.d4 d5 spielt Weiß c4. Man nennt es Gambit, aber das Wort passt nicht ganz: Der Bauer wird nicht wirklich hergegeben.',
        },
        e2: {
          say: 'Spiele c4 und greife den Bauern auf d5 von der Seite an. Das ist das Damengambit.',
          instruction: 'Spiele den Bauern nach c4',
        },
        e3: {
          say: 'Schlägt Schwarz auf c4, holt Weiß den Bauern mühelos mit e3 und dann Lxc4 zurück. Inzwischen hat Weiß das Zentrum besetzt. Schlagen heißt also nicht, einen Bauern zu gewinnen, sondern das Zentrum aufzugeben.',
        },
        e4: {
          say: 'Die eigentliche Frage an Schwarz lautet: Wie deckt man d5? Mit e6 ist es das Abgelehnte Damengambit, solide, aber es sperrt den Läufer ein. Mit c6 ist es Slawisch, das den Läufer frei lässt.',
        },
        e5: {
          say: 'Der weiße Plan ist in all diesen Varianten derselbe: Sc3, Sf3, Lg5 zur Fesselung, e3, Ld3, Rochade, dann im richtigen Moment e4, um das Zentrum zu öffnen.',
        },
        e6: {
          say: 'Merk dir das allgemeine Prinzip von 1.d4: Diese Partien sind langsamer als die mit 1.e4. Man manövriert, man verbessert seine Figuren, und der Vorteil entsteht in zwanzig Zügen statt in zehn.',
        },
      },
      'est-indienne': {
        title: 'Die Königsindische Verteidigung',
        summary: 'Der Gegenseite das Zentrum überlassen… um es danach umso besser zu zerstören.',
        e1: {
          say: 'Königsindisch stellt alles Gelernte auf den Kopf: Schwarz lässt Weiß absichtlich das ganze Zentrum besetzen.',
        },
        e2: {
          say: 'Zuerst Springer nach f6.',
          instruction: 'Spiele den Springer nach f6',
        },
        e3: {
          say: 'Dann g6, um das Fianchetto des Läufers vorzubereiten.',
          instruction: 'Spiele den Bauern nach g6',
        },
        e4: {
          say: 'Und der Läufer nach g7. Er bestreicht die lange Diagonale, direkt auf das Zentrum und den weißen Damenflügel.',
          instruction: 'Spiele den Läufer nach g7',
        },
        e5: {
          say: 'Das ist die Idee: Der Läufer auf g7 und der Springer auf f6 drücken aus der Ferne auf das weiße Zentrum. Schwarz besetzt es nicht, Schwarz zielt darauf.',
        },
        e6: {
          say: 'Der klassische Plan von Schwarz: rochieren, d6 spielen, dann e5, um im Zentrum zuzuschlagen. Schließt Weiß mit d5, startet Schwarz f5, f4, g5 und greift den König an. Das gehört zu den wildesten Partien im Schach.',
        },
        e7: {
          say: 'Achtung: Diese Eröffnung ist anspruchsvoll. Sie verlangt, abzuwarten, während die Gegenseite aufbaut, ohne in Panik zu geraten. Spiele sie erst, wenn du dich in geschlossenen Stellungen wohlfühlst.',
        },
      },
    },
    ouverture: {
      title: 'Gut eröffnen',
      description:
        'Drei Prinzipien genügen, um die ersten zehn Züge jeder Partie ordentlich zu spielen, ohne eine einzige Variante auswendig zu lernen.',
      'principes-ouverture': {
        title: 'Die drei Prinzipien',
        summary: 'Zentrum, Entwicklung, Königssicherheit. Alles andere ergibt sich daraus.',
        e1: {
          say: 'Die Eröffnung hat drei Ziele, und nur drei. Das Zentrum besetzen. Die Figuren herausbringen. Den König in Sicherheit bringen. Dienen deine ersten zehn Züge diesen drei Zielen, spielst du gut.',
        },
        e2: {
          say: 'Erstes Prinzip: das Zentrum. Rück einen Zentralbauern zwei Felder vor. Spiel e4.',
          instruction: 'Spiel den Bauern nach e4',
          hint: 'Der Bauer auf e2 rückt zwei Felder vor.',
        },
        e3: {
          say: 'Hervorragend. Dieser Bauer beherrscht d5 und f5 und öffnet die Diagonale deines Läufers und die deiner Dame. Ein Zug, drei Vorteile.',
        },
        e4: {
          say: 'Zweites Prinzip: die Entwicklung. Bring eine Leichtfigur in Richtung Zentrum heraus. Der Springer nach f3 ist der natürlichste Zug: Er greift schon den Bauern auf e5 an.',
          instruction: 'Spiel den Springer nach f3',
          hint: 'Der Springer auf g1 springt nach f3.',
        },
        e5: {
          say: 'Weiter so: Bring deinen Läufer heraus. Auf c4 zielt er auf f7, den schwächsten Punkt im schwarzen Lager zu Beginn der Partie.',
          instruction: 'Spiel den Läufer nach c4',
          hint: 'Der Läufer auf f1 kommt über die Diagonale heraus.',
        },
        e6: {
          say: 'Drittes Prinzip: die Sicherheit. Beide Figuren am Königsflügel sind draußen, du kannst also rochieren. Tu es jetzt.',
          instruction: 'Rochiere kurz',
          hint: 'Nimm den König und stell ihn auf g1.',
        },
        e7: {
          say: 'In vier Zügen hast du einen Bauern im Zentrum, zwei entwickelte Figuren und einen sicheren König. Das ist eine perfekte Eröffnung, und du hast nichts auswendig gelernt.',
        },
      },
      'erreurs-ouverture': {
        title: 'Die vier klassischen Fehler',
        summary: 'Was am Anfang alle machen, und warum es so teuer ist.',
        e1: {
          say: 'Fehler Nummer eins: die Dame zu früh herausbringen. Es ist verlockend, sie ist mächtig. Schauen wir, was passiert.',
        },
        e2: {
          say: 'Weiß spielt die Dame nach h5. Sie droht matt auf f7, aber Schwarz wehrt das leicht ab und jagt sie dann, während sich die schwarzen Figuren mit Tempogewinn entwickeln.',
        },
        e3: {
          say: 'Schwarz bringt einen Springer heraus und verteidigt dabei. Schwarz entwickelt sich, Weiß nicht. Jeder Zug, der die Dame jagt, gewinnt ein Tempo.',
        },
        e4: {
          say: 'Fehler Nummer zwei: in der Eröffnung zweimal mit derselben Figur ziehen. Jeder Zug sollte eine **neue** Figur herausbringen. Acht Figuren wollen entwickelt werden, und dafür bleiben nur etwa zehn Züge.',
        },
        e5: {
          say: 'Fehler Nummer drei: unnütze Bauernzüge am Rand. a3 und h3 entwickeln nichts, nehmen kein Zentrum und schwächen die Stellung ein wenig. Zwei verlorene Züge.',
        },
        e6: {
          say: 'Fehler Nummer vier: den König ziehen. Er bleibt nicht nur in der Mitte, er verliert auch für immer das Recht zu rochieren. Die Partie wird sehr unangenehm.',
        },
        e7: {
          say: 'Merk dir nur das: jeden Zug eine neue Figur, Richtung Zentrum, und die Rochade vor dem zehnten Zug. Das allein erspart dir achtzig Prozent der schlechten Eröffnungen.',
        },
      },
    },
    milieu: {
      title: 'Das Mittelspiel',
      description:
        'Die Figuren sind draußen, der König ist sicher … und jetzt? So findest du einen Plan, statt aufs Geratewohl zu spielen.',
      'colonnes-ouvertes': {
        title: 'Offene Linien',
        summary: 'Eine Linie ohne Bauern ist eine Autobahn. Sie gehört den Türmen.',
        e1: {
          say: 'Eine offene Linie ist eine Linie ganz ohne Bauern, weder weiße noch schwarze. Hier hat sich gerade die d-Linie geöffnet: Sie ist der Weg ins gegnerische Lager.',
        },
        e2: {
          say: 'Stell deinen Turm darauf. Im Mittelspiel und im Endspiel ist ein Turm auf einer offenen Linie viel mehr wert als ein Turm, der hinter seinen Bauern festsitzt.',
          instruction: 'Spiel einen Turm nach d1',
          hint: 'Bring einen deiner Türme nach d1, hinter deine Dame.',
        },
        e3: {
          say: 'Das Prinzip geht weiter: Zwei verdoppelte Türme auf derselben offenen Linie sind fast unwiderstehlich. Und ein Turm, der die siebte Reihe erreicht, frisst dort die Bauern.',
        },
        e4: {
          say: 'Ist keine Linie offen, such eine **halboffene**: ohne eigenen Bauern, aber mit einem gegnerischen. Dieser Bauer wird zum festen Ziel.',
        },
      },
      'avant-poste': {
        title: 'Der Vorposten',
        summary:
          'Ein vorgeschobenes Feld, auf dem dein Springer unantastbar ist. Der Traum jeder Figur.',
        e1: {
          say: 'Ein Vorposten ist ein vorgeschobenes Feld im gegnerischen Lager, gedeckt von einem deiner Bauern, das nie ein gegnerischer Bauer angreifen kann.',
        },
        e2: {
          say: 'Der Springer auf e5 steht hier auf einem Vorposten: Kein schwarzer Bauer kann ihn je vertreiben, weil die schwarzen Bauern der d- und der f-Linie schon vorbei sind oder fehlen. Er bleibt dort die ganze Partie.',
        },
        e3: {
          say: 'Ein Springer auf einem Vorposten mitten im gegnerischen Lager ist oft einen Turm wert. Such diese Felder systematisch: Sie entstehen, sobald auf der anderen Seite Bauern vorrücken.',
        },
      },
      'securite-roi': {
        title: 'Königssicherheit',
        summary: 'Drei unberührte Bauern vor ihm, sonst kommt der Angriff.',
        e1: {
          say: 'Ein rochierter König mit drei unberührten Bauern vor sich ist sehr schwer anzugreifen. Diese Aufstellung gilt es zu erhalten.',
        },
        e2: {
          say: 'Jeder Bauer, der vor dem König vorrückt, schafft eine dauerhafte Schwäche. Hier hat g6 die Felder f6 und h6 geschwächt, und vor allem die lange Diagonale.',
        },
        e3: {
          say: 'Eine einfache Regel: Rück die Bauern vor deinem König nur vor, wenn du musst oder wenn du ein Fluchtfeld brauchst. Jeder Zug damit ist eine Tür, die du öffnest.',
        },
        e4: {
          say: 'Und die Folgerung: Greifst du einen König an, zähl seine Verteidiger. Hast du mehr angreifende Figuren, als Verteidiger um ihn stehen, starte den Angriff. Sonst verbessere erst deine Figuren.',
        },
      },
    },
    finale: {
      title: 'Endspiele',
      description:
        'Wenige Figuren, sehr viel Genauigkeit. Hier werden ausgeglichene Partien gewonnen, und hier haben die meisten im Verein nie etwas gelernt.',
      'roi-actif': {
        title: 'Der König wird zur Figur',
        summary: 'Die ganze Partie hat er sich versteckt. Im Endspiel geht er an die Front.',
        e1: {
          say: 'Solange die Damen auf dem Brett sind, versteckt sich der König. Sobald sie verschwinden, ändert sich alles: Der König wird zur Angriffsfigur, etwa so stark wie ein Springer.',
        },
        e2: {
          say: 'Im Endspiel ist der erste Reflex immer derselbe: Zentralisiere deinen König. Ein König in der Mitte erreicht beide Flügel; ein König in der Ecke kommt immer zu spät.',
        },
        e3: {
          say: 'Geh mit deinem König in Richtung Zentrum.',
          instruction: 'Zieh den König vor',
          hint: 'Der König macht einen Schritt in Richtung Zentrum.',
        },
        e4: {
          say: 'Wer im Endspiel vergisst, den König zu aktivieren, verliert Stellungen, die gut zu halten wären. Ab 1200 Elo ist das wohl der teuerste Fehler.',
        },
      },
      opposition: {
        title: 'Die Opposition',
        summary: 'Das Duell der Könige, das jedes Bauernendspiel entscheidet.',
        e1: {
          say: 'Zwei Könige stehen sich gegenüber, ein Feld dazwischen: Das ist die Opposition. Und hier das Paradox: Wer ziehen **muss**, verliert sie, weil dieser König weichen muss.',
        },
        e2: {
          say: 'Hier ist Weiß am Zug, also hat Schwarz die Opposition. Der weiße König muss zur Seite gehen, und der schwarze König rückt vor.',
        },
        e3: {
          say: 'Darum ist sie entscheidend. König und Bauer gegen König: Behält der verteidigende König die Opposition vor dem Bauern, ist die Partie remis. Verliert er sie, kommt der Bauer durch.',
        },
        e4: {
          say: 'Die Gewinntechnik: Rück mit dem **König** vor dem Bauern vor. Der König macht den Weg frei, der Bauer folgt. Zuerst den Bauern zu ziehen ist der klassische Fehler, der aus einem Sieg ein Remis macht.',
        },
        e5: {
          say: 'Merk dir die Formel: Im Bauernendspiel geht der König voran. Immer.',
        },
      },
      'regle-du-carre': {
        title: 'Die Quadratregel',
        summary: 'Ein Blick sagt dir, ob ein König einen Bauern einholt.',
        e1: {
          say: 'Dein Bauer auf a2 will zur Dame werden. Der schwarze König auf h4 ist weit weg. Holt er ihn ein? Es gibt einen Trick, um das in einer Sekunde zu beantworten, ohne zu zählen.',
        },
        e2: {
          say: 'Zeichne ein Quadrat, dessen eine Seite vom Bauern bis zu seinem Umwandlungsfeld reicht. Hier von a2 bis a8: sechs Felder. Das Quadrat ist also sechs mal sechs, von a2 bis f8.',
        },
        e3: {
          say: 'Die Regel: Steht der gegnerische König **innerhalb** dieses Quadrats oder kann er es betreten, holt er den Bauern ein. Steht er außerhalb und du bist am Zug, kommt der Bauer durch.',
        },
        e4: {
          say: 'Hier steht der schwarze König auf h4, außerhalb des Quadrats. Rückst du den Bauern vor, holt er ihn nie ein. Eine geometrische Regel, ganz ohne Rechnen.',
        },
        e5: {
          say: 'Achtung: Das Quadrat schrumpft mit jedem Bauernzug, aber ein Bauer auf seiner zweiten Reihe darf zwei Felder vorrücken, also zählt man das Quadrat dann ab der dritten Reihe.',
        },
      },
      'pion-passe': {
        title: 'Der Freibauer',
        summary: 'Kein gegnerischer Bauer kann ihn mehr aufhalten. Im Endspiel ist er Gold wert.',
        e1: {
          say: 'Ein Freibauer ist ein Bauer, den kein gegnerischer Bauer mehr aufhalten kann: weder auf seiner Linie noch auf den Nachbarlinien. Er muss nur noch laufen.',
        },
        e2: {
          say: 'Im Endspiel zwingt ein Freibauer die andere Seite, eine Figur zu seiner Bewachung abzustellen. Das ist ein enormer Vorteil, selbst wenn er nie zur Dame wird.',
        },
        e3: {
          say: 'Noch besser: der **gedeckte** Freibauer, den ein anderer Bauer stützt. Der gegnerische König kann ihn weder schlagen noch dauerhaft blockieren.',
        },
        e4: {
          say: 'Und die Tarrasch-Regel, die du dir unbedingt merken solltest: Türme gehören **hinter** die Freibauern. Hinter den eigenen, um ihn vorzuschieben, hinter den gegnerischen, um ihn aufzuhalten.',
        },
      },
      'finales-de-tours': {
        title: 'Turmendspiele',
        summary:
          'Philidor, um das Remis zu retten, Lucena, um zu gewinnen. Die zwei Stellungen, die man auswendig kennen muss.',
        e1: {
          say: 'Fast die Hälfte aller Endspiele sind Turmendspiele, und zwei Stellungen geben dir das Wesentliche. Hier die erste, die Philidor-Stellung. Du verteidigst mit Schwarz und hast einen Bauern weniger. Dein König steht vor dem Bauern. Dein Turm hält deine dritte Reihe, hier die sechste: Der weiße König kommt nicht voran.',
        },
        e2: {
          say: 'Weiß hatte nur einen Weg, um voranzukommen: den Bauern vorrücken. Aber jetzt hat der weiße König vor sich keinen Schutz mehr. Das ist das Signal: Dein Turm verlässt die sechste Reihe und geht ganz nach hinten, um von dort Schach zu geben.',
          instruction: 'Zieh den Turm ganz nach hinten',
          hint: 'Der Turm geht auf der b-Linie hinunter, so weit weg vom weißen König wie möglich: nach b1.',
        },
        e3: {
          say: 'Der weiße König kommt näher und droht matt auf a8. Keine Panik: Schach von hinten.',
          instruction: 'Gib Schach auf der f-Linie',
          hint: 'Der Turm gleitet auf der ersten Reihe von b1 nach f1: Schach dem weißen König.',
        },
        e4: {
          say: 'Und so geht es weiter: Schach, Schach, Schach. Der weiße König kann sich nirgends verstecken, sein Bauer steht jetzt vor ihm, nicht hinter ihm. Läuft er vor den Schachs davon, fällt der Bauer. Das ist remis. Merk dir: Turm auf die sechste Reihe, solange der Bauer sie nicht erreicht hat, und ganz nach hinten, sobald er dort ist.',
        },
        e5: {
          say: 'Zweite Stellung, die Lucena-Stellung. Diesmal greifst du an, mit Weiß. Dein Bauer ist einen Schritt von der Dame entfernt, dein König steht vor ihm. Dein Turm lässt den schwarzen König nicht über die f-Linie. Das Problem: Dein König ist eingesperrt. Kommt er heraus, jagt ihn der schwarze Turm mit Schachs.',
        },
        e6: {
          say: 'Die Antwort heißt Brückenbau. Bevor dein König herauskommt, bring den Turm auf die vierte Reihe. Dort wird er später zum Schutz.',
          instruction: 'Bring den Turm nach f4',
          hint: 'Der Turm geht von f1 nach f4 und bleibt auf der f-Linie.',
        },
        e7: {
          say: 'Jetzt kommt der König heraus.',
          instruction: 'Bring den König nach e7',
          hint: 'Der König geht nach e7, neben seinen Bauern, der gedeckt bleibt.',
        },
        e8: {
          say: 'Schach. Dein König läuft im Zickzack zu deinem Turm hinunter und lässt den Bauern nie los.',
          instruction: 'Spiel den König nach d6',
          hint: 'Auf d6 deckt der König weiter den Bauern auf d7.',
        },
        e9: {
          say: 'Noch ein Schach. Der Zickzack geht weiter.',
          instruction: 'Spiel den König nach e6',
          hint: 'Auf e6 deckt der König weiter den Bauern auf d7.',
        },
        e10: {
          say: 'Noch eins. Nur ein Schritt fehlt.',
          instruction: 'Spiel den König nach d5',
          hint: 'Der König geht nach d5. Direkt dahinter liegt d4 auf der Reihe deines Turms.',
        },
        e11: {
          say: 'Darum hat dein Turm auf der vierten Reihe gewartet. Stell ihn dazwischen: Das ist die Brücke. Vom König gedeckt, beendet er die Schachs endgültig.',
          instruction: 'Stell den Turm auf d4 dazwischen',
          hint: 'Der Turm gleitet von f4 nach d4, zwischen deinen König und den schwarzen Turm.',
        },
        e12: {
          say: 'Keine Schachs mehr: Der Bauer wird zur Dame. Merk dir die zwei Verfahren. In der Verteidigung Philidor: Turm auf die sechste Reihe, dann ganz nach hinten, sobald der Bauer vorrückt. Im Angriff Lucena: Turm auf die vierte Reihe, dann kommt der König heraus, und der Turm baut die Brücke.',
        },
      },
    },
    tactique: {
      title: 'Taktik',
      description:
        'Die Motive, die Material gewinnen. Kein Kapitel bringt unter 1500 so viel: Die meisten Partien gehen durch eines dieser Dinge verloren.',
      'piece-en-prise': {
        title: 'Die hängende Figur',
        summary: 'Der Hauptgrund für verlorene Partien. Ein Reflex von zwei Sekunden genügt.',
        e1: {
          say: 'Eine hängende Figur ist eine angegriffene Figur, die niemand deckt. Hier wird der schwarze Bauer auf e5 vom Springer angegriffen, und keine schwarze Figur schützt ihn.',
        },
        e2: {
          say: 'Schlag ihn. Er ist umsonst.',
          instruction: 'Schlag den Bauern auf e5',
          hint: 'Der Springer springt von f3 nach e5.',
        },
        e3: {
          say: 'Diesen Reflex musst du aufbauen. Stell dir vor **jedem** Zug zwei Fragen. Erstens: Was greift die andere Seite an? Zweitens: Was lässt sie ungedeckt?',
        },
        e4: {
          say: 'Trotzdem Vorsicht: Hier hat Schwarz den Bauern mit dem Springer auf c6 gedeckt. Schlagen wäre jetzt ein normaler Tausch, kein Geschenk. Eine Figur, die angegriffen **und gedeckt** ist, hängt nicht.',
        },
      },
      fourchette: {
        title: 'Die Gabel',
        summary: 'Eine Figur, zwei Ziele. Alles lässt sich nicht retten.',
        e1: {
          say: 'Eine Gabel ist eine Figur, die zwei zugleich angreift. Der Springer ist darin unschlagbar, weil er springt und man ihn schlecht kommen sieht.',
        },
        e2: {
          say: 'Schau: Erreicht der Springer c7, greift er gleichzeitig den König auf e8 und den Turm auf a8 an.',
        },
        e3: {
          say: 'Du bist dran. Der Springer steht jetzt auf b5, einen Sprung von c7 entfernt. Stell ihn auf das Feld und sieh, was mit Schwarz passiert.',
          instruction: 'Spiel den Springer nach c7',
          hint: 'Von b5 springt der Springer nach c7: Schach dem König, und der Turm ist zugleich getroffen.',
        },
        e4: {
          say: 'Der schwarze König musste auf das Schach reagieren. Er hatte keine Wahl, und genau das ist die Stärke der Königsgabel: Während er sich rettet, lässt er den Turm im Stich. Schlag ihn.',
          instruction: 'Schlag den Turm auf a8',
          hint: 'Der Springer auf c7 holt sich den Turm auf a8.',
        },
        e5: {
          say: 'Das ist die andere Lage: die Gabel, die dich **trifft**. Der schwarze Springer auf c6 ist einen Sprung von e5 und d4 entfernt. Jedes Mal, wenn sich ein gegnerischer Springer deinen Figuren nähert, such die Felder, von denen aus er zwei davon treffen könnte.',
        },
        e6: {
          say: 'Am meisten bringt die Gabel, die den König trifft: Die andere Seite **muss** auf das Schach reagieren, und die zweite Figur fällt. Das nennt man Königsgabel.',
        },
      },
      clouage: {
        title: 'Die Fesselung',
        summary: 'Eine Figur, die vor einer wertvolleren feststeckt, kann nicht mehr ziehen.',
        e1: {
          say: 'Die Fesselung. Eine Figur steckt vor einer wertvolleren fest: Zieht sie weg, fällt die andere.',
        },
        e2: {
          say: 'Spiel den Läufer nach g5. Er zielt auf den Springer auf f6, und direkt hinter dem Springer steht die schwarze Dame auf d8.',
          instruction: 'Spiel den Läufer nach g5',
          hint: 'Der Läufer auf c1 geht die Diagonale hinauf: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Da ist die Fesselung. Der Springer auf f6 kann nicht mehr ziehen, ohne die Dame herzugeben. Er ist ein unbewegliches Ziel geworden: Du kannst ihn angreifen, sooft du willst, er entkommt nicht.',
        },
        e4: {
          say: 'Es gibt zwei Arten von Fesselung. Die **relative**, wie beim Springer vor der Dame: Die Figur darf ziehen, aber es kommt teuer.',
        },
        e5: {
          say: 'Und die **absolute**: wenn dahinter der König steht. Dann kann die Figur gar nicht ziehen, es wäre regelwidrig. Hier ist der Springer auf c3 durch die schwarze Dame auf b4 gefesselt.',
        },
        e6: {
          say: 'Ein Reflex, den du dir angewöhnen solltest: Ist eine gegnerische Figur gefesselt, greif sie noch einmal an. Sie kann nicht fliehen, und am Ende fällt sie.',
        },
      },
      enfilade: {
        title: 'Der Spieß',
        summary: 'Die umgekehrte Fesselung: Die wertvolle Figur steht vorn, und sie muss weg.',
        e1: {
          say: 'Der Spieß ist die umgedrehte Fesselung: vorn die wertvolle Figur, dahinter die weniger wertvolle. Du greifst die erste an, sie muss ausweichen, und du nimmst die zweite.',
        },
        e2: {
          say: 'Hier steht der schwarze König auf e8 und der schwarze Turm auf d8, beide auf derselben Reihe. Ein weißer Turm, der auf diese Reihe kommt, gibt dem König Schach … und schielt auf den Turm dahinter.',
        },
        e3: {
          say: 'Dasselbe auf einer Linie. Der weiße Turm auf a1 zielt auf den schwarzen Turm auf d1, aber dahinter steht der weiße König. Genau das darfst du nie zulassen.',
        },
        e4: {
          say: 'In der Praxis suchst du einen Spieß, sobald zwei gegnerische Figuren in einer Flucht stehen: gleiche Reihe, gleiche Linie, gleiche Diagonale. Gewöhn dir an, das bei jedem Zug zu prüfen.',
        },
      },
      decouverte: {
        title: 'Der Abzugsangriff',
        summary:
          'Eine Figur geht zur Seite und gibt einer anderen den Weg frei. Zwei Drohungen in einem Zug.',
        e1: {
          say: 'Schau dir diese Aufstellung an: der weiße Turm auf e1, der Springer auf e5 und der schwarze König auf e8. Alle drei auf der e-Linie.',
        },
        e2: {
          say: 'Der Springer versperrt dem Turm die Linie. Geht er aber weg, gibt der Turm sofort Schach. Und der Springer geht, wohin er will: Er kann etwas schlagen, während sich die andere Seite um das Schach kümmert.',
        },
        e3: {
          say: 'Schick den Springer nach c6: Er gibt Abzugsschach und greift zugleich von seinem neuen Feld aus an.',
          instruction: 'Spiel den Springer nach c6',
          hint: 'Jeder Springerzug macht die Linie frei. Such dir einen aus.',
        },
        e4: {
          say: 'Es ist die lohnendste Taktik des Spiels, denn abwehren lässt sich immer nur eine Drohung auf einmal, und ein Schach geht immer vor.',
        },
        e5: {
          say: 'Der Gipfel ist das Doppelschach: Der Springer gibt Schach **und** gibt dem Turm die Linie frei. Dagegen hilft keine Verteidigung mehr. Kein Schlagen, kein Dazwischenstellen: Der König muss ziehen, fertig.',
        },
      },
      'elimination-defenseur': {
        title: 'Den Verteidiger beseitigen',
        summary: 'Eine gut gedeckte Figur? Schaff zuerst ihren Wächter aus dem Weg.',
        e1: {
          say: 'Der Bauer auf e5 wird vom Springer auf c6 gedeckt. Du kannst ihn also nicht einfach schlagen. Aber was, wenn dieser Springer verschwindet?',
        },
        e2: {
          say: 'Das ist die ganze Idee: Statt das Ziel anzugreifen, gehst du auf seinen Verteidiger los. Ist der Wächter weg, fällt das Ziel von allein.',
        },
        e3: {
          say: 'Darum beginnt die Spanische Partie mit dem Läufer nach b5: Er greift den Springer auf c6 an, der den Bauern auf e5 deckt. Eine indirekte Drohung, die die ganze Eröffnung prägt.',
        },
        e4: {
          say: 'Steht dir eine gegnerische Figur im Weg, renn nicht gegen sie an. Frag dich lieber: Wer deckt sie? Und greif den an.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Schachs, Schläge, Drohungen',
        summary: 'Die Routine aus drei Fragen, die Gewinnzüge findet. Mach sie vor jedem Zug.',
        e1: {
          say: 'Die Motive kennst du jetzt. Schwer ist es, sie in der Partie zu sehen, wo dich niemand vorwarnt. Dafür gibt es eine Routine aus drei Wörtern: **Schachs**, **Schläge**, **Drohungen**. In dieser Reihenfolge, vom zwingendsten Zug zum am wenigsten zwingenden.',
        },
        e2: {
          say: 'Erstes Wort: Schachs. Zähl alle auf, auch die, die unsinnig aussehen. Deine Dame hat drei: auf b3, auf d5 und auf d8. Auf d8 wird sie geschlagen. Auf b3 gewinnt sie nichts. Und auf d5?',
          instruction: 'Gib das Schach, das etwas gewinnt',
          hint: 'Auf d5 trifft die Dame den König auf g8 und auf der anderen Diagonale den Turm auf a8.',
        },
        e3: {
          say: 'Der König musste zur Seite. Zweites Wort: Schläge. Was ist angegriffen und ungedeckt? Der Turm. Er gehört dir.',
          instruction: 'Schlag den Turm auf a8',
          hint: 'Die Dame geht die Diagonale hinauf, von d5 nach a8.',
        },
        e4: {
          say: 'Neue Stellung. Mach die Routine. Schachs? Keine. Schläge? Auch keine. Bleibt das dritte Wort: Drohungen. Such den Zug, der zwei Dinge zugleich angreift. Schau auf den schwarzen Läufer und den Springer, nebeneinander auf derselben Reihe.',
        },
        e5: {
          say: 'Ein einfacher Bauer kann beide angreifen. Welcher, und wo?',
          instruction: 'Greif Läufer und Springer mit einem Bauern an',
          hint: 'Der Bauer auf e4 geht nach e5: Er trifft d6 und f6, und der Bauer auf d4 deckt ihn.',
        },
        e6: {
          say: 'Der Springer ist entkommen. Der Läufer konnte nicht gleichzeitig fliehen. Er gehört dir.',
          instruction: 'Schlag den Läufer auf d6',
          hint: 'Der Bauer auf e5 schlägt schräg, auf d6.',
        },
        e7: {
          say: 'Das ist die Routine: Schachs, Schläge, Drohungen. Erst deine, dann die der anderen Seite. Anfangs dauert sie. Nach ein paar Wochen braucht sie zwei Sekunden, und du übersiehst keine Gabeln mehr, weder für dich noch gegen dich.',
        },
      },
      defendre: {
        title: 'Verteidigen',
        summary: 'Eine Figur wird angegriffen? Vier Antworten, der Reihe nach zu prüfen.',
        e1: {
          say: 'Die andere Seite droht etwas. Du hast vier Antworten: den Angreifer schlagen, die Linie sperren, weglaufen oder zurückschlagen mit einem Gegenangriff. Prüf sie in dieser Reihenfolge. Hier gibt der schwarze Springer auf c2 deinem König Schach und greift deinen Turm auf a1 an.',
        },
        e2: {
          say: 'Erste Frage: Kannst du den Angreifer schlagen? Läuft dein König weg, fällt der Turm. Aber deine Dame trifft den Springer.',
          instruction: 'Schlag den Springer',
          hint: 'Die Dame auf d1 steht direkt neben dem Springer auf c2.',
        },
        e3: {
          say: 'Zweite Antwort: sperren. Der schwarze Turm gibt dir Schach auf deiner ersten Reihe. Du kannst ihn nicht schlagen, und dein König hat kein Feld. Du musst eine Figur dazwischenstellen.',
          instruction: 'Stell den Läufer auf f1 dazwischen',
          hint: 'Der Läufer auf d3 geht zurück nach f1. Schlägt ihn der Turm, schlägt dein König den Turm.',
        },
        e4: {
          say: 'Dritte Antwort: weglaufen. Der Bauer auf h6 greift deinen Läufer auf g5 an. Ein Bauer ist einen Punkt wert: Den Läufer zu decken bringt nichts, der Tausch würde dich trotzdem zwei Punkte kosten. Bring ihn in Sicherheit.',
          instruction: 'Bring den Läufer in Sicherheit',
          hint: 'Zieh den Läufer zurück, etwa nach h4 oder f4, oder tausch ihn gegen den Springer auf f6. Aber nicht auf h6: Der Bauer auf g7 würde ihn schlagen.',
        },
        e5: {
          say: 'Vierte Antwort, die schönste: der Gegenangriff. Die schwarze Dame greift deinen Turm auf a4 an. Du könntest ihn wegziehen. Aber such erst eine größere Drohung als ihre: ein Schach, das noch etwas anderes angreift.',
          instruction: 'Greif zurück an, mit Schach',
          hint: 'Der Springer springt nach f6: Schach dem König, und er trifft die Dame auf d7.',
        },
        e6: {
          say: 'Der König musste sich um das Schach kümmern. Die Dame kam nicht dazu, deinen Turm zu schlagen. Sie gehört dir.',
          instruction: 'Schlag die Dame auf d7',
          hint: 'Der Springer auf f6 springt nach d7.',
        },
        e7: {
          say: 'Merk dir die Reihenfolge: schlagen, sperren, weglaufen, Gegenangriff. Und vor allem: Sieh die Drohung, bevor sie einschlägt. Es ist die Routine der vorigen Lektion, auf die andere Seite angewandt: Frag dich vor jedem Zug, was sie vorhat.',
        },
      },
      sacrifice: {
        title: 'Das Opfer',
        summary:
          'Material geben, um etwas Besseres zu bekommen: Zeit, Linien, einen nackten König.',
        e1: {
          say: 'Ein Opfer heißt, absichtlich Material zu geben, um etwas anderes zu bekommen: eine Linie öffnen, einen König bloßstellen, drei Tempi Entwicklung gewinnen.',
        },
        e2: {
          say: 'Das klassische Opfer auf f7: Der Läufer gibt sich her, um den schwarzen König aus seinem Schutz zu locken. Drei Punkte für einen Bauern, aber der König landet mitten auf dem Brett.',
        },
        e3: {
          say: 'Woran erkennst du, ob ein Opfer gut ist? Zähl, was du **in Zügen** bekommst, nicht in Punkten. Braucht der König drei Züge zurück nach Hause, hast du drei Züge Vorsprung, um deine Figuren heranzubringen.',
        },
        e4: {
          say: 'Eine Vorsichtsregel für den Anfang: Opfere nur, wenn du die Fortsetzung bis zum Ende siehst. Ein Opfer, das du nicht begründen kannst, ist kein Opfer, sondern eine Figur weniger.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — Schach lernen, spielen, besser werden',
    ogTitle: 'Le Coup Parfait — Schach, endlich erklärt',
    androidApp: 'Die Android-App',
    privacy: 'Datenschutzerklärung',
    deleteAccount: 'Dein Konto löschen',
    installDesktop: 'Auf dem Computer installieren',
    about: 'Über',
    admin: 'Verwaltung',
    friends: 'Freunde',
    analysis: 'Eine Partie analysieren',
    sharedAnalysis: 'Eine analysierte Partie',
    listen: 'Lehrgang anhören',
    learn: 'Lernen',
    levelTest: 'Einstufungstest',
    tier: 'Deine Stufe',
    principles: 'Grundsätze und Checkliste',
    career: 'Karriere',
    leaderboard: 'Rangliste',
    community: 'Gemeinschaft',
    signIn: 'Anmelden',
    correspondence: 'Fernschach',
    credits: 'Danksagungen & Lizenzen',
    editor: 'Stellungseditor',
    train: 'Trainieren',
    study: 'Studie',
    studies: 'Studien',
    endgames: 'Endspiele',
    glossary: 'Glossar',
    opponents: 'Die künstlichen Gegner',
    playFriend: 'Gegen jemanden spielen',
    playLichess: 'Gegen jemanden auf Lichess',
    play: 'Spielen',
    local: 'Am selben Bildschirm',
    computer: 'Gegen den Computer',
    computerDesc: 'Fünfundzwanzig Stufen, vom allerersten Zug bis zum Großmeister.',
    liveGame: 'Laufende Partie',
    lesson: 'Übungspartie mit Thema',
    watch: 'Eine Partie zuschauen',
    watchSomeone: 'Partie von {pseudo}',
    forgotten: 'Passwort vergessen',
    elo: 'Elo-Rechner',
    arbitration: 'Schiedsrichter-Merkblatt',
    tools: 'Werkzeuge',
    draw: 'Auslosung',
    stakes: 'Worum es in den Eröffnungen geht',
    openings: 'Eröffnungen',
    more: 'Mehr',
    settings: 'Einstellungen',
    puzzles: 'Taktikaufgaben',
    rush: 'Puzzle Rush',
    duel: 'Aufgabenduell',
    reset: 'Neues Passwort',
    stats: 'Statistiken',
    tournament: 'Turnier',
    tournaments: 'Turniere',
    computerTournament: 'Turnier gegen den Computer',
    verify: 'Bestätigung der Adresse',
    vision: 'Brettblick',
    lessonNotFound: 'Lektion nicht gefunden',
  },

  crash: {
    title: 'Le Coup Parfait konnte nicht starten',
    blurb: 'Die App selbst ist auf ein Problem gestoßen. Ein neuer Versuch lädt alles noch einmal.',
    retry: 'Noch einmal',
    reference: 'Vorfallnummer:',
  },

  bits: {
    challengeFrom: '{pseudo} fordert dich zu einer Partie heraus',
    unrecognisedFormat: 'Format nicht erkannt',
    paste: 'Einfügen',
    asImage: 'Bild',
    flip: 'Drehen',
    clear: 'Leeren',
    remove: 'Entfernen',
    toMove: 'Am Zug',
    beforeEachMove: 'Vor jedem Zug',
    except: 'Außer',
    syllabus: 'Lehrplan',
    refresh: 'Aktualisieren',
    chapter: 'Kapitel',
    undo: 'Rückgängig',
    options: 'Optionen',
    seeMyTier: 'Meine Stufe ansehen',
    whichGames: 'Welche Partien anzeigen',
    watch: 'Zuschauen',
    back: 'Zurück',
    startPosition: 'Grundstellung',
    aNameAndPassword: 'ein Benutzername und ein Passwort',
    freeNoEmail: 'kostenlos, ohne E-Mail-Pflicht',
    playArrow: 'Spielen →',
    nextMove: 'Nächster Zug',
    toEnd: 'Ende',
    capturedPieces: 'Geschlagene Figuren',
    send: 'Senden',
    goDeeper: 'Vertiefen',
    service: 'Dienst',
    load: 'Laden',
    mainNav: 'Hauptnavigation',
    sections: 'Bereiche',
    needsAccount: 'erfordert ein Konto',
    quickNav: 'Schnellnavigation',
    secondaryLinks: 'Weitere Links',
    erase: 'Löschen',
    invitation: 'Einladung',
    notification: 'Benachrichtigung',
    giveUp: 'Aufgeben',
    reset: 'Zurücksetzen',
    analyse: 'Analyse',
    goPlay: 'Spielen gehen',
    deadLinkShort: 'Link unbrauchbar',
    newRecord: 'Neuer Rekord!',
    show: 'Anzeigen',
    hide: 'Ausblenden',
  },

  rest: {
    boardFixSquares: 'Auf dem Brett zu korrigieren: {cases}.',
    doorLearn: 'Schach von Grund auf lernen',
    doorAnalyse: 'Eine Partie analysieren',
    doorComputer: 'Gegen den Computer spielen',
    createAccount: 'Konto erstellen',
    community: 'Gemeinschaft',
    communityIntro:
      'Die anderen Spieler und was du mit ihnen machst: dich vergleichen, euch wiederfinden und sehen, was deine Partien über dein Spiel sagen.',
    leaderboardBlurb:
      'Wer hier spielt und wie stark. Jede Bedenkzeit hat ihre eigene Liste, Puzzles zählen getrennt.',
    friendsBlurb:
      'Dein Adressbuch: wer online ist, wer dich herausgefordert hat, und der Einladungslink für alle ohne Konto.',
    statsBlurb:
      'Was deine Partien über dein Spiel sagen: die Eröffnung, die dir am wenigsten bringt, die Bedenkzeit, die dir liegt, die Stunde, in der du schlecht spielst.',
    serverDown: 'Der Server ist nicht erreichbar.',
    changeAvatar: 'Avatar ändern',
    pickAvatar: 'Avatar wählen',
    yourAvatar: 'Dein Avatar',
    subscribeFailed: 'Das Abo konnte nicht gespeichert werden.',
    browserRefused: 'Der Browser hat das Abo abgelehnt.',
    settingNotSaved: 'Die Einstellung wurde nicht gespeichert.',
    sendFailed: 'Senden fehlgeschlagen.',
    requestFailed: 'Die Anfrage ist fehlgeschlagen.',
    replayAnswer: 'Antwort noch einmal anhören',
    askPlaceholder: 'Stell deine Frage…',
    askAboutPosition: 'Stell deine Frage zu dieser Stellung',
    driverChessnutUsb: 'Chessnut per Kabel',
    driverChessnutUsbModels: 'Air, Air+, Pro (experimentell)',
    driverMillenniumUsb: 'Millennium per Kabel',
    driverMillenniumUsbModels: 'ChessLink über USB',
    driverPegasusModels: 'Präsenzerkennung, mit LEDs',
    driverDgtModels: 'e-Board, Smart Board, USB-C (ohne LEDs)',
    noBluetooth: 'Dieser Browser unterstützt kein Bluetooth.',
    noHid: 'Dieser Browser unterstützt kein WebHID.',
    noSerial: 'Dieser Browser unterstützt kein Web Serial.',
    noStreams: 'Der serielle Anschluss erlaubt weder Lesen noch Schreiben.',
    connectFailed: 'Verbindung nicht möglich.',
    gattFailed: 'GATT-Verbindung fehlgeschlagen.',
    noCardChosen: 'Kein Brett ausgewählt.',
    cardDisconnected: 'Brett getrennt.',
    cardDisconnectedWhy: 'Brett getrennt: {raison}',
    boardMismatch: 'Das Brett stimmt nicht mit der Partie überein. Stell die Figuren richtig auf.',
    levelBeginner: 'Anfänger',
    levelIntermediate: 'Fortgeschritten',
    levelAdvanced: 'Erfahren',
    copyPosition: 'Stellung kopieren (Strg+Umschalt+C)',
    positionCopied: 'Stellung kopiert',
    copyFailed: 'Kopieren nicht möglich',
    clipboardRefused: 'Der Browser hat den Zugriff auf die Zwischenablage nicht erlaubt.',
    searchPlayer: 'Spieler suchen…',
    searchPlayerAria: 'Im Verzeichnis nach Spielern suchen',
    nobodyByThatName: 'Niemand mit diesem Namen im Verzeichnis.',
    whiteToMove: 'Weiß am Zug',
    blackToMove: 'Schwarz am Zug',
    whiteFlagged: 'Zeit abgelaufen: Weiß hat überschritten.',
    blackFlagged: 'Zeit abgelaufen: Schwarz hat überschritten.',
    promotionChoice: 'Umwandlungsfigur wählen',
    chapterDone: 'Kapitel abgeschlossen',
    wellPlayed: 'Gut gespielt',
    hideOpening: 'Eröffnungsnamen ausblenden',
    hideOpeningTitle: 'Ausblenden (in den Einstellungen wieder einschaltbar)',
    won: 'gewonnen',
    lost: 'verloren',
    drawn: 'remis',
    noResult: 'ohne Ergebnis',
    white: 'Weiß',
    black: 'Schwarz',
    rowStart: 'Anfang der Reihe anzeigen',
    rowNext: 'Rest der Reihe anzeigen',
    maiaDown: 'Maia ist nicht erreichbar.',
    engineCouldntPlay:
      'Die Engine konnte nicht ziehen. Versuch es noch einmal oder lade die Seite neu.',
    unreadableResponse: 'Unlesbare Antwort des Anbieters.',
    noStream: 'Der Anbieter hat keinen Datenstrom geliefert.',
    evalOverTime: 'Verlauf der Bewertung während der Partie',
    previousMove: 'Vorheriger Zug',
    seeYouSoon: 'Bis bald!',
    installApp: 'App installieren',
    theOpponent: 'der Gegner',
    theComputer: 'der Computer',
    justNow: 'gerade eben',
    liveServerDown: 'Der Partieserver ist nicht erreichbar. Spiel solange gegen den Computer.',
    explorer: 'Der Explorer',
    openingExplorer: 'Eröffnungs-Explorer',
    computerTournament: 'Turnier gegen den Computer',
    today: 'heute,',
    ratingCurveAria:
      'Wertung {categorie}: {depart} am Anfang, {arrivee} heute, über {parties} Partien.',
    askEngineConfirm:
      'Die Engine nach dem besten Zug fragen?\n\nDein Gegenüber erfährt es im Chat der Partie.',
  },

  catalog: {
    setStauntonHint: 'Der Turnierstandard seit 1849.',
    setMeridaHint: 'Klare Umrisse, auch klein sehr gut lesbar.',
    setAlphaHint: 'Massive Silhouetten ohne überflüssige Details.',
    setChessnutHint: 'Schlicht und modern.',
    setFantasy: 'Fantasie',
    setFantasyHint: 'Plastische Formen, weiche Schatten.',
    setCeltic: 'Keltisch',
    setCelticHint: 'Flechtwerk und gravierte Linien.',
    setSpatial: 'Weltraum',
    setSpatialHint: 'Futuristische Formen in Perspektive.',
    setRhosHint: 'Flächige Farben, gemeinfrei.',
    setPixelHint: 'Ein Gruß an die 8-Bit-Schachbretter.',
    setLetter: 'Buchstaben',
    setLetterHint: 'Nur die Anfangsbuchstaben: maximale Lesbarkeit.',
    boardAurore: 'Polarlicht',
    boardNoyer: 'Nussbaum',
    boardMarbre: 'Marmor',
    boardArdoise: 'Schiefer',
    boardMousse: 'Moos',
    boardPapier: 'Papier',
    boardNeon: 'Neon',
    boardSepia: 'Sepia',
    matIvory: 'Elfenbein',
    matMarble: 'Marmor',
    matGlass: 'Glas',
    colClassic: 'Elfenbein und Ebenholz',
    colClassicHint: 'Die Farben eines echten Turniersatzes.',
    colPure: 'Weiß und Schwarz',
    colPureHint: 'Höchster Kontrast, keine Zweifel.',
    colWood: 'Ahorn und Nussbaum',
    colWoodHint: 'Zwei Hölzer, warm.',
    colMarble: 'Marmor',
    colMarbleHint: 'Kühl und steinern.',
    colTheme: 'Dem Design folgen',
    colThemeHint: 'Die Figuren nehmen die Farben des Bretts an.',
    colCustom: 'Eigene Farben',
    colCustomHint: 'Wähle beide Farben selbst.',
    careerGate: 'Für die Karriere brauchst du ein Konto',
    careerGateWhy:
      'Zwölf Kapitel und ein Stand, der bleibt: Das hätte keinen Sinn, wenn er mit dem Tab verschwände.',
    careerGain1: 'Deine Sterne, dein Rang und deine Erfolge bleiben erhalten',
    careerGain2: 'Weitermachen, wo du aufgehört hast, auf jedem Gerät',
    careerGain3: 'Ein Gegner auf deinem echten Niveau, Kapitel für Kapitel',
    tourneyGate: 'Für Turniere brauchst du ein Konto',
    tourneyGateWhy:
      'Eine Arena paart Spieler über mehrere Runden: Sie muss dich zwischen den Partien wiederfinden.',
    tourneyGain1: 'Eine Arena erstellen und andere Spieler anmelden',
    tourneyGain2: 'Eine Rangliste, die von Runde zu Runde weiterläuft',
    tourneyGain3: 'Solo-Turniere gegen den Computer, mit Tabelle',
    friendsGate: 'Für die Freundesliste brauchst du ein Konto',
    friendsGateWhy: 'Freunde finden sich über den Benutzernamen: Du brauchst also einen.',
    friendsGain1: 'Jemanden mit einem Klick herausfordern, ohne Link',
    friendsGain2: 'Sehen, wer online ist und wer auf deinen Zug wartet',
    friendsGain3: 'Ein Einladungslink auf deinen Namen',
    corrGate: 'Für Fernschach brauchst du ein Konto',
    corrGateWhy:
      'Eine Partie über mehrere Tage muss dich bei jeder Rückkehr erkennen, sonst ist sie mit dem ersten geschlossenen Tab verloren.',
    corrGain1: 'Mehrere laufende Partien, in deinem Tempo',
    corrGain2: 'Ein Zähler, der dir sagt, wo du am Zug bist',
    corrGain3: 'Nichts muss zwischen zwei Zügen offen bleiben',
    statsGate: 'Für die Statistik brauchst du ein Konto',
    statsGateWhy:
      'Sie wird aus deinen gespeicherten Partien berechnet: Ohne Konto gehört keine Partie jemandem.',
    statsGain1: 'Deine Genauigkeit und geschätzte Elo, Partie für Partie',
    statsGain2: 'Deine meistgespielten Eröffnungen und ihre Ergebnisse',
    statsGain3: 'Die Partiephase, die dich die meisten Punkte kostet',
    studiesGate: 'Für Studien brauchst du ein Konto',
    studiesGateWhy:
      'Eine Studie gehört dir und bleibt von Sitzung zu Sitzung: Wir müssen wissen, wem sie gehört.',
    studiesGain1: 'Kommentierte Stellungen, gespeichert und fortgesetzt',
    studiesGain2: 'Deine Varianten mitsamt Kommentaren',
    dailyGate: 'Für die Tagesaufgabe brauchst du ein Konto',
    dailyGateWhy:
      'Dieselbe Stellung für alle, einmal am Tag: Das ist eine Serie, und eine Serie zählt man über die Zeit.',
    dailyGain1: 'Deine Tage in Folge und dein Rekord',
    dailyGain2: 'Die Tagesziele und ihre Punkte',
    dailyGain3: 'Die normalen Puzzles bleiben frei und unbegrenzt',
  },

  announce: {
    fromTeam: 'Ein Wort vom Team',
    forYou: 'Nachricht für dich',
    signed: 'von {auteur}',
    dismiss: 'Nachricht schließen',
  },

  admin: {
    title: 'Verwaltung',
    tabTools: 'Werkzeuge',
    halfMovesGames: '{n} Partien',
    announceSend: 'Senden',
    notFound: 'Diese Seite gibt es nicht',
    tryAgain: 'Versuch es gleich noch einmal.',
    serverDown: 'Der Server ist nicht erreichbar.',
    modeComputer: 'Gegen den Computer',
    modeTournament: 'Turnier',
    modeCorrespondence: 'Fernschach',
    paceRapid: 'Schnellschach',
    paceClassical: 'Klassisch',
    puzzles: 'Taktikaufgaben',
    statusCheckmate: 'Schachmatt',
    statusResign: 'Aufgabe',
    statusTimeout: 'Zeit abgelaufen',
    statusStalemate: 'Patt',
    filterAll: 'Alle',
    filterOnline: 'Online',
    actionImpossible: 'Aktion nicht möglich.',
    search: 'Suchen',
    online: 'online',
    gamesCount: '{n} Partien',
    password: 'Passwort',
    onlineMeasure: 'Online',
    toFix: 'Zu korrigieren',
    recentGames: 'Letzte Partien',
    white: 'Weiß',
    black: 'Schwarz',
    deleteGame: 'Diese Partie löschen',
  },

  parts: {
    avatarChess: 'Schach',
    avatarChessHint: 'Die Figuren des Spiels, passend zum Thema.',
    avatarAnimals: 'Tiere',
    avatarAnimalsHint: 'Am besten erkennbar, wenn sie klein sind.',
    avatarCreatures: 'Wesen',
    avatarCreaturesHint: 'Für alle, die das Fantastische mögen.',
    avatarNature: 'Natur',
    avatarNatureHint: 'Schlicht, lesbar, ohne Anspruch.',
    avatarObjects: 'Gegenstände',
    avatarObjectsHint: 'Ein wenig Charakter, ohne Maskottchen.',
    checkmate: 'Schachmatt',
    gains: 'Gewinnt {n} Punkte',
    gainsOne: 'Gewinnt {n} Punkt',
    loses: 'Verliert {n} Punkte',
    losesOne: 'Verliert {n} Punkt',
    evenTrade: 'Gleicher Abtausch',
    safeSquare: 'Sicheres Feld',
    withCheck: ' · Schach',
    defaultVoice: 'Standardstimme',
    systemDefaultVoice: 'Standardstimme des Systems',
    neuralDown: 'Der neuronale Sprachserver antwortet nicht.',
    engineSlow: 'Die Engine braucht zu lange zum Starten.',
    engineStopped: 'Engine angehalten',
    engineNotStarted: 'Engine nicht gestartet',
    analysisCancelled: 'Analyse abgebrochen',
    positionRejected: 'Ungültige Stellung: Die Engine kann sie nicht analysieren.',
    iaUnreadable: 'Unlesbare Antwort des Anbieters.',
    iaNoStream: 'Der Anbieter hat keinen Datenstrom geliefert.',
    loading3d: '3D wird geladen…',
    iaModelUnavailable:
      'Dieses Modell ist für deinen Schlüssel nicht verfügbar. Wähle ein anderes aus der Liste.',
    iaKeyRefused: 'Dein Schlüssel wurde abgelehnt. Prüfe ihn in den Einstellungen.',
    iaOutOfCredit: 'Dein Guthaben bei diesem Anbieter ist aufgebraucht.',
    iaNoSuchModel: 'Dieses Modell gibt es bei diesem Anbieter nicht. Wähle ein anderes.',
    iaTooMany: 'Zu viele Anfragen hintereinander. Warte ein paar Sekunden.',
    iaUnreachable:
      'Dienst nicht erreichbar. Läuft er auf deinem Rechner, erlaube ihm, Webseiten zu antworten (Variable OLLAMA_ORIGINS bei Ollama).',
    iaTimeout: 'Der Anbieter hat zu lange gebraucht.',
    iaPickModel: 'Wähle zuerst ein Modell.',
    iaEnterKey: 'Gib zuerst deinen Schlüssel ein.',
    iaServerError: 'Der Anbieter hat Probleme (Fehler {code}). Versuche es gleich noch einmal.',
    iaNoProvider: 'Kein Anbieter eingerichtet.',
  },

  common: {
    readMore: 'Weiterlesen',
    moveNumber: 'Zug {n}',
    moveNumberLower: 'Zug {n}',
    by: 'von {nom}',
    assistant: 'Assistent',
    evaluation: 'Bewertung: {valeur}',
    minutes: '{n} Min.',
    minutesPlusSeconds: '{min} Min. + {s} Sek.',
    seconds: '{n} Sek.',
    gamesShort: '{n} P.',
    white: 'Weiß',
    black: 'Schwarz',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Schnellschach',
    classical: 'Klassisch',
    correspondence: 'Fernschach',
    puzzle: 'Taktikaufgaben',
    versus: 'gegen {nom}',
    loading: 'Lädt…',
    error: 'Fehler',
    retry: 'Noch einmal',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    close: 'Schließen',
    save: 'Speichern',
    back: 'Zurück',
    next: 'Weiter',
    previous: 'Zurück',
    copy: 'Kopieren',
    copied: 'Kopiert!',
    share: 'Teilen',
    yes: 'Ja',
    no: 'Nein',
    of: 'von',
    you: 'Du',
    computer: 'Computer',
    guest: 'Gast',
    anonymous: 'Anonym',
  },
}
