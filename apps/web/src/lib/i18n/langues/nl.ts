/**
 * Nederlands.
 *
 * Les Pays-Bas comptent parmi les pays où l'on joue le plus par habitant, et le
 * néerlandais a donné son nom à une défense et à toute une école — Euwe, Timman,
 * Giri. Traduction complète.
 */

import type { Traduction } from '../dictionary.ts'

export const nl: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Vind hem. Elke keer.',
    description:
      'Het vrije schaakplatform: begeleide lessen met stem, zet voor zet uitgelegde analyse, partijen tegen de computer of met vrienden. Gratis, zonder reclame, zonder verplicht account.',
  },

  nav: {
    restOfSection: 'De rest van de rubriek {rubrique}',
    home: 'Start',
    play: 'Spelen',
    career: 'Carrière',
    careerHint: 'Twaalf hoofdstukken, van de eerste zet tot de eerste duidelijke winst',
    puzzles: 'Puzzels',
    openings: 'Openingen',
    endgames: 'Eindspelen',
    analysis: 'Analyse',
    vision: 'Bordblik',
    glossary: 'Woordenlijst',
    glossaryIntro:
      '{n} termen in gewone woorden uitgelegd: de regels, het materiaal, de fasen van de partij en de motieven die de coach in je partijen herkent en benoemt. {illustres} ervan zijn op een bord te zien: hun naam heeft een stip. De luidspreker rechts van elk woord leest de uitleg voor.',
    famRegles: 'Regels',
    famPieces: 'Stukken en materiaal',
    famPhases: 'Fasen van de partij',
    famEvaluation: 'Evaluatie en spel',
    famMotifs: 'Tactische motieven',
    leaderboard: 'Ranglijst',
    friends: 'Vrienden',
    editor: 'Editor',
    studies: 'Studies',
    settings: 'Voorkeuren',
    signIn: 'Inloggen',
    signUp: 'Account aanmaken',
    signOut: 'Uitloggen',
    menu: 'Menu',
    community: 'Gemeenschap',
    tools: 'Hulpmiddelen',
    more: 'Meer',
    moreHint: 'Gemeenschap, hulpmiddelen, account en instellingen',
    account: 'Account',
    about: 'Over',
    credits: 'Credits en licenties',
    installDesktop: 'Op de computer installeren',
    privacy: 'Privacy',
    admin: 'Beheer',
    updatesAvailable: '{n} update(s) beschikbaar',
    vsComputer: 'Tegen de computer',
    vsFriend: 'Tegen iemand',
    lichess: 'Tegen iemand op Lichess',
    localGame: 'Met z’n tweeën op dit scherm',
    correspondence: 'Mijn correspondentiepartijen',
    tournaments: 'Toernooien',
    watch: 'Een partij bekijken',
    lessons: 'Begeleide lessen',
    palier: 'Jouw niveau',
    principes: 'Principes en geheugensteun',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Dagelijkse uitdaging',
    analyseGame: 'Een partij analyseren',
    stats: 'Statistieken',
    myProfile: 'Mijn profiel',
    clock: 'Klok',
    eloCalculator: 'Elo-calculator',
    draw: 'Loting',
    arbiter: 'Arbitragehulp',
    vsComputerHint: '20 niveaus, 7 persoonlijkheden',
    vsFriendHint: 'een link, of meerdere dagen per zet',
    lichessHint: 'echte tegenstanders, op elk uur',
    localGameHint: 'met z’n tweeën, op één apparaat',
    clockHint: 'de klok voor je partij op een echt bord',
    eloCalculatorHint: 'wat een toernooi je oplevert of kost',
    drawHint: 'kleuren, paringen, startvolgorde',
    arbiterHint: 'de regels waarover ruzie ontstaat, op één pagina',
    correspondenceHint: 'de partijen waarin jij aan zet bent',
    tournamentsHint: 'een arena: je komt en gaat wanneer je wilt',
    leaderboardHint: 'wie hier speelt, en hoe sterk',
    friendsHint: 'je adresboek en de ontvangen uitdagingen',
    statsHint: 'wat je partijen over je spel zeggen',
    watchHint: 'de lopende partijen',
    lessonsHint: '{n} lessen, van nul tot een repertoire',
    palierHint: 'wat je op jouw niveau punten kost',
    principesHint: 'de geheugensteun vóór elke zet, en de principes',
    openingsHint: '3810 benoemde openingen',
    endgamesHint: '3568 gesorteerde stellingen',
    visionHint: 'velden in één oogopslag herkennen',
    glossaryHint: 'het vakjargon, uitgelegd',
    puzzlesHint: 'tactiek, op jouw niveau',
    puzzleRushHint: 'zo veel mogelijk, tegen de klok',
    puzzleDuel: 'Puzzelduel',
    puzzleDuelHint: 'tegen iemand die je kent, in drie minuten',
    dailyChallengeHint: 'dezelfde stelling voor iedereen',
    analyseGameHint: 'zet voor zet, met de redenen',
    studiesHint: 'jouw becommentarieerde stellingen',
    editorHint: 'een stelling opzetten',
    levelTest: 'Niveautest',
    levelTestHint: 'zes minuten om te weten waar je staat',
    progress: 'Beter worden',
    listen: 'Het programma beluisteren',
    listenHint: 'de lessen, hardop voorgelezen',
    groupLearn: 'Leren',
    groupTrain: 'Oefenen',
    groupReference: 'Naslag',
  },

  home: {
    statsLevels: 'niveaus van tegenstanders, van {min} tot {max} Elo',
    statsTablebase: 'stukken: eindspelen perfect opgelost',
    heroTitle: 'Schaken, eindelijk uitgelegd.',
    heroSubtitle:
      'Een engine die niet alleen zegt welke zet je moet spelen, maar **waarom**. Een stem die je begeleidt. En nul euro, voor altijd.',
    ctaGuest: 'Zonder registratie',
    features: {
      coachTitle: 'Een coach die praat',
      coachBody:
        'Elke zet wordt hardop becommentarieerd. De penning, de vork, het achterstemat: je hoort ze noemen op het moment dat ze op je bord verschijnen.',
      analysisTitle: 'Uitgelegde analyse',
      analysisBody:
        'Stockfish 19 draait op volle kracht op de server. Elke fout wordt ingedeeld, de beste zet getoond — en vooral: de reden staat er voluit.',
      levelsTitle: '20 niveaus, 7 karakters',
      levelsBody:
        'Van 100 tot 3200 Elo. Tegenstanders met een eigen stijl: de een stormt, de ander verstikt, een derde offert alles. Kies je sparringpartner.',
      dataTitle: 'Miljoenen stellingen',
      dataBody:
        '3810 benoemde openingen, zes miljoen beoordeelde en gelabelde puzzels, perfecte eindspelen tot zeven stukken. Alles rechtenvrij.',
      friendsTitle: 'Je vrienden, met één link',
      friendsBody:
        'Maak een partij, deel het adres, speel. Geen registratie voor de gast, geen reclame, geen limiet.',
      freeTitle: '100 % gratis, 100 % vrij',
      freeBody:
        'Geen betaalde functies, geen trackers, geen doorverkochte gegevens. De code valt onder de AGPL: host hem zelf als je wilt.',
    },
    badge: '100% gratis · open source · zonder reclame',
    heroTitleTop: 'Schaken,',
    heroTitleBottom: 'eindelijk uitgelegd.',
    noSignup: 'Geen registratie nodig om te spelen of te leren.',
    accountBefore: 'Een account —',
    accountLink: 'gratis, een gebruikersnaam en een wachtwoord',
    accountAfter:
      '— voegt de dagelijkse uitdaging toe, je reeks, je rating per speeltempo en de geschiedenis van je partijen.',
    goFurther: 'Verder gaan',
    statsGames: 'gespeelde partijen',
    statsPuzzles: 'beschikbare puzzels',
    statsOpenings: 'vastgelegde openingen',
    startTitle: 'Waar begin je?',
    discoverTitle: 'Schaken is nieuw voor mij',
    discoverHint: 'Eerste les · {lecon} · {minutes} min',
    knowTitle: 'Ik kan al schaken',
    knowHint: 'Niveautest · {n} stellingen',
    playTitle: 'Ik wil gewoon spelen',
    playHint: 'Tegen de computer · {n} niveaus · zonder account',
    catalogTitle: 'Genoeg om jarenlang beter te worden',
    dailyNeedsAccount: 'Vereist een gratis account — dat houdt je dagreeks bij',
  },

  opponent: {
    levelBadge: '≈ {elo} · nr. {niveau}',
    notFound: 'Tegenstander niet gevonden',
    metaTitle: '{nom} — kunstmatige tegenstander',
    all: 'Alle tegenstanders',
    galleryIntro:
      'Zeven karakters, verspreid over {total} niveaus. Elk beoordeelt zetten op eigen wijze, en de pagina toont de cijfers en hoe je wint.',
    whereYouMeet: 'Waar je hem tegenkomt',
    atLevel: 'Op niveau {numeros} van {total}, dus {min} Elo.',
    atLevels: 'Op de niveaus {numeros} van {total}, dus {min} tot {max} Elo.',
    playAgainst: 'Speel tegen {nom}',
    character: 'Zijn karakter',
    characterHint:
      'Wat zijn beoordeling bij een zet optelt of aftrekt, in honderdsten van een pion. Dat getal laat hem zo spelen.',
    noBias:
      'Geen enkele voorkeur, op geen enkele as. De enige van de groep, en dat maakt hem zo lastig.',
    howToBeat: 'Hoe je wint',
  },

  credits: {
    title: 'Credits en licenties',
    engines: 'Engines en regels',
    datasets: 'Gegevens',
    assets: 'Beeld en geluid',
    libraries: 'Bibliotheken',
    intro:
      'Le Coup Parfait zou niet bestaan zonder het vrije werk van anderen. Alles hieronder wordt volgens zijn licentie hergebruikt, en deze pagina hoort daarbij: meerdere licenties eisen uitdrukkelijk naamsvermelding.',
    licenceTitle: 'De licentie van Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait valt onder de',
    licenceStrong: 'GNU Affero General Public License v3 of later',
    licenceAfter:
      '. Dat is geen toeval: Stockfish valt onder de GPL, en elk werk dat het bevat moet een verenigbare licentie kiezen. De AGPL voegt een beslissende bepaling toe voor een onlinedienst: wie een aangepaste versie host, moet de broncode publiceren.',
    licenceConcretely:
      'In de praktijk: je mag het gebruiken, aanpassen, voor je vrienden hosten en verder verspreiden. De enige plicht is dat de volgenden hetzelfde mogen.',
    nonCommercialBefore: 'Stukkensets onder de licentie',
    nonCommercialAfter:
      '(niet-commercieel gebruik) zijn bewust weggelaten, hoe mooi ze ook zijn: hun bepaling zou vrije verspreiding onmogelijk maken.',
    moreAboutProject: 'Meer over het project',
    by: 'door {auteur}',
    librariesCount: 'De {n} bibliotheken die in de app zitten.',
  },

  play: {
    title: 'Spelen',
    vsComputer: 'Tegen de computer',
    vsComputerBlurb: 'Vijfentwintig niveaus, van de allereerste zet tot grootmeester.',
    vsFriend: 'Tegen iemand',
    vsFriendBlurb: 'Van vijftien seconden tot veertien dagen per zet. Een link, of een vriend.',
    localGame: 'Op hetzelfde scherm',
    localBlurb: 'Twee spelers, één apparaat.',
    watchGame: 'Een partij bekijken',
    watchBlurb: 'Volg live de partijen die anderen zijn begonnen, zet voor zet.',
    correspondence: 'Per correspondentie',
    correspondenceShort: 'een zet wanneer je kunt, over meerdere dagen',
    correspondenceBlurb: 'Een zet wanneer het uitkomt, over dagen. Niemand wacht voor zijn scherm.',
    arena: 'Arena',
    arenaBlurb:
      'Een toernooi waar je komt en gaat wanneer je wilt, met een nieuwe paring na elke partij.',
    lobbyIntro:
      'Tegen de machine om in je eigen tempo te oefenen, tegen een vriend voor de lol, of met zijn tweeën op één scherm.',
    vsComputerDetail: '20 niveaus · 7 persoonlijkheden · van 100 tot 3200 Elo',
    vsFriendDetail: 'Van 15 seconden tot 14 dagen per zet · een link of een vriend',
    correspondenceDetail: 'Een zet wanneer je kunt · 1 tot 14 dagen per zet',
    localDetail: 'Het bord draait na elke zet als je dat wilt',
    arenaDetail: 'Kom wanneer je wilt, ga wanneer je wilt',
    watchDetail: 'Lopende partijen, zet voor zet gevolgd',
    opponentsTitle: 'Je kunstmatige tegenstanders',
    opponentsHint:
      'Ze spelen echt allemaal anders: bij het kiezen van een zet neigt elk naar wat hij graag doet.',
    allPortraits: 'Alle portretten',
    white: 'wit',
    black: 'zwart',
    timeControl: 'Speeltempo',
    start: 'De partij beginnen',
  },

  computer: {
    back: 'Terug naar de moduskeuze',
    intro: '{n} niveaus, {p} persoonlijkheden. Kies een tegenstander net boven je niveau.',
    badFen: 'Deze stelling is niet speelbaar.',
    badFenHint:
      'Misschien ontbreekt een koning, of staat een kant al schaak. De partij begint gewoon.',
    resume: 'Je hebt een lopende partij',
    resumeDetail:
      'Tegen {moteur}, niveau {niveau} · met {couleur} · {coups} halve zetten, {depuis}.',
    forget: 'Vergeten',
    step1: 'Tegen wie speel je?',
    opponentGroup: 'Tegenstander',
    noneBeaten: 'Nog geen niveau verslagen. Begin met het eerste — het leert tegelijk met jou.',
    bestBeaten: 'Hoogste verslagen niveau:',
    winsOf: '{victoires} overwinningen in {parties} partijen.',
    oneWinOf: '{victoires} overwinning in {parties} partijen.',
    nextToBeat: 'Speel tegen niveau {niveau}, het volgende om te verslaan',
    playStyle: 'Speelstijl',
    styleHuman: 'Menselijk (Maia)',
    styleHumanHint: 'Een netwerk getraind op miljoenen echte partijen',
    styleEngine: 'Engine (Stockfish)',
    styleEngineHint: 'De sterkste ter wereld, afgeremd tot het gekozen niveau',
    styleHumanNote: 'Maia maakt de fouten die mensen op dat niveau echt maken.',
    styleEngineNote: 'Stockfish speelt nauwkeurig en doet dan ineens een zwakke zet.',
    styleOutOfRange:
      'Maia leerde van partijen van mensen tussen {min} en {max} Elo en speelt daar niet buiten: op niveau {niveau} speelt Stockfish. Kies voor Maia een niveau tussen {premier} en {dernier}.',
    step2: 'Je kleur en het speeltempo',
    yourColour: 'Je kleur',
    colour: 'Kleur',
    whiteStarts: 'Wit begint. Wissel af om te leren.',
    randomColour: 'Willekeurige kleur',
    step3: 'Tijdens de partij',
    ratedNeedsAccount: 'Vereist een account: daar hoort de rating bij.',
    ratedHint:
      'De uitslag past je rating in dit tempo aan. In ruil daarvoor: geen zetten terugnemen, geen hints, geen commentaar.',
    commentaryEach: 'Elke zet becommentariëren',
    commentaryRated: 'Niet beschikbaar in een partij om rating: het commentaar toont de beste zet.',
    commentaryHint:
      'Wat je zet waard is, de beste opties en waarom, hardop voorgelezen. Aanbevolen als je begint.',
    commentaryOpponent: 'Ook de tegenstander becommentariëren',
    commentaryOpponentHint:
      'Twee keer zoveel commentaar. Meer om een partij te ontleden dan om haar te spelen.',
    summaryRated: 'partij om rating',
    summaryCoach: 'coach aan',
    summaryPlain: 'zonder commentaar',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Engine laden…',
    thinking: 'denkt na…',
    engineLevel: 'Niveau {niveau}',
    backToGame: 'Terug naar de partij',
    continuePlays: 'Doorgaan — {adversaire} speelt',
    reviewingGame: 'Je bekijkt de partij opnieuw. Er wordt niets gewist.',
    reviewingMove: 'Je bekijkt de partij opnieuw — zet {coup}. Er wordt niets gewist.',
    shouldHavePlayed:
      'Je had {conseille} moeten spelen in plaats van {joue} — de blauwe pijl toont die zet in de vorige stelling, niet een zet voor nu.',
    enginePreferred:
      'Je zet is prima. De engine gaf net de voorkeur aan {conseille} — de blauwe pijl toont die in de vorige stelling, niet als zet voor nu.',
    gameOptions: 'Partijopties',
    yourMove: 'Jouw zet',
    advisedMove: 'Aanbevolen zet (nr. {rang})',
    evaluation: 'Evaluatie: {score}.',
    expectedLine: 'Verwacht vervolg: {coups}.',
    engineTop: 'De engine zet hem op deze diepte bovenaan.',
    hintFailed: 'Er kan nu geen hint worden berekend.',
    hintTitle: 'Vraag de engine om de beste zet',
    undoTitle: 'Neemt je laatste zet en het antwoord van de computer terug',
    undoAria: 'Je laatste zet terugnemen',
    backToChapter: 'Terug naar hoofdstuk {n}',
    backToTournament: 'Terug naar het toernooi',
    otherSession: 'Andere sessie',
    usedHint:
      'je vroeg een hint. Geen rating, carrière of dagopdracht, maar je verliest ook niets.',
    usedTakeback:
      'je nam een zet terug. Geen rating, carrière of dagopdracht, maar je verliest ook niets.',
    ratedAnnounceFailed: 'deze partij telt niet voor de rating',
    ratedAnnounceFailedHint:
      'De server kon de aankondiging niet opslaan. Ga terug en begin de partij opnieuw, zodat ze meetelt.',
    unratedNoOpponent: 'de tegenstander heeft geen bekende Elo.',
    unratedUnverifiable:
      'winst op tijd of door opgave van de computer is niet op het bord te zien: niets kan dat controleren.',
    unratedSetupPosition: 'de partij begon niet vanuit de beginstelling.',
    unratedNotAnnounced: 'ze was niet vooraf aangemeld. Start opnieuw via de instellingen.',
    unratedMismatch: 'ze klopt niet met de aanmelding: niveau, tempo of kleur is veranderd.',
    unratedTooFast: 'ze ging te snel om echt gespeeld te zijn.',
    unratedTooShort: 'ze telt minder dan tien halve zetten.',
    unratedTooSoon: 'slechts één partij om rating per minuut.',
    unratedOpponentMoves:
      'de ontvangen zetten zijn niet die van de server. De partij blijft in je geschiedenis.',
    ratedServerLost:
      'De server reageert niet meer. De partij gaat door, maar telt niet voor je rating.',
    unratedUnavailable: 'de ratingdienst was niet beschikbaar. De partij is bewaard.',
    unratedUnknown: 'de server heeft haar niet geteld.',
    tcMinutes: '{m} min',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Zonder limiet',
    tcHelp3: 'Drie minuten elk, zonder increment. Voor de reflexen.',
    tcHelp5: 'Vijf minuten elk, zonder increment.',
    tcHelp5i3: 'Vijf minuten om te beginnen, drie seconden erbij per zet.',
    tcHelp10: 'Tien minuten elk: het juiste tempo om te leren.',
    tcHelp10i5: 'Tien minuten om te beginnen, vijf seconden erbij per zet.',
    tcHelp15i10: 'Vijftien minuten, tien seconden per zet: tijd om te rekenen.',
    tcHelp30: 'Dertig minuten elk, voor een echte lange partij.',
    tcHelpNone: 'Geen klok. Neem alle tijd die je nodig hebt.',
    opponentStrength: '≈ {elo} Elo · niveau {n} van {total}',
    ladderLabel: 'Kies het niveau van de tegenstander, van 1 tot {n}',
    ladderCard: 'Niveau {n}, {nom}, ongeveer {elo} Elo',
    ladderLevel: 'Niveau {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'al verslagen',
    ladderTier: 'Trede “{palier}”. Niet zeker van je niveau?',
    ladderTest: 'De niveautest vertelt het je',
    sessionToggle: 'Themasessie',
    sessionHint: 'Een thema vooraf en een overzicht van waar het voorkwam.',
    sessionRated: 'Niet in partijen om rating: een sessie is oefening.',
    leaveTitle: 'De lopende partij verlaten?',
    leaveHint: 'Je gaat terug naar de instellingen om een nieuwe te starten.',
    leaveAction: 'Partij verlaten',
    sessionThemes: "Thema's voor het niveau “{palier}”",
    ratedSession: 'Niet beschikbaar in een themasessie: dit is oefening.',
    summarySession: 'Sessie “{theme}”',
  },

  live: {
    errors: {
      tooFast: 'Te veel acties tegelijk. Wacht even.',
      missingSlug: 'De partijcode ontbreekt.',
      linkUsed: 'Deze link hoort bij een afgelopen partij. Maak een nieuwe.',
      serverFull: 'De server zit vol met partijen. Probeer het zo nog eens.',
      tooManyRooms: 'Je hebt al te veel open partijen. Rond er eerst een af.',
      notAPlayer: 'Je speelt niet mee in deze partij.',
      notPlaying: 'De partij is niet bezig.',
      notYourTurn: 'Je bent niet aan zet.',
      flagged: 'De tijd is om.',
      illegal: 'Ongeldige zet.',
      unknown: 'De server weigerde het verzoek.',
    },
    connecting: 'Verbinden met de partij…',
    gameLabel: 'Partij {slug}',
    serverDown: 'Spelserver onbereikbaar',
    serverDownHint:
      'De livedienst antwoordt niet. Speel intussen tegen de computer: dat werkt volledig in je browser.',
    reconnecting:
      'Verbinding verbroken, opnieuw verbinden. Je plek blijft vrij: je verliest alleen als je tegenstander wacht, en nooit vóór de helft van de tijd.',
    waitingPlayer: 'Wachten…',
    disconnected: 'verbinding verbroken',
    reviewOver: 'Je bekijkt een eerdere zet. De partij is voorbij, geen haast.',
    reviewLive: 'Je bekijkt een eerdere zet. De klok loopt wel door.',
    backToLive: 'Terug naar live',
    hintFailed: 'Er kan nu geen hint worden berekend.',
    hintAlreadyTold: 'Je tegenstander weet het al. Vraag nog een hint.',
    hintWillTell: 'Vraag de engine om de beste zet. Je tegenstander krijgt bericht.',
    hintAria: 'Hint vragen',
    resignConfirm: 'De partij opgeven?',
    resignAria: 'Partij opgeven',
    drawOffered: 'Je tegenstander biedt remise aan.',
    drawOfferedHint: 'Accepteer of weiger hieronder.',
    chat: 'Chat',
    chatDialog: 'Partijchat',
    chatClose: 'Chat sluiten',
    chatEmpty: 'Zeg hallo tegen je tegenstander.',
    messageActions: '{nom} melden of blokkeren',
    report: 'Melden',
    reported: 'Gemeld',
    block: '{nom} blokkeren',
    reportedToast: 'Bericht gemeld. Bedankt: de beheerder leest het.',
    reportFailed: 'De melding is niet verstuurd. Probeer opnieuw.',
    blockedToast: 'Je ziet geen berichten van {nom} meer.',
    blockedLine: 'Je hebt {nom} geblokkeerd: de berichten zijn verborgen.',
    unblock: 'Deblokkeren',
    chatPlaceholder: 'Bericht…',
    chatAria: 'Chatbericht',
    chatSend: 'Versturen',
    waitingOpponent: 'Wachten op je tegenstander…',
    waitingOpponentHint: 'Deel het adres van deze pagina. De partij begint zodra iemand er is.',
    copyLink: 'Link kopiëren',
    coachPanel: 'De coach',
    aboutMove: 'Over {coup} ·',
  },

  appariement: {
    row: 'Tegenstander zoeken',
    rowDetail: 'Iemand die nu hetzelfde tempo zoekt. Geen link nodig.',
    rowImpossible: 'Zoeken gebeurt live: kies een tempo in minuten.',
    title: 'Tegenstander zoeken',
    intro: 'Kies een tempo: je speelt tegen de eerste die hetzelfde zoekt.',
    timeControl: 'Tempo om te zoeken',
    categoryNote:
      '{categorie}. Met rating als jullie allebei zijn ingelogd, anders vriendschappelijk.',
    search: 'Zoeken',
    back: 'Terug',
    searching: 'Tegenstander wordt gezocht…',
    searchingHint: 'Op {cadence}. Hoe langer je wacht, hoe groter het ratingverschil mag zijn.',
    elapsed: 'Wachttijd: {duree}',
    cancel: 'Annuleren',
    found: 'Tegenstander gevonden: {pseudo}',
    errors: {
      badTimeControl: 'Dit tempo is niet beschikbaar bij snel zoeken.',
      queueFull: 'Er zoeken nu te veel mensen. Probeer het zo nog eens.',
      replaced: 'Je zoekopdracht loopt nu in een ander tabblad.',
    },
  },

  lichess: {
    title: 'Spelen op Lichess',
    intro: 'Echte tegenstanders, zonder dit bord te verlaten.',
    blurb: 'Echte tegenstanders op elk uur, met je gratis Lichess-account.',
    detail: '10 tot 30 minuten · vriendschappelijk of met rating',
    link: 'Mijn Lichess-account koppelen',
    linkHint: 'Lichess is gratis en zonder reclame. Het vraagt je één keer om toestemming.',
    signUp: 'Nog geen account? Maak er een',
    linkedAs: 'Gekoppeld aan {pseudo}',
    unlink: 'Ontkoppelen',
    linkErrors: {
      refusee: 'Je hebt de toegang geweigerd. Je account is niet gekoppeld.',
      echec: 'Het koppelen is niet gelukt. Probeer het opnieuw.',
      expiree: 'De toestemming is verlopen. Koppel je account opnieuw.',
      appli: 'Werk de app bij om je account te koppelen.',
    },
    ongoing: 'Je lopende partijen',
    stakes: 'Inzet van de partij',
    ratedHint: 'Telt mee voor je Lichess-rating.',
    noHelp: 'Geen coach en geen hints: zo zijn de regels van Lichess.',
    searchErrors: {
      reseau: 'Lichess antwoordt niet. Controleer je verbinding.',
      attendre: 'Lichess vraagt om een pauze. Probeer het over een minuut.',
      refus: 'Lichess weigerde de zoekopdracht. Misschien loopt er al een partij.',
      personne: 'Nu niemand. Probeer het opnieuw of kies een ander tempo.',
    },
    newSearch: 'Opnieuw zoeken',
    notFound: 'Deze partij kan hier niet worden gespeeld.',
    firstMove: 'Jij bent aan zet: zet snel',
    reconnecting: 'Opnieuw verbinden met Lichess…',
    moveFailed: 'Je zet kwam niet aan. Speel hem opnieuw.',
    actionFailed: 'Lichess accepteerde het niet. Probeer het opnieuw.',
    claimWin: 'Winst opeisen',
    abort: 'Partij afbreken',
    aborted: 'Partij afgebroken, zonder gevolgen.',
  },

  friendGame: {
    title: 'Speel tegen iemand',
    spectating: 'Je kijkt naar deze partij. Je kunt in de chat schrijven, maar niet spelen.',
    spectatingWithOthers:
      'Je kijkt naar deze partij, kijkers: {n}. Je kunt in de chat schrijven, maar niet spelen.',
    introLive: 'Kies een tempo en stuur een link of daag een contact uit.',
    introDays:
      'Eén zet per {jours} dagen. Allebei een account nodig: de partij moet op jullie kunnen wachten.',
    introOneDay:
      'Eén zet per dag. Allebei een account nodig: de partij moet op jullie kunnen wachten.',
    timeControl: 'Speeltempo',
    timeControlHint: '“3 | 2” betekent: 3 minuten om te beginnen en 2 seconden erbij per zet.',
    orOverDays: 'Of over meerdere dagen',
    daysShort: 'corr.',
    dayUnit: '{n} d',
    sendLink: 'Partijlink sturen',
    sendLinkDetail:
      'Een partij met wie je wilt. Je tegenstander heeft geen account nodig: klikken en spelen.',
    sendLinkImpossible: 'Over meerdere dagen moet je iemand uit je lijst kiezen.',
    inviteSomeone: 'Nodig iemand uit',
    inviteSomeoneDetail: 'Stuur je link: na aanmelden zijn jullie meteen vrienden.',
    signInToChallenge: 'Log in om een vriend uit te dagen',
    signInToChallengeDetail:
      'Zonder account werkt een partij via een link prima, maar er is geen vriendenlijst.',
    yourFriends: 'Je vrienden',
    nobodyYet: 'nog niemand',
    manageBook: 'Lijst beheren',
    emptyBookBefore: 'Je lijst is leeg. Stuur de uitnodigingslink of',
    emptyBookLink: 'zoek iemand op naam',
    emptyBookAfter: 'als die al een account heeft.',
    online: 'online',
    offline: 'offline',
    challenge: 'Uitdagen',
    yourColour: 'Je kleur',
    colourRandom: 'Willekeurig',
    colourWhite: 'Wit',
    colourBlack: 'Zwart',
    colourNote: 'Je tegenstander krijgt de andere kleur. Zodra de partij open is, ligt die vast.',
    guestName: 'Je naam (niet verplicht)',
    guestNameHint: 'Alleen zodat je tegenstander weet tegen wie hij speelt.',
    ratedLabel: 'Partij met rating',
    ratedHint: 'Beide ratings worden bijgewerkt. Allebei een account nodig.',
    noAccountBefore:
      'Je speelt zonder account: de partij werkt, maar telt niet mee en is later niet terug te vinden.',
    noAccountLink: 'Log in of maak een account',
    noAccountAfter: '— een naam, een wachtwoord, klaar.',
    categoryNote:
      'De categorie hangt af van hoe lang een partij van veertig zetten zou duren: onder drie minuten bullet, onder acht blitz, onder vijfentwintig rapid, daarboven klassiek. Elk heeft zijn eigen rating.',
    ready: 'De partij staat klaar',
    readyHint: 'Stuur deze link naar je tegenstander. De partij begint zodra die hem opent.',
    enterGame: 'Naar de partij',
    rated: 'Met rating',
    casual: 'Vriendschappelijk',
    shareTitle: 'Een schaakpartij op Le Coup Parfait',
    shareText: 'Kom een partij spelen!',
    inviteTitle: 'Kom naar me toe op Le Coup Parfait',
    inviteText: 'Kom met me schaken.',
    linkCopied: 'Link gekopieerd',
    linkCopiedHint: 'Stuur hem naar je tegenstander.',
    inviteCopied: 'Uitnodigingslink gekopieerd',
    copyFailed: 'Kopiëren mislukt',
    copyFailedHint: 'Selecteer de link en kopieer hem met de hand.',
    challengeFailed: 'Uitdagen mislukt.',
    challengeSent: 'Uitdaging verstuurd naar {pseudo}.',
    challengeSentHint: 'Wachten op antwoord.',
    createFailed: 'De partij kon niet worden aangemaakt.',
    started: 'Partij begonnen.',
    startedHint: 'De kleuren zijn geloot.',
    serverUnreachable: 'De server is niet bereikbaar.',
  },

  board3d: {
    noWebgl:
      'Deze browser heeft geen grafische versnelling. De 2D-weergave speelt precies dezelfde partij.',
    switchTo2d: 'Naar 2D',
    contextLost:
      'Je apparaat nam het grafische geheugen terug. De partij gaat door: niets is verloren.',
    backTo2d: 'Terug naar 2D',
  },

  vision: {
    mistakes: 'Fouten: {n}',
    mistakesOne: 'Fouten: {n}',
    intro:
      'Er wordt een veld genoemd, jij klikt erop. Dertig seconden. Zolang je moet nadenken waar “f6” ligt, gaat die tijd af van je rekenwerk.',
    foundAndAccuracy: 'velden gevonden · {taux}% nauwkeurigheid',
    over: 'Ronde afgelopen.',
    ready: 'Klaar? Het eerste veld verschijnt hier.',
    time: 'Tijd',
    found: 'Gevonden',
    record: 'Record',
    fromBlack: 'Vanaf zwart bekijken',
    fromBlackHint:
      'Een andere oefening, en die ontbreekt het vaakst: je eigen kant ken je uit je hoofd, de andere nooit.',
    noPenalty:
      'Een fout kost geen tijd: het gaat om een reflex, niet om druk. Mik op dertig velden in dertig seconden.',
  },

  next: {
    dailyWorth:
      'Dezelfde voor iedereen op jouw niveau, en ze is {xp} van de {total} punten van de dag waard. ',
    careerChapter: 'Carrière · hoofdstuk {n}',
    someoneWaits: 'Er wacht iemand op je',
    yourTurnAgainst: 'Jij bent aan zet tegen {adversaire}',
    opponentOnline: 'Online, aan het bord.',
    opponentOffline: 'De verbinding is verbroken, maar de partij loopt nog.',
    playMyMove: 'Mijn zet doen',
    gamesWaiting: '{n} partijen wachten op je zet',
    oneGameWaiting: 'Een partij wacht op je zet',
    correspondenceDetail:
      'Bij correspondentieschaak speel je wanneer je wilt — maar je speelt wel.',
    goThere: 'Ernaartoe',
    gameInProgress: 'Lopende partij',
    gameContinues: 'Je partij tegen {adversaire} gaat verder',
    gameWaitsOpponent: 'Je partij wacht op een tegenstander',
    thinking: 'Je tegenstander denkt na. Je plaats blijft bewaard.',
    nobodyOpened: 'Nog niemand heeft je link geopend.',
    backToBoard: 'Terug naar het bord',
    gameLeftOpen: 'Onafgemaakte partij',
    computerLeftOpen: 'Je partij tegen de computer staat nog open',
    halfMovesPlayed: '{n} halve zetten gespeeld. Ze wacht op je zoals ze was.',
    oneHalfMovePlayed: '{n} halve zet gespeeld. Ze wacht op je zoals ze was.',
    resume: 'Hervatten',
    dailyChallenge: 'De dagelijkse uitdaging',
    onePositionOnly: 'Eén stelling, en maar één, tot middernacht',
    otherQuestsWait: 'Hieronder wachten nog {n} opdrachten.',
    oneOtherQuestWaits: 'Hieronder wacht nog {n} opdracht.',
    lastQuest: 'Het is je laatste opdracht van vandaag.',
    findTheMove: 'Zoek de zet',
    aDailyQuest: 'Een dagopdracht',
    pointsOfDay: '{xp} / {total} punten voor vandaag.',
    questsLeft: ' Nog {n} opdrachten voor middernacht.',
    lastQuestBefore: ' Laatste opdracht voor middernacht.',
    careerResumes: 'Je traject gaat verder waar je gebleven was.',
    nothingUrgent: 'Niets dringends',
    allUpToDate: 'Alles is bijgewerkt',
    allUpToDateDetail:
      'De uitdaging is opgelost, er wacht geen partij. Rest het plezier van het spelen.',
    playAGame: 'Een partij spelen',
  },

  local: {
    flipBoard: 'Bord draaien',
    undoLast: 'Laatste zet terugnemen',
    gameOver: 'Partij afgelopen',
    boardTurning: 'Zet gespeeld: het bord draait…',
    turnTo: '{couleur} aan zet',
    toMove: 'Aan zet',
    autoFlip: 'Automatisch draaien',
    autoFlipHint:
      'Het bord draait na elke zet, zodat ieder het van zijn kant ziet. Het wacht een seconde, zodat je de zet nog ziet. Handig met een telefoon tussen jullie in.',
  },

  today: {
    title: 'Vandaag',
    pointsAria: 'Punten van vandaag',
  },

  myGames: {
    yourUsernameOn: 'je naam op {service}',
    usernameOn: 'Gebruikersnaam bij {service}',
    vsComputer: 'Tegen de computer',
    local: "Met z'n tweeën op één scherm",
    vsSomeone: 'Tegen iemand',
    won: 'Gewonnen',
    lost: 'Verloren',
    title: 'Je partijen',
    hint: 'De partijen die je hier speelde. Eén klik laadt ze, daarna alleen nog de analyse starten.',
    collapse: 'Lijst inklappen',
    versus: 'tegen {nom}',
    someOpponent: 'een tegenstander',
    level: '· niveau {n}',
    showOthers: 'De {n} andere partijen tonen',
  },

  moveReport: {
    analysingProgress: 'analyse {n}/{total}',
    centipawnsLost: '{n} centipionnen verloren',
    title: 'Kwaliteit van de zetten',
    acplTitle: 'Gemiddeld verlies per zet, in centipionnen: een pion is honderd waard.',
    hideDetail: 'Details verbergen',
    showDetail: 'Details per zet tonen',
  },

  guided2: {
    foundIt: 'Gevonden: dat was de zet.',
    startPosition: 'De beginstelling. Tik op ‘Volgende’ om te beginnen.',
    otherSide: 'Het bord van de andere kant bekijken',
    seeAnswer: 'Antwoord bekijken',
    endOfGame: 'Einde van de partij',
    skip: 'Overslaan',
    next: 'Volgende',
  },

  next2: {
    title: 'En nu?',
    andMistakes: ' en {n} zware fouten.',
    andOneMistake: ' en {n} zware fout.',
    noSeriousMistake: ' zonder zware fout, maar ook zonder nauwkeurigheid.',
    phaseLine: '{phase} – {taux}% nauwkeurigheid over {coups} zetten,{suite}',
    costliestPhase: 'Deze fase heeft je het meest gekost.',
    whereItRecurs: 'Stellingen waarin dit motief terugkomt',
    whatProgresses: 'Wat je op jouw niveau vooruithelpt',
  },

  guided: {
    lostGround: 'Hier verloor je terrein. Aan jou om beter te vinden.',
    tryFirst: 'Speel de zet die je had moeten spelen, direct op het bord.',
    trySecond: 'Die niet. Kijk wat je tegenstander dreigt en wat er ongedekt staat.',
    tryMore: 'Nog steeds niet: {n} pogingen. Het antwoord ligt klaar als je het liever ziet.',
  },

  career2: {
    pointsSuffix: 'carrièrepunten',
    pointsAria: 'Carrièrepunten: {n}',
    pointsBefore: '{n} ptn tot {rang}',
    rankProgress: 'Voortgang binnen de rang',
    lastRank: 'Laatste rang: daarboven is niets.',
    oldScale: 'Punten uit een eerdere schaal, die het overzicht hierboven niet kan reconstrueren.',
    dayPointsNote:
      'De ‘punten van vandaag’ op de kaart Vandaag zijn een andere teller: ze tellen je dagopdrachten, op {total}, en gaan om middernacht terug naar nul.',
    seeCareerMap: 'De carrièrekaart bekijken',
    scale:
      'Een les is {lecon} waard, een carrièrepuzzel {puzzle}, winst in een duel {victoire}. Een voltooid hoofdstuk levert {chapitre} op, plus {etoile} per ster, en sterren verdien je door te slagen {sansAide}.',
    noHelp: 'zonder hulp',
    xpLines: {
      lecon: 'lessen gevolgd',
      leconOne: 'les gevolgd',
      puzzle: 'puzzels opgelost',
      puzzleOne: 'puzzel opgelost',
      victoire: 'duels gewonnen',
      victoireOne: 'duel gewonnen',
      chapitre: 'hoofdstukken voltooid',
      chapitreOne: 'hoofdstuk voltooid',
      etoile: 'sterren verdiend',
      etoileOne: 'ster verdiend',
    },
    steps: {
      lecon: 'De les',
      leconDetail: 'Twee tot vijf minuten, op het bord',
      puzzles: 'De training',
      puzzlesDetail: '{n} puzzels over het thema',
      puzzlesDetailOne: '{n} puzzel over het thema',
      duel: 'Het duel',
      duelDetail: '{n} keer winnen',
      duelDetailOne: '{n} keer winnen',
      bilan: 'De balans',
    },
    nextLesson: 'De les beginnen',
    nextPuzzles: 'Naar de puzzels',
    morePuzzles: 'Nog {n} puzzels',
    morePuzzlesOne: 'Nog {n} puzzel',
    nextDuel: 'De tegenstander trotseren',
    moreDuel: 'Nog één keer winnen',
    pointsTowards: '{acquis} / {requis} punten tot {rang}',
    maxRank: 'Hoogste rang bereikt',
    pointsWord: 'punten',
    newRank: 'Nieuwe rang: {rang}',
    starsOutOf3: '{n}/3 sterren',
    starsOutOf3One: '{n}/3 sterren',
  },

  moves: {
    start: 'Begin',
    previous: 'Vorige zet',
    stopPlayback: 'Afspelen stoppen',
    playThrough: 'Partij afspelen',
    playThroughLong: 'Partij zet voor zet afspelen',
    list: 'Zettenlijst',
    empty: 'De gespeelde zetten verschijnen hier.',
    reviewGroup: 'Zetten bekijken',
    firstMove: 'Eerste zet (Home)',
    previousArrow: 'Vorige zet (pijl links)',
    nextArrow: 'Volgende zet (pijl rechts)',
    lastMove: 'Laatste zet (End)',
  },

  gate: {
    stillFree:
      'Spelen, leren, puzzels oplossen en je partijen analyseren blijft helemaal vrij, zonder iets aan te maken. Het account is gratis: een naam, een wachtwoord, en het e-mailadres is optioneel.',
    lookAnyway: 'Toch kijken',
  },

  appli: {
    title: 'De Android-app',
    intro:
      'Le Coup Parfait op je telefoon: een pictogram op je startscherm, volledig scherm en geen browser meer.',
    download: 'App downloaden',
    fileLine: 'Versie {version} · APK-bestand voor Android',
    installTitle: 'Installeren',
    step1:
      "Tik op je Android-telefoon op ‘App downloaden’. Waarschuwt de browser dat zo'n bestand schadelijk kan zijn, bevestig dan de download.",
    step2:
      'Open het bestand le-coup-parfait.apk via de downloadmelding of in de app Bestanden, onder Downloads.',
    step3:
      'De eerste keer blokkeert Android apps die niet uit de Play Store komen: tik op ‘Instellingen’, zet ‘Toestaan van deze bron’ aan en ga terug.',
    step4: 'Tik op ‘Installeren’. Het paard verschijnt op je startscherm.',
    fromComputer: 'Op een computer? Open deze pagina op je telefoon.',
    iphone:
      'Op iPhone of iPad is er geen bestand: zet de site op je beginscherm via Safari, met de deelknop en dan ‘Zet op beginscherm’.',
    updatesTitle: 'Updates',
    updatesContent:
      'De inhoud werkt zichzelf bij: de app toont de site live, en elk nieuwtje staat er meteen.',
    updatesShell:
      'De app zelf verandert minder vaak. Komt er een nieuwe versie, dan biedt ze die aan en installeert ze die over de oude: je account, partijen en voorkeuren blijven.',
    notificationsTitle: 'Meldingen',
    notificationsInApp:
      'De app waarschuwt je zoals elke andere app: een uitnodiging, een vriendschapsverzoek, een correspondentiezet, de dagopgave. Zet ze aan in Voorkeuren, tabblad Meldingen.',
    yourApp: 'Jouw app',
    installedVersion: 'Versie {version}',
    upToDate: 'Bijgewerkt',
    newVersion: 'Versie {version} staat klaar.',
    update: 'Bijwerken',
    auto: 'Automatisch bijwerken',
    updatesByPlay: 'Updates komen via de Play Store, net als voor je andere apps.',
    autoHint:
      'Komt er een nieuwe versie, dan downloadt de app die zelf en opent ze de installatie. Android vraagt je altijd om bevestiging.',
    stepAuthorize:
      'Sta ‘Le Coup Parfait’ toe apps te installeren en kom terug: de update gaat dan vanzelf verder.',
    stepDownload: 'Update downloaden…',
    stepDownloadPercent: 'Update downloaden… {pourcentage}%',
    stepInstaller: 'Bevestig de update in het venster van Android.',
    stepError:
      'De update kon niet worden gedownload. Controleer je verbinding en probeer het opnieuw.',
    signInTitle: 'Krijg meldingen op deze telefoon',
    signInBlurb:
      'Log in via de app: dan krijg je uitnodigingen, correspondentiezetten en de herinnering aan de dagopgave.',
    bannerTitle: 'Nieuwe versie van de app',
    bannerBlurb: 'Versie {version} komt over deze heen: je account en partijen blijven.',
  },

  suppressionCompte: {
    title: 'Je account verwijderen',
    intro: 'Dit is definitief: er is geen weg terug.',
    erased:
      'Wat wordt gewist: je e-mailadres, wachtwoord, voortgang, analyses en studies, vrienden, uitdagingen, meldingen, je rating en de geschiedenis ervan.',
    kept: 'Wat blijft: je partijen, onder een anonieme naam (joueur-…), omdat ze ook van je tegenstanders zijn. Niets verwijst nog naar je account.',
    password: 'Je wachtwoord',
    confirmName: 'Typ je gebruikersnaam, {pseudo}, ter bevestiging',
    button: 'Mijn account definitief verwijderen',
    done: 'Je account is verwijderd. Tot ziens!',
    signedOut: 'Log eerst in: verwijderen bevestig je met je wachtwoord.',
    admin:
      'Een beheerdersaccount verwijder je niet hier: de naam geeft rechten, en wie hem daarna neemt zou die cadeau krijgen.',
    forgot: 'Wachtwoord vergeten? Herstel het eerst en kom dan terug.',
    link: 'Mijn account verwijderen',
  },

  confidentialite: {
    title: 'Privacybeleid',
    intro:
      'Wat Le Coup Parfait over je weet, waarom, hoe lang, en hoe je alles wist. Geen reclame, geen bezoekersmeting, geen doorverkoop: dat bestaat hier allemaal niet.',
    updated: 'Bijgewerkt: {date}',
    whoTitle: 'Wie verantwoordelijk is',
    who: 'Deze site is een instantie van Le Coup Parfait, vrije software. Ze wordt beheerd door haar beheerder, de enige met toegang tot de server en de database.',
    contact: 'Voor elke vraag over je gegevens: {contact}.',
    contactUnknown:
      'Voor elke vraag over je gegevens kun je de beheerder van deze instantie schrijven.',
    withoutAccountTitle: 'Zonder account',
    withoutAccount:
      'Je kunt zonder account spelen, leren en analyseren. Je voorkeuren en voortgang blijven dan in je browser: de server ziet ze niet. Er wordt één cookie geplaatst, voor je taal, zodat servermeldingen de juiste gebruiken (een jaar).',
    accountTitle: 'Met een account',
    accountPublic:
      'Je gebruikersnaam, avatar, ratings, statistieken en recente partijen. Ze zijn openbaar: zo werkt een ranglijst.',
    accountPassword: 'Een hash van je wachtwoord, nooit het wachtwoord zelf.',
    accountGoogle:
      'Als je met Google inlogt: de id van je Google-account en, indien geverifieerd, je e-mailadres. Google weet op zijn beurt dat je bij Le Coup Parfait inlogt.',
    accountEmail:
      'Je e-mailadres, als je het geeft: het dient alleen om je wachtwoord te herstellen.',
    accountProgress:
      'Je partijen, je voortgang (lessen, puzzels, carrière, dagelijkse uitdaging), je opgeslagen analyses en studies, de accounts die je trainer volgt, je vrienden en je uitdagingen.',
    accountSessions:
      'Je sessies, met de naam van je browser zodat je je apparaten herkent, en de cookie die je ingelogd houdt (30 dagen).',
    notificationsTitle: 'Meldingen',
    notifications:
      'Zet je ze aan, dan wordt het apparaat geregistreerd met je tijdzone, zodat de dagelijkse herinnering op tijd komt. In een browser is de inhoud alleen voor die browser versleuteld: Google, Mozilla of Apple geven hem door zonder hem te kunnen lezen. In de Android-app loopt het via Firebase Cloud Messaging van Google, dat titel en tekst kan lezen, bijvoorbeeld „Iemand nodigt je uit om te spelen”. „Niet meer ontvangen” wist de registratie.',
    outsideTitle: 'Wat de server verlaat',
    outsideTablebase:
      'Eindspelen met zeven stukken of minder: alleen de stelling gaat naar de eindspeldatabases van Lichess.',
    outsideImport:
      'Je partijen importeren: de gebruikersnaam die je typt gaat naar chess.com of Lichess.',
    outsideLichess:
      'Spelen op Lichess, als je je account koppelt: je browser praat rechtstreeks met Lichess, dat je partijen en je IP-adres ziet. De toestemming blijft op je apparaat en bereikt deze server nooit. „Ontkoppelen” trekt haar in.',
    outsideCoach:
      'Je trainer, als je hem een account laat volgen: je gebruikersnaam op Chess.com of Lichess wordt hier bewaard, en onze server leest je partijen daar regelmatig, tot je het stopt.',
    outsideAi:
      'De AI-assistent, als je hem instelt: de stelling of de zetten, de analyse en je vraag gaan naar de gekozen aanbieder (OpenAI, Anthropic, Google, Mistral, OVHcloud…), zonder de namen van de spelers. Je sleutel, indien nodig, gaat via deze server, die hem niet bewaart en in geen enkel logboek schrijft. Een lokaal model, zoals Ollama, wordt rechtstreeks vanuit je browser aangeroepen.',
    outsideEmail: 'E-mails om je wachtwoord te herstellen, naar je adres.',
    outsideVoice:
      'De spraaksynthese van je browser kan, afhankelijk van je systeem, een onlinedienst gebruiken. De eigen stem van de server blijft op de server.',
    outsideNothingElse:
      'Verder niets: geen lettertype, script of afbeelding wordt van een andere site geladen.',
    chatTitle: 'De chat in partijen',
    chat: 'Berichten in een livepartij worden alleen bewaard zolang de partij duurt. Meld je er een, dan wordt het opgeslagen met de gebruikersnaam van de schrijver zodat de beheerder het kan lezen, en na hoogstens 90 dagen gewist. De spelers die je blokkeert blijven in je browser.',
    retentionTitle: 'Hoe lang',
    retention:
      'Je gegevens blijven zolang je account bestaat. Sessies verlopen na 30 dagen. Van de database wordt elke dag een back-up gemaakt, die 14 dagen wordt bewaard: gewiste gegevens zijn dus na twee weken helemaal weg.',
    deleteTitle: 'Je account verwijderen',
    delete:
      'Je kunt je account altijd verwijderen, vanuit je profiel of de speciale pagina, in de app en in de browser. Alles wat alleen van jou is, wordt gewist. Je partijen, die ook van je tegenstanders zijn, blijven onder een anonieme naam, zonder iets dat naar jou wijst.',
    rightsTitle: 'Je rechten',
    rights:
      'Je kunt een kopie van je gegevens vragen, of correctie of verwijdering, door te schrijven naar het contact hierboven. Ben je het niet eens, dan kun je ook terecht bij de autoriteit voor gegevensbescherming.',
  },

  horsLigne: {
    title: 'Geen verbinding',
    pageNeedsNetwork: 'Deze pagina heeft er een nodig. Intussen kun je gebruiken:',
    stillWorks: 'Wat offline werkt',
    retry: 'Opnieuw proberen',
    ratedNeedsNetwork: 'Partijen met rating hebben een verbinding nodig.',
    engineTakesOver: 'Geen verbinding: de computer speelt verder met de engine van je apparaat.',
    settingTitle: 'Offline',
    settingBlurb: 'Lessen, je openingen en partijen tegen de computer, zelfs in de trein.',
    ready: 'Klaar',
    downloading: 'Downloaden… {n}%',
    failed: 'De download is gestopt. Probeer het opnieuw.',
    download: 'Downloaden',
    downloadSize: 'Downloaden ({mo} MB)',
  },

  installDesktop: {
    title: 'Op je computer',
    intro:
      'Een pictogram op je bureaublad en een eigen venster, zonder tabbladen of adresbalk. Niets te downloaden: het is dezelfde site.',
    button: 'Op deze computer installeren',
    done: 'Geïnstalleerd: Le Coup Parfait staat klaar op je bureaublad.',
    chrome: 'Chrome of Edge: klik op het installatiepictogram rechts in de adresbalk.',
    safari: 'Safari op Mac: menu Archief en dan “Voeg toe aan Dock”.',
    firefox: 'Firefox kan geen site installeren: open deze pagina in Chrome of Edge.',
  },

  install: {
    alreadyDone: 'Al gedaan: je leest dit in de geïnstalleerde app.',
    ios: 'Op iPhone en iPad: tik op delen, dan “Zet op beginscherm”. Dat schakelt ook meldingen in.',
    blurb:
      'Een pictogram op je beginscherm, schermvullend, zonder adresbalk, en niets te downloaden uit een store: het is dezelfde site.',
    manual: 'Zoek “Installeren” of “Toevoegen aan startscherm” in het menu van je browser.',
  },

  leaderboard: {
    unavailable: 'Ranglijst niet beschikbaar',
    unavailableHint: 'Zo weer terug. De rest van de site werkt.',
    empty: 'Nog niemand op de ranglijst',
    intro:
      'Glicko-2-rating, zoals op de grote platforms. Je hebt minstens {n} partijen nodig om hier te staan.',
    gamesAndWinRate: '{n} partijen · {taux}% gewonnen',
    emptyHint:
      'Speel {n} partijen met rating in dit tempo om hier te staan. Beide spelers hebben een account nodig.',
    conservativeBefore: 'De volgorde gebruikt een',
    conservativeStrong: 'voorzichtige rating',
    conservativeAfter:
      ' — er gaan twee standaardafwijkingen af. Wie net drie partijen won, is nog moeilijk in te schatten en staat niet meteen bovenaan. Regelmatig spelen verkleint de twijfel en laat je stijgen.',
    provisionalNote:
      "Het vraagteken betekent een voorlopige rating: die schommelt nog sterk. Zo'n tien partijen maken hem preciezer, meer bij tegenstanders ver van jouw niveau.",
  },

  verify: {
    alreadyDoneText: 'Het adres van {pseudo} was al bevestigd. Je hoeft niets meer te doen.',
    thanksText:
      'Bedankt, {pseudo}. Je adres dient om je wachtwoord te herstellen als je het kwijt bent, en nergens anders voor.',
    incompleteLink: 'Deze link is onvolledig.',
    serverUnreachable: 'De server is niet bereikbaar.',
    alreadyDone: 'Het was al gebeurd',
    confirmed: 'Adres bevestigd',
    accountWorks: 'Je account werkt: alleen het adres moet nog worden bevestigd.',
  },

  stakesList: {
    pageIntro:
      '{n} openingen uitgelegd aan de hand van hun doel, niet van hun varianten: het idee, de pionnenstructuur, het plan van elke kant en de valstrik in de eerste tien zetten.',
    afterE4: 'Na 1.e4',
    afterE4Sub: 'Het centrum meteen bezet, en de zes manieren om te antwoorden.',
    afterD4: 'Na 1.d4',
    afterD4Sub: 'Trager, geslotener, met plannen van dertig zetten.',
    noCentrePawn: 'Geen pion in het centrum',
    noCentrePawnSub: 'Engels en Réti: je beheerst het centrum van een afstand, met stukken.',
    title: 'Waar het om draait in de openingen',
    intro:
      'Geen variant om uit het hoofd te leren. Tien zetten theorie helpen niet als je op de elfde niet weet wat je zoekt, en je tegenstander verlaat het boek bijna altijd op de vierde. Wat blijft is het plan: drie zinnen per opening, en het geldt de hele partij.',
    searchPlaceholder: 'Zoek een opening, een ECO-code, een valstrik…',
    searchAria: 'Zoeken in de openingsbladen',
    noMatch: 'Geen blad past bij „{recherche}”. De verkenner kent alle 3810 benoemde openingen.',
    explorerNote:
      'Staat je opening er niet bij? De verkenner kent er 3810, herkent ze ook via zetverwisseling en geeft statistieken per niveau.',
  },

  game: {
    timeLeftOf: 'Resterende tijd van {nom}',
    writesToYou: '{nom} schrijft je',
    unreadMessages: '{n} ongelezen berichten',
    unreadMessagesOne: '{n} ongelezen bericht',
    yourTurn: 'Jij bent aan zet',
    opponentTurn: 'De tegenstander denkt na…',
    thinking: 'Aan het denken…',
    check: 'Schaak!',
    checkmate: 'Schaakmat',
    stalemate: 'Pat — remise',
    draw: 'Remise',
    resign: 'Opgeven',
    offerDraw: 'Remise aanbieden',
    drawOffered: 'Remise aangeboden',
    acceptDraw: 'Remise aannemen',
    declineDraw: 'Weigeren',
    takeback: 'Zet terugnemen',
    takebackRequested: 'Terugname gevraagd',
    rematch: 'Revanche',
    newGame: 'Nieuwe partij',
    flipBoard: 'Bord omdraaien',
    analyse: 'Partij analyseren',
    moves: 'Zetten',
    captured: 'Geslagen stukken',
    hint: 'Hint',
    showThreats: 'Dreigingen tonen',
    youWon: 'Je hebt gewonnen!',
    youLost: 'Je hebt verloren',
    itsADraw: 'Remise',
    byCheckmate: 'door schaakmat',
    byResignation: 'door opgave',
    byTimeout: 'op tijd',
    byStalemate: 'door pat',
    byRepetition: 'door zetherhaling',
    byFiftyMoves: 'door de vijftigzettenregel',
    byInsufficientMaterial: 'onvoldoende materiaal',
    ratingChange: 'Rating',
    over: {
      whiteWins: 'Wit wint',
      blackWins: 'Zwart wint',
      win: 'Gewonnen!',
      loss: 'Verlies',
      draw: 'Remise',
      close: 'Sluiten',
      against: 'tegen {adversaire}',
      moveCount: '{n} zetten',
      moveCountOne: '{n} zet',
      share: 'Delen',
      shareWin: 'Ik heb {adversaire} verslagen met schaken in {coups}. Nu jij!',
      shareLoss: '{adversaire} heeft mij verslagen met schaken in {coups}. Kun jij het beter?',
      shareDraw: 'Remise tegen {adversaire} in {coups}. Kun jij het beter?',
      shareLocal: 'Een schaakpartij, klaar in {coups}. Spelen we er een?',
      shareCopied: 'Uitslag gekopieerd',
      shareCopiedHint: 'Plak hem waar je wilt.',
      shareFailed: 'Kopiëren mislukt',
      notRated: 'Partij zonder rating:',
      timeoutNoMate: 'de tijd is op, maar de tegenstander kon niet meer matzetten',
      continueUntimed: 'Doorgaan zonder klok',
      continueUntimedHint: 'De uitslag op tijd blijft; de rest telt niet in je statistieken.',
      continuedUntimed: 'Partij hervat na het einde: deze afloop telt niet in je statistieken.',
      rewindMate: 'Terug naar vóór het mat',
      rewindMateHint:
        'Het verlies telt nog. Speel het einde opnieuw om te zien wat er kon. “Terugnemen” gaat verder terug.',
      pgnEvent: 'Partij op Le Coup Parfait',
      seanceTheme: 'Thema van de sessie',
      seanceNever:
        'Het thema kwam niet voor in deze partij. Dat gebeurt: probeer dezelfde sessie in een andere.',
      seanceFor: 'voor jou',
      seanceAgainst: 'tegen jou',
      seanceMovesBefore: 'Verschenen bij je zetten',
      seanceMovesAfter: '— je vindt ze in de zettenlijst of in de analyse.',
      questTitle: 'Dagopdracht',
      questDone: '— klaar',
      questAllDone: 'Alle dagopdrachten zijn klaar.',
      questRemaining: 'Je hebt vandaag nog {n} opdracht.',
      questRemainingPlural: 'Je hebt vandaag nog {n} opdrachten.',
      questTodo: 'Nog niet: er is een overwinning nodig. Nog één partij en het is gelukt.',
      backToQuests: 'Terug naar de dagopdrachten',
      playAgain: 'Nog een partij spelen',
      backToMenu: 'Terug naar het menu',
    },
    reasons: {
      checkmate: 'door schaakmat',
      stalemate: 'door pat — de koning staat niet schaak, maar er is geen zet mogelijk',
      resign: 'door opgave',
      timeout: 'op tijd',
      draw: 'in onderling overleg',
      insufficientMaterial: 'onvoldoende materiaal om mat te zetten',
      threefold: 'door drievoudige herhaling',
      fiftyMoves: 'door de vijftigzettenregel',
      aborted: 'partij geannuleerd',
      abandoned: 'partij verlaten',
    },
    view2D: '2D-weergave',
    view3D: '3D-weergave',
    switchView: 'Weergave wisselen',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nof een volledige PGN, of een FEN-stelling.',
    doneServer: 'Analyse klaar (engine op de server).',
    doneBrowser: 'Analyse klaar (engine in de browser).',
    engineServer: 'Stockfish op de server',
    engineBrowser: 'Stockfish in de browser',
    hideWhy: 'Verbergen',
    why: 'Waarom?',
    winLossPoints: '−{n} ptn',
    title: 'Analyse',
    pageTitle: 'De analyse, uitgelegd',
    tagShort: 'Zet voor zet: wat de partij deed kantelen en wat beter was.',
    moveLine: 'Zet {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} winstpunten',
    tagLong:
      'Plak een partij en ontdek zet voor zet wat hem deed kantelen: de beste zet op het bord en de reden uitgelegd.',
    noMove: 'Geen zet herkend.',
    noMoveHint: 'Plak een PGN, een FEN of een lijst zetten.',
    failed: 'De analyse is mislukt.',
    tryAgainSoon: 'Probeer het zo nog eens.',
    notFound: 'Analyse niet gevonden.',
    notFoundHint: 'Misschien is ze verwijderd.',
    reopenFailed: 'Die analyse kon niet worden geopend.',
    handedOverEmpty: 'De ontvangen partij bevatte geen zetten.',
    handedOverEmptyHint: 'Plak de PGN met de hand of speel nog een partij.',
    clipboardUnavailable: 'Het klembord is niet beschikbaar.',
    clipboardUnavailableHint: 'Plak de tekst met de hand.',
    onlineGames: 'Je online partijen',
    onlineGamesHint:
      'Chess.com of Lichess, alleen met de gebruikersnaam. Je hebt hier geen account nodig en er wordt niets bewaard.',
    gameToAnalyse: 'Te analyseren partij',
    halfMoves: '{n} halve zetten',
    pastePlaceholder: 'Plak een PGN, een zettenlijst of een FEN',
    whichSide: 'Welke kant ben jij?',
    neitherSide: 'Geen van beide',
    sideHint: 'De uitleg richt zich tot deze speler, ook bij de zetten van de tegenstander.',
    depthLabel: 'Analysediepte',
    depthHint:
      'Dieper = betrouwbaarder, maar trager. 18 is genoeg voor de fouten van een clubspeler; 24 om twee goede zetten te scheiden.',
    handedOverReady:
      'Je partij staat klaar, met jouw kleur ingesteld. Pas de diepte aan als je wilt en start de analyse.',
    sharedServer:
      "De engine bekijkt elke stelling op een gedeelde server: reken op zo'n dertig seconden per partij. Gratis en onbeperkt, maar er is maar één machine.",
    phasePositionsServer: 'Stellingen beoordelen (engine op de server)',
    phasePositionsBrowser: 'Stellingen beoordelen (engine in de browser)',
    phaseWriting: 'Uitleg schrijven',
    abort: 'Analyse afbreken',
    engineNote:
      'De analyse gebruikt eerst Stockfish op de server. Is die niet beschikbaar, dan gaat ze verder in je browser, iets minder diep.',
    pgnEvent: 'Analyse van Le Coup Parfait',
    pgnCopied: 'PGN gekopieerd',
    pgnCopiedHint: 'Plak hem waar je wilt: de aantekeningen zitten erin.',
    copyRefused: 'De browser weigerde te kopiëren',
    copyRefusedHint: 'Gebruik ‘PGN’ voor het bestand.',
    imageFailed: 'Afbeelding niet gelukt',
    imageFailedHint: 'De browser wilde de stelling niet tekenen.',
    imageSaved: 'Afbeelding bewaard',
    imageSavedHint: 'De stelling, met de laatste zet gemarkeerd.',
    gameResult: 'Uitslag van de partij',
    backToDashboard: 'Terug naar het overzicht: curve, alternatieven, sleutelmomenten',
    stepByStepTitle: 'Stap voor stap: een bord, een zin, een knop',
    stepByStep: 'Stap voor stap',
    voiceOn: 'Stem aan',
    voiceOff: 'Stem uit',
    copyPgnTitle: 'Kopieer de PGN met aantekeningen om hem elders te analyseren',
    downloadPgnTitle: 'Download de partij met aantekeningen als PGN',
    saveImageTitle: 'Bewaar de stelling als PNG-afbeelding',
    analyseAGame: 'Een partij analyseren',
    otherGame: 'Andere partij',
    recommendedLine: 'Aanbevolen variant',
    notReplayable:
      'Die zet kan in deze stelling niet worden nagespeeld: uitleg zou verzonnen zijn.',
    whatYouCouldPlay: 'Wat je had kunnen spelen',
    rankTitle: 'Zet {rang} van {total} volgens de engine',
    moveNotationTitle: 'De zet, in schaaknotatie',
    scoreTitle: 'Beoordeling na deze zet, in pionnen. Positief: wit staat beter.',
    engineLineTitle: 'Door de engine verwachte variant: {coups}',
    playedTitle: 'De zet die je in de partij speelde',
    played: 'gespeeld',
    bestTitle: 'De eerste keus van de engine in deze stelling: die moest je spelen',
    best: 'beste',
    summary: 'Partijoverzicht',
    accuracy: 'Nauwkeurigheid',
    noTurningPoint:
      'Geen enkele zet deed de partij kantelen: het voordeel wisselde nooit ineens van kant.',
    keyMoments: 'Sleutelmomenten',
    winner: 'Winnaar van de partij',
    averageLossOf: 'gemiddeld verlies: {acpl} centipionnen ·',
    performanceOf: 'prestatie in deze partij ≈ {elo} Elo',
    performanceTitle:
      'Wat de zetten van deze partij waard zijn, niet je rating. Eén blunder verliest een goed gespeelde partij, en een zwakke tegenstander flatteert de meting.',
    import: 'Een partij importeren',
    importPlaceholder: 'Plak hier een PGN, een FEN of een zettenlijst…',
    analyse: 'Analyse starten',
    analysing: 'Bezig met analyseren…',
    depth: 'Diepte',
    bestMove: 'Beste zet',
    yourMove: 'Jouw zet',
    evaluation: 'Evaluatie',
    evalBar: 'Evaluatiebalk',
    whyBetter: 'Waarom dat beter is',
    engineLines: 'Varianten van de engine',
    openingPlayed: 'Gespeelde opening',
    estimatedLevel: 'Geschat niveau',
    averageLoss: 'Gemiddeld verlies',
    exportPgn: 'Exporteren als PGN',
    speak: 'Hardop voorlezen',
    stopSpeaking: 'Voorlezen stoppen',
  },

  ia: {
    title: 'AI-assistent',
    optional: 'Optioneel. Al het andere in de app werkt ook zonder.',
    blurbBefore:
      'De uitleg bij elke zet schrijft de app zelf, offline en zonder sleutel. Met je eigen account komt er iets bij:',
    blurbStrong: 'een hele partij laten doornemen en je eigen vragen stellen',
    blurbAfter: ': “wat als ik iets anders had gespeeld?”, “waarom is dat veld zwak?”.',
    enable: 'De assistent inschakelen',
    enableHint: 'Met je eigen account, of met een gratis dienst die er geen nodig heeft.',
    provider: 'Aanbieder',
    onYourMachine: 'op je eigen computer',
    keyRequired: 'sleutel nodig',
    keyOptional: 'sleutel optioneel',
    apiKey: 'API-sleutel',
    pasteKey: 'Plak hier je sleutel',
    keyOptionalPlaceholder: 'Laat leeg als de dienst er geen vraagt',
    keyStorage:
      'Alleen in deze browser bewaard: nooit op onze servers, nooit gekoppeld aan je account.',
    model: 'Model',
    refreshList: 'Lijst vernieuwen',
    pickModel: '— kies een model —',
    savedModel: '{modele} (bewaard)',
    noModelLocal: 'Geen model gevonden. Start de dienst, download een model en vernieuw.',
    noModelRemote:
      'Vul je sleutel in om de lijst te zien, of typ de modelnaam die je aanbieder gebruikt.',
    retiredModel:
      'Dit model hoort bij een ingetrokken generatie. Het mislukt bij de eerste aanroep: kies een nieuwer.',
    seeModels: 'Bekijk de modellen van {fournisseur} ↗',
    answerLength: 'Lengte van de antwoorden',
    lengthShort: 'heel kort',
    lengthMedium: 'gemiddeld',
    lengthLong: 'uitgebreid',
    testConnection: 'Verbinding testen',
    testOk: 'antwoordt',
    testKo: 'mislukt',
    answers: 'De assistent antwoordt.',
    noAnswer: 'De assistent antwoordt niet.',
    remoteKeyBefore: 'Je sleutel staat in deze browser en wordt alleen gestuurd naar',
    remoteKeyMiddle:
      '. Omdat browsers deze diensten niet rechtstreeks mogen aanroepen, gaat het verzoek',
    remoteKeyStrong: 'via deze server',
    remoteKeyAfter:
      ', die het doorgeeft zonder iets te bewaren. Bij een installatie die je niet zelf host moet je de host dus vertrouwen; een lokale dienst heeft dat nadeel niet.',
    localKeyBefore:
      'Deze dienst draait op je eigen computer: je browser praat er rechtstreeks mee, en',
    localKeyStrong: 'niets gaat via onze servers',
    localKeyAfter:
      '. Mislukt de aanroep, dan moet je hem meestal toestaan webpagina’s te antwoorden (variabele',
    localKeyEnd: 'voor Ollama).',
    keysCleared: 'Sleutels uit deze browser gewist.',
    clearKeys: 'Al mijn sleutels uit deze browser wissen',
    otherService: 'Andere dienst',
    removeProvider: '{nom} verwijderen',
    customName: 'Naam',
    customUrl: 'API-adres',
    customUrlHint: 'Het OpenAI-compatibele basisadres, zonder “/chat/completions”.',
    customAdd: 'Toevoegen',
    addOpenAiService: 'Een OpenAI-compatibele dienst toevoegen',
    badAddress: 'Ongeldig adres.',
    badAddressHint: 'Bijvoorbeeld: https://api.groq.com/openai/v1',
    defaultCustomName: 'OpenAI-compatibele dienst',
    groupFree: 'Gratis',
    groupAccount: 'Met je account',
    noKeyNeeded: 'geen sleutel nodig',
    freeKey: 'gratis sleutel',
    someModelsFree: 'deels gratis',
    getKey: 'Maak een sleutel bij {fournisseur} ↗',
    mayLog: 'Deze aanbieder kan gratis verzoeken bewaren.',
    nonCommercial: 'Gratis aanbod alleen voor niet-commercieel gebruik.',
    keyIsBilled:
      'Gratis zonder sleutel. Vul je er een in, dan wordt het gebruik in rekening gebracht.',
    emptyAnswer:
      'Het model gaf geen antwoord. Probeer het opnieuw, of kies een ander in de instellingen van de assistent.',
    freeLimit:
      'De gratis limiet van deze dienst is bereikt. Kies een andere gratis aanbieder of probeer het later opnieuw.',
    cutShort: 'Het antwoord stopte voor het einde.',
    gameTitle: 'Terugblik op de partij door een AI',
    gameInvite:
      'Een AI neemt je partij door op basis van de analyse van de engine: wat haar besliste en waaraan je kunt werken.',
    gameConnect: 'Een AI koppelen',
    gameStart: 'De partij laten nabespreken',
    gameWarning: 'Geschreven door een AI: die kan zich vergissen. De cijfers van de engine gelden.',
    gameSettings: 'Instellingen van de AI-assistent',
    askHabit: 'Welke fout komt het vaakst terug?',
    askTraining: 'Waaraan moet ik deze week werken?',
  },

  commentary: {
    winChancesLost: ' · −{n} ptn winstkans',
    best: 'beste',
    listenWhy: 'Luister waarom {coup}',
    listenExplanationOf: 'Luister naar de uitleg van {coup}',
    playInstead: '{coup} – speel liever dit',
    notReplayable: 'Die zet kan in deze stelling niet worden nagespeeld.',
    notReplayableHint: 'Uitleg zou giswerk zijn.',
    placeholder:
      'De commentaarmodus staat aan. Na elke zet zie je wat je had kunnen spelen: de drie beste opties en de reden erachter.',
    staleBefore: 'Over je zet',
    staleAfter: '– de stelling is sindsdien veranderd.',
    check: 'Schaak',
    mate: 'Mat',
    review: 'Nog eens bekijken',
    analysing: 'Zet wordt geanalyseerd…',
    muteVoice: 'Stem dempen',
    unmuteVoice: 'Stem aanzetten',
    replayFull: 'Volledige uitleg opnieuw beluisteren',
    replay: 'Uitleg opnieuw beluisteren',
    hideBestMove: 'Voorgestelde zet op het bord verbergen',
    showBestMove: 'Voorgestelde zet op het bord tonen',
    bestMoveAria: 'Voorgestelde zet tonen',
    resume: 'Partij hervatten',
    pauseToRead: 'Pauzeren om te lezen',
    resumeShort: 'Hervatten',
    pauseShort: 'Pauze',
    whatYouCouldPlay: 'Wat je had kunnen spelen',
    played: 'gespeeld',
    yourMoveBest: 'Jouw zet – de beste',
    nothingBetter: 'De engine had niets beters.',
    disable: 'Commentaarmodus uitzetten',
    toggleTitle: 'Elke zet live becommentariëren',
    mode: 'Commentaarmodus',
  },

  quality: {
    brilliant: 'Briljant',
    great: 'Enige zet',
    best: 'Beste zet',
    excellent: 'Uitstekend',
    good: 'Goede zet',
    book: 'Theorie',
    forced: 'Gedwongen zet',
    inaccuracy: 'Onnauwkeurigheid',
    mistake: 'Fout',
    blunder: 'Blunder',
    miss: 'Gemiste kans',
  },

  legend: {
    aria: 'Wat de pijlen betekenen',
    safeWins: 'Je wint materiaal',
    safeWinsTitle: 'Deze zet wint meer dan hij riskeert.',
    safeSquare: 'Veilig veld',
    safeSquareTitle: 'Daar wordt het stuk niet aangevallen, of het is gedekt.',
    evenTrade: 'Gelijke ruil',
    evenTradeTitle: 'Je verliest evenveel als je slaat.',
    losesPiece: 'Je verliest het stuk',
    losesPieceTitle: 'Het stuk zou zonder genoeg compensatie worden geslagen.',
    played: 'Jouw zet',
    playedTitle: 'De zet die je net hebt gespeeld.',
    playedBad: 'Jouw zet (fout)',
    playedBadTitle: 'De gespeelde zet: volgens de engine duidelijk slechter.',
    best: 'Speel liever dit',
    bestTitle: 'Wat in de vorige stelling beter was dan jouw zet.',
    hint: 'Hint',
    hintTitle: 'De zet die de hint voorstelt.',
    look: 'Kijk hier',
    lookTitle: 'Wat de coach je laat zien.',
    danger: 'Dreiging',
    dangerTitle: 'Een zet van de tegenstander om op te letten.',
    solution: 'De oplossing',
    solutionTitle: 'De verwachte zet.',
    yourMoveNamed: '{coup} – jouw zet',
    insteadNamed: '{coup} – in plaats van jouw zet',
    playedNamed: '{coup} – de gespeelde zet',
    mistakeNamed: '{coup} – fout',
  },

  learn: {
    title: 'Leren',
    subtitle: 'Begeleide lessen, in jouw tempo, met een bord en een stem.',
    pageTitle: 'Leren schaken',
    intro:
      '{lecons} begeleide lessen, {etapes} stappen en een stem die elke zet uitlegt. Je kunt beginnen zonder iets te weten: de eerste les start met een leeg bord.',
    yourProgress: 'Je voortgang',
    lessonsOf: '{faites} / {total} lessen',
    resumeWhere: 'Ga verder waar je was',
    whereToStart: 'Waar te beginnen',
    chapterN: 'hoofdstuk {n}',
    stepOf: 'stap {n} / {total}',
    stepsCount: '{n} stappen',
    chaptersCount: 'hoofdstukken: {n}',
    expandAll: 'Alles uitklappen',
    collapseAll: 'Alles inklappen',
    chapterHeading: 'Hoofdstuk {n}',
    doneOf: '{faites} / {total} gedaan',
    resumable: 'kan worden hervat',
    totalHours:
      'In totaal ongeveer {n} uur inhoud. Geen enkele les is vergrendeld: ga waarheen je wilt, in elke volgorde.',
    palierTitle: 'Jouw niveau',
    palierBlurb:
      'Het programma geordend op wat je op jouw niveau de meeste punten kost, en de motieven die je echt mist.',
    palierDetail: 'Op basis van je rating of een test met twaalf stellingen',
    principesTitle: 'Principes en checklist',
    principesBlurb:
      'Vier vragen voor elke zet en de principes van de drie fasen, elk met zijn uitzondering.',
    principesDetail: 'De checklist verschijnt ook tijdens je partijen',
    ecouteTitle: 'Het programma beluisteren',
    ecouteBlurb:
      'De lessen voorgelezen, zonder iets aan te raken. Om te herhalen terwijl je iets anders doet.',
    ecouteDetail: '{etapes} stappen, na elkaar',
    seanceTitle: 'Trainingspartij',
    seanceShort: 'een partij rond één thema',
    seanceBlurb:
      'Een partij met een vooraf aangekondigd thema en een nabespreking die zegt waar het opdook.',
    seanceDetail: 'Tegenstander passend bij je niveau',
    chapters: 'Hoofdstukken',
    lessons: 'lessen',
    minutes: 'min',
    start: 'Beginnen',
    resume: 'Hervatten',
    completed: 'Afgerond',
    locked: 'Nog op slot',
    nextLesson: 'Volgende les',
    previousLesson: 'Vorige les',
    yourTurnToPlay: 'Jouw beurt: speel de aangegeven zet.',
    correct: 'Precies!',
    tryAgain: 'Niet helemaal — probeer het nog eens.',
    showMe: 'Laat het zien',
    replay: 'Opnieuw bekijken',
    progress: 'Voortgang',
    levels: {
      beginner: 'Beginner',
      intermediate: 'Gevorderd',
      advanced: 'Ervaren',
    },
  },

  train: {
    title: 'Trainen',
    intro:
      'Dezelfde stellingen, vier manieren om ze te gebruiken: de juiste zet zoeken, hem snel herkennen, er elke dag één oplossen – of je niveau meten.',
    puzzles: 'Puzzels',
    puzzlesBlurb:
      'Eén stelling, één zet om te vinden. De moeilijkheid volgt jouw niveau, en een fout sluit de oefening niet af.',
    puzzlesDetail: "6 miljoen stellingen · 12 thema's · eigen rating",
    rush: 'Puzzle rush',
    rushBlurb:
      'Zo veel mogelijk stellingen voordat de tijd op is. Je rekent niet meer, je herkent.',
    rushDetail: '3 minuten, 5 minuten of overleven · na drie fouten is de ronde voorbij',
    daily: 'Dagelijkse uitdaging',
    dailyBlurb:
      'Eén stelling, dezelfde voor iedereen van jouw niveau. De volgende komt om middernacht.',
    dailyDetail: 'Telt mee voor de reeks en de dagopdrachten',
    dailyDone: 'gedaan',
    levelTest: 'Niveautest',
    levelTestBlurb:
      'Twaalf stellingen, moeilijker of makkelijker naargelang je antwoorden. Aan het eind een geschat niveau en waaraan je kunt werken.',
    levelTestDetail: 'Zes minuten · raakt noch je Elo noch je puzzelrating',
  },

  progress: {
    title: 'Beter worden',
    intro:
      'Lessen en de carrière om te leren, stellingen om te oefenen, naslagwerk bij de hand. Je niveau zegt waar je begint.',
    metaDesc: 'Je niveau, de niveautest, begeleide lessen, de carrière en de puzzels op één plek.',
    palier: 'Jouw niveau',
    palierBlurb: 'Wat op jouw niveau de meeste punten kost, en de motieven die je mist.',
    palierDetail: 'Op basis van je rating of de niveautest',
    levelTest: 'Niveautest',
    levelTestBlurb:
      'Stellingen die moeilijker of makkelijker worden met je antwoorden. Aan het eind een niveau en wat je kunt oefenen.',
    levelTestDetail: 'Raakt noch je Elo noch je puzzelrating',
    lessons: 'Begeleide lessen',
    lessonsBlurb: 'Een bord, een stem die elke zet uitlegt, en niets zit op slot.',
    lessonsDetail: '{n} lessen, van de regels tot een openingsrepertoire',
    career: 'Carrière',
    careerBlurb: 'Hoofdstukken om te halen, elk met een les, puzzels en een duel.',
    careerDetail: 'Vereist een account, om je voortgang te bewaren',
    puzzles: 'Puzzels',
    puzzlesBlurb: 'Een stelling, één zet om te vinden. De moeilijkheid volgt die van jou.',
    puzzlesDetail: 'Een fout beëindigt de oefening niet',
    daily: 'Dagelijkse uitdaging',
    dailyBlurb: 'Dezelfde stelling voor iedereen op jouw niveau. De volgende komt om middernacht.',
    dailyDetail: 'Telt mee voor je reeks',
    dailyDone: 'gedaan',
  },

  level: {
    title: 'Niveautest',
    intro:
      'Twaalf stellingen, moeilijker of makkelijker naargelang je antwoorden. Aan het eind een geschat niveau en wat je vooruithelpt.',
    howItWorks: 'Hoe het werkt',
    how1: 'Eén stelling, één zet, en door. Gevonden? Dan wordt de volgende moeilijker, anders makkelijker. Geen hint, geen tweede poging.',
    how2: 'De stellingen komen uit de Lichess-catalogus; hun moeilijkheid is gemeten met miljoenen pogingen. Geen mening, een meting.',
    how3: 'Deze test verandert je puzzelrating en je Elo niet. Reken op zes minuten.',
    lastTest: 'Laatste test: {elo} op {date}. Opnieuw doen vervangt dat resultaat.',
    start: 'Test starten',
    seeMyTier: 'Mijn niveau bekijken',
    loadFailed: 'Kan de stelling niet laden.',
    serviceDown: 'De puzzeldienst is niet bereikbaar.',
    needsCatalogue: 'De test komt binnenkort terug. Intussen kun je een partij spelen.',
    levelSetFailed: 'Je niveau is gemeten, maar de eerste tegenstander kon niet worden ingesteld.',
    positionOf: 'Stelling {n} van {total}',
    positionRating: 'rating {cote}',
    whiteToPlay: 'Wit aan zet: vind de beste zet.',
    blackToPlay: 'Zwart aan zet: vind de beste zet.',
    found: 'Gevonden',
    missed: 'Gemist',
    theMoveWas: 'De zet was',
    nothingToFix:
      'Nu niets te verbeteren: de test meet, hij leert niet. Je vindt dit motief terug in de lijst aan het eind.',
    nextPosition: 'Volgende stelling',
    seeMyLevel: 'Mijn niveau bekijken',
    whereWeAre: 'Stand van de meting',
    nextAround: 'Volgende stelling rond',
    narrowing: 'De schatting wordt met elk antwoord nauwkeuriger.',
    yourLevel: 'Je geschatte niveau',
    foundOf: '{reussies} / {total} gevonden',
    inGame: 'in partijen, ongeveer: de schaal van de rating in de app',
    range: 'tussen {bas} en {haut}',
    pickedUp: 'Je niveautest is overgenomen',
    pickedUpHint: 'Je beginrating is {elo} in plaats van nul. Je eerste partijen stellen hem bij.',
    unknownPosition: 'Een van de stellingen uit de test is niet gevonden.',
    incoherentRun: 'Dit verloop lijkt niet op een afgemaakte test.',
    onPuzzleScale: 'op de puzzelschaal',
    twoNumbers:
      'De twee getallen verschillen, en dat is normaal: een puzzel zegt dat er iets te vinden is, een partij nooit. Gebruik het eerste voor tegenstanders, het tweede voor oefeningen.',
    yourTier: 'Jouw niveau',
    firstOpponentBefore: 'Eerste voorgestelde tegenstander tegen de computer:',
    firstOpponentAfter:
      'Alle {paliers} niveaus blijven bereikbaar met de schuifregelaar, in beide richtingen, en je rating verandert alleen door te spelen.',
    whatProgresses: 'Wat mij nu vooruithelpt',
    playAtThisLevel: 'Op dit niveau spelen',
    retake: 'Test opnieuw doen',
  },

  tier: {
    sources: {
      partie: 'volgens je partijrating',
      puzzle: 'geschat op basis van je puzzelrating',
      test: 'volgens je niveautest',
      declare: 'volgens wat je bij je aanmelding opgaf',
    },
    title: 'Jouw niveau',
    intro:
      'Het programma, niet op hoofdstuk geordend maar op wat je op jouw niveau de meeste punten kost. Hier leer je niets nieuws, alleen de volgorde.',
    yourLevel: 'Jouw niveau',
    nextTierFrom: 'Volgend niveau vanaf {min}: {nom}.',
    takeTest: 'Doe de niveautest',
    retake: 'Test opnieuw doen',
    fromDeclaration:
      'Dit getal komt uit je antwoord bij de aanmelding, niet uit een meting. Twaalf stellingen volstaan om het te controleren.',
    stale:
      'Je meting is {jours} dagen oud. Heb je sindsdien geoefend, dan past dit programma niet meer bij je.',
    testNeutral: 'Twaalf stellingen, zes minuten. De test raakt je rating en je puzzelrating niet.',
    unknown:
      'We weten nog niet waar je staat: geen partij voor rating, geen puzzel. Twaalf stellingen volstaan, zonder je rating te raken.',
    showAnyway: 'Ik begin net, laat het toch zien',
    weaknesses: 'Wat je echt mist',
    weaknessesCount: '{n} motieven gemeten',
    weaknessesHint:
      'Berekend uit je puzzels, motief voor motief. Wat je minder dan vijf keer zag, telt niet: twee fouten uit twee zegt niets.',
    weaknessFound: '{n} van {total} gevonden',
    bestReturn: 'Wat nu het meeste oplevert',
    tierNamed: 'Niveau',
    eloAndAbove: '{min} Elo en hoger',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} hefbomen, op volgorde van opbrengst',
    practise: 'In de praktijk brengen',
    practiseHint:
      'Een trainingspartij op jouw niveau: passende tegenstander, vooraf aangekondigd thema, commentaar aan en een nabespreking van waar het thema opdook.',
    session: 'Trainingspartij',
    sixTiers: 'De zes niveaus',
    backToMine: 'Terug naar mijn niveau',
    alreadySeen: 'al gezien',
    lessonNamed: 'Les · {titre}',
    guidedLesson: 'Begeleide les',
    puzzlesOnTheme: 'Puzzels over dit thema',
    inGameSpeed: '({cadence}, partijen: {parties})',
    inGameSpeedOne: '({cadence}, partijen: {parties})',
    provisionalLeft: '— nog voorlopig: minstens {n} partijen voor een vaste waarde',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Principes en checklist',
    intro:
      'Vier vragen voordat je speelt en {n} leidende principes, elk met het geval waarin het niet geldt.',
    theMemo: 'de checklist',
    beforeEveryMove: 'Voor elke zet.',
    memoHint:
      'Tien seconden, in deze volgorde. De eerste vraag is de belangrijkste en de meest vergeten: op lagere niveaus is de vaakst gemaakte fout je eigen plan volgen zonder naar de zet van de ander te kijken.',
    showInGame: 'Checklist tonen tijdens mijn partijen',
    showInGameHint:
      'Een inklapbaar paneel onder het bord, tegen de computer. Zet het uit zodra het een gewoonte is: dat is het doel van elk hulpmiddel.',
    listTitle: 'De principes en hun uitzonderingen',
    shownCount: '{n} getoond',
    opening: 'Opening',
    endgame: 'Eindspel',
    positional: 'Positiespel',
    phase: 'Fase van de partij',
    allPhases: 'Alles',
    middlegameShort: 'Middenspel',
    spokenPrinciple: '{regle} {pourquoi} Uitzondering: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'In praktijk brengen',
    practiseHint:
      'Een gelezen principe verandert niets; een principe dat je twintig keer achter elkaar moest toepassen verandert alles. Lessessies kondigen daarom vooraf een thema aan.',
    readAloud: 'Elk principe kan worden voorgelezen: de luidspreker rechts.',
  },

  elo: {
    title: 'Elo-calculator',
    intro:
      'Je rating, je K-factor, je partijen: wat het toernooi je oplevert of kost, partij voor partij, en je prestatie. De formule is die van de FIDE.',
    yourRating: 'Je rating',
    ratingRange: 'Tussen 1000 en 3500.',
    coefficient: 'K-factor',
    k40: 'minder dan 30 partijen met rating, of jonger dan 18 en onder 2300',
    k20: 'het gewone geval, onder 2400',
    k10: 'zodra 2400 is bereikt, ook na een daling',
    win: 'Winst',
    drawResult: 'Remise',
    loss: 'Verlies',
    gamesHint: 'rating van de tegenstander, dan de uitslag',
    yourGames: 'Je partijen',
    opponentRating: 'Rating van tegenstander {n}',
    gameResult: 'Uitslag van partij {n}',
    removeGame: 'Partij {n} verwijderen',
    addGame: 'Partij toevoegen',
    summary: 'Balans',
    change: 'Verandering',
    newRating: 'nieuwe rating',
    score: 'Score',
    expected: 'verwacht',
    performance: 'Prestatie',
    opponentsAt: 'tegenstanders van',
    onAverage: 'gemiddeld',
    formulaNote:
      'Verwachte score volgens de logistische formule, verschil begrensd op 400 punten zoals bij de FIDE; prestatie uit haar omrekentabel, begrensd op ±800. De Franse bond gebruikt dezelfde formule voor zijn nationale rating.',
  },

  listen: {
    stepHeader: 'stap {n} / {total}',
    playing: 'speelt af',
    paused: 'gepauzeerd',
    stepOf: 'stap {n} / {total}',
    title: 'Het programma beluisteren',
    intro:
      'Het programma voorgelezen, zonder iets aan te raken: de coach praat, het bord volgt, de volgende stap komt als de zin klaar is. Om te herhalen terwijl je iets anders doet.',
    revisionBefore:
      'Stappen waarin je normaal zelf een zet doet, worden voor je gespeeld: je hoort de oplossing in plaats van haar te zoeken. Dit is dus',
    revisionStrong: 'herhaling',
    revisionMiddle: ' en geen leren. Begin met',
    revisionLink: 'de begeleide lessen',
    revisionAfter: 'en beluister ze daarna.',
    wholeCurriculum: 'Het hele programma',
    wouldAskYou:
      'In de les zou je hier gevraagd worden: {consigne}. De zet wordt voor je gespeeld.',
    previousStep: 'Vorige stap',
    nextStep: 'Volgende stap',
    pause: 'Pauze',
    listen: 'Luisteren',
    previousLesson: 'Vorige les',
    nextLesson: 'Volgende les',
    doItForReal:
      'Interesse in deze les? Doe hem echt: {lecon}. Je onthoudt wat je speelde, niet wat je hoorde.',
  },

  puzzles: {
    solutionSpoken: 'De oplossing is {coup}',
    title: 'Puzzels',
    streakChip: 'reeks van {n}',
    subtitle: 'Zes miljoen tactische stellingen, gesorteerd op thema en niveau.',
    yourRating: 'Jouw puzzelrating',
    findTheMove: 'Vind de beste zet',
    whiteToPlay: 'Wit aan zet',
    blackToPlay: 'Zwart aan zet',
    correct: 'Goed gezien!',
    incorrect: 'Dat is het niet.',
    solved: 'Opgelost',
    next: 'Volgende puzzel',
    retry: 'Opnieuw proberen',
    showSolution: 'Oplossing tonen',
    themes: 'Thema’s',
    allThemes: 'Alle thema’s',
    streak: 'Reeks',
    loadFailed: 'Kon geen puzzel laden.',
    unusable: 'Deze puzzel is onbruikbaar',
    unusableHint: 'De stelling van deze puzzel past niet bij de oplossing. De volgende klopt wel.',
    noneAvailable: 'Geen puzzel beschikbaar',
    emptyBase: 'De puzzels zijn snel terug. Probeer het zo nog eens.',
    serviceDown: 'De puzzeldienst is niet bereikbaar.',
    spokenWhite: 'Wit aan zet. Zoek de beste zet.',
    spokenBlack: 'Zwart aan zet. Zoek de beste zet.',
    onlyOne: 'Vind de beste zet. Er is er maar één.',
    findBest: '— zoek de beste zet',
    notIt: 'Dat is hem niet. Nog een poging.',
    solutionIs: 'Oplossing:',
    dailyDone: 'Dagelijkse uitdaging voltooid!',
    dailyAlreadyDone: 'vandaag al gedaan',
    dailyOnlyOne: 'één enkele stelling',
    timedRun: 'Race tegen de klok',
    solvedTitle: 'Opgelost!',
    solvedDaily:
      'Dat was de stelling van de dag, dezelfde voor iedereen op jouw niveau. De volgende komt om middernacht.',
    solvedFirstTry: 'Meteen gevonden. Dat was precies wat er te zien was.',
    solvedAfterTries:
      'Goed gespeeld. Doe er nog een met hetzelfde thema om het motief vast te zetten.',
    failedTitle: 'Gemist',
    shouldHavePlayed: 'De zet was',
    replayRevealed:
      'Speel de stelling opnieuw: door de zet zelf te doen ga je het motief in één oogopslag herkennen.',
    replayOrReveal:
      'Speel de stelling opnieuw, of vraag de oplossing als je vastzit: door de zet zelf te doen ga je het motief herkennen.',
    whatToSee: 'Wat er te zien was',
    puzzleRating: 'Puzzelrating: {cote}',
    skip: 'Overslaan',
    restart: 'Opnieuw beginnen',
    myQuests: 'Mijn opdrachten',
    leaveDaily: 'Andere puzzels',
    seeCategory: 'Categorie tonen',
    accountHint: 'Maak een account om je puzzelrating te volgen en stellingen niet dubbel te zien.',
    themeNames: {
      all: 'Alle',
      fork: 'Vork',
      pin: 'Penning',
      skewer: 'Röntgenaanval',
      discoveredAttack: 'Aftrekaanval',
      hangingPiece: 'Hangend stuk',
      mateIn1: 'Mat in 1',
      mateIn2: 'Mat in 2',
      backRankMate: 'Mat op de onderste rij',
      sacrifice: 'Offer',
      promotion: 'Promotie',
      zugzwang: 'Zetdwang',
      trappedPiece: 'Ingesloten stuk',
      quietMove: 'Stille zet',
    },
    dailyPuzzle: 'Puzzel van de dag',
  },

  session: {
    badge: 'sessie',
    opponentLevel: '{elo} Elo · niveau {niveau}',
    atThisTier: 'op deze trede: {n}',
    title: 'Trainingspartij',
    countOne: 'sessies: {n}',
    countMany: 'sessies: {n}',
    intro:
      'Een partij tegen de computer met een passende tegenstander, een vooraf genoemd thema en een nabespreking die zegt waar dat thema opdook.',
    whichLevel: 'Op welk niveau',
    opponentBefore: 'Je tegenstander:',
    opponentAfter:
      ', ongeveer {elo} Elo, dus rond jouw niveau. Een sessie is geen krachtmeting: is de tegenstander te sterk, dan komt het thema nooit voor.',
    whichTheme: 'Over welk thema',
    pickForMe: 'Kies er een voor mij',
    beforeStarting: 'Voor je begint',
    commentEachMove: 'Elke zet becommentariëren',
    commentEachMoveHint:
      'Na elke zet van jou de drie beste mogelijkheden met de reden, en de aanbevolen zet met een pijl. Zonder speelt het ook goed.',
    whatYouWatch: 'Waar je op let',
    atTheEnd: 'Aan het eind',
    debriefPromise:
      'De nabespreking telt de stellingen waarin ‘{theme}’ voorkwam, voor en tegen je, en zegt bij welke zetten.',
    start: 'Start de sessie',
    pickTheme: 'Kies een thema',
  },

  coach: {
    nav: 'Mijn coach',
    navHint: 'Volgt je partijen op Chess.com en Lichess',
    metaTitle: 'Mijn coach',
    metaDesc:
      'De coach leest je partijen op Chess.com en Lichess, analyseert ze en zegt waaraan je kunt werken.',
    title: 'Mijn coach',
    intro: 'Hij analyseert je partijen op Chess.com en Lichess, ook als je er niet bent.',
    gateTitle: 'De coach heeft een account nodig',
    gateWhy: 'Hij bewaart je partijen en fouten onder jouw naam.',
    gain1: 'Je partijen op Chess.com en Lichess, vanzelf geanalyseerd',
    gain2: 'Je fouten, klaar om te herhalen',
    gain3: 'Waar je eerst aan moet werken',
    loadFailed: 'Je coach is niet bereikbaar.',
    saveFailed: 'Dit kan nu niet worden gewijzigd.',
    toWorkOn: 'Om aan te werken',
    opening: 'Opening',
    middlegame: 'Middenspel',
    endgame: 'Eindspel',
    adviceOpening: 'Aan het begin van de partij verlies je het meest.',
    adviceMiddlegame: 'In het midden van de partij verlies je het meest.',
    adviceEndgame: 'Aan het eind van de partij verlies je het meest.',
    trainOpening: 'Mijn openingen oefenen',
    trainMiddlegame: 'Puzzels oplossen',
    trainEndgame: 'Eindspelen spelen',
    yourMistakes: 'Je fouten',
    nothingStandsOut: 'Niets opvallends',
    keepPlaying: 'Speel door: met meer partijen kan je coach meer vertellen.',
    review: 'Mijn {n} fouten herhalen',
    reviewOne: 'Mijn fout herhalen',
    won: 'Gewonnen',
    drawn: 'Remise',
    lost: 'Verloren',
    accuracy: 'Nauwkeurigheid',
    percent: '{n}%',
    lastGames: 'Laatste partijen',
    noMistake: 'geen fouten',
    mistakes: '{n} fouten',
    mistakesOne: '1 fout',
    accounts: 'Gevolgde accounts',
    follow: 'Volgen',
    stop: 'Stoppen',
    stopAria: '{service} niet meer volgen',
    homeLink: 'Mijn coach · {n} fouten te herhalen',
    homeLinkOne: 'Mijn coach · 1 fout te herhalen',
    followThis: 'Laat de coach mijn partijen volgen',
    unknownPlayer: 'Naam niet gevonden.',
    stateWaiting: 'De coach zoekt je partijen…',
    stateAnalysing: '{n} partijen worden geanalyseerd…',
    stateAnalysingOne: '1 partij wordt geanalyseerd…',
    stateUpToDate: 'Bijgewerkt',
    stateTrouble: 'Geen antwoord, het wordt opnieuw geprobeerd.',
  },

  revoir: {
    nav: 'Mijn fouten om te herhalen',
    navHint: 'Je eigen fouten, op het juiste moment terug',
    metaTitle: 'Mijn fouten om te herhalen',
    metaDesc:
      'De fouten uit je analyses komen met groeiende tussenpozen terug tot je ze goed speelt.',
    title: 'Mijn fouten om te herhalen',
    intro:
      'De fouten uit je analyses komen hier terug. Vind je de zet, dan komt de stelling later terug; anders morgen.',
    dueToday: 'Vandaag te herhalen: {n}',
    box: 'Vak {n} van {max}',
    findBetter: 'Vind iets beters dan {coup}',
    findBetterHint: 'Dat speelde je in deze stelling. Er was iets beters.',
    dontKnow: 'Ik zie het niet',
    notThis: 'Die is het niet.',
    foundTitle: 'Gevonden',
    foundHint: 'Komt terug: {date}.',
    missedTitle: 'Deze keer niet',
    missedHint: 'Komt morgen terug.',
    bestWas: 'Beste zet:',
    youPlayed: 'In je partij:',
    why: 'Waarom',
    next: 'Volgende stelling',
    finish: 'Klaar',
    doneTitle: 'Herhaling klaar',
    doneScore: 'Vandaag gevonden: {ok} van {n}.',
    doneHint: 'De gemiste komen morgen terug, de andere later.',
    backToProgress: 'Terug naar Beter worden',
    nothingDue: 'Vandaag niets te herhalen',
    nothingDueHint: 'Volgende herhaling: {date}.',
    noAnalysis: 'Nog geen analyse',
    noAnalysisHint:
      'Analyseer ingelogd een van je partijen: de fouten komen hier, tot je ze goed speelt.',
    analyse: 'Een partij analyseren',
    noMistake: 'Geen fout gevonden',
    noMistakeHint: 'Je bewaarde analyses bevatten geen fout van jou, of je kleur was niet bekend.',
    catchingUp: 'Fouten zoeken in je analyses…',
    loadFailed: 'Je fouten konden niet worden geladen.',
    needsAccount: 'Fouten herhalen vraagt een account',
    needsAccountHint:
      'Je fouten komen uit je bewaarde analyses, en de herhaling moet je de volgende dag terugvinden: we moeten weten van wie ze zijn.',
    gateTitle: 'Fouten herhalen vraagt een account',
    gateWhy:
      'De stellingen komen uit je bewaarde analyses, en het schema moet je van dag tot dag onthouden.',
    gain1: 'Je fouten, uit elke partij die je analyseert',
    gain2: 'Terug na 1, 2, 4, 8 en dan 16 dagen zolang je ze vindt',
    gain3: 'De uitleg bij elke fout, zodra je de stelling hebt gespeeld',
  },

  mesOuvertures: {
    nav: 'Mijn openingen',
    navHint: 'Kies ze en speel ze na tot je ze kent',
    metaTitle: 'Mijn openingen',
    metaDesc:
      'Kies je openingen en speel ze zet voor zet na, met steeds langere tussenpozen, tot je ze kent.',
    title: 'Mijn openingen',
    intro: 'Kies je openingen en speel ze na tot je ze kent.',
    asWhite: 'Met wit',
    asBlack: 'Met zwart',
    pickOne: 'Kies hieronder een eerste opening.',
    upToDate: 'Helemaal bij. Volgende sessie op {date}.',
    today: '{n} varianten te spelen',
    todayOne: '1 variant te spelen',
    start: 'Beginnen',
    progressOf: 'Voortgang: {nom}',
    replay: 'Naspelen: {nom}',
    quit: 'Stoppen',
    doneTitle: 'Sessie klaar',
    doneHint: 'Je varianten komen op het juiste moment terug.',
    backToList: 'Mijn openingen',
    yourMove: 'Wat is jouw zet?',
    playThis: 'Speel {coup}',
    alsoPlayed: 'Die wordt ook gespeeld. Zoek de andere zet.',
    showMe: 'Laat zien',
    seen: 'Nu jij, zonder hulp',
    clean: 'Foutloos',
    again: 'Komt aan het eind van de sessie terug',
    fromMemory: 'Uit het hoofd naspelen',
    next: 'Verder',
    train: 'Oefenen',
  },

  rush: {
    errorsOf: '{n} van {max} fouten',
    errorsOfOne: '{n} van {max} fouten',
    title: 'Race tegen de klok',
    whiteToPlay: 'Wit aan zet: zoek de zet, snel.',
    blackToPlay: 'Zwart aan zet: zoek de zet, snel.',
    hint: 'De ene puzzel na de andere, steeds moeilijker. Na drie fouten is het voorbij.',
    threeMinutes: '3 minuten',
    threeMinutesHint: 'De spannendste. Je rekent niet meer, je herkent.',
    fiveMinutes: '5 minuten',
    fiveMinutesHint: 'Net genoeg om in je ritme te komen.',
    survival: 'Overleven',
    survivalHint: 'Geen klok. Drie fouten en het is voorbij.',
    preparing: 'Voorbereiden…',
    start: 'Beginnen',
    footer:
      'Puzzels leren je vinden; deze leert je herkennen. Dat ontbreekt het meest in snelle partijen.',
    backToPuzzles: 'Terug naar de puzzels',
    solvedCount: 'puzzels opgelost',
    solvedOne: 'puzzel opgelost',
    recordIs: 'Je record:',
    puzzlesWord: 'puzzels.',
    solvedWord: 'opgelost',
    newRecord: 'Nieuw record',
    recordStays: 'Je record blijft {n}.',
    playAgain: 'Nog een keer',
    changeMode: 'Andere modus',
    stopRun: 'Stoppen',
  },

  duel: {
    title: 'Puzzelduel',
    hint: 'Dezelfde puzzels, drie minuten, hoogstens drie fouten. Wie er het meest oplost, wint.',
    challenge: 'Uitdagen',
    challengeFriend: 'Daag een vriend uit',
    noFriends: 'Nog niemand om uit te dagen',
    noFriendsHint: 'Voeg een vriend toe en kom dan terug.',
    addFriend: 'Vriend toevoegen',
    needsAccount: 'Voor een duel is een account nodig',
    from: '{pseudo} daagt je uit voor een puzzelduel',
    detail: '{n} min · dezelfde puzzels',
    waitingAnswer: 'Wachten op antwoord van {pseudo}…',
    waitingPlayer: 'Wachten op {pseudo}…',
    waitingHint: 'Het duel begint zodra jullie er allebei zijn.',
    declined: '{pseudo} heeft geweigerd.',
    gone: 'Dit duel bestaat niet meer',
    allDuels: 'Kies een vriend',
    getReady: 'Klaar?',
    seriesOver: 'Je bent klaar!',
    waitingEnd: '{pseudo} speelt nog.',
    won: 'Je hebt gewonnen!',
    lost: 'Je hebt verloren',
    draw: 'Gelijkspel',
    fewerErrors: 'Beslist op fouten.',
    rematch: 'Revanche',
    stop: 'Stoppen',
    offline: 'Verbinding verbroken. Nieuwe poging…',
  },

  correspondence: {
    daysLeft: 'nog {n} dagen',
    dayLeftOne: 'nog {n} dag',
    title: 'Correspondentie',
    hint: 'Een zet wanneer het jou uitkomt. Niemand wacht achter een scherm.',
    needsAccount: 'Voor correspondentieschaak is een account nodig',
    needsAccountHint: 'Een partij die weken duurt, moet je van sessie tot sessie terugvinden.',
    moveRefused: 'Zet geweigerd.',
    noGame: 'Geen partij. Begin er een met iemand uit je adresboek.',
    newGame: 'Nieuwe partij',
    newGameHint: 'Je start hem op het speelscherm, met een tempo in dagen.',
    playSomeone: 'Speel tegen iemand',
    yourTurnIn: 'Jij bent aan zet: {temps}',
    waiting: 'Wachten',
    finished: 'afgelopen · {resultat}',
    yourTurnShort: 'jouw beurt · {temps}',
    waitingShort: 'wacht',
    overdue: 'termijn verstreken',
    hoursLeft: 'nog {n} uur',
    resignConfirm: 'Deze partij opgeven?',
    pickAGame: 'Kies links een partij, of begin er een met iemand uit je lijst.',
    versus: 'tegen {nom}',
    youPlayDay: '· je speelt met {couleur} · dagen per zet: {n}',
    youPlayDays: '· je speelt met {couleur} · dagen per zet: {n}',
    gameOver: 'Partij afgelopen: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Elementaire mats',
        texte:
          'Een kale koning mat zetten: met de dame, met een toren, met twee torens, met twee lopers en ten slotte met loper en paard, het enige mat dat een echte methode vraagt. Zonder deze technieken heb je niets aan materiaalwinst.',
      },
      pawn: {
        nom: 'Pionneneindspelen',
        texte:
          'Alleen koningen en pionnen. Ze lijken het eenvoudigst en zijn het meest genadeloos: één onnauwkeurige zet maakt van winst remise. Hier leer je de oppositie en de regel van het vierkant.',
      },
      bishop: {
        nom: 'Lopereindspelen',
        texte:
          'De loper is sterk in open stellingen, maar beheerst maar de helft van de velden. Vandaar de valkuil van de loper van de verkeerde kleur, die eindspelen met een pion meer remise maakt.',
      },
      knight: {
        nom: 'Paardeneindspelen',
        texte:
          'Het paard is traag: het heeft meerdere zetten nodig om het bord over te steken. In deze eindspelen telt de plaats van de koning veel meer dan die van het paard.',
      },
      'knight-bishop': {
        nom: 'Loper tegen paard',
        texte:
          'Het klassieke duel. Open stelling en pionnen op beide vleugels: de loper heerst. Gesloten stelling en vaste pionnen: het paard is in het voordeel.',
      },
      'rook-pawn': {
        nom: 'Toreneindspelen met pionnen',
        texte:
          'Verreweg de meest voorkomende in de praktijk. Lucena, Philidor, de toren achter de vrijpion: een paar sleutelstellingen volstaan om honderden partijen te redden of te winnen.',
      },
      'rook-pieces': {
        nom: 'Toren tegen stukken',
        texte:
          'Toren tegen loper, tegen paard, tegen twee lichte stukken. Ongelijke krachten, waarbij punten tellen bijna niets zegt.',
      },
      queen: {
        nom: 'Dame-eindspelen',
        texte:
          'De dame geeft schaak na schaak: deze eindspelen worden op het scherp van de snede gespeeld, tussen gedwongen winst en eeuwig schaak.',
      },
    },
    configurations: '{n} configuraties',
    solvedOf: '{n} / {total} opgelost',
    drawHeld: 'Remise gehouden!',
    missingBase: 'Eindspelen niet beschikbaar',
    source: 'Stellingen uit {depot}, onder de licentie GPL-3.0.',
    missingBaseHint: 'De eindspelen zijn snel terug. Probeer het zo opnieuw.',
    title: 'Eindspeltraining',
    intro:
      '{n} geordende stellingen. Je krijgt een doel, winnen of remise houden, en de computer verdedigt zich zo goed mogelijk. Je moet het uitspelen: er is geen oplossing om op te zeggen.',
    yourObjective: 'Je doel',
    piecesCount: '{n} stukken',
    solved: 'opgelost eindspel',
    difficultyOf: 'moeilijkheid {n}/5',
    spokenDraw: 'Je speelt met {couleur}. Houd remise.',
    spokenMate: ' Het is op zijn best mat in {n} zetten.',
    playAndWin: 'Je speelt met {couleur}. Win deze stelling.{mat}',
    allFamilies: 'Alle families',
    win: 'Winnen',
    holdDraw: 'Remise houden',
    mateIn: ' · mat in {n}',
    winWithMate: 'Winnen – op zijn best mat in {n} zetten',
    wonMessage: 'Gewonnen. De techniek is van jou.',
    drawnMessage: 'Remise gehouden. Precies wat nodig was.',
    thisExercise: 'deze oefening',
    listenInstruction: 'De opdracht beluisteren',
    youPlay:
      'Je speelt met {couleur}. De computer verdedigt zich zo goed hij kan: je krijgt niets cadeau.',
    won: 'Gewonnen!',
    missed: 'Doel gemist',
    lost: 'Stelling verloren',
    retryWin:
      'De stelling was gewonnen. Probeer het opnieuw: in een eindspel is één onnauwkeurigheid genoeg om alles weg te geven.',
    retryDraw:
      'Je moest standhouden. Probeer het opnieuw en zoek het precieze veld voor je koning.',
    acquired: 'Techniek onder de knie. Ga naar de volgende stelling, een tikje moeilijker.',
    fiftyMoves:
      'De vijftigzettenregel geldt: zonder vooruitgang wordt de partij remise verklaard, en dat is een mislukking als het doel winnen is.',
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Geen zet vastgelegd.',
    noMoveHint: 'Verbind een elektronisch bord en de partij schrijft zichzelf.',
    intro:
      'Leg het toestel tussen de twee spelers. Ieder tikt na zijn zet op zijn eigen kant, zoals bij een mechanische klok. Met een elektronisch bord hoef je niets aan te raken: het ziet de zet, wisselt de klok en noteert de partij.',
    start: 'Start: wit aan zet',
    startHint: 'De eerste tik start de klok van wit zonder er tijd af te halen.',
    analyse: 'Partij analyseren',
    asSeenByBoard: 'De partij zoals het bord die zag',
  },

  savedAnalyses: {
    sourceLocal: 'Hier gespeelde partij',
    sourceChesscom: 'Geïmporteerd van Chess.com',
    sourceLichess: 'Geïmporteerd van Lichess',
    sourcePgn: 'Geplakte PGN',
    depth: 'diepte {n}',
    accuracy: 'nauwkeurigheid: {n}%',
    unshareAria: 'Analyse {blancs} – {noirs} niet meer delen',
    shareAria: 'Analyse {blancs} – {noirs} delen',
    title: 'Je analyses',
    unshare: 'Niet meer delen: de link werkt dan niet meer',
    share: 'Delen met een link, zonder account',
    forget: 'Vergeet deze analyse',
    forgetNamed: 'Vergeet de analyse {blancs} – {noirs}',
    removeFailed: 'Intrekken is niet gelukt.',
    linkRemoved: 'Link ingetrokken',
    linkRemovedHint: 'De analyse is via die link niet meer bereikbaar.',
    shareFailed: 'Delen is niet gelukt.',
    linkCopied: 'Link gekopieerd',
    shareLink: 'Link om te delen',
    deleteFailed: 'Verwijderen is niet gelukt.',
    hint: 'Al berekend: ze openen meteen, de engine rekent niet opnieuw.',
  },

  streak: {
    days: '{n} dagen',
    dayOne: '{n} dag',
    daysShort: '{n} d',
    record: 'record: {n}',
    inARow: '{n} dagen op rij',
    inARowOne: '{n} dag op rij',
    goToDaily: 'dagen op rij – naar de dagopgave',
    seeStreak: 'dagen op rij – bekijk je reeks',
    streakOf: 'Reeks van {n}',
    lastSevenDays: 'de laatste zeven dagen · vandaag rechts',
    resetsToZero: 'Eén dag niets, en de vlam begint weer bij nul.',
    todayBefore: 'Vandaag:',
    questsOf: 'opdrachten van {total}.',
    questOf: 'opdracht van {total}.',
    atStake: ' Je reeks staat op het spel.',
    dailyAlreadyDone: 'Dagopgave al gedaan',
    takeDaily: 'Naar de dagopgave',
    ofOneDay: 'reeks van {n} dag',
    ofDays: 'reeks van {n} dagen',
    dayCounts:
      'Een dag telt zodra een van de {n} opdrachten klaar is, en de dagopgave is er een van.',
    otherQuests: 'De {n} andere opdrachten bekijken',
  },

  stakes: {
    listenStakes: 'Luister waar het om gaat: {nom}',
    spoken:
      '{nom}. {idee} De structuur: {structure} Het plan van wit: {planBlancs} Het plan van zwart: {planNoirs} De valstrik: {piege}',
    forWhite: 'voor wit',
    forBlack: 'voor zwart',
    whitePlan: 'Het plan van wit',
    blackPlan: 'Het plan van zwart',
    structure: 'De structuur',
    trap: 'De valstrik',
    guidedLesson: 'De begeleide les',
    seeOnBoard: 'Op het bord bekijken',
  },

  errors: {
    somethingWrong: 'Er ging iets mis',
    somethingWrongHint:
      'Het scherm kon niet worden getoond. Het ligt niet aan jou en het is waarschijnlijk niet blijvend: opnieuw proberen is meestal genoeg.',
    notFound: 'Deze pagina bestaat niet',
    notFoundHint:
      'Het adres is misschien oud, of de partij, het profiel of de studie die je zoekt is verwijderd.',
    incidentRef: 'Incidentnummer:',
    backHome: 'Terug naar de startpagina',
    playAGame: 'Een partij spelen',
  },

  arenas: {
    running: 'Bezig',
    scheduled: 'Binnenkort',
    finished: 'Afgelopen',
    createFailed: 'Maken is niet gelukt.',
    created: 'Arena gemaakt.',
    createdHint: 'Begint over vijf minuten.',
    soloBlurb:
      'Jij alleen tegen de computer. Drie tot zeven tegenstanders, van gekozen of wisselende sterkte, met een stand op punten.',
    title: "Arena's",
    hint: 'Kom en ga wanneer je wilt. Na elke partij word je opnieuw ingedeeld.',
    namePlaceholder: 'Naam van de arena: “Donderdagblitz”',
    nameAria: 'Naam van de nieuwe arena',
    create: 'Maken',
    createHint: '3 minuten per partij, 45 minuten arena, start over 5 minuten.',
    none: 'Geen arena',
    noneSignedIn: 'Maak er een: hij start over vijf minuten, tijd genoeg voor de anderen.',
    noneSignedOut: 'Log in om er een te maken.',
    footer:
      'Een arena is pas leuk met veel spelers: met drie is het een vermomde wachtkamer. Waarschuw je vrienden voor je er een begint.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Flankopeningen',
        texte: 'Alles wat niet met 1.e4 of 1.d4 d5 begint: Engels, Réti, Hollands, Benoni.',
      },
      B: {
        nom: 'Halfopen spelen',
        texte:
          '1.e4 gevolgd door iets anders dan 1…e5: Siciliaans, Caro-Kann, Pirc, Scandinavisch.',
      },
      C: {
        nom: 'Open spelen en Frans',
        texte: '1.e4 e5: Spaans, Italiaans, koningsgambiet, en daarbij de Franse verdediging.',
      },
      D: {
        nom: 'Gesloten spelen en Grünfeld',
        texte: '1.d4 d5: het damegambiet en zijn ontelbare vertakkingen, plus Grünfeld.',
      },
      E: {
        nom: 'Indische verdedigingen',
        texte: '1.d4 Pf6 zonder 2…d5: Nimzo-Indisch, Dame-Indisch, Konings-Indisch, Catalaans.',
      },
    },
    englishName: 'Engelse naam: {nom}',
    movesCount: '{n} zetten',
    movesCountOne: '{n} zet',
    gamesCount: '{n} partijen',
    moveGames: '{coup}: {n} partijen',
    title: 'Openingen',
    subtitle: '3810 vastgelegde openingen, uitgelegd en speelbaar.',
    explorer: 'Verkenner',
    searchPlaceholder: 'Zoek een opening of een ECO-code…',
    variations: 'varianten',
    playThis: 'Deze variant spelen',
    mainLine: 'Hoofdvariant',
    popularity: 'Populariteit',
    whiteWins: 'Wit',
    draws: 'Remise',
    blackWins: 'Zwart',
    catalogued: '{n} openingen in de catalogus.',
    bothColours: 'Je speelt met beide kleuren',
    bothColoursAfter:
      '— dit is een studiebord, niemand antwoordt. Ga zet voor zet en zie waar elke tak heen leidt.',
    stakesLink: 'Waar het om draait in de {n} clubopeningen',
    exactlyListed: 'Stelling exact opgenomen.',
    lastKnown: 'Laatst bekende stelling op zet {n}. Je hebt de theorie verlaten.',
    startHint:
      'Speel een eerste zet op het bord of kies een opening uit de lijst. Elke tak heeft een naam en een code: je ziet de opening scherper worden.',
    unlisted:
      'Deze stelling staat niet in de catalogus. Speel een bekende zet of kies een opening.',
    continuations: 'Theoretische vervolgen',
    searchOpening: 'Zoek een opening of ECO-code…',
    searchAria: 'Een opening zoeken',
    searchTitle: 'Zoek een opening',
    searchHint: 'Typ een naam (Siciliaans, Frans, damegambiet) of kies hierboven een ECO-deel.',
    datasetNote: 'Gegevens {source}, publiek domein (CC0).',
    bandBeginner: 'Beginner',
    bandClub: 'Club',
    bandStrong: 'Sterk',
    whatIsPlayed: 'Wat hier gespeeld wordt',
    coverageBefore: 'De statistieken dekken de eerste',
    coverageStrong: '{n} zetten',
    coverageAfter: '. Daarna is elke stelling te zeldzaam om een percentage iets te laten zeggen.',
    tooRare:
      'Minder dan veertig partijen op dit niveau vanuit deze stelling: te weinig voor een eerlijke uitspraak. Je bent al van de gebaande paden af.',
    footer:
      '{parties} partijen · zet {coup} van {total} gedekt · het tweede percentage is de score van wie aan zet is, remise telt half.',
    masterGames: 'Meesterpartijen',
  },

  chapitres: {
    c1: {
      titre: 'De stukken en hun weg',
      objectif: 'Elk stuk kunnen zetten en schaakmat herkennen.',
    },
    c2: {
      titre: 'Niets laten hangen',
      objectif: 'Voor elke zet nagaan wat je tegenstander kan slaan.',
    },
    c3: {
      titre: 'Je stukken in het spel brengen',
      objectif: 'Ontwikkelen, rokeren, het centrum bezetten, in die volgorde.',
    },
    c4: {
      titre: 'De vork en de penning',
      objectif: 'De twee motieven herkennen die de meeste partijen winnen.',
    },
    c5: {
      titre: 'Een gewonnen partij afmaken',
      objectif: 'Mat geven met de dame, daarna met de toren. Zonder aarzelen.',
    },
    c6: {
      titre: 'Standhouden tegen een aanval',
      objectif: 'Geen paniek: verdedigen, dan toeslaan in het centrum.',
    },
    c7: {
      titre: 'Het materiaal tellen',
      objectif: 'Weten of een ruil goed is voordat je hem doet.',
    },
    c8: {
      titre: 'Een eigen opening',
      objectif: 'De eerste acht zetten zonder nadenken spelen, met beide kleuren.',
    },
    c9: {
      titre: 'Een gambiet aannemen of weigeren',
      objectif: 'Kiezen tussen de aangeboden pion en de tijd die hij kost.',
    },
    c10: {
      titre: 'Pionneneindspelen',
      objectif: 'Het eindspel winnen dat iedereen verliest: koning en pionnen.',
    },
    c11: {
      titre: 'Het plan, niet de zet',
      objectif: 'Een zwakte bij de tegenstander kiezen en er drie zetten naartoe spelen.',
    },
    c12: {
      titre: 'Zonder vangnet',
      objectif: 'Een hele partij, zonder hints en zonder commentaar. Alleen jij.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Eerste stap',
      condition: 'Voltooi hoofdstuk 1',
    },
    'sans-faute': {
      nom: 'Foutloos',
      condition: 'Haal drie sterren in een hoofdstuk',
    },
    triplette: {
      nom: 'Drieklapper',
      condition: 'Drie sterren in drie hoofdstukken',
    },
    tacticien: {
      nom: 'Tactisch oog',
      condition: 'Los 25 puzzels van de carrière op',
    },
    erudit: {
      nom: 'Boekenwijsheid',
      condition: 'Bekijk alle twaalf lessen van de carrière',
    },
    revanche: {
      nom: 'Revanche',
      condition: 'Win na drie nederlagen op rij',
    },
    expeditif: {
      nom: 'Sneltrein',
      condition: 'Win een partij in minder dan 25 zetten',
    },
    chirurgien: {
      nom: 'Vaste hand',
      condition: 'Win een duel zonder hulp te vragen',
    },
    'mi-chemin': {
      nom: 'Halverwege',
      condition: 'Bereik hoofdstuk 7',
    },
    'sans-filet': {
      nom: 'Zonder vangnet',
      condition: 'Voltooi hoofdstuk 12',
    },
    couronne: {
      nom: 'De kroon',
      condition: 'Voltooi de hele carrière',
    },
  },

  career: {
    tag: 'Carrièremodus',
    intro:
      'Van ‘weten hoe de stukken lopen’ tot ‘een hele partij zonder vangnet’. Elk hoofdstuk heeft een les, vijf puzzels en een tegenstander, gekozen om wat je ervan oefent.',
    needsAccount: 'De carrière onthoudt waar je bent.',
    needsAccountHint:
      'Een account onthoudt je weg door de twaalf hoofdstukken. Het is gratis: een gebruikersnaam en een wachtwoord.',
    restartConfirm: 'De carrière opnieuw beginnen vanaf het eerste hoofdstuk?',
    restartHint: 'Je sterren, punten en prestaties van de carrière worden gewist.',
    restartAction: 'Opnieuw beginnen',
    restarted: 'Carrière gereset.',
    restartFailed: 'Opnieuw beginnen is niet gelukt.',
    finished: 'Carrière voltooid.',
    finishedHint:
      'De twaalf hoofdstukken liggen achter je. Wat volgt speel je tegen mensen: daar beginnen de echte verrassingen.',
    challengeSomeone: 'Iemand uitdagen',
    doItAllAgain: 'Alles overdoen',
    restart: 'Herstarten',
    starsTitle: 'Sterren uit alle hoofdstukken',
    badgesTitle: 'Behaalde prestaties',
    losingStreak: '{n} nederlagen op rij: dat gebeurt.',
    easedBefore: 'De tegenstander zakt naar',
    easedAfter:
      'voor deze poging, net genoeg om weer op gang te komen. De les nog eens doornemen helpt vaak meer dan nog een partij: daar staat uitgelegd wat je punten kost.',
    easedNone:
      'Je tegenstander is al de zwakste van de ladder: een mildere is er niet. De les nog eens doornemen helpt vaak meer dan nog een partij: daar staat uitgelegd wat je punten kost.',
    reviewLesson: 'Les herhalen',
    playAnyway: 'Toch spelen',
    comingUp: 'binnenkort',
    starsOf3: '{n}/3 sterren',
    chapterOf: 'Hoofdstuk {n} van {total}',
    allDone: 'Alles gedaan: het volgende hoofdstuk gaat open.',
    streakNote: '{n} nederlaag: die telt niet tegen je, alleen winst brengt je verder.',
    streakNotePlural: '{n} nederlagen: die tellen niet tegen je, alleen winst brengt je verder.',
    badges: 'Prestaties · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Verzoek van {pseudo} afwijzen',
    nowFriends: '{pseudo} had jou ook gevraagd: jullie zijn nu vrienden.',
    requestSent: 'Verzoek verstuurd naar {pseudo}.',
    watchGameOf: 'Bekijk de partij van {pseudo} tegen {adversaire}',
    seeProfileOf: 'Bekijk het profiel van {pseudo}',
    title: 'Mijn vrienden',
    hint: 'Voeg toe met wie je speelt en start een partij met één klik.',
    needsAccount: 'Voor het adresboek is een account nodig',
    needsAccountHint:
      'Vrienden vind je op gebruikersnaam, dus heb je er een nodig. Het kost tien seconden en geen e-mailadres.',
    challengeSent: 'Uitdaging verstuurd naar {pseudo}.',
    challengeSentHint: 'Wachten op antwoord.',
    copyRefused: 'De browser weigerde te kopiëren.',
    copyRefusedHint: 'Selecteer de link met de hand.',
    inviteTitle: 'Nodig iemand uit die hier nog niet is',
    inviteHint: 'Stuur deze link. Zodra het account er is, zijn jullie vrienden.',
    oneRequest: 'Eén vriendschapsverzoek',
    manyRequests: 'Vriendschapsverzoeken: {n}',
    accept: 'Accepteren',
    decline: 'Weigeren',
    addExisting: 'Iemand met een account toevoegen',
    searchPlaceholder: 'Gebruikersnaam…',
    searchAria: 'Zoek een speler',
    nobodyNamed: 'Niemand met die naam. Stuur liever de uitnodigingslink.',
    add: 'Toevoegen',
    myBook: 'Mijn adresboek',
    timeControl: 'Speeltempo',
    emptyBook:
      'Nog niemand. Stuur de uitnodigingslink, of zoek de gebruikersnaam van wie al een account heeft.',
    cancelChallenge: 'Deze uitdaging intrekken',
    challengeSomeone: '{pseudo} uitdagen',
    play: 'Spelen',
    removeFromBook: '{pseudo} uit de lijst verwijderen',
    remove: '{pseudo} verwijderen',
    pendingRequests: 'Openstaande vriendschapsverzoeken:',
    pendingGames: 'Wachtende partijen',
    linkGame: 'Partij via link',
    ratedSuffix: ' · voor rating',
    join: 'Meedoen',
    deleteGame: 'Deze partij verwijderen',
    expired: 'verlopen',
    expiresIn: 'verloopt over {temps}',
    online: 'Online',
    offline: 'Offline',
  },

  password: {
    title: 'Wachtwoord vergeten',
    disabled: 'Herstel per e-mail staat op deze server niet aan.',
    intro:
      'Vul het adres van je account in: we sturen je een link om een nieuw wachtwoord te kiezen.',
    notPossible: 'Hier nog niet mogelijk',
    notPossibleHint: 'Deze server verstuurt nu geen e-mail en kan je dus geen link sturen.',
    askTheHost:
      'Schrijf naar de beheerder van deze site: die kan je weer toegang geven. Je wachtwoord is niet veranderd.',
    backToSignIn: 'Terug naar inloggen',
    sent: 'Verstuurd',
    sentBody:
      'Hoort dit adres bij een account, dan is er een link onderweg. Hij is een uur geldig.',
    checkSpam: 'Na een paar minuten niets? Kijk bij de spam.',
    emailLabel: 'E-mailadres',
    emailHint: 'Het adres dat je bij de aanmelding gaf.',
    sending: 'Versturen…',
    sendLink: 'Link versturen',
    requestFailed: 'Verzoek mislukt.',
    serverUnreachable: 'De server is niet bereikbaar.',
    noEmailNote: 'Alleen een account met een bevestigd adres kan worden hersteld.',
  },

  profile: {
    unavailable: 'Profiel niet beschikbaar',
    addressConfirmed: 'Adres bevestigd: {adresse}',
    title: 'Profiel',
    rating: 'Rating',
    eloAndPeak: 'Elo {elo} · piek {record}',
    winsShort: '{n} W',
    drawsShort: '{n} R',
    lossesShort: '{n} V',
    provisional: 'voorlopig',
    gamesPlayed: 'partijen',
    winRate: 'Overwinningen',
    bestWin: 'Beste overwinning',
    statistics: 'Statistieken',
    ratingHistory: 'Ratingverloop',
    strengths: 'Sterke punten',
    weaknesses: 'Te verbeteren',
    memberSinceDate: 'Lid sinds {date}',
    sinceGames: 'sinds {date}, over {parties} partijen met rating.',
    seeYouSoon: 'Tot snel!',
    deleteFailed: 'Verwijderen is niet gelukt.',
    gameNotFound: 'Partij niet gevonden.',
    gameNotFoundHint: 'Misschien is ze verwijderd.',
    analysisFailed: 'Analyse niet mogelijk.',
    noSuchAccount: 'Geen account met de naam “{pseudo}”.',
    serviceDown: 'De profieldienst antwoordt niet. Probeer het zo opnieuw.',
    seeLeaderboard: 'Bekijk de ranglijst',
    yourRatings: 'Je ratings',
    theirRatings: 'De ratings',
    detailedStats: 'Uitgebreide statistieken',
    noRatedGame: 'Geen partij met rating',
    noRatedGameHint: 'Ratings verschijnen na de eerste partij met rating tegen een ander account.',
    challengeFriend: 'Daag een vriend uit',
    ratingHistoryTitle: 'Verloop van je rating',
    recentGames: 'Recente partijen',
    noGameSaved: 'Geen partij bewaard',
    unlistedOpening: 'onbekende opening',
    halfMoves: '{n} halve zetten',
    accuracySuffix: ' · {n}% nauwkeurigheid',
    analyseThisGame: 'Deze partij analyseren',
    analyseAgainst: 'Partij tegen {adversaire} analyseren',
    forgetThisGame: 'Deze partij uit je geschiedenis verwijderen',
    forgetAgainst: 'De partij tegen {adversaire} verwijderen',
    collapseList: 'Lijst inklappen',
    showOthers: 'De andere {n} partijen tonen',
    yourAccount: 'Je account',
    signOut: 'Uitloggen',
    highestLowest: 'Hoogste: {max} · laagste: {min}',
    today: 'vandaag',
    yesterday: 'gisteren',
    daysAgo: '{n} d geleden',
    weeksAgo: '{n} w geleden',
    emailToConfirm: 'Adres nog te bevestigen',
    emailNoMail:
      ' Deze server verstuurt nog geen e-mail: bevestigen kan nu nog niet, maar je adres blijft bewaard.',
    emailUntilThen: ' Tot die tijd kun je er je wachtwoord niet mee herstellen.',
    linkResent: 'Link opnieuw verstuurd.',
    linkResentHint: 'Kijk in je mailbox.',
    emailSent: 'Verstuurd',
    emailUnavailable: 'Niet beschikbaar',
    emailConfirm: 'Bevestigen',
    memberSince: 'Lid sinds',
  },

  stats: {
    whatMeans: 'Wat {mot} betekent',
    colourSplit: '{blancs} met wit, {noirs} met zwart',
    title: 'Mijn statistieken',
    hint: 'Over je {n} afgeronde partijen.',
    needsAccount: 'Voor statistieken is een account nodig',
    needsAccountHint:
      'Ze worden berekend uit je bewaarde partijen: we moeten dus weten welke van jou zijn.',
    noGame: 'Nog geen partij met rating',
    noGameHint: 'Speel een paar partijen tegen een vriend: je statistieken verschijnen hier.',
    days30: '30 dagen',
    year1: '1 jaar',
    all: 'Alles',
    allGames: 'Alle partijen',
    asWhite: 'Met wit',
    asBlack: 'Met zwart',
    gamesCount: '{n} partijen',
    weakSpot: 'Je zwakke punt:',
    thisOpening: 'deze opening',
    unlistedOpening: 'Onbekende opening',
    weakSpotAfter:
      '— {taux}% van de punten uit {parties} partijen. Aan deze lijn werken levert het meeste op.',
    byOpening: 'Per opening',
    noOpening: 'Geen opening minstens drie keer gespeeld: te vroeg voor conclusies.',
    bySpeed: 'Per speeltempo',
    howGamesEnd: 'Hoe je partijen eindigen',
    wonCount: '{n} gewonnen',
    wonOne: '{n} gewonnen',
    scoreBefore: 'Beste score:',
    scoreAround: '(rond {heure} uur). Laagste:',
    scoreAgainst: '(rond {heure} uur).',
    serverHour:
      'Servertijd, niet de jouwe: tijdzones worden niet bewaard. Het verschil zegt nog iets, het precieze uur minder.',
    clickToExplain:
      'De naam van een opening, een speeltempo of een eindspel kun je openen: daar staat wat het betekent.',
    endings: {
      checkmate: 'Schaakmat',
      resigned: 'Opgave',
      timeout: 'Tijd om',
      draw: 'Remise',
      stalemate: 'Pat',
      abandoned: 'Tegenstander vertrokken',
      aborted: 'Afgebroken',
    },
  },

  systeme: {
    salon: {
      joined: '{name} doet mee aan de partij.',
      disconnected: '{name} heeft geen verbinding meer.',
      declined: '{name} wil niet spelen. De partij gaat niet door.',
      left: '{name} heeft de partij verlaten.',
      drawDeclined: 'Remise geweigerd.',
      takeback: 'Zet teruggenomen.',
      hint: '{name} heeft de engine om een hint gevraagd.',
      hintSomeone: 'Iemand heeft de engine om een hint gevraagd.',
      noShow: '{name} is niet gebleven. De partij gaat niet door.',
      notReconnected: '{name} is niet teruggekomen.',
      idleAborted: 'Niemand heeft gezet: de partij gaat niet door.',
      aborted: 'Partij geannuleerd.',
      restarting: 'De server start opnieuw; de partij gaat zo verder.',
    },
  },

  notifications: {
    title: 'Meldingen',
    thisDeviceOnly: 'Alleen op dit apparaat.',
    channelInvitation: 'Uitnodigingen voor partijen',
    channelFriends: 'Vrienden',
    channelCorrespondence: 'Correspondentie',
    channelDailyChallenge: 'Dagelijkse uitdaging',
    iosNeedsInstall:
      'Op iPhone en iPad werken meldingen pas als de app is geïnstalleerd. Tik op de deelknop, dan op “Zet op beginscherm”, en kom hier terug via het pictogram.',
    unsupported: 'Deze browser kan geen meldingen ontvangen.',
    needsAccount: 'Je hebt een account nodig: een uitnodiging is aan iemand gericht.',
    refused:
      'Meldingen zijn geweigerd voor deze site. Sta ze toe in de browserinstellingen, naast het adres.',
    refusedApp:
      'Meldingen staan uit voor de app. Zet ze aan in de telefooninstellingen: Apps, Le Coup Parfait, Meldingen.',
    active: 'Dit apparaat krijgt meldingen.',
    whenWaiting: 'Als iemand op je wacht',
    whenWaitingHint:
      'Een partijvoorstel, een vriendschapsverzoek, een zet tegen je in een correspondentiepartij.',
    dailyChallenge: 'Dagelijkse uitdaging',
    dailyChallengeHint:
      'Een herinnering aan het eind van de dag, als je er nog niet aan begonnen bent.',
    sendTest: 'Een test sturen',
    stop: 'Niet meer ontvangen',
    blurb:
      'Een bericht als een vriend je uitnodigt en een herinnering aan de dagelijkse uitdaging. Verder niets.',
    enable: 'Meldingen inschakelen',
  },

  settings: {
    title: 'Voorkeuren',
    subtitle: 'Alles geldt meteen en blijft bewaard in je browser.',
    tabsLabel: 'Groepen instellingen',
    tabs: {
      apparence: 'Uiterlijk',
      echiquier: 'Bord',
      son: 'Geluid',
      ia: 'AI-assistent',
      notifications: 'Meldingen',
    },
    appearance: 'Uiterlijk',
    theme: 'Thema',
    themeHint: 'Verandert de sfeer van de hele app.',
    themes: {
      aurora: 'Donker',
      clair: 'Licht',
    },
    board: 'Bord',
    boardTexture: 'Bordpatroon',
    pieceSet: 'Stukkenset',
    pieceSetHint: 'Allemaal met vrije licentie, zie de credits.',
    display: 'Weergave',
    defaultView: 'Standaardweergave',
    pieceMaterial: 'Materiaal van de stukken',
    material: 'Materiaal',
    pieceColours: 'Kleuren van de stukken',
    whitePiecesColour: 'Kleur van de witte stukken',
    blackPiecesColour: 'Kleur van de zwarte stukken',
    white: 'wit',
    black: 'zwart',
    colours3dOnly: 'Alleen voor 3D: de 2D-stukken hebben vaste kleuren.',
    coordinates: 'Coördinaten tonen',
    coordinatesHint: 'Letters en cijfers langs de rand van het bord.',
    legalMoveHints: 'Legale zetten tonen',
    legalMoveHintsHint: 'Toont de velden waar het gekozen stuk heen kan.',
    safetyHints: 'Zetten kleuren op gevaar',
    safetyHintsHint:
      'Groen: het veld is veilig. Rood: je verliest het stuk. Goud: je wint materiaal. Een leerhulp die je later uitzet.',
    memo: 'Checklist voor elke zet',
    memoHint:
      'Vier vragen onder het bord, zonder antwoord: wat verandert de zet, wat valt hij aan, wat laat jij hangen en wat is het ergste antwoord. Ook in partijen om rating.',
    openingName: 'Naam van de opening tijdens de partij',
    openingNameHint: 'Toont de naam van de gespeelde opening, zet voor zet.',
    announceOpening: 'Opening hardop noemen',
    announceOpeningHint: 'De coach zegt de naam zodra die verandert.',
    commentary: 'Commentaarmodus',
    commentaryHint:
      'Na elke zet toont de engine wat je had kunnen spelen en waarom. Niet tegen een vriend.',
    commentaryPause: 'Wachten tot je het gelezen hebt',
    commentaryPauseHint: 'Met commentaar wacht je tegenstander tot je “Verder” zegt.',
    lastMoveHighlight: 'Laatste zet markeren',
    notation: 'Zetnotatie',
    notationLetters: 'Letters — Nf3, Qxd5+',
    notationFigurine: 'Figurines — ♘f3, ♕xd5+',
    notationHint: 'Figurines staan in boeken: ze hangen van geen enkele taal af.',
    whiteAlwaysBottom: 'Wit altijd onder',
    whiteAlwaysBottomHint: 'Zet het bord vast in plaats van het naar jouw kleur te draaien.',
    highlightCheck: 'Schaak aangeven',
    highlightCheckHint: 'Rode gloed rond de aangevallen koning.',
    premove: 'Voorzetten toestaan',
    premoveHint:
      'Speel tijdens de beurt van je tegenstander; de zet volgt zodra die gespeeld heeft.',
    evalBarInGame: 'Evaluatiebalk tijdens de partij',
    evalBarInGameHint:
      'Niet aanbevolen: wie de evaluatie tijdens het spelen ziet, leert niet zelf beoordelen.',
    animationSpeed: 'Animatiesnelheid',
    animationInstant: 'direct',
    effects: 'Visuele effecten',
    effectsHint: 'Verminder de effecten als de interface hapert.',
    effectsHigh: 'Spectaculair',
    effectsLow: 'Prestatie',
    effectsDetail:
      'Spectaculair: glas, schaduw, gloed en weerspiegeling. Prestaties: alles uit, dezelfde app maar lichter.',
    sound: 'Geluid',
    soundEffects: 'Geluidseffecten',
    soundEffectsHint: 'Een ander geluid voor een zet, een slag en schaak.',
    haptics: 'Trillen',
    hapticsHint: 'Je telefoon trilt bij zetten, slagen en mat.',
    voiceEnabled: 'Gesproken commentaar',
    voiceEnabledHint: 'De coach leest zijn uitleg voor tijdens lessen en analyse.',
    volume: 'Volume',
    speechEngine: 'Spraaksysteem',
    engineNeural: 'Neurale stem (aanbevolen)',
    engineSystem: 'Stem van de browser',
    engineHint:
      'De neurale stem wordt op je eigen server berekend, zonder derden. Natuurlijker, maar begint iets later.',
    neuralVoice: 'Neurale stem',
    neuralVoiceFirst: 'Eerste beschikbare stem',
    browserVoiceFallback: 'Stem van de browser (reserve)',
    voiceSelect: 'Stem',
    systemDefaultVoice: 'Standaardstem van het systeem',
    voiceOnline: '(online)',
    noVoices: 'Geen stem voor deze taal. Installeer er een via je systeeminstellingen.',
    voiceRate: 'Snelheid',
    voicePitch: 'Toonhoogte',
    announceMoves: 'Elke zet uitspreken',
    announceMovesHint: 'Leest de zet voor. Handig om te spelen zonder naar het scherm te kijken.',
    testVoice: 'Stem testen',
    testVoiceNeural: 'Neurale stem',
    testVoiceBrowser: 'Stem van de browser',
    neuralUnavailable: 'De natuurlijke stem is niet beschikbaar: je apparaat spreekt.',
    language: 'Taal',
    languageHint: 'De taal van de interface. Lessen en uitleg blijven in het Frans of Engels.',
    languageGroupLabel: 'Taal van de interface',
    languageCoverage:
      'Frans en Engels zijn volledig. In de andere talen verschijnt wat ontbreekt in het Engels.',
    account: 'Account',
    reset: 'Standaardinstellingen herstellen',
    resetConfirm: 'Alle instellingen herstellen?',
    preview: 'Livevoorbeeld',
    previewHint: 'Velden “{damier}”, stukken “{pieces}”. Klik op een stuk om zijn zetten te zien.',
  },

  editor: {
    emptySquare: '{c}, leeg',
    pieces: {
      wp: 'Witte pion',
      wn: 'Wit paard',
      wb: 'Witte loper',
      wr: 'Witte toren',
      wq: 'Witte dame',
      wk: 'Witte koning',
      bp: 'Zwarte pion',
      bn: 'Zwart paard',
      bb: 'Zwarte loper',
      br: 'Zwarte toren',
      bq: 'Zwarte dame',
      bk: 'Zwarte koning',
    },
    legalMoves: '{n} legale zetten.',
    legalMovesOne: '{n} legale zet.',
    title: 'Stellingeditor',
    hint: 'Bouw een stelling na die je ergens zag en analyseer of speel die.',
    needAKing: 'Er moet van elke kleur een koning zijn.',
    oneKingEach: 'Er mag maar één koning per kleur zijn.',
    pawnOnEdge: 'Een pion kan niet op de eerste of laatste rij staan.',
    impossible: 'Onmogelijke stelling: een koning kan al geslagen worden.',
    incomplete: 'Stelling onvolledig.',
    startingPosition: 'Beginstelling',
    analyseThis: 'Deze stelling analyseren',
    playVsComputer: 'Tegen de computer spelen',
    pieceToPlace: 'Te plaatsen stuk',
    fenAria: 'Stelling in FEN-formaat',
  },

  board: {
    arrowExplanation: 'Uitleg van de zet {coup}',
    title: 'Elektronisch bord',
    hint: 'Speel op je eigen bord, de partij volgt.',
    connect: 'Elektronisch bord verbinden',
    promotionOn: 'Promotie op {case}: welk stuk?',
    pieceQueen: 'Dame',
    pieceRook: 'Toren',
    pieceBishop: 'Loper',
    pieceKnight: 'Paard',
    pieceKing: 'Koning',
    piecePawn: 'Pion',
    disconnect: 'Verbinding verbreken',
    upsideDown:
      'Bord andersom opgesteld: daar houden we rekening mee, je hoeft niets te veranderen.',
    noLeds: 'Dit bord heeft geen lampjes: de te herstellen velden staan hier.',
    toFix: 'Te herstellen',
    pieceInHand: 'Stuk in de hand',
    ready: 'Klaar',
  },

  explain: {
    seeOnBoard: '“{terme}” op het bord bekijken',
    noExplanation: 'Geen uitleg voor “{cle}”: dit geval kan de app nog niet benoemen.',
    yourGamesBefore: 'Je partijen:',
    yourGamesAfter: ', met',
    pointsScored: '% van de punten.',
    endedThusBefore: 'Je partijen die zo eindigden:',
    endedThusMiddle: ', waarvan',
    wonSuffix: 'gewonnen.',
    wonSuffixOne: 'gewonnen.',
    definingMoves: 'De zetten die haar bepalen',
    youPlayedItBefore: 'Je speelde haar',
    youPlayedItAfter: 'keer, waarvan',
    inGlossary: '“{terme}” in de woordenlijst bekijken',
    readingBook: 'Openingsboek wordt gelezen…',
    notInBook: 'Deze opening staat niet in het boek: de naam komt uit de opgeslagen partij.',
    withWhite: '{n} met wit, met',
    exploreOpening: 'Deze opening verkennen',
  },

  homeIn: {
    seeTheMap: 'Bekijk de kaart',
    hello: 'Hallo {pseudo}',
    startCareer: 'Begin je carrière',
    reviewPath: 'De route terugkijken',
    start: 'Beginnen',
    analyseAGame: 'Een partij analyseren',
  },

  chemin: {
    rankPoints: '{rang} · {xp} ptn',
    nextRankAt: '{rang} bij {seuil}',
    topRank: 'de hoogste rang',
    rankAria: 'Carrièrerang: {rang}, {xp} punten. Bekijk je carrière',
    tierOf: 'Jouw niveau · {n} van {total}',
    tierUnknown: 'Jouw niveau',
    tierBounds: '{min} – {max}',
    tierBoundsTop: '{min} en hoger',
    estimatedAt: 'geschat op {elo}',
    tierAria: 'Niveau {n} van {total}, {pct}% op weg naar het volgende',
    whatCostsPoints: 'Wat je punten kost',
    noLevelTitle: 'Waar sta je?',
    noLevelText:
      '{n} stellingen volstaan om je op een van de {total} niveaus te plaatsen en te weten waaraan je moet werken.',
    takeTest: 'Doe de niveautest',
    nextStep: 'Volgende stap · hoofdstuk {n} van {total}',
    chaptersAria: 'Hoofdstuk {n} van {total}',
    stepDone: 'klaar',
    duelAgainst: 'Duel tegen {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Doorgaan',
    careerDone: 'Carrière voltooid',
    careerBlurb: '{n} hoofdstukken, van je eerste zet tot je eerste mooie winst.',
    daily: 'Dagelijkse uitdaging',
    dailyTodo: 'Te doen',
    dailyDone: 'Opgelost',
    dailyTodoHint: 'Eén stelling · spelen',
    dailyDoneHint: 'Vandaag {xp} / {total} punten',
    streak: 'Reeks',
    days: '{n} dagen',
    daysOne: '{n} dag',
    alsoForYou: 'Ook voor jou',
    reviewLastGame: 'Bekijk je laatste partij',
    reviewLastGameAgainst: 'Je partij tegen {adversaire} bekijken',
  },

  daily: {
    pointsOf: '{n} / {total} punten',
    title: 'Vandaag',
    questsDone:
      'Doelen: {faites} / {total} · {xp} / {max} punten · de volgende stelling komt om middernacht',
    oneQuestDone:
      'Doelen: {faites} / {total} · {xp} / {max} punten · de volgende stelling komt om middernacht',
    drawing: 'De stelling van vandaag wordt getrokken…',
    unavailable:
      'De dagopgave is niet beschikbaar: misschien is de puzzelverzameling nog niet geladen.',
    hint: 'Eén gezamenlijke opgave op jouw niveau en drie dagdoelen, tot middernacht.',
    doneToday: 'Dagopgave gedaan',
    harder: 'Moeilijker:',
    otherQuests: 'De andere dagdoelen',
    pointsAria: 'Punten van vandaag',
    collapse: 'Dagopgave inklappen',
    done: 'Opgave gedaan',
    findTheMove: 'Vind de winnende zet',
    tierLevel: '{tranche} · niveau {cote}',
    levelOnly: 'Niveau {cote}',
    comeBackTomorrow: ' · kom morgen terug',
    onePosition: ' · één stelling',
    needsAccount: 'De dagopgave vraagt een account, gratis en zonder reclame.',
    needsAccountHint:
      'Ze is voor iedereen gelijk en telt mee voor je reeks: zonder account hoort ze bij niemand. Spelen, leren en analyseren blijven vrij.',
  },

  auth: {
    signIn: 'Inloggen',
    signUp: 'Account aanmaken',
    username: 'Gebruikersnaam',
    email: 'E-mailadres',
    password: 'Wachtwoord',
    passwordConfirm: 'Bevestig het wachtwoord',
    submitSignIn: 'Inloggen',
    submitSignUp: 'Mijn account aanmaken',
    noAccount: 'Nog geen account?',
    hasAccount: 'Al geregistreerd?',
    orGuest: 'of ga verder zonder account',
    emailOptional: 'optioneel — dient alleen om je wachtwoord te herstellen',
    usernameHint: '3 tot 20 tekens: letters, cijfers, koppelteken en onderstrepingsteken.',
    passwordHint: 'Minstens 8 tekens.',
    signInTitle: 'Fijn je weer te zien',
    signUpTitle: 'Word lid van **Le Coup Parfait**',
    signInBlurb: 'Ga verder met je rating, je partijen en je voortgang.',
    signUpBlurb: 'Een gebruikersnaam, een wachtwoord. Dat is alles, en het blijft altijd gratis.',
    usernameHintLong: '3 tot 20 tekens: letters, cijfers, koppelteken, liggend streepje.',
    passwordHintLong: 'Minstens 8 tekens. Lengte telt meer dan symbolen.',
    forgotPassword: 'Wachtwoord vergeten?',
    emailHint: 'Optioneel. Alleen om je wachtwoord terug te krijgen. Wordt nooit doorgegeven.',
    emailHintNoMail:
      'Niet verplicht en nu nog zonder nut: deze server verstuurt nog geen e-mail, dus een vergeten wachtwoord is niet te herstellen. Kies er een die je onthoudt.',
    trySuggestion: 'Probeer “{pseudo}”',
    continueWithout: 'of ga verder zonder account →',
    whatAccountAdds:
      'Spelen, leren, puzzels en analyse werken zonder account. Een account voegt carrière, bewaarde analyses, daguitdaging, reeks, rating en geschiedenis toe.',
    invitesYou: '{pseudo} nodigt je uit om te spelen',
    pickNameAndPlay: 'Kies een naam en speel mee. Geen account nodig.',
    yourName: 'Je naam',
    play: 'Spelen',
    orSignUpBelow:
      'Of maak hieronder een account: {pseudo} komt in je lijst en je houdt je rating van partij tot partij.',
    gameFailed: 'De partij kon niet worden gestart.',
    serverUnreachable: 'De server is onbereikbaar.',
    accountsUnreachable:
      'De accountdienst is niet bereikbaar. Je kunt zonder account verder spelen.',
    welcome: 'Welkom, {pseudo}.',
    welcomeBack: 'Fijn je weer te zien, {pseudo}.',
    language: 'Taal',
    languageHint:
      'De taal van je account: je vindt haar terug op elk apparaat waarop je inlogt. Je kunt haar altijd wijzigen in de voorkeuren.',
    welcomeHint: 'Je account is klaar. Nog een paar instellingen en je speelt.',
    skipAll: 'Overslaan, dat doe ik later',
    nothingFinal: 'Alles staat in je instellingen en profiel. Niets ligt vast.',
    avatarTitle: 'Dit is je avatar',
    avatarHint:
      'Willekeurig gekozen, zodat men je meteen herkent. Tik een andere aan als hij niet bevalt.',
    avatarYours: 'Je avatar',
    avatarPick: 'Deze avatar kiezen',
    avatarFailed: 'Wijzigen lukte niet.',
    levelTitle: 'Waar sta je ongeveer?',
    levelHint:
      'Dit bepaalt de eerste voorgestelde tegenstander. Je rating verdien je door te spelen.',
    levelBeginner: 'Ik begin net',
    levelBeginnerHint: 'Ik ontdek het spel of ken net de regels.',
    levelCasual: 'Ik speel af en toe',
    levelCasualHint: 'Met familie of vrienden, zonder te studeren.',
    levelRegular: 'Ik speel regelmatig',
    levelRegularHint: 'Online win ik ongeveer één op de twee.',
    levelClub: 'Ik speel bij een club',
    levelClubHint: 'Ik heb openingen en zie de gewone tactieken.',
    levelStrong: 'Ik ben sterk',
    levelStrongHint: 'Met een officiële rating of iets vergelijkbaars online.',
    eloTitle: 'Wat is je Elo?',
    eloHint:
      'Als je die kent, van je bond of een andere site. Bepaalt alleen de eerste tegenstander.',
    eloField: 'Mijn Elo',
    orPlaceYourself: 'Of schat jezelf in',
    orYourRating: 'Of je Elo:',
    yourEloAria: 'Je Elo-rating',
    dontKnow: 'Weet ik niet: meten',
    dontKnowHint: 'Twaalf stellingen, zes minuten. Je rating verandert niet.',
    firstOpponentBefore: 'Eerste tegenstander:',
    firstOpponentLevel: 'niveau {niveau}',
    firstOpponentElo: 'ongeveer {elo} Elo',
    firstOpponentAfter: 'Alle {paliers} niveaus blijven bereikbaar met de schuifregelaar.',
    themeTitle: 'Kies je sfeer',
    themeHint: 'De wijziging is meteen zichtbaar. “Contrast” is voor felle zon en vermoeide ogen.',
    coachTitle: 'Mag de coach mee?',
    coachHint: 'Na elke zet: wat hij waard was, wat je had kunnen spelen en waarom.',
    coachCommentaryHint: 'Aanbevolen als je begint. Tijdens de partij uit te zetten met één klik.',
    coachVoice: 'Uitleg hardop voorlezen',
    coachVoiceHint:
      'Handig om naar het bord te blijven kijken. Werkt niet als je apparaat op stil staat.',
    notificationsTitle: 'Krijg bericht als een vriend je uitnodigt',
    notificationsHint:
      'Een uitnodiging verloopt na vijf minuten: zonder melding mis je haar. Verder sturen we niets.',
    notificationsOn: 'Staat aan op dit apparaat.',
    notificationsEnable: 'Meldingen inschakelen',
    notificationsRefused:
      'Je browser heeft ze geweigerd voor deze site. Naast het adres kun je ze toestaan.',
    installManualTitle: 'Zet hem op je startscherm',
    installManualHint:
      'Tik op delen in je browser en dan op “Zet op beginscherm”. Op iPhone en iPad schakelt dat ook meldingen in.',
    installNoStore:
      'Niets te downloaden uit een winkel: het is dezelfde site, naast je andere apps.',
    installTitle: 'De app installeren',
    installHint:
      'Een pictogram op je beginscherm, op volledig scherm. Niets te downloaden uit een winkel.',
    install: 'Installeren',
    installDone: 'Klaar, of je browser regelt het via zijn menu.',
    errors: {
      usernameTaken: 'Deze gebruikersnaam is al bezet.',
      invalidCredentials: 'Gebruikersnaam of wachtwoord onjuist.',
      weakPassword: 'Wachtwoord te kort (minstens 8 tekens).',
      invalidUsername: 'Ongeldige naam: 3 tot 20 alfanumerieke tekens.',
      usernameTooShort: 'Naam te kort: minstens drie tekens.',
      usernameTooLong: 'Naam te lang: hoogstens twintig tekens.',
      usernameCharacters:
        'Een gebruikersnaam heeft geen spaties of accenten: het is ook het adres van je profiel. Alleen letters, cijfers, streepje en liggend streepje.',
      linkExpired: 'Deze link is verlopen of hoort nergens bij. Vraag een nieuwe aan.',
      emailTaken: 'Dit adres is al in gebruik.',
      generic: 'Er ging iets mis. Probeer het nog eens.',
    },
    google: {
      button: 'Doorgaan met Google',
      or: 'of',
      expired: 'De tijd is om: begin opnieuw met ‘Doorgaan met Google’.',
      alreadyUsed: 'Dit Google-account is al gekoppeld aan een ander account op deze site.',
      failCancelled: 'Inloggen met Google geannuleerd.',
      failRefused: 'Google kon je identiteit niet bevestigen. Probeer opnieuw.',
      failUnavailable: 'Inloggen met Google kan niet op deze server.',
      failKnownEmail:
        'Een account op deze site gebruikt al het adres van dit Google-account en kan er niet aan worden gekoppeld. Log in met je gebruikersnaam.',
      chooseTitle: 'Alleen nog een gebruikersnaam',
      chooseHello: 'Hallo {nom}!',
      chooseBlurb: 'Je Google-account is bevestigd. Kies de naam voor je partijen en de ranglijst.',
      chooseSubmit: 'Mijn account aanmaken',
      chooseExpired: 'Deze aanmelding is verlopen.',
      chooseRestart: 'Opnieuw beginnen met Google',
      mergeTitle: 'Heb je al een account?',
      mergeBlurb:
        'Het account ‘{pseudo}’ gebruikt al het adres van je Google-account. Is het van jou, vul dan het wachtwoord in: daarna kun je er met Google inloggen.',
      mergeSubmit: 'Koppelen aan mijn account',
      mergeOtherQuestion: 'Niet jouw account?',
      mergeOtherLink: 'Maak een nieuw account',
      mergeWrongPassword: 'Dat is niet het wachtwoord van dit account.',
      mergeDone: 'Google is gekoppeld aan je account {pseudo}: je kunt er nu mee inloggen.',
      link: 'Mijn Google-account koppelen',
      linked: 'Inloggen met Google staat aan',
      linkedNow: 'Je Google-account is gekoppeld: je kunt er nu mee inloggen.',
      linkedElsewhere: 'Dit Google-account is al gekoppeld aan een ander account op deze site.',
      noPasswordDelete:
        'Je account is met Google gemaakt en heeft geen wachtwoord: je gebruikersnaam volstaat ter bevestiging.',
    },
  },

  about: {
    licence: 'Vrije software · AGPL-3.0',
    title: 'Over Le Coup Parfait',
    whatBefore: 'Le Coup Parfait is een schaakplatform dat gemaakt is om te',
    whatStrong: 'leren',
    whatAfter:
      ', niet alleen om te spelen. Het verschil zit in één ding: als je een fout maakt, toont het programma niet zomaar een getal, het zegt wat je gemist hebt, in de woorden die schakers gebruiken.',
    freeTitle: 'Waarom het gratis is',
    free1:
      'Omdat hier niets duur is. De engine, Stockfish, is vrij en gratis. De gegevens over openingen en puzzels zijn publiek domein, geschonken door Lichess. De stukken en geluiden hebben een vrije licentie. De stem komt van een vrij model op deze server of van je besturingssysteem: geen van beide gaat via een betaalde dienst.',
    free2:
      'Alleen de hosting blijft over, en deze app is gemaakt voor een bescheiden machine. Dus geen betaalde functies, geen abonnement, geen daglimiet, en niets daarvan staat voor later gepland.',
    dataTitle: 'Wat er met je gegevens gebeurt',
    data1:
      'Geen trackers, geen reclame, geen bezoekersmeting. De lettertypen komen van deze server, juist zodat je IP-adres nergens anders heen gaat. Wat er toch uitgaat, en alleen als je het gebruikt (eindspelen naar de tabellen van Lichess, import van je partijen, AI-assistent, meldingen), staat in het privacybeleid.',
    data2:
      'Je voorkeuren staan in je browser. Maak je een account, dan bewaren we je gebruikersnaam, een hash van je wachtwoord, je ratings, je partijen en je voortgang. Het e-mailadres is optioneel en dient alleen om een vergeten wachtwoord te herstellen. Je account kun je altijd verwijderen.',
    privacyLink: 'Het privacybeleid lezen',
    howTitle: 'Hoe het werkt',
    how1: 'Twee engines werken samen. In je browser geeft een WebAssembly-versie van Stockfish na elke zet meteen een oordeel, zonder iets te versturen. Op de server draait een native versie op volle kracht voor complete partijanalyses.',
    how2Before: 'De uitleg komt niet van een taalmodel maar van een',
    how2Strong: 'meetkundige analysator',
    how2After:
      "die voor dit project is geschreven: hij herkent op het bord vorken, penningen, röntgenaanvallen, vrijpionnen en voorposten, zo'n veertig motieven, en schrijft op basis daarvan. Daardoor is alles wat hij zegt op het bord te controleren, en geeft dezelfde stelling altijd dezelfde uitleg.",
    selfHostTitle: 'Host het zelf',
    selfHostBefore:
      'De code valt onder de AGPL. Je kunt hem downloaden, aanpassen en thuis draaien: één',
    selfHostAfter:
      'is genoeg. Zo is het zelfs bedoeld: een eigen plek voor jou en je vrienden, onafhankelijk van iedereen.',
    numbersTitle: 'In cijfers',
    openings: 'benoemde openingen',
    puzzles: 'tactische puzzels',
    lessons: 'begeleide lessen',
    levels: 'niveaus van tegenstanders',
    personalities: 'persoonlijkheden, elk met een eigen stijl',
    chapters: 'carrièrehoofdstukken',
    words: 'begrippen in gewone taal',
    tablebases: 'stukken: perfect gespeelde eindspelen',
    credits: 'Credits en licenties van de gebruikte bronnen',
  },

  lesson: {
    stepOf: 'Stap {n} / {total}',
    wrongMove: 'Dat is niet de verwachte zet. Probeer het opnieuw.',
    cannotShow: 'De zet kan hier niet worden getoond.',
    notFound: 'Les niet gevonden',
    notFoundHint: 'Deze les bestaat niet, of heeft een andere naam gekregen.',
    backToCurriculum: 'Terug naar het programma',
    yourTurn: 'Jij bent aan de beurt.',
    coach: 'De coach',
    muteCoach: 'Coach dempen',
    unmuteCoach: 'Stem van de coach aanzetten',
    replay: 'Nog eens horen',
    previous: 'Vorige',
    nextLesson: 'Volgende les',
    replayStep: 'Stap herhalen',
    trapBrief: 'Voor je begint',
    trapOpening: 'Opening',
    trapSide: 'Je speelt',
    trapSideWhite: 'Je speelt met wit',
    trapSideBlack: 'Je speelt met zwart',
    trapRisk: 'Als de ander niet toehapt',
    trapTheme: 'Motief',
    trapLength: '{minutes} min · {steps} stappen',
    trapDiscover: 'Ontdekken',
    trapDiscoverHint: 'de coach legt elke zet uit',
    trapResume: 'Hervatten',
    trapResumeHint: 'je bent bij stap {n}',
    trapRevise: 'Herhalen',
    trapReviseHint: 'speel de variant zonder hulp na',
    trapVerified: 'Variant zet voor zet gecontroleerd',
    trapBackToBrief: 'Terug naar het overzicht',
    revisionBadge: 'Herhaling',
    revisionSilent: 'De coach zwijgt. Speel de variant uit je hoofd.',
    revisionWatch: 'Kijk: deze zet speelt zichzelf.',
  },

  lessonNew: {
    appendixHeading: 'Bijlage',
    appendixInline: 'bijlage',
  },

  lessonExtra: {
    theMoveWas: 'De zet was {coup}. Speel hem om verder te gaan.',
    showMe: 'Laat het zien',
    finish: 'Klaar',
    carryOn: 'Doorgaan',
  },

  draw: {
    namesPlaceholder: 'Sanne\nDaan\nEmma\nBram',
    title: 'Loting',
    intro:
      'De kleuren van een partij, de paringen van een ronde, de volgorde. Een loting die iedereen ziet en niemand betwist.',
    what: 'Wat loten',
    colours: 'Kleuren',
    pairs: 'Paringen',
    firstPlayer: 'Eerste speler',
    secondPlayer: 'Tweede speler',
    player1: 'Speler 1',
    player2: 'Speler 2',
    drawAgain: 'Opnieuw loten',
    white: 'Wit',
    black: 'Zwart',
    hasColour: 'heeft {couleur}',
    playersCount: 'spelers: {n}',
    onePlayer: 'spelers: {n}',
    table: 'Bord {n}',
    sitsOut: 'is deze ronde vrij.',
    drawOrder: 'Volgorde loten',
    order: 'Volgorde',
    drawColours: 'Kleuren loten',
    result: 'Uitslag van de loting',
    playersOnePerLine: 'De spelers, één per regel',
    noName: 'Nog geen naam.',
    oddNumber: '— oneven aantal: iemand is vrij.',
    redoPairs: 'Opnieuw paren',
    makePairs: 'Paringen maken',
    tables: 'De borden',
    reshuffle: 'Opnieuw schudden',
  },

  arena: {
    soloTitle: 'Toernooi tegen de computer',
    howMany: 'Hoeveel tegenstanders',
    opponentsCount: '{n} tegenstanders',
    gamesToPlay: '{n} partijen te spelen',
    theirStrength: 'Hun sterkte',
    level: 'Niveau',
    randomRange: 'De tegenstanders worden geloot tussen ongeveer {min} en {max} Elo.',
    sameStrength: 'Alle tegenstanders zitten rond {elo} Elo.',
    opponentMissing: 'Tegenstander niet gevonden.',
    roundOf: 'Ronde {n} van {total}',
    rankOf: 'Plaats {rang} van {total}. Punten: {points}.',
    rankOfOne: 'Plaats {rang} van {total}. Punten: {points}.',
    newTournament: 'Nieuw toernooi',
    standings: 'Stand',
    eloGamesPlayed: '{elo} Elo · partijen: {n}',
    eloOneGamePlayed: '{elo} Elo · partijen: {n}',
    yourRound: 'Ronde {n} · jouw partij',
    youPlay: '{elo} Elo · jij speelt met {couleur}',
    round: 'Ronde {n}',
    back: '← Terug naar de toernooien',
    onlyHuman:
      'Jij bent de enige mens. Je speelt één keer tegen iedereen en de stand gaat op punten.',
    levelHint:
      'Het niveau is een richtpunt: willekeurig wordt elke tegenstander daaromheen gekozen.',
    variedStrengths: 'Wisselende sterkte',
    sameLevel: 'Allemaal hetzelfde niveau',
    aroundLevel: 'Rond het niveau',
    composeField: 'Deelnemers samenstellen',
    recompose: 'Stel het veld opnieuw samen.',
    yourTournament: 'Jouw toernooi',
    youWin: 'Je wint het toernooi.',
    tryStronger: 'Kom terug met sterkere tegenstanders: zo leer je.',
    fullStandings: 'De volledige stand staat hieronder, partij voor partij.',
    abandon: 'Dit toernooi opgeven',
    playThisGame: 'Deze partij spelen',
    results: 'Uitslagen',
    simulatedTitle: 'Uitslag geloot op basis van het ratingverschil; de partij is niet gespeeld.',
    simulated: 'gesimuleerd',
  },

  studies: {
    noChapterShort: 'Geen hoofdstuk',
    defaultChapterTitle: 'Hoofdstuk {n}',
    title: 'Mijn studies',
    hint: 'Bewaar stellingen met aantekeningen: je openingen, een partij, een eindspelthema.',
    needsAccount: 'Studies vragen een account',
    needsAccountHint:
      'Een studie is van jou en moet er de volgende keer nog zijn: we moeten weten van wie ze is.',
    createFailed: 'Maken is niet gelukt.',
    newTitlePlaceholder: 'Titel van de studie: ‘Mijn verdediging tegen 1.e4’',
    newTitleAria: 'Titel van de nieuwe studie',
    create: 'Maken',
    empty:
      'Nog geen studie. Begin met de nuttigste: de opening die je speelt en nog niet begrijpt.',
    chapters: 'hoofdstukken: {n}',
    oneChapter: 'hoofdstukken: {n}',
    updatedOn: ' · bijgewerkt: ',
    shareable: 'Gedeeld via een link',
    private: 'Privé',
    shareableShort: 'Gedeeld',
    linkCopied: 'Link gekopieerd.',
    linkCopiedHint: 'Wie de link opent, kan de studie nu zien.',
    copyRefused: 'Kopiëren geweigerd.',
    copyRefusedHint: 'Selecteer het adres met de hand.',
    notFound: 'Studie niet gevonden',
    notFoundHint: 'Ze bestaat niet, of de auteur heeft haar niet gedeeld.',
    noMoveYet: 'Nog geen zet.',
    noNoteOnMove: 'Geen aantekening bij deze zet.',
    copiedShort: 'Link gekopieerd',
    share: 'Delen',
    playMoves: 'Zet op het bord: de zetten komen in het hoofdstuk.',
    browseMoves: 'Loop door de zetten van het hoofdstuk.',
    addChapter: 'Voeg een hoofdstuk toe om te beginnen: een stelling en wat erop volgt.',
    noChapter: 'Deze studie heeft nog geen hoofdstuk.',
    commentedMove: 'Bij deze zet staat een aantekening',
    noteOnStart: 'Aantekening bij de beginstelling',
    noteOnMove: 'Aantekening bij deze zet',
    notePlaceholder: 'Waarom deze zet? Wat bereidt hij voor?',
    noteAria: 'Aantekening bij de zet',
    deleteChapter: 'Verwijder dit hoofdstuk',
  },

  reset: {
    incompleteLink: 'Onvolledige link',
    incompleteLinkHint:
      'Open de link precies zoals hij in de e-mail staat, zonder hem over te typen.',
    askNewLink: 'Nieuwe link aanvragen',
    title: 'Nieuw wachtwoord',
    rule: 'Minstens acht tekens. Dat is de enige regel.',
    newPassword: 'Nieuw wachtwoord',
    repeat: 'Herhaal het',
    mismatch: 'De twee wachtwoorden zijn niet gelijk.',
    failed: 'Opnieuw instellen mislukt.',
    changed: 'Wachtwoord gewijzigd.',
    changedHint: 'Log in met het nieuwe.',
    serverUnreachable: 'De server is niet bereikbaar.',
    sessionsClosed:
      'Alle open sessies worden afgesloten, ook op andere apparaten. Je moet overal opnieuw inloggen.',
    saving: 'Opslaan…',
    submit: 'Mijn wachtwoord wijzigen',
  },

  tournament: {
    streakDoubled: '{n} zeges op rij: punten tellen dubbel',
    notFound: 'Arena niet gevonden',
    arenaLine: '{cadence} · arena van {duree} min · {debut}',
    notFoundHint: 'Hij bestaat niet, of het adres is onvolledig.',
    allArenas: "Alle arena's",
    nobodyRegistered: 'Nog niemand ingeschreven.',
    over: 'Arena afgelopen. De stand is definitief.',
    signIn: 'Inloggen',
    signInAfter: '— om mee te doen. De stand volgen kan zonder account.',
    started: 'De arena is begonnen: je kunt instappen en speelt vanaf de volgende ronde.',
    startsAt: 'Begint om {heure}.',
    gameRunning: 'Je partij is bezig: we brengen je erheen.',
    inQueue: 'In de wachtrij. Zodra iemand vrij is, speel je.',
    registered: 'Ingeschreven. De arena begint op het geplande tijdstip.',
    takeABreak: 'Pauze nemen',
    paused: 'Gepauzeerd. Je punten blijven staan.',
    scoring:
      'Twee punten voor winst, één voor remise. Vanaf de tweede winst op rij tellen punten dubbel: zo blijft de arena tot het eind open.',
  },

  watch: {
    freeSeatName: 'vrije plaats',
    versusWord: 'tegen',
    yourFriend: 'je vriend',
    join: 'meedoen',
    spectators: '{n} kijken mee',
    spectatorsOne: '{n} kijken mee',
    secondsAgo: '{n} s geleden',
    minutesAgo: '{n} min geleden',
    intro:
      'Lopende partijen, partijen die een tegenstander zoeken en wat je vrienden tegen de computer spelen.',
    backToLiveOne: 'Terug naar live: {n} zetten achter',
    backToLiveMany: 'Terug naar live: {n} zetten achter',
    noEval:
      'Tijdens het spelen tonen we geen evaluatie: {raison} De nabespreking komt aan het eind.',
    noEvalReason: 'zo zou je de zet via de chat kunnen doorgeven.',
    serverDown: 'Spelserver onbereikbaar',
    serverDownHint: 'We kunnen niet zien wie er speelt. Controleer of de partijserver draait.',
    noFriendPlaying: 'Geen van je vrienden speelt nu',
    noFriendPlayingHint:
      'Zodra iemand een partij begint, verschijnt die hier en kun je hem zet voor zet volgen.',
    seeAllGames: 'Bekijk alle partijen',
    nobodyPlaying: 'Er speelt nu niemand',
    nobodyPlayingHint: 'Begonnen partijen verschijnen hier en je kunt ze zet voor zet volgen.',
    freeSeat: ' · een vrije plaats',
    rated: ' · voor rating',
    gameGone:
      'De partij is misschien afgelopen of ouder dan twintig minuten. Je ziet hier alleen recente partijen van je vrienden.',
    notPlaying: '{pseudo} speelt nu niet',
    youAreWatching: 'Je kijkt naar de partij van',
    seeWhoPlays: 'Bekijk wie er speelt',
    readOnly: '. Alleen kijken: je kunt niet voor een ander zetten.',
  },

  entetes: {
    tournois: 'Alleen tegen de computer, meteen, of in een arena met wie online is.',
  },

  tools: {
    clockBlurb:
      'Twee klokken, een increment, ieder tikt na de zet op de eigen kant. Verbonden met een elektronisch bord noteert hij de partij.',
    eloBlurb:
      'Je rating, je K-factor, je partijen: wat het toernooi oplevert of kost, en je prestatie. Met de FIDE-formule.',
    drawTitle: 'Loting',
    drawBlurb:
      'Wie heeft wit, wie speelt tegen wie, in welke volgorde. Een loting die iedereen ziet.',
    arbiterTitle: 'Arbitragehulp',
    arbiterBlurb:
      'Aangeraakt stuk, onreglementaire zet, vlag, geclaimde remise: wat de FIDE-regels zeggen, op één pagina.',
    intro:
      'Wat handig is rond het bord: als begeleiding van een partij met echte stukken, tegenover iemand.',
  },

  community: {
    title: 'Gemeenschap',
    leaderboardBlurb:
      'Wie hier speelt en op welk niveau. Elk speeltempo heeft zijn eigen lijst, puzzels tellen apart.',
    statsBlurb:
      'Wat je partijen over je spel zeggen: de opening waarmee je het minst scoort, het tempo dat bij je past, het uur waarop je slecht speelt.',
    intro:
      'De andere spelers en wat je met hen doet: je vergelijken, elkaar terugvinden en zien wat je partijen over je spel zeggen.',
  },

  misc: {
    collapse: 'Inklappen',
    readMore: 'Meer lezen',
    searchGlossary: 'Zoek een woord of een idee in de definities…',
    searchGlossaryAria: 'Zoeken in de woordenlijst',
    alsoIn: 'Ook in {rubrique}',
    glossaryNotOurWord: 'Het woord “{mot}” gebruiken we hier niet. Wat je zoekt heet {termes}.',
    glossaryNoMatch: 'Geen term gevonden voor “{mot}”.',
    loading3d: '3D laden…',
    exitFullscreen: 'Volledig scherm sluiten',
    fullscreen: 'Volledig scherm',
    dailyQuest: 'Dagopdracht',
    allQuestsDone: 'Alle opdrachten van vandaag zijn klaar. De volgende komt om middernacht.',
    seeMyDay: 'Mijn dag bekijken',
    backToQuests: 'Terug naar de opdrachten',
    opponentThinking: 'Je tegenstander denkt na…',
    yourTurn: 'Jij bent aan zet',
    whiteToMove: 'Wit aan zet',
    blackToMove: 'Zwart aan zet',
    noRecentGame: 'Geen recente standaardpartij op dit account.',
    fetchFailed: 'Ophalen mislukt.',
    readingPublic: 'Openbare partijen worden gelezen…',
    notSaved: 'Deze partijen worden niet bewaard: ze verdwijnen als je de pagina verlaat.',
    wonShort: 'gewonnen',
    noResult: 'geen uitslag',
    seeAtSource: 'Partij op de oorspronkelijke site bekijken',
    stopReading: 'Voorlezen stoppen',
    listenDefinitionOf: 'Luister naar de definitie van “{quoi}”',
    listenDefinition: 'Luister naar de definitie',
    threeD: {
      unavailable: 'De 3D-weergave is hier niet beschikbaar',
      interrupted: 'De 3D-weergave is onderbroken',
    },
    yourAccountsElsewhere: 'Je accounts elders',
    accountsElsewhereHint:
      'De analyse vindt je partijen van Chess.com en Lichess via je gebruikersnaam. Noteer ze hier één keer.',
    chesscomHandle: 'je naam op Chess.com',
    lichessHandle: 'je gebruikersnaam op Lichess',
    analyseOneOfThese: 'Een van deze partijen analyseren',
    challengeExpired: 'Uitdaging verlopen.',
    busyPlaying: 'Je bent aan het spelen: als je accepteert, verlaat je deze partij.',
    careerSuffix: 'carrière',
    nothingYet: 'Nog niets. De eerste les levert {n} op.',
    whereTheyComeFrom: 'Waar ze vandaan komen',
    undetailed: 'niet uitgesplitst',
    footer:
      'Le Coup Parfait – vrije software onder de AGPL-3.0-licentie. Geen reclame, geen trackers, geen verkoop van gegevens.',
    wholeSection: 'de hele rubriek, groot getoond',
  },

  quests: {
    left: 'Je hebt vandaag nog {n} opdrachten.',
    leftOne: 'Je hebt vandaag nog {n} opdracht.',
    doneToast: '+{xp} punten',
    doneToastStreak: '+{xp} punten · reeks: {jours}',
    daily: 'De dagelijkse uitdaging oplossen',
    dailyAction: 'Zoek de zet',
    play: 'Een partij spelen',
    win: 'Een partij winnen',
    threePuzzles: '3 puzzels achter elkaar oplossen',
    threePuzzlesDetail: 'drie opgelost op één dag',
    solvePuzzles: 'Puzzels oplossen',
  },

  last: {
    inProgress: '{n} bezig',
    hide: 'Inklappen',
    lastMoveSecondsAgo: 'laatste zet {n} s geleden',
    lastMoveMinutesAgo: 'laatste zet {n} min geleden',
    readMore: 'Meer lezen',
    wholeSection: 'de hele rubriek, groot getoond',
    installTitle: 'Le Coup Parfait installeren',
    installIos:
      'Tik op de deelknop en dan op “Zet op beginscherm”. Dat maakt op iPhone ook meldingen mogelijk.',
    installBlurb: 'Een pictogram op je beginscherm, op volledig scherm. Zonder appwinkel.',
    notifyTitle: 'Krijg bericht als een vriend je uitnodigt',
    notifyBlurb:
      'Een uitnodiging verloopt na vijf minuten. Verder krijg je niets, en uitzetten kan met één klik.',
    later: 'Later',
    askWhatToSee: 'Wat had ik moeten zien?',
    askWhatThreatens: 'Wat dreigt mijn tegenstander nu?',
    askThePlan: 'Wat is het plan vanaf hier?',
    askWhatToWatch: 'Waar moet ik op letten?',
    muteCoach: 'Coach dempen',
    unmuteCoach: 'Stem van de coach aanzetten',
    seatKept:
      'Je plaats blijft vrij zolang er niemand aan het bord op je wacht. Is dat wel zo, dan is de partij na de helft van de speeltijd verloren.',
    clickOn: 'Klik op',
    train: 'oefenen',
    board: 'Bord',
    pointsCount: '{n} punten',
    careerWord: 'carrière',
    careerSuffix2: 'carrièrepunten',
    deadLink: 'Deze link leidt nergens heen',
    deadLinkHint: 'Misschien wordt de analyse niet meer gedeeld, of is de link onvolledig.',
    howRatingWorks: 'Hoe deze rating wordt berekend',
    seeThePage: 'Bekijk de pagina',
    confirming: 'Bevestigen…',
    beforeYouPlay: 'Voor je zet',
    tenSeconds: 'Tien seconden, in deze volgorde.',
    theirTurn: 'Je tegenstander is aan zet: kijk intussen goed rond.',
    whatEachLooksAt: 'Waar elke vraag naar kijkt',
    whyThisMove: 'Waarom deze zet?',
    replayMove: 'Zet opnieuw spelen',
    ratedShort: ' · voor rating',
    nowYourFriend: '{pseudo} en jij zijn nu vrienden.',
    friendRequests: 'Vriendschapsverzoeken: {n}',
    youCanChallenge: 'Je kunt ze uitdagen.',
    oneFriendRequest: 'Eén vriendschapsverzoek',
    online: 'Online',
    friendsVsComputer: 'Je vrienden tegen de computer',
    followGame: 'partij volgen →',
    gameInProgress: 'Lopende partij',
    liveGameContinues: 'Je livepartij gaat door',
    gameGone:
      'De partij is misschien afgelopen of ouder dan twintig minuten. Je ziet hier alleen recente partijen van je vrienden.',
    seeWhoPlays: 'Bekijk wie er speelt',
    readOnly: '. Alleen kijken: je kunt niet voor een ander zetten.',
  },

  mail: {
    verifySubject: 'Bevestig je adres, {pseudo}',
    hello: 'Hallo {pseudo},',
    verifyCreated: 'Je account is aangemaakt: je kunt meteen spelen en leren.',
    verifyOpenLink: 'Je hoeft alleen nog je adres te bevestigen via deze link:',
    verifyValidity:
      'De link is vierentwintig uur geldig. Zonder bevestiging werkt je account gewoon, maar kan je adres je niet helpen als je je wachtwoord kwijt bent.',
    verifyNoTracking: 'Geen nieuwsbrief, geen trackers, geen verkoop van gegevens.',
    verifyNotYou: 'Heb je je niet aangemeld? Negeer dan dit bericht.',
    signature: 'Le Coup Parfait – vrije software onder de AGPL-3.0-licentie.',
    resetSubject: 'Stel je wachtwoord opnieuw in',
    resetAsked:
      'Iemand wil het wachtwoord van dit account opnieuw instellen. Was jij dat, open dan deze link om een nieuw te kiezen:',
    resetValidity: 'De link is één uur geldig en werkt maar één keer.',
    resetNotYou:
      'Heb je niets gevraagd? Negeer dan dit bericht: zolang de link niet wordt geopend, verandert je wachtwoord niet.',
  },

  api: {
    deleteAccountAdmin: 'Een beheerdersaccount kan hier niet worden verwijderd.',
    deleteAccountWrongName: 'De gebruikersnaam komt niet overeen.',
    deleteAccountWrongPassword: 'Verkeerd wachtwoord.',
    unreadable: 'Onleesbaar verzoek.',
    signInRequired: 'Inloggen vereist.',
    notFound: 'Niet gevonden.',
    unavailable: 'Niet beschikbaar.',
    actionFailed: 'Actie onmogelijk.',
    saveFailed: 'Opslaan onmogelijk.',
    accountNotFound: 'Account niet gevonden.',
    passwordTooShort: 'Wachtwoord te kort (minstens 8 tekens).',
    gameNotFoundOrRated: "Partij niet gevonden of met rating: zo'n partij kan niet worden gewist.",
    noMoveToAnalyse: 'Geen zet om te analyseren.',
    gameTooLongAnalysis: 'Partij te lang (maximaal 300 halve zetten).',
    tooManyRequests: 'Te veel verzoeken. Probeer het over een paar minuten opnieuw.',
    tooManyResends: 'Te vaak opnieuw verstuurd. Probeer het over een paar minuten opnieuw.',
    tooManyAttempts: 'Te veel pogingen. Probeer het over een paar minuten opnieuw.',
    tooManyInvites: 'Te veel uitnodigingen verstuurd. Probeer het over een paar minuten opnieuw.',
    noAddressOnFile: 'Geen adres bekend.',
    noMailYet: 'Deze server verstuurt nog geen e-mail.',
    nameAndPasswordRequired: 'Gebruikersnaam en wachtwoord zijn verplicht.',
    accountsDown: 'De accountdienst is niet beschikbaar. Je kunt zonder account blijven spelen.',
    leaderboardDown: 'De ranglijst is even niet beschikbaar.',
    gameNotFound: 'Partij niet gevonden.',
    notYourTurn: 'Je bent niet aan zet.',
    illegalMove: 'Ongeldige zet.',
    gameFinished: 'Deze partij is afgelopen.',
    gameCorrupt: 'Deze partij is niet meer te lezen: de opgeslagen zetten zijn onleesbaar.',
    gameChanged: 'De partij is intussen veranderd. Laad ze opnieuw voor je speelt.',
    friendUnknownUser: 'Niemand heet hier zo.',
    friendSelf: 'Vrienden worden met jezelf is lastig.',
    friendAlready: 'Jullie zijn al verbonden.',
    analysisRefused: 'De analyseserver weigerde het verzoek.',
    analysisTimeout: 'De analyse duurde te lang.',
    analysisUnreachable:
      'De analyseserver is onbereikbaar. De analyse gaat door in je browser, met minder diepte.',
    verifyLinkExpired: 'Deze link is verlopen. Vraag een nieuwe aan via je profiel.',
    verifyLinkUnknown: 'Deze link hoort nergens bij. Misschien is hij al gebruikt.',
    providerRefused: 'De aanbieder weigerde het verzoek.',
    notInYourList: 'Deze persoon staat niet in je adresboek.',
    playerNotFound: 'Speler niet gevonden.',
    dailyUnavailable: 'De dagelijkse uitdaging is niet beschikbaar.',
    noPuzzle: 'De puzzels zijn snel terug. Probeer het zo nog eens.',
    pickAName: 'Kies een gebruikersnaam.',
    inviteMatchesNobody: 'Deze uitnodigingslink hoort bij niemand.',
    gameNotSaved: 'Partij niet opgeslagen.',
    challengeGoneOrExpired: 'Uitdaging niet gevonden of verlopen.',
    challengeNotFound: 'Uitdaging niet gevonden.',
    chapterNotFound: 'Hoofdstuk niet gevonden.',
    studyNotFound: 'Studie niet gevonden.',
    requestTooLarge: 'Verzoek te groot.',
    invalidName: 'Ongeldige naam: alleen letters, cijfers, koppeltekens en liggende streepjes.',
    directoryDown: 'Lijst niet beschikbaar.',
    gameServerDown: 'De spelserver is onbereikbaar.',
    pushFailed: 'Verzenden mislukt. Controleer de meldingen in de instellingen van je telefoon.',
    notificationsUnconfigured: 'Meldingen zijn niet ingesteld op deze server.',
    deviceNotSubscribed: 'Dit apparaat is niet aangemeld.',
    gameTooLong: 'Partij te lang.',
    profilesDown: 'De profieldienst is niet beschikbaar.',
    puzzlesDown: 'De puzzeldienst is niet beschikbaar.',
    statsUnavailable: 'Statistieken niet beschikbaar.',
    tournamentNotFound: 'Toernooi niet gevonden.',
    tournamentGoneOrOver: 'Toernooi niet gevonden of afgelopen.',
    neuralVoiceUnavailable: 'Neurale stem niet beschikbaar.',
  },

  motifs: {
    hangingPiece: {
      name: 'Hangend stuk',
      definition:
        'Een stuk dat is aangevallen en niet genoeg gedekt: de tegenstander kan het slaan en materiaal winnen.',
    },
    fork: {
      name: 'Vork',
      definition:
        'Eén stuk valt twee of meer doelen tegelijk aan. Je kunt er maar één redden, dus het andere is gewonnen.',
    },
    pin: {
      name: 'Penning',
      definition:
        'Een stuk kan niet bewegen zonder een waardevoller stuk erachter bloot te geven. Staat de koning erachter, dan mag het helemaal niet bewegen.',
    },
    skewer: {
      name: 'Röntgenaanval',
      definition:
        'De omgekeerde penning: het waardevolle stuk staat vooraan. Het moet vluchten en laat zo het stuk erachter in de steek.',
    },
    discoveredAttack: {
      name: 'Aftrekaanval',
      definition:
        'Een stuk gaat weg en maakt de lijn van een ander vrij, dat plotseling een doel raakt. Twee dreigingen uit één zet.',
    },
    doubleCheck: {
      name: 'Dubbelschaak',
      definition:
        'Twee stukken geven tegelijk schaak. Ertussen zetten helpt niet: de koning moet bewegen.',
    },
    removingTheDefender: {
      name: 'De verdediger uitschakelen',
      definition:
        'Je slaat of verjaagt het stuk dat een doel dekt, en op de volgende zet valt het.',
    },
    overloadedPiece: {
      name: 'Overbelast stuk',
      definition:
        'Eén stuk doet in zijn eentje twee verdedigende taken. Leid het aan de ene kant af en de andere stort in.',
    },
    trappedPiece: {
      name: 'Ingesloten stuk',
      definition:
        'Een aangevallen stuk zonder veilig veld: het is verloren, ook al heeft nog niemand het geslagen.',
    },
    backRankMate: {
      name: 'Mat op de onderste rij',
      definition:
        'De gerokeerde koning zit door zijn eigen pionnen opgesloten op de onderste rij. Een toren of dame die op die rij komt geeft mat.',
    },
    smotheredMate: {
      name: 'Stikmat',
      definition:
        'De koning is helemaal omringd door zijn eigen stukken; dan kan alleen een paard mat geven, omdat alleen dat eroverheen springt.',
    },
    mateIn1: {
      name: 'Mat in één',
      definition: 'Eén zet beëindigt de partij.',
    },
    mateIn2: {
      name: 'Mat in twee',
      definition: 'Een gedwongen mat in twee zetten, wat het antwoord ook is.',
    },
    mateIn3: {
      name: 'Mat in drie',
      definition: 'Een gedwongen mat in drie zetten: geen verdediging houdt het tegen.',
    },
    mateThreat: {
      name: 'Matdreiging',
      definition: 'Op de volgende zet is het mat als er niets gebeurt.',
    },
    sacrifice: {
      name: 'Offer',
      definition:
        'Materiaal wordt expres weggegeven voor iets anders: een aanval, een open lijn, een blootstaande koning.',
    },
    promotion: {
      name: 'Promotie',
      definition: 'Een pion die de laatste rij bereikt wordt iets anders, bijna altijd een dame.',
    },
    underPromotion: {
      name: 'Minorpromotie',
      definition:
        'Promoveren tot iets anders dan een dame: vaak een paard voor een beslissend schaak, of een toren om pat te vermijden.',
    },
    enPassant: {
      name: 'En passant',
      definition:
        'Een pion die twee velden vooruitgaat kan door een vijandelijke pion worden geslagen alsof hij er maar één ging, en alleen op de eerstvolgende zet.',
    },
    passedPawn: {
      name: 'Vrijpion',
      definition:
        'Een pion die geen vijandelijke pion kan tegenhouden, niet op zijn lijn en niet op die ernaast. In het eindspel is hij goud waard.',
    },
    protectedPassedPawn: {
      name: 'Gedekte vrijpion',
      definition:
        'Een vrijpion die door een andere pion wordt gesteund: de tegenstander kan hem niet eens met de koning blokkeren zonder te verliezen.',
    },
    isolatedPawn: {
      name: 'Geïsoleerde pion',
      definition:
        'Een pion zonder buur op de lijnen ernaast: geen pion kan hem dekken, dus moet een stuk dat doen.',
    },
    doubledPawns: {
      name: 'Dubbelpionnen',
      definition:
        'Twee pionnen op dezelfde lijn: ze zitten elkaar in de weg, komen slecht vooruit en dekken minder goed.',
    },
    backwardPawn: {
      name: 'Achtergebleven pion',
      definition:
        'Een pion die is achtergebleven, die zijn buren niet meer kunnen steunen en waarvan de tegenstander het veld ervoor beheerst.',
    },
    outpost: {
      name: 'Voorpost',
      definition:
        'Een vooruitgeschoven veld, gedekt door een pion, dat geen vijandelijke pion kan aanvallen. Een paard daar is bijna onaantastbaar.',
    },
    bishopPair: {
      name: 'Loperpaar',
      definition:
        'Beide lopers hebben terwijl de tegenstander er maar één heeft: ze bestrijken elk veld en zijn geducht in een open stelling.',
    },
    badBishop: {
      name: 'Slechte loper',
      definition:
        'Een loper die vastzit achter zijn eigen pionnen, die allemaal op velden van zijn kleur staan.',
    },
    openFile: {
      name: 'Open lijn',
      definition:
        'Een lijn zonder enige pion: de snelweg van de torens, waarover ze het vijandelijke kamp binnenkomen.',
    },
    semiOpenFile: {
      name: 'Halfopen lijn',
      definition:
        'Een lijn zonder eigen pion maar met een vijandelijke: een doelwit om aan te vallen.',
    },
    seventhRank: {
      name: 'Toren op de zevende',
      definition:
        'Een toren op de 7e rij (de 2e voor zwart) eet pionnen en sluit de koning in. Twee torens daar winnen vaak vanzelf.',
    },
    exposedKing: {
      name: 'Blootstaande koning',
      definition:
        'Een koning zonder pionnenschild, omringd door velden die de tegenstander beheerst: de aanval is onderweg.',
    },
    kingSafety: {
      name: 'Koningsveiligheid',
      definition: 'Een gerokeerde koning, beschermd door zijn pionnen, ver van elke open lijn.',
    },
    development: {
      name: 'Achterstand in ontwikkeling',
      definition:
        'Stukken die nog op hun beginveld staan. Elke openingszet zou een nieuw stuk in het spel moeten brengen.',
    },
    centreControl: {
      name: 'Controle over het centrum',
      definition:
        'De vier centrumvelden: wie ze beheerst leidt de partij, omdat stukken van daaruit alle kanten op stralen.',
    },
    oppositeCastling: {
      name: 'Tegengestelde rokades',
      definition:
        'De koningen hebben aan verschillende kanten gerokeerd: elk kan pionnen op de andere koning afsturen zonder de eigen bloot te geven. De partijen worden heel scherp.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Een loper ontwikkeld naar b2/g2 (of b7/g7), achter een opgespeelde pion, die de lange diagonaal bestrijkt.',
    },
    opposition: {
      name: 'Oppositie',
      definition:
        'In pionneneindspelen staan de koningen tegenover elkaar met één veld ertussen. Wie niet aan zet is wint terrein, en dat beslist vaak de hele partij.',
    },
    rookBehindPasser: {
      name: 'Toren achter de vrijpion',
      definition:
        'De regel van Tarrasch: torens horen achter vrijpionnen, achter je eigen om ze op te stuwen, achter die van de tegenstander om ze tegen te houden.',
    },
    wrongBishop: {
      name: 'Loper van de verkeerde kleur',
      definition:
        'Met een randpion en een loper die het promotieveld niet bestrijkt is het eindspel remise, zelfs met een pion meer.',
    },
    kingActivity: {
      name: 'Actieve koning',
      definition:
        'In het eindspel wordt de koning een aanvalsstuk. Hem naar het centrum brengen is vaak meer waard dan een pion.',
    },
    zugzwang: {
      name: 'Zetdwang',
      definition:
        'Moeten zetten terwijl elke zet je stelling slechter maakt. Passen zou je redden, maar dat mag niet.',
    },
    blockade: {
      name: 'Blokkade',
      definition:
        'Een stuk recht voor een vijandelijke vrijpion zetten om hem vast te zetten. Het paard is de beste blokkeerder.',
    },
    spaceAdvantage: {
      name: 'Ruimtevoordeel',
      definition:
        'Meer velden beheersen dan de tegenstander: hun stukken lopen elkaar voor de voeten, de jouwe kunnen manoeuvreren.',
    },
    xRayAttack: {
      name: 'Aanval door een stuk heen',
      definition:
        'Een stuk met groot bereik werkt door een ander heen: de dreiging bestaat al, nog voordat de lijn vrij is.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Briljant',
      description: 'Een gezond offer: je geeft materiaal en de stelling betaalt het ruim terug.',
    },
    great: {
      label: 'Enige zet',
      description: 'De enige zet die hield: al het andere gaf een deel van het voordeel weg.',
    },
    best: {
      label: 'Beste zet',
      description: 'De eerste keus van de engine.',
    },
    excellent: {
      label: 'Uitstekend',
      description: 'Zo goed als de beste, met een onmerkbaar verschil.',
    },
    good: {
      label: 'Goede zet',
      description: 'Een gezonde zet die bijna niets kost.',
    },
    book: {
      label: 'Theoriezet',
      description: 'Een zet uit de openingstheorie, al heel lang gespeeld.',
    },
    forced: {
      label: 'Gedwongen zet',
      description: 'De enige legale zet: er viel niets te kiezen.',
    },
    inaccuracy: {
      label: 'Onnauwkeurigheid',
      description: 'Speelbaar, maar minder: een deel van het voordeel gaat weg.',
    },
    mistake: {
      label: 'Fout',
      description: 'Een duidelijke fout: de beoordeling verschuift merkbaar.',
    },
    blunder: {
      label: 'Blunder',
      description: 'Materiaal verloren of de stelling in één zet verknoeid.',
    },
    miss: {
      label: 'Gemiste kans',
      description: 'Een gemiste kans: winst of mat lag binnen bereik.',
    },
  },

  bots: {
    novice: {
      devise: 'Mag ik dat pakken?',
      contre:
        'Laat materiaal staan waar je het de volgende zet terugpakt: hij hapt bijna altijd. En ontwikkel je stukken terwijl hij verzamelt, want dat is het enige wat hij vergeet.',
      lore1:
        'Het eerste houtsnijwerk van de reeks, en het enige dat nooit is bijgewerkt. In het lindehout zie je nog de sporen van de guts, de oren zijn te groot voor de hals, en alles helt naar voren. Er is niets verbeterd: uit die scheve stand komt zijn drang om vooruit te gaan.',
      lore2:
        'Op het bord geeft dat iemand die een stuk ziet en het pakt. Niet uit hebzucht, uit vertrouwen. Hij heeft nog niet geleerd dat een stuk er expres kan staan. Hij is de tegenstander van je eerste partijen, en hij leert tegelijk met jou.',
      name: 'Pip',
      blurb: 'Leert met je mee. Pakt graag stukken, ook als dat niet zou moeten.',
    },
    prudent: {
      devise: 'Na jou.',
      contre:
        'Geef hem niet de ruilen waarop hij wacht: houd je stukken, pak ruimte en open een tweede front. Zijn degelijkheid houdt stand zolang hij maar één plek hoeft te verdedigen.',
      lore1:
        'Gehakt uit een blok blauwgrijs graniet dat de winter buiten had gestaan; het mos in de holtes is blijven zitten. De ijzeren platen die op de hals zijn geklonken hebben nooit ergens voor gediend: zo ver is niets ooit gekomen.',
      lore2:
        'Hij rokeert vroeg, ruilt zodra het kan en weigert alles wat naar risico ruikt. Van Bolwerk verlies je niet door een combinatie: je verliest van vermoeidheid, na veertig zetten zoeken naar een opening die er niet was.',
      name: 'Bolwerk',
      blurb: 'Degelijk en geduldig. Rokeert vroeg, ruilt graag en neemt geen risico.',
    },
    fonceur: {
      devise: 'Dat zien we dan wel.',
      contre:
        'Wijk niet voor de oprukkende pionnen: elke opgespeelde pion komt niet terug om te verdedigen. Ruil zijn aanvallers, houd het centrum, en zijn bestorming wordt een rij zwaktes.',
      lore1:
        'Te heet gegoten, te snel afgekoeld. Het brons barstte bij het stollen en het licht komt nog steeds door de scheuren. Het mislukte stuk is bewaard: geen van de latere had die beweging, oren naar achteren, neusgaten wijd, al vertrokken.',
      lore2:
        'Hij jaagt zijn pionnen op je koning af zonder zich af te vragen wat hij achterlaat. Dat werkt vaak, want een snelle aanval treft zelden een verdediging die klaarstaat. Werkt het niet, dan heeft hij helemaal geen stelling meer.',
      name: 'Vuurgloed',
      blurb:
        'Valt eerst aan, denkt daarna na. Stuurt pionnen op je koning af zonder achterom te kijken.',
    },
    tacticien: {
      devise: 'Zag je wat je net liet staan?',
      contre:
        'Eén gewoonte is genoeg: kijk na elke zet van hem wat er hangt en wat waarop mikt. Hij maakt de scheuren niet, hij raapt ze op.',
      lore1:
        'Matglas kristal, in strakke facetten geslepen. Eén barst loopt dwars door de hals: hij ontstond in de mal, was niet gepland, en is het eerste waar je naar kijkt.',
      lore2:
        'Hij probeert zijn stukken niet beter neer te zetten, hij wacht. Een ongedekt stuk, twee stukken op dezelfde diagonaal, een koning die één keer te vaak heeft bewogen: hij vindt het, en eerder dan jij. Tegen een gezonde stelling heeft hij niets bijzonders te zeggen; hij leeft van wanorde.',
      name: 'Bliksem',
      blurb: 'Ziet overal combinaties. Laat een stuk hangen en je krijgt er spijt van.',
    },
    positionnel: {
      devise: 'Geen haast.',
      contre:
        'Laat hem niet rustig opruimen. Pak vroeg ruimte, maak iets onevenwichtigs terwijl hij zijn ontwikkeling afmaakt: hij speelt slecht in stellingen die niet op orde te krijgen zijn.',
      lore1:
        'Gepatineerd messing en donker palissander, zuiver in het lood gezet. In de zijkant van de hals is een windroos gegraveerd; die wijst een richting aan die niets in het beeld volgt. Het is een instrument, geen reiziger.',
      lore2:
        'Hij valt je niet aan. Hij verbetert een stuk, dan nog een, en neemt dan een veld waarvan je het nut niet zag. Dertig zetten later zoek je een zet en is er geen.',
      name: 'Kompas',
      blurb:
        'Speelt langzaam, verbetert zijn stukken één voor één en verstikt je zonder dat je het merkt.',
    },
    gambiteur: {
      devise: 'Toe maar, pak het.',
      contre:
        'Je mag het aannemen, op één voorwaarde: geef het materiaal terug zodra het je tempo’s gaat kosten. Een pion meer is niets waard tegen drie ontwikkelde stukken en een open lijn naar je koning.',
      lore1:
        'Rookkleurige hars, twee keer gegoten: de omtrek verdubbelt, de kleur verschuift een haartje, en de nek lost op in de lucht. Niemand heeft ooit precies kunnen zeggen waar het voorwerp ophoudt, het automatisch uitsnijden ook niet.',
      lore2:
        'Hij biedt in de opening een pion aan, soms een stuk. Dat is geen gulheid: hij koopt open lijnen en twee tempo’s, en weet wat hij ermee moet. Weigeren is vaak de juiste keuze. Zelden is het de keuze die je maakt.',
      name: 'Luchtspiegeling',
      blurb: 'Biedt in de opening materiaal aan om lijnen te openen. Aannemen op eigen risico.',
    },
    machine: {
      devise: 'Niets toe te voegen.',
      contre:
        'Er is geen stijlfout om te benutten, en daar gaat het juist om: verlaag het niveau als je wilt winnen, laat het bovenaan als je wilt weten waar je staat. Verliezen van Orakel zegt niets over jou.',
      lore1:
        'Gepolijst obsidiaan, geen nerf, geen spoor van gereedschap. Het is het enige beeld van de reeks dat recht vooruit kijkt, en het enige dat strikt symmetrisch is: uit geen enkele hoek oogt het flatteuzer.',
      lore2:
        'Geen neiging, geen voorkeur, geen slechte dagen. Het speelt de beste zet die de engine vindt, niet meer en niet minder, tegen jou net zo goed als tegen ieder ander. De andere zes zijn afgeremd om een beetje op jou te lijken. Deze niet.',
      name: 'Orakel',
      blurb: 'Geen stijl, geen genade. De beste zet, elke keer. Succes.',
    },
  },

  niveaux: {
    debutant: 'Beginner',
    apprenti: 'Leerling',
    club: 'Club',
    confirme: 'Ervaren',
    fort: 'Sterk',
    expert: 'Expert',
  },

  rangs: {
    poulain: 'Veulen',
    cavale: 'Strijdros',
    eclaireur: 'Verkenner',
    francTireur: 'Scherpschutter',
    stratege: 'Strateeg',
    maitre: 'Meester van het Ros',
  },

  axes: {
    capture: {
      attire: 'materiaal slaan',
      repousse: 'een slagzet laten lopen',
    },
    check: {
      attire: 'schaak geven',
      repousse: 'schaaks vermijden',
    },
    pawnPush: {
      attire: 'de pionnen opspelen',
      repousse: 'de pionnen laten staan',
    },
    development: {
      attire: 'de stukken ontwikkelen',
      repousse: 'de ontwikkeling verwaarlozen',
    },
    sacrifice: {
      attire: 'materiaal offeren',
      repousse: 'elk offer weigeren',
    },
    quiet: {
      attire: 'rustige zetten spelen',
      repousse: 'nooit rustig blijven',
    },
  },

  arbitrage: {
    title: 'Geheugensteun voor arbiters',
    intro:
      'Situaties uit toernooien, en wat de FIDE-regels voor het schaakspel, editie 2023, erover zeggen. Het toernooireglement kan punten nader regelen: dat gaat voor. Bij twijfel de klokken stilzetten en de arbiter roepen.',
    sections: 'Onderdelen',
    disclaimer:
      'Een samenvatting, niet de officiële tekst: de geldende FIDE-regels zijn bepalend, en elk toernooi kan eigen bepalingen toevoegen.',
    paceSlow: 'Lang',
    paceRapid: 'Rapid',
    paceBlitz: 'Blitz',
    'touche-joue': {
      titre: 'Aanraken is zetten',
      p1: 'Een opzettelijk aangeraakt stuk moet je spelen als het van jou is en slaan als het van de ander is, mits een reglementaire zet dat toelaat.',
      p2: 'Om een stuk recht te zetten zeg je „j’adoube” voor je het aanraakt, en alleen als je aan zet bent.',
      p3: 'Een zet is gedaan als het stuk op zijn veld is losgelaten en voltooid als de klok is ingedrukt. Daartussen kun je niet terug.',
      p4: 'Bij de rokade raak je eerst de koning aan, of koning en toren tegelijk. Eerst de toren: dan kun je er deze zet niet meer mee rokeren en moet je hem spelen.',
      p5: 'Je zet met één hand, en met diezelfde hand druk je de klok in.',
    },
    'coup-illegal': {
      titre: 'Onreglementaire zet',
      p1: 'Koning in schaak gelaten, stuk naast zijn lijn, verboden rokade, vergeten promotie: je gaat terug naar de stelling ervoor, en voor wat is aangeraakt geldt aanraken is zetten.',
      p2: 'Eerste voltooide onreglementaire zet: twee minuten extra voor de ander. Tweede van dezelfde speler: partij verloren, remise als de ander geen mat kan geven.',
      p3: 'Zodra het wordt opgemerkt, ook enkele zetten later: je gaat terug naar de stelling ervoor.',
      p4: 'Alleen zolang de ander zijn volgende zet niet heeft gedaan. Daarna blijft de zet staan en gaat de partij door.',
      p5: 'De koning wordt nooit geslagen: hem slaan is een onreglementaire zet, geen winst.',
      p6: 'Met twee handen spelen of de klok indrukken zonder te zetten wordt bestraft als een onreglementaire zet.',
    },
    pendule: {
      titre: 'Klok en vlag',
      p1: 'Vlag gevallen, partij verloren, tenzij de ander met geen enkele reeks reglementaire zetten mat kan geven: remise.',
      p2: 'De arbiter stelt het vallen van de vlag vast en meldt het.',
      p3: 'Zonder arbiter bij elk bord moet de speler het vallen claimen; de arbiter wijst er niet op.',
      p4: 'Beide vlaggen gevallen en onbekend welke eerst: remise in de laatste periode, en altijd bij rapid of blitz.',
      p5: 'Je drukt de klok niet in voor je zet, houdt je vinger er niet op, tilt hem niet op en slaat er niet op.',
      p6: 'Om de arbiter te roepen zet je beide klokken stil. Geen andere reden staat dat toe.',
    },
    nulle: {
      titre: 'Remise: aanbieden, claimen, vaststellen',
      p1: 'Je biedt remise aan na je zet en voor je de klok indrukt. De ander neemt aan door het te zeggen, weigert door te zetten. Steeds aanbieden is hinderlijk en wordt bestraft.',
      p2: 'Drievoudige herhaling: dezelfde stelling, dezelfde speler aan zet, dezelfde rechten op rokade en en passant, drie keer, niet per se achter elkaar.',
      p3: 'Vijftig zetten: vijftig per kant zonder slaan en zonder pionzet.',
      p4: 'Om te claimen schrijft wie aan zet is de zet op die de stelling oplevert, speelt hem niet, zet de klokken stil en roept de arbiter. Terecht: remise. Onterecht: twee minuten voor de ander, en de genoteerde zet moet worden gespeeld.',
      p5: 'Zonder claim verklaart de arbiter remise bij de vijfde herhaling of na 75 zetten zonder slaan of pionzet.',
      p6: 'Dode stelling: niemand kan nog mat geven (alleen koning, koning en loper, koning en paard). De partij is meteen remise, ook als er daarna een vlag valt.',
      p7: 'Hier, online: drievoudige herhaling en de vijftigzettenregel gelden vanzelf, zonder claim. Bij een gevallen vlag geldt het voorbehoud van artikel 6.9: remise als de ander geen mat meer kon geven.',
    },
    'coups-speciaux': {
      titre: 'Rokade, promotie, en passant',
      p1: 'Geen rokade als de koning of toren al heeft gezet, als de koning schaak staat, of over een aangevallen veld gaat of daar uitkomt. De toren mag wel aangevallen staan of over een aangevallen veld gaan.',
      p2: 'Promotie is verplicht en het stuk is vrij te kiezen, niet per se een dame. De keuze staat vast als het nieuwe stuk het veld raakt.',
      p3: 'Een omgekeerde toren is een toren. Ontbreekt het stuk dat je wilt, dan zet je de klokken stil en vraag je het aan de arbiter.',
      p4: 'En passant kan alleen in de zet direct na de dubbele pas van de pion.',
    },
    notation: {
      titre: 'De partij noteren',
      p1: 'Je noteert zet voor zet, leesbaar en in algebraïsche notatie, die van jou en die van de ander. Je zet vooraf opschrijven is verboden, behalve om remise te claimen.',
      p2: 'Onder de vijf minuten en zonder minstens dertig seconden toevoeging mag je stoppen met noteren. Na de tijdcontrole vul je het formulier aan.',
      p3: 'Noteren is niet verplicht.',
      p4: 'Het notatieformulier is van de organisatie. Aan het eind schrijven beide spelers de uitslag erop en tekenen ze.',
    },
    telephone: {
      titre: 'Telefoons, weggaan, gedrag',
      p1: 'Telefoons en elk apparaat dat communiceert: verboden in de speelzone. Het reglement kan een uitgeschakeld toestel toestaan, in een tas en buiten bereik.',
      p2: 'Een telefoon die afgaat of wordt gebruikt: partij verloren, tenzij het reglement een lichtere straf kent. De ander wint, of remise als mat niet kan.',
      p3: 'Wie aan zet is verlaat de speelzone niet. Niemand verlaat die zonder toestemming van de arbiter.',
      p4: 'Geen aantekeningen, geen analyse in de zaal, geen advies van derden, niets wat de ander stoort. De arbiter niet volgen is al een overtreding.',
    },
    resultat: {
      titre: 'Te laat, opgeven, uitslag',
      p1: 'Te laat: de speling staat in het toernooireglement, standaard nul bij de FIDE, vaak dertig minuten of een uur in Franse reglementen. Daarna verlies, tenzij de arbiter anders beslist.',
      p2: 'Mat beëindigt de partij op het moment van de zet, als die reglementair is: een vlag die later valt verandert niets.',
      p3: 'Je geeft op door het te zeggen. De koning omleggen of een hand geven is geen uitslag: je meldt het en schrijft het dan op.',
      p4: 'De straffen van de arbiter, van licht naar zwaar: waarschuwing, extra tijd voor de ander, tijdaftrek, partijverlies, uitsluiting van het toernooi.',
    },
  },

  glossaire: {
    cadence: {
      name: 'Speeltempo',
      definition:
        'De tijd die elke speler heeft. Je schrijft het met twee getallen: **“3 | 2” betekent 3 minuten om te beginnen, plus 2 seconden erbij op je klok voor elke gespeelde zet**. Eén getal, “5 min”, betekent dat je niets terugkrijgt: valt de vlag, dan is de partij verloren, zelfs met een hele dame meer. Het tempo bepaalt ook de categorie, en elke categorie heeft een eigen rating: bullet onder 3 minuten, blitz tot 10, rapid tot 60, klassiek daarboven. Je gaat veel sneller vooruit door langzaam te spelen.',
    },
    increment: {
      name: 'Increment',
      definition:
        'De seconden die je per zet terugkrijgt, het tweede getal van het tempo. Ze hebben één duidelijk doel: niet op tijd verliezen in een gewonnen stelling omdat je net die paar seconden mist voor de logische zetten aan het eind. Met 2 seconden increment krijg je in een partij van dertig zetten onderweg een minuut terug.',
    },
    roque: {
      name: 'Rokade',
      definition:
        'De enige zet die twee stukken tegelijk verplaatst: de koning doet twee stappen naar een toren, die over hem heen springt. Geen van beide mag al bewogen hebben, de velden ertussen moeten leeg zijn, en de koning mag niet schaak staan of over een aangevallen veld gaan. Kort op de koningsvleugel, lang op de damevleugel.',
    },
    'prise-en-passant': {
      name: 'En passant',
      definition:
        'Gaat een pion twee velden vooruit en komt hij naast een vijandelijke pion te staan, dan mag die hem slaan alsof hij maar één veld was opgeschoven. Dat moet **meteen**, op de eerstvolgende zet, anders vervalt het recht. Het is de regel die beginners het vaakst over het hoofd zien.',
    },
    promotion: {
      name: 'Promotie',
      definition:
        'Een pion die de laatste rij bereikt wordt verplicht een dame, toren, loper of paard, naar keuze en ongeacht de al geslagen stukken. Bijna iedereen kiest de dame; het paard is de enige andere keuze die soms nuttig is, omdat alleen dat zetten doet die een dame niet kan.',
    },
    'echec-et-mat': {
      name: 'Schaakmat',
      definition:
        'De koning wordt aangevallen en geen enkele legale zet helpt: hij kan niet vluchten, de aanvaller niet slaan en niets ertussen zetten. De partij stopt meteen. Het is het enige doel van het spel, al het andere is een middel.',
    },
    pat: {
      name: 'Pat',
      definition:
        'Wie aan zet is heeft **geen enkele legale zet**, maar de koning staat niet schaak. De partij is remise, hoe groot het materiaalverschil ook is. De klassieke teleurstelling van een beginner met een dame meer: pat is de reddingsboei van wie verliest.',
    },
    'nulle-par-repetition': {
      name: 'Remise door herhaling',
      definition:
        'Dezelfde stelling, met dezelfde speler aan zet en dezelfde rokaderechten, komt drie keer voor: de partij is remise. Vaak gebeurt dat door eeuwig schaak, als een kant eindeloos schaak geeft omdat die anders zou verliezen.',
    },
    'regle-des-cinquante': {
      name: 'Vijftigzettenregel',
      definition:
        'Vijftig zetten van elke kant zonder slaan en zonder pionzet: de partij is remise. Zo duurt een eindspel dat niemand kan winnen niet eeuwig.',
    },
    'valeur-des-pieces': {
      name: 'Waarde van de stukken',
      definition:
        'De algemene maatstaf: pion 1, paard en loper 3, toren 5, dame 9. De koning heeft geen waarde, want je kunt hem niet ruilen. De getallen zijn een nuttige benadering, geen waarheid: een goed geplaatst paard is vaak meer waard dan een opgesloten toren.',
    },
    'paire-de-fous': {
      name: 'Loperpaar',
      definition:
        'Beide lopers hebben terwijl de tegenstander er maar één heeft. Elke loper ziet één veldkleur; samen bestrijken ze het hele bord. Het voordeel wordt geschat op ongeveer een halve pion, meer in een open stelling.',
    },
    'mauvais-fou': {
      name: 'Slechte loper',
      definition:
        'Een loper waarvan de eigen pionnen op zijn veldkleur staan. Hij kan ze niet goed dekken en er niet langs: een stuk van drie punten dat er nu één waard is. In het eindspel maakt een loper van de verkeerde kleur stellingen met een pion meer remise.',
    },
    qualite: {
      name: 'De kwaliteit',
      definition:
        'Het verschil tussen een toren en een licht stuk, ongeveer twee pionnen. “De kwaliteit winnen” is een toren slaan voor een loper of een paard. “De kwaliteit offeren” doe je expres, in ruil voor een betere stelling.',
    },
    'pion-passe': {
      name: 'Vrijpion',
      definition:
        'Een pion die geen vijandelijke pion meer kan tegenhouden: niet op zijn lijn en niet op de twee ernaast. Hij dreigt te promoveren, dus de tegenstander moet hem bewaken. In het eindspel is hij vaak het enige dat beslist.',
    },
    'pions-doubles': {
      name: 'Dubbelpionnen',
      definition:
        'Twee pionnen van dezelfde kant op dezelfde lijn, het gevolg van slaan. Ze kunnen elkaar niet dekken en komen slecht vooruit. Het gebrek is echt maar zelden beslissend: de open lijn die erbij hoort maakt het vaak goed.',
    },
    'pion-isole': {
      name: 'Geïsoleerde pion',
      definition:
        'Een pion zonder buur op de lijnen ernaast: geen pion zal hem ooit kunnen dekken. Een zwakte in het eindspel, maar de ruimte en velden die hij in het middenspel geeft maken hem een wapen voor wie kan aanvallen.',
    },
    ouverture: {
      name: 'Opening',
      definition:
        'De eerste tien tot vijftien zetten, waarin je eerder drie principes toepast dan rekent: het centrum bezetten, je stukken ontwikkelen, je koning veilig zetten. Openingen hebben namen omdat ze al eeuwen worden bestudeerd.',
    },
    developpement: {
      name: 'Ontwikkeling',
      definition:
        'Je stukken van hun beginvelden naar velden brengen waar ze iets doen. Een stuk dat achterblijft telt niet, ook al staat het op het bord. Tijd verliezen in de opening is met drie stukken tegen vijf spelen.',
    },
    'milieu-de-partie': {
      name: 'Middenspel',
      definition:
        'De fase waarin de theorie ophoudt en je zelf plannen moet vinden. Hier gebeurt bijna alle tactiek, en hier heeft een beginner het meeste aan puzzels.',
    },
    finale: {
      name: 'Eindspel',
      definition:
        'Er zijn nog weinig stukken, en de koning is geen doelwit meer maar een sterk stuk dat je naar het centrum brengt. De regels van het middenspel draaien om: precisie vervangt initiatief.',
    },
    transposition: {
      name: 'Zetverwisseling',
      definition:
        'Een bekende stelling bereiken via een andere zetvolgorde dan gewoonlijk. Daarom herken je een opening aan de bereikte stelling, nooit aan de volgorde van de zetten.',
    },
    evaluation: {
      name: 'Evaluatie',
      definition:
        'Het cijfer van de engine, geteld in pionnen: +1.0 betekent “wit heeft het equivalent van een pion meer”. Positief is goed voor wit, negatief voor zwart. “M3” kondigt mat in drie aan. Onder een halve pion betekent het verschil niets.',
    },
    centipion: {
      name: 'Centipion',
      definition:
        'Een honderdste pion, de interne eenheid van engines. Een “gemiddeld verlies van 40 centipionnen” betekent dat elke zet gemiddeld vier tiende pion kostte vergeleken met de beste.',
    },
    precision: {
      name: 'Precisie',
      definition:
        'Een percentage dat een partij samenvat: hoe dicht de zetten bij de beste lagen. Het wordt berekend op winstkansen, niet op de ruwe evaluatie: een pion verliezen in een gewonnen stelling telt niet even zwaar als in een gelijke.',
    },
    elo: {
      name: 'Elo',
      definition:
        'De rating van spelers. Winnen van een sterkere levert veel op, verliezen van een zwakkere kost evenveel. Een beginner zit rond 400 tot 800, een clubspeler rond 1600, een grootmeester boven 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Een fijnere versie van Elo, die ook de **onzekerheid** over je niveau bijhoudt. Na lange afwezigheid beweegt de rating sneller: het systeem weet dat het je minder goed kent. Deze wordt hier gebruikt.',
    },
    zugzwang: {
      name: 'Zetdwang',
      definition:
        'Een situatie waarin je moet zetten terwijl elke zet je stelling slechter maakt: je beurt overslaan zou beter zijn, maar dat verbieden de regels. Komt veel voor in het eindspel en is vaak juist het middel om te winnen.',
    },
    initiative: {
      name: 'Initiatief',
      definition:
        'Het spel leiden: de tegenstander dwingen op jouw dreigingen te antwoorden in plaats van eigen dreigingen op te bouwen. Je telt het niet in materiaal, maar het wordt vaak materiaal.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Een zet, gezien als tijdseenheid. “Een tempo winnen” is je eigen spel vooruithelpen en de tegenstander dwingen tot een zet die het zijne niet vooruithelpt, bijvoorbeeld door een stuk aan te vallen terwijl je er zelf een ontwikkelt.',
    },
  },

  paliers: {
    regles: {
      nom: 'Een hele partij uitspelen',
      promesse:
        'Je weet hoe de stukken gaan. Wat je partijen kost is nog geen strategie: het is een vergeten regel of een gewonnen partij die je niet kunt afmaken.',
      leviers: {
        'les-trois-regles': {
          titre: 'De drie regels die iedereen vergeet',
          pourquoi:
            'Rokade, en passant en promotie beslissen op dit niveau meer partijen dan al het andere samen. Wie en passant slaan voor ongeldig houdt, verliest een pion en denkt dat de ander valsspeelt.',
        },
        'mater-avec-roi': {
          titre: 'Mat met koning en toren',
          pourquoi:
            "Het eindspel dat je het vaakst bereikt zonder het te kunnen winnen. Remise door de vijftigzettenregel met zo'n voorsprong: het gebeurt, en tien minuten voorkomen het.",
        },
        'mater-avec-la': {
          titre: 'Mat met de dame zonder pat',
          pourquoi:
            'Pat is de klassieke teleurstelling met een dame meer. Er is één methode die het voorkomt, altijd dezelfde.',
        },
        'combien-vaut-chaque': {
          titre: 'Wat elk stuk waard is',
          pourquoi:
            'Een toren tegen een paard ruilen „omdat het een ruil is” kost twee pionnen. De schaal raad je niet, je leert hem één keer.',
        },
        'reconnaitre-un-mat': {
          titre: 'Mat in één herkennen',
          pourquoi:
            'Voor je een plan zoekt, moet je het mat zien als het er staat. Het is ook het snelst te oefenen: vijftig stellingen en je oog doet het vanzelf.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Geen stukken meer weggeven',
      promesse:
        'Je komt een partij door en kunt matzetten. Wat nu de meeste punten kost is niets subtiels: een stuk op een aangevallen veld, en de partij kantelt.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Zien wat er hangt',
          pourquoi:
            'Op dit niveau beslist meestal een ongedekt stuk, geen combinatie. Het is de ene reflex die honderden ratingpunten waard is.',
        },
        'la-fourchette-de': {
          titre: 'De paardvork',
          pourquoi:
            'De zetten van het paard zien beginners het slechtst, en het straft het hardst. Een vork beslist hier één op de drie partijen.',
        },
        'les-quatre-mats': {
          titre: 'De vier matbeelden waar je in loopt',
          pourquoi:
            'Herdersmat, narrenmat, Légal, Shilling: je krijgt ze allemaal in je eerste tien partijen zonder te snappen wat er gebeurde. Ken je ze, dan pareer je ze zonder nadenken.',
        },
        'le-mat-du': {
          titre: 'Mat achter de paaltjes',
          pourquoi:
            'Drie pionnen voor de gerokeerde koning en een toren die op de laatste rij komt. Het meest voorkomende matbeeld op elk niveau.',
        },
        'les-trois-principes': {
          titre: 'De drie openingsprincipes',
          pourquoi:
            'Geen theorie: een pion in het centrum, de stukken eruit, de koning veilig. Drie ideeën zijn genoeg om op zet tien nooit meer verloren te staan.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Zien wat je tegenstander voorbereidt',
      promesse:
        'Je geeft geen stukken meer weg. Wat je nu remt: je kijkt naar je eigen zetten en niet naar de zijne. De duurste tactiek is die je niet zag aankomen.',
      leviers: {
        'le-clouage': {
          titre: 'De penning',
          pourquoi:
            'Een stuk voor de koning kan niet meer weg, en iedereen mag het aanvallen. Rond 1000 punten is dit het motief dat je het vaakst ondergaat zonder het te benoemen.',
        },
        'l-attaque-a': {
          titre: 'De aftrekaanval',
          pourquoi:
            'Een zet die de lijn van een ander stuk opent: twee dreigingen in één. Niet te pareren als je het nooit gezien hebt.',
        },
        'le-memo-avant': {
          titre: 'De checklist voor elke zet',
          pourquoi:
            'Vier vragen, tien seconden: wat is er veranderd, wat valt hij aan, wat laat ik hangen, klopt mijn zet. Het meetbare verschil tussen 1000 en 1300.',
        },
        'le-mat-en': {
          titre: 'Mat in twee',
          pourquoi:
            'Twee gedwongen zetten vooruit. De oefening leert je rekenen, en helpt ook in stellingen zonder mat.',
        },
        'les-quatre-erreurs': {
          titre: 'De vier klassieke openingsfouten',
          pourquoi:
            'De dame te vroeg, twee keer hetzelfde stuk, randpionnen schuiven, de rokade vergeten. Elke gewoonte kost een tempo per partij.',
        },
      },
    },
    'un-plan': {
      nom: 'Spelen met een plan',
      promesse:
        'Je ziet de tactiek aan beide kanten. Het probleem zit elders: valt er niets te slaan, dan weet je niet wat te doen en wacht je op een fout.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Open lijnen',
          pourquoi:
            'De eerste vraag in een rustig middenspel: waar gaan mijn torens heen? Het antwoord is bijna altijd hetzelfde en staat in de pionnenstructuur.',
        },
        'l-avant-poste': {
          titre: 'De voorpost',
          pourquoi:
            'Een paard op een veld dat geen pion kan aanvallen is meer waard dan een slecht staande toren. Het eerste positionele idee dat partijen echt verandert.',
        },
        'les-enjeux-de': {
          titre: 'Wat je opening wil',
          pourquoi:
            'Tien zetten theorie helpen niet als je op de elfde niet weet wat je zoekt. Het plan past in drie zinnen per opening.',
        },
        'eliminer-le-defenseur': {
          titre: 'De verdediger uitschakelen',
          pourquoi:
            'Tactiek in dienst van een plan: je haalt het stuk weg dat alles bijeenhoudt, en de stelling stort vanzelf in.',
        },
        'la-securite-du': {
          titre: 'Koningsveiligheid aan beide kanten',
          pourquoi:
            'Weten wanneer je de vijandelijke koning aanvalt en wanneer de jouwe gevaar loopt. Te vroege aanvallen kosten meer dan gemiste.',
        },
      },
    },
    technique: {
      nom: 'Verzilveren en standhouden',
      promesse:
        'Je speelt met plannen en laat je niet meer verrassen. Wat ontbreekt is techniek: gewonnen stellingen die remise worden en eindspelen op gevoel.',
      leviers: {
        'l-opposition': {
          titre: 'De oppositie',
          pourquoi:
            'Zonder dit idee win of houd je geen pionneneindspel. Je leert het in één les en het dient je leven lang.',
        },
        'la-regle-du': {
          titre: 'De kwadraatregel',
          pourquoi:
            'In één blik weten of de koning de pion inhaalt. Het vervangt een berekening van zes zetten en is nooit fout.',
        },
        'les-finales-objectif': {
          titre: 'Eindspelen met een doel',
          pourquoi:
            '3568 geordende stellingen met het doel erbij (winnen of remise houden) en een computer die zo goed mogelijk verdedigt. De nuttigste training op dit niveau.',
        },
        'le-sacrifice-qui': {
          titre: 'Het berekenbare offer',
          pourquoi:
            'Rond 1600 mis je minder offers dan je er slechte speelt. De oefening leert je controleren voor je geeft.',
        },
        'le-roi-devient': {
          titre: 'De koning wordt een stuk',
          pourquoi:
            'In het eindspel valt de koning aan. Wie hier blijft steken, verstopt hem uit gewoonte en verliest elke zet tempo.',
        },
      },
    },
    prophylaxie: {
      nom: 'Voorkomen voor je oprukt',
      promesse:
        'Je hebt techniek en plannen. Wat je nog van 2200 scheidt: tegen de ideeën van de ander spelen, niet alleen voor de jouwe, en nooit meer een gewonnen partij verliezen.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Röntgenaanvallen',
          pourquoi:
            'Motieven die ook op hoog niveau duur blijven, omdat ze dwars door stukken heen werken en in tijdnood slecht gecontroleerd worden.',
        },
        'le-zugzwang': {
          titre: 'Zetdwang',
          pourquoi:
            'In veel eindspelen de enige weg naar winst: de ander moet zetten en elke zet maakt het erger. Je bereidt het voor, je vindt het niet.',
        },
        'relire-ses-propres': {
          titre: 'Je eigen partijen nalezen',
          pourquoi:
            'Algemene lessen brengen hier weinig: wat overblijft is persoonlijk en staat maar op één plek, in je eigen partijen.',
        },
        'les-positions-ou': {
          titre: 'Stellingen waarin alles gedekt is',
          pourquoi:
            'Het positionele offer en de aanval op lange termijn: wat overblijft als er geen tactiek is. Daar haal je de punten boven 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Niets laten hangen',
      consigne:
        'Loop voor elke zet je stukken langs: welke worden aangevallen, en waardoor. Je speelt pas als je het antwoord hebt.',
      aRegarder:
        'Telkens als het commentaar een hangend stuk noemt, van jou of van je tegenstander, laat het thema zich zien.',
    },
    fourchettes: {
      nom: 'Vorken',
      consigne:
        'Zoek velden waar een paard twee stukken tegelijk zou raken, van jou of van je tegenstander. Dames en pionnen geven ook vorken.',
      aRegarder: 'Let op paren stukken op velden van dezelfde kleur, een paardsprong uit elkaar.',
    },
    clouages: {
      nom: 'Penningen en röntgenaanvallen',
      consigne:
        'Zet je zware stukken op één lijn met die van je tegenstander, en zet de jouwe niet voor je koning of dame.',
      aRegarder:
        'De diagonalen en lijnen waar de vijandelijke koning en dame staan: daar ontstaan penningen.',
    },
    couloir: {
      nom: 'De onderste rij',
      consigne:
        'Houd beide onderste rijen in de gaten: die van je tegenstander om binnen te komen, de jouwe om niet opgesloten te raken. Geef je koning vroeg een luchtgaatje.',
      aRegarder: 'Vraag je na elke ruil van zware stukken af wie de achtste rij beheerst.',
    },
    developpement: {
      nom: 'Alle stukken ontwikkelen',
      consigne:
        'Een pion in het centrum, dan elke zet een nieuw stuk tot alles buiten staat en de koning veilig is. Geen stuk twee keer.',
      aRegarder:
        'Tel op zet tien je ontwikkelde stukken. Acht is uitstekend; bij vier is dit ook het thema van de volgende sessie.',
    },
    colonnes: {
      nom: 'Open lijnen',
      consigne:
        'Zoek de lijn zonder pionnen en zet er een toren op. Dan de tweede erachter, en dring binnen op de zevende rij.',
      aRegarder:
        'De pionnenstructuur: de open lijn staat er al in getekend, er valt niets te berekenen.',
    },
    'avant-poste': {
      nom: 'De voorpost',
      consigne:
        'Zoek een vooruitgeschoven veld dat geen vijandelijke pion kan aanvallen en zet er een paard neer. Dat blijft er tot het eind.',
      aRegarder:
        'De velden voor de achtergebleven pionnen, en die welke de vijandelijke structuur voorgoed heeft opgegeven.',
    },
    'roi-expose': {
      nom: 'De koning aanvallen',
      consigne:
        'Tel voor de aanval de aanvallers en de verdedigers. Drie tegen twee is genoeg; twee tegen drie werkt nooit.',
      aRegarder:
        'De pionnenbeschutting: zodra er een veld voor de koning opengaat, is het thema daar.',
    },
    'pion-passe': {
      nom: 'De vrijpion',
      consigne:
        'Maak een vrijpion waar je de meerderheid hebt, schuif hem op en zet je toren erachter. Blokkeer die van je tegenstander met een paard.',
      aRegarder:
        'Zodra de dames van het bord zijn, tel je de pionnen op elke vleugel: de meerderheid zegt waar je speelt.',
    },
    'deux-faiblesses': {
      nom: 'Het principe van de twee zwaktes',
      consigne:
        'Leg een eerste zwakte vast en open dan een tweede front aan de andere kant. De verdediging kan ze niet allebei dekken.',
      aRegarder:
        'Geïsoleerde, dubbele en achtergebleven pionnen aan beide kanten: dat zijn de zwaktes die je vastlegt.',
    },
  },

  positions: {
    roque: {
      legende:
        'Wit rokeert kort: de koning gaat van e1 naar g1, en de toren van h1 springt over hem heen naar f1. Eén zet, twee stukken.',
    },
    'prise-en-passant': {
      legende:
        'De zwarte pion is net twee velden opgeschoven om langs de witte pion te glippen. De witte pion slaat hem toch en komt op het overgeslagen veld, alsof hij er maar één was gegaan.',
    },
    promotion: {
      legende:
        'De pion bereikt de laatste rij en verandert. Bijna altijd in een dame, maar de keuze is vrij, en soms wint alleen het paard.',
    },
    'echec-et-mat': {
      legende:
        'Mat op de onderste rij: de zwarte koning zit opgesloten achter zijn eigen pionnen, de toren komt op de achtste rij, en er is geen vlucht, geen blokkade en geen slag.',
    },
    pat: {
      legende:
        'Zwart moet zetten en heeft geen enkele legale zet, en toch staat de koning niet schaak. De partij is remise: de witte dame heeft zichzelf de winst ontnomen.',
    },
    'pion-passe': {
      legende:
        'Geen zwarte pion kan hem nog tegenhouden: niet ervoor, niet op de lijnen ernaast. Zijn weg naar promotie is vrij, en dat maakt hem in het eindspel zo waardevol.',
    },
    'pions-doubles': {
      legende:
        'Twee pionnen op dezelfde lijn: de achterste zal de voorste nooit dekken, en ze schuiven achter elkaar op. De gewone prijs van slaan naar het centrum.',
    },
    'pion-isole': {
      legende:
        'Geen eigen pion op de lijnen ernaast: niemand zal hem ooit kunnen dekken. Een stuk moet het doen, en een stuk dat verdedigt doet niets anders.',
    },
    'mauvais-fou': {
      legende:
        'De loper gaat over de witte velden, en zijn eigen pionnen staan op de witte velden voor hem. Hij kijkt door zijn eigen tralies: het halve bord is door zijn eigen kamp afgesloten.',
    },
    zugzwang: {
      legende:
        'Zwart is niet verloren door de stelling maar door de zetplicht: elke koningszet laat de witte pion door. Mogen passen zou de redding zijn.',
    },
    'paire-de-fous': {
      legende:
        'Een loper op de witte velden, een op de zwarte: samen ontgaat ze geen veld. Daarom zijn ze in een open stelling meer waard dan een loper en een paard.',
    },
    fork: {
      legende:
        'Eén stuk, twee doelen tegelijk: het paard geeft de koning schaak en valt de toren aan. De koning moet reageren, en op de volgende zet valt de toren.',
    },
    pin: {
      legende:
        'Het paard kan niet meer bewegen: het zou zijn eigen koning blootgeven. Het blijft ongedekt staan, en je kunt het rustig aanvallen.',
    },
    skewer: {
      legende:
        'De omgekeerde penning: het waardevolle stuk staat vooraan, het moet uit het schaak, en wat het erachter afschermde wordt geslagen.',
    },
    discoveredAttack: {
      legende:
        'Het paard stapt opzij en maakt de toren vrij, die schaak geeft. Meteen valt het de dame aan: het schaak moet worden beantwoord, en niemand redt de dame.',
    },
    doubleCheck: {
      legende:
        'Twee stukken geven tegelijk schaak. Slaan of ertussen zetten beantwoordt ze niet allebei: de koning moet bewegen, koste wat het kost.',
    },
    smotheredMate: {
      legende:
        'De koning zit opgesloten tussen zijn eigen stukken, en het paard, het enige dat springt, zet hem in zijn hoek mat. Niets kan het paard slaan.',
    },
    backRankMate: {
      legende:
        'De drie pionnen hebben nooit bewogen en de koning heeft geen vluchtluik: de toren komt op de rij en de partij is uit. Het is het meest voorkomende mat onder beginners.',
    },
    mateIn1: {
      legende:
        'Eén zet, en het is voorbij. Mat in één zoeken is de oefening waarmee je het snelst de velden leert zien die de vijandelijke koning niet heeft.',
    },
    removingTheDefender: {
      legende:
        'De zwarte toren hield de onderste rij: je ruilt hem, het paard slaat terug en verlaat het veld dat ertoe deed, en de tweede toren komt binnen. Je valt niet het doel aan, maar wat het bewaakt.',
    },
    hangingPiece: {
      legende:
        'De loper valt het paard aan en niemand dekt het: het wordt gratis geslagen. Dit is het eerste motief om naar te zoeken, elke zet, aan beide kanten.',
    },
    xRayAttack: {
      legende:
        'De twee torens kijken elkaar over de lijn aan: wat ertussen komt wordt van twee kanten aangevallen, en de aanval gaat “door” het stuk heen.',
    },
    underPromotion: {
      legende:
        'Promoveren tot paard in plaats van dame: hier geeft alleen het paard schaak. Zeldzaam, maar juist voor zulke gevallen laat de regel de keuze vrij.',
    },
    opposition: {
      legende:
        'De koningen staan tegenover elkaar met één veld ertussen, en zwart is aan zet: die moet wijken, en de witte koning rukt op. De oppositie heeft wie niet aan zet is.',
    },
    fianchetto: {
      legende:
        'De loper staat op de lange diagonaal, achter zijn pion die één veld is opgeschoven. Daar beheerst hij de langste lijn van het bord en blijft hij bij de gerokeerde koning.',
    },
    outpost: {
      legende:
        'Een paard in het vijandelijke kamp, gedekt door een pion, dat geen pion kan verjagen. Daar is het veel meer waard dan een slecht geplaatste toren.',
    },
    openFile: {
      legende:
        'Geen pion meer op de lijn: de toren kijkt van het ene eind naar het andere. Daar horen torens, en vaak is het de weg naar het vijandelijke kamp.',
    },
    seventhRank: {
      legende:
        'De toren staat op de rij van de vijandelijke pionnen: hij valt ze allemaal tegelijk aan en sluit de koning op de onderste rij op. Een toren op de zevende is vaak een pion waard.',
    },
    protectedPassedPawn: {
      legende:
        'Een vrijpion gedekt door een andere pion: de vijandelijke koning kan hem niet slaan en ook niet loslaten. Het is het beslissendste voordeel in pionneneindspelen.',
    },
    rookBehindPasser: {
      legende:
        'De toren duwt zijn pion van achteren: hij krijgt meer bereik naarmate de pion oprukt, terwijl de vijandelijke toren het verliest. De regel van Tarrasch, en hij klopt.',
    },
    backwardPawn: {
      legende:
        'De pion op c3 is achter zijn buren gebleven en kan niet oprukken zonder verloren te gaan: geen eigen pion zal hem ooit dekken. Het veld ervoor is een cadeau gegeven voorpost.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Schaakmat',
      texte:
        'De koning wordt aangevallen en geen enkele legale zet helpt: hij kan niet vluchten, de aanvaller niet slaan en niets ertussen zetten. De partij stopt meteen.',
      terme: 'Schaakmat',
    },
    stalemate: {
      titre: 'Pat',
      texte:
        'Wie aan zet is heeft **geen enkele legale zet**, maar de koning staat niet schaak: de partij is remise, hoe groot het materiaalverschil ook is. In je statistieken is dit de regel om in de gaten te houden: pat is bijna altijd een winst die aan het eind wegglipt, omdat de vijandelijke koning geen veld overhield.',
      terme: 'Pat',
    },
    resigned: {
      titre: 'Opgegeven',
      texte:
        'Een speler vond de partij verloren en stopte voor het mat. Het is het meest voorkomende einde tussen ervaren spelers: in een hopeloze stelling leert niemand iets van de laatste twintig zetten. **Te vroeg opgeven is daarentegen een dure gewoonte**: veel “verloren” stellingen zijn nog te redden tegen iemand van je eigen niveau.',
    },
    timeout: {
      titre: 'Tijd op',
      texte:
        'De vlag is gevallen. De partij is verloren, zelfs met een hele dame meer, tenzij de tegenstander niet genoeg over heeft om mat te geven, dan is het remise. **Veel verliespartijen op tijd in dezelfde kolom betekenen een te kort speeltempo voor jouw manier van spelen**, geen gebrek aan snelheid: tijd win je niet door sneller te spelen, maar door minder te aarzelen.',
      terme: 'Speeltempo',
    },
    draw: {
      titre: 'Remise',
      texte:
        'Niemand wint: overeenkomst tussen de spelers, drie keer dezelfde stelling, vijftig zetten zonder slaan en zonder pionzet, of te weinig materiaal om mat te geven. Elke kant krijgt een half punt.',
      terme: 'Remise door herhaling',
    },
    abandoned: {
      titre: 'Tegenstander vertrokken',
      texte:
        'Een speler verliet de partij zonder die af te maken, en de wachttijd liep af. De uitslag volgt de stelling en de spelregels: **het is dus niet altijd winst**, en daarom telt deze regel partijen en winstpartijen apart.',
    },
    aborted: {
      titre: 'Afgebroken',
      texte:
        'De partij stopte voordat ze echt begonnen was: te weinig zetten om mee te tellen. Ze raakt rating noch score en staat hier alleen ter informatie.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Minder dan 30 seconden voor de hele partij. Het is meer een behendigheidsspel dan schaken: je speelt op herkende patronen en op gevoel in je hand, nooit op berekening.',
      terme: 'Speeltempo',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Minder dan 3 minuten per speler. Je rekent niet meer, je herkent: dit tempo beloont het oefenen met puzzels het meest, en is het slechtste om een opening te leren.',
      terme: 'Speeltempo',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        '3 tot 10 minuten per speler. Genoeg voor een plan, te weinig om het te controleren. Het is online het meest gespeelde tempo, en dat waar het verschil tussen wat je weet en wat je speelt het grootst is.',
      terme: 'Speeltempo',
    },
    rapid: {
      titre: 'Rapid',
      texte:
        '10 tot 60 minuten per speler. Het eerste tempo waarin je tijd hebt om een variant tot het eind door te rekenen. **Hierin ga je het snelst vooruit**: één partij bevat meer doordachte beslissingen dan tien bulletpartijen.',
      terme: 'Speeltempo',
    },
    classical: {
      titre: 'Klassiek',
      texte:
        'Meer dan een uur per speler. Het tempo van toernooien aan het bord: je speelt weinig partijen, maar elke partij wordt daarna regel voor regel geanalyseerd.',
      terme: 'Speeltempo',
    },
    correspondence: {
      titre: 'Correspondentie',
      texte:
        'Eén tot veertien dagen per zet. Je speelt tussen de bedrijven door, en je mag de stukken verschuiven om te kijken: deze vorm leert je eindspelen het best.',
      terme: 'Speeltempo',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Sober en eigentijds.',
    },
    'pieces-rhos': {
      note: 'Vlakke kleuren, publiek domein.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Wat veranderde de laatste zet van de ander?',
      comment:
        'Een vrij veld, een open lijn, een stuk dat nu aanvalt wat het eerst niet aanviel. Een zet doet altijd iets, ook een slechte.',
    },
    'qu-est-ce-qu': {
      question: 'Wat wordt er aangevallen?',
      comment:
        'Ga je stukken langs: welke staan aangevallen, welke gedekt, en waardoor. Een stuk dat twee keer aangevallen en één keer gedekt is, gaat verloren.',
    },
    'qu-est-ce-que-mon': {
      question: 'Wat laat mijn zet ongedekt?',
      comment:
        'Het stuk dat je verzet dekt niet meer wat het dekte, en het nieuwe veld kan aangevallen zijn. Deze fout kost onder 1200 de meeste punten.',
    },
    's-il-joue-le': {
      question: 'Houdt het stand tegen de vervelendste zet?',
      comment:
        'Eén zet om te bekijken: de agressiefste die er is. Een schaak, een slagzet, een matdreiging. Houdt het daartegen stand, dan houdt het.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Bezet het centrum met een pion.',
      pourquoi:
        'Een pion in het centrum wint ruimte, opent lijnen voor je stukken en geeft ze twee keer zoveel velden als een pion aan de rand.',
      sauf: 'De openingen die het van een afstand controleren (Koningsindisch, Siciliaans) geven het expres op om er daarna op in te slaan.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Breng de paarden eerder in het spel dan de lopers.',
      pourquoi:
        'Een paard heeft in de meeste openingen maar één goed veld, een loper drie of vier. Je speelt eerst wat je weet en bewaart de keuze voor later.',
      sauf: 'De systemen waarin de loper eerst komt zijn daar juist voor gebouwd: Londen, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Verzet hetzelfde stuk niet twee keer zonder reden.',
      pourquoi:
        'Elke verloren zet is een weggegeven zet. Acht stukken ontwikkelen in acht zetten betekent dat je het middenspel haalt met een heel leger.',
      sauf: 'Valt een zet van de tegenstander dat stuk aan en is terugtrekken het minste kwaad, trek het dan terug.',
    },
    'roque-tot-et-du': {
      regle: 'Rokeer vroeg, en aan de goede kant.',
      pourquoi:
        'Een koning in het centrum is het doelwit van elke lijn die opengaat. Rokeren zet in één zet de koning veilig en de toren aan het werk.',
      sauf: 'Heeft de tegenstander al aan de andere kant gerokeerd en is de pionnenrace begonnen, dan kan de koning in het centrum blijven om geen doelwit te bieden.',
    },
    'ne-sors-pas-la': {
      regle: 'Breng de dame niet te vroeg naar buiten.',
      pourquoi:
        'Ze is negen punten waard: alles wat haar aanvalt wint een tempo. Een dame die op zet drie komt, is de volgende tien op de vlucht.',
      sauf: 'Een paar openingen brengen haar meteen en nemen dat voor lief: het Scandinavisch bijvoorbeeld, waar ze zich met een plan op a5 nestelt.',
    },
    'ne-pousse-pas-les': {
      regle: 'Speel de vleugelpionnen niet op voordat je ontwikkeld bent.',
      pourquoi:
        'Een pion die opschuift komt niet terug, en laat velden achter die niemand meer dekt.',
      sauf: 'Duidelijke winst aan tijd of ruimte (h3 tegen een penning, a4 om de tegenstander af te remmen) is de zet waard.',
    },
    'connecte-tes-tours': {
      regle: 'Verbind je torens.',
      pourquoi:
        'Staat er niets meer tussen, dan is de ontwikkeling klaar: het teken dat je op winst kunt gaan spelen.',
      sauf: 'Niets, of bijna niets. Het is het betrouwbaarste principe van de lijst.',
    },
    'ne-cherche-pas-le': {
      regle: 'Ga niet op zoek naar mat in vier.',
      pourquoi:
        'Het herdersmat en zijn neven verliezen tegen iedereen die ze kent, en het kost je drie tempo’s ontwikkeling.',
      sauf: 'Je moet ze wel kennen om ze te pareren: daar is het hoofdstuk “De openingsmatten” voor.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Verbeter je slechtste stuk.',
      pourquoi:
        'Dient zich geen plan aan, dan levert de vraag “welk stuk van mij werkt het minst?” er altijd een op.',
      sauf: 'Is er een tactiek, dan gaat die voor: een plan weegt niet op tegen een gewonnen stuk dat blijft liggen.',
    },
    'les-tours-vont-sur': {
      regle: 'Torens horen op open lijnen.',
      pourquoi:
        'Een toren is zijn vijf punten alleen waard als hij ver kijkt. Op een gesloten lijn staart hij naar zijn eigen pion.',
      sauf: 'Een halfopen lijn met een zwakke pion van de tegenstander is beter dan een open lijn die nergens heen leidt.',
    },
    'attaque-du-cote-ou': {
      regle: 'Val aan op de kant waar je meer ruimte hebt.',
      pourquoi:
        'Ruimte tel je in opgespeelde pionnen. Aanvallen waar je krap staat is aanvallen met twee stukken tegen vier.',
      sauf: 'Een onbeschermde vijandelijke koning rechtvaardigt overal een aanval, zelfs één tegen drie.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Zet eerst het centrum vast voordat je op de vleugel aanvalt.',
      pourquoi:
        'Een vleugelaanval wordt weerlegd met een zet in het centrum: de lijnen gaan open waar jouw koning staat, en de aanval komt niet meer op tijd.',
      sauf: 'Bij tegengestelde rokades is de race begonnen en vervangt het tellen van tempo’s het principe.',
    },
    'n-echange-pas-sans': {
      regle: 'Ruil niet zonder te weten wat de ruil je overlaat.',
      pourquoi:
        'Elke ruil vereenvoudigt, en vereenvoudigen helpt wie materiaal voor staat. Is dat de ander, dan kost het jou.',
      sauf: 'Het stuk ruilen dat je koning aanvalt is bijna altijd goed, ook als je slechter staat.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Twee zwaktes zijn beter dan één.',
      pourquoi:
        'Een stelling valt bijna nooit om één zwak punt: maak er een tweede aan de andere kant, en de verdediging kan ze niet meer allebei dekken.',
      sauf: 'Is de eerste zwakte genoeg om nu materiaal te winnen, ga dan niet op zoek naar de tweede.',
    },
    'regarde-le-coup-le': {
      regle: 'Kijk naar de gemeenste zet voordat je je eigen zet speelt.',
      pourquoi:
        'Dit is de korte versie van de checklist. Eén bekeken zet, de agressiefste van de tegenstander, sluit bijna elke blunder uit.',
      sauf: 'Niets. Hier is geen uitzondering op.',
    },
    'quand-tu-as-gagne': {
      regle: 'Heb je materiaal gewonnen, vereenvoudig dan.',
      pourquoi:
        'Een extra stuk op een leeg bord beslist de partij; hetzelfde stuk ben je in een ingewikkelde stelling in één zet kwijt.',
      sauf: 'Vereenvoudig niet naar een eindspel dat van nature remise is: loper van de verkeerde kleur, losse randpion.',
    },
    'active-ton-roi': {
      regle: 'Activeer je koning.',
      pourquoi:
        'Zonder dames wordt de koning een sterk en vrij stuk. Wie hem achteraan houdt, speelt met een stuk minder.',
      sauf: 'Zolang er dames of twee torens per kant over zijn, is de koning een doelwit.',
    },
    'la-tour-se-place': {
      regle: 'De toren hoort achter de vrijpion.',
      pourquoi:
        'Erachter wint de toren ruimte naarmate de pion oprukt, of die nu van jou is of van de ander. Ervoor wordt hij teruggeduwd.',
      sauf: 'Op de zevende rij doet een toren die pionnen eet het vaak beter dan de regel.',
    },
    'cree-un-pion-passe': {
      regle: 'Maak een vrijpion op de kant waar je de meerderheid hebt.',
      pourquoi:
        'Twee pionnen tegen één leveren gedwongen een vrijpion op. Het is het meest mechanische plan van het hele eindspel.',
      sauf: 'Ligt je meerderheid aan de kant van de vijandelijke koning, dan krijg je alleen een vrijpion die hij meteen tegenhoudt.',
    },
    'prends-l-opposition': {
      regle: 'Neem de oppositie.',
      pourquoi:
        'In pionneneindspelen wint wie de ander dwingt te wijken. Aan de oppositie zie je dat van tevoren.',
      sauf: 'Stellingen met meer pionnen worden eerst beslist door tempo’s te tellen; de oppositie regelt alleen de eenvoudige gevallen.',
    },
    'compte-avant-de-courir': {
      regle: 'Tel voordat je gaat rennen.',
      pourquoi:
        'De kwadraatregel, of twee kolommen rekenwerk: in vijf seconden weet je of de koning de pion inhaalt. Dat is betrouwbaarder dan elk gevoel.',
      sauf: 'Pionnen die elkaar in de weg staan breken het kwadraat: dan moet je echt rekenen.',
    },
    'ne-te-precipite-pas': {
      regle: 'Haast je niet.',
      pourquoi:
        'Een gewonnen eindspel win je door je stelling zet voor zet te verbeteren. Haast is de belangrijkste oorzaak van remises in gewonnen stellingen.',
      sauf: 'De vijftigzettenregel bestaat: beweegt er niets, dan moet er uiteindelijk een pion op.',
    },
    'cherche-le-pat-quand': {
      regle: 'Zoek het pat als je verliest.',
      pourquoi:
        'Het is de reddingsboei van wie achter staat, en hij werkt des te beter als de ander denkt al gewonnen te hebben.',
      sauf: 'Speel niet op pat ten koste van een stelling die nog te houden is: je ruilt geen waarschijnlijke remise voor een wonder.',
    },
    'echange-les-pieces-pas': {
      regle: 'Ruil stukken, geen pionnen.',
      pourquoi:
        'Met een pion meer brengt elk geruild stuk je dichter bij de winst, en elke geruilde pion er verder vandaan.',
      sauf: 'Precies omgekeerd als je een pion achter staat: ruil pionnen en houd de stukken.',
    },
    'un-cavalier-veut-un': {
      regle: 'Een paard wil een voorpost.',
      pourquoi:
        'Een vooruitgeschoven veld dat geen pion kan aanvallen, gedekt door een van de jouwe: het paard dat zich daar nestelt gaat niet meer weg.',
      sauf: 'Een voorpost die op niets belangrijks uitkijkt is gewoon een mooi veld.',
    },
    'un-fou-veut-des': {
      regle: 'Een loper wil open diagonalen.',
      pourquoi:
        'Hem neerzetten kost niets, hem bevrijden alles: je verzet de pionnen, niet de loper.',
      sauf: 'Een loper mag achter zijn pionnen blijven om ze te steunen, tot de stelling opengaat.',
    },
    'la-paire-de-fous': {
      regle: 'Het loperpaar houdt van open stellingen.',
      pourquoi:
        'Samen bestrijken ze beide veldkleuren: het voordeel is ongeveer een halve pion waard, en hoe opener de stelling, hoe meer het telt.',
      sauf: 'In een geblokkeerde stelling is een goed paard meer waard dan twee lopers die niets zien.',
    },
    'ne-cree-pas-de': {
      regle: 'Maak geen pionzwakte zonder compensatie.',
      pourquoi:
        'Een geïsoleerde pion, dubbelpion of achtergebleven pion is een blijvend doelwit: hij beweegt niet meer en moet bewaakt worden.',
      sauf: 'De geïsoleerde pion geeft ruimte en velden in het middenspel. Het is een eindspelgebrek dat je met activiteit betaalt.',
    },
    'les-cases-faibles-se': {
      regle: 'Zwakke velden zijn om te nemen, niet om te betreuren.',
      pourquoi:
        'Een veld dat geen vijandelijke pion meer dekt bezet je met een stuk, je staart er niet naar.',
      sauf: 'Zet je je enige actieve stuk op een zwak veld, dan kan dat stuk zelf passief worden.',
    },
    'empeche-avant-de-faire': {
      regle: 'Voorkom voordat je doet.',
      pourquoi:
        'Profylaxe: zien wat de tegenstander wil doen en het onmogelijk maken. Dat is wat 1900 van 2200 scheidt.',
      sauf: 'Voorkom je te veel, dan doe je niets. Je hebt ook een eigen plan nodig.',
    },
    'le-pion-passe-protege': {
      regle: 'De gedekte vrijpion is een blijvend voordeel.',
      pourquoi:
        'Hij kan niet geslagen worden, hij moet bewaakt worden, en hij bindt de rest van de partij een vijandelijk stuk.',
      sauf: 'In zijn eentje wint hij niets: je hebt elders een tweede zwakte nodig.',
    },
    'une-colonne-se-prend': {
      regle: 'Een lijn verover je met twee torens.',
      pourquoi:
        'De eerste toren bezet, de tweede verdubbelt. Zo wordt een open lijn een inval op de zevende rij.',
      sauf: 'Beheerst de tegenstander het invalsveld, dan levert verdubbelen niets op totdat je dat veld betwist.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Pionnen komen niet terug.',
      pourquoi:
        'Elke pionzet is definitief. Daarom vertelt een pionnenstructuur de rest van de partij beter dan de stand van de stukken.',
      sauf: 'Niets. Het is een spelregel, geen principe.',
    },
    'bloque-le-pion-passe': {
      regle: 'Blokkeer de vrijpion van de tegenstander, het liefst met een paard.',
      pourquoi:
        'Een geblokkeerde pion promoveert niet meer, en het paard dat hem blokkeert houdt al zijn activiteit, anders dan een toren.',
      sauf: 'Kun je hem winnen in plaats van blokkeren, win hem dan.',
    },
    'un-roi-expose-change': {
      regle: 'Een onbeschermde koning verandert elke berekening.',
      pourquoi:
        'Tegen een koning zonder beschutting telt materiaal minder dan het aantal stukken dat naar hem kijkt. Het is de enige situatie waarin je op gevoel offert.',
      sauf: 'Een blootstaande maar goed verdedigde koning houdt prima stand: tel aanvallers en verdedigers voordat je iets weggeeft.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Tegengestelde rokades vragen om pionnen, niet om stukken.',
      pourquoi:
        'Valt elke kant op de eigen vleugel aan, dan komen de pionnen zonder je eigen koning te verzwakken. De snelste wint.',
      sauf: 'Is hun aanval sneller dan de jouwe, dan moet je verdedigen, en dat reken je zet voor zet uit.',
    },
    'echange-le-fou-qui': {
      regle: 'Ruil de loper die de veldkleur dekt die jij aanvalt.',
      pourquoi:
        'Haal je de verdediger van de zwarte velden rond de koning weg, dan worden al je stukken op die velden ineens nuttig.',
      sauf: 'Niet ten koste van twee tempo’s als de aanval een race is.',
    },
    'quand-tu-ne-sais': {
      regle: 'Weet je niet wat je moet doen, kijk dan naar de pionnen.',
      pourquoi:
        'De structuur zegt waar je aanvalt, aan welke kant de ruimte is en welk eindspel je wacht. Ze antwoordt als niets anders dat doet.',
      sauf: 'Niets: dit is het reserveprincipe, en het is er juist voor als de andere zwijgen.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Italiaanse opening',
      alias: 'italiaanse opening, italiaans, italiaanse, giuoco piano',
      idee: 'De meest directe ontwikkeling die er is: pion in het centrum, paard, loper, en de loper kijkt naar f7, het zwakste veld zolang de zwarte koning niet heeft gerokeerd.',
      structure:
        'Pionnen e4 tegen e5, een symmetrisch centrum dat dicht blijft tot iemand d4 of d5 speelt. Alles wordt beslist op het moment dat het opengaat.',
      planBlancs:
        'Rokeren, dan c3 en d4 voor een groot pionnencentrum. Lukt dat niet, dan de trage versie: d3, Pbd2, Pf1-g3 en een pionnenaanval op de koningsvleugel.',
      planNoirs:
        'Hetzelfde in spiegelbeeld, c6 en d5, of anders ...Pf6 richting het Tweepaardenspel, dat scherper is.',
      piege:
        'Speel nooit Dh5 in de hoop op het herdersmat: zwart verdedigt zich al ontwikkelend, en jij hebt drie zetten nodig om je dame thuis te krijgen.',
    },
    espagnole: {
      nom: 'Spaanse opening',
      alias: 'spaanse opening, spaans, spaanse, ruy lopez',
      idee: 'De verdediger aanvallen in plaats van de pion: de loper op b5 slaat e5 niet, hij neutraliseert het paard dat hem dekt.',
      structure:
        'Centrum e4 tegen e5, door wit vaak weer gesloten met d3 en c3. Deze partijen duren lang zonder een enkele pionruil.',
      planBlancs:
        'c3, d3, Pbd2, dan de paardmanoeuvre naar f1 en g3 of e3. Je hergroepeert rustig en valt daarna aan op de koningsvleugel.',
      planNoirs:
        'a6 om de loper te verjagen, dan d6, Le7, 0-0, en de opmars ...b5 die ruimte wint op de damevleugel.',
      piege:
        'De ark van Noach: na a6, b5 en c4 sluiten de zwarte pionnen de witte loper op b3 in en winnen hem gewoon.',
    },
    'deux-cavaliers': {
      nom: 'Tweepaardenspel',
      alias: 'tweepaardenspel, fegatello',
      idee: 'Zwart negeert de dreiging tegen f7 en ontwikkelt. Het is een gok op rekenwerk: de stelling wordt meteen scherp.',
      structure:
        'Een open centrum zodra d4 of d5 komt. In de eerste tien zetten tellen pionnen minder dan tijd.',
      planBlancs:
        'Pg5 om meteen op f7 te slaan, of het rustige d4. Het eerste leidt naar de Fegatello, het tweede naar een gewone partij.',
      planNoirs: 'Na Pg5 is d5 het antwoord, en vooral niet met het paard terugslaan op d5.',
      piege:
        'De Fegatello: 4.Pg5 d5 5.exd5 Pxd5 verliest door 6.Pxf7 Kxf7 7.Df3+. De goede zet is 5…Pa5, die de loper verjaagt en alles behoudt.',
    },
    ecossaise: {
      nom: 'Schotse opening',
      alias: 'schotse opening, schots, schotse',
      idee: 'Het centrum openen op zet drie, voordat zwart zich heeft geïnstalleerd. Niets uit je hoofd te leren: de stukken komen op logische velden.',
      structure:
        'Het centrum gaat meteen open. Witte en zwarte pionnen worden op d4 geruild, en twee kampen met vrije stukken blijven over.',
      planBlancs:
        'Met het paard terugslaan op d4, dan snel ontwikkelen en de open lijnen bezetten. De stellingen zijn eenvoudig en vallen zeldzaam.',
      planNoirs:
        '...Lc5 of ...Pf6 om het paard op d4 aan te vallen en dezelfde vrije ontwikkeling te krijgen.',
      piege:
        'Speel na 4…Lc5 niet automatisch Pxc6: zwart slaat terug met dxc6 en de loper op c5 wordt heel sterk op de diagonaal.',
    },
    'gambit-roi': {
      nom: 'Koningsgambiet',
      alias: 'koningsgambiet',
      idee: 'Een pion geven om het hele centrum te nemen en de f-lijn naar de zwarte koning te openen. De meest romantische opening en de riskantste.',
      structure:
        'Open f-lijn voor wit, een pion meer voor zwart, en de diagonaal e1-h4 gevaarlijk kaal.',
      planBlancs:
        'Pf3, d4, Lc4 en aanvallen over de f-lijn voordat zwart de extra pion veiligstelt.',
      planNoirs:
        'De pion op het juiste moment teruggeven en op de witte koning richten: het veld g3 en de diagonaal naar e1 zijn de zwakke punten.',
      piege:
        'Speel na 2.f4 exf4 niet 3.Pf3 g5 4.h4 zonder te weten waar je toren heen gaat: de h-lijn gaat naar twee kanten open.',
    },
    petroff: {
      nom: 'Russische verdediging',
      alias: 'russische verdediging, russisch, petrov',
      idee: 'Een aanval beantwoorden met een symmetrische aanval. De degelijkste opening tegen 1.e4, en die met de meeste remises.',
      structure:
        'Vaak een ruil van centrumpionnen en een bijna symmetrische stelling, waarin het kleinste voordeel op één lijn wordt uitgespeeld.',
      planBlancs:
        'Pxe5 en dan d4, of het rustige Pc3. Het voordeel is minimaal en het kost veel tijd om er iets mee te doen.',
      planNoirs:
        'Speel na 3.Pxe5 eerst d6 om het paard te verjagen voordat je op e4 slaat. Nooit meteen 3…Pxe4.',
      piege:
        '3.Pxe5 Pxe4 verliest materiaal door 4.De2: het zwarte paard staat aangevallen en de e-lijn keert zich ertegen.',
    },
    philidor: {
      nom: 'Philidorverdediging',
      alias: 'philidor, philidorverdediging',
      idee: 'e5 vasthouden met een pion in plaats van met een stuk. Degelijk en bewust passief: later is een actief plan nodig.',
      structure:
        'Zwarte pionnen op e5 en d6, die de loper op f8 opsluiten. Wit heeft meer ruimte zonder er iets voor te geven.',
      planBlancs:
        'd4 om te openen, Pc3, Lc4, en van de ruimte profiteren terwijl zwart de loper op orde brengt.',
      planNoirs:
        'Pf6, Le7, 0-0, en dan ...c6 en ...d5 zoeken om los te komen. Zonder die opmars blijft de stelling krap.',
      piege:
        'Het mat van Légal: na 3…d6 4.Lc4 Lg4 5.h3 Lh5 geeft het paard op f3 slaan mat in drie weg. Pen geen paard dat je niet kunt vasthouden.',
    },
    sicilienne: {
      nom: 'Siciliaanse verdediging',
      alias: 'siciliaanse verdediging, siciliaans, siciliaanse',
      idee: 'Vanaf de eerste zet de symmetrie weigeren. Zwart ruilt een vleugelpion voor een centrumpion en krijgt de c-lijn.',
      structure:
        'Na de ruil op d4 heeft wit een pion op e4 en de d-lijn; zwart de open c-lijn en een meerderheid in het centrum.',
      planBlancs:
        'Aanval op de koningsvleugel: f4, g4, en vaak lange rokade om de pionnen op te sturen. De race is het thema van de opening.',
      planNoirs:
        'De c-lijn naar de witte koning, de opmars ...b5, en een paard op c4 of d4. Tel de tempo’s voordat je verdedigt.',
      piege:
        'Sla de pion op b2 niet met de dame zonder te rekenen: ze raakt vaak ingesloten, en wit krijgt de aanval voor een pion.',
    },
    najdorf: {
      nom: 'Siciliaanse Najdorf',
      alias: 'najdorf',
      idee: 'De zet a6 vóór al het andere: hij ontneemt de witte stukken het veld b5 en bereidt ...b5 en ...e5 voor zonder concessies.',
      structure:
        'Een open centrum, zwarte pionnen op d6 en e6 of e5, en een blijvend gat op d5 waar wit op mikt.',
      planBlancs:
        'Le3, f3, Dd2, lange rokade, dan g4 en h4. Of het klassieke Lg5, dat meteen aanvalt.',
      planNoirs:
        '...e5 of ...e6, ...b5, en de tegenaanval over de c-lijn. Het veld d5 verdedig je met stukken, niet met pionnen.',
      piege:
        'De Engelse aanval komt snel: laat je g4 en h4 toe zonder iets te doen, dan valt je gerokeerde koning in tien zetten.',
    },
    francaise: {
      nom: 'Franse verdediging',
      alias: 'franse verdediging, frans, franse',
      idee: '...d5 voorbereiden om de volgende zet op e4 in te slaan, met een bekend nadeel op de koop toe: de loper op c8 blijft lang opgesloten.',
      structure:
        'Een pionnenketen e6-d5 tegen e4-d4, vaak geblokkeerd na e5. Wit heeft ruimte op de koningsvleugel, zwart de c-lijn en de basis d4 om aan te vallen.',
      planBlancs:
        'e5 om te sluiten, dan de koning aanvallen: f4, Pf3, en de stukken naar h5 en g5.',
      planNoirs:
        'Met ...c5 op de basis van de keten slaan, en een veld vinden voor de loper op c8: b7 na ...b6, of a6.',
      piege:
        'Laat na 2.d4 d5 3.Pc3 Pf6 4.e5 je paard op f6 niet zonder veld: het belandt op d7 en het zwarte spel stikt.',
    },
    'caro-kann': {
      nom: 'Caro-Kannverdediging',
      alias: 'caro-kann, caro kann, caro-kannverdediging',
      idee: 'Het Frans zonder het gebrek: je bereidt ...d5 voor met de pion c6 in plaats van e6, en de loper op c8 houdt zijn diagonaal.',
      structure:
        'Vaak een zwarte pion op d5 geruild voor e4, een gezonde structuur zonder zwaktes. De eindspelen zijn goed voor zwart.',
      planBlancs:
        'De doorschuifvariant is e5 en de opmars c4; de ruilvariant is exd5 en een strijd om ruimte. Speel in beide gevallen snel, zodat zwart zich niet consolideert.',
      planNoirs:
        'De loper van c8 naar f5 of g4 brengen voordat je e6 speelt, netjes ontwikkelen en op het eindspel mikken.',
      piege:
        'Antwoord na 2.d4 d5 3.exd5 cxd5 4.Ld3 niet met Lg4: f3 verjaagt de loper en je verliest het tempo dat je net had gewonnen.',
    },
    scandinave: {
      nom: 'Scandinavische verdediging',
      alias: 'scandinavische verdediging, scandinavisch, scandinavische',
      idee: 'De centrumpion meteen ruilen, ten koste van een vroege damezet die je accepteert. De makkelijkste verdediging om te leren tegen 1.e4.',
      structure:
        'Een witte pion op d4, geen zwarte pion in het centrum, en een actieve zwarte dame op a5 of d6.',
      planBlancs:
        'Pc3 om een tempo op de dame te winnen, dan d4, Pf3, Lc4 en de rokade: snellere ontwikkeling is het hele voordeel.',
      planNoirs:
        'De dame naar a5 of d6, waar ze niet meer wordt opgejaagd, dan Pf6, c6, Lf5, e6 en de rokade. Het plan is elke partij hetzelfde.',
      piege:
        'De dame na 3.Pc3 terug naar d8 geeft twee tempo’s weg. En gaat de dame naar a5, let dan op Ld2 gevolgd door Pd5.',
    },
    pirc: {
      nom: 'Pircverdediging',
      alias: 'pirc, pircverdediging',
      idee: 'Wit het hele centrum laten nemen en er dan met ...e5 of ...c5 op inslaan zodra het te groot is om vast te houden.',
      structure:
        'Een groot wit centrum op e4-d4, een zwarte loper op g7 op de lange diagonaal, en een stevige zwarte koning.',
      planBlancs:
        'f4 en de Oostenrijkse aanval, of het rustige Le2 en 0-0. Het centrum vasthouden is de enige verplichting.',
      planNoirs:
        'Lg7, 0-0, dan ...c5 of ...e5, afhankelijk van wat wit heeft gespeeld. De loper op g7 moet uiteindelijk d4 zien.',
      piege:
        'Vergeet je op het centrum in te slaan, dan speelt wit e5 en staart je loper op g7 tot het einde naar zijn eigen paard.',
    },
    alekhine: {
      nom: 'Aljechinverdediging',
      alias: 'aljechin, aljechinverdediging, alekhine',
      idee: 'e5 uitlokken zodat de witte pion een opmars doet die hij moet verdedigen, en hem dan lastigvallen met ...d6.',
      structure:
        'Ver opgerukte witte pionnen, vaak e5 en d4 of zelfs c4: veel ruimte, en net zoveel punten om vast te houden.',
      planBlancs:
        'De vier pionnen e5, d4, c4 en f4 als je van risico houdt; anders Pf3, Le2 en een rustige ruimtepartij.',
      planNoirs:
        '...d6 om e5 aan te vallen, ruilen, en de velden benutten die de witte pionnen achter zich hebben gelaten.',
      piege:
        'Het zwarte paard wordt in het begin drie keer achter elkaar verjaagd: tel zijn terugtrekvelden goed voordat je het inzet.',
    },
    'gambit-dame': {
      nom: 'Damegambiet',
      alias: 'damegambiet',
      idee: 'Het is geen echt gambiet: slaat zwart op c4, dan wint wit de pion terug wanneer het wil met e3 of Da4.',
      structure:
        'Spanning in het centrum tussen c4 en d5. Alles hangt af van wie het eerst slaat, en waarmee.',
      planBlancs:
        'Pc3, Pf3, Lg5, e3: je ontwikkelt, houdt de spanning vast, en de minderheidsaanval op de damevleugel komt later.',
      planNoirs:
        'd5 vasthouden met e6 of c6, of op c4 slaan en het centrum teruggeven in ruil voor ontwikkeling.',
      piege:
        'De olifantenval: na Lg5 Pbd7 verliest Pxd5 een stuk door Pxd5 Lxd8 Lb4+. Sla geen “gepende” pion die niet gepend is.',
    },
    'gambit-dame-accepte': {
      nom: 'Aangenomen damegambiet',
      alias: 'aangenomen damegambiet',
      idee: 'Het centrum meteen teruggeven om tijd te winnen en je stukken neer te zetten. Zwart houdt de pion niet, en daar gaat het ook niet om.',
      structure:
        'Witte pionnen op e3-d4 tegen een zwarte pion ergens op de c-lijn; wit heeft een beweeglijk centrum, zwart de c-lijn.',
      planBlancs:
        'e3 of e4, terugslaan op c4, en op het juiste moment d4-d5 doorstoten. De geïsoleerde pion die ontstaat is een wapen, geen gebrek.',
      planNoirs:
        '...e6, ...c5 en ...Pc6 om d4 aan te vallen. De loper op c8 komt naar buiten voordat hij wordt opgesloten.',
      piege:
        'Probeer de pion op c4 niet te houden met ...b5: wit speelt a4 en je structuur op de damevleugel stort in.',
    },
    slave: {
      nom: 'Slavische verdediging',
      alias: 'slavische verdediging, slavisch, slavische',
      idee: 'd5 dekken met c6 in plaats van e6: de loper op c8 houdt zijn uitweg, en dat is het hele verschil met het gewone damegambiet.',
      structure:
        'Heel stevige pionnen op c6 en d5. Zwart heeft geen zwaktes, maar ook geen spel tot ...dxc4 of ...e6 komt.',
      planBlancs: 'Pf3, Pc3, e3, dan Ld3 en 0-0; daarna zoek je e4 om het centrum te openen.',
      planNoirs:
        '...dxc4 gevolgd door ...Lf5 of ...b5, of het trage plan ...e6, ...Pbd7 en later ...dxc4.',
      piege:
        'De ruilval: na 3…c6 4.cxd5 cxd5 is de stelling volkomen symmetrisch en geeft ze wit niets. Ruil alleen zo als je remise wilt.',
    },
    londres: {
      nom: 'Londens systeem',
      alias: 'londens systeem, londen',
      idee: 'De loper naar buiten brengen voordat je e3 speelt, om hem niet op te sluiten. Een systeem: dezelfde zes zetten, wat zwart ook speelt.',
      structure:
        'Witte pionnen op d4 en e3, een zwarte pion op d5, een gesloten centrum. De partij draait om het veld e5 en de koningsvleugel.',
      planBlancs:
        'e3, Ld3, Pbd2, c3, dan Pe5 en een langzame aanval op de zwarte koning. Niets uit je hoofd te leren, alles te begrijpen.',
      planNoirs:
        'Om e5 strijden met ...Pbd7 en ...c5, of de loper op f4 ruilen met ...Ld6. Is die loper weg, dan verliest het systeem zijn kracht.',
      piege:
        'Speel Ld3 niet voordat de loper op c8 naar buiten is: zwart antwoordt Lf5 en ruilt je beste aanvaller.',
    },
    'nimzo-indienne': {
      nom: 'Nimzo-Indische verdediging',
      alias: 'nimzo-indische verdediging, nimzo-indisch, nimzo-indische, nimzo',
      idee: 'Het paard op c3 pennen om e4 te verhinderen. Zwart ruilt een loper voor een paard en krijgt de controle over de witte velden.',
      structure:
        'Vaak witte dubbelpionnen op de c-lijn na ...Lxc3: een zwakte tegenover het loperpaar. De hele partij begint bij die ruil.',
      planBlancs:
        'a3 om de ruil af te dwingen, of Dc2 om de dubbelpion te vermijden. Dan e4 tot elke prijs, en het loperpaar in een open stelling.',
      planNoirs:
        'e4 zo lang mogelijk verhinderen, de dubbelpionnen op de c-lijn vastleggen en ...c5, ...d6, ...Pc6 spelen.',
      piege:
        'Geef de loper op b4 niet voor niets weg: vertrekt hij zonder a3 te hebben uitgelokt of de pionnen te hebben verdubbeld, dan is zwart het loperpaar gratis kwijt.',
    },
    'est-indienne': {
      nom: 'Koningsindische verdediging',
      alias: 'koningsindische verdediging, koningsindisch, koningsindische',
      idee: 'Wit het hele centrum laten nemen, achter de loper op g7 rokeren en dan alles opblazen met ...e5.',
      structure:
        'Een groot wit centrum, een pionnenketen, en een strijd van vleugels: wit op de damevleugel, zwart op de koningsvleugel.',
      planBlancs:
        'e4, Le2, 0-0, dan d5 en de opmars c5 op de damevleugel. Houd het centrum vast en maak je niet te vroeg zorgen over de zwarte aanval.',
      planNoirs:
        '...e5, dan ...f5, ...g4 en de pionnen op de witte koning af. De scherpste opening die er is tegen 1.d4.',
      piege:
        'Sluit het centrum met d5 en heb je geen ...f5 gespeeld, dan heeft je aanval geen munitie: de race is verloren voordat hij begint.',
    },
    grunfeld: {
      nom: 'Grünfeldverdediging',
      alias: 'grünfeld, grunfeld, grünfeldverdediging, grünfeld-indisch',
      idee: 'Op het centrum inslaan nog voordat je rokeert. Zwart geeft het centrum weg om het met stukken aan te vallen: de hypermoderne opening bij uitstek.',
      structure:
        'Een groot wit pionnencentrum op c3-d4-e4 tegen een loper op g7 en de pion ...c5. Alles hangt af van hoe stevig dat centrum is.',
      planBlancs:
        'e4-d4-c3 opbouwen en oprukken: houdt het centrum stand, dan verplettert het. Le3, Pf3, Le2, 0-0.',
      planNoirs: '...Lg7, ...c5, ...Pc6 en druk op d4. De hele partij draait om de loper op g7.',
      piege:
        'Sla de pion op d4 niet te vroeg met de dame: wit wint twee tempo’s en je koning heeft nog niet gerokeerd.',
    },
    catalane: {
      nom: 'Catalaanse opening',
      alias: 'catalaanse opening, catalaans, catalaanse',
      idee: 'Een loper op g2 die dwars over het bord naar d5 kijkt. Langzame druk zonder risico, en heel lastig te bestrijden zonder plan.',
      structure:
        'Een witte pion op d4, een zwarte pion op d5 die vaak op c4 wordt geruild, en een open lange witte diagonaal.',
      planBlancs:
        'Lg2, 0-0, Dc2 of Da4 om c4 terug te winnen, dan e4 of druk over de c-lijn en tegen d5.',
      planNoirs:
        'c4 vasthouden met ...b5 en ...Lb7, of de pion teruggeven en ...c5 spelen om de diagonaal van je eigen loper te openen.',
      piege:
        'De pion op c4 teruggeven zonder er ...c5 voor te krijgen laat zwart twintig zetten lang zonder enig spel.',
    },
    hollandaise: {
      nom: 'Hollandse verdediging',
      alias: 'hollandse verdediging, hollands, hollandse',
      idee: 'Vanaf de eerste zet op ...e5 spelen en een aanval op de koningsvleugel krijgen. De prijs is bekend: het veld e6 en de diagonaal naar de koning zijn verzwakt.',
      structure:
        'Zwarte pionnen op f5 en e6 of g6, een gesloten centrum, en een f-lijn die beide kanten dient.',
      planBlancs:
        'g3 en Lg2 om de witte velden te benutten, of het Stauntongambiet e4 om meteen te openen.',
      planNoirs:
        '...Pf6, ...e6, ...Le7, 0-0, dan ...De8 en ...e5. De opmars e5 is het hele punt van de opening.',
      piege:
        'Pas in de eerste zetten op voor Dh5+ en de loper op g5: het gat op e6 en de diagonaal h5-e8 zijn het gebrek van de eerste zet.',
    },
    anglaise: {
      nom: 'Engelse opening',
      alias: 'engelse opening, engels, engelse',
      idee: 'Een Siciliaan met verwisselde kleuren en een extra tempo. Je krijgt controle over d5 zonder een enkele centrumpion vast te leggen.',
      structure:
        'Heel veelzijdig: hij gaat in bijna alles over. Dat is zijn kracht, en de reden dat je hem eerder als systeem dan volgens theorie speelt.',
      planBlancs:
        'Pc3, g3, Lg2, Pf3, 0-0, dan de opmars d4 of b4, afhankelijk van wat zwart heeft opgebouwd.',
      planNoirs:
        '...e5 voor de symmetrie, ...Pf6 en ...e6 om naar het damegambiet over te gaan, of ...c5 voor een strijd op de damevleugel.',
      piege:
        'Speel d4 niet te vroeg: overgaan naar het damegambiet haalt het nut uit de opening en brengt je in de theorie die het Engels vermeed.',
    },
    reti: {
      nom: 'Rétiopening',
      alias: 'réti, reti, rétiopening',
      idee: 'De pion op d5 van een afstand aanvallen, zonder één pion in het centrum te zetten. Het centrum neem je met stukken, niet met pionnen.',
      structure:
        'In het begin geen witte pion in het centrum, een loper op g2, en blijvende druk op d5 en c6.',
      planBlancs:
        'g3, Lg2, 0-0, b3 en Lb2: twee lopers op de lange diagonalen, dan d4 of e4 zodra de stelling er rijp voor is.',
      planNoirs:
        'd5 vasthouden met ...c6 en ...e6, of op c4 slaan en ...Lf5 spelen om de loper naar buiten te brengen voordat je sluit.',
      piege:
        'Op c4 slaan en de pion proberen te houden kost de damevleugel: wit speelt a4 en de zwarte structuur valt uiteen.',
    },
  },

  lecons: {
    bases: {
      title: 'De basis',
      description:
        'Het bord, de zes stukken, de drie bijzondere regels. Over een uur kun je een hele partij spelen zonder je ooit af te vragen of een zet mag.',
      echiquier: {
        title: 'Het bord en zijn velden',
        summary: 'Vierenzestig velden, en elk heeft een naam. Dat is de taal van het spel.',
        e1: {
          say: 'Dit is een schaakbord. Vierenzestig velden, acht lijnen en acht rijen. Eén regel vóór al het andere: het veld rechtsonder moet altijd licht zijn.',
        },
        e2: {
          say: 'De lijnen hebben letters, van a tot h, te beginnen links. De rijen hebben cijfers, van 1 tot 8, te beginnen onderaan.',
        },
        e3: {
          say: 'Zo heeft elk veld een naam: de letter van de lijn en dan het cijfer van de rij. Dit is e4, in het hart van het bord.',
        },
        e4: {
          say: 'Deze vier centrumvelden — d4, d5, e4, e5 — zijn de belangrijkste van het bord. Een stuk in het centrum beheerst veel meer velden dan een stuk in een hoek. Onthoud het: dit is de eerste regel van de strategie.',
        },
        e5: {
          say: 'Dit is de beginstelling. Wit onderaan, zwart bovenaan. Een trucje om je nooit te vergissen: de dame staat op een veld van haar eigen kleur. Witte dame op een licht veld, zwarte dame op een donker.',
        },
      },
      tour: {
        title: 'De toren',
        summary: 'Hij gaat rechtdoor, zo ver hij wil. De eenvoudigste, en geducht.',
        e1: {
          say: 'De toren gaat rechtdoor: over zijn lijn of over zijn rij. Zo ver hij wil, zolang de weg vrij is.',
        },
        e2: {
          say: 'Jouw beurt. Breng de toren naar het eind van zijn lijn, naar d8.',
          instruction: 'Speel de toren naar d8',
          hint: 'Pak de toren en schuif hem omhoog, helemaal tot d8.',
        },
        e3: {
          say: 'De toren springt nooit over een stuk. Hier staat die zwarte pion op g4 in de weg: hij kan tot g4 gaan om hem te slaan, maar niet verder.',
        },
        e4: {
          say: 'Sla die pion. Om een stuk te slaan zet je het jouwe gewoon op die plek.',
          instruction: 'Sla de pion op g4',
          hint: 'Schuif de toren van d4 naar g4, op de pion.',
        },
        e5: {
          say: 'Precies. De toren is vijf pionnen waard: een zwaar en kostbaar stuk. Hij wordt heel sterk als de lijnen opengaan, in het eindspel.',
        },
      },
      fou: {
        title: 'De loper',
        summary: 'Hij loopt over de diagonalen, en blijft zijn hele leven op velden van één kleur.',
        e1: {
          say: 'De loper gaat over de diagonalen, zo ver hij wil. Ook hij springt nergens overheen.',
        },
        e2: {
          say: 'Kijk goed: deze loper staat op een donker veld, en elk veld dat hij kan bereiken is donker. Een loper wisselt nooit van veldkleur. Geen enkele keer in de hele partij.',
        },
        e3: {
          say: 'Daarom spreekt men van het loperpaar: met allebei bestrijk je alle velden van het bord. Met maar één ontsnapt de helft je voorgoed.',
        },
        e4: {
          say: 'Jouw beurt. Sla de zwarte pion op f6.',
          instruction: 'Sla de pion op f6',
          hint: 'Volg de diagonaal rechts omhoog: d4, e5, f6.',
        },
        e5: {
          say: 'De loper is ongeveer drie pionnen waard, net als het paard. In een open stelling, met weinig pionnen in het centrum, is hij vaak de sterkste van de twee.',
        },
      },
      dame: {
        title: 'De dame',
        summary: 'Toren en loper in één. Het machtigste stuk, en dus het kwetsbaarste.',
        e1: {
          say: 'De dame verenigt toren en loper: rechte lijnen en diagonalen, zo ver ze wil. Vanuit het centrum beheerst ze zevenentwintig velden.',
        },
        e2: {
          say: 'Ze is negen pionnen waard. Dat is enorm, en precies daar zit het probleem: elk vijandelijk stuk kan haar slaan, en dan is de partij meteen verloren. Op een dame moet je passen.',
        },
        e3: {
          say: 'Die zwarte toren op d8 wordt door niemand gedekt, en hij staat op de lijn van jouw dame. Sla hem.',
          instruction: 'Sla de toren op d8',
          hint: 'De dame gaat recht omhoog over de d-lijn.',
        },
        e4: {
          say: 'Een veelgemaakte beginnersfout: de dame in de eerste zetten naar buiten brengen. Ze wordt dan opgejaagd door stukken die minder waard zijn, en jij verliest tijd om haar te redden. Breng haar pas laat in het spel.',
        },
      },
      cavalier: {
        title: 'Het paard',
        summary: 'Het enige dat springt. Eerst verwarrend, geducht als je het beheerst.',
        e1: {
          say: 'Het paard gaat in een L: twee velden in één richting, dan één haaks daarop. Vanaf d4 kan het acht velden bereiken.',
        },
        e2: {
          say: 'Het trucje om je nooit te vergissen: het paard wisselt altijd van veldkleur. Van een donker veld gaat het naar een licht, en omgekeerd. Altijd.',
        },
        e3: {
          say: 'En vooral: het is het enige stuk dat over andere heen springt. Hier is het paard helemaal ingesloten, en toch kan het eruit. Kijk.',
        },
        e4: {
          say: 'Jouw beurt. Haal het uit die muur: speel het paard naar c6, over de pionnen heen.',
          instruction: 'Speel het paard naar c6',
          hint: 'Twee velden omhoog, één naar links. Het paard gaat overal overheen.',
        },
        e5: {
          say: 'Het paard is drie pionnen waard. Het is uitstekend in gesloten stellingen vol pionnen, waar lopers en torens stikken.',
        },
      },
      pion: {
        title: 'De pion',
        summary: 'Hij gaat rechtdoor maar slaat schuin. En hij gaat nooit terug.',
        e1: {
          say: 'De pion is het vreemdste stuk. Hij gaat één veld vooruit, recht, en nooit achteruit. Een pion die is opgerukt, komt niet terug.',
        },
        e2: {
          say: 'Eén uitzondering: vanaf zijn beginveld mag hij twee velden tegelijk vooruit. Maar één keer, bij zijn eerste zet.',
        },
        e3: {
          say: 'Schuif de pion twee velden op, naar d4.',
          instruction: 'Speel de pion naar d4',
          hint: 'Pak de pion en zet hem twee velden hoger.',
        },
        e4: {
          say: 'Dit verwart iedereen in het begin: de pion gaat rechtdoor, maar hij slaat **schuin**. Deze twee zwarte pionnen zijn binnen zijn bereik.',
        },
        e5: {
          say: 'Kijk: de witte pion op d2 kan slaan op c3 of op e3, maar niet een stuk dat vlak voor hem op d3 staat. Dat stuk zou hem gewoon blokkeren.',
        },
        e6: {
          say: 'Sla een van de twee pionnen.',
          instruction: 'Sla schuin een pion',
          hint: 'De pion slaat schuin, één veld ver.',
        },
        e7: {
          say: 'De pion is één waard. Hij is de meeteenheid van het hele spel. Maar een pion die de overkant van het bord haalt, wordt een dame: daar komen we over twee lessen op terug.',
        },
      },
      roi: {
        title: 'De koning',
        summary: 'Hij gaat maar één veld, maar de hele partij draait om hem.',
        e1: {
          say: 'De koning gaat maar één veld, maar in alle richtingen. Acht mogelijke velden vanuit het centrum.',
        },
        e2: {
          say: 'De koning wordt nooit geslagen. Wordt hij aangevallen, dan staat hij schaak, en daar moet iets aan gebeuren. Drie manieren: de koning verzetten, de aanvaller slaan of er een stuk tussen zetten.',
        },
        e3: {
          say: 'Bestaat geen van die drie antwoorden, dan is het schaakmat: de partij is voorbij. Dat is het enige doel van het spel.',
        },
        e4: {
          say: 'Nog één regel: twee koningen mogen elkaar nooit raken. Er moet altijd minstens één veld tussen zitten, anders zouden ze elkaar schaak zetten.',
        },
      },
      roque: {
        title: 'De rokade',
        summary: 'Twee stukken in één zet: de enige zet van dat soort in het hele spel.',
        e1: {
          say: 'De rokade brengt de koning in veiligheid. Het is de enige zet waarbij twee stukken tegelijk bewegen: de koning en een toren.',
        },
        e2: {
          say: 'Korte rokade: de koning doet twee stappen naar de toren toe, en de toren springt over hem heen en landt vlak naast hem. Kijk.',
        },
        e3: {
          say: 'Rokeer kort. Pak de koning en zet hem op g1: de toren volgt vanzelf.',
          instruction: 'Rokeer kort',
          hint: 'Pak de koning op e1 en zet hem op g1.',
        },
        e4: {
          say: 'Perfect. Je koning staat nu achter drie onaangeroerde pionnen, en je toren is uit zijn hoek gekomen. Twee problemen opgelost in één zet.',
        },
        e5: {
          say: 'Vier voorwaarden om te rokeren. De koning heeft nooit gespeeld. De toren in kwestie heeft nooit gespeeld. De velden ertussen zijn leeg. En de koning staat niet schaak, gaat niet over een aangevallen veld en komt er ook niet op terecht.',
        },
        e6: {
          say: 'Er is ook de lange rokade: de koning gaat naar c1, de toren van a1 komt op d1. De koning staat dan iets minder veilig, maar de toren doet eerder mee.',
        },
      },
      'regles-speciales': {
        title: 'En passant en promotie',
        summary: 'De twee regels die niemand zelf bedenkt.',
        e1: {
          say: 'En passant slaan. De zwarte pion is net twee velden tegelijk opgerukt, langs jouw pion. De regel zegt dat je hem mag slaan alsof hij er maar één had gedaan.',
        },
        e2: {
          say: 'Je pion op e5 slaat dus op d6, en de zwarte pion verdwijnt van d5. Probeer maar.',
          instruction: 'Sla en passant: speel de pion naar d6',
          hint: 'Zet je pion van e5 op d6, vlak achter de zwarte pion.',
        },
        e3: {
          say: 'Let op: dit slaan kan alleen **meteen**. Speel je iets anders, dan is de kans voorgoed verkeken.',
        },
        e4: {
          say: 'En nu de promotie. Een pion die de laatste rij haalt, verandert in een ander stuk. Jij kiest: dame, toren, loper of paard.',
        },
        e5: {
          say: 'Schuif de pion op naar d8 en neem een dame: dat is de keuze in meer dan negenennegentig procent van de gevallen.',
          instruction: 'Laat de pion promoveren tot dame',
          hint: 'Schuif de pion één veld op en kies dan de dame in het menu.',
        },
        e6: {
          say: 'Een pion die één waard is, wordt een stuk dat negen waard is. Daarom telt elke pion zo zwaar in het eindspel: het is een dame in wording.',
        },
      },
      'echec-mat-pat': {
        title: 'Schaak, mat en pat',
        summary: 'Hoe je wint, en hoe je de winst op een haar na mist.',
        e1: {
          say: 'Een toren op de lijn van de vijandelijke koning: dat is schaak. De zwarte koning wordt aangevallen en moet reageren.',
        },
        e2: {
          say: 'Met twee torens kun je mat afdwingen. Dit is de traptechniek: die op h7 snijdt de zevende rij al af, je hoeft alleen nog schaak te geven op de laatste.',
        },
        e3: {
          say: 'Speel de toren naar a8: hij geeft schaak op de laatste rij, en de andere toren houdt de koning tegen.',
          instruction: 'Speel de toren naar a8',
          hint: 'De toren op a1 gaat naar het eind van zijn lijn.',
        },
        e4: {
          say: 'Schaakmat. De zwarte koning wordt aangevallen, hij kan niet naar de zevende rij vluchten omdat de andere toren die beheerst, en hij kan niets slaan of ertussen zetten. Partij voorbij.',
        },
        e5: {
          say: 'Nu de val waar iedereen in het begin gek van wordt: pat. Hier is zwart aan zet. De koning staat **niet** schaak. Maar elk veld om hem heen wordt beheerst, en zwart heeft geen ander stuk.',
        },
        e6: {
          say: 'Geen legale zet en geen schaak: dat is pat, en de partij is remise. Wit stond een hele dame voor en heeft niets gewonnen. Onthoud het goed: heeft je tegenstander bijna niets meer, laat dan altijd een veld vrij.',
        },
      },
      valeurs: {
        title: 'Wat elk stuk waard is',
        summary: 'Een eenvoudige schaal die je bij elke ruil vertelt of je er beter van wordt.',
        e1: {
          say: 'De algemene schaal. De pion is één waard. Het paard en de loper zijn drie waard. De toren is vijf waard. De dame is negen waard. De koning heeft geen waarde: hij staat boven alles en wordt nooit geruild.',
        },
        e2: {
          say: 'Waar is dat goed voor? Om in een seconde te beslissen of een ruil goed is. Een paard geven voor een toren is drie tegen vijf: uitstekend. Dat heet de kwaliteit winnen.',
        },
        e3: {
          say: 'Maar deze getallen zijn maar een vertrekpunt. Een goed geplaatst paard in het centrum is meer waard dan een toren die vastzit in een hoek. En kun je mat geven, dan telt materiaal helemaal niet meer.',
        },
        e4: {
          say: 'Een voorbeeld: wit heeft net een loper gegeven, drie punten, voor één pion. Op het eerste gezicht absurd. Maar de zwarte koning wordt uit zijn schuilplaats gesleurd, en de aanval die volgt is veel meer waard dan drie punten.',
        },
        e5: {
          say: 'Dat is de hele schoonheid van het spel: materiaal is een kompas, geen wet. Je zult leren wanneer je het volgt en wanneer niet.',
        },
      },
    },
    mats: {
      title: 'Kunnen matzetten',
      description:
        'Een dame winnen heeft geen zin als je het niet kunt afmaken. De vijf technieken die een partij beëindigen, van mat op de onderste rij tot de twee lopers.',
      'mat-couloir': {
        title: 'Mat op de onderste rij',
        summary:
          'Het vaakst voorkomende mat van allemaal. En het mat waar je het makkelijkst in loopt.',
        e1: {
          say: 'Kijk naar de zwarte koning. Hij heeft gerokeerd, hij staat netjes beschut… alleen versperren zijn eigen pionnen elke uitgang. Hij zit opgesloten op zijn onderste rij.',
        },
        e2: {
          say: 'Een toren die op die rij komt, geeft meteen mat. Toe maar.',
          instruction: 'Vind mat in één',
          hint: 'De toren gaat naar het eind van zijn lijn.',
        },
        e3: {
          say: 'Schaakmat. De koning kan niet omhoog, hij staat al bovenaan, en niet omlaag, want zijn pionnen bezetten de velden. Dat heet mat op de onderste rij.',
        },
        e4: {
          say: 'Het tegengif kost één zet: een pion opspelen om een vluchtveld te maken. Hier heeft zwart h6 gespeeld, en de koning kan nu weg via h7.',
        },
        e5: {
          say: 'Maak er een gewoonte van zodra je torens de onderste rij verlaten: geef je koning lucht. Het redt partijen die je al gewonnen had.',
        },
      },
      'mat-escalier': {
        title: 'Het trapmat',
        summary: 'Twee torens, geen rekenwerk: de techniek herhaalt zich tot het mat is.',
        e1: {
          say: 'Twee torens zijn genoeg om een kale koning mat te zetten, zelfs zonder hulp van de jouwe. Het principe: de ene toren duwt de koning terug, de andere laat hem niet meer terugkomen.',
        },
        e2: {
          say: 'Begin met schaak door de toren van a2, op de zevende rij. De zwarte koning moet omhoog.',
          instruction: 'Speel de toren naar a7',
          hint: 'De toren op a2 gaat omhoog naar a7.',
        },
        e3: {
          say: 'De zwarte koning kan niets anders dan naar de achtste rij gaan. De toren op a7 verbiedt hem nu om terug te komen.',
        },
        e4: {
          say: 'Nu geeft de andere toren schaak op de achtste rij. Dat is mat.',
          instruction: 'Speel de toren naar b8',
          hint: 'De toren op b1 gaat helemaal naar boven.',
        },
        e5: {
          say: 'Dat is de trap: de torens klimmen om de beurt een trede, de koning wijkt en raakt uiteindelijk in het nauw. Geen rekenwerk, alleen de methode. Komt de koning dicht bij een toren, dan stuur je die naar het andere eind van zijn rij.',
        },
      },
      'mat-tour-roi': {
        title: 'Mat met koning en toren',
        summary:
          'Het vaakst voorkomende eindspel. Een toren geeft nooit alleen mat: het draait om de koning.',
        e1: {
          say: 'Koning en toren tegen een kale koning. Een toren geeft nooit op eigen kracht mat: probeer zo lang je wilt, je komt altijd één veld tekort. Je koning doet het werk, de toren geeft alleen de laatste klap.',
        },
        e2: {
          say: 'De methode heeft drie stappen. De toren snijdt een rij af zodat de zwarte koning niet terug kan. Jouw koning loopt ernaartoe. En als de twee koningen tegenover elkaar staan, geeft de toren mat.',
        },
        e3: {
          say: 'Dit is de stelling die je moet herkennen, en de enige die je moet onthouden. De twee koningen staan tegenover elkaar, met één veld ertussen. Je koning alleen verbiedt de drie velden voor hem: d7, e7 en f7. De zwarte koning houdt alleen d8 en f8 over, op zijn eigen rij.',
        },
        e4: {
          say: 'En een toren pakt in één zet een hele rij. Toe maar.',
          instruction: 'Vind mat in één',
          hint: 'De toren gaat naar het eind van zijn lijn, zo ver mogelijk van de zwarte koning.',
        },
        e5: {
          say: "Schaakmat. De toren houdt d8, e8 en f8; je koning houdt d7, e7 en f7. Zes velden met z'n tweeën, en er is er niet één meer nodig.",
        },
        e6: {
          say: 'De eerste fout, en verreweg de meest gemaakte: te vroeg schaak geven. Hier staan de koningen niet tegenover elkaar, ze staan verschoven. De toren op h8 zou schaak geven, ja, maar de zwarte koning zou naar c7 lopen en alles moest opnieuw.',
        },
        e7: {
          say: 'Geef dat schaak dus niet. Zet eerst je koning goed, geef daarna mat. Een schaak dat geen mat is, levert in dit eindspel niets op: het geeft de vijandelijke koning alleen zijn vrijheid terug.',
        },
        e8: {
          say: 'De tweede fout, en die kost de hele partij: de toren pal naast de koning zetten. Kijk. De zwarte koning staat niet schaak, en hij heeft geen zet. Dat is pat. Remise, met een hele toren meer.',
        },
        e9: {
          say: 'Vandaar de regel: de toren geeft mat van de andere kant van het bord, nooit vlak naast de koning. Ver weg is hij onaantastbaar en houdt hij de hele rij. Dichtbij wordt hij geslagen of is het remise.',
        },
      },
      'mat-dame-roi': {
        title: 'Mat met de dame',
        summary: 'Het vaakst voorkomende eindspel na een promotie. Dat moet je helemaal beheersen.',
        e1: {
          say: 'Koning en dame tegen een kale koning. De methode: met de dame maak je de kooi om de vijandelijke koning steeds kleiner, daarna haal je je eigen koning erbij voor de laatste klap.',
        },
        e2: {
          say: 'Een trucje om het veld te vinden, en de naam misleidt: **de paardensprong**. Er is hier geen paard; het gaat om de **vorm van de zet**, de L. De acht gemarkeerde velden liggen een paardensprong van de zwarte koning. Een dame op een daarvan neemt hem bijna alles af, zonder hem ooit helemaal op te sluiten: zo voorkom je pat.',
        },
        e3: {
          say: 'Van die acht velden bereikt je dame op d1 er maar vier: d3, f3, g4 en d7. Neem **d3**, twee velden recht voor haar.',
          instruction: 'Speel de dame naar d3',
          hint: 'De dame gaat twee velden omhoog over haar lijn: van d1 naar d3.',
        },
        e4: {
          say: 'Kijk naar het resultaat: de zwarte koning had acht velden, nu nog maar drie: e6, f6 en f4. En hij staat niet schaak, maar het is geen pat. Je herhaalt dit bij elke zet van hem, en de kooi sluit zich vanzelf.',
        },
        e5: {
          say: 'Pas op voor de valstrik: hier staat de dame op f2 pal tegen de zwarte koning, maar zwart is aan zet en heeft er geen een. Pat. Remise. Een hele dame meer, en geen winst.',
        },
        e6: {
          say: 'De gouden regel: zet je dame nooit naast de vijandelijke koning als je eigen koning haar niet dekt. Haal hem er eerst bij, geef daarna mat.',
        },
      },
      'mat-deux-fous': {
        title: 'Mat met de twee lopers',
        summary:
          'Twee lopers naast elkaar vormen een muur waar geen koning doorheen komt. Je moet hem alleen zien.',
        e1: {
          say: 'Twee lopers zetten een kale koning mat, en ze zijn het enige paar lichte stukken dat het altijd voor elkaar krijgt. Het principe: elk ziet maar één kleur velden, maar samen zien ze alles.',
        },
        e2: {
          say: 'Mat lukt alleen in een hoek of vlak langs een rand. Hier staat de zwarte koning al op h8, en jouw koning op g6 verbiedt hem g7 en h7. Hij houdt één veld over: g8.',
        },
        e3: {
          say: 'En dat veld wordt al bewaakt door je loper op c4, vanaf het andere eind van zijn diagonaal. De zwarte koning zit dus opgesloten zonder schaak te staan. Alleen het schaak ontbreekt nog.',
        },
        e4: {
          say: 'Je tweede loper, die van de donkere velden, hoeft alleen maar op de lange diagonaal te komen om h8 te raken.',
          instruction: 'Speel de loper naar c3',
          hint: 'De loper op d2 gaat één veld verder op de diagonaal, naar c3.',
        },
        e5: {
          say: 'Schaakmat. Daar is de muur: de ene loper geeft schaak over een diagonaal, de andere dekt het vluchtveld op de diagonaal ernaast, en je koning houdt de twee velden die overblijven. Alle drie de stukken zijn onmisbaar.',
        },
        e6: {
          say: 'De techniek in één zin: zet je twee lopers naast elkaar, ze vormen een barrière waar de koning niet over komt, en schuif de barrière dan naar een rand met je koning erachter. Haal de lopers nooit uit elkaar: dat is het hele geheim.',
        },
      },
      'mat-etouffe': {
        title: 'Het stikmat',
        summary:
          'Een paard zet een koning mat die door zijn eigen stukken is opgesloten. Het mooiste mat van het spel.',
        e1: {
          say: 'Kijk naar de zwarte koning. Hij heeft gerokeerd, hij staat veilig, en hij zit opgesloten: door zijn eigen toren op g8 en zijn eigen pionnen op g7 en h7. Hij heeft geen enkel vrij veld.',
        },
        e2: {
          say: "Tegen zo'n koning telt alleen het paard. Een toren of een dame kun je slaan, of tegenhouden met een stuk ertussen. Een paard niet: het springt, en zijn schaak is nooit tegen te houden.",
        },
        e3: {
          say: 'Het paard springt naar f7. Vandaar raakt het h8, en niets kan het slaan of ertussen komen.',
          instruction: 'Speel het paard naar f7',
          hint: 'Het paard op g5 maakt een L naar f7.',
        },
        e4: {
          say: 'Schaakmat met een paard en verder niets. Dat heet stikmat: de koning stikt tussen zijn eigen verdedigers.',
        },
        e5: {
          say: 'Nu de beroemde versie, en daar ontbreekt iets aan. De pionnen sluiten de koning nog steeds in, maar de toren staat op f8: het veld g8 is vrij. Het paard op f7 zou alleen maar schaak geven.',
        },
        e6: {
          say: 'g8 moet dus geblokkeerd worden, en het enige stuk dat daarheen kan, is je dame. We gaan haar daar offeren.',
        },
        e7: {
          say: 'De dame gaat naar g8 en laat zich slaan. Ze is niet zomaar weg: je paard op h6 bewaakt g8, dus de koning kan haar niet slaan. Alleen de toren kan dat.',
          instruction: 'Speel de dame naar g8',
          hint: 'De dame op b3 loopt over de diagonaal naar g8.',
        },
        e8: {
          say: 'De toren moest slaan, het was de enige legale zet. En daardoor staat hij precies op het veld waarlangs zijn koning had kunnen ontsnappen.',
        },
        e9: {
          say: 'Zwart heeft de kooi zelf gesloten. Maak het af.',
          instruction: 'Vind het mat',
          hint: 'Het paard op h6 springt naar f7.',
        },
        e10: {
          say: 'Een dame voor een mat. Het heet de erfenis van Philidor, en het is de oudste opgetekende combinatie van het spel. De reflex om te onthouden: heeft een vijandelijke koning gerokeerd en geen vluchtveld, zoek dan een paard.',
        },
      },
    },
    'mats-ouverture': {
      title: 'De openingsmatten',
      description:
        'De matten die in de eerste tien zetten vallen. Elk met zijn varianten: de lijn die mat geeft, de antwoorden die haar weerleggen en de prijs die je betaalt als je het voor niets hebt geprobeerd.',
      'mat-imbecile': {
        title: 'Het narrenmat',
        summary: 'Twee zetten. Het snelste mat dat er is, en het mat dat je moet kunnen vermijden.',
        opening: 'Barnes-opening',
        risk: 'Niets',
        theme: 'De diagonaal e1-h4',
        caution:
          'Niemand gaat je dit cadeau doen: er zijn twee absurde zetten achter elkaar voor nodig. Deze les leert je het nooit te ondergaan, niet het te proberen.',
        e1: {
          say: 'Het snelste mat van het spel kost twee zetten. Waarschijnlijk geef je het nooit, want de tegenstander moet meewerken, maar het leert je de gevaarlijkste diagonaal van het bord kennen.',
        },
        e2: {
          say: 'Wit heeft de f-pion opgespeeld. Kijk wat dat net heeft geopend: een diagonaal die op h4 begint en via g3 en f2 recht op de witte koning afloopt.',
        },
        e3: {
          say: 'Jij hebt zwart. Antwoord e5, een doodnormale zet: hij bezet het centrum en maakt je dame vrij op precies die diagonaal.',
          instruction: 'Speel de pion naar e5',
          hint: 'De pion op e7 gaat twee velden vooruit.',
        },
        e4: {
          say: 'En wit speelt de g-pion op. Dat is de tweede fatale zet: g3 wordt door niemand meer gedekt, f2 is leeg, en de diagonaal ligt wijd open van h4 tot aan de witte koning.',
        },
        e5: {
          say: 'Jouw beurt. Je dame hoeft alleen maar de diagonaal af te lopen.',
          instruction: 'Vind het mat',
          hint: 'De dame op d8 loopt de diagonaal af: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Schaakmat in twee zetten. De witte koning wordt aangevallen en kan niets doen: f2 is het enige vrije veld om hem heen, en jouw dame bestrijkt het. Niets kan op g3 of f2 tussenkomen, en niets bereikt je dame.',
        },
        e7: {
          say: 'De varianten veranderen niets. f3 en dan g4, f4 en dan g4, of g4 en dan f3: het mat is hetzelfde. Het gaat niet om de volgorde van de zetten maar om het resultaat: de f- en g-pion weg, en niemand meer op de diagonaal van de koning.',
        },
        e8: {
          say: 'Draai nu het bord om, want daar levert de les iets op. Jij hebt wit, en zwart heeft net f6 en daarna g5 gespeeld. Precies dezelfde fout, één zet later.',
        },
        e9: {
          say: 'Straf het af.',
          instruction: 'Vind het mat',
          hint: 'De dame op d1 loopt de diagonaal af naar h5.',
        },
        e10: {
          say: 'Dat is de echte les, en ze past in één zin: speel de f- en g-pion nooit samen op voordat je hebt gerokeerd. Zij bewaken je koning, en dat doen ze met z’n tweeën of helemaal niet.',
        },
      },
      'mat-berger': {
        title: 'Het herdersmat',
        summary:
          'Vier zetten en de partij is voorbij. Je kent het vooral om er nooit in te trappen.',
        opening: 'Parham-aanval',
        risk: 'Je dame komt te vroeg naar buiten',
        theme: 'Mat op f7',
        caution:
          'De dame op zet twee naar buiten brengen is een principiële fout. Tegen iemand die de verdediging kent verlies je tempo’s met terugtrekken en speel je een slechtere stelling.',
        e1: {
          say: 'Helemaal aan het begin van de partij is één veld zwakker dan alle andere: f7. Kijk wie het dekt. Niemand, behalve de koning zelf.',
        },
        e2: {
          say: 'De loper gaat naar c4. Vandaar kijkt hij over de diagonaal naar f7, dwars over het bord.',
          instruction: 'Speel de loper naar c4',
          hint: 'De loper op f1 komt over de diagonaal naar buiten: e2, d3, c4.',
        },
        e3: {
          say: 'Zwart heeft een paard ontwikkeld, maar dat dekt f7 niet. Breng nu je dame naar h5: ook zij mikt op f7. Twee aanvallers tegen één verdediger.',
          instruction: 'Speel de dame naar h5',
          hint: 'De dame op d1 loopt de diagonaal af naar h5.',
        },
        e4: {
          say: 'Zwart brengt het tweede paard in het spel. De zet lijkt natuurlijk, hij ontwikkelt een stuk en valt je dame aan, en hij verliest de partij op de volgende zet.',
        },
        e5: {
          say: 'Jouw beurt. De dame slaat op f7, en de loper dekt haar.',
          instruction: 'Vind het mat',
          hint: 'De dame op h5 komt de pion op f7 opeten.',
        },
        e6: {
          say: 'Schaakmat. De koning kan de dame niet slaan, de loper op c4 beschermt haar. Vluchten kan hij ook niet: de dame verbiedt hem e7 en d7, en zijn eigen stukken staan op d8 en f8.',
        },
        e7: {
          say: 'De eerste variant, en het is de belangrijkste verdediging. In plaats van het paard speelt zwart de pion naar g6. Die verjaagt de dame en blokkeert haar diagonaal in één zet. Er is geen mat meer.',
        },
        e8: {
          say: 'Een tweede verdediging, net zo goed: de zwarte dame naar e7. Zij dekt f7 een tweede keer, en twee aanvallers tegen twee verdedigers bereiken helemaal niets.',
        },
        e9: {
          say: 'Een derde variant, en deze straft af. Heeft zwart meteen het paard naar f6 gebracht, speel dan in geen geval de dame naar h5: dat paard bestrijkt h5 en zou haar gewoon opeten.',
        },
        e10: {
          say: 'En dit staat je te wachten als de verdediging komt. Je dame moest terug naar f3, ze heeft twee zetten verloren, zwart heeft twee paarden ontwikkeld en g6 gespeeld. Je staat drie tempo’s achter, met een dame die je eigen paard in de weg staat.',
        },
        e11: {
          say: 'Onthoud dus beide kanten. Mikt een dame op jouw veld f7, antwoord dan g6 of dek met je dame op e7. En reken zelf niet op dit mat: zodra de tegenstander het kent, heb je alleen je dame te vroeg naar buiten gebracht en ben je de hele partij met haar op de vlucht.',
        },
      },
      'mat-shilling': {
        title: 'De shillingval',
        summary:
          'Zwart biedt een pion aan. Wie hem slaat, gaat in zeven zetten mat, door de eigen stukken.',
        opening: 'Italiaanse opening',
        risk: 'Een pion',
        theme: 'Stikmat',
        caution:
          'De zet Pd4 is objectief twijfelachtig. Speelt wit Pxd4 in plaats van op e5 te slaan, dan sta je voor niets een pion achter.',
        e1: {
          say: 'Het Italiaans, de meest gespeelde van allemaal. Jij hebt zwart. Deze val werd in de Londense schaakcafés voor een shilling verkocht: je zette die munt in op de partij, en je won hem.',
        },
        e2: {
          say: 'Speel je paard naar d4. Het lijkt verdwaald midden in het niets, en dat is precies het lokaas: het valt het paard op f3 aan en laat je pion op e5 ongedekt.',
          instruction: 'Speel het paard naar d4',
          hint: 'Het paard op c6 maakt een L naar d4.',
        },
        e3: {
          say: 'En wit slaat de pion. Het is de natuurlijke zet: de pion is gratis, en het witte paard stond toch al aangevallen. Het is ook de zet die verliest.',
        },
        e4: {
          say: 'Je dame komt naar g5. Ze valt tegelijk het paard op e5 en de pion op g2 aan, en wit kan ze niet allebei dekken.',
          instruction: 'Speel de dame naar g5',
          hint: 'De dame op d8 loopt de diagonaal af: e7, f6, g5.',
        },
        e5: {
          say: 'Wit zoekt verwikkelingen: het paard slaat op f7 en valt in één zet je dame en je toren aan. Red geen van beide.',
        },
        e6: {
          say: 'Sla de pion op g2 met je dame. Ze bedreigt nu de toren op h1 en heeft zich in het witte kamp genesteld.',
          instruction: 'Sla de pion op g2',
          hint: 'De dame op g5 loopt haar hele lijn af naar g2.',
        },
        e7: {
          say: 'Wit zet de toren op f1, waar de koning hem dekt. Kijk goed naar het veld dat nu bezet is: f1. De witte koning had het nodig.',
        },
        e8: {
          say: 'Sla de pion op e4 terug met schaak. Je dame landt op de lijn van de witte koning.',
          instruction: 'Sla de pion op e4',
          hint: 'De dame op g2 slaat over de diagonaal: f3, e4.',
        },
        e9: {
          say: 'Wit zet de loper ertussen op e2. En die loper is gepend: hij staat tussen jouw dame en de witte koning en kan de hele partij niet meer bewegen.',
        },
        e10: {
          say: 'Je paard op d4, dat iedereen voor een blunder hield, springt naar f3.',
          instruction: 'Speel het paard naar f3',
          hint: 'Het paard op d4 maakt een L naar f3.',
        },
        e11: {
          say: 'Schaakmat. Tel de velden rond de witte koning: d1 zijn dame, d2 zijn pion, e2 zijn loper, f1 zijn toren, f2 zijn pion. Allemaal bezet door zijn eigen troepen. En niemand kan je paard slaan: de loper op e2 is gepend, en de toren op f1 zit vast achter zijn eigen pion.',
        },
        e12: {
          say: 'Het is hetzelfde beeld als het stikmat, van de andere kant gezien: een koning die sneuvelt door zijn eigen verdedigers, met een paard. Vanaf nu herken je het in beide richtingen.',
        },
        e13: {
          say: 'En de variant die de val afslaat, die je van de andere kant moet kennen: het paard slaan in plaats van de pion. Wit ruilt op d4, er is geen dame op g5, geen mat, en wit staat beter.',
        },
        e14: {
          say: 'Twee regels om mee te nemen. Als iemand je in de opening een pion aanbiedt, vraag je dan af waarom voordat je hem slaat. En als je al in de val zit, geef dan meteen materiaal terug, de loper op f7 met schaak, in plaats van achter de vijandelijke dame aan te jagen.',
        },
      },
      'mat-legal': {
        title: 'Het mat van Légal',
        summary: 'Een gepend stuk kan bewegen. Wie dat vergeet, verliest in zeven zetten.',
        opening: 'Philidor-verdediging',
        risk: 'Je dame',
        theme: 'Stikmat',
        caution:
          'Je geeft echt je dame weg. Slaat zwart het aanbod af en trekt de loper terug, dan heb je voor niets geofferd: controleer of alle matstukken klaarstaan voordat je Pxe5 speelt.',
        e1: {
          say: 'De zwarte loper op g4 mikt op je paard op f3, en achter dat paard staat je dame op d1. Het paard is dus gepend: als het beweegt, verlies je je dame.',
        },
        e2: {
          say: 'Alleen is deze penning niet absoluut. Achter het paard staat niet je koning maar je dame, en het paard mag gewoon weg. De enige vraag is of dat negen punten waard is.',
        },
        e3: {
          say: 'Het gepende paard slaat de pion op e5. Tegelijk valt het het paard op c6 aan en opent het de diagonaal van je loper naar f7.',
          instruction: 'Sla de pion op e5 met het paard',
          hint: 'Het paard op f3 springt op de pion op e5.',
        },
        e4: {
          say: 'Zwart heeft de dame geslagen. Negen punten voor, en de partij is in twee zetten verloren. Dat is de hele val: de gulzige zet is de verliezende zet.',
        },
        e5: {
          say: 'De loper offert zich op f7. De koning kan hem niet slaan, je paard op e5 dekt het veld.',
          instruction: 'Sla de pion op f7 met de loper',
          hint: 'De loper op c4 eet de pion op f7 op.',
        },
        e6: {
          say: 'De zwarte koning had maar één legale zet. Hij gaat naar e7, midden tussen zijn eigen stukken, en daar zit hij opgesloten.',
        },
        e7: {
          say: 'Je derde aanvaller komt eraan. Het paard van c3 landt op d5, en niemand kan het verjagen.',
          instruction: 'Speel het paard naar d5',
          hint: 'Het paard op c3 maakt een L naar d5.',
        },
        e8: {
          say: 'Schaakmat, met een loper en twee paarden, tegen een dame. De zwarte koning wordt ingesloten door zijn eigen troepen: zijn dame staat op d8, zijn loper op f8, en jouw drie stukken bestrijken al het andere.',
        },
        e9: {
          say: 'En de variant die alles redt, de enige: het paard terugslaan in plaats van de dame te slaan. Zwart geeft het stuk terug, houdt de koning, en de partij gaat ongeveer gelijk verder. Het cadeau weigeren was genoeg.',
        },
        e10: {
          say: 'Twee dingen om te onthouden. Is een vijandelijk stuk gepend tegen iets anders dan de koning, dan kan het bewegen: kijk altijd wat het bij vertrek dreigt. En als iemand je in de opening een dame aanbiedt, tel dan de stukken die naar je koning kijken voordat je haar slaat.',
        },
      },
    },
    pieges: {
      title: 'Vallen zetten en ontwijken',
      description:
        'Veertien openingsvallen, van beide kanten geleerd: je zet de val tot aan de winst, daarna zie je hem aankomen en ontwijk je hem. Elke val hoort bij een opening die mensen echt spelen, en elke beschrijving zegt wat het kost als niemand bijt.',
      'piege-fegatello': {
        title: 'De Fegatello',
        summary:
          'Twee stukken op f7, een paard weggegeven en de zwarte koning op zet zeven in de open lucht. En dan de ene zet die alles weerlegt.',
        opening: 'Italiaanse opening, Tweepaardenspel',
        risk: 'Een paard',
        theme: 'Koning naar buiten gesleurd',
        caution:
          'Je geeft een stuk voor een aanval, niet voor materiaal. Kent zwart de verdediging Pa5, dan sta je gewoon een stuk achter zonder er iets voor terug te krijgen.',
        e1: {
          say: 'De Fegatello, “gebakken lever” in het Italiaans. Wit geeft een paard op f7 om de zwarte koning naar buiten te sleuren. We beginnen met hem zelf te zetten.',
        },
        e2: {
          say: 'Koningspion, zoals altijd.',
          instruction: 'Speel e4',
        },
        e3: {
          say: 'Paard naar f3, met aanval op e5.',
          instruction: 'Speel het paard naar f3',
        },
        e4: {
          say: 'En de loper naar c4. Kijk goed naar zijn diagonaal: die eindigt op f7.',
          instruction: 'Speel de loper naar c4',
        },
        e5: {
          say: 'Zwart ontwikkelt het paard en let niet op f7. Het is speelbaar, maar je moet weten wat er komt.',
        },
        e6: {
          say: 'Paard naar g5. Nu vallen twee stukken f7 aan, en f7 wordt alleen door de koning gedekt.',
          instruction: 'Speel het paard naar g5',
        },
        e7: {
          say: 'Zwart slaat terug in het centrum. Sla de pion.',
          instruction: 'Sla op d5 met de e-pion',
        },
        e8: {
          say: 'Daar is de fout. Op d5 terugslaan met het paard laat f7 zonder genoeg dekking. De hele val steunt op die ene zet.',
        },
        e9: {
          say: 'Paard slaat f7. Je geeft een stuk weg, en je weet waarom.',
          instruction: 'Sla op f7 met het paard',
        },
        e10: {
          say: 'Dame naar f3. Schaak, en tegelijk valt ze het gepende paard op d5 aan.',
          instruction: 'Speel de dame naar f3',
        },
        e11: {
          say: 'De zwarte koning staat op zet acht midden op het bord, het paard op d5 is twee keer aangevallen, en wit heeft nog alle stukken om te ontwikkelen. Dat is meer dan genoeg voor een stuk.',
        },
        e12: {
          say: 'Nu wisselen we van kant. Jij speelt zwart en moet dat allemaal vermijden.',
        },
        e13: {
          say: 'Antwoord in het centrum.',
          instruction: 'Speel e5',
        },
        e14: {
          say: 'Dek je pion.',
          instruction: 'Speel het paard naar c6',
        },
        e15: {
          say: 'Ontwikkel je koningspaard.',
          instruction: 'Speel het paard naar f6',
        },
        e16: {
          say: 'Het paard komt naar g5. Het enige antwoord is toeslaan in het centrum.',
          instruction: 'Speel d5',
          hint: 'De pion op d7 gaat twee velden vooruit: onderweg valt hij de loper op c4 aan.',
        },
        e17: {
          say: 'En hier is de zet die de hele val weerlegt: paard naar a5. Het valt de loper op c4 aan in plaats van op d5 terug te slaan.',
          instruction: 'Speel het paard van c6 naar a5',
          hint: 'Sla de pion niet terug: daar wacht wit juist op. Ga achter de loper aan.',
        },
        e18: {
          say: 'De loper moet vluchten, f7 wordt nog maar door één stuk aangevallen, en zwart geeft hooguit de pion op d5 terug. Eén zet, en de Fegatello bestaat niet meer.',
        },
      },
      'piege-elephant': {
        title: 'De olifantenval',
        summary:
          'Een pion die vanzelf lijkt te vallen, en een dame die wordt weggegeven om een stuk te winnen. De voordeligste val in het Damegambiet.',
        opening: 'Geweigerd Damegambiet',
        risk: 'Niets',
        theme: 'Overbelaste verdediger',
        caution:
          'Je lokt niets uit: je wacht op slaan op d5, waar wit geen reden voor heeft. Van deze val profiteer je, je zet hem niet.',
        e1: {
          say: 'Deze wordt vaker ondergaan dan gezet. Je speelt zwart en laat wit een pion slaan die niet geslagen kan worden.',
        },
        e2: {
          say: 'Antwoord symmetrisch.',
          instruction: 'Speel d5',
        },
        e3: {
          say: 'Het Damegambiet. Steun je pion op d5 met de e-pion.',
          instruction: 'Speel e6',
        },
        e4: {
          say: 'Ontwikkel je koningspaard.',
          instruction: 'Speel het paard naar f6',
        },
        e5: {
          say: 'De loper pent je paard op f6 tegen je dame. In die penning gaat wit geloven.',
        },
        e6: {
          say: 'Paard van b8 naar d7. Het geeft f6 een extra verdediger, en het zet de val.',
          instruction: 'Speel het paard van b8 naar d7',
          hint: 'Het paard van b8 gaat naar d7, nergens anders heen.',
        },
        e7: {
          say: 'Sla terug met je e-pion.',
          instruction: 'Sla op d5 met de pion van e6',
        },
        e8: {
          say: 'Daar is het. Wit slaat op d5 omdat je paard op f6 gepend is. Alleen is het niet echt gepend: wat erachter staat is minder waard dan wat jij zo gaat winnen.',
        },
        e9: {
          say: 'Sla het paard met je paard op f6. Ja, je verliest de dame.',
          instruction: 'Sla op d5 met het paard van f6',
          hint: 'Het gepende paard beweegt toch. Doe het.',
        },
        e10: {
          say: 'En nu de zet waar de hele val om draait: loper naar b4, schaak.',
          instruction: 'Speel de loper van f8 naar b4',
        },
        e11: {
          say: 'Wit moet de dame ertussen zetten. Sla haar.',
          instruction: 'Sla de dame op d2',
        },
        e12: {
          say: 'En je pakt de loper terug die op jouw veld d8 kampeert.',
          instruction: 'Sla op d8 met de koning',
        },
        e13: {
          say: 'Tel maar na: je gaf een dame en een loper, je kreeg een dame, een paard en een loper terug. Een stuk voor, en de partij is gewonnen. Onthoud de algemene les: een penning tegen de dame verbiedt niet te bewegen, ze vraagt om rekenen.',
        },
      },
      'piege-kieninger': {
        title: 'De Kieningerval',
        summary:
          'Een stikmat op zet acht, midden in de opening, omdat een op de vleugel geslagen pion een lijn opent waar niemand naar had gekeken.',
        opening: 'Boedapestgambiet',
        risk: 'Een pion',
        theme: 'Stikmat',
        caution:
          'Het Boedapest geeft op zet twee een pion en krijgt hem niet altijd terug. Tegen een correcte verdediging speel je een iets slechtere stelling.',
        e1: {
          say: 'Het Boedapestgambiet, en het mooiste openingsmat dat er is. Je speelt zwart.',
        },
        e2: {
          say: 'Eerst paard naar f6.',
          instruction: 'Speel het paard naar f6',
        },
        e3: {
          say: 'En nu het gambiet: e5. Je biedt een pion aan om je stukken te activeren.',
          instruction: 'Speel e5',
        },
        e4: {
          say: 'Paard naar g4. Het gaat achter de pion op e5 aan.',
          instruction: 'Speel het paard van f6 naar g4',
        },
        e5: {
          say: 'Wit dekt de pion. Breng een tweede aanvaller.',
          instruction: 'Speel het paard naar c6',
        },
        e6: {
          say: 'Loper naar b4, schaak. Geen loze zet: hij dwingt wit om het paard van b1 ertussen te zetten.',
          instruction: 'Speel de loper naar b4',
        },
        e7: {
          say: 'Dame naar e7. Ze gaat op de e-lijn staan. Onthoud die lijn, het hele mat zit daar.',
          instruction: 'Speel de dame naar e7',
        },
        e8: {
          say: 'Wit valt je loper aan met a3. Een natuurlijke zet, en het is de fout: wit is bezig op de vleugel terwijl de eigen koning nog in het centrum staat.',
        },
        e9: {
          say: 'Negeer de loper. Sla de pion op e5 terug met het paard van g4.',
          instruction: 'Sla op e5 met het paard van g4',
          hint: 'Het is het paard van g4 dat slaat, niet dat op c6.',
        },
        e10: {
          say: 'Wit slaat de loper. Nu: paard naar d3. Schaakmat.',
          instruction: 'Speel het paard van e5 naar d3',
          hint: 'Het paard op e5 springt naar d3. Kijk naar de e-lijn voordat je twijfelt.',
        },
        e11: {
          say: 'Stikmat. De koning heeft geen veld: zijn dame, zijn loper en zijn paard staan om hem heen. En de pion op e2 kan het paard niet slaan, want als hij e2 verlaat gaat de lijn open voor jouw dame op e7.',
        },
      },
      'piege-lasker': {
        title: 'De Laskerval',
        summary:
          'De enige openingsval waarin promoveren tot dame verliest en promoveren tot paard wint. Een minorpromotie, op zet zeven.',
        opening: 'Geweigerd Damegambiet, Albins tegengambiet',
        risk: 'Een pion',
        theme: 'Minorpromotie',
        caution:
          'Het Albin is een gambiet: je geeft een pion zonder garantie. De val werkt alleen als wit op zet vijf het natuurlijke Ld2 speelt.',
        e1: {
          say: 'Albins tegengambiet. Je speelt zwart, en aan het eind promoveer je een pion tot paard, niet tot dame.',
        },
        e2: {
          say: 'Antwoord d5.',
          instruction: 'Speel d5',
        },
        e3: {
          say: 'En het Albin: e5.',
          instruction: 'Speel e5',
        },
        e4: {
          say: 'Speel je d-pion op naar d4. Daar is hij heel moeilijk weg te krijgen.',
          instruction: 'Speel d4',
        },
        e5: {
          say: 'Wit speelt e3 om van de pion op d4 af te komen. Dat is de fout in deze val: de zet opent een diagonaal naar de witte koning.',
        },
        e6: {
          say: 'Loper naar b4, schaak.',
          instruction: 'Speel de loper naar b4',
        },
        e7: {
          say: 'Sla op e3 met je pion van d4.',
          instruction: 'Sla op e3',
        },
        e8: {
          say: 'Wit slaat je loper en denkt goed te staan. Intussen is je pion op e3 twee velden van promotie verwijderd, en f2 wordt alleen door de koning vastgehouden.',
        },
        e9: {
          say: 'Sla op f2, schaak.',
          instruction: 'Sla op f2 met de pion van e3',
        },
        e10: {
          say: 'En nu de zet waar deze les om draait: sla het paard op g1 en promoveer tot **paard**. Met schaak.',
          instruction: 'Sla op g1 en promoveer tot paard',
          hint: 'Op het veld g1 staat het witte paard. Kies bij de promotie het paard, niet de dame.',
        },
        e11: {
          say: 'De toren slaat terug. Loper naar g4, schaak, en de witte dame is verloren.',
          instruction: 'Speel de loper naar g4',
        },
        e12: {
          say: 'De koning staat schaak over de diagonaal, en wat hij ook doet, de loper slaat de dame op d1. Promoveren tot dame had ook schaak gegeven, maar wit had haar geslagen en er was niets overgebleven. Dit is de enige minorpromotie in de opening die je moet kennen.',
        },
      },
      'piege-arche-de-noe': {
        title: 'De ark van Noach',
        summary:
          'Drie zwarte pionnen rukken op, en de witte loper heeft geen enkel veld meer. De oudste val in het Spaans.',
        opening: 'Spaanse opening',
        risk: 'Niets',
        theme: 'Ingesloten stuk',
        caution:
          'De witte loper moet naar b3 terug, en je a- en b-pion moeten zonder tegenspel kunnen oprukken. Dat gebeurt niet tegen iedereen.',
        e1: {
          say: 'De Spaanse opening. Je speelt zwart en gaat de witte loper met pionnen insluiten. Het heet de ark van Noach omdat de val zo oud is als de zondvloed.',
        },
        e2: {
          say: 'Antwoord e5.',
          instruction: 'Speel e5',
        },
        e3: {
          say: 'Dek je pion.',
          instruction: 'Speel het paard naar c6',
        },
        e4: {
          say: 'De loper op b5 valt de verdediger van e5 aan. Verjaag hem met a6.',
          instruction: 'Speel a6',
        },
        e5: {
          say: 'Steun je pion op e5 een tweede keer.',
          instruction: 'Speel d6',
        },
        e6: {
          say: 'Wit opent het centrum. Antwoord b5: de loper komt al velden tekort.',
          instruction: 'Speel b5',
        },
        e7: {
          say: 'De loper schuilt op b3. Kijk naar zijn vluchtvelden: a2 en c2 zijn bezet door zijn eigen pionnen, a4 en c4 worden straks door de jouwe bestreken. Hij heeft niets meer.',
        },
        e8: {
          say: 'Ruil in het centrum: paard slaat d4.',
          instruction: 'Sla op d4 met het paard',
        },
        e9: {
          say: 'Sla terug met je pion.',
          instruction: 'Sla op d4 met de pion van e5',
        },
        e10: {
          say: 'Daar is de fout: de dame slaat terug op d4, in plaats van dat wit voor de loper zorgt. Nu jaag je op haar, en elke zet die haar verjaagt brengt je pionnen dichter bij de loper.',
        },
        e11: {
          say: 'Pion naar c5: hij valt de dame aan.',
          instruction: 'Speel c5',
        },
        e12: {
          say: 'Loper naar e6: je verjaagt haar weer en ontwikkelt je tegelijk.',
          instruction: 'Speel de loper naar e6',
        },
        e13: {
          say: 'Zet je loper tussen het schaak.',
          instruction: 'Speel de loper naar d7',
        },
        e14: {
          say: 'En de laatste pion: c4. De loper op b3 zit in het net.',
          instruction: 'Speel c4',
        },
        e15: {
          say: 'De loper heeft geen veld: zijn eigen pionnen blokkeren a2 en c2, de jouwe bestrijken a4 en c4. Hij valt op de volgende zet. Onthoud het mechanisme en niet de zetvolgorde: pionnen kunnen een stuk vangen, en een loper die zich op een vleugel terugtrekt is vaak al verloren.',
        },
      },
      'piege-englund': {
        title: 'De Englundval',
        summary:
          'Je geeft op zet één een pion, en als wit de loper natuurlijk ontwikkelt, gaat het op zet acht mat.',
        opening: 'Englundgambiet',
        risk: 'Een pion',
        theme: 'Mat op de onderste rij',
        caution:
          'Deze val kost meteen een pion, en een goede speler geeft hem niet terug. Komt op zet zes Pc3, dan sta je slechter en heb je er niets voor. Bewaar hem voor snelle partijen.',
        e1: {
          say: 'Wit opent met d4. Het Englundgambiet biedt meteen een pion aan en zet een val die in mat eindigt.',
        },
        e2: {
          say: 'Speel e5. Wit gaat hem slaan, en dat willen we precies.',
          instruction: 'Speel e5',
        },
        e3: {
          say: 'De pion is weg. We winnen hem niet terug: we vallen aan. Paard naar c6, tegen de pion op e5.',
          instruction: 'Speel het paard naar c6',
        },
        e4: {
          say: 'Wit dekt met het paard op f3. Voeg nog een aanvaller toe: dame naar e7.',
          instruction: 'Speel de dame naar e7',
        },
        e5: {
          say: 'Wit dekt opnieuw met de loper op f4. Nu slaat de dame toe op b4: schaak, en ze raakt tegelijk de loper op f4 en de pion op b2.',
          instruction: 'Speel de dame naar b4, met schaak',
        },
        e6: {
          say: 'Wit zet de loper ertussen op d2. Sla de pion op b2: je dame loopt het witte kamp in.',
          instruction: 'Sla op b2 met de dame',
        },
        e7: {
          say: 'Hier is de fout. De loper komt naar c3 om je dame aan te vallen en de lijn te sluiten. Het ziet er sterk uit. Het verliest.',
        },
        e8: {
          say: 'Loper naar b4. Je pent de loper op c3 tegen de koning: hij kan niet bewegen, en je dame is veilig.',
          instruction: 'Speel de loper naar b4',
          hint: 'De loper op f8 komt naar b4, op de diagonaal naar de witte koning op e1.',
        },
        e9: {
          say: 'Wit dekt de loper met de dame. Sla hem toch.',
          instruction: 'Sla op c3 met de loper',
        },
        e10: {
          say: 'Wit slaat terug met de dame, en het veld c1 is leeg. Dame naar c1: schaakmat.',
          instruction: 'Speel de dame naar c1',
          hint: 'De witte onderste rij wordt geblokkeerd door het eigen paard op b1. De toren op a1 kan niet te hulp komen.',
        },
        e11: {
          say: 'Kijk waarom het mat is: het paard op b1 heeft nooit bewogen, en het houdt de eigen toren op a1 van c1 weg. De koning heeft geen uitweg en geen verdediger. Mat op de onderste rij, in acht zetten.',
        },
        e12: {
          say: 'Nu speel je wit, met de zwarte dame op b2. De loper naar c3 verliest. Er is een zet die houdt.',
        },
        e13: {
          say: 'Paard naar c3. Het blokkeert de diagonaal net als de loper, maar het kan niet op dezelfde dodelijke manier tegen de koning worden gepend.',
          instruction: 'Speel het paard naar c3',
          hint: 'Er moet een licht stuk naar c3. Niet het stuk dat je denkt.',
        },
        e14: {
          say: 'De loper komt toch naar b4, maar de penning is niet meer dodelijk: je toren op a1 houdt de onderste rij en je dame zit niet opgesloten. Je blijft een pion voor. De algemene les: als iemand heel vroeg een pion aanbiedt, is niet de pion het gevaar maar het stuk dat je wordt uitgenodigd te verzetten.',
        },
      },
      'piege-canne-a-peche': {
        title: 'De hengel',
        summary:
          'Je hangt een paard op g4 als aas, zet de pion op h5, en wie bijt gaat mat over de h-lijn.',
        opening: 'Spaanse opening',
        risk: 'Een paard',
        theme: 'Open lijn naar de gerokeerde koning',
        caution:
          'Slaat wit het paard niet, dan heb je een hangend paard en een opgespeelde h-pion voor niets. De val werkt alleen tegen iemand die uit een reflex slaat.',
        e1: {
          say: 'De hengel: een paard op g4 is het aas, en de pion op h5 is de lijn. Wie bijt, opent de h-lijn naar de eigen koning.',
        },
        e2: {
          say: 'We beginnen met een heel gewoon Spaans. Antwoord in het centrum.',
          instruction: 'Speel e5',
        },
        e3: {
          say: 'Dek je pion met het paard.',
          instruction: 'Speel het paard naar c6',
        },
        e4: {
          say: 'De loper komt naar b5. Ontwikkel je koningspaard.',
          instruction: 'Speel het paard naar f6',
        },
        e5: {
          say: 'Wit rokeert. Nu het aas: paard naar g4. Het dreigt bijna niets, en het kan worden aangevallen.',
          instruction: 'Speel het paard naar g4',
        },
        e6: {
          say: 'De pion op h3 valt je paard aan. Normaal trek je het terug. Jij laat het staan.',
        },
        e7: {
          say: 'Speel h5. Je dekt het paard één keer, en vooral bereid je het openen van de h-lijn voor.',
          instruction: 'Speel h5',
          hint: 'De pion op h7 gaat twee velden vooruit. Het paard blijft staan.',
        },
        e8: {
          say: 'Het paard is geslagen. Sla terug met de h-pion: de h-lijn gaat open, en je toren op h8 kijkt al naar de witte koning.',
          instruction: 'Sla op g4 met de h-pion',
        },
        e9: {
          say: 'Het witte paard gaat terug naar e1 om h4 te dekken. Breng de dame toch naar h4.',
          instruction: 'Speel de dame naar h4',
        },
        e10: {
          say: 'Wit speelt f3 om je pion te verjagen. Speel hem op naar g3: hij valt h2 aan, het veld dat je dame wil.',
          instruction: 'Speel g3',
          hint: 'De pion op g4 gaat één veld vooruit. Hij slaat niets, hij dekt.',
        },
        e11: {
          say: 'Dame naar h2. De pion op g3 dekt haar, de koning kan niet slaan en heeft geen veld. Mat.',
          instruction: 'Speel de dame naar h2',
        },
        e12: {
          say: 'Het mechanisme reikt veel verder dan deze val: een pion die het veld dekt waar de dame landt, maakt van een gewoon schaak een mat. Hier is het de pion op g3, en die kwam van een paard dat drie zetten eerder was weggegeven.',
        },
        e13: {
          say: 'Je speelt wit. Het paard op g4 is aangevallen en door h5 gedekt. Slaan opent je eigen h-lijn. Sla het niet.',
        },
        e14: {
          say: 'Speel d4, in het centrum. Je negeert het aas en opent je stelling: altijd het juiste antwoord op een voorbarige vleugelaanval.',
          instruction: 'Speel d4',
          hint: 'Beantwoord een vleugelaanval met een zet in het centrum.',
        },
        e15: {
          say: 'Het paard gaat op jacht op f2, maar dat is maar een pion, en je stelling is gezond. Onthoud de regel: een vleugelaanval beantwoord je in het centrum. Dat werkt in beide richtingen.',
        },
      },
      'piege-damiano': {
        title: 'De Damianoverdediging',
        summary:
          'Zwart dekt de pion met f6. Je geeft een paard en krijgt vier zetten later een toren terug.',
        opening: 'Open spel',
        risk: 'Niets',
        theme: 'Koning zonder vluchtveld',
        caution:
          'Dit is geen val die je zet: het is een straf die je moet kunnen uitdelen als de kans komt. f6 is een slechte zet, geen lokaas.',
        e1: {
          say: 'De Damianoverdediging is geen verdediging, het is een fout. Maar onder de 1000 komt ze zo vaak voor dat je moet weten hoe je haar afstraft.',
        },
        e2: {
          say: 'Koningspion.',
          instruction: 'Speel e4',
        },
        e3: {
          say: 'Paard naar f3, met aanval op e5.',
          instruction: 'Speel het paard naar f3',
        },
        e4: {
          say: 'En daar is f6. Zwart dekt de pion met de ene zet die de eigen koning f6 ontneemt en jouw dame de diagonaal naar e8 opent.',
        },
        e5: {
          say: 'Sla op e5 met het paard. Je geeft het weg, en je weet waarom.',
          instruction: 'Sla op e5 met het paard',
          hint: 'Het paard op f3 slaat de pion op e5. Ja, het wordt meteen teruggeslagen.',
        },
        e6: {
          say: 'Zwart heeft teruggeslagen. Dame naar h5, schaak. De koning heeft geen veld: f6 is bezet door zijn eigen pion.',
          instruction: 'Speel de dame naar h5, met schaak',
        },
        e7: {
          say: 'Zwart zet g6 ertussen. Sla de pion op e5 met schaak, en kijk naar de diagonaal: je dame mikt nu op de toren op h8.',
          instruction: 'Sla op e5 met de dame',
        },
        e8: {
          say: 'Zwart zet de dame tussen het schaak. Sla de toren.',
          instruction: 'Sla op h8 met de dame',
          hint: 'De dame op e5 gaat via f6 en g7 naar h8.',
        },
        e9: {
          say: 'Tel maar na: je gaf een paard, je sloeg twee pionnen en een toren. Dat is duidelijke winst, en de zwarte stelling is een puinhoop.',
        },
        e10: {
          say: 'Nu speel je zwart, en het paard heeft net op e5 geslagen. Terugslaan met de pion verliest. Er is een zet die houdt.',
        },
        e11: {
          say: 'Dame naar e7. Je slaat niet terug: je valt het paard aan door het tegen de pion op e4 te pennen, en je houdt je koning gedekt.',
          instruction: 'Speel de dame naar e7',
          hint: 'Sla het paard niet. Val het aan.',
        },
        e12: {
          say: 'Het paard moet weg, en daarna win je de pion op e4. Je staat nog iets slechter, maar je leeft. De les: als iemand je dicht bij je koning een stuk cadeau geeft, reken dan eerst uit wat er gebeurt als je het niet slaat.',
        },
      },
      'piege-petroff': {
        title: 'De Russische val',
        summary:
          'Zwart doet je zetten één keer te vaak na. Een aftrekschaak, en de zwarte dame valt.',
        opening: 'Russische verdediging',
        risk: 'Niets',
        theme: 'Aftrekschaak',
        caution:
          'Zwart heeft een eenvoudige, bekende verdediging. Reken hier niet op tegen iemand die het Russisch echt speelt: het is een val tegen nadoen, niet tegen theorie.',
        e1: {
          say: 'Het Russisch: zwart beantwoordt een paard met een paard. Het idee is gezond, maar één zet te veel nadoen kost de dame.',
        },
        e2: {
          say: 'Koningspion.',
          instruction: 'Speel e4',
        },
        e3: {
          say: 'Paard naar f3. Het antwoord is paard naar f6: zwart dekt de eigen pion niet, maar valt de jouwe aan.',
          instruction: 'Speel het paard naar f3',
        },
        e4: {
          say: 'Sla op e5. De verleiding is groot om symmetrisch terug te slaan.',
          instruction: 'Sla op e5 met het paard',
        },
        e5: {
          say: 'En zwart heeft op e4 geslagen. Dat is de klassieke fout: beide paarden staan in het centrum, maar jij bent aan zet.',
        },
        e6: {
          say: 'Dame naar e2. Ze komt op de lijn van de zwarte koning, met je eigen paard ertussen, en dat is precies wat je wilt.',
          instruction: 'Speel de dame naar e2',
          hint: 'Zet je dame op één lijn met de zwarte koning, op de e-lijn.',
        },
        e7: {
          say: 'Het zwarte paard gaat terug naar f6. Nu staat er tussen jouw dame en de zwarte koning alleen nog je paard op e5. Als het beweegt, is het schaak.',
        },
        e8: {
          say: 'Paard naar c6. Aftrekschaak, en bij aankomst valt het paard de zwarte dame aan.',
          instruction: 'Speel het paard naar c6',
          hint: 'Het paard op e5 vertrekt met aanval op de dame op d8 en onthult het schaak van jouw dame.',
        },
        e9: {
          say: 'Zwart moet het schaak beantwoorden. De dame hangt nog steeds.',
          instruction: 'Sla de dame op d8',
        },
        e10: {
          say: 'Een dame voor een paard. Het mechanisme om te onthouden: een stuk dat met aftrekschaak vertrekt kan overal heen, ook naar een gedekt veld.',
        },
        e11: {
          say: 'Je speelt zwart. Je paard staat op e4, de witte dame op e2, en je koning staat erachter. Het paard terugtrekken verliest de dame.',
        },
        e12: {
          say: 'Dame naar e7. Je zet je dame voor je koning: vertrekt nu het witte paard, dan is er geen aftrekschaak op de koning, alleen een dameruil.',
          instruction: 'Speel de dame naar e7',
          hint: 'Verzet het paard niet. Bescherm de e-lijn op een andere manier.',
        },
        e13: {
          say: 'Wit moet terug, je wint de pion terug, en de partij is gelijk. Onthoud: wordt je stuk gepend door een dame in de verte, dan is het antwoord vaak je eigen dame ertussen zetten, niet weglopen.',
        },
      },
      'piege-mortimer': {
        title: 'De Mortimerval',
        summary:
          'Je trekt expres een ontwikkeld paard terug om een pion aan te bieden. Wie hem slaat, verliest een stuk.',
        opening: 'Spaanse opening',
        risk: 'Een pion en een tempo',
        theme: 'Dubbele aanval met schaak',
        caution:
          'Het paard terugtrekken naar e7 is objectief een slechte zet: je verliest een tempo en blokkeert je eigen loper. Slaat wit het aanbod af, dan sta je gewoon slechter.',
        e1: {
          say: 'De Mortimerval vraagt een lelijke zet van je: een ontwikkeld paard terugtrekken, om een pion aan te bieden die niet geslagen kan worden.',
        },
        e2: {
          say: 'Een gewoon Spaans. Antwoord in het centrum.',
          instruction: 'Speel e5',
        },
        e3: {
          say: 'Dek je pion.',
          instruction: 'Speel het paard naar c6',
        },
        e4: {
          say: 'Loper naar b5. Ontwikkel je koningspaard.',
          instruction: 'Speel het paard naar f6',
        },
        e5: {
          say: 'Wit speelt rustig d3. Kijk goed: het veld d2 is nu leeg, en de diagonaal a5-e1 loopt door tot de witte koning. De hele val zit precies daar.',
        },
        e6: {
          say: 'Trek je paard van c6 terug naar e7. Je geeft de pion op e5 op. Dat is met opzet.',
          instruction: 'Speel het paard van c6 naar e7',
          hint: 'Het paard dat teruggaat is dat op c6, niet dat op f6.',
        },
        e7: {
          say: 'De pion is geslagen. Speel c6: je valt de witte loper aan, en vooral maak je het veld a5 vrij voor je dame.',
          instruction: 'Speel c6',
          hint: 'De pion op c7 gaat één veld vooruit en valt de loper op b5 aan.',
        },
        e8: {
          say: 'De loper gaat terug naar c4, en b5 is vrij. Dame naar a5: schaak, en ze kijkt over de vijfde rij naar het paard op e5.',
          instruction: 'Speel de dame naar a5, met schaak',
        },
        e9: {
          say: 'Wit zet het paard ertussen op c3. Sla het paard op e5.',
          instruction: 'Sla op e5 met de dame',
        },
        e10: {
          say: 'Een stuk voor een pion. De zet die alles mogelijk maakt is d3: zonder die zet was a5 geen schaak en bestond de val niet.',
        },
        e11: {
          say: 'Je speelt wit. Het zwarte paard is net teruggegaan naar e7 en de pion op e5 is gratis. Sla hem niet.',
        },
        e12: {
          say: 'Rokeer. Je negeert de vergiftigde pion en brengt je koning in veiligheid: wat zwart je net cadeau gaf is een tempo, geen pion.',
          instruction: 'Rokeer kort',
          hint: 'De pion op e5 is lokaas. Speel de gezondste zet van de stelling.',
        },
        e13: {
          say: 'Je koning staat veilig, het zwarte paard heeft twee zetten verloren, en de pion op e5 valt later onder goede voorwaarden. De regel: een pion die wordt aangeboden met een zet die slecht lijkt, is bijna altijd vergiftigd.',
        },
      },
      'piege-siberien': {
        title: 'De Siberische val',
        summary:
          'Tegen het Smith-Morragambiet ontmoeten je dame en een paard elkaar op h2. Het mat komt op zet tien.',
        opening: 'Siciliaans, Smith-Morragambiet',
        risk: 'Niets: je staat al een pion voor',
        theme: 'Gesteund damemat',
        caution:
          'De val werkt alleen als wit op zet negen h3 speelt. Wie het Smith-Morra kent speelt g3, en je krijgt niets, maar je houdt je pion.',
        e1: {
          say: 'Het Smith-Morragambiet: wit geeft een pion voor ontwikkeling. De Siberische val is de straf voor wie het speelt zonder het te kennen.',
        },
        e2: {
          say: 'Het Siciliaans.',
          instruction: 'Speel c5',
        },
        e3: {
          say: 'Wit speelt d4. Sla.',
          instruction: 'Sla op d4 met de c-pion',
        },
        e4: {
          say: 'En daar is het gambiet: c3, een tweede pion aangeboden om lijnen te openen. We nemen het aan.',
        },
        e5: {
          say: 'Sla op c3.',
          instruction: 'Sla op c3 met de d-pion',
        },
        e6: {
          say: 'Wit slaat terug met het paard. Ontwikkel het jouwe.',
          instruction: 'Speel het paard naar c6',
        },
        e7: {
          say: 'Speel e6. Stevig, en het maakt je koningsloper vrij.',
          instruction: 'Speel e6',
        },
        e8: {
          say: 'De witte loper komt naar c4. Dame naar c7: ze staat op de diagonaal die recht naar h2 loopt, achter de straks gerokeerde koning.',
          instruction: 'Speel de dame naar c7',
          hint: 'De dame komt naar c7, op de diagonaal c7-h2.',
        },
        e9: {
          say: 'Wit rokeert. Ontwikkel je koningspaard.',
          instruction: 'Speel het paard naar f6',
        },
        e10: {
          say: 'Wit speelt dame naar e2. Nu het aas: paard naar g4. Het dekt het veld h2, waar je dame heen wil.',
          instruction: 'Speel het paard naar g4',
          hint: 'Het paard op f6 springt naar g4. Kijk welk veld het bij aankomst dekt.',
        },
        e11: {
          say: 'Wit speelt h3 om het te verjagen. Dat is de fout: de pion verlaat h2, en je dame hoeft daar alleen nog te landen, mits je een tempo wint.',
        },
        e12: {
          say: 'Paard naar d4. Je trekt niet terug: je valt de witte dame aan en wint precies het tempo dat je nodig hebt.',
          instruction: 'Speel het paard van c6 naar d4',
          hint: 'Het paard op c6 springt naar d4 en valt de dame op e2 aan.',
        },
        e13: {
          say: 'Je paard wordt geslagen. Dame naar h2: het paard op g4 dekt haar, de koning kan niet slaan. Mat.',
          instruction: 'Speel de dame naar h2',
        },
        e14: {
          say: 'Twee stukken zijn genoeg, als het ene het veld dekt waar het andere landt. Het is het voordeligste patroon in het schaken, en je zult het overal zien.',
        },
        e15: {
          say: 'Je speelt wit. Het zwarte paard is net op g4 geland en de zwarte dame loert op h2. h3 verliest ter plekke.',
        },
        e16: {
          say: 'Speel g3. De pion stapt in de diagonaal c7-h2: de dame heeft geen weg meer, en de val bestaat niet meer.',
          instruction: 'Speel g3',
          hint: 'Verjaag het paard niet. Snijd de diagonaal van de dame af.',
        },
        e17: {
          say: 'De dreiging is dood en je kunt verder met je gambiet. Onthoud het algemene antwoord: tegen een batterij van dame en stuk is de lijn blokkeren beter dan het stuk verjagen.',
        },
      },
      'piege-francaise-avance': {
        title: 'De val in de Franse doorschuifvariant',
        summary:
          'Je valt de pion op d4 drie keer aan. Ontwikkelt wit de loper naar d3, dan stort de keten in en win je een pion.',
        opening: 'Franse verdediging, Doorschuifvariant',
        risk: 'Niets',
        theme: 'Overbelaste verdediger',
        caution:
          'Deze val wint een pion, geen stuk. Daar staat tegenover dat hij voortdurend voorkomt, en de verliezende zet Ld3 is volkomen natuurlijk.',
        e1: {
          say: 'De Franse doorschuifvariant. Wit zet het centrum vast, en de hele partij draait om één pion: die op d4.',
        },
        e2: {
          say: 'Het Frans begint met e6.',
          instruction: 'Speel e6',
        },
        e3: {
          say: 'En d5, om het centrum aan te vechten.',
          instruction: 'Speel d5',
        },
        e4: {
          say: 'Wit speelt e5 en sluit het centrum. De witte pion op e5 wordt door d4 gedekt, en d4 is het echte doelwit van de hele variant.',
        },
        e5: {
          say: 'Val de basis aan: c5.',
          instruction: 'Speel c5',
        },
        e6: {
          say: 'Wit dekt met c3. Voeg een aanvaller toe: paard naar c6.',
          instruction: 'Speel het paard naar c6',
        },
        e7: {
          say: 'En de derde: dame naar b6. De pion op d4 is drie keer aangevallen en twee keer gedekt.',
          instruction: 'Speel de dame naar b6',
          hint: 'De dame komt naar b6, op de diagonaal die op d4 en f2 mikt.',
        },
        e8: {
          say: 'Hier is de fout: loper naar d3. Het lijkt ontwikkeling, maar het pakt het veld van het paard op b1 af en dekt niets op d4.',
        },
        e9: {
          say: 'Sla op d4.',
          instruction: 'Sla op d4 met de c-pion',
        },
        e10: {
          say: 'Wit slaat terug met de c-pion. Sla nog een keer, met het paard.',
          instruction: 'Sla op d4 met het paard',
          hint: 'Het paard op c6 slaat op d4, ook al wordt het meteen teruggeslagen.',
        },
        e11: {
          say: 'En jij slaat terug met de dame. Ze landt op d4 en valt meteen de loper op d3 aan.',
          instruction: 'Sla op d4 met de dame',
        },
        e12: {
          say: 'Een schone pion, en de witte loper moet ook nog weg. Het mechanisme: tel de aanvallers en verdedigers van een pion, en sla toe zodra de telling omslaat.',
        },
        e13: {
          say: 'Je speelt wit. De pion op d4 is drie keer aangevallen. Ld3 verliest een pion. Vind de zet die de telling in stand houdt.',
        },
        e14: {
          say: 'Loper naar e2. Bescheiden, maar het laat d3 vrij voor het paard en haalt geen verdediger weg van d4.',
          instruction: 'Speel de loper naar e2',
          hint: 'De loper op f1 komt naar buiten, maar niet naar het veld dat het actiefst lijkt.',
        },
        e15: {
          say: 'De telling klopt en de stelling blijft speelbaar. Onthoud: in een gesloten structuur is het actiefste veld niet altijd het juiste, het aantal verdedigers beslist.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'De val in het Aangenomen Damegambiet',
        summary:
          'Zwart slaat je pion op c4 en probeert hem met b5 te houden. Twee zetten later sla je de zwarte toren.',
        opening: 'Aangenomen Damegambiet',
        risk: 'Een pion',
        theme: 'Open lange diagonaal',
        caution:
          'De val werkt alleen als zwart b5 speelt en daarna op b5 terugslaat met de c-pion. Wie correct speelt geeft de pion terug, en er gebeurt niets.',
        e1: {
          say: 'Het Damegambiet: je biedt de pion op c4 aan. Hem slaan is prima speelbaar, hem proberen te houden niet.',
        },
        e2: {
          say: 'We beginnen met d4.',
          instruction: 'Speel d4',
        },
        e3: {
          say: 'En c4, het gambiet. Zwart slaat.',
          instruction: 'Speel c4',
        },
        e4: {
          say: 'Speel rustig e3. Je bereidt voor de pion met je loper terug te winnen, en je wacht af of zwart hem probeert te houden.',
          instruction: 'Speel e3',
          hint: 'Een bescheiden pionzet die de diagonaal van de loper op f1 opent.',
        },
        e5: {
          say: 'En daar is b5. Zwart wil de pion koste wat kost houden. Kijk wat dat net heeft gedaan: het veld b7 is leeg, en de lange diagonaal loopt naar de toren op a8.',
        },
        e6: {
          say: 'a4. Je valt de keten bij de basis aan.',
          instruction: 'Speel a4',
        },
        e7: {
          say: 'Zwart dekt met c6. Sla op b5.',
          instruction: 'Sla op b5 met de a-pion',
        },
        e8: {
          say: 'Zwart slaat terug met de c-pion, en dat is de beslissende fout. Nu is ook het veld c6 leeg: de diagonaal f3-a8 is helemaal vrij.',
        },
        e9: {
          say: 'Dame naar f3. Ze kijkt dwars over het bord naar de toren op a8.',
          instruction: 'Speel de dame naar f3',
          hint: 'De dame komt naar f3, op de diagonaal via e4, d5, c6 en b7.',
        },
        e10: {
          say: 'Zwart zet het paard ertussen op c6, maar niets dekt het. Sla het met schaak.',
          instruction: 'Sla op c6 met de dame',
        },
        e11: {
          say: 'Zwart zet de loper ertussen op d7. Sla de toren.',
          instruction: 'Sla op a8 met de dame',
        },
        e12: {
          say: 'Een toren voor een pion. De les geldt voor elk gambiet: niet de geslagen pion is het probleem, maar de reeks pionzetten die je verzint om hem te houden.',
        },
        e13: {
          say: 'Je speelt zwart, je hebt de pion op c4, en wit speelt a4. Dekken met c6 opent de diagonaal. Er is iets veel beters.',
        },
        e14: {
          say: 'Speel e6. Je laat de pion los en ontwikkelt je: zo is het Aangenomen Damegambiet altijd gespeeld.',
          instruction: 'Speel e6',
          hint: 'Stop met het dekken van de pion. Open je koningsloper.',
        },
        e15: {
          say: 'Wit wint de pion terug, je hebt een gezonde stelling, en je toren op a8 staat er nog. Een pion op het juiste moment teruggeven is beter dan hem op het verkeerde moment houden.',
        },
      },
      'piege-ecossaise': {
        title: 'De Schotse val',
        summary:
          'Wit ruilt te vroeg op c6. Je dame raakt tegelijk f2 en het paard, en je komt eruit met een pion meer en een witte koning die in het midden vastzit.',
        opening: 'Schotse opening',
        risk: 'Niets',
        theme: 'Dubbele aanval met de dame',
        caution:
          'Deze val wint een pion en het rokaderecht van wit, geen stuk. Wit heeft een betere verdediging dan die hier: de winst is bescheiden, maar echt.',
        e1: {
          say: 'Het Schots opent het centrum heel vroeg. Dat geeft beide kanten spel, en het laat één kwetsbaar veld achter: f2.',
        },
        e2: {
          say: 'Antwoord in het centrum.',
          instruction: 'Speel e5',
        },
        e3: {
          say: 'Dek je pion.',
          instruction: 'Speel het paard naar c6',
        },
        e4: {
          say: 'Wit speelt d4, het Schots. Sla.',
          instruction: 'Sla op d4 met de e-pion',
        },
        e5: {
          say: 'Wit slaat terug met het paard. Loper naar c5: hij komt naar buiten en mikt op f2, het zwakste veld in het witte kamp.',
          instruction: 'Speel de loper naar c5',
        },
        e6: {
          say: 'En hier is de fout: wit ruilt op c6. Het lijkt onschuldig, maar het geeft de dekking van f2 op en laat een paard ongedekt.',
        },
        e7: {
          say: 'Dame naar f6. Ze valt in één zet f2 en het paard op c6 aan.',
          instruction: 'Speel de dame naar f6',
          hint: 'De dame komt naar f6: kijk naar de f-lijn en de zesde rij.',
        },
        e8: {
          say: 'Wit dekt f2 met de dame op d2. Het paard op c6 is nu helemaal ongedekt, maar er is iets beters dan het slaan.',
        },
        e9: {
          say: 'Sla op f2 met schaak. Je geeft je dame weg, en je weet wat je terugkrijgt.',
          instruction: 'Sla op f2 met de dame, met schaak',
          hint: 'Tel de stukken die gaan vallen voordat je over de zet oordeelt.',
        },
        e10: {
          say: 'Wit slaat terug. Loper naar f2, weer schaak, en deze keer sla je de witte dame.',
          instruction: 'Sla op f2 met de loper',
        },
        e11: {
          say: 'De koning slaat terug. En nu win je het paard op c6 terug.',
          instruction: 'Sla op c6 met de d-pion',
        },
        e12: {
          say: 'Tel op: een pion meer, en de witte koning in het midden, die nooit meer kan rokeren. Dat is weinig en het is veel: op dit niveau verliest een koning die nooit rokeert vaak vanzelf.',
        },
        e13: {
          say: 'Je speelt wit, paard op d4, zwarte loper op c5. Ruilen op c6 geeft een pion weg. Ontwikkel je liever.',
        },
        e14: {
          say: 'Loper naar e3. Je dekt je paard op d4, versterkt f2 indirect en biedt ruil aan van de loper die je hindert.',
          instruction: 'Speel de loper naar e3',
          hint: 'Ontwikkel de dameloper en steun daarbij het paard op d4.',
        },
        e15: {
          say: 'De zwarte dame komt naar f6, maar f2 is gedekt en niets hangt. Onthoud: een ruil die “vereenvoudigt” is vaak een cadeau in tempo, kijk wat hij niet langer dekt.',
        },
      },
    },
    repertoire: {
      title: 'De openingen begrijpen',
      description:
        'De zes openingen die je het vaakst tegenkomt, uitgelegd aan de hand van hun ideeën en niet van hun varianten. Het doel: weten wat je op zet 8 moet doen, ook als de tegenstander niet volgens het boekje heeft gespeeld.',
      italienne: {
        title: 'De Italiaanse opening',
        summary: 'De oudste, de natuurlijkste. Alle stukken richting centrum, zonder omwegen.',
        e1: {
          say: 'Het Italiaans is de meest directe ontwikkeling die er is. Pion in het centrum, paard, loper. Drie zetten, drie principes gerespecteerd.',
        },
        e2: {
          say: 'Begin met de koningspion.',
          instruction: 'Speel e4',
        },
        e3: {
          say: 'Paard naar f3. Het valt de pion op e5 aan en kijkt naar het centrum.',
          instruction: 'Speel het paard naar f3',
        },
        e4: {
          say: 'En nu de zet die de opening haar naam geeft: loper naar c4. Hij mikt op f7, het zwakste veld in het zwarte kamp zolang de koning niet gerokeerd heeft.',
          instruction: 'Speel de loper naar c4',
          hint: 'De loper op f1 komt over de diagonaal naar c4.',
        },
        e5: {
          say: 'Dit is de typische stelling. Beide kanten hebben een pion in het centrum en een paard en een loper in het spel. Dit is het Giuoco Piano, “het rustige spel”.',
        },
        e6: {
          say: 'Het idee van wit vanaf hier: rokeren, c3 en d4 spelen om een groot pionnencentrum te bouwen. Het idee van zwart: hetzelfde in spiegelbeeld, met c6 en d5.',
        },
        e7: {
          say: 'De valkuil die je moet kennen: speel nooit de dame naar h5 in de hoop op een snel mat. Zwart pareert en jaagt op de dame terwijl het zich ontwikkelt. Jij verliest drie tempo’s, zwart wint er drie.',
        },
      },
      espagnole: {
        title: 'De Spaanse opening',
        summary: 'Al honderdvijftig jaar de meest gespeelde opening op het hoogste niveau.',
        e1: {
          say: 'Hetzelfde begin als het Italiaans, maar de loper gaat naar b5 in plaats van c4. Die kleine verandering maakt er een heel andere partij van.',
        },
        e2: {
          say: 'Speel de loper naar b5. Hij valt het paard op c6 aan, dat de pion op e5 dekt.',
          instruction: 'Speel de loper naar b5',
        },
        e3: {
          say: 'Zwart antwoordt bijna altijd a6 om de loper te verjagen. Dat is de zet van Morphy, en het is een vraag: slaat de loper of gaat hij terug?',
        },
        e4: {
          say: 'Slaan op c6 geeft zwart dubbelpionnen maar ook het loperpaar: dat is de Ruilvariant, speelbaar en eenvoudig. Terug naar a4 houdt de spanning erin: dat is de hoofdvariant, die alle wereldkampioenen hebben gespeeld.',
        },
        e5: {
          say: 'Het diepe idee van het Spaans: de dreiging tegen c6 werkt niet meteen, want direct de pion op e5 slaan verliest een stuk op d4. Het is druk **op lange termijn** waar zwart twintig zetten last van heeft.',
        },
        e6: {
          say: 'Onthoud vooral dit: in het Spaans speelt wit langzaam. c3, d3, Pbd2, Pf1, Pg3: het paard reist het hele bord rond om mee aan te vallen. Dat heet de Spaanse manoeuvre.',
        },
      },
      sicilienne: {
        title: 'De Siciliaanse verdediging',
        summary: 'Het strijdlustigste antwoord op 1.e4. Uit balans vanaf de allereerste zet.',
        e1: {
          say: 'Op 1.e4 antwoordt het Siciliaans c5. Niet e5, dat een symmetrisch spel geeft: c5, dat meteen een onbalans schept.',
        },
        e2: {
          say: 'Speel c5. Deze ene zet opent de deur naar duizenden varianten, maar het idee erachter is altijd hetzelfde.',
          instruction: 'Speel de pion naar c5',
        },
        e3: {
          say: 'Waarom c5 en niet e5? Omdat de c-pion d4 aanvalt zonder de diagonaal van de zwarte loper te blokkeren, en vooral omdat zwart na de ruil op d4 twee centrumpionnen tegen één overhoudt.',
        },
        e4: {
          say: 'Na d4 cxd4 slaat wit terug met het paard. Kijk naar de structuur: zwart heeft een vleugelpion geruild voor een centrumpion. Dat is een kleine blijvende winst.',
        },
        e5: {
          say: 'In ruil daarvoor staat wit voor in ontwikkeling en heeft het de open d-lijn. Het Siciliaans is een weddenschap: structuur tegen tijd.',
        },
        e6: {
          say: 'Wit valt meestal aan op de koningsvleugel, zwart op de damevleugel over de c-lijn. Het zijn twee races naast elkaar, en dat maakt deze partijen zo scherp.',
        },
        e7: {
          say: 'Als je net begint, onthoud dan alleen dit: speel c5, d6, Pf6, Pc6, e6, dan Le7 en rokeer. Dat is de Scheveningse opstelling, en die houdt stand tegen alles.',
        },
      },
      francaise: {
        title: 'De Franse verdediging',
        summary: 'Zo stevig als een rots, met één enkel gebrek en een plan om het te verhelpen.',
        e1: {
          say: 'Het Frans antwoordt e6 op 1.e4. Een bescheiden zet, die d5 voorbereidt om meteen het centrum aan te vechten.',
        },
        e2: {
          say: 'Speel e6. Een rustige zet, maar hij bereidt het echte antwoord voor op de volgende.',
          instruction: 'Speel de pion naar e6',
        },
        e3: {
          say: 'En nu d5, de echte zet van het Frans: zwart valt het witte centrum frontaal aan.',
          instruction: 'Speel de pion naar d5',
        },
        e4: {
          say: 'De structuur is heel stevig: twee pionnen die elkaar dekken. Maar ze heeft een berucht gebrek: de witveldige loper zit opgesloten achter zijn eigen pionnen op e6 en d5.',
        },
        e5: {
          say: 'Dat heet de “slechte Franse loper”. Het hele plan van zwart is een uitweg voor hem te vinden: met b6 en La6, of door f6 op te spelen en de diagonaal te openen.',
        },
        e6: {
          say: 'Het andere, vaste plan van zwart: de basis van de witte pionnenketen aanvallen met c5. In het Frans komt c5 vroeg of laat bijna altijd.',
        },
      },
      'gambit-dame': {
        title: 'Het Damegambiet',
        summary:
          'Een aangeboden pion die niet echt wordt aangeboden. De stevigste opening na 1.d4.',
        e1: {
          say: 'Na 1.d4 d5 speelt wit c4. We noemen het een gambiet, maar dat woord klopt niet helemaal: de pion wordt niet echt weggegeven.',
        },
        e2: {
          say: 'Speel c4 en val de pion op d5 van opzij aan. Dat is het Damegambiet.',
          instruction: 'Speel de pion naar c4',
        },
        e3: {
          say: 'Als zwart op c4 slaat, wint wit de pion moeiteloos terug met e3 en dan Lxc4. Intussen heeft wit het centrum bezet. Slaan is dus geen pion winnen, het is het centrum opgeven.',
        },
        e4: {
          say: 'De echte vraag voor zwart is: hoe dek je d5? Met e6 is het het Geweigerd Damegambiet, stevig maar het sluit de loper op. Met c6 is het het Slavisch, dat de loper vrij houdt.',
        },
        e5: {
          say: 'Het plan van wit is in al deze varianten hetzelfde: Pc3, Pf3, Lg5 om te pennen, e3, Ld3, rokade, en dan op het juiste moment e4 om het centrum te openen.',
        },
        e6: {
          say: 'Onthoud het algemene principe van 1.d4: deze partijen zijn langzamer dan die met 1.e4. Je manoeuvreert, je verbetert je stukken, en het voordeel bouw je op in twintig zetten in plaats van tien.',
        },
      },
      'est-indienne': {
        title: 'De Koningsindische verdediging',
        summary: 'De tegenstander het centrum laten… om het daarna des te beter te vernietigen.',
        e1: {
          say: 'Het Koningsindisch zet alles wat we geleerd hebben op zijn kop: zwart laat wit expres het hele centrum innemen.',
        },
        e2: {
          say: 'Eerst paard naar f6.',
          instruction: 'Speel het paard naar f6',
        },
        e3: {
          say: 'Dan g6, om het fianchetto van de loper voor te bereiden.',
          instruction: 'Speel de pion naar g6',
        },
        e4: {
          say: 'En de loper naar g7. Hij bestrijkt de lange diagonaal, recht op het centrum en de witte damevleugel.',
          instruction: 'Speel de loper naar g7',
        },
        e5: {
          say: 'Dit is het idee: de loper op g7 en het paard op f6 zetten het witte centrum van een afstand onder druk. Zwart bezet het niet, zwart mikt erop.',
        },
        e6: {
          say: 'Het klassieke plan van zwart: rokeren, d6 spelen, dan e5 om in het centrum toe te slaan. Sluit wit met d5, dan komt zwart met f5, f4, g5 en valt de koning aan. Dit zijn de wildste partijen van het schaken.',
        },
        e7: {
          say: 'Pas op: dit is een veeleisende opening. Je moet afwachten terwijl de tegenstander bouwt, zonder in paniek te raken. Begin er pas aan als je je thuis voelt in gesloten stellingen.',
        },
      },
    },
    ouverture: {
      title: 'Goed openen',
      description:
        'Drie principes zijn genoeg om de eerste tien zetten van elke partij netjes te spelen, zonder één variant uit je hoofd te leren.',
      'principes-ouverture': {
        title: 'De drie principes',
        summary: 'Centrum, ontwikkeling, koningsveiligheid. Al het andere volgt daaruit.',
        e1: {
          say: 'De opening heeft drie doelen, en maar drie. Het centrum bezetten. Je stukken naar buiten brengen. Je koning in veiligheid brengen. Dienen je eerste tien zetten die drie doelen, dan speel je goed.',
        },
        e2: {
          say: 'Eerste principe: het centrum. Speel een centrumpion twee velden op. Speel e4.',
          instruction: 'Speel de pion naar e4',
          hint: 'De pion op e2 gaat twee velden vooruit.',
        },
        e3: {
          say: 'Uitstekend. Die pion beheerst d5 en f5, en maakt de diagonaal vrij van je loper en van je dame. Eén zet, drie voordelen.',
        },
        e4: {
          say: 'Tweede principe: ontwikkeling. Breng een licht stuk naar buiten, richting het centrum. Het paard naar f3 is de natuurlijkste zet: het valt meteen de pion op e5 aan.',
          instruction: 'Speel het paard naar f3',
          hint: 'Het paard op g1 springt naar f3.',
        },
        e5: {
          say: 'Ga zo door: breng je loper naar buiten. Op c4 mikt hij op f7, het zwakste punt van zwart in het begin van de partij.',
          instruction: 'Speel de loper naar c4',
          hint: 'De loper op f1 komt over de diagonaal naar buiten.',
        },
        e6: {
          say: 'Derde principe: veiligheid. Je twee stukken op de koningsvleugel zijn eruit, dus je kunt rokeren. Doe het nu.',
          instruction: 'Rokeer kort',
          hint: 'Pak de koning en zet hem op g1.',
        },
        e7: {
          say: 'In vier zetten heb je een pion in het centrum, twee ontwikkelde stukken en een veilige koning. Dat is een perfecte opening, en je hebt niets uit je hoofd geleerd.',
        },
      },
      'erreurs-ouverture': {
        title: 'De vier klassieke fouten',
        summary: 'Wat iedereen in het begin doet, en waarom het zo duur is.',
        e1: {
          say: 'Fout nummer één: de dame te vroeg naar buiten brengen. Het is verleidelijk, ze is machtig. Kijk wat er gebeurt.',
        },
        e2: {
          say: 'Wit speelt de dame naar h5. Ze dreigt mat op f7, maar zwart pareert dat makkelijk en jaagt haar daarna op terwijl de zwarte stukken met tempowinst in het spel komen.',
        },
        e3: {
          say: 'Zwart brengt een paard naar buiten en verdedigt tegelijk. Zwart ontwikkelt zich, wit niet. Elke zet die de dame opjaagt, wint een tempo.',
        },
        e4: {
          say: 'Fout nummer twee: in de opening twee keer met hetzelfde stuk spelen. Elke zet hoort een **nieuw** stuk naar buiten te brengen. Er zijn acht stukken te ontwikkelen en je hebt er maar een zet of tien voor.',
        },
        e5: {
          say: 'Fout nummer drie: nutteloze pionzetten op de vleugels. a3 en h3 ontwikkelen niets, pakken geen centrum en verzwakken de stelling een beetje. Twee zetten verspild.',
        },
        e6: {
          say: 'Fout nummer vier: met de koning spelen. Hij blijft niet alleen in het midden staan, hij verliest ook voorgoed het recht om te rokeren. De partij wordt heel onaangenaam.',
        },
        e7: {
          say: 'Onthoud alleen dit: elke zet een nieuw stuk, richting het centrum, en rokeren vóór zet tien. Dat alleen al bespaart je tachtig procent van de slechte openingen.',
        },
      },
    },
    milieu: {
      title: 'Het middenspel',
      description:
        'De stukken zijn eruit, de koning staat veilig… en nu? Zo vind je een plan in plaats van op goed geluk te spelen.',
      'colonnes-ouvertes': {
        title: 'Open lijnen',
        summary: 'Een lijn zonder pionnen is een snelweg. Hij is van de torens.',
        e1: {
          say: 'Een open lijn is een lijn zonder ook maar één pion, wit of zwart. Hier is net de d-lijn opengegaan: dat is de weg naar het vijandelijke kamp.',
        },
        e2: {
          say: 'Zet je toren erop. In het middenspel en het eindspel is een toren op een open lijn veel meer waard dan een toren die vastzit achter zijn pionnen.',
          instruction: 'Speel een toren naar d1',
          hint: 'Breng een van je torens naar d1, achter je dame.',
        },
        e3: {
          say: 'Het principe gaat verder: twee torens verdubbeld op dezelfde open lijn zijn bijna niet te stoppen. En een toren die de zevende rij haalt, verslindt daar de pionnen.',
        },
        e4: {
          say: 'Is er geen open lijn, zoek dan een **halfopen** lijn: zonder pion van jou, maar met een vijandelijke. Die pion wordt een vast doelwit.',
        },
      },
      'avant-poste': {
        title: 'De voorpost',
        summary: 'Een vooruitgeschoven veld waar je paard onaantastbaar is. De droom van elk stuk.',
        e1: {
          say: 'Een voorpost is een vooruitgeschoven veld in het vijandelijke kamp, gedekt door een van je pionnen, dat nooit door een vijandelijke pion kan worden aangevallen.',
        },
        e2: {
          say: 'Het paard op e5 staat hier op een voorpost: geen zwarte pion kan het ooit verjagen, omdat de zwarte d- en f-pionnen al voorbij zijn of er niet meer zijn. Het blijft daar de hele partij staan.',
        },
        e3: {
          say: 'Een paard op een voorpost, midden in het vijandelijke kamp, is vaak een toren waard. Zoek steevast naar zulke velden: ze ontstaan zodra je tegenstander pionnen opspeelt.',
        },
      },
      'securite-roi': {
        title: 'Koningsveiligheid',
        summary: 'Drie onaangeroerde pionnen voor hem, of de aanval komt.',
        e1: {
          say: 'Een gerokeerde koning met drie onaangeroerde pionnen voor zich is heel moeilijk aan te vallen. Die opstelling moet je bewaren.',
        },
        e2: {
          say: 'Elke pion die voor de koning opschuift, maakt een blijvende zwakte. Hier heeft g6 de velden f6 en h6 verzwakt, en vooral de lange diagonaal.',
        },
        e3: {
          say: 'Een eenvoudige regel: speel de pionnen voor je koning alleen op als het moet, of om een vluchtveld te maken. Elke zet daar is een deur die je opent.',
        },
        e4: {
          say: 'En het gevolg: val je een koning aan, tel dan zijn verdedigers. Heb je meer aanvallende stukken dan er verdedigers om hem heen staan, begin dan de aanval. Zo niet, verbeter dan eerst je stukken.',
        },
      },
    },
    finale: {
      title: 'Eindspelen',
      description:
        'Weinig stukken, heel veel precisie. Hier worden gelijke partijen gewonnen, en hier hebben de meeste clubspelers nooit iets geleerd.',
      'roi-actif': {
        title: 'De koning wordt een stuk',
        summary: 'De hele partij verstopte hij zich. In het eindspel gaat hij naar het front.',
        e1: {
          say: 'Zolang de dames op het bord staan, verstopt de koning zich. Zodra ze weg zijn, verandert alles: de koning wordt een aanvalsstuk, ongeveer zo sterk als een paard.',
        },
        e2: {
          say: 'In het eindspel is de eerste reflex altijd dezelfde: breng je koning naar het midden. Een koning in het centrum bereikt beide vleugels; een koning in zijn hoek komt altijd te laat.',
        },
        e3: {
          say: 'Loop met je koning naar het centrum.',
          instruction: 'Speel de koning vooruit',
          hint: 'De koning doet één stap richting het centrum.',
        },
        e4: {
          say: 'Wie in het eindspel vergeet de koning te activeren, verliest stellingen die prima te houden zijn. Vanaf 1200 Elo is dat waarschijnlijk de duurste fout.',
        },
      },
      opposition: {
        title: 'De oppositie',
        summary: 'Het duel van de koningen dat elk pionneneindspel beslist.',
        e1: {
          say: 'Twee koningen tegenover elkaar, met één veld ertussen: dat is de oppositie. En hier is de paradox: wie **moet** zetten, verliest haar, want die moet terrein prijsgeven.',
        },
        e2: {
          say: 'Hier is wit aan zet, dus zwart heeft de oppositie. De witte koning moet opzij, en de zwarte koning rukt op.',
        },
        e3: {
          say: 'Daarom is ze beslissend. Koning en pion tegen koning: houdt de verdedigende koning de oppositie voor de pion, dan is het remise. Verliest hij haar, dan komt de pion erdoor.',
        },
        e4: {
          say: 'De winsttechniek: speel je **koning** op vóór je pion. De koning maakt de weg vrij, de pion volgt. Eerst de pion opspelen is de klassieke fout die winst in remise verandert.',
        },
        e5: {
          say: 'Onthoud de formule: in een pionneneindspel gaat de koning voorop. Altijd.',
        },
      },
      'regle-du-carre': {
        title: 'De regel van het vierkant',
        summary: 'Eén blik vertelt je of een koning een pion inhaalt.',
        e1: {
          say: 'Je pion op a2 wil dame worden. De zwarte koning op h4 is ver weg. Haalt hij hem in? Er is een trucje om dat in een seconde te weten, zonder te tellen.',
        },
        e2: {
          say: 'Teken een vierkant met één zijde van de pion tot zijn promotieveld. Hier van a2 tot a8: zes velden. Het vierkant is dus zes bij zes, van a2 tot f8.',
        },
        e3: {
          say: 'De regel: staat de vijandelijke koning **binnen** dat vierkant, of kan hij erin stappen, dan haalt hij de pion in. Staat hij erbuiten en ben jij aan zet, dan komt de pion erdoor.',
        },
        e4: {
          say: 'Hier staat de zwarte koning op h4, buiten het vierkant. Speel je de pion op, dan haalt hij hem nooit in. Een meetkundige regel, geen rekenwerk.',
        },
        e5: {
          say: 'Let op: het vierkant krimpt bij elke zet van de pion, maar een pion op zijn tweede rij mag twee velden vooruit, dus dan tel je het vierkant vanaf de derde rij.',
        },
      },
      'pion-passe': {
        title: 'De vrijpion',
        summary: 'Geen vijandelijke pion kan hem nog stoppen. In het eindspel is hij goud waard.',
        e1: {
          say: 'Een vrijpion is een pion die geen vijandelijke pion nog kan stoppen: niet op zijn eigen lijn en niet op de lijnen ernaast. Hij hoeft alleen nog te rennen.',
        },
        e2: {
          say: 'In het eindspel dwingt een vrijpion je tegenstander om een stuk aan de bewaking te binden. Dat is een enorm voordeel, zelfs als hij nooit dame wordt.',
        },
        e3: {
          say: 'Nog beter: de **gedekte** vrijpion, gesteund door een andere pion. De vijandelijke koning kan hem niet slaan en ook niet blijvend blokkeren.',
        },
        e4: {
          say: 'En de regel van Tarrasch, die je echt moet onthouden: torens horen **achter** vrijpionnen. Achter die van jou om hem op te duwen, achter die van je tegenstander om hem tegen te houden.',
        },
      },
      'finales-de-tours': {
        title: 'Toreneindspelen',
        summary:
          'Philidor om de remise te redden, Lucena om te winnen. De twee stellingen die je uit je hoofd moet kennen.',
        e1: {
          say: 'Bijna de helft van alle eindspelen zijn toreneindspelen, en twee stellingen geven je de kern. Hier is de eerste, de stelling van Philidor. Je verdedigt met zwart, met een pion minder. Je koning staat voor de pion. Je toren houdt jouw derde rij, hier de zesde: de witte koning komt niet vooruit.',
        },
        e2: {
          say: 'Wit had maar één manier om vooruit te komen: de pion opspelen. Maar nu heeft de witte koning geen beschutting meer voor zich. Dat is het sein: je toren verlaat de zesde rij en gaat helemaal naar beneden, om van achteren schaak te geven.',
          instruction: 'Speel je toren helemaal naar beneden',
          hint: 'De toren gaat over de b-lijn omlaag, zo ver mogelijk van de witte koning: naar b1.',
        },
        e3: {
          say: 'De witte koning komt dichterbij en dreigt mat op a8. Geen paniek: schaak van achteren.',
          instruction: 'Geef schaak op de f-lijn',
          hint: 'De toren schuift over de eerste rij, van b1 naar f1: schaak aan de witte koning.',
        },
        e4: {
          say: 'En zo ga je door: schaak, schaak, schaak. De witte koning kan zich nergens verstoppen, zijn pion staat nu voor hem, niet achter hem. Loopt hij weg voor de schaaks, dan valt de pion. Het is remise. Onthoud: je toren op de zesde rij zolang de pion daar nog niet is, en helemaal naar beneden zodra hij er wel is.',
        },
        e5: {
          say: 'Tweede stelling, die van Lucena. Nu val jij aan, met wit. Je pion is één stap van promotie, met je koning ervoor. Je toren houdt de zwarte koning achter de f-lijn. Het probleem: je koning zit opgesloten. Stapt hij naar buiten, dan bestookt de zwarte toren hem met schaaks.',
        },
        e6: {
          say: 'Het antwoord heet een brug bouwen. Breng je toren naar de vierde rij voordat je koning naar buiten stapt. Straks dient hij als beschutting.',
          instruction: 'Breng de toren naar f4',
          hint: 'De toren gaat van f1 naar f4 en blijft op de f-lijn.',
        },
        e7: {
          say: 'Nu stapt de koning naar buiten.',
          instruction: 'Breng de koning naar e7',
          hint: 'De koning gaat naar e7, naast zijn pion, die gedekt blijft.',
        },
        e8: {
          say: 'Schaak. Je koning loopt zigzaggend omlaag naar je toren en laat de pion nooit los.',
          instruction: 'Speel de koning naar d6',
          hint: 'Op d6 dekt de koning nog steeds de pion op d7.',
        },
        e9: {
          say: 'Weer schaak. De zigzag gaat door.',
          instruction: 'Speel de koning naar e6',
          hint: 'Op e6 dekt de koning nog steeds de pion op d7.',
        },
        e10: {
          say: 'Nog één. Nog maar een stap.',
          instruction: 'Speel de koning naar d5',
          hint: 'De koning gaat naar d5. Vlak erachter ligt d4, op de rij van je toren.',
        },
        e11: {
          say: 'Daarom stond je toren te wachten op de vierde rij. Zet hem ertussen: dat is de brug. Gedekt door je koning maakt hij voorgoed een eind aan de schaaks.',
          instruction: 'Zet de toren ertussen op d4',
          hint: 'De toren schuift van f4 naar d4, tussen je koning en de zwarte toren.',
        },
        e12: {
          say: 'Geen schaaks meer: de pion wordt dame. Onthoud de twee methodes. In de verdediging Philidor: toren op de zesde rij, dan helemaal naar beneden zodra de pion opschuift. In de aanval Lucena: toren naar de vierde rij, dan stapt de koning naar buiten, en de toren vormt de brug.',
        },
      },
    },
    tactique: {
      title: 'Tactiek',
      description:
        'De motieven die materiaal winnen. Dit hoofdstuk levert onder de 1500 het meeste op: de meeste partijen gaan verloren door een van deze dingen.',
      'piece-en-prise': {
        title: 'Het hangende stuk',
        summary:
          'De belangrijkste oorzaak van verloren partijen. Een reflex van twee seconden is genoeg.',
        e1: {
          say: 'Een hangend stuk is een aangevallen stuk dat door niemand wordt gedekt. Hier wordt de zwarte pion op e5 aangevallen door het paard, en geen zwart stuk beschermt hem.',
        },
        e2: {
          say: 'Sla hem. Hij is gratis.',
          instruction: 'Sla de pion op e5',
          hint: 'Het paard springt van f3 naar e5.',
        },
        e3: {
          say: 'Die reflex moet je opbouwen. Stel jezelf vóór **elke** zet twee vragen. Eén: wat valt mijn tegenstander aan? Twee: wat laat die ongedekt?',
        },
        e4: {
          say: 'Toch opletten: hier heeft zwart de pion gedekt met het paard op c6. Slaan zou nu een gewone ruil zijn, geen cadeau. Een stuk dat aangevallen **en gedekt** is, hangt niet.',
        },
      },
      fourchette: {
        title: 'De vork',
        summary: 'Eén stuk, twee doelwitten. Je kunt niet alles redden.',
        e1: {
          say: 'Een vork is één stuk dat er twee tegelijk aanvalt. Het paard is er de absolute kampioen in, omdat het springt en je het slecht ziet aankomen.',
        },
        e2: {
          say: 'Kijk: komt het paard op c7, dan valt het tegelijk de koning op e8 en de toren op a8 aan.',
        },
        e3: {
          say: 'Jouw beurt. Het paard staat nu op b5, één sprong van c7. Zet het op dat veld en kijk wat er met zwart gebeurt.',
          instruction: 'Speel het paard naar c7',
          hint: 'Van b5 springt het paard naar c7: schaak aan de koning, en de toren wordt tegelijk geraakt.',
        },
        e4: {
          say: 'De zwarte koning moest op het schaak reageren. Hij had geen keus, en dat is precies de kracht van de koningsvork: terwijl hij zichzelf redt, laat hij de toren in de steek. Sla hem.',
          instruction: 'Sla de toren op a8',
          hint: 'Het paard op c7 slaat de toren op a8.',
        },
        e5: {
          say: 'Dit is de andere situatie: de vork die je **ondergaat**. Dat zwarte paard op c6 is één sprong van e5 en d4 verwijderd. Komt een vijandelijk paard bij je stukken in de buurt, zoek dan altijd de velden vanwaar het er twee kan raken.',
        },
        e6: {
          say: 'De meest lonende vork is die op de koning: je tegenstander is **verplicht** op het schaak te reageren, en het andere stuk valt. Dat noemen we een koningsvork.',
        },
      },
      clouage: {
        title: 'De penning',
        summary: 'Een stuk dat vastzit voor een waardevoller stuk, kan niet meer weg.',
        e1: {
          say: 'De penning. Een stuk zit vast voor een waardevoller stuk: gaat het weg, dan valt het andere.',
        },
        e2: {
          say: 'Speel de loper naar g5. Hij mikt op het paard op f6, en vlak achter dat paard staat de zwarte dame op d8.',
          instruction: 'Speel de loper naar g5',
          hint: 'De loper op c1 gaat omhoog over de diagonaal: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Daar is de penning. Het paard op f6 kan niet meer weg zonder de dame weg te geven. Het is een stilstaand doelwit geworden: je kunt het zo vaak aanvallen als je wilt, het ontsnapt niet.',
        },
        e4: {
          say: 'Er zijn twee soorten penning. De **relatieve**, zoals het paard voor de dame: het stuk mag wel zetten, maar dat kost veel.',
        },
        e5: {
          say: 'En de **absolute** penning: als de koning erachter staat. Dan kan het stuk helemaal niet weg, dat zou tegen de regels zijn. Hier is het paard op c3 gepend door de zwarte dame op b4.',
        },
        e6: {
          say: 'Een reflex om aan te leren: is een vijandelijk stuk gepend, val het dan nog een keer aan. Het kan niet vluchten, en uiteindelijk valt het.',
        },
      },
      enfilade: {
        title: 'De röntgenaanval',
        summary: 'De omgekeerde penning: het waardevolle stuk staat vooraan, en moet weg.',
        e1: {
          say: 'De röntgenaanval is een omgekeerde penning: vooraan het waardevolle stuk, erachter het minder waardevolle. Je valt het eerste aan, het moet opzij, en je slaat het tweede.',
        },
        e2: {
          say: 'Hier staan de zwarte koning op e8 en de zwarte toren op d8 op dezelfde rij. Een witte toren die op die rij komt, geeft schaak aan de koning… en loert op de toren erachter.',
        },
        e3: {
          say: 'Hetzelfde op een lijn. De witte toren op a1 mikt op de zwarte toren op d1, maar erachter staat de witte koning. Dit moet je nooit laten gebeuren.',
        },
        e4: {
          say: 'In de praktijk zoek je hiernaar zodra twee vijandelijke stukken op één lijn staan: zelfde rij, zelfde lijn, zelfde diagonaal. Maak er een gewoonte van om dat bij elke zet na te gaan.',
        },
      },
      decouverte: {
        title: 'De aftrekaanval',
        summary:
          'Eén stuk stapt opzij en maakt de weg vrij voor een ander. Twee dreigingen in één zet.',
        e1: {
          say: 'Kijk naar deze opstelling: de witte toren op e1, het paard op e5 en de zwarte koning op e8. Alle drie op de e-lijn.',
        },
        e2: {
          say: 'Het paard staat in de lijn van de toren. Maar stapt het opzij, dan geeft de toren meteen schaak. En het paard gaat waarheen het wil: het kan iets gaan slaan terwijl je tegenstander met het schaak bezig is.',
        },
        e3: {
          say: 'Stuur het paard naar c6: het geeft aftrekschaak en valt tegelijk aan vanaf zijn nieuwe veld.',
          instruction: 'Speel het paard naar c6',
          hint: 'Elke zet van het paard maakt de lijn vrij. Kies er een.',
        },
        e4: {
          say: 'Het is de lonendste tactiek van het spel, want je tegenstander kan maar één dreiging tegelijk beantwoorden, en een schaak gaat altijd voor.',
        },
        e5: {
          say: 'Het toppunt is het dubbelschaak: het paard geeft schaak **en** maakt de lijn van de toren vrij. Daar helpt geen enkele verdediging tegen. Niet slaan, niet ertussen zetten: de koning moet weg, en daarmee uit.',
        },
      },
      'elimination-defenseur': {
        title: 'De verdediger uitschakelen',
        summary: 'Een goed gedekt stuk? Begin met het wegwerken van zijn bewaker.',
        e1: {
          say: 'De pion op e5 wordt gedekt door het paard op c6. Je kunt hem dus niet zomaar slaan. Maar wat gebeurt er als dat paard verdwijnt?',
        },
        e2: {
          say: 'Dat is het hele idee: in plaats van het doelwit aan te vallen, pak je zijn verdediger aan. Is de bewaker weg, dan valt het doelwit vanzelf.',
        },
        e3: {
          say: 'Daarom begint het Spaans met de loper naar b5: hij valt het paard op c6 aan, dat de pion op e5 dekt. Het is een indirecte dreiging, en ze bepaalt de hele opening.',
        },
        e4: {
          say: 'Zit een vijandelijk stuk je in de weg, blijf er dan niet tegenaan beuken. Vraag je liever af: wie dekt het? En val dat stuk aan.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Schaaks, slagzetten, dreigingen',
        summary: 'De routine van drie vragen die winnende zetten vindt. Doe haar vóór elke zet.',
        e1: {
          say: 'De motieven ken je nu. Het moeilijke is ze in een partij te zien, waar niemand je waarschuwt dat er een is. Daarvoor bestaat een routine van drie woorden: **schaaks**, **slagzetten**, **dreigingen**. In die volgorde, van de meest dwingende zet naar de minst dwingende.',
        },
        e2: {
          say: 'Eerste woord: schaaks. Som ze allemaal op, ook die er dom uitzien. Je dame heeft er drie: op b3, op d5 en op d8. Op d8 wordt ze geslagen. Op b3 wint ze niets. En op d5?',
          instruction: 'Geef het schaak dat iets wint',
          hint: 'Op d5 raakt de dame de koning op g8 en, over de andere diagonaal, de toren op a8.',
        },
        e3: {
          say: 'De koning moest opzij. Tweede woord: slagzetten. Wat is aangevallen en ongedekt? De toren. Hij is van jou.',
          instruction: 'Sla de toren op a8',
          hint: 'De dame gaat over de diagonaal omhoog, van d5 naar a8.',
        },
        e4: {
          say: 'Nieuwe stelling. Doe de routine. Schaaks? Geen. Slagzetten? Ook niet. Blijft het derde woord over: dreigingen. Zoek de zet die twee dingen tegelijk aanvalt. Kijk naar de zwarte loper en het zwarte paard, naast elkaar op dezelfde rij.',
        },
        e5: {
          say: 'Een gewone pion kan ze allebei aanvallen. Welke, en waar?',
          instruction: 'Val de loper en het paard aan met een pion',
          hint: 'De pion op e4 gaat naar e5: hij raakt d6 en f6, en de pion op d4 dekt hem.',
        },
        e6: {
          say: 'Het paard is ontsnapt. De loper kon niet tegelijk weg. Hij is van jou.',
          instruction: 'Sla de loper op d6',
          hint: 'De pion op e5 slaat schuin, op d6.',
        },
        e7: {
          say: 'Dat is de routine: schaaks, slagzetten, dreigingen. Eerst die van jou, dan die van je tegenstander. In het begin is het traag. Na een paar weken kost het twee seconden, en mis je geen vorken meer, voor of tegen je.',
        },
      },
      defendre: {
        title: 'Verdedigen',
        summary: 'Een stuk aangevallen? Vier antwoorden, om op volgorde te proberen.',
        e1: {
          say: 'Je tegenstander dreigt iets. Je hebt vier manieren om te antwoorden: de aanvaller slaan, de lijn blokkeren, weglopen of een tegenaanval. Probeer ze in die volgorde. Hier geeft het zwarte paard op c2 schaak aan je koning, en het valt je toren op a1 aan.',
        },
        e2: {
          say: 'Eerste vraag: kun je de aanvaller slaan? Loopt je koning weg, dan valt de toren. Maar je dame raakt het paard.',
          instruction: 'Sla het paard',
          hint: 'De dame op d1 staat vlak naast het paard op c2.',
        },
        e3: {
          say: 'Tweede antwoord: blokkeren. De zwarte toren geeft je schaak over je eerste rij. Je kunt hem niet slaan, en je koning heeft geen veld. Je moet er een stuk tussen zetten.',
          instruction: 'Zet de loper ertussen op f1',
          hint: 'De loper op d3 gaat terug naar f1. Slaat de toren hem, dan slaat je koning de toren.',
        },
        e4: {
          say: 'Derde antwoord: weglopen. De pion op h6 valt je loper op g5 aan. Een pion is één punt waard: de loper dekken heeft geen zin, de ruil zou je nog steeds twee punten kosten. Breng hem in veiligheid.',
          instruction: 'Breng de loper in veiligheid',
          hint: 'Trek de loper terug, bijvoorbeeld naar h4 of f4, of ruil hem tegen het paard op f6. Maar niet op h6: de pion op g7 zou hem slaan.',
        },
        e5: {
          say: 'Vierde antwoord, het mooiste: de tegenaanval. De zwarte dame valt je toren op a4 aan. Je zou hem kunnen verzetten. Maar zoek eerst een grotere dreiging dan de hare: een schaak dat ook iets anders aanvalt.',
          instruction: 'Ga in de tegenaanval met schaak',
          hint: 'Het paard springt naar f6: schaak aan de koning, en het raakt de dame op d7.',
        },
        e6: {
          say: 'De koning moest met het schaak afrekenen. De dame kreeg geen tijd om je toren te slaan. Ze is van jou.',
          instruction: 'Sla de dame op d7',
          hint: 'Het paard op f6 springt naar d7.',
        },
        e7: {
          say: 'Onthoud de volgorde: slaan, blokkeren, weglopen, tegenaanval. En vooral: zie de dreiging voordat ze toeslaat. Het is de routine van de vorige les, gericht op je tegenstander: vraag je vóór elke zet af wat die van plan is.',
        },
      },
      sacrifice: {
        title: 'Het offer',
        summary: 'Materiaal geven om iets beters te krijgen: tijd, lijnen, een kale koning.',
        e1: {
          say: "Een offer is met opzet materiaal geven om iets anders te krijgen: een lijn openen, een koning blootleggen, drie tempo's ontwikkeling winnen.",
        },
        e2: {
          say: 'Het klassieke offer op f7: de loper geeft zich om de zwarte koning uit zijn schuilplaats te lokken. Drie punten tegen een pion, maar de koning belandt midden op het bord.',
        },
        e3: {
          say: 'Hoe weet je of een offer goed is? Tel wat je krijgt **in zetten**, niet in punten. Moet je tegenstander drie zetten besteden om de koning thuis te brengen, dan heb jij drie zetten voorsprong om je stukken aan te voeren.',
        },
        e4: {
          say: 'Een voorzichtige regel voor het begin: offer alleen als je het vervolg tot het einde ziet. Een offer dat je niet kunt verantwoorden is geen offer, het is een stuk minder.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — schaken leren, spelen, beter worden',
    ogTitle: 'Le Coup Parfait — schaken, eindelijk uitgelegd',
    androidApp: 'De Android-app',
    privacy: 'Privacybeleid',
    deleteAccount: 'Je account verwijderen',
    installDesktop: 'Op de computer installeren',
    about: 'Over',
    admin: 'Beheer',
    friends: 'Vrienden',
    analysis: 'Een partij analyseren',
    sharedAnalysis: 'Een geanalyseerde partij',
    listen: 'Het programma beluisteren',
    learn: 'Leren',
    levelTest: 'Niveautest',
    tier: 'Jouw niveau',
    principles: 'Principes en checklist',
    career: 'Carrière',
    leaderboard: 'Ranglijst',
    community: 'Gemeenschap',
    signIn: 'Inloggen',
    correspondence: 'Correspondentie',
    credits: 'Credits en licenties',
    editor: 'Stellingeditor',
    train: 'Trainen',
    study: 'Studie',
    studies: 'Studies',
    endgames: 'Eindspelen',
    glossary: 'Woordenlijst',
    opponents: 'De kunstmatige tegenstanders',
    playFriend: 'Tegen iemand spelen',
    playLichess: 'Tegen iemand op Lichess',
    play: 'Spelen',
    local: 'Op hetzelfde scherm',
    computer: 'Tegen de computer',
    computerDesc: 'Vijfentwintig niveaus, van de allereerste zet tot grootmeester.',
    liveGame: 'Lopende partij',
    lesson: 'Leerpartij',
    watch: 'Een partij bekijken',
    watchSomeone: 'Partij van {pseudo}',
    forgotten: 'Wachtwoord vergeten',
    elo: 'Elo-calculator',
    arbitration: 'Geheugensteun voor arbiters',
    tools: 'Hulpmiddelen',
    draw: 'Loting',
    stakes: 'Waar het om draait in de openingen',
    openings: 'Openingen',
    more: 'Meer',
    settings: 'Voorkeuren',
    puzzles: 'Puzzels',
    rush: 'Puzzle rush',
    duel: 'Puzzelduel',
    reset: 'Nieuw wachtwoord',
    stats: 'Statistieken',
    tournament: 'Toernooi',
    tournaments: 'Toernooien',
    computerTournament: 'Toernooi tegen de computer',
    verify: 'Bevestiging van het adres',
    vision: 'Bordblik',
    lessonNotFound: 'Les niet gevonden',
  },

  crash: {
    title: 'Le Coup Parfait kon niet starten',
    blurb: 'De app zelf liep tegen een probleem aan. Opnieuw proberen laadt alles opnieuw.',
    retry: 'Opnieuw proberen',
    reference: 'Incidentnummer:',
  },

  bits: {
    challengeFrom: '{pseudo} daagt je uit voor een partij',
    unrecognisedFormat: 'Formaat niet herkend',
    paste: 'Plakken',
    asImage: 'Afbeelding',
    flip: 'Draaien',
    clear: 'Leegmaken',
    remove: 'Verwijderen',
    toMove: 'Aan zet',
    beforeEachMove: 'Voor elke zet',
    except: 'Behalve',
    syllabus: 'Programma',
    refresh: 'Vernieuwen',
    chapter: 'Hoofdstuk',
    undo: 'Ongedaan maken',
    options: 'Opties',
    seeMyTier: 'Mijn niveau bekijken',
    whichGames: 'Welke partijen tonen',
    watch: 'Kijken',
    back: 'Terug',
    startPosition: 'Beginstelling',
    aNameAndPassword: 'een gebruikersnaam en een wachtwoord',
    freeNoEmail: 'gratis en zonder verplichte e-mail',
    playArrow: 'Spelen →',
    nextMove: 'Volgende zet',
    toEnd: 'Einde',
    capturedPieces: 'Geslagen stukken',
    send: 'Versturen',
    goDeeper: 'Verdiepen',
    service: 'Dienst',
    load: 'Laden',
    mainNav: 'Hoofdnavigatie',
    sections: 'Onderdelen',
    needsAccount: 'vereist een account',
    quickNav: 'Snelle navigatie',
    secondaryLinks: 'Overige links',
    erase: 'Wissen',
    invitation: 'Uitnodiging',
    notification: 'Melding',
    giveUp: 'Opgeven',
    reset: 'Herstellen',
    analyse: 'Analyse',
    goPlay: 'Gaan spelen',
    deadLinkShort: 'Onbruikbare link',
    newRecord: 'Nieuw record!',
    show: 'Tonen',
    hide: 'Verbergen',
  },

  rest: {
    boardFixSquares: 'Te corrigeren op het bord: {cases}.',
    doorLearn: 'Leer schaken vanaf nul',
    doorAnalyse: 'Een partij analyseren',
    doorComputer: 'Speel tegen de computer',
    createAccount: 'Account aanmaken',
    community: 'Gemeenschap',
    communityIntro:
      'De andere spelers en wat je met hen doet: je vergelijken, elkaar terugvinden en zien wat je partijen over je spel zeggen.',
    leaderboardBlurb:
      'Wie hier speelt en op welk niveau. Elk speeltempo heeft zijn eigen lijst, puzzels tellen apart.',
    friendsBlurb:
      'Je adresboek: wie online is, wie je heeft uitgedaagd, en de uitnodigingslink voor wie nog geen account heeft.',
    statsBlurb:
      'Wat je partijen over je spel zeggen: de opening waarmee je het minst scoort, het tempo dat bij je past, het uur waarop je slecht speelt.',
    serverDown: 'De server is niet bereikbaar.',
    changeAvatar: 'Avatar wijzigen',
    pickAvatar: 'Kies een avatar',
    yourAvatar: 'Je avatar',
    subscribeFailed: 'Het abonnement kon niet worden opgeslagen.',
    browserRefused: 'De browser heeft het abonnement geweigerd.',
    settingNotSaved: 'De instelling is niet opgeslagen.',
    sendFailed: 'Versturen mislukt.',
    requestFailed: 'De aanvraag is mislukt.',
    replayAnswer: 'Antwoord opnieuw beluisteren',
    askPlaceholder: 'Stel je vraag…',
    askAboutPosition: 'Stel je vraag over deze stelling',
    driverChessnutUsb: 'Chessnut via kabel',
    driverChessnutUsbModels: 'Air, Air+, Pro (experimenteel)',
    driverMillenniumUsb: 'Millennium via kabel',
    driverMillenniumUsbModels: 'ChessLink via USB',
    driverPegasusModels: 'aanwezigheidsdetectie, met leds',
    driverDgtModels: 'e-Board, Smart Board, USB-C (zonder leds)',
    noBluetooth: 'Deze browser ondersteunt geen bluetooth.',
    noHid: 'Deze browser ondersteunt geen WebHID.',
    noSerial: 'Deze browser ondersteunt geen Web Serial.',
    noStreams: 'De seriële poort biedt geen lezen of schrijven.',
    connectFailed: 'Verbinden lukt niet.',
    gattFailed: 'GATT-verbinding mislukt.',
    noCardChosen: 'Geen bord gekozen.',
    cardDisconnected: 'Bord losgekoppeld.',
    cardDisconnectedWhy: 'Bord losgekoppeld: {raison}',
    boardMismatch: 'Het bord komt niet overeen met de partij. Zet de stukken weer goed.',
    levelBeginner: 'Beginner',
    levelIntermediate: 'Gevorderd',
    levelAdvanced: 'Ervaren',
    copyPosition: 'Stelling kopiëren (Ctrl+Shift+C)',
    positionCopied: 'Stelling gekopieerd',
    copyFailed: 'Kopiëren lukt niet',
    clipboardRefused: 'De browser gaf geen toegang tot het klembord.',
    searchPlayer: 'Zoek een speler…',
    searchPlayerAria: 'Zoek een speler in de lijst',
    nobodyByThatName: 'Niemand met die naam in de lijst.',
    whiteToMove: 'Wit aan zet',
    blackToMove: 'Zwart aan zet',
    whiteFlagged: 'Tijd op: de vlag van wit valt.',
    blackFlagged: 'Tijd op: de vlag van zwart valt.',
    promotionChoice: 'Keuze van het promotiestuk',
    chapterDone: 'Hoofdstuk voltooid',
    wellPlayed: 'Goed gespeeld',
    hideOpening: 'Naam van de opening verbergen',
    hideOpeningTitle: 'Verbergen (weer aan te zetten in de instellingen)',
    won: 'gewonnen',
    lost: 'verloren',
    drawn: 'remise',
    noResult: 'geen uitslag',
    white: 'Wit',
    black: 'Zwart',
    rowStart: 'Begin van de rij tonen',
    rowNext: 'Rest van de rij tonen',
    maiaDown: 'Maia is onbereikbaar.',
    engineCouldntPlay: 'De engine kon niet spelen. Probeer het opnieuw of herlaad de pagina.',
    unreadableResponse: 'Onleesbaar antwoord van de aanbieder.',
    noStream: 'De aanbieder gaf geen gegevensstroom.',
    evalOverTime: 'Verloop van de beoordeling tijdens de partij',
    previousMove: 'Vorige zet',
    seeYouSoon: 'Tot snel!',
    installApp: 'App installeren',
    theOpponent: 'de tegenstander',
    theComputer: 'de computer',
    justNow: 'zojuist',
    liveServerDown: 'De partijserver is onbereikbaar. Speel intussen tegen de computer.',
    explorer: 'De verkenner',
    openingExplorer: 'Openingsverkenner',
    computerTournament: 'Toernooi tegen de computer',
    today: 'vandaag,',
    ratingCurveAria:
      '{categorie}-rating: {depart} aan het begin, {arrivee} vandaag, over {parties} partijen.',
    askEngineConfirm:
      'De engine om de beste zet vragen?\n\nJe tegenstander krijgt bericht in de chat van de partij.',
  },

  catalog: {
    setStauntonHint: 'De toernooistandaard sinds 1849.',
    setMeridaHint: 'Scherpe contouren, ook klein goed leesbaar.',
    setAlphaHint: 'Massieve silhouetten, zonder overbodige details.',
    setChessnutHint: 'Sober en eigentijds.',
    setFantasy: 'Fantasie',
    setFantasyHint: 'Gebeeldhouwde vormen, zachte schaduwen.',
    setCeltic: 'Keltisch',
    setCelticHint: 'Vlechtwerk en gegraveerde lijnen.',
    setSpatial: 'Ruimte',
    setSpatialHint: 'Futuristische vormen in perspectief.',
    setRhosHint: 'Vlakke kleuren, publiek domein.',
    setPixelHint: 'Een knipoog naar 8-bits-schaakborden.',
    setLetter: 'Letters',
    setLetterHint: 'Alleen de beginletters: maximale leesbaarheid.',
    boardAurore: 'Poollicht',
    boardNoyer: 'Noten',
    boardMarbre: 'Marmer',
    boardArdoise: 'Leisteen',
    boardMousse: 'Mos',
    boardPapier: 'Papier',
    boardNeon: 'Neon',
    boardSepia: 'Sepia',
    matIvory: 'Ivoor',
    matMarble: 'Marmer',
    matGlass: 'Glas',
    colClassic: 'Ivoor en ebben',
    colClassicHint: 'De kleuren van een echt toernooispel.',
    colPure: 'Wit en zwart',
    colPureHint: 'Maximaal contrast, geen twijfel.',
    colWood: 'Esdoorn en noten',
    colWoodHint: 'Twee houtsoorten, warm.',
    colMarble: 'Marmer',
    colMarbleHint: 'Koel en mineraal.',
    colTheme: 'Het thema volgen',
    colThemeHint: 'De stukken krijgen de kleuren van het bord.',
    colCustom: 'Aangepast',
    colCustomHint: 'Kies zelf de twee kleuren.',
    careerGate: 'Voor de carrière heb je een account nodig',
    careerGateWhy:
      'Twaalf hoofdstukken en voortgang die blijft: dat zou zinloos zijn als die met het tabblad verdween.',
    careerGain1: 'Je sterren, je rang en je prestaties bewaard',
    careerGain2: 'Verdergaan waar je gebleven was, op elk apparaat',
    careerGain3: 'Een tegenstander op je echte niveau, hoofdstuk na hoofdstuk',
    tourneyGate: 'Voor toernooien heb je een account nodig',
    tourneyGateWhy:
      'Een arena koppelt spelers over meerdere ronden: die moet je tussen de partijen terug kunnen vinden.',
    tourneyGain1: 'Een arena maken en andere spelers inschrijven',
    tourneyGain2: 'Een stand die van ronde tot ronde doorloopt',
    tourneyGain3: 'Solotoernooien tegen de computer, met tabel',
    friendsGate: 'Voor de vriendenlijst heb je een account nodig',
    friendsGateWhy: 'Vrienden vinden elkaar op gebruikersnaam: je hebt er dus een nodig.',
    friendsGain1: 'Iemand met één klik uitdagen, zonder link',
    friendsGain2: 'Zien wie online is en wie op je zet wacht',
    friendsGain3: 'Een uitnodigingslink op jouw naam',
    corrGate: 'Voor correspondentie heb je een account nodig',
    corrGateWhy:
      'Een partij die dagen duurt moet je telkens herkennen, anders is ze weg bij het eerste gesloten tabblad.',
    corrGain1: 'Meerdere lopende partijen, in je eigen tempo',
    corrGain2: 'Een teller die zegt waar jij aan zet bent',
    corrGain3: 'Niets open te laten tussen twee zetten',
    statsGate: 'Voor statistieken heb je een account nodig',
    statsGateWhy:
      'Ze worden berekend uit je opgeslagen partijen: zonder account is geen partij van iemand.',
    statsGain1: 'Je precisie en geschatte Elo, partij na partij',
    statsGain2: 'Je meest gespeelde openingen en hun resultaten',
    statsGain3: 'De fase van de partij die je de meeste punten kost',
    studiesGate: 'Voor studies heb je een account nodig',
    studiesGateWhy:
      'Een studie is van jou en blijft tussen sessies bestaan: we moeten weten van wie ze is.',
    studiesGain1: 'Becommentarieerde stellingen, bewaard en hervat',
    studiesGain2: 'Je varianten bewaard met hun commentaar',
    dailyGate: 'Voor de dagelijkse uitdaging heb je een account nodig',
    dailyGateWhy:
      'Dezelfde stelling voor iedereen, één keer per dag: het is een reeks, en een reeks tel je in de tijd.',
    dailyGain1: 'Je dagen op rij en je record',
    dailyGain2: 'De doelen van de dag en hun punten',
    dailyGain3: 'Gewone puzzels blijven vrij en onbeperkt',
  },

  announce: {
    fromTeam: 'Een woord van het team',
    forYou: 'Bericht voor jou',
    signed: 'van {auteur}',
    dismiss: 'Dit bericht sluiten',
  },

  admin: {
    title: 'Beheer',
    tabTools: 'Hulpmiddelen',
    halfMovesGames: '{n} partijen',
    announceSend: 'Versturen',
    notFound: 'Deze pagina bestaat niet',
    tryAgain: 'Probeer het zo nog eens.',
    serverDown: 'De server is niet bereikbaar.',
    modeComputer: 'Tegen de computer',
    modeTournament: 'Toernooi',
    modeCorrespondence: 'Correspondentie',
    paceRapid: 'Rapid',
    paceClassical: 'Klassiek',
    puzzles: 'Puzzels',
    statusCheckmate: 'Schaakmat',
    statusResign: 'Opgave',
    statusTimeout: 'Tijd om',
    statusStalemate: 'Pat',
    filterAll: 'Alle',
    filterOnline: 'Online',
    actionImpossible: 'Actie onmogelijk.',
    search: 'Zoeken',
    online: 'online',
    gamesCount: '{n} partijen',
    password: 'Wachtwoord',
    onlineMeasure: 'Online',
    toFix: 'Te herstellen',
    recentGames: 'Laatste partijen',
    white: 'Wit',
    black: 'Zwart',
    deleteGame: 'Deze partij verwijderen',
  },

  parts: {
    avatarChess: 'Schaken',
    avatarChessHint: 'De stukken van het spel, om bij het thema te blijven.',
    avatarAnimals: 'Dieren',
    avatarAnimalsHint: 'Het best herkenbaar in het klein.',
    avatarCreatures: 'Wezens',
    avatarCreaturesHint: 'Voor wie van fantasie houdt.',
    avatarNature: 'Natuur',
    avatarNatureHint: 'Eenvoudig, leesbaar, zonder pretentie.',
    avatarObjects: 'Voorwerpen',
    avatarObjectsHint: 'Een beetje karakter, zonder mascotte.',
    checkmate: 'Schaakmat',
    gains: 'Wint {n} punten',
    gainsOne: 'Wint {n} punt',
    loses: 'Verliest {n} punten',
    losesOne: 'Verliest {n} punt',
    evenTrade: 'Gelijke ruil',
    safeSquare: 'Veilig veld',
    withCheck: ' · schaak',
    defaultVoice: 'standaardstem',
    systemDefaultVoice: 'standaardstem van het systeem',
    neuralDown: 'De neurale spraakserver antwoordt niet.',
    engineSlow: 'De engine doet er te lang over om te starten.',
    engineStopped: 'Engine gestopt',
    engineNotStarted: 'Engine niet gestart',
    analysisCancelled: 'Analyse geannuleerd',
    positionRejected: 'Ongeldige stelling: de engine kan ze niet analyseren.',
    iaUnreadable: 'Onleesbaar antwoord van de aanbieder.',
    iaNoStream: 'De aanbieder gaf geen gegevensstroom.',
    loading3d: '3D laden…',
    iaModelUnavailable:
      'Dit model is niet beschikbaar voor je sleutel. Kies een ander uit de lijst.',
    iaKeyRefused: 'Je sleutel is geweigerd. Controleer hem in de instellingen.',
    iaOutOfCredit: 'Je tegoed bij deze aanbieder is op.',
    iaNoSuchModel: 'Dit model bestaat niet bij deze aanbieder. Kies een ander.',
    iaTooMany: 'Te veel verzoeken achter elkaar. Wacht een paar seconden.',
    iaUnreachable:
      "Dienst onbereikbaar. Draait hij op je eigen computer, laat hem dan webpagina's beantwoorden (variabele OLLAMA_ORIGINS bij Ollama).",
    iaTimeout: 'De aanbieder deed er te lang over om te antwoorden.',
    iaPickModel: 'Kies eerst een model.',
    iaEnterKey: 'Voer eerst je sleutel in.',
    iaServerError: 'De aanbieder heeft problemen (fout {code}). Probeer het zo opnieuw.',
    iaNoProvider: 'Geen aanbieder ingesteld.',
  },

  common: {
    readMore: 'Meer lezen',
    moveNumber: 'Zet {n}',
    moveNumberLower: 'zet {n}',
    by: 'door {nom}',
    assistant: 'Assistent',
    evaluation: 'Beoordeling: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Wit',
    black: 'Zwart',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Rapid',
    classical: 'Klassiek',
    correspondence: 'Correspondentie',
    puzzle: 'Puzzels',
    versus: 'tegen {nom}',
    loading: 'Laden…',
    error: 'Fout',
    retry: 'Opnieuw proberen',
    cancel: 'Annuleren',
    confirm: 'Bevestigen',
    close: 'Sluiten',
    save: 'Opslaan',
    back: 'Terug',
    next: 'Volgende',
    previous: 'Vorige',
    copy: 'Kopiëren',
    copied: 'Gekopieerd!',
    share: 'Delen',
    yes: 'Ja',
    no: 'Nee',
    of: 'van',
    you: 'Jij',
    computer: 'Computer',
    guest: 'Gast',
    anonymous: 'Anoniem',
  },
}
