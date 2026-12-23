/**
 * Čeština.
 *
 * La Tchéquie est le pays de Réti, Duras et Hort, et l'une des fédérations les
 * plus denses d'Europe centrale. Traduction complète.
 */

import type { Traduction } from '../dictionary.ts'

export const cs: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Najdi ho. Pokaždé.',
    description:
      'Svobodná šachová platforma: lekce s hlasem, analýza vysvětlená tah po tahu, partie proti počítači nebo s přáteli. Zdarma, bez reklam, bez povinného účtu.',
  },

  nav: {
    today: 'Dnes',
    me: 'Já',
    everything: 'Všechno ostatní',
    everythingHint: 'Celá aplikace, seřazená podle toho, co chceš dělat',
    restOfSection: 'Zbytek sekce {rubrique}',
    home: 'Domů',
    play: 'Hrát',
    career: 'Kariéra',
    careerHint: 'Dvanáct kapitol, od prvního tahu k první čisté výhře',
    puzzles: 'Úlohy',
    openings: 'Zahájení',
    endgames: 'Koncovky',
    analysis: 'Analýza',
    vision: 'Pohled na šachovnici',
    glossary: 'Slovníček',
    glossaryIntro:
      'Pojmy vysvětlené jednoduše ({n}): pravidla, materiál, fáze partie a motivy, které trenér umí v tvých partiích poznat a pojmenovat. Některé ({illustres}) se ukážou na šachovnici: jejich název má tečku. Reproduktor vpravo od slova přečte definici nahlas.',
    famRegles: 'Pravidla',
    famPieces: 'Figury a materiál',
    famPhases: 'Fáze partie',
    famEvaluation: 'Hodnocení a hra',
    famMotifs: 'Taktické motivy',
    leaderboard: 'Žebříček',
    friends: 'Přátelé',
    editor: 'Editor',
    studies: 'Studie',
    settings: 'Nastavení',
    signIn: 'Přihlásit se',
    signUp: 'Vytvořit účet',
    signOut: 'Odhlásit se',
    menu: 'Nabídka',
    community: 'Komunita',
    tools: 'Nástroje',
    more: 'Více',
    moreHint: 'Komunita, nástroje, účet a nastavení',
    account: 'Účet',
    about: 'O projektu',
    credits: 'Poděkování a licence',
    installDesktop: 'Nainstalovat do počítače',
    privacy: 'Soukromí',
    admin: 'Správa',
    updatesAvailable: 'Dostupné aktualizace: {n}',
    vsComputer: 'Proti počítači',
    vsFriend: 'Proti někomu',
    lichess: 'Proti někomu z Lichess',
    localGame: 'Ve dvou na této obrazovce',
    correspondence: 'Moje korespondenční partie',
    tournaments: 'Turnaje',
    watch: 'Sledovat partii',
    lessons: 'Vedené lekce',
    palier: 'Tvoje úroveň',
    principes: 'Zásady a tahák',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Výzva dne',
    analyseGame: 'Analyzovat partii',
    stats: 'Statistiky',
    myProfile: 'Můj profil',
    clock: 'Hodiny',
    eloCalculator: 'Kalkulačka Elo',
    draw: 'Losování',
    arbiter: 'Rozhodcovský tahák',
    vsComputerHint: '20 úrovní, 7 povah',
    vsFriendHint: 'odkaz, nebo několik dní na tah',
    lichessHint: 'skuteční soupeři v kteroukoli hodinu',
    localGameHint: 've dvou, na jednom zařízení',
    clockHint: 'hodiny pro partii na skutečné šachovnici',
    eloCalculatorHint: 'co ti turnaj přinese nebo vezme',
    drawHint: 'barvy, dvojice, pořadí',
    arbiterHint: 'sporná pravidla, na jedné stránce',
    correspondenceHint: 'partie, kde jsi na tahu',
    tournamentsHint: 'aréna: přijdeš a odejdeš, kdy chceš',
    leaderboardHint: 'kdo tu hraje a jak silně',
    friendsHint: 'tvůj seznam a přijaté výzvy',
    statsHint: 'co tvoje partie říkají o tvé hře',
    watchHint: 'probíhající partie',
    lessonsHint: '{n} lekcí, od nuly k repertoáru',
    palierHint: 'co tě na tvé úrovni stojí body',
    principesHint: 'tahák před každým tahem a zásady',
    openingsHint: '3810 pojmenovaných zahájení',
    endgamesHint: '3568 roztříděných pozic',
    visionHint: 'rozpoznat pole na první pohled',
    glossaryHint: 'názvosloví, vysvětlené',
    puzzlesHint: 'taktika na tvé úrovni',
    puzzleRushHint: 'co nejvíc, na čas',
    puzzleDuel: 'Souboj v úlohách',
    puzzleDuelHint: 'proti někomu známému, za tři minuty',
    dailyChallengeHint: 'stejná pozice pro všechny',
    analyseGameHint: 'tah po tahu, s důvody',
    studiesHint: 'tvoje okomentované pozice',
    editorHint: 'sestavit pozici',
    levelTest: 'Test úrovně',
    levelTestHint: 'šest minut a zjistíš, jak na tom jsi',
    firstWin: 'První výhra',
    firstWinHint: 'figury a mat, rovnou při hře',
    progress: 'Zlepšit se',
    listen: 'Poslouchat kurz',
    listenHint: 'lekce čtené nahlas',
    groupLearn: 'Učit se',
    groupTrain: 'Trénovat',
    groupReference: 'Příručka',
  },

  home: {
    statsLevels: 'úrovní soupeřů, od {min} do {max} Elo',
    statsTablebase: 'figur: koncovky vyřešené bezchybně',
    heroTitle: 'Šachy, konečně vysvětlené.',
    heroSubtitle:
      'Engine, který neříká jen jaký tah zahrát, ale i **proč**. Hlas, který tě provází. A nula korun, navždy.',
    ctaGuest: 'Bez registrace',
    features: {
      coachTitle: 'Trenér, který mluví',
      coachBody:
        'Každý tah je komentován nahlas. Vazba, vidlička, mat na poslední řadě: slyšíš jejich názvy ve chvíli, kdy se objeví na tvé šachovnici.',
      analysisTitle: 'Vysvětlená analýza',
      analysisBody:
        'Stockfish 19 běží na serveru naplno. Každá chyba je zařazena, nejlepší tah ukázán — a hlavně: důvod je napsaný slovy.',
      levelsTitle: '20 úrovní, 7 povah',
      levelsBody:
        'Od 100 do 3200 Elo. Soupeři se stylem: jeden útočí, druhý dusí, třetí obětuje všechno. Vyber si sparingpartnera.',
      dataTitle: 'Miliony pozic',
      dataBody:
        '3810 pojmenovaných zahájení, šest milionů ohodnocených a označených úloh, dokonalé koncovky do sedmi kamenů. Vše volné.',
      friendsTitle: 'Tvoji přátelé, jediný odkaz',
      friendsBody:
        'Vytvoř partii, sdílej adresu, hrajte. Host se nemusí registrovat, žádné reklamy, žádný limit.',
      freeTitle: '100 % zdarma, 100 % svobodné',
      freeBody:
        'Žádná placená funkce, žádný sledovač, žádná prodaná data. Kód je pod licencí AGPL: provozuj si ho sám, jestli chceš.',
    },
    badge: '100 % zdarma · otevřený kód · bez reklam',
    heroTitleTop: 'Šachy,',
    heroTitleBottom: 'konečně vysvětlené.',
    noSignup: 'Ke hře ani k učení není potřeba registrace.',
    accountBefore: 'Účet —',
    accountLink: 'zdarma, uživatelské jméno a heslo',
    accountAfter: '— přidá výzvu dne, tvou sérii, rating pro každé tempo a historii partií.',
    goFurther: 'Jít dál',
    statsGames: 'odehraných partií',
    statsPuzzles: 'dostupných úloh',
    statsOpenings: 'zaznamenaných zahájení',
    startTitle: 'Kde začít?',
    discoverTitle: 'Šachy teprve objevuji',
    discoverHint: 'První lekce · {lecon} · {minutes} min',
    discoverWin: 'Vyhraj svou první partii',
    resumeTitle: 'Pokračovat, kde to skončilo',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: 'Hrát už umím',
    knowHint: 'Test úrovně · pozic: {n}',
    playTitle: 'Chci si jen zahrát',
    playHint: 'Proti počítači · úrovní: {n} · bez účtu',
    catalogTitle: 'Dost na celé roky zlepšování',
    dailyNeedsAccount: 'Vyžaduje bezplatný účet — ten hlídá tvou sérii dní',
  },

  colonne: {
    metaTitle: 'Dnes',
    metaDesc: 'Osm krátkých cvičení na tvé úrovni. Na konci se tvůj pěšec promění v dámu.',
    avance: '{n} z {total} polí',
    debutTitre: 'Osm polí.',
    debutPhrase: 'Na konci se tvůj pěšec promění v dámu.',
    resteTitre: 'Zbývá polí: {n}.',
    resteTitreUne: 'Zbývá jedno pole.',
    restePhrase: 'A tvůj pěšec se promění v dámu.',
    finiTitre: 'Dáma!',
    finiPhrase: 'Další sloupec na tebe čeká zítra.',
    commencer: 'Začít',
    continuer: 'Pokračovat',
    encore: 'Ještě jeden sloupec',
    jouerPartie: 'Zahrát partii',
    choisir: 'Vlastní výběr',
    aide: 'Pomoz mi',
    aideCoup: 'Ukaž mi tah',
    juste: 'Přesně tak.',
    justeMat: 'Mat.',
    rate: 'Tenhle ne. Hledej dál.',
    suite: 'Dobře. A teď?',
    serie: 'Série: {n} dní.',
    serieUne: 'První den tvé série.',
    visiteurTitre: 'Šachy, osm polí denně.',
    visiteurPhrase: 'Neumíš hrát? První výhra je pět minut daleko.',
    visiteurDebuter: 'Jdeme na to',
    visiteurReprendre: 'Pokračovat, kde to skončilo',
    visiteurSait: 'Hrát už umím',
    q: {
      mat: 'Najdi cestu k matu.',
      matUn: 'Mat jedním tahem.',
      matDeux: 'Mat dvěma tahy.',
      prise: 'Co můžeš vzít?',
      dame: 'Tvůj pěšec se může stát dámou.',
      roque: 'Schovej krále: udělej rošádu.',
      passant: 'Vezmi pěšce mimochodem.',
      double: 'Napadni dvě věci najednou.',
      clouage: 'Svaž jezdce s jeho dámou.',
      decouverte: 'Táhni jednou figurou, šach dá jiná.',
      parade: 'Šach! Zavři cestu.',
      saut: 'Přeskoč svým jezdcem.',
      centre: 'Obsaď centrum pěšcem.',
      sortie: 'Vyveď střelce.',
      gagnant: 'Najdi nejlepší tah.',
      erreur: 'Tenhle tah ti unikl. A teď?',
    },
  },

  ecrans: {
    quetes: 'Úloha a úkoly dne',
    theme: 'Tematická partie',
    apprendre: 'Učit se',
    lecons: 'Lekce',
    programme: 'Program',
    principes: 'Zásady',
    lexique: 'Slovníček',
    puzzles: 'Úlohy',
    monNiveau: 'Na mé úrovni',
    defi: 'Úloha dne',
    rush: 'Na čas',
    duel: 'Souboj',
    vision: 'Poznávání polí',
    ouvertures: 'Zahájení',
    explorer: 'Prozkoumat',
    reviser: 'Procvičit moje',
    idees: 'Myšlenky',
    finales: 'Koncovky',
    carriere: 'Kariéra',
    quelquun: 'S někým',
    unAmi: 'S kamarádem',
    surLichess: 'Na Lichess',
    correspondance: 'Korespondenčně',
    memeEcran: 'Na téhle obrazovce',
    tournois: 'Turnaje',
    arenes: 'Arény',
    enDirect: 'Živé partie',
    progres: 'Můj pokrok',
    palier: 'Můj stupeň',
    erreurs: 'Moje chyby',
    coach: 'Můj trenér',
    chiffres: 'Moje čísla',
    analyse: 'Analýza',
    unePartie: 'Partie',
    unePosition: 'Pozice',
    etudes: 'Moje studie',
    amis: 'Přátelé',
    mesAmis: 'Moji přátelé',
    classement: 'Žebříček',
    pendule: 'Hodiny',
  },

  moi: {
    chercher: 'Hledat v aplikaci',
    rien: 'Nic se tak nejmenuje.',
    title: 'Já',
    metaDesc: 'Tvoje dny, úroveň, partie a přátelé.',
    visiteur: 'Ty',
    jours: 'Poslední dny: {n}',
    joursFaits: 'Dny se hrou: {faits} z {n}',
    legende: 'Pěšec: den se hrou. Dáma: sloupec dokončen.',
    compte: 'Vytvoř si účet, ať ti dny a partie zůstanou.',
    creer: 'Vytvořit účet',
    parties: 'Moje partie',
    erreurs: 'Moje chyby k zopakování',
    amis: 'Moji přátelé',
    chiffres: 'Moje čísla',
    analyser: 'Analyzovat partii',
    reste: 'Všechno ostatní',
    reglages: 'Nastavení',
  },

  jouerNu: {
    niveauSur: 'Úroveň {n} z {total}',
    moinsFort: 'Slabší',
    plusFort: 'Silnější',
    sansPendule: 'Bez hodin',
    minutes: '{n} min',
    pendule: 'Hodiny',
    jouer: 'Hrát',
    quelquun: 'Hrát s někým',
    reprendre: 'Pokračovat v partii',
    regler: 'Vybrat barvu, nápovědu…',
    autres: 'Další způsoby hry',
  },

  debut: {
    accueilTitre: 'Vyhraj svou první partii.',
    accueilPhrase: 'Poprvé u šachovnice? Výborně. Začneme spolu.',
    commencer: 'Jdeme na to',
    saitDeja: 'Hrát už umím',
    chemin: 'Krok {n} / {total}',
    etoiles: 'Hvězdy k sebrání: {cases}',
    montre: 'Ukaž mi to',
    bravo: 'Bravo!',
    pat: 'Král by byl zavřený, ale ne napadený: remíza. Zkus něco jiného.',
    tourPerdue: 'Pozor, král by ti vzal věž. Zkus něco jiného.',
    pasMat: 'Ještě ne: může utéct. Zkus něco jiného.',
    finTitre: 'Mat!',
    finPhrase: 'První výhra.',
    vraiePartie: 'Zahrát celou partii',
    lecons: 'Prohlédnout lekce',
    recommencer: 'Začít znovu',
    tour: {
      titre: 'Věž',
      phrase: 'Chodí rovně. Posbírej hvězdy!',
    },
    fou: {
      titre: 'Střelec',
      phrase: 'Klouže po diagonálách.',
    },
    dame: {
      titre: 'Dáma',
      phrase: 'Rovně i šikmo: nejsilnější ze všech.',
    },
    cavalier: {
      titre: 'Jezdec',
      phrase: 'Skáče: dvě pole a pak jedno do strany.',
    },
    roi: {
      titre: 'Král',
      phrase: 'Vždy jen o jedno pole. Je třeba ho chránit.',
    },
    pion: {
      titre: 'Pěšec',
      phrase: 'Chodí rovně a bere šikmo. Na konci se promění v dámu!',
    },
    mat: {
      titre: 'Mat',
      phrase: 'Jedna věž zavírá králi cestu. Zaútoč druhou!',
    },
    victoire: {
      titre: 'Jsi na tahu',
      phrase: 'Zbyl jen král. Zatlač ho k okraji, jednou věží po druhé.',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · č. {niveau}',
  },

  credits: {
    title: 'Poděkování a licence',
    engines: 'Enginy a pravidla',
    datasets: 'Data',
    assets: 'Grafika a zvuky',
    libraries: 'Knihovny',
    intro:
      'Le Coup Parfait by nevznikl bez svobodné práce jiných. Vše níže se používá podle své licence a tato stránka k tomu patří: několik licencí výslovně vyžaduje uvedení autorů.',
    licenceTitle: 'Licence Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait vychází pod',
    licenceStrong: 'GNU Affero General Public License v3 nebo novější',
    licenceAfter:
      '. Není to náhoda: Stockfish je pod GPL a každé dílo, které ho obsahuje, musí zvolit slučitelnou licenci. AGPL přidává rozhodující podmínku pro online službu: kdo provozuje upravenou verzi, musí zveřejnit její zdrojový kód.',
    licenceConcretely:
      'V praxi: můžeš ji používat, upravovat, provozovat pro přátele i dál šířit. Jedinou povinností je dovolit dalším totéž.',
    nonCommercialBefore: 'Sady figur pod licencí',
    nonCommercialAfter:
      '(nekomerční použití) jsme záměrně vynechali, jakkoli jsou krásné: jejich podmínka by znemožnila volné šíření.',
    moreAboutProject: 'Více o projektu',
    by: 'autor: {auteur}',
    librariesCount: 'Knihovny obsažené v aplikaci: {n}.',
  },

  play: {
    title: 'Hrát',
    vsComputer: 'Proti počítači',
    vsComputerBlurb: 'Dvacet pět úrovní, od úplně prvního tahu po velmistra.',
    vsFriend: 'Proti někomu',
    vsFriendBlurb: 'Od patnácti sekund po čtrnáct dní na tah. Odkaz, nebo přítel.',
    localGame: 'Na téže obrazovce',
    localBlurb: 'Dva hráči, jedno zařízení.',
    watchGame: 'Sledovat partii',
    watchBlurb: 'Sleduj živě partie, které začali ostatní, tah po tahu.',
    correspondence: 'Korespondenčně',
    correspondenceShort: 'tah, kdy můžeš, během několika dní',
    correspondenceBlurb: 'Tah, když můžeš, v průběhu dní. Nikdo nečeká u obrazovky.',
    arena: 'Aréna',
    arenaBlurb:
      'Turnaj, kam se přichází a odkud se odchází, kdy kdo chce, s novou dvojicí po každé partii.',
    lobbyIntro:
      'Proti stroji pro trénink vlastním tempem, proti příteli pro radost, nebo ve dvou u jedné obrazovky.',
    vsComputerDetail: '20 úrovní · 7 osobností · od 100 do 3200 Elo',
    vsFriendDetail: 'Od 15 sekund do 14 dní na tah · odkaz, nebo přítel',
    correspondenceDetail: 'Tah, kdy můžeš · 1 až 14 dní na tah',
    localDetail: 'Šachovnice se na přání po každém tahu otočí',
    arenaDetail: 'Přijď, kdy chceš, odejdi, kdy chceš',
    watchDetail: 'Probíhající partie, tah po tahu',
    opponentsHint: 'Každý hraje opravdu jinak: při výběru tahu se kloní k tomu, co má rád.',
    allPortraits: 'Všechny portréty',
    white: 'bílými',
    black: 'černými',
    timeControl: 'Tempo hry',
    start: 'Začít partii',
  },

  computer: {
    back: 'Zpět na výběr režimu',
    intro: 'Úrovní: {n}, osobností: {p}. Vyber si soupeře o něco silnějšího, než jsi ty.',
    badFen: 'Tuto pozici nelze hrát.',
    badFenHint: 'Možná chybí král nebo je jedna strana už v šachu. Partie začne normálně.',
    resume: 'Máš rozehranou partii',
    resumeDetail: 'Soupeř: {moteur}, úroveň {niveau} · {couleur} · půltahů: {coups}, {depuis}.',
    forget: 'Zapomenout',
    step1: 'S kým hraješ?',
    opponentGroup: 'Soupeř',
    noneBeaten: 'Zatím žádná poražená úroveň. Začni první — učí se zároveň s tebou.',
    bestBeaten: 'Nejvyšší poražená úroveň:',
    winsOf: 'Výher: {victoires}, partií: {parties}.',
    oneWinOf: 'Výher: {victoires}, partií: {parties}.',
    nextToBeat: 'Hrát s úrovní {niveau}, další na řadě',
    playStyle: 'Styl hry',
    styleHuman: 'Lidský (Maia)',
    styleHumanHint: 'Síť trénovaná na milionech skutečných partií',
    styleEngine: 'Motor (Stockfish)',
    styleEngineHint: 'Nejsilnější na světě, omezený na zvolenou úroveň',
    styleHumanNote: 'Maia chybuje tak, jak lidé na této úrovni opravdu chybují.',
    styleEngineNote: 'Stockfish hraje přesně a pak zničehonic udělá slabý tah.',
    styleOutOfRange:
      'Maia se učila z partií lidí s Elo {min} až {max} a mimo tento rozsah nehraje: na úrovni {niveau} hraje Stockfish. Pro hru s Maiou vyber úroveň od {premier} do {dernier}.',
    step2: 'Tvá barva a tempo hry',
    yourColour: 'Tvá barva',
    colour: 'Barva',
    whiteStarts: 'Bílý začíná. Pro učení barvy střídej.',
    randomColour: 'Náhodná barva',
    step3: 'Během partie',
    ratedNeedsAccount: 'Vyžaduje účet: k němu patří rating.',
    ratedHint:
      'Výsledek změní tvůj rating v tomto tempu. Na oplátku: žádné vracení tahů, žádné nápovědy, žádné komentáře.',
    commentaryEach: 'Komentovat každý tah',
    commentaryRated: 'V hodnocené partii nedostupné: komentář ukazuje nejlepší tah.',
    commentaryHint:
      'Jakou hodnotu má tvůj tah, nejlepší možnosti a proč, čteno nahlas. Doporučeno začátečníkům.',
    commentaryOpponent: 'Komentovat i soupeře',
    commentaryOpponentHint: 'Dvakrát tolik komentářů. Spíš na rozbor partie než na hraní.',
    summaryRated: 'hodnocená partie',
    summaryCoach: 'trenér zapnutý',
    summaryPlain: 'bez komentáře',
    engineLoading: 'Načítání motoru…',
    thinking: 'přemýšlí…',
    engineLevel: 'Úroveň {niveau}',
    backToGame: 'Zpět k partii',
    continuePlays: 'Pokračovat — na tahu {adversaire}',
    reviewingGame: 'Procházíš si partii. Nic se nemaže.',
    reviewingMove: 'Procházíš si partii — tah {coup}. Nic se nemaže.',
    shouldHavePlayed:
      'Mělo se hrát {conseille} místo {joue} — modrá šipka ukazuje tento tah v předchozí pozici, ne tah, který máš hrát teď.',
    enginePreferred:
      'Tvůj tah je dobrý. Motor o něco preferoval {conseille} — modrá šipka ho ukazuje v předchozí pozici, ne jako tah pro teď.',
    gameOptions: 'Možnosti partie',
    yourMove: 'Tvůj tah',
    advisedMove: 'Doporučený tah (č. {rang})',
    evaluation: 'Hodnocení: {score}.',
    expectedLine: 'Očekávané pokračování: {coups}.',
    engineTop: 'V této hloubce ho engine řadí na první místo.',
    hintFailed: 'Nápovědu teď nelze spočítat.',
    hintTitle: 'Zeptat se motoru na nejlepší tah',
    undoTitle: 'Vrátí tvůj poslední tah i odpověď počítače',
    undoAria: 'Vrátit tvůj poslední tah',
    backToChapter: 'Zpět na kapitolu {n}',
    backToTournament: 'Zpět na turnaj',
    otherSession: 'Jiná lekce',
    usedHint: 'padla nápověda. Bez hodnocení, kariéry a denního úkolu, ale nic neztrácíš.',
    usedTakeback:
      'došlo k vrácení tahu. Bez hodnocení, kariéry a denního úkolu, ale nic neztrácíš.',
    ratedAnnounceFailed: 'tato partie nebude hodnocená',
    ratedAnnounceFailedHint:
      'Server oznámení nezaznamenal. Vrať se a začni partii znovu, aby se počítala.',
    unratedNoOpponent: 'soupeř nemá uvedené hodnocení.',
    unratedUnverifiable:
      'výhru na čas nebo vzdáním počítače na šachovnici nevidíš: nelze ji ověřit.',
    unratedSetupPosition: 'partie nezačala ze základního postavení.',
    unratedNotAnnounced: 'nebyla předem ohlášena. Spusť ji znovu z nastavení.',
    unratedMismatch: 'neodpovídá ohlášení: změnila se úroveň, tempo nebo barva.',
    unratedTooFast: 'proběhla příliš rychle na to, aby se hrála.',
    unratedTooShort: 'má méně než deset půltahů.',
    unratedTooSoon: 'jen jedna hodnocená partie za minutu.',
    unratedOpponentMoves:
      'přijaté tahy nejsou ty, které zahrál server. Partie zůstává ve tvé historii.',
    ratedServerLost: 'Server přestal odpovídat. Partie pokračuje, ale nebude se hodnotit.',
    unratedUnavailable: 'služba hodnocení nebyla dostupná. Partie je uložena.',
    unratedUnknown: 'server ji nezapočítal.',
    tcMinutes: '{m} min',
    tcUnlimited: 'Bez omezení',
    tcHelp3: 'Tři minuty pro každého, bez přídavku. Na reflexy.',
    tcHelp5: 'Pět minut pro každého, bez přídavku.',
    tcHelp5i3: 'Pět minut na začátku a tři sekundy za každý tah.',
    tcHelp10: 'Deset minut pro každého: správné tempo na učení.',
    tcHelp10i5: 'Deset minut na začátku a pět sekund za každý tah.',
    tcHelp15i10: 'Patnáct minut a deset sekund na tah: čas na propočet.',
    tcHelp30: 'Třicet minut pro každého, na opravdu dlouhou partii.',
    tcHelpNone: 'Bez hodin. Přemýšlej, jak dlouho potřebuješ.',
    opponentStrength: '≈ {elo} Elo · úroveň {n} z {total}',
    ladderLabel: 'Vybrat úroveň soupeře, od 1 do {n}',
    ladderCard: 'Úroveň {n}, {nom}, asi {elo} Elo',
    ladderLevel: 'Úroveň {n}',
    ladderBeaten: 'už poražena',
    ladderTier: 'Stupeň „{palier}“. Neznáš svou úroveň?',
    ladderTest: 'Test úrovně ti ji řekne',
    sessionToggle: 'Tematická lekce',
    sessionHint: 'Téma ohlášené na začátku a přehled, kde se objevilo.',
    sessionRated: 'Nedostupné v hodnocené partii: lekce je cvičení.',
    leaveTitle: 'Opustit rozehranou partii?',
    leaveHint: 'Vrátíš se do nastavení a můžeš začít jinou.',
    leaveAction: 'Opustit partii',
    sessionThemes: 'Témata pro stupeň „{palier}“',
    ratedSession: 'V tematické lekci není k dispozici: je to trénink.',
    summarySession: 'Lekce „{theme}“',
  },

  live: {
    errors: {
      tooFast: 'Příliš mnoho akcí najednou. Chvíli počkej.',
      missingSlug: 'Chybí označení partie.',
      linkUsed: 'Tento odkaz patří ke skončené partii. Vytvoř novou.',
      serverFull: 'Server už hostí tolik partií, kolik zvládne. Zkus to za chvíli.',
      tooManyRooms: 'Máš už příliš mnoho otevřených partií. Jednu dohraj, než založíš další.',
      notAPlayer: 'V této partii nehraješ.',
      notPlaying: 'Partie neprobíhá.',
      notYourTurn: 'Nejsi na tahu.',
      flagged: 'Čas vypršel.',
      illegal: 'Neplatný tah.',
      unknown: 'Server požadavek odmítl.',
    },
    connecting: 'Připojování k partii…',
    gameLabel: 'Partie {slug}',
    serverDown: 'Herní server je nedostupný',
    serverDownHint: 'Živá služba neodpovídá. Zatím hraj proti počítači: to běží celé v prohlížeči.',
    reconnecting:
      'Spojení přerušeno, připojujeme se znovu. Místo ti zůstává: prohraješ jen tehdy, když soupeř čeká, a ne před polovinou času.',
    waitingPlayer: 'Čekání…',
    disconnected: 'odpojeno',
    reviewOver: 'Prohlížíš si dřívější tah. Partie skončila, není kam spěchat.',
    reviewLive: 'Prohlížíš si dřívější tah. Hodiny ale běží dál.',
    backToLive: 'Zpět k partii',
    hintFailed: 'Nápovědu teď nelze spočítat.',
    hintAlreadyTold: 'Soupeř už to ví. Požádej o další nápovědu.',
    hintWillTell: 'Zeptej se enginu na nejlepší tah. Soupeř se to dozví.',
    hintAria: 'Požádat o nápovědu',
    resignConfirm: 'Vzdát partii?',
    resignAria: 'Vzdát partii',
    drawOffered: 'Soupeř nabízí remízu.',
    drawOfferedHint: 'Přijmi nebo odmítni níže.',
    chat: 'Chat',
    chatDialog: 'Chat partie',
    chatClose: 'Zavřít chat',
    chatEmpty: 'Pozdrav soupeře.',
    messageActions: 'Nahlásit nebo zablokovat: {nom}',
    report: 'Nahlásit',
    reported: 'Nahlášeno',
    block: 'Blokovat: {nom}',
    reportedToast: 'Zpráva nahlášena. Děkujeme: správce si ji přečte.',
    reportFailed: 'Nahlášení se nepodařilo odeslat. Zkus to znovu.',
    blockedToast: 'Zprávy od {nom} už neuvidíš.',
    blockedLine: 'Blokováno: {nom}. Zprávy jsou skryté.',
    unblock: 'Odblokovat',
    chatPlaceholder: 'Zpráva…',
    chatAria: 'Zpráva v chatu',
    chatSend: 'Odeslat',
    waitingOpponent: 'Čeká se na soupeře…',
    waitingOpponentHint: 'Pošli adresu této stránky. Partie začne, jakmile soupeř dorazí.',
    copyLink: 'Kopírovat odkaz',
    coachPanel: 'Trenér',
    aboutMove: 'K tahu {coup} ·',
  },

  appariement: {
    row: 'Najít soupeře',
    rowDetail: 'Někdo, kdo právě teď hledá stejné tempo. Bez posílání odkazu.',
    rowImpossible: 'Hledá se v reálném čase: vyber tempo v minutách.',
    title: 'Najít soupeře',
    intro: 'Vyber tempo: zahraješ si s prvním, kdo hledá stejné.',
    timeControl: 'Hledané tempo',
    categoryNote: '{categorie}. Hodnocená, pokud jste oba přihlášeni, jinak přátelská.',
    search: 'Hledat',
    back: 'Zpět',
    searching: 'Hledání soupeře…',
    searchingHint: 'Tempo {cadence}. Čím déle čekáš, tím větší rozdíl ratingu se přijme.',
    elapsed: 'Čekání: {duree}',
    cancel: 'Zrušit',
    found: 'Soupeř nalezen: {pseudo}',
    errors: {
      badTimeControl: 'Toto tempo není v rychlém párování k dispozici.',
      queueFull: 'Právě hledá příliš mnoho lidí. Zkus to za chvíli.',
      replaced: 'Hledání se přesunulo do jiné karty.',
    },
  },

  lichess: {
    title: 'Hrát na Lichess',
    intro: 'Skuteční soupeři, a neopustíš tuto šachovnici.',
    blurb: 'Skuteční soupeři v kteroukoli hodinu, s tvým bezplatným účtem Lichess.',
    detail: '10 až 30 minut · přátelská nebo hodnocená',
    link: 'Propojit můj účet Lichess',
    linkHint: 'Lichess je zdarma a bez reklam. O svolení požádá jen jednou.',
    signUp: 'Ještě nemáš účet? Vytvoř si ho',
    linkedAs: 'Propojeno s {pseudo}',
    unlink: 'Odpojit',
    linkErrors: {
      refusee: 'Přístup byl odmítnut. Účet není propojen.',
      echec: 'Propojení se nezdařilo. Zkus to znovu.',
      expiree: 'Svolení vypršelo. Propoj účet znovu.',
      appli: 'Pro propojení účtu aktualizuj aplikaci.',
    },
    ongoing: 'Tvé rozehrané partie',
    stakes: 'Druh partie',
    ratedHint: 'Počítá se do ratingu na Lichess.',
    noHelp: 'Bez trenéra a nápověd: taková jsou pravidla Lichess.',
    searchErrors: {
      reseau: 'Lichess neodpovídá. Zkontroluj připojení.',
      attendre: 'Lichess žádá o pauzu. Zkus to za minutu.',
      refus: 'Lichess hledání odmítl. Možná máš rozehranou jinou partii.',
      personne: 'Zatím nikdo. Zkus to znovu nebo změň tempo.',
    },
    newSearch: 'Nové hledání',
    notFound: 'Tuto partii zde nelze hrát.',
    firstMove: 'Jsi na tahu: táhni brzy',
    reconnecting: 'Obnovujeme spojení s Lichess…',
    moveFailed: 'Tah nedorazil. Zahraj ho znovu.',
    actionFailed: 'Lichess to nepřijal. Zkus to znovu.',
    claimWin: 'Nárokovat výhru',
    abort: 'Zrušit partii',
    aborted: 'Partie zrušena, bez následků.',
  },

  friendGame: {
    title: 'Hrát s někým',
    spectating: 'Sleduješ tuto partii. Můžeš psát do chatu, ale ne hrát.',
    spectatingWithOthers: 'Sleduješ tuto partii, diváci: {n}. Můžeš psát do chatu, ale ne hrát.',
    introLive: 'Vyber tempo a pošli odkaz nebo vyzvi někoho z kontaktů.',
    introDays: 'Jeden tah za {jours} dní. Oba potřebujete účet: partie na vás musí umět počkat.',
    introOneDay: 'Jeden tah denně. Oba potřebujete účet: partie na vás musí umět počkat.',
    timeControl: 'Tempo hry',
    timeControlHint: '„3 | 2“ znamená 3 minuty na začátku a 2 sekundy navíc za každý tvůj tah.',
    orOverDays: 'Nebo na několik dní',
    daysShort: 'koresp.',
    dayUnit: '{n} d',
    sendLink: 'Poslat odkaz na partii',
    sendLinkDetail: 'Partie s kýmkoli. Soupeř nepotřebuje účet: klikne a hraje.',
    sendLinkImpossible: 'Na více dní musíš vybrat někoho ze svého seznamu.',
    inviteSomeone: 'Pozvi někoho',
    inviteSomeoneDetail: 'Pošli svůj odkaz: po registraci jste hned přátelé.',
    signInToChallenge: 'Přihlas se a vyzvi přítele',
    signInToChallengeDetail:
      'Bez účtu partie přes odkaz funguje skvěle, ale není kam ukládat přátele.',
    yourFriends: 'Tvoji přátelé',
    nobodyYet: 'zatím nikdo',
    manageBook: 'Spravovat seznam',
    emptyBookBefore: 'Seznam je prázdný. Pošli odkaz s pozvánkou nebo',
    emptyBookLink: 'někoho najdi podle jména',
    emptyBookAfter: '(pokud už má účet).',
    online: 'online',
    offline: 'offline',
    challenge: 'Vyzvat',
    yourColour: 'Tvá barva',
    colourRandom: 'Náhodně',
    colourWhite: 'Bílý',
    colourBlack: 'Černý',
    colourNote: 'Soupeř dostane druhou barvu. Po otevření partie se už nemění.',
    guestName: 'Tvé jméno (nepovinné)',
    guestNameHint: 'Jen aby soupeř věděl, s kým hraje.',
    ratedLabel: 'Hodnocená partie',
    ratedHint: 'Změní se oba ratingy. Oba potřebujete účet.',
    noAccountBefore: 'Hraješ bez účtu: partie proběhne, ale nepočítá se a později ji nenajdeš.',
    noAccountLink: 'Přihlásit se nebo vytvořit účet',
    noAccountAfter: '— jméno, heslo a hotovo.',
    categoryNote:
      'Kategorie závisí na tom, jak dlouho by trvala partie o čtyřiceti tazích: pod tři minuty bullet, pod osm blitz, pod dvacet pět rapid, déle klasika. Každá má vlastní rating.',
    ready: 'Partie je připravena',
    readyHint: 'Pošli tento odkaz soupeři. Partie začne, jakmile ho otevře.',
    enterGame: 'Vstoupit do partie',
    rated: 'Hodnocená',
    casual: 'Přátelská',
    shareTitle: 'Šachová partie na Le Coup Parfait',
    shareText: 'Pojď si zahrát partii!',
    inviteTitle: 'Přidej se ke mně na Le Coup Parfait',
    inviteText: 'Pojď si se mnou zahrát šachy.',
    linkCopied: 'Odkaz zkopírován',
    linkCopiedHint: 'Pošli ho soupeři.',
    inviteCopied: 'Odkaz s pozvánkou zkopírován',
    copyFailed: 'Nelze zkopírovat',
    copyFailedHint: 'Označ odkaz a zkopíruj ho ručně.',
    challengeFailed: 'Výzva se nezdařila.',
    challengeSent: 'Výzva odeslána: {pseudo}.',
    challengeSentHint: 'Čeká se na odpověď.',
    createFailed: 'Partii se nepodařilo vytvořit.',
    started: 'Partie začala.',
    startedHint: 'Barvy určil los.',
    serverUnreachable: 'Server je nedostupný.',
  },

  board3d: {
    noWebgl: 'Tento prohlížeč nemá grafickou akceleraci. Ve 2D hraješ přesně stejnou partii.',
    switchTo2d: 'Přepnout do 2D',
    contextLost: 'Zařízení si vzalo grafickou paměť. Partie pokračuje, nic se neztratilo.',
    backTo2d: 'Zpět do 2D',
  },

  vision: {
    mistakes: 'Chyby: {n}',
    mistakesOne: 'Chyby: {n}',
    intro:
      'Zazní pole a ty na něj klikneš. Třicet sekund. Dokud musíš hledat „f6“, bereš ten čas počítání variant.',
    foundAndAccuracy: 'nalezených polí · přesnost {taux} %',
    over: 'Kolo skončilo.',
    ready: 'Začneme? První pole se objeví tady.',
    time: 'Čas',
    found: 'Nalezeno',
    record: 'Rekord',
    fromBlack: 'Pohled černého',
    fromBlackHint:
      'Jiné cvičení, a to, které nejčastěji chybí: svou stranu znáš nazpaměť, tu druhou nikdy.',
    noPenalty: 'Chyba nebere čas: jde o reflex, ne o tlak. Miř na třicet polí za třicet sekund.',
  },

  next: {
    dailyWorth: 'Stejná pro všechny na tvé úrovni a má hodnotu {xp} z {total} bodů dne. ',
    careerChapter: 'Kariéra · kapitola {n}',
    someoneWaits: 'Někdo na tebe čeká',
    yourTurnAgainst: 'Jsi na tahu, soupeř: {adversaire}',
    opponentOnline: 'Je online, u šachovnice.',
    opponentOffline: 'Spojení se přerušilo, ale partie stále platí.',
    playMyMove: 'Zahrát tah',
    gamesWaiting: 'Partie čekající na tvůj tah: {n}',
    oneGameWaiting: 'Partie čeká na tvůj tah',
    correspondenceDetail: 'Korespondenčně se hraje, kdy se chce — ale hraje se.',
    goThere: 'Přejít',
    gameInProgress: 'Probíhající partie',
    gameContinues: 'Tvá partie pokračuje, soupeř: {adversaire}',
    gameWaitsOpponent: 'Tvá partie čeká na soupeře',
    thinking: 'Soupeř přemýšlí. Tvé místo zůstává volné.',
    nobodyOpened: 'Tvůj odkaz zatím nikdo neotevřel.',
    backToBoard: 'Zpět k šachovnici',
    gameLeftOpen: 'Nedohraná partie',
    computerLeftOpen: 'Tvá partie s počítačem zůstala otevřená',
    halfMovesPlayed: 'Odehraných půltahů: {n}. Čeká na tebe tak, jak byla.',
    oneHalfMovePlayed: 'Odehraných půltahů: {n}. Čeká na tebe tak, jak byla.',
    resume: 'Pokračovat',
    dailyChallenge: 'Výzva dne',
    onePositionOnly: 'Jediná pozice, až do půlnoci',
    otherQuestsWait: 'Níže čekají další úkoly: {n}.',
    oneOtherQuestWaits: 'Níže čeká ještě {n} úkol.',
    lastQuest: 'Je to tvůj poslední úkol dne.',
    findTheMove: 'Najít tah',
    aDailyQuest: 'Úkol dne',
    pointsOfDay: '{xp} / {total} bodů pro dnešek.',
    questsLeft: ' Do půlnoci zbývá úkolů: {n}.',
    lastQuestBefore: ' Poslední úkol před půlnocí.',
    careerResumes: 'Tvá cesta pokračuje tam, kde skončila.',
    nothingUrgent: 'Nic nespěchá',
    allUpToDate: 'Vše je hotovo',
    allUpToDateDetail: 'Výzva je vyřešená, žádná partie nečeká. Zbývá radost ze hry.',
    playAGame: 'Zahrát partii',
  },

  local: {
    flipBoard: 'Otočit šachovnici',
    undoLast: 'Vrátit poslední tah',
    gameOver: 'Konec partie',
    boardTurning: 'Tah zahrán: šachovnice se otáčí…',
    turnTo: 'Na tahu: {couleur}',
    toMove: 'Na tahu',
    autoFlip: 'Automatické otáčení',
    autoFlipHint:
      'Šachovnice se po každém tahu otočí, aby ji každý viděl ze své strany. Vteřinu počká, ať je tah vidět. Hodí se, když telefon leží mezi vámi.',
  },

  today: {
    title: 'Dnes',
    pointsAria: 'Dnešní body',
  },

  myGames: {
    yourUsernameOn: 'tvé jméno na {service}',
    usernameOn: 'Jméno na {service}',
    vsComputer: 'Proti počítači',
    local: 'Ve dvou u jedné obrazovky',
    vsSomeone: 'Proti někomu',
    won: 'Výhra',
    lost: 'Prohra',
    title: 'Tvé partie',
    hint: 'Partie odehrané tady. Jedno kliknutí ji načte, zbývá spustit rozbor.',
    collapse: 'Sbalit seznam',
    versus: 'soupeř: {nom}',
    someOpponent: 'neznámý',
    level: '· úroveň {n}',
    showOthers: 'Zobrazit ostatní partie: {n}',
  },

  moveReport: {
    analysingProgress: 'analýza {n}/{total}',
    centipawnsLost: 'Ztracené centipěšce: {n}',
    title: 'Kvalita tahů',
    acplTitle: 'Průměrná ztráta na tah v centipěšcích: pěšec má hodnotu sto.',
    hideDetail: 'Skrýt podrobnosti',
    showDetail: 'Zobrazit podrobnosti tah po tahu',
  },

  guided2: {
    foundIt: 'Nalezeno: tohle byl ten tah.',
    startPosition: 'Základní postavení. Začni tlačítkem „Další“.',
    otherSide: 'Zobrazit šachovnici z druhé strany',
    seeAnswer: 'Zobrazit odpověď',
    endOfGame: 'Konec partie',
    skip: 'Přeskočit',
    next: 'Dál',
  },

  next2: {
    title: 'A co teď?',
    andMistakes: ' vážné chyby: {n}.',
    andOneMistake: ' vážné chyby: {n}.',
    noSeriousMistake: ' bez vážné chyby, ale i bez přesnosti.',
    phaseLine: '{phase}: přesnost {taux} %, tahy: {coups},{suite}',
    costliestPhase: 'Tahle fáze tě stála nejvíc.',
    whereItRecurs: 'Pozice, kde se tenhle motiv vrací',
    whatProgresses: 'Co tě na tvé úrovni posune',
  },

  guided: {
    lostGround: 'Tady se pozice zhoršila. Najdi něco lepšího.',
    tryFirst: 'Zahraj přímo na šachovnici tah, který měl přijít.',
    trySecond: 'Tenhle ne. Podívej se, čím soupeř hrozí a co je nekryté.',
    tryMore: 'Pořád ne, pokusy: {n}. Odpověď čeká, pokud ji chceš raději vidět.',
  },

  career2: {
    pointsSuffix: 'b. kariéry',
    pointsAria: 'Body kariéry: {n}',
    pointsBefore: '{n} b. do hodnosti {rang}',
    rankProgress: 'Postup v hodnosti',
    lastRank: 'Poslední hodnost: výš už nic není.',
    oldScale: 'Body zapsané podle dřívější stupnice, které přehled výše nedokáže zrekonstruovat.',
    dayPointsNote:
      '„Dnešní body“ na kartě Dnes jsou jiné počítadlo: počítají denní úkoly, z {total}, a o půlnoci se nulují.',
    seeCareerMap: 'Zobrazit mapu kariéry',
    scale:
      'Lekce dává {lecon}, úloha kariéry {puzzle}, výhra v duelu {victoire}. Dokončená kapitola přináší {chapitre} a navíc {etoile} za hvězdu, a hvězdy se získávají za úspěch {sansAide}.',
    noHelp: 'bez pomoci',
    xpLines: {
      lecon: 'dokončené lekce',
      leconOne: 'dokončená lekce',
      puzzle: 'vyřešené úlohy',
      puzzleOne: 'vyřešená úloha',
      victoire: 'výhry v duelu',
      victoireOne: 'výhra v duelu',
      chapitre: 'dokončené kapitoly',
      chapitreOne: 'dokončená kapitola',
      etoile: 'získané hvězdy',
      etoileOne: 'získaná hvězda',
    },
    steps: {
      lecon: 'Lekce',
      leconDetail: 'Dvě až pět minut, na šachovnici',
      puzzles: 'Trénink',
      puzzlesDetail: 'Úlohy k tématu: {n}',
      puzzlesDetailOne: 'Úlohy k tématu: {n}',
      duel: 'Duel',
      duelDetail: 'Potřebné výhry: {n}',
      duelDetailOne: 'Potřebné výhry: {n}',
      bilan: 'Bilance',
    },
    nextLesson: 'Začít lekci',
    nextPuzzles: 'K úlohám',
    morePuzzles: 'Zbývající úlohy: {n}',
    morePuzzlesOne: 'Zbývající úlohy: {n}',
    nextDuel: 'Postavit se soupeři',
    moreDuel: 'Ještě jedna výhra',
    pointsTowards: '{acquis} / {requis} bodů do hodnosti {rang}',
    maxRank: 'Nejvyšší hodnost dosažena',
    pointsWord: 'body',
    newRank: 'Nová hodnost: {rang}',
    starsOutOf3: 'Hvězdy: {n}/3',
    starsOutOf3One: 'Hvězdy: {n}/3',
  },

  moves: {
    start: 'Začátek',
    previous: 'Předchozí tah',
    stopPlayback: 'Zastavit přehrávání',
    playThrough: 'Přehrát partii',
    playThroughLong: 'Přehrát partii tah po tahu',
    list: 'Seznam tahů',
    empty: 'Zahrané tahy se objeví zde.',
    reviewGroup: 'Projít tahy',
    firstMove: 'První tah (Home)',
    previousArrow: 'Předchozí tah (šipka vlevo)',
    nextArrow: 'Další tah (šipka vpravo)',
    lastMove: 'Poslední tah (End)',
  },

  gate: {
    stillFree:
      'Hrát, učit se, řešit úlohy a analyzovat partie můžeš úplně volně, bez zakládání čehokoli. Účet je zdarma: jméno, heslo a adresa je nepovinná.',
    lookAnyway: 'Přesto se podívat',
  },

  appli: {
    title: 'Aplikace pro Android',
    intro: 'Le Coup Parfait v telefonu: ikona na ploše, celá obrazovka a žádný prohlížeč.',
    download: 'Stáhnout aplikaci',
    fileLine: 'Verze {version} · soubor APK pro Android',
    installTitle: 'Instalace',
    step1:
      'Na telefonu s Androidem klepni na „Stáhnout aplikaci“. Pokud prohlížeč varuje, že takový soubor může být škodlivý, stažení potvrď.',
    step2:
      'Otevři soubor le-coup-parfait.apk z oznámení o stažení nebo v aplikaci Soubory, ve složce Stažené.',
    step3:
      'Poprvé Android blokuje aplikace mimo Obchod Play: klepni na „Nastavení“, povol tento zdroj a vrať se zpět.',
    step4: 'Klepni na „Instalovat“. Na ploše se objeví jezdec.',
    fromComputer: 'U počítače? Otevři tuto stránku v telefonu.',
    iphone:
      'Na iPhonu a iPadu není co instalovat: přidej web na plochu v Safari tlačítkem sdílení a pak „Přidat na plochu“.',
    updatesTitle: 'Aktualizace',
    updatesContent:
      'Obsah se aktualizuje sám: aplikace ukazuje živý web a každá novinka je tu hned.',
    updatesShell:
      'Samotná aplikace se mění méně často. Když vyjde nová verze, nabídne ti ji a nainstaluje přes starou: účet, partie i nastavení zůstanou.',
    notificationsTitle: 'Oznámení',
    notificationsInApp:
      'Aplikace tě upozorní jako každá jiná: pozvánka ke hře, žádost o přátelství, korespondenční tah, úloha dne. Zapni je v Nastavení, na kartě Oznámení.',
    yourApp: 'Tvá aplikace',
    installedVersion: 'Verze {version}',
    upToDate: 'Aktuální',
    newVersion: 'Verze {version} je připravena.',
    update: 'Aktualizovat',
    auto: 'Automatická aktualizace',
    updatesByPlay: 'Aktualizace přicházejí přes Obchod Play, jako u ostatních aplikací.',
    autoHint:
      'Když vyjde nová verze, aplikace ji sama stáhne a otevře instalaci. Android vždy žádá o potvrzení.',
    stepAuthorize:
      'Povol aplikaci „Le Coup Parfait“ instalovat aplikace a vrať se sem: aktualizace bude pokračovat sama.',
    stepDownload: 'Stahování aktualizace…',
    stepDownloadPercent: 'Stahování aktualizace… {pourcentage} %',
    stepInstaller: 'Potvrď aktualizaci v okně Androidu.',
    stepError: 'Aktualizaci se nepodařilo stáhnout. Zkontroluj připojení a zkus to znovu.',
    signInTitle: 'Oznámení na tomto telefonu',
    signInBlurb:
      'Přihlas se v aplikaci: pak budeš dostávat pozvánky, korespondenční tahy a připomínku úlohy dne.',
    bannerTitle: 'Nová verze aplikace',
    bannerBlurb: 'Verze {version} se nainstaluje přes tuto: účet a partie zůstanou.',
  },

  suppressionCompte: {
    title: 'Smazat účet',
    intro: 'Je to natrvalo: cesta zpět není.',
    erased:
      'Co se smaže: e-mailová adresa, heslo, postup, analýzy a studie, přátelé, výzvy, oznámení, rating a jeho historie.',
    kept: 'Co zůstane: tvé partie pod anonymním jménem (joueur-…), protože patří i soupeřům. Nic v nich už neukazuje na tvůj účet.',
    password: 'Tvé heslo',
    confirmName: 'Pro potvrzení napiš své jméno {pseudo}',
    button: 'Natrvalo smazat můj účet',
    done: 'Tvůj účet je smazaný. Na shledanou!',
    signedOut: 'Nejdřív se přihlas: smazání se potvrzuje heslem.',
    admin:
      'Účet správce odtud smazat nelze: jeho jméno dává práva a získal by je ten, kdo by si ho pak vzal.',
    forgot: 'Zapomenuté heslo? Nejdřív ho obnov a pak se sem vrať.',
    link: 'Smazat můj účet',
  },

  confidentialite: {
    title: 'Zásady ochrany soukromí',
    intro:
      'Co o tobě Le Coup Parfait ví, proč, jak dlouho a jak to všechno smazat. Žádné reklamy, žádné měření návštěvnosti, žádný prodej dat: nic z toho tu není.',
    updated: 'Aktualizováno: {date}',
    whoTitle: 'Kdo odpovídá',
    who: 'Tento web je instance Le Coup Parfait, svobodného softwaru. Provozuje ji její správce a jen ten má přístup k serveru a databázi.',
    contact: 'S dotazy ke svým údajům piš na: {contact}.',
    contactUnknown: 'S dotazy ke svým údajům piš správci této instance.',
    withoutAccountTitle: 'Bez účtu',
    withoutAccount:
      'Hrát, učit se a analyzovat jde i bez účtu. Nastavení a postup pak zůstávají v prohlížeči: server je nevidí. Ukládá se jediná cookie, pro jazyk, aby zprávy serveru byly ve správném (jeden rok).',
    accountTitle: 'S účtem',
    accountPublic:
      'Uživatelské jméno, avatar, ratingy, statistiky a poslední partie. Jsou veřejné: tak funguje žebříček.',
    accountPassword: 'Otisk (hash) hesla, nikdy samotné heslo.',
    accountGoogle:
      'Při přihlášení přes Google: identifikátor účtu Google a, je-li ověřená, e-mailová adresa. Google se zase dozví, že se přihlašuješ do Le Coup Parfait.',
    accountEmail: 'E-mailová adresa, pokud ji zadáš: slouží jen k obnově hesla.',
    accountProgress:
      'Tvoje partie, postup (lekce, úlohy, kariéra, výzva dne), uložené analýzy a studie, účty, které sleduje tvůj trenér, přátelé a výzvy.',
    accountSessions:
      'Tvoje relace s názvem prohlížeče, aby šla zařízení poznat, a cookie, která drží přihlášení (30 dní).',
    notificationsTitle: 'Oznámení',
    notifications:
      'Když je zapneš, zařízení se zaregistruje s tvým časovým pásmem, aby denní připomínka přišla včas. V prohlížeči je obsah zašifrovaný jen pro něj: Google, Mozilla nebo Apple ho předají, aniž by ho mohly přečíst. V aplikaci pro Android jde přes Firebase Cloud Messaging od Googlu, který může číst nadpis i text, například „Někdo tě zve ke hře“. „Už nedostávat“ registraci smaže.',
    outsideTitle: 'Co opouští server',
    outsideTablebase:
      'Koncovky s nejvýš sedmi figurami: do databází koncovek Lichess se posílá jen pozice.',
    outsideImport: 'Import partií: zadané uživatelské jméno se posílá na chess.com nebo Lichess.',
    outsideLichess:
      'Hra na Lichess, pokud propojíš účet: prohlížeč mluví přímo s Lichess, který vidí tvoje partie a IP adresu. Oprávnění zůstává v tvém zařízení a na tento server se nikdy nedostane. „Odpojit“ ho zruší.',
    outsideCoach:
      'Trenér, pokud mu dovolíš sledovat účet: tvoje jméno na Chess.com nebo Lichess se tu uchovává a náš server tam pravidelně čte tvoje partie, dokud to nezastavíš.',
    outsideAi:
      'AI asistent, pokud ho nastavíš: pozice nebo tahy, analýza a tvoje otázka jdou ke zvolenému poskytovateli (OpenAI, Anthropic, Google, Mistral, OVHcloud…), beze jmen hráčů. Klíč, je-li potřeba, prochází tímto serverem, který ho neuchovává ani nezapisuje do žádného záznamu. Místní model, třeba Ollama, volá přímo prohlížeč.',
    outsideEmail: 'E-maily pro obnovu hesla, na tvoji adresu.',
    outsideVoice:
      'Hlasová syntéza prohlížeče může podle systému používat online službu. Vlastní hlas serveru zůstává na serveru.',
    outsideNothingElse: 'Nic dalšího: žádné písmo, skript ani obrázek se nenačítá z jiného webu.',
    chatTitle: 'Chat v partiích',
    chat: 'Zprávy z živé partie se uchovávají jen po dobu partie. Když nějakou nahlásíš, uloží se se jménem autora, aby ji správce mohl přečíst, a nejpozději po 90 dnech se smaže. Zablokovaní hráči zůstávají v tvém prohlížeči.',
    retentionTitle: 'Jak dlouho',
    retention:
      'Údaje zůstávají, dokud existuje účet. Relace vyprší po 30 dnech. Databáze se zálohuje každý den a každá záloha se drží 14 dní: smazané údaje tedy po dvou týdnech zmizí úplně.',
    deleteTitle: 'Smazat účet',
    delete:
      'Účet můžeš smazat kdykoli, z profilu nebo ze zvláštní stránky, v aplikaci i v prohlížeči. Smaže se vše, co patří jen tobě. Partie, které patří i soupeřům, zůstanou pod anonymním jménem a nic v nich na tebe neukazuje.',
    rightsTitle: 'Tvoje práva',
    rights:
      'O kopii svých údajů, jejich opravu nebo smazání můžeš požádat na výše uvedeném kontaktu. Při neshodě se můžeš obrátit i na úřad pro ochranu osobních údajů.',
  },

  horsLigne: {
    title: 'Bez připojení',
    pageNeedsNetwork: 'Tato stránka ho potřebuje. Zatím můžeš použít:',
    stillWorks: 'Co funguje offline',
    retry: 'Zkusit znovu',
    ratedNeedsNetwork: 'Hodnocené partie potřebují připojení.',
    engineTakesOver: 'Bez připojení: počítač pokračuje s enginem tvého zařízení.',
    settingTitle: 'Offline',
    settingBlurb: 'Lekce, tvá zahájení a partie proti počítači, i ve vlaku.',
    ready: 'Připraveno',
    downloading: 'Stahování… {n} %',
    failed: 'Stahování se přerušilo. Zkus to znovu.',
    download: 'Stáhnout',
    downloadSize: 'Stáhnout ({mo} MB)',
  },

  installDesktop: {
    title: 'Na tvém počítači',
    intro:
      'Ikona na ploše a vlastní okno, bez karet a adresního řádku. Nic se nestahuje: je to stejný web.',
    button: 'Nainstalovat do tohoto počítače',
    done: 'Nainstalováno: Le Coup Parfait čeká na ploše.',
    chrome: 'Chrome nebo Edge: klikni na ikonu instalace vpravo v adresním řádku.',
    safari: 'Safari na Macu: nabídka Soubor, pak „Přidat do Docku“.',
    firefox: 'Firefox web nainstalovat neumí: otevři tuto stránku v Chrome nebo Edge.',
  },

  install: {
    alreadyDone: 'Už hotovo: čteš to v nainstalované aplikaci.',
    ios: 'Na iPhonu a iPadu: sdílení, pak „Přidat na plochu“. Zapne to i oznámení.',
    blurb:
      'Ikona na ploše, celá obrazovka, žádný adresní řádek a nic ke stažení z obchodu: je to stejný web.',
    manual: 'Hledej „Nainstalovat“ nebo „Přidat na plochu“ v nabídce prohlížeče.',
  },

  leaderboard: {
    unavailable: 'Žebříček není dostupný',
    unavailableHint: 'Za chvíli bude zpět. Zbytek webu funguje.',
    empty: 'V žebříčku zatím nikdo není',
    intro: 'Rating Glicko-2 jako na velkých platformách. K zařazení je potřeba partií: {n}.',
    gamesAndWinRate: 'Partie: {n} · výhry: {taux} %',
    emptyHint:
      'K zařazení je potřeba hodnocených partií v tomto tempu: {n}. Účet musí mít oba hráči.',
    conservativeBefore: 'Pořadí určuje',
    conservativeStrong: 'opatrný rating',
    conservativeAfter:
      ' — odečítají se dvě směrodatné odchylky. Po třech výhrách je úroveň hráče stále nejistá, a tak hned nezíská první místo. Pravidelné hraní nejistotu snižuje a posouvá tě nahoru.',
    provisionalNote:
      'Otazník znamená předběžný rating: ještě se hodně hýbe. Zpřesní se asi po deseti partiích, se soupeři daleko od tvé úrovně po více.',
  },

  verify: {
    alreadyDoneText: 'Adresa {pseudo} už byla potvrzena. Nic dalšího není potřeba.',
    thanksText: 'Díky, {pseudo}. Adresa poslouží k obnovení ztraceného hesla, a k ničemu jinému.',
    incompleteLink: 'Tento odkaz je neúplný.',
    serverUnreachable: 'Server je nedostupný.',
    alreadyDone: 'Už to bylo hotové',
    confirmed: 'Adresa potvrzena',
    accountWorks: 'Tvůj účet funguje: zbývá jen potvrdit adresu.',
  },

  stakesList: {
    pageIntro:
      'Zahájení ({n}) vysvětlená tím, o co usilují, ne variantami: myšlenka, pěšcová struktura, plán obou stran a past v prvních deseti tazích.',
    afterE4: 'Po 1.e4',
    afterE4Sub: 'Centrum obsazené hned a šest způsobů odpovědi.',
    afterD4: 'Po 1.d4',
    afterD4Sub: 'Pomalejší, zavřenější, s plány na třicet tahů.',
    noCentrePawn: 'Bez pěšce v centru',
    noCentrePawnSub: 'Anglická a Rétiho hra: centrum se kontroluje zdálky, figurami.',
    title: 'O co jde v zahájeních',
    intro:
      'Žádná varianta nazpaměť. Deset tahů teorie nepomůže, když v jedenáctém nevíš, co chceš, a soupeř skoro vždy opustí knihu ve čtvrtém. Zbývá plán: tři věty na zahájení a platí celou partii.',
    searchPlaceholder: 'Hledat zahájení, kód ECO, past…',
    searchAria: 'Hledat v kartách zahájení',
    noMatch:
      'Výrazu „{recherche}“ neodpovídá žádná karta. Průzkumník zná všech 3810 pojmenovaných zahájení.',
    explorerNote:
      'Tvé zahájení tu není? Průzkumník jich zná 3810, pozná je i při přehození tahů a ukáže statistiky podle úrovně.',
  },

  game: {
    timeLeftOf: 'Zbývající čas: {nom}',
    writesToYou: '{nom} ti píše',
    unreadMessages: 'Nepřečtených zpráv: {n}',
    unreadMessagesOne: 'Nepřečtených zpráv: {n}',
    yourTurn: 'Jsi na tahu',
    opponentTurn: 'Soupeř přemýšlí…',
    thinking: 'Přemýšlí…',
    check: 'Šach!',
    checkmate: 'Mat',
    stalemate: 'Pat — remíza',
    draw: 'Remíza',
    resign: 'Vzdát se',
    offerDraw: 'Nabídnout remízu',
    drawOffered: 'Remíza nabídnuta',
    acceptDraw: 'Přijmout remízu',
    declineDraw: 'Odmítnout',
    takeback: 'Vzít tah zpět',
    takebackRequested: 'Žádost o vzetí zpět',
    rematch: 'Odveta',
    newGame: 'Nová partie',
    flipBoard: 'Otočit šachovnici',
    analyse: 'Analyzovat partii',
    moves: 'Tahy',
    captured: 'Sebrané kameny',
    hint: 'Nápověda',
    showThreats: 'Zobrazit hrozby',
    youWon: 'Vyhrál jsi!',
    youLost: 'Prohrál jsi',
    itsADraw: 'Remíza',
    byCheckmate: 'matem',
    byResignation: 'vzdáním',
    byTimeout: 'na čas',
    byStalemate: 'patem',
    byRepetition: 'opakováním pozice',
    byFiftyMoves: 'pravidlem padesáti tahů',
    byInsufficientMaterial: 'nedostatek materiálu',
    ratingChange: 'Hodnocení',
    over: {
      whiteWins: 'Bílý vyhrává',
      blackWins: 'Černý vyhrává',
      win: 'Výhra!',
      loss: 'Prohra',
      draw: 'Remíza',
      close: 'Zavřít',
      against: 'soupeř: {adversaire}',
      moveCount: 'tahů: {n}',
      moveCountOne: 'tahů: {n}',
      share: 'Sdílet',
      shareWin: 'Výhra v šachu, soupeř: {adversaire} ({coups}). Jsi na řadě!',
      shareLoss: '{adversaire} mě poráží v šachu ({coups}). Zvládneš to lépe?',
      shareDraw: 'Remíza, soupeř: {adversaire} ({coups}). Zvládneš to lépe?',
      shareLocal: 'Šachová partie skončila ({coups}). Zahrajeme si?',
      shareCopied: 'Výsledek zkopírován',
      shareCopiedHint: 'Vlož ho, kam chceš.',
      shareFailed: 'Nelze zkopírovat',
      notRated: 'Nehodnocená partie:',
      timeoutNoMate: 'čas vypršel, ale soupeř už nemohl dát mat',
      continueUntimed: 'Pokračovat bez hodin',
      continueUntimedHint: 'Výsledek na čas platí; zbytek se do statistik nepočítá.',
      continuedUntimed: 'Partie pokračovala po konci: tento výsledek se do statistik nepočítá.',
      rewindMate: 'Zpět před mat',
      rewindMateHint:
        'Prohra se dál počítá. Zahraj konec jinak a uvidíš, co šlo udělat. „Zpět“ vrací ještě dál.',
      pgnEvent: 'Partie Le Coup Parfait',
      seanceTheme: 'Téma lekce',
      seanceNever: 'Téma se v této partii neobjevilo. Stává se: zkus stejnou lekci v jiné.',
      seanceFor: 'pro tebe',
      seanceAgainst: 'proti tobě',
      seanceMovesBefore: 'Objevilo se u tvých tahů',
      seanceMovesAfter: '— najdeš je v seznamu tahů nebo v analýze.',
      questTitle: 'Úkol dne',
      questDone: '— hotovo',
      questAllDone: 'Všechny úkoly dne jsou hotové.',
      questRemaining: 'Dnes ti zbývá {n} úkol.',
      questRemainingPlural: 'Dnes ti zbývá úkolů: {n}.',
      questTodo: 'Ještě ne: je potřeba výhra. Ještě jedna partie a je to.',
      backToQuests: 'Zpět na úkoly dne',
      playAgain: 'Hrát další partii',
      backToMenu: 'Zpět do nabídky',
    },
    reasons: {
      checkmate: 'matem',
      stalemate: 'patem — král není v šachu, ale žádný tah není možný',
      resign: 'vzdáním',
      timeout: 'na čas',
      draw: 'dohodou',
      insufficientMaterial: 'nedostatečný materiál k matu',
      threefold: 'trojím opakováním pozice',
      fiftyMoves: 'podle pravidla padesáti tahů',
      aborted: 'partie zrušena',
      abandoned: 'partie opuštěna',
    },
    view2D: 'Pohled 2D',
    view3D: 'Pohled 3D',
    switchView: 'Změnit pohled',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nnebo celé PGN, nebo pozice FEN.',
    doneServer: 'Analýza hotova (engine na serveru).',
    doneBrowser: 'Analýza hotova (engine v prohlížeči).',
    engineServer: 'Stockfish na serveru',
    engineBrowser: 'Stockfish v prohlížeči',
    hideWhy: 'Skrýt',
    why: 'Proč?',
    winLossPoints: '−{n} b.',
    title: 'Analýza',
    pageTitle: 'Analýza s vysvětlením',
    tagShort: 'Tah za tahem: co partii zvrátilo a co bylo nejlepší.',
    moveLine: 'Tah {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} bodů výhry',
    tagLong:
      'Vlož partii a tah po tahu zjisti, co ji obrátilo: nejlepší tah na šachovnici a vysvětlený důvod.',
    noMove: 'Žádný tah nerozpoznán.',
    noMoveHint: 'Vlož PGN, FEN nebo seznam tahů.',
    failed: 'Analýza selhala.',
    tryAgainSoon: 'Zkus to za chvíli.',
    notFound: 'Analýza nenalezena.',
    notFoundHint: 'Možná byla smazána.',
    reopenFailed: 'Tuto analýzu nelze otevřít.',
    handedOverEmpty: 'Předaná partie neobsahovala tahy.',
    handedOverEmptyHint: 'Vlož PGN ručně nebo sehraj další partii.',
    clipboardUnavailable: 'Schránka není dostupná.',
    clipboardUnavailableHint: 'Vlož text ručně.',
    onlineGames: 'Tvé online partie',
    onlineGamesHint:
      'Chess.com nebo Lichess, stačí uživatelské jméno. Účet tu není potřeba a nic se neukládá.',
    gameToAnalyse: 'Partie k analýze',
    halfMoves: 'Půltahy: {n}',
    pastePlaceholder: 'Vlož PGN, seznam tahů nebo FEN',
    whichSide: 'Za koho hraješ?',
    neitherSide: 'Za nikoho',
    sideHint: 'Vysvětlení se obracejí na tohoto hráče, i u tahů soupeře.',
    depthLabel: 'Hloubka analýzy',
    depthHint:
      'Hlouběji = spolehlivěji, ale pomaleji. 18 stačí na chyby klubového hráče; 24 na rozlišení dvou dobrých tahů.',
    handedOverReady:
      'Partie je připravená, tvá barva nastavená. Uprav hloubku, jestli chceš, a spusť analýzu.',
    sharedServer:
      'Engine zkoumá každou pozici na sdíleném serveru: počítej asi třicet sekund na partii. Zdarma a bez omezení, ale stroj je jen jeden.',
    phasePositionsServer: 'Hodnocení pozic (engine na serveru)',
    phasePositionsBrowser: 'Hodnocení pozic (engine v prohlížeči)',
    phaseWriting: 'Píšeme vysvětlení',
    abort: 'Přerušit analýzu',
    engineNote:
      'Analýza běží nejprve na Stockfishi na serveru. Není-li dostupný, pokračuje v tvém prohlížeči, o něco méně hluboko.',
    pgnEvent: 'Analýza Le Coup Parfait',
    pgnCopied: 'PGN zkopírováno',
    pgnCopiedHint: 'Vlož ho, kam chceš: poznámky jsou uvnitř.',
    copyRefused: 'Prohlížeč odmítl kopírování',
    copyRefusedHint: 'Soubor získáš tlačítkem „PGN“.',
    imageFailed: 'Obrázek se nepodařil',
    imageFailedHint: 'Prohlížeč pozici nenakreslil.',
    imageSaved: 'Obrázek uložen',
    imageSavedHint: 'Pozice s vyznačeným posledním tahem.',
    gameResult: 'Výsledek partie',
    backToDashboard: 'Zpět na přehled: křivka, varianty, klíčové momenty',
    stepByStepTitle: 'Krok za krokem: šachovnice, věta, tlačítko',
    stepByStep: 'Krok za krokem',
    voiceOn: 'Zapnout hlas',
    voiceOff: 'Vypnout hlas',
    copyPgnTitle: 'Zkopírovat komentované PGN k analýze jinde',
    downloadPgnTitle: 'Stáhnout komentovanou partii jako PGN',
    saveImageTitle: 'Uložit pozici jako obrázek PNG',
    analyseAGame: 'Analyzovat partii',
    otherGame: 'Jiná partie',
    recommendedLine: 'Doporučená varianta',
    notReplayable: 'Tento tah nelze v této pozici zopakovat: vysvětlení by bylo vymyšlené.',
    whatYouCouldPlay: 'Co šlo zahrát',
    rankTitle: '{rang}. tah z {total} podle enginu',
    moveNotationTitle: 'Tah v šachové notaci',
    scoreTitle: 'Hodnocení po tomto tahu, v pěšcích. Kladné: lépe stojí bílý.',
    engineLineTitle: 'Varianta očekávaná enginem: {coups}',
    playedTitle: 'Tvůj tah v partii',
    played: 'zahraný',
    bestTitle: 'První volba enginu v této pozici: ten se měl hrát',
    best: 'nejlepší',
    summary: 'Shrnutí partie',
    accuracy: 'Přesnost',
    noTurningPoint: 'Žádný tah partii neobrátil: výhoda nikdy náhle nezměnila stranu.',
    keyMoments: 'Klíčové okamžiky',
    winner: 'Vítěz partie',
    averageLossOf: 'průměrná ztráta: {acpl} setin pěšce ·',
    performanceOf: 'výkon v této partii ≈ {elo} Elo',
    performanceTitle:
      'Jakou cenu mají tahy této partie, ne tvůj rating. Jediná hrubá chyba prohraje dobrou partii a slabý soupeř výsledek přikrášlí.',
    import: 'Importovat partii',
    importPlaceholder: 'Vlož sem PGN, FEN nebo seznam tahů…',
    analyse: 'Spustit analýzu',
    analysing: 'Probíhá analýza…',
    depth: 'Hloubka',
    bestMove: 'Nejlepší tah',
    yourMove: 'Tvůj tah',
    evaluation: 'Hodnocení',
    evalBar: 'Ukazatel hodnocení',
    whyBetter: 'Proč je to lepší',
    engineLines: 'Varianty enginu',
    openingPlayed: 'Zahrané zahájení',
    estimatedLevel: 'Odhadovaná úroveň',
    averageLoss: 'Průměrná ztráta',
    exportPgn: 'Exportovat do PGN',
    speak: 'Přečíst nahlas',
    stopSpeaking: 'Zastavit čtení',
  },

  ia: {
    title: 'Asistent AI',
    optional: 'Volitelné. Všechno ostatní v aplikaci funguje i bez něj.',
    blurbBefore:
      'Vysvětlení každého tahu píše sama aplikace, offline a bez klíče. Připojením vlastního účtu přidáš ještě jedno:',
    blurbStrong: 'rozbor celé partie a odpovědi na vlastní otázky',
    blurbAfter: '— „co kdybych zahrál jinak?“, „proč je to pole slabé?“.',
    enable: 'Zapnout asistenta',
    enableHint: 'S vlastním účtem, nebo s bezplatnou službou, která ho nepotřebuje.',
    provider: 'Poskytovatel',
    onYourMachine: 'na tvém počítači',
    keyRequired: 'klíč nutný',
    keyOptional: 'klíč nepovinný',
    apiKey: 'Klíč API',
    pasteKey: 'Sem vlož svůj klíč',
    keyOptionalPlaceholder: 'Nech prázdné, pokud služba klíč nechce',
    keyStorage: 'Uloženo jen v tomto prohlížeči, nikdy na našich serverech ani u tvého účtu.',
    model: 'Model',
    refreshList: 'Obnovit seznam',
    pickModel: '— vyber model —',
    savedModel: '{modele} (uložený)',
    noModelLocal: 'Žádný model nenalezen. Spusť službu, stáhni model a obnov seznam.',
    noModelRemote:
      'Zadej klíč a uvidíš seznam, nebo napiš označení modelu, které používá tvůj poskytovatel.',
    retiredModel:
      'Tento model patří k vyřazené generaci. Selže hned při prvním dotazu, vyber novější.',
    seeModels: 'Zobrazit modely {fournisseur} ↗',
    answerLength: 'Délka odpovědi',
    lengthShort: 'velmi krátká',
    lengthMedium: 'přiměřená',
    lengthLong: 'podrobná',
    testConnection: 'Vyzkoušet spojení',
    testOk: 'odpovídá',
    testKo: 'selhalo',
    answers: 'Asistent odpovídá.',
    noAnswer: 'Asistent neodpovídá.',
    remoteKeyBefore: 'Tvůj klíč je uložen v tomto prohlížeči a posílá se jen na',
    remoteKeyMiddle: '. Prohlížeče zakazují volat tyto služby přímo, takže dotaz',
    remoteKeyStrong: 'prochází tímto serverem',
    remoteKeyAfter:
      ', který ho předá dál a nic si nenechá. Na serveru, který neprovozuješ, to znamená důvěřovat provozovateli; místní služba tuhle nevýhodu nemá.',
    localKeyBefore: 'Tato služba běží na tvém počítači: prohlížeč s ní mluví přímo a',
    localKeyStrong: 'přes naše servery nic neprochází',
    localKeyAfter:
      '. Když dotaz selže, většinou je potřeba službě povolit odpovídat webovým stránkám (proměnná',
    localKeyEnd: 'u Ollamy).',
    keysCleared: 'Klíče z tohoto prohlížeče smazány.',
    clearKeys: 'Smazat všechny mé klíče z tohoto prohlížeče',
    otherService: 'Jiná služba',
    removeProvider: 'Odebrat {nom}',
    customName: 'Název',
    customUrl: 'Adresa API',
    customUrlHint: 'Základní adresa kompatibilní s OpenAI, bez „/chat/completions“.',
    customAdd: 'Přidat',
    addOpenAiService: 'Přidat službu kompatibilní s OpenAI',
    badAddress: 'Neplatná adresa.',
    badAddressHint: 'Například: https://api.groq.com/openai/v1',
    defaultCustomName: 'Služba kompatibilní s OpenAI',
    groupFree: 'Zdarma',
    groupAccount: 'S vlastním účtem',
    noKeyNeeded: 'bez klíče',
    freeKey: 'klíč zdarma',
    someModelsFree: 'částečně zdarma',
    getKey: 'Vytvořit klíč u {fournisseur} ↗',
    mayLog: 'Bezplatné dotazy si tento poskytovatel může uchovávat.',
    nonCommercial: 'Zdarma jen pro nekomerční použití.',
    keyIsBilled: 'Bez klíče zdarma. Když klíč zadáš, používání se účtuje.',
    emptyAnswer: 'Model nic neodpověděl. Zkus to znovu, nebo v nastavení asistenta vyber jiný.',
    freeLimit:
      'Bezplatný limit této služby je vyčerpán. Vyber jiného bezplatného poskytovatele, nebo to zkus později.',
    cutShort: 'Odpověď skončila předčasně.',
    gameTitle: 'Rozbor partie od AI',
    gameInvite: 'AI projde tvou partii podle analýzy enginu: co ji rozhodlo a na čem pracovat.',
    gameConnect: 'Připojit AI',
    gameStart: 'Rozebrat partii',
    gameWarning: 'Napsala to AI, může se mýlit. Rozhodující jsou čísla enginu.',
    gameSettings: 'Nastavení asistenta AI',
    askHabit: 'Která chyba se opakuje?',
    askTraining: 'Na čem mám tento týden pracovat?',
  },

  commentary: {
    winChancesLost: ' · −{n} b. šance na výhru',
    best: 'nejlepší',
    listenWhy: 'Poslechnout, proč {coup}',
    listenExplanationOf: 'Poslechnout vysvětlení tahu {coup}',
    playInstead: '{coup} – raději tohle',
    notReplayable: 'Tento tah nelze v této pozici zopakovat.',
    notReplayableHint: 'Vysvětlení by bylo jen hádání.',
    placeholder:
      'Režim komentářů je zapnutý. Po každém tahu uvidíš, co šlo zahrát: tři nejlepší možnosti a důvod každé z nich.',
    staleBefore: 'K tvému tahu',
    staleAfter: '– pozice se od té doby změnila.',
    check: 'Šach',
    mate: 'Mat',
    review: 'Podívat se znovu',
    analysing: 'Analýza tahu…',
    muteVoice: 'Ztlumit hlas',
    unmuteVoice: 'Zapnout hlas',
    replayFull: 'Přehrát znovu celé vysvětlení',
    replay: 'Přehrát znovu vysvětlení',
    hideBestMove: 'Skrýt navržený tah na šachovnici',
    showBestMove: 'Zobrazit navržený tah na šachovnici',
    bestMoveAria: 'Zobrazit navržený tah',
    resume: 'Pokračovat v partii',
    pauseToRead: 'Pozastavit na čtení',
    resumeShort: 'Pokračovat',
    pauseShort: 'Pauza',
    whatYouCouldPlay: 'Co šlo zahrát',
    played: 'zahraný',
    yourMoveBest: 'Tvůj tah – ten nejlepší',
    nothingBetter: 'Engine nic lepšího neměl.',
    disable: 'Vypnout režim komentářů',
    toggleTitle: 'Komentovat každý tah živě',
    mode: 'Režim komentáře',
  },

  quality: {
    brilliant: 'Skvělé',
    great: 'Jediný tah',
    best: 'Nejlepší tah',
    excellent: 'Výborné',
    good: 'Dobrý tah',
    book: 'Teorie',
    forced: 'Vynucený tah',
    inaccuracy: 'Nepřesnost',
    mistake: 'Chyba',
    blunder: 'Hrubá chyba',
    miss: 'Promarněná příležitost',
  },

  legend: {
    aria: 'Co znamenají šipky',
    safeWins: 'Získáš materiál',
    safeWinsTitle: 'Tento tah získá víc, než riskuje.',
    safeSquare: 'Bezpečné pole',
    safeSquareTitle: 'Figura tam není napadená, nebo je krytá.',
    evenTrade: 'Rovná výměna',
    evenTradeTitle: 'Ztratíš tolik, kolik bereš.',
    losesPiece: 'Ztratíš figuru',
    losesPieceTitle: 'Figura by tam byla sebrána bez dostatečné náhrady.',
    played: 'Tvůj tah',
    playedTitle: 'Tvůj poslední tah.',
    playedBad: 'Tvůj tah (chyba)',
    playedBadTitle: 'Zahraný tah: engine ho hodnotí výrazně hůř.',
    best: 'Raději tohle',
    bestTitle: 'Co bylo lepší zahrát místo tvého tahu v předchozí pozici.',
    hint: 'Nápověda',
    hintTitle: 'Tah z nápovědy.',
    look: 'Stojí za pohled',
    lookTitle: 'To, co ti ukazuje trenér.',
    danger: 'Hrozba',
    dangerTitle: 'Tah soupeře, na který si dát pozor.',
    solution: 'Řešení',
    solutionTitle: 'Očekávaný tah.',
    yourMoveNamed: '{coup} – tvůj tah',
    insteadNamed: '{coup} – místo tvého tahu',
    playedNamed: '{coup} – zahraný tah',
    mistakeNamed: '{coup} – chyba',
  },

  learn: {
    title: 'Učit se',
    subtitle: 'Vedené lekce, tvým tempem, se šachovnicí a hlasem.',
    pageTitle: 'Učit se šachy',
    intro:
      'Lekce: {lecons}, kroky: {etapes} a hlas, který vysvětlí každý tah. Můžeš začít od nuly: první lekce začíná s prázdnou šachovnicí.',
    yourProgress: 'Tvůj pokrok',
    lessonsOf: 'Lekce: {faites} / {total}',
    resumeWhere: 'Pokračuj, kde to skončilo',
    whereToStart: 'Kde začít',
    chapterN: 'kapitola {n}',
    stepOf: 'krok {n} / {total}',
    stepsCount: 'kroky: {n}',
    chaptersCount: 'kapitoly: {n}',
    expandAll: 'Rozbalit vše',
    collapseAll: 'Sbalit vše',
    chapterHeading: 'Kapitola {n}',
    doneOf: 'hotovo: {faites} / {total}',
    resumable: 'lze pokračovat',
    totalHours:
      'Celkem asi {n} h obsahu. Žádná lekce není zamčená: jdi, kam chceš, v libovolném pořadí.',
    palierTitle: 'Tvůj stupeň',
    palierBlurb:
      'Kurz seřazený podle toho, co tě na tvé úrovni stojí nejvíc bodů, a motivy, které ti opravdu unikají.',
    palierDetail: 'Podle ratingu nebo testu s dvanácti pozicemi',
    principesTitle: 'Zásady a tahák',
    principesBlurb: 'Čtyři otázky před každým tahem a zásady tří fází, každá se svou výjimkou.',
    principesDetail: 'Tahák se zobrazuje i během tvých partií',
    ecouteTitle: 'Poslouchat kurz',
    ecouteBlurb: 'Lekce čtené nahlas, bez dotyku. Na opakování při jiné činnosti.',
    ecouteDetail: 'kroky za sebou: {etapes}',
    seanceTitle: 'Tréninková partie',
    seanceShort: 'partie kolem jednoho tématu',
    seanceBlurb: 'Partie s předem oznámeným tématem a rozborem, který ukáže, kde se objevilo.',
    seanceDetail: 'Soupeř podle tvého stupně',
    chapters: 'Kapitoly',
    lessons: 'lekcí',
    minutes: 'min',
    start: 'Začít',
    resume: 'Pokračovat',
    completed: 'Hotovo',
    locked: 'Zatím zamčeno',
    nextLesson: 'Další lekce',
    previousLesson: 'Předchozí lekce',
    yourTurnToPlay: 'Jsi na řadě: zahraj uvedený tah.',
    correct: 'Přesně tak!',
    tryAgain: 'Ne tak docela — zkus to znovu.',
    showMe: 'Ukaž mi to',
    replay: 'Přehrát znovu',
    progress: 'Postup',
    levels: {
      beginner: 'Začátečník',
      intermediate: 'Pokročilý',
      advanced: 'Zkušený',
    },
  },

  train: {
    title: 'Trénink',
    intro:
      'Stejné pozice, čtyři způsoby použití: hledat správný tah, rychle ho poznat, vyřešit jednu denně, nebo si změřit úroveň.',
    puzzles: 'Úlohy',
    puzzlesBlurb:
      'Jedna pozice, jeden tah k nalezení. Obtížnost se řídí tebou a chyba úlohu neukončí.',
    puzzlesDetail: '6 milionů pozic · 12 témat · osobní rating',
    rush: 'Puzzle rush',
    rushBlurb: 'Co nejvíc pozic, než vyprší čas. Tady se už nepočítá, tady se poznává.',
    rushDetail: '3 minuty, 5 minut nebo přežití · tři chyby a kolo končí',
    daily: 'Výzva dne',
    dailyBlurb: 'Jediná pozice, stejná pro všechny na tvé úrovni. Další přijde o půlnoci.',
    dailyDetail: 'Počítá se do série a do denních úkolů',
    dailyDone: 'hotovo',
    levelTest: 'Test úrovně',
    levelTestBlurb:
      'Dvanáct pozic, těžších nebo lehčích podle odpovědí. Na konci odhad úrovně a to, na čem pracovat.',
    levelTestDetail: 'Šest minut · nemění tvé Elo ani rating úloh',
  },

  progress: {
    title: 'Zlepšit se',
    intro:
      'Lekce a kariéra k učení, pozice k procvičování, příručky po ruce. Tvůj stupeň napoví, kde začít.',
    metaDesc: 'Tvůj stupeň, test úrovně, vedené lekce, kariéra a úlohy na jednom místě.',
    palier: 'Tvůj stupeň',
    palierBlurb: 'Co na tvé úrovni stojí nejvíc bodů a které motivy ti unikají.',
    palierDetail: 'Podle tvého ratingu nebo testu úrovně',
    levelTest: 'Test úrovně',
    levelTestBlurb: 'Pozice těžší nebo lehčí podle tvých odpovědí. Na konci stupeň a co trénovat.',
    levelTestDetail: 'Nemění tvé Elo ani rating úloh',
    lessons: 'Vedené lekce',
    lessonsBlurb: 'Šachovnice, hlas, který vysvětlí každý tah, a nic není zamčené.',
    lessonsDetail: 'Lekce ({n}): od pravidel po repertoár zahájení',
    career: 'Kariéra',
    careerBlurb: 'Kapitoly k projití, každá s lekcí, úlohami a soubojem.',
    careerDetail: 'Vyžaduje účet, aby se uložil tvůj pokrok',
    puzzles: 'Úlohy',
    puzzlesBlurb: 'Jedna pozice, jeden tah k nalezení. Obtížnost se přizpůsobí tobě.',
    puzzlesDetail: 'Chyba úlohu neukončí',
    daily: 'Výzva dne',
    dailyBlurb: 'Stejná pozice pro všechny na tvé úrovni. Další přijde o půlnoci.',
    dailyDetail: 'Počítá se do tvé série',
    dailyDone: 'hotovo',
  },

  level: {
    title: 'Test úrovně',
    intro:
      'Dvanáct pozic, těžších nebo lehčích podle tvých odpovědí. Na konci odhad úrovně a to, co tě posune.',
    howItWorks: 'Jak to funguje',
    how1: 'Jedna pozice, jeden tah a dál. Když ho najdeš, další bude těžší, jinak lehčí. Bez nápovědy a druhého pokusu.',
    how2: 'Pozice jsou z katalogu Lichess a jejich obtížnost změřily miliony pokusů. Není to názor, je to měření.',
    how3: 'Test nemění hodnocení úloh ani tvé Elo. Počítej se šesti minutami.',
    lastTest: 'Poslední test: {elo}, {date}. Opakování tento výsledek nahradí.',
    start: 'Spustit test',
    seeMyTier: 'Zobrazit můj stupeň',
    loadFailed: 'Pozici se nepodařilo načíst.',
    serviceDown: 'Služba úloh není dostupná.',
    needsCatalogue: 'Test se brzy vrátí. Zatím si můžeš zahrát partii.',
    levelSetFailed: 'Úroveň je změřená, ale nepodařilo se nastavit prvního soupeře.',
    positionOf: 'Pozice {n} z {total}',
    positionRating: 'hodnocení {cote}',
    whiteToPlay: 'Bílý na tahu: najdi nejlepší tah.',
    blackToPlay: 'Černý na tahu: najdi nejlepší tah.',
    found: 'Nalezeno',
    missed: 'Vedle',
    theMoveWas: 'Správný tah:',
    nothingToFix: 'Teď není co opravovat: test měří, neučí. Tento motiv najdeš v seznamu na konci.',
    nextPosition: 'Další pozice',
    seeMyLevel: 'Zobrazit mou úroveň',
    whereWeAre: 'Jak je na tom měření',
    nextAround: 'Další pozice kolem',
    narrowing: 'Odhad se s každou odpovědí zpřesňuje.',
    yourLevel: 'Tvá odhadovaná úroveň',
    foundOf: '{reussies} / {total} nalezeno',
    inGame: 'v partiích, zhruba: stupnice hodnocení aplikace',
    range: 'mezi {bas} a {haut}',
    pickedUp: 'Tvůj test úrovně byl převzat',
    pickedUpHint: 'Tvé počáteční hodnocení je {elo}, ne nula. První partie ho upraví.',
    unknownPosition: 'Jedna z pozic testu nebyla nalezena.',
    incoherentRun: 'Tento průběh nevypadá jako dokončený test.',
    onPuzzleScale: 'na stupnici úloh',
    twoNumbers:
      'Čísla se liší a je to normální: úloha prozradí, že je co hledat, partie nikdy. První slouží k výběru soupeřů, druhé k výběru cvičení.',
    yourTier: 'Tvůj stupeň',
    firstOpponentBefore: 'První navržený soupeř proti počítači:',
    firstOpponentAfter:
      'Všechny stupně ({paliers}) zůstávají dostupné posuvníkem oběma směry a rating se mění jen hraním.',
    whatProgresses: 'Co mě teď posune',
    playAtThisLevel: 'Hrát na této úrovni',
    retake: 'Zopakovat test',
  },

  tier: {
    sources: {
      partie: 'podle tvého hodnocení v partiích',
      puzzle: 'odhad podle hodnocení v úlohách',
      test: 'podle testu úrovně',
      declare: 'podle údaje z registrace',
    },
    title: 'Tvůj stupeň',
    intro:
      'Program seřazený ne podle kapitol, ale podle toho, co tě na tvé úrovni stojí nejvíc bodů. Nic nového k učení, jen pořadí.',
    yourLevel: 'Tvá úroveň',
    nextTierFrom: 'Další stupeň od {min}: {nom}.',
    takeTest: 'Udělat test úrovně',
    retake: 'Zopakovat test',
    fromDeclaration:
      'Toto číslo vychází z odpovědi při registraci, ne z měření. K ověření stačí dvanáct pozic.',
    stale:
      'Měření je staré {jours} dní. Pokud od té doby proběhl trénink, tento program už není tvůj.',
    testNeutral: 'Dvanáct pozic, šest minut. Test nemění hodnocení ani hodnocení úloh.',
    unknown:
      'Tvou úroveň zatím neznáme: žádná hodnocená partie, žádná úloha. Stačí dvanáct pozic a žádné hodnocení se nezmění.',
    showAnyway: 'Začínám, přesto ukázat',
    weaknesses: 'Co ti opravdu uniká',
    weaknessesCount: 'Změřené motivy: {n}',
    weaknessesHint:
      'Spočteno z tvých úloh, motiv po motivu. Méně než pětkrát viděné se nepočítají: dvě chyby ze dvou nic neznamenají.',
    weaknessFound: 'Nalezeno {n} z {total}',
    bestReturn: 'Co se teď nejvíc vyplatí',
    tierNamed: 'Stupeň',
    eloAndAbove: 'od {min} Elo',
    eloRange: '{min} – {max} Elo',
    leversCount: 'Páky: {n}, podle přínosu',
    practise: 'Vyzkoušet v praxi',
    practiseHint:
      'Tréninková partie na tvém stupni: vhodný soupeř, předem ohlášené téma, komentáře a přehled, kde se téma objevilo.',
    session: 'Tréninková partie',
    sixTiers: 'Šest stupňů',
    backToMine: 'Zpět na můj stupeň',
    alreadySeen: 'už viděno',
    lessonNamed: 'Lekce · {titre}',
    guidedLesson: 'Lekce s průvodcem',
    puzzlesOnTheme: 'Úlohy na toto téma',
    inGameSpeed: '({cadence}, partie: {parties})',
    inGameSpeedOne: '({cadence}, partie: {parties})',
    provisionalLeft: '— zatím předběžně: k ustálení chybí partií aspoň {n}',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Zásady a tahák',
    intro: 'Čtyři otázky před tahem a vůdčí zásady ({n}), každá s případem, kdy neplatí.',
    theMemo: 'tahák',
    beforeEveryMove: 'Před každým tahem.',
    memoHint:
      'Deset vteřin, v tomto pořadí. První otázka je nejdůležitější a nejopomíjenější: na nižších úrovních je nejčastější chybou hrát svůj plán bez pohledu na soupeřův tah.',
    showInGame: 'Zobrazovat tahák při mých partiích',
    showInGameHint:
      'Sbalitelný panel pod šachovnicí, proti počítači. Vypni ho, jakmile se z toho stane zvyk: to je cíl každé pomůcky.',
    listTitle: 'Zásady a jejich výjimky',
    shownCount: 'Zobrazeno: {n}',
    opening: 'Zahájení',
    endgame: 'Koncovka',
    positional: 'Poziční hra',
    phase: 'Fáze partie',
    allPhases: 'Vše',
    middlegameShort: 'Střední hra',
    spokenPrinciple: '{regle} {pourquoi} Výjimka: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Vyzkoušet v praxi',
    practiseHint:
      'Přečtená zásada nic nezmění; zásada použitá dvacetkrát za sebou změní všechno. Proto výukové partie předem oznamují téma.',
    readAloud: 'Každou zásadu si lze poslechnout: reproduktor vpravo.',
  },

  puzzles: {
    solutionSpoken: 'Řešení je {coup}',
    title: 'Úlohy',
    streakChip: 'série: {n}',
    subtitle: 'Šest milionů taktických pozic, podle témat a úrovně.',
    yourRating: 'Tvoje hodnocení v úlohách',
    findTheMove: 'Najdi nejlepší tah',
    whiteToPlay: 'Bílý na tahu',
    blackToPlay: 'Černý na tahu',
    correct: 'Dobře viděno!',
    incorrect: 'To není ono.',
    solved: 'Vyřešeno',
    next: 'Další úloha',
    retry: 'Zkusit znovu',
    showSolution: 'Ukázat řešení',
    themes: 'Témata',
    allThemes: 'Všechna témata',
    streak: 'Série',
    loadFailed: 'Úlohu se nepodařilo načíst.',
    unusable: 'Tato úloha je nepoužitelná',
    unusableHint: 'Pozice této úlohy neodpovídá řešení. Další bude v pořádku.',
    noneAvailable: 'Žádná úloha není k dispozici',
    emptyBase: 'Úlohy se brzy vrátí. Zkus to za chvíli.',
    serviceDown: 'Služba úloh není dostupná.',
    spokenWhite: 'Bílý na tahu. Najdi nejlepší tah.',
    spokenBlack: 'Černý na tahu. Najdi nejlepší tah.',
    onlyOne: 'Najdi nejlepší tah. Je jen jeden.',
    findBest: '— najdi nejlepší tah',
    notIt: 'To není on. Zkus to ještě jednou.',
    solutionIs: 'Řešení:',
    dailyDone: 'Denní výzva splněna!',
    dailyAlreadyDone: 'dnes už hotovo',
    dailyOnlyOne: 'jediná pozice',
    timedRun: 'Na čas',
    solvedTitle: 'Vyřešeno!',
    solvedDaily: 'To byla pozice dne, stejná pro všechny na tvé úrovni. Další přijde o půlnoci.',
    solvedFirstTry: 'Napoprvé. Přesně tohle bylo třeba vidět.',
    solvedAfterTries: 'Dobrá hra. Vyřeš ještě jednu na stejné téma, ať se motiv usadí.',
    failedTitle: 'Vedle',
    shouldHavePlayed: 'Správný tah byl',
    replayRevealed:
      'Zahraj pozici znovu: když tah provedeš, začneš motiv poznávat na první pohled.',
    replayOrReveal:
      'Zahraj pozici znovu, nebo si vyžádej řešení: když tah provedeš, začneš motiv poznávat na první pohled.',
    whatToSee: 'Co bylo třeba vidět',
    puzzleRating: 'Hodnocení úloh: {cote}',
    skip: 'Přeskočit',
    restart: 'Začít znovu',
    myQuests: 'Moje úkoly',
    leaveDaily: 'Jiné úlohy',
    seeCategory: 'Zobrazit kategorii',
    accountHint: 'Vytvoř si účet, ať můžeš sledovat hodnocení úloh a nevídat stejné pozice.',
    themeNames: {
      all: 'Vše',
      fork: 'Vidlička',
      pin: 'Vazba',
      skewer: 'Rentgen',
      discoveredAttack: 'Odtažný útok',
      hangingPiece: 'Visící figura',
      mateIn1: 'Mat 1. tahem',
      mateIn2: 'Mat 2. tahem',
      backRankMate: 'Mat na poslední řadě',
      sacrifice: 'Oběť',
      promotion: 'Proměna',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Chycená figura',
      quietMove: 'Tichý tah',
    },
    dailyPuzzle: 'Úloha dne',
  },

  session: {
    badge: 'lekce s partií',
    opponentLevel: '{elo} Elo · úroveň {niveau}',
    atThisTier: 'na tomto stupni: {n}',
    title: 'Tréninková partie',
    countOne: 'lekcí: {n}',
    countMany: 'lekcí: {n}',
    intro:
      'Partie s počítačem: soupeř na tvé úrovni, téma ohlášené předem a shrnutí, které řekne, kde se objevilo.',
    whichLevel: 'Na jaké úrovni',
    opponentBefore: 'Tvůj soupeř:',
    opponentAfter:
      ', asi {elo} Elo, tedy zhruba tvoje úroveň. Nejde o zkoušku síly: s příliš silným soupeřem se téma nikdy neobjeví.',
    whichTheme: 'Na jaké téma',
    pickForMe: 'Vyber za mě',
    beforeStarting: 'Než začneš',
    commentEachMove: 'Komentovat každý tah',
    commentEachMoveHint:
      'Po každém tvém tahu tři nejlepší možnosti s důvodem a doporučená se šipkou. Dobře se hraje i bez toho.',
    whatYouWatch: 'Co sleduješ',
    atTheEnd: 'Na konci',
    debriefPromise:
      'Shrnutí spočítá pozice, kde se objevilo „{theme}“, pro tebe i proti tobě, a uvede tahy.',
    start: 'Začít',
    pickTheme: 'Vyber téma',
  },

  coach: {
    nav: 'Můj trenér',
    navHint: 'Sleduje tvé partie z Chess.com a Lichess',
    metaTitle: 'Můj trenér',
    metaDesc: 'Trenér čte tvé partie z Chess.com a Lichess, rozebírá je a říká, na čem pracovat.',
    title: 'Můj trenér',
    intro: 'Rozebírá tvé partie z Chess.com a Lichess, i když tu nejsi.',
    gateTitle: 'Trenér potřebuje účet',
    gateWhy: 'Ukládá tvé partie a chyby pod tvým jménem.',
    gain1: 'Tvé partie z Chess.com a Lichess, rozebrané samy',
    gain2: 'Tvé chyby, připravené k zopakování',
    gain3: 'Na čem pracovat nejdřív',
    loadFailed: 'Trenéra teď nelze zastihnout.',
    saveFailed: 'Teď to nelze změnit.',
    toWorkOn: 'K procvičení',
    opening: 'Zahájení',
    middlegame: 'Střední hra',
    endgame: 'Koncovka',
    adviceOpening: 'Nejvíc ztrácíš na začátku partie.',
    adviceMiddlegame: 'Nejvíc ztrácíš uprostřed partie.',
    adviceEndgame: 'Nejvíc ztrácíš na konci partie.',
    trainOpening: 'Trénovat moje zahájení',
    trainMiddlegame: 'Řešit úlohy',
    trainEndgame: 'Hrát koncovky',
    yourMistakes: 'Tvé chyby',
    nothingStandsOut: 'Nic nápadného',
    keepPlaying: 'Hraj dál: s více partiemi toho trenér řekne víc.',
    review: 'Zopakovat moje chyby: {n}',
    reviewOne: 'Zopakovat moji chybu',
    won: 'Výhry',
    drawn: 'Remízy',
    lost: 'Prohry',
    accuracy: 'Přesnost',
    lastGames: 'Poslední partie',
    noMistake: 'bez chyb',
    mistakes: 'chyby: {n}',
    mistakesOne: '1 chyba',
    accounts: 'Sledované účty',
    follow: 'Sledovat',
    stop: 'Zastavit',
    stopAria: 'Přestat sledovat {service}',
    homeLink: 'Můj trenér · chyby k zopakování: {n}',
    homeLinkOne: 'Můj trenér · 1 chyba k zopakování',
    followThis: 'Ať trenér sleduje moje partie',
    unknownPlayer: 'Jméno nenalezeno.',
    stateWaiting: 'Trenér hledá tvé partie…',
    stateAnalysing: 'Rozebírané partie: {n}…',
    stateAnalysingOne: 'Rozebírá se 1 partie…',
    stateUpToDate: 'Aktuální',
    stateTrouble: 'Bez odpovědi, proběhne další pokus.',
  },

  revoir: {
    nav: 'Moje chyby k zopakování',
    navHint: 'Tvoje vlastní chyby, znovu a ve správnou chvíli',
    metaTitle: 'Moje chyby k opakování',
    metaDesc:
      'Chyby z tvých analýz se vracejí ve stále delších odstupech, dokud je nezahraješ správně.',
    title: 'Moje chyby k opakování',
    intro:
      'Chyby z tvých analýz přicházejí sem. Najdeš tah a pozice se vrátí později; nenajdeš a vrátí se zítra.',
    dueToday: 'Dnes k opakování: {n}',
    box: 'Přihrádka {n} z {max}',
    findBetter: 'Najdi něco lepšího než {coup}',
    findBetterHint: 'Tak se hrálo v tvé partii. Bylo i něco lepšího.',
    dontKnow: 'Nevidím to',
    notThis: 'Tenhle ne.',
    foundTitle: 'Nalezeno',
    foundHint: 'Vrátí se: {date}.',
    missedTitle: 'Tentokrát ne',
    missedHint: 'Vrátí se zítra.',
    bestWas: 'Nejlepší tah:',
    youPlayed: 'V tvé partii:',
    why: 'Proč',
    next: 'Další pozice',
    finish: 'Dokončit',
    doneTitle: 'Opakování hotovo',
    doneScore: 'Dnes nalezeno: {ok} z {n}.',
    doneHint: 'Nenalezené se vrátí zítra, ostatní později.',
    backToProgress: 'Zpět k pokroku',
    nothingDue: 'Dnes není co opakovat',
    nothingDueHint: 'Další opakování: {date}.',
    noAnalysis: 'Zatím žádná analýza',
    noAnalysisHint:
      'Po přihlášení analyzuj svou partii: její chyby přijdou sem, dokud je nezahraješ správně.',
    analyse: 'Analyzovat partii',
    noMistake: 'Žádná chyba nenalezena',
    noMistakeHint: 'Uložené analýzy neobsahují tvoji chybu, nebo nebyla známa tvoje barva.',
    catchingUp: 'Hledáme chyby v tvých analýzách…',
    loadFailed: 'Tvoje chyby se nepodařilo načíst.',
    needsAccount: 'K opakování chyb je potřeba účet',
    needsAccountHint:
      'Chyby pocházejí z uložených analýz a opakování tě musí další den najít: je třeba vědět, čí jsou.',
    gateTitle: 'K opakování chyb je potřeba účet',
    gateWhy: 'Pozice pocházejí z uložených analýz a plán si tě musí pamatovat ze dne na den.',
    gain1: 'Tvoje chyby z každé analyzované partie',
    gain2: 'Vracejí se po 1, 2, 4, 8 a pak 16 dnech, dokud je nacházíš',
    gain3: 'Vysvětlení každé chyby, jakmile pozici sehraješ',
  },

  mesOuvertures: {
    nav: 'Moje zahájení',
    navHint: 'Vyber si je a přehrávej, dokud je neumíš',
    metaTitle: 'Moje zahájení',
    metaDesc:
      'Vyber si zahájení a přehrávej je tah po tahu, ve stále delších odstupech, dokud je neumíš.',
    title: 'Moje zahájení',
    intro: 'Vyber si zahájení a přehrávej je, dokud je neumíš.',
    asWhite: 'Za bílého',
    asBlack: 'Za černého',
    pickOne: 'Vyber si níže první zahájení.',
    upToDate: 'Vše hotovo. Další lekce: {date}.',
    today: 'Varianty k přehrání: {n}',
    todayOne: '1 varianta k přehrání',
    start: 'Začít',
    progressOf: 'Pokrok: {nom}',
    replay: 'Přehrát: {nom}',
    quit: 'Odejít',
    doneTitle: 'Lekce skončila',
    doneHint: 'Varianty se vrátí v pravý čas.',
    backToList: 'Moje zahájení',
    yourMove: 'Jaký je tvůj tah?',
    playThis: 'Zahraj {coup}',
    alsoPlayed: 'To se hraje také. Najdi druhý tah.',
    showMe: 'Ukaž mi ho',
    seen: 'Teď ty, bez nápovědy',
    clean: 'Bez chyb',
    again: 'Vrátí se na konci lekce',
    fromMemory: 'Přehrát zpaměti',
    next: 'Pokračovat',
    train: 'Trénovat',
  },

  rush: {
    errorsOf: 'Chyby: {n} z {max}',
    errorsOfOne: 'Chyby: {n} z {max}',
    title: 'Na čas',
    whiteToPlay: 'Bílý na tahu: najdi tah, rychle.',
    blackToPlay: 'Černý na tahu: najdi tah, rychle.',
    hint: 'Úloha za úlohou, stále těžší. Tři chyby a konec.',
    threeMinutes: '3 minuty',
    threeMinutesHint: 'Nejnapínavější. Přestaneš počítat a začneš poznávat.',
    fiveMinutes: '5 minut',
    fiveMinutesHint: 'Akorát na to, dostat se do rytmu.',
    survival: 'Přežití',
    survivalHint: 'Bez hodin. Tři chyby a je konec.',
    preparing: 'Připravuje se…',
    start: 'Začít',
    footer: 'Úlohy učí hledat, tento běh učí poznávat. To v rychlých partiích chybí nejvíc.',
    backToPuzzles: 'Zpět k úlohám',
    solvedCount: 'vyřešených úloh',
    solvedOne: 'úloha vyřešena',
    recordIs: 'Tvůj rekord:',
    puzzlesWord: 'úloh.',
    solvedWord: 'vyřešeno',
    newRecord: 'Nový rekord',
    recordStays: 'Tvůj rekord zůstává {n}.',
    playAgain: 'Hrát znovu',
    changeMode: 'Změnit režim',
    stopRun: 'Zastavit',
  },

  duel: {
    title: 'Souboj v úlohách',
    hint: 'Stejné úlohy, tři minuty, nejvýš tři chyby. Vyhrává, kdo jich vyřeší víc.',
    challenge: 'Vyzvat',
    challengeFriend: 'Vyzvat přítele',
    noFriends: 'Zatím není koho vyzvat',
    noFriendsHint: 'Přidej přítele a vrať se sem.',
    addFriend: 'Přidat přítele',
    needsAccount: 'K souboji je potřeba účet',
    from: '{pseudo} tě vyzývá na souboj',
    detail: '{n} min · stejné úlohy',
    waitingAnswer: 'Čekáme na odpověď: {pseudo}…',
    waitingPlayer: 'Čekáme na: {pseudo}…',
    waitingHint: 'Souboj začne, jakmile tu budete oba.',
    declined: 'Výzva odmítnuta: {pseudo}.',
    gone: 'Tento souboj už neexistuje',
    allDuels: 'Vybrat přítele',
    getReady: 'Můžeme?',
    seriesOver: 'Hotovo!',
    waitingEnd: '{pseudo} ještě hraje.',
    won: 'Výhra!',
    lost: 'Prohra',
    draw: 'Remíza',
    fewerErrors: 'Rozhodly chyby.',
    rematch: 'Odveta',
    stop: 'Zastavit',
    offline: 'Spojení přerušeno. Zkoušíme znovu…',
  },

  correspondence: {
    daysLeft: 'zbývá dní: {n}',
    dayLeftOne: 'zbývá {n} den',
    title: 'Korespondenční',
    hint: 'Tah, kdy můžeš. Nikdo nečeká u obrazovky.',
    needsAccount: 'Korespondenční hra vyžaduje účet',
    needsAccountHint: 'Partie na několik týdnů tě musí při každé návštěvě znovu najít.',
    moveRefused: 'Tah odmítnut.',
    noGame: 'Žádná partie. Začni s někým z kontaktů.',
    newGame: 'Nová partie',
    newGameHint: 'Začíná se na obrazovce hry volbou tempa ve dnech.',
    playSomeone: 'Hrát s někým',
    yourTurnIn: 'Jsi na tahu: {temps}',
    waiting: 'Čeká se',
    finished: 'dokončeno · {resultat}',
    yourTurnShort: 'jsi na tahu · {temps}',
    waitingShort: 'čeká se',
    overdue: 'po termínu',
    hoursLeft: 'zbývá {n} h',
    resignConfirm: 'Vzdát tuto partii?',
    pickAGame: 'Vyber partii vlevo, nebo začni novou s někým ze seznamu.',
    versus: 'soupeř: {nom}',
    youPlayDay: '· tvá barva: {couleur} · dny na tah: {n}',
    youPlayDays: '· tvá barva: {couleur} · dny na tah: {n}',
    gameOver: 'Konec partie: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Základní maty',
        texte:
          'Jak zmatit osamělého krále: dámou, věží, dvěma věžemi, dvěma střelci a nakonec střelcem a jezdcem, což jediné chce skutečnou metodu. Bez těchto technik je zisk materiálu k ničemu.',
      },
      pawn: {
        nom: 'Pěšcové koncovky',
        texte:
          'Jen králové a pěšci. Na pohled nejjednodušší, ve skutečnosti nejnemilosrdnější: jediný nepřesný tah promění výhru v remízu. Tady se učí opozice a pravidlo čtverce.',
      },
      bishop: {
        nom: 'Střelcové koncovky',
        texte:
          'Střelec je silný v otevřených pozicích, ale ovládá jen polovinu polí. Odtud past střelce špatné barvy, která z koncovek s pěšcem navíc dělá remízu.',
      },
      knight: {
        nom: 'Jezdcové koncovky',
        texte:
          'Jezdec je pomalý: přes šachovnici potřebuje několik tahů. V těchto koncovkách záleží na postavení krále mnohem víc než na jezdci.',
      },
      'knight-bishop': {
        nom: 'Střelec proti jezdci',
        texte:
          'Klasický souboj. Otevřená pozice a pěšci na obou křídlech: vládne střelec. Uzavřená pozice a zablokovaní pěšci: navrch má jezdec.',
      },
      'rook-pawn': {
        nom: 'Věžové koncovky s pěšci',
        texte:
          'V praxi zdaleka nejčastější. Lucena, Philidor, věž za volným pěšcem: pár klíčových pozic stačí k záchraně nebo výhře stovek partií.',
      },
      'rook-pieces': {
        nom: 'Věž proti figurám',
        texte:
          'Věž proti střelci, proti jezdci, proti dvěma lehkým figurám. Nevyrovnaný materiál, kde počítání bodů skoro nic neříká.',
      },
      queen: {
        nom: 'Dámské koncovky',
        texte:
          'Dáma dává šach za šachem: tyhle koncovky se hrají na ostří nože, mezi vynucenou výhrou a věčným šachem.',
      },
    },
    configurations: 'Konfigurace: {n}',
    solvedOf: 'Vyřešeno: {n} / {total}',
    drawHeld: 'Remíza udržena!',
    missingBase: 'Koncovky nejsou dostupné',
    source: 'Pozice z {depot}, pod licencí GPL-3.0.',
    missingBaseHint: 'Koncovky budou brzy zpět. Zkus to za chvíli.',
    title: 'Trénink koncovek',
    intro:
      'Uspořádané pozice: {n}. Dostaneš cíl, vyhrát nebo udržet remízu, a počítač se brání, jak nejlépe umí. Musíš to dohrát: žádné řešení k odříkání tu není.',
    yourObjective: 'Tvůj cíl',
    piecesCount: 'Figury: {n}',
    solved: 'vyřešená koncovka',
    difficultyOf: 'obtížnost {n}/5',
    spokenDraw: 'Tvá barva: {couleur}. Udrž remízu.',
    spokenMate: ' Nejrychlejší mat, tahy: {n}.',
    playAndWin: 'Tvá barva: {couleur}. Vyhraj tuto pozici.{mat}',
    allFamilies: 'Všechny skupiny',
    win: 'Vyhrát',
    holdDraw: 'Udržet remízu',
    mateIn: ' · mat {n}. tahem',
    winWithMate: 'Vyhrát: nejrychlejší mat, tahy: {n}',
    wonMessage: 'Vyhráno. Techniku už umíš.',
    drawnMessage: 'Remíza udržena. Přesně to bylo potřeba.',
    thisExercise: 'toto cvičení',
    listenInstruction: 'Poslechnout zadání',
    youPlay: 'Tvá barva: {couleur}. Počítač se brání ze všech sil a nic ti nedaruje.',
    won: 'Vyhráno!',
    missed: 'Cíl nesplněn',
    lost: 'Pozice prohrána',
    retryWin:
      'Pozice byla vyhraná. Zkus to znovu: v koncovce stačí jediná nepřesnost a všechno je pryč.',
    retryDraw: 'Bylo třeba vydržet. Zkus to znovu a najdi přesné pole pro krále.',
    acquired: 'Technika zvládnuta. Pokračuj další pozicí, o stupínek těžší.',
    fiftyMoves:
      'Platí pravidlo padesáti tahů: bez pokroku je partie prohlášena za remízu, a to je neúspěch, je-li cílem výhra.',
  },

  clock: {
    noMove: 'Žádný zaznamenaný tah.',
    noMoveHint: 'Připoj elektronickou šachovnici a partie se zapíše sama.',
    intro:
      'Polož zařízení mezi oba hráče. Každý po tahu ťukne na svou stranu, jako u mechanických hodin. S elektronickou šachovnicí se ničeho dotýkat nemusíš: vidí tah, přepne hodiny a zapíše partii.',
    start: 'Začít: bílý na tahu',
    startHint: 'První ťuknutí spustí hodiny bílého, aniž ubere čas.',
    analyse: 'Analyzovat partii',
    asSeenByBoard: 'Partie, jak ji viděla šachovnice',
  },

  savedAnalyses: {
    sourceLocal: 'Partie sehraná zde',
    sourceChesscom: 'Import z Chess.com',
    sourceLichess: 'Import z Lichess',
    sourcePgn: 'Vložené PGN',
    depth: 'hloubka {n}',
    accuracy: 'přesnost: {n} %',
    unshareAria: 'Přestat sdílet analýzu {blancs} – {noirs}',
    shareAria: 'Sdílet analýzu {blancs} – {noirs}',
    title: 'Tvoje analýzy',
    unshare: 'Přestat sdílet: odkaz přestane fungovat',
    share: 'Sdílet odkazem, bez účtu',
    forget: 'Zapomenout tuto analýzu',
    forgetNamed: 'Zapomenout analýzu {blancs} – {noirs}',
    removeFailed: 'Nepodařilo se zrušit.',
    linkRemoved: 'Odkaz zrušen',
    linkRemovedHint: 'Analýzu už tímto odkazem nelze otevřít.',
    shareFailed: 'Nepodařilo se sdílet.',
    linkCopied: 'Odkaz zkopírován',
    shareLink: 'Odkaz ke sdílení',
    deleteFailed: 'Nepodařilo se smazat.',
    hint: 'Už spočítané: otevřou se hned, engine znovu nepracuje.',
  },

  streak: {
    days: 'Dny: {n}',
    dayOne: '{n} den',
    daysShort: '{n} d',
    record: 'rekord: {n}',
    inARow: 'Dny v řadě: {n}',
    inARowOne: 'Dny v řadě: {n}',
    goToDaily: 'dní v řadě – k úloze dne',
    seeStreak: 'dní v řadě – zobrazit sérii',
    streakOf: 'Série: {n}',
    lastSevenDays: 'posledních sedm dní · dnešek vpravo',
    resetsToZero: 'Jeden prázdný den a plamínek začíná od nuly.',
    todayBefore: 'Dnes:',
    questsOf: 'z {total} úkolů.',
    questOf: 'z {total} úkolů.',
    atStake: ' Tvá série je v ohrožení.',
    dailyAlreadyDone: 'Úloha dne už je hotová',
    takeDaily: 'Na úlohu dne',
    ofOneDay: 'série: {n} den',
    ofDays: 'série: {n} dní',
    dayCounts: 'Den se počítá, jakmile splníš jeden z {n} úkolů, a úloha dne je jedním z nich.',
    otherQuests: 'Zobrazit další úkoly: {n}',
  },

  stakes: {
    listenStakes: 'Poslechnout, oč jde: {nom}',
    spoken:
      '{nom}. {idee} Struktura: {structure} Plán bílého: {planBlancs} Plán černého: {planNoirs} Past: {piege}',
    forWhite: 'za bílého',
    forBlack: 'za černého',
    whitePlan: 'Plán bílého',
    blackPlan: 'Plán černého',
    structure: 'Struktura',
    trap: 'Past',
    guidedLesson: 'Lekce s průvodcem',
    seeOnBoard: 'Ukázat na šachovnici',
  },

  errors: {
    somethingWrong: 'Něco se pokazilo',
    somethingWrongHint:
      'Obrazovku se nepodařilo zobrazit. Není to tvoje chyba a nejspíš to není natrvalo: většinou stačí to zkusit znovu.',
    notFound: 'Tato stránka neexistuje',
    notFoundHint: 'Adresa může být stará, nebo byla hledaná partie, profil či studie smazána.',
    incidentRef: 'Číslo incidentu:',
    backHome: 'Zpět na úvod',
    playAGame: 'Zahrát partii',
  },

  arenas: {
    running: 'Probíhá',
    scheduled: 'Připravuje se',
    finished: 'Skončené',
    createFailed: 'Nepodařilo se vytvořit.',
    created: 'Aréna vytvořena.',
    createdHint: 'Začne za pět minut.',
    soloBlurb: 'Ty proti počítači. Tři až sedm soupeřů zvolené nebo různé síly, pořadí podle bodů.',
    title: 'Arény',
    hint: 'Přijď a odejdi, kdy chceš. Po partii hned dostaneš nového soupeře.',
    namePlaceholder: 'Název arény: „Čtvrteční blitz“',
    nameAria: 'Název nové arény',
    create: 'Vytvořit',
    createHint: '3 minuty na partii, 45 minut arény, začátek za 5 minut.',
    none: 'Žádná aréna',
    noneSignedIn: 'Vytvoř ji: začne za pět minut, ostatní stihnou přijít.',
    noneSignedOut: 'Pro vytvoření se přihlas.',
    footer:
      'Aréna má smysl jen s davem: ve třech je to čekárna v převleku. Dej vědět přátelům, než ji otevřeš.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Křídelní zahájení',
        texte: 'Vše, co není 1.e4 ani 1.d4 d5: anglická, Rétiho, holandská, Benoni.',
      },
      B: {
        nom: 'Polootevřené hry',
        texte: '1.e4 a odpověď jiná než 1…e5: sicilská, Caro-Kann, Pircova, skandinávská.',
      },
      C: {
        nom: 'Otevřené hry a francouzská',
        texte: '1.e4 e5: španělská, italská, královský gambit a k tomu francouzská obrana.',
      },
      D: {
        nom: 'Zavřené hry a Grünfeldova',
        texte: '1.d4 d5: dámský gambit s nesčetnými větvemi a k tomu Grünfeldova obrana.',
      },
      E: {
        nom: 'Indické obrany',
        texte: '1.d4 Jf6 bez 2…d5: Nimcovičova, dámská indická, královská indická, katalánská.',
      },
    },
    englishName: 'Anglický název: {nom}',
    movesCount: 'tahů: {n}',
    movesCountOne: 'tahů: {n}',
    gamesCount: 'Partie: {n}',
    moveGames: '{coup}, partie: {n}',
    title: 'Zahájení',
    subtitle: '3810 zaznamenaných zahájení, vysvětlených a hratelných.',
    explorer: 'Prohlížeč',
    searchPlaceholder: 'Hledat zahájení nebo kód ECO…',
    variations: 'variant',
    playThis: 'Zahrát tuto variantu',
    mainLine: 'Hlavní varianta',
    popularity: 'Oblíbenost',
    whiteWins: 'Bílý',
    draws: 'Remízy',
    blackWins: 'Černý',
    catalogued: 'Zahájení v katalogu: {n}.',
    bothColours: 'Hraješ za obě barvy',
    bothColoursAfter:
      '— je to studijní šachovnice, nikdo neodpovídá. Jdi tah po tahu a sleduj, kam která větev vede.',
    stakesLink: 'O co jde v klubových zahájeních ({n})',
    exactlyListed: 'Pozice je přesně v databázi.',
    lastKnown: 'Poslední známá pozice: {n}. tah. Dál už je to mimo teorii.',
    startHint:
      'Zahraj první tah na šachovnici, nebo vyber zahájení ze seznamu. Každá větev má název a kód: uvidíš, jak se zahájení zpřesňuje.',
    unlisted: 'Tato pozice není v katalogu. Zahraj známý tah nebo vyber zahájení.',
    continuations: 'Teoretická pokračování',
    searchOpening: 'Hledat zahájení nebo kód ECO…',
    searchAria: 'Hledat zahájení',
    searchTitle: 'Hledat zahájení',
    searchHint: 'Napiš název (sicilská, francouzská, dámský gambit), nebo nahoře vyber svazek ECO.',
    datasetNote: 'Data {source}, volné dílo (CC0).',
    bandBeginner: 'Začátečník',
    bandClub: 'Klub',
    bandStrong: 'Silní',
    whatIsPlayed: 'Co se tu hraje',
    coverageBefore: 'Statistiky pokrývají první tahy:',
    coverageStrong: '{n}',
    coverageAfter: '. Dál je každá pozice příliš vzácná, než aby procento něco znamenalo.',
    tooRare:
      'Méně než čtyřicet partií na této úrovni z této pozice: příliš málo na poctivý závěr. Tady už jsou neprošlapané cesty.',
    footer:
      'Partie: {parties} · tah {coup} z {total} pokrytých · druhé procento je výsledek strany na tahu, remíza se počítá za půl bodu.',
    masterGames: 'Partie mistrů',
  },

  chapitres: {
    c1: {
      titre: 'Figury a jejich cesty',
      objectif: 'Táhnout každou figurou a poznat mat.',
    },
    c2: {
      titre: 'Nic nenechat viset',
      objectif: 'Před každým tahem zkontrolovat, co může soupeř vzít.',
    },
    c3: {
      titre: 'Vyvést figury',
      objectif: 'Vývin, rošáda, centrum, přesně v tomto pořadí.',
    },
    c4: {
      titre: 'Vidlička a vazba',
      objectif: 'Vidět dva motivy, které vyhrávají nejvíc partií.',
    },
    c5: {
      titre: 'Dotáhnout vyhranou partii',
      objectif: 'Dát mat dámou, pak věží. Bez váhání.',
    },
    c6: {
      titre: 'Ustát útok',
      objectif: 'Žádná panika: ubránit se a pak udeřit v centru.',
    },
    c7: {
      titre: 'Počítat materiál',
      objectif: 'Vědět, jestli je výměna dobrá, ještě než k ní dojde.',
    },
    c8: {
      titre: 'Vlastní zahájení',
      objectif: 'Zahrát prvních osm tahů bez přemýšlení, oběma barvami.',
    },
    c9: {
      titre: 'Přijmout, nebo odmítnout gambit',
      objectif: 'Zvážit nabízeného pěšce proti času, který stojí.',
    },
    c10: {
      titre: 'Pěšcové koncovky',
      objectif: 'Vyhrát koncovku, kterou všichni prohrávají: králové a pěšci.',
    },
    c11: {
      titre: 'Plán, ne tah',
      objectif: 'Vybrat slabinu v soupeřově táboře a zahrát tři tahy k ní.',
    },
    c12: {
      titre: 'Bez záchranné sítě',
      objectif: 'Celá partie bez nápověd a bez komentáře. Jen ty.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'První krok',
      condition: 'Dokončit kapitolu 1',
    },
    'sans-faute': {
      nom: 'Bez chyby',
      condition: 'Získat tři hvězdy v jedné kapitole',
    },
    triplette: {
      nom: 'Hattrick',
      condition: 'Tři hvězdy ve třech kapitolách',
    },
    tacticien: {
      nom: 'Taktické oko',
      condition: 'Vyřešit 25 úloh kariéry',
    },
    erudit: {
      nom: 'Učenost',
      condition: 'Projít všech dvanáct lekcí kariéry',
    },
    revanche: {
      nom: 'Odveta',
      condition: 'Vyhrát po třech prohrách v řadě',
    },
    expeditif: {
      nom: 'Expres',
      condition: 'Vyhrát partii za méně než 25 tahů',
    },
    chirurgien: {
      nom: 'Pevná ruka',
      condition: 'Vyhrát duel bez pomoci',
    },
    'mi-chemin': {
      nom: 'V půli cesty',
      condition: 'Dojít do kapitoly 7',
    },
    'sans-filet': {
      nom: 'Bez záchranné sítě',
      condition: 'Dokončit kapitolu 12',
    },
    couronne: {
      nom: 'Koruna',
      condition: 'Dokončit celou kariéru',
    },
  },

  career: {
    tag: 'Režim kariéry',
    intro:
      'Od „vím, jak se figury pohybují“ po „celou partii bez záchranné sítě“. Každá kapitola má lekci, pět úloh a soupeře vybraného podle toho, co tě donutí procvičit.',
    needsAccount: 'Kariéra si pamatuje, kde jsi.',
    needsAccountHint: 'Účet si pamatuje cestu dvanácti kapitolami. Je zdarma: jméno a heslo.',
    restartConfirm: 'Začít kariéru znovu od první kapitoly?',
    restartHint: 'Hvězdy, body a úspěchy kariéry se smažou.',
    restartAction: 'Začít znovu',
    restarted: 'Kariéra vynulována.',
    restartFailed: 'Nepodařilo se začít znovu.',
    finished: 'Kariéra dokončena.',
    finishedHint:
      'Dvanáct kapitol je za tebou. Dál se hraje proti lidem: tam začínají skutečná překvapení.',
    challengeSomeone: 'Vyzvat někoho',
    doItAllAgain: 'Projít vše znovu',
    restart: 'Restartovat',
    starsTitle: 'Hvězdy ze všech kapitol',
    badgesTitle: 'Odemčené úspěchy',
    losingStreak: 'Prohry v řadě: {n}. Stává se.',
    easedBefore: 'Soupeř klesá na',
    easedAfter:
      'pro tento pokus, aby šlo znovu chytit rytmus. Projít si lekci často pomůže víc než další partie: tam se vysvětluje, co tě stojí body.',
    easedNone:
      'Tvůj soupeř je už nejslabší na stupnici: mírnější není. Projít si lekci často pomůže víc než další partie: tam se vysvětluje, co tě stojí body.',
    reviewLesson: 'Zopakovat lekci',
    playAnyway: 'Přesto hrát',
    comingUp: 'už brzy',
    starsOf3: 'Hvězdy: {n}/3',
    chapterOf: 'Kapitola {n} z {total}',
    allDone: 'Všechno hotovo: otevírá se další kapitola.',
    streakNote: 'Prohry: {n}. Nepočítají se proti tobě, vpřed vedou jen výhry.',
    streakNotePlural: 'Prohry: {n}. Nepočítají se proti tobě, vpřed vedou jen výhry.',
    badges: 'Úspěchy · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Odmítnout žádost od {pseudo}',
    nowFriends: 'Od {pseudo} už žádost byla: teď jste přátelé.',
    requestSent: 'Žádost odeslána: {pseudo}.',
    watchGameOf: 'Sledovat partii: {pseudo} proti {adversaire}',
    seeProfileOf: 'Zobrazit profil {pseudo}',
    title: 'Moji přátelé',
    hint: 'Přidej lidi, se kterými hraješ, a začni partii jedním kliknutím.',
    needsAccount: 'Kontakty vyžadují účet',
    needsAccountHint:
      'Přátele najdeš podle jména, takže nějaké potřebuješ. Trvá to deset sekund, bez e-mailu.',
    challengeSent: 'Výzva odeslána: {pseudo}.',
    challengeSentHint: 'Čeká se na odpověď.',
    copyRefused: 'Prohlížeč kopírování odmítl.',
    copyRefusedHint: 'Označ odkaz ručně.',
    inviteTitle: 'Pozvat někoho, kdo tu ještě není',
    inviteHint: 'Pošli tento odkaz. Po založení účtu budete hned přátelé.',
    oneRequest: 'Jedna žádost o přátelství',
    manyRequests: 'Žádosti o přátelství: {n}',
    accept: 'Přijmout',
    decline: 'Odmítnout',
    addExisting: 'Přidat někoho s účtem',
    searchPlaceholder: 'Uživatelské jméno…',
    searchAria: 'Hledat hráče',
    nobodyNamed: 'Nikdo s tímto jménem. Pošli raději odkaz s pozvánkou.',
    add: 'Přidat',
    myBook: 'Moje kontakty',
    timeControl: 'Tempo hry',
    emptyBook: 'Zatím nikdo. Pošli odkaz s pozvánkou, nebo vyhledej jméno někoho, kdo už účet má.',
    cancelChallenge: 'Stáhnout výzvu',
    challengeSomeone: 'Vyzvat: {pseudo}',
    play: 'Hrát',
    removeFromBook: 'Odebrat {pseudo} ze seznamu',
    remove: 'Odebrat: {pseudo}',
    pendingRequests: 'Čekající žádosti o přátelství:',
    pendingGames: 'Čekající partie',
    linkGame: 'Partie přes odkaz',
    ratedSuffix: ' · hodnocená',
    join: 'Připojit se',
    deleteGame: 'Smazat tuto partii',
    expired: 'vypršelo',
    expiresIn: 'vyprší za {temps}',
    online: 'Online',
    offline: 'Offline',
  },

  password: {
    title: 'Zapomenuté heslo',
    disabled: 'Obnovení e-mailem není na tomto serveru zapnuté.',
    intro: 'Zadej adresu svého účtu: pošleme ti odkaz pro nové heslo.',
    notPossible: 'Tady to zatím nejde',
    notPossibleHint: 'Tento server teď neposílá e-maily, a tak ti nemůže poslat odkaz.',
    askTheHost:
      'Napiš tomu, kdo tento web provozuje: může ti vrátit přístup. Tvé heslo se nezměnilo.',
    backToSignIn: 'Zpět na přihlášení',
    sent: 'Odesláno',
    sentBody: 'Patří-li adresa k účtu, odkaz je na cestě. Platí hodinu.',
    checkSpam: 'Po pár minutách nic? Podívej se do spamu.',
    emailLabel: 'E-mailová adresa',
    emailHint: 'Ta, kterou znáš z registrace.',
    sending: 'Odesíláme…',
    sendLink: 'Poslat odkaz',
    requestFailed: 'Požadavek se nezdařil.',
    serverUnreachable: 'Server je nedostupný.',
    noEmailNote: 'Obnovit lze jen účet s potvrzenou adresou.',
  },

  profile: {
    unavailable: 'Profil není dostupný',
    addressConfirmed: 'Adresa potvrzena: {adresse}',
    title: 'Profil',
    rating: 'Hodnocení',
    eloAndPeak: 'Elo {elo} · maximum {record}',
    winsShort: '{n} V',
    drawsShort: '{n} R',
    lossesShort: '{n} P',
    provisional: 'předběžné',
    gamesPlayed: 'partií',
    winRate: 'Výhry',
    bestWin: 'Nejlepší výhra',
    statistics: 'Statistiky',
    ratingHistory: 'Vývoj hodnocení',
    strengths: 'Silné stránky',
    weaknesses: 'Ke zlepšení',
    memberSinceDate: 'Členem od {date}',
    sinceGames: 'od {date}, počet hodnocených partií: {parties}.',
    seeYouSoon: 'Na viděnou!',
    deleteFailed: 'Nepodařilo se smazat.',
    gameNotFound: 'Partie nenalezena.',
    gameNotFoundHint: 'Možná byla smazána.',
    analysisFailed: 'Analýza není možná.',
    noSuchAccount: 'Účet se jménem „{pseudo}“ neexistuje.',
    serviceDown: 'Služba profilů neodpovídá. Zkus to za chvíli.',
    seeLeaderboard: 'Zobrazit žebříček',
    yourRatings: 'Tvá hodnocení',
    theirRatings: 'Hodnocení hráče',
    detailedStats: 'Podrobné statistiky',
    noRatedGame: 'Žádná hodnocená partie',
    noRatedGameHint: 'Ratingy se objeví po první hodnocené partii proti jinému účtu.',
    challengeFriend: 'Vyzvat kamaráda',
    ratingHistoryTitle: 'Vývoj hodnocení',
    recentGames: 'Poslední partie',
    noGameSaved: 'Žádná uložená partie',
    unlistedOpening: 'neznámé zahájení',
    halfMoves: 'Půltahy: {n}',
    accuracySuffix: ' · přesnost {n} %',
    analyseThisGame: 'Analyzovat tuto partii',
    analyseAgainst: 'Analyzovat partii: {adversaire}',
    forgetThisGame: 'Smazat tuto partii z historie',
    forgetAgainst: 'Smazat partii proti {adversaire}',
    collapseList: 'Sbalit seznam',
    showOthers: 'Zobrazit další partie ({n})',
    yourAccount: 'Tvůj účet',
    signOut: 'Odhlásit se',
    highestLowest: 'Nejvyšší: {max} · nejnižší: {min}',
    today: 'dnes',
    yesterday: 'včera',
    daysAgo: 'před {n} d',
    weeksAgo: 'před {n} týd.',
    emailToConfirm: 'Adresa k potvrzení',
    emailNoMail:
      ' Tento server zatím neposílá e-maily: potvrzení teď není možné, ale adresa zůstává uložená.',
    emailUntilThen: ' Do té doby nemůže posloužit k obnovení hesla.',
    linkResent: 'Odkaz znovu odeslán.',
    linkResentHint: 'Podívej se do schránky.',
    emailSent: 'Odesláno',
    emailUnavailable: 'Nedostupné',
    emailConfirm: 'Potvrdit',
    memberSince: 'Členem od',
  },

  stats: {
    whatMeans: 'Co znamená {mot}',
    colourSplit: '{blancs} s bílými, {noirs} s černými',
    title: 'Moje statistiky',
    hint: 'Z dokončených partií: {n}.',
    needsAccount: 'Statistiky vyžadují účet',
    needsAccountHint: 'Počítají se z tvých uložených partií: musíme vědět, které jsou tvé.',
    noGame: 'Zatím žádná hodnocená partie',
    noGameHint: 'Zahraj pár partií s kamarádem a statistiky se objeví zde.',
    days30: '30 dní',
    year1: '1 rok',
    all: 'Vše',
    allGames: 'Všechny partie',
    asWhite: 'Bílými',
    asBlack: 'Černými',
    gamesCount: 'Partie: {n}',
    weakSpot: 'Tvé slabé místo:',
    thisOpening: 'toto zahájení',
    unlistedOpening: 'Zahájení mimo katalog',
    weakSpotAfter: '— {taux} % bodů, partie: {parties}. Práce na této variantě se vyplatí nejvíc.',
    byOpening: 'Podle zahájení',
    noOpening: 'Žádné zahájení nebylo hráno aspoň třikrát: na závěry je brzy.',
    bySpeed: 'Podle tempa',
    howGamesEnd: 'Jak tvé partie končí',
    wonCount: 'výhry: {n}',
    wonOne: 'výhry: {n}',
    scoreBefore: 'Nejlepší výsledek:',
    scoreAround: '(kolem {heure} h). Nejslabší:',
    scoreAgainst: '(kolem {heure} h).',
    serverHour:
      'Čas serveru, ne tvůj: časová pásma neukládáme. Rozdíl přesto něco říká, přesná hodina méně.',
    clickToExplain: 'Název zahájení, tempa nebo koncovky se dá otevřít: tam zjistíš, co znamená.',
    endings: {
      checkmate: 'Mat',
      resigned: 'Vzdání',
      timeout: 'Čas vypršel',
      draw: 'Remíza',
      stalemate: 'Pat',
      abandoned: 'Soupeř odešel',
      aborted: 'Zrušeno',
    },
  },

  systeme: {
    salon: {
      joined: '{name} se připojuje k partii.',
      disconnected: '{name} ztrácí spojení.',
      declined: '{name} nechce hrát. Partie je zrušena.',
      left: '{name} opouští partii.',
      drawDeclined: 'Remíza odmítnuta.',
      takeback: 'Tah vrácen.',
      hint: '{name} žádá engine o nápovědu.',
      hintSomeone: 'Někdo žádá engine o nápovědu.',
      noShow: '{name} nečeká. Partie je zrušena.',
      notReconnected: '{name} se nevrací.',
      idleAborted: 'Nikdo netáhl: partie je zrušena.',
      aborted: 'Partie zrušena.',
      restarting: 'Server se restartuje; partie bude za chvíli pokračovat.',
    },
  },

  notifications: {
    title: 'Oznámení',
    thisDeviceOnly: 'Jen na tomto zařízení.',
    channelInvitation: 'Pozvánky ke hře',
    channelFriends: 'Přátelé',
    channelCorrespondence: 'Korespondenční',
    channelDailyChallenge: 'Výzva dne',
    iosNeedsInstall:
      'Na iPhonu a iPadu fungují oznámení jen s nainstalovanou aplikací. Klepni na tlačítko sdílení, pak na „Přidat na plochu“, a vrať se sem přes ikonu.',
    unsupported: 'Tento prohlížeč neumí přijímat oznámení.',
    needsAccount: 'Je potřeba účet: pozvánka je někomu určena.',
    refused: 'Oznámení jsou pro tento web odmítnuta. Povol je v nastavení prohlížeče vedle adresy.',
    refusedApp:
      'Oznámení aplikace jsou vypnutá. Zapni je v nastavení telefonu: Aplikace, Le Coup Parfait, Oznámení.',
    active: 'Toto zařízení bude dostávat oznámení.',
    whenWaiting: 'Když na tebe někdo čeká',
    whenWaitingHint: 'Nabídka partie, žádost o přátelství, tah soupeře v korespondenční partii.',
    dailyChallenge: 'Výzva dne',
    dailyChallengeHint: 'Připomínka na konci dne, pokud úloha ještě čeká.',
    sendTest: 'Poslat zkoušku',
    stop: 'Už nedostávat',
    blurb: 'Zpráva, když tě kamarád pozve, a připomínka denní výzvy. Nic víc.',
    enable: 'Zapnout oznámení',
  },

  settings: {
    title: 'Nastavení',
    subtitle: 'Vše platí hned a zůstane uložené v prohlížeči.',
    tabsLabel: 'Skupiny nastavení',
    tabs: {
      apparence: 'Vzhled',
      echiquier: 'Šachovnice',
      son: 'Zvuk',
      ia: 'Asistent AI',
      notifications: 'Oznámení',
    },
    appearance: 'Vzhled',
    theme: 'Motiv',
    themeHint: 'Změní náladu celé aplikace.',
    themes: {
      aurora: 'Tmavý',
      clair: 'Světlý',
    },
    board: 'Šachovnice',
    boardTexture: 'Vzor šachovnice',
    pieceSet: 'Sada kamenů',
    pieceSetHint: 'Vše se svobodnou licencí, viz stránku poděkování.',
    display: 'Zobrazení',
    defaultView: 'Výchozí pohled',
    pieceMaterial: 'Materiál figur',
    material: 'Materiál',
    pieceColours: 'Barvy figur',
    whitePiecesColour: 'Barva bílých figur',
    blackPiecesColour: 'Barva černých figur',
    white: 'bílé',
    black: 'černé',
    colours3dOnly: 'Jen pro 3D: figury 2D mají pevné barvy.',
    coordinates: 'Zobrazit souřadnice',
    coordinatesHint: 'Písmena a čísla po okrajích šachovnice.',
    legalMoveHints: 'Zobrazit možné tahy',
    legalMoveHintsHint: 'Ukáže pole, kam může vybraná figura.',
    safetyHints: 'Obarvit tahy podle nebezpečí',
    safetyHintsHint:
      'Zelená: pole je bezpečné. Červená: figuru ztratíš. Zlatá: získáš materiál. Pomůcka k učení, kterou pak vypneš.',
    memo: 'Kontrolní seznam před každým tahem',
    memoHint:
      'Čtyři otázky pod šachovnicí, bez odpovědí: co tah změnil, co napadá, co necháváš viset a jaká odpověď je nejhorší. I v hodnocených partiích.',
    openingName: 'Název zahájení během partie',
    openingNameHint: 'Ukazuje název zahájení tah po tahu.',
    announceOpening: 'Říkat zahájení nahlas',
    announceOpeningHint: 'Trenér řekne název, kdykoli se změní.',
    commentary: 'Režim komentáře',
    commentaryHint: 'Po každém tahu engine ukáže, co šlo zahrát a proč. Nedostupné proti příteli.',
    commentaryPause: 'Počkat, až si to přečteš',
    commentaryPauseHint: 'V režimu s komentářem soupeř čeká, až zvolíš „Pokračovat“.',
    lastMoveHighlight: 'Zvýraznit poslední tah',
    notation: 'Zápis tahů',
    notationLetters: 'Písmena — Nf3, Qxd5+',
    notationFigurine: 'Figurky — ♘f3, ♕xd5+',
    notationHint: 'Zápis figurkami znáš z knih: nezávisí na jazyku.',
    whiteAlwaysBottom: 'Bílý vždy dole',
    whiteAlwaysBottomHint: 'Šachovnice se neotáčí k tvé barvě.',
    highlightCheck: 'Upozornit na šach',
    highlightCheckHint: 'Červená záře kolem napadeného krále.',
    premove: 'Povolit předtahy',
    premoveHint: 'Hraj během soupeřova tahu; tvůj tah přijde hned po něm.',
    evalBarInGame: 'Ukazatel hodnocení během partie',
    evalBarInGameHint: 'Nedoporučeno: kdo při hře vidí hodnocení, nenaučí se hodnotit sám.',
    animationSpeed: 'Rychlost animace',
    animationInstant: 'okamžitě',
    effects: 'Vizuální efekty',
    effectsHint: 'Omez efekty, pokud se rozhraní seká.',
    effectsHigh: 'Efektní',
    effectsLow: 'Výkon',
    effectsDetail:
      'Efektní režim: stíny, odlesky a kontaktní stíny ve 3D. Úsporný režim: to vše vypnuto, stejná aplikace, jen střídmější a mnohem lehčí.',
    sound: 'Zvuk',
    soundEffects: 'Zvukové efekty',
    soundEffectsHint: 'Jiný zvuk pro tah, braní a šach.',
    haptics: 'Vibrace',
    hapticsHint: 'Telefon vibruje při tazích, braní a matu.',
    voiceEnabled: 'Mluvený komentář',
    voiceEnabledHint: 'Trenér čte svá vysvětlení nahlas v lekcích i analýze.',
    volume: 'Hlasitost',
    speechEngine: 'Hlasový modul',
    engineNeural: 'Neuronový hlas (doporučeno)',
    engineSystem: 'Hlas prohlížeče',
    engineHint:
      'Neuronový hlas vzniká na tvém serveru, bez třetích stran. Je přirozenější, ale začne o chvilku později.',
    neuralVoice: 'Neuronový hlas',
    neuralVoiceFirst: 'První dostupný hlas',
    browserVoiceFallback: 'Hlas prohlížeče (záložní)',
    voiceSelect: 'Hlas',
    systemDefaultVoice: 'Výchozí hlas systému',
    voiceOnline: '(online)',
    noVoices: 'Pro tento jazyk není hlas. Nainstaluj ho v nastavení systému.',
    voiceRate: 'Rychlost řeči',
    voicePitch: 'Výška hlasu',
    announceMoves: 'Říkat každý tah',
    announceMovesHint: 'Přečte tah nahlas. Hodí se, když se nedíváš na obrazovku.',
    testVoice: 'Vyzkoušet hlas',
    testVoiceNeural: 'Neuronový hlas',
    testVoiceBrowser: 'Hlas prohlížeče',
    neuralUnavailable: 'Přirozený hlas není dostupný: mluví tvé zařízení.',
    language: 'Jazyk',
    languageHint: 'Jazyk rozhraní. Lekce a vysvětlení zůstávají francouzsky nebo anglicky.',
    languageGroupLabel: 'Jazyk rozhraní',
    languageCoverage:
      'Francouzština a angličtina jsou úplné. V ostatních jazycích se chybějící texty zobrazí anglicky.',
    account: 'Účet',
    reset: 'Obnovit výchozí nastavení',
    resetConfirm: 'Obnovit všechna nastavení?',
    preview: 'Živý náhled',
    previewHint: 'Pole „{damier}“, figury „{pieces}“. Klikni na figuru a uvidíš její tahy.',
  },

  editor: {
    emptySquare: '{c}, prázdné',
    pieces: {
      wp: 'Bílý pěšec',
      wn: 'Bílý jezdec',
      wb: 'Bílý střelec',
      wr: 'Bílá věž',
      wq: 'Bílá dáma',
      wk: 'Bílý král',
      bp: 'Černý pěšec',
      bn: 'Černý jezdec',
      bb: 'Černý střelec',
      br: 'Černá věž',
      bq: 'Černá dáma',
      bk: 'Černý král',
    },
    legalMoves: 'Možné tahy: {n}.',
    legalMovesOne: 'Možné tahy: {n}.',
    title: 'Editor pozic',
    hint: 'Sestav pozici, kterou znáš odjinud, a pak ji analyzuj nebo zahraj.',
    needAKing: 'Musí tu být král každé barvy.',
    oneKingEach: 'Od každé barvy může být jen jeden král.',
    pawnOnEdge: 'Pěšec nemůže stát na první ani poslední řadě.',
    impossible: 'Nemožná pozice: krále by už šlo vzít.',
    incomplete: 'Pozice není úplná.',
    startingPosition: 'Základní postavení',
    analyseThis: 'Analyzovat tuto pozici',
    playVsComputer: 'Zahrát proti počítači',
    pieceToPlace: 'Kámen k umístění',
    fenAria: 'Pozice ve formátu FEN',
  },

  board: {
    arrowExplanation: 'Vysvětlení tahu {coup}',
    title: 'Elektronická šachovnice',
    hint: 'Hraj na vlastní šachovnici, partie tě sleduje.',
    connect: 'Připojit elektronickou šachovnici',
    promotionOn: 'Proměna na {case}: jaká figura?',
    pieceQueen: 'Dáma',
    pieceRook: 'Věž',
    pieceBishop: 'Střelec',
    pieceKnight: 'Jezdec',
    pieceKing: 'Král',
    piecePawn: 'Pěšec',
    disconnect: 'Odpojit',
    upsideDown: 'Šachovnice stojí obráceně: počítáme s tím, nic neměň.',
    noLeds: 'Tato šachovnice nemá diody: pole k opravě jsou vypsána zde.',
    toFix: 'K opravě',
    pieceInHand: 'Figura v ruce',
    ready: 'Připraveno',
  },

  explain: {
    seeOnBoard: 'Ukázat „{terme}“ na šachovnici',
    noExplanation: 'Pro „{cle}“ není vysvětlení: tento případ aplikace zatím neumí pojmenovat.',
    yourGamesBefore: 'Tvé partie:',
    yourGamesAfter: ', získáno',
    pointsScored: '% bodů.',
    endedThusBefore: 'Tvé partie s tímto koncem:',
    endedThusMiddle: ', z toho',
    wonSuffix: 'vyhráno.',
    wonSuffixOne: 'vyhráno.',
    definingMoves: 'Tahy, které je určují',
    youPlayedItBefore: 'Počet tvých partií:',
    youPlayedItAfter: '– z toho',
    inGlossary: 'Ukázat „{terme}“ ve slovníčku',
    readingBook: 'Čtení knihy zahájení…',
    notInBook: 'Toto zahájení v knize není: název pochází z uložené partie.',
    withWhite: '{n} bílými, získáno',
    exploreOpening: 'Prozkoumat toto zahájení',
  },

  homeIn: {
    seeTheMap: 'Zobrazit mapu',
    hello: 'Ahoj, {pseudo}',
    startCareer: 'Začít kariéru',
    reviewPath: 'Znovu projít ušlou cestu',
    start: 'Začít',
    analyseAGame: 'Analyzovat partii',
  },

  chemin: {
    rankPoints: '{rang} · {xp} b.',
    nextRankAt: '{rang} při {seuil}',
    topRank: 'nejvyšší hodnost',
    rankAria: 'Hodnost kariéry: {rang}, body: {xp}. Zobrazit kariéru',
    tierOf: 'Tvůj stupeň · {n} z {total}',
    tierUnknown: 'Tvůj stupeň',
    tierBoundsTop: 'od {min}',
    estimatedAt: 'odhad {elo}',
    tierAria: 'Stupeň {n} z {total}, {pct} % cesty k dalšímu',
    whatCostsPoints: 'Co tě stojí body',
    noLevelTitle: 'Jaká je tvá úroveň?',
    noLevelText: 'Stačí pozic: {n}, abychom určili jeden ze stupňů ({total}) a na čem pracovat.',
    takeTest: 'Udělat test úrovně',
    nextStep: 'Další krok · kapitola {n} z {total}',
    chaptersAria: 'Kapitola {n} z {total}',
    stepDone: 'hotovo',
    duelAgainst: 'Souboj: {adversaire}',
    continue: 'Pokračovat',
    careerDone: 'Kariéra dokončena',
    careerBlurb: 'Kapitoly: {n}, od prvního tahu po první čistou výhru.',
    daily: 'Výzva dne',
    dailyTodo: 'K dokončení',
    dailyDone: 'Vyřešeno',
    dailyTodoHint: 'Jedna pozice · hrát',
    dailyDoneHint: 'Dnes {xp} / {total} bodů',
    streak: 'Série',
    days: 'Dny: {n}',
    daysOne: '{n} den',
    alsoForYou: 'Také pro tebe',
    reviewLastGame: 'Projít poslední partii',
    reviewLastGameAgainst: 'Projít partii proti: {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} bodů',
    title: 'Dnes',
    questsDone: 'Úkoly: {faites} / {total} · {xp} / {max} bodů · další pozice přijde o půlnoci',
    oneQuestDone: 'Úkoly: {faites} / {total} · {xp} / {max} bodů · další pozice přijde o půlnoci',
    drawing: 'Losujeme pozici dne…',
    unavailable: 'Úloha dne není dostupná: možná ještě není načtená databáze úloh.',
    hint: 'Jedna společná úloha na tvé úrovni a tři úkoly, do půlnoci.',
    doneToday: 'Úloha dne splněna',
    harder: 'Těžší:',
    otherQuests: 'Další úkoly dne',
    pointsAria: 'Dnešní body',
    collapse: 'Sbalit úlohu dne',
    done: 'Úloha splněna',
    findTheMove: 'Najdi vítězný tah',
    tierLevel: '{tranche} · úroveň {cote}',
    levelOnly: 'Úroveň {cote}',
    comeBackTomorrow: ' · vrať se zítra',
    onePosition: ' · jediná pozice',
    needsAccount: 'Úloha dne vyžaduje účet, zdarma a bez reklam.',
    needsAccountHint:
      'Je stejná pro všechny a počítá se do tvé série: bez účtu ji nelze nikomu připsat. Hrát, učit se a analyzovat jde i bez něj.',
  },

  auth: {
    signIn: 'Přihlášení',
    signUp: 'Vytvořit účet',
    username: 'Uživatelské jméno',
    email: 'E-mailová adresa',
    password: 'Heslo',
    passwordConfirm: 'Potvrď heslo',
    submitSignIn: 'Přihlásit se',
    submitSignUp: 'Vytvořit můj účet',
    noAccount: 'Ještě nemáš účet?',
    hasAccount: 'Už jsi registrovaný?',
    orGuest: 'nebo pokračuj bez účtu',
    emailOptional: 'nepovinné — slouží jen k obnovení hesla',
    usernameHint: '3 až 20 znaků: písmena, číslice, pomlčka a podtržítko.',
    passwordHint: 'Nejméně 8 znaků.',
    signInTitle: 'Rádi tě zase vidíme',
    signUpTitle: 'Přidej se k **Le Coup Parfait**',
    signInBlurb: 'Vrať se ke svému hodnocení, partiím a pokroku.',
    signUpBlurb: 'Uživatelské jméno a heslo. To je vše, a je to navždy zdarma.',
    usernameHintLong: '3 až 20 znaků: písmena, číslice, spojovník, podtržítko.',
    passwordHintLong: 'Nejméně 8 znaků. Délka znamená víc než symboly.',
    forgotPassword: 'Nepamatuješ si heslo?',
    emailHint: 'Nepovinné. Jen pro obnovu hesla. Nikomu se nepředává.',
    emailHintNoMail:
      'Nepovinné a zatím bez užitku: server ještě neposílá e-maily, takže ztracené heslo nelze obnovit. Vyber si takové, které si zapamatuješ.',
    trySuggestion: 'Zkus „{pseudo}“',
    continueWithout: 'nebo pokračuj bez účtu →',
    whatAccountAdds:
      'Hrát, učit se, řešit úlohy a analyzovat lze bez účtu. Účet přidá kariéru, uložené analýzy, denní výzvu, sérii, hodnocení a historii.',
    invitesYou: '{pseudo} tě zve ke hře',
    pickNameAndPlay: 'Vyber si jméno a vstup do hry. Bez účtu.',
    yourName: 'Tvé jméno',
    play: 'Hrát',
    orSignUpBelow:
      'Nebo si níže vytvoř účet: {pseudo} přibude do tvého seznamu a rating ti zůstane z partie na partii.',
    gameFailed: 'Partii se nepodařilo spustit.',
    serverUnreachable: 'Server je nedostupný.',
    accountsUnreachable: 'Služba účtů není dostupná. Můžeš hrát dál bez účtu.',
    welcome: 'Vítej, {pseudo}.',
    welcomeBack: 'Rádi tě zase vidíme, {pseudo}.',
    language: 'Jazyk',
    languageHint:
      'Jazyk tvého účtu: najdeš ho na každém zařízení, kde se přihlásíš. Kdykoli ho změníš v nastavení.',
    welcomeHint: 'Účet je vytvořen. Pár nastavení a hrajeme.',
    skipAll: 'Přeskočit, udělám to později',
    nothingFinal: 'Vše najdeš v nastavení a v profilu. Nic není definitivní.',
    avatarTitle: 'Tady je tvůj avatar',
    avatarHint: 'Vybrán náhodně, ať tě hned poznají. Nelíbí se? Klepni na jiný.',
    avatarYours: 'Tvůj avatar',
    avatarPick: 'Vybrat tento avatar',
    avatarFailed: 'Změna se nezdařila.',
    levelTitle: 'Jakou máš zhruba úroveň?',
    levelHint: 'Určí prvního soupeře. Hodnocení si získáš hrou.',
    levelBeginner: 'Začínám',
    levelBeginnerHint: 'Objevuji hru nebo znám jen pravidla.',
    levelCasual: 'Hraji občas',
    levelCasualHint: 'S rodinou nebo přáteli, bez studia.',
    levelRegular: 'Hraji pravidelně',
    levelRegularHint: 'Online vyhraji asi každou druhou.',
    levelClub: 'Hraji v klubu',
    levelClubHint: 'Mám zahájení a vidím běžnou taktiku.',
    levelStrong: 'Hraji silně',
    levelStrongHint: 'S oficiálním Elo nebo obdobou online.',
    eloTitle: 'Jaké máš Elo?',
    eloHint: 'Pokud ho znáš, ze svazu nebo jiného webu. Určí jen prvního soupeře.',
    eloField: 'Moje Elo',
    orPlaceYourself: 'Nebo se zhruba zařaď',
    orYourRating: 'Nebo tvé Elo:',
    yourEloAria: 'Tvůj rating Elo',
    dontKnow: 'Nevím, změřit',
    dontKnowHint: 'Dvanáct pozic, šest minut. Hodnocení se nezmění.',
    firstOpponentBefore: 'První soupeř:',
    firstOpponentLevel: 'úroveň {niveau}',
    firstOpponentElo: 'asi {elo} Elo',
    firstOpponentAfter: 'Všech {paliers} úrovní zůstává dostupných na posuvníku.',
    themeTitle: 'Vyber si náladu',
    themeHint: 'Změna je okamžitá. „Kontrast“ pomáhá na slunci a unaveným očím.',
    coachTitle: 'Má tě provázet trenér?',
    coachHint: 'Po každém tahu: jakou měl cenu, co šlo zahrát a proč.',
    coachCommentaryHint: 'Doporučeno do začátku. Během partie vypneš jedním kliknutím.',
    coachVoice: 'Číst vysvětlení nahlas',
    coachVoiceHint: 'Oči můžeš nechat na šachovnici. Nefunguje při ztišeném zařízení.',
    notificationsTitle: 'Dozvíš se, když tě kamarád pozve',
    notificationsHint:
      'Pozvánka vyprší za pět minut: bez oznámení ji propásneš. Nic dalšího neposíláme.',
    notificationsOn: 'Na tomto zařízení zapnuto.',
    notificationsEnable: 'Zapnout oznámení',
    notificationsRefused: 'Prohlížeč je pro tento web odmítl. Povolit je lze vedle adresy.',
    installManualTitle: 'Přidej si ji na plochu',
    installManualHint:
      'Klepni v prohlížeči na sdílení a pak na „Přidat na plochu“. Na iPhonu a iPadu to zapne i oznámení.',
    installNoStore: 'Z obchodu není co stahovat: je to stejný web vedle ostatních aplikací.',
    installTitle: 'Nainstalovat aplikaci',
    installHint: 'Ikona na ploše, celá obrazovka. Nic nestahuješ z obchodu.',
    install: 'Nainstalovat',
    installDone: 'Hotovo, nebo to prohlížeč vyřídí ve své nabídce.',
    errors: {
      usernameTaken: 'Toto jméno je už obsazené.',
      invalidCredentials: 'Nesprávné jméno nebo heslo.',
      weakPassword: 'Heslo je příliš krátké (nejméně 8 znaků).',
      invalidUsername: 'Neplatné jméno: 3 až 20 alfanumerických znaků.',
      usernameTooShort: 'Jméno je příliš krátké: aspoň tři znaky.',
      usernameTooLong: 'Jméno je příliš dlouhé: nejvýš dvacet znaků.',
      usernameCharacters:
        'Uživatelské jméno nemá mezery ani diakritiku: je to i adresa tvého profilu. Jen písmena, číslice, pomlčka a podtržítko.',
      linkExpired: 'Odkaz vypršel nebo k ničemu nepatří. Požádej o nový.',
      emailTaken: 'Tato adresa se už používá.',
      generic: 'Něco se pokazilo. Zkus to znovu.',
    },
    google: {
      button: 'Pokračovat přes Google',
      or: 'nebo',
      expired: 'Čas vypršel: začni znovu přes „Pokračovat přes Google“.',
      alreadyUsed: 'Tento účet Google je už propojen s jiným účtem na tomto webu.',
      failCancelled: 'Přihlášení přes Google zrušeno.',
      failRefused: 'Google nemohl potvrdit totožnost. Zkus to znovu.',
      failUnavailable: 'Přihlášení přes Google tento server nenabízí.',
      failKnownEmail:
        'Účet na tomto webu už používá adresu tohoto účtu Google a nelze ho s ním propojit. Přihlas se svým jménem.',
      chooseTitle: 'Už jen uživatelské jméno',
      chooseHello: 'Ahoj, {nom}!',
      chooseBlurb: 'Účet Google je ověřen. Vyber jméno pro partie a žebříček.',
      chooseSubmit: 'Vytvořit můj účet',
      chooseExpired: 'Tato registrace vypršela.',
      chooseRestart: 'Začít znovu s Google',
      mergeTitle: 'Už máš účet?',
      mergeBlurb:
        'Účet „{pseudo}“ už používá adresu tvého účtu Google. Je-li tvůj, zadej jeho heslo: pak se do něj přihlásíš přes Google.',
      mergeSubmit: 'Připojit k mému účtu',
      mergeOtherQuestion: 'Není to tvůj účet?',
      mergeOtherLink: 'Vytvořit nový',
      mergeWrongPassword: 'To není heslo k tomuto účtu.',
      mergeDone: 'Google je propojen s tvým účtem {pseudo}: teď se jím můžeš přihlašovat.',
      link: 'Propojit můj účet Google',
      linked: 'Přihlášení přes Google zapnuto',
      linkedNow: 'Tvůj účet Google je propojen: teď se jím můžeš přihlašovat.',
      linkedElsewhere: 'Tento účet Google je už propojen s jiným účtem na tomto webu.',
      noPasswordDelete: 'Tvůj účet vznikl přes Google a nemá heslo: k potvrzení stačí jméno.',
    },
  },

  about: {
    licence: 'Svobodný software · AGPL-3.0',
    title: 'O Le Coup Parfait',
    whatBefore: 'Le Coup Parfait je šachová platforma vytvořená k',
    whatStrong: 'učení',
    whatAfter:
      ', nejen ke hraní. Rozdíl je v jediné věci: když uděláš chybu, nástroj neukáže jen číslo, ale řekne, co ti uniklo, slovy, která šachisté používají.',
    freeTitle: 'Proč je zdarma',
    free1:
      'Protože tu nic není drahé. Engine Stockfish je svobodný a zdarma. Data o zahájeních a úlohách jsou volná, darovaná Lichessem. Figury a zvuky mají svobodné licence. Hlas pochází ze svobodného modelu na tomto serveru nebo z tvého operačního systému: nic nejde přes placenou službu.',
    free2:
      'Zbývá jen hosting a tahle aplikace běží i na skromném stroji. Žádné placené funkce, žádné předplatné, žádný denní limit, a nic z toho se nechystá ani později.',
    dataTitle: 'Co se děje s tvými daty',
    data1:
      'Žádné sledování, žádná reklama, žádné měření návštěvnosti. Písma posílá tento server, právě aby tvá IP adresa nešla jinam. Co přece jen odchází, a jen když to používáš (koncovky do tabulek Lichess, import partií, asistent AI, oznámení), popisují zásady ochrany soukromí.',
    data2:
      'Nastavení žije v tvém prohlížeči. Pokud si založíš účet, uchováme uživatelské jméno, otisk hesla, ratingy, partie a pokrok. E-mail je nepovinný a slouží jen k obnově zapomenutého hesla. Účet můžeš kdykoli smazat.',
    privacyLink: 'Přečíst zásady ochrany soukromí',
    howTitle: 'Jak to funguje',
    how1: 'Dva enginy pracují společně. V prohlížeči verze Stockfishe ve WebAssembly okamžitě posoudí každý tah a nic nikam neposílá. Na serveru běží nativní verze na plný výkon pro rozbory celých partií.',
    how2Before: 'Vysvětlení nepíše jazykový model, ale',
    how2Strong: 'geometrický analyzátor',
    how2After:
      'napsaný pro tento projekt: na šachovnici pozná vidličky, vazby, rentgeny, volné pěšce a předsunuté pozice, asi čtyřicet motivů, a z nich text skládá. Proto lze vše ověřit na šachovnici a stejná pozice dá vždy stejné vysvětlení.',
    selfHostTitle: 'Provozuj si to doma',
    selfHostBefore: 'Kód je pod licencí AGPL. Můžeš ho stáhnout, upravit a spustit doma: jedno',
    selfHostAfter:
      'stačí. Tak je to i zamýšleno: vlastní instance pro tebe a přátele, na nikom nezávislá.',
    numbersTitle: 'V číslech',
    openings: 'pojmenovaná zahájení',
    puzzles: 'taktické úlohy',
    lessons: 'lekce s průvodcem',
    levels: 'úrovně soupeřů',
    personalities: 'osobnosti, každá se svým stylem',
    chapters: 'kapitoly kariéry',
    words: 'slova vysvětlená srozumitelně',
    tablebases: 'figur: dokonale hrané koncovky',
    credits: 'Autoři a licence použitých zdrojů',
  },

  lesson: {
    stepOf: 'Krok {n} / {total}',
    wrongMove: 'To není očekávaný tah. Zkus to znovu.',
    cannotShow: 'Tah zde nelze ukázat.',
    notFound: 'Lekce nenalezena',
    notFoundHint: 'Tato lekce neexistuje, nebo byla přejmenována.',
    backToCurriculum: 'Zpět na program',
    yourTurn: 'Jsi na tahu.',
    coach: 'Trenér',
    muteCoach: 'Ztlumit trenéra',
    unmuteCoach: 'Zapnout hlas trenéra',
    replay: 'Poslechnout znovu',
    previous: 'Předchozí',
    nextLesson: 'Další lekce',
    replayStep: 'Opakovat krok',
    trapBrief: 'Než začneš',
    trapOpening: 'Zahájení',
    trapSide: 'Hraješ',
    trapSideWhite: 'Hraješ s bílými',
    trapSideBlack: 'Hraješ s černými',
    trapRisk: 'Když se soupeř nechytí',
    trapTheme: 'Motiv',
    trapLength: '{minutes} min · kroky: {steps}',
    trapDiscover: 'Poznat',
    trapDiscoverHint: 'trenér vysvětlí každý tah',
    trapResume: 'Pokračovat',
    trapResumeHint: 'jsi na kroku {n}',
    trapRevise: 'Zopakovat',
    trapReviseHint: 'přehrát variantu bez nápovědy',
    trapVerified: 'Varianta ověřena tah po tahu',
    trapBackToBrief: 'Zpět na přehled',
    revisionBadge: 'Opakování',
    revisionSilent: 'Trenér mlčí. Zahraj variantu zpaměti.',
    revisionWatch: 'Sleduj: tento tah se zahraje sám.',
  },

  lessonNew: {
    appendixHeading: 'Příloha',
    appendixInline: 'příloha',
  },

  lessonExtra: {
    theMoveWas: 'Správný tah byl {coup}. Zahraj ho a pokračuj.',
    showMe: 'Ukaž mi to',
    finish: 'Dokončit',
    carryOn: 'Pokračovat',
  },

  arena: {
    soloTitle: 'Turnaj proti počítači',
    howMany: 'Kolik soupeřů',
    opponentsCount: 'Soupeři: {n}',
    gamesToPlay: 'Partií k odehrání: {n}',
    theirStrength: 'Jejich síla',
    level: 'Úroveň',
    randomRange: 'Soupeři se vylosují mezi asi {min} a {max} Elo.',
    sameStrength: 'Všichni soupeři budou mít asi {elo} Elo.',
    opponentMissing: 'Soupeř nenalezen.',
    roundOf: 'Kolo {n} z {total}',
    rankOf: 'Místo {rang} z {total}. Body: {points}.',
    rankOfOne: 'Místo {rang} z {total}. Body: {points}.',
    newTournament: 'Nový turnaj',
    standings: 'Tabulka',
    eloGamesPlayed: '{elo} Elo · partie: {n}',
    eloOneGamePlayed: '{elo} Elo · partie: {n}',
    yourRound: 'Kolo {n} · tvá partie',
    youPlay: '{elo} Elo · tvá barva: {couleur}',
    round: 'Kolo {n}',
    back: '← Zpět na turnaje',
    onlyHuman: 'Jsi tu jediný člověk. S každým hraješ jednou, pořadí určují body.',
    levelHint: 'Úroveň je orientační: náhodně se soupeři vybírají kolem ní.',
    variedStrengths: 'Různá síla',
    sameLevel: 'Všichni na stejné úrovni',
    aroundLevel: 'Kolem úrovně',
    composeField: 'Sestavit pole',
    recompose: 'Sestav pole znovu.',
    yourTournament: 'Tvůj turnaj',
    youWin: 'Vyhráváš turnaj.',
    tryStronger: 'Vrať se se silnějším polem: tak se učí.',
    fullStandings: 'Celé pořadí je níže, partie po partii.',
    abandon: 'Opustit tento turnaj',
    playThisGame: 'Hrát tuto partii',
    results: 'Výsledky',
    simulatedTitle: 'Výsledek vylosovaný podle rozdílu Elo; partie se nehrála.',
    simulated: 'simulováno',
  },

  studies: {
    noChapterShort: 'Žádná kapitola',
    defaultChapterTitle: 'Kapitola {n}',
    title: 'Moje studie',
    hint: 'Uchovávej pozice s poznámkami: svá zahájení, partii k pochopení, téma koncovky.',
    needsAccount: 'Studie vyžadují účet',
    needsAccountHint: 'Studie je tvoje a má tu být i příště: musíme vědět, čí je.',
    createFailed: 'Nepodařilo se vytvořit.',
    newTitlePlaceholder: 'Název studie: „Moje obrana proti 1.e4“',
    newTitleAria: 'Název nové studie',
    create: 'Vytvořit',
    empty:
      'Zatím žádná studie. Začni tou nejužitečnější: zahájením, které hraješ a ještě mu nerozumíš.',
    chapters: 'kapitoly: {n}',
    oneChapter: 'kapitoly: {n}',
    updatedOn: ' · aktualizace: ',
    shareable: 'Sdíleno odkazem',
    private: 'Soukromá',
    shareableShort: 'Sdílená',
    linkCopied: 'Odkaz zkopírován.',
    linkCopiedHint: 'Kdo odkaz otevře, uvidí teď studii.',
    copyRefused: 'Kopírování odmítnuto.',
    copyRefusedHint: 'Označ adresu ručně.',
    notFound: 'Studie nenalezena',
    notFoundHint: 'Neexistuje, nebo ji autor nesdílí.',
    noMoveYet: 'Zatím žádný tah.',
    noNoteOnMove: 'K tomuto tahu není poznámka.',
    copiedShort: 'Odkaz zkopírován',
    share: 'Sdílet',
    playMoves: 'Hraj na šachovnici: tahy se přidají do kapitoly.',
    browseMoves: 'Procházej tahy kapitoly.',
    addChapter: 'Pro začátek přidej kapitolu: je to pozice a to, co následuje.',
    noChapter: 'Tato studie zatím nemá kapitolu.',
    commentedMove: 'K tomuto tahu je poznámka',
    noteOnStart: 'Poznámka k výchozí pozici',
    noteOnMove: 'Poznámka k tomuto tahu',
    notePlaceholder: 'Proč tento tah? Co připravuje?',
    noteAria: 'Poznámka k tahu',
    deleteChapter: 'Smazat tuto kapitolu',
  },

  reset: {
    incompleteLink: 'Neúplný odkaz',
    incompleteLinkHint: 'Otevři odkaz přesně tak, jak je v e-mailu, bez přepisování.',
    askNewLink: 'Požádat o nový odkaz',
    title: 'Nové heslo',
    rule: 'Nejméně osm znaků. To je jediné pravidlo.',
    newPassword: 'Nové heslo',
    repeat: 'Zopakuj ho',
    mismatch: 'Hesla se neshodují.',
    failed: 'Změna se nezdařila.',
    changed: 'Heslo změněno.',
    changedHint: 'Přihlas se tím novým.',
    serverUnreachable: 'Server je nedostupný.',
    sessionsClosed:
      'Všechny otevřené relace se ukončí, i na jiných zařízeních. Všude se budeš muset přihlásit znovu.',
    saving: 'Ukládání…',
    submit: 'Změnit heslo',
  },

  tournament: {
    streakDoubled: 'Výhry v řadě: {n} — body se počítají dvakrát',
    notFound: 'Aréna nenalezena',
    arenaLine: '{cadence} · aréna {duree} min · {debut}',
    notFoundHint: 'Neexistuje, nebo je adresa neúplná.',
    allArenas: 'Všechny arény',
    nobodyRegistered: 'Zatím nikdo není přihlášen.',
    over: 'Aréna skončila. Pořadí je konečné.',
    signIn: 'Přihlásit se',
    signInAfter: '— a můžeš hrát. Pořadí lze sledovat i bez účtu.',
    started: 'Aréna začala: můžeš se přidat a hrát od dalšího kola.',
    startsAt: 'Začátek v {heure}.',
    gameRunning: 'Tvá partie běží: vezmeme tě k ní.',
    inQueue: 'Ve frontě. Jakmile bude soupeř volný, začnete.',
    registered: 'Přihláška přijata. Aréna začne v určený čas.',
    takeABreak: 'Dát si pauzu',
    paused: 'Pauza. Body ti zůstávají.',
    scoring:
      'Dva body za výhru, jeden za remízu. Od druhé výhry v řadě se body zdvojnásobují: díky tomu lze arénu vyhrát až do konce.',
  },

  watch: {
    freeSeatName: 'volné místo',
    versusWord: 'proti',
    yourFriend: 'tvůj přítel',
    join: 'připojit se',
    spectators: 'diváci: {n}',
    spectatorsOne: 'diváci: {n}',
    secondsAgo: 'před {n} s',
    minutesAgo: 'před {n} min',
    intro: 'Probíhající partie, partie hledající soupeře a hry přátel proti počítači.',
    backToLiveOne: 'Zpět k živé partii: zpoždění v tazích: {n}',
    backToLiveMany: 'Zpět k živé partii: zpoždění v tazích: {n}',
    noEval: 'Během partie hodnocení neukazujeme: {raison} Přehled přijde na konci.',
    noEvalReason: 'dalo by se tak přes chat napovědět tah.',
    serverDown: 'Herní server je nedostupný',
    serverDownHint: 'Nelze zjistit, kdo hraje. Ověř, že herní server běží.',
    noFriendPlaying: 'Nikdo z přátel teď nehraje',
    noFriendPlayingHint:
      'Jakmile někdo začne partii, objeví se tady a půjde ji sledovat tah po tahu.',
    seeAllGames: 'Zobrazit všechny partie',
    nobodyPlaying: 'Teď nikdo nehraje',
    nobodyPlayingHint: 'Zahájené partie se objeví tady a půjde je sledovat tah po tahu.',
    freeSeat: ' · volné místo',
    rated: ' · hodnocená',
    gameGone:
      'Partie možná skončila nebo je starší než dvacet minut. Vidět jsou tu jen nedávné partie přátel.',
    notPlaying: '{pseudo} teď nehraje',
    youAreWatching: 'Sleduješ partii hráče',
    seeWhoPlays: 'Podívat se, kdo hraje',
    readOnly: '. Jen ke čtení: nemůžeš hrát za někoho jiného.',
  },

  entetes: {
    tournois: 'Proti počítači, hned teď, nebo v aréně s těmi, kdo jsou online.',
  },

  tools: {
    clockBlurb:
      'Dvoje hodiny, přídavek, každý klepne na svou stranu po tahu. S elektronickou šachovnicí partii samy zapisují.',
  },

  community: {
    title: 'Komunita',
    leaderboardBlurb:
      'Kdo tu hraje a na jaké úrovni. Každé tempo má svůj žebříček, úlohy se počítají zvlášť.',
    statsBlurb:
      'Co partie říkají o tvé hře: zahájení s nejslabším výsledkem, tempo, které ti sedí, hodina, kdy se nedaří.',
    intro:
      'Ostatní hráči a co s nimi děláš: srovnat se, najít se a podívat se, co partie říkají o tvé hře.',
  },

  misc: {
    collapse: 'Sbalit',
    readMore: 'Číst dál',
    searchGlossary: 'Hledej slovo nebo myšlenku v definicích…',
    searchGlossaryAria: 'Hledat ve slovníčku',
    alsoIn: 'Také v sekci {rubrique}',
    glossaryNotOurWord: 'Slovo „{mot}“ tu nepoužíváme. To, co hledáš, se jmenuje {termes}.',
    glossaryNoMatch: 'Žádný pojem neodpovídá „{mot}“.',
    loading3d: 'Načítání 3D…',
    exitFullscreen: 'Ukončit celou obrazovku',
    fullscreen: 'Celá obrazovka',
    dailyQuest: 'Úkol dne',
    allQuestsDone: 'Všechny denní úkoly jsou hotové. Další přijde o půlnoci.',
    seeMyDay: 'Můj den',
    backToQuests: 'Zpět k úkolům',
    opponentThinking: 'Soupeř přemýšlí…',
    yourTurn: 'Jsi na tahu',
    whiteToMove: 'Bílý na tahu',
    blackToMove: 'Černý na tahu',
    noRecentGame: 'Na tomto účtu není žádná nedávná běžná partie.',
    fetchFailed: 'Nepodařilo se je načíst.',
    readingPublic: 'Načítání veřejných partií…',
    notSaved: 'Tyto partie se neukládají: po opuštění stránky zmizí.',
    wonShort: 'výhra',
    noResult: 'bez výsledku',
    seeAtSource: 'Zobrazit partii na původním webu',
    stopReading: 'Zastavit čtení',
    listenDefinitionOf: 'Poslechnout definici „{quoi}“',
    listenDefinition: 'Poslechnout definici',
    threeD: {
      unavailable: '3D zobrazení tu není k dispozici',
      interrupted: '3D zobrazení bylo přerušeno',
    },
    yourAccountsElsewhere: 'Tvé účty jinde',
    accountsElsewhereHint:
      'Analýza najde tvé partie z Chess.com a Lichess podle uživatelského jména. Zapiš je sem jednou.',
    chesscomHandle: 'tvé jméno na Chess.com',
    lichessHandle: 'tvé jméno na Lichess',
    analyseOneOfThese: 'Analyzovat jednu z těchto partií',
    challengeExpired: 'Výzva vypršela.',
    busyPlaying: 'Právě hraješ: přijetím tuto partii opustíš.',
    careerSuffix: 'kariéra',
    nothingYet: 'Zatím nic. První lekce vynese {n}.',
    whereTheyComeFrom: 'Odkud pocházejí',
    undetailed: 'bez podrobností',
    footer:
      'Le Coup Parfait – svobodný software pod licencí AGPL-3.0. Žádné reklamy, žádné sledování, žádný prodej dat.',
    wholeSection: 'celá sekce, ve velkém',
  },

  quests: {
    column: 'Vystoupat osm polí',
    left: 'Dnes ti zbývá úkolů: {n}.',
    leftOne: 'Dnes ti zbývá {n} úkol.',
    doneToast: 'Body: +{xp}',
    doneToastStreak: 'Body: +{xp} · série: {jours}',
    daily: 'Vyřešit denní výzvu',
    dailyAction: 'Najít tah',
    play: 'Zahrát partii',
    win: 'Vyhrát partii',
    threePuzzles: 'Vyřešit 3 úlohy za sebou',
    threePuzzlesDetail: 'tři vyřešené za den',
    solvePuzzles: 'Řešit úlohy',
  },

  last: {
    inProgress: 'Probíhá: {n}',
    hide: 'Sbalit',
    lastMoveSecondsAgo: 'poslední tah před {n} s',
    lastMoveMinutesAgo: 'poslední tah před {n} min',
    readMore: 'Číst dál',
    wholeSection: 'celá sekce, ve velkém',
    installTitle: 'Nainstalovat Le Coup Parfait',
    installIos:
      'Klepni na tlačítko sdílení a pak na „Přidat na plochu“. Tím se na iPhonu odemknou i oznámení.',
    installBlurb: 'Ikona na domovské obrazovce, na celou obrazovku. Bez obchodu s aplikacemi.',
    notifyTitle: 'Dozvíš se, když tě kamarád pozve',
    notifyBlurb:
      'Pozvánka vyprší za pět minut. Nic dalšího ti nepřijde a vypneš to jedním kliknutím.',
    later: 'Později',
    askWhatToSee: 'Co bylo třeba vidět?',
    askWhatThreatens: 'Čím teď soupeř hrozí?',
    askThePlan: 'Jaký je odsud plán?',
    askWhatToWatch: 'Na co si mám dát pozor?',
    muteCoach: 'Ztlumit trenéra',
    unmuteCoach: 'Zapnout hlas trenéra',
    seatKept:
      'Tvé místo zůstává, dokud soupeř nečeká u šachovnice. Pokud čeká, je partie po polovině času prohraná.',
    clickOn: 'Klikni na',
    train: 'trénovat',
    board: 'Šachovnice',
    pointsCount: 'Body: {n}',
    careerWord: 'kariéra',
    careerSuffix2: 'b. kariéry',
    deadLink: 'Tento odkaz nikam nevede',
    deadLinkHint: 'Analýza už možná není sdílená, nebo je odkaz neúplný.',
    howRatingWorks: 'Jak se tento rating počítá',
    seeThePage: 'Zobrazit stránku',
    confirming: 'Potvrzování…',
    beforeYouPlay: 'Než zahraješ',
    tenSeconds: 'Deset sekund, v tomto pořadí.',
    theirTurn: 'Na tahu je soupeř: využij to a rozhlédni se.',
    whatEachLooksAt: 'Na co se každá otázka dívá',
    whyThisMove: 'Proč tento tah?',
    replayMove: 'Zopakovat tah',
    ratedShort: ' · hodnocená',
    nowYourFriend: '{pseudo} je teď mezi tvými přáteli.',
    friendRequests: 'Žádosti o přátelství: {n}',
    youCanChallenge: 'Můžeš je vyzvat.',
    oneFriendRequest: 'Jedna žádost o přátelství',
    online: 'Online',
    friendsVsComputer: 'Tvoji přátelé proti počítači',
    followGame: 'sledovat partii →',
    gameInProgress: 'Probíhající partie',
    liveGameContinues: 'Tvá živá partie pokračuje',
    gameGone:
      'Partie možná skončila nebo je starší než dvacet minut. Vidět jsou tu jen nedávné partie přátel.',
    seeWhoPlays: 'Podívat se, kdo hraje',
    readOnly: '. Jen ke čtení: nemůžeš hrát za někoho jiného.',
  },

  mail: {
    verifySubject: 'Potvrď svou adresu, {pseudo}',
    hello: 'Ahoj {pseudo},',
    verifyCreated: 'tvůj účet je vytvořen: můžeš hned hrát a učit se.',
    verifyOpenLink: 'Zbývá jen potvrdit adresu otevřením tohoto odkazu:',
    verifyValidity:
      'Odkaz platí dvacet čtyři hodin. Účet funguje i bez něj, ale adresa ti pak nepomůže obnovit ztracené heslo.',
    verifyNoTracking: 'Žádný newsletter, žádné sledování, žádný prodej dat.',
    verifyNotYou: 'Pokud registrace není tvoje, tuto zprávu ignoruj.',
    signature: 'Le Coup Parfait – svobodný software pod licencí AGPL-3.0.',
    resetSubject: 'Obnov si heslo',
    resetAsked:
      'Někdo požádal o obnovení hesla k tomuto účtu. Pokud jsi to ty, otevři tento odkaz a zvol si nové:',
    resetValidity: 'Odkaz platí hodinu a funguje jen jednou.',
    resetNotYou:
      'Pokud žádost není tvoje, tuto zprávu ignoruj: dokud se odkaz neotevře, heslo se nezmění.',
  },

  api: {
    deleteAccountAdmin: 'Účet správce tady nelze smazat.',
    deleteAccountWrongName: 'Uživatelské jméno nesouhlasí.',
    deleteAccountWrongPassword: 'Špatné heslo.',
    unreadable: 'Nečitelný požadavek.',
    signInRequired: 'Je třeba se přihlásit.',
    notFound: 'Nenalezeno.',
    unavailable: 'Nedostupné.',
    actionFailed: 'Akci nelze provést.',
    saveFailed: 'Nelze uložit.',
    accountNotFound: 'Účet nenalezen.',
    passwordTooShort: 'Heslo je příliš krátké (nejméně 8 znaků).',
    gameNotFoundOrRated: 'Partie nenalezena nebo hodnocená: hodnocenou nelze smazat.',
    noMoveToAnalyse: 'Žádný tah k rozboru.',
    gameTooLongAnalysis: 'Partie je příliš dlouhá (nejvýš 300 půltahů).',
    tooManyRequests: 'Příliš mnoho požadavků. Zkus to za pár minut.',
    tooManyResends: 'Příliš mnoho opakovaných odeslání. Zkus to za pár minut.',
    tooManyAttempts: 'Příliš mnoho pokusů. Zkus to za pár minut.',
    tooManyInvites: 'Příliš mnoho pozvánek. Zkus to za pár minut.',
    noAddressOnFile: 'Žádná adresa není uložena.',
    noMailYet: 'Tento server zatím neposílá e-maily.',
    nameAndPasswordRequired: 'Je třeba jméno i heslo.',
    accountsDown: 'Služba účtů není dostupná. Můžeš hrát dál bez účtu.',
    leaderboardDown: 'Žebříček je chvilkově nedostupný.',
    gameNotFound: 'Partie nenalezena.',
    notYourTurn: 'Nejsi na tahu.',
    illegalMove: 'Neplatný tah.',
    gameFinished: 'Tato partie skončila.',
    gameCorrupt: 'Tuto partii už nelze přečíst: uložené tahy jsou nečitelné.',
    gameChanged: 'Partie se mezitím změnila. Načti ji znovu, než zahraješ.',
    friendUnknownUser: 'Nikdo se tu tak nejmenuje.',
    friendSelf: 'Přátelství se sebou se navazuje těžko.',
    friendAlready: 'Už jste propojeni.',
    analysisRefused: 'Server rozboru požadavek odmítl.',
    analysisTimeout: 'Rozboru došel čas.',
    analysisUnreachable:
      'Server rozboru je nedostupný. Rozbor poběží v prohlížeči, s menší hloubkou.',
    verifyLinkExpired: 'Odkaz vypršel. Požádej v profilu o nový.',
    verifyLinkUnknown: 'Odkaz ničemu neodpovídá. Možná už byl použit.',
    providerRefused: 'Poskytovatel požadavek odmítl.',
    notInYourList: 'Tato osoba není ve tvém adresáři.',
    playerNotFound: 'Hráč nenalezen.',
    dailyUnavailable: 'Výzva dne není dostupná.',
    noPuzzle: 'Úlohy se brzy vrátí. Zkus to za chvíli.',
    pickAName: 'Zvol si uživatelské jméno.',
    inviteMatchesNobody: 'Tento odkaz s pozvánkou nikomu nepatří.',
    gameNotSaved: 'Partie neuložena.',
    challengeGoneOrExpired: 'Výzva nenalezena nebo vypršela.',
    challengeNotFound: 'Výzva nenalezena.',
    chapterNotFound: 'Kapitola nenalezena.',
    studyNotFound: 'Studie nenalezena.',
    requestTooLarge: 'Příliš velký požadavek.',
    invalidName: 'Neplatné jméno: jen písmena, číslice, spojovníky a podtržítka.',
    directoryDown: 'Adresář nedostupný.',
    gameServerDown: 'Herní server je nedostupný.',
    pushFailed: 'Odeslání selhalo. Zkontroluj oznámení v nastavení telefonu.',
    notificationsUnconfigured: 'Oznámení nejsou na tomto serveru nastavená.',
    deviceNotSubscribed: 'Toto zařízení není přihlášené k odběru.',
    gameTooLong: 'Příliš dlouhá partie.',
    profilesDown: 'Služba profilů není dostupná.',
    puzzlesDown: 'Služba úloh není dostupná.',
    statsUnavailable: 'Statistiky nedostupné.',
    tournamentNotFound: 'Turnaj nenalezen.',
    tournamentGoneOrOver: 'Turnaj nenalezen nebo skončil.',
    neuralVoiceUnavailable: 'Neuronový hlas nedostupný.',
  },

  motifs: {
    hangingPiece: {
      name: 'Visící figura',
      definition:
        'Napadená figura, která není dost bráněná: soupeř ji může vzít a získat materiál.',
    },
    fork: {
      name: 'Vidlička',
      definition:
        'Jedna figura napadne dva nebo víc cílů najednou. Zachránit jde jen jeden, takže druhý padne.',
    },
    pin: {
      name: 'Vazba',
      definition:
        'Figura se nemůže hnout, aniž by odkryla cennější za sebou. Je-li za ní král, podle pravidel nesmí táhnout vůbec.',
    },
    skewer: {
      name: 'Rentgen',
      definition: 'Opak vazby: cenná figura stojí vpředu. Musí utéct a tím opustí tu za sebou.',
    },
    discoveredAttack: {
      name: 'Odtažný útok',
      definition:
        'Jedna figura odtáhne a uvolní linii druhé, která náhle udeří na cíl. Z jednoho tahu vzniknou dvě hrozby.',
    },
    doubleCheck: {
      name: 'Dvojitý šach',
      definition: 'Dvě figury dávají šach zároveň. Žádné zakrytí nepomůže: král musí táhnout.',
    },
    removingTheDefender: {
      name: 'Odstranění obránce',
      definition: 'Sebereš nebo zaženeš figuru, která brání cíl, a ten dalším tahem padne.',
    },
    overloadedPiece: {
      name: 'Přetížená figura',
      definition:
        'Jedna figura sama zvládá dvě obranné práce. Odlákej ji od jedné a druhá se zhroutí.',
    },
    trappedPiece: {
      name: 'Chycená figura',
      definition:
        'Napadená figura, které nezbylo bezpečné pole: je ztracená, i když ji ještě nikdo nevzal.',
    },
    backRankMate: {
      name: 'Mat na poslední řadě',
      definition:
        'Král po rošádě je na poslední řadě zavřený vlastními pěšci. Věž nebo dáma, která na tu řadu dorazí, dá mat.',
    },
    smotheredMate: {
      name: 'Dušený mat',
      definition:
        'Král je zcela obklopen vlastními figurami; mat mu pak může dát jen jezdec, protože jediný je přeskočí.',
    },
    mateIn1: {
      name: 'Mat jedním tahem',
      definition: 'Jediný tah ukončí partii.',
    },
    mateIn2: {
      name: 'Mat druhým tahem',
      definition: 'Vynucený mat dvěma tahy, ať soupeř odpoví cokoli.',
    },
    mateIn3: {
      name: 'Mat třetím tahem',
      definition: 'Vynucený mat třemi tahy: žádná obrana ho nezadrží.',
    },
    mateThreat: {
      name: 'Hrozba matu',
      definition: 'Když se nic neudělá, příštím tahem přijde mat.',
    },
    sacrifice: {
      name: 'Oběť',
      definition:
        'Materiál se dává záměrně, aby přinesl něco jiného: útok, otevřenou linii, odkrytého krále.',
    },
    promotion: {
      name: 'Proměna',
      definition:
        'Pěšec, který dojde na poslední řadu, se promění v jinou figuru, skoro vždy v dámu.',
    },
    underPromotion: {
      name: 'Slabá proměna',
      definition:
        'Proměna v něco jiného než dámu: často v jezdce kvůli rozhodujícímu šachu, nebo ve věž, aby nevznikl pat.',
    },
    enPassant: {
      name: 'Braní mimochodem',
      definition:
        'Pěšce, který postoupil o dvě pole, může soupeřův pěšec vzít, jako by postoupil jen o jedno, ale jen hned dalším tahem.',
    },
    passedPawn: {
      name: 'Volný pěšec',
      definition:
        'Pěšec, kterého nezastaví žádný soupeřův pěšec ani na jeho sloupci, ani na sousedních. V koncovce má cenu zlata.',
    },
    protectedPassedPawn: {
      name: 'Krytý volný pěšec',
      definition:
        'Volný pěšec podepřený jiným pěšcem: soupeř ho ani králem nezablokuje, aniž by prohrál.',
    },
    isolatedPawn: {
      name: 'Izolovaný pěšec',
      definition:
        'Pěšec bez souseda na vedlejších sloupcích: žádný pěšec ho neubrání, takže musí figura.',
    },
    doubledPawns: {
      name: 'Zdvojení pěšci',
      definition: 'Dva pěšci na jednom sloupci: překážejí si, špatně postupují a hůř brání.',
    },
    backwardPawn: {
      name: 'Opožděný pěšec',
      definition:
        'Pěšec, který zůstal pozadu, sousedé ho už nepodepřou a pole před ním ovládá soupeř.',
    },
    outpost: {
      name: 'Předsunuté pole',
      definition:
        'Pole vpředu, bráněné pěšcem, na které nemůže zaútočit žádný soupeřův pěšec. Jezdec je tam skoro nedotknutelný.',
    },
    bishopPair: {
      name: 'Dvojice střelců',
      definition:
        'Mít oba střelce, když soupeř má jen jednoho: pokryjí všechna pole a v otevřené pozici jsou obávaní.',
    },
    badBishop: {
      name: 'Špatný střelec',
      definition: 'Střelec zavřený vlastními pěšci, kteří stojí na polích jeho barvy.',
    },
    openFile: {
      name: 'Otevřený sloupec',
      definition: 'Sloupec bez jediného pěšce: dálnice věží, kterou vnikají do soupeřova tábora.',
    },
    semiOpenFile: {
      name: 'Polootevřený sloupec',
      definition: 'Sloupec bez tvého pěšce, ale se soupeřovým: cíl k útoku.',
    },
    seventhRank: {
      name: 'Věž na sedmé řadě',
      definition:
        'Věž na 7. řadě (pro černého na 2.) sbírá pěšce a zavírá krále. Dvě věže tam často vyhrají samy.',
    },
    exposedKing: {
      name: 'Odkrytý král',
      definition: 'Král bez štítu pěšců, kolem pole ovládaná soupeřem: útok je na cestě.',
    },
    kingSafety: {
      name: 'Bezpečí krále',
      definition: 'Král po rošádě, chráněný svými pěšci, daleko od otevřených linií.',
    },
    development: {
      name: 'Zaostalý vývin',
      definition:
        'Figury, které ještě stojí na výchozích polích. Každý tah v zahájení by měl vyvést novou.',
    },
    centreControl: {
      name: 'Ovládání centra',
      definition:
        'Čtyři středová pole: kdo je drží, řídí partii, protože odtud figury působí na všechny strany.',
    },
    oppositeCastling: {
      name: 'Opačné rošády',
      definition:
        'Králové udělali rošádu na opačné strany: každý může hnát pěšce na cizího krále, aniž odkryje svého. Partie jsou pak velmi ostré.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Střelec vyvinutý na b2/g2 (nebo b7/g7) za postoupeným pěšcem, který ovládá dlouhou diagonálu.',
    },
    opposition: {
      name: 'Opozice',
      definition:
        'V pěšcových koncovkách stojí králové proti sobě přes jedno pole. Kdo není na tahu, získává prostor, a to často rozhodne celou partii.',
    },
    rookBehindPasser: {
      name: 'Věž za volným pěšcem',
      definition:
        'Tarraschovo pravidlo: věže patří za volné pěšce, za vlastní, aby je tlačily, za soupeřovy, aby je brzdily.',
    },
    wrongBishop: {
      name: 'Střelec špatné barvy',
      definition:
        'S krajním pěšcem (sloupec a nebo h) a střelcem, který neovládá pole proměny, je koncovka remízová i s pěšcem navíc.',
    },
    kingActivity: {
      name: 'Aktivní král',
      definition:
        'V koncovce se král stává útočnou figurou. Dostat ho do centra má často větší cenu než pěšec.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Musíš táhnout, i když každý tah pozici zhorší. Vynechat tah by tě zachránilo, jenže to se nesmí.',
    },
    blockade: {
      name: 'Blokáda',
      definition:
        'Postavit figuru přímo před soupeřova volného pěšce a zastavit ho. Nejlepší blokér je jezdec.',
    },
    spaceAdvantage: {
      name: 'Prostorová převaha',
      definition:
        'Ovládat víc polí než soupeř: jeho figury si šlapou na nohy, tvoje mohou manévrovat.',
    },
    xRayAttack: {
      name: 'Rentgenový útok',
      definition:
        'Dalekonosná figura působí skrz jinou: hrozba už existuje, ještě než se linie uvolní.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Skvělé',
      description: 'Správná oběť: dáš materiál a pozice ho bohatě vrátí.',
    },
    great: {
      label: 'Jediný tah',
      description: 'Jediný tah, který držel: ostatní ztrácely část výhody.',
    },
    best: {
      label: 'Nejlepší tah',
      description: 'První volba enginu.',
    },
    excellent: {
      label: 'Výborné',
      description: 'Stejně dobrý jako nejlepší, rozdíl je neznatelný.',
    },
    good: {
      label: 'Dobrý tah',
      description: 'Zdravý tah, který nestojí skoro nic.',
    },
    book: {
      label: 'Knižní tah',
      description: 'Tah z teorie zahájení, hraje se velmi dlouho.',
    },
    forced: {
      label: 'Vynucený tah',
      description: 'Jediný možný tah: nebylo z čeho vybírat.',
    },
    inaccuracy: {
      label: 'Nepřesnost',
      description: 'Hratelný, ale slabší: část výhody mizí.',
    },
    mistake: {
      label: 'Chyba',
      description: 'Jasná chyba: hodnocení se znatelně změní.',
    },
    blunder: {
      label: 'Hrubá chyba',
      description: 'Ztracený materiál nebo pozice zkažená jedním tahem.',
    },
    miss: {
      label: 'Promarněná příležitost',
      description: 'Promarněná šance: výhra nebo mat byly na dosah.',
    },
  },

  bots: {
    novice: {
      devise: 'Můžu si to vzít?',
      contre:
        'Nech mu materiál, který dalším tahem dostaneš zpátky: skočí na to skoro pokaždé. A vyvíjej figury, zatímco on sbírá, protože právě na to zapomíná.',
      lore1:
        'První řezba série a jediná, která se nikdy nepřepracovala. Lipové dřevo nese stopy dláta, uši jsou na ten krk moc velké a celé se to naklání dopředu. Sochař nic neopravil: právě z té nerovnováhy pochází výraz někoho, kdo chce dál.',
      lore2:
        'Na šachovnici je to někdo, kdo vidí figuru k braní a vezme ji. Ne z chamtivosti, z důvěry. Ještě neví, že tam figura může stát schválně. Je to soupeř tvých prvních partií a bude se učit zároveň s tebou.',
      name: 'Pip',
      blurb: 'Učí se spolu s tebou. Rád bere figury, i když by neměl.',
    },
    prudent: {
      devise: 'Až po vás.',
      contre:
        'Nedávej mu výměny, na které čeká: nech si figury, ber prostor a otevři druhou frontu. Jeho pevnost drží, dokud má bránit jen jedno místo.',
      lore1:
        'Vytesaný z modrošedé žuly, která přezimovala venku; mech v prohlubních zůstal. Železné pláty na krku nikdy k ničemu nebyly, protože tak daleko se nic nedostalo.',
      lore2:
        'Brzy udělá rošádu, mění, kdykoli to jde, a odmítá vše, co vypadá riskantně. S Hradbou se neprohrává kvůli kombinaci, ale z vyčerpání, po čtyřiceti tazích hledání skuliny, která tam nebyla.',
      name: 'Hradba',
      blurb: 'Pevný a trpělivý. Brzy rošáduje, ochotně mění a neriskuje.',
    },
    fonceur: {
      devise: 'To se uvidí potom.',
      contre:
        'Neustupuj před postupujícími pěšci: každý vysunutý pěšec se už bránit nevrátí. Vyměň mu útočníky, drž centrum a z jeho náporu bude řada slabin.',
      lore1:
        'Odlitý příliš horký, zchlazený příliš rychle. Bronz při tuhnutí popraskal a trhlinami dodnes prochází světlo. Sochař si zmetek nechal: žádný pozdější neměl ten pohyb, uši dozadu, nozdry rozšířené, už dávno pryč.',
      lore2:
        'Žene pěšce na tvého krále a neptá se, co nechává za sebou. Často to vyjde, protože rychlý útok málokdy narazí na hotovou obranu. Když to nevyjde, nemá už žádnou pozici.',
      name: 'Žár',
      blurb: 'Nejdřív útočí, pak přemýšlí. Žene pěšce na tvého krále a neohlíží se.',
    },
    tacticien: {
      devise: 'Vidíš, co zůstalo viset?',
      contre:
        'Stačí jedna zásada: po každém jeho tahu se podívej, co visí a co na co míří. On trhliny nedělá, on je sbírá.',
      lore1:
        'Matný křišťál řezaný do čistých plošek. Jediná prasklina prochází celým krkem: vznikla ve formě, nikdo ji neplánoval, a je to první, na co se člověk podívá.',
      lore2:
        'Nesnaží se stavět figury lépe, čeká. Nebráněná figura, dvě figury na stejné diagonále, král, který táhl jednou zbytečně: najde to, a dřív než ty. Zdravé pozici nemá co říct; živí ho nepořádek.',
      name: 'Blesk',
      blurb: 'Všude vidí kombinace. Nech figuru viset a budeš litovat.',
    },
    positionnel: {
      devise: 'Není kam spěchat.',
      contre:
        'Nenech ho v klidu uklízet. Brzy zaber prostor a vytvoř nerovnováhu, než dokončí vývin: v pozicích, které se nedají srovnat, hraje špatně.',
      lore1:
        'Patinovaná mosaz a tmavý palisandr, postavené podle olovnice. Na boku krku je vyrytá větrná růžice; ukazuje směr, kterého se v soše nic nedrží. Je to přístroj, ne poutník.',
      lore2:
        'Nezaútočí na tebe. Zlepší jednu figuru, pak další, pak obsadí pole, jehož smysl nevidíš. O třicet tahů později budeš hledat tah a žádný nebude.',
      name: 'Kompas',
      blurb: 'Hraje pomalu, zlepšuje figury jednu po druhé a nenápadně tě udusí.',
    },
    gambiteur: {
      devise: 'Jen si vezmi.',
      contre:
        'Přijmout můžeš, s jednou podmínkou: vrať materiál, jakmile začne stát tempa. Pěšec navíc nemá cenu proti třem vyvinutým figurám a otevřenému sloupci na tvého krále.',
      lore1:
        'Zakouřená pryskyřice, litá dvakrát: obrys se zdvojuje, barva se o vlásek posouvá a týl se rozpouští ve vzduchu. Nikdo nikdy nedokázal přesně říct, kde ten předmět končí, ani automatický ořez.',
      lore2:
        'V zahájení nabídne pěšce, někdy figuru. Není to štědrost: kupuje si otevřené linie a dvě tempa a ví, co s nimi. Odmítnout bývá správné. Málokdo to udělá.',
      name: 'Přelud',
      blurb: 'V zahájení nabízí materiál, aby otevřel linie. Přijmi na vlastní riziko.',
    },
    machine: {
      devise: 'Není co dodat.',
      contre:
        'Není tu žádná slabina stylu k využití, a o to právě jde: sniž úroveň, když chceš vyhrát, nech ji nahoře, když chceš vědět, jak na tom jsi. Prohra s Orákulem o tobě nic neříká.',
      lore1:
        'Leštěný obsidián bez žilek a bez stopy nástroje. Jediný ze série hledí přímo před sebe a jediný je přesně souměrný: z žádného úhlu není lichotivější než z jiného.',
      lore2:
        'Žádné sklony, žádné záliby, žádné špatné dny. Hraje nejlepší tah, který engine najde, nic víc a nic míň, a proti tobě stejně jako proti komukoli. Ostatních šest bylo přibrzděno, aby se ti trochu podobali. Tenhle ne.',
      name: 'Orákulum',
      blurb: 'Žádný styl, žádné slitování. Pokaždé nejlepší tah. Hodně štěstí.',
    },
  },

  niveaux: {
    debutant: 'Začátečník',
    apprenti: 'Učedník',
    club: 'Klub',
    confirme: 'Zkušený',
    fort: 'Silní',
    expert: 'Expert',
  },

  rangs: {
    poulain: 'Hříbě',
    cavale: 'Oř',
    eclaireur: 'Zvěd',
    francTireur: 'Odstřelovač',
    stratege: 'Stratég',
    maitre: 'Mistr Oře',
  },

  axes: {
    capture: {
      attire: 'brát materiál',
      repousse: 'nechat braní být',
    },
    check: {
      attire: 'dávat šach',
      repousse: 'vyhýbat se šachům',
    },
    pawnPush: {
      attire: 'postupovat pěšci',
      repousse: 'nechat pěšce na místě',
    },
    development: {
      attire: 'vyvíjet figury',
      repousse: 'zanedbávat vývin',
    },
    sacrifice: {
      attire: 'obětovat materiál',
      repousse: 'odmítat každou oběť',
    },
    quiet: {
      attire: 'hrát tiché tahy',
      repousse: 'nikdy nehrát v klidu',
    },
  },

  glossaire: {
    cadence: {
      name: 'Časová kontrola',
      definition:
        'Čas, který má každý hráč. Píše se dvěma čísly: **„3 | 2“ znamená 3 minuty na začátek a 2 sekundy navíc na hodiny za každý zahraný tah**. Jediné číslo, „5 min“, znamená, že se nic nevrací: spadne praporek a partie je prohraná, i s dámou navíc. Časová kontrola určuje také kategorii partie a každá má vlastní rating: bullet pod 3 minuty, blitz do 10, rapid do 60, dál klasické. Pomalou hrou se zlepšuješ mnohem rychleji.',
    },
    increment: {
      name: 'Přídavek',
      definition:
        'Sekundy, které se s každým tahem vracejí, druhé číslo časové kontroly. Mají přesný účel: neprohrát na čas vyhranou pozici jen proto, že chybí pár sekund na poslední samozřejmé tahy. S přídavkem 2 sekundy ti partie o třiceti tazích cestou vrátí minutu.',
    },
    roque: {
      name: 'Rošáda',
      definition:
        'Jediný tah, který přesune dvě figury najednou: král udělá dva kroky k věži a ta ho přeskočí. Ani jeden předtím nesměl táhnout, pole mezi nimi musí být prázdná a král nesmí být v šachu ani přecházet přes napadené pole. Malá rošáda na královském křídle, velká na dámském.',
    },
    'prise-en-passant': {
      name: 'Braní mimochodem',
      definition:
        'Když pěšec postoupí o dvě pole a stane vedle soupeřova pěšce, může ho ten vzít, jako by postoupil jen o jedno. Vzít se musí **okamžitě**, hned dalším tahem, jinak právo zaniká. Na tohle pravidlo začátečníci zapomínají nejčastěji.',
    },
    promotion: {
      name: 'Proměna',
      definition:
        'Pěšec, který dojde na poslední řadu, se povinně změní v dámu, věž, střelce nebo jezdce, podle tvé volby a bez ohledu na už vzaté figury. Skoro každý bere dámu; jediná další občas užitečná volba je jezdec, protože dělá tahy, které dáma neumí.',
    },
    'echec-et-mat': {
      name: 'Mat',
      definition:
        'Král je napaden a žádný povolený tah to nenapraví: nemůže utéct, vzít útočníka ani se zakrýt. Partie okamžitě končí. To je jediný cíl hry, všechno ostatní jsou prostředky.',
    },
    pat: {
      name: 'Pat',
      definition:
        'Strana na tahu **nemá žádný povolený tah**, ale její král není v šachu. Partie je remíza, ať je rozdíl v materiálu jakýkoli. Klasické zklamání začátečníka s dámou navíc: pat je záchranné lano toho, kdo prohrává.',
    },
    'nulle-par-repetition': {
      name: 'Remíza opakováním',
      definition:
        'Stejná pozice, se stejným hráčem na tahu a stejnými právy na rošádu, nastane potřetí: remíza. Často věčným šachem, kdy jedna strana šachuje bez konce, protože jinak by prohrála.',
    },
    'regle-des-cinquante': {
      name: 'Pravidlo padesáti tahů',
      definition:
        'Padesát tahů každé strany bez braní a bez tahu pěšcem: remíza. Pravidlo brání tomu, aby se koncovka, kterou nikdo neumí vyhrát, táhla věčně.',
    },
    'valeur-des-pieces': {
      name: 'Hodnota figur',
      definition:
        'Obecné měřítko: pěšec 1, jezdec a střelec 3, věž 5, dáma 9. Král cenu nemá, protože ho nejde vyměnit. Ta čísla jsou užitečný odhad, ne pravda: dobře postavený jezdec má často větší cenu než zavřená věž.',
    },
    'paire-de-fous': {
      name: 'Dvojice střelců',
      definition:
        'Mít oba střelce, když soupeř má jen jednoho. Každý střelec vidí jen pole jedné barvy; společně pokryjí celou šachovnici. Výhoda se počítá asi za půl pěšce, v otevřené pozici víc.',
    },
    'mauvais-fou': {
      name: 'Špatný střelec',
      definition:
        'Střelec, jehož vlastní pěšci stojí na polích jeho barvy. Nemůže je bránit ani se přes ně dostat: figura zaplacená třemi body, která teď stojí za jeden. V koncovce střelec špatné barvy zremizuje pozice s pěšcem navíc.',
    },
    qualite: {
      name: 'Kvalita',
      definition:
        'Rozdíl mezi věží a lehkou figurou, asi dva pěšci. „Získat kvalitu“ znamená vzít věž za střelce nebo jezdce. „Obětovat kvalitu“ se dělá záměrně, výměnou za lepší pozici.',
    },
    'pion-passe': {
      name: 'Volný pěšec',
      definition:
        'Pěšec, kterého už žádný soupeřův pěšec nezastaví ani na jeho sloupci, ani na dvou vedlejších. Hrozí proměnou, a tak ho soupeř musí hlídat. V koncovce často rozhodne právě on.',
    },
    'pions-doubles': {
      name: 'Zdvojení pěšci',
      definition:
        'Dva pěšci jedné strany na stejném sloupci, následek braní. Nemohou se bránit navzájem a špatně postupují. Vada je skutečná, ale málokdy rozhodující: otevřený sloupec, který k tomu patří, ji často vynahradí.',
    },
    'pion-isole': {
      name: 'Izolovaný pěšec',
      definition:
        'Pěšec bez souseda na vedlejších sloupcích: žádný pěšec ho už nikdy neubrání. V koncovce slabina, ale prostor a pole, která dává ve střední hře, z něj dělají zbraň pro toho, kdo umí útočit.',
    },
    ouverture: {
      name: 'Zahájení',
      definition:
        'Prvních deset až patnáct tahů, kdy se spíš než počítat drží tři zásady: obsadit centrum, vyvést figury, dát krále do bezpečí. Zahájení mají jména, protože se studují celá staletí.',
    },
    developpement: {
      name: 'Vývin',
      definition:
        'Dostat figury z výchozích polí tam, kde něco dělají. Figura, která zůstala vzadu, se nepočítá, i když na šachovnici je. Ztrácet čas v zahájení znamená hrát třemi figurami proti pěti.',
    },
    'milieu-de-partie': {
      name: 'Střední hra',
      definition:
        'Fáze, kde končí teorie a plány musíš hledat sám. Odehrává se tu skoro všechna taktika a začátečník tu nejvíc těží z řešení úloh.',
    },
    finale: {
      name: 'Koncovka',
      definition:
        'Figur zbývá málo a král přestává být terčem: stává se silnou figurou, která jde do centra. Pravidla střední hry se obracejí: přesnost nahrazuje iniciativu.',
    },
    transposition: {
      name: 'Převedení',
      definition:
        'Dojít do známé pozice jiným pořadím tahů než obvykle. Proto se zahájení pozná podle dosažené pozice, nikdy podle sledu tahů.',
    },
    evaluation: {
      name: 'Hodnocení',
      definition:
        'Známka od enginu počítaná v pěšcích: +1.0 znamená „bílý je na tom, jako by měl pěšce navíc“. Kladné je pro bílého, záporné pro černého. „M3“ ohlašuje mat třemi tahy. Rozdíl pod půl pěšce nic neznamená.',
    },
    centipion: {
      name: 'Centipěšec',
      definition:
        'Setina pěšce, vnitřní jednotka enginů. „Průměrná ztráta 40 centipěšců“ znamená, že každý tah stál v průměru čtyři desetiny pěšce proti tomu nejlepšímu.',
    },
    precision: {
      name: 'Přesnost',
      definition:
        'Procento, které shrnuje partii: jak blízko byly zahrané tahy těm nejlepším. Počítá se ze šancí na výhru, ne z holého hodnocení: ztratit pěšce ve vyhrané pozici není totéž jako v rovné.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Výkonnost hráčů. Výhra nad silnějším přinese hodně, prohra se slabším stojí stejně tolik. Začátečník má kolem 400 až 800, klubový hráč kolem 1600, velmistr přes 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Jemnější verze Ela, která sleduje i **nejistotu** o tvé úrovni. Po delší pauze se rating hýbe rychleji: systém ví, že tě zná hůř. Tady se používá právě on.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Situace, kdy musíš táhnout, i když každý tah pozici zhorší: vynecháním tahu by se ztratilo míň, jenže to pravidla zakazují. V koncovce častý, a často je to právě ten mechanismus, kterým se vyhrává.',
    },
    initiative: {
      name: 'Iniciativa',
      definition:
        'Vést partii: nutit soupeře odpovídat na tvoje hrozby, místo aby rozvíjel svoje. V materiálu se nepočítá, ale často se v něj promění.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Tah chápaný jako jednotka času. „Získat tempo“ znamená postoupit ve své hře a soupeře přinutit k tahu, který ho dál neposune, třeba napadnout figuru a přitom vyvinout vlastní.',
    },
  },

  paliers: {
    regles: {
      nom: 'Dohrát celou partii',
      promesse:
        'Víš, jak figury táhnou. O partie tě zatím nepřipravuje strategie, ale zapomenuté pravidlo nebo vyhraná partie, kterou neumíš dotáhnout.',
      leviers: {
        'les-trois-regles': {
          titre: 'Tři pravidla, na která všichni zapomínají',
          pourquoi:
            'Rošáda, braní mimochodem a proměna rozhodují na této úrovni víc partií než všechno ostatní dohromady. Kdo má braní mimochodem za nedovolené, ztratí pěšce a věří, že soupeř podvádí.',
        },
        'mater-avec-roi': {
          titre: 'Mat králem a věží',
          pourquoi:
            'Koncovka, ke které se dojde nejčastěji a neumí se vyhrát. Remíza podle padesáti tahů s takovou převahou: stává se to a deset minut tomu zabrání.',
        },
        'mater-avec-la': {
          titre: 'Mat dámou bez patu',
          pourquoi:
            'Pat je klasické zklamání s dámou navíc. Existuje jeden způsob, jak se mu vyhnout, vždy stejný.',
        },
        'combien-vaut-chaque': {
          titre: 'Jakou má která figura cenu',
          pourquoi:
            'Vyměnit věž za jezdce, „protože je to výměna“, stojí dva pěšce. Stupnice se neuhodne, naučí se jednou.',
        },
        'reconnaitre-un-mat': {
          titre: 'Poznat mat jedním tahem',
          pourquoi:
            'Než hledáš plán, musíš vidět mat, když tam je. Je to i nejrychlejší cvičení: padesát pozic a oko to zvládne samo.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Už nedarovat figury',
      promesse:
        'Umíš dohrát partii a dát mat. Nejvíc bodů teď stojí něco prostého: figura na napadeném poli a partie se otočí.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Vidět, co visí',
          pourquoi:
            'Na tomto stupni většinou rozhoduje nekrytá figura, ne kombinace. Je to jediný reflex, který má cenu stovek bodů.',
        },
        'la-fourchette-de': {
          titre: 'Jezdcová vidlička',
          pourquoi:
            'Tahy jezdce vidí začátečníci nejhůř a trestá nejvíc. Vidlička tu rozhoduje každou třetí partii.',
        },
        'les-quatre-mats': {
          titre: 'Čtyři maty, do kterých se padá',
          pourquoi:
            'Ševcovský, bláznův, Légalův, Shilling: v prvních deseti partiích tě potkají všechny a nebudeš vědět, co se stalo. Kdo je zná, odvrátí je bez přemýšlení.',
        },
        'le-mat-du': {
          titre: 'Mat na poslední řadě',
          pourquoi:
            'Tři pěšci před králem po rošádě a věž, která přijde na poslední řadu. Nejčastější mat na každé úrovni.',
        },
        'les-trois-principes': {
          titre: 'Tři zásady zahájení',
          pourquoi:
            'Žádná teorie: pěšec do centra, figury ven, král v bezpečí. Tři myšlenky stačí, aby v desátém tahu už nebylo prohráno.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Vidět, co soupeř chystá',
      promesse:
        'Figury už nedaruješ. Brzdí tě, že hledíš na své tahy, a ne na jeho: nejdražší je taktika, kterou nebylo vidět přicházet.',
      leviers: {
        'le-clouage': {
          titre: 'Vazba',
          pourquoi:
            'Figura před králem už nemůže táhnout a napadnout ji může každý. Kolem 1000 bodů se tímto motivem trpí nejčastěji, aniž by se znalo jeho jméno.',
        },
        'l-attaque-a': {
          titre: 'Odtažný útok',
          pourquoi:
            'Tah, který otevře linii jiné figuře: dvě hrozby naráz. Neodvrátíš ho, pokud ho neznáš.',
        },
        'le-memo-avant': {
          titre: 'Kontrola před každým tahem',
          pourquoi:
            'Čtyři otázky, deset vteřin: co se změnilo, co napadá, co nechávám viset, drží můj tah. To je měřitelný rozdíl mezi 1000 a 1300.',
        },
        'le-mat-en': {
          titre: 'Mat druhým tahem',
          pourquoi: 'Dva vynucené tahy dopředu. Cvičení učí počítat a pomáhá i tam, kde mat není.',
        },
        'les-quatre-erreurs': {
          titre: 'Čtyři klasické chyby v zahájení',
          pourquoi:
            'Dáma příliš brzy, stejná figura dvakrát, krajní pěšci, zapomenutá rošáda. Každý zvyk stojí tempo na partii.',
        },
      },
    },
    'un-plan': {
      nom: 'Hrát s plánem',
      promesse:
        'Vidíš taktiku obou stran. Potíž je jinde: když není co brát, nevíš co dělat a čekáš na soupeřovu chybu.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Otevřené sloupce',
          pourquoi:
            'První otázka klidné střední hry: kam s věžemi? Odpověď je skoro vždy stejná a čte se z pěšcové struktury.',
        },
        'l-avant-poste': {
          titre: 'Předsunutá pozice',
          pourquoi:
            'Jezdec na poli, které nenapadne žádný pěšec, má větší cenu než špatně stojící věž. První poziční myšlenka, která opravdu mění partie.',
        },
        'les-enjeux-de': {
          titre: 'O co jde tvému zahájení',
          pourquoi:
            'Deset tahů teorie nepomůže, když v jedenáctém nevíš, co hledáš. Plán jsou tři věty na zahájení.',
        },
        'eliminer-le-defenseur': {
          titre: 'Odstranění obránce',
          pourquoi:
            'Taktika ve službách plánu: vezmeš figuru, která všechno drží, a pozice se zhroutí sama.',
        },
        'la-securite-du': {
          titre: 'Bezpečí obou králů',
          pourquoi:
            'Vědět, kdy útočit na soupeřova krále a kdy je v ohrožení ten tvůj. Předčasné útoky stojí víc než promarněné.',
        },
      },
    },
    technique: {
      nom: 'Proměnit a udržet',
      promesse:
        'Hraješ s plánem a nenecháš se překvapit. Chybí technika: vyhrané pozice končí remízou a koncovky se hrají podle citu.',
      leviers: {
        'l-opposition': {
          titre: 'Opozice',
          pourquoi:
            'Bez ní se žádná pěšcová koncovka nevyhraje ani neudrží. Naučíš se ji v jedné lekci a slouží celý život.',
        },
        'la-regle-du': {
          titre: 'Pravidlo čtverce',
          pourquoi:
            'Na jeden pohled vědět, zda král dohoní pěšce. Nahradí výpočet na šest tahů a nikdy se nemýlí.',
        },
        'les-finales-objectif': {
          titre: 'Koncovky s daným cílem',
          pourquoi:
            '3568 seřazených pozic s daným cílem (vyhrát nebo udržet remízu) a počítač, který se brání, jak nejlépe jde. Nejvýnosnější trénink tohoto stupně.',
        },
        'le-sacrifice-qui': {
          titre: 'Oběť, která se dá spočítat',
          pourquoi:
            'Kolem 1600 se méně obětí přehlédne, než kolik se jich zahraje špatně. Cvičení učí prověřit, než něco dáš.',
        },
        'le-roi-devient': {
          titre: 'Král se stává figurou',
          pourquoi:
            'V koncovce král útočí. Kdo se tu zasekne, ze zvyku ho schovává a každým tahem ztrácí tempo.',
        },
      },
    },
    prophylaxie: {
      nom: 'Nejdřív předcházet, pak postupovat',
      promesse:
        'Máš techniku i plány. Od 2200 tě dělí hra proti soupeřovým myšlenkám, ne jen pro ty vlastní, a už nikdy neprohrát vyhranou partii.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Rentgeny',
          pourquoi:
            'Motivy, které zůstávají drahé i na vysoké úrovni, protože působí skrz figury a v časové tísni se špatně kontrolují.',
        },
        'le-zugzwang': {
          titre: 'Zugzwang',
          pourquoi:
            'V mnoha koncovkách jediná cesta k výhře: soupeř musí táhnout a každý tah vše zhorší. Připravuje se, nenachází.',
        },
        'relire-ses-propres': {
          titre: 'Číst vlastní partie',
          pourquoi:
            'Obecné lekce tu přinášejí málo: zbývá opravit to osobní a přečíst se to dá na jediném místě, ve tvých partiích.',
        },
        'les-positions-ou': {
          titre: 'Pozice, kde je všechno kryté',
          pourquoi:
            'Poziční oběť a dlouhodobý útok: to, co zbude, když žádná taktika není. Tam se získávají body nad 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Nic nenechat viset',
      consigne:
        'Před každým tahem projdi své figury: které jsou napadené a čím. Netáhni, dokud neznáš odpověď.',
      aRegarder:
        'Kdykoli komentář mluví o visící figuře, tvé nebo soupeřově, téma se právě ukazuje.',
    },
    fourchettes: {
      nom: 'Vidličky',
      consigne:
        'Hledej pole, ze kterých jezdec dosáhne na dvě figury najednou, tvoje i soupeřovy. Vidličky dávají i dámy a pěšci.',
      aRegarder: 'Všímej si dvojic figur na polích stejné barvy, na skok jezdcem od sebe.',
    },
    clouages: {
      nom: 'Vazby a rentgeny',
      consigne:
        'Stav těžké figury do jedné linie se soupeřovými a nestav své před vlastního krále nebo dámu.',
      aRegarder: 'Diagonály a sloupce, kde stojí soupeřův král a dáma: tam vznikají vazby.',
    },
    couloir: {
      nom: 'Poslední řada',
      consigne:
        'Hlídej obě poslední řady: soupeřovu, abys tam pronikl, svou, aby tě tam nezavřel. Brzy udělej králi okénko.',
      aRegarder: 'Po každé výměně těžkých figur se zeptej, kdo ovládá osmou řadu.',
    },
    developpement: {
      nom: 'Vyvinout všechny figury',
      consigne:
        'Pěšec do centra, pak každým tahem nová figura, dokud není vše venku a král v bezpečí. Žádná figura dvakrát.',
      aRegarder:
        'V desátém tahu spočítej vyvinuté figury. Osm je výborné; čtyři znamenají, že tohle bude téma i příště.',
    },
    colonnes: {
      nom: 'Otevřené sloupce',
      consigne:
        'Najdi sloupec bez pěšců a postav tam věž. Pak druhou za první a pronikni na sedmou řadu.',
      aRegarder: 'Pěšcová struktura: otevřený sloupec je v ní už nakreslený, není co počítat.',
    },
    'avant-poste': {
      nom: 'Předsunutá pozice',
      consigne:
        'Najdi předsunuté pole, které nenapadne žádný soupeřův pěšec, a postav tam jezdce. Zůstane tam do konce.',
      aRegarder: 'Pole před opožděnými pěšci soupeře a ta, která jeho struktura navždy opustila.',
    },
    'roi-expose': {
      nom: 'Útok na krále',
      consigne:
        'Před útokem spočítej útočníky a obránce. Tři proti dvěma stačí; dva proti třem nefunguje nikdy.',
      aRegarder: 'Pěšcový kryt: jakmile se před králem otevře pole, téma je tu.',
    },
    'pion-passe': {
      nom: 'Volný pěšec',
      consigne:
        'Vytvoř volného pěšce tam, kde máš většinu, postupuj s ním a věž dej za něj. Soupeřova zablokuj jezdcem.',
      aRegarder:
        'Jakmile zmizí dámy, spočítej pěšce na křídlech: většina řekne, na které straně hrát.',
    },
    'deux-faiblesses': {
      nom: 'Princip dvou slabin',
      consigne:
        'Zafixuj první slabinu a pak otevři druhou frontu na opačném konci. Obrana nepokryje obě.',
      aRegarder:
        'Izolovaní, zdvojení a opoždění pěšci obou stran: to jsou slabiny, které se fixují.',
    },
  },

  positions: {
    roque: {
      legende:
        'Malá rošáda bílého: král jde z e1 na g1 a věž z h1 ho přeskočí na f1. Jeden tah, dvě figury.',
    },
    'prise-en-passant': {
      legende:
        'Černý pěšec právě postoupil o dvě pole, aby proklouzl kolem bílého. Bílý pěšec ho přesto vezme a stane na přeskočeném poli, jako by černý postoupil jen o jedno.',
    },
    promotion: {
      legende:
        'Pěšec dojde na poslední řadu a promění se. Skoro vždy v dámu, ale volba je na tobě a někdy vyhrává jen jezdec.',
    },
    'echec-et-mat': {
      legende:
        'Mat na poslední řadě: černého krále zavřeli vlastní pěšci, věž dorazí na osmou řadu a není úniku, zakrytí ani braní.',
    },
    pat: {
      legende:
        'Černý je na tahu a nemá žádný povolený tah, a přece jeho král není v šachu. Remíza: bílá dáma se o výhru připravila sama.',
    },
    'pion-passe': {
      legende:
        'Žádný černý pěšec ho už nezastaví: ani před ním, ani na vedlejších sloupcích. Cesta k proměně je volná, a proto je v koncovce tak cenný.',
    },
    'pions-doubles': {
      legende:
        'Dva pěšci na stejném sloupci: zadní předního nikdy neubrání a jdou jeden za druhým. Běžná cena za braní směrem do centra.',
    },
    'pion-isole': {
      legende:
        'Na vedlejších sloupcích není žádný vlastní pěšec: nikdo ho už neubrání. Bude to muset udělat figura, a ta, co brání, nedělá nic jiného.',
    },
    'mauvais-fou': {
      legende:
        'Střelec chodí po světlých polích a jeho vlastní pěšci stojí na světlých polích před ním. Dívá se ven skrz vlastní mříže: půlku šachovnice mu zavřeli jeho lidé.',
    },
    zugzwang: {
      legende:
        'Černý neprohrává kvůli pozici, ale kvůli povinnosti táhnout: každý tah králem pustí bílého pěšce dál. Kdyby mohl tah vynechat, zachránil by se.',
    },
    'paire-de-fous': {
      legende:
        'Jeden střelec na světlých polích, druhý na tmavých: neunikne jim žádné pole. Právě proto mají v otevřené pozici větší cenu než střelec a jezdec.',
    },
    fork: {
      legende:
        'Jedna figura, dva cíle najednou: jezdec dává šach králi a napadá věž. Král musí odpovědět a věž dalším tahem padne.',
    },
    pin: {
      legende:
        'Jezdec se už nemůže hnout: odkryl by vlastního krále. Zůstává stát nebráněný a útočit na něj můžeš v klidu.',
    },
    skewer: {
      legende:
        'Obrácená vazba: cenná figura je vpředu, musí uhnout ze šachu a to, co za sebou kryla, padne.',
    },
    discoveredAttack: {
      legende:
        'Jezdec uhne a odkryje věž, která dává šach. Využije toho a napadne dámu: na šach se musí odpovědět a dámu nemá kdo zachránit.',
    },
    doubleCheck: {
      legende:
        'Dvě figury dávají šach zároveň. Žádné braní ani zakrytí nevyřeší oba: král musí táhnout, ať to stojí cokoli.',
    },
    smotheredMate: {
      legende:
        'Krále zavřely vlastní figury a jezdec, jediný, kdo skáče, mu dá v rohu mat. Jezdce nemá co vzít.',
    },
    backRankMate: {
      legende:
        'Tři pěšci nikdy netáhli a král nemá okénko: věž dorazí na řadu a partie končí. Mezi začátečníky nejčastější mat.',
    },
    mateIn1: {
      legende:
        'Jeden tah a je konec. Hledání matů jedním tahem tě nejrychleji naučí vidět pole, která soupeřův král nemá.',
    },
    removingTheDefender: {
      legende:
        'Černá věž držela poslední řadu: vyměníš ji, jezdec bere zpátky a odejde z důležitého pole a druhá věž vnikne dovnitř. Nejde se po cíli, ale po tom, kdo ho hlídá.',
    },
    hangingPiece: {
      legende:
        'Na jezdce útočí střelec a nikdo ho nebrání: bere se zadarmo. Tenhle obraz hledej jako první, každý tah a na obou stranách.',
    },
    xRayAttack: {
      legende:
        'Dvě věže se na sebe dívají po sloupci: cokoli mezi ně vstoupí, bude napadeno z obou stran a útok figurou „projde“.',
    },
    underPromotion: {
      legende:
        'Proměna v jezdce místo v dámu: tady dává šach jen jezdec. Vzácné, ale právě kvůli takovým případům pravidlo nechává volbu.',
    },
    opposition: {
      legende:
        'Králové stojí proti sobě přes jedno pole a táhne černý: musí uhnout a bílý král postoupí. Opozice patří tomu, kdo není na tahu.',
    },
    fianchetto: {
      legende:
        'Střelec se usadí na dlouhé diagonále za pěšcem posunutým o jedno pole. Drží tam nejdelší linii šachovnice a hlídá vedle sebe krále po rošádě.',
    },
    outpost: {
      legende:
        'Jezdec v soupeřově táboře, krytý pěšcem, kterého žádný pěšec nevyžene. Má tam mnohem větší cenu než špatně postavená věž.',
    },
    openFile: {
      legende:
        'Na sloupci nezbyl žádný pěšec: věž vidí od jednoho konce ke druhému. Sem věže patří a často tudy vede cesta do soupeřova tábora.',
    },
    seventhRank: {
      legende:
        'Věž se usadí na řadě soupeřových pěšců: napadá všechny najednou a zavírá krále na poslední řadě. Věž na sedmé má často cenu pěšce.',
    },
    protectedPassedPawn: {
      legende:
        'Volný pěšec krytý jiným pěšcem: soupeřův král ho nemůže vzít ani opustit. Nejrozhodnější výhoda v pěšcových koncovkách.',
    },
    rookBehindPasser: {
      legende:
        'Věž tlačí svého pěšce zezadu: jak pěšec postupuje, její dosah roste, zatímco soupeřova věž ho ztrácí. Tarraschovo pravidlo, a platí.',
    },
    backwardPawn: {
      legende:
        'Pěšec c3 zůstal za sousedy a nemůže postoupit, aniž by padl: žádný vlastní pěšec ho už neubrání. Pole před ním je darované předsunuté pole.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Mat',
      texte:
        'Král je napaden a žádný povolený tah to nenapraví: nemůže utéct, vzít útočníka ani se zakrýt. Partie okamžitě končí.',
      terme: 'Mat',
    },
    stalemate: {
      titre: 'Pat',
      texte:
        'Strana na tahu **nemá žádný povolený tah**, ale její král není v šachu: partie je remíza, ať je rozdíl v materiálu jakýkoli. Ve statistikách je to řádek, který stojí za sledování: pat je skoro vždy výhra, která na konci utekla, protože soupeřovu králi nezbylo pole.',
      terme: 'Pat',
    },
    resigned: {
      titre: 'Vzdání',
      texte:
        'Hráč uznal prohru a ukončil partii před matem. Mezi zkušenými je to nejčastější konec: když je pozice beznadějná, zbylých dvacet tahů nikoho nic nenaučí. **Vzdávat se moc brzy je naopak drahý zvyk**: spousta „prohraných“ pozic se proti stejně silnému soupeři ještě zachrání.',
    },
    timeout: {
      titre: 'Vypršel čas',
      texte:
        'Praporek spadl. Partie je prohraná i s celou dámou navíc, ledaže soupeř nemá čím dát mat, pak je remíza. **Hodně proher na čas ve stejném sloupci znamená příliš krátké tempo pro tvůj způsob hry**, ne nedostatek rychlosti: čas se nezíská rychlejším hraním, ale menším váháním.',
      terme: 'Časová kontrola',
    },
    draw: {
      titre: 'Remíza',
      texte:
        'Nikdo nevyhrál: dohoda hráčů, stejná pozice potřetí, padesát tahů bez braní a bez tahu pěšcem, nebo málo materiálu na mat. Každá strana dostane půl bodu.',
      terme: 'Remíza opakováním',
    },
    abandoned: {
      titre: 'Soupeř odešel',
      texte:
        'Hráč odešel z partie, aniž ji dohrál, a čekací doba vypršela. Výsledek se řídí pozicí a pravidly: **není to tedy vždy výhra**, a proto tenhle řádek počítá partie a výhry zvlášť.',
    },
    aborted: {
      titre: 'Zrušeno',
      texte:
        'Partie skončila dřív, než pořádně začala, s příliš málo tahy na to, aby se počítala. Nemá vliv na rating ani na skóre a je tu jen pro pořádek.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Méně než 30 sekund na celou partii. Je to spíš hra na zručnost než šachy: hraje se podle známých vzorů a rukou, nikdy výpočtem.',
      terme: 'Časová kontrola',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Méně než 3 minuty na hráče. Už se nepočítá, poznává se: tohle tempo nejlíp odmění trénink úloh a nejhůř se v něm učí zahájení.',
      terme: 'Časová kontrola',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        'Od 3 do 10 minut na hráče. Dost na plán, málo na jeho ověření. Online se hraje nejvíc a je v něm největší rozdíl mezi tím, co víš, a tím, co zahraješ.',
      terme: 'Časová kontrola',
    },
    rapid: {
      titre: 'Rapid',
      texte:
        'Od 10 do 60 minut na hráče. První tempo, kde je čas spočítat variantu do konce. **Tady se zlepšuješ nejrychleji**: v jedné partii je víc promyšlených rozhodnutí než v deseti bulletech.',
      terme: 'Časová kontrola',
    },
    classical: {
      titre: 'Klasické',
      texte:
        'Víc než hodina na hráče. Tempo turnajů naživo: partií je málo, ale každá se pak rozebírá variantu po variantě.',
      terme: 'Časová kontrola',
    },
    correspondence: {
      titre: 'Korespondenční',
      texte:
        'Od jednoho do čtrnácti dnů na tah. Hraje se mezi jinými věcmi a figurami smíš pohybovat na zkoušku: tenhle formát učí koncovky nejlépe.',
      terme: 'Časová kontrola',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Střídmé a současné.',
    },
    'pieces-rhos': {
      note: 'Ploché barvy, volné dílo.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Co změnil poslední soupeřův tah?',
      comment:
        'Uvolněné pole, otevřená linie, figura, která teď napadá něco, co dřív nenapadala. Tah vždycky něco dělá, i ten špatný.',
    },
    'qu-est-ce-qu': {
      question: 'Co soupeř napadá?',
      comment:
        'Projdi své figury: které jsou napadené, které kryté a čím. Figura dvakrát napadená a jednou krytá je ztracená.',
    },
    'qu-est-ce-que-mon': {
      question: 'Co můj tah nechává nekryté?',
      comment:
        'Figura, kterou táhneš, už nekryje to, co kryla, a její nové pole může být napadené. Pod 1200 stojí tahle chyba nejvíc bodů.',
    },
    's-il-joue-le': {
      question: 'Obstojí to proti nejnepříjemnějšímu tahu?',
      comment:
        'Stačí prověřit jeden tah: ten nejútočnější. Šach, braní, hrozba matu. Obstojí-li to proti němu, obstojí to.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Obsaď centrum pěšcem.',
      pourquoi:
        'Pěšec v centru zabírá prostor, otevírá linie tvým figurám a dává jim dvakrát víc polí než na okraji šachovnice.',
      sauf: 'Zahájení, která centrum kontrolují z dálky, jako královská indická nebo sicilská obrana, ho přenechávají záměrně, aby na něj pak udeřila.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Vyváděj jezdce dřív než střelce.',
      pourquoi:
        'Ve většině zahájení má jezdec jen jedno dobré pole, střelec tři nebo čtyři. Nejdřív hraj to, co víš, a volbu si nech na později.',
      sauf: 'Systémy, kde střelec vychází první, jsou postavené právě na tom: londýnský, fianketo.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Netáhni bezdůvodně dvakrát stejnou figurou.',
      pourquoi:
        'Každý ztracený tah je darovaný tah. Osm figur v osmi tazích znamená vstoupit do střední hry s celou armádou.',
      sauf: 'Když soupeřův tah na tu figuru zaútočí a ústup je nejmenší zlo, ustup.',
    },
    'roque-tot-et-du': {
      regle: 'Rošuj brzy a na správnou stranu.',
      pourquoi:
        'Král v centru je terčem každé otevřené linie. Rošáda jedním tahem schová krále a zapojí věž.',
      sauf: 'Když už soupeř rošoval na opačnou stranu a závod pěšců běží, může král zůstat v centru, aby nenabízel terč.',
    },
    'ne-sors-pas-la': {
      regle: 'Nevyváděj dámu příliš brzy.',
      pourquoi:
        'Má cenu devíti bodů: cokoli na ni zaútočí, získá tempo. Dáma vyvedená třetím tahem dalších deset utíká.',
      sauf: 'Některá zahájení ji vyvádějí hned a počítají s tím, například skandinávská obrana, kde se s plánem usadí na a5.',
    },
    'ne-pousse-pas-les': {
      regle: 'Netáhni krajními pěšci, dokud nemáš hotový vývin.',
      pourquoi:
        'Pěšec, který postoupí, se nevrací a nechává za sebou pole, která už nikdo neubrání.',
      sauf: 'Jasný zisk času nebo prostoru za tah stojí: h3 proti vazbě, a4 proti soupeřovu rozpínání.',
    },
    'connecte-tes-tours': {
      regle: 'Spoj věže.',
      pourquoi:
        'Když mezi nimi nic nezbývá, vývin je hotový: to je znamení, že se dá začít hrát na výhru.',
      sauf: 'Skoro nic. Je to nejspolehlivější zásada na seznamu.',
    },
    'ne-cherche-pas-le': {
      regle: 'Nehoň se za matem čtyřmi tahy.',
      pourquoi:
        'Ševcovský mat a jeho příbuzní prohrávají s každým, kdo je zná, a ty zůstaneš o tři tempa pozadu ve vývinu.',
      sauf: 'Znát je ale musíš, aby ses jim ubránil: od toho je kapitola „Maty v zahájení“.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Zlepši svou nejhorší figuru.',
      pourquoi:
        'Když tě nenapadá žádný plán, otázka „která moje figura pracuje nejmíň?“ ho pokaždé najde.',
      sauf: 'Když je po ruce taktika, má přednost: žádný plán nenahradí figuru, která se dala získat.',
    },
    'les-tours-vont-sur': {
      regle: 'Věže patří na otevřené sloupce.',
      pourquoi:
        'Věž má cenu svých pěti bodů, jen když vidí daleko. Na zavřeném sloupci zírá na vlastního pěšce.',
      sauf: 'Polootevřený sloupec se slabým soupeřovým pěšcem je lepší než otevřený, který nikam nevede.',
    },
    'attaque-du-cote-ou': {
      regle: 'Útoč tam, kde máš víc prostoru.',
      pourquoi:
        'Prostor se měří postouplými pěšci. Útočit tam, kde je těsno, znamená jít dvěma figurami na čtyři.',
      sauf: 'Odkrytý soupeřův král ospravedlní útok kdekoli, i jednoho proti třem.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Než zaútočíš na křídle, zajisti centrum.',
      pourquoi:
        'Útok na křídle vyvrací tah v centru: linie se otevřou u tvého krále a útok už nestihne dorazit.',
      sauf: 'Při rošádách na opačné strany běží závod a zásadu nahrazuje počítání temp.',
    },
    'n-echange-pas-sans': {
      regle: 'Nevyměňuj, dokud nevíš, co ti zůstane.',
      pourquoi:
        'Každá výměna zjednodušuje a zjednodušení pomáhá tomu, kdo má víc materiálu. Když je to soupeř, platíš ty.',
      sauf: 'Výměna, která odstraní figuru útočící na tvého krále, je skoro vždy dobrá, i když stojíš hůř.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Dvě slabiny jsou víc než jedna.',
      pourquoi:
        'Pozice málokdy padne kvůli jedinému slabému místu: vytvoř druhé na opačném konci a obrana nepokryje obě.',
      sauf: 'Když první slabina stačí k zisku materiálu hned teď, druhou nehledej.',
    },
    'regarde-le-coup-le': {
      regle: 'Než zahraješ, podívej se na nejhorší tah, který má soupeř.',
      pourquoi:
        'Krátká verze kontrolního seznamu. Prověřit jediný tah, ten nejútočnější, vyloučí skoro všechny hrubky.',
      sauf: 'Nic. Tahle zásada výjimku nemá.',
    },
    'quand-tu-as-gagne': {
      regle: 'S materiálem navíc zjednodušuj.',
      pourquoi:
        'Figura navíc na prázdné šachovnici rozhodne partii; stejná figura ve složité pozici se ztratí jedním tahem.',
      sauf: 'Nezjednodušuj do koncovky, která je ze své podstaty remízová: střelec špatné barvy, izolovaný pěšec na sloupci a nebo h.',
    },
    'active-ton-roi': {
      regle: 'Zapoj krále.',
      pourquoi: 'Bez dam je král silná a volná figura. Kdo ho nechá vzadu, hraje bez figury.',
      sauf: 'Dokud jsou na šachovnici dámy nebo dvě věže na každé straně, je král terčem.',
    },
    'la-tour-se-place': {
      regle: 'Věž patří za volného pěšce.',
      pourquoi:
        'Zezadu věž získává prostor, jak pěšec postupuje, ať je tvůj, nebo soupeřův. Zepředu je vytlačována.',
      sauf: 'Na sedmé řadě je věž, která bere pěšce, často lepší než pravidlo.',
    },
    'cree-un-pion-passe': {
      regle: 'Vytvoř volného pěšce tam, kde máš převahu.',
      pourquoi:
        'Dva pěšci proti jednomu volného pěšce vynutí. Je to nejmechaničtější plán celé koncovky.',
      sauf: 'Když je tvá převaha na straně soupeřova krále, vznikne jen volný pěšec, kterého král hned zastaví.',
    },
    'prends-l-opposition': {
      regle: 'Získej opozici.',
      pourquoi:
        'V pěšcových koncovkách vyhrává ten, kdo druhého donutí uhnout. Opozice ti to řekne předem.',
      sauf: 'Pozice s více pěšci rozhoduje nejdřív počítání temp; opozice řeší jen jednoduché případy.',
    },
    'compte-avant-de-courir': {
      regle: 'Než se rozběhneš, počítej.',
      pourquoi:
        'Pravidlo čtverce, nebo prosté počítání: za pět sekund víš, jestli král pěšce dožene. Je to spolehlivější než jakákoli intuice.',
      sauf: 'Pěšci, kteří si překážejí, čtverec rozbijí: pak je třeba počítat doopravdy.',
    },
    'ne-te-precipite-pas': {
      regle: 'Nespěchej.',
      pourquoi:
        'Vyhraná koncovka se vyhrává zlepšováním pozice tah po tahu. Spěch je hlavní příčina remíz ve vyhraných pozicích.',
      sauf: 'Existuje pravidlo padesáti tahů: když se nic nemění, jednou se musí táhnout pěšcem.',
    },
    'cherche-le-pat-quand': {
      regle: 'Když prohráváš, hledej pat.',
      pourquoi:
        'Je to záchranné lano toho, kdo je pozadu, a funguje nejlíp, když si soupeř myslí, že už vyhrál.',
      sauf: 'Nehraj na pat za cenu pozice, která se ještě dá udržet: pravděpodobná remíza se nemění za zázračnou.',
    },
    'echange-les-pieces-pas': {
      regle: 'Vyměňuj figury, ne pěšce.',
      pourquoi:
        'S pěšcem navíc tě každá výměna figur přiblíží k výhře a každá výměna pěšců od ní vzdálí.',
      sauf: 'O pěšce méně je to přesně naopak: vyměňuj pěšce a figury si nech.',
    },
    'un-cavalier-veut-un': {
      regle: 'Jezdec chce předsunuté pole.',
      pourquoi:
        'Postouplé pole, na které nezaútočí žádný pěšec a které kryje tvůj: jezdec, který se tam usadí, už neodejde.',
      sauf: 'Předsunuté pole, ze kterého není vidět nic důležitého, je jen hezké pole.',
    },
    'un-fou-veut-des': {
      regle: 'Střelec chce otevřené diagonály.',
      pourquoi:
        'Postavit ho nic nestojí, uvolnit mu cestu stojí všechno: táhne se pěšci, ne střelcem.',
      sauf: 'Střelec může zůstat za pěšci a držet je, dokud se pozice neotevře.',
    },
    'la-paire-de-fous': {
      regle: 'Dvojice střelců má ráda otevřené pozice.',
      pourquoi:
        'Společně kryjí obě barvy polí: výhoda je asi půl pěšce, a čím otevřenější pozice, tím víc platí.',
      sauf: 'V zablokované pozici má dobrý jezdec větší cenu než dva střelci, kteří nic nevidí.',
    },
    'ne-cree-pas-de': {
      regle: 'Nevytvářej pěšcové slabiny bez náhrady.',
      pourquoi:
        'Izolovaný, zdvojený nebo opožděný pěšec je trvalý terč: už se nehne a musí se hlídat.',
      sauf: 'Izolovaný pěšec dává ve střední hře prostor a pole. Je to vada koncovky, za kterou se platí aktivitou.',
    },
    'les-cases-faibles-se': {
      regle: 'Slabá pole se obsazují, nelituje se jich.',
      pourquoi: 'Pole, které už žádný soupeřův pěšec nebrání, se obsazuje figurou, ne obdivuje.',
      sauf: 'Obsadit slabé pole jedinou aktivní figurou ji může taky učinit pasivní.',
    },
    'empeche-avant-de-faire': {
      regle: 'Než půjdeš vpřed, předcházej.',
      pourquoi:
        'Profylaxe: vidět, co soupeř chce, a znemožnit mu to. Právě tahle dovednost dělí 1900 od 2200.',
      sauf: 'Kdo jen předchází, nic neudělá. Potřebuješ i vlastní plán.',
    },
    'le-pion-passe-protege': {
      regle: 'Krytý volný pěšec je trvalá výhoda.',
      pourquoi: 'Nejde vzít, musí se hlídat a do konce partie váže soupeřovu figuru.',
      sauf: 'Sám nic nevyhraje: potřebuješ druhou slabinu jinde.',
    },
    'une-colonne-se-prend': {
      regle: 'Sloupec se obsazuje dvěma věžemi.',
      pourquoi:
        'První obsadí, druhá zdvojí. Tak se otevřený sloupec promění v průnik na sedmou řadu.',
      sauf: 'Když soupeř kontroluje vstupní pole, zdvojení nic nepřinese, dokud se o něj neutkáš.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Pěšci se nevracejí.',
      pourquoi:
        'Každý postup je definitivní. Proto pěšcová struktura vypráví zbytek partie líp než postavení figur.',
      sauf: 'Nic. Je to pravidlo hry, ne zásada.',
    },
    'bloque-le-pion-passe': {
      regle: 'Zablokuj soupeřova volného pěšce, nejlépe jezdcem.',
      pourquoi:
        'Zablokovaný pěšec se nepromění a jezdec, který ho blokuje, si nechává celou aktivitu, na rozdíl od věže.',
      sauf: 'Když ho můžeš získat, a ne jen blokovat, získej ho.',
    },
    'un-roi-expose-change': {
      regle: 'Odkrytý král mění všechny výpočty.',
      pourquoi:
        'Proti králi bez úkrytu váží materiál méně než počet figur, které na něj míří. Jen tady se obětuje podle citu.',
      sauf: 'Odkrytý, ale dobře bráněný král vydrží hodně: než něco dáš, spočítej útočníky a obránce.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Rošády na opačné strany chtějí pěšce, ne figury.',
      pourquoi:
        'Když každý útočí na svém křídle, pěšci postupují, aniž by oslabili tvého krále. Rychlejší vyhrává.',
      sauf: 'Když je soupeřův útok rychlejší, musíš se bránit, a to se počítá tah po tahu.',
    },
    'echange-le-fou-qui': {
      regle: 'Vyměň střelce, který brání barvu polí, na niž útočíš.',
      pourquoi:
        'Odstranit obránce tmavých polí kolem krále znamená, že všechny tvé figury na tmavých polích jsou najednou užitečné.',
      sauf: 'Ne za cenu dvou temp, když je útok závodem.',
    },
    'quand-tu-ne-sais': {
      regle: 'Když nevíš, co dělat, podívej se na pěšce.',
      pourquoi:
        'Struktura říká, kde útočit, na čí straně je prostor a jaká koncovka tě čeká. Odpovídá, když ostatní mlčí.',
      sauf: 'Nic. Je to záložní zásada a je tu právě pro chvíli, kdy ostatní mlčí.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Italská hra',
      alias: 'italská hra, italskou hru, italské hře, italská, giuoco piano',
      idee: 'Nejpřímější vývin, jaký existuje: pěšec do centra, jezdec, střelec, a střelec míří na f7, nejslabší pole, dokud černý král nerošoval.',
      structure:
        'Pěšci e4 proti e5, symetrické centrum, které zůstává zavřené, dokud někdo nezahraje d4 nebo d5. O všem rozhodne chvíle, kdy se to centrum otevře.',
      planBlancs:
        'Rošáda, pak c3 a d4 a stavba velkého pěšcového centra. Když to nejde, pomalejší verze: d3, Jbd2, Jf1-g3 a pěšcový útok na královském křídle.',
      planNoirs: 'Totéž zrcadlově, c6 a d5, nebo ...Jf6 a obrana dvou jezdců, která je ostřejší.',
      piege:
        'Nikdy nehraj Dh5 v naději na ševcovský mat: černý se ubrání vývinem a ty strávíš tři tahy tím, že vracíš dámu domů.',
    },
    espagnole: {
      nom: 'Španělská hra',
      alias: 'španělská hra, španělskou hru, španělské hře, španělská, ruy lopez',
      idee: 'Útočit na obránce, ne na pěšce: střelec na b5 nebere e5, vyřadí jezdce, který ho hlídá.',
      structure:
        'Centrum e4 proti e5, které bílý často znovu zavírá tahy d3 a c3. Takové partie trvají dlouho bez jediné výměny pěšců.',
      planBlancs:
        'c3, d3, Jbd2, potom manévr jezdce na f1 a g3 nebo e3. Figury se pomalu přeskupí a pak se útočí na královském křídle.',
      planNoirs:
        'a6 zažene střelce, pak d6, Se7, 0-0 a postup ...b5, který získá prostor na dámském křídle.',
      piege:
        'Noemova archa: po a6, b5 a c4 zavřou černí pěšci bílého střelce na b3 a čistě ho vyhrají.',
    },
    'deux-cavaliers': {
      nom: 'Obrana dvou jezdců',
      alias: 'obrana dvou jezdců, obranu dvou jezdců, obraně dvou jezdců, fegatello',
      idee: 'Černý nechá hrozbu na f7 být a vyvíjí se. Je to sázka na propočet: pozice je hned ostrá.',
      structure:
        'Centrum se otevře, jakmile přijde d4 nebo d5. V prvních deseti tazích váží pěšci méně než čas.',
      planBlancs:
        'Jg5 a hned úder na f7, nebo klidné d4. První vede k fegatellu, druhé k obyčejné partii.',
      planNoirs: 'Na Jg5 se odpovídá d5, a hlavně se nebere zpátky na d5 jezdcem.',
      piege:
        'Fegatello: 4.Jg5 d5 5.exd5 Jxd5 prohrává kvůli 6.Jxf7 Kxf7 7.Df3+. Správný tah je 5…Ja5, který zažene střelce a nic neztratí.',
    },
    ecossaise: {
      nom: 'Skotská hra',
      alias: 'skotská hra, skotskou hru, skotské hře, skotská',
      idee: 'Otevřít centrum třetím tahem, dřív než se černý usadí. Nic se neučí nazpaměť: figury jdou na samozřejmá pole.',
      structure:
        'Centrum se otevře hned. Bílý a černý pěšec se vymění na d4 a zbudou dva tábory s volnými figurami.',
      planBlancs:
        'Vzít zpět na d4 jezdcem, rychle se vyvinout a obsadit otevřené sloupce. Pozice jsou jednoduché a pasti vzácné.',
      planNoirs: '...Sc5 nebo ...Jf6, napadnout jezdce na d4 a mít stejně volný vývin.',
      piege:
        'Po 4…Sc5 nehraj automaticky Jxc6: černý bere dxc6 a jeho střelec na c5 je na diagonále velmi silný.',
    },
    'gambit-roi': {
      nom: 'Královský gambit',
      alias: 'královský gambit, královského gambitu',
      idee: 'Dát pěšce, zabrat celé centrum a otevřít sloupec f k černému králi. Nejromantičtější zahájení a nejriskantnější.',
      structure:
        'Bílý má otevřený sloupec f, černý pěšce navíc a diagonála e1-h4 je nebezpečně holá.',
      planBlancs: 'Jf3, d4, Sc4 a útok po sloupci f, než si černý pěšce navíc upevní.',
      planNoirs:
        'Vrátit pěšce ve správnou chvíli a mířit na bílého krále: slabá místa jsou pole g3 a diagonála k e1.',
      piege:
        'Po 2.f4 exf4 nehraj 3.Jf3 g5 4.h4, dokud nevíš, kam půjde tvá věž: sloupec h se otevírá oběma směry.',
    },
    petroff: {
      nom: 'Petrovova obrana',
      alias: 'petrovova obrana, petrovovu obranu, petrovově obraně, ruská obrana',
      idee: 'Odpovědět na útok souměrným útokem. Nejpevnější zahájení proti 1.e4 a také to, které nejčastěji končí remízou.',
      structure:
        'Často výměna centrálních pěšců a skoro symetrická pozice, kde se nejmenší výhoda hraje na jediném sloupci.',
      planBlancs: 'Jxe5 a pak d4, nebo klidné Jc3. Výhoda je nepatrná a pracuje se s ní dlouho.',
      planNoirs: 'Po 3.Jxe5 hraj d6, zažeň jezdce a teprve pak ber na e4. Nikdy hned 3…Jxe4.',
      piege:
        '3.Jxe5 Jxe4 ztrácí materiál kvůli 4.De2: černý jezdec je napaden a sloupec e se obrátí proti němu.',
    },
    philidor: {
      nom: 'Philidorova obrana',
      alias: 'philidorova obrana, philidorovu obranu, philidorově obraně, philidor',
      idee: 'Držet e5 pěšcem, ne figurou. Pevné a záměrně pasivní: později bude potřeba aktivní plán.',
      structure:
        'Černí pěšci na e5 a d6 zavírají střelce f8. Bílý má víc prostoru a nic za něj neplatí.',
      planBlancs: 'd4 a otevření, Jc3, Sc4 a využití prostoru, zatímco černý řeší svého střelce.',
      planNoirs:
        'Jf6, Se7, 0-0 a pak ...c6 a ...d5 k osvobození. Bez toho postupu zůstává pozice stísněná.',
      piege:
        'Légalův mat: po 3…d6 4.Sc4 Sg4 5.h3 Sh5 dovolí braní jezdce na f3 mat třemi tahy. Nevaž jezdce, kterého neudržíš.',
    },
    sicilienne: {
      nom: 'Sicilská obrana',
      alias: 'sicilská obrana, sicilskou obranu, sicilské obraně, sicilská',
      idee: 'Odmítnout symetrii hned prvním tahem. Černý mění křídelního pěšce za centrálního a získává sloupec c.',
      structure:
        'Po výměně na d4 má bílý pěšce e4 a sloupec d, černý otevřený sloupec c a převahu v centru.',
      planBlancs:
        'Útok na královském křídle: f4, g4 a často velká rošáda, aby se rozjeli pěšci. Závod je tématem celého zahájení.',
      planNoirs:
        'Sloupec c k bílému králi, postup ...b5 a jezdec na c4 nebo d4. Než se začneš bránit, spočítej tempa.',
      piege: 'Neber pěšce b2 dámou bez propočtu: často se chytí a bílý má za pěšce útok.',
    },
    najdorf: {
      nom: 'Sicilská, najdorfská varianta',
      alias: 'najdorf, najdorfská varianta, najdorfskou variantu',
      idee: 'Nejdřív ze všeho tah a6: bere bílým figurám pole b5 a připravuje ...b5 a ...e5 bez ústupků.',
      structure:
        'Otevřené centrum, černí pěšci na d6 a e6 nebo e5 a trvalá díra na d5, na kterou bílý míří.',
      planBlancs: 'Se3, f3, Dd2, velká rošáda, pak g4 a h4. Nebo klasické Sg5, které útočí hned.',
      planNoirs:
        '...e5 nebo ...e6, ...b5 a protiútok po sloupci c. Pole d5 se brání figurami, ne pěšci.',
      piege:
        'Anglický útok je rychlý: když necháš g4 a h4 přijít a nic neuděláš, tvůj král po rošádě padne do deseti tahů.',
    },
    francaise: {
      nom: 'Francouzská obrana',
      alias: 'francouzská obrana, francouzskou obranu, francouzské obraně, francouzská',
      idee: 'Připravit ...d5 a dalším tahem udeřit na e4, se známou nevýhodou: střelec c8 zůstane dlouho zavřený.',
      structure:
        'Pěšcový řetěz e6-d5 proti e4-d4, po e5 často zablokovaný. Bílý má prostor na královském křídle, černý sloupec c a základnu d4 jako cíl.',
      planBlancs: 'e5 a zavření, pak útok na krále: f4, Jf3 a figury k h5 a g5.',
      planNoirs:
        'Udeřit na základnu řetězu tahem ...c5 a najít místo střelci c8: b7 po ...b6, nebo a6.',
      piege:
        'Po 2.d4 d5 3.Jc3 Jf6 4.e5 nenechávej jezdce na f6 bez pole: skončí na d7 a hra černého se dusí.',
    },
    'caro-kann': {
      nom: 'Caro-Kannova obrana',
      alias: 'caro-kannova obrana, caro-kannovu obranu, caro-kannově obraně, caro-kann, caro kann',
      idee: 'Francouzská bez své vady: ...d5 připravuje pěšec c6, ne e6, a střelec c8 si nechává diagonálu.',
      structure:
        'Černý pěšec d5 se často vymění za e4, struktura je zdravá a bez slabin. Koncovky jsou pro černého dobré.',
      planBlancs:
        'Postupová varianta znamená e5 a tah c4, výměnná exd5 a boj o prostor. V obou hraj rychle, ať se černý nestihne upevnit.',
      planNoirs:
        'Vyvést střelce c8 na f5 nebo g4 dřív než e6, čistě se vyvinout a mířit do koncovky.',
      piege:
        'Po 2.d4 d5 3.exd5 cxd5 4.Sd3 neodpovídej Sg4: střelce zažene f3 a právě získané tempo je pryč.',
    },
    scandinave: {
      nom: 'Skandinávská obrana',
      alias: 'skandinávská obrana, skandinávskou obranu, skandinávské obraně, skandinávská',
      idee: 'Hned vyměnit centrálního pěšce za cenu brzkého výpadu dámy, se kterým počítáš. Nejjednodušší obrana proti 1.e4.',
      structure: 'Bílý pěšec na d4, žádný černý pěšec v centru a aktivní černá dáma na a5 nebo d6.',
      planBlancs:
        'Jc3 a zisk tempa na dámě, pak d4, Jf3, Sc4 a rošáda: rychlejší vývin je celá výhoda.',
      planNoirs:
        'Dáma na a5 nebo d6, kde ji už nikdo nehoní, pak Jf6, c6, Sf5, e6 a rošáda. Plán je pokaždé stejný.',
      piege:
        'Dáma zpět na d8 po 3.Jc3 dává dvě tempa za nic. A když jde na a5, pozor na Sd2 a následné Jd5.',
    },
    pirc: {
      nom: 'Pircova obrana',
      alias: 'pircova obrana, pircovu obranu, pircově obraně, pirc',
      idee: 'Nechat bílého zabrat celé centrum a udeřit na něj ...e5 nebo ...c5, až bude příliš velké, aby šlo udržet.',
      structure:
        'Velké bílé centrum e4-d4, černý střelec na g7 na dlouhé diagonále a pevný černý král.',
      planBlancs:
        'f4 a rakouský útok, nebo klidné Se2 a 0-0. Jedinou povinností je udržet centrum.',
      planNoirs:
        'Sg7, 0-0, pak ...c5 nebo ...e5 podle toho, co zahrál bílý. Střelec g7 musí nakonec vidět na d4.',
      piege:
        'Když na centrum zapomeneš udeřit, bílý zahraje e5 a tvůj střelec g7 se až do konce dívá na vlastního jezdce.',
    },
    alekhine: {
      nom: 'Aljechinova obrana',
      alias: 'aljechinova obrana, aljechinovu obranu, aljechinově obraně, aljechin',
      idee: 'Vyprovokovat e5, aby bílý pěšec postoupil tam, kde se musí bránit, a pak ho obtěžovat tahem ...d6.',
      structure:
        'Hodně postouplí bílí pěšci, často e5 a d4 nebo i c4: spousta prostoru a stejně tolik bodů, které je třeba držet.',
      planBlancs:
        'Čtyři pěšci, e5, d4, c4, f4, jestli tě láká riziko; jinak Jf3, Se2 a klidná hra na prostor.',
      planNoirs: '...d6 a útok na e5, výměna a využití polí, která za sebou bílí pěšci nechali.',
      piege:
        'Černého jezdce na začátku třikrát za sebou zaženou: než ho vyšleš, dobře spočítej pole pro ústup.',
    },
    'gambit-dame': {
      nom: 'Dámský gambit',
      alias: 'dámský gambit, dámského gambitu',
      idee: 'Není to skutečný gambit: když černý vezme na c4, bílý získá pěšce zpět, kdy chce, tahem e3 nebo Da4.',
      structure: 'Napětí v centru mezi c4 a d5. Všechno závisí na tom, kdo vezme první a čím.',
      planBlancs:
        'Jc3, Jf3, Sg5, e3: vyvíjíš se, držíš napětí a menšinový útok na dámském křídle přijde později.',
      planNoirs: 'Držet d5 tahem e6 nebo c6, nebo vzít na c4 a vrátit centrum výměnou za vývin.',
      piege:
        'Sloní past: po Sg5 Jbd7 ztrácí braní Jxd5 figuru kvůli Jxd5 Sxd8 Sb4+. Neber „vázaného“ pěšce, který vázaný není.',
    },
    'gambit-dame-accepte': {
      nom: 'Přijatý dámský gambit',
      alias: 'přijatý dámský gambit, přijatého dámského gambitu',
      idee: 'Hned vrátit centrum, získat čas a rozestavět figury. Pěšce si černý neudrží a o to ani nejde.',
      structure:
        'Bílí pěšci e3-d4 proti černému někde na sloupci c; bílý má pohyblivé centrum, černý sloupec c.',
      planBlancs:
        'e3 nebo e4, vzít zpět na c4 a ve správnou chvíli postoupit d4-d5. Vzniklý izolovaný pěšec je zbraň, ne vada.',
      planNoirs: '...e6, ...c5 a ...Jc6 a útok na d4. Střelec c8 vyjde dřív, než ho zavřou.',
      piege:
        'Nesnaž se udržet pěšce c4 tahem ...b5: bílý zahraje a4 a struktura dámského křídla se zhroutí.',
    },
    slave: {
      nom: 'Slovanská obrana',
      alias: 'slovanská obrana, slovanskou obranu, slovanské obraně, slovanská',
      idee: 'Bránit d5 tahem c6, ne e6: střelec c8 si nechá cestu ven a v tom je celý rozdíl proti běžnému dámskému gambitu.',
      structure:
        'Velmi pevní pěšci na c6 a d5. Černý nemá slabiny, ale ani hru, dokud nezahraje ...dxc4 nebo ...e6.',
      planBlancs: 'Jf3, Jc3, e3, potom Sd3 a 0-0; pak se hledá e4 k otevření centra.',
      planNoirs:
        '...dxc4 a po něm ...Sf5 nebo ...b5, nebo pomalý plán ...e6, ...Jbd7 a později ...dxc4.',
      piege:
        'Past výměnné varianty: po 3…c6 4.cxd5 cxd5 je pozice zcela symetrická a bílému nic nedává. Měň takhle, jen když chceš remízu.',
    },
    londres: {
      nom: 'Londýnský systém',
      alias: 'londýnský systém, londýnského systému, londýnský',
      idee: 'Vyvést střelce dřív než e3, aby se nezavřel. Je to systém: stejných šest tahů, ať černý hraje cokoli.',
      structure:
        'Bílí pěšci na d4 a e3, černý na d5, zavřené centrum. Hraje se o pole e5 a na královském křídle.',
      planBlancs:
        'e3, Sd3, Jbd2, c3, pak Je5 a pomalý útok na černého krále. Nic se neučí nazpaměť, všemu je třeba rozumět.',
      planNoirs:
        'Bojovat o e5 tahy ...Jbd7 a ...c5, nebo vyměnit střelce f4 tahem ...Sd6. Bez toho střelce systém ztrácí zuby.',
      piege:
        'Nehraj Sd3, dokud střelec c8 nevyšel: černý odpoví Sf5 a vymění tvého nejlepšího útočníka.',
    },
    'nimzo-indienne': {
      nom: 'Nimcovičova indická obrana',
      alias:
        'nimcovičova indická obrana, nimcovičovu indickou obranu, nimcovičova indická, nimcovič',
      idee: 'Svázat jezdce na c3 a zabránit e4. Černý mění střelce za jezdce a získá kontrolu nad světlými poli.',
      structure:
        'Po ...Sxc3 má bílý často zdvojené pěšce na c: slabina proti dvojici střelců. Celá partie začíná touhle výměnou.',
      planBlancs:
        'a3 a vynucení výměny, nebo Dc2 a vyhnutí se jí. Pak e4 za každou cenu a dvojice střelců v otevřené pozici.',
      planNoirs: 'Co nejdéle bránit e4, zafixovat zdvojené pěšce na c a hrát ...c5, ...d6, ...Jc6.',
      piege:
        'Nedávej střelce z b4 zadarmo: když odejde, aniž vyprovokoval a3 nebo zdvojil pěšce, černý ztratil dvojici pro nic.',
    },
    'est-indienne': {
      nom: 'Královská indická obrana',
      alias:
        'královská indická obrana, královskou indickou obranu, královské indické obraně, královská indická',
      idee: 'Nechat bílému celé centrum, zarošovat za střelce g7 a pak to všechno vyhodit do vzduchu tahem ...e5.',
      structure:
        'Velké bílé centrum, pěšcový řetěz a bitva křídel: bílý na dámském, černý na královském.',
      planBlancs:
        'e4, Se2, 0-0, pak d5 a postup c5 na dámském křídle. Drž centrum a neboj se útoku černého předčasně.',
      planNoirs:
        '...e5, potom ...f5, ...g4 a pěšci na bílého krále. Nejostřejší zahájení proti 1.d4.',
      piege:
        'Když se centrum zavře tahem d5 a ...f5 ještě nepadlo, tvůj útok nemá střelivo: závod je prohraný ještě před startem.',
    },
    grunfeld: {
      nom: 'Grünfeldova obrana',
      alias: 'grünfeldova obrana, grünfeldovu obranu, grünfeldově obraně, grünfeld',
      idee: 'Udeřit na centrum ještě před rošádou. Černý centrum přenechá, aby na ně útočil figurami: vzorové hypermoderní zahájení.',
      structure:
        'Velké bílé pěšcové centrum c3-d4-e4 proti střelci g7 a pěšcům ...c5. Všechno závisí na tom, jak je to centrum pevné.',
      planBlancs: 'Postavit e4-d4-c3 a jít vpřed: když centrum vydrží, drtí. Se3, Jf3, Se2, 0-0.',
      planNoirs: '...Sg7, ...c5, ...Jc6 a tlak na d4. Celá partie se točí kolem střelce g7.',
      piege: 'Neber pěšce d4 dámou příliš brzy: bílý získá dvě tempa a tvůj král ještě nerošoval.',
    },
    catalane: {
      nom: 'Katalánské zahájení',
      alias: 'katalánské zahájení, katalánského zahájení, katalánská, katalánský',
      idee: 'Střelec na g2 hledí na d5 přes celou šachovnici. Pomalý tlak bez rizika, kterému se bez plánu čelí velmi těžko.',
      structure:
        'Bílý pěšec na d4, černý na d5, často vyměněný na c4, a otevřená dlouhá bílá diagonála.',
      planBlancs: 'Sg2, 0-0, Dc2 nebo Da4 a zisk c4 zpět, potom e4 nebo tlak po sloupci c a na d5.',
      planNoirs:
        'Držet c4 tahy ...b5 a ...Sb7, nebo pěšce vrátit a zahrát ...c5, aby se otevřela diagonála vlastnímu střelci.',
      piege: 'Vrátit pěšce c4 a nezískat za to ...c5 nechá černého dvacet tahů úplně bez hry.',
    },
    hollandaise: {
      nom: 'Holandská obrana',
      alias: 'holandská obrana, holandskou obranu, holandské obraně, holandská',
      idee: 'Hrát od prvního tahu na ...e5 a získat útok na královském křídle. Cena je známá: slábne pole e6 a diagonála ke králi.',
      structure:
        'Černí pěšci na f5 a e6 nebo g6, zavřené centrum a sloupec f, který slouží oběma stranám.',
      planBlancs: 'g3 a Sg2 k využití světlých polí, nebo Stauntonův gambit e4 a hned otevřít.',
      planNoirs:
        '...Jf6, ...e6, ...Se7, 0-0, pak ...De8 a ...e5. Postup e5 je celý smysl zahájení.',
      piege:
        'V prvních tazích pozor na Dh5+ a střelce na g5: díra na e6 a diagonála h5-e8 jsou vadou prvního tahu.',
    },
    anglaise: {
      nom: 'Anglická hra',
      alias: 'anglická hra, anglickou hru, anglické hře, anglická',
      idee: 'Obrácená sicilská s tempem navíc. Dostaneš d5 pod kontrolu a nezavážeš se ani jedním centrálním pěšcem.',
      structure:
        'Velmi proměnlivá: přechází skoro do všeho. To je její síla a důvod, proč se hraje jako systém, ne jako teorie.',
      planBlancs: 'Jc3, g3, Sg2, Jf3, 0-0, pak postup d4 nebo b4 podle toho, co černý postavil.',
      planNoirs:
        '...e5 pro symetrii, ...Jf6 a ...e6 k převedení do dámského gambitu, nebo ...c5 k boji na dámském křídle.',
      piege:
        'Nehraj d4 příliš brzy: převedení do dámského gambitu zruší smysl zahájení a pošle tě do teorie, které se vyhýbalo.',
    },
    reti: {
      nom: 'Rétiho hra',
      alias: 'rétiho hra, rétiho hru, rétiho zahájení, réti',
      idee: 'Útočit na pěšce d5 z dálky a nedat do centra ani jednoho pěšce. Centrum se bere figurami, ne pěšci.',
      structure: 'Na začátku žádný bílý pěšec v centru, střelec na g2 a trvalý tlak na d5 a c6.',
      planBlancs:
        'g3, Sg2, 0-0, b3 a Sb2: dva střelci na dlouhých diagonálách, pak d4 nebo e4, až pozice dozraje.',
      planNoirs:
        'Držet d5 tahy ...c6 a ...e6, nebo vzít na c4 a zahrát ...Sf5, aby střelec vyšel před zavřením.',
      piege:
        'Vzít na c4 a snažit se pěšce udržet stojí dámské křídlo: bílý zahraje a4 a černá struktura se rozpadne.',
    },
  },

  lecons: {
    bases: {
      title: 'Základy',
      description:
        'Šachovnice, šest druhů figur, tři zvláštní pravidla. Za hodinu zahraješ celou partii a nebudeš muset přemýšlet, jestli je tah povolený.',
      echiquier: {
        title: 'Šachovnice a její pole',
        summary: 'Šedesát čtyři polí a pro každé jméno. To je řeč téhle hry.',
        e1: {
          say: 'Tohle je šachovnice. Šedesát čtyři polí, osm sloupců a osm řad. Jedno pravidlo ze všeho nejdřív: pole vpravo dole musí být vždy světlé.',
        },
        e2: {
          say: 'Sloupce mají písmena od a do h, zleva. Řady mají čísla od 1 do 8, odspodu.',
        },
        e3: {
          say: 'Každé pole má tedy jméno: písmeno sloupce a pak číslo řady. Tady je e4, v srdci šachovnice.',
        },
        e4: {
          say: 'Tahle čtyři středová pole, d4, d5, e4, e5, jsou na šachovnici nejdůležitější. Figura v centru ovládá mnohem víc polí než figura v rohu. Zapamatuj si to: je to první pravidlo strategie.',
        },
        e5: {
          say: 'Tohle je výchozí postavení. Bílý dole, černý nahoře. Malý trik, jak se nikdy nesplést: dáma stojí na poli své barvy. Bílá dáma na světlém, černá na tmavém.',
        },
      },
      tour: {
        title: 'Věž',
        summary: 'Chodí rovně, jak daleko chce. Nejjednodušší, a přitom obávaná.',
        e1: {
          say: 'Věž chodí rovně: po svém sloupci nebo po své řadě. Jak daleko chce, dokud je cesta volná.',
        },
        e2: {
          say: 'Jsi na řadě. Přesuň věž na vrchol jejího sloupce, na d8.',
          instruction: 'Táhni věží na d8',
          hint: 'Vezmi věž a posuň ji nahoru až na d8.',
        },
        e3: {
          say: 'Věž nikdy nepřeskakuje figury. Tady jí stojí v cestě černý pěšec na g4: může dojít až na g4 a vzít ho, ale dál ne.',
        },
        e4: {
          say: 'Vezmi toho pěšce. Figuru vezmeš jednoduše tak, že na její místo postavíš svou.',
          instruction: 'Vezmi pěšce na g4',
          hint: 'Posuň věž z d4 na g4, na pěšce.',
        },
        e5: {
          say: 'Hotovo. Věž má cenu pěti pěšců: je to těžká a cenná figura. Velmi zesílí, když se v koncovce otevřou sloupce.',
        },
      },
      fou: {
        title: 'Střelec',
        summary: 'Běhá po diagonálách a celý život zůstane na polích jedné barvy.',
        e1: {
          say: 'Střelec chodí po diagonálách, jak daleko chce. Ani on nic nepřeskakuje.',
        },
        e2: {
          say: 'Dobře se podívej: tenhle střelec stojí na tmavém poli a všechna pole, kam může, jsou tmavá. Střelec nikdy nezmění barvu pole. Ani jednou za celou partii.',
        },
        e3: {
          say: 'Proto se mluví o dvojici střelců: s oběma pokryješ všechna pole šachovnice. S jediným ti polovina navždy uniká.',
        },
        e4: {
          say: 'Jsi na řadě. Vezmi černého pěšce na f6.',
          instruction: 'Vezmi pěšce na f6',
          hint: 'Jdi po diagonále nahoru doprava: d4, e5, f6.',
        },
        e5: {
          say: 'Střelec má cenu asi tří pěšců, stejně jako jezdec. V otevřené pozici, s málo pěšci v centru, bývá z těch dvou silnější.',
        },
      },
      dame: {
        title: 'Dáma',
        summary: 'Věž a střelec v jednom. Nejmocnější figura, a proto i nejzranitelnější.',
        e1: {
          say: 'Dáma spojuje věž a střelce: přímky i diagonály, jak daleko chce. Z centra ovládá dvacet sedm polí.',
        },
        e2: {
          say: 'Má cenu devíti pěšců. To je obrovské a právě v tom je potíž: může ji vzít kterákoli soupeřova figura a partie je hned prohraná. O dámu je třeba se starat.',
        },
        e3: {
          say: 'Tu černou věž na d8 nikdo nebrání a stojí na sloupci tvé dámy. Vezmi ji.',
          instruction: 'Vezmi věž na d8',
          hint: 'Dáma jde rovně nahoru po sloupci d.',
        },
        e4: {
          say: 'Velmi častá začátečnická chyba: vyvést dámu v prvních tazích. Honí ji pak levnější soupeřovy figury a ty ztrácíš čas její záchranou. Vyveď ji až později.',
        },
      },
      cavalier: {
        title: 'Jezdec',
        summary: 'Jediný, kdo skáče. Zpočátku mate, zkrocený je obávaný.',
        e1: {
          say: 'Jezdec chodí do písmene L: dvě pole jedním směrem, pak jedno do pravého úhlu. Z d4 se dostane na osm polí.',
        },
        e2: {
          say: 'Trik, jak se nikdy nesplést: jezdec vždy změní barvu pole. Z tmavého jde na světlé a naopak. Vždycky.',
        },
        e3: {
          say: 'A hlavně: je to jediná figura, která přeskakuje ostatní. Tady je jezdec úplně obklíčený, a přece může ven. Podívej.',
        },
        e4: {
          say: 'Jsi na řadě. Dostaň ho z té zdi: táhni jezdcem na c6, přes pěšce.',
          instruction: 'Táhni jezdcem na c6',
          hint: 'Dvě pole nahoru, jedno doleva. Jezdec přeskočí všechno.',
        },
        e5: {
          say: 'Jezdec má cenu tří pěšců. Výborný je v zavřených pozicích plných pěšců, kde se střelci a věže dusí.',
        },
      },
      pion: {
        title: 'Pěšec',
        summary: 'Chodí rovně, ale bere šikmo. A nikdy se nevrací.',
        e1: {
          say: 'Pěšec je nejpodivnější figura. Chodí o jedno pole rovně dopředu a nikdy zpátky. Pěšec, který postoupil, se nevrátí.',
        },
        e2: {
          say: 'Jedna výjimka: z výchozího pole může postoupit o dvě pole najednou. Jen jednou, svým prvním tahem.',
        },
        e3: {
          say: 'Postup pěšcem o dvě pole, na d4.',
          instruction: 'Táhni pěšcem na d4',
          hint: 'Vezmi pěšce a polož ho o dvě pole výš.',
        },
        e4: {
          say: 'Tohle zpočátku mate každého: pěšec chodí rovně, ale bere **šikmo**. Na tyhle dva černé pěšce dosáhne.',
        },
        e5: {
          say: 'Podívej: bílý pěšec na d2 může brát na c3 nebo na e3, ale nemůže vzít figuru, která stojí přímo před ním na d3. Ta mu prostě stojí v cestě.',
        },
        e6: {
          say: 'Vezmi jednoho z těch dvou pěšců.',
          instruction: 'Vezmi pěšce na diagonále',
          hint: 'Pěšec bere šikmo, jen o jedno pole.',
        },
        e7: {
          say: 'Pěšec má cenu jedna. Je to měrná jednotka celé hry. Ale pěšec, který dojde na konec šachovnice, se promění v dámu; k tomu se vrátíme za dvě lekce.',
        },
      },
      roi: {
        title: 'Král',
        summary: 'Táhne jen o jedno pole, ale celá hra se točí kolem něj.',
        e1: {
          say: 'Král chodí jen o jedno pole, zato všemi směry. Z centra má osm možných polí.',
        },
        e2: {
          say: 'Král se nikdy nebere. Když je napaden, říkáme, že je v šachu, a musí se to vyřešit. Jsou tři způsoby: táhnout králem, vzít útočníka, nebo postavit do cesty figuru.',
        },
        e3: {
          say: 'Když není ani jeden, je to mat: partie končí. To je jediný cíl celé hry.',
        },
        e4: {
          say: 'Poslední pravidlo: dva králové se nikdy nesmí dotýkat. Vždy mezi nimi musí být aspoň jedno pole, jinak by si dávali šach navzájem.',
        },
      },
      roque: {
        title: 'Rošáda',
        summary: 'Dvě figury v jednom tahu: jediný takový tah v celé hře.',
        e1: {
          say: 'Rošáda dá krále do bezpečí. Je to jediný tah, kdy se pohnou dvě figury zároveň: král a věž.',
        },
        e2: {
          say: 'Malá rošáda: král udělá dva kroky k věži a ta ho přeskočí a postaví se hned vedle. Podívej.',
        },
        e3: {
          say: 'Udělej malou rošádu. Vezmi krále a dej ho na g1: věž půjde za ním sama.',
          instruction: 'Udělej malou rošádu',
          hint: 'Vezmi krále na e1 a polož ho na g1.',
        },
        e4: {
          say: 'Výborně. Král je teď za třemi nedotčenými pěšci a věž vyšla z rohu. Dva problémy vyřešené jedním tahem.',
        },
        e5: {
          say: 'Rošáda má čtyři podmínky. Král nikdy netáhl. Daná věž nikdy netáhla. Pole mezi nimi jsou prázdná. A král není v šachu, nepřechází přes napadené pole a na napadeném poli neskončí.',
        },
        e6: {
          say: 'Existuje i velká rošáda: král jde na c1, věž z a1 na d1. Král je o něco méně chráněný, ale věž se zapojí dřív.',
        },
      },
      'regles-speciales': {
        title: 'Braní mimochodem a proměna',
        summary: 'Dvě pravidla, na která nikdo nepřijde sám.',
        e1: {
          say: 'Braní mimochodem. Černý pěšec právě postoupil o dvě pole najednou a prošel vedle tvého. Pravidlo říká, že ho smíš vzít, jako by postoupil jen o jedno.',
        },
        e2: {
          say: 'Tvůj pěšec z e5 tedy bere na d6 a černý pěšec zmizí z d5. Zkus to.',
          instruction: 'Vezmi mimochodem: táhni pěšcem na d6',
          hint: 'Polož pěšce z e5 na d6, hned za černého pěšce.',
        },
        e3: {
          say: 'Pozor: takhle se dá brát jen **okamžitě**. Zahraješ-li něco jiného, šance je navždy pryč.',
        },
        e4: {
          say: 'Teď proměna. Pěšec, který dojde na poslední řadu, se změní v něco jiného. Vybereš si: dámu, věž, střelce, nebo jezdce.',
        },
        e5: {
          say: 'Postup pěšcem na d8 a vezmi si dámu; tak se volí ve víc než devadesáti devíti procentech případů.',
          instruction: 'Proměň pěšce v dámu',
          hint: 'Postup pěšcem o jedno pole a pak v nabídce vyber dámu.',
        },
        e6: {
          say: 'Z pěšce v ceně jedna je figura v ceně devět. Proto na každém pěšci v koncovce tolik záleží: je to čekající dáma.',
        },
      },
      'echec-mat-pat': {
        title: 'Šach, mat a pat',
        summary: 'Jak se vyhrává a jak výhra uteče o vlásek.',
        e1: {
          say: 'Věž na sloupci soupeřova krále: to je šach. Černý král je napaden a musí reagovat.',
        },
        e2: {
          say: 'Dvěma věžemi se mat vynutí. Tohle je technika schodiště: ta na h7 už zavírá sedmou řadu, zbývá dát šach na poslední.',
        },
        e3: {
          say: 'Táhni věží na a8: dá šach na poslední řadě a druhá věž nepustí krále dolů.',
          instruction: 'Táhni věží na a8',
          hint: 'Věž z a1 jde na vrchol svého sloupce.',
        },
        e4: {
          say: 'Mat. Černý král je napaden, na sedmou řadu utéct nemůže, protože ji ovládá druhá věž, a nemá co vzít ani čím se zakrýt. Konec partie.',
        },
        e5: {
          say: 'A teď past, která naštve každého začátečníka: pat. Tady je na tahu černý. Jeho král **není** v šachu. Ale všechna pole kolem něj jsou pod kontrolou a jinou figuru nemá.',
        },
        e6: {
          say: 'Žádný povolený tah a žádný šach: to je pat a partie je remíza. Bílý měl celou dámu navíc a nevyhrál nic. Dobře si to pamatuj: když soupeři skoro nic nezbývá, vždycky mu nech jedno pole.',
        },
      },
      valeurs: {
        title: 'Jakou má která figura cenu',
        summary: 'Jednoduché měřítko, které ti při každé výměně řekne, jestli se ti vyplatí.',
        e1: {
          say: 'Obecné měřítko. Pěšec má cenu jedna. Jezdec a střelec tři. Věž pět. Dáma devět. Král cenu nemá: je nad tím vším a nikdy se nevyměňuje.',
        },
        e2: {
          say: 'K čemu to je? Aby se za vteřinu poznalo, jestli je výměna dobrá. Dát jezdce za věž je tři proti pěti: výborně. Říká se tomu získat kvalitu.',
        },
        e3: {
          say: 'Ale tahle čísla jsou jen začátek. Dobře postavený jezdec v centru má větší cenu než věž zaseknutá v rohu. A když můžeš dát mat, materiál přestane platit úplně.',
        },
        e4: {
          say: 'Příklad: bílý právě dal střelce, tři body, za jediného pěšce. Na první pohled nesmysl. Ale černý král je vytažený z úkrytu a útok, který přijde, má cenu mnohem větší než tři body.',
        },
        e5: {
          say: 'V tom je celá krása hry: materiál je kompas, ne zákon. Naučíš se, kdy se jím řídit a kdy ho porušit.',
        },
      },
    },
    mats: {
      title: 'Umět dát mat',
      description:
        'Získat dámu je k ničemu, když neumíš partii dokončit. Pět technik, které ji ukončí, od poslední řady po dva střelce.',
      'mat-couloir': {
        title: 'Mat na poslední řadě',
        summary: 'Nejčastější mat ze všech. A nejsnáz se do něj spadne.',
        e1: {
          say: 'Podívej se na černého krále. Udělal rošádu, je pěkně schovaný… jen mu vlastní pěšci zavírají všechny východy. Je zamčený na poslední řadě.',
        },
        e2: {
          say: 'Věž, která se na té řadě objeví, dá okamžitě mat. Do toho.',
          instruction: 'Najdi mat jedním tahem',
          hint: 'Věž jde na vrchol svého sloupce.',
        },
        e3: {
          say: 'Mat. Nahoru král nemůže, už tam je, a dolů také ne, pole mu zabírají pěšci. Říká se tomu mat na poslední řadě.',
        },
        e4: {
          say: 'Lék stojí jeden tah: postrčit pěšce a udělat okénko. Tady černý zahrál h6 a jeho král může vyklouznout na h7.',
        },
        e5: {
          say: 'Zvykni si na to, jakmile věže opustí poslední řadu: dej králi vzduch. Zachrání ti to partie, které už máš vyhrané.',
        },
      },
      'mat-escalier': {
        title: 'Schodišťový mat',
        summary: 'Dvě věže, žádné počítání: technika se opakuje až do matu.',
        e1: {
          say: 'Dvě věže stačí na mat osamělému králi, dokonce i bez pomoci toho tvého. Princip: jedna věž krále zatlačuje, druhá mu brání v návratu.',
        },
        e2: {
          say: 'Začni šachem věží z a2, na sedmé řadě. Černý král bude muset nahoru.',
          instruction: 'Táhni věží na a7',
          hint: 'Věž z a2 jde nahoru na a7.',
        },
        e3: {
          say: 'Černému králi nezbývá než osmá řada. Věž na a7 mu teď zakazuje sejít zpátky.',
        },
        e4: {
          say: 'Teď přijde druhá věž a dá šach na osmé řadě. Je to mat.',
          instruction: 'Táhni věží na b8',
          hint: 'Věž z b1 jde až úplně nahoru.',
        },
        e5: {
          say: 'To je schodiště: věže střídavě stoupají o schod, král ustupuje a skončí v pasti. Žádné počítání, jen metoda. Když se král přiblíží k jedné z věží, pošli ji na opačný konec řady.',
        },
      },
      'mat-tour-roi': {
        title: 'Mat králem a věží',
        summary: 'Nejčastější koncovka. Věž sama nikdy nematuje: všechno je na králi.',
        e1: {
          say: 'Král a věž proti samotnému králi. Věž sama mat nikdy nedá: zkoušej to, jak chceš, vždycky bude chybět jedno pole. Práci dělá tvůj král, věž dá jen poslední ránu.',
        },
        e2: {
          say: 'Metoda má tři fáze. Věž odřízne řadu, aby černý král nemohl dolů. Tvůj král k ní dojde. A když stojí králové proti sobě, věž dá mat.',
        },
        e3: {
          say: 'Tohle je pozice, kterou je třeba poznat, a stačí si pamatovat jen ji. Králové stojí proti sobě, dělí je jedno pole. Tvůj král sám zakazuje tři pole před sebou: d7, e7 a f7. Černému zbývají jen d8 a f8 na jeho řadě.',
        },
        e4: {
          say: 'A věž zabere celou řadu jedním tahem. Do toho.',
          instruction: 'Najdi mat jedním tahem',
          hint: 'Věž jde na vrchol sloupce, co nejdál od černého krále.',
        },
        e5: {
          say: 'Mat. Věž drží d8, e8 a f8, tvůj král drží d7, e7 a f7. Šest polí na dva a ani jedno navíc není potřeba.',
        },
        e6: {
          say: 'První chyba, a zdaleka nejčastější: šach příliš brzy. Tady králové nestojí proti sobě, jsou posunutí. Věž na h8 by šach dala, ale černý král uteče na c7 a začíná se znovu.',
        },
        e7: {
          say: 'Ten šach tedy nedávej. Nejdřív doveď na místo krále, pak dej mat. Šach, který není mat, v téhle koncovce nic nepřinese: jen vrátí soupeřovu králi svobodu.',
        },
        e8: {
          say: 'Druhá chyba stojí celou partii: postavit věž těsně vedle krále. Podívej. Černý král není v šachu a nemá tah. To je pat. Remíza s celou věží navíc.',
        },
        e9: {
          say: 'Odtud pravidlo: věž matuje z druhého konce šachovnice, nikdy vedle krále. Zdálky na ni nikdo nedosáhne a drží celou řadu. Zblízka ji král sní, nebo je z toho remíza.',
        },
      },
      'mat-dame-roi': {
        title: 'Mat dámou',
        summary: 'Nejčastější koncovka po proměně. Je třeba ji umět dokonale.',
        e1: {
          say: 'Král a dáma proti samotnému králi. Metoda: dámou zmenšuješ klec kolem soupeřova krále a pak přivedeš svého, aby zasadil poslední ránu.',
        },
        e2: {
          say: 'Trik, jak najít správné pole, má trochu zavádějící jméno: **skok jezdce**. Žádný jezdec tu není: jde o **tvar tahu**, o písmeno L. Osm vyznačených polí leží na skok jezdce od černého krále. Dáma na jednom z nich mu vezme skoro všechno, ale nikdy ho nezavře úplně: tím se vyhneš patu.',
        },
        e3: {
          say: 'Z těch osmi polí dosáhne tvá dáma z d1 jen na čtyři: d3, f3, g4 a d7. Vyber **d3**, dvě pole přímo před ní.',
          instruction: 'Táhni dámou na d3',
          hint: 'Dáma postoupí o dvě pole po svém sloupci: z d1 na d3.',
        },
        e4: {
          say: 'Podívej se na výsledek: černý král měl osm polí a má už jen tři: e6, f6 a f4. A není v šachu, takže žádný pat. Opakuj to pokaždé, když táhne, a klec se zavře sama.',
        },
        e5: {
          say: 'Pozor na past: tady dáma na f2 stojí těsně u černého krále, jenže na tahu je černý a nemá žádný tah. Pat. Remíza. Celá dáma navíc a žádný bod.',
        },
        e6: {
          say: 'Zlaté pravidlo: nikdy nestav dámu vedle soupeřova krále, pokud ji nekryje tvůj král. Nejdřív ho přiveď, mat až potom.',
        },
      },
      'mat-deux-fous': {
        title: 'Mat dvěma střelci',
        summary: 'Dva střelci vedle sebe tvoří zeď, kterou žádný král neprojde. Jen ji vidět.',
        e1: {
          say: 'Dva střelci dají mat samotnému králi a jsou jediná dvojice lehkých figur, které se to podaří vždycky. Princip: každý vidí pole jedné barvy, ale spolu vidí všechno.',
        },
        e2: {
          say: 'Mat přijde jen v rohu nebo těsně u kraje. Tady už černý král stojí na h8 a tvůj na g6 mu zakazuje g7 a h7. Zbývá mu jedno pole: g8.',
        },
        e3: {
          say: 'A to pole už hlídá tvůj střelec na c4 z konce své diagonály. Černý král je tedy zavřený, aniž by byl v šachu. Chybí jen šach.',
        },
        e4: {
          say: 'Tvému druhému střelci, tomu na tmavých polích, stačí postavit se na dlouhou diagonálu a dosáhne na h8.',
          instruction: 'Táhni střelcem na c3',
          hint: 'Střelec z d2 jde po diagonále o jedno pole, na c3.',
        },
        e5: {
          say: 'Mat. Tady je ta zeď: jeden střelec dává šach po diagonále, druhý kryje únikové pole na sousední a tvůj král drží zbylá dvě. Všechny tři figury jsou nezbytné.',
        },
        e6: {
          say: 'Technika v jedné větě: postav střelce vedle sebe, vytvoří hráz, kterou král nepřekročí, a tu hráz posouvej ke kraji se svým králem za ní. Nikdy střelce nerozděluj: v tom je celé tajemství.',
        },
      },
      'mat-etouffe': {
        title: 'Dušený mat',
        summary:
          'Jezdec dá mat králi, kterého zavřely vlastní figury. Nejkrásnější mat v celé hře.',
        e1: {
          say: 'Podívej se na černého krále. Udělal rošádu, je v bezpečí a je zavřený: svou vlastní věží na g8 a svými vlastními pěšci na g7 a h7. Nemá jediné volné pole.',
        },
        e2: {
          say: 'Proti takovému králi platí jen jezdec. Věž nebo dámu lze vzít nebo zastavit figurou, která se postaví do cesty. Jezdce ne: skáče a jeho šach se nikdy zakrýt nedá.',
        },
        e3: {
          say: 'Jezdec skočí na f7. Odtud dosáhne na h8 a nic ho nemůže vzít ani se postavit do cesty.',
          instruction: 'Táhni jezdcem na f7',
          hint: 'Jezdec z g5 udělá L na f7.',
        },
        e4: {
          say: 'Mat jediným jezdcem. Tomu se říká dušený mat: král zahyne udušený vlastními obránci.',
        },
        e5: {
          say: 'Teď slavná verze, a jedna věc v ní chybí. Pěšci krále pořád zavírají, ale věž stojí na f8: pole g8 je volné. Jezdec na f7 by dal jen šach.',
        },
        e6: {
          say: 'Je tedy třeba ucpat g8 a jediná figura, která se tam dostane, je tvá dáma. Tam ji obětujeme.',
        },
        e7: {
          say: 'Dáma jde na g8 a nechá se vzít. Není ztracená zbytečně: tvůj jezdec na h6 hlídá g8, takže král ji sníst nemůže. Může jen věž.',
          instruction: 'Táhni dámou na g8',
          hint: 'Dáma z b3 běží po diagonále až na g8.',
        },
        e8: {
          say: 'Věž musela brát: byl to její jediný povolený tah. A tím si stoupla přesně na pole, kudy mohl její král uniknout.',
        },
        e9: {
          say: 'Klec se zavřela a zavřel ji sám černý. Dokonči to.',
          instruction: 'Najdi mat',
          hint: 'Jezdec z h6 skočí na f7.',
        },
        e10: {
          say: 'Dáma za mat. Říká se tomu Philidorův odkaz a je to nejstarší zaznamenaná kombinace. Reflex, který se vyplatí: jakmile soupeřův král po rošádě nemá okénko, hledej jezdce.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Maty v zahájení',
      description:
        'Maty, které padnou v prvních deseti tazích. Každý s variantami: cesta k matu, odpovědi, které ho vyvrátí, a cena, kterou zaplatíš za marný pokus.',
      'mat-imbecile': {
        title: 'Bláznův mat',
        summary: 'Dva tahy. Nejrychlejší mat ze všech a ten, kterému se musíš umět vyhnout.',
        opening: 'Barnesovo zahájení',
        risk: 'Nic',
        theme: 'Diagonála e1-h4',
        caution:
          'Nikdo ti ho nedaruje: chce to dva nesmyslné tahy po sobě. Tahle lekce je o tom, jak ho nikdy nedostat, ne jak ho zkoušet.',
        e1: {
          say: 'Nejrychlejší mat ve hře trvá dva tahy. Nejspíš ho nikdy nedáš, protože soupeř musí spolupracovat, ale naučí tě nejnebezpečnější diagonálu na šachovnici.',
        },
        e2: {
          say: 'Bílý táhl pěšcem f. Podívej se, co tím otevřel: diagonálu, která začíná na h4 a vede rovnou k jeho králi přes g3 a f2.',
        },
        e3: {
          say: 'Hraješ černými. Odpověz e5, úplně normálním tahem: obsadí centrum a uvolní tvé dámě tutéž diagonálu.',
          instruction: 'Táhni pěšcem na e5',
          hint: 'Pěšec z e7 postoupí o dvě pole.',
        },
        e4: {
          say: 'A bílý táhne pěšcem g. To je druhý osudný tah: g3 už nikdo nekryje, f2 je prázdné a diagonála je dokořán od h4 až k bílému králi.',
        },
        e5: {
          say: 'Jsi na řadě. Dámě stačí sjet po diagonále.',
          instruction: 'Najdi mat',
          hint: 'Dáma z d8 jede po diagonále: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Mat ve dvou tazích. Bílý král je napaden a nezmůže nic: f2 je jediné volné pole kolem něj a to hlídá tvá dáma. Na g3 ani f2 se nic nepostaví a na dámu nic nedosáhne.',
        },
        e7: {
          say: 'Varianty na tom nic nemění. f3 a g4, f4 a g4, nebo g4 a f3: mat je stejný. Nejde o pořadí tahů, ale o výsledek: oba pěšci f i g jsou pryč a na diagonále krále nikdo nezbyl.',
        },
        e8: {
          say: 'Teď otoč šachovnici, protože právě tady se lekce vyplatí. Hraješ bílými a černý právě zahrál f6 a pak g5. Udělal přesně stejnou chybu, jen o tah později.',
        },
        e9: {
          say: 'Potrestej ho.',
          instruction: 'Najdi mat',
          hint: 'Dáma z d1 jede po diagonále na h5.',
        },
        e10: {
          say: 'To je skutečné poučení a vejde se do jedné věty: nikdy netáhni pěšci f a g zároveň před rošádou. Hlídají tvého krále a hlídají ho buď oba, nebo vůbec.',
        },
      },
      'mat-berger': {
        title: 'Ševcovský mat',
        summary: 'Čtyři tahy a je po partii. Znát ho se vyplatí hlavně kvůli obraně před ním.',
        opening: 'Parhamův útok',
        risk: 'Tvá dáma vyjde příliš brzy',
        theme: 'Mat na f7',
        caution:
          'Vyvést dámu ve druhém tahu je principiální chyba. Proti tomu, kdo zná obranu, ztrácíš tempa, zatímco ti dámu honí, a hraješ horší pozici.',
        e1: {
          say: 'Na samém začátku partie je jedno pole slabší než všechna ostatní: f7. Podívej se, kdo ho kryje. Nikdo, jen král sám.',
        },
        e2: {
          say: 'Střelec vyjde na c4. Odtud se dívá po diagonále na f7 přes celou šachovnici.',
          instruction: 'Táhni střelcem na c4',
          hint: 'Střelec z f1 vyjde po diagonále: e2, d3, c4.',
        },
        e3: {
          say: 'Černý vyvinul jezdce, ale f7 jím nekryje. Přiveď dámu na h5: míří na f7 také. Dva útočníci proti jedinému obránci.',
          instruction: 'Táhni dámou na h5',
          hint: 'Dáma z d1 jede po diagonále na h5.',
        },
        e4: {
          say: 'Černý vyvádí druhého jezdce. Tah vypadá přirozeně: vyvíjí figuru a napadá tvou dámu. A v příštím tahu prohraje partii.',
        },
        e5: {
          say: 'Jsi na řadě. Dáma bere na f7 a střelec ji kryje.',
          instruction: 'Najdi mat',
          hint: 'Dáma z h5 vezme pěšce f7.',
        },
        e6: {
          say: 'Mat. Král dámu vzít nemůže, kryje ji střelec z c4. A utéct také ne: dáma mu zakazuje e7 a d7 a d8 a f8 zabírají jeho vlastní figury.',
        },
        e7: {
          say: 'První varianta, a to je hlavní obrana. Místo jezdcem táhne černý pěšcem na g6. Jedním tahem zažene dámu a zavře jí diagonálu. Žádný mat už není.',
        },
        e8: {
          say: 'Druhá obrana, stejně dobrá: černá dáma na e7. Kryje f7 podruhé a dva útočníci proti dvěma obráncům nezmůžou nic.',
        },
        e9: {
          say: 'Třetí varianta, a ta trestá. Když černý hned vyvedl jezdce na f6, za žádnou cenu netáhni dámou na h5: ten jezdec h5 hlídá a prostě by ji snědl.',
        },
        e10: {
          say: 'A tohle tě čeká, jakmile obrana přijde. Dáma musela ustoupit na f3 a ztratila dva tahy, černý vyvinul dva jezdce a zahrál g6. Jsi o tři tempa pozadu a dáma překáží vlastnímu jezdci.',
        },
        e11: {
          say: 'Pamatuj si tedy obě strany. Když dáma míří na tvé pole f7, odpověz g6 nebo kryj dámou na e7. A na tenhle mat nespoléhej: jakmile ho soupeř zná, je to jen dáma venku moc brzy a celou partii s ní utíkáš.',
        },
      },
      'mat-shilling': {
        title: 'Šilinková past',
        summary: 'Černý nabízí pěšce. Kdo ho vezme, dostane do sedmi tahů mat od vlastních figur.',
        opening: 'Italská hra',
        risk: 'Pěšec',
        theme: 'Dušený mat',
        caution:
          'Tah Jd4 je objektivně pochybný. Když bílý zahraje Jxd4 místo braní na e5, máš o pěšce méně za nic.',
        e1: {
          say: 'Italská hra, nejhranější ze všech. Hraješ černými. Tahle past mívala v londýnských šachových kavárnách cenu šilinku: ta mince se na partii vsadila a vyhrála.',
        },
        e2: {
          say: 'Táhni jezdcem na d4. Vypadá ztraceně uprostřed ničeho a v tom je celá návnada: útočí na jezdce f3 a nechává tvého pěšce e5 nekrytého.',
          instruction: 'Táhni jezdcem na d4',
          hint: 'Jezdec z c6 udělá L na d4.',
        },
        e3: {
          say: 'A bílý pěšce vezme. Je to přirozený tah: pěšec je zadarmo a jezdec byl stejně napadený. Je to taky tah, který prohrává.',
        },
        e4: {
          say: 'Tvá dáma vyjde na g5. Útočí zároveň na jezdce e5 a na pěšce g2 a bílý oba neubrání.',
          instruction: 'Táhni dámou na g5',
          hint: 'Dáma z d8 jede po diagonále: e7, f6, g5.',
        },
        e5: {
          say: 'Bílý hledá komplikace: jeho jezdec bere na f7 a jedním tahem napadá dámu i věž. Nezachraňuj ani jednu.',
        },
        e6: {
          say: 'Vezmi dámou pěšce g2. Teď hrozí věži na h1 a stojí v bílém táboře.',
          instruction: 'Vezmi pěšce na g2',
          hint: 'Dáma z g5 sjede po sloupci až na g2.',
        },
        e7: {
          say: 'Bílý staví věž na f1, kde ji kryje král. Dobře se podívej, které pole právě ucpal: f1. Jeho král ho potřeboval.',
        },
        e8: {
          say: 'Vezmi pěšce e4 se šachem. Dáma se ocitne na sloupci bílého krále.',
          instruction: 'Vezmi pěšce na e4',
          hint: 'Dáma z g2 bere po diagonále: f3, e4.',
        },
        e9: {
          say: 'Bílý se zakryje střelcem na e2. A ten střelec je ve vazbě: stojí mezi tvou dámou a jeho králem a do konce partie se nepohne.',
        },
        e10: {
          say: 'Tvůj jezdec na d4, kterého všichni měli za hrubku, skočí na f3.',
          instruction: 'Táhni jezdcem na f3',
          hint: 'Jezdec z d4 udělá L na f3.',
        },
        e11: {
          say: 'Mat. Spočítej pole kolem bílého krále: d1 dáma, d2 pěšec, e2 střelec, f1 věž, f2 pěšec. Všechno obsazené vlastními. A tvého jezdce nikdo nevezme: střelec na e2 je ve vazbě a věž na f1 zavírá vlastní pěšec.',
        },
        e12: {
          say: 'Je to stejný obraz jako dušený mat, jen z druhé strany: král zahubený vlastními obránci a jezdec. Odteď ho poznáš v obou směrech.',
        },
        e13: {
          say: 'A varianta, která past odmítne, ta, kterou je dobré znát z druhé strany: vzít jezdce místo pěšce. Bílý vymění na d4, není dáma na g5, není mat a líp stojí bílý.',
        },
        e14: {
          say: 'Dvě pravidla na cestu. Když ti někdo v zahájení nabízí pěšce, zeptej se proč, než ho vezmeš. A když už v pasti jsi, vrať materiál hned, střelcem na f7 se šachem, a nehoň soupeřovu dámu.',
        },
      },
      'mat-legal': {
        title: 'Légalův mat',
        summary: 'Figura ve vazbě může táhnout. Kdo na to zapomene, prohraje do sedmi tahů.',
        opening: 'Philidorova obrana',
        risk: 'Tvá dáma',
        theme: 'Dušený mat',
        caution:
          'Dámu opravdu dáváš. Když černý odmítne a ustoupí střelcem, byla to oběť pro nic. Než zahraješ Jxe5, zkontroluj, že všechny matující figury jsou na místě.',
        e1: {
          say: 'Černý střelec na g4 míří na tvého jezdce f3 a za ním stojí tvá dáma na d1. Jezdec je tedy ve vazbě: když táhne, přijdeš o dámu.',
        },
        e2: {
          say: 'Jenže tahle vazba není absolutní. Vzadu nestojí král, ale dáma, takže jezdec má plné právo odejít. Otázka je jen, jestli to stojí za devět bodů.',
        },
        e3: {
          say: 'Jezdec ve vazbě bere pěšce e5. Zároveň útočí na jezdce c6 a otevírá tvému střelci diagonálu na f7.',
          instruction: 'Vezmi jezdcem pěšce na e5',
          hint: 'Jezdec z f3 skočí na pěšce e5.',
        },
        e4: {
          say: 'Černý vzal dámu. O devět bodů víc a partie prohraná ve dvou tazích. V tom je celá past: chamtivý tah je ten prohrávající.',
        },
        e5: {
          say: 'Střelec se obětuje na f7. Král ho vzít nemůže, pole kryje tvůj jezdec z e5.',
          instruction: 'Vezmi střelcem pěšce na f7',
          hint: 'Střelec z c4 vezme pěšce f7.',
        },
        e6: {
          say: 'Černý král měl jediný povolený tah. Jde na e7, doprostřed vlastních figur, a tam je zavřený.',
        },
        e7: {
          say: 'Přichází třetí útočník. Jezdec z c3 se postaví na d5 a nikdo ho nevyžene.',
          instruction: 'Táhni jezdcem na d5',
          hint: 'Jezdec z c3 udělá L na d5.',
        },
        e8: {
          say: 'Mat střelcem a dvěma jezdci proti dámě. Černého krále svírají vlastní: dáma zabírá d8, střelec f8 a všechno ostatní drží tvé tři figury.',
        },
        e9: {
          say: 'A varianta, která zachrání všechno, jediná: vzít zpátky jezdce místo dámy. Černý vrátí figuru, krále si uchrání a partie pokračuje zhruba vyrovnaně. Stačilo odmítnout dárek.',
        },
        e10: {
          say: 'Dvě věci si odnes. Když je soupeřova figura ve vazbě před něčím jiným než králem, může táhnout: vždy zkontroluj, čím při odchodu hrozí. A když ti v zahájení někdo nabízí dámu, spočítej figury, které se dívají na tvého krále, než ji vezmeš.',
        },
      },
    },
    pieges: {
      title: 'Pasti klást a vyhýbat se jim',
      description:
        'Čtrnáct pastí v zahájení z obou stran: nejdřív past nastražíš a dovedeš k výhře, pak ji uvidíš přicházet a vyhneš se jí. Každá žije v zahájení, které se opravdu hraje, a každé vysvětlení řekne, co tě stojí, když soupeř neskočí.',
      'piege-fegatello': {
        title: 'Fegatello',
        summary:
          'Dvě figury na f7, obětovaný jezdec a černý král venku v sedmém tahu. A pak jediný tah, který to všechno vyvrátí.',
        opening: 'Italská hra, obrana dvou jezdců',
        risk: 'Jezdec',
        theme: 'Vytažený král',
        caution:
          'Dáváš figuru za útok, ne za materiál. Zná-li černý obranu Ja5, máš prostě o figuru méně a nic za to.',
        e1: {
          say: 'Fegatello, italsky „játra“. Bílý obětuje jezdce na f7, aby vytáhl černého krále. Začneme tím, jak ji nastražit.',
        },
        e2: {
          say: 'Královský pěšec jako obvykle.',
          instruction: 'Zahraj e4',
        },
        e3: {
          say: 'Jezdec f3, útok na e5.',
          instruction: 'Táhni jezdcem na f3',
        },
        e4: {
          say: 'A střelec na c4. Dobře se podívej na jeho diagonálu: končí na f7.',
          instruction: 'Táhni střelcem na c4',
        },
        e5: {
          say: 'Černý vyvíjí jezdce a f7 si nevšímá. Hrát se to dá, ale je třeba vědět, co přijde.',
        },
        e6: {
          say: 'Jezdec g5. Teď útočí na f7 dvě figury a kryje ho jen král.',
          instruction: 'Táhni jezdcem na g5',
        },
        e7: {
          say: 'Černý přechází do protiútoku v centru. Vezmi pěšce.',
          instruction: 'Vezmi na d5 pěšcem e',
        },
        e8: {
          say: 'To je ta chyba. Braní zpět na d5 jezdcem nechá f7 bez dostatečné obrany. Celá past stojí na tomhle jediném tahu.',
        },
        e9: {
          say: 'Jezdec bere f7. Dáváš figuru a víš proč.',
          instruction: 'Vezmi na f7 jezdcem',
        },
        e10: {
          say: 'Dáma f3. Šach a zároveň útok na vázaného jezdce d5.',
          instruction: 'Táhni dámou na f3',
        },
        e11: {
          say: 'Černý král je v osmém tahu uprostřed šachovnice, jezdec d5 je dvakrát napadený a bílý má pořád co vyvíjet. Za figuru je to víc než dost.',
        },
        e12: {
          say: 'Teď si vyměníme strany. Hraješ černými a tomu všemu se musíš vyhnout.',
        },
        e13: {
          say: 'Odpověz v centru.',
          instruction: 'Zahraj e5',
        },
        e14: {
          say: 'Kryj svého pěšce.',
          instruction: 'Táhni jezdcem na c6',
        },
        e15: {
          say: 'Vyviň královského jezdce.',
          instruction: 'Táhni jezdcem na f6',
        },
        e16: {
          say: 'Jezdec přišel na g5. Jediná odpověď je úder v centru.',
          instruction: 'Zahraj d5',
          hint: 'Pěšec d7 postoupí o dvě pole a cestou napadne střelce c4.',
        },
        e17: {
          say: 'A tady je tah, který celou past vyvrací: jezdec a5. Útočí na střelce c4, místo aby bral zpět na d5.',
          instruction: 'Táhni jezdcem z c6 na a5',
          hint: 'Neber pěšce zpět: přesně na to bílý čeká. Napadni střelce.',
        },
        e18: {
          say: 'Střelec musí utéct, na f7 už útočí jen jedna figura a černý v nejhorším vrátí pěšce d5. Jeden tah a Fegatello neexistuje.',
        },
      },
      'piege-elephant': {
        title: 'Sloní past',
        summary:
          'Pěšec, který vypadá, že padne sám, a dáma daná za získanou figuru. Nejvýnosnější past dámského gambitu.',
        opening: 'Odmítnutý dámský gambit',
        risk: 'Nic',
        theme: 'Přetížený obránce',
        caution:
          'Nic nevyvoláváš: čekáš na braní na d5, ke kterému bílý nemá důvod. Tuhle past využíváš, nekladeš ji.',
        e1: {
          say: 'Do téhle pasti se častěji padá, než že se klade. Hraješ černými a necháš bílého vzít pěšce, kterého vzít nemůže.',
        },
        e2: {
          say: 'Odpověz symetricky.',
          instruction: 'Zahraj d5',
        },
        e3: {
          say: 'Dámský gambit. Podepři pěšce d5 pěšcem e.',
          instruction: 'Zahraj e6',
        },
        e4: {
          say: 'Vyviň královského jezdce.',
          instruction: 'Táhni jezdcem na f6',
        },
        e5: {
          say: 'Střelec váže tvého jezdce f6 k dámě. A právě téhle vazbě bílý uvěří.',
        },
        e6: {
          say: 'Jezdec z b8 na d7. Přidá obránce f6 a nastraží past.',
          instruction: 'Táhni jezdcem z b8 na d7',
          hint: 'Jezdec z b8 jde na d7, nikam jinam.',
        },
        e7: {
          say: 'Vezmi zpět pěšcem e.',
          instruction: 'Vezmi na d5 pěšcem e6',
        },
        e8: {
          say: 'A je to tady. Bílý bere na d5, protože tvůj jezdec f6 je ve vazbě. Jenže doopravdy vázaný není: to, co stojí za ním, má menší cenu než to, co získáš.',
        },
        e9: {
          say: 'Vezmi jezdce svým jezdcem z f6. Ano, přijdeš o dámu.',
          instruction: 'Vezmi na d5 jezdcem f6',
          hint: 'Jezdec ve vazbě přesto táhne. Udělej to.',
        },
        e10: {
          say: 'A teď tah, o kterém celá past je: střelec b4, šach.',
          instruction: 'Táhni střelcem z f8 na b4',
        },
        e11: {
          say: 'Bílý se musí zakrýt dámou. Vezmi ji.',
          instruction: 'Vezmi dámu na d2',
        },
        e12: {
          say: 'A získáš zpět střelce, který se usadil na tvém poli d8.',
          instruction: 'Vezmi na d8 králem',
        },
        e13: {
          say: 'Spočítej to: dáváš dámu a střelce, získáváš dámu, jezdce a střelce. Figura navíc a partie vyhraná. Obecné poučení: vazba k dámě tah nezakazuje, žádá si výpočet.',
        },
      },
      'piege-kieninger': {
        title: 'Kieningerova past',
        summary:
          'Dušený mat v osmém tahu uprostřed zahájení, protože pěšec vzatý na kraji otevře sloupec, na který se nikdo nedíval.',
        opening: 'Budapešťský gambit',
        risk: 'Pěšec',
        theme: 'Dušený mat',
        caution:
          'Budapešťský dává pěšce ve druhém tahu a ne vždy ho získá zpět. Proti správné obraně hraješ o něco horší pozici.',
        e1: {
          say: 'Budapešťský gambit a nejhezčí mat v zahájení. Hraješ černými.',
        },
        e2: {
          say: 'Nejdřív jezdec na f6.',
          instruction: 'Táhni jezdcem na f6',
        },
        e3: {
          say: 'A teď gambit: e5. Nabízíš pěšce, aby figury ožily.',
          instruction: 'Zahraj e5',
        },
        e4: {
          say: 'Jezdec g4. Vrací se pro pěšce e5.',
          instruction: 'Táhni jezdcem z f6 na g4',
        },
        e5: {
          say: 'Bílý pěšce kryje. Přiveď druhého útočníka.',
          instruction: 'Táhni jezdcem na c6',
        },
        e6: {
          say: 'Střelec b4, šach. Není to prázdný tah: donutí bílého zakrýt se jezdcem z b1.',
          instruction: 'Táhni střelcem na b4',
        },
        e7: {
          say: 'Dáma e7. Postaví se na sloupec e. Zapamatuj si ho, celý mat je tam.',
          instruction: 'Táhni dámou na e7',
        },
        e8: {
          say: 'Bílý napadá střelce tahem a3. Přirozený tah, a je to chyba: řeší kraj, když má krále pořád v centru.',
        },
        e9: {
          say: 'Střelce si nevšímej. Vezmi zpět pěšce e5 jezdcem z g4.',
          instruction: 'Vezmi na e5 jezdcem g4',
          hint: 'Bere jezdec z g4, ne ten na c6.',
        },
        e10: {
          say: 'Bílý bere střelce. A teď: jezdec d3. Mat.',
          instruction: 'Táhni jezdcem z e5 na d3',
          hint: 'Jezdec z e5 skočí na d3. Než zapochybuješ, podívej se na sloupec e.',
        },
        e11: {
          say: 'Dušený mat. Král nemá pole: obklopují ho vlastní dáma, střelec a jezdec. A pěšec e2 jezdce vzít nemůže, protože tím by otevřel sloupec tvé dámě na e7.',
        },
      },
      'piege-lasker': {
        title: 'Laskerova past',
        summary:
          'Jediná past v zahájení, kde proměna v dámu prohrává a proměna v jezdce vyhrává. Slabší proměna v sedmém tahu.',
        opening: 'Odmítnutý dámský gambit, Albinův protigambit',
        risk: 'Pěšec',
        theme: 'Slabá proměna',
        caution:
          'Albinův je gambit: dáváš pěšce bez záruky. Past vyjde, jen když bílý v pátém tahu zahraje přirozené Sd2.',
        e1: {
          say: 'Albinův protigambit. Hraješ černými a nakonec proměníš pěšce v jezdce, ne v dámu.',
        },
        e2: {
          say: 'Odpověz d5.',
          instruction: 'Zahraj d5',
        },
        e3: {
          say: 'A Albin: e5.',
          instruction: 'Zahraj e5',
        },
        e4: {
          say: 'Postup pěšcem d na d4. Vyhnat ho odtud bude velmi těžké.',
          instruction: 'Zahraj d4',
        },
        e5: {
          say: 'Bílý hraje e3, aby se pěšce d4 zbavil. To je ta chyba: tah otevírá diagonálu k jeho králi.',
        },
        e6: {
          say: 'Střelec b4, šach.',
          instruction: 'Táhni střelcem na b4',
        },
        e7: {
          say: 'Vezmi na e3 pěšcem d4.',
          instruction: 'Vezmi na e3',
        },
        e8: {
          say: 'Bílý bere střelce a myslí si, že je na tom dobře. Tvůj pěšec e3 je zatím dvě pole od proměny a f2 drží jen král.',
        },
        e9: {
          say: 'Vezmi na f2, šach.',
          instruction: 'Vezmi na f2 pěšcem e3',
        },
        e10: {
          say: 'A teď tah, o kterém tahle lekce je: vezmi jezdce na g1 a proměň se v **jezdce**. Se šachem.',
          instruction: 'Vezmi na g1 a proměň se v jezdce',
          hint: 'Na poli g1 stojí bílý jezdec. V nabídce proměny vyber jezdce, ne dámu.',
        },
        e11: {
          say: 'Věž bere zpět. Střelec g4, šach, a bílá dáma je ztracená.',
          instruction: 'Táhni střelcem na g4',
        },
        e12: {
          say: 'Král je v šachu po diagonále, a ať udělá cokoli, střelec vezme dámu na d1. Proměna v dámu by šach dala také, jenže bílý by ji vzal a nic by nezbylo. Je to jediná slabší proměna v zahájení, kterou potřebuješ znát.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Noemova archa',
        summary:
          'Tři černí pěšci postoupí a bílý střelec zůstane bez jediného pole. Nejstarší past španělské hry.',
        opening: 'Španělská hra',
        risk: 'Nic',
        theme: 'Chycená figura',
        caution:
          'Bílý střelec musí ustoupit na b3 a tvoji pěšci a a b musí projít bez protihry. To se nestane proti každému.',
        e1: {
          say: 'Španělská hra. Hraješ černými a zavřeš bílého střelce pěšci. Říká se tomu Noemova archa, protože past je stará jako potopa.',
        },
        e2: {
          say: 'Odpověz e5.',
          instruction: 'Zahraj e5',
        },
        e3: {
          say: 'Kryj svého pěšce.',
          instruction: 'Táhni jezdcem na c6',
        },
        e4: {
          say: 'Střelec b5 útočí na obránce e5. Zažeň ho tahem a6.',
          instruction: 'Zahraj a6',
        },
        e5: {
          say: 'Podepři pěšce e5 podruhé.',
          instruction: 'Zahraj d6',
        },
        e6: {
          say: 'Bílý otevírá centrum. Odpověz b5: střelci už docházejí pole.',
          instruction: 'Zahraj b5',
        },
        e7: {
          say: 'Střelec se schová na b3. Podívej se, kam může utéct: a2 a c2 zabírají jeho pěšci, a4 a c4 budou držet tvoji. Nezbývá mu nic.',
        },
        e8: {
          say: 'Vyměň v centru: jezdec bere d4.',
          instruction: 'Vezmi na d4 jezdcem',
        },
        e9: {
          say: 'Vezmi zpět pěšcem.',
          instruction: 'Vezmi na d4 pěšcem e5',
        },
        e10: {
          say: 'To je ta chyba: dáma bere zpět na d4, místo aby se bílý postaral o střelce. Teď ji honíš a každý takový tah posouvá pěšce ke střelci.',
        },
        e11: {
          say: 'Pěšec c5: útočí na dámu.',
          instruction: 'Zahraj c5',
        },
        e12: {
          say: 'Střelec e6: zase ji honíš a přitom se vyvíjíš.',
          instruction: 'Táhni střelcem na e6',
        },
        e13: {
          say: 'Zakryj šach střelcem.',
          instruction: 'Táhni střelcem na d7',
        },
        e14: {
          say: 'A poslední pěšec: c4. Střelec na b3 je v síti.',
          instruction: 'Zahraj c4',
        },
        e15: {
          say: 'Střelec nemá pole: a2 a c2 mu zavírají vlastní pěšci, a4 a c4 drží tvoji. V příštím tahu padne. Pamatuj si mechanismus, ne pořadí tahů: pěšci umějí chytit figuru a střelec, který ustoupí na kraj, bývá často ztracený.',
        },
      },
      'piege-englund': {
        title: 'Englundova past',
        summary:
          'Dáváš pěšce v prvním tahu, a když bílý přirozeně vyvine střelce, dostane v osmém tahu mat.',
        opening: 'Englundův gambit',
        risk: 'Pěšec',
        theme: 'Mat na poslední řadě',
        caution:
          'Tahle past hned stojí pěšce a dobrý hráč ho nevrátí. Když v šestém tahu zahraje Jc3, máš horší pozici a nic za to. Schovej si ji na rychlé partie.',
        e1: {
          say: 'Bílý zahajuje d4. Englundův gambit hned odpoví nabídkou pěšce a nastraží past, která končí matem.',
        },
        e2: {
          say: 'Postup e5. Bílý vezme, a přesně to chceme.',
          instruction: 'Zahraj e5',
        },
        e3: {
          say: 'Pěšec je pryč. Nezískáváme ho zpět, útočíme. Jezdec na c6, proti pěšci e5.',
          instruction: 'Táhni jezdcem na c6',
        },
        e4: {
          say: 'Bílý kryje jezdcem na f3. Přidej útočníka: dáma na e7.',
          instruction: 'Táhni dámou na e7',
        },
        e5: {
          say: 'Zase kryje, střelcem na f4. Teď dáma udeří na b4: šach a zároveň útok na střelce f4 i pěšce b2.',
          instruction: 'Táhni dámou na b4 se šachem',
        },
        e6: {
          say: 'Zakryje se střelcem na d2. Vezmi pěšce b2: dáma vstupuje do jeho tábora.',
          instruction: 'Vezmi na b2 dámou',
        },
        e7: {
          say: 'To je ta chyba. Střelec jde na c3, aby napadl dámu a zavřel sloupec. Vypadá to silně. Prohrává to.',
        },
        e8: {
          say: 'Střelec b4. Vážeš střelce c3 ke králi: nemůže táhnout a tvá dáma je v bezpečí.',
          instruction: 'Táhni střelcem na b4',
          hint: 'Střelec z f8 vyjde na b4, na diagonálu, která vede k bílému králi na e1.',
        },
        e9: {
          say: 'Kryje střelce dámou. Vezmi ho i tak.',
          instruction: 'Vezmi na c3 střelcem',
        },
        e10: {
          say: 'Bere zpět dámou a pole c1 je prázdné. Dáma c1: mat.',
          instruction: 'Táhni dámou na c1',
          hint: 'Poslední řadu bílého zavírá vlastní jezdec na b1. Věž z a1 nemůže přijít na pomoc.',
        },
        e11: {
          say: 'Podívej se, proč je to mat: jezdec z b1 se nikdy nepohnul a nepustí vlastní věž z a1 na c1. Král nemá kam utéct ani kdo by ho bránil. Mat na poslední řadě v osmi tazích.',
        },
        e12: {
          say: 'Teď hraješ bílými, černá dáma stojí na b2. Střelec na c3 prohrává. Existuje tah, který drží.',
        },
        e13: {
          say: 'Jezdec c3. Zavře diagonálu stejně jako střelec, ale nedá se tak osudně navázat ke králi.',
          instruction: 'Táhni jezdcem na c3',
          hint: 'Na c3 musí přijít lehká figura. Ne ta, na kterou myslíš.',
        },
        e14: {
          say: 'Střelec stejně přijde na b4, ale vazba už není smrtelná: tvá věž na a1 hlídá poslední řadu a dáma není zavřená. Pěšec navíc ti zůstává. Obecné poučení: když ti někdo velmi brzy nabízí pěšce, nebezpečný není pěšec, ale figura, kterou tě láká táhnout.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Rybářský prut',
        summary:
          'Na g4 pověsíš jezdce jako návnadu, přidáš pěšce na h5, a kdo se chytí, dostane mat po sloupci h.',
        opening: 'Španělská hra',
        risk: 'Jezdec',
        theme: 'Otevřený sloupec na krále po rošádě',
        caution:
          'Když bílý jezdce nevezme, máš visícího jezdce a postoupeného pěšce h pro nic. Past funguje jen na toho, kdo bere bez přemýšlení.',
        e1: {
          say: 'Rybářský prut: jezdec na g4 je návnada, pěšec h5 vlasec. Kdo se chytí, otevře sloupec h na vlastního krále.',
        },
        e2: {
          say: 'Začínáme úplně normální španělskou. Odpověz v centru.',
          instruction: 'Zahraj e5',
        },
        e3: {
          say: 'Kryj pěšce jezdcem.',
          instruction: 'Táhni jezdcem na c6',
        },
        e4: {
          say: 'Střelec jde na b5. Vyviň královského jezdce.',
          instruction: 'Táhni jezdcem na f6',
        },
        e5: {
          say: 'Bílý dělá rošádu. Teď návnada: jezdec na g4. Nehrozí skoro ničím a dá se napadnout.',
          instruction: 'Táhni jezdcem na g4',
        },
        e6: {
          say: 'Pěšec h3 útočí na jezdce. Běžný hráč by ustoupil. Ty ho tam necháš.',
        },
        e7: {
          say: 'Postup h5. Jednou kryješ jezdce a hlavně chystáš otevření sloupce h.',
          instruction: 'Zahraj h5',
          hint: 'Pěšec h7 jde o dvě pole. Jezdec zůstává, kde je.',
        },
        e8: {
          say: 'Vzal jezdce. Vezmi zpět pěšcem h: sloupec h se otevře a tvá věž na h8 už kouká na jeho krále.',
          instruction: 'Vezmi zpět na g4 pěšcem h',
        },
        e9: {
          say: 'Jeho jezdec ustupuje na e1, aby hlídal h4. Přesto přiveď dámu na h4.',
          instruction: 'Táhni dámou na h4',
        },
        e10: {
          say: 'Hraje f3, aby pěšce vyhnal. Postup s ním na g3: útočí na h2, na pole, které chce tvá dáma.',
          instruction: 'Zahraj g3',
          hint: 'Pěšec g4 jde o jedno pole. Nic nebere, kryje.',
        },
        e11: {
          say: 'Dáma h2. Kryje ji pěšec g3, král ji vzít nemůže a nemá kam. Mat.',
          instruction: 'Táhni dámou na h2',
        },
        e12: {
          say: 'Tenhle mechanismus je důležitý daleko za hranicemi téhle pasti: pěšec, který kryje pole, kam dáma dopadne, udělá z obyčejného šachu mat. Tady je to pěšec g3 a vzešel z jezdce daného o tři tahy dřív.',
        },
        e13: {
          say: 'Hraješ bílými. Jezdec na g4 je napadený a kryje ho h5. Když ho vezmeš, otevřeš vlastní sloupec h. Neber ho.',
        },
        e14: {
          say: 'Zahraj d4, v centru. Návnady si nevšímáš a otevíráš pozici: to je vždycky správná odpověď na předčasný útok na křídle.',
          instruction: 'Zahraj d4',
          hint: 'Na útok na křídle odpověz tahem v centru.',
        },
        e15: {
          say: 'Jezdec jde lovit na f2, ale je to jen pěšec a tvá pozice je zdravá. Pamatuj si pravidlo: na útok na křídle se odpovídá v centru. Platí to oběma směry.',
        },
      },
      'piege-damiano': {
        title: 'Damianova obrana',
        summary: 'Černý kryje pěšce tahem f6. Dáš jezdce a o čtyři tahy později máš věž.',
        opening: 'Otevřená hra',
        risk: 'Nic',
        theme: 'Král bez únikového pole',
        caution:
          'Tohle není past, kterou kladeš: je to trest, který je třeba umět vykonat, když přijde příležitost. f6 je špatný tah, ne návnada.',
        e1: {
          say: 'Damianova obrana není obrana, je to chyba. Jenže pod 1000 je tak častá, že je nutné umět ji potrestat.',
        },
        e2: {
          say: 'Královský pěšec.',
          instruction: 'Zahraj e4',
        },
        e3: {
          say: 'Jezdec f3, útok na e5.',
          instruction: 'Táhni jezdcem na f3',
        },
        e4: {
          say: 'A je tu f6. Černý kryje pěšce jediným tahem, který bere vlastním figurám pole f6 a otevírá tvé dámě diagonálu na e8.',
        },
        e5: {
          say: 'Vezmi na e5 jezdcem. Obětuješ ho a víš proč.',
          instruction: 'Vezmi na e5 jezdcem',
          hint: 'Jezdec z f3 bere pěšce e5. Ano, hned ho vezmou zpět.',
        },
        e6: {
          say: 'Vzal zpět. Dáma h5, šach. Král nemá dobrý úkryt: pěšec opustil f6 a diagonála je otevřená.',
          instruction: 'Táhni dámou na h5 se šachem',
        },
        e7: {
          say: 'Zakryje se tahem g6. Vezmi pěšce e5 se šachem a podívej se na diagonálu: dáma teď kouká na věž h8.',
          instruction: 'Vezmi na e5 dámou',
        },
        e8: {
          say: 'Zakryje šach dámou. Vezmi věž.',
          instruction: 'Vezmi na h8 dámou',
          hint: 'Dáma z e5 běží přes f6 a g7 na h8.',
        },
        e9: {
          say: 'Spočítej to: dáváš jezdce, bereš dva pěšce a věž. Jasný zisk a pozice černého je v troskách.',
        },
        e10: {
          say: 'Teď hraješ černými a jezdec právě vzal na e5. Vzít zpět pěšcem prohrává. Existuje tah, který drží.',
        },
        e11: {
          say: 'Dáma e7. Nebereš zpět: útočíš na jezdce, míříš i na pěšce e4 a král zůstává krytý.',
          instruction: 'Táhni dámou na e7',
          hint: 'Jezdce neber. Napadni ho.',
        },
        e12: {
          say: 'Jezdec musí odejít a potom získáš pěšce e4. Pořád stojíš o něco hůř, ale partie žije. Poučení: když ti někdo podává figuru blízko tvého krále, nejdřív spočítej, co se stane, když ji nevezmeš.',
        },
      },
      'piege-petroff': {
        title: 'Petrovova past',
        summary: 'Černý opakuje tvé tahy o jeden tah déle, než má. Odtažný šach a jeho dáma padne.',
        opening: 'Petrovova obrana',
        risk: 'Nic',
        theme: 'Odtažný šach',
        caution:
          'Černý má jednoduchou a známou obranu. Nespoléhej na to proti někomu, kdo Petrova opravdu hraje: je to past na opičení, ne na teorii.',
        e1: {
          say: 'Petrov: černý odpovídá jezdcem na jezdce. Myšlenka je zdravá, ale opakovat o tah navíc stojí dámu.',
        },
        e2: {
          say: 'Královský pěšec.',
          instruction: 'Zahraj e4',
        },
        e3: {
          say: 'Jezdec f3. Odpoví jezdcem f6: nekryje svého pěšce, útočí na tvého.',
          instruction: 'Táhni jezdcem na f3',
        },
        e4: {
          say: 'Vezmi na e5. Bude ho lákat vzít zpět symetricky.',
          instruction: 'Vezmi na e5 jezdcem',
        },
        e5: {
          say: 'A vzal na e4. To je klasická chyba: oba jezdci jsou v centru, ale na tahu jsi ty.',
        },
        e6: {
          say: 'Dáma e2. Postaví se na sloupec černého krále a mezi nimi stojí tvůj jezdec: přesně to chceš.',
          instruction: 'Táhni dámou na e2',
          hint: 'Postav dámu do jedné linie s jeho králem na sloupci e.',
        },
        e7: {
          say: 'Ustoupí jezdcem na f6. Teď stojí mezi tvou dámou a jeho králem jen tvůj jezdec e5. Když se pohne, je to šach.',
        },
        e8: {
          say: 'Jezdec c6. Odtažný šach, a na novém poli jezdec útočí na dámu.',
          instruction: 'Táhni jezdcem na c6',
          hint: 'Jezdec z e5 odchází, útočí na dámu d8 a odkrývá šach tvé dámy.',
        },
        e9: {
          say: 'Na šach musí odpovědět. Dáma pořád visí.',
          instruction: 'Vezmi dámu na d8',
        },
        e10: {
          say: 'Dáma za jezdce. Mechanismus k zapamatování: figura, která odchází se šachem, může jít kamkoli, i na kryté pole.',
        },
        e11: {
          say: 'Hraješ černými. Tvůj jezdec je na e4, jeho dáma na e2 a za jezdcem stojí tvůj král. Ustoupit jezdcem znamená přijít o dámu.',
        },
        e12: {
          say: 'Dáma e7. Postavíš dámu před krále: když teď jeho jezdec odejde, žádný odtažný šach není, jen výměna dam.',
          instruction: 'Táhni dámou na e7',
          hint: 'Jezdcem netáhni. Ochraň sloupec e jinak.',
        },
        e13: {
          say: 'Musí ustoupit, pěšce získáš zpět a partie je vyrovnaná. Pamatuj: když tvou figuru váže vzdálená dáma, často je správné postavit do cesty vlastní dámu, ne utíkat.',
        },
      },
      'piege-mortimer': {
        title: 'Mortimerova past',
        summary:
          'Schválně ustoupíš vyvinutým jezdcem a nabídneš pěšce. Kdo ho vezme, přijde o figuru.',
        opening: 'Španělská hra',
        risk: 'Pěšec a tempo',
        theme: 'Dvojí útok se šachem',
        caution:
          'Ústup jezdcem na e7 je objektivně špatný tah: ztrácíš tempo a zavíráš vlastního střelce. Když bílý odmítne, stojíš prostě hůř.',
        e1: {
          say: 'Mortimerova past chce ošklivý tah: ustoupit vyvinutým jezdcem a nabídnout pěšce, který se vzít nedá.',
        },
        e2: {
          say: 'Normální španělská. Odpověz v centru.',
          instruction: 'Zahraj e5',
        },
        e3: {
          say: 'Kryj svého pěšce.',
          instruction: 'Táhni jezdcem na c6',
        },
        e4: {
          say: 'Střelec na b5. Vyviň královského jezdce.',
          instruction: 'Táhni jezdcem na f6',
        },
        e5: {
          say: 'Zahraje klidně d3. Dobře se podívej: pole d2 je teď prázdné a diagonála a5-e1 vede až k jeho králi. Celá past je právě tam.',
        },
        e6: {
          say: 'Ustup jezdcem z c6 na e7. Pěšce e5 dáváš. Schválně.',
          instruction: 'Táhni jezdcem z c6 na e7',
          hint: 'Ustupuje jezdec z c6, ne ten z f6.',
        },
        e7: {
          say: 'Vzal pěšce. Zahraj c6: útočíš na střelce a hlavně uvolňuješ dámě cestu na a5.',
          instruction: 'Zahraj c6',
          hint: 'Pěšec c7 jde o jedno pole a útočí na střelce b5.',
        },
        e8: {
          say: 'Střelec ustupuje na c4 a b5 je volné. Dáma a5: šach a po páté řadě kouká na jezdce e5.',
          instruction: 'Táhni dámou na a5 se šachem',
        },
        e9: {
          say: 'Zakryje se jezdcem na c3. Vezmi jezdce e5.',
          instruction: 'Vezmi na e5 dámou',
        },
        e10: {
          say: 'Figura za pěšce. Umožnil to jeho tah d3: bez něj by a5 nebyl šach a past by neexistovala.',
        },
        e11: {
          say: 'Hraješ bílými. Černý jezdec právě ustoupil na e7 a pěšec e5 vypadá zadarmo. Neber ho.',
        },
        e12: {
          say: 'Udělej rošádu. Otráveného pěšce si nevšímáš a uklízíš krále: to, co ti černý právě dal, je tempo, ne pěšec.',
          instruction: 'Udělej malou rošádu',
          hint: 'Pěšec e5 je návnada. Zahraj nejzdravější tah v pozici.',
        },
        e13: {
          say: 'Tvůj král je v bezpečí, jeho jezdec ztratil dva tahy a pěšec e5 padne později za dobrých podmínek. Pravidlo: pěšec nabídnutý tahem, který vypadá špatně, bývá skoro vždycky otrávený.',
        },
      },
      'piege-siberien': {
        title: 'Sibiřská past',
        summary:
          'Proti Smith-Morrovu gambitu se tvá dáma a jezdec setkají na h2. Mat přijde v desátém tahu.',
        opening: 'Sicilská, Smith-Morrův gambit',
        risk: 'Nic: pěšce navíc už máš',
        theme: 'Mat krytou dámou',
        caution:
          'Past vyjde, jen když bílý v devátém tahu zahraje h3. Kdo Smith-Morru zná, hraje g3 a nezískáš nic, ale pěšec ti zůstane.',
        e1: {
          say: 'Smith-Morrův gambit: bílý dává pěšce za vývin. Sibiřská past je trest pro toho, kdo ho hraje bez znalostí.',
        },
        e2: {
          say: 'Sicilská obrana.',
          instruction: 'Zahraj c5',
        },
        e3: {
          say: 'Bílý hraje d4. Vezmi.',
          instruction: 'Vezmi na d4 pěšcem c',
        },
        e4: {
          say: 'A tady je gambit: c3 nabízí druhého pěšce, aby otevřel linie. Přijmeme.',
        },
        e5: {
          say: 'Vezmi na c3.',
          instruction: 'Vezmi na c3 pěšcem d',
        },
        e6: {
          say: 'Bílý bere zpět jezdcem. Vyviň svého.',
          instruction: 'Táhni jezdcem na c6',
        },
        e7: {
          say: 'Zahraj e6. Pevné, a uvolní královského střelce.',
          instruction: 'Zahraj e6',
        },
        e8: {
          say: 'Jeho střelec přišel na c4. Dáma c7: postaví se na diagonálu, která vede rovnou na h2, ke králi po budoucí rošádě.',
          instruction: 'Táhni dámou na c7',
          hint: 'Dáma vyjde na c7, na diagonálu c7-h2.',
        },
        e9: {
          say: 'Bílý dělá rošádu. Vyviň královského jezdce.',
          instruction: 'Táhni jezdcem na f6',
        },
        e10: {
          say: 'Bílý hraje dámou na e2. Teď návnada: jezdec na g4. Kryje pole h2, kam chce tvá dáma.',
          instruction: 'Táhni jezdcem na g4',
          hint: 'Jezdec z f6 skočí na g4. Podívej se, které pole odtud kryje.',
        },
        e11: {
          say: 'Bílý hraje h3, aby ho vyhnal. To je ta chyba: pěšec opustil h2 a dáma tam už jen dopadne, pokud získáš tempo.',
        },
        e12: {
          say: 'Jezdec d4. Neustupuješ: útočíš na jeho dámu a získáš přesně to tempo, které potřebuješ.',
          instruction: 'Táhni jezdcem z c6 na d4',
          hint: 'Jezdec z c6 skočí na d4 a útočí na dámu e2.',
        },
        e13: {
          say: 'Bílý jezdce vezme. Dáma h2: kryje ji jezdec z g4, král ji vzít nemůže. Mat.',
          instruction: 'Táhni dámou na h2',
        },
        e14: {
          say: 'Dvě figury stačí, když jedna kryje pole, na které dopadne druhá. Je to nejvýnosnější schéma v šachu a uvidíš ho všude.',
        },
        e15: {
          say: 'Hraješ bílými. Jeho jezdec se právě postavil na g4 a dáma míří na h2. Tah h3 hned prohrává.',
        },
        e16: {
          say: 'Zahraj g3. Pěšec vstoupí do diagonály c7-h2: dáma nemá cestu a past přestane existovat.',
          instruction: 'Zahraj g3',
          hint: 'Jezdce nehoň. Přeruš diagonálu dámy.',
        },
        e17: {
          say: 'Hrozba je pryč a ve svém gambitu můžeš pokračovat. Obecná odpověď: proti dámě ve spojení s figurou je lepší zavřít linii než honit figuru.',
        },
      },
      'piege-francaise-avance': {
        title: 'Past v postupové francouzské',
        summary:
          'Třikrát napadneš pěšce d4. Když bílý vyvine střelce na d3, řetěz se zhroutí a ty získáš pěšce.',
        opening: 'Francouzská obrana, postupová varianta',
        risk: 'Nic',
        theme: 'Přetížený obránce',
        caution:
          'Tahle past získá pěšce, ne figuru. Zato se objevuje pořád a prohrávající tah Sd3 je úplně přirozený.',
        e1: {
          say: 'Postupová francouzská. Bílý uzamkne centrum a celá partie se točí kolem jediného pěšce: toho na d4.',
        },
        e2: {
          say: 'Francouzská začíná tahem e6.',
          instruction: 'Zahraj e6',
        },
        e3: {
          say: 'A d5, výzva centru.',
          instruction: 'Zahraj d5',
        },
        e4: {
          say: 'Bílý postoupí e5 a zavře centrum. Pěšce e5 kryje d4 a právě d4 je skutečným cílem celé varianty.',
        },
        e5: {
          say: 'Napadni základnu: c5.',
          instruction: 'Zahraj c5',
        },
        e6: {
          say: 'Bílý kryje tahem c3. Přidej útočníka: jezdec c6.',
          instruction: 'Táhni jezdcem na c6',
        },
        e7: {
          say: 'A třetí: dáma b6. Pěšec d4 je třikrát napadený a dvakrát krytý.',
          instruction: 'Táhni dámou na b6',
          hint: 'Dáma vyjde na b6, na diagonálu, která míří na d4 a f2.',
        },
        e8: {
          say: 'Tady je chyba: střelec d3. Vypadá to jako vývin, ale zavírá vlastní dámě krytí d4 a jezdec pořád stojí na b1.',
        },
        e9: {
          say: 'Vezmi na d4.',
          instruction: 'Vezmi na d4 pěšcem c',
        },
        e10: {
          say: 'Bílý bere zpět pěšcem c. Vezmi znovu, jezdcem.',
          instruction: 'Vezmi na d4 jezdcem',
          hint: 'Jezdec z c6 bere na d4, i když ho hned vezmou zpět.',
        },
        e11: {
          say: 'A ty bereš zpět dámou. Dopadne na d4 a cestou zasáhne střelce d3.',
          instruction: 'Vezmi zpět na d4 dámou',
        },
        e12: {
          say: 'Čistý pěšec a jeho střelec ještě musí táhnout. Mechanismus: počítej útočníky a obránce pěšce a udeř ve chvíli, kdy se počet převáží.',
        },
        e13: {
          say: 'Hraješ bílými. Pěšec d4 je třikrát napadený. Sd3 ztrácí pěšce. Najdi tah, který počet udrží.',
        },
        e14: {
          say: 'Střelec e2. Skromné, ale nezabírá d3 a nebere d4 žádného obránce.',
          instruction: 'Táhni střelcem na e2',
          hint: 'Střelec z f1 vyjde, ale ne na pole, které vypadá nejaktivněji.',
        },
        e15: {
          say: 'Počet drží a pozice se dá hrát. Pamatuj: v zavřené struktuře není nejaktivnější pole vždycky to správné, rozhoduje počet obránců.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Past v přijatém dámském gambitu',
        summary:
          'Černý vezme pěšce c4 a snaží se ho udržet tahem b5. O dva tahy později bereš věž.',
        opening: 'Přijatý dámský gambit',
        risk: 'Pěšec',
        theme: 'Otevřená dlouhá diagonála',
        caution:
          'Past vyjde, jen když černý zahraje b5 a pak vezme na b5 zpět pěšcem c. Kdo hraje správně, pěšce vrátí a nic se nestane.',
        e1: {
          say: 'Dámský gambit: nabízíš pěšce c4. Vzít ho je úplně v pořádku, snažit se ho udržet ne.',
        },
        e2: {
          say: 'Začínáme tahem d4.',
          instruction: 'Zahraj d4',
        },
        e3: {
          say: 'A c4, gambit. Černý bere.',
          instruction: 'Zahraj c4',
        },
        e4: {
          say: 'Zahraj klidně e3. Chystáš se získat pěšce zpět střelcem a čekáš, jestli ho černý zkusí udržet.',
          instruction: 'Zahraj e3',
          hint: 'Skromný tah pěšcem, který otevírá diagonálu střelci z f1.',
        },
        e5: {
          say: 'A je tu b5. Černý chce pěšce udržet za každou cenu. Podívej se, co tím způsobil: pole b7 je prázdné a dlouhá diagonála vede k jeho věži na a8.',
        },
        e6: {
          say: 'a4. Napadáš řetěz u základny.',
          instruction: 'Zahraj a4',
        },
        e7: {
          say: 'Černý kryje tahem c6. Vezmi na b5.',
          instruction: 'Vezmi na b5 pěšcem a',
        },
        e8: {
          say: 'Bere zpět pěšcem c, a to je rozhodující chyba. Pole c6 je teď prázdné také: diagonála f3-a8 je úplně volná.',
        },
        e9: {
          say: 'Dáma f3. Kouká na věž a8 přes celou šachovnici.',
          instruction: 'Táhni dámou na f3',
          hint: 'Dáma vyjde na f3, na diagonálu přes e4, d5, c6 a b7.',
        },
        e10: {
          say: 'Černý se zakryje jezdcem na c6, ale nic ho nekryje. Vezmi ho se šachem.',
          instruction: 'Vezmi na c6 dámou',
        },
        e11: {
          say: 'Zakryje se střelcem na d7. Vezmi věž.',
          instruction: 'Vezmi na a8 dámou',
        },
        e12: {
          say: 'Věž za pěšce. Poučení platí pro každý gambit: problém není vzatý pěšec, ale řada pěšcových tahů, které se vymýšlejí, aby zůstal.',
        },
        e13: {
          say: 'Hraješ černými, máš pěšce c4 a bílý hraje a4. Krýt tahem c6 otevře diagonálu. Existuje něco mnohem lepšího.',
        },
        e14: {
          say: 'Zahraj e6. Pěšce pustíš a vyvíjíš se: tak se přijatý dámský gambit hraje odjakživa.',
          instruction: 'Zahraj e6',
          hint: 'Přestaň pěšce bránit. Otevři cestu královskému střelci.',
        },
        e15: {
          say: 'Bílý získá pěšce zpět, tvá pozice je zdravá a věž na a8 je pořád na místě. Pěšec vrácený ve správnou chvíli je lepší než pěšec držený v nesprávnou.',
        },
      },
      'piege-ecossaise': {
        title: 'Past ve skotské',
        summary:
          'Bílý vymění na c6 příliš brzy. Tvá dáma udeří zároveň na f2 i na jezdce a máš pěšce navíc, zatímco jeho král vězí uprostřed.',
        opening: 'Skotská hra',
        risk: 'Nic',
        theme: 'Dvojí úder dámou',
        caution:
          'Tahle past získá pěšce a právo soupeře na rošádu, ne figuru. Bílý má lepší obranu, než je ta zdejší: zisk je skromný, ale skutečný.',
        e1: {
          say: 'Skotská otevírá centrum velmi brzy. Hru z toho mají obě strany a zůstane jedno křehké pole: f2.',
        },
        e2: {
          say: 'Odpověz v centru.',
          instruction: 'Zahraj e5',
        },
        e3: {
          say: 'Kryj svého pěšce.',
          instruction: 'Táhni jezdcem na c6',
        },
        e4: {
          say: 'Bílý hraje d4, skotská. Vezmi.',
          instruction: 'Vezmi na d4 pěšcem e',
        },
        e5: {
          say: 'Bere zpět jezdcem. Střelec c5: vyjde a míří na f2, nejslabší pole v jeho táboře.',
          instruction: 'Táhni střelcem na c5',
        },
        e6: {
          say: 'A tady je chyba: vymění na c6. Vypadá to neškodně, ale zanedbá obranu f2 a jezdce nechá nekrytého.',
        },
        e7: {
          say: 'Dáma f6. Jedním tahem útočí na f2 i na jezdce c6.',
          instruction: 'Táhni dámou na f6',
          hint: 'Dáma vyjde na f6: podívej se na sloupec f a na šestou řadu.',
        },
        e8: {
          say: 'Bílý kryje f2 dámou na d2. Jezdce na c6 teď nekryje vůbec nic, ale existuje něco lepšího než ho vzít.',
        },
        e9: {
          say: 'Vezmi na f2 se šachem. Dáváš dámu a víš, co za ni dostaneš.',
          instruction: 'Vezmi na f2 dámou se šachem',
          hint: 'Než ten tah posoudíš, spočítej figury, které padnou.',
        },
        e10: {
          say: 'Bílý bere zpět. Střelec f2, zase šach, a tentokrát bereš jeho dámu.',
          instruction: 'Vezmi na f2 střelcem',
        },
        e11: {
          say: 'Král bere zpět. A teď si vezmeš jezdce na c6.',
          instruction: 'Vezmi na c6 pěšcem d',
        },
        e12: {
          say: 'Sečti to: pěšec navíc, jeho král uprostřed a bez práva na rošádu. Je to málo i hodně: na téhle úrovni král bez rošády často prohraje sám od sebe.',
        },
        e13: {
          say: 'Hraješ bílými, jezdec na d4, černý střelec na c5. Výměna na c6 daruje pěšce. Raději se vyvíjej.',
        },
        e14: {
          say: 'Střelec e3. Kryješ jezdce d4, nepřímo zpevňuješ f2 a nabízíš výměnu střelce, který tě ruší.',
          instruction: 'Táhni střelcem na e3',
          hint: 'Vyviň dámského střelce a podepři jím jezdce d4.',
        },
        e15: {
          say: 'Černá dáma přijde na f6, ale f2 je kryté a nic nevisí. Pamatuj: výměna, která „zjednodušuje“, bývá často darovaným tempem; zkontroluj, co tím přestáváš bránit.',
        },
      },
    },
    repertoire: {
      title: 'Rozumět zahájením',
      description:
        'Šest zahájení, která potkáš nejčastěji, vysvětlených myšlenkami, ne variantami. Cíl: vědět, co dělat v 8. tahu, i když soupeř nezahrál podle knihy.',
      italienne: {
        title: 'Italská hra',
        summary: 'Nejstarší, nejpřirozenější. Každá figura k centru, bez oklik.',
        e1: {
          say: 'Italská je nejpřímější vývin, jaký existuje. Pěšec v centru, jezdec, střelec. Tři tahy, tři splněné principy.',
        },
        e2: {
          say: 'Začni královským pěšcem.',
          instruction: 'Zahraj e4',
        },
        e3: {
          say: 'Jezdec f3. Útočí na pěšce e5 a míří do centra.',
          instruction: 'Táhni jezdcem na f3',
        },
        e4: {
          say: 'A teď tah, který dal zahájení jméno: střelec c4. Míří na f7, nejslabší pole černého, dokud král neudělá rošádu.',
          instruction: 'Táhni střelcem na c4',
          hint: 'Střelec z f1 vyjde po diagonále na c4.',
        },
        e5: {
          say: 'Tohle je typická pozice. Obě strany mají pěšce v centru a venku jezdce a střelce. Říká se jí Giuoco Piano, „tichá hra“.',
        },
        e6: {
          say: 'Myšlenka bílého odtud: rošáda, pak c3 a d4 a velké pěšcové centrum. Myšlenka černého: totéž zrcadlově, s c6 a d5.',
        },
        e7: {
          say: 'Past, kterou je třeba znát: nikdy netáhni dámou na h5 s nadějí na rychlý mat. Černý se ubrání a honí dámu, zatímco se vyvíjí. Ty ztratíš tři tempa, on tři získá.',
        },
      },
      espagnole: {
        title: 'Španělská hra',
        summary: 'Nejhranější zahájení na nejvyšší úrovni už sto padesát let.',
        e1: {
          say: 'Začátek je stejný jako v italské, ale střelec jde na b5 místo na c4. Ta malá změna promění celou partii.',
        },
        e2: {
          say: 'Táhni střelcem na b5. Útočí na jezdce c6, který kryje pěšce e5.',
          instruction: 'Táhni střelcem na b5',
        },
        e3: {
          say: 'Černý skoro vždy odpoví a6, aby střelce vyhnal. To je Morphyho tah a je to otázka: střelec bere, nebo ustoupí?',
        },
        e4: {
          say: 'Braní na c6 dá černému zdvojené pěšce, ale i dvojici střelců: to je výměnná varianta, snadno hratelná a jednoduchá. Ústup na a4 udrží napětí: to je hlavní varianta a hráli ji všichni mistři světa.',
        },
        e5: {
          say: 'Hluboká myšlenka španělské: hrozba na c6 není okamžitá: když pěšce e5 vezmeš hned, černý ho na d4 získá zpět. Je to **dlouhodobý** tlak, který černého trápí dvacet tahů.',
        },
        e6: {
          say: 'Hlavně si pamatuj tohle: ve španělské hraje bílý pomalu. c3, d3, Jbd2, Jf1, Jg3: jezdec obejde celou šachovnici, aby se připojil k útoku. Říká se tomu španělský manévr.',
        },
      },
      sicilienne: {
        title: 'Sicilská obrana',
        summary: 'Nejbojovnější odpověď na 1.e4. Nevyvážená od prvního tahu.',
        e1: {
          say: 'Na 1.e4 odpovídá sicilská c5. Ne e5, které dává symetrickou hru, ale c5, které hned vytvoří nerovnováhu.',
        },
        e2: {
          say: 'Zahraj c5. Tenhle jediný tah otevírá dveře k tisícům variant, ale myšlenka za ním je vždy stejná.',
          instruction: 'Táhni pěšcem na c5',
        },
        e3: {
          say: 'Proč c5, a ne e5? Protože pěšec c útočí na d4 a nezavírá diagonálu černému střelci, a hlavně proto, že po výměně na d4 má černý dva středové pěšce proti jednomu.',
        },
        e4: {
          say: 'Po d4 cxd4 bere bílý zpět jezdcem. Podívej se na strukturu: černý vyměnil pěšce z křídla za středového. Je to malý trvalý zisk.',
        },
        e5: {
          say: 'Bílý má za to náskok ve vývinu a otevřený sloupec d. Sicilská je sázka: zisk ve struktuře proti času.',
        },
        e6: {
          say: 'Bílý obvykle útočí na královském křídle, černý na dámském po sloupci c. Jsou to dva souběžné závody, a proto jsou ty partie tak ostré.',
        },
        e7: {
          say: 'Jestli začínáš, pamatuj si jen: hraj c5, d6, Jf6, Jc6, e6, pak Se7 a rošádu. Je to scheveningské postavení a vydrží všechno.',
        },
      },
      francaise: {
        title: 'Francouzská obrana',
        summary: 'Pevná jako skála, s jedinou vadou a s plánem, jak ji napravit.',
        e1: {
          say: 'Francouzská odpovídá na 1.e4 tahem e6. Skromný tah, který připravuje d5, aby hned napadl centrum.',
        },
        e2: {
          say: 'Zahraj e6. Tichý tah, ale připravuje skutečnou odpověď na příští.',
          instruction: 'Táhni pěšcem na e6',
        },
        e3: {
          say: 'A teď d5, pravý tah francouzské: černý útočí na bílé centrum čelně.',
          instruction: 'Táhni pěšcem na d5',
        },
        e4: {
          say: 'Struktura je velmi pevná: dva pěšci se kryjí navzájem. Má ale slavnou vadu: bělopolný střelec je zavřený za vlastními pěšci e6 a d5.',
        },
        e5: {
          say: 'Říká se mu „špatný francouzský střelec“. Celý plán černého je najít mu cestu ven: buď b6 a Sa6, nebo f6 a otevřít diagonálu.',
        },
        e6: {
          say: 'Druhý plán černého je pokaždé stejný: napadnout základnu bílého pěšcového řetězu tahem c5. Ve francouzské přijde c5 dřív nebo později skoro vždycky.',
        },
      },
      'gambit-dame': {
        title: 'Dámský gambit',
        summary:
          'Nabídnutý pěšec, který ve skutečnosti nabídnutý není. Nejpevnější zahájení po 1.d4.',
        e1: {
          say: 'Po 1.d4 d5 hraje bílý c4. Říkáme tomu gambit, ale to slovo je tu nepřesné: pěšec se doopravdy nedává.',
        },
        e2: {
          say: 'Zahraj c4 a napadni pěšce d5 z boku. To je dámský gambit.',
          instruction: 'Táhni pěšcem na c4',
        },
        e3: {
          say: 'Když černý na c4 vezme, bílý získá pěšce snadno zpět tahy e3 a Sxc4. Mezitím obsadí centrum. Vzít tedy neznamená získat pěšce, ale vzdát se centra.',
        },
        e4: {
          say: 'Skutečná otázka pro černého: jak krýt d5? Tahem e6 je to odmítnutý dámský gambit, pevný, ale zavírá střelce. Tahem c6 je to slovanská, kde zůstává střelec volný.',
        },
        e5: {
          say: 'Plán bílého je ve všech variantách stejný: Jc3, Jf3, Sg5 s vazbou, e3, Sd3, rošáda a ve správnou chvíli e4, aby se centrum otevřelo.',
        },
        e6: {
          say: 'Pamatuj si obecnou zásadu 1.d4: tyhle partie jsou pomalejší než po 1.e4. Manévruješ, zlepšuješ postavení figur a výhoda se buduje dvacet tahů místo deseti.',
        },
      },
      'est-indienne': {
        title: 'Královská indická obrana',
        summary: 'Nechat soupeři centrum… a později ho o to líp rozbít.',
        e1: {
          say: 'Královská indická obrací naruby všechno, co jsme se naučili: černý bílému schválně přenechá celé centrum.',
        },
        e2: {
          say: 'Nejdřív jezdec na f6.',
          instruction: 'Táhni jezdcem na f6',
        },
        e3: {
          say: 'Pak g6, příprava na fianchetto střelce.',
          instruction: 'Táhni pěšcem na g6',
        },
        e4: {
          say: 'A střelec na g7. Ovládá dlouhou diagonálu a míří rovnou do centra a na bílé dámské křídlo.',
          instruction: 'Táhni střelcem na g7',
        },
        e5: {
          say: 'V tom je ta myšlenka: střelec na g7 a jezdec na f6 tlačí na bílé centrum z dálky. Černý ho neobsazuje, míří na něj.',
        },
        e6: {
          say: 'Klasický plán černého: rošáda, d6, pak e5 a úder do centra. Když bílý zavře tahem d5, černý vyrazí f5, f4, g5 a útočí na krále. Patří to k nejdivočejším partiím v šachu.',
        },
        e7: {
          say: 'Pozor: je to náročné zahájení. Chce po tobě čekat, zatímco soupeř staví, a nepropadat panice. Pusť se do něj, až budeš v zavřených pozicích jako doma.',
        },
      },
    },
    ouverture: {
      title: 'Dobře zahájit',
      description:
        'Tři principy stačí na to, aby se prvních deset tahů každé partie dalo zahrát slušně, a to bez jediné varianty nazpaměť.',
      'principes-ouverture': {
        title: 'Tři principy',
        summary: 'Centrum, vývin, bezpečí krále. Všechno ostatní z toho plyne.',
        e1: {
          say: 'Zahájení má tři cíle a jen tři. Obsadit centrum. Vyvést figury. Dostat krále do bezpečí. Pokud tvých prvních deset tahů slouží těmhle třem věcem, hraješ dobře.',
        },
        e2: {
          say: 'První princip: centrum. Postup středovým pěšcem o dvě pole. Zahraj e4.',
          instruction: 'Táhni pěšcem na e4',
          hint: 'Pěšec z e2 postoupí o dvě pole.',
        },
        e3: {
          say: 'Výborně. Tenhle pěšec ovládá d5 a f5 a uvolňuje diagonálu střelci i dámě. Jeden tah, tři výhody.',
        },
        e4: {
          say: 'Druhý princip: vývin. Vyveď lehkou figuru směrem k centru. Jezdec na f3 je nejpřirozenější tah: rovnou napadá pěšce e5.',
          instruction: 'Táhni jezdcem na f3',
          hint: 'Jezdec z g1 skočí na f3.',
        },
        e5: {
          say: 'Pokračuj: vyveď střelce. Z c4 míří na f7, nejslabší místo černého na začátku partie.',
          instruction: 'Táhni střelcem na c4',
          hint: 'Střelec z f1 vyjde po diagonále.',
        },
        e6: {
          say: 'Třetí princip: bezpečí. Obě figury z královského křídla jsou venku, takže můžeš udělat rošádu. Udělej ji hned.',
          instruction: 'Udělej malou rošádu',
          hint: 'Vezmi krále a polož ho na g1.',
        },
        e7: {
          say: 'Za čtyři tahy máš pěšce v centru, dvě vyvinuté figury a krále v bezpečí. To je dokonalé zahájení a nic z toho není naučené nazpaměť.',
        },
      },
      'erreurs-ouverture': {
        title: 'Čtyři klasické chyby',
        summary: 'Co dělá každý začátečník a proč to vyjde tak draho.',
        e1: {
          say: 'Chyba číslo jedna: vyvést dámu příliš brzy. Láká to, je silná. Podívejme se, co se stane.',
        },
        e2: {
          say: 'Bílý hraje dámou na h5. Hrozí mat na f7, ale černý se snadno ubrání a pak dámu honí, zatímco vyvíjí figury a získává čas.',
        },
        e3: {
          say: 'Černý při obraně vyvádí jezdce. On se vyvíjí, bílý ne. Každý tah, který dámu honí, dává černému tempo.',
        },
        e4: {
          say: 'Chyba číslo dvě: táhnout v zahájení dvakrát stejnou figurou. Každý tah má vyvést **novou** figuru. Vyvinout je třeba osm figur a tahů na to je jen asi deset.',
        },
        e5: {
          say: 'Chyba číslo tři: zbytečné tahy pěšci na okrajích. a3 a h3 nic nevyvíjejí, centrum neberou a trochu oslabují pozici. Dva promarněné tahy.',
        },
        e6: {
          say: 'Chyba číslo čtyři: táhnout králem. Nejenže zůstane v centru, ale navždy ztratí právo na rošádu. Partie bude velmi nepříjemná.',
        },
        e7: {
          say: 'Pamatuj si jen tohle: každý tah nová figura, k centru, a rošáda do desátého tahu. Už to tě ušetří osmdesáti procent špatných zahájení.',
        },
      },
    },
    milieu: {
      title: 'Střední hra',
      description:
        'Figury jsou venku, král v bezpečí… a co teď? Jak najít plán, místo aby se hrálo nazdařbůh.',
      'colonnes-ouvertes': {
        title: 'Otevřené sloupce',
        summary: 'Sloupec bez pěšců je dálnice. Patří věžím.',
        e1: {
          say: 'Otevřený sloupec je ten, na kterém není žádný pěšec, bílý ani černý. Tady se právě otevřel sloupec d: je to cesta do soupeřova tábora.',
        },
        e2: {
          say: 'Postav na něj věž. Ve střední hře i v koncovce má věž na otevřeném sloupci mnohem větší cenu než věž zavřená za vlastními pěšci.',
          instruction: 'Táhni věží na d1',
          hint: 'Přiveď jednu z věží na d1, za svou dámu.',
        },
        e3: {
          say: 'Princip jde ještě dál: dvě věže zdvojené na jednom otevřeném sloupci jsou skoro neodolatelné. A věž, která se dostane na sedmou řadu, tam požírá pěšce.',
        },
        e4: {
          say: 'Když žádný sloupec otevřený není, hledej **polootevřený**: tvůj pěšec na něm není, soupeřův ano. Z toho pěšce se stane pevný cíl.',
        },
      },
      'avant-poste': {
        title: 'Předsunutá pozice',
        summary: 'Předsunuté místo, odkud tvého jezdce nikdo nevyžene. Sen každé figury.',
        e1: {
          say: 'Předsunuté pole leží v soupeřově táboře, kryje ho tvůj pěšec a žádný soupeřův pěšec ho už nikdy nemůže napadnout.',
        },
        e2: {
          say: 'Tady stojí jezdec na e5 na předsunutém poli: žádný černý pěšec ho nevyžene, protože pěšci d a f už přešli dál nebo chybějí. Zůstane tam celou partii.',
        },
        e3: {
          say: 'Jezdec na předsunutém poli v srdci soupeřova tábora má často cenu věže. Hledej taková pole soustavně: objeví se, jakmile soupeř postoupí pěšci.',
        },
      },
      'securite-roi': {
        title: 'Bezpečí krále',
        summary: 'Tři nedotčení pěšci před ním, nebo přijde útok.',
        e1: {
          say: 'Na krále po rošádě s třemi nedotčenými pěšci před sebou se útočí velmi těžko. Takové postavení je třeba si uchovat.',
        },
        e2: {
          say: 'Každý pěšec, který před králem postoupí, zanechá trvalou slabinu. Tady g6 oslabil pole f6 a h6 a hlavně dlouhou diagonálu.',
        },
        e3: {
          say: 'Jednoduché pravidlo: pěšci před svým králem táhni jen z donucení, nebo kvůli okénku. Každý takový tah jsou dveře, které otvíráš.',
        },
        e4: {
          say: 'A naopak: když útočíš na krále, spočítej jeho obránce. Máš-li víc útočících figur, než je kolem něj obránců, zaútoč. Jinak nejdřív zlepši postavení figur.',
        },
      },
    },
    finale: {
      title: 'Koncovky',
      description:
        'Málo figur, hodně přesnosti. Tady se vyhrávají vyrovnané partie, a právě tady se většina klubových hráčů nikdy nic nenaučila.',
      'roi-actif': {
        title: 'Král se stává figurou',
        summary: 'Celou partii se schovával. V koncovce jde do první linie.',
        e1: {
          say: 'Dokud jsou na šachovnici dámy, král se schovává. Jakmile zmizí, všechno se změní: král se stane útočnou figurou, asi tak silnou jako jezdec.',
        },
        e2: {
          say: 'V koncovce je první reflex vždy stejný: krále do centra. Z centra dosáhne na obě křídla, z rohu přijde vždycky pozdě.',
        },
        e3: {
          say: 'Veď krále k centru.',
          instruction: 'Postup králem',
          hint: 'Král udělá krok k centru.',
        },
        e4: {
          say: 'Kdo v koncovce zapomene zapojit krále, prohrává pozice, které se daly klidně udržet. Od 1200 Elo je to nejspíš nejdražší chyba.',
        },
      },
      opposition: {
        title: 'Opozice',
        summary: 'Souboj králů, který rozhoduje každou pěšcovou koncovku.',
        e1: {
          say: 'Dva králové proti sobě, dělí je jedno pole: to je opozice. A paradox: přijde o ni ten, kdo **musí** táhnout, protože je nucen ustoupit.',
        },
        e2: {
          say: 'Tady je na tahu bílý, opozici má tedy černý. Bílý král bude muset uhnout a černý postoupí.',
        },
        e3: {
          say: 'Proto je rozhodující. Král a pěšec proti králi: udrží-li bránící král opozici před pěšcem, je to remíza. Ztratí-li ji, pěšec projde.',
        },
        e4: {
          say: 'Technika k výhře: posouvej **krále** dřív než pěšce. Král uvolňuje cestu, pěšec jde za ním. Hrát nejdřív pěšcem je klasická chyba, která z výhry udělá remízu.',
        },
        e5: {
          say: 'Zapamatuj si formulku: v pěšcové koncovce jde první král. Vždycky.',
        },
      },
      'regle-du-carre': {
        title: 'Pravidlo čtverce',
        summary: 'Stačí jeden pohled a je jasné, jestli král pěšce dožene.',
        e1: {
          say: 'Tvůj pěšec na a2 se chce proměnit. Černý král na h4 je daleko. Dožene ho? Existuje trik, jak odpovědět za vteřinu bez počítání.',
        },
        e2: {
          say: 'Nakresli čtverec, jehož strana vede od pěšce k poli proměny. Tady z a2 na a8: šest polí. Čtverec má tedy šest krát šest, od a2 po f8.',
        },
        e3: {
          say: 'Pravidlo: je-li soupeřův král **uvnitř** čtverce, nebo do něj může vstoupit, pěšce dožene. Je-li venku a táhneš ty, pěšec projde.',
        },
        e4: {
          say: 'Tady stojí černý král na h4, mimo čtverec. Když postoupíš pěšcem, nikdy ho nedožene. Geometrické pravidlo, žádné počítání.',
        },
        e5: {
          say: 'Pozor: čtverec se s každým tahem pěšce zmenšuje, ale pěšec z druhé řady může postoupit o dvě pole, takže se čtverec počítá od třetí řady.',
        },
      },
      'pion-passe': {
        title: 'Volný pěšec',
        summary: 'Žádný soupeřův pěšec už ho nezastaví. V koncovce má cenu zlata.',
        e1: {
          say: 'Volný pěšec je ten, kterého už nemůže zastavit žádný soupeřův pěšec: ani na jeho sloupci, ani na sousedních. Zbývá mu jen běžet.',
        },
        e2: {
          say: 'V koncovce volný pěšec nutí soupeře, aby na jeho hlídání vázal figuru. To je obrovská výhoda, i kdyby se nikdy neproměnil.',
        },
        e3: {
          say: 'Ještě lepší je **krytý** volný pěšec, kterého podpírá jiný pěšec. Soupeř ho nemůže vzít ani natrvalo zablokovat králem.',
        },
        e4: {
          say: 'A Tarraschovo pravidlo, které je nutné si pamatovat: věže patří **za** volné pěšce. Za tvého, aby ho tlačila, za soupeřova, aby ho brzdila.',
        },
      },
      'finales-de-tours': {
        title: 'Věžové koncovky',
        summary:
          'Philidor na záchranu remízy, Lucena na výhru. Dvě pozice, které je třeba znát nazpaměť.',
        e1: {
          say: 'Skoro polovina koncovek je věžových a jejich podstatu ti dají dvě pozice. Tady je první, Philidorova. Bráníš se černými o pěšce méně. Tvůj král stojí před pěšcem. Tvá věž drží třetí řadu z tvé strany, tady šestou: bílý král nemůže dopředu.',
        },
        e2: {
          say: 'Bílý měl jediný způsob, jak pokročit: táhnout pěšcem. Jenže jeho král teď před sebou nemá úkryt. To je signál: tvá věž opustí šestou řadu a sjede až úplně dozadu, aby dávala šachy zezadu.',
          instruction: 'Stáhni věž až úplně dozadu',
          hint: 'Věž jede dolů po sloupci b, co nejdál od bílého krále: na b1.',
        },
        e3: {
          say: 'Bílý král se blíží a hrozí matem na a8. Žádná panika: šach zezadu.',
          instruction: 'Dej šach po sloupci f',
          hint: 'Věž přejede po první řadě z b1 na f1: šach bílému králi.',
        },
        e4: {
          say: 'A tak dál: šach, šach, šach. Bílý král se nemá kam schovat, pěšec je teď před ním a už ho nekryje. Když před šachy odejde, pěšec padne. Je to remíza. Pamatuj: věž na šesté řadě, dokud na ni pěšec nedojde, a jakmile dojde, až úplně dozadu.',
        },
        e5: {
          say: 'Druhá pozice, Lucenova. Tentokrát útočíš bílými. Tvůj pěšec je krok od proměny a král stojí před ním. Tvá věž nepustí černého krále přes sloupec f. Potíž: tvůj král je zavřený. Když vyjde, černá věž ho bude pronásledovat šachy.',
        },
        e6: {
          say: 'Řešení se jmenuje stavba mostu. Než král vyjde, zvedni věž na čtvrtou řadu. Později poslouží jako úkryt.',
          instruction: 'Zvedni věž na f4',
          hint: 'Věž jde z f1 na f4 a zůstává na sloupci f.',
        },
        e7: {
          say: 'Teď král vyjde.',
          instruction: 'Vyveď krále na e7',
          hint: 'Král jde na e7, vedle svého pěšce, který zůstává krytý.',
        },
        e8: {
          say: 'Šach. Tvůj král sestupuje cikcak ke své věži a pěšce nikdy neopustí.',
          instruction: 'Táhni králem na d6',
          hint: 'Na d6 král pořád hlídá pěšce d7.',
        },
        e9: {
          say: 'Další šach. Cikcak pokračuje.',
          instruction: 'Táhni králem na e6',
          hint: 'Na e6 král pořád hlídá pěšce d7.',
        },
        e10: {
          say: 'Ještě jednou. Zbývá jediný krok.',
          instruction: 'Táhni králem na d5',
          hint: 'Král jde na d5. Hned za ním leží pole d4 na řadě tvé věže.',
        },
        e11: {
          say: 'Proto věž čekala na čtvrté řadě. Postav ji do cesty: to je ten most. Kryje ji král a šachy končí nadobro.',
          instruction: 'Zakryj se věží na d4',
          hint: 'Věž přejede z f4 na d4, mezi tvého krále a černou věž.',
        },
        e12: {
          say: 'Žádné další šachy: pěšec se promění. Pamatuj si dva postupy. Obrana, Philidor: věž na šesté řadě, a jakmile pěšec postoupí, až úplně dozadu. Útok, Lucena: věž na čtvrtou řadu, pak vyjde král a věž postaví most.',
        },
      },
    },
    tactique: {
      title: 'Taktika',
      description:
        'Motivy, které získávají materiál. Tahle kapitola posune hráče pod 1500 nejvíc: většina partií se prohraje kvůli jedné z těchto šesti věcí.',
      'piece-en-prise': {
        title: 'Visící figura',
        summary: 'Příčina proher číslo jedna. Stačí reflex na dvě vteřiny.',
        e1: {
          say: 'Visící figura je napadená figura, kterou nikdo nekryje. Tady na černého pěšce e5 útočí jezdec a žádná černá figura ho nechrání.',
        },
        e2: {
          say: 'Vezmi ho. Je zadarmo.',
          instruction: 'Vezmi pěšce na e5',
          hint: 'Jezdec skočí z f3 na e5.',
        },
        e3: {
          say: 'To je reflex, který si vypěstuj. Před **každým** tahem si polož dvě otázky. První: na co útočí soupeř? Druhá: co nechává nekryté?',
        },
        e4: {
          say: 'Přesto pozor: tady černý pěšce kryje jezdcem na c6. Vzít ho teď by byla obyčejná výměna, ne dárek. Figura napadená, ale **krytá** nevisí.',
        },
      },
      fourchette: {
        title: 'Vidlička',
        summary: 'Jedna figura, dva cíle. Všechno zachránit nejde.',
        e1: {
          say: 'Vidlička je jedna figura, která útočí na dvě najednou. Mistrem všech kategorií je jezdec, protože skáče a jeho příchod není dobře vidět.',
        },
        e2: {
          say: 'Podívej: když se jezdec dostane na c7, napadne zároveň krále na e8 a věž na a8.',
        },
        e3: {
          say: 'Jsi na řadě. Jezdec je teď na b5, jeden skok od c7. Postav ho tam a sleduj, co to s černým udělá.',
          instruction: 'Táhni jezdcem na c7',
          hint: 'Z b5 skočí jezdec na c7: šach králi a současně úder na věž.',
        },
        e4: {
          say: 'Černý král musel na šach odpovědět: neměl na vybranou a v tom je celá síla královské vidličky. Zatímco zachraňuje sebe, opouští věž. Vezmi ji.',
          instruction: 'Vezmi věž na a8',
          hint: 'Jezdec z c7 jde sníst věž na a8.',
        },
        e5: {
          say: 'A tady je opačná situace: vidlička, kterou **dostaneš** ty. Ten černý jezdec na c6 je jeden skok od e5 a d4. Pokaždé, když se soupeřův jezdec přiblíží, hledej pole, odkud by dosáhl na dvě tvé figury.',
        },
        e6: {
          say: 'Nejvýnosnější vidlička je ta, která zasáhne krále: soupeř **musí** odpovědět na šach a druhá figura padne. Říká se jí královská vidlička.',
        },
      },
      clouage: {
        title: 'Vazba',
        summary: 'Figura zaseknutá před cennější už nemůže táhnout.',
        e1: {
          say: 'Vazba. Figura je zaseknutá před cennější: když táhne, ta druhá padne.',
        },
        e2: {
          say: 'Táhni střelcem na g5. Míří na jezdce na f6 a hned za tím jezdcem stojí černá dáma na d8.',
          instruction: 'Táhni střelcem na g5',
          hint: 'Střelec z c1 jde nahoru po diagonále: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Tady je ta vazba. Jezdec na f6 už nemůže táhnout, aniž by vydal dámu. Stal se nehybným cílem: útoč na něj, kolikrát chceš, neuteče.',
        },
        e4: {
          say: 'Vazby jsou dvojí. **Relativní**, jako jezdec před dámou: figura táhnout smí, ale draho to zaplatí.',
        },
        e5: {
          say: 'A **absolutní**, když vzadu stojí král. Figura pak nesmí táhnout vůbec, bylo by to proti pravidlům. Tady jezdce na c3 váže černá dáma na b4.',
        },
        e6: {
          say: 'Reflex, který si osvoj: když je soupeřova figura ve vazbě, napadni ji ještě jednou. Utéct nemůže a nakonec padne.',
        },
      },
      enfilade: {
        title: 'Rentgen',
        summary: 'Vazba naopak: cenná figura je vpředu a musí uhnout.',
        e1: {
          say: 'Rentgen je obrácená vazba: cennější figura vpředu, méně cenná vzadu. Napadneš první, ta musí uhnout, a vezmeš druhou.',
        },
        e2: {
          say: 'Tady stojí černý král na e8 a černá věž na d8, oba na stejné řadě. Bílá věž, která na tu řadu přijde, dá králi šach… a myslí na věž za ním.',
        },
        e3: {
          say: 'Totéž na linii. Bílá věž na a1 míří na černou věž na d1, jenže vzadu stojí bílý král. Tohle se nikdy nesmí stát.',
        },
        e4: {
          say: 'V praxi hledej rentgen pokaždé, když dvě soupeřovy figury stojí v jedné linii: řada, sloupec, diagonála. Zvykni si to kontrolovat každý tah.',
        },
      },
      decouverte: {
        title: 'Odtažný útok',
        summary: 'Jedna figura uhne a odkryje jinou. Dvě hrozby v jednom tahu.',
        e1: {
          say: 'Podívej se na tuhle linii: bílá věž na e1, jezdec na e5 a černý král na e8. Všichni tři na sloupci e.',
        },
        e2: {
          say: 'Jezdec věži zavírá cestu. Jakmile ale uhne, dá věž okamžitě šach. A jezdec jde, kam chce: může něco vzít, zatímco soupeř řeší šach.',
        },
        e3: {
          say: 'Pošli jezdce na c6: dá odtažný šach a z nového pole ještě útočí.',
          instruction: 'Táhni jezdcem na c6',
          hint: 'Sloupec uvolní každý tah jezdcem. Jeden si vyber.',
        },
        e4: {
          say: 'Je to nejvýnosnější taktika v šachu, protože soupeř může odpovědět jen na jednu hrozbu a šach má vždycky přednost.',
        },
        e5: {
          say: 'Vrcholem je dvojitý šach: jezdec dá šach **a** ještě odkryje věž. Tam nepomůže žádná obrana. Ani braní, ani zakrytí: král prostě musí táhnout.',
        },
      },
      'elimination-defenseur': {
        title: 'Odstranění obránce',
        summary: 'Dobře krytá figura? Nejdřív se zbav jejího strážce.',
        e1: {
          say: 'Pěšce e5 kryje jezdec na c6. Jen tak ho tedy vzít nejde. Ale co když ten jezdec zmizí?',
        },
        e2: {
          say: 'V tom je celá myšlenka: místo na cíl útočíš na jeho obránce. Jakmile strážce zmizí, cíl padne sám.',
        },
        e3: {
          say: 'Proto Španělská hra začíná střelcem na b5: útočí na jezdce c6, který kryje pěšce e5. Je to nepřímá hrozba a určuje celé zahájení.',
        },
        e4: {
          say: 'Když ti soupeřova figura překáží, nebuš do ní. Radši se zeptej: kdo ji chrání? A napadni toho.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Šachy, braní, hrozby',
        summary: 'Tři otázky, které najdou vítězný tah. Projdi si je před každým tahem.',
        e1: {
          say: 'Motivy už znáš. Těžké je vidět je v partii, kde tě nikdo neupozorní. Na to je návyk ze tří slov: **šachy**, **braní**, **hrozby**. V tomhle pořadí, od nejvynucenějšího tahu po nejméně vynucený.',
        },
        e2: {
          say: 'První slovo: šachy. Vyjmenuj všechny, i ty, které vypadají hloupě. Tvá dáma má tři: na b3, na d5 a na d8. Na d8 ji vezmou. Na b3 nic nezíská. A na d5?',
          instruction: 'Dej šach, který něco získá',
          hint: 'Z d5 dáma zasáhne krále na g8 a po druhé diagonále věž na a8.',
        },
        e3: {
          say: 'Král musel uhnout. Druhé slovo: braní. Co je napadené a nekryté? Věž. Je tvoje.',
          instruction: 'Vezmi věž na a8',
          hint: 'Dáma jde nahoru po diagonále z d5 na a8.',
        },
        e4: {
          say: 'Nová pozice. Projdi si návyk. Nějaký šach? Žádný. Nějaké braní? Taky ne. Zbývá třetí slovo: hrozby. Hledej tah, který napadne dvě věci najednou. Podívej se na černého střelce a jezdce vedle sebe na stejné řadě.',
        },
        e5: {
          say: 'Obyčejný pěšec může napadnout oba. Který a kam?',
          instruction: 'Napadni střelce i jezdce pěšcem',
          hint: 'Pěšec z e4 postoupí na e5: míří na d6 a f6 a pěšec d4 ho kryje.',
        },
        e6: {
          say: 'Jezdec utekl. Střelec zároveň utéct nemohl. Je tvůj.',
          instruction: 'Vezmi střelce na d6',
          hint: 'Pěšec z e5 bere šikmo, na d6.',
        },
        e7: {
          say: 'To je celý návyk: šachy, braní, hrozby. Nejdřív tvoje, pak soupeřovy. Zpočátku to jde pomalu. Po pár týdnech ti stačí dvě vteřiny a vidličky už ti neuniknou, tvoje ani soupeřovy.',
        },
      },
      defendre: {
        title: 'Obrana',
        summary: 'Napadená figura? Čtyři odpovědi, zkoušej je popořadě.',
        e1: {
          say: 'Soupeř něčím hrozí. Odpovědět můžeš čtyřmi způsoby: vzít útočníka, zakrýt linii, utéct, nebo přejít do protiútoku. Zkoušej je v tomhle pořadí. Tady černý jezdec na c2 dává šach tvému králi a útočí na věž a1.',
        },
        e2: {
          say: 'První otázka: můžeš útočníka vzít? Když král uteče, věž padne. Ale tvá dáma na jezdce dosáhne.',
          instruction: 'Vezmi jezdce',
          hint: 'Dáma na d1 stojí hned vedle jezdce na c2.',
        },
        e3: {
          say: 'Druhá odpověď: zakrýt se. Černá věž ti dává šach po první řadě. Vzít ji nemůžeš a král nemá kam. Je třeba postavit mezi ně figuru.',
          instruction: 'Zakryj se střelcem na f1',
          hint: 'Střelec z d3 se vrátí na f1. Když ho věž vezme, tvůj král vezme věž.',
        },
        e4: {
          say: 'Třetí odpověď: utéct. Pěšec h6 útočí na tvého střelce g5. Pěšec má cenu jednoho bodu: krýt střelce je zbytečné, výměna by tě i tak stála dva body. Dej ho do bezpečí.',
          instruction: 'Dej střelce do bezpečí',
          hint: 'Ustup střelcem třeba na h4 nebo f4, nebo ho vyměň za jezdce f6. Na h6 ale ne: tam by ho vzal pěšec g7.',
        },
        e5: {
          say: 'Čtvrtá odpověď, ta nejkrásnější: protiútok. Černá dáma útočí na tvou věž a4. Můžeš s ní uhnout. Ale nejdřív hledej větší hrozbu, než je ta její: šach, který napadne ještě něco jiného.',
          instruction: 'Přejdi do protiútoku se šachem',
          hint: 'Jezdec skočí na f6: šach králi a úder na dámu d7.',
        },
        e6: {
          say: 'Král musel řešit šach. Dáma nestihla vzít tvou věž. Je tvoje.',
          instruction: 'Vezmi dámu na d7',
          hint: 'Jezdec z f6 skočí na d7.',
        },
        e7: {
          say: 'Pamatuj si pořadí: vzít, zakrýt, utéct, protiútok. A hlavně hrozbu uvidět dřív, než dopadne. Je to návyk z minulé lekce obrácený na soupeře: před každým tahem se zeptej, co chce udělat.',
        },
      },
      sacrifice: {
        title: 'Oběť',
        summary: 'Dát materiál za něco lepšího: čas, linie, obnaženého krále.',
        e1: {
          say: 'Oběť znamená schválně dát materiál a získat něco jiného: otevřít linii, obnažit krále, vyhrát tři tempa ve vývinu.',
        },
        e2: {
          say: 'Klasická oběť na f7: střelec se obětuje, aby vytáhl černého krále z úkrytu. Tři body za pěšce, ale král skončí uprostřed šachovnice.',
        },
        e3: {
          say: 'Jak poznat, že je oběť správná? Počítej, co získáš **v tazích**, ne v bodech. Když soupeř potřebuje tři tahy, aby vrátil krále, máš tři tahy na přivedení svých figur.',
        },
        e4: {
          say: 'Pravidlo opatrnosti pro začátečníky: obětuj, jen když vidíš až na konec. Oběť, kterou neumíš zdůvodnit, není oběť, ale ztracená figura.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — uč se, hraj a zlepšuj se v šachu',
    ogTitle: 'Le Coup Parfait — šachy konečně vysvětlené',
    androidApp: 'Aplikace pro Android',
    privacy: 'Zásady ochrany soukromí',
    deleteAccount: 'Smazat účet',
    installDesktop: 'Nainstalovat do počítače',
    about: 'O projektu',
    admin: 'Správa',
    friends: 'Přátelé',
    analysis: 'Analyzovat partii',
    sharedAnalysis: 'Rozebraná partie',
    learn: 'Učit se',
    debut: 'První výhra',
    debutDesc: 'Poprvé u šachů? Figury, mat a první vyhraná partie za pár minut.',
    levelTest: 'Test úrovně',
    tier: 'Tvůj stupeň',
    principles: 'Zásady a tahák',
    career: 'Kariéra',
    leaderboard: 'Žebříček',
    community: 'Komunita',
    signIn: 'Přihlášení',
    correspondence: 'Korespondenční',
    credits: 'Poděkování a licence',
    editor: 'Editor pozic',
    train: 'Trénink',
    study: 'Studie',
    studies: 'Studie',
    endgames: 'Koncovky',
    glossary: 'Slovníček',
    playFriend: 'Hrát proti někomu',
    playLichess: 'Proti někomu z Lichess',
    play: 'Hrát',
    local: 'Na téže obrazovce',
    computer: 'Proti počítači',
    computerDesc: 'Dvacet pět úrovní, od úplně prvního tahu po velmistra.',
    liveGame: 'Partie naživo',
    lesson: 'Výuková partie',
    watch: 'Sledovat partii',
    watchSomeone: 'Partie: {pseudo}',
    forgotten: 'Zapomenuté heslo',
    stakes: 'O co jde v zahájeních',
    openings: 'Zahájení',
    more: 'Všechno ostatní',
    settings: 'Nastavení',
    puzzles: 'Úlohy',
    rush: 'Puzzle rush',
    duel: 'Souboj v úlohách',
    reset: 'Nové heslo',
    stats: 'Statistiky',
    tournament: 'Turnaj',
    tournaments: 'Turnaje',
    computerTournament: 'Turnaj proti počítači',
    verify: 'Potvrzení adresy',
    vision: 'Pohled na šachovnici',
    lessonNotFound: 'Lekce nenalezena',
  },

  crash: {
    title: 'Le Coup Parfait se nepodařilo spustit',
    blurb: 'Problém nastal v samotné aplikaci. Nový pokus načte všechno znovu.',
    retry: 'Zkusit znovu',
    reference: 'Číslo incidentu:',
  },

  bits: {
    challengeFrom: '{pseudo} tě vyzývá na partii',
    unrecognisedFormat: 'Formát nerozpoznán',
    paste: 'Vložit',
    asImage: 'Obrázek',
    flip: 'Otočit',
    clear: 'Vyprázdnit',
    remove: 'Odebrat',
    toMove: 'Na tahu',
    beforeEachMove: 'Před každým tahem',
    except: 'Kromě',
    syllabus: 'Osnova',
    refresh: 'Obnovit',
    chapter: 'Kapitola',
    undo: 'Zpět',
    options: 'Možnosti',
    seeMyTier: 'Zobrazit můj stupeň',
    whichGames: 'Které partie zobrazit',
    watch: 'Sledovat',
    back: 'Zpět',
    startPosition: 'Základní postavení',
    aNameAndPassword: 'uživatelské jméno a heslo',
    freeNoEmail: 'zdarma a bez povinného e-mailu',
    playArrow: 'Hrát →',
    nextMove: 'Další tah',
    toEnd: 'Konec',
    capturedPieces: 'Sebrané figury',
    send: 'Odeslat',
    goDeeper: 'Jít do hloubky',
    service: 'Služba',
    load: 'Načíst',
    mainNav: 'Hlavní navigace',
    sections: 'Oddíly',
    needsAccount: 'vyžaduje účet',
    quickNav: 'Rychlá navigace',
    secondaryLinks: 'Další odkazy',
    erase: 'Vymazat',
    invitation: 'Pozvánka',
    notification: 'Oznámení',
    giveUp: 'Vzdát',
    reset: 'Resetovat',
    analyse: 'Analýza',
    goPlay: 'Jít hrát',
    deadLinkShort: 'Odkaz nelze použít',
    newRecord: 'Nový rekord!',
    show: 'Zobrazit',
    hide: 'Skrýt',
  },

  rest: {
    boardFixSquares: 'Opravit na šachovnici: {cases}.',
    doorLearn: 'Naučit se šachy od nuly',
    doorAnalyse: 'Analyzovat partii',
    doorComputer: 'Hrát proti počítači',
    createAccount: 'Vytvořit účet',
    community: 'Komunita',
    communityIntro:
      'Ostatní hráči a co s nimi děláš: srovnat se, najít se a podívat se, co partie říkají o tvé hře.',
    leaderboardBlurb:
      'Kdo tu hraje a na jaké úrovni. Každé tempo má svůj žebříček, úlohy se počítají zvlášť.',
    friendsBlurb:
      'Tvůj adresář: kdo je online, kdo tě vyzval, a odkaz s pozvánkou pro ty, kdo ještě nemají účet.',
    statsBlurb:
      'Co partie říkají o tvé hře: zahájení s nejslabším výsledkem, tempo, které ti sedí, hodina, kdy se nedaří.',
    serverDown: 'Server je nedostupný.',
    changeAvatar: 'Změnit avatar',
    pickAvatar: 'Vybrat avatar',
    yourAvatar: 'Tvůj avatar',
    subscribeFailed: 'Odběr se nepodařilo uložit.',
    browserRefused: 'Prohlížeč odběr odmítl.',
    settingNotSaved: 'Nastavení nebylo uloženo.',
    sendFailed: 'Odeslání se nezdařilo.',
    requestFailed: 'Požadavek se nezdařil.',
    replayAnswer: 'Přehrát odpověď znovu',
    askPlaceholder: 'Polož otázku…',
    askAboutPosition: 'Zeptej se na tuto pozici',
    driverChessnutUsb: 'Chessnut kabelem',
    driverChessnutUsbModels: 'Air, Air+, Pro (experimentálně)',
    driverMillenniumUsb: 'Millennium kabelem',
    driverMillenniumUsbModels: 'ChessLink přes USB',
    driverPegasusModels: 'detekce přítomnosti, s LED',
    driverDgtModels: 'e-Board, Smart Board, USB-C (bez LED)',
    noBluetooth: 'Tento prohlížeč nepodporuje Bluetooth.',
    noHid: 'Tento prohlížeč nepodporuje WebHID.',
    noSerial: 'Tento prohlížeč nepodporuje Web Serial.',
    noStreams: 'Sériový port neumožňuje čtení ani zápis.',
    connectFailed: 'Nelze se připojit.',
    gattFailed: 'Připojení GATT selhalo.',
    noCardChosen: 'Nebyla vybrána žádná šachovnice.',
    cardDisconnected: 'Šachovnice odpojena.',
    cardDisconnectedWhy: 'Šachovnice odpojena: {raison}',
    boardMismatch: 'Šachovnice neodpovídá partii. Vrať figury na místo.',
    levelBeginner: 'Začátečník',
    levelIntermediate: 'Pokročilý',
    levelAdvanced: 'Zkušený',
    copyPosition: 'Kopírovat pozici (Ctrl+Shift+C)',
    positionCopied: 'Pozice zkopírována',
    copyFailed: 'Nelze zkopírovat',
    clipboardRefused: 'Prohlížeč nepovolil přístup ke schránce.',
    searchPlayer: 'Hledat hráče…',
    searchPlayerAria: 'Hledat hráče v seznamu',
    nobodyByThatName: 'Nikdo s tímto jménem v seznamu není.',
    whiteToMove: 'Bílý na tahu',
    blackToMove: 'Černý na tahu',
    whiteFlagged: 'Čas vypršel: bílému spadl praporek.',
    blackFlagged: 'Čas vypršel: černému spadl praporek.',
    promotionChoice: 'Výběr figury při proměně',
    chapterDone: 'Kapitola dokončena',
    wellPlayed: 'Dobře zahráno',
    hideOpening: 'Skrýt název zahájení',
    hideOpeningTitle: 'Skrýt (lze znovu zapnout v nastavení)',
    won: 'výhra',
    lost: 'prohra',
    drawn: 'remíza',
    noResult: 'bez výsledku',
    white: 'Bílý',
    black: 'Černý',
    rowStart: 'Zobrazit začátek řady',
    rowNext: 'Zobrazit zbytek řady',
    maiaDown: 'Maia není dostupná.',
    engineCouldntPlay: 'Engine nemohl táhnout. Zkus to znovu nebo načti stránku.',
    unreadableResponse: 'Nečitelná odpověď poskytovatele.',
    noStream: 'Poskytovatel nevrátil žádný datový proud.',
    evalOverTime: 'Vývoj hodnocení během partie',
    previousMove: 'Předchozí tah',
    seeYouSoon: 'Na viděnou!',
    installApp: 'Nainstalovat aplikaci',
    theOpponent: 'soupeř',
    theComputer: 'počítač',
    justNow: 'právě teď',
    liveServerDown: 'Herní server není dostupný. Zatím si zahraj proti počítači.',
    explorer: 'Průzkumník',
    openingExplorer: 'Průzkumník zahájení',
    computerTournament: 'Turnaj proti počítači',
    today: 'dnes,',
    ratingCurveAria:
      'Rating {categorie}: {depart} na začátku, {arrivee} dnes, počet partií: {parties}.',
    askEngineConfirm: 'Zeptat se enginu na nejlepší tah?\n\nSoupeř dostane zprávu v chatu partie.',
  },

  catalog: {
    setMaison: 'Vlastní',
    setMaisonHint: 'Šest plných siluet, čitelných i v malé velikosti.',
    setStauntonHint: 'Turnajový standard od roku 1849.',
    setMeridaHint: 'Ostré obrysy, velmi čitelné i v malém.',
    setAlphaHint: 'Plné siluety bez zbytečných detailů.',
    setChessnutHint: 'Střídmé a současné.',
    setFantasy: 'Fantazie',
    setFantasyHint: 'Plastické tvary, měkké stíny.',
    setCeltic: 'Keltské',
    setCelticHint: 'Proplétance a ryté linie.',
    setSpatial: 'Vesmír',
    setSpatialHint: 'Futuristické tvary v perspektivě.',
    setRhosHint: 'Ploché barvy, volné dílo.',
    setPixelHint: 'Pocta osmibitovým šachovnicím.',
    setLetter: 'Písmena',
    setLetterHint: 'Jen počáteční písmena: největší čitelnost.',
    boardAurore: 'Polární záře',
    boardNoyer: 'Ořech',
    boardMarbre: 'Mramor',
    boardArdoise: 'Břidlice',
    boardMousse: 'Mech',
    boardPapier: 'Papír',
    boardNeon: 'Neon',
    boardSepia: 'Sépie',
    matIvory: 'Slonovina',
    matMarble: 'Mramor',
    matGlass: 'Sklo',
    colClassic: 'Slonovina a eben',
    colClassicHint: 'Barvy pravé turnajové soupravy.',
    colPure: 'Bílá a černá',
    colPureHint: 'Největší kontrast, žádné pochyby.',
    colWood: 'Javor a ořech',
    colWoodHint: 'Dvě dřeva, hřejivá.',
    colMarble: 'Mramor',
    colMarbleHint: 'Chladné a kamenné.',
    colTheme: 'Podle motivu',
    colThemeHint: 'Figury převezmou barvy šachovnice.',
    colCustom: 'Vlastní',
    colCustomHint: 'Vyber si obě barvy.',
    careerGate: 'Kariéra vyžaduje účet',
    careerGateWhy:
      'Dvanáct kapitol a postup, který zůstane: nedávalo by smysl, kdyby zmizel se zavřenou kartou.',
    careerGain1: 'Hvězdy, hodnost a úspěchy zůstanou uložené',
    careerGain2: 'Pokračování od stejného místa na každém zařízení',
    careerGain3: 'Soupeř podle tvé skutečné úrovně, kapitolu za kapitolou',
    tourneyGate: 'Turnaje vyžadují účet',
    tourneyGateWhy: 'Aréna páruje hráče v několika kolech: musí tě mezi partiemi najít.',
    tourneyGain1: 'Vytvořit arénu a zapsat další hráče',
    tourneyGain2: 'Tabulka, která pokračuje z kola na kolo',
    tourneyGain3: 'Sólové turnaje proti počítači, s tabulkou',
    friendsGate: 'Seznam přátel vyžaduje účet',
    friendsGateWhy: 'Přátelé se hledají podle jména: je potřeba nějaké mít.',
    friendsGain1: 'Vyzvat někoho jedním kliknutím, bez odkazu',
    friendsGain2: 'Vidět, kdo je online a kdo čeká na tvůj tah',
    friendsGain3: 'Odkaz s pozvánkou na tvé jméno',
    corrGate: 'Korespondenční hra vyžaduje účet',
    corrGateWhy:
      'Partie na několik dní tě musí při každém návratu poznat, jinak zmizí s první zavřenou kartou.',
    corrGain1: 'Několik partií najednou, vlastním tempem',
    corrGain2: 'Počítadlo, které řekne, kde jsi na tahu',
    corrGain3: 'Mezi tahy není třeba nechávat nic otevřené',
    statsGate: 'Statistiky vyžadují účet',
    statsGateWhy: 'Počítají se z uložených partií: bez účtu partie nikomu nepatří.',
    statsGain1: 'Přesnost a odhad Elo, partii za partií',
    statsGain2: 'Nejčastější zahájení a jejich výsledky',
    statsGain3: 'Fáze partie, která tě stojí nejvíc bodů',
    studiesGate: 'Studie vyžadují účet',
    studiesGateWhy: 'Studie je tvá a najdeš ji i příště: musí být jasné, čí je.',
    studiesGain1: 'Pozice s poznámkami, uložené a znovu otevřené',
    studiesGain2: 'Varianty uložené i s komentáři',
    dailyGate: 'Výzva dne vyžaduje účet',
    dailyGateWhy: 'Stejná pozice pro všechny, jednou denně: je to série a série se počítá v čase.',
    dailyGain1: 'Dny v řadě a rekord',
    dailyGain2: 'Cíle dne a body za ně',
    dailyGain3: 'Běžné úlohy zůstávají volné a bez omezení',
  },

  announce: {
    fromTeam: 'Slovo od týmu',
    forYou: 'Zpráva pro tebe',
    signed: 'od {auteur}',
    dismiss: 'Zavřít tuto zprávu',
  },

  admin: {
    title: 'Správa',
    tabTools: 'Nástroje',
    halfMovesGames: 'Partie: {n}',
    announceSend: 'Odeslat',
    notFound: 'Tato stránka neexistuje',
    tryAgain: 'Zkus to za chvíli.',
    serverDown: 'Server je nedostupný.',
    modeComputer: 'Proti počítači',
    modeTournament: 'Turnaj',
    modeCorrespondence: 'Korespondenční',
    paceRapid: 'Rapid',
    paceClassical: 'Klasický šach',
    puzzles: 'Úlohy',
    statusCheckmate: 'Mat',
    statusResign: 'Vzdání',
    statusTimeout: 'Čas vypršel',
    statusStalemate: 'Pat',
    filterAll: 'Vše',
    filterOnline: 'Online',
    actionImpossible: 'Akci nelze provést.',
    search: 'Hledat',
    online: 'online',
    gamesCount: 'Partie: {n}',
    password: 'Heslo',
    onlineMeasure: 'Online',
    toFix: 'K opravě',
    recentGames: 'Poslední partie',
    white: 'Bílý',
    black: 'Černý',
    deleteGame: 'Smazat tuto partii',
  },

  parts: {
    avatarChess: 'Šachy',
    avatarChessHint: 'Figury ze hry, ať zůstaneme u tématu.',
    avatarAnimals: 'Zvířata',
    avatarAnimalsHint: 'V malém nejlépe poznatelná.',
    avatarCreatures: 'Bytosti',
    avatarCreaturesHint: 'Pro ty, kdo mají radši fantazii.',
    avatarNature: 'Příroda',
    avatarNatureHint: 'Prosté, čitelné, bez nároků.',
    avatarObjects: 'Předměty',
    avatarObjectsHint: 'Trochu charakteru, bez maskota.',
    checkmate: 'Mat',
    gains: 'Získává body: {n}',
    gainsOne: 'Získává {n} bod',
    loses: 'Ztrácí body: {n}',
    losesOne: 'Ztrácí {n} bod',
    evenTrade: 'Rovná výměna',
    safeSquare: 'Bezpečné pole',
    withCheck: ' · šach',
    defaultVoice: 'výchozí hlas',
    systemDefaultVoice: 'výchozí hlas systému',
    neuralDown: 'Server neuronového hlasu neodpovídá.',
    engineSlow: 'Engine se spouští příliš dlouho.',
    engineStopped: 'Engine zastaven',
    engineNotStarted: 'Engine nespuštěn',
    analysisCancelled: 'Rozbor zrušen',
    positionRejected: 'Neplatná pozice: engine ji nemůže rozebrat.',
    iaUnreadable: 'Nečitelná odpověď poskytovatele.',
    iaNoStream: 'Poskytovatel nevrátil žádný datový proud.',
    loading3d: 'Načítání 3D…',
    iaModelUnavailable: 'Tento model není pro tvůj klíč dostupný. Vyber jiný ze seznamu.',
    iaKeyRefused: 'Klíč byl odmítnut. Zkontroluj ho v nastavení.',
    iaOutOfCredit: 'Kredit u tohoto poskytovatele je vyčerpaný.',
    iaNoSuchModel: 'Tento model u poskytovatele neexistuje. Vyber jiný.',
    iaTooMany: 'Příliš mnoho požadavků za sebou. Počkej pár sekund.',
    iaUnreachable:
      'Služba nedostupná. Běží-li na tvém počítači, povol jí odpovídat webovým stránkám (proměnná OLLAMA_ORIGINS u Ollama).',
    iaTimeout: 'Poskytovatel odpovídal příliš dlouho.',
    iaPickModel: 'Nejdřív vyber model.',
    iaEnterKey: 'Nejdřív zadej klíč.',
    iaServerError: 'Poskytovatel má potíže (chyba {code}). Zkus to za chvíli.',
    iaNoProvider: 'Žádný poskytovatel není nastaven.',
  },

  common: {
    readMore: 'Číst dál',
    moveNumber: 'Tah {n}',
    moveNumberLower: 'tah {n}',
    by: 'autor: {nom}',
    assistant: 'Asistent',
    evaluation: 'Hodnocení: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Bílý',
    black: 'Černý',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Rapid',
    classical: 'Klasický šach',
    correspondence: 'Korespondenční',
    puzzle: 'Úlohy',
    versus: 'soupeř: {nom}',
    loading: 'Načítání…',
    error: 'Chyba',
    retry: 'Zkusit znovu',
    cancel: 'Zrušit',
    confirm: 'Potvrdit',
    close: 'Zavřít',
    save: 'Uložit',
    back: 'Zpět',
    next: 'Dál',
    previous: 'Předchozí',
    copy: 'Kopírovat',
    copied: 'Zkopírováno!',
    share: 'Sdílet',
    yes: 'Ano',
    no: 'Ne',
    of: 'z',
    you: 'Ty',
    computer: 'Počítač',
    guest: 'Host',
    anonymous: 'Anonym',
  },
}
