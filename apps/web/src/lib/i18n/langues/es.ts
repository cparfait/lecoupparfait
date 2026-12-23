/**
 * Español.
 *
 * Le castillan est la deuxième langue du jeu après l'anglais — l'Espagne,
 * l'Argentine, le Pérou, Cuba et le Mexique comptent parmi les fédérations les
 * plus actives. Traduction complète.
 *
 * Le vouvoiement est écarté : le français tutoie le lecteur d'un bout à l'autre
 * de l'application, et la même main tendue en espagnol se dit « tú ».
 */

import type { Traduction } from '../dictionary.ts'

export const es: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Encuéntralo. Siempre.',
    description:
      'La plataforma de ajedrez libre: lecciones guiadas con voz, análisis explicado jugada a jugada, partidas contra el ordenador o entre amigos. Gratis, sin publicidad, sin cuenta obligatoria.',
  },

  nav: {
    restOfSection: 'El resto de la sección {rubrique}',
    home: 'Inicio',
    play: 'Jugar',
    career: 'Carrera',
    careerHint: 'Doce capítulos, de la primera jugada a la primera victoria clara',
    puzzles: 'Problemas',
    openings: 'Aperturas',
    endgames: 'Finales',
    analysis: 'Análisis',
    vision: 'Visión',
    glossary: 'Glosario',
    glossaryIntro:
      '{n} términos definidos con palabras sencillas: las reglas, el material, las fases de la partida y los motivos que el entrenador sabe reconocer y nombrar en tus partidas. {illustres} se muestran en un tablero: su nombre lleva un punto. El altavoz, a la derecha de cada palabra, lee la definición en voz alta.',
    famRegles: 'Reglas',
    famPieces: 'Piezas y material',
    famPhases: 'Fases de la partida',
    famEvaluation: 'Evaluación y juego',
    famMotifs: 'Motivos tácticos',
    leaderboard: 'Clasificación',
    friends: 'Amigos',
    editor: 'Editor',
    studies: 'Estudios',
    settings: 'Preferencias',
    signIn: 'Iniciar sesión',
    signUp: 'Crear una cuenta',
    signOut: 'Cerrar sesión',
    menu: 'Menú',
    community: 'Comunidad',
    tools: 'Herramientas',
    more: 'Más',
    moreHint: 'Comunidad, herramientas, cuenta y ajustes',
    account: 'Cuenta',
    about: 'Acerca de',
    credits: 'Créditos y licencias',
    installDesktop: 'Instalar en el ordenador',
    privacy: 'Privacidad',
    admin: 'Administración',
    updatesAvailable: '{n} actualización(es) disponible(s)',
    vsComputer: 'Contra el ordenador',
    vsFriend: 'Contra alguien',
    lichess: 'Contra alguien de Lichess',
    localGame: 'Dos en esta pantalla',
    correspondence: 'Mis partidas por correspondencia',
    tournaments: 'Torneos',
    watch: 'Ver una partida',
    lessons: 'Lecciones guiadas',
    palier: 'Tu nivel',
    principes: 'Principios y recordatorio',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Reto del día',
    analyseGame: 'Analizar una partida',
    stats: 'Estadísticas',
    myProfile: 'Mi perfil',
    clock: 'Reloj',
    eloCalculator: 'Calculadora Elo',
    draw: 'Sorteo',
    arbiter: 'Guía de arbitraje',
    vsComputerHint: '20 niveles, 7 personalidades',
    vsFriendHint: 'un enlace, o varios días por jugada',
    lichessHint: 'rivales reales, a cualquier hora',
    localGameHint: 'dos personas, un solo dispositivo',
    clockHint: 'el reloj de tu partida en tablero real',
    eloCalculatorHint: 'lo que un torneo te da o te quita',
    drawHint: 'colores, emparejamientos, orden de salida',
    arbiterHint: 'las reglas que se discuten, en una página',
    correspondenceHint: 'las partidas en las que te toca',
    tournamentsHint: 'una arena: se entra y se sale cuando se quiere',
    leaderboardHint: 'quién juega aquí, y a qué nivel',
    friendsHint: 'tu agenda y los retos recibidos',
    statsHint: 'lo que tus partidas dicen de tu juego',
    watchHint: 'las partidas en curso',
    lessonsHint: '{n} lecciones, de cero al repertorio',
    palierHint: 'lo que te cuesta puntos a tu nivel',
    principesHint: 'el recordatorio de antes de cada jugada, y los principios',
    openingsHint: '3810 aperturas con nombre',
    endgamesHint: '3568 posiciones clasificadas',
    visionHint: 'reconocer las casillas de un vistazo',
    glossaryHint: 'el vocabulario, explicado',
    puzzlesHint: 'táctica, a tu nivel',
    puzzleRushHint: 'todos los que puedas, contrarreloj',
    puzzleDuel: 'Duelo de puzles',
    puzzleDuelHint: 'contra una amistad, en tres minutos',
    dailyChallengeHint: 'la misma posición para todos',
    analyseGameHint: 'jugada a jugada, con las razones',
    studiesHint: 'tus posiciones anotadas',
    editorHint: 'componer una posición',
    levelTest: 'Prueba de nivel',
    levelTestHint: 'seis minutos para saber dónde estás',
    progress: 'Progresar',
    listen: 'Escuchar el programa',
    listenHint: 'las lecciones leídas en voz alta',
    groupLearn: 'Aprender',
    groupTrain: 'Entrenar',
    groupReference: 'Referencias',
  },

  home: {
    statsLevels: 'niveles de rivales, de {min} a {max} Elo',
    statsTablebase: 'piezas: finales resueltos a la perfección',
    heroTitle: 'El ajedrez, por fin explicado.',
    heroSubtitle:
      'Un motor que no se limita a decir qué jugada hacer, sino **por qué**. Una voz que te acompaña. Y cero euros, para siempre.',
    ctaGuest: 'Sin registro',
    features: {
      coachTitle: 'Un entrenador que habla',
      coachBody:
        'Cada jugada se comenta en voz alta. La clavada, el tenedor, el mate del pasillo: los oyes nombrar en el momento en que aparecen en tu tablero.',
      analysisTitle: 'Análisis explicado',
      analysisBody:
        'Stockfish 19 funciona en el servidor a plena potencia. Cada error se clasifica, se muestra la mejor jugada y, sobre todo, la razón está escrita con todas las letras.',
      levelsTitle: '20 niveles, 7 caracteres',
      levelsBody:
        'De 100 a 3200 Elo. Rivales con estilo propio: uno ataca, otro asfixia, un tercero lo sacrifica todo. Elige tu sparring.',
      dataTitle: 'Millones de posiciones',
      dataBody:
        '3810 aperturas con nombre, seis millones de problemas puntuados y etiquetados, finales perfectos hasta siete piezas. Todo libre de derechos.',
      friendsTitle: 'Tus amigos, en un enlace',
      friendsBody:
        'Crea una partida, comparte la dirección, jugad. Sin registro para el invitado, sin publicidad, sin límite.',
      freeTitle: '100 % gratis, 100 % libre',
      freeBody:
        'Ninguna función de pago, ningún rastreador, ningún dato vendido. El código está bajo licencia AGPL: aloja tu propia instancia si quieres.',
    },
    badge: '100 % gratis · código abierto · sin publicidad',
    heroTitleTop: 'El ajedrez,',
    heroTitleBottom: 'por fin explicado.',
    noSignup: 'No hace falta registrarse para jugar ni para aprender.',
    accountBefore: 'Una cuenta —',
    accountLink: 'gratis, un nombre de usuario y una contraseña',
    accountAfter:
      '— añade el reto del día, tu racha, tu puntuación por ritmo de juego y el historial de tus partidas.',
    goFurther: 'Ir más lejos',
    statsGames: 'partidas jugadas',
    statsPuzzles: 'problemas disponibles',
    statsOpenings: 'aperturas catalogadas',
    startTitle: '¿Por dónde empezar?',
    discoverTitle: 'Estoy descubriendo el ajedrez',
    discoverHint: 'Primera lección · {lecon} · {minutes} min',
    knowTitle: 'Ya sé jugar',
    knowHint: 'Prueba de nivel · {n} posiciones',
    playTitle: 'Solo quiero jugar',
    playHint: 'Contra el ordenador · {n} niveles · sin cuenta',
    catalogTitle: 'Material para progresar durante años',
    dailyNeedsAccount: 'Requiere una cuenta gratuita: guarda tu racha de días',
  },

  opponent: {
    levelBadge: '≈ {elo} · n.º {niveau}',
    notFound: 'Rival no encontrado',
    metaTitle: '{nom} — rival artificial',
    all: 'Todos los rivales',
    galleryIntro:
      'Siete personajes repartidos en {total} niveles. Cada uno valora las jugadas a su manera, y su ficha enseña los números y cómo ganarle.',
    whereYouMeet: 'Dónde te lo encuentras',
    atLevel: 'En el nivel {numeros} de {total}, es decir {min} Elo.',
    atLevels: 'En los niveles {numeros} de {total}, de {min} a {max} Elo.',
    playAgainst: 'Jugar contra {nom}',
    character: 'Su carácter',
    characterHint:
      'Lo que su evaluación suma o resta a una jugada, en centésimas de peón. Es el número que le hace jugar así.',
    noBias:
      'Ninguna inclinación, en ningún eje. Es el único del grupo, y por eso resulta tan incómodo.',
    howToBeat: 'Cómo ganarle',
  },

  credits: {
    title: 'Créditos y licencias',
    engines: 'Motores y reglas',
    datasets: 'Datos',
    assets: 'Gráficos y sonidos',
    libraries: 'Bibliotecas',
    intro:
      'Le Coup Parfait no existiría sin el trabajo libre de otras personas. Todo lo que sigue se reutiliza respetando su licencia, y esta página forma parte de ello: varias de esas licencias exigen citar a sus autores.',
    licenceTitle: 'La licencia de Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait se publica bajo la',
    licenceStrong: 'GNU Affero General Public License v3 o posterior',
    licenceAfter:
      '. No es una elección al azar: Stockfish está bajo GPL y toda obra que lo integre debe adoptar una licencia compatible. La AGPL añade una cláusula decisiva para un servicio en línea: quien aloje una versión modificada debe publicar su código fuente.',
    licenceConcretely:
      'En la práctica: puedes usarlo, modificarlo, alojarlo para tus amigos y redistribuirlo. La única obligación es dejar que los siguientes hagan lo mismo.',
    nonCommercialBefore: 'Los juegos de piezas con licencia',
    nonCommercialAfter:
      '(uso no comercial) se han descartado a propósito, por bonitos que sean: su cláusula haría imposible la redistribución libre.',
    moreAboutProject: 'Más sobre el proyecto',
    by: 'por {auteur}',
    librariesCount: 'Las {n} bibliotecas integradas en la aplicación.',
  },

  play: {
    title: 'Jugar',
    vsComputer: 'Contra el ordenador',
    vsComputerBlurb: 'Veinticinco niveles, desde la primera jugada hasta el gran maestro.',
    vsFriend: 'Contra alguien',
    vsFriendBlurb: 'De quince segundos a catorce días por jugada. Un enlace, o un amigo.',
    localGame: 'En la misma pantalla',
    localBlurb: 'Dos jugadores, un solo dispositivo.',
    watchGame: 'Ver una partida',
    watchBlurb: 'Sigue en directo las partidas empezadas por otros, jugada a jugada.',
    correspondence: 'Por correspondencia',
    correspondenceShort: 'una jugada cuando puedas, durante varios días',
    correspondenceBlurb:
      'Una jugada cuando puedas, a lo largo de días. Nadie espera delante de la pantalla.',
    arena: 'Arena',
    arenaBlurb:
      'Un torneo donde se entra y se sale cuando se quiere, con nuevo emparejamiento al acabar cada partida.',
    lobbyIntro:
      'Contra la máquina para entrenar a tu ritmo, contra un amigo por diversión o dos en la misma pantalla.',
    vsComputerDetail: '20 niveles · 7 personalidades · de 100 a 3200 Elo',
    vsFriendDetail: 'De 15 segundos a 14 días por jugada · un enlace o un amigo',
    correspondenceDetail: 'Una jugada cuando puedas · de 1 a 14 días por jugada',
    localDetail: 'El tablero gira tras cada jugada si lo deseas',
    arenaDetail: 'Llegas cuando quieres, te vas cuando quieres',
    watchDetail: 'Las partidas en curso, seguidas jugada a jugada',
    opponentsTitle: 'Tus rivales artificiales',
    opponentsHint:
      'Cada uno juega de forma realmente distinta: su manera de elegir jugada se inclina hacia lo que le gusta.',
    allPortraits: 'Todos los retratos',
    white: 'las blancas',
    black: 'las negras',
    timeControl: 'Ritmo',
    start: 'Empezar la partida',
  },

  computer: {
    back: 'Volver a la elección de modo',
    intro: '{n} niveles, {p} personalidades. Elige un rival un poco por encima de ti.',
    badFen: 'Esta posición no se puede jugar.',
    badFenHint:
      'Quizá falta un rey, o un bando ya está en jaque. La partida empieza con normalidad.',
    resume: 'Tienes una partida en curso',
    resumeDetail:
      'Contra {moteur}, nivel {niveau} · con {couleur} · {coups} medias jugadas, {depuis}.',
    forget: 'Olvidarla',
    step1: '¿Contra quién juegas?',
    opponentGroup: 'Rival',
    noneBeaten:
      'Aún no has vencido ningún nivel. Empieza por el primero: aprende al mismo tiempo que tú.',
    bestBeaten: 'Nivel más alto vencido:',
    winsOf: '{victoires} victorias en {parties} partidas.',
    oneWinOf: '{victoires} victoria en {parties} partidas.',
    nextToBeat: 'Enfrentarse al nivel {niveau}, el próximo por vencer',
    playStyle: 'Estilo de juego',
    styleHuman: 'Humano (Maia)',
    styleHumanHint: 'Una red entrenada con millones de partidas reales',
    styleEngine: 'Motor (Stockfish)',
    styleEngineHint: 'El más fuerte del mundo, limitado al nivel elegido',
    styleHumanNote: 'Maia se equivoca como se equivoca la gente de verdad a ese nivel.',
    styleEngineNote: 'Stockfish juega con precisión y de repente suelta una jugada floja.',
    styleOutOfRange:
      'Maia ha aprendido de partidas humanas entre {min} y {max} Elo y no juega fuera de ese rango: en el nivel {niveau} juega Stockfish. Para enfrentarte a Maia, elige un nivel entre {premier} y {dernier}.',
    step2: 'Tu color y el ritmo de juego',
    yourColour: 'Tu color',
    colour: 'Color',
    whiteStarts: 'Empiezan las blancas. Para aprender, alterna.',
    randomColour: 'Color al azar',
    step3: 'Durante la partida',
    ratedNeedsAccount: 'Requiere una cuenta: es la que lleva la puntuación.',
    ratedHint:
      'El resultado actualiza tu puntuación en este ritmo. A cambio: sin deshacer, sin pistas, sin comentarios.',
    commentaryEach: 'Comentar cada jugada',
    commentaryRated: 'No disponible en partida puntuada: el comentario muestra la mejor jugada.',
    commentaryHint:
      'Lo que vale tu jugada, las mejores opciones y su motivo, leídos en voz alta. Recomendado para empezar.',
    commentaryOpponent: 'Comentar también al rival',
    commentaryOpponentHint:
      'El doble de comentarios. Para desmenuzar una partida más que para jugarla.',
    summaryRated: 'partida puntuada',
    summaryCoach: 'entrenador activado',
    summaryPlain: 'sin comentarios',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Cargando el motor…',
    thinking: 'pensando…',
    engineLevel: 'Nivel {niveau}',
    backToGame: 'Volver a la partida',
    continuePlays: 'Continuar — juega {adversaire}',
    reviewingGame: 'Estás repasando la partida. No se borra nada.',
    reviewingMove: 'Estás repasando la partida — jugada {coup}. No se borra nada.',
    shouldHavePlayed:
      'Había que jugar {conseille} en vez de {joue} — la flecha azul muestra esa jugada en la posición anterior, no una jugada para ahora.',
    enginePreferred:
      'Tu jugada es válida. El motor prefería por poco {conseille} — la flecha azul la muestra en la posición anterior, no como jugada para ahora.',
    gameOptions: 'Opciones de la partida',
    yourMove: 'Tu jugada',
    advisedMove: 'Jugada sugerida (n.º {rang})',
    evaluation: 'Evaluación: {score}.',
    expectedLine: 'Continuación esperada: {coups}.',
    engineTop: 'El motor la pone primera a esta profundidad.',
    hintFailed: 'No se puede calcular una pista en este momento.',
    hintTitle: 'Pedir la mejor jugada al motor',
    undoTitle: 'Deshace tu última jugada y la respuesta del ordenador',
    undoAria: 'Deshacer tu última jugada',
    backToChapter: 'Volver al capítulo {n}',
    backToTournament: 'Volver al torneo',
    otherSession: 'Otra sesión',
    usedHint: 'pediste una pista. Sin puntuación, carrera ni misión del día, y no pierdes nada.',
    usedTakeback:
      'deshiciste una jugada. Sin puntuación, carrera ni misión del día, y no pierdes nada.',
    ratedAnnounceFailed: 'esta partida no contará para tu Elo',
    ratedAnnounceFailedHint:
      'El servidor no ha podido registrar el anuncio. Vuelve atrás y empieza de nuevo para que la partida cuente.',
    unratedNoOpponent: 'el rival no tiene Elo anunciado.',
    unratedUnverifiable:
      'una victoria por tiempo o por abandono del ordenador no se ve en el tablero: nada permite comprobarla.',
    unratedSetupPosition: 'la partida no empezó desde la posición inicial.',
    unratedNotAnnounced:
      'no se había anunciado antes de empezar. Vuelve a lanzarla desde los ajustes.',
    unratedMismatch: 'no coincide con lo anunciado: nivel, ritmo o color cambiaron.',
    unratedTooFast: 'fue demasiado rápida para haberse jugado.',
    unratedTooShort: 'tiene menos de diez medias jugadas.',
    unratedTooSoon: 'solo una partida puntuada por minuto.',
    unratedOpponentMoves:
      'las jugadas recibidas no son las que jugó el servidor. La partida queda en tu historial.',
    ratedServerLost:
      'El servidor ha dejado de responder. La partida sigue, pero no contará para la clasificación.',
    unratedUnavailable:
      'el servicio de puntuación no estaba disponible. La partida queda guardada.',
    unratedUnknown: 'el servidor no la contó.',
    tcMinutes: '{m} min',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Sin límite',
    tcHelp3: 'Tres minutos cada uno, sin incremento. Para los reflejos.',
    tcHelp5: 'Cinco minutos cada uno, sin incremento.',
    tcHelp5i3: 'Cinco minutos al empezar y tres segundos más por jugada.',
    tcHelp10: 'Diez minutos cada uno: el buen ritmo para aprender.',
    tcHelp10i5: 'Diez minutos al empezar y cinco segundos más por jugada.',
    tcHelp15i10: 'Quince minutos y diez segundos por jugada: tiempo para calcular.',
    tcHelp30: 'Treinta minutos cada uno, para una partida larga de verdad.',
    tcHelpNone: 'Sin reloj. Tómate el tiempo que necesites.',
    opponentStrength: '≈ {elo} Elo · nivel {n} de {total}',
    ladderLabel: 'Elegir el nivel del rival, de 1 a {n}',
    ladderCard: 'Nivel {n}, {nom}, unos {elo} Elo',
    ladderLevel: 'Nivel {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'ya vencido',
    ladderTier: 'Categoría «{palier}». ¿No sabes tu nivel?',
    ladderTest: 'La prueba de nivel te lo dirá',
    sessionToggle: 'Sesión temática',
    sessionHint: 'Un tema anunciado al empezar y un balance de dónde apareció.',
    sessionRated: 'No disponible con puntuación: una sesión es práctica.',
    leaveTitle: '¿Salir de la partida en curso?',
    leaveHint: 'Vuelves a los ajustes para empezar otra.',
    leaveAction: 'Salir de la partida',
    sessionThemes: 'Temas para el nivel «{palier}»',
    ratedSession: 'No disponible en una sesión temática: es entrenamiento.',
    summarySession: 'Sesión «{theme}»',
  },

  live: {
    errors: {
      tooFast: 'Demasiadas acciones a la vez. Espera un momento.',
      missingSlug: 'Falta el identificador de la partida.',
      linkUsed: 'Este enlace ya se usó en una partida terminada. Crea otra.',
      serverFull: 'El servidor ya aloja todas las partidas que puede. Inténtalo en un momento.',
      tooManyRooms: 'Ya tienes demasiadas partidas abiertas. Termina una antes de crear otra.',
      notAPlayer: 'No participas en esta partida.',
      notPlaying: 'La partida no está en curso.',
      notYourTurn: 'No es tu turno.',
      flagged: 'Se acabó el tiempo.',
      illegal: 'Jugada ilegal.',
      unknown: 'El servidor rechazó la petición.',
    },
    connecting: 'Conectando con la partida…',
    gameLabel: 'Partida {slug}',
    serverDown: 'Servidor de juego inaccesible',
    serverDownHint:
      'El servicio en directo no responde. Mientras tanto, juega contra el ordenador: funciona entero en tu navegador.',
    reconnecting:
      'Conexión perdida, reconectando. Tu sitio está guardado: solo pierdes si tu rival espera, y nunca antes de la mitad del tiempo.',
    waitingPlayer: 'Esperando…',
    disconnected: 'desconectado',
    reviewOver: 'Estás viendo una jugada anterior. La partida ha terminado, no hay prisa.',
    reviewLive: 'Estás viendo una jugada anterior. El reloj sigue corriendo.',
    backToLive: 'Volver al directo',
    hintFailed: 'No se puede calcular una pista en este momento.',
    hintAlreadyTold: 'Tu rival ya está avisado. Pide otra pista.',
    hintWillTell: 'Pide la mejor jugada al motor. Se avisará a tu rival.',
    hintAria: 'Pedir una pista',
    resignConfirm: '¿Abandonar la partida?',
    resignAria: 'Abandonar la partida',
    drawOffered: 'Tu rival ofrece tablas.',
    drawOfferedHint: 'Acepta o rechaza abajo.',
    chat: 'Chat',
    chatDialog: 'Chat de la partida',
    chatClose: 'Cerrar el chat',
    chatEmpty: 'Saluda a tu rival.',
    messageActions: 'Denunciar o bloquear a {nom}',
    report: 'Denunciar',
    reported: 'Denunciado',
    block: 'Bloquear a {nom}',
    reportedToast: 'Mensaje denunciado. Gracias: el administrador lo leerá.',
    reportFailed: 'No se pudo enviar la denuncia. Inténtalo de nuevo.',
    blockedToast: 'Ya no verás los mensajes de {nom}.',
    blockedLine: 'Has bloqueado a {nom}: sus mensajes están ocultos.',
    unblock: 'Desbloquear',
    chatPlaceholder: 'Mensaje…',
    chatAria: 'Mensaje del chat',
    chatSend: 'Enviar',
    waitingOpponent: 'Esperando a tu rival…',
    waitingOpponentHint:
      'Comparte la dirección de esta página. La partida empieza en cuanto llegue.',
    copyLink: 'Copiar el enlace',
    coachPanel: 'El entrenador',
    aboutMove: 'Sobre {coup} ·',
  },

  appariement: {
    row: 'Buscar rival',
    rowDetail: 'Alguien que busca la misma cadencia, ahora mismo. Sin enlace que enviar.',
    rowImpossible: 'La búsqueda es en tiempo real: elige una cadencia en minutos.',
    title: 'Buscar rival',
    intro: 'Elige una cadencia: jugarás con la primera persona que busque la misma.',
    timeControl: 'Cadencia que buscar',
    categoryNote: '{categorie}. Puntuada si ambos tenéis la sesión iniciada; si no, amistosa.',
    search: 'Buscar',
    back: 'Volver',
    searching: 'Buscando rival…',
    searchingHint:
      'A {cadence}. Cuanto más esperes, mayor será la diferencia de puntuación aceptada.',
    elapsed: 'Espera: {duree}',
    cancel: 'Cancelar',
    found: 'Rival encontrado: {pseudo}',
    errors: {
      badTimeControl: 'Esta cadencia no está disponible para el emparejamiento rápido.',
      queueFull: 'Hay demasiadas personas buscando ahora. Inténtalo en un momento.',
      replaced: 'Tu búsqueda ha pasado a otra pestaña.',
    },
  },

  lichess: {
    title: 'Jugar en Lichess',
    intro: 'Rivales reales sin salir de este tablero.',
    blurb: 'Rivales reales a cualquier hora, con tu cuenta gratuita de Lichess.',
    detail: '10 a 30 minutos · amistosa o puntuada',
    link: 'Vincular mi cuenta de Lichess',
    linkHint: 'Lichess es gratis y sin publicidad. Te pedirá permiso una sola vez.',
    signUp: '¿Aún sin cuenta? Crea una',
    linkedAs: 'Vinculado a {pseudo}',
    unlink: 'Desvincular',
    linkErrors: {
      refusee: 'Has rechazado el acceso. Tu cuenta no está vinculada.',
      echec: 'La vinculación no ha funcionado. Inténtalo de nuevo.',
      expiree: 'La autorización ha caducado. Vuelve a vincular tu cuenta.',
      appli: 'Actualiza la aplicación para vincular tu cuenta.',
    },
    ongoing: 'Tus partidas en curso',
    stakes: 'Tipo de partida',
    ratedHint: 'Cuenta para tu clasificación de Lichess.',
    noHelp: 'Sin entrenador ni pistas: son las reglas de Lichess.',
    searchErrors: {
      reseau: 'Lichess no responde. Revisa tu conexión.',
      attendre: 'Lichess pide una pausa. Inténtalo en un minuto.',
      refus: 'Lichess ha rechazado la búsqueda. Quizá tienes otra partida en curso.',
      personne: 'Nadie por ahora. Inténtalo de nuevo o cambia el ritmo.',
    },
    newSearch: 'Nueva búsqueda',
    notFound: 'Esta partida no se puede jugar aquí.',
    firstMove: 'Te toca: mueve pronto',
    reconnecting: 'Reconectando con Lichess…',
    moveFailed: 'Tu jugada no ha llegado. Repítela.',
    actionFailed: 'Lichess no lo ha aceptado. Inténtalo de nuevo.',
    claimWin: 'Reclamar la victoria',
    abort: 'Cancelar la partida',
    aborted: 'Partida cancelada, sin consecuencias.',
  },

  friendGame: {
    title: 'Jugar contra alguien',
    spectating: 'Estás viendo esta partida. Puedes escribir en el chat, pero no jugar.',
    spectatingWithOthers:
      'Estás viendo esta partida; espectadores: {n}. Puedes escribir en el chat, pero no jugar.',
    introLive: 'Elige un ritmo y envía un enlace o reta a un contacto.',
    introDays:
      'Una jugada cada {jours} días. Ambos necesitáis cuenta: la partida debe poder esperaros.',
    introOneDay: 'Una jugada al día. Ambos necesitáis cuenta: la partida debe poder esperaros.',
    timeControl: 'Ritmo',
    timeControlHint:
      '«3 | 2» significa 3 minutos al empezar y 2 segundos más por cada jugada tuya.',
    orOverDays: 'O a lo largo de varios días',
    daysShort: 'corr.',
    dayUnit: '{n} d',
    sendLink: 'Enviar un enlace de partida',
    sendLinkDetail: 'Una partida con cualquiera. Tu rival no necesita cuenta: hace clic y juega.',
    sendLinkImpossible: 'Para varios días hay que elegir a alguien de tu lista.',
    inviteSomeone: 'Invita a alguien',
    inviteSomeoneDetail: 'Envía tu enlace: se registra y ya sois amigos.',
    signInToChallenge: 'Inicia sesión para retar a un amigo',
    signInToChallengeDetail:
      'Sin cuenta, la partida por enlace funciona muy bien, pero no hay lista donde guardar amigos.',
    yourFriends: 'Tus amigos',
    nobodyYet: 'nadie todavía',
    manageBook: 'Gestionar la lista',
    emptyBookBefore: 'Tu lista está vacía. Envía el enlace de invitación o',
    emptyBookLink: 'busca a alguien por su nombre',
    emptyBookAfter: 'si ya tiene cuenta.',
    online: 'en línea',
    offline: 'desconectado',
    challenge: 'Retar',
    yourColour: 'Tu color',
    colourRandom: 'Al azar',
    colourWhite: 'Blancas',
    colourBlack: 'Negras',
    colourNote: 'Tu rival lleva el otro color. Una vez abierta la partida, ya no cambia.',
    guestName: 'Tu nombre (opcional)',
    guestNameHint: 'Solo para que tu rival sepa con quién juega.',
    ratedLabel: 'Partida puntuada',
    ratedHint: 'Se actualizarán las dos clasificaciones. Ambos necesitan cuenta.',
    noAccountBefore:
      'Juegas sin cuenta: la partida funcionará, pero no contará ni se podrá recuperar después.',
    noAccountLink: 'Inicia sesión o crea una cuenta',
    noAccountAfter: '— un nombre, una contraseña y listo.',
    categoryNote:
      'La categoría depende de lo que duraría una partida de cuarenta jugadas: menos de tres minutos, bullet; menos de ocho, blitz; menos de veinticinco, rápida; más, clásica. Cada una tiene su clasificación.',
    ready: 'La partida está lista',
    readyHint: 'Envía este enlace a tu rival. La partida empieza en cuanto lo abra.',
    enterGame: 'Entrar en la partida',
    rated: 'Puntuada',
    casual: 'Amistosa',
    shareTitle: 'Una partida de ajedrez en Le Coup Parfait',
    shareText: '¡Ven a jugar una partida!',
    inviteTitle: 'Juega conmigo en Le Coup Parfait',
    inviteText: 'Ven a jugar al ajedrez conmigo.',
    linkCopied: 'Enlace copiado',
    linkCopiedHint: 'Envíaselo a tu rival.',
    inviteCopied: 'Enlace de invitación copiado',
    copyFailed: 'No se pudo copiar',
    copyFailedHint: 'Selecciona el enlace y cópialo a mano.',
    challengeFailed: 'El reto ha fallado.',
    challengeSent: 'Desafío enviado a {pseudo}.',
    challengeSentHint: 'A la espera de su respuesta.',
    createFailed: 'No se pudo crear la partida.',
    started: 'Partida empezada.',
    startedHint: 'Los colores se han sorteado.',
    serverUnreachable: 'No se puede contactar con el servidor.',
  },

  board3d: {
    noWebgl:
      'Este navegador no ofrece aceleración gráfica. La vista 2D juega exactamente la misma partida.',
    switchTo2d: 'Pasar a 2D',
    contextLost: 'Tu dispositivo recuperó la memoria gráfica. La partida sigue: no se pierde nada.',
    backTo2d: 'Volver a 2D',
  },

  vision: {
    mistakes: 'Errores: {n}',
    mistakesOne: 'Errores: {n}',
    intro:
      'Se anuncia una casilla y haces clic en ella. Treinta segundos. Mientras tengas que pensar para encontrar «f6», ese tiempo se lo quitas al cálculo.',
    foundAndAccuracy: 'casillas encontradas · {taux} % de precisión',
    over: 'Se acabó la ronda.',
    ready: '¿Todo listo? La primera casilla aparecerá aquí.',
    time: 'Tiempo',
    found: 'Encontradas',
    record: 'Récord',
    fromBlack: 'Ver desde las negras',
    fromBlackHint:
      'Otro ejercicio, y el que más suele faltar: conoces tu lado de memoria, el otro nunca.',
    noPenalty:
      'Un error no quita tiempo: se trata de crear un reflejo, no de meter presión. Apunta a treinta casillas en treinta segundos.',
  },

  next: {
    dailyWorth: 'La misma para todos los de tu nivel, y vale {xp} de los {total} puntos del día. ',
    careerChapter: 'Carrera · capítulo {n}',
    someoneWaits: 'Alguien te espera',
    yourTurnAgainst: 'Te toca jugar contra {adversaire}',
    opponentOnline: 'Está en línea, ante el tablero.',
    opponentOffline: 'Se ha desconectado, pero la partida sigue en pie.',
    playMyMove: 'Hacer mi jugada',
    gamesWaiting: '{n} partidas esperan tu jugada',
    oneGameWaiting: 'Una partida espera tu jugada',
    correspondenceDetail: 'Por correspondencia se juega cuando se quiere, pero se juega.',
    goThere: 'Ir',
    gameInProgress: 'Partida en curso',
    gameContinues: 'Tu partida contra {adversaire} continúa',
    gameWaitsOpponent: 'Tu partida espera un rival',
    thinking: 'Está pensando. Tu sitio está guardado.',
    nobodyOpened: 'Nadie ha abierto tu enlace todavía.',
    backToBoard: 'Volver al tablero',
    gameLeftOpen: 'Partida a medias',
    computerLeftOpen: 'Tu partida contra el ordenador quedó abierta',
    halfMovesPlayed: '{n} medias jugadas. Te espera tal como estaba.',
    oneHalfMovePlayed: '{n} media jugada. Te espera tal como estaba.',
    resume: 'Reanudar',
    dailyChallenge: 'El reto del día',
    onePositionOnly: 'Una posición, y solo una, hasta medianoche',
    otherQuestsWait: 'Otras {n} misiones esperan más abajo.',
    oneOtherQuestWaits: 'Otra misión ({n}) espera más abajo.',
    lastQuest: 'Es tu última misión del día.',
    findTheMove: 'Buscar la jugada',
    aDailyQuest: 'Una misión del día',
    pointsOfDay: '{xp} / {total} puntos de hoy.',
    questsLeft: ' Quedan {n} misiones antes de medianoche.',
    lastQuestBefore: ' Última misión antes de medianoche.',
    careerResumes: 'Tu recorrido sigue donde lo dejaste.',
    nothingUrgent: 'Nada urgente',
    allUpToDate: 'Todo está al día',
    allUpToDateDetail: 'El reto está resuelto y ninguna partida espera. Queda el placer de jugar.',
    playAGame: 'Jugar una partida',
  },

  local: {
    flipBoard: 'Girar el tablero',
    undoLast: 'Deshacer la última jugada',
    gameOver: 'Partida terminada',
    boardTurning: 'Jugada hecha: el tablero gira…',
    turnTo: 'Turno: {couleur}',
    toMove: 'Le toca',
    autoFlip: 'Giro automático',
    autoFlipHint:
      'El tablero gira tras cada jugada para que cada cual lo vea desde su lado. Espera un segundo, lo justo para ver la jugada. Práctico con un teléfono entre los dos.',
  },

  today: {
    title: 'Hoy',
    pointsAria: 'Puntos de hoy',
  },

  myGames: {
    yourUsernameOn: 'tu usuario de {service}',
    usernameOn: 'Usuario de {service}',
    vsComputer: 'Contra el ordenador',
    local: 'Dos en la misma pantalla',
    vsSomeone: 'Contra alguien',
    won: 'Ganada',
    lost: 'Perdida',
    title: 'Tus partidas',
    hint: 'Las que has jugado aquí. Un clic la carga; solo queda lanzar el análisis.',
    collapse: 'Plegar la lista',
    versus: 'contra {nom}',
    someOpponent: 'un rival',
    level: '· nivel {n}',
    showOthers: 'Mostrar las otras {n} partidas',
  },

  moveReport: {
    analysingProgress: 'análisis {n}/{total}',
    centipawnsLost: '{n} centipeones perdidos',
    title: 'Calidad de las jugadas',
    acplTitle: 'Pérdida media por jugada, en centipeones: un peón vale cien.',
    hideDetail: 'Ocultar el detalle',
    showDetail: 'Mostrar el detalle jugada a jugada',
  },

  guided2: {
    foundIt: 'Encontrada: era esa jugada.',
    startPosition: 'La posición inicial. Pulsa «Siguiente» para empezar.',
    otherSide: 'Ver el tablero desde el otro lado',
    seeAnswer: 'Ver la respuesta',
    endOfGame: 'Fin de la partida',
    skip: 'Saltar',
    next: 'Siguiente',
  },

  next2: {
    title: '¿Y ahora qué?',
    andMistakes: ' y {n} errores graves.',
    andOneMistake: ' y {n} error grave.',
    noSeriousMistake: ' sin errores graves, pero sin precisión.',
    phaseLine: '{phase}: {taux} % de precisión en {coups} jugadas,{suite}',
    costliestPhase: 'Es la fase que más te ha costado.',
    whereItRecurs: 'Posiciones donde se repite este motivo',
    whatProgresses: 'Lo que te hace progresar a tu nivel',
  },

  guided: {
    lostGround: 'Aquí has perdido terreno. Te toca encontrar algo mejor.',
    tryFirst: 'Haz la jugada que deberías haber hecho, directamente en el tablero.',
    trySecond: 'Esa no. Mira qué amenaza tu rival y qué está colgando.',
    tryMore: 'Todavía no: {n} intentos. La respuesta te espera si prefieres verla.',
  },

  career2: {
    pointsSuffix: 'pts de carrera',
    pointsAria: 'Puntos de carrera: {n}',
    pointsBefore: '{n} pts para {rang}',
    rankProgress: 'Progreso en el rango',
    lastRank: 'Último rango: no hay nada por encima.',
    oldScale:
      'Puntos registrados con una escala anterior, que el desglose de arriba no puede reconstruir.',
    dayPointsNote:
      'Los «puntos de hoy» de la tarjeta Hoy son otro contador: suman tus misiones del día, sobre {total}, y vuelven a cero a medianoche.',
    seeCareerMap: 'Ver el mapa de la carrera',
    scale:
      'Una lección vale {lecon}, un puzle de carrera {puzzle}, una victoria en duelo {victoire}. Un capítulo terminado da {chapitre}, más {etoile} por estrella, y las estrellas se ganan acertando {sansAide}.',
    noHelp: 'sin ayuda',
    xpLines: {
      lecon: 'lecciones seguidas',
      leconOne: 'lección seguida',
      puzzle: 'puzles resueltos',
      puzzleOne: 'puzle resuelto',
      victoire: 'victorias en duelo',
      victoireOne: 'victoria en duelo',
      chapitre: 'capítulos terminados',
      chapitreOne: 'capítulo terminado',
      etoile: 'estrellas ganadas',
      etoileOne: 'estrella ganada',
    },
    steps: {
      lecon: 'La lección',
      leconDetail: 'De dos a cinco minutos, en el tablero',
      puzzles: 'El entrenamiento',
      puzzlesDetail: '{n} puzles sobre el tema',
      puzzlesDetailOne: '{n} puzle sobre el tema',
      duel: 'El duelo',
      duelDetail: '{n} victorias por lograr',
      duelDetailOne: '{n} victoria por lograr',
      bilan: 'El balance',
    },
    nextLesson: 'Empezar la lección',
    nextPuzzles: 'Ir a los puzles',
    morePuzzles: '{n} puzles más',
    morePuzzlesOne: '{n} puzle más',
    nextDuel: 'Enfrentarse al rival',
    moreDuel: 'Una victoria más',
    pointsTowards: '{acquis} / {requis} puntos para {rang}',
    maxRank: 'Rango máximo alcanzado',
    pointsWord: 'puntos',
    newRank: 'Nuevo rango: {rang}',
    starsOutOf3: '{n}/3 estrellas',
    starsOutOf3One: '{n}/3 estrellas',
  },

  moves: {
    start: 'Inicio',
    previous: 'Jugada anterior',
    stopPlayback: 'Detener la reproducción',
    playThrough: 'Reproducir la partida',
    playThroughLong: 'Reproducir la partida jugada a jugada',
    list: 'Lista de jugadas',
    empty: 'Las jugadas aparecerán aquí.',
    reviewGroup: 'Repasar las jugadas',
    firstMove: 'Primera jugada (Inicio)',
    previousArrow: 'Jugada anterior (flecha izquierda)',
    nextArrow: 'Jugada siguiente (flecha derecha)',
    lastMove: 'Última jugada (Fin)',
  },

  gate: {
    stillFree:
      'Jugar, aprender, resolver problemas y analizar tus partidas sigue siendo libre, sin crear nada. La cuenta es gratuita: un nombre, una contraseña, y el correo es opcional.',
    lookAnyway: 'Mirar de todos modos',
  },

  appli: {
    title: 'La aplicación Android',
    intro:
      'Le Coup Parfait en tu teléfono: un icono en la pantalla de inicio, pantalla completa y sin abrir el navegador.',
    download: 'Descargar la aplicación',
    fileLine: 'Versión {version} · archivo APK para Android',
    installTitle: 'Instalarla',
    step1:
      'En tu teléfono Android, toca «Descargar la aplicación». Si el navegador avisa de que este tipo de archivo puede ser peligroso, confirma la descarga.',
    step2:
      'Abre el archivo le-coup-parfait.apk desde la notificación de descarga o en la aplicación Archivos, en Descargas.',
    step3:
      'La primera vez, Android bloquea las aplicaciones que no vienen de Play Store: toca «Ajustes», activa «Permitir de esta fuente» y vuelve atrás.',
    step4: 'Toca «Instalar». El caballo aparece en tu pantalla de inicio.',
    fromComputer: '¿En un ordenador? Abre esta página en tu teléfono.',
    iphone:
      'En iPhone o iPad no hay archivo que instalar: añade el sitio a la pantalla de inicio desde Safari, con el botón de compartir y luego «Añadir a pantalla de inicio».',
    updatesTitle: 'Actualizaciones',
    updatesContent:
      'El contenido se actualiza solo: la aplicación muestra el sitio en directo y cada novedad llega a la vez.',
    updatesShell:
      'La aplicación en sí cambia menos. Cuando sale una versión nueva, te la propone y se instala sobre la anterior: tu cuenta, tus partidas y tus ajustes se quedan.',
    notificationsTitle: 'Notificaciones',
    notificationsInApp:
      'La aplicación te avisa como cualquier otra del teléfono: una invitación, una solicitud de amistad, una jugada por correspondencia, el reto diario. Actívalas en Preferencias, pestaña Notificaciones.',
    yourApp: 'Tu aplicación',
    installedVersion: 'Versión {version}',
    upToDate: 'Al día',
    newVersion: 'La versión {version} está lista.',
    update: 'Actualizar',
    auto: 'Actualización automática',
    updatesByPlay: 'Las actualizaciones llegan por Play Store, como las de tus otras aplicaciones.',
    autoHint:
      'Cuando sale una versión nueva, la aplicación la descarga sola y abre el instalador. Android siempre te pide que confirmes.',
    stepAuthorize:
      'Permite que «Le Coup Parfait» instale aplicaciones y vuelve aquí: la actualización seguirá sola.',
    stepDownload: 'Descargando la actualización…',
    stepDownloadPercent: 'Descargando la actualización… {pourcentage} %',
    stepInstaller: 'Confirma la actualización en la ventana de Android.',
    stepError:
      'No se ha podido descargar la actualización. Revisa la conexión e inténtalo de nuevo.',
    signInTitle: 'Recibe avisos en este teléfono',
    signInBlurb:
      'Inicia sesión en la aplicación: podrás recibir invitaciones, jugadas por correspondencia y el aviso del reto diario.',
    bannerTitle: 'Nueva versión de la aplicación',
    bannerBlurb: 'La versión {version} se instala sobre esta: tu cuenta y tus partidas se quedan.',
  },

  suppressionCompte: {
    title: 'Eliminar tu cuenta',
    intro: 'Es definitivo: no hay vuelta atrás.',
    erased:
      'Lo que se borra: tu correo, tu contraseña, tu progreso, tus análisis y estudios, tus amigos, tus retos, tus notificaciones, tu puntuación y su historial.',
    kept: 'Lo que queda: tus partidas, con un nombre anónimo (joueur-…), porque también son de tus rivales. Nada en ellas señala ya tu cuenta.',
    password: 'Tu contraseña',
    confirmName: 'Escribe tu nombre de usuario, {pseudo}, para confirmar',
    button: 'Eliminar mi cuenta definitivamente',
    done: 'Tu cuenta se ha eliminado. ¡Hasta la vista!',
    signedOut: 'Inicia sesión primero: la eliminación se confirma con tu contraseña.',
    admin:
      'Una cuenta de administración no se elimina desde aquí: su nombre da derechos, y liberarlo se los regalaría a quien lo tomara después.',
    forgot: '¿Has olvidado la contraseña? Recupérala primero y vuelve aquí.',
    link: 'Eliminar mi cuenta',
  },

  confidentialite: {
    title: 'Política de privacidad',
    intro:
      'Qué sabe de ti Le Coup Parfait, por qué, durante cuánto tiempo y cómo borrarlo todo. Sin anuncios, sin medición de audiencia, sin reventa: nada de eso existe aquí.',
    updated: 'Actualizado: {date}',
    whoTitle: 'Quién es responsable',
    who: 'Este sitio es una instancia de Le Coup Parfait, un programa libre. Lo gestiona su administrador, la única persona con acceso al servidor y a su base de datos.',
    contact: 'Para cualquier pregunta sobre tus datos: {contact}.',
    contactUnknown:
      'Para cualquier pregunta sobre tus datos, escribe al administrador de esta instancia.',
    withoutAccountTitle: 'Sin cuenta',
    withoutAccount:
      'Puedes jugar, aprender y analizar sin cuenta. Tus preferencias y tu progreso se quedan entonces en tu navegador: el servidor no los ve. Solo se guarda una cookie, la de tu idioma, para que los mensajes del servidor usen el correcto (un año).',
    accountTitle: 'Con cuenta',
    accountPublic:
      'Tu nombre de usuario, avatar, puntuaciones, estadísticas y partidas recientes. Son públicos: así funciona una clasificación.',
    accountPassword: 'Una huella cifrada de tu contraseña, nunca la contraseña misma.',
    accountGoogle:
      'Si entras con Google: el identificador de tu cuenta de Google y, si está verificada, tu dirección de correo. Google, por su parte, sabe que entras en Le Coup Parfait.',
    accountEmail: 'Tu correo, si lo das: solo sirve para recuperar la contraseña.',
    accountProgress:
      'Tus partidas, tu progreso (lecciones, problemas, carrera, desafío del día), tus análisis y estudios guardados, las cuentas que sigue tu entrenador, tus amistades y tus desafíos.',
    accountSessions:
      'Tus sesiones, con el nombre del navegador para que reconozcas tus dispositivos, y la cookie que te mantiene dentro (30 días).',
    notificationsTitle: 'Notificaciones',
    notifications:
      'Si las activas, el dispositivo se registra con tu zona horaria, para que el recordatorio diario llegue a la hora correcta. En un navegador, el contenido va cifrado solo para él: Google, Mozilla o Apple lo transmiten sin poder leerlo. En la aplicación Android pasa por Firebase Cloud Messaging, de Google, que puede leer el título y el texto, por ejemplo «Alguien te invita a jugar». «Dejar de recibirlas» borra el registro.',
    outsideTitle: 'Lo que sale del servidor',
    outsideTablebase:
      'Finales de siete piezas o menos: solo se envía la posición a las tablas de finales de Lichess.',
    outsideImport:
      'Importar tus partidas: el nombre de usuario que escribes se envía a chess.com o Lichess.',
    outsideLichess:
      'Jugar en Lichess, si vinculas tu cuenta: tu navegador habla directamente con Lichess, que ve tus partidas y tu dirección IP. La autorización se queda en tu dispositivo y nunca llega a este servidor. «Desvincular» la revoca.',
    outsideCoach:
      'Tu entrenador, si le dejas seguir una cuenta: tu nombre de usuario de Chess.com o Lichess se guarda aquí, y nuestro servidor lee allí tus partidas con regularidad, hasta que lo detengas.',
    outsideAi:
      'El asistente de IA, si lo configuras: la posición o las jugadas, el análisis y tu pregunta van al proveedor que elijas (OpenAI, Anthropic, Google, Mistral, OVHcloud…), sin los nombres de los jugadores. Tu clave, si hace falta, pasa por este servidor, que no la guarda ni la escribe en ningún registro. A un modelo local, como Ollama, lo llama directamente tu navegador.',
    outsideEmail: 'Los correos para recuperar la contraseña, enviados a tu dirección.',
    outsideVoice:
      'La síntesis de voz de tu navegador puede usar un servicio en línea, según tu sistema. La voz propia del servidor no sale de él.',
    outsideNothingElse: 'Nada más: ninguna fuente, script o imagen se carga desde otro sitio.',
    chatTitle: 'El chat en las partidas',
    chat: 'Los mensajes de una partida en directo solo se conservan mientras dura. Si denuncias uno, se guarda con el nombre de quien lo escribió para que el administrador pueda leerlo, y se borra como máximo a los 90 días. Los jugadores que bloqueas se quedan en tu navegador.',
    retentionTitle: 'Cuánto tiempo',
    retention:
      'Tus datos se conservan mientras exista tu cuenta. Las sesiones caducan a los 30 días. La base de datos se copia cada día y cada copia se guarda 14 días: los datos borrados desaparecen del todo a las dos semanas.',
    deleteTitle: 'Eliminar tu cuenta',
    delete:
      'Puedes eliminar tu cuenta cuando quieras, desde tu perfil o desde la página dedicada, en la aplicación y en el navegador. Se borra todo lo que es solo tuyo. Tus partidas, que también son de tus rivales, quedan con un nombre anónimo, sin nada que apunte a ti.',
    rightsTitle: 'Tus derechos',
    rights:
      'Puedes pedir una copia de tus datos, su corrección o su eliminación escribiendo al contacto indicado arriba. En caso de desacuerdo, también puedes acudir a tu autoridad de protección de datos.',
  },

  horsLigne: {
    title: 'Sin conexión',
    pageNeedsNetwork: 'Esta página la necesita. Mientras tanto, puedes usar:',
    stillWorks: 'Lo que funciona sin conexión',
    retry: 'Reintentar',
    ratedNeedsNetwork: 'Las partidas puntuadas necesitan conexión.',
    engineTakesOver: 'Sin conexión: el ordenador sigue con el motor de tu dispositivo.',
    settingTitle: 'Sin conexión',
    settingBlurb: 'Lecciones, tus aperturas y partidas contra el ordenador, incluso en el tren.',
    ready: 'Listo',
    downloading: 'Descargando… {n} %',
    failed: 'La descarga se ha detenido. Inténtalo de nuevo.',
    download: 'Descargar',
    downloadSize: 'Descargar ({mo} MB)',
  },

  installDesktop: {
    title: 'En tu ordenador',
    intro:
      'Un icono en el escritorio y una ventana propia, sin pestañas ni barra de direcciones. No hay nada que descargar: es el mismo sitio.',
    button: 'Instalar en este ordenador',
    done: 'Instalado: Le Coup Parfait te espera en el escritorio.',
    chrome:
      'Chrome o Edge: haz clic en el icono de instalación, a la derecha de la barra de direcciones.',
    safari: 'Safari en Mac: menú Archivo y luego «Añadir al Dock».',
    firefox: 'Firefox no puede instalar un sitio: abre esta página en Chrome o Edge.',
  },

  install: {
    alreadyDone: 'Ya está hecho: estás leyendo esto desde la aplicación instalada.',
    ios: 'En iPhone y iPad: toca el botón de compartir y luego «Añadir a pantalla de inicio». Eso también activa las notificaciones.',
    blurb:
      'Un icono en la pantalla de inicio, a pantalla completa, sin barra de direcciones, y nada que descargar de una tienda: es el mismo sitio.',
    manual: 'Busca «Instalar» o «Añadir a pantalla de inicio» en el menú del navegador.',
  },

  leaderboard: {
    unavailable: 'Clasificación no disponible',
    unavailableHint: 'Vuelve en un momento. El resto del sitio funciona.',
    empty: 'Todavía no hay nadie en la clasificación',
    intro:
      'Clasificación Glicko-2, como en las grandes plataformas. Hacen falta al menos {n} partidas para aparecer.',
    gamesAndWinRate: '{n} partidas · {taux} % de victorias',
    emptyHint:
      'Juega {n} partidas puntuadas a este ritmo para aparecer aquí. Ambos jugadores necesitan cuenta.',
    conservativeBefore: 'El orden usa una',
    conservativeStrong: 'puntuación prudente',
    conservativeAfter:
      ' — se restan dos desviaciones típicas. Quien acaba de ganar tres partidas aún es una incógnita y no pasa al primer puesto. Jugar con regularidad reduce la duda y te hace subir.',
    provisionalNote:
      'El signo de interrogación indica una puntuación provisional: todavía se mueve mucho. Hacen falta unas diez partidas para afinarla, más si los rivales están lejos de tu nivel.',
  },

  verify: {
    alreadyDoneText: 'La dirección de {pseudo} ya estaba confirmada. No hay nada más que hacer.',
    thanksText:
      'Gracias, {pseudo}. Tu dirección servirá para recuperar la contraseña si la pierdes, y para nada más.',
    incompleteLink: 'Este enlace está incompleto.',
    serverUnreachable: 'No se puede contactar con el servidor.',
    alreadyDone: 'Ya estaba hecho',
    confirmed: 'Dirección confirmada',
    accountWorks: 'Tu cuenta funciona: solo falta confirmar la dirección.',
  },

  stakesList: {
    pageIntro:
      '{n} aperturas explicadas por lo que buscan y no por sus variantes: la idea, la estructura de peones, el plan de cada bando y la trampa de las diez primeras jugadas.',
    afterE4: 'Tras 1.e4',
    afterE4Sub: 'El centro tomado enseguida, y las seis formas de responder.',
    afterD4: 'Tras 1.d4',
    afterD4Sub: 'Más lento, más cerrado, con planes que duran treinta jugadas.',
    noCentrePawn: 'Sin peón en el centro',
    noCentrePawnSub: 'La inglesa y la Réti: el centro se controla de lejos, con piezas.',
    title: 'Lo que está en juego en las aperturas',
    intro:
      'Ninguna variante que memorizar. Saber diez jugadas de teoría no sirve si no sabes qué buscas en la undécima, y el rival casi siempre sale del libro en la cuarta. Lo que queda es el plan: cabe en tres frases por apertura y vale para toda la partida.',
    searchPlaceholder: 'Buscar una apertura, un código ECO, una trampa…',
    searchAria: 'Buscar en las fichas de aperturas',
    noMatch:
      'Ninguna ficha coincide con «{recherche}». El explorador conoce las 3810 aperturas con nombre.',
    explorerNote:
      '¿No está tu apertura? El explorador conoce 3810, las reconoce por transposición y da estadísticas por nivel.',
  },

  game: {
    timeLeftOf: 'Tiempo restante de {nom}',
    writesToYou: '{nom} te escribe',
    unreadMessages: '{n} mensajes sin leer',
    unreadMessagesOne: '{n} mensaje sin leer',
    yourTurn: 'Te toca',
    opponentTurn: 'El rival está pensando…',
    thinking: 'Pensando…',
    check: '¡Jaque!',
    checkmate: 'Jaque mate',
    stalemate: 'Ahogado — tablas',
    draw: 'Tablas',
    resign: 'Abandonar',
    offerDraw: 'Ofrecer tablas',
    drawOffered: 'Tablas ofrecidas',
    acceptDraw: 'Aceptar las tablas',
    declineDraw: 'Rechazar',
    takeback: 'Deshacer la jugada',
    takebackRequested: 'Deshacer solicitado',
    rematch: 'Revancha',
    newGame: 'Nueva partida',
    flipBoard: 'Girar el tablero',
    analyse: 'Analizar la partida',
    moves: 'Jugadas',
    captured: 'Piezas capturadas',
    hint: 'Pista',
    showThreats: 'Mostrar las amenazas',
    youWon: '¡Has ganado!',
    youLost: 'Has perdido',
    itsADraw: 'Tablas',
    byCheckmate: 'por jaque mate',
    byResignation: 'por abandono',
    byTimeout: 'por tiempo',
    byStalemate: 'por ahogado',
    byRepetition: 'por repetición',
    byFiftyMoves: 'por la regla de las cincuenta jugadas',
    byInsufficientMaterial: 'material insuficiente',
    ratingChange: 'Clasificación',
    over: {
      whiteWins: 'Ganan las blancas',
      blackWins: 'Ganan las negras',
      win: '¡Victoria!',
      loss: 'Derrota',
      draw: 'Tablas',
      close: 'Cerrar',
      against: 'contra {adversaire}',
      moveCount: '{n} jugadas',
      moveCountOne: '{n} jugada',
      share: 'Compartir',
      shareWin: 'He vencido a {adversaire} al ajedrez en {coups}. ¡Ahora tú!',
      shareLoss: '{adversaire} me ha vencido al ajedrez en {coups}. ¿Lo harás mejor?',
      shareDraw: 'Tablas contra {adversaire} en {coups}. ¿Lo harás mejor?',
      shareLocal: 'Una partida de ajedrez terminada en {coups}. ¿Jugamos una?',
      shareCopied: 'Resultado copiado',
      shareCopiedHint: 'Pégalo donde quieras.',
      shareFailed: 'No se pudo copiar',
      notRated: 'Partida no puntuada:',
      timeoutNoMate: 'se acabó el tiempo, pero el rival ya no podía dar mate',
      continueUntimed: 'Seguir sin reloj',
      continueUntimedHint:
        'La derrota por tiempo se mantiene; el resto no cuenta en tus estadísticas.',
      continuedUntimed:
        'Partida reanudada tras el final: este desenlace no cuenta en tus estadísticas.',
      rewindMate: 'Volver antes del mate',
      rewindMateHint:
        'La derrota sigue contando. Repite el final para ver qué se podía hacer. «Deshacer» va más atrás.',
      pgnEvent: 'Partida de Le Coup Parfait',
      seanceTheme: 'Tema de la sesión',
      seanceNever:
        'El tema no apareció en esta partida. A veces pasa: prueba la misma sesión en otra.',
      seanceFor: 'a tu favor',
      seanceAgainst: 'en tu contra',
      seanceMovesBefore: 'Apareció en tus jugadas',
      seanceMovesAfter: ': búscalas en la lista o en el análisis.',
      questTitle: 'Misión del día',
      questDone: '— hecho',
      questAllDone: 'Todas las misiones del día están hechas.',
      questRemaining: 'Te queda {n} misión hoy.',
      questRemainingPlural: 'Te quedan {n} misiones hoy.',
      questTodo: 'Todavía no: hace falta una victoria. Otra partida y listo.',
      backToQuests: 'Volver a las misiones del día',
      playAgain: 'Jugar otra partida',
      backToMenu: 'Volver al menú',
    },
    reasons: {
      checkmate: 'por jaque mate',
      stalemate: 'por ahogado — el rey no está en jaque, pero no hay ninguna jugada posible',
      resign: 'por abandono',
      timeout: 'por tiempo',
      draw: 'de mutuo acuerdo',
      insufficientMaterial: 'material insuficiente para dar mate',
      threefold: 'por triple repetición',
      fiftyMoves: 'por la regla de las cincuenta jugadas',
      aborted: 'partida anulada',
      abandoned: 'partida abandonada',
    },
    view2D: 'Vista 2D',
    view3D: 'Vista 3D',
    switchView: 'Cambiar de vista',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\no un PGN completo, o una posición FEN.',
    doneServer: 'Análisis terminado (motor del servidor).',
    doneBrowser: 'Análisis terminado (motor del navegador).',
    engineServer: 'Stockfish en el servidor',
    engineBrowser: 'Stockfish en el navegador',
    hideWhy: 'Ocultar',
    why: '¿Por qué?',
    winLossPoints: '−{n} pts',
    title: 'Análisis',
    pageTitle: 'El análisis, explicado',
    tagShort: 'Jugada a jugada, qué cambió la partida y cuál era la mejor.',
    moveLine: 'Jugada {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} puntos de victoria',
    tagLong:
      'Pega una partida y descubre, jugada a jugada, qué la cambió: la mejor jugada en el tablero y el motivo explicado.',
    noMove: 'Ninguna jugada reconocida.',
    noMoveHint: 'Pega un PGN, un FEN o una lista de jugadas.',
    failed: 'El análisis ha fallado.',
    tryAgainSoon: 'Inténtalo en un momento.',
    notFound: 'Análisis no encontrado.',
    notFoundHint: 'Puede que se haya borrado.',
    reopenFailed: 'No se pudo reabrir ese análisis.',
    handedOverEmpty: 'La partida recibida no tenía jugadas.',
    handedOverEmptyHint: 'Pega el PGN a mano o vuelve a jugar una partida.',
    clipboardUnavailable: 'El portapapeles no está disponible.',
    clipboardUnavailableHint: 'Pega el texto a mano.',
    onlineGames: 'Tus partidas en línea',
    onlineGamesHint:
      'Chess.com o Lichess, solo con el nombre de usuario. Sin cuenta aquí, y no se guarda nada.',
    gameToAnalyse: 'Partida que analizar',
    halfMoves: '{n} medias jugadas',
    pastePlaceholder: 'Pega un PGN, una lista de jugadas o un FEN',
    whichSide: '¿Qué bando eres?',
    neitherSide: 'Ninguno',
    sideHint: 'Las explicaciones se dirigirán a este jugador, también en las jugadas de su rival.',
    depthLabel: 'Profundidad del análisis',
    depthHint:
      'Más profundo = más fiable, pero más lento. 18 basta para ver los errores de un jugador de club; 24 para separar dos buenas jugadas.',
    handedOverReady:
      'Tu partida está lista, con tu color puesto. Ajusta la profundidad si quieres y lanza el análisis.',
    sharedServer:
      'El motor analiza cada posición en un servidor compartido: cuenta unos treinta segundos por partida. Es gratis y sin límite, pero hay una sola máquina.',
    phasePositionsServer: 'Evaluando posiciones (motor del servidor)',
    phasePositionsBrowser: 'Evaluando posiciones (motor del navegador)',
    phaseWriting: 'Escribiendo las explicaciones',
    abort: 'Abandonar el análisis',
    engineNote:
      'El análisis usa primero el Stockfish del servidor. Si no está disponible, sigue en tu navegador, con algo menos de profundidad.',
    pgnEvent: 'Análisis de Le Coup Parfait',
    pgnCopied: 'PGN copiado',
    pgnCopiedHint: 'Pégalo donde quieras: lleva las anotaciones.',
    copyRefused: 'El navegador rechazó la copia',
    copyRefusedHint: 'Usa «PGN» para obtener el archivo.',
    imageFailed: 'No se pudo crear la imagen',
    imageFailedHint: 'El navegador no quiso dibujar la posición.',
    imageSaved: 'Imagen guardada',
    imageSavedHint: 'La posición, con la última jugada marcada.',
    gameResult: 'Resultado de la partida',
    backToDashboard: 'Volver al panel: curva, alternativas, momentos clave',
    stepByStepTitle: 'Repasar paso a paso: un tablero, una frase, un botón',
    stepByStep: 'Paso a paso',
    voiceOn: 'Activar la voz',
    voiceOff: 'Desactivar la voz',
    copyPgnTitle: 'Copiar el PGN anotado para analizarlo en otro sitio',
    downloadPgnTitle: 'Descargar la partida anotada en PGN',
    saveImageTitle: 'Guardar la posición como imagen PNG',
    analyseAGame: 'Analizar una partida',
    otherGame: 'Otra partida',
    recommendedLine: 'Línea recomendada',
    notReplayable: 'Esa jugada no se puede repetir en esta posición: explicarla sería inventar.',
    whatYouCouldPlay: 'Lo que podías haber jugado',
    rankTitle: 'Jugada n.º {rang} de {total} según el motor',
    moveNotationTitle: 'La jugada, en notación de ajedrez',
    scoreTitle: 'Evaluación tras esta jugada, en peones. Positivo: las blancas están mejor.',
    engineLineTitle: 'Línea prevista por el motor: {coups}',
    playedTitle: 'La jugada que hiciste en la partida',
    played: 'jugada',
    bestTitle: 'La primera opción del motor en esta posición: la que había que jugar',
    best: 'mejor',
    summary: 'Balance de la partida',
    accuracy: 'Precisión',
    noTurningPoint:
      'Ninguna jugada dio la vuelta a la partida: la ventaja nunca cambió de lado de golpe.',
    keyMoments: 'Momentos clave',
    winner: 'Ganador de la partida',
    averageLossOf: 'pérdida media: {acpl} centipeones ·',
    performanceOf: 'rendimiento en esta partida ≈ {elo} Elo',
    performanceTitle:
      'Lo que valen las jugadas de esta partida, no tu clasificación. Basta un error grave para perder una partida bien jugada, y un rival débil favorece la medida.',
    import: 'Importar una partida',
    importPlaceholder: 'Pega aquí un PGN, un FEN o una lista de jugadas…',
    analyse: 'Iniciar el análisis',
    analysing: 'Analizando…',
    depth: 'Profundidad',
    bestMove: 'Mejor jugada',
    yourMove: 'Tu jugada',
    evaluation: 'Evaluación',
    evalBar: 'Barra de evaluación',
    whyBetter: 'Por qué es mejor',
    engineLines: 'Variantes del motor',
    openingPlayed: 'Apertura jugada',
    estimatedLevel: 'Nivel estimado',
    averageLoss: 'Pérdida media',
    exportPgn: 'Exportar en PGN',
    speak: 'Leer en voz alta',
    stopSpeaking: 'Detener la lectura',
  },

  ia: {
    title: 'Asistente de IA',
    optional: 'Opcional. Todo lo demás de la aplicación funciona sin él.',
    blurbBefore:
      'La explicación de cada jugada la escribe la aplicación, sin conexión y sin ninguna clave. Al conectar tu propia cuenta añades una cosa más:',
    blurbStrong: 'hacer revisar una partida entera y plantear tus propias preguntas',
    blurbAfter: ': «¿y si hubiera jugado otra cosa?», «¿por qué es débil esa casilla?».',
    enable: 'Activar el asistente',
    enableHint: 'Con tu propia cuenta, o con un servicio gratuito que no la pide.',
    provider: 'Proveedor',
    onYourMachine: 'en tu equipo',
    keyRequired: 'clave obligatoria',
    keyOptional: 'clave opcional',
    apiKey: 'Clave de API',
    pasteKey: 'Pega aquí tu clave',
    keyOptionalPlaceholder: 'Déjalo vacío si el servicio no la pide',
    keyStorage:
      'Se guarda solo en este navegador: nunca en nuestros servidores, nunca ligada a tu cuenta.',
    model: 'Modelo',
    refreshList: 'Actualizar la lista',
    pickModel: '— elige un modelo —',
    savedModel: '{modele} (guardado)',
    noModelLocal: 'Ningún modelo detectado. Arranca el servicio, descarga un modelo y actualiza.',
    noModelRemote:
      'Introduce tu clave para ver la lista, o escribe el identificador del modelo que usa tu proveedor.',
    retiredModel:
      'Este modelo es de una generación retirada. Fallará a la primera llamada: elige uno más reciente.',
    seeModels: 'Ver los modelos que ofrece {fournisseur} ↗',
    answerLength: 'Longitud de las respuestas',
    lengthShort: 'muy breve',
    lengthMedium: 'medida',
    lengthLong: 'detallada',
    testConnection: 'Probar la conexión',
    testOk: 'responde',
    testKo: 'error',
    answers: 'El asistente responde.',
    noAnswer: 'El asistente no responde.',
    remoteKeyBefore: 'Tu clave se guarda en este navegador y solo se envía a',
    remoteKeyMiddle:
      '. Como los navegadores prohíben llamar directamente a estos servicios, la petición',
    remoteKeyStrong: 'pasa por este servidor',
    remoteKeyAfter:
      ', que la reenvía sin conservar nada. En una instancia que no alojas tú, eso supone confiar en quien la aloja; un servicio local no tiene ese inconveniente.',
    localKeyBefore:
      'Este servicio funciona en tu equipo: tu navegador habla con él directamente, y',
    localKeyStrong: 'nada pasa por nuestros servidores',
    localKeyAfter:
      '. Si la llamada falla, suele ser porque hay que autorizarlo a responder a páginas web (variable',
    localKeyEnd: 'para Ollama).',
    keysCleared: 'Claves borradas de este navegador.',
    clearKeys: 'Borrar todas mis claves de este navegador',
    otherService: 'Otro servicio',
    removeProvider: 'Quitar {nom}',
    customName: 'Nombre',
    customUrl: 'Dirección de la API',
    customUrlHint: 'La raíz compatible con OpenAI, sin «/chat/completions».',
    customAdd: 'Añadir',
    addOpenAiService: 'Añadir un servicio compatible con OpenAI',
    badAddress: 'Dirección no válida.',
    badAddressHint: 'Por ejemplo: https://api.groq.com/openai/v1',
    defaultCustomName: 'Servicio compatible con OpenAI',
    groupFree: 'Gratuitos',
    groupAccount: 'Con tu cuenta',
    noKeyNeeded: 'sin clave',
    freeKey: 'clave gratuita',
    someModelsFree: 'en parte gratuito',
    getKey: 'Crear una clave en {fournisseur} ↗',
    mayLog: 'Este proveedor puede conservar las peticiones gratuitas.',
    nonCommercial: 'Oferta gratuita solo para uso no comercial.',
    keyIsBilled: 'Gratis sin clave. Si introduces una, el uso se factura.',
    emptyAnswer:
      'El modelo no ha respondido nada. Inténtalo de nuevo o elige otro en los ajustes del asistente.',
    freeLimit:
      'Se ha alcanzado el límite gratuito de este servicio. Elige otro proveedor gratuito o inténtalo más tarde.',
    cutShort: 'La respuesta se cortó antes del final.',
    gameTitle: 'Balance de la partida por una IA',
    gameInvite:
      'Una IA repasa tu partida a partir del análisis del motor: qué la decidió y qué trabajar.',
    gameConnect: 'Conectar una IA',
    gameStart: 'Hacer el balance de la partida',
    gameWarning: 'Escrito por una IA: puede equivocarse. Mandan las cifras del motor.',
    gameSettings: 'Ajustes del asistente de IA',
    askHabit: '¿Qué error se repite más?',
    askTraining: '¿Qué debería trabajar esta semana?',
  },

  commentary: {
    winChancesLost: ' · −{n} pts de probabilidad de ganar',
    best: 'mejor',
    listenWhy: 'Escuchar por qué {coup}',
    listenExplanationOf: 'Escuchar la explicación de {coup}',
    playInstead: '{coup}: mejor esta',
    notReplayable: 'Esa jugada no se puede repetir en esta posición.',
    notReplayableHint: 'Explicarla sería arriesgarse a inventar.',
    placeholder:
      'El modo comentado está activado. Tras cada jugada verás qué podías jugar, con las tres mejores opciones y su motivo.',
    staleBefore: 'Sobre tu jugada',
    staleAfter: ': la posición ha cambiado desde entonces.',
    check: 'Jaque',
    mate: 'Mate',
    review: 'Volver a mirar',
    analysing: 'Analizando la jugada…',
    muteVoice: 'Silenciar la voz',
    unmuteVoice: 'Activar la voz',
    replayFull: 'Volver a oír la explicación completa',
    replay: 'Volver a oír la explicación',
    hideBestMove: 'Ocultar en el tablero la jugada sugerida',
    showBestMove: 'Mostrar en el tablero la jugada sugerida',
    bestMoveAria: 'Mostrar la jugada sugerida',
    resume: 'Reanudar la partida',
    pauseToRead: 'Pausar para leer',
    resumeShort: 'Continuar',
    pauseShort: 'Pausa',
    whatYouCouldPlay: 'Lo que podías haber jugado',
    played: 'jugada',
    yourMoveBest: 'Tu jugada: la mejor',
    nothingBetter: 'El motor no tenía nada mejor.',
    disable: 'Desactivar el modo comentado',
    toggleTitle: 'Comentar cada jugada en directo',
    mode: 'Modo comentario',
  },

  quality: {
    brilliant: 'Brillante',
    great: 'Jugada única',
    best: 'Mejor jugada',
    excellent: 'Excelente',
    good: 'Buena jugada',
    book: 'Teoría',
    forced: 'Jugada forzada',
    inaccuracy: 'Imprecisión',
    mistake: 'Error',
    blunder: 'Error grave',
    miss: 'Ocasión perdida',
  },

  legend: {
    aria: 'Qué significan las flechas',
    safeWins: 'Ganas material',
    safeWinsTitle: 'Esta jugada gana más de lo que arriesga.',
    safeSquare: 'Casilla segura',
    safeSquareTitle: 'Allí la pieza no está atacada, o está defendida.',
    evenTrade: 'Cambio igualado',
    evenTradeTitle: 'Pierdes tanto como capturas.',
    losesPiece: 'Pierdes la pieza',
    losesPieceTitle: 'La pieza sería capturada sin compensación suficiente.',
    played: 'Tu jugada',
    playedTitle: 'La jugada que acabas de hacer.',
    playedBad: 'Tu jugada (error)',
    playedBadTitle: 'La jugada hecha: el motor la considera claramente peor.',
    best: 'Mejor esta',
    bestTitle: 'Lo que debías jugar en lugar de tu jugada, en la posición anterior.',
    hint: 'Pista',
    hintTitle: 'La jugada que sugiere la pista.',
    look: 'Para mirar',
    lookTitle: 'Lo que te muestra el entrenador.',
    danger: 'Amenaza',
    dangerTitle: 'Una jugada del rival a vigilar.',
    solution: 'La solución',
    solutionTitle: 'La jugada esperada.',
    yourMoveNamed: '{coup}: tu jugada',
    insteadNamed: '{coup}: en lugar de tu jugada',
    playedNamed: '{coup}: la jugada hecha',
    mistakeNamed: '{coup}: error',
  },

  learn: {
    title: 'Aprender',
    subtitle: 'Lecciones guiadas, a tu ritmo, con un tablero y una voz.',
    pageTitle: 'Aprender ajedrez',
    intro:
      '{lecons} lecciones guiadas, {etapes} pasos y una voz que explica cada jugada. Puedes empezar sin saber nada: la primera lección parte de un tablero vacío.',
    yourProgress: 'Tu progreso',
    lessonsOf: '{faites} / {total} lecciones',
    resumeWhere: 'Sigue donde lo dejaste',
    whereToStart: 'Por dónde empezar',
    chapterN: 'capítulo {n}',
    stepOf: 'paso {n} / {total}',
    stepsCount: '{n} pasos',
    chaptersCount: 'capítulos: {n}',
    expandAll: 'Desplegar todo',
    collapseAll: 'Plegar todo',
    chapterHeading: 'Capítulo {n}',
    doneOf: '{faites} / {total} hechas',
    resumable: 'se puede retomar',
    totalHours:
      'Unas {n} horas de contenido en total. Ninguna lección está bloqueada: ve adonde quieras, en el orden que quieras.',
    palierTitle: 'Tu nivel',
    palierBlurb:
      'El programa ordenado por lo que más puntos te cuesta a tu nivel, y los motivos que de verdad se te escapan.',
    palierDetail: 'Según tu puntuación o una prueba de doce posiciones',
    principesTitle: 'Principios y lista de control',
    principesBlurb:
      'Cuatro preguntas antes de cada jugada y los principios de las tres fases, cada uno con su excepción.',
    principesDetail: 'La lista también se muestra durante tus partidas',
    ecouteTitle: 'Escuchar el programa',
    ecouteBlurb:
      'Las lecciones leídas en voz alta, sin tocar nada. Para repasar mientras haces otra cosa.',
    ecouteDetail: '{etapes} pasos, uno tras otro',
    seanceTitle: 'Sesión de entrenamiento',
    seanceShort: 'una partida en torno a un solo tema',
    seanceBlurb:
      'Una partida con un tema anunciado antes de empezar y un repaso que te dice dónde apareció.',
    seanceDetail: 'Rival adaptado a tu nivel',
    chapters: 'Capítulos',
    lessons: 'lecciones',
    minutes: 'min',
    start: 'Empezar',
    resume: 'Continuar',
    completed: 'Terminada',
    locked: 'Por desbloquear',
    nextLesson: 'Lección siguiente',
    previousLesson: 'Lección anterior',
    yourTurnToPlay: 'Te toca: haz la jugada indicada.',
    correct: '¡Exacto!',
    tryAgain: 'No del todo — inténtalo otra vez.',
    showMe: 'Enséñamelo',
    replay: 'Volver a ver',
    progress: 'Progreso',
    levels: {
      beginner: 'Principiante',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
    },
  },

  train: {
    title: 'Entrenar',
    intro:
      'Las mismas posiciones, cuatro maneras de usarlas: buscar la jugada justa, reconocerla rápido, resolver una al día o medir tu nivel.',
    puzzles: 'Problemas',
    puzzlesBlurb:
      'Una posición, una jugada que encontrar. La dificultad sigue la tuya, y un error no cierra el ejercicio.',
    puzzlesDetail: '6 millones de posiciones · 12 temas · puntuación personal',
    rush: 'Puzzle rush',
    rushBlurb:
      'El mayor número de posiciones antes de que acabe el tiempo. Ya no se calcula, se reconoce.',
    rushDetail: '3 minutos, 5 minutos o supervivencia · a los tres errores se acaba la ronda',
    daily: 'Reto del día',
    dailyBlurb:
      'Una sola posición, la misma para todo el mundo de tu nivel. La próxima llega a medianoche.',
    dailyDetail: 'Cuenta para la racha y para las misiones del día',
    dailyDone: 'hecho',
    levelTest: 'Prueba de nivel',
    levelTestBlurb:
      'Doce posiciones, más difíciles o más fáciles según tus respuestas. Al final, un nivel estimado y lo que conviene trabajar.',
    levelTestDetail: 'Seis minutos · no afecta ni a tu Elo ni a tu puntuación de problemas',
  },

  progress: {
    title: 'Progresar',
    intro:
      'Las lecciones y la carrera para aprender, las posiciones para practicar, las referencias a mano. Tu nivel te dice por dónde empezar.',
    metaDesc:
      'Tu nivel, la prueba de nivel, las lecciones guiadas, la carrera y los problemas, en un solo lugar.',
    palier: 'Tu nivel',
    palierBlurb: 'Lo que más puntos cuesta en tu nivel y los motivos que se te escapan.',
    palierDetail: 'Según tu puntuación o la prueba de nivel',
    levelTest: 'Prueba de nivel',
    levelTestBlurb:
      'Posiciones más o menos difíciles según tus respuestas. Al final, un nivel y qué trabajar.',
    levelTestDetail: 'No afecta ni a tu Elo ni a tu puntuación de problemas',
    lessons: 'Lecciones guiadas',
    lessonsBlurb: 'Un tablero, una voz que explica cada jugada y nada bloqueado.',
    lessonsDetail: '{n} lecciones, de las reglas al repertorio de aperturas',
    career: 'Carrera',
    careerBlurb: 'Capítulos que superar, cada uno con una lección, problemas y un duelo.',
    careerDetail: 'Requiere una cuenta, para guardar tu progreso',
    puzzles: 'Problemas',
    puzzlesBlurb: 'Una posición, una jugada que encontrar. La dificultad sigue la tuya.',
    puzzlesDetail: 'Un error no termina el ejercicio',
    daily: 'Reto del día',
    dailyBlurb: 'La misma posición para todos los de tu nivel. La próxima llega a medianoche.',
    dailyDetail: 'Cuenta para tu racha',
    dailyDone: 'hecho',
  },

  level: {
    title: 'Prueba de nivel',
    intro:
      'Doce posiciones, más o menos difíciles según tus respuestas. Al final, un nivel estimado y lo que te hará progresar.',
    howItWorks: 'Cómo funciona',
    how1: 'Una posición, una jugada, y a la siguiente. Si aciertas, la próxima es más difícil; si no, más fácil. Sin pistas ni segundo intento.',
    how2: 'Las posiciones vienen del catálogo de Lichess, y su dificultad se midió con millones de intentos. No es una opinión, es una medida.',
    how3: 'Este test no cambia ni tu puntuación de puzles ni tu Elo. Calcula seis minutos.',
    lastTest: 'Última prueba: {elo} el {date}. Repetirla sustituirá ese resultado.',
    start: 'Empezar el test',
    seeMyTier: 'Ver mi nivel',
    loadFailed: 'No se pudo cargar la posición.',
    serviceDown: 'El servicio de puzles no responde.',
    needsCatalogue: 'La prueba volverá pronto. Mientras tanto puedes jugar una partida.',
    levelSetFailed: 'Tu nivel está medido, pero no se pudo fijar el rival de partida.',
    positionOf: 'Posición {n} de {total}',
    positionRating: 'puntuación {cote}',
    whiteToPlay: 'Juegan blancas: encuentra la mejor jugada.',
    blackToPlay: 'Juegan negras: encuentra la mejor jugada.',
    found: 'Encontrada',
    missed: 'Fallado',
    theMoveWas: 'La jugada era',
    nothingToFix:
      'Nada que corregir ahora: la prueba mide, no enseña. Volverás a ver este motivo en la lista del final.',
    nextPosition: 'Posición siguiente',
    seeMyLevel: 'Ver mi nivel',
    whereWeAre: 'Cómo va la medición',
    nextAround: 'Próxima posición, hacia',
    narrowing: 'La estimación se afina con cada respuesta.',
    yourLevel: 'Tu nivel estimado',
    foundOf: '{reussies} / {total} encontradas',
    inGame: 'en partida, más o menos: la escala del Elo de la aplicación',
    range: 'entre {bas} y {haut}',
    pickedUp: 'Hemos recuperado tu prueba de nivel',
    pickedUpHint:
      'Tu puntuación inicial es {elo} en vez de empezar de cero. Tus primeras partidas la ajustarán.',
    unknownPosition: 'No se encuentra una de las posiciones de la prueba.',
    incoherentRun: 'Este recorrido no parece una prueba hecha hasta el final.',
    onPuzzleScale: 'en la escala de los puzles',
    twoNumbers:
      'Las dos cifras son distintas, y es normal: un puzle avisa de que hay algo que encontrar; una partida, nunca. Usa la primera para elegir rival y la segunda para elegir ejercicios.',
    yourTier: 'Tu nivel',
    firstOpponentBefore: 'Primer rival propuesto contra el ordenador:',
    firstOpponentAfter:
      'Los {paliers} niveles siguen accesibles con el control deslizante, en ambos sentidos, y tu puntuación solo cambia jugando.',
    whatProgresses: 'Lo que me hace progresar ahora',
    playAtThisLevel: 'Jugar a este nivel',
    retake: 'Repetir el test',
  },

  tier: {
    sources: {
      partie: 'según tu clasificación en partidas',
      puzzle: 'estimado según tu clasificación de puzles',
      test: 'según tu prueba de nivel',
      declare: 'según lo que indicaste al registrarte',
    },
    title: 'Tu nivel',
    intro:
      'El programa ordenado no por capítulos, sino por lo que más puntos te cuesta a tu nivel. Aquí no hay nada nuevo que aprender: solo el orden en que hacerlo.',
    yourLevel: 'Tu nivel',
    nextTierFrom: 'Siguiente nivel desde {min}: {nom}.',
    takeTest: 'Hacer la prueba de nivel',
    retake: 'Repetir el test',
    fromDeclaration:
      'Esta cifra viene de tu respuesta al registrarte, no de una medición. Doce posiciones bastan para comprobarla.',
    stale:
      'Tu medición tiene {jours} días. Si has trabajado desde entonces, este programa ya no es el tuyo.',
    testNeutral:
      'Doce posiciones, seis minutos. La prueba no toca ni tu Elo ni tu puntuación de puzles.',
    unknown:
      'Todavía no sabemos dónde estás: ninguna partida clasificatoria, ningún puzle. Doce posiciones bastan para saberlo, sin tocar ninguna puntuación.',
    showAnyway: 'Estoy empezando, enséñamelo igualmente',
    weaknesses: 'Lo que de verdad se te escapa',
    weaknessesCount: '{n} motivos medidos',
    weaknessesHint:
      'Calculado con tus puzles, motivo por motivo. Los vistos menos de cinco veces no cuentan: dos fallos de dos no significan nada.',
    weaknessFound: '{n} de {total} encontrados',
    bestReturn: 'Lo que más rinde ahora mismo',
    tierNamed: 'Nivel',
    eloAndAbove: '{min} Elo o más',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} palancas, por orden de rendimiento',
    practise: 'Llevarlo a la práctica',
    practiseHint:
      'Una partida de entrenamiento a tu nivel: rival a tu medida, un tema anunciado antes de empezar, modo comentado y un balance de dónde apareció el tema.',
    session: 'Sesión de entrenamiento',
    sixTiers: 'Los seis niveles',
    backToMine: 'Volver a mi nivel',
    alreadySeen: 'ya visto',
    lessonNamed: 'Lección · {titre}',
    guidedLesson: 'Lección guiada',
    puzzlesOnTheme: 'Puzles de este tema',
    inGameSpeed: '({cadence}, partidas: {parties})',
    inGameSpeedOne: '({cadence}, partidas: {parties})',
    provisionalLeft: '— aún provisional: faltan al menos {n} partidas para estabilizarlo',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Principios y lista de control',
    intro:
      'Cuatro preguntas antes de jugar y {n} principios de conducta, cada uno con el caso en que no se aplica.',
    theMemo: 'la lista de control',
    beforeEveryMove: 'Antes de cada jugada.',
    memoHint:
      'Diez segundos, en este orden. La primera pregunta es la más importante y la más olvidada: en los niveles bajos, el error más frecuente es seguir el propio plan sin haber mirado la jugada del rival.',
    showInGame: 'Mostrar la lista durante mis partidas',
    showInGameHint:
      'Un panel plegable bajo el tablero, contra el ordenador. Quítalo en cuanto tengas el reflejo: ese es el fin de toda ayuda.',
    listTitle: 'Los principios y sus excepciones',
    shownCount: 'Mostrados: {n}',
    opening: 'Apertura',
    endgame: 'Final',
    positional: 'Juego posicional',
    phase: 'Fase de la partida',
    allPhases: 'Todo',
    middlegameShort: 'Medio juego',
    spokenPrinciple: '{regle} {pourquoi} Salvo: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Ponerlos en práctica',
    practiseHint:
      'Un principio leído no cambia nada; un principio aplicado veinte veces seguidas lo cambia todo. Las sesiones didácticas anuncian un tema antes de empezar, justo para eso.',
    readAloud: 'Cada principio se puede leer en voz alta: el altavoz, a la derecha.',
  },

  elo: {
    title: 'Calculadora Elo',
    intro:
      'Tu Elo, tu coeficiente, tus partidas: lo que el torneo te da o te cuesta, partida a partida, y tu rendimiento. La fórmula es la de la FIDE.',
    yourRating: 'Tu Elo',
    ratingRange: 'Entre 1000 y 3500.',
    coefficient: 'Coeficiente K',
    k40: 'menos de 30 partidas puntuadas, o menos de 18 años y por debajo de 2300',
    k20: 'el caso general, por debajo de 2400',
    k10: 'una vez alcanzado 2400, aunque se baje después',
    win: 'Victoria',
    drawResult: 'Tablas',
    loss: 'Derrota',
    gamesHint: 'Elo del rival y luego el resultado',
    yourGames: 'Tus partidas',
    opponentRating: 'Elo del rival {n}',
    gameResult: 'Resultado de la partida {n}',
    removeGame: 'Quitar la partida {n}',
    addGame: 'Añadir una partida',
    summary: 'Balance',
    change: 'Variación',
    newRating: 'nuevo Elo',
    score: 'Puntos',
    expected: 'esperados',
    performance: 'Rendimiento',
    opponentsAt: 'rivales de',
    onAverage: 'de media',
    formulaNote:
      'Puntos esperados según la fórmula logística, con la diferencia limitada a 400 puntos como hace la FIDE; rendimiento leído en su tabla de conversión, limitado a ±800. La federación francesa aplica la misma fórmula a su Elo nacional.',
  },

  listen: {
    stepHeader: 'paso {n} / {total}',
    playing: 'reproduciendo',
    paused: 'en pausa',
    stepOf: 'paso {n} / {total}',
    title: 'Escuchar el programa',
    intro:
      'El programa leído en voz alta, sin tocar nada: el entrenador habla, el tablero sigue y el paso siguiente llega cuando termina la frase. Para repasar mientras haces otra cosa.',
    revisionBefore:
      'Los pasos que normalmente te piden una jugada se juegan solos: escuchas la solución en vez de buscarla. Es, por tanto, un',
    revisionStrong: 'repaso',
    revisionMiddle: ' y no un aprendizaje. Empieza por',
    revisionLink: 'las lecciones guiadas',
    revisionAfter: 'la primera vez, y escúchalas después.',
    wholeCurriculum: 'Todo el programa',
    wouldAskYou: 'En la lección, aquí se te pediría: {consigne}. La jugada se hace por ti.',
    previousStep: 'Paso anterior',
    nextStep: 'Paso siguiente',
    pause: 'Pausa',
    listen: 'Escuchar',
    previousLesson: 'Lección anterior',
    nextLesson: 'Lección siguiente',
    doItForReal:
      '¿Te interesa esta lección? Hazla de verdad: {lecon}. Se recuerda lo que se ha jugado, no lo que se ha oído.',
  },

  puzzles: {
    solutionSpoken: 'La solución es {coup}',
    title: 'Problemas',
    streakChip: 'racha de {n}',
    subtitle: 'Seis millones de posiciones tácticas, ordenadas por tema y por nivel.',
    yourRating: 'Tu puntuación en problemas',
    findTheMove: 'Encuentra la mejor jugada',
    whiteToPlay: 'Juegan las blancas',
    blackToPlay: 'Juegan las negras',
    correct: '¡Bien visto!',
    incorrect: 'No es eso.',
    solved: 'Resuelto',
    next: 'Siguiente problema',
    retry: 'Reintentar',
    showSolution: 'Ver la solución',
    themes: 'Temas',
    allThemes: 'Todos los temas',
    streak: 'Racha',
    loadFailed: 'No se ha podido cargar un problema.',
    unusable: 'Este puzle no sirve',
    unusableHint: 'La posición de este puzle no coincide con su solución. El siguiente irá bien.',
    noneAvailable: 'No hay problemas disponibles',
    emptyBase: 'Los puzles volverán pronto. Inténtalo de nuevo en un momento.',
    serviceDown: 'El servicio de puzles no responde.',
    spokenWhite: 'Juegan blancas. Encuentra la mejor jugada.',
    spokenBlack: 'Juegan negras. Encuentra la mejor jugada.',
    onlyOne: 'Encuentra la mejor jugada. Solo hay una.',
    findBest: '— encuentra la mejor jugada',
    notIt: 'No es esa. Prueba otra vez.',
    solutionIs: 'Solución:',
    dailyDone: '¡Desafío del día superado!',
    dailyAlreadyDone: 'ya hecho hoy',
    dailyOnlyOne: 'una sola posición',
    timedRun: 'Contrarreloj',
    solvedTitle: '¡Resuelto!',
    solvedDaily:
      'Era la posición del día, la misma para todos los de tu nivel. La siguiente llega a medianoche.',
    solvedFirstTry: 'A la primera. Es justo lo que había que ver.',
    solvedAfterTries: 'Bien jugado. Haz otro del mismo tema para fijar el motivo.',
    failedTitle: 'Fallado',
    shouldHavePlayed: 'La jugada era',
    replayRevealed:
      'Vuelve a jugar la posición: haciendo tú la jugada acabarás reconociendo el motivo a simple vista.',
    replayOrReveal:
      'Vuelve a jugar la posición, o pide la solución si te atascas: haciendo tú la jugada acabarás reconociendo el motivo.',
    whatToSee: 'Lo que había que ver',
    puzzleRating: 'Puntuación en problemas: {cote}',
    skip: 'Saltar',
    restart: 'Volver a empezar',
    myQuests: 'Mis misiones',
    leaveDaily: 'Otros problemas',
    seeCategory: 'Mostrar la categoría',
    accountHint: 'Crea una cuenta para seguir tu puntuación de puzles y no repetir posiciones.',
    themeNames: {
      all: 'Todos',
      fork: 'Horquilla',
      pin: 'Clavada',
      skewer: 'Enfilada',
      discoveredAttack: 'Ataque a la descubierta',
      hangingPiece: 'Pieza colgada',
      mateIn1: 'Mate en 1',
      mateIn2: 'Mate en 2',
      backRankMate: 'Mate del pasillo',
      sacrifice: 'Sacrificio',
      promotion: 'Promoción',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Pieza atrapada',
      quietMove: 'Jugada tranquila',
    },
    dailyPuzzle: 'Problema del día',
  },

  session: {
    badge: 'sesión',
    opponentLevel: '{elo} Elo · nivel {niveau}',
    atThisTier: 'en este escalón: {n}',
    title: 'Sesión de entrenamiento',
    countOne: 'sesiones: {n}',
    countMany: 'sesiones: {n}',
    intro:
      'Una partida contra el ordenador con un rival de tu nivel, un tema anunciado antes de empezar y un resumen que te dice dónde apareció ese tema.',
    whichLevel: 'A qué nivel',
    opponentBefore: 'Tu rival:',
    opponentAfter:
      ', unos {elo} Elo, más o menos tu nivel. Una sesión no es una prueba de fuerza: con un rival demasiado fuerte, el tema nunca aparece.',
    whichTheme: 'Sobre qué tema',
    pickForMe: 'Elige por mí',
    beforeStarting: 'Antes de empezar',
    commentEachMove: 'Comentar cada jugada',
    commentEachMoveHint:
      'Después de cada jugada tuya, las tres mejores opciones con su motivo, y la sugerida con una flecha. También se juega bien sin ello.',
    whatYouWatch: 'En qué te fijas',
    atTheEnd: 'Al final',
    debriefPromise:
      'El resumen contará las posiciones donde apareció «{theme}», a tu favor y en tu contra, y dirá en qué jugadas.',
    start: 'Empezar la sesión',
    pickTheme: 'Elige un tema',
  },

  coach: {
    nav: 'Mi entrenador',
    navHint: 'Sigue tus partidas de Chess.com y Lichess',
    metaTitle: 'Mi entrenador',
    metaDesc:
      'El entrenador lee tus partidas de Chess.com y Lichess, las analiza y te dice qué trabajar.',
    title: 'Mi entrenador',
    intro: 'Analiza tus partidas de Chess.com y Lichess, incluso cuando no estás.',
    gateTitle: 'El entrenador necesita una cuenta',
    gateWhy: 'Guarda tus partidas y tus errores a tu nombre.',
    gain1: 'Tus partidas de Chess.com y Lichess, analizadas solas',
    gain2: 'Tus errores, listos para repasar',
    gain3: 'Lo primero que hay que trabajar',
    loadFailed: 'No se puede contactar con tu entrenador.',
    saveFailed: 'Ahora mismo no se puede cambiar.',
    toWorkOn: 'Para trabajar',
    opening: 'Apertura',
    middlegame: 'Medio juego',
    endgame: 'Final',
    adviceOpening: 'Es al principio de la partida donde más pierdes.',
    adviceMiddlegame: 'Es en mitad de la partida donde más pierdes.',
    adviceEndgame: 'Es al final de la partida donde más pierdes.',
    trainOpening: 'Practicar mis aperturas',
    trainMiddlegame: 'Resolver puzles',
    trainEndgame: 'Jugar finales',
    yourMistakes: 'Tus errores',
    nothingStandsOut: 'Nada que señalar',
    keepPlaying: 'Sigue jugando: tu entrenador dirá más con más partidas.',
    review: 'Repasar mis {n} errores',
    reviewOne: 'Repasar mi error',
    won: 'Ganadas',
    drawn: 'Tablas',
    lost: 'Perdidas',
    accuracy: 'Precisión',
    percent: '{n} %',
    lastGames: 'Últimas partidas',
    noMistake: 'sin errores',
    mistakes: '{n} errores',
    mistakesOne: '1 error',
    accounts: 'Cuentas seguidas',
    follow: 'Seguir',
    stop: 'Parar',
    stopAria: 'Dejar de seguir {service}',
    homeLink: 'Mi entrenador · {n} errores por repasar',
    homeLinkOne: 'Mi entrenador · 1 error por repasar',
    followThis: 'Que el entrenador siga mis partidas',
    unknownPlayer: 'Nombre no encontrado.',
    stateWaiting: 'El entrenador busca tus partidas…',
    stateAnalysing: 'Analizando {n} partidas…',
    stateAnalysingOne: 'Analizando 1 partida…',
    stateUpToDate: 'Al día',
    stateTrouble: 'Sin respuesta, lo volverá a intentar.',
  },

  revoir: {
    nav: 'Mis errores por repasar',
    navHint: 'Tus propios errores, de vuelta en el momento justo',
    metaTitle: 'Mis errores por repasar',
    metaDesc:
      'Los errores de tus análisis vuelven a intervalos crecientes hasta que los juegues bien.',
    title: 'Mis errores por repasar',
    intro:
      'Los errores de tus análisis vuelven aquí. Si encuentras la jugada, la posición vuelve más tarde; si no, mañana.',
    dueToday: 'Por repasar hoy: {n}',
    box: 'Caja {n} de {max}',
    findBetter: 'Encuentra algo mejor que {coup}',
    findBetterHint: 'Es lo que jugaste en esta posición. Había algo mejor.',
    dontKnow: 'No lo veo',
    notThis: 'Esa no.',
    foundTitle: 'Encontrada',
    foundHint: 'Volverá: {date}.',
    missedTitle: 'Esta vez no',
    missedHint: 'Volverá mañana.',
    bestWas: 'Mejor jugada:',
    youPlayed: 'En tu partida:',
    why: 'Por qué',
    next: 'Posición siguiente',
    finish: 'Terminar',
    doneTitle: 'Repaso terminado',
    doneScore: 'Encontradas hoy: {ok} de {n}.',
    doneHint: 'Las falladas vuelven mañana; las demás, más tarde.',
    backToProgress: 'Volver a Progresar',
    nothingDue: 'Nada que repasar hoy',
    nothingDueHint: 'Próximo repaso: {date}.',
    noAnalysis: 'Aún no hay análisis',
    noAnalysisHint:
      'Analiza una de tus partidas con la sesión iniciada: sus errores vendrán aquí para repasarlos hasta que juegues bien.',
    analyse: 'Analizar una partida',
    noMistake: 'Ningún error encontrado',
    noMistakeHint:
      'Tus análisis guardados no contienen errores tuyos, o no se sabía con qué color jugabas.',
    catchingUp: 'Buscando los errores en tus análisis…',
    loadFailed: 'No se pudieron cargar tus errores.',
    needsAccount: 'Repasar tus errores necesita una cuenta',
    needsAccountHint:
      'Tus errores salen de tus análisis guardados, y el repaso debe encontrarte al día siguiente: hay que saber de quién son.',
    gateTitle: 'Repasar tus errores necesita una cuenta',
    gateWhy:
      'Las posiciones salen de tus análisis guardados, y el calendario debe recordarte de un día para otro.',
    gain1: 'Tus errores, sacados de cada partida que analizas',
    gain2: 'Vuelven tras 1, 2, 4, 8 y 16 días mientras los encuentres',
    gain3: 'La explicación de cada error, una vez jugada la posición',
  },

  mesOuvertures: {
    nav: 'Mis aperturas',
    navHint: 'Elígelas y repítelas hasta sabértelas',
    metaTitle: 'Mis aperturas',
    metaDesc:
      'Elige tus aperturas y repítelas jugada a jugada, con intervalos cada vez mayores, hasta sabértelas.',
    title: 'Mis aperturas',
    intro: 'Elige tus aperturas y repítelas hasta sabértelas.',
    asWhite: 'Con blancas',
    asBlack: 'Con negras',
    pickOne: 'Elige una primera apertura aquí abajo.',
    upToDate: 'Todo al día. Próxima sesión el {date}.',
    today: '{n} líneas por jugar',
    todayOne: '1 línea por jugar',
    start: 'Empezar',
    progressOf: 'Progreso: {nom}',
    replay: 'Repetir: {nom}',
    quit: 'Salir',
    doneTitle: 'Sesión terminada',
    doneHint: 'Tus líneas volverán en el momento justo.',
    backToList: 'Mis aperturas',
    yourMove: '¿Cuál es tu jugada?',
    playThis: 'Juega {coup}',
    alsoPlayed: 'Esa también se juega. Busca la otra jugada.',
    showMe: 'Enséñamela',
    seen: 'Te toca, sin ayuda',
    clean: 'Sin errores',
    again: 'Volverá al final de la sesión',
    fromMemory: 'Repetir de memoria',
    next: 'Continuar',
    train: 'Entrenar',
  },

  rush: {
    errorsOf: '{n} errores de {max}',
    errorsOfOne: '{n} errores de {max}',
    title: 'Contrarreloj',
    whiteToPlay: 'Juegan blancas: encuentra la jugada, rápido.',
    blackToPlay: 'Juegan negras: encuentra la jugada, rápido.',
    hint: 'Un problema tras otro, cada vez más difíciles. Con tres errores se acaba.',
    threeMinutes: '3 minutos',
    threeMinutesHint: 'La más intensa. Dejas de calcular y empiezas a reconocer.',
    fiveMinutes: '5 minutos',
    fiveMinutesHint: 'El tiempo justo para coger el ritmo.',
    survival: 'Supervivencia',
    survivalHint: 'Sin reloj. Tres errores y se acabó.',
    preparing: 'Preparando…',
    start: 'Empezar',
    footer:
      'Los puzles enseñan a encontrar; este enseña a reconocer. Es lo que más falta en las partidas rápidas.',
    backToPuzzles: 'Volver a los problemas',
    solvedCount: 'puzles resueltos',
    solvedOne: 'puzle resuelto',
    recordIs: 'Tu récord:',
    puzzlesWord: 'puzles.',
    solvedWord: 'resueltos',
    newRecord: 'Nuevo récord',
    recordStays: 'Tu récord sigue en {n}.',
    playAgain: 'Jugar otra vez',
    changeMode: 'Cambiar de modo',
    stopRun: 'Parar',
  },

  duel: {
    title: 'Duelo de puzles',
    hint: 'Los mismos puzles, tres minutos, tres errores como máximo. Gana quien resuelva más.',
    challenge: 'Retar',
    challengeFriend: 'Retar a un amigo',
    noFriends: 'Aún no hay a quién retar',
    noFriendsHint: 'Añade a un amigo y vuelve aquí.',
    addFriend: 'Añadir a un amigo',
    needsAccount: 'Un duelo necesita una cuenta',
    from: '{pseudo} te reta a un duelo de puzles',
    detail: '{n} min · los mismos puzles',
    waitingAnswer: 'Esperando la respuesta de {pseudo}…',
    waitingPlayer: 'Esperando a {pseudo}…',
    waitingHint: 'El duelo empieza en cuanto estéis los dos.',
    declined: '{pseudo} no aceptó.',
    gone: 'Este duelo ya no existe',
    allDuels: 'Elegir a un amigo',
    getReady: '¿Preparados?',
    seriesOver: '¡Has terminado!',
    waitingEnd: '{pseudo} sigue jugando.',
    won: '¡Has ganado!',
    lost: 'Has perdido',
    draw: 'Empate',
    fewerErrors: 'Decidido por los errores.',
    rematch: 'Revancha',
    stop: 'Parar',
    offline: 'Conexión perdida. Reintentando…',
  },

  correspondence: {
    daysLeft: 'quedan {n} días',
    dayLeftOne: '{n} día restante',
    title: 'Correspondencia',
    hint: 'Una jugada cuando puedas. Nadie espera delante de una pantalla.',
    needsAccount: 'La correspondencia requiere una cuenta',
    needsAccountHint: 'Una partida que dura semanas tiene que reencontrarte de una sesión a otra.',
    moveRefused: 'Jugada rechazada.',
    noGame: 'Ninguna partida. Empieza una con alguien de tu agenda.',
    newGame: 'Nueva partida',
    newGameHint: 'Se empieza desde la pantalla de juego, eligiendo un ritmo en días.',
    playSomeone: 'Jugar contra alguien',
    yourTurnIn: 'Te toca: {temps}',
    waiting: 'En espera',
    finished: 'terminada · {resultat}',
    yourTurnShort: 'te toca · {temps}',
    waitingShort: 'en espera',
    overdue: 'fuera de plazo',
    hoursLeft: 'quedan {n} h',
    resignConfirm: '¿Abandonar esta partida?',
    pickAGame: 'Elige una partida a la izquierda, o empieza una con alguien de tu agenda.',
    versus: 'contra {nom}',
    youPlayDay: '· juegas con {couleur} · días por jugada: {n}',
    youPlayDays: '· juegas con {couleur} · días por jugada: {n}',
    gameOver: 'Partida terminada: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Mates elementales',
        texte:
          'Dar mate a un rey solo: con dama, con torre, con dos torres, con dos alfiles y, por último, con alfil y caballo, el único que exige un método de verdad. Sin estas técnicas, ganar material no sirve de nada.',
      },
      pawn: {
        nom: 'Finales de peones',
        texte:
          'Solo reyes y peones. Los más simples en apariencia y los más implacables: una sola jugada imprecisa convierte una victoria en tablas. Aquí se aprenden la oposición y la regla del cuadrado.',
      },
      bishop: {
        nom: 'Finales de alfiles',
        texte:
          'El alfil es fuerte en posiciones abiertas, pero solo controla la mitad de las casillas. De ahí la trampa del alfil del color equivocado, que hace tablas finales ganados con un peón de más.',
      },
      knight: {
        nom: 'Finales de caballos',
        texte:
          'El caballo es lento: necesita varias jugadas para cruzar el tablero. Estos finales dependen de la posición del rey mucho más que de la del caballo.',
      },
      'knight-bishop': {
        nom: 'Alfil contra caballo',
        texte:
          'El duelo clásico. Posición abierta y peones en ambos flancos: manda el alfil. Posición cerrada y peones bloqueados: el caballo toma ventaja.',
      },
      'rook-pawn': {
        nom: 'Finales de torres y peones',
        texte:
          'Con diferencia, los más frecuentes en la práctica. Lucena, Philidor, la torre detrás del peón pasado: unas pocas posiciones clave bastan para salvar o ganar cientos de partidas.',
      },
      'rook-pieces': {
        nom: 'Torre contra piezas',
        texte:
          'Torre contra alfil, contra caballo, contra dos piezas menores. Fuerzas desiguales en las que contar puntos no dice casi nada.',
      },
      queen: {
        nom: 'Finales de damas',
        texte:
          'La dama da jaque sin parar: estos finales se juegan al filo, entre la victoria forzada y el jaque perpetuo.',
      },
    },
    configurations: '{n} configuraciones',
    solvedOf: '{n} / {total} resueltos',
    drawHeld: '¡Tablas aguantadas!',
    missingBase: 'Finales no disponibles',
    source: 'Posiciones tomadas de {depot}, con licencia GPL-3.0.',
    missingBaseHint: 'Los finales volverán pronto. Inténtalo de nuevo en un momento.',
    title: 'Entrenamiento de finales',
    intro:
      '{n} posiciones clasificadas. Se te da un objetivo, ganar o aguantar las tablas, y el ordenador se defiende lo mejor que puede. Hay que jugarlo hasta el final: no hay solución que recitar.',
    yourObjective: 'Tu objetivo',
    piecesCount: '{n} piezas',
    solved: 'final resuelto',
    difficultyOf: 'dificultad {n}/5',
    spokenDraw: 'Juegas con {couleur}. Aguanta las tablas.',
    spokenMate: ' Hay mate en {n} jugadas como mínimo.',
    playAndWin: 'Juegas con {couleur}. Gana esta posición.{mat}',
    allFamilies: 'Todas las familias',
    win: 'Ganar',
    holdDraw: 'Aguantar las tablas',
    mateIn: ' · mate en {n}',
    winWithMate: 'Ganar: mate en {n} jugadas como mínimo',
    wonMessage: 'Ganado. La técnica ya es tuya.',
    drawnMessage: 'Tablas aguantadas. Justo lo que hacía falta.',
    thisExercise: 'este ejercicio',
    listenInstruction: 'Escuchar la consigna',
    youPlay:
      'Juegas con {couleur}. El ordenador se defiende lo mejor que sabe: no te regalará nada.',
    won: '¡Ganado!',
    missed: 'Objetivo fallado',
    lost: 'Posición perdida',
    retryWin:
      'La posición estaba ganada. Repítela: en un final, basta una imprecisión para echarlo todo a perder.',
    retryDraw: 'Había que aguantar. Inténtalo de nuevo buscando la casilla exacta para tu rey.',
    acquired: 'Técnica adquirida. Pasa a la posición siguiente, un punto más difícil.',
    fiftyMoves:
      'Se aplica la regla de los cincuenta movimientos: si no progresas, la partida se declara tablas, lo que es un fracaso cuando el objetivo es ganar.',
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Ninguna jugada registrada.',
    noMoveHint: 'Conecta un tablero electrónico para que la partida se escriba sola.',
    intro:
      'Pon el dispositivo entre los dos jugadores. Cada cual toca su lado tras jugar, como en un reloj mecánico. Con un tablero electrónico no hay que tocar nada: ve la jugada, cambia el reloj y escribe la partida.',
    start: 'Empezar: juegan blancas',
    startHint: 'El primer toque pone en marcha el reloj de las blancas sin quitarle tiempo.',
    analyse: 'Analizar la partida',
    asSeenByBoard: 'La partida, vista por el tablero',
  },

  savedAnalyses: {
    sourceLocal: 'Partida jugada aquí',
    sourceChesscom: 'Importada de Chess.com',
    sourceLichess: 'Importada de Lichess',
    sourcePgn: 'PGN pegado',
    depth: 'profundidad {n}',
    accuracy: 'precisión: {n} %',
    unshareAria: 'Dejar de compartir el análisis {blancs} – {noirs}',
    shareAria: 'Compartir el análisis {blancs} – {noirs}',
    title: 'Tus análisis',
    unshare: 'Dejar de compartir: el enlace ya no funcionará',
    share: 'Compartir con un enlace, sin cuenta',
    forget: 'Olvidar este análisis',
    forgetNamed: 'Olvidar el análisis {blancs} – {noirs}',
    removeFailed: 'No se pudo retirar.',
    linkRemoved: 'Enlace retirado',
    linkRemovedHint: 'El análisis ya no se puede abrir con ese enlace.',
    shareFailed: 'No se pudo compartir.',
    linkCopied: 'Enlace copiado',
    shareLink: 'Enlace para compartir',
    deleteFailed: 'No se pudo borrar.',
    hint: 'Ya calculados: se reabren al instante, el motor no vuelve a trabajar.',
  },

  streak: {
    days: '{n} días',
    dayOne: '{n} día',
    daysShort: '{n} d',
    record: 'récord: {n}',
    inARow: '{n} días seguidos',
    inARowOne: '{n} día seguido',
    goToDaily: 'días seguidos: ir al desafío del día',
    seeStreak: 'días seguidos: ver tu racha',
    streakOf: 'Racha de {n}',
    lastSevenDays: 'los últimos siete días · hoy a la derecha',
    resetsToZero: 'Un día sin nada y la llama vuelve a empezar de cero.',
    todayBefore: 'Hoy:',
    questsOf: 'misiones de {total}.',
    questOf: 'misión de {total}.',
    atStake: ' Tu racha está en juego.',
    dailyAlreadyDone: 'Desafío del día ya hecho',
    takeDaily: 'Hacer el desafío del día',
    ofOneDay: 'racha de {n} día',
    ofDays: 'racha de {n} días',
    dayCounts:
      'Un día cuenta en cuanto se cumple una de las {n} misiones, y el desafío del día es una de ellas.',
    otherQuests: 'Ver las otras {n} misiones',
  },

  stakes: {
    listenStakes: 'Escuchar lo que se juega en: {nom}',
    spoken:
      '{nom}. {idee} La estructura: {structure} El plan de las blancas: {planBlancs} El plan de las negras: {planNoirs} La trampa: {piege}',
    forWhite: 'para las blancas',
    forBlack: 'para las negras',
    whitePlan: 'El plan blanco',
    blackPlan: 'El plan negro',
    structure: 'La estructura',
    trap: 'La trampa',
    guidedLesson: 'La lección guiada',
    seeOnBoard: 'Verlo en el tablero',
  },

  errors: {
    somethingWrong: 'Algo ha fallado',
    somethingWrongHint:
      'No se ha podido mostrar la pantalla. No es culpa tuya y seguramente no es definitivo: suele bastar con volver a intentarlo.',
    notFound: 'Esta página no existe',
    notFoundHint:
      'Puede que la dirección sea antigua, o que se haya eliminado la partida, el perfil o el estudio que buscas.',
    incidentRef: 'Referencia del incidente:',
    backHome: 'Volver al inicio',
    playAGame: 'Jugar una partida',
  },

  arenas: {
    running: 'En curso',
    scheduled: 'Próximas',
    finished: 'Terminadas',
    createFailed: 'No se pudo crear.',
    created: 'Arena creada.',
    createdHint: 'Empieza en cinco minutos.',
    soloBlurb:
      'Tú contra el ordenador. De tres a siete rivales, de fuerza elegida o variada, y clasificación por puntos.',
    title: 'Arenas',
    hint: 'Llega cuando quieras, vete cuando quieras. Al acabar una partida, se te empareja de nuevo.',
    namePlaceholder: 'Nombre de la arena: «Blitz del jueves»',
    nameAria: 'Nombre de la nueva arena',
    create: 'Crear',
    createHint: '3 minutos por partida, 45 minutos de arena, empieza en 5 minutos.',
    none: 'Ninguna arena',
    noneSignedIn: 'Crea una: empezará en cinco minutos, el tiempo de que lleguen los demás.',
    noneSignedOut: 'Inicia sesión para crear una.',
    footer:
      'Una arena solo vale la pena con gente: con tres jugadores es una sala de espera disfrazada. Avisa a tus amigos antes de abrir una.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Aperturas de flanco',
        texte:
          'Todo lo que no empieza ni por 1.e4 ni por 1.d4 d5: inglesa, Réti, holandesa, Benoni.',
      },
      B: {
        nom: 'Semiabiertas',
        texte: '1.e4 seguido de algo distinto de 1…e5: siciliana, Caro-Kann, Pirc, escandinava.',
      },
      C: {
        nom: 'Abiertas y francesa',
        texte: '1.e4 e5: española, italiana, gambito de rey, además de la defensa francesa.',
      },
      D: {
        nom: 'Cerradas y Grünfeld',
        texte: '1.d4 d5: el gambito de dama y sus innumerables ramas, más la Grünfeld.',
      },
      E: {
        nom: 'Indias',
        texte: '1.d4 Cf6 sin 2…d5: nimzoindia, india de dama, india de rey, catalana.',
      },
    },
    englishName: 'Nombre inglés: {nom}',
    movesCount: '{n} jugadas',
    movesCountOne: '{n} jugada',
    gamesCount: '{n} partidas',
    moveGames: '{coup}: {n} partidas',
    title: 'Aperturas',
    subtitle: '3810 aperturas catalogadas, explicadas y jugables.',
    explorer: 'Explorador',
    searchPlaceholder: 'Buscar una apertura, un código ECO…',
    variations: 'variantes',
    playThis: 'Jugar esta línea',
    mainLine: 'Línea principal',
    popularity: 'Popularidad',
    whiteWins: 'Blancas',
    draws: 'Tablas',
    blackWins: 'Negras',
    catalogued: '{n} aperturas catalogadas.',
    bothColours: 'Juegas con los dos colores',
    bothColoursAfter:
      '— es un tablero de estudio, nadie te responde. Avanza jugada a jugada y mira adónde lleva cada rama.',
    stakesLink: 'Lo que está en juego en las {n} aperturas de club',
    exactlyListed: 'Posición registrada exactamente.',
    lastKnown: 'Última posición conocida en la jugada {n}. Has salido de la teoría.',
    startHint:
      'Haz una primera jugada en el tablero o elige una apertura de la lista. Cada rama lleva su nombre y su código: verás cómo la apertura se precisa.',
    unlisted: 'Esta posición no está catalogada. Juega una jugada conocida o elige una apertura.',
    continuations: 'Continuaciones teóricas',
    searchOpening: 'Buscar una apertura o un código ECO…',
    searchAria: 'Buscar una apertura',
    searchTitle: 'Buscar una apertura',
    searchHint:
      'Escribe un nombre (siciliana, francesa, gambito de dama) o elige un volumen ECO arriba.',
    datasetNote: 'Datos {source}, dominio público (CC0).',
    bandBeginner: 'Principiante',
    bandClub: 'Club',
    bandStrong: 'Fuerte',
    whatIsPlayed: 'Lo que se juega aquí',
    coverageBefore: 'Las estadísticas cubren las primeras',
    coverageStrong: '{n} jugadas',
    coverageAfter:
      '. Más allá, cada posición es demasiado rara para que un porcentaje signifique algo.',
    tooRare:
      'Menos de cuarenta partidas a este nivel desde esta posición: muy pocas para decir algo honesto. Ya estás fuera de los caminos trillados.',
    footer:
      '{parties} partidas · jugada {coup} de {total} cubiertas · el segundo porcentaje es la puntuación de quien juega; las tablas cuentan medio punto.',
    masterGames: 'Partidas de maestros',
  },

  chapitres: {
    c1: {
      titre: 'Las piezas y su camino',
      objectif: 'Saber mover cada pieza y reconocer un jaque mate.',
    },
    c2: {
      titre: 'No dejar nada colgado',
      objectif: 'Comprobar, antes de cada jugada, qué puede capturar el rival.',
    },
    c3: {
      titre: 'Sacar las piezas',
      objectif: 'Desarrollar, enrocar, ocupar el centro, en ese orden.',
    },
    c4: {
      titre: 'La horquilla y la clavada',
      objectif: 'Detectar los dos motivos que más partidas ganan.',
    },
    c5: {
      titre: 'Rematar una partida ganada',
      objectif: 'Dar mate con dama y luego con torre. Sin dudar.',
    },
    c6: {
      titre: 'Aguantar un ataque',
      objectif: 'Sin pánico: defender y luego golpear en el centro.',
    },
    c7: {
      titre: 'Contar el material',
      objectif: 'Saber si un cambio es bueno antes de hacerlo.',
    },
    c8: {
      titre: 'Una apertura propia',
      objectif: 'Jugar las ocho primeras jugadas sin pensar, con ambos colores.',
    },
    c9: {
      titre: 'Aceptar o rechazar un gambito',
      objectif: 'Decidir entre el peón ofrecido y el tiempo que cuesta.',
    },
    c10: {
      titre: 'Los finales de peones',
      objectif: 'Ganar el final que todo el mundo pierde: rey y peones.',
    },
    c11: {
      titre: 'El plan, no la jugada',
      objectif: 'Elegir una debilidad rival y hacer tres jugadas hacia ella.',
    },
    c12: {
      titre: 'Sin red',
      objectif: 'Una partida entera, sin pistas ni comentarios. Solo tú.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Primer paso',
      condition: 'Terminar el capítulo 1',
    },
    'sans-faute': {
      nom: 'Sin fallos',
      condition: 'Conseguir tres estrellas en un capítulo',
    },
    triplette: {
      nom: 'Triplete',
      condition: 'Tres estrellas en tres capítulos',
    },
    tacticien: {
      nom: 'Mente táctica',
      condition: 'Resolver 25 puzles de la carrera',
    },
    erudit: {
      nom: 'Erudición',
      condition: 'Ver las doce lecciones de la carrera',
    },
    revanche: {
      nom: 'Revancha',
      condition: 'Ganar después de tres derrotas seguidas',
    },
    expeditif: {
      nom: 'Vía rápida',
      condition: 'Ganar una partida en menos de 25 jugadas',
    },
    chirurgien: {
      nom: 'Pulso firme',
      condition: 'Ganar un duelo sin pedir ayuda',
    },
    'mi-chemin': {
      nom: 'A medio camino',
      condition: 'Llegar al capítulo 7',
    },
    'sans-filet': {
      nom: 'Sin red',
      condition: 'Terminar el capítulo 12',
    },
    couronne: {
      nom: 'La corona',
      condition: 'Terminar la carrera entera',
    },
  },

  career: {
    tag: 'Modo carrera',
    intro:
      'De «saber cómo se mueven las piezas» a «una partida entera sin red». Cada capítulo tiene una lección, cinco puzles y un rival elegido por lo que te obliga a trabajar.',
    needsAccount: 'La carrera guarda tu lugar.',
    needsAccountHint:
      'Hace falta una cuenta para guardar tu avance por los doce capítulos. Es gratis: un nombre de usuario y una contraseña.',
    restartConfirm: '¿Volver a empezar la carrera desde el primer capítulo?',
    restartHint: 'Se borrarán tus estrellas, puntos y logros de la carrera.',
    restartAction: 'Volver a empezar',
    restarted: 'Carrera reiniciada.',
    restartFailed: 'No se ha podido reiniciar.',
    finished: 'Carrera terminada.',
    finishedHint:
      'Los doce capítulos quedan atrás. Lo que sigue se juega contra personas: ahí empiezan las verdaderas sorpresas.',
    challengeSomeone: 'Desafiar a alguien',
    doItAllAgain: 'Rehacerlo todo',
    restart: 'Reiniciar',
    starsTitle: 'Estrellas ganadas en todos los capítulos',
    badgesTitle: 'Logros desbloqueados',
    losingStreak: '{n} derrotas seguidas: pasa.',
    easedBefore: 'El rival baja a',
    easedAfter:
      'en este intento, lo justo para volver a situarte. Repasar la lección suele ayudar más que otra partida: ahí se explica lo que te cuesta puntos.',
    easedNone:
      'Tu rival ya es el más débil de la escala: no hay otro más suave. Repasar la lección suele ayudar más que otra partida: ahí se explica lo que te cuesta puntos.',
    reviewLesson: 'Repasar la lección',
    playAnyway: 'Jugar igualmente',
    comingUp: 'próximamente',
    starsOf3: '{n}/3 estrellas',
    chapterOf: 'Capítulo {n} de {total}',
    allDone: 'Todo hecho: se abre el capítulo siguiente.',
    streakNote: '{n} derrota: no te resta, solo las victorias te hacen avanzar.',
    streakNotePlural: '{n} derrotas: no te restan, solo las victorias te hacen avanzar.',
    badges: 'Logros · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Rechazar la solicitud de {pseudo}',
    nowFriends: '{pseudo} también te lo había pedido: ya hay amistad.',
    requestSent: 'Solicitud enviada a {pseudo}.',
    watchGameOf: 'Ver la partida de {pseudo} contra {adversaire}',
    seeProfileOf: 'Ver el perfil de {pseudo}',
    title: 'Mis amigos',
    hint: 'Añade a las personas con las que juegas y empieza una partida con un clic.',
    needsAccount: 'La agenda requiere una cuenta',
    needsAccountHint:
      'A los amigos se les encuentra por su nombre de usuario, así que necesitas uno. Se crea en diez segundos y sin correo.',
    challengeSent: 'Desafío enviado a {pseudo}.',
    challengeSentHint: 'A la espera de su respuesta.',
    copyRefused: 'El navegador rechazó la copia.',
    copyRefusedHint: 'Selecciona el enlace a mano.',
    inviteTitle: 'Invitar a alguien que aún no está',
    inviteHint: 'Envía este enlace. Al crear su cuenta, ya seréis amigos.',
    oneRequest: 'Una solicitud de amistad',
    manyRequests: 'Solicitudes de amistad: {n}',
    accept: 'Aceptar',
    decline: 'Rechazar',
    addExisting: 'Añadir a alguien ya registrado',
    searchPlaceholder: 'Nombre de usuario…',
    searchAria: 'Buscar un jugador',
    nobodyNamed: 'Nadie con ese nombre. Envía mejor el enlace de invitación.',
    add: 'Añadir',
    myBook: 'Mi agenda',
    timeControl: 'Ritmo',
    emptyBook:
      'Nadie por ahora. Envía el enlace de invitación, o busca el nombre de usuario de quien ya tenga cuenta.',
    cancelChallenge: 'Retirar este desafío',
    challengeSomeone: 'Desafiar a {pseudo}',
    play: 'Jugar',
    removeFromBook: 'Quitar a {pseudo} de la agenda',
    remove: 'Quitar a {pseudo}',
    pendingRequests: 'Solicitudes de amistad pendientes:',
    pendingGames: 'Partidas en espera',
    linkGame: 'Partida por enlace',
    ratedSuffix: ' · clasificatoria',
    join: 'Unirse',
    deleteGame: 'Eliminar esta partida',
    expired: 'caducado',
    expiresIn: 'caduca en {temps}',
    online: 'En línea',
    offline: 'Desconectado',
  },

  password: {
    title: 'Contraseña olvidada',
    disabled: 'La recuperación por correo no está activada en este servidor.',
    intro:
      'Escribe la dirección de tu cuenta: te enviaremos un enlace para elegir otra contraseña.',
    notPossible: 'Aún no es posible aquí',
    notPossibleHint:
      'Este servidor no envía correos por ahora, así que no puede mandarte un enlace.',
    askTheHost:
      'Escribe a quien aloja este sitio: puede devolverte el acceso. Tu contraseña no ha cambiado.',
    backToSignIn: 'Volver al inicio de sesión',
    sent: 'Enviado',
    sentBody: 'Si esta dirección pertenece a una cuenta, el enlace va en camino. Vale una hora.',
    checkSpam: '¿Nada en unos minutos? Mira en el correo no deseado.',
    emailLabel: 'Correo electrónico',
    emailHint: 'La que diste al registrarte.',
    sending: 'Enviando…',
    sendLink: 'Enviar el enlace',
    requestFailed: 'La petición ha fallado.',
    serverUnreachable: 'No se puede contactar con el servidor.',
    noEmailNote: 'Solo se puede recuperar una cuenta con la dirección confirmada.',
  },

  profile: {
    unavailable: 'Perfil no disponible',
    addressConfirmed: 'Dirección confirmada: {adresse}',
    title: 'Perfil',
    rating: 'Clasificación',
    eloAndPeak: 'Elo {elo} · récord {record}',
    winsShort: '{n} V',
    drawsShort: '{n} T',
    lossesShort: '{n} D',
    provisional: 'provisional',
    gamesPlayed: 'partidas',
    winRate: 'Victorias',
    bestWin: 'Mejor victoria',
    statistics: 'Estadísticas',
    ratingHistory: 'Evolución de la clasificación',
    strengths: 'Puntos fuertes',
    weaknesses: 'A mejorar',
    memberSinceDate: 'Miembro desde {date}',
    sinceGames: 'desde el {date}, en {parties} partidas puntuadas.',
    seeYouSoon: '¡Hasta pronto!',
    deleteFailed: 'No se pudo borrar.',
    gameNotFound: 'Partida no encontrada.',
    gameNotFoundHint: 'Quizá se haya eliminado.',
    analysisFailed: 'No se puede analizar.',
    noSuchAccount: 'No hay ninguna cuenta con el nombre «{pseudo}».',
    serviceDown: 'El servicio de perfiles no responde. Inténtalo en un momento.',
    seeLeaderboard: 'Ver la clasificación',
    yourRatings: 'Tus puntuaciones',
    theirRatings: 'Sus puntuaciones',
    detailedStats: 'Estadísticas detalladas',
    noRatedGame: 'Ninguna partida puntuada',
    noRatedGameHint:
      'Las puntuaciones aparecerán tras la primera partida puntuada contra otra cuenta.',
    challengeFriend: 'Desafiar a un amigo',
    ratingHistoryTitle: 'Evolución de la puntuación',
    recentGames: 'Partidas recientes',
    noGameSaved: 'Ninguna partida guardada',
    unlistedOpening: 'apertura no catalogada',
    halfMoves: '{n} medias jugadas',
    accuracySuffix: ' · {n} % de precisión',
    analyseThisGame: 'Analizar esta partida',
    analyseAgainst: 'Analizar la partida contra {adversaire}',
    forgetThisGame: 'Eliminar esta partida de tu historial',
    forgetAgainst: 'Eliminar la partida contra {adversaire}',
    collapseList: 'Plegar la lista',
    showOthers: 'Ver las otras {n} partidas',
    yourAccount: 'Tu cuenta',
    signOut: 'Cerrar sesión',
    highestLowest: 'Máximo: {max} · mínimo: {min}',
    today: 'hoy',
    yesterday: 'ayer',
    daysAgo: 'hace {n} d',
    weeksAgo: 'hace {n} sem.',
    emailToConfirm: 'Dirección por confirmar',
    emailNoMail:
      ' Este servidor aún no envía correos: por ahora no se puede confirmar la dirección, pero queda guardada.',
    emailUntilThen: ' Hasta entonces, no podrá servir para recuperar tu contraseña.',
    linkResent: 'Enlace reenviado.',
    linkResentHint: 'Mira tu correo.',
    emailSent: 'Enviado',
    emailUnavailable: 'No disponible',
    emailConfirm: 'Confirmar',
    memberSince: 'Miembro desde',
  },

  stats: {
    whatMeans: 'Qué significa {mot}',
    colourSplit: '{blancs} con blancas, {noirs} con negras',
    title: 'Mis estadísticas',
    hint: 'Sobre tus {n} partidas terminadas.',
    needsAccount: 'Las estadísticas necesitan una cuenta',
    needsAccountHint: 'Se calculan con tus partidas guardadas: hay que saber cuáles son tuyas.',
    noGame: 'Aún no hay partidas puntuadas',
    noGameHint: 'Juega unas partidas contra un amigo: tus estadísticas aparecerán aquí.',
    days30: '30 días',
    year1: '1 año',
    all: 'Todo',
    allGames: 'Todas las partidas',
    asWhite: 'Con blancas',
    asBlack: 'Con negras',
    gamesCount: '{n} partidas',
    weakSpot: 'Tu punto débil:',
    thisOpening: 'esta apertura',
    unlistedOpening: 'Apertura no catalogada',
    weakSpotAfter:
      ': {taux} % de puntos en {parties} partidas. Es la línea que más conviene trabajar.',
    byOpening: 'Por apertura',
    noOpening: 'Ninguna apertura jugada al menos tres veces: es pronto para sacar conclusiones.',
    bySpeed: 'Por ritmo de juego',
    howGamesEnd: 'Cómo acaban tus partidas',
    wonCount: 'ganadas: {n}',
    wonOne: 'ganadas: {n}',
    scoreBefore: 'Mejor rendimiento:',
    scoreAround: '(hacia las {heure} h). El más bajo:',
    scoreAgainst: '(hacia las {heure} h).',
    serverHour:
      'Hora del servidor, no la tuya: no guardamos la zona horaria. La diferencia sigue siendo útil; la hora exacta, menos.',
    clickToExplain:
      'El nombre de una apertura, de un ritmo o de un final se puede abrir: ahí verás qué significa.',
    endings: {
      checkmate: 'Jaque mate',
      resigned: 'Abandono',
      timeout: 'Tiempo agotado',
      draw: 'Tablas',
      stalemate: 'Ahogado',
      abandoned: 'El rival se fue',
      aborted: 'Anulada',
    },
  },

  systeme: {
    salon: {
      joined: '{name} se ha unido a la partida.',
      disconnected: '{name} se ha desconectado.',
      declined: '{name} no quiere jugar. La partida se cancela.',
      left: '{name} ha dejado la partida.',
      drawDeclined: 'Tablas rechazadas.',
      takeback: 'Jugada deshecha.',
      hint: '{name} ha pedido una pista al motor.',
      hintSomeone: 'Alguien ha pedido una pista al motor.',
      noShow: '{name} no se ha quedado. La partida se cancela.',
      notReconnected: '{name} no se ha reconectado.',
      idleAborted: 'Nadie ha jugado: la partida se cancela.',
      aborted: 'Partida cancelada.',
      restarting: 'El servidor se reinicia; la partida seguirá en un momento.',
    },
  },

  notifications: {
    title: 'Notificaciones',
    thisDeviceOnly: 'Solo en este dispositivo.',
    channelInvitation: 'Invitaciones a jugar',
    channelFriends: 'Amigos',
    channelCorrespondence: 'Correspondencia',
    channelDailyChallenge: 'Reto del día',
    iosNeedsInstall:
      'En iPhone y iPad, las notificaciones solo funcionan con la aplicación instalada. Toca el botón de compartir, luego «Añadir a pantalla de inicio», y vuelve aquí desde el icono.',
    unsupported: 'Este navegador no puede recibir notificaciones.',
    needsAccount: 'Hace falta una cuenta: una invitación se dirige a alguien.',
    refused:
      'Las notificaciones están rechazadas para este sitio. Permítelas en los ajustes del navegador, junto a la dirección.',
    refusedApp:
      'Las notificaciones están desactivadas para la aplicación. Actívalas en los ajustes del teléfono: Aplicaciones, Le Coup Parfait, Notificaciones.',
    active: 'Este dispositivo recibirá avisos.',
    whenWaiting: 'Cuando alguien te espera',
    whenWaitingHint:
      'Una partida propuesta, una solicitud de amistad, una jugada contra ti por correspondencia.',
    dailyChallenge: 'Reto del día',
    dailyChallengeHint: 'Un aviso al final del día, si aún no lo has tocado.',
    sendTest: 'Enviar una prueba',
    stop: 'Dejar de recibirlas',
    blurb: 'Un aviso cuando un amigo te invita y un recordatorio del desafío diario. Nada más.',
    enable: 'Activar las notificaciones',
  },

  settings: {
    title: 'Preferencias',
    subtitle: 'Todo se aplica al momento y queda guardado en tu navegador.',
    tabsLabel: 'Grupos de ajustes',
    tabs: {
      apparence: 'Apariencia',
      echiquier: 'Tablero',
      son: 'Sonido',
      ia: 'Asistente de IA',
      notifications: 'Notificaciones',
    },
    appearance: 'Apariencia',
    theme: 'Tema',
    themeHint: 'Cambia el ambiente de toda la aplicación.',
    themes: {
      aurora: 'Oscuro',
      clair: 'Claro',
    },
    board: 'Tablero',
    boardTexture: 'Damero',
    pieceSet: 'Juego de piezas',
    pieceSetHint: 'Todos con licencia libre: ver la página de créditos.',
    display: 'Visualización',
    defaultView: 'Vista por defecto',
    pieceMaterial: 'Material de las piezas',
    material: 'Material',
    pieceColours: 'Colores de las piezas',
    whitePiecesColour: 'Color de las piezas blancas',
    blackPiecesColour: 'Color de las piezas negras',
    white: 'blancas',
    black: 'negras',
    colours3dOnly: 'Solo para la vista 3D: las piezas 2D tienen colores fijos.',
    coordinates: 'Mostrar las coordenadas',
    coordinatesHint: 'Letras y números en los bordes del tablero.',
    legalMoveHints: 'Mostrar las jugadas legales',
    legalMoveHintsHint: 'Muestra las casillas a las que puede ir la pieza elegida.',
    safetyHints: 'Colorear las jugadas según el peligro',
    safetyHintsHint:
      'Verde: la casilla es segura. Rojo: perderías la pieza. Dorado: ganas material. Una ayuda para aprender, que conviene quitar después.',
    memo: 'Lista de comprobación antes de cada jugada',
    memoHint:
      'Cuatro preguntas bajo el tablero, sin respuestas: qué cambió su jugada, qué ataca, qué dejas sin defensa y cuál es su peor réplica. Disponible también con puntuación.',
    openingName: 'Nombre de la apertura durante la partida',
    openingNameHint: 'Muestra el nombre de la apertura en curso, jugada a jugada.',
    announceOpening: 'Decir la apertura en voz alta',
    announceOpeningHint: 'El entrenador dice el nombre cada vez que cambia.',
    commentary: 'Modo comentario',
    commentaryHint:
      'Tras cada jugada, el motor muestra lo que podías jugar y por qué. No disponible contra un amigo.',
    commentaryPause: 'Esperar a que lo hayas leído',
    commentaryPauseHint: 'En modo comentado, tu rival espera a que digas «Continuar».',
    lastMoveHighlight: 'Resaltar la última jugada',
    notation: 'Notación de las jugadas',
    notationLetters: 'Letras — Nf3, Qxd5+',
    notationFigurine: 'Figuras — ♘f3, ♕xd5+',
    notationHint: 'La notación con figuras es la de los libros: no depende de ningún idioma.',
    whiteAlwaysBottom: 'Blancas siempre abajo',
    whiteAlwaysBottomHint: 'Fija el tablero en vez de girarlo hacia tu color.',
    highlightCheck: 'Señalar el jaque',
    highlightCheckHint: 'Halo rojo alrededor del rey atacado.',
    premove: 'Permitir jugadas anticipadas',
    premoveHint: 'Juega durante el turno del rival; la jugada sale en cuanto él mueva.',
    evalBarInGame: 'Barra de evaluación durante la partida',
    evalBarInGameHint:
      'No recomendado: ver la evaluación mientras juegas te impide aprender a evaluar.',
    animationSpeed: 'Velocidad de animación',
    animationInstant: 'instantánea',
    effects: 'Efectos visuales',
    effectsHint: 'Reduce los efectos si la interfaz va a tirones.',
    effectsHigh: 'Espectaculares',
    effectsLow: 'Rendimiento',
    effectsDetail:
      'Espectacular: cristal, sombras, brillos y reflejos. Rendimiento: todo eso apagado, la misma aplicación más ligera.',
    sound: 'Sonido',
    soundEffects: 'Efectos de sonido',
    soundEffectsHint: 'Un sonido distinto para cada jugada, captura y jaque.',
    haptics: 'Vibración',
    hapticsHint: 'Tu teléfono vibra con las jugadas, las capturas y el mate.',
    voiceEnabled: 'Comentario hablado',
    voiceEnabledHint:
      'El entrenador lee sus explicaciones en voz alta en las lecciones y el análisis.',
    volume: 'Volumen',
    speechEngine: 'Motor de voz',
    engineNeural: 'Voz neuronal (recomendada)',
    engineSystem: 'Voz del navegador',
    engineHint:
      'La voz neuronal se calcula en tu servidor, sin terceros. Más natural, pero empieza un poco más tarde.',
    neuralVoice: 'Voz neuronal',
    neuralVoiceFirst: 'Primera voz disponible',
    browserVoiceFallback: 'Voz del navegador (alternativa)',
    voiceSelect: 'Voz',
    systemDefaultVoice: 'Voz predeterminada del sistema',
    voiceOnline: '(en línea)',
    noVoices: 'No hay voz para este idioma. Instala una desde los ajustes del sistema.',
    voiceRate: 'Velocidad',
    voicePitch: 'Tono',
    announceMoves: 'Decir cada jugada',
    announceMovesHint: 'Lee la jugada en voz alta. Útil para jugar sin mirar la pantalla.',
    testVoice: 'Probar la voz',
    testVoiceNeural: 'Voz neuronal',
    testVoiceBrowser: 'Voz del navegador',
    neuralUnavailable: 'La voz natural no está disponible: habla la de tu dispositivo.',
    language: 'Idioma',
    languageHint:
      'El idioma de la interfaz. Las lecciones y explicaciones siguen en francés o inglés.',
    languageGroupLabel: 'Idioma de la interfaz',
    languageCoverage:
      'El francés y el inglés están completos. En los demás idiomas, lo que falta aparece en inglés.',
    account: 'Cuenta',
    reset: 'Restablecer los ajustes',
    resetConfirm: '¿Restablecer todos los ajustes?',
    preview: 'Vista previa en directo',
    previewHint:
      'Casillas «{damier}», piezas «{pieces}». Haz clic en una pieza para ver sus jugadas.',
  },

  editor: {
    emptySquare: '{c}, vacía',
    pieces: {
      wp: 'Peón blanco',
      wn: 'Caballo blanco',
      wb: 'Alfil blanco',
      wr: 'Torre blanca',
      wq: 'Dama blanca',
      wk: 'Rey blanco',
      bp: 'Peón negro',
      bn: 'Caballo negro',
      bb: 'Alfil negro',
      br: 'Torre negra',
      bq: 'Dama negra',
      bk: 'Rey negro',
    },
    legalMoves: '{n} jugadas legales.',
    legalMovesOne: '{n} jugada legal.',
    title: 'Editor de posiciones',
    hint: 'Reproduce una posición que hayas visto y luego analízala o juégala.',
    needAKing: 'Tiene que haber un rey de cada color.',
    oneKingEach: 'Solo puede haber un rey por color.',
    pawnOnEdge: 'Un peón no puede estar en la primera ni en la última fila.',
    impossible: 'Posición imposible: ya se podría capturar un rey.',
    incomplete: 'Posición incompleta.',
    startingPosition: 'Posición inicial',
    analyseThis: 'Analizar esta posición',
    playVsComputer: 'Jugarla contra el ordenador',
    pieceToPlace: 'Pieza que colocar',
    fenAria: 'Posición en formato FEN',
  },

  board: {
    arrowExplanation: 'Explicación de la jugada {coup}',
    title: 'Tablero electrónico',
    hint: 'Juega en tu propio tablero y la partida te sigue.',
    connect: 'Conectar un tablero electrónico',
    promotionOn: 'Promoción en {case}: ¿qué pieza?',
    pieceQueen: 'Dama',
    pieceRook: 'Torre',
    pieceBishop: 'Alfil',
    pieceKnight: 'Caballo',
    pieceKing: 'Rey',
    piecePawn: 'Peón',
    disconnect: 'Desconectar',
    upsideDown: 'Tablero colocado al revés: ya lo tenemos en cuenta, no cambies nada.',
    noLeds:
      'Este tablero no tiene luces: las casillas por corregir aparecen aquí, no en el tablero.',
    toFix: 'Por corregir',
    pieceInHand: 'Pieza en la mano',
    ready: 'Listo',
  },

  explain: {
    seeOnBoard: 'Ver «{terme}» en el tablero',
    noExplanation:
      'No hay explicación para «{cle}»: un caso que la aplicación aún no sabe nombrar.',
    yourGamesBefore: 'Tus partidas:',
    yourGamesAfter: ', con un',
    pointsScored: '% de los puntos.',
    endedThusBefore: 'Tus partidas que acabaron así:',
    endedThusMiddle: ', de ellas',
    wonSuffix: 'ganadas.',
    wonSuffixOne: 'ganada.',
    definingMoves: 'Las jugadas que la definen',
    youPlayedItBefore: 'La has jugado',
    youPlayedItAfter: 'veces, de ellas',
    inGlossary: 'Ver «{terme}» en el glosario',
    readingBook: 'Leyendo el libro de aperturas…',
    notInBook: 'Esta apertura no está en el libro: viene del nombre guardado con la partida.',
    withWhite: '{n} con blancas, con un',
    exploreOpening: 'Explorar esta apertura',
  },

  homeIn: {
    seeTheMap: 'Ver el mapa',
    hello: 'Hola, {pseudo}',
    startCareer: 'Empezar tu carrera',
    reviewPath: 'Volver a ver el recorrido',
    start: 'Empezar',
    analyseAGame: 'Analizar una partida',
  },

  chemin: {
    rankPoints: '{rang} · {xp} pts',
    nextRankAt: '{rang} con {seuil}',
    topRank: 'el rango más alto',
    rankAria: 'Rango de carrera: {rang}, {xp} puntos. Ver tu carrera',
    tierOf: 'Tu nivel · {n} de {total}',
    tierUnknown: 'Tu nivel',
    tierBounds: '{min} – {max}',
    tierBoundsTop: '{min} o más',
    estimatedAt: 'estimado en {elo}',
    tierAria: 'Nivel {n} de {total}, {pct} % del camino hacia el siguiente',
    whatCostsPoints: 'Lo que te cuesta puntos',
    noLevelTitle: '¿Qué nivel tienes?',
    noLevelText:
      '{n} posiciones bastan para situarte en uno de los {total} niveles y saber qué trabajar.',
    takeTest: 'Hacer la prueba de nivel',
    nextStep: 'Siguiente etapa · capítulo {n} de {total}',
    chaptersAria: 'Capítulo {n} de {total}',
    stepDone: 'hecho',
    duelAgainst: 'Duelo contra {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Continuar',
    careerDone: 'Carrera terminada',
    careerBlurb: '{n} capítulos, de la primera jugada a la primera victoria limpia.',
    daily: 'Reto del día',
    dailyTodo: 'Por hacer',
    dailyDone: 'Resuelto',
    dailyTodoHint: 'Una posición · jugar',
    dailyDoneHint: '{xp} / {total} puntos hoy',
    streak: 'Racha',
    days: '{n} días',
    daysOne: '{n} día',
    alsoForYou: 'También para ti',
    reviewLastGame: 'Repasar tu última partida',
    reviewLastGameAgainst: 'Revisar tu partida contra {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} puntos',
    title: 'Hoy',
    questsDone:
      'Misiones: {faites} / {total} · {xp} / {max} puntos · la próxima posición llega a medianoche',
    oneQuestDone:
      'Misiones: {faites} / {total} · {xp} / {max} puntos · la próxima posición llega a medianoche',
    drawing: 'Sorteando la posición de hoy…',
    unavailable: 'El reto diario no está disponible: quizá falta importar la base de puzles.',
    hint: 'Un reto común a tu nivel y tres misiones, hasta medianoche.',
    doneToday: 'Reto diario hecho',
    harder: 'Más difícil:',
    otherQuests: 'Las otras misiones del día',
    pointsAria: 'Puntos de hoy',
    collapse: 'Plegar el reto diario',
    done: 'Reto hecho',
    findTheMove: 'Encuentra la jugada ganadora',
    tierLevel: '{tranche} · nivel {cote}',
    levelOnly: 'Nivel {cote}',
    comeBackTomorrow: ' · vuelve mañana',
    onePosition: ' · una sola posición',
    needsAccount: 'El reto diario necesita una cuenta, gratis y sin publicidad.',
    needsAccountHint:
      'Es el mismo para todos y cuenta para tu racha: sin cuenta no hay a quién atribuirlo. Jugar, aprender y analizar siguen abiertos sin crear nada.',
  },

  auth: {
    signIn: 'Iniciar sesión',
    signUp: 'Crear una cuenta',
    username: 'Nombre de usuario',
    email: 'Correo electrónico',
    password: 'Contraseña',
    passwordConfirm: 'Confirma la contraseña',
    submitSignIn: 'Iniciar sesión',
    submitSignUp: 'Crear mi cuenta',
    noAccount: '¿Aún no tienes cuenta?',
    hasAccount: '¿Ya estás registrado?',
    orGuest: 'o continúa sin cuenta',
    emailOptional: 'opcional — solo sirve para recuperar tu contraseña',
    usernameHint: 'De 3 a 20 caracteres: letras, cifras, guion y guion bajo.',
    passwordHint: '8 caracteres como mínimo.',
    signInTitle: 'Qué alegría verte de nuevo',
    signUpTitle: 'Únete a **Le Coup Parfait**',
    signInBlurb: 'Recupera tu puntuación, tus partidas y tu progreso.',
    signUpBlurb: 'Un nombre de usuario y una contraseña. Eso es todo, y es gratis para siempre.',
    usernameHintLong: 'De 3 a 20 caracteres: letras, cifras, guion, guion bajo.',
    passwordHintLong: 'Mínimo 8 caracteres. La longitud importa más que los símbolos.',
    forgotPassword: '¿Has olvidado tu contraseña?',
    emailHint: 'Opcional. Solo para recuperar tu contraseña. No se comparte con nadie.',
    emailHintNoMail:
      'Opcional, y por ahora sin uso: este servidor aún no envía correos, así que una contraseña perdida no se recupera. Elige una que recuerdes.',
    trySuggestion: 'Prueba «{pseudo}»',
    continueWithout: 'o sigue sin cuenta →',
    whatAccountAdds:
      'Jugar, aprender, resolver puzles y analizar funciona sin cuenta. La cuenta añade la carrera, tus análisis guardados, el reto diario, tu racha, tu Elo y tu historial.',
    invitesYou: '{pseudo} te invita a jugar',
    pickNameAndPlay: 'Elige un nombre y entra en la partida. Sin cuenta.',
    yourName: 'Tu nombre',
    play: 'Jugar',
    orSignUpBelow:
      'O crea una cuenta aquí abajo: {pseudo} se une a tu lista y conservas tu puntuación de una partida a otra.',
    gameFailed: 'No se ha podido iniciar la partida.',
    serverUnreachable: 'No se puede conectar con el servidor.',
    accountsUnreachable: 'El servicio de cuentas no responde. Puedes seguir jugando sin cuenta.',
    welcome: 'Te damos la bienvenida, {pseudo}.',
    welcomeBack: 'Qué alegría verte de nuevo, {pseudo}.',
    language: 'Idioma',
    languageHint:
      'El idioma de tu cuenta: lo tendrás en cualquier dispositivo. Puedes cambiarlo cuando quieras en las preferencias.',
    welcomeHint: 'Tu cuenta está creada. Unos ajustes y a jugar.',
    skipAll: 'Saltar, lo haré más tarde',
    nothingFinal: 'Todo está en tus ajustes y tu perfil. Nada es definitivo.',
    avatarTitle: 'Aquí está tu avatar',
    avatarHint:
      'Elegido al azar, para que se te reconozca desde el primer día. Toca otro si no te gusta.',
    avatarYours: 'Tu avatar',
    avatarPick: 'Elegir este avatar',
    avatarFailed: 'No se pudo cambiar.',
    levelTitle: '¿Qué nivel tienes, más o menos?',
    levelHint: 'Esto fija el primer rival que te proponemos. Tu Elo se gana jugando.',
    levelBeginner: 'Estoy empezando',
    levelBeginnerHint: 'Descubro el juego o solo conozco las reglas.',
    levelCasual: 'Juego de vez en cuando',
    levelCasualHint: 'En familia o con amigos, sin estudiar.',
    levelRegular: 'Juego con regularidad',
    levelRegularHint: 'En línea, gano más o menos una de cada dos.',
    levelClub: 'Juego en un club',
    levelClubHint: 'Tengo aperturas y veo las tácticas habituales.',
    levelStrong: 'Tengo un nivel fuerte',
    levelStrongHint: 'Con Elo oficial o su equivalente en línea.',
    eloTitle: '¿Cuál es tu Elo?',
    eloHint:
      'Si lo conoces, el de tu federación o el de otro sitio. Solo fija el primer rival propuesto.',
    eloField: 'Mi Elo',
    orPlaceYourself: 'O sitúate a ojo',
    orYourRating: 'O tu Elo:',
    yourEloAria: 'Tu Elo',
    dontKnow: 'No lo sé: medirlo',
    dontKnowHint: 'Doce posiciones, seis minutos. Tu puntuación no cambia.',
    firstOpponentBefore: 'Primer rival propuesto:',
    firstOpponentLevel: 'nivel {niveau}',
    firstOpponentElo: 'unos {elo} Elo',
    firstOpponentAfter: 'Los {paliers} niveles siguen disponibles con el control deslizante.',
    themeTitle: 'Elige tu ambiente',
    themeHint:
      'El cambio es inmediato. «Contraste» sirve para pantallas a pleno sol y ojos cansados.',
    coachTitle: '¿Te acompaña el entrenador?',
    coachHint: 'Tras cada jugada: cuánto valía, qué podías jugar y por qué.',
    coachCommentaryHint: 'Recomendado al empezar. Se apaga durante la partida con un clic.',
    coachVoice: 'Leer las explicaciones en voz alta',
    coachVoiceHint:
      'Para no apartar la vista del tablero. Sin efecto si el dispositivo está en silencio.',
    notificationsTitle: 'Recibe un aviso cuando un amigo te invite',
    notificationsHint:
      'Una invitación caduca en cinco minutos: sin notificación, la pierdes. No te enviaremos nada más.',
    notificationsOn: 'Está activado en este dispositivo.',
    notificationsEnable: 'Activar las notificaciones',
    notificationsRefused:
      'Tu navegador las rechazó para este sitio. Puedes permitirlas junto a la dirección.',
    installManualTitle: 'Ponla en tu pantalla de inicio',
    installManualHint:
      'Toca el botón de compartir del navegador y luego «Añadir a pantalla de inicio». En iPhone y iPad, eso también activa las notificaciones.',
    installNoStore:
      'Nada que descargar de una tienda: es el mismo sitio, junto a tus otras aplicaciones.',
    installTitle: 'Instalar la aplicación',
    installHint:
      'Un icono en tu pantalla de inicio, a pantalla completa. Nada que descargar de una tienda.',
    install: 'Instalar',
    installDone: 'Hecho, o tu navegador lo gestiona desde su menú.',
    errors: {
      usernameTaken: 'Ese nombre de usuario ya está ocupado.',
      invalidCredentials: 'Nombre de usuario o contraseña incorrectos.',
      weakPassword: 'Contraseña demasiado corta (8 caracteres como mínimo).',
      invalidUsername: 'Nombre inválido: de 3 a 20 caracteres alfanuméricos.',
      usernameTooShort: 'Nombre demasiado corto: tres caracteres como mínimo.',
      usernameTooLong: 'Nombre demasiado largo: veinte caracteres como máximo.',
      usernameCharacters:
        'Un nombre de usuario no lleva espacios ni acentos: también es la dirección de tu perfil. Solo letras, cifras, guion y guion bajo.',
      linkExpired: 'Este enlace ha caducado o no corresponde a nada. Pide otro.',
      emailTaken: 'Esa dirección ya está en uso.',
      generic: 'Algo ha salido mal. Inténtalo de nuevo.',
    },
    google: {
      button: 'Continuar con Google',
      or: 'o',
      expired: 'Se ha agotado el tiempo: empieza de nuevo con «Continuar con Google».',
      alreadyUsed: 'Esta cuenta de Google ya está vinculada a otra cuenta de este sitio.',
      failCancelled: 'Inicio con Google cancelado.',
      failRefused: 'Google no pudo confirmar tu identidad. Inténtalo de nuevo.',
      failUnavailable: 'Este servidor no ofrece el acceso con Google.',
      failKnownEmail:
        'Una cuenta de este sitio ya usa la dirección de esta cuenta de Google y no se puede vincular a ella. Entra con tu nombre de usuario.',
      chooseTitle: 'Solo falta un nombre de usuario',
      chooseHello: '¡Hola, {nom}!',
      chooseBlurb:
        'Tu cuenta de Google está verificada. Elige el nombre que se verá en tus partidas y en la clasificación.',
      chooseSubmit: 'Crear mi cuenta',
      chooseExpired: 'Este registro ha caducado.',
      chooseRestart: 'Volver a empezar con Google',
      mergeTitle: '¿Ya tienes cuenta?',
      mergeBlurb:
        'La cuenta «{pseudo}» ya usa la dirección de tu cuenta de Google. Si es tuya, escribe su contraseña: después podrás entrar en ella con Google.',
      mergeSubmit: 'Unir a mi cuenta',
      mergeOtherQuestion: '¿No es tu cuenta?',
      mergeOtherLink: 'Crear una nueva',
      mergeWrongPassword: 'Esa no es la contraseña de esta cuenta.',
      mergeDone: 'Google está vinculado a tu cuenta {pseudo}: ya puedes entrar con él.',
      link: 'Vincular mi cuenta de Google',
      linked: 'Inicio con Google activado',
      linkedNow: 'Tu cuenta de Google está vinculada: ya puedes entrar con ella.',
      linkedElsewhere: 'Esta cuenta de Google ya está vinculada a otra cuenta de este sitio.',
      noPasswordDelete:
        'Tu cuenta se creó con Google y no tiene contraseña: basta tu nombre de usuario para confirmar.',
    },
  },

  about: {
    licence: 'Software libre · AGPL-3.0',
    title: 'Acerca de Le Coup Parfait',
    whatBefore: 'Le Coup Parfait es una plataforma de ajedrez pensada para',
    whatStrong: 'aprender',
    whatAfter:
      ', no solo para jugar. La diferencia está en una cosa: cuando cometes un error, la herramienta no se limita a mostrar un número, te dice qué se te escapó, con las palabras que usan los ajedrecistas.',
    freeTitle: 'Por qué es gratis',
    free1:
      'Porque aquí nada cuesta caro. El motor, Stockfish, es libre y gratuito. Los datos de aperturas y problemas son de dominio público, cedidos por Lichess. Las piezas y los sonidos tienen licencia libre. La voz viene de un modelo libre que funciona en este servidor o de tu sistema operativo: ninguna pasa por un servicio de pago.',
    free2:
      'Solo queda el alojamiento, y esta aplicación está hecha para funcionar en una máquina modesta. No hay funciones de pago, ni suscripción, ni límite diario, y nada de eso está previsto para más adelante.',
    dataTitle: 'Qué pasa con tus datos',
    data1:
      'Ningún rastreador, ninguna publicidad, ninguna medición de audiencia. Las fuentes se sirven desde este servidor para que tu dirección IP no salga a otra parte. Lo que sí sale, y solo cuando lo usas (finales enviados a las tablas de Lichess, importación de tus partidas, asistente de IA, notificaciones), se detalla en la política de privacidad.',
    data2:
      'Tus preferencias viven en tu navegador. Si creas una cuenta, guardamos tu nombre de usuario, una huella de tu contraseña, tus puntuaciones, tus partidas y tu progreso. El correo es opcional y solo sirve para recuperar una contraseña olvidada. Puedes eliminar tu cuenta cuando quieras.',
    privacyLink: 'Leer la política de privacidad',
    howTitle: 'Cómo funciona',
    how1: 'Dos motores trabajan juntos. En tu navegador, una versión WebAssembly de Stockfish opina al instante tras cada jugada, sin enviar nada a ninguna parte. En el servidor, una versión nativa trabaja a plena potencia para los análisis completos.',
    how2Before: 'Las explicaciones no vienen de un modelo de lenguaje, sino de un',
    how2Strong: 'analizador geométrico',
    how2After:
      'escrito para este proyecto: reconoce en el tablero horquillas, clavadas, enfiladas, peones pasados y puestos avanzados, unos cuarenta motivos, y redacta a partir de ahí. Por eso lo que afirma siempre se puede comprobar en el tablero, y la misma posición da siempre la misma explicación.',
    selfHostTitle: 'Alójalo en tu casa',
    selfHostBefore:
      'El código tiene licencia AGPL. Puedes descargarlo, modificarlo y ejecutarlo en casa: basta con un',
    selfHostAfter:
      'y listo. Es incluso el uso previsto: una instancia para ti y tus amigos, sin depender de nadie.',
    numbersTitle: 'En unas cifras',
    openings: 'aperturas con nombre',
    puzzles: 'problemas tácticos',
    lessons: 'lecciones guiadas',
    levels: 'niveles de rivales',
    personalities: 'personalidades, cada una con su estilo',
    chapters: 'capítulos de carrera',
    words: 'palabras explicadas con claridad',
    tablebases: 'piezas: finales jugados a la perfección',
    credits: 'Créditos y licencias de los recursos usados',
  },

  lesson: {
    stepOf: 'Paso {n} / {total}',
    wrongMove: 'No es la jugada esperada. Inténtalo otra vez.',
    cannotShow: 'La jugada no se puede mostrar aquí.',
    notFound: 'Lección no encontrada',
    notFoundHint: 'Esta lección no existe o ha cambiado de nombre.',
    backToCurriculum: 'Volver al programa',
    yourTurn: 'Te toca.',
    coach: 'El entrenador',
    muteCoach: 'Silenciar al entrenador',
    unmuteCoach: 'Activar la voz del entrenador',
    replay: 'Escuchar otra vez',
    previous: 'Anterior',
    nextLesson: 'Lección siguiente',
    replayStep: 'Repetir este paso',
    trapBrief: 'Antes de empezar',
    trapOpening: 'Apertura',
    trapSide: 'Juegas con',
    trapSideWhite: 'Juegas con blancas',
    trapSideBlack: 'Juegas con negras',
    trapRisk: 'Si no pica',
    trapTheme: 'Motivo',
    trapLength: '{minutes} min · {steps} pasos',
    trapDiscover: 'Descubrir',
    trapDiscoverHint: 'el entrenador explica cada jugada',
    trapResume: 'Continuar',
    trapResumeHint: 'vas por el paso {n}',
    trapRevise: 'Repasar',
    trapReviseHint: 'rejugar la línea sin ayuda',
    trapVerified: 'Línea verificada jugada a jugada',
    trapBackToBrief: 'Volver a la ficha',
    revisionBadge: 'Repaso',
    revisionSilent: 'El entrenador calla. Juega la línea de memoria.',
    revisionWatch: 'Mira: esta jugada se hace sola.',
  },

  lessonNew: {
    appendixHeading: 'Anexo',
    appendixInline: 'anexo',
  },

  lessonExtra: {
    theMoveWas: 'La jugada era {coup}. Hazla para continuar.',
    showMe: 'Enséñamelo',
    finish: 'Terminar',
    carryOn: 'Continuar',
  },

  draw: {
    namesPlaceholder: 'Lucía\nMateo\nCarmen\nJavier',
    title: 'Sorteo',
    intro:
      'Los colores de una partida, los emparejamientos de una ronda, el orden de paso. Un sorteo que todos ven y nadie discute.',
    what: 'Qué sortear',
    colours: 'Colores',
    pairs: 'Emparejamientos',
    firstPlayer: 'Primer jugador',
    secondPlayer: 'Segundo jugador',
    player1: 'Jugador 1',
    player2: 'Jugador 2',
    drawAgain: 'Sortear otra vez',
    white: 'Blancas',
    black: 'Negras',
    hasColour: 'lleva {couleur}',
    playersCount: 'jugadores: {n}',
    onePlayer: 'jugadores: {n}',
    table: 'Tablero {n}',
    sitsOut: 'descansa esta ronda.',
    drawOrder: 'Sortear el orden',
    order: 'Orden de paso',
    drawColours: 'Sortear los colores',
    result: 'Resultado del sorteo',
    playersOnePerLine: 'Los jugadores, uno por línea',
    noName: 'Ningún nombre todavía.',
    oddNumber: '— número impar: alguien descansará.',
    redoPairs: 'Rehacer los emparejamientos',
    makePairs: 'Hacer los emparejamientos',
    tables: 'Los tableros',
    reshuffle: 'Barajar de nuevo',
  },

  arena: {
    soloTitle: 'Torneo contra el ordenador',
    howMany: 'Cuántos rivales',
    opponentsCount: '{n} rivales',
    gamesToPlay: '{n} partidas por jugar',
    theirStrength: 'Su fuerza',
    level: 'Nivel',
    randomRange: 'Los rivales se sortearán entre unos {min} y {max} Elo.',
    sameStrength: 'Todos los rivales rondarán los {elo} Elo.',
    opponentMissing: 'Rival no encontrado.',
    roundOf: 'Ronda {n} de {total}',
    rankOf: 'Puesto {rang} de {total}. Puntos: {points}.',
    rankOfOne: 'Puesto {rang} de {total}. Puntos: {points}.',
    newTournament: 'Nuevo torneo',
    standings: 'Clasificación',
    eloGamesPlayed: '{elo} Elo · partidas: {n}',
    eloOneGamePlayed: '{elo} Elo · partidas: {n}',
    yourRound: 'Ronda {n} · tu partida',
    youPlay: '{elo} Elo · juegas con {couleur}',
    round: 'Ronda {n}',
    back: '← Volver a los torneos',
    onlyHuman: 'Solo hay una persona: tú. Juegas una vez con cada rival y se clasifica por puntos.',
    levelHint: 'El nivel es una referencia: al azar, cada rival se elige alrededor.',
    variedStrengths: 'Fuerzas variadas',
    sameLevel: 'Todos del mismo nivel',
    aroundLevel: 'Alrededor del nivel',
    composeField: 'Componer el cuadro',
    recompose: 'Vuelve a formar el cuadro.',
    yourTournament: 'Tu torneo',
    youWin: 'Ganas el torneo.',
    tryStronger: 'Vuelve con un cuadro más fuerte: así se aprende.',
    fullStandings: 'La clasificación completa está abajo, partida a partida.',
    abandon: 'Abandonar este torneo',
    playThisGame: 'Jugar esta partida',
    results: 'Resultados',
    simulatedTitle: 'Resultado sorteado según la diferencia de Elo; la partida no se jugó.',
    simulated: 'simulada',
  },

  studies: {
    noChapterShort: 'Sin capítulos',
    defaultChapterTitle: 'Capítulo {n}',
    title: 'Mis estudios',
    hint: 'Guarda posiciones anotadas: tus aperturas, una partida por entender, un tema de finales.',
    needsAccount: 'Los estudios necesitan una cuenta',
    needsAccountHint:
      'Un estudio es tuyo y debe seguir ahí la próxima vez: hay que saber de quién es.',
    createFailed: 'No se pudo crear.',
    newTitlePlaceholder: 'Título del estudio: «Mi defensa contra 1.e4»',
    newTitleAria: 'Título del nuevo estudio',
    create: 'Crear',
    empty:
      'Aún no hay estudios. Empieza por el más útil: la apertura que juegas y todavía no entiendes.',
    chapters: 'capítulos: {n}',
    oneChapter: 'capítulos: {n}',
    updatedOn: ' · actualizado: ',
    shareable: 'Se comparte por enlace',
    private: 'Privado',
    shareableShort: 'Compartido',
    linkCopied: 'Enlace copiado.',
    linkCopiedHint: 'Quien abra el enlace podrá ver el estudio.',
    copyRefused: 'Copia rechazada.',
    copyRefusedHint: 'Selecciona la dirección a mano.',
    notFound: 'Estudio no encontrado',
    notFoundHint: 'No existe, o su autor no lo ha compartido.',
    noMoveYet: 'Aún no hay jugadas.',
    noNoteOnMove: 'Esta jugada no tiene nota.',
    copiedShort: 'Enlace copiado',
    share: 'Compartir',
    playMoves: 'Mueve en el tablero: las jugadas se añaden al capítulo.',
    browseMoves: 'Recorre las jugadas del capítulo.',
    addChapter: 'Añade un capítulo para empezar: cada uno es una posición y lo que sigue.',
    noChapter: 'Este estudio aún no tiene capítulos.',
    commentedMove: 'Esta jugada tiene una nota',
    noteOnStart: 'Nota sobre la posición inicial',
    noteOnMove: 'Nota sobre esta jugada',
    notePlaceholder: '¿Por qué esta jugada? ¿Qué prepara?',
    noteAria: 'Nota de la jugada',
    deleteChapter: 'Borrar este capítulo',
  },

  reset: {
    incompleteLink: 'Enlace incompleto',
    incompleteLinkHint: 'Abre el enlace tal como aparece en el correo, sin volver a escribirlo.',
    askNewLink: 'Pedir un enlace nuevo',
    title: 'Nueva contraseña',
    rule: 'Ocho caracteres como mínimo. Es la única regla.',
    newPassword: 'Nueva contraseña',
    repeat: 'Repítela',
    mismatch: 'Las dos contraseñas no coinciden.',
    failed: 'No se ha podido cambiar.',
    changed: 'Contraseña cambiada.',
    changedHint: 'Inicia sesión con la nueva.',
    serverUnreachable: 'No se puede contactar con el servidor.',
    sessionsClosed:
      'Se cerrarán todas las sesiones abiertas, también en otros dispositivos. Tendrás que volver a iniciar sesión en todas partes.',
    saving: 'Guardando…',
    submit: 'Cambiar mi contraseña',
  },

  tournament: {
    streakDoubled: '{n} victorias seguidas: los puntos valen doble',
    notFound: 'Arena no encontrada',
    arenaLine: '{cadence} · arena de {duree} min · {debut}',
    notFoundHint: 'No existe, o la dirección está incompleta.',
    allArenas: 'Todas las arenas',
    nobodyRegistered: 'Nadie inscrito todavía.',
    over: 'Arena terminada. La clasificación es definitiva.',
    signIn: 'Iniciar sesión',
    signInAfter: '— para participar. Puedes seguir la clasificación sin cuenta.',
    started: 'La arena ha empezado: puedes unirte, jugarás la próxima ronda.',
    startsAt: 'Empieza a las {heure}.',
    gameRunning: 'Tu partida está en curso: te llevamos a ella.',
    inQueue: 'En cola. En cuanto haya un rival libre, se te empareja.',
    registered: 'Inscripción hecha. La arena empezará a la hora prevista.',
    takeABreak: 'Hacer una pausa',
    paused: 'En pausa. Tus puntos se conservan.',
    scoring:
      'Dos puntos por victoria, uno por tablas. Desde la segunda victoria seguida los puntos se duplican: así la arena se puede ganar hasta el final.',
  },

  watch: {
    freeSeatName: 'asiento libre',
    versusWord: 'contra',
    yourFriend: 'tu amigo',
    join: 'unirse',
    spectators: 'espectadores: {n}',
    spectatorsOne: 'espectadores: {n}',
    secondsAgo: 'hace {n} s',
    minutesAgo: 'hace {n} min',
    intro:
      'Las partidas en curso, las que buscan rival y lo que juegan tus amigos contra el ordenador.',
    backToLiveOne: 'Volver al directo: {n} jugadas de retraso',
    backToLiveMany: 'Volver al directo: {n} jugadas de retraso',
    noEval:
      'No se muestra evaluación mientras juega: {raison} El balance vendrá al final, en su lugar.',
    noEvalReason: 'sería una forma de soplarle la jugada por el chat.',
    serverDown: 'Servidor de juego inaccesible',
    serverDownHint:
      'No hay forma de saber quién juega. Comprueba que el servidor de partidas funciona.',
    noFriendPlaying: 'Ninguno de tus amigos está jugando ahora',
    noFriendPlayingHint:
      'En cuanto alguien empiece una partida, aparecerá aquí y podrás seguirla jugada a jugada.',
    seeAllGames: 'Ver todas las partidas',
    nobodyPlaying: 'Nadie está jugando ahora',
    nobodyPlayingHint: 'Las partidas empezadas aparecerán aquí y podrás seguirlas jugada a jugada.',
    freeSeat: ' · un asiento libre',
    rated: ' · clasificatoria',
    gameGone:
      'Puede que la partida haya terminado o que tenga más de veinte minutos. Aquí solo se ven las partidas recientes de tus amigos.',
    notPlaying: '{pseudo} no está jugando ahora',
    youAreWatching: 'Estás viendo la partida de',
    seeWhoPlays: 'Ver quién está jugando',
    readOnly: '. Solo lectura: no puedes jugar en su lugar.',
  },

  entetes: {
    tournois: 'Contra el ordenador, ahora mismo, o en una arena con quien esté en línea.',
  },

  tools: {
    clockBlurb:
      'Dos relojes, un incremento, cada cual toca su lado tras jugar. Conectado a un tablero electrónico, anota la partida.',
    eloBlurb:
      'Tu Elo, tu factor K, tus partidas: lo que el torneo te da o te cuesta, y tu rendimiento. Con la fórmula de la FIDE.',
    drawTitle: 'Sorteo',
    drawBlurb:
      'Quién lleva blancas, quién juega contra quién y en qué orden. Un sorteo a la vista de todos.',
    arbiterTitle: 'Guía de arbitraje',
    arbiterBlurb:
      'Pieza tocada, jugada ilegal, bandera, tablas reclamadas: lo que dicen las Leyes de la FIDE, en una página.',
    intro:
      'Lo que sirve alrededor del tablero: para acompañar una partida con piezas de verdad, frente a alguien.',
  },

  community: {
    title: 'Comunidad',
    leaderboardBlurb:
      'Quién juega aquí y a qué nivel. Cada ritmo tiene su clasificación, y los puzles van aparte.',
    statsBlurb:
      'Lo que tus partidas dicen de tu juego: la apertura que peor te va, el ritmo que te conviene, la hora en que juegas mal.',
    intro:
      'Los demás jugadores y lo que haces con ellos: compararte, reencontrarte y mirar qué dicen tus partidas de tu juego.',
  },

  misc: {
    collapse: 'Contraer',
    readMore: 'Leer más',
    searchGlossary: 'Busca una palabra o una idea en las definiciones…',
    searchGlossaryAria: 'Buscar en el glosario',
    alsoIn: 'También en {rubrique}',
    glossaryNotOurWord: 'Aquí no usamos la palabra «{mot}». Lo que buscas se llama {termes}.',
    glossaryNoMatch: 'Ningún término coincide con «{mot}».',
    loading3d: 'Cargando 3D…',
    exitFullscreen: 'Salir de pantalla completa',
    fullscreen: 'Pantalla completa',
    dailyQuest: 'Misión del día',
    allQuestsDone: 'Todas las misiones del día están hechas. La próxima llega a medianoche.',
    seeMyDay: 'Ver mi día',
    backToQuests: 'Volver a las misiones',
    opponentThinking: 'Tu rival está pensando…',
    yourTurn: 'Te toca',
    whiteToMove: 'Juegan blancas',
    blackToMove: 'Juegan negras',
    noRecentGame: 'No hay partidas estándar recientes en esta cuenta.',
    fetchFailed: 'No se han podido recuperar.',
    readingPublic: 'Leyendo las partidas públicas…',
    notSaved: 'Estas partidas no se guardan: desaparecen al salir de la página.',
    wonShort: 'ganada',
    noResult: 'sin resultado',
    seeAtSource: 'Ver la partida en su sitio de origen',
    stopReading: 'Detener la lectura',
    listenDefinitionOf: 'Escuchar la definición de «{quoi}»',
    listenDefinition: 'Escuchar la definición',
    threeD: {
      unavailable: 'La vista 3D no está disponible aquí',
      interrupted: 'La vista 3D se ha interrumpido',
    },
    yourAccountsElsewhere: 'Tus cuentas en otros sitios',
    accountsElsewhereHint:
      'El análisis encuentra tus partidas de Chess.com y Lichess a partir del nombre de usuario. Apúntalos aquí una sola vez.',
    chesscomHandle: 'tu usuario de Chess.com',
    lichessHandle: 'tu nombre de usuario de Lichess',
    analyseOneOfThese: 'Analizar una de estas partidas',
    challengeExpired: 'Desafío caducado.',
    busyPlaying: 'Estás en una partida: si aceptas, la dejas.',
    careerSuffix: 'de carrera',
    nothingYet: 'Nada todavía. La primera lección da {n}.',
    whereTheyComeFrom: 'De dónde vienen',
    undetailed: 'sin detallar',
    footer:
      'Le Coup Parfait: software libre bajo licencia AGPL-3.0. Sin publicidad, sin rastreadores, sin venta de datos.',
    wholeSection: 'toda la sección, en grande',
  },

  quests: {
    left: 'Te quedan {n} misiones hoy.',
    leftOne: 'Te queda {n} misión hoy.',
    doneToast: '+{xp} puntos',
    doneToastStreak: '+{xp} puntos · racha: {jours}',
    daily: 'Resolver el desafío diario',
    dailyAction: 'Buscar la jugada',
    play: 'Jugar una partida',
    win: 'Ganar una partida',
    threePuzzles: 'Resolver 3 problemas seguidos',
    threePuzzlesDetail: 'tres resueltos en el día',
    solvePuzzles: 'Resolver problemas',
  },

  last: {
    inProgress: '{n} en curso',
    hide: 'Contraer',
    lastMoveSecondsAgo: 'última jugada hace {n} s',
    lastMoveMinutesAgo: 'última jugada hace {n} min',
    readMore: 'Leer más',
    wholeSection: 'toda la sección, en grande',
    installTitle: 'Instalar Le Coup Parfait',
    installIos:
      'Toca el botón de compartir y luego «Añadir a pantalla de inicio». Eso también activa las notificaciones en iPhone.',
    installBlurb:
      'Un icono en tu pantalla de inicio, a pantalla completa. Sin pasar por ninguna tienda.',
    notifyTitle: 'Recibe un aviso cuando un amigo te invite',
    notifyBlurb:
      'Una invitación caduca en cinco minutos. No recibirás nada más y se desactiva con un clic.',
    later: 'Más tarde',
    askWhatToSee: '¿Qué debería haber visto?',
    askWhatThreatens: '¿Qué amenaza ahora mi rival?',
    askThePlan: '¿Cuál es el plan a partir de aquí?',
    askWhatToWatch: '¿Con qué debo tener cuidado?',
    muteCoach: 'Silenciar al entrenador',
    unmuteCoach: 'Activar la voz del entrenador',
    seatKept:
      'Tu sitio se conserva mientras tu rival no esté esperando ante el tablero. Si está, la partida se pierde por abandono tras la mitad del tiempo.',
    clickOn: 'Haz clic en',
    train: 'entrenar',
    board: 'Tablero',
    pointsCount: '{n} puntos',
    careerWord: 'de carrera',
    careerSuffix2: 'pts de carrera',
    deadLink: 'Este enlace no lleva a ninguna parte',
    deadLinkHint: 'Puede que el análisis ya no se comparta o que el enlace esté incompleto.',
    howRatingWorks: 'Cómo se calcula esta puntuación',
    seeThePage: 'Ver la página',
    confirming: 'Confirmando…',
    beforeYouPlay: 'Antes de jugar',
    tenSeconds: 'Diez segundos, en este orden.',
    theirTurn: 'Le toca al rival: aprovecha para echar un vistazo.',
    whatEachLooksAt: 'Qué mira cada pregunta',
    whyThisMove: '¿Por qué esta jugada?',
    replayMove: 'Repetir la jugada',
    ratedShort: ' · clasificatoria',
    nowYourFriend: '{pseudo} ya es tu amigo.',
    friendRequests: 'Solicitudes de amistad: {n}',
    youCanChallenge: 'Puedes desafiarlos.',
    oneFriendRequest: 'Una solicitud de amistad',
    online: 'En línea',
    friendsVsComputer: 'Tus amigos, contra el ordenador',
    followGame: 'seguir la partida →',
    gameInProgress: 'Partida en curso',
    liveGameContinues: 'Tu partida en directo continúa',
    gameGone:
      'Puede que la partida haya terminado o que tenga más de veinte minutos. Aquí solo se ven las partidas recientes de tus amigos.',
    seeWhoPlays: 'Ver quién está jugando',
    readOnly: '. Solo lectura: no puedes jugar en su lugar.',
  },

  mail: {
    verifySubject: 'Confirma tu dirección, {pseudo}',
    hello: 'Hola, {pseudo}:',
    verifyCreated: 'Tu cuenta está creada: ya puedes jugar y aprender.',
    verifyOpenLink: 'Solo queda confirmar tu dirección abriendo este enlace:',
    verifyValidity:
      'El enlace es válido durante veinticuatro horas. Sin él, tu cuenta funciona igual, pero tu dirección no podrá ayudarte a recuperar la contraseña si la pierdes.',
    verifyNoTracking: 'Sin boletines, sin rastreadores, sin venta de datos.',
    verifyNotYou: 'Si no te has registrado, ignora este mensaje.',
    signature: 'Le Coup Parfait: software libre bajo licencia AGPL-3.0.',
    resetSubject: 'Restablece tu contraseña',
    resetAsked:
      'Alguien ha pedido restablecer la contraseña de esta cuenta. Si has sido tú, abre este enlace para elegir una nueva:',
    resetValidity: 'El enlace es válido durante una hora y solo sirve una vez.',
    resetNotYou:
      'Si no has pedido nada, ignora este mensaje: mientras no se abra el enlace, tu contraseña no cambia.',
  },

  api: {
    deleteAccountAdmin: 'Una cuenta de administrador no se puede eliminar desde aquí.',
    deleteAccountWrongName: 'El nombre de usuario no coincide.',
    deleteAccountWrongPassword: 'Contraseña incorrecta.',
    unreadable: 'Petición ilegible.',
    signInRequired: 'Hay que iniciar sesión.',
    notFound: 'No encontrado.',
    unavailable: 'No disponible.',
    actionFailed: 'Acción imposible.',
    saveFailed: 'No se puede guardar.',
    accountNotFound: 'Cuenta no encontrada.',
    passwordTooShort: 'Contraseña demasiado corta (8 caracteres como mínimo).',
    gameNotFoundOrRated: 'Partida no encontrada o puntuada: una partida puntuada no se borra.',
    noMoveToAnalyse: 'Ninguna jugada que analizar.',
    gameTooLongAnalysis: 'Partida demasiado larga (300 medias jugadas como máximo).',
    tooManyRequests: 'Demasiadas peticiones. Inténtalo en unos minutos.',
    tooManyResends: 'Demasiados reenvíos. Inténtalo en unos minutos.',
    tooManyAttempts: 'Demasiados intentos. Inténtalo en unos minutos.',
    tooManyInvites: 'Demasiadas invitaciones enviadas. Inténtalo en unos minutos.',
    noAddressOnFile: 'Ninguna dirección registrada.',
    noMailYet: 'Este servidor aún no envía correo.',
    nameAndPasswordRequired: 'El nombre de usuario y la contraseña son obligatorios.',
    accountsDown: 'El servicio de cuentas no está disponible. Puedes seguir jugando sin cuenta.',
    leaderboardDown: 'La clasificación no está disponible por ahora.',
    gameNotFound: 'Partida no encontrada.',
    notYourTurn: 'No es tu turno.',
    illegalMove: 'Jugada ilegal.',
    gameFinished: 'Esta partida ha terminado.',
    gameCorrupt: 'Esta partida ya no se puede leer: sus jugadas guardadas son ilegibles.',
    gameChanged: 'La partida ha cambiado mientras tanto. Vuelve a cargarla antes de jugar.',
    friendUnknownUser: 'Aquí nadie usa ese nombre.',
    friendSelf: 'Difícil hacerse amigo de uno mismo.',
    friendAlready: 'Ya estáis en contacto.',
    analysisRefused: 'El servidor de análisis ha rechazado la petición.',
    analysisTimeout: 'El análisis se ha quedado sin tiempo.',
    analysisUnreachable:
      'No se puede acceder al servidor de análisis. El análisis seguirá en tu navegador, con menos profundidad.',
    verifyLinkExpired: 'Este enlace ha caducado. Pide otro desde tu perfil.',
    verifyLinkUnknown: 'Este enlace no corresponde a nada. Quizá ya se usó.',
    providerRefused: 'El proveedor ha rechazado la petición.',
    notInYourList: 'Esta persona no está en tu agenda.',
    playerNotFound: 'Jugador no encontrado.',
    dailyUnavailable: 'El reto del día no está disponible.',
    noPuzzle: 'Los puzles volverán pronto. Inténtalo de nuevo en un momento.',
    pickAName: 'Elige un nombre de usuario.',
    inviteMatchesNobody: 'Este enlace de invitación no corresponde a nadie.',
    gameNotSaved: 'Partida no guardada.',
    challengeGoneOrExpired: 'Reto no encontrado o caducado.',
    challengeNotFound: 'Reto no encontrado.',
    chapterNotFound: 'Capítulo no encontrado.',
    studyNotFound: 'Estudio no encontrado.',
    requestTooLarge: 'Petición demasiado grande.',
    invalidName: 'Nombre no válido: solo letras, cifras, guiones y guiones bajos.',
    directoryDown: 'Directorio no disponible.',
    gameServerDown: 'No se puede acceder al servidor de juego.',
    pushFailed: 'Envío fallido. Comprueba las notificaciones en los ajustes del teléfono.',
    notificationsUnconfigured: 'Las notificaciones no están configuradas en este servidor.',
    deviceNotSubscribed: 'Este dispositivo no está suscrito.',
    gameTooLong: 'Partida demasiado larga.',
    profilesDown: 'El servicio de perfiles no está disponible.',
    puzzlesDown: 'El servicio de puzles no está disponible.',
    statsUnavailable: 'Estadísticas no disponibles.',
    tournamentNotFound: 'Torneo no encontrado.',
    tournamentGoneOrOver: 'Torneo no encontrado o terminado.',
    neuralVoiceUnavailable: 'Voz neuronal no disponible.',
  },

  motifs: {
    hangingPiece: {
      name: 'Pieza colgada',
      definition:
        'Una pieza atacada y sin defensa suficiente: el rival puede tomarla y ganar material.',
    },
    fork: {
      name: 'Horquilla',
      definition:
        'Una sola pieza ataca dos o más objetivos a la vez. Como solo se puede salvar una cosa, la otra se gana.',
    },
    pin: {
      name: 'Clavada',
      definition:
        'Una pieza no puede moverse sin exponer otra más valiosa detrás. Si detrás está el rey, no puede moverse en absoluto.',
    },
    skewer: {
      name: 'Enfilada',
      definition:
        'La clavada al revés: la pieza valiosa está delante. Tiene que huir, y al huir abandona a la que está detrás.',
    },
    discoveredAttack: {
      name: 'Ataque a la descubierta',
      definition:
        'Al mover una pieza se despeja la línea de otra, que de pronto golpea un objetivo. Dos amenazas nacen de una sola jugada.',
    },
    doubleCheck: {
      name: 'Jaque doble',
      definition:
        'Dos piezas dan jaque a la vez. No sirve interponer nada: el rey está obligado a moverse.',
    },
    removingTheDefender: {
      name: 'Eliminar al defensor',
      definition:
        'Capturas o echas a la pieza que defiende un objetivo, que cae en la jugada siguiente.',
    },
    overloadedPiece: {
      name: 'Pieza sobrecargada',
      definition:
        'Una pieza hace ella sola dos trabajos de defensa. Distráela de un lado y el otro se derrumba.',
    },
    trappedPiece: {
      name: 'Pieza atrapada',
      definition:
        'Una pieza atacada sin ninguna casilla segura: está perdida, aunque nadie la haya tomado todavía.',
    },
    backRankMate: {
      name: 'Mate del pasillo',
      definition:
        'El rey enrocado está encerrado por sus propios peones en su primera fila. Una torre o una dama que llega a esa fila da mate.',
    },
    smotheredMate: {
      name: 'Mate de la coz',
      definition:
        'El rey está totalmente rodeado por sus propias piezas; solo un caballo puede darle mate entonces, porque solo el caballo salta por encima.',
    },
    mateIn1: {
      name: 'Mate en uno',
      definition: 'Una sola jugada termina la partida.',
    },
    mateIn2: {
      name: 'Mate en dos',
      definition: 'Un mate forzado en dos jugadas, responda lo que responda el rival.',
    },
    mateIn3: {
      name: 'Mate en tres',
      definition: 'Un mate forzado en tres jugadas: ninguna defensa lo evita.',
    },
    mateThreat: {
      name: 'Amenaza de mate',
      definition: 'El mate llega en la próxima jugada si no se hace nada.',
    },
    sacrifice: {
      name: 'Sacrificio',
      definition:
        'Se entrega material a propósito para conseguir otra cosa: un ataque, una línea abierta, un rey expuesto.',
    },
    promotion: {
      name: 'Coronación',
      definition:
        'Un peón que llega a la última fila se convierte en otra cosa, casi siempre en dama.',
    },
    underPromotion: {
      name: 'Subpromoción',
      definition:
        'Coronar otra pieza que no sea dama: a menudo un caballo para dar un jaque decisivo, o una torre para evitar el ahogado.',
    },
    enPassant: {
      name: 'Al paso',
      definition:
        'Un peón que avanza dos casillas puede ser capturado por un peón rival como si hubiera avanzado solo una, y solo en la jugada siguiente.',
    },
    passedPawn: {
      name: 'Peón pasado',
      definition:
        'Un peón que ningún peón rival puede detener, ni en su columna ni en las vecinas. En el final vale su peso en oro.',
    },
    protectedPassedPawn: {
      name: 'Peón pasado protegido',
      definition:
        'Un peón pasado apoyado por otro peón: el rival ni siquiera puede bloquearlo con el rey sin perder.',
    },
    isolatedPawn: {
      name: 'Peón aislado',
      definition:
        'Un peón sin vecino en las columnas contiguas: ningún peón puede defenderlo, así que tiene que hacerlo una pieza.',
    },
    doubledPawns: {
      name: 'Peones doblados',
      definition: 'Dos peones en la misma columna: se estorban, avanzan mal y defienden peor.',
    },
    backwardPawn: {
      name: 'Peón retrasado',
      definition:
        'Un peón que se ha quedado atrás, que sus vecinos ya no pueden apoyar y cuya casilla de avance controla el rival.',
    },
    outpost: {
      name: 'Puesto avanzado',
      definition:
        'Una casilla avanzada, defendida por un peón, que ningún peón rival puede atacar. Un caballo ahí es casi intocable.',
    },
    bishopPair: {
      name: 'Pareja de alfiles',
      definition:
        'Tener los dos alfiles cuando el rival solo tiene uno: cubren todas las casillas y son temibles en una posición abierta.',
    },
    badBishop: {
      name: 'Alfil malo',
      definition: 'Un alfil bloqueado por sus propios peones, todos en casillas de su color.',
    },
    openFile: {
      name: 'Columna abierta',
      definition:
        'Una columna sin ningún peón: la autopista de las torres, por la que entran en el campo rival.',
    },
    semiOpenFile: {
      name: 'Columna semiabierta',
      definition: 'Una columna sin peón tuyo, pero con un peón rival: un objetivo que atacar.',
    },
    seventhRank: {
      name: 'Torre en séptima',
      definition:
        'Una torre en la séptima fila (la segunda para las negras) come peones y encierra al rey. Dos torres ahí suelen ganar solas.',
    },
    exposedKing: {
      name: 'Rey expuesto',
      definition:
        'Un rey sin escudo de peones, rodeado de casillas que controla el rival: el ataque está en camino.',
    },
    kingSafety: {
      name: 'Seguridad del rey',
      definition: 'Un rey enrocado, protegido por sus peones, lejos de cualquier línea abierta.',
    },
    development: {
      name: 'Retraso en el desarrollo',
      definition:
        'Piezas que siguen en sus casillas iniciales. Cada jugada de apertura debería sacar una nueva.',
    },
    centreControl: {
      name: 'Control del centro',
      definition:
        'Las cuatro casillas centrales: quien las domina dirige la partida, porque desde ahí las piezas irradian en todas direcciones.',
    },
    oppositeCastling: {
      name: 'Enroques opuestos',
      definition:
        'Los reyes han enrocado en lados opuestos: cada uno puede lanzar sus peones contra el otro rey sin exponer el suyo. Las partidas se vuelven muy agudas.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Un alfil desarrollado en b2/g2 (o b7/g7), detrás de un peón avanzado, que barre la gran diagonal.',
    },
    opposition: {
      name: 'Oposición',
      definition:
        'En los finales de rey y peones, los reyes se miran a una casilla de distancia. Quien no tiene que mover gana terreno, y eso suele decidir toda la partida.',
    },
    rookBehindPasser: {
      name: 'Torre detrás del peón pasado',
      definition:
        'La regla de Tarrasch: las torres van detrás de los peones pasados, los tuyos para empujarlos, los del rival para frenarlos.',
    },
    wrongBishop: {
      name: 'Alfil del color equivocado',
      definition:
        'Con un peón de torre y un alfil que no controla la casilla de coronación, el final es tablas incluso con un peón de más.',
    },
    kingActivity: {
      name: 'Rey activo',
      definition:
        'En el final, el rey se convierte en una pieza de ataque. Centralizarlo suele valer más que un peón.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Estar obligado a mover cuando cualquier jugada empeora tu posición. Pasar te salvaría, pero no está permitido.',
    },
    blockade: {
      name: 'Bloqueo',
      definition:
        'Poner una pieza justo delante de un peón pasado rival para inmovilizarlo. El caballo es el mejor bloqueador.',
    },
    spaceAdvantage: {
      name: 'Ventaja de espacio',
      definition:
        'Controlar más casillas que el rival: sus piezas se estorban, las tuyas pueden maniobrar.',
    },
    xRayAttack: {
      name: 'Ataque de rayos X',
      definition:
        'Una pieza de largo alcance actúa a través de otra: la amenaza ya existe, incluso antes de que la línea se despeje.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Brillante',
      description:
        'Un sacrificio correcto: entregas material y la posición lo devuelve con creces.',
    },
    great: {
      label: 'Jugada única',
      description: 'La única jugada que aguantaba: las demás cedían parte de la ventaja.',
    },
    best: {
      label: 'Mejor jugada',
      description: 'La primera opción del motor.',
    },
    excellent: {
      label: 'Excelente',
      description: 'Tan buena como la mejor, por un margen imperceptible.',
    },
    good: {
      label: 'Buena jugada',
      description: 'Una jugada sana que no cuesta casi nada.',
    },
    book: {
      label: 'Jugada de libro',
      description: 'Una jugada de la teoría de aperturas, jugada desde hace mucho.',
    },
    forced: {
      label: 'Jugada forzada',
      description: 'La única jugada legal: no había elección.',
    },
    inaccuracy: {
      label: 'Imprecisión',
      description: 'Jugable, pero inferior: se va parte de la ventaja.',
    },
    mistake: {
      label: 'Error',
      description: 'Un error claro: la evaluación cambia de forma visible.',
    },
    blunder: {
      label: 'Error grave',
      description: 'Material perdido o la posición arruinada en una jugada.',
    },
    miss: {
      label: 'Ocasión perdida',
      description: 'Una ocasión perdida: había una victoria o un mate al alcance.',
    },
  },

  bots: {
    novice: {
      devise: '¿Me lo puedo llevar?',
      contre:
        'Déjale material donde lo recuperas en la jugada siguiente: pica casi siempre. Y desarrolla tus piezas mientras recolecta, que es lo único que se le olvida hacer.',
      lore1:
        'La primera talla de la serie, y la única que nunca se retocó. La madera de tilo aún muestra las marcas de la gubia, las orejas son demasiado grandes para el cuello, y todo se inclina hacia delante. No se corrigió nada: de ese desequilibrio viene su aire de querer lanzarse.',
      lore2:
        'En el tablero, eso da alguien que ve una pieza que tomar y la toma. No por codicia, sino por confianza. Aún no ha aprendido que una pieza puede estar ahí a propósito. Es el rival de tus primeras partidas, y aprenderá a la vez que tú.',
      name: 'Pip',
      blurb: 'Aprende contigo. Le encanta comer piezas, incluso cuando no debería.',
    },
    prudent: {
      devise: 'Usted primero.',
      contre:
        'No le des los cambios que espera: conserva tus piezas, gana espacio y abre un segundo frente. Su solidez aguanta mientras solo tenga un sitio que defender.',
      lore1:
        'Tallada en un bloque de granito gris azulado que había pasado el invierno a la intemperie; no se quitó el musgo de los huecos. Las placas de hierro remachadas al cuello nunca han servido para nada: nada ha llegado tan lejos.',
      lore2:
        'Enroca pronto, cambia siempre que se le ofrece y rechaza todo lo que parezca un riesgo. No se pierde contra Muralla por una combinación: se pierde por agotamiento, tras cuarenta jugadas buscando una brecha que no existía.',
      name: 'Muralla',
      blurb: 'Sólido y paciente. Enroca pronto, cambia con gusto y no corre riesgos.',
    },
    fonceur: {
      devise: 'Ya veremos después.',
      contre:
        'No retrocedas ante los peones que avanzan: cada peón empujado es un peón que no volverá para defender. Cambia sus atacantes, sostén el centro, y su asalto se convierte en una fila de debilidades.',
      lore1:
        'Fundida demasiado caliente, enfriada demasiado deprisa. El bronce se agrietó al fraguar y la luz aún sale por las fisuras. Se conservó la pieza fallida: ninguna de las siguientes tenía ese movimiento, las orejas hacia atrás, los ollares abiertos, ya lanzada.',
      lore2:
        'Empuja sus peones contra tu rey sin preguntarse qué deja atrás. Funciona a menudo, porque un ataque que llega rápido rara vez encuentra una defensa preparada. Cuando no funciona, ya no le queda posición.',
      name: 'Brasero',
      blurb: 'Primero ataca y luego piensa. Lanza sus peones contra tu rey sin mirar atrás.',
    },
    tacticien: {
      devise: '¿Has visto lo que acabas de dejar?',
      contre:
        'Basta una disciplina: después de cada una de sus jugadas, mira qué está colgado y qué apunta a qué. No crea las grietas, las recoge.',
      lore1:
        'Cristal esmerilado, tallado en facetas limpias. Una sola grieta atraviesa el cuello: apareció en el molde, no estaba prevista, y es lo primero que se mira.',
      lore2:
        'No intenta colocar mejor sus piezas: espera. Una pieza sin defensa, dos piezas en la misma diagonal, un rey que se ha movido una vez de más: lo encuentra, y antes que tú. Contra una posición sana no tiene nada especial que decir; se alimenta del desorden.',
      name: 'Destello',
      blurb: 'Ve combinaciones en todas partes. Deja una pieza colgada y lo lamentarás.',
    },
    positionnel: {
      devise: 'Sin prisa.',
      contre:
        'No le dejes ordenar en paz. Gana espacio pronto, crea un desequilibrio mientras termina su desarrollo: juega mal en las posiciones que no se pueden ordenar.',
      lore1:
        'Latón patinado y palisandro oscuro, montados a plomo. En un lado del cuello hay grabada una rosa de los vientos; señala una dirección que nada en la escultura sigue. Es un instrumento, no un viajero.',
      lore2:
        'No te atacará. Mejorará una pieza, luego otra, luego tomará una casilla cuya utilidad no viste. Treinta jugadas después buscarás una jugada y no habrá ninguna.',
      name: 'Brújula',
      blurb: 'Juega despacio, mejora sus piezas una a una, y te asfixia sin que te des cuenta.',
    },
    gambiteur: {
      devise: 'Venga, tómalo.',
      contre:
        'Puedes aceptar con una condición: devuelve el material en cuanto empiece a costarte tiempos. Un peón de más no vale nada contra tres piezas desarrolladas y una columna abierta hacia tu rey.',
      lore1:
        'Resina ahumada, vertida dos veces: el contorno se duplica, el color se desplaza un pelo, y la nuca se disuelve en el aire. Nadie ha sabido decir nunca dónde acaba exactamente el objeto, y el recorte automático tampoco.',
      lore2:
        'Ofrece un peón en la apertura, a veces una pieza. No es generosidad: compra líneas abiertas y dos tiempos, y sabe qué hacer con ellos. Rechazar suele ser lo correcto. Rara vez es lo que se hace.',
      name: 'Espejismo',
      blurb: 'Ofrece material en la apertura para abrir líneas. Acepta por tu cuenta y riesgo.',
    },
    machine: {
      devise: 'Nada que añadir.',
      contre:
        'No hay ningún defecto de estilo que explotar, y de eso se trata: baja el nivel si quieres ganar, déjalo al máximo si quieres saber dónde estás. Perder contra Oráculo no dice nada de ti.',
      lore1:
        'Obsidiana pulida, sin vetas, sin una marca de herramienta. Es la única de la serie que mira de frente, y la única estrictamente simétrica: no hay ángulo desde el que salga más favorecida.',
      lore2:
        'Sin sesgos, sin preferencias, sin días malos. Juega la mejor jugada que encuentra el motor, ni más ni menos, y juega igual contra ti que contra cualquiera. A los otros seis se les frenó para que se te parecieran un poco. A este no.',
      name: 'Oráculo',
      blurb: 'Sin estilo, sin piedad. La mejor jugada, siempre. Suerte.',
    },
  },

  niveaux: {
    debutant: 'Principiante',
    apprenti: 'Aprendiz',
    club: 'Club',
    confirme: 'Avanzado',
    fort: 'Fuerte',
    expert: 'Experto',
  },

  rangs: {
    poulain: 'Potro',
    cavale: 'Corcel',
    eclaireur: 'Explorador',
    francTireur: 'Francotirador',
    stratege: 'Estratega',
    maitre: 'Maestro del Corcel',
  },

  axes: {
    capture: {
      attire: 'capturar material',
      repousse: 'dejar pasar una captura',
    },
    check: {
      attire: 'dar jaque',
      repousse: 'evitar los jaques',
    },
    pawnPush: {
      attire: 'avanzar sus peones',
      repousse: 'dejar sus peones en su sitio',
    },
    development: {
      attire: 'desarrollar sus piezas',
      repousse: 'descuidar su desarrollo',
    },
    sacrifice: {
      attire: 'sacrificar material',
      repousse: 'rechazar todo sacrificio',
    },
    quiet: {
      attire: 'jugar jugadas tranquilas',
      repousse: 'no quedarse nunca tranquilo',
    },
  },

  arbitrage: {
    title: 'Guía de arbitraje',
    intro:
      'Las situaciones que se dan en los torneos y lo que dicen de ellas las Leyes del Ajedrez de la FIDE, edición 2023. El reglamento del torneo puede precisar algunos puntos: prevalece. En caso de duda, para los relojes y llama al árbitro.',
    sections: 'Secciones',
    disclaimer:
      'Un resumen, no el texto oficial: valen las Leyes del Ajedrez de la FIDE en su versión vigente, y cada competición puede añadir sus propias normas.',
    paceSlow: 'Lenta',
    paceRapid: 'Rápida',
    paceBlitz: 'Blitz',
    'touche-joue': {
      titre: 'Pieza tocada',
      p1: 'Una pieza tocada a propósito debe moverse si es propia y capturarse si es del rival, siempre que una jugada legal lo permita.',
      p2: 'Para centrar una pieza se dice «compongo» antes de tocarla, y solo cuando es tu turno.',
      p3: 'La jugada está hecha al soltar la pieza en su casilla y completada al pulsar el reloj. Entre ambas cosas no hay vuelta atrás.',
      p4: 'Para enrocar se toca primero el rey, o el rey y la torre a la vez. Si tocas primero la torre, ya no puedes enrocar con ella en esa jugada: hay que moverla.',
      p5: 'La jugada se hace con una sola mano, y esa misma mano pulsa el reloj.',
    },
    'coup-illegal': {
      titre: 'Jugada ilegal',
      p1: 'Rey en jaque, pieza fuera de su línea, enroque no permitido, promoción olvidada: se vuelve a la posición anterior y se aplica la regla de pieza tocada.',
      p2: 'Primera jugada ilegal completada: dos minutos más para el rival. Segunda del mismo jugador: partida perdida, o tablas si el rival no puede dar mate.',
      p3: 'En cuanto se advierte, aunque sea varias jugadas después, se vuelve a la posición anterior a ella.',
      p4: 'Solo si el rival aún no ha hecho su siguiente jugada. Después, la jugada ilegal vale y la partida sigue.',
      p5: 'El rey nunca se captura: capturarlo es una jugada ilegal, no una victoria.',
      p6: 'Jugar con las dos manos o pulsar el reloj sin haber movido se sanciona como jugada ilegal.',
    },
    pendule: {
      titre: 'Reloj y bandera',
      p1: 'Bandera caída, partida perdida, salvo que el rival no pueda dar mate con ninguna serie de jugadas legales: tablas.',
      p2: 'El árbitro constata la caída de la bandera y la anuncia.',
      p3: 'Sin un árbitro en cada tablero, le toca al jugador reclamar la caída; el árbitro no la señala.',
      p4: 'Las dos banderas caídas sin saber cuál cayó antes: tablas en el último periodo, y siempre en rápidas o blitz.',
      p5: 'No se pulsa el reloj antes de mover, no se deja el dedo encima, no se levanta ni se golpea.',
      p6: 'Para llamar al árbitro se paran los dos relojes. Ningún otro motivo permite pararlos.',
    },
    nulle: {
      titre: 'Las tablas: ofrecer, reclamar, constatar',
      p1: 'Se ofrecen tablas después de mover y antes de pulsar el reloj. El rival acepta diciéndolo y rechaza moviendo. Insistir una y otra vez molesta, y se sanciona.',
      p2: 'Triple repetición: la misma posición, con el mismo turno y los mismos derechos de enroque y de captura al paso, tres veces, no necesariamente seguidas.',
      p3: 'Cincuenta jugadas: cincuenta por cada bando sin capturas ni movimientos de peón.',
      p4: 'Para reclamarlas, quien tiene el turno anota la jugada que produce la posición, no la hace, para los relojes y llama al árbitro. Correcta: tablas. Incorrecta: dos minutos más para el rival, y hay que hacer la jugada anotada.',
      p5: 'Sin reclamación, el árbitro declara tablas a la quinta repetición o a las setenta y cinco jugadas sin captura ni movimiento de peón.',
      p6: 'Posición muerta: ya nadie puede dar mate (rey solo, rey y alfil, rey y caballo). La partida es tablas en el acto, aunque después caiga una bandera.',
      p7: 'Aquí, en línea: la triple repetición y las cincuenta jugadas se aplican solas, sin reclamar, en cuanto se alcanzan. La bandera caída sigue la salvedad del artículo 6.9: tablas si el rival ya no podía dar mate.',
    },
    'coups-speciaux': {
      titre: 'Enroque, promoción, captura al paso',
      p1: 'No hay enroque si el rey o la torre ya se han movido, si el rey está en jaque, o si pasa por una casilla atacada o termina en ella. La torre, en cambio, sí puede estar atacada o pasar por una casilla atacada.',
      p2: 'La promoción es obligatoria y la pieza se elige, no tiene que ser una dama. La elección queda hecha cuando la nueva pieza toca la casilla.',
      p3: 'Una torre al revés es una torre. Si falta la pieza que quieres, paras los relojes y se la pides al árbitro.',
      p4: 'La captura al paso solo es posible en la jugada inmediatamente posterior al avance doble del peón.',
    },
    notation: {
      titre: 'Anotar la partida',
      p1: 'Se anota jugada a jugada, de forma legible y en notación algebraica, lo tuyo y lo del rival. Está prohibido anotar tu jugada antes de hacerla, salvo para reclamar tablas.',
      p2: 'Con menos de cinco minutos y sin un incremento de al menos treinta segundos puedes dejar de anotar. La planilla se completa pasado el control.',
      p3: 'No es obligatorio anotar.',
      p4: 'La planilla pertenece a la organización. Al final, ambos jugadores escriben el resultado y la firman.',
    },
    telephone: {
      titre: 'Teléfonos, salidas, conducta',
      p1: 'Teléfonos y cualquier aparato que comunique: prohibidos en la zona de juego. El reglamento puede admitir uno apagado, guardado en una bolsa y fuera de alcance.',
      p2: 'Un teléfono que suena o que se manipula: partida perdida, salvo sanción menor prevista en el reglamento. Gana el rival, o tablas si no puede dar mate.',
      p3: 'Quien tiene el turno no sale de la zona de juego. Nadie sale de ella sin permiso del árbitro.',
      p4: 'Ni apuntes, ni análisis en la sala, ni consejos de terceros, ni nada que moleste al rival. Desobedecer al árbitro ya es una falta.',
    },
    resultat: {
      titre: 'Retraso, abandono, resultado',
      p1: 'Retraso: la tolerancia es la del reglamento del torneo; cero por defecto en la FIDE, a menudo treinta minutos o una hora en los reglamentos franceses. Pasada, se pierde la partida, salvo decisión contraria del árbitro.',
      p2: 'El mate termina la partida en el instante en que se hace, si la jugada es legal: una bandera que cae después no cambia nada.',
      p3: 'Se abandona diciéndolo. Tumbar el rey o tender la mano no es un resultado: se anuncia y luego se escribe.',
      p4: 'Las sanciones del árbitro, de la más leve a la más grave: advertencia, tiempo añadido al rival, tiempo restado, partida perdida, expulsión del torneo.',
    },
  },

  glossaire: {
    cadence: {
      name: 'Ritmo de juego',
      definition:
        'El tiempo que tiene cada jugador. Se escribe con dos números: **«3 | 2» significa 3 minutos al empezar, más 2 segundos añadidos a tu reloj por cada jugada**. Un solo número, «5 min», significa que no se recupera nada: cuando cae la bandera, la partida está perdida, incluso con una dama de más. El ritmo también decide la categoría de la partida, y cada una tiene su propia clasificación: bala por debajo de 3 minutos, relámpago hasta 10, rápida hasta 60, clásica más allá. Se progresa mucho más jugando despacio.',
    },
    increment: {
      name: 'Incremento',
      definition:
        'Los segundos que se devuelven en cada jugada, el segundo número de un ritmo. Sirven para algo muy concreto: no perder por tiempo en una posición ganada porque falten los pocos segundos que hacen falta para las jugadas evidentes del final. Con 2 segundos de incremento, una partida de treinta jugadas te devuelve un minuto por el camino.',
    },
    roque: {
      name: 'Enroque',
      definition:
        'La única jugada que mueve dos piezas a la vez: el rey da dos pasos hacia una torre, que salta por encima. Ninguno de los dos puede haberse movido, las casillas entre ellos deben estar vacías, y el rey no puede estar en jaque ni cruzar una casilla atacada. Enroque corto en el lado del rey, largo en el de la dama.',
    },
    'prise-en-passant': {
      name: 'Al paso',
      definition:
        'Cuando un peón avanza dos casillas y queda al lado de un peón rival, este puede tomarlo como si hubiera avanzado solo una. La captura debe hacerse **inmediatamente**, en la jugada siguiente, o se pierde el derecho. Es la regla que más se les escapa a los principiantes.',
    },
    promotion: {
      name: 'Coronación',
      definition:
        'Un peón que llega a la última fila se convierte, obligatoriamente, en dama, torre, alfil o caballo, a tu elección y sin tener en cuenta las piezas ya capturadas. Casi todo el mundo elige la dama; el caballo es la única otra opción útil a veces, porque solo él hace jugadas que una dama no puede.',
    },
    'echec-et-mat': {
      name: 'Jaque mate',
      definition:
        'El rey está atacado y ninguna jugada legal lo remedia: no puede huir, ni capturar al atacante, ni interponer nada. La partida se detiene en el acto. Es el único objetivo del juego: todo lo demás es un medio.',
    },
    pat: {
      name: 'Ahogado',
      definition:
        'El bando que mueve no tiene **ninguna jugada legal**, pero su rey no está en jaque. La partida es tablas, sea cual sea la diferencia de material. Es la decepción clásica de quien empieza y tiene una dama de más: el ahogado es el salvavidas de quien va perdiendo.',
    },
    'nulle-par-repetition': {
      name: 'Tablas por repetición',
      definition:
        'La misma posición, con el mismo jugador al turno y los mismos derechos de enroque, aparece tres veces: la partida es tablas. A menudo se llega por jaque perpetuo, cuando un bando da jaque sin fin porque de otro modo perdería.',
    },
    'regle-des-cinquante': {
      name: 'Regla de las cincuenta jugadas',
      definition:
        'Cincuenta jugadas por bando sin captura ni movimiento de peón: la partida es tablas. Evita que un final que nadie sabe ganar dure para siempre.',
    },
    'valeur-des-pieces': {
      name: 'Valor de las piezas',
      definition:
        'La vara de medir universal: peón 1, caballo y alfil 3, torre 5, dama 9. El rey no tiene valor, porque no se puede cambiar. Estos números son una aproximación útil, no una verdad: un caballo bien situado suele valer más que una torre encerrada.',
    },
    'paire-de-fous': {
      name: 'Pareja de alfiles',
      definition:
        'Tener los dos alfiles cuando el rival solo tiene uno. Cada alfil ve un solo color de casillas; juntos cubren todo el tablero. La ventaja se estima en medio peón, más en una posición abierta.',
    },
    'mauvais-fou': {
      name: 'Alfil malo',
      definition:
        'Un alfil cuyos propios peones están en su color de casillas. No puede ni defenderlos bien ni pasar entre ellos: una pieza pagada a tres puntos que ahora vale uno. En el final, un alfil del color equivocado deja en tablas posiciones con un peón de más.',
    },
    qualite: {
      name: 'La calidad',
      definition:
        'La diferencia entre una torre y una pieza menor, unos dos peones. «Ganar la calidad» es tomar una torre a cambio de un alfil o un caballo. «Sacrificar la calidad» se hace a propósito, a cambio de una posición mejor.',
    },
    'pion-passe': {
      name: 'Peón pasado',
      definition:
        'Un peón que ningún peón rival puede detener ya: ni en su columna ni en las dos vecinas. Amenaza con coronar, lo que obliga al rival a vigilarlo. En el final suele ser el único factor que decide.',
    },
    'pions-doubles': {
      name: 'Peones doblados',
      definition:
        'Dos peones del mismo bando en la misma columna, fruto de una captura. No pueden defenderse entre sí y avanzan mal. El defecto es real pero rara vez decisivo: la columna abierta que los acompaña suele compensarlo.',
    },
    'pion-isole': {
      name: 'Peón aislado',
      definition:
        'Un peón sin vecino en las columnas contiguas: ningún peón podrá defenderlo nunca. Una debilidad en el final, pero el espacio y las casillas que da en el medio juego lo convierten en un arma para quien sabe atacar.',
    },
    ouverture: {
      name: 'Apertura',
      definition:
        'Las primeras diez a quince jugadas, donde se aplican tres principios más que se calcula: ocupar el centro, sacar las piezas, poner al rey a salvo. Las aperturas tienen nombre porque se estudian desde hace siglos.',
    },
    developpement: {
      name: 'Desarrollo',
      definition:
        'Llevar tus piezas de sus casillas iniciales a casillas donde hagan algo. Una pieza que se queda atrás no cuenta, aunque esté en el tablero. Perder tiempo en la apertura es jugar con tres piezas contra cinco.',
    },
    'milieu-de-partie': {
      name: 'Medio juego',
      definition:
        'La fase en que se acaba la teoría y hay que encontrar planes por tu cuenta. Ahí ocurre casi toda la táctica, y ahí es donde quien empieza gana más trabajando los puzles.',
    },
    finale: {
      name: 'Final',
      definition:
        'Quedan pocas piezas, y el rey deja de ser un blanco para convertirse en una pieza fuerte que se lleva hacia el centro. Las reglas del medio juego se invierten: la precisión sustituye a la iniciativa.',
    },
    transposition: {
      name: 'Transposición',
      definition:
        'Llegar a una posición conocida por un orden de jugadas distinto del habitual. Por eso una apertura se reconoce por la posición alcanzada, nunca por la secuencia de jugadas.',
    },
    evaluation: {
      name: 'Evaluación',
      definition:
        'La nota que da el motor, contada en peones: +1.0 significa «las blancas tienen el equivalente de un peón de más». Positiva favorece a las blancas, negativa a las negras. «M3» anuncia mate en tres. Por debajo de medio peón, la diferencia no significa nada.',
    },
    centipion: {
      name: 'Centipeón',
      definition:
        'Una centésima de peón, la unidad interna de los motores. Una «pérdida media de 40 centipeones» significa que cada jugada costó de media cuatro décimas de peón respecto a la mejor.',
    },
    precision: {
      name: 'Precisión',
      definition:
        'Un porcentaje que resume una partida: lo cerca que estuvieron las jugadas de las mejores. Se calcula sobre las posibilidades de ganar, no sobre la evaluación bruta: perder un peón en una posición ganada no cuenta igual que perderlo en una igualada.',
    },
    elo: {
      name: 'Elo',
      definition:
        'La clasificación de los jugadores. Vencer a alguien más fuerte da mucho, perder con alguien más débil cuesta lo mismo. Quien empieza está entre 400 y 800, un jugador de club hacia 1600, un gran maestro más allá de 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Una versión más fina del Elo, que también sigue la **incertidumbre** sobre tu nivel. Tras una larga ausencia, la clasificación se mueve más rápido: el sistema sabe que te conoce peor. Es la que se usa aquí.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Situación en la que estás obligado a mover cuando cualquier jugada empeora tu posición: perderías menos pasando el turno, cosa que las reglas prohíben. Frecuente en el final, a menudo es el mecanismo mismo de la victoria.',
    },
    initiative: {
      name: 'Iniciativa',
      definition:
        'Llevar el juego: obligar al rival a responder a tus amenazas en vez de desarrollar las suyas. No se cuenta en material, pero muchas veces se convierte en material.',
    },
    tempo: {
      name: 'Tiempo',
      definition:
        'Una jugada, vista como unidad de tiempo. «Ganar un tiempo» es avanzar tu juego obligando al rival a hacer una jugada que no avanza el suyo; por ejemplo, atacando una pieza mientras desarrollas otra.',
    },
  },

  paliers: {
    regles: {
      nom: 'Terminar una partida entera',
      promesse:
        'Sabes cómo se mueven las piezas. Lo que te hace perder aún no es la estrategia: es una regla olvidada o una partida ganada que no sabes rematar.',
      leviers: {
        'les-trois-regles': {
          titre: 'Las tres reglas que todos olvidan',
          pourquoi:
            'El enroque, la captura al paso y la promoción deciden más partidas a este nivel que todo lo demás junto. Creer ilegal una captura al paso cuesta un peón y la convicción de que el rival hizo trampa.',
        },
        'mater-avec-roi': {
          titre: 'Dar mate con rey y torre',
          pourquoi:
            'Es el final al que más se llega sin saber ganarlo. Tablas por la regla de los cincuenta movimientos con toda una ventaja: ocurre, y diez minutos lo evitan.',
        },
        'mater-avec-la': {
          titre: 'Dar mate con la dama sin ahogar',
          pourquoi:
            'El ahogado es la decepción clásica de quien tiene una dama de más. Hay un método que lo evita, siempre el mismo.',
        },
        'combien-vaut-chaque': {
          titre: 'Cuánto vale cada pieza',
          pourquoi:
            'Cambiar una torre por un caballo «porque es un cambio» cuesta dos peones. La escala no se adivina, se aprende una vez.',
        },
        'reconnaitre-un-mat': {
          titre: 'Reconocer un mate en una',
          pourquoi:
            'Antes de buscar un plan hay que ver el mate cuando está. Es también lo que más rápido se entrena: cincuenta posiciones y el ojo lo hace solo.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'No regalar más piezas',
      promesse:
        'Sabes terminar una partida y dar mate. Lo que más puntos te cuesta ahora no es sutil: una pieza dejada en una casilla atacada, y la partida cambia de manos.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Ver lo que está colgado',
          pourquoi:
            'En este nivel, la mayoría de las partidas las decide una pieza sin defender, no una combinación. Es el único reflejo que vale varios cientos de puntos.',
        },
        'la-fourchette-de': {
          titre: 'La horquilla de caballo',
          pourquoi:
            'El caballo es la pieza cuyas jugadas peor ven los principiantes y la que más castiga. Una horquilla decide una partida de cada tres a este nivel.',
        },
        'les-quatre-mats': {
          titre: 'Los cuatro mates en los que se cae',
          pourquoi:
            'Pastor, loco, Légal, Shilling: los sufres todos en tus diez primeras partidas sin entender qué pasó. Conocerlos es pararlos sin pensar.',
        },
        'le-mat-du': {
          titre: 'El mate del pasillo',
          pourquoi:
            'Tres peones delante del rey enrocado y una torre que llega a la última fila. Es el mate más frecuente a todos los niveles.',
        },
        'les-trois-principes': {
          titre: 'Los tres principios de la apertura',
          pourquoi:
            'Nada de teoría: un peón al centro, las piezas fuera, el rey a salvo. Tres ideas bastan para no estar perdido en la jugada diez.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Ver lo que prepara el rival',
      promesse:
        'Ya no regalas piezas. Lo que te frena es que miras tus jugadas y no las suyas: las tácticas que más cuestan son las que no viste venir.',
      leviers: {
        'le-clouage': {
          titre: 'La clavada',
          pourquoi:
            'Una pieza delante del rey ya no puede moverse, y todos pueden atacarla. Es el motivo que más se sufre hacia los 1000 puntos sin ponerle nombre.',
        },
        'l-attaque-a': {
          titre: 'El ataque a la descubierta',
          pourquoi:
            'Una jugada que abre la línea de otra pieza: dos amenazas en un movimiento. Imposible de parar si nunca lo has visto.',
        },
        'le-memo-avant': {
          titre: 'La lista antes de cada jugada',
          pourquoi:
            'Cuatro preguntas, diez segundos: qué acaba de cambiar, qué ataca, qué dejo colgado, se sostiene mi jugada. Es la diferencia medible entre 1000 y 1300.',
        },
        'le-mat-en': {
          titre: 'El mate en dos',
          pourquoi:
            'Dos jugadas de anticipación, forzadas. Es el ejercicio que enseña a calcular, y sirve también en posiciones sin mate.',
        },
        'les-quatre-erreurs': {
          titre: 'Los cuatro errores clásicos de apertura',
          pourquoi:
            'Sacar la dama demasiado pronto, mover dos veces la misma pieza, empujar los peones de los lados, olvidar el enroque. Cada costumbre cuesta un tiempo por partida.',
        },
      },
    },
    'un-plan': {
      nom: 'Jugar con un plan',
      promesse:
        'Ves la táctica de los dos lados. El problema es otro: cuando no hay nada que capturar no sabes qué hacer, y esperas a que el rival se equivoque.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Las columnas abiertas',
          pourquoi:
            'La primera pregunta de un medio juego tranquilo: ¿adónde van mis torres? La respuesta es casi siempre la misma y se lee en la estructura de peones.',
        },
        'l-avant-poste': {
          titre: 'El puesto avanzado',
          pourquoi:
            'Un caballo en una casilla que ningún peón puede atacar vale más que una torre mal colocada. Es la primera idea posicional que de verdad cambia partidas.',
        },
        'les-enjeux-de': {
          titre: 'Lo que busca tu apertura',
          pourquoi:
            'Diez jugadas de teoría no sirven si en la undécima no sabes qué buscas. El plan cabe en tres frases por apertura.',
        },
        'eliminer-le-defenseur': {
          titre: 'Eliminar al defensor',
          pourquoi:
            'La táctica al servicio de un plan: quitas la pieza que lo sostiene todo y la posición se derrumba sola.',
        },
        'la-securite-du': {
          titre: 'La seguridad de los dos reyes',
          pourquoi:
            'Saber cuándo atacar al rey rival y cuándo el que corre peligro es el tuyo. Los ataques prematuros cuestan más que los no lanzados.',
        },
      },
    },
    technique: {
      nom: 'Convertir y resistir',
      promesse:
        'Juegas con planes y ya no te sorprenden. Falta técnica: posiciones ganadas que acaban en tablas y finales jugados por instinto.',
      leviers: {
        'l-opposition': {
          titre: 'La oposición',
          pourquoi:
            'La idea sin la cual ningún final de peones se gana ni se sostiene. Se aprende en una lección y sirve toda la vida.',
        },
        'la-regle-du': {
          titre: 'La regla del cuadrado',
          pourquoi:
            'Saber de un vistazo si el rey alcanza al peón. Sustituye un cálculo de seis jugadas por una mirada, y nunca falla.',
        },
        'les-finales-objectif': {
          titre: 'Finales con objetivo anunciado',
          pourquoi:
            '3568 posiciones clasificadas, con el objetivo dado (ganar o sostener las tablas) y un ordenador que defiende lo mejor posible. Es el entrenamiento más rentable de este nivel.',
        },
        'le-sacrifice-qui': {
          titre: 'El sacrificio que se calcula',
          pourquoi:
            'Hacia los 1600 se fallan menos sacrificios de los que se juegan mal. El ejercicio enseña a comprobar antes de dar.',
        },
        'le-roi-devient': {
          titre: 'El rey se convierte en pieza',
          pourquoi:
            'En el final, el rey ataca. Quien se estanca aquí lo deja escondido por reflejo y pierde tiempos en cada jugada.',
        },
      },
    },
    prophylaxie: {
      nom: 'Prevenir antes de avanzar',
      promesse:
        'Tienes la técnica y los planes. Lo que te separa aún de los 2200 es jugar contra las ideas del otro, y no perder nunca más una partida ganada.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Enfiladas y ataques de rayos X',
          pourquoi:
            'Los motivos que siguen costando caro a alto nivel, porque actúan a través de las piezas y se comprueban mal con el reloj apretando.',
        },
        'le-zugzwang': {
          titre: 'El zugzwang',
          pourquoi:
            'El único mecanismo de victoria en muchos finales: el rival está obligado a mover y toda jugada empeora su posición. Se prepara, no se encuentra.',
        },
        'relire-ses-propres': {
          titre: 'Releer tus propias partidas',
          pourquoi:
            'Aquí las lecciones generales aportan poco: lo que queda por corregir es personal y solo se lee en un sitio, tus partidas.',
        },
        'les-positions-ou': {
          titre: 'Posiciones donde todo está defendido',
          pourquoi:
            'El sacrificio posicional y el ataque a largo plazo: lo que queda cuando no hay táctica alguna. Ahí se ganan los puntos por encima de 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'No dejar nada colgado',
      consigne:
        'Antes de cada jugada, repasa tus piezas: cuáles están atacadas y por qué. No juegas hasta haber respondido.',
      aRegarder:
        'Cada vez que el comentario habla de una pieza colgada, tuya o suya, el tema está apareciendo.',
    },
    fourchettes: {
      nom: 'Las horquillas',
      consigne:
        'Busca las casillas desde las que un caballo alcanzaría dos piezas a la vez, tuyas o suyas. Las damas y los peones también las hacen.',
      aRegarder: 'Localiza parejas de piezas en casillas del mismo color, a un salto de caballo.',
    },
    clouages: {
      nom: 'Clavadas y enfiladas',
      consigne:
        'Alinea tus piezas pesadas con las suyas y evita alinear las tuyas delante de tu rey o tu dama.',
      aRegarder: 'Las diagonales y columnas donde están su rey y su dama: ahí nacen las clavadas.',
    },
    couloir: {
      nom: 'La última fila',
      consigne:
        'Vigila las dos últimas filas: la suya para entrar, la tuya para no quedar encerrado. Una casilla de aire para tu rey, pronto.',
      aRegarder: 'Tras cada cambio de piezas pesadas, pregúntate quién controla la octava fila.',
    },
    developpement: {
      nom: 'Sacar todas las piezas',
      consigne:
        'Un peón al centro y luego una pieza nueva en cada jugada hasta que todo esté fuera y el rey a salvo. Ninguna pieza dos veces.',
      aRegarder:
        'Cuenta tus piezas desarrolladas en la jugada diez. Ocho es excelente; cuatro, y este será también el tema de la próxima sesión.',
    },
    colonnes: {
      nom: 'Las columnas abiertas',
      consigne:
        'Encuentra la columna sin peones y pon una torre. Luego la segunda detrás de la primera, y entra en la séptima fila.',
      aRegarder:
        'La estructura de peones: la columna abierta ya está dibujada en ella, no hay nada que calcular.',
    },
    'avant-poste': {
      nom: 'El puesto avanzado',
      consigne:
        'Busca una casilla avanzada que ningún peón suyo pueda atacar e instala un caballo. Se quedará hasta el final.',
      aRegarder:
        'Las casillas delante de sus peones retrasados y las que su estructura ha abandonado para siempre.',
    },
    'roi-expose': {
      nom: 'Atacar al rey',
      consigne:
        'Antes de lanzar el ataque, cuenta atacantes y defensores. Tres contra dos basta; dos contra tres no funciona nunca.',
      aRegarder:
        'Su refugio de peones: en cuanto se abre una casilla delante de su rey, el tema está ahí.',
    },
    'pion-passe': {
      nom: 'El peón pasado',
      consigne:
        'Crea un peón pasado donde tienes mayoría, avánzalo y pon tu torre detrás. Bloquea el suyo con un caballo.',
      aRegarder:
        'En cuanto se van las damas, cuenta los peones de cada ala: la mayoría dice en qué lado jugar.',
    },
    'deux-faiblesses': {
      nom: 'El principio de las dos debilidades',
      consigne:
        'Fija una primera debilidad y abre un segundo frente en el otro extremo. Su defensa no puede cubrir las dos.',
      aRegarder:
        'Los peones aislados, doblados y retrasados de ambos bandos: esas son las debilidades que se fijan.',
    },
  },

  positions: {
    roque: {
      legende:
        'Enroque corto de las blancas: el rey va de e1 a g1, y la torre de h1 salta por encima y cae en f1. Una jugada, dos piezas.',
    },
    'prise-en-passant': {
      legende:
        'El peón negro acaba de avanzar dos casillas para escabullirse junto al peón blanco. El peón blanco lo toma igualmente: cae en la casilla saltada, como si solo hubiera avanzado una.',
    },
    promotion: {
      legende:
        'El peón llega a la última fila y cambia. Casi siempre a dama, pero la elección es libre, y el caballo es a veces la única jugada que gana.',
    },
    'echec-et-mat': {
      legende:
        'El mate del pasillo: el rey negro está encerrado por sus propios peones, la torre llega a la octava fila, y no hay huida, ni bloqueo, ni captura.',
    },
    pat: {
      legende:
        'Las negras tienen que mover y no tienen ninguna jugada legal, pero su rey no está en jaque. La partida es tablas: la propia dama blanca se ha robado la victoria.',
    },
    'pion-passe': {
      legende:
        'Ningún peón negro puede detenerlo ya: ni delante, ni en las columnas vecinas. Su camino a la coronación está libre, y eso es lo que lo hace valioso en el final.',
    },
    'pions-doubles': {
      legende:
        'Dos peones en la misma columna: el de atrás nunca protegerá al de delante, y avanzan uno detrás del otro. El precio habitual de una captura hacia el centro.',
    },
    'pion-isole': {
      legende:
        'Ningún peón propio en las columnas vecinas: nadie podrá defenderlo nunca. Tendrá que hacerlo una pieza, y una pieza ocupada en defender no hace otra cosa.',
    },
    'mauvais-fou': {
      legende:
        'El alfil juega por las casillas claras, y sus propios peones ocupan las casillas claras que tiene delante. Mira a través de sus propios barrotes: medio tablero le está cerrado por los suyos.',
    },
    zugzwang: {
      legende:
        'Las negras no están perdidas por la posición, sino por la obligación de mover: cualquier jugada de rey deja pasar al peón blanco. Poder pasar las salvaría.',
    },
    'paire-de-fous': {
      legende:
        'Un alfil en las casillas claras, otro en las oscuras: entre los dos, no se escapa ninguna casilla. Por eso valen más que un alfil y un caballo en una posición abierta.',
    },
    fork: {
      legende:
        'Una pieza, dos objetivos a la vez: el caballo da jaque al rey y ataca la torre. El rey tiene que responder, y la torre cae en la jugada siguiente.',
    },
    pin: {
      legende:
        'El caballo ya no puede moverse: expondría a su propio rey. Se queda ahí, sin defensa, y puedes atacarlo con calma.',
    },
    skewer: {
      legende:
        'La clavada al revés: la pieza valiosa está delante, tiene que salir del jaque, y lo que tapaba detrás se toma.',
    },
    discoveredAttack: {
      legende:
        'El caballo se aparta y destapa la torre, que da jaque. De paso ataca a la dama: hay que responder al jaque, y nadie puede salvar a la dama.',
    },
    doubleCheck: {
      legende:
        'Dos piezas dan jaque a la vez. Ninguna captura ni bloqueo responde a las dos: el rey tiene que moverse, cueste lo que cueste.',
    },
    smotheredMate: {
      legende:
        'El rey está encerrado por sus propias piezas, y el caballo, el único que salta, viene a darle mate en su rincón. Nada puede tomar al caballo.',
    },
    backRankMate: {
      legende:
        'Los tres peones no se han movido nunca y el rey no tiene ventana: la torre llega a la fila y la partida se acaba. Es el mate más común entre principiantes.',
    },
    mateIn1: {
      legende:
        'Una jugada, y se acabó. Buscar mates en uno es el ejercicio que más rápido enseña a ver las casillas que le faltan al rey rival.',
    },
    removingTheDefender: {
      legende:
        'La torre negra defendía la última fila: la cambias, el caballo retoma lejos de la casilla que importaba, y entra la segunda torre. No se ataca el objetivo, sino lo que lo guarda.',
    },
    hangingPiece: {
      legende:
        'El caballo está atacado por el alfil y nadie lo defiende: se toma gratis. Es el primer motivo que hay que buscar, en cada jugada, en los dos bandos.',
    },
    xRayAttack: {
      legende:
        'Las dos torres se miran por la columna: lo que se ponga entre ellas será atacado desde los dos lados, y el ataque «atraviesa» la pieza.',
    },
    underPromotion: {
      legende:
        'Coronar un caballo en vez de una dama: aquí solo el caballo da jaque. Es raro, pero para estos casos la regla deja la elección.',
    },
    opposition: {
      legende:
        'Los reyes se miran, a una casilla de distancia, y mueven las negras: tienen que apartarse, y el rey blanco avanzará. La oposición es de quien no tiene que mover.',
    },
    fianchetto: {
      legende:
        'El alfil se instala en la gran diagonal, detrás de su peón avanzado una casilla. Ahí domina la línea más larga del tablero y acompaña al rey enrocado.',
    },
    outpost: {
      legende:
        'Un caballo en campo rival, protegido por un peón, y que ningún peón puede echar. Ahí vale mucho más que una torre mal colocada.',
    },
    openFile: {
      legende:
        'Ya no queda ningún peón en la columna: la torre ve de punta a punta. Ese es el sitio de las torres, y a menudo la entrada al campo rival.',
    },
    seventhRank: {
      legende:
        'La torre se instala en la fila de los peones rivales: los ataca a todos a la vez y encierra al rey en su última fila. Una torre en séptima suele valer un peón.',
    },
    protectedPassedPawn: {
      legende:
        'Un peón pasado defendido por otro peón: el rey rival no puede ni tomarlo ni dejarlo. Es la ventaja más decisiva de los finales de peones.',
    },
    rookBehindPasser: {
      legende:
        'La torre empuja su peón desde atrás: gana alcance a medida que el peón avanza, mientras la torre rival lo pierde. La regla de Tarrasch, y se cumple.',
    },
    backwardPawn: {
      legende:
        'El peón de c3 se ha quedado detrás de sus vecinos y no puede avanzar sin perderse: ningún peón propio lo defenderá nunca. La casilla de delante es un puesto avanzado regalado.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Jaque mate',
      texte:
        'El rey está atacado y ninguna jugada legal lo remedia: no puede huir, ni capturar al atacante, ni interponer nada. La partida se detiene en el acto.',
      terme: 'Jaque mate',
    },
    stalemate: {
      titre: 'Ahogado',
      texte:
        'El bando que mueve no tiene **ninguna jugada legal**, pero su rey no está en jaque: la partida es tablas, sea cual sea la diferencia de material. En tus estadísticas es la línea que hay que vigilar: un ahogado es casi siempre una victoria que se escapa al final por no dejarle una casilla al rey rival.',
      terme: 'Ahogado',
    },
    resigned: {
      titre: 'Abandono',
      texte:
        'Un jugador dio la partida por perdida y la detuvo antes del mate. Es el final más común entre jugadores con experiencia: en una posición sin esperanza, jugar las veinte jugadas que faltan no enseña nada a nadie. **Abandonar demasiado pronto, en cambio, es una costumbre cara**: muchas posiciones «perdidas» todavía se salvan contra un rival de tu nivel.',
    },
    timeout: {
      titre: 'Tiempo agotado',
      texte:
        'Ha caído la bandera. La partida está perdida incluso con una dama entera de más, salvo que al rival no le quede con qué dar mate, y entonces es tablas. **Muchas derrotas por tiempo en la misma columna indican un ritmo demasiado corto para tu forma de jugar**, no falta de rapidez: el tiempo no se gana jugando más deprisa, sino dudando menos.',
      terme: 'Ritmo de juego',
    },
    draw: {
      titre: 'Tablas',
      texte:
        'Nadie gana: acuerdo entre los jugadores, la misma posición repetida tres veces, cincuenta jugadas sin captura ni movimiento de peón, o material insuficiente para dar mate. Cada bando se lleva medio punto.',
      terme: 'Tablas por repetición',
    },
    abandoned: {
      titre: 'El rival se fue',
      texte:
        'Un jugador dejó la partida sin terminarla y se agotó el tiempo de espera. El resultado depende de la posición y de las reglas del juego: **así que no siempre es una victoria**, y por eso esta línea cuenta aparte sus partidas y sus victorias.',
    },
    aborted: {
      titre: 'Anulada',
      texte:
        'La partida se detuvo antes de empezar de verdad: muy pocas jugadas para que cuente. No afecta ni a la clasificación ni al marcador, y solo aparece como constancia.',
    },
    ultraBullet: {
      titre: 'Ultrabala',
      texte:
        'Menos de 30 segundos para toda la partida. Es un juego de destreza más que de ajedrez: se juega por patrones reconocidos y con la mano, nunca calculando.',
      terme: 'Ritmo de juego',
    },
    bullet: {
      titre: 'Bala',
      texte:
        'Menos de 3 minutos por jugador. Ya no se calcula, se reconoce: es el ritmo que mejor recompensa el trabajo con puzles, y el peor para aprender una apertura.',
      terme: 'Ritmo de juego',
    },
    blitz: {
      titre: 'Relámpago',
      texte:
        'De 3 a 10 minutos por jugador. Da para un plan, no para comprobarlo. Es el ritmo más jugado en línea, y donde hay más distancia entre lo que sabes y lo que juegas.',
      terme: 'Ritmo de juego',
    },
    rapid: {
      titre: 'Rápida',
      texte:
        'De 10 a 60 minutos por jugador. El primer ritmo en que da tiempo a calcular una línea hasta el final. **Es en el que más rápido se mejora**: una partida contiene más decisiones pensadas que diez de bala.',
      terme: 'Ritmo de juego',
    },
    classical: {
      titre: 'Clásica',
      texte:
        'Más de una hora por jugador. El ritmo de los torneos de tablero: se juegan pocas partidas, pero cada una se analiza después línea por línea.',
      terme: 'Ritmo de juego',
    },
    correspondence: {
      titre: 'Por correspondencia',
      texte:
        'De uno a catorce días por jugada. Juegas entre otras cosas, y puedes mover las piezas para mirar: es el formato que mejor enseña los finales.',
      terme: 'Ritmo de juego',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Sobrio y actual.',
    },
    'pieces-rhos': {
      note: 'Colores planos, dominio público.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: '¿Qué ha cambiado su última jugada?',
      comment:
        'Una casilla libre, una línea abierta, una pieza que ahora ataca lo que antes no atacaba. Una jugada siempre hace algo, incluso una mala.',
    },
    'qu-est-ce-qu': {
      question: '¿Qué está atacando?',
      comment:
        'Repasa tus piezas: cuáles están atacadas, cuáles defendidas y por qué. Una pieza atacada dos veces y defendida una está perdida.',
    },
    'qu-est-ce-que-mon': {
      question: '¿Qué deja colgando mi jugada?',
      comment:
        'La pieza que mueves ya no defiende lo que defendía, y la casilla donde la pones puede estar atacada. Es el error que más puntos cuesta por debajo de 1200.',
    },
    's-il-joue-le': {
      question: 'Si hace la jugada más molesta, ¿aguanta?',
      comment:
        'Una sola jugada que examinar: la más agresiva que tenga. Un jaque, una captura, una amenaza de mate. Si aguanta esa, aguanta.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Ocupa el centro con un peón.',
      pourquoi:
        'Un peón en el centro gana espacio, abre líneas para tus piezas y les da el doble de casillas que uno en el borde del tablero.',
      sauf: 'Las aperturas que lo controlan a distancia (India de Rey, Siciliana) renuncian a él a propósito para golpearlo después.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Saca los caballos antes que los alfiles.',
      pourquoi:
        'Un caballo solo tiene una buena casilla en la mayoría de las aperturas; un alfil tiene tres o cuatro. Se juega primero lo que se sabe, y se deja la elección para después.',
      sauf: 'Los sistemas en que el alfil sale primero están hechos justo para eso: Londres, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'No muevas dos veces la misma pieza sin motivo.',
      pourquoi:
        'Cada jugada perdida es una jugada regalada. Desarrollar ocho piezas en ocho jugadas es llegar al medio juego con un ejército completo.',
      sauf: 'Si una jugada rival ataca esa pieza y retirarla es el mal menor, retírala.',
    },
    'roque-tot-et-du': {
      regle: 'Enroca pronto, y en el lado correcto.',
      pourquoi:
        'Un rey en el centro es el blanco de cada línea que se abre. El enroque pone al rey a salvo y a la torre a trabajar en una sola jugada.',
      sauf: 'Cuando el rival ya ha enrocado en el lado opuesto y la carrera de peones está en marcha, el rey puede quedarse en el centro para no ofrecer un blanco.',
    },
    'ne-sors-pas-la': {
      regle: 'No saques la dama demasiado pronto.',
      pourquoi:
        'Vale nueve puntos: todo lo que la ataca gana un tiempo. Una dama que sale en la jugada tres pasa las diez siguientes huyendo.',
      sauf: 'Algunas aperturas la sacan enseguida y lo asumen: la Escandinava, por ejemplo, donde se instala en a5 con un plan.',
    },
    'ne-pousse-pas-les': {
      regle: 'No empujes los peones de flanco antes de desarrollarte.',
      pourquoi: 'Un peón que avanza no vuelve, y deja detrás casillas que ya nadie defenderá.',
      sauf: 'Una ganancia clara de tiempo o de espacio (h3 para impedir una clavada, a4 para frenar la expansión rival) vale la jugada.',
    },
    'connecte-tes-tours': {
      regle: 'Conecta tus torres.',
      pourquoi:
        'Cuando ya no queda nada entre ellas, el desarrollo ha terminado: es la señal de que puedes empezar a jugar para ganar.',
      sauf: 'Nada, o casi. Es el principio más fiable de la lista.',
    },
    'ne-cherche-pas-le': {
      regle: 'No busques el mate en cuatro.',
      pourquoi:
        'El mate del pastor y sus primos pierden contra cualquiera que los conozca, y te dejas tres tiempos de desarrollo.',
      sauf: 'Hay que conocerlos para pararlos: para eso está el capítulo «Los mates de apertura».',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Mejora tu peor pieza.',
      pourquoi:
        'Cuando no se te ocurre ningún plan, la pregunta «¿cuál de mis piezas trabaja menos?» da uno siempre.',
      sauf: 'Si hay una táctica disponible, va primero: un plan no compensa una pieza ganada que se queda en la mesa.',
    },
    'les-tours-vont-sur': {
      regle: 'Las torres van a las columnas abiertas.',
      pourquoi:
        'Una torre solo vale sus cinco puntos si ve lejos. En una columna cerrada, mira a su propio peón.',
      sauf: 'Una columna semiabierta donde el rival tiene un peón débil vale más que una columna abierta que no lleva a ninguna parte.',
    },
    'attaque-du-cote-ou': {
      regle: 'Ataca en el lado donde tienes más espacio.',
      pourquoi:
        'El espacio se cuenta en peones avanzados. Atacar donde estás sin sitio es atacar con dos piezas contra cuatro.',
      sauf: 'Un rey rival expuesto justifica atacar en cualquier parte, incluso uno contra tres.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Antes de atacar en un flanco, asegura el centro.',
      pourquoi:
        'Un ataque de flanco se refuta con una jugada en el centro: las líneas se abren donde está tu rey, y el ataque ya no llega a tiempo.',
      sauf: 'Con enroques opuestos, la carrera está en marcha y contar tiempos sustituye al principio.',
    },
    'n-echange-pas-sans': {
      regle: 'No cambies piezas sin saber qué te deja el cambio.',
      pourquoi:
        'Todo cambio simplifica, y simplificar favorece a quien tiene más material. Si es el otro bando, lo pagas tú.',
      sauf: 'Cambiar para librarte de la pieza que ataca a tu rey casi siempre es bueno, incluso estando peor.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Dos debilidades valen más que una.',
      pourquoi:
        'Una posición casi nunca cae por un solo punto débil: creas otro en la otra punta, y la defensa ya no puede cubrir los dos.',
      sauf: 'Si la primera debilidad basta para ganar material ahora mismo, no busques la segunda.',
    },
    'regarde-le-coup-le': {
      regle: 'Mira la jugada más dañina antes de hacer la tuya.',
      pourquoi:
        'Es la versión corta de la lista de control. Examinar una sola jugada, la más agresiva que tiene el rival, elimina casi todos los errores graves.',
      sauf: 'Nada. Esta no admite excepción.',
    },
    'quand-tu-as-gagne': {
      regle: 'Cuando has ganado material, simplifica.',
      pourquoi:
        'Una pieza de más en un tablero vacío decide la partida; la misma pieza en una posición complicada se pierde en una jugada.',
      sauf: 'No simplifiques hacia un final que es tablas por naturaleza: alfil del color equivocado, peón de torre aislado.',
    },
    'active-ton-roi': {
      regle: 'Activa tu rey.',
      pourquoi:
        'Sin damas, el rey se convierte en una pieza fuerte y libre. Quien lo deja atrás juega con una pieza menos.',
      sauf: 'Mientras queden las damas o dos torres por bando, el rey es un blanco.',
    },
    'la-tour-se-place': {
      regle: 'La torre va detrás del peón pasado.',
      pourquoi:
        'Detrás, la torre gana espacio a medida que el peón avanza, sea tuyo o del rival. Delante, la van empujando.',
      sauf: 'En la séptima fila, una torre que come peones suele hacerlo mejor que la regla.',
    },
    'cree-un-pion-passe': {
      regle: 'Crea un peón pasado en el lado donde tienes mayoría.',
      pourquoi:
        'Dos peones contra uno producen un peón pasado a la fuerza. Es el plan más mecánico de todos los finales.',
      sauf: 'Si tu mayoría está en el lado del rey rival, solo producirá un peón pasado que él detiene en el acto.',
    },
    'prends-l-opposition': {
      regle: 'Toma la oposición.',
      pourquoi:
        'En los finales de rey y peones, gana quien obliga al otro a ceder el paso. La oposición permite saberlo de antemano.',
      sauf: 'Las posiciones con varios peones se deciden primero contando tiempos; la oposición solo resuelve los casos simples.',
    },
    'compte-avant-de-courir': {
      regle: 'Cuenta antes de correr.',
      pourquoi:
        'La regla del cuadrado, o dos columnas de cálculo: en cinco segundos sabes si el rey alcanza al peón. Es más fiable que cualquier intuición.',
      sauf: 'Los peones que se estorban rompen el cuadrado: entonces hay que calcular de verdad.',
    },
    'ne-te-precipite-pas': {
      regle: 'No te precipites.',
      pourquoi:
        'Un final ganado se gana mejorando la posición jugada tras jugada. La prisa es la primera causa de tablas en posiciones ganadas.',
      sauf: 'Existe la regla de las cincuenta jugadas: si nada se mueve, habrá que acabar empujando un peón.',
    },
    'cherche-le-pat-quand': {
      regle: 'Busca el ahogado cuando vas perdiendo.',
      pourquoi:
        'Es el salvavidas de quien va por detrás, y funciona mejor cuanto más cree el otro que ya ha ganado.',
      sauf: 'No juegues al ahogado a costa de una posición que aún se sostiene: no se cambian unas tablas probables por unas milagrosas.',
    },
    'echange-les-pieces-pas': {
      regle: 'Cambia piezas, no peones.',
      pourquoi:
        'Con un peón de más, cada pieza cambiada te acerca a la victoria; cada peón cambiado te aleja de ella.',
      sauf: 'Exactamente al revés cuando tienes un peón menos: cambia peones y conserva las piezas.',
    },
    'un-cavalier-veut-un': {
      regle: 'Un caballo quiere un puesto avanzado.',
      pourquoi:
        'Una casilla avanzada que ningún peón puede atacar, defendida por uno tuyo: el caballo que se instala ahí ya no se irá.',
      sauf: 'Un puesto avanzado que no mira nada importante es solo una casilla bonita.',
    },
    'un-fou-veut-des': {
      regle: 'Un alfil quiere diagonales abiertas.',
      pourquoi:
        'No cuesta nada colocarlo y cuesta todo desbloquearlo: se mueven los peones, no el alfil.',
      sauf: 'Un alfil puede quedarse detrás de sus peones para sostenerlos, hasta que la posición se abra.',
    },
    'la-paire-de-fous': {
      regle: 'A la pareja de alfiles le gustan las posiciones abiertas.',
      pourquoi:
        'Juntos cubren los dos colores de casilla: la ventaja vale más o menos medio peón, y cuanto más abierta la posición, más cuenta.',
      sauf: 'En una posición bloqueada, un buen caballo vale más que dos alfiles que no ven nada.',
    },
    'ne-cree-pas-de': {
      regle: 'No crees una debilidad de peones sin compensación.',
      pourquoi:
        'Un peón aislado, doblado o retrasado es un blanco permanente: ya no se mueve, y hay que vigilarlo.',
      sauf: 'El peón aislado da espacio y casillas en el medio juego. Es un defecto de final que se paga con actividad.',
    },
    'les-cases-faibles-se': {
      regle: 'Las casillas débiles se toman, no se lamentan.',
      pourquoi:
        'Una casilla que ningún peón rival defiende ya se ocupa con una pieza, no se contempla.',
      sauf: 'Ocupar una casilla débil con tu única pieza activa puede volver pasiva a esa pieza.',
    },
    'empeche-avant-de-faire': {
      regle: 'Impide antes de hacer.',
      pourquoi:
        'La profilaxis: ver lo que quiere hacer el rival y volverlo imposible. Es la habilidad que separa 1900 de 2200.',
      sauf: 'Si impides demasiado, no haces nada. También necesitas un plan propio.',
    },
    'le-pion-passe-protege': {
      regle: 'El peón pasado protegido es una ventaja duradera.',
      pourquoi:
        'No se puede tomar, hay que vigilarlo, y ata a una pieza rival para el resto de la partida.',
      sauf: 'No gana nada por sí solo: hace falta una segunda debilidad en otra parte.',
    },
    'une-colonne-se-prend': {
      regle: 'Una columna se toma con dos torres.',
      pourquoi:
        'La primera torre ocupa, la segunda dobla. Así se convierte una columna abierta en una entrada por la séptima.',
      sauf: 'Si el rival controla la casilla de entrada, doblar no consigue nada hasta que se la disputes.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Los peones no vuelven atrás.',
      pourquoi:
        'Cada avance es definitivo. Por eso una estructura de peones cuenta el resto de la partida mejor que la posición de las piezas.',
      sauf: 'Nada. Es una regla del juego, no un principio.',
    },
    'bloque-le-pion-passe': {
      regle: 'Bloquea el peón pasado rival, a ser posible con un caballo.',
      pourquoi:
        'Un peón bloqueado ya no corona, y el caballo que lo bloquea conserva toda su actividad, al contrario que una torre.',
      sauf: 'Si puedes ganarlo en vez de bloquearlo, gánalo.',
    },
    'un-roi-expose-change': {
      regle: 'Un rey expuesto cambia todos los cálculos.',
      pourquoi:
        'Contra un rey sin refugio, el material cuenta menos que el número de piezas que lo miran. Es la única situación en que se sacrifica por instinto.',
      sauf: 'Un rey expuesto pero bien defendido aguanta muy bien: cuenta atacantes y defensores antes de entregar nada.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Los enroques opuestos piden peones, no piezas.',
      pourquoi:
        'Cuando cada bando ataca en su flanco, los peones llegan sin debilitar al propio rey. Gana el más rápido.',
      sauf: 'Si el ataque rival es más rápido que el tuyo, hay que defender, y ese cálculo se hace jugada a jugada.',
    },
    'echange-le-fou-qui': {
      regle: 'Cambia el alfil que defiende el color de casillas que atacas.',
      pourquoi:
        'Quitar al defensor de las casillas negras alrededor del rey vuelve útiles de golpe todas tus piezas de casillas negras.',
      sauf: 'No a costa de dos tiempos si el ataque es una carrera.',
    },
    'quand-tu-ne-sais': {
      regle: 'Cuando no sepas qué hacer, mira los peones.',
      pourquoi:
        'La estructura dice dónde atacar, de qué lado está el espacio y qué final te espera. Responde cuando nada más lo hace.',
      sauf: 'Nada: es el principio de reserva, y está ahí justo para cuando los demás callan.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Apertura Italiana',
      alias: 'italiana, apertura italiana, giuoco piano',
      idee: 'El desarrollo más directo que existe: peón en el centro, caballo, alfil, y el alfil mira a f7, la casilla más débil mientras el rey negro no haya enrocado.',
      structure:
        'Peones e4 contra e5, un centro simétrico que sigue cerrado hasta que alguien juega d4 o d5. Todo se decide en el momento en que ese centro se abre.',
      planBlancs:
        'Enrocar, luego c3 y d4 para construir un gran centro de peones. Si no se puede, la versión lenta: d3, Cbd2, Cf1-g3 y un ataque de peones en el flanco de rey.',
      planNoirs:
        'Lo mismo en espejo, c6 y d5, o bien ...Cf6 hacia la Defensa de los Dos Caballos, más aguda.',
      piege:
        'No juegues nunca Dh5 esperando el mate del pastor: las negras se defienden desarrollándose, y tú gastas tres jugadas en devolver la dama a casa.',
    },
    espagnole: {
      nom: 'Apertura Española',
      alias: 'española, apertura española, ruy lópez',
      idee: 'Atacar al defensor y no al peón: el alfil en b5 no toma e5, neutraliza al caballo que lo guarda.',
      structure:
        'Centro e4 contra e5, a menudo cerrado de nuevo por d3 y c3 del lado blanco. Estas partidas duran mucho tiempo sin un solo cambio de peones.',
      planBlancs:
        'c3, d3, Cbd2, y luego la maniobra del caballo hacia f1 y g3 o e3. Se recoloca despacio y después se ataca en el flanco de rey.',
      planNoirs:
        'a6 para echar al alfil, luego d6, Ae7, 0-0, y el avance ...b5 que gana espacio en el flanco de dama.',
      piege:
        'El Arca de Noé: tras a6, b5 y c4, los peones negros encierran al alfil blanco en b3 y lo ganan limpiamente.',
    },
    'deux-cavaliers': {
      nom: 'Defensa de los Dos Caballos',
      alias: 'defensa de los dos caballos, dos caballos, fegatello',
      idee: 'Las negras ignoran la amenaza contra f7 y se desarrollan. Es una apuesta por el cálculo: la posición se vuelve aguda al instante.',
      structure:
        'Un centro abierto en cuanto llega d4 o d5. En las diez primeras jugadas, los peones cuentan menos que el tiempo.',
      planBlancs:
        'Cg5 para golpear f7 enseguida, o el tranquilo d4. Lo primero lleva al Fegatello, lo segundo a una partida normal.',
      planNoirs: 'Tras Cg5, la respuesta es d5, y sobre todo no retomar en d5 con el caballo.',
      piege:
        'El Fegatello: 4.Cg5 d5 5.exd5 Cxd5 pierde por 6.Cxf7 Rxf7 7.Df3+. La jugada correcta es 5…Ca5, que echa al alfil y lo conserva todo.',
    },
    ecossaise: {
      nom: 'Apertura Escocesa',
      alias: 'escocesa, apertura escocesa',
      idee: 'Abrir el centro en la jugada tres, antes de que las negras terminen de instalarse. Nada que memorizar: las piezas salen a casillas evidentes.',
      structure:
        'El centro se abre enseguida. Los peones blancos y negros se cambian en d4 y quedan dos bandos con piezas libres.',
      planBlancs:
        'Retomar en d4 con el caballo, luego desarrollarse rápido y ocupar las columnas abiertas. Las posiciones son sencillas y las trampas, raras.',
      planNoirs: '...Ac5 o ...Cf6 para atacar el caballo de d4 y lograr el mismo desarrollo libre.',
      piege:
        'Tras 4…Ac5, no juegues Cxc6 por reflejo: las negras retoman con dxc6 y su alfil de c5 se vuelve muy fuerte en la diagonal.',
    },
    'gambit-roi': {
      nom: 'Gambito de Rey',
      alias: 'gambito de rey',
      idee: 'Entregar un peón para tomar todo el centro y abrir la columna f hacia el rey negro. La más romántica de las aperturas y la más arriesgada.',
      structure:
        'Columna f abierta para las blancas, un peón de más para las negras, y la diagonal e1-h4 peligrosamente desnuda.',
      planBlancs:
        'Cf3, d4, Ac4 y atacar por la columna f antes de que las negras consoliden su peón de más.',
      planNoirs:
        'Devolver el peón en el momento justo y apuntar al rey blanco: la casilla g3 y la diagonal hacia e1 son los puntos débiles.',
      piege:
        'Tras 2.f4 exf4, no juegues 3.Cf3 g5 4.h4 sin saber adónde va tu torre: la columna h se abre en los dos sentidos.',
    },
    petroff: {
      nom: 'Defensa Petrov',
      alias: 'petrov, defensa petrov, defensa rusa',
      idee: 'Responder a un ataque con un ataque simétrico. La apertura más sólida contra 1.e4, y la que lleva a más tablas.',
      structure:
        'A menudo un cambio de peones centrales y una posición casi simétrica, donde la menor ventaja se juega en una sola columna.',
      planBlancs:
        'Cxe5 y luego d4, o el tranquilo Cc3. La ventaja es mínima y lleva mucho tiempo trabajarla.',
      planNoirs:
        'Tras 3.Cxe5, jugar d6 para echar al caballo antes de tomar en e4. Nunca 3…Cxe4 enseguida.',
      piege:
        '3.Cxe5 Cxe4 pierde material por 4.De2: el caballo negro está atacado y la columna e se vuelve contra él.',
    },
    philidor: {
      nom: 'Defensa Philidor',
      alias: 'philidor, defensa philidor',
      idee: 'Sostener e5 con un peón y no con una pieza. Sólida, y pasiva a propósito: más adelante hará falta un plan activo.',
      structure:
        'Peones negros en e5 y d6 que encierran al alfil de f8. Las blancas tienen más espacio sin dar nada a cambio.',
      planBlancs:
        'd4 para abrir, Cc3, Ac4, y aprovechar el espacio mientras las negras resuelven su alfil.',
      planNoirs:
        'Cf6, Ae7, 0-0, y luego buscar ...c6 y ...d5 para liberarse. Sin ese avance, la posición sigue apretada.',
      piege:
        'El mate de Légal: tras 3…d6 4.Ac4 Ag4 5.h3 Ah5, tomar el caballo de f3 regala mate en tres. No claves un caballo que no puedes retener.',
    },
    sicilienne: {
      nom: 'Defensa Siciliana',
      alias: 'siciliana, defensa siciliana',
      idee: 'Rechazar la simetría desde la primera jugada. Las negras cambian un peón de flanco por uno central y consiguen la columna c.',
      structure:
        'Tras el cambio en d4, las blancas tienen un peón en e4 y la columna d; las negras, la columna c abierta y mayoría en el centro.',
      planBlancs:
        'Ataque en el flanco de rey: f4, g4, y a menudo enroque largo para lanzar los peones. La carrera es el tema de la apertura.',
      planNoirs:
        'La columna c hacia el rey blanco, el avance ...b5, y un caballo en c4 o d4. Cuenta los tiempos antes de defender.',
      piege:
        'No tomes el peón de b2 con la dama sin contar: suele quedar atrapada, y las blancas ganan el ataque por un peón.',
    },
    najdorf: {
      nom: 'Siciliana Najdorf',
      alias: 'najdorf',
      idee: 'La jugada a6 antes que nada: quita la casilla b5 a las piezas blancas y prepara ...b5 y ...e5 sin concesiones.',
      structure:
        'Un centro abierto, peones negros en d6 y e6 o e5, y un agujero permanente en d5 al que apuntan las blancas.',
      planBlancs:
        'Ae3, f3, Dd2, enroque largo, y luego g4 y h4. O el clásico Ag5, que ataca de inmediato.',
      planNoirs:
        '...e5 o ...e6, ...b5, y el contraataque por la columna c. La casilla d5 se defiende con piezas, no con peones.',
      piege:
        'El Ataque Inglés llega rápido: si dejas llegar g4 y h4 sin hacer nada, tu rey enrocado cae en diez jugadas.',
    },
    francaise: {
      nom: 'Defensa Francesa',
      alias: 'francesa, defensa francesa',
      idee: 'Preparar ...d5 para golpear e4 en la jugada siguiente, aceptando un defecto conocido: el alfil de c8 queda encerrado mucho tiempo.',
      structure:
        'Una cadena de peones e6-d5 contra e4-d4, a menudo bloqueada tras e5. Las blancas tienen espacio en el flanco de rey; las negras, la columna c y la base d4 que atacar.',
      planBlancs: 'e5 para cerrar, y luego atacar al rey: f4, Cf3, y las piezas hacia h5 y g5.',
      planNoirs:
        'Golpear la base de la cadena con ...c5, y encontrar una casilla para el alfil de c8: b7 tras ...b6, o a6.',
      piege:
        'Tras 2.d4 d5 3.Cc3 Cf6 4.e5, no dejes tu caballo de f6 sin casilla: acaba en d7 y el juego negro se ahoga.',
    },
    'caro-kann': {
      nom: 'Defensa Caro-Kann',
      alias: 'caro-kann, caro kann, defensa caro-kann',
      idee: 'La Francesa sin su defecto: se prepara ...d5 con el peón c6 en vez de e6, y el alfil de c8 conserva su diagonal.',
      structure:
        'A menudo un peón negro de d5 cambiado por e4, una estructura sana y sin debilidades. Los finales son buenos para las negras.',
      planBlancs:
        'El Avance es e5 y el empuje c4; el Cambio es exd5 y una batalla por el espacio. En ambos casos, juega rápido para que las negras no se consoliden.',
      planNoirs:
        'Sacar el alfil de c8 a f5 o g4 antes de jugar e6, desarrollarse con limpieza y apuntar al final.',
      piege:
        'Tras 2.d4 d5 3.exd5 cxd5 4.Ad3, no respondas Ag4: f3 echa al alfil y pierdes el tiempo que acababas de ganar.',
    },
    scandinave: {
      nom: 'Defensa Escandinava',
      alias: 'escandinava, defensa escandinava',
      idee: 'Cambiar el peón central de inmediato, a costa de una salida temprana de la dama que se acepta. La defensa más fácil de aprender contra 1.e4.',
      structure:
        'Un peón blanco en d4, ningún peón negro en el centro, y una dama negra activa en a5 o d6.',
      planBlancs:
        'Cc3 para ganar un tiempo sobre la dama, luego d4, Cf3, Ac4 y el enroque: desarrollarse más rápido es toda la ventaja.',
      planNoirs:
        'La dama a a5 o d6, una casilla donde dejan de perseguirla, y luego Cf6, c6, Af5, e6 y el enroque. El plan es el mismo en cada partida.',
      piege:
        'La dama de vuelta a d8 tras 3.Cc3 regala dos tiempos. Y si la dama va a a5, cuidado con Ad2 seguido de Cd5.',
    },
    pirc: {
      nom: 'Defensa Pirc',
      alias: 'pirc, defensa pirc',
      idee: 'Dejar que las blancas tomen todo el centro, y golpearlo con ...e5 o ...c5 cuando sea demasiado grande para sostenerlo.',
      structure:
        'Un gran centro blanco en e4-d4, un alfil negro en g7 en la gran diagonal, y un rey negro sólido.',
      planBlancs:
        'f4 y el Ataque Austríaco, o el tranquilo Ae2 y 0-0. Sostener el centro es la única obligación.',
      planNoirs:
        'Ag7, 0-0, y luego ...c5 o ...e5 según lo que hayan jugado las blancas. El alfil de g7 tiene que acabar viendo d4.',
      piege:
        'Si olvidas golpear el centro, las blancas juegan e5 y tu alfil de g7 se queda mirando a su propio caballo hasta el final.',
    },
    alekhine: {
      nom: 'Defensa Alekhine',
      alias: 'alekhine, defensa alekhine',
      idee: 'Provocar e5 para que el peón blanco haga un avance que tendrá que defender, y luego hostigarlo con ...d6.',
      structure:
        'Peones blancos muy avanzados, a menudo e5 y d4 o incluso c4: mucho espacio, y otros tantos puntos que sostener.',
      planBlancs:
        'Los Cuatro Peones, e5, d4, c4 y f4, si te gusta el riesgo; si no, Cf3, Ae2 y una partida tranquila de espacio.',
      planNoirs:
        '...d6 para atacar e5, cambiar, y aprovechar las casillas que los peones blancos han dejado atrás.',
      piege:
        'Al principio echan al caballo negro tres veces seguidas: cuenta bien sus casillas de retirada antes de lanzarlo.',
    },
    'gambit-dame': {
      nom: 'Gambito de Dama',
      alias: 'gambito de dama',
      idee: 'No es un gambito de verdad: si las negras toman en c4, las blancas recuperan el peón cuando quieran con e3 o Da4.',
      structure:
        'Tensión en el centro entre c4 y d5. Todo depende de quién toma primero, y con qué.',
      planBlancs:
        'Cc3, Cf3, Ag5, e3: te desarrollas, mantienes la tensión, y el ataque de minorías en el flanco de dama llega después.',
      planNoirs:
        'Sostener d5 con e6 o c6, o tomar en c4 y devolver el centro a cambio de desarrollo.',
      piege:
        'La trampa del Elefante: tras Ag5 Cbd7, tomar Cxd5 pierde una pieza por Cxd5 Axd8 Ab4+. No tomes un peón «clavado» que no lo está.',
    },
    'gambit-dame-accepte': {
      nom: 'Gambito de Dama Aceptado',
      alias: 'gambito de dama aceptado',
      idee: 'Devolver el centro enseguida para ganar tiempo y colocar las piezas. Las negras no conservarán el peón, y no se trata de eso.',
      structure:
        'Peones blancos en e3-d4 contra un peón negro en algún punto de la columna c; las blancas tienen un centro móvil, las negras la columna c.',
      planBlancs:
        'e3 o e4, retomar en c4, y empujar d4-d5 en el momento justo. El peón aislado que resulta es un arma, no un defecto.',
      planNoirs:
        '...e6, ...c5 y ...Cc6 para atacar d4. El alfil de c8 sale antes de quedar encerrado.',
      piege:
        'No intentes conservar el peón de c4 con ...b5: las blancas juegan a4 y tu estructura del flanco de dama se derrumba.',
    },
    slave: {
      nom: 'Defensa Eslava',
      alias: 'eslava, defensa eslava',
      idee: 'Defender d5 con c6 en vez de e6: el alfil de c8 conserva su salida, y esa es toda la diferencia con el Gambito de Dama normal.',
      structure:
        'Peones muy sólidos en c6 y d5. Las negras no tienen debilidades, ni tampoco juego hasta que llega ...dxc4 o ...e6.',
      planBlancs: 'Cf3, Cc3, e3, luego Ad3 y 0-0; después se busca e4 para abrir el centro.',
      planNoirs:
        '...dxc4 seguido de ...Af5 o ...b5, o el plan lento ...e6, ...Cbd7 y ...dxc4 más tarde.',
      piege:
        'La trampa del Cambio: tras 3…c6 4.cxd5 cxd5 la posición es estrictamente simétrica y no da nada a las blancas. Haz ese cambio solo si quieres tablas.',
    },
    londres: {
      nom: 'Sistema Londres',
      alias: 'sistema londres, londres',
      idee: 'Sacar el alfil antes de jugar e3, para no encerrarlo. Un sistema: las mismas seis jugadas, jueguen lo que jueguen las negras.',
      structure:
        'Peones blancos en d4 y e3, un peón negro en d5, un centro cerrado. La partida se juega en la casilla e5 y en el flanco de rey.',
      planBlancs:
        'e3, Ad3, Cbd2, c3, y luego Ce5 y un ataque lento contra el rey negro. Nada que memorizar, todo que entender.',
      planNoirs:
        'Disputar e5 con ...Cbd7 y ...c5, o cambiar el alfil de f4 con ...Ad6. Sin ese alfil, el sistema pierde su mordiente.',
      piege:
        'No juegues Ad3 antes de que salga el alfil de c8: las negras responden Af5 y cambian tu mejor atacante.',
    },
    'nimzo-indienne': {
      nom: 'Defensa Nimzoindia',
      alias: 'nimzoindia, defensa nimzoindia, nimzo',
      idee: 'Clavar el caballo de c3 para impedir e4. Las negras cambian un alfil por un caballo y consiguen el control de las casillas claras.',
      structure:
        'A menudo peones blancos doblados en c tras ...Axc3: una debilidad contra la pareja de alfiles. Toda la partida nace de ese cambio.',
      planBlancs:
        'a3 para forzar el cambio, o Dc2 para evitarlo. Después e4 cueste lo que cueste, y la pareja de alfiles en posición abierta.',
      planNoirs:
        'Impedir e4 el mayor tiempo posible, fijar los peones doblados de c y jugar ...c5, ...d6, ...Cc6.',
      piege:
        'No regales el alfil de b4: si se va sin haber provocado a3 ni doblado los peones, las negras han perdido la pareja gratis.',
    },
    'est-indienne': {
      nom: 'Defensa India de Rey',
      alias: 'india de rey, defensa india de rey',
      idee: 'Dejar que las blancas tomen todo el centro, enrocar detrás del alfil de g7, y luego hacerlo saltar todo con ...e5.',
      structure:
        'Un gran centro blanco, una cadena de peones, y una batalla de flancos: las blancas en el de dama, las negras en el de rey.',
      planBlancs:
        'e4, Ae2, 0-0, luego d5 y el avance c5 en el flanco de dama. Sostén el centro y no te preocupes demasiado pronto por el ataque negro.',
      planNoirs:
        '...e5, luego ...f5, ...g4 y los peones contra el rey blanco. La apertura más aguda que hay contra 1.d4.',
      piege:
        'Si el centro se cierra con d5 y no has jugado ...f5, tu ataque no tiene munición: la carrera está perdida antes de empezar.',
    },
    grunfeld: {
      nom: 'Defensa Grünfeld',
      alias: 'grünfeld, grunfeld, defensa grünfeld',
      idee: 'Golpear el centro incluso antes de enrocar. Las negras ceden el centro para atacarlo con piezas: la apertura hipermoderna por excelencia.',
      structure:
        'Un gran centro de peones blancos en c3-d4-e4 contra un alfil en g7 y el peón ...c5. Todo gira en torno a la solidez de ese centro.',
      planBlancs:
        'Construir e4-d4-c3 y avanzar: si el centro aguanta, aplasta. Ae3, Cf3, Ae2, 0-0.',
      planNoirs:
        '...Ag7, ...c5, ...Cc6 y presión sobre d4. El alfil de g7 es la pieza de la que trata toda la partida.',
      piege:
        'No tomes el peón de d4 con la dama demasiado pronto: las blancas ganan dos tiempos y tu rey aún no ha enrocado.',
    },
    catalane: {
      nom: 'Apertura Catalana',
      alias: 'catalana, apertura catalana',
      idee: 'Un alfil en g2 que mira a d5 de punta a punta del tablero. Una presión lenta, sin riesgo, y muy difícil de afrontar sin un plan.',
      structure:
        'Un peón blanco en d4, un peón negro de d5 a menudo cambiado en c4, y una gran diagonal blanca abierta.',
      planBlancs:
        'Ag2, 0-0, Dc2 o Da4 para recuperar c4, y luego e4 o presión en la columna c y contra d5.',
      planNoirs:
        'Sostener c4 con ...b5 y ...Ab7, o devolver el peón y jugar ...c5 para abrir la diagonal del propio alfil.',
      piege:
        'Devolver el peón de c4 sin conseguir ...c5 a cambio deja a las negras sin ningún juego durante veinte jugadas.',
    },
    hollandaise: {
      nom: 'Defensa Holandesa',
      alias: 'holandesa, defensa holandesa',
      idee: 'Jugar por ...e5 desde la primera jugada y conseguir un ataque en el flanco de rey. El precio es conocido: la casilla e6 y la diagonal hacia el rey quedan debilitadas.',
      structure:
        'Peones negros en f5 y e6 o g6, un centro cerrado, y una columna f que sirve a los dos bandos.',
      planBlancs:
        'g3 y Ag2 para aprovechar las casillas claras, o el Gambito Staunton e4 para abrir de inmediato.',
      planNoirs:
        '...Cf6, ...e6, ...Ae7, 0-0, luego ...De8 y ...e5. El avance e5 es la razón de ser de la apertura.',
      piege:
        'Cuidado con Dh5+ y el alfil en g5 en las primeras jugadas: el agujero de e6 y la diagonal h5-e8 son el defecto de la primera jugada.',
    },
    anglaise: {
      nom: 'Apertura Inglesa',
      alias: 'inglesa, apertura inglesa',
      idee: 'Una Siciliana al revés, con un tiempo de más. Se controla d5 sin comprometer un solo peón central.',
      structure:
        'Muy variable: transpone a casi todo. Es su fuerza, y la razón por la que se juega por sistema más que por teoría.',
      planBlancs:
        'Cc3, g3, Ag2, Cf3, 0-0, y luego el avance d4 o b4 según lo que hayan construido las negras.',
      planNoirs:
        '...e5 por simetría, ...Cf6 y ...e6 para transponer al Gambito de Dama, o ...c5 para una batalla en el flanco de dama.',
      piege:
        'No juegues d4 demasiado pronto: transponer al Gambito de Dama anula el interés de la apertura y te lleva a la teoría que la Inglesa evitaba.',
    },
    reti: {
      nom: 'Apertura Réti',
      alias: 'réti, reti, apertura réti',
      idee: 'Atacar el peón de d5 a distancia, sin poner un solo peón en el centro. El centro se toma con piezas, no con peones.',
      structure:
        'Ningún peón blanco en el centro al principio, un alfil en g2, y una presión duradera sobre d5 y c6.',
      planBlancs:
        'g3, Ag2, 0-0, b3 y Ab2: dos alfiles en las grandes diagonales, y luego d4 o e4 cuando la posición esté madura.',
      planNoirs:
        'Sostener d5 con ...c6 y ...e6, o tomar en c4 y jugar ...Af5 para sacar el alfil antes de cerrar.',
      piege:
        'Tomar en c4 e intentar conservar el peón cuesta el flanco de dama: las blancas juegan a4 y la estructura negra se deshace.',
    },
  },

  lecons: {
    bases: {
      title: 'Las bases',
      description:
        'El tablero, las seis piezas, las tres reglas especiales. En una hora podrás jugar una partida entera sin preguntarte nunca si una jugada está permitida.',
      echiquier: {
        title: 'El tablero y sus casillas',
        summary: 'Sesenta y cuatro casillas, y un nombre para cada una. Es el idioma del juego.',
        e1: {
          say: 'Este es un tablero de ajedrez. Sesenta y cuatro casillas, ocho columnas y ocho filas. Una regla antes que nada: la casilla de abajo a la derecha debe ser siempre clara.',
        },
        e2: {
          say: 'Las columnas llevan letras, de la a a la h, empezando por la izquierda. Las filas llevan números, del 1 al 8, empezando por abajo.',
        },
        e3: {
          say: 'Así, cada casilla tiene un nombre: la letra de su columna y el número de su fila. Esta es e4, en el corazón del tablero.',
        },
        e4: {
          say: 'Estas cuatro casillas centrales — d4, d5, e4, e5 — son las más importantes del tablero. Una pieza en el centro controla muchas más casillas que una pieza en una esquina. Recuérdalo: es la primera regla de la estrategia.',
        },
        e5: {
          say: 'Esta es la posición inicial. Las blancas abajo, las negras arriba. Un truco para no equivocarse nunca: la dama va en la casilla de su color. Dama blanca en casilla clara, dama negra en casilla oscura.',
        },
      },
      tour: {
        title: 'La torre',
        summary: 'Va en línea recta, tan lejos como quiera. La más sencilla, y temible.',
        e1: {
          say: 'La torre se mueve en línea recta: por su columna o por su fila. Tan lejos como quiera, mientras el camino esté libre.',
        },
        e2: {
          say: 'Te toca. Lleva la torre a lo alto de su columna, a d8.',
          instruction: 'Juega la torre a d8',
          hint: 'Toma la torre y deslízala hacia arriba, hasta d8.',
        },
        e3: {
          say: 'La torre nunca salta por encima de una pieza. Aquí, ese peón negro de g4 le corta el paso: puede llegar hasta g4 para capturarlo, pero no más allá.',
        },
        e4: {
          say: 'Captura ese peón. Para tomar una pieza, basta con poner la tuya en su lugar.',
          instruction: 'Captura el peón de g4',
          hint: 'Desliza la torre de d4 a g4, sobre el peón.',
        },
        e5: {
          say: 'Eso es. La torre vale cinco peones: es una pieza pesada y valiosa. Se vuelve muy fuerte cuando se abren las columnas, en el final.',
        },
      },
      fou: {
        title: 'El alfil',
        summary: 'Corre por las diagonales, y toda su vida se queda en casillas de un solo color.',
        e1: {
          say: 'El alfil se mueve por las diagonales, tan lejos como quiera. Tampoco salta nada.',
        },
        e2: {
          say: 'Fíjate bien: este alfil está en una casilla oscura, y todas las casillas a las que puede llegar son oscuras. Un alfil nunca cambia de color de casilla. Ni una vez en toda la partida.',
        },
        e3: {
          say: 'Por eso se habla de la pareja de alfiles: con los dos cubres todas las casillas del tablero. Con uno solo, la mitad se le escapa para siempre.',
        },
        e4: {
          say: 'Te toca. Captura el peón negro de f6.',
          instruction: 'Captura el peón de f6',
          hint: 'Sigue la diagonal hacia arriba y a la derecha: d4, e5, f6.',
        },
        e5: {
          say: 'El alfil vale unos tres peones, como el caballo. En una posición abierta, con pocos peones en el centro, suele ser el más fuerte de los dos.',
        },
      },
      dame: {
        title: 'La dama',
        summary: 'Torre y alfil en una. La pieza más poderosa, y por eso la más frágil.',
        e1: {
          say: 'La dama une la torre y el alfil: líneas rectas y diagonales, tan lejos como quiera. Desde el centro controla veintisiete casillas.',
        },
        e2: {
          say: 'Vale nueve peones. Es enorme, y ese es justo el problema: cualquier pieza enemiga puede tomarla, y la partida se pierde en el acto. A una dama hay que cuidarla.',
        },
        e3: {
          say: 'Esa torre negra de d8 no la defiende nadie, y está en la columna de tu dama. Tómala.',
          instruction: 'Captura la torre de d8',
          hint: 'La dama sube recta por la columna d.',
        },
        e4: {
          say: 'Un error muy común al empezar: sacar la dama en las primeras jugadas. Entonces la persiguen piezas enemigas de menos valor, y pierdes tiempo salvándola. Sácala tarde.',
        },
      },
      cavalier: {
        title: 'El caballo',
        summary: 'El único que salta. Desconcierta al principio, y es temible cuando lo dominas.',
        e1: {
          say: 'El caballo se mueve en L: dos casillas en una dirección y luego una en ángulo recto. Desde d4 puede llegar a ocho casillas.',
        },
        e2: {
          say: 'El truco para no equivocarse nunca: el caballo siempre cambia de color de casilla. De una oscura va a una clara, y al revés. Siempre.',
        },
        e3: {
          say: 'Y sobre todo: es la única pieza que salta por encima de las demás. Aquí el caballo está completamente rodeado, y aun así puede salir. Mira.',
        },
        e4: {
          say: 'Te toca. Sácalo de ese muro: lleva el caballo a c6, por encima de los peones.',
          instruction: 'Juega el caballo a c6',
          hint: 'Dos casillas hacia arriba, una a la izquierda. El caballo pasa por encima de todo.',
        },
        e5: {
          say: 'El caballo vale tres peones. Es excelente en posiciones cerradas, llenas de peones, donde los alfiles y las torres se ahogan.',
        },
      },
      pion: {
        title: 'El peón',
        summary: 'Avanza recto pero captura en diagonal. Y nunca retrocede.',
        e1: {
          say: 'El peón es la pieza más extraña. Avanza una casilla, recto, y nunca hacia atrás. Un peón que ha avanzado no vuelve.',
        },
        e2: {
          say: 'Una excepción: desde su casilla inicial puede avanzar dos casillas de golpe. Solo una vez, en su primera jugada.',
        },
        e3: {
          say: 'Avanza el peón dos casillas, hasta d4.',
          instruction: 'Juega el peón a d4',
          hint: 'Toma el peón y ponlo dos casillas más arriba.',
        },
        e4: {
          say: 'Esto es lo que desconcierta a todo el mundo al principio: el peón avanza recto, pero captura **en diagonal**. Estos dos peones negros están a su alcance.',
        },
        e5: {
          say: 'Mira: el peón blanco de d2 puede capturar en c3 o en e3, pero no puede capturar una pieza que tenga justo delante, en d3. Esa pieza simplemente lo bloquearía.',
        },
        e6: {
          say: 'Captura uno de los dos peones.',
          instruction: 'Captura un peón en diagonal',
          hint: 'El peón toma en diagonal, una sola casilla.',
        },
        e7: {
          say: 'El peón vale uno. Es la unidad de medida de todo el juego. Pero un peón que llega al otro extremo del tablero se convierte en dama: lo veremos dentro de dos lecciones.',
        },
      },
      roi: {
        title: 'El rey',
        summary: 'Se mueve una sola casilla, pero toda la partida gira a su alrededor.',
        e1: {
          say: 'El rey se mueve una sola casilla, pero en todas las direcciones. Ocho casillas posibles desde el centro.',
        },
        e2: {
          say: 'Al rey nunca se le captura. Cuando lo atacan se dice que está en jaque, y hay que resolverlo. Tres maneras: mover el rey, capturar al atacante o poner una pieza en medio.',
        },
        e3: {
          say: 'Si ninguna de esas tres respuestas existe, es jaque mate: la partida ha terminado. Ese es el único objetivo del juego.',
        },
        e4: {
          say: 'Una última regla: dos reyes nunca pueden tocarse. Siempre debe haber al menos una casilla entre ellos; si no, se pondrían en jaque el uno al otro.',
        },
      },
      roque: {
        title: 'El enroque',
        summary: 'Dos piezas que se mueven en una jugada: la única así de todo el juego.',
        e1: {
          say: 'El enroque pone al rey a salvo. Es la única jugada en la que se mueven dos piezas a la vez: el rey y una torre.',
        },
        e2: {
          say: 'Enroque corto: el rey da dos pasos hacia la torre, y la torre salta por encima de él para quedar justo a su lado. Mira.',
        },
        e3: {
          say: 'Haz el enroque corto. Toma el rey y llévalo a g1: la torre lo seguirá sola.',
          instruction: 'Haz el enroque corto',
          hint: 'Toma el rey de e1 y ponlo en g1.',
        },
        e4: {
          say: 'Perfecto. Tu rey está ahora detrás de tres peones intactos, y tu torre ha salido de su esquina. Dos problemas resueltos en una jugada.',
        },
        e5: {
          say: 'Cuatro condiciones para enrocar. El rey no se ha movido nunca. La torre en cuestión no se ha movido nunca. Las casillas entre ellos están vacías. Y el rey no está en jaque, no cruza una casilla atacada y no llega a una casilla atacada.',
        },
        e6: {
          say: 'También existe el enroque largo: el rey va a c1 y la torre de a1 llega a d1. Deja al rey un poco menos protegido, pero activa antes la torre.',
        },
      },
      'regles-speciales': {
        title: 'Al paso y promoción',
        summary: 'Las dos reglas que nadie adivina por su cuenta.',
        e1: {
          say: 'La captura al paso. El peón negro acaba de avanzar dos casillas de golpe, pasando junto a tu peón. La regla dice que puedes capturarlo como si hubiera avanzado solo una.',
        },
        e2: {
          say: 'Así, tu peón de e5 captura en d6, y el peón negro desaparece de d5. Pruébalo.',
          instruction: 'Captura al paso: juega el peón a d6',
          hint: 'Pon tu peón de e5 en d6, justo detrás del peón negro.',
        },
        e3: {
          say: 'Atención: esta captura solo es posible **de inmediato**. Si juegas otra cosa, la ocasión se pierde para siempre.',
        },
        e4: {
          say: 'Ahora, la promoción. Un peón que llega a la última fila se convierte en otra pieza. Tú eliges: dama, torre, alfil o caballo.',
        },
        e5: {
          say: 'Avanza el peón a d8 y pide una dama: es lo que se elige en más del noventa y nueve por ciento de los casos.',
          instruction: 'Promociona el peón a dama',
          hint: 'Avanza el peón una casilla y luego elige la dama en el menú.',
        },
        e6: {
          say: 'Un peón que valía uno se convierte en una pieza que vale nueve. Por eso cada peón importa muchísimo en el final: es una dama en potencia.',
        },
      },
      'echec-mat-pat': {
        title: 'Jaque, mate y ahogado',
        summary: 'Cómo se gana, y cómo se escapa la victoria por un pelo.',
        e1: {
          say: 'Una torre en la columna del rey enemigo: eso es un jaque. El rey negro está atacado y tiene que reaccionar.',
        },
        e2: {
          say: 'Con dos torres puedes forzar el mate. Esta es la técnica de la escalera: la de h7 ya corta la séptima fila, solo falta dar jaque en la última.',
        },
        e3: {
          say: 'Juega la torre a a8: da jaque en la última fila, y la otra torre impide que el rey baje.',
          instruction: 'Juega la torre a a8',
          hint: 'La torre de a1 sube a lo alto de su columna.',
        },
        e4: {
          say: 'Jaque mate. El rey negro está atacado, no puede huir a la séptima fila porque la otra torre la controla, y no tiene nada que capturar ni que interponer. Se acabó.',
        },
        e5: {
          say: 'Ahora, la trampa que desespera a todo el que empieza: el ahogado. Aquí juegan las negras. Su rey **no** está en jaque. Pero todas las casillas a su alrededor están controladas, y no tienen otra pieza.',
        },
        e6: {
          say: 'Ninguna jugada legal y ningún jaque: es ahogado, y la partida es tablas. Las blancas tenían una dama entera de más y no han ganado nada. Recuérdalo bien: cuando a tu rival no le quede casi nada, déjale siempre una casilla.',
        },
      },
      valeurs: {
        title: 'Lo que vale cada pieza',
        summary: 'Una escala sencilla que te dirá, en cada cambio, si sales ganando.',
        e1: {
          say: 'La escala universal. El peón vale uno. El caballo y el alfil valen tres. La torre vale cinco. La dama vale nueve. El rey no tiene valor: está por encima de todo y nunca se cambia.',
        },
        e2: {
          say: '¿Para qué sirve? Para decidir en un segundo si un cambio es bueno. Dar un caballo por una torre es tres contra cinco: excelente. Eso se llama ganar la calidad.',
        },
        e3: {
          say: 'Pero estos números son solo un punto de partida. Un caballo bien colocado en el centro vale más que una torre encerrada en una esquina. Y si puedes dar mate, el material deja de contar.',
        },
        e4: {
          say: 'Un ejemplo: las blancas acaban de entregar un alfil, tres puntos, por un solo peón. A primera vista es absurdo. Pero el rey negro queda fuera de su refugio, y el ataque que sigue vale mucho más que tres puntos.',
        },
        e5: {
          say: 'Ahí está toda la belleza del juego: el material es una brújula, no una ley. Aprenderás cuándo seguirla y cuándo traicionarla.',
        },
      },
    },
    mats: {
      title: 'Saber dar mate',
      description:
        'Ganar una dama no sirve de nada si no sabes rematar. Las cinco técnicas que terminan una partida, del mate del pasillo a los dos alfiles.',
      'mat-couloir': {
        title: 'El mate del pasillo',
        summary: 'El mate más frecuente de todos. Y en el que es más fácil caer.',
        e1: {
          say: 'Mira el rey negro. Se ha enrocado, está bien resguardado… solo que sus propios peones le cierran todas las salidas. Está encerrado en su última fila.',
        },
        e2: {
          say: 'Una torre que llega a esa fila da mate al instante. Adelante.',
          instruction: 'Encuentra el mate en una',
          hint: 'La torre va a lo alto de su columna.',
        },
        e3: {
          say: 'Jaque mate. El rey no puede subir, ya está arriba del todo, y no puede bajar, sus peones ocupan las casillas. Eso se llama mate del pasillo.',
        },
        e4: {
          say: 'El remedio cuesta una jugada: avanzar un peón para abrir una casilla de escape. Aquí las negras han jugado h6, y ahora su rey puede salir por h7.',
        },
        e5: {
          say: 'Conviértelo en costumbre en cuanto tus torres dejen la última fila: dale aire a tu rey. Te salvará partidas que ya tenías ganadas.',
        },
      },
      'mat-escalier': {
        title: 'El mate de la escalera',
        summary: 'Dos torres, ningún cálculo: la técnica se repite hasta el mate.',
        e1: {
          say: 'Dos torres bastan para dar mate a un rey solo, sin siquiera la ayuda del tuyo. El principio: una torre empuja al rey, la otra le impide volver.',
        },
        e2: {
          say: 'Empieza dando jaque con la torre de a2, en la séptima fila. El rey negro tendrá que subir.',
          instruction: 'Juega la torre a a7',
          hint: 'La torre de a2 sube a a7.',
        },
        e3: {
          say: 'El rey negro no tiene más remedio que subir a la octava fila. La torre de a7 ya le prohíbe bajar.',
        },
        e4: {
          say: 'Ahora la otra torre viene a dar jaque en la octava fila. Es mate.',
          instruction: 'Juega la torre a b8',
          hint: 'La torre de b1 sube hasta arriba del todo.',
        },
        e5: {
          say: 'Esa es la escalera: las torres suben un peldaño cada una por turno, el rey retrocede y acaba acorralado. Ningún cálculo, solo el método. Cuando el rey se acerca a una torre, la mandas al otro extremo de su fila.',
        },
      },
      'mat-tour-roi': {
        title: 'Mate con rey y torre',
        summary: 'El final más frecuente. Una torre nunca da mate sola: todo depende del rey.',
        e1: {
          say: 'Rey y torre contra rey solo. Una torre nunca da mate por sí sola: por mucho que lo intentes, siempre te faltará una casilla. El trabajo lo hace tu rey; la torre solo da el golpe final.',
        },
        e2: {
          say: 'El método tiene tres etapas. La torre corta una fila para que el rey negro no vuelva a bajar. Tu rey sube a reunirse con ella. Y cuando los dos reyes quedan frente a frente, la torre da mate.',
        },
        e3: {
          say: 'Esta es la posición que hay que reconocer, y la única que hay que recordar. Los dos reyes están frente a frente, separados por una casilla. Tu rey solo ya prohíbe las tres casillas que tiene delante: d7, e7 y f7. Al rey negro solo le quedan d8 y f8, en su propia fila.',
        },
        e4: {
          say: 'Y una torre toma una fila entera en una jugada. Adelante.',
          instruction: 'Encuentra el mate en una',
          hint: 'La torre va a lo alto de su columna, lo más lejos posible del rey negro.',
        },
        e5: {
          say: 'Jaque mate. La torre controla d8, e8 y f8; tu rey controla d7, e7 y f7. Seis casillas entre los dos, y no hace falta ni una más.',
        },
        e6: {
          say: 'El primer error, y con diferencia el más común: dar jaque demasiado pronto. Aquí los reyes no están frente a frente, están desplazados. La torre en h8 daría jaque, sí, pero el rey negro escaparía a c7 y habría que empezar de nuevo.',
        },
        e7: {
          say: 'Así que no des ese jaque. Primero coloca tu rey, y luego da mate. En este final, un jaque que no es mate no consigue nada: solo le devuelve la libertad al rey enemigo.',
        },
        e8: {
          say: 'El segundo error, y cuesta la partida entera: poner la torre justo al lado del rey. Mira. El rey negro no está en jaque y no tiene ninguna jugada. Es ahogado. Tablas, con una torre entera de más.',
        },
        e9: {
          say: 'De ahí la regla: la torre da mate desde el otro lado del tablero, nunca pegada al rey. Lejos es intocable y controla toda la fila. Cerca, se la comen o hace tablas.',
        },
      },
      'mat-dame-roi': {
        title: 'Mate con la dama',
        summary: 'El final más frecuente después de una promoción. Hay que dominarlo por completo.',
        e1: {
          say: 'Rey y dama contra rey solo. El método: con la dama vas encogiendo la jaula alrededor del rey enemigo, y luego acercas tu rey para dar el golpe final.',
        },
        e2: {
          say: 'Un truco para encontrar la casilla, y su nombre engaña: **el salto de caballo**. Aquí no hay ningún caballo; hablamos de la **forma del movimiento**, la L. Las ocho casillas marcadas están a un salto de caballo del rey negro. Una dama en una de ellas le quita casi todo sin encerrarlo nunca del todo: eso es lo que evita el ahogado.',
        },
        e3: {
          say: 'De esas ocho casillas, tu dama de d1 solo alcanza cuatro: d3, f3, g4 y d7. Elige **d3**, dos casillas justo delante de ella.',
          instruction: 'Juega la dama a d3',
          hint: 'La dama sube dos casillas por su columna: de d1 a d3.',
        },
        e4: {
          say: 'Mira el resultado: el rey negro tenía ocho casillas y ahora solo tiene tres: e6, f6 y f4. Y no está en jaque, pero tampoco ahogado. Repites la operación cada vez que se mueve, y la jaula se cierra sola.',
        },
        e5: {
          say: 'Cuidado con la trampa: aquí la dama en f2 está pegada al rey negro, pero juegan las negras y no tienen ninguna jugada. Ahogado. Tablas. Una dama entera de más, y ninguna victoria.',
        },
        e6: {
          say: 'La regla de oro: nunca pongas tu dama junto al rey enemigo si tu propio rey no la defiende. Primero acércalo, después da mate.',
        },
      },
      'mat-deux-fous': {
        title: 'Mate con los dos alfiles',
        summary:
          'Dos alfiles, uno al lado del otro, forman un muro que ningún rey atraviesa. Pero hay que verlo.',
        e1: {
          say: 'Dos alfiles dan mate a un rey solo, y son la única pareja de piezas menores que lo consigue siempre. El principio: cada uno ve un solo color de casillas, pero juntos lo ven todo.',
        },
        e2: {
          say: 'El mate solo llega en una esquina o pegado a un borde. Aquí el rey negro ya está en h8, y tu rey en g6 le prohíbe g7 y h7. Le queda una casilla: g8.',
        },
        e3: {
          say: 'Y esa casilla ya la vigila tu alfil de c4, desde el otro extremo de su diagonal. Así que el rey negro está encerrado sin estar en jaque. Solo falta el jaque.',
        },
        e4: {
          say: 'A tu segundo alfil, el de casillas oscuras, le basta con entrar en la gran diagonal para tocar h8.',
          instruction: 'Juega el alfil a c3',
          hint: 'El alfil de d2 retrocede una casilla en la diagonal, a c3.',
        },
        e5: {
          say: 'Jaque mate. Ahí está el muro: un alfil da el jaque por una diagonal, el otro cubre la casilla de escape en la diagonal vecina, y tu rey controla las dos casillas que quedan. Las tres piezas son indispensables.',
        },
        e6: {
          say: 'La técnica en una frase: pon los dos alfiles uno junto al otro, forman una barrera que el rey no puede cruzar, y haz avanzar la barrera hacia un borde con tu rey detrás. No separes nunca los alfiles: ahí está todo el secreto.',
        },
      },
      'mat-etouffe': {
        title: 'El mate de la coz',
        summary:
          'Un caballo da mate a un rey encerrado por sus propias piezas. El más bonito del juego.',
        e1: {
          say: 'Mira el rey negro. Se ha enrocado, está a salvo, y está encerrado: por su propia torre en g8 y sus propios peones en g7 y h7. No tiene ni una casilla libre.',
        },
        e2: {
          say: 'Contra un rey así, el caballo es la única pieza que cuenta. A una torre o a una dama se las puede capturar, o taparlas con una pieza en medio. A un caballo no: salta, y su jaque nunca se puede tapar.',
        },
        e3: {
          say: 'El caballo salta a f7. Desde ahí toca h8, y nada puede capturarlo ni ponerse en medio.',
          instruction: 'Juega el caballo a f7',
          hint: 'El caballo de g5 hace una L hasta f7.',
        },
        e4: {
          say: 'Jaque mate con un caballo y nada más. Eso es el mate de la coz, o mate ahogado: el rey muere asfixiado por sus propios defensores.',
        },
        e5: {
          say: 'Ahora la versión famosa, a la que le falta una cosa. Los peones siguen encerrando al rey, pero la torre está en f8: la casilla g8 está libre. El caballo en f7 sería solo un jaque.',
        },
        e6: {
          say: 'Así que hay que bloquear g8, y la única pieza que puede ir allí es tu dama. Vamos a sacrificarla.',
        },
        e7: {
          say: 'La dama va a g8 y se deja tomar. No está perdida: tu caballo de h6 vigila g8, así que el rey no puede comérsela. Solo la torre puede.',
          instruction: 'Juega la dama a g8',
          hint: 'La dama de b3 recorre la diagonal hasta g8.',
        },
        e8: {
          say: 'La torre ha tenido que tomar: era su única jugada legal. Y al tomar ha quedado justo en la casilla por la que su rey habría podido escapar.',
        },
        e9: {
          say: 'Las propias negras han cerrado la jaula. Remata.',
          instruction: 'Encuentra el mate',
          hint: 'El caballo de h6 salta a f7.',
        },
        e10: {
          say: 'Una dama a cambio de un mate. Se llama el legado de Philidor, y es la combinación más antigua registrada del juego. El reflejo que conviene guardar: en cuanto un rey enemigo está enrocado y sin casilla de escape, busca un caballo.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Los mates de apertura',
      description:
        'Los mates que caen en las diez primeras jugadas. Cada uno con sus variantes: la línea que da mate, las respuestas que la refutan y el precio que pagas cuando lo has intentado para nada.',
      'mat-imbecile': {
        title: 'El mate del loco',
        summary: 'Dos jugadas. El mate más rápido que existe, y el que hay que saber evitar.',
        opening: 'Apertura Barnes',
        risk: 'Nada',
        theme: 'La diagonal e1-h4',
        caution:
          'Nadie te lo va a regalar: hacen falta dos jugadas absurdas seguidas. Esta lección sirve para no sufrirlo nunca, no para intentarlo.',
        e1: {
          say: 'El mate más rápido del juego lleva dos jugadas. Seguramente nunca lo darás, porque el rival tiene que poner de su parte, pero te enseña la diagonal más peligrosa del tablero.',
        },
        e2: {
          say: 'Las blancas han empujado el peón f. Mira lo que acaba de abrir: una diagonal que sale de h4 y va directa a su rey, pasando por g3 y f2.',
        },
        e3: {
          say: 'Llevas las negras. Responde e5, una jugada perfectamente normal: ocupa el centro y libera a tu dama por esa misma diagonal.',
          instruction: 'Juega el peón a e5',
          hint: 'El peón de e7 avanza dos casillas.',
        },
        e4: {
          say: 'Y las blancas empujan el peón g. Es la segunda jugada fatal: a g3 ya no la defiende nadie, f2 está vacía y la diagonal queda abierta de par en par desde h4 hasta el rey blanco.',
        },
        e5: {
          say: 'Te toca. Tu dama solo tiene que bajar por la diagonal.',
          instruction: 'Encuentra el mate',
          hint: 'La dama de d8 baja por la diagonal: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Jaque mate en dos jugadas. El rey blanco está atacado y no puede hacer nada: f2 es la única casilla libre a su alrededor, y tu dama la controla. Nada puede interponerse en g3 ni en f2, y nada llega hasta tu dama.',
        },
        e7: {
          say: 'Las variantes no cambian nada. f3 y luego g4, f4 y luego g4, o g4 y luego f3: el mate es el mismo. Lo que importa no es el orden de las jugadas, sino el resultado: los peones f y g avanzados, y nadie en la diagonal del rey.',
        },
        e8: {
          say: 'Ahora gira el tablero, porque ahí es donde la lección da fruto. Llevas las blancas, y las negras acaban de jugar f6 y luego g5. Han cometido exactamente el mismo error, una jugada más tarde.',
        },
        e9: {
          say: 'Castígalo.',
          instruction: 'Encuentra el mate',
          hint: 'La dama de d1 baja por la diagonal hasta h5.',
        },
        e10: {
          say: 'Esa es la verdadera lección, y cabe en una frase: no empujes nunca los peones f y g juntos antes de enrocar. Son los que guardan a tu rey, y lo guardan los dos o no lo guarda ninguno.',
        },
      },
      'mat-berger': {
        title: 'El mate del pastor',
        summary:
          'Cuatro jugadas y se acabó la partida. Conocerlo sirve sobre todo para no caer nunca.',
        opening: 'Ataque Parham',
        risk: 'Tu dama sale demasiado pronto',
        theme: 'Mate en f7',
        caution:
          'Sacar la dama en la jugada dos es un error de principio. Contra quien conoce la defensa, pierdes tiempos retirándola y juegas una posición peor.',
        e1: {
          say: 'Justo al empezar la partida, una casilla es más débil que todas las demás: f7. Mira quién la defiende. Nadie, salvo el propio rey.',
        },
        e2: {
          say: 'El alfil sale a c4. Desde ahí mira a f7 por la diagonal, de un lado a otro del tablero.',
          instruction: 'Juega el alfil a c4',
          hint: 'El alfil de f1 sale por la diagonal: e2, d3, c4.',
        },
        e3: {
          say: 'Las negras han desarrollado un caballo, pero no defiende f7. Ahora lleva tu dama a h5: ella también apunta a f7. Dos atacantes contra un solo defensor.',
          instruction: 'Juega la dama a h5',
          hint: 'La dama de d1 baja por la diagonal hasta h5.',
        },
        e4: {
          say: 'Las negras sacan su segundo caballo. La jugada parece natural, desarrolla una pieza y ataca a tu dama, y pierde la partida a la siguiente.',
        },
        e5: {
          say: 'Te toca. La dama toma en f7, y el alfil la defiende.',
          instruction: 'Encuentra el mate',
          hint: 'La dama de h5 baja a comerse el peón de f7.',
        },
        e6: {
          say: 'Jaque mate. El rey no puede tomar la dama, la protege el alfil de c4. Tampoco puede huir: la dama le prohíbe e7 y d7, y sus propias piezas ocupan d8 y f8.',
        },
        e7: {
          say: 'Primera variante, y es la defensa principal. En vez del caballo, las negras empujan el peón a g6. Echa a la dama y tapa su diagonal con una sola jugada. Ya no hay mate.',
        },
        e8: {
          say: 'Segunda defensa, igual de buena: la dama negra a e7. Defiende f7 por segunda vez, y dos atacantes contra dos defensores no consiguen nada.',
        },
        e9: {
          say: 'Tercera variante, y esta castiga. Si las negras han sacado enseguida el caballo a f6, sobre todo no juegues la dama a h5: ese caballo controla h5 y se la comería sin más.',
        },
        e10: {
          say: 'Y esto es lo que te espera cuando llega la defensa. Tu dama ha tenido que retirarse a f3, ha perdido dos jugadas, las negras han desarrollado dos caballos y empujado g6. Vas tres tiempos por detrás, con una dama que estorba a tu propio caballo.',
        },
        e11: {
          say: 'Así que recuerda los dos lados. Si una dama apunta a tu casilla f7, responde g6 o defiende con tu dama en e7. Y no cuentes tú con este mate: en cuanto el rival lo conoce, lo único que has hecho es sacar la dama demasiado pronto, y pasarás la partida huyendo con ella.',
        },
      },
      'mat-shilling': {
        title: 'La trampa del chelín',
        summary:
          'Las negras ofrecen un peón. Quien lo toma recibe mate en siete jugadas, por culpa de sus propias piezas.',
        opening: 'Apertura Italiana',
        risk: 'Un peón',
        theme: 'Mate ahogado',
        caution:
          'La jugada Cd4 es objetivamente dudosa. Si las blancas juegan Cxd4 en vez de tomar en e5, tienes un peón menos a cambio de nada.',
        e1: {
          say: 'La Italiana, la más jugada de todas. Llevas las negras. Esta trampa se vendía por un chelín en los cafés de ajedrez de Londres: apostabas esa moneda a la partida, y la ganabas.',
        },
        e2: {
          say: 'Juega tu caballo a d4. Parece perdido en medio de la nada, y ese es todo el cebo: ataca al caballo de f3 y deja tu peón de e5 sin defensa.',
          instruction: 'Juega el caballo a d4',
          hint: 'El caballo de c6 hace una L hasta d4.',
        },
        e3: {
          say: 'Y las blancas toman el peón. Es la jugada natural: el peón es gratis, y su caballo estaba atacado de todos modos. También es la jugada que pierde.',
        },
        e4: {
          say: 'Tu dama sale a g5. Ataca a la vez el caballo de e5 y el peón de g2, y las blancas no pueden defender los dos.',
          instruction: 'Juega la dama a g5',
          hint: 'La dama de d8 baja por la diagonal: e7, f6, g5.',
        },
        e5: {
          say: 'Las blancas buscan complicaciones: su caballo toma en f7 y ataca tu dama y tu torre en una sola jugada. No salves ninguna de las dos.',
        },
        e6: {
          say: 'Toma el peón de g2 con tu dama. Ahora amenaza la torre de h1, y se ha instalado en el campo blanco.',
          instruction: 'Toma el peón de g2',
          hint: 'La dama de g5 baja por toda su columna hasta g2.',
        },
        e7: {
          say: 'Las blancas llevan su torre a f1, donde la defiende su rey. Mira bien la casilla que acaban de tapar: f1. Su rey la necesitaba.',
        },
        e8: {
          say: 'Recupera el peón de e4 con jaque. Tu dama aterriza en la columna del rey blanco.',
          instruction: 'Toma el peón de e4',
          hint: 'La dama de g2 toma por la diagonal: f3, e4.',
        },
        e9: {
          say: 'Las blancas interponen su alfil en e2. Y ese alfil está clavado: queda entre tu dama y su rey, y ya no podrá moverse en toda la partida.',
        },
        e10: {
          say: 'Tu caballo de d4, el que todos tomaban por un error, salta a f3.',
          instruction: 'Juega el caballo a f3',
          hint: 'El caballo de d4 hace una L hasta f3.',
        },
        e11: {
          say: 'Jaque mate. Cuenta las casillas alrededor del rey blanco: d1 su dama, d2 su peón, e2 su alfil, f1 su torre, f2 su peón. Todas ocupadas por los suyos. Y nadie puede tomar tu caballo: el alfil de e2 está clavado, y a la torre de f1 la tapa su propio peón.',
        },
        e12: {
          say: 'Es la misma imagen que el mate de la coz, vista desde el otro lado: un rey muerto por sus propios defensores, con un caballo. A partir de ahora la reconocerás en los dos sentidos.',
        },
        e13: {
          say: 'Y la variante que rechaza la trampa, la que hay que conocer desde el otro lado: tomar el caballo en vez del peón. Las blancas cambian en d4, ya no hay dama en g5 ni mate, y son ellas las que están mejor.',
        },
        e14: {
          say: 'Dos reglas para llevarte. Cuando te ofrecen un peón en la apertura, pregúntate por qué antes de tomarlo. Y cuando ya has caído en la trampa, devuelve material enseguida, con el alfil en f7 y jaque, en vez de perseguir a la dama rival.',
        },
      },
      'mat-legal': {
        title: 'El mate de Légal',
        summary: 'Una pieza clavada puede moverse. Quien lo olvida pierde en siete jugadas.',
        opening: 'Defensa Philidor',
        risk: 'Tu dama',
        theme: 'Mate ahogado',
        caution:
          'Entregas tu dama de verdad. Si las negras no aceptan y retiran el alfil, te has sacrificado para nada: comprueba que todas las piezas del mate están en su sitio antes de jugar Cxe5.',
        e1: {
          say: 'El alfil negro de g4 apunta a tu caballo de f3, y detrás de ese caballo está tu dama en d1. Así que el caballo está clavado: si se mueve, pierdes la dama.',
        },
        e2: {
          say: 'Solo que esta clavada no es absoluta. Detrás no está tu rey, está tu dama: el caballo tiene todo el derecho a irse. La única pregunta es si vale nueve puntos.',
        },
        e3: {
          say: 'El caballo clavado toma el peón de e5. A la vez ataca el caballo de c6 y abre la diagonal de tu alfil hacia f7.',
          instruction: 'Toma el peón de e5 con el caballo',
          hint: 'El caballo de f3 salta sobre el peón de e5.',
        },
        e4: {
          say: 'Las negras han tomado la dama. Nueve puntos de más, y la partida perdida en dos jugadas. Esa es toda la trampa: la jugada golosa es la que pierde.',
        },
        e5: {
          say: 'El alfil se entrega en f7. El rey no puede tomarlo, tu caballo de e5 defiende la casilla.',
          instruction: 'Toma el peón de f7 con el alfil',
          hint: 'El alfil de c4 se come el peón de f7.',
        },
        e6: {
          say: 'El rey negro solo tenía una jugada legal. Sube a e7, en medio de sus propias piezas, y ahí queda encerrado.',
        },
        e7: {
          say: 'Llega tu tercer atacante. El caballo de c3 aterriza en d5, y nadie puede echarlo.',
          instruction: 'Juega el caballo a d5',
          hint: 'El caballo de c3 hace una L hasta d5.',
        },
        e8: {
          say: 'Jaque mate, con un alfil y dos caballos, contra una dama. Al rey negro lo ahogan los suyos: su dama ocupa d8, su alfil ocupa f8, y tus tres piezas controlan todo lo demás.',
        },
        e9: {
          say: 'Y la variante que lo salva todo, la única: retomar el caballo en vez de tomar la dama. Las negras devuelven la pieza, conservan su rey y la partida sigue más o menos igualada. Bastaba con rechazar el regalo.',
        },
        e10: {
          say: 'Dos cosas para guardar. Cuando una pieza rival está clavada contra algo que no es el rey, puede moverse: comprueba siempre qué amenaza al irse. Y cuando te ofrecen una dama en la apertura, cuenta las piezas que miran a tu rey antes de tomarla.',
        },
      },
    },
    pieges: {
      title: 'Tender y esquivar trampas',
      description:
        'Catorce trampas de apertura, aprendidas desde los dos lados: la tiendes hasta ganar, y luego la ves venir y la esquivas. Cada una vive en una apertura que la gente juega de verdad, y cada ficha te dice lo que cuesta si no pican.',
      'piege-fegatello': {
        title: 'El Fegatello',
        summary:
          'Dos piezas sobre f7, un caballo entregado y el rey negro a la intemperie en la jugada siete. Y luego, la única jugada que lo refuta todo.',
        opening: 'Apertura Italiana, Defensa de los Dos Caballos',
        risk: 'Un caballo',
        theme: 'Rey sacado a la fuerza',
        caution:
          'Das una pieza por un ataque, no por material. Si las negras conocen la defensa Ca5, simplemente tienes una pieza menos sin nada a cambio.',
        e1: {
          say: 'El Fegatello, «hígado frito» en italiano. Las blancas entregan un caballo en f7 para sacar al rey negro. Empezamos por tenderla.',
        },
        e2: {
          say: 'Peón de rey, como siempre.',
          instruction: 'Juega e4',
        },
        e3: {
          say: 'Caballo a f3, atacando e5.',
          instruction: 'Juega el caballo a f3',
        },
        e4: {
          say: 'Y el alfil a c4. Mira bien su diagonal: termina en f7.',
          instruction: 'Juega el alfil a c4',
        },
        e5: {
          say: 'Las negras desarrollan su caballo y se olvidan de f7. Se puede jugar, pero hay que saber lo que viene.',
        },
        e6: {
          say: 'Caballo a g5. Ahora dos piezas atacan f7, y a f7 solo la defiende el rey.',
          instruction: 'Juega el caballo a g5',
        },
        e7: {
          say: 'Las negras contraatacan en el centro. Toma el peón.',
          instruction: 'Toma en d5 con el peón e',
        },
        e8: {
          say: 'Ahí está el error. Retomar en d5 con el caballo deja f7 sin defensa suficiente. Toda la trampa se apoya en esa jugada.',
        },
        e9: {
          say: 'El caballo toma en f7. Entregas una pieza, y sabes por qué.',
          instruction: 'Toma en f7 con el caballo',
        },
        e10: {
          say: 'Dama a f3. Jaque, y a la vez ataca el caballo clavado de d5.',
          instruction: 'Juega la dama a f3',
        },
        e11: {
          say: 'El rey negro está en mitad del tablero en la jugada ocho, el caballo de d5 está atacado dos veces y a las blancas les quedan todas las piezas por desarrollar. Eso vale de sobra una pieza.',
        },
        e12: {
          say: 'Ahora cambiamos de lado. Llevas las negras, y tienes que evitar todo eso.',
        },
        e13: {
          say: 'Responde en el centro.',
          instruction: 'Juega e5',
        },
        e14: {
          say: 'Defiende tu peón.',
          instruction: 'Juega el caballo a c6',
        },
        e15: {
          say: 'Desarrolla el caballo de rey.',
          instruction: 'Juega el caballo a f6',
        },
        e16: {
          say: 'El caballo llega a g5. La única respuesta es golpear en el centro.',
          instruction: 'Juega d5',
          hint: 'El peón de d7 avanza dos casillas: de paso ataca al alfil de c4.',
        },
        e17: {
          say: 'Y aquí está la jugada que refuta toda la trampa: caballo a a5. Ataca al alfil de c4 en vez de retomar en d5.',
          instruction: 'Juega el caballo de c6 a a5',
          hint: 'No retomes el peón: es justo lo que esperan las blancas. Ve a por el alfil.',
        },
        e18: {
          say: 'El alfil tiene que huir, a f7 ya solo la ataca una pieza, y las negras como mucho devolverán el peón de d5. Una jugada, y el Fegatello deja de existir.',
        },
      },
      'piege-elephant': {
        title: 'La trampa del elefante',
        summary:
          'Un peón que parece caerse solo, y una dama entregada para ganar una pieza. La trampa más rentable del Gambito de Dama.',
        opening: 'Gambito de Dama Rehusado',
        risk: 'Nada',
        theme: 'Defensor sobrecargado',
        caution:
          'No provocas nada: esperas una captura en d5 que las blancas no tienen ningún motivo para jugar. Es una trampa que se aprovecha, no que se tiende.',
        e1: {
          say: 'Esta se sufre más a menudo de lo que se tiende. Llevas las negras, y vas a dejar que las blancas tomen un peón que no pueden tomar.',
        },
        e2: {
          say: 'Responde simétricamente.',
          instruction: 'Juega d5',
        },
        e3: {
          say: 'El Gambito de Dama. Apoya tu peón de d5 con el peón e.',
          instruction: 'Juega e6',
        },
        e4: {
          say: 'Desarrolla el caballo de rey.',
          instruction: 'Juega el caballo a f6',
        },
        e5: {
          say: 'El alfil clava tu caballo de f6 contra tu dama. En esa clavada van a creer las blancas.',
        },
        e6: {
          say: 'Caballo de b8 a d7. Añade un defensor a f6, y tiende la trampa.',
          instruction: 'Juega el caballo de b8 a d7',
          hint: 'El caballo de b8 va a d7, a ningún otro sitio.',
        },
        e7: {
          say: 'Retoma con tu peón e.',
          instruction: 'Toma en d5 con el peón de e6',
        },
        e8: {
          say: 'Ahí está. Las blancas toman en d5 porque tu caballo de f6 está clavado. Solo que no lo está de verdad: lo que hay detrás vale menos que lo que vas a ganar.',
        },
        e9: {
          say: 'Toma el caballo con tu caballo de f6. Sí, pierdes la dama.',
          instruction: 'Toma en d5 con el caballo de f6',
          hint: 'El caballo clavado se mueve igual. Hazlo.',
        },
        e10: {
          say: 'Y ahora la jugada de la que trata toda la trampa: alfil a b4, jaque.',
          instruction: 'Juega el alfil de f8 a b4',
        },
        e11: {
          say: 'Las blancas tienen que interponer la dama. Tómala.',
          instruction: 'Toma la dama de d2',
        },
        e12: {
          say: 'Y recuperas el alfil instalado en tu casilla d8.',
          instruction: 'Toma en d8 con el rey',
        },
        e13: {
          say: 'Haz la cuenta: has dado una dama y un alfil, has recuperado una dama, un caballo y un alfil. Una pieza de más, y la partida está ganada. Quédate con la lección general: una clavada contra la dama no prohíbe moverse, obliga a calcular.',
        },
      },
      'piege-kieninger': {
        title: 'La trampa Kieninger',
        summary:
          'Un mate de la coz en la jugada ocho, en plena apertura, porque un peón tomado en el flanco abre una columna que nadie había mirado.',
        opening: 'Gambito Budapest',
        risk: 'Un peón',
        theme: 'Mate ahogado',
        caution:
          'El Budapest entrega un peón en la jugada dos y no siempre lo recupera. Contra una defensa correcta juegas una posición algo peor.',
        e1: {
          say: 'El Gambito Budapest, y el mate de apertura más bonito que existe. Llevas las negras.',
        },
        e2: {
          say: 'Primero, caballo a f6.',
          instruction: 'Juega el caballo a f6',
        },
        e3: {
          say: 'Y ahora el gambito: e5. Ofreces un peón para activar tus piezas.',
          instruction: 'Juega e5',
        },
        e4: {
          say: 'Caballo a g4. Vuelve a por el peón de e5.',
          instruction: 'Juega el caballo de f6 a g4',
        },
        e5: {
          say: 'Las blancas defienden su peón. Trae un segundo atacante.',
          instruction: 'Juega el caballo a c6',
        },
        e6: {
          say: 'Alfil a b4, jaque. No es una jugada gratuita: va a obligar a las blancas a cubrirse con el caballo de b1.',
          instruction: 'Juega el alfil a b4',
        },
        e7: {
          say: 'Dama a e7. Se coloca en la columna e. Recuerda esa columna: todo el mate está ahí.',
          instruction: 'Juega la dama a e7',
        },
        e8: {
          say: 'Las blancas atacan tu alfil con a3. Una jugada natural, y es el error: se ocupan del flanco mientras su rey sigue en el centro.',
        },
        e9: {
          say: 'Olvídate del alfil. Recupera el peón de e5 con el caballo de g4.',
          instruction: 'Toma en e5 con el caballo de g4',
          hint: 'Toma el caballo de g4, no el de c6.',
        },
        e10: {
          say: 'Las blancas toman el alfil. Ahora: caballo a d3. Jaque mate.',
          instruction: 'Juega el caballo de e5 a d3',
          hint: 'El caballo de e5 salta a d3. Mira la columna e antes de dudar.',
        },
        e11: {
          say: 'Mate de la coz. El rey no tiene ninguna casilla: lo rodean su dama, su alfil y su caballo. Y el peón de e2 no puede tomar el caballo, porque al salir de e2 abriría la columna hacia tu dama de e7.',
        },
      },
      'piege-lasker': {
        title: 'La trampa Lasker',
        summary:
          'La única trampa de apertura en la que coronar dama pierde y coronar caballo gana. Una subpromoción, en la jugada siete.',
        opening: 'Gambito de Dama Rehusado, Contragambito Albin',
        risk: 'Un peón',
        theme: 'Subpromoción',
        caution:
          'El Albin es un gambito: das un peón sin ninguna garantía. La trampa solo salta si las blancas juegan el natural Ad2 en la jugada cinco.',
        e1: {
          say: 'El Contragambito Albin. Llevas las negras, y vas a acabar coronando un peón como caballo, no como dama.',
        },
        e2: {
          say: 'Responde d5.',
          instruction: 'Juega d5',
        },
        e3: {
          say: 'Y el Albin: e5.',
          instruction: 'Juega e5',
        },
        e4: {
          say: 'Empuja tu peón d a d4. Allí será muy difícil desalojarlo.',
          instruction: 'Juega d4',
        },
        e5: {
          say: 'Las blancas juegan e3 para librarse del peón de d4. Es el error de la trampa: la jugada abre una diagonal hacia su rey.',
        },
        e6: {
          say: 'Alfil a b4, jaque.',
          instruction: 'Juega el alfil a b4',
        },
        e7: {
          say: 'Toma en e3 con tu peón de d4.',
          instruction: 'Toma en e3',
        },
        e8: {
          say: 'Las blancas toman tu alfil y creen que les va bien. Mientras tanto, tu peón de e3 está a dos casillas de coronar, y a f2 solo la guarda el rey.',
        },
        e9: {
          say: 'Toma en f2, jaque.',
          instruction: 'Toma en f2 con el peón de e3',
        },
        e10: {
          say: 'Y ahora la jugada de la que trata esta lección: toma el caballo de g1 y corona un **caballo**. Con jaque.',
          instruction: 'Toma en g1 y corona un caballo',
          hint: 'En la casilla g1 está el caballo blanco. Elige el caballo en el selector de coronación, no la dama.',
        },
        e11: {
          say: 'La torre retoma. Alfil a g4, jaque, y la dama blanca está perdida.',
          instruction: 'Juega el alfil a g4',
        },
        e12: {
          say: 'El rey está en jaque por la diagonal y, haga lo que haga, el alfil toma la dama de d1. Coronar dama también habría dado jaque, pero las blancas la habrían tomado y no quedaría nada. Es la única subpromoción de apertura que necesitas conocer.',
        },
      },
      'piege-arche-de-noe': {
        title: 'El Arca de Noé',
        summary:
          'Tres peones negros avanzan, y el alfil blanco se queda sin una sola casilla. La trampa más antigua de la Española.',
        opening: 'Apertura Española',
        risk: 'Nada',
        theme: 'Pieza atrapada',
        caution:
          'Necesita que el alfil blanco se retire a b3 y que tus peones a y b avancen sin contrajuego. No pasa contra todo el mundo.',
        e1: {
          say: 'La Apertura Española. Llevas las negras, y vas a encerrar al alfil blanco con peones. Se llama Arca de Noé porque la trampa es tan vieja como el diluvio.',
        },
        e2: {
          say: 'Responde e5.',
          instruction: 'Juega e5',
        },
        e3: {
          say: 'Defiende tu peón.',
          instruction: 'Juega el caballo a c6',
        },
        e4: {
          say: 'El alfil de b5 ataca al defensor de e5. Échalo con a6.',
          instruction: 'Juega a6',
        },
        e5: {
          say: 'Apoya tu peón de e5 por segunda vez.',
          instruction: 'Juega d6',
        },
        e6: {
          say: 'Las blancas abren el centro. Responde b5: al alfil ya le faltan casillas.',
          instruction: 'Juega b5',
        },
        e7: {
          say: 'El alfil se refugia en b3. Mira sus casillas de huida: a2 y c2 están ocupadas por sus propios peones, a4 y c4 las van a controlar los tuyos. No le queda nada.',
        },
        e8: {
          say: 'Cambia en el centro: el caballo toma en d4.',
          instruction: 'Toma en d4 con el caballo',
        },
        e9: {
          say: 'Retoma con tu peón.',
          instruction: 'Toma en d4 con el peón de e5',
        },
        e10: {
          say: 'Ahí está el error: la dama retoma en d4 en vez de ocuparse del alfil. Ahora la persigues, y cada jugada que la echa acerca tus peones al alfil.',
        },
        e11: {
          say: 'Peón a c5: ataca a la dama.',
          instruction: 'Juega c5',
        },
        e12: {
          say: 'Alfil a e6: la echas otra vez, y de paso te desarrollas.',
          instruction: 'Juega el alfil a e6',
        },
        e13: {
          say: 'Tapa el jaque con tu alfil.',
          instruction: 'Juega el alfil a d7',
        },
        e14: {
          say: 'Y el último peón: c4. El alfil de b3 ha caído en la red.',
          instruction: 'Juega c4',
        },
        e15: {
          say: 'El alfil no tiene casillas: sus propios peones tapan a2 y c2, los tuyos controlan a4 y c4. Cae en la próxima jugada. Recuerda el mecanismo más que el orden: los peones pueden atrapar una pieza, y un alfil que se retira a un flanco muchas veces ya está perdido.',
        },
      },
      'piege-englund': {
        title: 'La trampa Englund',
        summary:
          'Das un peón en la primera jugada y, si las blancas desarrollan el alfil con naturalidad, reciben mate en la jugada ocho.',
        opening: 'Gambito Englund',
        risk: 'Un peón',
        theme: 'Mate del pasillo',
        caution:
          'Esta trampa cuesta un peón de inmediato, y quien juega bien no lo devuelve. Si responden Cc3 en la jugada seis, tienes una posición peor y nada a cambio. Resérvala para partidas rápidas.',
        e1: {
          say: 'Las blancas abren con d4. El Gambito Englund responde ofreciendo un peón enseguida, y tendiendo una trampa que acaba en mate.',
        },
        e2: {
          say: 'Empuja e5. Las blancas lo van a tomar, y es justo lo que queremos.',
          instruction: 'Juega e5',
        },
        e3: {
          say: 'El peón se ha ido. No lo recuperamos: atacamos. Caballo a c6, contra el peón de e5.',
          instruction: 'Juega el caballo a c6',
        },
        e4: {
          say: 'Defienden con el caballo en f3. Añade otro atacante: dama a e7.',
          instruction: 'Juega la dama a e7',
        },
        e5: {
          say: 'Vuelven a defender con el alfil en f4. Ahora la dama golpea en b4: jaque, y toca a la vez el alfil de f4 y el peón de b2.',
          instruction: 'Juega la dama a b4, con jaque',
        },
        e6: {
          say: 'Se cubren con el alfil en d2. Toma el peón de b2: tu dama entra en su campo.',
          instruction: 'Toma en b2 con la dama',
        },
        e7: {
          say: 'Aquí está el error. El alfil viene a c3 para atacar a tu dama y tapar la columna. Parece fuerte. Pierde.',
        },
        e8: {
          say: 'Alfil a b4. Clavas el alfil de c3 contra el rey: no puede moverse, y tu dama está a salvo.',
          instruction: 'Juega el alfil a b4',
          hint: 'El alfil de f8 sale a b4, en la diagonal que lleva al rey blanco de e1.',
        },
        e9: {
          say: 'Defienden el alfil con la dama. Tómalo de todos modos.',
          instruction: 'Toma en c3 con el alfil',
        },
        e10: {
          say: 'Retoman con la dama, y la casilla c1 queda vacía. Dama a c1: jaque mate.',
          instruction: 'Juega la dama a c1',
          hint: 'La primera fila blanca está tapada por su propio caballo de b1. La torre de a1 no puede acudir.',
        },
        e11: {
          say: 'Mira por qué es mate: el caballo de b1 no se ha movido nunca, y le impide a su propia torre de a1 llegar a c1. El rey no tiene ni salida ni defensor. Un mate del pasillo, en ocho jugadas.',
        },
        e12: {
          say: 'Ahora llevas las blancas, con la dama negra en b2. El alfil a c3 pierde. Hay una jugada que aguanta.',
        },
        e13: {
          say: 'Caballo a c3. Tapa la diagonal igual que el alfil, pero no se le puede clavar contra el rey de la misma forma mortal.',
          instruction: 'Juega el caballo a c3',
          hint: 'Tiene que venir una pieza menor a c3. No es la que piensas.',
        },
        e14: {
          say: 'El alfil viene igual a b4, pero la clavada ya no es mortal: tu torre de a1 guarda la primera fila y tu dama no está encerrada. Te quedas con un peón de más. La lección general: cuando te ofrecen un peón muy pronto, el peligro no es el peón, es la pieza que te invitan a mover.',
        },
      },
      'piege-canne-a-peche': {
        title: 'La caña de pescar',
        summary:
          'Cuelgas un caballo en g4 como cebo, añades el peón en h5, y quien pica recibe mate por la columna h.',
        opening: 'Apertura Española',
        risk: 'Un caballo',
        theme: 'Columna abierta hacia el rey enrocado',
        caution:
          'Si las blancas no toman el caballo, tienes un caballo colgado y un peón h avanzado a cambio de nada. La trampa solo funciona contra quien captura por reflejo.',
        e1: {
          say: 'La caña de pescar: un caballo plantado en g4 es el cebo, y el peón de h5 es el sedal. Quien pica abre la columna h hacia su propio rey.',
        },
        e2: {
          say: 'Empezamos con una Española completamente normal. Responde en el centro.',
          instruction: 'Juega e5',
        },
        e3: {
          say: 'Defiende tu peón con el caballo.',
          instruction: 'Juega el caballo a c6',
        },
        e4: {
          say: 'El alfil llega a b5. Desarrolla el caballo de rey.',
          instruction: 'Juega el caballo a f6',
        },
        e5: {
          say: 'Las blancas enrocan. Ahora el cebo: caballo a g4. No amenaza casi nada, y se le puede atacar.',
          instruction: 'Juega el caballo a g4',
        },
        e6: {
          say: 'El peón de h3 ataca tu caballo. Lo normal sería retirarlo. Tú vas a dejarlo ahí.',
        },
        e7: {
          say: 'Empuja h5. Defiendes el caballo una vez y, sobre todo, preparas la apertura de la columna h.',
          instruction: 'Juega h5',
          hint: 'El peón de h7 avanza dos casillas. El caballo se queda donde está.',
        },
        e8: {
          say: 'Han tomado el caballo. Retoma con el peón h: se abre la columna h, y tu torre de h8 ya mira a su rey.',
          instruction: 'Toma en g4 con el peón h',
        },
        e9: {
          say: 'Su caballo se retira a e1 para cubrir h4. Lleva la dama a h4 de todos modos.',
          instruction: 'Juega la dama a h4',
        },
        e10: {
          say: 'Juegan f3 para echar a tu peón. Empújalo a g3: ataca h2, la casilla que quiere tu dama.',
          instruction: 'Juega g3',
          hint: 'El peón de g4 avanza una casilla. No captura nada: defiende.',
        },
        e11: {
          say: 'Dama a h2. El peón de g3 la defiende, el rey no puede tomarla y no tiene casillas. Mate.',
          instruction: 'Juega la dama a h2',
        },
        e12: {
          say: 'El mecanismo vale mucho más allá de esta trampa: un peón que defiende la casilla donde aterriza la dama convierte un jaque cualquiera en mate. Aquí es el peón de g3, y salió de un caballo entregado tres jugadas antes.',
        },
        e13: {
          say: 'Llevas las blancas. El caballo de g4 está atacado, y lo defiende h5. Tomarlo abre tu propia columna h. No lo tomes.',
        },
        e14: {
          say: 'Juega d4, en el centro. Ignoras el cebo y abres tu posición: siempre es la buena respuesta a un ataque prematuro en el flanco.',
          instruction: 'Juega d4',
          hint: 'Responde a un ataque de flanco con una jugada en el centro.',
        },
        e15: {
          say: 'El caballo se va de caza a f2, pero es solo un peón, y tu posición es sana. Recuerda la regla: a un ataque de flanco se responde en el centro. Vale en los dos sentidos.',
        },
      },
      'piege-damiano': {
        title: 'La Defensa Damiano',
        summary:
          'Las negras defienden el peón con f6. Entregas un caballo y recuperas una torre cuatro jugadas después.',
        opening: 'Apertura abierta',
        risk: 'Nada',
        theme: 'Rey sin casilla de huida',
        caution:
          'No es una trampa que tiendes: es un castigo que hay que saber aplicar cuando se presenta. f6 es una mala jugada, no un cebo.',
        e1: {
          say: 'La Defensa Damiano no es una defensa, es un error. Pero es tan frecuente por debajo de 1000 que hay que saber castigarla.',
        },
        e2: {
          say: 'Peón de rey.',
          instruction: 'Juega e4',
        },
        e3: {
          say: 'Caballo a f3, atacando e5.',
          instruction: 'Juega el caballo a f3',
        },
        e4: {
          say: 'Y ahí está f6. Las negras defienden el peón, con la única jugada que le quita f6 a su propio rey y abre la diagonal de tu dama hacia e8.',
        },
        e5: {
          say: 'Toma en e5 con el caballo. Lo entregas, y sabes por qué.',
          instruction: 'Toma en e5 con el caballo',
          hint: 'El caballo de f3 captura el peón de e5. Sí, lo retoman enseguida.',
        },
        e6: {
          say: 'Han retomado. Dama a h5, jaque. El rey no tiene casillas: f6 la ocupa su propio peón.',
          instruction: 'Juega la dama a h5, con jaque',
        },
        e7: {
          say: 'Se cubren con g6. Toma el peón de e5 con jaque, y mira la diagonal: tu dama apunta ahora a la torre de h8.',
          instruction: 'Toma en e5 con la dama',
        },
        e8: {
          say: 'Tapan el jaque con la dama. Toma la torre.',
          instruction: 'Toma en h8 con la dama',
          hint: 'La dama de e5 pasa por f6 y g7 hasta h8.',
        },
        e9: {
          say: 'Haz la cuenta: has dado un caballo, has tomado dos peones y una torre. Es una ganancia clara, y la posición negra está en ruinas.',
        },
        e10: {
          say: 'Ahora llevas las negras, y el caballo acaba de tomar en e5. Retomar con el peón pierde. Hay una jugada que aguanta.',
        },
        e11: {
          say: 'Dama a e7. No retomas: atacas el caballo clavándolo contra el peón de e4, y mantienes a tu rey cubierto.',
          instruction: 'Juega la dama a e7',
          hint: 'No tomes el caballo. Atácalo.',
        },
        e12: {
          say: 'El caballo tiene que irse, y después ganas el peón de e4. Sigues un poco peor, pero sigues con vida. La lección: cuando te regalan una pieza cerca de tu rey, calcula primero qué pasa si no la tomas.',
        },
      },
      'piege-petroff': {
        title: 'La trampa Petrov',
        summary:
          'Las negras copian tus jugadas una vez de más. Un jaque a la descubierta, y cae su dama.',
        opening: 'Defensa Petrov',
        risk: 'Nada',
        theme: 'Jaque a la descubierta',
        caution:
          'Las negras tienen una defensa sencilla y conocida. No cuentes con esto contra quien juega de verdad la Petrov: es una trampa contra la imitación, no contra la teoría.',
        e1: {
          say: 'La Petrov: las negras responden a un caballo con un caballo. La idea es buena, pero copiar una jugada de más cuesta la dama.',
        },
        e2: {
          say: 'Peón de rey.',
          instruction: 'Juega e4',
        },
        e3: {
          say: 'Caballo a f3. Responden caballo a f6: no defienden su peón, atacan el tuyo.',
          instruction: 'Juega el caballo a f3',
        },
        e4: {
          say: 'Toma en e5. Tendrán la tentación de retomar simétricamente.',
          instruction: 'Toma en e5 con el caballo',
        },
        e5: {
          say: 'Y han tomado en e4. Es el error clásico: los dos caballos están en el centro, pero te toca a ti.',
        },
        e6: {
          say: 'Dama a e2. Se coloca en la columna del rey negro, con tu propio caballo en medio, que es justo lo que quieres.',
          instruction: 'Juega la dama a e2',
          hint: 'Alinea tu dama con su rey en la columna e.',
        },
        e7: {
          say: 'Retiran el caballo a f6. Ahora lo único que hay entre tu dama y su rey es tu caballo de e5. Si se mueve, es jaque.',
        },
        e8: {
          say: 'Caballo a c6. Jaque a la descubierta, y al llegar el caballo ataca a su dama.',
          instruction: 'Juega el caballo a c6',
          hint: 'El caballo de e5 se va atacando a la dama de d8 y descubre el jaque de tu dama.',
        },
        e9: {
          say: 'Tienen que responder al jaque. La dama sigue colgada.',
          instruction: 'Toma la dama de d8',
        },
        e10: {
          say: 'Una dama por un caballo. El mecanismo que hay que recordar: una pieza que se va descubriendo jaque puede ir a cualquier sitio, incluso a una casilla defendida.',
        },
        e11: {
          say: 'Llevas las negras. Tu caballo está en e4, su dama en e2, y tu rey está detrás. Retirar el caballo pierde la dama.',
        },
        e12: {
          say: 'Dama a e7. Pones tu dama delante de tu rey: ahora, si su caballo se va, no hay descubierta sobre el rey, solo un cambio de damas.',
          instruction: 'Juega la dama a e7',
          hint: 'No muevas el caballo. Protege la columna e de otra manera.',
        },
        e13: {
          say: 'Tienen que retirarse, recuperas el peón y la partida está igualada. Recuerda: cuando una dama lejana clava tu pieza, la respuesta suele ser interponer tu propia dama, no huir.',
        },
      },
      'piege-mortimer': {
        title: 'La trampa Mortimer',
        summary:
          'Retiras a propósito un caballo desarrollado para ofrecer un peón. Quien lo toma pierde una pieza.',
        opening: 'Apertura Española',
        risk: 'Un peón y un tiempo',
        theme: 'Ataque doble con jaque',
        caution:
          'Retirar el caballo a e7 es objetivamente una mala jugada: pierdes un tiempo y tapas tu propio alfil. Si las blancas no aceptan, simplemente estás peor.',
        e1: {
          say: 'La trampa Mortimer te pide una jugada fea: retirar un caballo desarrollado para ofrecer un peón que no se puede tomar.',
        },
        e2: {
          say: 'Una Española normal. Responde en el centro.',
          instruction: 'Juega e5',
        },
        e3: {
          say: 'Defiende tu peón.',
          instruction: 'Juega el caballo a c6',
        },
        e4: {
          say: 'Alfil a b5. Desarrolla el caballo de rey.',
          instruction: 'Juega el caballo a f6',
        },
        e5: {
          say: 'Juegan d3, tranquilamente. Mira bien: la casilla d2 está vacía ahora, y la diagonal a5-e1 llega hasta su rey. Toda la trampa está ahí.',
        },
        e6: {
          say: 'Retira tu caballo de c6 a e7. Abandonas el peón de e5. Es a propósito.',
          instruction: 'Juega el caballo de c6 a e7',
          hint: 'El caballo que se retira es el de c6, no el de f6.',
        },
        e7: {
          say: 'Han tomado el peón. Juega c6: atacas su alfil y, sobre todo, abres el camino de tu dama a a5.',
          instruction: 'Juega c6',
          hint: 'El peón de c7 avanza una casilla y ataca al alfil de b5.',
        },
        e8: {
          say: 'El alfil se retira a c4, y b5 queda libre. Dama a a5: jaque, y mira al caballo de e5 por la quinta fila.',
          instruction: 'Juega la dama a a5, con jaque',
        },
        e9: {
          say: 'Se cubren con el caballo en c3. Toma el caballo de e5.',
          instruction: 'Toma en e5 con la dama',
        },
        e10: {
          say: 'Una pieza por un peón. La jugada que lo hace posible es su d3: sin ella, a5 no daba jaque, y la trampa no existía.',
        },
        e11: {
          say: 'Llevas las blancas. El caballo negro acaba de retirarse a e7 y el peón de e5 es gratis. No lo tomes.',
        },
        e12: {
          say: 'Enroca. Ignoras el peón envenenado y pones a tu rey a salvo: lo que te acaban de regalar las negras es un tiempo, no un peón.',
          instruction: 'Haz el enroque corto',
          hint: 'El peón de e5 es un cebo. Haz la jugada más sana de la posición.',
        },
        e13: {
          say: 'Tu rey está seguro, su caballo ha perdido dos jugadas, y el peón de e5 caerá más tarde en buenas condiciones. La regla: un peón ofrecido con una jugada que parece mala casi siempre está envenenado.',
        },
      },
      'piege-siberien': {
        title: 'La trampa siberiana',
        summary:
          'Contra el Gambito Smith-Morra, tu dama y un caballo se citan en h2. El mate llega en la jugada diez.',
        opening: 'Siciliana, Gambito Smith-Morra',
        risk: 'Nada: ya tienes un peón de más',
        theme: 'Mate de dama apoyada',
        caution:
          'La trampa solo salta si las blancas juegan h3 en la jugada nueve. Quien conoce el Smith-Morra juega g3 y no consigues nada, pero conservas tu peón.',
        e1: {
          say: 'El Gambito Smith-Morra: las blancas dan un peón por desarrollo. La trampa siberiana castiga a quien lo juega sin conocerlo.',
        },
        e2: {
          say: 'La Siciliana.',
          instruction: 'Juega c5',
        },
        e3: {
          say: 'Empujan d4. Toma.',
          instruction: 'Toma en d4 con el peón c',
        },
        e4: {
          say: 'Y ahí está el gambito: c3, que ofrece un segundo peón para abrir líneas. Lo aceptamos.',
        },
        e5: {
          say: 'Toma en c3.',
          instruction: 'Toma en c3 con el peón d',
        },
        e6: {
          say: 'Retoman con el caballo. Desarrolla el tuyo.',
          instruction: 'Juega el caballo a c6',
        },
        e7: {
          say: 'Juega e6. Sólido, y libera tu alfil de rey.',
          instruction: 'Juega e6',
        },
        e8: {
          say: 'Su alfil llega a c4. Dama a c7: se coloca en la diagonal que va directa a h2, detrás de su futuro rey enrocado.',
          instruction: 'Juega la dama a c7',
          hint: 'La dama sale a c7, en la diagonal c7-h2.',
        },
        e9: {
          say: 'Enrocan. Desarrolla el caballo de rey.',
          instruction: 'Juega el caballo a f6',
        },
        e10: {
          say: 'Dama a e2 para ellas. Ahora el cebo: caballo a g4. Defiende la casilla h2, adonde quiere ir tu dama.',
          instruction: 'Juega el caballo a g4',
          hint: 'El caballo de f6 salta a g4. Mira qué casilla defiende al llegar.',
        },
        e11: {
          say: 'Juegan h3 para echarlo. Es el error: el peón deja h2, y a tu dama le basta con aterrizar ahí, siempre que ganes un tiempo.',
        },
        e12: {
          say: 'Caballo a d4. No te retiras: atacas a su dama y ganas exactamente el tiempo que necesitas.',
          instruction: 'Juega el caballo de c6 a d4',
          hint: 'El caballo de c6 salta a d4 y ataca a la dama de e2.',
        },
        e13: {
          say: 'Toman tu caballo. Dama a h2: el caballo de g4 la defiende, el rey no puede tomarla. Mate.',
          instruction: 'Juega la dama a h2',
        },
        e14: {
          say: 'Bastan dos piezas, si una defiende la casilla donde aterriza la otra. Es el patrón más rentable del ajedrez, y lo verás en todas partes.',
        },
        e15: {
          say: 'Llevas las blancas. Su caballo acaba de caer en g4 y su dama mira a h2. h3 pierde en el acto.',
        },
        e16: {
          say: 'Juega g3. El peón se mete en la diagonal c7-h2: la dama se queda sin camino, y la trampa deja de existir.',
          instruction: 'Juega g3',
          hint: 'No eches al caballo. Corta la diagonal de la dama.',
        },
        e17: {
          say: 'La amenaza está muerta y puedes seguir con tu gambito. Recuerda la respuesta general: contra una batería de dama y pieza, tapar la línea es mejor que perseguir la pieza.',
        },
      },
      'piege-francaise-avance': {
        title: 'La trampa de la Francesa del Avance',
        summary:
          'Atacas el peón de d4 tres veces. Si desarrollan el alfil a d3, la cadena se derrumba y ganas un peón.',
        opening: 'Defensa Francesa, Variante del Avance',
        risk: 'Nada',
        theme: 'Defensor sobrecargado',
        caution:
          'Esta trampa gana un peón, no una pieza. A cambio aparece constantemente, y la jugada perdedora Ad3 es de lo más natural.',
        e1: {
          say: 'La Francesa del Avance. Las blancas cierran el centro, y toda la partida gira en torno a un solo peón: el de d4.',
        },
        e2: {
          say: 'La Francesa empieza con e6.',
          instruction: 'Juega e6',
        },
        e3: {
          say: 'Y d5, para disputar el centro.',
          instruction: 'Juega d5',
        },
        e4: {
          say: 'Empujan e5 y cierran el centro. Su peón de e5 lo defiende d4, y d4 es el verdadero objetivo de toda la variante.',
        },
        e5: {
          say: 'Ataca la base: c5.',
          instruction: 'Juega c5',
        },
        e6: {
          say: 'Defienden con c3. Añade un atacante: caballo a c6.',
          instruction: 'Juega el caballo a c6',
        },
        e7: {
          say: 'Y el tercero: dama a b6. El peón de d4 está atacado tres veces y defendido dos.',
          instruction: 'Juega la dama a b6',
          hint: 'La dama sale a b6, en la diagonal que apunta a d4 y f2.',
        },
        e8: {
          say: 'Aquí está el error: alfil a d3. Parece desarrollo, pero le quita la casilla al caballo de b1 y no defiende nada en d4.',
        },
        e9: {
          say: 'Toma en d4.',
          instruction: 'Toma en d4 con el peón c',
        },
        e10: {
          say: 'Retoman con el peón c. Toma otra vez, con el caballo.',
          instruction: 'Toma en d4 con el caballo',
          hint: 'El caballo de c6 captura en d4, aunque lo retomen enseguida.',
        },
        e11: {
          say: 'Y retomas con la dama. Aterriza en d4 y de paso ataca al alfil de d3.',
          instruction: 'Toma en d4 con la dama',
        },
        e12: {
          say: 'Un peón limpio, y su alfil todavía tiene que moverse. El mecanismo: cuenta los atacantes y los defensores de un peón, y golpea en cuanto la cuenta se incline.',
        },
        e13: {
          say: 'Llevas las blancas. El peón de d4 está atacado tres veces. Ad3 pierde un peón. Encuentra la jugada que mantiene la cuenta.',
        },
        e14: {
          say: 'Alfil a e2. Modesta, pero deja d3 para el caballo y no le quita ningún defensor a d4.',
          instruction: 'Juega el alfil a e2',
          hint: 'Sale el alfil de f1, pero no a la casilla que parece más activa.',
        },
        e15: {
          say: 'La cuenta aguanta y la posición sigue siendo jugable. Recuerda: en una estructura cerrada, la casilla más activa no siempre es la buena; decide el número de defensores.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'La trampa del Gambito de Dama Aceptado',
        summary:
          'Las negras toman tu peón de c4 e intentan conservarlo con b5. Dos jugadas después tomas su torre.',
        opening: 'Gambito de Dama Aceptado',
        risk: 'Un peón',
        theme: 'Gran diagonal abierta',
        caution:
          'La trampa solo salta si las negras juegan b5 y luego retoman en b5 con el peón c. Quien juega bien devuelve el peón y no pasa nada.',
        e1: {
          say: 'El Gambito de Dama: ofreces el peón de c4. Tomarlo es perfectamente jugable; intentar conservarlo, no.',
        },
        e2: {
          say: 'Empezamos con d4.',
          instruction: 'Juega d4',
        },
        e3: {
          say: 'Y c4, el gambito. Lo toman.',
          instruction: 'Juega c4',
        },
        e4: {
          say: 'Juega e3, con calma. Preparas recuperar el peón con tu alfil, y esperas a ver si intentan conservarlo.',
          instruction: 'Juega e3',
          hint: 'Una modesta jugada de peón que abre la diagonal del alfil de f1.',
        },
        e5: {
          say: 'Y ahí está b5. Quieren conservar el peón a toda costa. Mira lo que acaba de pasar: la casilla b7 está vacía, y la gran diagonal llega hasta su torre de a8.',
        },
        e6: {
          say: 'a4. Atacas la cadena por la base.',
          instruction: 'Juega a4',
        },
        e7: {
          say: 'Defienden con c6. Toma en b5.',
          instruction: 'Toma en b5 con el peón a',
        },
        e8: {
          say: 'Retoman con el peón c, y ese es el error decisivo. Ahora también está vacía la casilla c6: la diagonal f3-a8 queda completamente despejada.',
        },
        e9: {
          say: 'Dama a f3. Mira a la torre de a8 de una punta a otra del tablero.',
          instruction: 'Juega la dama a f3',
          hint: 'La dama sale a f3, en la diagonal que pasa por e4, d5, c6 y b7.',
        },
        e10: {
          say: 'Se cubren con el caballo en c6, pero nada lo defiende. Tómalo con jaque.',
          instruction: 'Toma en c6 con la dama',
        },
        e11: {
          say: 'Se cubren con el alfil en d7. Toma la torre.',
          instruction: 'Toma en a8 con la dama',
        },
        e12: {
          say: 'Una torre por un peón. La lección vale para todos los gambitos: el problema no es el peón que has tomado, es la serie de jugadas de peón que inventas para conservarlo.',
        },
        e13: {
          say: 'Llevas las negras, tienes el peón de c4, y las blancas juegan a4. Defender con c6 abrirá la diagonal. Hay algo mucho mejor.',
        },
        e14: {
          say: 'Juega e6. Sueltas el peón y te desarrollas: así se ha jugado siempre el Gambito de Dama Aceptado.',
          instruction: 'Juega e6',
          hint: 'Deja de defender el peón. Abre tu alfil de rey.',
        },
        e15: {
          say: 'Recuperan su peón, tú tienes una posición sana, y tu torre de a8 sigue ahí. Un peón devuelto en el momento justo vale más que un peón conservado en el equivocado.',
        },
      },
      'piege-ecossaise': {
        title: 'La trampa de la Escocesa',
        summary:
          'Cambian en c6 demasiado pronto. Tu dama ataca a la vez f2 y el caballo, y sales con un peón de más y su rey atascado en el centro.',
        opening: 'Apertura Escocesa',
        risk: 'Nada',
        theme: 'Ataque doble de dama',
        caution:
          'Esta trampa gana un peón y les quita el enroque, no una pieza. Las blancas tienen una defensa mejor que la que se muestra aquí: la ganancia es modesta, pero real.',
        e1: {
          say: 'La Escocesa abre el centro muy pronto. Eso da juego a los dos bandos, y deja una casilla frágil: f2.',
        },
        e2: {
          say: 'Responde en el centro.',
          instruction: 'Juega e5',
        },
        e3: {
          say: 'Defiende tu peón.',
          instruction: 'Juega el caballo a c6',
        },
        e4: {
          say: 'Empujan d4, la Escocesa. Toma.',
          instruction: 'Toma en d4 con el peón e',
        },
        e5: {
          say: 'Retoman con el caballo. Alfil a c5: sale apuntando a f2, la casilla más débil de su campo.',
          instruction: 'Juega el alfil a c5',
        },
        e6: {
          say: 'Y aquí está el error: cambian en c6. Parece inofensivo, pero abandona la defensa de f2 y deja un caballo sin protección.',
        },
        e7: {
          say: 'Dama a f6. Ataca f2 y el caballo de c6 en una sola jugada.',
          instruction: 'Juega la dama a f6',
          hint: 'La dama sale a f6: mira la columna f y la sexta fila.',
        },
        e8: {
          say: 'Defienden f2 con la dama en d2. El caballo de c6 se ha quedado sin ninguna defensa, pero hay algo mejor que tomarlo.',
        },
        e9: {
          say: 'Toma en f2 con jaque. Entregas tu dama, y sabes lo que recuperas.',
          instruction: 'Toma en f2 con la dama, con jaque',
          hint: 'Cuenta las piezas que van a caer antes de juzgar la jugada.',
        },
        e10: {
          say: 'Retoman. Alfil a f2, jaque otra vez, y esta vez te llevas su dama.',
          instruction: 'Toma en f2 con el alfil',
        },
        e11: {
          say: 'El rey retoma. Y ahora recuperas el caballo de c6.',
          instruction: 'Toma en c6 con el peón d',
        },
        e12: {
          say: 'Suma: un peón de más, y su rey en el centro, sin poder enrocar nunca más. Es poco y es mucho: a este nivel, un rey que no enroca a menudo pierde solo.',
        },
        e13: {
          say: 'Llevas las blancas, con el caballo en d4 y el alfil negro en c5. Cambiar en c6 regala un peón. Mejor desarróllate.',
        },
        e14: {
          say: 'Alfil a e3. Defiendes tu caballo de d4, refuerzas f2 indirectamente y ofreces cambiar el alfil que te molesta.',
          instruction: 'Juega el alfil a e3',
          hint: 'Desarrolla el alfil de dama apoyando el caballo de d4.',
        },
        e15: {
          say: 'La dama negra llega a f6, pero f2 aguanta y no cuelga nada. Recuerda: un cambio que «simplifica» suele ser un tiempo regalado; mira qué deja de defender.',
        },
      },
    },
    repertoire: {
      title: 'Entender las aperturas',
      description:
        'Las seis aperturas que más vas a encontrar, explicadas por sus ideas y no por sus variantes. El objetivo: saber qué hacer en la jugada 8, incluso si el rival no ha jugado lo del libro.',
      italienne: {
        title: 'La Apertura Italiana',
        summary: 'La más antigua, la más natural. Todas las piezas hacia el centro, sin rodeos.',
        e1: {
          say: 'La Italiana es el desarrollo más directo que existe. Peón al centro, caballo, alfil. Tres jugadas, tres principios respetados.',
        },
        e2: {
          say: 'Empieza por el peón de rey.',
          instruction: 'Juega e4',
        },
        e3: {
          say: 'Caballo a f3. Ataca el peón de e5 y apunta al centro.',
          instruction: 'Juega el caballo a f3',
        },
        e4: {
          say: 'Y ahora la jugada que da nombre a la apertura: alfil a c4. Apunta a f7, la casilla más débil del campo negro mientras el rey no se haya enrocado.',
          instruction: 'Juega el alfil a c4',
          hint: 'El alfil de f1 sale por la diagonal hasta c4.',
        },
        e5: {
          say: 'Esta es la posición típica. Los dos bandos tienen un peón en el centro, un caballo y un alfil fuera. Es el Giuoco Piano, «el juego tranquilo».',
        },
        e6: {
          say: 'La idea de las blancas a partir de aquí: enrocar, jugar c3 y d4 para montar un gran centro de peones. La de las negras: lo mismo en espejo, con c6 y d5.',
        },
        e7: {
          say: 'La trampa que hay que conocer: no juegues nunca la dama a h5 esperando un mate rápido. Las negras paran y persiguen a la dama mientras se desarrollan. Pierdes tres tiempos, ellas ganan tres.',
        },
      },
      espagnole: {
        title: 'La Apertura Española',
        summary: 'La apertura más jugada al máximo nivel desde hace ciento cincuenta años.',
        e1: {
          say: 'El mismo comienzo que la Italiana, pero el alfil va a b5 en vez de a c4. Ese pequeño cambio transforma toda la partida.',
        },
        e2: {
          say: 'Juega el alfil a b5. Ataca al caballo de c6, que defiende el peón de e5.',
          instruction: 'Juega el alfil a b5',
        },
        e3: {
          say: 'Las negras responden casi siempre a6 para echar al alfil. Es la jugada de Morphy, y es una pregunta: ¿el alfil toma o se retira?',
        },
        e4: {
          say: 'Tomar en c6 deja a las negras con peones doblados, pero con la pareja de alfiles: es la Variante del Cambio, jugable y sencilla. Retirarse a a4 mantiene la tensión: es la línea principal, la que han jugado todos los campeones del mundo.',
        },
        e5: {
          say: 'La idea profunda de la Española: la amenaza contra c6 no es inmediata, porque tomar enseguida el peón de e5 pierde una pieza en d4. Es una presión **a largo plazo** que incomoda a las negras durante veinte jugadas.',
        },
        e6: {
          say: 'Quédate sobre todo con esto: en la Española, las blancas juegan despacio. c3, d3, Cbd2, Cf1, Cg3: el caballo da toda la vuelta al tablero para unirse al ataque. Se llama la maniobra española.',
        },
      },
      sicilienne: {
        title: 'La Defensa Siciliana',
        summary: 'La respuesta más combativa a 1.e4. Desequilibrada desde la primera jugada.',
        e1: {
          say: 'Contra 1.e4, la Siciliana responde c5. No e5, que da un juego simétrico: c5, que crea un desequilibrio inmediato.',
        },
        e2: {
          say: 'Juega c5. Esta sola jugada abre la puerta a miles de variantes, pero la idea de fondo es siempre la misma.',
          instruction: 'Juega el peón a c5',
        },
        e3: {
          say: '¿Por qué c5 y no e5? Porque el peón c ataca d4 sin tapar la diagonal del alfil negro, y sobre todo porque, tras el cambio en d4, las negras se quedan con dos peones centrales contra uno.',
        },
        e4: {
          say: 'Después de d4 cxd4, las blancas retoman con el caballo. Mira la estructura: las negras han cambiado un peón de flanco por un peón central. Es una pequeña ganancia permanente.',
        },
        e5: {
          say: 'A cambio, las blancas van por delante en desarrollo y tienen la columna d abierta. La Siciliana es una apuesta: material estructural contra tiempo.',
        },
        e6: {
          say: 'Las blancas suelen atacar en el flanco de rey y las negras en el de dama, por la columna c. Son dos carreras paralelas, y por eso estas partidas son tan agudas.',
        },
        e7: {
          say: 'Si estás empezando, recuerda solo esto: juega c5, d6, Cf6, Cc6, e6, luego Ae7 y enroca. Es el esquema Scheveningen, y aguanta contra todo.',
        },
      },
      francaise: {
        title: 'La Defensa Francesa',
        summary: 'Sólida como una roca, con un único defecto… y un plan para corregirlo.',
        e1: {
          say: 'La Francesa responde e6 a 1.e4. Una jugada modesta, que prepara d5 para disputar el centro de inmediato.',
        },
        e2: {
          say: 'Juega e6. Una jugada tranquila, pero que prepara la verdadera respuesta para la siguiente.',
          instruction: 'Juega el peón a e6',
        },
        e3: {
          say: 'Y ahora d5, la verdadera jugada de la Francesa: las negras atacan de frente el centro blanco.',
          instruction: 'Juega el peón a d5',
        },
        e4: {
          say: 'La estructura es muy sólida: dos peones que se defienden entre sí. Pero tiene un defecto famoso: el alfil de casillas blancas queda encerrado detrás de sus propios peones de e6 y d5.',
        },
        e5: {
          say: 'Lo llaman el «alfil malo de la Francesa». Todo el plan de las negras consiste en encontrarle una salida: con b6 y Aa6, o empujando f6 para abrir la diagonal.',
        },
        e6: {
          say: 'El otro plan de las negras, sistemático: atacar la base de la cadena de peones blanca con c5. En la Francesa, c5 llega tarde o temprano casi siempre.',
        },
      },
      'gambit-dame': {
        title: 'El Gambito de Dama',
        summary:
          'Un peón ofrecido que en realidad no se ofrece. La apertura más sólida después de 1.d4.',
        e1: {
          say: 'Después de 1.d4 d5, las blancas juegan c4. Se le llama gambito, pero es un abuso de lenguaje: el peón no se regala de verdad.',
        },
        e2: {
          say: 'Juega c4, atacando el peón de d5 por el costado. Eso es el Gambito de Dama.',
          instruction: 'Juega el peón a c4',
        },
        e3: {
          say: 'Si las negras toman en c4, las blancas recuperan el peón sin esfuerzo con e3 y luego Axc4. Mientras tanto habrán ocupado el centro. Así que tomar no es ganar un peón, es ceder el centro.',
        },
        e4: {
          say: 'La verdadera pregunta para las negras es: ¿cómo defender d5? Con e6 es el Gambito de Dama Rehusado, sólido pero que encierra al alfil. Con c6 es la Eslava, que mantiene libre al alfil.',
        },
        e5: {
          say: 'El plan de las blancas en todas estas líneas es el mismo: Cc3, Cf3, Ag5 para clavar, e3, Ad3, enroque y luego empujar e4 en el momento justo para abrir el centro.',
        },
        e6: {
          say: 'Recuerda el principio general de 1.d4: estas partidas son más lentas que las de 1.e4. Se maniobra, se mejoran las piezas y la ventaja se construye en veinte jugadas en vez de diez.',
        },
      },
      'est-indienne': {
        title: 'La Defensa India de Rey',
        summary: 'Dejarle el centro al rival… para destruirlo mejor después.',
        e1: {
          say: 'La India de Rey pone del revés todo lo aprendido: las negras dejan a propósito que las blancas ocupen todo el centro.',
        },
        e2: {
          say: 'Primero, caballo a f6.',
          instruction: 'Juega el caballo a f6',
        },
        e3: {
          say: 'Luego g6, para preparar el fianchetto del alfil.',
          instruction: 'Juega el peón a g6',
        },
        e4: {
          say: 'Y el alfil a g7. Barre la gran diagonal, directo hacia el centro y el flanco de dama blanco.',
          instruction: 'Juega el alfil a g7',
        },
        e5: {
          say: 'Esta es la idea: el alfil de g7 y el caballo de f6 presionan el centro blanco a distancia. Las negras no lo ocupan, le apuntan.',
        },
        e6: {
          say: 'El plan clásico de las negras: enrocar, jugar d6 y luego e5 para golpear el centro. Si las blancas cierran con d5, las negras lanzan f5, f4, g5 y atacan al rey. Son de las partidas más violentas del ajedrez.',
        },
        e7: {
          say: 'Cuidado: es una apertura exigente. Te pide esperar mientras el rival construye, sin perder la calma. Tómala solo cuando te sientas a gusto en posiciones cerradas.',
        },
      },
    },
    ouverture: {
      title: 'Abrir bien',
      description:
        'Bastan tres principios para jugar correctamente las diez primeras jugadas de cualquier partida, sin aprender ni una variante de memoria.',
      'principes-ouverture': {
        title: 'Los tres principios',
        summary: 'Centro, desarrollo, seguridad del rey. Todo lo demás se deduce de ahí.',
        e1: {
          say: 'La apertura tiene tres objetivos, y solo tres. Ocupar el centro. Sacar las piezas. Poner al rey a salvo. Si tus diez primeras jugadas sirven a esos tres fines, estás jugando bien.',
        },
        e2: {
          say: 'Primer principio: el centro. Avanza dos casillas un peón central. Juega e4.',
          instruction: 'Juega el peón a e4',
          hint: 'El peón de e2 avanza dos casillas.',
        },
        e3: {
          say: 'Excelente. Ese peón controla d5 y f5, y libera la diagonal de tu alfil y la de tu dama. Una jugada, tres beneficios.',
        },
        e4: {
          say: 'Segundo principio: el desarrollo. Saca una pieza menor hacia el centro. El caballo a f3 es la jugada más natural: ya ataca el peón de e5.',
          instruction: 'Juega el caballo a f3',
          hint: 'El caballo de g1 salta a f3.',
        },
        e5: {
          say: 'Sigue así: saca el alfil. En c4 apunta a f7, el punto más débil del bando negro al principio de la partida.',
          instruction: 'Juega el alfil a c4',
          hint: 'El alfil de f1 sale por la diagonal.',
        },
        e6: {
          say: 'Tercer principio: la seguridad. Tus dos piezas del flanco de rey ya han salido, así que puedes enrocar. Hazlo ahora.',
          instruction: 'Haz el enroque corto',
          hint: 'Toma el rey y ponlo en g1.',
        },
        e7: {
          say: 'En cuatro jugadas tienes un peón en el centro, dos piezas desarrolladas y el rey a salvo. Es una apertura perfecta, y no has aprendido nada de memoria.',
        },
      },
      'erreurs-ouverture': {
        title: 'Los cuatro errores clásicos',
        summary: 'Lo que hace todo el mundo al empezar, y por qué sale tan caro.',
        e1: {
          say: 'Error número uno: sacar la dama demasiado pronto. Es tentador, es poderosa. Veamos qué pasa.',
        },
        e2: {
          say: 'Las blancas juegan la dama a h5. Amenaza mate en f7, pero las negras lo paran fácilmente y luego la persiguen mientras desarrollan sus piezas ganando tiempo.',
        },
        e3: {
          say: 'Las negras sacan un caballo a la vez que defienden. Ellas se desarrollan, las blancas no. Cada jugada que persigue a la dama les hace ganar un tiempo.',
        },
        e4: {
          say: 'Error número dos: mover dos veces la misma pieza en la apertura. Cada jugada debería sacar una pieza **nueva**. Hay ocho piezas que desarrollar y solo unas diez jugadas para hacerlo.',
        },
        e5: {
          say: 'Error número tres: jugadas de peón inútiles en los flancos. a3 y h3 no desarrollan nada, no ocupan el centro y debilitan un poco la posición. Dos jugadas perdidas.',
        },
        e6: {
          say: 'Error número cuatro: mover el rey. No solo se queda en el centro, sino que pierde para siempre el derecho a enrocar. La partida será muy incómoda.',
        },
        e7: {
          say: 'Recuerda solo esto: una pieza nueva en cada jugada, hacia el centro, y el enroque antes de la jugada diez. Con eso evitarás el ochenta por ciento de las malas aperturas.',
        },
      },
    },
    milieu: {
      title: 'El medio juego',
      description:
        'Las piezas están fuera, el rey está a salvo… ¿y ahora qué? Así se encuentra un plan en vez de jugar al azar.',
      'colonnes-ouvertes': {
        title: 'Las columnas abiertas',
        summary: 'Una columna sin peones es una autopista. Pertenece a las torres.',
        e1: {
          say: 'Una columna abierta es una columna sin ningún peón, ni blanco ni negro. Aquí acaba de abrirse la columna d: es la vía de entrada al campo enemigo.',
        },
        e2: {
          say: 'Pon ahí tu torre. En el medio juego y en el final, una torre en una columna abierta vale mucho más que una torre atascada detrás de sus peones.',
          instruction: 'Juega una torre a d1',
          hint: 'Lleva una de tus torres a d1, detrás de tu dama.',
        },
        e3: {
          say: 'El principio va más lejos: dos torres dobladas en la misma columna abierta son casi irresistibles. Y una torre que llega a la séptima fila devora allí los peones.',
        },
        e4: {
          say: 'Cuando no hay ninguna columna abierta, busca una **semiabierta**: sin ningún peón tuyo, pero con uno enemigo. Ese peón se convierte en un blanco fijo.',
        },
      },
      'avant-poste': {
        title: 'El puesto avanzado',
        summary: 'Una casilla avanzada donde tu caballo es intocable. El sueño de toda pieza.',
        e1: {
          say: 'Un puesto avanzado es una casilla en campo enemigo, protegida por uno de tus peones, que ningún peón enemigo podrá atacar jamás.',
        },
        e2: {
          say: 'Aquí el caballo de e5 está en un puesto avanzado: ningún peón negro podrá echarlo nunca, porque los peones negros de las columnas d y f ya han pasado de largo o no están. Se quedará ahí toda la partida.',
        },
        e3: {
          say: 'Un caballo en un puesto avanzado, en el corazón del campo enemigo, vale a menudo una torre. Busca esas casillas sistemáticamente: aparecen en cuanto un rival avanza sus peones.',
        },
      },
      'securite-roi': {
        title: 'La seguridad del rey',
        summary: 'Tres peones intactos delante de él, o llega el ataque.',
        e1: {
          say: 'Un rey enrocado con sus tres peones intactos delante es muy difícil de atacar. Esa es la estructura que hay que conservar.',
        },
        e2: {
          say: 'Cada peón que avanza delante del rey crea una debilidad permanente. Aquí g6 ha debilitado las casillas f6 y h6, y sobre todo la gran diagonal.',
        },
        e3: {
          say: 'Una regla sencilla: no avances los peones de delante de tu rey salvo que te obliguen, o para abrir una casilla de escape. Cada avance es una puerta que abres.',
        },
        e4: {
          say: 'Y su consecuencia: cuando ataques a un rey, cuenta sus defensores. Si tienes más piezas atacantes que defensores hay a su alrededor, lanza el ataque. Si no, mejora primero tus piezas.',
        },
      },
    },
    finale: {
      title: 'Los finales',
      description:
        'Pocas piezas, muchísima precisión. Aquí se ganan las partidas igualadas, y aquí la mayoría de los jugadores de club nunca ha aprendido nada.',
      'roi-actif': {
        title: 'El rey se convierte en una pieza',
        summary: 'Se ha escondido toda la partida. En el final, va al frente.',
        e1: {
          say: 'Mientras haya damas en el tablero, el rey se esconde. En cuanto desaparecen, todo cambia: el rey se vuelve una pieza de ataque, más o menos tan fuerte como un caballo.',
        },
        e2: {
          say: 'En el final, el primer reflejo es siempre el mismo: centraliza tu rey. Un rey en el centro llega a los dos flancos; un rey en su esquina siempre llega tarde.',
        },
        e3: {
          say: 'Camina con tu rey hacia el centro.',
          instruction: 'Avanza el rey',
          hint: 'El rey da un paso hacia el centro.',
        },
        e4: {
          say: 'Quien olvida activar su rey en el final pierde posiciones perfectamente defendibles. Es probablemente el error más caro a partir de 1200 Elo.',
        },
      },
      opposition: {
        title: 'La oposición',
        summary: 'El duelo de reyes que decide todos los finales de peones.',
        e1: {
          say: 'Dos reyes frente a frente, separados por una casilla: eso es la oposición. Y aquí está la paradoja: quien **tiene** que mover la pierde, porque está obligado a ceder terreno.',
        },
        e2: {
          say: 'Aquí juegan las blancas, así que la oposición la tienen las negras. El rey blanco tendrá que apartarse, y el rey negro avanzará.',
        },
        e3: {
          say: 'Por eso es decisiva. Rey y peón contra rey: si el rey que defiende mantiene la oposición delante del peón, la partida es tablas. Si la pierde, el peón pasa.',
        },
        e4: {
          say: 'La técnica para ganar: avanza tu **rey** antes que tu peón. El rey abre camino, el peón lo sigue. Avanzar primero el peón es el error clásico que convierte una victoria en tablas.',
        },
        e5: {
          say: 'Recuerda la fórmula: en un final de peones, el rey va primero. Siempre.',
        },
      },
      'regle-du-carre': {
        title: 'La regla del cuadrado',
        summary: 'Un vistazo basta para saber si un rey alcanza a un peón.',
        e1: {
          say: 'Tu peón de a2 quiere coronar. El rey negro de h4 está lejos. ¿Lo alcanza? Hay un truco para responder en un segundo, sin contar.',
        },
        e2: {
          say: 'Dibuja un cuadrado con un lado que vaya del peón a su casilla de promoción. Aquí, de a2 a a8: seis casillas. El cuadrado es, pues, de seis por seis, de a2 a f8.',
        },
        e3: {
          say: 'La regla: si el rey enemigo está **dentro** de ese cuadrado, o puede entrar en él, alcanza al peón. Si está fuera y te toca jugar, el peón pasa.',
        },
        e4: {
          say: 'Aquí el rey negro está en h4, fuera del cuadrado. Si avanzas el peón, nunca lo alcanzará. Una regla geométrica, sin ningún cálculo.',
        },
        e5: {
          say: 'Atención: el cuadrado se encoge con cada avance del peón, pero un peón que sale de su segunda fila puede avanzar dos casillas, así que entonces el cuadrado se cuenta desde la tercera fila.',
        },
      },
      'pion-passe': {
        title: 'El peón pasado',
        summary: 'Ya ningún peón enemigo puede detenerlo. En el final vale su peso en oro.',
        e1: {
          say: 'Un peón pasado es un peón que ningún peón enemigo puede ya detener: ni en su columna ni en las vecinas. Solo le queda correr.',
        },
        e2: {
          say: 'En el final, un peón pasado obliga a tu rival a dedicar una pieza a vigilarlo. Es una ventaja enorme, aunque no llegue a coronar nunca.',
        },
        e3: {
          say: 'Mejor todavía: el peón pasado **protegido**, apoyado por otro peón. Tu rival no puede ni capturarlo ni bloquearlo mucho tiempo con su rey.',
        },
        e4: {
          say: 'Y la regla de Tarrasch, que hay que recordar sí o sí: las torres van **detrás** de los peones pasados. Detrás del tuyo para empujarlo, detrás del de tu rival para frenarlo.',
        },
      },
      'finales-de-tours': {
        title: 'Los finales de torres',
        summary:
          'Philidor para salvar las tablas, Lucena para ganar. Las dos posiciones que hay que saber de memoria.',
        e1: {
          say: 'Casi la mitad de los finales son de torres, y dos posiciones te dan lo esencial. Esta es la primera, la posición de Philidor. Defiendes con las negras, con un peón de menos. Tu rey está delante del peón. Tu torre controla tu tercera fila, aquí la sexta: el rey blanco no puede avanzar.',
        },
        e2: {
          say: 'Las blancas solo tenían una forma de progresar: avanzar el peón. Pero ahora su rey ya no tiene refugio por delante. Es la señal: tu torre deja la sexta fila y baja hasta el fondo, para dar jaques por detrás.',
          instruction: 'Baja la torre hasta el fondo',
          hint: 'La torre baja por la columna b, lo más lejos posible del rey blanco: hasta b1.',
        },
        e3: {
          say: 'El rey blanco se acerca y amenaza mate en a8. Sin pánico: jaque por detrás.',
          instruction: 'Da jaque en la columna f',
          hint: 'La torre se desliza por la primera fila, de b1 a f1: jaque al rey blanco.',
        },
        e4: {
          say: 'Y sigues: jaque, jaque, jaque. El rey blanco no tiene dónde esconderse, su peón está ahora delante de él, no detrás. Si se aleja para huir de los jaques, el peón cae. Son tablas. Recuerda: tu torre en la sexta fila mientras el peón no haya llegado, y hasta el fondo en cuanto llegue.',
        },
        e5: {
          say: 'Segunda posición, la de Lucena. Esta vez atacas tú, con blancas. Tu peón está a un paso de coronar, con tu rey delante. Tu torre impide que el rey negro cruce la columna f. El problema: tu rey está encerrado. Si sale, la torre negra lo acosa a jaques.',
        },
        e6: {
          say: 'La respuesta se llama construir el puente. Antes de sacar el rey, sube la torre a la cuarta fila. Más tarde será un refugio.',
          instruction: 'Sube la torre a f4',
          hint: 'La torre va de f1 a f4, sin salir de la columna f.',
        },
        e7: {
          say: 'Ahora sale el rey.',
          instruction: 'Saca el rey a e7',
          hint: 'El rey va a e7, al lado de su peón, que sigue protegido.',
        },
        e8: {
          say: 'Jaque. Tu rey baja hacia tu torre, en zigzag, sin soltar nunca el peón.',
          instruction: 'Juega el rey a d6',
          hint: 'En d6, el rey sigue protegiendo el peón de d7.',
        },
        e9: {
          say: 'Otro jaque. El zigzag continúa.',
          instruction: 'Juega el rey a e6',
          hint: 'En e6, el rey sigue protegiendo el peón de d7.',
        },
        e10: {
          say: 'Uno más. Solo queda un paso.',
          instruction: 'Juega el rey a d5',
          hint: 'El rey va a d5. Justo detrás, la casilla d4 está en la fila de tu torre.',
        },
        e11: {
          say: 'Por eso esperaba tu torre en la cuarta fila. Ponla en medio: ese es el puente. Protegida por tu rey, detiene los jaques para siempre.',
          instruction: 'Interpón la torre en d4',
          hint: 'La torre se desliza de f4 a d4, entre tu rey y la torre negra.',
        },
        e12: {
          say: 'Se acabaron los jaques: el peón corona. Recuerda las dos ideas. Al defender, Philidor: torre en la sexta fila, y hasta el fondo en cuanto el peón avanza. Al atacar, Lucena: torre a la cuarta fila, luego sale el rey, y la torre hace el puente.',
        },
      },
    },
    tactique: {
      title: 'La táctica',
      description:
        'Los motivos que ganan material. Es el capítulo que más hace progresar por debajo de 1500: la mayoría de las partidas se pierden por una de estas cosas.',
      'piece-en-prise': {
        title: 'La pieza colgada',
        summary: 'La primera causa de partidas perdidas. Basta un reflejo de dos segundos.',
        e1: {
          say: 'Una pieza colgada es una pieza atacada que nadie defiende. Aquí, el peón negro de e5 está atacado por el caballo, y ninguna pieza negra lo protege.',
        },
        e2: {
          say: 'Tómalo. Es gratis.',
          instruction: 'Captura el peón de e5',
          hint: 'El caballo salta de f3 a e5.',
        },
        e3: {
          say: 'Ese es el reflejo que hay que adquirir. Antes de **cada** jugada, hazte dos preguntas. Una: ¿qué ataca mi rival? Dos: ¿qué deja sin defender?',
        },
        e4: {
          say: 'Cuidado, eso sí: aquí las negras han defendido el peón con el caballo de c6. Tomar sería ahora un simple cambio, no un regalo. Una pieza atacada **y defendida** no está colgada.',
        },
      },
      fourchette: {
        title: 'La horquilla',
        summary: 'Una pieza, dos blancos. No se puede salvar todo.',
        e1: {
          say: 'Una horquilla es una pieza que ataca a dos a la vez. El caballo es el campeón absoluto, porque salta y cuesta verlo venir.',
        },
        e2: {
          say: 'Mira: si el caballo llega a c7, ataca al mismo tiempo al rey de e8 y a la torre de a8.',
        },
        e3: {
          say: 'Te toca. El caballo está ahora en b5, a un salto de c7. Ponlo en esa casilla y observa lo que les pasa a las negras.',
          instruction: 'Juega el caballo a c7',
          hint: 'Desde b5 el caballo salta a c7: jaque al rey, y la torre queda atacada a la vez.',
        },
        e4: {
          say: 'El rey negro ha tenido que responder al jaque: no tenía elección, y esa es toda la fuerza de la horquilla real. Mientras se salva, abandona la torre. Tómala.',
          instruction: 'Toma la torre de a8',
          hint: 'El caballo de c7 va a comerse la torre de a8.',
        },
        e5: {
          say: 'Esta es la otra situación: la horquilla que **sufres**. Ese caballo negro de c6 está a un salto de e5 y de d4. Cada vez que un caballo enemigo se acerque a tus piezas, busca las casillas desde las que podría tocar dos.',
        },
        e6: {
          say: 'La horquilla más rentable es la que toca al rey: tu rival está **obligado** a responder al jaque, y la otra pieza cae. Es lo que se llama una horquilla real.',
        },
      },
      clouage: {
        title: 'La clavada',
        summary: 'Una pieza atrapada delante de otra más valiosa ya no puede moverse.',
        e1: {
          say: 'La clavada. Una pieza está atrapada delante de otra más valiosa: si se mueve, cae la otra.',
        },
        e2: {
          say: 'Juega el alfil a g5. Apunta al caballo de f6, y justo detrás de ese caballo está la dama negra en d8.',
          instruction: 'Juega el alfil a g5',
          hint: 'El alfil de c1 sube por la diagonal: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Ahí está la clavada. El caballo de f6 ya no puede moverse sin entregar la dama. Se ha convertido en un blanco inmóvil: puedes atacarlo cuantas veces quieras, no se escapará.',
        },
        e4: {
          say: 'Hay dos clases de clavada. La **relativa**, como el caballo delante de la dama: la pieza puede moverse legalmente, pero sale caro.',
        },
        e5: {
          say: 'Y la clavada **absoluta**: cuando detrás está el rey. Entonces la pieza no puede moverse en absoluto, sería ilegal. Aquí el caballo de c3 está clavado por la dama negra de b4.',
        },
        e6: {
          say: 'Un reflejo que conviene adquirir: cuando una pieza enemiga está clavada, atácala una vez más. No puede huir, y acabará cayendo.',
        },
      },
      enfilade: {
        title: 'La enfilada',
        summary: 'La clavada al revés: la pieza valiosa está delante, y tiene que moverse.',
        e1: {
          say: 'La enfilada es la clavada invertida: la pieza valiosa está delante y la menos valiosa detrás. Atacas la primera, tiene que apartarse, y te llevas la segunda.',
        },
        e2: {
          say: 'Aquí, rey negro en e8 y torre negra en d8, los dos en la misma fila. Una torre blanca que llega a esa fila da jaque al rey… y apunta a la torre de detrás.',
        },
        e3: {
          say: 'Lo mismo en una línea. La torre blanca de a1 apunta a la torre negra de d1, pero detrás está el rey blanco. Esto es lo que nunca debes permitir.',
        },
        e4: {
          say: 'En la práctica, se busca una enfilada siempre que dos piezas enemigas están alineadas: misma fila, misma columna, misma diagonal. Acostúmbrate a comprobar esas alineaciones en cada jugada.',
        },
      },
      decouverte: {
        title: 'El ataque a la descubierta',
        summary: 'Una pieza se aparta y destapa a otra. Dos amenazas en una jugada.',
        e1: {
          say: 'Mira esta alineación: la torre blanca en e1, el caballo en e5 y el rey negro en e8. Los tres en la columna e.',
        },
        e2: {
          say: 'El caballo tapa la línea de la torre. Pero si se aparta, la torre da jaque al instante. Y el caballo va adonde quiere: puede ir a capturar algo mientras tu rival se ocupa del jaque.',
        },
        e3: {
          say: 'Manda el caballo a c6: da jaque a la descubierta y además ataca desde su nueva casilla.',
          instruction: 'Juega el caballo a c6',
          hint: 'Cualquier salto del caballo libera la columna. Elige uno.',
        },
        e4: {
          say: 'Es la táctica más rentable del juego, porque tu rival solo puede responder a una amenaza a la vez, y un jaque siempre va primero.',
        },
        e5: {
          say: 'La cumbre del género es el jaque doble: el caballo da jaque **y** destapa la torre. Ahí ya no funciona ninguna defensa. Ni capturar ni interponer: el rey tiene que moverse, y punto.',
        },
      },
      'elimination-defenseur': {
        title: 'Eliminar al defensor',
        summary: '¿Una pieza bien defendida? Empieza por quitarle a su guardián.',
        e1: {
          say: 'El peón de e5 está defendido por el caballo de c6. Así que no puedes tomarlo sin más. Pero ¿qué pasa si ese caballo desaparece?',
        },
        e2: {
          say: 'Esa es toda la idea: en vez de atacar el blanco, vas a por su defensor. Cuando el guardián se ha ido, el blanco cae solo.',
        },
        e3: {
          say: 'Por eso la apertura española empieza con el alfil a b5: ataca al caballo de c6, que defiende el peón de e5. Es una amenaza indirecta, y da forma a toda la apertura.',
        },
        e4: {
          say: 'Cuando una pieza enemiga te estorbe, no te empeñes contra ella. Pregúntate más bien: ¿quién la protege? Y ataca a ese.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Jaques, capturas, amenazas',
        summary:
          'La rutina de tres preguntas que encuentra las jugadas ganadoras. Hazla antes de cada jugada.',
        e1: {
          say: 'Ya conoces los motivos. Lo difícil es verlos en una partida, donde nadie te avisa de que hay uno. Para eso existe una rutina de tres palabras: **jaques**, **capturas**, **amenazas**. En ese orden, de la jugada más forzada a la menos.',
        },
        e2: {
          say: 'Primera palabra: jaques. Enuméralos todos, incluso los que parecen absurdos. Tu dama tiene tres: en b3, en d5 y en d8. En d8 la capturan. En b3 no gana nada. ¿Y en d5?',
          instruction: 'Da el jaque que gana algo',
          hint: 'En d5, la dama toca al rey de g8 y, por la otra diagonal, a la torre de a8.',
        },
        e3: {
          say: 'El rey ha tenido que apartarse. Segunda palabra: capturas. ¿Qué está atacado y sin defender? La torre. Es tuya.',
          instruction: 'Toma la torre de a8',
          hint: 'La dama sube por la diagonal, de d5 a a8.',
        },
        e4: {
          say: 'Nueva posición. Haz la rutina. ¿Jaques? Ninguno. ¿Capturas? Tampoco. Queda la tercera palabra: amenazas. Busca la jugada que ataca dos cosas a la vez. Mira el alfil y el caballo negros, uno al lado del otro en la misma fila.',
        },
        e5: {
          say: 'Un simple peón puede atacarlos a los dos. ¿Cuál, y dónde?',
          instruction: 'Ataca el alfil y el caballo con un peón',
          hint: 'El peón de e4 avanza a e5: toca d6 y f6, y el peón de d4 lo protege.',
        },
        e6: {
          say: 'El caballo se ha salvado. El alfil no podía salvarse al mismo tiempo. Es tuyo.',
          instruction: 'Toma el alfil de d6',
          hint: 'El peón de e5 captura en diagonal, en d6.',
        },
        e7: {
          say: 'Esa es la rutina: jaques, capturas, amenazas. Primero las tuyas, luego las de tu rival. Al principio es lenta. A las pocas semanas lleva dos segundos, y dejan de escaparse las horquillas, a favor y en contra.',
        },
      },
      defendre: {
        title: 'Defenderse',
        summary: '¿Te atacan una pieza? Cuatro respuestas, para probar en orden.',
        e1: {
          say: 'Tu rival amenaza algo. Tienes cuatro formas de responder: tomar al atacante, tapar la línea, huir o contraatacar. Pruébalas en ese orden. Aquí, el caballo negro de c2 da jaque a tu rey y ataca tu torre de a1.',
        },
        e2: {
          say: 'Primera pregunta: ¿puedes tomar al atacante? Si tu rey huye, cae la torre. Pero tu dama toca al caballo.',
          instruction: 'Toma el caballo',
          hint: 'La dama de d1 está justo al lado del caballo de c2.',
        },
        e3: {
          say: 'Segunda respuesta: tapar. La torre negra te da jaque por tu primera fila. No puedes tomarla, y tu rey no tiene casilla. Hay que poner una pieza en medio.',
          instruction: 'Interpón el alfil en f1',
          hint: 'El alfil de d3 retrocede a f1. Si la torre lo toma, tu rey toma la torre.',
        },
        e4: {
          say: 'Tercera respuesta: huir. El peón de h6 ataca tu alfil de g5. Un peón vale un punto: defender el alfil no sirve, el cambio te costaría igualmente dos puntos. Ponlo a salvo.',
          instruction: 'Pon el alfil a salvo',
          hint: 'Retira el alfil, a h4 o f4 por ejemplo, o cámbialo por el caballo de f6. Pero no en h6: el peón de g7 lo tomaría.',
        },
        e5: {
          say: 'Cuarta respuesta, la más bonita: el contraataque. La dama negra ataca tu torre de a4. Podrías moverla. Pero busca antes una amenaza mayor que la suya: un jaque que además ataque otra cosa.',
          instruction: 'Contraataca con jaque',
          hint: 'El caballo salta a f6: jaque al rey, y toca la dama de d7.',
        },
        e6: {
          say: 'El rey ha tenido que ocuparse del jaque. La dama no ha tenido tiempo de tomar tu torre. Es tuya.',
          instruction: 'Toma la dama de d7',
          hint: 'El caballo de f6 salta a d7.',
        },
        e7: {
          say: 'Recuerda el orden: tomar, tapar, huir, contraatacar. Y sobre todo, ver la amenaza antes de que caiga. Es la rutina de la lección anterior, aplicada a tu rival: antes de cada jugada, pregúntate qué quiere hacer.',
        },
      },
      sacrifice: {
        title: 'El sacrificio',
        summary: 'Entregar material para obtener algo mejor: tiempo, líneas, un rey desnudo.',
        e1: {
          say: 'Un sacrificio es entregar material a propósito para conseguir otra cosa: abrir una línea, exponer a un rey, ganar tres tiempos de desarrollo.',
        },
        e2: {
          say: 'El sacrificio clásico en f7: el alfil se entrega para sacar al rey negro de su refugio. Tres puntos por un peón, pero el rey va a acabar en medio del tablero.',
        },
        e3: {
          say: '¿Cómo saber si un sacrificio es bueno? Cuenta lo que obtienes **en jugadas**, no en puntos. Si tu rival tiene que gastar tres jugadas en devolver su rey a casa, tienes tres jugadas de ventaja para acercar tus piezas.',
        },
        e4: {
          say: 'Una regla de prudencia para empezar: sacrifica solo si ves la continuación hasta el final. Un sacrificio que no puedes justificar no es un sacrificio, es una pieza de menos.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — aprender, jugar y progresar en ajedrez',
    ogTitle: 'Le Coup Parfait — el ajedrez, por fin explicado',
    androidApp: 'La aplicación Android',
    privacy: 'Política de privacidad',
    deleteAccount: 'Eliminar tu cuenta',
    installDesktop: 'Instalar en el ordenador',
    about: 'Acerca de',
    admin: 'Administración',
    friends: 'Amigos',
    analysis: 'Analizar una partida',
    sharedAnalysis: 'Una partida analizada',
    listen: 'Escuchar el programa',
    learn: 'Aprender',
    levelTest: 'Prueba de nivel',
    tier: 'Tu nivel',
    principles: 'Principios y lista de control',
    career: 'Carrera',
    leaderboard: 'Clasificación',
    community: 'Comunidad',
    signIn: 'Iniciar sesión',
    correspondence: 'Correspondencia',
    credits: 'Créditos y licencias',
    editor: 'Editor de posiciones',
    train: 'Entrenar',
    study: 'Estudio',
    studies: 'Estudios',
    endgames: 'Finales',
    glossary: 'Glosario',
    opponents: 'Los rivales artificiales',
    playFriend: 'Jugar contra alguien',
    playLichess: 'Contra alguien de Lichess',
    play: 'Jugar',
    local: 'En la misma pantalla',
    computer: 'Contra el ordenador',
    computerDesc: 'Veinticinco niveles, desde la primera jugada hasta el gran maestro.',
    liveGame: 'Partida en directo',
    lesson: 'Sesión de aprendizaje',
    watch: 'Ver una partida',
    watchSomeone: 'Partida de {pseudo}',
    forgotten: 'Contraseña olvidada',
    elo: 'Calculadora Elo',
    arbitration: 'Guía de arbitraje',
    tools: 'Herramientas',
    draw: 'Sorteo',
    stakes: 'Lo que está en juego en las aperturas',
    openings: 'Aperturas',
    more: 'Más',
    settings: 'Preferencias',
    puzzles: 'Problemas',
    rush: 'Puzzle rush',
    duel: 'Duelo de puzles',
    reset: 'Nueva contraseña',
    stats: 'Estadísticas',
    tournament: 'Torneo',
    tournaments: 'Torneos',
    computerTournament: 'Torneo contra el ordenador',
    verify: 'Confirmación de la dirección',
    vision: 'Visión',
    lessonNotFound: 'Lección no encontrada',
  },

  crash: {
    title: 'Le Coup Parfait no ha podido arrancar',
    blurb: 'La propia aplicación ha tenido un problema. Al reintentar se vuelve a cargar todo.',
    retry: 'Reintentar',
    reference: 'Referencia del incidente:',
  },

  bits: {
    challengeFrom: '{pseudo} te desafía a una partida',
    unrecognisedFormat: 'Formato no reconocido',
    paste: 'Pegar',
    asImage: 'Imagen',
    flip: 'Girar',
    clear: 'Vaciar',
    remove: 'Quitar',
    toMove: 'Turno',
    beforeEachMove: 'Antes de cada jugada',
    except: 'Salvo',
    syllabus: 'Programa',
    refresh: 'Actualizar',
    chapter: 'Capítulo',
    undo: 'Deshacer',
    options: 'Opciones',
    seeMyTier: 'Ver mi nivel',
    whichGames: 'Qué partidas mostrar',
    watch: 'Mirar',
    back: 'Volver',
    startPosition: 'Posición inicial',
    aNameAndPassword: 'un nombre de usuario y una contraseña',
    freeNoEmail: 'gratis y sin correo obligatorio',
    playArrow: 'Jugar →',
    nextMove: 'Jugada siguiente',
    toEnd: 'Final',
    capturedPieces: 'Piezas capturadas',
    send: 'Enviar',
    goDeeper: 'Profundizar',
    service: 'Servicio',
    load: 'Cargar',
    mainNav: 'Navegación principal',
    sections: 'Secciones',
    needsAccount: 'requiere una cuenta',
    quickNav: 'Navegación rápida',
    secondaryLinks: 'Enlaces secundarios',
    erase: 'Borrar',
    invitation: 'Invitación',
    notification: 'Notificación',
    giveUp: 'Rendirse',
    reset: 'Restablecer',
    analyse: 'Análisis',
    goPlay: 'Ir a jugar',
    deadLinkShort: 'Enlace inutilizable',
    newRecord: '¡Nuevo récord!',
    show: 'Mostrar',
    hide: 'Ocultar',
  },

  rest: {
    boardFixSquares: 'Por corregir en el tablero: {cases}.',
    doorLearn: 'Aprender ajedrez desde cero',
    doorAnalyse: 'Analizar una partida',
    doorComputer: 'Jugar contra el ordenador',
    createAccount: 'Crear una cuenta',
    community: 'Comunidad',
    communityIntro:
      'Los demás jugadores y lo que haces con ellos: compararte, reencontrarte y mirar qué dicen tus partidas de tu juego.',
    leaderboardBlurb:
      'Quién juega aquí y a qué nivel. Cada ritmo tiene su clasificación, y los puzles van aparte.',
    friendsBlurb:
      'Tu agenda: quién está en línea, quién te ha retado y el enlace de invitación para quien aún no tiene cuenta.',
    statsBlurb:
      'Lo que tus partidas dicen de tu juego: la apertura que peor te va, el ritmo que te conviene, la hora en que juegas mal.',
    serverDown: 'No se puede contactar con el servidor.',
    changeAvatar: 'Cambiar de avatar',
    pickAvatar: 'Elegir un avatar',
    yourAvatar: 'Tu avatar',
    subscribeFailed: 'No se ha podido guardar la suscripción.',
    browserRefused: 'El navegador ha rechazado la suscripción.',
    settingNotSaved: 'No se ha guardado el ajuste.',
    sendFailed: 'El envío ha fallado.',
    requestFailed: 'La solicitud ha fallado.',
    replayAnswer: 'Volver a escuchar la respuesta',
    askPlaceholder: 'Haz tu pregunta…',
    askAboutPosition: 'Haz tu pregunta sobre esta posición',
    driverChessnutUsb: 'Chessnut por cable',
    driverChessnutUsbModels: 'Air, Air+, Pro (experimental)',
    driverMillenniumUsb: 'Millennium por cable',
    driverMillenniumUsbModels: 'ChessLink por USB',
    driverPegasusModels: 'detección de presencia, con ledes',
    driverDgtModels: 'e-Board, Smart Board, USB-C (sin ledes)',
    noBluetooth: 'Este navegador no permite usar Bluetooth.',
    noHid: 'Este navegador no permite usar WebHID.',
    noSerial: 'Este navegador no permite usar Web Serial.',
    noStreams: 'El puerto serie no permite ni leer ni escribir.',
    connectFailed: 'No se puede conectar.',
    gattFailed: 'La conexión GATT ha fallado.',
    noCardChosen: 'No se ha elegido ningún tablero.',
    cardDisconnected: 'Tablero desconectado.',
    cardDisconnectedWhy: 'Tablero desconectado: {raison}',
    boardMismatch: 'El tablero no coincide con la partida. Vuelve a colocar las piezas.',
    levelBeginner: 'Principiante',
    levelIntermediate: 'Intermedio',
    levelAdvanced: 'Avanzado',
    copyPosition: 'Copiar la posición (Ctrl+Shift+C)',
    positionCopied: 'Posición copiada',
    copyFailed: 'No se puede copiar',
    clipboardRefused: 'El navegador no ha permitido acceder al portapapeles.',
    searchPlayer: 'Buscar un jugador…',
    searchPlayerAria: 'Buscar un jugador en el directorio',
    nobodyByThatName: 'Nadie con ese nombre en el directorio.',
    whiteToMove: 'Juegan blancas',
    blackToMove: 'Juegan negras',
    whiteFlagged: 'Tiempo agotado: cae la bandera de las blancas.',
    blackFlagged: 'Tiempo agotado: cae la bandera de las negras.',
    promotionChoice: 'Elección de la pieza de promoción',
    chapterDone: 'Capítulo terminado',
    wellPlayed: 'Bien jugado',
    hideOpening: 'Ocultar el nombre de la apertura',
    hideOpeningTitle: 'Ocultar (se puede reactivar en los ajustes)',
    won: 'ganada',
    lost: 'perdida',
    drawn: 'tablas',
    noResult: 'sin resultado',
    white: 'Blancas',
    black: 'Negras',
    rowStart: 'Ver el principio de la fila',
    rowNext: 'Ver el resto de la fila',
    maiaDown: 'No se puede contactar con Maia.',
    engineCouldntPlay: 'El motor no ha podido jugar. Inténtalo de nuevo o recarga la página.',
    unreadableResponse: 'Respuesta del proveedor ilegible.',
    noStream: 'El proveedor no ha enviado ningún flujo.',
    evalOverTime: 'Evolución de la evaluación durante la partida',
    previousMove: 'Jugada anterior',
    seeYouSoon: '¡Hasta pronto!',
    installApp: 'Instalar la aplicación',
    theOpponent: 'el rival',
    theComputer: 'el ordenador',
    justNow: 'ahora mismo',
    liveServerDown:
      'No se puede contactar con el servidor de partidas. Mientras tanto, juega contra el ordenador.',
    explorer: 'El explorador',
    openingExplorer: 'Explorador de aperturas',
    computerTournament: 'Torneo contra el ordenador',
    today: 'hoy,',
    ratingCurveAria:
      'Puntuación {categorie}: {depart} al principio, {arrivee} hoy, en {parties} partidas.',
    askEngineConfirm:
      '¿Pedir la mejor jugada al motor?\n\nTu rival recibirá un aviso en el chat de la partida.',
  },

  catalog: {
    setStauntonHint: 'El estándar de torneo desde 1849.',
    setMeridaHint: 'Contornos nítidos, muy legible en pequeño.',
    setAlphaHint: 'Siluetas macizas, sin detalles de más.',
    setChessnutHint: 'Sobrio y actual.',
    setFantasy: 'Fantasía',
    setFantasyHint: 'Volúmenes esculpidos, sombras suaves.',
    setCeltic: 'Celta',
    setCelticHint: 'Entrelazados y trazos grabados.',
    setSpatial: 'Espacial',
    setSpatialHint: 'Formas futuristas en perspectiva.',
    setRhosHint: 'Colores planos, dominio público.',
    setPixelHint: 'Un guiño a los tableros de 8 bits.',
    setLetter: 'Letras',
    setLetterHint: 'Solo las iniciales: máxima legibilidad.',
    boardAurore: 'Aurora',
    boardNoyer: 'Nogal',
    boardMarbre: 'Mármol',
    boardArdoise: 'Pizarra',
    boardMousse: 'Musgo',
    boardPapier: 'Papel',
    boardNeon: 'Neón',
    boardSepia: 'Sepia',
    matIvory: 'Marfil',
    matMarble: 'Mármol',
    matGlass: 'Cristal',
    colClassic: 'Marfil y ébano',
    colClassicHint: 'Los colores de un juego de torneo de verdad.',
    colPure: 'Blanco y negro',
    colPureHint: 'Contraste máximo, sin ambigüedad.',
    colWood: 'Arce y nogal',
    colWoodHint: 'Dos maderas, cálidas.',
    colMarble: 'Mármol',
    colMarbleHint: 'Frío y mineral.',
    colTheme: 'Seguir el tema',
    colThemeHint: 'Las piezas toman los colores del tablero.',
    colCustom: 'Personalizado',
    colCustomHint: 'Elige tú los dos colores.',
    careerGate: 'La carrera necesita una cuenta',
    careerGateWhy:
      'Doce capítulos y un progreso que se guarda: no tendría sentido si desapareciera al cerrar la pestaña.',
    careerGain1: 'Tus estrellas, tu rango y tus logros guardados',
    careerGain2: 'Retomar donde lo dejaste, en cualquier dispositivo',
    careerGain3: 'Un rival ajustado a tu nivel real, capítulo tras capítulo',
    tourneyGate: 'Los torneos necesitan una cuenta',
    tourneyGateWhy:
      'Una arena empareja jugadores durante varias rondas: tiene que poder encontrarte entre partidas.',
    tourneyGain1: 'Crear una arena e inscribir a otros jugadores',
    tourneyGain2: 'Una clasificación que sigue de una ronda a otra',
    tourneyGain3: 'Torneos en solitario contra el ordenador, con su tabla',
    friendsGate: 'La lista de amigos necesita una cuenta',
    friendsGateWhy: 'Los amigos se encuentran por su nombre de usuario: hay que tener uno.',
    friendsGain1: 'Retar a alguien con un clic, sin pasar por un enlace',
    friendsGain2: 'Ver quién está en línea y quién espera tu jugada',
    friendsGain3: 'Un enlace de invitación a tu nombre',
    corrGate: 'La correspondencia necesita una cuenta',
    corrGateWhy:
      'Una partida que dura días tiene que reconocerte cada vez que vuelves; si no, se pierde al cerrar la primera pestaña.',
    corrGain1: 'Varias partidas en curso, a tu ritmo',
    corrGain2: 'Un contador que te dice dónde te toca jugar',
    corrGain3: 'Nada que dejar abierto entre dos jugadas',
    statsGate: 'Las estadísticas necesitan una cuenta',
    statsGateWhy:
      'Se calculan con tus partidas guardadas: sin cuenta, ninguna partida es de nadie.',
    statsGain1: 'Tu precisión y tu Elo estimado, partida tras partida',
    statsGain2: 'Tus aperturas más jugadas y sus resultados',
    statsGain3: 'La fase de la partida que más puntos te cuesta',
    studiesGate: 'Los estudios necesitan una cuenta',
    studiesGateWhy:
      'Un estudio es tuyo y se recupera de una sesión a otra: hay que saber de quién es.',
    studiesGain1: 'Posiciones comentadas, guardadas y retomadas',
    studiesGain2: 'Tus variantes guardadas con sus comentarios',
    dailyGate: 'El reto del día necesita una cuenta',
    dailyGateWhy:
      'La misma posición para todos, una vez al día: es una racha, y una racha se cuenta en el tiempo.',
    dailyGain1: 'Tus días seguidos y tu récord',
    dailyGain2: 'Los objetivos del día y sus puntos',
    dailyGain3: 'Los puzles normales siguen siendo libres e ilimitados',
  },

  announce: {
    fromTeam: 'Unas palabras del equipo',
    forYou: 'Mensaje para ti',
    signed: 'de {auteur}',
    dismiss: 'Cerrar este mensaje',
  },

  admin: {
    title: 'Administración',
    tabTools: 'Herramientas',
    halfMovesGames: '{n} partidas',
    announceSend: 'Enviar',
    notFound: 'Esta página no existe',
    tryAgain: 'Inténtalo en un momento.',
    serverDown: 'No se puede contactar con el servidor.',
    modeComputer: 'Contra el ordenador',
    modeTournament: 'Torneo',
    modeCorrespondence: 'Correspondencia',
    paceRapid: 'Rápida',
    paceClassical: 'Clásica',
    puzzles: 'Problemas',
    statusCheckmate: 'Jaque mate',
    statusResign: 'Abandono',
    statusTimeout: 'Tiempo agotado',
    statusStalemate: 'Ahogado',
    filterAll: 'Todos',
    filterOnline: 'En línea',
    actionImpossible: 'Acción imposible.',
    search: 'Buscar',
    online: 'en línea',
    gamesCount: '{n} partidas',
    password: 'Contraseña',
    onlineMeasure: 'En línea',
    toFix: 'Por corregir',
    recentGames: 'Últimas partidas',
    white: 'Blancas',
    black: 'Negras',
    deleteGame: 'Eliminar esta partida',
  },

  parts: {
    avatarChess: 'Ajedrez',
    avatarChessHint: 'Las piezas del juego, para no salir del tema.',
    avatarAnimals: 'Animales',
    avatarAnimalsHint: 'Los más reconocibles en pequeño.',
    avatarCreatures: 'Criaturas',
    avatarCreaturesHint: 'Para quien prefiere lo imaginario.',
    avatarNature: 'Naturaleza',
    avatarNatureHint: 'Sencillo, legible, sin pretensiones.',
    avatarObjects: 'Objetos',
    avatarObjectsHint: 'Un poco de carácter, sin mascota.',
    checkmate: 'Jaque mate',
    gains: 'Gana {n} puntos',
    gainsOne: 'Gana {n} punto',
    loses: 'Pierde {n} puntos',
    losesOne: 'Pierde {n} punto',
    evenTrade: 'Cambio igualado',
    safeSquare: 'Casilla segura',
    withCheck: ' · jaque',
    defaultVoice: 'voz predeterminada',
    systemDefaultVoice: 'voz predeterminada del sistema',
    neuralDown: 'El servidor de voz neuronal no responde.',
    engineSlow: 'El motor tarda demasiado en arrancar.',
    engineStopped: 'Motor detenido',
    engineNotStarted: 'Motor no iniciado',
    analysisCancelled: 'Análisis cancelado',
    positionRejected: 'Posición no válida: el motor no puede analizarla.',
    iaUnreadable: 'Respuesta del proveedor ilegible.',
    iaNoStream: 'El proveedor no ha enviado ningún flujo.',
    loading3d: 'Cargando 3D…',
    iaModelUnavailable: 'Este modelo no está disponible para tu clave. Elige otro de la lista.',
    iaKeyRefused: 'Tu clave ha sido rechazada. Compruébala en los ajustes.',
    iaOutOfCredit: 'Tu crédito con este proveedor se ha agotado.',
    iaNoSuchModel: 'Este modelo no existe en este proveedor. Elige otro.',
    iaTooMany: 'Demasiadas peticiones seguidas. Deja pasar unos segundos.',
    iaUnreachable:
      'Servicio inaccesible. Si funciona en tu equipo, permite que responda a páginas web (variable OLLAMA_ORIGINS para Ollama).',
    iaTimeout: 'El proveedor ha tardado demasiado en responder.',
    iaPickModel: 'Elige primero un modelo.',
    iaEnterKey: 'Introduce primero tu clave.',
    iaServerError: 'El proveedor tiene problemas (error {code}). Inténtalo en un momento.',
    iaNoProvider: 'Ningún proveedor configurado.',
  },

  common: {
    readMore: 'Leer más',
    moveNumber: 'Jugada {n}',
    moveNumberLower: 'jugada {n}',
    by: 'por {nom}',
    assistant: 'Asistente',
    evaluation: 'Evaluación: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Blancas',
    black: 'Negras',
    bullet: 'Bala',
    blitz: 'Blitz',
    rapid: 'Rápida',
    classical: 'Clásica',
    correspondence: 'Correspondencia',
    puzzle: 'Problemas',
    versus: 'contra {nom}',
    loading: 'Cargando…',
    error: 'Error',
    retry: 'Reintentar',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    close: 'Cerrar',
    save: 'Guardar',
    back: 'Volver',
    next: 'Siguiente',
    previous: 'Anterior',
    copy: 'Copiar',
    copied: '¡Copiado!',
    share: 'Compartir',
    yes: 'Sí',
    no: 'No',
    of: 'de',
    you: 'Tú',
    computer: 'Ordenador',
    guest: 'Invitado',
    anonymous: 'Anónimo',
  },
}
