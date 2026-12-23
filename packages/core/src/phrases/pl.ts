import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en polonais. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'S', B: 'G', R: 'W', Q: 'H', K: 'K' },
  formes: {
    nu: formes('pion', 'skoczek', 'goniec', 'wieża', 'hetman', 'król', 'figura'),
    acc: formes('piona', 'skoczka', 'gońca', 'wieżę', 'hetmana', 'króla', 'figurę'),
    gen: formes('piona', 'skoczka', 'gońca', 'wieży', 'hetmana', 'króla', 'figury'),
    instr: formes('pionem', 'skoczkiem', 'gońcem', 'wieżą', 'hetmanem', 'królem', 'figurą'),
    twoj: formes(
      'twój pion',
      'twój skoczek',
      'twój goniec',
      'twoja wieża',
      'twój hetman',
      'twój król',
      'twoja figura',
    ),
    twojego: formes(
      'twojego piona',
      'twojego skoczka',
      'twojego gońca',
      'twoją wieżę',
      'twojego hetmana',
      'twojego króla',
      'twoją figurę',
    ),
    zwiazany: formes(
      'związany',
      'związany',
      'związany',
      'związana',
      'związany',
      'związany',
      'związana',
    ),
    przeciazony: formes(
      'przeciążony',
      'przeciążony',
      'przeciążony',
      'przeciążona',
      'przeciążony',
      'przeciążony',
      'przeciążona',
    ),
  },
  points: {
    one: '{n} punkt materiału',
    few: '{n} punkty materiału',
    many: '{n} punktów materiału',
    other: '{n} punktu materiału',
  },
  phrases: {
    cible: '{p|acc} na {c}',
    avec: '{p|instr} na {c}',
    defenseur: '{p|nu} na {c}',
    et: ' i ',
    ou: ' lub ',
    'pourquoi.deux': '{p|Nu} na {c} atakuje jednocześnie {x} i {y}: jednego nie da się uratować.',
    'pourquoi.un': '{p|Nu} na {c} atakuje {x}.',
    'pourquoi.defendu': ' Broni tego pola {x}.',
    'mots.petitRoque': 'krótka roszada: król chowa się na skrzydle królewskim',
    'mots.grandRoque': 'długa roszada: król chowa się na skrzydle hetmańskim',
    'mots.va': '{p|nu} idzie na {c}',
    'mots.prend': '{p|nu} bije na {c}',
    'mots.promotion': ' i zmienia się w {p|acc}',
    'mots.echec': ', z szachem',
    'mots.mat': ', i to jest mat',
    'hangingPiece.toi':
      '{p|Twoj} na {c} nie ma wystarczającej obrony i padnie, a to {points} mniej.',
    'hangingPiece.lui':
      '{p|Nu} przeciwnika na {c} nie ma wystarczającej obrony i padnie, a to {points} do zdobycia.',
    'hangingPiece.gain': '{p|Nu} przeciwnika na {c} wisi: {points} do zdobycia.',
    'hangingPiece.perte': '{p|Twoj} na {c} jest w niebezpieczeństwie: {points} do stracenia.',
    fork: 'Widełki: {p|nu} na {c} atakuje kilka figur naraz ({cases}). Przeciwnik nie uratuje wszystkiego.',
    'fork.subie': 'Widełki: {p|nu} na {c} atakuje kilka figur naraz ({cases}).',
    'pin.absolu':
      'Związanie absolutne: {p|nu} na {c} jest {p|zwiazany}, bo dalej stoi własny król na {d}. Ruch jest niemożliwy, więc można spokojnie atakować.',
    pin: 'Związanie: {p|nu} na {c} nie może odejść, bo odda {x}.',
    skewer: 'Rożen: {p|nu} na {c} musi odejść i zostawia na zbicie {x}.',
    'discoveredAttack.echec':
      'Szach z odsłony: zwolnienie {d} otwiera linię {p|gen} na {c} w stronę króla. Trzeba odeprzeć szacha, nic innego nie jest możliwe.',
    discoveredAttack:
      'Atak z odsłony: zwolnione pole {d} otwiera linię {p|gen} na {c} w stronę {e}.',
    doubleCheck: 'Podwójny szach! Nie da się bić ani zasłonić: król musi się ruszyć i koniec.',
    removingTheDefender:
      'Usunięcie obrońcy: bicie na {c} zabiera obronę polom {cases}, więc można tam teraz bić.',
    overloadedPiece:
      '{p|Nu} na {c} jest {p|przeciazony}, bo broni naraz {cases}. Zaatakuj jedno z nich, a drugie padnie.',
    trappedPiece:
      '{p|Nu} na {c} jest w pułapce: wszystkie pola ucieczki są pod kontrolą. Nie ma ratunku.',
    backRankMate:
      'Uwaga na ostatnią linię: król na {c} jest zamknięty przez własne piony. Wieża lub hetman na tej linii od razu daje mata.',
    smotheredMate:
      'Mat zduszony: król jest uwięziony przez własne figury, a skoczek przeskakuje każdą obronę.',
    'mateIn1.toi': 'Jest mat w jednym ruchu, i to dla ciebie.',
    'mateIn1.lui': 'Uwaga: przeciwnik ma mata w jednym ruchu.',
    'mateIn.toi': 'Masz wymuszonego mata w {n} ruchach{ligne}.',
    'mateIn.lui': 'Przeciwnik ma wymuszonego mata w {n} ruchach{ligne}.',
    'mateThreat.toi': 'Grozisz matem: jeśli przeciwnik go nie odeprze, to koniec.',
    'mateThreat.lui': 'Grozi ci mat: trzeba go natychmiast odeprzeć.',
    'sacrifice.perdant':
      'Poświęcenie na {c}: oddane {points} i nic w zamian. Silnik nie widzi ataku ani otwartej linii wartej tej straty.',
    'sacrifice.gagnant':
      'Poświęcenie na {c}: oddane {points}, i warto. To, co daje w zamian pozycja, waży więcej niż figura.',
    sacrifice:
      'Poświęcenie na {c}: oddane {points} za przewagę gdzie indziej: czas, otwarte linie, odsłoniętego króla.',
    promotion: 'Pion dochodzi na {c} i zmienia się w hetmana.',
    underPromotion: 'Słaba promocja w {p|acc}: hetman by się tu nie sprawdził.',
    enPassant: 'Bicie w przelocie: {c} bije piona, który właśnie ruszył się o dwa pola.',
    passedPawn:
      'Wolny pion na {c}: żaden pion przeciwnika już go nie zatrzyma. W końcówce to często rozstrzyga.',
    protectedPassedPawn:
      '**Broniony** wolny pion na {c}: wsparty innym pionem, to jeden z najlepszych atutów, jakie istnieją.',
    isolatedPawn:
      'Izolowany pion na {c}: żaden własny pion nigdy go nie obroni. To cel na dłuższą metę.',
    doubledPawns: 'Zdwojone piony na {c}: blokują się nawzajem.',
    backwardPawn:
      'Zacofany pion na {c}: żaden pion już go nie wesprze, a pole przed nim jest pod kontrolą.',
    outpost: 'Placówka na {c}: figurę wspiera pion i żaden pion przeciwnika jej nie przegoni.',
    'bishopPair.toi': 'Masz parę gońców: otwieraj pozycję, a będą warte coraz więcej.',
    'bishopPair.lui':
      'Przeciwnik ma parę gońców: trzymaj pozycję zamkniętą, inaczej będą warte coraz więcej.',
    'badBishop.toi': 'Zły goniec na {c}: twoje piony stoją na polach jego koloru i go duszą.',
    'badBishop.lui': 'Zły goniec na {c}: piony przeciwnika stoją na polach jego koloru i go duszą.',
    'openFile.toi': 'Twoja wieża na {c} zajmuje otwartą kolumnę, a to jej idealne miejsce.',
    'openFile.lui': 'Wieża przeciwnika na {c} zajmuje otwartą kolumnę, a to jej idealne miejsce.',
    semiOpenFile:
      'Półotwarta kolumna dla wieży na {c}: pion przeciwnika na tej kolumnie jest celem.',
    seventhRank: 'Wieża na siódmej linii, na {c}: zbiera piony i zamyka króla na ostatniej linii.',
    exposedKing:
      'Król przeciwnika na {c} jest odsłonięty. Pora prowadzić figury w jego stronę, zamiast liczyć materiał.',
    'exposedKing.subi': 'Twój król na {c} jest odsłonięty. Zabezpiecz go, zanim zaczniesz atak.',
    'kingSafety.toi': 'Twój król jest bezpieczny: możesz śmiało grać na skrzydłach.',
    'kingSafety.lui':
      'Król przeciwnika jest bezpieczny: bezpośredni atak na niego będzie kosztował.',
    development:
      'Figury wciąż na polach początkowych: {n} ({cases}). Wyprowadź je, zanim zaatakujesz.',
    'development.adverse':
      'Figury przeciwnika na polach wyjściowych: {n} ({cases}). Otwórz grę, zanim wyjdą.',
    'centreControl.toi': 'Panujesz w centrum: twoje figury mają więcej pól niż figury przeciwnika.',
    'centreControl.lui': 'Przeciwnik panuje w centrum: jego figury mają więcej pól niż twoje.',
    oppositeCastling:
      'Różnostronne roszady: ruszaj pionami na króla przeciwnika i licz tempa. To wyścig.',
    fianchetto: 'Goniec w fianchetto na {c}: kontroluje całą długą przekątną.',
    'opposition.toi': 'Masz opozycję: to król przeciwnika musi ustąpić.',
    'opposition.lui': 'Przeciwnik ma opozycję: to twój król będzie musiał ustąpić.',
    'rookBehindPasser.toi':
      'Twoja wieża na {c} stoi za wolnym pionem, dokładnie tam, gdzie powinna.',
    'rookBehindPasser.lui':
      'Wieża przeciwnika na {c} stoi za wolnym pionem, dokładnie tam, gdzie powinna.',
    'wrongBishop.toi':
      'Goniec złego koloru: twój nie kontroluje pola promocji, więc końcówka jest teoretycznie remisowa.',
    'wrongBishop.lui':
      'Goniec złego koloru: goniec przeciwnika nie kontroluje pola promocji, więc końcówka jest teoretycznie remisowa.',
    kingActivity: 'W końcówce idź królem do przodu: jest wart dodatkową lekką figurę.',
    zugzwang: 'Zugzwang: przeciwnik musi się ruszyć, a każdy ruch pogarsza jego pozycję.',
    blockade: 'Blokada na {c}: wolny pion przeciwnika stoi w miejscu.',
    'spaceAdvantage.toi': 'Masz więcej przestrzeni: unikaj wymian, przeciwnikowi brakuje pól.',
    'spaceAdvantage.lui':
      'Przeciwnik ma więcej przestrzeni: szukaj wymian, twoim figurom brakuje pól.',
    xRayAttack: 'Atak rentgenowski na {cases}.',
    connu: 'To wciąż znane ruchy: ta pozycja ma nazwę, {nom}.',
    mieux: 'Lepsze było {coup}.',
    exemple: 'Na przykład: {ligne}.',
    'suite.tuJoues': 'grasz {c}',
    'suite.ilJoue': 'przeciwnik gra {c}',
    'suite.tuReponds': 'odpowiadasz {c}',
    'suite.ilRepond': 'przeciwnik odpowiada {c}',
    cetaitMat: 'To był mat.',
    ceCoupPrend: 'Ten ruch bije {p|acc} na {c}.',
    'titre.brilliant': '{san} — genialnie!',
    'titre.great': '{san} — jedyny ruch, który trzyma.',
    'titre.best': '{san} — najlepszy ruch.',
    'titre.excellent': '{san} — znakomity.',
    'titre.good': '{san} — dobry ruch.',
    'titre.book': '{san} — ruch książkowy.',
    'titre.forced': '{san} — ruch wymuszony.',
    'titre.inaccuracy': '{san} — nieścisłość.',
    'titre.mistake': '{san} — błąd.',
    'titre.miss': '{san} — przegapiona okazja.',
    'titre.blunder': '{san} — gruby błąd: utracone punkty szans na wygraną: {n}.',
    'verdict.brilliant': 'Genialny',
    'verdict.great': 'Jedyny ruch',
    'verdict.best': 'Najlepszy ruch',
    'verdict.excellent': 'Znakomity',
    'verdict.good': 'Dobry ruch',
    'verdict.book': 'Ruch książkowy',
    'verdict.forced': 'Ruch wymuszony',
    'verdict.inaccuracy': 'Nieścisłość',
    'verdict.mistake': 'Błąd',
    'verdict.miss': 'Przegapiona okazja',
    'verdict.blunder': 'Gruby błąd',
    'apres.blancGagne': 'Po tym ruchu białe mają wygraną pozycję.',
    'apres.blancMieux': 'Po tym ruchu białe stoją wyraźnie lepiej.',
    'apres.blancLeger': 'Po tym ruchu białe stoją trochę lepiej.',
    'apres.egal': 'Po tym ruchu pozycja pozostaje równa.',
    'apres.noirLeger': 'Po tym ruchu czarne stoją trochę lepiej.',
    'apres.noirMieux': 'Po tym ruchu czarne stoją wyraźnie lepiej.',
    'apres.noirGagne': 'Po tym ruchu czarne mają wygraną pozycję.',
    'apres.matBlanc': 'Po tym ruchu białe wygrywają: mat w {n}.',
    'apres.matNoir': 'Po tym ruchu czarne wygrywają: mat w {n}.',
    'roque.petit.toi':
      'Twój król chowa się na skrzydle królewskim za pionami, a wieża wchodzi do gry przez centrum. To najbardziej opłacalny ruch debiutu: dwa problemy rozwiązane naraz.',
    'roque.petit.lui':
      'Król przeciwnika chowa się na skrzydle królewskim za pionami, a wieża wchodzi do gry przez centrum.',
    'roque.grand.toi':
      'Twój król chowa się na skrzydle hetmańskim za pionami, a wieża wchodzi do gry przez centrum. To najbardziej opłacalny ruch debiutu: dwa problemy rozwiązane naraz.',
    'roque.grand.lui':
      'Król przeciwnika chowa się na skrzydle hetmańskim za pionami, a wieża wchodzi do gry przez centrum.',
    'attaque.toi': 'Z {c} {p|twoj} atakuje {liste}.',
    'attaque.lui': 'Z {c} {p|nu} przeciwnika atakuje {liste}.',
    'centre.toi':
      'Ten ruch przejmuje kontrolę nad {cases} w centrum: przestrzeń decyduje o swobodzie twoich figur.',
    'centre.lui':
      'Ten ruch przejmuje kontrolę nad {cases} w centrum: przestrzeń decyduje o swobodzie figur przeciwnika.',
    'protege.toi': '{p|Twoj} na {c} chroni teraz {x}.',
    'protege.lui': '{p|Nu} przeciwnika na {c} chroni teraz {x}.',
    'reste.un.toi':
      'Kolejna figura w grze. Jedna została w domu: wyprowadź ją, zanim cokolwiek zaczniesz.',
    'reste.un.lui': 'Przeciwnik ma kolejną figurę w grze. Jedna została w domu.',
    'reste.toi':
      'Kolejna figura w grze. W domu zostało: {n}. Atak dwiema figurami prawie zawsze się nie udaje.',
    'reste.lui':
      'Przeciwnik ma kolejną figurę w grze. W domu zostało: {n}. Atak dwiema figurami prawie zawsze się nie udaje.',
    'ouvreLeFou.toi':
      'Ten ruch otwiera przekątną: twój goniec może stanąć na {c} i z bezpiecznego miejsca ostrzeliwać długą przekątną.',
    'ouvreLeFou.lui':
      'Ten ruch otwiera przekątną: goniec przeciwnika może stanąć na {c} i z bezpiecznego miejsca ostrzeliwać długą przekątną.',
    attente:
      'Ten ruch odbiera {c} figurom drugiej strony. To ruch wyczekujący: niczego nie tworzy, tylko zapobiega.',
    'soutien.toi':
      'Twój pion na {c} wspiera innego na {d}: dwa trzymające się piony są warte dużo więcej niż dwa odosobnione.',
    'soutien.lui':
      'Pion przeciwnika na {c} wspiera innego na {d}: dwa trzymające się piony są warte dużo więcej niż dwa odosobnione.',
    avance:
      'Ten pion idzie na {c} i zyskuje teren: każde zdobyte pole to jedno mniej dla figur drugiej strony.',
    prepare:
      'Ten pion przygotowuje teren bez ryzyka: otwiera pole dla swoich figur i zostaje poza zasięgiem.',
    'colonneLibre.toi': 'Kolumna {c} jest wolna przed twoją wieżą: tam jest najwięcej warta.',
    'colonneLibre.lui': 'Kolumna {c} jest wolna przed wieżą przeciwnika: tam jest najwięcej warta.',
    'prise.toi': 'Bijesz {p|acc} na {c}.',
    'prise.lui': 'Przeciwnik bije {p|twojego} na {c}.',
    'sansReprise.toi': 'Żadna figura przeciwnika nie może odbić na {c}.',
    'sansReprise.lui': 'Żadna z twoich figur nie może odbić na {c}.',
    'echange.toi':
      'Przeciwnik może odbić na {c} {liste}, ale to wymiana: {a|nu} za {b|acc}, materiał pozostaje równy.',
    'echange.lui':
      'Możesz odbić na {c} {liste}: to wymiana, {a|nu} za {b|acc}, materiał pozostaje równy.',
    'change.toi': 'Nawet jeśli przeciwnik odbije na {c}, zyskujesz: {a|nu} za {b|acc}.',
    'change.lui': 'Nawet jeśli odbijesz na {c}, przeciwnik zyskuje: {a|nu} za {b|acc}.',
    'bilan.ouverture': 'Debiut: {nom} ({eco}), zgodnie z teorią przez {n} półruchów.',
    'bilan.remarquables':
      'Godne uwagi ruchy: {n}. Znajdujesz możliwości, które wielu by przeoczyło.',
    'bilan.phase.opening': 'Błędy w debiucie: {n}. To tam jest ich najwięcej.',
    'bilan.phase.middlegame': 'Błędy w grze środkowej: {n}. To tam jest ich najwięcej.',
    'bilan.phase.endgame': 'Błędy w końcówce: {n}. To tam jest ich najwięcej.',
    'bilan.titre.tresHaut': 'Partia na bardzo wysokim poziomie: {pct}% dokładności.',
    'bilan.titre.belle': 'Ładna partia: {pct}% dokładności i mało straconego czasu.',
    'bilan.titre.inegale':
      'Nierówna partia: prawdziwe perełki, ale też grube błędy do poprawienia ({n}).',
    'bilan.titre.sansGaffe':
      'Żadnego grubego błędu: to podstawa, i udało się ją utrzymać. {pct}% dokładności.',
    'bilan.titre.progres': '{pct}% dokładności. Tu można szybko zrobić postępy.',
    'bilan.conseil.enPrise':
      'Dzisiejszy słaby punkt: wiszące figury. Przed każdym ruchem poświęć dwie sekundy na sprawdzenie, co atakuje przeciwnik.',
    'bilan.conseil.fourchette':
      'Widełki sporo cię kosztowały. Szukaj pól, z których skoczek dosięgnąłby dwóch twoich figur naraz.',
    'bilan.conseil.clouage':
      'Uwaga na związania: figura stojąca przed twoim królem lub hetmanem nie może się ruszyć, a każdy może ją atakować.',
    'bilan.conseil.couloir':
      'Ostatnia linia. Daj królowi pole ucieczki, gdy tylko wieże opuszczą ostatnią linię.',
    'bilan.conseil.ralentir':
      'Absolutny priorytet: zwolnić. Większość straconych punktów to zbyt szybkie ruchy w spokojnych pozycjach.',
    'bilan.conseil.calcul':
      'Ćwicz krótkie liczenie: zawsze dwa ruchy naprzód wystarczyłyby, by uniknąć większości tych błędów.',
    'bilan.conseil.continuer':
      'Tak trzymaj i dodaj kilka zadań taktycznych dziennie, by wyostrzyć wzrok.',
  },
}
