/**
 * Italiano.
 *
 * L'italien est la langue qui a donné son nom à l'ouverture la plus jouée du
 * monde, et le berceau du jeu moderne — Greco, Ponziani, l'école de Modène.
 * Traduction complète.
 */

import type { Traduction } from '../dictionary.ts'

export const it: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Trovala. Ogni volta.',
    description:
      'La piattaforma di scacchi libera: lezioni guidate con la voce, analisi spiegata mossa per mossa, partite contro il computer o tra amici. Gratis, senza pubblicità, senza account obbligatorio.',
  },

  nav: {
    restOfSection: 'Il resto della sezione {rubrique}',
    home: 'Home',
    play: 'Gioca',
    career: 'Carriera',
    careerHint: 'Dodici capitoli, dalla prima mossa alla prima vittoria netta',
    puzzles: 'Tattica',
    openings: 'Aperture',
    endgames: 'Finali',
    analysis: 'Analisi',
    vision: 'Colpo d’occhio',
    glossary: 'Glossario',
    glossaryIntro:
      "{n} termini spiegati con parole semplici: le regole, il materiale, le fasi della partita e i motivi che il coach sa riconoscere e nominare nelle tue partite. {illustres} si mostrano su una scacchiera: il loro nome porta un punto. L'altoparlante, a destra di ogni parola, legge la definizione ad alta voce.",
    famRegles: 'Regole',
    famPieces: 'Pezzi e materiale',
    famPhases: 'Fasi della partita',
    famEvaluation: 'Valutazione e gioco',
    famMotifs: 'Motivi tattici',
    leaderboard: 'Classifica',
    friends: 'Amici',
    editor: 'Editor',
    studies: 'Studi',
    settings: 'Preferenze',
    signIn: 'Accedi',
    signUp: 'Crea un account',
    signOut: 'Esci',
    menu: 'Menu',
    community: 'Comunità',
    tools: 'Strumenti',
    more: 'Altro',
    moreHint: 'Comunità, strumenti, account e impostazioni',
    account: 'Account',
    about: 'Informazioni',
    credits: 'Crediti e licenze',
    installDesktop: 'Installa sul computer',
    privacy: 'Privacy',
    admin: 'Amministrazione',
    updatesAvailable: '{n} aggiornamento/i disponibile/i',
    vsComputer: 'Contro il computer',
    vsFriend: 'Contro qualcuno',
    lichess: 'Contro qualcuno su Lichess',
    localGame: 'In due su questo schermo',
    correspondence: 'Le mie partite per corrispondenza',
    tournaments: 'Tornei',
    watch: 'Guarda una partita',
    lessons: 'Lezioni guidate',
    palier: 'Il tuo livello',
    principes: 'Principi e promemoria',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Sfida del giorno',
    analyseGame: 'Analizza una partita',
    stats: 'Statistiche',
    myProfile: 'Il mio profilo',
    clock: 'Orologio',
    eloCalculator: 'Calcolatore Elo',
    draw: 'Sorteggio',
    arbiter: 'Promemoria d’arbitraggio',
    vsComputerHint: '20 livelli, 7 personalità',
    vsFriendHint: 'un link, o più giorni per mossa',
    lichessHint: 'avversari veri, a qualsiasi ora',
    localGameHint: 'in due, su un solo dispositivo',
    clockHint: 'l’orologio della tua partita su scacchiera vera',
    eloCalculatorHint: 'quello che un torneo ti dà o ti toglie',
    drawHint: 'colori, abbinamenti, ordine di partenza',
    arbiterHint: 'le regole su cui si discute, in una pagina',
    correspondenceHint: 'le partite in cui tocca a te',
    tournamentsHint: 'un’arena: si entra e si esce quando si vuole',
    leaderboardHint: 'chi gioca qui, e a che livello',
    friendsHint: 'la tua rubrica e le sfide ricevute',
    statsHint: 'quello che le tue partite dicono del tuo gioco',
    watchHint: 'le partite in corso',
    lessonsHint: '{n} lezioni, da zero al repertorio',
    palierHint: 'quello che ti costa punti al tuo livello',
    principesHint: 'il promemoria prima di ogni mossa, e i principi',
    openingsHint: '3810 aperture con nome',
    endgamesHint: '3568 posizioni classificate',
    visionHint: 'riconoscere le case a colpo d’occhio',
    glossaryHint: 'il vocabolario, spiegato',
    puzzlesHint: 'tattica, al tuo livello',
    puzzleRushHint: 'più che puoi, a tempo',
    puzzleDuel: 'Duello di puzzle',
    puzzleDuelHint: 'contro una persona amica, in tre minuti',
    dailyChallengeHint: 'la stessa posizione per tutti',
    analyseGameHint: 'mossa per mossa, con le ragioni',
    studiesHint: 'le tue posizioni annotate',
    editorHint: 'comporre una posizione',
    levelTest: 'Test di livello',
    levelTestHint: 'sei minuti per sapere a che punto sei',
    progress: 'Migliorare',
    listen: 'Ascolta il programma',
    listenHint: 'le lezioni lette ad alta voce',
    groupLearn: 'Imparare',
    groupTrain: 'Allenarsi',
    groupReference: 'Riferimenti',
  },

  home: {
    statsLevels: 'livelli di avversari, da {min} a {max} Elo',
    statsTablebase: 'pezzi: finali risolti alla perfezione',
    heroTitle: 'Gli scacchi, finalmente spiegati.',
    heroSubtitle:
      'Un motore che non si limita a dire quale mossa giocare, ma **perché**. Una voce che ti accompagna. E zero euro, per sempre.',
    ctaGuest: 'Senza registrazione',
    features: {
      coachTitle: 'Un allenatore che parla',
      coachBody:
        'Ogni mossa è commentata ad alta voce. L’inchiodatura, la forchetta, il matto del corridoio: li senti nominare nel momento in cui compaiono sulla tua scacchiera.',
      analysisTitle: 'Analisi spiegata',
      analysisBody:
        'Stockfish 19 gira sul server a piena potenza. Ogni errore è classificato, la mossa migliore è mostrata e, soprattutto, la ragione è scritta per esteso.',
      levelsTitle: '20 livelli, 7 caratteri',
      levelsBody:
        'Da 100 a 3200 Elo. Avversari con uno stile: uno attacca, uno soffoca, un terzo sacrifica tutto. Scegli il tuo sparring.',
      dataTitle: 'Milioni di posizioni',
      dataBody:
        '3810 aperture con nome, sei milioni di problemi valutati ed etichettati, finali perfetti fino a sette pezzi. Tutto libero da diritti.',
      friendsTitle: 'I tuoi amici, in un link',
      friendsBody:
        'Crea una partita, condividi l’indirizzo, giocate. Nessuna registrazione per l’ospite, nessuna pubblicità, nessun limite.',
      freeTitle: '100 % gratis, 100 % libero',
      freeBody:
        'Nessuna funzione a pagamento, nessun tracciatore, nessun dato rivenduto. Il codice è sotto licenza AGPL: ospitalo da te, se vuoi.',
    },
    badge: '100% gratis · codice aperto · senza pubblicità',
    heroTitleTop: 'Gli scacchi,',
    heroTitleBottom: 'finalmente spiegati.',
    noSignup: 'Nessuna registrazione necessaria per giocare o imparare.',
    accountBefore: 'Un account —',
    accountLink: 'gratuito, un nome utente e una password',
    accountAfter:
      '— aggiunge la sfida del giorno, la tua serie, il tuo punteggio per cadenza e lo storico delle tue partite.',
    goFurther: 'Vai oltre',
    statsGames: 'partite giocate',
    statsPuzzles: 'problemi disponibili',
    statsOpenings: 'aperture catalogate',
    startTitle: 'Da dove iniziare?',
    discoverTitle: 'Sto scoprendo gli scacchi',
    discoverHint: 'Prima lezione · {lecon} · {minutes} min',
    knowTitle: 'So già giocare',
    knowHint: 'Test di livello · {n} posizioni',
    playTitle: 'Voglio solo giocare',
    playHint: 'Contro il computer · {n} livelli · senza account',
    catalogTitle: 'Di che migliorare per anni',
    dailyNeedsAccount: 'Richiede un account gratuito: conserva la tua serie di giorni',
  },

  opponent: {
    levelBadge: '≈ {elo} · n. {niveau}',
    notFound: 'Avversario non trovato',
    metaTitle: '{nom} — avversario artificiale',
    all: 'Tutti gli avversari',
    galleryIntro:
      'Sette personaggi su {total} livelli. Ognuno valuta le mosse a modo suo, e la sua scheda mostra i numeri e come batterlo.',
    whereYouMeet: 'Dove lo incontri',
    atLevel: 'Al livello {numeros} di {total}, cioè {min} Elo.',
    atLevels: 'Ai livelli {numeros} di {total}, da {min} a {max} Elo.',
    playAgainst: 'Gioca contro {nom}',
    character: 'Il suo carattere',
    characterHint:
      'Quanto la sua valutazione aggiunge o toglie a una mossa, in centesimi di pedone. È il numero che lo fa giocare così.',
    noBias:
      "Nessuna inclinazione, su nessun asse. È l'unico del gruppo, ed è per questo che è così scomodo.",
    howToBeat: 'Come batterlo',
  },

  credits: {
    title: 'Crediti e licenze',
    engines: 'Motori e regole',
    datasets: 'Dati',
    assets: 'Grafica e suoni',
    libraries: 'Librerie',
    intro:
      "Le Coup Parfait non esisterebbe senza il lavoro libero di altre persone. Tutto ciò che segue è riutilizzato nel rispetto della sua licenza, e questa pagina ne fa parte: diverse licenze chiedono esplicitamente l'attribuzione.",
    licenceTitle: 'La licenza di Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait è pubblicato sotto la',
    licenceStrong: 'GNU Affero General Public License v3 o successiva',
    licenceAfter:
      ". Non è una scelta casuale: Stockfish è sotto GPL e ogni opera che lo integra deve adottare una licenza compatibile. L'AGPL aggiunge una clausola decisiva per un servizio online: chi ospita una versione modificata deve pubblicarne il codice sorgente.",
    licenceConcretely:
      "In pratica: puoi usarlo, modificarlo, ospitarlo per i tuoi amici, ridistribuirlo. L'unico obbligo è lasciare che gli altri facciano lo stesso.",
    nonCommercialBefore: 'I set di pezzi con licenza',
    nonCommercialAfter:
      '(uso non commerciale) sono stati esclusi di proposito, per quanto belli: la loro clausola renderebbe impossibile la libera ridistribuzione.',
    moreAboutProject: 'Altro sul progetto',
    by: 'di {auteur}',
    librariesCount: "Le {n} librerie integrate nell'app.",
  },

  play: {
    title: 'Gioca',
    vsComputer: 'Contro il computer',
    vsComputerBlurb: 'Venticinque livelli, dalla primissima mossa al grande maestro.',
    vsFriend: 'Contro qualcuno',
    vsFriendBlurb: 'Da quindici secondi a quattordici giorni per mossa. Un link, o un amico.',
    localGame: 'Sullo stesso schermo',
    localBlurb: 'Due giocatori, un solo dispositivo.',
    watchGame: 'Guarda una partita',
    watchBlurb: 'Segui in diretta le partite cominciate da altri, mossa per mossa.',
    correspondence: 'Per corrispondenza',
    correspondenceShort: 'una mossa quando puoi, su più giorni',
    correspondenceBlurb:
      'Una mossa quando puoi, nell’arco di giorni. Nessuno aspetta davanti allo schermo.',
    arena: 'Arena',
    arenaBlurb:
      'Un torneo in cui si entra e si esce quando si vuole, con nuovo abbinamento a ogni fine partita.',
    lobbyIntro:
      'Contro la macchina per allenarti al tuo ritmo, contro un amico per divertimento, o in due sullo stesso schermo.',
    vsComputerDetail: '20 livelli · 7 personalità · da 100 a 3200 Elo',
    vsFriendDetail: 'Da 15 secondi a 14 giorni per mossa · un link o un amico',
    correspondenceDetail: 'Una mossa quando puoi · da 1 a 14 giorni per mossa',
    localDetail: 'La scacchiera si gira a ogni mossa, se vuoi',
    arenaDetail: 'Arrivi quando vuoi, te ne vai quando vuoi',
    watchDetail: 'Le partite in corso, seguite mossa per mossa',
    opponentsTitle: 'I tuoi avversari artificiali',
    opponentsHint:
      'Ognuno gioca in modo davvero diverso: il suo modo di scegliere la mossa pende verso ciò che gli piace.',
    allPortraits: 'Tutti i ritratti',
    white: 'il Bianco',
    black: 'il Nero',
    timeControl: 'Cadenza',
    start: 'Comincia la partita',
  },

  computer: {
    back: 'Torna alla scelta della modalità',
    intro: '{n} livelli, {p} personalità. Scegli un avversario un po’ sopra di te.',
    badFen: 'Questa posizione non è giocabile.',
    badFenHint: 'Forse manca un re, o una parte è già sotto scacco. La partita inizia normalmente.',
    resume: 'Hai una partita in corso',
    resumeDetail:
      'Contro {moteur}, livello {niveau} · con il {couleur} · {coups} semimosse, {depuis}.',
    forget: 'Dimentica',
    step1: 'Chi affronti?',
    opponentGroup: 'Avversario',
    noneBeaten: 'Nessun livello battuto per ora. Comincia dal primo: impara insieme a te.',
    bestBeaten: 'Livello più alto battuto:',
    winsOf: '{victoires} vittorie su {parties} partite.',
    oneWinOf: '{victoires} vittoria su {parties} partite.',
    nextToBeat: 'Affronta il livello {niveau}, il prossimo da battere',
    playStyle: 'Stile di gioco',
    styleHuman: 'Umano (Maia)',
    styleHumanHint: 'Una rete addestrata su milioni di partite reali',
    styleEngine: 'Motore (Stockfish)',
    styleEngineHint: 'Il più forte al mondo, limitato al livello scelto',
    styleHumanNote: 'Maia sbaglia come si sbaglia davvero a quel livello.',
    styleEngineNote: "Stockfish gioca con precisione, poi all'improvviso fa una mossa debole.",
    styleOutOfRange:
      "Maia ha imparato da partite umane tra {min} e {max} Elo e non gioca fuori da quell'intervallo: al livello {niveau} gioca Stockfish. Per affrontare Maia, scegli un livello tra {premier} e {dernier}.",
    step2: 'Il tuo colore e la cadenza',
    yourColour: 'Il tuo colore',
    colour: 'Colore',
    whiteStarts: 'Il Bianco muove per primo. Per imparare, alterna.',
    randomColour: 'Colore a caso',
    step3: 'Durante la partita',
    ratedNeedsAccount: 'Richiede un account: è lì che sta il punteggio.',
    ratedHint:
      'Il risultato aggiorna il tuo punteggio in questa cadenza. In cambio: niente mosse annullate, niente suggerimenti, niente commenti.',
    commentaryEach: 'Commenta ogni mossa',
    commentaryRated:
      'Non disponibile in una partita classificata: il commento mostra la mossa migliore.',
    commentaryHint:
      'Quanto vale la tua mossa, le opzioni migliori e il loro perché, letti ad alta voce. Consigliato per iniziare.',
    commentaryOpponent: 'Commenta anche l’avversario',
    commentaryOpponentHint:
      'Il doppio dei commenti. Per smontare una partita più che per giocarla.',
    summaryRated: 'partita classificata',
    summaryCoach: 'allenatore attivo',
    summaryPlain: 'senza commenti',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Caricamento del motore…',
    thinking: 'sta pensando…',
    engineLevel: 'Livello {niveau}',
    backToGame: 'Torna alla partita',
    continuePlays: 'Continua — gioca {adversaire}',
    reviewingGame: 'Stai rivedendo la partita. Non si cancella nulla.',
    reviewingMove: 'Stai rivedendo la partita — mossa {coup}. Non si cancella nulla.',
    shouldHavePlayed:
      'Bisognava giocare {conseille} invece di {joue} — la freccia blu mostra quella mossa nella posizione precedente, non una mossa da giocare ora.',
    enginePreferred:
      'La tua mossa va bene. Il motore preferiva di poco {conseille} — la freccia blu la mostra nella posizione precedente, non come mossa da giocare ora.',
    gameOptions: 'Opzioni della partita',
    yourMove: 'La tua mossa',
    advisedMove: 'Mossa consigliata (n. {rang})',
    evaluation: 'Valutazione: {score}.',
    expectedLine: 'Seguito previsto: {coups}.',
    engineTop: 'Il motore la mette prima a questa profondità.',
    hintFailed: 'Impossibile calcolare un suggerimento in questo momento.',
    hintTitle: 'Chiedi al motore la mossa migliore',
    undoTitle: 'Annulla la tua ultima mossa e la risposta del computer',
    undoAria: 'Annulla la tua ultima mossa',
    backToChapter: 'Torna al capitolo {n}',
    backToTournament: 'Torna al torneo',
    otherSession: 'Un’altra sessione',
    usedHint:
      'hai chiesto un aiuto. Niente punteggio, carriera o missione del giorno, ma non perdi nulla.',
    usedTakeback:
      'hai ritirato una mossa. Niente punteggio, carriera o missione del giorno, ma non perdi nulla.',
    ratedAnnounceFailed: 'questa partita non sarà classificata',
    ratedAnnounceFailedHint:
      "Il server non ha potuto registrare l'annuncio. Torna indietro e ricomincia la partita perché conti.",
    unratedNoOpponent: "l'avversario non ha un Elo dichiarato.",
    unratedUnverifiable:
      'una vittoria per il tempo o per abbandono del computer non si vede sulla scacchiera: niente permette di verificarla.',
    unratedSetupPosition: 'la partita non è iniziata dalla posizione iniziale.',
    unratedNotAnnounced:
      "non era stata annunciata prima dell'inizio. Rilanciala dalle impostazioni.",
    unratedMismatch: "non corrisponde all'annuncio: livello, cadenza o colore sono cambiati.",
    unratedTooFast: 'è stata troppo veloce per essere giocata davvero.',
    unratedTooShort: 'ha meno di dieci semimosse.',
    unratedTooSoon: 'una sola partita classificata al minuto.',
    unratedOpponentMoves:
      'le mosse ricevute non sono quelle giocate dal server. La partita resta nella tua cronologia.',
    ratedServerLost:
      'Il server non risponde più. La partita continua, ma non varrà per la classifica.',
    unratedUnavailable:
      'il servizio dei punteggi non era disponibile. La partita resta archiviata.',
    unratedUnknown: "il server non l'ha contata.",
    tcMinutes: '{m} min',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Senza limite',
    tcHelp3: 'Tre minuti a testa, senza incremento. Per i riflessi.',
    tcHelp5: 'Cinque minuti a testa, senza incremento.',
    tcHelp5i3: "Cinque minuti all'inizio, tre secondi in più a ogni mossa.",
    tcHelp10: 'Dieci minuti a testa: il ritmo giusto per imparare.',
    tcHelp10i5: "Dieci minuti all'inizio, cinque secondi in più a ogni mossa.",
    tcHelp15i10: 'Quindici minuti, dieci secondi per mossa: il tempo di calcolare.',
    tcHelp30: 'Trenta minuti a testa, per una vera partita lunga.',
    tcHelpNone: 'Senza orologio. Prenditi tutto il tempo che serve.',
    opponentStrength: '≈ {elo} Elo · livello {n} di {total}',
    ladderLabel: 'Scegli il livello dell’avversario, da 1 a {n}',
    ladderCard: 'Livello {n}, {nom}, circa {elo} Elo',
    ladderLevel: 'Livello {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'già battuto',
    ladderTier: 'Fascia «{palier}». Non conosci il tuo livello?',
    ladderTest: 'Te lo dice il test di livello',
    sessionToggle: 'Sessione a tema',
    sessionHint: "Un tema annunciato all'inizio e un bilancio di dove è comparso.",
    sessionRated: 'Non disponibile nelle partite classificate: una sessione è allenamento.',
    leaveTitle: 'Lasciare la partita in corso?',
    leaveHint: 'Torni alle impostazioni per iniziarne un’altra.',
    leaveAction: 'Lascia la partita',
    sessionThemes: 'Temi per il livello «{palier}»',
    ratedSession: 'Non disponibile in una sessione a tema: è allenamento.',
    summarySession: 'Sessione «{theme}»',
  },

  live: {
    errors: {
      tooFast: 'Troppe azioni insieme. Aspetta un momento.',
      missingSlug: "Manca l'identificativo della partita.",
      linkUsed: "Questo link è già servito per una partita finita. Creane un'altra.",
      serverFull: 'Il server ospita già tutte le partite possibili. Riprova tra un attimo.',
      tooManyRooms: "Hai già troppe partite aperte. Finiscine una prima di crearne un'altra.",
      notAPlayer: 'Non partecipi a questa partita.',
      notPlaying: 'La partita non è in corso.',
      notYourTurn: 'Non tocca a te.',
      flagged: 'Tempo scaduto.',
      illegal: 'Mossa illegale.',
      unknown: 'Il server ha rifiutato la richiesta.',
    },
    connecting: 'Connessione alla partita…',
    gameLabel: 'Partita {slug}',
    serverDown: 'Server di gioco irraggiungibile',
    serverDownHint:
      'Il servizio in diretta non risponde. Intanto gioca contro il computer: funziona tutto nel tuo browser.',
    reconnecting:
      "Connessione persa, riconnessione in corso. Il tuo posto è tenuto: perdi solo se l'avversario aspetta, e mai prima di metà del tempo.",
    waitingPlayer: 'In attesa…',
    disconnected: 'disconnesso',
    reviewOver: "Stai guardando una mossa precedente. La partita è finita, non c'è fretta.",
    reviewLive: "Stai guardando una mossa precedente. L'orologio continua a correre.",
    backToLive: 'Torna alla diretta',
    hintFailed: 'Impossibile calcolare un suggerimento in questo momento.',
    hintAlreadyTold: "L'avversario è già avvisato. Chiedi un altro aiuto.",
    hintWillTell: "Chiedi al motore la mossa migliore. L'avversario sarà avvisato.",
    hintAria: 'Chiedi un aiuto',
    resignConfirm: 'Abbandonare la partita?',
    resignAria: 'Abbandona la partita',
    drawOffered: "L'avversario propone patta.",
    drawOfferedHint: 'Accetta o rifiuta qui sotto.',
    chat: 'Chat',
    chatDialog: 'Chat della partita',
    chatClose: 'Chiudi la chat',
    chatEmpty: 'Saluta il tuo avversario.',
    messageActions: 'Segnala o blocca {nom}',
    report: 'Segnala',
    reported: 'Segnalato',
    block: 'Blocca {nom}',
    reportedToast: "Messaggio segnalato. Grazie: l'amministratore lo leggerà.",
    reportFailed: 'Segnalazione non inviata. Riprova.',
    blockedToast: 'Non vedrai più i messaggi di {nom}.',
    blockedLine: 'Hai bloccato {nom}: i suoi messaggi sono nascosti.',
    unblock: 'Sblocca',
    chatPlaceholder: 'Messaggio…',
    chatAria: 'Messaggio in chat',
    chatSend: 'Invia',
    waitingOpponent: "In attesa dell'avversario…",
    waitingOpponentHint: "Condividi l'indirizzo di questa pagina. La partita inizia appena arriva.",
    copyLink: 'Copia il link',
    coachPanel: "L'allenatore",
    aboutMove: 'Su {coup} ·',
  },

  appariement: {
    row: 'Trova un avversario',
    rowDetail: 'Qualcuno che cerca la stessa cadenza, adesso. Nessun link da inviare.',
    rowImpossible: 'La ricerca avviene in tempo reale: scegli una cadenza in minuti.',
    title: 'Trova un avversario',
    intro: 'Scegli una cadenza: giocherai con la prima persona che cerca la stessa.',
    timeControl: 'Cadenza da cercare',
    categoryNote:
      "{categorie}. Classificata se avete entrambi fatto l'accesso, altrimenti amichevole.",
    search: 'Cerca',
    back: 'Indietro',
    searching: 'Ricerca di un avversario…',
    searchingHint: 'A {cadence}. Più aspetti, più si allarga lo scarto di punteggio accettato.',
    elapsed: 'Attesa: {duree}',
    cancel: 'Annulla',
    found: 'Avversario trovato: {pseudo}',
    errors: {
      badTimeControl: "Questa cadenza non è disponibile per l'abbinamento rapido.",
      queueFull: 'In questo momento cercano in troppi. Riprova tra poco.',
      replaced: "La tua ricerca è passata a un'altra scheda.",
    },
  },

  lichess: {
    title: 'Gioca su Lichess',
    intro: 'Avversari veri, senza lasciare questa scacchiera.',
    blurb: 'Avversari veri a ogni ora, con il tuo account Lichess gratuito.',
    detail: 'Da 10 a 30 minuti · amichevole o classificata',
    link: 'Collega il mio account Lichess',
    linkHint: 'Lichess è gratuito e senza pubblicità. Ti chiederà il permesso una volta sola.',
    signUp: 'Ancora senza account? Creane uno',
    linkedAs: 'Collegato a {pseudo}',
    unlink: 'Scollega',
    linkErrors: {
      refusee: "Hai negato l'accesso. Il tuo account non è collegato.",
      echec: 'Il collegamento non è riuscito. Riprova.',
      expiree: "L'autorizzazione è scaduta. Ricollega il tuo account.",
      appli: "Aggiorna l'app per collegare il tuo account.",
    },
    ongoing: 'Le tue partite in corso',
    stakes: 'Tipo di partita',
    ratedHint: 'Conta per il tuo punteggio Lichess.',
    noHelp: 'Niente allenatore né aiuti: sono le regole di Lichess.',
    searchErrors: {
      reseau: 'Lichess non risponde. Controlla la connessione.',
      attendre: 'Lichess chiede una pausa. Riprova tra un minuto.',
      refus: "Lichess ha rifiutato la ricerca. Forse hai un'altra partita in corso.",
      personne: 'Nessuno per ora. Riprova o cambia cadenza.',
    },
    newSearch: 'Nuova ricerca',
    notFound: 'Questa partita non si può giocare qui.',
    firstMove: 'Tocca a te: muovi presto',
    reconnecting: 'Riconnessione a Lichess…',
    moveFailed: 'La tua mossa non è arrivata. Rigiocala.',
    actionFailed: 'Lichess non ha accettato. Riprova.',
    claimWin: 'Reclama la vittoria',
    abort: 'Annulla la partita',
    aborted: 'Partita annullata, senza conseguenze.',
  },

  friendGame: {
    title: 'Gioca contro qualcuno',
    spectating: 'Stai guardando questa partita. Puoi scrivere nella chat, ma non giocare.',
    spectatingWithOthers:
      'Stai guardando questa partita, spettatori: {n}. Puoi scrivere nella chat, ma non giocare.',
    introLive: 'Scegli una cadenza, poi invia un link o sfida un contatto.',
    introDays:
      'Una mossa ogni {jours} giorni. Serve un account a entrambi: la partita deve potervi aspettare.',
    introOneDay:
      'Una mossa al giorno. Serve un account a entrambi: la partita deve potervi aspettare.',
    timeControl: 'Cadenza',
    timeControlHint: "«3 | 2» significa 3 minuti all'inizio e 2 secondi in più a ogni tua mossa.",
    orOverDays: 'O su più giorni',
    daysShort: 'corr.',
    dayUnit: '{n} g',
    sendLink: 'Invia un link di partita',
    sendLinkDetail:
      "Una partita con chiunque. All'avversario non serve un account: clicca e gioca.",
    sendLinkImpossible: 'Su più giorni devi scegliere qualcuno dalla tua rubrica.',
    inviteSomeone: 'Invita qualcuno',
    inviteSomeoneDetail: 'Manda il tuo link: si iscrive e siete subito amici.',
    signInToChallenge: 'Accedi per sfidare un amico',
    signInToChallengeDetail:
      "Senza account la partita con link funziona benissimo, ma non c'è una rubrica per gli amici.",
    yourFriends: 'I tuoi amici',
    nobodyYet: 'ancora nessuno',
    manageBook: 'Gestisci la rubrica',
    emptyBookBefore: "La tua rubrica è vuota. Manda il link d'invito oppure",
    emptyBookLink: 'cerca qualcuno per nome',
    emptyBookAfter: 'se è già iscritto.',
    online: 'online',
    offline: 'offline',
    challenge: 'Sfida',
    yourColour: 'Il tuo colore',
    colourRandom: 'Casuale',
    colourWhite: 'Bianco',
    colourBlack: 'Nero',
    colourNote: "L'avversario prende l'altro colore. Una volta aperta la partita, non cambia più.",
    guestName: 'Il tuo nome (facoltativo)',
    guestNameHint: "Serve solo a far sapere all'avversario con chi gioca.",
    ratedLabel: 'Partita classificata',
    ratedHint: 'Verranno aggiornati entrambi i punteggi. Serve un account a tutti e due.',
    noAccountBefore:
      'Giochi senza account: la partita funziona, ma non conta e non si ritrova dopo.',
    noAccountLink: 'Accedi o crea un account',
    noAccountAfter: '— un nome, una password e basta.',
    categoryNote:
      'La categoria dipende da quanto durerebbe una partita di quaranta mosse: meno di tre minuti bullet, meno di otto blitz, meno di venticinque rapid, oltre classica. Ognuna ha il suo punteggio.',
    ready: 'La partita è pronta',
    readyHint: "Invia questo link all'avversario. La partita inizia appena lo apre.",
    enterGame: 'Entra nella partita',
    rated: 'Classificata',
    casual: 'Amichevole',
    shareTitle: 'Una partita a scacchi su Le Coup Parfait',
    shareText: 'Vieni a giocare una partita!',
    inviteTitle: 'Raggiungimi su Le Coup Parfait',
    inviteText: 'Vieni a giocare a scacchi con me.',
    linkCopied: 'Link copiato',
    linkCopiedHint: 'Invialo al tuo avversario.',
    inviteCopied: "Link d'invito copiato",
    copyFailed: 'Copia non riuscita',
    copyFailedHint: 'Seleziona il link e copialo a mano.',
    challengeFailed: 'Sfida non riuscita.',
    challengeSent: 'Sfida inviata a {pseudo}.',
    challengeSentHint: 'In attesa della risposta.',
    createFailed: 'Impossibile creare la partita.',
    started: 'Partita iniziata.',
    startedHint: 'I colori sono stati sorteggiati.',
    serverUnreachable: 'Il server non è raggiungibile.',
  },

  board3d: {
    noWebgl:
      'Questo browser non offre accelerazione grafica. La vista 2D gioca esattamente la stessa partita.',
    switchTo2d: 'Passa al 2D',
    contextLost:
      'Il dispositivo ha ripreso la memoria grafica. La partita continua: nulla è perso.',
    backTo2d: 'Torna al 2D',
  },

  vision: {
    mistakes: 'Errori: {n}',
    mistakesOne: 'Errori: {n}',
    intro:
      'Viene annunciata una casa e tu ci clicchi sopra. Trenta secondi. Finché devi pensare per trovare «f6», quel tempo lo togli al calcolo.',
    foundAndAccuracy: 'case trovate · {taux}% di precisione',
    over: 'Prova finita.',
    ready: 'Tutto pronto? La prima casa apparirà qui.',
    time: 'Tempo',
    found: 'Trovate',
    record: 'Record',
    fromBlack: 'Vista dal Nero',
    fromBlackHint:
      "Un altro esercizio, e quello che manca più spesso: il tuo lato lo sai a memoria, l'altro mai.",
    noPenalty:
      'Un errore non toglie tempo: si tratta di creare un riflesso, non di mettere pressione. Punta a trenta case in trenta secondi.',
  },

  next: {
    dailyWorth:
      'La stessa per tutti quelli del tuo livello, e vale {xp} dei {total} punti del giorno. ',
    careerChapter: 'Carriera · capitolo {n}',
    someoneWaits: 'Qualcuno ti aspetta',
    yourTurnAgainst: 'Tocca a te contro {adversaire}',
    opponentOnline: 'È online, davanti alla scacchiera.',
    opponentOffline: 'Si è disconnesso, ma la partita resta valida.',
    playMyMove: 'Gioca la mia mossa',
    gamesWaiting: '{n} partite aspettano la tua mossa',
    oneGameWaiting: 'Una partita aspetta la tua mossa',
    correspondenceDetail: 'Per corrispondenza si gioca quando si vuole, ma si gioca.',
    goThere: 'Vai',
    gameInProgress: 'Partita in corso',
    gameContinues: 'La tua partita contro {adversaire} continua',
    gameWaitsOpponent: 'La tua partita aspetta un avversario',
    thinking: 'Sta pensando. Il tuo posto è conservato.',
    nobodyOpened: 'Nessuno ha ancora aperto il tuo link.',
    backToBoard: 'Torna alla scacchiera',
    gameLeftOpen: 'Partita in sospeso',
    computerLeftOpen: 'La tua partita contro il computer è rimasta aperta',
    halfMovesPlayed: '{n} semimosse giocate. Ti aspetta così com’era.',
    oneHalfMovePlayed: '{n} semimossa giocata. Ti aspetta così com’era.',
    resume: 'Riprendi',
    dailyChallenge: 'La sfida del giorno',
    onePositionOnly: 'Una posizione, e una sola, fino a mezzanotte',
    otherQuestsWait: 'Altre {n} missioni aspettano qui sotto.',
    oneOtherQuestWaits: 'Un’altra missione ({n}) aspetta qui sotto.',
    lastQuest: 'È la tua ultima missione della giornata.',
    findTheMove: 'Trova la mossa',
    aDailyQuest: 'Una missione del giorno',
    pointsOfDay: '{xp} / {total} punti di oggi.',
    questsLeft: ' Ancora {n} missioni prima di mezzanotte.',
    lastQuestBefore: ' Ultima missione prima di mezzanotte.',
    careerResumes: 'Il tuo percorso riprende da dove l’avevi lasciato.',
    nothingUrgent: 'Niente di urgente',
    allUpToDate: 'Tutto in ordine',
    allUpToDateDetail: 'La sfida è risolta, nessuna partita aspetta. Resta il piacere di giocare.',
    playAGame: 'Gioca una partita',
  },

  local: {
    flipBoard: 'Gira la scacchiera',
    undoLast: "Annulla l'ultima mossa",
    gameOver: 'Partita finita',
    boardTurning: 'Mossa giocata: la scacchiera gira…',
    turnTo: 'Muove: {couleur}',
    toMove: 'Al tratto',
    autoFlip: 'Rotazione automatica',
    autoFlipHint:
      'La scacchiera gira dopo ogni mossa, così ognuno la vede dal proprio lato. Aspetta un secondo, il tempo di vedere la mossa. Comodo con un telefono appoggiato tra voi.',
  },

  today: {
    title: 'Oggi',
    pointsAria: 'Punti di oggi',
  },

  myGames: {
    yourUsernameOn: 'il tuo nome su {service}',
    usernameOn: 'Nome utente {service}',
    vsComputer: 'Contro il computer',
    local: 'In due sullo stesso schermo',
    vsSomeone: 'Contro qualcuno',
    won: 'Vinta',
    lost: 'Persa',
    title: 'Le tue partite',
    hint: "Quelle che hai giocato qui. Un clic la carica, poi basta avviare l'analisi.",
    collapse: "Comprimi l'elenco",
    versus: 'contro {nom}',
    someOpponent: 'un avversario',
    level: '· livello {n}',
    showOthers: 'Mostra le altre {n} partite',
  },

  moveReport: {
    analysingProgress: 'analisi {n}/{total}',
    centipawnsLost: '{n} centesimi di pedone persi',
    title: 'Qualità delle mosse',
    acplTitle: 'Perdita media per mossa, in centesimi di pedone: un pedone vale cento.',
    hideDetail: 'Nascondi il dettaglio',
    showDetail: 'Mostra il dettaglio mossa per mossa',
  },

  guided2: {
    foundIt: 'Trovata: era quella la mossa.',
    startPosition: 'La posizione iniziale. Premi «Avanti» per cominciare.',
    otherSide: "Guarda la scacchiera dall'altro lato",
    seeAnswer: 'Vedi la risposta',
    endOfGame: 'Fine della partita',
    skip: 'Salta',
    next: 'Avanti',
  },

  next2: {
    title: 'E adesso?',
    andMistakes: ' e {n} errori gravi.',
    andOneMistake: ' e {n} errore grave.',
    noSeriousMistake: ' senza errori gravi, ma senza precisione.',
    phaseLine: '{phase}: {taux}% di precisione su {coups} mosse,{suite}',
    costliestPhase: 'È la fase che ti è costata di più.',
    whereItRecurs: 'Le posizioni in cui torna questo motivo',
    whatProgresses: 'Che cosa ti fa progredire al tuo livello',
  },

  guided: {
    lostGround: 'Qui hai perso terreno. Tocca a te trovare di meglio.',
    tryFirst: 'Gioca la mossa che avresti dovuto giocare, direttamente sulla scacchiera.',
    trySecond: "Non quella. Guarda che cosa minaccia l'avversario e che cosa è in presa.",
    tryMore: 'Ancora no: {n} tentativi. La risposta ti aspetta, se preferisci vederla.',
  },

  career2: {
    pointsSuffix: 'pt carriera',
    pointsAria: 'Punti carriera: {n}',
    pointsBefore: '{n} pt per {rang}',
    rankProgress: 'Progresso nel grado',
    lastRank: "Ultimo grado: sopra non c'è nulla.",
    oldScale:
      'Punti registrati con una scala precedente, che il dettaglio qui sopra non può ricostruire.',
    dayPointsNote:
      'I «punti di oggi» della scheda Oggi sono un altro contatore: sommano le missioni del giorno, su {total}, e tornano a zero a mezzanotte.',
    seeCareerMap: 'Vedi la mappa della carriera',
    scale:
      'Una lezione vale {lecon}, un puzzle di carriera {puzzle}, una vittoria in duello {victoire}. Un capitolo finito porta {chapitre}, più {etoile} per stella, e le stelle si guadagnano riuscendo {sansAide}.',
    noHelp: 'senza aiuto',
    xpLines: {
      lecon: 'lezioni seguite',
      leconOne: 'lezione seguita',
      puzzle: 'puzzle risolti',
      puzzleOne: 'puzzle risolto',
      victoire: 'vittorie in duello',
      victoireOne: 'vittoria in duello',
      chapitre: 'capitoli finiti',
      chapitreOne: 'capitolo finito',
      etoile: 'stelle guadagnate',
      etoileOne: 'stella guadagnata',
    },
    steps: {
      lecon: 'La lezione',
      leconDetail: 'Da due a cinque minuti, sulla scacchiera',
      puzzles: "L'allenamento",
      puzzlesDetail: '{n} puzzle sul tema',
      puzzlesDetailOne: '{n} puzzle sul tema',
      duel: 'Il duello',
      duelDetail: '{n} vittorie da ottenere',
      duelDetailOne: '{n} vittoria da ottenere',
      bilan: 'Il bilancio',
    },
    nextLesson: 'Inizia la lezione',
    nextPuzzles: 'Vai ai puzzle',
    morePuzzles: 'Ancora {n} puzzle',
    morePuzzlesOne: 'Ancora {n} puzzle',
    nextDuel: "Affronta l'avversario",
    moreDuel: 'Ancora una vittoria',
    pointsTowards: '{acquis} / {requis} punti per {rang}',
    maxRank: 'Grado massimo raggiunto',
    pointsWord: 'punti',
    newRank: 'Nuovo grado: {rang}',
    starsOutOf3: '{n}/3 stelle',
    starsOutOf3One: '{n}/3 stelle',
  },

  moves: {
    start: 'Inizio',
    previous: 'Mossa precedente',
    stopPlayback: 'Ferma la riproduzione',
    playThrough: 'Riproduci la partita',
    playThroughLong: 'Riproduci la partita mossa per mossa',
    list: 'Elenco delle mosse',
    empty: 'Le mosse giocate appariranno qui.',
    reviewGroup: 'Rivedi le mosse',
    firstMove: 'Prima mossa (Home)',
    previousArrow: 'Mossa precedente (freccia sinistra)',
    nextArrow: 'Mossa successiva (freccia destra)',
    lastMove: 'Ultima mossa (Fine)',
  },

  gate: {
    stillFree:
      "Giocare, imparare, risolvere puzzle e analizzare le tue partite resta libero, senza creare nulla. L'account è gratuito: un nome, una password, e l'indirizzo è facoltativo.",
    lookAnyway: 'Guarda lo stesso',
  },

  appli: {
    title: "L'app Android",
    intro:
      "Le Coup Parfait sul tuo telefono: un'icona nella schermata Home, lo schermo intero e nessun browser da aprire.",
    download: "Scarica l'app",
    fileLine: 'Versione {version} · file APK per Android',
    installTitle: 'Installarla',
    step1:
      "Sul tuo telefono Android tocca «Scarica l'app». Se il browser avvisa che questo tipo di file può essere dannoso, conferma il download.",
    step2:
      "Apri il file le-coup-parfait.apk dalla notifica del download o nell'app File, sotto Download.",
    step3:
      'La prima volta Android blocca le app che non vengono dal Play Store: tocca «Impostazioni», attiva «Consenti da questa origine», poi torna indietro.',
    step4: 'Tocca «Installa». Il cavallo compare nella schermata Home.',
    fromComputer: 'Al computer? Apri questa pagina sul telefono.',
    iphone:
      "Su iPhone o iPad non c'è un file da installare: aggiungi il sito alla schermata Home da Safari, con il pulsante di condivisione e poi «Aggiungi alla schermata Home».",
    updatesTitle: 'Aggiornamenti',
    updatesContent:
      "I contenuti si aggiornano da soli: l'app mostra il sito in diretta e ogni novità arriva subito.",
    updatesShell:
      "L'app in sé cambia meno spesso. Quando esce una nuova versione te la propone e si installa sopra la vecchia: account, partite e preferenze restano.",
    notificationsTitle: 'Notifiche',
    notificationsInApp:
      "L'app ti avvisa come ogni altra app del telefono: un invito a giocare, una richiesta di amicizia, una mossa per corrispondenza, la sfida del giorno. Attivale in Preferenze, scheda Notifiche.",
    yourApp: 'La tua app',
    installedVersion: 'Versione {version}',
    upToDate: 'Aggiornata',
    newVersion: 'La versione {version} è pronta.',
    update: 'Aggiorna',
    auto: 'Aggiornamento automatico',
    updatesByPlay: 'Gli aggiornamenti arrivano dal Play Store, come per le altre app.',
    autoHint:
      "Quando esce una nuova versione, l'app la scarica da sola e apre l'installazione. Android ti chiede sempre conferma.",
    stepAuthorize:
      "Consenti a «Le Coup Parfait» di installare app, poi torna qui: l'aggiornamento riprenderà da solo.",
    stepDownload: "Download dell'aggiornamento…",
    stepDownloadPercent: "Download dell'aggiornamento… {pourcentage}%",
    stepInstaller: "Conferma l'aggiornamento nella finestra di Android.",
    stepError: "Impossibile scaricare l'aggiornamento. Controlla la connessione e riprova.",
    signInTitle: 'Ricevi avvisi su questo telefono',
    signInBlurb:
      "Accedi nell'app: potrai ricevere gli inviti, le mosse per corrispondenza e il promemoria della sfida del giorno.",
    bannerTitle: "Nuova versione dell'app",
    bannerBlurb: 'La versione {version} si installa sopra questa: account e partite restano.',
  },

  suppressionCompte: {
    title: 'Elimina il tuo account',
    intro: 'È definitivo: non si può tornare indietro.',
    erased:
      'Che cosa si cancella: email, password, progressi, analisi e studi, amici, sfide, notifiche, punteggio e la sua cronologia.',
    kept: 'Che cosa resta: le tue partite, con un nome anonimo (joueur-…), perché sono anche dei tuoi avversari. Nulla in esse indica più il tuo account.',
    password: 'La tua password',
    confirmName: 'Scrivi il tuo nome utente, {pseudo}, per confermare',
    button: 'Elimina definitivamente il mio account',
    done: 'Il tuo account è stato eliminato. Arrivederci!',
    signedOut: "Prima accedi: l'eliminazione si conferma con la password.",
    admin:
      'Un account di amministrazione non si elimina da qui: il suo nome dà dei diritti, e liberarlo li regalerebbe a chi lo prendesse dopo.',
    forgot: 'Password dimenticata? Prima recuperala, poi torna qui.',
    link: 'Elimina il mio account',
  },

  confidentialite: {
    title: 'Informativa sulla privacy',
    intro:
      'Che cosa Le Coup Parfait sa di te, perché, per quanto tempo e come cancellare tutto. Niente pubblicità, niente misurazione del pubblico, niente rivendita: qui non esiste nulla di tutto ciò.',
    updated: 'Aggiornato: {date}',
    whoTitle: 'Chi è responsabile',
    who: "Questo sito è un'istanza di Le Coup Parfait, un software libero. Lo gestisce il suo amministratore, il solo ad accedere al server e al suo database.",
    contact: 'Per qualsiasi domanda sui tuoi dati: {contact}.',
    contactUnknown:
      "Per qualsiasi domanda sui tuoi dati, scrivi all'amministratore di questa istanza.",
    withoutAccountTitle: 'Senza account',
    withoutAccount:
      'Puoi giocare, imparare e analizzare senza account. Preferenze e progressi restano allora nel tuo browser: il server non li vede. Viene salvato un solo cookie, per la lingua, così i messaggi del server usano quella giusta (un anno).',
    accountTitle: 'Con un account',
    accountPublic:
      'Nome utente, avatar, punteggi, statistiche e partite recenti. Sono pubblici: è così che funziona una classifica.',
    accountPassword: "Un'impronta (hash) della tua password, mai la password stessa.",
    accountGoogle:
      "Se accedi con Google: l'identificativo del tuo account Google e, se verificato, il tuo indirizzo email. Google, da parte sua, sa che accedi a Le Coup Parfait.",
    accountEmail: 'Il tuo indirizzo email, se lo dai: serve solo a recuperare la password.',
    accountProgress:
      'Le tue partite, i tuoi progressi (lezioni, puzzle, carriera, sfida del giorno), le analisi e gli studi salvati, gli account che segue il tuo allenatore, i tuoi amici e le tue sfide.',
    accountSessions:
      'Le tue sessioni, con il nome del browser per riconoscere i tuoi dispositivi, e il cookie che ti tiene collegato (30 giorni).',
    notificationsTitle: 'Notifiche',
    notifications:
      "Se le attivi, il dispositivo viene registrato con il tuo fuso orario, così il promemoria quotidiano arriva all'ora giusta. In un browser il contenuto è cifrato solo per lui: Google, Mozilla o Apple lo trasmettono senza poterlo leggere. Nell'app Android passa da Firebase Cloud Messaging, di Google, che può leggerne titolo e testo, per esempio «Qualcuno ti invita a giocare». «Non riceverle più» cancella la registrazione.",
    outsideTitle: 'Che cosa esce dal server',
    outsideTablebase:
      'Finali con sette pezzi o meno: solo la posizione viene inviata alle tablebase di Lichess.',
    outsideImport:
      'Importare le partite: il nome utente che scrivi viene inviato a chess.com o Lichess.',
    outsideLichess:
      "Giocare su Lichess, se colleghi il tuo account: il tuo browser parla direttamente con Lichess, che vede le tue partite e il tuo indirizzo IP. L'autorizzazione resta sul tuo dispositivo e non arriva mai a questo server. «Scollega» la revoca.",
    outsideCoach:
      'Il tuo allenatore, se gli lasci seguire un account: il tuo nome utente di Chess.com o Lichess è conservato qui e il nostro server legge lì le tue partite regolarmente, finché non lo fermi.',
    outsideAi:
      "L'assistente IA, se lo configuri: la posizione o le mosse, l'analisi e la tua domanda vanno al fornitore scelto (OpenAI, Anthropic, Google, Mistral, OVHcloud…), senza i nomi dei giocatori. La tua chiave, se serve, passa da questo server, che non la conserva e non la scrive in alcun registro. Un modello locale, come Ollama, è chiamato direttamente dal tuo browser.",
    outsideEmail: 'Le email di recupero della password, inviate al tuo indirizzo.',
    outsideVoice:
      'La sintesi vocale del tuo browser può usare un servizio online, a seconda del sistema. La voce del server resta sul server.',
    outsideNothingElse:
      "Nient'altro: nessun carattere, script o immagine è caricato da un altro sito.",
    chatTitle: 'La chat nelle partite',
    chat: "I messaggi di una partita dal vivo si conservano solo per la sua durata. Se ne segnali uno, viene salvato con il nome utente dell'autore perché l'amministratore possa leggerlo, poi cancellato entro 90 giorni. I giocatori che blocchi restano nel tuo browser.",
    retentionTitle: 'Per quanto tempo',
    retention:
      'I tuoi dati restano finché esiste il tuo account. Le sessioni scadono dopo 30 giorni. Il database è salvato ogni giorno e ogni copia è tenuta 14 giorni: i dati cancellati spariscono quindi del tutto dopo due settimane.',
    deleteTitle: 'Elimina il tuo account',
    delete:
      "Puoi eliminare il tuo account quando vuoi, dal profilo o dalla pagina dedicata, nell'app come nel browser. Tutto ciò che è solo tuo viene cancellato. Le tue partite, che sono anche dei tuoi avversari, restano sotto un nome anonimo, senza nulla che porti a te.",
    rightsTitle: 'I tuoi diritti',
    rights:
      'Puoi chiedere una copia dei tuoi dati, la loro correzione o cancellazione scrivendo al contatto indicato sopra. In caso di disaccordo puoi rivolgerti anche alla tua autorità per la protezione dei dati.',
  },

  horsLigne: {
    title: 'Nessuna connessione',
    pageNeedsNetwork: 'Questa pagina ne ha bisogno. Intanto puoi usare:',
    stillWorks: 'Che cosa funziona offline',
    retry: 'Riprova',
    ratedNeedsNetwork: 'Le partite classificate richiedono una connessione.',
    engineTakesOver: 'Nessuna connessione: il computer continua con il motore del tuo dispositivo.',
    settingTitle: 'Offline',
    settingBlurb: 'Lezioni, le tue aperture e partite contro il computer, anche in treno.',
    ready: 'Pronto',
    downloading: 'Download… {n}%',
    failed: 'Il download si è interrotto. Riprova.',
    download: 'Scarica',
    downloadSize: 'Scarica ({mo} MB)',
  },

  installDesktop: {
    title: 'Sul tuo computer',
    intro:
      "Un'icona sul desktop e una finestra tutta sua, senza schede né barra degli indirizzi. Niente da scaricare: è lo stesso sito.",
    button: 'Installa su questo computer',
    done: 'Installato: Le Coup Parfait ti aspetta sul desktop.',
    chrome:
      "Chrome o Edge: clicca sull'icona di installazione a destra della barra degli indirizzi.",
    safari: 'Safari su Mac: menu File, poi «Aggiungi al Dock».',
    firefox: 'Firefox non può installare un sito: apri questa pagina in Chrome o Edge.',
  },

  install: {
    alreadyDone: "Già fatto: stai leggendo dall'app installata.",
    ios: 'Su iPhone e iPad: tocca condividi, poi «Aggiungi alla schermata Home». Sblocca anche le notifiche.',
    blurb:
      "Un'icona nella schermata Home, a tutto schermo, senza barra degli indirizzi, e niente da scaricare da uno store: è lo stesso sito.",
    manual: 'Cerca «Installa» o «Aggiungi alla schermata Home» nel menu del browser.',
  },

  leaderboard: {
    unavailable: 'Classifica non disponibile',
    unavailableHint: 'Torna tra un attimo. Il resto del sito funziona.',
    empty: 'Ancora nessuno in classifica',
    intro:
      'Punteggio Glicko-2, come sulle grandi piattaforme. Servono almeno {n} partite per comparire.',
    gamesAndWinRate: '{n} partite · {taux}% di vittorie',
    emptyHint:
      'Gioca {n} partite classificate a questa cadenza per comparire qui. Entrambi i giocatori devono avere un account.',
    conservativeBefore: "L'ordine usa un",
    conservativeStrong: 'punteggio prudente',
    conservativeAfter:
      " — si tolgono due deviazioni standard. Chi ha appena vinto tre partite è ancora un'incognita e non va subito al primo posto. Giocare con regolarità riduce il dubbio e fa salire.",
    provisionalNote:
      'Il punto interrogativo indica un punteggio provvisorio: si muove ancora molto. Servono circa dieci partite per precisarlo, di più con avversari lontani dal tuo livello.',
  },

  verify: {
    alreadyDoneText: "L'indirizzo di {pseudo} era già confermato. Non c'è altro da fare.",
    thanksText:
      "Grazie, {pseudo}. Il tuo indirizzo servirà a recuperare la password se la perdi, e a nient'altro.",
    incompleteLink: 'Questo link è incompleto.',
    serverUnreachable: 'Il server non è raggiungibile.',
    alreadyDone: 'Era già fatto',
    confirmed: 'Indirizzo confermato',
    accountWorks: "Il tuo account funziona: resta solo da confermare l'indirizzo.",
  },

  stakesList: {
    pageIntro:
      "{n} aperture spiegate da ciò che cercano e non dalle varianti: l'idea, la struttura dei pedoni, il piano di ogni campo e la trappola delle prime dieci mosse.",
    afterE4: 'Dopo 1.e4',
    afterE4Sub: 'Il centro preso subito, e i sei modi di rispondere.',
    afterD4: 'Dopo 1.d4',
    afterD4Sub: 'Più lento, più chiuso, con piani che durano trenta mosse.',
    noCentrePawn: 'Nessun pedone al centro',
    noCentrePawnSub: "L'inglese e la Réti: il centro si controlla da lontano, con i pezzi.",
    title: 'La posta in gioco nelle aperture',
    intro:
      "Nessuna variante da imparare a memoria. Sapere dieci mosse di teoria non serve se all'undicesima non sai cosa cerchi, e l'avversario esce dal libro quasi sempre alla quarta. Resta il piano: sta in tre frasi per apertura e vale per tutta la partita.",
    searchPlaceholder: "Cerca un'apertura, un codice ECO, una trappola…",
    searchAria: 'Cerca nelle schede di apertura',
    noMatch:
      "Nessuna scheda corrisponde a «{recherche}». L'esploratore conosce tutte le 3810 aperture con un nome.",
    explorerNote:
      "La tua apertura non c'è? L'esploratore ne conosce 3810, le riconosce per trasposizione e dà le statistiche per fascia di livello.",
  },

  game: {
    timeLeftOf: 'Tempo rimasto a {nom}',
    writesToYou: '{nom} ti scrive',
    unreadMessages: '{n} messaggi non letti',
    unreadMessagesOne: '{n} messaggio non letto',
    yourTurn: 'Tocca a te',
    opponentTurn: 'L’avversario sta pensando…',
    thinking: 'Sto pensando…',
    check: 'Scacco!',
    checkmate: 'Scacco matto',
    stalemate: 'Stallo — patta',
    draw: 'Patta',
    resign: 'Abbandona',
    offerDraw: 'Proponi patta',
    drawOffered: 'Patta proposta',
    acceptDraw: 'Accetta la patta',
    declineDraw: 'Rifiuta',
    takeback: 'Ritira la mossa',
    takebackRequested: 'Ritiro richiesto',
    rematch: 'Rivincita',
    newGame: 'Nuova partita',
    flipBoard: 'Gira la scacchiera',
    analyse: 'Analizza la partita',
    moves: 'Mosse',
    captured: 'Pezzi catturati',
    hint: 'Suggerimento',
    showThreats: 'Mostra le minacce',
    youWon: 'Hai vinto!',
    youLost: 'Hai perso',
    itsADraw: 'Patta',
    byCheckmate: 'per scacco matto',
    byResignation: 'per abbandono',
    byTimeout: 'per tempo',
    byStalemate: 'per stallo',
    byRepetition: 'per ripetizione',
    byFiftyMoves: 'per la regola delle cinquanta mosse',
    byInsufficientMaterial: 'materiale insufficiente',
    ratingChange: 'Punteggio',
    over: {
      whiteWins: 'Vince il Bianco',
      blackWins: 'Vince il Nero',
      win: 'Vittoria!',
      loss: 'Sconfitta',
      draw: 'Patta',
      close: 'Chiudi',
      against: 'contro {adversaire}',
      moveCount: '{n} mosse',
      moveCountOne: '{n} mossa',
      share: 'Condividi',
      shareWin: 'Ho battuto {adversaire} a scacchi in {coups}. Tocca a te!',
      shareLoss: '{adversaire} mi ha battuto a scacchi in {coups}. Saprai fare meglio?',
      shareDraw: 'Patta contro {adversaire} in {coups}. Saprai fare meglio?',
      shareLocal: 'Una partita a scacchi finita in {coups}. Ne giochiamo una?',
      shareCopied: 'Risultato copiato',
      shareCopiedHint: 'Incollalo dove vuoi.',
      shareFailed: 'Copia non riuscita',
      notRated: 'Partita non classificata:',
      timeoutNoMate: 'tempo scaduto, ma l’avversario non poteva più dare matto',
      continueUntimed: 'Continua senza orologio',
      continueUntimedHint: 'Il risultato a tempo resta; il seguito non conta nelle statistiche.',
      continuedUntimed: 'Partita ripresa dopo la fine: questo esito non conta nelle statistiche.',
      rewindMate: 'Torna a prima del matto',
      rewindMateHint:
        'La sconfitta conta ancora. Rigioca il finale per vedere cosa si poteva fare. «Annulla» torna più indietro.',
      pgnEvent: 'Partita di Le Coup Parfait',
      seanceTheme: 'Tema della sessione',
      seanceNever:
        "Il tema non è comparso in questa partita. Capita: prova la stessa sessione in un'altra.",
      seanceFor: 'per te',
      seanceAgainst: 'contro di te',
      seanceMovesBefore: 'Comparso alle tue mosse',
      seanceMovesAfter: "— ritrovale nella lista o nell'analisi.",
      questTitle: 'Missione del giorno',
      questDone: '— fatta',
      questAllDone: 'Tutte le missioni del giorno sono fatte.',
      questRemaining: 'Oggi ti resta {n} missione.',
      questRemainingPlural: 'Oggi ti restano {n} missioni.',
      questTodo: 'Non ancora: serve una vittoria. Un’altra partita ed è fatta.',
      backToQuests: 'Torna alle missioni del giorno',
      playAgain: 'Gioca un’altra partita',
      backToMenu: 'Torna al menu',
    },
    reasons: {
      checkmate: 'per scacco matto',
      stalemate: 'per stallo — il re non è sotto scacco ma nessuna mossa è possibile',
      resign: 'per abbandono',
      timeout: 'per il tempo',
      draw: 'di comune accordo',
      insufficientMaterial: 'materiale insufficiente per dare matto',
      threefold: 'per triplice ripetizione',
      fiftyMoves: 'per la regola delle cinquanta mosse',
      aborted: 'partita annullata',
      abandoned: 'partita abbandonata',
    },
    view2D: 'Vista 2D',
    view3D: 'Vista 3D',
    switchView: 'Cambia vista',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\no un PGN completo, o una posizione FEN.',
    doneServer: 'Analisi finita (motore del server).',
    doneBrowser: 'Analisi finita (motore del browser).',
    engineServer: 'Stockfish sul server',
    engineBrowser: 'Stockfish nel browser',
    hideWhy: 'Nascondi',
    why: 'Perché?',
    winLossPoints: '−{n} pt',
    title: 'Analisi',
    pageTitle: "L'analisi, spiegata",
    tagShort: 'Mossa per mossa, che cosa ha cambiato la partita e qual era la migliore.',
    moveLine: 'Mossa {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} punti vittoria',
    tagLong:
      "Incolla una partita e scopri, mossa per mossa, che cosa l'ha cambiata: la mossa migliore sulla scacchiera e il motivo spiegato.",
    noMove: 'Nessuna mossa riconosciuta.',
    noMoveHint: 'Incolla un PGN, un FEN o un elenco di mosse.',
    failed: "L'analisi non è riuscita.",
    tryAgainSoon: 'Riprova tra un attimo.',
    notFound: 'Analisi non trovata.',
    notFoundHint: 'Forse è stata eliminata.',
    reopenFailed: 'Impossibile riaprire questa analisi.',
    handedOverEmpty: 'La partita ricevuta non conteneva mosse.',
    handedOverEmptyHint: 'Incolla il PGN a mano o rigioca una partita.',
    clipboardUnavailable: 'Gli appunti non sono disponibili.',
    clipboardUnavailableHint: 'Incolla il testo a mano.',
    onlineGames: 'Le tue partite online',
    onlineGamesHint:
      'Chess.com o Lichess, basta il nome utente. Qui non serve un account e non viene salvato nulla.',
    gameToAnalyse: 'Partita da analizzare',
    halfMoves: '{n} semimosse',
    pastePlaceholder: 'Incolla un PGN, un elenco di mosse o una FEN',
    whichSide: 'Da che parte stai?',
    neitherSide: 'Nessuna',
    sideHint:
      "Le spiegazioni si rivolgeranno a questo giocatore, anche sulle mosse dell'avversario.",
    depthLabel: "Profondità dell'analisi",
    depthHint:
      'Più profondo = più affidabile, ma più lento. 18 basta per gli errori di un giocatore di circolo; 24 per distinguere due buone mosse.',
    handedOverReady:
      "La tua partita è pronta, con il tuo colore impostato. Regola la profondità se vuoi e avvia l'analisi.",
    sharedServer:
      "Il motore analizza ogni posizione su un server condiviso: circa trenta secondi a partita. È gratis e senza limiti, ma c'è una sola macchina.",
    phasePositionsServer: 'Valutazione delle posizioni (motore del server)',
    phasePositionsBrowser: 'Valutazione delle posizioni (motore del browser)',
    phaseWriting: 'Scrittura delle spiegazioni',
    abort: "Interrompi l'analisi",
    engineNote:
      "L'analisi usa prima lo Stockfish del server. Se non è disponibile, continua nel tuo browser, un po' meno in profondità.",
    pgnEvent: 'Analisi di Le Coup Parfait',
    pgnCopied: 'PGN copiato',
    pgnCopiedHint: 'Incollalo dove vuoi: contiene le annotazioni.',
    copyRefused: 'Copia rifiutata dal browser',
    copyRefusedHint: 'Usa «PGN» per avere il file.',
    imageFailed: 'Immagine non riuscita',
    imageFailedHint: 'Il browser non ha voluto disegnare la posizione.',
    imageSaved: 'Immagine salvata',
    imageSavedHint: "La posizione, con l'ultima mossa evidenziata.",
    gameResult: 'Risultato della partita',
    backToDashboard: 'Torna al quadro: curva, alternative, momenti chiave',
    stepByStepTitle: 'Rivedi passo per passo: una scacchiera, una frase, un pulsante',
    stepByStep: 'Passo per passo',
    voiceOn: 'Attiva la voce',
    voiceOff: 'Disattiva la voce',
    copyPgnTitle: 'Copia il PGN annotato per analizzarlo altrove',
    downloadPgnTitle: 'Scarica la partita annotata in PGN',
    saveImageTitle: 'Salva la posizione come immagine PNG',
    analyseAGame: 'Analizza una partita',
    otherGame: "Un'altra partita",
    recommendedLine: 'Variante consigliata',
    notReplayable:
      'Questa mossa non si può rigiocare in questa posizione: spiegarla vorrebbe dire inventare.',
    whatYouCouldPlay: 'Che cosa potevi giocare',
    rankTitle: 'Mossa n. {rang} su {total} per il motore',
    moveNotationTitle: 'La mossa, in notazione scacchistica',
    scoreTitle: 'Valutazione dopo questa mossa, in pedoni. Positiva: il Bianco sta meglio.',
    engineLineTitle: 'Linea prevista dal motore: {coups}',
    playedTitle: 'La mossa che hai giocato in partita',
    played: 'giocata',
    bestTitle: 'La prima scelta del motore in questa posizione: quella da giocare',
    best: 'migliore',
    summary: 'Resoconto della partita',
    accuracy: 'Precisione',
    noTurningPoint:
      'Nessuna mossa ha girato la partita: il vantaggio non ha mai cambiato lato di colpo.',
    keyMoments: 'Momenti chiave',
    winner: 'Vincitore della partita',
    averageLossOf: 'perdita media: {acpl} centipedoni ·',
    performanceOf: 'prestazione in questa partita ≈ {elo} Elo',
    performanceTitle:
      'Quanto valgono le mosse di questa partita, non il tuo punteggio. Basta un errore grave per perdere una partita giocata bene, e un avversario debole abbellisce la misura.',
    import: 'Importa una partita',
    importPlaceholder: 'Incolla qui un PGN, un FEN o un elenco di mosse…',
    analyse: 'Avvia l’analisi',
    analysing: 'Analisi in corso…',
    depth: 'Profondità',
    bestMove: 'Mossa migliore',
    yourMove: 'La tua mossa',
    evaluation: 'Valutazione',
    evalBar: 'Barra di valutazione',
    whyBetter: 'Perché è meglio',
    engineLines: 'Varianti del motore',
    openingPlayed: 'Apertura giocata',
    estimatedLevel: 'Livello stimato',
    averageLoss: 'Perdita media',
    exportPgn: 'Esporta in PGN',
    speak: 'Leggi ad alta voce',
    stopSpeaking: 'Ferma la lettura',
  },

  ia: {
    title: 'Assistente IA',
    optional: 'Facoltativo. Tutto il resto dell’app funziona senza.',
    blurbBefore:
      'La spiegazione di ogni mossa la scrive l’app, offline e senza alcuna chiave. Collegando il tuo account aggiungi una cosa in più:',
    blurbStrong: 'far rivedere una partita intera e fare le tue domande',
    blurbAfter: ': «e se avessi giocato altro?», «perché quella casa è debole?».',
    enable: 'Attiva l’assistente',
    enableHint: 'Con il tuo account, o con un servizio gratuito che non lo richiede.',
    provider: 'Fornitore',
    onYourMachine: 'sul tuo computer',
    keyRequired: 'chiave necessaria',
    keyOptional: 'chiave facoltativa',
    apiKey: 'Chiave API',
    pasteKey: 'Incolla qui la tua chiave',
    keyOptionalPlaceholder: 'Lascia vuoto se il servizio non la chiede',
    keyStorage: 'Salvata solo in questo browser: mai sui nostri server, mai legata al tuo account.',
    model: 'Modello',
    refreshList: 'Aggiorna l’elenco',
    pickModel: '— scegli un modello —',
    savedModel: '{modele} (salvato)',
    noModelLocal: 'Nessun modello rilevato. Avvia il servizio, scarica un modello, poi aggiorna.',
    noModelRemote:
      'Inserisci la chiave per vedere l’elenco, o scrivi l’identificativo del modello usato dal tuo fornitore.',
    retiredModel:
      'Questo modello è di una generazione ritirata. Fallirà alla prima chiamata: scegline uno più recente.',
    seeModels: 'Vedi i modelli offerti da {fournisseur} ↗',
    answerLength: 'Lunghezza delle risposte',
    lengthShort: 'molto breve',
    lengthMedium: 'misurata',
    lengthLong: 'ampia',
    testConnection: 'Prova la connessione',
    testOk: 'risponde',
    testKo: 'non riuscita',
    answers: 'L’assistente risponde.',
    noAnswer: 'L’assistente non risponde.',
    remoteKeyBefore: 'La tua chiave è salvata in questo browser e viene inviata solo a',
    remoteKeyMiddle:
      '. Poiché i browser vietano di chiamare direttamente questi servizi, la richiesta',
    remoteKeyStrong: 'passa da questo server',
    remoteKeyAfter:
      ', che la inoltra senza conservare nulla. Su un’istanza che non ospiti tu, questo significa fidarsi di chi la ospita; un servizio locale non ha questo inconveniente.',
    localKeyBefore: 'Questo servizio gira sul tuo computer: il browser gli parla direttamente, e',
    localKeyStrong: 'niente passa dai nostri server',
    localKeyAfter:
      '. Se la chiamata fallisce, di solito bisogna autorizzarlo a rispondere alle pagine web (variabile',
    localKeyEnd: 'per Ollama).',
    keysCleared: 'Chiavi cancellate da questo browser.',
    clearKeys: 'Cancella tutte le mie chiavi da questo browser',
    otherService: 'Altro servizio',
    removeProvider: 'Rimuovi {nom}',
    customName: 'Nome',
    customUrl: 'Indirizzo dell’API',
    customUrlHint: 'La radice compatibile con OpenAI, senza «/chat/completions».',
    customAdd: 'Aggiungi',
    addOpenAiService: 'Aggiungi un servizio compatibile con OpenAI',
    badAddress: 'Indirizzo non valido.',
    badAddressHint: 'Per esempio: https://api.groq.com/openai/v1',
    defaultCustomName: 'Servizio compatibile con OpenAI',
    groupFree: 'Gratuiti',
    groupAccount: 'Con il tuo account',
    noKeyNeeded: 'senza chiave',
    freeKey: 'chiave gratuita',
    someModelsFree: 'in parte gratuito',
    getKey: 'Crea una chiave su {fournisseur} ↗',
    mayLog: 'Questo fornitore può conservare le richieste gratuite.',
    nonCommercial: 'Offerta gratuita solo per uso non commerciale.',
    keyIsBilled: 'Gratis senza chiave. Se ne inserisci una, l’uso viene fatturato.',
    emptyAnswer:
      'Il modello non ha risposto nulla. Riprova, o scegline un altro nelle impostazioni dell’assistente.',
    freeLimit:
      'Il limite gratuito di questo servizio è stato raggiunto. Scegli un altro fornitore gratuito o riprova più tardi.',
    cutShort: 'La risposta si è interrotta prima della fine.',
    gameTitle: 'Il bilancio della partita di un’IA',
    gameInvite:
      'Un’IA rilegge la tua partita partendo dall’analisi del motore: che cosa l’ha decisa e su che cosa lavorare.',
    gameConnect: 'Collega un’IA',
    gameStart: 'Fai il bilancio della partita',
    gameWarning: 'Scritto da un’IA: può sbagliare. Fanno fede i numeri del motore.',
    gameSettings: 'Impostazioni dell’assistente IA',
    askHabit: 'Quale errore ricorre di più?',
    askTraining: 'Su che cosa dovrei lavorare questa settimana?',
  },

  commentary: {
    winChancesLost: ' · −{n} pt di probabilità di vittoria',
    best: 'migliore',
    listenWhy: 'Ascolta perché {coup}',
    listenExplanationOf: 'Ascolta la spiegazione di {coup}',
    playInstead: '{coup}: meglio questa',
    notReplayable: 'Questa mossa non si può rigiocare in questa posizione.',
    notReplayableHint: 'Spiegarla sarebbe tirare a indovinare.',
    placeholder:
      'La modalità commentata è attiva. Dopo ogni mossa vedrai che cosa potevi giocare, con le tre opzioni migliori e il perché.',
    staleBefore: 'Sulla tua mossa',
    staleAfter: ': da allora la posizione è cambiata.',
    check: 'Scacco',
    mate: 'Matto',
    review: 'Rivedi',
    analysing: 'Analisi della mossa…',
    muteVoice: 'Disattiva la voce',
    unmuteVoice: 'Attiva la voce',
    replayFull: 'Riascolta la spiegazione completa',
    replay: 'Riascolta la spiegazione',
    hideBestMove: 'Nascondi sulla scacchiera la mossa suggerita',
    showBestMove: 'Mostra sulla scacchiera la mossa suggerita',
    bestMoveAria: 'Mostra la mossa suggerita',
    resume: 'Riprendi la partita',
    pauseToRead: 'Pausa per leggere',
    resumeShort: 'Riprendi',
    pauseShort: 'Pausa',
    whatYouCouldPlay: 'Che cosa potevi giocare',
    played: 'giocata',
    yourMoveBest: 'La tua mossa: la migliore',
    nothingBetter: 'Il motore non aveva niente di meglio.',
    disable: 'Disattiva la modalità commentata',
    toggleTitle: 'Commenta ogni mossa in diretta',
    mode: 'Modalità commento',
  },

  quality: {
    brilliant: 'Brillante',
    great: 'Mossa unica',
    best: 'Mossa migliore',
    excellent: 'Eccellente',
    good: 'Buona mossa',
    book: 'Teoria',
    forced: 'Mossa forzata',
    inaccuracy: 'Imprecisione',
    mistake: 'Errore',
    blunder: 'Errore grave',
    miss: 'Occasione persa',
  },

  legend: {
    aria: 'Che cosa significano le frecce',
    safeWins: 'Guadagni materiale',
    safeWinsTitle: 'Questa mossa guadagna più di quanto rischia.',
    safeSquare: 'Casa sicura',
    safeSquareTitle: 'Lì il pezzo non è attaccato, o è difeso.',
    evenTrade: 'Cambio alla pari',
    evenTradeTitle: 'Perdi tanto quanto catturi.',
    losesPiece: 'Perdi il pezzo',
    losesPieceTitle: 'Il pezzo verrebbe catturato senza compenso sufficiente.',
    played: 'La tua mossa',
    playedTitle: 'La mossa che hai appena giocato.',
    playedBad: 'La tua mossa (errore)',
    playedBadTitle: 'La mossa giocata: per il motore è nettamente peggiore.',
    best: 'Meglio questa',
    bestTitle: 'Quello che conveniva giocare al posto della tua mossa, nella posizione precedente.',
    hint: 'Suggerimento',
    hintTitle: 'La mossa proposta dal suggerimento.',
    look: 'Da guardare',
    lookTitle: "Quello che ti mostra l'allenatore.",
    danger: 'Minaccia',
    dangerTitle: "Una mossa avversaria da tenere d'occhio.",
    solution: 'La soluzione',
    solutionTitle: 'La mossa attesa.',
    yourMoveNamed: '{coup}: la tua mossa',
    insteadNamed: '{coup}: al posto della tua mossa',
    playedNamed: '{coup}: la mossa giocata',
    mistakeNamed: '{coup}: errore',
  },

  learn: {
    title: 'Impara',
    subtitle: 'Lezioni guidate, al tuo ritmo, con una scacchiera e una voce.',
    pageTitle: 'Imparare gli scacchi',
    intro:
      '{lecons} lezioni guidate, {etapes} passi e una voce che spiega ogni mossa. Puoi cominciare senza sapere nulla: la prima lezione parte da una scacchiera vuota.',
    yourProgress: 'I tuoi progressi',
    lessonsOf: '{faites} / {total} lezioni',
    resumeWhere: 'Riprendi da dove eri',
    whereToStart: 'Da dove cominciare',
    chapterN: 'capitolo {n}',
    stepOf: 'passo {n} / {total}',
    stepsCount: '{n} passi',
    chaptersCount: 'capitoli: {n}',
    expandAll: 'Espandi tutto',
    collapseAll: 'Comprimi tutto',
    chapterHeading: 'Capitolo {n}',
    doneOf: '{faites} / {total} fatte',
    resumable: 'si può riprendere',
    totalHours:
      "Circa {n} ore di contenuti in tutto. Nessuna lezione è bloccata: vai dove vuoi, nell'ordine che vuoi.",
    palierTitle: 'Il tuo livello',
    palierBlurb:
      'Il programma ordinato in base a ciò che ti costa più punti al tuo livello, e i motivi che ti sfuggono davvero.',
    palierDetail: 'In base al tuo punteggio o a un test di dodici posizioni',
    principesTitle: 'Principi e promemoria',
    principesBlurb:
      'Quattro domande prima di ogni mossa e i principi delle tre fasi, ognuno con la sua eccezione.',
    principesDetail: 'Il promemoria appare anche durante le tue partite',
    ecouteTitle: 'Ascolta il programma',
    ecouteBlurb: 'Le lezioni lette ad alta voce, senza toccare nulla. Per ripassare facendo altro.',
    ecouteDetail: "{etapes} passi, uno dopo l'altro",
    seanceTitle: 'Sessione di allenamento',
    seanceShort: 'una partita costruita su un tema',
    seanceBlurb:
      'Una partita con un tema annunciato prima di iniziare e un riepilogo che ti dice dove è comparso.',
    seanceDetail: 'Avversario adatto al tuo livello',
    chapters: 'Capitoli',
    lessons: 'lezioni',
    minutes: 'min',
    start: 'Comincia',
    resume: 'Riprendi',
    completed: 'Completata',
    locked: 'Da sbloccare',
    nextLesson: 'Lezione successiva',
    previousLesson: 'Lezione precedente',
    yourTurnToPlay: 'Tocca a te: gioca la mossa indicata.',
    correct: 'Esatto!',
    tryAgain: 'Non proprio — riprova.',
    showMe: 'Mostramelo',
    replay: 'Rivedi',
    progress: 'Progresso',
    levels: {
      beginner: 'Principiante',
      intermediate: 'Intermedio',
      advanced: 'Avanzato',
    },
  },

  train: {
    title: 'Allenarsi',
    intro:
      'Le stesse posizioni, quattro modi di usarle: cercare la mossa giusta, riconoscerla in fretta, risolverne una al giorno o misurare il tuo livello.',
    puzzles: 'Tattica',
    puzzlesBlurb:
      "Una posizione, una mossa da trovare. La difficoltà segue la tua, e un errore non chiude l'esercizio.",
    puzzlesDetail: '6 milioni di posizioni · 12 temi · punteggio personale',
    rush: 'Puzzle rush',
    rushBlurb:
      'Più posizioni possibili prima che finisca il tempo. Non si calcola più, si riconosce.',
    rushDetail: '3 minuti, 5 minuti o sopravvivenza · al terzo errore il giro finisce',
    daily: 'Sfida del giorno',
    dailyBlurb:
      'Una sola posizione, la stessa per tutte le persone del tuo livello. La prossima arriva a mezzanotte.',
    dailyDetail: 'Conta per la serie e per le missioni del giorno',
    dailyDone: 'fatto',
    levelTest: 'Test di livello',
    levelTestBlurb:
      'Dodici posizioni, più difficili o più facili secondo le tue risposte. Alla fine, un livello stimato e cosa allenare.',
    levelTestDetail: 'Sei minuti · non tocca né il tuo Elo né il tuo punteggio puzzle',
  },

  progress: {
    title: 'Migliorare',
    intro:
      'Le lezioni e la carriera per imparare, le posizioni per esercitarsi, i riferimenti a portata di mano. Il tuo livello ti dice da dove cominciare.',
    metaDesc:
      'Il tuo livello, il test, le lezioni guidate, la carriera e i puzzle, tutto in un posto.',
    palier: 'Il tuo livello',
    palierBlurb: 'Ciò che costa più punti al tuo livello e i motivi che ti sfuggono.',
    palierDetail: 'In base al tuo punteggio o al test di livello',
    levelTest: 'Test di livello',
    levelTestBlurb:
      'Posizioni più o meno difficili secondo le tue risposte. Alla fine, un livello e che cosa allenare.',
    levelTestDetail: 'Non tocca né il tuo Elo né il tuo punteggio puzzle',
    lessons: 'Lezioni guidate',
    lessonsBlurb: 'Una scacchiera, una voce che spiega ogni mossa e niente di bloccato.',
    lessonsDetail: '{n} lezioni, dalle regole al repertorio di aperture',
    career: 'Carriera',
    careerBlurb: 'Capitoli da superare, ognuno con una lezione, problemi e un duello.',
    careerDetail: 'Serve un account, per conservare i progressi',
    puzzles: 'Tattica',
    puzzlesBlurb: 'Una posizione, una mossa da trovare. La difficoltà segue la tua.',
    puzzlesDetail: "Un errore non chiude l'esercizio",
    daily: 'Sfida del giorno',
    dailyBlurb:
      'La stessa posizione per tutti quelli del tuo livello. La prossima arriva a mezzanotte.',
    dailyDetail: 'Conta per la tua serie',
    dailyDone: 'fatto',
  },

  level: {
    title: 'Test di livello',
    intro:
      'Dodici posizioni, più o meno difficili secondo le tue risposte. Alla fine, un livello stimato e ciò che ti farà migliorare.',
    howItWorks: 'Come funziona',
    how1: 'Una posizione, una mossa, e si passa oltre. Se la trovi, la prossima è più difficile; altrimenti più facile. Nessun aiuto né secondo tentativo.',
    how2: "Le posizioni vengono dal catalogo Lichess e la difficoltà è misurata su milioni di tentativi. Non è un'opinione, è una misura.",
    how3: 'Il test non tocca né il punteggio dei puzzle né il tuo Elo. Bastano sei minuti.',
    lastTest: 'Ultimo test: {elo} il {date}. Rifarlo sostituirà quel risultato.',
    start: 'Inizia il test',
    seeMyTier: 'Vedi il mio livello',
    loadFailed: 'Impossibile caricare la posizione.',
    serviceDown: 'Il servizio puzzle non è raggiungibile.',
    needsCatalogue: 'Il test tornerà presto. Intanto puoi giocare una partita.',
    levelSetFailed:
      "Il tuo livello è misurato, ma non è stato possibile impostare l'avversario iniziale.",
    positionOf: 'Posizione {n} di {total}',
    positionRating: 'punteggio {cote}',
    whiteToPlay: 'Muove il Bianco: trova la mossa migliore.',
    blackToPlay: 'Muove il Nero: trova la mossa migliore.',
    found: 'Trovata',
    missed: 'Sbagliato',
    theMoveWas: 'La mossa era',
    nothingToFix:
      'Niente da correggere ora: il test misura, non insegna. Ritroverai questo motivo nella lista finale.',
    nextPosition: 'Posizione successiva',
    seeMyLevel: 'Vedi il mio livello',
    whereWeAre: 'A che punto è la misura',
    nextAround: 'Prossima posizione, intorno a',
    narrowing: 'La stima si affina a ogni risposta.',
    yourLevel: 'Il tuo livello stimato',
    foundOf: '{reussies} / {total} trovate',
    inGame: "in partita, all'incirca: la scala dell'Elo dell'app",
    range: 'tra {bas} e {haut}',
    pickedUp: 'Il tuo test di livello è stato recuperato',
    pickedUpHint:
      'Il tuo punteggio iniziale è {elo} invece di partire da zero. Le prime partite lo aggiusteranno.',
    unknownPosition: 'Una delle posizioni del test non si trova.',
    incoherentRun: 'Questo percorso non sembra un test svolto fino in fondo.',
    onPuzzleScale: 'sulla scala dei puzzle',
    twoNumbers:
      "I due numeri sono diversi, ed è normale: un puzzle annuncia che c'è qualcosa da trovare, una partita mai. Usa il primo per scegliere gli avversari, il secondo per gli esercizi.",
    yourTier: 'Il tuo livello',
    firstOpponentBefore: 'Primo avversario proposto contro il computer:',
    firstOpponentAfter:
      'I {paliers} livelli restano raggiungibili con il cursore, in entrambi i sensi, e il tuo punteggio cambia solo giocando.',
    whatProgresses: 'Che cosa mi fa migliorare ora',
    playAtThisLevel: 'Gioca a questo livello',
    retake: 'Rifai il test',
  },

  tier: {
    sources: {
      partie: 'dal tuo punteggio in partita',
      puzzle: 'stimato dal tuo punteggio nei puzzle',
      test: 'dal tuo test di livello',
      declare: 'da quanto indicato all’iscrizione',
    },
    title: 'Il tuo livello',
    intro:
      "Il programma ordinato non per capitoli, ma per ciò che ti costa più punti al tuo livello. Niente di nuovo da imparare qui: solo l'ordine in cui farlo.",
    yourLevel: 'Il tuo livello',
    nextTierFrom: 'Prossimo livello da {min}: {nom}.',
    takeTest: 'Fai il test di livello',
    retake: 'Rifai il test',
    fromDeclaration:
      "Questo numero viene dalla tua risposta all'iscrizione, non da una misura. Dodici posizioni bastano per verificarlo.",
    stale:
      'La tua misura ha {jours} giorni. Se da allora ti sei allenato, questo programma non è più il tuo.',
    testNeutral:
      'Dodici posizioni, sei minuti. Il test non tocca né il tuo Elo né il punteggio puzzle.',
    unknown:
      'Non sappiamo ancora a che punto sei: nessuna partita classificata, nessun puzzle. Dodici posizioni bastano, senza toccare alcun punteggio.',
    showAnyway: 'Sto iniziando, mostramelo lo stesso',
    weaknesses: 'Ciò che ti sfugge davvero',
    weaknessesCount: '{n} motivi misurati',
    weaknessesHint:
      'Calcolato dai tuoi puzzle, motivo per motivo. Quelli visti meno di cinque volte non contano: due errori su due non dicono nulla.',
    weaknessFound: '{n} trovati su {total}',
    bestReturn: 'Ciò che rende di più adesso',
    tierNamed: 'Livello',
    eloAndAbove: '{min} Elo e oltre',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} leve, in ordine di resa',
    practise: 'Metterlo in pratica',
    practiseHint:
      'Una partita di allenamento al tuo livello: avversario adatto, tema annunciato prima, modalità commento e un bilancio di dove è comparso il tema.',
    session: 'Sessione di allenamento',
    sixTiers: 'I sei livelli',
    backToMine: 'Torna al mio livello',
    alreadySeen: 'già visto',
    lessonNamed: 'Lezione · {titre}',
    guidedLesson: 'Lezione guidata',
    puzzlesOnTheme: 'Puzzle su questo tema',
    inGameSpeed: '({cadence}, partite: {parties})',
    inGameSpeedOne: '({cadence}, partite: {parties})',
    provisionalLeft: '— ancora provvisorio: servono almeno {n} partite per stabilizzarlo',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Principi e promemoria',
    intro:
      'Quattro domande da farsi prima di giocare e {n} principi guida, ognuno con il caso in cui non vale.',
    theMemo: 'il promemoria',
    beforeEveryMove: 'Prima di ogni mossa.',
    memoHint:
      "Dieci secondi, in quest'ordine. La prima domanda è la più importante e la più trascurata: ai livelli bassi, l'errore più comune è seguire il proprio piano senza aver guardato la mossa di fronte.",
    showInGame: 'Mostra il promemoria durante le mie partite',
    showInGameHint:
      "Un pannello richiudibile sotto la scacchiera, contro il computer. Toglilo appena è diventata un'abitudine: è lo scopo di ogni aiuto.",
    listTitle: 'I principi e le loro eccezioni',
    shownCount: 'Mostrati: {n}',
    opening: 'Apertura',
    endgame: 'Finale',
    positional: 'Gioco posizionale',
    phase: 'Fase della partita',
    allPhases: 'Tutto',
    middlegameShort: 'Mediogioco',
    spokenPrinciple: '{regle} {pourquoi} Eccezione: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Metterli in pratica',
    practiseHint:
      'Un principio letto non cambia nulla; un principio applicato venti volte di fila cambia tutto. Le sessioni didattiche annunciano un tema prima di cominciare, proprio per questo.',
    readAloud: "Ogni principio si può ascoltare: l'altoparlante, a destra.",
  },

  elo: {
    title: 'Calcolatore Elo',
    intro:
      'Il tuo Elo, il tuo coefficiente, le tue partite: quanto il torneo ti dà o ti costa, partita per partita, e la tua performance. La formula è quella della FIDE.',
    yourRating: 'Il tuo Elo',
    ratingRange: 'Tra 1000 e 3500.',
    coefficient: 'Coefficiente K',
    k40: "meno di 30 partite valide per l'Elo, o meno di 18 anni sotto 2300",
    k20: 'il caso generale, sotto 2400',
    k10: 'una volta raggiunto 2400, anche dopo essere scesi',
    win: 'Vittoria',
    drawResult: 'Patta',
    loss: 'Sconfitta',
    gamesHint: "Elo dell'avversario, poi il risultato",
    yourGames: 'Le tue partite',
    opponentRating: "Elo dell'avversario {n}",
    gameResult: 'Risultato della partita {n}',
    removeGame: 'Togli la partita {n}',
    addGame: 'Aggiungi una partita',
    summary: 'Bilancio',
    change: 'Variazione',
    newRating: 'nuovo Elo',
    score: 'Punti',
    expected: 'attesi',
    performance: 'Performance',
    opponentsAt: 'avversari a',
    onAverage: 'in media',
    formulaNote:
      'Punti attesi secondo la formula logistica, con la differenza limitata a 400 punti come fa la FIDE; performance letta nella sua tabella di conversione, limitata a ±800. La federazione francese usa la stessa formula per il suo Elo nazionale.',
  },

  listen: {
    stepHeader: 'passo {n} / {total}',
    playing: 'in riproduzione',
    paused: 'in pausa',
    stepOf: 'passo {n} / {total}',
    title: 'Ascolta il programma',
    intro:
      'Il programma letto ad alta voce, senza toccare nulla: il coach parla, la scacchiera segue, il passo successivo arriva quando finisce la frase. Per ripassare facendo altro.',
    revisionBefore:
      'I passi che di solito chiedono una mossa vengono giocati per te: ascolti la soluzione invece di cercarla. È quindi un',
    revisionStrong: 'ripasso',
    revisionMiddle: ' e non un apprendimento. Passa prima per',
    revisionLink: 'le lezioni guidate',
    revisionAfter: 'e ascoltale solo dopo.',
    wholeCurriculum: 'Tutto il programma',
    wouldAskYou:
      'Nella lezione, qui ti verrebbe chiesto: {consigne}. La mossa viene giocata per te.',
    previousStep: 'Passo precedente',
    nextStep: 'Passo successivo',
    pause: 'Pausa',
    listen: 'Ascolta',
    previousLesson: 'Lezione precedente',
    nextLesson: 'Lezione successiva',
    doItForReal:
      'Ti interessa questa lezione? Falla davvero: {lecon}. Resta ciò che si è giocato, non ciò che si è sentito.',
  },

  puzzles: {
    solutionSpoken: 'La soluzione è {coup}',
    title: 'Tattica',
    streakChip: 'serie di {n}',
    subtitle: 'Sei milioni di posizioni tattiche, ordinate per tema e per livello.',
    yourRating: 'Il tuo punteggio tattico',
    findTheMove: 'Trova la mossa migliore',
    whiteToPlay: 'Muove il Bianco',
    blackToPlay: 'Muove il Nero',
    correct: 'Ben visto!',
    incorrect: 'Non è quella.',
    solved: 'Risolto',
    next: 'Problema successivo',
    retry: 'Riprova',
    showSolution: 'Vedi la soluzione',
    themes: 'Temi',
    allThemes: 'Tutti i temi',
    streak: 'Serie',
    loadFailed: 'Impossibile caricare un problema.',
    unusable: 'Questo puzzle è inutilizzabile',
    unusableHint:
      'La posizione di questo puzzle non corrisponde alla soluzione. Il prossimo andrà bene.',
    noneAvailable: 'Nessun problema disponibile',
    emptyBase: 'I puzzle torneranno presto. Riprova tra un attimo.',
    serviceDown: 'Il servizio puzzle non è raggiungibile.',
    spokenWhite: 'Muove il Bianco. Trova la mossa migliore.',
    spokenBlack: 'Muove il Nero. Trova la mossa migliore.',
    onlyOne: "Trova la mossa migliore. Ce n'è una sola.",
    findBest: '— trova la mossa migliore',
    notIt: 'Non è quella. Riprova.',
    solutionIs: 'Soluzione:',
    dailyDone: 'Sfida del giorno completata!',
    dailyAlreadyDone: 'già fatta oggi',
    dailyOnlyOne: 'una sola posizione',
    timedRun: 'Corsa a tempo',
    solvedTitle: 'Risolto!',
    solvedDaily:
      'Era la posizione del giorno, la stessa per tutti quelli del tuo livello. La prossima arriva a mezzanotte.',
    solvedFirstTry: "Trovata al primo colpo. Era proprio quello che c'era da vedere.",
    solvedAfterTries: 'Ben giocato. Fanne un altro sullo stesso tema per fissare il motivo.',
    failedTitle: 'Sbagliato',
    shouldHavePlayed: 'La mossa era',
    replayRevealed:
      "Rigioca la posizione: è facendo tu la mossa che impari a riconoscere il motivo a colpo d'occhio.",
    replayOrReveal:
      'Rigioca la posizione, o chiedi la soluzione se sei in difficoltà: è facendo tu la mossa che impari a riconoscere il motivo.',
    whatToSee: "Che cosa c'era da vedere",
    puzzleRating: 'Punteggio problemi: {cote}',
    skip: 'Salta',
    restart: 'Ricomincia',
    myQuests: 'Le mie missioni',
    leaveDaily: 'Altri problemi',
    seeCategory: 'Mostra la categoria',
    accountHint:
      'Crea un account per seguire il tuo punteggio puzzle e non rivedere le stesse posizioni.',
    themeNames: {
      all: 'Tutti',
      fork: 'Forchetta',
      pin: 'Inchiodatura',
      skewer: 'Infilata',
      discoveredAttack: 'Attacco di scoperta',
      hangingPiece: 'Pezzo in presa',
      mateIn1: 'Matto in 1',
      mateIn2: 'Matto in 2',
      backRankMate: 'Matto del corridoio',
      sacrifice: 'Sacrificio',
      promotion: 'Promozione',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Pezzo intrappolato',
      quietMove: 'Mossa tranquilla',
    },
    dailyPuzzle: 'Problema del giorno',
  },

  session: {
    badge: 'seduta',
    opponentLevel: '{elo} Elo · livello {niveau}',
    atThisTier: 'a questo gradino: {n}',
    title: 'Sessione di allenamento',
    countOne: 'sedute: {n}',
    countMany: 'sedute: {n}',
    intro:
      'Una partita contro il computer con un avversario del tuo livello, un tema annunciato prima e un riepilogo che ti dice dove è comparso.',
    whichLevel: 'A che livello',
    opponentBefore: 'Il tuo avversario:',
    opponentAfter:
      ', circa {elo} Elo, più o meno il tuo livello. Una seduta non è una prova di forza: con un avversario troppo forte il tema non compare mai.',
    whichTheme: 'Su quale tema',
    pickForMe: 'Scegli per me',
    beforeStarting: 'Prima di iniziare',
    commentEachMove: 'Commenta ogni mossa',
    commentEachMoveHint:
      'Dopo ogni tua mossa, le tre opzioni migliori con il perché e quella consigliata con una freccia. Si gioca bene anche senza.',
    whatYouWatch: 'Che cosa osservi',
    atTheEnd: 'Alla fine',
    debriefPromise:
      'Il riepilogo conterà le posizioni in cui è comparso «{theme}», a tuo favore e contro, e dirà in quali mosse.',
    start: 'Inizia la seduta',
    pickTheme: 'Scegli un tema',
  },

  coach: {
    nav: 'Il mio coach',
    navHint: 'Segue le tue partite di Chess.com e Lichess',
    metaTitle: 'Il mio coach',
    metaDesc:
      'Il coach legge le tue partite di Chess.com e Lichess, le analizza e ti dice che cosa allenare.',
    title: 'Il mio coach',
    intro: 'Analizza le tue partite di Chess.com e Lichess, anche quando non ci sei.',
    gateTitle: 'Il coach richiede un account',
    gateWhy: 'Conserva le tue partite e i tuoi errori a tuo nome.',
    gain1: 'Le tue partite di Chess.com e Lichess, analizzate da sole',
    gain2: 'I tuoi errori, pronti da rivedere',
    gain3: 'Che cosa allenare per primo',
    loadFailed: 'Impossibile contattare il tuo coach.',
    saveFailed: 'Per ora non si può modificare.',
    toWorkOn: 'Da allenare',
    opening: 'Apertura',
    middlegame: 'Mediogioco',
    endgame: 'Finale',
    adviceOpening: "È all'inizio della partita che perdi di più.",
    adviceMiddlegame: 'È a metà partita che perdi di più.',
    adviceEndgame: 'È alla fine della partita che perdi di più.',
    trainOpening: 'Allenare le mie aperture',
    trainMiddlegame: 'Risolvere puzzle',
    trainEndgame: 'Giocare finali',
    yourMistakes: 'I tuoi errori',
    nothingStandsOut: 'Niente da segnalare',
    keepPlaying: 'Continua a giocare: con più partite il coach avrà più da dirti.',
    review: 'Rivedi i miei {n} errori',
    reviewOne: 'Rivedi il mio errore',
    won: 'Vinte',
    drawn: 'Patte',
    lost: 'Perse',
    accuracy: 'Precisione',
    percent: '{n}%',
    lastGames: 'Ultime partite',
    noMistake: 'nessun errore',
    mistakes: '{n} errori',
    mistakesOne: '1 errore',
    accounts: 'Account seguiti',
    follow: 'Segui',
    stop: 'Ferma',
    stopAria: 'Smetti di seguire {service}',
    homeLink: 'Il mio coach · {n} errori da rivedere',
    homeLinkOne: 'Il mio coach · 1 errore da rivedere',
    followThis: 'Fai seguire le mie partite al coach',
    unknownPlayer: 'Nome non trovato.',
    stateWaiting: 'Il coach cerca le tue partite…',
    stateAnalysing: 'Analisi di {n} partite…',
    stateAnalysingOne: 'Analisi di 1 partita…',
    stateUpToDate: 'Aggiornato',
    stateTrouble: 'Nessuna risposta, riproverà.',
  },

  revoir: {
    nav: 'I miei errori da rivedere',
    navHint: 'I tuoi errori, riproposti al momento giusto',
    metaTitle: 'I miei errori da ripassare',
    metaDesc:
      'Gli errori delle tue analisi tornano a intervalli crescenti finché non li giochi bene.',
    title: 'I miei errori da ripassare',
    intro:
      'Gli errori delle tue analisi tornano qui. Se trovi la mossa, la posizione torna più avanti; altrimenti domani.',
    dueToday: 'Da ripassare oggi: {n}',
    box: 'Casella {n} di {max}',
    findBetter: 'Trova di meglio di {coup}',
    findBetterHint: "È quello che hai giocato in questa posizione. C'era di meglio.",
    dontKnow: 'Non la vedo',
    notThis: 'Non è questa.',
    foundTitle: 'Trovata',
    foundHint: 'Tornerà: {date}.',
    missedTitle: 'Non stavolta',
    missedHint: 'Tornerà domani.',
    bestWas: 'Mossa migliore:',
    youPlayed: 'Nella tua partita:',
    why: 'Perché',
    next: 'Posizione successiva',
    finish: 'Fine',
    doneTitle: 'Ripasso finito',
    doneScore: 'Trovate oggi: {ok} su {n}.',
    doneHint: 'Quelle mancate tornano domani, le altre più avanti.',
    backToProgress: 'Torna a Migliorare',
    nothingDue: 'Niente da ripassare oggi',
    nothingDueHint: 'Prossimo ripasso: {date}.',
    noAnalysis: 'Ancora nessuna analisi',
    noAnalysisHint:
      "Analizza una tua partita dopo l'accesso: i suoi errori arriveranno qui, da ripassare finché li giochi bene.",
    analyse: 'Analizza una partita',
    noMistake: 'Nessun errore trovato',
    noMistakeHint:
      'Le tue analisi salvate non contengono errori tuoi, oppure il tuo colore non era noto.',
    catchingUp: 'Ricerca degli errori nelle tue analisi…',
    loadFailed: 'Impossibile caricare i tuoi errori.',
    needsAccount: 'Per ripassare gli errori serve un account',
    needsAccountHint:
      'I tuoi errori vengono dalle analisi salvate, e il ripasso deve ritrovarti il giorno dopo: bisogna sapere di chi sono.',
    gateTitle: 'Per ripassare gli errori serve un account',
    gateWhy:
      "Le posizioni vengono dalle tue analisi salvate, e il calendario deve ricordarsi di te da un giorno all'altro.",
    gain1: 'I tuoi errori, presi da ogni partita che analizzi',
    gain2: 'Tornano dopo 1, 2, 4, 8 e poi 16 giorni finché li trovi',
    gain3: 'La spiegazione di ogni errore, dopo aver giocato la posizione',
  },

  mesOuvertures: {
    nav: 'Le mie aperture',
    navHint: 'Sceglile e ripetile finché non le sai',
    metaTitle: 'Le mie aperture',
    metaDesc:
      'Scegli le tue aperture e ripetile mossa per mossa, a intervalli crescenti, finché non le sai.',
    title: 'Le mie aperture',
    intro: 'Scegli le tue aperture e ripetile finché non le sai.',
    asWhite: 'Con il Bianco',
    asBlack: 'Con il Nero',
    pickOne: 'Scegli una prima apertura qui sotto.',
    upToDate: 'Tutto in pari. Prossima sessione il {date}.',
    today: '{n} linee da giocare',
    todayOne: '1 linea da giocare',
    start: 'Inizia',
    progressOf: 'Progressi: {nom}',
    replay: 'Ripeti: {nom}',
    quit: 'Esci',
    doneTitle: 'Sessione conclusa',
    doneHint: 'Le tue linee torneranno al momento giusto.',
    backToList: 'Le mie aperture',
    yourMove: 'Qual è la tua mossa?',
    playThis: 'Gioca {coup}',
    alsoPlayed: "Si gioca anche questa. Cerca l'altra mossa.",
    showMe: 'Mostramela',
    seen: 'Tocca a te, senza aiuto',
    clean: 'Nessun errore',
    again: 'Tornerà alla fine della sessione',
    fromMemory: 'Ripeti a memoria',
    next: 'Continua',
    train: 'Allenati',
  },

  rush: {
    errorsOf: '{n} errori su {max}',
    errorsOfOne: '{n} errori su {max}',
    title: 'Corsa a tempo',
    whiteToPlay: 'Muove il Bianco: trova la mossa, in fretta.',
    blackToPlay: 'Muove il Nero: trova la mossa, in fretta.',
    hint: "Un problema dopo l'altro, sempre più difficile. Al terzo errore finisce.",
    threeMinutes: '3 minuti',
    threeMinutesHint: 'La più intensa. Smetti di calcolare e inizi a riconoscere.',
    fiveMinutes: '5 minuti',
    fiveMinutesHint: 'Il tempo di prendere il ritmo.',
    survival: 'Sopravvivenza',
    survivalHint: 'Senza orologio. Tre errori ed è finita.',
    preparing: 'Preparazione…',
    start: 'Comincia',
    footer:
      'I puzzle insegnano a trovare; questo insegna a riconoscere. È ciò che manca di più nelle partite veloci.',
    backToPuzzles: 'Torna ai problemi',
    solvedCount: 'puzzle risolti',
    solvedOne: 'puzzle risolto',
    recordIs: 'Il tuo record:',
    puzzlesWord: 'puzzle.',
    solvedWord: 'risolti',
    newRecord: 'Nuovo record',
    recordStays: 'Il tuo record resta {n}.',
    playAgain: 'Gioca ancora',
    changeMode: 'Cambia modalità',
    stopRun: 'Ferma la corsa',
  },

  duel: {
    title: 'Duello di puzzle',
    hint: 'Gli stessi puzzle, tre minuti, tre errori al massimo. Vince chi ne risolve di più.',
    challenge: 'Sfida',
    challengeFriend: 'Sfida un amico',
    noFriends: 'Ancora nessuno da sfidare',
    noFriendsHint: 'Aggiungi un amico, poi torna qui.',
    addFriend: 'Aggiungi un amico',
    needsAccount: 'Per un duello serve un account',
    from: '{pseudo} ti sfida a un duello di puzzle',
    detail: '{n} min · gli stessi puzzle',
    waitingAnswer: 'In attesa della risposta di {pseudo}…',
    waitingPlayer: 'In attesa di {pseudo}…',
    waitingHint: 'Il duello parte appena ci siete entrambi.',
    declined: '{pseudo} ha rifiutato.',
    gone: 'Questo duello non esiste più',
    allDuels: 'Scegli un amico',
    getReady: 'Tutto pronto?',
    seriesOver: 'Hai finito!',
    waitingEnd: '{pseudo} sta ancora giocando.',
    won: 'Hai vinto!',
    lost: 'Hai perso',
    draw: 'Parità',
    fewerErrors: 'Hanno deciso gli errori.',
    rematch: 'Rivincita',
    stop: 'Ferma',
    offline: 'Connessione persa. Nuovo tentativo…',
  },

  correspondence: {
    daysLeft: '{n} giorni rimasti',
    dayLeftOne: '{n} giorno rimasto',
    title: 'Corrispondenza',
    hint: 'Una mossa quando puoi. Nessuno aspetta davanti a uno schermo.',
    needsAccount: 'La corrispondenza richiede un account',
    needsAccountHint: "Una partita che dura settimane deve ritrovarti da una sessione all'altra.",
    moveRefused: 'Mossa rifiutata.',
    noGame: 'Nessuna partita. Iniziane una con qualcuno della tua rubrica.',
    newGame: 'Nuova partita',
    newGameHint: 'Si avvia dalla schermata di gioco, scegliendo una cadenza in giorni.',
    playSomeone: 'Gioca contro qualcuno',
    yourTurnIn: 'Tocca a te: {temps}',
    waiting: 'In attesa',
    finished: 'finita · {resultat}',
    yourTurnShort: 'tocca a te · {temps}',
    waitingShort: 'in attesa',
    overdue: 'tempo scaduto',
    hoursLeft: '{n} h rimaste',
    resignConfirm: 'Abbandonare questa partita?',
    pickAGame: 'Scegli una partita a sinistra, o iniziane una con qualcuno della tua rubrica.',
    versus: 'contro {nom}',
    youPlayDay: '· giochi con il {couleur} · giorni per mossa: {n}',
    youPlayDays: '· giochi con il {couleur} · giorni per mossa: {n}',
    gameOver: 'Partita finita: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Matti elementari',
        texte:
          'Dare matto a un re solo: con la donna, con la torre, con due torri, con due alfieri e infine con alfiere e cavallo, l’unico che richiede un vero metodo. Senza queste tecniche, guadagnare materiale non serve a nulla.',
      },
      pawn: {
        nom: 'Finali di pedoni',
        texte:
          'Solo re e pedoni. I più semplici in apparenza e i più spietati: una sola mossa imprecisa trasforma una vittoria in patta. È qui che si imparano l’opposizione e la regola del quadrato.',
      },
      bishop: {
        nom: 'Finali di alfieri',
        texte:
          'L’alfiere è forte nelle posizioni aperte ma controlla solo metà delle case. Da qui la trappola dell’alfiere di colore sbagliato, che rende patti finali vinti con un pedone in più.',
      },
      knight: {
        nom: 'Finali di cavalli',
        texte:
          'Il cavallo è lento: gli servono più mosse per attraversare la scacchiera. In questi finali conta la posizione del re molto più di quella del cavallo.',
      },
      'knight-bishop': {
        nom: 'Alfiere contro cavallo',
        texte:
          'Il confronto classico. Posizione aperta e pedoni su entrambe le ali: domina l’alfiere. Posizione chiusa e pedoni bloccati: il cavallo ha la meglio.',
      },
      'rook-pawn': {
        nom: 'Finali di torri e pedoni',
        texte:
          'Di gran lunga i più frequenti nella pratica. Lucena, Philidor, la torre dietro il pedone passato: poche posizioni chiave bastano a salvare o vincere centinaia di partite.',
      },
      'rook-pieces': {
        nom: 'Torre contro pezzi',
        texte:
          'Torre contro alfiere, contro cavallo, contro due pezzi leggeri. Forze squilibrate in cui il conto dei punti non dice quasi nulla.',
      },
      queen: {
        nom: 'Finali di donne',
        texte:
          'La donna dà scacco senza sosta: questi finali si giocano sul filo del rasoio, tra vittoria forzata e scacco perpetuo.',
      },
    },
    configurations: '{n} configurazioni',
    solvedOf: '{n} / {total} risolti',
    drawHeld: 'Patta tenuta!',
    missingBase: 'Finali non disponibili',
    source: 'Posizioni tratte da {depot}, con licenza GPL-3.0.',
    missingBaseHint: 'I finali torneranno presto. Riprova tra un momento.',
    title: 'Allenamento sui finali',
    intro:
      "{n} posizioni classificate. Ti viene dato un obiettivo, vincere o tenere la patta, e il computer si difende al meglio. Bisogna giocarla fino in fondo: non c'è una soluzione da recitare.",
    yourObjective: 'Il tuo obiettivo',
    piecesCount: '{n} pezzi',
    solved: 'finale risolto',
    difficultyOf: 'difficoltà {n}/5',
    spokenDraw: 'Il tuo colore: {couleur}. Tieni la patta.',
    spokenMate: " C'è matto in {n} mosse al meglio.",
    playAndWin: 'Il tuo colore: {couleur}. Vinci questa posizione.{mat}',
    allFamilies: 'Tutte le famiglie',
    win: 'Vincere',
    holdDraw: 'Tenere la patta',
    mateIn: ' · matto in {n}',
    winWithMate: 'Vincere: matto in {n} mosse al meglio',
    wonMessage: 'Vinto. La tecnica è tua.',
    drawnMessage: 'Patta tenuta. Proprio ciò che serviva.',
    thisExercise: 'questo esercizio',
    listenInstruction: 'Ascolta la consegna',
    youPlay:
      'Il tuo colore: {couleur}. Il computer si difende come meglio può: non ti regalerà nulla.',
    won: 'Vinto!',
    missed: 'Obiettivo mancato',
    lost: 'Posizione persa',
    retryWin:
      "La posizione era vinta. Riprovala: in un finale basta un'imprecisione per buttare via tutto.",
    retryDraw: 'Bisognava resistere. Riprova cercando la casa esatta per il tuo re.',
    acquired: 'Tecnica acquisita. Passa alla posizione successiva, un gradino più difficile.',
    fiftyMoves:
      "Vale la regola delle cinquanta mosse: se non fai progressi la partita è patta, e questo è un fallimento quando l'obiettivo è vincere.",
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Nessuna mossa registrata.',
    noMoveHint: 'Collega una scacchiera elettronica e la partita si scriverà da sola.',
    intro:
      "Metti il dispositivo tra i due giocatori. Ognuno tocca il proprio lato dopo la mossa, come su un orologio meccanico. Con una scacchiera elettronica non devi toccare nulla: vede la mossa, cambia l'orologio e scrive la partita.",
    start: 'Inizia: muove il Bianco',
    startHint: "Il primo tocco avvia l'orologio del Bianco senza togliergli tempo.",
    analyse: 'Analizza la partita',
    asSeenByBoard: 'La partita vista dalla scacchiera',
  },

  savedAnalyses: {
    sourceLocal: 'Partita giocata qui',
    sourceChesscom: 'Importata da Chess.com',
    sourceLichess: 'Importata da Lichess',
    sourcePgn: 'PGN incollato',
    depth: 'profondità {n}',
    accuracy: 'precisione: {n}%',
    unshareAria: "Non condividere più l'analisi {blancs} – {noirs}",
    shareAria: "Condividi l'analisi {blancs} – {noirs}",
    title: 'Le tue analisi',
    unshare: 'Non condividere più: il link smetterà di funzionare',
    share: 'Condividi con un link, senza account',
    forget: 'Dimentica questa analisi',
    forgetNamed: "Dimentica l'analisi {blancs} – {noirs}",
    removeFailed: 'Impossibile ritirarla.',
    linkRemoved: 'Link ritirato',
    linkRemovedHint: "L'analisi non è più raggiungibile da quel link.",
    shareFailed: 'Impossibile condividerla.',
    linkCopied: 'Link copiato',
    shareLink: 'Link di condivisione',
    deleteFailed: 'Impossibile eliminarla.',
    hint: 'Già calcolate: si riaprono subito, il motore non lavora di nuovo.',
  },

  streak: {
    days: '{n} giorni',
    dayOne: '{n} giorno',
    daysShort: '{n} g',
    record: 'record: {n}',
    inARow: '{n} giorni di fila',
    inARowOne: '{n} giorno di fila',
    goToDaily: 'giorni di fila: vai alla sfida del giorno',
    seeStreak: 'giorni di fila: vedi la tua serie',
    streakOf: 'Serie di {n}',
    lastSevenDays: 'gli ultimi sette giorni · oggi a destra',
    resetsToZero: 'Un giorno senza niente e la fiamma riparte da zero.',
    todayBefore: 'Oggi:',
    questsOf: 'missioni su {total}.',
    questOf: 'missione su {total}.',
    atStake: ' La tua serie è in gioco.',
    dailyAlreadyDone: 'Sfida del giorno già fatta',
    takeDaily: 'Vai alla sfida del giorno',
    ofOneDay: 'serie di {n} giorno',
    ofDays: 'serie di {n} giorni',
    dayCounts:
      'Un giorno conta appena una delle {n} missioni è compiuta, e la sfida del giorno è una di queste.',
    otherQuests: 'Vedi le altre {n} missioni',
  },

  stakes: {
    listenStakes: 'Ascolta la posta in gioco: {nom}',
    spoken:
      '{nom}. {idee} La struttura: {structure} Il piano del Bianco: {planBlancs} Il piano del Nero: {planNoirs} La trappola: {piege}',
    forWhite: 'per il Bianco',
    forBlack: 'per il Nero',
    whitePlan: 'Il piano del Bianco',
    blackPlan: 'Il piano del Nero',
    structure: 'La struttura',
    trap: 'La trappola',
    guidedLesson: 'La lezione guidata',
    seeOnBoard: 'Vedi sulla scacchiera',
  },

  errors: {
    somethingWrong: 'Qualcosa è andato storto',
    somethingWrongHint:
      'Non è stato possibile mostrare la schermata. Non è colpa tua e probabilmente non è definitivo: di solito basta riprovare.',
    notFound: 'Questa pagina non esiste',
    notFoundHint:
      "L'indirizzo può essere vecchio, oppure la partita, il profilo o lo studio che cerchi è stato eliminato.",
    incidentRef: "Riferimento dell'incidente:",
    backHome: 'Torna alla pagina iniziale',
    playAGame: 'Gioca una partita',
  },

  arenas: {
    running: 'In corso',
    scheduled: 'In arrivo',
    finished: 'Finite',
    createFailed: 'Creazione non riuscita.',
    created: 'Arena creata.',
    createdHint: 'Inizia tra cinque minuti.',
    soloBlurb:
      'Tu contro il computer. Da tre a sette avversari, di forza scelta o varia, e classifica a punti.',
    title: 'Arene',
    hint: 'Arriva e parti quando vuoi. Finita una partita, ti viene assegnato un nuovo avversario.',
    namePlaceholder: "Nome dell'arena: «Blitz del giovedì»",
    nameAria: 'Nome della nuova arena',
    create: 'Crea',
    createHint: '3 minuti a partita, 45 minuti di arena, inizio tra 5 minuti.',
    none: 'Nessuna arena',
    noneSignedIn: 'Creane una: inizierà tra cinque minuti, il tempo che arrivino gli altri.',
    noneSignedOut: 'Accedi per crearne una.',
    footer:
      "Un'arena vale solo se c'è gente: in tre è una sala d'attesa travestita. Avvisa gli amici prima di aprirne una.",
  },

  openings: {
    volumes: {
      A: {
        nom: 'Aperture di fianco',
        texte:
          'Tutto ciò che non comincia né con 1.e4 né con 1.d4 d5: inglese, Réti, olandese, Benoni.',
      },
      B: {
        nom: 'Semiaperte',
        texte: '1.e4 seguito da altro che 1…e5: siciliana, Caro-Kann, Pirc, scandinava.',
      },
      C: {
        nom: 'Aperte e francese',
        texte: '1.e4 e5: spagnola, italiana, gambetto di re, oltre alla difesa francese.',
      },
      D: {
        nom: 'Chiuse e Grünfeld',
        texte: '1.d4 d5: il gambetto di donna e le sue innumerevoli varianti, più la Grünfeld.',
      },
      E: {
        nom: 'Indiane',
        texte: '1.d4 Cf6 senza 2…d5: nimzoindiana, ovest-indiana, est-indiana, catalana.',
      },
    },
    englishName: 'Nome inglese: {nom}',
    movesCount: '{n} mosse',
    movesCountOne: '{n} mossa',
    gamesCount: '{n} partite',
    moveGames: '{coup}: {n} partite',
    title: 'Aperture',
    subtitle: '3810 aperture catalogate, spiegate e giocabili.',
    explorer: 'Esploratore',
    searchPlaceholder: 'Cerca un’apertura, un codice ECO…',
    variations: 'varianti',
    playThis: 'Gioca questa linea',
    mainLine: 'Linea principale',
    popularity: 'Popolarità',
    whiteWins: 'Bianco',
    draws: 'Patte',
    blackWins: 'Nero',
    catalogued: '{n} aperture in catalogo.',
    bothColours: 'Giochi con entrambi i colori',
    bothColoursAfter:
      '— è una scacchiera di studio, nessuno risponde. Procedi mossa per mossa e guarda dove porta ogni ramo.',
    stakesLink: 'La posta in gioco nelle {n} aperture da circolo',
    exactlyListed: 'Posizione censita esattamente.',
    lastKnown: 'Ultima posizione nota alla mossa {n}. Sei fuori dalla teoria.',
    startHint:
      "Gioca una prima mossa sulla scacchiera o scegli un'apertura dalla lista. Ogni ramo ha nome e codice: vedrai l'apertura precisarsi.",
    unlisted: "Questa posizione non è catalogata. Gioca una mossa nota o scegli un'apertura.",
    continuations: 'Continuazioni teoriche',
    searchOpening: "Cerca un'apertura o un codice ECO…",
    searchAria: "Cerca un'apertura",
    searchTitle: "Cerca un'apertura",
    searchHint:
      'Scrivi un nome (siciliana, francese, gambetto di donna) o scegli sopra un volume ECO.',
    datasetNote: 'Dati {source}, pubblico dominio (CC0).',
    bandBeginner: 'Principiante',
    bandClub: 'Circolo',
    bandStrong: 'Forte',
    whatIsPlayed: 'Che cosa si gioca qui',
    coverageBefore: 'Le statistiche coprono le prime',
    coverageStrong: '{n} mosse',
    coverageAfter:
      '. Oltre, ogni posizione è troppo rara perché una percentuale significhi qualcosa.',
    tooRare:
      'Meno di quaranta partite a questo livello da questa posizione: troppo poche per dire qualcosa di onesto. Sei già fuori dai sentieri battuti.',
    footer:
      '{parties} partite · mossa {coup} di {total} coperte · la seconda percentuale è il punteggio di chi muove, la patta vale mezzo punto.',
    masterGames: 'Partite di maestri',
  },

  chapitres: {
    c1: {
      titre: 'I pezzi e la loro strada',
      objectif: 'Saper muovere ogni pezzo e riconoscere uno scacco matto.',
    },
    c2: {
      titre: 'Non lasciare nulla in presa',
      objectif: 'Controllare, prima di ogni mossa, che cosa può catturare l’avversario.',
    },
    c3: {
      titre: 'Far uscire i pezzi',
      objectif: 'Sviluppare, arroccare, occupare il centro, in quest’ordine.',
    },
    c4: {
      titre: 'La forchetta e l’inchiodatura',
      objectif: 'Riconoscere i due motivi che vincono più partite.',
    },
    c5: {
      titre: 'Chiudere una partita vinta',
      objectif: 'Dare matto con la donna, poi con la torre. Senza esitare.',
    },
    c6: {
      titre: 'Resistere a un attacco',
      objectif: 'Niente panico: difendere, poi colpire al centro.',
    },
    c7: {
      titre: 'Contare il materiale',
      objectif: 'Sapere se un cambio è buono prima di farlo.',
    },
    c8: {
      titre: 'Un’apertura tutta tua',
      objectif: 'Giocare le prime otto mosse senza pensare, con entrambi i colori.',
    },
    c9: {
      titre: 'Accettare o rifiutare un gambetto',
      objectif: 'Scegliere tra il pedone offerto e il tempo che costa.',
    },
    c10: {
      titre: 'I finali di pedoni',
      objectif: 'Vincere il finale che tutti perdono: re e pedoni.',
    },
    c11: {
      titre: 'Il piano, non la mossa',
      objectif: 'Scegliere una debolezza avversaria e giocare tre mosse verso di essa.',
    },
    c12: {
      titre: 'Senza rete',
      objectif: 'Una partita intera, senza aiuti e senza commenti. Solo tu.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Primo passo',
      condition: 'Finire il capitolo 1',
    },
    'sans-faute': {
      nom: 'Senza errori',
      condition: 'Ottenere tre stelle in un capitolo',
    },
    triplette: {
      nom: 'Tripletta',
      condition: 'Tre stelle in tre capitoli',
    },
    tacticien: {
      nom: 'Occhio tattico',
      condition: 'Risolvere 25 puzzle della carriera',
    },
    erudit: {
      nom: 'Erudizione',
      condition: 'Vedere le dodici lezioni della carriera',
    },
    revanche: {
      nom: 'Rivincita',
      condition: 'Vincere dopo tre sconfitte di fila',
    },
    expeditif: {
      nom: 'Lampo',
      condition: 'Vincere una partita in meno di 25 mosse',
    },
    chirurgien: {
      nom: 'Mano ferma',
      condition: 'Vincere un duello senza chiedere aiuto',
    },
    'mi-chemin': {
      nom: 'A metà strada',
      condition: 'Raggiungere il capitolo 7',
    },
    'sans-filet': {
      nom: 'Senza rete',
      condition: 'Finire il capitolo 12',
    },
    couronne: {
      nom: 'La corona',
      condition: 'Finire l’intera carriera',
    },
  },

  career: {
    tag: 'Modalità carriera',
    intro:
      'Da «sapere come si muovono i pezzi» a «una partita intera senza rete». Ogni capitolo ha una lezione, cinque puzzle e un avversario scelto per ciò che ti fa allenare.',
    needsAccount: 'La carriera tiene il segno.',
    needsAccountHint:
      'Serve un account per ricordare i tuoi progressi nei dodici capitoli. È gratis: un nome utente e una password.',
    restartConfirm: 'Ricominciare la carriera dal primo capitolo?',
    restartHint: 'Stelle, punti e obiettivi della carriera saranno cancellati.',
    restartAction: 'Ricomincia',
    restarted: 'Carriera azzerata.',
    restartFailed: 'Impossibile ricominciare.',
    finished: 'Carriera terminata.',
    finishedHint:
      'I dodici capitoli sono alle spalle. Il seguito si gioca contro persone: è lì che iniziano le vere sorprese.',
    challengeSomeone: 'Sfida qualcuno',
    doItAllAgain: 'Rifare tutto',
    restart: 'Riavvia',
    starsTitle: 'Stelle vinte in tutti i capitoli',
    badgesTitle: 'Obiettivi sbloccati',
    losingStreak: '{n} sconfitte di fila: capita.',
    easedBefore: "L'avversario scende a",
    easedAfter:
      "per questo tentativo, giusto il tempo di ritrovarti. Ripassare la lezione aiuta spesso più di un'altra partita: lì è spiegato ciò che ti costa punti.",
    easedNone:
      "Il tuo avversario è già il più debole della scala: non ce n'è uno più morbido. Ripassare la lezione aiuta spesso più di un'altra partita: lì è spiegato ciò che ti costa punti.",
    reviewLesson: 'Ripassa la lezione',
    playAnyway: 'Gioca comunque',
    comingUp: 'in arrivo',
    starsOf3: '{n}/3 stelle',
    chapterOf: 'Capitolo {n} di {total}',
    allDone: 'Tutto fatto: si apre il capitolo successivo.',
    streakNote: '{n} sconfitta: non conta contro di te, solo le vittorie ti fanno avanzare.',
    streakNotePlural:
      '{n} sconfitte: non contano contro di te, solo le vittorie ti fanno avanzare.',
    badges: 'Obiettivi · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Rifiuta la richiesta di {pseudo}',
    nowFriends: "Anche {pseudo} te l'aveva chiesto: ora siete amici.",
    requestSent: 'Richiesta inviata a {pseudo}.',
    watchGameOf: 'Guarda la partita di {pseudo} contro {adversaire}',
    seeProfileOf: 'Vedi il profilo di {pseudo}',
    title: 'I miei amici',
    hint: 'Aggiungi le persone con cui giochi e inizia una partita con un clic.',
    needsAccount: 'La rubrica richiede un account',
    needsAccountHint:
      'Gli amici si trovano per nome utente: te ne serve uno. Bastano dieci secondi, senza e-mail.',
    challengeSent: 'Sfida inviata a {pseudo}.',
    challengeSentHint: 'In attesa della risposta.',
    copyRefused: 'Il browser ha rifiutato la copia.',
    copyRefusedHint: 'Seleziona il link a mano.',
    inviteTitle: "Invita qualcuno che non c'è ancora",
    inviteHint: "Invia questo link. Appena creato l'account, sarete già amici.",
    oneRequest: 'Una richiesta di amicizia',
    manyRequests: 'Richieste di amicizia: {n}',
    accept: 'Accetta',
    decline: 'Rifiuta',
    addExisting: 'Aggiungi chi è già iscritto',
    searchPlaceholder: 'Nome utente…',
    searchAria: 'Cerca un giocatore',
    nobodyNamed: "Nessuno con questo nome. Invia piuttosto il link d'invito.",
    add: 'Aggiungi',
    myBook: 'La mia rubrica',
    timeControl: 'Cadenza',
    emptyBook:
      "Ancora nessuno. Manda il link d'invito, o cerca il nome utente di chi è già iscritto.",
    cancelChallenge: 'Ritira questa sfida',
    challengeSomeone: 'Sfida {pseudo}',
    play: 'Gioca',
    removeFromBook: 'Togli {pseudo} dalla rubrica',
    remove: 'Rimuovi {pseudo}',
    pendingRequests: 'Richieste di amicizia in attesa:',
    pendingGames: 'Partite in attesa',
    linkGame: 'Partita tramite link',
    ratedSuffix: ' · classificata',
    join: 'Unisciti',
    deleteGame: 'Elimina questa partita',
    expired: 'scaduto',
    expiresIn: 'scade tra {temps}',
    online: 'In linea',
    offline: 'Non in linea',
  },

  password: {
    title: 'Password dimenticata',
    disabled: 'Il recupero via email non è attivo su questo server.',
    intro:
      "Scrivi l'indirizzo del tuo account: ti manderemo un link per scegliere una nuova password.",
    notPossible: 'Qui non è ancora possibile',
    notPossibleHint: 'Per ora questo server non invia email, quindi non può mandarti un link.',
    askTheHost:
      "Scrivi a chi ospita questo sito: può ridarti l'accesso. La tua password non è cambiata.",
    backToSignIn: "Torna all'accesso",
    sent: 'Inviato',
    sentBody: "Se l'indirizzo appartiene a un account, il link è in arrivo. Vale un'ora.",
    checkSpam: 'Niente dopo qualche minuto? Guarda nello spam.',
    emailLabel: 'Indirizzo email',
    emailHint: "Quello che hai dato all'iscrizione.",
    sending: 'Invio…',
    sendLink: 'Invia il link',
    requestFailed: 'Richiesta non riuscita.',
    serverUnreachable: 'Il server non è raggiungibile.',
    noEmailNote: 'Si può recuperare solo un account con indirizzo confermato.',
  },

  profile: {
    unavailable: 'Profilo non disponibile',
    addressConfirmed: 'Indirizzo confermato: {adresse}',
    title: 'Profilo',
    rating: 'Punteggio',
    eloAndPeak: 'Elo {elo} · massimo {record}',
    winsShort: '{n} V',
    drawsShort: '{n} P',
    lossesShort: '{n} S',
    provisional: 'provvisorio',
    gamesPlayed: 'partite',
    winRate: 'Vittorie',
    bestWin: 'Miglior vittoria',
    statistics: 'Statistiche',
    ratingHistory: 'Andamento del punteggio',
    strengths: 'Punti di forza',
    weaknesses: 'Da migliorare',
    memberSinceDate: 'Membro dal {date}',
    sinceGames: 'dal {date}, su {parties} partite classificate.',
    seeYouSoon: 'A presto!',
    deleteFailed: 'Impossibile eliminarla.',
    gameNotFound: 'Partita non trovata.',
    gameNotFoundHint: 'Forse è stata eliminata.',
    analysisFailed: 'Analisi impossibile.',
    noSuchAccount: 'Nessun account con il nome «{pseudo}».',
    serviceDown: 'Il servizio profili non risponde. Riprova tra poco.',
    seeLeaderboard: 'Vedi la classifica',
    yourRatings: 'I tuoi punteggi',
    theirRatings: 'I suoi punteggi',
    detailedStats: 'Statistiche dettagliate',
    noRatedGame: 'Nessuna partita classificata',
    noRatedGameHint:
      'I punteggi appariranno dopo la prima partita classificata contro un altro account.',
    challengeFriend: 'Sfida un amico',
    ratingHistoryTitle: 'Andamento del punteggio',
    recentGames: 'Partite recenti',
    noGameSaved: 'Nessuna partita salvata',
    unlistedOpening: 'apertura non catalogata',
    halfMoves: '{n} semimosse',
    accuracySuffix: ' · {n}% di precisione',
    analyseThisGame: 'Analizza questa partita',
    analyseAgainst: 'Analizza la partita contro {adversaire}',
    forgetThisGame: 'Elimina questa partita dalla cronologia',
    forgetAgainst: 'Elimina la partita contro {adversaire}',
    collapseList: "Comprimi l'elenco",
    showOthers: 'Mostra le altre {n} partite',
    yourAccount: 'Il tuo account',
    signOut: 'Esci',
    highestLowest: 'Massimo: {max} · minimo: {min}',
    today: 'oggi',
    yesterday: 'ieri',
    daysAgo: '{n} g fa',
    weeksAgo: '{n} sett. fa',
    emailToConfirm: 'Indirizzo da confermare',
    emailNoMail:
      " Questo server non invia ancora email: per ora la conferma non è possibile, ma l'indirizzo resta salvato.",
    emailUntilThen: ' Fino ad allora non potrà servire a recuperare la password.',
    linkResent: 'Link inviato di nuovo.',
    linkResentHint: 'Controlla la posta.',
    emailSent: 'Inviato',
    emailUnavailable: 'Non disponibile',
    emailConfirm: 'Conferma',
    memberSince: 'Iscritto dal',
  },

  stats: {
    whatMeans: 'Che cosa significa {mot}',
    colourSplit: '{blancs} con il Bianco, {noirs} con il Nero',
    title: 'Le mie statistiche',
    hint: 'Sulle tue {n} partite concluse.',
    needsAccount: 'Le statistiche richiedono un account',
    needsAccountHint: 'Si calcolano dalle tue partite salvate: bisogna sapere quali sono le tue.',
    noGame: 'Ancora nessuna partita classificata',
    noGameHint: 'Gioca qualche partita contro un amico: le tue statistiche appariranno qui.',
    days30: '30 giorni',
    year1: '1 anno',
    all: 'Tutto',
    allGames: 'Tutte le partite',
    asWhite: 'Con il Bianco',
    asBlack: 'Con il Nero',
    gamesCount: '{n} partite',
    weakSpot: 'Il tuo punto debole:',
    thisOpening: 'questa apertura',
    unlistedOpening: 'Apertura non catalogata',
    weakSpotAfter:
      '— {taux}% dei punti su {parties} partite. È la linea su cui conviene lavorare di più.',
    byOpening: 'Per apertura',
    noOpening: 'Nessuna apertura giocata almeno tre volte: è presto per trarne qualcosa.',
    bySpeed: 'Per cadenza',
    howGamesEnd: 'Come finiscono le tue partite',
    wonCount: 'vinte: {n}',
    wonOne: 'vinte: {n}',
    scoreBefore: 'Resa migliore:',
    scoreAround: '(verso le {heure}). Più bassa:',
    scoreAgainst: '(verso le {heure}).',
    serverHour:
      "Ora del server, non la tua: i fusi orari non vengono salvati. La differenza resta utile, l'ora esatta meno.",
    clickToExplain:
      "Il nome di un'apertura, di una cadenza o di un finale si può aprire: lì trovi che cosa significa.",
    endings: {
      checkmate: 'Scacco matto',
      resigned: 'Abbandono',
      timeout: 'Tempo scaduto',
      draw: 'Patta',
      stalemate: 'Stallo',
      abandoned: 'Avversario uscito',
      aborted: 'Annullata',
    },
  },

  systeme: {
    salon: {
      joined: '{name} partecipa alla partita.',
      disconnected: '{name} ha perso la connessione.',
      declined: '{name} non vuole giocare. La partita è annullata.',
      left: '{name} ha lasciato la partita.',
      drawDeclined: 'Patta rifiutata.',
      takeback: 'Mossa annullata.',
      hint: '{name} ha chiesto un suggerimento al motore.',
      hintSomeone: 'Qualcuno ha chiesto un suggerimento al motore.',
      noShow: '{name} non ha aspettato. La partita è annullata.',
      notReconnected: '{name} non ha ripreso la connessione.',
      idleAborted: 'Nessuno ha mosso: la partita è annullata.',
      aborted: 'Partita annullata.',
      restarting: 'Il server si riavvia; la partita riprenderà tra un attimo.',
    },
  },

  notifications: {
    title: 'Notifiche',
    thisDeviceOnly: 'Solo su questo dispositivo.',
    channelInvitation: 'Inviti a giocare',
    channelFriends: 'Amici',
    channelCorrespondence: 'Corrispondenza',
    channelDailyChallenge: 'Sfida del giorno',
    iosNeedsInstall:
      "Su iPhone e iPad le notifiche funzionano solo con l'app installata. Tocca il pulsante di condivisione, poi «Aggiungi alla schermata Home», e torna qui dall'icona.",
    unsupported: 'Questo browser non può ricevere notifiche.',
    needsAccount: 'Serve un account: un invito è rivolto a qualcuno.',
    refused:
      "Le notifiche sono rifiutate per questo sito. Consentile nelle impostazioni del browser, accanto all'indirizzo.",
    refusedApp:
      "Le notifiche sono disattivate per l'app. Riattivale nelle impostazioni del telefono: App, Le Coup Parfait, Notifiche.",
    active: 'Questo dispositivo riceverà gli avvisi.',
    whenWaiting: 'Quando qualcuno ti aspetta',
    whenWaitingHint:
      'Una partita proposta, una richiesta di amicizia, una mossa contro di te per corrispondenza.',
    dailyChallenge: 'Sfida del giorno',
    dailyChallengeHint: "Un promemoria a fine giornata, se non l'hai ancora toccata.",
    sendTest: 'Invia una prova',
    stop: 'Non riceverle più',
    blurb:
      "Un avviso quando un amico ti invita e un promemoria per la sfida del giorno. Nient'altro.",
    enable: 'Attiva le notifiche',
  },

  settings: {
    title: 'Preferenze',
    subtitle: 'Tutto si applica subito e resta salvato nel tuo browser.',
    tabsLabel: 'Gruppi di impostazioni',
    tabs: {
      apparence: 'Aspetto',
      echiquier: 'Scacchiera',
      son: 'Suono',
      ia: 'Assistente IA',
      notifications: 'Notifiche',
    },
    appearance: 'Aspetto',
    theme: 'Tema',
    themeHint: "Cambia l'atmosfera di tutta l'app.",
    themes: {
      aurora: 'Scuro',
      clair: 'Chiaro',
    },
    board: 'Scacchiera',
    boardTexture: 'Motivo della scacchiera',
    pieceSet: 'Set di pezzi',
    pieceSetHint: 'Tutti con licenza libera: vedi la pagina dei crediti.',
    display: 'Visualizzazione',
    defaultView: 'Vista predefinita',
    pieceMaterial: 'Materiale dei pezzi',
    material: 'Materiale',
    pieceColours: 'Colori dei pezzi',
    whitePiecesColour: 'Colore dei pezzi bianchi',
    blackPiecesColour: 'Colore dei pezzi neri',
    white: 'Bianco',
    black: 'Nero',
    colours3dOnly: 'Solo per la vista 3D: i pezzi 2D hanno colori fissi.',
    coordinates: 'Mostra le coordinate',
    coordinatesHint: 'Lettere e numeri lungo i bordi della scacchiera.',
    legalMoveHints: 'Mostra le mosse legali',
    legalMoveHintsHint: 'Mostra le case in cui può andare il pezzo scelto.',
    safetyHints: 'Colora le mosse in base al pericolo',
    safetyHintsHint:
      'Verde: la casa è sicura. Rosso: perderesti il pezzo. Oro: guadagni materiale. Un aiuto per imparare, da togliere poi.',
    memo: 'Lista di controllo prima di ogni mossa',
    memoHint:
      'Quattro domande sotto la scacchiera, senza risposte: cosa cambia la sua mossa, cosa attacca, cosa lasci in presa, qual è la risposta peggiore. Anche nelle partite classificate.',
    openingName: "Nome dell'apertura durante la partita",
    openingNameHint: "Mostra il nome dell'apertura in corso, mossa per mossa.",
    announceOpening: "Annuncia l'apertura a voce",
    announceOpeningHint: "L'allenatore dice il nome ogni volta che cambia.",
    commentary: 'Modalità commento',
    commentaryHint:
      'Dopo ogni mossa il motore mostra cosa potevi giocare e perché. Non disponibile contro un amico.',
    commentaryPause: 'Aspetta che tu abbia letto',
    commentaryPauseHint: "In modalità commentata l'avversario aspetta il tuo «Continua».",
    lastMoveHighlight: 'Evidenzia l’ultima mossa',
    notation: 'Notazione delle mosse',
    notationLetters: 'Lettere — Nf3, Qxd5+',
    notationFigurine: 'Figurine — ♘f3, ♕xd5+',
    notationHint: 'La notazione a figurine è quella dei libri: non dipende da nessuna lingua.',
    whiteAlwaysBottom: 'Bianco sempre in basso',
    whiteAlwaysBottomHint: 'Blocca la scacchiera invece di girarla verso il tuo colore.',
    highlightCheck: 'Segnala lo scacco',
    highlightCheckHint: 'Alone rosso attorno al re attaccato.',
    premove: 'Consenti le pre-mosse',
    premoveHint: "Gioca durante il turno dell'avversario; la mossa parte appena ha mosso.",
    evalBarInGame: 'Barra di valutazione durante la partita',
    evalBarInGameHint:
      'Sconsigliato: vedere la valutazione mentre giochi ti impedisce di imparare a valutare.',
    animationSpeed: 'Velocità di animazione',
    animationInstant: 'istantanea',
    effects: 'Effetti visivi',
    effectsHint: "Riduci gli effetti se l'interfaccia va a scatti.",
    effectsHigh: 'Spettacolari',
    effectsLow: 'Prestazioni',
    effectsDetail:
      'Spettacolare: vetro, ombre, bagliori e riflessi. Prestazioni: tutto spento, la stessa app più leggera.',
    sound: 'Suono',
    soundEffects: 'Effetti sonori',
    soundEffectsHint: 'Un suono diverso per mossa, cattura e scacco.',
    haptics: 'Vibrazione',
    hapticsHint: 'Il telefono vibra per mosse, catture e scacco matto.',
    voiceEnabled: 'Commento vocale',
    voiceEnabledHint:
      "L'allenatore legge ad alta voce le spiegazioni nelle lezioni e nell'analisi.",
    volume: 'Volume',
    speechEngine: 'Motore vocale',
    engineNeural: 'Voce neurale (consigliata)',
    engineSystem: 'Voce del browser',
    engineHint:
      'La voce neurale è calcolata sul tuo server, senza terzi. Più naturale, ma parte un attimo dopo.',
    neuralVoice: 'Voce neurale',
    neuralVoiceFirst: 'Prima voce disponibile',
    browserVoiceFallback: 'Voce del browser (riserva)',
    voiceSelect: 'Voce',
    systemDefaultVoice: 'Voce predefinita del sistema',
    voiceOnline: '(online)',
    noVoices: 'Nessuna voce per questa lingua. Installane una dalle impostazioni di sistema.',
    voiceRate: 'Velocità',
    voicePitch: 'Tono',
    announceMoves: 'Annuncia ogni mossa',
    announceMovesHint: 'Legge la mossa ad alta voce. Utile per giocare senza guardare lo schermo.',
    testVoice: 'Prova la voce',
    testVoiceNeural: 'Voce neurale',
    testVoiceBrowser: 'Voce del browser',
    neuralUnavailable: 'La voce naturale non è disponibile: parla quella del dispositivo.',
    language: 'Lingua',
    languageHint:
      "La lingua dell'interfaccia. Lezioni e spiegazioni restano in francese o in inglese.",
    languageGroupLabel: "Lingua dell'interfaccia",
    languageCoverage:
      'Francese e inglese sono completi. Nelle altre lingue, ciò che manca appare in inglese.',
    account: 'Account',
    reset: 'Ripristina le impostazioni predefinite',
    resetConfirm: 'Ripristinare tutte le impostazioni?',
    preview: 'Anteprima dal vivo',
    previewHint: 'Case «{damier}», pezzi «{pieces}». Clicca un pezzo per vedere le sue mosse.',
  },

  editor: {
    emptySquare: '{c}, vuota',
    pieces: {
      wp: 'Pedone bianco',
      wn: 'Cavallo bianco',
      wb: 'Alfiere bianco',
      wr: 'Torre bianca',
      wq: 'Donna bianca',
      wk: 'Re bianco',
      bp: 'Pedone nero',
      bn: 'Cavallo nero',
      bb: 'Alfiere nero',
      br: 'Torre nera',
      bq: 'Donna nera',
      bk: 'Re nero',
    },
    legalMoves: '{n} mosse legali.',
    legalMovesOne: '{n} mossa legale.',
    title: 'Editor di posizioni',
    hint: 'Riproduci una posizione vista altrove, poi analizzala o giocala.',
    needAKing: 'Ci deve essere un re per ogni colore.',
    oneKingEach: 'Ci può essere un solo re per colore.',
    pawnOnEdge: "Un pedone non può stare sulla prima o sull'ultima traversa.",
    impossible: 'Posizione impossibile: un re sarebbe già catturabile.',
    incomplete: 'Posizione incompleta.',
    startingPosition: 'Posizione iniziale',
    analyseThis: 'Analizza questa posizione',
    playVsComputer: 'Giocala contro il computer',
    pieceToPlace: 'Pezzo da piazzare',
    fenAria: 'Posizione in formato FEN',
  },

  board: {
    arrowExplanation: 'Spiegazione della mossa {coup}',
    title: 'Scacchiera elettronica',
    hint: 'Gioca sulla tua scacchiera, la partita ti segue.',
    connect: 'Collega una scacchiera elettronica',
    promotionOn: 'Promozione in {case}: quale pezzo?',
    pieceQueen: 'Donna',
    pieceRook: 'Torre',
    pieceBishop: 'Alfiere',
    pieceKnight: 'Cavallo',
    pieceKing: 'Re',
    piecePawn: 'Pedone',
    disconnect: 'Scollega',
    upsideDown: 'Scacchiera girata al contrario: ne teniamo conto, non cambiare nulla.',
    noLeds: 'Questa scacchiera non ha LED: le case da correggere sono elencate qui.',
    toFix: 'Da correggere',
    pieceInHand: 'Pezzo in mano',
    ready: 'Pronto',
  },

  explain: {
    seeOnBoard: 'Vedi «{terme}» sulla scacchiera',
    noExplanation: "Nessuna spiegazione per «{cle}»: un caso che l'app non sa ancora nominare.",
    yourGamesBefore: 'Le tue partite:',
    yourGamesAfter: ', con il',
    pointsScored: '% dei punti.',
    endedThusBefore: 'Le tue partite finite così:',
    endedThusMiddle: ', di cui',
    wonSuffix: 'vinte.',
    wonSuffixOne: 'vinta.',
    definingMoves: 'Le mosse che la definiscono',
    youPlayedItBefore: "L'hai giocata",
    youPlayedItAfter: 'volte, di cui',
    inGlossary: 'Vedi «{terme}» nel glossario',
    readingBook: 'Lettura del libro delle aperture…',
    notInBook: 'Questa apertura non è nel libro: viene dal nome salvato con la partita.',
    withWhite: '{n} con il Bianco, con il',
    exploreOpening: 'Esplora questa apertura',
  },

  homeIn: {
    seeTheMap: 'Vedi la mappa',
    hello: 'Ciao {pseudo}',
    startCareer: 'Inizia la tua carriera',
    reviewPath: 'Rivedi il percorso',
    start: 'Comincia',
    analyseAGame: 'Analizza una partita',
  },

  chemin: {
    rankPoints: '{rang} · {xp} pt',
    nextRankAt: '{rang} a {seuil}',
    topRank: 'il grado più alto',
    rankAria: 'Grado di carriera: {rang}, {xp} punti. Vedi la carriera',
    tierOf: 'Il tuo livello · {n} di {total}',
    tierUnknown: 'Il tuo livello',
    tierBounds: '{min} – {max}',
    tierBoundsTop: '{min} e oltre',
    estimatedAt: 'stimato a {elo}',
    tierAria: 'Livello {n} di {total}, {pct}% del percorso verso il prossimo',
    whatCostsPoints: 'Che cosa ti costa punti',
    noLevelTitle: 'A che livello sei?',
    noLevelText:
      'Bastano {n} posizioni per collocarti in uno dei {total} livelli e sapere su cosa lavorare.',
    takeTest: 'Fai il test di livello',
    nextStep: 'Prossima tappa · capitolo {n} di {total}',
    chaptersAria: 'Capitolo {n} di {total}',
    stepDone: 'fatto',
    duelAgainst: 'Duello contro {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Continua',
    careerDone: 'Carriera completata',
    careerBlurb: '{n} capitoli, dalla prima mossa alla prima vittoria pulita.',
    daily: 'Sfida del giorno',
    dailyTodo: 'Da fare',
    dailyDone: 'Risolto',
    dailyTodoHint: 'Una posizione · gioca',
    dailyDoneHint: '{xp} / {total} punti oggi',
    streak: 'Serie',
    days: '{n} giorni',
    daysOne: '{n} giorno',
    alsoForYou: 'Anche per te',
    reviewLastGame: 'Rivedi la tua ultima partita',
    reviewLastGameAgainst: 'Rivedi la tua partita contro {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} punti',
    title: 'Oggi',
    questsDone:
      'Missioni: {faites} / {total} · {xp} / {max} punti · la prossima posizione arriva a mezzanotte',
    oneQuestDone:
      'Missioni: {faites} / {total} · {xp} / {max} punti · la prossima posizione arriva a mezzanotte',
    drawing: 'Estrazione della posizione di oggi…',
    unavailable:
      'La sfida del giorno non è disponibile: forse la raccolta di puzzle non è ancora stata importata.',
    hint: 'Una sfida comune al tuo livello e tre missioni, fino a mezzanotte.',
    doneToday: 'Sfida del giorno fatta',
    harder: 'Più difficile:',
    otherQuests: 'Le altre missioni del giorno',
    pointsAria: 'Punti di oggi',
    collapse: 'Comprimi la sfida del giorno',
    done: 'Sfida fatta',
    findTheMove: 'Trova la mossa vincente',
    tierLevel: '{tranche} · livello {cote}',
    levelOnly: 'Livello {cote}',
    comeBackTomorrow: ' · torna domani',
    onePosition: ' · una sola posizione',
    needsAccount: 'La sfida del giorno richiede un account, gratuito e senza pubblicità.',
    needsAccountHint:
      'È uguale per tutti e conta per la tua serie: senza account non si può attribuire a nessuno. Giocare, imparare e analizzare restano liberi.',
  },

  auth: {
    signIn: 'Accesso',
    signUp: 'Crea un account',
    username: 'Nome utente',
    email: 'Indirizzo e-mail',
    password: 'Password',
    passwordConfirm: 'Conferma la password',
    submitSignIn: 'Accedi',
    submitSignUp: 'Crea il mio account',
    noAccount: 'Non hai ancora un account?',
    hasAccount: 'Sei già iscritto?',
    orGuest: 'oppure continua senza account',
    emailOptional: 'facoltativo — serve solo a recuperare la password',
    usernameHint: 'Da 3 a 20 caratteri: lettere, cifre, trattino e trattino basso.',
    passwordHint: 'Almeno 8 caratteri.',
    signInTitle: 'Che bello rivederti',
    signUpTitle: 'Unisciti a **Le Coup Parfait**',
    signInBlurb: 'Ritrova il tuo punteggio, le tue partite e i tuoi progressi.',
    signUpBlurb: 'Un nome utente, una password. Tutto qui, ed è gratis per sempre.',
    usernameHintLong: 'Da 3 a 20 caratteri: lettere, cifre, trattino, trattino basso.',
    passwordHintLong: 'Almeno 8 caratteri. La lunghezza conta più dei simboli.',
    forgotPassword: 'Password dimenticata?',
    emailHint: 'Facoltativa. Solo per recuperare la password. Mai ceduta a nessuno.',
    emailHintNoMail:
      'Facoltativo, e per ora inutile: questo server non invia ancora email, quindi una password persa non si recupera. Scegline una che ricorderai.',
    trySuggestion: 'Prova «{pseudo}»',
    continueWithout: 'oppure continua senza account →',
    whatAccountAdds:
      "Giocare, imparare, risolvere puzzle e analizzare funziona senza account. L'account aggiunge carriera, analisi salvate, sfida del giorno, serie, Elo e cronologia.",
    invitesYou: '{pseudo} ti invita a giocare',
    pickNameAndPlay: 'Scegli un nome ed entra in partita. Nessun account richiesto.',
    yourName: 'Il tuo nome',
    play: 'Gioca',
    orSignUpBelow:
      "Oppure crea un account qui sotto: {pseudo} entra nella tua lista e conservi il punteggio da una partita all'altra.",
    gameFailed: 'Impossibile avviare la partita.',
    serverUnreachable: 'Il server non è raggiungibile.',
    accountsUnreachable: 'Il servizio account non risponde. Puoi continuare a giocare senza.',
    welcome: 'Ti diamo il benvenuto, {pseudo}.',
    welcomeBack: 'Che bello rivederti, {pseudo}.',
    language: 'Lingua',
    languageHint:
      'La lingua del tuo account: la ritrovi su ogni dispositivo da cui accedi. Puoi cambiarla quando vuoi nelle preferenze.',
    welcomeHint: 'Il tuo account è creato. Qualche impostazione e si gioca.',
    skipAll: 'Salta, lo farò dopo',
    nothingFinal: 'Tutto resta nelle impostazioni e nel profilo. Niente è definitivo.',
    avatarTitle: 'Ecco il tuo avatar',
    avatarHint: 'Scelto a caso, per farti riconoscere subito. Toccane un altro se non ti piace.',
    avatarYours: 'Il tuo avatar',
    avatarPick: 'Scegli questo avatar',
    avatarFailed: 'Modifica non riuscita.',
    levelTitle: 'A che livello sei, più o meno?',
    levelHint: 'Decide il primo avversario proposto. Il tuo Elo si guadagna giocando.',
    levelBeginner: 'Sto iniziando',
    levelBeginnerHint: 'Scopro il gioco o conosco appena le regole.',
    levelCasual: 'Gioco ogni tanto',
    levelCasualHint: 'In famiglia o con amici, senza studiare.',
    levelRegular: 'Gioco spesso',
    levelRegularHint: 'Online vinco circa una partita su due.',
    levelClub: 'Gioco in un circolo',
    levelClubHint: 'Ho delle aperture e vedo le tattiche comuni.',
    levelStrong: 'Ho un livello forte',
    levelStrongHint: "Con Elo ufficiale o l'equivalente online.",
    eloTitle: 'Qual è il tuo Elo?',
    eloHint:
      'Se lo conosci, della federazione o di un altro sito. Decide solo il primo avversario.',
    eloField: 'Il mio Elo',
    orPlaceYourself: 'O valuta a occhio',
    orYourRating: 'O il tuo Elo:',
    yourEloAria: 'Il tuo Elo',
    dontKnow: 'Non lo so: misuralo',
    dontKnowHint: 'Dodici posizioni, sei minuti. Il tuo punteggio non cambia.',
    firstOpponentBefore: 'Primo avversario proposto:',
    firstOpponentLevel: 'livello {niveau}',
    firstOpponentElo: 'circa {elo} Elo',
    firstOpponentAfter: 'Tutti i {paliers} livelli restano disponibili con il cursore.',
    themeTitle: 'Scegli la tua atmosfera',
    themeHint: 'Il cambio è immediato. «Contrasto» serve in pieno sole e per gli occhi stanchi.',
    coachTitle: "L'allenatore ti accompagna?",
    coachHint: 'Dopo ogni mossa: quanto valeva, cosa potevi giocare e perché.',
    coachCommentaryHint: "Consigliato all'inizio. Si spegne in partita con un clic.",
    coachVoice: 'Leggi le spiegazioni ad alta voce',
    coachVoiceHint:
      'Per tenere gli occhi sulla scacchiera. Nessun effetto se il dispositivo è silenzioso.',
    notificationsTitle: 'Ricevi un avviso quando un amico ti invita',
    notificationsHint:
      'Un invito scade in cinque minuti: senza notifica lo perdi. Non ti invieremo altro.',
    notificationsOn: 'Attivo su questo dispositivo.',
    notificationsEnable: 'Attiva le notifiche',
    notificationsRefused:
      "Il browser le ha rifiutate per questo sito. Puoi consentirle accanto all'indirizzo.",
    installManualTitle: 'Mettila nella schermata Home',
    installManualHint:
      'Tocca il pulsante di condivisione del browser, poi «Aggiungi alla schermata Home». Su iPhone e iPad sblocca anche le notifiche.',
    installNoStore:
      'Niente da scaricare da uno store: è lo stesso sito, accanto alle tue altre app.',
    installTitle: "Installa l'app",
    installHint:
      "Un'icona sulla schermata Home, a tutto schermo. Niente da scaricare da uno store.",
    install: 'Installa',
    installDone: 'Fatto, oppure ci pensa il browser dal suo menu.',
    errors: {
      usernameTaken: 'Questo nome utente è già preso.',
      invalidCredentials: 'Nome utente o password errati.',
      weakPassword: 'Password troppo corta (almeno 8 caratteri).',
      invalidUsername: 'Nome non valido: da 3 a 20 caratteri alfanumerici.',
      usernameTooShort: 'Nome troppo corto: almeno tre caratteri.',
      usernameTooLong: 'Nome troppo lungo: al massimo venti caratteri.',
      usernameCharacters:
        "Un nome utente non ha spazi né accenti: è anche l'indirizzo del tuo profilo. Solo lettere, cifre, trattino e trattino basso.",
      linkExpired: 'Questo link è scaduto o non corrisponde a nulla. Chiedine uno nuovo.',
      emailTaken: 'Questo indirizzo è già in uso.',
      generic: 'Qualcosa è andato storto. Riprova.',
    },
    google: {
      button: 'Continua con Google',
      or: 'o',
      expired: 'Tempo scaduto: ricomincia da «Continua con Google».',
      alreadyUsed: 'Questo account Google è già collegato a un altro account di questo sito.',
      failCancelled: 'Accesso con Google annullato.',
      failRefused: 'Google non ha potuto confermare chi sei. Riprova.',
      failUnavailable: "L'accesso con Google non è disponibile su questo server.",
      failKnownEmail:
        "Un account di questo sito usa già l'indirizzo di questo account Google e non può essere collegato. Accedi con il tuo nome utente.",
      chooseTitle: 'Manca solo un nome utente',
      chooseHello: 'Ciao {nom}!',
      chooseBlurb:
        'Il tuo account Google è verificato. Scegli il nome che apparirà nelle partite e in classifica.',
      chooseSubmit: 'Crea il mio account',
      chooseExpired: 'Questa iscrizione è scaduta.',
      chooseRestart: 'Ricomincia con Google',
      mergeTitle: 'Hai già un account?',
      mergeBlurb:
        "L'account «{pseudo}» usa già l'indirizzo del tuo account Google. Se è tuo, scrivi la sua password: poi potrai accedervi con Google.",
      mergeSubmit: 'Unisci al mio account',
      mergeOtherQuestion: 'Non è il tuo account?',
      mergeOtherLink: 'Creane uno nuovo',
      mergeWrongPassword: 'Non è la password di questo account.',
      mergeDone: 'Google è collegato al tuo account {pseudo}: ora puoi usarlo per accedere.',
      link: 'Collega il mio account Google',
      linked: 'Accesso con Google attivo',
      linkedNow: 'Il tuo account Google è collegato: ora puoi usarlo per accedere.',
      linkedElsewhere: 'Questo account Google è già collegato a un altro account di questo sito.',
      noPasswordDelete:
        'Il tuo account è stato creato con Google e non ha password: basta il nome utente per confermare.',
    },
  },

  about: {
    licence: 'Software libero · AGPL-3.0',
    title: 'Informazioni su Le Coup Parfait',
    whatBefore: 'Le Coup Parfait è una piattaforma di scacchi pensata per',
    whatStrong: 'imparare',
    whatAfter:
      ', non solo per giocare. La differenza sta in una cosa: quando sbagli, lo strumento non mostra soltanto un numero, ti dice cosa ti è sfuggito, con le parole che usano gli scacchisti.',
    freeTitle: 'Perché è gratis',
    free1:
      'Perché qui nulla costa caro. Il motore, Stockfish, è libero e gratuito. I dati di aperture e puzzle sono di pubblico dominio, offerti da Lichess. I pezzi e i suoni hanno licenze libere. La voce viene da un modello libero che gira su questo server o dal tuo sistema operativo: nessuna passa da un servizio a pagamento.',
    free2:
      "Resta solo l'hosting, e questa app è fatta per girare su una macchina modesta. Quindi nessuna funzione a pagamento, nessun abbonamento, nessun limite giornaliero, e nulla di tutto ciò è previsto per il futuro.",
    dataTitle: 'Che fine fanno i tuoi dati',
    data1:
      "Nessun tracciatore, nessuna pubblicità, nessuna misura del pubblico. I caratteri arrivano da questo server, proprio perché il tuo indirizzo IP non vada altrove. Ciò che esce comunque, e solo quando lo usi (finali inviati alle tablebase di Lichess, importazione delle partite, assistente IA, notifiche), è descritto nell'informativa sulla privacy.",
    data2:
      "Le tue preferenze stanno nel browser. Se crei un account, conserviamo nome utente, un'impronta della password, punteggi, partite e progressi. L'indirizzo e-mail è facoltativo e serve solo a recuperare una password dimenticata. Puoi eliminare l'account quando vuoi.",
    privacyLink: "Leggi l'informativa sulla privacy",
    howTitle: 'Come funziona',
    how1: 'Due motori lavorano insieme. Nel browser, una versione WebAssembly di Stockfish dà un parere immediato dopo ogni mossa, senza inviare nulla da nessuna parte. Sul server, una versione nativa gira a piena potenza per le analisi complete.',
    how2Before: 'Le spiegazioni non vengono da un modello linguistico, ma da un',
    how2Strong: 'analizzatore geometrico',
    how2After:
      'scritto per questo progetto: riconosce sulla scacchiera forchette, inchiodature, infilate, pedoni passati e avamposti, una quarantina di motivi, e scrive a partire da lì. Per questo ciò che afferma si può sempre verificare sulla scacchiera, e la stessa posizione dà sempre la stessa spiegazione.',
    selfHostTitle: 'Ospitalo da te',
    selfHostBefore:
      'Il codice è sotto licenza AGPL. Puoi scaricarlo, modificarlo e farlo girare a casa: basta un',
    selfHostAfter:
      "e sei pronto. È anzi l'uso previsto: un'istanza per te e i tuoi amici, senza dipendere da nessuno.",
    numbersTitle: 'In qualche cifra',
    openings: 'aperture con un nome',
    puzzles: 'puzzle tattici',
    lessons: 'lezioni guidate',
    levels: 'livelli di avversari',
    personalities: 'personalità, ognuna col suo stile',
    chapters: 'capitoli della carriera',
    words: 'parole spiegate in modo chiaro',
    tablebases: 'pezzi: finali giocati alla perfezione',
    credits: 'Crediti e licenze delle risorse usate',
  },

  lesson: {
    stepOf: 'Passo {n} / {total}',
    wrongMove: 'Non è la mossa attesa. Riprova.',
    cannotShow: 'La mossa non può essere mostrata qui.',
    notFound: 'Lezione non trovata',
    notFoundHint: 'Questa lezione non esiste o ha cambiato nome.',
    backToCurriculum: 'Torna al programma',
    yourTurn: 'Tocca a te.',
    coach: "L'allenatore",
    muteCoach: "Silenzia l'allenatore",
    unmuteCoach: "Attiva la voce dell'allenatore",
    replay: 'Riascolta',
    previous: 'Precedente',
    nextLesson: 'Lezione successiva',
    replayStep: 'Ripeti questo passo',
    trapBrief: 'Prima di iniziare',
    trapOpening: 'Apertura',
    trapSide: 'Giochi con',
    trapSideWhite: 'Giochi con il Bianco',
    trapSideBlack: 'Giochi con il Nero',
    trapRisk: 'Se non abbocca',
    trapTheme: 'Motivo',
    trapLength: '{minutes} min · {steps} passi',
    trapDiscover: 'Scopri',
    trapDiscoverHint: 'il coach spiega ogni mossa',
    trapResume: 'Riprendi',
    trapResumeHint: 'sei al passo {n}',
    trapRevise: 'Ripassa',
    trapReviseHint: 'rigioca la linea senza aiuto',
    trapVerified: 'Linea verificata mossa per mossa',
    trapBackToBrief: 'Torna alla scheda',
    revisionBadge: 'Ripasso',
    revisionSilent: 'Il coach tace. Gioca la linea a memoria.',
    revisionWatch: 'Guarda: questa mossa si gioca da sola.',
  },

  lessonNew: {
    appendixHeading: 'Appendice',
    appendixInline: 'appendice',
  },

  lessonExtra: {
    theMoveWas: 'La mossa era {coup}. Giocala per continuare.',
    showMe: 'Mostramelo',
    finish: 'Fine',
    carryOn: 'Continua',
  },

  draw: {
    namesPlaceholder: 'Giulia\nMarco\nChiara\nLuca',
    title: 'Sorteggio',
    intro:
      "I colori di una partita, gli abbinamenti di un turno, l'ordine di gioco. Un sorteggio che tutti vedono e nessuno contesta.",
    what: 'Cosa sorteggiare',
    colours: 'Colori',
    pairs: 'Abbinamenti',
    firstPlayer: 'Primo giocatore',
    secondPlayer: 'Secondo giocatore',
    player1: 'Giocatore 1',
    player2: 'Giocatore 2',
    drawAgain: 'Sorteggia di nuovo',
    white: 'Bianco',
    black: 'Nero',
    hasColour: 'ha il {couleur}',
    playersCount: 'giocatori: {n}',
    onePlayer: 'giocatori: {n}',
    table: 'Scacchiera {n}',
    sitsOut: 'riposa in questo turno.',
    drawOrder: "Sorteggia l'ordine",
    order: 'Ordine di gioco',
    drawColours: 'Sorteggia i colori',
    result: 'Risultato del sorteggio',
    playersOnePerLine: 'I giocatori, uno per riga',
    noName: 'Ancora nessun nome.',
    oddNumber: '— numero dispari: qualcuno riposerà.',
    redoPairs: 'Rifai gli abbinamenti',
    makePairs: 'Fai gli abbinamenti',
    tables: 'Le scacchiere',
    reshuffle: 'Rimescola',
  },

  arena: {
    soloTitle: 'Torneo contro il computer',
    howMany: 'Quanti avversari',
    opponentsCount: '{n} avversari',
    gamesToPlay: '{n} partite da giocare',
    theirStrength: 'La loro forza',
    level: 'Livello',
    randomRange: 'Gli avversari saranno sorteggiati tra circa {min} e {max} Elo.',
    sameStrength: 'Tutti gli avversari varranno circa {elo} Elo.',
    opponentMissing: 'Avversario non trovato.',
    roundOf: 'Turno {n} di {total}',
    rankOf: 'Posizione {rang} su {total}. Punti: {points}.',
    rankOfOne: 'Posizione {rang} su {total}. Punti: {points}.',
    newTournament: 'Nuovo torneo',
    standings: 'Classifica',
    eloGamesPlayed: '{elo} Elo · partite: {n}',
    eloOneGamePlayed: '{elo} Elo · partite: {n}',
    yourRound: 'Turno {n} · la tua partita',
    youPlay: '{elo} Elo · giochi con il {couleur}',
    round: 'Turno {n}',
    back: '← Torna ai tornei',
    onlyHuman: "Sei l'unica persona. Affronti ogni avversario una volta, la classifica è a punti.",
    levelHint: 'Il livello è un riferimento: a caso, ogni avversario è scelto lì intorno.',
    variedStrengths: 'Forze varie',
    sameLevel: 'Tutti allo stesso livello',
    aroundLevel: 'Intorno al livello',
    composeField: 'Componi il tabellone',
    recompose: 'Ricomponi il tabellone.',
    yourTournament: 'Il tuo torneo',
    youWin: 'Hai vinto il torneo.',
    tryStronger: 'Torna con un tabellone più forte: è così che si impara.',
    fullStandings: 'La classifica completa è qui sotto, partita per partita.',
    abandon: 'Abbandona questo torneo',
    playThisGame: 'Gioca questa partita',
    results: 'Risultati',
    simulatedTitle:
      'Risultato sorteggiato in base alla differenza Elo; la partita non è stata giocata.',
    simulated: 'simulata',
  },

  studies: {
    noChapterShort: 'Nessun capitolo',
    defaultChapterTitle: 'Capitolo {n}',
    title: 'I miei studi',
    hint: 'Conserva posizioni annotate: le tue aperture, una partita da capire, un tema di finale.',
    needsAccount: 'Gli studi richiedono un account',
    needsAccountHint:
      'Uno studio è tuo e deve restare lì la prossima volta: bisogna sapere di chi è.',
    createFailed: 'Creazione non riuscita.',
    newTitlePlaceholder: 'Titolo dello studio: «La mia difesa contro 1.e4»',
    newTitleAria: 'Titolo del nuovo studio',
    create: 'Crea',
    empty:
      "Ancora nessuno studio. Comincia dal più utile: l'apertura che giochi e non capisci ancora.",
    chapters: 'capitoli: {n}',
    oneChapter: 'capitoli: {n}',
    updatedOn: ' · aggiornato: ',
    shareable: 'Condiviso con un link',
    private: 'Privato',
    shareableShort: 'Condiviso',
    linkCopied: 'Link copiato.',
    linkCopiedHint: 'Chi apre il link ora può vedere lo studio.',
    copyRefused: 'Copia rifiutata.',
    copyRefusedHint: "Seleziona l'indirizzo a mano.",
    notFound: 'Studio non trovato',
    notFoundHint: "Non esiste, oppure l'autore non l'ha condiviso.",
    noMoveYet: 'Ancora nessuna mossa.',
    noNoteOnMove: 'Nessuna nota su questa mossa.',
    copiedShort: 'Link copiato',
    share: 'Condividi',
    playMoves: 'Muovi sulla scacchiera: le mosse si aggiungono al capitolo.',
    browseMoves: 'Scorri le mosse del capitolo.',
    addChapter: 'Aggiungi un capitolo per iniziare: ognuno è una posizione e ciò che segue.',
    noChapter: 'Questo studio non ha ancora capitoli.',
    commentedMove: 'Questa mossa ha una nota',
    noteOnStart: 'Nota sulla posizione iniziale',
    noteOnMove: 'Nota su questa mossa',
    notePlaceholder: 'Perché questa mossa? Che cosa prepara?',
    noteAria: 'Nota sulla mossa',
    deleteChapter: 'Elimina questo capitolo',
  },

  reset: {
    incompleteLink: 'Link incompleto',
    incompleteLinkHint: "Apri il link esattamente come appare nell'email, senza riscriverlo.",
    askNewLink: 'Chiedi un nuovo link',
    title: 'Nuova password',
    rule: "Almeno otto caratteri. È l'unica regola.",
    newPassword: 'Nuova password',
    repeat: 'Ripetila',
    mismatch: 'Le due password non coincidono.',
    failed: 'Reimpostazione non riuscita.',
    changed: 'Password cambiata.',
    changedHint: 'Accedi con quella nuova.',
    serverUnreachable: 'Il server non è raggiungibile.',
    sessionsClosed:
      'Tutte le sessioni aperte verranno chiuse, anche sugli altri dispositivi. Dovrai accedere di nuovo ovunque.',
    saving: 'Salvataggio…',
    submit: 'Cambia la password',
  },

  tournament: {
    streakDoubled: '{n} vittorie di fila: punti raddoppiati',
    notFound: 'Arena non trovata',
    arenaLine: '{cadence} · arena di {duree} min · {debut}',
    notFoundHint: "Non esiste, oppure l'indirizzo è incompleto.",
    allArenas: 'Tutte le arene',
    nobodyRegistered: 'Ancora nessun iscritto.',
    over: 'Arena finita. La classifica è definitiva.',
    signIn: 'Accedi',
    signInAfter: '— per partecipare. Puoi seguire la classifica senza account.',
    started: "L'arena è iniziata: puoi unirti e giocare dal prossimo turno.",
    startsAt: 'Inizia alle {heure}.',
    gameRunning: 'La tua partita è in corso: ti ci portiamo.',
    inQueue: 'In coda. Appena un avversario è libero, si gioca.',
    registered: "Iscrizione fatta. L'arena inizierà all'ora prevista.",
    takeABreak: 'Fai una pausa',
    paused: 'In pausa. I tuoi punti restano.',
    scoring:
      "Due punti per la vittoria, uno per la patta. Dalla seconda vittoria di fila i punti raddoppiano: così l'arena resta aperta fino alla fine.",
  },

  watch: {
    freeSeatName: 'posto libero',
    versusWord: 'contro',
    yourFriend: 'il tuo amico',
    join: 'unisciti',
    spectators: 'spettatori: {n}',
    spectatorsOne: 'spettatori: {n}',
    secondsAgo: '{n} s fa',
    minutesAgo: '{n} min fa',
    intro:
      'Le partite in corso, quelle in cerca di avversario e ciò che i tuoi amici giocano contro il computer.',
    backToLiveOne: 'Torna alla diretta: {n} mosse indietro',
    backToLiveMany: 'Torna alla diretta: {n} mosse indietro',
    noEval:
      'Nessuna valutazione viene mostrata mentre gioca: {raison} Il bilancio arriverà alla fine.',
    noEvalReason: 'sarebbe un modo per suggerirgli la mossa in chat.',
    serverDown: 'Server di gioco irraggiungibile',
    serverDownHint:
      'Impossibile sapere chi gioca. Verifica che il server delle partite sia attivo.',
    noFriendPlaying: 'Nessuno dei tuoi amici sta giocando ora',
    noFriendPlayingHint:
      'Appena qualcuno inizia una partita, apparirà qui e potrai seguirla mossa per mossa.',
    seeAllGames: 'Vedi tutte le partite',
    nobodyPlaying: 'Nessuno sta giocando ora',
    nobodyPlayingHint: 'Le partite iniziate appariranno qui e potrai seguirle mossa per mossa.',
    freeSeat: ' · un posto libero',
    rated: ' · classificata',
    gameGone:
      'Forse la partita è finita o ha più di venti minuti. Qui si vedono solo le partite recenti dei tuoi amici.',
    notPlaying: '{pseudo} non sta giocando ora',
    youAreWatching: 'Stai guardando la partita di',
    seeWhoPlays: 'Vedi chi sta giocando',
    readOnly: '. Sola lettura: non puoi giocare al posto loro.',
  },

  entetes: {
    tournois: "Contro il computer, subito, oppure in un'arena con chi è online.",
  },

  tools: {
    clockBlurb:
      'Due orologi, un incremento, ognuno tocca il proprio lato dopo la mossa. Collegato a una scacchiera elettronica, scrive la partita.',
    eloBlurb:
      'Il tuo Elo, il tuo fattore K, le tue partite: quanto il torneo ti dà o ti costa, e la tua performance. Con la formula FIDE.',
    drawTitle: 'Sorteggio',
    drawBlurb:
      'Chi ha il Bianco, chi gioca con chi, in che ordine. Un sorteggio sotto gli occhi di tutti.',
    arbiterTitle: 'Promemoria d’arbitraggio',
    arbiterBlurb:
      'Pezzo toccato, mossa illegale, bandierina, patta reclamata: cosa dicono le regole FIDE, in una pagina.',
    intro:
      'Ciò che serve intorno alla scacchiera: per accompagnare una partita con pezzi veri, davanti a qualcuno.',
  },

  community: {
    title: 'Comunità',
    leaderboardBlurb:
      'Chi gioca qui e a che livello. Ogni cadenza ha la sua classifica, i puzzle contano a parte.',
    statsBlurb:
      "Cosa dicono le tue partite del tuo gioco: l'apertura che rende meno, la cadenza che ti si addice, l'ora in cui giochi male.",
    intro:
      'Gli altri giocatori e ciò che fai con loro: confrontarti, ritrovarvi e guardare cosa dicono le tue partite del tuo gioco.',
  },

  misc: {
    collapse: 'Comprimi',
    readMore: 'Leggi di più',
    searchGlossary: "Cerca una parola o un'idea nelle definizioni…",
    searchGlossaryAria: 'Cerca nel glossario',
    alsoIn: 'Anche in {rubrique}',
    glossaryNotOurWord: 'Qui non usiamo la parola «{mot}». Quello che cerchi si chiama {termes}.',
    glossaryNoMatch: 'Nessun termine corrisponde a «{mot}».',
    loading3d: 'Caricamento 3D…',
    exitFullscreen: 'Esci da schermo intero',
    fullscreen: 'Schermo intero',
    dailyQuest: 'Missione del giorno',
    allQuestsDone: 'Tutte le missioni del giorno sono fatte. La prossima arriva a mezzanotte.',
    seeMyDay: 'Vedi la mia giornata',
    backToQuests: 'Torna alle missioni',
    opponentThinking: "L'avversario sta pensando…",
    yourTurn: 'Tocca a te',
    whiteToMove: 'Muove il Bianco',
    blackToMove: 'Muove il Nero',
    noRecentGame: 'Nessuna partita standard recente su questo account.',
    fetchFailed: 'Impossibile recuperarle.',
    readingPublic: 'Lettura delle partite pubbliche…',
    notSaved: 'Queste partite non vengono salvate: spariscono quando lasci la pagina.',
    wonShort: 'vinta',
    noResult: 'senza risultato',
    seeAtSource: "Vedi la partita sul sito d'origine",
    stopReading: 'Ferma la lettura',
    listenDefinitionOf: 'Ascolta la definizione di «{quoi}»',
    listenDefinition: 'Ascolta la definizione',
    threeD: {
      unavailable: 'La vista 3D non è disponibile qui',
      interrupted: 'La vista 3D si è interrotta',
    },
    yourAccountsElsewhere: 'I tuoi account altrove',
    accountsElsewhereHint:
      "L'analisi trova le tue partite di Chess.com e Lichess dal nome utente. Scrivili qui una volta sola.",
    chesscomHandle: 'il tuo nome su Chess.com',
    lichessHandle: 'il tuo nome utente Lichess',
    analyseOneOfThese: 'Analizza una di queste partite',
    challengeExpired: 'Sfida scaduta.',
    busyPlaying: 'Stai giocando una partita: se accetti, la lasci.',
    careerSuffix: 'di carriera',
    nothingYet: 'Ancora niente. La prima lezione ne dà {n}.',
    whereTheyComeFrom: 'Da dove vengono',
    undetailed: 'non dettagliati',
    footer:
      'Le Coup Parfait: software libero con licenza AGPL-3.0. Niente pubblicità, niente tracciamento, nessun dato venduto.',
    wholeSection: 'tutta la sezione, in grande',
  },

  quests: {
    left: 'Oggi ti restano {n} missioni.',
    leftOne: 'Oggi ti resta {n} missione.',
    doneToast: '+{xp} punti',
    doneToastStreak: '+{xp} punti · serie: {jours}',
    daily: 'Risolvi la sfida del giorno',
    dailyAction: 'Trova la mossa',
    play: 'Gioca una partita',
    win: 'Vinci una partita',
    threePuzzles: 'Risolvi 3 problemi di fila',
    threePuzzlesDetail: 'tre risolti in giornata',
    solvePuzzles: 'Risolvi problemi',
  },

  last: {
    inProgress: '{n} in corso',
    hide: 'Comprimi',
    lastMoveSecondsAgo: 'ultima mossa {n} s fa',
    lastMoveMinutesAgo: 'ultima mossa {n} min fa',
    readMore: 'Leggi di più',
    wholeSection: 'tutta la sezione, in grande',
    installTitle: 'Installa Le Coup Parfait',
    installIos:
      'Tocca il pulsante di condivisione, poi «Aggiungi alla schermata Home». Serve anche ad attivare le notifiche su iPhone.',
    installBlurb:
      "Un'icona sulla schermata iniziale, a schermo intero. Senza passare da uno store.",
    notifyTitle: 'Ricevi un avviso quando un amico ti invita',
    notifyBlurb:
      'Un invito scade dopo cinque minuti. Non riceverai altro e si disattiva con un clic.',
    later: 'Più tardi',
    askWhatToSee: 'Che cosa avrei dovuto vedere?',
    askWhatThreatens: "Che cosa minaccia ora l'avversario?",
    askThePlan: 'Qual è il piano da qui?',
    askWhatToWatch: 'A che cosa devo stare attento?',
    muteCoach: "Silenzia l'allenatore",
    unmuteCoach: "Attiva la voce dell'allenatore",
    seatKept:
      'Il tuo posto resta riservato finché nessuno ti aspetta alla scacchiera. Se qualcuno ti aspetta, la partita è persa per abbandono dopo metà del tempo.',
    clickOn: 'Clicca su',
    train: 'allenati',
    board: 'Scacchiera',
    pointsCount: '{n} punti',
    careerWord: 'di carriera',
    careerSuffix2: 'pt carriera',
    deadLink: 'Questo link non porta da nessuna parte',
    deadLinkHint: "Forse l'analisi non è più condivisa, o il link è incompleto.",
    howRatingWorks: 'Come si calcola questo punteggio',
    seeThePage: 'Vedi la pagina',
    confirming: 'Conferma in corso…',
    beforeYouPlay: 'Prima di giocare',
    tenSeconds: "Dieci secondi, in quest'ordine.",
    theirTurn: "Tocca all'avversario: approfittane per guardarti intorno.",
    whatEachLooksAt: 'Che cosa guarda ogni domanda',
    whyThisMove: 'Perché questa mossa?',
    replayMove: 'Rigioca la mossa',
    ratedShort: ' · classificata',
    nowYourFriend: 'Ora tu e {pseudo} siete amici.',
    friendRequests: 'Richieste di amicizia: {n}',
    youCanChallenge: 'Puoi sfidarli.',
    oneFriendRequest: 'Una richiesta di amicizia',
    online: 'In linea',
    friendsVsComputer: 'I tuoi amici contro il computer',
    followGame: 'segui la partita →',
    gameInProgress: 'Partita in corso',
    liveGameContinues: 'La tua partita in diretta continua',
    gameGone:
      'Forse la partita è finita o ha più di venti minuti. Qui si vedono solo le partite recenti dei tuoi amici.',
    seeWhoPlays: 'Vedi chi sta giocando',
    readOnly: '. Sola lettura: non puoi giocare al posto loro.',
  },

  mail: {
    verifySubject: 'Conferma il tuo indirizzo, {pseudo}',
    hello: 'Ciao {pseudo},',
    verifyCreated: 'Il tuo account è pronto: puoi giocare e imparare da subito.',
    verifyOpenLink: "Resta solo da confermare l'indirizzo, aprendo questo link:",
    verifyValidity:
      "Il link vale ventiquattro ore. Senza, l'account funziona lo stesso, ma l'indirizzo non potrà aiutarti a recuperare la password se la perdi.",
    verifyNoTracking: 'Nessuna newsletter, nessun tracciamento, nessun dato venduto.',
    verifyNotYou: "Se non hai creato tu l'account, ignora questo messaggio.",
    signature: 'Le Coup Parfait: software libero con licenza AGPL-3.0.',
    resetSubject: 'Reimposta la password',
    resetAsked:
      'Qualcuno ha chiesto di reimpostare la password di questo account. Se sei tu, apri questo link per sceglierne una nuova:',
    resetValidity: "Il link vale un'ora e funziona una sola volta.",
    resetNotYou:
      'Se non hai chiesto nulla, ignora questo messaggio: finché il link non viene aperto, la password resta la stessa.',
  },

  api: {
    deleteAccountAdmin: 'Un account amministratore non si può eliminare da qui.',
    deleteAccountWrongName: 'Il nome utente non corrisponde.',
    deleteAccountWrongPassword: 'Password errata.',
    unreadable: 'Richiesta illeggibile.',
    signInRequired: 'Accesso richiesto.',
    notFound: 'Non trovato.',
    unavailable: 'Non disponibile.',
    actionFailed: 'Azione impossibile.',
    saveFailed: 'Impossibile salvare.',
    accountNotFound: 'Account non trovato.',
    passwordTooShort: 'Password troppo corta (almeno 8 caratteri).',
    gameNotFoundOrRated:
      'Partita non trovata o classificata: una partita classificata non si cancella.',
    noMoveToAnalyse: 'Nessuna mossa da analizzare.',
    gameTooLongAnalysis: 'Partita troppo lunga (massimo 300 semimosse).',
    tooManyRequests: 'Troppe richieste. Riprova tra qualche minuto.',
    tooManyResends: 'Troppi rinvii. Riprova tra qualche minuto.',
    tooManyAttempts: 'Troppi tentativi. Riprova tra qualche minuto.',
    tooManyInvites: 'Troppi inviti inviati. Riprova tra qualche minuto.',
    noAddressOnFile: 'Nessun indirizzo registrato.',
    noMailYet: 'Questo server non invia ancora e-mail.',
    nameAndPasswordRequired: 'Nome utente e password sono obbligatori.',
    accountsDown: 'Il servizio account non è disponibile. Puoi continuare a giocare senza account.',
    leaderboardDown: 'La classifica è momentaneamente non disponibile.',
    gameNotFound: 'Partita non trovata.',
    notYourTurn: 'Non tocca a te.',
    illegalMove: 'Mossa illegale.',
    gameFinished: 'Questa partita è finita.',
    gameCorrupt: 'Questa partita non è più leggibile: le mosse salvate sono illeggibili.',
    gameChanged: 'La partita è cambiata nel frattempo. Ricaricala prima di giocare.',
    friendUnknownUser: 'Qui nessuno usa questo nome.',
    friendSelf: 'Difficile diventare amici di se stessi.',
    friendAlready: 'Siete già in contatto.',
    analysisRefused: 'Il server di analisi ha rifiutato la richiesta.',
    analysisTimeout: "L'analisi ha esaurito il tempo.",
    analysisUnreachable:
      "Il server di analisi non è raggiungibile. L'analisi continuerà nel tuo browser, con minore profondità.",
    verifyLinkExpired: 'Questo link è scaduto. Chiedine un altro dal tuo profilo.',
    verifyLinkUnknown: 'Questo link non corrisponde a nulla. Forse è già stato usato.',
    providerRefused: 'Il fornitore ha rifiutato la richiesta.',
    notInYourList: 'Questa persona non è nella tua rubrica.',
    playerNotFound: 'Giocatore non trovato.',
    dailyUnavailable: 'La sfida del giorno non è disponibile.',
    noPuzzle: 'I puzzle torneranno presto. Riprova tra un attimo.',
    pickAName: 'Scegli un nome utente.',
    inviteMatchesNobody: 'Questo link di invito non corrisponde a nessuno.',
    gameNotSaved: 'Partita non salvata.',
    challengeGoneOrExpired: 'Sfida non trovata o scaduta.',
    challengeNotFound: 'Sfida non trovata.',
    chapterNotFound: 'Capitolo non trovato.',
    studyNotFound: 'Studio non trovato.',
    requestTooLarge: 'Richiesta troppo grande.',
    invalidName: 'Nome non valido: solo lettere, cifre, trattini e trattini bassi.',
    directoryDown: 'Elenco non disponibile.',
    gameServerDown: 'Il server di gioco non è raggiungibile.',
    pushFailed: 'Invio non riuscito. Controlla le notifiche nelle impostazioni del telefono.',
    notificationsUnconfigured: 'Le notifiche non sono configurate su questo server.',
    deviceNotSubscribed: 'Questo dispositivo non è iscritto.',
    gameTooLong: 'Partita troppo lunga.',
    profilesDown: 'Il servizio profili non è disponibile.',
    puzzlesDown: 'Il servizio puzzle non è disponibile.',
    statsUnavailable: 'Statistiche non disponibili.',
    tournamentNotFound: 'Torneo non trovato.',
    tournamentGoneOrOver: 'Torneo non trovato o finito.',
    neuralVoiceUnavailable: 'Voce neurale non disponibile.',
  },

  motifs: {
    hangingPiece: {
      name: 'Pezzo in presa',
      definition:
        'Un pezzo attaccato e non abbastanza difeso: l’altra parte può prenderlo e guadagnare materiale.',
    },
    fork: {
      name: 'Forchetta',
      definition:
        'Un solo pezzo attacca due o più bersagli insieme. Se ne può salvare uno alla volta, quindi l’altro è vinto.',
    },
    pin: {
      name: 'Inchiodatura',
      definition:
        'Un pezzo non può muoversi senza scoprirne uno più prezioso alle sue spalle. Se dietro c’è il re, non può muoversi affatto.',
    },
    skewer: {
      name: 'Infilata',
      definition:
        'L’inchiodatura al contrario: il pezzo prezioso sta davanti. Deve scappare, e così abbandona quello che sta dietro.',
    },
    discoveredAttack: {
      name: 'Attacco di scoperta',
      definition:
        'Muovendo un pezzo si libera la linea di un altro, che all’improvviso colpisce un bersaglio. Due minacce nascono da una sola mossa.',
    },
    doubleCheck: {
      name: 'Scacco doppio',
      definition:
        'Due pezzi danno scacco insieme. Interporre non serve: il re è costretto a muoversi.',
    },
    removingTheDefender: {
      name: 'Eliminare il difensore',
      definition:
        'Catturi o scacci il pezzo che difende un bersaglio, che cade alla mossa successiva.',
    },
    overloadedPiece: {
      name: 'Pezzo sovraccarico',
      definition:
        'Un pezzo svolge da solo due compiti di difesa. Distrailo da un lato e l’altro crolla.',
    },
    trappedPiece: {
      name: 'Pezzo intrappolato',
      definition:
        'Un pezzo attaccato senza più case sicure: è perso, anche se nessuno l’ha ancora preso.',
    },
    backRankMate: {
      name: 'Matto del corridoio',
      definition:
        'Il re arroccato è chiuso dai propri pedoni sulla prima traversa. Una torre o una donna che arriva su quella traversa dà matto.',
    },
    smotheredMate: {
      name: 'Matto affogato',
      definition:
        'Il re è completamente circondato dai propri pezzi; allora solo un cavallo può dargli matto, perché solo il cavallo li scavalca.',
    },
    mateIn1: {
      name: 'Matto in uno',
      definition: 'Una sola mossa chiude la partita.',
    },
    mateIn2: {
      name: 'Matto in due',
      definition: 'Un matto forzato in due mosse, qualunque sia la risposta.',
    },
    mateIn3: {
      name: 'Matto in tre',
      definition: 'Un matto forzato in tre mosse: nessuna difesa lo evita.',
    },
    mateThreat: {
      name: 'Minaccia di matto',
      definition: 'Il matto arriva alla prossima mossa se non si fa niente.',
    },
    sacrifice: {
      name: 'Sacrificio',
      definition:
        'Si dà materiale apposta per ottenere altro: un attacco, una linea aperta, un re scoperto.',
    },
    promotion: {
      name: 'Promozione',
      definition:
        'Un pedone che arriva all’ultima traversa diventa qualcos’altro, quasi sempre una donna.',
    },
    underPromotion: {
      name: 'Sottopromozione',
      definition:
        'Promuovere a qualcosa di diverso da una donna: spesso un cavallo per uno scacco decisivo, o una torre per evitare lo stallo.',
    },
    enPassant: {
      name: 'En passant',
      definition:
        'Un pedone che avanza di due case può essere catturato da un pedone avversario come se avesse avanzato di una sola, e solo alla mossa successiva.',
    },
    passedPawn: {
      name: 'Pedone passato',
      definition:
        'Un pedone che nessun pedone avversario può fermare, né sulla sua colonna né su quelle vicine. Nel finale vale oro.',
    },
    protectedPassedPawn: {
      name: 'Pedone passato protetto',
      definition:
        'Un pedone passato sostenuto da un altro pedone: l’altra parte non può nemmeno bloccarlo con il re senza perdere.',
    },
    isolatedPawn: {
      name: 'Pedone isolato',
      definition:
        'Un pedone senza vicini sulle colonne adiacenti: nessun pedone può difenderlo, quindi deve farlo un pezzo.',
    },
    doubledPawns: {
      name: 'Pedoni doppiati',
      definition:
        'Due pedoni sulla stessa colonna: si intralciano, avanzano male e difendono peggio.',
    },
    backwardPawn: {
      name: 'Pedone arretrato',
      definition:
        'Un pedone rimasto indietro che i vicini non possono più sostenere, e la cui casa di avanzata è controllata dall’altra parte.',
    },
    outpost: {
      name: 'Avamposto',
      definition:
        'Una casa avanzata, difesa da un pedone, che nessun pedone avversario può attaccare. Lì un cavallo è quasi intoccabile.',
    },
    bishopPair: {
      name: 'Coppia degli alfieri',
      definition:
        'Avere entrambi gli alfieri quando l’altra parte ne ha uno solo: coprono tutte le case e diventano temibili in posizione aperta.',
    },
    badBishop: {
      name: 'Alfiere cattivo',
      definition: 'Un alfiere bloccato dai propri pedoni, tutti su case del suo colore.',
    },
    openFile: {
      name: 'Colonna aperta',
      definition:
        'Una colonna senza nessun pedone: l’autostrada delle torri, da cui entrano nel campo avversario.',
    },
    semiOpenFile: {
      name: 'Colonna semiaperta',
      definition:
        'Una colonna senza un tuo pedone ma con uno avversario: un bersaglio da attaccare.',
    },
    seventhRank: {
      name: 'Torre in settima',
      definition:
        'Una torre in 7ª traversa (la 2ª per il Nero) mangia pedoni e chiude il re. Lì due torri spesso vincono da sole.',
    },
    exposedKing: {
      name: 'Re scoperto',
      definition:
        'Un re senza scudo di pedoni, circondato da case controllate dall’altra parte: l’attacco è in arrivo.',
    },
    kingSafety: {
      name: 'Sicurezza del re',
      definition: 'Un re arroccato, protetto dai suoi pedoni, lontano da ogni linea aperta.',
    },
    development: {
      name: 'Ritardo di sviluppo',
      definition:
        'Pezzi ancora sulle case di partenza. Ogni mossa d’apertura dovrebbe farne uscire uno nuovo.',
    },
    centreControl: {
      name: 'Controllo del centro',
      definition:
        'Le quattro case centrali: chi le tiene conduce la partita, perché da lì i pezzi si irradiano in ogni direzione.',
    },
    oppositeCastling: {
      name: 'Arrocchi opposti',
      definition:
        'I re hanno arroccato su lati opposti: ognuno può lanciare i pedoni contro il re dell’altro senza scoprire il proprio. Le partite diventano molto taglienti.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Un alfiere sviluppato in b2/g2 (o b7/g7), dietro a un pedone avanzato, che spazza la grande diagonale.',
    },
    opposition: {
      name: 'Opposizione',
      definition:
        'Nei finali di re e pedoni, i re si fronteggiano a una casa di distanza. Chi non deve muovere guadagna terreno, e questo decide spesso tutta la partita.',
    },
    rookBehindPasser: {
      name: 'Torre dietro al pedone passato',
      definition:
        'La regola di Tarrasch: le torri vanno dietro ai pedoni passati, i tuoi per spingerli, quelli avversari per frenarli.',
    },
    wrongBishop: {
      name: 'Alfiere del colore sbagliato',
      definition:
        'Con un pedone di torre e un alfiere che non controlla la casa di promozione, il finale è patta anche con un pedone in più.',
    },
    kingActivity: {
      name: 'Re attivo',
      definition:
        'Nel finale il re diventa un pezzo d’attacco. Centralizzarlo vale spesso più di un pedone.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Dover muovere quando ogni mossa peggiora la tua posizione. Passare ti salverebbe, ma non è permesso.',
    },
    blockade: {
      name: 'Blocco',
      definition:
        'Mettere un pezzo proprio davanti a un pedone passato avversario per immobilizzarlo. Il cavallo è il miglior bloccante.',
    },
    spaceAdvantage: {
      name: 'Vantaggio di spazio',
      definition:
        'Controllare più case dell’altra parte: i suoi pezzi si pestano i piedi, i tuoi possono manovrare.',
    },
    xRayAttack: {
      name: 'Attacco ai raggi X',
      definition:
        'Un pezzo a lunga gittata agisce attraverso un altro: la minaccia esiste già, prima ancora che la linea si liberi.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Brillante',
      description:
        'Un sacrificio corretto: cedi materiale e la posizione lo restituisce con gli interessi.',
    },
    great: {
      label: 'Mossa unica',
      description: "L'unica mossa che teneva: le altre cedevano parte del vantaggio.",
    },
    best: {
      label: 'Mossa migliore',
      description: 'La prima scelta del motore.',
    },
    excellent: {
      label: 'Eccellente',
      description: 'Buona quanto la migliore, con uno scarto impercettibile.',
    },
    good: {
      label: 'Buona mossa',
      description: 'Una mossa sana che non costa quasi nulla.',
    },
    book: {
      label: 'Mossa di teoria',
      description: 'Una mossa di teoria delle aperture, giocata da moltissimo tempo.',
    },
    forced: {
      label: 'Mossa forzata',
      description: "L'unica mossa legale: non c'era scelta.",
    },
    inaccuracy: {
      label: 'Imprecisione',
      description: 'Giocabile, ma inferiore: parte del vantaggio se ne va.',
    },
    mistake: {
      label: 'Errore',
      description: 'Un errore netto: la valutazione cambia in modo visibile.',
    },
    blunder: {
      label: 'Errore grave',
      description: 'Materiale perso o posizione rovinata in una mossa.',
    },
    miss: {
      label: 'Occasione persa',
      description: "Un'occasione mancata: una vittoria o un matto era a portata.",
    },
  },

  bots: {
    novice: {
      devise: 'Posso prenderlo?',
      contre:
        'Lasciagli materiale dove te lo riprendi alla mossa dopo: abbocca quasi sempre. E sviluppa i tuoi pezzi mentre raccoglie, perché è l’unica cosa che si dimentica di fare.',
      lore1:
        'La prima scultura della serie, e l’unica mai ritoccata. Il legno di tiglio mostra ancora i segni della sgorbia, le orecchie sono troppo grandi per il collo, e tutto pende in avanti. Niente è stato corretto: è da quello squilibrio che viene la sua aria di voler partire.',
      lore2:
        'Sulla scacchiera, è qualcuno che vede un pezzo da prendere e lo prende. Non per avidità, per fiducia. Non ha ancora imparato che un pezzo può essere lì apposta. È l’avversario delle tue prime partite, e imparerà insieme a te.',
      name: 'Pip',
      blurb: 'Impara con te. Adora mangiare pezzi, anche quando non dovrebbe.',
    },
    prudent: {
      devise: 'Dopo di te.',
      contre:
        'Non dargli i cambi che aspetta: tieni i pezzi, prendi spazio e apri un secondo fronte. La sua solidità regge finché ha un solo posto da difendere.',
      lore1:
        'Ricavato da un blocco di granito grigio-azzurro che aveva passato l’inverno all’aperto; il muschio nelle cavità non è stato tolto. Le placche di ferro rivettate al collo non sono mai servite: niente è mai arrivato fin lì.',
      lore2:
        'Arrocca presto, cambia ogni volta che glielo offrono e rifiuta tutto ciò che somiglia a un rischio. Contro Bastione non si perde per una combinazione: si perde per sfinimento, dopo quaranta mosse passate a cercare un varco che non c’era.',
      name: 'Bastione',
      blurb: 'Solido e paziente. Arrocca presto, cambia volentieri e non corre rischi.',
    },
    fonceur: {
      devise: 'Poi si vedrà.',
      contre:
        'Non indietreggiare davanti ai pedoni che avanzano: ogni pedone spinto è un pedone che non tornerà a difendere. Cambia i suoi attaccanti, tieni il centro, e il suo assalto diventa una fila di debolezze.',
      lore1:
        'Fuso troppo caldo, raffreddato troppo in fretta. Il bronzo si è crepato mentre si solidificava e la luce esce ancora dalle fessure. Il pezzo mal riuscito è rimasto: nessuno dei successivi aveva quel movimento, orecchie indietro, narici dilatate, già partito.',
      lore2:
        'Spinge i pedoni contro il tuo re senza chiedersi che cosa lascia dietro. Spesso funziona, perché un attacco veloce trova di rado una difesa pronta. Quando non funziona, non gli resta più nessuna posizione.',
      name: 'Braciere',
      blurb: 'Prima attacca, poi pensa. Lancia i pedoni contro il tuo re senza guardarsi indietro.',
    },
    tacticien: {
      devise: 'Hai visto che cosa hai appena lasciato?',
      contre:
        'Basta una disciplina: dopo ogni sua mossa, guarda che cosa è in presa e che cosa punta su che cosa. Non crea le crepe, le raccoglie.',
      lore1:
        'Cristallo smerigliato, tagliato a sfaccettature nette. Una sola crepa attraversa il collo: è nata nello stampo, non era prevista, ed è la prima cosa che si guarda.',
      lore2:
        'Non cerca di piazzare meglio i suoi pezzi: aspetta. Un pezzo indifeso, due pezzi sulla stessa diagonale, un re che si è mosso una volta di troppo: lo trova, e prima di te. Contro una posizione sana non ha niente di speciale da dire; si nutre di disordine.',
      name: 'Lampo',
      blurb: 'Vede combinazioni ovunque. Lascia un pezzo in presa e te ne pentirai.',
    },
    positionnel: {
      devise: 'Nessuna fretta.',
      contre:
        'Non lasciargli mettere in ordine in pace. Prendi spazio presto, crea uno squilibrio mentre finisce lo sviluppo: gioca male nelle posizioni che non si possono ordinare.',
      lore1:
        'Ottone patinato e palissandro scuro, montati a piombo. Sul lato del collo è incisa una rosa dei venti; indica una direzione che niente nella scultura segue. È uno strumento, non un viaggiatore.',
      lore2:
        'Non ti attaccherà. Migliorerà un pezzo, poi un altro, poi prenderà una casa di cui non avevi visto l’utilità. Trenta mosse dopo cercherai una mossa da giocare e non ce ne sarà nessuna.',
      name: 'Bussola',
      blurb: 'Gioca piano, migliora i pezzi uno a uno, e ti soffoca senza che te ne accorga.',
    },
    gambiteur: {
      devise: 'Dai, prendilo.',
      contre:
        'Puoi accettare a una condizione: restituisci il materiale appena comincia a costarti dei tempi. Un pedone in più non vale niente contro tre pezzi sviluppati e una colonna aperta sul tuo re.',
      lore1:
        'Resina fumé, colata due volte: il contorno si sdoppia, il colore slitta di un soffio, e la nuca si dissolve nell’aria. Nessuno ha mai saputo dire dove finisca esattamente l’oggetto, nemmeno lo scontorno automatico.',
      lore2:
        'Offre un pedone in apertura, a volte un pezzo. Non è generosità: compra linee aperte e due tempi, e sa che cosa farne. Rifiutare è spesso la scelta giusta. Di rado è quella che si fa.',
      name: 'Miraggio',
      blurb: 'Offre materiale in apertura per aprire linee. Accetta a tuo rischio.',
    },
    machine: {
      devise: 'Niente da aggiungere.',
      contre:
        'Non c’è nessun difetto di stile da sfruttare, ed è proprio questo il punto: abbassa il livello se vuoi vincere, lascialo al massimo se vuoi sapere a che punto sei. Perdere contro Oracolo non dice niente di te.',
      lore1:
        'Ossidiana lucidata, senza venature, senza un segno di attrezzo. È l’unica della serie che guarda dritto davanti a sé, e l’unica rigorosamente simmetrica: non c’è angolo da cui faccia più bella figura.',
      lore2:
        'Nessuna inclinazione, nessuna preferenza, nessuna giornata storta. Gioca la mossa migliore che il motore trova, né più né meno, e la gioca contro di te come contro chiunque. Gli altri sei sono stati frenati perché ti somigliassero un po’. Questo no.',
      name: 'Oracolo',
      blurb: 'Nessuno stile, nessuna pietà. La mossa migliore, sempre. Buona fortuna.',
    },
  },

  niveaux: {
    debutant: 'Principiante',
    apprenti: 'Apprendista',
    club: 'Circolo',
    confirme: 'Avanzato',
    fort: 'Forte',
    expert: 'Esperto',
  },

  rangs: {
    poulain: 'Puledro',
    cavale: 'Destriero',
    eclaireur: 'Esploratore',
    francTireur: 'Franco tiratore',
    stratege: 'Stratega',
    maitre: 'Maestro del Destriero',
  },

  axes: {
    capture: {
      attire: 'catturare materiale',
      repousse: 'lasciar correre una cattura',
    },
    check: {
      attire: 'dare scacco',
      repousse: 'evitare gli scacchi',
    },
    pawnPush: {
      attire: 'spingere i pedoni',
      repousse: 'tenere fermi i pedoni',
    },
    development: {
      attire: 'sviluppare i pezzi',
      repousse: 'trascurare lo sviluppo',
    },
    sacrifice: {
      attire: 'sacrificare materiale',
      repousse: 'rifiutare ogni sacrificio',
    },
    quiet: {
      attire: 'giocare mosse tranquille',
      repousse: 'non stare mai tranquillo',
    },
  },

  arbitrage: {
    title: 'Promemoria di arbitraggio',
    intro:
      "Le situazioni che capitano nei tornei e ciò che ne dice il Regolamento FIDE degli scacchi, edizione 2023. Il regolamento del torneo può precisare alcuni punti: ha la precedenza. Nel dubbio, ferma gli orologi e chiama l'arbitro.",
    sections: 'Sezioni',
    disclaimer:
      'Un riassunto, non il testo ufficiale: fa fede il Regolamento FIDE nella versione in vigore, e ogni competizione può aggiungere le proprie norme.',
    paceSlow: 'Lenta',
    paceRapid: 'Rapid',
    paceBlitz: 'Blitz',
    'touche-joue': {
      titre: 'Pezzo toccato',
      p1: "Un pezzo toccato di proposito va mosso se è tuo e catturato se è dell'avversario, purché una mossa legale lo consenta.",
      p2: 'Per centrare un pezzo si dice «acconcio» prima di toccarlo, e solo quando tocca a te.',
      p3: "La mossa è eseguita quando il pezzo è lasciato sulla sua casa e completata quando si preme l'orologio. Tra le due cose non si torna indietro.",
      p4: 'Per arroccare si tocca prima il re, oppure re e torre insieme. Se tocchi prima la torre, in quella mossa non puoi più arroccare con essa: devi muoverla.',
      p5: "Si muove con una sola mano, ed è quella mano a premere l'orologio.",
    },
    'coup-illegal': {
      titre: 'Mossa illegale',
      p1: 'Re lasciato sotto scacco, pezzo fuori dalla sua linea, arrocco non permesso, promozione dimenticata: si torna alla posizione precedente e per ciò che è stato toccato vale la regola del pezzo toccato.',
      p2: "Prima mossa illegale completata: due minuti in più all'avversario. Seconda dello stesso giocatore: partita persa, o patta se l'avversario non può dare matto.",
      p3: 'Appena ci si accorge, anche diverse mosse dopo: si torna alla posizione precedente.',
      p4: "Solo se l'avversario non ha ancora fatto la mossa successiva. Dopo, la mossa illegale resta e la partita continua.",
      p5: 'Il re non si cattura mai: catturarlo è una mossa illegale, non una vittoria.',
      p6: "Giocare con due mani o premere l'orologio senza aver mosso è punito come una mossa illegale.",
    },
    pendule: {
      titre: 'Orologio e bandierina',
      p1: "Bandierina caduta, partita persa, a meno che l'avversario non possa dare matto con nessuna serie di mosse legali: patta.",
      p2: "L'arbitro constata la caduta della bandierina e la annuncia.",
      p3: "Senza un arbitro a ogni scacchiera, tocca al giocatore reclamare la caduta; l'arbitro non la segnala.",
      p4: "Entrambe le bandierine cadute senza sapere quale per prima: patta nell'ultimo periodo, e sempre a gioco rapido o lampo.",
      p5: "Non si preme l'orologio prima di muovere, non ci si tiene sopra il dito, non lo si solleva e non lo si colpisce.",
      p6: "Per chiamare l'arbitro si fermano entrambi gli orologi. Nessun altro motivo lo consente.",
    },
    nulle: {
      titre: 'La patta: offrire, reclamare, constatare',
      p1: "La patta si offre dopo aver mosso e prima di premere l'orologio. L'avversario accetta a voce, rifiuta muovendo. Offrirla di continuo disturba, ed è punito.",
      p2: 'Triplice ripetizione: stessa posizione, stesso giocatore al tratto, stessi diritti di arrocco e di en passant, tre volte, non per forza di seguito.',
      p3: 'Cinquanta mosse: cinquanta per parte senza catture né mosse di pedone.',
      p4: "Per reclamarla, chi è al tratto scrive la mossa che crea la posizione, non la gioca, ferma gli orologi e chiama l'arbitro. Corretta: patta. Errata: due minuti all'avversario, e la mossa scritta va giocata.",
      p5: "Senza reclamo, l'arbitro dichiara patta alla quinta ripetizione o alla settantacinquesima mossa senza catture né mosse di pedone.",
      p6: "Posizione morta: nessuno può più dare matto (re solo, re e alfiere, re e cavallo). La partita è patta all'istante, anche se poi cade una bandierina.",
      p7: "Qui, online: triplice ripetizione e cinquanta mosse scattano da sole, senza reclamo. Alla caduta della bandierina vale la riserva dell'articolo 6.9: patta se l'avversario non poteva più dare matto.",
    },
    'coups-speciaux': {
      titre: 'Arrocco, promozione, en passant',
      p1: 'Niente arrocco se il re o la torre si sono già mossi, se il re è sotto scacco, o se attraversa una casa attaccata o vi arriva. La torre invece può essere attaccata o passare su una casa attaccata.',
      p2: 'La promozione è obbligatoria e il pezzo è a scelta, non per forza una donna. La scelta è fatta quando il nuovo pezzo tocca la casa.',
      p3: "Una torre capovolta è una torre. Se manca il pezzo che vuoi, fermi gli orologi e lo chiedi all'arbitro.",
      p4: 'La presa en passant è possibile solo nella mossa subito dopo il doppio passo del pedone.',
    },
    notation: {
      titre: 'Scrivere la partita',
      p1: "Si scrive mossa per mossa, in modo leggibile e in notazione algebrica, la propria e quella dell'avversario. È vietato scrivere la propria mossa prima di giocarla, salvo per reclamare patta.",
      p2: 'Sotto i cinque minuti e senza un incremento di almeno trenta secondi puoi smettere di scrivere. Il formulario si completa passato il controllo.',
      p3: 'Nessun obbligo di scrivere.',
      p4: "Il formulario appartiene all'organizzatore. Alla fine i due giocatori vi scrivono il risultato e lo firmano.",
    },
    telephone: {
      titre: 'Telefoni, uscite, comportamento',
      p1: "Telefoni e ogni dispositivo che comunica: vietati nell'area di gioco. Il regolamento può ammetterne uno spento, in una borsa, fuori portata.",
      p2: "Telefono che suona o viene usato: partita persa, salvo sanzione minore prevista. Vince l'avversario, o patta se non può dare matto.",
      p3: "Chi è al tratto non lascia l'area di gioco. Nessuno la lascia senza il consenso dell'arbitro.",
      p4: "Niente appunti, niente analisi in sala, niente consigli di terzi, nulla che disturbi l'avversario. Disobbedire all'arbitro è già un'infrazione.",
    },
    resultat: {
      titre: 'Ritardo, abbandono, risultato',
      p1: "Ritardo: la tolleranza è quella del regolamento del torneo, zero di norma alla FIDE, spesso trenta minuti o un'ora nei regolamenti francesi. Oltre, partita persa, salvo diversa decisione dell'arbitro.",
      p2: "Il matto chiude la partita nell'istante in cui è giocato, se la mossa è legale: una bandierina che cade dopo non cambia nulla.",
      p3: 'Si abbandona dicendolo. Coricare il re o tendere la mano non è un risultato: lo si annuncia, poi lo si scrive.',
      p4: "Le sanzioni dell'arbitro, dalla più lieve alla più grave: richiamo, tempo aggiunto all'avversario, tempo tolto, partita persa, esclusione dal torneo.",
    },
  },

  glossaire: {
    cadence: {
      name: 'Cadenza',
      definition:
        'Il tempo di cui dispone ogni giocatore. Si scrive con due numeri: **«3 | 2» significa 3 minuti all’inizio, più 2 secondi aggiunti al tuo orologio per ogni mossa giocata**. Un numero solo, «5 min», significa che non si recupera niente: quando cade la bandierina la partita è persa, anche con una donna in più. La cadenza decide anche la categoria, e ognuna ha la sua classifica: bullet sotto i 3 minuti, blitz fino a 10, rapid fino a 60, classica oltre. Si migliora molto più in fretta giocando lentamente.',
    },
    increment: {
      name: 'Incremento',
      definition:
        'I secondi restituiti a ogni mossa, il secondo numero della cadenza. Hanno uno scopo preciso: non perdere per il tempo in una posizione vinta perché mancano i pochi secondi necessari alle mosse ovvie della fine. Con 2 secondi di incremento, una partita di trenta mosse ti restituisce un minuto strada facendo.',
    },
    roque: {
      name: 'Arrocco',
      definition:
        'L’unica mossa che sposta due pezzi insieme: il re fa due passi verso una torre, che lo scavalca. Nessuno dei due deve essersi mosso, le case in mezzo devono essere vuote, e il re non deve essere sotto scacco né attraversare una casa attaccata. Corto dal lato di re, lungo dal lato di donna.',
    },
    'prise-en-passant': {
      name: 'En passant',
      definition:
        'Quando un pedone avanza di due case e si ferma accanto a un pedone avversario, questo può prenderlo come se avesse avanzato di una sola. La presa va fatta **subito**, alla mossa successiva, o il diritto è perso. È la regola che i principianti dimenticano più spesso.',
    },
    promotion: {
      name: 'Promozione',
      definition:
        'Un pedone che arriva all’ultima traversa diventa obbligatoriamente donna, torre, alfiere o cavallo, a tua scelta e senza badare ai pezzi già catturati. Quasi tutti prendono la donna; il cavallo è l’unica altra scelta a volte utile, perché fa mosse che una donna non può fare.',
    },
    'echec-et-mat': {
      name: 'Scacco matto',
      definition:
        'Il re è attaccato e nessuna mossa legale vi rimedia: non può scappare, né catturare l’attaccante, né interporre qualcosa. La partita finisce all’istante. È l’unico scopo del gioco: tutto il resto è un mezzo.',
    },
    pat: {
      name: 'Stallo',
      definition:
        'Chi deve muovere non ha **nessuna mossa legale**, ma il suo re non è sotto scacco. La partita è patta, qualunque sia la differenza di materiale. È la delusione classica di chi comincia e ha una donna in più: lo stallo è il salvagente di chi perde.',
    },
    'nulle-par-repetition': {
      name: 'Patta per ripetizione',
      definition:
        'La stessa posizione, con lo stesso giocatore al tratto e gli stessi diritti di arrocco, compare tre volte: la partita è patta. Ci si arriva spesso con lo scacco perpetuo, quando una parte dà scacco senza fine perché altrimenti perderebbe.',
    },
    'regle-des-cinquante': {
      name: 'Regola delle cinquanta mosse',
      definition:
        'Cinquanta mosse per parte senza catture né mosse di pedone: la partita è patta. Evita che un finale che nessuno sa vincere duri per sempre.',
    },
    'valeur-des-pieces': {
      name: 'Valore dei pezzi',
      definition:
        'Il metro universale: pedone 1, cavallo e alfiere 3, torre 5, donna 9. Il re non ha valore, perché non si può cambiare. Questi numeri sono un’approssimazione utile, non una verità: un cavallo ben piazzato vale spesso più di una torre chiusa.',
    },
    'paire-de-fous': {
      name: 'Coppia degli alfieri',
      definition:
        'Avere entrambi gli alfieri quando l’altra parte ne ha uno solo. Ogni alfiere vede un solo colore di case; insieme coprono tutta la scacchiera. Il vantaggio è stimato in circa mezzo pedone, di più in una posizione aperta.',
    },
    'mauvais-fou': {
      name: 'Alfiere cattivo',
      definition:
        'Un alfiere i cui pedoni stanno sul suo colore di case. Non riesce né a difenderli bene né a superarli: un pezzo pagato tre punti che ora ne vale uno. Nel finale, un alfiere del colore sbagliato rende patte posizioni con un pedone in più.',
    },
    qualite: {
      name: 'La qualità',
      definition:
        'La differenza tra una torre e un pezzo minore, circa due pedoni. «Guadagnare la qualità» vuol dire prendere una torre in cambio di un alfiere o di un cavallo. «Sacrificare la qualità» si fa apposta, in cambio di una posizione migliore.',
    },
    'pion-passe': {
      name: 'Pedone passato',
      definition:
        'Un pedone che nessun pedone avversario può più fermare: né sulla sua colonna né sulle due accanto. Minaccia di promuovere, e obbliga l’altra parte a sorvegliarlo. Nel finale è spesso l’unico fattore che decide.',
    },
    'pions-doubles': {
      name: 'Pedoni doppiati',
      definition:
        'Due pedoni della stessa parte sulla stessa colonna, frutto di una cattura. Non possono difendersi a vicenda e avanzano male. Il difetto è reale ma raramente decisivo: la colonna aperta che li accompagna spesso compensa.',
    },
    'pion-isole': {
      name: 'Pedone isolato',
      definition:
        'Un pedone senza vicini sulle colonne adiacenti: nessun pedone potrà mai difenderlo. Una debolezza nel finale, ma lo spazio e le case che dà nel mediogioco ne fanno un’arma per chi sa attaccare.',
    },
    ouverture: {
      name: 'Apertura',
      definition:
        'Le prime dieci-quindici mosse, in cui si applicano tre principi più che calcolare: occupare il centro, far uscire i pezzi, mettere al sicuro il re. Le aperture hanno un nome perché si studiano da secoli.',
    },
    developpement: {
      name: 'Sviluppo',
      definition:
        'Portare i pezzi dalle case di partenza a case in cui fanno qualcosa. Un pezzo rimasto in fondo non conta, anche se è sulla scacchiera. Perdere tempo in apertura è giocare con tre pezzi contro cinque.',
    },
    'milieu-de-partie': {
      name: 'Mediogioco',
      definition:
        'La fase in cui la teoria finisce e i piani te li devi trovare da te. È qui che avviene quasi tutta la tattica, ed è qui che chi comincia guadagna di più lavorando sui problemi.',
    },
    finale: {
      name: 'Finale',
      definition:
        'Restano pochi pezzi, e il re smette di essere un bersaglio e diventa un pezzo forte da portare verso il centro. Le regole del mediogioco si rovesciano: la precisione prende il posto dell’iniziativa.',
    },
    transposition: {
      name: 'Trasposizione',
      definition:
        'Raggiungere una posizione nota con un ordine di mosse diverso dal solito. Per questo un’apertura si riconosce dalla posizione raggiunta, mai dalla sequenza delle mosse.',
    },
    evaluation: {
      name: 'Valutazione',
      definition:
        'Il voto del motore, contato in pedoni: +1.0 significa «il Bianco ha l’equivalente di un pedone in più». Positivo favorisce il Bianco, negativo il Nero. «M3» annuncia matto in tre. Sotto il mezzo pedone, lo scarto non significa niente.',
    },
    centipion: {
      name: 'Centipedone',
      definition:
        'Un centesimo di pedone, l’unità interna dei motori. Una «perdita media di 40 centipedoni» significa che ogni mossa è costata in media quattro decimi di pedone rispetto alla migliore.',
    },
    precision: {
      name: 'Precisione',
      definition:
        'Una percentuale che riassume una partita: quanto le mosse giocate erano vicine alle migliori. Si calcola sulle probabilità di vittoria, non sulla valutazione grezza: perdere un pedone in una posizione vinta non conta come perderlo in una pari.',
    },
    elo: {
      name: 'Elo',
      definition:
        'La classifica dei giocatori. Battere qualcuno più forte rende molto, perdere con qualcuno più debole costa altrettanto. Chi comincia sta fra 400 e 800, un giocatore di circolo intorno a 1600, un grande maestro oltre 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Una versione più fine dell’Elo, che segue anche l’**incertezza** sul tuo livello. Dopo una lunga assenza la classifica si muove più in fretta: il sistema sa di conoscerti meno bene. È quella usata qui.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Una situazione in cui devi muovere quando ogni mossa peggiora la tua posizione: perderesti meno passando il turno, cosa che le regole vietano. Frequente nel finale, spesso è il meccanismo stesso della vittoria.',
    },
    initiative: {
      name: 'Iniziativa',
      definition:
        'Condurre il gioco: costringere l’altra parte a rispondere alle tue minacce invece di sviluppare le proprie. Non si conta in materiale, ma spesso si trasforma in materiale.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Una mossa, vista come unità di tempo. «Guadagnare un tempo» è far avanzare il proprio gioco costringendo l’altra parte a una mossa che non fa avanzare il suo, per esempio attaccando un pezzo mentre ne sviluppi uno tuo.',
    },
  },

  paliers: {
    regles: {
      nom: 'Arrivare in fondo a una partita',
      promesse:
        'Sai come si muovono i pezzi. A farti perdere non è ancora la strategia: è una regola dimenticata o una partita vinta che non sai concludere.',
      leviers: {
        'les-trois-regles': {
          titre: 'Le tre regole che tutti dimenticano',
          pourquoi:
            "Arrocco, presa en passant e promozione decidono più partite a questo livello di tutto il resto messo insieme. Credere illegale una presa en passant costa un pedone e la convinzione che l'avversario abbia barato.",
        },
        'mater-avec-roi': {
          titre: 'Dare matto con re e torre',
          pourquoi:
            'È il finale a cui si arriva più spesso senza saperlo vincere. Patta per la regola delle cinquanta mosse con tutto quel vantaggio: succede, e dieci minuti lo evitano.',
        },
        'mater-avec-la': {
          titre: 'Dare matto con la donna senza stallo',
          pourquoi:
            "Lo stallo è la delusione classica di chi ha una donna in più. C'è un metodo che lo evita, sempre lo stesso.",
        },
        'combien-vaut-chaque': {
          titre: 'Quanto vale ogni pezzo',
          pourquoi:
            'Cambiare una torre con un cavallo «perché è un cambio» costa due pedoni. La scala non si indovina, si impara una volta.',
        },
        'reconnaitre-un-mat': {
          titre: 'Riconoscere un matto in una',
          pourquoi:
            "Prima di cercare un piano bisogna vedere il matto quando c'è. È anche la cosa più rapida da allenare: cinquanta posizioni e l'occhio fa da solo.",
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Non regalare più pezzi',
      promesse:
        'Sai finire una partita e dare matto. Ciò che ora ti costa più punti non è sottile: un pezzo lasciato su una casa attaccata, e la partita cambia padrone.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Vedere ciò che è in presa',
          pourquoi:
            "A questo livello quasi tutte le partite le decide un pezzo indifeso, non una combinazione. È l'unico riflesso che vale centinaia di punti.",
        },
        'la-fourchette-de': {
          titre: 'La forchetta di cavallo',
          pourquoi:
            'Il cavallo è il pezzo le cui mosse i principianti vedono meno, e quello che punisce di più. Una forchetta decide una partita su tre a questo livello.',
        },
        'les-quatre-mats': {
          titre: 'I quattro matti in cui si cade',
          pourquoi:
            'Barbiere, imbecille, Légal, Shilling: li subisci tutti nelle prime dieci partite senza capire. Conoscerli vuol dire pararli senza pensarci.',
        },
        'le-mat-du': {
          titre: 'Il matto del corridoio',
          pourquoi:
            'Tre pedoni davanti al re arroccato e una torre che arriva in ultima traversa. È il matto più frequente a ogni livello.',
        },
        'les-trois-principes': {
          titre: "I tre principi dell'apertura",
          pourquoi:
            'Nessuna teoria: un pedone al centro, i pezzi fuori, il re al sicuro. Tre idee bastano per non essere più persi alla decima mossa.',
        },
      },
    },
    'voir-ladversaire': {
      nom: "Vedere cosa prepara l'avversario",
      promesse:
        'Non regali più pezzi. Ti frena il fatto di guardare le tue mosse e non le sue: le tattiche più care sono quelle che non hai visto arrivare.',
      leviers: {
        'le-clouage': {
          titre: "L'inchiodatura",
          pourquoi:
            'Un pezzo davanti al re non può più muoversi, e tutti possono attaccarlo. È il motivo più subìto intorno ai 1000 punti senza dargli un nome.',
        },
        'l-attaque-a': {
          titre: "L'attacco di scoperta",
          pourquoi:
            "Una mossa che apre la linea di un altro pezzo: due minacce in una. Impossibile da parare se non l'hai mai visto.",
        },
        'le-memo-avant': {
          titre: 'La lista prima di ogni mossa',
          pourquoi:
            'Quattro domande, dieci secondi: cosa ha cambiato, cosa attacca, cosa lascio in presa, la mia mossa regge. È la differenza misurabile tra 1000 e 1300.',
        },
        'le-mat-en': {
          titre: 'Il matto in due',
          pourquoi:
            "Due mosse di anticipo, forzate. È l'esercizio che insegna a calcolare, e serve anche dove il matto non c'è.",
        },
        'les-quatre-erreurs': {
          titre: 'I quattro errori classici in apertura',
          pourquoi:
            'Donna fuori troppo presto, stesso pezzo mosso due volte, pedoni laterali spinti, arrocco dimenticato. Ogni abitudine costa un tempo a partita.',
        },
      },
    },
    'un-plan': {
      nom: 'Giocare con un piano',
      promesse:
        "Vedi le tattiche dei due campi. Il problema è altrove: quando non c'è nulla da prendere non sai cosa fare e aspetti l'errore dell'altro.",
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Le colonne aperte',
          pourquoi:
            'La prima domanda di un mediogioco tranquillo: dove vanno le mie torri? La risposta è quasi sempre la stessa e si legge nella struttura dei pedoni.',
        },
        'l-avant-poste': {
          titre: "L'avamposto",
          pourquoi:
            'Un cavallo su una casa che nessun pedone può attaccare vale più di una torre messa male. È la prima idea posizionale che cambia davvero le partite.',
        },
        'les-enjeux-de': {
          titre: 'Cosa cerca la tua apertura',
          pourquoi:
            "Dieci mosse di teoria non servono se all'undicesima non sai cosa cerchi. Il piano sta in tre frasi per apertura.",
        },
        'eliminer-le-defenseur': {
          titre: 'Eliminare il difensore',
          pourquoi:
            'La tattica al servizio di un piano: togli il pezzo che tiene insieme tutto e la posizione crolla da sola.',
        },
        'la-securite-du': {
          titre: 'La sicurezza dei due re',
          pourquoi:
            'Sapere quando attaccare il re avversario e quando è il tuo a rischiare. Gli attacchi prematuri costano più di quelli mancati.',
        },
      },
    },
    technique: {
      nom: 'Concretizzare e resistere',
      promesse:
        'Giochi con dei piani e non ti fai più sorprendere. Manca la tecnica: posizioni vinte che finiscono patte e finali giocati a istinto.',
      leviers: {
        'l-opposition': {
          titre: "L'opposizione",
          pourquoi:
            "L'idea senza la quale nessun finale di pedoni si vince o si tiene. Si impara in una lezione e serve per tutta la vita.",
        },
        'la-regle-du': {
          titre: 'La regola del quadrato',
          pourquoi:
            "Sapere a colpo d'occhio se il re raggiunge il pedone. Sostituisce un calcolo di sei mosse con uno sguardo, e non sbaglia mai.",
        },
        'les-finales-objectif': {
          titre: 'Finali con obiettivo dichiarato',
          pourquoi:
            "3568 posizioni classificate, con l'obiettivo indicato (vincere o tenere la patta) e un computer che difende al meglio. È l'allenamento più redditizio di questo livello.",
        },
        'le-sacrifice-qui': {
          titre: 'Il sacrificio che si calcola',
          pourquoi:
            "Verso i 1600 si mancano meno sacrifici di quanti se ne giochino di sbagliati. L'esercizio insegna a verificare prima di dare.",
        },
        'le-roi-devient': {
          titre: 'Il re diventa un pezzo',
          pourquoi:
            'Nel finale il re attacca. Chi si blocca qui lo tiene nascosto per riflesso e perde tempi a ogni mossa.',
        },
      },
    },
    prophylaxie: {
      nom: 'Prevenire prima di avanzare',
      promesse:
        "Hai tecnica e piani. Dai 2200 ti separa ancora il giocare contro le idee dell'altro, non solo per le tue, e non perdere più una partita vinta.",
      leviers: {
        'les-enfilades-et': {
          titre: 'Infilate e attacchi a raggi X',
          pourquoi:
            'I motivi che restano cari anche ad alto livello, perché agiscono attraverso i pezzi e si controllano male in zeitnot.',
        },
        'le-zugzwang': {
          titre: 'Lo zugzwang',
          pourquoi:
            "L'unico meccanismo vincente in molti finali: l'avversario è obbligato a muovere e ogni mossa peggiora tutto. Si prepara, non si trova.",
        },
        'relire-ses-propres': {
          titre: 'Rileggere le proprie partite',
          pourquoi:
            'Qui le lezioni generali danno poco: ciò che resta da correggere è personale e si legge in un solo posto, le tue partite.',
        },
        'les-positions-ou': {
          titre: 'Posizioni dove tutto è difeso',
          pourquoi:
            "Il sacrificio posizionale e l'attacco a lungo termine: ciò che resta quando non c'è tattica. Lì si vincono i punti sopra i 1900.",
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Non lasciare nulla in presa',
      consigne:
        'Prima di ogni mossa passa in rassegna i tuoi pezzi: quali sono attaccati, e da cosa. Non muovi finché non hai risposto.',
      aRegarder:
        'Ogni volta che il commento parla di un pezzo in presa, tuo o suo, il tema si sta mostrando.',
    },
    fourchettes: {
      nom: 'Le forchette',
      consigne:
        'Cerca le case da cui un cavallo raggiungerebbe due pezzi insieme, tuoi o suoi. Anche donne e pedoni fanno forchette.',
      aRegarder: 'Individua coppie di pezzi su case dello stesso colore, a una mossa di cavallo.',
    },
    clouages: {
      nom: 'Inchiodature e infilate',
      consigne:
        'Allinea i tuoi pezzi pesanti ai suoi ed evita di allineare i tuoi davanti al re o alla donna.',
      aRegarder:
        'Le diagonali e le colonne dove stanno il suo re e la sua donna: lì nascono le inchiodature.',
    },
    couloir: {
      nom: "L'ultima traversa",
      consigne:
        "Sorveglia le due ultime traverse: la sua per entrarci, la tua per non restare chiuso. Presto una casa d'aria per il re.",
      aRegarder: "Dopo ogni cambio di pezzi pesanti, chiediti chi controlla l'ottava traversa.",
    },
    developpement: {
      nom: 'Sviluppare tutti i pezzi',
      consigne:
        'Un pedone al centro, poi un pezzo nuovo a ogni mossa finché tutto è fuori e il re al sicuro. Nessun pezzo due volte.',
      aRegarder:
        'Conta i pezzi sviluppati alla decima mossa. Otto è ottimo; quattro, e questo sarà il tema anche della prossima seduta.',
    },
    colonnes: {
      nom: 'Le colonne aperte',
      consigne:
        'Trova la colonna senza pedoni e mettici una torre. Poi la seconda dietro la prima, ed entra in settima traversa.',
      aRegarder:
        "La struttura dei pedoni: la colonna aperta è già disegnata lì, non c'è nulla da calcolare.",
    },
    'avant-poste': {
      nom: "L'avamposto",
      consigne:
        'Cerca una casa avanzata che nessun suo pedone possa attaccare e piazzaci un cavallo. Ci resterà fino alla fine.',
      aRegarder:
        'Le case davanti ai suoi pedoni arretrati e quelle che la sua struttura ha abbandonato per sempre.',
    },
    'roi-expose': {
      nom: 'Attaccare il re',
      consigne:
        "Prima di lanciare l'attacco, conta attaccanti e difensori. Tre contro due basta; due contro tre non funziona mai.",
      aRegarder: 'Il suo riparo di pedoni: appena si apre una casa davanti al re, il tema è lì.',
    },
    'pion-passe': {
      nom: 'Il pedone passato',
      consigne:
        'Crea un pedone passato dove hai la maggioranza, spingilo e metti la torre dietro. Blocca il suo con un cavallo.',
      aRegarder:
        'Appena spariscono le donne, conta i pedoni di ogni ala: la maggioranza dice da che parte giocare.',
    },
    'deux-faiblesses': {
      nom: 'Il principio delle due debolezze',
      consigne:
        "Fissa una prima debolezza, poi apri un secondo fronte all'altro capo. La sua difesa non può coprirle entrambe.",
      aRegarder:
        'I pedoni isolati, doppiati e arretrati dei due campi: sono queste le debolezze da fissare.',
    },
  },

  positions: {
    roque: {
      legende:
        'Arrocco corto del Bianco: il re va da e1 a g1, e la torre in h1 lo scavalca e si ferma in f1. Una mossa, due pezzi.',
    },
    'prise-en-passant': {
      legende:
        'Il pedone nero è appena avanzato di due case per sgusciare accanto al pedone bianco. Il pedone bianco lo prende lo stesso: arriva sulla casa saltata, come se l’altro fosse avanzato di una sola.',
    },
    promotion: {
      legende:
        'Il pedone arriva all’ultima traversa e cambia. Quasi sempre in donna, ma la scelta è libera, e a volte solo il cavallo vince.',
    },
    'echec-et-mat': {
      legende:
        'Il matto del corridoio: il re nero è chiuso dai propri pedoni, la torre arriva in ottava traversa, e non c’è fuga, né blocco, né cattura.',
    },
    pat: {
      legende:
        'Il Nero deve muovere e non ha nessuna mossa legale, eppure il suo re non è sotto scacco. La partita è patta: la donna bianca si è tolta la vittoria da sola.',
    },
    'pion-passe': {
      legende:
        'Nessun pedone nero può più fermarlo: né davanti, né sulle colonne vicine. La strada verso la promozione è libera, ed è questo che lo rende prezioso nel finale.',
    },
    'pions-doubles': {
      legende:
        'Due pedoni sulla stessa colonna: quello dietro non proteggerà mai quello davanti, e avanzano uno dietro l’altro. Il prezzo normale di una cattura verso il centro.',
    },
    'pion-isole': {
      legende:
        'Nessun pedone amico sulle colonne vicine: nessuno potrà mai difenderlo. Dovrà farlo un pezzo, e un pezzo occupato a difendere non fa altro.',
    },
    'mauvais-fou': {
      legende:
        'L’alfiere si muove sulle case chiare, e i suoi stessi pedoni occupano le case chiare davanti a lui. Guarda attraverso le proprie sbarre: mezza scacchiera gli è chiusa dai suoi.',
    },
    zugzwang: {
      legende:
        'Il Nero non è perso per la posizione ma per l’obbligo di muovere: qualsiasi mossa di re lascia passare il pedone bianco. Poter passare lo salverebbe.',
    },
    'paire-de-fous': {
      legende:
        'Un alfiere sulle case chiare, uno sulle scure: insieme non lasciano scappare nessuna casa. Per questo valgono più di un alfiere e un cavallo in posizione aperta.',
    },
    fork: {
      legende:
        'Un pezzo, due bersagli insieme: il cavallo dà scacco al re e attacca la torre. Il re deve rispondere, e la torre cade alla mossa dopo.',
    },
    pin: {
      legende:
        'Il cavallo non può più muoversi: scoprirebbe il proprio re. Resta lì, indifeso, e puoi attaccarlo con calma.',
    },
    skewer: {
      legende:
        'L’inchiodatura al contrario: il pezzo prezioso è davanti, deve uscire dallo scacco, e ciò che copriva dietro viene preso.',
    },
    discoveredAttack: {
      legende:
        'Il cavallo si sposta e scopre la torre, che dà scacco. Ne approfitta per attaccare la donna: allo scacco bisogna rispondere, e nessuno salva la donna.',
    },
    doubleCheck: {
      legende:
        'Due pezzi danno scacco insieme. Nessuna cattura e nessuna interposizione risponde a entrambi: il re deve muoversi, costi quel che costi.',
    },
    smotheredMate: {
      legende:
        'Il re è chiuso dai propri pezzi, e il cavallo, l’unico che salta, viene a dargli matto nel suo angolo. Niente può prendere il cavallo.',
    },
    backRankMate: {
      legende:
        'I tre pedoni non si sono mai mossi e il re non ha una finestra: la torre arriva sulla traversa e la partita finisce. È il matto più comune tra principianti.',
    },
    mateIn1: {
      legende:
        'Una mossa, ed è finita. Cercare i matti in uno è l’esercizio che insegna più in fretta a vedere le case che mancano al re avversario.',
    },
    removingTheDefender: {
      legende:
        'La torre nera teneva l’ultima traversa: la cambi, il cavallo riprende lontano dalla casa che contava, e la seconda torre entra. Non si attacca il bersaglio, ma ciò che lo difende.',
    },
    hangingPiece: {
      legende:
        'Il cavallo è attaccato dall’alfiere e nessuno lo difende: si prende gratis. È il primo motivo da cercare, a ogni mossa, da entrambe le parti.',
    },
    xRayAttack: {
      legende:
        'Le due torri si guardano lungo la colonna: qualunque cosa si metta in mezzo sarà attaccata dai due lati, e l’attacco «attraversa» il pezzo.',
    },
    underPromotion: {
      legende:
        'Promuovere a cavallo invece che a donna: qui solo il cavallo dà scacco. È raro, ma è proprio per questi casi che la regola lascia la scelta.',
    },
    opposition: {
      legende:
        'I re si fronteggiano a una casa di distanza, e tocca al Nero: deve spostarsi, e il re bianco avanzerà. L’opposizione è di chi non deve muovere.',
    },
    fianchetto: {
      legende:
        'L’alfiere si sistema sulla grande diagonale, dietro al suo pedone avanzato di una casa. Lì tiene la linea più lunga della scacchiera e fa compagnia al re arroccato.',
    },
    outpost: {
      legende:
        'Un cavallo in campo avversario, protetto da un pedone, che nessun pedone può scacciare. Lì vale molto più di una torre mal piazzata.',
    },
    openFile: {
      legende:
        'Non c’è più nessun pedone sulla colonna: la torre vede da un capo all’altro. È lì che devono stare le torri, e spesso è l’ingresso nel campo avversario.',
    },
    seventhRank: {
      legende:
        'La torre si installa sulla traversa dei pedoni avversari: li attacca tutti insieme e chiude il re sulla sua ultima traversa. Una torre in settima vale spesso un pedone.',
    },
    protectedPassedPawn: {
      legende:
        'Un pedone passato difeso da un altro pedone: il re avversario non può né prenderlo né lasciarlo. È il vantaggio più decisivo nei finali di pedoni.',
    },
    rookBehindPasser: {
      legende:
        'La torre spinge il suo pedone da dietro: guadagna raggio man mano che il pedone avanza, mentre la torre avversaria lo perde. È la regola di Tarrasch, e funziona.',
    },
    backwardPawn: {
      legende:
        'Il pedone in c3 è rimasto dietro ai vicini e non può avanzare senza perdersi: nessun pedone amico lo difenderà mai. La casa davanti è un avamposto regalato.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Scacco matto',
      texte:
        'Il re è attaccato e nessuna mossa legale vi rimedia: non può scappare, né catturare l’attaccante, né interporre qualcosa. La partita finisce all’istante.',
      terme: 'Scacco matto',
    },
    stalemate: {
      titre: 'Stallo',
      texte:
        'Chi deve muovere non ha **nessuna mossa legale**, ma il suo re non è sotto scacco: la partita è patta, qualunque sia la differenza di materiale. Nelle tue statistiche è la riga da tenere d’occhio: uno stallo è quasi sempre una vittoria sfuggita alla fine, per non aver lasciato una casa al re avversario.',
      terme: 'Stallo',
    },
    resigned: {
      titre: 'Abbandono',
      texte:
        'Un giocatore ha dato la partita per persa e l’ha fermata prima del matto. È la fine più comune tra giocatori esperti: in una posizione senza speranza, giocare le venti mosse rimaste non insegna niente a nessuno. **Abbandonare troppo presto, invece, è un’abitudine che costa cara**: tante posizioni «perse» si salvano ancora contro qualcuno del tuo livello.',
    },
    timeout: {
      titre: 'Tempo scaduto',
      texte:
        'La bandierina è caduta. La partita è persa anche con una donna intera in più, a meno che l’altra parte non abbia più abbastanza per dare matto, e allora è patta. **Tante sconfitte per il tempo nella stessa colonna indicano una cadenza troppo corta per il tuo modo di giocare**, non poca velocità: il tempo non si guadagna giocando più in fretta, ma esitando meno.',
      terme: 'Cadenza',
    },
    draw: {
      titre: 'Patta',
      texte:
        'Nessuno vince: accordo tra i giocatori, la stessa posizione ripetuta tre volte, cinquanta mosse senza catture né mosse di pedone, o materiale insufficiente per dare matto. Mezzo punto a testa.',
      terme: 'Patta per ripetizione',
    },
    abandoned: {
      titre: 'Partita lasciata',
      texte:
        'Un giocatore ha lasciato la partita senza finirla, e il tempo di attesa è scaduto. Il risultato segue la posizione e le regole del gioco: **quindi non è sempre una vittoria**, e per questo la riga conta a parte partite e vittorie.',
    },
    aborted: {
      titre: 'Annullata',
      texte:
        'La partita si è fermata prima di cominciare davvero: troppe poche mosse perché conti. Non tocca né la classifica né il punteggio, ed è qui solo per memoria.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Meno di 30 secondi per tutta la partita. È un gioco di destrezza più che di scacchi: si gioca per schemi riconosciuti e di mano, mai calcolando.',
      terme: 'Cadenza',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Meno di 3 minuti a testa. Non si calcola più, si riconosce: è la cadenza che premia di più il lavoro sui problemi, e la peggiore per imparare un’apertura.',
      terme: 'Cadenza',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        'Da 3 a 10 minuti a testa. Abbastanza per un piano, troppo poco per verificarlo. È la cadenza più giocata online, e quella in cui è più grande la distanza tra ciò che sai e ciò che giochi.',
      terme: 'Cadenza',
    },
    rapid: {
      titre: 'Rapid',
      texte:
        'Da 10 a 60 minuti a testa. La prima cadenza in cui c’è il tempo di calcolare una linea fino in fondo. **È quella in cui si migliora più in fretta**: una partita contiene più decisioni ragionate di dieci bullet.',
      terme: 'Cadenza',
    },
    classical: {
      titre: 'Classica',
      texte:
        'Più di un’ora a testa. La cadenza dei tornei a tavolino: si giocano poche partite, ma ognuna viene analizzata dopo, riga per riga.',
      terme: 'Cadenza',
    },
    correspondence: {
      titre: 'Per corrispondenza',
      texte:
        'Da uno a quattordici giorni per mossa. Giochi tra una cosa e l’altra, e puoi muovere i pezzi per guardare: è il formato che insegna meglio i finali.',
      terme: 'Cadenza',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Sobrio e attuale.',
    },
    'pieces-rhos': {
      note: 'Colori piatti, pubblico dominio.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: "Che cosa ha cambiato l'ultima mossa avversaria?",
      comment:
        'Una casa libera, una linea aperta, un pezzo che ora attacca ciò che prima non attaccava. Una mossa fa sempre qualcosa, anche una brutta.',
    },
    'qu-est-ce-qu': {
      question: 'Che cosa sta attaccando?',
      comment:
        'Passa in rassegna i tuoi pezzi: quali sono attaccati, quali difesi, e da che cosa. Un pezzo attaccato due volte e difeso una è perso.',
    },
    'qu-est-ce-que-mon': {
      question: 'Che cosa lascia in presa la mia mossa?',
      comment:
        "Il pezzo che muovi non difende più ciò che difendeva, e la casa dove lo metti può essere attaccata. È l'errore che costa più punti sotto i 1200.",
    },
    's-il-joue-le': {
      question: 'Se arriva la mossa più fastidiosa, tiene?',
      comment:
        'Una sola mossa da esaminare: la più aggressiva che ha. Uno scacco, una presa, una minaccia di matto. Se regge quella, regge.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Occupa il centro con un pedone.',
      pourquoi:
        'Un pedone al centro prende spazio, apre linee ai tuoi pezzi e dà loro il doppio delle case rispetto a uno sul bordo.',
      sauf: 'Le aperture che lo controllano da lontano (Est-Indiana, Siciliana) ci rinunciano apposta per colpirlo dopo.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Fai uscire i cavalli prima degli alfieri.',
      pourquoi:
        'Nella maggior parte delle aperture un cavallo ha una sola casa buona, un alfiere tre o quattro. Prima si gioca quello che si sa, e la scelta si tiene per dopo.',
      sauf: 'I sistemi in cui l’alfiere esce per primo sono fatti proprio per questo: Londra, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Non muovere due volte lo stesso pezzo senza motivo.',
      pourquoi:
        'Ogni mossa persa è una mossa regalata. Sviluppare otto pezzi in otto mosse vuol dire arrivare al mediogioco con un esercito intero.',
      sauf: 'Se una mossa avversaria attacca quel pezzo e ritirarlo è il male minore, ritiralo.',
    },
    'roque-tot-et-du': {
      regle: 'Arrocca presto, e dal lato giusto.',
      pourquoi:
        'Un re al centro è il bersaglio di ogni linea che si apre. L’arrocco mette al sicuro il re e al lavoro la torre in una sola mossa.',
      sauf: 'Quando dall’altra parte hanno già arroccato sul lato opposto e la corsa dei pedoni è partita, il re può restare al centro per non offrire un bersaglio.',
    },
    'ne-sors-pas-la': {
      regle: 'Non far uscire la donna troppo presto.',
      pourquoi:
        'Vale nove punti: tutto ciò che la attacca guadagna un tempo. Una donna uscita alla terza mossa passa le dieci successive a scappare.',
      sauf: 'Alcune aperture la fanno uscire subito e lo accettano: la Scandinava, per esempio, dove si sistema in a5 con un piano.',
    },
    'ne-pousse-pas-les': {
      regle: 'Non spingere i pedoni laterali prima di esserti sviluppato.',
      pourquoi:
        'Un pedone che avanza non torna indietro, e lascia dietro di sé case che nessuno difenderà più.',
      sauf: 'Un guadagno netto di tempo o di spazio (h3 per impedire un’inchiodatura, a4 per frenare l’espansione avversaria) vale la mossa.',
    },
    'connecte-tes-tours': {
      regle: 'Collega le torri.',
      pourquoi:
        'Quando fra loro non c’è più niente, lo sviluppo è finito: è il segnale che puoi cominciare a giocare per vincere.',
      sauf: 'Niente, o quasi. È il principio più affidabile della lista.',
    },
    'ne-cherche-pas-le': {
      regle: 'Non cercare il matto in quattro.',
      pourquoi:
        'Il matto del barbiere e i suoi cugini perdono contro chiunque li conosca, e ci lasci tre tempi di sviluppo.',
      sauf: 'Bisogna però conoscerli per pararli: a questo serve il capitolo «I matti d’apertura».',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Migliora il tuo pezzo peggiore.',
      pourquoi:
        'Quando non viene in mente nessun piano, la domanda «quale dei miei pezzi lavora meno?» ne produce uno ogni volta.',
      sauf: 'Se c’è una tattica, viene prima: un piano non compensa un pezzo vinto lasciato sul tavolo.',
    },
    'les-tours-vont-sur': {
      regle: 'Le torri vanno sulle colonne aperte.',
      pourquoi:
        'Una torre vale i suoi cinque punti solo se vede lontano. Su una colonna chiusa fissa il proprio pedone.',
      sauf: 'Una colonna semiaperta con un pedone avversario debole vale più di una colonna aperta che non porta da nessuna parte.',
    },
    'attaque-du-cote-ou': {
      regle: 'Attacca dal lato in cui hai più spazio.',
      pourquoi:
        'Lo spazio si conta in pedoni avanzati. Attaccare dove stai stretto vuol dire attaccare con due pezzi contro quattro.',
      sauf: 'Un re avversario scoperto giustifica l’attacco ovunque, anche uno contro tre.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Prima di attaccare su un’ala, metti in sicurezza il centro.',
      pourquoi:
        'Un attacco laterale si confuta con una mossa al centro: le linee si aprono dove sta il tuo re, e l’attacco non fa più in tempo.',
      sauf: 'Con arrocchi opposti la corsa è partita, e contare i tempi sostituisce il principio.',
    },
    'n-echange-pas-sans': {
      regle: 'Non cambiare senza sapere che cosa ti lascia il cambio.',
      pourquoi:
        'Ogni cambio semplifica, e semplificare favorisce chi ha più materiale. Se è l’altra parte, lo paghi tu.',
      sauf: 'Cambiare per liberarti del pezzo che attacca il tuo re è quasi sempre un bene, anche quando stai peggio.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Due debolezze valgono più di una.',
      pourquoi:
        'Una posizione non cade quasi mai per un solo punto debole: ne crei un secondo all’altro capo, e la difesa non può più coprirli entrambi.',
      sauf: 'Se la prima debolezza basta per guadagnare materiale subito, non cercare la seconda.',
    },
    'regarde-le-coup-le': {
      regle: 'Guarda la mossa più cattiva prima di giocare la tua.',
      pourquoi:
        'È la versione breve della lista di controllo. Una sola mossa esaminata, la più aggressiva dell’altra parte, esclude quasi tutti gli errori gravi.',
      sauf: 'Niente. Questo non ammette eccezioni.',
    },
    'quand-tu-as-gagne': {
      regle: 'Quando hai guadagnato materiale, semplifica.',
      pourquoi:
        'Un pezzo in più su una scacchiera vuota decide la partita; lo stesso pezzo in una posizione complicata si perde in una mossa.',
      sauf: 'Non semplificare in un finale che è patta per natura: alfiere del colore sbagliato, pedone di torre isolato.',
    },
    'active-ton-roi': {
      regle: 'Attiva il re.',
      pourquoi:
        'Senza donne il re diventa un pezzo forte e libero. Chi lo tiene in fondo gioca con un pezzo in meno.',
      sauf: 'Finché restano le donne o due torri per parte, il re è un bersaglio.',
    },
    'la-tour-se-place': {
      regle: 'La torre va dietro al pedone passato.',
      pourquoi:
        'Dietro, la torre guadagna spazio man mano che il pedone avanza, che sia tuo o dell’altra parte. Davanti, viene spinta via.',
      sauf: 'In settima traversa una torre che mangia pedoni spesso fa meglio della regola.',
    },
    'cree-un-pion-passe': {
      regle: 'Crea un pedone passato dal lato in cui hai la maggioranza.',
      pourquoi:
        'Due pedoni contro uno producono per forza un pedone passato. È il piano più meccanico di tutti i finali.',
      sauf: 'Se la tua maggioranza è dal lato del re avversario, produrrà solo un pedone passato che lui ferma subito.',
    },
    'prends-l-opposition': {
      regle: 'Prendi l’opposizione.',
      pourquoi:
        'Nei finali di re e pedoni vince chi costringe l’altro a cedere il passo. L’opposizione te lo dice in anticipo.',
      sauf: 'Le posizioni con più pedoni si decidono prima contando i tempi; l’opposizione risolve solo i casi semplici.',
    },
    'compte-avant-de-courir': {
      regle: 'Conta prima di correre.',
      pourquoi:
        'La regola del quadrato, o due colonne di calcoli: in cinque secondi sai se il re raggiunge il pedone. È più affidabile di qualsiasi intuizione.',
      sauf: 'I pedoni che si intralciano rompono il quadrato: allora bisogna calcolare davvero.',
    },
    'ne-te-precipite-pas': {
      regle: 'Non avere fretta.',
      pourquoi:
        'Un finale vinto si vince migliorando la posizione mossa dopo mossa. La fretta è la prima causa di patta nelle posizioni vinte.',
      sauf: 'Esiste la regola delle cinquanta mosse: se non si muove niente, prima o poi bisognerà spingere un pedone.',
    },
    'cherche-le-pat-quand': {
      regle: 'Cerca lo stallo quando stai perdendo.',
      pourquoi:
        'È il salvagente di chi è indietro, e funziona tanto meglio quanto più l’altra parte crede di aver già vinto.',
      sauf: 'Non giocare per lo stallo a costo di una posizione ancora difendibile: non si scambia una patta probabile con una miracolosa.',
    },
    'echange-les-pieces-pas': {
      regle: 'Cambia i pezzi, non i pedoni.',
      pourquoi:
        'Con un pedone in più, ogni pezzo cambiato ti avvicina alla vittoria; ogni pedone cambiato te ne allontana.',
      sauf: 'Esattamente il contrario quando hai un pedone in meno: cambia i pedoni e tieni i pezzi.',
    },
    'un-cavalier-veut-un': {
      regle: 'Un cavallo vuole un avamposto.',
      pourquoi:
        'Una casa avanzata che nessun pedone può attaccare, difesa da uno dei tuoi: il cavallo che ci si installa non se ne andrà.',
      sauf: 'Un avamposto che non guarda niente di importante è solo una bella casa.',
    },
    'un-fou-veut-des': {
      regle: 'Un alfiere vuole diagonali aperte.',
      pourquoi:
        'Piazzarlo non costa niente, sbloccarlo costa tutto: si muovono i pedoni, non l’alfiere.',
      sauf: 'Un alfiere può restare dietro ai suoi pedoni per tenerli, finché la posizione non si apre.',
    },
    'la-paire-de-fous': {
      regle: 'La coppia degli alfieri ama le posizioni aperte.',
      pourquoi:
        'Insieme coprono i due colori di case: il vantaggio vale circa mezzo pedone, e più la posizione è aperta, più conta.',
      sauf: 'In una posizione bloccata, un buon cavallo vale più di due alfieri che non vedono niente.',
    },
    'ne-cree-pas-de': {
      regle: 'Non creare una debolezza di pedoni senza compenso.',
      pourquoi:
        'Un pedone isolato, doppiato o arretrato è un bersaglio permanente: non si muove più, e va sorvegliato.',
      sauf: 'Il pedone isolato dà spazio e case nel mediogioco. È un difetto da finale che si paga in attività.',
    },
    'les-cases-faibles-se': {
      regle: 'Le case deboli si prendono, non si rimpiangono.',
      pourquoi:
        'Una casa che nessun pedone avversario difende più va occupata con un pezzo, non contemplata.',
      sauf: 'Occupare una casa debole con il tuo unico pezzo attivo può rendere passivo proprio quel pezzo.',
    },
    'empeche-avant-de-faire': {
      regle: 'Prima impedisci, poi agisci.',
      pourquoi:
        'La profilassi: vedere che cosa vuole fare l’altra parte e renderlo impossibile. È la capacità che separa 1900 da 2200.',
      sauf: 'Se impedisci troppo, non fai niente. Ti serve anche un piano tuo.',
    },
    'le-pion-passe-protege': {
      regle: 'Il pedone passato protetto è un vantaggio duraturo.',
      pourquoi:
        'Non si può prendere, va sorvegliato, e lega un pezzo avversario per il resto della partita.',
      sauf: 'Da solo non vince niente: serve una seconda debolezza altrove.',
    },
    'une-colonne-se-prend': {
      regle: 'Una colonna si conquista con due torri.',
      pourquoi:
        'La prima torre occupa, la seconda raddoppia. Così una colonna aperta diventa una penetrazione in settima.',
      sauf: 'Se l’altra parte controlla la casa d’ingresso, raddoppiare non serve finché non gliela contendi.',
    },
    'les-pions-ne-reviennent': {
      regle: 'I pedoni non tornano indietro.',
      pourquoi:
        'Ogni spinta è definitiva. Per questo una struttura di pedoni racconta il resto della partita meglio della posizione dei pezzi.',
      sauf: 'Niente. È una regola del gioco, non un principio.',
    },
    'bloque-le-pion-passe': {
      regle: 'Blocca il pedone passato avversario, meglio se con un cavallo.',
      pourquoi:
        'Un pedone bloccato non promuove più, e il cavallo che lo blocca conserva tutta la sua attività, al contrario di una torre.',
      sauf: 'Se puoi vincerlo invece di bloccarlo, vincilo.',
    },
    'un-roi-expose-change': {
      regle: 'Un re scoperto cambia tutti i calcoli.',
      pourquoi:
        'Contro un re senza riparo, il materiale conta meno del numero di pezzi che lo guardano. È l’unica situazione in cui si sacrifica d’istinto.',
      sauf: 'Un re scoperto ma ben difeso regge benissimo: conta attaccanti e difensori prima di dare via qualcosa.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Gli arrocchi opposti vogliono pedoni, non pezzi.',
      pourquoi:
        'Quando ognuno attacca sulla propria ala, i pedoni arrivano senza indebolire il proprio re. Vince il più veloce.',
      sauf: 'Se l’attacco avversario è più veloce del tuo, bisogna difendere, e questo calcolo si fa mossa per mossa.',
    },
    'echange-le-fou-qui': {
      regle: 'Cambia l’alfiere che difende il colore di case che attacchi.',
      pourquoi:
        'Togliere il difensore delle case scure intorno al re rende di colpo utili tutti i tuoi pezzi sulle case scure.',
      sauf: 'Non a costo di due tempi, se l’attacco è una corsa.',
    },
    'quand-tu-ne-sais': {
      regle: 'Quando non sai che cosa fare, guarda i pedoni.',
      pourquoi:
        'La struttura dice dove attaccare, da che lato c’è spazio e quale finale ti aspetta. Risponde quando nient’altro lo fa.',
      sauf: 'Niente: è il principio di riserva, e serve proprio quando gli altri tacciono.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Partita Italiana',
      alias: 'italiana, partita italiana, giuoco piano',
      idee: 'Lo sviluppo più diretto che ci sia: pedone al centro, cavallo, alfiere, e l’alfiere guarda f7, la casa più debole finché il re nero non ha arroccato.',
      structure:
        'Pedoni e4 contro e5, un centro simmetrico che resta chiuso finché qualcuno non gioca d4 o d5. Tutto si decide nel momento in cui quel centro si apre.',
      planBlancs:
        'Arroccare, poi c3 e d4 per costruire un grande centro di pedoni. Altrimenti la versione lenta: d3, Cbd2, Cf1-g3 e un attacco di pedoni sull’ala di re.',
      planNoirs:
        'La stessa cosa allo specchio, c6 e d5, oppure ...Cf6 verso la Difesa dei due Cavalli, più tagliente.',
      piege:
        'Non giocare mai Dh5 sperando nel matto del barbiere: il Nero para sviluppandosi, e tu spendi tre mosse per riportare a casa la donna.',
    },
    espagnole: {
      nom: 'Partita Spagnola',
      alias: 'spagnola, partita spagnola, ruy lopez',
      idee: 'Attaccare il difensore invece del pedone: l’alfiere in b5 non prende e5, neutralizza il cavallo che lo difende.',
      structure:
        'Centro e4 contro e5, spesso richiuso da d3 e c3 dalla parte del Bianco. Sono partite che vanno avanti a lungo senza un solo cambio di pedoni.',
      planBlancs:
        'c3, d3, Cbd2, poi la manovra del cavallo verso f1 e g3 o e3. Ci si risistema con calma e dopo si attacca sull’ala di re.',
      planNoirs:
        'a6 per scacciare l’alfiere, poi d6, Ae7, 0-0, e la spinta ...b5 che guadagna spazio sull’ala di donna.',
      piege:
        'L’Arca di Noè: dopo a6, b5 e c4, i pedoni neri chiudono l’alfiere bianco in b3 e lo vincono di netto.',
    },
    'deux-cavaliers': {
      nom: 'Difesa dei due Cavalli',
      alias: 'difesa dei due cavalli, due cavalli, fegatello',
      idee: 'Il Nero ignora la minaccia contro f7 e si sviluppa. È una scommessa sul calcolo: la posizione diventa subito tagliente.',
      structure:
        'Un centro aperto appena arriva d4 o d5. Nelle prime dieci mosse i pedoni contano meno del tempo.',
      planBlancs:
        'Cg5 per colpire subito f7, oppure il tranquillo d4. La prima porta al Fegatello, la seconda a una partita normale.',
      planNoirs: 'Dopo Cg5 la risposta è d5, e soprattutto non riprendere in d5 con il cavallo.',
      piege:
        'Il Fegatello: 4.Cg5 d5 5.exd5 Cxd5 perde per 6.Cxf7 Rxf7 7.Df3+. La mossa giusta è 5…Ca5, che scaccia l’alfiere e tiene tutto.',
    },
    ecossaise: {
      nom: 'Partita Scozzese',
      alias: 'scozzese, partita scozzese',
      idee: 'Aprire il centro alla terza mossa, prima che il Nero abbia finito di sistemarsi. Niente da memorizzare: i pezzi escono su case ovvie.',
      structure:
        'Il centro si apre subito. I pedoni bianchi e neri si cambiano in d4, e restano due schieramenti con i pezzi liberi.',
      planBlancs:
        'Riprendere in d4 con il cavallo, poi svilupparsi in fretta e occupare le colonne aperte. Le posizioni sono semplici e i tranelli rari.',
      planNoirs:
        '...Ac5 o ...Cf6 per attaccare il cavallo in d4 e ottenere lo stesso sviluppo libero.',
      piege:
        'Dopo 4…Ac5 non giocare Cxc6 in automatico: il Nero riprende con dxc6 e il suo alfiere in c5 diventa fortissimo sulla diagonale.',
    },
    'gambit-roi': {
      nom: 'Gambetto di Re',
      alias: 'gambetto di re',
      idee: 'Dare un pedone per prendere tutto il centro e aprire la colonna f verso il re nero. La più romantica delle aperture e la più rischiosa.',
      structure:
        'Colonna f aperta per il Bianco, un pedone in più per il Nero, e la diagonale e1-h4 pericolosamente scoperta.',
      planBlancs:
        'Cf3, d4, Ac4 e attacco lungo la colonna f prima che il Nero consolidi il pedone in più.',
      planNoirs:
        'Restituire il pedone al momento giusto e puntare il re bianco: la casa g3 e la diagonale verso e1 sono i punti deboli.',
      piege:
        'Dopo 2.f4 exf4 non giocare 3.Cf3 g5 4.h4 senza sapere dove va la tua torre: la colonna h si apre in entrambe le direzioni.',
    },
    petroff: {
      nom: 'Difesa Russa',
      alias: 'difesa russa, russa, petrov, petroff',
      idee: 'Rispondere a un attacco con un attacco simmetrico. L’apertura più solida contro 1.e4, e quella che porta a più patte.',
      structure:
        'Spesso un cambio di pedoni centrali e una posizione quasi simmetrica, in cui il minimo vantaggio si gioca su una sola colonna.',
      planBlancs:
        'Cxe5 e poi d4, oppure il tranquillo Cc3. Il vantaggio è minimo e ci vuole tempo per farlo fruttare.',
      planNoirs:
        'Dopo 3.Cxe5, gioca d6 per scacciare il cavallo prima di prendere in e4. Mai 3…Cxe4 subito.',
      piege:
        '3.Cxe5 Cxe4 perde materiale per 4.De2: il cavallo nero è attaccato e la colonna e gli si rivolta contro.',
    },
    philidor: {
      nom: 'Difesa Philidor',
      alias: 'philidor, difesa philidor',
      idee: 'Tenere e5 con un pedone invece che con un pezzo. Solida e volutamente passiva: più avanti servirà un piano attivo.',
      structure:
        'Pedoni neri in e5 e d6 che chiudono l’alfiere in f8. Il Bianco ha più spazio senza dare niente in cambio.',
      planBlancs:
        'd4 per aprire, Cc3, Ac4, e approfittare dello spazio mentre il Nero sistema il suo alfiere.',
      planNoirs:
        'Cf6, Ae7, 0-0, poi cercare ...c6 e ...d5 per liberarsi. Senza quella spinta la posizione resta stretta.',
      piege:
        'Il matto di Légal: dopo 3…d6 4.Ac4 Ag4 5.h3 Ah5, prendere il cavallo in f3 regala matto in tre. Non inchiodare un cavallo che non puoi trattenere.',
    },
    sicilienne: {
      nom: 'Difesa Siciliana',
      alias: 'siciliana, difesa siciliana',
      idee: 'Rifiutare la simmetria fin dalla prima mossa. Il Nero cambia un pedone laterale con uno centrale e ottiene la colonna c.',
      structure:
        'Dopo il cambio in d4, il Bianco ha un pedone in e4 e la colonna d; il Nero la colonna c aperta e la maggioranza al centro.',
      planBlancs:
        'Attacco sull’ala di re: f4, g4, e spesso arrocco lungo per lanciare i pedoni. La corsa è il tema dell’apertura.',
      planNoirs:
        'La colonna c verso il re bianco, la spinta ...b5, e un cavallo in c4 o d4. Conta i tempi prima di difendere.',
      piege:
        'Non prendere il pedone b2 con la donna senza contare: spesso resta intrappolata, e il Bianco ottiene l’attacco per un pedone.',
    },
    najdorf: {
      nom: 'Siciliana Najdorf',
      alias: 'najdorf',
      idee: 'La mossa a6 prima di tutto: toglie la casa b5 ai pezzi bianchi e prepara ...b5 e ...e5 senza concessioni.',
      structure:
        'Un centro aperto, pedoni neri in d6 ed e6 o e5, e un buco permanente in d5 a cui il Bianco punta.',
      planBlancs:
        'Ae3, f3, Dd2, arrocco lungo, poi g4 e h4. Oppure il classico Ag5, che attacca subito.',
      planNoirs:
        '...e5 o ...e6, ...b5, e il contrattacco lungo la colonna c. La casa d5 si difende con i pezzi, non con i pedoni.',
      piege:
        'L’Attacco Inglese arriva in fretta: se lasci arrivare g4 e h4 senza fare niente, il tuo re arroccato cade in dieci mosse.',
    },
    francaise: {
      nom: 'Difesa Francese',
      alias: 'francese, difesa francese',
      idee: 'Preparare ...d5 per colpire e4 alla mossa dopo, accettando un difetto noto: l’alfiere in c8 resta chiuso a lungo.',
      structure:
        'Una catena di pedoni e6-d5 contro e4-d4, spesso bloccata dopo e5. Il Bianco ha spazio sull’ala di re, il Nero la colonna c e la base d4 da attaccare.',
      planBlancs: 'e5 per chiudere, poi attacco al re: f4, Cf3, e i pezzi verso h5 e g5.',
      planNoirs:
        'Colpire la base della catena con ...c5, e trovare una casa per l’alfiere in c8: b7 dopo ...b6, oppure a6.',
      piege:
        'Dopo 2.d4 d5 3.Cc3 Cf6 4.e5 non lasciare il cavallo in f6 senza case: finisce in d7 e il gioco nero soffoca.',
    },
    'caro-kann': {
      nom: 'Difesa Caro-Kann',
      alias: 'caro-kann, caro kann, difesa caro-kann',
      idee: 'La Francese senza il suo difetto: si prepara ...d5 con il pedone c6 invece di e6, e l’alfiere in c8 conserva la sua diagonale.',
      structure:
        'Spesso un pedone nero in d5 cambiato con e4, una struttura sana e senza debolezze. I finali sono buoni per il Nero.',
      planBlancs:
        'La Spinta è e5 e l’avanzata c4; il Cambio è exd5 e una battaglia per lo spazio. In ogni caso, gioca in fretta per non far consolidare il Nero.',
      planNoirs:
        'Portare l’alfiere da c8 in f5 o g4 prima di giocare e6, svilupparsi con ordine e puntare al finale.',
      piege:
        'Dopo 2.d4 d5 3.exd5 cxd5 4.Ad3 non rispondere Ag4: f3 scaccia l’alfiere e perdi il tempo appena guadagnato.',
    },
    scandinave: {
      nom: 'Difesa Scandinava',
      alias: 'scandinava, difesa scandinava',
      idee: 'Cambiare subito il pedone centrale, al prezzo di un’uscita precoce della donna che si accetta. La difesa più semplice da imparare contro 1.e4.',
      structure:
        'Un pedone bianco in d4, nessun pedone nero al centro, e una donna nera attiva in a5 o d6.',
      planBlancs:
        'Cc3 per guadagnare un tempo sulla donna, poi d4, Cf3, Ac4 e arrocco: lo sviluppo più rapido è tutto il vantaggio.',
      planNoirs:
        'La donna in a5 o d6, dove smettono di inseguirla, poi Cf6, c6, Af5, e6 e arrocco. Il piano è lo stesso in ogni partita.',
      piege:
        'Riportare la donna in d8 dopo 3.Cc3 regala due tempi. E se la donna va in a5, attenzione ad Ad2 seguito da Cd5.',
    },
    pirc: {
      nom: 'Difesa Pirc',
      alias: 'pirc, difesa pirc',
      idee: 'Lasciare tutto il centro al Bianco, poi colpirlo con ...e5 o ...c5 quando è troppo grande per essere tenuto.',
      structure:
        'Un grande centro bianco in e4-d4, un alfiere nero in g7 sulla grande diagonale, e un re nero solido.',
      planBlancs:
        'f4 e l’Attacco Austriaco, oppure il tranquillo Ae2 e 0-0. Tenere il centro è l’unico obbligo.',
      planNoirs:
        'Ag7, 0-0, poi ...c5 o ...e5 secondo ciò che ha giocato il Bianco. L’alfiere in g7 deve finire per vedere d4.',
      piege:
        'Se dimentichi di colpire il centro, il Bianco gioca e5 e il tuo alfiere in g7 fissa il proprio cavallo fino alla fine.',
    },
    alekhine: {
      nom: 'Difesa Alekhine',
      alias: 'alekhine, difesa alekhine',
      idee: 'Provocare e5 per far fare al pedone bianco un’avanzata che dovrà difendere, poi infastidirlo con ...d6.',
      structure:
        'Pedoni bianchi molto avanzati, spesso e5 e d4 o anche c4: tanto spazio, e altrettanti punti da tenere.',
      planBlancs:
        'I Quattro Pedoni, e5, d4, c4 e f4, se ti piace il rischio; altrimenti Cf3, Ae2 e una partita tranquilla di spazio.',
      planNoirs:
        '...d6 per attaccare e5, cambiare, e sfruttare le case che i pedoni bianchi si sono lasciati alle spalle.',
      piege:
        'All’inizio il cavallo nero viene scacciato tre volte di fila: conta bene le sue case di ritirata prima di impegnarlo.',
    },
    'gambit-dame': {
      nom: 'Gambetto di Donna',
      alias: 'gambetto di donna',
      idee: 'Non è un vero gambetto: se il Nero prende in c4, il Bianco recupera il pedone quando vuole con e3 o Da4.',
      structure:
        'Tensione al centro tra c4 e d5. Tutto dipende da chi prende per primo, e con che cosa.',
      planBlancs:
        'Cc3, Cf3, Ag5, e3: ti sviluppi, mantieni la tensione, e l’attacco di minoranza sull’ala di donna arriva dopo.',
      planNoirs:
        'Tenere d5 con e6 o c6, oppure prendere in c4 e restituire il centro in cambio di sviluppo.',
      piege:
        'Il tranello dell’Elefante: dopo Ag5 Cbd7, prendere Cxd5 perde un pezzo per Cxd5 Axd8 Ab4+. Non prendere un pedone «inchiodato» che non lo è.',
    },
    'gambit-dame-accepte': {
      nom: 'Gambetto di Donna accettato',
      alias: 'gambetto di donna accettato',
      idee: 'Restituire subito il centro per guadagnare tempo e piazzare i pezzi. Il Nero non terrà il pedone, e non è questo il punto.',
      structure:
        'Pedoni bianchi in e3-d4 contro un pedone nero da qualche parte sulla colonna c; il Bianco ha un centro mobile, il Nero la colonna c.',
      planBlancs:
        'e3 o e4, riprendere in c4, e spingere d4-d5 al momento giusto. Il pedone isolato che ne nasce è un’arma, non un difetto.',
      planNoirs:
        '...e6, ...c5 e ...Cc6 per attaccare d4. L’alfiere in c8 esce prima di restare chiuso.',
      piege:
        'Non cercare di tenere il pedone c4 con ...b5: il Bianco gioca a4 e la tua struttura sull’ala di donna crolla.',
    },
    slave: {
      nom: 'Difesa Slava',
      alias: 'slava, difesa slava',
      idee: 'Difendere d5 con c6 invece che con e6: l’alfiere in c8 conserva la sua uscita, ed è tutta qui la differenza con il normale Gambetto di Donna.',
      structure:
        'Pedoni molto solidi in c6 e d5. Il Nero non ha debolezze, e nemmeno gioco finché non arriva ...dxc4 o ...e6.',
      planBlancs: 'Cf3, Cc3, e3, poi Ad3 e 0-0; dopo si cerca e4 per aprire il centro.',
      planNoirs:
        '...dxc4 seguito da ...Af5 o ...b5, oppure il piano lento ...e6, ...Cbd7 e ...dxc4 più tardi.',
      piege:
        'Il tranello del Cambio: dopo 3…c6 4.cxd5 cxd5 la posizione è perfettamente simmetrica e non dà niente al Bianco. Fai quel cambio solo se vuoi la patta.',
    },
    londres: {
      nom: 'Sistema Londra',
      alias: 'sistema londra, londra',
      idee: 'Far uscire l’alfiere prima di giocare e3, per non chiuderlo. Un sistema: le stesse sei mosse qualunque cosa giochi il Nero.',
      structure:
        'Pedoni bianchi in d4 ed e3, un pedone nero in d5, un centro chiuso. La partita si gioca sulla casa e5 e sull’ala di re.',
      planBlancs:
        'e3, Ad3, Cbd2, c3, poi Ce5 e un attacco lento al re nero. Niente da memorizzare, tutto da capire.',
      planNoirs:
        'Contendere e5 con ...Cbd7 e ...c5, oppure cambiare l’alfiere in f4 con ...Ad6. Senza quell’alfiere il sistema perde mordente.',
      piege:
        'Non giocare Ad3 prima che sia uscito l’alfiere in c8: il Nero risponde Af5 e cambia il tuo miglior attaccante.',
    },
    'nimzo-indienne': {
      nom: 'Difesa Nimzo-Indiana',
      alias: 'nimzo-indiana, nimzoindiana, difesa nimzo-indiana, nimzo',
      idee: 'Inchiodare il cavallo in c3 per impedire e4. Il Nero cambia un alfiere con un cavallo e ottiene il controllo delle case chiare.',
      structure:
        'Spesso pedoni bianchi doppiati sulla colonna c dopo ...Axc3: una debolezza contro la coppia degli alfieri. Tutta la partita nasce da quel cambio.',
      planBlancs:
        'a3 per forzare il cambio, o Dc2 per evitarlo. Poi e4 a ogni costo, e la coppia degli alfieri in posizione aperta.',
      planNoirs:
        'Impedire e4 il più a lungo possibile, fissare i pedoni doppiati sulla colonna c e giocare ...c5, ...d6, ...Cc6.',
      piege:
        'Non regalare l’alfiere in b4: se se ne va senza aver provocato a3 o doppiato i pedoni, il Nero ha perso la coppia per niente.',
    },
    'est-indienne': {
      nom: 'Difesa Est-Indiana',
      alias: 'est-indiana, difesa est-indiana',
      idee: 'Lasciare al Bianco tutto il centro, arroccare dietro all’alfiere in g7, poi far saltare tutto con ...e5.',
      structure:
        'Un grande centro bianco, una catena di pedoni, e una battaglia di ali: il Bianco su quella di donna, il Nero su quella di re.',
      planBlancs:
        'e4, Ae2, 0-0, poi d5 e la spinta c5 sull’ala di donna. Tieni il centro e non preoccuparti troppo presto dell’attacco nero.',
      planNoirs:
        '...e5, poi ...f5, ...g4 e i pedoni contro il re bianco. L’apertura più tagliente che ci sia contro 1.d4.',
      piege:
        'Se il centro si chiude con d5 e non hai giocato ...f5, il tuo attacco è senza munizioni: la corsa è persa prima di cominciare.',
    },
    grunfeld: {
      nom: 'Difesa Grünfeld',
      alias: 'grünfeld, grunfeld, difesa grünfeld',
      idee: 'Colpire il centro ancora prima di arroccare. Il Nero cede il centro per attaccarlo con i pezzi: l’apertura ipermoderna per eccellenza.',
      structure:
        'Un grande centro di pedoni bianchi in c3-d4-e4 contro un alfiere in g7 e il pedone ...c5. Tutto dipende da quanto è solido quel centro.',
      planBlancs:
        'Costruire e4-d4-c3 e avanzare: se il centro regge, schiaccia. Ae3, Cf3, Ae2, 0-0.',
      planNoirs:
        '...Ag7, ...c5, ...Cc6 e pressione su d4. L’alfiere in g7 è il pezzo attorno a cui gira tutta la partita.',
      piege:
        'Non prendere troppo presto il pedone d4 con la donna: il Bianco guadagna due tempi e il tuo re non ha ancora arroccato.',
    },
    catalane: {
      nom: 'Partita Catalana',
      alias: 'catalana, partita catalana',
      idee: 'Un alfiere in g2 che guarda d5 attraverso tutta la scacchiera. Una pressione lenta, senza rischi, e molto difficile da affrontare senza un piano.',
      structure:
        'Un pedone bianco in d4, un pedone nero in d5 spesso cambiato in c4, e una grande diagonale bianca aperta.',
      planBlancs:
        'Ag2, 0-0, Dc2 o Da4 per recuperare c4, poi e4 o pressione lungo la colonna c e contro d5.',
      planNoirs:
        'Tenere c4 con ...b5 e ...Ab7, oppure restituire il pedone e giocare ...c5 per aprire la diagonale del proprio alfiere.',
      piege:
        'Restituire il pedone c4 senza ottenere ...c5 in cambio lascia il Nero senza alcun gioco per venti mosse.',
    },
    hollandaise: {
      nom: 'Difesa Olandese',
      alias: 'olandese, difesa olandese',
      idee: 'Giocare per ...e5 fin dalla prima mossa e ottenere un attacco sull’ala di re. Il prezzo è noto: la casa e6 e la diagonale verso il re sono indebolite.',
      structure:
        'Pedoni neri in f5 ed e6 o g6, un centro chiuso, e una colonna f che serve a entrambi.',
      planBlancs:
        'g3 e Ag2 per sfruttare le case chiare, oppure il Gambetto Staunton e4 per aprire subito.',
      planNoirs:
        '...Cf6, ...e6, ...Ae7, 0-0, poi ...De8 e ...e5. La spinta e5 è la ragione d’essere dell’apertura.',
      piege:
        'Attenzione a Dh5+ e all’alfiere in g5 nelle prime mosse: il buco in e6 e la diagonale h5-e8 sono il difetto della prima mossa.',
    },
    anglaise: {
      nom: 'Partita Inglese',
      alias: 'inglese, partita inglese',
      idee: 'Una Siciliana a colori invertiti, con un tempo in più. Si mette d5 sotto controllo senza impegnare un solo pedone centrale.',
      structure:
        'Molto variabile: traspone in quasi tutto. È la sua forza, e il motivo per cui si gioca per sistema più che per teoria.',
      planBlancs:
        'Cc3, g3, Ag2, Cf3, 0-0, poi la spinta d4 o b4 secondo ciò che ha costruito il Nero.',
      planNoirs:
        '...e5 per la simmetria, ...Cf6 e ...e6 per trasporre nel Gambetto di Donna, o ...c5 per una battaglia sull’ala di donna.',
      piege:
        'Non giocare d4 troppo presto: trasporre nel Gambetto di Donna annulla il senso dell’apertura e ti porta nella teoria che l’Inglese evitava.',
    },
    reti: {
      nom: 'Partita Réti',
      alias: 'réti, reti, partita réti',
      idee: 'Attaccare il pedone d5 a distanza, senza mettere un solo pedone al centro. Il centro si prende con i pezzi, non con i pedoni.',
      structure:
        'Nessun pedone bianco al centro all’inizio, un alfiere in g2, e una pressione duratura su d5 e c6.',
      planBlancs:
        'g3, Ag2, 0-0, b3 e Ab2: due alfieri sulle grandi diagonali, poi d4 o e4 quando la posizione è matura.',
      planNoirs:
        'Tenere d5 con ...c6 e ...e6, oppure prendere in c4 e giocare ...Af5 per far uscire l’alfiere prima di chiudere.',
      piege:
        'Prendere in c4 e cercare di tenere il pedone costa l’ala di donna: il Bianco gioca a4 e la struttura nera si sfalda.',
    },
  },

  lecons: {
    bases: {
      title: 'Le basi',
      description:
        "La scacchiera, i sei pezzi, le tre regole speciali. In un'ora saprai giocare una partita intera senza chiederti mai se una mossa è permessa.",
      echiquier: {
        title: 'La scacchiera e le sue case',
        summary: 'Sessantaquattro case, e un nome per ciascuna. È la lingua del gioco.',
        e1: {
          say: 'Questa è una scacchiera. Sessantaquattro case, otto colonne e otto traverse. Una regola prima di tutto: la casa in basso a destra deve essere sempre chiara.',
        },
        e2: {
          say: 'Le colonne hanno una lettera, dalla a alla h, partendo da sinistra. Le traverse hanno un numero, da 1 a 8, partendo dal basso.',
        },
        e3: {
          say: 'Così ogni casa ha un nome: la lettera della colonna, poi il numero della traversa. Questa è e4, nel cuore della scacchiera.',
        },
        e4: {
          say: 'Queste quattro case centrali — d4, d5, e4, e5 — sono le più importanti della scacchiera. Un pezzo al centro controlla molte più case di un pezzo in un angolo. Ricordalo: è la prima regola della strategia.',
        },
        e5: {
          say: 'Questa è la posizione iniziale. Il Bianco in basso, il Nero in alto. Un trucco per non sbagliare mai: la donna va sulla casa del suo colore. Donna bianca su casa chiara, donna nera su casa scura.',
        },
      },
      tour: {
        title: 'La torre',
        summary: 'Va in linea retta, lontano quanto vuole. La più semplice, e temibile.',
        e1: {
          say: 'La torre si muove in linea retta: lungo la colonna o lungo la traversa. Lontano quanto vuole, finché la strada è libera.',
        },
        e2: {
          say: 'Tocca a te. Porta la torre in cima alla sua colonna, in d8.',
          instruction: 'Gioca la torre in d8',
          hint: "Prendi la torre e falla scorrere verso l'alto, fino a d8.",
        },
        e3: {
          say: 'La torre non salta mai un pezzo. Qui il pedone nero in g4 le sbarra la strada: può arrivare fino a g4 per catturarlo, ma non oltre.',
        },
        e4: {
          say: 'Cattura quel pedone. Per prendere un pezzo basta mettere il tuo al suo posto.',
          instruction: 'Cattura il pedone in g4',
          hint: 'Fai scorrere la torre da d4 a g4, sul pedone.',
        },
        e5: {
          say: 'Ecco. La torre vale cinque pedoni: è un pezzo pesante, prezioso. Diventa fortissima quando le colonne si aprono, nel finale.',
        },
      },
      fou: {
        title: "L'alfiere",
        summary: 'Corre sulle diagonali, e per tutta la vita resta su case di un solo colore.',
        e1: {
          say: "L'alfiere si muove sulle diagonali, lontano quanto vuole. Neanche lui salta nulla.",
        },
        e2: {
          say: 'Guarda bene: questo alfiere è su una casa scura, e tutte le case che può raggiungere sono scure. Un alfiere non cambia mai colore di casa. Nemmeno una volta in tutta la partita.',
        },
        e3: {
          say: 'Per questo si parla di coppia degli alfieri: con tutti e due copri ogni casa della scacchiera. Con uno solo, metà ti sfugge per sempre.',
        },
        e4: {
          say: 'Tocca a te. Cattura il pedone nero in f6.',
          instruction: 'Cattura il pedone in f6',
          hint: 'Segui la diagonale in alto a destra: d4, e5, f6.',
        },
        e5: {
          say: "L'alfiere vale circa tre pedoni, come il cavallo. In una posizione aperta, con pochi pedoni al centro, è spesso il più forte dei due.",
        },
      },
      dame: {
        title: 'La donna',
        summary: 'Torre e alfiere insieme. Il pezzo più potente, e quindi il più fragile.',
        e1: {
          say: 'La donna unisce torre e alfiere: linee rette e diagonali, lontano quanto vuole. Dal centro controlla ventisette case.',
        },
        e2: {
          say: "Vale nove pedoni. È tantissimo, ed è proprio questo il problema: qualsiasi pezzo nemico può prenderla, e la partita è persa all'istante. Di una donna bisogna avere cura.",
        },
        e3: {
          say: 'Quella torre nera in d8 non è difesa da nessuno, ed è sulla colonna della tua donna. Prendila.',
          instruction: 'Cattura la torre in d8',
          hint: 'La donna sale dritta lungo la colonna d.',
        },
        e4: {
          say: "Un errore molto comune all'inizio: portare fuori la donna nelle prime mosse. Allora viene inseguita da pezzi nemici che valgono meno, e perdi tempo a salvarla. Falla uscire tardi.",
        },
      },
      cavalier: {
        title: 'Il cavallo',
        summary: "L'unico che salta. Sconcertante all'inizio, temibile una volta domato.",
        e1: {
          say: 'Il cavallo si muove a L: due case in una direzione, poi una ad angolo retto. Da d4 può raggiungere otto case.',
        },
        e2: {
          say: 'Il trucco per non sbagliare mai: il cavallo cambia sempre colore di casa. Da una scura va a una chiara, e viceversa. Sempre.',
        },
        e3: {
          say: "E soprattutto: è l'unico pezzo che salta gli altri. Qui il cavallo è completamente circondato, eppure può uscire. Guarda.",
        },
        e4: {
          say: 'Tocca a te. Fallo uscire da quel muro: gioca il cavallo in c6, sopra i pedoni.',
          instruction: 'Gioca il cavallo in c6',
          hint: 'Due case in su, una a sinistra. Il cavallo passa sopra a tutto.',
        },
        e5: {
          say: 'Il cavallo vale tre pedoni. È eccellente nelle posizioni chiuse, piene di pedoni, dove alfieri e torri soffocano.',
        },
      },
      pion: {
        title: 'Il pedone',
        summary: 'Avanza dritto ma cattura in diagonale. E non torna mai indietro.',
        e1: {
          say: "Il pedone è il pezzo più strano. Avanza di una casa, dritto, e mai all'indietro. Un pedone avanzato non torna.",
        },
        e2: {
          say: "Un'eccezione: dalla casa di partenza può avanzare di due case in una volta. Solo una volta, alla sua prima mossa.",
        },
        e3: {
          say: 'Avanza il pedone di due case, in d4.',
          instruction: 'Gioca il pedone in d4',
          hint: 'Prendi il pedone e mettilo due case più su.',
        },
        e4: {
          say: "Ecco cosa sconcerta tutti all'inizio: il pedone avanza dritto, ma cattura **in diagonale**. Questi due pedoni neri sono alla sua portata.",
        },
        e5: {
          say: 'Guarda: il pedone bianco in d2 può catturare in c3 o in e3, ma non può catturare un pezzo che gli sta proprio davanti in d3. Quel pezzo lo bloccherebbe e basta.',
        },
        e6: {
          say: 'Cattura uno dei due pedoni.',
          instruction: 'Cattura un pedone in diagonale',
          hint: 'Il pedone prende in diagonale, di una sola casa.',
        },
        e7: {
          say: "Il pedone vale uno. È l'unità di misura di tutto il gioco. Ma un pedone che arriva in fondo alla scacchiera diventa donna: ci torneremo fra due lezioni.",
        },
      },
      roi: {
        title: 'Il re',
        summary: 'Si muove di una sola casa, ma tutta la partita gira intorno a lui.',
        e1: {
          say: 'Il re si muove di una sola casa, ma in tutte le direzioni. Otto case possibili dal centro.',
        },
        e2: {
          say: "Il re non viene mai catturato. Quando è attaccato si dice che è sotto scacco, e bisogna rimediare. Tre modi: spostare il re, catturare l'attaccante o mettere un pezzo in mezzo.",
        },
        e3: {
          say: "Se nessuna di queste tre risposte esiste, è scacco matto: la partita è finita. È l'unico scopo del gioco.",
        },
        e4: {
          say: "Un'ultima regola: due re non possono mai toccarsi. Tra loro deve esserci sempre almeno una casa, altrimenti si darebbero scacco a vicenda.",
        },
      },
      roque: {
        title: "L'arrocco",
        summary: "Due pezzi che si muovono in una mossa: l'unica così in tutto il gioco.",
        e1: {
          say: "L'arrocco mette il re al sicuro. È l'unica mossa in cui due pezzi si muovono insieme: il re e una torre.",
        },
        e2: {
          say: 'Arrocco corto: il re fa due passi verso la torre, e la torre lo scavalca per fermarsi proprio accanto a lui. Guarda.',
        },
        e3: {
          say: 'Arrocca corto. Prendi il re e portalo in g1: la torre lo seguirà da sola.',
          instruction: 'Arrocca corto',
          hint: 'Prendi il re in e1 e mettilo in g1.',
        },
        e4: {
          say: 'Perfetto. Ora il tuo re è dietro tre pedoni intatti, e la torre è uscita dal suo angolo. Due problemi risolti in una mossa.',
        },
        e5: {
          say: 'Quattro condizioni per arroccare. Il re non si è mai mosso. La torre in questione non si è mai mossa. Le case tra loro sono vuote. E il re non è sotto scacco, non attraversa una casa attaccata e non arriva su una casa attaccata.',
        },
        e6: {
          say: "C'è anche l'arrocco lungo: il re va in c1, la torre da a1 arriva in d1. Lascia il re un po' meno protetto, ma attiva prima la torre.",
        },
      },
      'regles-speciales': {
        title: 'En passant e promozione',
        summary: 'Le due regole che nessuno indovina da solo.',
        e1: {
          say: 'La presa en passant. Il pedone nero è appena avanzato di due case in una volta, passando accanto al tuo. La regola dice che puoi catturarlo come se fosse avanzato di una sola.',
        },
        e2: {
          say: 'Così il tuo pedone in e5 cattura in d6, e il pedone nero sparisce da d5. Prova.',
          instruction: 'Cattura en passant: gioca il pedone in d6',
          hint: 'Metti il tuo pedone da e5 in d6, proprio dietro il pedone nero.',
        },
        e3: {
          say: "Attenzione: questa presa è possibile solo **subito**. Se giochi altro, l'occasione è persa per sempre.",
        },
        e4: {
          say: "Ora la promozione. Un pedone che arriva all'ultima traversa si trasforma. Scegli tu: donna, torre, alfiere o cavallo.",
        },
        e5: {
          say: 'Avanza il pedone in d8 e prendi una donna: è la scelta in più del novantanove per cento dei casi.',
          instruction: 'Promuovi il pedone a donna',
          hint: 'Avanza il pedone di una casa, poi scegli la donna nel menu.',
        },
        e6: {
          say: 'Un pedone che vale uno diventa un pezzo che vale nove. Per questo nel finale ogni pedone conta tantissimo: è una futura donna.',
        },
      },
      'echec-mat-pat': {
        title: 'Scacco, matto e stallo',
        summary: 'Come si vince, e come si manca la vittoria per un soffio.',
        e1: {
          say: 'Una torre sulla colonna del re nemico: è uno scacco. Il re nero è attaccato e deve reagire.',
        },
        e2: {
          say: "Con due torri puoi forzare il matto. Ecco la tecnica della scala: quella in h7 taglia già la settima traversa, resta solo da dare scacco sull'ultima.",
        },
        e3: {
          say: "Gioca la torre in a8: dà scacco sull'ultima traversa, e l'altra torre impedisce al re di scendere.",
          instruction: 'Gioca la torre in a8',
          hint: 'La torre in a1 sale in cima alla sua colonna.',
        },
        e4: {
          say: "Scacco matto. Il re nero è attaccato, non può fuggire sulla settima traversa perché l'altra torre la controlla, e non ha nulla da catturare o da interporre. Partita finita.",
        },
        e5: {
          say: 'Ora la trappola che fa infuriare chi comincia: lo stallo. Qui tocca al Nero. Il suo re **non** è sotto scacco. Ma tutte le case intorno a lui sono controllate, e non ha altri pezzi.',
        },
        e6: {
          say: "Nessuna mossa legale e nessuno scacco: è stallo, e la partita è patta. Il Bianco aveva una donna intera in più e non ha vinto niente. Ricordalo bene: quando all'altro non resta quasi nulla, lasciagli sempre una casa.",
        },
      },
      valeurs: {
        title: 'Quanto vale ogni pezzo',
        summary: 'Una scala semplice che ti dirà, a ogni cambio, se ci guadagni.',
        e1: {
          say: "La scala universale. Il pedone vale uno. Il cavallo e l'alfiere valgono tre. La torre vale cinque. La donna vale nove. Il re non ha valore: sta sopra a tutto e non si cambia mai.",
        },
        e2: {
          say: 'A cosa serve? A decidere in un secondo se un cambio è buono. Dare un cavallo per una torre è tre contro cinque: eccellente. Si chiama guadagnare la qualità.',
        },
        e3: {
          say: 'Ma questi numeri sono solo un punto di partenza. Un cavallo ben piazzato al centro vale più di una torre bloccata in un angolo. E se puoi dare matto, il materiale non conta più.',
        },
        e4: {
          say: "Un esempio: il Bianco ha appena dato un alfiere, tre punti, per un solo pedone. A prima vista è assurdo. Ma il re nero viene trascinato fuori dal suo riparo, e l'attacco che segue vale molto più di tre punti.",
        },
        e5: {
          say: 'È tutta qui la bellezza del gioco: il materiale è una bussola, non una legge. Imparerai quando seguirla e quando tradirla.',
        },
      },
    },
    mats: {
      title: 'Saper dare matto',
      description:
        'Guadagnare una donna non serve a nulla se non sai concludere. Le cinque tecniche che chiudono una partita, dal matto del corridoio ai due alfieri.',
      'mat-couloir': {
        title: 'Il matto del corridoio',
        summary: 'Il matto più frequente di tutti. E quello in cui è più facile cadere.',
        e1: {
          say: 'Guarda il re nero. Ha arroccato, è ben riparato… solo che i suoi stessi pedoni gli chiudono ogni uscita. È chiuso sulla sua ultima traversa.',
        },
        e2: {
          say: 'Una torre che arriva su quella traversa dà matto subito. Vai.',
          instruction: 'Trova il matto in una mossa',
          hint: 'La torre va in cima alla sua colonna.',
        },
        e3: {
          say: 'Scacco matto. Il re non può salire, è già in cima, e non può scendere, i suoi pedoni occupano le case. Si chiama matto del corridoio.',
        },
        e4: {
          say: 'Il rimedio costa una mossa: spingere un pedone per aprire una casa di fuga. Qui il Nero ha giocato h6, e ora il suo re può scappare in h7.',
        },
        e5: {
          say: "Fanne un'abitudine appena le tue torri lasciano la prima traversa: dai aria al tuo re. Ti salverà partite che avevi già vinto.",
        },
      },
      'mat-escalier': {
        title: 'Il matto della scala',
        summary: 'Due torri, nessun calcolo: la tecnica si ripete fino al matto.',
        e1: {
          say: "Due torri bastano per dare matto a un re solo, anche senza l'aiuto del tuo. Il principio: una torre respinge il re, l'altra gli impedisce di tornare.",
        },
        e2: {
          say: 'Comincia dando scacco con la torre in a2, sulla settima traversa. Il re nero dovrà salire.',
          instruction: 'Gioca la torre in a7',
          hint: 'La torre in a2 sale in a7.',
        },
        e3: {
          say: "Il re nero può solo salire sull'ottava traversa. La torre in a7 ora gli vieta di ridiscendere.",
        },
        e4: {
          say: "Ora l'altra torre viene a dare scacco sull'ottava traversa. È matto.",
          instruction: 'Gioca la torre in b8',
          hint: 'La torre in b1 sale fino in cima.',
        },
        e5: {
          say: "Ecco la scala: le torri salgono un gradino a turno, il re arretra e finisce all'angolo. Nessun calcolo, solo il metodo. Quando il re si avvicina a una torre, la mandi all'altro capo della sua traversa.",
        },
      },
      'mat-tour-roi': {
        title: 'Matto con re e torre',
        summary:
          'Il finale più frequente. Una torre non dà mai matto da sola: tutto dipende dal re.',
        e1: {
          say: 'Re e torre contro re solo. Una torre non dà mai matto da sola: prova quanto vuoi, ti mancherà sempre una casa. Il lavoro lo fa il tuo re, la torre dà solo il colpo finale.',
        },
        e2: {
          say: 'Il metodo ha tre fasi. La torre taglia una traversa per impedire al re nero di ridiscendere. Il tuo re sale a raggiungerla. E quando i due re sono faccia a faccia, la torre dà matto.',
        },
        e3: {
          say: "Ecco la posizione da riconoscere, ed è l'unica da ricordare. I due re sono faccia a faccia, con una casa in mezzo. Il tuo re da solo vieta le tre case che ha davanti: d7, e7 e f7. Al re nero restano solo d8 e f8, sulla sua traversa.",
        },
        e4: {
          say: "E una torre prende un'intera traversa in una mossa. Vai.",
          instruction: 'Trova il matto in una mossa',
          hint: 'La torre va in cima alla sua colonna, il più lontano possibile dal re nero.',
        },
        e5: {
          say: 'Scacco matto. La torre controlla d8, e8 e f8; il tuo re controlla d7, e7 e f7. Sei case in due, e non ne serve una di più.',
        },
        e6: {
          say: 'Il primo errore, e di gran lunga il più comune: dare scacco troppo presto. Qui i re non sono faccia a faccia, sono sfalsati. La torre in h8 darebbe scacco, sì, ma il re nero scapperebbe in c7 e ci sarebbe tutto da rifare.',
        },
        e7: {
          say: 'Quindi non dare quello scacco. Prima porta il re al suo posto, poi dai matto. In questo finale uno scacco che non è matto non ottiene nulla: ridà soltanto la libertà al re nemico.',
        },
        e8: {
          say: 'Il secondo errore, e costa tutta la partita: mettere la torre proprio accanto al re. Guarda. Il re nero non è sotto scacco e non ha mosse. È stallo. Patta, con una torre intera in più.',
        },
        e9: {
          say: "Da qui la regola: la torre dà matto dall'altro lato della scacchiera, mai accanto al re. Lontana è intoccabile e controlla tutta la traversa. Vicina viene mangiata oppure fa patta.",
        },
      },
      'mat-dame-roi': {
        title: 'Matto con la donna',
        summary: 'Il finale più frequente dopo una promozione. Da padroneggiare del tutto.',
        e1: {
          say: 'Re e donna contro re solo. Il metodo: con la donna stringi la gabbia intorno al re nemico, poi avvicini il tuo re per dare il colpo finale.',
        },
        e2: {
          say: "Un trucco per trovare la casa, e il suo nome inganna: **il salto di cavallo**. Qui non c'è nessun cavallo; si intende la **forma del movimento**, la L. Le otto case segnate sono a un salto di cavallo dal re nero. Una donna su una di esse gli toglie quasi tutto senza mai chiuderlo del tutto: è così che si evita lo stallo.",
        },
        e3: {
          say: 'Di queste otto case, la tua donna in d1 ne raggiunge solo quattro: d3, f3, g4 e d7. Scegli **d3**, due case dritto davanti a lei.',
          instruction: 'Gioca la donna in d3',
          hint: 'La donna sale di due case lungo la colonna: da d1 a d3.',
        },
        e4: {
          say: "Guarda il risultato: il re nero aveva otto case, ora ne ha solo tre: e6, f6 e f4. E non è sotto scacco, ma non è stallo. Ripeti l'operazione ogni volta che si muove, e la gabbia si chiude da sola.",
        },
        e5: {
          say: 'Attenzione alla trappola: qui la donna in f2 è attaccata al re nero, ma tocca al Nero e non ha nessuna mossa. Stallo. Patta. Una donna intera in più, e nessuna vittoria.',
        },
        e6: {
          say: "La regola d'oro: non mettere mai la tua donna accanto al re nemico se il tuo re non la difende. Prima avvicinalo, poi dai matto.",
        },
      },
      'mat-deux-fous': {
        title: 'Matto con i due alfieri',
        summary:
          'Due alfieri affiancati formano un muro che nessun re attraversa. Bisogna però vederlo.',
        e1: {
          say: "Due alfieri danno matto a un re solo, e sono l'unica coppia di pezzi leggeri che ci riesce sempre. Il principio: ognuno vede un solo colore di case, ma insieme vedono tutto.",
        },
        e2: {
          say: 'Il matto arriva solo in un angolo o proprio lungo un bordo. Qui il re nero è già in h8, e il tuo re in g6 gli vieta g7 e h7. Gli resta una casa: g8.',
        },
        e3: {
          say: "E quella casa è già sorvegliata dal tuo alfiere in c4, dall'altro capo della diagonale. Così il re nero è chiuso senza essere sotto scacco. Manca solo lo scacco.",
        },
        e4: {
          say: 'Al tuo secondo alfiere, quello campo scuro, basta entrare nella grande diagonale per toccare h8.',
          instruction: "Gioca l'alfiere in c3",
          hint: "L'alfiere in d2 arretra di una casa sulla diagonale, in c3.",
        },
        e5: {
          say: "Scacco matto. Ecco il muro: un alfiere dà scacco su una diagonale, l'altro copre la casa di fuga sulla diagonale vicina, e il tuo re controlla le due case che restano. Tutti e tre i pezzi sono indispensabili.",
        },
        e6: {
          say: "La tecnica in una frase: metti i due alfieri uno accanto all'altro, formano una barriera che il re non può superare, poi spingi la barriera verso un bordo con il tuo re dietro. Non separare mai gli alfieri: il segreto è tutto qui.",
        },
      },
      'mat-etouffe': {
        title: 'Il matto affogato',
        summary:
          'Un cavallo dà matto a un re chiuso dai suoi stessi pezzi. Il più bello del gioco.',
        e1: {
          say: 'Guarda il re nero. Ha arroccato, è al sicuro, ed è chiuso: dalla sua stessa torre in g8 e dai suoi stessi pedoni in g7 e h7. Non ha una sola casa libera.',
        },
        e2: {
          say: "Contro un re così, il cavallo è l'unico pezzo che conta. Una torre o una donna si possono catturare, o fermare mettendo un pezzo in mezzo. Un cavallo no: salta, e il suo scacco non si può mai parare così.",
        },
        e3: {
          say: 'Il cavallo salta in f7. Da lì tocca h8, e niente può prenderlo o mettersi in mezzo.',
          instruction: 'Gioca il cavallo in f7',
          hint: 'Il cavallo in g5 fa una L fino a f7.',
        },
        e4: {
          say: "Scacco matto con un cavallo e nient'altro. Si chiama matto affogato: il re muore soffocato dai suoi stessi difensori.",
        },
        e5: {
          say: 'Ora la versione famosa, alla quale manca una cosa. I pedoni chiudono ancora il re, ma la torre è in f8: la casa g8 è libera. Il cavallo in f7 sarebbe solo uno scacco.',
        },
        e6: {
          say: "Quindi bisogna bloccare g8, e l'unico pezzo che può andarci è la tua donna. La sacrificheremo lì.",
        },
        e7: {
          say: 'La donna va in g8 e si lascia prendere. Non è persa per niente: il tuo cavallo in h6 sorveglia g8, quindi il re non può mangiarla. Può farlo solo la torre.',
          instruction: 'Gioca la donna in g8',
          hint: 'La donna in b3 percorre la diagonale fino a g8.',
        },
        e8: {
          say: 'La torre ha dovuto prendere: era la sua unica mossa legale. E prendendo è finita proprio sulla casa da cui il suo re avrebbe potuto scappare.',
        },
        e9: {
          say: "La gabbia l'ha chiusa il Nero stesso. Concludi.",
          instruction: 'Trova il matto',
          hint: 'Il cavallo in h6 salta in f7.',
        },
        e10: {
          say: 'Una donna per un matto. Si chiama eredità di Philidor, ed è la combinazione più antica registrata nel gioco. Il riflesso da tenere: appena un re nemico ha arroccato e non ha casa di fuga, cerca un cavallo.',
        },
      },
    },
    'mats-ouverture': {
      title: 'I matti d’apertura',
      description:
        'I matti che arrivano nelle prime dieci mosse. Ognuno con le sue varianti: la linea che dà matto, le risposte che la confutano e il prezzo che paghi se ci hai provato per niente.',
      'mat-imbecile': {
        title: 'Il matto dell’imbecille',
        summary: 'Due mosse. Il matto più veloce che esista, e quello che bisogna saper evitare.',
        opening: 'Apertura Barnes',
        risk: 'Niente',
        theme: 'La diagonale e1-h4',
        caution:
          'Nessuno te lo regalerà mai: servono due mosse assurde di fila. Questa lezione serve a non subirlo mai, non a provarci.',
        e1: {
          say: 'Il matto più veloce del gioco richiede due mosse. Probabilmente non lo darai mai, perché serve la collaborazione dell’altra parte, ma ti insegna la diagonale più pericolosa della scacchiera.',
        },
        e2: {
          say: 'Il Bianco ha spinto il pedone f. Guarda che cosa ha appena aperto: una diagonale che parte da h4 e corre dritta verso il suo re, passando per g3 e f2.',
        },
        e3: {
          say: 'Hai il Nero. Rispondi e5, una mossa normalissima: occupa il centro e libera la tua donna proprio su quella diagonale.',
          instruction: 'Gioca il pedone in e5',
          hint: 'Il pedone in e7 avanza di due case.',
        },
        e4: {
          say: 'E il Bianco spinge il pedone g. È la seconda mossa fatale: g3 non è più difesa da nessuno, f2 è vuota, e la diagonale è spalancata da h4 fino al re bianco.',
        },
        e5: {
          say: 'Tocca a te. La tua donna deve solo scendere lungo la diagonale.',
          instruction: 'Trova il matto',
          hint: 'La donna in d8 scende lungo la diagonale: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Scacco matto in due mosse. Il re bianco è attaccato e non può fare nulla: f2 è l’unica casa libera intorno a lui, e la tua donna la controlla. Niente può interporsi in g3 o f2, e niente raggiunge la tua donna.',
        },
        e7: {
          say: 'Le varianti non cambiano nulla. f3 e poi g4, f4 e poi g4, oppure g4 e poi f3: il matto è lo stesso. Quello che conta non è l’ordine delle mosse ma il risultato: pedoni f e g avanzati, e nessuno più sulla diagonale del re.',
        },
        e8: {
          say: 'Ora gira la scacchiera, perché è lì che la lezione rende. Hai il Bianco, e il Nero ha appena giocato f6 e poi g5. Ha fatto esattamente lo stesso errore, una mossa più tardi.',
        },
        e9: {
          say: 'Punisci l’errore.',
          instruction: 'Trova il matto',
          hint: 'La donna in d1 scende lungo la diagonale fino a h5.',
        },
        e10: {
          say: 'Ecco la vera lezione, e sta in una frase: non spingere mai insieme i pedoni f e g prima di arroccare. Sono loro a proteggere il tuo re, e lo fanno in coppia o non lo fanno affatto.',
        },
      },
      'mat-berger': {
        title: 'Il matto del barbiere',
        summary:
          'Quattro mosse e la partita è finita. Conoscerlo serve soprattutto a non caderci mai.',
        opening: 'Attacco Parham',
        risk: 'La tua donna esce troppo presto',
        theme: 'Matto in f7',
        caution:
          'Far uscire la donna alla seconda mossa è un errore di principio. Contro chi conosce la difesa perdi tempi a ritirarla e giochi una posizione peggiore.',
        e1: {
          say: 'All’inizio della partita una casa è più debole di tutte le altre: f7. Guarda chi la difende. Nessuno, tranne il re.',
        },
        e2: {
          say: 'L’alfiere esce in c4. Da lì guarda f7 lungo la diagonale, da una parte all’altra della scacchiera.',
          instruction: 'Gioca l’alfiere in c4',
          hint: 'L’alfiere in f1 esce lungo la diagonale: e2, d3, c4.',
        },
        e3: {
          say: 'Il Nero ha sviluppato un cavallo, che però non difende f7. Ora porta la donna in h5: anche lei punta f7. Due attaccanti contro un solo difensore.',
          instruction: 'Gioca la donna in h5',
          hint: 'La donna in d1 scende lungo la diagonale fino a h5.',
        },
        e4: {
          say: 'Il Nero fa uscire il secondo cavallo. La mossa sembra naturale, sviluppa un pezzo e attacca la tua donna, e perde la partita alla mossa successiva.',
        },
        e5: {
          say: 'Tocca a te. La donna prende in f7, e l’alfiere la difende.',
          instruction: 'Trova il matto',
          hint: 'La donna in h5 scende a mangiare il pedone in f7.',
        },
        e6: {
          say: 'Scacco matto. Il re non può prendere la donna, la protegge l’alfiere in c4. Non può nemmeno scappare: la donna gli vieta e7 e d7, e i suoi stessi pezzi occupano d8 e f8.',
        },
        e7: {
          say: 'La prima variante, ed è la difesa principale. Invece del cavallo, il Nero spinge il pedone in g6. Scaccia la donna e chiude la sua diagonale in una sola mossa. Il matto non c’è più.',
        },
        e8: {
          say: 'Una seconda difesa, altrettanto buona: la donna nera in e7. Difende f7 una seconda volta, e due attaccanti contro due difensori non ottengono nulla.',
        },
        e9: {
          say: 'Una terza variante, e questa punisce. Se il Nero ha portato subito il cavallo in f6, non giocare assolutamente la donna in h5: quel cavallo controlla h5 e se la mangerebbe.',
        },
        e10: {
          say: 'Ed ecco cosa ti aspetta quando arriva la difesa. La tua donna ha dovuto ritirarsi in f3, ha perso due mosse, il Nero ha sviluppato due cavalli e spinto g6. Sei indietro di tre tempi, con una donna che intralcia il tuo stesso cavallo.',
        },
        e11: {
          say: 'Quindi ricorda entrambi i lati. Se una donna punta la tua casa f7, rispondi g6 o difendi con la donna in e7. E non contare tu su questo matto: appena dall’altra parte lo conoscono, hai solo fatto uscire la donna troppo presto, e passerai la partita a scappare con lei.',
        },
      },
      'mat-shilling': {
        title: 'La trappola dello scellino',
        summary:
          'Il Nero offre un pedone. Chi lo prende subisce matto in sette mosse, per colpa dei propri pezzi.',
        opening: 'Partita Italiana',
        risk: 'Un pedone',
        theme: 'Matto affogato',
        caution:
          'La mossa Cd4 è oggettivamente dubbia. Se il Bianco gioca Cxd4 invece di prendere in e5, hai un pedone in meno per niente.',
        e1: {
          say: 'La Partita Italiana, la più giocata di tutte. Hai il Nero. Questa trappola si vendeva per uno scellino nei caffè scacchistici di Londra: scommettevi quella moneta sulla partita, e la vincevi.',
        },
        e2: {
          say: 'Gioca il cavallo in d4. Sembra perso in mezzo al nulla, ed è tutta lì l’esca: attacca il cavallo in f3 e lascia indifeso il tuo pedone in e5.',
          instruction: 'Gioca il cavallo in d4',
          hint: 'Il cavallo in c6 fa una L fino a d4.',
        },
        e3: {
          say: 'E il Bianco prende il pedone. È la mossa naturale: il pedone è gratis, e il suo cavallo era comunque attaccato. È anche la mossa che perde.',
        },
        e4: {
          say: 'La tua donna esce in g5. Attacca insieme il cavallo in e5 e il pedone in g2, e il Bianco non può difenderli entrambi.',
          instruction: 'Gioca la donna in g5',
          hint: 'La donna in d8 scende lungo la diagonale: e7, f6, g5.',
        },
        e5: {
          say: 'Il Bianco cerca complicazioni: il suo cavallo prende in f7 e attacca la tua donna e la tua torre in una mossa sola. Non salvare né l’una né l’altra.',
        },
        e6: {
          say: 'Prendi il pedone in g2 con la donna. Ora minaccia la torre in h1 e si è installata nel campo bianco.',
          instruction: 'Prendi il pedone in g2',
          hint: 'La donna in g5 percorre tutta la sua colonna fino a g2.',
        },
        e7: {
          say: 'Il Bianco mette la torre in f1, dove il re la difende. Guarda bene la casa che ha appena occupato: f1. Al suo re serviva.',
        },
        e8: {
          say: 'Riprendi il pedone in e4 con scacco. La tua donna atterra sulla colonna del re bianco.',
          instruction: 'Prendi il pedone in e4',
          hint: 'La donna in g2 prende lungo la diagonale: f3, e4.',
        },
        e9: {
          say: 'Il Bianco interpone l’alfiere in e2. E quell’alfiere è inchiodato: sta tra la tua donna e il suo re, e non potrà più muoversi per tutta la partita.',
        },
        e10: {
          say: 'Il tuo cavallo in d4, quello che tutti prendevano per un errore, salta in f3.',
          instruction: 'Gioca il cavallo in f3',
          hint: 'Il cavallo in d4 fa una L fino a f3.',
        },
        e11: {
          say: 'Scacco matto. Conta le case intorno al re bianco: d1 la sua donna, d2 il suo pedone, e2 il suo alfiere, f1 la sua torre, f2 il suo pedone. Tutte occupate dai suoi. E nessuno può prendere il tuo cavallo: l’alfiere in e2 è inchiodato, la torre in f1 è chiusa dal proprio pedone.',
        },
        e12: {
          say: 'È la stessa immagine del matto affogato, vista dall’altra parte: un re ucciso dai propri difensori, con un cavallo. D’ora in poi la riconoscerai in tutti e due i sensi.',
        },
        e13: {
          say: 'E la variante che rifiuta la trappola, da conoscere dall’altra parte: prendere il cavallo invece del pedone. Il Bianco cambia in d4, niente donna in g5, niente matto, ed è il Bianco a stare meglio.',
        },
        e14: {
          say: 'Due regole da portare via. Quando ti offrono un pedone in apertura, chiediti perché prima di prenderlo. E quando sei già nella trappola, restituisci subito materiale, l’alfiere in f7 con scacco, invece di inseguire la donna avversaria.',
        },
      },
      'mat-legal': {
        title: 'Il matto di Légal',
        summary: 'Un pezzo inchiodato può muoversi. Chi lo dimentica perde in sette mosse.',
        opening: 'Difesa Philidor',
        risk: 'La tua donna',
        theme: 'Matto affogato',
        caution:
          'Dai davvero via la donna. Se il Nero rifiuta e ritira l’alfiere, hai sacrificato per niente: controlla che tutti i pezzi del matto siano al loro posto prima di giocare Cxe5.',
        e1: {
          say: 'L’alfiere nero in g4 punta il tuo cavallo in f3, e dietro quel cavallo c’è la tua donna in d1. Quindi il cavallo è inchiodato: se si muove, perdi la donna.',
        },
        e2: {
          say: 'Solo che questa inchiodatura non è assoluta. Dietro non c’è il tuo re, c’è la tua donna: il cavallo ha tutto il diritto di andarsene. L’unica domanda è se vale nove punti.',
        },
        e3: {
          say: 'Il cavallo inchiodato prende il pedone in e5. Nello stesso tempo attacca il cavallo in c6 e apre la diagonale del tuo alfiere verso f7.',
          instruction: 'Prendi il pedone in e5 con il cavallo',
          hint: 'Il cavallo in f3 salta sul pedone in e5.',
        },
        e4: {
          say: 'Il Nero ha preso la donna. Nove punti in più, e la partita persa in due mosse. È tutta qui la trappola: la mossa golosa è quella che perde.',
        },
        e5: {
          say: 'L’alfiere si sacrifica in f7. Il re non può prenderlo, il tuo cavallo in e5 difende la casa.',
          instruction: 'Prendi il pedone in f7 con l’alfiere',
          hint: 'L’alfiere in c4 mangia il pedone in f7.',
        },
        e6: {
          say: 'Il re nero aveva una sola mossa legale. Sale in e7, in mezzo ai propri pezzi, e lì resta chiuso.',
        },
        e7: {
          say: 'Arriva il tuo terzo attaccante. Il cavallo da c3 atterra in d5, e nessuno può scacciarlo.',
          instruction: 'Gioca il cavallo in d5',
          hint: 'Il cavallo in c3 fa una L fino a d5.',
        },
        e8: {
          say: 'Scacco matto, con un alfiere e due cavalli contro una donna. Il re nero è soffocato dai suoi: la sua donna occupa d8, il suo alfiere occupa f8, e i tuoi tre pezzi controllano tutto il resto.',
        },
        e9: {
          say: 'E la variante che salva tutto, l’unica: riprendere il cavallo invece di prendere la donna. Il Nero restituisce il pezzo, tiene il re, e la partita continua più o meno in parità. Bastava rifiutare il regalo.',
        },
        e10: {
          say: 'Due cose da tenere. Quando un pezzo avversario è inchiodato contro qualcosa che non è il re, può muoversi: controlla sempre che cosa minaccia andandosene. E quando ti offrono una donna in apertura, conta i pezzi che guardano il tuo re prima di prenderla.',
        },
      },
    },
    pieges: {
      title: 'Tendere ed evitare trappole',
      description:
        'Quattordici trappole d’apertura, imparate dai due lati: la tendi fino alla vittoria, poi la vedi arrivare e la eviti. Ognuna vive in un’apertura che si gioca davvero, e ogni scheda ti dice quanto costa se non abboccano.',
      'piege-fegatello': {
        title: 'Il Fegatello',
        summary:
          'Due pezzi su f7, un cavallo sacrificato e il re nero allo scoperto alla mossa sette. Poi l’unica mossa che confuta tutto.',
        opening: 'Partita Italiana, Difesa dei Due Cavalli',
        risk: 'Un cavallo',
        theme: 'Re trascinato fuori',
        caution:
          'Dai un pezzo per un attacco, non per materiale. Se il Nero conosce la difesa Ca5, hai semplicemente un pezzo in meno e niente in cambio.',
        e1: {
          say: 'Il Fegatello, come il fegato in padella. Il Bianco dà un cavallo in f7 per trascinare fuori il re nero. Cominciamo tendendola noi.',
        },
        e2: {
          say: 'Pedone di re, come sempre.',
          instruction: 'Gioca e4',
        },
        e3: {
          say: 'Cavallo in f3, che attacca e5.',
          instruction: 'Gioca il cavallo in f3',
        },
        e4: {
          say: 'E l’alfiere in c4. Guarda bene la sua diagonale: finisce in f7.',
          instruction: 'Gioca l’alfiere in c4',
        },
        e5: {
          say: 'Il Nero sviluppa il cavallo e ignora f7. Si può giocare, ma bisogna sapere che cosa arriva.',
        },
        e6: {
          say: 'Cavallo in g5. Ora due pezzi attaccano f7, e f7 è difesa solo dal re.',
          instruction: 'Gioca il cavallo in g5',
        },
        e7: {
          say: 'Il Nero contrattacca al centro. Prendi il pedone.',
          instruction: 'Prendi in d5 con il pedone e',
        },
        e8: {
          say: 'Ecco l’errore. Riprendere in d5 con il cavallo lascia f7 senza difesa sufficiente. Tutta la trappola si regge su quella mossa.',
        },
        e9: {
          say: 'Il cavallo prende f7. Dai un pezzo, e sai perché.',
          instruction: 'Prendi in f7 con il cavallo',
        },
        e10: {
          say: 'Donna in f3. Scacco, e intanto attacca il cavallo inchiodato in d5.',
          instruction: 'Gioca la donna in f3',
        },
        e11: {
          say: 'Il re nero è in mezzo alla scacchiera all’ottava mossa, il cavallo in d5 è attaccato due volte, e il Bianco ha ancora tutti i pezzi da sviluppare. Vale più di un pezzo.',
        },
        e12: {
          say: 'Ora cambiamo lato. Giochi con il Nero, e devi evitare tutto questo.',
        },
        e13: {
          say: 'Rispondi al centro.',
          instruction: 'Gioca e5',
        },
        e14: {
          say: 'Difendi il tuo pedone.',
          instruction: 'Gioca il cavallo in c6',
        },
        e15: {
          say: 'Sviluppa il cavallo di re.',
          instruction: 'Gioca il cavallo in f6',
        },
        e16: {
          say: 'Il cavallo arriva in g5. L’unica risposta è colpire al centro.',
          instruction: 'Gioca d5',
          hint: 'Il pedone in d7 avanza di due case: passando attacca l’alfiere in c4.',
        },
        e17: {
          say: 'Ed ecco la mossa che confuta tutta la trappola: cavallo in a5. Attacca l’alfiere in c4 invece di riprendere in d5.',
          instruction: 'Gioca il cavallo da c6 in a5',
          hint: 'Non riprendere il pedone: è proprio quello che il Bianco aspetta. Punta l’alfiere.',
        },
        e18: {
          say: 'L’alfiere deve scappare, f7 è attaccata ormai da un solo pezzo, e al peggio il Nero restituirà il pedone in d5. Una mossa, e il Fegatello non esiste più.',
        },
      },
      'piege-elephant': {
        title: 'La trappola dell’elefante',
        summary:
          'Un pedone che sembra cadere da solo, e una donna ceduta per guadagnare un pezzo. La trappola più redditizia del Gambetto di Donna.',
        opening: 'Gambetto di Donna Rifiutato',
        risk: 'Niente',
        theme: 'Difensore sovraccarico',
        caution:
          'Non provochi niente: aspetti una presa in d5 che il Bianco non ha motivo di giocare. È una trappola di cui si approfitta, non una che si tende.',
        e1: {
          say: 'Questa si subisce più spesso di quanto si tenda. Giochi con il Nero, e lascerai che il Bianco prenda un pedone che non può prendere.',
        },
        e2: {
          say: 'Rispondi in modo simmetrico.',
          instruction: 'Gioca d5',
        },
        e3: {
          say: 'Il Gambetto di Donna. Sostieni il pedone in d5 con il pedone e.',
          instruction: 'Gioca e6',
        },
        e4: {
          say: 'Sviluppa il cavallo di re.',
          instruction: 'Gioca il cavallo in f6',
        },
        e5: {
          say: 'L’alfiere inchioda il tuo cavallo in f6 contro la donna. È a quell’inchiodatura che il Bianco crederà.',
        },
        e6: {
          say: 'Cavallo da b8 in d7. Aggiunge un difensore a f6, e tende la trappola.',
          instruction: 'Gioca il cavallo da b8 in d7',
          hint: 'Il cavallo da b8 va in d7, da nessun’altra parte.',
        },
        e7: {
          say: 'Riprendi con il pedone e.',
          instruction: 'Prendi in d5 con il pedone in e6',
        },
        e8: {
          say: 'Ecco. Il Bianco prende in d5 perché il tuo cavallo in f6 è inchiodato. Solo che non lo è davvero: quello che c’è dietro vale meno di quello che stai per guadagnare.',
        },
        e9: {
          say: 'Prendi il cavallo con il tuo cavallo in f6. Sì, perdi la donna.',
          instruction: 'Prendi in d5 con il cavallo in f6',
          hint: 'Il cavallo inchiodato si muove lo stesso. Fallo.',
        },
        e10: {
          say: 'E ora la mossa intorno a cui gira tutta la trappola: alfiere in b4, scacco.',
          instruction: 'Gioca l’alfiere da f8 in b4',
        },
        e11: {
          say: 'Il Bianco deve interporre la donna. Prendila.',
          instruction: 'Prendi la donna in d2',
        },
        e12: {
          say: 'E recuperi l’alfiere accampato nella tua casa d8.',
          instruction: 'Prendi in d8 con il re',
        },
        e13: {
          say: 'Fai i conti: hai dato una donna e un alfiere, hai ripreso una donna, un cavallo e un alfiere. Un pezzo in più, e la partita è vinta. Ricorda la lezione generale: un’inchiodatura contro la donna non vieta di muoversi, obbliga a calcolare.',
        },
      },
      'piege-kieninger': {
        title: 'La trappola Kieninger',
        summary:
          'Un matto affogato all’ottava mossa, in piena apertura, perché un pedone preso di lato apre una colonna che nessuno aveva guardato.',
        opening: 'Gambetto di Budapest',
        risk: 'Un pedone',
        theme: 'Matto affogato',
        caution:
          'Il Budapest dà un pedone alla seconda mossa e non sempre lo recupera. Contro una difesa corretta giochi una posizione un po’ peggiore.',
        e1: {
          say: 'Il Gambetto di Budapest, e il più bel matto d’apertura che ci sia. Giochi con il Nero.',
        },
        e2: {
          say: 'Prima il cavallo in f6.',
          instruction: 'Gioca il cavallo in f6',
        },
        e3: {
          say: 'E ora il gambetto: e5. Offri un pedone per attivare i pezzi.',
          instruction: 'Gioca e5',
        },
        e4: {
          say: 'Cavallo in g4. Torna a riprendersi il pedone in e5.',
          instruction: 'Gioca il cavallo da f6 in g4',
        },
        e5: {
          say: 'Il Bianco difende il pedone. Porta un secondo attaccante.',
          instruction: 'Gioca il cavallo in c6',
        },
        e6: {
          say: 'Alfiere in b4, scacco. Non è una mossa a vuoto: costringerà il Bianco a coprirsi con il cavallo di b1.',
          instruction: 'Gioca l’alfiere in b4',
        },
        e7: {
          say: 'Donna in e7. Si mette sulla colonna e. Ricorda quella colonna, tutto il matto è lì.',
          instruction: 'Gioca la donna in e7',
        },
        e8: {
          say: 'Il Bianco attacca il tuo alfiere con a3. Una mossa naturale, ed è l’errore: si occupa del lato mentre il suo re è ancora al centro.',
        },
        e9: {
          say: 'Ignora l’alfiere. Riprendi il pedone in e5 con il cavallo da g4.',
          instruction: 'Prendi in e5 con il cavallo in g4',
          hint: 'Prende il cavallo da g4, non quello in c6.',
        },
        e10: {
          say: 'Il Bianco prende l’alfiere. Ora: cavallo in d3. Scacco matto.',
          instruction: 'Gioca il cavallo da e5 in d3',
          hint: 'Il cavallo in e5 salta in d3. Guarda la colonna e prima di dubitare.',
        },
        e11: {
          say: 'Matto affogato. Il re non ha case: la sua donna, il suo alfiere e il suo cavallo lo circondano. E il pedone in e2 non può prendere il cavallo, perché lasciando e2 aprirebbe la colonna alla tua donna in e7.',
        },
      },
      'piege-lasker': {
        title: 'La trappola Lasker',
        summary:
          'L’unica trappola d’apertura in cui promuovere a donna perde e promuovere a cavallo vince. Una sottopromozione, alla settima mossa.',
        opening: 'Gambetto di Donna Rifiutato, Controgambetto Albin',
        risk: 'Un pedone',
        theme: 'Sottopromozione',
        caution:
          'L’Albin è un gambetto: dai un pedone senza garanzie. La trappola scatta solo se il Bianco gioca il naturale Ad2 alla quinta mossa.',
        e1: {
          say: 'Il Controgambetto Albin. Giochi con il Nero, e finirai per promuovere un pedone a cavallo, non a donna.',
        },
        e2: {
          say: 'Rispondi d5.',
          instruction: 'Gioca d5',
        },
        e3: {
          say: 'E l’Albin: e5.',
          instruction: 'Gioca e5',
        },
        e4: {
          say: 'Spingi il pedone d in d4. Lì sarà difficilissimo scacciarlo.',
          instruction: 'Gioca d4',
        },
        e5: {
          say: 'Il Bianco gioca e3 per liberarsi del pedone in d4. È l’errore della trappola: la mossa apre una diagonale verso il suo re.',
        },
        e6: {
          say: 'Alfiere in b4, scacco.',
          instruction: 'Gioca l’alfiere in b4',
        },
        e7: {
          say: 'Prendi in e3 con il pedone di d4.',
          instruction: 'Prendi in e3',
        },
        e8: {
          say: 'Il Bianco prende il tuo alfiere e crede di stare bene. Intanto il tuo pedone in e3 è a due case dalla promozione, e f2 è tenuta solo dal re.',
        },
        e9: {
          say: 'Prendi in f2, scacco.',
          instruction: 'Prendi in f2 con il pedone in e3',
        },
        e10: {
          say: 'E ora la mossa di cui parla questa lezione: prendi il cavallo in g1 e promuovi a **cavallo**. Con scacco.',
          instruction: 'Prendi in g1 e promuovi a cavallo',
          hint: 'Nella casa g1 c’è il cavallo bianco. Nella scelta della promozione prendi il cavallo, non la donna.',
        },
        e11: {
          say: 'La torre riprende. Alfiere in g4, scacco, e la donna bianca è persa.',
          instruction: 'Gioca l’alfiere in g4',
        },
        e12: {
          say: 'Il re è sotto scacco lungo la diagonale e, qualunque cosa faccia, l’alfiere prende la donna in d1. Anche promuovere a donna avrebbe dato scacco, ma il Bianco l’avrebbe presa e non sarebbe rimasto nulla. È l’unica sottopromozione d’apertura che devi conoscere.',
        },
      },
      'piege-arche-de-noe': {
        title: 'L’Arca di Noè',
        summary:
          'Tre pedoni neri avanzano, e l’alfiere bianco si ritrova senza una sola casa. La trappola più antica della Spagnola.',
        opening: 'Partita Spagnola',
        risk: 'Niente',
        theme: 'Pezzo intrappolato',
        caution:
          'Serve che l’alfiere bianco si ritiri in b3 e che i tuoi pedoni a e b avancino senza controgioco. Non succede contro tutti.',
        e1: {
          say: 'La Partita Spagnola. Giochi con il Nero, e chiuderai l’alfiere bianco con i pedoni. Si chiama Arca di Noè perché la trappola è vecchia quanto il diluvio.',
        },
        e2: {
          say: 'Rispondi e5.',
          instruction: 'Gioca e5',
        },
        e3: {
          say: 'Difendi il tuo pedone.',
          instruction: 'Gioca il cavallo in c6',
        },
        e4: {
          say: 'L’alfiere in b5 attacca il difensore di e5. Scaccialo con a6.',
          instruction: 'Gioca a6',
        },
        e5: {
          say: 'Sostieni una seconda volta il pedone in e5.',
          instruction: 'Gioca d6',
        },
        e6: {
          say: 'Il Bianco apre il centro. Rispondi b5: l’alfiere è già a corto di case.',
          instruction: 'Gioca b5',
        },
        e7: {
          say: 'L’alfiere si rifugia in b3. Guarda le sue case di fuga: a2 e c2 sono occupate dai suoi pedoni, a4 e c4 saranno tenute dai tuoi. Non gli resta niente.',
        },
        e8: {
          say: 'Cambia al centro: il cavallo prende d4.',
          instruction: 'Prendi in d4 con il cavallo',
        },
        e9: {
          say: 'Riprendi con il tuo pedone.',
          instruction: 'Prendi in d4 con il pedone in e5',
        },
        e10: {
          say: 'Ecco l’errore: la donna riprende in d4 invece di occuparsi dell’alfiere. Ora la insegui, e ogni mossa che la scaccia spinge i tuoi pedoni verso l’alfiere.',
        },
        e11: {
          say: 'Pedone in c5: attacca la donna.',
          instruction: 'Gioca c5',
        },
        e12: {
          say: 'Alfiere in e6: la scacci di nuovo, e intanto ti sviluppi.',
          instruction: 'Gioca l’alfiere in e6',
        },
        e13: {
          say: 'Copriti dallo scacco con l’alfiere.',
          instruction: 'Gioca l’alfiere in d7',
        },
        e14: {
          say: 'E l’ultimo pedone: c4. L’alfiere in b3 è preso nella rete.',
          instruction: 'Gioca c4',
        },
        e15: {
          say: 'L’alfiere non ha case: i suoi pedoni bloccano a2 e c2, i tuoi tengono a4 e c4. Cade alla prossima mossa. Ricorda il meccanismo più dell’ordine delle mosse: i pedoni possono intrappolare un pezzo, e un alfiere che si ritira su un lato spesso è già perso.',
        },
      },
      'piege-englund': {
        title: 'La trappola Englund',
        summary:
          'Dai un pedone alla prima mossa e, se il Bianco sviluppa l’alfiere in modo naturale, prende matto all’ottava.',
        opening: 'Gambetto Englund',
        risk: 'Un pedone',
        theme: 'Matto del corridoio',
        caution:
          'Questa trappola costa subito un pedone, e chi gioca bene non lo restituisce. Se alla sesta mossa arriva Cc3, hai una posizione peggiore e niente in cambio. Tienila per le partite veloci.',
        e1: {
          say: 'Il Bianco apre con d4. Il Gambetto Englund risponde offrendo subito un pedone, e tendendo una trappola che finisce in matto.',
        },
        e2: {
          say: 'Spingi e5. Il Bianco lo prenderà, ed è proprio quello che vogliamo.',
          instruction: 'Gioca e5',
        },
        e3: {
          say: 'Il pedone è andato. Non lo riprendiamo: attacchiamo. Cavallo in c6, contro il pedone in e5.',
          instruction: 'Gioca il cavallo in c6',
        },
        e4: {
          say: 'Il Bianco difende con il cavallo in f3. Aggiungi un altro attaccante: donna in e7.',
          instruction: 'Gioca la donna in e7',
        },
        e5: {
          say: 'Difende ancora con l’alfiere in f4. Ora la donna colpisce in b4: scacco, e tocca insieme l’alfiere in f4 e il pedone in b2.',
          instruction: 'Gioca la donna in b4, con scacco',
        },
        e6: {
          say: 'Si copre con l’alfiere in d2. Prendi il pedone in b2: la tua donna entra nel suo campo.',
          instruction: 'Prendi in b2 con la donna',
        },
        e7: {
          say: 'Ecco l’errore. L’alfiere va in c3 per attaccare la tua donna e chiudere la colonna. Sembra forte. Perde.',
        },
        e8: {
          say: 'Alfiere in b4. Inchiodi l’alfiere in c3 contro il re: non può muoversi, e la tua donna è al sicuro.',
          instruction: 'Gioca l’alfiere in b4',
          hint: 'L’alfiere in f8 esce in b4, sulla diagonale che porta al re bianco in e1.',
        },
        e9: {
          say: 'Il Bianco difende l’alfiere con la donna. Prendilo lo stesso.',
          instruction: 'Prendi in c3 con l’alfiere',
        },
        e10: {
          say: 'Riprende con la donna, e la casa c1 resta vuota. Donna in c1: scacco matto.',
          instruction: 'Gioca la donna in c1',
          hint: 'La prima traversa del Bianco è chiusa dal suo stesso cavallo in b1. La torre in a1 non può accorrere.',
        },
        e11: {
          say: 'Guarda perché è matto: il cavallo in b1 non si è mai mosso, e impedisce alla propria torre in a1 di arrivare in c1. Il re non ha né fuga né difensori. Un matto del corridoio, in otto mosse.',
        },
        e12: {
          say: 'Ora giochi con il Bianco, con la donna nera in b2. L’alfiere in c3 perde. C’è una mossa che tiene.',
        },
        e13: {
          say: 'Cavallo in c3. Chiude la diagonale come l’alfiere, ma non può essere inchiodato al re nello stesso modo fatale.',
          instruction: 'Gioca il cavallo in c3',
          hint: 'In c3 deve andare un pezzo minore. Non quello che pensi.',
        },
        e14: {
          say: 'L’alfiere arriva comunque in b4, ma l’inchiodatura non è più fatale: la tua torre in a1 tiene la prima traversa e la tua donna non è chiusa. Resti con un pedone in più. La lezione generale: quando ti offrono un pedone molto presto, il pericolo non è il pedone, è il pezzo che ti invitano a muovere.',
        },
      },
      'piege-canne-a-peche': {
        title: 'La canna da pesca',
        summary:
          'Appendi un cavallo in g4 come esca, aggiungi il pedone in h5, e chi abbocca prende matto lungo la colonna h.',
        opening: 'Partita Spagnola',
        risk: 'Un cavallo',
        theme: 'Colonna aperta sul re arroccato',
        caution:
          'Se il Bianco non prende il cavallo, hai un cavallo in presa e un pedone h avanzato per niente. La trappola funziona solo contro chi cattura d’istinto.',
        e1: {
          say: 'La canna da pesca: un cavallo piazzato in g4 è l’esca, e il pedone in h5 è la lenza. Chi abbocca apre la colonna h sul proprio re.',
        },
        e2: {
          say: 'Cominciamo con una Spagnola normalissima. Rispondi al centro.',
          instruction: 'Gioca e5',
        },
        e3: {
          say: 'Difendi il pedone con il cavallo.',
          instruction: 'Gioca il cavallo in c6',
        },
        e4: {
          say: 'L’alfiere va in b5. Sviluppa il cavallo di re.',
          instruction: 'Gioca il cavallo in f6',
        },
        e5: {
          say: 'Il Bianco arrocca. Ora l’esca: cavallo in g4. Non minaccia quasi niente, e può essere attaccato.',
          instruction: 'Gioca il cavallo in g4',
        },
        e6: {
          say: 'Il pedone in h3 attacca il tuo cavallo. Normalmente lo si ritirerebbe. Tu lo lascerai lì.',
        },
        e7: {
          say: 'Spingi h5. Difendi il cavallo una volta e soprattutto prepari l’apertura della colonna h.',
          instruction: 'Gioca h5',
          hint: 'Il pedone in h7 avanza di due case. Il cavallo resta dov’è.',
        },
        e8: {
          say: 'Il cavallo è stato preso. Riprendi con il pedone h: la colonna h si apre, e la tua torre in h8 guarda già il re bianco.',
          instruction: 'Prendi in g4 con il pedone h',
        },
        e9: {
          say: 'Il cavallo bianco si ritira in e1 per coprire h4. Porta lo stesso la donna in h4.',
          instruction: 'Gioca la donna in h4',
        },
        e10: {
          say: 'Il Bianco gioca f3 per scacciare il tuo pedone. Spingilo in g3: attacca h2, la casa che la tua donna vuole.',
          instruction: 'Gioca g3',
          hint: 'Il pedone in g4 avanza di una casa. Non cattura niente: difende.',
        },
        e11: {
          say: 'Donna in h2. Il pedone in g3 la difende, il re non può prenderla, e non ha case. Matto.',
          instruction: 'Gioca la donna in h2',
        },
        e12: {
          say: 'Il meccanismo vale ben oltre questa trappola: un pedone che difende la casa in cui atterra la donna trasforma un semplice scacco in matto. Qui è il pedone in g3, ed è nato da un cavallo dato tre mosse prima.',
        },
        e13: {
          say: 'Giochi con il Bianco. Il cavallo in g4 è attaccato, e h5 lo difende. Prenderlo apre la tua stessa colonna h. Non prenderlo.',
        },
        e14: {
          say: 'Gioca d4, al centro. Ignori l’esca e apri la posizione: è sempre la risposta giusta a un attacco laterale prematuro.',
          instruction: 'Gioca d4',
          hint: 'Rispondi a un attacco laterale con una mossa al centro.',
        },
        e15: {
          say: 'Il cavallo va a caccia in f2, ma è solo un pedone, e la tua posizione è sana. Ricorda la regola: a un attacco laterale si risponde al centro. Vale nei due sensi.',
        },
      },
      'piege-damiano': {
        title: 'La Difesa Damiano',
        summary:
          'Il Nero difende il pedone con f6. Dai un cavallo e quattro mosse dopo ti riprendi una torre.',
        opening: 'Partita aperta',
        risk: 'Niente',
        theme: 'Re senza casa di fuga',
        caution:
          'Non è una trappola che tendi: è una punizione che devi saper dare quando capita. f6 è una brutta mossa, non un’esca.',
        e1: {
          say: 'La Difesa Damiano non è una difesa, è un errore. Ma sotto i 1000 è così comune che bisogna saperla punire.',
        },
        e2: {
          say: 'Pedone di re.',
          instruction: 'Gioca e4',
        },
        e3: {
          say: 'Cavallo in f3, che attacca e5.',
          instruction: 'Gioca il cavallo in f3',
        },
        e4: {
          say: 'Ed ecco f6. Il Nero difende il pedone con l’unica mossa che toglie f6 al proprio re e apre la diagonale della tua donna verso e8.',
        },
        e5: {
          say: 'Prendi in e5 con il cavallo. Lo dai via, e sai perché.',
          instruction: 'Prendi in e5 con il cavallo',
          hint: 'Il cavallo in f3 cattura il pedone in e5. Sì, viene subito ripreso.',
        },
        e6: {
          say: 'Il Nero ha ripreso. Donna in h5, scacco. Il re non ha case: f6 è occupata dal suo stesso pedone.',
          instruction: 'Gioca la donna in h5, con scacco',
        },
        e7: {
          say: 'Il Nero si copre con g6. Prendi il pedone in e5 con scacco, e guarda la diagonale: ora la tua donna punta la torre in h8.',
          instruction: 'Prendi in e5 con la donna',
        },
        e8: {
          say: 'Il Nero para lo scacco con la donna. Prendi la torre.',
          instruction: 'Prendi in h8 con la donna',
          hint: 'La donna in e5 passa per f6 e g7 fino a h8.',
        },
        e9: {
          say: 'Fai i conti: hai dato un cavallo, hai preso due pedoni e una torre. È un guadagno netto, e la posizione nera è in rovina.',
        },
        e10: {
          say: 'Ora giochi con il Nero, e il cavallo ha appena preso in e5. Riprendere con il pedone perde. C’è una mossa che tiene.',
        },
        e11: {
          say: 'Donna in e7. Non riprendi: attacchi il cavallo inchiodandolo contro il pedone in e4, e tieni coperto il tuo re.',
          instruction: 'Gioca la donna in e7',
          hint: 'Non prendere il cavallo. Attaccalo.',
        },
        e12: {
          say: 'Il cavallo deve andarsene, e dopo guadagni il pedone in e4. Stai ancora un po’ peggio, ma sei in vita. La lezione: quando ti regalano un pezzo vicino al re, calcola prima che cosa succede se non lo prendi.',
        },
      },
      'piege-petroff': {
        title: 'La trappola della Russa',
        summary:
          'Il Nero copia le tue mosse una volta di troppo. Uno scacco di scoperta, e la sua donna cade.',
        opening: 'Difesa Russa',
        risk: 'Niente',
        theme: 'Scacco di scoperta',
        caution:
          'Il Nero ha una difesa semplice e nota. Non contarci contro chi gioca davvero la Russa: è una trappola contro l’imitazione, non contro la teoria.',
        e1: {
          say: 'La Russa: il Nero risponde a un cavallo con un cavallo. L’idea è sana, ma copiare una mossa di troppo costa la donna.',
        },
        e2: {
          say: 'Pedone di re.',
          instruction: 'Gioca e4',
        },
        e3: {
          say: 'Cavallo in f3. La risposta è cavallo in f6: il Nero non difende il suo pedone, attacca il tuo.',
          instruction: 'Gioca il cavallo in f3',
        },
        e4: {
          say: 'Prendi in e5. La tentazione sarà riprendere in modo simmetrico.',
          instruction: 'Prendi in e5 con il cavallo',
        },
        e5: {
          say: 'E il Nero ha preso in e4. È l’errore classico: i due cavalli sono al centro, ma tocca a te.',
        },
        e6: {
          say: 'Donna in e2. Si mette sulla colonna del re nero, con il tuo cavallo in mezzo, ed è proprio quello che vuoi.',
          instruction: 'Gioca la donna in e2',
          hint: 'Allinea la tua donna con il re nero sulla colonna e.',
        },
        e7: {
          say: 'Il cavallo nero si ritira in f6. Ora l’unica cosa tra la tua donna e il re nero è il tuo cavallo in e5. Se si muove, è scacco.',
        },
        e8: {
          say: 'Cavallo in c6. Scacco di scoperta, e arrivando il cavallo attacca la donna nera.',
          instruction: 'Gioca il cavallo in c6',
          hint: 'Il cavallo in e5 parte attaccando la donna in d8 e scopre lo scacco della tua donna.',
        },
        e9: {
          say: 'Il Nero deve rispondere allo scacco. La donna è ancora in presa.',
          instruction: 'Prendi la donna in d8',
        },
        e10: {
          say: 'Una donna per un cavallo. Il meccanismo da ricordare: un pezzo che parte scoprendo uno scacco può andare ovunque, anche in una casa difesa.',
        },
        e11: {
          say: 'Giochi con il Nero. Il tuo cavallo è in e4, la donna bianca in e2, e dietro c’è il tuo re. Ritirare il cavallo perde la donna.',
        },
        e12: {
          say: 'Donna in e7. Metti la donna davanti al re: ora, se il cavallo bianco parte, non c’è scoperta sul re, solo un cambio di donne.',
          instruction: 'Gioca la donna in e7',
          hint: 'Non muovere il cavallo. Proteggi la colonna e in un altro modo.',
        },
        e13: {
          say: 'Il Bianco deve ritirarsi, tu riprendi il pedone, e la partita è pari. Ricorda: quando il tuo pezzo è inchiodato da una donna lontana, la risposta è spesso interporre la tua donna, non scappare.',
        },
      },
      'piege-mortimer': {
        title: 'La trappola Mortimer',
        summary:
          'Ritiri apposta un cavallo sviluppato per offrire un pedone. Chi lo prende perde un pezzo.',
        opening: 'Partita Spagnola',
        risk: 'Un pedone e un tempo',
        theme: 'Attacco doppio con scacco',
        caution:
          'Ritirare il cavallo in e7 è oggettivamente una brutta mossa: perdi un tempo e blocchi il tuo alfiere. Se il Bianco rifiuta, stai semplicemente peggio.',
        e1: {
          say: 'La trappola Mortimer ti chiede una mossa brutta: ritirare un cavallo sviluppato per offrire un pedone che non si può prendere.',
        },
        e2: {
          say: 'Una Spagnola normale. Rispondi al centro.',
          instruction: 'Gioca e5',
        },
        e3: {
          say: 'Difendi il tuo pedone.',
          instruction: 'Gioca il cavallo in c6',
        },
        e4: {
          say: 'Alfiere in b5. Sviluppa il cavallo di re.',
          instruction: 'Gioca il cavallo in f6',
        },
        e5: {
          say: 'Il Bianco gioca d3, con calma. Guarda bene: la casa d2 ora è vuota, e la diagonale a5-e1 arriva fino al suo re. Tutta la trappola è lì.',
        },
        e6: {
          say: 'Ritira il cavallo da c6 in e7. Lasci il pedone in e5. È voluto.',
          instruction: 'Gioca il cavallo da c6 in e7',
          hint: 'Il cavallo che si ritira è quello in c6, non quello in f6.',
        },
        e7: {
          say: 'Il pedone è stato preso. Gioca c6: attacchi l’alfiere bianco e soprattutto apri alla tua donna la casa a5.',
          instruction: 'Gioca c6',
          hint: 'Il pedone in c7 avanza di una casa e attacca l’alfiere in b5.',
        },
        e8: {
          say: 'L’alfiere si ritira in c4, e b5 è libera. Donna in a5: scacco, e guarda il cavallo in e5 lungo la quinta traversa.',
          instruction: 'Gioca la donna in a5, con scacco',
        },
        e9: {
          say: 'Il Bianco si copre con il cavallo in c3. Prendi il cavallo in e5.',
          instruction: 'Prendi in e5 con la donna',
        },
        e10: {
          say: 'Un pezzo per un pedone. La mossa che rende tutto possibile è d3: senza, a5 non era scacco, e la trappola non esisteva.',
        },
        e11: {
          say: 'Giochi con il Bianco. Il cavallo nero si è appena ritirato in e7 e il pedone in e5 è gratis. Non prenderlo.',
        },
        e12: {
          say: 'Arrocca. Ignori il pedone avvelenato e metti al sicuro il re: quello che il Nero ti ha appena regalato è un tempo, non un pedone.',
          instruction: 'Arrocca corto',
          hint: 'Il pedone in e5 è un’esca. Gioca la mossa più sana della posizione.',
        },
        e13: {
          say: 'Il tuo re è al sicuro, il cavallo nero ha perso due mosse, e il pedone in e5 cadrà più tardi in buone condizioni. La regola: un pedone offerto con una mossa che sembra brutta è quasi sempre avvelenato.',
        },
      },
      'piege-siberien': {
        title: 'La trappola siberiana',
        summary:
          'Contro il Gambetto Smith-Morra, la tua donna e un cavallo si incontrano in h2. Il matto arriva alla decima mossa.',
        opening: 'Siciliana, Gambetto Smith-Morra',
        risk: 'Niente: hai già un pedone in più',
        theme: 'Matto di donna sostenuta',
        caution:
          'La trappola scatta solo se il Bianco gioca h3 alla nona mossa. Chi conosce lo Smith-Morra gioca g3 e non ottieni niente, ma ti tieni il pedone.',
        e1: {
          say: 'Il Gambetto Smith-Morra: il Bianco dà un pedone per lo sviluppo. La trappola siberiana punisce chi lo gioca senza conoscerlo.',
        },
        e2: {
          say: 'La Siciliana.',
          instruction: 'Gioca c5',
        },
        e3: {
          say: 'Il Bianco spinge d4. Prendi.',
          instruction: 'Prendi in d4 con il pedone c',
        },
        e4: {
          say: 'Ed ecco il gambetto: c3, che offre un secondo pedone per aprire linee. Accettiamo.',
        },
        e5: {
          say: 'Prendi in c3.',
          instruction: 'Prendi in c3 con il pedone d',
        },
        e6: {
          say: 'Il Bianco riprende con il cavallo. Sviluppa il tuo.',
          instruction: 'Gioca il cavallo in c6',
        },
        e7: {
          say: 'Gioca e6. Solida, e libera l’alfiere di re.',
          instruction: 'Gioca e6',
        },
        e8: {
          say: 'L’alfiere bianco arriva in c4. Donna in c7: si mette sulla diagonale che va dritta in h2, dietro al futuro re arroccato.',
          instruction: 'Gioca la donna in c7',
          hint: 'La donna esce in c7, sulla diagonale c7-h2.',
        },
        e9: {
          say: 'Il Bianco arrocca. Sviluppa il cavallo di re.',
          instruction: 'Gioca il cavallo in f6',
        },
        e10: {
          say: 'Donna in e2 per il Bianco. Ora l’esca: cavallo in g4. Difende la casa h2, dove vuole andare la tua donna.',
          instruction: 'Gioca il cavallo in g4',
          hint: 'Il cavallo in f6 salta in g4. Guarda quale casa difende arrivando.',
        },
        e11: {
          say: 'Il Bianco gioca h3 per scacciarlo. È l’errore: il pedone lascia h2, e alla tua donna basta atterrare lì, purché tu guadagni un tempo.',
        },
        e12: {
          say: 'Cavallo in d4. Non ti ritiri: attacchi la donna bianca, e guadagni proprio il tempo che ti serve.',
          instruction: 'Gioca il cavallo da c6 in d4',
          hint: 'Il cavallo in c6 salta in d4 e attacca la donna in e2.',
        },
        e13: {
          say: 'Il tuo cavallo viene preso. Donna in h2: il cavallo in g4 la difende, il re non può prenderla. Matto.',
          instruction: 'Gioca la donna in h2',
        },
        e14: {
          say: 'Bastano due pezzi, se uno difende la casa in cui atterra l’altro. È lo schema più redditizio degli scacchi, e lo vedrai ovunque.',
        },
        e15: {
          say: 'Giochi con il Bianco. Il cavallo nero è appena arrivato in g4 e la donna nera guarda h2. h3 perde subito.',
        },
        e16: {
          say: 'Gioca g3. Il pedone entra nella diagonale c7-h2: la donna non ha più strada, e la trappola non esiste più.',
          instruction: 'Gioca g3',
          hint: 'Non scacciare il cavallo. Taglia la diagonale della donna.',
        },
        e17: {
          say: 'La minaccia è morta e puoi continuare con il tuo gambetto. Ricorda la risposta generale: contro una batteria di donna e pezzo, chiudere la linea è meglio che scacciare il pezzo.',
        },
      },
      'piege-francaise-avance': {
        title: 'La trappola della Francese di Spinta',
        summary:
          'Attacchi il pedone in d4 tre volte. Se il Bianco sviluppa l’alfiere in d3, la catena crolla e guadagni un pedone.',
        opening: 'Difesa Francese, Variante di Spinta',
        risk: 'Niente',
        theme: 'Difensore sovraccarico',
        caution:
          'Questa trappola guadagna un pedone, non un pezzo. In compenso capita di continuo, e la mossa perdente Ad3 è del tutto naturale.',
        e1: {
          say: 'La Francese di Spinta. Il Bianco blocca il centro, e tutta la partita gira intorno a un solo pedone: quello in d4.',
        },
        e2: {
          say: 'La Francese comincia con e6.',
          instruction: 'Gioca e6',
        },
        e3: {
          say: 'E d5, per contestare il centro.',
          instruction: 'Gioca d5',
        },
        e4: {
          say: 'Il Bianco spinge e5 e chiude il centro. Il suo pedone in e5 è difeso da d4, e d4 è il vero bersaglio di tutta la variante.',
        },
        e5: {
          say: 'Attacca la base: c5.',
          instruction: 'Gioca c5',
        },
        e6: {
          say: 'Il Bianco difende con c3. Aggiungi un attaccante: cavallo in c6.',
          instruction: 'Gioca il cavallo in c6',
        },
        e7: {
          say: 'E il terzo: donna in b6. Il pedone in d4 è attaccato tre volte e difeso due.',
          instruction: 'Gioca la donna in b6',
          hint: 'La donna esce in b6, sulla diagonale che punta d4 e f2.',
        },
        e8: {
          say: 'Ecco l’errore: alfiere in d3. Sembra sviluppo, ma toglie la casa al cavallo in b1 e non difende niente in d4.',
        },
        e9: {
          say: 'Prendi in d4.',
          instruction: 'Prendi in d4 con il pedone c',
        },
        e10: {
          say: 'Il Bianco riprende con il pedone c. Prendi ancora, con il cavallo.',
          instruction: 'Prendi in d4 con il cavallo',
          hint: 'Il cavallo in c6 cattura in d4, anche se viene subito ripreso.',
        },
        e11: {
          say: 'E tu riprendi con la donna. Atterra in d4 e intanto attacca l’alfiere in d3.',
          instruction: 'Prendi in d4 con la donna',
        },
        e12: {
          say: 'Un pedone pulito, e l’alfiere bianco deve ancora muoversi. Il meccanismo: conta attaccanti e difensori di un pedone, e colpisci appena il conto si sbilancia.',
        },
        e13: {
          say: 'Giochi con il Bianco. Il pedone in d4 è attaccato tre volte. Ad3 perde un pedone. Trova la mossa che mantiene il conto.',
        },
        e14: {
          say: 'Alfiere in e2. Modesta, ma lascia d3 al cavallo e non toglie nessun difensore a d4.',
          instruction: 'Gioca l’alfiere in e2',
          hint: 'Esce l’alfiere in f1, ma non nella casa che sembra più attiva.',
        },
        e15: {
          say: 'Il conto regge e la posizione resta giocabile. Ricorda: in una struttura chiusa la casa più attiva non è sempre quella giusta, decide il numero dei difensori.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'La trappola del Gambetto di Donna Accettato',
        summary:
          'Il Nero prende il tuo pedone in c4 e cerca di tenerlo con b5. Due mosse dopo gli prendi la torre.',
        opening: 'Gambetto di Donna Accettato',
        risk: 'Un pedone',
        theme: 'Grande diagonale aperta',
        caution:
          'La trappola scatta solo se il Nero gioca b5 e poi riprende in b5 con il pedone c. Chi gioca bene restituisce il pedone e non succede nulla.',
        e1: {
          say: 'Il Gambetto di Donna: offri il pedone in c4. Prenderlo è giocabilissimo, cercare di tenerlo no.',
        },
        e2: {
          say: 'Cominciamo con d4.',
          instruction: 'Gioca d4',
        },
        e3: {
          say: 'E c4, il gambetto. Il Nero prende.',
          instruction: 'Gioca c4',
        },
        e4: {
          say: 'Gioca e3, con calma. Prepari il recupero del pedone con l’alfiere, e aspetti di vedere se il Nero prova a tenerlo.',
          instruction: 'Gioca e3',
          hint: 'Una modesta mossa di pedone che apre la diagonale dell’alfiere in f1.',
        },
        e5: {
          say: 'Ed ecco b5. Il Nero vuole tenere il pedone a tutti i costi. Guarda che cosa è appena successo: la casa b7 è vuota, e la grande diagonale arriva fino alla torre in a8.',
        },
        e6: {
          say: 'a4. Attacchi la catena alla base.',
          instruction: 'Gioca a4',
        },
        e7: {
          say: 'Il Nero difende con c6. Prendi in b5.',
          instruction: 'Prendi in b5 con il pedone a',
        },
        e8: {
          say: 'Riprende con il pedone c, ed è l’errore decisivo. Ora anche la casa c6 è vuota: la diagonale f3-a8 è completamente libera.',
        },
        e9: {
          say: 'Donna in f3. Guarda la torre in a8 da un capo all’altro della scacchiera.',
          instruction: 'Gioca la donna in f3',
          hint: 'La donna esce in f3, sulla diagonale che passa per e4, d5, c6 e b7.',
        },
        e10: {
          say: 'Il Nero si copre con il cavallo in c6, ma niente lo difende. Prendilo con scacco.',
          instruction: 'Prendi in c6 con la donna',
        },
        e11: {
          say: 'Il Nero si copre con l’alfiere in d7. Prendi la torre.',
          instruction: 'Prendi in a8 con la donna',
        },
        e12: {
          say: 'Una torre per un pedone. La lezione vale per ogni gambetto: il problema non è il pedone che hai preso, è la serie di mosse di pedone che inventi per tenerlo.',
        },
        e13: {
          say: 'Giochi con il Nero, hai il pedone in c4, e il Bianco gioca a4. Difendere con c6 aprirà la diagonale. C’è molto di meglio.',
        },
        e14: {
          say: 'Gioca e6. Lasci andare il pedone e ti sviluppi: il Gambetto di Donna Accettato si è sempre giocato così.',
          instruction: 'Gioca e6',
          hint: 'Smetti di difendere il pedone. Apri l’alfiere di re.',
        },
        e15: {
          say: 'Il Bianco si riprende il pedone, tu hai una posizione sana, e la tua torre in a8 è ancora lì. Un pedone restituito al momento giusto vale più di uno tenuto in quello sbagliato.',
        },
      },
      'piege-ecossaise': {
        title: 'La trappola della Scozzese',
        summary:
          'Il Bianco cambia in c6 troppo presto. La tua donna colpisce insieme f2 e il cavallo, e ne esci con un pedone in più e il re bianco bloccato in mezzo.',
        opening: 'Partita Scozzese',
        risk: 'Niente',
        theme: 'Attacco doppio di donna',
        caution:
          'Questa trappola guadagna un pedone e toglie l’arrocco al Bianco, non un pezzo. Esiste una difesa migliore di quella mostrata qui: il guadagno è modesto, ma reale.',
        e1: {
          say: 'La Scozzese apre il centro molto presto. Dà gioco alle due parti, e lascia una casa fragile: f2.',
        },
        e2: {
          say: 'Rispondi al centro.',
          instruction: 'Gioca e5',
        },
        e3: {
          say: 'Difendi il tuo pedone.',
          instruction: 'Gioca il cavallo in c6',
        },
        e4: {
          say: 'Il Bianco spinge d4, la Scozzese. Prendi.',
          instruction: 'Prendi in d4 con il pedone e',
        },
        e5: {
          say: 'Il Bianco riprende con il cavallo. Alfiere in c5: esce puntando f2, la casa più debole del campo bianco.',
          instruction: 'Gioca l’alfiere in c5',
        },
        e6: {
          say: 'Ed ecco l’errore: il Bianco cambia in c6. Sembra innocuo, ma abbandona la difesa di f2 e lascia un cavallo senza protezione.',
        },
        e7: {
          say: 'Donna in f6. Attacca f2 e il cavallo in c6 in una sola mossa.',
          instruction: 'Gioca la donna in f6',
          hint: 'La donna esce in f6: guarda la colonna f e la sesta traversa.',
        },
        e8: {
          say: 'Il Bianco difende f2 con la donna in d2. Il cavallo in c6 ora è del tutto indifeso, ma c’è di meglio che prenderlo.',
        },
        e9: {
          say: 'Prendi in f2 con scacco. Dai via la donna, e sai che cosa riprendi.',
          instruction: 'Prendi in f2 con la donna, con scacco',
          hint: 'Conta i pezzi che stanno per cadere prima di giudicare la mossa.',
        },
        e10: {
          say: 'Il Bianco riprende. Alfiere in f2, ancora scacco, e questa volta prendi la sua donna.',
          instruction: 'Prendi in f2 con l’alfiere',
        },
        e11: {
          say: 'Il re riprende. E ora ti riprendi il cavallo in c6.',
          instruction: 'Prendi in c6 con il pedone d',
        },
        e12: {
          say: 'Somma: un pedone in più, e il re bianco al centro, che non potrà mai più arroccare. È poco ed è molto: a questo livello un re che non arrocca spesso perde da solo.',
        },
        e13: {
          say: 'Giochi con il Bianco, cavallo in d4, alfiere nero in c5. Cambiare in c6 regala un pedone. Meglio svilupparsi.',
        },
        e14: {
          say: 'Alfiere in e3. Difendi il cavallo in d4, rinforzi indirettamente f2 e offri il cambio dell’alfiere che ti dà fastidio.',
          instruction: 'Gioca l’alfiere in e3',
          hint: 'Sviluppa l’alfiere di donna sostenendo il cavallo in d4.',
        },
        e15: {
          say: 'La donna nera arriva in f6, ma f2 è tenuta e niente è in presa. Ricorda: un cambio che «semplifica» è spesso un tempo regalato, controlla che cosa smette di difendere.',
        },
      },
    },
    repertoire: {
      title: 'Capire le aperture',
      description:
        'Le sei aperture che incontrerai più spesso, spiegate con le idee e non con le varianti. L’obiettivo: sapere cosa fare alla mossa 8, anche quando dall’altra parte non hanno seguito il libro.',
      italienne: {
        title: 'La Partita Italiana',
        summary:
          'La più antica, la più naturale. Tutti i pezzi verso il centro, senza giri inutili.',
        e1: {
          say: 'L’Italiana è lo sviluppo più diretto che ci sia. Pedone al centro, cavallo, alfiere. Tre mosse, tre principi rispettati.',
        },
        e2: {
          say: 'Comincia dal pedone di re.',
          instruction: 'Gioca e4',
        },
        e3: {
          say: 'Cavallo in f3. Attacca il pedone in e5 e guarda il centro.',
          instruction: 'Gioca il cavallo in f3',
        },
        e4: {
          say: 'E ora la mossa che dà il nome all’apertura: alfiere in c4. Punta f7, la casa più debole del campo nero finché il re non ha arroccato.',
          instruction: 'Gioca l’alfiere in c4',
          hint: 'L’alfiere in f1 esce lungo la diagonale fino a c4.',
        },
        e5: {
          say: 'Ecco la posizione tipica. Le due parti hanno un pedone al centro, un cavallo e un alfiere in gioco. È il Giuoco Piano, «il gioco tranquillo».',
        },
        e6: {
          say: 'L’idea del Bianco da qui: arroccare, giocare c3 e d4 per costruire un grande centro di pedoni. L’idea del Nero: la stessa cosa allo specchio, con c6 e d5.',
        },
        e7: {
          say: 'La trappola da conoscere: non giocare mai la donna in h5 sperando in un matto rapido. Il Nero para e insegue la donna mentre si sviluppa. Tu perdi tre tempi, il Nero ne guadagna tre.',
        },
      },
      espagnole: {
        title: 'La Partita Spagnola',
        summary: 'L’apertura più giocata ai massimi livelli da centocinquant’anni.',
        e1: {
          say: 'Lo stesso inizio dell’Italiana, ma l’alfiere va in b5 invece che in c4. Questa piccola differenza trasforma tutta la partita.',
        },
        e2: {
          say: 'Gioca l’alfiere in b5. Attacca il cavallo in c6, che difende il pedone in e5.',
          instruction: 'Gioca l’alfiere in b5',
        },
        e3: {
          say: 'Il Nero risponde quasi sempre a6 per scacciare l’alfiere. È la mossa di Morphy, ed è una domanda: l’alfiere prende o si ritira?',
        },
        e4: {
          say: 'Prendere in c6 lascia al Nero i pedoni doppiati ma la coppia degli alfieri: è la Variante di Cambio, giocabile e semplice. Ritirarsi in a4 mantiene la tensione: è la linea principale, quella giocata da tutti i campioni del mondo.',
        },
        e5: {
          say: 'L’idea profonda della Spagnola: la minaccia contro c6 non è immediata, perché prendere subito il pedone in e5 perde un pezzo in d4. È una pressione **a lungo termine** che dà fastidio al Nero per venti mosse.',
        },
        e6: {
          say: 'Ricorda soprattutto questo: nella Spagnola il Bianco gioca lentamente. c3, d3, Cbd2, Cf1, Cg3: il cavallo fa tutto il giro della scacchiera per unirsi all’attacco. Si chiama manovra spagnola.',
        },
      },
      sicilienne: {
        title: 'La Difesa Siciliana',
        summary: 'La risposta più combattiva a 1.e4. Squilibrata fin dalla prima mossa.',
        e1: {
          say: 'Contro 1.e4 la Siciliana risponde c5. Non e5, che dà un gioco simmetrico: c5, che crea subito uno squilibrio.',
        },
        e2: {
          say: 'Gioca c5. Questa sola mossa apre la porta a migliaia di varianti, ma l’idea di fondo è sempre la stessa.',
          instruction: 'Gioca il pedone in c5',
        },
        e3: {
          say: 'Perché c5 e non e5? Perché il pedone c attacca d4 senza chiudere la diagonale dell’alfiere nero, e soprattutto perché dopo il cambio in d4 il Nero si ritrova con due pedoni centrali contro uno.',
        },
        e4: {
          say: 'Dopo d4 cxd4, il Bianco riprende con il cavallo. Guarda la struttura: il Nero ha cambiato un pedone laterale con un pedone centrale. È un piccolo guadagno permanente.',
        },
        e5: {
          say: 'In cambio il Bianco è in vantaggio di sviluppo e ha la colonna d aperta. La Siciliana è una scommessa: struttura contro tempo.',
        },
        e6: {
          say: 'Il Bianco di solito attacca sul lato di re, il Nero sul lato di donna lungo la colonna c. Sono due corse parallele, ed è questo a rendere le partite così taglienti.',
        },
        e7: {
          say: 'Se stai iniziando, ricorda solo questo: gioca c5, d6, Cf6, Cc6, e6, poi Ae7 e arrocca. È lo schema Scheveningen, e tiene contro tutto.',
        },
      },
      francaise: {
        title: 'La Difesa Francese',
        summary: 'Solida come una roccia, con un solo difetto… e un piano per rimediare.',
        e1: {
          say: 'La Francese risponde e6 a 1.e4. Una mossa modesta, che prepara d5 per contestare subito il centro.',
        },
        e2: {
          say: 'Gioca e6. Una mossa tranquilla, ma che prepara la vera risposta alla prossima.',
          instruction: 'Gioca il pedone in e6',
        },
        e3: {
          say: 'E ora d5, la vera mossa della Francese: il Nero attacca di petto il centro bianco.',
          instruction: 'Gioca il pedone in d5',
        },
        e4: {
          say: 'La struttura è molto solida: due pedoni che si difendono a vicenda. Ma ha un difetto famoso: l’alfiere campochiaro è chiuso dietro ai propri pedoni in e6 e d5.',
        },
        e5: {
          say: 'Lo chiamano «alfiere cattivo della Francese». Tutto il piano del Nero è trovargli una via d’uscita: con b6 e Aa6, oppure spingendo f6 per aprire la diagonale.',
        },
        e6: {
          say: 'L’altro piano del Nero, sistematico: attaccare con c5 la base della catena di pedoni bianca. Nella Francese c5 arriva prima o poi quasi sempre.',
        },
      },
      'gambit-dame': {
        title: 'Il Gambetto di Donna',
        summary: 'Un pedone offerto che in realtà non è offerto. L’apertura più solida dopo 1.d4.',
        e1: {
          say: 'Dopo 1.d4 d5, il Bianco gioca c4. Lo si chiama gambetto, ma il termine è improprio: il pedone non viene regalato davvero.',
        },
        e2: {
          say: 'Gioca c4, attaccando di lato il pedone in d5. È il Gambetto di Donna.',
          instruction: 'Gioca il pedone in c4',
        },
        e3: {
          say: 'Se il Nero prende in c4, il Bianco recupera il pedone senza fatica con e3 e poi Axc4. Nel frattempo avrà occupato il centro. Quindi prendere non è guadagnare un pedone, è cedere il centro.',
        },
        e4: {
          say: 'La vera domanda per il Nero è: come difendere d5? Con e6 è il Gambetto di Donna Rifiutato, solido ma che chiude l’alfiere. Con c6 è la Slava, che lascia libero l’alfiere.',
        },
        e5: {
          say: 'Il piano del Bianco in tutte queste linee è lo stesso: Cc3, Cf3, Ag5 per inchiodare, e3, Ad3, arrocco, poi spingere e4 al momento giusto per aprire il centro.',
        },
        e6: {
          say: 'Ricorda il principio generale di 1.d4: queste partite sono più lente di quelle di 1.e4. Si manovra, si migliorano i pezzi, e il vantaggio si costruisce in venti mosse invece che in dieci.',
        },
      },
      'est-indienne': {
        title: 'La Difesa Est-Indiana',
        summary: 'Lasciare il centro all’altra parte… per distruggerlo meglio dopo.',
        e1: {
          say: 'L’Est-Indiana ribalta tutto quello che abbiamo imparato: il Nero lascia apposta che il Bianco occupi tutto il centro.',
        },
        e2: {
          say: 'Prima il cavallo in f6.',
          instruction: 'Gioca il cavallo in f6',
        },
        e3: {
          say: 'Poi g6, per preparare il fianchetto dell’alfiere.',
          instruction: 'Gioca il pedone in g6',
        },
        e4: {
          say: 'E l’alfiere in g7. Spazza la grande diagonale, dritto verso il centro e il lato di donna bianco.',
          instruction: 'Gioca l’alfiere in g7',
        },
        e5: {
          say: 'Ecco l’idea: l’alfiere in g7 e il cavallo in f6 premono da lontano sul centro bianco. Il Nero non lo occupa, lo prende di mira.',
        },
        e6: {
          say: 'Il piano classico del Nero: arroccare, giocare d6, poi e5 per colpire al centro. Se il Bianco chiude con d5, il Nero lancia f5, f4, g5 e attacca il re. Sono tra le partite più violente degli scacchi.',
        },
        e7: {
          say: 'Attenzione: è un’apertura esigente. Ti chiede di aspettare mentre dall’altra parte si costruisce, senza farti prendere dal panico. Giocala solo quando ti trovi bene nelle posizioni chiuse.',
        },
      },
    },
    ouverture: {
      title: 'Aprire bene',
      description:
        'Bastano tre principi per giocare come si deve le prime dieci mosse di qualsiasi partita, senza imparare a memoria nemmeno una variante.',
      'principes-ouverture': {
        title: 'I tre principi',
        summary: 'Centro, sviluppo, sicurezza del re. Tutto il resto viene da qui.',
        e1: {
          say: "L'apertura ha tre scopi, e solo tre. Occupare il centro. Far uscire i pezzi. Mettere il re al sicuro. Se le tue prime dieci mosse servono a questi tre fini, stai giocando bene.",
        },
        e2: {
          say: 'Primo principio: il centro. Avanza di due case un pedone centrale. Gioca e4.',
          instruction: 'Gioca il pedone in e4',
          hint: 'Il pedone in e2 avanza di due case.',
        },
        e3: {
          say: 'Ottimo. Quel pedone controlla d5 e f5, e libera la diagonale del tuo alfiere e quella della tua donna. Una mossa, tre vantaggi.',
        },
        e4: {
          say: 'Secondo principio: lo sviluppo. Fai uscire un pezzo leggero verso il centro. Il cavallo in f3 è la mossa più naturale: attacca già il pedone in e5.',
          instruction: 'Gioca il cavallo in f3',
          hint: 'Il cavallo in g1 salta in f3.',
        },
        e5: {
          say: "Continua così: fai uscire l'alfiere. In c4 punta f7, il punto più debole del campo nero a inizio partita.",
          instruction: "Gioca l'alfiere in c4",
          hint: "L'alfiere in f1 esce lungo la diagonale.",
        },
        e6: {
          say: "Terzo principio: la sicurezza. I due pezzi sull'ala di re sono fuori, quindi puoi arroccare. Fallo adesso.",
          instruction: 'Arrocca corto',
          hint: 'Prendi il re e mettilo in g1.',
        },
        e7: {
          say: "In quattro mosse hai un pedone al centro, due pezzi sviluppati e il re al sicuro. È un'apertura perfetta, e non hai imparato nulla a memoria.",
        },
      },
      'erreurs-ouverture': {
        title: 'I quattro errori classici',
        summary: "Quello che fanno tutti all'inizio, e perché costa così caro.",
        e1: {
          say: 'Errore numero uno: portare fuori la donna troppo presto. È una tentazione, è potente. Vediamo cosa succede.',
        },
        e2: {
          say: 'Il Bianco gioca la donna in h5. Minaccia matto in f7, ma il Nero para facilmente e poi la insegue mentre sviluppa i pezzi guadagnando tempo.',
        },
        e3: {
          say: 'Il Nero fa uscire un cavallo e intanto difende. Il Nero si sviluppa, il Bianco no. Ogni mossa che insegue la donna fa guadagnare un tempo.',
        },
        e4: {
          say: 'Errore numero due: muovere due volte lo stesso pezzo in apertura. Ogni mossa dovrebbe far uscire un pezzo **nuovo**. Ci sono otto pezzi da sviluppare e solo una decina di mosse per farlo.',
        },
        e5: {
          say: "Errore numero tre: mosse di pedone inutili sulle ali. a3 e h3 non sviluppano nulla, non prendono il centro e indeboliscono un po' la posizione. Due mosse sprecate.",
        },
        e6: {
          say: 'Errore numero quattro: muovere il re. Non solo resta al centro, ma perde per sempre il diritto di arroccare. La partita sarà molto scomoda.',
        },
        e7: {
          say: "Ricorda solo questo: un pezzo nuovo a ogni mossa, verso il centro, e l'arrocco prima della decima. Basta questo per evitarti l'ottanta per cento delle cattive aperture.",
        },
      },
    },
    milieu: {
      title: 'Il mediogioco',
      description:
        'I pezzi sono fuori, il re è al sicuro… e adesso? Ecco come trovare un piano invece di giocare a caso.',
      'colonnes-ouvertes': {
        title: 'Le colonne aperte',
        summary: "Una colonna senza pedoni è un'autostrada. Appartiene alle torri.",
        e1: {
          say: "Una colonna aperta è una colonna senza alcun pedone, né bianco né nero. Qui si è appena aperta la colonna d: è la via d'ingresso nel campo nemico.",
        },
        e2: {
          say: 'Mettici la tua torre. Nel mediogioco e nel finale, una torre su una colonna aperta vale molto più di una torre bloccata dietro i suoi pedoni.',
          instruction: 'Gioca una torre in d1',
          hint: 'Porta una delle tue torri in d1, dietro la tua donna.',
        },
        e3: {
          say: 'Il principio va oltre: due torri raddoppiate sulla stessa colonna aperta sono quasi irresistibili. E una torre che arriva in settima traversa si divora i pedoni.',
        },
        e4: {
          say: 'Quando nessuna colonna è aperta, cercane una **semiaperta**: nessun pedone tuo, ma uno nemico. Quel pedone diventa un bersaglio fisso.',
        },
      },
      'avant-poste': {
        title: "L'avamposto",
        summary: 'Una casa avanzata dove il tuo cavallo è intoccabile. Il sogno di ogni pezzo.',
        e1: {
          say: 'Un avamposto è una casa avanzata nel campo nemico, protetta da un tuo pedone, che nessun pedone nemico potrà mai attaccare.',
        },
        e2: {
          say: 'Qui il cavallo in e5 è su un avamposto: nessun pedone nero potrà mai scacciarlo, perché i pedoni neri delle colonne d ed f sono già passati oltre o non ci sono più. Resterà lì tutta la partita.',
        },
        e3: {
          say: 'Un cavallo su un avamposto nel cuore del campo nemico vale spesso una torre. Cerca queste case in modo sistematico: compaiono appena un avversario avanza i pedoni.',
        },
      },
      'securite-roi': {
        title: 'La sicurezza del re',
        summary: "Tre pedoni intatti davanti a lui, o arriva l'attacco.",
        e1: {
          say: 'Un re arroccato con i tre pedoni intatti davanti è molto difficile da attaccare. È lo schieramento da conservare.',
        },
        e2: {
          say: 'Ogni pedone che avanza davanti al re crea una debolezza permanente. Qui g6 ha indebolito le case f6 e h6, e soprattutto la grande diagonale.',
        },
        e3: {
          say: 'Una regola semplice: avanza i pedoni davanti al tuo re solo se ci sei costretto, oppure per creare una casa di fuga. Ogni spinta è una porta che apri.',
        },
        e4: {
          say: "E il corollario: quando attacchi un re, conta i suoi difensori. Se hai più pezzi all'attacco di quanti difensori ci sono intorno a lui, lancia l'attacco. Altrimenti, prima migliora i tuoi pezzi.",
        },
      },
    },
    finale: {
      title: 'I finali',
      description:
        'Pochi pezzi, moltissima precisione. È qui che si vincono le partite pari, ed è qui che quasi nessuno nei circoli ha mai studiato qualcosa.',
      'roi-actif': {
        title: 'Il re diventa un pezzo',
        summary: 'Per tutta la partita si è nascosto. Nel finale va in prima linea.',
        e1: {
          say: "Finché ci sono le donne sulla scacchiera, il re si nasconde. Appena spariscono cambia tutto: il re diventa un pezzo d'attacco, forte più o meno come un cavallo.",
        },
        e2: {
          say: 'Nel finale il primo riflesso è sempre lo stesso: centralizza il re. Un re al centro raggiunge entrambe le ali; un re nel suo angolo arriva sempre tardi.',
        },
        e3: {
          say: 'Cammina con il re verso il centro.',
          instruction: 'Avanza il re',
          hint: 'Il re fa un passo verso il centro.',
        },
        e4: {
          say: "Chi dimentica di attivare il re nel finale perde posizioni perfettamente difendibili. È probabilmente l'errore più costoso dai 1200 Elo in su.",
        },
      },
      opposition: {
        title: "L'opposizione",
        summary: 'Il duello dei re che decide ogni finale di pedoni.',
        e1: {
          say: "Due re faccia a faccia, con una casa in mezzo: è l'opposizione. Ed ecco il paradosso: chi **deve** muovere la perde, perché è costretto a cedere terreno.",
        },
        e2: {
          say: "Qui tocca al Bianco, quindi l'opposizione ce l'ha il Nero. Il re bianco dovrà farsi da parte, e il re nero avanzerà.",
        },
        e3: {
          say: "Per questo è decisiva. Re e pedone contro re: se il re che difende mantiene l'opposizione davanti al pedone, la partita è patta. Se la perde, il pedone passa.",
        },
        e4: {
          say: "La tecnica per vincere: spingi il **re** prima del pedone. Il re apre la strada, il pedone segue. Spingere prima il pedone è l'errore classico che trasforma una vittoria in patta.",
        },
        e5: {
          say: 'Ricorda la formula: in un finale di pedoni il re va per primo. Sempre.',
        },
      },
      'regle-du-carre': {
        title: 'La regola del quadrato',
        summary: "Un'occhiata ti dice se un re raggiunge un pedone.",
        e1: {
          say: "Il tuo pedone in a2 vuole diventare donna. Il re nero in h4 è lontano. Lo raggiunge? C'è un trucco per rispondere in un secondo, senza contare.",
        },
        e2: {
          say: 'Disegna un quadrato con un lato che va dal pedone alla sua casa di promozione. Qui, da a2 ad a8: sei case. Il quadrato è quindi sei per sei, da a2 a f8.',
        },
        e3: {
          say: 'La regola: se il re nemico è **dentro** quel quadrato, o può entrarci, raggiunge il pedone. Se è fuori e tocca a te, il pedone passa.',
        },
        e4: {
          say: 'Qui il re nero è in h4, fuori dal quadrato. Se spingi il pedone, non lo raggiungerà mai. Una regola geometrica, nessun calcolo.',
        },
        e5: {
          say: 'Attenzione: il quadrato si restringe a ogni spinta, ma un pedone che parte dalla seconda traversa può avanzare di due case, quindi in quel caso il quadrato si conta dalla terza traversa.',
        },
      },
      'pion-passe': {
        title: 'Il pedone passato',
        summary: 'Nessun pedone nemico può più fermarlo. Nel finale vale oro.',
        e1: {
          say: 'Un pedone passato è un pedone che nessun pedone nemico può più fermare: né sulla sua colonna né su quelle vicine. Non gli resta che correre.',
        },
        e2: {
          say: "Nel finale un pedone passato costringe l'avversario a impegnare un pezzo per sorvegliarlo. È un vantaggio enorme, anche se non diventa mai donna.",
        },
        e3: {
          say: 'Meglio ancora: il pedone passato **protetto**, sostenuto da un altro pedone. Il re avversario non può né prenderlo né bloccarlo a lungo.',
        },
        e4: {
          say: 'E la regola di Tarrasch, assolutamente da ricordare: le torri vanno **dietro** ai pedoni passati. Dietro al tuo per spingerlo, dietro a quello avversario per frenarlo.',
        },
      },
      'finales-de-tours': {
        title: 'I finali di torre',
        summary:
          'Philidor per salvare la patta, Lucena per vincere. Le due posizioni da sapere a memoria.',
        e1: {
          say: 'Quasi la metà dei finali sono finali di torre, e due posizioni te ne danno il cuore. Ecco la prima, la posizione di Philidor. Difendi con il Nero, con un pedone in meno. Il tuo re è davanti al pedone. La tua torre tiene la tua terza traversa, qui la sesta: il re bianco non può avanzare.',
        },
        e2: {
          say: 'Il Bianco aveva un solo modo di fare progressi: spingere il pedone. Ma ora il suo re non ha più riparo davanti. È il segnale: la tua torre lascia la sesta traversa e scende fino in fondo, per dare scacchi da dietro.',
          instruction: 'Porta la torre fino in fondo',
          hint: 'La torre scende lungo la colonna b, il più lontano possibile dal re bianco: in b1.',
        },
        e3: {
          say: 'Il re bianco si avvicina e minaccia matto in a8. Niente panico: scacco da dietro.',
          instruction: 'Dai scacco sulla colonna f',
          hint: 'La torre scorre lungo la prima traversa, da b1 a f1: scacco al re bianco.',
        },
        e4: {
          say: 'E continui: scacco, scacco, scacco. Il re bianco non ha dove nascondersi, il suo pedone ora è davanti a lui, non dietro. Se si allontana per sfuggire agli scacchi, il pedone cade. È patta. Ricorda: torre sulla sesta traversa finché il pedone non ci è arrivato, e fino in fondo appena ci arriva.',
        },
        e5: {
          say: 'Seconda posizione, quella di Lucena. Stavolta attacchi tu, con il Bianco. Il tuo pedone è a un passo dalla promozione, con il re davanti. La tua torre impedisce al re nero di attraversare la colonna f. Il problema: il tuo re è chiuso. Se esce, la torre nera lo tormenta di scacchi.',
        },
        e6: {
          say: 'La risposta si chiama costruire il ponte. Prima di far uscire il re, porta la torre sulla quarta traversa. Più tardi farà da riparo.',
          instruction: 'Porta la torre in f4',
          hint: 'La torre va da f1 a f4, restando sulla colonna f.',
        },
        e7: {
          say: 'Ora il re esce.',
          instruction: 'Fai uscire il re in e7',
          hint: 'Il re va in e7, accanto al suo pedone, che resta protetto.',
        },
        e8: {
          say: 'Scacco. Il tuo re scende verso la torre, a zigzag, senza mai lasciare il pedone.',
          instruction: 'Gioca il re in d6',
          hint: 'In d6 il re protegge ancora il pedone in d7.',
        },
        e9: {
          say: 'Un altro scacco. Lo zigzag continua.',
          instruction: 'Gioca il re in e6',
          hint: 'In e6 il re protegge ancora il pedone in d7.',
        },
        e10: {
          say: 'Ancora uno. Manca un solo passo.',
          instruction: 'Gioca il re in d5',
          hint: 'Il re va in d5. Proprio dietro, la casa d4 è sulla traversa della tua torre.',
        },
        e11: {
          say: 'Ecco perché la torre aspettava sulla quarta traversa. Mettila in mezzo: è il ponte. Protetta dal re, ferma gli scacchi per sempre.',
          instruction: 'Metti in mezzo la torre in d4',
          hint: 'La torre scorre da f4 a d4, tra il tuo re e la torre nera.',
        },
        e12: {
          say: 'Niente più scacchi: il pedone diventa donna. Ricorda i due metodi. In difesa, Philidor: torre sulla sesta traversa, poi fino in fondo appena il pedone avanza. In attacco, Lucena: torre sulla quarta traversa, poi il re esce, e la torre fa il ponte.',
        },
      },
    },
    tactique: {
      title: 'La tattica',
      description:
        'I motivi che guadagnano materiale. È il capitolo che fa migliorare di più sotto i 1500: la maggior parte delle partite si perde per una di queste cose.',
      'piece-en-prise': {
        title: 'Il pezzo in presa',
        summary: 'La prima causa di partite perse. Basta un riflesso di due secondi.',
        e1: {
          say: 'Un pezzo in presa è un pezzo attaccato che nessuno difende. Qui il pedone nero in e5 è attaccato dal cavallo, e nessun pezzo nero lo protegge.',
        },
        e2: {
          say: 'Prendilo. È gratis.',
          instruction: 'Cattura il pedone in e5',
          hint: 'Il cavallo salta da f3 a e5.',
        },
        e3: {
          say: 'È questo il riflesso da costruire. Prima di **ogni** mossa, fatti due domande. Uno: cosa attacca chi ho di fronte? Due: cosa lascia indifeso?',
        },
        e4: {
          say: 'Attenzione però: qui il Nero ha difeso il pedone con il cavallo in c6. Prendere ora sarebbe un semplice cambio, non un regalo. Un pezzo attaccato **e difeso** non è in presa.',
        },
      },
      fourchette: {
        title: 'La forchetta',
        summary: 'Un pezzo, due bersagli. Non si può salvare tutto.',
        e1: {
          say: 'Una forchetta è un pezzo che ne attacca due insieme. Il cavallo è il campione assoluto, perché salta e si fatica a vederlo arrivare.',
        },
        e2: {
          say: 'Guarda: se il cavallo arriva in c7, attacca nello stesso momento il re in e8 e la torre in a8.',
        },
        e3: {
          say: 'Tocca a te. Il cavallo ora è in b5, a un salto da c7. Mettilo su quella casa e guarda cosa succede al Nero.',
          instruction: 'Gioca il cavallo in c7',
          hint: 'Da b5 il cavallo salta in c7: scacco al re, e la torre è colpita nello stesso momento.',
        },
        e4: {
          say: 'Il re nero ha dovuto rispondere allo scacco: non aveva scelta, ed è tutta qui la forza della forchetta reale. Mentre si salva, abbandona la torre. Prendila.',
          instruction: 'Prendi la torre in a8',
          hint: 'Il cavallo in c7 va a mangiare la torre in a8.',
        },
        e5: {
          say: "Ecco l'altra situazione: la forchetta che **subisci**. Quel cavallo nero in c6 è a un salto da e5 e d4. Ogni volta che un cavallo nemico si avvicina ai tuoi pezzi, cerca le case da cui potrebbe toccarne due.",
        },
        e6: {
          say: "La forchetta più redditizia è quella che colpisce il re: allo scacco si è **obbligati** a rispondere, e l'altro pezzo cade. Si chiama forchetta reale.",
        },
      },
      clouage: {
        title: "L'inchiodatura",
        summary: 'Un pezzo bloccato davanti a uno più prezioso non può più muoversi.',
        e1: {
          say: "L'inchiodatura. Un pezzo è bloccato davanti a uno più prezioso: se si muove, cade l'altro.",
        },
        e2: {
          say: "Gioca l'alfiere in g5. Punta il cavallo in f6, e proprio dietro quel cavallo c'è la donna nera in d8.",
          instruction: "Gioca l'alfiere in g5",
          hint: "L'alfiere in c1 sale lungo la diagonale: d2, e3, f4, g5.",
        },
        e3: {
          say: "Ecco l'inchiodatura. Il cavallo in f6 non può più muoversi senza consegnare la donna. È diventato un bersaglio immobile: puoi attaccarlo quante volte vuoi, non scapperà.",
        },
        e4: {
          say: 'Ci sono due tipi di inchiodatura. Quella **relativa**, come il cavallo davanti alla donna: il pezzo può muoversi secondo le regole, ma costa caro.',
        },
        e5: {
          say: "E quella **assoluta**: quando dietro c'è il re. Allora il pezzo non può muoversi affatto, sarebbe illegale. Qui il cavallo in c3 è inchiodato dalla donna nera in b4.",
        },
        e6: {
          say: 'Un riflesso da acquisire: quando un pezzo nemico è inchiodato, attaccalo ancora una volta. Non può fuggire, e finirà per cadere.',
        },
      },
      enfilade: {
        title: "L'infilata",
        summary: "L'inchiodatura al contrario: il pezzo prezioso è davanti, e deve spostarsi.",
        e1: {
          say: "L'infilata è l'inchiodatura rovesciata: davanti il pezzo prezioso, dietro quello che vale meno. Attacchi il primo, deve spostarsi, e prendi il secondo.",
        },
        e2: {
          say: "Qui, re nero in e8 e torre nera in d8, sulla stessa traversa. Una torre bianca che arriva su quella traversa dà scacco al re… e punta la torre che c'è dietro.",
        },
        e3: {
          say: "La stessa cosa su una linea. La torre bianca in a1 punta la torre nera in d1, ma dietro c'è il re bianco. Questo non devi mai permetterlo.",
        },
        e4: {
          say: "In pratica, cerchi un'infilata ogni volta che due pezzi nemici sono allineati: stessa traversa, stessa colonna, stessa diagonale. Prendi l'abitudine di controllare questi allineamenti a ogni mossa.",
        },
      },
      decouverte: {
        title: "L'attacco di scoperta",
        summary: 'Un pezzo si sposta e ne scopre un altro. Due minacce in una mossa.',
        e1: {
          say: 'Guarda questo allineamento: la torre bianca in e1, il cavallo in e5 e il re nero in e8. Tutti e tre sulla colonna e.',
        },
        e2: {
          say: "Il cavallo copre la linea della torre. Ma se si sposta, la torre dà subito scacco. E il cavallo va dove vuole: può andare a catturare qualcosa mentre dall'altra parte si pensa allo scacco.",
        },
        e3: {
          say: 'Manda il cavallo in c6: dà scacco di scoperta e intanto attacca dalla sua nuova casa.',
          instruction: 'Gioca il cavallo in c6',
          hint: 'Qualsiasi mossa di cavallo libera la colonna. Scegline una.',
        },
        e4: {
          say: 'È la tattica più redditizia del gioco, perché si può rispondere a una sola minaccia alla volta, e uno scacco viene sempre prima.',
        },
        e5: {
          say: 'Il vertice del genere è lo scacco doppio: il cavallo dà scacco **e** scopre la torre. Lì nessuna difesa funziona. Niente cattura, niente pezzi in mezzo: il re deve muoversi, punto.',
        },
      },
      'elimination-defenseur': {
        title: 'Eliminare il difensore',
        summary: 'Un pezzo ben difeso? Comincia togliendo di mezzo la sua guardia.',
        e1: {
          say: 'Il pedone in e5 è difeso dal cavallo in c6. Quindi non puoi prenderlo e basta. Ma cosa succede se quel cavallo sparisce?',
        },
        e2: {
          say: "L'idea è tutta qui: invece di attaccare il bersaglio, te la prendi con il suo difensore. Sparita la guardia, il bersaglio cade da solo.",
        },
        e3: {
          say: "Per questo la Spagnola comincia con l'alfiere in b5: attacca il cavallo in c6, che difende il pedone in e5. È una minaccia indiretta, e dà forma a tutta l'apertura.",
        },
        e4: {
          say: 'Quando un pezzo nemico ti blocca, non accanirti contro di lui. Chiediti piuttosto: chi lo protegge? E attacca quello.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Scacchi, catture, minacce',
        summary:
          'La routine in tre domande che trova le mosse vincenti. Falla prima di ogni mossa.',
        e1: {
          say: "I motivi ora li conosci. Il difficile è vederli in partita, dove nessuno ti avvisa che ce n'è uno. Per questo esiste una routine in tre parole: **scacchi**, **catture**, **minacce**. In quest'ordine, dalla mossa più forzante alla meno forzante.",
        },
        e2: {
          say: 'Prima parola: scacchi. Elencali tutti, anche quelli che sembrano sciocchi. La tua donna ne ha tre: in b3, in d5 e in d8. In d8 viene presa. In b3 non guadagna nulla. E in d5?',
          instruction: 'Dai lo scacco che guadagna qualcosa',
          hint: "In d5 la donna colpisce il re in g8 e, sull'altra diagonale, la torre in a8.",
        },
        e3: {
          say: 'Il re ha dovuto spostarsi. Seconda parola: catture. Cosa è attaccato e indifeso? La torre. È tua.',
          instruction: 'Prendi la torre in a8',
          hint: 'La donna sale lungo la diagonale, da d5 ad a8.',
        },
        e4: {
          say: "Nuova posizione. Fai la routine. Scacchi? Nessuno. Catture? Nemmeno. Resta la terza parola: minacce. Cerca la mossa che attacca due cose insieme. Guarda l'alfiere e il cavallo neri, uno accanto all'altro sulla stessa traversa.",
        },
        e5: {
          say: 'Un semplice pedone può attaccarli entrambi. Quale, e dove?',
          instruction: "Attacca l'alfiere e il cavallo con un pedone",
          hint: 'Il pedone in e4 va in e5: tocca d6 e f6, e il pedone in d4 lo protegge.',
        },
        e6: {
          say: "Il cavallo si è salvato. L'alfiere non poteva salvarsi nello stesso momento. È tuo.",
          instruction: "Prendi l'alfiere in d6",
          hint: 'Il pedone in e5 cattura in diagonale, in d6.',
        },
        e7: {
          say: "Ecco la routine: scacchi, catture, minacce. Prima le tue, poi quelle avversarie. All'inizio è lenta. Dopo qualche settimana richiede due secondi, e smetti di non vedere le forchette, a tuo favore o contro.",
        },
      },
      defendre: {
        title: 'Difendersi',
        summary: 'Un pezzo sotto attacco? Quattro risposte, da provare in ordine.',
        e1: {
          say: "C'è una minaccia contro di te. Hai quattro modi di rispondere: prendere l'attaccante, bloccare la linea, scappare o contrattaccare. Provali in quest'ordine. Qui il cavallo nero in c2 dà scacco al tuo re e attacca la tua torre in a1.",
        },
        e2: {
          say: "Prima domanda: puoi prendere l'attaccante? Se il re scappa, la torre cade. Ma la tua donna tocca il cavallo.",
          instruction: 'Prendi il cavallo',
          hint: 'La donna in d1 è proprio accanto al cavallo in c2.',
        },
        e3: {
          say: 'Seconda risposta: bloccare. La torre nera ti dà scacco sulla tua prima traversa. Non puoi prenderla, e il tuo re non ha case. Devi mettere un pezzo in mezzo.',
          instruction: "Metti in mezzo l'alfiere in f1",
          hint: "L'alfiere in d3 torna in f1. Se la torre lo prende, il tuo re prende la torre.",
        },
        e4: {
          say: "Terza risposta: scappare. Il pedone in h6 attacca il tuo alfiere in g5. Un pedone vale un punto: difendere l'alfiere è inutile, il cambio ti costerebbe comunque due punti. Mettilo al sicuro.",
          instruction: "Metti l'alfiere al sicuro",
          hint: "Ritira l'alfiere, in h4 o f4 per esempio, oppure cambialo con il cavallo in f6. Ma non in h6: il pedone in g7 lo prenderebbe.",
        },
        e5: {
          say: "Quarta risposta, la più bella: il contrattacco. La donna nera attacca la tua torre in a4. Potresti spostarla. Ma prima cerca una minaccia più grande della sua: uno scacco che attacchi anche qualcos'altro.",
          instruction: 'Contrattacca con scacco',
          hint: 'Il cavallo salta in f6: scacco al re, e colpisce la donna in d7.',
        },
        e6: {
          say: 'Il re ha dovuto occuparsi dello scacco. La donna non ha avuto il tempo di prendere la tua torre. È tua.',
          instruction: 'Prendi la donna in d7',
          hint: 'Il cavallo in f6 salta in d7.',
        },
        e7: {
          say: "Ricorda l'ordine: prendere, bloccare, scappare, contrattaccare. E soprattutto, vedere la minaccia prima che arrivi. È la routine della lezione precedente, rivolta all'altra parte: prima di ogni mossa, chiediti cosa vuole fare.",
        },
      },
      sacrifice: {
        title: 'Il sacrificio',
        summary: 'Dare materiale per ottenere qualcosa di meglio: tempo, linee, un re scoperto.',
        e1: {
          say: 'Un sacrificio è dare materiale di proposito per ottenere altro: aprire una linea, esporre un re, guadagnare tre tempi di sviluppo.',
        },
        e2: {
          say: "Il sacrificio classico in f7: l'alfiere si dà per trascinare il re nero fuori dal suo riparo. Tre punti contro un pedone, ma il re finirà in mezzo alla scacchiera.",
        },
        e3: {
          say: 'Come sapere se un sacrificio è buono? Conta quello che ottieni **in mosse**, non in punti. Se servono tre mosse per riportare il re a casa, hai tre mosse di vantaggio per portare avanti i tuoi pezzi.',
        },
        e4: {
          say: 'Una regola di prudenza per chi comincia: sacrifica solo se vedi il seguito fino in fondo. Un sacrificio che non sai giustificare non è un sacrificio, è un pezzo in meno.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — imparare, giocare, migliorare a scacchi',
    ogTitle: 'Le Coup Parfait — gli scacchi, finalmente spiegati',
    androidApp: "L'app Android",
    privacy: 'Informativa sulla privacy',
    deleteAccount: 'Elimina il tuo account',
    installDesktop: 'Installa sul computer',
    about: 'Informazioni',
    admin: 'Amministrazione',
    friends: 'Amici',
    analysis: 'Analizza una partita',
    sharedAnalysis: 'Una partita analizzata',
    listen: 'Ascolta il programma',
    learn: 'Imparare',
    levelTest: 'Test di livello',
    tier: 'Il tuo livello',
    principles: 'Principi e promemoria',
    career: 'Carriera',
    leaderboard: 'Classifica',
    community: 'Comunità',
    signIn: 'Accesso',
    correspondence: 'Corrispondenza',
    credits: 'Crediti e licenze',
    editor: 'Editor di posizioni',
    train: 'Allenarsi',
    study: 'Studio',
    studies: 'Studi',
    endgames: 'Finali',
    glossary: 'Glossario',
    opponents: 'Gli avversari artificiali',
    playFriend: 'Gioca contro qualcuno',
    playLichess: 'Contro qualcuno su Lichess',
    play: 'Gioca',
    local: 'Sullo stesso schermo',
    computer: 'Contro il computer',
    computerDesc: 'Venticinque livelli, dalla primissima mossa al grande maestro.',
    liveGame: 'Partita in diretta',
    lesson: 'Partita didattica',
    watch: 'Guarda una partita',
    watchSomeone: 'Partita di {pseudo}',
    forgotten: 'Password dimenticata',
    elo: 'Calcolatore Elo',
    arbitration: 'Promemoria di arbitraggio',
    tools: 'Strumenti',
    draw: 'Sorteggio',
    stakes: 'La posta in gioco nelle aperture',
    openings: 'Aperture',
    more: 'Altro',
    settings: 'Preferenze',
    puzzles: 'Tattica',
    rush: 'Puzzle rush',
    duel: 'Duello di puzzle',
    reset: 'Nuova password',
    stats: 'Statistiche',
    tournament: 'Torneo',
    tournaments: 'Tornei',
    computerTournament: 'Torneo contro il computer',
    verify: "Conferma dell'indirizzo",
    vision: 'Colpo d’occhio',
    lessonNotFound: 'Lezione non trovata',
  },

  crash: {
    title: 'Le Coup Parfait non è riuscito ad avviarsi',
    blurb: "L'applicazione stessa ha avuto un problema. Riprovando si ricarica tutto.",
    retry: 'Riprova',
    reference: "Riferimento dell'incidente:",
  },

  bits: {
    challengeFrom: '{pseudo} ti sfida a una partita',
    unrecognisedFormat: 'Formato non riconosciuto',
    paste: 'Incolla',
    asImage: 'Immagine',
    flip: 'Gira',
    clear: 'Svuota',
    remove: 'Rimuovi',
    toMove: 'Tratto',
    beforeEachMove: 'Prima di ogni mossa',
    except: 'Tranne',
    syllabus: 'Programma',
    refresh: 'Aggiorna',
    chapter: 'Capitolo',
    undo: 'Annulla',
    options: 'Opzioni',
    seeMyTier: 'Vedi il mio livello',
    whichGames: 'Quali partite mostrare',
    watch: 'Guarda',
    back: 'Indietro',
    startPosition: 'Posizione iniziale',
    aNameAndPassword: 'un nome utente e una password',
    freeNoEmail: 'gratis, senza e-mail obbligatoria',
    playArrow: 'Gioca →',
    nextMove: 'Mossa successiva',
    toEnd: 'Fine',
    capturedPieces: 'Pezzi catturati',
    send: 'Invia',
    goDeeper: 'Approfondisci',
    service: 'Servizio',
    load: 'Carica',
    mainNav: 'Navigazione principale',
    sections: 'Sezioni',
    needsAccount: 'richiede un account',
    quickNav: 'Navigazione rapida',
    secondaryLinks: 'Link secondari',
    erase: 'Cancella',
    invitation: 'Invito',
    notification: 'Notifica',
    giveUp: 'Rinuncia',
    reset: 'Reimposta',
    analyse: 'Analisi',
    goPlay: 'Vai a giocare',
    deadLinkShort: 'Link inutilizzabile',
    newRecord: 'Nuovo record!',
    show: 'Mostra',
    hide: 'Nascondi',
  },

  rest: {
    boardFixSquares: 'Da correggere sulla scacchiera: {cases}.',
    doorLearn: 'Imparare gli scacchi da zero',
    doorAnalyse: 'Analizza una partita',
    doorComputer: 'Giocare contro il computer',
    createAccount: 'Crea un account',
    community: 'Comunità',
    communityIntro:
      'Gli altri giocatori e ciò che fai con loro: confrontarti, ritrovarvi e guardare cosa dicono le tue partite del tuo gioco.',
    leaderboardBlurb:
      'Chi gioca qui e a che livello. Ogni cadenza ha la sua classifica, i puzzle contano a parte.',
    friendsBlurb:
      'La tua rubrica: chi è online, chi ti ha sfidato e il link di invito per chi non ha ancora un account.',
    statsBlurb:
      "Cosa dicono le tue partite del tuo gioco: l'apertura che rende meno, la cadenza che ti si addice, l'ora in cui giochi male.",
    serverDown: 'Il server non è raggiungibile.',
    changeAvatar: 'Cambia avatar',
    pickAvatar: 'Scegli un avatar',
    yourAvatar: 'Il tuo avatar',
    subscribeFailed: "Impossibile salvare l'iscrizione.",
    browserRefused: "Il browser ha rifiutato l'iscrizione.",
    settingNotSaved: "L'impostazione non è stata salvata.",
    sendFailed: 'Invio non riuscito.',
    requestFailed: 'La richiesta non è riuscita.',
    replayAnswer: 'Riascolta la risposta',
    askPlaceholder: 'Fai la tua domanda…',
    askAboutPosition: 'Fai la tua domanda su questa posizione',
    driverChessnutUsb: 'Chessnut via cavo',
    driverChessnutUsbModels: 'Air, Air+, Pro (sperimentale)',
    driverMillenniumUsb: 'Millennium via cavo',
    driverMillenniumUsbModels: 'ChessLink via USB',
    driverPegasusModels: 'rilevamento di presenza, con LED',
    driverDgtModels: 'e-Board, Smart Board, USB-C (senza LED)',
    noBluetooth: 'Questo browser non supporta il Bluetooth.',
    noHid: 'Questo browser non supporta WebHID.',
    noSerial: 'Questo browser non supporta Web Serial.',
    noStreams: 'La porta seriale non consente né lettura né scrittura.',
    connectFailed: 'Connessione impossibile.',
    gattFailed: 'Connessione GATT non riuscita.',
    noCardChosen: 'Nessuna scacchiera scelta.',
    cardDisconnected: 'Scacchiera scollegata.',
    cardDisconnectedWhy: 'Scacchiera scollegata: {raison}',
    boardMismatch: 'La scacchiera non corrisponde alla partita. Rimetti i pezzi al loro posto.',
    levelBeginner: 'Principiante',
    levelIntermediate: 'Intermedio',
    levelAdvanced: 'Avanzato',
    copyPosition: 'Copia la posizione (Ctrl+Shift+C)',
    positionCopied: 'Posizione copiata',
    copyFailed: 'Impossibile copiare',
    clipboardRefused: "Il browser non ha consentito l'accesso agli appunti.",
    searchPlayer: 'Cerca un giocatore…',
    searchPlayerAria: "Cerca un giocatore nell'elenco",
    nobodyByThatName: "Nessuno con questo nome nell'elenco.",
    whiteToMove: 'Muove il Bianco',
    blackToMove: 'Muove il Nero',
    whiteFlagged: 'Tempo scaduto: cade la bandierina del Bianco.',
    blackFlagged: 'Tempo scaduto: cade la bandierina del Nero.',
    promotionChoice: 'Scelta del pezzo di promozione',
    chapterDone: 'Capitolo completato',
    wellPlayed: 'Ben giocato',
    hideOpening: "Nascondi il nome dell'apertura",
    hideOpeningTitle: 'Nascondi (si riattiva nelle impostazioni)',
    won: 'vinta',
    lost: 'persa',
    drawn: 'patta',
    noResult: 'senza risultato',
    white: 'Bianco',
    black: 'Nero',
    rowStart: "Vedi l'inizio della fila",
    rowNext: 'Vedi il resto della fila',
    maiaDown: 'Maia non è raggiungibile.',
    engineCouldntPlay: 'Il motore non è riuscito a giocare. Riprova o ricarica la pagina.',
    unreadableResponse: 'Risposta illeggibile dal fornitore.',
    noStream: 'Il fornitore non ha inviato alcun flusso.',
    evalOverTime: 'Andamento della valutazione durante la partita',
    previousMove: 'Mossa precedente',
    seeYouSoon: 'A presto!',
    installApp: "Installa l'applicazione",
    theOpponent: "l'avversario",
    theComputer: 'il computer',
    justNow: 'proprio ora',
    liveServerDown:
      'Il server delle partite non è raggiungibile. Nel frattempo gioca contro il computer.',
    explorer: "L'esploratore",
    openingExplorer: 'Esploratore delle aperture',
    computerTournament: 'Torneo contro il computer',
    today: 'oggi,',
    ratingCurveAria:
      "Punteggio {categorie}: {depart} all'inizio, {arrivee} oggi, su {parties} partite.",
    askEngineConfirm:
      "Chiedere al motore la mossa migliore?\n\nL'avversario verrà avvisato nella chat della partita.",
  },

  catalog: {
    setStauntonHint: 'Lo standard da torneo dal 1849.',
    setMeridaHint: 'Contorni netti, molto leggibile in piccolo.',
    setAlphaHint: 'Sagome piene, senza dettagli superflui.',
    setChessnutHint: 'Sobrio e attuale.',
    setFantasy: 'Fantasia',
    setFantasyHint: 'Volumi scolpiti, ombre morbide.',
    setCeltic: 'Celtico',
    setCelticHint: 'Intrecci e tratti incisi.',
    setSpatial: 'Spaziale',
    setSpatialHint: 'Forme futuristiche in prospettiva.',
    setRhosHint: 'Colori piatti, pubblico dominio.',
    setPixelHint: 'Un omaggio alle scacchiere a 8 bit.',
    setLetter: 'Lettere',
    setLetterHint: 'Solo le iniziali: massima leggibilità.',
    boardAurore: 'Aurora',
    boardNoyer: 'Noce',
    boardMarbre: 'Marmo',
    boardArdoise: 'Ardesia',
    boardMousse: 'Muschio',
    boardPapier: 'Carta',
    boardNeon: 'Neon',
    boardSepia: 'Seppia',
    matIvory: 'Avorio',
    matMarble: 'Marmo',
    matGlass: 'Vetro',
    colClassic: 'Avorio ed ebano',
    colClassicHint: 'I colori di un vero set da torneo.',
    colPure: 'Bianco e nero',
    colPureHint: 'Contrasto massimo, nessuna ambiguità.',
    colWood: 'Acero e noce',
    colWoodHint: 'Due legni, caldi.',
    colMarble: 'Marmo',
    colMarbleHint: 'Freddo e minerale.',
    colTheme: 'Segui il tema',
    colThemeHint: 'I pezzi prendono i colori della scacchiera.',
    colCustom: 'Personalizzato',
    colCustomHint: 'Scegli tu i due colori.',
    careerGate: 'La carriera richiede un account',
    careerGateWhy:
      'Dodici capitoli e progressi che restano: non avrebbe senso se sparissero chiudendo la scheda.',
    careerGain1: 'Le tue stelle, il tuo rango e i tuoi traguardi conservati',
    careerGain2: 'Riprendere da dove eri, su qualsiasi dispositivo',
    careerGain3: 'Un avversario tarato sul tuo livello reale, capitolo dopo capitolo',
    tourneyGate: 'I tornei richiedono un account',
    tourneyGateWhy:
      "Un'arena abbina i giocatori per più turni: deve poterti ritrovare tra una partita e l'altra.",
    tourneyGain1: "Creare un'arena e iscrivere altri giocatori",
    tourneyGain2: "Una classifica che prosegue da un turno all'altro",
    tourneyGain3: 'Tornei in solitaria contro il computer, con la loro tabella',
    friendsGate: 'La lista amici richiede un account',
    friendsGateWhy: 'Gli amici si trovano con il nome utente: serve averne uno.',
    friendsGain1: 'Sfidare qualcuno con un clic, senza passare da un link',
    friendsGain2: 'Vedere chi è online e chi aspetta la tua mossa',
    friendsGain3: 'Un link di invito a tuo nome',
    corrGate: 'La corrispondenza richiede un account',
    corrGateWhy:
      'Una partita che dura giorni deve riconoscerti a ogni ritorno, altrimenti si perde alla prima scheda chiusa.',
    corrGain1: 'Più partite in corso, al tuo ritmo',
    corrGain2: 'Un contatore che dice dove tocca a te',
    corrGain3: 'Niente da lasciare aperto tra due mosse',
    statsGate: 'Le statistiche richiedono un account',
    statsGateWhy:
      'Si calcolano sulle tue partite salvate: senza account nessuna partita è di qualcuno.',
    statsGain1: 'La tua precisione e il tuo Elo stimato, partita dopo partita',
    statsGain2: 'Le tue aperture più giocate e i loro risultati',
    statsGain3: 'La fase della partita che ti costa più punti',
    studiesGate: 'Gli studi richiedono un account',
    studiesGateWhy:
      "Uno studio è tuo e si ritrova da una sessione all'altra: bisogna sapere di chi è.",
    studiesGain1: 'Posizioni annotate, conservate e riprese',
    studiesGain2: 'Le tue varianti conservate con i commenti',
    dailyGate: 'La sfida del giorno richiede un account',
    dailyGateWhy:
      'La stessa posizione per tutti, una volta al giorno: è una serie, e una serie si conta nel tempo.',
    dailyGain1: 'I tuoi giorni di fila e il tuo record',
    dailyGain2: 'Gli obiettivi del giorno e i loro punti',
    dailyGain3: 'I puzzle normali restano liberi e illimitati',
  },

  announce: {
    fromTeam: 'Una parola dal team',
    forYou: 'Messaggio per te',
    signed: 'da {auteur}',
    dismiss: 'Chiudi questo messaggio',
  },

  admin: {
    title: 'Amministrazione',
    tabTools: 'Strumenti',
    halfMovesGames: '{n} partite',
    announceSend: 'Invia',
    notFound: 'Questa pagina non esiste',
    tryAgain: 'Riprova tra un attimo.',
    serverDown: 'Il server non è raggiungibile.',
    modeComputer: 'Contro il computer',
    modeTournament: 'Torneo',
    modeCorrespondence: 'Corrispondenza',
    paceRapid: 'Rapid',
    paceClassical: 'Classica',
    puzzles: 'Tattica',
    statusCheckmate: 'Scacco matto',
    statusResign: 'Abbandono',
    statusTimeout: 'Tempo scaduto',
    statusStalemate: 'Stallo',
    filterAll: 'Tutti',
    filterOnline: 'In linea',
    actionImpossible: 'Azione impossibile.',
    search: 'Cerca',
    online: 'online',
    gamesCount: '{n} partite',
    password: 'Password',
    onlineMeasure: 'In linea',
    toFix: 'Da correggere',
    recentGames: 'Ultime partite',
    white: 'Bianco',
    black: 'Nero',
    deleteGame: 'Elimina questa partita',
  },

  parts: {
    avatarChess: 'Scacchi',
    avatarChessHint: 'I pezzi del gioco, per restare in tema.',
    avatarAnimals: 'Animali',
    avatarAnimalsHint: 'I più riconoscibili in piccolo.',
    avatarCreatures: 'Creature',
    avatarCreaturesHint: "Per chi preferisce l'immaginario.",
    avatarNature: 'Natura',
    avatarNatureHint: 'Semplice, leggibile, senza pretese.',
    avatarObjects: 'Oggetti',
    avatarObjectsHint: "Un po' di carattere, senza mascotte.",
    checkmate: 'Scacco matto',
    gains: 'Guadagna {n} punti',
    gainsOne: 'Guadagna {n} punto',
    loses: 'Perde {n} punti',
    losesOne: 'Perde {n} punto',
    evenTrade: 'Cambio alla pari',
    safeSquare: 'Casa sicura',
    withCheck: ' · scacco',
    defaultVoice: 'voce predefinita',
    systemDefaultVoice: 'voce predefinita del sistema',
    neuralDown: 'Il server della voce neurale non risponde.',
    engineSlow: 'Il motore impiega troppo ad avviarsi.',
    engineStopped: 'Motore fermato',
    engineNotStarted: 'Motore non avviato',
    analysisCancelled: 'Analisi annullata',
    positionRejected: 'Posizione non valida: il motore non può analizzarla.',
    iaUnreadable: 'Risposta illeggibile dal fornitore.',
    iaNoStream: 'Il fornitore non ha inviato alcun flusso.',
    loading3d: 'Caricamento 3D…',
    iaModelUnavailable:
      'Questo modello non è disponibile per la tua chiave. Scegline un altro dalla lista.',
    iaKeyRefused: 'La tua chiave è stata rifiutata. Controllala nelle impostazioni.',
    iaOutOfCredit: 'Il tuo credito presso questo fornitore è esaurito.',
    iaNoSuchModel: 'Questo modello non esiste presso questo fornitore. Scegline un altro.',
    iaTooMany: 'Troppe richieste di seguito. Lascia passare qualche secondo.',
    iaUnreachable:
      'Servizio irraggiungibile. Se gira sul tuo computer, permettigli di rispondere alle pagine web (variabile OLLAMA_ORIGINS per Ollama).',
    iaTimeout: 'Il fornitore ha impiegato troppo a rispondere.',
    iaPickModel: 'Scegli prima un modello.',
    iaEnterKey: 'Inserisci prima la tua chiave.',
    iaServerError: 'Il fornitore è in difficoltà (errore {code}). Riprova tra poco.',
    iaNoProvider: 'Nessun fornitore configurato.',
  },

  common: {
    readMore: 'Leggi di più',
    moveNumber: 'Mossa {n}',
    moveNumberLower: 'mossa {n}',
    by: 'di {nom}',
    assistant: 'Assistente',
    evaluation: 'Valutazione: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Bianco',
    black: 'Nero',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Rapid',
    classical: 'Classica',
    correspondence: 'Corrispondenza',
    puzzle: 'Tattica',
    versus: 'contro {nom}',
    loading: 'Caricamento…',
    error: 'Errore',
    retry: 'Riprova',
    cancel: 'Annulla',
    confirm: 'Conferma',
    close: 'Chiudi',
    save: 'Salva',
    back: 'Indietro',
    next: 'Avanti',
    previous: 'Precedente',
    copy: 'Copia',
    copied: 'Copiato!',
    share: 'Condividi',
    yes: 'Sì',
    no: 'No',
    of: 'di',
    you: 'Tu',
    computer: 'Computer',
    guest: 'Ospite',
    anonymous: 'Anonimo',
  },
}
