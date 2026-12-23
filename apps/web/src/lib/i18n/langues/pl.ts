/**
 * Polski.
 *
 * La Pologne est l'une des fédérations les plus actives d'Europe et le pays de
 * Rubinstein, Najdorf et Duda. Traduction complète.
 *
 * Tutoiement, comme partout ailleurs dans l'application : le polonais le permet
 * sans être familier, et la forme impersonnelle rendrait le coach froid.
 */

import type { Traduction } from '../dictionary.ts'

export const pl: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Znajdź go. Za każdym razem.',
    description:
      'Wolna platforma szachowa: lekcje prowadzone głosem, analiza wyjaśniona ruch po ruchu, partie z komputerem lub ze znajomymi. Za darmo, bez reklam, bez obowiązkowego konta.',
  },

  nav: {
    restOfSection: 'Pozostałe w dziale {rubrique}',
    home: 'Start',
    play: 'Graj',
    career: 'Kariera',
    careerHint: 'Dwanaście rozdziałów, od pierwszego ruchu do pierwszej czystej wygranej',
    puzzles: 'Zadania',
    openings: 'Debiuty',
    endgames: 'Końcówki',
    analysis: 'Analiza',
    vision: 'Wzrok szachisty',
    glossary: 'Słowniczek',
    glossaryIntro:
      'Pojęcia wyjaśnione prostymi słowami ({n}): zasady, materiał, fazy partii i motywy, które trener potrafi rozpoznać i nazwać w twoich partiach. Część z nich ({illustres}) pokazuje się na szachownicy: ich nazwa ma kropkę. Głośnik po prawej stronie każdego słowa czyta definicję na głos.',
    famRegles: 'Zasady',
    famPieces: 'Figury i materiał',
    famPhases: 'Fazy partii',
    famEvaluation: 'Ocena i gra',
    famMotifs: 'Motywy taktyczne',
    leaderboard: 'Ranking',
    friends: 'Znajomi',
    editor: 'Edytor',
    studies: 'Studia',
    settings: 'Ustawienia',
    signIn: 'Zaloguj się',
    signUp: 'Załóż konto',
    signOut: 'Wyloguj się',
    menu: 'Menu',
    community: 'Społeczność',
    tools: 'Narzędzia',
    more: 'Więcej',
    moreHint: 'Społeczność, narzędzia, konto i ustawienia',
    account: 'Konto',
    about: 'O projekcie',
    credits: 'Podziękowania i licencje',
    installDesktop: 'Zainstaluj na komputerze',
    privacy: 'Prywatność',
    admin: 'Administracja',
    updatesAvailable: 'Dostępne aktualizacje: {n}',
    vsComputer: 'Z komputerem',
    vsFriend: 'Z kimś',
    lichess: 'Przeciwko komuś z Lichess',
    localGame: 'We dwoje na tym ekranie',
    correspondence: 'Moje partie korespondencyjne',
    tournaments: 'Turnieje',
    watch: 'Obejrzyj partię',
    lessons: 'Lekcje prowadzone',
    palier: 'Twój poziom',
    principes: 'Zasady i ściąga',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Wyzwanie dnia',
    analyseGame: 'Przeanalizuj partię',
    stats: 'Statystyki',
    myProfile: 'Mój profil',
    clock: 'Zegar',
    eloCalculator: 'Kalkulator Elo',
    draw: 'Losowanie',
    arbiter: 'Ściąga sędziowska',
    vsComputerHint: '20 poziomów, 7 osobowości',
    vsFriendHint: 'link albo kilka dni na ruch',
    lichessHint: 'prawdziwi przeciwnicy o każdej porze',
    localGameHint: 'we dwoje, na jednym urządzeniu',
    clockHint: 'zegar do partii na prawdziwej szachownicy',
    eloCalculatorHint: 'co turniej ci da albo zabierze',
    drawHint: 'kolory, pary, kolejność',
    arbiterHint: 'sporne przepisy, na jednej stronie',
    correspondenceHint: 'partie, w których to twój ruch',
    tournamentsHint: 'arena: wchodzi się i wychodzi, kiedy się chce',
    leaderboardHint: 'kto tu gra i jak mocno',
    friendsHint: 'twoja lista i otrzymane wyzwania',
    statsHint: 'co twoje partie mówią o twojej grze',
    watchHint: 'trwające partie',
    lessonsHint: '{n} lekcji, od zera do repertuaru',
    palierHint: 'co kosztuje cię punkty na twoim poziomie',
    principesHint: 'ściąga przed każdym ruchem i zasady',
    openingsHint: '3810 nazwanych debiutów',
    endgamesHint: '3568 uporządkowanych pozycji',
    visionHint: 'rozpoznawać pola od razu',
    glossaryHint: 'słownictwo, wyjaśnione',
    puzzlesHint: 'taktyka na twoim poziomie',
    puzzleRushHint: 'jak najwięcej, na czas',
    puzzleDuel: 'Pojedynek na zadania',
    puzzleDuelHint: 'przeciwko komuś znajomemu, w trzy minuty',
    dailyChallengeHint: 'ta sama pozycja dla wszystkich',
    analyseGameHint: 'ruch po ruchu, z uzasadnieniem',
    studiesHint: 'twoje skomentowane pozycje',
    editorHint: 'ułożyć pozycję',
    levelTest: 'Test poziomu',
    levelTestHint: 'sześć minut, by sprawdzić, na czym stoisz',
    progress: 'Postępy',
    listen: 'Słuchaj programu',
    listenHint: 'lekcje czytane na głos',
    groupLearn: 'Nauka',
    groupTrain: 'Trening',
    groupReference: 'Kompendium',
  },

  home: {
    statsLevels: 'poziomów przeciwników, od {min} do {max} Elo',
    statsTablebase: 'bierek: końcówki rozwiązane bezbłędnie',
    heroTitle: 'Szachy, wreszcie wyjaśnione.',
    heroSubtitle:
      'Silnik, który nie tylko mówi, jaki ruch zagrać, ale **dlaczego**. Głos, który ci towarzyszy. I zero złotych, na zawsze.',
    ctaGuest: 'Bez rejestracji',
    features: {
      coachTitle: 'Trener, który mówi',
      coachBody:
        'Każdy ruch jest komentowany na głos. Związanie, widełki, mat na ostatniej linii: słyszysz ich nazwy dokładnie wtedy, gdy pojawiają się na twojej szachownicy.',
      analysisTitle: 'Analiza z wyjaśnieniem',
      analysisBody:
        'Stockfish 19 działa na serwerze z pełną mocą. Każdy błąd zostaje sklasyfikowany, najlepszy ruch pokazany — a przede wszystkim powód jest napisany słowami.',
      levelsTitle: '20 poziomów, 7 charakterów',
      levelsBody:
        'Od 100 do 3200 Elo. Przeciwnicy mają styl: jeden szarżuje, drugi dusi, trzeci poświęca wszystko. Wybierz swojego sparingpartnera.',
      dataTitle: 'Miliony pozycji',
      dataBody:
        '3810 nazwanych debiutów, sześć milionów ocenionych i opisanych zadań, doskonałe końcówki do siedmiu bierek. Wszystko wolne od praw.',
      friendsTitle: 'Twoi znajomi, jeden link',
      friendsBody:
        'Utwórz partię, podaj adres, grajcie. Gość nie musi się rejestrować, nie ma reklam, nie ma limitu.',
      freeTitle: '100 % za darmo, 100 % wolne',
      freeBody:
        'Żadnej płatnej funkcji, żadnego trackera, żadnych sprzedanych danych. Kod na licencji AGPL: postaw go u siebie, jeśli chcesz.',
    },
    badge: '100% za darmo · otwarty kod · bez reklam',
    heroTitleTop: 'Szachy,',
    heroTitleBottom: 'wreszcie wyjaśnione.',
    noSignup: 'Aby grać i się uczyć, nie trzeba się rejestrować.',
    accountBefore: 'Konto —',
    accountLink: 'darmowe, nazwa użytkownika i hasło',
    accountAfter: '— daje zadanie dnia, serię, ranking dla każdego tempa i historię partii.',
    goFurther: 'Dalej',
    statsGames: 'rozegranych partii',
    statsPuzzles: 'dostępnych zadań',
    statsOpenings: 'skatalogowanych debiutów',
    startTitle: 'Od czego zacząć?',
    discoverTitle: 'Dopiero poznaję szachy',
    discoverHint: 'Pierwsza lekcja · {lecon} · {minutes} min',
    knowTitle: 'Umiem już grać',
    knowHint: 'Test poziomu · pozycji: {n}',
    playTitle: 'Chcę po prostu zagrać',
    playHint: 'Z komputerem · poziomów: {n} · bez konta',
    catalogTitle: 'Wystarczy, by rozwijać się latami',
    dailyNeedsAccount: 'Wymaga darmowego konta — ono pilnuje twojej serii dni',
  },

  opponent: {
    levelBadge: '≈ {elo} · nr {niveau}',
    notFound: 'Nie znaleziono rywala',
    metaTitle: '{nom} — sztuczny rywal',
    all: 'Wszyscy rywale',
    galleryIntro:
      'Siedem charakterów na {total} poziomach. Każdy ocenia ruchy po swojemu, a jego strona pokazuje liczby i sposób na wygraną.',
    whereYouMeet: 'Gdzie go spotkasz',
    atLevel: 'Na poziomie {numeros} z {total}, czyli {min} Elo.',
    atLevels: 'Na poziomach {numeros} z {total}, czyli od {min} do {max} Elo.',
    playAgainst: 'Zagraj: {nom}',
    character: 'Charakter',
    characterHint:
      'Ile jego ocena dodaje ruchowi lub odejmuje, w setnych częściach piona. To ta liczba każe mu tak grać.',
    noBias: 'Żadnych skłonności na żadnej osi. Jest w tym jedyny i dlatego tak nieprzyjemny.',
    howToBeat: 'Jak z nim wygrać',
  },

  credits: {
    title: 'Podziękowania i licencje',
    engines: 'Silniki i zasady',
    datasets: 'Dane',
    assets: 'Grafika i dźwięki',
    libraries: 'Biblioteki',
    intro:
      'Le Coup Parfait nie istniałby bez wolnej pracy innych. Wszystko poniżej jest używane zgodnie z licencją, a ta strona jest częścią tych warunków: kilka licencji wprost wymaga podania autorów.',
    licenceTitle: 'Licencja Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait jest wydany na licencji',
    licenceStrong: 'GNU Affero General Public License v3 lub nowszej',
    licenceAfter:
      '. To nie przypadek: Stockfish jest na GPL i każde dzieło, które go zawiera, musi przyjąć zgodną licencję. AGPL dodaje warunek kluczowy dla usługi online: kto hostuje zmienioną wersję, musi opublikować jej kod źródłowy.',
    licenceConcretely:
      'W praktyce: możesz używać, zmieniać, hostować dla przyjaciół i rozpowszechniać. Jedyny obowiązek to pozwolić następnym na to samo.',
    nonCommercialBefore: 'Zestawy figur na licencji',
    nonCommercialAfter:
      '(użytek niekomercyjny) celowo pominięto, choć są piękne: ich warunek uniemożliwiłby swobodne rozpowszechnianie.',
    moreAboutProject: 'Więcej o projekcie',
    by: 'autor: {auteur}',
    librariesCount: 'Biblioteki wbudowane w aplikację: {n}.',
  },

  play: {
    title: 'Graj',
    vsComputer: 'Z komputerem',
    vsComputerBlurb: 'Dwadzieścia pięć poziomów, od pierwszego ruchu po arcymistrza.',
    vsFriend: 'Z kimś',
    vsFriendBlurb: 'Od piętnastu sekund do czternastu dni na ruch. Link albo znajomy.',
    localGame: 'Na tym samym ekranie',
    localBlurb: 'Dwóch graczy, jedno urządzenie.',
    watchGame: 'Obejrzyj partię',
    watchBlurb: 'Śledź na żywo partie rozpoczęte przez innych, ruch po ruchu.',
    correspondence: 'Korespondencyjnie',
    correspondenceShort: 'ruch, kiedy możesz, przez kilka dni',
    correspondenceBlurb: 'Ruch, kiedy możesz, przez wiele dni. Nikt nie czeka przed ekranem.',
    arena: 'Arena',
    arenaBlurb:
      'Turniej, do którego wchodzi się i z którego wychodzi, kiedy się chce, z nową parą po każdej partii.',
    lobbyIntro:
      'Z maszyną, by trenować we własnym tempie, ze znajomym dla przyjemności albo we dwoje przy jednym ekranie.',
    vsComputerDetail: '20 poziomów · 7 osobowości · od 100 do 3200 Elo',
    vsFriendDetail: 'Od 15 sekund do 14 dni na ruch · przez link lub ze znajomym',
    correspondenceDetail: 'Ruch, kiedy możesz · od 1 do 14 dni na ruch',
    localDetail: 'Jeśli chcesz, szachownica obraca się po każdym ruchu',
    arenaDetail: 'Przychodzisz i wychodzisz, kiedy chcesz',
    watchDetail: 'Trwające partie, ruch po ruchu',
    opponentsTitle: 'Twoi sztuczni przeciwnicy',
    opponentsHint: 'Każdy naprawdę gra inaczej: wybierając ruch, skłania się ku temu, co lubi.',
    allPortraits: 'Wszystkie portrety',
    white: 'białymi',
    black: 'czarnymi',
    timeControl: 'Tempo gry',
    start: 'Rozpocznij partię',
  },

  computer: {
    back: 'Powrót do wyboru trybu',
    intro: 'Poziomów: {n}, osobowości: {p}. Wybierz przeciwnika nieco silniejszego od siebie.',
    badFen: 'Tej pozycji nie da się rozegrać.',
    badFenHint:
      'Może brakuje króla albo jedna strona jest już w szachu. Partia zaczyna się normalnie.',
    resume: 'Masz trwającą partię',
    resumeDetail:
      'Przeciwnik: {moteur}, poziom {niveau} · {couleur} · półruchów: {coups}, {depuis}.',
    forget: 'Zapomnij',
    step1: 'Z kim grasz?',
    opponentGroup: 'Przeciwnik',
    noneBeaten:
      'Żaden poziom nie jest jeszcze pokonany. Zacznij od pierwszego — uczy się razem z tobą.',
    bestBeaten: 'Najwyższy pokonany poziom:',
    winsOf: 'Zwycięstw: {victoires}, partii: {parties}.',
    oneWinOf: 'Zwycięstw: {victoires}, partii: {parties}.',
    nextToBeat: 'Zagraj z poziomem {niveau}, następnym do pokonania',
    playStyle: 'Styl gry',
    styleHuman: 'Ludzki (Maia)',
    styleHumanHint: 'Sieć wytrenowana na milionach prawdziwych partii',
    styleEngine: 'Silnik (Stockfish)',
    styleEngineHint: 'Najsilniejszy na świecie, ograniczony do wybranego poziomu',
    styleHumanNote: 'Maia myli się tak, jak ludzie naprawdę mylą się na tym poziomie.',
    styleEngineNote: 'Stockfish gra dokładnie, a potem nagle robi słaby ruch.',
    styleOutOfRange:
      'Maia uczyła się na partiach ludzi z Elo od {min} do {max} i poza tym zakresem nie gra: na poziomie {niveau} gra Stockfish. Aby zagrać z Maią, wybierz poziom od {premier} do {dernier}.',
    step2: 'Twój kolor i tempo gry',
    yourColour: 'Twój kolor',
    colour: 'Kolor',
    whiteStarts: 'Zaczynają białe. Żeby się uczyć, graj na zmianę.',
    randomColour: 'Losowy kolor',
    step3: 'W trakcie partii',
    ratedNeedsAccount: 'Wymaga konta: to w nim zapisuje się ranking.',
    ratedHint:
      'Wynik zmienia twój ranking w tym tempie. W zamian: bez cofania, bez podpowiedzi, bez komentarzy.',
    commentaryEach: 'Komentuj każdy ruch',
    commentaryRated: 'Niedostępne w partii rankingowej: komentarz pokazuje najlepszy ruch.',
    commentaryHint:
      'Ile wart jest twój ruch, najlepsze możliwości i ich powód, czytane na głos. Polecane na początek.',
    commentaryOpponent: 'Komentuj też przeciwnika',
    commentaryOpponentHint: 'Dwa razy więcej komentarzy. Raczej do rozbioru partii niż do gry.',
    summaryRated: 'partia rankingowa',
    summaryCoach: 'trener włączony',
    summaryPlain: 'bez komentarza',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Wczytywanie silnika…',
    thinking: 'myśli…',
    engineLevel: 'Poziom {niveau}',
    backToGame: 'Powrót do partii',
    continuePlays: 'Dalej — ruch wykonuje {adversaire}',
    reviewingGame: 'Przeglądasz partię. Nic nie zostaje usunięte.',
    reviewingMove: 'Przeglądasz partię — ruch {coup}. Nic nie zostaje usunięte.',
    shouldHavePlayed:
      'Należało zagrać {conseille} zamiast {joue} — niebieska strzałka pokazuje ten ruch w poprzedniej pozycji, a nie ruch na teraz.',
    enginePreferred:
      'Twój ruch jest dobry. Silnik minimalnie wolał {conseille} — niebieska strzałka pokazuje go w poprzedniej pozycji, a nie jako ruch na teraz.',
    gameOptions: 'Opcje partii',
    yourMove: 'Twój ruch',
    advisedMove: 'Sugerowany ruch (nr {rang})',
    evaluation: 'Ocena: {score}.',
    expectedLine: 'Oczekiwana kontynuacja: {coups}.',
    engineTop: 'Na tej głębokości silnik stawia go na pierwszym miejscu.',
    hintFailed: 'Nie można teraz obliczyć podpowiedzi.',
    hintTitle: 'Zapytaj silnik o najlepszy ruch',
    undoTitle: 'Cofa twój ostatni ruch i odpowiedź komputera',
    undoAria: 'Cofnij swój ostatni ruch',
    backToChapter: 'Powrót do rozdziału {n}',
    backToTournament: 'Powrót do turnieju',
    otherSession: 'Inna sesja',
    usedHint: 'była podpowiedź. Bez rankingu, kariery i zadania dnia, ale nic nie tracisz.',
    usedTakeback:
      'było cofnięcie ruchu. Bez rankingu, kariery i zadania dnia, ale nic nie tracisz.',
    ratedAnnounceFailed: 'ta partia nie będzie rankingowa',
    ratedAnnounceFailedHint:
      'Serwer nie zapisał zapowiedzi. Wróć i zacznij partię od nowa, żeby się liczyła.',
    unratedNoOpponent: 'rywal nie ma podanego rankingu.',
    unratedUnverifiable:
      'wygranej na czas lub przez poddanie się komputera nie widać na szachownicy: nie da się jej sprawdzić.',
    unratedSetupPosition: 'partia nie zaczęła się od pozycji początkowej.',
    unratedNotAnnounced: 'nie zgłoszono jej przed startem. Uruchom ją ponownie z ustawień.',
    unratedMismatch: 'nie zgadza się ze zgłoszeniem: zmienił się poziom, tempo lub kolor.',
    unratedTooFast: 'trwała zbyt krótko, by ją naprawdę rozegrać.',
    unratedTooShort: 'ma mniej niż dziesięć półruchów.',
    unratedTooSoon: 'tylko jedna partia rankingowa na minutę.',
    unratedOpponentMoves:
      'otrzymane ruchy nie są tymi, które zagrał serwer. Partia zostaje w twojej historii.',
    ratedServerLost:
      'Serwer przestał odpowiadać. Partia trwa dalej, ale nie będzie liczona do rankingu.',
    unratedUnavailable: 'usługa rankingu była niedostępna. Partia jest zapisana.',
    unratedUnknown: 'serwer jej nie zaliczył.',
    tcMinutes: '{m} min',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Bez limitu',
    tcHelp3: 'Po trzy minuty, bez dodatku. Na refleks.',
    tcHelp5: 'Po pięć minut, bez dodatku.',
    tcHelp5i3: 'Pięć minut na start i trzy sekundy za każdy ruch.',
    tcHelp10: 'Po dziesięć minut: dobre tempo do nauki.',
    tcHelp10i5: 'Dziesięć minut na start i pięć sekund za każdy ruch.',
    tcHelp15i10: 'Piętnaście minut i dziesięć sekund na ruch: czas na liczenie.',
    tcHelp30: 'Po trzydzieści minut, na prawdziwą długą partię.',
    tcHelpNone: 'Bez zegara. Myśl tak długo, jak potrzebujesz.',
    opponentStrength: '≈ {elo} Elo · poziom {n} z {total}',
    ladderLabel: 'Wybierz poziom przeciwnika, od 1 do {n}',
    ladderCard: 'Poziom {n}, {nom}, około {elo} Elo',
    ladderLevel: 'Poziom {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'już pokonany',
    ladderTier: 'Etap „{palier}”. Nie znasz swojego poziomu?',
    ladderTest: 'Test poziomu ci powie',
    sessionToggle: 'Sesja tematyczna',
    sessionHint: 'Temat podany na początku i podsumowanie, gdzie się pojawił.',
    sessionRated: 'Niedostępne w partii rankingowej: sesja to ćwiczenie.',
    leaveTitle: 'Opuścić trwającą partię?',
    leaveHint: 'Wrócisz do ustawień, by rozpocząć inną.',
    leaveAction: 'Opuść partię',
    sessionThemes: 'Tematy dla poziomu „{palier}”',
    ratedSession: 'Niedostępne w sesji tematycznej: to trening.',
    summarySession: 'Sesja „{theme}”',
  },

  live: {
    errors: {
      tooFast: 'Za dużo działań naraz. Poczekaj chwilę.',
      missingSlug: 'Brak identyfikatora partii.',
      linkUsed: 'Ten link należy do zakończonej partii. Utwórz nową.',
      serverFull: 'Serwer obsługuje już tyle partii, ile może. Spróbuj za chwilę.',
      tooManyRooms: 'Masz już za dużo otwartych partii. Zakończ jedną, zanim utworzysz nową.',
      notAPlayer: 'Nie grasz w tej partii.',
      notPlaying: 'Partia nie jest w toku.',
      notYourTurn: 'To nie twój ruch.',
      flagged: 'Czas minął.',
      illegal: 'Niedozwolony ruch.',
      unknown: 'Serwer odrzucił żądanie.',
    },
    connecting: 'Łączenie z partią…',
    gameLabel: 'Partia {slug}',
    serverDown: 'Serwer gry nieosiągalny',
    serverDownHint:
      'Usługa na żywo nie odpowiada. Zagraj tymczasem z komputerem: to działa w całości w przeglądarce.',
    reconnecting:
      'Utracono połączenie, łączymy ponownie. Twoje miejsce czeka: przegrasz tylko, gdy rywal czeka, i nie przed połową czasu.',
    waitingPlayer: 'Oczekiwanie…',
    disconnected: 'rozłączono',
    reviewOver: 'Oglądasz wcześniejszy ruch. Partia się skończyła, bez pośpiechu.',
    reviewLive: 'Oglądasz wcześniejszy ruch. Zegar jednak dalej chodzi.',
    backToLive: 'Wróć na żywo',
    hintFailed: 'Nie można teraz obliczyć podpowiedzi.',
    hintAlreadyTold: 'Rywal już o tym wie. Poproś o kolejną podpowiedź.',
    hintWillTell: 'Zapytaj silnik o najlepszy ruch. Rywal się o tym dowie.',
    hintAria: 'Poproś o podpowiedź',
    resignConfirm: 'Poddać partię?',
    resignAria: 'Poddaj partię',
    drawOffered: 'Rywal proponuje remis.',
    drawOfferedHint: 'Przyjmij lub odrzuć poniżej.',
    chat: 'Czat',
    chatDialog: 'Czat partii',
    chatClose: 'Zamknij czat',
    chatEmpty: 'Przywitaj się z rywalem.',
    messageActions: 'Zgłoś lub zablokuj: {nom}',
    report: 'Zgłoś',
    reported: 'Zgłoszono',
    block: 'Zablokuj: {nom}',
    reportedToast: 'Wiadomość zgłoszona. Dziękujemy: administrator ją przeczyta.',
    reportFailed: 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie.',
    blockedToast: 'Nie zobaczysz już wiadomości od: {nom}.',
    blockedLine: 'Blokada: {nom}. Wiadomości są ukryte.',
    unblock: 'Odblokuj',
    chatPlaceholder: 'Wiadomość…',
    chatAria: 'Wiadomość na czacie',
    chatSend: 'Wyślij',
    waitingOpponent: 'Czekamy na rywala…',
    waitingOpponentHint:
      'Udostępnij adres tej strony. Partia zacznie się, gdy tylko rywal dołączy.',
    copyLink: 'Skopiuj link',
    coachPanel: 'Trener',
    aboutMove: 'O ruchu {coup} ·',
  },

  appariement: {
    row: 'Znajdź przeciwnika',
    rowDetail: 'Ktoś, kto właśnie szuka tego samego tempa. Bez wysyłania linku.',
    rowImpossible: 'Wyszukiwanie działa na żywo: wybierz tempo w minutach.',
    title: 'Znajdź przeciwnika',
    intro: 'Wybierz tempo: zagrasz z pierwszą osobą, która szuka tego samego.',
    timeControl: 'Szukane tempo',
    categoryNote: '{categorie}. Rankingowa, jeśli obie strony są zalogowane, inaczej towarzyska.',
    search: 'Szukaj',
    back: 'Wstecz',
    searching: 'Szukanie przeciwnika…',
    searchingHint: 'Tempo {cadence}. Im dłużej czekasz, tym większa dopuszczalna różnica rankingu.',
    elapsed: 'Czekasz: {duree}',
    cancel: 'Anuluj',
    found: 'Znaleziono przeciwnika: {pseudo}',
    errors: {
      badTimeControl: 'To tempo nie jest dostępne w szybkim kojarzeniu.',
      queueFull: 'Zbyt wiele osób teraz szuka. Spróbuj za chwilę.',
      replaced: 'Wyszukiwanie przeszło do innej karty.',
    },
  },

  lichess: {
    title: 'Graj na Lichess',
    intro: 'Prawdziwi rywale bez opuszczania tej szachownicy.',
    blurb: 'Prawdziwi rywale o każdej porze, z darmowym kontem Lichess.',
    detail: '10 do 30 minut · towarzyska lub rankingowa',
    link: 'Połącz moje konto Lichess',
    linkHint: 'Lichess jest darmowy i bez reklam. Zapyta o zgodę tylko raz.',
    signUp: 'Nie masz konta? Załóż je',
    linkedAs: 'Połączono z {pseudo}',
    unlink: 'Odłącz',
    linkErrors: {
      refusee: 'Odmówiono dostępu. Konto nie jest połączone.',
      echec: 'Połączenie się nie udało. Spróbuj ponownie.',
      expiree: 'Zgoda wygasła. Połącz konto ponownie.',
      appli: 'Zaktualizuj aplikację, aby połączyć konto.',
    },
    ongoing: 'Twoje trwające partie',
    stakes: 'Rodzaj partii',
    ratedHint: 'Liczy się do rankingu Lichess.',
    noHelp: 'Bez trenera i podpowiedzi: takie są zasady Lichess.',
    searchErrors: {
      reseau: 'Lichess nie odpowiada. Sprawdź połączenie.',
      attendre: 'Lichess prosi o przerwę. Spróbuj za minutę.',
      refus: 'Lichess odrzucił wyszukiwanie. Może trwa inna twoja partia.',
      personne: 'Na razie nikogo. Spróbuj ponownie albo zmień tempo.',
    },
    newSearch: 'Nowe wyszukiwanie',
    notFound: 'Tej partii nie da się tu rozegrać.',
    firstMove: 'Twój ruch: zagraj wkrótce',
    reconnecting: 'Ponowne łączenie z Lichess…',
    moveFailed: 'Ruch nie dotarł. Zagraj go jeszcze raz.',
    actionFailed: 'Lichess tego nie przyjął. Spróbuj ponownie.',
    claimWin: 'Zażądaj wygranej',
    abort: 'Anuluj partię',
    aborted: 'Partia anulowana, bez konsekwencji.',
  },

  friendGame: {
    title: 'Zagraj z kimś',
    spectating: 'Oglądasz tę partię. Możesz pisać na czacie, ale nie grać.',
    spectatingWithOthers:
      'Oglądasz tę partię, widzowie: {n}. Możesz pisać na czacie, ale nie grać.',
    introLive: 'Wybierz tempo, a potem wyślij link lub rzuć wyzwanie komuś z kontaktów.',
    introDays:
      'Jeden ruch co {jours} dni. Oboje potrzebujecie konta: partia musi móc na was czekać.',
    introOneDay: 'Jeden ruch dziennie. Oboje potrzebujecie konta: partia musi móc na was czekać.',
    timeControl: 'Tempo gry',
    timeControlHint: '„3 | 2” to 3 minuty na start i 2 sekundy więcej za każdy twój ruch.',
    orOverDays: 'Albo przez kilka dni',
    daysShort: 'kor.',
    dayUnit: '{n} d',
    sendLink: 'Wyślij link do partii',
    sendLinkDetail: 'Partia z kimkolwiek. Rywal nie potrzebuje konta: klika i gra.',
    sendLinkImpossible: 'Do partii na kilka dni wybierz kogoś ze swojej listy.',
    inviteSomeone: 'Zaproś kogoś',
    inviteSomeoneDetail: 'Wyślij link: po rejestracji od razu jesteście znajomymi.',
    signInToChallenge: 'Zaloguj się, by wyzwać znajomego',
    signInToChallengeDetail:
      'Bez konta partia przez link działa świetnie, ale nie ma listy znajomych.',
    yourFriends: 'Twoi znajomi',
    nobodyYet: 'jeszcze nikogo',
    manageBook: 'Zarządzaj listą',
    emptyBookBefore: 'Twoja lista jest pusta. Wyślij link z zaproszeniem albo',
    emptyBookLink: 'znajdź kogoś po nazwie',
    emptyBookAfter: '(jeśli ma już konto).',
    online: 'online',
    offline: 'offline',
    challenge: 'Wyzwij',
    yourColour: 'Twój kolor',
    colourRandom: 'Losowo',
    colourWhite: 'Białe',
    colourBlack: 'Czarne',
    colourNote: 'Rywal dostaje drugi kolor. Po otwarciu partii już się nie zmienia.',
    guestName: 'Twoje imię (opcjonalnie)',
    guestNameHint: 'Tylko po to, by rywal wiedział, z kim gra.',
    ratedLabel: 'Partia rankingowa',
    ratedHint: 'Zmienią się oba rankingi. Oboje potrzebujecie konta.',
    noAccountBefore:
      'Grasz bez konta: partia zadziała, ale nie liczy się do rankingu i nie da się jej potem znaleźć.',
    noAccountLink: 'Zaloguj się lub załóż konto',
    noAccountAfter: '— nazwa, hasło i gotowe.',
    categoryNote:
      'Kategoria zależy od tego, ile trwałaby partia na czterdzieści ruchów: poniżej trzech minut bullet, poniżej ośmiu blitz, poniżej dwudziestu pięciu szybkie, dłużej klasyczne. Każda ma własny ranking.',
    ready: 'Partia jest gotowa',
    readyHint: 'Wyślij ten link rywalowi. Partia zacznie się, gdy go otworzy.',
    enterGame: 'Wejdź do partii',
    rated: 'Rankingowa',
    casual: 'Towarzyska',
    shareTitle: 'Partia szachów na Le Coup Parfait',
    shareText: 'Zagrajmy partię!',
    inviteTitle: 'Dołącz do mnie na Le Coup Parfait',
    inviteText: 'Zagraj ze mną w szachy.',
    linkCopied: 'Link skopiowany',
    linkCopiedHint: 'Wyślij go rywalowi.',
    inviteCopied: 'Link z zaproszeniem skopiowany',
    copyFailed: 'Nie udało się skopiować',
    copyFailedHint: 'Zaznacz link i skopiuj ręcznie.',
    challengeFailed: 'Wyzwanie się nie udało.',
    challengeSent: 'Wysłano wyzwanie: {pseudo}.',
    challengeSentHint: 'Czekamy na odpowiedź.',
    createFailed: 'Nie udało się utworzyć partii.',
    started: 'Partia rozpoczęta.',
    startedHint: 'Kolory zostały wylosowane.',
    serverUnreachable: 'Serwer jest niedostępny.',
  },

  board3d: {
    noWebgl:
      'Ta przeglądarka nie oferuje akceleracji grafiki. W 2D grasz dokładnie tę samą partię.',
    switchTo2d: 'Przejdź do 2D',
    contextLost: 'Urządzenie odebrało pamięć graficzną. Partia trwa dalej, nic nie przepadło.',
    backTo2d: 'Wróć do 2D',
  },

  vision: {
    mistakes: 'Błędy: {n}',
    mistakesOne: 'Błędy: {n}',
    intro:
      'Pada nazwa pola, a ty w nie klikasz. Trzydzieści sekund. Dopóki musisz szukać „f6”, ten czas odbierasz liczeniu wariantów.',
    foundAndAccuracy: 'znalezionych pól · dokładność {taux}%',
    over: 'Koniec rundy.',
    ready: 'Zaczynamy? Pierwsze pole pojawi się tutaj.',
    time: 'Czas',
    found: 'Znalezione',
    record: 'Rekord',
    fromBlack: 'Widok od strony czarnych',
    fromBlackHint:
      'Inne ćwiczenie, i to którego najczęściej brakuje: swoją stronę znasz na pamięć, drugiej nigdy.',
    noPenalty:
      'Błąd nie zabiera czasu: chodzi o odruch, a nie o presję. Celuj w trzydzieści pól w trzydzieści sekund.',
  },

  next: {
    dailyWorth: 'To samo dla wszystkich na twoim poziomie, warte {xp} z {total} punktów dnia. ',
    careerChapter: 'Kariera · rozdział {n}',
    someoneWaits: 'Ktoś na ciebie czeka',
    yourTurnAgainst: 'Twój ruch, przeciwnik: {adversaire}',
    opponentOnline: 'Jest online, przy szachownicy.',
    opponentOffline: 'Połączenie zerwane, ale partia nadal trwa.',
    playMyMove: 'Wykonaj ruch',
    gamesWaiting: 'Partie czekające na twój ruch: {n}',
    oneGameWaiting: 'Partia czeka na twój ruch',
    correspondenceDetail: 'Korespondencyjnie gra się, kiedy się chce — ale się gra.',
    goThere: 'Przejdź',
    gameInProgress: 'Trwająca partia',
    gameContinues: 'Twoja partia trwa, przeciwnik: {adversaire}',
    gameWaitsOpponent: 'Twoja partia czeka na przeciwnika',
    thinking: 'Przeciwnik myśli. Twoje miejsce jest zachowane.',
    nobodyOpened: 'Nikt jeszcze nie otworzył twojego linku.',
    backToBoard: 'Powrót do szachownicy',
    gameLeftOpen: 'Niedokończona partia',
    computerLeftOpen: 'Twoja partia z komputerem pozostała otwarta',
    halfMovesPlayed: 'Rozegranych półruchów: {n}. Czeka na ciebie bez zmian.',
    oneHalfMovePlayed: 'Rozegranych półruchów: {n}. Czeka na ciebie bez zmian.',
    resume: 'Wznów',
    dailyChallenge: 'Zadanie dnia',
    onePositionOnly: 'Jedna jedyna pozycja, do północy',
    otherQuestsWait: 'Poniżej czekają inne misje: {n}.',
    oneOtherQuestWaits: 'Poniżej czeka jeszcze {n} misja.',
    lastQuest: 'To twoja ostatnia misja na dziś.',
    findTheMove: 'Znajdź ruch',
    aDailyQuest: 'Misja dnia',
    pointsOfDay: '{xp} / {total} punktów na dziś.',
    questsLeft: ' Misji do północy: {n}.',
    lastQuestBefore: ' Ostatnia misja przed północą.',
    careerResumes: 'Twoja droga trwa od miejsca, w którym ją przerwano.',
    nothingUrgent: 'Nic pilnego',
    allUpToDate: 'Wszystko zrobione',
    allUpToDateDetail: 'Zadanie rozwiązane, żadna partia nie czeka. Zostaje przyjemność z gry.',
    playAGame: 'Zagraj partię',
  },

  local: {
    flipBoard: 'Obróć szachownicę',
    undoLast: 'Cofnij ostatni ruch',
    gameOver: 'Koniec partii',
    boardTurning: 'Ruch wykonany: szachownica się obraca…',
    turnTo: 'Ruch: {couleur}',
    toMove: 'Na ruchu',
    autoFlip: 'Obrót automatyczny',
    autoFlipHint:
      'Szachownica obraca się po każdym ruchu, by każdy widział ją ze swojej strony. Czeka sekundę, żeby zdążyć zobaczyć ruch. Wygodne, gdy telefon leży między wami.',
  },

  today: {
    title: 'Dziś',
    pointsAria: 'Punkty z dziś',
  },

  myGames: {
    yourUsernameOn: 'twoja nazwa na {service}',
    usernameOn: 'Nazwa w {service}',
    vsComputer: 'Z komputerem',
    local: 'We dwoje na jednym ekranie',
    vsSomeone: 'Z kimś',
    won: 'Wygrana',
    lost: 'Przegrana',
    title: 'Twoje partie',
    hint: 'Partie rozegrane tutaj. Jedno kliknięcie ją wczytuje, zostaje tylko uruchomić analizę.',
    collapse: 'Zwiń listę',
    versus: 'przeciwnik: {nom}',
    someOpponent: 'nieznany',
    level: '· poziom {n}',
    showOthers: 'Pokaż pozostałe partie: {n}',
  },

  moveReport: {
    analysingProgress: 'analiza {n}/{total}',
    centipawnsLost: 'Stracone centypiony: {n}',
    title: 'Jakość ruchów',
    acplTitle: 'Średnia strata na ruch w centypionach: pion jest wart sto.',
    hideDetail: 'Ukryj szczegóły',
    showDetail: 'Pokaż szczegóły ruch po ruchu',
  },

  guided2: {
    foundIt: 'Znalezione: to był ten ruch.',
    startPosition: 'Pozycja początkowa. Naciśnij „Dalej”, żeby zacząć.',
    otherSide: 'Zobacz szachownicę z drugiej strony',
    seeAnswer: 'Zobacz odpowiedź',
    endOfGame: 'Koniec partii',
    skip: 'Pomiń',
    next: 'Dalej',
  },

  next2: {
    title: 'I co teraz?',
    andMistakes: ' poważne błędy: {n}.',
    andOneMistake: ' poważne błędy: {n}.',
    noSeriousMistake: ' bez poważnego błędu, ale i bez dokładności.',
    phaseLine: '{phase}: dokładność {taux}%, ruchy: {coups},{suite}',
    costliestPhase: 'Ta faza kosztowała cię najwięcej.',
    whereItRecurs: 'Pozycje, w których ten motyw wraca',
    whatProgresses: 'Co pozwala robić postępy na twoim poziomie',
  },

  guided: {
    lostGround: 'Tutaj pozycja się pogorszyła. Znajdź coś lepszego.',
    tryFirst: 'Zagraj wprost na szachownicy ruch, który należało zagrać.',
    trySecond: 'Nie ten. Zobacz, czym grozi przeciwnik i co jest bez obrony.',
    tryMore: 'Wciąż nie, próby: {n}. Odpowiedź czeka, jeśli wolisz ją zobaczyć.',
  },

  career2: {
    pointsSuffix: 'pkt kariery',
    pointsAria: 'Punkty kariery: {n}',
    pointsBefore: '{n} pkt do rangi {rang}',
    rankProgress: 'Postęp w randze',
    lastRank: 'Ostatnia ranga: wyżej nie ma nic.',
    oldScale:
      'Punkty zapisane według wcześniejszej skali, których powyższe zestawienie nie potrafi odtworzyć.',
    dayPointsNote:
      '„Punkty z dzisiaj” na karcie Dzisiaj to inny licznik: liczą zadania dnia, z {total}, i zerują się o północy.',
    seeCareerMap: 'Zobacz mapę kariery',
    scale:
      'Lekcja daje {lecon}, zadanie kariery {puzzle}, wygrana w pojedynku {victoire}. Ukończony rozdział przynosi {chapitre} i jeszcze {etoile} za gwiazdkę, a gwiazdki zdobywa się, radząc sobie {sansAide}.',
    noHelp: 'bez pomocy',
    xpLines: {
      lecon: 'ukończone lekcje',
      leconOne: 'ukończona lekcja',
      puzzle: 'rozwiązane zadania',
      puzzleOne: 'rozwiązane zadanie',
      victoire: 'wygrane pojedynki',
      victoireOne: 'wygrany pojedynek',
      chapitre: 'ukończone rozdziały',
      chapitreOne: 'ukończony rozdział',
      etoile: 'zdobyte gwiazdki',
      etoileOne: 'zdobyta gwiazdka',
    },
    steps: {
      lecon: 'Lekcja',
      leconDetail: 'Od dwóch do pięciu minut, na szachownicy',
      puzzles: 'Trening',
      puzzlesDetail: 'Zadania na ten temat: {n}',
      puzzlesDetailOne: 'Zadania na ten temat: {n}',
      duel: 'Pojedynek',
      duelDetail: 'Potrzebne wygrane: {n}',
      duelDetailOne: 'Potrzebne wygrane: {n}',
      bilan: 'Podsumowanie',
    },
    nextLesson: 'Zacznij lekcję',
    nextPuzzles: 'Do zadań',
    morePuzzles: 'Pozostałe zadania: {n}',
    morePuzzlesOne: 'Pozostałe zadania: {n}',
    nextDuel: 'Zmierz się z przeciwnikiem',
    moreDuel: 'Jeszcze jedna wygrana',
    pointsTowards: '{acquis} / {requis} punktów do rangi {rang}',
    maxRank: 'Najwyższa ranga osiągnięta',
    pointsWord: 'punkty',
    newRank: 'Nowa ranga: {rang}',
    starsOutOf3: 'Gwiazdki: {n}/3',
    starsOutOf3One: 'Gwiazdki: {n}/3',
  },

  moves: {
    start: 'Początek',
    previous: 'Poprzedni ruch',
    stopPlayback: 'Zatrzymaj odtwarzanie',
    playThrough: 'Odtwórz partię',
    playThroughLong: 'Odtwórz partię ruch po ruchu',
    list: 'Lista ruchów',
    empty: 'Tutaj pojawią się wykonane ruchy.',
    reviewGroup: 'Przejrzyj ruchy',
    firstMove: 'Pierwszy ruch (Home)',
    previousArrow: 'Poprzedni ruch (strzałka w lewo)',
    nextArrow: 'Następny ruch (strzałka w prawo)',
    lastMove: 'Ostatni ruch (End)',
  },

  gate: {
    stillFree:
      'Gra, nauka, zadania i analiza partii pozostają całkowicie wolne, bez zakładania czegokolwiek. Konto jest darmowe: nazwa, hasło, a adres e-mail jest opcjonalny.',
    lookAnyway: 'I tak zobacz',
  },

  appli: {
    title: 'Aplikacja na Androida',
    intro:
      'Le Coup Parfait w telefonie: ikona na ekranie głównym, pełny ekran i żadnej przeglądarki.',
    download: 'Pobierz aplikację',
    fileLine: 'Wersja {version} · plik APK na Androida',
    installTitle: 'Instalacja',
    step1:
      'Na telefonie z Androidem dotknij „Pobierz aplikację”. Jeśli przeglądarka ostrzeże, że taki plik może być szkodliwy, potwierdź pobieranie.',
    step2:
      'Otwórz plik le-coup-parfait.apk z powiadomienia o pobraniu albo w aplikacji Pliki, w folderze Pobrane.',
    step3:
      'Za pierwszym razem Android blokuje aplikacje spoza Sklepu Play: dotknij „Ustawienia”, włącz „Zezwalaj z tego źródła” i wróć.',
    step4: 'Dotknij „Zainstaluj”. Na ekranie głównym pojawi się skoczek.',
    fromComputer: 'Przy komputerze? Otwórz tę stronę w telefonie.',
    iphone:
      'Na iPhonie i iPadzie nie ma pliku: dodaj stronę do ekranu początkowego w Safari, przyciskiem udostępniania, a potem „Do ekranu początkowego”.',
    updatesTitle: 'Aktualizacje',
    updatesContent:
      'Treść aktualizuje się sama: aplikacja pokazuje stronę na żywo, a każda nowość pojawia się od razu.',
    updatesShell:
      'Sama aplikacja zmienia się rzadziej. Gdy wychodzi nowa wersja, proponuje ją i instaluje na starej: konto, partie i ustawienia zostają.',
    notificationsTitle: 'Powiadomienia',
    notificationsInApp:
      'Aplikacja powiadamia jak każda inna: zaproszenie do gry, prośba o znajomość, ruch w grze korespondencyjnej, zadanie dnia. Włącz je w Ustawieniach, w karcie Powiadomienia.',
    yourApp: 'Twoja aplikacja',
    installedVersion: 'Wersja {version}',
    upToDate: 'Aktualna',
    newVersion: 'Wersja {version} jest gotowa.',
    update: 'Aktualizuj',
    auto: 'Automatyczna aktualizacja',
    updatesByPlay: 'Aktualizacje przychodzą przez Sklep Play, jak w innych aplikacjach.',
    autoHint:
      'Gdy wychodzi nowa wersja, aplikacja sama ją pobiera i otwiera instalator. Android zawsze prosi o potwierdzenie.',
    stepAuthorize:
      'Zezwól „Le Coup Parfait” na instalowanie aplikacji i wróć tutaj: aktualizacja ruszy dalej sama.',
    stepDownload: 'Pobieranie aktualizacji…',
    stepDownloadPercent: 'Pobieranie aktualizacji… {pourcentage}%',
    stepInstaller: 'Potwierdź aktualizację w oknie Androida.',
    stepError: 'Nie udało się pobrać aktualizacji. Sprawdź połączenie i spróbuj ponownie.',
    signInTitle: 'Powiadomienia na tym telefonie',
    signInBlurb:
      'Zaloguj się w aplikacji: otrzymasz zaproszenia, ruchy korespondencyjne i przypomnienie o zadaniu dnia.',
    bannerTitle: 'Nowa wersja aplikacji',
    bannerBlurb: 'Wersja {version} zainstaluje się na tej: konto i partie zostają.',
  },

  suppressionCompte: {
    title: 'Usuń swoje konto',
    intro: 'To nieodwracalne: nie ma powrotu.',
    erased:
      'Co zostanie usunięte: adres e-mail, hasło, postępy, analizy i studia, znajomi, wyzwania, powiadomienia, ranking i jego historia.',
    kept: 'Co zostaje: twoje partie pod anonimową nazwą (joueur-…), bo należą też do rywali. Nic w nich nie wskazuje już na twoje konto.',
    password: 'Twoje hasło',
    confirmName: 'Wpisz swoją nazwę, {pseudo}, aby potwierdzić',
    button: 'Usuń moje konto na zawsze',
    done: 'Konto zostało usunięte. Do zobaczenia!',
    signedOut: 'Najpierw się zaloguj: usunięcie potwierdza się hasłem.',
    admin:
      'Konta administratora nie usuniesz stąd: jego nazwa daje uprawnienia i dostałby je ten, kto ją potem zajmie.',
    forgot: 'Nie pamiętasz hasła? Najpierw je odzyskaj, potem tu wróć.',
    link: 'Usuń moje konto',
  },

  confidentialite: {
    title: 'Polityka prywatności',
    intro:
      'Co Le Coup Parfait o tobie wie, dlaczego, jak długo i jak to wszystko usunąć. Bez reklam, bez mierzenia oglądalności, bez odsprzedaży: niczego takiego tu nie ma.',
    updated: 'Zaktualizowano: {date}',
    whoTitle: 'Kto odpowiada',
    who: 'Ta strona to instancja Le Coup Parfait, wolnego oprogramowania. Prowadzi ją administrator i tylko on ma dostęp do serwera i jego bazy danych.',
    contact: 'W sprawie swoich danych pisz: {contact}.',
    contactUnknown: 'W sprawie swoich danych napisz do administratora tej instancji.',
    withoutAccountTitle: 'Bez konta',
    withoutAccount:
      'Możesz grać, uczyć się i analizować bez konta. Ustawienia i postępy zostają wtedy w twojej przeglądarce: serwer ich nie widzi. Zapisywane jest jedno ciasteczko, dla języka, aby komunikaty serwera były we właściwym (rok).',
    accountTitle: 'Z kontem',
    accountPublic:
      'Nazwa użytkownika, awatar, rankingi, statystyki i ostatnie partie. Są publiczne: tak działa ranking graczy.',
    accountPassword: 'Skrót hasła, nigdy samo hasło.',
    accountGoogle:
      'Jeśli logujesz się przez Google: identyfikator konta Google i, jeśli jest potwierdzony, adres e-mail. Google wie z kolei, że logujesz się do Le Coup Parfait.',
    accountEmail: 'Adres e-mail, jeśli go podasz: służy tylko do odzyskania hasła.',
    accountProgress:
      'Twoje partie, postępy (lekcje, zadania, kariera, wyzwanie dnia), zapisane analizy i studia, konta śledzone przez trenera, znajomi i wyzwania.',
    accountSessions:
      'Twoje sesje z nazwą przeglądarki, by dało się rozpoznać urządzenia, oraz ciasteczko podtrzymujące zalogowanie (30 dni).',
    notificationsTitle: 'Powiadomienia',
    notifications:
      'Jeśli je włączysz, urządzenie zostaje zarejestrowane z twoją strefą czasową, aby codzienne przypomnienie przychodziło o właściwej porze. W przeglądarce treść jest zaszyfrowana tylko dla niej: Google, Mozilla lub Apple przekazują ją, nie mogąc jej odczytać. W aplikacji Android przechodzi przez Firebase Cloud Messaging firmy Google, które może odczytać tytuł i tekst, na przykład „Ktoś zaprasza cię do gry”. „Nie odbieraj więcej” usuwa rejestrację.',
    outsideTitle: 'Co opuszcza serwer',
    outsideTablebase:
      'Końcówki z najwyżej siedmioma figurami: do tablic końcówek Lichess trafia tylko pozycja.',
    outsideImport: 'Import partii: wpisana nazwa użytkownika trafia do chess.com lub Lichess.',
    outsideLichess:
      'Gra na Lichess, jeśli połączysz konto: przeglądarka rozmawia bezpośrednio z Lichess, które widzi twoje partie i adres IP. Upoważnienie zostaje na twoim urządzeniu i nigdy nie trafia na ten serwer. „Odłącz” je cofa.',
    outsideCoach:
      'Trener, jeśli pozwolisz mu śledzić konto: twoja nazwa z Chess.com lub Lichess jest tu przechowywana, a nasz serwer regularnie czyta tam twoje partie, dopóki tego nie zatrzymasz.',
    outsideAi:
      'Asystent AI, jeśli go skonfigurujesz: pozycja lub ruchy, analiza i twoje pytanie trafiają do wybranego dostawcy (OpenAI, Anthropic, Google, Mistral, OVHcloud…), bez nazw graczy. Klucz, jeśli jest potrzebny, przechodzi przez ten serwer, który go nie przechowuje ani nie zapisuje w żadnym dzienniku. Model lokalny, jak Ollama, wywołuje bezpośrednio przeglądarka.',
    outsideEmail: 'E-maile do odzyskania hasła, wysyłane na twój adres.',
    outsideVoice:
      'Synteza mowy w przeglądarce może, zależnie od systemu, korzystać z usługi online. Własny głos serwera zostaje na serwerze.',
    outsideNothingElse:
      'Nic więcej: żadna czcionka, skrypt ani obraz nie są ładowane z innej strony.',
    chatTitle: 'Czat w partiach',
    chat: 'Wiadomości z partii na żywo są przechowywane tylko w czasie jej trwania. Zgłoszona wiadomość zostaje zapisana z nazwą autora, aby administrator mógł ją przeczytać, i usunięta najpóźniej po 90 dniach. Zablokowani gracze zostają w twojej przeglądarce.',
    retentionTitle: 'Jak długo',
    retention:
      'Dane pozostają, dopóki istnieje konto. Sesje wygasają po 30 dniach. Kopia bazy powstaje codziennie i jest trzymana 14 dni: usunięte dane znikają więc całkowicie po dwóch tygodniach.',
    deleteTitle: 'Usuń swoje konto',
    delete:
      'Konto możesz usunąć w każdej chwili, z profilu lub z osobnej strony, w aplikacji i w przeglądarce. Wszystko, co należy tylko do ciebie, zostaje skasowane. Partie, które należą też do rywali, pozostają pod anonimową nazwą, bez niczego, co wskazuje na ciebie.',
    rightsTitle: 'Twoje prawa',
    rights:
      'Możesz poprosić o kopię swoich danych, ich poprawienie lub usunięcie, pisząc na podany wyżej kontakt. W razie sporu możesz też zwrócić się do organu ochrony danych.',
  },

  horsLigne: {
    title: 'Brak połączenia',
    pageNeedsNetwork: 'Ta strona go potrzebuje. Tymczasem możesz użyć:',
    stillWorks: 'Co działa bez połączenia',
    retry: 'Spróbuj ponownie',
    ratedNeedsNetwork: 'Partie rankingowe wymagają połączenia.',
    engineTakesOver: 'Brak połączenia: komputer gra dalej na silniku twojego urządzenia.',
    settingTitle: 'Bez połączenia',
    settingBlurb: 'Lekcje, twoje debiuty i partie z komputerem, nawet w pociągu.',
    ready: 'Gotowe',
    downloading: 'Pobieranie… {n}%',
    failed: 'Pobieranie przerwane. Spróbuj ponownie.',
    download: 'Pobierz',
    downloadSize: 'Pobierz ({mo} MB)',
  },

  installDesktop: {
    title: 'Na twoim komputerze',
    intro:
      'Ikona na pulpicie i osobne okno, bez kart i paska adresu. Nic do pobrania: to ta sama strona.',
    button: 'Zainstaluj na tym komputerze',
    done: 'Zainstalowano: Le Coup Parfait czeka na pulpicie.',
    chrome: 'Chrome lub Edge: kliknij ikonę instalacji po prawej stronie paska adresu.',
    safari: 'Safari na Macu: menu Plik, potem „Dodaj do Docka”.',
    firefox: 'Firefox nie instaluje stron: otwórz tę stronę w Chrome lub Edge.',
  },

  install: {
    alreadyDone: 'Już zrobione: czytasz to w zainstalowanej aplikacji.',
    ios: 'Na iPhonie i iPadzie: „Udostępnij”, potem „Do ekranu początkowego”. To włącza też powiadomienia.',
    blurb:
      'Ikona na ekranie głównym, pełny ekran, bez paska adresu i bez pobierania ze sklepu: to ta sama strona.',
    manual: 'Poszukaj „Zainstaluj” lub „Dodaj do ekranu głównego” w menu przeglądarki.',
  },

  leaderboard: {
    unavailable: 'Ranking niedostępny',
    unavailableHint: 'Zaraz wróci. Reszta strony działa.',
    empty: 'W rankingu nie ma jeszcze nikogo',
    intro:
      'Ranking Glicko-2, jak na dużych platformach. Aby się tu znaleźć, potrzebujesz partii: {n}.',
    gamesAndWinRate: 'Partie: {n} · wygrane: {taux}%',
    emptyHint:
      'Aby się tu znaleźć, rozegraj partii rankingowych w tym tempie: {n}. Konto muszą mieć obaj gracze.',
    conservativeBefore: 'Kolejność ustala',
    conservativeStrong: 'ostrożny ranking',
    conservativeAfter:
      ' — odejmuje się dwa odchylenia standardowe. Po trzech wygranych poziom gracza jest wciąż niepewny, więc pierwsze miejsce nie przychodzi od razu. Regularna gra zmniejsza niepewność i pozwala awansować.',
    provisionalNote:
      'Znak zapytania oznacza ranking tymczasowy: jeszcze mocno się zmienia. Potrzeba około dziesięciu partii, a z rywalami dalekimi od twojego poziomu więcej.',
  },

  verify: {
    alreadyDoneText: 'Adres {pseudo} był już potwierdzony. Nie trzeba nic więcej robić.',
    thanksText:
      'Dziękujemy, {pseudo}. Adres posłuży do odzyskania utraconego hasła i do niczego więcej.',
    incompleteLink: 'Ten link jest niepełny.',
    serverUnreachable: 'Serwer jest niedostępny.',
    alreadyDone: 'To już zrobione',
    confirmed: 'Adres potwierdzony',
    accountWorks: 'Konto działa: pozostaje tylko potwierdzić adres.',
  },

  stakesList: {
    pageIntro:
      'Debiuty ({n}) wyjaśnione przez cel, a nie warianty: idea, struktura pionów, plan każdej strony i pułapka z pierwszych dziesięciu ruchów.',
    afterE4: 'Po 1.e4',
    afterE4Sub: 'Centrum zajęte od razu i sześć sposobów odpowiedzi.',
    afterD4: 'Po 1.d4',
    afterD4Sub: 'Wolniejsze, bardziej zamknięte, z planami na trzydzieści ruchów.',
    noCentrePawn: 'Bez piona w centrum',
    noCentrePawnSub: 'Partia angielska i debiut Rétiego: centrum kontrolujesz z daleka, figurami.',
    title: 'O co chodzi w debiutach',
    intro:
      'Żadnych wariantów na pamięć. Dziesięć ruchów teorii nic nie da, jeśli w jedenastym nie wiesz, czego chcesz, a rywal prawie zawsze opuszcza książkę w czwartym. Zostaje plan: trzy zdania na debiut, ważne przez całą partię.',
    searchPlaceholder: 'Szukaj debiutu, kodu ECO, pułapki…',
    searchAria: 'Szukaj w kartach debiutów',
    noMatch:
      'Żadna karta nie pasuje do „{recherche}”. Eksplorator zna wszystkie 3810 nazwanych debiutów.',
    explorerNote:
      'Nie ma twojego debiutu? Eksplorator zna ich 3810, rozpoznaje je przy przestawieniu ruchów i podaje statystyki według poziomu.',
  },

  game: {
    timeLeftOf: 'Pozostały czas: {nom}',
    writesToYou: '{nom} pisze do ciebie',
    unreadMessages: 'Nieprzeczytanych wiadomości: {n}',
    unreadMessagesOne: 'Nieprzeczytanych wiadomości: {n}',
    yourTurn: 'Twój ruch',
    opponentTurn: 'Przeciwnik myśli…',
    thinking: 'Myśli…',
    check: 'Szach!',
    checkmate: 'Mat',
    stalemate: 'Pat — remis',
    draw: 'Remis',
    resign: 'Poddaj się',
    offerDraw: 'Zaproponuj remis',
    drawOffered: 'Remis zaproponowany',
    acceptDraw: 'Przyjmij remis',
    declineDraw: 'Odrzuć',
    takeback: 'Cofnij ruch',
    takebackRequested: 'Poproszono o cofnięcie',
    rematch: 'Rewanż',
    newGame: 'Nowa partia',
    flipBoard: 'Obróć szachownicę',
    analyse: 'Przeanalizuj partię',
    moves: 'Ruchy',
    captured: 'Zbite bierki',
    hint: 'Podpowiedź',
    showThreats: 'Pokaż zagrożenia',
    youWon: 'Wygrałeś!',
    youLost: 'Przegrałeś',
    itsADraw: 'Remis',
    byCheckmate: 'przez mata',
    byResignation: 'przez poddanie',
    byTimeout: 'na czas',
    byStalemate: 'przez pata',
    byRepetition: 'przez powtórzenie pozycji',
    byFiftyMoves: 'przez regułę pięćdziesięciu posunięć',
    byInsufficientMaterial: 'niewystarczający materiał',
    ratingChange: 'Ranking',
    over: {
      whiteWins: 'Białe wygrywają',
      blackWins: 'Czarne wygrywają',
      win: 'Zwycięstwo!',
      loss: 'Porażka',
      draw: 'Remis',
      close: 'Zamknij',
      against: 'przeciwnik: {adversaire}',
      moveCount: 'ruchów: {n}',
      moveCountOne: 'ruchów: {n}',
      share: 'Udostępnij',
      shareWin: 'Wygrywam w szachy, przeciwnik: {adversaire} ({coups}). Twoja kolej!',
      shareLoss: '{adversaire} wygrywa ze mną w szachy ({coups}). Potrafisz lepiej?',
      shareDraw: 'Remis, przeciwnik: {adversaire} ({coups}). Potrafisz lepiej?',
      shareLocal: 'Partia szachów zakończona ({coups}). Zagramy?',
      shareCopied: 'Wynik skopiowany',
      shareCopiedHint: 'Wklej go, gdzie chcesz.',
      shareFailed: 'Nie udało się skopiować',
      notRated: 'Partia nierankingowa:',
      timeoutNoMate: 'czas minął, ale przeciwnik nie mógł już dać mata',
      continueUntimed: 'Graj dalej bez zegara',
      continueUntimedHint: 'Wynik na czas zostaje; reszta nie liczy się do statystyk.',
      continuedUntimed: 'Partię wznowiono po końcu: ten wynik nie liczy się do statystyk.',
      rewindMate: 'Wróć przed mata',
      rewindMateHint:
        'Porażka nadal się liczy. Rozegraj końcówkę inaczej i zobacz, co było możliwe. „Cofnij” wraca dalej.',
      pgnEvent: 'Partia Le Coup Parfait',
      seanceTheme: 'Temat sesji',
      seanceNever:
        'Temat nie pojawił się w tej partii. Zdarza się: spróbuj tej samej sesji w innej.',
      seanceFor: 'dla ciebie',
      seanceAgainst: 'przeciw tobie',
      seanceMovesBefore: 'Pojawił się przy twoich ruchach',
      seanceMovesAfter: '— znajdziesz je na liście ruchów albo w analizie.',
      questTitle: 'Misja dnia',
      questDone: '— wykonana',
      questAllDone: 'Wszystkie misje dnia są wykonane.',
      questRemaining: 'Na dziś została {n} misja.',
      questRemainingPlural: 'Misji na dziś: {n}.',
      questTodo: 'Jeszcze nie: potrzebne jest zwycięstwo. Jeszcze jedna partia i gotowe.',
      backToQuests: 'Powrót do misji dnia',
      playAgain: 'Zagraj jeszcze raz',
      backToMenu: 'Powrót do menu',
    },
    reasons: {
      checkmate: 'przez mata',
      stalemate: 'przez pata — król nie jest szachowany, ale żaden ruch nie jest możliwy',
      resign: 'przez poddanie partii',
      timeout: 'na czas',
      draw: 'za obopólną zgodą',
      insufficientMaterial: 'za mało materiału, by dać mata',
      threefold: 'przez trzykrotne powtórzenie pozycji',
      fiftyMoves: 'zgodnie z regułą pięćdziesięciu ruchów',
      aborted: 'partia anulowana',
      abandoned: 'partia porzucona',
    },
    view2D: 'Widok 2D',
    view3D: 'Widok 3D',
    switchView: 'Zmień widok',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nalbo cały PGN, albo pozycja FEN.',
    doneServer: 'Analiza gotowa (silnik na serwerze).',
    doneBrowser: 'Analiza gotowa (silnik w przeglądarce).',
    engineServer: 'Stockfish na serwerze',
    engineBrowser: 'Stockfish w przeglądarce',
    hideWhy: 'Ukryj',
    why: 'Dlaczego?',
    winLossPoints: '−{n} pkt',
    title: 'Analiza',
    pageTitle: 'Analiza z wyjaśnieniami',
    tagShort: 'Ruch po ruchu: co odmieniło partię i co było najlepsze.',
    moveLine: 'Ruch {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} pkt wygranej',
    tagLong:
      'Wklej partię i odkryj ruch po ruchu, co ją odwróciło: najlepszy ruch na szachownicy i wyjaśniony powód.',
    noMove: 'Nie rozpoznano ruchów.',
    noMoveHint: 'Wklej PGN, FEN lub listę ruchów.',
    failed: 'Analiza się nie udała.',
    tryAgainSoon: 'Spróbuj za chwilę.',
    notFound: 'Nie znaleziono analizy.',
    notFoundHint: 'Mogła zostać usunięta.',
    reopenFailed: 'Nie udało się otworzyć tej analizy.',
    handedOverEmpty: 'Przekazana partia nie miała ruchów.',
    handedOverEmptyHint: 'Wklej PGN ręcznie albo zagraj jeszcze raz.',
    clipboardUnavailable: 'Schowek jest niedostępny.',
    clipboardUnavailableHint: 'Wklej tekst ręcznie.',
    onlineGames: 'Twoje partie online',
    onlineGamesHint:
      'Chess.com lub Lichess, wystarczy nazwa użytkownika. Konto nie jest tu potrzebne i nic nie jest zapisywane.',
    gameToAnalyse: 'Partia do analizy',
    halfMoves: 'Półruchy: {n}',
    pastePlaceholder: 'Wklej PGN, listę ruchów lub FEN',
    whichSide: 'Po której jesteś stronie?',
    neitherSide: 'Po żadnej',
    sideHint: 'Wyjaśnienia będą kierowane do tego gracza, także przy ruchach rywala.',
    depthLabel: 'Głębokość analizy',
    depthHint:
      'Głębiej = pewniej, ale wolniej. 18 wystarcza na błędy gracza klubowego; 24, by odróżnić dwa dobre ruchy.',
    handedOverReady:
      'Partia gotowa, twój kolor już ustawiony. Dopasuj głębokość, jeśli chcesz, i uruchom analizę.',
    sharedServer:
      'Silnik bada każdą pozycję na wspólnym serwerze: około trzydziestu sekund na partię. Za darmo i bez limitu, ale maszyna jest jedna.',
    phasePositionsServer: 'Ocena pozycji (silnik na serwerze)',
    phasePositionsBrowser: 'Ocena pozycji (silnik w przeglądarce)',
    phaseWriting: 'Pisanie wyjaśnień',
    abort: 'Przerwij analizę',
    engineNote:
      'Najpierw działa Stockfish na serwerze. Gdy jest niedostępny, analiza trwa w twojej przeglądarce, trochę płycej.',
    pgnEvent: 'Analiza Le Coup Parfait',
    pgnCopied: 'PGN skopiowany',
    pgnCopiedHint: 'Wklej go, gdzie chcesz: zawiera adnotacje.',
    copyRefused: 'Przeglądarka odmówiła kopiowania',
    copyRefusedHint: 'Użyj „PGN”, aby pobrać plik.',
    imageFailed: 'Nie udało się utworzyć obrazu',
    imageFailedHint: 'Przeglądarka nie narysowała pozycji.',
    imageSaved: 'Obraz zapisany',
    imageSavedHint: 'Pozycja z zaznaczonym ostatnim ruchem.',
    gameResult: 'Wynik partii',
    backToDashboard: 'Wróć do przeglądu: wykres, warianty, kluczowe momenty',
    stepByStepTitle: 'Krok po kroku: szachownica, zdanie, przycisk',
    stepByStep: 'Krok po kroku',
    voiceOn: 'Włącz głos',
    voiceOff: 'Wyłącz głos',
    copyPgnTitle: 'Kopiuj PGN z adnotacjami do analizy gdzie indziej',
    downloadPgnTitle: 'Pobierz partię z adnotacjami jako PGN',
    saveImageTitle: 'Zapisz pozycję jako obraz PNG',
    analyseAGame: 'Przeanalizuj partię',
    otherGame: 'Inna partia',
    recommendedLine: 'Zalecany wariant',
    notReplayable: 'Tego ruchu nie da się powtórzyć w tej pozycji: wyjaśnienie byłoby zmyślone.',
    whatYouCouldPlay: 'Co można było zagrać',
    rankTitle: 'Ruch nr {rang} z {total} według silnika',
    moveNotationTitle: 'Ruch w notacji szachowej',
    scoreTitle: 'Ocena po tym ruchu, w pionach. Dodatnia: lepiej stoją białe.',
    engineLineTitle: 'Wariant oczekiwany przez silnik: {coups}',
    playedTitle: 'Twój ruch w partii',
    played: 'zagrany',
    bestTitle: 'Pierwszy wybór silnika w tej pozycji: ten należało zagrać',
    best: 'najlepszy',
    summary: 'Podsumowanie partii',
    accuracy: 'Dokładność',
    noTurningPoint: 'Żaden ruch nie odwrócił partii: przewaga nigdy nagle nie zmieniła strony.',
    keyMoments: 'Kluczowe momenty',
    winner: 'Zwycięzca partii',
    averageLossOf: 'średnia strata: {acpl} setnych piona ·',
    performanceOf: 'poziom gry w tej partii ≈ {elo} Elo',
    performanceTitle:
      'Ile warte są ruchy tej partii, a nie twój ranking. Jeden gruby błąd przegrywa dobrą partię, a słaby rywal zawyża wynik.',
    import: 'Zaimportuj partię',
    importPlaceholder: 'Wklej tu PGN, FEN albo listę ruchów…',
    analyse: 'Uruchom analizę',
    analysing: 'Analizuję…',
    depth: 'Głębokość',
    bestMove: 'Najlepszy ruch',
    yourMove: 'Twój ruch',
    evaluation: 'Ocena',
    evalBar: 'Pasek oceny',
    whyBetter: 'Dlaczego tak jest lepiej',
    engineLines: 'Warianty silnika',
    openingPlayed: 'Rozegrany debiut',
    estimatedLevel: 'Szacowany poziom',
    averageLoss: 'Średnia strata',
    exportPgn: 'Eksportuj do PGN',
    speak: 'Przeczytaj na głos',
    stopSpeaking: 'Zatrzymaj czytanie',
  },

  ia: {
    title: 'Asystent AI',
    optional: 'Opcjonalny. Cała reszta aplikacji działa bez niego.',
    blurbBefore:
      'Wyjaśnienie każdego ruchu pisze sama aplikacja, bez sieci i bez żadnego klucza. Podłączając własne konto, zyskujesz jeszcze jedno:',
    blurbStrong: 'omówienie całej partii i możliwość zadawania własnych pytań',
    blurbAfter: ': „a gdyby zagrać coś innego?”, „dlaczego to pole jest słabe?”.',
    enable: 'Włącz asystenta',
    enableHint: 'Z własnym kontem albo z darmową usługą, która go nie wymaga.',
    provider: 'Dostawca',
    onYourMachine: 'na twoim komputerze',
    keyRequired: 'klucz wymagany',
    keyOptional: 'klucz opcjonalny',
    apiKey: 'Klucz API',
    pasteKey: 'Wklej tu swój klucz',
    keyOptionalPlaceholder: 'Zostaw puste, jeśli usługa go nie wymaga',
    keyStorage:
      'Zapisany tylko w tej przeglądarce: nigdy na naszych serwerach i nigdy nie powiązany z twoim kontem.',
    model: 'Model',
    refreshList: 'Odśwież listę',
    pickModel: '— wybierz model —',
    savedModel: '{modele} (zapisany)',
    noModelLocal: 'Nie wykryto modelu. Uruchom usługę, pobierz model i odśwież.',
    noModelRemote:
      'Wpisz klucz, by zobaczyć listę, albo podaj identyfikator modelu używany przez dostawcę.',
    retiredModel:
      'Ten model należy do wycofanej generacji. Zawiedzie przy pierwszym wywołaniu: wybierz nowszy.',
    seeModels: 'Zobacz modele dostawcy {fournisseur} ↗',
    answerLength: 'Długość odpowiedzi',
    lengthShort: 'bardzo krótka',
    lengthMedium: 'umiarkowana',
    lengthLong: 'obszerna',
    testConnection: 'Sprawdź połączenie',
    testOk: 'odpowiada',
    testKo: 'błąd',
    answers: 'Asystent odpowiada.',
    noAnswer: 'Asystent nie odpowiada.',
    remoteKeyBefore: 'Klucz jest zapisany w tej przeglądarce i wysyłany tylko do',
    remoteKeyMiddle:
      '. Ponieważ przeglądarki zabraniają bezpośredniego wywoływania tych usług, zapytanie',
    remoteKeyStrong: 'przechodzi przez ten serwer',
    remoteKeyAfter:
      ', który przekazuje je dalej, niczego nie zachowując. Na instancji, której nie hostujesz samodzielnie, oznacza to zaufanie do jej gospodarza; usługa lokalna nie ma tej wady.',
    localKeyBefore:
      'Ta usługa działa na twoim komputerze: przeglądarka rozmawia z nią bezpośrednio, a',
    localKeyStrong: 'nic nie przechodzi przez nasze serwery',
    localKeyAfter:
      '. Jeśli wywołanie zawodzi, zwykle trzeba jej pozwolić odpowiadać stronom internetowym (zmienna',
    localKeyEnd: 'dla Ollamy).',
    keysCleared: 'Klucze usunięte z tej przeglądarki.',
    clearKeys: 'Usuń wszystkie moje klucze z tej przeglądarki',
    otherService: 'Inna usługa',
    removeProvider: 'Usuń: {nom}',
    customName: 'Nazwa',
    customUrl: 'Adres API',
    customUrlHint: 'Adres bazowy zgodny z OpenAI, bez „/chat/completions”.',
    customAdd: 'Dodaj',
    addOpenAiService: 'Dodaj usługę zgodną z OpenAI',
    badAddress: 'Nieprawidłowy adres.',
    badAddressHint: 'Na przykład: https://api.groq.com/openai/v1',
    defaultCustomName: 'Usługa zgodna z OpenAI',
    groupFree: 'Darmowe',
    groupAccount: 'Z twoim kontem',
    noKeyNeeded: 'bez klucza',
    freeKey: 'darmowy klucz',
    someModelsFree: 'częściowo darmowe',
    getKey: 'Utwórz klucz u dostawcy {fournisseur} ↗',
    mayLog: 'Ten dostawca może przechowywać darmowe zapytania.',
    nonCommercial: 'Darmowa oferta tylko do użytku niekomercyjnego.',
    keyIsBilled: 'Bez klucza za darmo. Jeśli go podasz, użycie będzie płatne.',
    emptyAnswer:
      'Model nic nie odpowiedział. Spróbuj ponownie albo wybierz inny w ustawieniach asystenta.',
    freeLimit:
      'Osiągnięto darmowy limit tej usługi. Wybierz innego darmowego dostawcę albo spróbuj później.',
    cutShort: 'Odpowiedź urwała się przed końcem.',
    gameTitle: 'Podsumowanie partii przez AI',
    gameInvite:
      'AI przegląda partię na podstawie analizy silnika: co ją rozstrzygnęło i nad czym pracować.',
    gameConnect: 'Podłącz AI',
    gameStart: 'Podsumuj partię',
    gameWarning: 'Napisane przez AI: może się mylić. Rozstrzygają liczby silnika.',
    gameSettings: 'Ustawienia asystenta AI',
    askHabit: 'Który błąd powtarza się najczęściej?',
    askTraining: 'Nad czym pracować w tym tygodniu?',
  },

  commentary: {
    winChancesLost: ' · −{n} pkt szans na wygraną',
    best: 'najlepszy',
    listenWhy: 'Posłuchaj, dlaczego {coup}',
    listenExplanationOf: 'Posłuchaj wyjaśnienia: {coup}',
    playInstead: '{coup} – lepiej tak',
    notReplayable: 'Tego ruchu nie da się powtórzyć w tej pozycji.',
    notReplayableHint: 'Wyjaśnienie byłoby zmyśleniem.',
    placeholder:
      'Tryb komentarza jest włączony. Po każdym ruchu zobaczysz, co można było zagrać: trzy najlepsze opcje i powód każdej z nich.',
    staleBefore: 'O twoim ruchu',
    staleAfter: '– pozycja od tego czasu się zmieniła.',
    check: 'Szach',
    mate: 'Mat',
    review: 'Zobacz jeszcze raz',
    analysing: 'Analiza ruchu…',
    muteVoice: 'Wycisz głos',
    unmuteVoice: 'Włącz głos',
    replayFull: 'Odsłuchaj ponownie całe wyjaśnienie',
    replay: 'Odsłuchaj ponownie wyjaśnienie',
    hideBestMove: 'Ukryj sugerowany ruch na szachownicy',
    showBestMove: 'Pokaż sugerowany ruch na szachownicy',
    bestMoveAria: 'Pokaż sugerowany ruch',
    resume: 'Wznów partię',
    pauseToRead: 'Zatrzymaj, by przeczytać',
    resumeShort: 'Wznów',
    pauseShort: 'Pauza',
    whatYouCouldPlay: 'Co można było zagrać',
    played: 'zagrany',
    yourMoveBest: 'Twój ruch – najlepszy',
    nothingBetter: 'Silnik nie miał nic lepszego.',
    disable: 'Wyłącz tryb komentarza',
    toggleTitle: 'Komentuj każdy ruch na żywo',
    mode: 'Tryb komentarza',
  },

  quality: {
    brilliant: 'Genialny',
    great: 'Jedyny ruch',
    best: 'Najlepszy ruch',
    excellent: 'Znakomity',
    good: 'Dobry ruch',
    book: 'Teoria',
    forced: 'Ruch wymuszony',
    inaccuracy: 'Nieścisłość',
    mistake: 'Błąd',
    blunder: 'Gruby błąd',
    miss: 'Przegapiona okazja',
  },

  legend: {
    aria: 'Co oznaczają strzałki',
    safeWins: 'Zyskujesz materiał',
    safeWinsTitle: 'Ten ruch zyskuje więcej, niż ryzykuje.',
    safeSquare: 'Bezpieczne pole',
    safeSquareTitle: 'Figura nie jest tam atakowana albo jest broniona.',
    evenTrade: 'Równa wymiana',
    evenTradeTitle: 'Tracisz tyle, ile bijesz.',
    losesPiece: 'Tracisz figurę',
    losesPieceTitle: 'Figura zostałaby zbita bez wystarczającej rekompensaty.',
    played: 'Twój ruch',
    playedTitle: 'Twój ostatni ruch.',
    playedBad: 'Twój ruch (błąd)',
    playedBadTitle: 'Zagrany ruch: silnik ocenia go wyraźnie gorzej.',
    best: 'Lepiej tak',
    bestTitle: 'Co warto było zagrać zamiast twojego ruchu w poprzedniej pozycji.',
    hint: 'Podpowiedź',
    hintTitle: 'Ruch z podpowiedzi.',
    look: 'Zwróć uwagę',
    lookTitle: 'To, co pokazuje ci trener.',
    danger: 'Groźba',
    dangerTitle: 'Ruch przeciwnika, na który trzeba uważać.',
    solution: 'Rozwiązanie',
    solutionTitle: 'Oczekiwany ruch.',
    yourMoveNamed: '{coup} – twój ruch',
    insteadNamed: '{coup} – zamiast twojego ruchu',
    playedNamed: '{coup} – zagrany ruch',
    mistakeNamed: '{coup} – błąd',
  },

  learn: {
    title: 'Ucz się',
    subtitle: 'Lekcje prowadzone, w twoim tempie, z szachownicą i głosem.',
    pageTitle: 'Nauka szachów',
    intro:
      'Lekcje: {lecons}, kroki: {etapes} i głos, który wyjaśnia każdy ruch. Możesz zacząć od zera: pierwsza lekcja zaczyna się od pustej szachownicy.',
    yourProgress: 'Twoje postępy',
    lessonsOf: 'Lekcje: {faites} / {total}',
    resumeWhere: 'Wróć do przerwanego miejsca',
    whereToStart: 'Od czego zacząć',
    chapterN: 'rozdział {n}',
    stepOf: 'krok {n} / {total}',
    stepsCount: 'kroki: {n}',
    chaptersCount: 'rozdziały: {n}',
    expandAll: 'Rozwiń wszystko',
    collapseAll: 'Zwiń wszystko',
    chapterHeading: 'Rozdział {n}',
    doneOf: 'zrobione: {faites} / {total}',
    resumable: 'można wznowić',
    totalHours:
      'Łącznie około {n} godz. materiału. Żadna lekcja nie jest zablokowana: idź, dokąd chcesz, w dowolnej kolejności.',
    palierTitle: 'Twój poziom',
    palierBlurb:
      'Program ułożony według tego, co na twoim poziomie kosztuje najwięcej punktów, i motywy, które naprawdę ci umykają.',
    palierDetail: 'Na podstawie rankingu albo testu z dwunastu pozycji',
    principesTitle: 'Zasady i ściągawka',
    principesBlurb:
      'Cztery pytania przed każdym ruchem i zasady trzech faz, każda ze swoim wyjątkiem.',
    principesDetail: 'Ściągawka pojawia się też podczas twoich partii',
    ecouteTitle: 'Słuchaj programu',
    ecouteBlurb:
      'Lekcje czytane na głos, bez dotykania czegokolwiek. Do powtórek przy innych zajęciach.',
    ecouteDetail: 'kroki po kolei: {etapes}',
    seanceTitle: 'Partia treningowa',
    seanceShort: 'partia wokół jednego tematu',
    seanceBlurb:
      'Partia z tematem zapowiedzianym przed startem i podsumowaniem, które wskaże, gdzie się pojawił.',
    seanceDetail: 'Przeciwnik dobrany do twojego poziomu',
    chapters: 'Rozdziały',
    lessons: 'lekcji',
    minutes: 'min',
    start: 'Zacznij',
    resume: 'Wznów',
    completed: 'Ukończona',
    locked: 'Do odblokowania',
    nextLesson: 'Następna lekcja',
    previousLesson: 'Poprzednia lekcja',
    yourTurnToPlay: 'Twoja kolej: zagraj wskazany ruch.',
    correct: 'Dokładnie!',
    tryAgain: 'Nie całkiem — spróbuj jeszcze raz.',
    showMe: 'Pokaż mi',
    replay: 'Zobacz ponownie',
    progress: 'Postęp',
    levels: {
      beginner: 'Początkujący',
      intermediate: 'Średnio zaawansowany',
      advanced: 'Zaawansowany',
    },
  },

  train: {
    title: 'Trening',
    intro:
      'Te same pozycje, cztery sposoby użycia: szukać właściwego ruchu, szybko go rozpoznawać, rozwiązywać jedną dziennie albo zmierzyć swój poziom.',
    puzzles: 'Zadania',
    puzzlesBlurb:
      'Jedna pozycja, jeden ruch do znalezienia. Trudność dopasowuje się do ciebie, a błąd nie zamyka zadania.',
    puzzlesDetail: '6 milionów pozycji · 12 motywów · własny ranking',
    rush: 'Puzzle rush',
    rushBlurb:
      'Jak najwięcej pozycji, zanim skończy się czas. Tu już się nie liczy, tu się rozpoznaje.',
    rushDetail: '3 minuty, 5 minut lub przetrwanie · trzy błędy i koniec rundy',
    daily: 'Wyzwanie dnia',
    dailyBlurb:
      'Jedna pozycja, ta sama dla wszystkich na twoim poziomie. Następna pojawi się o północy.',
    dailyDetail: 'Liczy się do serii i do zadań dnia',
    dailyDone: 'gotowe',
    levelTest: 'Test poziomu',
    levelTestBlurb:
      'Dwanaście pozycji, trudniejszych lub łatwiejszych zależnie od odpowiedzi. Na koniec szacowany poziom i to, nad czym pracować.',
    levelTestDetail: 'Sześć minut · nie zmienia ani Elo, ani rankingu zadań',
  },

  progress: {
    title: 'Postępy',
    intro:
      'Lekcje i kariera do nauki, pozycje do ćwiczeń, materiały pod ręką. Twój poziom podpowie, od czego zacząć.',
    metaDesc: 'Twój poziom, test, lekcje prowadzone, kariera i zadania, wszystko w jednym miejscu.',
    palier: 'Twój poziom',
    palierBlurb: 'Co na twoim poziomie kosztuje najwięcej punktów i jakie motywy ci umykają.',
    palierDetail: 'Na podstawie rankingu albo testu poziomu',
    levelTest: 'Test poziomu',
    levelTestBlurb:
      'Pozycje trudniejsze lub łatwiejsze, zależnie od odpowiedzi. Na końcu poziom i co ćwiczyć.',
    levelTestDetail: 'Nie zmienia ani Elo, ani rankingu zadań',
    lessons: 'Lekcje prowadzone',
    lessonsBlurb: 'Szachownica, głos, który wyjaśnia każdy ruch, i nic nie jest zablokowane.',
    lessonsDetail: 'Lekcje ({n}): od zasad po repertuar otwarć',
    career: 'Kariera',
    careerBlurb: 'Rozdziały do przejścia, każdy z lekcją, zadaniami i pojedynkiem.',
    careerDetail: 'Wymaga konta, żeby zachować postępy',
    puzzles: 'Zadania',
    puzzlesBlurb: 'Jedna pozycja, jeden ruch do znalezienia. Trudność dopasowuje się do ciebie.',
    puzzlesDetail: 'Błąd nie kończy zadania',
    daily: 'Wyzwanie dnia',
    dailyBlurb: 'Ta sama pozycja dla wszystkich na twoim poziomie. Następna pojawi się o północy.',
    dailyDetail: 'Liczy się do twojej serii',
    dailyDone: 'gotowe',
  },

  level: {
    title: 'Test poziomu',
    intro:
      'Dwanaście pozycji, trudniejszych lub łatwiejszych zależnie od odpowiedzi. Na końcu szacowany poziom i to, co ci pomoże.',
    howItWorks: 'Jak to działa',
    how1: 'Jedna pozycja, jeden ruch i dalej. Trafisz: następna będzie trudniejsza, inaczej łatwiejsza. Bez podpowiedzi i drugiej próby.',
    how2: 'Pozycje pochodzą z katalogu Lichess, a ich trudność zmierzono na milionach prób. To nie opinia, lecz pomiar.',
    how3: 'Test nie zmienia rankingu zadań ani Elo. Zajmie sześć minut.',
    lastTest: 'Ostatni test: {elo}, {date}. Powtórzenie zastąpi ten wynik.',
    start: 'Zacznij test',
    seeMyTier: 'Zobacz mój poziom',
    loadFailed: 'Nie udało się wczytać pozycji.',
    serviceDown: 'Usługa zadań jest niedostępna.',
    needsCatalogue: 'Test wkrótce wróci. Tymczasem możesz zagrać partię.',
    levelSetFailed: 'Poziom zmierzony, ale nie udało się ustawić pierwszego przeciwnika.',
    positionOf: 'Pozycja {n} z {total}',
    positionRating: 'ranking {cote}',
    whiteToPlay: 'Ruch białych: znajdź najlepszy ruch.',
    blackToPlay: 'Ruch czarnych: znajdź najlepszy ruch.',
    found: 'Znaleziono',
    missed: 'Pudło',
    theMoveWas: 'Właściwy ruch:',
    nothingToFix:
      'Teraz nie ma czego poprawiać: test mierzy, nie uczy. Ten motyw znajdziesz na liście na końcu.',
    nextPosition: 'Następna pozycja',
    seeMyLevel: 'Zobacz mój poziom',
    whereWeAre: 'Jak idzie pomiar',
    nextAround: 'Następna pozycja, około',
    narrowing: 'Każda odpowiedź zawęża ocenę.',
    yourLevel: 'Twój szacowany poziom',
    foundOf: '{reussies} / {total} znalezionych',
    inGame: 'w partii, mniej więcej: skala rankingu aplikacji',
    range: 'między {bas} a {haut}',
    pickedUp: 'Twój test poziomu został przejęty',
    pickedUpHint: 'Twój ranking startowy to {elo}, a nie zero. Pierwsze partie go skorygują.',
    unknownPosition: 'Nie znaleziono jednej z pozycji testu.',
    incoherentRun: 'Ten przebieg nie wygląda na test zrobiony do końca.',
    onPuzzleScale: 'w skali zadań',
    twoNumbers:
      'Te liczby się różnią i to normalne: zadanie zdradza, że jest co znaleźć, partia nigdy. Pierwsza służy do wyboru przeciwników, druga do ćwiczeń.',
    yourTier: 'Twój poziom',
    firstOpponentBefore: 'Pierwszy proponowany rywal z komputera:',
    firstOpponentAfter:
      'Wszystkie poziomy ({paliers}) są dostępne suwakiem w obie strony, a ranking zmienia się tylko przez grę.',
    whatProgresses: 'Co teraz da mi postęp',
    playAtThisLevel: 'Graj na tym poziomie',
    retake: 'Powtórz test',
  },

  tier: {
    sources: {
      partie: 'według twojego rankingu w partiach',
      puzzle: 'szacunkowo, według rankingu z zadań',
      test: 'według testu poziomu',
      declare: 'według informacji z rejestracji',
    },
    title: 'Twój poziom',
    intro:
      'Program ułożony nie według rozdziałów, lecz według tego, co na twoim poziomie kosztuje cię najwięcej punktów. Nic nowego do nauki, tylko kolejność.',
    yourLevel: 'Twój poziom',
    nextTierFrom: 'Następny szczebel od {min}: {nom}.',
    takeTest: 'Zrób test poziomu',
    retake: 'Powtórz test',
    fromDeclaration:
      'Ta liczba pochodzi z odpowiedzi przy rejestracji, nie z pomiaru. Dwanaście pozycji wystarczy, by ją sprawdzić.',
    stale:
      'Twój pomiar ma {jours} dni. Jeśli od tego czasu były treningi, ten program nie jest już twój.',
    testNeutral: 'Dwanaście pozycji, sześć minut. Test nie zmienia rankingu ani rankingu zadań.',
    unknown:
      'Nie znamy jeszcze twojego poziomu: żadnej partii rankingowej, żadnego zadania. Dwanaście pozycji wystarczy, bez zmiany rankingu.',
    showAnyway: 'Dopiero zaczynam, i tak pokaż',
    weaknesses: 'Co naprawdę ci umyka',
    weaknessesCount: 'Zmierzone motywy: {n}',
    weaknessesHint:
      'Obliczone z twoich zadań, motyw po motywie. Widziane mniej niż pięć razy się nie liczą: dwa błędy na dwa nic nie znaczą.',
    weaknessFound: 'Znalezione: {n} z {total}',
    bestReturn: 'Co teraz daje najwięcej',
    tierNamed: 'Szczebel',
    eloAndAbove: 'od {min} Elo',
    eloRange: '{min} – {max} Elo',
    leversCount: 'Dźwignie: {n}, według zysku',
    practise: 'Zastosuj w praktyce',
    practiseHint:
      'Partia treningowa na twoim szczeblu: dobrany przeciwnik, temat podany przed startem, komentarze i podsumowanie, gdzie temat się pojawił.',
    session: 'Partia treningowa',
    sixTiers: 'Sześć szczebli',
    backToMine: 'Wróć do mojego szczebla',
    alreadySeen: 'już widziane',
    lessonNamed: 'Lekcja · {titre}',
    guidedLesson: 'Lekcja z przewodnikiem',
    puzzlesOnTheme: 'Zadania na ten temat',
    inGameSpeed: '({cadence}, partie: {parties})',
    inGameSpeedOne: '({cadence}, partie: {parties})',
    provisionalLeft: '— jeszcze tymczasowo: do ustalenia potrzeba partii: {n}',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Zasady i ściągawka',
    intro:
      'Cztery pytania przed ruchem i zasady gry ({n}), każda z przypadkiem, w którym nie obowiązuje.',
    theMemo: 'ściągawka',
    beforeEveryMove: 'Przed każdym ruchem.',
    memoHint:
      'Dziesięć sekund, w tej kolejności. Pierwsze pytanie jest najważniejsze i najczęściej pomijane: na niskich poziomach najczęstszy błąd to granie własnego planu bez spojrzenia na ruch przeciwnika.',
    showInGame: 'Pokazuj ściągawkę podczas moich partii',
    showInGameHint:
      'Zwijany panel pod szachownicą, w grze z komputerem. Wyłącz go, gdy wejdzie w nawyk: taki jest cel każdej pomocy.',
    listTitle: 'Zasady i ich wyjątki',
    shownCount: 'Widoczne: {n}',
    opening: 'Otwarcie',
    endgame: 'Końcówka',
    positional: 'Gra pozycyjna',
    phase: 'Faza partii',
    allPhases: 'Wszystko',
    middlegameShort: 'Gra środkowa',
    spokenPrinciple: '{regle} {pourquoi} Wyjątek: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Zastosuj w praktyce',
    practiseHint:
      'Przeczytana zasada niczego nie zmienia; zasada zastosowana dwadzieścia razy z rzędu zmienia wszystko. Właśnie po to sesje szkoleniowe zapowiadają temat przed startem.',
    readAloud: 'Każdej zasady można posłuchać: głośnik po prawej.',
  },

  elo: {
    title: 'Kalkulator Elo',
    intro:
      'Twój ranking, współczynnik i partie: co turniej ci daje lub zabiera, partia po partii, oraz twój performance. Wzór jest ten sam co w FIDE.',
    yourRating: 'Twój ranking',
    ratingRange: 'Od 1000 do 3500.',
    coefficient: 'Współczynnik K',
    k40: 'mniej niż 30 partii rankingowych albo poniżej 18 lat i 2300',
    k20: 'przypadek ogólny, poniżej 2400',
    k10: 'po osiągnięciu 2400, nawet po spadku',
    win: 'Wygrana',
    drawResult: 'Remis',
    loss: 'Przegrana',
    gamesHint: 'ranking rywala, potem wynik',
    yourGames: 'Twoje partie',
    opponentRating: 'Ranking rywala {n}',
    gameResult: 'Wynik partii {n}',
    removeGame: 'Usuń partię {n}',
    addGame: 'Dodaj partię',
    summary: 'Bilans',
    change: 'Zmiana',
    newRating: 'nowy ranking',
    score: 'Punkty',
    expected: 'oczekiwane',
    performance: 'Performance',
    opponentsAt: 'rywale:',
    onAverage: 'średnio',
    formulaNote:
      'Oczekiwane punkty według wzoru logistycznego, różnica ograniczona do 400 punktów jak w FIDE; performance z jej tabeli przeliczeń, najwyżej ±800. Federacja francuska liczy swój ranking krajowy tak samo.',
  },

  listen: {
    stepHeader: 'krok {n} / {total}',
    playing: 'odtwarzanie',
    paused: 'pauza',
    stepOf: 'krok {n} / {total}',
    title: 'Słuchaj programu',
    intro:
      'Program czytany na głos, bez dotykania czegokolwiek: trener mówi, szachownica podąża, następny krok przychodzi, gdy zdanie się skończy. Do powtórek przy innych zajęciach.',
    revisionBefore:
      'Kroki, w których zwykle trzeba wykonać ruch, są rozgrywane za ciebie: słuchasz rozwiązania, zamiast go szukać. To więc',
    revisionStrong: 'powtórka',
    revisionMiddle: ', a nie nauka. Najpierw przejdź',
    revisionLink: 'lekcje prowadzone',
    revisionAfter: 'i dopiero potem ich słuchaj.',
    wholeCurriculum: 'Cały program',
    wouldAskYou:
      'W lekcji w tym miejscu trzeba by odpowiedzieć: {consigne}. Ruch jest wykonywany za ciebie.',
    previousStep: 'Poprzedni krok',
    nextStep: 'Następny krok',
    pause: 'Pauza',
    listen: 'Słuchaj',
    previousLesson: 'Poprzednia lekcja',
    nextLesson: 'Następna lekcja',
    doItForReal:
      'Interesuje cię ta lekcja? Zrób ją naprawdę: {lecon}. Pamięta się to, co się zagrało, a nie to, co się usłyszało.',
  },

  puzzles: {
    solutionSpoken: 'Rozwiązanie to {coup}',
    title: 'Zadania',
    streakChip: 'seria: {n}',
    subtitle: 'Sześć milionów pozycji taktycznych, według tematu i poziomu.',
    yourRating: 'Twój ranking w zadaniach',
    findTheMove: 'Znajdź najlepszy ruch',
    whiteToPlay: 'Białe zaczynają',
    blackToPlay: 'Czarne zaczynają',
    correct: 'Dobrze widziane!',
    incorrect: 'To nie to.',
    solved: 'Rozwiązane',
    next: 'Następne zadanie',
    retry: 'Spróbuj jeszcze raz',
    showSolution: 'Pokaż rozwiązanie',
    themes: 'Tematy',
    allThemes: 'Wszystkie tematy',
    streak: 'Seria',
    loadFailed: 'Nie udało się wczytać zadania.',
    unusable: 'To zadanie jest wadliwe',
    unusableHint: 'Pozycja w tym zadaniu nie pasuje do rozwiązania. Następne będzie dobre.',
    noneAvailable: 'Brak dostępnych zadań',
    emptyBase: 'Zadania wkrótce wrócą. Spróbuj za chwilę.',
    serviceDown: 'Usługa zadań jest niedostępna.',
    spokenWhite: 'Ruch białych. Znajdź najlepszy ruch.',
    spokenBlack: 'Ruch czarnych. Znajdź najlepszy ruch.',
    onlyOne: 'Znajdź najlepszy ruch. Jest tylko jeden.',
    findBest: '— znajdź najlepszy ruch',
    notIt: 'To nie ten. Spróbuj jeszcze raz.',
    solutionIs: 'Rozwiązanie:',
    dailyDone: 'Wyzwanie dnia wykonane!',
    dailyAlreadyDone: 'dziś już zrobione',
    dailyOnlyOne: 'jedna pozycja',
    timedRun: 'Na czas',
    solvedTitle: 'Rozwiązane!',
    solvedDaily:
      'To była pozycja dnia, ta sama dla wszystkich na twoim poziomie. Następna pojawi się o północy.',
    solvedFirstTry: 'Za pierwszym razem. Dokładnie to trzeba było zobaczyć.',
    solvedAfterTries: 'Dobra gra. Zrób jeszcze jedno na ten sam temat, by utrwalić motyw.',
    failedTitle: 'Pudło',
    shouldHavePlayed: 'Właściwy ruch to',
    replayRevealed:
      'Zagraj pozycję jeszcze raz: wykonując ruch samodzielnie, zaczniesz rozpoznawać motyw od razu.',
    replayOrReveal:
      'Zagraj pozycję jeszcze raz albo poproś o rozwiązanie: wykonując ruch samodzielnie, zaczniesz rozpoznawać motyw.',
    whatToSee: 'Co trzeba było zobaczyć',
    puzzleRating: 'Ranking zadań: {cote}',
    skip: 'Pomiń',
    restart: 'Zacznij od nowa',
    myQuests: 'Moje misje',
    leaveDaily: 'Inne zadania',
    seeCategory: 'Pokaż kategorię',
    accountHint: 'Utwórz konto, by śledzić ranking zadań i nie widzieć ciągle tych samych pozycji.',
    themeNames: {
      all: 'Wszystkie',
      fork: 'Widełki',
      pin: 'Związanie',
      skewer: 'Rożen',
      discoveredAttack: 'Atak z odsłony',
      hangingPiece: 'Wisząca figura',
      mateIn1: 'Mat w 1',
      mateIn2: 'Mat w 2',
      backRankMate: 'Mat na ostatniej linii',
      sacrifice: 'Poświęcenie',
      promotion: 'Promocja',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Złapana figura',
      quietMove: 'Cichy ruch',
    },
    dailyPuzzle: 'Zadanie dnia',
  },

  session: {
    badge: 'sesja',
    opponentLevel: '{elo} Elo · poziom {niveau}',
    atThisTier: 'na tym stopniu: {n}',
    title: 'Partia treningowa',
    countOne: 'sesje: {n}',
    countMany: 'sesje: {n}',
    intro:
      'Partia z komputerem: rywal na twoim poziomie, temat podany z góry i podsumowanie mówiące, gdzie się pojawił.',
    whichLevel: 'Na jakim poziomie',
    opponentBefore: 'Twój rywal:',
    opponentAfter:
      ', około {elo} Elo, czyli mniej więcej twój poziom. Sesja to nie próba sił: przy zbyt silnym rywalu temat nigdy się nie pojawi.',
    whichTheme: 'Na jaki temat',
    pickForMe: 'Wybierz za mnie',
    beforeStarting: 'Zanim zaczniesz',
    commentEachMove: 'Komentuj każdy ruch',
    commentEachMoveHint:
      'Po każdym twoim ruchu trzy najlepsze możliwości z powodem, a sugerowana ze strzałką. Bez tego też gra się dobrze.',
    whatYouWatch: 'Na co zwracasz uwagę',
    atTheEnd: 'Na końcu',
    debriefPromise:
      'Podsumowanie policzy pozycje, w których pojawiło się „{theme}”, za tobą i przeciw tobie, i poda ruchy.',
    start: 'Zacznij sesję',
    pickTheme: 'Wybierz temat',
  },

  coach: {
    nav: 'Mój trener',
    navHint: 'Śledzi twoje partie z Chess.com i Lichess',
    metaTitle: 'Mój trener',
    metaDesc:
      'Trener czyta twoje partie z Chess.com i Lichess, analizuje je i mówi, nad czym pracować.',
    title: 'Mój trener',
    intro: 'Analizuje twoje partie z Chess.com i Lichess, nawet gdy cię nie ma.',
    gateTitle: 'Trener wymaga konta',
    gateWhy: 'Przechowuje twoje partie i błędy pod twoim imieniem.',
    gain1: 'Twoje partie z Chess.com i Lichess, analizowane same',
    gain2: 'Twoje błędy, gotowe do powtórki',
    gain3: 'Nad czym pracować najpierw',
    loadFailed: 'Nie można połączyć się z trenerem.',
    saveFailed: 'Teraz nie da się tego zmienić.',
    toWorkOn: 'Do przećwiczenia',
    opening: 'Otwarcie',
    middlegame: 'Gra środkowa',
    endgame: 'Końcówka',
    adviceOpening: 'Najwięcej tracisz na początku partii.',
    adviceMiddlegame: 'Najwięcej tracisz w środku partii.',
    adviceEndgame: 'Najwięcej tracisz pod koniec partii.',
    trainOpening: 'Ćwiczyć moje debiuty',
    trainMiddlegame: 'Rozwiązywać zadania',
    trainEndgame: 'Grać końcówki',
    yourMistakes: 'Twoje błędy',
    nothingStandsOut: 'Nic szczególnego',
    keepPlaying: 'Graj dalej: im więcej partii, tym więcej powie trener.',
    review: 'Powtórz moje błędy: {n}',
    reviewOne: 'Powtórz mój błąd',
    won: 'Wygrane',
    drawn: 'Remisy',
    lost: 'Przegrane',
    accuracy: 'Dokładność',
    percent: '{n}%',
    lastGames: 'Ostatnie partie',
    noMistake: 'bez błędów',
    mistakes: 'błędy: {n}',
    mistakesOne: '1 błąd',
    accounts: 'Śledzone konta',
    follow: 'Śledź',
    stop: 'Zatrzymaj',
    stopAria: 'Przestań śledzić {service}',
    homeLink: 'Mój trener · błędy do powtórki: {n}',
    homeLinkOne: 'Mój trener · 1 błąd do powtórki',
    followThis: 'Niech trener śledzi moje partie',
    unknownPlayer: 'Nie znaleziono nazwy.',
    stateWaiting: 'Trener szuka twoich partii…',
    stateAnalysing: 'Analizowane partie: {n}…',
    stateAnalysingOne: 'Analizowana 1 partia…',
    stateUpToDate: 'Aktualne',
    stateTrouble: 'Brak odpowiedzi, będzie kolejna próba.',
  },

  revoir: {
    nav: 'Moje błędy do powtórki',
    navHint: 'Twoje własne błędy, przypomniane we właściwej chwili',
    metaTitle: 'Moje błędy do powtórki',
    metaDesc: 'Błędy z twoich analiz wracają w rosnących odstępach, aż zagrasz je dobrze.',
    title: 'Moje błędy do powtórki',
    intro:
      'Błędy z twoich analiz trafiają tutaj. Znajdziesz ruch, pozycja wróci później; nie znajdziesz, wróci jutro.',
    dueToday: 'Do powtórki dziś: {n}',
    box: 'Przegródka {n} z {max}',
    findBetter: 'Znajdź coś lepszego niż {coup}',
    findBetterHint: 'Tak zagrano w twojej partii. Było coś lepszego.',
    dontKnow: 'Nie widzę',
    notThis: 'To nie ten.',
    foundTitle: 'Znaleziono',
    foundHint: 'Wróci: {date}.',
    missedTitle: 'Nie tym razem',
    missedHint: 'Wróci jutro.',
    bestWas: 'Najlepszy ruch:',
    youPlayed: 'W twojej partii:',
    why: 'Dlaczego',
    next: 'Następna pozycja',
    finish: 'Zakończ',
    doneTitle: 'Powtórka skończona',
    doneScore: 'Znalezione dziś: {ok} z {n}.',
    doneHint: 'Pominięte wrócą jutro, pozostałe później.',
    backToProgress: 'Wróć do postępów',
    nothingDue: 'Dziś nic do powtórki',
    nothingDueHint: 'Następna powtórka: {date}.',
    noAnalysis: 'Nie ma jeszcze analiz',
    noAnalysisHint:
      'Przeanalizuj swoją partię po zalogowaniu: jej błędy trafią tutaj, aż zagrasz je dobrze.',
    analyse: 'Przeanalizuj partię',
    noMistake: 'Nie znaleziono błędów',
    noMistakeHint: 'W zapisanych analizach nie ma twoich błędów albo nie był znany twój kolor.',
    catchingUp: 'Szukamy błędów w twoich analizach…',
    loadFailed: 'Nie udało się wczytać twoich błędów.',
    needsAccount: 'Powtarzanie błędów wymaga konta',
    needsAccountHint:
      'Błędy pochodzą z zapisanych analiz, a powtórka musi odnaleźć cię następnego dnia: trzeba wiedzieć, czyje są.',
    gateTitle: 'Powtarzanie błędów wymaga konta',
    gateWhy:
      'Pozycje pochodzą z zapisanych analiz, a harmonogram musi cię pamiętać z dnia na dzień.',
    gain1: 'Twoje błędy z każdej analizowanej partii',
    gain2: 'Wracają po 1, 2, 4, 8 i 16 dniach, dopóki je znajdujesz',
    gain3: 'Wyjaśnienie każdego błędu po rozegraniu pozycji',
  },

  mesOuvertures: {
    nav: 'Moje debiuty',
    navHint: 'Wybierz je i powtarzaj, aż wejdą w pamięć',
    metaTitle: 'Moje debiuty',
    metaDesc:
      'Wybierz debiuty i powtarzaj je ruch po ruchu, w coraz dłuższych odstępach, aż wejdą w pamięć.',
    title: 'Moje debiuty',
    intro: 'Wybierz debiuty i powtarzaj je, aż wejdą w pamięć.',
    asWhite: 'Białymi',
    asBlack: 'Czarnymi',
    pickOne: 'Wybierz poniżej pierwszy debiut.',
    upToDate: 'Wszystko powtórzone. Następna sesja: {date}.',
    today: 'Warianty do zagrania: {n}',
    todayOne: '1 wariant do zagrania',
    start: 'Zacznij',
    progressOf: 'Postęp: {nom}',
    replay: 'Powtórz: {nom}',
    quit: 'Wyjdź',
    doneTitle: 'Sesja skończona',
    doneHint: 'Warianty wrócą we właściwym czasie.',
    backToList: 'Moje debiuty',
    yourMove: 'Jaki jest twój ruch?',
    playThis: 'Zagraj {coup}',
    alsoPlayed: 'Tak też się gra. Znajdź drugi ruch.',
    showMe: 'Pokaż',
    seen: 'Teraz ty, bez pomocy',
    clean: 'Bez błędów',
    again: 'Wróci na końcu sesji',
    fromMemory: 'Powtórz z pamięci',
    next: 'Dalej',
    train: 'Ćwicz',
  },

  rush: {
    errorsOf: 'Błędy: {n} z {max}',
    errorsOfOne: 'Błędy: {n} z {max}',
    title: 'Na czas',
    whiteToPlay: 'Ruch białych: znajdź ruch, szybko.',
    blackToPlay: 'Ruch czarnych: znajdź ruch, szybko.',
    hint: 'Zadanie za zadaniem, coraz trudniejsze. Trzy błędy i koniec.',
    threeMinutes: '3 minuty',
    threeMinutesHint: 'Najbardziej intensywny. Przestajesz liczyć, zaczynasz rozpoznawać.',
    fiveMinutes: '5 minut',
    fiveMinutesHint: 'W sam raz, by złapać rytm.',
    survival: 'Przetrwanie',
    survivalHint: 'Bez zegara. Trzy błędy i po wszystkim.',
    preparing: 'Przygotowywanie…',
    start: 'Zacznij',
    footer:
      'Zadania uczą znajdować, ten bieg uczy rozpoznawać. Tego najbardziej brakuje w szybkich partiach.',
    backToPuzzles: 'Wróć do zadań',
    solvedCount: 'rozwiązanych zadań',
    solvedOne: 'zadanie rozwiązane',
    recordIs: 'Twój rekord:',
    puzzlesWord: 'zadań.',
    solvedWord: 'rozwiązane',
    newRecord: 'Nowy rekord',
    recordStays: 'Twój rekord to nadal {n}.',
    playAgain: 'Zagraj ponownie',
    changeMode: 'Zmień tryb',
    stopRun: 'Zatrzymaj',
  },

  duel: {
    title: 'Pojedynek na zadania',
    hint: 'Te same zadania, trzy minuty, najwyżej trzy błędy. Wygrywa ten, kto rozwiąże więcej.',
    challenge: 'Wyzwij',
    challengeFriend: 'Wyzwij znajomego',
    noFriends: 'Nie ma jeszcze kogo wyzwać',
    noFriendsHint: 'Dodaj znajomego i wróć tutaj.',
    addFriend: 'Dodaj znajomego',
    needsAccount: 'Pojedynek wymaga konta',
    from: '{pseudo} wyzywa cię na pojedynek',
    detail: '{n} min · te same zadania',
    waitingAnswer: 'Czekamy na odpowiedź: {pseudo}…',
    waitingPlayer: 'Czekamy na: {pseudo}…',
    waitingHint: 'Pojedynek ruszy, gdy będziecie oboje.',
    declined: 'Odmowa: {pseudo}.',
    gone: 'Tego pojedynku już nie ma',
    allDuels: 'Wybierz znajomego',
    getReady: 'Gotowi?',
    seriesOver: 'Koniec serii!',
    waitingEnd: '{pseudo} jeszcze gra.',
    won: 'Wygrana!',
    lost: 'Przegrana',
    draw: 'Remis',
    fewerErrors: 'Zdecydowały błędy.',
    rematch: 'Rewanż',
    stop: 'Zatrzymaj',
    offline: 'Utracono połączenie. Próbujemy ponownie…',
  },

  correspondence: {
    daysLeft: 'pozostało dni: {n}',
    dayLeftOne: 'został {n} dzień',
    title: 'Korespondencyjne',
    hint: 'Ruch, kiedy możesz. Nikt nie czeka przed ekranem.',
    needsAccount: 'Gra korespondencyjna wymaga konta',
    needsAccountHint: 'Partia trwająca tygodnie musi cię odnaleźć przy każdym wejściu.',
    moveRefused: 'Ruch odrzucony.',
    noGame: 'Brak partii. Zacznij z kimś z kontaktów.',
    newGame: 'Nowa partia',
    newGameHint: 'Zaczyna się na ekranie gry, po wybraniu tempa w dniach.',
    playSomeone: 'Zagraj z kimś',
    yourTurnIn: 'Twój ruch: {temps}',
    waiting: 'Oczekiwanie',
    finished: 'zakończona · {resultat}',
    yourTurnShort: 'twój ruch · {temps}',
    waitingShort: 'oczekuje',
    overdue: 'po terminie',
    hoursLeft: 'pozostało {n} godz.',
    resignConfirm: 'Poddać tę partię?',
    pickAGame: 'Wybierz partię po lewej albo zacznij nową z kimś z listy.',
    versus: 'przeciwnik: {nom}',
    youPlayDay: '· twój kolor: {couleur} · dni na ruch: {n}',
    youPlayDays: '· twój kolor: {couleur} · dni na ruch: {n}',
    gameOver: 'Koniec partii: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Maty podstawowe',
        texte:
          'Matowanie samotnego króla: hetmanem, wieżą, dwiema wieżami, dwoma gońcami i wreszcie gońcem i skoczkiem, jedyne, które wymaga prawdziwej metody. Bez tych technik zdobycie materiału nic nie daje.',
      },
      pawn: {
        nom: 'Końcówki pionowe',
        texte:
          'Tylko króle i piony. Pozornie najprostsze, a najbardziej bezlitosne: jeden niedokładny ruch zamienia wygraną w remis. Tu poznaje się opozycję i regułę kwadratu.',
      },
      bishop: {
        nom: 'Końcówki gońcowe',
        texte:
          'Goniec jest silny w otwartych pozycjach, ale kontroluje tylko połowę pól. Stąd pułapka gońca złego koloru, przez którą końcówki z dodatkowym pionem kończą się remisem.',
      },
      knight: {
        nom: 'Końcówki skoczkowe',
        texte:
          'Skoczek jest powolny: potrzebuje kilku ruchów, by przejść przez szachownicę. W tych końcówkach ustawienie króla liczy się dużo bardziej niż ustawienie skoczka.',
      },
      'knight-bishop': {
        nom: 'Goniec przeciw skoczkowi',
        texte:
          'Klasyczne starcie. Otwarta pozycja i piony na obu skrzydłach: rządzi goniec. Zamknięta pozycja i zablokowane piony: przewagę ma skoczek.',
      },
      'rook-pawn': {
        nom: 'Końcówki wieżowe z pionami',
        texte:
          'Zdecydowanie najczęstsze w praktyce. Lucena, Philidor, wieża za wolnym pionem: kilka kluczowych pozycji wystarczy, by uratować albo wygrać setki partii.',
      },
      'rook-pieces': {
        nom: 'Wieża przeciw figurom',
        texte:
          'Wieża przeciw gońcowi, skoczkowi, dwóm lekkim figurom. Nierówne siły, przy których liczenie punktów prawie nic nie mówi.',
      },
      queen: {
        nom: 'Końcówki hetmańskie',
        texte:
          'Hetman szachuje bez przerwy: te końcówki toczą się na ostrzu noża, między wymuszoną wygraną a wiecznym szachem.',
      },
    },
    configurations: 'Układy: {n}',
    solvedOf: 'Rozwiązane: {n} / {total}',
    drawHeld: 'Remis utrzymany!',
    missingBase: 'Końcówki niedostępne',
    source: 'Pozycje z {depot}, na licencji GPL-3.0.',
    missingBaseHint: 'Końcówki wkrótce wrócą. Spróbuj za chwilę.',
    title: 'Trening końcówek',
    intro:
      'Uporządkowane pozycje: {n}. Dostajesz cel, wygrać lub utrzymać remis, a komputer broni się najlepiej, jak umie. Trzeba to rozegrać do końca: nie ma rozwiązania do wyrecytowania.',
    yourObjective: 'Twój cel',
    piecesCount: 'Figury: {n}',
    solved: 'rozwiązana końcówka',
    difficultyOf: 'trudność {n}/5',
    spokenDraw: 'Twój kolor: {couleur}. Utrzymaj remis.',
    spokenMate: ' Najszybszy mat, ruchy: {n}.',
    playAndWin: 'Twój kolor: {couleur}. Wygraj tę pozycję.{mat}',
    allFamilies: 'Wszystkie rodziny',
    win: 'Wygrać',
    holdDraw: 'Utrzymać remis',
    mateIn: ' · mat w {n}',
    winWithMate: 'Wygrać: najszybszy mat, ruchy: {n}',
    wonMessage: 'Wygrana. Technika opanowana.',
    drawnMessage: 'Remis utrzymany. Dokładnie tego było trzeba.',
    thisExercise: 'to ćwiczenie',
    listenInstruction: 'Posłuchaj polecenia',
    youPlay: 'Twój kolor: {couleur}. Komputer broni się z całych sił i niczego nie podaruje.',
    won: 'Wygrana!',
    missed: 'Cel nieosiągnięty',
    lost: 'Pozycja przegrana',
    retryWin:
      'Pozycja była wygrana. Spróbuj jeszcze raz: w końcówce wystarczy jedna niedokładność, by wszystko stracić.',
    retryDraw: 'Trzeba było wytrzymać. Spróbuj jeszcze raz i znajdź dokładne pole dla króla.',
    acquired: 'Technika opanowana. Przejdź do następnej pozycji, odrobinę trudniejszej.',
    fiftyMoves:
      'Obowiązuje zasada pięćdziesięciu ruchów: bez postępu partia kończy się remisem, a to porażka, gdy celem jest wygrana.',
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Brak zapisanych ruchów.',
    noMoveHint: 'Połącz szachownicę elektroniczną, a partia zapisze się sama.',
    intro:
      'Połóż urządzenie między graczami. Każdy po ruchu dotyka swojej strony, jak na zegarze mechanicznym. Z szachownicą elektroniczną nie trzeba niczego dotykać: widzi ruch, przełącza zegar i zapisuje partię.',
    start: 'Start: ruch białych',
    startHint: 'Pierwsze dotknięcie uruchamia zegar białych, nie odejmując czasu.',
    analyse: 'Analizuj partię',
    asSeenByBoard: 'Partia widziana przez szachownicę',
  },

  savedAnalyses: {
    sourceLocal: 'Partia rozegrana tutaj',
    sourceChesscom: 'Import z Chess.com',
    sourceLichess: 'Import z Lichess',
    sourcePgn: 'Wklejony PGN',
    depth: 'głębokość {n}',
    accuracy: 'dokładność: {n}%',
    unshareAria: 'Przestań udostępniać analizę {blancs} – {noirs}',
    shareAria: 'Udostępnij analizę {blancs} – {noirs}',
    title: 'Twoje analizy',
    unshare: 'Przestań udostępniać: link przestanie działać',
    share: 'Udostępnij linkiem, bez konta',
    forget: 'Zapomnij tę analizę',
    forgetNamed: 'Zapomnij analizę {blancs} – {noirs}',
    removeFailed: 'Nie udało się wycofać.',
    linkRemoved: 'Link wycofany',
    linkRemovedHint: 'Analizy nie da się już otworzyć tym linkiem.',
    shareFailed: 'Nie udało się udostępnić.',
    linkCopied: 'Link skopiowany',
    shareLink: 'Link do udostępnienia',
    deleteFailed: 'Nie udało się usunąć.',
    hint: 'Już policzone: otwierają się od razu, silnik nie liczy ponownie.',
  },

  streak: {
    days: 'Dni: {n}',
    dayOne: '{n} dzień',
    daysShort: '{n} d',
    record: 'rekord: {n}',
    inARow: 'Dni z rzędu: {n}',
    inARowOne: 'Dni z rzędu: {n}',
    goToDaily: 'dni z rzędu – przejdź do zadania dnia',
    seeStreak: 'dni z rzędu – zobacz swoją serię',
    streakOf: 'Seria: {n}',
    lastSevenDays: 'ostatnie siedem dni · dzisiaj po prawej',
    resetsToZero: 'Jeden pusty dzień i płomień zaczyna od zera.',
    todayBefore: 'Dzisiaj:',
    questsOf: 'z {total} zadań.',
    questOf: 'z {total} zadań.',
    atStake: ' Twoja seria jest zagrożona.',
    dailyAlreadyDone: 'Zadanie dnia już zrobione',
    takeDaily: 'Zrób zadanie dnia',
    ofOneDay: 'seria: {n} dzień',
    ofDays: 'seria: {n} dni',
    dayCounts:
      'Dzień się liczy, gdy tylko zrobisz jedno z {n} zadań, a zadanie dnia jest jednym z nich.',
    otherQuests: 'Zobacz pozostałe zadania: {n}',
  },

  stakes: {
    listenStakes: 'Posłuchaj, o co chodzi: {nom}',
    spoken:
      '{nom}. {idee} Struktura: {structure} Plan białych: {planBlancs} Plan czarnych: {planNoirs} Pułapka: {piege}',
    forWhite: 'dla białych',
    forBlack: 'dla czarnych',
    whitePlan: 'Plan białych',
    blackPlan: 'Plan czarnych',
    structure: 'Struktura',
    trap: 'Pułapka',
    guidedLesson: 'Lekcja z przewodnikiem',
    seeOnBoard: 'Zobacz na szachownicy',
  },

  errors: {
    somethingWrong: 'Coś poszło nie tak',
    somethingWrongHint:
      'Nie udało się wyświetlić ekranu. To nie twoja wina i zapewne nie na stałe: zwykle wystarczy spróbować ponownie.',
    notFound: 'Ta strona nie istnieje',
    notFoundHint: 'Adres może być stary albo szukana partia, profil lub studium zostały usunięte.',
    incidentRef: 'Numer zdarzenia:',
    backHome: 'Wróć na stronę główną',
    playAGame: 'Zagraj partię',
  },

  arenas: {
    running: 'W toku',
    scheduled: 'Nadchodzące',
    finished: 'Zakończone',
    createFailed: 'Nie udało się utworzyć.',
    created: 'Arena utworzona.',
    createdHint: 'Zaczyna się za pięć minut.',
    soloBlurb:
      'Ty przeciw komputerowi. Od trzech do siedmiu przeciwników o wybranej lub różnej sile, tabela według punktów.',
    title: 'Areny',
    hint: 'Przychodź i wychodź, kiedy chcesz. Po partii od razu dostajesz nowego rywala.',
    namePlaceholder: 'Nazwa areny: „Czwartkowy blitz”',
    nameAria: 'Nazwa nowej areny',
    create: 'Utwórz',
    createHint: '3 minuty na partię, 45 minut areny, start za 5 minut.',
    none: 'Brak aren',
    noneSignedIn: 'Utwórz arenę: ruszy za pięć minut, inni zdążą dojść.',
    noneSignedOut: 'Zaloguj się, by utworzyć arenę.',
    footer:
      'Arena ma sens tylko w tłumie: we trójkę to poczekalnia w przebraniu. Uprzedź znajomych, zanim ją otworzysz.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Debiuty flankowe',
        texte:
          'Wszystko, co nie zaczyna się od 1.e4 ani 1.d4 d5: partia angielska, Réti, obrona holenderska, Benoni.',
      },
      B: {
        nom: 'Debiuty półotwarte',
        texte: '1.e4 i coś innego niż 1…e5: sycylijska, Caro-Kann, Pirc, skandynawska.',
      },
      C: {
        nom: 'Debiuty otwarte i francuska',
        texte: '1.e4 e5: hiszpańska, włoska, gambit królewski oraz obrona francuska.',
      },
      D: {
        nom: 'Debiuty zamknięte i Grünfeld',
        texte: '1.d4 d5: gambit hetmański z niezliczonymi odgałęzieniami oraz obrona Grünfelda.',
      },
      E: {
        nom: 'Obrony indyjskie',
        texte:
          '1.d4 Sf6 bez 2…d5: Nimzowitscha, hetmańsko-indyjska, królewsko-indyjska, katalońska.',
      },
    },
    englishName: 'Nazwa angielska: {nom}',
    movesCount: 'ruchów: {n}',
    movesCountOne: 'ruchów: {n}',
    gamesCount: 'Partie: {n}',
    moveGames: '{coup}, partie: {n}',
    title: 'Debiuty',
    subtitle: '3810 skatalogowanych debiutów, wyjaśnionych i do rozegrania.',
    explorer: 'Przeglądarka',
    searchPlaceholder: 'Szukaj debiutu albo kodu ECO…',
    variations: 'wariantów',
    playThis: 'Zagraj ten wariant',
    mainLine: 'Wariant główny',
    popularity: 'Popularność',
    whiteWins: 'Białe',
    draws: 'Remisy',
    blackWins: 'Czarne',
    catalogued: 'Debiuty w katalogu: {n}.',
    bothColours: 'Grasz oboma kolorami',
    bothColoursAfter:
      '— to szachownica do nauki, nikt nie odpowiada. Idź ruch po ruchu i zobacz, dokąd prowadzi każda gałąź.',
    stakesLink: 'O co chodzi w debiutach klubowych ({n})',
    exactlyListed: 'Pozycja dokładnie skatalogowana.',
    lastKnown: 'Ostatnia znana pozycja: ruch {n}. To już poza teorią.',
    startHint:
      'Zagraj pierwszy ruch na szachownicy albo wybierz debiut z listy. Każda gałąź ma nazwę i kod: zobaczysz, jak debiut się precyzuje.',
    unlisted: 'Tej pozycji nie ma w katalogu. Zagraj znany ruch lub wybierz debiut.',
    continuations: 'Teoretyczne kontynuacje',
    searchOpening: 'Szukaj debiutu lub kodu ECO…',
    searchAria: 'Szukaj debiutu',
    searchTitle: 'Szukaj debiutu',
    searchHint:
      'Wpisz nazwę (sycylijska, francuska, gambit hetmański) albo wybierz tom ECO powyżej.',
    datasetNote: 'Dane {source}, domena publiczna (CC0).',
    bandBeginner: 'Początkujący',
    bandClub: 'Klub',
    bandStrong: 'Mocni',
    whatIsPlayed: 'Co się tu gra',
    coverageBefore: 'Statystyki obejmują pierwsze ruchy:',
    coverageStrong: '{n}',
    coverageAfter: '. Dalej każda pozycja jest zbyt rzadka, by procent coś znaczył.',
    tooRare:
      'Mniej niż czterdzieści partii na tym poziomie z tej pozycji: za mało, by uczciwie coś powiedzieć. To już nieprzetarte szlaki.',
    footer:
      'Partie: {parties} · ruch {coup} z {total} objętych · drugi procent to wynik strony na posunięciu, remis liczy się za pół punktu.',
    masterGames: 'Partie mistrzów',
  },

  chapitres: {
    c1: {
      titre: 'Figury i ich drogi',
      objectif: 'Umieć poruszać każdą figurą i rozpoznać mata.',
    },
    c2: {
      titre: 'Nic nie zostawiać bez obrony',
      objectif: 'Przed każdym ruchem sprawdzić, co może zbić przeciwnik.',
    },
    c3: {
      titre: 'Wyprowadzić figury',
      objectif: 'Rozwinąć figury, zrobić roszadę, zająć centrum, w tej kolejności.',
    },
    c4: {
      titre: 'Widełki i związanie',
      objectif: 'Dostrzegać dwa motywy, które wygrywają najwięcej partii.',
    },
    c5: {
      titre: 'Dokończyć wygraną partię',
      objectif: 'Dać mata hetmanem, potem wieżą. Bez wahania.',
    },
    c6: {
      titre: 'Wytrzymać atak',
      objectif: 'Bez paniki: obronić się, a potem uderzyć w centrum.',
    },
    c7: {
      titre: 'Liczyć materiał',
      objectif: 'Wiedzieć, czy wymiana jest dobra, zanim się ją zrobi.',
    },
    c8: {
      titre: 'Własny debiut',
      objectif: 'Zagrać pierwsze osiem ruchów bez zastanowienia, obydwoma kolorami.',
    },
    c9: {
      titre: 'Przyjąć czy odrzucić gambit',
      objectif: 'Wybrać między oferowanym pionem a czasem, który kosztuje.',
    },
    c10: {
      titre: 'Końcówki pionowe',
      objectif: 'Wygrać końcówkę, którą wszyscy przegrywają: król i piony.',
    },
    c11: {
      titre: 'Plan, nie ruch',
      objectif: 'Wybrać słabość przeciwnika i zagrać trzy ruchy w jej stronę.',
    },
    c12: {
      titre: 'Bez siatki',
      objectif: 'Cała partia, bez podpowiedzi i bez komentarza. Tylko ty.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Pierwszy krok',
      condition: 'Ukończ rozdział 1',
    },
    'sans-faute': {
      nom: 'Bez błędu',
      condition: 'Zdobądź trzy gwiazdki w jednym rozdziale',
    },
    triplette: {
      nom: 'Hat trick',
      condition: 'Trzy gwiazdki w trzech rozdziałach',
    },
    tacticien: {
      nom: 'Zmysł taktyczny',
      condition: 'Rozwiąż 25 zadań kariery',
    },
    erudit: {
      nom: 'Erudycja',
      condition: 'Zobacz wszystkie dwanaście lekcji kariery',
    },
    revanche: {
      nom: 'Rewanż',
      condition: 'Wygraj po trzech porażkach z rzędu',
    },
    expeditif: {
      nom: 'Ekspres',
      condition: 'Wygraj partię w mniej niż 25 ruchach',
    },
    chirurgien: {
      nom: 'Pewna ręka',
      condition: 'Wygraj pojedynek bez proszenia o pomoc',
    },
    'mi-chemin': {
      nom: 'W połowie drogi',
      condition: 'Dotrzyj do rozdziału 7',
    },
    'sans-filet': {
      nom: 'Bez siatki',
      condition: 'Ukończ rozdział 12',
    },
    couronne: {
      nom: 'Korona',
      condition: 'Ukończ całą karierę',
    },
  },

  career: {
    tag: 'Tryb kariery',
    intro:
      'Od „wiem, jak poruszają się figury” do „cała partia bez siatki”. Każdy rozdział ma lekcję, pięć zadań i przeciwnika dobranego do tego, co każe ci ćwiczyć.',
    needsAccount: 'Kariera pamięta, gdzie jesteś.',
    needsAccountHint:
      'Konto zapamiętuje drogę przez dwanaście rozdziałów. Jest bezpłatne: nazwa i hasło.',
    restartConfirm: 'Zacząć karierę od pierwszego rozdziału?',
    restartHint: 'Gwiazdki, punkty i osiągnięcia kariery zostaną skasowane.',
    restartAction: 'Zacznij od nowa',
    restarted: 'Kariera wyzerowana.',
    restartFailed: 'Nie udało się zacząć od nowa.',
    finished: 'Kariera ukończona.',
    finishedHint:
      'Dwanaście rozdziałów za tobą. Dalej gra się z ludźmi: tam zaczynają się prawdziwe niespodzianki.',
    challengeSomeone: 'Rzuć komuś wyzwanie',
    doItAllAgain: 'Zrób wszystko od nowa',
    restart: 'Uruchom ponownie',
    starsTitle: 'Gwiazdki ze wszystkich rozdziałów',
    badgesTitle: 'Odblokowane osiągnięcia',
    losingStreak: 'Porażki z rzędu: {n}. Zdarza się.',
    easedBefore: 'Przeciwnik schodzi do',
    easedAfter:
      'na tę próbę, żeby złapać rytm. Powtórka lekcji często pomaga bardziej niż kolejna partia: tam wyjaśniono, co kosztuje cię punkty.',
    easedNone:
      'Twój przeciwnik jest już najsłabszy w skali: łagodniejszego nie ma. Powtórka lekcji często pomaga bardziej niż kolejna partia: tam wyjaśniono, co kosztuje cię punkty.',
    reviewLesson: 'Powtórz lekcję',
    playAnyway: 'Zagraj mimo to',
    comingUp: 'wkrótce',
    starsOf3: 'Gwiazdki: {n}/3',
    chapterOf: 'Rozdział {n} z {total}',
    allDone: 'Wszystko zrobione: otwiera się następny rozdział.',
    streakNote: 'Porażki: {n}. Nie liczą się na minus, do przodu prowadzą tylko wygrane.',
    streakNotePlural: 'Porażki: {n}. Nie liczą się na minus, do przodu prowadzą tylko wygrane.',
    badges: 'Osiągnięcia · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Odrzuć zaproszenie od {pseudo}',
    nowFriends: 'Od {pseudo} też było zaproszenie: jesteście teraz znajomymi.',
    requestSent: 'Wysłano zaproszenie: {pseudo}.',
    watchGameOf: 'Oglądaj partię: {pseudo} przeciw {adversaire}',
    seeProfileOf: 'Zobacz profil {pseudo}',
    title: 'Moi znajomi',
    hint: 'Dodaj osoby, z którymi grasz, i zacznij partię jednym kliknięciem.',
    needsAccount: 'Kontakty wymagają konta',
    needsAccountHint:
      'Znajomych szuka się po nazwie, więc jej potrzebujesz. To dziesięć sekund, bez adresu e-mail.',
    challengeSent: 'Wysłano wyzwanie: {pseudo}.',
    challengeSentHint: 'Czekamy na odpowiedź.',
    copyRefused: 'Przeglądarka odmówiła kopiowania.',
    copyRefusedHint: 'Zaznacz link ręcznie.',
    inviteTitle: 'Zaproś kogoś, kogo tu jeszcze nie ma',
    inviteHint: 'Wyślij ten link. Po założeniu konta od razu będziecie znajomymi.',
    oneRequest: 'Jedno zaproszenie do znajomych',
    manyRequests: 'Zaproszenia do znajomych: {n}',
    accept: 'Przyjmij',
    decline: 'Odrzuć',
    addExisting: 'Dodaj kogoś, kto ma już konto',
    searchPlaceholder: 'Nazwa użytkownika…',
    searchAria: 'Szukaj gracza',
    nobodyNamed: 'Nikogo o tej nazwie. Wyślij raczej link z zaproszeniem.',
    add: 'Dodaj',
    myBook: 'Moje kontakty',
    timeControl: 'Tempo gry',
    emptyBook:
      'Na razie nikogo. Wyślij link z zaproszeniem albo wyszukaj nazwę kogoś, kto ma już konto.',
    cancelChallenge: 'Wycofaj wyzwanie',
    challengeSomeone: 'Wyzwij: {pseudo}',
    play: 'Graj',
    removeFromBook: 'Usuń {pseudo} z listy',
    remove: 'Usuń: {pseudo}',
    pendingRequests: 'Oczekujące zaproszenia:',
    pendingGames: 'Oczekujące partie',
    linkGame: 'Partia przez link',
    ratedSuffix: ' · rankingowa',
    join: 'Dołącz',
    deleteGame: 'Usuń tę partię',
    expired: 'wygasło',
    expiresIn: 'wygasa za {temps}',
    online: 'Online',
    offline: 'Offline',
  },

  password: {
    title: 'Zapomniane hasło',
    disabled: 'Odzyskiwanie przez e-mail nie jest włączone na tym serwerze.',
    intro: 'Podaj adres swojego konta: wyślemy link do ustawienia nowego hasła.',
    notPossible: 'Tutaj jeszcze niemożliwe',
    notPossibleHint: 'Ten serwer nie wysyła teraz e-maili, więc nie może przesłać linku.',
    askTheHost:
      'Napisz do osoby prowadzącej tę stronę: może przywrócić ci dostęp. Twoje hasło się nie zmieniło.',
    backToSignIn: 'Wróć do logowania',
    sent: 'Wysłano',
    sentBody: 'Jeśli adres należy do konta, link jest w drodze. Jest ważny godzinę.',
    checkSpam: 'Po kilku minutach nic? Sprawdź spam.',
    emailLabel: 'Adres e-mail',
    emailHint: 'Ten podany przy rejestracji.',
    sending: 'Wysyłanie…',
    sendLink: 'Wyślij link',
    requestFailed: 'Żądanie nie powiodło się.',
    serverUnreachable: 'Serwer jest niedostępny.',
    noEmailNote: 'Odzyskać można tylko konto z potwierdzonym adresem.',
  },

  profile: {
    unavailable: 'Profil niedostępny',
    addressConfirmed: 'Adres potwierdzony: {adresse}',
    title: 'Profil',
    rating: 'Ranking',
    eloAndPeak: 'Elo {elo} · rekord {record}',
    winsShort: '{n} W',
    drawsShort: '{n} R',
    lossesShort: '{n} P',
    provisional: 'tymczasowy',
    gamesPlayed: 'partii',
    winRate: 'Wygrane',
    bestWin: 'Najlepsza wygrana',
    statistics: 'Statystyki',
    ratingHistory: 'Historia rankingu',
    strengths: 'Mocne strony',
    weaknesses: 'Do poprawy',
    memberSinceDate: 'Na stronie od {date}',
    sinceGames: 'od {date}, liczba partii rankingowych: {parties}.',
    seeYouSoon: 'Do zobaczenia!',
    deleteFailed: 'Nie udało się usunąć.',
    gameNotFound: 'Nie znaleziono partii.',
    gameNotFoundHint: 'Mogła zostać usunięta.',
    analysisFailed: 'Analiza niemożliwa.',
    noSuchAccount: 'Nie ma konta o nazwie „{pseudo}”.',
    serviceDown: 'Usługa profili nie odpowiada. Spróbuj za chwilę.',
    seeLeaderboard: 'Zobacz ranking graczy',
    yourRatings: 'Twoje rankingi',
    theirRatings: 'Rankingi gracza',
    detailedStats: 'Szczegółowe statystyki',
    noRatedGame: 'Brak partii rankingowych',
    noRatedGameHint: 'Rankingi pojawią się po pierwszej partii rankingowej z innym kontem.',
    challengeFriend: 'Wyzwij znajomego',
    ratingHistoryTitle: 'Zmiany rankingu',
    recentGames: 'Ostatnie partie',
    noGameSaved: 'Brak zapisanych partii',
    unlistedOpening: 'debiut spoza katalogu',
    halfMoves: 'Półruchy: {n}',
    accuracySuffix: ' · dokładność {n}%',
    analyseThisGame: 'Analizuj tę partię',
    analyseAgainst: 'Analizuj partię z: {adversaire}',
    forgetThisGame: 'Usuń tę partię z historii',
    forgetAgainst: 'Usuń partię z {adversaire}',
    collapseList: 'Zwiń listę',
    showOthers: 'Pokaż pozostałe partie ({n})',
    yourAccount: 'Twoje konto',
    signOut: 'Wyloguj się',
    highestLowest: 'Najwyższy: {max} · najniższy: {min}',
    today: 'dzisiaj',
    yesterday: 'wczoraj',
    daysAgo: '{n} dni temu',
    weeksAgo: '{n} tyg. temu',
    emailToConfirm: 'Adres do potwierdzenia',
    emailNoMail:
      ' Ten serwer nie wysyła jeszcze poczty: potwierdzenie na razie nie jest możliwe, ale adres pozostaje zapisany.',
    emailUntilThen: ' Do tego czasu nie posłuży do odzyskania hasła.',
    linkResent: 'Link wysłany ponownie.',
    linkResentHint: 'Sprawdź skrzynkę.',
    emailSent: 'Wysłano',
    emailUnavailable: 'Niedostępne',
    emailConfirm: 'Potwierdź',
    memberSince: 'W serwisie od',
  },

  stats: {
    whatMeans: 'Co znaczy {mot}',
    colourSplit: '{blancs} białymi, {noirs} czarnymi',
    title: 'Moje statystyki',
    hint: 'Na podstawie zakończonych partii: {n}.',
    needsAccount: 'Statystyki wymagają konta',
    needsAccountHint: 'Liczymy je z zapisanych partii: trzeba wiedzieć, które są twoje.',
    noGame: 'Brak partii rankingowych',
    noGameHint: 'Zagraj kilka partii ze znajomym, a statystyki pojawią się tutaj.',
    days30: '30 dni',
    year1: '1 rok',
    all: 'Wszystko',
    allGames: 'Wszystkie partie',
    asWhite: 'Białymi',
    asBlack: 'Czarnymi',
    gamesCount: 'Partie: {n}',
    weakSpot: 'Twój słaby punkt:',
    thisOpening: 'to otwarcie',
    unlistedOpening: 'Otwarcie spoza katalogu',
    weakSpotAfter: '— {taux}% punktów, partie: {parties}. Praca nad tym wariantem da najwięcej.',
    byOpening: 'Według debiutu',
    noOpening: 'Żaden debiut nie był grany choćby trzy razy: za wcześnie na wnioski.',
    bySpeed: 'Według tempa',
    howGamesEnd: 'Jak kończą się twoje partie',
    wonCount: 'wygrane: {n}',
    wonOne: 'wygrane: {n}',
    scoreBefore: 'Najlepszy wynik:',
    scoreAround: '(około {heure}:00). Najsłabszy:',
    scoreAgainst: '(około {heure}:00).',
    serverHour:
      'Czas serwera, nie twój: stref czasowych nie zapisujemy. Różnica nadal coś mówi, dokładna godzina mniej.',
    clickToExplain:
      'Nazwę otwarcia, tempa lub końcówki można otworzyć: tam jest napisane, co znaczy.',
    endings: {
      checkmate: 'Mat',
      resigned: 'Poddanie',
      timeout: 'Koniec czasu',
      draw: 'Remis',
      stalemate: 'Pat',
      abandoned: 'Rywal wyszedł',
      aborted: 'Przerwana',
    },
  },

  systeme: {
    salon: {
      joined: '{name} dołącza do partii.',
      disconnected: '{name} traci połączenie.',
      declined: '{name} nie chce grać. Partia anulowana.',
      left: '{name} opuszcza partię.',
      drawDeclined: 'Remis odrzucony.',
      takeback: 'Ruch cofnięty.',
      hint: '{name} prosi silnik o podpowiedź.',
      hintSomeone: 'Ktoś prosi silnik o podpowiedź.',
      noShow: '{name} nie czeka na partię. Partia anulowana.',
      notReconnected: '{name} nie wraca do partii.',
      idleAborted: 'Nikt nie zagrał: partia anulowana.',
      aborted: 'Partia anulowana.',
      restarting: 'Serwer uruchamia się ponownie; partia zaraz ruszy dalej.',
    },
  },

  notifications: {
    title: 'Powiadomienia',
    thisDeviceOnly: 'Tylko na tym urządzeniu.',
    channelInvitation: 'Zaproszenia do gry',
    channelFriends: 'Znajomi',
    channelCorrespondence: 'Korespondencyjne',
    channelDailyChallenge: 'Wyzwanie dnia',
    iosNeedsInstall:
      'Na iPhonie i iPadzie powiadomienia działają dopiero po zainstalowaniu aplikacji. Dotknij przycisku udostępniania, potem „Do ekranu początkowego”, i wróć tu przez ikonę.',
    unsupported: 'Ta przeglądarka nie może odbierać powiadomień.',
    needsAccount: 'Potrzebne jest konto: zaproszenie jest do kogoś skierowane.',
    refused:
      'Powiadomienia są zablokowane dla tej strony. Włącz je w ustawieniach przeglądarki, obok adresu.',
    refusedApp:
      'Powiadomienia aplikacji są wyłączone. Włącz je w ustawieniach telefonu: Aplikacje, Le Coup Parfait, Powiadomienia.',
    active: 'To urządzenie będzie powiadamiane.',
    whenWaiting: 'Gdy ktoś na ciebie czeka',
    whenWaitingHint:
      'Propozycja partii, zaproszenie do znajomych, ruch przeciwnika w grze korespondencyjnej.',
    dailyChallenge: 'Wyzwanie dnia',
    dailyChallengeHint: 'Przypomnienie pod koniec dnia, jeśli zadanie wciąż czeka.',
    sendTest: 'Wyślij test',
    stop: 'Nie odbieraj więcej',
    blurb: 'Wiadomość, gdy znajomy zaprasza do gry, i przypomnienie o wyzwaniu dnia. Nic więcej.',
    enable: 'Włącz powiadomienia',
  },

  settings: {
    title: 'Ustawienia',
    subtitle: 'Wszystko działa od razu i zostaje zapisane w przeglądarce.',
    tabsLabel: 'Grupy ustawień',
    tabs: {
      apparence: 'Wygląd',
      echiquier: 'Szachownica',
      son: 'Dźwięk',
      ia: 'Asystent AI',
      notifications: 'Powiadomienia',
    },
    appearance: 'Wygląd',
    theme: 'Motyw',
    themeHint: 'Zmienia nastrój całej aplikacji.',
    themes: {
      aurora: 'Ciemny',
      clair: 'Jasny',
    },
    board: 'Szachownica',
    boardTexture: 'Wzór szachownicy',
    pieceSet: 'Zestaw bierek',
    pieceSetHint: 'Wszystkie na wolnej licencji, zobacz stronę z podziękowaniami.',
    display: 'Wyświetlanie',
    defaultView: 'Widok domyślny',
    pieceMaterial: 'Materiał figur',
    material: 'Materiał',
    pieceColours: 'Kolory figur',
    whitePiecesColour: 'Kolor białych figur',
    blackPiecesColour: 'Kolor czarnych figur',
    white: 'białe',
    black: 'czarne',
    colours3dOnly: 'Tylko dla widoku 3D: figury 2D mają stałe kolory.',
    coordinates: 'Pokazuj współrzędne',
    coordinatesHint: 'Litery i cyfry na brzegach szachownicy.',
    legalMoveHints: 'Pokazuj możliwe ruchy',
    legalMoveHintsHint: 'Pokazuje pola, na które może pójść wybrana figura.',
    safetyHints: 'Koloruj ruchy według zagrożenia',
    safetyHintsHint:
      'Zielony: pole jest bezpieczne. Czerwony: figura przepadnie. Złoty: zyskasz materiał. Pomoc do nauki, którą później wyłączysz.',
    memo: 'Lista kontrolna przed każdym ruchem',
    memoHint:
      'Cztery pytania pod szachownicą, bez odpowiedzi: co zmienił ruch, co atakuje, co zostawiasz bez obrony i jaka jest najgorsza odpowiedź. Także w partiach rankingowych.',
    openingName: 'Nazwa debiutu w trakcie partii',
    openingNameHint: 'Pokazuje nazwę debiutu ruch po ruchu.',
    announceOpening: 'Wypowiadaj nazwę debiutu',
    announceOpeningHint: 'Trener podaje nazwę, gdy się zmienia.',
    commentary: 'Tryb komentarza',
    commentaryHint:
      'Po każdym ruchu silnik pokazuje, co można było zagrać i dlaczego. Niedostępne w grze ze znajomym.',
    commentaryPause: 'Czekaj, aż przeczytasz',
    commentaryPauseHint: 'W trybie z komentarzem rywal czeka, aż wybierzesz „Kontynuuj”.',
    lastMoveHighlight: 'Podświetlaj ostatni ruch',
    notation: 'Zapis ruchów',
    notationLetters: 'Litery — Nf3, Qxd5+',
    notationFigurine: 'Figurki — ♘f3, ♕xd5+',
    notationHint: 'Zapis figurkami znasz z książek: nie zależy od żadnego języka.',
    whiteAlwaysBottom: 'Białe zawsze na dole',
    whiteAlwaysBottomHint: 'Szachownica nie obraca się do twojego koloru.',
    highlightCheck: 'Sygnalizuj szacha',
    highlightCheckHint: 'Czerwona poświata wokół atakowanego króla.',
    premove: 'Zezwalaj na ruchy z wyprzedzeniem',
    premoveHint: 'Graj w czasie ruchu przeciwnika; twój ruch nastąpi zaraz po nim.',
    evalBarInGame: 'Pasek oceny w trakcie partii',
    evalBarInGameHint: 'Niezalecane: widząc ocenę w trakcie gry, nie nauczysz się oceniać.',
    animationSpeed: 'Szybkość animacji',
    animationInstant: 'natychmiast',
    effects: 'Efekty wizualne',
    effectsHint: 'Ogranicz efekty, jeśli interfejs się zacina.',
    effectsHigh: 'Efektowne',
    effectsLow: 'Wydajność',
    effectsDetail:
      'Efektowny: szkło, cienie, blask i odbicia. Wydajny: wszystko wyłączone, ta sama aplikacja, tylko lżejsza.',
    sound: 'Dźwięk',
    soundEffects: 'Efekty dźwiękowe',
    soundEffectsHint: 'Inny dźwięk dla ruchu, bicia i szacha.',
    haptics: 'Wibracje',
    hapticsHint: 'Telefon wibruje przy ruchach, biciach i macie.',
    voiceEnabled: 'Komentarz głosowy',
    voiceEnabledHint: 'Trener czyta wyjaśnienia na głos w lekcjach i analizie.',
    volume: 'Głośność',
    speechEngine: 'Synteza mowy',
    engineNeural: 'Głos neuronowy (zalecany)',
    engineSystem: 'Głos przeglądarki',
    engineHint:
      'Głos neuronowy powstaje na twoim serwerze, bez osób trzecich. Brzmi naturalniej, ale zaczyna nieco później.',
    neuralVoice: 'Głos neuronowy',
    neuralVoiceFirst: 'Pierwszy dostępny głos',
    browserVoiceFallback: 'Głos przeglądarki (zapasowy)',
    voiceSelect: 'Głos',
    systemDefaultVoice: 'Domyślny głos systemu',
    voiceOnline: '(online)',
    noVoices: 'Brak głosu dla tego języka. Zainstaluj go w ustawieniach systemu.',
    voiceRate: 'Tempo mowy',
    voicePitch: 'Wysokość głosu',
    announceMoves: 'Wypowiadaj każdy ruch',
    announceMovesHint: 'Czyta ruch na głos. Przydatne, gdy nie patrzysz na ekran.',
    testVoice: 'Przetestuj głos',
    testVoiceNeural: 'Głos neuronowy',
    testVoiceBrowser: 'Głos przeglądarki',
    neuralUnavailable: 'Naturalny głos jest niedostępny: mówi twoje urządzenie.',
    language: 'Język',
    languageHint: 'Język interfejsu. Lekcje i wyjaśnienia pozostają po francusku lub angielsku.',
    languageGroupLabel: 'Język interfejsu',
    languageCoverage:
      'Francuski i angielski są kompletne. W innych językach brakujące teksty są po angielsku.',
    account: 'Konto',
    reset: 'Przywróć ustawienia domyślne',
    resetConfirm: 'Przywrócić wszystkie ustawienia?',
    preview: 'Podgląd na żywo',
    previewHint: 'Pola „{damier}”, figury „{pieces}”. Kliknij figurę, by zobaczyć jej ruchy.',
  },

  editor: {
    emptySquare: '{c}, puste',
    pieces: {
      wp: 'Biały pion',
      wn: 'Biały skoczek',
      wb: 'Biały goniec',
      wr: 'Biała wieża',
      wq: 'Biały hetman',
      wk: 'Biały król',
      bp: 'Czarny pion',
      bn: 'Czarny skoczek',
      bb: 'Czarny goniec',
      br: 'Czarna wieża',
      bq: 'Czarny hetman',
      bk: 'Czarny król',
    },
    legalMoves: 'Możliwe ruchy: {n}.',
    legalMovesOne: 'Możliwe ruchy: {n}.',
    title: 'Edytor pozycji',
    hint: 'Odtwórz pozycję widzianą gdzie indziej, a potem ją przeanalizuj lub zagraj.',
    needAKing: 'Musi być król każdego koloru.',
    oneKingEach: 'Może być tylko jeden król każdego koloru.',
    pawnOnEdge: 'Pion nie może stać na pierwszej ani ostatniej linii.',
    impossible: 'Niemożliwa pozycja: króla można by już zbić.',
    incomplete: 'Pozycja niepełna.',
    startingPosition: 'Pozycja początkowa',
    analyseThis: 'Analizuj tę pozycję',
    playVsComputer: 'Zagraj ją z komputerem',
    pieceToPlace: 'Bierka do ustawienia',
    fenAria: 'Pozycja w formacie FEN',
  },

  board: {
    arrowExplanation: 'Wyjaśnienie ruchu {coup}',
    title: 'Szachownica elektroniczna',
    hint: 'Graj na własnej szachownicy, partia podąża za tobą.',
    connect: 'Połącz szachownicę elektroniczną',
    promotionOn: 'Promocja na {case}: jaka figura?',
    pieceQueen: 'Hetman',
    pieceRook: 'Wieża',
    pieceBishop: 'Goniec',
    pieceKnight: 'Skoczek',
    pieceKing: 'Król',
    piecePawn: 'Pion',
    disconnect: 'Rozłącz',
    upsideDown: 'Szachownica ustawiona odwrotnie: uwzględniamy to, nic nie zmieniaj.',
    noLeds: 'Ta szachownica nie ma diod: pola do poprawienia są wypisane tutaj.',
    toFix: 'Do poprawienia',
    pieceInHand: 'Figura w ręce',
    ready: 'Gotowe',
  },

  explain: {
    seeOnBoard: 'Zobacz „{terme}” na szachownicy',
    noExplanation:
      'Brak wyjaśnienia dla „{cle}”: tego przypadku aplikacja jeszcze nie umie nazwać.',
    yourGamesBefore: 'Twoje partie:',
    yourGamesAfter: ', zdobyte',
    pointsScored: '% punktów.',
    endedThusBefore: 'Twoje partie z takim końcem:',
    endedThusMiddle: ', w tym',
    wonSuffix: 'wygranych.',
    wonSuffixOne: 'wygrana.',
    definingMoves: 'Ruchy, które go określają',
    youPlayedItBefore: 'Liczba twoich partii:',
    youPlayedItAfter: '– w tym',
    inGlossary: 'Zobacz „{terme}” w słowniczku',
    readingBook: 'Czytanie książki debiutów…',
    notInBook: 'Tego debiutu nie ma w książce: nazwa pochodzi z zapisanej partii.',
    withWhite: '{n} białymi, zdobyte',
    exploreOpening: 'Poznaj ten debiut',
  },

  homeIn: {
    seeTheMap: 'Zobacz mapę',
    hello: 'Cześć, {pseudo}',
    startCareer: 'Rozpocznij karierę',
    reviewPath: 'Obejrzyj przebytą drogę',
    start: 'Zacznij',
    analyseAGame: 'Przeanalizuj partię',
  },

  chemin: {
    rankPoints: '{rang} · {xp} pkt',
    nextRankAt: '{rang} przy {seuil}',
    topRank: 'najwyższa ranga',
    rankAria: 'Ranga kariery: {rang}, punkty: {xp}. Zobacz karierę',
    tierOf: 'Twój szczebel · {n} z {total}',
    tierUnknown: 'Twój poziom',
    tierBounds: '{min} – {max}',
    tierBoundsTop: 'od {min}',
    estimatedAt: 'szacowane na {elo}',
    tierAria: 'Szczebel {n} z {total}, {pct}% drogi do następnego',
    whatCostsPoints: 'Co kosztuje cię punkty',
    noLevelTitle: 'Jaki masz poziom?',
    noLevelText:
      'Wystarczy pozycji: {n}, by ustalić jeden ze szczebli ({total}) i wiedzieć, nad czym pracować.',
    takeTest: 'Zrób test poziomu',
    nextStep: 'Następny krok · rozdział {n} z {total}',
    chaptersAria: 'Rozdział {n} z {total}',
    stepDone: 'zrobione',
    duelAgainst: 'Pojedynek: {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Kontynuuj',
    careerDone: 'Kariera ukończona',
    careerBlurb: 'Rozdziały: {n}, od pierwszego ruchu do pierwszej czystej wygranej.',
    daily: 'Wyzwanie dnia',
    dailyTodo: 'Do zrobienia',
    dailyDone: 'Rozwiązane',
    dailyTodoHint: 'Jedna pozycja · graj',
    dailyDoneHint: 'Dziś {xp} / {total} punktów',
    streak: 'Seria',
    days: 'Dni: {n}',
    daysOne: '{n} dzień',
    alsoForYou: 'Także dla ciebie',
    reviewLastGame: 'Przejrzyj ostatnią partię',
    reviewLastGameAgainst: 'Przejrzyj partię przeciw: {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} pkt',
    title: 'Dziś',
    questsDone: 'Zadania: {faites} / {total} · {xp} / {max} pkt · następna pozycja o północy',
    oneQuestDone: 'Zadania: {faites} / {total} · {xp} / {max} pkt · następna pozycja o północy',
    drawing: 'Losowanie pozycji dnia…',
    unavailable: 'Zadanie dnia jest niedostępne: może baza zadań nie jest jeszcze wczytana.',
    hint: 'Jedno wspólne zadanie na twoim poziomie i trzy cele, do północy.',
    doneToday: 'Zadanie dnia zrobione',
    harder: 'Trudniej:',
    otherQuests: 'Pozostałe cele dnia',
    pointsAria: 'Punkty z dziś',
    collapse: 'Zwiń zadanie dnia',
    done: 'Zadanie zrobione',
    findTheMove: 'Znajdź wygrywający ruch',
    tierLevel: '{tranche} · poziom {cote}',
    levelOnly: 'Poziom {cote}',
    comeBackTomorrow: ' · wróć jutro',
    onePosition: ' · jedna pozycja',
    needsAccount: 'Zadanie dnia wymaga konta, darmowego i bez reklam.',
    needsAccountHint:
      'Jest takie samo dla wszystkich i liczy się do twojej serii: bez konta nie ma komu go przypisać. Gra, nauka i analiza są dostępne bez konta.',
  },

  auth: {
    signIn: 'Logowanie',
    signUp: 'Załóż konto',
    username: 'Nazwa użytkownika',
    email: 'Adres e-mail',
    password: 'Hasło',
    passwordConfirm: 'Potwierdź hasło',
    submitSignIn: 'Zaloguj się',
    submitSignUp: 'Załóż moje konto',
    noAccount: 'Nie masz jeszcze konta?',
    hasAccount: 'Masz już konto?',
    orGuest: 'albo kontynuuj bez konta',
    emailOptional: 'opcjonalny — służy tylko do odzyskania hasła',
    usernameHint: 'Od 3 do 20 znaków: litery, cyfry, myślnik i podkreślnik.',
    passwordHint: 'Minimum 8 znaków.',
    signInTitle: 'Miło cię znowu widzieć',
    signUpTitle: 'Dołącz do **Le Coup Parfait**',
    signInBlurb: 'Wróć do swojego rankingu, partii i postępów.',
    signUpBlurb: 'Nazwa użytkownika i hasło. To wszystko, i to za darmo na zawsze.',
    usernameHintLong: 'Od 3 do 20 znaków: litery, cyfry, łącznik, podkreślnik.',
    passwordHintLong: 'Co najmniej 8 znaków. Długość liczy się bardziej niż symbole.',
    forgotPassword: 'Nie pamiętasz hasła?',
    emailHint: 'Opcjonalnie. Tylko do odzyskania hasła. Nikomu go nie przekazujemy.',
    emailHintNoMail:
      'Nieobowiązkowe i na razie bez pożytku: serwer nie wysyła jeszcze e-maili, więc utraconego hasła nie da się odzyskać. Wybierz takie, które zapamiętasz.',
    trySuggestion: 'Spróbuj „{pseudo}”',
    continueWithout: 'albo graj dalej bez konta →',
    whatAccountAdds:
      'Gra, nauka, zadania i analiza działają bez konta. Konto dodaje karierę, zapisane analizy, zadanie dnia, serię, ranking i historię.',
    invitesYou: '{pseudo} zaprasza cię do gry',
    pickNameAndPlay: 'Wybierz nazwę i wejdź do gry. Bez konta.',
    yourName: 'Twoje imię',
    play: 'Graj',
    orSignUpBelow:
      'Albo załóż konto poniżej: {pseudo} trafi na twoją listę, a ranking zostanie z tobą od partii do partii.',
    gameFailed: 'Nie udało się rozpocząć partii.',
    serverUnreachable: 'Serwer jest nieosiągalny.',
    accountsUnreachable: 'Usługa kont jest nieosiągalna. Możesz grać dalej bez konta.',
    welcome: 'Witaj, {pseudo}.',
    welcomeBack: 'Miło cię znowu widzieć, {pseudo}.',
    language: 'Język',
    languageHint:
      'Język twojego konta: będzie na każdym urządzeniu, na którym się zalogujesz. Zmienisz go w każdej chwili w ustawieniach.',
    welcomeHint: 'Konto gotowe. Kilka ustawień i gramy.',
    skipAll: 'Pomiń, zrobię to później',
    nothingFinal: 'Wszystko jest w ustawieniach i profilu. Nic nie jest ostateczne.',
    avatarTitle: 'Oto twój awatar',
    avatarHint: 'Wylosowany, by od razu było cię widać. Dotknij innego, jeśli ci nie pasuje.',
    avatarYours: 'Twój awatar',
    avatarPick: 'Wybierz ten awatar',
    avatarFailed: 'Nie udało się zmienić.',
    levelTitle: 'Jaki mniej więcej masz poziom?',
    levelHint: 'To wyznacza pierwszego rywala. Ranking zdobywasz, grając.',
    levelBeginner: 'Zaczynam',
    levelBeginnerHint: 'Odkrywam grę albo znam tylko zasady.',
    levelCasual: 'Gram od czasu do czasu',
    levelCasualHint: 'Z rodziną lub znajomymi, bez nauki.',
    levelRegular: 'Gram regularnie',
    levelRegularHint: 'Online wygrywam mniej więcej co drugą.',
    levelClub: 'Gram w klubie',
    levelClubHint: 'Mam debiuty i widzę typowe motywy.',
    levelStrong: 'Gram mocno',
    levelStrongHint: 'Z rankingiem lub odpowiednikiem online.',
    eloTitle: 'Jakie masz Elo?',
    eloHint: 'Jeśli je znasz: z federacji lub innej strony. Wyznacza tylko pierwszego rywala.',
    eloField: 'Moje Elo',
    orPlaceYourself: 'Albo oceń się na oko',
    orYourRating: 'Albo twoje Elo:',
    yourEloAria: 'Twój ranking Elo',
    dontKnow: 'Nie wiem: zmierz',
    dontKnowHint: 'Dwanaście pozycji, sześć minut. Ranking się nie zmieni.',
    firstOpponentBefore: 'Pierwszy rywal:',
    firstOpponentLevel: 'poziom {niveau}',
    firstOpponentElo: 'około {elo} Elo',
    firstOpponentAfter: 'Wszystkie {paliers} poziomów zostaje dostępnych na suwaku.',
    themeTitle: 'Wybierz nastrój',
    themeHint:
      'Zmiana jest natychmiastowa. „Kontrast” pomaga w pełnym słońcu i przy zmęczonych oczach.',
    coachTitle: 'Czy trener ma ci towarzyszyć?',
    coachHint: 'Po każdym ruchu: ile był wart, co można było zagrać i dlaczego.',
    coachCommentaryHint: 'Zalecane na początek. Wyłączysz to w partii jednym kliknięciem.',
    coachVoice: 'Czytaj wyjaśnienia na głos',
    coachVoiceHint: 'By nie odrywać wzroku od szachownicy. Nie działa przy wyciszonym urządzeniu.',
    notificationsTitle: 'Dowiedz się, gdy znajomy cię zaprosi',
    notificationsHint:
      'Zaproszenie wygasa po pięciu minutach: bez powiadomienia przepadnie. Nic więcej nie wyślemy.',
    notificationsOn: 'Włączone na tym urządzeniu.',
    notificationsEnable: 'Włącz powiadomienia',
    notificationsRefused:
      'Przeglądarka odrzuciła je dla tej strony. Możesz je włączyć obok adresu.',
    installManualTitle: 'Umieść na ekranie głównym',
    installManualHint:
      'Dotknij „Udostępnij” w przeglądarce, potem „Do ekranu początkowego”. Na iPhonie i iPadzie włącza to też powiadomienia.',
    installNoStore: 'Nic do pobrania ze sklepu: to ta sama strona obok innych aplikacji.',
    installTitle: 'Zainstaluj aplikację',
    installHint: 'Ikona na ekranie głównym, pełny ekran. Nic nie pobierasz ze sklepu.',
    install: 'Zainstaluj',
    installDone: 'Gotowe, albo przeglądarka zrobi to ze swojego menu.',
    errors: {
      usernameTaken: 'Ta nazwa jest już zajęta.',
      invalidCredentials: 'Błędna nazwa użytkownika lub hasło.',
      weakPassword: 'Hasło za krótkie (minimum 8 znaków).',
      invalidUsername: 'Nieprawidłowa nazwa: od 3 do 20 znaków alfanumerycznych.',
      usernameTooShort: 'Nazwa za krótka: co najmniej trzy znaki.',
      usernameTooLong: 'Nazwa za długa: najwyżej dwadzieścia znaków.',
      usernameCharacters:
        'Nazwa nie ma spacji ani znaków diakrytycznych: jest też adresem profilu. Tylko litery, cyfry, łącznik i podkreślenie.',
      linkExpired: 'Ten link wygasł albo do niczego nie pasuje. Poproś o nowy.',
      emailTaken: 'Ten adres jest już używany.',
      generic: 'Coś poszło nie tak. Spróbuj jeszcze raz.',
    },
    google: {
      button: 'Kontynuuj z Google',
      or: 'albo',
      expired: 'Czas minął: zacznij od nowa od „Kontynuuj z Google”.',
      alreadyUsed: 'To konto Google jest już połączone z innym kontem na tej stronie.',
      failCancelled: 'Logowanie przez Google anulowane.',
      failRefused: 'Google nie potwierdził tożsamości. Spróbuj ponownie.',
      failUnavailable: 'Ten serwer nie oferuje logowania przez Google.',
      failKnownEmail:
        'Konto na tej stronie już używa adresu tego konta Google i nie da się go z nim połączyć. Zaloguj się swoją nazwą.',
      chooseTitle: 'Została tylko nazwa użytkownika',
      chooseHello: 'Cześć, {nom}!',
      chooseBlurb: 'Konto Google potwierdzone. Wybierz nazwę widoczną w partiach i rankingu.',
      chooseSubmit: 'Załóż moje konto',
      chooseExpired: 'Ta rejestracja wygasła.',
      chooseRestart: 'Zacznij od nowa z Google',
      mergeTitle: 'Masz już konto?',
      mergeBlurb:
        'Konto „{pseudo}” już używa adresu twojego konta Google. Jeśli jest twoje, podaj jego hasło: potem zalogujesz się do niego przez Google.',
      mergeSubmit: 'Połącz z moim kontem',
      mergeOtherQuestion: 'To nie twoje konto?',
      mergeOtherLink: 'Załóż nowe',
      mergeWrongPassword: 'To nie jest hasło do tego konta.',
      mergeDone: 'Google jest połączone z twoim kontem {pseudo}: możesz się teraz nim logować.',
      link: 'Połącz moje konto Google',
      linked: 'Logowanie przez Google włączone',
      linkedNow: 'Twoje konto Google jest połączone: możesz się teraz nim logować.',
      linkedElsewhere: 'To konto Google jest już połączone z innym kontem na tej stronie.',
      noPasswordDelete:
        'Twoje konto powstało przez Google i nie ma hasła: do potwierdzenia wystarczy nazwa.',
    },
  },

  about: {
    licence: 'Wolne oprogramowanie · AGPL-3.0',
    title: 'O Le Coup Parfait',
    whatBefore: 'Le Coup Parfait to platforma szachowa stworzona, by',
    whatStrong: 'się uczyć',
    whatAfter:
      ', a nie tylko grać. Różnica polega na jednym: gdy popełnisz błąd, narzędzie nie pokazuje samej liczby, lecz mówi, co zostało przeoczone, słowami, których używają szachiści.',
    freeTitle: 'Dlaczego to darmowe',
    free1:
      'Bo nic tu nie jest drogie. Silnik Stockfish jest wolny i bezpłatny. Dane debiutów i zadań należą do domeny publicznej, podarowane przez Lichess. Figury i dźwięki mają wolne licencje. Głos pochodzi z wolnego modelu na tym serwerze albo z twojego systemu: nic nie przechodzi przez płatną usługę.',
    free2:
      'Zostaje tylko hosting, a ta aplikacja działa na skromnej maszynie. Nie ma więc płatnych funkcji, abonamentu ani dziennych limitów i niczego takiego nie planujemy.',
    dataTitle: 'Co się dzieje z twoimi danymi',
    data1:
      'Żadnych trackerów, reklam ani pomiaru oglądalności. Czcionki pochodzą z tego serwera, właśnie po to, by twój adres IP nie trafił gdzie indziej. To, co jednak wychodzi, i tylko gdy z tego korzystasz (końcówki wysyłane do tablic Lichess, import partii, asystent AI, powiadomienia), opisuje polityka prywatności.',
    data2:
      'Ustawienia są w twojej przeglądarce. Jeśli założysz konto, przechowujemy nazwę użytkownika, skrót hasła, rankingi, partie i postępy. Adres e-mail jest opcjonalny i służy tylko do odzyskania hasła. Konto możesz usunąć w każdej chwili.',
    privacyLink: 'Przeczytaj politykę prywatności',
    howTitle: 'Jak to działa',
    how1: 'Dwa silniki pracują razem. W przeglądarce wersja WebAssembly Stockfisha ocenia natychmiast każdy ruch i niczego nigdzie nie wysyła. Na serwerze wersja natywna działa z pełną mocą przy analizach całych partii.',
    how2Before: 'Wyjaśnień nie pisze model językowy, lecz',
    how2Strong: 'analizator geometryczny',
    how2After:
      'napisany dla tego projektu: rozpoznaje na szachownicy widełki, związania, rożny, wolne piony i placówki, około czterdziestu motywów, i na tej podstawie pisze. Dlatego wszystko, co twierdzi, da się sprawdzić na szachownicy, a ta sama pozycja daje zawsze to samo wyjaśnienie.',
    selfHostTitle: 'Postaw to u siebie',
    selfHostBefore:
      'Kod jest na licencji AGPL. Możesz go pobrać, zmienić i uruchomić w domu: jedno',
    selfHostAfter:
      'wystarczy. Tak to zresztą pomyślano: instancja dla ciebie i przyjaciół, niezależna od nikogo.',
    numbersTitle: 'W liczbach',
    openings: 'nazwane debiuty',
    puzzles: 'zadania taktyczne',
    lessons: 'lekcje z przewodnikiem',
    levels: 'poziomy przeciwników',
    personalities: 'osobowości, każda z własnym stylem',
    chapters: 'rozdziały kariery',
    words: 'słowa wyjaśnione po ludzku',
    tablebases: 'figur: końcówki grane bezbłędnie',
    credits: 'Autorzy i licencje użytych zasobów',
  },

  lesson: {
    stepOf: 'Krok {n} / {total}',
    wrongMove: 'To nie ten ruch. Spróbuj jeszcze raz.',
    cannotShow: 'Nie można tu pokazać tego ruchu.',
    notFound: 'Nie znaleziono lekcji',
    notFoundHint: 'Ta lekcja nie istnieje albo zmieniła nazwę.',
    backToCurriculum: 'Wróć do programu',
    yourTurn: 'Twój ruch.',
    coach: 'Trener',
    muteCoach: 'Wycisz trenera',
    unmuteCoach: 'Włącz głos trenera',
    replay: 'Posłuchaj jeszcze raz',
    previous: 'Poprzedni',
    nextLesson: 'Następna lekcja',
    replayStep: 'Powtórz ten krok',
    trapBrief: 'Zanim zaczniesz',
    trapOpening: 'Otwarcie',
    trapSide: 'Grasz',
    trapSideWhite: 'Grasz białymi',
    trapSideBlack: 'Grasz czarnymi',
    trapRisk: 'Jeśli przeciwnik się nie złapie',
    trapTheme: 'Motyw',
    trapLength: '{minutes} min · kroki: {steps}',
    trapDiscover: 'Poznaj',
    trapDiscoverHint: 'trener wyjaśnia każdy ruch',
    trapResume: 'Wznów',
    trapResumeHint: 'jesteś na kroku {n}',
    trapRevise: 'Powtórz',
    trapReviseHint: 'zagraj wariant bez pomocy',
    trapVerified: 'Wariant sprawdzony ruch po ruchu',
    trapBackToBrief: 'Wróć do opisu',
    revisionBadge: 'Powtórka',
    revisionSilent: 'Trener milczy. Zagraj wariant z pamięci.',
    revisionWatch: 'Patrz: ten ruch wykona się sam.',
  },

  lessonNew: {
    appendixHeading: 'Dodatek',
    appendixInline: 'dodatek',
  },

  lessonExtra: {
    theMoveWas: 'Ten ruch to {coup}. Zagraj go, żeby iść dalej.',
    showMe: 'Pokaż mi',
    finish: 'Zakończ',
    carryOn: 'Kontynuuj',
  },

  draw: {
    namesPlaceholder: 'Zofia\nJakub\nHanna\nMichał',
    title: 'Losowanie',
    intro:
      'Kolory w partii, pary rundy, kolejność. Losowanie, które wszyscy widzą i nikt nie podważa.',
    what: 'Co losować',
    colours: 'Kolory',
    pairs: 'Pary',
    firstPlayer: 'Pierwszy gracz',
    secondPlayer: 'Drugi gracz',
    player1: 'Gracz 1',
    player2: 'Gracz 2',
    drawAgain: 'Losuj ponownie',
    white: 'Białe',
    black: 'Czarne',
    hasColour: 'kolor: {couleur}',
    playersCount: 'gracze: {n}',
    onePlayer: 'gracze: {n}',
    table: 'Szachownica {n}',
    sitsOut: 'pauzuje w tej rundzie.',
    drawOrder: 'Losuj kolejność',
    order: 'Kolejność',
    drawColours: 'Losuj kolory',
    result: 'Wynik losowania',
    playersOnePerLine: 'Gracze, po jednym w wierszu',
    noName: 'Nie ma jeszcze imion.',
    oddNumber: '— liczba nieparzysta: ktoś pauzuje.',
    redoPairs: 'Ułóż pary ponownie',
    makePairs: 'Ułóż pary',
    tables: 'Szachownice',
    reshuffle: 'Potasuj ponownie',
  },

  arena: {
    soloTitle: 'Turniej z komputerem',
    howMany: 'Ilu przeciwników',
    opponentsCount: 'Przeciwnicy: {n}',
    gamesToPlay: 'Partie do rozegrania: {n}',
    theirStrength: 'Ich siła',
    level: 'Poziom',
    randomRange: 'Przeciwnicy będą losowani od około {min} do {max} Elo.',
    sameStrength: 'Każdy przeciwnik będzie miał około {elo} Elo.',
    opponentMissing: 'Nie znaleziono przeciwnika.',
    roundOf: 'Runda {n} z {total}',
    rankOf: 'Miejsce {rang} z {total}. Punkty: {points}.',
    rankOfOne: 'Miejsce {rang} z {total}. Punkty: {points}.',
    newTournament: 'Nowy turniej',
    standings: 'Tabela',
    eloGamesPlayed: '{elo} Elo · partie: {n}',
    eloOneGamePlayed: '{elo} Elo · partie: {n}',
    yourRound: 'Runda {n} · twoja partia',
    youPlay: '{elo} Elo · twój kolor: {couleur}',
    round: 'Runda {n}',
    back: '← Wróć do turniejów',
    onlyHuman: 'Jesteś tu jedynym człowiekiem. Z każdym grasz raz, a o miejscu decydują punkty.',
    levelHint: 'Poziom to punkt odniesienia: losowo rywale są dobierani wokół niego.',
    variedStrengths: 'Różna siła',
    sameLevel: 'Wszyscy na tym samym poziomie',
    aroundLevel: 'Wokół poziomu',
    composeField: 'Ułóż stawkę',
    recompose: 'Ułóż stawkę od nowa.',
    yourTournament: 'Twój turniej',
    youWin: 'Wygrywasz turniej.',
    tryStronger: 'Wróć z silniejszą stawką: tak się uczysz.',
    fullStandings: 'Pełna tabela jest poniżej, partia po partii.',
    abandon: 'Porzuć ten turniej',
    playThisGame: 'Zagraj tę partię',
    results: 'Wyniki',
    simulatedTitle: 'Wynik wylosowany z różnicy rankingów; partii nie rozegrano.',
    simulated: 'symulowana',
  },

  studies: {
    noChapterShort: 'Brak rozdziałów',
    defaultChapterTitle: 'Rozdział {n}',
    title: 'Moje studia',
    hint: 'Zachowaj pozycje z notatkami: swoje otwarcia, partię do zrozumienia, temat końcówki.',
    needsAccount: 'Studia wymagają konta',
    needsAccountHint:
      'Studium jest twoje i ma czekać następnym razem: trzeba wiedzieć, czyje jest.',
    createFailed: 'Nie udało się utworzyć.',
    newTitlePlaceholder: 'Tytuł studium: „Moja obrona przeciw 1.e4”',
    newTitleAria: 'Tytuł nowego studium',
    create: 'Utwórz',
    empty:
      'Nie ma jeszcze studiów. Zacznij od najbardziej przydatnego: otwarcia, które grasz i jeszcze nie rozumiesz.',
    chapters: 'rozdziały: {n}',
    oneChapter: 'rozdziały: {n}',
    updatedOn: ' · aktualizacja: ',
    shareable: 'Udostępnione linkiem',
    private: 'Prywatne',
    shareableShort: 'Udostępnione',
    linkCopied: 'Link skopiowany.',
    linkCopiedHint: 'Każdy, kto otworzy link, zobaczy studium.',
    copyRefused: 'Odmowa kopiowania.',
    copyRefusedHint: 'Zaznacz adres ręcznie.',
    notFound: 'Nie znaleziono studium',
    notFoundHint: 'Nie istnieje albo autor go nie udostępnił.',
    noMoveYet: 'Nie ma jeszcze ruchów.',
    noNoteOnMove: 'Brak notatki do tego ruchu.',
    copiedShort: 'Link skopiowany',
    share: 'Udostępnij',
    playMoves: 'Graj na szachownicy: ruchy trafią do rozdziału.',
    browseMoves: 'Przeglądaj ruchy rozdziału.',
    addChapter: 'Dodaj rozdział na początek: to pozycja i jej ciąg dalszy.',
    noChapter: 'To studium nie ma jeszcze rozdziałów.',
    commentedMove: 'Ten ruch ma notatkę',
    noteOnStart: 'Notatka do pozycji wyjściowej',
    noteOnMove: 'Notatka do tego ruchu',
    notePlaceholder: 'Dlaczego ten ruch? Co przygotowuje?',
    noteAria: 'Notatka do ruchu',
    deleteChapter: 'Usuń ten rozdział',
  },

  reset: {
    incompleteLink: 'Niepełny link',
    incompleteLinkHint: 'Otwórz link dokładnie tak, jak wygląda w e-mailu, bez przepisywania.',
    askNewLink: 'Poproś o nowy link',
    title: 'Nowe hasło',
    rule: 'Co najmniej osiem znaków. To jedyna zasada.',
    newPassword: 'Nowe hasło',
    repeat: 'Powtórz je',
    mismatch: 'Hasła nie są takie same.',
    failed: 'Zmiana się nie powiodła.',
    changed: 'Hasło zmienione.',
    changedHint: 'Zaloguj się nowym.',
    serverUnreachable: 'Serwer jest niedostępny.',
    sessionsClosed:
      'Wszystkie otwarte sesje zostaną zamknięte, także na innych urządzeniach. Wszędzie trzeba będzie zalogować się ponownie.',
    saving: 'Zapisywanie…',
    submit: 'Zmień hasło',
  },

  tournament: {
    streakDoubled: 'Zwycięstwa z rzędu: {n} — punkty liczą się podwójnie',
    notFound: 'Nie znaleziono areny',
    arenaLine: '{cadence} · arena {duree} min · {debut}',
    notFoundHint: 'Nie istnieje albo adres jest niepełny.',
    allArenas: 'Wszystkie areny',
    nobodyRegistered: 'Nikt się jeszcze nie zapisał.',
    over: 'Arena zakończona. Tabela jest ostateczna.',
    signIn: 'Zaloguj się',
    signInAfter: '— by wziąć udział. Tabelę możesz śledzić bez konta.',
    started: 'Arena trwa: możesz dołączyć i grać od następnej rundy.',
    startsAt: 'Początek o {heure}.',
    gameRunning: 'Twoja partia trwa: zaraz ją otworzymy.',
    inQueue: 'W kolejce. Gdy tylko rywal będzie wolny, zaczniecie grę.',
    registered: 'Zapisano. Arena zacznie się o wyznaczonej porze.',
    takeABreak: 'Zrób przerwę',
    paused: 'Pauza. Punkty zostają.',
    scoring:
      'Dwa punkty za wygraną, jeden za remis. Od drugiej wygranej z rzędu punkty się podwajają: dzięki temu arenę można wygrać do samego końca.',
  },

  watch: {
    freeSeatName: 'wolne miejsce',
    versusWord: 'przeciw',
    yourFriend: 'twój znajomy',
    join: 'dołącz',
    spectators: 'oglądający: {n}',
    spectatorsOne: 'oglądający: {n}',
    secondsAgo: '{n} s temu',
    minutesAgo: '{n} min temu',
    intro: 'Trwające partie, partie szukające przeciwnika i gry znajomych z komputerem.',
    backToLiveOne: 'Wróć na żywo: opóźnienie w ruchach: {n}',
    backToLiveMany: 'Wróć na żywo: opóźnienie w ruchach: {n}',
    noEval: 'Podczas gry nie pokazujemy oceny: {raison} Podsumowanie pojawi się na końcu.',
    noEvalReason: 'można by w ten sposób podpowiedzieć ruch na czacie.',
    serverDown: 'Serwer gry nieosiągalny',
    serverDownHint: 'Nie wiadomo, kto gra. Sprawdź, czy serwer partii działa.',
    noFriendPlaying: 'Nikt ze znajomych teraz nie gra',
    noFriendPlayingHint:
      'Gdy ktoś zacznie partię, pojawi się tutaj i będzie można śledzić ją ruch po ruchu.',
    seeAllGames: 'Zobacz wszystkie partie',
    nobodyPlaying: 'Nikt teraz nie gra',
    nobodyPlayingHint:
      'Rozpoczęte partie pojawią się tutaj i będzie można śledzić je ruch po ruchu.',
    freeSeat: ' · wolne miejsce',
    rated: ' · rankingowa',
    gameGone:
      'Partia mogła się skończyć albo trwa ponad dwadzieścia minut. Widać tu tylko niedawne partie znajomych.',
    notPlaying: '{pseudo} teraz nie gra',
    youAreWatching: 'Oglądasz partię:',
    seeWhoPlays: 'Zobacz, kto gra',
    readOnly: '. Tylko podgląd: nie możesz grać za kogoś.',
  },

  entetes: {
    tournois: 'Przeciw komputerowi, od razu, albo na arenie z tymi, którzy są online.',
  },

  tools: {
    clockBlurb:
      'Dwa zegary, przyrost, każdy dotyka swojej strony po ruchu. Połączony z elektroniczną szachownicą zapisuje partię.',
    eloBlurb:
      'Twój ranking, współczynnik K, partie: ile turniej ci daje lub zabiera, i twój wynik rankingowy. Według wzoru FIDE.',
    drawTitle: 'Losowanie',
    drawBlurb: 'Kto ma białe, kto z kim gra, w jakiej kolejności. Losowanie na oczach wszystkich.',
    arbiterTitle: 'Ściąga sędziowska',
    arbiterBlurb:
      'Dotknięta figura, nieprawidłowy ruch, chorągiewka, reklamowany remis: co mówią przepisy FIDE, na jednej stronie.',
    intro: 'To, co przydaje się wokół szachownicy: do partii prawdziwymi figurami, twarzą w twarz.',
  },

  community: {
    title: 'Społeczność',
    leaderboardBlurb:
      'Kto tu gra i na jakim poziomie. Każde tempo ma własny ranking, a zadania liczą się osobno.',
    statsBlurb:
      'Co partie mówią o twojej grze: debiut z najsłabszym wynikiem, tempo, które ci pasuje, pora, o której grasz źle.',
    intro:
      'Inni gracze i to, co z nimi robisz: porównać się, odnaleźć i zobaczyć, co partie mówią o twojej grze.',
  },

  misc: {
    collapse: 'Zwiń',
    readMore: 'Czytaj więcej',
    searchGlossary: 'Szukaj słowa lub pojęcia w definicjach…',
    searchGlossaryAria: 'Szukaj w słowniczku',
    alsoIn: 'Także w: {rubrique}',
    glossaryNotOurWord: 'Nie używamy tu słowa „{mot}”. To, czego szukasz, nazywa się {termes}.',
    glossaryNoMatch: 'Brak haseł dla „{mot}”.',
    loading3d: 'Wczytywanie 3D…',
    exitFullscreen: 'Zamknij pełny ekran',
    fullscreen: 'Pełny ekran',
    dailyQuest: 'Misja dnia',
    allQuestsDone: 'Wszystkie misje dnia wykonane. Następna pojawi się o północy.',
    seeMyDay: 'Zobacz mój dzień',
    backToQuests: 'Wróć do zadań',
    opponentThinking: 'Przeciwnik myśli…',
    yourTurn: 'Twój ruch',
    whiteToMove: 'Ruch białych',
    blackToMove: 'Ruch czarnych',
    noRecentGame: 'Brak niedawnych zwykłych partii na tym koncie.',
    fetchFailed: 'Nie udało się ich pobrać.',
    readingPublic: 'Czytanie publicznych partii…',
    notSaved: 'Te partie nie są zapisywane: znikną, gdy opuścisz stronę.',
    wonShort: 'wygrana',
    noResult: 'bez wyniku',
    seeAtSource: 'Zobacz partię w serwisie źródłowym',
    stopReading: 'Zatrzymaj czytanie',
    listenDefinitionOf: 'Posłuchaj definicji „{quoi}”',
    listenDefinition: 'Posłuchaj definicji',
    threeD: {
      unavailable: 'Widok 3D nie jest tu dostępny',
      interrupted: 'Widok 3D został przerwany',
    },
    yourAccountsElsewhere: 'Twoje konta gdzie indziej',
    accountsElsewhereHint:
      'Analiza znajduje twoje partie z Chess.com i Lichess po nazwie użytkownika. Wpisz je tu jeden raz.',
    chesscomHandle: 'twoja nazwa na Chess.com',
    lichessHandle: 'twoja nazwa na Lichess',
    analyseOneOfThese: 'Przeanalizuj jedną z tych partii',
    challengeExpired: 'Wyzwanie wygasło.',
    busyPlaying: 'Trwa twoja partia: przyjęcie wyzwania oznacza jej opuszczenie.',
    careerSuffix: 'kariera',
    nothingYet: 'Jeszcze nic. Pierwsza lekcja daje {n}.',
    whereTheyComeFrom: 'Skąd się wzięły',
    undetailed: 'bez szczegółów',
    footer:
      'Le Coup Parfait – wolne oprogramowanie na licencji AGPL-3.0. Bez reklam, bez śledzenia, bez sprzedaży danych.',
    wholeSection: 'cały dział, w dużym rozmiarze',
  },

  quests: {
    left: 'Misji na dziś: {n}.',
    leftOne: 'Na dziś została {n} misja.',
    doneToast: 'Punkty: +{xp}',
    doneToastStreak: 'Punkty: +{xp} · seria: {jours}',
    daily: 'Rozwiąż wyzwanie dnia',
    dailyAction: 'Znajdź ruch',
    play: 'Zagraj partię',
    win: 'Wygraj partię',
    threePuzzles: 'Rozwiąż 3 zadania z rzędu',
    threePuzzlesDetail: 'trzy rozwiązane w ciągu dnia',
    solvePuzzles: 'Rozwiązuj zadania',
  },

  last: {
    inProgress: 'W toku: {n}',
    hide: 'Zwiń',
    lastMoveSecondsAgo: 'ostatni ruch {n} s temu',
    lastMoveMinutesAgo: 'ostatni ruch {n} min temu',
    readMore: 'Czytaj więcej',
    wholeSection: 'cały dział, w dużym rozmiarze',
    installTitle: 'Zainstaluj Le Coup Parfait',
    installIos:
      'Dotknij przycisku udostępniania, a potem „Do ekranu początkowego”. To odblokowuje też powiadomienia na iPhonie.',
    installBlurb: 'Ikona na ekranie głównym, pełny ekran. Bez sklepu z aplikacjami.',
    notifyTitle: 'Dowiedz się, gdy znajomy cię zaprosi',
    notifyBlurb:
      'Zaproszenie wygasa po pięciu minutach. Nic więcej nie dostaniesz, a wyłączysz to jednym kliknięciem.',
    later: 'Później',
    askWhatToSee: 'Co trzeba było zobaczyć?',
    askWhatThreatens: 'Czym teraz grozi przeciwnik?',
    askThePlan: 'Jaki jest dalszy plan?',
    askWhatToWatch: 'Na co mam uważać?',
    muteCoach: 'Wycisz trenera',
    unmuteCoach: 'Włącz głos trenera',
    seatKept:
      'Twoje miejsce czeka, dopóki przeciwnik nie czeka przy szachownicy. Jeśli czeka, po połowie czasu gry partia jest przegrana.',
    clickOn: 'Kliknij',
    train: 'ćwicz',
    board: 'Szachownica',
    pointsCount: 'Punkty: {n}',
    careerWord: 'kariera',
    careerSuffix2: 'pkt kariery',
    deadLink: 'Ten link donikąd nie prowadzi',
    deadLinkHint: 'Analiza mogła przestać być udostępniana albo link jest niepełny.',
    howRatingWorks: 'Jak liczony jest ten ranking',
    seeThePage: 'Zobacz stronę',
    confirming: 'Potwierdzanie…',
    beforeYouPlay: 'Zanim zagrasz',
    tenSeconds: 'Dziesięć sekund, w tej kolejności.',
    theirTurn: 'Ruch przeciwnika: to dobry moment, by się rozejrzeć.',
    whatEachLooksAt: 'Na co patrzy każde pytanie',
    whyThisMove: 'Dlaczego ten ruch?',
    replayMove: 'Powtórz ruch',
    ratedShort: ' · rankingowa',
    nowYourFriend: '{pseudo} jest teraz w gronie znajomych.',
    friendRequests: 'Zaproszenia do znajomych: {n}',
    youCanChallenge: 'Możesz ich wyzwać.',
    oneFriendRequest: 'Jedno zaproszenie do znajomych',
    online: 'Online',
    friendsVsComputer: 'Twoi znajomi przeciw komputerowi',
    followGame: 'śledź partię →',
    gameInProgress: 'Trwająca partia',
    liveGameContinues: 'Twoja partia na żywo trwa',
    gameGone:
      'Partia mogła się skończyć albo trwa ponad dwadzieścia minut. Widać tu tylko niedawne partie znajomych.',
    seeWhoPlays: 'Zobacz, kto gra',
    readOnly: '. Tylko podgląd: nie możesz grać za kogoś.',
  },

  mail: {
    verifySubject: 'Potwierdź swój adres, {pseudo}',
    hello: 'Cześć {pseudo},',
    verifyCreated: 'Twoje konto jest gotowe: możesz od razu grać i się uczyć.',
    verifyOpenLink: 'Zostało tylko potwierdzić adres, otwierając ten link:',
    verifyValidity:
      'Link jest ważny dwadzieścia cztery godziny. Bez niego konto działa normalnie, ale adres nie pomoże ci odzyskać utraconego hasła.',
    verifyNoTracking: 'Bez newslettera, bez śledzenia, bez sprzedaży danych.',
    verifyNotYou: 'Jeśli to nie twoja rejestracja, zignoruj tę wiadomość.',
    signature: 'Le Coup Parfait – wolne oprogramowanie na licencji AGPL-3.0.',
    resetSubject: 'Zresetuj hasło',
    resetAsked:
      'Ktoś poprosił o zresetowanie hasła do tego konta. Jeśli to ty, otwórz ten link, aby wybrać nowe:',
    resetValidity: 'Link jest ważny godzinę i działa tylko raz.',
    resetNotYou:
      'Jeśli to nie twoja prośba, zignoruj tę wiadomość: dopóki nikt nie otworzy linku, hasło się nie zmieni.',
  },

  api: {
    deleteAccountAdmin: 'Konta administratora nie można tu usunąć.',
    deleteAccountWrongName: 'Nazwa użytkownika się nie zgadza.',
    deleteAccountWrongPassword: 'Błędne hasło.',
    unreadable: 'Nieczytelne żądanie.',
    signInRequired: 'Trzeba się zalogować.',
    notFound: 'Nie znaleziono.',
    unavailable: 'Niedostępne.',
    actionFailed: 'Działanie niemożliwe.',
    saveFailed: 'Nie można zapisać.',
    accountNotFound: 'Nie znaleziono konta.',
    passwordTooShort: 'Hasło za krótkie (minimum 8 znaków).',
    gameNotFoundOrRated: 'Partia nie istnieje lub jest rankingowa: rankingowej nie da się usunąć.',
    noMoveToAnalyse: 'Brak ruchu do analizy.',
    gameTooLongAnalysis: 'Partia zbyt długa (najwyżej 300 półruchów).',
    tooManyRequests: 'Zbyt wiele żądań. Spróbuj za kilka minut.',
    tooManyResends: 'Zbyt wiele ponownych wysyłek. Spróbuj za kilka minut.',
    tooManyAttempts: 'Zbyt wiele prób. Spróbuj za kilka minut.',
    tooManyInvites: 'Zbyt wiele zaproszeń. Spróbuj za kilka minut.',
    noAddressOnFile: 'Brak zapisanego adresu.',
    noMailYet: 'Ten serwer nie wysyła jeszcze poczty.',
    nameAndPasswordRequired: 'Wymagane są nazwa użytkownika i hasło.',
    accountsDown: 'Usługa kont jest niedostępna. Możesz grać dalej bez konta.',
    leaderboardDown: 'Ranking jest chwilowo niedostępny.',
    gameNotFound: 'Nie znaleziono partii.',
    notYourTurn: 'To nie twoja kolej.',
    illegalMove: 'Niedozwolony ruch.',
    gameFinished: 'Ta partia jest zakończona.',
    gameCorrupt: 'Tej partii nie da się już odczytać: zapisane ruchy są nieczytelne.',
    gameChanged: 'Partia w międzyczasie się zmieniła. Wczytaj ją ponownie, zanim zagrasz.',
    friendUnknownUser: 'Nikt się tu tak nie nazywa.',
    friendSelf: 'Trudno zaprzyjaźnić się ze sobą.',
    friendAlready: 'Jesteście już w kontakcie.',
    analysisRefused: 'Serwer analizy odrzucił żądanie.',
    analysisTimeout: 'Analizie zabrakło czasu.',
    analysisUnreachable:
      'Serwer analizy jest nieosiągalny. Analiza będzie trwać w przeglądarce, z mniejszą głębokością.',
    verifyLinkExpired: 'Ten link wygasł. Poproś o nowy w swoim profilu.',
    verifyLinkUnknown: 'Ten link do niczego nie pasuje. Może został już użyty.',
    providerRefused: 'Dostawca odrzucił żądanie.',
    notInYourList: 'Tej osoby nie ma w twojej książce adresowej.',
    playerNotFound: 'Nie znaleziono gracza.',
    dailyUnavailable: 'Wyzwanie dnia jest niedostępne.',
    noPuzzle: 'Zadania wkrótce wrócą. Spróbuj za chwilę.',
    pickAName: 'Wybierz nazwę użytkownika.',
    inviteMatchesNobody: 'Ten link z zaproszeniem do nikogo nie należy.',
    gameNotSaved: 'Partii nie zapisano.',
    challengeGoneOrExpired: 'Wyzwanie nie istnieje lub wygasło.',
    challengeNotFound: 'Nie znaleziono wyzwania.',
    chapterNotFound: 'Nie znaleziono rozdziału.',
    studyNotFound: 'Nie znaleziono studium.',
    requestTooLarge: 'Zbyt duże żądanie.',
    invalidName: 'Nieprawidłowa nazwa: tylko litery, cyfry, łączniki i podkreślenia.',
    directoryDown: 'Katalog niedostępny.',
    gameServerDown: 'Serwer gry jest nieosiągalny.',
    pushFailed: 'Wysyłka nie powiodła się. Sprawdź powiadomienia w ustawieniach telefonu.',
    notificationsUnconfigured: 'Powiadomienia nie są skonfigurowane na tym serwerze.',
    deviceNotSubscribed: 'To urządzenie nie jest zapisane.',
    gameTooLong: 'Partia zbyt długa.',
    profilesDown: 'Usługa profili jest niedostępna.',
    puzzlesDown: 'Usługa zadań jest niedostępna.',
    statsUnavailable: 'Statystyki niedostępne.',
    tournamentNotFound: 'Nie znaleziono turnieju.',
    tournamentGoneOrOver: 'Turniej nie istnieje lub się zakończył.',
    neuralVoiceUnavailable: 'Głos neuronowy niedostępny.',
  },

  motifs: {
    hangingPiece: {
      name: 'Wisząca figura',
      definition:
        'Figura atakowana i niedostatecznie broniona: przeciwnik może ją zbić i zyskać materiał.',
    },
    fork: {
      name: 'Widełki',
      definition:
        'Jedna figura atakuje naraz dwa cele lub więcej. Uratować można tylko jeden, więc drugi jest zdobyty.',
    },
    pin: {
      name: 'Związanie',
      definition:
        'Figura nie może się ruszyć bez odsłonięcia cenniejszej za nią. Jeśli z tyłu stoi król, w ogóle nie wolno jej się ruszyć.',
    },
    skewer: {
      name: 'Rożen',
      definition:
        'Odwrócone związanie: cenna figura stoi z przodu. Musi uciekać, a uciekając, porzuca tę za sobą.',
    },
    discoveredAttack: {
      name: 'Atak z odsłony',
      definition:
        'Ruch jednej figury odsłania linię drugiej, która nagle trafia w cel. Z jednego ruchu rodzą się dwie groźby.',
    },
    doubleCheck: {
      name: 'Podwójny szach',
      definition: 'Dwie figury szachują jednocześnie. Zasłona nic nie da: król musi się ruszyć.',
    },
    removingTheDefender: {
      name: 'Usunięcie obrońcy',
      definition: 'Bijesz lub przeganiasz figurę, która broni celu, a on pada w następnym ruchu.',
    },
    overloadedPiece: {
      name: 'Przeciążona figura',
      definition:
        'Jedna figura sama wykonuje dwa zadania obronne. Odciągnij ją z jednej strony, a druga się zawali.',
    },
    trappedPiece: {
      name: 'Złapana figura',
      definition:
        'Atakowana figura bez bezpiecznego pola: jest stracona, choć nikt jej jeszcze nie zbił.',
    },
    backRankMate: {
      name: 'Mat na ostatniej linii',
      definition:
        'Król po roszadzie jest zamknięty przez własne piony na swojej linii. Wieża lub hetman, który tam wejdzie, matuje.',
    },
    smotheredMate: {
      name: 'Mat zduszony',
      definition:
        'Króla całkowicie otaczają jego własne figury; wtedy może go zamatować tylko skoczek, bo tylko on przez nie przeskakuje.',
    },
    mateIn1: {
      name: 'Mat w jednym',
      definition: 'Jeden ruch kończy partię.',
    },
    mateIn2: {
      name: 'Mat w dwóch',
      definition: 'Wymuszony mat w dwóch ruchach, bez względu na odpowiedź.',
    },
    mateIn3: {
      name: 'Mat w trzech',
      definition: 'Wymuszony mat w trzech ruchach: żadna obrona go nie powstrzyma.',
    },
    mateThreat: {
      name: 'Groźba mata',
      definition: 'Mat padnie w następnym ruchu, jeśli nic się nie zrobi.',
    },
    sacrifice: {
      name: 'Poświęcenie',
      definition:
        'Celowo oddany materiał w zamian za coś innego: atak, otwartą linię, odsłoniętego króla.',
    },
    promotion: {
      name: 'Promocja',
      definition:
        'Pion, który dojdzie do ostatniego rzędu, zamienia się w coś innego, prawie zawsze w hetmana.',
    },
    underPromotion: {
      name: 'Słaba promocja',
      definition:
        'Promocja na coś innego niż hetman: często na skoczka, by dać rozstrzygającego szacha, albo na wieżę, by uniknąć pata.',
    },
    enPassant: {
      name: 'Bicie w przelocie',
      definition:
        'Piona, który idzie o dwa pola, pion przeciwnika może zbić tak, jakby poszedł o jedno, i to tylko w następnym ruchu.',
    },
    passedPawn: {
      name: 'Wolny pion',
      definition:
        'Pion, którego nie zatrzyma żaden pion przeciwnika, ani w jego kolumnie, ani w sąsiednich. W końcówce jest na wagę złota.',
    },
    protectedPassedPawn: {
      name: 'Broniony wolny pion',
      definition:
        'Wolny pion wspierany przez innego piona: przeciwnik nie może go nawet zablokować królem bez przegranej.',
    },
    isolatedPawn: {
      name: 'Izolowany pion',
      definition:
        'Pion bez sąsiada w kolumnach obok: nie obroni go żaden pion, więc musi to zrobić figura.',
    },
    doubledPawns: {
      name: 'Zdwojone piony',
      definition:
        'Dwa piony w jednej kolumnie: zawadzają sobie, słabo idą naprzód i gorzej bronią.',
    },
    backwardPawn: {
      name: 'Zacofany pion',
      definition:
        'Pion, który został z tyłu, sąsiedzi nie mogą go już wesprzeć, a pole przed nim kontroluje przeciwnik.',
    },
    outpost: {
      name: 'Placówka',
      definition:
        'Wysunięte pole bronione przez piona, którego żaden pion przeciwnika nie może zaatakować. Skoczek na nim jest prawie nietykalny.',
    },
    bishopPair: {
      name: 'Para gońców',
      definition:
        'Mieć oba gońce, gdy przeciwnik ma jednego: obejmują wszystkie pola i są groźne w otwartej pozycji.',
    },
    badBishop: {
      name: 'Zły goniec',
      definition:
        'Goniec zablokowany przez własne piony, które wszystkie stoją na polach jego koloru.',
    },
    openFile: {
      name: 'Otwarta kolumna',
      definition: 'Kolumna bez żadnego piona: autostrada wież, którą wchodzą do obozu przeciwnika.',
    },
    semiOpenFile: {
      name: 'Półotwarta kolumna',
      definition: 'Kolumna bez twojego piona, ale z pionem przeciwnika: cel do ataku.',
    },
    seventhRank: {
      name: 'Wieża na siódmym rzędzie',
      definition:
        'Wieża na 7. rzędzie (dla czarnych na 2.) zjada piony i zamyka króla. Dwie wieże tam często wygrywają same.',
    },
    exposedKing: {
      name: 'Odsłonięty król',
      definition:
        'Król bez osłony pionów, otoczony polami, które kontroluje przeciwnik: atak już nadciąga.',
    },
    kingSafety: {
      name: 'Bezpieczeństwo króla',
      definition: 'Król po roszadzie, chroniony przez piony, z dala od otwartych linii.',
    },
    development: {
      name: 'Opóźniony rozwój',
      definition:
        'Figury wciąż na polach początkowych. Każdy ruch w otwarciu powinien wyprowadzać nową.',
    },
    centreControl: {
      name: 'Kontrola centrum',
      definition:
        'Cztery pola centralne: kto je trzyma, prowadzi partię, bo stamtąd figury działają we wszystkie strony.',
    },
    oppositeCastling: {
      name: 'Roszady w różne strony',
      definition:
        'Królowie zrobili roszadę na przeciwne strony: każdy może rzucić piony na króla przeciwnika, nie odsłaniając własnego. Partie robią się bardzo ostre.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Goniec rozwinięty na b2/g2 (lub b7/g7), za wysuniętym pionem, omiatający wielką przekątną.',
    },
    opposition: {
      name: 'Opozycja',
      definition:
        'W końcówkach pionowych królowie stają naprzeciw siebie w odległości jednego pola. Kto nie ma ruchu, zyskuje teren, a to często rozstrzyga całą partię.',
    },
    rookBehindPasser: {
      name: 'Wieża za wolnym pionem',
      definition:
        'Zasada Tarrascha: wieże stoją za wolnymi pionami, za swoimi, by je pchać, za pionami przeciwnika, by je hamować.',
    },
    wrongBishop: {
      name: 'Goniec złego koloru',
      definition:
        'Przy pionie z brzegu i gońcu, który nie kontroluje pola promocji, końcówka jest remisowa nawet z pionem więcej.',
    },
    kingActivity: {
      name: 'Aktywny król',
      definition:
        'W końcówce król staje się figurą atakującą. Przeprowadzenie go do centrum jest często warte więcej niż pion.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Trzeba wykonać ruch, choć każdy pogarsza pozycję. Pas by cię uratował, ale nie jest dozwolony.',
    },
    blockade: {
      name: 'Blokada',
      definition:
        'Postawienie figury tuż przed wolnym pionem przeciwnika, by go unieruchomić. Najlepiej blokuje skoczek.',
    },
    spaceAdvantage: {
      name: 'Przewaga przestrzeni',
      definition:
        'Kontrola większej liczby pól niż przeciwnik: jego figury depczą sobie po piętach, twoje mogą manewrować.',
    },
    xRayAttack: {
      name: 'Atak rentgenowski',
      definition:
        'Figura dalekiego zasięgu działa przez inną: groźba już istnieje, zanim linia się otworzy.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Genialny',
      description: 'Poprawne poświęcenie: oddajesz materiał, a pozycja zwraca go z nawiązką.',
    },
    great: {
      label: 'Jedyny ruch',
      description: 'Jedyny ruch, który trzymał: inne oddawały część przewagi.',
    },
    best: {
      label: 'Najlepszy ruch',
      description: 'Pierwszy wybór silnika.',
    },
    excellent: {
      label: 'Znakomity',
      description: 'Równie dobry jak najlepszy, różnica niezauważalna.',
    },
    good: {
      label: 'Dobry ruch',
      description: 'Zdrowy ruch, który prawie nic nie kosztuje.',
    },
    book: {
      label: 'Ruch książkowy',
      description: 'Ruch z teorii otwarć, grany od bardzo dawna.',
    },
    forced: {
      label: 'Ruch wymuszony',
      description: 'Jedyny legalny ruch: nie było wyboru.',
    },
    inaccuracy: {
      label: 'Nieścisłość',
      description: 'Grywalny, ale słabszy: część przewagi znika.',
    },
    mistake: {
      label: 'Błąd',
      description: 'Wyraźny błąd: ocena zauważalnie się zmienia.',
    },
    blunder: {
      label: 'Gruby błąd',
      description: 'Stracony materiał albo pozycja zepsuta jednym ruchem.',
    },
    miss: {
      label: 'Przegapiona okazja',
      description: 'Stracona szansa: wygrana lub mat były w zasięgu.',
    },
  },

  bots: {
    novice: {
      devise: 'Mogę to wziąć?',
      contre:
        'Zostaw mu materiał tam, gdzie odzyskasz go w następnym ruchu: prawie zawsze się skusi. A gdy zbiera, rozwijaj figury, bo to jedyna rzecz, o której zapomina.',
      lore1:
        'Pierwsza rzeźba serii i jedyna, której nigdy nie poprawiano. W lipowym drewnie wciąż widać ślady dłuta, uszy są za duże w stosunku do szyi, a całość pochyla się do przodu. Niczego nie skorygowano: z tej nierównowagi bierze się jego chęć, by ruszyć.',
      lore2:
        'Na szachownicy daje to kogoś, kto widzi figurę do zbicia i ją bije. Nie z chciwości, z ufności. Nie wie jeszcze, że figura może tam stać celowo. To przeciwnik twoich pierwszych partii i będzie się uczyć razem z tobą.',
      name: 'Pip',
      blurb: 'Uczy się razem z tobą. Uwielbia zbijać figury, nawet gdy nie powinien.',
    },
    prudent: {
      devise: 'Proszę przodem.',
      contre:
        'Nie dawaj mu wymian, na które czeka: zachowaj figury, zdobywaj przestrzeń i otwórz drugi front. Jego solidność trzyma się, dopóki broni tylko jednego miejsca.',
      lore1:
        'Wykuty z bloku szaroniebieskiego granitu, który przezimował na dworze; mchu z zagłębień nie usunięto. Żelazne płyty przynitowane do szyi nigdy się nie przydały: nic nigdy tak daleko nie doszło.',
      lore2:
        'Wcześnie robi roszadę, wymienia, gdy tylko się da, i odrzuca wszystko, co pachnie ryzykiem. Z Bastionem nie przegrywa się przez kombinację: przegrywa się ze zmęczenia, po czterdziestu ruchach szukania luki, której nie było.',
      name: 'Bastion',
      blurb: 'Solidny i cierpliwy. Wcześnie robi roszadę, chętnie wymienia i nie ryzykuje.',
    },
    fonceur: {
      devise: 'Potem się zobaczy.',
      contre:
        'Nie cofaj się przed idącymi pionami: żaden wysunięty pion nie wróci do obrony. Wymieniaj jego atakujących, trzymaj centrum, a jego szturm zamieni się w szereg słabości.',
      lore1:
        'Odlany za gorąco, ostudzony za szybko. Brąz popękał przy zastyganiu i światło wciąż wychodzi przez szczeliny. Nieudany egzemplarz zachowano: żaden późniejszy nie miał tego ruchu, uszy położone, chrapy rozwarte, już w pędzie.',
      lore2:
        'Pcha piony na twojego króla, nie pytając, co zostawia za sobą. Często się udaje, bo szybki atak rzadko trafia na gotową obronę. Gdy się nie uda, nie zostaje mu już żadna pozycja.',
      name: 'Żar',
      blurb:
        'Najpierw atakuje, potem myśli. Pcha piony na twojego króla, nie oglądając się za siebie.',
    },
    tacticien: {
      devise: 'Widać, co tu właśnie zostało?',
      contre:
        'Wystarczy jedna zasada: po każdym jego ruchu sprawdź, co wisi i co na co celuje. On nie tworzy pęknięć, on je zbiera.',
      lore1:
        'Matowy kryształ, szlifowany w czyste fasety. Jedno pęknięcie biegnie przez całą szyję: powstało w formie, nie było planowane i to na nie patrzy się najpierw.',
      lore2:
        'Nie próbuje lepiej ustawić figur, tylko czeka. Niebroniona figura, dwie figury na jednej przekątnej, król, który ruszył się o raz za dużo: znajdzie to, i to przed tobą. Przeciw zdrowej pozycji nie ma nic szczególnego do powiedzenia; żywi się nieporządkiem.',
      name: 'Błysk',
      blurb: 'Wszędzie widzi kombinacje. Zostaw wiszącą figurę, a pożałujesz.',
    },
    positionnel: {
      devise: 'Bez pośpiechu.',
      contre:
        'Nie daj mu spokojnie układać. Wcześnie zajmij przestrzeń, zaburz równowagę, gdy kończy rozwój: źle gra w pozycjach, których nie da się uporządkować.',
      lore1:
        'Patynowany mosiądz i ciemny palisander, ustawione według pionu. Z boku szyi wyryto różę wiatrów; wskazuje kierunek, którego nic w rzeźbie nie słucha. To instrument, a nie podróżnik.',
      lore2:
        'Nie zaatakuje cię. Ulepszy jedną figurę, potem drugą, potem zajmie pole, którego sensu nie było widać. Trzydzieści ruchów później będziesz szukać ruchu i żadnego nie będzie.',
      name: 'Kompas',
      blurb: 'Gra powoli, ulepsza figury jedną po drugiej i dusi cię niepostrzeżenie.',
    },
    gambiteur: {
      devise: 'No dalej, bierz.',
      contre:
        'Możesz przyjąć pod jednym warunkiem: oddaj materiał, gdy tylko zacznie kosztować cię tempa. Dodatkowy pion nic nie znaczy przeciw trzem rozwiniętym figurom i otwartej linii na twojego króla.',
      lore1:
        'Przydymiona żywica, lana dwa razy: kontur się dwoi, kolor przesuwa się o włos, a kark rozpływa się w powietrzu. Nikt nigdy nie umiał powiedzieć, gdzie dokładnie kończy się przedmiot, automatyczne wycinanie też nie.',
      lore2:
        'W otwarciu oddaje piona, czasem figurę. To nie hojność: kupuje otwarte linie i dwa tempa, i wie, co z nimi zrobić. Odmowa jest często słuszna. Rzadko się ją wybiera.',
      name: 'Miraż',
      blurb: 'Oddaje materiał w otwarciu, by otworzyć linie. Przyjmujesz na własne ryzyko.',
    },
    machine: {
      devise: 'Nic do dodania.',
      contre:
        'Nie ma tu wady stylu do wykorzystania i o to właśnie chodzi: obniż poziom, jeśli chcesz wygrać, zostaw najwyższy, jeśli chcesz wiedzieć, na czym stoisz. Porażka z Wyrocznią nic o tobie nie mówi.',
      lore1:
        'Polerowany obsydian, bez usłojenia, bez śladu narzędzia. Jako jedyna w serii patrzy prosto przed siebie i jako jedyna jest ściśle symetryczna: z żadnej strony nie wygląda korzystniej.',
      lore2:
        'Bez skłonności, bez upodobań, bez gorszych dni. Gra najlepszy ruch, jaki znajdzie silnik, ani więcej, ani mniej, i gra tak samo dobrze przeciw tobie, jak przeciw każdemu. Pozostałą szóstkę przyhamowano, by trochę cię przypominała. Tej nie.',
      name: 'Wyrocznia',
      blurb: 'Bez stylu, bez litości. Zawsze najlepszy ruch. Powodzenia.',
    },
  },

  niveaux: {
    debutant: 'Początkujący',
    apprenti: 'Uczeń',
    club: 'Klub',
    confirme: 'Zaawansowany',
    fort: 'Mocni',
    expert: 'Ekspert',
  },

  rangs: {
    poulain: 'Źrebak',
    cavale: 'Rumak',
    eclaireur: 'Zwiadowca',
    francTireur: 'Wolny strzelec',
    stratege: 'Strateg',
    maitre: 'Mistrz Rumaka',
  },

  axes: {
    capture: {
      attire: 'bić materiał',
      repousse: 'rezygnować z bicia',
    },
    check: {
      attire: 'dawać szacha',
      repousse: 'unikać szachów',
    },
    pawnPush: {
      attire: 'posuwać pionki',
      repousse: 'trzymać pionki na miejscu',
    },
    development: {
      attire: 'wyprowadzać figury',
      repousse: 'zaniedbywać rozwój',
    },
    sacrifice: {
      attire: 'poświęcać materiał',
      repousse: 'odmawiać każdego poświęcenia',
    },
    quiet: {
      attire: 'grać spokojne ruchy',
      repousse: 'nigdy nie grać spokojnie',
    },
  },

  arbitrage: {
    title: 'Ściąga sędziowska',
    intro:
      'Sytuacje z turniejów i to, co mówią o nich Przepisy gry FIDE, wydanie 2023. Regulamin turnieju może doprecyzować niektóre punkty i ma pierwszeństwo. W razie wątpliwości zatrzymaj zegar i wezwij sędziego.',
    sections: 'Działy',
    disclaimer:
      'To streszczenie, nie tekst oficjalny: obowiązują aktualne Przepisy gry FIDE, a każde zawody mogą dodać własne postanowienia.',
    paceSlow: 'Klasyczne',
    paceRapid: 'Szybkie',
    paceBlitz: 'Blitz',
    'touche-joue': {
      titre: 'Dotknięta — idzie',
      p1: 'Celowo dotkniętą własną figurą trzeba zagrać, a figurę rywala zbić, o ile pozwala na to przepisowe posunięcie.',
      p2: 'Aby poprawić figurę, mówi się „poprawiam” przed dotknięciem i tylko we własnej kolejce.',
      p3: 'Ruch jest wykonany, gdy figura zostanie puszczona na polu, a ukończony po naciśnięciu zegara. Między jednym a drugim nie ma odwrotu.',
      p4: 'Przy roszadzie najpierw dotyka się króla albo króla i wieży naraz. Najpierw wieża: nie wolno już nią w tym ruchu roszować, trzeba nią zagrać.',
      p5: 'Ruch wykonuje się jedną ręką i tą samą ręką naciska zegar.',
    },
    'coup-illegal': {
      titre: 'Ruch nieprzepisowy',
      p1: 'Król zostawiony pod szachem, figura poza swoją linią, niedozwolona roszada, zapomniana promocja: wraca się do pozycji sprzed ruchu, a dla dotkniętej figury działa zasada „dotknięta — idzie”.',
      p2: 'Pierwszy ukończony ruch nieprzepisowy: dwie minuty dla rywala. Drugi tego samego gracza: przegrana, albo remis, jeśli rywal nie może dać mata.',
      p3: 'Gdy tylko to zauważono, nawet kilka ruchów później: wraca się do pozycji sprzed niego.',
      p4: 'Tylko póki rywal nie wykonał następnego ruchu. Potem ruch nieprzepisowy zostaje i gra toczy się dalej.',
      p5: 'Króla nigdy się nie bije: zbicie króla to ruch nieprzepisowy, nie wygrana.',
      p6: 'Gra dwiema rękami albo naciśnięcie zegara bez ruchu jest karane jak ruch nieprzepisowy.',
    },
    pendule: {
      titre: 'Zegar i chorągiewka',
      p1: 'Chorągiewka opadła, partia przegrana, chyba że rywal nie może dać mata żadną serią przepisowych ruchów: remis.',
      p2: 'Sędzia stwierdza opadnięcie chorągiewki i je ogłasza.',
      p3: 'Bez sędziego przy każdej szachownicy opadnięcie zgłasza gracz; sędzia na nie nie wskazuje.',
      p4: 'Opadły obie i nie wiadomo, która pierwsza: remis w ostatnim okresie, a w szybkich i blitzu zawsze.',
      p5: 'Zegara nie naciska się przed ruchem, nie trzyma się na nim palca, nie podnosi się go i nie uderza.',
      p6: 'Aby wezwać sędziego, zatrzymuje się oba zegary. Żaden inny powód na to nie pozwala.',
    },
    nulle: {
      titre: 'Remis: proponować, reklamować, stwierdzać',
      p1: 'Remis proponuje się po swoim ruchu, a przed naciśnięciem zegara. Rywal przyjmuje słownie, odrzuca ruchem. Ciągłe propozycje przeszkadzają i są karane.',
      p2: 'Trzykrotne powtórzenie: ta sama pozycja, ta sama strona na posunięciu, te same prawa do roszady i bicia w przelocie, trzy razy, niekoniecznie z rzędu.',
      p3: 'Pięćdziesiąt ruchów: po pięćdziesiąt z każdej strony bez bicia i bez ruchu pionem.',
      p4: 'Aby reklamować, gracz na posunięciu zapisuje ruch dający pozycję, nie wykonuje go, zatrzymuje zegar i wzywa sędziego. Słusznie: remis. Niesłusznie: dwie minuty dla rywala, a zapisany ruch trzeba zagrać.',
      p5: 'Bez reklamacji sędzia ogłasza remis przy piątym powtórzeniu lub po 75 ruchach bez bicia i ruchu pionem.',
      p6: 'Martwa pozycja: nikt nie może już dać mata (sam król, król i goniec, król i skoczek). Remis od razu, nawet jeśli potem opadnie chorągiewka.',
      p7: 'Tutaj, online: trzykrotne powtórzenie i pięćdziesiąt ruchów działają same, bez reklamacji. Przy opadłej chorągiewce obowiązuje zastrzeżenie artykułu 6.9: remis, jeśli rywal nie mógł już dać mata.',
    },
    'coups-speciaux': {
      titre: 'Roszada, promocja, bicie w przelocie',
      p1: 'Nie ma roszady, gdy król lub wieża już się ruszyły, gdy król jest szachowany, przechodzi przez atakowane pole albo na nim staje. Wieża może być atakowana i przejść przez atakowane pole.',
      p2: 'Promocja jest obowiązkowa, a figura dowolna, niekoniecznie hetman. Wybór zapada, gdy nowa figura dotknie pola.',
      p3: 'Odwrócona wieża to wieża. Gdy brakuje figury, zatrzymuje się zegar i prosi o nią sędziego.',
      p4: 'Bicie w przelocie jest możliwe tylko w ruchu tuż po podwójnym kroku piona.',
    },
    notation: {
      titre: 'Zapis partii',
      p1: 'Zapisuje się ruch po ruchu, czytelnie, w notacji algebraicznej, swoje i rywala. Nie wolno zapisać ruchu przed jego wykonaniem, chyba że reklamuje się remis.',
      p2: 'Poniżej pięciu minut i bez dodatku co najmniej trzydziestu sekund można przestać zapisywać. Po kontroli czasu zapis się uzupełnia.',
      p3: 'Zapis nie jest obowiązkowy.',
      p4: 'Zapis partii należy do organizatora. Na koniec obaj gracze wpisują wynik i podpisują.',
    },
    telephone: {
      titre: 'Telefony, wychodzenie, zachowanie',
      p1: 'Telefony i wszystko, co służy łączności: zakazane na terenie gry. Regulamin może dopuścić wyłączone urządzenie w torbie, poza zasięgiem.',
      p2: 'Telefon dzwoni lub jest używany: przegrana, chyba że regulamin przewiduje łagodniejszą karę. Wygrywa rywal, albo remis, jeśli nie może dać mata.',
      p3: 'Gracz na posunięciu nie opuszcza terenu gry. Nikt nie opuszcza go bez zgody sędziego.',
      p4: 'Żadnych notatek, analizy na sali, rad osób trzecich ani niczego, co przeszkadza rywalowi. Niepodporządkowanie się sędziemu samo jest wykroczeniem.',
    },
    resultat: {
      titre: 'Spóźnienie, poddanie, wynik',
      p1: 'Spóźnienie: tolerancję określa regulamin turnieju, w FIDE domyślnie zero, we francuskich regulaminach często trzydzieści minut albo godzina. Potem walkower, chyba że sędzia zdecyduje inaczej.',
      p2: 'Mat kończy partię w chwili zagrania, jeśli ruch jest przepisowy: chorągiewka opadła później niczego nie zmienia.',
      p3: 'Poddać się znaczy to powiedzieć. Położenie króla czy podanie ręki to nie wynik: ogłasza się go, a potem zapisuje.',
      p4: 'Kary sędziego od najlżejszej: ostrzeżenie, dodany czas rywalowi, odjęty czas, przegrana, wykluczenie z turnieju.',
    },
  },

  glossaire: {
    cadence: {
      name: 'Tempo gry',
      definition:
        'Czas, jaki ma każdy gracz. Zapisuje się go dwiema liczbami: **„3 | 2” znaczy 3 minuty na początek plus 2 sekundy dodawane do twojego zegara za każdy wykonany ruch**. Jedna liczba, „5 min”, znaczy, że nic się nie odzyskuje: gdy spadnie chorągiewka, partia jest przegrana, nawet z całym hetmanem więcej. Tempo wyznacza też kategorię partii, a każda ma osobny ranking: bullet poniżej 3 minut, blitz do 10, szybkie do 60, klasyczne powyżej. Dużo szybciej robi się postępy, grając wolno.',
    },
    increment: {
      name: 'Inkrement',
      definition:
        'Sekundy oddawane za każdy ruch, druga liczba tempa. Mają jeden konkretny cel: nie przegrać na czas w wygranej pozycji, bo zabrakło kilku sekund na oczywiste ruchy na końcu. Przy inkremencie 2 sekund partia na trzydzieści ruchów oddaje ci po drodze minutę.',
    },
    roque: {
      name: 'Roszada',
      definition:
        'Jedyny ruch, który przestawia dwie figury naraz: król robi dwa kroki w stronę wieży, a ona przez niego przeskakuje. Żadne z nich nie mogło się wcześniej ruszyć, pola między nimi muszą być puste, a król nie może być w szachu ani przechodzić przez atakowane pole. Krótka po stronie króla, długa po stronie hetmana.',
    },
    'prise-en-passant': {
      name: 'Bicie w przelocie',
      definition:
        'Gdy pion idzie o dwa pola i staje obok piona przeciwnika, ten może go zbić tak, jakby poszedł tylko o jedno. Trzeba to zrobić **natychmiast**, w następnym ruchu, inaczej prawo przepada. To zasada, którą początkujący najczęściej przeoczają.',
    },
    promotion: {
      name: 'Promocja',
      definition:
        'Pion, który dojdzie do ostatniego rzędu, obowiązkowo zamienia się w hetmana, wieżę, gońca lub skoczka, według twojego wyboru i bez względu na zbite już figury. Prawie wszyscy biorą hetmana; jedyny inny czasem przydatny wybór to skoczek, bo tylko on wykonuje ruchy, których hetman nie potrafi.',
    },
    'echec-et-mat': {
      name: 'Szach-mat',
      definition:
        'Król jest atakowany i żaden legalny ruch temu nie zaradzi: nie może uciec, zbić atakującego ani się zasłonić. Partia kończy się od razu. To jedyny cel gry, cała reszta jest środkiem.',
    },
    pat: {
      name: 'Pat',
      definition:
        'Strona, która ma ruch, nie ma **żadnego legalnego ruchu**, ale jej król nie jest w szachu. Partia jest remisowa bez względu na różnicę materiału. To klasyczne rozczarowanie początkującego z hetmanem więcej: pat jest kołem ratunkowym przegrywającego.',
    },
    'nulle-par-repetition': {
      name: 'Remis przez powtórzenie',
      definition:
        'Ta sama pozycja, z tym samym graczem na posunięciu i tymi samymi prawami do roszady, pojawia się trzy razy: partia jest remisowa. Często wynika to z wiecznego szacha, gdy jedna strona szachuje bez końca, bo inaczej by przegrała.',
    },
    'regle-des-cinquante': {
      name: 'Reguła pięćdziesięciu ruchów',
      definition:
        'Pięćdziesiąt ruchów każdej ze stron bez bicia i bez ruchu pionem: partia jest remisowa. Dzięki temu końcówka, której nikt nie umie wygrać, nie trwa wiecznie.',
    },
    'valeur-des-pieces': {
      name: 'Wartość figur',
      definition:
        'Uniwersalna miara: pion 1, skoczek i goniec 3, wieża 5, hetman 9. Król nie ma wartości, bo nie można go wymienić. Te liczby to przydatne przybliżenie, a nie prawda: dobrze ustawiony skoczek jest często wart więcej niż zamknięta wieża.',
    },
    'paire-de-fous': {
      name: 'Para gońców',
      definition:
        'Mieć oba gońce, gdy przeciwnik ma tylko jednego. Każdy goniec widzi jeden kolor pól; razem obejmują całą szachownicę. Przewagę szacuje się na około pół piona, więcej w otwartej pozycji.',
    },
    'mauvais-fou': {
      name: 'Zły goniec',
      definition:
        'Goniec, którego własne piony stoją na jego kolorze pól. Nie może się przez nie przedostać: figura kupiona za trzy punkty, która jest teraz warta jeden. W końcówce goniec złego koloru remisuje pozycje z pionem więcej.',
    },
    qualite: {
      name: 'Jakość',
      definition:
        'Różnica między wieżą a lekką figurą, około dwóch pionów. „Zdobyć jakość” to zbić wieżę za gońca lub skoczka. „Poświęcić jakość” robi się celowo, w zamian za lepszą pozycję.',
    },
    'pion-passe': {
      name: 'Wolny pion',
      definition:
        'Pion, którego żaden pion przeciwnika nie może już zatrzymać: ani w jego kolumnie, ani w dwóch sąsiednich. Grozi promocją, więc trzeba go pilnować. W końcówce często tylko on rozstrzyga.',
    },
    'pions-doubles': {
      name: 'Zdwojone piony',
      definition:
        'Dwa piony tej samej strony w jednej kolumnie, skutek bicia. Nie mogą się nawzajem bronić i słabo idą naprzód. Wada jest prawdziwa, ale rzadko decydująca: otwarta kolumna, która im towarzyszy, często to wynagradza.',
    },
    'pion-isole': {
      name: 'Izolowany pion',
      definition:
        'Pion bez sąsiada w kolumnach obok: żaden pion nigdy go nie obroni. To słabość w końcówce, ale przestrzeń i pola, które daje w grze środkowej, czynią z niego broń dla kogoś, kto umie atakować.',
    },
    ouverture: {
      name: 'Otwarcie',
      definition:
        'Pierwsze dziesięć do piętnastu ruchów, w których raczej stosuje się trzy zasady, niż liczy: zająć centrum, wyprowadzić figury, zabezpieczyć króla. Otwarcia mają nazwy, bo bada się je od stuleci.',
    },
    developpement: {
      name: 'Rozwój',
      definition:
        'Wyprowadzanie figur z pól początkowych na pola, gdzie coś robią. Figura, która zostaje z tyłu, się nie liczy, choć stoi na szachownicy. Tracić czas w otwarciu to grać trzema figurami przeciw pięciu.',
    },
    'milieu-de-partie': {
      name: 'Gra środkowa',
      definition:
        'Faza, w której kończy się teoria i plany trzeba znajdować samodzielnie. Tu dzieje się prawie cała taktyka i tu początkujący najwięcej zyskuje na zadaniach.',
    },
    finale: {
      name: 'Końcówka',
      definition:
        'Zostaje niewiele figur, a król przestaje być celem i staje się silną figurą, którą prowadzi się do centrum. Zasady gry środkowej się odwracają: dokładność zastępuje inicjatywę.',
    },
    transposition: {
      name: 'Transpozycja',
      definition:
        'Dojście do znanej pozycji inną niż zwykle kolejnością ruchów. Dlatego otwarcie rozpoznaje się po osiągniętej pozycji, nigdy po kolejności ruchów.',
    },
    evaluation: {
      name: 'Ocena',
      definition:
        'Ocena silnika liczona w pionach: +1.0 znaczy „białe mają równowartość dodatkowego piona”. Dodatnia sprzyja białym, ujemna czarnym. „M3” zapowiada mata w trzech. Poniżej pół piona różnica nic nie znaczy.',
    },
    centipion: {
      name: 'Centypion',
      definition:
        'Setna część piona, wewnętrzna jednostka silników. „Średnia strata 40 centypionów” znaczy, że każdy ruch kosztował średnio cztery dziesiąte piona w porównaniu z najlepszym.',
    },
    precision: {
      name: 'Dokładność',
      definition:
        'Procent, który podsumowuje partię: jak blisko najlepszych były zagrane ruchy. Liczy się go z szans na wygraną, a nie z surowej oceny: strata piona w wygranej pozycji nie waży tyle co w równej.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Ranking graczy. Wygrana z silniejszym daje dużo, porażka ze słabszym tyle samo kosztuje. Początkujący ma około 400 do 800, gracz klubowy około 1600, arcymistrz powyżej 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Dokładniejsza wersja Elo, która śledzi też **niepewność** co do twojego poziomu. Po długiej przerwie ranking zmienia się szybciej: system wie, że zna cię słabiej. Tego używa się tutaj.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Sytuacja, w której trzeba wykonać ruch, choć każdy pogarsza pozycję: lepiej byłoby spasować, ale zasady tego zabraniają. Częsty w końcówce, bywa samym mechanizmem wygranej.',
    },
    initiative: {
      name: 'Inicjatywa',
      definition:
        'Prowadzenie gry: zmuszanie przeciwnika do odpowiadania na twoje groźby zamiast tworzenia własnych. Nie liczy się jej w materiale, ale często zamienia się w materiał.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Ruch jako jednostka czasu. „Zyskać tempo” to posunąć swoją grę, zmuszając przeciwnika do ruchu, który nie posuwa jego gry, na przykład atakując figurę przy okazji rozwoju własnej.',
    },
  },

  paliers: {
    regles: {
      nom: 'Rozegrać całą partię',
      promesse:
        'Wiesz, jak chodzą figury. Partii nie odbiera ci jeszcze strategia, tylko zapomniana zasada albo wygrana pozycja, której nie umiesz dokończyć.',
      leviers: {
        'les-trois-regles': {
          titre: 'Trzy zasady, o których wszyscy zapominają',
          pourquoi:
            'Roszada, bicie w przelocie i promocja rozstrzygają na tym poziomie więcej partii niż cała reszta razem. Kto uważa bicie w przelocie za nielegalne, traci piona i jest pewien, że rywal oszukał.',
        },
        'mater-avec-roi': {
          titre: 'Mat królem i wieżą',
          pourquoi:
            'To końcówka, do której dochodzi się najczęściej, nie umiejąc jej wygrać. Remis przez pięćdziesiąt ruchów mimo przewagi: zdarza się, a dziesięć minut temu zapobiega.',
        },
        'mater-avec-la': {
          titre: 'Mat hetmanem bez pata',
          pourquoi:
            'Pat to klasyczne rozczarowanie z hetmanem więcej. Jest jedna metoda, która go unika, zawsze ta sama.',
        },
        'combien-vaut-chaque': {
          titre: 'Ile warta jest każda figura',
          pourquoi:
            'Wymiana wieży na skoczka, „bo to wymiana”, kosztuje dwa piony. Skali się nie zgaduje, uczy się jej raz.',
        },
        'reconnaitre-un-mat': {
          titre: 'Rozpoznać mata w jednym ruchu',
          pourquoi:
            'Zanim poszukasz planu, musisz zobaczyć mata, gdy jest na desce. To też najszybciej się ćwiczy: pięćdziesiąt pozycji i oko robi to samo.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Nie oddawać już figur',
      promesse:
        'Umiesz doprowadzić partię do końca i dać mata. Najwięcej punktów kosztuje teraz rzecz prosta: figura na atakowanym polu i partia się odwraca.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Widzieć, co wisi',
          pourquoi:
            'Na tym szczeblu partie rozstrzyga zwykle niebroniona figura, nie kombinacja. To jedyny odruch wart kilkuset punktów.',
        },
        'la-fourchette-de': {
          titre: 'Widełki skoczka',
          pourquoi:
            'Ruchy skoczka początkujący widzą najgorzej, a karze on najmocniej. Widełki decydują tu o co trzeciej partii.',
        },
        'les-quatre-mats': {
          titre: 'Cztery maty, w które się wpada',
          pourquoi:
            'Szewski, głupiego, Légala, Shilling: trafisz na wszystkie w pierwszych dziesięciu partiach, nie wiedząc, co się stało. Kto je zna, broni się bez namysłu.',
        },
        'le-mat-du': {
          titre: 'Mat na ostatniej linii',
          pourquoi:
            'Trzy piony przed królem po roszadzie i wieża wchodząca na ostatnią linię. Najczęstszy mat na każdym poziomie.',
        },
        'les-trois-principes': {
          titre: 'Trzy zasady debiutu',
          pourquoi:
            'Żadnej teorii: pion w centrum, figury wyprowadzone, król bezpieczny. Trzy idee wystarczą, by w dziesiątym ruchu już nie przegrywać.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Widzieć, co szykuje przeciwnik',
      promesse:
        'Nie oddajesz już figur. Hamuje cię to, że patrzysz na swoje ruchy, a nie na jego: najdroższa taktyka to ta, której nie widać z góry.',
      leviers: {
        'le-clouage': {
          titre: 'Związanie',
          pourquoi:
            'Figura przed królem nie może się ruszyć, a każdy może ją zaatakować. Około 1000 punktów cierpi się przez ten motyw najczęściej, nie znając jego nazwy.',
        },
        'l-attaque-a': {
          titre: 'Atak z odsłony',
          pourquoi:
            'Ruch, który otwiera linię innej figurze: dwie groźby naraz. Nie do obrony, jeśli nigdy się go nie widziało.',
        },
        'le-memo-avant': {
          titre: 'Lista przed każdym ruchem',
          pourquoi:
            'Cztery pytania, dziesięć sekund: co się zmieniło, co atakuje rywal, co zostawiam bez obrony, czy mój ruch się trzyma. To mierzalna różnica między 1000 a 1300.',
        },
        'le-mat-en': {
          titre: 'Mat w dwóch ruchach',
          pourquoi:
            'Dwa wymuszone ruchy naprzód. Ćwiczenie uczy liczyć i pomaga też tam, gdzie mata nie ma.',
        },
        'les-quatre-erreurs': {
          titre: 'Cztery klasyczne błędy debiutu',
          pourquoi:
            'Hetman za wcześnie, ta sama figura dwa razy, skrajne piony, zapomniana roszada. Każdy nawyk kosztuje tempo na partię.',
        },
      },
    },
    'un-plan': {
      nom: 'Grać z planem',
      promesse:
        'Widzisz taktykę obu stron. Kłopot jest gdzie indziej: gdy nie ma czego bić, nie wiesz, co robić, i czekasz na błąd rywala.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Otwarte linie',
          pourquoi:
            'Pierwsze pytanie spokojnej gry środkowej: dokąd idą wieże? Odpowiedź jest prawie zawsze ta sama i widać ją w strukturze pionów.',
        },
        'l-avant-poste': {
          titre: 'Placówka',
          pourquoi:
            'Skoczek na polu, którego nie zaatakuje żaden pion, jest wart więcej niż źle stojąca wieża. To pierwsza idea pozycyjna, która naprawdę zmienia partie.',
        },
        'les-enjeux-de': {
          titre: 'Czego chce twój debiut',
          pourquoi:
            'Dziesięć ruchów teorii nic nie da, jeśli w jedenastym nie wiesz, czego szukasz. Plan to trzy zdania na debiut.',
        },
        'eliminer-le-defenseur': {
          titre: 'Usunięcie obrońcy',
          pourquoi:
            'Taktyka w służbie planu: zabierasz figurę, która wszystko trzyma, i pozycja wali się sama.',
        },
        'la-securite-du': {
          titre: 'Bezpieczeństwo obu królów',
          pourquoi:
            'Wiedzieć, kiedy atakować króla rywala, a kiedy zagrożony jest własny. Przedwczesne ataki kosztują więcej niż przegapione.',
        },
      },
    },
    technique: {
      nom: 'Realizować i utrzymywać',
      promesse:
        'Grasz z planem i nie dajesz się zaskoczyć. Brakuje techniki: wygrane pozycje kończą się remisem, a końcówki gra się na wyczucie.',
      leviers: {
        'l-opposition': {
          titre: 'Opozycja',
          pourquoi:
            'Idea, bez której nie wygrasz ani nie utrzymasz żadnej końcówki pionowej. Uczysz się jej w jednej lekcji, służy całe życie.',
        },
        'la-regle-du': {
          titre: 'Zasada kwadratu',
          pourquoi:
            'Jednym spojrzeniem wiedzieć, czy król dogoni piona. Zastępuje liczenie na sześć ruchów i nigdy się nie myli.',
        },
        'les-finales-objectif': {
          titre: 'Końcówki z podanym celem',
          pourquoi:
            '3568 uporządkowanych pozycji z podanym celem (wygrać albo utrzymać remis) i komputerem, który broni się najlepiej, jak można. Najbardziej opłacalny trening na tym szczeblu.',
        },
        'le-sacrifice-qui': {
          titre: 'Poświęcenie, które da się policzyć',
          pourquoi:
            'Około 1600 mniej poświęceń się przeocza, niż gra złych. Ćwiczenie uczy sprawdzać, zanim się odda.',
        },
        'le-roi-devient': {
          titre: 'Król staje się figurą',
          pourquoi:
            'W końcówce król atakuje. Kto utknął na tym szczeblu, odruchowo go chowa i traci tempa w każdym ruchu.',
        },
      },
    },
    prophylaxie: {
      nom: 'Najpierw zapobiegać, potem ruszać',
      promesse:
        'Masz technikę i plany. Od 2200 dzieli cię gra przeciw pomysłom rywala, a nie tylko dla własnych, i to, by już nigdy nie przegrać wygranej partii.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Rożny i ataki rentgenowskie',
          pourquoi:
            'Motywy, które drogo kosztują także na wysokim poziomie, bo działają przez figury i w niedoczasie źle się je sprawdza.',
        },
        'le-zugzwang': {
          titre: 'Zugzwang',
          pourquoi:
            'W wielu końcówkach jedyna droga do wygranej: rywal musi się ruszyć, a każdy ruch pogarsza sprawę. Przygotowuje się go, a nie znajduje.',
        },
        'relire-ses-propres': {
          titre: 'Czytać własne partie',
          pourquoi:
            'Ogólne lekcje dają tu niewiele: to, co zostało do poprawy, jest osobiste i można to przeczytać w jednym miejscu, w twoich partiach.',
        },
        'les-positions-ou': {
          titre: 'Pozycje, w których wszystko jest bronione',
          pourquoi:
            'Poświęcenie pozycyjne i długofalowy atak: to, co zostaje, gdy nie ma taktyki. Tam zdobywa się punkty powyżej 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Niczego nie podstawiać',
      consigne:
        'Przed każdym ruchem przejrzyj swoje figury: które są atakowane i czym. Nie grasz, dopóki nie znasz odpowiedzi.',
      aRegarder:
        'Gdy komentarz mówi o wiszącej figurze, twojej lub rywala, pojawia się właśnie ten temat.',
    },
    fourchettes: {
      nom: 'Widełki',
      consigne:
        'Szukaj pól, z których skoczek sięgnie dwóch figur naraz, twoich lub rywala. Hetmany i piony też dają widełki.',
      aRegarder: 'Wypatruj par figur na polach tego samego koloru, o skok skoczka od siebie.',
    },
    clouages: {
      nom: 'Związania i rożny',
      consigne:
        'Ustawiaj ciężkie figury w linii z figurami rywala i nie ustawiaj swoich przed własnym królem ani hetmanem.',
      aRegarder:
        'Przekątne i linie, na których stoją król i hetman rywala: tam rodzą się związania.',
    },
    couloir: {
      nom: 'Ostatnia linia',
      consigne:
        'Pilnuj obu ostatnich linii: rywala, by tam wejść, i swojej, by nie dać się zamknąć. Wcześnie zrób królowi okienko.',
      aRegarder: 'Po każdej wymianie ciężkich figur zapytaj, kto kontroluje ósmą linię.',
    },
    developpement: {
      nom: 'Wyprowadzić wszystkie figury',
      consigne:
        'Pion w centrum, potem w każdym ruchu nowa figura, aż wszystko wyjdzie, a król będzie bezpieczny. Żadna figura dwa razy.',
      aRegarder:
        'Policz rozwinięte figury w dziesiątym ruchu. Osiem to świetnie; przy czterech ten temat wróci w następnej sesji.',
    },
    colonnes: {
      nom: 'Otwarte linie',
      consigne:
        'Znajdź linię bez pionów i postaw na niej wieżę. Potem drugą za pierwszą i wejdź na siódmą linię.',
      aRegarder: 'Struktura pionów: otwarta linia jest już w niej narysowana, nie ma czego liczyć.',
    },
    'avant-poste': {
      nom: 'Placówka',
      consigne:
        'Znajdź wysunięte pole, którego nie zaatakuje żaden pion rywala, i postaw tam skoczka. Zostanie do końca.',
      aRegarder:
        'Pola przed zacofanymi pionami rywala i te, które jego struktura oddała na zawsze.',
    },
    'roi-expose': {
      nom: 'Atak na króla',
      consigne:
        'Przed atakiem policz atakujących i obrońców. Trzech na dwóch wystarczy; dwóch na trzech nigdy nie działa.',
      aRegarder: 'Osłona z pionów: gdy tylko przed królem otwiera się pole, temat już tam jest.',
    },
    'pion-passe': {
      nom: 'Wolny pion',
      consigne:
        'Stwórz wolnego piona tam, gdzie masz większość, posuwaj go i ustaw za nim wieżę. Piona rywala blokuj skoczkiem.',
      aRegarder:
        'Gdy znikną hetmany, policz piony na skrzydłach: większość mówi, po której stronie grać.',
    },
    'deux-faiblesses': {
      nom: 'Zasada dwóch słabości',
      consigne:
        'Ustal pierwszą słabość, potem otwórz drugi front na drugim końcu. Obrona nie utrzyma obu.',
      aRegarder: 'Izolowane, zdwojone i zacofane piony obu stron: to słabości, które się ustala.',
    },
  },

  positions: {
    roque: {
      legende:
        'Krótka roszada białych: król idzie z e1 na g1, a wieża z h1 przeskakuje nad nim na f1. Jeden ruch, dwie figury.',
    },
    'prise-en-passant': {
      legende:
        'Czarny pion właśnie poszedł o dwa pola, by przemknąć obok białego. Biały i tak go bije: staje na przeskoczonym polu, jakby tamten poszedł tylko o jedno.',
    },
    promotion: {
      legende:
        'Pion dochodzi do ostatniego rzędu i się zmienia. Prawie zawsze w hetmana, ale wybór jest wolny, a czasem wygrywa tylko skoczek.',
    },
    'echec-et-mat': {
      legende:
        'Mat na ostatniej linii: czarnego króla zamykają własne piony, wieża wchodzi na ósmy rząd i nie ma ucieczki, zasłony ani bicia.',
    },
    pat: {
      legende:
        'Czarne mają ruch i nie mają ani jednego legalnego, a jednak ich król nie jest w szachu. Partia jest remisowa: biały hetman sam odebrał sobie wygraną.',
    },
    'pion-passe': {
      legende:
        'Żaden czarny pion już go nie zatrzyma: ani przed nim, ani w sąsiednich kolumnach. Droga do promocji jest wolna i to czyni go cennym w końcówce.',
    },
    'pions-doubles': {
      legende:
        'Dwa piony w jednej kolumnie: tylny nigdy nie obroni przedniego i idą jeden za drugim. Zwykła cena bicia w stronę centrum.',
    },
    'pion-isole': {
      legende:
        'Żadnego własnego piona w sąsiednich kolumnach: nikt go nigdy nie obroni. Musi to zrobić figura, a figura zajęta obroną nie robi nic innego.',
    },
    'mauvais-fou': {
      legende:
        'Goniec chodzi po białych polach, a jego własne piony stoją na białych polach przed nim. Patrzy przez własne kraty: pół szachownicy zamknęli mu swoi.',
    },
    zugzwang: {
      legende:
        'Czarne nie przegrywają przez pozycję, lecz przez obowiązek ruchu: każdy ruch króla przepuszcza białego piona. Możliwość spasowania by je uratowała.',
    },
    'paire-de-fous': {
      legende:
        'Jeden goniec na białych polach, drugi na czarnych: razem nie umknie im żadne pole. Dlatego w otwartej pozycji są warte więcej niż goniec i skoczek.',
    },
    fork: {
      legende:
        'Jedna figura, dwa cele naraz: skoczek szachuje króla i atakuje wieżę. Król musi odpowiedzieć, a wieża pada w następnym ruchu.',
    },
    pin: {
      legende:
        'Skoczek nie może się już ruszyć: odsłoniłby własnego króla. Stoi niebroniony i można go spokojnie atakować.',
    },
    skewer: {
      legende:
        'Odwrócone związanie: cenna figura stoi z przodu, musi wyjść spod szacha, a to, co osłaniała za sobą, zostaje zbite.',
    },
    discoveredAttack: {
      legende:
        'Skoczek schodzi z drogi i odsłania wieżę, która szachuje. Przy okazji atakuje hetmana: na szacha trzeba odpowiedzieć, a hetmana nie ma kto ratować.',
    },
    doubleCheck: {
      legende:
        'Dwie figury szachują jednocześnie. Żadne bicie ani zasłona nie odpowie na obie: król musi się ruszyć za wszelką cenę.',
    },
    smotheredMate: {
      legende:
        'Króla zamykają jego własne figury, a skoczek, jedyny, który skacze, matuje go w rogu. Nic nie może zbić skoczka.',
    },
    backRankMate: {
      legende:
        'Trzy piony nigdy się nie ruszyły, a król nie ma okienka: wieża wchodzi na linię i partia się kończy. To najczęstszy mat wśród początkujących.',
    },
    mateIn1: {
      legende:
        'Jeden ruch i koniec. Szukanie matów w jednym to ćwiczenie, które najszybciej uczy widzieć pola, których brakuje królowi przeciwnika.',
    },
    removingTheDefender: {
      legende:
        'Czarna wieża trzymała ostatnią linię: wymieniasz ją, skoczek odbija i schodzi z ważnego pola, a druga wieża wchodzi. Nie atakuje się celu, tylko to, co go pilnuje.',
    },
    hangingPiece: {
      legende:
        'Goniec atakuje skoczka, a nikt go nie broni: bije się go za darmo. To pierwszy motyw, którego trzeba szukać, w każdym ruchu, po obu stronach.',
    },
    xRayAttack: {
      legende:
        'Dwie wieże patrzą na siebie w kolumnie: cokolwiek stanie między nimi, będzie atakowane z dwóch stron, a atak „przechodzi” przez figurę.',
    },
    underPromotion: {
      legende:
        'Promocja na skoczka zamiast na hetmana: tutaj tylko skoczek daje szacha. Rzadkość, ale właśnie dla takich przypadków zasada zostawia wybór.',
    },
    opposition: {
      legende:
        'Królowie stoją naprzeciw siebie, jedno pole od siebie, i ruch mają czarne: muszą ustąpić, a biały król pójdzie naprzód. Opozycję ma ten, kto nie musi się ruszać.',
    },
    fianchetto: {
      legende:
        'Goniec staje na długiej przekątnej, za pionem wysuniętym o jedno pole. Trzyma tam najdłuższą linię szachownicy i towarzyszy królowi po roszadzie.',
    },
    outpost: {
      legende:
        'Skoczek w obozie przeciwnika, broniony przez piona, którego żaden pion nie przegoni. Tam jest wart znacznie więcej niż źle ustawiona wieża.',
    },
    openFile: {
      legende:
        'W kolumnie nie ma już żadnego piona: wieża widzi od końca do końca. Tam jest miejsce wież i często tędy wchodzi się do obozu przeciwnika.',
    },
    seventhRank: {
      legende:
        'Wieża staje na rzędzie pionów przeciwnika: atakuje wszystkie naraz i zamyka króla na ostatniej linii. Wieża na siódmym rzędzie jest często warta piona.',
    },
    protectedPassedPawn: {
      legende:
        'Wolny pion broniony przez innego piona: król przeciwnika nie może go ani zbić, ani zostawić. To najbardziej rozstrzygająca przewaga w końcówkach pionowych.',
    },
    rookBehindPasser: {
      legende:
        'Wieża popycha piona od tyłu: zyskuje zasięg, gdy pion idzie naprzód, a wieża przeciwnika go traci. Zasada Tarrascha i to działa.',
    },
    backwardPawn: {
      legende:
        'Pion z c3 został za sąsiadami i nie może iść naprzód bez straty: żaden własny pion już go nie obroni. Pole przed nim to podarowana placówka.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Szach-mat',
      texte:
        'Król jest atakowany i żaden legalny ruch temu nie zaradzi: nie może uciec, zbić atakującego ani się zasłonić. Partia kończy się od razu.',
      terme: 'Szach-mat',
    },
    stalemate: {
      titre: 'Pat',
      texte:
        'Strona, która ma ruch, nie ma **żadnego legalnego ruchu**, ale jej król nie jest w szachu: partia jest remisowa bez względu na różnicę materiału. W twoich statystykach warto pilnować tej linii: pat to prawie zawsze wygrana, która uciekła pod koniec, bo królowi przeciwnika nie zostawiono pola.',
      terme: 'Pat',
    },
    resigned: {
      titre: 'Poddanie',
      texte:
        'Gracz uznał partię za przegraną i zakończył ją przed matem. To najczęstszy koniec wśród doświadczonych graczy: w beznadziejnej pozycji ostatnie dwadzieścia ruchów niczego nikogo nie nauczy. **Zbyt wczesne poddawanie się to za to kosztowny nawyk**: wiele „przegranych” pozycji da się jeszcze uratować przeciw komuś na twoim poziomie.',
    },
    timeout: {
      titre: 'Koniec czasu',
      texte:
        'Chorągiewka spadła. Partia jest przegrana nawet z całym hetmanem więcej, chyba że przeciwnikowi nie zostało dość, by dać mata, wtedy jest remis. **Wiele porażek na czas w tej samej kolumnie oznacza tempo za krótkie na twój sposób gry**, a nie brak szybkości: czasu nie zyskuje się, grając szybciej, tylko mniej się wahając.',
      terme: 'Tempo gry',
    },
    draw: {
      titre: 'Remis',
      texte:
        'Nikt nie wygrywa: zgoda graczy, trzy razy ta sama pozycja, pięćdziesiąt ruchów bez bicia i bez ruchu pionem albo za mało materiału na mata. Każda strona dostaje pół punktu.',
      terme: 'Remis przez powtórzenie',
    },
    abandoned: {
      titre: 'Przeciwnik odszedł',
      texte:
        'Gracz opuścił partię, nie kończąc jej, i minął czas oczekiwania. Wynik zależy od pozycji i zasad gry: **nie zawsze jest to więc wygrana** i dlatego ta linia osobno liczy partie i wygrane.',
    },
    aborted: {
      titre: 'Przerwana',
      texte:
        'Partia skończyła się, zanim naprawdę się zaczęła: za mało ruchów, by się liczyła. Nie wpływa na ranking ani na wynik i jest tu tylko dla porządku.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Poniżej 30 sekund na całą partię. To bardziej gra zręcznościowa niż szachy: gra się rozpoznanymi wzorcami i ręką, nigdy liczeniem.',
      terme: 'Tempo gry',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Poniżej 3 minut na gracza. Już się nie liczy, tylko rozpoznaje: to tempo najlepiej nagradza trening na zadaniach i jest najgorsze do nauki otwarcia.',
      terme: 'Tempo gry',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        'Od 3 do 10 minut na gracza. Dość na plan, za mało, by go sprawdzić. To najczęściej grane tempo online i to, w którym różnica między wiedzą a grą jest największa.',
      terme: 'Tempo gry',
    },
    rapid: {
      titre: 'Szybkie',
      texte:
        'Od 10 do 60 minut na gracza. Pierwsze tempo, w którym starcza czasu, by policzyć wariant do końca. **W nim najszybciej robi się postępy**: jedna partia zawiera więcej przemyślanych decyzji niż dziesięć bulletów.',
      terme: 'Tempo gry',
    },
    classical: {
      titre: 'Klasyczne',
      texte:
        'Ponad godzina na gracza. Tempo turniejów przy szachownicy: gra się niewiele partii, ale każdą analizuje się potem linia po linii.',
      terme: 'Tempo gry',
    },
    correspondence: {
      titre: 'Korespondencyjne',
      texte:
        'Od jednego do czternastu dni na ruch. Grasz między innymi zajęciami i możesz przesuwać figury, żeby popatrzeć: ten format najlepiej uczy końcówek.',
      terme: 'Tempo gry',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Oszczędnie i nowocześnie.',
    },
    'pieces-rhos': {
      note: 'Płaskie kolory, domena publiczna.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Co zmienił ostatni ruch przeciwnika?',
      comment:
        'Zwolnione pole, otwarta linia, figura, która teraz atakuje coś, czego wcześniej nie atakowała. Ruch zawsze coś robi, nawet zły.',
    },
    'qu-est-ce-qu': {
      question: 'Co atakuje przeciwnik?',
      comment:
        'Przejrzyj swoje figury: które są atakowane, które bronione i przez co. Figura atakowana dwa razy i broniona raz jest stracona.',
    },
    'qu-est-ce-que-mon': {
      question: 'Co mój ruch zostawia bez obrony?',
      comment:
        'Figura, którą ruszasz, nie broni już tego, co broniła, a jej nowe pole może być atakowane. Poniżej 1200 ten błąd kosztuje najwięcej punktów.',
    },
    's-il-joue-le': {
      question: 'Czy wytrzymam najbardziej uciążliwy ruch?',
      comment:
        'Do sprawdzenia jest jeden ruch: najbardziej agresywny z możliwych. Szach, bicie, groźba mata. Jeśli jego wytrzymasz, wytrzymasz.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Zajmij centrum pionem.',
      pourquoi:
        'Pion w centrum zdobywa przestrzeń, otwiera linie dla figur i daje im dwa razy więcej pól niż pion na skraju szachownicy.',
      sauf: 'Otwarcia, które kontrolują je z daleka (królewsko-indyjska, sycylijska), oddają je celowo, by potem w nie uderzyć.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Wyprowadź skoczki przed gońcami.',
      pourquoi:
        'W większości otwarć skoczek ma tylko jedno dobre pole, a goniec trzy lub cztery. Najpierw graj to, co wiadomo, a wybór zostaw na później.',
      sauf: 'Systemy, w których goniec wychodzi pierwszy, są zbudowane właśnie po to: londyński, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Nie ruszaj dwa razy tą samą figurą bez powodu.',
      pourquoi:
        'Każdy stracony ruch to ruch podarowany. Rozwinąć osiem figur w ośmiu ruchach to wejść w grę środkową z całą armią.',
      sauf: 'Jeśli ruch przeciwnika atakuje tę figurę, a wycofanie jest mniejszym złem, wycofaj ją.',
    },
    'roque-tot-et-du': {
      regle: 'Zrób roszadę wcześnie i na właściwą stronę.',
      pourquoi:
        'Król w centrum jest celem każdej otwartej linii. Roszada jednym ruchem zapewnia królowi bezpieczeństwo, a wieży pracę.',
      sauf: 'Gdy przeciwnik zrobił już roszadę na drugą stronę i trwa wyścig pionów, król może zostać w centrum, żeby nie stać się celem.',
    },
    'ne-sors-pas-la': {
      regle: 'Nie wyprowadzaj hetmana za wcześnie.',
      pourquoi:
        'Jest wart dziewięć punktów: wszystko, co go atakuje, zyskuje tempo. Hetman, który wyszedł w trzecim ruchu, następne dziesięć ucieka.',
      sauf: 'Kilka otwarć wyprowadza go od razu i godzi się na to: na przykład skandynawska, gdzie z planem staje na a5.',
    },
    'ne-pousse-pas-les': {
      regle: 'Nie pchaj pionów skrzydłowych przed rozwojem.',
      pourquoi:
        'Pion, który idzie naprzód, nie wraca i zostawia za sobą pola, których nikt już nie obroni.',
      sauf: 'Wyraźny zysk czasu lub przestrzeni (h3 przeciw związaniu, a4 przeciw ekspansji przeciwnika) jest wart ruchu.',
    },
    'connecte-tes-tours': {
      regle: 'Połącz wieże.',
      pourquoi:
        'Gdy nic już między nimi nie stoi, rozwój jest skończony: to znak, że możesz zacząć grać na wygraną.',
      sauf: 'Nic albo prawie nic. To najpewniejsza zasada na liście.',
    },
    'ne-cherche-pas-le': {
      regle: 'Nie szukaj mata w czterech ruchach.',
      pourquoi:
        'Mat szewski i jego kuzyni przegrywają z każdym, kto je zna, a ty tracisz trzy tempa rozwoju.',
      sauf: 'Trzeba je jednak znać, by się bronić: do tego służy rozdział „Maty w otwarciu”.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Ulepsz swoją najgorszą figurę.',
      pourquoi:
        'Gdy żaden plan się nie nasuwa, pytanie „która z moich figur pracuje najmniej?” zawsze jakiś podsunie.',
      sauf: 'Jeśli jest taktyka, ma pierwszeństwo: plan nie zrekompensuje wygranej figury zostawionej na stole.',
    },
    'les-tours-vont-sur': {
      regle: 'Wieże należą do otwartych kolumn.',
      pourquoi:
        'Wieża jest warta swoje pięć punktów tylko wtedy, gdy widzi daleko. W zamkniętej kolumnie wpatruje się we własnego piona.',
      sauf: 'Półotwarta kolumna ze słabym pionem przeciwnika jest lepsza niż otwarta, która donikąd nie prowadzi.',
    },
    'attaque-du-cote-ou': {
      regle: 'Atakuj po stronie, gdzie masz więcej przestrzeni.',
      pourquoi:
        'Przestrzeń liczy się w wysuniętych pionach. Atakować tam, gdzie ciasno, to atakować dwiema figurami przeciw czterem.',
      sauf: 'Odsłonięty król przeciwnika usprawiedliwia atak wszędzie, nawet jeden na trzech.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Zanim zaatakujesz na skrzydle, zabezpiecz centrum.',
      pourquoi:
        'Atak na skrzydle obala się ruchem w centrum: linie otwierają się tam, gdzie stoi twój król, i atak nie zdąży.',
      sauf: 'Przy roszadach w różne strony trwa wyścig i zasadę zastępuje liczenie temp.',
    },
    'n-echange-pas-sans': {
      regle: 'Nie wymieniaj, nie wiedząc, co ci zostanie.',
      pourquoi:
        'Każda wymiana upraszcza, a uproszczenia służą stronie z przewagą materialną. Jeśli to druga strona, płacisz ty.',
      sauf: 'Wymiana figury atakującej twojego króla jest prawie zawsze dobra, nawet gdy stoisz gorzej.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Dwie słabości są lepsze niż jedna.',
      pourquoi:
        'Pozycja prawie nigdy nie pada przez jeden słaby punkt: stwórz drugi na drugim końcu, a obrona nie zdoła pilnować obu.',
      sauf: 'Jeśli pierwsza słabość wystarczy, by od razu zdobyć materiał, nie szukaj drugiej.',
    },
    'regarde-le-coup-le': {
      regle: 'Zanim zagrasz, spójrz na najgroźniejszy ruch przeciwnika.',
      pourquoi:
        'To krótka wersja listy kontrolnej. Jeden sprawdzony ruch, najbardziej agresywny ze strony przeciwnika, wyklucza prawie wszystkie grube błędy.',
      sauf: 'Nic. Tu nie ma wyjątków.',
    },
    'quand-tu-as-gagne': {
      regle: 'Gdy zdobędziesz materiał, upraszczaj.',
      pourquoi:
        'Dodatkowa figura na pustej szachownicy rozstrzyga partię; ta sama figura w skomplikowanej pozycji przepada w jednym ruchu.',
      sauf: 'Nie upraszczaj do końcówki, która z natury jest remisowa: goniec złego koloru, samotny pion z brzegu.',
    },
    'active-ton-roi': {
      regle: 'Uaktywnij króla.',
      pourquoi:
        'Bez hetmanów król staje się silną, wolną figurą. Kto trzyma go z tyłu, gra bez jednej figury.',
      sauf: 'Dopóki zostają hetmany albo po dwie wieże, król jest celem.',
    },
    'la-tour-se-place': {
      regle: 'Wieża staje za wolnym pionem.',
      pourquoi:
        'Z tyłu wieża zyskuje przestrzeń, gdy pion idzie naprzód, obojętnie czyj. Z przodu jest spychana.',
      sauf: 'Na siódmym rzędzie wieża zjadająca piony często radzi sobie lepiej niż zasada.',
    },
    'cree-un-pion-passe': {
      regle: 'Stwórz wolnego piona po stronie, gdzie masz większość.',
      pourquoi:
        'Dwa piony na jednego siłą rzeczy dają wolnego. To najbardziej mechaniczny plan w całej grze końcowej.',
      sauf: 'Jeśli twoja większość jest po stronie króla przeciwnika, powstanie tylko wolny pion, którego on od razu zatrzyma.',
    },
    'prends-l-opposition': {
      regle: 'Zajmij opozycję.',
      pourquoi:
        'W końcówkach pionowych wygrywa ten, kto zmusi drugiego do ustąpienia. Dzięki opozycji wiesz to z góry.',
      sauf: 'Pozycje z wieloma pionami rozstrzyga najpierw liczenie temp; opozycja załatwia tylko proste przypadki.',
    },
    'compte-avant-de-courir': {
      regle: 'Policz, zanim ruszysz.',
      pourquoi:
        'Reguła kwadratu albo dwa słupki rachunków: w pięć sekund wiesz, czy król dogoni piona. To pewniejsze niż jakakolwiek intuicja.',
      sauf: 'Piony, które sobie zawadzają, psują kwadrat: wtedy trzeba naprawdę liczyć.',
    },
    'ne-te-precipite-pas': {
      regle: 'Nie spiesz się.',
      pourquoi:
        'Wygraną końcówkę wygrywa się, ulepszając pozycję ruch po ruchu. Pośpiech to główna przyczyna remisów w wygranych pozycjach.',
      sauf: 'Istnieje reguła pięćdziesięciu ruchów: jeśli nic się nie dzieje, w końcu trzeba będzie ruszyć piona.',
    },
    'cherche-le-pat-quand': {
      regle: 'Szukaj pata, gdy przegrywasz.',
      pourquoi:
        'To koło ratunkowe dla tego, kto jest w tyle, i działa tym lepiej, im pewniejsza wygranej jest druga strona.',
      sauf: 'Nie graj na pata kosztem pozycji, którą da się jeszcze utrzymać: nie wymienia się prawdopodobnego remisu na cudowny.',
    },
    'echange-les-pieces-pas': {
      regle: 'Wymieniaj figury, nie piony.',
      pourquoi:
        'Z dodatkowym pionem każda wymieniona figura przybliża cię do wygranej, a każdy wymieniony pion oddala.',
      sauf: 'Dokładnie odwrotnie, gdy masz piona mniej: wymieniaj piony i zachowaj figury.',
    },
    'un-cavalier-veut-un': {
      regle: 'Skoczek chce placówki.',
      pourquoi:
        'Wysunięte pole, którego żaden pion nie może zaatakować, bronione przez twojego: skoczek, który tam stanie, już nie odejdzie.',
      sauf: 'Placówka, która nie patrzy na nic ważnego, to tylko ładne pole.',
    },
    'un-fou-veut-des': {
      regle: 'Goniec chce otwartych przekątnych.',
      pourquoi:
        'Postawić go nic nie kosztuje, odblokować kosztuje wszystko: rusza się piony, a nie gońca.',
      sauf: 'Goniec może stać za swoimi pionami i ich pilnować, dopóki pozycja się nie otworzy.',
    },
    'la-paire-de-fous': {
      regle: 'Para gońców lubi otwarte pozycje.',
      pourquoi:
        'Razem obejmują oba kolory pól: ta przewaga jest warta mniej więcej pół piona i liczy się tym bardziej, im bardziej otwarta jest pozycja.',
      sauf: 'W zablokowanej pozycji dobry skoczek jest wart więcej niż dwa gońce, które nic nie widzą.',
    },
    'ne-cree-pas-de': {
      regle: 'Nie twórz słabości pionowej bez rekompensaty.',
      pourquoi:
        'Pion izolowany, zdwojony lub zacofany to stały cel: już się nie rusza i trzeba go pilnować.',
      sauf: 'Izolowany pion daje przestrzeń i pola w grze środkowej. To wada w końcówce, którą spłaca się aktywnością.',
    },
    'les-cases-faibles-se': {
      regle: 'Słabe pola się zajmuje, a nie opłakuje.',
      pourquoi:
        'Pole, którego nie broni już żaden pion przeciwnika, zajmuje się figurą, a nie podziwia.',
      sauf: 'Jeśli zajmiesz słabe pole swoją jedyną aktywną figurą, ona też może stać się bierna.',
    },
    'empeche-avant-de-faire': {
      regle: 'Najpierw zapobiegaj, potem działaj.',
      pourquoi:
        'Profilaktyka: zobaczyć, co chce zrobić przeciwnik, i to uniemożliwić. To umiejętność, która dzieli 1900 od 2200.',
      sauf: 'Kto za dużo zapobiega, nic nie robi. Potrzebny jest też własny plan.',
    },
    'le-pion-passe-protege': {
      regle: 'Broniony wolny pion to trwała przewaga.',
      pourquoi: 'Nie można go zbić, trzeba go pilnować i do końca partii wiąże figurę przeciwnika.',
      sauf: 'Sam nic nie wygrywa: potrzebna jest druga słabość gdzie indziej.',
    },
    'une-colonne-se-prend': {
      regle: 'Kolumnę zdobywa się dwiema wieżami.',
      pourquoi:
        'Pierwsza wieża zajmuje, druga zdwaja. Tak otwarta kolumna zamienia się we wtargnięcie na siódmy rząd.',
      sauf: 'Jeśli przeciwnik kontroluje pole wejścia, zdwojenie nic nie da, dopóki o nie nie powalczysz.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Piony się nie cofają.',
      pourquoi:
        'Każde pchnięcie jest ostateczne. Dlatego struktura pionów opowiada resztę partii lepiej niż ustawienie figur.',
      sauf: 'Nic. To reguła gry, a nie zasada.',
    },
    'bloque-le-pion-passe': {
      regle: 'Zablokuj wolnego piona przeciwnika, najlepiej skoczkiem.',
      pourquoi:
        'Zablokowany pion już się nie wypromuje, a skoczek, który go blokuje, zachowuje całą aktywność, inaczej niż wieża.',
      sauf: 'Jeśli możesz go zdobyć zamiast blokować, zdobądź go.',
    },
    'un-roi-expose-change': {
      regle: 'Odsłonięty król zmienia wszystkie obliczenia.',
      pourquoi:
        'Przeciw królowi bez schronienia materiał liczy się mniej niż liczba figur, które na niego patrzą. To jedyna sytuacja, w której poświęca się na wyczucie.',
      sauf: 'Król odsłonięty, ale dobrze broniony, trzyma się świetnie: zanim coś oddasz, policz atakujących i obrońców.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Roszady w różne strony chcą pionów, a nie figur.',
      pourquoi:
        'Gdy każdy atakuje na swoim skrzydle, piony nadchodzą bez osłabiania własnego króla. Wygrywa szybszy.',
      sauf: 'Jeśli atak przeciwnika jest szybszy od twojego, trzeba się bronić, a to liczy się ruch po ruchu.',
    },
    'echange-le-fou-qui': {
      regle: 'Wymień gońca, który broni koloru pól, które atakujesz.',
      pourquoi:
        'Bez obrońcy czarnych pól wokół króla wszystkie twoje figury na czarnych polach nagle stają się użyteczne.',
      sauf: 'Nie kosztem dwóch temp, jeśli atak to wyścig.',
    },
    'quand-tu-ne-sais': {
      regle: 'Gdy nie wiesz, co robić, spójrz na piony.',
      pourquoi:
        'Struktura mówi, gdzie atakować, po której stronie jest przestrzeń i jaka czeka cię końcówka. Odpowiada, gdy nic innego nie odpowiada.',
      sauf: 'Nic: to zasada zapasowa, właśnie na chwile, gdy inne milczą.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Partia włoska',
      alias: 'partia włoska, włoska, włoskiej, włoską, giuoco piano',
      idee: 'Najbardziej bezpośredni rozwój, jaki istnieje: pion w centrum, skoczek, goniec, a goniec patrzy na f7, najsłabsze pole, dopóki czarny król nie zrobił roszady.',
      structure:
        'Piony e4 przeciw e5, symetryczne centrum, które pozostaje zamknięte, dopóki ktoś nie zagra d4 lub d5. Wszystko rozstrzyga się w chwili, gdy się otworzy.',
      planBlancs:
        'Roszada, potem c3 i d4, by zbudować wielkie centrum pionowe. Jeśli się nie da, wersja powolna: d3, Sbd2, Sf1-g3 i atak pionami na skrzydle królewskim.',
      planNoirs:
        'To samo w lustrze, c6 i d5, albo ...Sf6 w stronę obrony dwóch skoczków, ostrzejszej.',
      piege:
        'Nigdy nie graj Hh5 w nadziei na mata szewskiego: czarne bronią się, rozwijając figury, a ty tracisz trzy ruchy na powrót hetmana do domu.',
    },
    espagnole: {
      nom: 'Partia hiszpańska',
      alias: 'partia hiszpańska, hiszpańska, hiszpańskiej, hiszpańską, ruy lopez',
      idee: 'Atakować obrońcę, a nie piona: goniec na b5 nie bije e5, tylko neutralizuje skoczka, który go broni.',
      structure:
        'Centrum e4 przeciw e5, po stronie białych często znów zamykane przez d3 i c3. Te partie długo trwają bez ani jednej wymiany pionów.',
      planBlancs:
        'c3, d3, Sbd2, potem manewr skoczka na f1 i g3 lub e3. Przegrupowanie powoli, a potem atak na skrzydle królewskim.',
      planNoirs:
        'a6, by przegonić gońca, potem d6, Ge7, 0-0 i pchnięcie ...b5, które zdobywa przestrzeń na skrzydle hetmańskim.',
      piege:
        'Arka Noego: po a6, b5 i c4 czarne piony zamykają białego gońca na b3 i po prostu go zdobywają.',
    },
    'deux-cavaliers': {
      nom: 'Obrona dwóch skoczków',
      alias: 'obrona dwóch skoczków, obrony dwóch skoczków, fegatello',
      idee: 'Czarne ignorują groźbę na f7 i rozwijają się. To zakład o liczenie: pozycja od razu robi się ostra.',
      structure:
        'Otwarte centrum, gdy tylko pojawi się d4 lub d5. W pierwszych dziesięciu ruchach piony liczą się mniej niż czas.',
      planBlancs:
        'Sg5, by od razu uderzyć na f7, albo spokojne d4. Pierwsze prowadzi do Fegatello, drugie do zwykłej partii.',
      planNoirs:
        'Po Sg5 odpowiedzią jest d5, a przede wszystkim nie wolno odbijać na d5 skoczkiem.',
      piege:
        'Fegatello: 4.Sg5 d5 5.exd5 Sxd5 przegrywa po 6.Sxf7 Kxf7 7.Hf3+. Właściwy ruch to 5…Sa5, który przegania gońca i zachowuje wszystko.',
    },
    ecossaise: {
      nom: 'Partia szkocka',
      alias: 'partia szkocka, szkocka, szkockiej, szkocką',
      idee: 'Otworzyć centrum w trzecim ruchu, zanim czarne skończą się urządzać. Nic do wkuwania: figury wychodzą na oczywiste pola.',
      structure:
        'Centrum otwiera się od razu. Białe i czarne piony wymieniają się na d4 i zostają dwa obozy ze swobodnymi figurami.',
      planBlancs:
        'Odbić na d4 skoczkiem, potem szybko się rozwinąć i zająć otwarte kolumny. Pozycje są proste, a pułapki rzadkie.',
      planNoirs:
        '...Gc5 lub ...Sf6, by zaatakować skoczka na d4 i uzyskać taki sam swobodny rozwój.',
      piege:
        'Po 4…Gc5 nie graj odruchowo Sxc6: czarne odbijają dxc6, a ich goniec na c5 staje się na przekątnej bardzo silny.',
    },
    'gambit-roi': {
      nom: 'Gambit królewski',
      alias: 'gambit królewski, gambitu królewskiego',
      idee: 'Oddać piona, by zająć całe centrum i otworzyć kolumnę f w stronę czarnego króla. Najbardziej romantyczne z otwarć i najbardziej ryzykowne.',
      structure:
        'Otwarta kolumna f dla białych, dodatkowy pion dla czarnych i niebezpiecznie odsłonięta przekątna e1-h4.',
      planBlancs: 'Sf3, d4, Gc4 i atak kolumną f, zanim czarne umocnią dodatkowego piona.',
      planNoirs:
        'Oddać piona we właściwej chwili i celować w białego króla: pole g3 i przekątna do e1 to słabe punkty.',
      piege:
        'Po 2.f4 exf4 nie graj 3.Sf3 g5 4.h4, nie wiedząc, dokąd pójdzie wieża: kolumna h otwiera się w obie strony.',
    },
    petroff: {
      nom: 'Obrona rosyjska',
      alias: 'obrona rosyjska, rosyjska, rosyjskiej, pietrow',
      idee: 'Odpowiedzieć na atak symetrycznym atakiem. Najsolidniejsze otwarcie przeciw 1.e4 i to, które daje najwięcej remisów.',
      structure:
        'Często wymiana pionów centralnych i prawie symetryczna pozycja, w której najmniejsza przewaga rozgrywa się w jednej kolumnie.',
      planBlancs:
        'Sxe5, a potem d4, albo spokojne Sc3. Przewaga jest minimalna i wymaga dużo czasu.',
      planNoirs:
        'Po 3.Sxe5 zagraj d6, by przegonić skoczka, zanim zbijesz na e4. Nigdy od razu 3…Sxe4.',
      piege:
        '3.Sxe5 Sxe4 traci materiał po 4.He2: czarny skoczek jest atakowany, a kolumna e obraca się przeciw niemu.',
    },
    philidor: {
      nom: 'Obrona Philidora',
      alias: 'obrona philidora, philidor, philidora',
      idee: 'Trzymać e5 pionem, a nie figurą. Solidna i celowo bierna: później potrzebny będzie aktywny plan.',
      structure:
        'Czarne piony na e5 i d6 zamykają gońca na f8. Białe mają więcej przestrzeni i nic za nią nie oddają.',
      planBlancs:
        'd4, by otworzyć, Sc3, Gc4, i korzystać z przestrzeni, gdy czarne radzą sobie z gońcem.',
      planNoirs:
        'Sf6, Ge7, 0-0, potem szukać ...c6 i ...d5, by się uwolnić. Bez tego pchnięcia pozycja pozostaje ciasna.',
      piege:
        'Mat Légala: po 3…d6 4.Gc4 Gg4 5.h3 Gh5 zbicie skoczka na f3 daje mata w trzech. Nie wiąż skoczka, którego nie zdołasz utrzymać.',
    },
    sicilienne: {
      nom: 'Obrona sycylijska',
      alias: 'obrona sycylijska, sycylijska, sycylijskiej, sycylijską',
      idee: 'Odrzucić symetrię od pierwszego ruchu. Czarne wymieniają piona skrzydłowego na centralnego i dostają kolumnę c.',
      structure:
        'Po wymianie na d4 białe mają piona na e4 i kolumnę d; czarne otwartą kolumnę c i większość w centrum.',
      planBlancs:
        'Atak na skrzydle królewskim: f4, g4 i często długa roszada, by rzucić piony naprzód. Tematem otwarcia jest wyścig.',
      planNoirs:
        'Kolumna c w stronę białego króla, pchnięcie ...b5 i skoczek na c4 lub d4. Policz tempa, zanim zaczniesz się bronić.',
      piege:
        'Nie bij hetmanem piona na b2 bez liczenia: często zostaje złapany, a białe zyskują atak za piona.',
    },
    najdorf: {
      nom: 'Sycylijska, wariant Najdorfa',
      alias: 'najdorf, najdorfa, wariant najdorfa',
      idee: 'Ruch a6 przed wszystkim innym: odbiera białym figurom pole b5 i przygotowuje ...b5 oraz ...e5 bez ustępstw.',
      structure:
        'Otwarte centrum, czarne piony na d6 i e6 lub e5 oraz trwała dziura na d5, w którą celują białe.',
      planBlancs:
        'Ge3, f3, Hd2, długa roszada, potem g4 i h4. Albo klasyczne Gg5, które atakuje od razu.',
      planNoirs:
        '...e5 lub ...e6, ...b5 i kontratak kolumną c. Pola d5 broni się figurami, a nie pionami.',
      piege:
        'Atak angielski nadchodzi szybko: jeśli bezczynnie dopuścisz g4 i h4, twój król po roszadzie padnie w dziesięć ruchów.',
    },
    francaise: {
      nom: 'Obrona francuska',
      alias: 'obrona francuska, francuska, francuskiej, francuską',
      idee: 'Przygotować ...d5, by w następnym ruchu uderzyć na e4, godząc się na znaną wadę: goniec z c8 długo pozostaje zamknięty.',
      structure:
        'Łańcuch pionów e6-d5 przeciw e4-d4, po e5 często zablokowany. Białe mają przestrzeń na skrzydle królewskim, czarne kolumnę c i podstawę d4 do atakowania.',
      planBlancs: 'e5, by zamknąć, potem atak na króla: f4, Sf3 i figury w stronę h5 i g5.',
      planNoirs:
        'Uderzyć w podstawę łańcucha przez ...c5 i znaleźć pole dla gońca z c8: b7 po ...b6 albo a6.',
      piege:
        'Po 2.d4 d5 3.Sc3 Sf6 4.e5 nie zostawiaj skoczka z f6 bez pola: trafi na d7, a gra czarnych się udusi.',
    },
    'caro-kann': {
      nom: 'Obrona Caro-Kann',
      alias: 'caro-kann, caro kann, obrona caro-kann',
      idee: 'Francuska bez wady: ...d5 przygotowuje się pionem c6 zamiast e6, a goniec z c8 zachowuje przekątną.',
      structure:
        'Często czarny pion z d5 wymieniony na e4, zdrowa struktura bez słabości. Końcówki są dobre dla czarnych.',
      planBlancs:
        'Wariant posunięcia to e5 i pchnięcie c4; wariant wymienny to exd5 i walka o przestrzeń. W obu graj szybko, by czarne się nie umocniły.',
      planNoirs:
        'Wyprowadzić gońca z c8 na f5 lub g4 przed zagraniem e6, rozwinąć się porządnie i celować w końcówkę.',
      piege:
        'Po 2.d4 d5 3.exd5 cxd5 4.Gd3 nie odpowiadaj Gg4: f3 przegania gońca i tracisz dopiero co zyskane tempo.',
    },
    scandinave: {
      nom: 'Obrona skandynawska',
      alias: 'obrona skandynawska, skandynawska, skandynawskiej, skandynawską',
      idee: 'Od razu wymienić piona centralnego kosztem wczesnego wyjścia hetmana, na które się godzimy. Najłatwiejsza do nauczenia obrona przeciw 1.e4.',
      structure:
        'Biały pion na d4, żadnego czarnego piona w centrum i aktywny czarny hetman na a5 lub d6.',
      planBlancs:
        'Sc3 z tempem na hetmanie, potem d4, Sf3, Gc4 i roszada: cała przewaga to szybszy rozwój.',
      planNoirs:
        'Hetman na a5 lub d6, gdzie przestają go gonić, potem Sf6, c6, Gf5, e6 i roszada. Plan jest w każdej partii ten sam.',
      piege:
        'Powrót hetmana na d8 po 3.Sc3 oddaje za darmo dwa tempa. A jeśli hetman idzie na a5, uważaj na Gd2 z następnym Sd5.',
    },
    pirc: {
      nom: 'Obrona Pirca',
      alias: 'obrona pirca, pirc, pirca',
      idee: 'Pozwolić białym zająć całe centrum, a potem uderzyć w nie przez ...e5 lub ...c5, gdy będzie za duże, by je utrzymać.',
      structure:
        'Wielkie białe centrum na e4-d4, czarny goniec na g7 na długiej przekątnej i solidny czarny król.',
      planBlancs:
        'f4 i atak austriacki albo spokojne Ge2 i 0-0. Utrzymanie centrum to jedyny obowiązek.',
      planNoirs:
        'Gg7, 0-0, potem ...c5 lub ...e5, zależnie od tego, co zagrały białe. Goniec z g7 musi w końcu zobaczyć d4.',
      piege:
        'Jeśli zapomnisz uderzyć w centrum, białe zagrają e5, a twój goniec z g7 do końca będzie się wpatrywał we własnego skoczka.',
    },
    alekhine: {
      nom: 'Obrona Alechina',
      alias: 'obrona alechina, alechin, alechina, alekhine',
      idee: 'Sprowokować e5, by biały pion poszedł naprzód i musiał być broniony, a potem nękać go przez ...d6.',
      structure:
        'Bardzo wysunięte białe piony, często e5 i d4, a nawet c4: dużo przestrzeni i tyle samo punktów do utrzymania.',
      planBlancs:
        'Cztery piony e5, d4, c4 i f4, jeśli lubisz ryzyko; w przeciwnym razie Sf3, Ge2 i spokojna gra na przestrzeń.',
      planNoirs:
        '...d6, by zaatakować e5, wymienić i wykorzystać pola, które białe piony zostawiły za sobą.',
      piege:
        'Czarny skoczek jest na początku przeganiany trzy razy z rzędu: policz dokładnie jego pola odwrotu, zanim go wyślesz.',
    },
    'gambit-dame': {
      nom: 'Gambit hetmański',
      alias: 'gambit hetmański, gambitu hetmańskiego, gambicie hetmańskim',
      idee: 'To nie jest prawdziwy gambit: jeśli czarne zbiją na c4, białe odzyskają piona, kiedy zechcą, przez e3 lub Ha4.',
      structure:
        'Napięcie w centrum między c4 i d5. Wszystko zależy od tego, kto zbije pierwszy i czym.',
      planBlancs:
        'Sc3, Sf3, Gg5, e3: rozwijasz się, utrzymujesz napięcie, a atak mniejszościowy na skrzydle hetmańskim przyjdzie później.',
      planNoirs: 'Trzymać d5 przez e6 lub c6 albo zbić na c4 i oddać centrum w zamian za rozwój.',
      piege:
        'Pułapka słonia: po Gg5 Sbd7 bicie Sxd5 traci figurę po Sxd5 Gxd8 Gb4+. Nie bij „związanego” piona, który nie jest związany.',
    },
    'gambit-dame-accepte': {
      nom: 'Przyjęty gambit hetmański',
      alias: 'przyjęty gambit hetmański, przyjętego gambitu hetmańskiego',
      idee: 'Od razu oddać centrum, by zyskać czas i ustawić figury. Czarne nie zatrzymają piona i nie o to chodzi.',
      structure:
        'Białe piony na e3-d4 przeciw czarnemu pionowi gdzieś w kolumnie c; białe mają ruchome centrum, czarne kolumnę c.',
      planBlancs:
        'e3 lub e4, odbić na c4 i pchnąć d4-d5 we właściwej chwili. Powstały izolowany pion to broń, a nie wada.',
      planNoirs:
        '...e6, ...c5 i ...Sc6, by atakować d4. Goniec z c8 wychodzi, zanim zostanie zamknięty.',
      piege:
        'Nie próbuj zatrzymać piona c4 przez ...b5: białe zagrają a4 i twoja struktura na skrzydle hetmańskim się zawali.',
    },
    slave: {
      nom: 'Obrona słowiańska',
      alias: 'obrona słowiańska, słowiańska, słowiańskiej, słowiańską',
      idee: 'Bronić d5 pionem c6 zamiast e6: goniec z c8 zachowuje wyjście i to cała różnica względem zwykłego gambitu hetmańskiego.',
      structure:
        'Bardzo solidne piony na c6 i d5. Czarne nie mają słabości, ale też żadnej gry, dopóki nie padnie ...dxc4 lub ...e6.',
      planBlancs: 'Sf3, Sc3, e3, potem Gd3 i 0-0; później szuka się e4, by otworzyć centrum.',
      planNoirs:
        '...dxc4, a po nim ...Gf5 lub ...b5, albo powolny plan ...e6, ...Sbd7 i późniejsze ...dxc4.',
      piege:
        'Pułapka wymiany: po 3…c6 4.cxd5 cxd5 pozycja jest całkowicie symetryczna i nic białym nie daje. Wymieniaj tak tylko wtedy, gdy chcesz remisu.',
    },
    londres: {
      nom: 'System londyński',
      alias: 'system londyński, londyński, systemu londyńskiego',
      idee: 'Wyprowadzić gońca przed zagraniem e3, żeby go nie zamknąć. System: te same sześć ruchów bez względu na grę czarnych.',
      structure:
        'Białe piony na d4 i e3, czarny pion na d5, zamknięte centrum. Gra toczy się o pole e5 i na skrzydle królewskim.',
      planBlancs:
        'e3, Gd3, Sbd2, c3, potem Se5 i powolny atak na czarnego króla. Nic do wkuwania, wszystko do zrozumienia.',
      planNoirs:
        'Walczyć o e5 przez ...Sbd7 i ...c5 albo wymienić gońca z f4 przez ...Gd6. Bez tego gońca system traci pazur.',
      piege:
        'Nie graj Gd3, zanim wyjdzie goniec z c8: czarne odpowiedzą Gf5 i wymienią twojego najlepszego atakującego.',
    },
    'nimzo-indienne': {
      nom: 'Obrona Nimzowitscha',
      alias: 'obrona nimzowitscha, nimzo-indyjska, nimzoindyjska, nimzo',
      idee: 'Związać skoczka na c3, by nie dopuścić do e4. Czarne wymieniają gońca na skoczka i zyskują kontrolę nad białymi polami.',
      structure:
        'Często zdwojone białe piony w kolumnie c po ...Gxc3: słabość w zamian za parę gońców. Cała partia zaczyna się od tej wymiany.',
      planBlancs:
        'a3, by wymusić wymianę, albo Hc2, by uniknąć zdwojenia. Potem e4 za wszelką cenę i para gońców w otwartej pozycji.',
      planNoirs:
        'Jak najdłużej nie dopuszczać do e4, unieruchomić zdwojone piony w kolumnie c i grać ...c5, ...d6, ...Sc6.',
      piege:
        'Nie oddawaj gońca z b4 za nic: jeśli odejdzie, nie prowokując a3 ani nie zdwajając pionów, czarne straciły parę gońców za darmo.',
    },
    'est-indienne': {
      nom: 'Obrona królewsko-indyjska',
      alias:
        'obrona królewsko-indyjska, królewsko-indyjska, królewsko-indyjskiej, królewsko-indyjską',
      idee: 'Pozwolić białym zająć całe centrum, zrobić roszadę za gońcem na g7, a potem wysadzić wszystko przez ...e5.',
      structure:
        'Wielkie białe centrum, łańcuch pionów i walka skrzydeł: białe na hetmańskim, czarne na królewskim.',
      planBlancs:
        'e4, Ge2, 0-0, potem d5 i pchnięcie c5 na skrzydle hetmańskim. Trzymaj centrum i nie martw się za wcześnie atakiem czarnych.',
      planNoirs:
        '...e5, potem ...f5, ...g4 i piony na białego króla. Najostrzejsze otwarcie, jakie istnieje przeciw 1.d4.',
      piege:
        'Jeśli centrum zamknie się po d5, a nie padło ...f5, twój atak nie ma amunicji: wyścig jest przegrany, zanim się zacznie.',
    },
    grunfeld: {
      nom: 'Obrona Grünfelda',
      alias: 'obrona grünfelda, grünfeld, grünfelda, grunfeld',
      idee: 'Uderzyć w centrum jeszcze przed roszadą. Czarne oddają centrum, by atakować je figurami: otwarcie hipermodernistyczne w czystej postaci.',
      structure:
        'Wielkie białe centrum pionowe na c3-d4-e4 przeciw gońcowi na g7 i pionowi ...c5. Wszystko zależy od tego, jak mocne jest to centrum.',
      planBlancs:
        'Zbudować e4-d4-c3 i iść naprzód: jeśli centrum wytrzyma, miażdży. Ge3, Sf3, Ge2, 0-0.',
      planNoirs: '...Gg7, ...c5, ...Sc6 i nacisk na d4. Cała partia kręci się wokół gońca z g7.',
      piege:
        'Nie bij za wcześnie hetmanem piona na d4: białe zyskują dwa tempa, a twój król nie zrobił jeszcze roszady.',
    },
    catalane: {
      nom: 'Partia katalońska',
      alias: 'partia katalońska, katalońska, katalońskiej, katalońską',
      idee: 'Goniec na g2, który przez całą szachownicę patrzy na d5. Powolny nacisk bez ryzyka i bardzo trudny do zniesienia bez planu.',
      structure:
        'Biały pion na d4, czarny pion z d5 często wymieniany na c4 i otwarta długa biała przekątna.',
      planBlancs:
        'Gg2, 0-0, Hc2 lub Ha4, by odzyskać c4, potem e4 albo nacisk w kolumnie c i na d5.',
      planNoirs:
        'Trzymać c4 przez ...b5 i ...Gb7 albo oddać piona i zagrać ...c5, by otworzyć przekątną własnego gońca.',
      piege:
        'Oddanie piona c4 bez uzyskania w zamian ...c5 zostawia czarne na dwadzieścia ruchów bez żadnej gry.',
    },
    hollandaise: {
      nom: 'Obrona holenderska',
      alias: 'obrona holenderska, holenderska, holenderskiej, holenderską',
      idee: 'Od pierwszego ruchu grać o ...e5 i dostać atak na skrzydle królewskim. Cena jest znana: pole e6 i przekątna do króla są osłabione.',
      structure:
        'Czarne piony na f5 i e6 lub g6, zamknięte centrum i kolumna f, która służy obu stronom.',
      planBlancs:
        'g3 i Gg2, by wykorzystać białe pola, albo gambit Stauntona e4, by od razu otworzyć.',
      planNoirs:
        '...Sf6, ...e6, ...Ge7, 0-0, potem ...He8 i ...e5. Pchnięcie e5 to cały sens otwarcia.',
      piege:
        'W pierwszych ruchach uważaj na Hh5+ i gońca na g5: dziura na e6 i przekątna h5-e8 to wada pierwszego ruchu.',
    },
    anglaise: {
      nom: 'Partia angielska',
      alias: 'partia angielska, angielska, angielskiej, angielską',
      idee: 'Sycylijska z odwróconymi kolorami i dodatkowym tempem. Bierze się d5 pod kontrolę, nie angażując ani jednego piona centralnego.',
      structure:
        'Bardzo zmienna: przechodzi prawie we wszystko. To jej siła i powód, dla którego gra się ją raczej systemem niż teorią.',
      planBlancs:
        'Sc3, g3, Gg2, Sf3, 0-0, potem pchnięcie d4 lub b4, zależnie od tego, co zbudowały czarne.',
      planNoirs:
        '...e5 dla symetrii, ...Sf6 i ...e6, by przejść do gambitu hetmańskiego, albo ...c5, by walczyć na skrzydle hetmańskim.',
      piege:
        'Nie graj d4 za wcześnie: przejście do gambitu hetmańskiego odbiera otwarciu sens i wciąga cię w teorię, której angielska unikała.',
    },
    reti: {
      nom: 'Debiut Rétiego',
      alias: 'debiut rétiego, debiut retiego, réti, reti, rétiego',
      idee: 'Atakować piona d5 z daleka, nie stawiając w centrum ani jednego piona. Centrum zajmuje się figurami, a nie pionami.',
      structure:
        'Na początku żadnego białego piona w centrum, goniec na g2 i trwały nacisk na d5 i c6.',
      planBlancs:
        'g3, Gg2, 0-0, b3 i Gb2: dwa gońce na długich przekątnych, potem d4 lub e4, gdy pozycja dojrzeje.',
      planNoirs:
        'Trzymać d5 przez ...c6 i ...e6 albo zbić na c4 i zagrać ...Gf5, by wyprowadzić gońca przed zamknięciem.',
      piege:
        'Bicie na c4 i próba zatrzymania piona kosztuje skrzydło hetmańskie: białe grają a4 i czarna struktura się rozpada.',
    },
  },

  lecons: {
    bases: {
      title: 'Podstawy',
      description:
        'Szachownica, sześć figur, trzy szczególne zasady. Za godzinę rozegrasz całą partię, ani razu nie zastanawiając się, czy ruch jest dozwolony.',
      echiquier: {
        title: 'Szachownica i jej pola',
        summary: 'Sześćdziesiąt cztery pola, a każde ma nazwę. To język tej gry.',
        e1: {
          say: 'Oto szachownica. Sześćdziesiąt cztery pola, osiem kolumn i osiem rzędów. Jedna zasada przede wszystkim: pole w prawym dolnym rogu musi być zawsze jasne.',
        },
        e2: {
          say: 'Kolumny mają litery, od a do h, licząc od lewej. Rzędy mają cyfry, od 1 do 8, licząc od dołu.',
        },
        e3: {
          say: 'Każde pole ma więc nazwę: literę kolumny, a potem cyfrę rzędu. Oto e4, w sercu szachownicy.',
        },
        e4: {
          say: 'Te cztery pola centralne — d4, d5, e4, e5 — są najważniejsze na szachownicy. Figura w centrum kontroluje znacznie więcej pól niż figura w rogu. Zapamiętaj: to pierwsza zasada strategii.',
        },
        e5: {
          say: 'Oto pozycja początkowa. Białe na dole, czarne na górze. Mała sztuczka, żeby nigdy się nie pomylić: hetman stoi na polu swojego koloru. Biały hetman na jasnym polu, czarny na ciemnym.',
        },
      },
      tour: {
        title: 'Wieża',
        summary: 'Idzie prosto, tak daleko, jak chce. Najprostsza i groźna.',
        e1: {
          say: 'Wieża porusza się prosto: wzdłuż kolumny albo wzdłuż rzędu. Tak daleko, jak chce, dopóki droga jest wolna.',
        },
        e2: {
          say: 'Twoja kolej. Przesuń wieżę na szczyt kolumny, na d8.',
          instruction: 'Zagraj wieżą na d8',
          hint: 'Weź wieżę i przesuń ją w górę, aż na d8.',
        },
        e3: {
          say: 'Wieża nigdy nie przeskakuje przez figury. Tutaj czarny pion na g4 zagradza jej drogę: może dojść do g4 i go zbić, ale nie dalej.',
        },
        e4: {
          say: 'Zbij tego piona. Żeby zbić figurę, wystarczy postawić swoją na jej miejscu.',
          instruction: 'Zbij piona na g4',
          hint: 'Przesuń wieżę z d4 na g4, na piona.',
        },
        e5: {
          say: 'O to chodzi. Wieża jest warta pięć pionów: to figura ciężka i cenna. Staje się bardzo silna, gdy w końcówce otwierają się kolumny.',
        },
      },
      fou: {
        title: 'Goniec',
        summary: 'Biega po przekątnych i przez całe życie zostaje na polach jednego koloru.',
        e1: {
          say: 'Goniec porusza się po przekątnych, tak daleko, jak chce. On też niczego nie przeskakuje.',
        },
        e2: {
          say: 'Przyjrzyj się: ten goniec stoi na ciemnym polu i każde pole, na które może wejść, jest ciemne. Goniec nigdy nie zmienia koloru pola. Ani razu w całej partii.',
        },
        e3: {
          say: 'Dlatego mówi się o parze gońców: z oboma masz pod kontrolą wszystkie pola szachownicy. Z jednym połowa wymyka się na zawsze.',
        },
        e4: {
          say: 'Twoja kolej. Zbij czarnego piona na f6.',
          instruction: 'Zbij piona na f6',
          hint: 'Idź po przekątnej w górę i w prawo: d4, e5, f6.',
        },
        e5: {
          say: 'Goniec jest wart około trzech pionów, tak jak skoczek. W otwartej pozycji, gdy w centrum jest mało pionów, często jest silniejszy z nich dwóch.',
        },
      },
      dame: {
        title: 'Hetman',
        summary: 'Wieża i goniec w jednym. Najpotężniejsza figura, a więc i najwrażliwsza.',
        e1: {
          say: 'Hetman łączy wieżę i gońca: linie proste i przekątne, tak daleko, jak chce. Z centrum kontroluje dwadzieścia siedem pól.',
        },
        e2: {
          say: 'Jest wart dziewięć pionów. To ogromnie dużo i właśnie w tym problem: każda figura przeciwnika może go zbić, a wtedy partia jest od razu przegrana. O hetmana trzeba dbać.',
        },
        e3: {
          say: 'Tej czarnej wieży na d8 nikt nie broni, a stoi w kolumnie twojego hetmana. Zbij ją.',
          instruction: 'Zbij wieżę na d8',
          hint: 'Hetman idzie prosto w górę kolumny d.',
        },
        e4: {
          say: 'Bardzo częsty błąd na początku: wyprowadzenie hetmana w pierwszych ruchach. Potem gonią go mniej warte figury przeciwnika, a ty tracisz czas na ratowanie go. Wyprowadzaj go późno.',
        },
      },
      cavalier: {
        title: 'Skoczek',
        summary: 'Jedyny, który skacze. Z początku zaskakuje, a oswojony jest groźny.',
        e1: {
          say: 'Skoczek porusza się w kształcie litery L: dwa pola w jedną stronę, potem jedno pod kątem prostym. Z d4 może wejść na osiem pól.',
        },
        e2: {
          say: 'Sztuczka, żeby nigdy się nie pomylić: skoczek zawsze zmienia kolor pola. Z ciemnego idzie na jasne i odwrotnie. Zawsze.',
        },
        e3: {
          say: 'A przede wszystkim: to jedyna figura, która przeskakuje inne. Tutaj skoczek jest całkiem otoczony, a mimo to może wyjść. Zobacz.',
        },
        e4: {
          say: 'Twoja kolej. Wyprowadź go zza tego muru: zagraj skoczkiem na c6, nad pionami.',
          instruction: 'Zagraj skoczkiem na c6',
          hint: 'Dwa pola w górę, jedno w lewo. Skoczek przechodzi nad wszystkim.',
        },
        e5: {
          say: 'Skoczek jest wart trzy piony. Świetnie sobie radzi w zamkniętych pozycjach, pełnych pionów, gdzie gońce i wieże się duszą.',
        },
      },
      pion: {
        title: 'Pion',
        summary: 'Idzie prosto, ale bije na ukos. I nigdy się nie cofa.',
        e1: {
          say: 'Pion to najdziwniejsza bierka. Idzie o jedno pole, prosto, i nigdy do tyłu. Pion, który poszedł naprzód, już nie wraca.',
        },
        e2: {
          say: 'Jeden wyjątek: ze swojego pola początkowego może pójść od razu o dwa pola. Tylko raz, w swoim pierwszym ruchu.',
        },
        e3: {
          say: 'Przesuń piona o dwa pola, na d4.',
          instruction: 'Zagraj pionem na d4',
          hint: 'Weź piona i postaw go dwa pola wyżej.',
        },
        e4: {
          say: 'Oto co z początku dziwi wszystkich: pion idzie prosto, ale bije **na ukos**. Te dwa czarne piony są w jego zasięgu.',
        },
        e5: {
          say: 'Zobacz: biały pion na d2 może bić na c3 albo na e3, ale nie może zbić figury, która stoi tuż przed nim na d3. Taka figura po prostu by go zablokowała.',
        },
        e6: {
          say: 'Zbij jednego z dwóch pionów.',
          instruction: 'Zbij piona na ukos',
          hint: 'Pion bije na ukos, tylko o jedno pole.',
        },
        e7: {
          say: 'Pion jest wart jeden. To jednostka miary w całej grze. Ale pion, który dojdzie na drugi koniec szachownicy, zamienia się w hetmana — wrócimy do tego za dwie lekcje.',
        },
      },
      roi: {
        title: 'Król',
        summary: 'Porusza się tylko o jedno pole, ale cała partia kręci się wokół niego.',
        e1: {
          say: 'Król porusza się tylko o jedno pole, za to w każdą stronę. Z centrum ma osiem możliwych pól.',
        },
        e2: {
          say: 'Króla nigdy się nie bije. Gdy jest atakowany, mówimy, że jest szachowany, i trzeba temu zaradzić. Są trzy sposoby: ruszyć króla, zbić atakującego albo zasłonić się figurą.',
        },
        e3: {
          say: 'Jeśli żadna z tych trzech odpowiedzi nie istnieje, to szach i mat: partia skończona. To jedyny cel gry.',
        },
        e4: {
          say: 'Ostatnia zasada: dwa króle nigdy nie mogą się stykać. Musi je dzielić co najmniej jedno pole, inaczej szachowałyby się nawzajem.',
        },
      },
      roque: {
        title: 'Roszada',
        summary: 'Dwie figury w jednym ruchu: jedyny taki ruch w całej grze.',
        e1: {
          say: 'Roszada chowa króla w bezpieczne miejsce. To jedyny ruch, w którym ruszają się naraz dwie figury: król i wieża.',
        },
        e2: {
          say: 'Krótka roszada: król robi dwa kroki w stronę wieży, a wieża przeskakuje nad nim i staje tuż obok. Zobacz.',
        },
        e3: {
          say: 'Zrób krótką roszadę. Weź króla i postaw go na g1: wieża ruszy za nim sama.',
          instruction: 'Zrób krótką roszadę',
          hint: 'Weź króla z e1 i postaw go na g1.',
        },
        e4: {
          say: 'Doskonale. Twój król stoi teraz za trzema nietkniętymi pionami, a wieża wyszła z rogu. Dwa problemy rozwiązane jednym ruchem.',
        },
        e5: {
          say: 'Cztery warunki roszady. Król jeszcze się nie ruszał. Ta wieża jeszcze się nie ruszała. Pola między nimi są puste. A król nie jest szachowany, nie przechodzi przez atakowane pole i na takim nie staje.',
        },
        e6: {
          say: 'Jest też długa roszada: król idzie na c1, a wieża z a1 staje na d1. Król jest wtedy trochę słabiej osłonięty, ale wieża szybciej wchodzi do gry.',
        },
      },
      'regles-speciales': {
        title: 'Bicie w przelocie i promocja',
        summary: 'Dwie zasady, na które nikt nie wpada sam.',
        e1: {
          say: 'Bicie w przelocie. Czarny pion właśnie poszedł o dwa pola naraz i minął twojego piona. Zasada mówi, że możesz go zbić tak, jakby poszedł tylko o jedno.',
        },
        e2: {
          say: 'Twój pion z e5 bije więc na d6, a czarny pion znika z d5. Spróbuj.',
          instruction: 'Zbij w przelocie: zagraj pionem na d6',
          hint: 'Postaw swojego piona z e5 na d6, tuż za czarnym pionem.',
        },
        e3: {
          say: 'Uwaga: takie bicie jest możliwe tylko **od razu**. Jeśli zagrasz coś innego, okazja przepada na zawsze.',
        },
        e4: {
          say: 'Teraz promocja. Pion, który dojdzie do ostatniego rzędu, zamienia się w inną figurę. Ty wybierasz: hetman, wieża, goniec albo skoczek.',
        },
        e5: {
          say: 'Przesuń piona na d8 i weź hetmana — tak wybiera się w ponad dziewięćdziesięciu dziewięciu procentach przypadków.',
          instruction: 'Zamień piona w hetmana',
          hint: 'Przesuń piona o jedno pole, a potem wybierz z menu hetmana.',
        },
        e6: {
          say: 'Pion wart jeden staje się figurą wartą dziewięć. Dlatego w końcówce każdy pion tak wiele znaczy: to przyszły hetman.',
        },
      },
      'echec-mat-pat': {
        title: 'Szach, mat i pat',
        summary: 'Jak się wygrywa i jak wygrana ucieka o włos.',
        e1: {
          say: 'Wieża w kolumnie króla przeciwnika: to szach. Czarny król jest atakowany i musi zareagować.',
        },
        e2: {
          say: 'Dwiema wieżami można wymusić mata. Oto metoda schodków: ta na h7 już odcina siódmy rząd, zostało tylko dać szacha na ostatnim.',
        },
        e3: {
          say: 'Zagraj wieżą na a8: daje szacha w ostatnim rzędzie, a druga wieża nie pozwala królowi zejść niżej.',
          instruction: 'Zagraj wieżą na a8',
          hint: 'Wieża z a1 idzie na szczyt swojej kolumny.',
        },
        e4: {
          say: 'Szach i mat. Czarny król jest atakowany, nie może uciec na siódmy rząd, bo kontroluje go druga wieża, i nie ma czego zbić ani czym się zasłonić. Koniec partii.',
        },
        e5: {
          say: 'A teraz pułapka, która na początku złości wszystkich: pat. Ruch mają czarne. Ich król **nie** jest szachowany. Ale każde pole wokół niego jest pod kontrolą, a czarne nie mają innej figury.',
        },
        e6: {
          say: 'Żadnego dozwolonego ruchu i żadnego szacha: to pat, a partia kończy się remisem. Białe miały o całego hetmana więcej i nic nie wygrały. Zapamiętaj dobrze: gdy przeciwnikowi prawie nic nie zostało, zawsze zostaw mu wolne pole.',
        },
      },
      valeurs: {
        title: 'Ile warta jest każda figura',
        summary: 'Prosta skala, która przy każdej wymianie powie ci, czy na niej zyskujesz.',
        e1: {
          say: 'Uniwersalna skala. Pion jest wart jeden. Skoczek i goniec są warte trzy. Wieża jest warta pięć. Hetman jest wart dziewięć. Król nie ma wartości: stoi ponad tym wszystkim i nigdy się go nie wymienia.',
        },
        e2: {
          say: 'Do czego to służy? Żeby w sekundę ocenić, czy wymiana jest dobra. Skoczek za wieżę to trzy za pięć: świetnie. To się nazywa wygranie jakości.',
        },
        e3: {
          say: 'Ale te liczby to tylko punkt wyjścia. Dobrze ustawiony skoczek w centrum jest wart więcej niż wieża zamknięta w rogu. A jeśli możesz dać mata, materiał w ogóle przestaje się liczyć.',
        },
        e4: {
          say: 'Przykład: białe właśnie oddały gońca, trzy punkty, za jednego piona. Na pierwszy rzut oka to absurd. Ale czarny król zostaje wyciągnięty z kryjówki, a atak, który potem nadchodzi, jest wart dużo więcej niż trzy punkty.',
        },
        e5: {
          say: 'Na tym polega całe piękno tej gry: materiał to kompas, a nie prawo. Nauczysz się, kiedy go słuchać, a kiedy nie.',
        },
      },
    },
    mats: {
      title: 'Umieć dać mata',
      description:
        'Zdobycie hetmana nic nie daje, jeśli nie umiesz dokończyć. Pięć technik, które kończą partię, od mata na ostatniej linii po dwa gońce.',
      'mat-couloir': {
        title: 'Mat na ostatniej linii',
        summary: 'Najczęstszy mat ze wszystkich. I ten, w który najłatwiej wpaść.',
        e1: {
          say: 'Spójrz na czarnego króla. Zrobił roszadę, jest ładnie schowany… tyle że własne piony zamykają mu wszystkie wyjścia. Jest uwięziony w swoim ostatnim rzędzie.',
        },
        e2: {
          say: 'Wieża, która wejdzie do tego rzędu, od razu daje mata. Śmiało.',
          instruction: 'Znajdź mata w jednym ruchu',
          hint: 'Wieża idzie na szczyt swojej kolumny.',
        },
        e3: {
          say: 'Szach i mat. Król nie może iść w górę, jest już na samej górze, ani w dół, bo pola zajmują jego piony. To się nazywa mat na ostatniej linii.',
        },
        e4: {
          say: 'Lekarstwo kosztuje jeden ruch: przesunąć piona i otworzyć pole ucieczki. Tutaj czarne zagrały h6 i ich król może teraz wymknąć się na h7.',
        },
        e5: {
          say: 'Niech to będzie nawyk, gdy tylko twoje wieże opuszczą ostatni rząd: daj królowi trochę powietrza. Uratuje ci to partie, które już były wygrane.',
        },
      },
      'mat-escalier': {
        title: 'Mat schodkowy',
        summary: 'Dwie wieże, zero liczenia: technika powtarza się aż do mata.',
        e1: {
          say: 'Dwie wieże wystarczą, by zamatować samotnego króla, nawet bez pomocy twojego. Zasada: jedna wieża odpycha króla, druga nie pozwala mu wrócić.',
        },
        e2: {
          say: 'Zacznij od szacha wieżą z a2, na siódmym rzędzie. Czarny król będzie musiał iść w górę.',
          instruction: 'Zagraj wieżą na a7',
          hint: 'Wieża z a2 idzie w górę na a7.',
        },
        e3: {
          say: 'Czarny król nie ma wyboru, musi iść na ósmy rząd. Wieża na a7 nie pozwala mu już zejść.',
        },
        e4: {
          say: 'Teraz druga wieża daje szacha na ósmym rzędzie. To mat.',
          instruction: 'Zagraj wieżą na b8',
          hint: 'Wieża z b1 idzie na samą górę.',
        },
        e5: {
          say: 'To właśnie schodki: wieże na zmianę wspinają się o jeden stopień, król się cofa i w końcu jest przyparty do krawędzi. Żadnego liczenia, tylko metoda. Gdy król zbliża się do jednej z wież, odsyłasz ją na drugi koniec jej rzędu.',
        },
      },
      'mat-tour-roi': {
        title: 'Mat królem i wieżą',
        summary: 'Najczęstsza końcówka. Wieża nigdy nie matuje sama: wszystko zależy od króla.',
        e1: {
          say: 'Król i wieża przeciw samotnemu królowi. Wieża nigdy nie da mata sama: próbuj, ile chcesz, zawsze zabraknie jednego pola. Pracę wykonuje twój król, wieża zadaje tylko ostatni cios.',
        },
        e2: {
          say: 'Metoda ma trzy etapy. Wieża odcina rząd, żeby czarny król nie mógł zejść. Twój król idzie w górę, do niej. A gdy dwa króle staną naprzeciw siebie, wieża daje mata.',
        },
        e3: {
          say: 'Oto pozycja, którą trzeba rozpoznać, i jedyna, którą trzeba zapamiętać. Dwa króle stoją naprzeciw siebie, a między nimi jest jedno pole. Twój król sam zabiera trzy pola przed sobą: d7, e7 i f7. Czarnemu królowi zostają tylko d8 i f8, w jego własnym rzędzie.',
        },
        e4: {
          say: 'A wieża jednym ruchem zabiera cały rząd. Śmiało.',
          instruction: 'Znajdź mata w jednym ruchu',
          hint: 'Wieża idzie na szczyt swojej kolumny, jak najdalej od czarnego króla.',
        },
        e5: {
          say: 'Szach i mat. Wieża trzyma d8, e8 i f8; twój król trzyma d7, e7 i f7. Razem sześć pól i ani jednego więcej nie potrzeba.',
        },
        e6: {
          say: 'Pierwszy błąd, i zdecydowanie najczęstszy: za wczesny szach. Tutaj króle nie stoją naprzeciw siebie, są przesunięte. Wieża na h8 dałaby szacha, owszem, ale czarny król uciekłby na c7 i wszystko trzeba by zacząć od nowa.',
        },
        e7: {
          say: 'Nie dawaj więc tego szacha. Najpierw ustaw króla, potem daj mata. Szach, który nie jest matem, nic w tej końcówce nie daje: tylko oddaje królowi przeciwnika wolność.',
        },
        e8: {
          say: 'Drugi błąd, a kosztuje całą partię: postawienie wieży tuż obok króla. Spójrz. Czarny król nie jest szachowany i nie ma żadnego ruchu. To pat. Remis, przy całej wieży przewagi.',
        },
        e9: {
          say: 'Stąd zasada: wieża matuje z drugiej strony szachownicy, nigdy tuż przy królu. Z daleka jest nietykalna i trzyma cały rząd. Z bliska zostaje zbita albo robi remis.',
        },
      },
      'mat-dame-roi': {
        title: 'Mat hetmanem',
        summary: 'Najczęstsza końcówka po promocji. Trzeba ją mieć w małym palcu.',
        e1: {
          say: 'Król i hetman przeciw samotnemu królowi. Metoda: hetmanem zmniejszasz klatkę wokół króla przeciwnika, a potem przyprowadzasz swojego króla, żeby zadać ostatni cios.',
        },
        e2: {
          say: 'Sztuczka, która pomaga znaleźć pole, a jej nazwa myli: **skok skoczka**. Nie ma tu żadnego skoczka; chodzi o **kształt ruchu**, o literę L. Osiem zaznaczonych pól leży o skok skoczka od czarnego króla. Hetman na jednym z nich zabiera mu prawie wszystko, ale nigdy nie zamyka go całkiem: tak unikasz pata.',
        },
        e3: {
          say: 'Z tych ośmiu pól twój hetman z d1 dosięga tylko czterech: d3, f3, g4 i d7. Wybierz **d3**, dwa pola prosto przed nim.',
          instruction: 'Zagraj hetmanem na d3',
          hint: 'Hetman idzie dwa pola w górę swojej kolumny: z d1 na d3.',
        },
        e4: {
          say: 'Zobacz efekt: czarny król miał osiem pól, a teraz ma tylko trzy: e6, f6 i f4. Nie jest szachowany, ale pata nie ma. Powtarzasz to po każdym jego ruchu, a klatka zamyka się sama.',
        },
        e5: {
          say: 'Uwaga na pułapkę: tutaj hetman na f2 stoi tuż przy czarnym królu, ale ruch mają czarne i nie mają żadnego. Pat. Remis. Cały hetman przewagi i żadnej wygranej.',
        },
        e6: {
          say: 'Złota zasada: nigdy nie stawiaj hetmana obok króla przeciwnika, jeśli nie broni go twój własny król. Najpierw go przyprowadź, potem daj mata.',
        },
      },
      'mat-deux-fous': {
        title: 'Mat dwoma gońcami',
        summary:
          'Dwa gońce obok siebie tworzą mur, przez który nie przejdzie żaden król. Trzeba go tylko zobaczyć.',
        e1: {
          say: 'Dwa gońce matują samotnego króla i są jedyną parą lekkich figur, której udaje się to zawsze. Zasada: każdy widzi pola tylko jednego koloru, ale razem widzą wszystko.',
        },
        e2: {
          say: 'Mat jest możliwy tylko w rogu albo przy samej krawędzi. Tutaj czarny król jest już na h8, a twój król na g6 zabiera mu g7 i h7. Zostaje mu jedno pole: g8.',
        },
        e3: {
          say: 'A tego pola pilnuje już twój goniec na c4, z drugiego końca swojej przekątnej. Czarny król jest więc zamknięty, choć nie jest szachowany. Brakuje tylko szacha.',
        },
        e4: {
          say: 'Twój drugi goniec, ciemnopolowy, musi tylko wejść na długą przekątną, by dosięgnąć h8.',
          instruction: 'Zagraj gońcem na c3',
          hint: 'Goniec z d2 przesuwa się o jedno pole po przekątnej, na c3.',
        },
        e5: {
          say: 'Szach i mat. Oto mur: jeden goniec daje szacha po przekątnej, drugi pilnuje pola ucieczki na sąsiedniej przekątnej, a twój król trzyma dwa pozostałe pola. Wszystkie trzy figury są niezbędne.',
        },
        e6: {
          say: 'Technika w jednym zdaniu: ustaw oba gońce obok siebie, tworzą barierę, której król nie przekroczy, a potem przesuwaj barierę ku krawędzi, z królem za nią. Nigdy nie rozdzielaj gońców: na tym polega cały sekret.',
        },
      },
      'mat-etouffe': {
        title: 'Mat zduszony',
        summary:
          'Skoczek matuje króla, którego zamknęły jego własne figury. Najpiękniejszy mat w tej grze.',
        e1: {
          say: 'Spójrz na czarnego króla. Zrobił roszadę, jest bezpieczny i jest zamknięty: przez własną wieżę na g8 i własne piony na g7 i h7. Nie ma ani jednego wolnego pola.',
        },
        e2: {
          say: 'Przeciw takiemu królowi liczy się tylko skoczek. Wieżę albo hetmana można zbić lub zasłonić się przed nimi figurą. Przed skoczkiem nie: on skacze i przed jego szachem nigdy nie da się zasłonić.',
        },
        e3: {
          say: 'Skoczek skacze na f7. Stamtąd dosięga h8 i nic nie może go zbić ani stanąć na drodze.',
          instruction: 'Zagraj skoczkiem na f7',
          hint: 'Skoczek z g5 robi literę L na f7.',
        },
        e4: {
          say: 'Szach i mat samym skoczkiem. To się nazywa mat zduszony: króla duszą jego właśni obrońcy.',
        },
        e5: {
          say: 'Teraz słynna wersja, w której brakuje jednej rzeczy. Piony wciąż zamykają króla, ale wieża stoi na f8: pole g8 jest wolne. Skoczek na f7 dałby tylko szacha.',
        },
        e6: {
          say: 'Trzeba więc zablokować g8, a jedyną figurą, która może tam wejść, jest twój hetman. Tam go poświęcimy.',
        },
        e7: {
          say: 'Hetman idzie na g8 i daje się zbić. Nie jest to strata: twój skoczek na h6 pilnuje g8, więc król nie może go zbić. Może to zrobić tylko wieża.',
          instruction: 'Zagraj hetmanem na g8',
          hint: 'Hetman z b3 przebiega po przekątnej na g8.',
        },
        e8: {
          say: 'Wieża musiała bić, to był jej jedyny dozwolony ruch. I bijąc, stanęła dokładnie na polu, przez które jej król mógł uciec.',
        },
        e9: {
          say: 'Czarne same zamknęły klatkę. Dokończ.',
          instruction: 'Znajdź mata',
          hint: 'Skoczek z h6 skacze na f7.',
        },
        e10: {
          say: 'Hetman za mata. To się nazywa dziedzictwo Philidora i jest to najstarsza zapisana kombinacja w tej grze. Odruch do zapamiętania: gdy tylko król przeciwnika jest po roszadzie i nie ma pola ucieczki, szukaj skoczka.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Maty w otwarciu',
      description:
        'Maty, które padają w pierwszych dziesięciu ruchach. Każdy z wariantami: linia, która matuje, odpowiedzi, które ją obalają, i cena, jaką płacisz, gdy próba się nie uda.',
      'mat-imbecile': {
        title: 'Mat głupca',
        summary: 'Dwa ruchy. Najszybszy mat, jaki istnieje, i ten, którego trzeba umieć uniknąć.',
        opening: 'Otwarcie Barnesa',
        risk: 'Nic',
        theme: 'Przekątna e1-h4',
        caution:
          'Nikt ci go nie podaruje: potrzeba dwóch absurdalnych ruchów z rzędu. Ta lekcja uczy, jak go nigdy nie dostać, a nie jak go próbować.',
        e1: {
          say: 'Najszybszy mat w szachach zajmuje dwa ruchy. Pewnie nigdy go nie dasz, bo druga strona musi pomóc, ale uczy najgroźniejszej przekątnej na szachownicy.',
        },
        e2: {
          say: 'Białe pchnęły piona f. Zobacz, co się właśnie otworzyło: przekątna, która zaczyna się na h4 i przez g3 i f2 biegnie prosto do białego króla.',
        },
        e3: {
          say: 'Grasz czarnymi. Odpowiedz e5, zupełnie normalny ruch: zajmuje centrum i uwalnia hetmana właśnie na tej przekątnej.',
          instruction: 'Zagraj pionem na e5',
          hint: 'Pion z e7 idzie o dwa pola do przodu.',
        },
        e4: {
          say: 'A białe pchają piona g. To drugi fatalny ruch: nikt już nie broni g3, f2 jest puste, a przekątna stoi otworem od h4 aż do białego króla.',
        },
        e5: {
          say: 'Twoja kolej. Hetman musi tylko zejść po przekątnej.',
          instruction: 'Znajdź mata',
          hint: 'Hetman z d8 schodzi po przekątnej: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Szach-mat w dwóch ruchach. Biały król jest atakowany i nic nie może zrobić: f2 to jedyne wolne pole wokół niego, a twój hetman je kontroluje. Nic nie może się zasłonić na g3 ani f2 i nic nie dosięga twojego hetmana.',
        },
        e7: {
          say: 'Warianty nic nie zmieniają. f3, potem g4, f4, potem g4 albo g4, potem f3: mat jest ten sam. Liczy się nie kolejność ruchów, tylko wynik: piony f i g poszły, a na przekątnej króla nie ma nikogo.',
        },
        e8: {
          say: 'Teraz odwróć szachownicę, bo tam ta lekcja się opłaca. Masz białe, a czarne właśnie zagrały f6, a potem g5. Dokładnie ten sam błąd, tylko ruch później.',
        },
        e9: {
          say: 'Ukarz to.',
          instruction: 'Znajdź mata',
          hint: 'Hetman z d1 idzie po przekątnej na h5.',
        },
        e10: {
          say: 'To jest prawdziwa lekcja i mieści się w jednym zdaniu: nigdy nie pchaj razem pionów f i g przed roszadą. To one pilnują twojego króla i robią to we dwa albo wcale.',
        },
      },
      'mat-berger': {
        title: 'Mat szewski',
        summary:
          'Cztery ruchy i po partii. Zna się go głównie po to, żeby nigdy w niego nie wpaść.',
        opening: 'Atak Parhama',
        risk: 'Twój hetman wychodzi za wcześnie',
        theme: 'Mat na f7',
        caution:
          'Wyprowadzenie hetmana w drugim ruchu to błąd zasadniczy. Z kimś, kto zna obronę, tracisz tempa na jego odwrót i grasz gorszą pozycję.',
        e1: {
          say: 'Na samym początku partii jedno pole jest słabsze od wszystkich innych: f7. Zobacz, kto go broni. Nikt oprócz samego króla.',
        },
        e2: {
          say: 'Goniec wychodzi na c4. Stamtąd patrzy na f7 po przekątnej, przez całą szachownicę.',
          instruction: 'Zagraj gońcem na c4',
          hint: 'Goniec z f1 wychodzi po przekątnej: e2, d3, c4.',
        },
        e3: {
          say: 'Czarne rozwinęły skoczka, ale on nie broni f7. Teraz przenieś hetmana na h5: on też celuje w f7. Dwóch atakujących na jednego obrońcę.',
          instruction: 'Zagraj hetmanem na h5',
          hint: 'Hetman z d1 idzie po przekątnej na h5.',
        },
        e4: {
          say: 'Czarne wyprowadzają drugiego skoczka. Ruch wygląda naturalnie, rozwija figurę i atakuje twojego hetmana, a w następnym przegrywa partię.',
        },
        e5: {
          say: 'Twoja kolej. Hetman bije na f7, a goniec go broni.',
          instruction: 'Znajdź mata',
          hint: 'Hetman z h5 idzie zbić piona na f7.',
        },
        e6: {
          say: 'Szach-mat. Król nie może zbić hetmana, chroni go goniec z c4. Nie może też uciec: hetman odbiera mu e7 i d7, a jego własne figury stoją na d8 i f8.',
        },
        e7: {
          say: 'Pierwszy wariant i zarazem główna obrona. Zamiast skoczka czarne pchają piona na g6. Przegania hetmana i zamyka jego przekątną jednym ruchem. Mata już nie ma.',
        },
        e8: {
          say: 'Druga obrona, równie dobra: czarny hetman na e7. Broni f7 po raz drugi, a dwóch atakujących na dwóch obrońców nie osiąga zupełnie nic.',
        },
        e9: {
          say: 'Trzeci wariant, i ten karze. Jeśli czarne od razu wyprowadziły skoczka na f6, pod żadnym pozorem nie graj hetmanem na h5: ten skoczek kontroluje h5 i po prostu by go zbił.',
        },
        e10: {
          say: 'A oto, co cię czeka, gdy obrona się pojawi. Hetman musiał się cofnąć na f3, stracił dwa ruchy, czarne rozwinęły dwa skoczki i zagrały g6. Masz trzy tempa straty i hetmana, który zawadza twojemu skoczkowi.',
        },
        e11: {
          say: 'Zapamiętaj więc obie strony. Jeśli hetman celuje w twoje pole f7, odpowiedz g6 albo broń hetmanem na e7. I nie licz na tego mata: gdy tylko druga strona go zna, wyprowadzasz hetmana za wcześnie i całą partię z nim uciekasz.',
        },
      },
      'mat-shilling': {
        title: 'Pułapka za szylinga',
        summary:
          'Czarne oferują piona. Kto go zbije, dostaje mata w siedmiu ruchach, przez własne figury.',
        opening: 'Partia włoska',
        risk: 'Pion',
        theme: 'Mat zduszony',
        caution:
          'Ruch Sd4 jest obiektywnie wątpliwy. Jeśli białe zagrają Sxd4 zamiast bić na e5, masz piona mniej za nic.',
        e1: {
          say: 'Partia włoska, najczęściej grana ze wszystkich. Masz czarne. Tę pułapkę sprzedawano za szylinga w londyńskich kawiarniach szachowych: stawiało się tę monetę na partię i się ją wygrywało.',
        },
        e2: {
          say: 'Zagraj skoczkiem na d4. Wygląda, jakby się zgubił, i na tym polega przynęta: atakuje skoczka na f3 i zostawia twojego piona na e5 bez obrony.',
          instruction: 'Zagraj skoczkiem na d4',
          hint: 'Skoczek z c6 idzie literą L na d4.',
        },
        e3: {
          say: 'I białe biją piona. To naturalny ruch: pion jest za darmo, a biały skoczek i tak był atakowany. To także ruch, który przegrywa.',
        },
        e4: {
          say: 'Twój hetman wychodzi na g5. Atakuje jednocześnie skoczka na e5 i piona na g2, a białe nie obronią obu.',
          instruction: 'Zagraj hetmanem na g5',
          hint: 'Hetman z d8 schodzi po przekątnej: e7, f6, g5.',
        },
        e5: {
          say: 'Białe szukają komplikacji: ich skoczek bije na f7 i jednym ruchem atakuje hetmana i wieżę. Nie ratuj żadnego z nich.',
        },
        e6: {
          say: 'Zbij hetmanem piona na g2. Teraz grozi wieży na h1 i zadomowił się w białym obozie.',
          instruction: 'Zbij piona na g2',
          hint: 'Hetman z g5 idzie całą kolumną na g2.',
        },
        e7: {
          say: 'Białe stawiają wieżę na f1, gdzie broni jej król. Przyjrzyj się polu, które właśnie zajęły: f1. Ich król go potrzebował.',
        },
        e8: {
          say: 'Odbij piona na e4 z szachem. Hetman ląduje w kolumnie białego króla.',
          instruction: 'Zbij piona na e4',
          hint: 'Hetman z g2 bije po przekątnej: f3, e4.',
        },
        e9: {
          say: 'Białe zasłaniają się gońcem na e2. A ten goniec jest związany: stoi między twoim hetmanem a ich królem i do końca partii już się nie ruszy.',
        },
        e10: {
          say: 'Twój skoczek na d4, ten, którego wszyscy brali za błąd, skacze na f3.',
          instruction: 'Zagraj skoczkiem na f3',
          hint: 'Skoczek z d4 idzie literą L na f3.',
        },
        e11: {
          say: 'Szach-mat. Policz pola wokół białego króla: d1 jego hetman, d2 jego pion, e2 jego goniec, f1 jego wieża, f2 jego pion. Wszystkie zajęte przez swoich. I nikt nie może zbić twojego skoczka: goniec na e2 jest związany, a wieżę na f1 blokuje własny pion.',
        },
        e12: {
          say: 'To ten sam obraz co mat zduszony, widziany z drugiej strony: król zabity przez własnych obrońców, skoczkiem. Od teraz rozpoznasz go w obie strony.',
        },
        e13: {
          say: 'I wariant, który odrzuca pułapkę, wart poznania z drugiej strony: zbić skoczka zamiast piona. Białe wymieniają na d4, nie ma hetmana na g5, nie ma mata i to białe stoją lepiej.',
        },
        e14: {
          say: 'Dwie zasady na drogę. Gdy ktoś oferuje ci piona w otwarciu, zanim go zbijesz, zapytaj dlaczego. A gdy już siedzisz w pułapce, od razu oddaj materiał, goniec na f7 z szachem, zamiast ganiać hetmana przeciwnika.',
        },
      },
      'mat-legal': {
        title: 'Mat Légala',
        summary: 'Związana figura może się ruszyć. Kto o tym zapomni, przegrywa w siedmiu ruchach.',
        opening: 'Obrona Philidora',
        risk: 'Twój hetman',
        theme: 'Mat zduszony',
        caution:
          'Naprawdę oddajesz hetmana. Jeśli czarne odmówią i cofną gońca, poświęcenie poszło na marne: zanim zagrasz Sxe5, sprawdź, czy wszystkie figury do mata są na miejscu.',
        e1: {
          say: 'Czarny goniec na g4 celuje w twojego skoczka na f3, a za tym skoczkiem stoi hetman na d1. Skoczek jest więc związany: jeśli się ruszy, tracisz hetmana.',
        },
        e2: {
          say: 'Tyle że to związanie nie jest bezwzględne. Za skoczkiem nie stoi król, tylko hetman, więc skoczek ma pełne prawo odejść. Pytanie tylko, czy to jest warte dziewięciu punktów.',
        },
        e3: {
          say: 'Związany skoczek bije piona na e5. Jednocześnie atakuje skoczka na c6 i otwiera gońcowi przekątną na f7.',
          instruction: 'Zbij piona na e5 skoczkiem',
          hint: 'Skoczek z f3 skacze na piona na e5.',
        },
        e4: {
          say: 'Czarne zbiły hetmana. Dziewięć punktów więcej i partia przegrana w dwóch ruchach. Na tym polega cała pułapka: łakomy ruch jest tym przegrywającym.',
        },
        e5: {
          say: 'Goniec poświęca się na f7. Król nie może go zbić, twój skoczek na e5 broni tego pola.',
          instruction: 'Zbij piona na f7 gońcem',
          hint: 'Goniec z c4 zjada piona na f7.',
        },
        e6: {
          say: 'Czarny król miał tylko jeden legalny ruch. Idzie na e7, między własne figury, i tam jest zamknięty.',
        },
        e7: {
          say: 'Nadchodzi trzeci atakujący. Skoczek z c3 ląduje na d5 i nikt nie może go przegonić.',
          instruction: 'Zagraj skoczkiem na d5',
          hint: 'Skoczek z c3 idzie literą L na d5.',
        },
        e8: {
          say: 'Szach-mat gońcem i dwoma skoczkami przeciw hetmanowi. Czarnego króla dławią swoi: hetman zajmuje d8, goniec f8, a twoje trzy figury pilnują całej reszty.',
        },
        e9: {
          say: 'I wariant, który ratuje wszystko, jedyny: odbić skoczka zamiast bić hetmana. Czarne oddają figurę, zachowują króla i partia toczy się mniej więcej równo. Wystarczyło odmówić prezentu.',
        },
        e10: {
          say: 'Dwie rzeczy do zapamiętania. Gdy figura przeciwnika jest związana z czymś innym niż król, może się ruszyć: zawsze sprawdź, czym grozi, odchodząc. A gdy ktoś oferuje ci hetmana w otwarciu, zanim go zbijesz, policz figury patrzące na twojego króla.',
        },
      },
    },
    pieges: {
      title: 'Zastawianie i unikanie pułapek',
      description:
        'Czternaście pułapek w otwarciu, poznanych z obu stron: zastawiasz ją aż do wygranej, a potem widzisz, jak nadchodzi, i jej unikasz. Każda żyje w otwarciu, które naprawdę się gra, a każdy opis mówi, ile kosztuje, gdy nikt się nie złapie.',
      'piege-fegatello': {
        title: 'Fegatello',
        summary:
          'Dwie figury na f7, oddany skoczek i czarny król na otwartym polu w siódmym ruchu. A potem jedyny ruch, który to wszystko obala.',
        opening: 'Partia włoska, obrona dwóch skoczków',
        risk: 'Skoczek',
        theme: 'Wyciągnięty król',
        caution:
          'Oddajesz figurę za atak, a nie za materiał. Jeśli czarne znają obronę Sa5, masz po prostu figurę mniej i nic w zamian.',
        e1: {
          say: 'Fegatello, po włosku „smażona wątróbka”. Białe oddają skoczka na f7, żeby wyciągnąć czarnego króla. Zaczynamy od jej zastawienia.',
        },
        e2: {
          say: 'Pion królewski, jak zwykle.',
          instruction: 'Zagraj e4',
        },
        e3: {
          say: 'Skoczek na f3, atakuje e5.',
          instruction: 'Zagraj skoczkiem na f3',
        },
        e4: {
          say: 'I goniec na c4. Przyjrzyj się jego przekątnej: kończy się na f7.',
          instruction: 'Zagraj gońcem na c4',
        },
        e5: {
          say: 'Czarne rozwijają skoczka i nie zważają na f7. Da się tak grać, ale trzeba wiedzieć, co będzie dalej.',
        },
        e6: {
          say: 'Skoczek na g5. Teraz dwie figury atakują f7, a broni go tylko król.',
          instruction: 'Zagraj skoczkiem na g5',
        },
        e7: {
          say: 'Czarne kontratakują w centrum. Zbij piona.',
          instruction: 'Zbij na d5 pionem e',
        },
        e8: {
          say: 'I jest błąd. Odbicie na d5 skoczkiem zostawia f7 bez dostatecznej obrony. Cała pułapka opiera się na tym jednym ruchu.',
        },
        e9: {
          say: 'Skoczek bije f7. Oddajesz figurę i wiesz dlaczego.',
          instruction: 'Zbij na f7 skoczkiem',
        },
        e10: {
          say: 'Hetman na f3. Szach, a jednocześnie atakuje związanego skoczka na d5.',
          instruction: 'Zagraj hetmanem na f3',
        },
        e11: {
          say: 'Czarny król stoi w ósmym ruchu na środku szachownicy, skoczek na d5 jest atakowany dwa razy, a białe mają jeszcze wszystkie figury do rozwinięcia. To z nawiązką warte figury.',
        },
        e12: {
          say: 'Teraz zamieniamy strony. Grasz czarnymi i masz tego wszystkiego uniknąć.',
        },
        e13: {
          say: 'Odpowiedz w centrum.',
          instruction: 'Zagraj e5',
        },
        e14: {
          say: 'Broń swojego piona.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e15: {
          say: 'Rozwiń skoczka królewskiego.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e16: {
          say: 'Skoczek trafia na g5. Jedyna odpowiedź to uderzenie w centrum.',
          instruction: 'Zagraj d5',
          hint: 'Pion z d7 idzie o dwa pola: po drodze atakuje gońca na c4.',
        },
        e17: {
          say: 'A oto ruch, który obala całą pułapkę: skoczek na a5. Atakuje gońca na c4, zamiast odbijać na d5.',
          instruction: 'Zagraj skoczkiem z c6 na a5',
          hint: 'Nie odbijaj piona: właśnie na to czekają białe. Zajmij się gońcem.',
        },
        e18: {
          say: 'Goniec musi uciekać, f7 atakuje już tylko jedna figura, a czarne w najgorszym razie oddadzą piona na d5. Jeden ruch i Fegatello przestaje istnieć.',
        },
      },
      'piege-elephant': {
        title: 'Pułapka słonia',
        summary:
          'Pion, który jakby sam spadał, i hetman oddany, by zyskać figurę. Najbardziej opłacalna pułapka w gambicie hetmańskim.',
        opening: 'Nieprzyjęty gambit hetmański',
        risk: 'Nic',
        theme: 'Przeciążony obrońca',
        caution:
          'Niczego nie prowokujesz: czekasz na bicie na d5, do którego białe nie mają powodu. Z tej pułapki się korzysta, a nie ją zastawia.',
        e1: {
          say: 'W tę częściej się wpada, niż się ją zastawia. Grasz czarnymi i pozwolisz białym zbić piona, którego zbić nie mogą.',
        },
        e2: {
          say: 'Odpowiedz symetrycznie.',
          instruction: 'Zagraj d5',
        },
        e3: {
          say: 'Gambit hetmański. Wesprzyj swojego piona na d5 pionem e.',
          instruction: 'Zagraj e6',
        },
        e4: {
          say: 'Rozwiń skoczka królewskiego.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e5: {
          say: 'Goniec wiąże twojego skoczka na f6 z hetmanem. To w to związanie białe uwierzą.',
        },
        e6: {
          say: 'Skoczek z b8 na d7. Dodaje obrońcę polu f6 i zastawia pułapkę.',
          instruction: 'Zagraj skoczkiem z b8 na d7',
          hint: 'Skoczek z b8 idzie na d7, nigdzie indziej.',
        },
        e7: {
          say: 'Odbij pionem e.',
          instruction: 'Zbij na d5 pionem z e6',
        },
        e8: {
          say: 'Proszę. Białe biją na d5, bo twój skoczek na f6 jest związany. Tyle że nie jest naprawdę: to, co stoi za nim, jest warte mniej niż to, co zaraz zyskasz.',
        },
        e9: {
          say: 'Zbij skoczka swoim skoczkiem z f6. Tak, tracisz hetmana.',
          instruction: 'Zbij na d5 skoczkiem z f6',
          hint: 'Związany skoczek i tak się rusza. Zrób to.',
        },
        e10: {
          say: 'A teraz ruch, o który chodzi w całej pułapce: goniec na b4, szach.',
          instruction: 'Zagraj gońcem z f8 na b4',
        },
        e11: {
          say: 'Białe muszą zasłonić się hetmanem. Zbij go.',
          instruction: 'Zbij hetmana na d2',
        },
        e12: {
          say: 'I odzyskujesz gońca, który rozsiadł się na twoim polu d8.',
          instruction: 'Zbij na d8 królem',
        },
        e13: {
          say: 'Policz: oddajesz hetmana i gońca, odzyskujesz hetmana, skoczka i gońca. Figura więcej i partia wygrana. Zapamiętaj ogólną lekcję: związanie z hetmanem nie zakazuje ruchu, tylko wymaga obliczeń.',
        },
      },
      'piege-kieninger': {
        title: 'Pułapka Kieningera',
        summary:
          'Zduszony mat w ósmym ruchu, w środku otwarcia, bo pion zbity na skrzydle otwiera kolumnę, na którą nikt nie patrzył.',
        opening: 'Gambit budapeszteński',
        risk: 'Pion',
        theme: 'Mat zduszony',
        caution:
          'Gambit budapeszteński oddaje piona w drugim ruchu i nie zawsze go odzyskuje. Przeciw poprawnej obronie grasz nieco gorszą pozycję.',
        e1: {
          say: 'Gambit budapeszteński i najpiękniejszy mat w otwarciu, jaki istnieje. Grasz czarnymi.',
        },
        e2: {
          say: 'Najpierw skoczek na f6.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e3: {
          say: 'A teraz gambit: e5. Oferujesz piona, by uaktywnić figury.',
          instruction: 'Zagraj e5',
        },
        e4: {
          say: 'Skoczek na g4. Wraca po piona na e5.',
          instruction: 'Zagraj skoczkiem z f6 na g4',
        },
        e5: {
          say: 'Białe bronią piona. Sprowadź drugiego atakującego.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e6: {
          say: 'Goniec na b4, szach. To nie jest pusty ruch: zmusi białe do zasłonięcia się skoczkiem z b1.',
          instruction: 'Zagraj gońcem na b4',
        },
        e7: {
          say: 'Hetman na e7. Zajmuje kolumnę e. Zapamiętaj tę kolumnę, cały mat jest właśnie tam.',
          instruction: 'Zagraj hetmanem na e7',
        },
        e8: {
          say: 'Białe atakują gońca ruchem a3. Naturalny ruch i zarazem błąd: zajmują się skrzydłem, a ich król wciąż stoi w centrum.',
        },
        e9: {
          say: 'Nie zważaj na gońca. Odbij piona na e5 skoczkiem z g4.',
          instruction: 'Zbij na e5 skoczkiem z g4',
          hint: 'Bije skoczek z g4, a nie ten z c6.',
        },
        e10: {
          say: 'Białe biją gońca. Teraz: skoczek na d3. Szach-mat.',
          instruction: 'Zagraj skoczkiem z e5 na d3',
          hint: 'Skoczek z e5 skacze na d3. Zanim zwątpisz, spójrz na kolumnę e.',
        },
        e11: {
          say: 'Mat zduszony. Król nie ma pola: otaczają go jego hetman, goniec i skoczek. A pion na e2 nie może zbić skoczka, bo schodząc z e2, otworzyłby kolumnę dla twojego hetmana na e7.',
        },
      },
      'piege-lasker': {
        title: 'Pułapka Laskera',
        summary:
          'Jedyna pułapka w otwarciu, w której promocja na hetmana przegrywa, a na skoczka wygrywa. Słaba promocja w siódmym ruchu.',
        opening: 'Nieprzyjęty gambit hetmański, kontrgambit Albina',
        risk: 'Pion',
        theme: 'Słaba promocja',
        caution:
          'Kontrgambit Albina to gambit: oddajesz piona bez żadnej gwarancji. Pułapka działa tylko wtedy, gdy białe zagrają naturalne Gd2 w piątym ruchu.',
        e1: {
          say: 'Kontrgambit Albina. Grasz czarnymi i na koniec wypromujesz piona na skoczka, a nie na hetmana.',
        },
        e2: {
          say: 'Odpowiedz d5.',
          instruction: 'Zagraj d5',
        },
        e3: {
          say: 'I Albin: e5.',
          instruction: 'Zagraj e5',
        },
        e4: {
          say: 'Pchnij piona d na d4. Bardzo trudno będzie go stamtąd usunąć.',
          instruction: 'Zagraj d4',
        },
        e5: {
          say: 'Białe grają e3, żeby pozbyć się piona na d4. To błąd w tej pułapce: ruch otwiera przekątną do ich króla.',
        },
        e6: {
          say: 'Goniec na b4, szach.',
          instruction: 'Zagraj gońcem na b4',
        },
        e7: {
          say: 'Zbij na e3 pionem z d4.',
          instruction: 'Zbij na e3',
        },
        e8: {
          say: 'Białe biją gońca i myślą, że stoją dobrze. Tymczasem twój pion na e3 jest dwa pola od promocji, a f2 trzyma tylko król.',
        },
        e9: {
          say: 'Zbij na f2, szach.',
          instruction: 'Zbij na f2 pionem z e3',
        },
        e10: {
          say: 'A teraz ruch, o którym jest ta lekcja: zbij skoczka na g1 i promuj na **skoczka**. Z szachem.',
          instruction: 'Zbij na g1 i promuj na skoczka',
          hint: 'Na polu g1 stoi biały skoczek. Przy promocji wybierz skoczka, a nie hetmana.',
        },
        e11: {
          say: 'Wieża odbija. Goniec na g4, szach, i biały hetman jest stracony.',
          instruction: 'Zagraj gońcem na g4',
        },
        e12: {
          say: 'Król jest szachowany po przekątnej i cokolwiek zrobi, goniec zbije hetmana na d1. Promocja na hetmana też dałaby szacha, ale białe by go zbiły i nic by nie zostało. To jedyna słaba promocja w otwarciu, którą trzeba znać.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Arka Noego',
        summary:
          'Trzy czarne piony idą naprzód i biały goniec zostaje bez ani jednego pola. Najstarsza pułapka w partii hiszpańskiej.',
        opening: 'Partia hiszpańska',
        risk: 'Nic',
        theme: 'Złapana figura',
        caution:
          'Biały goniec musi cofnąć się na b3, a twoje piony a i b muszą iść bez kontrgry. Nie z każdym się to udaje.',
        e1: {
          say: 'Partia hiszpańska. Grasz czarnymi i zamkniesz białego gońca pionami. Nazywa się to arką Noego, bo pułapka jest stara jak potop.',
        },
        e2: {
          say: 'Odpowiedz e5.',
          instruction: 'Zagraj e5',
        },
        e3: {
          say: 'Broń swojego piona.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e4: {
          say: 'Goniec na b5 atakuje obrońcę e5. Przegoń go ruchem a6.',
          instruction: 'Zagraj a6',
        },
        e5: {
          say: 'Wesprzyj piona na e5 po raz drugi.',
          instruction: 'Zagraj d6',
        },
        e6: {
          say: 'Białe otwierają centrum. Odpowiedz b5: gońcowi już brakuje pól.',
          instruction: 'Zagraj b5',
        },
        e7: {
          say: 'Goniec chowa się na b3. Spójrz na jego pola ucieczki: a2 i c2 zajmują jego własne piony, a4 i c4 obejmą twoje. Nic mu nie zostaje.',
        },
        e8: {
          say: 'Wymień w centrum: skoczek bije d4.',
          instruction: 'Zbij na d4 skoczkiem',
        },
        e9: {
          say: 'Odbij pionem.',
          instruction: 'Zbij na d4 pionem z e5',
        },
        e10: {
          say: 'I jest błąd: hetman odbija na d4, zamiast zadbać o gońca. Teraz go gonisz, a każdy taki ruch pcha twoje piony w stronę gońca.',
        },
        e11: {
          say: 'Pion na c5: atakuje hetmana.',
          instruction: 'Zagraj c5',
        },
        e12: {
          say: 'Goniec na e6: znów go przeganiasz i przy okazji się rozwijasz.',
          instruction: 'Zagraj gońcem na e6',
        },
        e13: {
          say: 'Zasłoń się gońcem przed szachem.',
          instruction: 'Zagraj gońcem na d7',
        },
        e14: {
          say: 'I ostatni pion: c4. Goniec na b3 wpadł w sieć.',
          instruction: 'Zagraj c4',
        },
        e15: {
          say: 'Goniec nie ma pola: jego własne piony blokują a2 i c2, twoje trzymają a4 i c4. W następnym ruchu padnie. Zapamiętaj mechanizm, a nie kolejność ruchów: piony potrafią złapać figurę, a goniec cofający się na skrzydło często jest już stracony.',
        },
      },
      'piege-englund': {
        title: 'Pułapka Englunda',
        summary:
          'Oddajesz piona w pierwszym ruchu, a jeśli białe naturalnie rozwiną gońca, dostają mata w ósmym.',
        opening: 'Gambit Englunda',
        risk: 'Pion',
        theme: 'Mat na ostatniej linii',
        caution:
          'Ta pułapka od razu kosztuje piona, a dobry gracz go nie odda. Jeśli w szóstym ruchu padnie Sc3, masz gorszą pozycję i nic w zamian. Zostaw ją na szybkie partie.',
        e1: {
          say: 'Białe zaczynają d4. Gambit Englunda od razu oferuje piona i zastawia pułapkę, która kończy się matem.',
        },
        e2: {
          say: 'Pchnij e5. Białe go zbiją i właśnie o to nam chodzi.',
          instruction: 'Zagraj e5',
        },
        e3: {
          say: 'Piona nie ma. Nie odzyskujemy go: atakujemy. Skoczek na c6, przeciw pionowi na e5.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e4: {
          say: 'Białe bronią skoczkiem na f3. Dodaj kolejnego atakującego: hetman na e7.',
          instruction: 'Zagraj hetmanem na e7',
        },
        e5: {
          say: 'Bronią znowu, gońcem na f4. Teraz hetman uderza na b4: szach, a przy tym trafia gońca na f4 i piona na b2.',
          instruction: 'Zagraj hetmanem na b4, z szachem',
        },
        e6: {
          say: 'Białe zasłaniają się gońcem na d2. Zbij piona na b2: twój hetman wchodzi do ich obozu.',
          instruction: 'Zbij na b2 hetmanem',
        },
        e7: {
          say: 'Oto błąd. Goniec idzie na c3, żeby zaatakować hetmana i zamknąć kolumnę. Wygląda mocno. Przegrywa.',
        },
        e8: {
          say: 'Goniec na b4. Wiążesz gońca na c3 z królem: nie może się ruszyć, a twój hetman jest bezpieczny.',
          instruction: 'Zagraj gońcem na b4',
          hint: 'Goniec z f8 wychodzi na b4, na przekątną prowadzącą do białego króla na e1.',
        },
        e9: {
          say: 'Białe bronią gońca hetmanem. Zbij go mimo to.',
          instruction: 'Zbij na c3 gońcem',
        },
        e10: {
          say: 'Odbijają hetmanem i pole c1 zostaje puste. Hetman na c1: szach-mat.',
          instruction: 'Zagraj hetmanem na c1',
          hint: 'Pierwszy rząd białych blokuje ich własny skoczek na b1. Wieża z a1 nie może przyjść z pomocą.',
        },
        e11: {
          say: 'Zobacz, dlaczego to mat: skoczek na b1 nigdy się nie ruszył i nie wpuszcza własnej wieży z a1 na c1. Król nie ma ani ucieczki, ani obrońcy. Mat na ostatniej linii w ośmiu ruchach.',
        },
        e12: {
          say: 'Teraz grasz białymi, a czarny hetman stoi na b2. Goniec na c3 przegrywa. Jest ruch, który trzyma.',
        },
        e13: {
          say: 'Skoczek na c3. Zamyka przekątną tak samo jak goniec, ale nie da się go związać z królem w równie zabójczy sposób.',
          instruction: 'Zagraj skoczkiem na c3',
          hint: 'Na c3 musi trafić lekka figura. Nie ta, o której myślisz.',
        },
        e14: {
          say: 'Goniec i tak idzie na b4, ale związanie nie jest już zabójcze: wieża na a1 pilnuje pierwszego rzędu, a hetman nie jest zamknięty. Zostajesz z pionem więcej. Ogólna lekcja: gdy ktoś bardzo wcześnie oferuje piona, groźny nie jest pion, tylko figura, którą zachęca się ciebie ruszyć.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Wędka',
        summary:
          'Podstawiasz skoczka na g4 jako przynętę, dokładasz piona na h5, a kto się złapie, dostaje mata w kolumnie h.',
        opening: 'Partia hiszpańska',
        risk: 'Skoczek',
        theme: 'Otwarta kolumna na króla po roszadzie',
        caution:
          'Jeśli białe nie zbiją skoczka, masz wiszącego skoczka i wysunięty pion h za nic. Pułapka działa tylko na kogoś, kto bije odruchowo.',
        e1: {
          say: 'Wędka: skoczek zaparkowany na g4 to przynęta, a pion na h5 to żyłka. Kto się złapie, otwiera kolumnę h na własnego króla.',
        },
        e2: {
          say: 'Zaczynamy od zupełnie zwykłej partii hiszpańskiej. Odpowiedz w centrum.',
          instruction: 'Zagraj e5',
        },
        e3: {
          say: 'Broń piona skoczkiem.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e4: {
          say: 'Goniec idzie na b5. Rozwiń skoczka królewskiego.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e5: {
          say: 'Białe robią roszadę. Teraz przynęta: skoczek na g4. Prawie niczym nie grozi i można go zaatakować.',
          instruction: 'Zagraj skoczkiem na g4',
        },
        e6: {
          say: 'Pion na h3 atakuje twojego skoczka. Normalnie by się go cofnęło. Ty go tam zostawisz.',
        },
        e7: {
          say: 'Pchnij h5. Raz bronisz skoczka, a przede wszystkim przygotowujesz otwarcie kolumny h.',
          instruction: 'Zagraj h5',
          hint: 'Pion z h7 idzie o dwa pola. Skoczek zostaje tam, gdzie jest.',
        },
        e8: {
          say: 'Skoczek zbity. Odbij pionem h: kolumna h się otwiera, a twoja wieża na h8 już patrzy na białego króla.',
          instruction: 'Zbij na g4 pionem h',
        },
        e9: {
          say: 'Biały skoczek cofa się na e1, żeby pilnować h4. Mimo to przenieś hetmana na h4.',
          instruction: 'Zagraj hetmanem na h4',
        },
        e10: {
          say: 'Białe grają f3, żeby przegonić piona. Pchnij go na g3: atakuje h2, pole, którego chce twój hetman.',
          instruction: 'Zagraj g3',
          hint: 'Pion z g4 idzie o jedno pole. Niczego nie bije: broni.',
        },
        e11: {
          say: 'Hetman na h2. Pion na g3 go broni, król nie może bić i nie ma pola. Mat.',
          instruction: 'Zagraj hetmanem na h2',
        },
        e12: {
          say: 'Ten mechanizm sięga daleko poza tę pułapkę: pion broniący pola, na którym ląduje hetman, zamienia zwykłego szacha w mata. Tutaj to pion na g3, a wziął się ze skoczka oddanego trzy ruchy wcześniej.',
        },
        e13: {
          say: 'Grasz białymi. Skoczek na g4 jest atakowany, a broni go h5. Zbicie go otwiera twoją własną kolumnę h. Nie bij.',
        },
        e14: {
          say: 'Zagraj d4, w centrum. Nie zważasz na przynętę i otwierasz pozycję: to zawsze dobra odpowiedź na przedwczesny atak na skrzydle.',
          instruction: 'Zagraj d4',
          hint: 'Na atak na skrzydle odpowiedz ruchem w centrum.',
        },
        e15: {
          say: 'Skoczek idzie na łowy na f2, ale to tylko pion, a twoja pozycja jest zdrowa. Zapamiętaj zasadę: na atak na skrzydle odpowiada się w centrum. Działa w obie strony.',
        },
      },
      'piege-damiano': {
        title: 'Obrona Damiano',
        summary:
          'Czarne bronią piona ruchem f6. Oddajesz skoczka i cztery ruchy później dostajesz wieżę.',
        opening: 'Partia otwarta',
        risk: 'Nic',
        theme: 'Król bez pola ucieczki',
        caution:
          'To nie jest pułapka, którą się zastawia: to kara, którą trzeba umieć wymierzyć, gdy nadarzy się okazja. f6 to zły ruch, nie przynęta.',
        e1: {
          say: 'Obrona Damiano to nie obrona, tylko błąd. Ale poniżej 1000 jest tak częsta, że trzeba umieć ją ukarać.',
        },
        e2: {
          say: 'Pion królewski.',
          instruction: 'Zagraj e4',
        },
        e3: {
          say: 'Skoczek na f3, atakuje e5.',
          instruction: 'Zagraj skoczkiem na f3',
        },
        e4: {
          say: 'I jest f6. Czarne bronią piona jedynym ruchem, który odbiera f6 własnemu królowi i otwiera twojemu hetmanowi przekątną na e8.',
        },
        e5: {
          say: 'Zbij na e5 skoczkiem. Oddajesz go i wiesz dlaczego.',
          instruction: 'Zbij na e5 skoczkiem',
          hint: 'Skoczek z f3 bije piona na e5. Tak, zaraz zostanie zbity.',
        },
        e6: {
          say: 'Czarne odbiły. Hetman na h5, szach. Król nie ma pola: f6 zajmuje jego własny pion.',
          instruction: 'Zagraj hetmanem na h5, z szachem',
        },
        e7: {
          say: 'Czarne zasłaniają się g6. Zbij piona na e5 z szachem i spójrz na przekątną: twój hetman celuje teraz w wieżę na h8.',
          instruction: 'Zbij na e5 hetmanem',
        },
        e8: {
          say: 'Czarne zasłaniają się hetmanem. Zbij wieżę.',
          instruction: 'Zbij na h8 hetmanem',
          hint: 'Hetman z e5 idzie przez f6 i g7 na h8.',
        },
        e9: {
          say: 'Policz: za skoczka masz dwa piony i wieżę. To wyraźny zysk, a pozycja czarnych jest w ruinie.',
        },
        e10: {
          say: 'Teraz grasz czarnymi, a skoczek właśnie zbił na e5. Odbicie pionem przegrywa. Jest ruch, który trzyma.',
        },
        e11: {
          say: 'Hetman na e7. Nie odbijasz: atakujesz skoczka, wiążąc go z pionem na e4, i nie odsłaniasz króla.',
          instruction: 'Zagraj hetmanem na e7',
          hint: 'Nie bij skoczka. Zaatakuj go.',
        },
        e12: {
          say: 'Skoczek musi odejść, a potem zyskujesz piona na e4. Wciąż stoisz trochę gorzej, ale żyjesz. Lekcja: gdy ktoś podaje ci figurę blisko twojego króla, najpierw policz, co będzie, jeśli jej nie weźmiesz.',
        },
      },
      'piege-petroff': {
        title: 'Pułapka w obronie rosyjskiej',
        summary:
          'Czarne kopiują twoje ruchy o jeden raz za dużo. Szach z odsłony i ich hetman pada.',
        opening: 'Obrona rosyjska',
        risk: 'Nic',
        theme: 'Szach z odsłony',
        caution:
          'Czarne mają prostą, znaną obronę. Nie licz na to z kimś, kto naprawdę gra obronę rosyjską: to pułapka na naśladowanie, nie na teorię.',
        e1: {
          say: 'Obrona rosyjska: na skoczka czarne odpowiadają skoczkiem. Pomysł jest zdrowy, ale skopiowanie o jeden ruch za dużo kosztuje hetmana.',
        },
        e2: {
          say: 'Pion królewski.',
          instruction: 'Zagraj e4',
        },
        e3: {
          say: 'Skoczek na f3. Odpowiedź to skoczek na f6: czarne nie bronią swojego piona, tylko atakują twojego.',
          instruction: 'Zagraj skoczkiem na f3',
        },
        e4: {
          say: 'Zbij na e5. Czarne będzie kusiło, żeby odbić symetrycznie.',
          instruction: 'Zbij na e5 skoczkiem',
        },
        e5: {
          say: 'I zbiły na e4. To klasyczny błąd: oba skoczki są w centrum, ale teraz twój ruch.',
        },
        e6: {
          say: 'Hetman na e2. Staje w kolumnie czarnego króla, z twoim własnym skoczkiem pośrodku, i dokładnie o to ci chodzi.',
          instruction: 'Zagraj hetmanem na e2',
          hint: 'Ustaw hetmana w jednej linii z czarnym królem, w kolumnie e.',
        },
        e7: {
          say: 'Czarny skoczek cofa się na f6. Teraz między twoim hetmanem a czarnym królem stoi tylko twój skoczek na e5. Jeśli się ruszy, będzie szach.',
        },
        e8: {
          say: 'Skoczek na c6. Szach z odsłony, a skoczek od razu atakuje czarnego hetmana.',
          instruction: 'Zagraj skoczkiem na c6',
          hint: 'Skoczek z e5 odchodzi, atakując hetmana na d8, i odsłania szacha twojego hetmana.',
        },
        e9: {
          say: 'Czarne muszą odpowiedzieć na szacha. Hetman nadal wisi.',
          instruction: 'Zbij hetmana na d8',
        },
        e10: {
          say: 'Hetman za skoczka. Mechanizm do zapamiętania: figura, która odchodzi z szachem z odsłony, może iść wszędzie, nawet na bronione pole.',
        },
        e11: {
          say: 'Grasz czarnymi. Twój skoczek stoi na e4, biały hetman na e2, a za skoczkiem jest twój król. Cofnięcie skoczka traci hetmana.',
        },
        e12: {
          say: 'Hetman na e7. Stawiasz hetmana przed królem: jeśli teraz biały skoczek odejdzie, nie ma odsłony na króla, tylko wymiana hetmanów.',
          instruction: 'Zagraj hetmanem na e7',
          hint: 'Nie ruszaj skoczka. Osłoń kolumnę e inaczej.',
        },
        e13: {
          say: 'Białe muszą się cofnąć, odzyskujesz piona i partia jest równa. Zapamiętaj: gdy twoją figurę wiąże daleki hetman, odpowiedzią często jest wstawienie własnego hetmana, a nie ucieczka.',
        },
      },
      'piege-mortimer': {
        title: 'Pułapka Mortimera',
        summary:
          'Celowo cofasz rozwiniętego skoczka, żeby zaoferować piona. Kto go zbije, traci figurę.',
        opening: 'Partia hiszpańska',
        risk: 'Pion i tempo',
        theme: 'Podwójny atak z szachem',
        caution:
          'Cofnięcie skoczka na e7 to obiektywnie zły ruch: tracisz tempo i blokujesz własnego gońca. Jeśli białe odmówią, po prostu stoisz gorzej.',
        e1: {
          say: 'Pułapka Mortimera wymaga brzydkiego ruchu: cofasz rozwiniętego skoczka, by zaoferować piona, którego nie wolno zbić.',
        },
        e2: {
          say: 'Zwykła partia hiszpańska. Odpowiedz w centrum.',
          instruction: 'Zagraj e5',
        },
        e3: {
          say: 'Broń swojego piona.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e4: {
          say: 'Goniec na b5. Rozwiń skoczka królewskiego.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e5: {
          say: 'Białe spokojnie grają d3. Przyjrzyj się: pole d2 jest teraz puste, a przekątna a5-e1 biegnie aż do ich króla. Cała pułapka jest właśnie tam.',
        },
        e6: {
          say: 'Cofnij skoczka z c6 na e7. Oddajesz piona na e5. To celowe.',
          instruction: 'Zagraj skoczkiem z c6 na e7',
          hint: 'Cofa się skoczek z c6, a nie ten z f6.',
        },
        e7: {
          say: 'Pion zbity. Zagraj c6: atakujesz białego gońca, a przede wszystkim otwierasz hetmanowi pole a5.',
          instruction: 'Zagraj c6',
          hint: 'Pion z c7 idzie o jedno pole i atakuje gońca na b5.',
        },
        e8: {
          say: 'Goniec cofa się na c4 i b5 jest wolne. Hetman na a5: szach, a przy tym patrzy wzdłuż piątego rzędu na skoczka na e5.',
          instruction: 'Zagraj hetmanem na a5, z szachem',
        },
        e9: {
          say: 'Białe zasłaniają się skoczkiem na c3. Zbij skoczka na e5.',
          instruction: 'Zbij na e5 hetmanem',
        },
        e10: {
          say: 'Figura za piona. Wszystko umożliwił ruch d3: bez niego a5 nie byłoby szachem, a pułapka by nie istniała.',
        },
        e11: {
          say: 'Grasz białymi. Czarny skoczek właśnie cofnął się na e7, a pion na e5 jest za darmo. Nie bij go.',
        },
        e12: {
          say: 'Zrób roszadę. Nie zważasz na zatrutego piona i chowasz króla: to, co czarne ci właśnie dały, to tempo, a nie pion.',
          instruction: 'Zrób krótką roszadę',
          hint: 'Pion na e5 to przynęta. Zagraj najzdrowszy ruch w tej pozycji.',
        },
        e13: {
          say: 'Twój król jest bezpieczny, czarny skoczek stracił dwa ruchy, a pion na e5 padnie później na dobrych warunkach. Zasada: pion zaoferowany ruchem, który wygląda na zły, jest prawie zawsze zatruty.',
        },
      },
      'piege-siberien': {
        title: 'Pułapka syberyjska',
        summary:
          'W gambicie Smitha-Morry twój hetman i skoczek spotykają się na h2. Mat pada w dziesiątym ruchu.',
        opening: 'Obrona sycylijska, gambit Smitha-Morry',
        risk: 'Nic: masz już piona więcej',
        theme: 'Mat wspartym hetmanem',
        caution:
          'Pułapka działa tylko wtedy, gdy białe w dziewiątym ruchu zagrają h3. Kto zna gambit Smitha-Morry, gra g3 i nic nie zyskujesz, ale zachowujesz piona.',
        e1: {
          say: 'Gambit Smitha-Morry: białe oddają piona za rozwój. Pułapka syberyjska to kara za granie go bez znajomości rzeczy.',
        },
        e2: {
          say: 'Obrona sycylijska.',
          instruction: 'Zagraj c5',
        },
        e3: {
          say: 'Białe grają d4. Bij.',
          instruction: 'Zbij na d4 pionem c',
        },
        e4: {
          say: 'I jest gambit: c3, oferta drugiego piona za otwarte linie. Przyjmujemy.',
        },
        e5: {
          say: 'Zbij na c3.',
          instruction: 'Zbij na c3 pionem d',
        },
        e6: {
          say: 'Białe odbijają skoczkiem. Rozwiń swojego.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e7: {
          say: 'Zagraj e6. Solidnie, i uwalnia gońca królewskiego.',
          instruction: 'Zagraj e6',
        },
        e8: {
          say: 'Biały goniec trafia na c4. Hetman na c7: staje na przekątnej biegnącej prosto do h2, za ich przyszłą roszadę.',
          instruction: 'Zagraj hetmanem na c7',
          hint: 'Hetman wychodzi na c7, na przekątną c7-h2.',
        },
        e9: {
          say: 'Białe robią roszadę. Rozwiń skoczka królewskiego.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e10: {
          say: 'Białe grają hetmanem na e2. Teraz przynęta: skoczek na g4. Broni pola h2, na które chce wejść twój hetman.',
          instruction: 'Zagraj skoczkiem na g4',
          hint: 'Skoczek z f6 skacze na g4. Zobacz, jakiego pola tam broni.',
        },
        e11: {
          say: 'Białe grają h3, żeby go przegonić. To błąd: pion nie zasłania już h2 i hetman musi tam tylko wylądować, o ile zyskasz tempo.',
        },
        e12: {
          say: 'Skoczek na d4. Nie cofasz się: atakujesz białego hetmana i zyskujesz dokładnie to tempo, którego potrzebujesz.',
          instruction: 'Zagraj skoczkiem z c6 na d4',
          hint: 'Skoczek z c6 skacze na d4 i atakuje hetmana na e2.',
        },
        e13: {
          say: 'Skoczek zbity. Hetman na h2: broni go skoczek z g4, król nie może bić. Mat.',
          instruction: 'Zagraj hetmanem na h2',
        },
        e14: {
          say: 'Wystarczą dwie figury, jeśli jedna broni pola, na którym ląduje druga. To najbardziej opłacalny schemat w szachach i zobaczysz go wszędzie.',
        },
        e15: {
          say: 'Grasz białymi. Czarny skoczek właśnie stanął na g4, a czarny hetman patrzy na h2. h3 przegrywa od razu.',
        },
        e16: {
          say: 'Zagraj g3. Pion wchodzi na przekątną c7-h2: hetman nie ma już drogi, a pułapka przestaje istnieć.',
          instruction: 'Zagraj g3',
          hint: 'Nie przeganiaj skoczka. Przetnij przekątną hetmana.',
        },
        e17: {
          say: 'Groźba nie żyje i możesz grać swój gambit dalej. Zapamiętaj ogólną odpowiedź: przeciw baterii hetmana i figury lepiej zamknąć linię, niż przeganiać figurę.',
        },
      },
      'piege-francaise-avance': {
        title: 'Pułapka francuska',
        summary:
          'Atakujesz piona na d4 trzy razy. Jeśli białe rozwiną gońca na d3, łańcuch się sypie i zyskujesz piona.',
        opening: 'Obrona francuska, wariant zamknięty',
        risk: 'Nic',
        theme: 'Przeciążony obrońca',
        caution:
          'Ta pułapka zyskuje piona, nie figurę. Za to zdarza się bez przerwy, a przegrywający ruch Gd3 jest zupełnie naturalny.',
        e1: {
          say: 'Wariant zamknięty obrony francuskiej. Białe blokują centrum i cała partia kręci się wokół jednego piona: tego na d4.',
        },
        e2: {
          say: 'Obrona francuska zaczyna się od e6.',
          instruction: 'Zagraj e6',
        },
        e3: {
          say: 'I d5, by podważyć centrum.',
          instruction: 'Zagraj d5',
        },
        e4: {
          say: 'Białe grają e5 i zamykają centrum. Ich piona na e5 broni d4, a d4 to prawdziwy cel całego wariantu.',
        },
        e5: {
          say: 'Zaatakuj podstawę: c5.',
          instruction: 'Zagraj c5',
        },
        e6: {
          say: 'Białe bronią c3. Dodaj atakującego: skoczek na c6.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e7: {
          say: 'I trzeci: hetman na b6. Pion na d4 jest atakowany trzy razy, a broniony dwa.',
          instruction: 'Zagraj hetmanem na b6',
          hint: 'Hetman wychodzi na b6, na przekątną celującą w d4 i f2.',
        },
        e8: {
          say: 'Oto błąd: goniec na d3. Wygląda jak rozwój, ale zabiera pole skoczkowi z b1 i niczego nie broni na d4.',
        },
        e9: {
          say: 'Zbij na d4.',
          instruction: 'Zbij na d4 pionem c',
        },
        e10: {
          say: 'Białe odbijają pionem c. Bij jeszcze raz, skoczkiem.',
          instruction: 'Zbij na d4 skoczkiem',
          hint: 'Skoczek z c6 bije na d4, choć zaraz zostanie zbity.',
        },
        e11: {
          say: 'A ty odbijasz hetmanem. Ląduje na d4 i przy okazji atakuje gońca na d3.',
          instruction: 'Zbij na d4 hetmanem',
        },
        e12: {
          say: 'Czysty pion, a biały goniec i tak musi jeszcze odejść. Mechanizm: policz atakujących i obrońców piona i uderz, gdy tylko rachunek się przechyli.',
        },
        e13: {
          say: 'Grasz białymi. Pion na d4 jest atakowany trzy razy. Gd3 traci piona. Znajdź ruch, który utrzymuje rachunek.',
        },
        e14: {
          say: 'Goniec na e2. Skromnie, ale zostawia d3 skoczkowi i nie odbiera d4 żadnego obrońcy.',
          instruction: 'Zagraj gońcem na e2',
          hint: 'Goniec z f1 wychodzi, ale nie na pole, które wygląda na najaktywniejsze.',
        },
        e15: {
          say: 'Rachunek się zgadza i pozycja jest grywalna. Zapamiętaj: w zamkniętej strukturze najaktywniejsze pole nie zawsze jest właściwe, decyduje liczba obrońców.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Pułapka w przyjętym gambicie hetmańskim',
        summary:
          'Czarne biją piona na c4 i próbują go utrzymać ruchem b5. Dwa ruchy później bijesz ich wieżę.',
        opening: 'Przyjęty gambit hetmański',
        risk: 'Pion',
        theme: 'Otwarta wielka przekątna',
        caution:
          'Pułapka działa tylko wtedy, gdy czarne zagrają b5, a potem odbiją na b5 pionem c. Kto gra poprawnie, oddaje piona i nic się nie dzieje.',
        e1: {
          say: 'Gambit hetmański: oferujesz piona na c4. Zbicie go jest w pełni grywalne, próba utrzymania już nie.',
        },
        e2: {
          say: 'Zaczynamy od d4.',
          instruction: 'Zagraj d4',
        },
        e3: {
          say: 'I c4, gambit. Czarne biją.',
          instruction: 'Zagraj c4',
        },
        e4: {
          say: 'Zagraj spokojnie e3. Szykujesz się do odzyskania piona gońcem i czekasz, czy czarne spróbują go utrzymać.',
          instruction: 'Zagraj e3',
          hint: 'Skromny ruch pionem, który otwiera przekątną gońca z f1.',
        },
        e5: {
          say: 'I jest b5. Czarne chcą utrzymać piona za wszelką cenę. Zobacz, co się właśnie stało: pole b7 jest puste, a wielka przekątna prowadzi do wieży na a8.',
        },
        e6: {
          say: 'a4. Atakujesz łańcuch u podstawy.',
          instruction: 'Zagraj a4',
        },
        e7: {
          say: 'Czarne bronią c6. Zbij na b5.',
          instruction: 'Zbij na b5 pionem a',
        },
        e8: {
          say: 'Czarne odbijają pionem c i to jest decydujący błąd. Teraz puste jest też pole c6: przekątna f3-a8 jest całkiem wolna.',
        },
        e9: {
          say: 'Hetman na f3. Patrzy na wieżę na a8 przez całą szachownicę.',
          instruction: 'Zagraj hetmanem na f3',
          hint: 'Hetman wychodzi na f3, na przekątną przez e4, d5, c6 i b7.',
        },
        e10: {
          say: 'Czarne zasłaniają się skoczkiem na c6, ale nic go nie broni. Zbij go z szachem.',
          instruction: 'Zbij na c6 hetmanem',
        },
        e11: {
          say: 'Czarne zasłaniają się gońcem na d7. Zbij wieżę.',
          instruction: 'Zbij na a8 hetmanem',
        },
        e12: {
          say: 'Wieża za piona. Lekcja dotyczy każdego gambitu: problemem nie jest zbity pion, tylko seria ruchów pionami, które wymyślasz, żeby go utrzymać.',
        },
        e13: {
          say: 'Grasz czarnymi, masz piona na c4, a białe grają a4. Obrona ruchem c6 otworzy przekątną. Jest coś dużo lepszego.',
        },
        e14: {
          say: 'Zagraj e6. Puszczasz piona i się rozwijasz: tak zawsze grano przyjęty gambit hetmański.',
          instruction: 'Zagraj e6',
          hint: 'Przestań bronić piona. Otwórz gońca królewskiego.',
        },
        e15: {
          say: 'Białe odzyskują piona, masz zdrową pozycję, a twoja wieża na a8 wciąż tam stoi. Pion oddany we właściwej chwili jest lepszy niż zatrzymany w niewłaściwej.',
        },
      },
      'piege-ecossaise': {
        title: 'Pułapka szkocka',
        summary:
          'Białe za wcześnie wymieniają na c6. Twój hetman trafia naraz f2 i skoczka, a ty wychodzisz z pionem więcej i białym królem uwięzionym w środku.',
        opening: 'Partia szkocka',
        risk: 'Nic',
        theme: 'Podwójny atak hetmanem',
        caution:
          'Ta pułapka zyskuje piona i odbiera białym roszadę, ale nie zyskuje figury. Białe mają lepszą obronę niż pokazana tutaj: zysk jest skromny, ale prawdziwy.',
        e1: {
          say: 'Partia szkocka bardzo wcześnie otwiera centrum. Daje to grę obu stronom i zostawia jedno kruche pole: f2.',
        },
        e2: {
          say: 'Odpowiedz w centrum.',
          instruction: 'Zagraj e5',
        },
        e3: {
          say: 'Broń swojego piona.',
          instruction: 'Zagraj skoczkiem na c6',
        },
        e4: {
          say: 'Białe grają d4, partia szkocka. Bij.',
          instruction: 'Zbij na d4 pionem e',
        },
        e5: {
          say: 'Białe odbijają skoczkiem. Goniec na c5: wychodzi i celuje w f2, najsłabsze pole w białym obozie.',
          instruction: 'Zagraj gońcem na c5',
        },
        e6: {
          say: 'I oto błąd: białe wymieniają na c6. Wygląda niewinnie, ale porzuca obronę f2 i zostawia skoczka bez ochrony.',
        },
        e7: {
          say: 'Hetman na f6. Jednym ruchem atakuje f2 i skoczka na c6.',
          instruction: 'Zagraj hetmanem na f6',
          hint: 'Hetman wychodzi na f6: spójrz na kolumnę f i szósty rząd.',
        },
        e8: {
          say: 'Białe bronią f2 hetmanem na d2. Skoczek na c6 jest teraz zupełnie bez obrony, ale jest coś lepszego niż go zbić.',
        },
        e9: {
          say: 'Zbij na f2 z szachem. Oddajesz hetmana i wiesz, co dostaniesz z powrotem.',
          instruction: 'Zbij na f2 hetmanem, z szachem',
          hint: 'Zanim ocenisz ruch, policz figury, które zaraz padną.',
        },
        e10: {
          say: 'Białe odbijają. Goniec na f2, znów szach, i tym razem bijesz ich hetmana.',
          instruction: 'Zbij na f2 gońcem',
        },
        e11: {
          say: 'Król odbija. A teraz odzyskujesz skoczka na c6.',
          instruction: 'Zbij na c6 pionem d',
        },
        e12: {
          say: 'Podsumuj: pion więcej, a biały król w środku i już nigdy nie zrobi roszady. To mało i zarazem dużo: na tym poziomie król bez roszady często przegrywa sam z siebie.',
        },
        e13: {
          say: 'Grasz białymi, skoczek na d4, czarny goniec na c5. Wymiana na c6 oddaje piona. Lepiej się rozwijaj.',
        },
        e14: {
          say: 'Goniec na e3. Bronisz skoczka na d4, pośrednio wzmacniasz f2 i proponujesz wymianę gońca, który ci przeszkadza.',
          instruction: 'Zagraj gońcem na e3',
          hint: 'Rozwiń gońca hetmańskiego, wspierając skoczka na d4.',
        },
        e15: {
          say: 'Czarny hetman idzie na f6, ale f2 jest bronione i nic nie wisi. Zapamiętaj: wymiana, która „upraszcza”, to często podarowane tempo, sprawdź, czego przestaje bronić.',
        },
      },
    },
    repertoire: {
      title: 'Zrozumieć otwarcia',
      description:
        'Sześć otwarć, które spotkasz najczęściej, wyjaśnionych przez idee, a nie przez warianty. Cel: wiedzieć, co robić w 8. ruchu, nawet gdy druga strona nie zagrała według książki.',
      italienne: {
        title: 'Partia włoska',
        summary:
          'Najstarsza, najbardziej naturalna. Wszystkie figury do centrum, bez okrężnych dróg.',
        e1: {
          say: 'Partia włoska to najprostszy możliwy rozwój. Pion w centrum, skoczek, goniec. Trzy ruchy, trzy zachowane zasady.',
        },
        e2: {
          say: 'Zacznij od piona królewskiego.',
          instruction: 'Zagraj e4',
        },
        e3: {
          say: 'Skoczek na f3. Atakuje piona na e5 i patrzy na centrum.',
          instruction: 'Zagraj skoczkiem na f3',
        },
        e4: {
          say: 'A teraz ruch, który daje otwarciu nazwę: goniec na c4. Celuje w f7, najsłabsze pole w czarnym obozie, dopóki król nie zrobi roszady.',
          instruction: 'Zagraj gońcem na c4',
          hint: 'Goniec z f1 wychodzi po przekątnej na c4.',
        },
        e5: {
          say: 'Oto typowa pozycja. Obie strony mają piona w centrum oraz skoczka i gońca w grze. To Giuoco Piano, „spokojna gra”.',
        },
        e6: {
          say: 'Pomysł białych od tego miejsca: roszada, a potem c3 i d4, by zbudować duże centrum pionowe. Pomysł czarnych: to samo w lustrzanym odbiciu, z c6 i d5.',
        },
        e7: {
          say: 'Pułapka, którą trzeba znać: nigdy nie graj hetmanem na h5 w nadziei na szybkiego mata. Czarne bronią się i gonią hetmana, jednocześnie się rozwijając. Tracisz trzy tempa, one zyskują trzy.',
        },
      },
      espagnole: {
        title: 'Partia hiszpańska',
        summary: 'Od stu pięćdziesięciu lat najczęściej grane otwarcie na najwyższym poziomie.',
        e1: {
          say: 'Ten sam początek co w partii włoskiej, ale goniec idzie na b5 zamiast na c4. Ta mała zmiana odmienia całą partię.',
        },
        e2: {
          say: 'Zagraj gońcem na b5. Atakuje skoczka na c6, który broni piona na e5.',
          instruction: 'Zagraj gońcem na b5',
        },
        e3: {
          say: 'Czarne prawie zawsze odpowiadają a6, by przegonić gońca. To ruch Morphy’ego i zarazem pytanie: goniec bije czy się cofa?',
        },
        e4: {
          say: 'Bicie na c6 daje czarnym zdwojone piony, ale parę gońców: to wariant wymienny, grywalny i prosty. Odejście na a4 utrzymuje napięcie: to główny wariant, który grali wszyscy mistrzowie świata.',
        },
        e5: {
          say: 'Głęboka idea partii hiszpańskiej: groźba przeciw c6 nie działa od razu, bo natychmiastowe zbicie piona na e5 traci figurę na d4. To nacisk **długofalowy**, który męczy czarne przez dwadzieścia ruchów.',
        },
        e6: {
          say: 'Zapamiętaj przede wszystkim to: w partii hiszpańskiej białe grają powoli. c3, d3, Sbd2, Sf1, Sg3: skoczek obchodzi całą szachownicę, by dołączyć do ataku. To się nazywa manewr hiszpański.',
        },
      },
      sicilienne: {
        title: 'Obrona sycylijska',
        summary: 'Najbardziej bojowa odpowiedź na 1.e4. Brak równowagi od pierwszego ruchu.',
        e1: {
          say: 'Na 1.e4 obrona sycylijska odpowiada c5. Nie e5, które daje symetryczną grę: c5 od razu tworzy nierównowagę.',
        },
        e2: {
          say: 'Zagraj c5. Ten jeden ruch otwiera drzwi do tysięcy wariantów, ale idea pod spodem jest zawsze ta sama.',
          instruction: 'Zagraj pionem na c5',
        },
        e3: {
          say: 'Dlaczego c5, a nie e5? Bo pion c atakuje d4, nie zamykając przekątnej czarnego gońca, a przede wszystkim dlatego, że po wymianie na d4 czarne zostają z dwoma pionami centralnymi przeciw jednemu.',
        },
        e4: {
          say: 'Po d4 cxd4 białe odbijają skoczkiem. Spójrz na strukturę: czarne wymieniły piona skrzydłowego na centralnego. To mały, trwały zysk.',
        },
        e5: {
          say: 'W zamian białe wyprzedzają w rozwoju i mają otwartą kolumnę d. Obrona sycylijska to zakład: struktura przeciw czasowi.',
        },
        e6: {
          say: 'Białe zwykle atakują na skrzydle królewskim, a czarne na hetmańskim, wzdłuż kolumny c. To dwa równoległe wyścigi i dlatego te partie są tak ostre.',
        },
        e7: {
          say: 'Jeśli zaczynasz, zapamiętaj tylko tyle: graj c5, d6, Sf6, Sc6, e6, potem Ge7 i roszada. To ustawienie scheveningeńskie i trzyma się przeciw wszystkiemu.',
        },
      },
      francaise: {
        title: 'Obrona francuska',
        summary: 'Twarda jak skała, z jedną jedyną wadą… i planem, jak ją naprawić.',
        e1: {
          say: 'Obrona francuska odpowiada e6 na 1.e4. Skromny ruch, który przygotowuje d5, by od razu zakwestionować centrum.',
        },
        e2: {
          say: 'Zagraj e6. Spokojny ruch, ale przygotowuje prawdziwą odpowiedź w następnym.',
          instruction: 'Zagraj pionem na e6',
        },
        e3: {
          say: 'A teraz d5, właściwy ruch obrony francuskiej: czarne atakują białe centrum na wprost.',
          instruction: 'Zagraj pionem na d5',
        },
        e4: {
          say: 'Struktura jest bardzo solidna: dwa piony, które się wzajemnie bronią. Ale ma słynną wadę: goniec białopolowy jest zamknięty za własnymi pionami na e6 i d5.',
        },
        e5: {
          say: 'Nazywa się go „złym francuskim gońcem”. Cały plan czarnych to znaleźć mu wyjście: albo przez b6 i Ga6, albo pchając f6, by otworzyć przekątną.',
        },
        e6: {
          say: 'Drugi, stały plan czarnych: zaatakować podstawę białego łańcucha pionów ruchem c5. W obronie francuskiej c5 prędzej czy później pojawia się prawie zawsze.',
        },
      },
      'gambit-dame': {
        title: 'Gambit hetmański',
        summary:
          'Oferowany pion, który tak naprawdę nie jest oferowany. Najsolidniejsze otwarcie po 1.d4.',
        e1: {
          say: 'Po 1.d4 d5 białe grają c4. Nazywa się to gambitem, ale trochę na wyrost: pion nie jest naprawdę oddany.',
        },
        e2: {
          say: 'Zagraj c4, atakując z boku piona na d5. To jest gambit hetmański.',
          instruction: 'Zagraj pionem na c4',
        },
        e3: {
          say: 'Jeśli czarne zbiją na c4, białe bez wysiłku odzyskają piona przez e3, a potem Gxc4. Tymczasem zajmą centrum. Bicie to więc nie zysk piona, tylko oddanie centrum.',
        },
        e4: {
          say: 'Prawdziwe pytanie do czarnych brzmi: jak bronić d5? Z e6 to nieprzyjęty gambit hetmański, solidny, ale zamyka gońca. Z c6 to obrona słowiańska, która zostawia gońca na wolności.',
        },
        e5: {
          say: 'Plan białych we wszystkich tych wariantach jest ten sam: Sc3, Sf3, Gg5 ze związaniem, e3, Gd3, roszada, a potem w odpowiednim momencie e4, by otworzyć centrum.',
        },
        e6: {
          say: 'Zapamiętaj ogólną zasadę 1.d4: te partie są wolniejsze niż po 1.e4. Manewrujesz, ulepszasz figury, a przewagę budujesz przez dwadzieścia ruchów zamiast dziesięciu.',
        },
      },
      'est-indienne': {
        title: 'Obrona królewsko-indyjska',
        summary: 'Zostawić centrum drugiej stronie… żeby potem lepiej je zniszczyć.',
        e1: {
          say: 'Obrona królewsko-indyjska wywraca wszystko, czego się uczymy: czarne celowo pozwalają białym zająć całe centrum.',
        },
        e2: {
          say: 'Najpierw skoczek na f6.',
          instruction: 'Zagraj skoczkiem na f6',
        },
        e3: {
          say: 'Potem g6, by przygotować fianchetto gońca.',
          instruction: 'Zagraj pionem na g6',
        },
        e4: {
          say: 'I goniec na g7. Omiata wielką przekątną, prosto w centrum i białe skrzydło hetmańskie.',
          instruction: 'Zagraj gońcem na g7',
        },
        e5: {
          say: 'Oto idea: goniec na g7 i skoczek na f6 naciskają na białe centrum z daleka. Czarne go nie zajmują, one w nie celują.',
        },
        e6: {
          say: 'Klasyczny plan czarnych: roszada, d6, a potem e5, by uderzyć w centrum. Jeśli białe zamkną je ruchem d5, czarne ruszają f5, f4, g5 i atakują króla. To jedne z najgwałtowniejszych partii w szachach.',
        },
        e7: {
          say: 'Uwaga: to wymagające otwarcie. Każe czekać, gdy druga strona buduje, i nie panikować. Sięgnij po nie dopiero wtedy, gdy dobrze czujesz się w pozycjach zamkniętych.',
        },
      },
    },
    ouverture: {
      title: 'Dobre otwarcie',
      description:
        'Trzy zasady wystarczą, by porządnie rozegrać pierwszych dziesięć ruchów każdej partii, bez uczenia się na pamięć ani jednego wariantu.',
      'principes-ouverture': {
        title: 'Trzy zasady',
        summary: 'Centrum, rozwój, bezpieczeństwo króla. Cała reszta z tego wynika.',
        e1: {
          say: 'Otwarcie ma trzy cele i tylko trzy. Zająć centrum. Wyprowadzić figury. Zabezpieczyć króla. Jeśli twoje pierwsze dziesięć ruchów służy tym trzem celom, grasz dobrze.',
        },
        e2: {
          say: 'Pierwsza zasada: centrum. Przesuń centralnego piona o dwa pola. Zagraj e4.',
          instruction: 'Zagraj pionem na e4',
          hint: 'Pion z e2 idzie o dwa pola do przodu.',
        },
        e3: {
          say: 'Świetnie. Ten pion kontroluje d5 i f5 oraz otwiera przekątną twojego gońca i hetmana. Jeden ruch, trzy korzyści.',
        },
        e4: {
          say: 'Druga zasada: rozwój. Wyprowadź lekką figurę w stronę centrum. Skoczek na f3 to najbardziej naturalny ruch: od razu atakuje piona na e5.',
          instruction: 'Zagraj skoczkiem na f3',
          hint: 'Skoczek z g1 skacze na f3.',
        },
        e5: {
          say: 'Dalej tak samo: wyprowadź gońca. Na c4 celuje w f7, najsłabszy punkt czarnych na początku partii.',
          instruction: 'Zagraj gońcem na c4',
          hint: 'Goniec z f1 wychodzi po przekątnej.',
        },
        e6: {
          say: 'Trzecia zasada: bezpieczeństwo. Obie figury na skrzydle królewskim już wyszły, więc możesz zrobić roszadę. Zrób ją teraz.',
          instruction: 'Zrób krótką roszadę',
          hint: 'Weź króla i postaw go na g1.',
        },
        e7: {
          say: 'W cztery ruchy masz piona w centrum, dwie rozwinięte figury i bezpiecznego króla. To doskonałe otwarcie, a niczego nie trzeba było uczyć się na pamięć.',
        },
      },
      'erreurs-ouverture': {
        title: 'Cztery klasyczne błędy',
        summary: 'Co na początku robią wszyscy i dlaczego tak drogo to kosztuje.',
        e1: {
          say: 'Błąd numer jeden: za wczesne wyprowadzenie hetmana. To kuszące, jest potężny. Zobaczmy, co się dzieje.',
        },
        e2: {
          say: 'Białe grają hetmanem na h5. Grozi mat na f7, ale czarne łatwo się bronią, a potem gonią hetmana, rozwijając figury z zyskiem tempa.',
        },
        e3: {
          say: 'Czarne wyprowadzają skoczka i zarazem się bronią. One się rozwijają, białe nie. Każdy ruch, który goni hetmana, daje im tempo.',
        },
        e4: {
          say: 'Błąd numer dwa: dwa ruchy tą samą figurą w otwarciu. Każdy ruch powinien wyprowadzać **nową** figurę. Do rozwinięcia jest osiem figur, a ruchów na to tylko około dziesięciu.',
        },
        e5: {
          say: 'Błąd numer trzy: niepotrzebne ruchy pionami na skrzydłach. a3 i h3 niczego nie rozwijają, nie zajmują centrum i trochę osłabiają pozycję. Dwa stracone ruchy.',
        },
        e6: {
          say: 'Błąd numer cztery: ruch królem. Nie dość, że zostaje w centrum, to jeszcze na zawsze traci prawo do roszady. Partia będzie bardzo niewygodna.',
        },
        e7: {
          say: 'Zapamiętaj tylko tyle: w każdym ruchu nowa figura, w stronę centrum, i roszada przed dziesiątym ruchem. Samo to oszczędzi ci osiemdziesięciu procent złych otwarć.',
        },
      },
    },
    milieu: {
      title: 'Gra środkowa',
      description:
        'Figury wyszły, król jest bezpieczny… i co dalej? Oto jak znaleźć plan, zamiast grać na chybił trafił.',
      'colonnes-ouvertes': {
        title: 'Otwarte kolumny',
        summary: 'Kolumna bez pionów to autostrada. Należy do wież.',
        e1: {
          say: 'Otwarta kolumna to kolumna, na której nie ma żadnego piona, ani białego, ani czarnego. Tutaj właśnie otworzyła się kolumna d: to droga do obozu przeciwnika.',
        },
        e2: {
          say: 'Postaw na niej wieżę. W grze środkowej i w końcówce wieża na otwartej kolumnie jest warta znacznie więcej niż wieża uwięziona za swoimi pionami.',
          instruction: 'Zagraj wieżą na d1',
          hint: 'Przeprowadź jedną z wież na d1, za hetmana.',
        },
        e3: {
          say: 'Ta zasada sięga dalej: dwie wieże zdwojone na tej samej otwartej kolumnie są prawie nie do zatrzymania. A wieża, która dotrze do siódmego rzędu, pożera tam piony.',
        },
        e4: {
          say: 'Gdy żadna kolumna nie jest otwarta, szukaj **półotwartej**: bez twojego piona, ale z pionem przeciwnika. Ten pion staje się nieruchomym celem.',
        },
      },
      'avant-poste': {
        title: 'Placówka',
        summary: 'Wysunięte pole, na którym twój skoczek jest nietykalny. Marzenie każdej figury.',
        e1: {
          say: 'Placówka to wysunięte pole w obozie przeciwnika, bronione przez twojego piona, którego nigdy nie zaatakuje żaden pion przeciwnika.',
        },
        e2: {
          say: 'Skoczek na e5 stoi tu na placówce: żaden czarny pion nigdy go nie przegoni, bo czarne piony z kolumn d i f już go minęły albo ich nie ma. Zostanie tam przez całą partię.',
        },
        e3: {
          say: 'Skoczek na placówce w sercu obozu przeciwnika często jest wart tyle co wieża. Szukaj takich pól za każdym razem: pojawiają się, gdy tylko przeciwnik przesuwa piony.',
        },
      },
      'securite-roi': {
        title: 'Bezpieczeństwo króla',
        summary: 'Trzy nietknięte piony przed nim, bo inaczej przychodzi atak.',
        e1: {
          say: 'Króla po roszadzie, z trzema nietkniętymi pionami przed sobą, bardzo trudno zaatakować. To ustawienie trzeba zachować.',
        },
        e2: {
          say: 'Każdy pion, który rusza się sprzed króla, tworzy trwałą słabość. Tutaj g6 osłabiło pola f6 i h6, a przede wszystkim długą przekątną.',
        },
        e3: {
          say: 'Prosta zasada: ruszaj piony sprzed króla tylko wtedy, gdy musisz, albo żeby zrobić pole ucieczki. Każdy taki ruch to drzwi, które otwierasz.',
        },
        e4: {
          say: 'I wniosek: gdy atakujesz króla, policz jego obrońców. Jeśli masz więcej atakujących figur, niż jest wokół niego obrońców, zaczynaj atak. W przeciwnym razie najpierw popraw swoje figury.',
        },
      },
    },
    finale: {
      title: 'Końcówki',
      description:
        'Mało figur, bardzo dużo precyzji. To tutaj wygrywa się równe partie i to tutaj większość klubowych graczy nigdy się niczego nie uczyła.',
      'roi-actif': {
        title: 'Król staje się figurą',
        summary: 'Przez całą partię się chował. W końcówce idzie na pierwszą linię.',
        e1: {
          say: 'Dopóki na szachownicy są hetmany, król się chowa. Gdy tylko znikną, wszystko się zmienia: król staje się figurą atakującą, mniej więcej tak silną jak skoczek.',
        },
        e2: {
          say: 'W końcówce pierwszy odruch jest zawsze ten sam: zaprowadź króla do centrum. Król w centrum sięga obu skrzydeł; król w rogu zawsze się spóźnia.',
        },
        e3: {
          say: 'Prowadź króla w stronę centrum.',
          instruction: 'Rusz króla do przodu',
          hint: 'Król robi jeden krok w stronę centrum.',
        },
        e4: {
          say: 'Kto w końcówce zapomina uaktywnić króla, przegrywa pozycje, które spokojnie dało się obronić. Od 1200 Elo to chyba najkosztowniejszy błąd.',
        },
      },
      opposition: {
        title: 'Opozycja',
        summary: 'Pojedynek królów, który rozstrzyga każdą końcówkę pionową.',
        e1: {
          say: 'Dwa króle naprzeciw siebie, a między nimi jedno pole: to opozycja. I tu paradoks: kto **musi** się ruszyć, ten ją traci, bo musi ustąpić.',
        },
        e2: {
          say: 'Tutaj ruch mają białe, więc opozycję mają czarne. Biały król będzie musiał zejść z drogi, a czarny pójdzie naprzód.',
        },
        e3: {
          say: 'Dlatego jest decydująca. Król i pion przeciw królowi: jeśli broniący się król utrzyma opozycję przed pionem, jest remis. Jeśli ją straci, pion przechodzi.',
        },
        e4: {
          say: 'Technika wygrywania: ruszaj **królem** przed pionem. Król toruje drogę, pion idzie za nim. Ruszenie najpierw pionem to klasyczny błąd, który zamienia wygraną w remis.',
        },
        e5: {
          say: 'Zapamiętaj regułę: w końcówce pionowej król idzie pierwszy. Zawsze.',
        },
      },
      'regle-du-carre': {
        title: 'Zasada kwadratu',
        summary: 'Jedno spojrzenie mówi ci, czy król dogoni piona.',
        e1: {
          say: 'Twój pion na a2 chce zostać hetmanem. Czarny król na h4 jest daleko. Dogoni go? Jest sztuczka, która pozwala odpowiedzieć w sekundę, bez liczenia.',
        },
        e2: {
          say: 'Narysuj kwadrat, którego jeden bok biegnie od piona do pola promocji. Tutaj od a2 do a8: sześć pól. Kwadrat ma więc sześć na sześć, od a2 do f8.',
        },
        e3: {
          say: 'Zasada: jeśli król przeciwnika jest **wewnątrz** tego kwadratu albo może do niego wejść, dogoni piona. Jeśli jest na zewnątrz i to twój ruch, pion przechodzi.',
        },
        e4: {
          say: 'Tutaj czarny król stoi na h4, poza kwadratem. Jeśli ruszysz pionem, nigdy go nie dogoni. Zasada geometryczna, żadnego liczenia.',
        },
        e5: {
          say: 'Uwaga: kwadrat maleje z każdym ruchem piona, ale pion ze swojego drugiego rzędu może pójść o dwa pola, więc wtedy kwadrat liczy się od trzeciego rzędu.',
        },
      },
      'pion-passe': {
        title: 'Wolny pion',
        summary: 'Żaden pion przeciwnika już go nie zatrzyma. W końcówce jest na wagę złota.',
        e1: {
          say: 'Wolny pion to taki, którego nie zatrzyma już żaden pion przeciwnika: ani w jego kolumnie, ani w sąsiednich. Zostaje mu tylko biec.',
        },
        e2: {
          say: 'W końcówce wolny pion zmusza przeciwnika do trzymania figury na jego straży. To ogromna przewaga, nawet jeśli nigdy nie zostanie hetmanem.',
        },
        e3: {
          say: 'Jeszcze lepszy jest wolny pion **chroniony**, wsparty innym pionem. Król przeciwnika nie może go ani zbić, ani na dłużej zablokować.',
        },
        e4: {
          say: 'I zasada Tarrascha, którą koniecznie trzeba zapamiętać: miejsce wież jest **za** wolnymi pionami. Za twoim, żeby go popychać, za pionem przeciwnika, żeby go powstrzymać.',
        },
      },
      'finales-de-tours': {
        title: 'Końcówki wieżowe',
        summary:
          'Philidor, żeby uratować remis, Lucena, żeby wygrać. Dwie pozycje, które trzeba znać na pamięć.',
        e1: {
          say: 'Prawie połowa końcówek to końcówki wieżowe, a dwie pozycje dają ci ich sedno. Oto pierwsza, pozycja Philidora. Bronisz się czarnymi, bez jednego piona. Twój król stoi przed pionem. Twoja wieża trzyma twój trzeci rząd, tutaj szósty: biały król nie może iść naprzód.',
        },
        e2: {
          say: 'Białe miały tylko jeden sposób na postęp: ruszyć pionem. Ale teraz ich król nie ma już przed sobą schronienia. To sygnał: twoja wieża opuszcza szósty rząd i schodzi na sam dół, by dawać szachy od tyłu.',
          instruction: 'Zejdź wieżą na sam dół',
          hint: 'Wieża idzie w dół kolumny b, jak najdalej od białego króla: na b1.',
        },
        e3: {
          say: 'Biały król podchodzi i grozi matem na a8. Bez paniki: szach od tyłu.',
          instruction: 'Daj szacha w kolumnie f',
          hint: 'Wieża przesuwa się po pierwszym rzędzie z b1 na f1: szach białemu królowi.',
        },
        e4: {
          say: 'I tak dalej: szach, szach, szach. Biały król nie ma się gdzie schować, jego pion jest teraz przed nim, a nie za nim. Jeśli ucieknie przed szachami, pion pada. To remis. Zapamiętaj: wieża na szóstym rzędzie, dopóki pion do niego nie dotarł, a gdy tylko dotrze, na sam dół.',
        },
        e5: {
          say: 'Druga pozycja, Luceny. Tym razem atakujesz ty, białymi. Twój pion jest o krok od promocji, a przed nim stoi twój król. Twoja wieża nie pozwala czarnemu królowi przejść przez kolumnę f. Problem: twój król jest zamknięty. Jeśli wyjdzie, czarna wieża będzie go nękać szachami.',
        },
        e6: {
          say: 'Odpowiedź nazywa się budowaniem mostu. Zanim król wyjdzie, podnieś wieżę na czwarty rząd. Później będzie dla niego schronieniem.',
          instruction: 'Podnieś wieżę na f4',
          hint: 'Wieża idzie z f1 na f4 i zostaje w kolumnie f.',
        },
        e7: {
          say: 'Teraz wychodzi król.',
          instruction: 'Wyprowadź króla na e7',
          hint: 'Król idzie na e7, obok swojego piona, który pozostaje broniony.',
        },
        e8: {
          say: 'Szach. Twój król schodzi zygzakiem w stronę wieży i nigdy nie puszcza piona.',
          instruction: 'Zagraj królem na d6',
          hint: 'Z d6 król wciąż broni piona na d7.',
        },
        e9: {
          say: 'Kolejny szach. Zygzak trwa.',
          instruction: 'Zagraj królem na e6',
          hint: 'Z e6 król wciąż broni piona na d7.',
        },
        e10: {
          say: 'Jeszcze jeden. Został tylko krok.',
          instruction: 'Zagraj królem na d5',
          hint: 'Król idzie na d5. Tuż za nim pole d4 leży w rzędzie twojej wieży.',
        },
        e11: {
          say: 'Dlatego twoja wieża czekała na czwartym rzędzie. Zasłoń się nią: to jest most. Broniona przez króla, kończy szachy na dobre.',
          instruction: 'Zasłoń się wieżą na d4',
          hint: 'Wieża przesuwa się z f4 na d4, między twojego króla a czarną wieżę.',
        },
        e12: {
          say: 'Koniec szachów: pion zostaje hetmanem. Zapamiętaj obie metody. W obronie Philidor: wieża na szósty rząd, a gdy pion ruszy, na sam dół. W ataku Lucena: wieża na czwarty rząd, potem wychodzi król, a wieża buduje most.',
        },
      },
    },
    tactique: {
      title: 'Taktyka',
      description:
        'Motywy, które dają materiał. To rozdział, który poniżej 1500 daje najwięcej: większość partii przegrywa się przez jedną z tych rzeczy.',
      'piece-en-prise': {
        title: 'Wisząca figura',
        summary: 'Najczęstsza przyczyna przegranych partii. Wystarczy odruch na dwie sekundy.',
        e1: {
          say: 'Wisząca figura to figura atakowana, której nikt nie broni. Tutaj czarny pion na e5 jest atakowany przez skoczka i nie broni go żadna czarna figura.',
        },
        e2: {
          say: 'Zbij go. Jest za darmo.',
          instruction: 'Zbij piona na e5',
          hint: 'Skoczek skacze z f3 na e5.',
        },
        e3: {
          say: 'Oto odruch, który trzeba w sobie wyrobić. Przed **każdym** ruchem zadaj sobie dwa pytania. Pierwsze: co atakuje przeciwnik? Drugie: co zostawia bez obrony?',
        },
        e4: {
          say: 'Trzeba jednak uważać: tutaj czarne obroniły piona skoczkiem z c6. Bicie byłoby teraz zwykłą wymianą, a nie prezentem. Figura atakowana **i broniona** nie wisi.',
        },
      },
      fourchette: {
        title: 'Widełki',
        summary: 'Jedna figura, dwa cele. Nie da się uratować wszystkiego.',
        e1: {
          say: 'Widełki to jedna figura atakująca dwie naraz. Skoczek jest w tym mistrzem nad mistrzami, bo skacze i trudno zauważyć, że nadchodzi.',
        },
        e2: {
          say: 'Zobacz: jeśli skoczek dotrze na c7, zaatakuje jednocześnie króla na e8 i wieżę na a8.',
        },
        e3: {
          say: 'Twoja kolej. Skoczek jest teraz na b5, o jeden skok od c7. Postaw go na tym polu i zobacz, co się stanie z czarnymi.',
          instruction: 'Zagraj skoczkiem na c7',
          hint: 'Z b5 skoczek skacze na c7: szach królowi, a wieża zostaje zaatakowana jednocześnie.',
        },
        e4: {
          say: 'Czarny król musiał odpowiedzieć na szacha: nie miał wyboru i na tym polega cała siła widełek królewskich. Ratując siebie, porzuca wieżę. Zbij ją.',
          instruction: 'Zbij wieżę na a8',
          hint: 'Skoczek z c7 idzie zbić wieżę na a8.',
        },
        e5: {
          say: 'Oto druga sytuacja: widełki, które **spadają na ciebie**. Ten czarny skoczek na c6 jest o jeden skok od e5 i d4. Za każdym razem, gdy skoczek przeciwnika zbliża się do twoich figur, szukaj pól, z których mógłby dosięgnąć dwóch z nich.',
        },
        e6: {
          say: 'Najwięcej dają widełki, które trafiają króla: przeciwnik **musi** odpowiedzieć na szacha, a druga figura pada. To się nazywa widełki królewskie.',
        },
      },
      clouage: {
        title: 'Związanie',
        summary: 'Figura, która utknęła przed cenniejszą, nie może się już ruszyć.',
        e1: {
          say: 'Związanie. Figura utknęła przed cenniejszą: jeśli się ruszy, padnie ta druga.',
        },
        e2: {
          say: 'Zagraj gońcem na g5. Celuje w skoczka na f6, a tuż za tym skoczkiem stoi czarny hetman na d8.',
          instruction: 'Zagraj gońcem na g5',
          hint: 'Goniec z c1 idzie w górę po przekątnej: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Oto związanie. Skoczek na f6 nie może się już ruszyć, nie oddając hetmana. Stał się nieruchomym celem: możesz go atakować, ile razy chcesz, nie ucieknie.',
        },
        e4: {
          say: 'Są dwa rodzaje związania. **Względne**, jak skoczek przed hetmanem: figurze wolno się ruszyć, ale to drogo kosztuje.',
        },
        e5: {
          say: 'I związanie **bezwzględne**: gdy z tyłu stoi król. Wtedy figura w ogóle nie może się ruszyć, byłoby to niezgodne z zasadami. Tutaj skoczek na c3 jest związany przez czarnego hetmana na b4.',
        },
        e6: {
          say: 'Odruch, który warto wyrobić: gdy figura przeciwnika jest związana, zaatakuj ją jeszcze raz. Nie może uciec i w końcu padnie.',
        },
      },
      enfilade: {
        title: 'Rożen',
        summary: 'Odwrócone związanie: cenna figura stoi z przodu i musi się ruszyć.',
        e1: {
          say: 'Rożen to związanie na odwrót: cenna figura z przodu, mniej cenna za nią. Atakujesz pierwszą, musi odejść, a ty bijesz drugą.',
        },
        e2: {
          say: 'Tutaj czarny król na e8 i czarna wieża na d8 stoją w tym samym rzędzie. Biała wieża, która wejdzie do tego rzędu, da szacha królowi… i będzie celować w wieżę za nim.',
        },
        e3: {
          say: 'To samo na linii. Biała wieża na a1 celuje w czarną wieżę na d1, ale za nią stoi biały król. Do tego nigdy nie wolno dopuścić.',
        },
        e4: {
          say: 'W praktyce szukasz rożna, gdy tylko dwie figury przeciwnika stoją w jednej linii: ten sam rząd, ta sama kolumna, ta sama przekątna. Wyrób sobie nawyk sprawdzania tego w każdym ruchu.',
        },
      },
      decouverte: {
        title: 'Atak z odsłony',
        summary: 'Jedna figura odchodzi i odsłania drugą. Dwie groźby w jednym ruchu.',
        e1: {
          say: 'Spójrz na to ustawienie: biała wieża na e1, skoczek na e5 i czarny król na e8. Wszystkie trzy w kolumnie e.',
        },
        e2: {
          say: 'Skoczek zasłania linię wieży. Ale gdy odejdzie, wieża od razu daje szacha. A skoczek idzie, dokąd chce: może coś zbić, gdy przeciwnik zajmuje się szachem.',
        },
        e3: {
          say: 'Wyślij skoczka na c6: daje szacha z odsłony i jednocześnie atakuje z nowego pola.',
          instruction: 'Zagraj skoczkiem na c6',
          hint: 'Każdy ruch skoczka otwiera kolumnę. Wybierz jeden.',
        },
        e4: {
          say: 'To najbardziej opłacalna taktyka w tej grze, bo naraz da się odpowiedzieć tylko na jedną groźbę, a szach zawsze ma pierwszeństwo.',
        },
        e5: {
          say: 'Szczyt gatunku to podwójny szach: skoczek daje szacha **i** odsłania wieżę. Wtedy nie działa żadna obrona. Ani bicie, ani zasłona: król musi się ruszyć i koniec.',
        },
      },
      'elimination-defenseur': {
        title: 'Usunięcie obrońcy',
        summary: 'Figura jest dobrze broniona? Zacznij od pozbycia się jej strażnika.',
        e1: {
          say: 'Piona na e5 broni skoczek na c6. Nie możesz więc go po prostu zbić. Ale co się stanie, gdy ten skoczek zniknie?',
        },
        e2: {
          say: 'Na tym polega cały pomysł: zamiast atakować cel, bierzesz się za jego obrońcę. Gdy strażnika już nie ma, cel pada sam.',
        },
        e3: {
          say: 'Dlatego partia hiszpańska zaczyna się od gońca na b5: atakuje skoczka na c6, który broni piona na e5. To pośrednia groźba i ona kształtuje całe otwarcie.',
        },
        e4: {
          say: 'Gdy przeszkadza ci figura przeciwnika, nie wal w nią głową. Zapytaj raczej: kto jej broni? I zaatakuj właśnie jego.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Szachy, bicia, groźby',
        summary: 'Trzy pytania, które znajdują wygrywające ruchy. Zadaj je przed każdym ruchem.',
        e1: {
          say: 'Motywy już znasz. Trudno je dostrzec w partii, gdzie nikt cię nie ostrzega, że jakiś jest. Służy do tego schemat z trzech słów: **szachy**, **bicia**, **groźby**. W tej kolejności, od ruchu najbardziej wymuszającego do najmniej.',
        },
        e2: {
          say: 'Pierwsze słowo: szachy. Wymień wszystkie, nawet te, które wyglądają głupio. Twój hetman ma trzy: na b3, na d5 i na d8. Na d8 zostaje zbity. Na b3 nic nie zyskuje. A na d5?',
          instruction: 'Daj szacha, który coś zdobywa',
          hint: 'Na d5 hetman trafia króla na g8, a po drugiej przekątnej wieżę na a8.',
        },
        e3: {
          say: 'Król musiał odejść. Drugie słowo: bicia. Co jest atakowane i niebronione? Wieża. Jest twoja.',
          instruction: 'Zbij wieżę na a8',
          hint: 'Hetman idzie w górę po przekątnej, z d5 na a8.',
        },
        e4: {
          say: 'Nowa pozycja. Przejdź przez schemat. Szachy? Żadnych. Bicia? Też żadnych. Zostaje trzecie słowo: groźby. Szukaj ruchu, który atakuje dwie rzeczy naraz. Spójrz na czarnego gońca i skoczka, obok siebie w tym samym rzędzie.',
        },
        e5: {
          say: 'Zwykły pion może zaatakować je oba. Który i gdzie?',
          instruction: 'Zaatakuj gońca i skoczka pionem',
          hint: 'Pion z e4 idzie na e5: trafia d6 i f6, a pion na d4 go broni.',
        },
        e6: {
          say: 'Skoczek uciekł. Goniec nie mógł uciec jednocześnie. Jest twój.',
          instruction: 'Zbij gońca na d6',
          hint: 'Pion z e5 bije na ukos, na d6.',
        },
        e7: {
          say: 'To jest ten schemat: szachy, bicia, groźby. Najpierw twoje, potem przeciwnika. Na początku idzie powoli. Po kilku tygodniach zajmuje dwie sekundy i przestają ci umykać widełki, twoje i cudze.',
        },
      },
      defendre: {
        title: 'Obrona',
        summary: 'Figura zaatakowana? Cztery odpowiedzi, sprawdzane po kolei.',
        e1: {
          say: 'Przeciwnik czymś grozi. Masz cztery odpowiedzi: zbić atakującego, zasłonić linię, uciec albo kontratakować. Sprawdzaj je w tej kolejności. Tutaj czarny skoczek na c2 szachuje twojego króla i atakuje twoją wieżę na a1.',
        },
        e2: {
          say: 'Pierwsze pytanie: czy możesz zbić atakującego? Jeśli król ucieknie, wieża padnie. Ale twój hetman dosięga skoczka.',
          instruction: 'Zbij skoczka',
          hint: 'Hetman na d1 stoi tuż obok skoczka na c2.',
        },
        e3: {
          say: 'Druga odpowiedź: zasłonić. Czarna wieża szachuje cię w twoim pierwszym rzędzie. Nie możesz jej zbić, a król nie ma pola. Trzeba postawić figurę pomiędzy.',
          instruction: 'Zasłoń się gońcem na f1',
          hint: 'Goniec z d3 cofa się na f1. Jeśli wieża go zbije, twój król zbije wieżę.',
        },
        e4: {
          say: 'Trzecia odpowiedź: uciec. Pion na h6 atakuje twojego gońca na g5. Pion jest wart jeden punkt: bronienie gońca nic nie da, wymiana i tak kosztowałaby cię dwa punkty. Przenieś go w bezpieczne miejsce.',
          instruction: 'Przenieś gońca w bezpieczne miejsce',
          hint: 'Cofnij gońca, na przykład na h4 albo f4, lub wymień go na skoczka na f6. Tylko nie na h6: zbiłby go pion z g7.',
        },
        e5: {
          say: 'Czwarta odpowiedź, najpiękniejsza: kontratak. Czarny hetman atakuje twoją wieżę na a4. Można nią odejść. Ale najpierw poszukaj większej groźby niż jego: szacha, który atakuje jeszcze coś.',
          instruction: 'Kontratakuj z szachem',
          hint: 'Skoczek skacze na f6: szach królowi, a przy tym trafia hetmana na d7.',
        },
        e6: {
          say: 'Król musiał zająć się szachem. Hetman nie zdążył zbić twojej wieży. Jest twój.',
          instruction: 'Zbij hetmana na d7',
          hint: 'Skoczek z f6 skacze na d7.',
        },
        e7: {
          say: 'Zapamiętaj kolejność: zbić, zasłonić, uciec, kontratakować. A przede wszystkim zobaczyć groźbę, zanim spadnie. To schemat z poprzedniej lekcji, zwrócony ku przeciwnikowi: przed każdym ruchem zapytaj, co on chce zrobić.',
        },
      },
      sacrifice: {
        title: 'Poświęcenie',
        summary: 'Oddać materiał, by dostać coś lepszego: czas, linie, odsłoniętego króla.',
        e1: {
          say: 'Poświęcenie to celowe oddanie materiału, by dostać coś innego: otworzyć linię, odsłonić króla, zyskać trzy tempa rozwoju.',
        },
        e2: {
          say: 'Klasyczne poświęcenie na f7: goniec oddaje się, by wyciągnąć czarnego króla z kryjówki. Trzy punkty za piona, ale król skończy na środku szachownicy.',
        },
        e3: {
          say: 'Skąd wiadomo, czy poświęcenie jest dobre? Policz, co dostajesz **w ruchach**, a nie w punktach. Jeśli przeciwnik musi stracić trzy ruchy na powrót króla, masz trzy ruchy zapasu, by podciągnąć figury.',
        },
        e4: {
          say: 'Zasada ostrożności na początek: poświęcaj tylko wtedy, gdy widzisz ciąg dalszy do końca. Poświęcenie, którego nie umiesz uzasadnić, to nie poświęcenie, tylko figura mniej.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — ucz się, graj, rozwijaj się w szachach',
    ogTitle: 'Le Coup Parfait — szachy nareszcie wyjaśnione',
    androidApp: 'Aplikacja na Androida',
    privacy: 'Polityka prywatności',
    deleteAccount: 'Usuń swoje konto',
    installDesktop: 'Zainstaluj na komputerze',
    about: 'O projekcie',
    admin: 'Administracja',
    friends: 'Znajomi',
    analysis: 'Przeanalizuj partię',
    sharedAnalysis: 'Przeanalizowana partia',
    listen: 'Słuchaj programu',
    learn: 'Nauka',
    levelTest: 'Test poziomu',
    tier: 'Twój poziom',
    principles: 'Zasady i ściągawka',
    career: 'Kariera',
    leaderboard: 'Ranking',
    community: 'Społeczność',
    signIn: 'Logowanie',
    correspondence: 'Korespondencyjne',
    credits: 'Podziękowania i licencje',
    editor: 'Edytor pozycji',
    train: 'Trening',
    study: 'Studium',
    studies: 'Studia',
    endgames: 'Końcówki',
    glossary: 'Słowniczek',
    opponents: 'Sztuczni przeciwnicy',
    playFriend: 'Zagraj z kimś',
    playLichess: 'Przeciwko komuś z Lichess',
    play: 'Graj',
    local: 'Na tym samym ekranie',
    computer: 'Z komputerem',
    computerDesc: 'Dwadzieścia pięć poziomów, od pierwszego ruchu po arcymistrza.',
    liveGame: 'Partia na żywo',
    lesson: 'Partia szkoleniowa',
    watch: 'Obejrzyj partię',
    watchSomeone: 'Partia: {pseudo}',
    forgotten: 'Zapomniane hasło',
    elo: 'Kalkulator Elo',
    arbitration: 'Ściąga sędziowska',
    tools: 'Narzędzia',
    draw: 'Losowanie',
    stakes: 'O co chodzi w debiutach',
    openings: 'Debiuty',
    more: 'Więcej',
    settings: 'Ustawienia',
    puzzles: 'Zadania',
    rush: 'Puzzle rush',
    duel: 'Pojedynek na zadania',
    reset: 'Nowe hasło',
    stats: 'Statystyki',
    tournament: 'Turniej',
    tournaments: 'Turnieje',
    computerTournament: 'Turniej z komputerem',
    verify: 'Potwierdzenie adresu',
    vision: 'Wzrok szachisty',
    lessonNotFound: 'Nie znaleziono lekcji',
  },

  crash: {
    title: 'Le Coup Parfait nie mógł się uruchomić',
    blurb: 'Problem wystąpił w samej aplikacji. Ponowna próba wczyta wszystko od nowa.',
    retry: 'Spróbuj jeszcze raz',
    reference: 'Numer zdarzenia:',
  },

  bits: {
    challengeFrom: '{pseudo} wyzywa cię na partię',
    unrecognisedFormat: 'Nierozpoznany format',
    paste: 'Wklej',
    asImage: 'Obraz',
    flip: 'Obróć',
    clear: 'Wyczyść',
    remove: 'Usuń',
    toMove: 'Na posunięciu',
    beforeEachMove: 'Przed każdym ruchem',
    except: 'Chyba że',
    syllabus: 'Program',
    refresh: 'Odśwież',
    chapter: 'Rozdział',
    undo: 'Cofnij',
    options: 'Opcje',
    seeMyTier: 'Zobacz mój poziom',
    whichGames: 'Które partie pokazać',
    watch: 'Oglądaj',
    back: 'Wstecz',
    startPosition: 'Pozycja początkowa',
    aNameAndPassword: 'nazwa użytkownika i hasło',
    freeNoEmail: 'za darmo, bez wymaganego e-maila',
    playArrow: 'Graj →',
    nextMove: 'Następny ruch',
    toEnd: 'Koniec',
    capturedPieces: 'Zbite figury',
    send: 'Wyślij',
    goDeeper: 'Dowiedz się więcej',
    service: 'Serwis',
    load: 'Wczytaj',
    mainNav: 'Główna nawigacja',
    sections: 'Działy',
    needsAccount: 'wymaga konta',
    quickNav: 'Szybka nawigacja',
    secondaryLinks: 'Dodatkowe linki',
    erase: 'Wyczyść',
    invitation: 'Zaproszenie',
    notification: 'Powiadomienie',
    giveUp: 'Poddaj się',
    reset: 'Resetuj',
    analyse: 'Analiza',
    goPlay: 'Idź grać',
    deadLinkShort: 'Link nie działa',
    newRecord: 'Nowy rekord!',
    show: 'Pokaż',
    hide: 'Ukryj',
  },

  rest: {
    boardFixSquares: 'Do poprawienia na szachownicy: {cases}.',
    doorLearn: 'Nauka szachów od zera',
    doorAnalyse: 'Przeanalizuj partię',
    doorComputer: 'Zagraj z komputerem',
    createAccount: 'Utwórz konto',
    community: 'Społeczność',
    communityIntro:
      'Inni gracze i to, co z nimi robisz: porównać się, odnaleźć i zobaczyć, co partie mówią o twojej grze.',
    leaderboardBlurb:
      'Kto tu gra i na jakim poziomie. Każde tempo ma własny ranking, a zadania liczą się osobno.',
    friendsBlurb:
      'Twoja książka adresowa: kto jest online, kto cię wyzwał i link z zaproszeniem dla osób bez konta.',
    statsBlurb:
      'Co partie mówią o twojej grze: debiut z najsłabszym wynikiem, tempo, które ci pasuje, pora, o której grasz źle.',
    serverDown: 'Serwer jest niedostępny.',
    changeAvatar: 'Zmień awatar',
    pickAvatar: 'Wybierz awatar',
    yourAvatar: 'Twój awatar',
    subscribeFailed: 'Nie udało się zapisać subskrypcji.',
    browserRefused: 'Przeglądarka odrzuciła subskrypcję.',
    settingNotSaved: 'Ustawienie nie zostało zapisane.',
    sendFailed: 'Wysyłanie nie powiodło się.',
    requestFailed: 'Żądanie nie powiodło się.',
    replayAnswer: 'Odsłuchaj odpowiedź ponownie',
    askPlaceholder: 'Zadaj pytanie…',
    askAboutPosition: 'Zadaj pytanie o tę pozycję',
    driverChessnutUsb: 'Chessnut przez kabel',
    driverChessnutUsbModels: 'Air, Air+, Pro (eksperymentalnie)',
    driverMillenniumUsb: 'Millennium przez kabel',
    driverMillenniumUsbModels: 'ChessLink przez USB',
    driverPegasusModels: 'wykrywanie obecności, z diodami LED',
    driverDgtModels: 'e-Board, Smart Board, USB-C (bez diod LED)',
    noBluetooth: 'Ta przeglądarka nie obsługuje Bluetooth.',
    noHid: 'Ta przeglądarka nie obsługuje WebHID.',
    noSerial: 'Ta przeglądarka nie obsługuje Web Serial.',
    noStreams: 'Port szeregowy nie pozwala na odczyt ani zapis.',
    connectFailed: 'Nie można się połączyć.',
    gattFailed: 'Połączenie GATT nie powiodło się.',
    noCardChosen: 'Nie wybrano szachownicy.',
    cardDisconnected: 'Szachownica rozłączona.',
    cardDisconnectedWhy: 'Szachownica rozłączona: {raison}',
    boardMismatch: 'Szachownica nie zgadza się z partią. Ustaw bierki na miejscach.',
    levelBeginner: 'Początkujący',
    levelIntermediate: 'Średnio zaawansowany',
    levelAdvanced: 'Zaawansowany',
    copyPosition: 'Kopiuj pozycję (Ctrl+Shift+C)',
    positionCopied: 'Pozycja skopiowana',
    copyFailed: 'Nie można skopiować',
    clipboardRefused: 'Przeglądarka nie dała dostępu do schowka.',
    searchPlayer: 'Szukaj gracza…',
    searchPlayerAria: 'Szukaj gracza w spisie',
    nobodyByThatName: 'Nie ma nikogo o tej nazwie.',
    whiteToMove: 'Ruch białych',
    blackToMove: 'Ruch czarnych',
    whiteFlagged: 'Koniec czasu: spada chorągiewka białych.',
    blackFlagged: 'Koniec czasu: spada chorągiewka czarnych.',
    promotionChoice: 'Wybór figury przy promocji',
    chapterDone: 'Rozdział ukończony',
    wellPlayed: 'Dobra gra',
    hideOpening: 'Ukryj nazwę debiutu',
    hideOpeningTitle: 'Ukryj (można przywrócić w ustawieniach)',
    won: 'wygrana',
    lost: 'przegrana',
    drawn: 'remis',
    noResult: 'bez wyniku',
    white: 'Białe',
    black: 'Czarne',
    rowStart: 'Pokaż początek rzędu',
    rowNext: 'Pokaż resztę rzędu',
    maiaDown: 'Maia jest nieosiągalna.',
    engineCouldntPlay: 'Silnik nie mógł wykonać ruchu. Spróbuj ponownie lub odśwież stronę.',
    unreadableResponse: 'Nieczytelna odpowiedź dostawcy.',
    noStream: 'Dostawca nie zwrócił strumienia.',
    evalOverTime: 'Przebieg oceny w trakcie partii',
    previousMove: 'Poprzedni ruch',
    seeYouSoon: 'Do zobaczenia!',
    installApp: 'Zainstaluj aplikację',
    theOpponent: 'przeciwnik',
    theComputer: 'komputer',
    justNow: 'przed chwilą',
    liveServerDown: 'Serwer partii jest nieosiągalny. Zagraj tymczasem z komputerem.',
    explorer: 'Eksplorator',
    openingExplorer: 'Eksplorator debiutów',
    computerTournament: 'Turniej z komputerem',
    today: 'dzisiaj,',
    ratingCurveAria:
      'Ranking {categorie}: {depart} na początku, {arrivee} dzisiaj, liczba partii: {parties}.',
    askEngineConfirm:
      'Zapytać silnik o najlepszy ruch?\n\nPrzeciwnik zobaczy informację na czacie partii.',
  },

  catalog: {
    setStauntonHint: 'Standard turniejowy od 1849 roku.',
    setMeridaHint: 'Wyraźne kontury, czytelne także w małym rozmiarze.',
    setAlphaHint: 'Masywne sylwetki, bez zbędnych detali.',
    setChessnutHint: 'Oszczędnie i nowocześnie.',
    setFantasy: 'Fantazja',
    setFantasyHint: 'Rzeźbione bryły, miękkie cienie.',
    setCeltic: 'Celtycki',
    setCelticHint: 'Plecionki i grawerowane linie.',
    setSpatial: 'Kosmos',
    setSpatialHint: 'Futurystyczne kształty w perspektywie.',
    setRhosHint: 'Płaskie kolory, domena publiczna.',
    setPixelHint: 'Ukłon w stronę szachownic 8-bitowych.',
    setLetter: 'Litery',
    setLetterHint: 'Same inicjały: największa czytelność.',
    boardAurore: 'Zorza',
    boardNoyer: 'Orzech',
    boardMarbre: 'Marmur',
    boardArdoise: 'Łupek',
    boardMousse: 'Mech',
    boardPapier: 'Papier',
    boardNeon: 'Neon',
    boardSepia: 'Sepia',
    matIvory: 'Kość słoniowa',
    matMarble: 'Marmur',
    matGlass: 'Szkło',
    colClassic: 'Kość słoniowa i heban',
    colClassicHint: 'Kolory prawdziwego kompletu turniejowego.',
    colPure: 'Biały i czarny',
    colPureHint: 'Największy kontrast, żadnych wątpliwości.',
    colWood: 'Klon i orzech',
    colWoodHint: 'Dwa gatunki drewna, ciepłe.',
    colMarble: 'Marmur',
    colMarbleHint: 'Chłodno i kamiennie.',
    colTheme: 'Zgodnie z motywem',
    colThemeHint: 'Figury przejmują kolory szachownicy.',
    colCustom: 'Własne',
    colCustomHint: 'Wybierz oba kolory.',
    careerGate: 'Kariera wymaga konta',
    careerGateWhy:
      'Dwanaście rozdziałów i zachowany postęp: nie miałoby sensu, gdyby znikał razem z kartą.',
    careerGain1: 'Zachowane gwiazdki, ranga i osiągnięcia',
    careerGain2: 'Powrót do tego samego miejsca na każdym urządzeniu',
    careerGain3: 'Przeciwnik na twoim prawdziwym poziomie, rozdział po rozdziale',
    tourneyGate: 'Turnieje wymagają konta',
    tourneyGateWhy: 'Arena kojarzy graczy w kilku rundach: musi cię odnaleźć między partiami.',
    tourneyGain1: 'Tworzenie areny i zapisywanie innych graczy',
    tourneyGain2: 'Tabela, która ciągnie się z rundy na rundę',
    tourneyGain3: 'Turnieje solo z komputerem, z tabelą',
    friendsGate: 'Lista znajomych wymaga konta',
    friendsGateWhy: 'Znajomi odnajdują się po nazwie użytkownika: trzeba ją mieć.',
    friendsGain1: 'Wyzwanie jednym kliknięciem, bez linku',
    friendsGain2: 'Widać, kto jest online i kto czeka na twój ruch',
    friendsGain3: 'Link z zaproszeniem na twoje imię',
    corrGate: 'Gra korespondencyjna wymaga konta',
    corrGateWhy:
      'Partia trwająca dniami musi cię rozpoznać przy każdym powrocie, inaczej przepada z pierwszą zamkniętą kartą.',
    corrGain1: 'Kilka partii naraz, we własnym tempie',
    corrGain2: 'Licznik mówi, gdzie jest twoja kolej',
    corrGain3: 'Nic nie trzeba zostawiać otwartego między ruchami',
    statsGate: 'Statystyki wymagają konta',
    statsGateWhy: 'Liczą się z zapisanych partii: bez konta partia nie ma właściciela.',
    statsGain1: 'Dokładność i szacowane Elo, partia po partii',
    statsGain2: 'Najczęściej grane debiuty i ich wyniki',
    statsGain3: 'Faza partii, która kosztuje najwięcej punktów',
    studiesGate: 'Studia wymagają konta',
    studiesGateWhy: 'Studium należy do ciebie i czeka między sesjami: trzeba wiedzieć, czyje jest.',
    studiesGain1: 'Opisane pozycje, zachowane i wznawiane',
    studiesGain2: 'Warianty zachowane z komentarzami',
    dailyGate: 'Wyzwanie dnia wymaga konta',
    dailyGateWhy:
      'Ta sama pozycja dla wszystkich, raz dziennie: to seria, a serię liczy się w czasie.',
    dailyGain1: 'Dni z rzędu i rekord',
    dailyGain2: 'Cele dnia i ich punkty',
    dailyGain3: 'Zwykłe zadania pozostają wolne i bez limitu',
  },

  announce: {
    fromTeam: 'Słowo od zespołu',
    forYou: 'Wiadomość dla ciebie',
    signed: 'od {auteur}',
    dismiss: 'Zamknij tę wiadomość',
  },

  admin: {
    title: 'Administracja',
    tabTools: 'Narzędzia',
    halfMovesGames: 'Partie: {n}',
    announceSend: 'Wyślij',
    notFound: 'Ta strona nie istnieje',
    tryAgain: 'Spróbuj za chwilę.',
    serverDown: 'Serwer jest niedostępny.',
    modeComputer: 'Z komputerem',
    modeTournament: 'Turniej',
    modeCorrespondence: 'Korespondencyjne',
    paceRapid: 'Szybkie',
    paceClassical: 'Klasyczne',
    puzzles: 'Zadania',
    statusCheckmate: 'Mat',
    statusResign: 'Poddanie',
    statusTimeout: 'Koniec czasu',
    statusStalemate: 'Pat',
    filterAll: 'Wszystkie',
    filterOnline: 'Online',
    actionImpossible: 'Działanie niemożliwe.',
    search: 'Szukaj',
    online: 'online',
    gamesCount: 'Partie: {n}',
    password: 'Hasło',
    onlineMeasure: 'Online',
    toFix: 'Do poprawienia',
    recentGames: 'Ostatnie partie',
    white: 'Białe',
    black: 'Czarne',
    deleteGame: 'Usuń tę partię',
  },

  parts: {
    avatarChess: 'Szachy',
    avatarChessHint: 'Figury z gry, żeby zostać w temacie.',
    avatarAnimals: 'Zwierzęta',
    avatarAnimalsHint: 'Najłatwiejsze do rozpoznania w małym rozmiarze.',
    avatarCreatures: 'Stwory',
    avatarCreaturesHint: 'Dla tych, którzy wolą wyobraźnię.',
    avatarNature: 'Natura',
    avatarNatureHint: 'Prosto, czytelnie, bez pretensji.',
    avatarObjects: 'Przedmioty',
    avatarObjectsHint: 'Trochę charakteru, bez maskotki.',
    checkmate: 'Mat',
    gains: 'Zyskuje punkty: {n}',
    gainsOne: 'Zyskuje {n} punkt',
    loses: 'Traci punkty: {n}',
    losesOne: 'Traci {n} punkt',
    evenTrade: 'Równa wymiana',
    safeSquare: 'Bezpieczne pole',
    withCheck: ' · szach',
    defaultVoice: 'głos domyślny',
    systemDefaultVoice: 'domyślny głos systemu',
    neuralDown: 'Serwer głosu neuronowego nie odpowiada.',
    engineSlow: 'Silnik uruchamia się zbyt długo.',
    engineStopped: 'Silnik zatrzymany',
    engineNotStarted: 'Silnik nieuruchomiony',
    analysisCancelled: 'Analiza anulowana',
    positionRejected: 'Nieprawidłowa pozycja: silnik nie może jej przeanalizować.',
    iaUnreadable: 'Nieczytelna odpowiedź dostawcy.',
    iaNoStream: 'Dostawca nie zwrócił strumienia.',
    loading3d: 'Wczytywanie 3D…',
    iaModelUnavailable: 'Ten model nie jest dostępny dla twojego klucza. Wybierz inny z listy.',
    iaKeyRefused: 'Klucz został odrzucony. Sprawdź go w ustawieniach.',
    iaOutOfCredit: 'Środki u tego dostawcy się skończyły.',
    iaNoSuchModel: 'Ten model nie istnieje u tego dostawcy. Wybierz inny.',
    iaTooMany: 'Zbyt wiele zapytań z rzędu. Odczekaj kilka sekund.',
    iaUnreachable:
      'Usługa nieosiągalna. Jeśli działa na twoim komputerze, pozwól jej odpowiadać stronom internetowym (zmienna OLLAMA_ORIGINS dla Ollama).',
    iaTimeout: 'Dostawca odpowiadał zbyt długo.',
    iaPickModel: 'Najpierw wybierz model.',
    iaEnterKey: 'Najpierw wpisz klucz.',
    iaServerError: 'Dostawca ma problemy (błąd {code}). Spróbuj za chwilę.',
    iaNoProvider: 'Brak skonfigurowanego dostawcy.',
  },

  common: {
    readMore: 'Czytaj więcej',
    moveNumber: 'Ruch {n}',
    moveNumberLower: 'ruch {n}',
    by: 'autor: {nom}',
    assistant: 'Asystent',
    evaluation: 'Ocena: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Białe',
    black: 'Czarne',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Szybkie',
    classical: 'Klasyczne',
    correspondence: 'Korespondencyjne',
    puzzle: 'Zadania',
    versus: 'przeciwnik: {nom}',
    loading: 'Wczytywanie…',
    error: 'Błąd',
    retry: 'Spróbuj jeszcze raz',
    cancel: 'Anuluj',
    confirm: 'Potwierdź',
    close: 'Zamknij',
    save: 'Zapisz',
    back: 'Wstecz',
    next: 'Dalej',
    previous: 'Poprzedni',
    copy: 'Kopiuj',
    copied: 'Skopiowano!',
    share: 'Udostępnij',
    yes: 'Tak',
    no: 'Nie',
    of: 'z',
    you: 'Ty',
    computer: 'Komputer',
    guest: 'Gość',
    anonymous: 'Anonim',
  },
}
