/**
 * Português.
 *
 * Le portugais couvre deux continents et l'une des communautés d'échecs en
 * ligne les plus nombreuses du monde, au Brésil. C'est la norme brésilienne qui
 * sert de base ici — c'est celle de la majorité des locuteurs — avec des mots
 * compris des deux côtés de l'Atlantique.
 *
 * « Peça » et non « trebelho », « xeque-mate » et non « mate » : les termes
 * portugais sont ceux des fédérations, pas ceux des traductions automatiques.
 */

import type { Traduction } from '../dictionary.ts'

export const pt: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Encontre-o. Sempre.',
    description:
      'A plataforma de xadrez livre: lições guiadas com voz, análise explicada lance a lance, partidas contra o computador ou entre amigos. Grátis, sem publicidade, sem conta obrigatória.',
  },

  nav: {
    restOfSection: 'O resto da seção {rubrique}',
    home: 'Início',
    play: 'Jogar',
    career: 'Carreira',
    careerHint: 'Doze capítulos, do primeiro lance à primeira vitória clara',
    puzzles: 'Táticas',
    openings: 'Aberturas',
    endgames: 'Finais',
    analysis: 'Análise',
    vision: 'Visão',
    glossary: 'Glossário',
    glossaryIntro:
      '{n} termos explicados com palavras simples: as regras, o material, as fases da partida e os motivos que o treinador sabe reconhecer e nomear nas suas partidas. {illustres} deles aparecem em um tabuleiro: o nome leva um ponto. O alto-falante, à direita de cada palavra, lê a definição em voz alta.',
    famRegles: 'Regras',
    famPieces: 'Peças e material',
    famPhases: 'Fases da partida',
    famEvaluation: 'Avaliação e jogo',
    famMotifs: 'Temas táticos',
    leaderboard: 'Classificação',
    friends: 'Amigos',
    editor: 'Editor',
    studies: 'Estudos',
    settings: 'Preferências',
    signIn: 'Entrar',
    signUp: 'Criar uma conta',
    signOut: 'Sair',
    menu: 'Menu',
    community: 'Comunidade',
    tools: 'Ferramentas',
    more: 'Mais',
    moreHint: 'Comunidade, ferramentas, conta e ajustes',
    account: 'Conta',
    about: 'Sobre',
    credits: 'Créditos e licenças',
    installDesktop: 'Instalar no computador',
    privacy: 'Privacidade',
    admin: 'Administração',
    updatesAvailable: '{n} atualização(ões) disponível(is)',
    vsComputer: 'Contra o computador',
    vsFriend: 'Contra alguém',
    lichess: 'Contra alguém do Lichess',
    localGame: 'Dois nesta tela',
    correspondence: 'Minhas partidas por correspondência',
    tournaments: 'Torneios',
    watch: 'Assistir a uma partida',
    lessons: 'Lições guiadas',
    palier: 'O seu nível',
    principes: 'Princípios e lembrete',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Desafio do dia',
    analyseGame: 'Analisar uma partida',
    stats: 'Estatísticas',
    myProfile: 'Meu perfil',
    clock: 'Relógio',
    eloCalculator: 'Calculadora de Elo',
    draw: 'Sorteio',
    arbiter: 'Guia de arbitragem',
    vsComputerHint: '20 níveis, 7 personalidades',
    vsFriendHint: 'um link, ou vários dias por lance',
    lichessHint: 'adversários reais, a qualquer hora',
    localGameHint: 'dois jogadores, um só aparelho',
    clockHint: 'o relógio da sua partida em tabuleiro real',
    eloCalculatorHint: 'o que um torneio lhe dá ou lhe tira',
    drawHint: 'cores, emparceiramentos, ordem de saída',
    arbiterHint: 'as regras que geram discussão, em uma página',
    correspondenceHint: 'as partidas em que é a sua vez',
    tournamentsHint: 'uma arena: entra-se e sai-se quando se quer',
    leaderboardHint: 'quem joga aqui, e em que nível',
    friendsHint: 'sua agenda e os desafios recebidos',
    statsHint: 'o que suas partidas dizem do seu jogo',
    watchHint: 'as partidas em andamento',
    lessonsHint: '{n} lições, do zero ao repertório',
    palierHint: 'o que lhe custa pontos no seu nível',
    principesHint: 'o lembrete de antes de cada lance, e os princípios',
    openingsHint: '3810 aberturas nomeadas',
    endgamesHint: '3568 posições classificadas',
    visionHint: 'reconhecer as casas de imediato',
    glossaryHint: 'o vocabulário, explicado',
    puzzlesHint: 'tática, no seu nível',
    puzzleRushHint: 'o máximo possível, contra o relógio',
    puzzleDuel: 'Duelo de puzzles',
    puzzleDuelHint: 'contra alguém que você conhece, em três minutos',
    dailyChallengeHint: 'a mesma posição para todos',
    analyseGameHint: 'lance a lance, com as razões',
    studiesHint: 'suas posições anotadas',
    editorHint: 'montar uma posição',
    levelTest: 'Teste de nível',
    levelTestHint: 'seis minutos para saber em que ponto você está',
    progress: 'Evoluir',
    listen: 'Ouvir o programa',
    listenHint: 'as lições lidas em voz alta',
    groupLearn: 'Aprender',
    groupTrain: 'Treinar',
    groupReference: 'Referências',
  },

  home: {
    statsLevels: 'níveis de adversários, de {min} a {max} Elo',
    statsTablebase: 'peças: finais resolvidos com perfeição',
    heroTitle: 'O xadrez, enfim explicado.',
    heroSubtitle:
      'Um motor que não se limita a dizer qual lance jogar, mas **por quê**. Uma voz que acompanha você. E zero reais, para sempre.',
    ctaGuest: 'Sem cadastro',
    features: {
      coachTitle: 'Um treinador que fala',
      coachBody:
        'Cada lance é comentado em voz alta. O cravo, o garfo, o mate do corredor: você os ouve nomear no momento em que aparecem no seu tabuleiro.',
      analysisTitle: 'Análise explicada',
      analysisBody:
        'O Stockfish 19 roda no servidor com toda a força. Cada erro é classificado, o melhor lance é mostrado e, acima de tudo, a razão está escrita por extenso.',
      levelsTitle: '20 níveis, 7 personalidades',
      levelsBody:
        'De 100 a 3200 de Elo. Adversários com estilo próprio: um ataca, outro sufoca, um terceiro sacrifica tudo. Escolha seu parceiro de treino.',
      dataTitle: 'Milhões de posições',
      dataBody:
        '3810 aberturas nomeadas, seis milhões de problemas avaliados e etiquetados, finais perfeitos até sete peças. Tudo livre de direitos.',
      friendsTitle: 'Seus amigos, em um link',
      friendsBody:
        'Crie uma partida, compartilhe o endereço, joguem. Sem cadastro para o convidado, sem publicidade, sem limite.',
      freeTitle: '100 % grátis, 100 % livre',
      freeBody:
        'Nenhum recurso pago, nenhum rastreador, nenhum dado revendido. O código está sob licença AGPL: hospede você mesmo, se quiser.',
    },
    badge: '100% grátis · código aberto · sem anúncios',
    heroTitleTop: 'O xadrez,',
    heroTitleBottom: 'enfim explicado.',
    noSignup: 'Não é preciso se cadastrar para jogar ou aprender.',
    accountBefore: 'Uma conta —',
    accountLink: 'grátis, um nome de usuário e uma senha',
    accountAfter:
      '— acrescenta o desafio do dia, sua sequência, seu rating por ritmo de jogo e o histórico das suas partidas.',
    goFurther: 'Ir mais longe',
    statsGames: 'partidas jogadas',
    statsPuzzles: 'problemas disponíveis',
    statsOpenings: 'aberturas catalogadas',
    startTitle: 'Por onde começar?',
    discoverTitle: 'Estou descobrindo o xadrez',
    discoverHint: 'Primeira lição · {lecon} · {minutes} min',
    knowTitle: 'Já sei jogar',
    knowHint: 'Teste de nível · {n} posições',
    playTitle: 'Só quero jogar',
    playHint: 'Contra o computador · {n} níveis · sem conta',
    catalogTitle: 'O suficiente para evoluir por anos',
    dailyNeedsAccount: 'Requer uma conta gratuita — ela guarda sua sequência de dias',
  },

  opponent: {
    levelBadge: '≈ {elo} · n.º {niveau}',
    notFound: 'Adversário não encontrado',
    metaTitle: '{nom} — adversário artificial',
    all: 'Todos os adversários',
    galleryIntro:
      'Sete personagens em {total} níveis. Cada um avalia os lances do seu jeito, e a ficha mostra os números e como vencê-lo.',
    whereYouMeet: 'Onde você o encontra',
    atLevel: 'No nível {numeros} de {total}, ou seja {min} Elo.',
    atLevels: 'Nos níveis {numeros} de {total}, de {min} a {max} Elo.',
    playAgainst: 'Jogar contra {nom}',
    character: 'O caráter dele',
    characterHint:
      'O que a avaliação dele soma ou tira de um lance, em centésimos de peão. É o número que o faz jogar assim.',
    noBias:
      'Nenhuma inclinação, em nenhum eixo. É o único do grupo, e é por isso que incomoda tanto.',
    howToBeat: 'Como vencê-lo',
  },

  credits: {
    title: 'Créditos e licenças',
    engines: 'Motores e regras',
    datasets: 'Dados',
    assets: 'Gráficos e sons',
    libraries: 'Bibliotecas',
    intro:
      'Le Coup Parfait não existiria sem o trabalho livre de outras pessoas. Tudo o que segue é reutilizado de acordo com sua licença, e esta página faz parte disso: várias dessas licenças exigem a atribuição.',
    licenceTitle: 'A licença do Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait é publicado sob a',
    licenceStrong: 'GNU Affero General Public License v3 ou posterior',
    licenceAfter:
      '. A escolha não é por acaso: o Stockfish está sob a GPL, e toda obra que o integra precisa adotar uma licença compatível. A AGPL acrescenta uma cláusula decisiva para um serviço online: quem hospeda uma versão modificada deve publicar o código-fonte.',
    licenceConcretely:
      'Na prática: você pode usar, modificar, hospedar para seus amigos e redistribuir. A única obrigação é deixar que os próximos façam o mesmo.',
    nonCommercialBefore: 'Os conjuntos de peças com licença',
    nonCommercialAfter:
      '(uso não comercial) ficaram de fora de propósito, por mais bonitos que sejam: a cláusula deles tornaria impossível a redistribuição livre.',
    moreAboutProject: 'Mais sobre o projeto',
    by: 'por {auteur}',
    librariesCount: 'As {n} bibliotecas integradas ao app.',
  },

  play: {
    title: 'Jogar',
    vsComputer: 'Contra o computador',
    vsComputerBlurb: 'Vinte e cinco níveis, do primeiro lance ao grande mestre.',
    vsFriend: 'Contra alguém',
    vsFriendBlurb: 'De quinze segundos a quatorze dias por lance. Um link, ou um amigo.',
    localGame: 'Na mesma tela',
    localBlurb: 'Dois jogadores, um só aparelho.',
    watchGame: 'Assistir a uma partida',
    watchBlurb: 'Acompanhe ao vivo as partidas começadas por outros, lance a lance.',
    correspondence: 'Por correspondência',
    correspondenceShort: 'um lance quando puder, ao longo de vários dias',
    correspondenceBlurb:
      'Um lance quando puder, ao longo de dias. Ninguém espera na frente da tela.',
    arena: 'Arena',
    arenaBlurb:
      'Um torneio em que se entra e se sai quando se quer, com novo emparceiramento ao fim de cada partida.',
    lobbyIntro:
      'Contra a máquina para treinar no seu ritmo, contra um amigo por diversão, ou a dois na mesma tela.',
    vsComputerDetail: '20 níveis · 7 personalidades · de 100 a 3200 Elo',
    vsFriendDetail: 'De 15 segundos a 14 dias por lance · um link ou um amigo',
    correspondenceDetail: 'Um lance quando puder · de 1 a 14 dias por lance',
    localDetail: 'O tabuleiro gira a cada lance, se você quiser',
    arenaDetail: 'Chegue quando quiser, saia quando quiser',
    watchDetail: 'As partidas em andamento, seguidas lance a lance',
    opponentsTitle: 'Seus adversários artificiais',
    opponentsHint:
      'Cada um joga de um jeito realmente diferente: a forma de escolher um lance pende para aquilo de que gosta.',
    allPortraits: 'Todos os retratos',
    white: 'brancas',
    black: 'pretas',
    timeControl: 'Ritmo',
    start: 'Começar a partida',
  },

  computer: {
    back: 'Voltar à escolha do modo',
    intro: '{n} níveis, {p} personalidades. Escolha um adversário um pouco acima de você.',
    badFen: 'Esta posição não pode ser jogada.',
    badFenHint: 'Talvez falte um rei, ou um lado já esteja em xeque. A partida começa normalmente.',
    resume: 'Você tem uma partida em andamento',
    resumeDetail:
      'Contra {moteur}, nível {niveau} · com as {couleur} · {coups} meios-lances, {depuis}.',
    forget: 'Esquecer',
    step1: 'Quem você vai enfrentar?',
    opponentGroup: 'Adversário',
    noneBeaten: 'Nenhum nível vencido ainda. Comece pelo primeiro — ele aprende junto com você.',
    bestBeaten: 'Nível mais alto vencido:',
    winsOf: '{victoires} vitórias em {parties} partidas.',
    oneWinOf: '{victoires} vitória em {parties} partidas.',
    nextToBeat: 'Enfrentar o nível {niveau}, o próximo a vencer',
    playStyle: 'Estilo de jogo',
    styleHuman: 'Humano (Maia)',
    styleHumanHint: 'Uma rede treinada com milhões de partidas reais',
    styleEngine: 'Motor (Stockfish)',
    styleEngineHint: 'O mais forte do mundo, limitado ao nível escolhido',
    styleHumanNote: 'Maia erra como as pessoas realmente erram nesse nível.',
    styleEngineNote: 'Stockfish joga com precisão e, de repente, solta um lance fraco.',
    styleOutOfRange:
      'O Maia aprendeu com partidas humanas entre {min} e {max} Elo e não joga fora disso: no nível {niveau}, quem joga é o Stockfish. Para enfrentar o Maia, escolha um nível entre {premier} e {dernier}.',
    step2: 'Sua cor e o ritmo de jogo',
    yourColour: 'Sua cor',
    colour: 'Cor',
    whiteStarts: 'As brancas começam. Para aprender, alterne.',
    randomColour: 'Cor aleatória',
    step3: 'Durante a partida',
    ratedNeedsAccount: 'Requer uma conta: é ela que guarda o rating.',
    ratedHint:
      'O resultado atualiza seu rating neste ritmo. Em troca: sem voltar lances, sem dicas, sem comentários.',
    commentaryEach: 'Comentar cada lance',
    commentaryRated: 'Indisponível em partida valendo rating: o comentário mostra o melhor lance.',
    commentaryHint:
      'Quanto vale seu lance, as melhores opções e o motivo de cada uma, lidos em voz alta. Recomendado para iniciantes.',
    commentaryOpponent: 'Comentar também o adversário',
    commentaryOpponentHint:
      'O dobro de comentários. Para dissecar uma partida, mais do que jogá-la.',
    summaryRated: 'valendo rating',
    summaryCoach: 'treinador ativado',
    summaryPlain: 'sem comentários',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Carregando o motor…',
    thinking: 'pensando…',
    engineLevel: 'Nível {niveau}',
    backToGame: 'Voltar à partida',
    continuePlays: 'Continuar — {adversaire} joga',
    reviewingGame: 'Você está revendo a partida. Nada é apagado.',
    reviewingMove: 'Você está revendo a partida — lance {coup}. Nada é apagado.',
    shouldHavePlayed:
      'Era preciso jogar {conseille} em vez de {joue} — a seta azul mostra esse lance na posição anterior, não um lance para agora.',
    enginePreferred:
      'Seu lance é bom. O motor preferia por pouco {conseille} — a seta azul o mostra na posição anterior, não como lance para agora.',
    gameOptions: 'Opções da partida',
    yourMove: 'Seu lance',
    advisedMove: 'Lance sugerido (nº {rang})',
    evaluation: 'Avaliação: {score}.',
    expectedLine: 'Continuação esperada: {coups}.',
    engineTop: 'O motor o coloca em primeiro nesta profundidade.',
    hintFailed: 'Não foi possível calcular uma dica agora.',
    hintTitle: 'Pedir o melhor lance ao motor',
    undoTitle: 'Desfaz seu último lance e a resposta do computador',
    undoAria: 'Desfazer seu último lance',
    backToChapter: 'Voltar ao capítulo {n}',
    backToTournament: 'Voltar ao torneio',
    otherSession: 'Outra sessão',
    usedHint: 'você pediu uma dica. Sem pontos, carreira nem missão do dia, mas nada é perdido.',
    usedTakeback:
      'você voltou um lance. Sem pontos, carreira nem missão do dia, mas nada é perdido.',
    ratedAnnounceFailed: 'esta partida não valerá pontos',
    ratedAnnounceFailedHint:
      'O servidor não conseguiu registrar o anúncio. Volte e recomece a partida para que ela conte.',
    unratedNoOpponent: 'o adversário não tem Elo anunciado.',
    unratedUnverifiable:
      'uma vitória no tempo ou por desistência do computador não aparece no tabuleiro: não há como verificar.',
    unratedSetupPosition: 'a partida não começou da posição inicial.',
    unratedNotAnnounced: 'não foi anunciada antes de começar. Inicie de novo pelos ajustes.',
    unratedMismatch: 'não corresponde ao anunciado: nível, ritmo ou cor mudaram.',
    unratedTooFast: 'foi rápida demais para ter sido jogada.',
    unratedTooShort: 'tem menos de dez meios-lances.',
    unratedTooSoon: 'só uma partida valendo pontos por minuto.',
    unratedOpponentMoves:
      'os lances recebidos não são os que o servidor jogou. A partida fica no seu histórico.',
    ratedServerLost:
      'O servidor deixou de responder. A partida continua, mas não contará para a classificação.',
    unratedUnavailable: 'o serviço de pontuação estava indisponível. A partida fica arquivada.',
    unratedUnknown: 'o servidor não a contou.',
    tcMinutes: '{m} min',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Sem limite',
    tcHelp3: 'Três minutos para cada um, sem incremento. Para os reflexos.',
    tcHelp5: 'Cinco minutos para cada um, sem incremento.',
    tcHelp5i3: 'Cinco minutos no início e três segundos a mais por lance.',
    tcHelp10: 'Dez minutos para cada um: o ritmo certo para aprender.',
    tcHelp10i5: 'Dez minutos no início e cinco segundos a mais por lance.',
    tcHelp15i10: 'Quinze minutos e dez segundos por lance: tempo para calcular.',
    tcHelp30: 'Trinta minutos para cada um, para uma partida longa de verdade.',
    tcHelpNone: 'Sem relógio. Leve o tempo que precisar.',
    opponentStrength: '≈ {elo} Elo · nível {n} de {total}',
    ladderLabel: 'Escolher o nível do adversário, de 1 a {n}',
    ladderCard: 'Nível {n}, {nom}, cerca de {elo} Elo',
    ladderLevel: 'Nível {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'já vencido',
    ladderTier: 'Faixa “{palier}”. Não sabe seu nível?',
    ladderTest: 'O teste de nível responde',
    sessionToggle: 'Sessão temática',
    sessionHint: 'Um tema anunciado no início e um balanço de onde ele apareceu.',
    sessionRated: 'Indisponível valendo pontos: uma sessão é treino.',
    leaveTitle: 'Sair da partida em andamento?',
    leaveHint: 'Você volta às configurações para começar outra.',
    leaveAction: 'Sair da partida',
    sessionThemes: 'Temas para o nível “{palier}”',
    ratedSession: 'Indisponível em uma sessão temática: é treino.',
    summarySession: 'Sessão “{theme}”',
  },

  live: {
    errors: {
      tooFast: 'Ações demais ao mesmo tempo. Espere um instante.',
      missingSlug: 'Falta o identificador da partida.',
      linkUsed: 'Este link já serviu para uma partida encerrada. Crie outra.',
      serverFull: 'O servidor já hospeda todas as partidas que pode. Tente daqui a pouco.',
      tooManyRooms: 'Você já tem partidas abertas demais. Termine uma antes de criar outra.',
      notAPlayer: 'Você não participa desta partida.',
      notPlaying: 'A partida não está em andamento.',
      notYourTurn: 'Não é a sua vez.',
      flagged: 'O tempo acabou.',
      illegal: 'Lance ilegal.',
      unknown: 'O servidor recusou o pedido.',
    },
    connecting: 'Conectando à partida…',
    gameLabel: 'Partida {slug}',
    serverDown: 'Servidor de jogo inacessível',
    serverDownHint:
      'O serviço ao vivo não responde. Enquanto isso, jogue contra o computador: funciona todo no seu navegador.',
    reconnecting:
      'Conexão perdida, reconectando. Seu lugar está guardado: você só perde se o adversário esperar, e nunca antes da metade do tempo.',
    waitingPlayer: 'Aguardando…',
    disconnected: 'desconectado',
    reviewOver: 'Você está vendo um lance anterior. A partida acabou, sem pressa.',
    reviewLive: 'Você está vendo um lance anterior. O relógio continua correndo.',
    backToLive: 'Voltar ao vivo',
    hintFailed: 'Não foi possível calcular uma dica agora.',
    hintAlreadyTold: 'Seu adversário já foi avisado. Peça outra dica.',
    hintWillTell: 'Peça o melhor lance ao motor. Seu adversário será avisado.',
    hintAria: 'Pedir uma dica',
    resignConfirm: 'Abandonar a partida?',
    resignAria: 'Abandonar a partida',
    drawOffered: 'Seu adversário propõe empate.',
    drawOfferedHint: 'Aceite ou recuse abaixo.',
    chat: 'Chat',
    chatDialog: 'Chat da partida',
    chatClose: 'Fechar o chat',
    chatEmpty: 'Diga olá ao seu adversário.',
    messageActions: 'Denunciar ou bloquear {nom}',
    report: 'Denunciar',
    reported: 'Denunciado',
    block: 'Bloquear {nom}',
    reportedToast: 'Mensagem denunciada. Obrigado: o administrador vai ler.',
    reportFailed: 'Não foi possível enviar a denúncia. Tente de novo.',
    blockedToast: 'Você não verá mais as mensagens de {nom}.',
    blockedLine: 'Você bloqueou {nom}: as mensagens estão ocultas.',
    unblock: 'Desbloquear',
    chatPlaceholder: 'Mensagem…',
    chatAria: 'Mensagem do chat',
    chatSend: 'Enviar',
    waitingOpponent: 'Aguardando seu adversário…',
    waitingOpponentHint:
      'Compartilhe o endereço desta página. A partida começa assim que alguém chegar.',
    copyLink: 'Copiar o link',
    coachPanel: 'O treinador',
    aboutMove: 'Sobre {coup} ·',
  },

  appariement: {
    row: 'Encontrar adversário',
    rowDetail: 'Alguém procurando o mesmo ritmo, agora mesmo. Sem link para enviar.',
    rowImpossible: 'A busca é em tempo real: escolha um ritmo em minutos.',
    title: 'Encontrar adversário',
    intro: 'Escolha um ritmo: você jogará com a primeira pessoa que buscar o mesmo.',
    timeControl: 'Ritmo a buscar',
    categoryNote: '{categorie}. Com rating se os dois estiverem conectados; senão, amistosa.',
    search: 'Buscar',
    back: 'Voltar',
    searching: 'Procurando adversário…',
    searchingHint: 'Em {cadence}. Quanto mais você espera, maior a diferença de rating aceita.',
    elapsed: 'Espera: {duree}',
    cancel: 'Cancelar',
    found: 'Adversário encontrado: {pseudo}',
    errors: {
      badTimeControl: 'Este ritmo não está disponível no pareamento rápido.',
      queueFull: 'Há gente demais buscando agora. Tente de novo daqui a pouco.',
      replaced: 'Sua busca passou para outra aba.',
    },
  },

  lichess: {
    title: 'Jogar no Lichess',
    intro: 'Adversários reais, sem sair deste tabuleiro.',
    blurb: 'Adversários reais a qualquer hora, com sua conta gratuita do Lichess.',
    detail: '10 a 30 minutos · amistosa ou valendo rating',
    link: 'Vincular minha conta do Lichess',
    linkHint: 'O Lichess é grátis e sem publicidade. Ele vai pedir sua autorização uma única vez.',
    signUp: 'Ainda sem conta? Crie uma',
    linkedAs: 'Vinculado a {pseudo}',
    unlink: 'Desvincular',
    linkErrors: {
      refusee: 'Você recusou o acesso. Sua conta não está vinculada.',
      echec: 'A vinculação não deu certo. Tente de novo.',
      expiree: 'A autorização expirou. Vincule sua conta de novo.',
      appli: 'Atualize o aplicativo para vincular sua conta.',
    },
    ongoing: 'Suas partidas em andamento',
    stakes: 'Tipo de partida',
    ratedHint: 'Conta para o seu rating no Lichess.',
    noHelp: 'Sem treinador nem dicas: são as regras do Lichess.',
    searchErrors: {
      reseau: 'O Lichess não responde. Verifique a conexão.',
      attendre: 'O Lichess pede uma pausa. Tente em um minuto.',
      refus: 'O Lichess recusou a busca. Talvez você tenha outra partida em andamento.',
      personne: 'Ninguém por enquanto. Tente de novo ou mude o ritmo.',
    },
    newSearch: 'Nova busca',
    notFound: 'Esta partida não pode ser jogada aqui.',
    firstMove: 'Sua vez: jogue logo',
    reconnecting: 'Reconectando ao Lichess…',
    moveFailed: 'Seu lance não chegou. Jogue de novo.',
    actionFailed: 'O Lichess não aceitou. Tente de novo.',
    claimWin: 'Reclamar a vitória',
    abort: 'Cancelar a partida',
    aborted: 'Partida cancelada, sem consequências.',
  },

  friendGame: {
    title: 'Jogar com alguém',
    spectating: 'Você está assistindo a esta partida. Pode escrever no chat, mas não jogar.',
    spectatingWithOthers:
      'Você está assistindo a esta partida; espectadores: {n}. Pode escrever no chat, mas não jogar.',
    introLive: 'Escolha um ritmo, depois envie um link ou desafie um contato.',
    introDays:
      'Um lance a cada {jours} dias. Os dois precisam de conta: a partida tem que poder esperar por vocês.',
    introOneDay:
      'Um lance por dia. Os dois precisam de conta: a partida tem que poder esperar por vocês.',
    timeControl: 'Ritmo',
    timeControlHint: '“3 | 2” quer dizer 3 minutos no início e mais 2 segundos a cada lance seu.',
    orOverDays: 'Ou ao longo de vários dias',
    daysShort: 'corr.',
    dayUnit: '{n} d',
    sendLink: 'Enviar um link de partida',
    sendLinkDetail:
      'Uma partida com qualquer pessoa. O adversário não precisa de conta: clica e joga.',
    sendLinkImpossible: 'Para vários dias, você precisa escolher alguém da sua lista.',
    inviteSomeone: 'Convide alguém',
    inviteSomeoneDetail: 'Envie seu link: feito o cadastro, vocês já ficam amigos.',
    signInToChallenge: 'Entre para desafiar um amigo',
    signInToChallengeDetail:
      'Sem conta, a partida por link funciona muito bem, mas não há lista para guardar amigos.',
    yourFriends: 'Seus amigos',
    nobodyYet: 'ninguém ainda',
    manageBook: 'Gerenciar a lista',
    emptyBookBefore: 'Sua lista está vazia. Envie o link de convite ou',
    emptyBookLink: 'procure alguém pelo nome',
    emptyBookAfter: 'se já tiver conta.',
    online: 'online',
    offline: 'offline',
    challenge: 'Desafiar',
    yourColour: 'Sua cor',
    colourRandom: 'Aleatório',
    colourWhite: 'Brancas',
    colourBlack: 'Pretas',
    colourNote: 'O adversário fica com a outra cor. Depois de aberta a partida, ela não muda mais.',
    guestName: 'Seu nome (opcional)',
    guestNameHint: 'Só para o adversário saber com quem está jogando.',
    ratedLabel: 'Partida ranqueada',
    ratedHint: 'As duas pontuações serão atualizadas. Os dois precisam de conta.',
    noAccountBefore:
      'Você está jogando sem conta: a partida funciona, mas não conta nem pode ser encontrada depois.',
    noAccountLink: 'Entre ou crie uma conta',
    noAccountAfter: '— um nome, uma senha e pronto.',
    categoryNote:
      'A categoria depende de quanto duraria uma partida de quarenta lances: menos de três minutos, bullet; menos de oito, blitz; menos de vinte e cinco, rápida; mais, clássica. Cada uma tem a sua pontuação.',
    ready: 'A partida está pronta',
    readyHint: 'Envie este link ao adversário. A partida começa assim que for aberto.',
    enterGame: 'Entrar na partida',
    rated: 'Ranqueada',
    casual: 'Amistosa',
    shareTitle: 'Uma partida de xadrez no Le Coup Parfait',
    shareText: 'Venha jogar uma partida!',
    inviteTitle: 'Venha jogar comigo no Le Coup Parfait',
    inviteText: 'Venha jogar xadrez comigo.',
    linkCopied: 'Link copiado',
    linkCopiedHint: 'Envie ao seu adversário.',
    inviteCopied: 'Link de convite copiado',
    copyFailed: 'Não foi possível copiar',
    copyFailedHint: 'Selecione o link e copie à mão.',
    challengeFailed: 'O desafio falhou.',
    challengeSent: 'Desafio enviado a {pseudo}.',
    challengeSentHint: 'Aguardando a resposta.',
    createFailed: 'Não foi possível criar a partida.',
    started: 'Partida iniciada.',
    startedHint: 'As cores foram sorteadas.',
    serverUnreachable: 'Não foi possível contatar o servidor.',
  },

  board3d: {
    noWebgl:
      'Este navegador não oferece aceleração gráfica. A vista 2D joga exatamente a mesma partida.',
    switchTo2d: 'Mudar para 2D',
    contextLost: 'Seu aparelho retomou a memória gráfica. A partida continua: nada se perdeu.',
    backTo2d: 'Voltar ao 2D',
  },

  vision: {
    mistakes: 'Erros: {n}',
    mistakesOne: 'Erros: {n}',
    intro:
      'Uma casa é anunciada e você clica nela. Trinta segundos. Enquanto precisar pensar para achar “f6”, esse tempo sai do seu cálculo.',
    foundAndAccuracy: 'casas encontradas · {taux}% de precisão',
    over: 'Rodada encerrada.',
    ready: 'Tudo pronto? A primeira casa aparecerá aqui.',
    time: 'Tempo',
    found: 'Encontradas',
    record: 'Recorde',
    fromBlack: 'Ver do lado das pretas',
    fromBlackHint:
      'Outro exercício, e o que mais faz falta: você conhece seu lado de cor, o outro nunca.',
    noPenalty:
      'Um erro não tira tempo: a ideia é criar um reflexo, não pressionar. Mire em trinta casas em trinta segundos.',
  },

  next: {
    dailyWorth: 'A mesma para todos do seu nível, e vale {xp} dos {total} pontos do dia. ',
    careerChapter: 'Carreira · capítulo {n}',
    someoneWaits: 'Alguém está esperando você',
    yourTurnAgainst: 'É sua vez contra {adversaire}',
    opponentOnline: 'Está online, diante do tabuleiro.',
    opponentOffline: 'Desconectou-se, mas a partida continua de pé.',
    playMyMove: 'Fazer meu lance',
    gamesWaiting: '{n} partidas esperam seu lance',
    oneGameWaiting: 'Uma partida espera seu lance',
    correspondenceDetail: 'Por correspondência, joga-se quando se quer — mas joga-se.',
    goThere: 'Ir para lá',
    gameInProgress: 'Partida em andamento',
    gameContinues: 'Sua partida contra {adversaire} continua',
    gameWaitsOpponent: 'Sua partida espera um adversário',
    thinking: 'Está pensando. Seu lugar está guardado.',
    nobodyOpened: 'Ninguém abriu seu link ainda.',
    backToBoard: 'Voltar ao tabuleiro',
    gameLeftOpen: 'Partida em suspenso',
    computerLeftOpen: 'Sua partida contra o computador ficou aberta',
    halfMovesPlayed: '{n} meios-lances jogados. Ela espera você como estava.',
    oneHalfMovePlayed: '{n} meio-lance jogado. Ela espera você como estava.',
    resume: 'Retomar',
    dailyChallenge: 'O desafio do dia',
    onePositionOnly: 'Uma posição, e só uma, até meia-noite',
    otherQuestsWait: 'Outras {n} missões esperam abaixo.',
    oneOtherQuestWaits: 'Outra missão ({n}) espera abaixo.',
    lastQuest: 'É sua última missão do dia.',
    findTheMove: 'Procurar o lance',
    aDailyQuest: 'Uma missão do dia',
    pointsOfDay: '{xp} / {total} pontos de hoje.',
    questsLeft: ' Mais {n} missões antes da meia-noite.',
    lastQuestBefore: ' Última missão antes da meia-noite.',
    careerResumes: 'Seu percurso continua de onde parou.',
    nothingUrgent: 'Nada urgente',
    allUpToDate: 'Tudo em dia',
    allUpToDateDetail: 'O desafio está resolvido, nenhuma partida espera. Resta o prazer de jogar.',
    playAGame: 'Jogar uma partida',
  },

  local: {
    flipBoard: 'Girar o tabuleiro',
    undoLast: 'Desfazer o último lance',
    gameOver: 'Partida encerrada',
    boardTurning: 'Lance feito: o tabuleiro está girando…',
    turnTo: 'Vez de: {couleur}',
    toMove: 'É a vez',
    autoFlip: 'Giro automático',
    autoFlipHint:
      'O tabuleiro gira depois de cada lance, para cada um ver do seu lado. Espera um segundo, o tempo de ver o lance. Prático com o celular entre os dois.',
  },

  today: {
    title: 'Hoje',
    pointsAria: 'Pontos de hoje',
  },

  myGames: {
    yourUsernameOn: 'seu nome no {service}',
    usernameOn: 'Usuário do {service}',
    vsComputer: 'Contra o computador',
    local: 'Dois na mesma tela',
    vsSomeone: 'Contra alguém',
    won: 'Vitória',
    lost: 'Derrota',
    title: 'Suas partidas',
    hint: 'As que você jogou aqui. Um clique carrega; só falta iniciar a análise.',
    collapse: 'Recolher a lista',
    versus: 'contra {nom}',
    someOpponent: 'um adversário',
    level: '· nível {n}',
    showOthers: 'Mostrar as outras {n} partidas',
  },

  moveReport: {
    analysingProgress: 'análise {n}/{total}',
    centipawnsLost: '{n} centipeões perdidos',
    title: 'Qualidade dos lances',
    acplTitle: 'Perda média por lance, em centipeões: um peão vale cem.',
    hideDetail: 'Ocultar os detalhes',
    showDetail: 'Mostrar os detalhes lance a lance',
  },

  guided2: {
    foundIt: 'Encontrado: era esse o lance.',
    startPosition: 'A posição inicial. Toque em “Próximo” para começar.',
    otherSide: 'Ver o tabuleiro do outro lado',
    seeAnswer: 'Ver a resposta',
    endOfGame: 'Fim da partida',
    skip: 'Pular',
    next: 'Próximo',
  },

  next2: {
    title: 'E agora?',
    andMistakes: ' e {n} erros graves.',
    andOneMistake: ' e {n} erro grave.',
    noSeriousMistake: ' sem erro grave, mas sem precisão.',
    phaseLine: '{phase}: {taux}% de precisão em {coups} lances,{suite}',
    costliestPhase: 'Foi a fase que mais lhe custou.',
    whereItRecurs: 'As posições em que este motivo volta',
    whatProgresses: 'O que faz você progredir no seu nível',
  },

  guided: {
    lostGround: 'Aqui você perdeu terreno. Sua vez de achar algo melhor.',
    tryFirst: 'Jogue o lance que deveria ter jogado, direto no tabuleiro.',
    trySecond: 'Esse não. Veja o que o adversário ameaça e o que está pendurado.',
    tryMore: 'Ainda não: {n} tentativas. A resposta está à espera, se você preferir vê-la.',
  },

  career2: {
    pointsSuffix: 'pts de carreira',
    pointsAria: 'Pontos de carreira: {n}',
    pointsBefore: '{n} pts para {rang}',
    rankProgress: 'Progresso no posto',
    lastRank: 'Último posto: não há nada acima.',
    oldScale:
      'Pontos registrados em uma escala anterior, que o detalhamento acima não consegue reconstruir.',
    dayPointsNote:
      'Os “pontos de hoje” do cartão Hoje são outro contador: somam suas missões do dia, de {total}, e voltam a zero à meia-noite.',
    seeCareerMap: 'Ver o mapa da carreira',
    scale:
      'Uma lição vale {lecon}, um puzzle da carreira {puzzle}, uma vitória em duelo {victoire}. Um capítulo terminado rende {chapitre}, mais {etoile} por estrela, e as estrelas se ganham acertando {sansAide}.',
    noHelp: 'sem ajuda',
    xpLines: {
      lecon: 'lições feitas',
      leconOne: 'lição feita',
      puzzle: 'puzzles resolvidos',
      puzzleOne: 'puzzle resolvido',
      victoire: 'vitórias em duelo',
      victoireOne: 'vitória em duelo',
      chapitre: 'capítulos terminados',
      chapitreOne: 'capítulo terminado',
      etoile: 'estrelas ganhas',
      etoileOne: 'estrela ganha',
    },
    steps: {
      lecon: 'A lição',
      leconDetail: 'De dois a cinco minutos, no tabuleiro',
      puzzles: 'O treino',
      puzzlesDetail: '{n} puzzles sobre o tema',
      puzzlesDetailOne: '{n} puzzle sobre o tema',
      duel: 'O duelo',
      duelDetail: '{n} vitórias a conquistar',
      duelDetailOne: '{n} vitória a conquistar',
      bilan: 'O balanço',
    },
    nextLesson: 'Começar a lição',
    nextPuzzles: 'Ir para os puzzles',
    morePuzzles: 'Mais {n} puzzles',
    morePuzzlesOne: 'Mais {n} puzzle',
    nextDuel: 'Enfrentar o adversário',
    moreDuel: 'Mais uma vitória',
    pointsTowards: '{acquis} / {requis} pontos para {rang}',
    maxRank: 'Posto máximo alcançado',
    pointsWord: 'pontos',
    newRank: 'Novo posto: {rang}',
    starsOutOf3: '{n}/3 estrelas',
    starsOutOf3One: '{n}/3 estrelas',
  },

  moves: {
    start: 'Início',
    previous: 'Lance anterior',
    stopPlayback: 'Parar a reprodução',
    playThrough: 'Reproduzir a partida',
    playThroughLong: 'Reproduzir a partida lance a lance',
    list: 'Lista de lances',
    empty: 'Os lances jogados aparecerão aqui.',
    reviewGroup: 'Rever os lances',
    firstMove: 'Primeiro lance (Home)',
    previousArrow: 'Lance anterior (seta esquerda)',
    nextArrow: 'Próximo lance (seta direita)',
    lastMove: 'Último lance (Fim)',
  },

  gate: {
    stillFree:
      'Jogar, aprender, resolver puzzles e analisar suas partidas continua livre, sem criar nada. A conta é gratuita: um nome, uma senha, e o e-mail é opcional.',
    lookAnyway: 'Ver mesmo assim',
  },

  appli: {
    title: 'O aplicativo Android',
    intro:
      'Le Coup Parfait no seu celular: um ícone na tela inicial, tela cheia e nenhum navegador para abrir.',
    download: 'Baixar o aplicativo',
    fileLine: 'Versão {version} · arquivo APK para Android',
    installTitle: 'Como instalar',
    step1:
      'No seu celular Android, toque em “Baixar o aplicativo”. Se o navegador avisar que esse tipo de arquivo pode ser perigoso, confirme o download.',
    step2:
      'Abra o arquivo le-coup-parfait.apk pela notificação de download ou no app Arquivos, em Downloads.',
    step3:
      'Na primeira vez, o Android bloqueia aplicativos que não vêm da Play Store: toque em “Configurações”, ative “Permitir desta fonte” e volte.',
    step4: 'Toque em “Instalar”. O cavalo aparece na sua tela inicial.',
    fromComputer: 'No computador? Abra esta página no celular.',
    iphone:
      'No iPhone ou iPad não há arquivo para instalar: adicione o site à tela de início pelo Safari, com o botão de compartilhar e depois “Adicionar à Tela de Início”.',
    updatesTitle: 'Atualizações',
    updatesContent:
      'O conteúdo se atualiza sozinho: o aplicativo mostra o site ao vivo, e cada novidade chega na hora.',
    updatesShell:
      'O aplicativo em si muda menos. Quando sai uma versão nova, ele a oferece e a instala por cima da antiga: sua conta, suas partidas e seus ajustes ficam.',
    notificationsTitle: 'Notificações',
    notificationsInApp:
      'O aplicativo avisa você como qualquer outro: um convite para jogar, um pedido de amizade, um lance por correspondência, o desafio do dia. Ative em Preferências, aba Notificações.',
    yourApp: 'Seu aplicativo',
    installedVersion: 'Versão {version}',
    upToDate: 'Atualizado',
    newVersion: 'A versão {version} está pronta.',
    update: 'Atualizar',
    auto: 'Atualização automática',
    updatesByPlay: 'As atualizações chegam pela Play Store, como nos seus outros aplicativos.',
    autoHint:
      'Quando sai uma versão nova, o aplicativo baixa sozinho e abre o instalador. O Android sempre pede sua confirmação.',
    stepAuthorize:
      'Permita que “Le Coup Parfait” instale aplicativos e volte aqui: a atualização vai continuar sozinha.',
    stepDownload: 'Baixando a atualização…',
    stepDownloadPercent: 'Baixando a atualização… {pourcentage}%',
    stepInstaller: 'Confirme a atualização na janela do Android.',
    stepError: 'Não foi possível baixar a atualização. Verifique a conexão e tente de novo.',
    signInTitle: 'Receba avisos neste celular',
    signInBlurb:
      'Entre no aplicativo: você poderá receber convites, lances por correspondência e o lembrete do desafio do dia.',
    bannerTitle: 'Nova versão do aplicativo',
    bannerBlurb: 'A versão {version} é instalada por cima desta: sua conta e suas partidas ficam.',
  },

  suppressionCompte: {
    title: 'Excluir sua conta',
    intro: 'É definitivo: não dá para voltar atrás.',
    erased:
      'O que é apagado: seu e-mail, sua senha, seu progresso, suas análises e estudos, seus amigos, seus desafios, suas notificações, sua pontuação e o histórico dela.',
    kept: 'O que fica: suas partidas, com um nome anônimo (joueur-…), porque também são dos seus adversários. Nada nelas aponta mais para sua conta.',
    password: 'Sua senha',
    confirmName: 'Digite seu nome de usuário, {pseudo}, para confirmar',
    button: 'Excluir minha conta definitivamente',
    done: 'Sua conta foi excluída. Até mais!',
    signedOut: 'Entre primeiro: a exclusão é confirmada com sua senha.',
    admin:
      'Uma conta de administração não pode ser excluída aqui: o nome dela dá direitos, e liberá-lo os entregaria a quem o pegasse depois.',
    forgot: 'Esqueceu a senha? Recupere-a primeiro e volte aqui.',
    link: 'Excluir minha conta',
  },

  confidentialite: {
    title: 'Política de privacidade',
    intro:
      'O que Le Coup Parfait sabe sobre você, por quê, por quanto tempo e como apagar tudo. Sem anúncios, sem medição de audiência, sem revenda: nada disso existe aqui.',
    updated: 'Atualizado: {date}',
    whoTitle: 'Quem é responsável',
    who: 'Este site é uma instância de Le Coup Parfait, um software livre. É mantido por seu administrador, a única pessoa com acesso ao servidor e ao banco de dados.',
    contact: 'Para qualquer pergunta sobre seus dados: {contact}.',
    contactUnknown:
      'Para qualquer pergunta sobre seus dados, escreva ao administrador desta instância.',
    withoutAccountTitle: 'Sem conta',
    withoutAccount:
      'Você pode jogar, aprender e analisar sem conta. Suas preferências e seu progresso ficam então no seu navegador: o servidor não os vê. Um único cookie é gravado, o do idioma, para que as mensagens do servidor usem o certo (um ano).',
    accountTitle: 'Com conta',
    accountPublic:
      'Seu nome de usuário, avatar, pontuações, estatísticas e partidas recentes. São públicos: é assim que funciona uma classificação.',
    accountPassword: 'Um hash da sua senha, nunca a senha em si.',
    accountGoogle:
      'Se você entra com o Google: o identificador da sua conta Google e, se verificado, seu e-mail. O Google, por sua vez, fica sabendo que você entra no Le Coup Parfait.',
    accountEmail: 'Seu e-mail, se você informar: ele só serve para recuperar a senha.',
    accountProgress:
      'Suas partidas, seu progresso (lições, puzzles, carreira, desafio do dia), suas análises e estudos salvos, as contas que seu treinador acompanha, suas amizades e seus desafios.',
    accountSessions:
      'Suas sessões, com o nome do navegador para você reconhecer seus aparelhos, e o cookie que mantém você conectado (30 dias).',
    notificationsTitle: 'Notificações',
    notifications:
      'Se você as ativar, o aparelho é registrado com o seu fuso horário, para que o lembrete diário chegue na hora certa. Em um navegador, o conteúdo é criptografado só para ele: Google, Mozilla ou Apple o repassam sem poder ler. No aplicativo Android, passa pelo Firebase Cloud Messaging, do Google, que pode ler o título e o texto, por exemplo “Alguém convida você para jogar”. “Parar de receber” apaga o registro.',
    outsideTitle: 'O que sai do servidor',
    outsideTablebase:
      'Finais com sete peças ou menos: só a posição é enviada às tabelas de finais do Lichess.',
    outsideImport:
      'Importar suas partidas: o nome de usuário digitado é enviado ao chess.com ou ao Lichess.',
    outsideLichess:
      'Jogar no Lichess, se você vincular sua conta: seu navegador fala diretamente com o Lichess, que vê suas partidas e seu endereço IP. A autorização fica no seu aparelho e nunca chega a este servidor. “Desvincular” a revoga.',
    outsideCoach:
      'Seu treinador, se você o deixar acompanhar uma conta: seu nome de usuário do Chess.com ou do Lichess fica guardado aqui, e nosso servidor lê suas partidas lá regularmente, até você interromper.',
    outsideAi:
      'O assistente de IA, se você o configurar: a posição ou os lances, a análise e sua pergunta vão para o provedor escolhido (OpenAI, Anthropic, Google, Mistral, OVHcloud…), sem os nomes dos jogadores. Sua chave, se necessária, passa por este servidor, que não a guarda nem a escreve em nenhum log. Um modelo local, como o Ollama, é chamado diretamente do seu navegador.',
    outsideEmail: 'Os e-mails de recuperação de senha, enviados ao seu endereço.',
    outsideVoice:
      'A síntese de voz do seu navegador pode usar um serviço on-line, conforme o sistema. A voz do próprio servidor fica no servidor.',
    outsideNothingElse: 'Nada mais: nenhuma fonte, script ou imagem é carregada de outro site.',
    chatTitle: 'O chat nas partidas',
    chat: 'As mensagens de uma partida ao vivo só são guardadas enquanto ela dura. Se você denunciar uma, ela é salva com o nome de usuário do autor para que o administrador possa ler, e apagada em no máximo 90 dias. Os jogadores que você bloqueia ficam no seu navegador.',
    retentionTitle: 'Por quanto tempo',
    retention:
      'Seus dados ficam enquanto sua conta existir. As sessões expiram após 30 dias. O banco de dados é copiado todos os dias e cada cópia é mantida por 14 dias: dados apagados somem de vez depois de duas semanas.',
    deleteTitle: 'Excluir sua conta',
    delete:
      'Você pode excluir sua conta quando quiser, pelo perfil ou pela página dedicada, no aplicativo e no navegador. Tudo o que é só seu é apagado. Suas partidas, que também são dos seus adversários, ficam sob um nome anônimo, sem nada que aponte para você.',
    rightsTitle: 'Seus direitos',
    rights:
      'Você pode pedir uma cópia dos seus dados, a correção ou a exclusão deles escrevendo ao contato indicado acima. Se discordar, também pode procurar a autoridade de proteção de dados do seu país.',
  },

  horsLigne: {
    title: 'Sem conexão',
    pageNeedsNetwork: 'Esta página precisa de uma. Enquanto isso, você pode usar:',
    stillWorks: 'O que funciona sem conexão',
    retry: 'Tentar de novo',
    ratedNeedsNetwork: 'Partidas com rating precisam de conexão.',
    engineTakesOver: 'Sem conexão: o computador continua com o motor do seu aparelho.',
    settingTitle: 'Sem conexão',
    settingBlurb: 'Lições, suas aberturas e partidas contra o computador, até no trem.',
    ready: 'Pronto',
    downloading: 'Baixando… {n}%',
    failed: 'O download parou. Tente de novo.',
    download: 'Baixar',
    downloadSize: 'Baixar ({mo} MB)',
  },

  installDesktop: {
    title: 'No seu computador',
    intro:
      'Um ícone na área de trabalho e uma janela só dele, sem abas nem barra de endereço. Nada para baixar: é o mesmo site.',
    button: 'Instalar neste computador',
    done: 'Instalado: Le Coup Parfait espera por você na área de trabalho.',
    chrome: 'Chrome ou Edge: clique no ícone de instalação à direita da barra de endereço.',
    safari: 'Safari no Mac: menu Arquivo, depois “Adicionar ao Dock”.',
    firefox: 'O Firefox não instala sites: abra esta página no Chrome ou no Edge.',
  },

  install: {
    alreadyDone: 'Já está feito: você está lendo no aplicativo instalado.',
    ios: 'No iPhone e iPad: toque em compartilhar e depois em “Adicionar à Tela de Início”. Isso também libera as notificações.',
    blurb:
      'Um ícone na tela inicial, tela cheia, sem barra de endereço, e nada para baixar de uma loja: é o mesmo site.',
    manual: 'Procure “Instalar” ou “Adicionar à tela inicial” no menu do navegador.',
  },

  leaderboard: {
    unavailable: 'Classificação indisponível',
    unavailableHint: 'Volta em instantes. O resto do site funciona.',
    empty: 'Ainda não há ninguém na classificação',
    intro:
      'Pontuação Glicko-2, como nas grandes plataformas. São necessárias pelo menos {n} partidas para aparecer.',
    gamesAndWinRate: '{n} partidas · {taux}% de vitórias',
    emptyHint:
      'Jogue {n} partidas valendo rating neste ritmo para aparecer aqui. Os dois jogadores precisam de conta.',
    conservativeBefore: 'A ordem usa uma',
    conservativeStrong: 'pontuação prudente',
    conservativeAfter:
      ' — dois desvios-padrão são subtraídos. Quem acabou de ganhar três partidas ainda é uma incógnita e não vai direto para o primeiro lugar. Jogar com regularidade reduz a dúvida e faz você subir.',
    provisionalNote:
      'O ponto de interrogação indica uma pontuação provisória: ela ainda varia muito. São necessárias umas dez partidas para afiná-la, mais com adversários longe do seu nível.',
  },

  verify: {
    alreadyDoneText: 'O endereço de {pseudo} já estava confirmado. Não há mais nada a fazer.',
    thanksText:
      'Obrigado, {pseudo}. Seu endereço servirá para recuperar a senha se você a perder, e para mais nada.',
    incompleteLink: 'Este link está incompleto.',
    serverUnreachable: 'Não foi possível contatar o servidor.',
    alreadyDone: 'Já estava feito',
    confirmed: 'Endereço confirmado',
    accountWorks: 'Sua conta funciona: só falta confirmar o endereço.',
  },

  stakesList: {
    pageIntro:
      '{n} aberturas explicadas pelo que buscam, e não pelas variantes: a ideia, a estrutura de peões, o plano de cada lado e a armadilha dos dez primeiros lances.',
    afterE4: 'Depois de 1.e4',
    afterE4Sub: 'O centro tomado de imediato, e as seis formas de responder.',
    afterD4: 'Depois de 1.d4',
    afterD4Sub: 'Mais lento, mais fechado, com planos que duram trinta lances.',
    noCentrePawn: 'Sem peão no centro',
    noCentrePawnSub: 'A inglesa e a Réti: o centro é controlado de longe, com peças.',
    title: 'O que está em jogo nas aberturas',
    intro:
      'Nenhuma variante para decorar. Saber dez lances de teoria não adianta se no décimo primeiro você não sabe o que busca, e o rival quase sempre sai do livro no quarto. O que fica é o plano: cabe em três frases por abertura e vale para a partida inteira.',
    searchPlaceholder: 'Buscar uma abertura, um código ECO, uma armadilha…',
    searchAria: 'Buscar nas fichas de aberturas',
    noMatch:
      'Nenhuma ficha corresponde a “{recherche}”. O explorador conhece as 3.810 aberturas com nome.',
    explorerNote:
      'Sua abertura não está aqui? O explorador conhece 3.810, reconhece por transposição e dá estatísticas por faixa de nível.',
  },

  game: {
    timeLeftOf: 'Tempo restante de {nom}',
    writesToYou: '{nom} escreveu para você',
    unreadMessages: '{n} mensagens não lidas',
    unreadMessagesOne: '{n} mensagem não lida',
    yourTurn: 'Sua vez',
    opponentTurn: 'O adversário está pensando…',
    thinking: 'Pensando…',
    check: 'Xeque!',
    checkmate: 'Xeque-mate',
    stalemate: 'Afogamento — empate',
    draw: 'Empate',
    resign: 'Desistir',
    offerDraw: 'Propor empate',
    drawOffered: 'Empate proposto',
    acceptDraw: 'Aceitar o empate',
    declineDraw: 'Recusar',
    takeback: 'Voltar o lance',
    takebackRequested: 'Volta solicitada',
    rematch: 'Revanche',
    newGame: 'Nova partida',
    flipBoard: 'Girar o tabuleiro',
    analyse: 'Analisar a partida',
    moves: 'Lances',
    captured: 'Peças capturadas',
    hint: 'Dica',
    showThreats: 'Mostrar as ameaças',
    youWon: 'Você venceu!',
    youLost: 'Você perdeu',
    itsADraw: 'Empate',
    byCheckmate: 'por xeque-mate',
    byResignation: 'por desistência',
    byTimeout: 'por tempo',
    byStalemate: 'por afogamento',
    byRepetition: 'por repetição',
    byFiftyMoves: 'pela regra dos cinquenta lances',
    byInsufficientMaterial: 'material insuficiente',
    ratingChange: 'Classificação',
    over: {
      whiteWins: 'As brancas vencem',
      blackWins: 'As pretas vencem',
      win: 'Vitória!',
      loss: 'Derrota',
      draw: 'Empate',
      close: 'Fechar',
      against: 'contra {adversaire}',
      moveCount: '{n} lances',
      moveCountOne: '{n} lance',
      share: 'Compartilhar',
      shareWin: 'Venci {adversaire} no xadrez em {coups}. Sua vez!',
      shareLoss: '{adversaire} me venceu no xadrez em {coups}. Você faz melhor?',
      shareDraw: 'Empatei com {adversaire} em {coups}. Você faz melhor?',
      shareLocal: 'Uma partida de xadrez terminada em {coups}. Vamos jogar uma?',
      shareCopied: 'Resultado copiado',
      shareCopiedHint: 'Cole onde quiser.',
      shareFailed: 'Não foi possível copiar',
      notRated: 'Partida sem rating:',
      timeoutNoMate: 'o tempo acabou, mas o adversário já não podia dar mate',
      continueUntimed: 'Continuar sem relógio',
      continueUntimedHint: 'O resultado no tempo permanece; o resto não conta nas estatísticas.',
      continuedUntimed: 'Partida retomada depois do fim: este desfecho não conta nas estatísticas.',
      rewindMate: 'Voltar antes do mate',
      rewindMateHint:
        'A derrota ainda conta. Refaça o final para ver o que era possível. “Desfazer” volta mais.',
      pgnEvent: 'Partida de Le Coup Parfait',
      seanceTheme: 'Tema da sessão',
      seanceNever: 'O tema não apareceu nesta partida. Acontece: tente a mesma sessão em outra.',
      seanceFor: 'a seu favor',
      seanceAgainst: 'contra você',
      seanceMovesBefore: 'Apareceu nos seus lances',
      seanceMovesAfter: '— encontre-os na lista ou na análise.',
      questTitle: 'Missão do dia',
      questDone: '— feita',
      questAllDone: 'Todas as missões do dia estão feitas.',
      questRemaining: 'Falta {n} missão hoje.',
      questRemainingPlural: 'Faltam {n} missões hoje.',
      questTodo: 'Ainda não: é preciso vencer. Mais uma partida e pronto.',
      backToQuests: 'Voltar às missões do dia',
      playAgain: 'Jogar outra partida',
      backToMenu: 'Voltar ao menu',
    },
    reasons: {
      checkmate: 'por xeque-mate',
      stalemate: 'por afogamento — o rei não está em xeque, mas nenhum lance é possível',
      resign: 'por abandono',
      timeout: 'no tempo',
      draw: 'de comum acordo',
      insufficientMaterial: 'material insuficiente para dar mate',
      threefold: 'por tripla repetição',
      fiftyMoves: 'pela regra dos cinquenta lances',
      aborted: 'partida cancelada',
      abandoned: 'partida abandonada',
    },
    view2D: 'Vista 2D',
    view3D: 'Vista 3D',
    switchView: 'Mudar de vista',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nou um PGN completo, ou uma posição FEN.',
    doneServer: 'Análise terminada (motor do servidor).',
    doneBrowser: 'Análise terminada (motor do navegador).',
    engineServer: 'Stockfish no servidor',
    engineBrowser: 'Stockfish no navegador',
    hideWhy: 'Ocultar',
    why: 'Por quê?',
    winLossPoints: '−{n} pts',
    title: 'Análise',
    pageTitle: 'A análise, explicada',
    tagShort: 'Lance a lance, o que mudou a partida e qual era o melhor.',
    moveLine: 'Lance {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} pontos de vitória',
    tagLong:
      'Cole uma partida e descubra, lance a lance, o que virou o jogo: o melhor lance no tabuleiro e a razão por extenso.',
    noMove: 'Nenhum lance reconhecido.',
    noMoveHint: 'Cole um PGN, um FEN ou uma lista de lances.',
    failed: 'A análise falhou.',
    tryAgainSoon: 'Tente de novo daqui a pouco.',
    notFound: 'Análise não encontrada.',
    notFoundHint: 'Talvez tenha sido apagada.',
    reopenFailed: 'Não foi possível reabrir essa análise.',
    handedOverEmpty: 'A partida recebida não tinha lances.',
    handedOverEmptyHint: 'Cole o PGN à mão ou jogue outra partida.',
    clipboardUnavailable: 'A área de transferência não está disponível.',
    clipboardUnavailableHint: 'Cole o texto à mão.',
    onlineGames: 'Suas partidas on-line',
    onlineGamesHint:
      'Chess.com ou Lichess, só com o nome de usuário. Não é preciso ter conta aqui, e nada é guardado.',
    gameToAnalyse: 'Partida para analisar',
    halfMoves: '{n} meios-lances',
    pastePlaceholder: 'Cole um PGN, uma lista de lances ou um FEN',
    whichSide: 'De que lado você está?',
    neitherSide: 'Nenhum',
    sideHint: 'As explicações se dirigem a este jogador, também nos lances do adversário.',
    depthLabel: 'Profundidade da análise',
    depthHint:
      'Mais fundo = mais confiável, porém mais lento. 18 basta para os erros de um jogador de clube; 24 para separar dois bons lances.',
    handedOverReady:
      'Sua partida está pronta, com a sua cor definida. Ajuste a profundidade se quiser e inicie a análise.',
    sharedServer:
      'O motor analisa cada posição em um servidor compartilhado: conte uns trinta segundos por partida. É grátis e sem limite, mas há uma só máquina.',
    phasePositionsServer: 'Avaliando posições (motor do servidor)',
    phasePositionsBrowser: 'Avaliando posições (motor do navegador)',
    phaseWriting: 'Escrevendo as explicações',
    abort: 'Abandonar a análise',
    engineNote:
      'A análise usa primeiro o Stockfish do servidor. Se ele não estiver disponível, continua no seu navegador, um pouco menos fundo.',
    pgnEvent: 'Análise de Le Coup Parfait',
    pgnCopied: 'PGN copiado',
    pgnCopiedHint: 'Cole onde quiser: as anotações vão junto.',
    copyRefused: 'O navegador recusou a cópia',
    copyRefusedHint: 'Use “PGN” para obter o arquivo.',
    imageFailed: 'Não foi possível criar a imagem',
    imageFailedHint: 'O navegador não quis desenhar a posição.',
    imageSaved: 'Imagem salva',
    imageSavedHint: 'A posição, com o último lance marcado.',
    gameResult: 'Resultado da partida',
    backToDashboard: 'Voltar ao painel: curva, alternativas, momentos-chave',
    stepByStepTitle: 'Rever passo a passo: um tabuleiro, uma frase, um botão',
    stepByStep: 'Passo a passo',
    voiceOn: 'Ligar a voz',
    voiceOff: 'Desligar a voz',
    copyPgnTitle: 'Copiar o PGN anotado para analisar em outro lugar',
    downloadPgnTitle: 'Baixar a partida anotada em PGN',
    saveImageTitle: 'Salvar a posição como imagem PNG',
    analyseAGame: 'Analisar uma partida',
    otherGame: 'Outra partida',
    recommendedLine: 'Linha recomendada',
    notReplayable: 'Esse lance não pode ser repetido nesta posição: explicá-lo seria inventar.',
    whatYouCouldPlay: 'O que você poderia ter jogado',
    rankTitle: 'Lance nº {rang} de {total} segundo o motor',
    moveNotationTitle: 'O lance, em notação de xadrez',
    scoreTitle: 'Avaliação após este lance, em peões. Positiva: as brancas estão melhor.',
    engineLineTitle: 'Linha prevista pelo motor: {coups}',
    playedTitle: 'O lance que você jogou na partida',
    played: 'jogado',
    bestTitle: 'A primeira escolha do motor nesta posição: o lance a jogar',
    best: 'melhor',
    summary: 'Balanço da partida',
    accuracy: 'Precisão',
    noTurningPoint: 'Nenhum lance virou a partida: a vantagem nunca mudou de lado de repente.',
    keyMoments: 'Momentos-chave',
    winner: 'Vencedor da partida',
    averageLossOf: 'perda média: {acpl} centipeões ·',
    performanceOf: 'desempenho nesta partida ≈ {elo} Elo',
    performanceTitle:
      'O que valem os lances desta partida, não a sua pontuação. Basta um erro grave para perder uma partida bem jogada, e um adversário fraco infla a medida.',
    import: 'Importar uma partida',
    importPlaceholder: 'Cole aqui um PGN, um FEN ou uma lista de lances…',
    analyse: 'Iniciar a análise',
    analysing: 'Analisando…',
    depth: 'Profundidade',
    bestMove: 'Melhor lance',
    yourMove: 'Seu lance',
    evaluation: 'Avaliação',
    evalBar: 'Barra de avaliação',
    whyBetter: 'Por que é melhor',
    engineLines: 'Variantes do motor',
    openingPlayed: 'Abertura jogada',
    estimatedLevel: 'Nível estimado',
    averageLoss: 'Perda média',
    exportPgn: 'Exportar em PGN',
    speak: 'Ler em voz alta',
    stopSpeaking: 'Parar a leitura',
  },

  ia: {
    title: 'Assistente de IA',
    optional: 'Opcional. Todo o resto do aplicativo funciona sem ele.',
    blurbBefore:
      'A explicação de cada lance é escrita pelo aplicativo, off-line e sem nenhuma chave. Conectando sua própria conta você ganha mais uma coisa:',
    blurbStrong: 'pedir a revisão de uma partida inteira e fazer suas próprias perguntas',
    blurbAfter: ': “e se eu tivesse jogado outra coisa?”, “por que essa casa é fraca?”.',
    enable: 'Ativar o assistente',
    enableHint: 'Com sua própria conta, ou com um serviço gratuito que não pede conta.',
    provider: 'Provedor',
    onYourMachine: 'no seu computador',
    keyRequired: 'chave obrigatória',
    keyOptional: 'chave opcional',
    apiKey: 'Chave de API',
    pasteKey: 'Cole sua chave aqui',
    keyOptionalPlaceholder: 'Deixe em branco se o serviço não pedir',
    keyStorage: 'Salva só neste navegador: nunca nos nossos servidores, nunca ligada à sua conta.',
    model: 'Modelo',
    refreshList: 'Atualizar a lista',
    pickModel: '— escolha um modelo —',
    savedModel: '{modele} (salvo)',
    noModelLocal: 'Nenhum modelo detectado. Inicie o serviço, baixe um modelo e atualize.',
    noModelRemote:
      'Informe sua chave para ver a lista, ou digite o identificador do modelo usado pelo seu provedor.',
    retiredModel:
      'Este modelo é de uma geração aposentada. Vai falhar na primeira chamada: escolha um mais recente.',
    seeModels: 'Ver os modelos oferecidos por {fournisseur} ↗',
    answerLength: 'Tamanho das respostas',
    lengthShort: 'bem curto',
    lengthMedium: 'moderado',
    lengthLong: 'detalhado',
    testConnection: 'Testar a conexão',
    testOk: 'responde',
    testKo: 'falhou',
    answers: 'O assistente responde.',
    noAnswer: 'O assistente não responde.',
    remoteKeyBefore: 'Sua chave fica salva neste navegador e só é enviada para',
    remoteKeyMiddle: '. Como os navegadores proíbem chamar esses serviços diretamente, o pedido',
    remoteKeyStrong: 'passa por este servidor',
    remoteKeyAfter:
      ', que o repassa sem guardar nada. Em uma instância que você não hospeda, isso supõe confiar em quem hospeda; um serviço local não tem esse inconveniente.',
    localKeyBefore: 'Este serviço roda no seu computador: o navegador fala com ele diretamente, e',
    localKeyStrong: 'nada passa pelos nossos servidores',
    localKeyAfter:
      '. Se a chamada falhar, em geral é preciso autorizá-lo a responder a páginas da web (variável',
    localKeyEnd: 'para o Ollama).',
    keysCleared: 'Chaves apagadas deste navegador.',
    clearKeys: 'Apagar todas as minhas chaves deste navegador',
    otherService: 'Outro serviço',
    removeProvider: 'Remover {nom}',
    customName: 'Nome',
    customUrl: 'Endereço da API',
    customUrlHint: 'A raiz compatível com OpenAI, sem “/chat/completions”.',
    customAdd: 'Adicionar',
    addOpenAiService: 'Adicionar um serviço compatível com OpenAI',
    badAddress: 'Endereço inválido.',
    badAddressHint: 'Por exemplo: https://api.groq.com/openai/v1',
    defaultCustomName: 'Serviço compatível com OpenAI',
    groupFree: 'Gratuitos',
    groupAccount: 'Com a sua conta',
    noKeyNeeded: 'sem chave',
    freeKey: 'chave gratuita',
    someModelsFree: 'em parte gratuito',
    getKey: 'Criar uma chave em {fournisseur} ↗',
    mayLog: 'Este provedor pode guardar os pedidos gratuitos.',
    nonCommercial: 'Oferta gratuita só para uso não comercial.',
    keyIsBilled: 'Grátis sem chave. Se você informar uma, o uso é cobrado.',
    emptyAnswer:
      'O modelo não respondeu nada. Tente de novo, ou escolha outro nos ajustes do assistente.',
    freeLimit:
      'O limite gratuito deste serviço foi atingido. Escolha outro provedor gratuito ou tente mais tarde.',
    cutShort: 'A resposta parou antes do fim.',
    gameTitle: 'Balanço da partida por uma IA',
    gameInvite:
      'Uma IA revê sua partida a partir da análise do motor: o que a decidiu e o que treinar.',
    gameConnect: 'Conectar uma IA',
    gameStart: 'Fazer o balanço da partida',
    gameWarning: 'Escrito por uma IA: ela pode errar. Valem os números do motor.',
    gameSettings: 'Ajustes do assistente de IA',
    askHabit: 'Qual erro mais se repete?',
    askTraining: 'O que devo treinar esta semana?',
  },

  commentary: {
    winChancesLost: ' · −{n} pts de chance de vitória',
    best: 'melhor',
    listenWhy: 'Ouvir por que {coup}',
    listenExplanationOf: 'Ouvir a explicação de {coup}',
    playInstead: '{coup}: jogue este',
    notReplayable: 'Esse lance não pode ser repetido nesta posição.',
    notReplayableHint: 'Explicá-lo seria inventar.',
    placeholder:
      'O modo comentado está ativado. Depois de cada lance você verá o que podia jogar, com as três melhores opções e o motivo de cada uma.',
    staleBefore: 'Sobre seu lance',
    staleAfter: ': a posição mudou desde então.',
    check: 'Xeque',
    mate: 'Mate',
    review: 'Rever',
    analysing: 'Analisando o lance…',
    muteVoice: 'Silenciar a voz',
    unmuteVoice: 'Ativar a voz',
    replayFull: 'Ouvir de novo a explicação completa',
    replay: 'Ouvir de novo a explicação',
    hideBestMove: 'Ocultar no tabuleiro o lance sugerido',
    showBestMove: 'Mostrar no tabuleiro o lance sugerido',
    bestMoveAria: 'Mostrar o lance sugerido',
    resume: 'Retomar a partida',
    pauseToRead: 'Pausar para ler',
    resumeShort: 'Continuar',
    pauseShort: 'Pausa',
    whatYouCouldPlay: 'O que você poderia ter jogado',
    played: 'jogado',
    yourMoveBest: 'Seu lance: o melhor',
    nothingBetter: 'O motor não tinha nada melhor.',
    disable: 'Desativar o modo comentado',
    toggleTitle: 'Comentar cada lance ao vivo',
    mode: 'Modo comentário',
  },

  quality: {
    brilliant: 'Brilhante',
    great: 'Lance único',
    best: 'Melhor lance',
    excellent: 'Excelente',
    good: 'Bom lance',
    book: 'Teoria',
    forced: 'Lance forçado',
    inaccuracy: 'Imprecisão',
    mistake: 'Erro',
    blunder: 'Erro grave',
    miss: 'Oportunidade perdida',
  },

  legend: {
    aria: 'O que as setas significam',
    safeWins: 'Você ganha material',
    safeWinsTitle: 'Este lance ganha mais do que arrisca.',
    safeSquare: 'Casa segura',
    safeSquareTitle: 'Ali a peça não está atacada, ou está defendida.',
    evenTrade: 'Troca igual',
    evenTradeTitle: 'Você perde tanto quanto captura.',
    losesPiece: 'Você perde a peça',
    losesPieceTitle: 'A peça seria capturada sem compensação suficiente.',
    played: 'Seu lance',
    playedTitle: 'O lance que você acabou de jogar.',
    playedBad: 'Seu lance (erro)',
    playedBadTitle: 'O lance jogado: o motor o considera bem pior.',
    best: 'Jogue este',
    bestTitle: 'O que era melhor jogar no lugar do seu lance, na posição anterior.',
    hint: 'Dica',
    hintTitle: 'O lance sugerido pela dica.',
    look: 'Vale olhar',
    lookTitle: 'O que o treinador está mostrando.',
    danger: 'Ameaça',
    dangerTitle: 'Um lance do adversário para vigiar.',
    solution: 'A solução',
    solutionTitle: 'O lance esperado.',
    yourMoveNamed: '{coup}: seu lance',
    insteadNamed: '{coup}: no lugar do seu lance',
    playedNamed: '{coup}: o lance jogado',
    mistakeNamed: '{coup}: erro',
  },

  learn: {
    title: 'Aprender',
    subtitle: 'Lições guiadas, no seu ritmo, com um tabuleiro e uma voz.',
    pageTitle: 'Aprender xadrez',
    intro:
      '{lecons} lições guiadas, {etapes} etapas e uma voz que explica cada lance. Você pode começar sem saber nada: a primeira lição parte de um tabuleiro vazio.',
    yourProgress: 'Seu progresso',
    lessonsOf: '{faites} / {total} lições',
    resumeWhere: 'Continue de onde parou',
    whereToStart: 'Por onde começar',
    chapterN: 'capítulo {n}',
    stepOf: 'etapa {n} / {total}',
    stepsCount: '{n} etapas',
    chaptersCount: 'capítulos: {n}',
    expandAll: 'Expandir tudo',
    collapseAll: 'Recolher tudo',
    chapterHeading: 'Capítulo {n}',
    doneOf: '{faites} / {total} feitas',
    resumable: 'pode ser retomada',
    totalHours:
      'Cerca de {n} horas de conteúdo no total. Nenhuma lição está bloqueada: vá aonde quiser, na ordem que quiser.',
    palierTitle: 'Seu nível',
    palierBlurb:
      'O programa ordenado pelo que mais custa pontos no seu nível, e os motivos que você realmente deixa passar.',
    palierDetail: 'Com base no seu rating ou em um teste de doze posições',
    principesTitle: 'Princípios e lembrete',
    principesBlurb:
      'Quatro perguntas antes de cada lance e os princípios das três fases, cada um com sua exceção.',
    principesDetail: 'O lembrete também aparece durante suas partidas',
    ecouteTitle: 'Ouvir o programa',
    ecouteBlurb:
      'As lições lidas em voz alta, sem tocar em nada. Para revisar fazendo outra coisa.',
    ecouteDetail: '{etapes} etapas, uma após a outra',
    seanceTitle: 'Sessão de treino',
    seanceShort: 'uma partida em torno de um tema',
    seanceBlurb:
      'Uma partida com um tema anunciado antes de começar e um balanço que diz onde ele apareceu.',
    seanceDetail: 'Adversário adequado ao seu nível',
    chapters: 'Capítulos',
    lessons: 'lições',
    minutes: 'min',
    start: 'Começar',
    resume: 'Continuar',
    completed: 'Concluída',
    locked: 'A desbloquear',
    nextLesson: 'Próxima lição',
    previousLesson: 'Lição anterior',
    yourTurnToPlay: 'Sua vez: jogue o lance indicado.',
    correct: 'Exato!',
    tryAgain: 'Não é bem isso — tente de novo.',
    showMe: 'Mostre-me',
    replay: 'Rever',
    progress: 'Progresso',
    levels: {
      beginner: 'Iniciante',
      intermediate: 'Intermediário',
      advanced: 'Avançado',
    },
  },

  train: {
    title: 'Treinar',
    intro:
      'As mesmas posições, quatro formas de usá-las: procurar o lance certo, reconhecê-lo rápido, resolver uma por dia ou medir seu nível.',
    puzzles: 'Táticas',
    puzzlesBlurb:
      'Uma posição, um lance para encontrar. A dificuldade acompanha a sua, e um erro não encerra o exercício.',
    puzzlesDetail: '6 milhões de posições · 12 temas · rating pessoal',
    rush: 'Puzzle rush',
    rushBlurb: 'O máximo de posições antes que o tempo acabe. Não se calcula mais, se reconhece.',
    rushDetail: '3 minutos, 5 minutos ou sobrevivência · três erros e a rodada acaba',
    daily: 'Desafio do dia',
    dailyBlurb:
      'Uma única posição, a mesma para todo mundo do seu nível. A próxima chega à meia-noite.',
    dailyDetail: 'Conta para a sequência e para as missões do dia',
    dailyDone: 'feito',
    levelTest: 'Teste de nível',
    levelTestBlurb:
      'Doze posições, mais difíceis ou mais fáceis conforme suas respostas. No fim, um nível estimado e o que treinar.',
    levelTestDetail: 'Seis minutos · não mexe no seu Elo nem no seu rating de puzzles',
  },

  progress: {
    title: 'Evoluir',
    intro:
      'As lições e a carreira para aprender, as posições para praticar, as referências à mão. Seu nível diz por onde começar.',
    metaDesc:
      'Seu nível, o teste, as lições guiadas, a carreira e os puzzles, tudo em um só lugar.',
    palier: 'Seu nível',
    palierBlurb: 'O que mais custa pontos no seu nível e os padrões que você deixa passar.',
    palierDetail: 'Com base no seu rating ou no teste de nível',
    levelTest: 'Teste de nível',
    levelTestBlurb:
      'Posições mais ou menos difíceis conforme suas respostas. No fim, um nível e o que treinar.',
    levelTestDetail: 'Não mexe no seu Elo nem no seu rating de puzzles',
    lessons: 'Lições guiadas',
    lessonsBlurb: 'Um tabuleiro, uma voz que explica cada lance e nada bloqueado.',
    lessonsDetail: '{n} lições, das regras ao repertório de aberturas',
    career: 'Carreira',
    careerBlurb: 'Capítulos para vencer, cada um com uma lição, problemas e um duelo.',
    careerDetail: 'Precisa de uma conta, para guardar seu progresso',
    puzzles: 'Táticas',
    puzzlesBlurb: 'Uma posição, um lance a encontrar. A dificuldade acompanha a sua.',
    puzzlesDetail: 'Um erro não encerra o exercício',
    daily: 'Desafio do dia',
    dailyBlurb: 'A mesma posição para todos do seu nível. A próxima chega à meia-noite.',
    dailyDetail: 'Conta para sua sequência',
    dailyDone: 'feito',
  },

  level: {
    title: 'Teste de nível',
    intro:
      'Doze posições, mais ou menos difíceis conforme suas respostas. No fim, um nível estimado e o que fará você progredir.',
    howItWorks: 'Como funciona',
    how1: 'Uma posição, um lance, e a próxima. Se acertar, a seguinte é mais difícil; senão, mais fácil. Sem dicas nem segunda tentativa.',
    how2: 'As posições vêm do catálogo do Lichess, com dificuldade medida em milhões de tentativas. Não é opinião, é medida.',
    how3: 'O teste não muda sua pontuação de puzzles nem seu Elo. Reserve seis minutos.',
    lastTest: 'Último teste: {elo} em {date}. Refazer substituirá esse resultado.',
    start: 'Começar o teste',
    seeMyTier: 'Ver meu nível',
    loadFailed: 'Não foi possível carregar a posição.',
    serviceDown: 'O serviço de puzzles não responde.',
    needsCatalogue: 'O teste volta em breve. Enquanto isso, você pode jogar uma partida.',
    levelSetFailed: 'Seu nível foi medido, mas não foi possível ajustar o adversário inicial.',
    positionOf: 'Posição {n} de {total}',
    positionRating: 'pontuação {cote}',
    whiteToPlay: 'Brancas jogam: encontre o melhor lance.',
    blackToPlay: 'Pretas jogam: encontre o melhor lance.',
    found: 'Encontrado',
    missed: 'Errou',
    theMoveWas: 'O lance era',
    nothingToFix:
      'Nada a corrigir agora: o teste mede, não ensina. Você verá este tema de novo na lista final.',
    nextPosition: 'Próxima posição',
    seeMyLevel: 'Ver meu nível',
    whereWeAre: 'Como está a medição',
    nextAround: 'Próxima posição, por volta de',
    narrowing: 'A estimativa se afina a cada resposta.',
    yourLevel: 'Seu nível estimado',
    foundOf: '{reussies} / {total} encontrados',
    inGame: 'em partida, mais ou menos: a escala do rating do aplicativo',
    range: 'entre {bas} e {haut}',
    pickedUp: 'Seu teste de nível foi recuperado',
    pickedUpHint:
      'Seu rating inicial é {elo}, em vez de começar do zero. As primeiras partidas vão ajustá-lo.',
    unknownPosition: 'Uma das posições do teste não foi encontrada.',
    incoherentRun: 'Este percurso não parece um teste feito até o fim.',
    onPuzzleScale: 'na escala dos puzzles',
    twoNumbers:
      'Os dois números são diferentes, e é normal: um puzzle avisa que há algo a achar; uma partida, nunca. Use o primeiro para escolher adversários e o segundo para exercícios.',
    yourTier: 'Seu nível',
    firstOpponentBefore: 'Primeiro adversário proposto contra o computador:',
    firstOpponentAfter:
      'Os {paliers} níveis continuam acessíveis pelo controle deslizante, nos dois sentidos, e seu rating só muda jogando.',
    whatProgresses: 'O que me faz progredir agora',
    playAtThisLevel: 'Jogar neste nível',
    retake: 'Refazer o teste',
  },

  tier: {
    sources: {
      partie: 'pela sua classificação em partidas',
      puzzle: 'estimado pela sua classificação em puzzles',
      test: 'pelo seu teste de nível',
      declare: 'pelo que você informou no cadastro',
    },
    title: 'Seu nível',
    intro:
      'O programa ordenado não por capítulos, mas pelo que mais lhe custa pontos no seu nível. Nada de novo para aprender aqui: só a ordem em que fazer.',
    yourLevel: 'Seu nível',
    nextTierFrom: 'Próximo nível a partir de {min}: {nom}.',
    takeTest: 'Fazer o teste de nível',
    retake: 'Refazer o teste',
    fromDeclaration:
      'Este número vem da sua resposta no cadastro, não de uma medição. Doze posições bastam para conferir.',
    stale:
      'Sua medição tem {jours} dias. Se você treinou desde então, este programa já não é o seu.',
    testNeutral:
      'Doze posições, seis minutos. O teste não mexe no seu rating nem na pontuação de puzzles.',
    unknown:
      'Ainda não sabemos onde você está: nenhuma partida valendo, nenhum puzzle. Doze posições bastam, sem mexer em nenhuma pontuação.',
    showAnyway: 'Estou começando, mostre mesmo assim',
    weaknesses: 'O que você realmente deixa passar',
    weaknessesCount: '{n} temas medidos',
    weaknessesHint:
      'Calculado com seus puzzles, tema por tema. Os vistos menos de cinco vezes não contam: dois erros em dois não dizem nada.',
    weaknessFound: '{n} de {total} encontrados',
    bestReturn: 'O que mais rende agora',
    tierNamed: 'Nível',
    eloAndAbove: '{min} Elo ou mais',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} alavancas, por ordem de retorno',
    practise: 'Colocar em prática',
    practiseHint:
      'Uma partida de treino no seu nível: adversário na medida, tema anunciado antes, modo comentado e um balanço de onde o tema apareceu.',
    session: 'Sessão de treino',
    sixTiers: 'Os seis níveis',
    backToMine: 'Voltar ao meu nível',
    alreadySeen: 'já visto',
    lessonNamed: 'Lição · {titre}',
    guidedLesson: 'Lição guiada',
    puzzlesOnTheme: 'Puzzles deste tema',
    inGameSpeed: '({cadence}, partidas: {parties})',
    inGameSpeedOne: '({cadence}, partidas: {parties})',
    provisionalLeft: '— ainda provisório: faltam pelo menos {n} partidas para estabilizar',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Princípios e lembrete',
    intro:
      'Quatro perguntas antes de jogar e {n} princípios de conduta, cada um com o caso em que não se aplica.',
    theMemo: 'o lembrete',
    beforeEveryMove: 'Antes de cada lance.',
    memoHint:
      'Dez segundos, nesta ordem. A primeira pergunta é a mais importante e a mais esquecida: nos níveis baixos, o erro mais comum é seguir o próprio plano sem ter olhado o lance do outro lado.',
    showInGame: 'Mostrar o lembrete durante minhas partidas',
    showInGameHint:
      'Um painel recolhível abaixo do tabuleiro, contra o computador. Desligue assim que virar reflexo: é o objetivo de toda ajuda.',
    listTitle: 'Os princípios e suas exceções',
    shownCount: 'Exibidos: {n}',
    opening: 'Abertura',
    endgame: 'Final',
    positional: 'Jogo posicional',
    phase: 'Fase da partida',
    allPhases: 'Tudo',
    middlegameShort: 'Meio-jogo',
    spokenPrinciple: '{regle} {pourquoi} Exceção: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Colocar em prática',
    practiseHint:
      'Um princípio lido não muda nada; um princípio aplicado vinte vezes seguidas muda tudo. As sessões de ensino anunciam um tema antes de começar, justamente para isso.',
    readAloud: 'Cada princípio pode ser ouvido: o alto-falante, à direita.',
  },

  elo: {
    title: 'Calculadora de Elo',
    intro:
      'Seu rating, seu fator K, suas partidas: o que o torneio dá ou custa a você, partida a partida, e sua performance. A fórmula é a da FIDE.',
    yourRating: 'Seu rating',
    ratingRange: 'Entre 1000 e 3500.',
    coefficient: 'Fator K',
    k40: 'menos de 30 partidas válidas, ou menos de 18 anos e abaixo de 2300',
    k20: 'o caso geral, abaixo de 2400',
    k10: 'depois de atingir 2400, mesmo que caia',
    win: 'Vitória',
    drawResult: 'Empate',
    loss: 'Derrota',
    gamesHint: 'rating do adversário, depois o resultado',
    yourGames: 'Suas partidas',
    opponentRating: 'Rating do adversário {n}',
    gameResult: 'Resultado da partida {n}',
    removeGame: 'Remover a partida {n}',
    addGame: 'Adicionar uma partida',
    summary: 'Balanço',
    change: 'Variação',
    newRating: 'novo rating',
    score: 'Pontos',
    expected: 'esperados',
    performance: 'Performance',
    opponentsAt: 'adversários de',
    onAverage: 'em média',
    formulaNote:
      'Pontos esperados pela fórmula logística, com a diferença limitada a 400 pontos como faz a FIDE; performance lida na tabela de conversão dela, limitada a ±800. A federação francesa aplica a mesma fórmula ao seu rating nacional.',
  },

  listen: {
    stepHeader: 'etapa {n} / {total}',
    playing: 'tocando',
    paused: 'em pausa',
    stepOf: 'etapa {n} / {total}',
    title: 'Ouvir o programa',
    intro:
      'O programa lido em voz alta, sem tocar em nada: o treinador fala, o tabuleiro acompanha, a próxima etapa vem quando a frase termina. Para revisar fazendo outra coisa.',
    revisionBefore:
      'As etapas que normalmente pedem um lance são jogadas por você: você ouve a solução em vez de procurá-la. É, portanto, uma',
    revisionStrong: 'revisão',
    revisionMiddle: ' e não um aprendizado. Faça primeiro',
    revisionLink: 'as lições guiadas',
    revisionAfter: 'e ouça-as depois.',
    wholeCurriculum: 'O programa inteiro',
    wouldAskYou: 'Na lição, aqui você teria de responder: {consigne}. O lance é jogado por você.',
    previousStep: 'Etapa anterior',
    nextStep: 'Próxima etapa',
    pause: 'Pausa',
    listen: 'Ouvir',
    previousLesson: 'Lição anterior',
    nextLesson: 'Próxima lição',
    doItForReal:
      'Gostou desta lição? Faça de verdade: {lecon}. Fica o que se jogou, não o que se ouviu.',
  },

  puzzles: {
    solutionSpoken: 'A solução é {coup}',
    title: 'Táticas',
    streakChip: 'sequência de {n}',
    subtitle: 'Seis milhões de posições táticas, ordenadas por tema e por nível.',
    yourRating: 'Sua classificação em táticas',
    findTheMove: 'Encontre o melhor lance',
    whiteToPlay: 'Brancas jogam',
    blackToPlay: 'Pretas jogam',
    correct: 'Bem visto!',
    incorrect: 'Não é esse.',
    solved: 'Resolvido',
    next: 'Próximo problema',
    retry: 'Tentar de novo',
    showSolution: 'Ver a solução',
    themes: 'Temas',
    allThemes: 'Todos os temas',
    streak: 'Sequência',
    loadFailed: 'Não foi possível carregar um problema.',
    unusable: 'Este puzzle não serve',
    unusableHint: 'A posição deste puzzle não corresponde à solução. O próximo estará certo.',
    noneAvailable: 'Nenhum problema disponível',
    emptyBase: 'Os puzzles voltam em breve. Tente de novo daqui a pouco.',
    serviceDown: 'O serviço de puzzles não responde.',
    spokenWhite: 'Brancas jogam. Encontre o melhor lance.',
    spokenBlack: 'Pretas jogam. Encontre o melhor lance.',
    onlyOne: 'Encontre o melhor lance. Só existe um.',
    findBest: '— encontre o melhor lance',
    notIt: 'Não é esse. Tente mais uma vez.',
    solutionIs: 'Solução:',
    dailyDone: 'Desafio do dia concluído!',
    dailyAlreadyDone: 'já feito hoje',
    dailyOnlyOne: 'uma única posição',
    timedRun: 'Contra o relógio',
    solvedTitle: 'Resolvido!',
    solvedDaily:
      'Era a posição do dia, a mesma para todos do seu nível. A próxima chega à meia-noite.',
    solvedFirstTry: 'De primeira. Era exatamente o que havia para ver.',
    solvedAfterTries: 'Bem jogado. Faça outro do mesmo tema para fixar o padrão.',
    failedTitle: 'Errou',
    shouldHavePlayed: 'O lance era',
    replayRevealed:
      'Jogue a posição de novo: é fazendo o lance que você passa a reconhecer o padrão de imediato.',
    replayOrReveal:
      'Jogue a posição de novo, ou peça a solução se travar: é fazendo o lance que você passa a reconhecer o padrão.',
    whatToSee: 'O que havia para ver',
    puzzleRating: 'Pontuação em problemas: {cote}',
    skip: 'Pular',
    restart: 'Recomeçar',
    myQuests: 'Minhas missões',
    leaveDaily: 'Outros problemas',
    seeCategory: 'Mostrar a categoria',
    accountHint:
      'Crie uma conta para acompanhar sua pontuação de puzzles e não rever as mesmas posições.',
    themeNames: {
      all: 'Todos',
      fork: 'Garfo',
      pin: 'Cravada',
      skewer: 'Espeto',
      discoveredAttack: 'Ataque descoberto',
      hangingPiece: 'Peça pendurada',
      mateIn1: 'Mate em 1',
      mateIn2: 'Mate em 2',
      backRankMate: 'Mate do corredor',
      sacrifice: 'Sacrifício',
      promotion: 'Promoção',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Peça presa',
      quietMove: 'Lance quieto',
    },
    dailyPuzzle: 'Problema do dia',
  },

  session: {
    badge: 'sessão',
    opponentLevel: '{elo} Elo · nível {niveau}',
    atThisTier: 'neste nível: {n}',
    title: 'Sessão de treino',
    countOne: 'sessões: {n}',
    countMany: 'sessões: {n}',
    intro:
      'Uma partida contra o computador com um adversário do seu nível, um tema anunciado antes e um balanço que diz onde ele apareceu.',
    whichLevel: 'Em que nível',
    opponentBefore: 'Seu adversário:',
    opponentAfter:
      ', cerca de {elo} Elo, mais ou menos o seu nível. Uma sessão não é uma prova de força: com um adversário forte demais, o tema nunca aparece.',
    whichTheme: 'Sobre que tema',
    pickForMe: 'Escolha por mim',
    beforeStarting: 'Antes de começar',
    commentEachMove: 'Comentar cada lance',
    commentEachMoveHint:
      'Depois de cada lance seu, as três melhores opções com a razão, e a sugerida com uma seta. Também se joga bem sem isso.',
    whatYouWatch: 'O que você procura',
    atTheEnd: 'No fim',
    debriefPromise:
      'O balanço contará as posições em que “{theme}” apareceu, a seu favor e contra você, e dirá em que lances.',
    start: 'Começar a sessão',
    pickTheme: 'Escolha um tema',
  },

  coach: {
    nav: 'Meu treinador',
    navHint: 'Acompanha suas partidas do Chess.com e do Lichess',
    metaTitle: 'Meu treinador',
    metaDesc:
      'O treinador lê suas partidas do Chess.com e do Lichess, analisa e diz o que treinar.',
    title: 'Meu treinador',
    intro: 'Ele analisa suas partidas do Chess.com e do Lichess, mesmo quando você não está.',
    gateTitle: 'O treinador precisa de uma conta',
    gateWhy: 'Ele guarda suas partidas e seus erros no seu nome.',
    gain1: 'Suas partidas do Chess.com e do Lichess, analisadas sozinhas',
    gain2: 'Seus erros, prontos para rever',
    gain3: 'O que treinar primeiro',
    loadFailed: 'Não foi possível falar com seu treinador.',
    saveFailed: 'Não dá para mudar isso agora.',
    toWorkOn: 'Para treinar',
    opening: 'Abertura',
    middlegame: 'Meio-jogo',
    endgame: 'Final',
    adviceOpening: 'É no começo da partida que você mais perde.',
    adviceMiddlegame: 'É no meio da partida que você mais perde.',
    adviceEndgame: 'É no fim da partida que você mais perde.',
    trainOpening: 'Treinar minhas aberturas',
    trainMiddlegame: 'Resolver puzzles',
    trainEndgame: 'Jogar finais',
    yourMistakes: 'Seus erros',
    nothingStandsOut: 'Nada a assinalar',
    keepPlaying: 'Continue jogando: com mais partidas, seu treinador terá mais a dizer.',
    review: 'Rever meus {n} erros',
    reviewOne: 'Rever meu erro',
    won: 'Vitórias',
    drawn: 'Empates',
    lost: 'Derrotas',
    accuracy: 'Precisão',
    percent: '{n}%',
    lastGames: 'Últimas partidas',
    noMistake: 'nenhum erro',
    mistakes: '{n} erros',
    mistakesOne: '1 erro',
    accounts: 'Contas acompanhadas',
    follow: 'Acompanhar',
    stop: 'Parar',
    stopAria: 'Deixar de acompanhar {service}',
    homeLink: 'Meu treinador · {n} erros para rever',
    homeLinkOne: 'Meu treinador · 1 erro para rever',
    followThis: 'Deixar o treinador acompanhar minhas partidas',
    unknownPlayer: 'Nome não encontrado.',
    stateWaiting: 'O treinador procura suas partidas…',
    stateAnalysing: 'Analisando {n} partidas…',
    stateAnalysingOne: 'Analisando 1 partida…',
    stateUpToDate: 'Em dia',
    stateTrouble: 'Sem resposta, ele tentará de novo.',
  },

  revoir: {
    nav: 'Meus erros para rever',
    navHint: 'Seus próprios erros, de volta na hora certa',
    metaTitle: 'Meus erros para rever',
    metaDesc: 'Os erros das suas análises voltam em intervalos crescentes até você jogá-los bem.',
    title: 'Meus erros para rever',
    intro:
      'Os erros das suas análises voltam aqui. Se você achar o lance, a posição volta mais tarde; senão, amanhã.',
    dueToday: 'Para rever hoje: {n}',
    box: 'Caixa {n} de {max}',
    findBetter: 'Ache algo melhor que {coup}',
    findBetterHint: 'Foi o que você jogou nesta posição. Havia algo melhor.',
    dontKnow: 'Não estou vendo',
    notThis: 'Esse não.',
    foundTitle: 'Encontrado',
    foundHint: 'Volta: {date}.',
    missedTitle: 'Desta vez não',
    missedHint: 'Volta amanhã.',
    bestWas: 'Melhor lance:',
    youPlayed: 'Na sua partida:',
    why: 'Por quê',
    next: 'Próxima posição',
    finish: 'Terminar',
    doneTitle: 'Revisão terminada',
    doneScore: 'Encontrados hoje: {ok} de {n}.',
    doneHint: 'Os que você errou voltam amanhã, os outros mais tarde.',
    backToProgress: 'Voltar a Progredir',
    nothingDue: 'Nada para rever hoje',
    nothingDueHint: 'Próxima revisão: {date}.',
    noAnalysis: 'Ainda sem análises',
    noAnalysisHint:
      'Analise uma partida sua depois de entrar na conta: os erros virão para cá, para você rever até jogar bem.',
    analyse: 'Analisar uma partida',
    noMistake: 'Nenhum erro encontrado',
    noMistakeHint: 'Suas análises salvas não têm erros seus, ou não se sabia a sua cor.',
    catchingUp: 'Procurando os erros nas suas análises…',
    loadFailed: 'Não foi possível carregar seus erros.',
    needsAccount: 'Rever os erros requer uma conta',
    needsAccountHint:
      'Seus erros vêm das análises salvas, e a revisão precisa reencontrar você no dia seguinte: é preciso saber de quem são.',
    gateTitle: 'Rever os erros requer uma conta',
    gateWhy:
      'As posições vêm das suas análises salvas, e o calendário precisa se lembrar de você de um dia para o outro.',
    gain1: 'Seus erros, tirados de cada partida que você analisa',
    gain2: 'Eles voltam depois de 1, 2, 4, 8 e 16 dias enquanto você acertar',
    gain3: 'A explicação de cada erro, depois que você joga a posição',
  },

  mesOuvertures: {
    nav: 'Minhas aberturas',
    navHint: 'Escolha e repita até saber de cor',
    metaTitle: 'Minhas aberturas',
    metaDesc:
      'Escolha suas aberturas e repita-as lance a lance, em intervalos cada vez maiores, até saber de cor.',
    title: 'Minhas aberturas',
    intro: 'Escolha suas aberturas e repita-as até saber de cor.',
    asWhite: 'De brancas',
    asBlack: 'De pretas',
    pickOne: 'Escolha uma primeira abertura abaixo.',
    upToDate: 'Tudo em dia. Próxima sessão em {date}.',
    today: '{n} linhas para jogar',
    todayOne: '1 linha para jogar',
    start: 'Começar',
    progressOf: 'Progresso: {nom}',
    replay: 'Repetir: {nom}',
    quit: 'Sair',
    doneTitle: 'Sessão concluída',
    doneHint: 'Suas linhas voltarão na hora certa.',
    backToList: 'Minhas aberturas',
    yourMove: 'Qual é o seu lance?',
    playThis: 'Jogue {coup}',
    alsoPlayed: 'Esse também se joga. Procure o outro lance.',
    showMe: 'Mostre-me',
    seen: 'Sua vez, sem ajuda',
    clean: 'Sem erros',
    again: 'Vai voltar no fim da sessão',
    fromMemory: 'Repetir de memória',
    next: 'Continuar',
    train: 'Treinar',
  },

  rush: {
    errorsOf: '{n} erros de {max}',
    errorsOfOne: '{n} erros de {max}',
    title: 'Contra o relógio',
    whiteToPlay: 'Brancas jogam: ache o lance, rápido.',
    blackToPlay: 'Pretas jogam: ache o lance, rápido.',
    hint: 'Um problema após o outro, cada vez mais difícil. Três erros e acaba.',
    threeMinutes: '3 minutos',
    threeMinutesHint: 'A mais intensa. Você para de calcular e começa a reconhecer.',
    fiveMinutes: '5 minutos',
    fiveMinutesHint: 'O tempo de pegar o ritmo.',
    survival: 'Sobrevivência',
    survivalHint: 'Sem relógio. Três erros e acabou.',
    preparing: 'Preparando…',
    start: 'Começar',
    footer:
      'Os puzzles ensinam a encontrar; este ensina a reconhecer. É o que mais falta nas partidas rápidas.',
    backToPuzzles: 'Voltar aos problemas',
    solvedCount: 'puzzles resolvidos',
    solvedOne: 'puzzle resolvido',
    recordIs: 'Seu recorde:',
    puzzlesWord: 'puzzles.',
    solvedWord: 'resolvidos',
    newRecord: 'Novo recorde',
    recordStays: 'Seu recorde continua em {n}.',
    playAgain: 'Jogar de novo',
    changeMode: 'Mudar de modo',
    stopRun: 'Parar',
  },

  duel: {
    title: 'Duelo de puzzles',
    hint: 'Os mesmos puzzles, três minutos, três erros no máximo. Ganha quem resolver mais.',
    challenge: 'Desafiar',
    challengeFriend: 'Desafiar um amigo',
    noFriends: 'Ainda ninguém para desafiar',
    noFriendsHint: 'Adicione um amigo e volte aqui.',
    addFriend: 'Adicionar um amigo',
    needsAccount: 'Um duelo requer uma conta',
    from: '{pseudo} desafia você para um duelo de puzzles',
    detail: '{n} min · os mesmos puzzles',
    waitingAnswer: 'Esperando a resposta de {pseudo}…',
    waitingPlayer: 'Esperando {pseudo}…',
    waitingHint: 'O duelo começa assim que os dois estiverem aqui.',
    declined: '{pseudo} recusou.',
    gone: 'Este duelo não existe mais',
    allDuels: 'Escolher um amigo',
    getReady: 'Tudo pronto?',
    seriesOver: 'Você terminou!',
    waitingEnd: '{pseudo} ainda está jogando.',
    won: 'Você ganhou!',
    lost: 'Você perdeu',
    draw: 'Empate',
    fewerErrors: 'Decidido pelos erros.',
    rematch: 'Revanche',
    stop: 'Parar',
    offline: 'Conexão perdida. Tentando de novo…',
  },

  correspondence: {
    daysLeft: 'faltam {n} dias',
    dayLeftOne: '{n} dia restante',
    title: 'Correspondência',
    hint: 'Um lance quando você puder. Ninguém espera na frente da tela.',
    needsAccount: 'A correspondência exige uma conta',
    needsAccountHint:
      'Uma partida que dura semanas precisa reencontrar você de uma sessão para outra.',
    moveRefused: 'Lance recusado.',
    noGame: 'Nenhuma partida. Comece uma com alguém da sua agenda.',
    newGame: 'Nova partida',
    newGameHint: 'Ela começa na tela de jogo, escolhendo um ritmo em dias.',
    playSomeone: 'Jogar com alguém',
    yourTurnIn: 'Sua vez: {temps}',
    waiting: 'Em espera',
    finished: 'terminada · {resultat}',
    yourTurnShort: 'sua vez · {temps}',
    waitingShort: 'aguardando',
    overdue: 'prazo vencido',
    hoursLeft: 'faltam {n} h',
    resignConfirm: 'Abandonar esta partida?',
    pickAGame: 'Escolha uma partida à esquerda, ou comece uma com alguém da sua agenda.',
    versus: 'contra {nom}',
    youPlayDay: '· você joga de {couleur} · dias por lance: {n}',
    youPlayDays: '· você joga de {couleur} · dias por lance: {n}',
    gameOver: 'Partida encerrada: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Mates elementares',
        texte:
          'Dar mate em um rei sozinho: com a dama, com a torre, com duas torres, com dois bispos e, por fim, com bispo e cavalo, o único que exige um método de verdade. Sem essas técnicas, ganhar material não serve para nada.',
      },
      pawn: {
        nom: 'Finais de peões',
        texte:
          'Só reis e peões. Os mais simples na aparência e os mais implacáveis: um único lance impreciso transforma uma vitória em empate. É aqui que se aprendem a oposição e a regra do quadrado.',
      },
      bishop: {
        nom: 'Finais de bispos',
        texte:
          'O bispo é forte em posições abertas, mas só controla metade das casas. Daí a armadilha do bispo da cor errada, que empata finais ganhos com um peão a mais.',
      },
      knight: {
        nom: 'Finais de cavalos',
        texte:
          'O cavalo é lento: precisa de vários lances para atravessar o tabuleiro. Nesses finais, a posição do rei conta muito mais que a do cavalo.',
      },
      'knight-bishop': {
        nom: 'Bispo contra cavalo',
        texte:
          'O confronto clássico. Posição aberta e peões nas duas alas: o bispo domina. Posição fechada e peões bloqueados: o cavalo leva vantagem.',
      },
      'rook-pawn': {
        nom: 'Finais de torres e peões',
        texte:
          'De longe os mais frequentes na prática. Lucena, Philidor, a torre atrás do peão passado: algumas posições-chave bastam para salvar ou ganhar centenas de partidas.',
      },
      'rook-pieces': {
        nom: 'Torre contra peças',
        texte:
          'Torre contra bispo, contra cavalo, contra duas peças menores. Forças desequilibradas em que a contagem de pontos não diz quase nada.',
      },
      queen: {
        nom: 'Finais de damas',
        texte:
          'A dama dá xeque sem parar: esses finais são jogados no fio da navalha, entre a vitória forçada e o xeque perpétuo.',
      },
    },
    configurations: '{n} configurações',
    solvedOf: '{n} / {total} resolvidos',
    drawHeld: 'Empate garantido!',
    missingBase: 'Finais indisponíveis',
    source: 'Posições tiradas de {depot}, sob a licença GPL-3.0.',
    missingBaseHint: 'Os finais voltam logo. Tente de novo em um momento.',
    title: 'Treino de finais',
    intro:
      '{n} posições classificadas. Você recebe um objetivo, ganhar ou segurar o empate, e o computador se defende o melhor que pode. É preciso jogar até o fim: não há solução para recitar.',
    yourObjective: 'Seu objetivo',
    piecesCount: '{n} peças',
    solved: 'final resolvido',
    difficultyOf: 'dificuldade {n}/5',
    spokenDraw: 'Você joga com as {couleur}. Segure o empate.',
    spokenMate: ' Há mate em {n} lances, no melhor caso.',
    playAndWin: 'Você joga com as {couleur}. Ganhe esta posição.{mat}',
    allFamilies: 'Todas as famílias',
    win: 'Ganhar',
    holdDraw: 'Segurar o empate',
    mateIn: ' · mate em {n}',
    winWithMate: 'Ganhar: mate em {n} lances, no melhor caso',
    wonMessage: 'Ganhou. A técnica é sua.',
    drawnMessage: 'Empate garantido. Exatamente o que era preciso.',
    thisExercise: 'este exercício',
    listenInstruction: 'Ouvir a instrução',
    youPlay:
      'Você joga com as {couleur}. O computador se defende como pode: não vai dar nada de graça.',
    won: 'Ganhou!',
    missed: 'Objetivo perdido',
    lost: 'Posição perdida',
    retryWin:
      'A posição estava ganha. Tente de novo: em um final, uma imprecisão basta para jogar tudo fora.',
    retryDraw: 'Era preciso segurar. Tente de novo, procurando a casa exata do seu rei.',
    acquired: 'Técnica adquirida. Passe para a próxima posição, um degrau mais difícil.',
    fiftyMoves:
      'Vale a regra dos cinquenta lances: sem progresso, a partida é declarada empatada, o que é um fracasso quando o objetivo é ganhar.',
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Nenhum lance registrado.',
    noMoveHint: 'Conecte um tabuleiro eletrônico para a partida se escrever sozinha.',
    intro:
      'Coloque o aparelho entre os dois jogadores. Cada um toca no seu lado depois de jogar, como num relógio mecânico. Com um tabuleiro eletrônico não é preciso tocar em nada: ele vê o lance, muda o relógio e escreve a partida.',
    start: 'Começar: brancas jogam',
    startHint: 'O primeiro toque inicia o relógio das brancas sem descontar tempo.',
    analyse: 'Analisar a partida',
    asSeenByBoard: 'A partida vista pelo tabuleiro',
  },

  savedAnalyses: {
    sourceLocal: 'Partida jogada aqui',
    sourceChesscom: 'Importada do Chess.com',
    sourceLichess: 'Importada do Lichess',
    sourcePgn: 'PGN colado',
    depth: 'profundidade {n}',
    accuracy: 'precisão: {n}%',
    unshareAria: 'Parar de compartilhar a análise {blancs} – {noirs}',
    shareAria: 'Compartilhar a análise {blancs} – {noirs}',
    title: 'Suas análises',
    unshare: 'Parar de compartilhar: o link deixa de funcionar',
    share: 'Compartilhar por link, sem conta',
    forget: 'Esquecer esta análise',
    forgetNamed: 'Esquecer a análise {blancs} – {noirs}',
    removeFailed: 'Não foi possível retirá-lo.',
    linkRemoved: 'Link retirado',
    linkRemovedHint: 'A análise não está mais acessível por esse link.',
    shareFailed: 'Não foi possível compartilhar.',
    linkCopied: 'Link copiado',
    shareLink: 'Link de compartilhamento',
    deleteFailed: 'Não foi possível apagá-la.',
    hint: 'Já calculadas: reabrem na hora, o motor não trabalha de novo.',
  },

  streak: {
    days: '{n} dias',
    dayOne: '{n} dia',
    daysShort: '{n} d',
    record: 'recorde: {n}',
    inARow: '{n} dias seguidos',
    inARowOne: '{n} dia seguido',
    goToDaily: 'dias seguidos: ir ao desafio do dia',
    seeStreak: 'dias seguidos: ver sua sequência',
    streakOf: 'Sequência de {n}',
    lastSevenDays: 'os últimos sete dias · hoje à direita',
    resetsToZero: 'Um dia sem nada e a chama recomeça do zero.',
    todayBefore: 'Hoje:',
    questsOf: 'missões de {total}.',
    questOf: 'missão de {total}.',
    atStake: ' Sua sequência está em jogo.',
    dailyAlreadyDone: 'Desafio do dia já feito',
    takeDaily: 'Fazer o desafio do dia',
    ofOneDay: 'sequência de {n} dia',
    ofDays: 'sequência de {n} dias',
    dayCounts:
      'Um dia conta assim que uma das {n} missões é cumprida, e o desafio do dia é uma delas.',
    otherQuests: 'Ver as outras {n} missões',
  },

  stakes: {
    listenStakes: 'Ouvir o que está em jogo: {nom}',
    spoken:
      '{nom}. {idee} A estrutura: {structure} O plano das brancas: {planBlancs} O plano das pretas: {planNoirs} A armadilha: {piege}',
    forWhite: 'para as brancas',
    forBlack: 'para as pretas',
    whitePlan: 'O plano das brancas',
    blackPlan: 'O plano das pretas',
    structure: 'A estrutura',
    trap: 'A armadilha',
    guidedLesson: 'A lição guiada',
    seeOnBoard: 'Ver no tabuleiro',
  },

  errors: {
    somethingWrong: 'Algo deu errado',
    somethingWrongHint:
      'Não foi possível mostrar a tela. Não é culpa sua e provavelmente não é definitivo: tentar de novo costuma bastar.',
    notFound: 'Esta página não existe',
    notFoundHint:
      'O endereço pode ser antigo, ou a partida, o perfil ou o estudo que você procura foi apagado.',
    incidentRef: 'Referência do incidente:',
    backHome: 'Voltar ao início',
    playAGame: 'Jogar uma partida',
  },

  arenas: {
    running: 'Em andamento',
    scheduled: 'Próximas',
    finished: 'Encerradas',
    createFailed: 'Não foi possível criar.',
    created: 'Arena criada.',
    createdHint: 'Começa em cinco minutos.',
    soloBlurb:
      'Você contra o computador. De três a sete adversários, de força escolhida ou variada, e classificação por pontos.',
    title: 'Arenas',
    hint: 'Chegue e saia quando quiser. Ao terminar uma partida, você recebe outro adversário.',
    namePlaceholder: 'Nome da arena: “Blitz de quinta”',
    nameAria: 'Nome da nova arena',
    create: 'Criar',
    createHint: '3 minutos por partida, 45 minutos de arena, começa em 5 minutos.',
    none: 'Nenhuma arena',
    noneSignedIn: 'Crie uma: começará em cinco minutos, o tempo de os outros chegarem.',
    noneSignedOut: 'Entre para criar uma.',
    footer:
      'Uma arena só vale com gente: com três jogadores é uma sala de espera disfarçada. Avise seus amigos antes de abrir uma.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Aberturas de flanco',
        texte:
          'Tudo o que não começa nem com 1.e4 nem com 1.d4 d5: inglesa, Réti, holandesa, Benoni.',
      },
      B: {
        nom: 'Semiabertas',
        texte: '1.e4 seguido de algo diferente de 1…e5: siciliana, Caro-Kann, Pirc, escandinava.',
      },
      C: {
        nom: 'Abertas e francesa',
        texte: '1.e4 e5: espanhola, italiana, gambito do rei, além da defesa francesa.',
      },
      D: {
        nom: 'Fechadas e Grünfeld',
        texte: '1.d4 d5: o gambito da dama e suas inúmeras ramificações, mais a Grünfeld.',
      },
      E: {
        nom: 'Índias',
        texte: '1.d4 Cf6 sem 2…d5: nimzoíndia, índia da dama, índia do rei, catalã.',
      },
    },
    englishName: 'Nome em inglês: {nom}',
    movesCount: '{n} lances',
    movesCountOne: '{n} lance',
    gamesCount: '{n} partidas',
    moveGames: '{coup}: {n} partidas',
    title: 'Aberturas',
    subtitle: '3810 aberturas catalogadas, explicadas e jogáveis.',
    explorer: 'Explorador',
    searchPlaceholder: 'Buscar uma abertura, um código ECO…',
    variations: 'variantes',
    playThis: 'Jogar esta linha',
    mainLine: 'Linha principal',
    popularity: 'Popularidade',
    whiteWins: 'Brancas',
    draws: 'Empates',
    blackWins: 'Pretas',
    catalogued: '{n} aberturas catalogadas.',
    bothColours: 'Você joga com as duas cores',
    bothColoursAfter:
      '— é um tabuleiro de estudo, ninguém responde. Avance lance a lance e veja aonde cada ramo leva.',
    stakesLink: 'O que está em jogo nas {n} aberturas de clube',
    exactlyListed: 'Posição registrada exatamente.',
    lastKnown: 'Última posição conhecida no lance {n}. Você saiu da teoria.',
    startHint:
      'Faça um primeiro lance no tabuleiro ou escolha uma abertura na lista. Cada ramo traz nome e código: você verá a abertura se definir.',
    unlisted: 'Esta posição não está catalogada. Jogue um lance conhecido ou escolha uma abertura.',
    continuations: 'Continuações teóricas',
    searchOpening: 'Procurar uma abertura ou código ECO…',
    searchAria: 'Buscar uma abertura',
    searchTitle: 'Procurar uma abertura',
    searchHint:
      'Digite um nome (siciliana, francesa, gambito da dama) ou escolha acima um volume ECO.',
    datasetNote: 'Dados {source}, domínio público (CC0).',
    bandBeginner: 'Iniciante',
    bandClub: 'Clube',
    bandStrong: 'Forte',
    whatIsPlayed: 'O que se joga aqui',
    coverageBefore: 'As estatísticas cobrem os primeiros',
    coverageStrong: '{n} lances',
    coverageAfter: '. Além disso, cada posição é rara demais para uma porcentagem dizer algo.',
    tooRare:
      'Menos de quarenta partidas neste nível a partir desta posição: pouco para dizer algo honesto. Você já saiu dos caminhos conhecidos.',
    footer:
      '{parties} partidas · lance {coup} de {total} cobertos · a segunda porcentagem é a pontuação de quem joga, empate vale meio ponto.',
    masterGames: 'Partidas de mestres',
  },

  chapitres: {
    c1: {
      titre: 'As peças e seus caminhos',
      objectif: 'Saber mover cada peça e reconhecer um xeque-mate.',
    },
    c2: {
      titre: 'Não deixar nada pendurado',
      objectif: 'Verificar, antes de cada lance, o que o adversário pode capturar.',
    },
    c3: {
      titre: 'Tirar as peças de casa',
      objectif: 'Desenvolver, rocar, ocupar o centro, nessa ordem.',
    },
    c4: {
      titre: 'O garfo e a cravada',
      objectif: 'Enxergar os dois temas que mais ganham partidas.',
    },
    c5: {
      titre: 'Concluir uma partida ganha',
      objectif: 'Dar mate com a dama e depois com a torre. Sem hesitar.',
    },
    c6: {
      titre: 'Resistir a um ataque',
      objectif: 'Sem pânico: defender e depois golpear no centro.',
    },
    c7: {
      titre: 'Contar o material',
      objectif: 'Saber se uma troca é boa antes de fazê-la.',
    },
    c8: {
      titre: 'Uma abertura só sua',
      objectif: 'Jogar os oito primeiros lances sem pensar, com as duas cores.',
    },
    c9: {
      titre: 'Aceitar ou recusar um gambito',
      objectif: 'Decidir entre o peão oferecido e o tempo que ele custa.',
    },
    c10: {
      titre: 'Os finais de peões',
      objectif: 'Ganhar o final que todo mundo perde: rei e peões.',
    },
    c11: {
      titre: 'O plano, não o lance',
      objectif: 'Escolher uma fraqueza adversária e fazer três lances em direção a ela.',
    },
    c12: {
      titre: 'Sem rede',
      objectif: 'Uma partida inteira, sem dicas e sem comentários. Só você.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Primeiro passo',
      condition: 'Terminar o capítulo 1',
    },
    'sans-faute': {
      nom: 'Sem erros',
      condition: 'Conquistar três estrelas em um capítulo',
    },
    triplette: {
      nom: 'Trinca',
      condition: 'Três estrelas em três capítulos',
    },
    tacticien: {
      nom: 'Olho tático',
      condition: 'Resolver 25 puzzles da carreira',
    },
    erudit: {
      nom: 'Erudição',
      condition: 'Ver as doze lições da carreira',
    },
    revanche: {
      nom: 'Revanche',
      condition: 'Ganhar depois de três derrotas seguidas',
    },
    expeditif: {
      nom: 'A jato',
      condition: 'Ganhar uma partida em menos de 25 lances',
    },
    chirurgien: {
      nom: 'Mão firme',
      condition: 'Ganhar um duelo sem pedir ajuda',
    },
    'mi-chemin': {
      nom: 'No meio do caminho',
      condition: 'Chegar ao capítulo 7',
    },
    'sans-filet': {
      nom: 'Sem rede',
      condition: 'Terminar o capítulo 12',
    },
    couronne: {
      nom: 'A coroa',
      condition: 'Terminar a carreira inteira',
    },
  },

  career: {
    tag: 'Modo carreira',
    intro:
      'De “saber como as peças se movem” a “uma partida inteira sem rede”. Cada capítulo tem uma lição, cinco puzzles e um adversário escolhido pelo que faz você treinar.',
    needsAccount: 'A carreira guarda o seu lugar.',
    needsAccountHint:
      'É preciso uma conta para guardar seu avanço nos doze capítulos. É grátis: um nome de usuário e uma senha.',
    restartConfirm: 'Recomeçar a carreira do primeiro capítulo?',
    restartHint: 'Suas estrelas, pontos e conquistas da carreira serão apagados.',
    restartAction: 'Recomeçar',
    restarted: 'Carreira reiniciada.',
    restartFailed: 'Não foi possível recomeçar.',
    finished: 'Carreira concluída.',
    finishedHint:
      'Os doze capítulos ficaram para trás. O que vem agora se joga contra pessoas: é aí que começam as verdadeiras surpresas.',
    challengeSomeone: 'Desafiar alguém',
    doItAllAgain: 'Refazer tudo',
    restart: 'Reiniciar',
    starsTitle: 'Estrelas ganhas em todos os capítulos',
    badgesTitle: 'Conquistas desbloqueadas',
    losingStreak: '{n} derrotas seguidas: acontece.',
    easedBefore: 'O adversário desce para',
    easedAfter:
      'nesta tentativa, o bastante para você se reencontrar. Rever a lição costuma ajudar mais que outra partida: é lá que se explica o que custa pontos.',
    easedNone:
      'Seu adversário já é o mais fraco da escala: não há outro mais brando. Rever a lição costuma ajudar mais que outra partida: é lá que se explica o que custa pontos.',
    reviewLesson: 'Rever a lição',
    playAnyway: 'Jogar mesmo assim',
    comingUp: 'em breve',
    starsOf3: '{n}/3 estrelas',
    chapterOf: 'Capítulo {n} de {total}',
    allDone: 'Tudo feito: o próximo capítulo se abre.',
    streakNote: '{n} derrota: ela não conta contra você, só as vitórias fazem avançar.',
    streakNotePlural: '{n} derrotas: elas não contam contra você, só as vitórias fazem avançar.',
    badges: 'Conquistas · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Recusar o pedido de {pseudo}',
    nowFriends: '{pseudo} também tinha convidado você: agora são amigos.',
    requestSent: 'Pedido enviado a {pseudo}.',
    watchGameOf: 'Assistir à partida de {pseudo} contra {adversaire}',
    seeProfileOf: 'Ver o perfil de {pseudo}',
    title: 'Meus amigos',
    hint: 'Adicione as pessoas com quem você joga e comece uma partida com um clique.',
    needsAccount: 'A agenda exige uma conta',
    needsAccountHint:
      'Os amigos são encontrados pelo nome de usuário, então você precisa de um. Leva dez segundos, sem e-mail.',
    challengeSent: 'Desafio enviado a {pseudo}.',
    challengeSentHint: 'Aguardando a resposta.',
    copyRefused: 'O navegador recusou a cópia.',
    copyRefusedHint: 'Selecione o link à mão.',
    inviteTitle: 'Convidar alguém que ainda não está aqui',
    inviteHint: 'Envie este link. Ao criar a conta, vocês já serão amigos.',
    oneRequest: 'Um pedido de amizade',
    manyRequests: 'Pedidos de amizade: {n}',
    accept: 'Aceitar',
    decline: 'Recusar',
    addExisting: 'Adicionar alguém já cadastrado',
    searchPlaceholder: 'Nome de usuário…',
    searchAria: 'Procurar um jogador',
    nobodyNamed: 'Ninguém com esse nome. Envie o link de convite.',
    add: 'Adicionar',
    myBook: 'Minha agenda',
    timeControl: 'Ritmo',
    emptyBook:
      'Ninguém ainda. Envie o link de convite ou procure o nome de usuário de quem já tem conta.',
    cancelChallenge: 'Retirar este desafio',
    challengeSomeone: 'Desafiar {pseudo}',
    play: 'Jogar',
    removeFromBook: 'Remover {pseudo} da agenda',
    remove: 'Remover {pseudo}',
    pendingRequests: 'Pedidos de amizade pendentes:',
    pendingGames: 'Partidas em espera',
    linkGame: 'Partida por link',
    ratedSuffix: ' · valendo rating',
    join: 'Entrar',
    deleteGame: 'Excluir esta partida',
    expired: 'expirado',
    expiresIn: 'expira em {temps}',
    online: 'On-line',
    offline: 'Off-line',
  },

  password: {
    title: 'Senha esquecida',
    disabled: 'A recuperação por e-mail não está ativa neste servidor.',
    intro: 'Escreva o endereço da sua conta: enviaremos um link para você escolher outra senha.',
    notPossible: 'Ainda não é possível aqui',
    notPossibleHint: 'Este servidor não envia e-mails por enquanto, então não pode mandar um link.',
    askTheHost:
      'Escreva para quem hospeda este site: seu acesso pode ser devolvido. Sua senha não mudou.',
    backToSignIn: 'Voltar para a entrada',
    sent: 'Enviado',
    sentBody:
      'Se este endereço pertencer a uma conta, o link está a caminho. Ele vale por uma hora.',
    checkSpam: 'Nada depois de alguns minutos? Veja no spam.',
    emailLabel: 'Endereço de e-mail',
    emailHint: 'O que você deu no cadastro.',
    sending: 'Enviando…',
    sendLink: 'Enviar o link',
    requestFailed: 'O pedido falhou.',
    serverUnreachable: 'Não foi possível contatar o servidor.',
    noEmailNote: 'Só é possível recuperar uma conta com endereço confirmado.',
  },

  profile: {
    unavailable: 'Perfil indisponível',
    addressConfirmed: 'Endereço confirmado: {adresse}',
    title: 'Perfil',
    rating: 'Classificação',
    eloAndPeak: 'Elo {elo} · recorde {record}',
    winsShort: '{n} V',
    drawsShort: '{n} E',
    lossesShort: '{n} D',
    provisional: 'provisória',
    gamesPlayed: 'partidas',
    winRate: 'Vitórias',
    bestWin: 'Melhor vitória',
    statistics: 'Estatísticas',
    ratingHistory: 'Evolução da classificação',
    strengths: 'Pontos fortes',
    weaknesses: 'A melhorar',
    memberSinceDate: 'Membro desde {date}',
    sinceGames: 'desde {date}, em {parties} partidas com rating.',
    seeYouSoon: 'Até breve!',
    deleteFailed: 'Não foi possível apagá-la.',
    gameNotFound: 'Partida não encontrada.',
    gameNotFoundHint: 'Ela pode ter sido excluída.',
    analysisFailed: 'Análise impossível.',
    noSuchAccount: 'Nenhuma conta com o nome “{pseudo}”.',
    serviceDown: 'O serviço de perfis não responde. Tente daqui a pouco.',
    seeLeaderboard: 'Ver a classificação',
    yourRatings: 'Suas pontuações',
    theirRatings: 'As pontuações',
    detailedStats: 'Estatísticas detalhadas',
    noRatedGame: 'Nenhuma partida ranqueada',
    noRatedGameHint:
      'Os ratings aparecem depois da primeira partida com rating contra outra conta.',
    challengeFriend: 'Desafiar um amigo',
    ratingHistoryTitle: 'Evolução da pontuação',
    recentGames: 'Partidas recentes',
    noGameSaved: 'Nenhuma partida salva',
    unlistedOpening: 'abertura não catalogada',
    halfMoves: '{n} meios-lances',
    accuracySuffix: ' · {n}% de precisão',
    analyseThisGame: 'Analisar esta partida',
    analyseAgainst: 'Analisar a partida contra {adversaire}',
    forgetThisGame: 'Excluir esta partida do seu histórico',
    forgetAgainst: 'Excluir a partida contra {adversaire}',
    collapseList: 'Recolher a lista',
    showOthers: 'Mostrar as outras {n} partidas',
    yourAccount: 'Sua conta',
    signOut: 'Sair',
    highestLowest: 'Máximo: {max} · mínimo: {min}',
    today: 'hoje',
    yesterday: 'ontem',
    daysAgo: 'há {n} d',
    weeksAgo: 'há {n} sem.',
    emailToConfirm: 'Endereço a confirmar',
    emailNoMail:
      ' Este servidor ainda não envia e-mails: por enquanto não dá para confirmar, mas o endereço fica salvo.',
    emailUntilThen: ' Até lá, ele não poderá servir para recuperar sua senha.',
    linkResent: 'Link reenviado.',
    linkResentHint: 'Confira sua caixa de entrada.',
    emailSent: 'Enviado',
    emailUnavailable: 'Indisponível',
    emailConfirm: 'Confirmar',
    memberSince: 'Membro desde',
  },

  stats: {
    whatMeans: 'O que significa {mot}',
    colourSplit: '{blancs} de brancas, {noirs} de pretas',
    title: 'Minhas estatísticas',
    hint: 'Sobre suas {n} partidas terminadas.',
    needsAccount: 'As estatísticas exigem uma conta',
    needsAccountHint: 'São calculadas com suas partidas salvas: é preciso saber quais são suas.',
    noGame: 'Ainda nenhuma partida ranqueada',
    noGameHint: 'Jogue algumas partidas contra um amigo: suas estatísticas aparecerão aqui.',
    days30: '30 dias',
    year1: '1 ano',
    all: 'Tudo',
    allGames: 'Todas as partidas',
    asWhite: 'De brancas',
    asBlack: 'De pretas',
    gamesCount: '{n} partidas',
    weakSpot: 'Seu ponto fraco:',
    thisOpening: 'esta abertura',
    unlistedOpening: 'Abertura não catalogada',
    weakSpotAfter:
      '— {taux}% dos pontos em {parties} partidas. É a linha que mais vale a pena treinar.',
    byOpening: 'Por abertura',
    noOpening: 'Nenhuma abertura jogada ao menos três vezes: é cedo para concluir algo.',
    bySpeed: 'Por ritmo de jogo',
    howGamesEnd: 'Como suas partidas terminam',
    wonCount: 'vencidas: {n}',
    wonOne: 'vencidas: {n}',
    scoreBefore: 'Melhor rendimento:',
    scoreAround: '(por volta das {heure}h). Mais baixo:',
    scoreAgainst: '(por volta das {heure}h).',
    serverHour:
      'Hora do servidor, não a sua: os fusos não são guardados. A diferença ainda diz algo; a hora exata, menos.',
    clickToExplain:
      'O nome de uma abertura, de um ritmo ou de um final pode ser aberto: ali você descobre o que significa.',
    endings: {
      checkmate: 'Xeque-mate',
      resigned: 'Abandono',
      timeout: 'Tempo esgotado',
      draw: 'Empate',
      stalemate: 'Afogamento',
      abandoned: 'Adversário saiu',
      aborted: 'Anulada',
    },
  },

  systeme: {
    salon: {
      joined: '{name} entrou na partida.',
      disconnected: '{name} perdeu a conexão.',
      declined: '{name} não quer jogar. A partida foi cancelada.',
      left: '{name} saiu da partida.',
      drawDeclined: 'Empate recusado.',
      takeback: 'Lance desfeito.',
      hint: '{name} pediu uma dica ao motor.',
      hintSomeone: 'Alguém pediu uma dica ao motor.',
      noShow: '{name} não ficou. A partida foi cancelada.',
      notReconnected: '{name} não se reconectou.',
      idleAborted: 'Ninguém jogou: a partida foi cancelada.',
      aborted: 'Partida cancelada.',
      restarting: 'O servidor está reiniciando; a partida volta em instantes.',
    },
  },

  notifications: {
    title: 'Notificações',
    thisDeviceOnly: 'Só neste aparelho.',
    channelInvitation: 'Convites para jogar',
    channelFriends: 'Amigos',
    channelCorrespondence: 'Correspondência',
    channelDailyChallenge: 'Desafio do dia',
    iosNeedsInstall:
      'No iPhone e no iPad, as notificações só funcionam com o aplicativo instalado. Toque no botão de compartilhar, depois em “Adicionar à Tela de Início”, e volte aqui pelo ícone.',
    unsupported: 'Este navegador não pode receber notificações.',
    needsAccount: 'É preciso ter uma conta: um convite é dirigido a alguém.',
    refused:
      'As notificações foram recusadas para este site. Permita-as nas configurações do navegador, ao lado do endereço.',
    refusedApp:
      'As notificações estão desativadas para o aplicativo. Reative nas configurações do celular: Aplicativos, Le Coup Parfait, Notificações.',
    active: 'Este aparelho receberá avisos.',
    whenWaiting: 'Quando alguém espera por você',
    whenWaitingHint:
      'Uma partida proposta, um pedido de amizade, um lance contra você por correspondência.',
    dailyChallenge: 'Desafio do dia',
    dailyChallengeHint: 'Um lembrete no fim do dia, se você ainda não mexeu nele.',
    sendTest: 'Enviar um teste',
    stop: 'Parar de receber',
    blurb: 'Um aviso quando um amigo convida você e um lembrete do desafio do dia. Nada mais.',
    enable: 'Ativar as notificações',
  },

  settings: {
    title: 'Preferências',
    subtitle: 'Tudo se aplica na hora e fica salvo no seu navegador.',
    tabsLabel: 'Grupos de configurações',
    tabs: {
      apparence: 'Aparência',
      echiquier: 'Tabuleiro',
      son: 'Som',
      ia: 'Assistente de IA',
      notifications: 'Notificações',
    },
    appearance: 'Aparência',
    theme: 'Tema',
    themeHint: 'Muda o clima de todo o aplicativo.',
    themes: {
      aurora: 'Escuro',
      clair: 'Claro',
    },
    board: 'Tabuleiro',
    boardTexture: 'Padrão do tabuleiro',
    pieceSet: 'Conjunto de peças',
    pieceSetHint: 'Todos com licença livre: veja a página de créditos.',
    display: 'Exibição',
    defaultView: 'Vista padrão',
    pieceMaterial: 'Material das peças',
    material: 'Material',
    pieceColours: 'Cores das peças',
    whitePiecesColour: 'Cor das peças brancas',
    blackPiecesColour: 'Cor das peças pretas',
    white: 'brancas',
    black: 'pretas',
    colours3dOnly: 'Só para a vista 3D: as peças 2D têm cores fixas.',
    coordinates: 'Mostrar as coordenadas',
    coordinatesHint: 'Letras e números nas bordas do tabuleiro.',
    legalMoveHints: 'Mostrar os lances legais',
    legalMoveHintsHint: 'Mostra as casas para onde a peça escolhida pode ir.',
    safetyHints: 'Colorir os lances conforme o perigo',
    safetyHintsHint:
      'Verde: a casa é segura. Vermelho: você perderia a peça. Dourado: ganha material. Uma ajuda para aprender, que depois se desliga.',
    memo: 'Lista de verificação antes de cada lance',
    memoHint:
      'Quatro perguntas sob o tabuleiro, sem respostas: o que o lance mudou, o que ataca, o que você deixa solto e qual é a pior resposta. Também em partidas valendo pontos.',
    openingName: 'Nome da abertura durante a partida',
    openingNameHint: 'Mostra o nome da abertura em curso, lance a lance.',
    announceOpening: 'Dizer a abertura em voz alta',
    announceOpeningHint: 'O treinador diz o nome sempre que ele muda.',
    commentary: 'Modo comentário',
    commentaryHint:
      'Depois de cada lance, o motor mostra o que dava para jogar e por quê. Indisponível contra um amigo.',
    commentaryPause: 'Esperar até você ler',
    commentaryPauseHint: 'No modo comentado, o adversário espera você dizer “Continuar”.',
    lastMoveHighlight: 'Destacar o último lance',
    notation: 'Notação dos lances',
    notationLetters: 'Letras — Nf3, Qxd5+',
    notationFigurine: 'Figuras — ♘f3, ♕xd5+',
    notationHint: 'A notação com figuras é a dos livros: não depende de nenhum idioma.',
    whiteAlwaysBottom: 'Brancas sempre embaixo',
    whiteAlwaysBottomHint: 'Fixa o tabuleiro em vez de virá-lo para a sua cor.',
    highlightCheck: 'Sinalizar o xeque',
    highlightCheckHint: 'Halo vermelho em volta do rei atacado.',
    premove: 'Permitir pré-lances',
    premoveHint: 'Jogue na vez do adversário; o lance sai assim que ele jogar.',
    evalBarInGame: 'Barra de avaliação durante a partida',
    evalBarInGameHint:
      'Não recomendado: ver a avaliação enquanto joga impede você de aprender a avaliar.',
    animationSpeed: 'Velocidade da animação',
    animationInstant: 'instantânea',
    effects: 'Efeitos visuais',
    effectsHint: 'Reduza os efeitos se a interface travar.',
    effectsHigh: 'Espetaculares',
    effectsLow: 'Desempenho',
    effectsDetail:
      'Espetacular: vidro, sombras, brilhos e reflexos. Desempenho: tudo desligado, o mesmo aplicativo mais leve.',
    sound: 'Som',
    soundEffects: 'Efeitos sonoros',
    soundEffectsHint: 'Um som diferente para lance, captura e xeque.',
    haptics: 'Vibração',
    hapticsHint: 'Seu telefone vibra nos lances, nas capturas e no mate.',
    voiceEnabled: 'Comentário falado',
    voiceEnabledHint: 'O treinador lê as explicações em voz alta nas lições e na análise.',
    volume: 'Volume',
    speechEngine: 'Motor de voz',
    engineNeural: 'Voz neural (recomendada)',
    engineSystem: 'Voz do navegador',
    engineHint:
      'A voz neural é calculada no seu servidor, sem terceiros. Mais natural, mas começa um pouco depois.',
    neuralVoice: 'Voz neural',
    neuralVoiceFirst: 'Primeira voz disponível',
    browserVoiceFallback: 'Voz do navegador (reserva)',
    voiceSelect: 'Voz',
    systemDefaultVoice: 'Voz padrão do sistema',
    voiceOnline: '(online)',
    noVoices: 'Nenhuma voz para este idioma. Instale uma nas configurações do sistema.',
    voiceRate: 'Velocidade',
    voicePitch: 'Tom',
    announceMoves: 'Dizer cada lance',
    announceMovesHint: 'Lê o lance em voz alta. Útil para jogar sem olhar a tela.',
    testVoice: 'Testar a voz',
    testVoiceNeural: 'Voz neural',
    testVoiceBrowser: 'Voz do navegador',
    neuralUnavailable: 'A voz natural está indisponível: fala a do seu aparelho.',
    language: 'Idioma',
    languageHint: 'O idioma da interface. Lições e explicações continuam em francês ou inglês.',
    languageGroupLabel: 'Idioma da interface',
    languageCoverage:
      'Francês e inglês estão completos. Nos outros idiomas, o que falta aparece em inglês.',
    account: 'Conta',
    reset: 'Restaurar as configurações padrão',
    resetConfirm: 'Restaurar todas as configurações?',
    preview: 'Prévia ao vivo',
    previewHint: 'Casas “{damier}”, peças “{pieces}”. Clique numa peça para ver seus lances.',
  },

  editor: {
    emptySquare: '{c}, vazia',
    pieces: {
      wp: 'Peão branco',
      wn: 'Cavalo branco',
      wb: 'Bispo branco',
      wr: 'Torre branca',
      wq: 'Dama branca',
      wk: 'Rei branco',
      bp: 'Peão preto',
      bn: 'Cavalo preto',
      bb: 'Bispo preto',
      br: 'Torre preta',
      bq: 'Dama preta',
      bk: 'Rei preto',
    },
    legalMoves: '{n} lances legais.',
    legalMovesOne: '{n} lance legal.',
    title: 'Editor de posições',
    hint: 'Reproduza uma posição que você viu em outro lugar e depois analise ou jogue.',
    needAKing: 'É preciso haver um rei de cada cor.',
    oneKingEach: 'Só pode haver um rei por cor.',
    pawnOnEdge: 'Um peão não pode ficar na primeira nem na última fileira.',
    impossible: 'Posição impossível: um rei já poderia ser capturado.',
    incomplete: 'Posição incompleta.',
    startingPosition: 'Posição inicial',
    analyseThis: 'Analisar esta posição',
    playVsComputer: 'Jogar contra o computador',
    pieceToPlace: 'Peça a colocar',
    fenAria: 'Posição em formato FEN',
  },

  board: {
    arrowExplanation: 'Explicação do lance {coup}',
    title: 'Tabuleiro eletrônico',
    hint: 'Jogue no seu próprio tabuleiro, a partida acompanha.',
    connect: 'Conectar um tabuleiro eletrônico',
    promotionOn: 'Promoção em {case}: qual peça?',
    pieceQueen: 'Dama',
    pieceRook: 'Torre',
    pieceBishop: 'Bispo',
    pieceKnight: 'Cavalo',
    pieceKing: 'Rei',
    piecePawn: 'Peão',
    disconnect: 'Desconectar',
    upsideDown: 'Tabuleiro montado ao contrário: já levamos em conta, não mude nada.',
    noLeds: 'Este tabuleiro não tem luzes: as casas a corrigir aparecem aqui, não no tabuleiro.',
    toFix: 'A corrigir',
    pieceInHand: 'Peça na mão',
    ready: 'Pronto',
  },

  explain: {
    seeOnBoard: 'Ver “{terme}” no tabuleiro',
    noExplanation: 'Sem explicação para “{cle}”: um caso que o aplicativo ainda não sabe nomear.',
    yourGamesBefore: 'Suas partidas:',
    yourGamesAfter: ', com',
    pointsScored: '% dos pontos.',
    endedThusBefore: 'Suas partidas que terminaram assim:',
    endedThusMiddle: ', das quais',
    wonSuffix: 'vencidas.',
    wonSuffixOne: 'vencida.',
    definingMoves: 'Os lances que a definem',
    youPlayedItBefore: 'Você a jogou',
    youPlayedItAfter: 'vezes, das quais',
    inGlossary: 'Ver “{terme}” no glossário',
    readingBook: 'Lendo o livro de aberturas…',
    notInBook: 'Esta abertura não está no livro: vem do nome salvo com a partida.',
    withWhite: '{n} de brancas, com',
    exploreOpening: 'Explorar esta abertura',
  },

  homeIn: {
    seeTheMap: 'Ver o mapa',
    hello: 'Olá, {pseudo}',
    startCareer: 'Começar sua carreira',
    reviewPath: 'Rever o percurso',
    start: 'Começar',
    analyseAGame: 'Analisar uma partida',
  },

  chemin: {
    rankPoints: '{rang} · {xp} pts',
    nextRankAt: '{rang} com {seuil}',
    topRank: 'o posto mais alto',
    rankAria: 'Posto de carreira: {rang}, {xp} pontos. Ver a carreira',
    tierOf: 'Seu nível · {n} de {total}',
    tierUnknown: 'Seu nível',
    tierBounds: '{min} – {max}',
    tierBoundsTop: '{min} ou mais',
    estimatedAt: 'estimado em {elo}',
    tierAria: 'Nível {n} de {total}, {pct}% do caminho até o próximo',
    whatCostsPoints: 'O que custa pontos a você',
    noLevelTitle: 'Qual é o seu nível?',
    noLevelText:
      '{n} posições bastam para situar você em um dos {total} níveis e saber o que treinar.',
    takeTest: 'Fazer o teste de nível',
    nextStep: 'Próxima etapa · capítulo {n} de {total}',
    chaptersAria: 'Capítulo {n} de {total}',
    stepDone: 'feito',
    duelAgainst: 'Duelo contra {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Continuar',
    careerDone: 'Carreira concluída',
    careerBlurb: '{n} capítulos, do primeiro lance à primeira vitória limpa.',
    daily: 'Desafio do dia',
    dailyTodo: 'A fazer',
    dailyDone: 'Resolvido',
    dailyTodoHint: 'Uma posição · jogar',
    dailyDoneHint: '{xp} / {total} pontos hoje',
    streak: 'Sequência',
    days: '{n} dias',
    daysOne: '{n} dia',
    alsoForYou: 'Também para você',
    reviewLastGame: 'Rever sua última partida',
    reviewLastGameAgainst: 'Rever sua partida contra {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} pontos',
    title: 'Hoje',
    questsDone:
      'Missões: {faites} / {total} · {xp} / {max} pontos · a próxima posição chega à meia-noite',
    oneQuestDone:
      'Missões: {faites} / {total} · {xp} / {max} pontos · a próxima posição chega à meia-noite',
    drawing: 'Sorteando a posição de hoje…',
    unavailable:
      'O desafio do dia não está disponível: talvez a base de puzzles ainda não tenha sido importada.',
    hint: 'Um desafio comum no seu nível e três missões, até a meia-noite.',
    doneToday: 'Desafio do dia feito',
    harder: 'Mais difícil:',
    otherQuests: 'As outras missões do dia',
    pointsAria: 'Pontos de hoje',
    collapse: 'Recolher o desafio do dia',
    done: 'Desafio feito',
    findTheMove: 'Ache o lance vencedor',
    tierLevel: '{tranche} · nível {cote}',
    levelOnly: 'Nível {cote}',
    comeBackTomorrow: ' · volte amanhã',
    onePosition: ' · uma só posição',
    needsAccount: 'O desafio do dia requer uma conta, grátis e sem publicidade.',
    needsAccountHint:
      'Ele é igual para todos e conta para a sua sequência: sem conta não há a quem atribuí-lo. Jogar, aprender e analisar continuam livres.',
  },

  auth: {
    signIn: 'Entrar',
    signUp: 'Criar uma conta',
    username: 'Nome de usuário',
    email: 'Endereço de e-mail',
    password: 'Senha',
    passwordConfirm: 'Confirme a senha',
    submitSignIn: 'Entrar',
    submitSignUp: 'Criar minha conta',
    noAccount: 'Ainda não tem conta?',
    hasAccount: 'Já é cadastrado?',
    orGuest: 'ou continue sem conta',
    emailOptional: 'opcional — serve apenas para recuperar sua senha',
    usernameHint: 'De 3 a 20 caracteres: letras, números, hífen e sublinhado.',
    passwordHint: 'No mínimo 8 caracteres.',
    signInTitle: 'Que bom ver você de novo',
    signUpTitle: 'Junte-se ao **Le Coup Parfait**',
    signInBlurb: 'Recupere sua pontuação, suas partidas e seu progresso.',
    signUpBlurb: 'Um nome de usuário, uma senha. É só isso, e é grátis para sempre.',
    usernameHintLong: 'De 3 a 20 caracteres: letras, números, hífen, sublinhado.',
    passwordHintLong: 'Mínimo de 8 caracteres. O tamanho conta mais que os símbolos.',
    forgotPassword: 'Esqueceu a senha?',
    emailHint: 'Opcional. Só para recuperar a senha. Nunca é repassado a ninguém.',
    emailHintNoMail:
      'Opcional, e por enquanto sem uso: este servidor ainda não envia e-mails, então uma senha perdida não pode ser recuperada. Escolha uma de que você se lembre.',
    trySuggestion: 'Tente “{pseudo}”',
    continueWithout: 'ou continue sem conta →',
    whatAccountAdds:
      'Jogar, aprender, resolver puzzles e analisar funciona sem conta. A conta acrescenta a carreira, análises salvas, o desafio do dia, sua sequência, seu Elo e o histórico.',
    invitesYou: '{pseudo} convida você para jogar',
    pickNameAndPlay: 'Escolha um nome e entre na partida. Sem conta.',
    yourName: 'Seu nome',
    play: 'Jogar',
    orSignUpBelow:
      'Ou crie uma conta abaixo: {pseudo} entra na sua lista e você mantém sua pontuação de uma partida para outra.',
    gameFailed: 'Não foi possível iniciar a partida.',
    serverUnreachable: 'O servidor está inacessível.',
    accountsUnreachable: 'O serviço de contas não responde. Você pode continuar jogando sem conta.',
    welcome: 'Boas-vindas, {pseudo}.',
    welcomeBack: 'Que bom ver você de novo, {pseudo}.',
    language: 'Idioma',
    languageHint:
      'O idioma da sua conta: ele vale em qualquer aparelho em que você entrar. Mude quando quiser nas preferências.',
    welcomeHint: 'Sua conta foi criada. Alguns ajustes e vamos jogar.',
    skipAll: 'Pular, faço isso depois',
    nothingFinal: 'Tudo fica nas configurações e no perfil. Nada é definitivo.',
    avatarTitle: 'Este é o seu avatar',
    avatarHint:
      'Sorteado, para que reconheçam você desde o primeiro dia. Toque em outro se não gostar.',
    avatarYours: 'Seu avatar',
    avatarPick: 'Escolher este avatar',
    avatarFailed: 'Não foi possível mudar.',
    levelTitle: 'Qual é o seu nível, mais ou menos?',
    levelHint: 'Isso define o primeiro adversário proposto. Seu Elo se ganha jogando.',
    levelBeginner: 'Estou começando',
    levelBeginnerHint: 'Estou descobrindo o jogo ou só conheço as regras.',
    levelCasual: 'Jogo de vez em quando',
    levelCasualHint: 'Com a família ou amigos, sem estudar.',
    levelRegular: 'Jogo com frequência',
    levelRegularHint: 'Online, ganho mais ou menos uma em cada duas.',
    levelClub: 'Jogo em clube',
    levelClubHint: 'Tenho aberturas e vejo as táticas comuns.',
    levelStrong: 'Tenho um nível forte',
    levelStrongHint: 'Com Elo oficial ou o equivalente online.',
    eloTitle: 'Qual é o seu Elo?',
    eloHint: 'Se souber, da federação ou de outro site. Só define o primeiro adversário.',
    eloField: 'Meu Elo',
    orPlaceYourself: 'Ou estime seu nível',
    orYourRating: 'Ou seu Elo:',
    yourEloAria: 'Seu rating Elo',
    dontKnow: 'Não sei: medir',
    dontKnowHint: 'Doze posições, seis minutos. Sua pontuação não muda.',
    firstOpponentBefore: 'Primeiro adversário proposto:',
    firstOpponentLevel: 'nível {niveau}',
    firstOpponentElo: 'cerca de {elo} Elo',
    firstOpponentAfter: 'Os {paliers} níveis continuam disponíveis no controle deslizante.',
    themeTitle: 'Escolha seu ambiente',
    themeHint: 'A mudança é imediata. “Contraste” ajuda sob sol forte e com olhos cansados.',
    coachTitle: 'O treinador acompanha você?',
    coachHint: 'Depois de cada lance: quanto valia, o que dava para jogar e por quê.',
    coachCommentaryHint: 'Recomendado no começo. Desliga durante a partida com um clique.',
    coachVoice: 'Ler as explicações em voz alta',
    coachVoiceHint:
      'Para manter os olhos no tabuleiro. Sem efeito se o aparelho estiver no silencioso.',
    notificationsTitle: 'Saiba quando um amigo convidar você',
    notificationsHint:
      'Um convite expira em cinco minutos: sem notificação, você o perde. Não enviaremos mais nada.',
    notificationsOn: 'Ativado neste aparelho.',
    notificationsEnable: 'Ativar as notificações',
    notificationsRefused:
      'Seu navegador recusou as notificações deste site. Você pode permiti-las ao lado do endereço.',
    installManualTitle: 'Coloque na sua tela inicial',
    installManualHint:
      'Toque em compartilhar no navegador e depois em “Adicionar à Tela de Início”. No iPhone e iPad, isso também libera as notificações.',
    installNoStore:
      'Nada para baixar de uma loja: é o mesmo site, ao lado dos seus outros aplicativos.',
    installTitle: 'Instalar o aplicativo',
    installHint: 'Um ícone na tela inicial, em tela cheia. Nada para baixar de uma loja.',
    install: 'Instalar',
    installDone: 'Pronto, ou seu navegador cuida disso pelo menu.',
    errors: {
      usernameTaken: 'Esse nome de usuário já está em uso.',
      invalidCredentials: 'Nome de usuário ou senha incorretos.',
      weakPassword: 'Senha curta demais (mínimo de 8 caracteres).',
      invalidUsername: 'Nome inválido: de 3 a 20 caracteres alfanuméricos.',
      usernameTooShort: 'Nome curto demais: no mínimo três caracteres.',
      usernameTooLong: 'Nome longo demais: no máximo vinte caracteres.',
      usernameCharacters:
        'Um nome de usuário não tem espaço nem acento: ele também é o endereço do seu perfil. Só letras, números, hífen e sublinhado.',
      linkExpired: 'Este link expirou ou não corresponde a nada. Peça outro.',
      emailTaken: 'Esse endereço já está em uso.',
      generic: 'Algo deu errado. Tente de novo.',
    },
    google: {
      button: 'Continuar com o Google',
      or: 'ou',
      expired: 'O tempo acabou: comece de novo em “Continuar com o Google”.',
      alreadyUsed: 'Esta conta Google já está vinculada a outra conta deste site.',
      failCancelled: 'Entrada com o Google cancelada.',
      failRefused: 'O Google não conseguiu confirmar quem você é. Tente de novo.',
      failUnavailable: 'A entrada com Google não é oferecida neste servidor.',
      failKnownEmail:
        'Uma conta deste site já usa o endereço desta conta Google e não pode ser vinculada a ela. Entre com seu nome de usuário.',
      chooseTitle: 'Só falta um nome de usuário',
      chooseHello: 'Olá, {nom}!',
      chooseBlurb:
        'Sua conta Google está verificada. Escolha o nome que aparecerá nas partidas e na classificação.',
      chooseSubmit: 'Criar minha conta',
      chooseExpired: 'Este cadastro expirou.',
      chooseRestart: 'Recomeçar com o Google',
      mergeTitle: 'Já tem uma conta?',
      mergeBlurb:
        'A conta “{pseudo}” já usa o endereço da sua conta Google. Se ela for sua, digite a senha dela: depois você poderá entrar nela com o Google.',
      mergeSubmit: 'Unir à minha conta',
      mergeOtherQuestion: 'Não é sua conta?',
      mergeOtherLink: 'Criar uma nova',
      mergeWrongPassword: 'Essa não é a senha desta conta.',
      mergeDone: 'O Google está vinculado à sua conta {pseudo}: agora você pode entrar com ele.',
      link: 'Vincular minha conta Google',
      linked: 'Entrada com o Google ativada',
      linkedNow: 'Sua conta Google está vinculada: agora você pode entrar com ela.',
      linkedElsewhere: 'Esta conta Google já está vinculada a outra conta deste site.',
      noPasswordDelete:
        'Sua conta foi criada com o Google e não tem senha: seu nome de usuário basta para confirmar.',
    },
  },

  about: {
    licence: 'Software livre · AGPL-3.0',
    title: 'Sobre o Le Coup Parfait',
    whatBefore: 'Le Coup Parfait é uma plataforma de xadrez feita para',
    whatStrong: 'aprender',
    whatAfter:
      ', não só para jogar. A diferença está em uma coisa: quando você erra, a ferramenta não mostra apenas um número, ela diz o que você deixou passar, com as palavras que os enxadristas usam.',
    freeTitle: 'Por que é grátis',
    free1:
      'Porque nada aqui custa caro. O motor, Stockfish, é livre e gratuito. Os dados de aberturas e puzzles são de domínio público, oferecidos pelo Lichess. As peças e os sons têm licença livre. A voz vem de um modelo livre que roda neste servidor ou do seu sistema operacional: nenhuma passa por serviço pago.',
    free2:
      'Resta só a hospedagem, e este app foi feito para rodar em uma máquina modesta. Não há função paga, assinatura nem limite diário, e nada disso está previsto para depois.',
    dataTitle: 'O que acontece com seus dados',
    data1:
      'Nenhum rastreador, nenhuma publicidade, nenhuma medição de audiência. As fontes são servidas por este servidor, justamente para que seu endereço IP não vá para outro lugar. O que sai mesmo assim, e só quando você usa (finais enviados às tabelas do Lichess, importação das suas partidas, assistente de IA, notificações), está detalhado na política de privacidade.',
    data2:
      'Suas preferências ficam no seu navegador. Se você criar uma conta, guardamos seu nome de usuário, um hash da senha, suas pontuações, partidas e progresso. O e-mail é opcional e só serve para recuperar uma senha esquecida. Você pode excluir sua conta quando quiser.',
    privacyLink: 'Ler a política de privacidade',
    howTitle: 'Como funciona',
    how1: 'Dois motores trabalham juntos. No navegador, uma versão WebAssembly do Stockfish opina na hora depois de cada lance, sem enviar nada a lugar nenhum. No servidor, uma versão nativa roda com força total para as análises completas.',
    how2Before: 'As explicações não vêm de um modelo de linguagem, e sim de um',
    how2Strong: 'analisador geométrico',
    how2After:
      'escrito para este projeto: ele reconhece no tabuleiro garfos, cravadas, espetos, peões passados e postos avançados, uns quarenta temas, e escreve a partir daí. Por isso, o que ele afirma sempre pode ser conferido no tabuleiro, e a mesma posição dá sempre a mesma explicação.',
    selfHostTitle: 'Hospede você mesmo',
    selfHostBefore:
      'O código está sob a AGPL. Você pode baixar, modificar e rodar em casa: basta um',
    selfHostAfter:
      'e pronto. É até o uso previsto: uma instância para você e seus amigos, sem depender de ninguém.',
    numbersTitle: 'Em alguns números',
    openings: 'aberturas com nome',
    puzzles: 'puzzles táticos',
    lessons: 'lições guiadas',
    levels: 'níveis de adversários',
    personalities: 'personalidades, cada uma com seu estilo',
    chapters: 'capítulos da carreira',
    words: 'palavras explicadas com clareza',
    tablebases: 'peças: finais jogados com perfeição',
    credits: 'Créditos e licenças dos recursos usados',
  },

  lesson: {
    stepOf: 'Passo {n} / {total}',
    wrongMove: 'Não é o lance esperado. Tente de novo.',
    cannotShow: 'O lance não pode ser mostrado aqui.',
    notFound: 'Lição não encontrada',
    notFoundHint: 'Esta lição não existe ou mudou de nome.',
    backToCurriculum: 'Voltar ao programa',
    yourTurn: 'Sua vez.',
    coach: 'O treinador',
    muteCoach: 'Silenciar o treinador',
    unmuteCoach: 'Ligar a voz do treinador',
    replay: 'Ouvir de novo',
    previous: 'Anterior',
    nextLesson: 'Próxima lição',
    replayStep: 'Repetir este passo',
    trapBrief: 'Antes de começar',
    trapOpening: 'Abertura',
    trapSide: 'Você joga de',
    trapSideWhite: 'Você joga de brancas',
    trapSideBlack: 'Você joga de pretas',
    trapRisk: 'Se não morder a isca',
    trapTheme: 'Padrão',
    trapLength: '{minutes} min · {steps} passos',
    trapDiscover: 'Descobrir',
    trapDiscoverHint: 'o treinador explica cada lance',
    trapResume: 'Continuar',
    trapResumeHint: 'você está no passo {n}',
    trapRevise: 'Revisar',
    trapReviseHint: 'refazer a linha sem ajuda',
    trapVerified: 'Linha verificada lance a lance',
    trapBackToBrief: 'Voltar à ficha',
    revisionBadge: 'Revisão',
    revisionSilent: 'O treinador fica quieto. Jogue a linha de memória.',
    revisionWatch: 'Observe: este lance se joga sozinho.',
  },

  lessonNew: {
    appendixHeading: 'Anexo',
    appendixInline: 'anexo',
  },

  lessonExtra: {
    theMoveWas: 'O lance era {coup}. Jogue-o para continuar.',
    showMe: 'Mostre-me',
    finish: 'Terminar',
    carryOn: 'Continuar',
  },

  draw: {
    namesPlaceholder: 'Ana\nJoão\nBeatriz\nPedro',
    title: 'Sorteio',
    intro:
      'As cores de uma partida, os emparceiramentos de uma rodada, a ordem de jogo. Um sorteio que todos veem e ninguém contesta.',
    what: 'O que sortear',
    colours: 'Cores',
    pairs: 'Emparceiramentos',
    firstPlayer: 'Primeiro jogador',
    secondPlayer: 'Segundo jogador',
    player1: 'Jogador 1',
    player2: 'Jogador 2',
    drawAgain: 'Sortear de novo',
    white: 'Brancas',
    black: 'Pretas',
    hasColour: 'joga de {couleur}',
    playersCount: 'jogadores: {n}',
    onePlayer: 'jogadores: {n}',
    table: 'Tabuleiro {n}',
    sitsOut: 'folga nesta rodada.',
    drawOrder: 'Sortear a ordem',
    order: 'Ordem de jogo',
    drawColours: 'Sortear as cores',
    result: 'Resultado do sorteio',
    playersOnePerLine: 'Os jogadores, um por linha',
    noName: 'Nenhum nome ainda.',
    oddNumber: '— número ímpar: alguém vai folgar.',
    redoPairs: 'Refazer os emparceiramentos',
    makePairs: 'Fazer os emparceiramentos',
    tables: 'Os tabuleiros',
    reshuffle: 'Embaralhar de novo',
  },

  arena: {
    soloTitle: 'Torneio contra o computador',
    howMany: 'Quantos adversários',
    opponentsCount: '{n} adversários',
    gamesToPlay: '{n} partidas a jogar',
    theirStrength: 'A força deles',
    level: 'Nível',
    randomRange: 'Os adversários serão sorteados entre cerca de {min} e {max} Elo.',
    sameStrength: 'Todos os adversários terão cerca de {elo} Elo.',
    opponentMissing: 'Adversário não encontrado.',
    roundOf: 'Rodada {n} de {total}',
    rankOf: 'Posição {rang} de {total}. Pontos: {points}.',
    rankOfOne: 'Posição {rang} de {total}. Pontos: {points}.',
    newTournament: 'Novo torneio',
    standings: 'Classificação',
    eloGamesPlayed: '{elo} Elo · partidas: {n}',
    eloOneGamePlayed: '{elo} Elo · partidas: {n}',
    yourRound: 'Rodada {n} · sua partida',
    youPlay: '{elo} Elo · você joga de {couleur}',
    round: 'Rodada {n}',
    back: '← Voltar aos torneios',
    onlyHuman:
      'Só há uma pessoa: você. Joga uma vez contra cada adversário, e vale a soma dos pontos.',
    levelHint:
      'O nível é uma referência: no modo aleatório, cada adversário é sorteado em torno dele.',
    variedStrengths: 'Forças variadas',
    sameLevel: 'Todos no mesmo nível',
    aroundLevel: 'Em torno do nível',
    composeField: 'Montar o torneio',
    recompose: 'Monte o grupo de novo.',
    yourTournament: 'Seu torneio',
    youWin: 'Você vence o torneio.',
    tryStronger: 'Volte com adversários mais fortes: é assim que se aprende.',
    fullStandings: 'A classificação completa está abaixo, partida por partida.',
    abandon: 'Abandonar este torneio',
    playThisGame: 'Jogar esta partida',
    results: 'Resultados',
    simulatedTitle: 'Resultado sorteado pela diferença de rating; a partida não foi jogada.',
    simulated: 'simulada',
  },

  studies: {
    noChapterShort: 'Sem capítulos',
    defaultChapterTitle: 'Capítulo {n}',
    title: 'Meus estudos',
    hint: 'Guarde posições anotadas: suas aberturas, uma partida para entender, um tema de finais.',
    needsAccount: 'Os estudos requerem uma conta',
    needsAccountHint:
      'Um estudo é seu e deve continuar aqui da próxima vez: é preciso saber de quem ele é.',
    createFailed: 'Não foi possível criar.',
    newTitlePlaceholder: 'Título do estudo: “Minha defesa contra 1.e4”',
    newTitleAria: 'Título do novo estudo',
    create: 'Criar',
    empty:
      'Ainda não há estudos. Comece pelo mais útil: a abertura que você joga e ainda não entende.',
    chapters: 'capítulos: {n}',
    oneChapter: 'capítulos: {n}',
    updatedOn: ' · atualizado: ',
    shareable: 'Compartilhado por link',
    private: 'Privado',
    shareableShort: 'Compartilhado',
    linkCopied: 'Link copiado.',
    linkCopiedHint: 'Quem abrir o link já pode ver o estudo.',
    copyRefused: 'Cópia recusada.',
    copyRefusedHint: 'Selecione o endereço à mão.',
    notFound: 'Estudo não encontrado',
    notFoundHint: 'Ele não existe, ou o autor não o compartilhou.',
    noMoveYet: 'Ainda não há lances.',
    noNoteOnMove: 'Este lance não tem nota.',
    copiedShort: 'Link copiado',
    share: 'Compartilhar',
    playMoves: 'Jogue no tabuleiro: os lances entram no capítulo.',
    browseMoves: 'Percorra os lances do capítulo.',
    addChapter: 'Adicione um capítulo para começar: cada um é uma posição e o que vem depois.',
    noChapter: 'Este estudo ainda não tem capítulos.',
    commentedMove: 'Este lance tem uma nota',
    noteOnStart: 'Nota sobre a posição inicial',
    noteOnMove: 'Nota sobre este lance',
    notePlaceholder: 'Por que este lance? O que ele prepara?',
    noteAria: 'Nota do lance',
    deleteChapter: 'Apagar este capítulo',
  },

  reset: {
    incompleteLink: 'Link incompleto',
    incompleteLinkHint: 'Abra o link exatamente como aparece no e-mail, sem digitá-lo de novo.',
    askNewLink: 'Pedir um novo link',
    title: 'Nova senha',
    rule: 'Pelo menos oito caracteres. É a única regra.',
    newPassword: 'Nova senha',
    repeat: 'Repita a senha',
    mismatch: 'As duas senhas não são iguais.',
    failed: 'Não foi possível redefinir.',
    changed: 'Senha alterada.',
    changedHint: 'Entre com a nova.',
    serverUnreachable: 'Não foi possível contatar o servidor.',
    sessionsClosed:
      'Todas as sessões abertas serão encerradas, inclusive em outros aparelhos. Você terá que entrar de novo em todos.',
    saving: 'Salvando…',
    submit: 'Mudar minha senha',
  },

  tournament: {
    streakDoubled: '{n} vitórias seguidas: pontos em dobro',
    notFound: 'Arena não encontrada',
    arenaLine: '{cadence} · arena de {duree} min · {debut}',
    notFoundHint: 'Não existe, ou o endereço está incompleto.',
    allArenas: 'Todas as arenas',
    nobodyRegistered: 'Ninguém inscrito ainda.',
    over: 'Arena encerrada. A classificação é final.',
    signIn: 'Entrar',
    signInAfter: '— para participar. Você pode acompanhar a classificação sem conta.',
    started: 'A arena começou: você pode entrar e jogar na próxima rodada.',
    startsAt: 'Começa às {heure}.',
    gameRunning: 'Sua partida está em andamento: levamos você até ela.',
    inQueue: 'Na fila. Assim que houver adversário livre, a partida começa.',
    registered: 'Inscrição feita. A arena começará na hora prevista.',
    takeABreak: 'Fazer uma pausa',
    paused: 'Em pausa. Seus pontos ficam guardados.',
    scoring:
      'Dois pontos por vitória, um por empate. A partir da segunda vitória seguida, os pontos dobram: assim a arena fica aberta até o fim.',
  },

  watch: {
    freeSeatName: 'lugar livre',
    versusWord: 'contra',
    yourFriend: 'seu amigo',
    join: 'entrar',
    spectators: 'espectadores: {n}',
    spectatorsOne: 'espectadores: {n}',
    secondsAgo: 'há {n} s',
    minutesAgo: 'há {n} min',
    intro:
      'As partidas em andamento, as que procuram adversário e o que seus amigos jogam contra o computador.',
    backToLiveOne: 'Voltar ao vivo: {n} lances atrás',
    backToLiveMany: 'Voltar ao vivo: {n} lances atrás',
    noEval: 'Nenhuma avaliação aparece durante a partida: {raison} O balanço virá no final.',
    noEvalReason: 'seria um jeito de soprar o lance pelo chat.',
    serverDown: 'Servidor de jogo inacessível',
    serverDownHint:
      'Não dá para saber quem está jogando. Verifique se o servidor de partidas está ativo.',
    noFriendPlaying: 'Nenhum dos seus amigos está jogando agora',
    noFriendPlayingHint:
      'Assim que alguém começar uma partida, ela aparecerá aqui e você poderá segui-la lance a lance.',
    seeAllGames: 'Ver todas as partidas',
    nobodyPlaying: 'Ninguém está jogando agora',
    nobodyPlayingHint:
      'As partidas iniciadas aparecerão aqui e você poderá segui-las lance a lance.',
    freeSeat: ' · um lugar livre',
    rated: ' · valendo rating',
    gameGone:
      'A partida pode ter acabado ou ter mais de vinte minutos. Aqui só aparecem as partidas recentes dos seus amigos.',
    notPlaying: '{pseudo} não está jogando agora',
    youAreWatching: 'Você está assistindo à partida de',
    seeWhoPlays: 'Ver quem está jogando',
    readOnly: '. Somente leitura: você não pode jogar no lugar deles.',
  },

  entetes: {
    tournois: 'Contra o computador, agora mesmo, ou em uma arena com quem estiver online.',
  },

  tools: {
    clockBlurb:
      'Dois relógios, um incremento, cada um toca seu lado depois de jogar. Ligado a um tabuleiro eletrônico, ele anota a partida.',
    eloBlurb:
      'Seu rating, seu fator K, suas partidas: o que o torneio rende ou custa, e sua performance. Pela fórmula da FIDE.',
    drawTitle: 'Sorteio',
    drawBlurb:
      'Quem fica com as brancas, quem joga contra quem, em que ordem. Um sorteio que todos veem.',
    arbiterTitle: 'Guia de arbitragem',
    arbiterBlurb:
      'Peça tocada, lance ilegal, bandeira, empate reclamado: o que dizem as Leis da FIDE, em uma página.',
    intro:
      'O que serve em volta do tabuleiro: para acompanhar uma partida com peças de verdade, diante de alguém.',
  },

  community: {
    title: 'Comunidade',
    leaderboardBlurb:
      'Quem joga aqui e em que nível. Cada ritmo tem sua classificação, e os puzzles contam à parte.',
    statsBlurb:
      'O que suas partidas dizem do seu jogo: a abertura que menos rende, o ritmo que combina com você, a hora em que você joga mal.',
    intro:
      'Os outros jogadores e o que você faz com eles: comparar-se, reencontrar-se e ver o que suas partidas dizem do seu jogo.',
  },

  misc: {
    collapse: 'Recolher',
    readMore: 'Ler mais',
    searchGlossary: 'Busque uma palavra ou uma ideia nas definições…',
    searchGlossaryAria: 'Buscar no glossário',
    alsoIn: 'Também em {rubrique}',
    glossaryNotOurWord: 'Aqui não usamos a palavra “{mot}”. O que você procura se chama {termes}.',
    glossaryNoMatch: 'Nenhum termo corresponde a “{mot}”.',
    loading3d: 'Carregando 3D…',
    exitFullscreen: 'Sair da tela cheia',
    fullscreen: 'Tela cheia',
    dailyQuest: 'Missão do dia',
    allQuestsDone: 'Todas as missões do dia estão feitas. A próxima chega à meia-noite.',
    seeMyDay: 'Ver meu dia',
    backToQuests: 'Voltar às missões',
    opponentThinking: 'Seu adversário está pensando…',
    yourTurn: 'Sua vez',
    whiteToMove: 'Brancas jogam',
    blackToMove: 'Pretas jogam',
    noRecentGame: 'Nenhuma partida padrão recente nesta conta.',
    fetchFailed: 'Não foi possível buscá-las.',
    readingPublic: 'Lendo as partidas públicas…',
    notSaved: 'Estas partidas não são salvas: elas somem quando você sai da página.',
    wonShort: 'vitória',
    noResult: 'sem resultado',
    seeAtSource: 'Ver a partida no site de origem',
    stopReading: 'Parar a leitura',
    listenDefinitionOf: 'Ouvir a definição de “{quoi}”',
    listenDefinition: 'Ouvir a definição',
    threeD: {
      unavailable: 'A visão 3D não está disponível aqui',
      interrupted: 'A visão 3D foi interrompida',
    },
    yourAccountsElsewhere: 'Suas contas em outros sites',
    accountsElsewhereHint:
      'A análise encontra suas partidas do Chess.com e do Lichess pelo nome de usuário. Anote-os aqui uma única vez.',
    chesscomHandle: 'seu nome no Chess.com',
    lichessHandle: 'seu nome de usuário do Lichess',
    analyseOneOfThese: 'Analisar uma destas partidas',
    challengeExpired: 'Desafio expirado.',
    busyPlaying: 'Você está em uma partida: aceitar tira você dela.',
    careerSuffix: 'de carreira',
    nothingYet: 'Nada ainda. A primeira lição rende {n}.',
    whereTheyComeFrom: 'De onde eles vêm',
    undetailed: 'não detalhado',
    footer:
      'Le Coup Parfait: software livre sob licença AGPL-3.0. Sem anúncios, sem rastreadores, sem venda de dados.',
    wholeSection: 'a seção inteira, em tamanho grande',
  },

  quests: {
    left: 'Faltam {n} missões hoje.',
    leftOne: 'Falta {n} missão hoje.',
    doneToast: '+{xp} pontos',
    doneToastStreak: '+{xp} pontos · sequência: {jours}',
    daily: 'Resolver o desafio do dia',
    dailyAction: 'Procurar o lance',
    play: 'Jogar uma partida',
    win: 'Vencer uma partida',
    threePuzzles: 'Resolver 3 problemas seguidos',
    threePuzzlesDetail: 'três resolvidos no dia',
    solvePuzzles: 'Resolver problemas',
  },

  last: {
    inProgress: '{n} em andamento',
    hide: 'Recolher',
    lastMoveSecondsAgo: 'último lance há {n} s',
    lastMoveMinutesAgo: 'último lance há {n} min',
    readMore: 'Ler mais',
    wholeSection: 'a seção inteira, em tamanho grande',
    installTitle: 'Instalar o Le Coup Parfait',
    installIos:
      'Toque no botão de compartilhar e depois em “Adicionar à Tela de Início”. Isso também libera as notificações no iPhone.',
    installBlurb: 'Um ícone na tela inicial, em tela cheia. Sem passar por nenhuma loja.',
    notifyTitle: 'Saiba quando um amigo convidar você',
    notifyBlurb:
      'Um convite expira em cinco minutos. Você não receberá mais nada, e dá para desativar com um clique.',
    later: 'Mais tarde',
    askWhatToSee: 'O que eu deveria ter visto?',
    askWhatThreatens: 'O que meu adversário ameaça agora?',
    askThePlan: 'Qual é o plano a partir daqui?',
    askWhatToWatch: 'Com o que devo tomar cuidado?',
    muteCoach: 'Silenciar o treinador',
    unmuteCoach: 'Ligar a voz do treinador',
    seatKept:
      'Seu lugar fica guardado enquanto ninguém estiver esperando no tabuleiro. Se houver alguém, a partida é perdida por abandono após metade do tempo.',
    clickOn: 'Clique em',
    train: 'treinar',
    board: 'Tabuleiro',
    pointsCount: '{n} pontos',
    careerWord: 'de carreira',
    careerSuffix2: 'pts de carreira',
    deadLink: 'Este link não leva a lugar nenhum',
    deadLinkHint: 'A análise pode ter deixado de ser compartilhada, ou o link está incompleto.',
    howRatingWorks: 'Como este rating é calculado',
    seeThePage: 'Ver a página',
    confirming: 'Confirmando…',
    beforeYouPlay: 'Antes de jogar',
    tenSeconds: 'Dez segundos, nesta ordem.',
    theirTurn: 'É a vez do adversário: aproveite para olhar em volta.',
    whatEachLooksAt: 'O que cada pergunta observa',
    whyThisMove: 'Por que este lance?',
    replayMove: 'Repetir o lance',
    ratedShort: ' · valendo rating',
    nowYourFriend: 'Você e {pseudo} agora são amigos.',
    friendRequests: 'Pedidos de amizade: {n}',
    youCanChallenge: 'Você pode desafiá-los.',
    oneFriendRequest: 'Um pedido de amizade',
    online: 'On-line',
    friendsVsComputer: 'Seus amigos contra o computador',
    followGame: 'acompanhar a partida →',
    gameInProgress: 'Partida em andamento',
    liveGameContinues: 'Sua partida ao vivo continua',
    gameGone:
      'A partida pode ter acabado ou ter mais de vinte minutos. Aqui só aparecem as partidas recentes dos seus amigos.',
    seeWhoPlays: 'Ver quem está jogando',
    readOnly: '. Somente leitura: você não pode jogar no lugar deles.',
  },

  mail: {
    verifySubject: 'Confirme seu endereço, {pseudo}',
    hello: 'Olá, {pseudo}!',
    verifyCreated: 'Sua conta foi criada: você já pode jogar e aprender.',
    verifyOpenLink: 'Só falta confirmar seu endereço, abrindo este link:',
    verifyValidity:
      'O link vale por vinte e quatro horas. Sem ele, sua conta funciona normalmente, mas o endereço não poderá ajudar a recuperar a senha se você a perder.',
    verifyNoTracking: 'Sem newsletter, sem rastreadores, sem venda de dados.',
    verifyNotYou: 'Se você não se cadastrou, ignore esta mensagem.',
    signature: 'Le Coup Parfait: software livre sob licença AGPL-3.0.',
    resetSubject: 'Redefina sua senha',
    resetAsked:
      'Alguém pediu para redefinir a senha desta conta. Se foi você, abra este link para escolher uma nova:',
    resetValidity: 'O link vale por uma hora e só funciona uma vez.',
    resetNotYou:
      'Se você não pediu nada, ignore esta mensagem: enquanto o link não for aberto, sua senha continua a mesma.',
  },

  api: {
    deleteAccountAdmin: 'Uma conta de administrador não pode ser excluída por aqui.',
    deleteAccountWrongName: 'O nome de usuário não confere.',
    deleteAccountWrongPassword: 'Senha incorreta.',
    unreadable: 'Pedido ilegível.',
    signInRequired: 'É preciso entrar na conta.',
    notFound: 'Não encontrado.',
    unavailable: 'Indisponível.',
    actionFailed: 'Ação impossível.',
    saveFailed: 'Não foi possível salvar.',
    accountNotFound: 'Conta não encontrada.',
    passwordTooShort: 'Senha curta demais (mínimo de 8 caracteres).',
    gameNotFoundOrRated:
      'Partida não encontrada ou valendo rating: uma partida assim não se apaga.',
    noMoveToAnalyse: 'Nenhum lance para analisar.',
    gameTooLongAnalysis: 'Partida longa demais (máximo de 300 meios-lances).',
    tooManyRequests: 'Pedidos demais. Tente de novo em alguns minutos.',
    tooManyResends: 'Reenvios demais. Tente de novo em alguns minutos.',
    tooManyAttempts: 'Tentativas demais. Tente de novo em alguns minutos.',
    tooManyInvites: 'Convites demais enviados. Tente de novo em alguns minutos.',
    noAddressOnFile: 'Nenhum endereço registrado.',
    noMailYet: 'Este servidor ainda não envia e-mails.',
    nameAndPasswordRequired: 'Nome de usuário e senha são obrigatórios.',
    accountsDown: 'O serviço de contas está indisponível. Você pode continuar jogando sem conta.',
    leaderboardDown: 'A classificação está indisponível no momento.',
    gameNotFound: 'Partida não encontrada.',
    notYourTurn: 'Não é a sua vez.',
    illegalMove: 'Lance ilegal.',
    gameFinished: 'Esta partida terminou.',
    gameCorrupt: 'Esta partida não pode mais ser lida: os lances salvos estão ilegíveis.',
    gameChanged: 'A partida mudou nesse meio-tempo. Recarregue antes de jogar.',
    friendUnknownUser: 'Ninguém usa esse nome aqui.',
    friendSelf: 'Difícil fazer amizade consigo mesmo.',
    friendAlready: 'Vocês já estão conectados.',
    analysisRefused: 'O servidor de análise recusou o pedido.',
    analysisTimeout: 'A análise ficou sem tempo.',
    analysisUnreachable:
      'O servidor de análise está inacessível. A análise continua no seu navegador, com menos profundidade.',
    verifyLinkExpired: 'Este link expirou. Peça outro no seu perfil.',
    verifyLinkUnknown: 'Este link não corresponde a nada. Talvez já tenha sido usado.',
    providerRefused: 'O provedor recusou o pedido.',
    notInYourList: 'Esta pessoa não está na sua agenda.',
    playerNotFound: 'Jogador não encontrado.',
    dailyUnavailable: 'O desafio do dia está indisponível.',
    noPuzzle: 'Os puzzles voltam em breve. Tente de novo daqui a pouco.',
    pickAName: 'Escolha um nome de usuário.',
    inviteMatchesNobody: 'Este link de convite não corresponde a ninguém.',
    gameNotSaved: 'Partida não salva.',
    challengeGoneOrExpired: 'Desafio não encontrado ou expirado.',
    challengeNotFound: 'Desafio não encontrado.',
    chapterNotFound: 'Capítulo não encontrado.',
    studyNotFound: 'Estudo não encontrado.',
    requestTooLarge: 'Pedido grande demais.',
    invalidName: 'Nome inválido: só letras, números, hífens e sublinhados.',
    directoryDown: 'Diretório indisponível.',
    gameServerDown: 'O servidor de jogo está inacessível.',
    pushFailed: 'O envio falhou. Confira as notificações nas configurações do telefone.',
    notificationsUnconfigured: 'As notificações não estão configuradas neste servidor.',
    deviceNotSubscribed: 'Este aparelho não está inscrito.',
    gameTooLong: 'Partida longa demais.',
    profilesDown: 'O serviço de perfis está indisponível.',
    puzzlesDown: 'O serviço de puzzles está indisponível.',
    statsUnavailable: 'Estatísticas indisponíveis.',
    tournamentNotFound: 'Torneio não encontrado.',
    tournamentGoneOrOver: 'Torneio não encontrado ou encerrado.',
    neuralVoiceUnavailable: 'Voz neural indisponível.',
  },

  motifs: {
    hangingPiece: {
      name: 'Peça pendurada',
      definition:
        'Uma peça atacada e sem defesa suficiente: o adversário pode capturá-la e ganhar material.',
    },
    fork: {
      name: 'Garfo',
      definition:
        'Uma única peça ataca dois ou mais alvos ao mesmo tempo. Como só dá para salvar uma coisa por vez, a outra está ganha.',
    },
    pin: {
      name: 'Cravada',
      definition:
        'Uma peça não pode se mexer sem expor outra mais valiosa atrás dela. Se atrás está o rei, ela não pode se mexer de jeito nenhum.',
    },
    skewer: {
      name: 'Espeto',
      definition:
        'A cravada ao contrário: a peça valiosa está na frente. Ela tem que fugir e, ao fugir, abandona a que está atrás.',
    },
    discoveredAttack: {
      name: 'Ataque descoberto',
      definition:
        'Mover uma peça libera a linha de outra, que de repente atinge um alvo. Duas ameaças nascem de um só lance.',
    },
    doubleCheck: {
      name: 'Xeque duplo',
      definition:
        'Duas peças dão xeque ao mesmo tempo. Interpor não adianta: o rei é obrigado a se mover.',
    },
    removingTheDefender: {
      name: 'Eliminar o defensor',
      definition: 'Você captura ou expulsa a peça que defende um alvo, que cai no lance seguinte.',
    },
    overloadedPiece: {
      name: 'Peça sobrecarregada',
      definition:
        'Uma peça faz sozinha dois trabalhos de defesa. Distraia-a de um lado e o outro desaba.',
    },
    trappedPiece: {
      name: 'Peça presa',
      definition:
        'Uma peça atacada sem nenhuma casa segura: está perdida, mesmo que ninguém a tenha capturado ainda.',
    },
    backRankMate: {
      name: 'Mate do corredor',
      definition:
        'O rei rocado está preso pelos próprios peões na primeira fileira. Uma torre ou dama que chega a essa fileira dá mate.',
    },
    smotheredMate: {
      name: 'Mate sufocado',
      definition:
        'O rei está totalmente cercado pelas próprias peças; aí só um cavalo pode dar mate, porque só ele salta por cima.',
    },
    mateIn1: {
      name: 'Mate em um',
      definition: 'Um único lance encerra a partida.',
    },
    mateIn2: {
      name: 'Mate em dois',
      definition: 'Um mate forçado em dois lances, seja qual for a resposta.',
    },
    mateIn3: {
      name: 'Mate em três',
      definition: 'Um mate forçado em três lances: nenhuma defesa o evita.',
    },
    mateThreat: {
      name: 'Ameaça de mate',
      definition: 'O mate vem no próximo lance se nada for feito.',
    },
    sacrifice: {
      name: 'Sacrifício',
      definition:
        'Material é entregue de propósito para conseguir outra coisa: um ataque, uma linha aberta, um rei exposto.',
    },
    promotion: {
      name: 'Promoção',
      definition: 'Um peão que chega à última fileira vira outra coisa, quase sempre uma dama.',
    },
    underPromotion: {
      name: 'Subpromoção',
      definition:
        'Promover a algo que não seja dama: muitas vezes um cavalo para dar um xeque decisivo, ou uma torre para evitar o afogamento.',
    },
    enPassant: {
      name: 'En passant',
      definition:
        'Um peão que avança duas casas pode ser capturado por um peão adversário como se tivesse avançado só uma, e apenas no lance seguinte.',
    },
    passedPawn: {
      name: 'Peão passado',
      definition:
        'Um peão que nenhum peão adversário pode deter, nem na coluna dele nem nas vizinhas. No final, vale ouro.',
    },
    protectedPassedPawn: {
      name: 'Peão passado protegido',
      definition:
        'Um peão passado apoiado por outro peão: o adversário nem consegue bloqueá-lo com o rei sem perder.',
    },
    isolatedPawn: {
      name: 'Peão isolado',
      definition:
        'Um peão sem vizinho nas colunas ao lado: nenhum peão pode defendê-lo, então uma peça precisa fazer isso.',
    },
    doubledPawns: {
      name: 'Peões dobrados',
      definition: 'Dois peões na mesma coluna: eles se atrapalham, avançam mal e defendem pior.',
    },
    backwardPawn: {
      name: 'Peão atrasado',
      definition:
        'Um peão que ficou para trás, que os vizinhos não conseguem mais apoiar e cuja casa de avanço o adversário controla.',
    },
    outpost: {
      name: 'Posto avançado',
      definition:
        'Uma casa avançada, defendida por um peão, que nenhum peão adversário pode atacar. Um cavalo ali é quase intocável.',
    },
    bishopPair: {
      name: 'Par de bispos',
      definition:
        'Ter os dois bispos quando o adversário só tem um: eles cobrem todas as casas e ficam temíveis em posição aberta.',
    },
    badBishop: {
      name: 'Bispo ruim',
      definition: 'Um bispo bloqueado pelos próprios peões, todos em casas da cor dele.',
    },
    openFile: {
      name: 'Coluna aberta',
      definition:
        'Uma coluna sem nenhum peão: a rodovia das torres, por onde elas entram no campo adversário.',
    },
    semiOpenFile: {
      name: 'Coluna semiaberta',
      definition: 'Uma coluna sem peão seu, mas com um peão adversário: um alvo para atacar.',
    },
    seventhRank: {
      name: 'Torre na sétima',
      definition:
        'Uma torre na 7ª fileira (a 2ª para as pretas) come peões e prende o rei. Duas torres ali costumam ganhar sozinhas.',
    },
    exposedKing: {
      name: 'Rei exposto',
      definition:
        'Um rei sem escudo de peões, cercado por casas que o adversário controla: o ataque está a caminho.',
    },
    kingSafety: {
      name: 'Segurança do rei',
      definition: 'Um rei rocado, protegido pelos peões, longe de qualquer linha aberta.',
    },
    development: {
      name: 'Atraso no desenvolvimento',
      definition: 'Peças ainda nas casas iniciais. Cada lance de abertura deveria tirar uma nova.',
    },
    centreControl: {
      name: 'Controle do centro',
      definition:
        'As quatro casas centrais: quem as domina comanda a partida, porque dali as peças irradiam em todas as direções.',
    },
    oppositeCastling: {
      name: 'Roques opostos',
      definition:
        'Os reis rocaram em lados opostos: cada um pode lançar seus peões contra o outro rei sem expor o próprio. As partidas ficam muito afiadas.',
    },
    fianchetto: {
      name: 'Fianqueto',
      definition:
        'Um bispo desenvolvido em b2/g2 (ou b7/g7), atrás de um peão avançado, varrendo a grande diagonal.',
    },
    opposition: {
      name: 'Oposição',
      definition:
        'Nos finais de rei e peões, os reis se encaram a uma casa de distância. Quem não tem que jogar ganha terreno, e isso costuma decidir a partida toda.',
    },
    rookBehindPasser: {
      name: 'Torre atrás do peão passado',
      definition:
        'A regra de Tarrasch: as torres vão atrás dos peões passados, dos seus para empurrá-los, dos adversários para segurá-los.',
    },
    wrongBishop: {
      name: 'Bispo da cor errada',
      definition:
        'Com um peão de torre e um bispo que não controla a casa de promoção, o final é empate mesmo com um peão a mais.',
    },
    kingActivity: {
      name: 'Rei ativo',
      definition:
        'No final, o rei vira uma peça de ataque. Centralizá-lo costuma valer mais que um peão.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Ser obrigado a jogar quando todo lance piora sua posição. Passar salvaria você, mas não é permitido.',
    },
    blockade: {
      name: 'Bloqueio',
      definition:
        'Pôr uma peça bem na frente de um peão passado adversário para imobilizá-lo. O cavalo é o melhor bloqueador.',
    },
    spaceAdvantage: {
      name: 'Vantagem de espaço',
      definition:
        'Controlar mais casas que o adversário: as peças dele se atrapalham, as suas podem manobrar.',
    },
    xRayAttack: {
      name: 'Ataque de raio X',
      definition:
        'Uma peça de longo alcance age através de outra: a ameaça já existe, antes mesmo de a linha ser liberada.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Brilhante',
      description: 'Um sacrifício correto: você entrega material e a posição devolve com juros.',
    },
    great: {
      label: 'Lance único',
      description: 'O único lance que segurava: os outros cediam parte da vantagem.',
    },
    best: {
      label: 'Melhor lance',
      description: 'A primeira escolha do motor.',
    },
    excellent: {
      label: 'Excelente',
      description: 'Tão bom quanto o melhor, por uma margem imperceptível.',
    },
    good: {
      label: 'Bom lance',
      description: 'Um lance são, que não custa quase nada.',
    },
    book: {
      label: 'Lance de livro',
      description: 'Um lance da teoria de aberturas, jogado há muito tempo.',
    },
    forced: {
      label: 'Lance forçado',
      description: 'O único lance legal: não havia escolha.',
    },
    inaccuracy: {
      label: 'Imprecisão',
      description: 'Jogável, mas inferior: parte da vantagem se perde.',
    },
    mistake: {
      label: 'Erro',
      description: 'Um erro claro: a avaliação muda de forma visível.',
    },
    blunder: {
      label: 'Erro grave',
      description: 'Material perdido ou posição arruinada em um lance.',
    },
    miss: {
      label: 'Oportunidade perdida',
      description: 'Uma chance perdida: havia vitória ou xeque-mate ao alcance.',
    },
  },

  bots: {
    novice: {
      devise: 'Posso pegar isso?',
      contre:
        'Deixe material onde você recupera no lance seguinte: ele morde a isca quase sempre. E desenvolva suas peças enquanto ele recolhe, que é a única coisa que ele esquece de fazer.',
      lore1:
        'O primeiro entalhe da série, e o único que nunca foi retocado. A madeira de tília ainda mostra as marcas da goiva, as orelhas são grandes demais para o pescoço, e tudo pende para a frente. Nada foi corrigido: é desse desequilíbrio que vem o ar de quem quer partir.',
      lore2:
        'No tabuleiro, isso dá alguém que vê uma peça para capturar e captura. Não por ganância, por confiança. Ainda não aprendeu que uma peça pode estar ali de propósito. É o adversário das suas primeiras partidas, e vai aprender junto com você.',
      name: 'Pip',
      blurb: 'Aprende junto com você. Adora capturar peças, mesmo quando não deveria.',
    },
    prudent: {
      devise: 'Você primeiro.',
      contre:
        'Não dê as trocas que ele espera: guarde suas peças, ganhe espaço e abra uma segunda frente. A solidez dele aguenta enquanto só houver um lugar para defender.',
      lore1:
        'Talhado em um bloco de granito cinza-azulado que tinha passado o inverno ao relento; o musgo dos vãos não foi retirado. As placas de ferro rebitadas no pescoço nunca serviram para nada: nada jamais chegou tão longe.',
      lore2:
        'Roca cedo, troca sempre que oferecem e recusa tudo o que pareça risco. Não se perde para o Muralha por uma combinação: perde-se por cansaço, depois de quarenta lances procurando uma brecha que não existia.',
      name: 'Muralha',
      blurb: 'Sólido e paciente. Roca cedo, troca de bom grado e não corre riscos.',
    },
    fonceur: {
      devise: 'Depois a gente vê.',
      contre:
        'Não recue diante dos peões que avançam: cada peão avançado é um peão que não volta para defender. Troque os atacantes dele, segure o centro, e o assalto vira uma fila de fraquezas.',
      lore1:
        'Fundido quente demais, resfriado rápido demais. O bronze rachou ao endurecer e a luz ainda sai pelas fissuras. A peça defeituosa foi mantida: nenhuma das seguintes tinha esse movimento, orelhas para trás, narinas abertas, já em disparada.',
      lore2:
        'Empurra os peões contra o seu rei sem se perguntar o que deixa para trás. Muitas vezes funciona, porque um ataque rápido raramente encontra uma defesa pronta. Quando não funciona, não sobra posição nenhuma.',
      name: 'Brasa',
      blurb: 'Ataca primeiro, pensa depois. Avança os peões contra o seu rei sem olhar para trás.',
    },
    tacticien: {
      devise: 'Você viu o que acabou de deixar?',
      contre:
        'Basta uma disciplina: depois de cada lance dele, olhe o que está pendurado e o que mira o quê. Ele não cria as rachaduras, ele as recolhe.',
      lore1:
        'Cristal fosco, cortado em facetas nítidas. Uma única rachadura atravessa o pescoço: surgiu no molde, não estava prevista, e é a primeira coisa que se olha.',
      lore2:
        'Ele não tenta colocar melhor as peças: ele espera. Uma peça sem defesa, duas peças na mesma diagonal, um rei que se mexeu uma vez a mais: ele acha, e antes de você. Contra uma posição saudável não tem nada de especial a dizer; é da desordem que ele se alimenta.',
      name: 'Lampejo',
      blurb: 'Vê combinações em toda parte. Deixe uma peça pendurada e você vai se arrepender.',
    },
    positionnel: {
      devise: 'Sem pressa.',
      contre:
        'Não deixe que ele arrume tudo em paz. Ganhe espaço cedo, crie um desequilíbrio enquanto ele termina o desenvolvimento: joga mal em posições que não dá para pôr em ordem.',
      lore1:
        'Latão patinado e jacarandá escuro, montados no prumo. Há uma rosa dos ventos gravada no lado do pescoço; aponta para uma direção que nada na escultura segue. É um instrumento, não um viajante.',
      lore2:
        'Ele não vai atacar você. Vai melhorar uma peça, depois outra, depois tomar uma casa cuja utilidade você não viu. Trinta lances depois você vai procurar um lance para fazer e não haverá nenhum.',
      name: 'Bússola',
      blurb: 'Joga devagar, melhora as peças uma a uma, e sufoca você sem que perceba.',
    },
    gambiteur: {
      devise: 'Vai, pode pegar.',
      contre:
        'Você pode aceitar com uma condição: devolva o material assim que ele começar a custar tempos. Um peão a mais não vale nada contra três peças desenvolvidas e uma coluna aberta para o seu rei.',
      lore1:
        'Resina fumê, despejada duas vezes: o contorno se duplica, a cor desliza um fio de cabelo, e a nuca se dissolve no ar. Ninguém jamais soube dizer onde o objeto termina exatamente, nem o recorte automático.',
      lore2:
        'Oferece um peão na abertura, às vezes uma peça. Não é generosidade: ele compra linhas abertas e dois tempos, e sabe o que fazer com isso. Recusar costuma ser a escolha certa. Raramente é a que se faz.',
      name: 'Miragem',
      blurb: 'Oferece material na abertura para abrir linhas. Aceite por sua conta e risco.',
    },
    machine: {
      devise: 'Nada a acrescentar.',
      contre:
        'Não há nenhum defeito de estilo para explorar, e é essa a ideia: baixe o nível se quiser ganhar, deixe no máximo se quiser saber onde você está. Perder para o Oráculo não diz nada sobre você.',
      lore1:
        'Obsidiana polida, sem veios, sem uma marca de ferramenta. É a única da série que olha para a frente, e a única rigorosamente simétrica: não existe ângulo que a favoreça mais que outro.',
      lore2:
        'Sem viés, sem preferência, sem dias ruins. Joga o melhor lance que o motor encontra, nem mais nem menos, e joga tão bem contra você quanto contra qualquer um. Os outros seis foram contidos para se parecerem um pouco com você. Este não.',
      name: 'Oráculo',
      blurb: 'Sem estilo, sem piedade. O melhor lance, sempre. Boa sorte.',
    },
  },

  niveaux: {
    debutant: 'Iniciante',
    apprenti: 'Aprendiz',
    club: 'Clube',
    confirme: 'Avançado',
    fort: 'Forte',
    expert: 'Especialista',
  },

  rangs: {
    poulain: 'Potro',
    cavale: 'Corcel',
    eclaireur: 'Batedor',
    francTireur: 'Franco-atirador',
    stratege: 'Estrategista',
    maitre: 'Mestre do Corcel',
  },

  axes: {
    capture: {
      attire: 'capturar material',
      repousse: 'deixar passar uma captura',
    },
    check: {
      attire: 'dar xeque',
      repousse: 'evitar os xeques',
    },
    pawnPush: {
      attire: 'avançar seus peões',
      repousse: 'manter seus peões no lugar',
    },
    development: {
      attire: 'desenvolver suas peças',
      repousse: 'descuidar do desenvolvimento',
    },
    sacrifice: {
      attire: 'sacrificar material',
      repousse: 'recusar todo sacrifício',
    },
    quiet: {
      attire: 'jogar lances tranquilos',
      repousse: 'nunca ficar tranquilo',
    },
  },

  arbitrage: {
    title: 'Guia de arbitragem',
    intro:
      'As situações que aparecem em torneios e o que dizem delas as Leis do Xadrez da FIDE, edição 2023. O regulamento do torneio pode detalhar alguns pontos: ele prevalece. Na dúvida, pare os relógios e chame o árbitro.',
    sections: 'Seções',
    disclaimer:
      'Um resumo, não o texto oficial: valem as Leis do Xadrez da FIDE na versão em vigor, e cada competição pode acrescentar suas próprias regras.',
    paceSlow: 'Lenta',
    paceRapid: 'Rápida',
    paceBlitz: 'Blitz',
    'touche-joue': {
      titre: 'Peça tocada',
      p1: 'Uma peça tocada de propósito deve ser movida se for sua e capturada se for do adversário, desde que um lance legal permita.',
      p2: 'Para centralizar uma peça, diz-se “ajeito” antes de tocá-la, e só na sua vez.',
      p3: 'O lance está feito quando a peça é solta na casa e completado quando o relógio é acionado. Entre os dois, não há volta.',
      p4: 'Para rocar, toca-se primeiro o rei, ou rei e torre juntos. Se tocar primeiro a torre, não dá mais para rocar com ela nesse lance: é preciso movê-la.',
      p5: 'O lance é feito com uma só mão, e é essa mão que aciona o relógio.',
    },
    'coup-illegal': {
      titre: 'Lance ilegal',
      p1: 'Rei deixado em xeque, peça fora da sua linha, roque não permitido, promoção esquecida: volta-se à posição anterior e vale a regra da peça tocada.',
      p2: 'Primeiro lance ilegal completado: dois minutos a mais para o adversário. Segundo do mesmo jogador: partida perdida, ou empate se o adversário não puder dar mate.',
      p3: 'Assim que for notado, mesmo vários lances depois: volta-se à posição anterior a ele.',
      p4: 'Só se o adversário ainda não tiver feito o lance seguinte. Depois disso, o lance ilegal vale e a partida continua.',
      p5: 'O rei nunca é capturado: capturá-lo é um lance ilegal, não uma vitória.',
      p6: 'Jogar com as duas mãos ou acionar o relógio sem ter jogado é punido como lance ilegal.',
    },
    pendule: {
      titre: 'Relógio e queda de seta',
      p1: 'Seta caída, partida perdida, a menos que o adversário não possa dar mate por nenhuma sequência de lances legais: empate.',
      p2: 'O árbitro constata a queda da seta e a anuncia.',
      p3: 'Sem um árbitro em cada tabuleiro, cabe ao jogador reclamar a queda; o árbitro não a aponta.',
      p4: 'As duas setas caídas sem saber qual primeiro: empate no último período, e sempre no rápido ou blitz.',
      p5: 'Não se aciona o relógio antes de jogar, não se deixa o dedo nele, não se levanta nem se bate nele.',
      p6: 'Para chamar o árbitro, param-se os dois relógios. Nenhum outro motivo permite pará-los.',
    },
    nulle: {
      titre: 'O empate: propor, reclamar, constatar',
      p1: 'Propõe-se empate depois de jogar e antes de acionar o relógio. O adversário aceita falando, recusa jogando. Propor sem parar atrapalha, e é punido.',
      p2: 'Tripla repetição: a mesma posição, com o mesmo lado a jogar e os mesmos direitos de roque e en passant, três vezes, não necessariamente seguidas.',
      p3: 'Cinquenta lances: cinquenta de cada lado sem captura nem lance de peão.',
      p4: 'Para reclamar, quem tem a vez anota o lance que produz a posição, não o joga, para os relógios e chama o árbitro. Certa: empate. Errada: dois minutos ao adversário, e o lance anotado deve ser jogado.',
      p5: 'Sem reclamação, o árbitro declara empate na quinta repetição ou no septuagésimo quinto lance sem captura nem lance de peão.',
      p6: 'Posição morta: ninguém mais pode dar mate (rei só, rei e bispo, rei e cavalo). A partida empata na hora, mesmo que uma seta caia depois.',
      p7: 'Aqui, on-line: a tripla repetição e os cinquenta lances são aplicados sozinhos, sem reclamação. Na queda da seta vale a ressalva do artigo 6.9: empate se o adversário não podia mais dar mate.',
    },
    'coups-speciaux': {
      titre: 'Roque, promoção, en passant',
      p1: 'Não há roque se o rei ou a torre já se moveram, se o rei está em xeque, ou se passa por uma casa atacada ou termina nela. A torre, porém, pode estar atacada ou passar por uma casa atacada.',
      p2: 'A promoção é obrigatória e a peça é à escolha, não necessariamente uma dama. A escolha está feita quando a nova peça toca a casa.',
      p3: 'Uma torre de cabeça para baixo é uma torre. Se faltar a peça que você quer, pare os relógios e peça ao árbitro.',
      p4: 'O en passant só é possível no lance logo após o avanço duplo do peão.',
    },
    notation: {
      titre: 'Anotar a partida',
      p1: 'Anota-se lance a lance, de forma legível e em notação algébrica, o seu e o do adversário. É proibido anotar o seu lance antes de jogá-lo, exceto para reclamar empate.',
      p2: 'Com menos de cinco minutos e sem acréscimo de pelo menos trinta segundos, você pode parar de anotar. A planilha é completada depois do controle.',
      p3: 'Não há obrigação de anotar.',
      p4: 'A planilha pertence à organização. No fim, os dois jogadores escrevem o resultado e assinam.',
    },
    telephone: {
      titre: 'Telefones, saídas, conduta',
      p1: 'Telefones e qualquer aparelho que se comunique: proibidos na área de jogo. O regulamento pode permitir um desligado, guardado na bolsa, fora de alcance.',
      p2: 'Telefone que toca ou é manuseado: partida perdida, salvo punição menor prevista. O adversário vence, ou empate se não puder dar mate.',
      p3: 'Quem tem a vez não sai da área de jogo. Ninguém sai dela sem autorização do árbitro.',
      p4: 'Sem anotações, sem análise no salão, sem conselho de terceiros, nada que incomode o adversário. Desobedecer ao árbitro já é uma infração.',
    },
    resultat: {
      titre: 'Atraso, desistência, resultado',
      p1: 'Atraso: a tolerância é a do regulamento do torneio, zero por padrão na FIDE, muitas vezes trinta minutos ou uma hora nos regulamentos franceses. Depois disso, derrota por ausência, salvo decisão do árbitro.',
      p2: 'O mate encerra a partida no instante em que é jogado, se o lance for legal: uma seta que cai depois não muda nada.',
      p3: 'Desiste-se falando. Deitar o rei ou estender a mão não é um resultado: anuncia-se, depois se escreve.',
      p4: 'As punições do árbitro, da mais leve à mais grave: advertência, tempo a mais para o adversário, tempo a menos, partida perdida, exclusão do torneio.',
    },
  },

  glossaire: {
    cadence: {
      name: 'Ritmo de jogo',
      definition:
        'O tempo que cada jogador tem. Escreve-se com dois números: **“3 | 2” quer dizer 3 minutos no início, mais 2 segundos somados ao seu relógio a cada lance feito**. Um número só, “5 min”, quer dizer que nada volta: quando a bandeira cai, a partida está perdida, mesmo com uma dama inteira a mais. O ritmo também decide a categoria da partida, e cada uma tem sua própria classificação: bullet abaixo de 3 minutos, blitz até 10, rápida até 60, clássica acima disso. Você evolui muito mais jogando devagar.',
    },
    increment: {
      name: 'Incremento',
      definition:
        'Os segundos devolvidos a cada lance, o segundo número do ritmo. Têm um objetivo preciso: não perder no tempo em uma posição ganha por falta dos poucos segundos necessários para os lances óbvios do fim. Com 2 segundos de incremento, uma partida de trinta lances devolve um minuto pelo caminho.',
    },
    roque: {
      name: 'Roque',
      definition:
        'O único lance que move duas peças ao mesmo tempo: o rei dá dois passos na direção de uma torre, que salta por cima dele. Nenhum dos dois pode ter se mexido, as casas entre eles precisam estar vazias, e o rei não pode estar em xeque nem atravessar uma casa atacada. Pequeno na ala do rei, grande na ala da dama.',
    },
    'prise-en-passant': {
      name: 'En passant',
      definition:
        'Quando um peão avança duas casas e para ao lado de um peão adversário, este pode capturá-lo como se ele tivesse avançado só uma. A captura tem que ser feita **imediatamente**, no lance seguinte, ou o direito se perde. É a regra que os iniciantes mais esquecem.',
    },
    promotion: {
      name: 'Promoção',
      definition:
        'Um peão que chega à última fileira se transforma, obrigatoriamente, em dama, torre, bispo ou cavalo, à sua escolha e sem levar em conta as peças já capturadas. Quase todo mundo escolhe a dama; o cavalo é a única outra opção às vezes útil, porque só ele faz lances que a dama não faz.',
    },
    'echec-et-mat': {
      name: 'Xeque-mate',
      definition:
        'O rei está atacado e nenhum lance legal resolve: ele não pode fugir, nem capturar o atacante, nem interpor nada. A partida acaba na hora. É o único objetivo do jogo: todo o resto é meio.',
    },
    pat: {
      name: 'Afogamento',
      definition:
        'O lado que joga não tem **nenhum lance legal**, mas seu rei não está em xeque. A partida é empate, seja qual for a diferença de material. É a decepção clássica de quem começa e tem uma dama a mais: o afogamento é a boia de salvação de quem está perdendo.',
    },
    'nulle-par-repetition': {
      name: 'Empate por repetição',
      definition:
        'A mesma posição, com o mesmo jogador na vez e os mesmos direitos de roque, aparece três vezes: a partida é empate. Muitas vezes acontece por xeque perpétuo, quando um lado dá xeque sem parar porque senão perderia.',
    },
    'regle-des-cinquante': {
      name: 'Regra dos cinquenta lances',
      definition:
        'Cinquenta lances de cada lado sem captura nem lance de peão: a partida é empate. Evita que um final que ninguém sabe ganhar dure para sempre.',
    },
    'valeur-des-pieces': {
      name: 'Valor das peças',
      definition:
        'A régua universal: peão 1, cavalo e bispo 3, torre 5, dama 9. O rei não tem valor, porque não pode ser trocado. Esses números são uma aproximação útil, não uma verdade: um cavalo bem colocado costuma valer mais que uma torre presa.',
    },
    'paire-de-fous': {
      name: 'Par de bispos',
      definition:
        'Ter os dois bispos quando o outro lado só tem um. Cada bispo vê uma única cor de casas; juntos cobrem o tabuleiro inteiro. A vantagem é estimada em cerca de meio peão, mais em uma posição aberta.',
    },
    'mauvais-fou': {
      name: 'Bispo ruim',
      definition:
        'Um bispo cujos próprios peões estão na cor de casas dele. Ele não consegue defendê-los bem nem passar por eles: uma peça que custou três pontos e agora vale um. No final, um bispo da cor errada empata posições com um peão a mais.',
    },
    qualite: {
      name: 'A qualidade',
      definition:
        'A diferença entre uma torre e uma peça menor, cerca de dois peões. “Ganhar a qualidade” é capturar uma torre em troca de um bispo ou de um cavalo. “Sacrificar a qualidade” se faz de propósito, em troca de uma posição melhor.',
    },
    'pion-passe': {
      name: 'Peão passado',
      definition:
        'Um peão que nenhum peão adversário pode mais deter: nem na coluna dele nem nas duas ao lado. Ele ameaça promover, o que obriga o outro lado a vigiá-lo. No final, costuma ser o único fator que decide.',
    },
    'pions-doubles': {
      name: 'Peões dobrados',
      definition:
        'Dois peões do mesmo lado na mesma coluna, resultado de uma captura. Eles não conseguem se defender um ao outro e avançam mal. O defeito é real, mas raramente decisivo: a coluna aberta que vem junto costuma compensar.',
    },
    'pion-isole': {
      name: 'Peão isolado',
      definition:
        'Um peão sem vizinho nas colunas ao lado: nenhum peão poderá defendê-lo. Uma fraqueza no final, mas o espaço e as casas que dá no meio-jogo fazem dele uma arma para quem sabe atacar.',
    },
    ouverture: {
      name: 'Abertura',
      definition:
        'Os primeiros dez a quinze lances, em que se aplicam três princípios mais do que se calcula: ocupar o centro, tirar as peças, pôr o rei em segurança. As aberturas têm nome porque são estudadas há séculos.',
    },
    developpement: {
      name: 'Desenvolvimento',
      definition:
        'Levar suas peças das casas iniciais para casas em que façam alguma coisa. Uma peça que fica no fundo não conta, mesmo estando no tabuleiro. Perder tempo na abertura é jogar com três peças contra cinco.',
    },
    'milieu-de-partie': {
      name: 'Meio-jogo',
      definition:
        'A fase em que a teoria acaba e você precisa achar planos por conta própria. É onde acontece quase toda a tática, e onde quem começa mais ganha treinando com problemas.',
    },
    finale: {
      name: 'Final',
      definition:
        'Restam poucas peças, e o rei deixa de ser alvo e vira uma peça forte que se leva para o centro. As regras do meio-jogo se invertem: a precisão toma o lugar da iniciativa.',
    },
    transposition: {
      name: 'Transposição',
      definition:
        'Chegar a uma posição conhecida por uma ordem de lances diferente da habitual. Por isso uma abertura se reconhece pela posição alcançada, nunca pela sequência de lances.',
    },
    evaluation: {
      name: 'Avaliação',
      definition:
        'A nota que o motor dá, contada em peões: +1.0 quer dizer “as brancas têm o equivalente a um peão a mais”. Positiva favorece as brancas, negativa as pretas. “M3” anuncia mate em três. Abaixo de meio peão, a diferença não quer dizer nada.',
    },
    centipion: {
      name: 'Centipeão',
      definition:
        'Um centésimo de peão, a unidade interna dos motores. Uma “perda média de 40 centipeões” quer dizer que cada lance custou em média quatro décimos de peão em relação ao melhor.',
    },
    precision: {
      name: 'Precisão',
      definition:
        'Uma porcentagem que resume uma partida: o quanto os lances feitos ficaram perto dos melhores. É calculada pelas chances de vitória, não pela avaliação bruta: perder um peão em uma posição ganha não conta o mesmo que em uma igual.',
    },
    elo: {
      name: 'Elo',
      definition:
        'A classificação dos jogadores. Vencer alguém mais forte rende muito, perder para alguém mais fraco custa outro tanto. Quem começa fica entre 400 e 800, um jogador de clube em torno de 1600, um grande mestre acima de 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Uma versão mais fina do Elo, que também acompanha a **incerteza** sobre o seu nível. Depois de uma longa ausência a classificação se move mais rápido: o sistema sabe que conhece você menos. É a usada aqui.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Uma situação em que você é obrigado a jogar quando todo lance piora sua posição: perderia menos passando a vez, o que as regras proíbem. Comum no final, muitas vezes é o próprio mecanismo da vitória.',
    },
    initiative: {
      name: 'Iniciativa',
      definition:
        'Conduzir o jogo: obrigar o outro lado a responder às suas ameaças em vez de desenvolver as dele. Não se conta em material, mas muitas vezes vira material.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Um lance, visto como unidade de tempo. “Ganhar um tempo” é avançar o seu jogo obrigando o outro lado a fazer um lance que não avança o dele, por exemplo atacando uma peça enquanto desenvolve uma sua.',
    },
  },

  paliers: {
    regles: {
      nom: 'Chegar ao fim de uma partida',
      promesse:
        'Você sabe como as peças se movem. O que faz perder ainda não é a estratégia: é uma regra esquecida ou uma partida ganha que você não sabe concluir.',
      leviers: {
        'les-trois-regles': {
          titre: 'As três regras que todos esquecem',
          pourquoi:
            'Roque, en passant e promoção decidem mais partidas neste nível do que todo o resto junto. Achar ilegal uma captura en passant custa um peão e a convicção de que o adversário trapaceou.',
        },
        'mater-avec-roi': {
          titre: 'Dar mate com rei e torre',
          pourquoi:
            'É o final a que mais se chega sem saber vencer. Empate pela regra dos cinquenta lances com tanta vantagem: acontece, e dez minutos evitam.',
        },
        'mater-avec-la': {
          titre: 'Dar mate com a dama sem afogar',
          pourquoi:
            'O afogamento é a decepção clássica de quem tem uma dama a mais. Há um método que o evita, sempre o mesmo.',
        },
        'combien-vaut-chaque': {
          titre: 'Quanto vale cada peça',
          pourquoi:
            'Trocar uma torre por um cavalo “porque é uma troca” custa dois peões. A escala não se adivinha, aprende-se uma vez.',
        },
        'reconnaitre-un-mat': {
          titre: 'Reconhecer um mate em um',
          pourquoi:
            'Antes de buscar um plano, é preciso ver o mate quando ele está lá. É também o mais rápido de treinar: cinquenta posições e o olho faz sozinho.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Não entregar mais peças',
      promesse:
        'Você sabe terminar uma partida e dar mate. O que mais custa pontos agora não é sutil: uma peça deixada em casa atacada, e a partida muda de dono.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Ver o que está pendurado',
          pourquoi:
            'Neste nível, a maioria das partidas é decidida por uma peça sem defesa, não por uma combinação. É o único reflexo que vale centenas de pontos.',
        },
        'la-fourchette-de': {
          titre: 'O garfo de cavalo',
          pourquoi:
            'O cavalo é a peça cujos lances os iniciantes menos veem, e a que mais castiga. Um garfo decide uma em cada três partidas neste nível.',
        },
        'les-quatre-mats': {
          titre: 'Os quatro mates em que se cai',
          pourquoi:
            'Pastor, louco, Légal, Shilling: você leva todos nas dez primeiras partidas sem entender. Conhecê-los é defendê-los sem pensar.',
        },
        'le-mat-du': {
          titre: 'O mate do corredor',
          pourquoi:
            'Três peões na frente do rei rocado e uma torre que chega à última fileira. É o mate mais frequente em todos os níveis.',
        },
        'les-trois-principes': {
          titre: 'Os três princípios da abertura',
          pourquoi:
            'Nada de teoria: um peão no centro, as peças para fora, o rei seguro. Três ideias bastam para não estar mais perdido no lance dez.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Ver o que o adversário prepara',
      promesse:
        'Você não entrega mais peças. O que trava agora é olhar os seus lances e não os dele: as táticas mais caras são as que você não viu chegar.',
      leviers: {
        'le-clouage': {
          titre: 'A cravada',
          pourquoi:
            'Uma peça na frente do rei não pode mais se mover, e todos podem atacá-la. É o tema que mais se sofre perto dos 1000 pontos sem dar nome.',
        },
        'l-attaque-a': {
          titre: 'O ataque descoberto',
          pourquoi:
            'Um lance que abre a linha de outra peça: duas ameaças de uma vez. Impossível defender se você nunca viu.',
        },
        'le-memo-avant': {
          titre: 'A lista antes de cada lance',
          pourquoi:
            'Quatro perguntas, dez segundos: o que mudou, o que ele ataca, o que deixo pendurado, meu lance se sustenta. É a diferença mensurável entre 1000 e 1300.',
        },
        'le-mat-en': {
          titre: 'O mate em dois',
          pourquoi:
            'Dois lances à frente, forçados. É o exercício que ensina a calcular, e serve também em posições sem mate.',
        },
        'les-quatre-erreurs': {
          titre: 'Os quatro erros clássicos de abertura',
          pourquoi:
            'Dama cedo demais, a mesma peça duas vezes, peões das pontas, roque esquecido. Cada hábito custa um tempo por partida.',
        },
      },
    },
    'un-plan': {
      nom: 'Jogar com um plano',
      promesse:
        'Você vê as táticas dos dois lados. O problema é outro: quando não há nada para capturar, você não sabe o que fazer e espera o erro do outro.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'As colunas abertas',
          pourquoi:
            'A primeira pergunta de um meio-jogo tranquilo: para onde vão minhas torres? A resposta é quase sempre a mesma e se lê na estrutura de peões.',
        },
        'l-avant-poste': {
          titre: 'O posto avançado',
          pourquoi:
            'Um cavalo numa casa que nenhum peão pode atacar vale mais que uma torre mal colocada. É a primeira ideia posicional que muda partidas de verdade.',
        },
        'les-enjeux-de': {
          titre: 'O que sua abertura busca',
          pourquoi:
            'Dez lances de teoria não adiantam se no décimo primeiro você não sabe o que procura. O plano cabe em três frases por abertura.',
        },
        'eliminer-le-defenseur': {
          titre: 'Eliminar o defensor',
          pourquoi:
            'A tática a serviço de um plano: você tira a peça que segura tudo e a posição desaba sozinha.',
        },
        'la-securite-du': {
          titre: 'A segurança dos dois reis',
          pourquoi:
            'Saber quando atacar o rei adversário e quando é o seu que corre perigo. Ataques prematuros custam mais que ataques perdidos.',
        },
      },
    },
    technique: {
      nom: 'Converter e segurar',
      promesse:
        'Você joga com planos e não é mais surpreendido. Falta técnica: posições ganhas que terminam empatadas e finais jogados por instinto.',
      leviers: {
        'l-opposition': {
          titre: 'A oposição',
          pourquoi:
            'A ideia sem a qual nenhum final de peões se ganha ou se segura. Aprende-se em uma lição e serve para a vida toda.',
        },
        'la-regle-du': {
          titre: 'A regra do quadrado',
          pourquoi:
            'Saber num relance se o rei alcança o peão. Troca um cálculo de seis lances por um olhar, e nunca erra.',
        },
        'les-finales-objectif': {
          titre: 'Finais com objetivo anunciado',
          pourquoi:
            '3.568 posições classificadas, com o objetivo dado (ganhar ou segurar o empate) e um computador que defende o melhor possível. É o treino mais rentável deste nível.',
        },
        'le-sacrifice-qui': {
          titre: 'O sacrifício que se calcula',
          pourquoi:
            'Perto dos 1600, perdem-se menos sacrifícios do que se jogam ruins. O exercício ensina a conferir antes de dar.',
        },
        'le-roi-devient': {
          titre: 'O rei vira peça',
          pourquoi:
            'No final, o rei ataca. Quem estaciona aqui o deixa escondido por reflexo e perde tempos a cada lance.',
        },
      },
    },
    prophylaxie: {
      nom: 'Prevenir antes de avançar',
      promesse:
        'Você tem a técnica e os planos. O que ainda separa dos 2200 é jogar contra as ideias do outro, não só pelas suas, e nunca mais perder uma partida ganha.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Espetos e ataques de raio X',
          pourquoi:
            'Os temas que continuam caros em alto nível, porque agem através das peças e são mal conferidos no apuro de tempo.',
        },
        'le-zugzwang': {
          titre: 'O zugzwang',
          pourquoi:
            'O único mecanismo de vitória em muitos finais: o adversário é obrigado a jogar e todo lance piora tudo. Ele se prepara, não se encontra.',
        },
        'relire-ses-propres': {
          titre: 'Reler suas próprias partidas',
          pourquoi:
            'Aqui as lições gerais ajudam pouco: o que falta corrigir é pessoal e só se lê em um lugar, as suas partidas.',
        },
        'les-positions-ou': {
          titre: 'Posições em que tudo está defendido',
          pourquoi:
            'O sacrifício posicional e o ataque a longo prazo: o que resta quando não há tática. É ali que se ganham os pontos acima de 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Não deixar nada pendurado',
      consigne:
        'Antes de cada lance, repasse suas peças: quais estão atacadas, e por quê. Só jogue depois de responder.',
      aRegarder:
        'Sempre que o comentário fala de uma peça pendurada, sua ou do rival, é o tema aparecendo.',
    },
    fourchettes: {
      nom: 'Os garfos',
      consigne:
        'Procure as casas de onde um cavalo alcançaria duas peças ao mesmo tempo, suas ou do rival. Damas e peões também fazem garfos.',
      aRegarder: 'Repare nos pares de peças em casas da mesma cor, a um salto de cavalo.',
    },
    clouages: {
      nom: 'Cravadas e espetos',
      consigne:
        'Alinhe suas peças pesadas com as do rival e evite alinhar as suas na frente do seu rei ou da sua dama.',
      aRegarder:
        'As diagonais e colunas onde estão o rei e a dama do rival: é ali que nascem as cravadas.',
    },
    couloir: {
      nom: 'A última fileira',
      consigne:
        'Vigie as duas últimas fileiras: a do rival para entrar, a sua para não ficar preso. Cedo, uma casa de fuga para o rei.',
      aRegarder: 'Depois de cada troca de peças pesadas, pergunte quem controla a oitava fileira.',
    },
    developpement: {
      nom: 'Desenvolver todas as peças',
      consigne:
        'Um peão no centro e depois uma peça nova a cada lance, até tudo sair e o rei ficar seguro. Nenhuma peça duas vezes.',
      aRegarder:
        'Conte as peças desenvolvidas no lance dez. Oito é excelente; com quatro, este será também o tema da próxima sessão.',
    },
    colonnes: {
      nom: 'As colunas abertas',
      consigne:
        'Ache a coluna sem peões e ponha uma torre nela. Depois a segunda atrás da primeira, e entre na sétima fileira.',
      aRegarder:
        'A estrutura de peões: a coluna aberta já está desenhada nela, não há nada a calcular.',
    },
    'avant-poste': {
      nom: 'O posto avançado',
      consigne:
        'Procure uma casa avançada que nenhum peão rival possa atacar e instale um cavalo. Ele ficará ali até o fim.',
      aRegarder:
        'As casas na frente dos peões atrasados do rival e as que a estrutura dele abandonou de vez.',
    },
    'roi-expose': {
      nom: 'Atacar o rei',
      consigne:
        'Antes de atacar, conte atacantes e defensores. Três contra dois basta; dois contra três nunca dá certo.',
      aRegarder:
        'O abrigo de peões do rival: assim que uma casa se abre na frente do rei, o tema está ali.',
    },
    'pion-passe': {
      nom: 'O peão passado',
      consigne:
        'Crie um peão passado onde você tem maioria, avance-o e ponha a torre atrás. Bloqueie o do rival com um cavalo.',
      aRegarder:
        'Assim que as damas saem, conte os peões de cada ala: a maioria diz de que lado jogar.',
    },
    'deux-faiblesses': {
      nom: 'O princípio das duas fraquezas',
      consigne:
        'Fixe uma primeira fraqueza e abra uma segunda frente na outra ponta. A defesa não consegue cobrir as duas.',
      aRegarder:
        'Os peões isolados, dobrados e atrasados dos dois lados: são essas as fraquezas a fixar.',
    },
  },

  positions: {
    roque: {
      legende:
        'Roque pequeno das brancas: o rei vai de e1 para g1, e a torre de h1 salta por cima dele e para em f1. Um lance, duas peças.',
    },
    'prise-en-passant': {
      legende:
        'O peão preto acabou de avançar duas casas para escapar ao lado do peão branco. O peão branco o captura mesmo assim: vai para a casa pulada, como se ele tivesse avançado só uma.',
    },
    promotion: {
      legende:
        'O peão chega à última fileira e muda. Quase sempre vira dama, mas a escolha é livre, e às vezes só o cavalo ganha.',
    },
    'echec-et-mat': {
      legende:
        'O mate do corredor: o rei preto está preso pelos próprios peões, a torre chega à oitava fileira, e não há fuga, nem bloqueio, nem captura.',
    },
    pat: {
      legende:
        'As pretas têm que jogar e não têm nenhum lance legal, mas o rei delas não está em xeque. A partida é empate: a própria dama branca roubou de si a vitória.',
    },
    'pion-passe': {
      legende:
        'Nenhum peão preto pode mais detê-lo: nem na frente dele, nem nas colunas vizinhas. O caminho até a promoção está livre, e é isso que o torna valioso no final.',
    },
    'pions-doubles': {
      legende:
        'Dois peões na mesma coluna: o de trás nunca vai proteger o da frente, e eles avançam um atrás do outro. O preço comum de uma captura na direção do centro.',
    },
    'pion-isole': {
      legende:
        'Nenhum peão amigo nas colunas vizinhas: ninguém poderá defendê-lo. Uma peça terá que fazer isso, e peça ocupada em defender não faz mais nada.',
    },
    'mauvais-fou': {
      legende:
        'O bispo anda pelas casas claras, e os próprios peões ocupam as casas claras à frente dele. Ele olha através das próprias grades: metade do tabuleiro está fechada pelo seu próprio lado.',
    },
    zugzwang: {
      legende:
        'As pretas não estão perdidas pela posição, mas pela obrigação de jogar: qualquer lance de rei deixa o peão branco passar. Poder passar a vez as salvaria.',
    },
    'paire-de-fous': {
      legende:
        'Um bispo nas casas claras, outro nas escuras: juntos, nenhuma casa escapa. Por isso valem mais que um bispo e um cavalo em posição aberta.',
    },
    fork: {
      legende:
        'Uma peça, dois alvos ao mesmo tempo: o cavalo dá xeque no rei e ataca a torre. O rei tem que responder, e a torre cai no lance seguinte.',
    },
    pin: {
      legende:
        'O cavalo não pode mais se mexer: ele exporia o próprio rei. Fica ali, sem defesa, e você pode atacá-lo com calma.',
    },
    skewer: {
      legende:
        'A cravada ao contrário: a peça valiosa está na frente, tem que sair do xeque, e o que ela cobria atrás é capturado.',
    },
    discoveredAttack: {
      legende:
        'O cavalo sai do caminho e abre a torre, que dá xeque. Ele aproveita para atacar a dama: é preciso responder ao xeque, e ninguém salva a dama.',
    },
    doubleCheck: {
      legende:
        'Duas peças dão xeque ao mesmo tempo. Nenhuma captura ou interposição responde às duas: o rei tem que se mover, custe o que custar.',
    },
    smotheredMate: {
      legende:
        'O rei está preso pelas próprias peças, e o cavalo, o único que salta, vem dar mate no canto. Nada pode capturar o cavalo.',
    },
    backRankMate: {
      legende:
        'Os três peões nunca se mexeram e o rei não tem janela: a torre chega à fileira e a partida acaba. É o mate mais comum entre iniciantes.',
    },
    mateIn1: {
      legende:
        'Um lance, e acabou. Procurar mates em um é o exercício que mais rápido ensina a ver as casas que faltam ao rei adversário.',
    },
    removingTheDefender: {
      legende:
        'A torre preta segurava a última fileira: você a troca, o cavalo retoma longe da casa que importava, e a segunda torre entra. Não se ataca o alvo, mas o que o protege.',
    },
    hangingPiece: {
      legende:
        'O cavalo está atacado pelo bispo e ninguém o defende: é capturado de graça. É o primeiro motivo a procurar, em cada lance, dos dois lados.',
    },
    xRayAttack: {
      legende:
        'As duas torres se olham pela coluna: o que ficar entre elas será atacado dos dois lados, e o ataque “atravessa” a peça.',
    },
    underPromotion: {
      legende:
        'Promover a cavalo em vez de dama: aqui só o cavalo dá xeque. É raro, mas é para casos assim que a regra deixa a escolha.',
    },
    opposition: {
      legende:
        'Os reis se encaram, a uma casa de distância, e é a vez das pretas: elas têm que dar passagem, e o rei branco vai avançar. A oposição é de quem não tem que jogar.',
    },
    fianchetto: {
      legende:
        'O bispo se instala na grande diagonal, atrás do peão avançado uma casa. Ali ele domina a linha mais longa do tabuleiro e faz companhia ao rei rocado.',
    },
    outpost: {
      legende:
        'Um cavalo no campo adversário, protegido por um peão, e que nenhum peão pode expulsar. Ali ele vale muito mais que uma torre mal colocada.',
    },
    openFile: {
      legende:
        'Não há mais nenhum peão na coluna: a torre enxerga de ponta a ponta. É o lugar das torres, e muitas vezes a entrada para o campo adversário.',
    },
    seventhRank: {
      legende:
        'A torre se instala na fileira dos peões adversários: ataca todos de uma vez e prende o rei na última fileira. Uma torre na sétima costuma valer um peão.',
    },
    protectedPassedPawn: {
      legende:
        'Um peão passado defendido por outro peão: o rei adversário não pode nem capturá-lo nem largá-lo. É a vantagem mais decisiva nos finais de peões.',
    },
    rookBehindPasser: {
      legende:
        'A torre empurra o peão por trás: ganha alcance conforme o peão avança, enquanto a torre adversária perde. É a regra de Tarrasch, e ela funciona.',
    },
    backwardPawn: {
      legende:
        'O peão c3 ficou para trás dos vizinhos e não pode avançar sem se perder: nenhum peão amigo vai defendê-lo. A casa à frente dele é um posto avançado dado de presente.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Xeque-mate',
      texte:
        'O rei está atacado e nenhum lance legal resolve: ele não pode fugir, nem capturar o atacante, nem interpor nada. A partida acaba na hora.',
      terme: 'Xeque-mate',
    },
    stalemate: {
      titre: 'Afogamento',
      texte:
        'O lado que joga não tem **nenhum lance legal**, mas seu rei não está em xeque: a partida é empate, seja qual for a diferença de material. Nas suas estatísticas é a linha para ficar de olho: um afogamento é quase sempre uma vitória que escapou no fim por não deixar uma casa para o rei adversário.',
      terme: 'Afogamento',
    },
    resigned: {
      titre: 'Desistência',
      texte:
        'Um jogador considerou a partida perdida e parou antes do mate. É o fim mais comum entre jogadores experientes: em posição sem esperança, jogar os vinte lances que faltam não ensina nada a ninguém. **Desistir cedo demais, por outro lado, é um hábito caro**: muita posição “perdida” ainda se salva contra alguém do seu nível.',
    },
    timeout: {
      titre: 'Tempo esgotado',
      texte:
        'A bandeira caiu. A partida está perdida mesmo com uma dama inteira a mais, a não ser que o adversário não tenha mais como dar mate, e aí é empate. **Muitas derrotas por tempo na mesma coluna indicam um ritmo curto demais para o seu jeito de jogar**, não falta de velocidade: tempo não se ganha jogando mais rápido, e sim hesitando menos.',
      terme: 'Ritmo de jogo',
    },
    draw: {
      titre: 'Empate',
      texte:
        'Ninguém ganha: acordo entre os jogadores, a mesma posição repetida três vezes, cinquenta lances sem captura nem lance de peão, ou material insuficiente para dar mate. Cada lado leva meio ponto.',
      terme: 'Empate por repetição',
    },
    abandoned: {
      titre: 'Adversário saiu',
      texte:
        'Um jogador deixou a partida sem terminá-la, e o tempo de espera se esgotou. O resultado segue a posição e as regras do jogo: **então nem sempre é vitória**, e por isso esta linha conta separadamente partidas e vitórias.',
    },
    aborted: {
      titre: 'Cancelada',
      texte:
        'A partida parou antes de começar de verdade: lances de menos para contar. Não mexe na classificação nem no placar, e está aqui só como registro.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Menos de 30 segundos para a partida inteira. É mais um jogo de destreza que de xadrez: joga-se por padrões reconhecidos e no reflexo, nunca calculando.',
      terme: 'Ritmo de jogo',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Menos de 3 minutos por jogador. Não se calcula mais, se reconhece: é o ritmo que mais recompensa o treino com problemas, e o pior para aprender uma abertura.',
      terme: 'Ritmo de jogo',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        'De 3 a 10 minutos por jogador. Dá para um plano, não para conferi-lo. É o ritmo mais jogado on-line, e aquele em que é maior a distância entre o que você sabe e o que você joga.',
      terme: 'Ritmo de jogo',
    },
    rapid: {
      titre: 'Rápida',
      texte:
        'De 10 a 60 minutos por jogador. O primeiro ritmo em que dá tempo de calcular uma linha até o fim. **É nele que se evolui mais rápido**: uma partida tem mais decisões pensadas que dez de bullet.',
      terme: 'Ritmo de jogo',
    },
    classical: {
      titre: 'Clássica',
      texte:
        'Mais de uma hora por jogador. O ritmo dos torneios presenciais: jogam-se poucas partidas, mas cada uma é analisada depois, linha por linha.',
      terme: 'Ritmo de jogo',
    },
    correspondence: {
      titre: 'Por correspondência',
      texte:
        'De um a catorze dias por lance. Você joga entre uma coisa e outra, e pode mexer as peças para olhar: é o formato que melhor ensina os finais.',
      terme: 'Ritmo de jogo',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Sóbrio e atual.',
    },
    'pieces-rhos': {
      note: 'Cores chapadas, domínio público.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'O que o último lance do outro lado mudou?',
      comment:
        'Uma casa livre, uma linha aberta, uma peça que agora ataca o que não atacava antes. Um lance sempre faz algo, mesmo um ruim.',
    },
    'qu-est-ce-qu': {
      question: 'O que está sendo atacado?',
      comment:
        'Percorra suas peças: quais estão atacadas, quais defendidas, e por quê. Uma peça atacada duas vezes e defendida uma está perdida.',
    },
    'qu-est-ce-que-mon': {
      question: 'O que meu lance deixa pendurado?',
      comment:
        'A peça que você move não defende mais o que defendia, e a casa onde você a põe pode estar atacada. É o erro que mais custa pontos abaixo de 1200.',
    },
    's-il-joue-le': {
      question: 'Se vier o lance mais incômodo, aguenta?',
      comment:
        'Um só lance para examinar: o mais agressivo possível. Um xeque, uma captura, uma ameaça de mate. Se aguenta esse, aguenta.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Ocupe o centro com um peão.',
      pourquoi:
        'Um peão no centro ganha espaço, abre linhas para suas peças e dá a elas o dobro de casas de um peão na beira do tabuleiro.',
      sauf: 'As aberturas que o controlam de longe (Índia do Rei, Siciliana) abrem mão dele de propósito para golpeá-lo depois.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Desenvolva os cavalos antes dos bispos.',
      pourquoi:
        'Na maioria das aberturas um cavalo só tem uma boa casa, e um bispo tem três ou quatro. Jogue primeiro o que você já sabe, e guarde a escolha para depois.',
      sauf: 'Os sistemas em que o bispo sai primeiro são feitos justamente para isso: Londres, fianqueto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Não mexa a mesma peça duas vezes sem motivo.',
      pourquoi:
        'Cada lance perdido é um lance dado de presente. Desenvolver oito peças em oito lances é chegar ao meio-jogo com um exército inteiro.',
      sauf: 'Se um lance adversário ataca essa peça e recuar é o mal menor, recue.',
    },
    'roque-tot-et-du': {
      regle: 'Roque cedo, e do lado certo.',
      pourquoi:
        'Um rei no centro é o alvo de cada linha que se abre. O roque põe o rei em segurança e a torre para trabalhar em um só lance.',
      sauf: 'Quando o outro lado já rocou na ala oposta e a corrida de peões começou, o rei pode ficar no centro para não oferecer um alvo.',
    },
    'ne-sors-pas-la': {
      regle: 'Não saia com a dama cedo demais.',
      pourquoi:
        'Ela vale nove pontos: tudo o que a ataca ganha um tempo. Uma dama que sai no lance três passa os dez seguintes fugindo.',
      sauf: 'Algumas aberturas saem com ela logo e assumem isso: a Escandinava, por exemplo, em que ela se instala em a5 com um plano.',
    },
    'ne-pousse-pas-les': {
      regle: 'Não avance os peões de flanco antes de se desenvolver.',
      pourquoi:
        'Um peão que avança não volta, e deixa para trás casas que ninguém mais vai defender.',
      sauf: 'Um ganho claro de tempo ou de espaço (h3 para impedir uma cravada, a4 para travar a expansão adversária) vale o lance.',
    },
    'connecte-tes-tours': {
      regle: 'Conecte suas torres.',
      pourquoi:
        'Quando não há mais nada entre elas, o desenvolvimento acabou: é o sinal de que você pode começar a jogar para ganhar.',
      sauf: 'Nada, ou quase. É o princípio mais confiável da lista.',
    },
    'ne-cherche-pas-le': {
      regle: 'Não procure o mate em quatro.',
      pourquoi:
        'O mate do pastor e seus primos perdem contra quem os conhece, e você deixa três tempos de desenvolvimento pelo caminho.',
      sauf: 'É preciso conhecê-los para se defender: é para isso que serve o capítulo “Os mates de abertura”.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Melhore sua pior peça.',
      pourquoi:
        'Quando nenhum plano aparece, a pergunta “qual das minhas peças trabalha menos?” produz um todas as vezes.',
      sauf: 'Se há uma tática disponível, ela vem primeiro: um plano não compensa uma peça ganha deixada na mesa.',
    },
    'les-tours-vont-sur': {
      regle: 'As torres vão para as colunas abertas.',
      pourquoi:
        'Uma torre só vale seus cinco pontos se enxerga longe. Em uma coluna fechada, ela encara o próprio peão.',
      sauf: 'Uma coluna semiaberta em que há um peão adversário fraco vale mais que uma coluna aberta que não leva a lugar nenhum.',
    },
    'attaque-du-cote-ou': {
      regle: 'Ataque do lado em que você tem mais espaço.',
      pourquoi:
        'Espaço se conta em peões avançados. Atacar onde você está apertado é atacar com duas peças contra quatro.',
      sauf: 'Um rei adversário exposto justifica atacar em qualquer lugar, até um contra três.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Antes de atacar em um flanco, garanta o centro.',
      pourquoi:
        'Um ataque de flanco se refuta com um lance no centro: as linhas se abrem onde está seu rei, e o ataque não chega mais a tempo.',
      sauf: 'Com roques opostos, a corrida começou e contar tempos substitui o princípio.',
    },
    'n-echange-pas-sans': {
      regle: 'Não troque sem saber o que a troca deixa para você.',
      pourquoi:
        'Toda troca simplifica, e simplificar favorece quem tem mais material. Se for o outro lado, quem paga é você.',
      sauf: 'Trocar para se livrar da peça que ataca seu rei quase sempre é bom, mesmo quando você está pior.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Duas fraquezas valem mais que uma.',
      pourquoi:
        'Uma posição quase nunca cai por um único ponto fraco: você cria outro na outra ponta, e a defesa não consegue mais cobrir os dois.',
      sauf: 'Se a primeira fraqueza basta para ganhar material agora, não procure a segunda.',
    },
    'regarde-le-coup-le': {
      regle: 'Olhe o lance mais perigoso do outro lado antes de fazer o seu.',
      pourquoi:
        'É a versão curta da lista de verificação. Um único lance examinado, o mais agressivo do adversário, elimina quase todos os erros graves.',
      sauf: 'Nada. Este não admite exceção.',
    },
    'quand-tu-as-gagne': {
      regle: 'Quando ganhar material, simplifique.',
      pourquoi:
        'Uma peça a mais em um tabuleiro vazio decide a partida; a mesma peça em uma posição complicada se perde em um lance.',
      sauf: 'Não simplifique para um final que é empate por natureza: bispo da cor errada, peão de torre isolado.',
    },
    'active-ton-roi': {
      regle: 'Ative seu rei.',
      pourquoi:
        'Sem damas, o rei vira uma peça forte e livre. Quem o deixa no fundo joga com uma peça a menos.',
      sauf: 'Enquanto houver damas ou duas torres de cada lado, o rei é um alvo.',
    },
    'la-tour-se-place': {
      regle: 'A torre vai atrás do peão passado.',
      pourquoi:
        'Atrás dele, a torre ganha espaço conforme o peão avança, seja seu ou do adversário. Na frente, ela é empurrada.',
      sauf: 'Na sétima fileira, uma torre comendo peões costuma se sair melhor que a regra.',
    },
    'cree-un-pion-passe': {
      regle: 'Crie um peão passado do lado em que você tem maioria.',
      pourquoi:
        'Dois peões contra um produzem um peão passado à força. É o plano mais mecânico de todos os finais.',
      sauf: 'Se sua maioria está do lado do rei adversário, ela só vai produzir um peão passado que ele segura na hora.',
    },
    'prends-l-opposition': {
      regle: 'Tome a oposição.',
      pourquoi:
        'Nos finais de rei e peões, ganha quem obriga o outro a ceder passagem. Pela oposição, você sabe disso de antemão.',
      sauf: 'Posições com vários peões se decidem primeiro contando tempos; a oposição só resolve os casos simples.',
    },
    'compte-avant-de-courir': {
      regle: 'Conte antes de correr.',
      pourquoi:
        'A regra do quadrado, ou duas colunas de contas: em cinco segundos você sabe se o rei alcança o peão. É mais confiável que qualquer intuição.',
      sauf: 'Peões que se atrapalham quebram o quadrado: aí é preciso calcular de verdade.',
    },
    'ne-te-precipite-pas': {
      regle: 'Não se precipite.',
      pourquoi:
        'Um final ganho se ganha melhorando a posição lance após lance. A pressa é a principal causa de empate em posições ganhas.',
      sauf: 'Existe a regra dos cinquenta lances: se nada se mexe, uma hora será preciso avançar um peão.',
    },
    'cherche-le-pat-quand': {
      regle: 'Procure o afogamento quando estiver perdendo.',
      pourquoi:
        'É a boia de salvação de quem está atrás, e funciona melhor ainda quando o outro lado acha que já ganhou.',
      sauf: 'Não jogue pelo afogamento à custa de uma posição que ainda dá para segurar: não se troca um empate provável por um milagroso.',
    },
    'echange-les-pieces-pas': {
      regle: 'Troque peças, não peões.',
      pourquoi:
        'Com um peão a mais, cada peça trocada aproxima você da vitória; cada peão trocado afasta.',
      sauf: 'Exatamente o contrário quando você tem um peão a menos: troque peões e mantenha as peças.',
    },
    'un-cavalier-veut-un': {
      regle: 'Um cavalo quer um posto avançado.',
      pourquoi:
        'Uma casa avançada que nenhum peão pode atacar, defendida por um dos seus: o cavalo que se instala ali não sai mais.',
      sauf: 'Um posto avançado que não olha para nada importante é só uma casa bonita.',
    },
    'un-fou-veut-des': {
      regle: 'Um bispo quer diagonais abertas.',
      pourquoi:
        'Colocá-lo não custa nada, desbloqueá-lo custa tudo: mexem-se os peões, não o bispo.',
      sauf: 'Um bispo pode ficar atrás dos peões para sustentá-los, até a posição se abrir.',
    },
    'la-paire-de-fous': {
      regle: 'O par de bispos gosta de posições abertas.',
      pourquoi:
        'Juntos eles cobrem as duas cores de casas: a vantagem vale cerca de meio peão, e quanto mais aberta a posição, mais ela conta.',
      sauf: 'Em uma posição travada, um bom cavalo vale mais que dois bispos que não enxergam nada.',
    },
    'ne-cree-pas-de': {
      regle: 'Não crie uma fraqueza de peões sem compensação.',
      pourquoi:
        'Um peão isolado, dobrado ou atrasado é um alvo permanente: ele não se mexe mais, e precisa ser vigiado.',
      sauf: 'O peão isolado dá espaço e casas no meio-jogo. É um defeito de final que se paga com atividade.',
    },
    'les-cases-faibles-se': {
      regle: 'Casas fracas são para tomar, não para lamentar.',
      pourquoi:
        'Uma casa que nenhum peão adversário defende mais se ocupa com uma peça, não se contempla.',
      sauf: 'Ocupar uma casa fraca com sua única peça ativa pode deixar essa peça passiva também.',
    },
    'empeche-avant-de-faire': {
      regle: 'Impeça antes de agir.',
      pourquoi:
        'A profilaxia: ver o que o outro lado quer fazer e tornar isso impossível. É a habilidade que separa 1900 de 2200.',
      sauf: 'Impeça demais e você não faz nada. Também é preciso ter um plano próprio.',
    },
    'le-pion-passe-protege': {
      regle: 'O peão passado protegido é uma vantagem duradoura.',
      pourquoi:
        'Não pode ser capturado, precisa ser vigiado, e prende uma peça adversária pelo resto da partida.',
      sauf: 'Sozinho ele não ganha nada: é preciso uma segunda fraqueza em outro lugar.',
    },
    'une-colonne-se-prend': {
      regle: 'Uma coluna se toma com duas torres.',
      pourquoi:
        'A primeira torre ocupa, a segunda dobra. É assim que uma coluna aberta vira uma invasão na sétima.',
      sauf: 'Se o outro lado controla a casa de entrada, dobrar não adianta enquanto você não a disputar.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Os peões não voltam.',
      pourquoi:
        'Todo avanço é definitivo. Por isso uma estrutura de peões conta o resto da partida melhor que a posição das peças.',
      sauf: 'Nada. É uma regra do jogo, não um princípio.',
    },
    'bloque-le-pion-passe': {
      regle: 'Bloqueie o peão passado adversário, de preferência com um cavalo.',
      pourquoi:
        'Um peão bloqueado não promove mais, e o cavalo que o bloqueia mantém toda a atividade, ao contrário de uma torre.',
      sauf: 'Se der para ganhá-lo em vez de bloqueá-lo, ganhe.',
    },
    'un-roi-expose-change': {
      regle: 'Um rei exposto muda todos os cálculos.',
      pourquoi:
        'Contra um rei sem abrigo, o material conta menos que o número de peças que olham para ele. É a única situação em que se sacrifica por instinto.',
      sauf: 'Um rei exposto mas bem defendido aguenta muito bem: conte atacantes e defensores antes de entregar qualquer coisa.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Roques opostos pedem peões, não peças.',
      pourquoi:
        'Quando cada lado ataca na sua ala, os peões chegam sem enfraquecer o próprio rei. Ganha o mais rápido.',
      sauf: 'Se o ataque adversário é mais rápido que o seu, é preciso defender, e essa conta se faz lance a lance.',
    },
    'echange-le-fou-qui': {
      regle: 'Troque o bispo que defende a cor de casas que você ataca.',
      pourquoi:
        'Tirar o defensor das casas escuras em volta do rei torna úteis, de repente, todas as suas peças de casas escuras.',
      sauf: 'Não à custa de dois tempos, se o ataque é uma corrida.',
    },
    'quand-tu-ne-sais': {
      regle: 'Quando não souber o que fazer, olhe os peões.',
      pourquoi:
        'A estrutura diz onde atacar, de que lado está o espaço e que final espera você. Ela responde quando nada mais responde.',
      sauf: 'Nada: é o princípio de reserva, e existe justamente para quando os outros se calam.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Abertura Italiana',
      alias: 'italiana, abertura italiana, giuoco piano',
      idee: 'O desenvolvimento mais direto que existe: peão no centro, cavalo, bispo, e o bispo olha para f7, a casa mais fraca enquanto o rei preto não rocou.',
      structure:
        'Peões e4 contra e5, um centro simétrico que fica fechado até alguém jogar d4 ou d5. Tudo se decide no momento em que esse centro se abre.',
      planBlancs:
        'Rocar, depois c3 e d4 para construir um grande centro de peões. Se não der, a versão lenta: d3, Cbd2, Cf1-g3 e um ataque de peões na ala do rei.',
      planNoirs:
        'A mesma coisa em espelho, c6 e d5, ou então ...Cf6 rumo à Defesa dos Dois Cavalos, mais afiada.',
      piege:
        'Nunca jogue Dh5 esperando o mate do pastor: as pretas se defendem se desenvolvendo, e você gasta três lances para trazer a dama de volta.',
    },
    espagnole: {
      nom: 'Abertura Espanhola',
      alias: 'espanhola, abertura espanhola, ruy lopez',
      idee: 'Atacar o defensor em vez do peão: o bispo em b5 não captura e5, ele neutraliza o cavalo que o protege.',
      structure:
        'Centro e4 contra e5, muitas vezes fechado de novo por d3 e c3 do lado branco. Essas partidas vão longe sem uma única troca de peões.',
      planBlancs:
        'c3, d3, Cbd2, depois a manobra do cavalo para f1 e g3 ou e3. Reorganiza-se devagar e depois se ataca na ala do rei.',
      planNoirs:
        'a6 para expulsar o bispo, depois d6, Be7, 0-0, e o avanço ...b5 que ganha espaço na ala da dama.',
      piege:
        'A Arca de Noé: depois de a6, b5 e c4, os peões pretos prendem o bispo branco em b3 e o ganham sem mais.',
    },
    'deux-cavaliers': {
      nom: 'Defesa dos Dois Cavalos',
      alias: 'defesa dos dois cavalos, dois cavalos, fegatello',
      idee: 'As pretas ignoram a ameaça contra f7 e se desenvolvem. É uma aposta no cálculo: a posição fica afiada na hora.',
      structure:
        'Um centro aberto assim que chega d4 ou d5. Nos dez primeiros lances, os peões contam menos que o tempo.',
      planBlancs:
        'Cg5 para bater logo em f7, ou o tranquilo d4. O primeiro leva ao Fegatello, o segundo a uma partida normal.',
      planNoirs: 'Depois de Cg5 a resposta é d5, e principalmente não retomar em d5 com o cavalo.',
      piege:
        'O Fegatello: 4.Cg5 d5 5.exd5 Cxd5 perde para 6.Cxf7 Rxf7 7.Df3+. O lance certo é 5…Ca5, que expulsa o bispo e mantém tudo.',
    },
    ecossaise: {
      nom: 'Abertura Escocesa',
      alias: 'escocesa, abertura escocesa',
      idee: 'Abrir o centro no lance três, antes de as pretas terminarem de se instalar. Nada para decorar: as peças saem para casas óbvias.',
      structure:
        'O centro se abre na hora. Peões brancos e pretos se trocam em d4, e ficam dois lados com peças livres.',
      planBlancs:
        'Retomar em d4 com o cavalo, depois se desenvolver rápido e ocupar as colunas abertas. As posições são simples e as armadilhas, raras.',
      planNoirs:
        '...Bc5 ou ...Cf6 para atacar o cavalo em d4 e conseguir o mesmo desenvolvimento livre.',
      piege:
        'Depois de 4…Bc5, não jogue Cxc6 no automático: as pretas retomam com dxc6 e o bispo delas em c5 fica muito forte na diagonal.',
    },
    'gambit-roi': {
      nom: 'Gambito do Rei',
      alias: 'gambito do rei',
      idee: 'Dar um peão para tomar o centro inteiro e abrir a coluna f na direção do rei preto. A mais romântica das aberturas e a mais arriscada.',
      structure:
        'Coluna f aberta para as brancas, um peão a mais para as pretas, e a diagonal e1-h4 perigosamente nua.',
      planBlancs:
        'Cf3, d4, Bc4 e atacar pela coluna f antes de as pretas consolidarem o peão a mais.',
      planNoirs:
        'Devolver o peão na hora certa e mirar o rei branco: a casa g3 e a diagonal até e1 são os pontos fracos.',
      piege:
        'Depois de 2.f4 exf4, não jogue 3.Cf3 g5 4.h4 sem saber para onde vai sua torre: a coluna h se abre nos dois sentidos.',
    },
    petroff: {
      nom: 'Defesa Petrov',
      alias: 'petrov, defesa petrov, defesa russa',
      idee: 'Responder a um ataque com um ataque simétrico. A abertura mais sólida contra 1.e4, e a que mais leva a empates.',
      structure:
        'Muitas vezes uma troca de peões centrais e uma posição quase simétrica, em que a menor vantagem se joga em uma única coluna.',
      planBlancs:
        'Cxe5 e depois d4, ou o tranquilo Cc3. A vantagem é mínima e leva muito tempo para render.',
      planNoirs:
        'Depois de 3.Cxe5, jogue d6 para expulsar o cavalo antes de capturar em e4. Nunca 3…Cxe4 de imediato.',
      piege:
        '3.Cxe5 Cxe4 perde material para 4.De2: o cavalo preto está atacado e a coluna e se volta contra ele.',
    },
    philidor: {
      nom: 'Defesa Philidor',
      alias: 'philidor, defesa philidor',
      idee: 'Segurar e5 com um peão em vez de uma peça. Sólida, e passiva de propósito: mais tarde será preciso um plano ativo.',
      structure:
        'Peões pretos em e5 e d6 que prendem o bispo de f8. As brancas têm mais espaço sem dar nada em troca.',
      planBlancs:
        'd4 para abrir, Cc3, Bc4, e aproveitar o espaço enquanto as pretas resolvem o bispo.',
      planNoirs:
        'Cf6, Be7, 0-0, depois buscar ...c6 e ...d5 para se libertar. Sem esse avanço, a posição continua apertada.',
      piege:
        'O mate de Légal: depois de 3…d6 4.Bc4 Bg4 5.h3 Bh5, capturar o cavalo em f3 entrega mate em três. Não crave um cavalo que você não consegue segurar.',
    },
    sicilienne: {
      nom: 'Defesa Siciliana',
      alias: 'siciliana, defesa siciliana',
      idee: 'Recusar a simetria desde o primeiro lance. As pretas trocam um peão de flanco por um central e ganham a coluna c.',
      structure:
        'Depois da troca em d4, as brancas têm um peão em e4 e a coluna d; as pretas, a coluna c aberta e a maioria no centro.',
      planBlancs:
        'Ataque na ala do rei: f4, g4, e muitas vezes roque grande para lançar os peões. A corrida é o tema da abertura.',
      planNoirs:
        'A coluna c na direção do rei branco, o avanço ...b5, e um cavalo em c4 ou d4. Conte os tempos antes de defender.',
      piege:
        'Não capture o peão b2 com a dama sem contar: ela costuma ficar presa, e as brancas ganham o ataque por um peão.',
    },
    najdorf: {
      nom: 'Siciliana Najdorf',
      alias: 'najdorf',
      idee: 'O lance a6 antes de tudo: ele tira a casa b5 das peças brancas e prepara ...b5 e ...e5 sem concessões.',
      structure:
        'Um centro aberto, peões pretos em d6 e e6 ou e5, e um buraco permanente em d5 que as brancas miram.',
      planBlancs:
        'Be3, f3, Dd2, roque grande, depois g4 e h4. Ou o clássico Bg5, que ataca na hora.',
      planNoirs:
        '...e5 ou ...e6, ...b5, e o contra-ataque pela coluna c. A casa d5 se defende com peças, não com peões.',
      piege:
        'O Ataque Inglês chega rápido: se você deixar g4 e h4 chegarem sem fazer nada, seu rei rocado cai em dez lances.',
    },
    francaise: {
      nom: 'Defesa Francesa',
      alias: 'francesa, defesa francesa',
      idee: 'Preparar ...d5 para bater em e4 no lance seguinte, aceitando um defeito conhecido: o bispo de c8 fica preso por muito tempo.',
      structure:
        'Uma cadeia de peões e6-d5 contra e4-d4, muitas vezes travada depois de e5. As brancas têm espaço na ala do rei; as pretas, a coluna c e a base d4 para atacar.',
      planBlancs: 'e5 para fechar, depois atacar o rei: f4, Cf3, e as peças rumo a h5 e g5.',
      planNoirs:
        'Bater na base da cadeia com ...c5, e achar uma casa para o bispo de c8: b7 depois de ...b6, ou a6.',
      piege:
        'Depois de 2.d4 d5 3.Cc3 Cf6 4.e5, não deixe seu cavalo em f6 sem casa: ele acaba em d7 e o jogo preto sufoca.',
    },
    'caro-kann': {
      nom: 'Defesa Caro-Kann',
      alias: 'caro-kann, caro kann, defesa caro-kann',
      idee: 'A Francesa sem o defeito: prepara-se ...d5 com o peão c6 em vez de e6, e o bispo de c8 mantém a diagonal.',
      structure:
        'Muitas vezes um peão preto em d5 trocado por e4, uma estrutura saudável e sem fraquezas. Os finais são bons para as pretas.',
      planBlancs:
        'O Avanço é e5 e o empurrão c4; a Troca é exd5 e uma batalha por espaço. Nos dois casos, jogue rápido para as pretas não se consolidarem.',
      planNoirs:
        'Levar o bispo de c8 para f5 ou g4 antes de jogar e6, desenvolver-se com calma e mirar o final.',
      piege:
        'Depois de 2.d4 d5 3.exd5 cxd5 4.Bd3, não responda Bg4: f3 expulsa o bispo e você perde o tempo que acabou de ganhar.',
    },
    scandinave: {
      nom: 'Defesa Escandinava',
      alias: 'escandinava, defesa escandinava',
      idee: 'Trocar o peão central de imediato, ao preço de uma saída cedo da dama que se aceita. A defesa mais simples de aprender contra 1.e4.',
      structure:
        'Um peão branco em d4, nenhum peão preto no centro, e uma dama preta ativa em a5 ou d6.',
      planBlancs:
        'Cc3 para ganhar um tempo sobre a dama, depois d4, Cf3, Bc4 e o roque: desenvolver-se mais rápido é toda a vantagem.',
      planNoirs:
        'A dama em a5 ou d6, onde param de persegui-la, depois Cf6, c6, Bf5, e6 e o roque. O plano é o mesmo em toda partida.',
      piege:
        'Voltar a dama para d8 depois de 3.Cc3 dá dois tempos de graça. E se a dama vai para a5, cuidado com Bd2 seguido de Cd5.',
    },
    pirc: {
      nom: 'Defesa Pirc',
      alias: 'pirc, defesa pirc',
      idee: 'Deixar as brancas tomarem o centro inteiro, depois bater nele com ...e5 ou ...c5 quando estiver grande demais para segurar.',
      structure:
        'Um grande centro branco em e4-d4, um bispo preto em g7 na grande diagonal, e um rei preto sólido.',
      planBlancs:
        'f4 e o Ataque Austríaco, ou o tranquilo Be2 e 0-0. Segurar o centro é a única obrigação.',
      planNoirs:
        'Bg7, 0-0, depois ...c5 ou ...e5 conforme o que as brancas jogaram. O bispo de g7 precisa acabar enxergando d4.',
      piege:
        'Se você esquecer de bater no centro, as brancas jogam e5 e seu bispo de g7 fica encarando o próprio cavalo até o fim.',
    },
    alekhine: {
      nom: 'Defesa Alekhine',
      alias: 'alekhine, defesa alekhine',
      idee: 'Provocar e5 para que o peão branco faça um avanço que terá de defender, depois incomodá-lo com ...d6.',
      structure:
        'Peões brancos muito avançados, muitas vezes e5 e d4 ou até c4: muito espaço, e outros tantos pontos para segurar.',
      planBlancs:
        'Os Quatro Peões, e5, d4, c4 e f4, se você gosta de risco; senão Cf3, Be2 e uma partida tranquila de espaço.',
      planNoirs:
        '...d6 para atacar e5, trocar, e aproveitar as casas que os peões brancos deixaram para trás.',
      piege:
        'O cavalo preto é expulso três vezes seguidas no começo: conte bem as casas de recuo antes de lançá-lo.',
    },
    'gambit-dame': {
      nom: 'Gambito da Dama',
      alias: 'gambito da dama',
      idee: 'Não é um gambito de verdade: se as pretas capturam em c4, as brancas recuperam o peão quando quiserem com e3 ou Da4.',
      structure:
        'Tensão no centro entre c4 e d5. Tudo depende de quem captura primeiro, e com o quê.',
      planBlancs:
        'Cc3, Cf3, Bg5, e3: você se desenvolve, mantém a tensão, e o ataque de minoria na ala da dama vem depois.',
      planNoirs:
        'Segurar d5 com e6 ou c6, ou capturar em c4 e devolver o centro em troca de desenvolvimento.',
      piege:
        'A armadilha do Elefante: depois de Bg5 Cbd7, capturar Cxd5 perde uma peça para Cxd5 Bxd8 Bb4+. Não capture um peão “cravado” que não está cravado.',
    },
    'gambit-dame-accepte': {
      nom: 'Gambito da Dama Aceito',
      alias: 'gambito da dama aceito',
      idee: 'Devolver o centro logo para ganhar tempo e colocar as peças. As pretas não vão manter o peão, e a ideia não é essa.',
      structure:
        'Peões brancos em e3-d4 contra um peão preto em algum lugar da coluna c; as brancas têm um centro móvel, as pretas a coluna c.',
      planBlancs:
        'e3 ou e4, retomar em c4, e avançar d4-d5 na hora certa. O peão isolado que resulta é uma arma, não um defeito.',
      planNoirs: '...e6, ...c5 e ...Cc6 para atacar d4. O bispo de c8 sai antes de ficar preso.',
      piege:
        'Não tente manter o peão c4 com ...b5: as brancas jogam a4 e sua estrutura na ala da dama desmorona.',
    },
    slave: {
      nom: 'Defesa Eslava',
      alias: 'eslava, defesa eslava',
      idee: 'Defender d5 com c6 em vez de e6: o bispo de c8 mantém sua saída, e essa é toda a diferença para o Gambito da Dama comum.',
      structure:
        'Peões muito sólidos em c6 e d5. As pretas não têm fraquezas, nem jogo até sair ...dxc4 ou ...e6.',
      planBlancs: 'Cf3, Cc3, e3, depois Bd3 e 0-0; em seguida se busca e4 para abrir o centro.',
      planNoirs:
        '...dxc4 seguido de ...Bf5 ou ...b5, ou o plano lento ...e6, ...Cbd7 e ...dxc4 mais tarde.',
      piege:
        'A armadilha da Troca: depois de 3…c6 4.cxd5 cxd5 a posição é rigorosamente simétrica e não dá nada às brancas. Só faça essa troca se quiser o empate.',
    },
    londres: {
      nom: 'Sistema Londres',
      alias: 'sistema londres, londres',
      idee: 'Tirar o bispo antes de jogar e3, para não prendê-lo. Um sistema: os mesmos seis lances, joguem o que jogarem as pretas.',
      structure:
        'Peões brancos em d4 e e3, um peão preto em d5, um centro fechado. A partida se joga na casa e5 e na ala do rei.',
      planBlancs:
        'e3, Bd3, Cbd2, c3, depois Ce5 e um ataque lento ao rei preto. Nada para decorar, tudo para entender.',
      planNoirs:
        'Disputar e5 com ...Cbd7 e ...c5, ou trocar o bispo de f4 com ...Bd6. Sem esse bispo, o sistema perde a força.',
      piege:
        'Não jogue Bd3 antes de o bispo de c8 ter saído: as pretas respondem Bf5 e trocam seu melhor atacante.',
    },
    'nimzo-indienne': {
      nom: 'Defesa Nimzo-Índia',
      alias: 'nimzo-índia, nimzoíndia, defesa nimzo-índia, nimzo',
      idee: 'Cravar o cavalo em c3 para impedir e4. As pretas trocam um bispo por um cavalo e ganham o controle das casas claras.',
      structure:
        'Muitas vezes peões brancos dobrados na coluna c depois de ...Bxc3: uma fraqueza contra o par de bispos. A partida toda nasce dessa troca.',
      planBlancs:
        'a3 para forçar a troca, ou Dc2 para evitá-la. Depois e4 a qualquer custo, e o par de bispos em posição aberta.',
      planNoirs:
        'Impedir e4 o máximo possível, fixar os peões dobrados na coluna c e jogar ...c5, ...d6, ...Cc6.',
      piege:
        'Não entregue o bispo em b4 de graça: se ele sai sem ter provocado a3 nem dobrado os peões, as pretas perderam o par por nada.',
    },
    'est-indienne': {
      nom: 'Defesa Índia do Rei',
      alias: 'índia do rei, defesa índia do rei',
      idee: 'Deixar as brancas tomarem o centro inteiro, rocar atrás do bispo de g7, depois explodir tudo com ...e5.',
      structure:
        'Um grande centro branco, uma cadeia de peões, e uma batalha de alas: as brancas na da dama, as pretas na do rei.',
      planBlancs:
        'e4, Be2, 0-0, depois d5 e o avanço c5 na ala da dama. Segure o centro e não se preocupe cedo demais com o ataque preto.',
      planNoirs:
        '...e5, depois ...f5, ...g4 e os peões contra o rei branco. A abertura mais afiada que existe contra 1.d4.',
      piege:
        'Se o centro se fecha com d5 e você não jogou ...f5, seu ataque está sem munição: a corrida está perdida antes de começar.',
    },
    grunfeld: {
      nom: 'Defesa Grünfeld',
      alias: 'grünfeld, grunfeld, defesa grünfeld',
      idee: 'Bater no centro antes mesmo de rocar. As pretas cedem o centro para atacá-lo com peças: a abertura hipermoderna por excelência.',
      structure:
        'Um grande centro de peões brancos em c3-d4-e4 contra um bispo em g7 e o peão ...c5. Tudo gira em torno da solidez desse centro.',
      planBlancs: 'Construir e4-d4-c3 e avançar: se o centro aguenta, esmaga. Be3, Cf3, Be2, 0-0.',
      planNoirs:
        '...Bg7, ...c5, ...Cc6 e pressão em d4. O bispo de g7 é a peça em torno da qual gira a partida toda.',
      piege:
        'Não capture o peão d4 com a dama cedo demais: as brancas ganham dois tempos e seu rei ainda não rocou.',
    },
    catalane: {
      nom: 'Abertura Catalã',
      alias: 'catalã, abertura catalã',
      idee: 'Um bispo em g2 olhando para d5 de ponta a ponta do tabuleiro. Pressão lenta, sem risco, e muito difícil de enfrentar sem um plano.',
      structure:
        'Um peão branco em d4, um peão preto em d5 muitas vezes trocado em c4, e uma grande diagonal branca aberta.',
      planBlancs:
        'Bg2, 0-0, Dc2 ou Da4 para recuperar c4, depois e4 ou pressão na coluna c e contra d5.',
      planNoirs:
        'Segurar c4 com ...b5 e ...Bb7, ou devolver o peão e jogar ...c5 para abrir a diagonal do próprio bispo.',
      piege:
        'Devolver o peão c4 sem conseguir ...c5 em troca deixa as pretas sem nenhum jogo por vinte lances.',
    },
    hollandaise: {
      nom: 'Defesa Holandesa',
      alias: 'holandesa, defesa holandesa',
      idee: 'Jogar por ...e5 desde o primeiro lance e conseguir um ataque na ala do rei. O preço é conhecido: a casa e6 e a diagonal até o rei ficam enfraquecidas.',
      structure:
        'Peões pretos em f5 e e6 ou g6, um centro fechado, e uma coluna f que serve aos dois lados.',
      planBlancs:
        'g3 e Bg2 para explorar as casas claras, ou o Gambito Staunton e4 para abrir na hora.',
      planNoirs:
        '...Cf6, ...e6, ...Be7, 0-0, depois ...De8 e ...e5. O avanço e5 é a razão de ser da abertura.',
      piege:
        'Cuidado com Dh5+ e o bispo em g5 nos primeiros lances: o buraco em e6 e a diagonal h5-e8 são o defeito do primeiro lance.',
    },
    anglaise: {
      nom: 'Abertura Inglesa',
      alias: 'inglesa, abertura inglesa',
      idee: 'Uma Siciliana invertida, com um tempo a mais. Controla-se d5 sem comprometer um único peão central.',
      structure:
        'Muito variável: ela transpõe para quase tudo. É a sua força, e o motivo de ser jogada por sistema mais do que por teoria.',
      planBlancs:
        'Cc3, g3, Bg2, Cf3, 0-0, depois o avanço d4 ou b4 conforme o que as pretas construíram.',
      planNoirs:
        '...e5 pela simetria, ...Cf6 e ...e6 para transpor para o Gambito da Dama, ou ...c5 para uma batalha na ala da dama.',
      piege:
        'Não jogue d4 cedo demais: transpor para o Gambito da Dama anula o sentido da abertura e leva você à teoria que a Inglesa evitava.',
    },
    reti: {
      nom: 'Abertura Réti',
      alias: 'réti, reti, abertura réti',
      idee: 'Atacar o peão d5 de longe, sem pôr um único peão no centro. O centro se toma com peças, não com peões.',
      structure:
        'Nenhum peão branco no centro no começo, um bispo em g2, e uma pressão duradoura em d5 e c6.',
      planBlancs:
        'g3, Bg2, 0-0, b3 e Bb2: dois bispos nas grandes diagonais, depois d4 ou e4 quando a posição estiver madura.',
      planNoirs:
        'Segurar d5 com ...c6 e ...e6, ou capturar em c4 e jogar ...Bf5 para tirar o bispo antes de fechar.',
      piege:
        'Capturar em c4 e tentar manter o peão custa a ala da dama: as brancas jogam a4 e a estrutura preta se desfaz.',
    },
  },

  lecons: {
    bases: {
      title: 'O básico',
      description:
        'O tabuleiro, as seis peças, as três regras especiais. Em uma hora você vai jogar uma partida inteira sem nunca se perguntar se um lance é permitido.',
      echiquier: {
        title: 'O tabuleiro e suas casas',
        summary: 'Sessenta e quatro casas, e um nome para cada uma. É a língua do jogo.',
        e1: {
          say: 'Este é um tabuleiro de xadrez. Sessenta e quatro casas, oito colunas e oito fileiras. Uma regra antes de tudo: a casa de baixo à direita deve ser sempre clara.',
        },
        e2: {
          say: 'As colunas têm letras, de a até h, começando pela esquerda. As fileiras têm números, de 1 a 8, começando de baixo.',
        },
        e3: {
          say: 'Assim, cada casa tem um nome: a letra da coluna e depois o número da fileira. Esta é e4, no coração do tabuleiro.',
        },
        e4: {
          say: 'Estas quatro casas centrais — d4, d5, e4, e5 — são as mais importantes do tabuleiro. Uma peça no centro controla muito mais casas do que uma peça num canto. Lembre-se: é a primeira regra da estratégia.',
        },
        e5: {
          say: 'Esta é a posição inicial. As brancas embaixo, as pretas em cima. Um truque para nunca errar: a dama fica na casa da sua cor. Dama branca em casa clara, dama preta em casa escura.',
        },
      },
      tour: {
        title: 'A torre',
        summary: 'Anda em linha reta, tão longe quanto quiser. A mais simples, e temível.',
        e1: {
          say: 'A torre anda em linha reta: pela coluna ou pela fileira. Tão longe quanto quiser, enquanto o caminho estiver livre.',
        },
        e2: {
          say: 'Sua vez. Leve a torre ao topo da coluna, em d8.',
          instruction: 'Jogue a torre em d8',
          hint: 'Pegue a torre e deslize para cima, até d8.',
        },
        e3: {
          say: 'A torre nunca pula uma peça. Aqui, o peão preto em g4 fecha o caminho: ela pode ir até g4 para capturá-lo, mas não além.',
        },
        e4: {
          say: 'Capture esse peão. Para tomar uma peça, basta colocar a sua no lugar dela.',
          instruction: 'Capture o peão em g4',
          hint: 'Deslize a torre de d4 até g4, sobre o peão.',
        },
        e5: {
          say: 'Isso. A torre vale cinco peões: é uma peça pesada, preciosa. Fica muito forte quando as colunas se abrem, no final.',
        },
      },
      fou: {
        title: 'O bispo',
        summary: 'Corre pelas diagonais, e passa a vida toda em casas de uma só cor.',
        e1: {
          say: 'O bispo anda pelas diagonais, tão longe quanto quiser. Ele também não pula nada.',
        },
        e2: {
          say: 'Olhe bem: este bispo está numa casa escura, e todas as casas que ele alcança são escuras. Um bispo nunca muda de cor de casa. Nem uma vez na partida inteira.',
        },
        e3: {
          say: 'Por isso se fala em par de bispos: com os dois você cobre todas as casas do tabuleiro. Com um só, metade escapa para sempre.',
        },
        e4: {
          say: 'Sua vez. Capture o peão preto em f6.',
          instruction: 'Capture o peão em f6',
          hint: 'Siga a diagonal para cima e à direita: d4, e5, f6.',
        },
        e5: {
          say: 'O bispo vale cerca de três peões, como o cavalo. Numa posição aberta, com poucos peões no centro, costuma ser o mais forte dos dois.',
        },
      },
      dame: {
        title: 'A dama',
        summary: 'Torre e bispo em uma só peça. A mais poderosa, e por isso a mais frágil.',
        e1: {
          say: 'A dama junta a torre e o bispo: linhas retas e diagonais, tão longe quanto quiser. Do centro ela controla vinte e sete casas.',
        },
        e2: {
          say: 'Ela vale nove peões. É enorme, e é justamente esse o problema: qualquer peça inimiga pode tomá-la, e a partida está perdida na hora. De uma dama é preciso cuidar.',
        },
        e3: {
          say: 'Aquela torre preta em d8 não é defendida por ninguém, e está na coluna da sua dama. Tome.',
          instruction: 'Capture a torre em d8',
          hint: 'A dama sobe reto pela coluna d.',
        },
        e4: {
          say: 'Um erro muito comum no começo: sair com a dama nos primeiros lances. Aí ela é perseguida por peças inimigas de menor valor, e você perde tempo para salvá-la. Saia com ela mais tarde.',
        },
      },
      cavalier: {
        title: 'O cavalo',
        summary: 'O único que pula. Confunde no começo, e é temível depois de domado.',
        e1: {
          say: 'O cavalo anda em L: duas casas numa direção, depois uma em ângulo reto. De d4 ele alcança oito casas.',
        },
        e2: {
          say: 'O truque para nunca errar: o cavalo sempre muda de cor de casa. De uma escura vai para uma clara, e vice-versa. Sempre.',
        },
        e3: {
          say: 'E, acima de tudo: é a única peça que pula por cima das outras. Aqui o cavalo está completamente cercado, e mesmo assim consegue sair. Olhe.',
        },
        e4: {
          say: 'Sua vez. Tire-o desse muro: jogue o cavalo em c6, por cima dos peões.',
          instruction: 'Jogue o cavalo em c6',
          hint: 'Duas casas para cima, uma para a esquerda. O cavalo passa por cima de tudo.',
        },
        e5: {
          say: 'O cavalo vale três peões. É excelente em posições fechadas, cheias de peões, onde bispos e torres sufocam.',
        },
      },
      pion: {
        title: 'O peão',
        summary: 'Anda para a frente mas captura na diagonal. E nunca volta.',
        e1: {
          say: 'O peão é a peça mais estranha. Anda uma casa, para a frente, e nunca para trás. Um peão que avançou não volta.',
        },
        e2: {
          say: 'Uma exceção: da casa inicial ele pode avançar duas casas de uma vez. Só uma vez, no primeiro lance dele.',
        },
        e3: {
          say: 'Avance o peão duas casas, até d4.',
          instruction: 'Jogue o peão em d4',
          hint: 'Pegue o peão e coloque duas casas acima.',
        },
        e4: {
          say: 'É isto que confunde todo mundo no começo: o peão anda para a frente, mas captura **na diagonal**. Estes dois peões pretos estão ao alcance dele.',
        },
        e5: {
          say: 'Olhe: o peão branco em d2 pode capturar em c3 ou em e3, mas não pode capturar uma peça bem à sua frente em d3. Essa peça simplesmente o bloquearia.',
        },
        e6: {
          say: 'Capture um dos dois peões.',
          instruction: 'Capture um peão na diagonal',
          hint: 'O peão toma na diagonal, uma casa só.',
        },
        e7: {
          say: 'O peão vale um. É a unidade de medida do jogo inteiro. Mas um peão que chega ao outro lado do tabuleiro vira dama: voltaremos a isso daqui a duas lições.',
        },
      },
      roi: {
        title: 'O rei',
        summary: 'Anda uma casa só, mas a partida inteira gira em torno dele.',
        e1: {
          say: 'O rei anda uma casa só, mas em todas as direções. Oito casas possíveis a partir do centro.',
        },
        e2: {
          say: 'O rei nunca é capturado. Quando é atacado, dizemos que está em xeque, e é preciso resolver. Três maneiras: mover o rei, capturar o atacante ou colocar uma peça no meio.',
        },
        e3: {
          say: 'Se nenhuma dessas três respostas existe, é xeque-mate: a partida acabou. Esse é o único objetivo do jogo.',
        },
        e4: {
          say: 'Uma última regra: dois reis nunca podem se tocar. Deve haver sempre pelo menos uma casa entre eles, senão um colocaria o outro em xeque.',
        },
      },
      roque: {
        title: 'O roque',
        summary: 'Duas peças que se movem num só lance: o único assim em todo o jogo.',
        e1: {
          say: 'O roque põe o rei em segurança. É o único lance em que duas peças se movem ao mesmo tempo: o rei e uma torre.',
        },
        e2: {
          say: 'Roque pequeno: o rei dá dois passos em direção à torre, e a torre pula por cima dele e para bem ao lado. Olhe.',
        },
        e3: {
          say: 'Faça o roque pequeno. Pegue o rei e leve até g1: a torre vai atrás sozinha.',
          instruction: 'Faça o roque pequeno',
          hint: 'Pegue o rei em e1 e coloque em g1.',
        },
        e4: {
          say: 'Perfeito. Agora seu rei está atrás de três peões intactos, e sua torre saiu do canto. Dois problemas resolvidos num lance.',
        },
        e5: {
          say: 'Quatro condições para rocar. O rei nunca se moveu. A torre em questão nunca se moveu. As casas entre eles estão vazias. E o rei não está em xeque, não passa por uma casa atacada e não chega a uma casa atacada.',
        },
        e6: {
          say: 'Existe também o roque grande: o rei vai para c1, a torre de a1 vem para d1. Deixa o rei um pouco menos protegido, mas ativa a torre mais cedo.',
        },
      },
      'regles-speciales': {
        title: 'En passant e promoção',
        summary: 'As duas regras que ninguém descobre sozinho.',
        e1: {
          say: 'A captura en passant. O peão preto acabou de avançar duas casas de uma vez, passando ao lado do seu peão. A regra diz que você pode capturá-lo como se tivesse avançado só uma.',
        },
        e2: {
          say: 'Então seu peão em e5 captura em d6, e o peão preto some de d5. Experimente.',
          instruction: 'Capture en passant: jogue o peão em d6',
          hint: 'Coloque seu peão de e5 em d6, logo atrás do peão preto.',
        },
        e3: {
          say: 'Atenção: essa captura só é possível **imediatamente**. Se você jogar outra coisa, a chance se perde para sempre.',
        },
        e4: {
          say: 'Agora, a promoção. Um peão que chega à última fileira vira outra peça. Você escolhe: dama, torre, bispo ou cavalo.',
        },
        e5: {
          say: 'Avance o peão até d8 e pegue uma dama: é a escolha em mais de noventa e nove por cento dos casos.',
          instruction: 'Promova o peão a dama',
          hint: 'Avance o peão uma casa e depois escolha a dama no menu.',
        },
        e6: {
          say: 'Um peão que vale um vira uma peça que vale nove. Por isso cada peão importa muito no final: é uma futura dama.',
        },
      },
      'echec-mat-pat': {
        title: 'Xeque, mate e afogamento',
        summary: 'Como se vence, e como se perde a vitória por um triz.',
        e1: {
          say: 'Uma torre na coluna do rei inimigo: isso é um xeque. O rei preto está atacado e precisa reagir.',
        },
        e2: {
          say: 'Com duas torres você pode forçar o mate. Esta é a técnica da escada: a de h7 já corta a sétima fileira, só falta dar xeque na última.',
        },
        e3: {
          say: 'Jogue a torre em a8: ela dá xeque na última fileira, e a outra torre impede o rei de descer.',
          instruction: 'Jogue a torre em a8',
          hint: 'A torre de a1 vai ao topo da coluna.',
        },
        e4: {
          say: 'Xeque-mate. O rei preto está atacado, não pode fugir para a sétima fileira porque a outra torre a controla, e não tem nada para capturar nem para interpor. Fim de jogo.',
        },
        e5: {
          say: 'Agora a armadilha que irrita todo mundo no começo: o afogamento. Aqui é a vez das pretas. O rei delas **não** está em xeque. Mas todas as casas em volta estão controladas, e elas não têm outra peça.',
        },
        e6: {
          say: 'Nenhum lance legal e nenhum xeque: é afogamento, e a partida empata. As brancas tinham uma dama inteira a mais e não ganharam nada. Lembre-se bem: quando não sobra quase nada do outro lado, deixe sempre uma casa livre.',
        },
      },
      valeurs: {
        title: 'Quanto vale cada peça',
        summary: 'Uma escala simples que vai dizer, a cada troca, se você sai ganhando.',
        e1: {
          say: 'A escala universal. O peão vale um. O cavalo e o bispo valem três. A torre vale cinco. A dama vale nove. O rei não tem valor: está acima de tudo e nunca é trocado.',
        },
        e2: {
          say: 'Para que serve? Para decidir em um segundo se uma troca é boa. Dar um cavalo por uma torre é três contra cinco: excelente. Isso se chama ganhar a qualidade.',
        },
        e3: {
          say: 'Mas esses números são só um ponto de partida. Um cavalo bem colocado no centro vale mais do que uma torre presa num canto. E se você pode dar mate, o material deixa de contar.',
        },
        e4: {
          say: 'Um exemplo: as brancas acabaram de entregar um bispo, três pontos, por um único peão. À primeira vista é absurdo. Mas o rei preto é arrancado do abrigo, e o ataque que vem depois vale muito mais do que três pontos.',
        },
        e5: {
          say: 'Essa é toda a beleza do jogo: o material é uma bússola, não uma lei. Você vai aprender quando segui-la e quando traí-la.',
        },
      },
    },
    mats: {
      title: 'Saber dar mate',
      description:
        'Ganhar uma dama não adianta nada se você não sabe concluir. As cinco técnicas que encerram uma partida, do mate do corredor aos dois bispos.',
      'mat-couloir': {
        title: 'O mate do corredor',
        summary: 'O mate mais frequente de todos. E aquele em que é mais fácil cair.',
        e1: {
          say: 'Olhe o rei preto. Ele rocou, está bem abrigado… só que os próprios peões fecham todas as saídas. Está preso na sua última fileira.',
        },
        e2: {
          say: 'Uma torre que chega a essa fileira dá mate na hora. Vá em frente.',
          instruction: 'Encontre o mate em um',
          hint: 'A torre vai ao topo da coluna.',
        },
        e3: {
          say: 'Xeque-mate. O rei não pode subir, já está no topo, e não pode descer, seus peões ocupam as casas. Isso se chama mate do corredor.',
        },
        e4: {
          say: 'O remédio custa um lance: avançar um peão para abrir uma casa de fuga. Aqui as pretas jogaram h6, e agora o rei pode escapar por h7.',
        },
        e5: {
          say: 'Faça disso um hábito assim que suas torres saírem da última fileira: dê ar ao seu rei. Isso vai salvar partidas que você já tinha ganho.',
        },
      },
      'mat-escalier': {
        title: 'O mate da escada',
        summary: 'Duas torres, nenhum cálculo: a técnica se repete até o mate.',
        e1: {
          say: 'Duas torres bastam para dar mate a um rei sozinho, sem nem precisar da ajuda do seu. O princípio: uma torre empurra o rei, a outra impede que ele volte.',
        },
        e2: {
          say: 'Comece dando xeque com a torre de a2, na sétima fileira. O rei preto vai ter que subir.',
          instruction: 'Jogue a torre em a7',
          hint: 'A torre de a2 sobe até a7.',
        },
        e3: {
          say: 'O rei preto só pode subir para a oitava fileira. A torre em a7 agora o proíbe de descer de volta.',
        },
        e4: {
          say: 'Agora a outra torre vem dar xeque na oitava fileira. É mate.',
          instruction: 'Jogue a torre em b8',
          hint: 'A torre de b1 vai até o topo.',
        },
        e5: {
          say: 'Essa é a escada: as torres sobem um degrau de cada vez, em turnos, o rei recua e acaba encurralado. Nenhum cálculo, só o método. Quando o rei chega perto de uma torre, você a manda para a outra ponta da fileira.',
        },
      },
      'mat-tour-roi': {
        title: 'Mate com rei e torre',
        summary: 'O final mais frequente. Uma torre nunca dá mate sozinha: tudo depende do rei.',
        e1: {
          say: 'Rei e torre contra rei sozinho. Uma torre nunca dá mate por conta própria: tente quanto quiser, sempre vai faltar uma casa. Quem faz o trabalho é o seu rei, a torre só dá o golpe final.',
        },
        e2: {
          say: 'O método tem três etapas. A torre corta uma fileira para impedir o rei preto de descer de volta. Seu rei sobe até ela. E quando os dois reis ficam frente a frente, a torre dá mate.',
        },
        e3: {
          say: 'Esta é a posição que você precisa reconhecer, e a única que precisa guardar. Os dois reis estão frente a frente, com uma casa entre eles. Seu rei sozinho proíbe as três casas à frente dele: d7, e7 e f7. Ao rei preto só restam d8 e f8, na própria fileira.',
        },
        e4: {
          say: 'E uma torre toma uma fileira inteira num lance. Vá em frente.',
          instruction: 'Encontre o mate em um',
          hint: 'A torre vai ao topo da coluna, o mais longe possível do rei preto.',
        },
        e5: {
          say: 'Xeque-mate. A torre controla d8, e8 e f8; seu rei controla d7, e7 e f7. Seis casas entre os dois, e não é preciso nem uma a mais.',
        },
        e6: {
          say: 'O primeiro erro, e de longe o mais comum: dar xeque cedo demais. Aqui os reis não estão frente a frente, estão desencontrados. A torre em h8 daria xeque, sim, mas o rei preto fugiria para c7 e seria preciso refazer tudo.',
        },
        e7: {
          say: 'Então não dê esse xeque. Primeiro coloque seu rei no lugar, depois dê mate. Neste final, um xeque que não é mate não consegue nada: só devolve a liberdade ao rei inimigo.',
        },
        e8: {
          say: 'O segundo erro, e custa a partida inteira: colocar a torre bem ao lado do rei. Olhe. O rei preto não está em xeque e não tem nenhum lance. É afogamento. Empate, com uma torre inteira a mais.',
        },
        e9: {
          say: 'Daí a regra: a torre dá mate do outro lado do tabuleiro, nunca ao lado do rei. De longe ela é intocável e controla a fileira toda. De perto, é comida ou empata.',
        },
      },
      'mat-dame-roi': {
        title: 'Mate com a dama',
        summary:
          'O final mais frequente depois de uma promoção. Precisa ser dominado por completo.',
        e1: {
          say: 'Rei e dama contra rei sozinho. O método: com a dama você encolhe a jaula em volta do rei inimigo, depois aproxima seu próprio rei para dar o golpe final.',
        },
        e2: {
          say: 'Um truque para achar a casa, e o nome engana: **o salto do cavalo**. Não há cavalo nenhum aqui; estamos falando da **forma do movimento**, o L. As oito casas marcadas estão a um salto de cavalo do rei preto. Uma dama em uma delas tira quase tudo dele, sem nunca prendê-lo por completo: é isso que evita o afogamento.',
        },
        e3: {
          say: 'Dessas oito casas, sua dama em d1 alcança só quatro: d3, f3, g4 e d7. Escolha **d3**, duas casas bem à frente dela.',
          instruction: 'Jogue a dama em d3',
          hint: 'A dama sobe duas casas na coluna: de d1 a d3.',
        },
        e4: {
          say: 'Veja o resultado: o rei preto tinha oito casas, agora só tem três: e6, f6 e f4. E não está em xeque, mas também não é afogamento. Você repete a operação cada vez que ele se move, e a jaula se fecha sozinha.',
        },
        e5: {
          say: 'Cuidado com a armadilha: aqui a dama em f2 está colada ao rei preto, mas é a vez das pretas e elas não têm nenhum lance. Afogamento. Empate. Uma dama inteira a mais, e nenhuma vitória.',
        },
        e6: {
          say: 'A regra de ouro: nunca coloque sua dama ao lado do rei inimigo se o seu próprio rei não a defende. Aproxime-o primeiro, dê mate depois.',
        },
      },
      'mat-deux-fous': {
        title: 'Mate com os dois bispos',
        summary:
          'Dois bispos lado a lado formam um muro que nenhum rei atravessa. Mas é preciso enxergá-lo.',
        e1: {
          say: 'Dois bispos dão mate a um rei sozinho, e são a única dupla de peças menores que consegue isso sempre. O princípio: cada um vê uma só cor de casas, mas juntos veem tudo.',
        },
        e2: {
          say: 'O mate só acontece num canto ou bem na borda. Aqui o rei preto já está em h8, e seu rei em g6 proíbe g7 e h7. Resta uma casa: g8.',
        },
        e3: {
          say: 'E essa casa já é vigiada pelo seu bispo em c4, lá da outra ponta da diagonal. Então o rei preto está preso sem estar em xeque. Só falta o xeque.',
        },
        e4: {
          say: 'Ao seu segundo bispo, o das casas escuras, basta entrar na grande diagonal para tocar h8.',
          instruction: 'Jogue o bispo em c3',
          hint: 'O bispo de d2 anda uma casa na diagonal, até c3.',
        },
        e5: {
          say: 'Xeque-mate. Aí está o muro: um bispo dá o xeque por uma diagonal, o outro cobre a casa de fuga na diagonal vizinha, e seu rei controla as duas casas que restam. As três peças são indispensáveis.',
        },
        e6: {
          say: 'A técnica em uma frase: coloque seus dois bispos lado a lado, eles formam uma barreira que o rei não atravessa, e depois avance a barreira até uma borda com seu rei atrás. Nunca separe os bispos: esse é todo o segredo.',
        },
      },
      'mat-etouffe': {
        title: 'O mate sufocado',
        summary: 'Um cavalo dá mate a um rei preso pelas próprias peças. O mais bonito do jogo.',
        e1: {
          say: 'Olhe o rei preto. Ele rocou, está seguro, e está preso: pela própria torre em g8 e pelos próprios peões em g7 e h7. Não tem uma única casa livre.',
        },
        e2: {
          say: 'Contra um rei assim, o cavalo é a única peça que conta. Uma torre ou uma dama podem ser capturadas, ou bloqueadas por uma peça no meio. Um cavalo não: ele pula, e seu xeque nunca pode ser bloqueado.',
        },
        e3: {
          say: 'O cavalo pula para f7. De lá ele toca h8, e nada pode capturá-lo nem entrar no meio.',
          instruction: 'Jogue o cavalo em f7',
          hint: 'O cavalo de g5 faz um L até f7.',
        },
        e4: {
          say: 'Xeque-mate com um cavalo e mais nada. Isso se chama mate sufocado: o rei morre sufocado pelos próprios defensores.',
        },
        e5: {
          say: 'Agora a versão famosa, à qual falta uma coisa. Os peões ainda prendem o rei, mas a torre está em f8: a casa g8 está livre. O cavalo em f7 seria só um xeque.',
        },
        e6: {
          say: 'Então é preciso bloquear g8, e a única peça que pode ir lá é a sua dama. Vamos sacrificá-la ali.',
        },
        e7: {
          say: 'A dama vai para g8 e se deixa tomar. Não é de graça: seu cavalo em h6 vigia g8, então o rei não pode comê-la. Só a torre pode.',
          instruction: 'Jogue a dama em g8',
          hint: 'A dama de b3 percorre a diagonal até g8.',
        },
        e8: {
          say: 'A torre teve que tomar: era o único lance legal. E, ao tomar, foi parar exatamente na casa por onde o rei poderia escapar.',
        },
        e9: {
          say: 'As próprias pretas fecharam a jaula. Conclua.',
          instruction: 'Encontre o mate',
          hint: 'O cavalo de h6 pula para f7.',
        },
        e10: {
          say: 'Uma dama por um mate. Chama-se legado de Philidor, e é a combinação mais antiga registrada no jogo. O reflexo a guardar: assim que um rei inimigo rocou e não tem casa de fuga, procure um cavalo.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Os mates de abertura',
      description:
        'Os mates que caem nos dez primeiros lances. Cada um com suas variantes: a linha que dá mate, as respostas que a refutam e o preço que você paga quando tentou à toa.',
      'mat-imbecile': {
        title: 'O mate do louco',
        summary: 'Dois lances. O mate mais rápido que existe, e o que você precisa saber evitar.',
        opening: 'Abertura Barnes',
        risk: 'Nada',
        theme: 'A diagonal e1-h4',
        caution:
          'Ninguém vai dar isso de presente: são precisos dois lances absurdos seguidos. Esta lição serve para nunca sofrer esse mate, não para tentá-lo.',
        e1: {
          say: 'O mate mais rápido do jogo leva dois lances. Você provavelmente nunca vai aplicá-lo, porque o outro lado precisa colaborar, mas ele ensina a diagonal mais perigosa do tabuleiro.',
        },
        e2: {
          say: 'As brancas avançaram o peão f. Veja o que isso acabou de abrir: uma diagonal que começa em h4 e vai direto ao rei delas, passando por g3 e f2.',
        },
        e3: {
          say: 'Você está com as pretas. Responda e5, um lance perfeitamente normal: ocupa o centro e libera sua dama nessa mesma diagonal.',
          instruction: 'Jogue o peão em e5',
          hint: 'O peão de e7 avança duas casas.',
        },
        e4: {
          say: 'E as brancas avançam o peão g. É o segundo lance fatal: ninguém mais defende g3, f2 está vazia, e a diagonal está escancarada de h4 até o rei branco.',
        },
        e5: {
          say: 'Sua vez. Sua dama só precisa descer a diagonal.',
          instruction: 'Encontre o mate',
          hint: 'A dama de d8 desce a diagonal: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Xeque-mate em dois lances. O rei branco está atacado e não pode fazer nada: f2 é a única casa livre em volta dele, e sua dama a controla. Nada pode se interpor em g3 ou f2, e nada alcança sua dama.',
        },
        e7: {
          say: 'As variantes não mudam nada. f3 e depois g4, f4 e depois g4, ou g4 e depois f3: o mate é o mesmo. O que importa não é a ordem dos lances, é o resultado: os peões f e g avançados, e ninguém mais na diagonal do rei.',
        },
        e8: {
          say: 'Agora vire o tabuleiro, porque é aí que a lição compensa. Você está com as brancas, e as pretas acabaram de jogar f6 e depois g5. Cometeram exatamente o mesmo erro, um lance depois.',
        },
        e9: {
          say: 'Castigue o erro.',
          instruction: 'Encontre o mate',
          hint: 'A dama de d1 desce a diagonal até h5.',
        },
        e10: {
          say: 'Essa é a verdadeira lição, e cabe em uma frase: nunca avance juntos os peões f e g antes de rocar. São eles que guardam seu rei, e guardam em dupla ou não guardam nada.',
        },
      },
      'mat-berger': {
        title: 'O mate do pastor',
        summary:
          'Quatro lances e acabou a partida. Conhecê-lo serve principalmente para nunca cair nele.',
        opening: 'Ataque Parham',
        risk: 'Sua dama sai cedo demais',
        theme: 'Mate em f7',
        caution:
          'Sair com a dama no segundo lance é um erro de princípio. Contra quem conhece a defesa, você perde tempos recuando a dama e joga uma posição pior.',
        e1: {
          say: 'Bem no começo da partida, uma casa é mais fraca que todas as outras: f7. Veja quem a defende. Ninguém, a não ser o próprio rei.',
        },
        e2: {
          say: 'O bispo sai para c4. De lá ele olha para f7 pela diagonal, de um lado ao outro do tabuleiro.',
          instruction: 'Jogue o bispo em c4',
          hint: 'O bispo de f1 sai pela diagonal: e2, d3, c4.',
        },
        e3: {
          say: 'As pretas desenvolveram um cavalo, mas ele não defende f7. Agora leve sua dama para h5: ela também aponta para f7. Dois atacantes contra um único defensor.',
          instruction: 'Jogue a dama em h5',
          hint: 'A dama de d1 desce a diagonal até h5.',
        },
        e4: {
          say: 'As pretas tiram o segundo cavalo. O lance parece natural, desenvolve uma peça e ataca sua dama, e perde a partida no lance seguinte.',
        },
        e5: {
          say: 'Sua vez. A dama captura em f7, e o bispo a defende.',
          instruction: 'Encontre o mate',
          hint: 'A dama de h5 desce para comer o peão de f7.',
        },
        e6: {
          say: 'Xeque-mate. O rei não pode capturar a dama, o bispo de c4 a protege. Também não pode fugir: a dama lhe proíbe e7 e d7, e as próprias peças dele ocupam d8 e f8.',
        },
        e7: {
          say: 'Primeira variante, e é a defesa principal. Em vez do cavalo, as pretas avançam o peão para g6. Ele expulsa a dama e fecha a diagonal dela em um só lance. Não há mais mate.',
        },
        e8: {
          say: 'Uma segunda defesa, igualmente boa: a dama preta em e7. Ela defende f7 pela segunda vez, e dois atacantes contra dois defensores não conseguem nada.',
        },
        e9: {
          say: 'Uma terceira variante, e esta castiga. Se as pretas saíram logo com o cavalo para f6, de jeito nenhum jogue a dama em h5: esse cavalo controla h5 e simplesmente a comeria.',
        },
        e10: {
          say: 'E isto é o que espera você quando a defesa aparece. Sua dama teve que recuar para f3, perdeu dois lances, as pretas desenvolveram dois cavalos e jogaram g6. Você está três tempos atrás, com uma dama que atrapalha o seu próprio cavalo.',
        },
        e11: {
          say: 'Então guarde os dois lados. Se uma dama aponta para a sua casa f7, responda g6 ou defenda com a dama em e7. E não conte com esse mate: assim que o outro lado o conhece, tudo o que você fez foi sair cedo demais com a dama, e vai passar a partida fugindo com ela.',
        },
      },
      'mat-shilling': {
        title: 'A armadilha do xelim',
        summary:
          'As pretas oferecem um peão. Quem o captura leva mate em sete lances, por culpa das próprias peças.',
        opening: 'Abertura Italiana',
        risk: 'Um peão',
        theme: 'Mate sufocado',
        caution:
          'O lance Cd4 é objetivamente duvidoso. Se as brancas jogam Cxd4 em vez de capturar em e5, você fica com um peão a menos por nada.',
        e1: {
          say: 'A Italiana, a mais jogada de todas. Você está com as pretas. Esta armadilha era vendida por um xelim nos cafés de xadrez de Londres: você apostava essa moeda na partida, e ganhava.',
        },
        e2: {
          say: 'Jogue seu cavalo em d4. Ele parece perdido no meio do nada, e essa é toda a isca: ataca o cavalo de f3 e deixa seu peão de e5 sem defesa.',
          instruction: 'Jogue o cavalo em d4',
          hint: 'O cavalo de c6 faz um L até d4.',
        },
        e3: {
          say: 'E as brancas capturam o peão. É o lance natural: o peão é de graça, e o cavalo delas já estava atacado. É também o lance que perde.',
        },
        e4: {
          say: 'Sua dama sai para g5. Ela ataca ao mesmo tempo o cavalo de e5 e o peão de g2, e as brancas não conseguem defender os dois.',
          instruction: 'Jogue a dama em g5',
          hint: 'A dama de d8 desce a diagonal: e7, f6, g5.',
        },
        e5: {
          say: 'As brancas procuram complicações: o cavalo delas captura em f7 e ataca sua dama e sua torre em um só lance. Não salve nenhuma das duas.',
        },
        e6: {
          say: 'Capture o peão de g2 com sua dama. Agora ela ameaça a torre de h1 e se instalou no campo branco.',
          instruction: 'Capture o peão em g2',
          hint: 'A dama de g5 desce toda a coluna até g2.',
        },
        e7: {
          say: 'As brancas colocam a torre em f1, onde o rei a defende. Olhe bem a casa que elas acabaram de ocupar: f1. O rei delas precisava dessa casa.',
        },
        e8: {
          say: 'Retome o peão de e4 com xeque. Sua dama cai na coluna do rei branco.',
          instruction: 'Capture o peão em e4',
          hint: 'A dama de g2 captura pela diagonal: f3, e4.',
        },
        e9: {
          say: 'As brancas interpõem o bispo em e2. E esse bispo está cravado: fica entre a sua dama e o rei delas, e não vai mais poder se mexer na partida inteira.',
        },
        e10: {
          say: 'Seu cavalo de d4, aquele que todos achavam um erro, salta para f3.',
          instruction: 'Jogue o cavalo em f3',
          hint: 'O cavalo de d4 faz um L até f3.',
        },
        e11: {
          say: 'Xeque-mate. Conte as casas em volta do rei branco: d1 a dama, d2 o peão, e2 o bispo, f1 a torre, f2 o peão. Todas ocupadas pelos dele. E ninguém pode capturar seu cavalo: o bispo de e2 está cravado, e a torre de f1 está fechada pelo próprio peão.',
        },
        e12: {
          say: 'É a mesma imagem do mate sufocado, vista do outro lado: um rei morto pelos próprios defensores, com um cavalo. Daqui em diante você vai reconhecê-la nos dois sentidos.',
        },
        e13: {
          say: 'E a variante que recusa a armadilha, a que é preciso conhecer do outro lado: capturar o cavalo em vez do peão. As brancas trocam em d4, não há dama em g5, não há mate, e são as brancas que ficam melhor.',
        },
        e14: {
          say: 'Duas regras para levar. Quando oferecem um peão na abertura, pergunte-se por quê antes de capturar. E quando você já está na armadilha, devolva material logo, com o bispo em f7 e xeque, em vez de perseguir a dama inimiga.',
        },
      },
      'mat-legal': {
        title: 'O mate de Légal',
        summary: 'Uma peça cravada pode se mexer. Quem esquece isso perde em sete lances.',
        opening: 'Defesa Philidor',
        risk: 'Sua dama',
        theme: 'Mate sufocado',
        caution:
          'Você entrega a dama de verdade. Se as pretas recusam e recuam o bispo, você sacrificou à toa: confira se todas as peças do mate estão no lugar antes de jogar Cxe5.',
        e1: {
          say: 'O bispo preto de g4 mira seu cavalo de f3, e atrás desse cavalo está sua dama em d1. Então o cavalo está cravado: se ele se mexer, você perde a dama.',
        },
        e2: {
          say: 'Só que essa cravada não é absoluta. Atrás não está seu rei, está sua dama: o cavalo tem todo o direito de sair. A única pergunta é se isso vale nove pontos.',
        },
        e3: {
          say: 'O cavalo cravado captura o peão de e5. Ao mesmo tempo, ataca o cavalo de c6 e abre a diagonal do seu bispo para f7.',
          instruction: 'Capture o peão de e5 com o cavalo',
          hint: 'O cavalo de f3 salta sobre o peão de e5.',
        },
        e4: {
          say: 'As pretas capturaram a dama. Nove pontos a mais, e a partida perdida em dois lances. É essa a armadilha: o lance guloso é o que perde.',
        },
        e5: {
          say: 'O bispo se entrega em f7. O rei não pode capturá-lo, seu cavalo de e5 defende a casa.',
          instruction: 'Capture o peão de f7 com o bispo',
          hint: 'O bispo de c4 come o peão de f7.',
        },
        e6: {
          say: 'O rei preto só tinha um lance legal. Ele sobe para e7, no meio das próprias peças, e ali fica preso.',
        },
        e7: {
          say: 'Chega seu terceiro atacante. O cavalo de c3 cai em d5, e ninguém consegue expulsá-lo.',
          instruction: 'Jogue o cavalo em d5',
          hint: 'O cavalo de c3 faz um L até d5.',
        },
        e8: {
          say: 'Xeque-mate, com um bispo e dois cavalos, contra uma dama. O rei preto é sufocado pelos seus: a dama ocupa d8, o bispo ocupa f8, e suas três peças controlam todo o resto.',
        },
        e9: {
          say: 'E a variante que salva tudo, a única: retomar o cavalo em vez de capturar a dama. As pretas devolvem a peça, mantêm o rei, e a partida segue mais ou menos igual. Bastava recusar o presente.',
        },
        e10: {
          say: 'Duas coisas para guardar. Quando uma peça inimiga está cravada contra algo que não é o rei, ela pode se mexer: confira sempre o que ela ameaça ao sair. E quando oferecem uma dama na abertura, conte as peças que olham para o seu rei antes de capturá-la.',
        },
      },
    },
    pieges: {
      title: 'Armar e evitar armadilhas',
      description:
        'Catorze armadilhas de abertura, aprendidas dos dois lados: você arma até ganhar, depois vê a armadilha chegando e escapa. Cada uma vive em uma abertura que as pessoas jogam de verdade, e cada ficha diz quanto custa quando não mordem a isca.',
      'piege-fegatello': {
        title: 'O Fegatello',
        summary:
          'Duas peças sobre f7, um cavalo entregue e o rei preto exposto no lance sete. Depois, o único lance que refuta tudo.',
        opening: 'Abertura Italiana, Defesa dos Dois Cavalos',
        risk: 'Um cavalo',
        theme: 'Rei arrastado para fora',
        caution:
          'Você dá uma peça por um ataque, não por material. Se as pretas conhecem a defesa Ca5, você fica simplesmente com uma peça a menos e nada em troca.',
        e1: {
          say: 'O Fegatello, “fígado frito” em italiano. As brancas entregam um cavalo em f7 para arrastar o rei preto para fora. Começamos armando.',
        },
        e2: {
          say: 'Peão do rei, como sempre.',
          instruction: 'Jogue e4',
        },
        e3: {
          say: 'Cavalo em f3, atacando e5.',
          instruction: 'Jogue o cavalo em f3',
        },
        e4: {
          say: 'E o bispo em c4. Olhe bem a diagonal dele: ela termina em f7.',
          instruction: 'Jogue o bispo em c4',
        },
        e5: {
          say: 'As pretas desenvolvem o cavalo e ignoram f7. É jogável, mas é preciso saber o que vem.',
        },
        e6: {
          say: 'Cavalo em g5. Agora duas peças atacam f7, e f7 só é defendida pelo rei.',
          instruction: 'Jogue o cavalo em g5',
        },
        e7: {
          say: 'As pretas contra-atacam no centro. Capture o peão.',
          instruction: 'Capture em d5 com o peão e',
        },
        e8: {
          say: 'Aí está o erro. Retomar em d5 com o cavalo deixa f7 sem defesa suficiente. A armadilha inteira se apoia nesse lance.',
        },
        e9: {
          say: 'O cavalo captura f7. Você entrega uma peça, e sabe por quê.',
          instruction: 'Capture em f7 com o cavalo',
        },
        e10: {
          say: 'Dama em f3. Xeque, e ao mesmo tempo ataca o cavalo cravado de d5.',
          instruction: 'Jogue a dama em f3',
        },
        e11: {
          say: 'O rei preto está no meio do tabuleiro no lance oito, o cavalo de d5 está atacado duas vezes, e as brancas ainda têm todas as peças para desenvolver. Isso vale mais que uma peça.',
        },
        e12: {
          say: 'Agora trocamos de lado. Você joga com as pretas, e precisa evitar tudo isso.',
        },
        e13: {
          say: 'Responda no centro.',
          instruction: 'Jogue e5',
        },
        e14: {
          say: 'Defenda seu peão.',
          instruction: 'Jogue o cavalo em c6',
        },
        e15: {
          say: 'Desenvolva o cavalo do rei.',
          instruction: 'Jogue o cavalo em f6',
        },
        e16: {
          say: 'O cavalo chega a g5. A única resposta é golpear no centro.',
          instruction: 'Jogue d5',
          hint: 'O peão de d7 avança duas casas: de passagem, ataca o bispo de c4.',
        },
        e17: {
          say: 'E aqui está o lance que refuta a armadilha inteira: cavalo em a5. Ele ataca o bispo de c4 em vez de retomar em d5.',
          instruction: 'Jogue o cavalo de c6 para a5',
          hint: 'Não retome o peão: é exatamente o que as brancas esperam. Vá atrás do bispo.',
        },
        e18: {
          say: 'O bispo tem que fugir, f7 agora só é atacada por uma peça, e as pretas no pior dos casos devolvem o peão de d5. Um lance, e o Fegatello deixa de existir.',
        },
      },
      'piege-elephant': {
        title: 'A armadilha do elefante',
        summary:
          'Um peão que parece cair sozinho, e uma dama entregue para ganhar uma peça. A armadilha mais lucrativa do Gambito da Dama.',
        opening: 'Gambito da Dama Recusado',
        risk: 'Nada',
        theme: 'Defensor sobrecarregado',
        caution:
          'Você não provoca nada: espera uma captura em d5 que as brancas não têm motivo para jogar. É uma armadilha que se aproveita, não que se arma.',
        e1: {
          say: 'Esta é mais sofrida do que armada. Você joga com as pretas, e vai deixar as brancas capturarem um peão que elas não podem capturar.',
        },
        e2: {
          say: 'Responda simetricamente.',
          instruction: 'Jogue d5',
        },
        e3: {
          say: 'O Gambito da Dama. Apoie seu peão de d5 com o peão e.',
          instruction: 'Jogue e6',
        },
        e4: {
          say: 'Desenvolva o cavalo do rei.',
          instruction: 'Jogue o cavalo em f6',
        },
        e5: {
          say: 'O bispo crava seu cavalo de f6 contra a dama. É nessa cravada que as brancas vão acreditar.',
        },
        e6: {
          say: 'Cavalo de b8 para d7. Ele acrescenta um defensor a f6, e arma a armadilha.',
          instruction: 'Jogue o cavalo de b8 para d7',
          hint: 'O cavalo de b8 vai para d7, e nenhum outro lugar.',
        },
        e7: {
          say: 'Retome com o peão e.',
          instruction: 'Capture em d5 com o peão de e6',
        },
        e8: {
          say: 'Pronto. As brancas capturam em d5 porque seu cavalo de f6 está cravado. Só que não está de verdade: o que há atrás dele vale menos do que você está para ganhar.',
        },
        e9: {
          say: 'Capture o cavalo com seu cavalo de f6. Sim, você perde a dama.',
          instruction: 'Capture em d5 com o cavalo de f6',
          hint: 'O cavalo cravado se mexe mesmo assim. Jogue.',
        },
        e10: {
          say: 'E agora o lance em torno do qual gira a armadilha toda: bispo em b4, xeque.',
          instruction: 'Jogue o bispo de f8 para b4',
        },
        e11: {
          say: 'As brancas têm que interpor a dama. Capture-a.',
          instruction: 'Capture a dama em d2',
        },
        e12: {
          say: 'E você recupera o bispo acampado na sua casa d8.',
          instruction: 'Capture em d8 com o rei',
        },
        e13: {
          say: 'Faça as contas: você deu uma dama e um bispo, recuperou uma dama, um cavalo e um bispo. Uma peça a mais, e a partida está ganha. Guarde a lição geral: uma cravada contra a dama não proíbe o lance, ela exige cálculo.',
        },
      },
      'piege-kieninger': {
        title: 'A armadilha Kieninger',
        summary:
          'Um mate sufocado no lance oito, em plena abertura, porque um peão capturado no flanco abre uma coluna que ninguém tinha olhado.',
        opening: 'Gambito Budapeste',
        risk: 'Um peão',
        theme: 'Mate sufocado',
        caution:
          'O Budapeste entrega um peão no segundo lance e nem sempre o recupera. Contra uma defesa correta você joga uma posição um pouco pior.',
        e1: {
          say: 'O Gambito Budapeste, e o mate de abertura mais bonito que existe. Você joga com as pretas.',
        },
        e2: {
          say: 'Primeiro, cavalo em f6.',
          instruction: 'Jogue o cavalo em f6',
        },
        e3: {
          say: 'E agora o gambito: e5. Você oferece um peão para ativar suas peças.',
          instruction: 'Jogue e5',
        },
        e4: {
          say: 'Cavalo em g4. Ele volta para buscar o peão de e5.',
          instruction: 'Jogue o cavalo de f6 para g4',
        },
        e5: {
          say: 'As brancas defendem o peão. Traga um segundo atacante.',
          instruction: 'Jogue o cavalo em c6',
        },
        e6: {
          say: 'Bispo em b4, xeque. Não é um lance à toa: vai obrigar as brancas a cobrir com o cavalo de b1.',
          instruction: 'Jogue o bispo em b4',
        },
        e7: {
          say: 'Dama em e7. Ela ocupa a coluna e. Lembre-se dessa coluna, o mate todo está ali.',
          instruction: 'Jogue a dama em e7',
        },
        e8: {
          say: 'As brancas atacam seu bispo com a3. Um lance natural, e é o erro: elas se ocupam do flanco enquanto o rei delas ainda está no centro.',
        },
        e9: {
          say: 'Ignore o bispo. Retome o peão de e5 com o cavalo de g4.',
          instruction: 'Capture em e5 com o cavalo de g4',
          hint: 'Quem captura é o cavalo de g4, não o de c6.',
        },
        e10: {
          say: 'As brancas capturam o bispo. Agora: cavalo em d3. Xeque-mate.',
          instruction: 'Jogue o cavalo de e5 para d3',
          hint: 'O cavalo de e5 salta para d3. Olhe a coluna e antes de duvidar.',
        },
        e11: {
          say: 'Mate sufocado. O rei não tem casa: a dama, o bispo e o cavalo dele o cercam. E o peão de e2 não pode capturar o cavalo, porque sair de e2 abriria a coluna para a sua dama em e7.',
        },
      },
      'piege-lasker': {
        title: 'A armadilha Lasker',
        summary:
          'A única armadilha de abertura em que promover a dama perde e promover a cavalo ganha. Uma subpromoção, no lance sete.',
        opening: 'Gambito da Dama Recusado, Contragambito Albin',
        risk: 'Um peão',
        theme: 'Subpromoção',
        caution:
          'O Albin é um gambito: você dá um peão sem garantia. A armadilha só dispara se as brancas jogarem o natural Bd2 no lance cinco.',
        e1: {
          say: 'O Contragambito Albin. Você joga com as pretas, e vai acabar promovendo um peão a cavalo, não a dama.',
        },
        e2: {
          say: 'Responda d5.',
          instruction: 'Jogue d5',
        },
        e3: {
          say: 'E o Albin: e5.',
          instruction: 'Jogue e5',
        },
        e4: {
          say: 'Avance o peão d para d4. Ali vai ser muito difícil desalojá-lo.',
          instruction: 'Jogue d4',
        },
        e5: {
          say: 'As brancas jogam e3 para se livrar do peão de d4. É o erro da armadilha: o lance abre uma diagonal para o rei delas.',
        },
        e6: {
          say: 'Bispo em b4, xeque.',
          instruction: 'Jogue o bispo em b4',
        },
        e7: {
          say: 'Capture em e3 com seu peão de d4.',
          instruction: 'Capture em e3',
        },
        e8: {
          say: 'As brancas capturam seu bispo e acham que estão bem. Enquanto isso, seu peão de e3 está a duas casas da promoção, e f2 só é guardada pelo rei.',
        },
        e9: {
          say: 'Capture em f2, xeque.',
          instruction: 'Capture em f2 com o peão de e3',
        },
        e10: {
          say: 'E agora o lance de que trata esta lição: capture o cavalo em g1 e promova a **cavalo**. Com xeque.',
          instruction: 'Capture em g1 e promova a cavalo',
          hint: 'Na casa g1 está o cavalo branco. Escolha o cavalo na promoção, não a dama.',
        },
        e11: {
          say: 'A torre retoma. Bispo em g4, xeque, e a dama branca está perdida.',
          instruction: 'Jogue o bispo em g4',
        },
        e12: {
          say: 'O rei está em xeque pela diagonal e, faça o que fizer, o bispo captura a dama em d1. Promover a dama também teria dado xeque, mas as brancas a teriam capturado, e não sobraria nada. É a única subpromoção de abertura que você precisa conhecer.',
        },
      },
      'piege-arche-de-noe': {
        title: 'A Arca de Noé',
        summary:
          'Três peões pretos avançam, e o bispo branco fica sem uma única casa. A armadilha mais antiga da Espanhola.',
        opening: 'Abertura Espanhola',
        risk: 'Nada',
        theme: 'Peça presa',
        caution:
          'Ela precisa que o bispo branco recue para b3 e que seus peões a e b avancem sem contrajogo. Isso não acontece contra todo mundo.',
        e1: {
          say: 'A Abertura Espanhola. Você joga com as pretas, e vai trancar o bispo branco com peões. Chama-se Arca de Noé porque a armadilha é tão velha quanto o dilúvio.',
        },
        e2: {
          say: 'Responda e5.',
          instruction: 'Jogue e5',
        },
        e3: {
          say: 'Defenda seu peão.',
          instruction: 'Jogue o cavalo em c6',
        },
        e4: {
          say: 'O bispo de b5 ataca o defensor de e5. Expulse-o com a6.',
          instruction: 'Jogue a6',
        },
        e5: {
          say: 'Apoie seu peão de e5 uma segunda vez.',
          instruction: 'Jogue d6',
        },
        e6: {
          say: 'As brancas abrem o centro. Responda b5: já faltam casas para o bispo.',
          instruction: 'Jogue b5',
        },
        e7: {
          say: 'O bispo se abriga em b3. Olhe as casas de fuga dele: a2 e c2 estão ocupadas pelos próprios peões, a4 e c4 vão ser controladas pelos seus. Não lhe resta nada.',
        },
        e8: {
          say: 'Troque no centro: o cavalo captura d4.',
          instruction: 'Capture em d4 com o cavalo',
        },
        e9: {
          say: 'Retome com seu peão.',
          instruction: 'Capture em d4 com o peão de e5',
        },
        e10: {
          say: 'Aí está o erro: a dama retoma em d4 em vez de cuidar do bispo. Agora você a persegue, e cada lance que a expulsa leva seus peões na direção do bispo.',
        },
        e11: {
          say: 'Peão em c5: ele ataca a dama.',
          instruction: 'Jogue c5',
        },
        e12: {
          say: 'Bispo em e6: você a expulsa de novo, e se desenvolve ao mesmo tempo.',
          instruction: 'Jogue o bispo em e6',
        },
        e13: {
          say: 'Cubra o xeque com seu bispo.',
          instruction: 'Jogue o bispo em d7',
        },
        e14: {
          say: 'E o último peão: c4. O bispo de b3 caiu na rede.',
          instruction: 'Jogue c4',
        },
        e15: {
          say: 'O bispo não tem casa: os próprios peões bloqueiam a2 e c2, os seus controlam a4 e c4. Ele cai no próximo lance. Guarde o mecanismo mais do que a ordem dos lances: peões podem prender uma peça, e um bispo que recua para um flanco muitas vezes já está perdido.',
        },
      },
      'piege-englund': {
        title: 'A armadilha Englund',
        summary:
          'Você dá um peão no primeiro lance e, se as brancas desenvolvem o bispo naturalmente, levam mate no lance oito.',
        opening: 'Gambito Englund',
        risk: 'Um peão',
        theme: 'Mate do corredor',
        caution:
          'Esta armadilha custa um peão na hora, e quem joga bem não o devolve. Se vier Cc3 no lance seis, você tem uma posição pior e nada em troca. Guarde-a para partidas rápidas.',
        e1: {
          say: 'As brancas abrem com d4. O Gambito Englund responde oferecendo um peão logo de cara, e armando uma armadilha que termina em mate.',
        },
        e2: {
          say: 'Avance e5. As brancas vão capturar, e é exatamente o que queremos.',
          instruction: 'Jogue e5',
        },
        e3: {
          say: 'O peão se foi. Não vamos recuperá-lo: vamos atacar. Cavalo em c6, contra o peão de e5.',
          instruction: 'Jogue o cavalo em c6',
        },
        e4: {
          say: 'As brancas defendem com o cavalo em f3. Acrescente outro atacante: dama em e7.',
          instruction: 'Jogue a dama em e7',
        },
        e5: {
          say: 'Elas defendem de novo com o bispo em f4. Agora a dama golpeia em b4: xeque, e atinge ao mesmo tempo o bispo de f4 e o peão de b2.',
          instruction: 'Jogue a dama em b4, com xeque',
        },
        e6: {
          say: 'Elas cobrem com o bispo em d2. Capture o peão de b2: sua dama entra no campo delas.',
          instruction: 'Capture em b2 com a dama',
        },
        e7: {
          say: 'Aqui está o erro. O bispo vem para c3 para atacar sua dama e fechar a coluna. Parece forte. Perde.',
        },
        e8: {
          say: 'Bispo em b4. Você crava o bispo de c3 contra o rei: ele não pode se mexer, e sua dama está segura.',
          instruction: 'Jogue o bispo em b4',
          hint: 'O bispo de f8 sai para b4, na diagonal que leva ao rei branco em e1.',
        },
        e9: {
          say: 'Elas defendem o bispo com a dama. Capture-o mesmo assim.',
          instruction: 'Capture em c3 com o bispo',
        },
        e10: {
          say: 'Elas retomam com a dama, e a casa c1 fica vazia. Dama em c1: xeque-mate.',
          instruction: 'Jogue a dama em c1',
          hint: 'A primeira fileira das brancas está bloqueada pelo próprio cavalo em b1. A torre de a1 não pode socorrer.',
        },
        e11: {
          say: 'Veja por que é mate: o cavalo de b1 nunca se moveu, e impede a própria torre de a1 de chegar a c1. O rei não tem fuga nem defensor. Um mate do corredor, em oito lances.',
        },
        e12: {
          say: 'Agora você joga com as brancas, com a dama preta em b2. O bispo em c3 perde. Há um lance que segura.',
        },
        e13: {
          say: 'Cavalo em c3. Ele tapa a diagonal como o bispo, mas não pode ser cravado contra o rei do mesmo jeito fatal.',
          instruction: 'Jogue o cavalo em c3',
          hint: 'Uma peça menor precisa ir para c3. Não é a que você pensa.',
        },
        e14: {
          say: 'O bispo vem para b4 do mesmo jeito, mas a cravada não é mais fatal: sua torre de a1 guarda a primeira fileira e sua dama não está encurralada. Você segue com um peão a mais. A lição geral: quando oferecem um peão muito cedo, o perigo não é o peão, é a peça que convidam você a mexer.',
        },
      },
      'piege-canne-a-peche': {
        title: 'A vara de pescar',
        summary:
          'Você pendura um cavalo em g4 como isca, acrescenta o peão em h5, e quem morde leva mate pela coluna h.',
        opening: 'Abertura Espanhola',
        risk: 'Um cavalo',
        theme: 'Coluna aberta sobre o rei rocado',
        caution:
          'Se as brancas não capturam o cavalo, você tem um cavalo pendurado e um peão h avançado por nada. A armadilha só funciona contra quem captura por reflexo.',
        e1: {
          say: 'A vara de pescar: um cavalo plantado em g4 é a isca, e o peão de h5 é a linha. Quem morde abre a coluna h para o próprio rei.',
        },
        e2: {
          say: 'Começamos com uma Espanhola perfeitamente normal. Responda no centro.',
          instruction: 'Jogue e5',
        },
        e3: {
          say: 'Defenda seu peão com o cavalo.',
          instruction: 'Jogue o cavalo em c6',
        },
        e4: {
          say: 'O bispo vem para b5. Desenvolva o cavalo do rei.',
          instruction: 'Jogue o cavalo em f6',
        },
        e5: {
          say: 'As brancas rocam. Agora a isca: cavalo em g4. Ele não ameaça quase nada, e pode ser atacado.',
          instruction: 'Jogue o cavalo em g4',
        },
        e6: {
          say: 'O peão de h3 ataca seu cavalo. O normal seria recuar. Você vai deixá-lo ali.',
        },
        e7: {
          say: 'Avance h5. Você defende o cavalo uma vez e, principalmente, prepara a abertura da coluna h.',
          instruction: 'Jogue h5',
          hint: 'O peão de h7 avança duas casas. O cavalo fica onde está.',
        },
        e8: {
          say: 'Capturaram o cavalo. Retome com o peão h: a coluna h se abre, e sua torre de h8 já olha para o rei delas.',
          instruction: 'Capture em g4 com o peão h',
        },
        e9: {
          say: 'O cavalo branco recua para e1 para cobrir h4. Leve a dama para h4 mesmo assim.',
          instruction: 'Jogue a dama em h4',
        },
        e10: {
          say: 'As brancas jogam f3 para expulsar seu peão. Avance para g3: ele ataca h2, a casa que sua dama quer.',
          instruction: 'Jogue g3',
          hint: 'O peão de g4 avança uma casa. Ele não captura nada: defende.',
        },
        e11: {
          say: 'Dama em h2. O peão de g3 a defende, o rei não pode capturar e não tem casa. Mate.',
          instruction: 'Jogue a dama em h2',
        },
        e12: {
          say: 'O mecanismo vale muito além desta armadilha: um peão que defende a casa onde a dama pousa transforma um xeque comum em mate. Aqui é o peão de g3, e ele veio de um cavalo entregue três lances antes.',
        },
        e13: {
          say: 'Você joga com as brancas. O cavalo de g4 está atacado, e h5 o defende. Capturá-lo abre a sua própria coluna h. Não capture.',
        },
        e14: {
          say: 'Jogue d4, no centro. Você ignora a isca e abre sua posição: sempre a resposta certa a um ataque prematuro no flanco.',
          instruction: 'Jogue d4',
          hint: 'Responda a um ataque de flanco com um lance no centro.',
        },
        e15: {
          say: 'O cavalo vai caçar em f2, mas é só um peão, e sua posição é sadia. Guarde a regra: a um ataque de flanco se responde no centro. Vale nos dois sentidos.',
        },
      },
      'piege-damiano': {
        title: 'A Defesa Damiano',
        summary:
          'As pretas defendem o peão com f6. Você entrega um cavalo e recupera uma torre quatro lances depois.',
        opening: 'Jogo aberto',
        risk: 'Nada',
        theme: 'Rei sem casa de fuga',
        caution:
          'Não é uma armadilha que você arma: é uma punição que precisa saber aplicar quando aparece. f6 é um lance ruim, não uma isca.',
        e1: {
          say: 'A Defesa Damiano não é uma defesa, é um erro. Mas é tão comum abaixo de 1000 que é preciso saber puni-la.',
        },
        e2: {
          say: 'Peão do rei.',
          instruction: 'Jogue e4',
        },
        e3: {
          say: 'Cavalo em f3, atacando e5.',
          instruction: 'Jogue o cavalo em f3',
        },
        e4: {
          say: 'E aí está f6. As pretas defendem o peão com o único lance que tira f6 do próprio rei e abre a diagonal da sua dama para e8.',
        },
        e5: {
          say: 'Capture em e5 com o cavalo. Você o entrega, e sabe por quê.',
          instruction: 'Capture em e5 com o cavalo',
          hint: 'O cavalo de f3 captura o peão de e5. Sim, ele é retomado na hora.',
        },
        e6: {
          say: 'Retomaram. Dama em h5, xeque. O rei não tem casa: f6 está ocupada pelo próprio peão.',
          instruction: 'Jogue a dama em h5, com xeque',
        },
        e7: {
          say: 'As pretas cobrem com g6. Capture o peão de e5 com xeque, e olhe a diagonal: sua dama agora mira a torre de h8.',
          instruction: 'Capture em e5 com a dama',
        },
        e8: {
          say: 'Elas cobrem o xeque com a dama. Capture a torre.',
          instruction: 'Capture em h8 com a dama',
          hint: 'A dama de e5 passa por f6 e g7 até h8.',
        },
        e9: {
          say: 'Faça as contas: você deu um cavalo, pegou dois peões e uma torre. É um ganho claro, e a posição preta está em ruínas.',
        },
        e10: {
          say: 'Agora você joga com as pretas, e o cavalo acabou de capturar em e5. Retomar com o peão perde. Há um lance que segura.',
        },
        e11: {
          say: 'Dama em e7. Você não retoma: ataca o cavalo, cravando-o contra o peão de e4, e mantém seu rei coberto.',
          instruction: 'Jogue a dama em e7',
          hint: 'Não capture o cavalo. Ataque-o.',
        },
        e12: {
          say: 'O cavalo tem que sair, e depois você ganha o peão de e4. Você ainda está um pouco pior, mas está em pé. A lição: quando dão uma peça de presente perto do seu rei, calcule primeiro o que acontece se você não capturar.',
        },
      },
      'piege-petroff': {
        title: 'A armadilha da Petrov',
        summary:
          'As pretas copiam seus lances uma vez a mais. Um xeque descoberto, e a dama delas cai.',
        opening: 'Defesa Petrov',
        risk: 'Nada',
        theme: 'Xeque descoberto',
        caution:
          'As pretas têm uma defesa simples e conhecida. Não conte com isso contra quem joga a Petrov de verdade: é uma armadilha contra a imitação, não contra a teoria.',
        e1: {
          say: 'A Petrov: as pretas respondem a um cavalo com um cavalo. A ideia é boa, mas copiar um lance a mais custa a dama.',
        },
        e2: {
          say: 'Peão do rei.',
          instruction: 'Jogue e4',
        },
        e3: {
          say: 'Cavalo em f3. A resposta é cavalo em f6: as pretas não defendem o peão delas, atacam o seu.',
          instruction: 'Jogue o cavalo em f3',
        },
        e4: {
          say: 'Capture em e5. A tentação vai ser retomar simetricamente.',
          instruction: 'Capture em e5 com o cavalo',
        },
        e5: {
          say: 'E capturaram em e4. É o erro clássico: os dois cavalos estão no centro, mas é a sua vez.',
        },
        e6: {
          say: 'Dama em e2. Ela fica na coluna do rei preto, com seu próprio cavalo no meio, que é exatamente o que você quer.',
          instruction: 'Jogue a dama em e2',
          hint: 'Alinhe sua dama com o rei preto na coluna e.',
        },
        e7: {
          say: 'O cavalo preto recua para f6. Agora a única coisa entre a sua dama e o rei preto é seu cavalo de e5. Se ele sair, é xeque.',
        },
        e8: {
          say: 'Cavalo em c6. Xeque descoberto, e ao chegar o cavalo ataca a dama preta.',
          instruction: 'Jogue o cavalo em c6',
          hint: 'O cavalo de e5 sai atacando a dama de d8 e descobre o xeque da sua dama.',
        },
        e9: {
          say: 'As pretas têm que responder ao xeque. A dama continua pendurada.',
          instruction: 'Capture a dama em d8',
        },
        e10: {
          say: 'Uma dama por um cavalo. O mecanismo para guardar: uma peça que sai descobrindo xeque pode ir a qualquer lugar, até para uma casa defendida.',
        },
        e11: {
          say: 'Você joga com as pretas. Seu cavalo está em e4, a dama branca em e2, e seu rei está atrás. Recuar o cavalo perde a dama.',
        },
        e12: {
          say: 'Dama em e7. Você põe a dama na frente do rei: agora, se o cavalo branco sair, não há descoberta sobre o rei, só uma troca de damas.',
          instruction: 'Jogue a dama em e7',
          hint: 'Não mexa o cavalo. Proteja a coluna e de outro jeito.',
        },
        e13: {
          say: 'As brancas têm que recuar, você recupera o peão, e a partida está igual. Guarde: quando uma dama distante crava sua peça, a resposta costuma ser interpor a sua própria dama, não fugir.',
        },
      },
      'piege-mortimer': {
        title: 'A armadilha Mortimer',
        summary:
          'Você recua de propósito um cavalo desenvolvido para oferecer um peão. Quem o captura perde uma peça.',
        opening: 'Abertura Espanhola',
        risk: 'Um peão e um tempo',
        theme: 'Ataque duplo com xeque',
        caution:
          'Recuar o cavalo para e7 é objetivamente um lance ruim: você perde um tempo e bloqueia o próprio bispo. Se as brancas recusam, você simplesmente está pior.',
        e1: {
          say: 'A armadilha Mortimer pede um lance feio: recuar um cavalo desenvolvido, para oferecer um peão que não pode ser capturado.',
        },
        e2: {
          say: 'Uma Espanhola normal. Responda no centro.',
          instruction: 'Jogue e5',
        },
        e3: {
          say: 'Defenda seu peão.',
          instruction: 'Jogue o cavalo em c6',
        },
        e4: {
          say: 'Bispo em b5. Desenvolva o cavalo do rei.',
          instruction: 'Jogue o cavalo em f6',
        },
        e5: {
          say: 'As brancas jogam d3, tranquilamente. Olhe bem: a casa d2 agora está vazia, e a diagonal a5-e1 vai até o rei delas. A armadilha inteira está bem ali.',
        },
        e6: {
          say: 'Recue seu cavalo de c6 para e7. Você larga o peão de e5. É de propósito.',
          instruction: 'Jogue o cavalo de c6 para e7',
          hint: 'O cavalo que recua é o de c6, não o de f6.',
        },
        e7: {
          say: 'Capturaram o peão. Jogue c6: você ataca o bispo delas e, principalmente, libera a casa a5 para a sua dama.',
          instruction: 'Jogue c6',
          hint: 'O peão de c7 avança uma casa e ataca o bispo de b5.',
        },
        e8: {
          say: 'O bispo recua para c4, e b5 fica livre. Dama em a5: xeque, e ela olha para o cavalo de e5 pela quinta fileira.',
          instruction: 'Jogue a dama em a5, com xeque',
        },
        e9: {
          say: 'As brancas cobrem com o cavalo em c3. Capture o cavalo de e5.',
          instruction: 'Capture em e5 com a dama',
        },
        e10: {
          say: 'Uma peça por um peão. O lance que torna tudo possível é o d3 delas: sem ele, a5 não era xeque, e a armadilha não existia.',
        },
        e11: {
          say: 'Você joga com as brancas. O cavalo preto acabou de recuar para e7 e o peão de e5 está de graça. Não capture.',
        },
        e12: {
          say: 'Roque. Você ignora o peão envenenado e põe o rei em segurança: o que as pretas acabaram de dar é um tempo, não um peão.',
          instruction: 'Faça o roque pequeno',
          hint: 'O peão de e5 é isca. Jogue o lance mais sadio da posição.',
        },
        e13: {
          say: 'Seu rei está seguro, o cavalo preto perdeu dois lances, e o peão de e5 vai cair mais tarde em boas condições. A regra: um peão oferecido por um lance que parece ruim quase sempre está envenenado.',
        },
      },
      'piege-siberien': {
        title: 'A armadilha siberiana',
        summary:
          'Contra o Gambito Smith-Morra, sua dama e um cavalo se encontram em h2. O mate chega no lance dez.',
        opening: 'Siciliana, Gambito Smith-Morra',
        risk: 'Nada: você já tem um peão a mais',
        theme: 'Mate de dama apoiada',
        caution:
          'A armadilha só dispara se as brancas jogarem h3 no lance nove. Quem conhece o Smith-Morra joga g3, e você não ganha nada, mas fica com o peão.',
        e1: {
          say: 'O Gambito Smith-Morra: as brancas dão um peão por desenvolvimento. A armadilha siberiana é a punição para quem joga sem conhecer.',
        },
        e2: {
          say: 'A Siciliana.',
          instruction: 'Jogue c5',
        },
        e3: {
          say: 'As brancas avançam d4. Capture.',
          instruction: 'Capture em d4 com o peão c',
        },
        e4: {
          say: 'E aí está o gambito: c3, oferecendo um segundo peão para abrir linhas. Aceitamos.',
        },
        e5: {
          say: 'Capture em c3.',
          instruction: 'Capture em c3 com o peão d',
        },
        e6: {
          say: 'Elas retomam com o cavalo. Desenvolva o seu.',
          instruction: 'Jogue o cavalo em c6',
        },
        e7: {
          say: 'Jogue e6. Sólido, e libera o bispo do rei.',
          instruction: 'Jogue e6',
        },
        e8: {
          say: 'O bispo delas chega a c4. Dama em c7: ela fica na diagonal que vai direto a h2, atrás do futuro rei rocado.',
          instruction: 'Jogue a dama em c7',
          hint: 'A dama sai para c7, na diagonal c7-h2.',
        },
        e9: {
          say: 'Elas rocam. Desenvolva o cavalo do rei.',
          instruction: 'Jogue o cavalo em f6',
        },
        e10: {
          say: 'Dama em e2 para as brancas. Agora a isca: cavalo em g4. Ele defende a casa h2, aonde sua dama quer ir.',
          instruction: 'Jogue o cavalo em g4',
          hint: 'O cavalo de f6 salta para g4. Olhe qual casa ele defende ao chegar.',
        },
        e11: {
          say: 'Elas jogam h3 para expulsá-lo. É o erro: o peão sai de h2, e sua dama só precisa pousar ali, desde que você ganhe um tempo.',
        },
        e12: {
          say: 'Cavalo em d4. Você não recua: ataca a dama delas e ganha exatamente o tempo de que precisa.',
          instruction: 'Jogue o cavalo de c6 para d4',
          hint: 'O cavalo de c6 salta para d4 e ataca a dama de e2.',
        },
        e13: {
          say: 'Capturaram seu cavalo. Dama em h2: o cavalo de g4 a defende, o rei não pode capturar. Mate.',
          instruction: 'Jogue a dama em h2',
        },
        e14: {
          say: 'Bastam duas peças, se uma defende a casa onde a outra pousa. É o padrão mais lucrativo do xadrez, e você vai vê-lo em toda parte.',
        },
        e15: {
          say: 'Você joga com as brancas. O cavalo preto acabou de cair em g4 e a dama preta mira h2. h3 perde na hora.',
        },
        e16: {
          say: 'Jogue g3. O peão entra na diagonal c7-h2: a dama fica sem caminho, e a armadilha deixa de existir.',
          instruction: 'Jogue g3',
          hint: 'Não expulse o cavalo. Corte a diagonal da dama.',
        },
        e17: {
          say: 'A ameaça morreu e você pode seguir com seu gambito. Guarde a resposta geral: contra uma bateria de dama e peça, fechar a linha é melhor do que perseguir a peça.',
        },
      },
      'piege-francaise-avance': {
        title: 'A armadilha da Francesa do Avanço',
        summary:
          'Você ataca o peão de d4 três vezes. Se as brancas desenvolvem o bispo em d3, a cadeia desmorona e você ganha um peão.',
        opening: 'Defesa Francesa, Variante do Avanço',
        risk: 'Nada',
        theme: 'Defensor sobrecarregado',
        caution:
          'Esta armadilha ganha um peão, não uma peça. Em compensação aparece o tempo todo, e o lance perdedor Bd3 é perfeitamente natural.',
        e1: {
          say: 'A Francesa do Avanço. As brancas trancam o centro, e a partida inteira gira em torno de um único peão: o de d4.',
        },
        e2: {
          say: 'A Francesa começa com e6.',
          instruction: 'Jogue e6',
        },
        e3: {
          say: 'E d5, contestando o centro.',
          instruction: 'Jogue d5',
        },
        e4: {
          say: 'Elas avançam e5 e fecham o centro. O peão de e5 é defendido por d4, e d4 é o verdadeiro alvo da variante toda.',
        },
        e5: {
          say: 'Ataque a base: c5.',
          instruction: 'Jogue c5',
        },
        e6: {
          say: 'Elas defendem com c3. Acrescente um atacante: cavalo em c6.',
          instruction: 'Jogue o cavalo em c6',
        },
        e7: {
          say: 'E o terceiro: dama em b6. O peão de d4 está atacado três vezes e defendido duas.',
          instruction: 'Jogue a dama em b6',
          hint: 'A dama sai para b6, na diagonal que aponta para d4 e f2.',
        },
        e8: {
          say: 'Aqui está o erro: bispo em d3. Parece desenvolvimento, mas tira a casa do cavalo de b1 e não defende nada em d4.',
        },
        e9: {
          say: 'Capture em d4.',
          instruction: 'Capture em d4 com o peão c',
        },
        e10: {
          say: 'Elas retomam com o peão c. Capture de novo, com o cavalo.',
          instruction: 'Capture em d4 com o cavalo',
          hint: 'O cavalo de c6 captura em d4, mesmo sendo retomado na hora.',
        },
        e11: {
          say: 'E você retoma com a dama. Ela pousa em d4 e de passagem ataca o bispo de d3.',
          instruction: 'Capture em d4 com a dama',
        },
        e12: {
          say: 'Um peão limpo, e o bispo delas ainda precisa sair. O mecanismo: conte os atacantes e os defensores de um peão, e golpeie assim que a conta pender.',
        },
        e13: {
          say: 'Você joga com as brancas. O peão de d4 está atacado três vezes. Bd3 perde um peão. Ache o lance que mantém a conta.',
        },
        e14: {
          say: 'Bispo em e2. Modesto, mas deixa d3 para o cavalo e não tira nenhum defensor de d4.',
          instruction: 'Jogue o bispo em e2',
          hint: 'O bispo de f1 sai, mas não para a casa que parece mais ativa.',
        },
        e15: {
          say: 'A conta fecha e a posição continua jogável. Guarde: em uma estrutura fechada, a casa mais ativa nem sempre é a certa, quem decide é o número de defensores.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'A armadilha do Gambito da Dama Aceito',
        summary:
          'As pretas capturam seu peão de c4 e tentam mantê-lo com b5. Dois lances depois você captura a torre delas.',
        opening: 'Gambito da Dama Aceito',
        risk: 'Um peão',
        theme: 'Grande diagonal aberta',
        caution:
          'A armadilha só dispara se as pretas jogarem b5 e depois retomarem em b5 com o peão c. Quem joga certo devolve o peão, e nada acontece.',
        e1: {
          say: 'O Gambito da Dama: você oferece o peão de c4. Capturá-lo é perfeitamente jogável, tentar mantê-lo não é.',
        },
        e2: {
          say: 'Começamos com d4.',
          instruction: 'Jogue d4',
        },
        e3: {
          say: 'E c4, o gambito. Elas capturam.',
          instruction: 'Jogue c4',
        },
        e4: {
          say: 'Jogue e3, com calma. Você prepara a recuperação do peão com o bispo, e espera para ver se tentam segurá-lo.',
          instruction: 'Jogue e3',
          hint: 'Um lance modesto de peão que abre a diagonal do bispo de f1.',
        },
        e5: {
          say: 'E aí está b5. As pretas querem ficar com o peão a todo custo. Veja o que isso acabou de fazer: a casa b7 está vazia, e a grande diagonal vai até a torre de a8.',
        },
        e6: {
          say: 'a4. Você ataca a cadeia pela base.',
          instruction: 'Jogue a4',
        },
        e7: {
          say: 'Elas defendem com c6. Capture em b5.',
          instruction: 'Capture em b5 com o peão a',
        },
        e8: {
          say: 'Elas retomam com o peão c, e esse é o erro decisivo. Agora a casa c6 também está vazia: a diagonal f3-a8 está completamente livre.',
        },
        e9: {
          say: 'Dama em f3. Ela olha para a torre de a8 de um lado ao outro do tabuleiro.',
          instruction: 'Jogue a dama em f3',
          hint: 'A dama sai para f3, na diagonal que passa por e4, d5, c6 e b7.',
        },
        e10: {
          say: 'Elas cobrem com o cavalo em c6, mas nada o defende. Capture-o com xeque.',
          instruction: 'Capture em c6 com a dama',
        },
        e11: {
          say: 'Elas cobrem com o bispo em d7. Capture a torre.',
          instruction: 'Capture em a8 com a dama',
        },
        e12: {
          say: 'Uma torre por um peão. A lição vale para todo gambito: o problema não é o peão que você capturou, é a série de lances de peão que você inventa para mantê-lo.',
        },
        e13: {
          say: 'Você joga com as pretas, tem o peão de c4, e as brancas jogam a4. Defender com c6 vai abrir a diagonal. Há coisa muito melhor.',
        },
        e14: {
          say: 'Jogue e6. Você solta o peão e se desenvolve: é assim que o Gambito da Dama Aceito sempre foi jogado.',
          instruction: 'Jogue e6',
          hint: 'Pare de defender o peão. Abra o bispo do rei.',
        },
        e15: {
          say: 'Elas recuperam o peão, você tem uma posição sadia, e sua torre de a8 continua lá. Um peão devolvido na hora certa vale mais do que um mantido na hora errada.',
        },
      },
      'piege-ecossaise': {
        title: 'A armadilha da Escocesa',
        summary:
          'As brancas trocam em c6 cedo demais. Sua dama atinge ao mesmo tempo f2 e o cavalo, e você sai com um peão a mais e o rei delas preso no meio.',
        opening: 'Abertura Escocesa',
        risk: 'Nada',
        theme: 'Ataque duplo de dama',
        caution:
          'Esta armadilha ganha um peão e o direito de roque delas, não uma peça. As brancas têm uma defesa melhor que a mostrada aqui: o ganho é modesto, mas real.',
        e1: {
          say: 'A Escocesa abre o centro muito cedo. Isso dá jogo aos dois lados, e deixa uma casa frágil: f2.',
        },
        e2: {
          say: 'Responda no centro.',
          instruction: 'Jogue e5',
        },
        e3: {
          say: 'Defenda seu peão.',
          instruction: 'Jogue o cavalo em c6',
        },
        e4: {
          say: 'Elas avançam d4, a Escocesa. Capture.',
          instruction: 'Capture em d4 com o peão e',
        },
        e5: {
          say: 'Elas retomam com o cavalo. Bispo em c5: ele sai mirando f2, a casa mais fraca do campo delas.',
          instruction: 'Jogue o bispo em c5',
        },
        e6: {
          say: 'E aqui está o erro: elas trocam em c6. Parece inofensivo, mas abandona a defesa de f2 e deixa um cavalo sem proteção.',
        },
        e7: {
          say: 'Dama em f6. Ela ataca f2 e o cavalo de c6 em um só lance.',
          instruction: 'Jogue a dama em f6',
          hint: 'A dama sai para f6: olhe a coluna f e a sexta fileira.',
        },
        e8: {
          say: 'Elas defendem f2 com a dama em d2. O cavalo de c6 agora está totalmente sem defesa, mas há algo melhor do que capturá-lo.',
        },
        e9: {
          say: 'Capture em f2 com xeque. Você entrega sua dama, e sabe o que recebe de volta.',
          instruction: 'Capture em f2 com a dama, com xeque',
          hint: 'Conte as peças que vão cair antes de julgar o lance.',
        },
        e10: {
          say: 'Elas retomam. Bispo em f2, xeque de novo, e desta vez você leva a dama delas.',
          instruction: 'Capture em f2 com o bispo',
        },
        e11: {
          say: 'O rei retoma. E agora você recupera o cavalo de c6.',
          instruction: 'Capture em c6 com o peão d',
        },
        e12: {
          say: 'Some: um peão a mais, e o rei delas no meio, sem nunca mais poder rocar. É pouco e é muito: neste nível, um rei que nunca roca costuma perder sozinho.',
        },
        e13: {
          say: 'Você joga com as brancas, cavalo em d4, bispo preto em c5. Trocar em c6 dá um peão de graça. Desenvolva-se em vez disso.',
        },
        e14: {
          say: 'Bispo em e3. Você defende seu cavalo de d4, reforça f2 indiretamente e oferece a troca do bispo que incomoda.',
          instruction: 'Jogue o bispo em e3',
          hint: 'Desenvolva o bispo da dama apoiando o cavalo de d4.',
        },
        e15: {
          say: 'A dama preta vem para f6, mas f2 está guardada e nada está pendurado. Guarde: uma troca que “simplifica” muitas vezes é um tempo dado de presente, confira o que ela deixa de defender.',
        },
      },
    },
    repertoire: {
      title: 'Entender as aberturas',
      description:
        'As seis aberturas que você mais vai encontrar, explicadas pelas ideias e não pelas variantes. O objetivo: saber o que fazer no lance 8, mesmo quando o outro lado não seguiu o livro.',
      italienne: {
        title: 'A Abertura Italiana',
        summary: 'A mais antiga, a mais natural. Todas as peças rumo ao centro, sem desvios.',
        e1: {
          say: 'A Italiana é o desenvolvimento mais direto que existe. Peão no centro, cavalo, bispo. Três lances, três princípios respeitados.',
        },
        e2: {
          say: 'Comece pelo peão do rei.',
          instruction: 'Jogue e4',
        },
        e3: {
          say: 'Cavalo em f3. Ele ataca o peão de e5 e mira o centro.',
          instruction: 'Jogue o cavalo em f3',
        },
        e4: {
          say: 'E agora o lance que dá nome à abertura: bispo em c4. Ele aponta para f7, a casa mais fraca do campo preto enquanto o rei não fez o roque.',
          instruction: 'Jogue o bispo em c4',
          hint: 'O bispo de f1 sai pela diagonal até c4.',
        },
        e5: {
          say: 'Esta é a posição típica. Os dois lados têm um peão no centro, um cavalo e um bispo em jogo. É o Giuoco Piano, “o jogo tranquilo”.',
        },
        e6: {
          say: 'A ideia das brancas daqui em diante: rocar, jogar c3 e d4 para montar um grande centro de peões. A das pretas: a mesma coisa espelhada, com c6 e d5.',
        },
        e7: {
          say: 'A armadilha que você precisa conhecer: nunca jogue a dama em h5 esperando um mate rápido. As pretas defendem e perseguem a dama enquanto se desenvolvem. Você perde três tempos, elas ganham três.',
        },
      },
      espagnole: {
        title: 'A Abertura Espanhola',
        summary: 'A abertura mais jogada no mais alto nível há cento e cinquenta anos.',
        e1: {
          say: 'O mesmo começo da Italiana, mas o bispo vai para b5 em vez de c4. Essa pequena mudança transforma a partida inteira.',
        },
        e2: {
          say: 'Jogue o bispo em b5. Ele ataca o cavalo de c6, que defende o peão de e5.',
          instruction: 'Jogue o bispo em b5',
        },
        e3: {
          say: 'As pretas quase sempre respondem a6 para expulsar o bispo. É o lance de Morphy, e é uma pergunta: o bispo captura ou recua?',
        },
        e4: {
          say: 'Capturar em c6 deixa as pretas com peões dobrados, mas com o par de bispos: é a Variante das Trocas, jogável e simples. Recuar para a4 mantém a tensão: é a linha principal, a que todos os campeões mundiais jogaram.',
        },
        e5: {
          say: 'A ideia profunda da Espanhola: a ameaça contra c6 não é imediata, porque capturar logo o peão de e5 perde uma peça em d4. É uma pressão **de longo prazo** que incomoda as pretas por vinte lances.',
        },
        e6: {
          say: 'Guarde principalmente isto: na Espanhola, as brancas jogam devagar. c3, d3, Cbd2, Cf1, Cg3: o cavalo dá a volta no tabuleiro inteiro para entrar no ataque. É a chamada manobra espanhola.',
        },
      },
      sicilienne: {
        title: 'A Defesa Siciliana',
        summary: 'A resposta mais combativa a 1.e4. Desequilibrada desde o primeiro lance.',
        e1: {
          say: 'Contra 1.e4, a Siciliana responde c5. Não e5, que dá um jogo simétrico: c5, que cria um desequilíbrio imediato.',
        },
        e2: {
          say: 'Jogue c5. Esse único lance abre a porta para milhares de variantes, mas a ideia por trás é sempre a mesma.',
          instruction: 'Jogue o peão em c5',
        },
        e3: {
          say: 'Por que c5 e não e5? Porque o peão c ataca d4 sem tapar a diagonal do bispo preto e, principalmente, porque depois da troca em d4 as pretas ficam com dois peões centrais contra um.',
        },
        e4: {
          say: 'Depois de d4 cxd4, as brancas retomam com o cavalo. Veja a estrutura: as pretas trocaram um peão de flanco por um peão central. É um pequeno ganho permanente.',
        },
        e5: {
          say: 'Em compensação, as brancas estão à frente no desenvolvimento e têm a coluna d aberta. A Siciliana é uma aposta: estrutura contra tempo.',
        },
        e6: {
          say: 'As brancas costumam atacar na ala do rei, e as pretas na ala da dama, pela coluna c. São duas corridas paralelas, e é isso que deixa essas partidas tão afiadas.',
        },
        e7: {
          say: 'Se você está começando, guarde só isto: jogue c5, d6, Cf6, Cc6, e6, depois Be7 e roque. É o esquema Scheveningen, e ele aguenta contra tudo.',
        },
      },
      francaise: {
        title: 'A Defesa Francesa',
        summary: 'Sólida como uma rocha, com um único defeito… e um plano para corrigi-lo.',
        e1: {
          say: 'A Francesa responde e6 a 1.e4. Um lance modesto, que prepara d5 para contestar o centro de imediato.',
        },
        e2: {
          say: 'Jogue e6. Um lance tranquilo, mas que prepara a verdadeira resposta no próximo.',
          instruction: 'Jogue o peão em e6',
        },
        e3: {
          say: 'E agora d5, o verdadeiro lance da Francesa: as pretas atacam de frente o centro branco.',
          instruction: 'Jogue o peão em d5',
        },
        e4: {
          say: 'A estrutura é muito sólida: dois peões que se defendem um ao outro. Mas ela tem um defeito famoso: o bispo das casas claras fica preso atrás dos próprios peões de e6 e d5.',
        },
        e5: {
          say: 'É o chamado “bispo ruim da Francesa”. Todo o plano das pretas é achar uma saída para ele: com b6 e Ba6, ou avançando f6 para abrir a diagonal.',
        },
        e6: {
          say: 'O outro plano das pretas, sistemático: atacar com c5 a base da cadeia de peões branca. Na Francesa, c5 aparece mais cedo ou mais tarde quase sempre.',
        },
      },
      'gambit-dame': {
        title: 'O Gambito da Dama',
        summary:
          'Um peão oferecido que na verdade não é oferecido. A abertura mais sólida depois de 1.d4.',
        e1: {
          say: 'Depois de 1.d4 d5, as brancas jogam c4. Chamam de gambito, mas é força de expressão: o peão não é realmente dado.',
        },
        e2: {
          say: 'Jogue c4, atacando o peão de d5 pelo lado. É o Gambito da Dama.',
          instruction: 'Jogue o peão em c4',
        },
        e3: {
          say: 'Se as pretas capturam em c4, as brancas recuperam o peão sem esforço com e3 e depois Bxc4. Enquanto isso, terão ocupado o centro. Então capturar não é ganhar um peão, é ceder o centro.',
        },
        e4: {
          say: 'A verdadeira pergunta para as pretas é: como defender d5? Com e6, é o Gambito da Dama Recusado, sólido, mas que prende o bispo. Com c6, é a Eslava, que mantém o bispo livre.',
        },
        e5: {
          say: 'O plano das brancas em todas essas linhas é o mesmo: Cc3, Cf3, Bg5 para cravar, e3, Bd3, roque, e depois avançar e4 na hora certa para abrir o centro.',
        },
        e6: {
          say: 'Guarde o princípio geral de 1.d4: essas partidas são mais lentas que as de 1.e4. Você manobra, melhora suas peças, e a vantagem se constrói em vinte lances em vez de dez.',
        },
      },
      'est-indienne': {
        title: 'A Defesa Índia do Rei',
        summary: 'Deixar o centro para o outro lado… para destruí-lo melhor depois.',
        e1: {
          say: 'A Índia do Rei vira do avesso tudo o que aprendemos: as pretas deixam de propósito que as brancas ocupem o centro inteiro.',
        },
        e2: {
          say: 'Primeiro, cavalo em f6.',
          instruction: 'Jogue o cavalo em f6',
        },
        e3: {
          say: 'Depois g6, para preparar o fianqueto do bispo.',
          instruction: 'Jogue o peão em g6',
        },
        e4: {
          say: 'E o bispo em g7. Ele varre a grande diagonal, direto para o centro e a ala da dama branca.',
          instruction: 'Jogue o bispo em g7',
        },
        e5: {
          say: 'Esta é a ideia: o bispo de g7 e o cavalo de f6 pressionam o centro branco à distância. As pretas não o ocupam, elas o miram.',
        },
        e6: {
          say: 'O plano clássico das pretas: rocar, jogar d6 e depois e5 para golpear o centro. Se as brancas fecham com d5, as pretas lançam f5, f4, g5 e atacam o rei. São algumas das partidas mais violentas do xadrez.',
        },
        e7: {
          say: 'Cuidado: é uma abertura exigente. Ela pede que você espere enquanto o outro lado constrói, sem entrar em pânico. Só adote quando se sentir à vontade em posições fechadas.',
        },
      },
    },
    ouverture: {
      title: 'Abrir bem',
      description:
        'Três princípios bastam para jogar direito os dez primeiros lances de qualquer partida, sem decorar uma única variante.',
      'principes-ouverture': {
        title: 'Os três princípios',
        summary: 'Centro, desenvolvimento, segurança do rei. Todo o resto vem daí.',
        e1: {
          say: 'A abertura tem três objetivos, e só três. Ocupar o centro. Tirar as peças de casa. Colocar o rei em segurança. Se os seus dez primeiros lances servem a esses três fins, você está jogando bem.',
        },
        e2: {
          say: 'Primeiro princípio: o centro. Avance um peão central duas casas. Jogue e4.',
          instruction: 'Jogue o peão em e4',
          hint: 'O peão de e2 avança duas casas.',
        },
        e3: {
          say: 'Excelente. Esse peão controla d5 e f5, e libera a diagonal do seu bispo e a da sua dama. Um lance, três benefícios.',
        },
        e4: {
          say: 'Segundo princípio: o desenvolvimento. Saia com uma peça menor em direção ao centro. O cavalo em f3 é o lance mais natural: ele já ataca o peão em e5.',
          instruction: 'Jogue o cavalo em f3',
          hint: 'O cavalo de g1 pula para f3.',
        },
        e5: {
          say: 'Continue: saia com o bispo. Em c4 ele mira f7, o ponto mais fraco do lado das pretas no começo da partida.',
          instruction: 'Jogue o bispo em c4',
          hint: 'O bispo de f1 sai pela diagonal.',
        },
        e6: {
          say: 'Terceiro princípio: a segurança. Suas duas peças da ala do rei já saíram, então você pode rocar. Faça isso agora.',
          instruction: 'Faça o roque pequeno',
          hint: 'Pegue o rei e coloque em g1.',
        },
        e7: {
          say: 'Em quatro lances você tem um peão no centro, duas peças desenvolvidas e o rei em segurança. É uma abertura perfeita, e você não decorou nada.',
        },
      },
      'erreurs-ouverture': {
        title: 'Os quatro erros clássicos',
        summary: 'O que todo mundo faz no começo, e por que custa tão caro.',
        e1: {
          say: 'Erro número um: sair com a dama cedo demais. É tentador, ela é poderosa. Vamos ver o que acontece.',
        },
        e2: {
          say: 'As brancas jogam a dama em h5. Ela ameaça mate em f7, mas as pretas defendem com facilidade e depois a perseguem enquanto desenvolvem as peças ganhando tempo.',
        },
        e3: {
          say: 'As pretas saem com um cavalo e ao mesmo tempo defendem. Elas se desenvolvem, as brancas não. Cada lance que persegue a dama faz ganhar um tempo.',
        },
        e4: {
          say: 'Erro número dois: mover a mesma peça duas vezes na abertura. Cada lance deveria tirar uma peça **nova**. São oito peças para desenvolver e só uns dez lances para isso.',
        },
        e5: {
          say: 'Erro número três: lances de peão inúteis nas alas. a3 e h3 não desenvolvem nada, não ocupam o centro e enfraquecem um pouco a posição. Dois lances desperdiçados.',
        },
        e6: {
          say: 'Erro número quatro: mover o rei. Além de ficar no centro, ele perde para sempre o direito de rocar. A partida vai ser muito desconfortável.',
        },
        e7: {
          say: 'Lembre-se só disto: uma peça nova a cada lance, em direção ao centro, e o roque antes do lance dez. Só isso já evita oitenta por cento das aberturas ruins.',
        },
      },
    },
    milieu: {
      title: 'O meio-jogo',
      description:
        'As peças saíram, o rei está seguro… e agora? Veja como encontrar um plano em vez de jogar ao acaso.',
      'colonnes-ouvertes': {
        title: 'As colunas abertas',
        summary: 'Uma coluna sem peões é uma rodovia. Ela pertence às torres.',
        e1: {
          say: 'Uma coluna aberta é uma coluna sem nenhum peão, nem branco nem preto. Aqui a coluna d acabou de se abrir: é o caminho para o campo inimigo.',
        },
        e2: {
          say: 'Coloque sua torre nela. No meio-jogo e no final, uma torre numa coluna aberta vale muito mais do que uma torre presa atrás dos seus peões.',
          instruction: 'Jogue uma torre em d1',
          hint: 'Leve uma das suas torres para d1, atrás da sua dama.',
        },
        e3: {
          say: 'O princípio vai além: duas torres dobradas na mesma coluna aberta são quase irresistíveis. E uma torre que chega à sétima fileira devora os peões por lá.',
        },
        e4: {
          say: 'Quando não há coluna aberta, procure uma **semiaberta**: sem nenhum peão seu, mas com um peão inimigo. Esse peão vira um alvo fixo.',
        },
      },
      'avant-poste': {
        title: 'O posto avançado',
        summary: 'Uma casa avançada onde seu cavalo é intocável. O sonho de toda peça.',
        e1: {
          say: 'Um posto avançado é uma casa no campo inimigo, protegida por um dos seus peões, que nenhum peão inimigo poderá atacar.',
        },
        e2: {
          say: 'Aqui o cavalo em e5 está num posto avançado: nenhum peão preto vai conseguir expulsá-lo, porque os peões pretos das colunas d e f já passaram ou não estão mais lá. Ele vai ficar ali a partida toda.',
        },
        e3: {
          say: 'Um cavalo num posto avançado no coração do campo inimigo muitas vezes vale uma torre. Procure essas casas sempre: elas aparecem assim que o adversário avança os peões.',
        },
      },
      'securite-roi': {
        title: 'A segurança do rei',
        summary: 'Três peões intactos à frente dele, ou o ataque chega.',
        e1: {
          say: 'Um rei rocado com os três peões intactos à frente é muito difícil de atacar. É essa a formação a preservar.',
        },
        e2: {
          say: 'Cada peão que avança na frente do rei cria uma fraqueza permanente. Aqui g6 enfraqueceu as casas f6 e h6, e principalmente a grande diagonal.',
        },
        e3: {
          say: 'Uma regra simples: só avance os peões da frente do seu rei se for obrigado, ou para abrir uma casa de fuga. Cada avanço é uma porta que você abre.',
        },
        e4: {
          say: 'E a consequência: quando atacar um rei, conte os defensores. Se você tem mais peças atacando do que há defensores em volta dele, lance o ataque. Senão, melhore suas peças primeiro.',
        },
      },
    },
    finale: {
      title: 'Os finais',
      description:
        'Poucas peças, muita precisão. É aqui que se ganham as partidas iguais, e é aqui que a maioria dos jogadores de clube nunca aprendeu nada.',
      'roi-actif': {
        title: 'O rei vira uma peça',
        summary: 'A partida toda ele se escondeu. No final, vai para a linha de frente.',
        e1: {
          say: 'Enquanto há damas no tabuleiro, o rei se esconde. Assim que elas somem, tudo muda: o rei vira uma peça de ataque, mais ou menos tão forte quanto um cavalo.',
        },
        e2: {
          say: 'No final, o primeiro reflexo é sempre o mesmo: centralize o rei. Um rei no centro alcança as duas alas; um rei no canto sempre chega tarde.',
        },
        e3: {
          say: 'Caminhe com seu rei para o centro.',
          instruction: 'Avance o rei',
          hint: 'O rei dá um passo em direção ao centro.',
        },
        e4: {
          say: 'Quem esquece de ativar o rei no final perde posições perfeitamente defensáveis. É provavelmente o erro mais caro a partir de 1200 Elo.',
        },
      },
      opposition: {
        title: 'A oposição',
        summary: 'O duelo de reis que decide todo final de peões.',
        e1: {
          say: 'Dois reis frente a frente, com uma casa entre eles: isso é a oposição. E aqui está o paradoxo: quem **tem** que jogar a perde, porque é obrigado a ceder terreno.',
        },
        e2: {
          say: 'Aqui é a vez das brancas, então a oposição é das pretas. O rei branco vai ter que sair do caminho, e o rei preto vai avançar.',
        },
        e3: {
          say: 'Por isso ela é decisiva. Rei e peão contra rei: se o rei que defende mantém a oposição na frente do peão, a partida empata. Se a perde, o peão passa.',
        },
        e4: {
          say: 'A técnica para vencer: avance o **rei** antes do peão. O rei abre caminho, o peão vem atrás. Avançar o peão primeiro é o erro clássico que transforma uma vitória em empate.',
        },
        e5: {
          say: 'Lembre-se da fórmula: num final de peões, o rei vai primeiro. Sempre.',
        },
      },
      'regle-du-carre': {
        title: 'A regra do quadrado',
        summary: 'Uma olhada diz se um rei alcança um peão.',
        e1: {
          say: 'Seu peão em a2 quer virar dama. O rei preto em h4 está longe. Ele alcança? Existe um truque para responder em um segundo, sem contar.',
        },
        e2: {
          say: 'Desenhe um quadrado com um lado que vai do peão até a casa de promoção. Aqui, de a2 a a8: seis casas. O quadrado é então de seis por seis, de a2 a f8.',
        },
        e3: {
          say: 'A regra: se o rei inimigo está **dentro** desse quadrado, ou pode entrar nele, ele alcança o peão. Se está fora e é a sua vez, o peão passa.',
        },
        e4: {
          say: 'Aqui o rei preto está em h4, fora do quadrado. Se você avançar o peão, ele nunca o alcança. Uma regra geométrica, nenhum cálculo.',
        },
        e5: {
          say: 'Atenção: o quadrado encolhe a cada avanço do peão, mas um peão que sai da segunda fileira pode avançar duas casas, então nesse caso o quadrado é contado a partir da terceira fileira.',
        },
      },
      'pion-passe': {
        title: 'O peão passado',
        summary: 'Nenhum peão inimigo pode mais detê-lo. No final, vale ouro.',
        e1: {
          say: 'Um peão passado é um peão que nenhum peão inimigo pode mais deter: nem na coluna dele, nem nas vizinhas. Só lhe resta correr.',
        },
        e2: {
          say: 'No final, um peão passado obriga o adversário a prender uma peça para vigiá-lo. É uma vantagem enorme, mesmo que ele nunca vire dama.',
        },
        e3: {
          say: 'Melhor ainda: o peão passado **protegido**, apoiado por outro peão. O rei adversário não consegue nem tomá-lo nem bloqueá-lo por muito tempo.',
        },
        e4: {
          say: 'E a regra de Tarrasch, que você precisa guardar: as torres ficam **atrás** dos peões passados. Atrás do seu para empurrá-lo, atrás do peão adversário para segurá-lo.',
        },
      },
      'finales-de-tours': {
        title: 'Os finais de torres',
        summary:
          'Philidor para salvar o empate, Lucena para vencer. As duas posições para saber de cor.',
        e1: {
          say: 'Quase metade dos finais são de torres, e duas posições dão a você o essencial. Esta é a primeira, a posição de Philidor. Você defende com as pretas, com um peão a menos. Seu rei está na frente do peão. Sua torre controla a sua terceira fileira, aqui a sexta: o rei branco não consegue avançar.',
        },
        e2: {
          say: 'As brancas só tinham um jeito de progredir: avançar o peão. Mas agora o rei delas não tem mais abrigo à frente. É o sinal: sua torre deixa a sexta fileira e desce até o fundo, para dar xeques por trás.',
          instruction: 'Desça a torre até o fundo',
          hint: 'A torre desce pela coluna b, o mais longe possível do rei branco: até b1.',
        },
        e3: {
          say: 'O rei branco se aproxima e ameaça mate em a8. Sem pânico: xeque por trás.',
          instruction: 'Dê xeque na coluna f',
          hint: 'A torre desliza pela primeira fileira, de b1 a f1: xeque no rei branco.',
        },
        e4: {
          say: 'E você continua: xeque, xeque, xeque. O rei branco não tem onde se esconder, o peão agora está na frente dele, não atrás. Se ele se afasta para fugir dos xeques, o peão cai. É empate. Lembre-se: torre na sexta fileira enquanto o peão não chegou lá, e até o fundo assim que ele chegar.',
        },
        e5: {
          say: 'Segunda posição, a de Lucena. Desta vez é você quem ataca, com as brancas. Seu peão está a um passo de virar dama, com o rei na frente. Sua torre impede o rei preto de cruzar a coluna f. O problema: seu rei está preso. Se ele sai, a torre preta o persegue com xeques.',
        },
        e6: {
          say: 'A resposta se chama construir a ponte. Antes de sair com o rei, suba a torre para a quarta fileira. Mais tarde ela será um abrigo.',
          instruction: 'Suba a torre para f4',
          hint: 'A torre vai de f1 a f4, sem sair da coluna f.',
        },
        e7: {
          say: 'Agora o rei sai.',
          instruction: 'Saia com o rei para e7',
          hint: 'O rei vai para e7, ao lado do peão, que continua protegido.',
        },
        e8: {
          say: 'Xeque. Seu rei desce em direção à torre, em zigue-zague, sem nunca largar o peão.',
          instruction: 'Jogue o rei em d6',
          hint: 'Em d6, o rei ainda protege o peão em d7.',
        },
        e9: {
          say: 'Outro xeque. O zigue-zague continua.',
          instruction: 'Jogue o rei em e6',
          hint: 'Em e6, o rei ainda protege o peão em d7.',
        },
        e10: {
          say: 'Mais um. Falta só um passo.',
          instruction: 'Jogue o rei em d5',
          hint: 'O rei vai para d5. Logo atrás, a casa d4 está na fileira da sua torre.',
        },
        e11: {
          say: 'É por isso que sua torre esperava na quarta fileira. Coloque-a no meio: essa é a ponte. Protegida pelo rei, ela acaba com os xeques de vez.',
          instruction: 'Interponha a torre em d4',
          hint: 'A torre desliza de f4 a d4, entre seu rei e a torre preta.',
        },
        e12: {
          say: 'Acabaram os xeques: o peão vira dama. Lembre-se dos dois métodos. Na defesa, Philidor: torre na sexta fileira, depois até o fundo assim que o peão avança. No ataque, Lucena: torre na quarta fileira, depois o rei sai, e a torre faz a ponte.',
        },
      },
    },
    tactique: {
      title: 'A tática',
      description:
        'Os motivos que ganham material. É o capítulo que mais faz progredir abaixo de 1500: a maioria das partidas se perde por uma destas coisas.',
      'piece-en-prise': {
        title: 'A peça pendurada',
        summary: 'A causa número um de partidas perdidas. Basta um reflexo de dois segundos.',
        e1: {
          say: 'Uma peça pendurada é uma peça atacada que ninguém defende. Aqui, o peão preto em e5 é atacado pelo cavalo, e nenhuma peça preta o protege.',
        },
        e2: {
          say: 'Tome. É de graça.',
          instruction: 'Capture o peão em e5',
          hint: 'O cavalo pula de f3 para e5.',
        },
        e3: {
          say: 'É esse o reflexo a construir. Antes de **cada** lance, faça duas perguntas. Um: o que o outro lado está atacando? Dois: o que está deixando sem defesa?',
        },
        e4: {
          say: 'Mas cuidado: aqui as pretas defenderam o peão com o cavalo em c6. Tomar agora seria uma simples troca, não um presente. Uma peça atacada **e defendida** não está pendurada.',
        },
      },
      fourchette: {
        title: 'O garfo',
        summary: 'Uma peça, dois alvos. Não dá para salvar tudo.',
        e1: {
          say: 'Um garfo é uma peça atacando duas ao mesmo tempo. O cavalo é o campeão em todas as categorias, porque ele pula e é difícil vê-lo chegar.',
        },
        e2: {
          say: 'Olhe: se o cavalo chega a c7, ataca ao mesmo tempo o rei em e8 e a torre em a8.',
        },
        e3: {
          say: 'Sua vez. O cavalo agora está em b5, a um salto de c7. Coloque-o nessa casa e veja o que acontece com as pretas.',
          instruction: 'Jogue o cavalo em c7',
          hint: 'De b5 o cavalo pula para c7: xeque no rei, e a torre é atingida ao mesmo tempo.',
        },
        e4: {
          say: 'O rei preto teve que responder ao xeque: não tinha escolha, e essa é toda a força do garfo real. Enquanto se salva, ele abandona a torre. Tome.',
          instruction: 'Tome a torre em a8',
          hint: 'O cavalo em c7 vai comer a torre em a8.',
        },
        e5: {
          say: 'Esta é a outra situação: o garfo que você **sofre**. Aquele cavalo preto em c6 está a um salto de e5 e d4. Toda vez que um cavalo inimigo se aproximar das suas peças, procure as casas de onde ele poderia tocar duas delas.',
        },
        e6: {
          say: 'O garfo mais lucrativo é o que atinge o rei: o outro lado é **obrigado** a responder ao xeque, e a outra peça cai. É o que se chama garfo real.',
        },
      },
      clouage: {
        title: 'A cravada',
        summary: 'Uma peça presa na frente de outra mais valiosa não pode mais se mover.',
        e1: {
          say: 'A cravada. Uma peça está presa na frente de outra mais valiosa: se ela se move, a outra cai.',
        },
        e2: {
          say: 'Jogue o bispo em g5. Ele mira o cavalo em f6, e logo atrás desse cavalo está a dama preta em d8.',
          instruction: 'Jogue o bispo em g5',
          hint: 'O bispo de c1 sobe pela diagonal: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Aí está a cravada. O cavalo em f6 não pode mais se mover sem entregar a dama. Virou um alvo imóvel: você pode atacá-lo quantas vezes quiser, ele não vai escapar.',
        },
        e4: {
          say: 'Existem dois tipos de cravada. A **relativa**, como o cavalo na frente da dama: a peça pode se mover pelas regras, mas custa caro.',
        },
        e5: {
          say: 'E a cravada **absoluta**: quando atrás está o rei. Aí a peça não pode se mover de jeito nenhum, seria ilegal. Aqui o cavalo em c3 está cravado pela dama preta em b4.',
        },
        e6: {
          say: 'Um reflexo a adquirir: quando uma peça inimiga está cravada, ataque-a mais uma vez. Ela não pode fugir, e vai acabar caindo.',
        },
      },
      enfilade: {
        title: 'O espeto',
        summary: 'A cravada ao contrário: a peça valiosa está na frente, e precisa sair.',
        e1: {
          say: 'O espeto é a cravada invertida: a peça valiosa na frente, a menos valiosa atrás. Você ataca a primeira, ela tem que sair, e você toma a segunda.',
        },
        e2: {
          say: 'Aqui, rei preto em e8 e torre preta em d8, os dois na mesma fileira. Uma torre branca que chega a essa fileira dá xeque no rei… e mira a torre atrás dele.',
        },
        e3: {
          say: 'A mesma coisa numa linha. A torre branca em a1 mira a torre preta em d1, mas quem está atrás é o rei branco. É isso que você nunca deve deixar acontecer.',
        },
        e4: {
          say: 'Na prática, procure um espeto sempre que duas peças inimigas estiverem alinhadas: mesma fileira, mesma coluna, mesma diagonal. Crie o hábito de verificar esses alinhamentos a cada lance.',
        },
      },
      decouverte: {
        title: 'O ataque descoberto',
        summary: 'Uma peça sai da frente e revela outra. Duas ameaças num lance.',
        e1: {
          say: 'Olhe este alinhamento: a torre branca em e1, o cavalo em e5 e o rei preto em e8. Os três na coluna e.',
        },
        e2: {
          say: 'O cavalo bloqueia a linha da torre. Mas se ele sai, a torre dá xeque na hora. E o cavalo vai aonde quiser: pode ir capturar alguma coisa enquanto o outro lado cuida do xeque.',
        },
        e3: {
          say: 'Mande o cavalo para c6: ele dá xeque descoberto e ainda ataca da nova casa.',
          instruction: 'Jogue o cavalo em c6',
          hint: 'Qualquer lance de cavalo libera a coluna. Escolha um.',
        },
        e4: {
          say: 'É a tática mais lucrativa do jogo, porque só dá para responder a uma ameaça de cada vez, e um xeque sempre vem primeiro.',
        },
        e5: {
          say: 'O auge do gênero é o xeque duplo: o cavalo dá xeque **e** descobre a torre. Aí nenhuma defesa funciona. Nem capturar, nem interpor: o rei tem que se mover, e pronto.',
        },
      },
      'elimination-defenseur': {
        title: 'Eliminar o defensor',
        summary: 'Uma peça bem defendida? Comece tirando o guarda dela.',
        e1: {
          say: 'O peão em e5 é defendido pelo cavalo em c6. Então você não pode simplesmente tomá-lo. Mas o que acontece se esse cavalo desaparece?',
        },
        e2: {
          say: 'Essa é toda a ideia: em vez de atacar o alvo, você vai atrás do defensor. Sem o guarda, o alvo cai sozinho.',
        },
        e3: {
          say: 'É por isso que a Ruy López começa com o bispo em b5: ele ataca o cavalo em c6, que defende o peão em e5. É uma ameaça indireta, e molda toda a abertura.',
        },
        e4: {
          say: 'Quando uma peça inimiga bloquear você, não insista contra ela. Pergunte antes: quem a protege? E ataque esse.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Xeques, capturas, ameaças',
        summary:
          'A rotina de três perguntas que encontra os lances vencedores. Faça antes de cada lance.',
        e1: {
          say: 'Os motivos você já conhece. O difícil é enxergá-los numa partida, onde ninguém avisa que há um. Para isso existe uma rotina de três palavras: **xeques**, **capturas**, **ameaças**. Nessa ordem, do lance mais forçado ao menos forçado.',
        },
        e2: {
          say: 'Primeira palavra: xeques. Liste todos, até os que parecem bobos. Sua dama tem três: em b3, em d5 e em d8. Em d8 ela é tomada. Em b3 não ganha nada. E em d5?',
          instruction: 'Dê o xeque que ganha alguma coisa',
          hint: 'Em d5, a dama atinge o rei em g8 e, na outra diagonal, a torre em a8.',
        },
        e3: {
          say: 'O rei teve que sair. Segunda palavra: capturas. O que está atacado e sem defesa? A torre. É sua.',
          instruction: 'Tome a torre em a8',
          hint: 'A dama sobe pela diagonal, de d5 a a8.',
        },
        e4: {
          say: 'Nova posição. Faça a rotina. Xeques? Nenhum. Capturas? Também não. Resta a terceira palavra: ameaças. Procure o lance que ataca duas coisas ao mesmo tempo. Olhe o bispo e o cavalo pretos, lado a lado na mesma fileira.',
        },
        e5: {
          say: 'Um simples peão pode atacar os dois. Qual, e onde?',
          instruction: 'Ataque o bispo e o cavalo com um peão',
          hint: 'O peão de e4 vai para e5: ele atinge d6 e f6, e o peão em d4 o protege.',
        },
        e6: {
          say: 'O cavalo escapou. O bispo não podia escapar ao mesmo tempo. É seu.',
          instruction: 'Tome o bispo em d6',
          hint: 'O peão em e5 captura na diagonal, em d6.',
        },
        e7: {
          say: 'Essa é a rotina: xeques, capturas, ameaças. Primeiro as suas, depois as do outro lado. No começo é lenta. Depois de algumas semanas leva dois segundos, e você para de deixar passar garfos, a favor ou contra.',
        },
      },
      defendre: {
        title: 'Defender-se',
        summary: 'Uma peça atacada? Quatro respostas, para tentar em ordem.',
        e1: {
          say: 'O outro lado ameaça alguma coisa. Você tem quatro maneiras de responder: tomar o atacante, bloquear a linha, fugir ou contra-atacar. Tente nessa ordem. Aqui, o cavalo preto em c2 dá xeque no seu rei e ataca sua torre em a1.',
        },
        e2: {
          say: 'Primeira pergunta: dá para tomar o atacante? Se seu rei foge, a torre cai. Mas sua dama toca o cavalo.',
          instruction: 'Tome o cavalo',
          hint: 'A dama em d1 está bem ao lado do cavalo em c2.',
        },
        e3: {
          say: 'Segunda resposta: bloquear. A torre preta dá xeque pela sua primeira fileira. Você não pode tomá-la, e seu rei não tem casa. É preciso colocar uma peça no meio.',
          instruction: 'Interponha o bispo em f1',
          hint: 'O bispo de d3 volta para f1. Se a torre o toma, seu rei toma a torre.',
        },
        e4: {
          say: 'Terceira resposta: fugir. O peão em h6 ataca seu bispo em g5. Um peão vale um ponto: defender o bispo não adianta, a troca ainda custaria dois pontos. Coloque-o em segurança.',
          instruction: 'Coloque o bispo em segurança',
          hint: 'Recue o bispo, para h4 ou f4 por exemplo, ou troque-o pelo cavalo em f6. Mas não em h6: o peão de g7 o tomaria.',
        },
        e5: {
          say: 'Quarta resposta, a mais bonita: o contra-ataque. A dama preta ataca sua torre em a4. Você poderia movê-la. Mas antes procure uma ameaça maior que a dela: um xeque que também ataque outra coisa.',
          instruction: 'Contra-ataque com xeque',
          hint: 'O cavalo pula para f6: xeque no rei, e atinge a dama em d7.',
        },
        e6: {
          say: 'O rei teve que cuidar do xeque. A dama não teve tempo de tomar sua torre. É sua.',
          instruction: 'Tome a dama em d7',
          hint: 'O cavalo em f6 pula para d7.',
        },
        e7: {
          say: 'Lembre-se da ordem: tomar, bloquear, fugir, contra-atacar. E, acima de tudo, ver a ameaça antes que ela caia. É a rotina da lição anterior, voltada para o outro lado: antes de cada lance, pergunte o que ele quer fazer.',
        },
      },
      sacrifice: {
        title: 'O sacrifício',
        summary: 'Entregar material para conseguir algo melhor: tempo, linhas, um rei exposto.',
        e1: {
          say: 'Um sacrifício é entregar material de propósito para conseguir outra coisa: abrir uma linha, expor um rei, ganhar três tempos de desenvolvimento.',
        },
        e2: {
          say: 'O sacrifício clássico em f7: o bispo se entrega para arrancar o rei preto do abrigo. Três pontos por um peão, mas o rei vai parar no meio do tabuleiro.',
        },
        e3: {
          say: 'Como saber se um sacrifício é bom? Conte o que você ganha **em lances**, não em pontos. Se o outro lado precisa gastar três lances para trazer o rei de volta, você tem três lances de vantagem para trazer suas peças.',
        },
        e4: {
          say: 'Uma regra de prudência para quem está começando: só sacrifique se você enxerga a sequência até o fim. Um sacrifício que você não sabe justificar não é um sacrifício, é uma peça a menos.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — aprender, jogar e melhorar no xadrez',
    ogTitle: 'Le Coup Parfait — o xadrez, enfim explicado',
    androidApp: 'O aplicativo Android',
    privacy: 'Política de privacidade',
    deleteAccount: 'Excluir sua conta',
    installDesktop: 'Instalar no computador',
    about: 'Sobre',
    admin: 'Administração',
    friends: 'Amigos',
    analysis: 'Analisar uma partida',
    sharedAnalysis: 'Uma partida analisada',
    listen: 'Ouvir o programa',
    learn: 'Aprender',
    levelTest: 'Teste de nível',
    tier: 'Seu nível',
    principles: 'Princípios e lembrete',
    career: 'Carreira',
    leaderboard: 'Classificação',
    community: 'Comunidade',
    signIn: 'Entrar',
    correspondence: 'Correspondência',
    credits: 'Créditos e licenças',
    editor: 'Editor de posições',
    train: 'Treinar',
    study: 'Estudo',
    studies: 'Estudos',
    endgames: 'Finais',
    glossary: 'Glossário',
    opponents: 'Os adversários artificiais',
    playFriend: 'Jogar contra alguém',
    playLichess: 'Contra alguém do Lichess',
    play: 'Jogar',
    local: 'Na mesma tela',
    computer: 'Contra o computador',
    computerDesc: 'Vinte e cinco níveis, do primeiro lance ao grande mestre.',
    liveGame: 'Partida ao vivo',
    lesson: 'Sessão de aprendizado',
    watch: 'Assistir a uma partida',
    watchSomeone: 'Partida de {pseudo}',
    forgotten: 'Senha esquecida',
    elo: 'Calculadora de Elo',
    arbitration: 'Guia de arbitragem',
    tools: 'Ferramentas',
    draw: 'Sorteio',
    stakes: 'O que está em jogo nas aberturas',
    openings: 'Aberturas',
    more: 'Mais',
    settings: 'Preferências',
    puzzles: 'Táticas',
    rush: 'Puzzle rush',
    duel: 'Duelo de puzzles',
    reset: 'Nova senha',
    stats: 'Estatísticas',
    tournament: 'Torneio',
    tournaments: 'Torneios',
    computerTournament: 'Torneio contra o computador',
    verify: 'Confirmação do endereço',
    vision: 'Visão',
    lessonNotFound: 'Lição não encontrada',
  },

  crash: {
    title: 'O Le Coup Parfait não conseguiu iniciar',
    blurb: 'O próprio aplicativo teve um problema. Tentar de novo recarrega tudo.',
    retry: 'Tentar de novo',
    reference: 'Referência do incidente:',
  },

  bits: {
    challengeFrom: '{pseudo} desafia você para uma partida',
    unrecognisedFormat: 'Formato não reconhecido',
    paste: 'Colar',
    asImage: 'Imagem',
    flip: 'Girar',
    clear: 'Esvaziar',
    remove: 'Remover',
    toMove: 'Vez',
    beforeEachMove: 'Antes de cada lance',
    except: 'Exceto',
    syllabus: 'Programa',
    refresh: 'Atualizar',
    chapter: 'Capítulo',
    undo: 'Desfazer',
    options: 'Opções',
    seeMyTier: 'Ver meu nível',
    whichGames: 'Quais partidas mostrar',
    watch: 'Assistir',
    back: 'Voltar',
    startPosition: 'Posição inicial',
    aNameAndPassword: 'um nome de usuário e uma senha',
    freeNoEmail: 'grátis e sem e-mail obrigatório',
    playArrow: 'Jogar →',
    nextMove: 'Próximo lance',
    toEnd: 'Fim',
    capturedPieces: 'Peças capturadas',
    send: 'Enviar',
    goDeeper: 'Aprofundar',
    service: 'Serviço',
    load: 'Carregar',
    mainNav: 'Navegação principal',
    sections: 'Seções',
    needsAccount: 'requer uma conta',
    quickNav: 'Navegação rápida',
    secondaryLinks: 'Links secundários',
    erase: 'Limpar',
    invitation: 'Convite',
    notification: 'Notificação',
    giveUp: 'Desistir',
    reset: 'Redefinir',
    analyse: 'Análise',
    goPlay: 'Ir jogar',
    deadLinkShort: 'Link inutilizável',
    newRecord: 'Novo recorde!',
    show: 'Mostrar',
    hide: 'Ocultar',
  },

  rest: {
    boardFixSquares: 'A corrigir no tabuleiro: {cases}.',
    doorLearn: 'Aprender xadrez do zero',
    doorAnalyse: 'Analisar uma partida',
    doorComputer: 'Jogar contra o computador',
    createAccount: 'Criar uma conta',
    community: 'Comunidade',
    communityIntro:
      'Os outros jogadores e o que você faz com eles: comparar-se, reencontrar-se e ver o que suas partidas dizem do seu jogo.',
    leaderboardBlurb:
      'Quem joga aqui e em que nível. Cada ritmo tem sua classificação, e os puzzles contam à parte.',
    friendsBlurb:
      'Sua agenda: quem está online, quem desafiou você e o link de convite para quem ainda não tem conta.',
    statsBlurb:
      'O que suas partidas dizem do seu jogo: a abertura que menos rende, o ritmo que combina com você, a hora em que você joga mal.',
    serverDown: 'Não foi possível contatar o servidor.',
    changeAvatar: 'Mudar o avatar',
    pickAvatar: 'Escolher um avatar',
    yourAvatar: 'Seu avatar',
    subscribeFailed: 'Não foi possível salvar a inscrição.',
    browserRefused: 'O navegador recusou a inscrição.',
    settingNotSaved: 'A configuração não foi salva.',
    sendFailed: 'O envio falhou.',
    requestFailed: 'A solicitação falhou.',
    replayAnswer: 'Ouvir a resposta de novo',
    askPlaceholder: 'Faça sua pergunta…',
    askAboutPosition: 'Faça sua pergunta sobre esta posição',
    driverChessnutUsb: 'Chessnut por cabo',
    driverChessnutUsbModels: 'Air, Air+, Pro (experimental)',
    driverMillenniumUsb: 'Millennium por cabo',
    driverMillenniumUsbModels: 'ChessLink por USB',
    driverPegasusModels: 'detecção de presença, com LEDs',
    driverDgtModels: 'e-Board, Smart Board, USB-C (sem LEDs)',
    noBluetooth: 'Este navegador não oferece Bluetooth.',
    noHid: 'Este navegador não oferece WebHID.',
    noSerial: 'Este navegador não oferece Web Serial.',
    noStreams: 'A porta serial não permite leitura nem escrita.',
    connectFailed: 'Não foi possível conectar.',
    gattFailed: 'A conexão GATT falhou.',
    noCardChosen: 'Nenhum tabuleiro escolhido.',
    cardDisconnected: 'Tabuleiro desconectado.',
    cardDisconnectedWhy: 'Tabuleiro desconectado: {raison}',
    boardMismatch: 'O tabuleiro não corresponde à partida. Recoloque as peças no lugar.',
    levelBeginner: 'Iniciante',
    levelIntermediate: 'Intermediário',
    levelAdvanced: 'Avançado',
    copyPosition: 'Copiar a posição (Ctrl+Shift+C)',
    positionCopied: 'Posição copiada',
    copyFailed: 'Não foi possível copiar',
    clipboardRefused: 'O navegador não permitiu o acesso à área de transferência.',
    searchPlayer: 'Procurar um jogador…',
    searchPlayerAria: 'Buscar um jogador no diretório',
    nobodyByThatName: 'Ninguém com esse nome no diretório.',
    whiteToMove: 'Brancas jogam',
    blackToMove: 'Pretas jogam',
    whiteFlagged: 'Tempo esgotado: caiu a seta das brancas.',
    blackFlagged: 'Tempo esgotado: caiu a seta das pretas.',
    promotionChoice: 'Escolha da peça de promoção',
    chapterDone: 'Capítulo concluído',
    wellPlayed: 'Bem jogado',
    hideOpening: 'Ocultar o nome da abertura',
    hideOpeningTitle: 'Ocultar (dá para reativar nas configurações)',
    won: 'vitória',
    lost: 'derrota',
    drawn: 'empate',
    noResult: 'sem resultado',
    white: 'Brancas',
    black: 'Pretas',
    rowStart: 'Ver o início da fileira',
    rowNext: 'Ver o resto da fileira',
    maiaDown: 'O Maia está fora do ar.',
    engineCouldntPlay: 'O motor não conseguiu jogar. Tente de novo ou recarregue a página.',
    unreadableResponse: 'Resposta ilegível do provedor.',
    noStream: 'O provedor não enviou nenhum fluxo.',
    evalOverTime: 'Evolução da avaliação ao longo da partida',
    previousMove: 'Lance anterior',
    seeYouSoon: 'Até breve!',
    installApp: 'Instalar o aplicativo',
    theOpponent: 'o adversário',
    theComputer: 'o computador',
    justNow: 'agora mesmo',
    liveServerDown:
      'O servidor de partidas está fora do ar. Enquanto isso, jogue contra o computador.',
    explorer: 'O explorador',
    openingExplorer: 'Explorador de aberturas',
    computerTournament: 'Torneio contra o computador',
    today: 'hoje,',
    ratingCurveAria:
      'Rating {categorie}: {depart} no início, {arrivee} hoje, em {parties} partidas.',
    askEngineConfirm:
      'Pedir o melhor lance ao motor?\n\nSeu adversário será avisado no chat da partida.',
  },

  catalog: {
    setStauntonHint: 'O padrão dos torneios desde 1849.',
    setMeridaHint: 'Contornos nítidos, muito legível em tamanho pequeno.',
    setAlphaHint: 'Silhuetas maciças, sem detalhes a mais.',
    setChessnutHint: 'Sóbrio e atual.',
    setFantasy: 'Fantasia',
    setFantasyHint: 'Volumes esculpidos, sombras suaves.',
    setCeltic: 'Celta',
    setCelticHint: 'Entrelaçados e traços gravados.',
    setSpatial: 'Espacial',
    setSpatialHint: 'Formas futuristas em perspectiva.',
    setRhosHint: 'Cores chapadas, domínio público.',
    setPixelHint: 'Uma homenagem aos tabuleiros de 8 bits.',
    setLetter: 'Letras',
    setLetterHint: 'Só as iniciais: máxima legibilidade.',
    boardAurore: 'Aurora',
    boardNoyer: 'Nogueira',
    boardMarbre: 'Mármore',
    boardArdoise: 'Ardósia',
    boardMousse: 'Musgo',
    boardPapier: 'Papel',
    boardNeon: 'Neon',
    boardSepia: 'Sépia',
    matIvory: 'Marfim',
    matMarble: 'Mármore',
    matGlass: 'Vidro',
    colClassic: 'Marfim e ébano',
    colClassicHint: 'As cores de um verdadeiro jogo de torneio.',
    colPure: 'Branco e preto',
    colPureHint: 'Contraste máximo, sem ambiguidade.',
    colWood: 'Bordo e nogueira',
    colWoodHint: 'Duas madeiras, quentes.',
    colMarble: 'Mármore',
    colMarbleHint: 'Frio e mineral.',
    colTheme: 'Seguir o tema',
    colThemeHint: 'As peças assumem as cores do tabuleiro.',
    colCustom: 'Personalizado',
    colCustomHint: 'Escolha você mesmo as duas cores.',
    careerGate: 'A carreira precisa de uma conta',
    careerGateWhy:
      'Doze capítulos e um progresso que fica: não faria sentido se sumisse ao fechar a aba.',
    careerGain1: 'Suas estrelas, sua patente e suas conquistas guardadas',
    careerGain2: 'Retomar de onde parou, em qualquer aparelho',
    careerGain3: 'Um adversário ajustado ao seu nível real, capítulo após capítulo',
    tourneyGate: 'Os torneios precisam de uma conta',
    tourneyGateWhy:
      'Uma arena emparelha jogadores em várias rodadas: ela precisa encontrar você entre as partidas.',
    tourneyGain1: 'Criar uma arena e inscrever outros jogadores',
    tourneyGain2: 'Uma classificação que segue de uma rodada para a outra',
    tourneyGain3: 'Torneios individuais contra o computador, com tabela',
    friendsGate: 'A lista de amigos precisa de uma conta',
    friendsGateWhy: 'Amigos se encontram pelo nome de usuário: é preciso ter um.',
    friendsGain1: 'Desafiar alguém com um clique, sem passar por um link',
    friendsGain2: 'Ver quem está online e quem espera seu lance',
    friendsGain3: 'Um link de convite em seu nome',
    corrGate: 'A correspondência precisa de uma conta',
    corrGateWhy:
      'Uma partida que dura dias precisa reconhecer você a cada volta, senão se perde na primeira aba fechada.',
    corrGain1: 'Várias partidas em andamento, no seu ritmo',
    corrGain2: 'Um contador que diz onde é a sua vez',
    corrGain3: 'Nada para deixar aberto entre dois lances',
    statsGate: 'As estatísticas precisam de uma conta',
    statsGateWhy:
      'Elas são calculadas com suas partidas salvas: sem conta, nenhuma partida é de ninguém.',
    statsGain1: 'Sua precisão e seu rating estimado, partida após partida',
    statsGain2: 'Suas aberturas mais jogadas e seus resultados',
    statsGain3: 'A fase da partida que mais custa pontos a você',
    studiesGate: 'Os estudos precisam de uma conta',
    studiesGateWhy:
      'Um estudo é seu e se reencontra de uma sessão para outra: é preciso saber de quem é.',
    studiesGain1: 'Posições comentadas, guardadas e retomadas',
    studiesGain2: 'Suas variantes guardadas com os comentários',
    dailyGate: 'O desafio do dia precisa de uma conta',
    dailyGateWhy:
      'A mesma posição para todos, uma vez por dia: é uma sequência, e sequência se conta no tempo.',
    dailyGain1: 'Seus dias seguidos e seu recorde',
    dailyGain2: 'Os objetivos do dia e seus pontos',
    dailyGain3: 'Os puzzles comuns continuam livres e ilimitados',
  },

  announce: {
    fromTeam: 'Uma palavra da equipe',
    forYou: 'Mensagem para você',
    signed: 'de {auteur}',
    dismiss: 'Fechar esta mensagem',
  },

  admin: {
    title: 'Administração',
    tabTools: 'Ferramentas',
    halfMovesGames: '{n} partidas',
    announceSend: 'Enviar',
    notFound: 'Esta página não existe',
    tryAgain: 'Tente de novo daqui a pouco.',
    serverDown: 'Não foi possível contatar o servidor.',
    modeComputer: 'Contra o computador',
    modeTournament: 'Torneio',
    modeCorrespondence: 'Correspondência',
    paceRapid: 'Rápida',
    paceClassical: 'Clássica',
    puzzles: 'Táticas',
    statusCheckmate: 'Xeque-mate',
    statusResign: 'Abandono',
    statusTimeout: 'Tempo esgotado',
    statusStalemate: 'Afogamento',
    filterAll: 'Todos',
    filterOnline: 'On-line',
    actionImpossible: 'Ação impossível.',
    search: 'Buscar',
    online: 'online',
    gamesCount: '{n} partidas',
    password: 'Senha',
    onlineMeasure: 'On-line',
    toFix: 'A corrigir',
    recentGames: 'Últimas partidas',
    white: 'Brancas',
    black: 'Pretas',
    deleteGame: 'Excluir esta partida',
  },

  parts: {
    avatarChess: 'Xadrez',
    avatarChessHint: 'As peças do jogo, para ficar no tema.',
    avatarAnimals: 'Animais',
    avatarAnimalsHint: 'Os mais reconhecíveis em tamanho pequeno.',
    avatarCreatures: 'Criaturas',
    avatarCreaturesHint: 'Para quem prefere o imaginário.',
    avatarNature: 'Natureza',
    avatarNatureHint: 'Simples, legível, sem pretensão.',
    avatarObjects: 'Objetos',
    avatarObjectsHint: 'Um pouco de personalidade, sem mascote.',
    checkmate: 'Xeque-mate',
    gains: 'Ganha {n} pontos',
    gainsOne: 'Ganha {n} ponto',
    loses: 'Perde {n} pontos',
    losesOne: 'Perde {n} ponto',
    evenTrade: 'Troca igual',
    safeSquare: 'Casa segura',
    withCheck: ' · xeque',
    defaultVoice: 'voz padrão',
    systemDefaultVoice: 'voz padrão do sistema',
    neuralDown: 'O servidor de voz neural não responde.',
    engineSlow: 'O motor está demorando demais para iniciar.',
    engineStopped: 'Motor parado',
    engineNotStarted: 'Motor não iniciado',
    analysisCancelled: 'Análise cancelada',
    positionRejected: 'Posição inválida: o motor não consegue analisá-la.',
    iaUnreadable: 'Resposta ilegível do provedor.',
    iaNoStream: 'O provedor não enviou nenhum fluxo.',
    loading3d: 'Carregando 3D…',
    iaModelUnavailable: 'Este modelo não está disponível para sua chave. Escolha outro na lista.',
    iaKeyRefused: 'Sua chave foi recusada. Confira nas configurações.',
    iaOutOfCredit: 'Seu crédito neste provedor acabou.',
    iaNoSuchModel: 'Este modelo não existe neste provedor. Escolha outro.',
    iaTooMany: 'Pedidos demais em sequência. Espere alguns segundos.',
    iaUnreachable:
      'Serviço inacessível. Se ele roda na sua máquina, permita que responda a páginas web (variável OLLAMA_ORIGINS no Ollama).',
    iaTimeout: 'O provedor demorou demais para responder.',
    iaPickModel: 'Escolha primeiro um modelo.',
    iaEnterKey: 'Digite primeiro sua chave.',
    iaServerError: 'O provedor está com problemas (erro {code}). Tente de novo em instantes.',
    iaNoProvider: 'Nenhum provedor configurado.',
  },

  common: {
    readMore: 'Ler mais',
    moveNumber: 'Lance {n}',
    moveNumberLower: 'lance {n}',
    by: 'por {nom}',
    assistant: 'Assistente',
    evaluation: 'Avaliação: {valeur}',
    minutes: '{n} min',
    minutesPlusSeconds: '{min} min + {s} s',
    seconds: '{n} s',
    gamesShort: '{n} p.',
    white: 'Brancas',
    black: 'Pretas',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Rápida',
    classical: 'Clássica',
    correspondence: 'Correspondência',
    puzzle: 'Táticas',
    versus: 'contra {nom}',
    loading: 'Carregando…',
    error: 'Erro',
    retry: 'Tentar de novo',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    close: 'Fechar',
    save: 'Salvar',
    back: 'Voltar',
    next: 'Próximo',
    previous: 'Anterior',
    copy: 'Copiar',
    copied: 'Copiado!',
    share: 'Compartilhar',
    yes: 'Sim',
    no: 'Não',
    of: 'de',
    you: 'Você',
    computer: 'Computador',
    guest: 'Convidado',
    anonymous: 'Anônimo',
  },
}
