import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en espagnol. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'C', B: 'A', R: 'T', Q: 'D', K: 'R' },
  formes: {
    nu: formes('peón', 'caballo', 'alfil', 'torre', 'dama', 'rey', 'pieza'),
    el: formes('el peón', 'el caballo', 'el alfil', 'la torre', 'la dama', 'el rey', 'la pieza'),
    un: formes('un peón', 'un caballo', 'un alfil', 'una torre', 'una dama', 'un rey', 'una pieza'),
    clavado: formes('clavado', 'clavado', 'clavado', 'clavada', 'clavada', 'clavado', 'clavada'),
    atrapado: formes(
      'atrapado',
      'atrapado',
      'atrapado',
      'atrapada',
      'atrapada',
      'atrapado',
      'atrapada',
    ),
    cargado: formes(
      'sobrecargado',
      'sobrecargado',
      'sobrecargado',
      'sobrecargada',
      'sobrecargada',
      'sobrecargado',
      'sobrecargada',
    ),
  },
  points: { one: '{n} punto de material', other: '{n} puntos de material' },
  phrases: {
    cible: '{p|el} en {c}',
    avec: '{p|el} en {c}',
    defenseur: '{p|el} en {c}',
    et: ' y ',
    ou: ' o ',
    'pourquoi.deux': '{p|El} en {c} ataca a la vez {x} y {y}: uno de los dos cae.',
    'pourquoi.un': '{p|El} en {c} ataca {x}.',
    'pourquoi.defendu': ' Lo defiende {x}.',
    'mots.petitRoque': 'enroque corto: el rey se pone a salvo en el flanco de rey',
    'mots.grandRoque': 'enroque largo: el rey se pone a salvo en el flanco de dama',
    'mots.va': '{p|el} va a {c}',
    'mots.prend': '{p|el} captura en {c}',
    'mots.promotion': ' y se convierte en {p|un}',
    'mots.echec': ', con jaque',
    'mots.mat': ', y es jaque mate',
    'hangingPiece.toi':
      'Tu {p|nu} en {c} se queda sin defensa suficiente: caerá, y son {points} menos.',
    'hangingPiece.lui':
      'Su {p|nu} en {c} se queda sin defensa suficiente: caerá, y son {points} menos.',
    'hangingPiece.gain': '{p|El} rival en {c} está sin defensa: {points} por ganar.',
    'hangingPiece.perte': 'Tu {p|nu} en {c} está en peligro: {points} en juego.',
    fork: 'Horquilla: {p|el} en {c} ataca {n} piezas de golpe ({cases}). El rival no puede salvarlo todo.',
    'fork.subie': 'Horquilla: {p|el} en {c} ataca {n} piezas de golpe ({cases}).',
    'pin.absolu':
      'Clavada absoluta: {p|el} en {c} está {p|clavado} delante de su rey en {d}. No puede moverse en absoluto, así que se puede atacar con calma.',
    pin: 'Clavada: {p|el} en {c} no puede apartarse sin entregar {x}.',
    skewer: 'Enfilada: {p|el} en {c} tiene que apartarse, y al irse deja caer {x}.',
    'discoveredAttack.echec':
      'Jaque a la descubierta: al liberar {d}, se abre la línea de {p|el} en {c} hacia el rey. Hay que parar el jaque y nada más es posible.',
    discoveredAttack:
      'Ataque a la descubierta: la casilla {d}, ahora libre, abre la línea de {p|el} en {c} hacia {e}.',
    doubleCheck:
      '¡Jaque doble! Imposible capturar o interponer nada: el rey tiene que moverse, y punto.',
    removingTheDefender:
      'Eliminación del defensor: la captura en {c} quita al guardián de {cases}, que ahora se puede tomar.',
    overloadedPiece:
      '{p|El} en {c} está {p|cargado}: defiende a la vez {cases}. Ataca una de las dos y la otra cae.',
    trappedPiece:
      '{p|El} en {c} está {p|atrapado}: todas sus casillas de huida están cubiertas. No tiene salvación.',
    backRankMate:
      'Cuidado con el pasillo: el rey en {c} está encerrado por sus propios peones. Una torre o una dama en esa fila da mate al instante.',
    smotheredMate:
      'Mate de la coz: el rey es prisionero de sus propias piezas, y el caballo salta por encima de todas las defensas.',
    'mateIn1.toi': 'Hay mate en una jugada, y es para ti.',
    'mateIn1.lui': 'Cuidado: tu rival tiene mate en una jugada.',
    'mateIn.toi': 'Tienes un mate forzado en {n} jugadas{ligne}.',
    'mateIn.lui': 'Tu rival tiene un mate forzado en {n} jugadas{ligne}.',
    'mateThreat.toi': 'Amenazas mate: si el rival no lo para, se acabó.',
    'mateThreat.lui': 'Hay una amenaza de mate contra ti: hay que pararla de inmediato.',
    'sacrifice.perdant':
      'Sacrificio en {c}: {points} entregados y nada a cambio. El motor no ve ataque ni línea abierta que valga esa pérdida.',
    'sacrifice.gagnant':
      'Sacrificio en {c}: {points} entregados, y los vale: lo que la posición da a cambio pesa más que la pieza.',
    sacrifice:
      'Sacrificio en {c}: {points} entregados para ganar ventaja en otra parte: tiempo, líneas abiertas, un rey descubierto.',
    promotion: 'El peón llega a {c} y se convierte en dama.',
    underPromotion: 'Subpromoción a {p|nu}: la dama no serviría aquí.',
    enPassant: 'Captura al paso: {c} toma el peón que acababa de avanzar dos casillas.',
    passedPawn:
      'Peón pasado en {c}: ningún peón rival puede ya detenerlo. En el final suele ser decisivo.',
    protectedPassedPawn:
      'Peón pasado **protegido** en {c}: apoyado por otro peón, es una de las mejores bazas que existen.',
    isolatedPawn:
      'Peón aislado en {c}: ningún peón amigo podrá defenderlo jamás. Es un blanco a largo plazo.',
    doubledPawns: 'Peones doblados en {c}: se estorban el uno al otro.',
    backwardPawn:
      'Peón retrasado en {c}: ya no puede apoyarlo ningún peón y la casilla de delante está controlada.',
    outpost:
      'Puesto avanzado en {c}: la pieza está apoyada por un peón y ningún peón rival puede echarla.',
    'bishopPair.toi': 'Tienes la pareja de alfiles: abre la posición y valdrán cada vez más.',
    'bishopPair.lui':
      'Tu rival tiene la pareja de alfiles: mantén la posición cerrada o valdrán cada vez más.',
    'badBishop.toi': 'Alfil malo en {c}: tus peones ocupan las casillas de su color y lo ahogan.',
    'badBishop.lui': 'Alfil malo en {c}: sus peones ocupan las casillas de su color y lo ahogan.',
    'openFile.toi': 'Tu torre en {c} ocupa una columna abierta: es su lugar ideal.',
    'openFile.lui': 'Su torre en {c} ocupa una columna abierta: es su lugar ideal.',
    semiOpenFile:
      'Columna semiabierta para la torre en {c}: el peón rival de esa columna es un blanco.',
    seventhRank:
      'Torre en la séptima, en {c}: barre los peones y encierra al rey en su última fila.',
    exposedKing:
      'El rey rival en {c} está al descubierto. Es el momento de llevar piezas hacia él, más que de contar el material.',
    'exposedKing.subi':
      'Tu rey en {c} está al descubierto. Ponlo a salvo antes de lanzar un ataque.',
    'kingSafety.toi': 'Tu rey está bien resguardado: puedes jugar en los flancos sin miedo.',
    'kingSafety.lui':
      'El rey rival está bien resguardado: un ataque directo contra él saldrá caro.',
    development:
      'Quedan {n} piezas en su casilla inicial ({cases}). Sácalas antes de lanzar un ataque.',
    'development.adverse':
      'Al rival le quedan {n} piezas en su casilla inicial ({cases}). Abre el juego antes de que salgan.',
    'centreControl.toi': 'Dominas el centro: tus piezas tienen más casillas que las del rival.',
    'centreControl.lui': 'Tu rival domina el centro: sus piezas tienen más casillas que las tuyas.',
    oppositeCastling:
      'Enroques opuestos: lanza tus peones contra el rey rival y cuenta los tiempos. Es una carrera.',
    fianchetto: 'Alfil en fianchetto en {c}: domina toda la gran diagonal.',
    'opposition.toi': 'Tienes la oposición: es el rival quien debe ceder terreno con su rey.',
    'opposition.lui': 'Tu rival tiene la oposición: tu rey tendrá que ceder terreno.',
    'rookBehindPasser.toi': 'Tu torre en {c} está detrás del peón pasado, justo donde debe estar.',
    'rookBehindPasser.lui': 'Su torre en {c} está detrás del peón pasado, justo donde debe estar.',
    'wrongBishop.toi':
      'Alfil del color equivocado: el tuyo no controla la casilla de promoción, el final es tablas en teoría.',
    'wrongBishop.lui':
      'Alfil del color equivocado: el suyo no controla la casilla de promoción, el final es tablas en teoría.',
    kingActivity: 'En el final, avanza tu rey: vale por una pieza menor más.',
    zugzwang: 'Zugzwang: el rival está obligado a jugar, y cualquier jugada empeora su posición.',
    blockade: 'Bloqueo en {c}: el peón pasado rival queda parado en seco.',
    'spaceAdvantage.toi': 'Tienes más espacio: evita los cambios, al rival le faltan casillas.',
    'spaceAdvantage.lui':
      'Tu rival tiene más espacio: busca los cambios, a tus piezas les faltan casillas.',
    xRayAttack: 'Ataque de rayos X sobre {cases}.',
    connu: 'Sigues en las jugadas conocidas: esta posición tiene nombre, {nom}.',
    mieux: 'Era mejor {coup}.',
    exemple: 'Por ejemplo: {ligne}.',
    'suite.tuJoues': 'juegas {c}',
    'suite.ilJoue': 'juega {c}',
    'suite.tuReponds': 'respondes {c}',
    'suite.ilRepond': 'responde {c}',
    cetaitMat: 'Era mate.',
    ceCoupPrend: 'Esta jugada captura {p|el} en {c}.',
    'titre.brilliant': '{san} — ¡brillante!',
    'titre.great': '{san} — la única jugada que aguanta.',
    'titre.best': '{san} — la mejor jugada.',
    'titre.excellent': '{san} — excelente.',
    'titre.good': '{san} — buena jugada.',
    'titre.book': '{san} — teoría de aperturas.',
    'titre.forced': '{san} — jugada forzada.',
    'titre.inaccuracy': '{san} — imprecisión.',
    'titre.mistake': '{san} — error.',
    'titre.miss': '{san} — ocasión perdida.',
    'titre.blunder': '{san} — error grave: {n} puntos de probabilidad de victoria perdidos.',
    'verdict.brilliant': 'Brillante',
    'verdict.great': 'Jugada única',
    'verdict.best': 'La mejor jugada',
    'verdict.excellent': 'Excelente',
    'verdict.good': 'Buena jugada',
    'verdict.book': 'Teoría',
    'verdict.forced': 'Forzada',
    'verdict.inaccuracy': 'Imprecisión',
    'verdict.mistake': 'Error',
    'verdict.miss': 'Ocasión perdida',
    'verdict.blunder': 'Error grave',
    'apres.blancGagne': 'Tras esta jugada, las blancas tienen posición ganadora.',
    'apres.blancMieux': 'Tras esta jugada, las blancas están claramente mejor.',
    'apres.blancLeger': 'Tras esta jugada, las blancas están un poco mejor.',
    'apres.egal': 'Tras esta jugada, la posición sigue igualada.',
    'apres.noirLeger': 'Tras esta jugada, las negras están un poco mejor.',
    'apres.noirMieux': 'Tras esta jugada, las negras están claramente mejor.',
    'apres.noirGagne': 'Tras esta jugada, las negras tienen posición ganadora.',
    'apres.matBlanc': 'Tras esta jugada, las blancas ganan: mate en {n}.',
    'apres.matNoir': 'Tras esta jugada, las negras ganan: mate en {n}.',
    'roque.petit.toi':
      'Tu rey se pone a salvo en el flanco de rey, detrás de sus peones, y tu torre entra en juego por el centro. Es la jugada más rentable de la apertura: dos problemas resueltos de golpe.',
    'roque.petit.lui':
      'Su rey se pone a salvo en el flanco de rey, detrás de sus peones, y su torre entra en juego por el centro.',
    'roque.grand.toi':
      'Tu rey se pone a salvo en el flanco de dama, detrás de sus peones, y tu torre entra en juego por el centro. Es la jugada más rentable de la apertura: dos problemas resueltos de golpe.',
    'roque.grand.lui':
      'Su rey se pone a salvo en el flanco de dama, detrás de sus peones, y su torre entra en juego por el centro.',
    'attaque.toi': 'Desde {c}, tu {p|nu} ataca {liste}.',
    'attaque.lui': 'Desde {c}, su {p|nu} ataca {liste}.',
    'centre.toi':
      'Esta jugada toma el control de {cases} en el centro: el espacio decide la libertad de tus piezas.',
    'centre.lui':
      'Esta jugada toma el control de {cases} en el centro: el espacio decide la libertad de sus piezas.',
    'protege.toi': 'Tu {p|nu} en {c} protege ahora {x}.',
    'protege.lui': 'Su {p|nu} en {c} protege ahora {x}.',
    'reste.un.toi': 'Una pieza más en juego. Te queda una en casa: sácala antes de lanzar nada.',
    'reste.un.lui': 'Una pieza más en su juego. Le queda una en casa.',
    'reste.toi':
      'Una pieza más en juego. Te quedan {n} en casa: un ataque con dos piezas fracasa casi siempre.',
    'reste.lui':
      'Una pieza más en su juego. Le quedan {n} en casa: un ataque con dos piezas fracasa casi siempre.',
    'ouvreLeFou.toi':
      'Esta jugada abre la diagonal: tu alfil puede ir a {c} y barrer la gran diagonal desde un lugar seguro.',
    'ouvreLeFou.lui':
      'Esta jugada abre la diagonal: su alfil puede ir a {c} y barrer la gran diagonal desde un lugar seguro.',
    attente:
      'Esta jugada quita {c} a las piezas rivales. Es una jugada de espera: no crea nada, impide.',
    'soutien.toi':
      'Tu peón en {c} apoya a otro en {d}: dos peones que se sostienen valen mucho más que dos peones aislados.',
    'soutien.lui':
      'Su peón en {c} apoya a otro en {d}: dos peones que se sostienen valen mucho más que dos peones aislados.',
    avance:
      'Este peón avanza a {c} y gana terreno: cada casilla ganada es una menos para las piezas rivales.',
    prepare:
      'Este peón prepara el terreno sin exponerse: abre una casilla a sus piezas sin ponerse a tiro.',
    'colonneLibre.toi': 'La columna {c} está despejada delante de tu torre: ahí es donde más vale.',
    'colonneLibre.lui': 'La columna {c} está despejada delante de su torre: ahí es donde más vale.',
    'prise.toi': 'Capturas {p|el} en {c}.',
    'prise.lui': 'Tu rival captura tu {p|nu} en {c}.',
    'sansReprise.toi': 'Ninguna pieza rival puede recapturar en {c}.',
    'sansReprise.lui': 'Ninguna de tus piezas puede recapturar en {c}.',
    'echange.toi':
      'Tu rival puede recapturar en {c} con {liste}, pero es un cambio: {a|nu} por {b|nu}, el material sigue igualado.',
    'echange.lui':
      'Puedes recapturar en {c} con {liste}: es un cambio, {a|nu} por {b|nu}, el material sigue igualado.',
    'change.toi': 'Aunque tu rival recapture en {c}, sales ganando: {a|nu} por {b|nu}.',
    'change.lui': 'Aunque recaptures en {c}, tu rival sale ganando: {a|nu} por {b|nu}.',
    'bilan.ouverture': 'Has jugado {nom} ({eco}), seguida durante {n} medias jugadas.',
    'bilan.remarquables':
      'Jugadas notables: {n}. Has encontrado recursos que muchos pasarían por alto.',
    'bilan.phase.opening': '{n} de tus errores se concentran en la apertura.',
    'bilan.phase.middlegame': '{n} de tus errores se concentran en el medio juego.',
    'bilan.phase.endgame': '{n} de tus errores se concentran en el final.',
    'bilan.titre.tresHaut': 'Partida de altísimo nivel: {pct} % de precisión.',
    'bilan.titre.belle': 'Buena partida: {pct} % de precisión y poco tiempo perdido.',
    'bilan.titre.inegale':
      'Partida con altibajos: verdaderos hallazgos, pero con errores graves por corregir ({n}).',
    'bilan.titre.sansGaffe':
      'Ningún error grave: es la base, y la has mantenido. {pct} % de precisión.',
    'bilan.titre.progres': '{pct} % de precisión. Aquí hay margen para progresar rápido.',
    'bilan.conseil.enPrise':
      'Tu punto débil de hoy: las piezas sin defensa. Antes de cada jugada, tómate dos segundos para ver qué ataca el rival.',
    'bilan.conseil.fourchette':
      'Las horquillas te han salido caras. Localiza las casillas desde las que un caballo alcanzaría dos de tus piezas a la vez.',
    'bilan.conseil.clouage':
      'Cuidado con las clavadas: una pieza delante de tu rey o de tu dama ya no puede moverse, y todos pueden atacarla.',
    'bilan.conseil.couloir':
      'El pasillo. Dale una casilla de aire a tu rey en cuanto tus torres dejen la última fila.',
    'bilan.conseil.ralentir':
      'Prioridad absoluta: ir más despacio. La mayoría de tus puntos perdidos vienen de jugadas demasiado rápidas en posiciones tranquilas.',
    'bilan.conseil.calcul':
      'Trabaja el cálculo corto: dos jugadas de antelación, siempre, bastarían para evitar la mayoría de estos errores.',
    'bilan.conseil.continuer':
      'Sigue así y añade unos cuantos puzles tácticos diarios para afinar la vista.',
  },
}
