/**
 * Svenska.
 *
 * La Suède a une longue tradition de clubs et de correspondance, et une
 * communauté en ligne très active. Traduction complète.
 */

import type { Traduction } from '../dictionary.ts'

export const sv: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Hitta det. Varje gång.',
    description:
      'Den fria schackplattformen: guidade lektioner med röst, analys förklarad drag för drag, partier mot datorn eller med vänner. Gratis, utan reklam, utan obligatoriskt konto.',
  },

  nav: {
    today: 'I dag',
    me: 'Jag',
    everything: 'Allt annat',
    everythingHint: 'Hela appen, sorterad efter vad du vill göra',
    restOfSection: 'Resten av avdelningen {rubrique}',
    home: 'Start',
    play: 'Spela',
    career: 'Karriär',
    careerHint: 'Tolv kapitel, från första draget till första rena vinsten',
    puzzles: 'Problem',
    openings: 'Öppningar',
    endgames: 'Slutspel',
    analysis: 'Analys',
    vision: 'Brädblick',
    glossary: 'Ordlista',
    glossaryIntro:
      '{n} termer förklarade med enkla ord: reglerna, materialet, partiets faser och de motiv som coachen kan känna igen och namnge i dina partier. {illustres} av dem visas på ett bräde: deras namn har en prick. Högtalaren till höger om varje ord läser upp förklaringen.',
    famRegles: 'Regler',
    famPieces: 'Pjäser och material',
    famPhases: 'Partiets faser',
    famEvaluation: 'Värdering och spel',
    famMotifs: 'Taktiska motiv',
    leaderboard: 'Rankning',
    friends: 'Vänner',
    editor: 'Redigerare',
    studies: 'Studier',
    settings: 'Inställningar',
    signIn: 'Logga in',
    signUp: 'Skapa konto',
    signOut: 'Logga ut',
    menu: 'Meny',
    community: 'Gemenskap',
    tools: 'Verktyg',
    more: 'Mer',
    moreHint: 'Gemenskap, verktyg, konto och inställningar',
    account: 'Konto',
    about: 'Om',
    credits: 'Tack och licenser',
    installDesktop: 'Installera på datorn',
    privacy: 'Integritet',
    admin: 'Administration',
    updatesAvailable: '{n} uppdatering(ar) tillgänglig(a)',
    vsComputer: 'Mot datorn',
    vsFriend: 'Mot någon',
    lichess: 'Mot någon på Lichess',
    localGame: 'Två på den här skärmen',
    correspondence: 'Mina korrespondenspartier',
    tournaments: 'Turneringar',
    watch: 'Se ett parti',
    lessons: 'Guidade lektioner',
    palier: 'Din nivå',
    principes: 'Principer och minneslista',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Dagens utmaning',
    analyseGame: 'Analysera ett parti',
    stats: 'Statistik',
    myProfile: 'Min profil',
    clock: 'Klocka',
    eloCalculator: 'Elo-räknare',
    draw: 'Lottning',
    arbiter: 'Domarlathund',
    vsComputerHint: '20 nivåer, 7 personligheter',
    vsFriendHint: 'en länk, eller flera dagar per drag',
    lichessHint: 'riktiga motståndare, dygnet runt',
    localGameHint: 'två personer, en enhet',
    clockHint: 'klockan till ditt parti på riktigt bräde',
    eloCalculatorHint: 'vad en turnering ger eller kostar dig',
    drawHint: 'färger, lottning, startordning',
    arbiterHint: 'reglerna man tvistar om, på en sida',
    correspondenceHint: 'partierna där det är din tur',
    tournamentsHint: 'en arena: man kommer och går när man vill',
    leaderboardHint: 'vilka som spelar här, och hur starkt',
    friendsHint: 'din lista och mottagna utmaningar',
    statsHint: 'vad dina partier säger om ditt spel',
    watchHint: 'pågående partier',
    lessonsHint: '{n} lektioner, från noll till repertoar',
    palierHint: 'vad som kostar dig poäng på din nivå',
    principesHint: 'minneslistan före varje drag, och principerna',
    openingsHint: '3810 namngivna öppningar',
    endgamesHint: '3568 sorterade ställningar',
    visionHint: 'känna igen rutorna på ett ögonblick',
    glossaryHint: 'termerna, förklarade',
    puzzlesHint: 'taktik, på din nivå',
    puzzleRushHint: 'så många som möjligt, mot klockan',
    puzzleDuel: 'Problemduell',
    puzzleDuelHint: 'mot en vän, på tre minuter',
    dailyChallengeHint: 'samma ställning för alla',
    analyseGameHint: 'drag för drag, med skälen',
    studiesHint: 'dina kommenterade ställningar',
    editorHint: 'bygga en ställning',
    levelTest: 'Nivåtest',
    levelTestHint: 'sex minuter för att veta var du står',
    firstWin: 'Första vinsten',
    firstWinHint: 'pjäserna och matten, medan du spelar',
    progress: 'Bli bättre',
    listen: 'Lyssna på kursen',
    listenHint: 'lektionerna, upplästa',
    groupLearn: 'Lär dig',
    groupTrain: 'Träna',
    groupReference: 'Uppslag',
  },

  home: {
    statsLevels: 'motståndarnivåer, från {min} till {max} Elo',
    statsTablebase: 'pjäser: slutspel perfekt lösta',
    heroTitle: 'Schack, äntligen förklarat.',
    heroSubtitle:
      'En motor som inte bara säger vilket drag du ska spela, utan **varför**. En röst som följer dig. Och noll kronor, för alltid.',
    ctaGuest: 'Utan registrering',
    features: {
      coachTitle: 'En tränare som pratar',
      coachBody:
        'Varje drag kommenteras högt. Bindningen, gaffeln, grundradsmatten: du hör dem nämnas i samma stund som de dyker upp på ditt bräde.',
      analysisTitle: 'Förklarad analys',
      analysisBody:
        'Stockfish 19 kör för fullt på servern. Varje misstag klassas, bästa draget visas — och framför allt står skälet utskrivet.',
      levelsTitle: '20 nivåer, 7 temperament',
      levelsBody:
        'Från 100 till 3200 i Elo. Motståndare med stil: en stormar fram, en annan kväver, en tredje offrar allt. Välj din sparringpartner.',
      dataTitle: 'Miljontals ställningar',
      dataBody:
        '3810 namngivna öppningar, sex miljoner betygsatta och märkta problem, perfekta slutspel upp till sju pjäser. Allt fritt.',
      friendsTitle: 'Dina vänner, en länk',
      friendsBody:
        'Skapa ett parti, dela adressen, spela. Ingen registrering för gästen, ingen reklam, ingen gräns.',
      freeTitle: '100 % gratis, 100 % fritt',
      freeBody:
        'Ingen betalfunktion, ingen spårare, inga sålda uppgifter. Koden står under AGPL: driv den själv om du vill.',
    },
    badge: '100 % gratis · öppen källkod · reklamfritt',
    heroTitleTop: 'Schack,',
    heroTitleBottom: 'äntligen förklarat.',
    noSignup: 'Ingen registrering behövs för att spela eller lära sig.',
    accountBefore: 'Ett konto —',
    accountLink: 'gratis, ett användarnamn och ett lösenord',
    accountAfter:
      '— ger dig dagens utmaning, din svit, din rating per betänketid och historiken över dina partier.',
    goFurther: 'Gå vidare',
    statsGames: 'spelade partier',
    statsPuzzles: 'tillgängliga problem',
    statsOpenings: 'registrerade öppningar',
    startTitle: 'Var ska man börja?',
    discoverTitle: 'Schack är nytt för mig',
    discoverHint: 'Första lektionen · {lecon} · {minutes} min',
    discoverWin: 'Vinn ditt första parti',
    resumeTitle: 'Fortsätt där jag var',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: 'Jag kan redan spela',
    knowHint: 'Nivåtest · {n} ställningar',
    playTitle: 'Jag vill bara spela',
    playHint: 'Mot datorn · {n} nivåer · utan konto',
    catalogTitle: 'Tillräckligt för att bli bättre i åratal',
    dailyNeedsAccount: 'Kräver ett gratis konto — det håller räkningen på din dagssvit',
  },

  colonne: {
    metaTitle: 'I dag',
    metaDesc: 'Åtta korta övningar som passar din nivå. Till slut blir din bonde dam.',
    avance: '{n} av {total} rutor',
    debutTitre: 'Åtta rutor.',
    debutPhrase: 'Till slut blir din bonde dam.',
    resteTitre: '{n} rutor kvar.',
    resteTitreUne: 'En ruta kvar.',
    restePhrase: 'Sedan blir din bonde dam.',
    finiTitre: 'Dam!',
    finiPhrase: 'Nästa linje väntar i morgon.',
    commencer: 'Börja',
    continuer: 'Fortsätt',
    encore: 'En linje till',
    jouerPartie: 'Spela ett parti',
    choisir: 'Välj själv',
    aide: 'Hjälp mig',
    aideCoup: 'Visa mig draget',
    juste: 'Just så.',
    justeMat: 'Schackmatt.',
    rate: 'Inte det draget. Leta vidare.',
    suite: 'Bra. Och nu?',
    serie: '{n} dagars svit.',
    serieUne: 'Första dagen i din svit.',
    visiteurTitre: 'Schack, åtta rutor om dagen.',
    visiteurPhrase: 'Aldrig spelat? Din första vinst är fem minuter bort.',
    visiteurDebuter: 'Nu kör vi',
    visiteurReprendre: 'Fortsätt där jag var',
    visiteurSait: 'Jag kan redan spela',
    q: {
      mat: 'Hitta vägen till matt.',
      matUn: 'Matt i ett drag.',
      matDeux: 'Matt i två drag.',
      prise: 'Vad kan du slå?',
      dame: 'Din bonde kan bli dam.',
      roque: 'Sätt kungen i säkerhet: rockera.',
      passant: 'Slå bonden en passant.',
      double: 'Angrip två saker samtidigt.',
      clouage: 'Bind springaren framför dess dam.',
      decouverte: 'Flytta en pjäs, så schackar en annan.',
      parade: 'Schack! Stäng vägen.',
      saut: 'Låt springaren hoppa över.',
      centre: 'Ta centrum med en bonde.',
      sortie: 'Få ut din löpare.',
      gagnant: 'Hitta det bästa draget.',
      erreur: 'Du missade det här draget. Och nu?',
    },
  },

  ecrans: {
    quetes: 'Dagens problem och uppdrag',
    theme: 'Temaparti',
    apprendre: 'Lär dig',
    lecons: 'Lektioner',
    programme: 'Program',
    principes: 'Principer',
    lexique: 'Ordlista',
    puzzles: 'Problem',
    monNiveau: 'På min nivå',
    defi: 'Dagens problem',
    rush: 'Mot klockan',
    duel: 'Duell',
    vision: 'Hitta rutorna',
    ouvertures: 'Öppningar',
    explorer: 'Utforska',
    reviser: 'Öva mina',
    idees: 'Idéerna',
    finales: 'Slutspel',
    carriere: 'Karriär',
    quelquun: 'Med någon',
    unAmi: 'En vän',
    surLichess: 'På Lichess',
    correspondance: 'Korrespondens',
    memeEcran: 'På den här skärmen',
    tournois: 'Turneringar',
    arenes: 'Arenor',
    enDirect: 'Partier live',
    progres: 'Mina framsteg',
    palier: 'Mitt steg',
    erreurs: 'Mina misstag',
    coach: 'Min coach',
    chiffres: 'Mina siffror',
    analyse: 'Analys',
    unePartie: 'Ett parti',
    unePosition: 'En ställning',
    etudes: 'Mina studier',
    amis: 'Vänner',
    mesAmis: 'Mina vänner',
    classement: 'Rankning',
    pendule: 'Klocka',
  },

  moi: {
    chercher: 'Sök i appen',
    rien: 'Inget heter så.',
    title: 'Jag',
    metaDesc: 'Dina dagar, din nivå, dina partier och dina vänner.',
    visiteur: 'Du',
    jours: 'Dina senaste {n} dagar',
    joursFaits: '{faits} av {n} dagar spelade',
    legende: 'En bonde: du spelade. En dam: du blev klar med din linje.',
    compte: 'Skapa ett konto för att spara dina dagar och partier.',
    creer: 'Skapa ett konto',
    parties: 'Mina partier',
    erreurs: 'Mina misstag att repetera',
    amis: 'Mina vänner',
    chiffres: 'Mina siffror',
    analyser: 'Analysera ett parti',
    reste: 'Allt annat',
    reglages: 'Inställningar',
  },

  jouerNu: {
    niveauSur: 'Nivå {n} av {total}',
    moinsFort: 'Svagare',
    plusFort: 'Starkare',
    sansPendule: 'Utan klocka',
    minutes: '{n} min',
    pendule: 'Klocka',
    jouer: 'Spela',
    quelquun: 'Spela med någon',
    reprendre: 'Återuppta mitt parti',
    regler: 'Välj färg, hjälp…',
    autres: 'Andra sätt att spela',
  },

  debut: {
    accueilTitre: 'Vinn ditt första parti.',
    accueilPhrase: 'Aldrig spelat? Perfekt. Vi börjar tillsammans.',
    commencer: 'Nu kör vi',
    saitDeja: 'Jag kan redan spela',
    chemin: 'Steg {n} / {total}',
    etoiles: 'Stjärnor att fånga: {cases}',
    montre: 'Visa mig',
    bravo: 'Bra gjort!',
    pat: 'Kungen skulle sitta fast utan att vara angripen: remi. Prova något annat.',
    tourPerdue: 'Akta, kungen skulle ta ditt torn. Prova något annat.',
    pasMat: 'Inte än: den kan fly. Prova något annat.',
    finTitre: 'Schackmatt!',
    finPhrase: 'Första vinsten.',
    vraiePartie: 'Spela ett helt parti',
    lecons: 'Se lektionerna',
    recommencer: 'Börja om',
    tour: {
      titre: 'Torn',
      phrase: 'Det går rakt fram. Fånga stjärnorna!',
    },
    fou: {
      titre: 'Löpare',
      phrase: 'Den glider längs diagonalerna.',
    },
    dame: {
      titre: 'Dam',
      phrase: 'Rakt eller snett: starkast av alla.',
    },
    cavalier: {
      titre: 'Springare',
      phrase: 'Den hoppar: två rutor, sedan en åt sidan.',
    },
    roi: {
      titre: 'Kung',
      phrase: 'En ruta i taget. Den måste skyddas.',
    },
    pion: {
      titre: 'Bonde',
      phrase: 'Den går rakt och slår snett. Till slut blir den dam!',
    },
    mat: {
      titre: 'Schackmatt',
      phrase: 'Ett torn spärrar vägen för kungen. Angrip med det andra!',
    },
    victoire: {
      titre: 'Din tur',
      phrase: 'Bara kungen är kvar. Tryck den mot kanten, ett torn efter det andra.',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · nr {niveau}',
  },

  credits: {
    title: 'Tack och licenser',
    engines: 'Motorer och regler',
    datasets: 'Data',
    assets: 'Grafik och ljud',
    libraries: 'Bibliotek',
    intro:
      'Le Coup Parfait hade inte funnits utan andras fria arbete. Allt nedan används enligt sin licens, och den här sidan är en del av det: flera licenser kräver uttryckligen att upphovspersonen nämns.',
    licenceTitle: 'Licensen för Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait ges ut under',
    licenceStrong: 'GNU Affero General Public License v3 eller senare',
    licenceAfter:
      '. Valet är ingen slump: Stockfish har GPL, och varje verk som innehåller det måste välja en förenlig licens. AGPL lägger till ett avgörande villkor för en onlinetjänst: den som kör en ändrad version måste publicera källkoden.',
    licenceConcretely:
      'I praktiken: du får använda det, ändra det, köra det åt dina vänner och sprida det vidare. Enda skyldigheten är att låta nästa person göra detsamma.',
    nonCommercialBefore: 'Pjässet under licensen',
    nonCommercialAfter:
      '(icke-kommersiellt bruk) har medvetet lämnats utanför, hur vackra de än är: villkoret skulle göra fri spridning omöjlig.',
    moreAboutProject: 'Mer om projektet',
    by: 'av {auteur}',
    librariesCount: 'De {n} biblioteken som ingår i appen.',
  },

  play: {
    title: 'Spela',
    vsComputer: 'Mot datorn',
    vsComputerBlurb: 'Tjugofem nivåer, från allra första draget till stormästare.',
    vsFriend: 'Mot någon',
    vsFriendBlurb: 'Från femton sekunder till fjorton dagar per drag. En länk, eller en vän.',
    localGame: 'På samma skärm',
    localBlurb: 'Två spelare, en enhet.',
    watchGame: 'Se ett parti',
    watchBlurb: 'Följ andras partier direkt, drag för drag.',
    correspondence: 'Korrespondens',
    correspondenceShort: 'ett drag när du kan, över flera dagar',
    correspondenceBlurb: 'Ett drag när du kan, över dagar. Ingen väntar framför skärmen.',
    arena: 'Arena',
    arenaBlurb:
      'En turnering där man kommer och går när man vill, med ny lottning efter varje parti.',
    lobbyIntro:
      'Mot maskinen för att träna i din egen takt, mot en vän för nöjes skull, eller två vid samma skärm.',
    vsComputerDetail: '20 nivåer · 7 personligheter · från 100 till 3200 Elo',
    vsFriendDetail: 'Från 15 sekunder till 14 dagar per drag · en länk eller en vän',
    correspondenceDetail: 'Ett drag när du kan · 1 till 14 dagar per drag',
    localDetail: 'Brädet vänds efter varje drag om du vill',
    arenaDetail: 'Kom när du vill, gå när du vill',
    watchDetail: 'Pågående partier, drag för drag',
    opponentsHint:
      'De spelar verkligen olika: när de väljer drag lutar var och en åt det den gillar.',
    allPortraits: 'Alla porträtt',
    white: 'vit',
    black: 'svart',
    timeControl: 'Betänketid',
    start: 'Starta partiet',
  },

  computer: {
    back: 'Tillbaka till val av spelläge',
    intro: '{n} nivåer, {p} personligheter. Välj en motståndare strax över dig.',
    badFen: 'Ställningen går inte att spela.',
    badFenHint:
      'Kanske saknas en kung, eller så står en sida redan i schack. Partiet börjar som vanligt.',
    resume: 'Du har ett pågående parti',
    resumeDetail: 'Mot {moteur}, nivå {niveau} · med {couleur} · {coups} halvdrag, {depuis}.',
    forget: 'Glöm det',
    step1: 'Vem möter du?',
    opponentGroup: 'Motståndare',
    noneBeaten: 'Ingen nivå besegrad än. Börja med den första — den lär sig samtidigt som du.',
    bestBeaten: 'Högsta besegrade nivå:',
    winsOf: '{victoires} vinster på {parties} partier.',
    oneWinOf: '{victoires} vinst på {parties} partier.',
    nextToBeat: 'Möt nivå {niveau}, nästa att besegra',
    playStyle: 'Spelstil',
    styleHuman: 'Mänsklig (Maia)',
    styleHumanHint: 'Ett nätverk tränat på miljontals riktiga partier',
    styleEngine: 'Motor (Stockfish)',
    styleEngineHint: 'Den starkaste i världen, dämpad till vald nivå',
    styleHumanNote: 'Maia gör fel på samma sätt som människor verkligen gör på den nivån.',
    styleEngineNote: 'Stockfish spelar exakt och gör sedan plötsligt ett svagt drag.',
    styleOutOfRange:
      'Maia har lärt sig av mänskliga partier mellan {min} och {max} Elo och spelar inte utanför det: på nivå {niveau} spelar Stockfish. För att möta Maia, välj en nivå mellan {premier} och {dernier}.',
    step2: 'Din färg och betänketiden',
    yourColour: 'Din färg',
    colour: 'Färg',
    whiteStarts: 'Vit börjar. Växla för att lära dig.',
    randomColour: 'Slumpad färg',
    step3: 'Under partiet',
    ratedNeedsAccount: 'Kräver ett konto: det är där ratingen finns.',
    ratedHint:
      'Resultatet uppdaterar din rating i denna betänketid. I gengäld: inga ångrade drag, inga tips, inga kommentarer.',
    commentaryEach: 'Kommentera varje drag',
    commentaryRated: 'Inte tillgängligt i ratade partier: kommentaren visar det bästa draget.',
    commentaryHint:
      'Vad ditt drag är värt, de bästa alternativen och varför, uppläst. Rekommenderas för nybörjare.',
    commentaryOpponent: 'Kommentera även motståndaren',
    commentaryOpponentHint:
      'Dubbelt så många kommentarer. Mer för att plocka isär ett parti än för att spela det.',
    summaryRated: 'ratat parti',
    summaryCoach: 'tränare på',
    summaryPlain: 'utan kommentarer',
    engineLoading: 'Laddar motorn…',
    thinking: 'tänker…',
    engineLevel: 'Nivå {niveau}',
    backToGame: 'Tillbaka till partiet',
    continuePlays: 'Fortsätt — {adversaire} drar',
    reviewingGame: 'Du går igenom partiet. Inget raderas.',
    reviewingMove: 'Du går igenom partiet — drag {coup}. Inget raderas.',
    shouldHavePlayed:
      'Du borde ha spelat {conseille} i stället för {joue} — den blå pilen visar draget i ställningen före, inte ett drag att spela nu.',
    enginePreferred:
      'Ditt drag duger. Motorn föredrog knappt {conseille} — den blå pilen visar det i ställningen före, inte som ett drag att spela nu.',
    gameOptions: 'Partialternativ',
    yourMove: 'Ditt drag',
    advisedMove: 'Föreslaget drag (nr {rang})',
    evaluation: 'Värdering: {score}.',
    expectedLine: 'Väntad fortsättning: {coups}.',
    engineTop: 'Motorn sätter det först på det här djupet.',
    hintFailed: 'Det går inte att räkna ut ett tips just nu.',
    hintTitle: 'Fråga motorn om bästa draget',
    undoTitle: 'Ångrar ditt senaste drag och datorns svar',
    undoAria: 'Ångra ditt senaste drag',
    backToChapter: 'Tillbaka till kapitel {n}',
    backToTournament: 'Tillbaka till turneringen',
    otherSession: 'Annat pass',
    usedHint:
      'du bad om en ledtråd. Ingen rating, karriär eller dagsuppgift, men du förlorar inget heller.',
    usedTakeback:
      'du tog tillbaka ett drag. Ingen rating, karriär eller dagsuppgift, men du förlorar inget heller.',
    ratedAnnounceFailed: 'det här partiet blir inte ratat',
    ratedAnnounceFailedHint:
      'Servern kunde inte registrera anmälan. Gå tillbaka och starta om partiet så att det räknas.',
    unratedNoOpponent: 'motståndaren har ingen angiven rating.',
    unratedUnverifiable:
      'en vinst på tid eller för att datorn ger upp syns inte på brädet: den går inte att kontrollera.',
    unratedSetupPosition: 'partiet började inte från utgångsställningen.',
    unratedNotAnnounced: 'det var inte anmält före start. Starta om från inställningarna.',
    unratedMismatch: 'det stämmer inte med anmälan: nivå, betänketid eller färg ändrades.',
    unratedTooFast: 'det gick för fort för att ha spelats.',
    unratedTooShort: 'det är kortare än tio halvdrag.',
    unratedTooSoon: 'bara ett ratat parti per minut.',
    unratedOpponentMoves:
      'de mottagna dragen är inte de som servern spelade. Partiet finns kvar i din historik.',
    ratedServerLost: 'Servern svarar inte längre. Partiet fortsätter men räknas inte för rating.',
    unratedUnavailable: 'ratingtjänsten var inte tillgänglig. Partiet är sparat.',
    unratedUnknown: 'servern räknade det inte.',
    tcMinutes: '{m} min',
    tcUnlimited: 'Utan gräns',
    tcHelp3: 'Tre minuter var, utan tillägg. För reflexerna.',
    tcHelp5: 'Fem minuter var, utan tillägg.',
    tcHelp5i3: 'Fem minuter från start, tre sekunder extra per drag.',
    tcHelp10: 'Tio minuter var: rätt tempo för att lära sig.',
    tcHelp10i5: 'Tio minuter från start, fem sekunder extra per drag.',
    tcHelp15i10: 'Femton minuter, tio sekunder per drag: tid att räkna.',
    tcHelp30: 'Trettio minuter var, för ett riktigt långt parti.',
    tcHelpNone: 'Ingen klocka. Ta den tid du behöver.',
    opponentStrength: '≈ {elo} Elo · nivå {n} av {total}',
    ladderLabel: 'Välj motståndarens nivå, från 1 till {n}',
    ladderCard: 'Nivå {n}, {nom}, cirka {elo} Elo',
    ladderLevel: 'Nivå {n}',
    ladderBeaten: 'redan besegrad',
    ladderTier: 'Steget ”{palier}”. Osäker på din nivå?',
    ladderTest: 'Nivåtestet ger svaret',
    sessionToggle: 'Temapass',
    sessionHint: 'Ett tema från början och en summering av var det dök upp.',
    sessionRated: 'Inte i ratade partier: ett pass är övning.',
    leaveTitle: 'Lämna det pågående partiet?',
    leaveHint: 'Du kommer tillbaka till inställningarna för att starta ett nytt.',
    leaveAction: 'Lämna partiet',
    sessionThemes: 'Teman för nivån ”{palier}”',
    ratedSession: 'Inte tillgängligt i ett temapass: det är träning.',
    summarySession: 'Pass ”{theme}”',
  },

  live: {
    errors: {
      tooFast: 'För många åtgärder på en gång. Vänta lite.',
      missingSlug: 'Partiets kod saknas.',
      linkUsed: 'Länken hör till ett avslutat parti. Skapa ett nytt.',
      serverFull: 'Servern har redan så många partier den klarar. Försök igen om en stund.',
      tooManyRooms: 'Du har redan för många öppna partier. Avsluta ett innan du skapar ett nytt.',
      notAPlayer: 'Du spelar inte i det här partiet.',
      notPlaying: 'Partiet pågår inte.',
      notYourTurn: 'Det är inte din tur.',
      flagged: 'Tiden är ute.',
      illegal: 'Ogiltigt drag.',
      unknown: 'Servern nekade begäran.',
    },
    connecting: 'Ansluter till partiet…',
    gameLabel: 'Parti {slug}',
    serverDown: 'Spelservern kan inte nås',
    serverDownHint:
      'Livetjänsten svarar inte. Spela mot datorn så länge: det körs helt i webbläsaren.',
    reconnecting:
      'Anslutningen bröts, ansluter igen. Din plats är kvar: du förlorar bara om motståndaren väntar, och aldrig före halva tiden.',
    waitingPlayer: 'Väntar…',
    disconnected: 'frånkopplad',
    reviewOver: 'Du tittar på ett tidigare drag. Partiet är slut, ingen brådska.',
    reviewLive: 'Du tittar på ett tidigare drag. Klockan går dock vidare.',
    backToLive: 'Tillbaka till partiet',
    hintFailed: 'Det går inte att räkna ut ett tips just nu.',
    hintAlreadyTold: 'Motståndaren vet redan. Be om en ledtråd till.',
    hintWillTell: 'Fråga motorn efter bästa draget. Motståndaren får veta det.',
    hintAria: 'Be om en ledtråd',
    resignConfirm: 'Ge upp partiet?',
    resignAria: 'Ge upp partiet',
    drawOffered: 'Motståndaren erbjuder remi.',
    drawOfferedHint: 'Acceptera eller avböj nedan.',
    chat: 'Chatt',
    chatDialog: 'Partichatt',
    chatClose: 'Stäng chatten',
    chatEmpty: 'Säg hej till din motståndare.',
    messageActions: 'Rapportera eller blockera {nom}',
    report: 'Anmäl',
    reported: 'Anmält',
    block: 'Blockera {nom}',
    reportedToast: 'Meddelandet är anmält. Tack: administratören läser det.',
    reportFailed: 'Anmälan kunde inte skickas. Försök igen.',
    blockedToast: 'Du ser inte längre meddelanden från {nom}.',
    blockedLine: 'Du har blockerat {nom}: meddelandena är dolda.',
    unblock: 'Avblockera',
    chatPlaceholder: 'Meddelande…',
    chatAria: 'Chattmeddelande',
    chatSend: 'Skicka',
    waitingOpponent: 'Väntar på motståndaren…',
    waitingOpponentHint: 'Dela sidans adress. Partiet börjar så fort någon kommer.',
    copyLink: 'Kopiera länken',
    coachPanel: 'Tränaren',
    aboutMove: 'Om {coup} ·',
  },

  appariement: {
    row: 'Hitta motståndare',
    rowDetail: 'Någon som söker samma betänketid just nu. Ingen länk att skicka.',
    rowImpossible: 'Sökningen sker i realtid: välj en betänketid i minuter.',
    title: 'Hitta motståndare',
    intro: 'Välj en betänketid: du möter den första som söker samma.',
    timeControl: 'Betänketid att söka',
    categoryNote: '{categorie}. Rankat om ni båda är inloggade, annars vänskapligt.',
    search: 'Sök',
    back: 'Tillbaka',
    searching: 'Söker motståndare…',
    searchingHint: 'Med {cadence}. Ju längre du väntar, desto större ratingskillnad godtas.',
    elapsed: 'Väntetid: {duree}',
    cancel: 'Avbryt',
    found: 'Motståndare hittad: {pseudo}',
    errors: {
      badTimeControl: 'Den här betänketiden finns inte för snabbparning.',
      queueFull: 'För många söker just nu. Försök igen om en stund.',
      replaced: 'Din sökning flyttades till en annan flik.',
    },
  },

  lichess: {
    title: 'Spela på Lichess',
    intro: 'Riktiga motståndare utan att lämna det här brädet.',
    blurb: 'Riktiga motståndare dygnet runt, med ditt gratiskonto på Lichess.',
    detail: '10 till 30 minuter · vänskapligt eller rankat',
    link: 'Koppla mitt Lichess-konto',
    linkHint: 'Lichess är gratis och reklamfritt. Du får frågan om tillåtelse en enda gång.',
    signUp: 'Inget konto än? Skapa ett',
    linkedAs: 'Kopplat till {pseudo}',
    unlink: 'Koppla från',
    linkErrors: {
      refusee: 'Du nekade åtkomst. Ditt konto är inte kopplat.',
      echec: 'Kopplingen gick inte igenom. Försök igen.',
      expiree: 'Tillåtelsen har gått ut. Koppla kontot igen.',
      appli: 'Uppdatera appen för att koppla kontot.',
    },
    ongoing: 'Dina pågående partier',
    stakes: 'Typ av parti',
    ratedHint: 'Räknas i din Lichess-rating.',
    noHelp: 'Ingen tränare och inga tips: så är reglerna på Lichess.',
    searchErrors: {
      reseau: 'Lichess svarar inte. Kontrollera anslutningen.',
      attendre: 'Lichess ber om en paus. Försök om en minut.',
      refus: 'Lichess nekade sökningen. Du kanske har ett annat parti igång.',
      personne: 'Ingen just nu. Försök igen eller byt betänketid.',
    },
    newSearch: 'Ny sökning',
    notFound: 'Det här partiet kan inte spelas här.',
    firstMove: 'Din tur: dra snart',
    reconnecting: 'Återansluter till Lichess…',
    moveFailed: 'Draget kom inte fram. Spela det igen.',
    actionFailed: 'Lichess godkände det inte. Försök igen.',
    claimWin: 'Begär vinsten',
    abort: 'Avbryt partiet',
    aborted: 'Partiet avbrutet, utan följder.',
  },

  friendGame: {
    title: 'Spela mot någon',
    spectating: 'Du tittar på det här partiet. Du kan skriva i chatten men inte spela.',
    spectatingWithOthers:
      'Du tittar på det här partiet, åskådare: {n}. Du kan skriva i chatten men inte spela.',
    introLive: 'Välj betänketid och skicka en länk eller utmana en kontakt.',
    introDays: 'Ett drag var {jours}:e dag. Båda behöver konto: partiet måste kunna vänta på er.',
    introOneDay: 'Ett drag om dagen. Båda behöver konto: partiet måste kunna vänta på er.',
    timeControl: 'Betänketid',
    timeControlHint:
      '”3 | 2” betyder 3 minuter från start och 2 sekunder extra för varje drag du gör.',
    orOverDays: 'Eller över flera dagar',
    daysShort: 'korr.',
    dayUnit: '{n} d',
    sendLink: 'Skicka en partilänk',
    sendLinkDetail:
      'Ett parti med vem som helst. Motståndaren behöver inget konto: klicka och spela.',
    sendLinkImpossible: 'För flera dagar måste du välja någon i din lista.',
    inviteSomeone: 'Bjud in någon',
    inviteSomeoneDetail: 'Skicka din länk: efter registrering är ni vänner direkt.',
    signInToChallenge: 'Logga in för att utmana en vän',
    signInToChallengeDetail:
      'Utan konto fungerar partier via länk utmärkt, men det finns ingen vänlista.',
    yourFriends: 'Dina vänner',
    nobodyYet: 'ingen än',
    manageBook: 'Hantera listan',
    emptyBookBefore: 'Din lista är tom. Skicka inbjudningslänken eller',
    emptyBookLink: 'sök någon på namn',
    emptyBookAfter: 'om kontot redan finns.',
    online: 'online',
    offline: 'offline',
    challenge: 'Utmana',
    yourColour: 'Din färg',
    colourRandom: 'Slump',
    colourWhite: 'Vit',
    colourBlack: 'Svart',
    colourNote: 'Motståndaren får den andra färgen. När partiet är öppet ändras den inte.',
    guestName: 'Ditt namn (valfritt)',
    guestNameHint: 'Bara så att motståndaren vet vem det är.',
    ratedLabel: 'Rankat parti',
    ratedHint: 'Båda spelarnas rating uppdateras. Båda behöver konto.',
    noAccountBefore:
      'Du spelar utan konto: partiet fungerar men räknas inte och går inte att hitta efteråt.',
    noAccountLink: 'Logga in eller skapa ett konto',
    noAccountAfter: '— ett namn, ett lösenord, klart.',
    categoryNote:
      'Kategorin beror på hur länge ett parti på fyrtio drag skulle vara: under tre minuter bullet, under åtta blixt, under tjugofem snabbschack, däröver klassiskt. Var och en har sin egen rating.',
    ready: 'Partiet är klart',
    readyHint: 'Skicka länken till motståndaren. Partiet börjar när den öppnas.',
    enterGame: 'Gå till partiet',
    rated: 'Rankat',
    casual: 'Vänskapsparti',
    shareTitle: 'Ett schackparti på Le Coup Parfait',
    shareText: 'Kom och spela ett parti!',
    inviteTitle: 'Möt mig på Le Coup Parfait',
    inviteText: 'Kom och spela schack med mig.',
    linkCopied: 'Länken kopierad',
    linkCopiedHint: 'Skicka den till motståndaren.',
    inviteCopied: 'Inbjudningslänken kopierad',
    copyFailed: 'Kunde inte kopiera',
    copyFailedHint: 'Markera länken och kopiera den för hand.',
    challengeFailed: 'Utmaningen misslyckades.',
    challengeSent: 'Utmaning skickad till {pseudo}.',
    challengeSentHint: 'Väntar på svar.',
    createFailed: 'Partiet gick inte att skapa.',
    started: 'Partiet har börjat.',
    startedHint: 'Färgerna lottades.',
    serverUnreachable: 'Servern går inte att nå.',
  },

  board3d: {
    noWebgl: 'Webbläsaren saknar grafikacceleration. 2D-vyn spelar exakt samma parti.',
    switchTo2d: 'Byt till 2D',
    contextLost: 'Enheten tog tillbaka grafikminnet. Partiet fortsätter, inget är förlorat.',
    backTo2d: 'Tillbaka till 2D',
  },

  vision: {
    mistakes: '{n} misstag',
    mistakesOne: '{n} misstag',
    intro:
      'En ruta ropas upp och du klickar på den. Trettio sekunder. Så länge du måste fundera på var ”f6” ligger tas den tiden från kalkylen.',
    foundAndAccuracy: 'rutor hittade · {taux} % precision',
    over: 'Omgången är slut.',
    ready: 'Redo? Den första rutan visas här.',
    time: 'Tid',
    found: 'Hittade',
    record: 'Rekord',
    fromBlack: 'Se från svarts sida',
    fromBlackHint:
      'En annan övning, och den som oftast saknas: din egen sida kan du utantill, den andra aldrig.',
    noPenalty:
      'Ett misstag kostar ingen tid: målet är en reflex, inte stress. Sikta på trettio rutor på trettio sekunder.',
  },

  next: {
    dailyWorth: 'Samma för alla på din nivå, och den är värd {xp} av dagens {total} poäng. ',
    careerChapter: 'Karriär · kapitel {n}',
    someoneWaits: 'Någon väntar på dig',
    yourTurnAgainst: 'Det är ditt drag mot {adversaire}',
    opponentOnline: 'Online, vid brädet.',
    opponentOffline: 'Har tappat anslutningen, men partiet gäller fortfarande.',
    playMyMove: 'Spela mitt drag',
    gamesWaiting: '{n} partier väntar på ditt drag',
    oneGameWaiting: 'Ett parti väntar på ditt drag',
    correspondenceDetail: 'I korrespondens spelar man när man vill — men man spelar.',
    goThere: 'Gå dit',
    gameInProgress: 'Pågående parti',
    gameContinues: 'Ditt parti mot {adversaire} fortsätter',
    gameWaitsOpponent: 'Ditt parti väntar på en motståndare',
    thinking: 'Motståndaren tänker. Din plats är kvar.',
    nobodyOpened: 'Ingen har öppnat din länk än.',
    backToBoard: 'Tillbaka till brädet',
    gameLeftOpen: 'Oavslutat parti',
    computerLeftOpen: 'Ditt parti mot datorn lämnades öppet',
    halfMovesPlayed: '{n} halvdrag spelade. Det väntar på dig precis som det var.',
    oneHalfMovePlayed: '{n} halvdrag spelat. Det väntar på dig precis som det var.',
    resume: 'Återuppta',
    dailyChallenge: 'Dagens utmaning',
    onePositionOnly: 'En ställning, bara en, till midnatt',
    otherQuestsWait: '{n} andra uppdrag väntar nedanför.',
    oneOtherQuestWaits: '{n} annat uppdrag väntar nedanför.',
    lastQuest: 'Det är ditt sista uppdrag för dagen.',
    findTheMove: 'Hitta draget',
    aDailyQuest: 'Ett dagsuppdrag',
    pointsOfDay: '{xp} / {total} poäng i dag.',
    questsLeft: ' {n} uppdrag kvar före midnatt.',
    lastQuestBefore: ' Sista uppdraget före midnatt.',
    careerResumes: 'Din resa fortsätter där du slutade.',
    nothingUrgent: 'Inget brådskar',
    allUpToDate: 'Allt är klart',
    allUpToDateDetail: 'Utmaningen är löst och inget parti väntar. Kvar är glädjen i att spela.',
    playAGame: 'Spela ett parti',
  },

  local: {
    flipBoard: 'Vänd brädet',
    undoLast: 'Ångra senaste draget',
    gameOver: 'Partiet är slut',
    boardTurning: 'Draget är gjort: brädet vänds…',
    turnTo: '{couleur} vid draget',
    toMove: 'Vid draget',
    autoFlip: 'Automatisk vändning',
    autoFlipHint:
      'Brädet vänds efter varje drag så att var och en ser det från sin sida. Det väntar en sekund så att draget hinner synas. Bra när telefonen ligger mellan er.',
  },

  today: {
    title: 'I dag',
    pointsAria: 'Dagens poäng',
  },

  myGames: {
    yourUsernameOn: 'ditt namn på {service}',
    usernameOn: 'Användarnamn på {service}',
    vsComputer: 'Mot datorn',
    local: 'Två vid samma skärm',
    vsSomeone: 'Mot någon',
    won: 'Vinst',
    lost: 'Förlust',
    title: 'Dina partier',
    hint: 'De du spelat här. Ett klick laddar partiet, sedan är det bara att starta analysen.',
    collapse: 'Fäll ihop listan',
    versus: 'mot {nom}',
    someOpponent: 'en motståndare',
    level: '· nivå {n}',
    showOthers: 'Visa de {n} andra partierna',
  },

  moveReport: {
    analysingProgress: 'analys {n}/{total}',
    centipawnsLost: '{n} centibönder förlorade',
    title: 'Dragens kvalitet',
    acplTitle: 'Genomsnittlig förlust per drag, i centibönder: en bonde är värd hundra.',
    hideDetail: 'Dölj detaljerna',
    showDetail: 'Visa detaljer drag för drag',
  },

  guided2: {
    foundIt: 'Hittat: det var draget.',
    startPosition: 'Utgångsställningen. Tryck på ”Nästa” för att börja.',
    otherSide: 'Se brädet från andra sidan',
    seeAnswer: 'Visa svaret',
    endOfGame: 'Partiets slut',
    skip: 'Hoppa över',
    next: 'Nästa',
  },

  next2: {
    title: 'Och nu?',
    andMistakes: ' och {n} allvarliga fel.',
    andOneMistake: ' och {n} allvarligt fel.',
    noSeriousMistake: ' utan allvarliga fel men också utan precision.',
    phaseLine: '{phase} – {taux} % precision över {coups} drag,{suite}',
    costliestPhase: 'Det är fasen som kostade dig mest.',
    whereItRecurs: 'Ställningar där motivet återkommer',
    whatProgresses: 'Vad som för dig framåt på din nivå',
  },

  guided: {
    lostGround: 'Här tappade du mark. Din tur att hitta något bättre.',
    tryFirst: 'Gör draget du borde ha gjort, direkt på brädet.',
    trySecond: 'Inte det. Se vad motståndaren hotar med och vad som står ogarderat.',
    tryMore: 'Fortfarande inte: {n} försök. Svaret väntar om du hellre vill se det.',
  },

  career2: {
    pointsSuffix: 'karriärpoäng',
    pointsAria: 'Karriärpoäng: {n}',
    pointsBefore: '{n} p till {rang}',
    rankProgress: 'Framsteg inom rangen',
    lastRank: 'Sista rangen: det finns inget ovanför.',
    oldScale: 'Poäng från en tidigare skala, som uppdelningen ovan inte kan återskapa.',
    dayPointsNote:
      '”Dagens poäng” på kortet I dag är en annan räknare: den räknar dagens uppdrag, av {total}, och nollställs vid midnatt.',
    seeCareerMap: 'Se karriärkartan',
    scale:
      'En lektion ger {lecon}, ett karriärproblem {puzzle}, en vinst i duell {victoire}. Ett avslutat kapitel ger {chapitre}, plus {etoile} per stjärna, och stjärnor får du genom att lyckas {sansAide}.',
    noHelp: 'utan hjälp',
    xpLines: {
      lecon: 'genomförda lektioner',
      leconOne: 'genomförd lektion',
      puzzle: 'lösta problem',
      puzzleOne: 'löst problem',
      victoire: 'duellvinster',
      victoireOne: 'duellvinst',
      chapitre: 'avslutade kapitel',
      chapitreOne: 'avslutat kapitel',
      etoile: 'vunna stjärnor',
      etoileOne: 'vunnen stjärna',
    },
    steps: {
      lecon: 'Lektionen',
      leconDetail: 'Två till fem minuter, på brädet',
      puzzles: 'Träningen',
      puzzlesDetail: '{n} problem på temat',
      puzzlesDetailOne: '{n} problem på temat',
      duel: 'Duellen',
      duelDetail: '{n} vinster krävs',
      duelDetailOne: '{n} vinst krävs',
      bilan: 'Genomgången',
    },
    nextLesson: 'Börja lektionen',
    nextPuzzles: 'Till problemen',
    morePuzzles: '{n} problem till',
    morePuzzlesOne: '{n} problem till',
    nextDuel: 'Möt motståndaren',
    moreDuel: 'En vinst till',
    pointsTowards: '{acquis} / {requis} poäng till {rang}',
    maxRank: 'Högsta rangen nådd',
    pointsWord: 'poäng',
    newRank: 'Ny rang: {rang}',
    starsOutOf3: '{n}/3 stjärnor',
    starsOutOf3One: '{n}/3 stjärnor',
  },

  moves: {
    start: 'Början',
    previous: 'Föregående drag',
    stopPlayback: 'Stoppa uppspelningen',
    playThrough: 'Spela upp partiet',
    playThroughLong: 'Spela upp partiet drag för drag',
    list: 'Draglista',
    empty: 'Spelade drag visas här.',
    reviewGroup: 'Gå igenom dragen',
    firstMove: 'Första draget (Home)',
    previousArrow: 'Föregående drag (vänsterpil)',
    nextArrow: 'Nästa drag (högerpil)',
    lastMove: 'Sista draget (End)',
  },

  gate: {
    stillFree:
      'Att spela, lära, lösa problem och analysera dina partier är helt fritt, utan att skapa något. Kontot är gratis: ett namn, ett lösenord, och adressen är frivillig.',
    lookAnyway: 'Titta ändå',
  },

  appli: {
    title: 'Android-appen',
    intro:
      'Le Coup Parfait i din telefon: en ikon på hemskärmen, helskärm och ingen webbläsare att öppna.',
    download: 'Ladda ner appen',
    fileLine: 'Version {version} · APK-fil för Android',
    installTitle: 'Installera',
    step1:
      'Tryck på ”Ladda ner appen” i din Android-telefon. Om webbläsaren varnar för att sådana filer kan vara skadliga, bekräfta nedladdningen.',
    step2:
      'Öppna filen le-coup-parfait.apk från nedladdningsaviseringen eller i appen Filer, under Nedladdningar.',
    step3:
      'Första gången blockerar Android appar som inte kommer från Play Butik: tryck på ”Inställningar”, slå på ”Tillåt från den här källan” och gå tillbaka.',
    step4: 'Tryck på ”Installera”. Springaren dyker upp på hemskärmen.',
    fromComputer: 'Vid en dator? Öppna sidan i telefonen.',
    iphone:
      'På iPhone och iPad finns ingen fil: lägg till sidan från Safari med delningsknappen och sedan ”Lägg till på hemskärmen”.',
    updatesTitle: 'Uppdateringar',
    updatesContent:
      'Innehållet uppdaterar sig självt: appen visar sidan direkt, och alla nyheter kommer på en gång.',
    updatesShell:
      'Själva appen ändras mer sällan. När en ny version kommer erbjuds den och läggs över den gamla: konto, partier och inställningar finns kvar.',
    notificationsTitle: 'Aviseringar',
    notificationsInApp:
      'Appen hör av sig som andra appar: en inbjudan, en vänförfrågan, ett drag i korrespondensschack, dagens problem. Slå på dem i Inställningar, fliken Aviseringar.',
    yourApp: 'Din app',
    installedVersion: 'Version {version}',
    upToDate: 'Uppdaterad',
    newVersion: 'Version {version} är klar.',
    update: 'Uppdatera',
    auto: 'Automatisk uppdatering',
    updatesByPlay: 'Uppdateringar kommer via Play Butik, som för dina andra appar.',
    autoHint:
      'När en ny version kommer laddar appen ner den själv och öppnar installationen. Android ber dig alltid bekräfta.',
    stepAuthorize:
      'Tillåt ”Le Coup Parfait” att installera appar och kom tillbaka hit: uppdateringen fortsätter av sig själv.',
    stepDownload: 'Laddar ner uppdateringen…',
    stepDownloadPercent: 'Laddar ner uppdateringen… {pourcentage} %',
    stepInstaller: 'Bekräfta uppdateringen i Androids fönster.',
    stepError: 'Uppdateringen kunde inte laddas ner. Kontrollera anslutningen och försök igen.',
    signInTitle: 'Få aviseringar i den här telefonen',
    signInBlurb:
      'Logga in i appen: då kan du få inbjudningar, drag i korrespondensschack och påminnelsen om dagens problem.',
    bannerTitle: 'Ny version av appen',
    bannerBlurb: 'Version {version} läggs över den här: konto och partier finns kvar.',
  },

  suppressionCompte: {
    title: 'Radera ditt konto',
    intro: 'Det är för alltid: det går inte att ångra.',
    erased:
      'Det som raderas: din e-postadress, ditt lösenord, dina framsteg, analyser och studier, vänner, utmaningar, aviseringar, din rating och dess historik.',
    kept: 'Det som finns kvar: dina partier, under ett anonymt namn (joueur-…), eftersom de också är dina motståndares. Inget i dem pekar längre på ditt konto.',
    password: 'Ditt lösenord',
    confirmName: 'Skriv ditt användarnamn, {pseudo}, för att bekräfta',
    button: 'Radera mitt konto för alltid',
    done: 'Ditt konto är raderat. Hej då!',
    signedOut: 'Logga in först: raderingen bekräftas med ditt lösenord.',
    admin:
      'Ett administratörskonto kan inte raderas härifrån: namnet ger rättigheter, och den som tog det sedan skulle få dem.',
    forgot: 'Glömt lösenordet? Återställ det först och kom sedan tillbaka.',
    link: 'Radera mitt konto',
  },

  confidentialite: {
    title: 'Integritetspolicy',
    intro:
      'Vad Le Coup Parfait vet om dig, varför, hur länge och hur du raderar allt. Inga annonser, ingen besöksmätning, ingen vidareförsäljning: inget sådant finns här.',
    updated: 'Uppdaterad: {date}',
    whoTitle: 'Vem som ansvarar',
    who: 'Den här webbplatsen är en installation av Le Coup Parfait, en fri programvara. Den drivs av sin administratör, den enda med tillgång till servern och databasen.',
    contact: 'För alla frågor om dina uppgifter: {contact}.',
    contactUnknown:
      'För alla frågor om dina uppgifter, skriv till administratören för den här installationen.',
    withoutAccountTitle: 'Utan konto',
    withoutAccount:
      'Du kan spela, lära dig och analysera utan konto. Inställningar och framsteg stannar då i din webbläsare: servern ser dem inte. En enda kaka sparas, för språket, så att serverns meddelanden kommer på rätt språk (ett år).',
    accountTitle: 'Med konto',
    accountPublic:
      'Ditt användarnamn, din avatar, dina rankingtal, din statistik och dina senaste partier. De är offentliga: så fungerar en topplista.',
    accountPassword: 'En hash av ditt lösenord, aldrig själva lösenordet.',
    accountGoogle:
      'Om du loggar in med Google: ditt Google-kontos id och, om den är bekräftad, din e-postadress. Google får i sin tur veta att du loggar in på Le Coup Parfait.',
    accountEmail:
      'Din e-postadress, om du anger den: den används bara för att återställa lösenordet.',
    accountProgress:
      'Dina partier, dina framsteg (lektioner, problem, karriär, dagens utmaning), sparade analyser och studier, konton som din tränare följer, dina vänner och utmaningar.',
    accountSessions:
      'Dina sessioner, med webbläsarens namn så att du känner igen dina enheter, och kakan som håller dig inloggad (30 dagar).',
    notificationsTitle: 'Aviseringar',
    notifications:
      'Slår du på dem registreras enheten med din tidszon, så att den dagliga påminnelsen kommer i rätt tid. I en webbläsare är innehållet krypterat bara för den: Google, Mozilla eller Apple förmedlar det utan att kunna läsa det. I Android-appen går det via Googles Firebase Cloud Messaging, som kan läsa titel och text, till exempel ”Någon bjuder in dig till ett parti”. ”Sluta ta emot” raderar registreringen.',
    outsideTitle: 'Vad som lämnar servern',
    outsideTablebase:
      'Slutspel med högst sju pjäser: bara ställningen skickas till Lichess slutspelstabeller.',
    outsideImport:
      'Import av partier: användarnamnet du skriver skickas till chess.com eller Lichess.',
    outsideLichess:
      'Spela på Lichess, om du kopplar ditt konto: webbläsaren talar direkt med Lichess, som ser dina partier och din IP-adress. Behörigheten stannar på din enhet och når aldrig den här servern. ”Koppla från” återkallar den.',
    outsideCoach:
      'Din tränare, om den får följa ett konto: ditt användarnamn på Chess.com eller Lichess sparas här, och vår server läser dina partier där regelbundet tills du stoppar det.',
    outsideAi:
      'AI-assistenten, om du ställer in den: ställningen eller dragen, analysen och din fråga går till vald leverantör (OpenAI, Anthropic, Google, Mistral, OVHcloud…), utan spelarnas namn. Din nyckel, om en behövs, passerar den här servern, som varken sparar den eller skriver den i någon logg. En lokal modell, som Ollama, anropas direkt från din webbläsare.',
    outsideEmail: 'E-post för att återställa lösenordet, till din adress.',
    outsideVoice:
      'Webbläsarens talsyntes kan, beroende på system, använda en onlinetjänst. Serverns egen röst stannar på servern.',
    outsideNothingElse:
      'Inget mer: inget typsnitt, skript eller bild laddas från en annan webbplats.',
    chatTitle: 'Chatten i partier',
    chat: 'Meddelanden i ett liveparti sparas bara så länge partiet pågår. Anmäler du ett sparas det med avsändarens användarnamn så att administratören kan läsa det, och raderas efter högst 90 dagar. Spelare du blockerar stannar i din webbläsare.',
    retentionTitle: 'Hur länge',
    retention:
      'Dina uppgifter finns kvar så länge kontot finns. Sessioner upphör efter 30 dagar. Databasen säkerhetskopieras varje dag och varje kopia sparas i 14 dagar: raderade uppgifter är alltså helt borta efter två veckor.',
    deleteTitle: 'Radera ditt konto',
    delete:
      'Du kan radera ditt konto när som helst, från profilen eller den särskilda sidan, i appen och i webbläsaren. Allt som bara är ditt raderas. Dina partier, som också är motståndarnas, finns kvar under ett anonymt namn, utan något som pekar på dig.',
    rightsTitle: 'Dina rättigheter',
    rights:
      'Du kan begära en kopia av dina uppgifter, rättelse eller radering genom att skriva till kontakten ovan. Är du inte nöjd kan du också vända dig till dataskyddsmyndigheten.',
  },

  horsLigne: {
    title: 'Ingen anslutning',
    pageNeedsNetwork: 'Den här sidan behöver en. Under tiden kan du använda:',
    stillWorks: 'Det som fungerar offline',
    retry: 'Försök igen',
    ratedNeedsNetwork: 'Rankade partier kräver anslutning.',
    engineTakesOver: 'Ingen anslutning: datorn fortsätter med motorn i din enhet.',
    settingTitle: 'Offline',
    settingBlurb: 'Lektioner, dina öppningar och partier mot datorn, även på tåget.',
    ready: 'Klart',
    downloading: 'Laddar ner… {n} %',
    failed: 'Nedladdningen avbröts. Försök igen.',
    download: 'Ladda ner',
    downloadSize: 'Ladda ner ({mo} MB)',
  },

  installDesktop: {
    title: 'På din dator',
    intro:
      'En ikon på skrivbordet och ett eget fönster, utan flikar och adressfält. Inget att ladda ner: det är samma sajt.',
    button: 'Installera på den här datorn',
    done: 'Installerat: Le Coup Parfait väntar på skrivbordet.',
    chrome: 'Chrome eller Edge: klicka på installationsikonen till höger i adressfältet.',
    safari: 'Safari på Mac: Arkivmenyn, sedan ”Lägg till i Dock”.',
    firefox: 'Firefox kan inte installera en sajt: öppna sidan i Chrome eller Edge.',
  },

  install: {
    alreadyDone: 'Redan klart: du läser det här i den installerade appen.',
    ios: 'På iPhone och iPad: tryck på dela, sedan ”Lägg till på hemskärmen”. Det aktiverar även aviseringar.',
    blurb:
      'En ikon på hemskärmen, helskärm, utan adressfält, och inget att ladda ner från en butik: det är samma webbplats.',
    manual: 'Leta efter ”Installera” eller ”Lägg till på hemskärmen” i webbläsarens meny.',
  },

  leaderboard: {
    unavailable: 'Topplistan är inte tillgänglig',
    unavailableHint: 'Snart tillbaka. Resten av sidan fungerar.',
    empty: 'Ingen på topplistan än',
    intro:
      'Glicko-2-rating som på de stora plattformarna. Det krävs minst {n} partier för att synas här.',
    gamesAndWinRate: '{n} partier · {taux} % vinster',
    emptyHint:
      'Spela {n} rankade partier med den här betänketiden för att synas här. Båda spelarna behöver konto.',
    conservativeBefore: 'Ordningen bygger på en',
    conservativeStrong: 'försiktig rating',
    conservativeAfter:
      ' — två standardavvikelser dras av. Den som just vunnit tre partier är fortfarande svårbedömd och går inte direkt upp i topp. Regelbundet spel minskar osäkerheten och får dig att klättra.',
    provisionalNote:
      'Frågetecknet betyder preliminär rating: den rör sig fortfarande mycket. Det tar ungefär tio partier att få den säkrare, fler om motståndarna är långt från din nivå.',
  },

  verify: {
    alreadyDoneText: 'Adressen för {pseudo} var redan bekräftad. Inget mer att göra.',
    thanksText:
      'Tack, {pseudo}. Adressen används för att återställa ett glömt lösenord och inget annat.',
    incompleteLink: 'Länken är ofullständig.',
    serverUnreachable: 'Servern går inte att nå.',
    alreadyDone: 'Det var redan gjort',
    confirmed: 'Adressen är bekräftad',
    accountWorks: 'Kontot fungerar: bara adressen återstår att bekräfta.',
  },

  stakesList: {
    pageIntro:
      '{n} öppningar förklarade genom vad de vill, inte genom varianter: idén, bondestrukturen, vardera sidans plan och fällan i de tio första dragen.',
    afterE4: 'Efter 1.e4',
    afterE4Sub: 'Centrum tas direkt, och de sex sätten att svara.',
    afterD4: 'Efter 1.d4',
    afterD4Sub: 'Långsammare, slutnare, med planer på trettio drag.',
    noCentrePawn: 'Ingen bonde i centrum',
    noCentrePawnSub: 'Engelskt och Réti: centrum kontrolleras på håll, med pjäser.',
    title: 'Vad öppningarna går ut på',
    intro:
      'Ingen variant att plugga in. Tio drag teori hjälper inte om du inte vet vad du vill i det elfte, och motståndaren lämnar boken nästan alltid i det fjärde. Kvar är planen: tre meningar per öppning, och den gäller hela partiet.',
    searchPlaceholder: 'Sök en öppning, en ECO-kod, en fälla…',
    searchAria: 'Sök bland öppningsbladen',
    noMatch: 'Inget blad matchar ”{recherche}”. Utforskaren kan alla 3 810 namngivna öppningar.',
    explorerNote:
      'Finns inte din öppning? Utforskaren kan 3 810, känner igen dem vid dragomkastning och ger statistik per nivå.',
  },

  game: {
    timeLeftOf: 'Tid kvar för {nom}',
    writesToYou: '{nom} skriver till dig',
    unreadMessages: '{n} olästa meddelanden',
    unreadMessagesOne: '{n} oläst meddelande',
    yourTurn: 'Din tur',
    opponentTurn: 'Motståndaren tänker…',
    thinking: 'Tänker…',
    check: 'Schack!',
    checkmate: 'Schackmatt',
    stalemate: 'Patt — remi',
    draw: 'Remi',
    resign: 'Ge upp',
    offerDraw: 'Erbjud remi',
    drawOffered: 'Remi erbjuden',
    acceptDraw: 'Anta remin',
    declineDraw: 'Avböj',
    takeback: 'Ta tillbaka draget',
    takebackRequested: 'Återtagning begärd',
    rematch: 'Returmatch',
    newGame: 'Nytt parti',
    flipBoard: 'Vänd brädet',
    analyse: 'Analysera partiet',
    moves: 'Drag',
    captured: 'Slagna pjäser',
    hint: 'Ledtråd',
    showThreats: 'Visa hoten',
    youWon: 'Du vann!',
    youLost: 'Du förlorade',
    itsADraw: 'Remi',
    byCheckmate: 'genom schackmatt',
    byResignation: 'genom uppgivning',
    byTimeout: 'på tid',
    byStalemate: 'genom patt',
    byRepetition: 'genom ställningsupprepning',
    byFiftyMoves: 'genom femtiodragsregeln',
    byInsufficientMaterial: 'otillräckligt material',
    ratingChange: 'Rating',
    over: {
      whiteWins: 'Vit vinner',
      blackWins: 'Svart vinner',
      win: 'Vinst!',
      loss: 'Förlust',
      draw: 'Remi',
      close: 'Stäng',
      against: 'mot {adversaire}',
      moveCount: '{n} drag',
      moveCountOne: '{n} drag',
      share: 'Dela',
      shareWin: 'Jag slog {adversaire} i schack på {coups}. Din tur!',
      shareLoss: '{adversaire} slog mig i schack på {coups}. Kan du bättre?',
      shareDraw: 'Remi mot {adversaire} på {coups}. Kan du bättre?',
      shareLocal: 'Ett schackparti, klart på {coups}. Ska vi spela ett?',
      shareCopied: 'Resultatet kopierat',
      shareCopiedHint: 'Klistra in det var du vill.',
      shareFailed: 'Kunde inte kopiera',
      notRated: 'Oratat parti:',
      timeoutNoMate: 'tiden gick ut, men motståndaren kunde inte längre sätta matt',
      continueUntimed: 'Fortsätt utan klocka',
      continueUntimedHint: 'Resultatet på tid står fast; resten räknas inte i statistiken.',
      continuedUntimed:
        'Partiet fortsatte efter slutet: det här utfallet räknas inte i statistiken.',
      rewindMate: 'Tillbaka till före matten',
      rewindMateHint:
        'Förlusten räknas ändå. Spela om slutet och se vad som gick att göra. ”Ångra” går längre tillbaka.',
      pgnEvent: 'Parti på Le Coup Parfait',
      seanceTheme: 'Passets tema',
      seanceNever:
        'Temat dök inte upp i det här partiet. Det händer: prova samma pass i ett annat.',
      seanceFor: 'för dig',
      seanceAgainst: 'emot dig',
      seanceMovesBefore: 'Dök upp vid dina drag',
      seanceMovesAfter: '— du hittar dem i draglistan eller i analysen.',
      questTitle: 'Dagsuppdrag',
      questDone: '— klart',
      questAllDone: 'Alla dagsuppdrag är klara.',
      questRemaining: 'Du har {n} uppdrag kvar i dag.',
      questRemainingPlural: 'Du har {n} uppdrag kvar i dag.',
      questTodo: 'Inte än: det krävs en vinst. Ett parti till så är det klart.',
      backToQuests: 'Tillbaka till dagsuppdragen',
      playAgain: 'Spela ett parti till',
      backToMenu: 'Tillbaka till menyn',
    },
    reasons: {
      checkmate: 'genom schackmatt',
      stalemate: 'genom patt — kungen står inte i schack men inget drag är möjligt',
      resign: 'genom uppgivning',
      timeout: 'på tid',
      draw: 'genom överenskommelse',
      insufficientMaterial: 'otillräckligt material för matt',
      threefold: 'genom trefaldig upprepning',
      fiftyMoves: 'enligt femtiodragsregeln',
      aborted: 'partiet avbrutet',
      abandoned: 'partiet övergivet',
    },
    view2D: '2D-vy',
    view3D: '3D-vy',
    switchView: 'Byt vy',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\neller en hel PGN, eller en FEN-ställning.',
    doneServer: 'Analysen klar (motor på servern).',
    doneBrowser: 'Analysen klar (motor i webbläsaren).',
    engineServer: 'Stockfish på servern',
    engineBrowser: 'Stockfish i webbläsaren',
    hideWhy: 'Dölj',
    why: 'Varför?',
    winLossPoints: '−{n} p',
    title: 'Analys',
    pageTitle: 'Analysen, förklarad',
    tagShort: 'Drag för drag: vad som vände partiet och vad som var bäst.',
    moveLine: 'Drag {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} vinstpoäng',
    tagLong:
      'Klistra in ett parti och se drag för drag vad som vände det: bästa draget på brädet och skälet förklarat.',
    noMove: 'Inget drag kändes igen.',
    noMoveHint: 'Klistra in en PGN, en FEN eller en draglista.',
    failed: 'Analysen misslyckades.',
    tryAgainSoon: 'Försök igen om en stund.',
    notFound: 'Analysen hittades inte.',
    notFoundHint: 'Den kan ha tagits bort.',
    reopenFailed: 'Den analysen gick inte att öppna.',
    handedOverEmpty: 'Partiet som kom innehöll inga drag.',
    handedOverEmptyHint: 'Klistra in PGN för hand eller spela ett parti till.',
    clipboardUnavailable: 'Urklipp är inte tillgängligt.',
    clipboardUnavailableHint: 'Klistra in texten för hand.',
    onlineGames: 'Dina partier online',
    onlineGamesHint:
      'Chess.com eller Lichess, bara med användarnamnet. Inget konto behövs här och inget sparas.',
    gameToAnalyse: 'Parti att analysera',
    halfMoves: '{n} halvdrag',
    pastePlaceholder: 'Klistra in en PGN, en draglista eller en FEN',
    whichSide: 'Vilken sida är du?',
    neitherSide: 'Ingen',
    sideHint: 'Förklaringarna riktar sig till den här spelaren, även vid motståndarens drag.',
    depthLabel: 'Analysdjup',
    depthHint:
      'Djupare = säkrare men långsammare. 18 räcker för en klubbspelares misstag; 24 för att skilja två bra drag åt.',
    handedOverReady:
      'Ditt parti är klart, med din färg vald. Justera djupet om du vill och starta analysen.',
    sharedServer:
      'Motorn går igenom varje ställning på en delad server: räkna med ungefär trettio sekunder per parti. Gratis och utan gräns, men det finns bara en maskin.',
    phasePositionsServer: 'Bedömer ställningar (motor på servern)',
    phasePositionsBrowser: 'Bedömer ställningar (motor i webbläsaren)',
    phaseWriting: 'Skriver förklaringarna',
    abort: 'Avbryt analysen',
    engineNote:
      'Analysen använder först Stockfish på servern. Är den inte tillgänglig fortsätter den i din webbläsare, lite mindre djupt.',
    pgnEvent: 'Analys från Le Coup Parfait',
    pgnCopied: 'PGN kopierad',
    pgnCopiedHint: 'Klistra in den var du vill: anteckningarna följer med.',
    copyRefused: 'Webbläsaren nekade kopieringen',
    copyRefusedHint: 'Använd ”PGN” för att få filen.',
    imageFailed: 'Bilden gick inte att skapa',
    imageFailedHint: 'Webbläsaren kunde inte rita ställningen.',
    imageSaved: 'Bilden sparad',
    imageSavedHint: 'Ställningen med det senaste draget markerat.',
    gameResult: 'Partiets resultat',
    backToDashboard: 'Tillbaka till översikten: kurva, alternativ, nyckelögonblick',
    stepByStepTitle: 'Steg för steg: ett bräde, en mening, en knapp',
    stepByStep: 'Steg för steg',
    voiceOn: 'Slå på rösten',
    voiceOff: 'Stäng av rösten',
    copyPgnTitle: 'Kopiera kommenterad PGN för analys på annat håll',
    downloadPgnTitle: 'Ladda ner det kommenterade partiet som PGN',
    saveImageTitle: 'Spara ställningen som PNG-bild',
    analyseAGame: 'Analysera ett parti',
    otherGame: 'Ett annat parti',
    recommendedLine: 'Rekommenderad variant',
    notReplayable:
      'Det draget går inte att spela om i den här ställningen: en förklaring vore påhittad.',
    whatYouCouldPlay: 'Vad du kunde ha spelat',
    rankTitle: 'Drag {rang} av {total} enligt motorn',
    moveNotationTitle: 'Draget i schacknotation',
    scoreTitle: 'Bedömning efter draget, i bönder. Positivt: vit står bättre.',
    engineLineTitle: 'Variant som motorn väntar sig: {coups}',
    playedTitle: 'Draget du spelade i partiet',
    played: 'spelat',
    bestTitle: 'Motorns förstaval i ställningen: det som skulle spelas',
    best: 'bäst',
    summary: 'Partisammanfattning',
    accuracy: 'Träffsäkerhet',
    noTurningPoint: 'Inget drag vände partiet: fördelen bytte aldrig sida tvärt.',
    keyMoments: 'Nyckelögonblick',
    winner: 'Partiets vinnare',
    averageLossOf: 'genomsnittlig förlust: {acpl} hundradels bönder ·',
    performanceOf: 'prestation i det här partiet ≈ {elo} Elo',
    performanceTitle:
      'Vad dragen i partiet är värda, inte din rating. Ett enda grovt misstag förlorar ett bra parti, och en svag motståndare förskönar siffran.',
    import: 'Importera ett parti',
    importPlaceholder: 'Klistra in en PGN, en FEN eller en draglista här…',
    analyse: 'Starta analysen',
    analysing: 'Analyserar…',
    depth: 'Djup',
    bestMove: 'Bästa draget',
    yourMove: 'Ditt drag',
    evaluation: 'Bedömning',
    evalBar: 'Bedömningsstapel',
    whyBetter: 'Varför det är bättre',
    engineLines: 'Motorns varianter',
    openingPlayed: 'Spelad öppning',
    estimatedLevel: 'Uppskattad nivå',
    averageLoss: 'Genomsnittlig förlust',
    exportPgn: 'Exportera som PGN',
    speak: 'Läs högt',
    stopSpeaking: 'Sluta läsa',
  },

  ia: {
    title: 'AI-assistent',
    optional: 'Valfritt. Allt annat i appen fungerar utan den.',
    blurbBefore:
      'Förklaringen till varje drag skrivs av appen själv, offline och utan nyckel. Kopplar du in ditt eget konto får du en sak till:',
    blurbStrong: 'hela partier genomgångna och svar på dina egna frågor',
    blurbAfter: '— ”vad händer om jag spelar något annat?”, ”varför är den rutan svag?”.',
    enable: 'Slå på assistenten',
    enableHint: 'Med ditt eget konto, eller en gratis tjänst som inte kräver något.',
    provider: 'Leverantör',
    onYourMachine: 'på din dator',
    keyRequired: 'nyckel krävs',
    keyOptional: 'nyckel valfri',
    apiKey: 'API-nyckel',
    pasteKey: 'Klistra in din nyckel här',
    keyOptionalPlaceholder: 'Lämna tomt om tjänsten inte ber om någon',
    keyStorage:
      'Sparas bara i den här webbläsaren, aldrig på våra servrar och aldrig med ditt konto.',
    model: 'Modell',
    refreshList: 'Uppdatera listan',
    pickModel: '— välj en modell —',
    savedModel: '{modele} (sparad)',
    noModelLocal: 'Ingen modell hittades. Starta tjänsten, ladda ner en modell och uppdatera.',
    noModelRemote:
      'Ange din nyckel för att se listan, eller skriv modellnamnet som din leverantör använder.',
    retiredModel:
      'Modellen hör till en utfasad generation. Den misslyckas vid första anropet, välj en nyare.',
    seeModels: 'Se modellerna hos {fournisseur} ↗',
    answerLength: 'Svarets längd',
    lengthShort: 'mycket kort',
    lengthMedium: 'lagom',
    lengthLong: 'utförligt',
    testConnection: 'Testa anslutningen',
    testOk: 'svarar',
    testKo: 'misslyckades',
    answers: 'Assistenten svarar.',
    noAnswer: 'Assistenten svarar inte.',
    remoteKeyBefore: 'Din nyckel sparas i den här webbläsaren och skickas bara till',
    remoteKeyMiddle: '. Webbläsare får inte anropa de här tjänsterna direkt, så begäran',
    remoteKeyStrong: 'går via den här servern',
    remoteKeyAfter:
      ', som skickar den vidare utan att spara något. På en server du inte driver själv betyder det att lita på värden; en lokal tjänst har inte den nackdelen.',
    localKeyBefore: 'Tjänsten körs på din dator: webbläsaren talar direkt med den och',
    localKeyStrong: 'inget går via våra servrar',
    localKeyAfter:
      '. Om anropet misslyckas måste den oftast få tillåtelse att svara webbsidor (variabeln',
    localKeyEnd: 'för Ollama).',
    keysCleared: 'Nycklarna är raderade från den här webbläsaren.',
    clearKeys: 'Radera alla mina nycklar från den här webbläsaren',
    otherService: 'En annan tjänst',
    removeProvider: 'Ta bort {nom}',
    customName: 'Namn',
    customUrl: 'API-adress',
    customUrlHint: 'Den OpenAI-kompatibla grundadressen, utan ”/chat/completions”.',
    customAdd: 'Lägg till',
    addOpenAiService: 'Lägg till en OpenAI-kompatibel tjänst',
    badAddress: 'Ogiltig adress.',
    badAddressHint: 'Till exempel: https://api.groq.com/openai/v1',
    defaultCustomName: 'OpenAI-kompatibel tjänst',
    groupFree: 'Gratis',
    groupAccount: 'Med ditt konto',
    noKeyNeeded: 'ingen nyckel behövs',
    freeKey: 'gratis nyckel',
    someModelsFree: 'delvis gratis',
    getKey: 'Skapa en nyckel hos {fournisseur} ↗',
    mayLog: 'Leverantören kan spara gratisförfrågningar.',
    nonCommercial: 'Gratis endast för icke-kommersiellt bruk.',
    keyIsBilled: 'Gratis utan nyckel. Anger du en nyckel debiteras användningen.',
    emptyAnswer:
      'Modellen svarade ingenting. Försök igen, eller välj en annan i assistentens inställningar.',
    freeLimit:
      'Tjänstens gratisgräns är nådd. Välj en annan gratis leverantör, eller försök senare.',
    cutShort: 'Svaret slutade i förtid.',
    gameTitle: 'Partigenomgång av en AI',
    gameInvite:
      'En AI går igenom ditt parti utifrån motorns analys: vad som avgjorde det och vad du bör öva på.',
    gameConnect: 'Anslut en AI',
    gameStart: 'Gå igenom partiet',
    gameWarning: 'Skrivet av en AI: det kan bli fel. Motorns siffror gäller.',
    gameSettings: 'Inställningar för AI-assistenten',
    askHabit: 'Vilket misstag återkommer?',
    askTraining: 'Vad ska jag öva på den här veckan?',
  },

  commentary: {
    winChancesLost: ' · −{n} p vinstchans',
    best: 'bäst',
    listenWhy: 'Lyssna på varför {coup}',
    listenExplanationOf: 'Lyssna på förklaringen av {coup}',
    playInstead: '{coup} – hellre det här',
    notReplayable: 'Draget kan inte spelas om i den här ställningen.',
    notReplayableHint: 'En förklaring vore bara en gissning.',
    placeholder:
      'Kommentarsläget är på. Efter varje drag ser du vad du kunde ha spelat: de tre bästa alternativen och varför.',
    staleBefore: 'Om ditt drag',
    staleAfter: '– ställningen har ändrats sedan dess.',
    check: 'Schack',
    mate: 'Matt',
    review: 'Titta igen',
    analysing: 'Analyserar draget…',
    muteVoice: 'Stäng av rösten',
    unmuteVoice: 'Slå på rösten',
    replayFull: 'Hör hela förklaringen igen',
    replay: 'Hör förklaringen igen',
    hideBestMove: 'Dölj föreslaget drag på brädet',
    showBestMove: 'Visa föreslaget drag på brädet',
    bestMoveAria: 'Visa föreslaget drag',
    resume: 'Fortsätt partiet',
    pauseToRead: 'Pausa för att läsa',
    resumeShort: 'Fortsätt',
    pauseShort: 'Paus',
    whatYouCouldPlay: 'Vad du kunde ha spelat',
    played: 'spelat',
    yourMoveBest: 'Ditt drag – det bästa',
    nothingBetter: 'Motorn hade inget bättre.',
    disable: 'Stäng av kommentarsläget',
    toggleTitle: 'Kommentera varje drag live',
    mode: 'Kommentarläge',
  },

  quality: {
    brilliant: 'Briljant',
    great: 'Enda draget',
    best: 'Bästa draget',
    excellent: 'Utmärkt',
    good: 'Bra drag',
    book: 'Teori',
    forced: 'Tvingat drag',
    inaccuracy: 'Onoggrannhet',
    mistake: 'Misstag',
    blunder: 'Grovt fel',
    miss: 'Missad chans',
  },

  legend: {
    aria: 'Vad pilarna betyder',
    safeWins: 'Du vinner material',
    safeWinsTitle: 'Draget vinner mer än det riskerar.',
    safeSquare: 'Säker ruta',
    safeSquareTitle: 'Där är pjäsen inte hotad, eller så är den garderad.',
    evenTrade: 'Jämnt byte',
    evenTradeTitle: 'Du förlorar lika mycket som du slår.',
    losesPiece: 'Du förlorar pjäsen',
    losesPieceTitle: 'Pjäsen skulle slås utan tillräcklig kompensation.',
    played: 'Ditt drag',
    playedTitle: 'Draget du just spelade.',
    playedBad: 'Ditt drag (misstag)',
    playedBadTitle: 'Det spelade draget: motorn bedömer det som klart sämre.',
    best: 'Hellre det här',
    bestTitle: 'Vad du borde ha spelat i stället för ditt drag, i föregående ställning.',
    hint: 'Ledtråd',
    hintTitle: 'Draget som tipset föreslår.',
    look: 'Titta här',
    lookTitle: 'Det som tränaren visar dig.',
    danger: 'Hot',
    dangerTitle: 'Ett motståndardrag att se upp med.',
    solution: 'Lösningen',
    solutionTitle: 'Det väntade draget.',
    yourMoveNamed: '{coup} – ditt drag',
    insteadNamed: '{coup} – i stället för ditt drag',
    playedNamed: '{coup} – det spelade draget',
    mistakeNamed: '{coup} – misstag',
  },

  learn: {
    title: 'Lär dig',
    subtitle: 'Guidade lektioner, i din takt, med ett bräde och en röst.',
    pageTitle: 'Lär dig schack',
    intro:
      '{lecons} guidade lektioner, {etapes} steg och en röst som förklarar varje drag. Du kan börja utan att kunna något: första lektionen startar med ett tomt bräde.',
    yourProgress: 'Dina framsteg',
    lessonsOf: '{faites} / {total} lektioner',
    resumeWhere: 'Fortsätt där du slutade',
    whereToStart: 'Var ska jag börja',
    chapterN: 'kapitel {n}',
    stepOf: 'steg {n} / {total}',
    stepsCount: '{n} steg',
    chaptersCount: 'kapitel: {n}',
    expandAll: 'Fäll ut allt',
    collapseAll: 'Fäll ihop allt',
    chapterHeading: 'Kapitel {n}',
    doneOf: '{faites} / {total} klara',
    resumable: 'kan återupptas',
    totalHours:
      'Totalt ungefär {n} timmars innehåll. Ingen lektion är låst: gå vart du vill, i vilken ordning du vill.',
    palierTitle: 'Din nivå',
    palierBlurb:
      'Kursen ordnad efter det som kostar dig flest poäng på din nivå, och de motiv du verkligen missar.',
    palierDetail: 'Utifrån din rating eller ett test med tolv ställningar',
    principesTitle: 'Principer och checklista',
    principesBlurb:
      'Fyra frågor före varje drag och de tre fasernas principer, var och en med sitt undantag.',
    principesDetail: 'Checklistan visas också under dina partier',
    ecouteTitle: 'Lyssna på kursen',
    ecouteBlurb:
      'Lektionerna upplästa, utan att du rör något. För att repetera medan du gör något annat.',
    ecouteDetail: '{etapes} steg, efter varandra',
    seanceTitle: 'Träningsparti',
    seanceShort: 'ett parti kring ett enda tema',
    seanceBlurb:
      'Ett parti med ett tema som tillkännages i förväg och en genomgång som visar var det dök upp.',
    seanceDetail: 'Motståndare anpassad till din nivå',
    chapters: 'Kapitel',
    lessons: 'lektioner',
    minutes: 'min',
    start: 'Börja',
    resume: 'Fortsätt',
    completed: 'Klar',
    locked: 'Låst tills vidare',
    nextLesson: 'Nästa lektion',
    previousLesson: 'Föregående lektion',
    yourTurnToPlay: 'Din tur: spela det angivna draget.',
    correct: 'Precis!',
    tryAgain: 'Inte riktigt — försök igen.',
    showMe: 'Visa mig',
    replay: 'Se igen',
    progress: 'Framsteg',
    levels: {
      beginner: 'Nybörjare',
      intermediate: 'Medel',
      advanced: 'Erfaren',
    },
  },

  train: {
    title: 'Träna',
    intro:
      'Samma ställningar, fyra sätt att använda dem: hitta rätt drag, känna igen det snabbt, lösa en om dagen – eller mäta din nivå.',
    puzzles: 'Problem',
    puzzlesBlurb:
      'En ställning, ett drag att hitta. Svårigheten följer din, och ett fel stänger inte övningen.',
    puzzlesDetail: '6 miljoner ställningar · 12 teman · eget rating',
    rush: 'Puzzle rush',
    rushBlurb:
      'Så många ställningar som möjligt innan tiden är slut. Här räknar man inte längre, man känner igen.',
    rushDetail: '3 minuter, 5 minuter eller överlevnad · tre fel och rundan är slut',
    daily: 'Dagens utmaning',
    dailyBlurb: 'En enda ställning, samma för alla på din nivå. Nästa kommer vid midnatt.',
    dailyDetail: 'Räknas till sviten och dagens uppdrag',
    dailyDone: 'klart',
    levelTest: 'Nivåtest',
    levelTestBlurb:
      'Tolv ställningar, svårare eller lättare beroende på dina svar. På slutet en uppskattad nivå och vad du bör öva på.',
    levelTestDetail: 'Sex minuter · rör varken din Elo eller din problemrating',
  },

  progress: {
    title: 'Bli bättre',
    intro:
      'Lektioner och karriär för att lära, ställningar att öva på, uppslagsverk nära till hands. Din nivå säger var du ska börja.',
    metaDesc:
      'Din nivå, nivåtestet, guidade lektioner, karriären och problemen, allt på ett ställe.',
    palier: 'Din nivå',
    palierBlurb: 'Det som kostar mest poäng på din nivå, och motiven du missar.',
    palierDetail: 'Utifrån din rating eller nivåtestet',
    levelTest: 'Nivåtest',
    levelTestBlurb:
      'Ställningar som blir svårare eller lättare efter dina svar. Till slut en nivå och vad du bör öva på.',
    levelTestDetail: 'Rör varken din Elo eller din problemrating',
    lessons: 'Guidade lektioner',
    lessonsBlurb: 'Ett bräde, en röst som förklarar varje drag, och inget är låst.',
    lessonsDetail: '{n} lektioner, från reglerna till en öppningsrepertoar',
    career: 'Karriär',
    careerBlurb: 'Kapitel att klara, vart och ett med lektion, problem och en duell.',
    careerDetail: 'Kräver ett konto, för att spara dina framsteg',
    puzzles: 'Problem',
    puzzlesBlurb: 'En ställning, ett drag att hitta. Svårigheten följer din.',
    puzzlesDetail: 'Ett fel avslutar inte övningen',
    daily: 'Dagens utmaning',
    dailyBlurb: 'Samma ställning för alla på din nivå. Nästa kommer vid midnatt.',
    dailyDetail: 'Räknas till din svit',
    dailyDone: 'klart',
  },

  level: {
    title: 'Nivåtest',
    intro:
      'Tolv ställningar, svårare eller lättare beroende på dina svar. Till sist en uppskattad nivå och vad som hjälper dig framåt.',
    howItWorks: 'Så fungerar det',
    how1: 'En ställning, ett drag, sedan nästa. Hittar du det blir nästa svårare, annars lättare. Ingen ledtråd och inget andra försök.',
    how2: 'Ställningarna kommer från Lichess katalog och svårigheten är mätt på miljontals försök. Det är ingen åsikt utan en mätning.',
    how3: 'Testet ändrar varken din pusselrating eller din Elo. Räkna med sex minuter.',
    lastTest: 'Senaste test: {elo}, {date}. Ett nytt test ersätter resultatet.',
    start: 'Starta testet',
    seeMyTier: 'Visa min nivå',
    loadFailed: 'Ställningen kunde inte laddas.',
    serviceDown: 'Pusseltjänsten går inte att nå.',
    needsCatalogue: 'Testet är snart tillbaka. Under tiden kan du spela ett parti.',
    levelSetFailed: 'Din nivå är uppmätt, men den första motståndaren kunde inte ställas in.',
    positionOf: 'Ställning {n} av {total}',
    positionRating: 'rating {cote}',
    whiteToPlay: 'Vit vid draget: hitta bästa draget.',
    blackToPlay: 'Svart vid draget: hitta bästa draget.',
    found: 'Hittat',
    missed: 'Miss',
    theMoveWas: 'Draget var',
    nothingToFix:
      'Inget att rätta nu: testet mäter, det undervisar inte. Du hittar motivet igen i listan på slutet.',
    nextPosition: 'Nästa ställning',
    seeMyLevel: 'Se min nivå',
    whereWeAre: 'Så går mätningen',
    nextAround: 'Nästa ställning runt',
    narrowing: 'Uppskattningen blir säkrare för varje svar.',
    yourLevel: 'Din uppskattade nivå',
    foundOf: '{reussies} / {total} hittade',
    inGame: 'i partier, ungefär: skalan för appens rating',
    range: 'mellan {bas} och {haut}',
    pickedUp: 'Ditt nivåtest har hämtats',
    pickedUpHint:
      'Din startrating är {elo} i stället för från noll. Dina första partier justerar den.',
    unknownPosition: 'En av testets ställningar hittades inte.',
    incoherentRun: 'Detta liknar inte ett test som gjorts klart.',
    onPuzzleScale: 'på pusselskalan',
    twoNumbers:
      'Siffrorna skiljer sig, och det är normalt: ett pussel säger att det finns något att hitta, ett parti aldrig. Använd den första för motståndare, den andra för övningar.',
    yourTier: 'Din nivå',
    firstOpponentBefore: 'Första föreslagna motståndare mot datorn:',
    firstOpponentAfter:
      'Alla {paliers} nivåer går att nå med reglaget, åt båda håll, och din rating ändras bara när du spelar.',
    whatProgresses: 'Vad som hjälper mig nu',
    playAtThisLevel: 'Spela på den här nivån',
    retake: 'Gör om testet',
  },

  tier: {
    sources: {
      partie: 'enligt din partirating',
      puzzle: 'uppskattat från din problemrating',
      test: 'enligt ditt nivåtest',
      declare: 'enligt det du angav vid registreringen',
    },
    title: 'Din nivå',
    intro:
      'Programmet, ordnat inte efter kapitel utan efter vad som kostar dig flest poäng på din nivå. Inget nytt att lära här, bara ordningen.',
    yourLevel: 'Din nivå',
    nextTierFrom: 'Nästa steg från {min}: {nom}.',
    takeTest: 'Gör nivåtestet',
    retake: 'Gör om testet',
    fromDeclaration:
      'Siffran kommer från ditt svar vid registreringen, inte från en mätning. Tolv ställningar räcker för att kontrollera den.',
    stale:
      'Din mätning är {jours} dagar gammal. Har du tränat sedan dess är programmet inte längre ditt.',
    testNeutral:
      'Tolv ställningar, sex minuter. Testet rör varken din rating eller din pusselrating.',
    unknown:
      'Vi vet inte än var du står: inget ratat parti, inget pussel. Tolv ställningar räcker, och ingen rating ändras.',
    showAnyway: 'Jag är nybörjare, visa ändå',
    weaknesses: 'Vad du verkligen missar',
    weaknessesCount: '{n} motiv uppmätta',
    weaknessesHint:
      'Beräknat från dina pussel, motiv för motiv. De du sett färre än fem gånger räknas inte: två missar av två säger inget.',
    weaknessFound: '{n} av {total} hittade',
    bestReturn: 'Vad som ger mest just nu',
    tierNamed: 'Steg',
    eloAndAbove: 'från {min} Elo',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} hävstänger, efter utdelning',
    practise: 'Omsätt i praktiken',
    practiseHint:
      'Ett träningsparti på ditt steg: passande motståndare, tema i förväg, kommentarer och en genomgång av var temat dök upp.',
    session: 'Träningsparti',
    sixTiers: 'De sex stegen',
    backToMine: 'Tillbaka till mitt steg',
    alreadySeen: 'redan sett',
    lessonNamed: 'Lektion · {titre}',
    guidedLesson: 'Guidad lektion',
    puzzlesOnTheme: 'Pussel på detta tema',
    inGameSpeed: '({cadence}, partier: {parties})',
    inGameSpeedOne: '({cadence}, partier: {parties})',
    provisionalLeft: '— ännu preliminärt: minst {n} partier till för ett säkert värde',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Principer och checklista',
    intro:
      'Fyra frågor innan du drar och {n} vägledande principer, var och en med fallet där den inte gäller.',
    theMemo: 'checklistan',
    beforeEveryMove: 'Före varje drag.',
    memoHint:
      'Tio sekunder, i den här ordningen. Den första frågan är viktigast och mest försummad: på lägre nivåer är det vanligaste felet att följa sin egen plan utan att ha tittat på motståndarens drag.',
    showInGame: 'Visa checklistan under mina partier',
    showInGameHint:
      'En hopfällbar panel under brädet, mot datorn. Stäng av den när det blivit en vana: det är meningen med all hjälp.',
    listTitle: 'Principerna och deras undantag',
    shownCount: '{n} visas',
    opening: 'Öppning',
    endgame: 'Slutspel',
    positional: 'Positionsspel',
    phase: 'Fas i partiet',
    allPhases: 'Allt',
    middlegameShort: 'Mittspel',
    spokenPrinciple: '{regle} {pourquoi} Utom: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Omsätt i praktiken',
    practiseHint:
      'En princip man läst ändrar ingenting; en princip man tillämpat tjugo gånger i rad ändrar allt. Just därför tillkännager lärpartierna ett tema innan de börjar.',
    readAloud: 'Varje princip kan läsas upp: högtalaren till höger.',
  },

  puzzles: {
    solutionSpoken: 'Lösningen är {coup}',
    title: 'Problem',
    streakChip: 'svit på {n}',
    subtitle: 'Sex miljoner taktiska ställningar, ordnade efter tema och nivå.',
    yourRating: 'Din problemrating',
    findTheMove: 'Hitta bästa draget',
    whiteToPlay: 'Vit att dra',
    blackToPlay: 'Svart att dra',
    correct: 'Bra sett!',
    incorrect: 'Det är inte det.',
    solved: 'Löst',
    next: 'Nästa problem',
    retry: 'Försök igen',
    showSolution: 'Visa lösningen',
    themes: 'Teman',
    allThemes: 'Alla teman',
    streak: 'Svit',
    loadFailed: 'Det gick inte att ladda ett problem.',
    unusable: 'Pusslet går inte att använda',
    unusableHint: 'Pusslets ställning stämmer inte med lösningen. Nästa blir bra.',
    noneAvailable: 'Inget problem tillgängligt',
    emptyBase: 'Pusslen är snart tillbaka. Försök igen om en stund.',
    serviceDown: 'Pusseltjänsten går inte att nå.',
    spokenWhite: 'Vit vid draget. Hitta bästa draget.',
    spokenBlack: 'Svart vid draget. Hitta bästa draget.',
    onlyOne: 'Hitta det bästa draget. Det finns bara ett.',
    findBest: '— hitta bästa draget',
    notIt: 'Det är inte det. Ett försök till.',
    solutionIs: 'Lösning:',
    dailyDone: 'Dagens utmaning klar!',
    dailyAlreadyDone: 'redan gjort i dag',
    dailyOnlyOne: 'en enda ställning',
    timedRun: 'På tid',
    solvedTitle: 'Löst!',
    solvedDaily: 'Det var dagens ställning, samma för alla på din nivå. Nästa kommer vid midnatt.',
    solvedFirstTry: 'På första försöket. Precis det gällde det att se.',
    solvedAfterTries: 'Bra spelat. Gör ett till på samma tema så att motivet fastnar.',
    failedTitle: 'Miss',
    shouldHavePlayed: 'Draget var',
    replayRevealed:
      'Spela ställningen igen: genom att göra draget själv lär du dig känna igen motivet direkt.',
    replayOrReveal:
      'Spela ställningen igen, eller be om lösningen om du kört fast: genom att göra draget själv lär du dig känna igen motivet.',
    whatToSee: 'Vad som fanns att se',
    puzzleRating: 'Problemranking: {cote}',
    skip: 'Hoppa över',
    restart: 'Börja om',
    myQuests: 'Mina uppdrag',
    leaveDaily: 'Andra problem',
    seeCategory: 'Visa kategorin',
    accountHint:
      'Skapa ett konto för att följa din pusselrating och slippa samma ställningar igen.',
    themeNames: {
      all: 'Alla',
      fork: 'Gaffel',
      pin: 'Bindning',
      skewer: 'Spett',
      discoveredAttack: 'Avdragsattack',
      hangingPiece: 'Hängande pjäs',
      mateIn1: 'Matt i 1',
      mateIn2: 'Matt i 2',
      backRankMate: 'Bakradsmatt',
      sacrifice: 'Offer',
      promotion: 'Förvandling',
      zugzwang: 'Dragtvång',
      trappedPiece: 'Fångad pjäs',
      quietMove: 'Tyst drag',
    },
    dailyPuzzle: 'Dagens problem',
  },

  session: {
    badge: 'träningspass',
    opponentLevel: '{elo} Elo · nivå {niveau}',
    atThisTier: 'på det här steget: {n}',
    title: 'Träningsparti',
    countOne: 'pass: {n}',
    countMany: 'pass: {n}',
    intro:
      'Ett parti mot datorn med en motståndare på din nivå, ett tema som sägs i förväg och en genomgång som berättar var det dök upp.',
    whichLevel: 'På vilken nivå',
    opponentBefore: 'Din motståndare:',
    opponentAfter:
      ', runt {elo} Elo, alltså ungefär din nivå. Ett pass är inget styrkeprov: är motståndaren för stark dyker temat aldrig upp.',
    whichTheme: 'Om vilket tema',
    pickForMe: 'Välj åt mig',
    beforeStarting: 'Innan du börjar',
    commentEachMove: 'Kommentera varje drag',
    commentEachMoveHint:
      'Efter varje drag du gör: de tre bästa möjligheterna med skäl, och förslaget med en pil. Det går bra att spela utan.',
    whatYouWatch: 'Vad du håller koll på',
    atTheEnd: 'I slutet',
    debriefPromise:
      'Genomgången räknar ställningarna där ”{theme}” dök upp, för dig och emot dig, och säger vid vilka drag.',
    start: 'Starta passet',
    pickTheme: 'Välj ett tema',
  },

  coach: {
    nav: 'Min coach',
    navHint: 'Följer dina partier på Chess.com och Lichess',
    metaTitle: 'Min coach',
    metaDesc:
      'Coachen läser dina partier på Chess.com och Lichess, analyserar dem och säger vad du bör öva på.',
    title: 'Min coach',
    intro: 'Den analyserar dina partier på Chess.com och Lichess, även när du inte är här.',
    gateTitle: 'Coachen kräver ett konto',
    gateWhy: 'Den sparar dina partier och misstag under ditt namn.',
    gain1: 'Dina partier på Chess.com och Lichess, analyserade av sig själva',
    gain2: 'Dina misstag, redo att repeteras',
    gain3: 'Vad du bör öva på först',
    loadFailed: 'Din coach går inte att nå.',
    saveFailed: 'Det går inte att ändra just nu.',
    toWorkOn: 'Att öva på',
    opening: 'Öppning',
    middlegame: 'Mittspel',
    endgame: 'Slutspel',
    adviceOpening: 'Det är i början av partiet du förlorar mest.',
    adviceMiddlegame: 'Det är i mitten av partiet du förlorar mest.',
    adviceEndgame: 'Det är i slutet av partiet du förlorar mest.',
    trainOpening: 'Öva på mina öppningar',
    trainMiddlegame: 'Lösa problem',
    trainEndgame: 'Spela slutspel',
    yourMistakes: 'Dina misstag',
    nothingStandsOut: 'Inget särskilt',
    keepPlaying: 'Fortsätt spela: med fler partier har din coach mer att säga.',
    review: 'Repetera mina {n} misstag',
    reviewOne: 'Repetera mitt misstag',
    won: 'Vinster',
    drawn: 'Remier',
    lost: 'Förluster',
    accuracy: 'Träffsäkerhet',
    lastGames: 'Senaste partierna',
    noMistake: 'inga misstag',
    mistakes: '{n} misstag',
    mistakesOne: '1 misstag',
    accounts: 'Följda konton',
    follow: 'Följ',
    stop: 'Stoppa',
    stopAria: 'Sluta följa {service}',
    homeLink: 'Min coach · {n} misstag att repetera',
    homeLinkOne: 'Min coach · 1 misstag att repetera',
    followThis: 'Låt coachen följa mina partier',
    unknownPlayer: 'Namnet hittades inte.',
    stateWaiting: 'Coachen letar efter dina partier…',
    stateAnalysing: 'Analyserar {n} partier…',
    stateAnalysingOne: 'Analyserar 1 parti…',
    stateUpToDate: 'Uppdaterat',
    stateTrouble: 'Inget svar, ett nytt försök görs.',
  },

  revoir: {
    nav: 'Mina misstag att repetera',
    navHint: 'Dina egna misstag, tillbaka i rätt ögonblick',
    metaTitle: 'Mina misstag att repetera',
    metaDesc:
      'Misstagen från dina analyser kommer tillbaka med växande mellanrum tills du spelar dem rätt.',
    title: 'Mina misstag att repetera',
    intro:
      'Misstagen från dina analyser kommer hit. Hittar du draget kommer ställningen tillbaka senare, annars i morgon.',
    dueToday: 'Att repetera i dag: {n}',
    box: 'Låda {n} av {max}',
    findBetter: 'Hitta något bättre än {coup}',
    findBetterHint: 'Det spelade du i den här ställningen. Det fanns bättre.',
    dontKnow: 'Jag ser det inte',
    notThis: 'Inte det.',
    foundTitle: 'Hittat',
    foundHint: 'Kommer tillbaka: {date}.',
    missedTitle: 'Inte den här gången',
    missedHint: 'Kommer tillbaka i morgon.',
    bestWas: 'Bästa drag:',
    youPlayed: 'I ditt parti:',
    why: 'Varför',
    next: 'Nästa ställning',
    finish: 'Avsluta',
    doneTitle: 'Repetitionen klar',
    doneScore: 'Hittade i dag: {ok} av {n}.',
    doneHint: 'De missade kommer tillbaka i morgon, de andra senare.',
    backToProgress: 'Tillbaka till Utvecklas',
    nothingDue: 'Inget att repetera i dag',
    nothingDueHint: 'Nästa repetition: {date}.',
    noAnalysis: 'Ingen analys än',
    noAnalysisHint:
      'Analysera ett av dina partier som inloggad: misstagen kommer hit tills du spelar dem rätt.',
    analyse: 'Analysera ett parti',
    noMistake: 'Inget misstag hittat',
    noMistakeHint:
      'Dina sparade analyser innehåller inga misstag av dig, eller så var din färg okänd.',
    catchingUp: 'Letar efter misstagen i dina analyser…',
    loadFailed: 'Dina misstag kunde inte laddas.',
    needsAccount: 'Att repetera misstag kräver ett konto',
    needsAccountHint:
      'Dina misstag kommer från sparade analyser, och repetitionen måste hitta dig nästa dag: vi måste veta vems de är.',
    gateTitle: 'Att repetera misstag kräver ett konto',
    gateWhy:
      'Ställningarna kommer från dina sparade analyser, och schemat måste minnas dig från dag till dag.',
    gain1: 'Dina misstag ur varje parti du analyserar',
    gain2: 'Tillbaka efter 1, 2, 4, 8 och sedan 16 dagar så länge du hittar dem',
    gain3: 'Förklaringen till varje misstag, när du har spelat ställningen',
  },

  mesOuvertures: {
    nav: 'Mina öppningar',
    navHint: 'Välj dem och repetera tills du kan dem',
    metaTitle: 'Mina öppningar',
    metaDesc:
      'Välj dina öppningar och repetera dem drag för drag, med allt längre mellanrum, tills du kan dem.',
    title: 'Mina öppningar',
    intro: 'Välj dina öppningar och repetera tills du kan dem.',
    asWhite: 'Som vit',
    asBlack: 'Som svart',
    pickOne: 'Välj en första öppning nedan.',
    upToDate: 'Allt är klart. Nästa pass: {date}.',
    today: '{n} varianter att spela',
    todayOne: '1 variant att spela',
    start: 'Börja',
    progressOf: 'Framsteg: {nom}',
    replay: 'Repetera: {nom}',
    quit: 'Lämna',
    doneTitle: 'Passet är klart',
    doneHint: 'Dina varianter kommer tillbaka i rätt tid.',
    backToList: 'Mina öppningar',
    yourMove: 'Vad är ditt drag?',
    playThis: 'Spela {coup}',
    alsoPlayed: 'Det spelas också. Leta efter det andra draget.',
    showMe: 'Visa mig',
    seen: 'Din tur, utan hjälp',
    clean: 'Inga misstag',
    again: 'Kommer tillbaka i slutet av passet',
    fromMemory: 'Repetera ur minnet',
    next: 'Fortsätt',
    train: 'Öva',
  },

  rush: {
    errorsOf: '{n} fel av {max}',
    errorsOfOne: '{n} fel av {max}',
    title: 'På tid',
    whiteToPlay: 'Vit vid draget: hitta draget, snabbt.',
    blackToPlay: 'Svart vid draget: hitta draget, snabbt.',
    hint: 'Problem efter problem, allt svårare. Tre fel och det är slut.',
    threeMinutes: '3 minuter',
    threeMinutesHint: 'Den mest intensiva. Du slutar räkna och börjar känna igen.',
    fiveMinutes: '5 minuter',
    fiveMinutesHint: 'Lagom för att hitta rytmen.',
    survival: 'Överlevnad',
    survivalHint: 'Ingen klocka. Tre fel och det är över.',
    preparing: 'Förbereder…',
    start: 'Börja',
    footer:
      'Pussel lär dig hitta, det här lär dig känna igen. Det är det som saknas mest i snabba partier.',
    backToPuzzles: 'Tillbaka till problemen',
    solvedCount: 'lösta pussel',
    solvedOne: 'pussel löst',
    recordIs: 'Ditt rekord:',
    puzzlesWord: 'pussel.',
    solvedWord: 'lösta',
    newRecord: 'Nytt rekord',
    recordStays: 'Ditt rekord är fortfarande {n}.',
    playAgain: 'Spela igen',
    changeMode: 'Byt läge',
    stopRun: 'Stoppa',
  },

  duel: {
    title: 'Problemduell',
    hint: 'Samma problem, tre minuter, högst tre fel. Den som löser flest vinner.',
    challenge: 'Utmana',
    challengeFriend: 'Utmana en vän',
    noFriends: 'Ingen att utmana än',
    noFriendsHint: 'Lägg till en vän och kom sedan tillbaka.',
    addFriend: 'Lägg till en vän',
    needsAccount: 'En duell kräver ett konto',
    from: '{pseudo} utmanar dig på problemduell',
    detail: '{n} min · samma problem',
    waitingAnswer: 'Väntar på svar från {pseudo}…',
    waitingPlayer: 'Väntar på {pseudo}…',
    waitingHint: 'Duellen börjar så snart ni båda är här.',
    declined: '{pseudo} tackade nej.',
    gone: 'Den här duellen finns inte längre',
    allDuels: 'Välj en vän',
    getReady: 'Redo?',
    seriesOver: 'Du är klar!',
    waitingEnd: '{pseudo} spelar fortfarande.',
    won: 'Du vann!',
    lost: 'Du förlorade',
    draw: 'Oavgjort',
    fewerErrors: 'Felen avgjorde.',
    rematch: 'Revansch',
    stop: 'Stoppa',
    offline: 'Anslutningen bröts. Försöker igen…',
  },

  correspondence: {
    daysLeft: '{n} dagar kvar',
    dayLeftOne: '{n} dag kvar',
    title: 'Korrespondens',
    hint: 'Ett drag när du kan. Ingen väntar framför en skärm.',
    needsAccount: 'Korrespondens kräver ett konto',
    needsAccountHint: 'Ett parti som varar i veckor måste hitta dig igen från gång till gång.',
    moveRefused: 'Draget avvisades.',
    noGame: 'Inget parti. Starta ett med någon från din kontaktlista.',
    newGame: 'Nytt parti',
    newGameHint: 'Det startas från spelskärmen genom att välja tid i dagar.',
    playSomeone: 'Spela mot någon',
    yourTurnIn: 'Din tur: {temps}',
    waiting: 'Väntar',
    finished: 'avslutat · {resultat}',
    yourTurnShort: 'din tur · {temps}',
    waitingShort: 'väntar',
    overdue: 'tiden har gått ut',
    hoursLeft: '{n} h kvar',
    resignConfirm: 'Ge upp det här partiet?',
    pickAGame: 'Välj ett parti till vänster, eller börja ett med någon från din lista.',
    versus: 'mot {nom}',
    youPlayDay: '· din färg: {couleur} · dagar per drag: {n}',
    youPlayDays: '· din färg: {couleur} · dagar per drag: {n}',
    gameOver: 'Partiet är slut: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Grundläggande matter',
        texte:
          'Att sätta en ensam kung matt: med dam, torn, två torn, två löpare och till sist löpare och springare, den enda som kräver en riktig metod. Utan de här teknikerna är materialvinst inget värd.',
      },
      pawn: {
        nom: 'Bondeslutspel',
        texte:
          'Bara kungar och bönder. De ser enklast ut och är mest obarmhärtiga: ett enda slarvigt drag gör vinst till remi. Här lär du dig oppositionen och kvadratregeln.',
      },
      bishop: {
        nom: 'Löparslutspel',
        texte:
          'Löparen är stark i öppna ställningar men behärskar bara hälften av rutorna. Därav fällan med löpare av fel färg, som gör slutspel med en bonde mer till remi.',
      },
      knight: {
        nom: 'Springarslutspel',
        texte:
          'Springaren är långsam: den behöver flera drag för att korsa brädet. Här betyder kungens plats mycket mer än springarens.',
      },
      'knight-bishop': {
        nom: 'Löpare mot springare',
        texte:
          'Den klassiska duellen. Öppen ställning med bönder på båda flyglarna: löparen dominerar. Stängd ställning med låsta bönder: springaren tar över.',
      },
      'rook-pawn': {
        nom: 'Tornslutspel med bönder',
        texte:
          'Överlägset vanligast i praktiken. Lucena, Philidor, tornet bakom fribonden: några få nyckelställningar räcker för att rädda eller vinna hundratals partier.',
      },
      'rook-pieces': {
        nom: 'Torn mot pjäser',
        texte:
          'Torn mot löpare, mot springare, mot två lätta pjäser. Obalanserat material där poängräkningen nästan inte säger något.',
      },
      queen: {
        nom: 'Damslutspel',
        texte:
          'Damen schackar gång på gång: de här slutspelen spelas på knivseggen, mellan forcerad vinst och evig schack.',
      },
    },
    configurations: '{n} konfigurationer',
    solvedOf: '{n} / {total} lösta',
    drawHeld: 'Remin hållen!',
    missingBase: 'Slutspel otillgängliga',
    source: 'Ställningar från {depot}, under licensen GPL-3.0.',
    missingBaseHint: 'Slutspelen är snart tillbaka. Försök igen om en stund.',
    title: 'Slutspelsträning',
    intro:
      '{n} ordnade ställningar. Du får ett mål, vinna eller hålla remi, och datorn försvarar sig så gott den kan. Du måste spela till slutet: det finns ingen lösning att rabbla.',
    yourObjective: 'Ditt mål',
    piecesCount: '{n} pjäser',
    solved: 'löst slutspel',
    difficultyOf: 'svårighet {n}/5',
    spokenDraw: 'Du spelar {couleur}. Håll remin.',
    spokenMate: ' Det är som bäst matt i {n} drag.',
    playAndWin: 'Du spelar {couleur}. Vinn ställningen.{mat}',
    allFamilies: 'Alla familjer',
    win: 'Vinn',
    holdDraw: 'Håll remi',
    mateIn: ' · matt i {n}',
    winWithMate: 'Vinn: som bäst matt i {n} drag',
    wonMessage: 'Vunnet. Tekniken är din.',
    drawnMessage: 'Remin hållen. Precis vad som krävdes.',
    thisExercise: 'den här övningen',
    listenInstruction: 'Lyssna på uppgiften',
    youPlay: 'Du spelar {couleur}. Datorn försvarar sig så gott den kan: du får inget gratis.',
    won: 'Vunnet!',
    missed: 'Målet missat',
    lost: 'Ställningen förlorad',
    retryWin:
      'Ställningen var vunnen. Försök igen: i ett slutspel räcker en enda oprecision för att kasta bort allt.',
    retryDraw: 'Du måste hålla. Försök igen och leta efter exakt rätt ruta för kungen.',
    acquired: 'Tekniken sitter. Gå vidare till nästa ställning, snäppet svårare.',
    fiftyMoves:
      'Femtiodragsregeln gäller: utan framsteg blir partiet remi, och det är ett misslyckande när målet är att vinna.',
  },

  clock: {
    noMove: 'Inga drag registrerade.',
    noMoveHint: 'Anslut ett elektroniskt bräde så skrivs partiet av sig självt.',
    intro:
      'Lägg enheten mellan spelarna. Var och en trycker på sin sida efter draget, som på en mekanisk klocka. Med ett elektroniskt bräde behöver du inte röra något: det ser draget, växlar klockan och skriver partiet.',
    start: 'Starta: vit vid draget',
    startHint: 'Första trycket startar vits klocka utan att dra av tid.',
    analyse: 'Analysera partiet',
    asSeenByBoard: 'Partiet som brädet såg det',
  },

  savedAnalyses: {
    sourceLocal: 'Parti spelat här',
    sourceChesscom: 'Importerat från Chess.com',
    sourceLichess: 'Importerat från Lichess',
    sourcePgn: 'Inklistrad PGN',
    depth: 'djup {n}',
    accuracy: 'precision: {n} %',
    unshareAria: 'Sluta dela analysen {blancs} – {noirs}',
    shareAria: 'Dela analysen {blancs} – {noirs}',
    title: 'Dina analyser',
    unshare: 'Sluta dela: länken slutar fungera',
    share: 'Dela med en länk, utan konto',
    forget: 'Glöm den här analysen',
    forgetNamed: 'Glöm analysen {blancs} – {noirs}',
    removeFailed: 'Det gick inte att dra tillbaka.',
    linkRemoved: 'Länken borttagen',
    linkRemovedHint: 'Analysen går inte längre att nå via den länken.',
    shareFailed: 'Det gick inte att dela.',
    linkCopied: 'Länken kopierad',
    shareLink: 'Delningslänk',
    deleteFailed: 'Det gick inte att ta bort.',
    hint: 'Redan beräknade: de öppnas direkt, motorn räknar inte om.',
  },

  streak: {
    days: '{n} dagar',
    dayOne: '{n} dag',
    daysShort: '{n} d',
    record: 'rekord: {n}',
    inARow: '{n} dagar i rad',
    inARowOne: '{n} dag i rad',
    goToDaily: 'dagar i rad – till dagens utmaning',
    seeStreak: 'dagar i rad – se din svit',
    streakOf: 'Svit: {n}',
    lastSevenDays: 'de senaste sju dagarna · i dag till höger',
    resetsToZero: 'En dag utan något, och lågan börjar om från noll.',
    todayBefore: 'I dag:',
    questsOf: 'av {total} uppdrag.',
    questOf: 'av {total} uppdrag.',
    atStake: ' Din svit står på spel.',
    dailyAlreadyDone: 'Dagens utmaning är redan gjord',
    takeDaily: 'Till dagens utmaning',
    ofOneDay: '{n} dags svit',
    ofDays: '{n} dagars svit',
    dayCounts:
      'En dag räknas så snart ett av de {n} uppdragen är klart, och dagens utmaning är ett av dem.',
    otherQuests: 'Se de {n} andra uppdragen',
  },

  stakes: {
    listenStakes: 'Lyssna på vad det handlar om: {nom}',
    spoken:
      '{nom}. {idee} Strukturen: {structure} Vits plan: {planBlancs} Svarts plan: {planNoirs} Fällan: {piege}',
    forWhite: 'för vit',
    forBlack: 'för svart',
    whitePlan: 'Vits plan',
    blackPlan: 'Svarts plan',
    structure: 'Strukturen',
    trap: 'Fällan',
    guidedLesson: 'Den guidade lektionen',
    seeOnBoard: 'Se på brädet',
  },

  errors: {
    somethingWrong: 'Något gick fel',
    somethingWrongHint:
      'Skärmen kunde inte visas. Det är inte ditt fel och troligen inte bestående: oftast räcker det att försöka igen.',
    notFound: 'Den här sidan finns inte',
    notFoundHint:
      'Adressen kan vara gammal, eller så har partiet, profilen eller studien du söker tagits bort.',
    incidentRef: 'Incidentnummer:',
    backHome: 'Tillbaka till startsidan',
    playAGame: 'Spela ett parti',
  },

  arenas: {
    running: 'Pågår',
    scheduled: 'Kommande',
    finished: 'Avslutade',
    createFailed: 'Kunde inte skapas.',
    created: 'Arenan är skapad.',
    createdHint: 'Den börjar om fem minuter.',
    soloBlurb:
      'Du mot datorn. Tre till sju motståndare av vald eller blandad styrka, tabell efter poäng.',
    title: 'Arenor',
    hint: 'Kom och gå när du vill. Efter varje parti får du en ny motståndare.',
    namePlaceholder: 'Arenans namn: ”Torsdagsblixt”',
    nameAria: 'Namn på den nya arenan',
    create: 'Skapa',
    createHint: '3 minuter per parti, 45 minuters arena, start om 5 minuter.',
    none: 'Ingen arena',
    noneSignedIn: 'Skapa en: den startar om fem minuter, så hinner de andra fram.',
    noneSignedOut: 'Logga in för att skapa en.',
    footer:
      'En arena kräver folk: med tre spelare är den ett förklätt väntrum. Säg till dina vänner innan du startar en.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Flygelöppningar',
        texte: 'Allt som varken är 1.e4 eller 1.d4 d5: Engelskt, Réti, Holländskt, Benoni.',
      },
      B: {
        nom: 'Halvöppna spel',
        texte: '1.e4 följt av något annat än 1…e5: Sicilianskt, Caro-Kann, Pirc, Skandinaviskt.',
      },
      C: {
        nom: 'Öppna spel och Franskt',
        texte: '1.e4 e5: Spanskt, Italienskt, Kungsgambit, och dessutom Franskt försvar.',
      },
      D: {
        nom: 'Slutna spel och Grünfeld',
        texte: '1.d4 d5: Damgambit med alla sina förgreningar, och dessutom Grünfeld.',
      },
      E: {
        nom: 'Indiska försvar',
        texte: '1.d4 Sf6 utan 2…d5: Nimzoindiskt, Damindiskt, Kungsindiskt, Katalanskt.',
      },
    },
    englishName: 'Engelskt namn: {nom}',
    movesCount: '{n} drag',
    movesCountOne: '{n} drag',
    gamesCount: '{n} partier',
    moveGames: '{coup}: {n} partier',
    title: 'Öppningar',
    subtitle: '3810 registrerade öppningar, förklarade och spelbara.',
    explorer: 'Utforskare',
    searchPlaceholder: 'Sök en öppning eller en ECO-kod…',
    variations: 'varianter',
    playThis: 'Spela den här varianten',
    mainLine: 'Huvudvariant',
    popularity: 'Popularitet',
    whiteWins: 'Vit',
    draws: 'Remier',
    blackWins: 'Svart',
    catalogued: '{n} öppningar i katalogen.',
    bothColours: 'Du spelar båda färgerna',
    bothColoursAfter:
      '— det är ett studiebräde, ingen svarar. Gå drag för drag och se vart varje gren leder.',
    stakesLink: 'Vad de {n} klubböppningarna handlar om',
    exactlyListed: 'Ställningen finns exakt i databasen.',
    lastKnown: 'Senast kända ställning vid drag {n}. Du har lämnat teorin.',
    startHint:
      'Spela ett första drag på brädet eller välj en öppning i listan. Varje gren har namn och kod: du ser öppningen ta form.',
    unlisted:
      'Den här ställningen finns inte i katalogen. Spela ett känt drag eller välj en öppning.',
    continuations: 'Teoretiska fortsättningar',
    searchOpening: 'Sök en öppning eller ECO-kod…',
    searchAria: 'Sök en öppning',
    searchTitle: 'Sök en öppning',
    searchHint: 'Skriv ett namn (siciliansk, fransk, damgambit) eller välj en ECO-volym ovan.',
    datasetNote: 'Data {source}, fri egendom (CC0).',
    bandBeginner: 'Nybörjare',
    bandClub: 'Klubb',
    bandStrong: 'Stark',
    whatIsPlayed: 'Vad som spelas här',
    coverageBefore: 'Statistiken täcker de första',
    coverageStrong: '{n} dragen',
    coverageAfter:
      '. Därefter är varje ställning för ovanlig för att en procentsats ska betyda något.',
    tooRare:
      'Färre än fyrtio partier på den här nivån från ställningen: för få för att säga något ärligt. Du är redan utanför de upptrampade stigarna.',
    footer:
      '{parties} partier · drag {coup} av {total} som täcks · den andra procenten är resultatet för den som är vid draget, remi räknas som en halv poäng.',
    masterGames: 'Mästarpartier',
  },

  chapitres: {
    c1: {
      titre: 'Pjäserna och deras vägar',
      objectif: 'Flytta varje pjäs och känna igen schackmatt.',
    },
    c2: {
      titre: 'Lämna inget hängande',
      objectif: 'Kolla före varje drag vad motståndaren kan ta.',
    },
    c3: {
      titre: 'Få ut pjäserna',
      objectif: 'Utveckla, rockera, ta centrum, i den ordningen.',
    },
    c4: {
      titre: 'Gaffeln och bindningen',
      objectif: 'Se de två motiv som vinner flest partier.',
    },
    c5: {
      titre: 'Avsluta ett vunnet parti',
      objectif: 'Sätt matt med dam, sedan med torn. Utan att tveka.',
    },
    c6: {
      titre: 'Stå emot ett anfall',
      objectif: 'Ingen panik: försvara, slå sedan till i centrum.',
    },
    c7: {
      titre: 'Räkna materialet',
      objectif: 'Veta om ett byte är bra innan du gör det.',
    },
    c8: {
      titre: 'En egen öppning',
      objectif: 'Spela de första åtta dragen utan att tänka, med båda färgerna.',
    },
    c9: {
      titre: 'Ta emot eller avböja en gambit',
      objectif: 'Väg den erbjudna bonden mot tiden den kostar.',
    },
    c10: {
      titre: 'Bondeslutspel',
      objectif: 'Vinn slutspelet som alla förlorar: kungar och bönder.',
    },
    c11: {
      titre: 'Planen, inte draget',
      objectif: 'Välj en svaghet hos motståndaren och spela tre drag mot den.',
    },
    c12: {
      titre: 'Utan skyddsnät',
      objectif: 'Ett helt parti utan tips och utan kommentar. Bara du.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Första steget',
      condition: 'Klara kapitel 1',
    },
    'sans-faute': {
      nom: 'Felfritt',
      condition: 'Få tre stjärnor på ett kapitel',
    },
    triplette: {
      nom: 'Hattrick',
      condition: 'Tre stjärnor på tre kapitel',
    },
    tacticien: {
      nom: 'Taktiker',
      condition: 'Lös 25 karriärproblem',
    },
    erudit: {
      nom: 'Beläst',
      condition: 'Se alla tolv lektionerna i karriären',
    },
    revanche: {
      nom: 'Revansch',
      condition: 'Vinn efter tre förluster i rad',
    },
    expeditif: {
      nom: 'Blixtsnabb',
      condition: 'Vinn ett parti på mindre än 25 drag',
    },
    chirurgien: {
      nom: 'Stadig hand',
      condition: 'Vinn en duell utan att be om hjälp',
    },
    'mi-chemin': {
      nom: 'Halvvägs',
      condition: 'Nå kapitel 7',
    },
    'sans-filet': {
      nom: 'Utan skyddsnät',
      condition: 'Klara kapitel 12',
    },
    couronne: {
      nom: 'Kronan',
      condition: 'Klara hela karriären',
    },
  },

  career: {
    tag: 'Karriärläge',
    intro:
      'Från ”jag vet hur pjäserna går” till ”ett helt parti utan skyddsnät”. Varje kapitel har en lektion, fem problem och en motståndare som valts för vad du får öva på.',
    needsAccount: 'Karriären minns var du är.',
    needsAccountHint:
      'Ett konto minns din väg genom de tolv kapitlen. Det är gratis: ett namn och ett lösenord.',
    restartConfirm: 'Börja om karriären från första kapitlet?',
    restartHint: 'Dina stjärnor, poäng och utmärkelser i karriären raderas.',
    restartAction: 'Börja om',
    restarted: 'Karriären återställd.',
    restartFailed: 'Det gick inte att börja om.',
    finished: 'Karriären avklarad.',
    finishedHint:
      'De tolv kapitlen ligger bakom dig. Fortsättningen spelas mot människor: där börjar de riktiga överraskningarna.',
    challengeSomeone: 'Utmana någon',
    doItAllAgain: 'Gör om allt',
    restart: 'Starta om',
    starsTitle: 'Stjärnor från alla kapitel',
    badgesTitle: 'Upplåsta prestationer',
    losingStreak: '{n} förluster i rad: det händer.',
    easedBefore: 'Motståndaren sänks till',
    easedAfter:
      'för det här försöket, så att du hittar tillbaka. Att gå igenom lektionen hjälper ofta mer än ännu ett parti: där förklaras vad som kostar dig poäng.',
    easedNone:
      'Din motståndare är redan svagast på skalan: någon snällare finns inte. Att gå igenom lektionen hjälper ofta mer än ännu ett parti: där förklaras vad som kostar dig poäng.',
    reviewLesson: 'Repetera lektionen',
    playAnyway: 'Spela ändå',
    comingUp: 'kommer snart',
    starsOf3: '{n}/3 stjärnor',
    chapterOf: 'Kapitel {n} av {total}',
    allDone: 'Allt är klart: nästa kapitel öppnas.',
    streakNote: '{n} förlust: den räknas inte emot dig, bara vinster för dig framåt.',
    streakNotePlural: '{n} förluster: de räknas inte emot dig, bara vinster för dig framåt.',
    badges: 'Utmärkelser · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Avböj förfrågan från {pseudo}',
    nowFriends: '{pseudo} hade också frågat dig: nu är ni vänner.',
    requestSent: 'Förfrågan skickad till {pseudo}.',
    watchGameOf: 'Se partiet: {pseudo} mot {adversaire}',
    seeProfileOf: 'Se profilen för {pseudo}',
    title: 'Mina vänner',
    hint: 'Lägg till dem du spelar med och starta ett parti med ett klick.',
    needsAccount: 'Kontaktlistan kräver ett konto',
    needsAccountHint:
      'Vänner hittas via användarnamn, så du behöver ett. Det tar tio sekunder, utan e-post.',
    challengeSent: 'Utmaning skickad till {pseudo}.',
    challengeSentHint: 'Väntar på svar.',
    copyRefused: 'Webbläsaren vägrade kopiera.',
    copyRefusedHint: 'Markera länken för hand.',
    inviteTitle: 'Bjud in någon som inte är här än',
    inviteHint: 'Skicka den här länken. När kontot är skapat är ni vänner direkt.',
    oneRequest: 'En vänförfrågan',
    manyRequests: 'Vänförfrågningar: {n}',
    accept: 'Godkänn',
    decline: 'Avböj',
    addExisting: 'Lägg till någon som redan har konto',
    searchPlaceholder: 'Användarnamn…',
    searchAria: 'Sök en spelare',
    nobodyNamed: 'Ingen med det namnet. Skicka inbjudningslänken i stället.',
    add: 'Lägg till',
    myBook: 'Min kontaktlista',
    timeControl: 'Betänketid',
    emptyBook:
      'Ingen än. Skicka inbjudningslänken, eller sök användarnamnet på någon som redan har konto.',
    cancelChallenge: 'Dra tillbaka utmaningen',
    challengeSomeone: 'Utmana {pseudo}',
    play: 'Spela',
    removeFromBook: 'Ta bort {pseudo} från listan',
    remove: 'Ta bort {pseudo}',
    pendingRequests: 'Väntande vänförfrågningar:',
    pendingGames: 'Väntande partier',
    linkGame: 'Parti via länk',
    ratedSuffix: ' · ratat',
    join: 'Gå med',
    deleteGame: 'Ta bort det här partiet',
    expired: 'utgången',
    expiresIn: 'går ut om {temps}',
    online: 'Online',
    offline: 'Offline',
  },

  password: {
    title: 'Glömt lösenord',
    disabled: 'Återställning via e-post är inte påslagen på den här servern.',
    intro: 'Skriv kontots adress: vi skickar en länk så att du kan välja ett nytt lösenord.',
    notPossible: 'Inte möjligt här än',
    notPossibleHint: 'Servern skickar ingen e-post just nu och kan därför inte skicka någon länk.',
    askTheHost:
      'Skriv till den som driver sidan: du kan få tillbaka åtkomsten. Ditt lösenord är oförändrat.',
    backToSignIn: 'Tillbaka till inloggningen',
    sent: 'Skickat',
    sentBody: 'Hör adressen till ett konto är en länk på väg. Den gäller i en timme.',
    checkSpam: 'Inget efter några minuter? Titta i skräpposten.',
    emailLabel: 'E-postadress',
    emailHint: 'Den du angav när du registrerade dig.',
    sending: 'Skickar…',
    sendLink: 'Skicka länken',
    requestFailed: 'Begäran misslyckades.',
    serverUnreachable: 'Servern går inte att nå.',
    noEmailNote: 'Bara ett konto med bekräftad adress kan återställas.',
  },

  profile: {
    unavailable: 'Profilen är inte tillgänglig',
    addressConfirmed: 'Bekräftad adress: {adresse}',
    title: 'Profil',
    rating: 'Rating',
    eloAndPeak: 'Elo {elo} · högst {record}',
    winsShort: '{n} V',
    drawsShort: '{n} R',
    lossesShort: '{n} F',
    provisional: 'preliminär',
    gamesPlayed: 'partier',
    winRate: 'Vinster',
    bestWin: 'Bästa vinst',
    statistics: 'Statistik',
    ratingHistory: 'Ratingutveckling',
    strengths: 'Styrkor',
    weaknesses: 'Att förbättra',
    memberSinceDate: 'Medlem sedan {date}',
    sinceGames: 'sedan {date}, över {parties} rankade partier.',
    seeYouSoon: 'Vi ses snart!',
    deleteFailed: 'Det gick inte att ta bort.',
    gameNotFound: 'Partiet hittades inte.',
    gameNotFoundHint: 'Det kan ha raderats.',
    analysisFailed: 'Analysen är inte möjlig.',
    noSuchAccount: 'Det finns inget konto med namnet ”{pseudo}”.',
    serviceDown: 'Profiltjänsten svarar inte. Försök igen om en stund.',
    seeLeaderboard: 'Visa topplistan',
    yourRatings: 'Dina rankingtal',
    theirRatings: 'Spelarens ratingar',
    detailedStats: 'Detaljerad statistik',
    noRatedGame: 'Inget rankat parti',
    noRatedGameHint: 'Ratingen visas efter det första rankade partiet mot ett annat konto.',
    challengeFriend: 'Utmana en vän',
    ratingHistoryTitle: 'Rankingens utveckling',
    recentGames: 'Senaste partier',
    noGameSaved: 'Inget sparat parti',
    unlistedOpening: 'okänd öppning',
    halfMoves: '{n} halvdrag',
    accuracySuffix: ' · {n} % precision',
    analyseThisGame: 'Analysera det här partiet',
    analyseAgainst: 'Analysera partiet mot {adversaire}',
    forgetThisGame: 'Radera partiet från din historik',
    forgetAgainst: 'Radera partiet mot {adversaire}',
    collapseList: 'Fäll ihop listan',
    showOthers: 'Visa de andra {n} partierna',
    yourAccount: 'Ditt konto',
    signOut: 'Logga ut',
    highestLowest: 'Högst: {max} · lägst: {min}',
    today: 'i dag',
    yesterday: 'i går',
    daysAgo: 'för {n} d sedan',
    weeksAgo: 'för {n} v sedan',
    emailToConfirm: 'Adress att bekräfta',
    emailNoMail:
      ' Servern skickar inte e-post ännu: det går inte att bekräfta just nu, men adressen är sparad.',
    emailUntilThen: ' Tills dess kan den inte användas för att återställa lösenordet.',
    linkResent: 'Länken skickad igen.',
    linkResentHint: 'Kolla din inkorg.',
    emailSent: 'Skickat',
    emailUnavailable: 'Inte tillgängligt',
    emailConfirm: 'Bekräfta',
    memberSince: 'Medlem sedan',
  },

  stats: {
    whatMeans: 'Vad {mot} betyder',
    colourSplit: '{blancs} med vit, {noirs} med svart',
    title: 'Min statistik',
    hint: 'Över dina {n} avslutade partier.',
    needsAccount: 'Statistik kräver ett konto',
    needsAccountHint: 'De räknas från dina sparade partier: vi måste veta vilka som är dina.',
    noGame: 'Inget rankat parti än',
    noGameHint: 'Spela några partier mot en vän, så visas din statistik här.',
    days30: '30 dagar',
    year1: '1 år',
    all: 'Allt',
    allGames: 'Alla partier',
    asWhite: 'Med vit',
    asBlack: 'Med svart',
    gamesCount: '{n} partier',
    weakSpot: 'Din svaga punkt:',
    thisOpening: 'den här öppningen',
    unlistedOpening: 'Okänd öppning',
    weakSpotAfter:
      '— {taux} % av poängen på {parties} partier. Det är varianten det lönar sig mest att träna.',
    byOpening: 'Per öppning',
    noOpening: 'Ingen öppning spelad minst tre gånger: för tidigt att dra slutsatser.',
    bySpeed: 'Per betänketid',
    howGamesEnd: 'Hur dina partier slutar',
    wonCount: '{n} vunna',
    wonOne: '{n} vunna',
    scoreBefore: 'Bästa utfall:',
    scoreAround: '(runt kl. {heure}). Sämsta:',
    scoreAgainst: '(runt kl. {heure}).',
    serverHour:
      'Serverns tid, inte din: tidszoner sparas inte. Skillnaden säger ändå något, det exakta klockslaget mindre.',
    clickToExplain:
      'Namnet på en öppning, en betänketid eller ett slutspel går att öppna: där står vad det betyder.',
    endings: {
      checkmate: 'Schackmatt',
      resigned: 'Uppgivet',
      timeout: 'Tiden ute',
      draw: 'Remi',
      stalemate: 'Patt',
      abandoned: 'Motståndaren lämnade',
      aborted: 'Avbrutet',
    },
  },

  systeme: {
    salon: {
      joined: '{name} har anslutit till partiet.',
      disconnected: '{name} har tappat anslutningen.',
      declined: '{name} vill inte spela. Partiet är inställt.',
      left: '{name} har lämnat partiet.',
      drawDeclined: 'Remi avböjd.',
      takeback: 'Drag ångrat.',
      hint: '{name} bad motorn om ett tips.',
      hintSomeone: 'Någon bad motorn om ett tips.',
      noShow: '{name} stannade inte. Partiet är inställt.',
      notReconnected: '{name} kom inte tillbaka.',
      idleAborted: 'Ingen drog: partiet är inställt.',
      aborted: 'Partiet är inställt.',
      restarting: 'Servern startar om; partiet fortsätter strax.',
    },
  },

  notifications: {
    title: 'Aviseringar',
    thisDeviceOnly: 'Bara på den här enheten.',
    channelInvitation: 'Inbjudningar till partier',
    channelFriends: 'Vänner',
    channelCorrespondence: 'Korrespondens',
    channelDailyChallenge: 'Dagens utmaning',
    iosNeedsInstall:
      'På iPhone och iPad fungerar notiser bara när appen är installerad. Tryck på delaknappen, sedan ”Lägg till på hemskärmen”, och kom tillbaka hit via ikonen.',
    unsupported: 'Den här webbläsaren kan inte ta emot aviseringar.',
    needsAccount: 'Du behöver ett konto: en inbjudan riktas till någon.',
    refused:
      'Aviseringar är nekade för sajten. Tillåt dem i webbläsarens inställningar, bredvid adressen.',
    refusedApp:
      'Notiser är avstängda för appen. Slå på dem i telefonens inställningar: Appar, Le Coup Parfait, Notiser.',
    active: 'Den här enheten får aviseringar.',
    whenWaiting: 'När någon väntar på dig',
    whenWaitingHint:
      'Ett erbjudet parti, en vänförfrågan, ett drag mot dig i ett korrespondensparti.',
    dailyChallenge: 'Dagens utmaning',
    dailyChallengeHint: 'En påminnelse i slutet av dagen, om du inte har rört den än.',
    sendTest: 'Skicka ett test',
    stop: 'Sluta ta emot',
    blurb: 'Ett besked när en vän bjuder in dig och en påminnelse om dagens utmaning. Inget annat.',
    enable: 'Slå på aviseringar',
  },

  settings: {
    title: 'Inställningar',
    subtitle: 'Allt gäller direkt och sparas i din webbläsare.',
    tabsLabel: 'Grupper av inställningar',
    tabs: {
      apparence: 'Utseende',
      echiquier: 'Bräde',
      son: 'Ljud',
      ia: 'AI-assistent',
      notifications: 'Aviseringar',
    },
    appearance: 'Utseende',
    theme: 'Tema',
    themeHint: 'Ändrar stämningen i hela appen.',
    themes: {
      aurora: 'Mörkt',
      clair: 'Ljust',
    },
    board: 'Bräde',
    boardTexture: 'Brädmönster',
    pieceSet: 'Pjäsuppsättning',
    pieceSetHint: 'Alla med fri licens, se sidan med tack.',
    display: 'Visning',
    defaultView: 'Standardvy',
    pieceMaterial: 'Pjäsernas material',
    material: 'Material',
    pieceColours: 'Pjäsernas färger',
    whitePiecesColour: 'De vita pjäsernas färg',
    blackPiecesColour: 'De svarta pjäsernas färg',
    white: 'vit',
    black: 'svart',
    colours3dOnly: 'Bara för 3D: 2D-pjäserna har fasta färger.',
    coordinates: 'Visa koordinater',
    coordinatesHint: 'Bokstäver och siffror längs brädets kanter.',
    legalMoveHints: 'Visa tillåtna drag',
    legalMoveHintsHint: 'Visar rutorna dit den valda pjäsen kan gå.',
    safetyHints: 'Färga dragen efter fara',
    safetyHintsHint:
      'Grönt: rutan är säker. Rött: pjäsen går förlorad. Guld: du vinner material. Ett läromedel att stänga av sedan.',
    memo: 'Checklista före varje drag',
    memoHint:
      'Fyra frågor under brädet, utan svar: vad draget ändrade, vad det hotar, vad du lämnar hängande och vilket svar som är värst. Även i ratade partier.',
    openingName: 'Öppningens namn under partiet',
    openingNameHint: 'Visar öppningens namn, drag för drag.',
    announceOpening: 'Säg öppningen högt',
    announceOpeningHint: 'Tränaren säger namnet varje gång det ändras.',
    commentary: 'Kommentarläge',
    commentaryHint:
      'Efter varje drag visar motorn vad du kunde ha spelat och varför. Inte mot en vän.',
    commentaryPause: 'Vänta tills du har läst',
    commentaryPauseHint: 'I kommentarläget väntar motståndaren tills du väljer ”Fortsätt”.',
    lastMoveHighlight: 'Markera senaste draget',
    notation: 'Dragnotation',
    notationLetters: 'Bokstäver — Nf3, Qxd5+',
    notationFigurine: 'Figuriner — ♘f3, ♕xd5+',
    notationHint: 'Figurinnotation används i böcker: den beror inte på något språk.',
    whiteAlwaysBottom: 'Vit alltid nederst',
    whiteAlwaysBottomHint: 'Låser brädet i stället för att vända det mot din färg.',
    highlightCheck: 'Markera schack',
    highlightCheckHint: 'Rött sken runt den hotade kungen.',
    premove: 'Tillåt fördrag',
    premoveHint: 'Spela under motståndarens tur; draget kommer direkt efter deras.',
    evalBarInGame: 'Värderingsstapel under partiet',
    evalBarInGameHint:
      'Rekommenderas inte: den som ser värderingen under spelet lär sig inte att värdera själv.',
    animationSpeed: 'Animeringshastighet',
    animationInstant: 'direkt',
    effects: 'Visuella effekter',
    effectsHint: 'Minska effekterna om gränssnittet hackar.',
    effectsHigh: 'Spektakulära',
    effectsLow: 'Prestanda',
    effectsDetail:
      'I effektläget: skuggor, speglingar och kontaktskuggor i 3D. I prestandaläget är allt det avstängt: samma app, bara enklare och mycket lättare.',
    sound: 'Ljud',
    soundEffects: 'Ljudeffekter',
    soundEffectsHint: 'Olika ljud för drag, slag och schack.',
    haptics: 'Vibration',
    hapticsHint: 'Telefonen vibrerar vid drag, slag och matt.',
    voiceEnabled: 'Talad kommentar',
    voiceEnabledHint: 'Tränaren läser upp sina förklaringar i lektioner och analys.',
    volume: 'Volym',
    speechEngine: 'Talmotor',
    engineNeural: 'Neural röst (rekommenderas)',
    engineSystem: 'Webbläsarens röst',
    engineHint:
      'Den neurala rösten räknas fram på din egen server, utan tredje part. Naturligare, men börjar lite senare.',
    neuralVoice: 'Neural röst',
    neuralVoiceFirst: 'Första tillgängliga röst',
    browserVoiceFallback: 'Webbläsarens röst (reserv)',
    voiceSelect: 'Röst',
    systemDefaultVoice: 'Systemets standardröst',
    voiceOnline: '(online)',
    noVoices: 'Ingen röst för det här språket. Installera en i systeminställningarna.',
    voiceRate: 'Talhastighet',
    voicePitch: 'Tonhöjd',
    announceMoves: 'Säg varje drag',
    announceMovesHint: 'Läser upp draget. Bra när du spelar utan att titta på skärmen.',
    testVoice: 'Testa rösten',
    testVoiceNeural: 'Neural röst',
    testVoiceBrowser: 'Webbläsarens röst',
    neuralUnavailable: 'Den naturliga rösten är inte tillgänglig: enhetens röst talar.',
    language: 'Språk',
    languageHint:
      'Gränssnittets språk. Lektioner och förklaringar finns på franska eller engelska.',
    languageGroupLabel: 'Gränssnittets språk',
    languageCoverage:
      'Franska och engelska är kompletta. I andra språk visas det som saknas på engelska.',
    account: 'Konto',
    reset: 'Återställ standardinställningarna',
    resetConfirm: 'Återställa alla inställningar?',
    preview: 'Förhandsvisning',
    previewHint: 'Rutor ”{damier}”, pjäser ”{pieces}”. Klicka på en pjäs för att se dess drag.',
  },

  editor: {
    emptySquare: '{c}, tom',
    pieces: {
      wp: 'Vit bonde',
      wn: 'Vit springare',
      wb: 'Vit löpare',
      wr: 'Vitt torn',
      wq: 'Vit dam',
      wk: 'Vit kung',
      bp: 'Svart bonde',
      bn: 'Svart springare',
      bb: 'Svart löpare',
      br: 'Svart torn',
      bq: 'Svart dam',
      bk: 'Svart kung',
    },
    legalMoves: '{n} tillåtna drag.',
    legalMovesOne: '{n} tillåtet drag.',
    title: 'Ställningsredigerare',
    hint: 'Bygg upp en ställning du sett någon annanstans och analysera eller spela den.',
    needAKing: 'Det måste finnas en kung av varje färg.',
    oneKingEach: 'Det får bara finnas en kung per färg.',
    pawnOnEdge: 'En bonde kan inte stå på första eller sista raden.',
    impossible: 'Omöjlig ställning: en kung kan redan slås.',
    incomplete: 'Ofullständig ställning.',
    startingPosition: 'Utgångsställning',
    analyseThis: 'Analysera ställningen',
    playVsComputer: 'Spela den mot datorn',
    pieceToPlace: 'Pjäs att placera',
    fenAria: 'Ställning i FEN-format',
  },

  board: {
    arrowExplanation: 'Förklaring av draget {coup}',
    title: 'Elektroniskt bräde',
    hint: 'Spela på ditt eget bräde, partiet följer med.',
    connect: 'Anslut ett elektroniskt bräde',
    promotionOn: 'Förvandling på {case}: vilken pjäs?',
    pieceQueen: 'Dam',
    pieceRook: 'Torn',
    pieceBishop: 'Löpare',
    pieceKnight: 'Springare',
    pieceKing: 'Kung',
    piecePawn: 'Bonde',
    disconnect: 'Koppla från',
    upsideDown: 'Brädet står åt andra hållet: vi tar hänsyn till det, ändra inget.',
    noLeds: 'Brädet har inga lampor: rutorna att rätta står här.',
    toFix: 'Att rätta',
    pieceInHand: 'Pjäs i handen',
    ready: 'Klart',
  },

  explain: {
    seeOnBoard: 'Se ”{terme}” på brädet',
    noExplanation: 'Ingen förklaring till ”{cle}”: ett fall som appen ännu inte kan namnge.',
    yourGamesBefore: 'Dina partier:',
    yourGamesAfter: ', med',
    pointsScored: '% av poängen.',
    endedThusBefore: 'Dina partier som slutade så här:',
    endedThusMiddle: ', varav',
    wonSuffix: 'vunna.',
    wonSuffixOne: 'vunnet.',
    definingMoves: 'Dragen som kännetecknar den',
    youPlayedItBefore: 'Du har spelat den',
    youPlayedItAfter: 'gånger, varav',
    inGlossary: 'Se ”{terme}” i ordlistan',
    readingBook: 'Läser öppningsboken…',
    notInBook: 'Öppningen finns inte i boken: namnet kommer från det sparade partiet.',
    withWhite: '{n} med vit, med',
    exploreOpening: 'Utforska öppningen',
  },

  homeIn: {
    seeTheMap: 'Visa kartan',
    hello: 'Hej {pseudo}',
    startCareer: 'Börja din karriär',
    reviewPath: 'Se tillbaka på vägen',
    start: 'Börja',
    analyseAGame: 'Analysera ett parti',
  },

  chemin: {
    rankPoints: '{rang} · {xp} p',
    nextRankAt: '{rang} vid {seuil}',
    topRank: 'den högsta rangen',
    rankAria: 'Karriärrang: {rang}, {xp} poäng. Se karriären',
    tierOf: 'Ditt steg · {n} av {total}',
    tierUnknown: 'Din nivå',
    tierBoundsTop: 'från {min}',
    estimatedAt: 'uppskattad till {elo}',
    tierAria: 'Steg {n} av {total}, {pct} % av vägen till nästa',
    whatCostsPoints: 'Det som kostar dig poäng',
    noLevelTitle: 'Var ligger du?',
    noLevelText:
      '{n} ställningar räcker för att placera dig på ett av de {total} stegen och veta vad du ska träna på.',
    takeTest: 'Gör nivåtestet',
    nextStep: 'Nästa steg · kapitel {n} av {total}',
    chaptersAria: 'Kapitel {n} av {total}',
    stepDone: 'klart',
    duelAgainst: 'Duell mot {adversaire}',
    continue: 'Fortsätt',
    careerDone: 'Karriären avklarad',
    careerBlurb: '{n} kapitel, från första draget till första rena vinsten.',
    daily: 'Dagens utmaning',
    dailyTodo: 'Att göra',
    dailyDone: 'Löst',
    dailyTodoHint: 'En ställning · spela',
    dailyDoneHint: '{xp} / {total} poäng i dag',
    streak: 'Svit',
    days: '{n} dagar',
    daysOne: '{n} dag',
    alsoForYou: 'Också för dig',
    reviewLastGame: 'Gå igenom ditt senaste parti',
    reviewLastGameAgainst: 'Gå igenom ditt parti mot {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} poäng',
    title: 'I dag',
    questsDone:
      'Uppdrag: {faites} / {total} · {xp} / {max} poäng · nästa ställning kommer vid midnatt',
    oneQuestDone:
      'Uppdrag: {faites} / {total} · {xp} / {max} poäng · nästa ställning kommer vid midnatt',
    drawing: 'Dagens ställning lottas…',
    unavailable: 'Dagens problem är inte tillgängligt: problemdatabasen kanske inte är inläst än.',
    hint: 'Ett gemensamt problem på din nivå och tre uppdrag, till midnatt.',
    doneToday: 'Dagens problem klart',
    harder: 'Svårare:',
    otherQuests: 'Dagens andra uppdrag',
    pointsAria: 'Dagens poäng',
    collapse: 'Fäll ihop dagens problem',
    done: 'Problemet klart',
    findTheMove: 'Hitta vinstdraget',
    tierLevel: '{tranche} · nivå {cote}',
    levelOnly: 'Nivå {cote}',
    comeBackTomorrow: ' · kom tillbaka i morgon',
    onePosition: ' · en enda ställning',
    needsAccount: 'Dagens problem kräver ett konto, gratis och utan reklam.',
    needsAccountHint:
      'Det är samma för alla och räknas i din svit: utan konto finns ingen att ge det till. Spela, lära och analysera går bra ändå.',
  },

  auth: {
    signIn: 'Inloggning',
    signUp: 'Skapa konto',
    username: 'Användarnamn',
    email: 'E-postadress',
    password: 'Lösenord',
    passwordConfirm: 'Bekräfta lösenordet',
    submitSignIn: 'Logga in',
    submitSignUp: 'Skapa mitt konto',
    noAccount: 'Har du inget konto än?',
    hasAccount: 'Redan registrerad?',
    orGuest: 'eller fortsätt utan konto',
    emailOptional: 'valfritt — används bara för att återställa lösenordet',
    usernameHint: '3 till 20 tecken: bokstäver, siffror, bindestreck och understreck.',
    passwordHint: 'Minst 8 tecken.',
    signInTitle: 'Kul att se dig igen',
    signUpTitle: 'Gå med i **Le Coup Parfait**',
    signInBlurb: 'Fortsätt med din ranking, dina partier och dina framsteg.',
    signUpBlurb: 'Ett användarnamn, ett lösenord. Det är allt, och det är gratis för alltid.',
    usernameHintLong: '3 till 20 tecken: bokstäver, siffror, bindestreck, understreck.',
    passwordHintLong: 'Minst 8 tecken. Längden betyder mer än symbolerna.',
    forgotPassword: 'Glömt lösenordet?',
    emailHint: 'Valfritt. Bara för att få tillbaka lösenordet. Lämnas aldrig vidare.',
    emailHintNoMail:
      'Frivilligt, och tills vidare utan nytta: servern skickar ingen e-post än, så ett glömt lösenord går inte att återställa. Välj ett du kommer ihåg.',
    trySuggestion: 'Prova ”{pseudo}”',
    continueWithout: 'eller fortsätt utan konto →',
    whatAccountAdds:
      'Att spela, lära, lösa pussel och analysera fungerar utan konto. Kontot ger karriär, sparade analyser, dagens utmaning, svit, rating och historik.',
    invitesYou: '{pseudo} bjuder in dig att spela',
    pickNameAndPlay: 'Välj ett namn och kliv in i partiet. Inget konto krävs.',
    yourName: 'Ditt namn',
    play: 'Spela',
    orSignUpBelow:
      'Eller skapa ett konto nedan: {pseudo} hamnar i din lista och du behåller din rating från parti till parti.',
    gameFailed: 'Partiet kunde inte startas.',
    serverUnreachable: 'Servern går inte att nå.',
    accountsUnreachable: 'Kontotjänsten går inte att nå. Du kan spela vidare utan konto.',
    welcome: 'Välkommen, {pseudo}.',
    welcomeBack: 'Kul att se dig igen, {pseudo}.',
    language: 'Språk',
    languageHint:
      'Kontots språk: det följer med till varje enhet där du loggar in. Du kan byta när du vill i inställningarna.',
    welcomeHint: 'Ditt konto är skapat. Några inställningar, sedan spelar du.',
    skipAll: 'Hoppa över, jag gör det senare',
    nothingFinal: 'Allt finns i inställningarna och profilen. Inget är slutgiltigt.',
    avatarTitle: 'Här är din avatar',
    avatarHint: 'Slumpad, så att du syns från första dagen. Tryck på en annan om den inte passar.',
    avatarYours: 'Din avatar',
    avatarPick: 'Välj den här avataren',
    avatarFailed: 'Det gick inte att ändra.',
    levelTitle: 'Ungefär vilken nivå har du?',
    levelHint: 'Det avgör första motståndaren. Din rating tjänar du genom att spela.',
    levelBeginner: 'Jag börjar',
    levelBeginnerHint: 'Jag upptäcker spelet eller kan bara reglerna.',
    levelCasual: 'Jag spelar ibland',
    levelCasualHint: 'Med familj eller vänner, utan att studera.',
    levelRegular: 'Jag spelar regelbundet',
    levelRegularHint: 'Online vinner jag ungefär varannan.',
    levelClub: 'Jag spelar i klubb',
    levelClubHint: 'Jag har öppningar och ser vanlig taktik.',
    levelStrong: 'Jag är stark',
    levelStrongHint: 'Med officiell rating eller motsvarande online.',
    eloTitle: 'Vad är din Elo?',
    eloHint: 'Om du vet: från förbundet eller en annan sajt. Avgör bara första motståndaren.',
    eloField: 'Min Elo',
    orPlaceYourself: 'Eller uppskatta själv',
    orYourRating: 'Eller din Elo:',
    yourEloAria: 'Din Elo-rating',
    dontKnow: 'Vet inte: mät den',
    dontKnowHint: 'Tolv ställningar, sex minuter. Din rating ändras inte.',
    firstOpponentBefore: 'Första motståndaren:',
    firstOpponentLevel: 'nivå {niveau}',
    firstOpponentElo: 'cirka {elo} Elo',
    firstOpponentAfter: 'Alla {paliers} steg går att nå med reglaget.',
    themeTitle: 'Välj din stämning',
    themeHint: 'Ändringen syns direkt. ”Kontrast” är för stark sol och trötta ögon.',
    coachTitle: 'Ska tränaren följa med?',
    coachHint: 'Efter varje drag: vad det var värt, vad du kunde ha spelat och varför.',
    coachCommentaryHint: 'Rekommenderas i början. Stängs av under partiet med ett klick.',
    coachVoice: 'Läs upp förklaringarna',
    coachVoiceHint: 'Bra för att hålla blicken på brädet. Fungerar inte i ljudlöst läge.',
    notificationsTitle: 'Få veta när en vän bjuder in dig',
    notificationsHint:
      'En inbjudan går ut på fem minuter: utan avisering missar du den. Vi skickar inget annat.',
    notificationsOn: 'Aktiverat på den här enheten.',
    notificationsEnable: 'Slå på aviseringar',
    notificationsRefused:
      'Webbläsaren har nekat dem för sajten. Du kan tillåta dem bredvid adressen.',
    installManualTitle: 'Lägg den på hemskärmen',
    installManualHint:
      'Tryck på dela i webbläsaren och sedan ”Lägg till på hemskärmen”. På iPhone och iPad aktiverar det även aviseringar.',
    installNoStore: 'Inget att hämta i en butik: det är samma sida, bredvid dina andra appar.',
    installTitle: 'Installera appen',
    installHint: 'En ikon på hemskärmen, i helskärm. Inget att hämta från en butik.',
    install: 'Installera',
    installDone: 'Klart, eller så sköter webbläsaren det i sin meny.',
    errors: {
      usernameTaken: 'Det användarnamnet är upptaget.',
      invalidCredentials: 'Fel användarnamn eller lösenord.',
      weakPassword: 'Lösenordet är för kort (minst 8 tecken).',
      invalidUsername: 'Ogiltigt namn: 3 till 20 alfanumeriska tecken.',
      usernameTooShort: 'För kort namn: minst tre tecken.',
      usernameTooLong: 'För långt namn: högst tjugo tecken.',
      usernameCharacters:
        'Ett användarnamn har varken mellanslag eller accenter: det är också adressen till din profil. Bara bokstäver, siffror, bindestreck och understreck.',
      linkExpired: 'Länken har gått ut eller hör inte till något. Be om en ny.',
      emailTaken: 'Den adressen används redan.',
      generic: 'Något gick fel. Försök igen.',
    },
    google: {
      button: 'Fortsätt med Google',
      or: 'eller',
      expired: 'Tiden är ute: börja om med ”Fortsätt med Google”.',
      alreadyUsed: 'Det här Google-kontot är redan kopplat till ett annat konto på sidan.',
      failCancelled: 'Google-inloggningen avbröts.',
      failRefused: 'Google kunde inte bekräfta vem du är. Försök igen.',
      failUnavailable: 'Inloggning med Google finns inte på den här servern.',
      failKnownEmail:
        'Ett konto på sidan använder redan Google-kontots adress och kan inte kopplas till det. Logga in med ditt användarnamn.',
      chooseTitle: 'Bara ett användarnamn kvar',
      chooseHello: 'Hej {nom}!',
      chooseBlurb:
        'Ditt Google-konto är verifierat. Välj namnet som syns i partier och topplistan.',
      chooseSubmit: 'Skapa mitt konto',
      chooseExpired: 'Registreringen har gått ut.',
      chooseRestart: 'Börja om med Google',
      mergeTitle: 'Har du redan ett konto?',
      mergeBlurb:
        'Kontot ”{pseudo}” använder redan ditt Google-kontos adress. Är det ditt, skriv dess lösenord: sedan kan du logga in med Google.',
      mergeSubmit: 'Koppla till mitt konto',
      mergeOtherQuestion: 'Inte ditt konto?',
      mergeOtherLink: 'Skapa ett nytt',
      mergeWrongPassword: 'Det är inte kontots lösenord.',
      mergeDone: 'Google är kopplat till ditt konto {pseudo}: nu kan du logga in med det.',
      link: 'Länka mitt Google-konto',
      linked: 'Google-inloggning aktiverad',
      linkedNow: 'Ditt Google-konto är kopplat: nu kan du logga in med det.',
      linkedElsewhere: 'Det här Google-kontot är redan kopplat till ett annat konto på sidan.',
      noPasswordDelete:
        'Ditt konto skapades med Google och har inget lösenord: ditt användarnamn räcker för att bekräfta.',
    },
  },

  about: {
    licence: 'Fri programvara · AGPL-3.0',
    title: 'Om Le Coup Parfait',
    whatBefore: 'Le Coup Parfait är en schackplattform gjord för att',
    whatStrong: 'lära sig',
    whatAfter:
      ', inte bara för att spela. Skillnaden är en enda sak: när du gör ett misstag visar verktyget inte bara en siffra, utan säger vad du missade, med de ord schackspelare använder.',
    freeTitle: 'Varför det är gratis',
    free1:
      'För att inget här är dyrt. Motorn, Stockfish, är fri och gratis. Data om öppningar och problem är allmän egendom, en gåva från Lichess. Pjäserna och ljuden har fria licenser. Rösten kommer från en fri modell på den här servern eller från ditt operativsystem: ingen går via en betaltjänst.',
    free2:
      'Bara driften återstår, och appen är gjord för en anspråkslös maskin. Alltså inga betalfunktioner, ingen prenumeration, ingen dagsgräns, och inget av det är planerat för senare.',
    dataTitle: 'Vad som händer med dina uppgifter',
    data1:
      'Inga spårare, ingen reklam, ingen besöksmätning. Typsnitten kommer från den här servern, just för att din IP-adress inte ska hamna någon annanstans. Det som ändå skickas, och bara när du använder det (slutspel till Lichess tabeller, import av partier, AI-assistenten, aviseringar), beskrivs i integritetspolicyn.',
    data2:
      'Dina inställningar finns i din webbläsare. Skapar du ett konto sparar vi användarnamn, ett hashvärde av lösenordet, ratingtal, partier och framsteg. E-postadressen är frivillig och används bara för att återställa ett glömt lösenord. Du kan radera kontot när du vill.',
    privacyLink: 'Läs integritetspolicyn',
    howTitle: 'Så fungerar det',
    how1: 'Två motorer arbetar ihop. I webbläsaren ger en WebAssembly-version av Stockfish ett omedelbart omdöme efter varje drag, utan att skicka något någonstans. På servern kör en inbyggd version för fullt vid kompletta partianalyser.',
    how2Before: 'Förklaringarna kommer inte från en språkmodell utan från en',
    how2Strong: 'geometrisk analysator',
    how2After:
      'som skrivits för projektet: den känner igen gafflar, bindningar, spett, fribönder och utposter på brädet, ett fyrtiotal motiv, och skriver utifrån det. Därför går allt den säger att kontrollera på brädet, och samma ställning ger alltid samma förklaring.',
    selfHostTitle: 'Kör det själv',
    selfHostBefore:
      'Koden har licensen AGPL. Du kan ladda ner den, ändra den och köra den hemma: ett enda',
    selfHostAfter:
      'räcker. Så är det till och med tänkt: en egen instans för dig och dina vänner, oberoende av alla.',
    numbersTitle: 'I siffror',
    openings: 'namngivna öppningar',
    puzzles: 'taktiska problem',
    lessons: 'guidade lektioner',
    levels: 'motståndarnivåer',
    personalities: 'personligheter, var och en med sin stil',
    chapters: 'karriärkapitel',
    words: 'ord förklarade på klarspråk',
    tablebases: 'pjäser: perfekt spelade slutspel',
    credits: 'Upphovspersoner och licenser för resurserna',
  },

  lesson: {
    stepOf: 'Steg {n} / {total}',
    wrongMove: 'Det är inte det väntade draget. Försök igen.',
    cannotShow: 'Draget kan inte visas här.',
    notFound: 'Lektionen hittades inte',
    notFoundHint: 'Lektionen finns inte, eller har bytt namn.',
    backToCurriculum: 'Tillbaka till programmet',
    yourTurn: 'Din tur.',
    coach: 'Tränaren',
    muteCoach: 'Stäng av tränarens röst',
    unmuteCoach: 'Slå på tränarens röst',
    replay: 'Lyssna igen',
    previous: 'Föregående',
    nextLesson: 'Nästa lektion',
    replayStep: 'Gör om steget',
    trapBrief: 'Innan du börjar',
    trapOpening: 'Öppning',
    trapSide: 'Du spelar',
    trapSideWhite: 'Du spelar vit',
    trapSideBlack: 'Du spelar svart',
    trapRisk: 'Om motståndaren inte nappar',
    trapTheme: 'Motiv',
    trapLength: '{minutes} min · {steps} steg',
    trapDiscover: 'Upptäck',
    trapDiscoverHint: 'coachen förklarar varje drag',
    trapResume: 'Fortsätt',
    trapResumeHint: 'du är på steg {n}',
    trapRevise: 'Repetera',
    trapReviseHint: 'spela varianten utan hjälp',
    trapVerified: 'Varianten kontrollerad drag för drag',
    trapBackToBrief: 'Tillbaka till översikten',
    revisionBadge: 'Repetition',
    revisionSilent: 'Coachen är tyst. Spela varianten ur minnet.',
    revisionWatch: 'Titta: det här draget spelas av sig självt.',
  },

  lessonNew: {
    appendixHeading: 'Bilaga',
    appendixInline: 'bilaga',
  },

  lessonExtra: {
    theMoveWas: 'Draget var {coup}. Spela det för att fortsätta.',
    showMe: 'Visa mig',
    finish: 'Avsluta',
    carryOn: 'Fortsätt',
  },

  arena: {
    soloTitle: 'Turnering mot datorn',
    howMany: 'Hur många motståndare',
    opponentsCount: '{n} motståndare',
    gamesToPlay: '{n} partier att spela',
    theirStrength: 'Deras styrka',
    level: 'Nivå',
    randomRange: 'Motståndarna lottas mellan ungefär {min} och {max} Elo.',
    sameStrength: 'Alla motståndare ligger runt {elo} Elo.',
    opponentMissing: 'Motståndaren hittades inte.',
    roundOf: 'Rond {n} av {total}',
    rankOf: 'Plats {rang} av {total}. Poäng: {points}.',
    rankOfOne: 'Plats {rang} av {total}. Poäng: {points}.',
    newTournament: 'Ny turnering',
    standings: 'Ställning',
    eloGamesPlayed: '{elo} Elo · partier: {n}',
    eloOneGamePlayed: '{elo} Elo · partier: {n}',
    yourRound: 'Rond {n} · ditt parti',
    youPlay: '{elo} Elo · din färg: {couleur}',
    round: 'Rond {n}',
    back: '← Tillbaka till turneringarna',
    onlyHuman: 'Du är den enda människan. Du möter alla en gång och tabellen går på poäng.',
    levelHint: 'Nivån är ett riktmärke: slumpvis väljs motståndarna runt den.',
    variedStrengths: 'Olika styrka',
    sameLevel: 'Alla på samma nivå',
    aroundLevel: 'Runt nivån',
    composeField: 'Sätt ihop startfältet',
    recompose: 'Sätt ihop fältet igen.',
    yourTournament: 'Din turnering',
    youWin: 'Du vinner turneringen.',
    tryStronger: 'Kom tillbaka med ett starkare startfält: så lär man sig.',
    fullStandings: 'Hela tabellen finns nedan, parti för parti.',
    abandon: 'Lämna turneringen',
    playThisGame: 'Spela det här partiet',
    results: 'Resultat',
    simulatedTitle: 'Resultatet lottat efter ratingskillnaden; partiet spelades inte.',
    simulated: 'simulerat',
  },

  studies: {
    noChapterShort: 'Inget kapitel',
    defaultChapterTitle: 'Kapitel {n}',
    title: 'Mina studier',
    hint: 'Spara kommenterade ställningar: dina öppningar, ett parti att förstå, ett slutspelstema.',
    needsAccount: 'Studier kräver ett konto',
    needsAccountHint: 'En studie är din och ska finnas kvar nästa gång: vi måste veta vems den är.',
    createFailed: 'Kunde inte skapas.',
    newTitlePlaceholder: 'Studiens titel: ”Mitt försvar mot 1.e4”',
    newTitleAria: 'Den nya studiens titel',
    create: 'Skapa',
    empty:
      'Ingen studie än. Börja med den mest användbara: öppningen du spelar men inte förstår än.',
    chapters: 'kapitel: {n}',
    oneChapter: 'kapitel: {n}',
    updatedOn: ' · uppdaterad: ',
    shareable: 'Delas med länk',
    private: 'Privat',
    shareableShort: 'Delad',
    linkCopied: 'Länken kopierad.',
    linkCopiedHint: 'Den som öppnar länken kan nu se studien.',
    copyRefused: 'Kopieringen nekades.',
    copyRefusedHint: 'Markera adressen för hand.',
    notFound: 'Studien hittades inte',
    notFoundHint: 'Den finns inte, eller så har den inte delats.',
    noMoveYet: 'Inget drag än.',
    noNoteOnMove: 'Ingen anteckning till det här draget.',
    copiedShort: 'Länken kopierad',
    share: 'Dela',
    playMoves: 'Spela på brädet: dragen läggs till i kapitlet.',
    browseMoves: 'Bläddra bland kapitlets drag.',
    addChapter: 'Lägg till ett kapitel för att börja: en ställning och det som följer.',
    noChapter: 'Studien har inget kapitel än.',
    commentedMove: 'Det här draget har en anteckning',
    noteOnStart: 'Anteckning till utgångsställningen',
    noteOnMove: 'Anteckning till det här draget',
    notePlaceholder: 'Varför det här draget? Vad förbereder det?',
    noteAria: 'Anteckning till draget',
    deleteChapter: 'Ta bort kapitlet',
  },

  reset: {
    incompleteLink: 'Ofullständig länk',
    incompleteLinkHint: 'Öppna länken precis som den står i mejlet, utan att skriva av den.',
    askNewLink: 'Begär en ny länk',
    title: 'Nytt lösenord',
    rule: 'Minst åtta tecken. Det är enda regeln.',
    newPassword: 'Nytt lösenord',
    repeat: 'Upprepa det',
    mismatch: 'Lösenorden är inte lika.',
    failed: 'Återställningen misslyckades.',
    changed: 'Lösenordet är ändrat.',
    changedHint: 'Logga in med det nya.',
    serverUnreachable: 'Servern går inte att nå.',
    sessionsClosed:
      'Alla öppna sessioner stängs, även på andra enheter. Du måste logga in igen överallt.',
    saving: 'Sparar…',
    submit: 'Byt lösenord',
  },

  tournament: {
    streakDoubled: '{n} vinster i rad: poängen dubblas',
    notFound: 'Arenan hittades inte',
    arenaLine: '{cadence} · arena {duree} min · {debut}',
    notFoundHint: 'Den finns inte, eller så är adressen ofullständig.',
    allArenas: 'Alla arenor',
    nobodyRegistered: 'Ingen anmäld än.',
    over: 'Arenan är slut. Tabellen är slutgiltig.',
    signIn: 'Logga in',
    signInAfter: '— för att vara med. Tabellen kan du följa utan konto.',
    started: 'Arenan har börjat: du kan gå med och spela från nästa rond.',
    startsAt: 'Börjar {heure}.',
    gameRunning: 'Ditt parti pågår: vi tar dig dit.',
    inQueue: 'I kön. Så fort någon är ledig får du spela.',
    registered: 'Anmäld. Arenan börjar vid utsatt tid.',
    takeABreak: 'Ta en paus',
    paused: 'Pausad. Dina poäng finns kvar.',
    scoring:
      'Två poäng för vinst, en för remi. Från den andra raka vinsten dubblas poängen: så går arenan att vinna ända till slutet.',
  },

  watch: {
    freeSeatName: 'ledig plats',
    versusWord: 'mot',
    yourFriend: 'din vän',
    join: 'gå med',
    spectators: '{n} tittar på',
    spectatorsOne: '{n} tittar på',
    secondsAgo: 'för {n} s sedan',
    minutesAgo: 'för {n} min sedan',
    intro: 'Pågående partier, partier som söker motståndare och vad dina vänner spelar mot datorn.',
    backToLiveOne: 'Tillbaka till live: {n} drag efter',
    backToLiveMany: 'Tillbaka till live: {n} drag efter',
    noEval: 'Ingen värdering visas medan partiet pågår: {raison} Genomgången kommer på slutet.',
    noEvalReason: 'det vore ett sätt att viska draget via chatten.',
    serverDown: 'Spelservern kan inte nås',
    serverDownHint: 'Det går inte att se vem som spelar. Kontrollera att partiservern är igång.',
    noFriendPlaying: 'Ingen av dina vänner spelar just nu',
    noFriendPlayingHint:
      'Så fort någon börjar ett parti visas det här, och du kan följa det drag för drag.',
    seeAllGames: 'Visa alla partier',
    nobodyPlaying: 'Ingen spelar just nu',
    nobodyPlayingHint: 'Påbörjade partier visas här, och du kan följa dem drag för drag.',
    freeSeat: ' · en ledig plats',
    rated: ' · ratat',
    gameGone:
      'Partiet kan vara slut eller äldre än tjugo minuter. Här syns bara vänners nya partier.',
    notPlaying: '{pseudo} spelar inte just nu',
    youAreWatching: 'Du tittar på partiet av',
    seeWhoPlays: 'Se vilka som spelar',
    readOnly: '. Bara läsning: du kan inte dra åt någon annan.',
  },

  entetes: {
    tournois: 'Mot datorn, på en gång, eller i en arena med dem som är online.',
  },

  tools: {
    clockBlurb:
      'Två klockor, ett tillägg, var och en trycker på sin sida efter draget. Ansluten till ett elektroniskt bräde skriver den ner partiet.',
  },

  community: {
    title: 'Gemenskap',
    leaderboardBlurb:
      'Vilka som spelar här och på vilken nivå. Varje betänketid har sin egen lista, problem räknas för sig.',
    statsBlurb:
      'Vad partierna säger om ditt spel: öppningen som går sämst, betänketiden som passar dig, timmen då du spelar dåligt.',
    intro:
      'De andra spelarna och vad du gör med dem: jämföra dig, hitta varandra och se vad partierna säger om ditt spel.',
  },

  misc: {
    collapse: 'Fäll ihop',
    readMore: 'Läs mer',
    searchGlossary: 'Sök ett ord eller en idé i definitionerna…',
    searchGlossaryAria: 'Sök i ordlistan',
    alsoIn: 'Även i {rubrique}',
    glossaryNotOurWord: 'Vi använder inte ordet ”{mot}” här. Det du söker heter {termes}.',
    glossaryNoMatch: 'Inget begrepp matchar ”{mot}”.',
    loading3d: 'Laddar 3D…',
    exitFullscreen: 'Lämna helskärm',
    fullscreen: 'Helskärm',
    dailyQuest: 'Dagsuppdrag',
    allQuestsDone: 'Alla dagens uppdrag är klara. Nästa kommer vid midnatt.',
    seeMyDay: 'Visa min dag',
    backToQuests: 'Tillbaka till uppdragen',
    opponentThinking: 'Din motståndare tänker…',
    yourTurn: 'Din tur',
    whiteToMove: 'Vit vid draget',
    blackToMove: 'Svart vid draget',
    noRecentGame: 'Inget nytt standardparti på det här kontot.',
    fetchFailed: 'Det gick inte att hämta dem.',
    readingPublic: 'Läser offentliga partier…',
    notSaved: 'Partierna sparas inte: de försvinner när du lämnar sidan.',
    wonShort: 'vunnet',
    noResult: 'inget resultat',
    seeAtSource: 'Se partiet på ursprungssidan',
    stopReading: 'Sluta läsa',
    listenDefinitionOf: 'Lyssna på definitionen av ”{quoi}”',
    listenDefinition: 'Lyssna på definitionen',
    threeD: {
      unavailable: '3D-vyn är inte tillgänglig här',
      interrupted: '3D-vyn avbröts',
    },
    yourAccountsElsewhere: 'Dina konton på andra sajter',
    accountsElsewhereHint:
      'Analysen hittar dina partier på Chess.com och Lichess via användarnamnet. Skriv in dem här en gång.',
    chesscomHandle: 'ditt namn på Chess.com',
    lichessHandle: 'ditt användarnamn på Lichess',
    analyseOneOfThese: 'Analysera ett av partierna',
    challengeExpired: 'Utmaningen har gått ut.',
    busyPlaying: 'Du spelar just nu: om du accepterar lämnar du partiet.',
    careerSuffix: 'karriär',
    nothingYet: 'Inget ännu. Första lektionen ger {n}.',
    whereTheyComeFrom: 'Var de kommer ifrån',
    undetailed: 'ej specificerat',
    footer:
      'Le Coup Parfait – fri programvara under licensen AGPL-3.0. Ingen reklam, ingen spårning, ingen försäljning av data.',
    wholeSection: 'hela avdelningen, i stort format',
  },

  quests: {
    column: 'Klättra de åtta rutorna',
    left: 'Du har {n} uppdrag kvar i dag.',
    leftOne: 'Du har {n} uppdrag kvar i dag.',
    doneToast: '+{xp} poäng',
    doneToastStreak: '+{xp} poäng · svit: {jours}',
    daily: 'Lös dagens utmaning',
    dailyAction: 'Hitta draget',
    play: 'Spela ett parti',
    win: 'Vinn ett parti',
    threePuzzles: 'Lös 3 problem i rad',
    threePuzzlesDetail: 'tre lösta under dagen',
    solvePuzzles: 'Lös problem',
  },

  last: {
    inProgress: '{n} pågår',
    hide: 'Fäll ihop',
    lastMoveSecondsAgo: 'senaste draget för {n} s sedan',
    lastMoveMinutesAgo: 'senaste draget för {n} min sedan',
    readMore: 'Läs mer',
    wholeSection: 'hela avdelningen, i stort format',
    installTitle: 'Installera Le Coup Parfait',
    installIos:
      'Tryck på delaknappen och sedan ”Lägg till på hemskärmen”. Det låser även upp notiser på iPhone.',
    installBlurb: 'En ikon på hemskärmen, i helskärm. Utan någon appbutik.',
    notifyTitle: 'Få veta när en vän bjuder in dig',
    notifyBlurb:
      'En inbjudan går ut efter fem minuter. Du får inget annat, och det stängs av med ett klick.',
    later: 'Senare',
    askWhatToSee: 'Vad borde jag ha sett?',
    askWhatThreatens: 'Vad hotar min motståndare med nu?',
    askThePlan: 'Vad är planen härifrån?',
    askWhatToWatch: 'Vad ska jag se upp med?',
    muteCoach: 'Stäng av tränarens röst',
    unmuteCoach: 'Slå på tränarens röst',
    seatKept:
      'Din plats finns kvar så länge ingen väntar på dig vid brädet. Väntar någon är partiet förlorat efter halva betänketiden.',
    clickOn: 'Klicka på',
    train: 'träna',
    board: 'Bräde',
    pointsCount: '{n} poäng',
    careerWord: 'karriär',
    careerSuffix2: 'karriärpoäng',
    deadLink: 'Den här länken leder ingenstans',
    deadLinkHint: 'Analysen kanske inte delas längre, eller så är länken ofullständig.',
    howRatingWorks: 'Så räknas ratingen ut',
    seeThePage: 'Visa sidan',
    confirming: 'Bekräftar…',
    beforeYouPlay: 'Innan du drar',
    tenSeconds: 'Tio sekunder, i den här ordningen.',
    theirTurn: 'Motståndaren är vid draget: passa på att se dig omkring.',
    whatEachLooksAt: 'Vad varje fråga tittar på',
    whyThisMove: 'Varför det här draget?',
    replayMove: 'Spela om draget',
    ratedShort: ' · ratat',
    nowYourFriend: '{pseudo} är nu din vän.',
    friendRequests: 'Vänförfrågningar: {n}',
    youCanChallenge: 'Du kan utmana dem.',
    oneFriendRequest: 'En vänförfrågan',
    online: 'Online',
    friendsVsComputer: 'Dina vänner mot datorn',
    followGame: 'följ partiet →',
    gameInProgress: 'Pågående parti',
    liveGameContinues: 'Ditt liveparti fortsätter',
    gameGone:
      'Partiet kan vara slut eller äldre än tjugo minuter. Här syns bara vänners nya partier.',
    seeWhoPlays: 'Se vilka som spelar',
    readOnly: '. Bara läsning: du kan inte dra åt någon annan.',
  },

  mail: {
    verifySubject: 'Bekräfta din adress, {pseudo}',
    hello: 'Hej {pseudo}!',
    verifyCreated: 'Ditt konto är skapat: du kan spela och lära dig direkt.',
    verifyOpenLink: 'Nu återstår bara att bekräfta adressen genom att öppna länken:',
    verifyValidity:
      'Länken gäller i tjugofyra timmar. Kontot fungerar ändå, men utan bekräftelse kan adressen inte hjälpa dig att återställa ett glömt lösenord.',
    verifyNoTracking: 'Inget nyhetsbrev, ingen spårning, ingen försäljning av data.',
    verifyNotYou: 'Om du inte har registrerat dig kan du bortse från meddelandet.',
    signature: 'Le Coup Parfait – fri programvara under licensen AGPL-3.0.',
    resetSubject: 'Återställ ditt lösenord',
    resetAsked:
      'Någon har bett om att återställa lösenordet för kontot. Om det var du, öppna länken och välj ett nytt:',
    resetValidity: 'Länken gäller i en timme och fungerar bara en gång.',
    resetNotYou:
      'Om du inte har bett om något kan du bortse från meddelandet: så länge länken inte öppnas ändras inte lösenordet.',
  },

  api: {
    deleteAccountAdmin: 'Ett administratörskonto kan inte raderas härifrån.',
    deleteAccountWrongName: 'Användarnamnet stämmer inte.',
    deleteAccountWrongPassword: 'Fel lösenord.',
    unreadable: 'Oläslig begäran.',
    signInRequired: 'Inloggning krävs.',
    notFound: 'Hittades inte.',
    unavailable: 'Inte tillgängligt.',
    actionFailed: 'Åtgärden är inte möjlig.',
    saveFailed: 'Kan inte spara.',
    accountNotFound: 'Kontot hittades inte.',
    passwordTooShort: 'Lösenordet är för kort (minst 8 tecken).',
    gameNotFoundOrRated:
      'Partiet hittades inte eller är rankat: ett rankat parti kan inte raderas.',
    noMoveToAnalyse: 'Inget drag att analysera.',
    gameTooLongAnalysis: 'Partiet är för långt (högst 300 halvdrag).',
    tooManyRequests: 'För många förfrågningar. Försök igen om några minuter.',
    tooManyResends: 'För många omsändningar. Försök igen om några minuter.',
    tooManyAttempts: 'För många försök. Försök igen om några minuter.',
    tooManyInvites: 'För många inbjudningar skickade. Försök igen om några minuter.',
    noAddressOnFile: 'Ingen adress registrerad.',
    noMailYet: 'Servern skickar inte e-post än.',
    nameAndPasswordRequired: 'Användarnamn och lösenord krävs.',
    accountsDown: 'Kontotjänsten är inte tillgänglig. Du kan fortsätta spela utan konto.',
    leaderboardDown: 'Rankningen är tillfälligt otillgänglig.',
    gameNotFound: 'Partiet hittades inte.',
    notYourTurn: 'Det är inte din tur.',
    illegalMove: 'Ogiltigt drag.',
    gameFinished: 'Partiet är slut.',
    gameCorrupt: 'Partiet kan inte längre läsas: de sparade dragen är oläsliga.',
    gameChanged: 'Partiet har ändrats under tiden. Ladda om det innan du spelar.',
    friendUnknownUser: 'Ingen heter så här.',
    friendSelf: 'Svårt att bli vän med sig själv.',
    friendAlready: 'Ni har redan kontakt.',
    analysisRefused: 'Analysservern avvisade begäran.',
    analysisTimeout: 'Analysen fick slut på tid.',
    analysisUnreachable:
      'Analysservern kan inte nås. Analysen fortsätter i din webbläsare, med mindre djup.',
    verifyLinkExpired: 'Länken har gått ut. Be om en ny från din profil.',
    verifyLinkUnknown: 'Länken hör inte till något. Den kan redan ha använts.',
    providerRefused: 'Leverantören avvisade begäran.',
    notInYourList: 'Personen finns inte i din adressbok.',
    playerNotFound: 'Spelaren hittades inte.',
    dailyUnavailable: 'Dagens utmaning är inte tillgänglig.',
    noPuzzle: 'Pusslen är snart tillbaka. Försök igen om en stund.',
    pickAName: 'Välj ett användarnamn.',
    inviteMatchesNobody: 'Inbjudningslänken hör inte till någon.',
    gameNotSaved: 'Partiet sparades inte.',
    challengeGoneOrExpired: 'Utmaningen hittades inte eller har gått ut.',
    challengeNotFound: 'Utmaningen hittades inte.',
    chapterNotFound: 'Kapitlet hittades inte.',
    studyNotFound: 'Studien hittades inte.',
    requestTooLarge: 'För stor begäran.',
    invalidName: 'Ogiltigt namn: bara bokstäver, siffror, bindestreck och understreck.',
    directoryDown: 'Katalogen är inte tillgänglig.',
    gameServerDown: 'Spelservern kan inte nås.',
    pushFailed: 'Det gick inte att skicka. Kontrollera aviseringarna i telefonens inställningar.',
    notificationsUnconfigured: 'Aviseringar är inte inställda på servern.',
    deviceNotSubscribed: 'Enheten prenumererar inte.',
    gameTooLong: 'Partiet är för långt.',
    profilesDown: 'Profiltjänsten är inte tillgänglig.',
    puzzlesDown: 'Problemtjänsten är inte tillgänglig.',
    statsUnavailable: 'Statistiken är inte tillgänglig.',
    tournamentNotFound: 'Turneringen hittades inte.',
    tournamentGoneOrOver: 'Turneringen hittades inte eller är slut.',
    neuralVoiceUnavailable: 'Neural röst är inte tillgänglig.',
  },

  motifs: {
    hangingPiece: {
      name: 'Hängande pjäs',
      definition:
        'En pjäs som är angripen och inte tillräckligt försvarad: motståndaren kan ta den och vinna material.',
    },
    fork: {
      name: 'Gaffel',
      definition:
        'En enda pjäs angriper två eller fler mål samtidigt. Bara ett kan räddas, så det andra vinns.',
    },
    pin: {
      name: 'Bindning',
      definition:
        'En pjäs kan inte flytta utan att blotta en mer värdefull bakom sig. Är det kungen som står bakom får den inte flytta alls.',
    },
    skewer: {
      name: 'Spett',
      definition:
        'Motsatsen till en bindning: den värdefulla pjäsen står framför. Den måste fly och överger då den bakom.',
    },
    discoveredAttack: {
      name: 'Avdragsattack',
      definition:
        'En pjäs flyttar och öppnar linjen för en annan, som plötsligt slår mot ett mål. Två hot föds ur ett enda drag.',
    },
    doubleCheck: {
      name: 'Dubbelschack',
      definition:
        'Två pjäser schackar samtidigt. Inget mellansättande hjälper: kungen måste flytta.',
    },
    removingTheDefender: {
      name: 'Undanröja försvararen',
      definition:
        'Du slår eller jagar bort pjäsen som försvarar ett mål, och målet faller i nästa drag.',
    },
    overloadedPiece: {
      name: 'Överbelastad pjäs',
      definition:
        'En pjäs sköter ensam två försvarsuppgifter. Locka bort den från den ena så rasar den andra.',
    },
    trappedPiece: {
      name: 'Instängd pjäs',
      definition:
        'En angripen pjäs utan någon säker ruta kvar: den är förlorad, även om ingen har tagit den än.',
    },
    backRankMate: {
      name: 'Bakradsmatt',
      definition:
        'Kungen har rockerat och är instängd av sina egna bönder på bakraden. Ett torn eller en dam som når raden sätter matt.',
    },
    smotheredMate: {
      name: 'Kvävmatt',
      definition:
        'Kungen är helt omringad av sina egna pjäser; då kan bara springaren sätta matt, för bara den hoppar över dem.',
    },
    mateIn1: {
      name: 'Matt i ett drag',
      definition: 'Ett enda drag avslutar partiet.',
    },
    mateIn2: {
      name: 'Matt i två drag',
      definition: 'En forcerad matt i två drag, vad motståndaren än svarar.',
    },
    mateIn3: {
      name: 'Matt i tre drag',
      definition: 'En forcerad matt i tre drag: inget försvar håller emot.',
    },
    mateThreat: {
      name: 'Matthot',
      definition: 'Matten kommer i nästa drag om inget görs.',
    },
    sacrifice: {
      name: 'Offer',
      definition:
        'Material ges bort med avsikt för att få något annat: ett anfall, en öppen linje, en blottad kung.',
    },
    promotion: {
      name: 'Förvandling',
      definition: 'En bonde som når sista raden blir en annan pjäs, nästan alltid en dam.',
    },
    underPromotion: {
      name: 'Underförvandling',
      definition:
        'Förvandling till något annat än dam: ofta en springare för en avgörande schack, eller ett torn för att undvika patt.',
    },
    enPassant: {
      name: 'En passant',
      definition:
        'En bonde som går två steg kan slås av en motståndarbonde som om den bara gått ett, men bara i draget direkt efter.',
    },
    passedPawn: {
      name: 'Fribonde',
      definition:
        'En bonde som ingen motståndarbonde kan stoppa, varken på sin linje eller på grannlinjerna. I slutspelet är den guld värd.',
    },
    protectedPassedPawn: {
      name: 'Garderad fribonde',
      definition:
        'En fribonde som stöds av en annan bonde: motståndaren kan inte ens blockera den med kungen utan att förlora.',
    },
    isolatedPawn: {
      name: 'Isolerad bonde',
      definition:
        'En bonde utan granne på linjerna bredvid: ingen bonde kan försvara den, så en pjäs måste göra det.',
    },
    doubledPawns: {
      name: 'Dubbelbönder',
      definition:
        'Två bönder på samma linje: de står i vägen för varandra, går fram dåligt och försvarar sämre.',
    },
    backwardPawn: {
      name: 'Eftersläpande bonde',
      definition:
        'En bonde som blivit efter, som grannarna inte längre kan stödja och vars ruta framför kontrolleras av motståndaren.',
    },
    outpost: {
      name: 'Utpost',
      definition:
        'En framskjuten ruta, försvarad av en bonde, som ingen motståndarbonde kan angripa. En springare där är nästan orörbar.',
    },
    bishopPair: {
      name: 'Löparpar',
      definition:
        'Att ha båda löparna när motståndaren bara har en: de täcker alla rutor och blir fruktansvärda i en öppen ställning.',
    },
    badBishop: {
      name: 'Dålig löpare',
      definition: 'En löpare instängd av sina egna bönder, som alla står på rutor i dess färg.',
    },
    openFile: {
      name: 'Öppen linje',
      definition: 'En linje helt utan bönder: tornens motorväg in i motståndarens läger.',
    },
    semiOpenFile: {
      name: 'Halvöppen linje',
      definition: 'En linje utan egen bonde men med en motståndarbonde: ett mål att angripa.',
    },
    seventhRank: {
      name: 'Torn på sjunde raden',
      definition:
        'Ett torn på sjunde raden (andra för svart) äter bönder och stänger in kungen. Två torn där vinner ofta på egen hand.',
    },
    exposedKing: {
      name: 'Blottad kung',
      definition:
        'En kung utan bondesköld, omgiven av rutor som motståndaren kontrollerar: anfallet är på väg.',
    },
    kingSafety: {
      name: 'Kungens säkerhet',
      definition: 'En kung som rockerat, skyddad av sina bönder, långt från öppna linjer.',
    },
    development: {
      name: 'Eftersläpande utveckling',
      definition: 'Pjäser som ännu står på sina utgångsrutor. Varje öppningsdrag bör få ut en ny.',
    },
    centreControl: {
      name: 'Kontroll över centrum',
      definition:
        'De fyra centrumrutorna: den som håller dem styr partiet, för därifrån verkar pjäserna åt alla håll.',
    },
    oppositeCastling: {
      name: 'Motsatta rockader',
      definition:
        'Kungarna har rockerat åt varsitt håll: båda kan kasta fram bönder mot den andras kung utan att blotta sin egen. Partierna blir mycket skarpa.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'En löpare utvecklad till b2/g2 (eller b7/g7) bakom en framflyttad bonde, som sveper över långa diagonalen.',
    },
    opposition: {
      name: 'Opposition',
      definition:
        'I bondeslutspel står kungarna mittemot varandra med en ruta emellan. Den som inte är vid draget vinner mark, och det avgör ofta hela partiet.',
    },
    rookBehindPasser: {
      name: 'Torn bakom fribonden',
      definition:
        'Tarraschs regel: torn hör hemma bakom fribönder, dina egna för att driva på dem, motståndarens för att hålla tillbaka dem.',
    },
    wrongBishop: {
      name: 'Löpare av fel färg',
      definition:
        'Med en bonde på a- eller h-linjen och en löpare som inte kontrollerar förvandlingsrutan är slutspelet remi, även med en bonde mer.',
    },
    kingActivity: {
      name: 'Aktiv kung',
      definition:
        'I slutspelet blir kungen en anfallspjäs. Att föra den till centrum är ofta värt mer än en bonde.',
    },
    zugzwang: {
      name: 'Dragtvång',
      definition:
        'Att tvingas dra när varje drag försämrar ställningen. Att stå över skulle rädda dig, men det är inte tillåtet.',
    },
    blockade: {
      name: 'Blockad',
      definition:
        'Att ställa en pjäs precis framför motståndarens fribonde för att stoppa den. Springaren är bäst på det.',
    },
    spaceAdvantage: {
      name: 'Terrängfördel',
      definition:
        'Att kontrollera fler rutor än motståndaren: deras pjäser trampar på varandra, dina kan manövrera.',
    },
    xRayAttack: {
      name: 'Röntgenattack',
      definition:
        'En långdistanspjäs verkar genom en annan: hotet finns redan, innan linjen ens har öppnats.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Briljant',
      description: 'Ett korrekt offer: du ger material och ställningen betalar tillbaka med råge.',
    },
    great: {
      label: 'Enda draget',
      description: 'Det enda draget som höll: alla andra gav bort en del av fördelen.',
    },
    best: {
      label: 'Bästa draget',
      description: 'Motorns förstaval.',
    },
    excellent: {
      label: 'Utmärkt',
      description: 'Lika bra som det bästa, med omärklig skillnad.',
    },
    good: {
      label: 'Bra drag',
      description: 'Ett sunt drag som nästan inte kostar något.',
    },
    book: {
      label: 'Bokdrag',
      description: 'Ett drag ur öppningsteorin, spelat sedan länge.',
    },
    forced: {
      label: 'Tvingat drag',
      description: 'Det enda lagliga draget: det fanns inget val.',
    },
    inaccuracy: {
      label: 'Onoggrannhet',
      description: 'Spelbart men sämre: en del av fördelen går förlorad.',
    },
    mistake: {
      label: 'Misstag',
      description: 'Ett tydligt misstag: bedömningen ändras märkbart.',
    },
    blunder: {
      label: 'Grovt fel',
      description: 'Material förlorat eller ställningen förstörd i ett drag.',
    },
    miss: {
      label: 'Missad chans',
      description: 'En missad chans: vinst eller matt fanns inom räckhåll.',
    },
  },

  bots: {
    novice: {
      devise: 'Får jag ta den där?',
      contre:
        'Lämna material som du tar tillbaka i nästa drag: han nappar nästan varje gång. Och utveckla pjäserna medan han samlar, det är just det han glömmer.',
      lore1:
        'Seriens första skulptur, och den enda som aldrig gjorts om. Lindträet har kvar mejselspåren, öronen är för stora för halsen och allt lutar framåt. Skulptören rättade ingenting: det är ur den obalansen som blicken av att vilja vidare kommer.',
      lore2:
        'På brädet är det någon som ser en pjäs att ta och tar den. Inte av girighet, utan av tillit. Han har ännu inte lärt sig att en pjäs kan stå där med avsikt. Han är motståndaren i dina första partier och lär sig samtidigt som du.',
      name: 'Pip',
      blurb: 'Lär sig tillsammans med dig. Älskar att ta pjäser, även när han inte borde.',
    },
    prudent: {
      devise: 'Efter dig.',
      contre:
        'Ge honom inte bytena han väntar på: behåll pjäserna, ta terräng och öppna en andra front. Hans soliditet håller så länge han bara har ett ställe att försvara.',
      lore1:
        'Huggen ur ett blågrått granitblock som stått ute över vintern; mossan i fördjupningarna fick vara kvar. Järnplåtarna på halsen har aldrig kommit till nytta, för inget har nått så långt.',
      lore2:
        'Han rockerar tidigt, byter så fort det erbjuds och avstår från allt som liknar en risk. Man förlorar inte mot Bålverk på en kombination utan av utmattning, efter fyrtio drags letande efter en öppning som inte fanns.',
      name: 'Bålverk',
      blurb: 'Solid och tålmodig. Rockerar tidigt, byter gärna och tar inga risker.',
    },
    fonceur: {
      devise: 'Det ordnar sig sen.',
      contre:
        'Backa inte för de framryckande bönderna: varje bonde som gått fram kommer inte tillbaka för att försvara. Byt av hans angripare, håll centrum, och stormningen blir en rad svagheter.',
      lore1:
        'Gjuten för het, kyld för snabbt. Bronsen sprack när den stelnade och ljuset tränger fortfarande ut genom sprickorna. Skulptören behöll den misslyckade: ingen av de senare hade den rörelsen, öronen bakåt, näsborrarna vidgade, redan iväg.',
      lore2:
        'Han skjuter fram bönder mot din kung utan att fråga vad han lämnar efter sig. Det går ofta vägen, för ett snabbt anfall möter sällan ett färdigt försvar. När det inte går har han ingen ställning kvar.',
      name: 'Glöd',
      blurb: 'Anfaller först, tänker sen. Skjuter fram bönder mot din kung utan att se sig om.',
    },
    tacticien: {
      devise: 'Såg du vad du just lämnade?',
      contre:
        'En enda vana räcker: titta efter vart och ett av hans drag på vad som hänger och vad som siktar på vad. Han skapar inte sprickorna, han plockar upp dem.',
      lore1:
        'Frostad kristall, slipad i rena facetter. En enda spricka går tvärs genom halsen: den uppstod i formen, den var inte planerad, och den är det första man ser.',
      lore2:
        'Han försöker inte ställa pjäserna bättre, han väntar. En oförsvarad pjäs, två pjäser på samma diagonal, en kung som flyttat en gång för mycket: han hittar det, och före dig. Mot en sund ställning har han inget särskilt att säga; han lever på oredan.',
      name: 'Blixt',
      blurb: 'Ser kombinationer överallt. Lämna en pjäs hängande så får du ångra dig.',
    },
    positionnel: {
      devise: 'Ingen brådska.',
      contre:
        'Låt honom inte städa i lugn och ro. Ta terräng tidigt och skapa obalans medan han avslutar utvecklingen: han spelar dåligt i ställningar som inte går att ordna.',
      lore1:
        'Patinerad mässing och mörk palisander, resta efter lodlina. En kompassros är graverad på halsens sida; den pekar åt ett håll som inget i skulpturen följer. Det är ett instrument, inte en resenär.',
      lore2:
        'Han kommer inte att anfalla. Han förbättrar en pjäs, sedan en till, och tar en ruta du inte förstod meningen med. Trettio drag senare letar du efter ett drag och det finns inget.',
      name: 'Kompass',
      blurb:
        'Spelar långsamt, förbättrar pjäserna en efter en och kväver dig utan att du märker det.',
    },
    gambiteur: {
      devise: 'Ta den, du.',
      contre:
        'Du får tacka ja på ett villkor: ge tillbaka materialet så fort det börjar kosta tempon. En extra bonde är inget värd mot tre utvecklade pjäser och en öppen linje mot din kung.',
      lore1:
        'Rökfärgat harts, gjutet två gånger: konturen dubbleras, färgen skiftar en hårsmån och nacken löses upp i luften. Ingen har någonsin kunnat säga exakt var föremålet slutar, inte heller den automatiska friläggningen.',
      lore2:
        'Han erbjuder en bonde i öppningen, ibland en pjäs. Det är inte generositet: han köper öppna linjer och två tempon, och han vet vad han ska ha dem till. Att avböja är ofta rätt val. Det är sällan det man gör.',
      name: 'Hägring',
      blurb: 'Erbjuder material i öppningen för att öppna linjer. Ta emot på egen risk.',
    },
    machine: {
      devise: 'Inget att tillägga.',
      contre:
        'Det finns ingen svaghet i stilen att utnyttja, och det är hela poängen: sänk nivån om du vill vinna, behåll den högst om du vill veta var du står. Att förlora mot Orakel säger inget om dig.',
      lore1:
        'Polerad obsidian, utan ådring och utan ett enda verktygsmärke. Den enda i serien som ser rakt fram, och den enda som är helt symmetrisk: ingen vinkel är mer smickrande än någon annan.',
      lore2:
        'Inga böjelser, inga favoriter, inga dåliga dagar. Den spelar bästa draget som motorn hittar, varken mer eller mindre, och lika bra mot dig som mot vem som helst. De andra sex hölls tillbaka för att likna dig lite. Inte den här.',
      name: 'Orakel',
      blurb: 'Ingen stil, ingen nåd. Bästa draget, varje gång. Lycka till.',
    },
  },

  niveaux: {
    debutant: 'Nybörjare',
    apprenti: 'Lärling',
    club: 'Klubb',
    confirme: 'Erfaren',
    fort: 'Stark',
    expert: 'Expert',
  },

  rangs: {
    poulain: 'Föl',
    cavale: 'Springare',
    eclaireur: 'Spejare',
    francTireur: 'Friskytt',
    stratege: 'Strateg',
    maitre: 'Springarens mästare',
  },

  axes: {
    capture: {
      attire: 'ta material',
      repousse: 'låta ett slag passera',
    },
    check: {
      attire: 'ge schack',
      repousse: 'undvika schackar',
    },
    pawnPush: {
      attire: 'flytta fram bönderna',
      repousse: 'låta bönderna stå',
    },
    development: {
      attire: 'utveckla pjäserna',
      repousse: 'försumma utvecklingen',
    },
    sacrifice: {
      attire: 'offra material',
      repousse: 'avböja alla offer',
    },
    quiet: {
      attire: 'spela lugna drag',
      repousse: 'aldrig ta det lugnt',
    },
  },

  glossaire: {
    cadence: {
      name: 'Betänketid',
      definition:
        'Tiden varje spelare har. Den skrivs med två siffror: **”3 | 2” betyder 3 minuter från början, plus 2 sekunder på klockan för varje spelat drag**. En enda siffra, ”5 min”, betyder att inget kommer tillbaka: faller flaggan är partiet förlorat, även med en hel dam mer. Betänketiden avgör också partiets kategori, och varje kategori har sin egen rating: bullet under 3 minuter, blixt upp till 10, snabbschack upp till 60, klassiskt därutöver. Du utvecklas mycket fortare av att spela långsamt.',
    },
    increment: {
      name: 'Tidstillägg',
      definition:
        'Sekunderna du får tillbaka för varje drag, betänketidens andra siffra. De har ett bestämt syfte: att du inte ska förlora på tid i en vunnen ställning för att det saknas några sekunder till de självklara sista dragen. Med 2 sekunders tillägg ger ett parti på trettio drag en minut tillbaka längs vägen.',
    },
    roque: {
      name: 'Rockad',
      definition:
        'Det enda draget som flyttar två pjäser på en gång: kungen går två steg mot ett torn, som hoppar över honom. Ingen av dem får ha flyttat, rutorna emellan måste vara tomma, och kungen får inte stå i schack eller passera en angripen ruta. Kort rockad på kungsflygeln, lång på damflygeln.',
    },
    'prise-en-passant': {
      name: 'En passant',
      definition:
        'När en bonde går två steg och hamnar bredvid en motståndarbonde får den bonden slå den som om den bara gått ett. Det måste ske **omedelbart**, i nästa drag, annars är rätten förlorad. Det är regeln som nybörjare oftast glömmer.',
    },
    promotion: {
      name: 'Förvandling',
      definition:
        'En bonde som når sista raden måste bli dam, torn, löpare eller springare, efter eget val och oavsett vilka pjäser som redan slagits. Nästan alla väljer dam; springaren är det enda andra val som ibland är nyttigt, för bara den går som en dam inte kan.',
    },
    'echec-et-mat': {
      name: 'Schackmatt',
      definition:
        'Kungen är angripen och inget tillåtet drag hjälper: den kan varken fly, slå angriparen eller få något emellan. Partiet slutar genast. Det är spelets enda mål, allt annat är medel.',
    },
    pat: {
      name: 'Patt',
      definition:
        'Den som är vid draget har **inget tillåtet drag alls**, men kungen står inte i schack. Partiet är remi, oavsett skillnaden i material. Det är den klassiska besvikelsen för nybörjaren med en dam mer: patten är livlinan för den som förlorar.',
    },
    'nulle-par-repetition': {
      name: 'Remi genom upprepning',
      definition:
        'Samma ställning, med samma spelare vid draget och samma rockadrättigheter, uppstår tre gånger: partiet är remi. Ofta genom evig schack, när en sida schackar utan slut för att den annars skulle förlora.',
    },
    'regle-des-cinquante': {
      name: 'Femtiodragsregeln',
      definition:
        'Femtio drag från vardera sidan utan slag och utan bondedrag: partiet är remi. Regeln hindrar ett slutspel som ingen kan vinna från att pågå för evigt.',
    },
    'valeur-des-pieces': {
      name: 'Pjäsernas värde',
      definition:
        'Den gemensamma måttstocken: bonde 1, springare och löpare 3, torn 5, dam 9. Kungen har inget värde, för den kan inte bytas. Siffrorna är en användbar uppskattning, inte en sanning: en välplacerad springare är ofta värd mer än ett instängt torn.',
    },
    'paire-de-fous': {
      name: 'Löparpar',
      definition:
        'Att ha båda löparna när motståndaren bara har en. Varje löpare ser bara rutor av en färg; tillsammans täcker de hela brädet. Fördelen räknas till ungefär en halv bonde, mer i öppna ställningar.',
    },
    'mauvais-fou': {
      name: 'Dålig löpare',
      definition:
        'En löpare vars egna bönder står på rutor i dess färg. Den kan varken försvara dem eller komma förbi: en pjäs som kostat tre poäng och nu är värd en. I slutspelet gör en löpare av fel färg ställningar med en bonde mer till remi.',
    },
    qualite: {
      name: 'Kvalitet',
      definition:
        'Skillnaden mellan ett torn och en lätt pjäs, ungefär två bönder. ”Vinna kvalitet” är att ta ett torn mot en löpare eller springare. ”Offra kvalitet” gör man med avsikt, i utbyte mot en bättre ställning.',
    },
    'pion-passe': {
      name: 'Fribonde',
      definition:
        'En bonde som ingen motståndarbonde längre kan stoppa, varken på dess linje eller på de två bredvid. Den hotar att bli dam, så motståndaren måste vakta den. I slutspelet är det ofta den som ensam avgör.',
    },
    'pions-doubles': {
      name: 'Dubbelbönder',
      definition:
        'Två bönder av samma färg på samma linje, följden av ett slag. De kan inte försvara varandra och går fram dåligt. Bristen är verklig men sällan avgörande: den öppna linjen som följer med väger ofta upp den.',
    },
    'pion-isole': {
      name: 'Isolerad bonde',
      definition:
        'En bonde utan granne på linjerna bredvid: ingen bonde kan någonsin försvara den. En svaghet i slutspelet, men terrängen och rutorna den ger i mittspelet gör den till ett vapen för den som kan anfalla.',
    },
    ouverture: {
      name: 'Öppning',
      definition:
        'De första tio till femton dragen, där man följer tre principer snarare än räknar: ta centrum, få ut pjäserna, sätt kungen i säkerhet. Öppningar har namn eftersom de har studerats i århundraden.',
    },
    developpement: {
      name: 'Utveckling',
      definition:
        'Att föra pjäserna från utgångsrutorna till rutor där de gör nytta. En pjäs som står kvar räknas inte, även om den är på brädet. Att förlora tid i öppningen är att spela tre pjäser mot fem.',
    },
    'milieu-de-partie': {
      name: 'Mittspel',
      definition:
        'Fasen där teorin tar slut och du måste hitta planer själv. Här sker nästan all taktik, och här tjänar en nybörjare mest på att lösa problem.',
    },
    finale: {
      name: 'Slutspel',
      definition:
        'Få pjäser är kvar, och kungen är inte längre en måltavla utan en stark pjäs som går mot centrum. Mittspelets regler vänds: precision ersätter initiativ.',
    },
    transposition: {
      name: 'Dragomkastning',
      definition:
        'Att nå en känd ställning med en annan dragföljd än den vanliga. Därför känner man igen en öppning på ställningen, aldrig på dragens ordning.',
    },
    evaluation: {
      name: 'Bedömning',
      definition:
        'Betyget som motorn ger, räknat i bönder: +1.0 betyder ”vit har motsvarande en bonde mer”. Plus är bra för vit, minus för svart. ”M3” anger matt i tre drag. Under en halv bonde betyder skillnaden ingenting.',
    },
    centipion: {
      name: 'Centibonde',
      definition:
        'En hundradels bonde, motorernas inre enhet. En ”genomsnittlig förlust på 40 centibönder” betyder att varje drag i snitt kostade fyra tiondels bonde jämfört med det bästa.',
    },
    precision: {
      name: 'Precision',
      definition:
        'En procentsats som sammanfattar ett parti: hur nära de spelade dragen var de bästa. Den räknas på vinstchanser, inte på den råa bedömningen: att tappa en bonde i vunnen ställning är inte samma sak som i en jämn.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Spelarnas rating. Att slå någon starkare ger mycket, att förlora mot någon svagare kostar lika mycket. En nybörjare har omkring 400 till 800, en klubbspelare omkring 1600, en stormästare över 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'En finare version av Elo som också följer **osäkerheten** kring din nivå. Efter ett långt uppehåll rör sig ratingen snabbare: systemet vet att det känner dig sämre. Det är den som används här.',
    },
    zugzwang: {
      name: 'Dragtvång',
      definition:
        'En situation där du måste dra fast varje drag försämrar ställningen: du skulle förlora mindre på att stå över, men det förbjuder reglerna. Vanligt i slutspelet, och ofta själva mekanismen bakom vinsten.',
    },
    initiative: {
      name: 'Initiativ',
      definition:
        'Att styra partiet: tvinga motståndaren att svara på dina hot i stället för att utveckla egna. Det räknas inte i material, men förvandlas ofta till material.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Ett drag, sett som en tidsenhet. Att ”vinna ett tempo” är att själv komma framåt medan motståndaren tvingas till ett drag som inte för dem framåt, till exempel genom att angripa en pjäs medan du utvecklar en egen.',
    },
  },

  paliers: {
    regles: {
      nom: 'Ta sig igenom ett helt parti',
      promesse:
        'Du vet hur pjäserna går. Det som får dig att förlora är inte strategin än: det är en glömd regel eller ett vunnet parti du inte kan avsluta.',
      leviers: {
        'les-trois-regles': {
          titre: 'De tre reglerna alla glömmer',
          pourquoi:
            'Rockad, en passant och promovering avgör fler partier på den här nivån än allt annat tillsammans. Att tro att en passant är otillåtet kostar en bonde och övertygelsen att motståndaren fuskade.',
        },
        'mater-avec-roi': {
          titre: 'Matt med kung och torn',
          pourquoi:
            'Det slutspel man oftast når utan att kunna vinna det. Remi enligt femtiodragsregeln med så stort övertag: det händer, och tio minuter förebygger det.',
        },
        'mater-avec-la': {
          titre: 'Matt med damen utan patt',
          pourquoi:
            'Patt är den klassiska besvikelsen med en dam mer. Det finns en metod som undviker det, alltid samma.',
        },
        'combien-vaut-chaque': {
          titre: 'Vad varje pjäs är värd',
          pourquoi:
            'Att byta ett torn mot en springare ”för att det är ett byte” kostar två bönder. Skalan gissar man inte, man lär sig den en gång.',
        },
        'reconnaitre-un-mat': {
          titre: 'Känna igen matt i ett drag',
          pourquoi:
            'Innan du letar efter en plan måste du se matten när den finns där. Det går också snabbast att öva: femtio ställningar, sedan gör ögat det själv.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Sluta ge bort pjäser',
      promesse:
        'Du kan avsluta ett parti och sätta matt. Det som kostar mest poäng nu är inget subtilt: en pjäs på ett angripet fält, och partiet vänder.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Se vad som hänger',
          pourquoi:
            'På det här steget avgörs de flesta partier av en ogarderad pjäs, inte av en kombination. Det är den enda reflex som är värd flera hundra poäng.',
        },
        'la-fourchette-de': {
          titre: 'Springargaffeln',
          pourquoi:
            'Springarens drag är de som nybörjare ser sämst, och den straffar hårdast. En gaffel avgör här vart tredje parti.',
        },
        'les-quatre-mats': {
          titre: 'De fyra matter man går på',
          pourquoi:
            'Skolmatt, narrmatt, Légal, Shilling: du råkar ut för alla i dina tio första partier utan att förstå. Den som kan dem parerar utan att tänka.',
        },
        'le-mat-du': {
          titre: 'Bottenradsmatten',
          pourquoi:
            'Tre bönder framför den rockerade kungen och ett torn som når sista raden. Den vanligaste matten på alla nivåer.',
        },
        'les-trois-principes': {
          titre: 'De tre öppningsprinciperna',
          pourquoi:
            'Ingen teori: en bonde i centrum, pjäserna ut, kungen säker. Tre idéer räcker för att inte längre stå förlorad i drag tio.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Se vad motståndaren förbereder',
      promesse:
        'Du skänker inte bort pjäser längre. Det som bromsar är att du ser på dina egna drag och inte hans: dyrast är den taktik du inte såg komma.',
      leviers: {
        'le-clouage': {
          titre: 'Bindningen',
          pourquoi:
            'En pjäs framför kungen kan inte flytta, och alla får angripa den. Runt 1000 poäng är det motivet man oftast råkar ut för utan att kunna namnet.',
        },
        'l-attaque-a': {
          titre: 'Avdragsattacken',
          pourquoi:
            'Ett drag som öppnar linjen för en annan pjäs: två hot i ett. Omöjligt att parera om du aldrig sett det.',
        },
        'le-memo-avant': {
          titre: 'Checklistan före varje drag',
          pourquoi:
            'Fyra frågor, tio sekunder: vad har ändrats, vad angriper han, vad lämnar jag hängande, håller mitt drag. Det är den mätbara skillnaden mellan 1000 och 1300.',
        },
        'le-mat-en': {
          titre: 'Matt i två drag',
          pourquoi:
            'Två tvingande drag framåt. Övningen lär dig räkna, och hjälper även där det inte finns någon matt.',
        },
        'les-quatre-erreurs': {
          titre: 'De fyra klassiska öppningsfelen',
          pourquoi:
            'Damen för tidigt, samma pjäs två gånger, kantbönder, glömd rockad. Varje vana kostar ett tempo per parti.',
        },
      },
    },
    'un-plan': {
      nom: 'Spela med en plan',
      promesse:
        'Du ser taktiken på båda sidor. Problemet är ett annat: när det inte finns något att slå vet du inte vad du ska göra, och väntar på den andres misstag.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Öppna linjer',
          pourquoi:
            'Första frågan i ett lugnt mittspel: vart ska tornen? Svaret är nästan alltid detsamma och syns i bondestrukturen.',
        },
        'l-avant-poste': {
          titre: 'Utposten',
          pourquoi:
            'En springare på ett fält ingen bonde kan angripa är värd mer än ett dåligt placerat torn. Den första positionella idé som verkligen ändrar partier.',
        },
        'les-enjeux-de': {
          titre: 'Vad din öppning vill',
          pourquoi:
            'Tio drag teori hjälper inte om du i det elfte inte vet vad du söker. Planen ryms i tre meningar per öppning.',
        },
        'eliminer-le-defenseur': {
          titre: 'Undanröj försvararen',
          pourquoi:
            'Taktik i en plans tjänst: du tar bort pjäsen som håller ihop allt, och ställningen faller av sig själv.',
        },
        'la-securite-du': {
          titre: 'Båda kungarnas säkerhet',
          pourquoi:
            'Att veta när man ska angripa motståndarens kung och när ens egen är i fara. Förhastade angrepp kostar mer än missade.',
        },
      },
    },
    technique: {
      nom: 'Förvalta och hålla emot',
      promesse:
        'Du spelar med planer och låter dig inte överraskas. Det som saknas är teknik: vunna ställningar som blir remi och slutspel på känn.',
      leviers: {
        'l-opposition': {
          titre: 'Oppositionen',
          pourquoi:
            'Utan den idén vinns eller hålls inget bondeslutspel. Den lärs på en lektion och räcker hela livet.',
        },
        'la-regle-du': {
          titre: 'Kvadratregeln',
          pourquoi:
            'Att med en blick veta om kungen hinner ikapp bonden. Den ersätter en beräkning på sex drag och har aldrig fel.',
        },
        'les-finales-objectif': {
          titre: 'Slutspel med angivet mål',
          pourquoi:
            '3568 ordnade ställningar med målet angivet (vinn eller håll remi) och en dator som försvarar sig så bra det går. Stegets mest lönsamma träning.',
        },
        'le-sacrifice-qui': {
          titre: 'Offret som går att räkna',
          pourquoi:
            'Runt 1600 missas färre offer än det spelas dåliga. Övningen lär dig kontrollera innan du ger.',
        },
        'le-roi-devient': {
          titre: 'Kungen blir en pjäs',
          pourquoi:
            'I slutspelet angriper kungen. Den som fastnar här gömmer den av gammal vana och tappar tempo i varje drag.',
        },
      },
    },
    prophylaxie: {
      nom: 'Förebygga före framstöten',
      promesse:
        'Du har tekniken och planerna. Det som skiljer dig från 2200 är att spela mot den andres idéer, inte bara för dina egna, och att aldrig mer förlora ett vunnet parti.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Spett och röntgenangrepp',
          pourquoi:
            'Motiv som är dyra även på hög nivå, eftersom de verkar genom pjäser och kontrolleras dåligt i tidsnöd.',
        },
        'le-zugzwang': {
          titre: 'Dragtvång',
          pourquoi:
            'Enda vägen till vinst i många slutspel: motståndaren måste dra och varje drag gör det värre. Man förbereder det, man hittar det inte.',
        },
        'relire-ses-propres': {
          titre: 'Läsa om dina egna partier',
          pourquoi:
            'Här ger allmänna lektioner lite: det som återstår är personligt och går bara att läsa på ett ställe, i dina partier.',
        },
        'les-positions-ou': {
          titre: 'Ställningar där allt är garderat',
          pourquoi:
            'Positionsoffret och det långsiktiga angreppet: det som återstår när ingen taktik finns. Där tas poängen över 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Inte lämna något hängande',
      consigne:
        'Gå igenom dina pjäser före varje drag: vilka är angripna, och av vad. Dra inte förrän du har svaret.',
      aRegarder:
        'Varje gång kommentaren nämner en hängande pjäs, din eller motståndarens, visar sig temat.',
    },
    fourchettes: {
      nom: 'Gafflar',
      consigne:
        'Leta efter fält där en springare når två pjäser på en gång, dina eller motståndarens. Damer och bönder gör också gafflar.',
      aRegarder: 'Se efter par av pjäser på fält av samma färg, ett springardrag isär.',
    },
    clouages: {
      nom: 'Bindningar och spett',
      consigne:
        'Ställ dina tunga pjäser i linje med motståndarens, och ställ inte dina egna framför din kung eller dam.',
      aRegarder:
        'Diagonalerna och linjerna där motståndarens kung och dam står: där föds bindningarna.',
    },
    couloir: {
      nom: 'Grundraden',
      consigne:
        'Bevaka båda grundraderna: motståndarens för att ta dig in, din egen för att inte bli instängd. Tidigt ett luftfält åt kungen.',
      aRegarder: 'Fråga dig efter varje byte av tunga pjäser vem som behärskar åttonde raden.',
    },
    developpement: {
      nom: 'Få ut alla pjäser',
      consigne:
        'En bonde i centrum, sedan en ny pjäs i varje drag tills allt är ute och kungen är trygg. Ingen pjäs två gånger.',
      aRegarder:
        'Räkna dina utvecklade pjäser i drag tio. Åtta är utmärkt; vid fyra är detta temat nästa gång också.',
    },
    colonnes: {
      nom: 'Öppna linjer',
      consigne:
        'Hitta linjen utan bönder och ställ ett torn där. Sedan det andra bakom det första, och ta dig in på sjunde raden.',
      aRegarder:
        'Bondestrukturen: den öppna linjen är redan ritad där, det finns inget att räkna på.',
    },
    'avant-poste': {
      nom: 'Utposten',
      consigne:
        'Leta efter ett framskjutet fält som ingen fientlig bonde kan angripa och ställ en springare där. Den står kvar till slutet.',
      aRegarder:
        'Fälten framför motståndarens efterblivna bönder och de som strukturen har övergett för gott.',
    },
    'roi-expose': {
      nom: 'Angripa kungen',
      consigne:
        'Räkna angripare och försvarare före anfallet. Tre mot två räcker; två mot tre fungerar aldrig.',
      aRegarder: 'Bondeskyddet: så fort ett fält öppnas framför kungen är temat där.',
    },
    'pion-passe': {
      nom: 'Fribonden',
      consigne:
        'Skapa en fribonde där du har majoritet, driv fram den och ställ tornet bakom. Blockera motståndarens med en springare.',
      aRegarder:
        'Så fort damerna är borta, räkna bönderna på varje flygel: majoriteten säger var du ska spela.',
    },
    'deux-faiblesses': {
      nom: 'Principen om två svagheter',
      consigne:
        'Fixera en första svaghet och öppna sedan en andra front i andra änden. Försvaret kan inte täcka båda.',
      aRegarder:
        'Isolerade, dubblerade och efterblivna bönder på båda sidor: det är svagheterna man fixerar.',
    },
  },

  positions: {
    roque: {
      legende:
        'Vit rockerar kort: kungen går från e1 till g1, och tornet på h1 hoppar över till f1. Ett drag, två pjäser.',
    },
    'prise-en-passant': {
      legende:
        'Den svarta bonden har just gått två steg för att smita förbi den vita. Den vita slår den ändå och ställer sig på rutan som hoppades över, som om den bara gått ett.',
    },
    promotion: {
      legende:
        'Bonden når sista raden och förvandlas. Nästan alltid till dam, men valet är fritt, och ibland är det bara springaren som vinner.',
    },
    'echec-et-mat': {
      legende:
        'Bakradsmatt: den svarta kungen är instängd av sina egna bönder, tornet når åttonde raden, och det finns ingen flykt, ingen blockering och inget slag.',
    },
    pat: {
      legende:
        'Svart är vid draget och har inget tillåtet drag alls, men kungen står inte i schack. Partiet är remi: det är den vita damen som berövat sig själv vinsten.',
    },
    'pion-passe': {
      legende:
        'Ingen svart bonde kan stoppa den längre: varken framför den eller på linjerna bredvid. Vägen till förvandling är fri, och det är det som gör den värdefull i slutspelet.',
    },
    'pions-doubles': {
      legende:
        'Två bönder på samma linje: den bakre kommer aldrig att skydda den främre, och de går fram efter varandra. Det vanliga priset för ett slag mot centrum.',
    },
    'pion-isole': {
      legende:
        'Ingen egen bonde på linjerna bredvid: ingen kan någonsin försvara den. En pjäs måste göra det, och en pjäs som är upptagen med försvar gör inget annat.',
    },
    'mauvais-fou': {
      legende:
        'Löparen går på de ljusa rutorna, och dess egna bönder står på de ljusa rutorna framför den. Den tittar ut genom sitt eget galler: halva brädet är stängt av den egna sidan.',
    },
    zugzwang: {
      legende:
        'Svart förlorar inte på ställningen utan på skyldigheten att dra: vilket kungsdrag som helst släpper förbi den vita bonden. Att få stå över hade räddat dem.',
    },
    'paire-de-fous': {
      legende:
        'En löpare på de ljusa rutorna, en på de mörka: tillsammans undgår dem ingen ruta. Det är det som är värt mer än löpare och springare i en öppen ställning.',
    },
    fork: {
      legende:
        'En pjäs, två mål samtidigt: springaren schackar kungen och angriper tornet. Kungen måste svara, och tornet faller i nästa drag.',
    },
    pin: {
      legende:
        'Springaren kan inte röra sig längre: den skulle blotta sin egen kung. Den står kvar oförsvarad, och du kan angripa den i lugn och ro.',
    },
    skewer: {
      legende:
        'Den omvända bindningen: den värdefulla pjäsen står framför, måste gå ur schacken, och det den skyddade bakom sig blir taget.',
    },
    discoveredAttack: {
      legende:
        'Springaren kliver åt sidan och öppnar för tornet, som schackar. Samtidigt angriper den damen: schacken måste besvaras, och ingen kan rädda damen.',
    },
    doubleCheck: {
      legende:
        'Två pjäser schackar samtidigt. Inget slag och inget mellansättande svarar på båda: kungen måste flytta, kosta vad det kosta vill.',
    },
    smotheredMate: {
      legende:
        'Kungen är instängd av sina egna pjäser, och springaren, den enda som hoppar, kommer och sätter matt i hörnet. Inget kan ta springaren.',
    },
    backRankMate: {
      legende:
        'De tre bönderna har aldrig flyttat och kungen har ingen lucka: tornet når raden och partiet är slut. Det är den vanligaste matten mellan nybörjare.',
    },
    mateIn1: {
      legende:
        'Ett drag, sedan är det slut. Att leta efter matt i ett drag är övningen som snabbast lär dig se rutorna som motståndarens kung inte har.',
    },
    removingTheDefender: {
      legende:
        'Det svarta tornet höll bakraden: du byter av det, springaren slår tillbaka bort från den viktiga rutan, och det andra tornet går in. Man jagar inte målet utan det som vaktar målet.',
    },
    hangingPiece: {
      legende:
        'Springaren angrips av löparen och ingen försvarar den: den tas gratis. Det är det första mönstret att leta efter, varje drag, på båda sidor.',
    },
    xRayAttack: {
      legende:
        'De två tornen ser på varandra längs linjen: allt som kommer emellan angrips från två håll, och angreppet ”går igenom” pjäsen.',
    },
    underPromotion: {
      legende:
        'Förvandling till springare i stället för dam: här är det bara springaren som schackar. Ovanligt, men det är just för sådana fall som regeln lämnar valet fritt.',
    },
    opposition: {
      legende:
        'Kungarna står mittemot varandra med en ruta emellan, och svart är vid draget: svart måste vika undan och den vita kungen går fram. Oppositionen tillhör den som inte är vid draget.',
    },
    fianchetto: {
      legende:
        'Löparen tar plats på långa diagonalen, bakom sin bonde som gått ett steg. Där håller den brädets längsta linje och vaktar den rockerade kungen bredvid.',
    },
    outpost: {
      legende:
        'En springare i motståndarens läger, skyddad av en bonde, som ingen bonde kan jaga bort. Där är den värd mycket mer än ett illa placerat torn.',
    },
    openFile: {
      legende:
        'Ingen bonde kvar på linjen: tornet ser från ena änden till den andra. Där hör torn hemma, och det är ofta vägen in i motståndarens läger.',
    },
    seventhRank: {
      legende:
        'Tornet tar plats på motståndarböndernas rad: det angriper alla på en gång och stänger in kungen på bakraden. Ett torn på sjunde är ofta värt en bonde.',
    },
    protectedPassedPawn: {
      legende:
        'En fribonde försvarad av en annan bonde: motståndarens kung kan varken ta den eller lämna den. Det är den mest avgörande fördelen i bondeslutspel.',
    },
    rookBehindPasser: {
      legende:
        'Tornet skjuter på sin bonde bakifrån: det får längre räckvidd ju längre bonden går, medan motståndarens torn tappar sin. Tarraschs regel, och den gäller.',
    },
    backwardPawn: {
      legende:
        'Bonden på c3 har blivit efter sina grannar och kan inte gå fram utan att förloras: ingen egen bonde kommer någonsin att försvara den. Rutan framför den är en bortskänkt utpost.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Schackmatt',
      texte:
        'Kungen är angripen och inget tillåtet drag hjälper: den kan varken fly, slå angriparen eller få något emellan. Partiet slutar genast.',
      terme: 'Schackmatt',
    },
    stalemate: {
      titre: 'Patt',
      texte:
        'Den som är vid draget har **inget tillåtet drag alls**, men kungen står inte i schack: partiet är remi, oavsett skillnaden i material. I din statistik är det raden att hålla ögonen på: en patt är nästan alltid en vinst som gled undan på slutet, för att motståndarens kung inte fick någon ruta.',
      terme: 'Patt',
    },
    resigned: {
      titre: 'Uppgivet',
      texte:
        'En spelare insåg att partiet var förlorat och slutade före matten. Bland erfarna är det vanligaste avslutet: när ställningen är hopplös lär de sista tjugo dragen ingen något. **Att ge upp för tidigt är däremot en dyr vana**: många ”förlorade” ställningar räddas än mot någon på din egen nivå.',
    },
    timeout: {
      titre: 'Tiden ute',
      texte:
        'Flaggan har fallit. Partiet är förlorat även med en hel dam mer, såvida inte motståndaren saknar material för matt; då är det remi. **Många tidsförluster i samma kolumn betyder en för kort betänketid för ditt sätt att spela**, inte brist på snabbhet: man vinner inte tid genom att spela fortare utan genom att tveka mindre.',
      terme: 'Betänketid',
    },
    draw: {
      titre: 'Remi',
      texte:
        'Ingen vinner: överenskommelse, samma ställning tre gånger, femtio drag utan slag och bondedrag, eller för lite material för matt. Båda får en halv poäng.',
      terme: 'Remi genom upprepning',
    },
    abandoned: {
      titre: 'Motståndaren lämnade',
      texte:
        'En spelare lämnade partiet utan att avsluta det och väntetiden tog slut. Resultatet följer ställningen och reglerna: **det är alltså inte alltid en vinst**, och därför räknar raden partier och vinster var för sig.',
    },
    aborted: {
      titre: 'Avbrutet',
      texte:
        'Partiet slutade innan det börjat på riktigt, med för få drag för att räknas. Det påverkar varken rating eller resultat och finns här bara för ordningens skull.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Under 30 sekunder för hela partiet. Mer fingerfärdighet än schack: man spelar på bekanta mönster och med handen, aldrig genom att räkna.',
      terme: 'Betänketid',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Under 3 minuter per spelare. Man räknar inte längre, man känner igen: betänketiden som belönar problemträning mest och är sämst för att lära sig en öppning.',
      terme: 'Betänketid',
    },
    blitz: {
      titre: 'Blixtschack',
      texte:
        'Från 3 till 10 minuter per spelare. Tillräckligt för en plan, för lite för att kontrollera den. Den mest spelade betänketiden på nätet, och den där klyftan mellan vad du kan och vad du spelar är störst.',
      terme: 'Betänketid',
    },
    rapid: {
      titre: 'Snabbschack',
      texte:
        'Från 10 till 60 minuter per spelare. Den första betänketiden där du hinner räkna en variant till slutet. **Det är här du blir bättre snabbast**: ett parti rymmer fler genomtänkta beslut än tio bulletpartier.',
      terme: 'Betänketid',
    },
    classical: {
      titre: 'Klassiskt',
      texte:
        'Mer än en timme per spelare. Betänketiden för turneringar vid brädet: få partier, men vart och ett analyseras efteråt variant för variant.',
      terme: 'Betänketid',
    },
    correspondence: {
      titre: 'Korrespondensschack',
      texte:
        'Från en till fjorton dagar per drag. Du spelar mellan andra saker och får flytta runt pjäserna för att titta: formatet som lär ut slutspel bäst.',
      terme: 'Betänketid',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Avskalat och modernt.',
    },
    'pieces-rhos': {
      note: 'Platta färger, fri egendom.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Vad ändrade motståndarens senaste drag?',
      comment:
        'En ledig ruta, en öppen linje, en pjäs som nu angriper något den inte angrep förut. Ett drag gör alltid något, även ett dåligt.',
    },
    'qu-est-ce-qu': {
      question: 'Vad angriper motståndaren?',
      comment:
        'Gå igenom dina pjäser: vilka är hotade, vilka är garderade och av vad. En pjäs som är hotad två gånger och garderad en är förlorad.',
    },
    'qu-est-ce-que-mon': {
      question: 'Vad lämnar mitt drag ogarderat?',
      comment:
        'Pjäsen du flyttar garderar inte längre det den garderade, och dess nya ruta kan vara angripen. Under 1200 är det felet som kostar flest poäng.',
    },
    's-il-joue-le': {
      question: 'Håller det mot det otrevligaste draget?',
      comment:
        'Ett enda drag att granska: det mest aggressiva som finns. En schack, ett slag, ett matthot. Håller det mot det, så håller det.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Ta centrum med en bonde.',
      pourquoi:
        'En bonde i centrum tar terräng, öppnar linjer för dina pjäser och ger dem dubbelt så många rutor som vid brädets kant.',
      sauf: 'Öppningarna som kontrollerar centrum på avstånd, som kungsindiskt och sicilianskt, ger bort det med flit för att sedan slå till mot det.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Få ut springarna före löparna.',
      pourquoi:
        'I de flesta öppningar har en springare bara en bra ruta, en löpare tre eller fyra. Spela först det du vet och spara valet till senare.',
      sauf: 'Systemen där löparen går ut först är byggda just för det: London, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Flytta inte samma pjäs två gånger utan skäl.',
      pourquoi:
        'Varje förlorat drag är ett bortskänkt drag. Åtta pjäser på åtta drag är att nå mittspelet med hela armén.',
      sauf: 'Om motståndarens drag angriper pjäsen och reträtt är det minst dåliga, backa.',
    },
    'roque-tot-et-du': {
      regle: 'Rockera tidigt, och åt rätt håll.',
      pourquoi:
        'En kung i centrum är målet för varje linje som öppnas. Rockaden sätter kungen i säkerhet och tornet i arbete på ett enda drag.',
      sauf: 'När motståndaren redan har rockerat åt andra hållet och bonderacet är igång kan kungen stå kvar i centrum för att inte bli en måltavla.',
    },
    'ne-sors-pas-la': {
      regle: 'Ta inte ut damen för tidigt.',
      pourquoi:
        'Hon är värd nio poäng: allt som angriper henne vinner ett tempo. En dam som går ut i drag tre ägnar de tio följande åt att fly.',
      sauf: 'Några öppningar tar ut henne direkt och räknar med det, som skandinaviskt, där hon slår sig ner på a5 med en plan.',
    },
    'ne-pousse-pas-les': {
      regle: 'Skjut inte fram kantbönderna innan du har utvecklat.',
      pourquoi:
        'En bonde som går fram kommer inte tillbaka, och den lämnar rutor efter sig som ingen längre kan försvara.',
      sauf: 'En klar vinst i tid eller terräng är värd draget: h3 mot en bindning, a4 för att stoppa motståndarens expansion.',
    },
    'connecte-tes-tours': {
      regle: 'Koppla ihop tornen.',
      pourquoi:
        'När inget står mellan dem är utvecklingen klar: signalen att du kan börja spela för vinst.',
      sauf: 'Nästan inget. Det är listans mest pålitliga princip.',
    },
    'ne-cherche-pas-le': {
      regle: 'Jaga inte matt i fyra drag.',
      pourquoi:
        'Skolmatten och dess släktingar förlorar mot alla som kan dem, och du hamnar tre tempon efter i utvecklingen.',
      sauf: 'Du måste ändå kunna dem för att avvärja dem: därför finns kapitlet ”Matter i öppningen”.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Förbättra din sämsta pjäs.',
      pourquoi:
        'När ingen plan syns ger frågan ”vilken av mina pjäser gör minst nytta?” dig alltid en.',
      sauf: 'Finns det taktik går den först: ingen plan väger upp en pjäs som kunde ha vunnits.',
    },
    'les-tours-vont-sur': {
      regle: 'Torn hör hemma på öppna linjer.',
      pourquoi:
        'Ett torn är värt sina fem poäng bara om det ser långt. På en stängd linje stirrar det på sin egen bonde.',
      sauf: 'En halvöppen linje med en svag motståndarbonde är bättre än en öppen linje som inte leder någonstans.',
    },
    'attaque-du-cote-ou': {
      regle: 'Angrip på den sida där du har mest utrymme.',
      pourquoi:
        'Utrymme räknas i framskjutna bönder. Att angripa där det är trångt är att gå med två pjäser mot fyra.',
      sauf: 'En blottad motståndarkung motiverar angrepp var som helst, även en mot tre.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Säkra centrum innan du angriper på en flygel.',
      pourquoi:
        'Ett flygelangrepp vederläggs av ett drag i centrum: linjerna öppnas där din kung står, och angreppet hinner inte fram.',
      sauf: 'Vid rockad åt olika håll är kapplöpningen igång, och då ersätter temporäkningen principen.',
    },
    'n-echange-pas-sans': {
      regle: 'Byt inte utan att veta vad som blir kvar.',
      pourquoi:
        'Varje byte förenklar, och förenkling gynnar den som har mer material. Är det motståndaren så får du betala.',
      sauf: 'Att byta bort pjäsen som angriper din kung är nästan alltid bra, även när du står sämre.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Två svagheter är bättre än en.',
      pourquoi:
        'En ställning faller nästan aldrig på en enda svag punkt: skapa en till i andra änden, så hinner försvaret inte med båda.',
      sauf: 'Räcker den första svagheten för att vinna material nu, leta inte efter den andra.',
    },
    'regarde-le-coup-le': {
      regle: 'Se på motståndarens elakaste drag innan du spelar.',
      pourquoi:
        'Kortversionen av checklistan. Att granska ett enda drag, det mest aggressiva, utesluter nästan alla bortsättningar.',
      sauf: 'Inget. Den här principen har inga undantag.',
    },
    'quand-tu-as-gagne': {
      regle: 'Förenkla när du har vunnit material.',
      pourquoi:
        'En extra pjäs på ett tomt bräde avgör partiet; samma pjäs i en komplicerad ställning går förlorad på ett drag.',
      sauf: 'Förenkla inte till ett slutspel som är remi av naturen: löpare av fel färg, isolerad bonde på a- eller h-linjen.',
    },
    'active-ton-roi': {
      regle: 'Aktivera kungen.',
      pourquoi:
        'Utan damer blir kungen en stark och fri pjäs. Den som låter honom stå kvar spelar med en pjäs mindre.',
      sauf: 'Så länge damerna eller två torn var finns kvar är kungen en måltavla.',
    },
    'la-tour-se-place': {
      regle: 'Tornet hör hemma bakom fribonden.',
      pourquoi:
        'Bakifrån får tornet mer utrymme när bonden går fram, vare sig den är din eller motståndarens. Framifrån trängs det tillbaka.',
      sauf: 'På sjunde raden är ett torn som äter bönder ofta bättre än regeln.',
    },
    'cree-un-pion-passe': {
      regle: 'Skapa en fribonde på den sida där du har majoritet.',
      pourquoi:
        'Två bönder mot en ger med tvång en fribonde. Det är slutspelets mest mekaniska plan.',
      sauf: 'Ligger din majoritet på motståndarkungens sida ger den bara en fribonde som han stoppar direkt.',
    },
    'prends-l-opposition': {
      regle: 'Ta oppositionen.',
      pourquoi:
        'I bondeslutspel vinner den som tvingar den andra att vika undan. Oppositionen låter dig veta det i förväg.',
      sauf: 'Ställningar med många bönder avgörs först genom att räkna tempon; oppositionen avgör bara de enkla fallen.',
    },
    'compte-avant-de-courir': {
      regle: 'Räkna innan du springer.',
      pourquoi:
        'Kvadratregeln, eller enkel räkning: på fem sekunder vet du om kungen hinner ifatt bonden. Det är säkrare än all intuition.',
      sauf: 'Bönder som står i vägen för varandra förstör kvadraten: då måste du räkna på riktigt.',
    },
    'ne-te-precipite-pas': {
      regle: 'Ha inte bråttom.',
      pourquoi:
        'Ett vunnet slutspel vinns genom att förbättra ställningen drag för drag. Brådska är den främsta orsaken till remi i vunna ställningar.',
      sauf: 'Femtiodragsregeln finns: om inget händer måste en bonde förr eller senare skjutas fram.',
    },
    'cherche-le-pat-quand': {
      regle: 'Leta efter patt när du förlorar.',
      pourquoi:
        'Det är livlinan för den som ligger under, och den fungerar bäst när motståndaren tror sig ha vunnit.',
      sauf: 'Spela inte på patt om ställningen fortfarande går att hålla: en trolig remi byter man inte mot en mirakulös.',
    },
    'echange-les-pieces-pas': {
      regle: 'Byt pjäser, inte bönder.',
      pourquoi:
        'Med en extra bonde för varje pjäsbyte dig närmare vinsten, medan varje bondebyte för dig längre bort.',
      sauf: 'Precis tvärtom när du har en bonde mindre: byt bönder och behåll pjäserna.',
    },
    'un-cavalier-veut-un': {
      regle: 'En springare vill ha en utpost.',
      pourquoi:
        'En framskjuten ruta som ingen bonde kan angripa och som din egen försvarar: springaren som slår sig ner där går inte därifrån.',
      sauf: 'En utpost som inte ser något viktigt är bara en vacker ruta.',
    },
    'un-fou-veut-des': {
      regle: 'En löpare vill ha öppna diagonaler.',
      pourquoi:
        'Att ställa den kostar inget, att öppna vägen kostar allt: man flyttar bönderna, inte löparen.',
      sauf: 'En löpare kan stå bakom sina bönder och stötta dem tills ställningen öppnas.',
    },
    'la-paire-de-fous': {
      regle: 'Löparparet gillar öppna ställningar.',
      pourquoi:
        'Tillsammans täcker de båda färgerna: fördelen är ungefär en halv bonde, och ju öppnare ställning, desto mer.',
      sauf: 'I en låst ställning är en bra springare värd mer än två löpare som inte ser något.',
    },
    'ne-cree-pas-de': {
      regle: 'Skapa inga bondesvagheter utan kompensation.',
      pourquoi:
        'En isolerad, dubblerad eller eftersläpande bonde är en ständig måltavla: den rör sig inte längre och måste vaktas.',
      sauf: 'Den isolerade bonden ger terräng och rutor i mittspelet. Den är en slutspelsbrist som betalas med aktivitet.',
    },
    'les-cases-faibles-se': {
      regle: 'Svaga rutor ska tas, inte ångras.',
      pourquoi:
        'En ruta som ingen motståndarbonde längre försvarar ska besättas med en pjäs, inte beundras.',
      sauf: 'Att besätta en svag ruta med din enda aktiva pjäs kan göra även den passiv.',
    },
    'empeche-avant-de-faire': {
      regle: 'Förebygg innan du går framåt.',
      pourquoi:
        'Profylax: att se vad motståndaren vill och göra det omöjligt. Det är den förmågan som skiljer 1900 från 2200.',
      sauf: 'Den som bara förebygger får inget gjort. Du behöver en egen plan också.',
    },
    'le-pion-passe-protege': {
      regle: 'En skyddad fribonde är en varaktig fördel.',
      pourquoi:
        'Den kan inte tas, den måste vaktas, och den binder en motståndarpjäs resten av partiet.',
      sauf: 'Ensam vinner den inget: du behöver en andra svaghet på ett annat ställe.',
    },
    'une-colonne-se-prend': {
      regle: 'En linje tas med två torn.',
      pourquoi:
        'Det första tornet besätter, det andra dubblerar. Så blir en öppen linje ett intrång på sjunde raden.',
      sauf: 'Om motståndaren kontrollerar ingångsrutan ger dubbleringen inget förrän du har utmanat den.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Bönder går inte baklänges.',
      pourquoi:
        'Varje framstöt är slutgiltig. Därför berättar bondestrukturen mer om resten av partiet än pjäsernas placering.',
      sauf: 'Inget. Det är en spelregel, inte en princip.',
    },
    'bloque-le-pion-passe': {
      regle: 'Blockera motståndarens fribonde, helst med en springare.',
      pourquoi:
        'En blockerad bonde blir inte dam, och springaren som blockerar behåller hela sin aktivitet, till skillnad från ett torn.',
      sauf: 'Kan du vinna den i stället för att blockera, vinn den.',
    },
    'un-roi-expose-change': {
      regle: 'En blottad kung ändrar alla kalkyler.',
      pourquoi:
        'Mot en kung utan skydd räknas materialet mindre än antalet pjäser som siktar på honom. Det är enda läget där man offrar på känsla.',
      sauf: 'En blottad men väl försvarad kung klarar sig utmärkt: räkna angripare och försvarare innan du ger bort något.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Rockad åt olika håll kräver bönder, inte pjäser.',
      pourquoi:
        'När båda angriper på sin egen flygel går bönderna fram utan att försvaga din egen kung. Den snabbaste vinner.',
      sauf: 'Är deras angrepp snabbare än ditt måste du försvara dig, och det räknas drag för drag.',
    },
    'echange-le-fou-qui': {
      regle: 'Byt bort löparen som försvarar den rutfärg du angriper.',
      pourquoi:
        'Tar du bort försvararen av de mörka rutorna runt kungen blir alla dina pjäser på mörka rutor plötsligt användbara.',
      sauf: 'Inte om det kostar två tempon och angreppet är en kapplöpning.',
    },
    'quand-tu-ne-sais': {
      regle: 'När du inte vet vad du ska göra, titta på bönderna.',
      pourquoi:
        'Strukturen säger var du ska angripa, på vilken sida utrymmet finns och vilket slutspel som väntar. Den svarar när inget annat gör det.',
      sauf: 'Inget. Det är reservprincipen, och den finns just för när de andra tystnar.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Italienskt parti',
      alias: 'italienskt parti, italienskt, italiensk, giuoco piano',
      idee: 'Den mest direkta utveckling som finns: bonde i centrum, springare, löpare, och löparen ser på f7, den svagaste rutan så länge den svarta kungen inte har rockerat.',
      structure:
        'Bönderna e4 mot e5, ett symmetriskt centrum som är stängt tills någon spelar d4 eller d5. Allt avgörs när det centrumet öppnas.',
      planBlancs:
        'Rockera, sedan c3 och d4 för att bygga ett stort bondecentrum. Går det inte, den långsamma varianten: d3, Sbd2, Sf1-g3 och ett bondeangrepp på kungsflygeln.',
      planNoirs:
        'Samma sak spegelvänt, c6 och d5, eller ...Sf6 mot tvåspringarspelet, som är skarpare.',
      piege:
        'Spela aldrig Dh5 i hopp om skolmatt: svart försvarar sig medan de utvecklar, och du lägger tre drag på att få hem damen.',
    },
    espagnole: {
      nom: 'Spanskt parti',
      alias: 'spanskt parti, spanskt, spansk, ruy lopez',
      idee: 'Angrip försvararen i stället för bonden: löparen på b5 tar inte e5, den oskadliggör springaren som vaktar den.',
      structure:
        'Centrum e4 mot e5, som vit ofta stänger igen med d3 och c3. Partierna går länge utan ett enda bondebyte.',
      planBlancs:
        'c3, d3, Sbd2, sedan springarmanövern till f1 och g3 eller e3. Man grupperar om långsamt och angriper sedan på kungsflygeln.',
      planNoirs:
        'a6 för att jaga löparen, sedan d6, Le7, 0-0 och framstöten ...b5 som tar terräng på damflygeln.',
      piege:
        'Noaks ark: efter a6, b5 och c4 stänger de svarta bönderna in den vita löparen på b3 och vinner den rakt av.',
    },
    'deux-cavaliers': {
      nom: 'Tvåspringarspelet',
      alias: 'tvåspringarspelet, tvåspringarspel, fegatello',
      idee: 'Svart struntar i hotet mot f7 och utvecklar. Det är en satsning på beräkning: ställningen blir skarp direkt.',
      structure:
        'Ett centrum som öppnas så fort d4 eller d5 kommer. I de tio första dragen betyder bönder mindre än tid.',
      planBlancs:
        'Sg5 för att slå mot f7 genast, eller det lugna d4. Det första leder till Fegatello, det andra till ett vanligt parti.',
      planNoirs:
        'Efter Sg5 är svaret d5, och framför allt ska du inte slå tillbaka på d5 med springaren.',
      piege:
        'Fegatello: 4.Sg5 d5 5.exd5 Sxd5 förlorar mot 6.Sxf7 Kxf7 7.Df3+. Rätt drag är 5…Sa5, som jagar löparen och behåller allt.',
    },
    ecossaise: {
      nom: 'Skotskt parti',
      alias: 'skotskt parti, skotskt, skotsk',
      idee: 'Öppna centrum i tredje draget, innan svart har hunnit installera sig. Inget att lära utantill: pjäserna går till självklara rutor.',
      structure:
        'Centrum öppnas genast. En vit och en svart bonde byts på d4, och två läger med fria pjäser återstår.',
      planBlancs:
        'Slå tillbaka på d4 med springaren, utveckla sedan snabbt och besätt de öppna linjerna. Ställningarna är enkla och fällorna få.',
      planNoirs:
        '...Lc5 eller ...Sf6 för att angripa springaren på d4 och få samma fria utveckling.',
      piege:
        'Efter 4…Lc5, spela inte Sxc6 på ren reflex: svart slår tillbaka med dxc6 och löparen på c5 blir mycket stark på diagonalen.',
    },
    'gambit-roi': {
      nom: 'Kungsgambit',
      alias: 'kungsgambit, kungsgambiten',
      idee: 'Ge en bonde för att ta hela centrum och öppna f-linjen mot den svarta kungen. Den mest romantiska öppningen och den mest riskabla.',
      structure:
        'Öppen f-linje för vit, en extra bonde för svart, och diagonalen e1-h4 farligt blottad.',
      planBlancs: 'Sf3, d4, Lc4 och angrepp längs f-linjen innan svart säkrar sin extra bonde.',
      planNoirs:
        'Ge tillbaka bonden i rätt ögonblick och sikta på den vita kungen: rutan g3 och diagonalen mot e1 är de svaga punkterna.',
      piege:
        'Efter 2.f4 exf4, spela inte 3.Sf3 g5 4.h4 utan att veta vart ditt torn ska: h-linjen öppnas åt båda håll.',
    },
    petroff: {
      nom: 'Ryskt parti',
      alias: 'ryskt parti, petrovs försvar, petrov',
      idee: 'Svara på ett angrepp med ett symmetriskt angrepp. Den mest solida öppningen mot 1.e4, och den som ger flest remier.',
      structure:
        'Ofta byts centrumbönderna och ställningen blir nästan symmetrisk, där minsta fördel spelas ut på en enda linje.',
      planBlancs:
        'Sxe5 och sedan d4, eller det lugna Sc3. Fördelen är minimal och tar lång tid att arbeta med.',
      planNoirs:
        'Efter 3.Sxe5, spela d6 för att jaga springaren innan du tar på e4. Aldrig 3…Sxe4 direkt.',
      piege:
        '3.Sxe5 Sxe4 förlorar material på 4.De2: den svarta springaren är angripen och e-linjen vänds mot den.',
    },
    philidor: {
      nom: 'Philidors försvar',
      alias: 'philidors försvar, philidor',
      idee: 'Håll e5 med en bonde i stället för en pjäs. Solitt och medvetet passivt: senare behövs en aktiv plan.',
      structure:
        'Svarta bönder på e5 och d6 stänger in löparen på f8. Vit har mer terräng utan att betala något.',
      planBlancs:
        'd4 för att öppna, Sc3, Lc4, och utnyttja terrängen medan svart ordnar med sin löpare.',
      planNoirs:
        'Sf6, Le7, 0-0, sök sedan ...c6 och ...d5 för att bryta dig fri. Utan den framstöten förblir ställningen trång.',
      piege:
        'Légals matt: efter 3…d6 4.Lc4 Lg4 5.h3 Lh5 tillåter slaget på springaren på f3 matt i tre. Bind inte en springare du inte kan hålla.',
    },
    sicilienne: {
      nom: 'Sicilianskt försvar',
      alias: 'sicilianskt försvar, sicilianskt, siciliansk, sicilianskan',
      idee: 'Säg nej till symmetrin redan i första draget. Svart byter en flygelbonde mot en centrumbonde och får c-linjen.',
      structure:
        'Efter bytet på d4 har vit en bonde på e4 och d-linjen, svart en öppen c-linje och majoritet i centrum.',
      planBlancs:
        'Angrip på kungsflygeln: f4, g4, och ofta lång rockad för att skicka fram bönderna. Kapplöpningen är öppningens tema.',
      planNoirs:
        'C-linjen mot den vita kungen, framstöten ...b5 och en springare på c4 eller d4. Räkna tempona innan du försvarar dig.',
      piege:
        'Ta inte bonden på b2 med damen utan att räkna: hon fångas ofta, och vit får angreppet för en bonde.',
    },
    najdorf: {
      nom: 'Siciliansk Najdorf',
      alias: 'najdorf',
      idee: 'Draget a6 före allt annat: det tar ifrån de vita pjäserna rutan b5 och förbereder ...b5 och ...e5 utan eftergifter.',
      structure:
        'Öppet centrum, svarta bönder på d6 och e6 eller e5, och ett bestående hål på d5 som vit siktar på.',
      planBlancs:
        'Le3, f3, Dd2, lång rockad, sedan g4 och h4. Eller det klassiska Lg5, som angriper genast.',
      planNoirs:
        '...e5 eller ...e6, ...b5 och motangreppet längs c-linjen. Rutan d5 försvaras med pjäser, inte med bönder.',
      piege:
        'Engelska angreppet kommer fort: låter du g4 och h4 komma utan att göra något faller din rockerade kung på tio drag.',
    },
    francaise: {
      nom: 'Franskt försvar',
      alias: 'franskt försvar, franskt, fransk, franskan',
      idee: 'Förbered ...d5 för att slå mot e4 i nästa drag, med en känd nackdel: löparen på c8 förblir instängd länge.',
      structure:
        'Bondekedjan e6-d5 mot e4-d4, ofta låst efter e5. Vit har terräng på kungsflygeln, svart har c-linjen och basen d4 att angripa.',
      planBlancs: 'e5 för att stänga, angrip sedan kungen: f4, Sf3 och pjäserna mot h5 och g5.',
      planNoirs:
        'Slå mot kedjans bas med ...c5, och hitta en ruta åt löparen på c8: b7 efter ...b6, eller a6.',
      piege:
        'Efter 2.d4 d5 3.Sc3 Sf6 4.e5, lämna inte springaren på f6 utan ruta: den hamnar på d7 och svarts spel kvävs.',
    },
    'caro-kann': {
      nom: 'Caro-Kann',
      alias: 'caro-kann, caro kann, caro-kanns försvar',
      idee: 'Franskan utan dess brist: du förbereder ...d5 med c6-bonden i stället för e6, och löparen på c8 behåller sin diagonal.',
      structure:
        'Ofta en svart bonde på d5 som byts mot e4, en sund struktur och inga svagheter. Slutspelen är bra för svart.',
      planBlancs:
        'Avancemang betyder e5 och framstöten c4; avbyte betyder exd5 och kamp om terrängen. Spela snabbt i båda fallen, så att svart inte hinner befästa sig.',
      planNoirs:
        'Få ut löparen på c8 till f5 eller g4 innan du spelar e6, utveckla rent och sikta på slutspelet.',
      piege:
        'Efter 2.d4 d5 3.exd5 cxd5 4.Ld3, svara inte Lg4: löparen jagas av f3 och du förlorar det tempo du nyss vann.',
    },
    scandinave: {
      nom: 'Skandinaviskt',
      alias: 'skandinaviskt, skandinaviskt försvar, skandinavisk',
      idee: 'Byt centrumbonden direkt, till priset av en tidig damutflykt som du accepterar. Det enklaste försvaret att lära sig mot 1.e4.',
      structure:
        'En vit bonde på d4, ingen svart bonde i centrum och en aktiv svart dam på a5 eller d6.',
      planBlancs:
        'Sc3 för att vinna ett tempo på damen, sedan d4, Sf3, Lc4 och rockad: snabbare utveckling är hela fördelen.',
      planNoirs:
        'Damen till a5 eller d6, där hon inte längre jagas, sedan Sf6, c6, Lf5, e6 och rockad. Planen är densamma i varje parti.',
      piege:
        'Damen tillbaka till d8 efter 3.Sc3 skänker bort två tempon. Och går hon till a5, se upp för Ld2 följt av Sd5.',
    },
    pirc: {
      nom: 'Pirc',
      alias: 'pirc, pircs försvar, pirc-försvar',
      idee: 'Låt vit ta hela centrum och slå sedan mot det med ...e5 eller ...c5 när det blivit för stort att hålla.',
      structure:
        'Ett stort vitt centrum på e4-d4, en svart löpare på g7 längs långa diagonalen och en solid svart kung.',
      planBlancs:
        'f4 och österrikiska angreppet, eller det lugna Le2 och 0-0. Att hålla centrum är den enda skyldigheten.',
      planNoirs:
        'Lg7, 0-0, sedan ...c5 eller ...e5 beroende på vad vit har spelat. Löparen på g7 måste till slut se d4.',
      piege:
        'Glömmer du att slå mot centrum spelar vit e5, och din löpare på g7 stirrar på sin egen springare till slutet.',
    },
    alekhine: {
      nom: 'Aljechins försvar',
      alias: 'aljechins försvar, aljechin',
      idee: 'Provocera fram e5 så att den vita bonden går dit där den måste försvaras, och stör den sedan med ...d6.',
      structure:
        'Mycket framskjutna vita bönder, ofta e5 och d4 eller till och med c4: mycket terräng, och lika många punkter att hålla.',
      planBlancs:
        'Fyrbondevarianten, e5, d4, c4, f4, om du gillar risk; annars Sf3, Le2 och ett lugnt terrängspel.',
      planNoirs:
        '...d6 för att angripa e5, byt, och utnyttja rutorna som de vita bönderna lämnat bakom sig.',
      piege:
        'Den svarta springaren jagas tre gånger i rad i början: räkna dess reträttrutor noga innan du skickar iväg den.',
    },
    'gambit-dame': {
      nom: 'Damgambit',
      alias: 'damgambit, damgambiten',
      idee: 'Det är ingen riktig gambit: tar svart på c4 får vit tillbaka bonden när som helst med e3 eller Da4.',
      structure:
        'Spänning i centrum mellan c4 och d5. Allt beror på vem som tar först, och med vad.',
      planBlancs:
        'Sc3, Sf3, Lg5, e3: du utvecklar, behåller spänningen, och minoritetsangreppet på damflygeln kommer senare.',
      planNoirs: 'Håll d5 med e6 eller c6, eller ta på c4 och ge tillbaka centrum mot utveckling.',
      piege:
        'Elefantfällan: efter Lg5 Sbd7 förlorar slaget Sxd5 en pjäs på Sxd5 Lxd8 Lb4+. Ta inte en ”bunden” bonde som inte är bunden.',
    },
    'gambit-dame-accepte': {
      nom: 'Antagen damgambit',
      alias: 'antagen damgambit, antagna damgambiten',
      idee: 'Ge tillbaka centrum direkt för att vinna tid och placera pjäserna. Svart kan inte behålla bonden, och det är inte heller meningen.',
      structure:
        'Vita bönder på e3-d4 mot en svart någonstans på c-linjen; vit har ett rörligt centrum, svart c-linjen.',
      planBlancs:
        'e3 eller e4, slå tillbaka på c4 och skjut d4-d5 i rätt ögonblick. Den isolerade bonden som uppstår är ett vapen, ingen brist.',
      planNoirs:
        '...e6, ...c5 och ...Sc6 för att angripa d4. Löparen på c8 går ut innan den stängs in.',
      piege:
        'Försök inte behålla bonden på c4 med ...b5: vit spelar a4 och din struktur på damflygeln rasar.',
    },
    slave: {
      nom: 'Slaviskt försvar',
      alias: 'slaviskt försvar, slaviskt, slavisk',
      idee: 'Försvara d5 med c6 i stället för e6: löparen på c8 behåller sin väg ut, och det är hela skillnaden mot den vanliga damgambiten.',
      structure:
        'Mycket solida bönder på c6 och d5. Svart har inga svagheter, men inte heller något spel förrän ...dxc4 eller ...e6 har spelats.',
      planBlancs: 'Sf3, Sc3, e3, sedan Ld3 och 0-0; därefter söker du e4 för att öppna centrum.',
      planNoirs:
        '...dxc4 följt av ...Lf5 eller ...b5, eller den långsamma planen ...e6, ...Sbd7 och senare ...dxc4.',
      piege:
        'Avbytesfällan: efter 3…c6 4.cxd5 cxd5 är ställningen helt symmetrisk och ger vit ingenting. Byt så bara om du vill ha remi.',
    },
    londres: {
      nom: 'Londonsystemet',
      alias: 'londonsystemet, londonsystem, london',
      idee: 'Få ut löparen innan du spelar e3, så att den inte stängs in. Ett system: samma sex drag vad svart än spelar.',
      structure:
        'Vita bönder på d4 och e3, en svart på d5, stängt centrum. Partiet spelas på rutan e5 och på kungsflygeln.',
      planBlancs:
        'e3, Ld3, Sbd2, c3, sedan Se5 och ett långsamt angrepp mot den svarta kungen. Inget att lära utantill, allt att förstå.',
      planNoirs:
        'Kämpa om e5 med ...Sbd7 och ...c5, eller byt löparen på f4 med ...Ld6. När den är borta förlorar systemet sin udd.',
      piege:
        'Spela inte Ld3 innan löparen på c8 har gått ut: svart svarar Lf5 och byter bort din bästa angripare.',
    },
    'nimzo-indienne': {
      nom: 'Nimzoindiskt försvar',
      alias: 'nimzoindiskt försvar, nimzoindiskt, nimzoindisk, nimzo',
      idee: 'Bind springaren på c3 för att stoppa e4. Svart byter en löpare mot en springare och får kontroll över de ljusa rutorna.',
      structure:
        'Ofta dubbla vita c-bönder efter ...Lxc3: en svaghet mot löparparet. Hela partiet börjar med det bytet.',
      planBlancs:
        'a3 för att tvinga fram bytet, eller Dc2 för att undvika det. Sedan e4 till varje pris, och löparparet i en öppen ställning.',
      planNoirs:
        'Hindra e4 så länge som möjligt, lås de dubbla c-bönderna och spela ...c5, ...d6, ...Sc6.',
      piege:
        'Ge inte bort löparen på b4 för inget: går den utan att ha provocerat a3 eller dubblerat bönderna har svart förlorat löparparet gratis.',
    },
    'est-indienne': {
      nom: 'Kungsindiskt försvar',
      alias: 'kungsindiskt försvar, kungsindiskt, kungsindisk',
      idee: 'Låt vit ta hela centrum, rockera bakom löparen på g7 och spräng sedan alltihop med ...e5.',
      structure:
        'Ett stort vitt centrum, en bondekedja och en strid mellan flyglarna: vit på damflygeln, svart på kungsflygeln.',
      planBlancs:
        'e4, Le2, 0-0, sedan d5 och framstöten c5 på damflygeln. Håll centrum och oroa dig inte för tidigt för svarts angrepp.',
      planNoirs:
        '...e5, sedan ...f5, ...g4 och bönderna mot den vita kungen. Den skarpaste öppningen mot 1.d4.',
      piege:
        'Stängs centrum med d5 och du inte har spelat ...f5 saknar angreppet ammunition: kapplöpningen är förlorad innan den börjat.',
    },
    grunfeld: {
      nom: 'Grünfelds försvar',
      alias: 'grünfelds försvar, grünfeld, grunfeld',
      idee: 'Slå mot centrum redan före rockaden. Svart ger upp centrum för att angripa det med pjäser: den hypermoderna öppningen framför andra.',
      structure:
        'Ett stort vitt bondecentrum på c3-d4-e4 mot löparen på g7 och bönderna ...c5. Allt hänger på hur solitt det centrumet är.',
      planBlancs: 'Bygg e4-d4-c3 och gå framåt: håller centrum så krossar det. Le3, Sf3, Le2, 0-0.',
      planNoirs: '...Lg7, ...c5, ...Sc6 och tryck mot d4. Hela partiet handlar om löparen på g7.',
      piege:
        'Ta inte bonden på d4 med damen för tidigt: vit vinner två tempon och din kung har inte rockerat än.',
    },
    catalane: {
      nom: 'Katalansk öppning',
      alias: 'katalansk öppning, katalanskt, katalansk',
      idee: 'En löpare på g2 som ser på d5 tvärs över hela brädet. Långsamt tryck utan risk, och mycket svårt att möta utan plan.',
      structure:
        'En vit bonde på d4, en svart på d5 som ofta byts på c4, och en öppen lång vit diagonal.',
      planBlancs:
        'Lg2, 0-0, Dc2 eller Da4 för att återta c4, sedan e4 eller tryck längs c-linjen och mot d5.',
      planNoirs:
        'Håll c4 med ...b5 och ...Lb7, eller ge tillbaka bonden och spela ...c5 för att öppna din egen löpares diagonal.',
      piege:
        'Att ge tillbaka bonden på c4 utan att få ...c5 i utbyte lämnar svart helt utan spel i tjugo drag.',
    },
    hollandaise: {
      nom: 'Holländskt försvar',
      alias: 'holländskt försvar, holländskt, holländsk',
      idee: 'Spela för ...e5 från första draget och få ett angrepp på kungsflygeln. Priset är känt: rutan e6 och diagonalen mot kungen försvagas.',
      structure:
        'Svarta bönder på f5 och e6 eller g6, stängt centrum och en f-linje som tjänar båda sidor.',
      planBlancs:
        'g3 och Lg2 för att utnyttja de ljusa rutorna, eller Stauntongambiten e4 för att öppna genast.',
      planNoirs:
        '...Sf6, ...e6, ...Le7, 0-0, sedan ...De8 och ...e5. Framstöten e5 är hela meningen med öppningen.',
      piege:
        'Se upp för Dh5+ och löparen på g5 i de första dragen: hålet på e6 och diagonalen h5-e8 är första dragets svaghet.',
    },
    anglaise: {
      nom: 'Engelsk öppning',
      alias: 'engelsk öppning, engelskt parti, engelskt, engelsk',
      idee: 'En omvänd siciliansk med ett extra tempo. Du får d5 under kontroll utan att binda en enda centrumbonde.',
      structure:
        'Mycket föränderlig: den går över i nästan allt. Det är dess styrka, och skälet till att den spelas som system snarare än som teori.',
      planBlancs:
        'Sc3, g3, Lg2, Sf3, 0-0, sedan framstöten d4 eller b4 beroende på vad svart har byggt.',
      planNoirs:
        '...e5 för symmetri, ...Sf6 och ...e6 för att gå över i damgambiten, eller ...c5 för en strid på damflygeln.',
      piege:
        'Spela inte d4 för tidigt: att gå över i damgambiten tar bort poängen med öppningen och för dig in i den teori den skulle undvika.',
    },
    reti: {
      nom: 'Rétis öppning',
      alias: 'rétis öppning, réti, reti',
      idee: 'Angrip bonden på d5 på avstånd, utan att ställa en enda bonde i centrum. Centrum tas med pjäser, inte med bönder.',
      structure:
        'Ingen vit bonde i centrum från början, en löpare på g2 och ett varaktigt tryck mot d5 och c6.',
      planBlancs:
        'g3, Lg2, 0-0, b3 och Lb2: två löpare på de långa diagonalerna, sedan d4 eller e4 när ställningen är mogen.',
      planNoirs:
        'Håll d5 med ...c6 och ...e6, eller ta på c4 och spela ...Lf5 för att få ut löparen innan du stänger.',
      piege:
        'Att ta på c4 och försöka behålla bonden kostar damflygeln: vit spelar a4 och den svarta strukturen faller isär.',
    },
  },

  lecons: {
    bases: {
      title: 'Grunderna',
      description:
        'Brädet, de sex pjäserna, de tre specialreglerna. På en timme kan du spela ett helt parti utan att någonsin undra om ett drag är tillåtet.',
      echiquier: {
        title: 'Brädet och dess rutor',
        summary: 'Sextiofyra rutor, och ett namn på var och en. Det är spelets språk.',
        e1: {
          say: 'Här är ett schackbräde. Sextiofyra rutor, åtta linjer och åtta rader. En regel före allt annat: rutan längst ner till höger ska alltid vara ljus.',
        },
        e2: {
          say: 'Linjerna har bokstäver, från a till h, från vänster. Raderna har siffror, från 1 till 8, nerifrån.',
        },
        e3: {
          say: 'Varje ruta har alltså ett namn: linjens bokstav och sedan radens siffra. Här är e4, mitt i brädets hjärta.',
        },
        e4: {
          say: 'De här fyra mittrutorna, d4, d5, e4 och e5, är de viktigaste på brädet. En pjäs i centrum kontrollerar långt fler rutor än en pjäs i hörnet. Kom ihåg det: det är strategins första regel.',
        },
        e5: {
          say: 'Här är utgångsställningen. Vit nere, svart uppe. Ett litet knep så att du aldrig gör fel: damen står på en ruta i sin egen färg. Vit dam på ljus ruta, svart dam på mörk.',
        },
      },
      tour: {
        title: 'Tornet',
        summary: 'Det går rakt, så långt det vill. Enklast av alla, och fruktat.',
        e1: {
          say: 'Tornet går rakt: längs sin linje eller längs sin rad. Så långt det vill, så länge vägen är fri.',
        },
        e2: {
          say: 'Din tur. Flytta tornet högst upp på linjen, till d8.',
          instruction: 'Spela tornet till d8',
          hint: 'Ta tornet och skjut det uppåt, ända till d8.',
        },
        e3: {
          say: 'Tornet hoppar aldrig över en pjäs. Här spärrar den svarta bonden på g4 vägen: tornet kan gå till g4 och slå den, men inte längre.',
        },
        e4: {
          say: 'Slå bonden. För att ta en pjäs ställer du bara din egen på dess plats.',
          instruction: 'Slå bonden på g4',
          hint: 'Skjut tornet från d4 till g4, till bondens ruta.',
        },
        e5: {
          say: 'Så där. Tornet är värt fem bönder: en tung och värdefull pjäs. Det blir mycket starkt när linjerna öppnas i slutspelet.',
        },
      },
      fou: {
        title: 'Löparen',
        summary: 'Den springer längs diagonalerna, och stannar hela livet på rutor av en färg.',
        e1: {
          say: 'Löparen går längs diagonalerna, så långt den vill. Inte heller den hoppar över något.',
        },
        e2: {
          say: 'Titta noga: den här löparen står på en mörk ruta, och alla rutor den kan nå är mörka. En löpare byter aldrig rutfärg. Inte en enda gång under hela partiet.',
        },
        e3: {
          say: 'Därför talar man om löparparet: med båda täcker du alla brädets rutor. Med bara en är hälften utom räckhåll för alltid.',
        },
        e4: {
          say: 'Din tur. Slå den svarta bonden på f6.',
          instruction: 'Slå bonden på f6',
          hint: 'Följ diagonalen upp åt höger: d4, e5, f6.',
        },
        e5: {
          say: 'Löparen är värd ungefär tre bönder, precis som springaren. I en öppen ställning med få bönder i centrum är den ofta den starkare av de två.',
        },
      },
      dame: {
        title: 'Damen',
        summary: 'Torn och löpare i ett. Den mäktigaste pjäsen, och därför den mest utsatta.',
        e1: {
          say: 'Damen förenar tornet och löparen: raka linjer och diagonaler, så långt hon vill. Från centrum kontrollerar hon tjugosju rutor.',
        },
        e2: {
          say: 'Hon är värd nio bönder. Det är enormt, och just det är problemet: vilken motståndarpjäs som helst kan ta henne, och då är partiet förlorat på stubben. En dam måste skötas om.',
        },
        e3: {
          say: 'Det svarta tornet på d8 försvaras av ingen, och det står på din dams linje. Ta det.',
          instruction: 'Slå tornet på d8',
          hint: 'Damen går rakt upp längs d-linjen.',
        },
        e4: {
          say: 'Ett mycket vanligt nybörjarfel: att ta ut damen under de första dragen. Hon jagas av billigare pjäser, och du förlorar tid på att rädda henne. Ta ut henne sent.',
        },
      },
      cavalier: {
        title: 'Springaren',
        summary: 'Den enda som hoppar. Förbryllande i början, fruktansvärd när den är tämjd.',
        e1: {
          say: 'Springaren går i ett L: två rutor åt ett håll, sedan en ruta i rät vinkel. Från d4 kan den nå åtta rutor.',
        },
        e2: {
          say: 'Knepet så att du aldrig gör fel: springaren byter alltid rutfärg. Från mörk ruta till ljus, och tvärtom. Alltid.',
        },
        e3: {
          say: 'Och framför allt: den är den enda pjäsen som hoppar över de andra. Här är springaren helt omringad, och ändå kan den ta sig ut. Titta.',
        },
        e4: {
          say: 'Din tur. Få ut den ur muren: spela springaren till c6, över bönderna.',
          instruction: 'Spela springaren till c6',
          hint: 'Två rutor upp, en åt vänster. Springaren tar sig över allt.',
        },
        e5: {
          say: 'Springaren är värd tre bönder. Den är utmärkt i stängda ställningar fulla av bönder, där löpare och torn kvävs.',
        },
      },
      pion: {
        title: 'Bonden',
        summary: 'Den går rakt fram men slår snett. Och den backar aldrig.',
        e1: {
          say: 'Bonden är den märkligaste pjäsen. Den går en ruta rakt fram, aldrig bakåt. En bonde som gått fram kommer inte tillbaka.',
        },
        e2: {
          say: 'Ett undantag: från sin utgångsruta får den gå två rutor på en gång. Bara en gång, i sitt första drag.',
        },
        e3: {
          say: 'Flytta bonden två rutor, till d4.',
          instruction: 'Spela bonden till d4',
          hint: 'Ta bonden och ställ den två rutor högre upp.',
        },
        e4: {
          say: 'Det här förvirrar alla i början: bonden går rakt fram, men den slår **snett**. De här två svarta bönderna är inom räckhåll.',
        },
        e5: {
          say: 'Titta: den vita bonden på d2 kan slå på c3 eller på e3, men den kan inte ta en pjäs som står rakt framför den på d3. Den pjäsen blockerar den bara.',
        },
        e6: {
          say: 'Slå en av de två bönderna.',
          instruction: 'Slå en bonde på diagonalen',
          hint: 'Bonden slår snett, bara en ruta.',
        },
        e7: {
          say: 'Bonden är värd ett. Den är hela spelets måttenhet. Men en bonde som når brädets bortre ände förvandlas till en dam; det återkommer vi till om två lektioner.',
        },
      },
      roi: {
        title: 'Kungen',
        summary: 'Han går bara en ruta, men hela spelet kretsar kring honom.',
        e1: {
          say: 'Kungen går bara en ruta, men åt alla håll. Åtta möjliga rutor från centrum.',
        },
        e2: {
          say: 'Kungen blir aldrig slagen. När han angrips säger man att han står i schack, och det måste åtgärdas. Det finns tre sätt: flytta kungen, slå angriparen eller ställa en pjäs emellan.',
        },
        e3: {
          say: 'Finns inget av de tre svaren är det schackmatt: partiet är slut. Det är spelets enda mål.',
        },
        e4: {
          say: 'En sista regel: två kungar får aldrig stå intill varandra. Det måste alltid finnas minst en ruta emellan, annars skulle de schacka varandra.',
        },
      },
      roque: {
        title: 'Rockaden',
        summary: 'Två pjäser flyttar i ett drag: det enda draget av det slaget i spelet.',
        e1: {
          say: 'Rockaden sätter kungen i säkerhet. Det är det enda draget där två pjäser flyttar samtidigt: kungen och ett torn.',
        },
        e2: {
          say: 'Kort rockad: kungen tar två steg mot tornet, och tornet hoppar över honom och ställer sig precis bredvid. Titta.',
        },
        e3: {
          say: 'Rockera kort. Ta kungen och för honom till g1: tornet följer med av sig självt.',
          instruction: 'Rockera kort',
          hint: 'Ta kungen på e1 och ställ honom på g1.',
        },
        e4: {
          say: 'Perfekt. Din kung står nu bakom tre orörda bönder, och tornet har kommit ut ur hörnet. Två problem lösta i ett drag.',
        },
        e5: {
          say: 'Det finns fyra villkor för rockad. Kungen har aldrig flyttat. Tornet i fråga har aldrig flyttat. Rutorna emellan är tomma. Och kungen står inte i schack, passerar inte en angripen ruta och hamnar inte på en angripen ruta.',
        },
        e6: {
          say: 'Det finns också lång rockad: kungen går till c1 och tornet från a1 till d1. Kungen står lite sämre skyddad, men tornet kommer i spel tidigare.',
        },
      },
      'regles-speciales': {
        title: 'En passant och förvandling',
        summary: 'De två reglerna som ingen kommer på själv.',
        e1: {
          say: 'En passant. Den svarta bonden har just gått två rutor på en gång, förbi din bonde. Regeln säger att du får slå den som om den bara gått en.',
        },
        e2: {
          say: 'Din bonde på e5 slår alltså på d6, och den svarta bonden försvinner från d5. Prova.',
          instruction: 'Slå en passant: spela bonden till d6',
          hint: 'Ställ bonden från e5 på d6, precis bakom den svarta bonden.',
        },
        e3: {
          say: 'Se upp: det här slaget är bara möjligt **omedelbart**. Spelar du något annat är chansen borta för gott.',
        },
        e4: {
          say: 'Nu förvandlingen. En bonde som når sista raden blir något annat. Du väljer själv: dam, torn, löpare eller springare.',
        },
        e5: {
          say: 'Flytta bonden till d8 och ta en dam, valet i mer än nittionio procent av fallen.',
          instruction: 'Förvandla bonden till dam',
          hint: 'Flytta bonden en ruta och välj sedan damen i menyn.',
        },
        e6: {
          say: 'En bonde värd ett blir en pjäs värd nio. Därför betyder varje bonde så mycket i slutspelet: den är en dam i vardande.',
        },
      },
      'echec-mat-pat': {
        title: 'Schack, matt och patt',
        summary: 'Hur man vinner, och hur vinsten slinker undan med en hårsmån.',
        e1: {
          say: 'Ett torn på motståndarkungens linje: det är schack. Den svarta kungen är angripen och måste svara.',
        },
        e2: {
          say: 'Med två torn kan du tvinga fram matt. Det här är trapptekniken: tornet på h7 skär redan av sjunde raden, och det enda som återstår är att schacka på den sista.',
        },
        e3: {
          say: 'Spela tornet till a8: det schackar på sista raden, och det andra tornet hindrar kungen från att gå ner.',
          instruction: 'Spela tornet till a8',
          hint: 'Tornet på a1 går högst upp på sin linje.',
        },
        e4: {
          say: 'Schackmatt. Den svarta kungen är angripen, kan inte fly till sjunde raden eftersom det andra tornet kontrollerar den, och har inget att slå eller sätta emellan. Partiet är slut.',
        },
        e5: {
          say: 'Nu fällan som gör varje nybörjare rasande: patt. Här är svart vid draget. Kungen står **inte** i schack. Men alla rutor runt honom är kontrollerade, och det finns ingen annan pjäs.',
        },
        e6: {
          say: 'Inget tillåtet drag och ingen schack: det är patt, och partiet är remi. Vit hade en hel dam mer och vann ingenting. Kom ihåg det: när motståndaren nästan inget har kvar, lämna alltid en ruta åt dem.',
        },
      },
      valeurs: {
        title: 'Vad varje pjäs är värd',
        summary: 'En enkel skala som vid varje byte säger om du går med vinst.',
        e1: {
          say: 'Den gemensamma skalan. Bonden är värd ett. Springaren och löparen är värda tre. Tornet är värt fem. Damen är värd nio. Kungen har inget värde: han står över alltihop och byts aldrig.',
        },
        e2: {
          say: 'Vad är den bra för? För att på en sekund avgöra om ett byte är bra. Att ge en springare för ett torn är tre mot fem: utmärkt. Det kallas att vinna kvalitet.',
        },
        e3: {
          say: 'Men siffrorna är bara en utgångspunkt. En välplacerad springare i centrum är värd mer än ett torn som sitter fast i ett hörn. Och kan du sätta matt räknas materialet inte alls.',
        },
        e4: {
          say: 'Ett exempel: vit har just gett en löpare, tre poäng, för en enda bonde. Vid första anblicken är det absurt. Men den svarta kungen dras ut ur sitt skydd, och angreppet som följer är värt långt mer än tre poäng.',
        },
        e5: {
          say: 'Det är hela spelets skönhet: materialet är en kompass, ingen lag. Du kommer att lära dig när du ska följa den och när du ska bryta mot den.',
        },
      },
    },
    mats: {
      title: 'Att kunna sätta matt',
      description:
        'Att vinna en dam är meningslöst om du inte kan avsluta. De fem teknikerna som avgör ett parti, från bakraden till de två löparna.',
      'mat-couloir': {
        title: 'Bottenradsmatten',
        summary: 'Den allra vanligaste matten. Och den lättaste att gå på.',
        e1: {
          say: 'Titta på den svarta kungen. Han har rockerat, han är väl gömd… men hans egna bönder spärrar alla utgångar. Han är inlåst på sin bakrad.',
        },
        e2: {
          say: 'Ett torn som kommer till den raden ger matt direkt. Kör.',
          instruction: 'Hitta matt i ett drag',
          hint: 'Tornet går högst upp på sin linje.',
        },
        e3: {
          say: 'Schackmatt. Kungen kan inte gå upp, han är redan högst upp, och han kan inte gå ner, bönderna upptar rutorna. Det kallas bakradsmatt.',
        },
        e4: {
          say: 'Botemedlet kostar ett drag: flytta fram en bonde så att det blir en lucka. Här har svart spelat h6, och kungen kan smita ut till h7.',
        },
        e5: {
          say: 'Gör det till en vana så fort dina torn lämnar bakraden: ge kungen luft. Det räddar partier som du redan hade vunnit.',
        },
      },
      'mat-escalier': {
        title: 'Trappmatten',
        summary: 'Två torn, ingen beräkning: tekniken upprepas tills det är matt.',
        e1: {
          say: 'Två torn räcker för att sätta matt på en ensam kung, till och med utan hjälp av din egen. Principen: ett torn trycker kungen bakåt, det andra hindrar honom från att komma tillbaka.',
        },
        e2: {
          say: 'Börja med att schacka med tornet på a2, på sjunde raden. Den svarta kungen måste gå uppåt.',
          instruction: 'Spela tornet till a7',
          hint: 'Tornet på a2 går upp till a7.',
        },
        e3: {
          say: 'Den svarta kungen har inget annat val än åttonde raden. Tornet på a7 hindrar honom nu från att gå ner igen.',
        },
        e4: {
          say: 'Nu kommer det andra tornet och schackar på åttonde raden. Det är matt.',
          instruction: 'Spela tornet till b8',
          hint: 'Tornet på b1 går ända upp.',
        },
        e5: {
          say: 'Det är trappan: tornen klättrar ett steg i taget, turvis, kungen backar och blir till slut inträngd. Ingen beräkning, bara metoden. När kungen kommer nära ett av tornen skickar du det till andra änden av raden.',
        },
      },
      'mat-tour-roi': {
        title: 'Matt med kung och torn',
        summary:
          'Det vanligaste slutspelet. Ett torn sätter aldrig matt ensamt: allt hänger på kungen.',
        e1: {
          say: 'Kung och torn mot ensam kung. Ett torn sätter aldrig matt på egen hand: försök hur mycket du vill, det fattas alltid en ruta. Det är din kung som gör jobbet, tornet utdelar bara det sista slaget.',
        },
        e2: {
          say: 'Metoden har tre steg. Tornet skär av en rad så att den svarta kungen inte kan gå ner. Din kung går dit. Och när de två kungarna står mitt emot varandra sätter tornet matt.',
        },
        e3: {
          say: 'Här är ställningen att känna igen, och den enda du behöver minnas. Kungarna står mitt emot varandra med en ruta emellan. Din kung spärrar ensam de tre rutorna framför sig: d7, e7 och f7. Den svarta har bara d8 och f8 kvar, på sin egen rad.',
        },
        e4: {
          say: 'Och ett torn tar en hel rad i ett drag. Kör.',
          instruction: 'Hitta matt i ett drag',
          hint: 'Tornet går högst upp på sin linje, så långt som möjligt från den svarta kungen.',
        },
        e5: {
          say: 'Schackmatt. Tornet håller d8, e8 och f8, din kung håller d7, e7 och f7. Sex rutor på två pjäser, och inte en enda till behövs.',
        },
        e6: {
          say: 'Första felet, och det i särklass vanligaste: att schacka för tidigt. Här står kungarna inte mitt emot varandra, de är förskjutna. Tornet på h8 schackar visserligen, men den svarta kungen springer till c7 och allt får göras om.',
        },
        e7: {
          say: 'Ge alltså inte den schacken. För din kung på plats först, sätt matt sedan. En schack som inte är matt ger ingenting i det här slutspelet: den ger bara motståndarkungen friheten tillbaka.',
        },
        e8: {
          say: 'Andra felet kostar hela partiet: att ställa tornet tätt intill kungen. Titta. Den svarta kungen står inte i schack, och han har inget drag. Det är patt. Remi, med ett helt torn mer.',
        },
        e9: {
          say: 'Därav regeln: tornet sätter matt från andra sidan brädet, aldrig bredvid kungen. På avstånd går det inte att ta, och det håller hela raden. På nära håll blir det slaget, eller så blir det remi.',
        },
      },
      'mat-dame-roi': {
        title: 'Matt med damen',
        summary: 'Det vanligaste slutspelet efter en förvandling. Det ska du behärska helt.',
        e1: {
          say: 'Kung och dam mot ensam kung. Metoden: du krymper buren runt motståndarkungen med damen och för sedan fram din egen kung för det sista slaget.',
        },
        e2: {
          say: 'Ett knep för att hitta rutan, med ett lite missvisande namn: **springarsprånget**. Det finns ingen springare här: det är **dragets form** vi menar, L:et. De åtta markerade rutorna ligger ett springarsprång från den svarta kungen. En dam på en av dem tar ifrån honom nästan allt utan att stänga in honom helt: det är så du undviker patt.',
        },
        e3: {
          say: 'Av de åtta rutorna når din dam på d1 bara fyra: d3, f3, g4 och d7. Välj **d3**, två rutor rakt fram.',
          instruction: 'Spela damen till d3',
          hint: 'Damen går två rutor uppåt på sin linje: från d1 till d3.',
        },
        e4: {
          say: 'Se resultatet: den svarta kungen hade åtta rutor, nu har han bara tre: e6, f6 och f4. Och han står inte i schack, så ingen patt. Upprepa det varje gång han flyttar, så stängs buren av sig själv.',
        },
        e5: {
          say: 'Se upp för fällan: här står damen på f2 tätt intill den svarta kungen, men svart är vid draget och har inte ett enda drag. Patt. Remi. En hel dam mer och ingen vinst.',
        },
        e6: {
          say: 'Den gyllene regeln: ställ aldrig damen bredvid motståndarkungen om inte din egen kung försvarar henne. För fram honom först, sätt matt sedan.',
        },
      },
      'mat-deux-fous': {
        title: 'Matt med de två löparna',
        summary:
          'Två löpare sida vid sida bildar en mur som ingen kung tar sig igenom. Det gäller bara att se den.',
        e1: {
          say: 'Två löpare sätter matt på en ensam kung, och de är det enda paret lätta pjäser som alltid klarar det. Principen: var och en ser rutor av en enda färg, men tillsammans ser de allt.',
        },
        e2: {
          say: 'Matten kommer bara i ett hörn eller precis vid kanten. Här står den svarta kungen redan på h8, och din kung på g6 spärrar g7 och h7. En ruta återstår: g8.',
        },
        e3: {
          say: 'Och den rutan bevakas redan av din löpare på c4, från andra änden av diagonalen. Den svarta kungen är alltså instängd utan att stå i schack. Det enda som fattas är schacken.',
        },
        e4: {
          say: 'Din andra löpare, den på mörka rutor, behöver bara ställa sig på långdiagonalen för att nå h8.',
          instruction: 'Spela löparen till c3',
          hint: 'Löparen på d2 går en ruta på diagonalen, till c3.',
        },
        e5: {
          say: 'Schackmatt. Där är muren: en löpare schackar längs en diagonal, den andra täcker flyktrutan på diagonalen intill, och din kung håller de två rutor som återstår. Alla tre pjäserna är oumbärliga.',
        },
        e6: {
          say: 'Tekniken i en mening: ställ löparna sida vid sida så bildar de en spärr som kungen inte kommer över, och flytta sedan spärren mot en kant med din kung bakom. Skilj aldrig löparna åt: det är hela hemligheten.',
        },
      },
      'mat-etouffe': {
        title: 'Kvävmatten',
        summary:
          'En springare sätter matt på en kung som är instängd av sina egna pjäser. Spelets vackraste matt.',
        e1: {
          say: 'Titta på den svarta kungen. Han har rockerat, han är i säkerhet, och han är instängd: av sitt eget torn på g8 och sina egna bönder på g7 och h7. Han har inte en enda fri ruta.',
        },
        e2: {
          say: 'Mot en sådan kung är det bara springaren som räknas. Ett torn eller en dam kan slås, eller stoppas av en pjäs som ställer sig emellan. Inte springaren: den hoppar, och dess schack kan aldrig blockeras.',
        },
        e3: {
          say: 'Springaren hoppar till f7. Därifrån når den h8, och ingenting kan slå den eller ställa sig emellan.',
          instruction: 'Spela springaren till f7',
          hint: 'Springaren på g5 går i ett L till f7.',
        },
        e4: {
          say: 'Schackmatt med en enda springare. Det kallas kvävmatt: kungen kvävs av sina egna försvarare.',
        },
        e5: {
          say: 'Nu den berömda versionen, och en sak saknas i den. Bönderna stänger fortfarande in kungen, men tornet står på f8: rutan g8 är fri. Springaren på f7 skulle bara ge schack.',
        },
        e6: {
          say: 'Alltså måste g8 täppas till, och den enda pjäs som kan gå dit är din dam. Vi ska offra henne där.',
        },
        e7: {
          say: 'Damen går till g8 och låter sig slås. Hon är inte bortkastad: din springare på h6 bevakar g8, så kungen kan inte ta henne. Det kan bara tornet.',
          instruction: 'Spela damen till g8',
          hint: 'Damen på b3 löper längs diagonalen till g8.',
        },
        e8: {
          say: 'Tornet var tvunget att slå: det var det enda tillåtna draget. Och därmed har det ställt sig på exakt den ruta där kungen kunde ha smitit ut.',
        },
        e9: {
          say: 'Buren är stängd, och svart har själv stängt den. Avsluta.',
          instruction: 'Hitta matten',
          hint: 'Springaren på h6 hoppar till f7.',
        },
        e10: {
          say: 'En dam för en matt. Det kallas Philidors arv och är den äldsta nedtecknade kombinationen i schack. Reflexen att spara: så fort en motståndarkung har rockerat och saknar lucka, leta efter en springare.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Matterna i öppningen',
      description:
        'Matterna som faller i de tio första dragen. Var och en med sina varianter: vägen till matt, svaren som vederlägger den och priset du betalar när du har försökt förgäves.',
      'mat-imbecile': {
        title: 'Dårmatten',
        summary: 'Två drag. Den snabbaste matten som finns, och den du måste veta hur du undviker.',
        opening: 'Barnes öppning',
        risk: 'Ingenting',
        theme: 'Diagonalen e1-h4',
        caution:
          'Ingen kommer någonsin att ge dig den: det krävs två absurda drag i rad. Den här lektionen är till för att du aldrig ska råka ut för den, inte för att du ska försöka.',
        e1: {
          say: 'Spelets snabbaste matt tar två drag. Du får troligen aldrig ge den, motståndaren måste ju hjälpa till, men den lär dig brädets farligaste diagonal.',
        },
        e2: {
          say: 'Vit har flyttat f-bonden. Titta på vad det öppnade: en diagonal som börjar på h4 och går rakt mot kungen, via g3 och f2.',
        },
        e3: {
          say: 'Du har svart. Svara e5, ett helt vanligt drag: det tar centrum och öppnar samma diagonal för din dam.',
          instruction: 'Spela bonden till e5',
          hint: 'Bonden på e7 går två rutor.',
        },
        e4: {
          say: 'Och vit flyttar g-bonden. Det är det andra ödesdigra draget: g3 försvaras nu av ingen, f2 är tom, och diagonalen är vidöppen från h4 till den vita kungen.',
        },
        e5: {
          say: 'Din tur. Damen behöver bara åka ner längs diagonalen.',
          instruction: 'Hitta matten',
          hint: 'Damen på d8 åker ner längs diagonalen: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Schackmatt på två drag. Den vita kungen är angripen och kan inget göra: f2 är den enda fria rutan omkring honom, och den täcker din dam. Ingenting kan ställas emellan på g3 eller f2, och ingenting når din dam.',
        },
        e7: {
          say: 'Varianterna ändrar ingenting. f3 och sedan g4, f4 och sedan g4, eller g4 och sedan f3: matten är densamma. Det viktiga är inte dragens ordning utan resultatet: både f- och g-bonden är borta, och ingen är kvar på kungens diagonal.',
        },
        e8: {
          say: 'Vänd nu på brädet, för det är här lektionen lönar sig. Du har vit, och svart har just spelat f6 och sedan g5. Exakt samma fel, ett drag senare.',
        },
        e9: {
          say: 'Straffa det.',
          instruction: 'Hitta matten',
          hint: 'Damen på d1 löper längs diagonalen till h5.',
        },
        e10: {
          say: 'Det är den verkliga lärdomen, och den ryms i en mening: flytta aldrig f- och g-bönderna tillsammans innan du har rockerat. Det är de som vaktar din kung, och de gör det som par eller inte alls.',
        },
      },
      'mat-berger': {
        title: 'Skolmatt',
        summary: 'Fyra drag och partiet är slut. Den ska du kunna främst för att aldrig gå på den.',
        opening: 'Parhams angrepp',
        risk: 'Din dam kommer ut för tidigt',
        theme: 'Matt på f7',
        caution:
          'Att ta ut damen i drag två är ett principfel. Mot någon som kan försvaret förlorar du tempon när hon jagas och får spela en sämre ställning.',
        e1: {
          say: 'Alldeles i början av partiet är en ruta svagare än alla andra: f7. Se efter vem som försvarar den. Ingen, utom kungen själv.',
        },
        e2: {
          say: 'Löparen går ut till c4. Därifrån ser den f7 längs diagonalen, tvärs över brädet.',
          instruction: 'Spela löparen till c4',
          hint: 'Löparen på f1 går ut längs diagonalen: e2, d3, c4.',
        },
        e3: {
          say: 'Svart har utvecklat en springare, men den försvarar inte f7. För nu damen till h5: hon siktar också på f7. Två angripare mot en enda försvarare.',
          instruction: 'Spela damen till h5',
          hint: 'Damen på d1 löper längs diagonalen till h5.',
        },
        e4: {
          say: 'Svart tar ut sin andra springare. Draget ser naturligt ut: det utvecklar en pjäs och angriper din dam. Och det förlorar partiet i nästa drag.',
        },
        e5: {
          say: 'Din tur. Damen slår på f7, och löparen försvarar henne.',
          instruction: 'Hitta matten',
          hint: 'Damen på h5 slår bonden på f7.',
        },
        e6: {
          say: 'Schackmatt. Kungen kan inte slå damen, för löparen på c4 skyddar henne. Han kan inte heller fly: damen spärrar e7 och d7, och hans egna pjäser står på d8 och f8.',
        },
        e7: {
          say: 'Den första varianten är huvudförsvaret. I stället för springaren spelar svart bonden till g6. I ett enda drag jagas damen bort och diagonalen stängs. Det finns ingen matt längre.',
        },
        e8: {
          say: 'Ett andra försvar, lika bra: den svarta damen till e7. Hon försvarar f7 en andra gång, och två angripare mot två försvarare uppnår ingenting.',
        },
        e9: {
          say: 'Den tredje varianten straffar. Har svart tagit ut springaren till f6 direkt, spela absolut inte damen till h5: springaren täcker h5 och skulle helt enkelt äta upp henne.',
        },
        e10: {
          say: 'Och det här väntar när försvaret har kommit. Damen fick gå tillbaka till f3 och förlorade två drag, svart har utvecklat två springare och spelat g6. Du ligger tre tempon efter med en dam som står i vägen för din egen springare.',
        },
        e11: {
          say: 'Kom alltså ihåg båda sidorna. Siktar en dam på din ruta f7, svara g6 eller försvara med damen på e7. Och räkna inte själv med den här matten: kan motståndaren den har du bara tagit ut damen för tidigt, och du får springa undan med henne hela partiet.',
        },
      },
      'mat-shilling': {
        title: 'Shillingfällan',
        summary:
          'Svart erbjuder en bonde. Den som tar den blir matt inom sju drag, av sina egna pjäser.',
        opening: 'Italienskt parti',
        risk: 'En bonde',
        theme: 'Kvävmatt',
        caution:
          'Draget Sd4 är objektivt sett tveksamt. Spelar vit Sxd4 i stället för att slå på e5 har du en bonde mindre för ingenting.',
        e1: {
          say: 'Italienskt parti, den mest spelade av alla. Du har svart. Fällan var en gång värd en shilling på schackkaféerna i London: man satsade myntet på partiet och vann det.',
        },
        e2: {
          say: 'Spela springaren till d4. Den ser vilsen ut mitt i ingenting, och det är hela betet: den angriper springaren på f3 och lämnar din bonde på e5 oskyddad.',
          instruction: 'Spela springaren till d4',
          hint: 'Springaren på c6 går i ett L till d4.',
        },
        e3: {
          say: 'Och vit tar bonden. Det är det naturliga draget: bonden är gratis, och springaren var ändå angripen. Det är också draget som förlorar.',
        },
        e4: {
          say: 'Din dam går ut till g5. Hon angriper springaren på e5 och bonden på g2 samtidigt, och vit kan inte försvara båda.',
          instruction: 'Spela damen till g5',
          hint: 'Damen på d8 åker ner längs diagonalen: e7, f6, g5.',
        },
        e5: {
          say: 'Vit söker förvecklingar: springaren slår på f7 och angriper din dam och ditt torn i ett drag. Rädda ingen av dem.',
        },
        e6: {
          say: 'Slå bonden på g2 med damen. Nu hotar hon tornet på h1, och hon har tagit sig in i det vita lägret.',
          instruction: 'Slå bonden på g2',
          hint: 'Damen på g5 går hela vägen ner på linjen till g2.',
        },
        e7: {
          say: 'Vit ställer tornet på f1, där kungen försvarar det. Titta noga på rutan som just täpptes till: f1. Kungen behövde den.',
        },
        e8: {
          say: 'Ta tillbaka bonden på e4 med schack. Damen hamnar på den vita kungens linje.',
          instruction: 'Slå bonden på e4',
          hint: 'Damen på g2 slår längs diagonalen: f3, e4.',
        },
        e9: {
          say: 'Vit ställer löparen emellan på e2. Och löparen är bunden: den står mellan din dam och vits kung och kommer inte att flytta mer.',
        },
        e10: {
          say: 'Din springare på d4, den som alla tog för en bock, hoppar till f3.',
          instruction: 'Spela springaren till f3',
          hint: 'Springaren på d4 går i ett L till f3.',
        },
        e11: {
          say: 'Schackmatt. Räkna rutorna runt den vita kungen: d1 damen, d2 en bonde, e2 löparen, f1 tornet, f2 en bonde. Alla upptagna av hans egna. Och ingen kan slå din springare: löparen på e2 är bunden, och tornet på f1 blockeras av sin egen bonde.',
        },
        e12: {
          say: 'Det är samma bild som kvävmatten, sedd från andra sidan: en kung fälld av sina egna försvarare, med en springare. Från och med nu känner du igen den åt båda hållen.',
        },
        e13: {
          say: 'Och varianten som tackar nej till fällan, den du ska kunna från andra sidan: slå springaren i stället för bonden. Vit byter på d4, det blir ingen dam på g5, ingen matt, och det är vit som står bättre.',
        },
        e14: {
          say: 'Två regler att ta med sig. När någon erbjuder dig en bonde i öppningen, fråga dig varför innan du tar den. Och sitter du redan i fällan, ge genast tillbaka material, löparen till f7 med schack, i stället för att jaga motståndardamen.',
        },
      },
      'mat-legal': {
        title: 'Légals matt',
        summary: 'En bunden pjäs kan flytta. Den som glömmer det förlorar på sju drag.',
        opening: 'Philidors försvar',
        risk: 'Din dam',
        theme: 'Kvävmatt',
        caution:
          'Du ger verkligen bort damen. Tackar svart nej och drar tillbaka löparen har du offrat för ingenting. Kontrollera att alla mattpjäser är på plats innan du spelar Sxe5.',
        e1: {
          say: 'Den svarta löparen på g4 siktar på din springare på f3, och bakom springaren står din dam på d1. Springaren är alltså bunden: flyttar den förlorar du damen.',
        },
        e2: {
          say: 'Fast bindningen är inte absolut. Det är inte kungen som står bakom utan damen, så springaren har full rätt att gå. Frågan är bara om det är värt nio poäng.',
        },
        e3: {
          say: 'Den bundna springaren slår bonden på e5. Samtidigt angriper den springaren på c6 och öppnar din löpares diagonal mot f7.',
          instruction: 'Slå bonden på e5 med springaren',
          hint: 'Springaren på f3 hoppar till bonden på e5.',
        },
        e4: {
          say: 'Svart har tagit damen. Nio poäng plus, och partiet är förlorat på två drag. Det är hela fällan: det giriga draget är det förlorande.',
        },
        e5: {
          say: 'Löparen offrar sig på f7. Kungen kan inte ta den, för din springare på e5 försvarar rutan.',
          instruction: 'Slå bonden på f7 med löparen',
          hint: 'Löparen på c4 slår bonden på f7.',
        },
        e6: {
          say: 'Den svarta kungen hade bara ett tillåtet drag. Han går upp till e7, mitt bland sina egna pjäser, och där är han instängd.',
        },
        e7: {
          say: 'Din tredje angripare kommer. Springaren från c3 landar på d5, och ingen kan jaga bort den.',
          instruction: 'Spela springaren till d5',
          hint: 'Springaren på c3 går i ett L till d5.',
        },
        e8: {
          say: 'Schackmatt med en löpare och två springare, mot en dam. Den svarta kungen är inklämd av sina egna: damen står på d8, löparen på f8, och dina tre pjäser håller allt annat.',
        },
        e9: {
          say: 'Och varianten som räddar allt, den enda: ta tillbaka springaren i stället för att slå damen. Svart ger tillbaka pjäsen, behåller kungen, och partiet går vidare ungefär jämnt. Det räckte att tacka nej till presenten.',
        },
        e10: {
          say: 'Två saker att spara. När en motståndarpjäs är bunden framför något annat än kungen kan den flytta: kontrollera alltid vad den hotar när den går. Och när någon erbjuder dig en dam i öppningen, räkna pjäserna som tittar på din kung innan du tar henne.',
        },
      },
    },
    pieges: {
      title: 'Att gillra fällor och undvika dem',
      description:
        'Fjorton öppningsfällor, inlärda från båda sidor: först gillrar du fällan och för den till vinst, sedan ser du den komma och undviker den. Alla finns i öppningar som folk verkligen spelar, och varje genomgång säger vad det kostar när motståndaren inte nappar.',
      'piege-fegatello': {
        title: 'Fegatello',
        summary:
          'Två pjäser mot f7, en offrad springare och den svarta kungen ute i det fria i drag sju. Sedan det enda draget som vederlägger alltihop.',
        opening: 'Italienskt parti, Tvåspringarspelet',
        risk: 'En springare',
        theme: 'Utdragen kung',
        caution:
          'Du ger en pjäs för ett angrepp, inte för material. Kan svart försvaret Sa5 har du helt enkelt en pjäs mindre och inget för den.',
        e1: {
          say: 'Fegatello, ”lever” på italienska. Vit offrar en springare på f7 för att dra ut den svarta kungen. Vi börjar med att gillra fällan.',
        },
        e2: {
          say: 'Kungsbonden, som vanligt.',
          instruction: 'Spela e4',
        },
        e3: {
          say: 'Springare f3, som angriper e5.',
          instruction: 'Spela springaren till f3',
        },
        e4: {
          say: 'Och löparen till c4. Titta noga på diagonalen: den slutar på f7.',
          instruction: 'Spela löparen till c4',
        },
        e5: {
          say: 'Svart utvecklar springaren och bryr sig inte om f7. Det går att spela, men då måste man veta vad som kommer.',
        },
        e6: {
          say: 'Springare g5. Nu angriper två pjäser f7, och f7 försvaras bara av kungen.',
          instruction: 'Spela springaren till g5',
        },
        e7: {
          say: 'Svart går till motangrepp i centrum. Ta bonden.',
          instruction: 'Slå på d5 med e-bonden',
        },
        e8: {
          say: 'Där är felet. Att slå tillbaka på d5 med springaren lämnar f7 utan tillräckligt försvar. Hela fällan vilar på det enda draget.',
        },
        e9: {
          say: 'Springaren slår på f7. Du ger en pjäs, och du vet varför.',
          instruction: 'Slå på f7 med springaren',
        },
        e10: {
          say: 'Dam f3. Schack, och samtidigt angrips den bundna springaren på d5.',
          instruction: 'Spela damen till f3',
        },
        e11: {
          say: 'Den svarta kungen står mitt på brädet i drag åtta, springaren på d5 är angripen två gånger, och vit har fortfarande alla pjäser att utveckla. Det är mer än nog för en pjäs.',
        },
        e12: {
          say: 'Nu byter vi sida. Du spelar svart och ska undvika allt det där.',
        },
        e13: {
          say: 'Svara i centrum.',
          instruction: 'Spela e5',
        },
        e14: {
          say: 'Försvara din bonde.',
          instruction: 'Spela springaren till c6',
        },
        e15: {
          say: 'Utveckla kungsspringaren.',
          instruction: 'Spela springaren till f6',
        },
        e16: {
          say: 'Springaren kommer till g5. Enda svaret är att slå till i centrum.',
          instruction: 'Spela d5',
          hint: 'Bonden på d7 går två rutor och angriper i förbifarten löparen på c4.',
        },
        e17: {
          say: 'Och här är draget som vederlägger hela fällan: springare a5. Den angriper löparen på c4 i stället för att slå tillbaka på d5.',
          instruction: 'Spela springaren från c6 till a5',
          hint: 'Ta inte tillbaka bonden: det är precis vad vit väntar på. Ge dig på löparen.',
        },
        e18: {
          say: 'Löparen måste fly, f7 angrips nu bara av en pjäs, och i värsta fall ger svart tillbaka bonden på d5. Ett drag, och Fegatello finns inte längre.',
        },
      },
      'piege-elephant': {
        title: 'Elefantfällan',
        summary:
          'En bonde som ser ut att falla av sig själv, och en dam som ges bort för att vinna en pjäs. Den lönsammaste fällan i Damgambit.',
        opening: 'Avböjd damgambit',
        risk: 'Ingenting',
        theme: 'Överbelastad försvarare',
        caution:
          'Du provocerar ingenting: du väntar på ett slag på d5 som vit inte har någon anledning att spela. Det är en fälla man drar nytta av, inte en man gillrar.',
        e1: {
          say: 'Den här råkar man oftare ut för än gillrar. Du spelar svart, och du ska låta vit ta en bonde som inte går att ta.',
        },
        e2: {
          say: 'Svara symmetriskt.',
          instruction: 'Spela d5',
        },
        e3: {
          say: 'Damgambit. Stöd bonden på d5 med e-bonden.',
          instruction: 'Spela e6',
        },
        e4: {
          say: 'Utveckla kungsspringaren.',
          instruction: 'Spela springaren till f6',
        },
        e5: {
          say: 'Löparen binder din springare på f6 mot damen. Det är den bindningen vit kommer att tro på.',
        },
        e6: {
          say: 'Springaren från b8 till d7. Den ger f6 en försvarare till, och gillrar fällan.',
          instruction: 'Spela springaren från b8 till d7',
          hint: 'Springaren från b8 går till d7, ingen annanstans.',
        },
        e7: {
          say: 'Slå tillbaka med e-bonden.',
          instruction: 'Slå på d5 med bonden på e6',
        },
        e8: {
          say: 'Där. Vit slår på d5 för att din springare på f6 är bunden. Fast den är inte bunden på riktigt: det som står bakom är värt mindre än det du strax vinner.',
        },
        e9: {
          say: 'Slå springaren med din springare på f6. Ja, du förlorar damen.',
          instruction: 'Slå på d5 med springaren på f6',
          hint: 'Den bundna springaren flyttar ändå. Gör det.',
        },
        e10: {
          say: 'Och nu draget som hela fällan handlar om: löpare b4, schack.',
          instruction: 'Spela löparen från f8 till b4',
        },
        e11: {
          say: 'Vit måste ställa damen emellan. Ta henne.',
          instruction: 'Slå damen på d2',
        },
        e12: {
          say: 'Och du tar tillbaka löparen som slagit läger på din ruta d8.',
          instruction: 'Slå på d8 med kungen',
        },
        e13: {
          say: 'Räkna: du gav en dam och en löpare och fick en dam, en springare och en löpare. En pjäs mer, och partiet är vunnet. Den allmänna lärdomen: en bindning mot damen förbjuder inte pjäsen att flytta, den kräver att man räknar.',
        },
      },
      'piege-kieninger': {
        title: 'Kieningerfällan',
        summary:
          'Kvävmatt i drag åtta, mitt i öppningen, för att en bonde som slås på kanten öppnar en linje som ingen tittat på.',
        opening: 'Budapestgambit',
        risk: 'En bonde',
        theme: 'Kvävmatt',
        caution:
          'Budapestgambit ger en bonde i drag två och får inte alltid tillbaka den. Mot ett riktigt försvar spelar du en något sämre ställning.',
        e1: {
          say: 'Budapestgambit, och den vackraste öppningsmatten som finns. Du spelar svart.',
        },
        e2: {
          say: 'Springare f6 först.',
          instruction: 'Spela springaren till f6',
        },
        e3: {
          say: 'Och nu gambiten: e5. Du erbjuder en bonde för att väcka liv i pjäserna.',
          instruction: 'Spela e5',
        },
        e4: {
          say: 'Springare g4. Den går tillbaka efter bonden på e5.',
          instruction: 'Spela springaren från f6 till g4',
        },
        e5: {
          say: 'Vit försvarar bonden. För fram en andra angripare.',
          instruction: 'Spela springaren till c6',
        },
        e6: {
          say: 'Löpare b4, schack. Det är inget tomt drag: vit tvingas ställa springaren från b1 emellan.',
          instruction: 'Spela löparen till b4',
        },
        e7: {
          say: 'Dam e7. Hon ställer sig på e-linjen. Minns den linjen, hela matten finns där.',
          instruction: 'Spela damen till e7',
        },
        e8: {
          say: 'Vit angriper löparen med a3. Ett naturligt drag, och det är felet: vit sysslar med kanten medan kungen fortfarande står i centrum.',
        },
        e9: {
          say: 'Strunta i löparen. Ta tillbaka bonden på e5 med springaren från g4.',
          instruction: 'Slå på e5 med springaren på g4',
          hint: 'Det är springaren från g4 som slår, inte den på c6.',
        },
        e10: {
          say: 'Vit tar löparen. Nu: springare d3. Schackmatt.',
          instruction: 'Spela springaren från e5 till d3',
          hint: 'Springaren på e5 hoppar till d3. Titta på e-linjen innan du tvivlar.',
        },
        e11: {
          say: 'Kvävmatt. Kungen har ingen ruta: hans egen dam, löpare och springare omger honom. Och bonden på e2 kan inte slå springaren, för lämnar den e2 öppnas linjen för din dam på e7.',
        },
      },
      'piege-lasker': {
        title: 'Laskerfällan',
        summary:
          'Den enda öppningsfällan där förvandling till dam förlorar och förvandling till springare vinner. En underförvandling i drag sju.',
        opening: 'Avböjd damgambit, Albins motgambit',
        risk: 'En bonde',
        theme: 'Underförvandling',
        caution:
          'Albins är en gambit: du ger en bonde utan garanti. Fällan slår bara igen om vit spelar det naturliga Ld2 i drag fem.',
        e1: {
          say: 'Albins motgambit. Du spelar svart, och till slut förvandlar du en bonde till springare, inte till dam.',
        },
        e2: {
          say: 'Svara d5.',
          instruction: 'Spela d5',
        },
        e3: {
          say: 'Och Albins drag: e5.',
          instruction: 'Spela e5',
        },
        e4: {
          say: 'Flytta d-bonden till d4. Därifrån blir den mycket svår att få bort.',
          instruction: 'Spela d4',
        },
        e5: {
          say: 'Vit spelar e3 för att bli av med bonden på d4. Det är felet: draget öppnar en diagonal mot kungen.',
        },
        e6: {
          say: 'Löpare b4, schack.',
          instruction: 'Spela löparen till b4',
        },
        e7: {
          say: 'Slå på e3 med bonden på d4.',
          instruction: 'Slå på e3',
        },
        e8: {
          say: 'Vit tar löparen och tror att allt är bra. Din bonde på e3 är samtidigt två rutor från förvandling, och f2 hålls bara av kungen.',
        },
        e9: {
          say: 'Slå på f2, schack.',
          instruction: 'Slå på f2 med bonden på e3',
        },
        e10: {
          say: 'Och nu draget som lektionen handlar om: slå springaren på g1 och förvandla till **springare**. Med schack.',
          instruction: 'Slå på g1 och förvandla till springare',
          hint: 'På g1 står den vita springaren. Välj springaren i förvandlingsmenyn, inte damen.',
        },
        e11: {
          say: 'Tornet slår tillbaka. Löpare g4, schack, och den vita damen är förlorad.',
          instruction: 'Spela löparen till g4',
        },
        e12: {
          say: 'Kungen står i schack längs diagonalen, och vad han än gör tar löparen damen på d1. En förvandling till dam hade också gett schack, men vit hade tagit henne och inget hade blivit kvar. Det är den enda underförvandlingen i öppningen du behöver kunna.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Noas ark',
        summary:
          'Tre svarta bönder går fram, och den vita löparen står plötsligt utan en enda ruta. Den äldsta fällan i Spanskt parti.',
        opening: 'Spanskt parti',
        risk: 'Ingenting',
        theme: 'Fångad pjäs',
        caution:
          'Det krävs att den vita löparen går tillbaka till b3 och att dina a- och b-bönder får gå fram utan motspel. Så blir det inte mot alla.',
        e1: {
          say: 'Spanskt parti. Du spelar svart, och du ska stänga in den vita löparen med bönder. Det kallas Noas ark för att fällan är lika gammal som syndafloden.',
        },
        e2: {
          say: 'Svara e5.',
          instruction: 'Spela e5',
        },
        e3: {
          say: 'Försvara din bonde.',
          instruction: 'Spela springaren till c6',
        },
        e4: {
          say: 'Löparen på b5 angriper försvararen av e5. Jaga bort den med a6.',
          instruction: 'Spela a6',
        },
        e5: {
          say: 'Stöd bonden på e5 en andra gång.',
          instruction: 'Spela d6',
        },
        e6: {
          say: 'Vit öppnar centrum. Svara b5: löparen börjar redan få ont om rutor.',
          instruction: 'Spela b5',
        },
        e7: {
          say: 'Löparen tar skydd på b3. Titta på flyktrutorna: a2 och c2 upptas av vits egna bönder, a4 och c4 kommer dina att hålla. Den har inget kvar.',
        },
        e8: {
          say: 'Byt i centrum: springaren slår på d4.',
          instruction: 'Slå på d4 med springaren',
        },
        e9: {
          say: 'Slå tillbaka med bonden.',
          instruction: 'Slå på d4 med bonden på e5',
        },
        e10: {
          say: 'Där är felet: damen slår tillbaka på d4 i stället för att vit tar hand om löparen. Nu jagar du henne, och varje sådant drag för bönderna närmare löparen.',
        },
        e11: {
          say: 'Bonde c5: den angriper damen.',
          instruction: 'Spela c5',
        },
        e12: {
          say: 'Löpare e6: du jagar henne igen och utvecklas samtidigt.',
          instruction: 'Spela löparen till e6',
        },
        e13: {
          say: 'Blockera schacken med löparen.',
          instruction: 'Spela löparen till d7',
        },
        e14: {
          say: 'Och sista bonden: c4. Löparen på b3 är fast i nätet.',
          instruction: 'Spela c4',
        },
        e15: {
          say: 'Löparen har ingen ruta: vits egna bönder blockerar a2 och c2, dina bönder håller a4 och c4. Den faller i nästa drag. Minns mekanismen snarare än dragföljden: bönder kan fånga en pjäs, och en löpare som drar sig undan på en flygel är ofta redan förlorad.',
        },
      },
      'piege-englund': {
        title: 'Englundfällan',
        summary:
          'Du ger en bonde i drag ett, och utvecklar vit löparen på naturligt sätt blir det matt i drag åtta.',
        opening: 'Englundgambit',
        risk: 'En bonde',
        theme: 'Bakradsmatt',
        caution:
          'Fällan kostar en bonde direkt, och en bra spelare ger inte tillbaka den. Spelar vit Sc3 i drag sex har du en sämre ställning och inget i utbyte. Spara den till snabba partier.',
        e1: {
          say: 'Vit öppnar med d4. Englundgambit svarar med att genast erbjuda en bonde, och gillrar en fälla som slutar med matt.',
        },
        e2: {
          say: 'Spela fram e5. Vit slår, och det är precis vad vi vill.',
          instruction: 'Spela e5',
        },
        e3: {
          say: 'Bonden är borta. Vi tar inte tillbaka den: vi anfaller. Springaren till c6, mot bonden på e5.',
          instruction: 'Spela springaren till c6',
        },
        e4: {
          say: 'Vit försvarar med springaren på f3. Lägg till en angripare: damen till e7.',
          instruction: 'Spela damen till e7',
        },
        e5: {
          say: 'Vit försvarar igen med löparen på f4. Nu slår damen till på b4: schack, och hon träffar löparen på f4 och bonden på b2 samtidigt.',
          instruction: 'Spela damen till b4, schack',
        },
        e6: {
          say: 'Vit blockerar med löparen på d2. Slå bonden på b2: damen kliver rakt in i vits läger.',
          instruction: 'Slå på b2 med damen',
        },
        e7: {
          say: 'Här är felet. Löparen går till c3 för att angripa damen och stänga linjen. Det ser starkt ut. Det förlorar.',
        },
        e8: {
          say: 'Löpare b4. Du binder löparen på c3 mot kungen: den kan inte flytta, och din dam är säker.',
          instruction: 'Spela löparen till b4',
          hint: 'Löparen på f8 går ut till b4, på diagonalen som leder till den vita kungen på e1.',
        },
        e9: {
          say: 'Vit försvarar löparen med damen. Slå den ändå.',
          instruction: 'Slå på c3 med löparen',
        },
        e10: {
          say: 'Vit slår tillbaka med damen, och rutan c1 är tom. Dam c1: schackmatt.',
          instruction: 'Spela damen till c1',
          hint: 'Vits bakrad blockeras av den egna springaren på b1. Tornet på a1 kan inte komma till undsättning.',
        },
        e11: {
          say: 'Se varför det är matt: springaren på b1 har aldrig flyttat, och den hindrar det egna tornet på a1 från att nå c1. Kungen har varken flyktväg eller försvarare. En bakradsmatt på åtta drag.',
        },
        e12: {
          say: 'Nu spelar du vit, med den svarta damen på b2. Löparen till c3 förlorar. Det finns ett drag som håller.',
        },
        e13: {
          say: 'Springare c3. Den stänger diagonalen precis som löparen, men den kan inte bindas mot kungen på samma ödesdigra sätt.',
          instruction: 'Spela springaren till c3',
          hint: 'En lätt pjäs måste till c3. Inte den du tror.',
        },
        e14: {
          say: 'Löparen kommer ändå till b4, men bindningen är inte längre dödlig: ditt torn på a1 vaktar bakraden och damen är inte instängd. Du har kvar en bonde mer. Den allmänna lärdomen: när någon erbjuder dig en bonde mycket tidigt är det inte bonden som är farlig, det är pjäsen de lockar dig att flytta.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Metspöet',
        summary:
          'Du hänger en springare på g4 som bete, lägger till bonden på h5, och den som nappar blir matt längs h-linjen.',
        opening: 'Spanskt parti',
        risk: 'En springare',
        theme: 'Öppen linje mot den rockerade kungen',
        caution:
          'Slår vit inte springaren har du en hängande springare och en framskjuten h-bonde för ingenting. Fällan fungerar bara mot någon som slår på ren reflex.',
        e1: {
          say: 'Metspöet: springaren på g4 är betet och bonden på h5 är linan. Den som nappar öppnar h-linjen mot sin egen kung.',
        },
        e2: {
          say: 'Vi börjar med ett helt vanligt Spanskt parti. Svara i centrum.',
          instruction: 'Spela e5',
        },
        e3: {
          say: 'Försvara bonden med springaren.',
          instruction: 'Spela springaren till c6',
        },
        e4: {
          say: 'Löparen kommer till b5. Utveckla kungsspringaren.',
          instruction: 'Spela springaren till f6',
        },
        e5: {
          say: 'Vit rockerar. Nu betet: springaren till g4. Den hotar nästan ingenting, och den kan angripas.',
          instruction: 'Spela springaren till g4',
        },
        e6: {
          say: 'Bonden på h3 angriper springaren. En vanlig spelare hade dragit tillbaka den. Du låter den stå.',
        },
        e7: {
          say: 'Spela h5. Du försvarar springaren en gång, och framför allt förbereder du att öppna h-linjen.',
          instruction: 'Spela h5',
          hint: 'Bonden på h7 går två rutor. Springaren står kvar.',
        },
        e8: {
          say: 'Vit slog springaren. Slå tillbaka med h-bonden: h-linjen öppnas, och ditt torn på h8 tittar redan på vits kung.',
          instruction: 'Slå tillbaka på g4 med h-bonden',
        },
        e9: {
          say: 'Vits springare går tillbaka till e1 för att täcka h4. För ändå damen till h4.',
          instruction: 'Spela damen till h4',
        },
        e10: {
          say: 'Vit spelar f3 för att jaga bort bonden. Flytta den till g3: den angriper h2, rutan din dam vill åt.',
          instruction: 'Spela g3',
          hint: 'Bonden på g4 går en ruta. Den slår ingenting, den försvarar.',
        },
        e11: {
          say: 'Dam h2. Bonden på g3 försvarar henne, kungen kan inte slå, och han har ingen ruta. Matt.',
          instruction: 'Spela damen till h2',
        },
        e12: {
          say: 'Mekanismen är viktig långt utöver den här fällan: en bonde som försvarar rutan där damen landar gör en vanlig schack till matt. Här är det bonden på g3, och den kom ur en springare som offrades tre drag tidigare.',
        },
        e13: {
          say: 'Du spelar vit. Springaren på g4 är angripen och försvaras av h5. Slår du den öppnar du din egen h-linje. Låt bli.',
        },
        e14: {
          say: 'Spela d4, i centrum. Du struntar i betet och öppnar ställningen: alltid rätt svar på ett förhastat flygelangrepp.',
          instruction: 'Spela d4',
          hint: 'Svara på ett flygelangrepp med ett drag i centrum.',
        },
        e15: {
          say: 'Springaren går på jakt på f2, men det är bara en bonde, och din ställning är sund. Minns regeln: svara på ett flygelangrepp i centrum. Den gäller åt båda håll.',
        },
      },
      'piege-damiano': {
        title: 'Damianos försvar',
        summary:
          'Svart försvarar bonden med f6. Du ger en springare och får ett torn fyra drag senare.',
        opening: 'Öppet spel',
        risk: 'Ingenting',
        theme: 'Kung utan flyktruta',
        caution:
          'Det här är ingen fälla du gillrar: det är ett straff du måste kunna utdela när tillfället kommer. f6 är ett dåligt drag, inget bete.',
        e1: {
          say: 'Damianos försvar är inget försvar, det är ett fel. Men under 1000 är det så vanligt att du måste kunna straffa det.',
        },
        e2: {
          say: 'Kungsbonden.',
          instruction: 'Spela e4',
        },
        e3: {
          say: 'Springare f3, som angriper e5.',
          instruction: 'Spela springaren till f3',
        },
        e4: {
          say: 'Och där är f6. Svart försvarar bonden med just det drag som tar rutan f6 från de egna pjäserna och öppnar din dams diagonal mot e8.',
        },
        e5: {
          say: 'Slå på e5 med springaren. Du offrar den, och du vet varför.',
          instruction: 'Slå på e5 med springaren',
          hint: 'Springaren på f3 slår bonden på e5. Ja, den blir genast slagen tillbaka.',
        },
        e6: {
          say: 'Svart slog tillbaka. Dam h5, schack. Kungen har ingen bra tillflykt: bonden har lämnat f6 och diagonalen är öppen.',
          instruction: 'Spela damen till h5, schack',
        },
        e7: {
          say: 'Svart blockerar med g6. Slå bonden på e5 med schack, och titta på diagonalen: damen har nu ögonen på tornet på h8.',
          instruction: 'Slå på e5 med damen',
        },
        e8: {
          say: 'Svart blockerar schacken med damen. Slå tornet.',
          instruction: 'Slå på h8 med damen',
          hint: 'Damen på e5 löper via f6 och g7 till h8.',
        },
        e9: {
          say: 'Räkna: du gav en springare, du tog två bönder och ett torn. En klar vinst, och svarts ställning ligger i spillror.',
        },
        e10: {
          say: 'Nu spelar du svart, och springaren har just slagit på e5. Att slå tillbaka med bonden förlorar. Det finns ett drag som håller.',
        },
        e11: {
          say: 'Dam e7. Du slår inte tillbaka: du angriper springaren, siktar också på bonden på e4 och håller kungen skyddad.',
          instruction: 'Spela damen till e7',
          hint: 'Slå inte springaren. Angrip den.',
        },
        e12: {
          say: 'Springaren måste gå, och sedan vinner du bonden på e4. Du står fortfarande lite sämre, men du lever. Lärdomen: när någon räcker dig en pjäs nära din kung, räkna först ut vad som händer om du inte tar den.',
        },
      },
      'piege-petroff': {
        title: 'Petrovfällan',
        summary: 'Svart härmar dina drag ett drag för mycket. Avdragsschack, och damen faller.',
        opening: 'Ryskt parti',
        risk: 'Ingenting',
        theme: 'Avdragsschack',
        caution:
          'Svart har ett enkelt och välkänt försvar. Räkna inte med det här mot någon som verkligen spelar Ryskt parti: fällan drabbar härmandet, inte teorin.',
        e1: {
          say: 'Ryskt parti: svart svarar på en springare med en springare. Idén är sund, men ett härmat drag för mycket kostar damen.',
        },
        e2: {
          say: 'Kungsbonden.',
          instruction: 'Spela e4',
        },
        e3: {
          say: 'Springare f3. Svart svarar springare f6: den egna bonden försvaras inte, din angrips.',
          instruction: 'Spela springaren till f3',
        },
        e4: {
          say: 'Slå på e5. Svart frestas att slå tillbaka symmetriskt.',
          instruction: 'Slå på e5 med springaren',
        },
        e5: {
          say: 'Och svart slog på e4. Det är det klassiska felet: båda springarna står i centrum, men du är vid draget.',
        },
        e6: {
          say: 'Dam e2. Hon ställer sig på den svarta kungens linje med din egen springare emellan: precis vad du vill.',
          instruction: 'Spela damen till e2',
          hint: 'Ställ damen i linje med motståndarkungen på e-linjen.',
        },
        e7: {
          say: 'Svart drar tillbaka springaren till f6. Nu står bara din springare på e5 mellan damen och kungen. Flyttar den är det schack.',
        },
        e8: {
          say: 'Springare c6. Avdragsschack, och när springaren landar angriper den damen.',
          instruction: 'Spela springaren till c6',
          hint: 'Springaren på e5 går iväg och angriper damen på d8, och öppnar för din dams schack.',
        },
        e9: {
          say: 'Svart måste svara på schacken. Damen hänger fortfarande.',
          instruction: 'Slå damen på d8',
        },
        e10: {
          say: 'En dam för en springare. Mekanismen att minnas: en pjäs som går iväg med avdragsschack kan gå vart som helst, även till en försvarad ruta.',
        },
        e11: {
          say: 'Du spelar svart. Din springare står på e4, motståndarens dam på e2, och din kung står bakom. Drar du tillbaka springaren förlorar du damen.',
        },
        e12: {
          say: 'Dam e7. Du ställer damen framför kungen: går motståndarens springare nu blir det ingen avdragsschack mot kungen, bara ett dambyte.',
          instruction: 'Spela damen till e7',
          hint: 'Flytta inte springaren. Skydda e-linjen på ett annat sätt.',
        },
        e13: {
          say: 'Motståndaren måste backa, du tar tillbaka bonden, och partiet är jämnt. Kom ihåg: när din pjäs är bunden av en dam på avstånd är svaret ofta att ställa din egen dam emellan, inte att fly.',
        },
      },
      'piege-mortimer': {
        title: 'Mortimerfällan',
        summary:
          'Du drar med flit tillbaka en utvecklad springare för att erbjuda en bonde. Den som tar den förlorar en pjäs.',
        opening: 'Spanskt parti',
        risk: 'En bonde och ett tempo',
        theme: 'Dubbelangrepp med schack',
        caution:
          'Att dra tillbaka springaren till e7 är objektivt sett ett dåligt drag: du förlorar ett tempo och stänger för din egen löpare. Tackar vit nej står du helt enkelt sämre.',
        e1: {
          say: 'Mortimerfällan ber dig spela ett fult drag: dra tillbaka en utvecklad springare för att erbjuda en bonde som inte går att ta.',
        },
        e2: {
          say: 'Ett vanligt Spanskt parti. Svara i centrum.',
          instruction: 'Spela e5',
        },
        e3: {
          say: 'Försvara din bonde.',
          instruction: 'Spela springaren till c6',
        },
        e4: {
          say: 'Löparen till b5. Utveckla kungsspringaren.',
          instruction: 'Spela springaren till f6',
        },
        e5: {
          say: 'Vit spelar d3, i lugn och ro. Titta noga: rutan d2 är nu tom, och diagonalen a5-e1 går hela vägen till kungen. Hela fällan finns där.',
        },
        e6: {
          say: 'Dra tillbaka springaren från c6 till e7. Du ger upp bonden på e5. Det är med flit.',
          instruction: 'Spela springaren från c6 till e7',
          hint: 'Det är springaren på c6 som går tillbaka, inte den på f6.',
        },
        e7: {
          say: 'Vit tog bonden. Spela c6: du angriper löparen, och framför allt öppnar du vägen till a5 för damen.',
          instruction: 'Spela c6',
          hint: 'Bonden på c7 går en ruta och angriper löparen på b5.',
        },
        e8: {
          say: 'Löparen går tillbaka till c4, och b5 är fri. Dam a5: schack, och hon ser springaren på e5 längs femte raden.',
          instruction: 'Spela damen till a5, schack',
        },
        e9: {
          say: 'Vit blockerar med springaren på c3. Slå springaren på e5.',
          instruction: 'Slå på e5 med damen',
        },
        e10: {
          say: 'En pjäs för en bonde. Draget som gör allt möjligt är vits d3: utan det var a5 ingen schack, och fällan fanns inte.',
        },
        e11: {
          say: 'Du spelar vit. Den svarta springaren har just gått tillbaka till e7, och bonden på e5 ser gratis ut. Ta den inte.',
        },
        e12: {
          say: 'Rockera. Du struntar i den förgiftade bonden och gömmer kungen: det svart just har gett dig är ett tempo, inte en bonde.',
          instruction: 'Rockera kort',
          hint: 'Bonden på e5 är ett bete. Spela ställningens sundaste drag.',
        },
        e13: {
          say: 'Din kung är säker, motståndarens springare har förlorat två drag, och bonden på e5 faller senare på goda villkor. Regeln: en bonde som erbjuds genom ett drag som ser dåligt ut är nästan alltid förgiftad.',
        },
      },
      'piege-siberien': {
        title: 'Sibiriska fällan',
        summary:
          'Mot Smith-Morra-gambiten möts din dam och en springare på h2. Matten kommer i drag tio.',
        opening: 'Sicilianskt, Smith-Morra-gambit',
        risk: 'Ingenting: du har redan en bonde mer',
        theme: 'Matt med understödd dam',
        caution:
          'Fällan slår bara igen om vit spelar h3 i drag nio. Den som kan Smith-Morra spelar g3 och du får ingenting, men bonden behåller du.',
        e1: {
          say: 'Smith-Morra-gambiten: vit ger en bonde för utveckling. Sibiriska fällan är straffet för att spela den utan att kunna den.',
        },
        e2: {
          say: 'Sicilianskt försvar.',
          instruction: 'Spela c5',
        },
        e3: {
          say: 'Vit spelar d4. Slå.',
          instruction: 'Slå på d4 med c-bonden',
        },
        e4: {
          say: 'Och där är gambiten: c3, som erbjuder en andra bonde för att öppna linjer. Vi tackar ja.',
        },
        e5: {
          say: 'Slå på c3.',
          instruction: 'Slå på c3 med d-bonden',
        },
        e6: {
          say: 'Vit slår tillbaka med springaren. Utveckla din.',
          instruction: 'Spela springaren till c6',
        },
        e7: {
          say: 'Spela e6. Stabilt, och det öppnar för kungslöparen.',
          instruction: 'Spela e6',
        },
        e8: {
          say: 'Vits löpare kommer till c4. Dam c7: hon ställer sig på diagonalen som går rakt mot h2, framför kungen när vit har rockerat.',
          instruction: 'Spela damen till c7',
          hint: 'Damen går ut till c7, på diagonalen c7-h2.',
        },
        e9: {
          say: 'Vit rockerar. Utveckla kungsspringaren.',
          instruction: 'Spela springaren till f6',
        },
        e10: {
          say: 'Vit spelar dam e2. Nu betet: springaren till g4. Den försvarar rutan h2, dit din dam vill.',
          instruction: 'Spela springaren till g4',
          hint: 'Springaren på f6 hoppar till g4. Titta på vilken ruta den försvarar när den kommer fram.',
        },
        e11: {
          say: 'Vit spelar h3 för att jaga bort den. Det är felet: bonden lämnar h2, och damen behöver bara landa där, förutsatt att du vinner ett tempo.',
        },
        e12: {
          say: 'Springare d4. Du backar inte: du angriper vits dam och vinner precis det tempo du behöver.',
          instruction: 'Spela springaren från c6 till d4',
          hint: 'Springaren på c6 hoppar till d4 och angriper damen på e2.',
        },
        e13: {
          say: 'Vit slår springaren. Dam h2: springaren på g4 försvarar henne, kungen kan inte slå. Matt.',
          instruction: 'Spela damen till h2',
        },
        e14: {
          say: 'Två pjäser räcker, om den ena försvarar rutan där den andra landar. Det är schackets lönsammaste mönster, och du kommer att se det överallt.',
        },
        e15: {
          say: 'Du spelar vit. Motståndarens springare har just landat på g4, och damen siktar på h2. Draget h3 förlorar direkt.',
        },
        e16: {
          say: 'Spela g3. Bonden kliver in i diagonalen c7-h2: damen har ingen väg kvar, och fällan finns inte längre.',
          instruction: 'Spela g3',
          hint: 'Jaga inte springaren. Skär av damens diagonal.',
        },
        e17: {
          say: 'Hotet är borta och du kan fortsätta med din gambit. Minns det allmänna svaret: mot en dam och en pjäs i samverkan är det bättre att stänga linjen än att jaga pjäsen.',
        },
      },
      'piege-francaise-avance': {
        title: 'Fällan i Franskt avancemang',
        summary:
          'Du angriper bonden på d4 tre gånger. Utvecklar vit löparen till d3 rasar kedjan och du vinner en bonde.',
        opening: 'Franskt försvar, avancemangsvarianten',
        risk: 'Ingenting',
        theme: 'Överbelastad försvarare',
        caution:
          'Fällan vinner en bonde, inte en pjäs. Däremot dyker den upp hela tiden, och förlustdraget Ld3 är fullkomligt naturligt.',
        e1: {
          say: 'Franskt avancemang. Vit låser centrum, och hela partiet kretsar kring en enda bonde: den på d4.',
        },
        e2: {
          say: 'Franskt börjar med e6.',
          instruction: 'Spela e6',
        },
        e3: {
          say: 'Och d5, som utmanar centrum.',
          instruction: 'Spela d5',
        },
        e4: {
          say: 'Vit spelar e5 och stänger centrum. Bonden på e5 försvaras av d4, och d4 är hela variantens verkliga mål.',
        },
        e5: {
          say: 'Angrip basen: c5.',
          instruction: 'Spela c5',
        },
        e6: {
          say: 'Vit försvarar med c3. Lägg till en angripare: springare c6.',
          instruction: 'Spela springaren till c6',
        },
        e7: {
          say: 'Och den tredje: dam b6. Bonden på d4 är angripen tre gånger och försvarad två.',
          instruction: 'Spela damen till b6',
          hint: 'Damen går ut till b6, på diagonalen som siktar på d4 och f2.',
        },
        e8: {
          say: 'Här är felet: löparen till d3. Det ser ut som utveckling, men den skymmer den egna damens försvar av d4, och springaren står kvar på b1.',
        },
        e9: {
          say: 'Slå på d4.',
          instruction: 'Slå på d4 med c-bonden',
        },
        e10: {
          say: 'Vit slår tillbaka med c-bonden. Slå igen, med springaren.',
          instruction: 'Slå på d4 med springaren',
          hint: 'Springaren på c6 slår på d4, även om den genast blir slagen.',
        },
        e11: {
          say: 'Och du slår tillbaka med damen. Hon landar på d4 och träffar löparen på d3 i förbifarten.',
          instruction: 'Slå tillbaka på d4 med damen',
        },
        e12: {
          say: 'En ren bonde, och vits löpare måste fortfarande flytta. Mekanismen: räkna en bondes angripare och försvarare, och slå till i samma ögonblick som räkningen tippar över.',
        },
        e13: {
          say: 'Du spelar vit. Bonden på d4 är angripen tre gånger. Ld3 förlorar en bonde. Hitta draget som håller räkningen.',
        },
        e14: {
          say: 'Löpare e2. Blygsamt, men den blockerar inte d3 och tar ingen försvarare från d4.',
          instruction: 'Spela löparen till e2',
          hint: 'Löparen på f1 går ut, men inte till rutan som ser mest aktiv ut.',
        },
        e15: {
          say: 'Räkningen går ihop och ställningen är spelbar. Kom ihåg: i en stängd struktur är den mest aktiva rutan inte alltid den rätta, det är antalet försvarare som avgör.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Fällan i antagen damgambit',
        summary:
          'Svart tar din bonde på c4 och försöker behålla den med b5. Två drag senare tar du tornet.',
        opening: 'Antagen damgambit',
        risk: 'En bonde',
        theme: 'Öppen långdiagonal',
        caution:
          'Fällan slår bara igen om svart spelar b5 och sedan slår tillbaka på b5 med c-bonden. En noggrann spelare ger tillbaka bonden, och ingenting händer.',
        e1: {
          say: 'Damgambit: du erbjuder bonden på c4. Att ta den går utmärkt, att försöka behålla den gör det inte.',
        },
        e2: {
          say: 'Vi börjar med d4.',
          instruction: 'Spela d4',
        },
        e3: {
          say: 'Och c4, gambiten. Svart slår.',
          instruction: 'Spela c4',
        },
        e4: {
          say: 'Spela e3, i lugn och ro. Du förbereder att ta tillbaka bonden med löparen, och väntar för att se om svart försöker behålla den.',
          instruction: 'Spela e3',
          hint: 'Ett blygsamt bondedrag som öppnar diagonalen för löparen på f1.',
        },
        e5: {
          say: 'Och där är b5. Svart vill behålla bonden till varje pris. Titta på följden: rutan b7 är tom, och långdiagonalen går till tornet på a8.',
        },
        e6: {
          say: 'a4. Du angriper kedjan vid basen.',
          instruction: 'Spela a4',
        },
        e7: {
          say: 'Svart försvarar med c6. Slå på b5.',
          instruction: 'Slå på b5 med a-bonden',
        },
        e8: {
          say: 'Svart slår tillbaka med c-bonden, och det är det avgörande felet. Nu är rutan c6 också tom: diagonalen f3-a8 är helt fri.',
        },
        e9: {
          say: 'Dam f3. Hon ser tornet på a8 tvärs över brädet.',
          instruction: 'Spela damen till f3',
          hint: 'Damen går ut till f3, på diagonalen via e4, d5, c6 och b7.',
        },
        e10: {
          say: 'Svart blockerar med springaren på c6, men ingen försvarar den. Slå den med schack.',
          instruction: 'Slå på c6 med damen',
        },
        e11: {
          say: 'Svart blockerar med löparen på d7. Slå tornet.',
          instruction: 'Slå på a8 med damen',
        },
        e12: {
          say: 'Ett torn för en bonde. Lärdomen gäller varje gambit: problemet är inte bonden du tog, det är raden av bondedrag du hittar på för att behålla den.',
        },
        e13: {
          say: 'Du spelar svart, du har bonden på c4, och vit spelar a4. Att försvara med c6 öppnar diagonalen. Det finns något mycket bättre.',
        },
        e14: {
          say: 'Spela e6. Du släpper bonden och utvecklar dig: så har antagen damgambit alltid spelats.',
          instruction: 'Spela e6',
          hint: 'Sluta försvara bonden. Öppna för kungslöparen.',
        },
        e15: {
          say: 'Vit får tillbaka bonden, din ställning är sund, och tornet på a8 står kvar. En bonde som ges tillbaka i rätt ögonblick är bättre än en som behålls i fel.',
        },
      },
      'piege-ecossaise': {
        title: 'Fällan i Skotskt parti',
        summary:
          'Vit byter på c6 för tidigt. Din dam träffar f2 och springaren samtidigt, och du kommer ut med en bonde mer medan vits kung sitter fast i mitten.',
        opening: 'Skotskt parti',
        risk: 'Ingenting',
        theme: 'Dubbelangrepp med damen',
        caution:
          'Fällan vinner en bonde och tar ifrån vit rätten att rockera, men ingen pjäs. Vit har ett bättre försvar än det som visas här: vinsten är blygsam men verklig.',
        e1: {
          say: 'Skotskt öppnar centrum mycket tidigt. Det ger båda sidor spel, och det lämnar en ömtålig ruta: f2.',
        },
        e2: {
          say: 'Svara i centrum.',
          instruction: 'Spela e5',
        },
        e3: {
          say: 'Försvara din bonde.',
          instruction: 'Spela springaren till c6',
        },
        e4: {
          say: 'Vit spelar d4, Skotskt parti. Slå.',
          instruction: 'Slå på d4 med e-bonden',
        },
        e5: {
          say: 'Vit slår tillbaka med springaren. Löpare c5: den går ut och siktar på f2, den svagaste rutan i vits läger.',
          instruction: 'Spela löparen till c5',
        },
        e6: {
          say: 'Och här är felet: vit byter på c6. Det ser harmlöst ut, men det försummar försvaret av f2 och lämnar en springare oskyddad.',
        },
        e7: {
          say: 'Dam f6. Hon angriper f2 och springaren på c6 i ett drag.',
          instruction: 'Spela damen till f6',
          hint: 'Damen går ut till f6: titta på f-linjen och sjätte raden.',
        },
        e8: {
          say: 'Vit försvarar f2 med damen på d2. Springaren på c6 är nu helt oskyddad, men det finns något bättre än att slå den.',
        },
        e9: {
          say: 'Slå på f2 med schack. Du ger bort damen, och du vet vad du får tillbaka.',
          instruction: 'Slå på f2 med damen, schack',
          hint: 'Räkna pjäserna som kommer att falla innan du bedömer draget.',
        },
        e10: {
          say: 'Vit slår tillbaka. Löpare f2, schack igen, och den här gången tar du vits dam.',
          instruction: 'Slå på f2 med löparen',
        },
        e11: {
          say: 'Kungen slår tillbaka. Och nu tar du tillbaka springaren på c6.',
          instruction: 'Slå på c6 med d-bonden',
        },
        e12: {
          say: 'Summera: en bonde mer, vits kung i mitten och aldrig mer någon rockad. Det är lite, och det är mycket: på den här nivån förlorar en orockerad kung ofta av sig själv.',
        },
        e13: {
          say: 'Du spelar vit, springare på d4, svart löpare på c5. Att byta på c6 skänker bort en bonde. Utveckla i stället.',
        },
        e14: {
          say: 'Löpare e3. Du försvarar springaren på d4, stärker indirekt f2 och erbjuder byte av löparen som stör dig.',
          instruction: 'Spela löparen till e3',
          hint: 'Utveckla damlöparen och stöd samtidigt springaren på d4.',
        },
        e15: {
          say: 'Den svarta damen kommer till f6, men f2 är täckt och ingenting hänger. Kom ihåg: ett byte som ”förenklar” är ofta en tempogåva; kontrollera vad det slutar försvara.',
        },
      },
    },
    repertoire: {
      title: 'Att förstå öppningarna',
      description:
        'De sex öppningar du möter oftast, förklarade genom idéerna och inte genom varianterna. Målet: att veta vad du ska göra i drag 8, även när motståndaren har spelat något annat än boken.',
      italienne: {
        title: 'Italienskt parti',
        summary: 'Den äldsta, den naturligaste. Varje pjäs mot centrum, inga omvägar.',
        e1: {
          say: 'Italienskt är den rakaste utveckling som finns. Bonde i centrum, springare, löpare. Tre drag, tre principer uppfyllda.',
        },
        e2: {
          say: 'Börja med kungsbonden.',
          instruction: 'Spela e4',
        },
        e3: {
          say: 'Springare f3. Den angriper bonden på e5 och har ögonen på centrum.',
          instruction: 'Spela springaren till f3',
        },
        e4: {
          say: 'Och nu draget som gett öppningen dess namn: löpare c4. Den siktar på f7, den svagaste rutan i det svarta lägret så länge kungen inte har rockerat.',
          instruction: 'Spela löparen till c4',
          hint: 'Löparen på f1 går ut längs diagonalen till c4.',
        },
        e5: {
          say: 'Där är den typiska ställningen. Båda sidor har en bonde i centrum och en springare och en löpare ute. Det här är Giuoco Piano, ”det lugna spelet”.',
        },
        e6: {
          say: 'Vits idé härifrån: rockera, spela c3 och d4 och bygga ett stort bondecentrum. Svarts idé: samma sak spegelvänt, med c6 och d5.',
        },
        e7: {
          say: 'Fällan att känna till: spela aldrig damen till h5 i hopp om en snabb matt. Svart parerar och jagar damen medan pjäserna utvecklas. Du förlorar tre tempon, motståndaren vinner tre.',
        },
      },
      espagnole: {
        title: 'Spanskt parti',
        summary: 'Den mest spelade öppningen på högsta nivå i hundrafemtio år.',
        e1: {
          say: 'Samma början som i Italienskt, men löparen går till b5 i stället för c4. Den lilla ändringen förvandlar hela partiet.',
        },
        e2: {
          say: 'Spela löparen till b5. Den angriper springaren på c6, som försvarar bonden på e5.',
          instruction: 'Spela löparen till b5',
        },
        e3: {
          say: 'Svart svarar nästan alltid a6 för att jaga bort löparen. Det är Morphys drag, och det är en fråga: slår löparen, eller går den tillbaka?',
        },
        e4: {
          say: 'Att slå på c6 ger svart dubbelbönder men också löparparet: det är avbytesvarianten, spelbar och enkel. Att gå tillbaka till a4 behåller spänningen: det är huvudvarianten, och alla världsmästare har spelat den.',
        },
        e5: {
          say: 'Den djupa idén i Spanskt: hotet mot c6 är inte omedelbart, för slår du bonden på e5 direkt tas materialet tillbaka på d4. Det är ett **långsiktigt** tryck som besvärar svart i tjugo drag.',
        },
        e6: {
          say: 'Kom framför allt ihåg det här: i Spanskt spelar vit långsamt. c3, d3, Sbd2, Sf1, Sg3: springaren går runt hela brädet för att delta i angreppet. Det kallas den spanska manövern.',
        },
      },
      sicilienne: {
        title: 'Sicilianskt försvar',
        summary: 'Det mest stridslystna svaret på 1.e4. Obalans från allra första draget.',
        e1: {
          say: 'Mot 1.e4 svarar Sicilianskt c5. Inte e5, som ger ett symmetriskt spel, utan c5, som skapar obalans direkt.',
        },
        e2: {
          say: 'Spela c5. Det här enda draget öppnar dörren till tusentals varianter, men idén bakom är alltid densamma.',
          instruction: 'Spela bonden till c5',
        },
        e3: {
          say: 'Varför c5 och inte e5? För att c-bonden angriper d4 utan att stänga den svarta löparens diagonal, och framför allt för att svart efter bytet på d4 har två centrumbönder mot en.',
        },
        e4: {
          say: 'Efter d4 cxd4 slår vit tillbaka med springaren. Titta på strukturen: svart har bytt en flygelbonde mot en centrumbonde. Det är en liten men bestående vinst.',
        },
        e5: {
          say: 'I gengäld ligger vit före i utvecklingen och har den öppna d-linjen. Sicilianskt är ett vad: strukturell vinst mot tid.',
        },
        e6: {
          say: 'Vit angriper oftast på kungsflygeln, svart på damflygeln längs c-linjen. Två kapplöpningar sida vid sida, och det är därför partierna blir så skarpa.',
        },
        e7: {
          say: 'Är du nybörjare räcker det att minnas: spela c5, d6, Sf6, Sc6, e6, sedan Le7 och rockera. Det är Scheveningen-uppställningen, och den håller mot allt.',
        },
      },
      francaise: {
        title: 'Franskt försvar',
        summary: 'Stadigt som en klippa, med ett enda fel, och en plan för att rätta till det.',
        e1: {
          say: 'Franskt svarar e6 på 1.e4. Ett blygsamt drag som förbereder d5 för att genast utmana centrum.',
        },
        e2: {
          say: 'Spela e6. Ett stillsamt drag, men det förbereder det verkliga svaret i nästa.',
          instruction: 'Spela bonden till e6',
        },
        e3: {
          say: 'Och nu d5, det egentliga draget i Franskt: svart angriper det vita centrumet rakt på.',
          instruction: 'Spela bonden till d5',
        },
        e4: {
          say: 'Strukturen är mycket stabil: två bönder som försvarar varandra. Men den har ett berömt fel: löparen på ljusa rutor är instängd bakom sina egna bönder på e6 och d5.',
        },
        e5: {
          say: 'Den kallas ”den dåliga franska löparen”. Hela svarts plan är att hitta en väg ut åt den: antingen b6 och La6, eller f6 för att öppna diagonalen.',
        },
        e6: {
          say: 'Svarts andra plan är densamma varje gång: angrip basen i den vita bondekedjan med c5. I Franskt kommer c5 förr eller senare nästan alltid.',
        },
      },
      'gambit-dame': {
        title: 'Damgambit',
        summary:
          'En erbjuden bonde som egentligen inte erbjuds. Den stabilaste öppningen efter 1.d4.',
        e1: {
          say: 'Efter 1.d4 d5 spelar vit c4. Det kallas gambit, men ordet används löst: bonden ges inte bort på riktigt.',
        },
        e2: {
          say: 'Spela c4 och angrip bonden på d5 från sidan. Det är Damgambit.',
          instruction: 'Spela bonden till c4',
        },
        e3: {
          say: 'Slår svart på c4 tar vit lätt tillbaka bonden med e3 och sedan Lxc4. Under tiden har vit tagit centrum. Att slå är alltså inte att vinna en bonde, det är att ge upp centrum.',
        },
        e4: {
          say: 'Den verkliga frågan till svart är: hur försvarar man d5? Med e6 blir det avböjd damgambit, stabil men löparen stängs in. Med c6 blir det Slaviskt, där löparen förblir fri.',
        },
        e5: {
          say: 'Vits plan är densamma i alla varianterna: Sc3, Sf3, Lg5 med bindning, e3, Ld3, rockad och sedan e4 i rätt ögonblick för att öppna centrum.',
        },
        e6: {
          say: 'Minns den allmänna principen för 1.d4: de här partierna är långsammare än 1.e4-partier. Du manövrerar, förbättrar pjäserna, och fördelen byggs upp på tjugo drag i stället för tio.',
        },
      },
      'est-indienne': {
        title: 'Kungsindiskt försvar',
        summary: 'Att låta motståndaren få centrum… för att riva det desto bättre sedan.',
        e1: {
          say: 'Kungsindiskt vänder upp och ner på allt vi har lärt oss: svart låter med flit vit ta hela centrum.',
        },
        e2: {
          say: 'Springare f6 först.',
          instruction: 'Spela springaren till f6',
        },
        e3: {
          say: 'Sedan g6, för att förbereda löparens fianchetto.',
          instruction: 'Spela bonden till g6',
        },
        e4: {
          say: 'Och löparen till g7. Den sveper över långdiagonalen, rakt mot centrum och den vita damflygeln.',
          instruction: 'Spela löparen till g7',
        },
        e5: {
          say: 'Där är idén: löparen på g7 och springaren på f6 trycker på det vita centrumet på avstånd. Svart ockuperar det inte utan siktar på det.',
        },
        e6: {
          say: 'Svarts klassiska plan: rockera, spela d6 och sedan e5 för att slå till mot centrum. Stänger vit med d5 drar svart igång f5, f4, g5 och angriper kungen. Det är några av schackets våldsammaste partier.',
        },
        e7: {
          say: 'Se upp: det är en krävande öppning. Den kräver att du väntar medan motståndaren bygger, utan att få panik. Ta upp den först när du känner dig hemma i stängda ställningar.',
        },
      },
    },
    ouverture: {
      title: 'Att öppna väl',
      description:
        'Tre principer räcker för att spela de första tio dragen i vilket parti som helst på ett bra sätt, utan att lära sig en enda variant utantill.',
      'principes-ouverture': {
        title: 'De tre principerna',
        summary: 'Centrum, utveckling, kungens säkerhet. Allt annat följer av det.',
        e1: {
          say: 'Öppningen har tre mål, och bara tre. Ta centrum. Få ut pjäserna. Sätt kungen i säkerhet. Om dina tio första drag tjänar de tre målen spelar du bra.',
        },
        e2: {
          say: 'Första principen: centrum. Flytta en centrumbonde två rutor. Spela e4.',
          instruction: 'Spela bonden till e4',
          hint: 'Bonden på e2 går två rutor.',
        },
        e3: {
          say: 'Utmärkt. Bonden kontrollerar d5 och f5, och den öppnar diagonalen för både löparen och damen. Ett drag, tre fördelar.',
        },
        e4: {
          say: 'Andra principen: utveckling. Ta ut en lätt pjäs mot centrum. Springaren till f3 är det naturligaste draget: den angriper redan bonden på e5.',
          instruction: 'Spela springaren till f3',
          hint: 'Springaren på g1 hoppar till f3.',
        },
        e5: {
          say: 'Fortsätt: ta ut löparen. På c4 siktar den på f7, den svagaste punkten i det svarta lägret i början av partiet.',
          instruction: 'Spela löparen till c4',
          hint: 'Löparen på f1 kommer ut längs diagonalen.',
        },
        e6: {
          say: 'Tredje principen: säkerhet. Båda pjäserna på kungsflygeln är ute, så du kan rockera. Gör det nu.',
          instruction: 'Rockera kort',
          hint: 'Ta kungen och ställ honom på g1.',
        },
        e7: {
          say: 'På fyra drag har du en bonde i centrum, två utvecklade pjäser och en kung i säkerhet. Det är en perfekt öppning, och du har inte lärt dig något utantill.',
        },
      },
      'erreurs-ouverture': {
        title: 'De fyra klassiska felen',
        summary: 'Det som varje nybörjare gör, och varför det kostar så mycket.',
        e1: {
          say: 'Fel nummer ett: att ta ut damen för tidigt. Det lockar, hon är ju stark. Vi ser vad som händer.',
        },
        e2: {
          say: 'Vit spelar damen till h5. Hon hotar matt på f7, men svart parerar lätt och jagar henne sedan medan pjäserna utvecklas med tempovinst.',
        },
        e3: {
          say: 'Svart tar ut en springare och försvarar samtidigt. Svart utvecklas, vit gör det inte. Varje drag som jagar damen ger svart ett tempo.',
        },
        e4: {
          say: 'Fel nummer två: att flytta samma pjäs två gånger i öppningen. Varje drag ska få ut en **ny** pjäs. Åtta pjäser ska utvecklas, och du har bara ungefär tio drag på dig.',
        },
        e5: {
          say: 'Fel nummer tre: onödiga bondedrag på kanterna. a3 och h3 utvecklar ingenting, tar inget centrum och försvagar ställningen lite. Två bortkastade drag.',
        },
        e6: {
          say: 'Fel nummer fyra: att flytta kungen. Han blir inte bara kvar i centrum, han förlorar rätten att rockera för gott. Partiet blir mycket obekvämt.',
        },
        e7: {
          say: 'Kom bara ihåg det här: en ny pjäs varje drag, mot centrum, och rockad före drag tio. Bara det besparar dig åttio procent av alla dåliga öppningar.',
        },
      },
    },
    milieu: {
      title: 'Mittspelet',
      description:
        'Pjäserna är ute, kungen är i säkerhet… och nu då? Så hittar du en plan i stället för att spela på måfå.',
      'colonnes-ouvertes': {
        title: 'Öppna linjer',
        summary: 'En linje utan bönder är en motorväg. Den tillhör tornen.',
        e1: {
          say: 'En öppen linje är en linje helt utan bönder, både vita och svarta. Här har d-linjen just öppnats: det är vägen in i motståndarens läger.',
        },
        e2: {
          say: 'Ställ ditt torn där. I mittspelet och i slutspelet är ett torn på en öppen linje värt mycket mer än ett torn instängt bakom sina egna bönder.',
          instruction: 'Spela ett torn till d1',
          hint: 'För ett av tornen till d1, bakom din dam.',
        },
        e3: {
          say: 'Principen går längre än så: två dubblerade torn på samma öppna linje går nästan inte att stå emot. Och ett torn som når sjunde raden äter bönder där.',
        },
        e4: {
          say: 'När ingen linje är öppen, leta efter en **halvöppen** linje: ingen egen bonde, men en av motståndarens. Den bonden blir ett fast mål.',
        },
      },
      'avant-poste': {
        title: 'Utposten',
        summary: 'En framskjuten ruta där ingen kan jaga bort din springare. Varje pjäs dröm.',
        e1: {
          say: 'En utpost är en framskjuten ruta i motståndarens läger, skyddad av en av dina bönder, som ingen motståndarbonde någonsin kan angripa.',
        },
        e2: {
          say: 'Här står springaren på e5 på en utpost: ingen svart bonde kan jaga bort den, för de svarta d- och f-bönderna har redan passerat eller är borta. Den blir kvar där hela partiet.',
        },
        e3: {
          say: 'En springare på en utpost mitt i motståndarens läger är ofta värd ett torn. Leta alltid efter sådana rutor: de dyker upp så fort motståndaren flyttar fram sina bönder.',
        },
      },
      'securite-roi': {
        title: 'Kungens säkerhet',
        summary: 'Tre orörda bönder framför honom, annars kommer angreppet.',
        e1: {
          say: 'En rockerad kung med sina tre bönder orörda framför sig är mycket svår att angripa. Den uppställningen ska du bevara.',
        },
        e2: {
          say: 'Varje bonde som går fram framför kungen skapar en bestående svaghet. Här har g6 försvagat rutorna f6 och h6, och framför allt långdiagonalen.',
        },
        e3: {
          say: 'En enkel regel: flytta bönderna framför din kung bara om du måste, eller för att göra en lucka. Varje sådant drag är en dörr du öppnar.',
        },
        e4: {
          say: 'Och omvänt: när du angriper en kung, räkna hans försvarare. Har du fler anfallande pjäser än han har försvarare omkring sig, gå till angrepp. Annars förbättrar du pjäserna först.',
        },
      },
    },
    finale: {
      title: 'Slutspel',
      description:
        'Få pjäser, mycket precision. Det är här jämna partier vinns, och det är just det här de flesta klubbspelare aldrig har lärt sig.',
      'roi-actif': {
        title: 'Kungen blir en pjäs',
        summary: 'Hela partiet har han gömt sig. I slutspelet går han till fronten.',
        e1: {
          say: 'Så länge damerna finns på brädet gömmer sig kungen. Så fort de försvinner ändras allt: kungen blir en anfallspjäs, ungefär lika stark som en springare.',
        },
        e2: {
          say: 'I slutspelet är den första reflexen alltid densamma: för kungen till centrum. En kung i centrum når båda flyglarna, en kung i hörnet kommer alltid för sent.',
        },
        e3: {
          say: 'Gå med kungen mot centrum.',
          instruction: 'Flytta fram kungen',
          hint: 'Kungen tar ett steg mot centrum.',
        },
        e4: {
          say: 'Den som glömmer att aktivera kungen i slutspelet förlorar ställningar som går utmärkt att hålla. Det är nog det dyraste felet från 1200 Elo och uppåt.',
        },
      },
      opposition: {
        title: 'Oppositionen',
        summary: 'Kungarnas duell som avgör varje bondeslutspel.',
        e1: {
          say: 'Två kungar mitt emot varandra med en ruta emellan: det är oppositionen. Och här är paradoxen: den som **måste** dra förlorar den, för han tvingas ge vika.',
        },
        e2: {
          say: 'Här är vit vid draget, så svart har oppositionen. Den vita kungen måste kliva åt sidan, och den svarta går fram.',
        },
        e3: {
          say: 'Därför är den avgörande. Kung och bonde mot kung: behåller den försvarande kungen oppositionen framför bonden är partiet remi. Tappar han den går bonden igenom.',
        },
        e4: {
          say: 'Tekniken för att vinna: flytta fram **kungen** före bonden. Kungen öppnar vägen, bonden följer efter. Att börja med bonden är det klassiska felet som gör en vinst till remi.',
        },
        e5: {
          say: 'Minns formeln: i ett bondeslutspel går kungen först. Alltid.',
        },
      },
      'regle-du-carre': {
        title: 'Kvadratregeln',
        summary: 'En enda blick säger dig om kungen hinner ikapp bonden.',
        e1: {
          say: 'Din bonde på a2 vill förvandlas. Den svarta kungen på h4 är långt borta. Hinner han ikapp? Det finns ett knep för att svara på en sekund, utan att räkna.',
        },
        e2: {
          say: 'Rita en kvadrat med ena sidan från bonden till förvandlingsrutan. Här från a2 till a8: sex rutor. Kvadraten är alltså sex gånger sex, från a2 till f8.',
        },
        e3: {
          say: 'Regeln: står motståndarkungen **inuti** kvadraten, eller kan kliva in i den, hinner han ikapp bonden. Står han utanför och du är vid draget går bonden igenom.',
        },
        e4: {
          say: 'Här står den svarta kungen på h4, utanför kvadraten. Flyttar du bonden hinner han aldrig ikapp. En geometrisk regel, ingen beräkning.',
        },
        e5: {
          say: 'Se upp: kvadraten krymper med varje bondedrag, men en bonde som startar på andra raden får gå två rutor, så då räknas kvadraten från tredje raden.',
        },
      },
      'pion-passe': {
        title: 'Fribonden',
        summary:
          'Ingen motståndarbonde kan stoppa den längre. I slutspelet är den värd sin vikt i guld.',
        e1: {
          say: 'En fribonde är en bonde som ingen motståndarbonde längre kan stoppa: varken på sin egen linje eller på linjerna intill. Den behöver bara springa.',
        },
        e2: {
          say: 'I slutspelet tvingar en fribonde motståndaren att binda en pjäs vid att bevaka den. Det är en enorm fördel, även om den aldrig förvandlas.',
        },
        e3: {
          say: 'Ännu bättre: den **skyddade** fribonden, som stöds av en annan bonde. Motståndaren kan varken ta den eller blockera den varaktigt med kungen.',
        },
        e4: {
          say: 'Och Tarraschs regel, som du absolut ska minnas: tornen hör hemma **bakom** fribönderna. Bakom din egen för att skjuta på, bakom motståndarens för att hålla tillbaka.',
        },
      },
      'finales-de-tours': {
        title: 'Tornslutspel',
        summary:
          'Philidor för att rädda remin, Lucena för att vinna. De två ställningarna att kunna utantill.',
        e1: {
          say: 'Nästan hälften av alla slutspel är tornslutspel, och två ställningar ger dig kärnan. Här är den första, Philidors ställning. Du försvarar med svart, en bonde mindre. Din kung står framför bonden. Ditt torn håller din tredje rad, här den sjätte: den vita kungen kommer inte fram.',
        },
        e2: {
          say: 'Vit hade bara ett sätt att komma vidare: att flytta bonden. Men nu har kungen inget skydd framför sig. Det är signalen: tornet lämnar sjätte raden och går hela vägen ner för att schacka bakifrån.',
          instruction: 'Dra ner tornet hela vägen',
          hint: 'Tornet går ner längs b-linjen, så långt från den vita kungen som möjligt: till b1.',
        },
        e3: {
          say: 'Den vita kungen närmar sig och hotar matt på a8. Ingen panik: schacka bakifrån.',
          instruction: 'Schacka på f-linjen',
          hint: 'Tornet glider längs första raden, från b1 till f1: schack mot den vita kungen.',
        },
        e4: {
          say: 'Och så fortsätter du: schack, schack, schack. Den vita kungen har ingenstans att gömma sig, bonden står nu framför och skyddar honom inte längre. Går han undan för schackarna faller bonden. Det är remi. Kom ihåg: tornet på sjätte raden så länge bonden inte har nått den, och hela vägen ner så fort den gör det.',
        },
        e5: {
          say: 'Andra ställningen, Lucena. Den här gången anfaller du med vit. Din bonde är ett steg från förvandling och kungen står framför den. Tornet hindrar den svarta kungen från att passera f-linjen. Problemet: din kung är instängd. Kliver han ut jagas han av det svarta tornets schackar.',
        },
        e6: {
          say: 'Lösningen kallas att bygga bron. Innan kungen går ut för du upp tornet till fjärde raden. Där blir det ett skydd längre fram.',
          instruction: 'För upp tornet till f4',
          hint: 'Tornet går från f1 till f4 och stannar på f-linjen.',
        },
        e7: {
          say: 'Nu kliver kungen ut.',
          instruction: 'För ut kungen till e7',
          hint: 'Kungen går till e7, bredvid sin bonde, som förblir skyddad.',
        },
        e8: {
          say: 'Schack. Din kung går i sicksack ner mot sitt torn och släpper aldrig bonden.',
          instruction: 'Spela kungen till d6',
          hint: 'På d6 vaktar kungen fortfarande bonden på d7.',
        },
        e9: {
          say: 'En schack till. Sicksacken fortsätter.',
          instruction: 'Spela kungen till e6',
          hint: 'På e6 vaktar kungen fortfarande bonden på d7.',
        },
        e10: {
          say: 'En gång till. Bara ett steg kvar.',
          instruction: 'Spela kungen till d5',
          hint: 'Kungen går till d5. Precis bakom ligger rutan d4 på ditt torns rad.',
        },
        e11: {
          say: 'Det var därför tornet väntade på fjärde raden. Ställ det emellan: det är bron. Med kungens skydd stoppar det schackarna för gott.',
          instruction: 'Ställ tornet emellan på d4',
          hint: 'Tornet glider från f4 till d4, mellan din kung och det svarta tornet.',
        },
        e12: {
          say: 'Inga fler schackar: bonden förvandlas. Minns de två metoderna. I försvar, Philidor: tornet på sjätte raden, sedan hela vägen ner så fort bonden går fram. I anfall, Lucena: tornet till fjärde raden, sedan kliver kungen ut och tornet bygger bron.',
        },
      },
    },
    tactique: {
      title: 'Taktik',
      description:
        'Motiven som vinner material. Det här är kapitlet som lyfter en spelare under 1500 allra mest: de flesta partier förloras på en av de här sex sakerna.',
      'piece-en-prise': {
        title: 'Den hängande pjäsen',
        summary: 'Den vanligaste orsaken till förlorade partier. En reflex på två sekunder räcker.',
        e1: {
          say: 'En hängande pjäs är en angripen pjäs som ingen försvarar. Här angrips den svarta bonden på e5 av springaren, och ingen svart pjäs skyddar den.',
        },
        e2: {
          say: 'Ta den. Den är gratis.',
          instruction: 'Slå bonden på e5',
          hint: 'Springaren hoppar från f3 till e5.',
        },
        e3: {
          say: 'Det är reflexen du ska bygga upp. Ställ dig två frågor före **varje** drag. Ett: vad angriper motståndaren? Två: vad lämnas oskyddat?',
        },
        e4: {
          say: 'Men se upp: här har svart försvarat bonden med springaren på c6. Att slå nu vore ett vanligt byte, ingen present. En pjäs som är angripen **men försvarad** hänger inte.',
        },
      },
      fourchette: {
        title: 'Gaffeln',
        summary: 'En pjäs, två mål. Allt går inte att rädda.',
        e1: {
          say: 'En gaffel är en pjäs som angriper två på en gång. Springaren är mästare i alla klasser, för den hoppar och är svår att se komma.',
        },
        e2: {
          say: 'Titta: når springaren c7 angriper den kungen på e8 och tornet på a8 samtidigt.',
        },
        e3: {
          say: 'Din tur. Springaren står nu på b5, ett hopp från c7. Ställ den där och se vad som händer med svart.',
          instruction: 'Spela springaren till c7',
          hint: 'Från b5 hoppar springaren till c7: schack mot kungen, och tornet angrips samtidigt.',
        },
        e4: {
          say: 'Den svarta kungen var tvungen att svara på schacken. Han hade inget val, och det är hela styrkan i kungagaffeln: medan han räddar sig överger han tornet. Ta det.',
          instruction: 'Slå tornet på a8',
          hint: 'Springaren på c7 går och äter tornet på a8.',
        },
        e5: {
          say: 'Här är den andra situationen: gaffeln du **råkar ut för**. Den svarta springaren på c6 är ett hopp från e5 och d4. Varje gång en motståndarspringare närmar sig, leta efter rutorna där den kan nå två av dina pjäser.',
        },
        e6: {
          say: 'Den lönsammaste gaffeln är den som träffar kungen: motståndaren är **tvungen** att svara på schacken, och den andra pjäsen faller. Det kallas en kungagaffel.',
        },
      },
      clouage: {
        title: 'Bindningen',
        summary: 'En pjäs som sitter fast framför en värdefullare kan inte flytta längre.',
        e1: {
          say: 'Bindningen. En pjäs sitter fast framför en värdefullare: flyttar den, så faller den andra.',
        },
        e2: {
          say: 'Spela löparen till g5. Den siktar på springaren på f6, och precis bakom springaren står den svarta damen på d8.',
          instruction: 'Spela löparen till g5',
          hint: 'Löparen på c1 går upp längs diagonalen: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Där är bindningen. Springaren på f6 kan inte flytta utan att lämna ifrån sig damen. Den har blivit ett orörligt mål: angrip den så ofta du vill, den kommer inte undan.',
        },
        e4: {
          say: 'Det finns två sorters bindning. Den **relativa**, som springaren framför damen: pjäsen får flytta, men det kostar mycket.',
        },
        e5: {
          say: 'Och den **absoluta**: när det är kungen som står bakom. Då kan pjäsen inte flytta alls, det vore otillåtet. Här är springaren på c3 bunden av den svarta damen på b4.',
        },
        e6: {
          say: 'En reflex att skaffa sig: när en motståndarpjäs är bunden, angrip den en gång till. Den kan inte fly, och till slut faller den.',
        },
      },
      enfilade: {
        title: 'Spettet',
        summary: 'Bindningen baklänges: den värdefulla pjäsen står främst och måste flytta.',
        e1: {
          say: 'Spettet är en omvänd bindning: den värdefulla pjäsen främst, den mindre värdefulla bakom. Du angriper den första, den måste kliva undan, och du tar den andra.',
        },
        e2: {
          say: 'Här står den svarta kungen på e8 och det svarta tornet på d8, på samma rad. Ett vitt torn som kommer till den raden schackar kungen… och sneglar på tornet bakom honom.',
        },
        e3: {
          say: 'Samma sak längs en linje. Det vita tornet på a1 siktar på det svarta tornet på d1, men det är den vita kungen som står bakom. Låt aldrig det här hända.',
        },
        e4: {
          say: 'I praktiken letar du efter ett spett så fort två motståndarpjäser står i linje: samma rad, samma linje, samma diagonal. Vänj dig vid att kontrollera det varje drag.',
        },
      },
      decouverte: {
        title: 'Avdragsattacken',
        summary: 'En pjäs kliver åt sidan och öppnar för en annan. Två hot i ett drag.',
        e1: {
          say: 'Titta på den här linjen: det vita tornet på e1, springaren på e5 och den svarta kungen på e8. Alla tre på e-linjen.',
        },
        e2: {
          say: 'Springaren blockerar tornets linje. Kliver den åt sidan schackar tornet direkt. Och springaren går vart den vill: den kan slå något medan motståndaren tar hand om schacken.',
        },
        e3: {
          say: 'Skicka springaren till c6: det blir avdragsschack, och den angriper från sin nya ruta.',
          instruction: 'Spela springaren till c6',
          hint: 'Vilket springardrag som helst öppnar linjen. Välj ett.',
        },
        e4: {
          say: 'Det är spelets lönsammaste taktik, för motståndaren kan bara svara på ett hot i taget, och schacken går alltid först.',
        },
        e5: {
          say: 'Toppen av genren är dubbelschacken: springaren schackar **och** öppnar för tornet. Då fungerar inget försvar alls. Varken slå eller ställa emellan: kungen måste flytta, det är allt.',
        },
      },
      'elimination-defenseur': {
        title: 'Undanröj försvararen',
        summary: 'En väl försvarad pjäs? Börja med att bli av med vakten.',
        e1: {
          say: 'Bonden på e5 försvaras av springaren på c6. Du kan alltså inte bara ta den. Men vad händer om springaren försvinner?',
        },
        e2: {
          say: 'Det är hela idén: i stället för målet angriper du dess försvarare. När vakten är borta faller målet av sig självt.',
        },
        e3: {
          say: 'Därför börjar Spanskt parti med löparen till b5: den angriper springaren på c6, som försvarar bonden på e5. Ett indirekt hot, och det formar hela öppningen.',
        },
        e4: {
          say: 'När en motståndarpjäs är i vägen, banka inte på den. Fråga i stället: vem skyddar den? Och angrip den.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Schackar, slag, hot',
        summary: 'Rutinen med tre frågor som hittar vinnande drag. Kör den före varje drag.',
        e1: {
          say: 'Nu kan du motiven. Det svåra är att se dem i ett parti, där ingen säger till. För det finns en rutin i tre ord: **schackar**, **slag**, **hot**. I den ordningen, från det mest tvingande draget till det minst tvingande.',
        },
        e2: {
          say: 'Första ordet: schackar. Räkna upp alla, även de som ser dumma ut. Din dam har tre: på b3, på d5 och på d8. På d8 blir hon slagen. På b3 vinner hon ingenting. Och på d5?',
          instruction: 'Ge schacken som vinner något',
          hint: 'På d5 träffar damen kungen på g8 och, längs den andra diagonalen, tornet på a8.',
        },
        e3: {
          say: 'Kungen var tvungen att kliva undan. Andra ordet: slag. Vad är angripet och oskyddat? Tornet. Det är ditt.',
          instruction: 'Slå tornet på a8',
          hint: 'Damen går upp längs diagonalen, från d5 till a8.',
        },
        e4: {
          say: 'Ny ställning. Kör rutinen. Några schackar? Inga. Några slag? Inte heller. Då återstår tredje ordet: hot. Leta efter draget som angriper två saker på en gång. Titta på den svarta löparen och springaren, sida vid sida på samma rad.',
        },
        e5: {
          say: 'En vanlig bonde kan angripa båda. Vilken, och var?',
          instruction: 'Angrip löparen och springaren med en bonde',
          hint: 'Bonden på e4 går till e5: den träffar d6 och f6, och bonden på d4 skyddar den.',
        },
        e6: {
          say: 'Springaren kom undan. Löparen kunde inte komma undan samtidigt. Den är din.',
          instruction: 'Slå löparen på d6',
          hint: 'Bonden på e5 slår snett, på d6.',
        },
        e7: {
          say: 'Det är rutinen: schackar, slag, hot. Dina först, sedan motståndarens. I början går det långsamt. Efter några veckor tar det två sekunder, och du missar inga gafflar längre, varken dina eller andras.',
        },
      },
      defendre: {
        title: 'Att försvara sig',
        summary: 'En angripen pjäs? Fyra svar att pröva i tur och ordning.',
        e1: {
          say: 'Motståndaren hotar något. Du kan svara på fyra sätt: slå angriparen, blockera linjen, fly eller gå till motangrepp. Pröva dem i den ordningen. Här schackar den svarta springaren på c2 din kung och angriper tornet på a1.',
        },
        e2: {
          say: 'Första frågan: kan du slå angriparen? Flyr kungen så faller tornet. Men din dam når springaren.',
          instruction: 'Slå springaren',
          hint: 'Damen på d1 står precis bredvid springaren på c2.',
        },
        e3: {
          say: 'Andra svaret: blockera. Det svarta tornet schackar dig längs första raden. Du kan inte slå det, och kungen har ingen ruta. Du måste ställa en pjäs emellan.',
          instruction: 'Ställ löparen emellan på f1',
          hint: 'Löparen på d3 går tillbaka till f1. Slår tornet den, så slår din kung tornet.',
        },
        e4: {
          say: 'Tredje svaret: fly. Bonden på h6 angriper din löpare på g5. En bonde är värd en poäng: att försvara löparen är meningslöst, bytet skulle ändå kosta dig två poäng. För den i säkerhet.',
          instruction: 'För löparen i säkerhet',
          hint: 'Dra tillbaka löparen, till h4 eller f4 till exempel, eller byt den mot springaren på f6. Men inte till h6: där slår bonden på g7 den.',
        },
        e5: {
          say: 'Fjärde svaret, det finaste: motangrepp. Den svarta damen angriper ditt torn på a4. Du kan flytta det. Men leta först efter ett större hot än hennes: en schack som också angriper något annat.',
          instruction: 'Gå till motangrepp med schack',
          hint: 'Springaren hoppar till f6: schack mot kungen, och den träffar damen på d7.',
        },
        e6: {
          say: 'Kungen måste ta hand om schacken. Damen hann aldrig slå ditt torn. Nu är hon din.',
          instruction: 'Slå damen på d7',
          hint: 'Springaren på f6 hoppar till d7.',
        },
        e7: {
          say: 'Kom ihåg ordningen: slå, blockera, fly, motangrepp. Och framför allt: se hotet innan det slår till. Det är rutinen från förra lektionen, riktad mot motståndaren: fråga dig före varje drag vad motståndaren vill göra.',
        },
      },
      sacrifice: {
        title: 'Offret',
        summary: 'Att ge material för något bättre: tid, linjer, en blottad kung.',
        e1: {
          say: 'Ett offer är att med flit ge material för att få något annat: öppna en linje, blotta en kung, vinna tre tempon i utvecklingen.',
        },
        e2: {
          say: 'Det klassiska offret på f7: löparen offrar sig för att locka ut den svarta kungen ur skyddet. Tre poäng mot en bonde, men kungen hamnar mitt på brädet.',
        },
        e3: {
          say: 'Hur vet man om ett offer är riktigt? Räkna det du får **i drag**, inte i poäng. Behöver motståndaren tre drag för att få hem kungen har du tre drag på dig att föra fram dina pjäser.',
        },
        e4: {
          say: 'En försiktighetsregel för nybörjare: offra bara om du ser ända till slutet. Ett offer du inte kan motivera är inget offer, det är en förlorad pjäs.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — lär dig, spela och utvecklas i schack',
    ogTitle: 'Le Coup Parfait — schack, äntligen förklarat',
    androidApp: 'Android-appen',
    privacy: 'Integritetspolicy',
    deleteAccount: 'Radera ditt konto',
    installDesktop: 'Installera på datorn',
    about: 'Om',
    admin: 'Administration',
    friends: 'Vänner',
    analysis: 'Analysera ett parti',
    sharedAnalysis: 'Ett analyserat parti',
    learn: 'Lär dig',
    debut: 'Första vinsten',
    debutDesc:
      'Aldrig spelat schack? Pjäserna, matten och ett första vunnet parti, på några minuter.',
    levelTest: 'Nivåtest',
    tier: 'Din nivå',
    principles: 'Principer och checklista',
    career: 'Karriär',
    leaderboard: 'Rankning',
    community: 'Gemenskap',
    signIn: 'Inloggning',
    correspondence: 'Korrespondens',
    credits: 'Tack och licenser',
    editor: 'Ställningsredigerare',
    train: 'Träna',
    study: 'Studie',
    studies: 'Studier',
    endgames: 'Slutspel',
    glossary: 'Ordlista',
    playFriend: 'Spela mot någon',
    playLichess: 'Mot någon på Lichess',
    play: 'Spela',
    local: 'På samma skärm',
    computer: 'Mot datorn',
    computerDesc: 'Tjugofem nivåer, från allra första draget till stormästare.',
    liveGame: 'Parti i direktsändning',
    lesson: 'Lärparti',
    watch: 'Se ett parti',
    watchSomeone: 'Parti: {pseudo}',
    forgotten: 'Glömt lösenord',
    stakes: 'Vad öppningarna går ut på',
    openings: 'Öppningar',
    more: 'Allt annat',
    settings: 'Inställningar',
    puzzles: 'Problem',
    rush: 'Puzzle rush',
    duel: 'Problemduell',
    reset: 'Nytt lösenord',
    stats: 'Statistik',
    tournament: 'Turnering',
    tournaments: 'Turneringar',
    computerTournament: 'Turnering mot datorn',
    verify: 'Bekräftelse av adressen',
    vision: 'Brädblick',
    lessonNotFound: 'Lektionen hittades inte',
  },

  crash: {
    title: 'Le Coup Parfait kunde inte starta',
    blurb: 'Själva appen stötte på ett problem. Ett nytt försök laddar om allt.',
    retry: 'Försök igen',
    reference: 'Incidentnummer:',
  },

  bits: {
    challengeFrom: '{pseudo} utmanar dig på ett parti',
    unrecognisedFormat: 'Okänt format',
    paste: 'Klistra in',
    asImage: 'Bild',
    flip: 'Vänd',
    clear: 'Töm',
    remove: 'Ta bort',
    toMove: 'Vid draget',
    beforeEachMove: 'Före varje drag',
    except: 'Utom',
    syllabus: 'Kursplan',
    refresh: 'Uppdatera',
    chapter: 'Kapitel',
    undo: 'Ångra',
    options: 'Alternativ',
    seeMyTier: 'Visa min nivå',
    whichGames: 'Vilka partier som visas',
    watch: 'Titta',
    back: 'Tillbaka',
    startPosition: 'Utgångsställning',
    aNameAndPassword: 'ett användarnamn och ett lösenord',
    freeNoEmail: 'gratis, ingen e-post krävs',
    playArrow: 'Spela →',
    nextMove: 'Nästa drag',
    toEnd: 'Slut',
    capturedPieces: 'Slagna pjäser',
    send: 'Skicka',
    goDeeper: 'Fördjupa',
    service: 'Tjänst',
    load: 'Hämta',
    mainNav: 'Huvudnavigering',
    sections: 'Avdelningar',
    needsAccount: 'kräver ett konto',
    quickNav: 'Snabbnavigering',
    secondaryLinks: 'Övriga länkar',
    erase: 'Rensa',
    invitation: 'Inbjudan',
    notification: 'Avisering',
    giveUp: 'Ge upp',
    reset: 'Återställ',
    analyse: 'Analys',
    goPlay: 'Gå och spela',
    deadLinkShort: 'Länken går inte att använda',
    newRecord: 'Nytt rekord!',
    show: 'Visa',
    hide: 'Dölj',
  },

  rest: {
    boardFixSquares: 'Att rätta på brädet: {cases}.',
    doorLearn: 'Lär dig schack från grunden',
    doorAnalyse: 'Analysera ett parti',
    doorComputer: 'Spela mot datorn',
    createAccount: 'Skapa ett konto',
    community: 'Gemenskap',
    communityIntro:
      'De andra spelarna och vad du gör med dem: jämföra dig, hitta varandra och se vad partierna säger om ditt spel.',
    leaderboardBlurb:
      'Vilka som spelar här och på vilken nivå. Varje betänketid har sin egen lista, problem räknas för sig.',
    friendsBlurb:
      'Din adressbok: vilka som är online, vem som utmanat dig och inbjudningslänken till den som saknar konto.',
    statsBlurb:
      'Vad partierna säger om ditt spel: öppningen som går sämst, betänketiden som passar dig, timmen då du spelar dåligt.',
    serverDown: 'Servern går inte att nå.',
    changeAvatar: 'Byt avatar',
    pickAvatar: 'Välj en avatar',
    yourAvatar: 'Din avatar',
    subscribeFailed: 'Prenumerationen kunde inte sparas.',
    browserRefused: 'Webbläsaren nekade prenumerationen.',
    settingNotSaved: 'Inställningen sparades inte.',
    sendFailed: 'Det gick inte att skicka.',
    requestFailed: 'Begäran misslyckades.',
    replayAnswer: 'Lyssna på svaret igen',
    askPlaceholder: 'Ställ din fråga…',
    askAboutPosition: 'Ställ din fråga om ställningen',
    driverChessnutUsb: 'Chessnut via kabel',
    driverChessnutUsbModels: 'Air, Air+, Pro (experimentellt)',
    driverMillenniumUsb: 'Millennium via kabel',
    driverMillenniumUsbModels: 'ChessLink via USB',
    driverPegasusModels: 'närvarodetektering, med lysdioder',
    driverDgtModels: 'e-Board, Smart Board, USB-C (utan lysdioder)',
    noBluetooth: 'Webbläsaren stöder inte Bluetooth.',
    noHid: 'Webbläsaren stöder inte WebHID.',
    noSerial: 'Webbläsaren stöder inte Web Serial.',
    noStreams: 'Serieporten ger varken läsning eller skrivning.',
    connectFailed: 'Det går inte att ansluta.',
    gattFailed: 'GATT-anslutningen misslyckades.',
    noCardChosen: 'Inget bräde valt.',
    cardDisconnected: 'Brädet är frånkopplat.',
    cardDisconnectedWhy: 'Brädet är frånkopplat: {raison}',
    boardMismatch: 'Brädet stämmer inte med partiet. Ställ tillbaka pjäserna.',
    levelBeginner: 'Nybörjare',
    levelIntermediate: 'Medel',
    levelAdvanced: 'Erfaren',
    copyPosition: 'Kopiera ställningen (Ctrl+Shift+C)',
    positionCopied: 'Ställningen kopierad',
    copyFailed: 'Det går inte att kopiera',
    clipboardRefused: 'Webbläsaren gav inte åtkomst till urklipp.',
    searchPlayer: 'Sök en spelare…',
    searchPlayerAria: 'Sök efter en spelare i listan',
    nobodyByThatName: 'Ingen med det namnet i listan.',
    whiteToMove: 'Vit vid draget',
    blackToMove: 'Svart vid draget',
    whiteFlagged: 'Tiden är ute: vits flagga faller.',
    blackFlagged: 'Tiden är ute: svarts flagga faller.',
    promotionChoice: 'Val av promoveringspjäs',
    chapterDone: 'Kapitlet klart',
    wellPlayed: 'Bra spelat',
    hideOpening: 'Dölj öppningens namn',
    hideOpeningTitle: 'Dölj (kan slås på igen i inställningarna)',
    won: 'vunnet',
    lost: 'förlorat',
    drawn: 'remi',
    noResult: 'inget resultat',
    white: 'Vit',
    black: 'Svart',
    rowStart: 'Visa början av raden',
    rowNext: 'Visa resten av raden',
    maiaDown: 'Maia går inte att nå.',
    engineCouldntPlay: 'Motorn kunde inte spela. Försök igen eller ladda om sidan.',
    unreadableResponse: 'Oläsligt svar från leverantören.',
    noStream: 'Leverantören skickade ingen dataström.',
    evalOverTime: 'Hur bedömningen ändrades under partiet',
    previousMove: 'Föregående drag',
    seeYouSoon: 'Vi ses snart!',
    installApp: 'Installera appen',
    theOpponent: 'motståndaren',
    theComputer: 'datorn',
    justNow: 'alldeles nyss',
    liveServerDown: 'Partiservern går inte att nå. Spela mot datorn så länge.',
    explorer: 'Utforskaren',
    openingExplorer: 'Öppningsutforskare',
    computerTournament: 'Turnering mot datorn',
    today: 'i dag,',
    ratingCurveAria:
      'Rating {categorie}: {depart} i början, {arrivee} i dag, över {parties} partier.',
    askEngineConfirm:
      'Fråga motorn om bästa draget?\n\nMotståndaren får veta det i partiets chatt.',
  },

  catalog: {
    setMaison: 'Egen',
    setMaisonHint: 'Sex fyllda former som syns tydligt även i litet format.',
    setStauntonHint: 'Turneringsstandard sedan 1849.',
    setMeridaHint: 'Skarpa konturer, lättläst även i litet format.',
    setAlphaHint: 'Massiva silhuetter utan onödiga detaljer.',
    setChessnutHint: 'Avskalat och modernt.',
    setFantasy: 'Fantasi',
    setFantasyHint: 'Skulpterade former, mjuka skuggor.',
    setCeltic: 'Keltisk',
    setCelticHint: 'Flätverk och graverade linjer.',
    setSpatial: 'Rymd',
    setSpatialHint: 'Futuristiska former i perspektiv.',
    setRhosHint: 'Platta färger, fri egendom.',
    setPixelHint: 'En hyllning till 8-bitarsbräden.',
    setLetter: 'Bokstäver',
    setLetterHint: 'Bara begynnelsebokstäver: högsta läsbarhet.',
    boardAurore: 'Norrsken',
    boardNoyer: 'Valnöt',
    boardMarbre: 'Marmor',
    boardArdoise: 'Skiffer',
    boardMousse: 'Mossa',
    boardPapier: 'Papper',
    boardNeon: 'Neon',
    boardSepia: 'Sepia',
    matIvory: 'Elfenben',
    matMarble: 'Marmor',
    matGlass: 'Glas',
    colClassic: 'Elfenben och ebenholts',
    colClassicHint: 'Färgerna i en riktig turneringsuppsättning.',
    colPure: 'Vitt och svart',
    colPureHint: 'Högsta kontrast, ingen tvekan.',
    colWood: 'Lönn och valnöt',
    colWoodHint: 'Två träslag, varma.',
    colMarble: 'Marmor',
    colMarbleHint: 'Kallt och mineraliskt.',
    colTheme: 'Följ temat',
    colThemeHint: 'Pjäserna tar brädets färger.',
    colCustom: 'Anpassat',
    colCustomHint: 'Välj båda färgerna själv.',
    careerGate: 'Karriären kräver ett konto',
    careerGateWhy:
      'Tolv kapitel och framsteg som finns kvar: det vore meningslöst om de försvann med fliken.',
    careerGain1: 'Dina stjärnor, din rang och dina bedrifter sparas',
    careerGain2: 'Fortsätt där du slutade, på vilken enhet som helst',
    careerGain3: 'En motståndare på din verkliga nivå, kapitel för kapitel',
    tourneyGate: 'Turneringar kräver ett konto',
    tourneyGateWhy:
      'En arena parar ihop spelare under flera ronder: den måste hitta dig mellan partierna.',
    tourneyGain1: 'Skapa en arena och anmäla andra spelare',
    tourneyGain2: 'En ställning som löper från rond till rond',
    tourneyGain3: 'Soloturneringar mot datorn, med tabell',
    friendsGate: 'Vänlistan kräver ett konto',
    friendsGateWhy: 'Vänner hittar varandra via användarnamn: alltså behövs ett.',
    friendsGain1: 'Utmana någon med ett klick, utan länk',
    friendsGain2: 'Se vem som är online och vem som väntar på ditt drag',
    friendsGain3: 'En inbjudningslänk i ditt namn',
    corrGate: 'Korrespondens kräver ett konto',
    corrGateWhy:
      'Ett parti som varar i dagar måste känna igen dig varje gång, annars är det borta när första fliken stängs.',
    corrGain1: 'Flera pågående partier, i din egen takt',
    corrGain2: 'En räknare som visar var det är din tur',
    corrGain3: 'Inget att lämna öppet mellan två drag',
    statsGate: 'Statistiken kräver ett konto',
    statsGateWhy: 'Den räknas på dina sparade partier: utan konto tillhör inget parti någon.',
    statsGain1: 'Din precision och uppskattade Elo, parti för parti',
    statsGain2: 'Dina mest spelade öppningar och deras resultat',
    statsGain3: 'Den fas av partiet som kostar dig flest poäng',
    studiesGate: 'Studier kräver ett konto',
    studiesGateWhy: 'En studie är din och finns kvar till nästa gång: vi måste veta vems den är.',
    studiesGain1: 'Kommenterade ställningar, sparade och återupptagna',
    studiesGain2: 'Dina varianter sparade med kommentarer',
    dailyGate: 'Dagens utmaning kräver ett konto',
    dailyGateWhy:
      'Samma ställning för alla, en gång om dagen: det är en svit, och en svit räknas över tid.',
    dailyGain1: 'Dina dagar i rad och ditt rekord',
    dailyGain2: 'Dagens mål och deras poäng',
    dailyGain3: 'Vanliga problem förblir fria och obegränsade',
  },

  announce: {
    fromTeam: 'Några ord från teamet',
    forYou: 'Meddelande till dig',
    signed: 'från {auteur}',
    dismiss: 'Stäng meddelandet',
  },

  admin: {
    title: 'Administration',
    tabTools: 'Verktyg',
    halfMovesGames: '{n} partier',
    announceSend: 'Skicka',
    notFound: 'Den här sidan finns inte',
    tryAgain: 'Försök igen om en stund.',
    serverDown: 'Servern går inte att nå.',
    modeComputer: 'Mot datorn',
    modeTournament: 'Turnering',
    modeCorrespondence: 'Korrespondens',
    paceRapid: 'Snabbschack',
    paceClassical: 'Klassiskt',
    puzzles: 'Problem',
    statusCheckmate: 'Schackmatt',
    statusResign: 'Uppgivet',
    statusTimeout: 'Tiden ute',
    statusStalemate: 'Patt',
    filterAll: 'Alla',
    filterOnline: 'Online',
    actionImpossible: 'Åtgärden är inte möjlig.',
    search: 'Sök',
    online: 'online',
    gamesCount: '{n} partier',
    password: 'Lösenord',
    onlineMeasure: 'Online',
    toFix: 'Att rätta',
    recentGames: 'Senaste partierna',
    white: 'Vit',
    black: 'Svart',
    deleteGame: 'Ta bort det här partiet',
  },

  parts: {
    avatarChess: 'Schack',
    avatarChessHint: 'Spelets pjäser, för att hålla sig till ämnet.',
    avatarAnimals: 'Djur',
    avatarAnimalsHint: 'Lättast att känna igen i litet format.',
    avatarCreatures: 'Varelser',
    avatarCreaturesHint: 'För den som föredrar fantasin.',
    avatarNature: 'Natur',
    avatarNatureHint: 'Enkelt, läsbart, anspråkslöst.',
    avatarObjects: 'Föremål',
    avatarObjectsHint: 'Lite karaktär, utan maskot.',
    checkmate: 'Schackmatt',
    gains: 'Vinner {n} poäng',
    gainsOne: 'Vinner {n} poäng',
    loses: 'Förlorar {n} poäng',
    losesOne: 'Förlorar {n} poäng',
    evenTrade: 'Jämnt byte',
    safeSquare: 'Säker ruta',
    withCheck: ' · schack',
    defaultVoice: 'standardröst',
    systemDefaultVoice: 'systemets standardröst',
    neuralDown: 'Den neurala röstservern svarar inte.',
    engineSlow: 'Motorn tar för lång tid att starta.',
    engineStopped: 'Motorn stoppad',
    engineNotStarted: 'Motorn ej startad',
    analysisCancelled: 'Analysen avbruten',
    positionRejected: 'Ogiltig ställning: motorn kan inte analysera den.',
    iaUnreadable: 'Oläsligt svar från leverantören.',
    iaNoStream: 'Leverantören skickade ingen dataström.',
    loading3d: 'Laddar 3D…',
    iaModelUnavailable: 'Modellen är inte tillgänglig för din nyckel. Välj en annan i listan.',
    iaKeyRefused: 'Din nyckel avvisades. Kontrollera den i inställningarna.',
    iaOutOfCredit: 'Din kredit hos leverantören är slut.',
    iaNoSuchModel: 'Modellen finns inte hos leverantören. Välj en annan.',
    iaTooMany: 'För många förfrågningar i rad. Vänta några sekunder.',
    iaUnreachable:
      'Tjänsten kan inte nås. Om den körs på din dator, låt den svara webbsidor (variabeln OLLAMA_ORIGINS för Ollama).',
    iaTimeout: 'Leverantören tog för lång tid på sig.',
    iaPickModel: 'Välj en modell först.',
    iaEnterKey: 'Ange din nyckel först.',
    iaServerError: 'Leverantören har problem (fel {code}). Försök igen om en stund.',
    iaNoProvider: 'Ingen leverantör inställd.',
  },

  common: {
    readMore: 'Läs mer',
    moveNumber: 'Drag {n}',
    moveNumberLower: 'drag {n}',
    by: 'av {nom}',
    assistant: 'Assistent',
    evaluation: 'Bedömning: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Vit',
    black: 'Svart',
    bullet: 'Bullet',
    blitz: 'Blixt',
    rapid: 'Snabbschack',
    classical: 'Klassiskt',
    correspondence: 'Korrespondens',
    puzzle: 'Problem',
    versus: 'mot {nom}',
    loading: 'Laddar…',
    error: 'Fel',
    retry: 'Försök igen',
    cancel: 'Avbryt',
    confirm: 'Bekräfta',
    close: 'Stäng',
    save: 'Spara',
    back: 'Tillbaka',
    next: 'Nästa',
    previous: 'Föregående',
    copy: 'Kopiera',
    copied: 'Kopierat!',
    share: 'Dela',
    yes: 'Ja',
    no: 'Nej',
    of: 'av',
    you: 'Du',
    computer: 'Dator',
    guest: 'Gäst',
    anonymous: 'Anonym',
  },
}
