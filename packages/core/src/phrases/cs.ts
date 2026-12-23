import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en tchèque. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'J', B: 'S', R: 'V', Q: 'D', K: 'K' },
  formes: {
    nu: formes('pěšec', 'jezdec', 'střelec', 'věž', 'dáma', 'král', 'figura'),
    acc: formes('pěšce', 'jezdce', 'střelce', 'věž', 'dámu', 'krále', 'figuru'),
    gen: formes('pěšce', 'jezdce', 'střelce', 'věže', 'dámy', 'krále', 'figury'),
    instr: formes('pěšcem', 'jezdcem', 'střelcem', 'věží', 'dámou', 'králem', 'figurou'),
    tvuj: formes(
      'tvůj pěšec',
      'tvůj jezdec',
      'tvůj střelec',
      'tvá věž',
      'tvá dáma',
      'tvůj král',
      'tvá figura',
    ),
    tveho: formes(
      'tvého pěšce',
      'tvého jezdce',
      'tvého střelce',
      'tvou věž',
      'tvou dámu',
      'tvého krále',
      'tvou figuru',
    ),
    vazan: formes('vázaný', 'vázaný', 'vázaný', 'vázaná', 'vázaná', 'vázaný', 'vázaná'),
    pretizen: formes(
      'přetížený',
      'přetížený',
      'přetížený',
      'přetížená',
      'přetížená',
      'přetížený',
      'přetížená',
    ),
    chycen: formes('chycený', 'chycený', 'chycený', 'chycená', 'chycená', 'chycený', 'chycená'),
  },
  points: {
    one: '{n} bod materiálu',
    few: '{n} body materiálu',
    many: '{n} bodu materiálu',
    other: '{n} bodů materiálu',
  },
  phrases: {
    cible: '{p|acc} na {c}',
    avec: '{p|instr} z {c}',
    defenseur: '{p|nu} na {c}',
    et: ' a ',
    ou: ' nebo ',
    'pourquoi.deux': '{p|Nu} na {c} útočí zároveň na {x} a na {y}: jedno z toho padne.',
    'pourquoi.un': '{p|Nu} na {c} útočí na {x}.',
    'pourquoi.defendu': ' Toto pole kryje {x}.',
    'mots.petitRoque': 'malá rošáda: král se schová na královském křídle',
    'mots.grandRoque': 'velká rošáda: král se schová na dámském křídle',
    'mots.va': '{p|nu} jde na {c}',
    'mots.prend': '{p|nu} bere na {c}',
    'mots.promotion': ' a promění se v {p|acc}',
    'mots.echec': ', se šachem',
    'mots.mat': ', a je to mat',
    'hangingPiece.toi': '{p|Tvuj} na {c} nemá dost krytí a padne: ztráta: {points}.',
    'hangingPiece.lui':
      'Soupeřova figura na {c} ({p|nu}) nemá dost krytí a padne: ztráta: {points}.',
    'hangingPiece.gain': 'Soupeřova figura na {c} ({p|nu}) není krytá: dá se získat {points}.',
    'hangingPiece.perte': '{p|Tvuj} na {c} je v ohrožení: v sázce: {points}.',
    fork: 'Vidlička: {p|nu} na {c} útočí najednou na více figur, celkem {n} ({cases}). Všechno soupeř nezachrání.',
    'fork.subie': 'Vidlička: {p|nu} na {c} útočí najednou na více figur, celkem {n} ({cases}).',
    'pin.absolu':
      'Absolutní vazba: {p|nu} na {c} je {p|vazan}, protože za ním stojí vlastní král na {d}. Táhnout vůbec nemůže, takže se dá v klidu napadnout.',
    pin: 'Vazba: {p|nu} na {c} nemůže odejít, aniž by to stálo {x}.',
    skewer: 'Rentgen: {p|nu} na {c} musí ustoupit a tím vydá {x}.',
    'discoveredAttack.echec':
      'Odtažný šach: uvolněním pole {d} se otevřela linie {p|gen} na {c} ke králi. Je nutné bránit šach, nic jiného nejde.',
    discoveredAttack: 'Odtažný útok: uvolněné pole {d} otevírá linii {p|gen} na {c} k poli {e}.',
    doubleCheck: 'Dvojitý šach! Nejde brát ani se zakrýt: král musí táhnout, a hotovo.',
    removingTheDefender:
      'Odstranění obránce: braní na {c} připraví o krytí {cases}, teď se tam dá brát.',
    overloadedPiece:
      '{p|Nu} na {c} je {p|pretizen}: kryje zároveň {cases}. Napadni jedno z polí a druhé padne.',
    trappedPiece:
      '{p|Nu} na {c} je {p|chycen}: všechna úniková pole jsou pod kontrolou. Záchrana neexistuje.',
    backRankMate:
      'Pozor na poslední řadu: krále na {c} zavřeli vlastní pěšci. Věž nebo dáma na téhle řadě dává okamžitě mat.',
    smotheredMate:
      'Dušený mat: král je zavřený vlastními figurami a jezdec přeskočí každou obranu.',
    'mateIn1.toi': 'Je tu mat jedním tahem a je tvůj.',
    'mateIn1.lui': 'Pozor: soupeř má mat jedním tahem.',
    'mateIn.toi': 'Máš vynucený mat, počet tahů: {n}{ligne}.',
    'mateIn.lui': 'Soupeř má vynucený mat, počet tahů: {n}{ligne}.',
    'mateThreat.toi': 'Hrozíš matem: když se soupeř neubrání, je konec.',
    'mateThreat.lui': 'Hrozí ti mat: je nutné se hned bránit.',
    'sacrifice.perdant':
      'Oběť na {c}: cena: {points}, a nic za to. Engine nevidí útok ani otevřenou linii, která by za to stála.',
    'sacrifice.gagnant':
      'Oběť na {c}: cena: {points}, a vyplatí se. To, co pozice vrací, váží víc než figura.',
    sacrifice:
      'Oběť na {c}: cena: {points} výměnou za výhodu jinde, třeba čas, otevřené linie, odkrytý král.',
    promotion: 'Pěšec dojde na {c} a stane se dámou.',
    underPromotion: 'Slabší proměna v {p|acc}: dáma by tu nestačila.',
    enPassant: 'Braní mimochodem: na {c} bere pěšce, který právě postoupil o dvě pole.',
    passedPawn:
      'Volný pěšec na {c}: žádný soupeřův pěšec ho už nezastaví. V koncovce to často rozhoduje.',
    protectedPassedPawn:
      '**Krytý** volný pěšec na {c}: podpírá ho jiný pěšec, je to jeden z nejlepších trumfů.',
    isolatedPawn:
      'Izolovaný pěšec na {c}: žádný vlastní pěšec ho nikdy nepokryje. Je to dlouhodobý cíl.',
    doubledPawns: 'Zdvojení pěšci na {c}: překážejí si navzájem.',
    backwardPawn:
      'Opožděný pěšec na {c}: žádný pěšec ho už nepodpoří a pole před ním je pod kontrolou.',
    outpost: 'Předsunuté pole {c}: figuru drží pěšec a žádný soupeřův pěšec ji nevyžene.',
    'bishopPair.toi': 'Máš dvojici střelců: otevírej pozici a budou mít čím dál větší cenu.',
    'bishopPair.lui':
      'Soupeř má dvojici střelců: drž pozici zavřenou, jinak budou mít čím dál větší cenu.',
    'badBishop.toi': 'Špatný střelec na {c}: tví pěšci stojí na polích jeho barvy a dusí ho.',
    'badBishop.lui': 'Špatný střelec na {c}: soupeřovi pěšci stojí na polích jeho barvy a dusí ho.',
    'openFile.toi': 'Tvá věž na {c} drží otevřený sloupec, své ideální místo.',
    'openFile.lui': 'Soupeřova věž na {c} drží otevřený sloupec, své ideální místo.',
    semiOpenFile: 'Polootevřený sloupec pro věž na {c}: soupeřův pěšec na něm je cíl.',
    seventhRank: 'Věž na sedmé řadě, na {c}: sbírá pěšce a zavírá krále na poslední řadě.',
    exposedKing: 'Soupeřův král na {c} je odkrytý. Je čas vést k němu figury, ne počítat materiál.',
    'exposedKing.subi': 'Tvůj král na {c} je odkrytý. Než zaútočíš, ukliď ho do bezpečí.',
    'kingSafety.toi': 'Tvůj král je v bezpečí: můžeš v klidu hrát na křídlech.',
    'kingSafety.lui': 'Soupeřův král je v bezpečí: přímý útok na něj přijde draho.',
    development: 'Figury stále na výchozích polích: {n} ({cases}). Vyviň je, než zaútočíš.',
    'development.adverse':
      'Soupeřovy figury stále na výchozích polích: {n} ({cases}). Otevři hru, dokud nevyšly.',
    'centreControl.toi': 'Ovládáš centrum: tvé figury mají víc polí než soupeřovy.',
    'centreControl.lui': 'Soupeř ovládá centrum: jeho figury mají víc polí než tvé.',
    oppositeCastling:
      'Rošády na opačné strany: žeň pěšce na soupeřova krále a počítej tempa. Je to závod.',
    fianchetto: 'Střelec ve fianchettu na {c}: ovládá celou dlouhou diagonálu.',
    'opposition.toi': 'Máš opozici: ustoupit musí soupeřův král.',
    'opposition.lui': 'Soupeř má opozici: ustoupit bude muset tvůj král.',
    'rookBehindPasser.toi': 'Tvá věž na {c} stojí za volným pěšcem, přesně tam, kde má být.',
    'rookBehindPasser.lui': 'Soupeřova věž na {c} stojí za volným pěšcem, přesně tam, kde má být.',
    'wrongBishop.toi':
      'Střelec špatné barvy: tvůj neovládá pole proměny, koncovka je teoreticky remíza.',
    'wrongBishop.lui':
      'Střelec špatné barvy: soupeřův neovládá pole proměny, koncovka je teoreticky remíza.',
    kingActivity: 'V koncovce veď krále dopředu: má cenu lehké figury navíc.',
    zugzwang: 'Zugzwang: soupeř musí táhnout a každý tah jeho pozici zhorší.',
    blockade: 'Blokáda na {c}: soupeřův volný pěšec stojí na místě.',
    'spaceAdvantage.toi': 'Máš víc prostoru: vyhýbej se výměnám, soupeři chybí pole.',
    'spaceAdvantage.lui': 'Soupeř má víc prostoru: hledej výměny, tvým figurám chybí pole.',
    xRayAttack: 'Rentgenový útok na {cases}.',
    connu: 'Pořád jsou to známé tahy: pozice má jméno, {nom}.',
    mieux: 'Lepší bylo {coup}.',
    exemple: 'Například: {ligne}.',
    'suite.tuJoues': 'hraješ {c}',
    'suite.ilJoue': 'soupeř hraje {c}',
    'suite.tuReponds': 'odpovíš {c}',
    'suite.ilRepond': 'soupeř odpoví {c}',
    cetaitMat: 'Byl to mat.',
    ceCoupPrend: 'Tenhle tah bere {p|acc} na {c}.',
    'titre.brilliant': '{san} — skvělé!',
    'titre.great': '{san} — jediný tah, který drží.',
    'titre.best': '{san} — nejlepší tah.',
    'titre.excellent': '{san} — výborné.',
    'titre.good': '{san} — dobrý tah.',
    'titre.book': '{san} — knižní tah.',
    'titre.forced': '{san} — vynucený tah.',
    'titre.inaccuracy': '{san} — nepřesnost.',
    'titre.mistake': '{san} — chyba.',
    'titre.miss': '{san} — promarněná příležitost.',
    'titre.blunder': '{san} — hrubá chyba: ztracené body šance na výhru: {n}.',
    'verdict.brilliant': 'Skvělé',
    'verdict.great': 'Jediný tah',
    'verdict.best': 'Nejlepší tah',
    'verdict.excellent': 'Výborné',
    'verdict.good': 'Dobrý tah',
    'verdict.book': 'Knižní tah',
    'verdict.forced': 'Vynucený tah',
    'verdict.inaccuracy': 'Nepřesnost',
    'verdict.mistake': 'Chyba',
    'verdict.miss': 'Promarněná příležitost',
    'verdict.blunder': 'Hrubá chyba',
    'apres.blancGagne': 'Po tomhle tahu má bílý vyhranou pozici.',
    'apres.blancMieux': 'Po tomhle tahu stojí bílý jasně lépe.',
    'apres.blancLeger': 'Po tomhle tahu stojí bílý o něco lépe.',
    'apres.egal': 'Po tomhle tahu zůstává pozice vyrovnaná.',
    'apres.noirLeger': 'Po tomhle tahu stojí černý o něco lépe.',
    'apres.noirMieux': 'Po tomhle tahu stojí černý jasně lépe.',
    'apres.noirGagne': 'Po tomhle tahu má černý vyhranou pozici.',
    'apres.matBlanc': 'Po tomhle tahu bílý vyhrává: mat, počet tahů: {n}.',
    'apres.matNoir': 'Po tomhle tahu černý vyhrává: mat, počet tahů: {n}.',
    'roque.petit.toi':
      'Tvůj král se schová na královském křídle za své pěšce a věž vstoupí do hry přes centrum. Nejvýnosnější tah zahájení: dva problémy vyřešené najednou.',
    'roque.petit.lui':
      'Soupeřův král se schová na královském křídle za své pěšce a věž vstoupí do hry přes centrum.',
    'roque.grand.toi':
      'Tvůj král se schová na dámském křídle za své pěšce a věž vstoupí do hry přes centrum. Nejvýnosnější tah zahájení: dva problémy vyřešené najednou.',
    'roque.grand.lui':
      'Soupeřův král se schová na dámském křídle za své pěšce a věž vstoupí do hry přes centrum.',
    'attaque.toi': 'Z pole {c} {p|tvuj} útočí na {liste}.',
    'attaque.lui': 'Z pole {c} soupeřova figura ({p|nu}) útočí na {liste}.',
    'centre.toi':
      'Tenhle tah bere pod kontrolu {cases} v centru: prostor rozhoduje o volnosti tvých figur.',
    'centre.lui':
      'Tenhle tah bere pod kontrolu {cases} v centru: prostor rozhoduje o volnosti soupeřových figur.',
    'protege.toi': '{p|Tvuj} na {c} teď kryje {x}.',
    'protege.lui': 'Soupeřova figura na {c} ({p|nu}) teď kryje {x}.',
    'reste.un.toi': 'Další figura ve hře. Doma zbývá jedna: vyviň ji, než něco začneš.',
    'reste.un.lui': 'Soupeř má další figuru ve hře. Doma mu zbývá jedna.',
    'reste.toi':
      'Další figura ve hře. Doma ještě zbývá: {n}. Útok dvěma figurami skoro vždycky selže.',
    'reste.lui':
      'Soupeř má další figuru ve hře. Doma ještě zbývá: {n}. Útok dvěma figurami skoro vždycky selže.',
    'ouvreLeFou.toi':
      'Tenhle tah otevírá diagonálu: tvůj střelec může jít na {c} a z bezpečného místa ovládat dlouhou diagonálu.',
    'ouvreLeFou.lui':
      'Tenhle tah otevírá diagonálu: soupeřův střelec může jít na {c} a z bezpečného místa ovládat dlouhou diagonálu.',
    attente: 'Tenhle tah bere {c} figurám druhé strany. Je to vyčkávací tah: nic nevytváří, brání.',
    'soutien.toi':
      'Tvůj pěšec na {c} podpírá dalšího na {d}: dva pěšci, kteří se drží, mají mnohem větší cenu než dva izolovaní.',
    'soutien.lui':
      'Soupeřův pěšec na {c} podpírá dalšího na {d}: dva pěšci, kteří se drží, mají mnohem větší cenu než dva izolovaní.',
    avance:
      'Tenhle pěšec postupuje na {c} a získává prostor: každé získané pole chybí figurám druhé strany.',
    prepare:
      'Tenhle pěšec připravuje půdu bez rizika: otevírá pole svým figurám a zůstává mimo dosah.',
    'colonneLibre.toi': 'Sloupec {c} je před tvou věží volný: tam má největší cenu.',
    'colonneLibre.lui': 'Sloupec {c} je před soupeřovou věží volný: tam má největší cenu.',
    'prise.toi': 'Bereš {p|acc} na {c}.',
    'prise.lui': 'Soupeř bere {p|tveho} na {c}.',
    'sansReprise.toi': 'Žádná soupeřova figura nemůže na {c} vzít zpět.',
    'sansReprise.lui': 'Žádná tvá figura nemůže na {c} vzít zpět.',
    'echange.toi':
      'Soupeř může na {c} vzít zpět {liste}, ale je to výměna: {a|nu} za {b|acc}, materiál zůstává vyrovnaný.',
    'echange.lui':
      'Můžeš na {c} vzít zpět {liste}: je to výměna, {a|nu} za {b|acc}, materiál zůstává vyrovnaný.',
    'change.toi': 'I když soupeř na {c} vezme zpět, získáváš ty: {a|nu} za {b|acc}.',
    'change.lui': 'I když na {c} vezmeš zpět, získává soupeř: {a|nu} za {b|acc}.',
    'bilan.ouverture': 'Zahájení: {nom} ({eco}), půltahů podle teorie: {n}.',
    'bilan.remarquables': 'Pozoruhodné tahy: {n}. Našly se možnosti, které by mnozí přehlédli.',
    'bilan.phase.opening': 'Nejvíc chyb v zahájení: {n}.',
    'bilan.phase.middlegame': 'Nejvíc chyb ve střední hře: {n}.',
    'bilan.phase.endgame': 'Nejvíc chyb v koncovce: {n}.',
    'bilan.titre.tresHaut': 'Partie na velmi vysoké úrovni: přesnost {pct} %.',
    'bilan.titre.belle': 'Dobrá partie: přesnost {pct} % a málo ztraceného času.',
    'bilan.titre.inegale':
      'Kolísavá partie: opravdové nálezy, ale i hrubé chyby, na kterých je třeba pracovat ({n}).',
    'bilan.titre.sansGaffe': 'Žádná hrubá chyba: to je základ a ten vydržel. Přesnost {pct} %.',
    'bilan.titre.progres': 'Přesnost {pct} %. Tady se dá rychle zlepšit.',
    'bilan.conseil.enPrise':
      'Dnešní slabina: nekryté figury. Před každým tahem si vezmi dvě vteřiny a podívej se, na co soupeř útočí.',
    'bilan.conseil.fourchette':
      'Vidličky tě přišly draho. Hledej pole, ze kterých by jezdec dosáhl na dvě tvé figury najednou.',
    'bilan.conseil.clouage':
      'Pozor na vazby: figura před tvým králem nebo dámou už nemůže táhnout a každý ji může napadnout.',
    'bilan.conseil.couloir':
      'Poslední řada. Dej králi únikové pole, jakmile věže opustí poslední řadu.',
    'bilan.conseil.ralentir':
      'Nejdůležitější: zpomal. Většina ztracených bodů jde za příliš rychlými tahy v klidných pozicích.',
    'bilan.conseil.calcul':
      'Trénuj krátký propočet: vždycky dva tahy dopředu, a většina těchhle chyb zmizí.',
    'bilan.conseil.continuer':
      'Jen tak dál a přidej každý den pár taktických úloh, ať máš bystřejší oko.',
  },
}
