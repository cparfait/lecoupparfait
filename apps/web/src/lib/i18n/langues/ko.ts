/**
 * 한국어 — le coréen.
 *
 * Traduction en cours : le menu, l'accueil, les réglages, l'inscription et la
 * partie. Le reste remonte à l'anglais, clé par clé ; `check:langues` mesure
 * ce qui manque.
 *
 * Les phrases qui portent un nombre évitent l'accord (« coups : {n} ») dans les
 * langues à plusieurs pluriels : `t()` ne choisit pas de forme plurielle.
 */

import type { Traduction } from '../dictionary.ts'

export const ko: Traduction = {
  nav: {
    today: '오늘',
    me: '나',
    everything: '그 밖의 모든 것',
    everythingHint: '하고 싶은 일에 따라 정리한 앱 전체',
    restOfSection: '{rubrique} 메뉴의 다른 페이지',
    home: '홈',
    play: '대국',
    career: '커리어',
    careerHint: '첫 수부터 첫 완승까지, 열두 개의 장',
    puzzles: '퍼즐',
    openings: '오프닝',
    endgames: '엔드게임',
    analysis: '분석',
    vision: '보드 시야',
    glossary: '용어집',
    glossaryIntro:
      '쉬운 말로 설명한 용어 {n}개: 규칙, 기물 가치, 대국 단계, 그리고 코치가 내 대국에서 알아보고 이름 붙일 수 있는 패턴. 그중 {illustres}개는 보드로 볼 수 있으며 이름에 점이 있습니다. 단어 오른쪽의 스피커가 설명을 읽어 줍니다.',
    famRegles: '규칙',
    famPieces: '기물과 전력',
    famPhases: '대국 단계',
    famEvaluation: '평가와 플레이',
    famMotifs: '전술 모티프',
    leaderboard: '순위표',
    friends: '친구',
    editor: '편집기',
    studies: '연구',
    settings: '설정',
    signIn: '로그인',
    signUp: '계정 만들기',
    signOut: '로그아웃',
    menu: '메뉴',
    community: '커뮤니티',
    tools: '도구',
    more: '더보기',
    moreHint: '커뮤니티, 도구, 계정, 설정',
    account: '계정',
    about: '소개',
    credits: '출처 및 라이선스',
    installDesktop: '컴퓨터에 설치',
    privacy: '개인정보',
    admin: '관리',
    updatesAvailable: '업데이트 {n}개',
    vsComputer: '컴퓨터와 대국',
    vsFriend: '상대와 대국',
    lichess: 'Lichess 플레이어와 두기',
    localGame: '한 화면에서 둘이',
    correspondence: '내 통신 대국',
    tournaments: '토너먼트',
    watch: '대국 관전',
    lessons: '안내 레슨',
    palier: '내 수준',
    principes: '원칙과 점검표',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: '오늘의 도전',
    analyseGame: '대국 분석',
    stats: '통계',
    myProfile: '내 프로필',
    clock: '체스 시계',
    eloCalculator: 'Elo 계산기',
    draw: '추첨',
    arbiter: '심판 요약표',
    vsComputerHint: '20개 레벨, 7가지 성격',
    vsFriendHint: '링크로, 또는 한 수에 며칠씩',
    lichessHint: '언제든 진짜 상대와',
    localGameHint: '두 사람, 기기 하나',
    clockHint: '실제 보드에서 쓰는 대국 시계',
    eloCalculatorHint: '토너먼트로 얻거나 잃는 점수',
    drawHint: '색, 대진, 순서',
    arbiterHint: '자주 다투는 규칙을 한 페이지에',
    correspondenceHint: '내 차례를 기다리는 대국',
    tournamentsHint: '아레나: 원할 때 들어오고 나가기',
    leaderboardHint: '누가 얼마나 잘 두는지',
    friendsHint: '내 연락처와 받은 도전',
    statsHint: '내 대국이 말해 주는 것',
    watchHint: '진행 중인 대국',
    lessonsHint: '레슨 {n}개, 기초부터 레퍼토리까지',
    palierHint: '내 수준에서 점수를 잃는 이유',
    principesHint: '매 수 전 점검표와 원칙',
    openingsHint: '이름 있는 오프닝 3,810개',
    endgamesHint: '정리된 포지션 3,568개',
    visionHint: '한눈에 칸 이름 말하기',
    glossaryHint: '쉽게 설명한 용어',
    puzzlesHint: '내 수준에 맞는 전술',
    puzzleRushHint: '시간 안에 최대한 많이',
    puzzleDuel: '퍼즐 대결',
    puzzleDuelHint: '친구와 3분 대결',
    dailyChallengeHint: '모두에게 같은 포지션',
    analyseGameHint: '한 수씩, 이유와 함께',
    studiesHint: '주석을 단 내 포지션',
    editorHint: '포지션 만들기',
    levelTest: '레벨 테스트',
    levelTestHint: '6분이면 내 위치를 알 수 있어요',
    firstWin: '첫 승리',
    firstWinHint: '두면서 배우는 기물과 체크메이트',
    progress: '실력 향상',
    listen: '과정 듣기',
    listenHint: '소리 내어 읽어 주는 레슨',
    groupLearn: '배우기',
    groupTrain: '연습',
    groupReference: '참고 자료',
  },

  home: {
    statsLevels: '단계의 상대, Elo {min}~{max}',
    statsTablebase: '기물까지: 완벽히 풀린 엔드게임',
    heroSubtitle:
      '수만 알려 주지 않고 **이유**까지 설명하는 엔진. 길을 안내하는 목소리. 그리고 영원히 무료.',
    badge: '100% 무료 · 오픈 소스 · 광고 없음',
    heroTitleTop: '체스,',
    heroTitleBottom: '드디어 이해되다.',
    noSignup: '가입하지 않아도 두고 배울 수 있어요.',
    accountBefore: '계정은 —',
    accountLink: '무료, 사용자 이름과 비밀번호만',
    accountAfter: '— 오늘의 도전, 연속 기록, 제한 시간별 레이팅, 대국 기록을 더해 줍니다.',
    goFurther: '더 나아가기',
    statsPuzzles: '개의 퍼즐',
    statsOpenings: '개의 오프닝',
    startTitle: '어디서 시작할까요?',
    discoverTitle: '체스가 처음이에요',
    discoverHint: '첫 레슨 · {lecon} · {minutes}분',
    discoverWin: '첫 대국에서 이기기',
    resumeTitle: '이어서 하기',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: '이미 둘 줄 알아요',
    knowHint: '레벨 테스트 · 포지션 {n}개',
    playTitle: '그냥 두고 싶어요',
    playHint: '컴퓨터와 대국 · {n}개 레벨 · 계정 불필요',
    catalogTitle: '몇 년 동안 성장하기에 충분해요',
    dailyNeedsAccount: '무료 계정이 필요해요. 연속 일수를 기록합니다',
  },

  colonne: {
    metaTitle: '오늘',
    metaDesc: '내 수준에 맞춘 짧은 연습 여덟 개. 끝에 이르면 폰이 퀸이 됩니다.',
    avance: '{total}칸 중 {n}칸',
    debutTitre: '여덟 칸.',
    debutPhrase: '끝에 이르면 폰이 퀸이 됩니다.',
    resteTitre: '{n}칸 남았습니다.',
    resteTitreUne: '한 칸 남았습니다.',
    restePhrase: '그러면 폰이 퀸이 됩니다.',
    finiTitre: '퀸!',
    finiPhrase: '다음 파일은 내일 기다립니다.',
    commencer: '시작',
    continuer: '계속',
    encore: '한 파일 더',
    jouerPartie: '대국하기',
    choisir: '직접 고르기',
    aide: '도와주세요',
    aideCoup: '수 보기',
    juste: '바로 그겁니다.',
    justeMat: '체크메이트.',
    rate: '그 수가 아닙니다. 더 찾아보세요.',
    suite: '좋습니다. 이제는요?',
    serie: '{n}일 연속.',
    serieUne: '연속 기록 첫날.',
    visiteurTitre: '체스, 하루 여덟 칸.',
    visiteurPhrase: '둘 줄 모르세요? 첫 승리까지 5분이면 됩니다.',
    visiteurDebuter: '시작하기',
    visiteurReprendre: '이어서 하기',
    visiteurSait: '이미 둘 줄 알아요',
    q: {
      mat: '메이트로 가는 길을 찾으세요.',
      matUn: '1수 메이트.',
      matDeux: '2수 메이트.',
      prise: '무엇을 잡을 수 있을까요?',
      dame: '폰이 퀸이 될 수 있습니다.',
      roque: '킹을 안전하게: 캐슬링하세요.',
      passant: '앙파상으로 폰을 잡으세요.',
      double: '한꺼번에 둘을 공격하세요.',
      clouage: '나이트를 퀸 앞에서 핀하세요.',
      decouverte: '기물 하나를 움직이면 다른 기물이 체크합니다.',
      parade: '체크! 길을 막으세요.',
      saut: '나이트로 뛰어넘으세요.',
      centre: '폰으로 중앙을 차지하세요.',
      sortie: '비숍을 꺼내세요.',
      gagnant: '최선의 수를 찾으세요.',
      erreur: '놓쳤던 수입니다. 이제는요?',
    },
  },

  ecrans: {
    quetes: '오늘의 퍼즐과 퀘스트',
    theme: '테마 대국',
    apprendre: '배우기',
    lecons: '레슨',
    programme: '프로그램',
    principes: '원칙',
    lexique: '용어집',
    puzzles: '퍼즐',
    monNiveau: '내 수준으로',
    defi: '오늘의 퍼즐',
    rush: '시간 도전',
    duel: '대결',
    vision: '칸 찾기',
    ouvertures: '오프닝',
    explorer: '탐색',
    reviser: '내 오프닝 복습',
    idees: '아이디어',
    finales: '엔드게임',
    carriere: '커리어',
    quelquun: '누군가와',
    unAmi: '친구',
    surLichess: 'Lichess에서',
    correspondance: '통신 대국',
    memeEcran: '이 화면에서',
    tournois: '토너먼트',
    arenes: '아레나',
    enDirect: '실시간 대국',
    progres: '내 발전',
    palier: '내 단계',
    erreurs: '내 실수',
    coach: '내 코치',
    chiffres: '내 기록',
    analyse: '분석',
    unePartie: '대국',
    unePosition: '포지션',
    etudes: '내 연구',
    amis: '친구',
    mesAmis: '내 친구',
    classement: '순위표',
    pendule: '체스 시계',
  },

  moi: {
    chercher: '앱에서 검색',
    rien: '그런 이름은 없습니다.',
    title: '나',
    metaDesc: '나의 날들, 수준, 대국, 친구.',
    visiteur: '나',
    jours: '최근 {n}일',
    joursFaits: '{n}일 중 {faits}일 둠',
    legende: '폰: 둔 날. 퀸: 파일을 끝낸 날.',
    compte: '계정을 만들면 날짜 기록과 대국이 보관됩니다.',
    creer: '계정 만들기',
    parties: '내 대국',
    erreurs: '복습할 내 실수',
    amis: '내 친구',
    chiffres: '내 기록',
    analyser: '대국 분석',
    reste: '그 밖의 모든 것',
    reglages: '설정',
  },

  jouerNu: {
    niveauSur: '{total}단계 중 {n}단계',
    moinsFort: '더 약하게',
    plusFort: '더 강하게',
    sansPendule: '시계 없음',
    minutes: '{n}분',
    pendule: '체스 시계',
    jouer: '대국',
    quelquun: '누군가와 두기',
    reprendre: '내 대국 이어 하기',
    regler: '색, 도움말 고르기…',
    autres: '다른 방법으로 두기',
  },

  debut: {
    accueilTitre: '첫 대국에서 이기기.',
    accueilPhrase: '처음이세요? 완벽합니다. 함께 시작하겠습니다.',
    commencer: '시작하기',
    saitDeja: '이미 둘 줄 알아요',
    chemin: '단계 {n} / {total}',
    etoiles: '모을 별: {cases}',
    montre: '보여 주기',
    bravo: '잘했습니다!',
    pat: '상대 킹이 갇히지만 공격받지 않으니 무승부입니다. 다른 수를 찾아보세요.',
    tourPerdue: '조심하세요, 상대 킹이 룩을 잡습니다. 다른 수를 찾아보세요.',
    pasMat: '아직입니다. 달아날 수 있습니다. 다른 수를 찾아보세요.',
    finTitre: '체크메이트!',
    finPhrase: '첫 승리.',
    vraiePartie: '온전한 대국 두기',
    lecons: '레슨 보기',
    recommencer: '다시 시작',
    tour: {
      titre: '룩',
      phrase: '곧게 갑니다. 별을 모으세요!',
    },
    fou: {
      titre: '비숍',
      phrase: '대각선으로 미끄러집니다.',
    },
    dame: {
      titre: '퀸',
      phrase: '곧게도 대각선으로도: 가장 강합니다.',
    },
    cavalier: {
      titre: '나이트',
      phrase: '뛰어넘습니다. 두 칸, 그리고 옆으로 한 칸.',
    },
    roi: {
      titre: '킹',
      phrase: '한 번에 한 칸. 지켜 줘야 합니다.',
    },
    pion: {
      titre: '폰',
      phrase: '곧게 나아가고 비스듬히 잡습니다. 끝에 이르면 퀸이 됩니다!',
    },
    mat: {
      titre: '체크메이트',
      phrase: '룩 하나가 킹의 길을 막고 있습니다. 다른 룩으로 공격하세요!',
    },
    victoire: {
      titre: '내 차례',
      phrase: '킹만 남았습니다. 룩을 번갈아 써서 가장자리로 모세요.',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · {niveau}번',
  },

  credits: {
    title: '출처 및 라이선스',
    engines: '엔진과 규칙',
    datasets: '데이터',
    assets: '그래픽과 소리',
    libraries: '라이브러리',
    intro:
      'Le Coup Parfait는 다른 사람들의 자유로운 작업 없이는 없었을 거예요. 아래의 모든 것은 라이선스에 따라 사용했고, 이 페이지도 그 일부예요. 여러 라이선스가 출처 표시를 분명히 요구해요.',
    licenceTitle: 'Le Coup Parfait의 라이선스',
    licenceBefore: 'Le Coup Parfait의 라이선스는',
    licenceStrong: 'GNU Affero General Public License v3 이상',
    licenceAfter:
      '이에요. 우연한 선택이 아니에요. Stockfish는 GPL이고, 이를 포함하는 저작물은 호환되는 라이선스를 써야 해요. AGPL은 온라인 서비스에 결정적인 조항을 더해요. 수정판을 호스팅하는 사람은 소스 코드를 공개해야 해요.',
    licenceConcretely:
      '실제로는 쓰고, 고치고, 친구들을 위해 호스팅하고, 다시 배포할 수 있어요. 의무는 하나, 다음 사람도 똑같이 할 수 있게 하는 거예요.',
    nonCommercialBefore: '다음 라이선스의 기물 세트는',
    nonCommercialAfter:
      '(비상업용) 아무리 아름다워도 일부러 뺐어요. 그 조항이 자유로운 재배포를 불가능하게 만들기 때문이에요.',
    moreAboutProject: '프로젝트 더 알아보기',
    by: '제작: {auteur}',
    librariesCount: '앱에 포함된 라이브러리 {n}개.',
  },

  play: {
    title: '대국',
    vsComputer: '컴퓨터와 대국',
    vsComputerBlurb: '첫 수를 두는 사람부터 그랜드마스터까지, 단계별 상대.',
    vsFriend: '상대와 대국',
    vsFriendBlurb: '링크를 만들어 보내면 대국이 시작됩니다.',
    localGame: '같은 화면',
    localBlurb: '두 사람, 기기 하나.',
    watchGame: '대국 관전',
    watchBlurb: '진행 중인 대국을 한 수씩 따라가세요.',
    correspondence: '통신 대국',
    correspondenceShort: '며칠에 걸쳐, 시간이 날 때 한 수씩',
    correspondenceBlurb: '며칠에 걸쳐, 시간이 날 때 한 수씩.',
    arena: '아레나',
    arenaBlurb: '마음대로 들어오고 나가는 토너먼트.',
    lobbyIntro: '내 속도로 연습하려면 컴퓨터와, 즐기려면 친구와, 또는 한 화면에서 둘이.',
    vsComputerDetail: '20개 레벨 · 7가지 성격 · Elo 100~3200',
    vsFriendDetail: '한 수에 15초부터 14일까지 · 링크 또는 친구',
    correspondenceDetail: '시간이 날 때 한 수 · 한 수에 1~14일',
    localDetail: '원하면 매 수마다 보드가 돌아갑니다',
    arenaDetail: '원할 때 오고, 원할 때 나가요',
    watchDetail: '진행 중인 대국을 한 수씩 관전',
    opponentsHint: '저마다 정말 다르게 둡니다. 수를 고를 때 좋아하는 쪽으로 기울거든요.',
    allPortraits: '모든 초상',
    white: '백',
    black: '흑',
    timeControl: '제한 시간',
    start: '대국 시작',
  },

  computer: {
    back: '모드 선택으로 돌아가기',
    intro: '{n}개 레벨, {p}가지 성격. 나보다 조금 강한 상대를 고르세요.',
    badFen: '이 포지션은 둘 수 없습니다.',
    badFenHint: '킹이 없거나 한쪽이 이미 체크 상태일 수 있습니다. 대국은 정상적으로 시작됩니다.',
    resume: '진행 중인 대국이 있어요',
    resumeDetail: '상대 {moteur}, 레벨 {niveau} · {couleur} · 반수 {coups}개, {depuis}.',
    forget: '잊기',
    step1: '누구와 둘까요?',
    opponentGroup: '상대',
    noneBeaten: '아직 이긴 레벨이 없어요. 첫 레벨부터 시작하세요. 상대도 함께 배웁니다.',
    bestBeaten: '이긴 최고 레벨:',
    winsOf: '{parties}국 중 {victoires}승.',
    oneWinOf: '{parties}국 중 {victoires}승.',
    nextToBeat: '다음 목표, 레벨 {niveau}에 도전',
    playStyle: '플레이 스타일',
    styleHuman: '사람 같은 상대(Maia)',
    styleHumanHint: '실제 대국 수백만 판으로 학습한 신경망',
    styleEngine: '엔진(Stockfish)',
    styleEngineHint: '세계 최강을 선택한 레벨로 낮춘 상대',
    styleHumanNote: 'Maia는 그 수준의 사람들이 실제로 하는 실수를 합니다.',
    styleEngineNote: 'Stockfish는 정확하게 두다가 갑자기 약한 수를 둡니다.',
    styleOutOfRange:
      'Maia는 {min}~{max} Elo 사람들의 대국으로 배웠고 그 밖에서는 두지 않아요. 레벨 {niveau}에서는 Stockfish가 둡니다. Maia와 두려면 레벨 {premier}~{dernier} 중에서 고르세요.',
    step2: '내 색과 제한 시간',
    yourColour: '내 색',
    colour: '색',
    whiteStarts: '백이 먼저 둡니다. 배우려면 번갈아 두세요.',
    randomColour: '무작위 색',
    step3: '대국 중',
    ratedNeedsAccount: '계정이 필요합니다. 레이팅은 계정에 기록됩니다.',
    ratedHint: '결과가 이 제한 시간의 레이팅에 반영됩니다. 대신 무르기, 힌트, 해설은 없습니다.',
    commentaryEach: '모든 수 해설',
    commentaryRated: '레이팅 대국에서는 쓸 수 없습니다. 해설이 최선의 수를 보여 주기 때문입니다.',
    commentaryHint:
      '내 수의 가치, 최선의 선택지와 이유를 소리 내어 읽어 줍니다. 처음 시작할 때 추천합니다.',
    commentaryOpponent: '상대의 수도 해설',
    commentaryOpponentHint: '해설이 두 배. 두기보다 대국을 파헤칠 때 좋습니다.',
    summaryRated: '레이팅 대국',
    summaryCoach: '코치 켜짐',
    summaryPlain: '해설 없음',
    engineLoading: '엔진 불러오는 중…',
    thinking: '생각 중…',
    engineLevel: '레벨 {niveau}',
    backToGame: '대국으로 돌아가기',
    continuePlays: '계속 — {adversaire} 차례',
    reviewingGame: '대국을 다시 보는 중입니다. 아무것도 지워지지 않습니다.',
    reviewingMove: '대국을 다시 보는 중입니다 — {coup}번째 수. 아무것도 지워지지 않습니다.',
    shouldHavePlayed:
      '{joue} 대신 {conseille}(을)를 두어야 했습니다. 파란 화살표는 이전 포지션의 수이며, 지금 둘 수가 아닙니다.',
    enginePreferred:
      '괜찮은 수입니다. 엔진은 {conseille}(을)를 조금 더 좋게 봤습니다. 파란 화살표는 이전 포지션의 수이며, 지금 둘 수가 아닙니다.',
    gameOptions: '대국 옵션',
    yourMove: '내 수',
    advisedMove: '추천 수({rang}순위)',
    evaluation: '평가: {score}.',
    expectedLine: '예상되는 진행: {coups}.',
    engineTop: '이 깊이에서 엔진이 첫째로 꼽는 수입니다.',
    hintFailed: '지금은 힌트를 계산할 수 없습니다.',
    hintTitle: '엔진에게 최선의 수 묻기',
    undoTitle: '내 마지막 수와 컴퓨터의 응수를 되돌립니다',
    undoAria: '내 마지막 수 무르기',
    backToChapter: '{n}장으로 돌아가기',
    backToTournament: '토너먼트로 돌아가기',
    otherSession: '다른 훈련',
    usedHint:
      '힌트를 요청했습니다. 레이팅, 커리어, 오늘의 과제에 들어가지 않지만 잃는 것도 없습니다.',
    usedTakeback:
      '수를 물렀습니다. 레이팅, 커리어, 오늘의 과제에 들어가지 않지만 잃는 것도 없습니다.',
    ratedAnnounceFailed: '이 대국은 레이팅에 반영되지 않습니다',
    ratedAnnounceFailedHint:
      '서버가 선언을 기록하지 못했어요. 대국이 인정되도록 돌아가서 다시 시작하세요.',
    unratedNoOpponent: '상대의 공개된 레이팅이 없습니다.',
    unratedUnverifiable: '시간승이나 컴퓨터의 기권승은 체스판에 드러나지 않아 확인할 수 없어요.',
    unratedSetupPosition: '초기 포지션에서 시작하지 않았습니다.',
    unratedNotAnnounced: '시작 전에 등록되지 않았습니다. 설정 화면에서 다시 시작하세요.',
    unratedMismatch: '등록 내용과 다릅니다. 레벨, 시간 또는 색이 바뀌었습니다.',
    unratedTooFast: '실제로 두었다고 보기에는 너무 빨랐습니다.',
    unratedTooShort: '반수로 열 수가 안 됩니다.',
    unratedTooSoon: '레이팅 대국은 1분에 한 판만 가능합니다.',
    unratedOpponentMoves: '받은 수가 서버가 둔 수와 다릅니다. 대국은 기록에 남습니다.',
    ratedServerLost:
      '서버가 더 이상 응답하지 않습니다. 대국은 계속되지만 레이팅에 반영되지 않습니다.',
    unratedUnavailable: '레이팅 서비스를 쓸 수 없었습니다. 대국은 저장되었습니다.',
    unratedUnknown: '서버가 반영하지 않았습니다.',
    tcMinutes: '{m}분',
    tcUnlimited: '무제한',
    tcHelp3: '각자 3분, 추가 시간 없음. 순발력을 위한 대국입니다.',
    tcHelp5: '각자 5분, 추가 시간 없음.',
    tcHelp5i3: '처음 5분, 한 수마다 3초 추가.',
    tcHelp10: '각자 10분: 배우기에 알맞은 속도입니다.',
    tcHelp10i5: '처음 10분, 한 수마다 5초 추가.',
    tcHelp15i10: '15분, 한 수마다 10초: 계산할 시간이 있습니다.',
    tcHelp30: '각자 30분, 제대로 긴 대국을 위해.',
    tcHelpNone: '시계 없음. 필요한 만큼 생각하세요.',
    opponentStrength: '≈ {elo} Elo · 레벨 {n}/{total}',
    ladderLabel: '상대 레벨 선택, 1~{n}',
    ladderCard: '레벨 {n}, {nom}, 약 {elo} Elo',
    ladderLevel: '레벨 {n}',
    ladderBeaten: '이미 이김',
    ladderTier: '“{palier}” 단계. 내 수준을 모르겠나요?',
    ladderTest: '레벨 테스트가 알려 줍니다',
    sessionToggle: '주제 훈련',
    sessionHint: '시작할 때 주제를 알려 주고, 끝나면 어디서 나왔는지 정리합니다.',
    sessionRated: '레이팅 대국에서는 쓸 수 없습니다. 훈련은 연습입니다.',
    leaveTitle: '진행 중인 대국에서 나갈까요?',
    leaveHint: '설정으로 돌아가 새 대국을 시작할 수 있습니다.',
    leaveAction: '대국 나가기',
    sessionThemes: '“{palier}” 단계의 주제',
    ratedSession: '주제 연습 중에는 쓸 수 없어요. 이건 연습이에요.',
    summarySession: '“{theme}” 연습',
  },

  live: {
    errors: {
      tooFast: '한 번에 너무 많은 동작입니다. 잠시 기다리세요.',
      missingSlug: '대국 번호가 없습니다.',
      linkUsed: '이미 끝난 대국의 링크입니다. 새 대국을 만드세요.',
      serverFull: '서버가 이미 최대한 많은 대국을 열고 있습니다. 잠시 후 다시 시도하세요.',
      tooManyRooms: '열린 대국이 너무 많습니다. 하나를 끝낸 뒤 새로 만드세요.',
      notAPlayer: '이 대국의 참가자가 아닙니다.',
      notPlaying: '진행 중인 대국이 아닙니다.',
      notYourTurn: '내 차례가 아닙니다.',
      flagged: '시간 초과입니다.',
      illegal: '둘 수 없는 수입니다.',
      unknown: '서버가 요청을 거부했습니다.',
    },
    connecting: '대국에 연결하는 중…',
    gameLabel: '대국 {slug}',
    serverDown: '대국 서버에 연결할 수 없습니다',
    serverDownHint:
      '실시간 서비스가 응답하지 않습니다. 그동안 컴퓨터와 두세요. 브라우저만으로 작동합니다.',
    reconnecting:
      '연결이 끊겨 다시 연결하는 중입니다. 자리는 유지됩니다. 상대가 기다리고 있을 때만 패배하며, 제한 시간의 절반이 지나기 전에는 패배하지 않습니다.',
    waitingPlayer: '대기 중…',
    disconnected: '연결 끊김',
    reviewOver: '이전 수를 보고 있습니다. 대국이 끝났으니 천천히 보세요.',
    reviewLive: '이전 수를 보고 있습니다. 시계는 계속 갑니다.',
    backToLive: '현재 국면으로 돌아가기',
    hintFailed: '지금은 힌트를 계산할 수 없습니다.',
    hintAlreadyTold: '상대는 이미 알고 있습니다. 힌트를 하나 더 요청하세요.',
    hintWillTell: '엔진에 최선의 수를 물어봅니다. 상대에게 알려집니다.',
    hintAria: '힌트 요청',
    resignConfirm: '기권할까요?',
    resignAria: '기권하기',
    drawOffered: '상대가 무승부를 제안했습니다.',
    drawOfferedHint: '아래에서 수락하거나 거절하세요.',
    chat: '채팅',
    chatDialog: '대국 채팅',
    chatClose: '채팅 닫기',
    chatEmpty: '상대에게 인사해 보세요.',
    messageActions: '{nom}님 신고 또는 차단',
    report: '신고',
    reported: '신고됨',
    block: '{nom}님 차단',
    reportedToast: '메시지를 신고했습니다. 감사합니다. 관리자가 확인합니다.',
    reportFailed: '신고를 보내지 못했습니다. 다시 시도하세요.',
    blockedToast: '이제 {nom}님의 메시지가 보이지 않습니다.',
    blockedLine: '{nom}님을 차단했습니다. 메시지가 숨겨집니다.',
    unblock: '차단 해제',
    chatPlaceholder: '메시지…',
    chatAria: '채팅 메시지',
    chatSend: '보내기',
    waitingOpponent: '상대를 기다리는 중…',
    waitingOpponentHint: '이 페이지 주소를 공유하세요. 상대가 오면 바로 시작합니다.',
    copyLink: '링크 복사',
    coachPanel: '코치',
    aboutMove: '{coup} 관련 ·',
  },

  appariement: {
    row: '상대 찾기',
    rowDetail: '지금 같은 제한 시간을 찾는 사람과 두기. 링크는 필요 없어요.',
    rowImpossible: '검색은 실시간이에요. 분 단위 제한 시간을 고르세요.',
    title: '상대 찾기',
    intro: '제한 시간을 고르면 같은 것을 찾는 첫 번째 사람과 두게 돼요.',
    timeControl: '찾을 제한 시간',
    categoryNote: '{categorie}. 둘 다 로그인했다면 레이팅 대국, 아니면 친선 대국이에요.',
    search: '찾기',
    back: '뒤로',
    searching: '상대를 찾는 중…',
    searchingHint: '제한 시간 {cadence}. 오래 기다릴수록 허용되는 레이팅 차이가 커져요.',
    elapsed: '대기: {duree}',
    cancel: '취소',
    found: '상대를 찾았어요: {pseudo}',
    errors: {
      badTimeControl: '이 제한 시간은 빠른 매칭에서 쓸 수 없어요.',
      queueFull: '지금 찾는 사람이 너무 많아요. 잠시 뒤 다시 시도하세요.',
      replaced: '검색이 다른 탭으로 옮겨졌어요.',
    },
  },

  lichess: {
    title: 'Lichess에서 대국',
    intro: '이 보드를 떠나지 않고 진짜 상대와 둡니다.',
    blurb: '무료 Lichess 계정으로 언제든 진짜 상대와 둡니다.',
    detail: '10~30분 · 친선 또는 레이팅',
    link: '내 Lichess 계정 연결',
    linkHint: 'Lichess는 무료이고 광고가 없습니다. 허락은 한 번만 묻습니다.',
    signUp: '아직 계정이 없나요? 만들기',
    linkedAs: '{pseudo} 계정에 연결됨',
    unlink: '연결 해제',
    linkErrors: {
      refusee: '접근을 거부했습니다. 계정이 연결되지 않았습니다.',
      echec: '연결하지 못했습니다. 다시 시도하세요.',
      expiree: '허가가 만료되었습니다. 계정을 다시 연결하세요.',
      appli: '계정을 연결하려면 앱을 업데이트하세요.',
    },
    ongoing: '진행 중인 내 대국',
    stakes: '대국 종류',
    ratedHint: 'Lichess 레이팅에 반영됩니다.',
    noHelp: '코치도 힌트도 없습니다. Lichess의 규칙입니다.',
    searchErrors: {
      reseau: 'Lichess가 응답하지 않습니다. 연결을 확인하세요.',
      attendre: 'Lichess가 잠시 멈춰 달라고 합니다. 1분 뒤 시도하세요.',
      refus: 'Lichess가 검색을 거부했습니다. 다른 대국이 진행 중일 수 있습니다.',
      personne: '지금은 상대가 없습니다. 다시 시도하거나 시간을 바꾸세요.',
    },
    newSearch: '새 검색',
    notFound: '이 대국은 여기서 둘 수 없습니다.',
    firstMove: '내 차례: 곧 두세요',
    reconnecting: 'Lichess에 다시 연결하는 중…',
    moveFailed: '수가 전달되지 않았습니다. 다시 두세요.',
    actionFailed: 'Lichess가 받아들이지 않았습니다. 다시 시도하세요.',
    claimWin: '승리 요청',
    abort: '대국 취소',
    aborted: '대국이 취소되었습니다. 불이익은 없습니다.',
  },

  friendGame: {
    title: '다른 사람과 두기',
    spectating: '이 대국을 관전하고 있습니다. 채팅은 할 수 있지만 둘 수는 없습니다.',
    spectatingWithOthers:
      '이 대국을 {n}명이 관전하고 있습니다. 채팅은 할 수 있지만 둘 수는 없습니다.',
    introLive: '시간을 고른 뒤 링크를 보내거나 연락처의 사람에게 도전하세요.',
    introDays: '{jours}일에 한 수. 대국이 기다릴 수 있도록 두 사람 모두 계정이 필요합니다.',
    introOneDay: '하루에 한 수. 대국이 기다릴 수 있도록 두 사람 모두 계정이 필요합니다.',
    timeControl: '제한 시간',
    timeControlHint: '‘3 | 2’는 처음에 3분, 한 수마다 2초 추가라는 뜻입니다.',
    orOverDays: '또는 며칠에 걸쳐',
    daysShort: '통신',
    dayUnit: '{n}일',
    sendLink: '대국 링크 보내기',
    sendLinkDetail: '누구와도 둘 수 있습니다. 상대는 계정 없이 클릭만 하면 됩니다.',
    sendLinkImpossible: '여러 날에 걸쳐 두려면 내 목록에서 상대를 골라야 합니다.',
    inviteSomeone: '누군가 초대하기',
    inviteSomeoneDetail: '초대 링크를 보내세요. 가입하면 바로 친구가 됩니다.',
    signInToChallenge: '로그인하고 친구에게 도전',
    signInToChallengeDetail: '계정 없이도 링크 대국은 잘 되지만 친구 목록은 없습니다.',
    yourFriends: '내 친구',
    nobodyYet: '아직 없음',
    manageBook: '목록 관리',
    emptyBookBefore: '목록이 비어 있습니다. 초대 링크를 보내거나',
    emptyBookLink: '사용자 이름으로 찾아보세요',
    emptyBookAfter: '(이미 가입한 경우).',
    online: '온라인',
    offline: '오프라인',
    challenge: '도전',
    yourColour: '내 색',
    colourRandom: '무작위',
    colourWhite: '백',
    colourBlack: '흑',
    colourNote: '상대는 다른 색을 받습니다. 대국이 열리면 바뀌지 않습니다.',
    guestName: '내 이름 (선택)',
    guestNameHint: '상대가 누구와 두는지 알 수 있게 하는 용도입니다.',
    ratedLabel: '레이팅 대국',
    ratedHint: '두 사람의 레이팅이 모두 바뀝니다. 둘 다 계정이 필요합니다.',
    noAccountBefore:
      '계정 없이 두고 있습니다. 대국은 되지만 레이팅에 반영되지 않고 나중에 찾을 수 없습니다.',
    noAccountLink: '로그인 또는 계정 만들기',
    noAccountAfter: '— 이름과 비밀번호면 됩니다.',
    categoryNote:
      '분류는 40수 대국이 얼마나 걸릴지에 따라 정해집니다. 3분 미만은 불릿, 8분 미만은 블리츠, 25분 미만은 래피드, 그 이상은 클래식입니다. 레이팅은 분류마다 따로입니다.',
    ready: '대국이 준비되었습니다',
    readyHint: '이 링크를 상대에게 보내세요. 상대가 열면 바로 시작합니다.',
    enterGame: '대국 입장',
    rated: '레이팅',
    casual: '친선',
    shareTitle: 'Le Coup Parfait에서 체스 한 판',
    shareText: '체스 한 판 두자!',
    inviteTitle: 'Le Coup Parfait에서 만나요',
    inviteText: '저와 체스 한 판 두어요.',
    linkCopied: '링크를 복사했습니다',
    linkCopiedHint: '상대에게 보내세요.',
    inviteCopied: '초대 링크를 복사했습니다',
    copyFailed: '복사할 수 없음',
    copyFailedHint: '링크를 선택해 직접 복사하세요.',
    challengeFailed: '도전에 실패했습니다.',
    challengeSent: '{pseudo}님에게 도전을 보냈습니다.',
    challengeSentHint: '답을 기다리는 중입니다.',
    createFailed: '대국을 만들지 못했습니다.',
    started: '대국이 시작되었습니다.',
    startedHint: '색은 추첨으로 정했습니다.',
    serverUnreachable: '서버에 연결할 수 없습니다.',
  },

  board3d: {
    noWebgl: '이 브라우저는 그래픽 가속을 지원하지 않습니다. 2D에서도 똑같은 대국을 둡니다.',
    switchTo2d: '2D로 전환',
    contextLost: '기기가 그래픽 메모리를 회수했습니다. 대국은 계속되며 잃은 것은 없습니다.',
    backTo2d: '2D로 돌아가기',
  },

  vision: {
    mistakes: '실수 {n}번',
    mistakesOne: '실수 {n}번',
    intro:
      '칸 이름이 나오면 그 칸을 클릭하세요. 제한 시간은 30초. “f6”이 어디인지 생각해야 하는 동안은 수읽기 시간을 빼앗기는 셈이에요.',
    foundAndAccuracy: '칸 찾음 · 정확도 {taux}%',
    over: '라운드 종료.',
    ready: '준비됐나요? 첫 칸이 여기에 나와요.',
    time: '시간',
    found: '찾은 칸',
    record: '최고 기록',
    fromBlack: '흑 쪽에서 보기',
    fromBlackHint:
      '다른 연습이고, 가장 자주 부족한 부분이에요. 자기 쪽은 외우지만 반대쪽은 좀처럼 외우지 못하거든요.',
    noPenalty:
      '틀려도 시간은 줄지 않아요. 목표는 압박이 아니라 반사 신경이에요. 30초에 30칸을 노려 보세요.',
  },

  next: {
    dailyWorth: '같은 수준의 모두에게 같은 문제이며, 오늘 {total}점 중 {xp}점입니다. ',
    careerChapter: '커리어 · {n}장',
    someoneWaits: '누군가 기다리고 있어요',
    yourTurnAgainst: '내 차례입니다. 상대: {adversaire}',
    opponentOnline: '상대가 접속해 보드 앞에 있어요.',
    opponentOffline: '상대의 연결이 끊겼지만 대국은 아직 유효합니다.',
    playMyMove: '내 수 두기',
    gamesWaiting: '대국 {n}개가 내 수를 기다립니다',
    oneGameWaiting: '대국 하나가 내 수를 기다립니다',
    correspondenceDetail: '통신 대국은 원할 때 두면 됩니다. 그래도 두긴 해야죠.',
    goThere: '바로 가기',
    gameInProgress: '진행 중인 대국',
    gameContinues: '대국이 이어지고 있어요. 상대: {adversaire}',
    gameWaitsOpponent: '대국이 상대를 기다리고 있어요',
    thinking: '상대가 생각 중입니다. 자리는 그대로 있어요.',
    nobodyOpened: '아직 아무도 링크를 열지 않았어요.',
    backToBoard: '보드로 돌아가기',
    gameLeftOpen: '끝나지 않은 대국',
    computerLeftOpen: '컴퓨터와의 대국이 열려 있어요',
    halfMovesPlayed: '반수 {n}개를 두었습니다. 그대로 기다리고 있어요.',
    oneHalfMovePlayed: '반수 {n}개를 두었습니다. 그대로 기다리고 있어요.',
    resume: '이어하기',
    dailyChallenge: '오늘의 도전',
    onePositionOnly: '자정까지 단 하나의 포지션',
    otherQuestsWait: '아래에 퀘스트 {n}개가 더 있어요.',
    oneOtherQuestWaits: '아래에 퀘스트 {n}개가 더 있어요.',
    lastQuest: '오늘의 마지막 퀘스트입니다.',
    findTheMove: '수 찾기',
    aDailyQuest: '오늘의 퀘스트',
    pointsOfDay: '오늘 {xp} / {total}점.',
    questsLeft: ' 자정까지 퀘스트 {n}개 남음.',
    lastQuestBefore: ' 자정 전 마지막 퀘스트.',
    careerResumes: '멈춘 곳에서 이어집니다.',
    nothingUrgent: '급한 일 없음',
    allUpToDate: '모두 완료',
    allUpToDateDetail: '도전을 풀었고 기다리는 대국도 없어요. 이제 두는 즐거움만 남았어요.',
    playAGame: '대국하기',
  },

  local: {
    flipBoard: '보드 돌리기',
    undoLast: '마지막 수 무르기',
    gameOver: '대국 종료',
    boardTurning: '수를 두었습니다. 보드가 돌아갑니다…',
    turnTo: '{couleur} 차례',
    toMove: '둘 차례',
    autoFlip: '자동 회전',
    autoFlipHint:
      '수마다 보드가 돌아가 각자 자기 쪽에서 봅니다. 방금 둔 수가 보이도록 1초 기다립니다. 두 사람 사이에 휴대폰을 둘 때 편합니다.',
  },

  today: {
    title: '오늘',
    pointsAria: '오늘의 점수',
  },

  myGames: {
    yourUsernameOn: '{service} 사용자 이름',
    usernameOn: '{service} 사용자 이름',
    vsComputer: '컴퓨터와 대국',
    local: '한 화면에서 둘이',
    vsSomeone: '상대와 대국',
    won: '승리',
    lost: '패배',
    title: '내 대국',
    hint: '여기서 둔 대국입니다. 한 번 누르면 불러오고, 분석만 시작하면 됩니다.',
    collapse: '목록 접기',
    versus: '상대: {nom}',
    someOpponent: '알 수 없음',
    level: '· 레벨 {n}',
    showOthers: '다른 대국 {n}개 보기',
  },

  moveReport: {
    analysingProgress: '분석 {n}/{total}',
    centipawnsLost: '{n}센티폰 손실',
    title: '수의 질',
    acplTitle: '한 수당 평균 손실(센티폰): 폰 하나가 100입니다.',
    hideDetail: '자세히 숨기기',
    showDetail: '한 수씩 자세히 보기',
  },

  guided2: {
    foundIt: '찾았습니다. 바로 그 수입니다.',
    startPosition: '시작 포지션입니다. “다음”을 눌러 시작하세요.',
    otherSide: '보드를 반대편에서 보기',
    seeAnswer: '답 보기',
    endOfGame: '대국 끝',
    skip: '건너뛰기',
    next: '다음',
  },

  next2: {
    title: '이제 무엇을 할까요?',
    andMistakes: ' 심각한 실수 {n}개.',
    andOneMistake: ' 심각한 실수 {n}개.',
    noSeriousMistake: ' 심각한 실수는 없지만 정확하지도 않았습니다.',
    phaseLine: '{phase}: {coups}수 정확도 {taux}%,{suite}',
    costliestPhase: '가장 많이 잃은 단계입니다.',
    whereItRecurs: '이 패턴이 다시 나오는 포지션',
    whatProgresses: '지금 실력에서 늘게 해 주는 것',
  },

  guided: {
    lostGround: '여기서 형세가 나빠졌습니다. 더 좋은 수를 찾아보세요.',
    tryFirst: '두었어야 할 수를 보드에서 바로 두어 보세요.',
    trySecond: '그 수는 아닙니다. 상대의 위협과 지켜지지 않은 기물을 보세요.',
    tryMore: '아직 아닙니다. {n}번 시도했습니다. 답을 보고 싶으면 볼 수 있습니다.',
  },

  career2: {
    pointsSuffix: '커리어 점수',
    pointsAria: '커리어 점수: {n}',
    pointsBefore: '{rang}까지 {n}점',
    rankProgress: '현재 계급 진행도',
    lastRank: '마지막 계급입니다. 그 위에는 없습니다.',
    oldScale: '이전 기준으로 기록된 점수로, 위 내역으로는 다시 계산할 수 없습니다.',
    dayPointsNote:
      '오늘 카드의 “오늘 점수”는 다른 숫자입니다. 그날의 임무를 {total}점 만점으로 세고 자정에 0이 됩니다.',
    seeCareerMap: '커리어 지도 보기',
    scale:
      '레슨은 {lecon}, 커리어 퍼즐은 {puzzle}, 결투 승리는 {victoire}점입니다. 장을 끝내면 {chapitre}점에 별마다 {etoile}점을 더 받고, 별은 {sansAide} 성공하면 얻습니다.',
    noHelp: '도움 없이',
    xpLines: {
      lecon: '개 레슨 완료',
      leconOne: '개 레슨 완료',
      puzzle: '개 퍼즐 해결',
      puzzleOne: '개 퍼즐 해결',
      victoire: '번 결투 승리',
      victoireOne: '번 결투 승리',
      chapitre: '개 장 완료',
      chapitreOne: '개 장 완료',
      etoile: '개 별 획득',
      etoileOne: '개 별 획득',
    },
    steps: {
      lecon: '레슨',
      leconDetail: '보드에서 2~5분',
      puzzles: '훈련',
      puzzlesDetail: '주제 퍼즐 {n}개',
      puzzlesDetailOne: '주제 퍼즐 {n}개',
      duel: '결투',
      duelDetail: '필요한 승리 {n}번',
      duelDetailOne: '필요한 승리 {n}번',
      bilan: '정리',
    },
    nextLesson: '레슨 시작',
    nextPuzzles: '퍼즐로 가기',
    morePuzzles: '퍼즐 {n}개 더',
    morePuzzlesOne: '퍼즐 {n}개 더',
    nextDuel: '상대와 맞붙기',
    moreDuel: '1승 더',
    pointsTowards: '{rang}까지 {acquis} / {requis}점',
    maxRank: '최고 계급 달성',
    pointsWord: '점',
    newRank: '새 계급: {rang}',
    starsOutOf3: '별 {n}/3',
    starsOutOf3One: '별 {n}/3',
  },

  moves: {
    start: '처음',
    previous: '이전 수',
    stopPlayback: '재생 중지',
    playThrough: '대국 재생',
    playThroughLong: '대국을 한 수씩 재생',
    list: '수 목록',
    empty: '둔 수가 여기에 표시됩니다.',
    reviewGroup: '수 되짚기',
    firstMove: '첫 수 (Home)',
    previousArrow: '이전 수 (왼쪽 화살표)',
    nextArrow: '다음 수 (오른쪽 화살표)',
    lastMove: '마지막 수 (End)',
  },

  gate: {
    stillFree:
      '두기, 배우기, 퍼즐 풀기, 대국 분석은 아무것도 만들지 않아도 자유롭게 쓸 수 있습니다. 계정은 무료입니다. 이름과 비밀번호만 있으면 되고 이메일은 선택입니다.',
    lookAnyway: '그래도 보기',
  },

  appli: {
    title: 'Android 앱',
    intro:
      '휴대폰에서 즐기는 Le Coup Parfait: 홈 화면 아이콘으로 전체 화면으로 열리며, 브라우저가 필요 없습니다.',
    download: '앱 다운로드',
    fileLine: '버전 {version} · Android용 APK 파일',
    installTitle: '설치하기',
    step1:
      'Android 휴대폰에서 “앱 다운로드”를 누르세요. 이런 파일이 해로울 수 있다고 브라우저가 경고하면 다운로드를 확인하세요.',
    step2: '다운로드 알림이나 파일 앱의 다운로드 폴더에서 le-coup-parfait.apk 파일을 여세요.',
    step3:
      '처음에는 Android가 Play 스토어 외의 앱을 막습니다. “설정”을 눌러 이 출처를 허용한 뒤 돌아오세요.',
    step4: '“설치”를 누르세요. 나이트가 홈 화면에 나타납니다.',
    fromComputer: '컴퓨터를 쓰고 있나요? 휴대폰에서 이 페이지를 여세요.',
    iphone:
      'iPhone과 iPad에는 설치할 파일이 없습니다. Safari의 공유 버튼에서 “홈 화면에 추가”를 고르세요.',
    updatesTitle: '업데이트',
    updatesContent:
      '내용은 저절로 업데이트됩니다. 앱은 사이트를 그대로 보여 주므로 새 기능도 동시에 나옵니다.',
    updatesShell:
      '앱 자체는 덜 바뀝니다. 새 버전이 나오면 앱이 알려 주고 이전 버전 위에 설치됩니다. 계정, 대국, 설정은 그대로입니다.',
    notificationsTitle: '알림',
    notificationsInApp:
      '다른 앱처럼 알려 줍니다. 대국 초대, 친구 요청, 통신 대국의 수, 오늘의 도전. 설정의 알림 탭에서 켜세요.',
    yourApp: '내 앱',
    installedVersion: '버전 {version}',
    upToDate: '최신 상태',
    newVersion: '버전 {version}이 준비되었습니다.',
    update: '업데이트',
    auto: '자동 업데이트',
    updatesByPlay: '업데이트는 다른 앱처럼 Play 스토어로 옵니다.',
    autoHint:
      '새 버전이 나오면 앱이 스스로 내려받아 설치 화면을 엽니다. Android는 항상 확인을 요청합니다.',
    stepAuthorize:
      '“Le Coup Parfait”가 앱을 설치하도록 허용하고 여기로 돌아오세요. 업데이트가 저절로 이어집니다.',
    stepDownload: '업데이트 다운로드 중…',
    stepDownloadPercent: '업데이트 다운로드 중… {pourcentage}%',
    stepInstaller: 'Android 창에서 업데이트를 확인하세요.',
    stepError: '업데이트를 내려받지 못했습니다. 연결을 확인하고 다시 시도하세요.',
    signInTitle: '이 휴대폰으로 알림 받기',
    signInBlurb: '앱에서 로그인하면 초대, 통신 대국의 수, 오늘의 도전 알림을 받을 수 있습니다.',
    bannerTitle: '앱의 새 버전',
    bannerBlurb: '버전 {version}은 이 버전 위에 설치됩니다. 계정과 대국은 그대로입니다.',
  },

  suppressionCompte: {
    title: '계정 삭제',
    intro: '되돌릴 수 없습니다.',
    erased:
      '지워지는 것: 이메일 주소, 비밀번호, 진행 상황, 분석과 연구, 친구, 도전, 알림, 레이팅과 그 기록.',
    kept: '남는 것: 내 대국은 익명(joueur-…)으로 남습니다. 상대의 것이기도 하기 때문입니다. 그 안에 내 계정을 가리키는 것은 없습니다.',
    password: '비밀번호',
    confirmName: '확인하려면 사용자 이름 {pseudo}을(를) 입력하세요',
    button: '내 계정 영구 삭제',
    done: '계정이 삭제되었습니다. 안녕히 가세요!',
    signedOut: '먼저 로그인하세요. 삭제는 비밀번호로 확인합니다.',
    admin:
      '관리자 계정은 여기서 삭제할 수 없습니다. 이름에 권한이 있어 다음에 쓰는 사람에게 넘어가기 때문입니다.',
    forgot: '비밀번호를 잊었나요? 먼저 복구한 뒤 여기로 돌아오세요.',
    link: '내 계정 삭제',
  },

  confidentialite: {
    title: '개인정보 처리방침',
    intro:
      'Le Coup Parfait가 나에 대해 무엇을, 왜, 얼마나 오래 알고 있는지, 그리고 모두 지우는 방법이에요. 광고도, 방문 측정도, 데이터 판매도 여기에는 없어요.',
    updated: '업데이트: {date}',
    whoTitle: '누가 책임지나요',
    who: '이 사이트는 자유 소프트웨어 Le Coup Parfait를 설치해 운영하는 곳이에요. 관리자가 운영하고, 서버와 데이터베이스에는 관리자만 접근할 수 있어요.',
    contact: '내 데이터에 대한 문의: {contact}',
    contactUnknown: '내 데이터에 대해 궁금한 점은 이 사이트의 관리자에게 써 주세요.',
    withoutAccountTitle: '계정이 없을 때',
    withoutAccount:
      '계정 없이도 두고, 배우고, 분석할 수 있어요. 이때 설정과 진도는 브라우저에만 남고 서버는 볼 수 없어요. 서버 메시지가 알맞은 언어로 나오도록 언어 쿠키 하나만 저장해요(1년).',
    accountTitle: '계정이 있을 때',
    accountPublic: '사용자 이름, 아바타, 레이팅, 통계, 최근 대국이에요. 순위표를 위해 공개돼요.',
    accountPassword: '비밀번호의 해시만 저장하고, 비밀번호 자체는 절대 저장하지 않아요.',
    accountGoogle:
      'Google로 로그인하면 Google 계정 식별자와, 인증된 경우 이메일 주소를 저장해요. Google도 Le Coup Parfait에 로그인한다는 사실을 알게 돼요.',
    accountEmail: '이메일 주소를 알려 준 경우, 비밀번호를 되찾을 때만 써요.',
    accountProgress:
      '대국, 진도(레슨, 퍼즐, 커리어, 오늘의 도전), 저장한 분석과 연구, 코치가 지켜보는 계정, 친구와 도전이에요.',
    accountSessions:
      '기기를 알아볼 수 있도록 브라우저 이름이 붙은 로그인 세션과, 로그인을 유지하는 쿠키예요(30일).',
    notificationsTitle: '알림',
    notifications:
      '알림을 켜면 매일 알림이 제때 오도록 기기가 시간대와 함께 등록돼요. 브라우저에서는 내용이 그 브라우저만 읽도록 암호화되어 Google, Mozilla, Apple은 읽지 못한 채 전달만 해요. Android 앱에서는 Google의 Firebase Cloud Messaging을 거치는데, ‘누군가 대국에 초대했어요’ 같은 제목과 본문을 읽을 수 있어요. ‘그만 받기’을(를) 누르면 등록이 지워져요.',
    outsideTitle: '서버 밖으로 나가는 것',
    outsideTablebase:
      '기물이 일곱 개 이하인 엔드게임: 포지션만 Lichess 엔드게임 데이터베이스로 보내요.',
    outsideImport: '대국 가져오기: 입력한 사용자 이름을 chess.com이나 Lichess로 보내요.',
    outsideLichess:
      '계정을 연결해 Lichess에서 두는 경우: 브라우저가 Lichess와 직접 통신하고, Lichess는 대국과 IP 주소를 볼 수 있어요. 허가는 내 기기에만 남고 이 서버에는 오지 않아요. ‘연결 해제’을(를) 누르면 취소돼요.',
    outsideCoach:
      '코치가 계정을 지켜보게 한 경우: Chess.com이나 Lichess 사용자 이름을 여기에 저장하고, 멈출 때까지 서버가 그곳의 대국을 정기적으로 읽어요.',
    outsideAi:
      'AI 도우미를 설정한 경우: 포지션이나 수순, 분석, 질문이 선택한 제공업체(OpenAI, Anthropic, Google, Mistral, OVHcloud 등)로 가요. 선수 이름은 빠져요. 키가 필요하면 이 서버를 거치지만 저장하지도, 기록에 남기지도 않아요. Ollama 같은 로컬 모델은 브라우저가 직접 호출해요.',
    outsideEmail: '비밀번호 재설정 메일은 내 주소로 보내요.',
    outsideVoice:
      '브라우저의 음성 합성은 시스템에 따라 온라인 서비스를 쓸 수 있어요. 서버 자체 음성은 서버 밖으로 나가지 않아요.',
    outsideNothingElse:
      '그 밖에는 없어요. 글꼴, 스크립트, 이미지 어느 것도 다른 사이트에서 불러오지 않아요.',
    chatTitle: '대국 중 채팅',
    chat: '실시간 대국의 메시지는 대국 중에만 보관해요. 신고한 메시지는 관리자가 읽을 수 있게 작성자의 사용자 이름과 함께 저장되고, 늦어도 90일 뒤에 지워져요. 차단한 사람 목록은 브라우저에 남아요.',
    retentionTitle: '얼마나 오래',
    retention:
      '데이터는 계정이 있는 동안 남아요. 세션은 30일 뒤 만료돼요. 데이터베이스는 매일 백업하고 백업마다 14일 동안 보관해요. 그래서 지운 데이터는 2주 뒤 완전히 사라져요.',
    deleteTitle: '계정 삭제',
    delete:
      '프로필이나 전용 페이지에서 앱과 브라우저 모두 언제든 계정을 삭제할 수 있어요. 나만의 데이터는 모두 지워져요. 상대의 것이기도 한 대국은 나를 가리키는 것 없이 익명으로 남아요.',
    rightsTitle: '나의 권리',
    rights:
      '위 연락처로 써서 데이터 사본, 정정, 삭제를 요청할 수 있어요. 동의할 수 없다면 개인정보 보호 기관에도 문의할 수 있어요.',
  },

  horsLigne: {
    title: '연결 없음',
    pageNeedsNetwork: '이 페이지는 연결이 필요해요. 그동안 쓸 수 있는 것:',
    stillWorks: '오프라인에서 되는 것',
    retry: '다시 시도',
    ratedNeedsNetwork: '레이팅 대국에는 연결이 필요해요.',
    engineTakesOver: '연결이 없어 컴퓨터가 기기의 엔진으로 계속해요.',
    settingTitle: '오프라인',
    settingBlurb: '레슨, 내 오프닝, 컴퓨터 대국을 기차 안에서도.',
    ready: '준비됨',
    downloading: '내려받는 중… {n}%',
    failed: '내려받기가 멈췄어요. 다시 시도하세요.',
    download: '내려받기',
    downloadSize: '내려받기 ({mo}MB)',
  },

  installDesktop: {
    title: '내 컴퓨터에서',
    intro:
      '바탕 화면 아이콘과 탭이나 주소창이 없는 전용 창. 내려받을 것은 없어요. 같은 사이트예요.',
    button: '이 컴퓨터에 설치',
    done: '설치 완료: Le Coup Parfait가 바탕 화면에 있어요.',
    chrome: 'Chrome 또는 Edge: 주소창 오른쪽의 설치 아이콘을 클릭하세요.',
    safari: 'Mac의 Safari: 파일 메뉴에서 “Dock에 추가”를 누르세요.',
    firefox: 'Firefox는 사이트를 설치할 수 없어요. Chrome이나 Edge로 이 페이지를 여세요.',
  },

  install: {
    alreadyDone: '이미 되어 있습니다. 설치된 앱에서 보고 있습니다.',
    ios: 'iPhone과 iPad: 공유를 누른 뒤 ‘홈 화면에 추가’. 알림도 켤 수 있게 됩니다.',
    blurb:
      '홈 화면 아이콘, 전체 화면, 주소창 없음. 스토어에서 내려받을 것도 없습니다. 같은 사이트니까요.',
    manual: '브라우저 메뉴에서 ‘설치’나 ‘홈 화면에 추가’를 찾으세요.',
  },

  leaderboard: {
    unavailable: '순위표를 볼 수 없습니다',
    unavailableHint: '곧 돌아옵니다. 사이트의 나머지는 작동합니다.',
    empty: '순위표에 아직 아무도 없습니다',
    intro: '큰 플랫폼과 같은 Glicko-2 레이팅입니다. 여기에 오르려면 최소 {n}국이 필요합니다.',
    gamesAndWinRate: '{n}국 · 승률 {taux}%',
    emptyHint:
      '이 시간으로 레이팅 대국 {n}국을 두면 여기에 오릅니다. 두 사람 모두 계정이 있어야 합니다.',
    conservativeBefore: '순위 기준은',
    conservativeStrong: '보수적 레이팅',
    conservativeAfter:
      ' — 표준편차의 두 배를 뺀 값입니다. 방금 세 판을 이긴 사람은 실력이 아직 불확실해 바로 1위가 되지 않습니다. 꾸준히 두면 불확실성이 줄고 순위가 오릅니다.',
    provisionalNote:
      '물음표는 임시 레이팅이라는 뜻으로 아직 많이 움직입니다. 약 열 판이면 안정되고, 수준이 먼 상대와 두면 더 걸립니다.',
  },

  verify: {
    alreadyDoneText: '{pseudo} 님의 주소는 이미 확인됐어요. 더 할 일은 없어요.',
    thanksText: '고마워요, {pseudo} 님. 주소는 잃어버린 비밀번호를 되찾을 때만 쓰여요.',
    incompleteLink: '링크가 불완전해요.',
    serverUnreachable: '서버에 연결할 수 없습니다.',
    alreadyDone: '이미 끝난 일이에요',
    confirmed: '주소 확인 완료',
    accountWorks: '계정은 잘 작동해요. 주소 확인만 남았어요.',
  },

  stakesList: {
    pageIntro:
      '변화수가 아니라 목표로 설명하는 오프닝 {n}개: 아이디어, 폰 구조, 양쪽의 계획, 그리고 첫 10수의 함정.',
    afterE4: '1.e4 이후',
    afterE4Sub: '중앙을 바로 차지하고, 답하는 방법은 여섯 가지.',
    afterD4: '1.d4 이후',
    afterD4Sub: '더 느리고 더 닫혀 있으며, 계획이 서른 수씩 이어져요.',
    noCentrePawn: '중앙에 폰 없이',
    noCentrePawnSub: '잉글리시와 레티: 멀리서 기물로 중앙을 지배해요.',
    title: '오프닝에서 중요한 것',
    intro:
      '외울 변화수는 없어요. 11수째에 무엇을 원하는지 모르면 10수의 이론은 소용없고, 상대는 거의 언제나 4수째에 책을 벗어나요. 남는 것은 계획이에요. 오프닝마다 세 문장이고, 대국 내내 통해요.',
    searchPlaceholder: '오프닝, ECO 코드, 함정 검색…',
    searchAria: '오프닝 카드에서 검색',
    noMatch:
      '“{recherche}”에 맞는 카드가 없어요. 탐색기에는 이름 있는 오프닝 3,810개가 모두 있어요.',
    explorerNote:
      '찾는 오프닝이 없나요? 탐색기는 3,810개를 알고, 수순이 바뀌어도 알아보며, 수준별 통계를 보여 줘요.',
  },

  game: {
    timeLeftOf: '{nom} 남은 시간',
    writesToYou: '{nom} 님의 메시지',
    unreadMessages: '읽지 않은 메시지 {n}개',
    unreadMessagesOne: '읽지 않은 메시지 {n}개',
    yourTurn: '내 차례',
    check: '체크!',
    checkmate: '체크메이트',
    draw: '무승부',
    resign: '기권',
    offerDraw: '무승부 제안',
    drawOffered: '무승부 제안됨',
    acceptDraw: '무승부 수락',
    declineDraw: '거절',
    rematch: '재대국',
    newGame: '새 대국',
    analyse: '대국 분석',
    moves: '수',
    hint: '힌트',
    itsADraw: '무승부',
    byCheckmate: '체크메이트',
    byResignation: '기권',
    byTimeout: '시간 초과',
    byFiftyMoves: '50수 규칙',
    over: {
      whiteWins: '백 승리',
      blackWins: '흑 승리',
      win: '승리!',
      loss: '패배',
      draw: '무승부',
      close: '닫기',
      against: '상대: {adversaire}',
      moveCount: '{n}수',
      moveCountOne: '{n}수',
      share: '공유',
      shareWin: '체스에서 이겼어요! 상대: {adversaire} ({coups}). 이제 당신 차례!',
      shareLoss: '체스에서 졌어요. 상대: {adversaire} ({coups}). 더 잘할 수 있나요?',
      shareDraw: '비겼어요. 상대: {adversaire} ({coups}). 더 잘할 수 있나요?',
      shareLocal: '체스 한 판이 끝났어요({coups}). 한 판 둘까요?',
      shareCopied: '결과가 복사됨',
      shareCopiedHint: '원하는 곳에 붙여 넣으세요.',
      shareFailed: '복사할 수 없음',
      notRated: '비레이팅 대국:',
      timeoutNoMate: '시간이 다 됐지만 상대가 더는 메이트할 수 없었습니다',
      continueUntimed: '시계 없이 계속',
      continueUntimedHint: '시간패 결과는 그대로이며 이후는 통계에 들어가지 않습니다.',
      continuedUntimed: '끝난 뒤 이어서 둔 대국: 이 결과는 통계에 들어가지 않습니다.',
      rewindMate: '메이트 전으로 돌아가기',
      rewindMateHint:
        '패배는 그대로 남습니다. 끝부분을 다시 두며 무엇이 가능했는지 보세요. ‘무르기’는 더 앞으로 돌아갑니다.',
      pgnEvent: 'Le Coup Parfait 대국',
      seanceTheme: '이번 훈련 주제',
      seanceNever:
        '이 대국에는 주제가 나오지 않았습니다. 그럴 수 있습니다. 다른 대국에서 다시 해 보세요.',
      seanceFor: '나에게 유리',
      seanceAgainst: '나에게 불리',
      seanceMovesBefore: '주제가 나온 내 수:',
      seanceMovesAfter: '— 수 목록이나 분석에서 찾아보세요.',
      questTitle: '오늘의 퀘스트',
      questDone: '— 완료',
      questAllDone: '오늘의 퀘스트를 모두 마쳤습니다.',
      questRemaining: '오늘 퀘스트가 {n}개 남았습니다.',
      questRemainingPlural: '오늘 퀘스트가 {n}개 남았습니다.',
      questTodo: '아직이에요. 승리가 필요합니다. 한 판 더 이기면 끝!',
      backToQuests: '오늘의 퀘스트로 돌아가기',
      playAgain: '한 판 더',
      backToMenu: '메뉴로 돌아가기',
    },
    reasons: {
      checkmate: '체크메이트',
      stalemate: '스테일메이트 — 체크는 아니지만 둘 수 있는 수가 없음',
      resign: '기권',
      timeout: '시간 초과',
      draw: '합의',
      insufficientMaterial: '메이트하기에 기물 부족',
      threefold: '같은 포지션 3회 반복',
      fiftyMoves: '50수 규칙',
      aborted: '대국 취소됨',
      abandoned: '대국 포기됨',
    },
    view2D: '2D 보기',
    view3D: '3D 보기',
    switchView: '보기 전환',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\n또는 전체 PGN, 또는 FEN 포지션.',
    doneServer: '분석 완료 (서버 엔진).',
    doneBrowser: '분석 완료 (브라우저 엔진).',
    engineServer: '서버의 Stockfish',
    engineBrowser: '브라우저의 Stockfish',
    hideWhy: '숨기기',
    why: '왜?',
    winLossPoints: '−{n}점',
    pageTitle: '설명이 있는 분석',
    tagShort: '한 수씩, 흐름을 바꾼 수와 최선의 수를 설명합니다.',
    moveLine: '{n}수 · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} 승률 포인트',
    tagLong:
      '대국을 붙여 넣고 무엇이 흐름을 바꿨는지 한 수씩 확인하세요. 보드에 최선의 수를 보여 주고 이유를 설명합니다.',
    noMove: '인식된 수가 없습니다.',
    noMoveHint: 'PGN, FEN 또는 수 목록을 붙여 넣으세요.',
    failed: '분석에 실패했습니다.',
    tryAgainSoon: '잠시 후 다시 시도하세요.',
    notFound: '분석을 찾을 수 없습니다.',
    notFoundHint: '삭제되었을 수 있습니다.',
    reopenFailed: '이 분석을 열지 못했습니다.',
    handedOverEmpty: '전달된 대국에 수가 없습니다.',
    handedOverEmptyHint: 'PGN을 직접 붙여 넣거나 한 판 더 두세요.',
    clipboardUnavailable: '클립보드를 사용할 수 없습니다.',
    clipboardUnavailableHint: '텍스트를 직접 붙여 넣으세요.',
    onlineGames: '내 온라인 대국',
    onlineGamesHint:
      'Chess.com 또는 Lichess 사용자 이름만 있으면 됩니다. 여기서는 계정이 필요 없고 아무것도 저장되지 않습니다.',
    gameToAnalyse: '분석할 대국',
    halfMoves: '반수 {n}개',
    pastePlaceholder: 'PGN, 수 목록 또는 FEN 붙여넣기',
    whichSide: '어느 쪽인가요?',
    neitherSide: '둘 다 아님',
    sideHint: '설명은 상대의 수에서도 이 선수를 기준으로 합니다.',
    depthLabel: '분석 깊이',
    depthHint:
      '깊을수록 정확하지만 느립니다. 클럽 선수의 실수는 18이면 충분하고, 좋은 수 둘을 가리려면 24가 좋습니다.',
    handedOverReady:
      '대국이 준비되었고 내 색도 정해졌습니다. 원하면 깊이를 바꾸고 분석을 시작하세요.',
    sharedServer:
      '엔진이 공유 서버에서 모든 포지션을 살펴봅니다. 한 판에 30초쯤 걸립니다. 무료이고 횟수 제한도 없지만 기계는 한 대뿐입니다.',
    phasePositionsServer: '포지션 평가 중 (서버 엔진)',
    phasePositionsBrowser: '포지션 평가 중 (브라우저 엔진)',
    phaseWriting: '설명 작성 중',
    abort: '분석 중단',
    engineNote:
      '먼저 서버의 Stockfish로 분석합니다. 사용할 수 없으면 브라우저에서 조금 얕게 이어 갑니다.',
    pgnEvent: 'Le Coup Parfait 분석',
    pgnCopied: 'PGN을 복사했습니다',
    pgnCopiedHint: '어디든 붙여 넣으세요. 주석도 들어 있습니다.',
    copyRefused: '브라우저가 복사를 거부했습니다',
    copyRefusedHint: '파일은 “PGN” 버튼으로 받으세요.',
    imageFailed: '이미지를 만들지 못했습니다',
    imageFailedHint: '브라우저가 포지션을 그리지 못했습니다.',
    imageSaved: '이미지를 저장했습니다',
    imageSavedHint: '마지막 수를 표시한 포지션입니다.',
    gameResult: '대국 결과',
    backToDashboard: '요약으로 돌아가기: 그래프, 다른 수, 중요한 순간',
    stepByStepTitle: '단계별로 다시 보기: 보드, 문장, 버튼',
    stepByStep: '한 수씩',
    voiceOn: '음성 켜기',
    voiceOff: '음성 끄기',
    copyPgnTitle: '다른 곳에서 분석할 수 있게 주석이 있는 PGN 복사',
    downloadPgnTitle: '주석이 있는 대국을 PGN으로 내려받기',
    saveImageTitle: '현재 포지션을 PNG 이미지로 저장',
    analyseAGame: '대국 분석',
    otherGame: '다른 대국',
    recommendedLine: '추천 수순',
    notReplayable: '이 포지션에서는 그 수를 다시 둘 수 없습니다. 설명하면 지어낸 말이 됩니다.',
    whatYouCouldPlay: '둘 수 있었던 수',
    rankTitle: '엔진 순위 {total}수 중 {rang}위',
    moveNotationTitle: '체스 기보로 표시한 수',
    scoreTitle: '이 수 뒤의 평가, 폰 단위. 양수면 백이 유리합니다.',
    engineLineTitle: '엔진이 예상한 진행: {coups}',
    playedTitle: '대국에서 내가 둔 수',
    played: '둔 수',
    bestTitle: '이 포지션에서 엔진의 첫 선택. 두어야 했던 수입니다',
    best: '최선',
    summary: '대국 요약',
    accuracy: '정확도',
    noTurningPoint: '흐름을 바꾼 수가 없었습니다. 우위가 갑자기 넘어간 적이 없습니다.',
    keyMoments: '결정적 순간',
    winner: '대국 승자',
    averageLossOf: '평균 손실: {acpl} 센티폰 ·',
    performanceOf: '이 대국의 수행 ≈ {elo} Elo',
    performanceTitle:
      '이 대국에서 둔 수의 가치이며 내 레이팅이 아닙니다. 큰 실수 하나로 잘 둔 대국도 지고, 약한 상대는 수치를 부풀립니다.',
    analyse: '분석 시작',
    analysing: '분석 중…',
    bestMove: '최선의 수',
    yourMove: '내 수',
    stopSpeaking: '읽기 중지',
  },

  ia: {
    title: 'AI 도우미',
    optional: '선택 사항입니다. 앱의 나머지 기능은 모두 이것 없이도 작동합니다.',
    blurbBefore:
      '모든 수의 설명은 앱이 오프라인에서, 키 없이 작성합니다. 내 계정을 연결하면 한 가지가 더해집니다.',
    blurbStrong: '대국 전체를 검토받고 직접 질문하기',
    blurbAfter: '— “다른 수를 뒀다면?”, “그 칸은 왜 약한가요?”.',
    enable: '도우미 켜기',
    enableHint: '내 계정으로, 또는 계정이 필요 없는 무료 서비스로.',
    provider: '제공업체',
    onYourMachine: '내 컴퓨터에서',
    keyRequired: '키 필요',
    keyOptional: '키 선택',
    apiKey: 'API 키',
    pasteKey: '여기에 키를 붙여 넣으세요',
    keyOptionalPlaceholder: '서비스가 키를 요구하지 않으면 비워 두세요',
    keyStorage: '이 브라우저에만 저장됩니다. 서버에 저장되지 않으며 계정과도 연결되지 않습니다.',
    model: '모델',
    refreshList: '목록 새로 고침',
    pickModel: '— 모델 선택 —',
    savedModel: '{modele} (저장됨)',
    noModelLocal: '모델을 찾지 못했습니다. 서비스를 시작하고 모델을 내려받은 뒤 새로 고치세요.',
    noModelRemote:
      '키를 입력하면 목록이 보입니다. 제공업체가 쓰는 모델 식별자를 직접 입력해도 됩니다.',
    retiredModel:
      '서비스가 끝난 세대의 모델입니다. 첫 호출에서 실패하니 더 새로운 모델을 고르세요.',
    seeModels: '{fournisseur}의 모델 보기 ↗',
    answerLength: '답변 길이',
    lengthShort: '아주 짧게',
    lengthMedium: '적당히',
    lengthLong: '자세히',
    testConnection: '연결 테스트',
    testOk: '응답함',
    testKo: '실패',
    answers: '도우미가 응답합니다.',
    noAnswer: '도우미가 응답하지 않습니다.',
    remoteKeyBefore: '키는 이 브라우저에 저장되며 다음으로만 전송됩니다:',
    remoteKeyMiddle: '. 브라우저는 이런 서비스를 직접 호출할 수 없으므로 요청은',
    remoteKeyStrong: '이 서버를 거쳐 가고',
    remoteKeyAfter:
      ', 서버는 아무것도 남기지 않고 그대로 전달합니다. 직접 운영하지 않는 서버라면 운영자를 믿는 셈입니다. 로컬 서비스에는 이런 단점이 없습니다.',
    localKeyBefore: '이 서비스는 내 컴퓨터에서 실행됩니다. 브라우저가 직접 통신하며,',
    localKeyStrong: '저희 서버를 거치는 것은 없습니다',
    localKeyAfter: '. 호출이 실패하면 대개 웹 페이지에 응답하도록 허용해야 하기 때문입니다(',
    localKeyEnd: '변수, Ollama의 경우).',
    keysCleared: '이 브라우저에서 키를 지웠습니다.',
    clearKeys: '이 브라우저에서 내 키 모두 지우기',
    otherService: '다른 서비스',
    removeProvider: '{nom} 삭제',
    customName: '이름',
    customUrl: 'API 주소',
    customUrlHint: '“/chat/completions”를 뺀 OpenAI 호환 기본 주소.',
    customAdd: '추가',
    addOpenAiService: 'OpenAI 호환 서비스 추가',
    badAddress: '잘못된 주소입니다.',
    badAddressHint: '예: https://api.groq.com/openai/v1',
    defaultCustomName: 'OpenAI 호환 서비스',
    groupFree: '무료',
    groupAccount: '내 계정으로',
    noKeyNeeded: '키 불필요',
    freeKey: '무료 키',
    someModelsFree: '일부 무료',
    getKey: '{fournisseur}에서 키 만들기 ↗',
    mayLog: '무료 요청은 이 제공업체가 보관할 수 있습니다.',
    nonCommercial: '무료 제공은 비상업적 용도에만 해당합니다.',
    keyIsBilled: '키 없이 무료입니다. 키를 입력하면 요금이 청구됩니다.',
    emptyAnswer:
      '모델이 아무 답도 하지 않았습니다. 다시 시도하거나 도우미 설정에서 다른 모델을 고르세요.',
    freeLimit:
      '이 서비스의 무료 한도에 도달했습니다. 다른 무료 제공업체를 고르거나 나중에 다시 시도하세요.',
    cutShort: '답변이 끝나기 전에 멈췄습니다.',
    gameTitle: 'AI의 대국 검토',
    gameInvite:
      'AI가 엔진 분석을 바탕으로 대국을 되짚어 줍니다. 무엇이 승부를 갈랐고, 무엇을 연습할지.',
    gameConnect: 'AI 연결',
    gameStart: '대국 검토하기',
    gameWarning: 'AI가 쓴 글이라 틀릴 수 있습니다. 엔진의 수치가 우선입니다.',
    gameSettings: 'AI 도우미 설정',
    askHabit: '자꾸 반복하는 실수는 무엇인가요?',
    askTraining: '이번 주에는 무엇을 연습할까요?',
  },

  commentary: {
    winChancesLost: ' · 승리 확률 −{n}점',
    best: '최선',
    listenWhy: '왜 {coup}인지 듣기',
    listenExplanationOf: '{coup} 해설 듣기',
    playInstead: '{coup}: 이 수가 더 좋아요',
    notReplayable: '이 국면에서는 그 수를 다시 둘 수 없어요.',
    notReplayableHint: '설명하면 지어내는 셈이 돼요.',
    placeholder:
      '해설 모드가 켜졌어요. 매 수마다 둘 수 있었던 최선의 세 가지와 그 이유가 표시돼요.',
    staleBefore: '내 수에 대해',
    staleAfter: '– 그 뒤로 국면이 바뀌었어요.',
    check: '체크',
    mate: '메이트',
    review: '다시 보기',
    analysing: '수를 분석하는 중…',
    muteVoice: '음성 끄기',
    unmuteVoice: '음성 켜기',
    replayFull: '전체 해설 다시 듣기',
    replay: '해설 다시 듣기',
    hideBestMove: '체스판에서 추천 수 숨기기',
    showBestMove: '체스판에 추천 수 표시',
    bestMoveAria: '추천 수 표시',
    resume: '대국 계속하기',
    pauseToRead: '멈추고 읽기',
    resumeShort: '이어하기',
    pauseShort: '일시정지',
    whatYouCouldPlay: '둘 수 있었던 수',
    played: '둔 수',
    yourMoveBest: '내 수: 최선',
    nothingBetter: '엔진에도 더 좋은 수가 없었어요.',
    disable: '해설 모드 끄기',
    toggleTitle: '매 수 실시간 해설',
    mode: '해설 모드',
  },

  quality: {
    brilliant: '탁월한 수',
    great: '훌륭한 수',
    best: '최선의 수',
    excellent: '매우 좋은 수',
    inaccuracy: '부정확한 수',
    mistake: '실수',
    blunder: '큰 실수',
    miss: '놓친 승리',
  },

  legend: {
    aria: '화살표의 의미',
    safeWins: '기물 이득',
    safeWinsTitle: '위험보다 얻는 것이 큰 수예요.',
    safeSquare: '안전한 칸',
    safeSquareTitle: '그 칸에서는 기물이 공격받지 않거나 보호받아요.',
    evenTrade: '동등한 교환',
    evenTradeTitle: '잡은 만큼 잃어요.',
    losesPiece: '기물을 잃음',
    losesPieceTitle: '충분한 보상 없이 기물을 잡히게 돼요.',
    played: '내 수',
    playedTitle: '방금 둔 수예요.',
    playedBad: '내 수 (실수)',
    playedBadTitle: '둔 수: 엔진 평가로는 확실히 나빠요.',
    best: '이 수가 더 좋아요',
    bestTitle: '바로 전 국면에서 내 수 대신 두었어야 할 수예요.',
    hint: '힌트',
    hintTitle: '힌트가 추천한 수예요.',
    look: '눈여겨보기',
    lookTitle: '코치가 보여 주는 부분이에요.',
    danger: '위협',
    dangerTitle: '조심해야 할 상대의 수예요.',
    solution: '정답',
    solutionTitle: '기대되는 수예요.',
    yourMoveNamed: '{coup}: 내 수',
    insteadNamed: '{coup}: 내 수 대신',
    playedNamed: '{coup}: 둔 수',
    mistakeNamed: '{coup}: 실수',
  },

  learn: {
    title: '배우기',
    pageTitle: '체스 배우기',
    intro:
      '안내 레슨 {lecons}개, {etapes}단계, 그리고 모든 수를 설명하는 음성. 아무것도 몰라도 시작할 수 있습니다. 첫 레슨은 빈 보드에서 시작합니다.',
    yourProgress: '내 진행 상황',
    lessonsOf: '레슨 {faites} / {total}',
    resumeWhere: '이어서 하기',
    whereToStart: '어디서 시작할까',
    chapterN: '{n}장',
    stepOf: '단계 {n} / {total}',
    stepsCount: '{n}단계',
    chaptersCount: '챕터: {n}',
    expandAll: '모두 펼치기',
    collapseAll: '모두 접기',
    chapterHeading: '챕터 {n}',
    doneOf: '{faites} / {total} 완료',
    resumable: '이어서 할 수 있음',
    totalHours:
      '모두 합해 약 {n}시간 분량입니다. 잠긴 레슨은 없습니다. 원하는 곳으로, 원하는 순서대로 가세요.',
    palierTitle: '내 단계',
    palierBlurb: '내 실력에서 점수를 가장 많이 잃는 순서로 정리한 과정과, 실제로 놓치는 패턴.',
    palierDetail: '레이팅 또는 포지션 열두 개 테스트 기준',
    principesTitle: '원칙과 점검표',
    principesBlurb: '매번 두기 전의 네 가지 질문과 세 단계의 원칙, 각각 예외와 함께.',
    principesDetail: '점검표는 대국 중에도 표시됩니다',
    ecouteTitle: '과정 듣기',
    ecouteBlurb: '아무것도 누르지 않고 듣는 레슨. 다른 일을 하면서 복습할 때 쓰세요.',
    ecouteDetail: '{etapes}단계 연속 재생',
    seanceTitle: '훈련 대국',
    seanceShort: '한 가지 주제로 두는 대국',
    seanceBlurb: '시작 전에 주제를 알려 주고, 끝나면 그 주제가 어디서 나왔는지 알려 주는 대국.',
    seanceDetail: '내 단계에 맞춘 상대',
    chapters: '장',
    start: '시작',
    resume: '이어하기',
    nextLesson: '다음 레슨',
    previousLesson: '이전 레슨',
    correct: '정답!',
    showMe: '보여 주기',
    levels: {
      beginner: '초급',
      intermediate: '중급',
      advanced: '고급',
    },
  },

  train: {
    title: '훈련',
    intro:
      '같은 포지션을 쓰는 네 가지 방법: 정확한 수 찾기, 빠르게 알아보기, 하루에 하나 풀기, 또는 내 실력 재기.',
    puzzles: '퍼즐',
    puzzlesBlurb:
      '포지션 하나, 찾을 수 하나. 난이도는 실력에 맞춰 바뀌고, 틀려도 문제가 끝나지 않습니다.',
    puzzlesDetail: '포지션 600만 개 · 주제 12개 · 개인 레이팅',
    rush: 'Puzzle rush',
    rushBlurb: '시간이 끝나기 전에 최대한 많은 포지션을. 여기서는 계산하지 않고 알아봅니다.',
    rushDetail: '3분, 5분 또는 서바이벌 · 세 번 틀리면 끝',
    daily: '오늘의 도전',
    dailyBlurb: '단 하나의 포지션, 같은 실력이면 모두 같습니다. 다음 포지션은 자정에 나옵니다.',
    dailyDetail: '연속 기록과 오늘의 임무에 포함됩니다',
    dailyDone: '완료',
    levelTest: '레벨 테스트',
    levelTestBlurb:
      '답에 따라 어려워지거나 쉬워지는 포지션 열두 개. 끝나면 추정 실력과 연습할 내용이 나옵니다.',
    levelTestDetail: '6분 · Elo와 퍼즐 레이팅에 영향 없음',
  },

  progress: {
    title: '실력 향상',
    intro:
      '배우기 위한 레슨과 커리어, 연습할 포지션, 가까이 있는 참고 자료. 어디서 시작할지는 내 단계가 알려 줍니다.',
    metaDesc: '내 단계, 레벨 테스트, 안내 레슨, 커리어, 퍼즐을 한곳에.',
    palier: '내 단계',
    palierBlurb: '내 수준에서 점수를 가장 많이 잃는 부분과 자주 놓치는 패턴.',
    palierDetail: '레이팅 또는 레벨 테스트 기준',
    levelTest: '레벨 테스트',
    levelTestBlurb:
      '답에 따라 어려워지거나 쉬워지는 포지션. 끝나면 단계와 연습할 점을 알려 줍니다.',
    levelTestDetail: 'Elo와 퍼즐 레이팅에 영향 없음',
    lessons: '안내 레슨',
    lessonsBlurb: '체스판과 매 수를 설명하는 목소리. 모두 열려 있습니다.',
    lessonsDetail: '규칙부터 오프닝 레퍼토리까지 레슨 {n}개',
    career: '커리어',
    careerBlurb: '레슨, 퍼즐, 대결이 있는 장을 하나씩 통과합니다.',
    careerDetail: '진행 상황을 저장하려면 계정이 필요합니다',
    puzzles: '퍼즐',
    puzzlesBlurb: '포지션 하나, 찾을 수 하나. 난이도는 나에게 맞춰집니다.',
    puzzlesDetail: '틀려도 문제가 끝나지 않습니다',
    daily: '오늘의 도전',
    dailyBlurb: '같은 수준의 모두에게 같은 포지션. 다음 문제는 자정에 나옵니다.',
    dailyDetail: '연속 기록에 포함됩니다',
    dailyDone: '완료',
  },

  level: {
    title: '레벨 테스트',
    intro:
      '열두 개의 포지션이 답에 따라 어려워지거나 쉬워집니다. 마지막에 예상 레벨과 실력 향상에 도움이 될 내용을 알려 드립니다.',
    howItWorks: '진행 방식',
    how1: '포지션 하나에 한 수, 그리고 다음으로. 맞히면 다음이 어려워지고 틀리면 쉬워집니다. 힌트도 재시도도 없습니다.',
    how2: '포지션은 Lichess 목록에서 왔고 난이도는 수백만 번의 시도로 측정되었습니다. 의견이 아니라 측정입니다.',
    how3: '테스트는 퍼즐 레이팅이나 Elo에 영향을 주지 않습니다. 약 6분 걸립니다.',
    lastTest: '지난 테스트: {elo} ({date}). 다시 하면 이 결과를 대체합니다.',
    start: '테스트 시작',
    seeMyTier: '내 단계 보기',
    loadFailed: '포지션을 불러오지 못했습니다.',
    serviceDown: '퍼즐 서비스에 연결할 수 없습니다.',
    needsCatalogue: '테스트는 곧 돌아옵니다. 그동안 대국을 둘 수 있습니다.',
    levelSetFailed: '레벨은 측정했지만 첫 상대를 설정하지 못했습니다.',
    positionOf: '포지션 {n} / {total}',
    positionRating: '레이팅 {cote}',
    whiteToPlay: '백 차례: 최선의 수를 찾으세요.',
    blackToPlay: '흑 차례: 최선의 수를 찾으세요.',
    found: '정답',
    missed: '실패',
    theMoveWas: '정답은',
    nothingToFix:
      '지금 고칠 것은 없습니다. 테스트는 재는 것이지 가르치는 것이 아닙니다. 이 주제는 마지막 목록에 다시 나옵니다.',
    nextPosition: '다음 포지션',
    seeMyLevel: '내 레벨 보기',
    whereWeAre: '측정 진행 상황',
    nextAround: '다음 포지션의 예상 레이팅:',
    narrowing: '답할 때마다 추정이 정확해집니다.',
    yourLevel: '예상 레벨',
    foundOf: '{reussies} / {total} 정답',
    inGame: '대국 기준, 대략: 앱 레이팅 척도',
    range: '{bas}~{haut} 사이',
    pickedUp: '레벨 테스트를 가져왔습니다',
    pickedUpHint: '시작 레이팅은 0이 아니라 {elo}입니다. 처음 몇 판으로 조정됩니다.',
    unknownPosition: '테스트의 포지션 하나를 찾을 수 없습니다.',
    incoherentRun: '끝까지 진행한 테스트로 보이지 않습니다.',
    onPuzzleScale: '퍼즐 척도',
    twoNumbers:
      '두 숫자가 다른 것은 정상입니다. 퍼즐은 찾을 것이 있다고 알려 주지만 대국은 그렇지 않습니다. 첫째는 상대를, 둘째는 연습 문제를 고를 때 쓰세요.',
    yourTier: '내 단계',
    firstOpponentBefore: '컴퓨터 대국 첫 추천 상대:',
    firstOpponentAfter:
      '{paliers}개 단계 모두 슬라이더로 양쪽으로 고를 수 있고, 레이팅은 대국으로만 바뀝니다.',
    whatProgresses: '지금 실력을 키워 주는 것',
    playAtThisLevel: '이 레벨로 두기',
    retake: '테스트 다시 보기',
  },

  tier: {
    sources: {
      partie: '대국 레이팅 기준',
      puzzle: '퍼즐 레이팅으로 추정',
      test: '레벨 테스트 기준',
      declare: '가입할 때 알려 준 내용 기준',
    },
    title: '내 단계',
    intro:
      '장 순서가 아니라 지금 레벨에서 점수를 가장 많이 잃는 순서로 정리한 과정입니다. 새로 배울 내용은 없고 순서만 있습니다.',
    yourLevel: '내 레벨',
    nextTierFrom: '다음 단계는 {min}부터: {nom}.',
    takeTest: '레벨 테스트 하기',
    retake: '테스트 다시 보기',
    fromDeclaration:
      '이 숫자는 측정이 아니라 가입할 때의 답변에서 나왔습니다. 열두 포지션이면 확인할 수 있습니다.',
    stale: '측정한 지 {jours}일 지났습니다. 그 뒤로 연습했다면 이 과정은 더 이상 맞지 않습니다.',
    testNeutral: '열두 포지션, 6분. 레이팅도 퍼즐 레이팅도 바뀌지 않습니다.',
    unknown:
      '아직 레벨을 모릅니다. 레이팅 대국도 퍼즐도 없습니다. 열두 포지션이면 충분하고 레이팅은 바뀌지 않습니다.',
    showAnyway: '초보자지만 그래도 보여 주기',
    weaknesses: '정말로 놓치는 것',
    weaknessesCount: '주제 {n}개 측정',
    weaknessesHint:
      '내 퍼즐에서 주제별로 계산합니다. 다섯 번 미만으로 본 것은 세지 않습니다. 두 번 중 두 번 틀린 것은 아무 의미가 없으니까요.',
    weaknessFound: '{total}개 중 {n}개 찾음',
    bestReturn: '지금 가장 효과가 큰 것',
    tierNamed: '단계:',
    eloAndAbove: '{min} Elo 이상',
    eloRange: '{min} – {max} Elo',
    leversCount: '핵심 {n}가지, 효과순',
    practise: '실전에 적용하기',
    practiseHint:
      '내 단계의 훈련 대국: 알맞은 상대, 미리 알려 주는 주제, 해설 모드, 그리고 주제가 어디서 나왔는지 정리.',
    session: '훈련 대국',
    sixTiers: '여섯 단계',
    backToMine: '내 단계로 돌아가기',
    alreadySeen: '이미 봄',
    lessonNamed: '레슨 · {titre}',
    guidedLesson: '안내 레슨',
    puzzlesOnTheme: '이 주제의 퍼즐',
    inGameSpeed: '({cadence}, 대국: {parties})',
    inGameSpeedOne: '({cadence}, 대국: {parties})',
    provisionalLeft: '— 아직 임시: 안정되려면 최소 {n}국 필요',
    testedOn: ' ({date})',
  },

  principles: {
    title: '원칙과 점검표',
    intro:
      '두기 전에 물을 네 가지 질문과 {n}개의 원칙. 각 원칙에는 적용되지 않는 경우도 함께 있습니다.',
    theMemo: '점검표',
    beforeEveryMove: '매번 두기 전에.',
    memoHint:
      '이 순서로 10초. 첫 번째 질문이 가장 중요하고 가장 자주 잊힙니다. 낮은 실력에서 가장 흔한 실수는 상대의 수를 보지 않고 자기 계획만 두는 것입니다.',
    showInGame: '내 대국 중에 점검표 표시',
    showInGameHint:
      '컴퓨터와 둘 때 보드 아래에 나오는 접이식 패널입니다. 습관이 되면 끄세요. 모든 도움의 목적이 그것입니다.',
    listTitle: '원칙과 예외',
    shownCount: '{n}개 표시',
    opening: '오프닝',
    endgame: '엔드게임',
    positional: '포지션 플레이',
    phase: '대국 단계',
    allPhases: '전체',
    middlegameShort: '미들게임',
    spokenPrinciple: '{regle} {pourquoi} 예외: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: '실전에 써 보기',
    practiseHint:
      '읽기만 한 원칙은 아무것도 바꾸지 않습니다. 스무 번 연속으로 써 본 원칙은 모든 것을 바꿉니다. 그래서 학습 대국은 시작하기 전에 주제를 알려 줍니다.',
    readAloud: '모든 원칙은 소리로 들을 수 있습니다. 오른쪽 스피커를 누르세요.',
  },

  puzzles: {
    solutionSpoken: '정답은 {coup}입니다',
    title: '퍼즐',
    streakChip: '{n}연속',
    whiteToPlay: '백 차례',
    blackToPlay: '흑 차례',
    next: '다음 퍼즐',
    retry: '다시 시도',
    showSolution: '풀이 보기',
    themes: '테마',
    streak: '연속',
    loadFailed: '퍼즐을 불러올 수 없습니다.',
    unusable: '이 퍼즐은 쓸 수 없습니다',
    unusableHint: '이 퍼즐의 포지션이 정답과 맞지 않습니다. 다음 퍼즐은 괜찮습니다.',
    noneAvailable: '이용할 수 있는 퍼즐이 없습니다',
    emptyBase: '퍼즐이 곧 돌아옵니다. 잠시 후 다시 시도하세요.',
    serviceDown: '퍼즐 서비스에 연결할 수 없습니다.',
    spokenWhite: '백이 둘 차례입니다. 최선의 수를 찾으세요.',
    spokenBlack: '흑이 둘 차례입니다. 최선의 수를 찾으세요.',
    onlyOne: '최선의 수를 찾으세요. 하나뿐입니다.',
    findBest: '— 최선의 수를 찾으세요',
    notIt: '아닙니다. 한 번 더 해 보세요.',
    solutionIs: '정답:',
    dailyDone: '오늘의 도전 완료!',
    dailyAlreadyDone: '오늘 이미 완료',
    dailyOnlyOne: '포지션 하나',
    timedRun: '시간 도전',
    solvedTitle: '풀었습니다!',
    solvedDaily: '오늘의 포지션이었습니다. 같은 레벨이면 모두 같습니다. 다음은 자정에 나옵니다.',
    solvedFirstTry: '한 번에 찾았습니다. 바로 그것을 봐야 했습니다.',
    solvedAfterTries: '잘하셨습니다. 같은 주제로 하나 더 풀어 익혀 두세요.',
    failedTitle: '실패',
    shouldHavePlayed: '정답은',
    replayRevealed: '포지션을 다시 두어 보세요. 직접 수를 두어야 모양이 한눈에 들어옵니다.',
    replayOrReveal:
      '포지션을 다시 두거나, 막히면 정답을 보세요. 직접 수를 두어야 모양이 한눈에 들어옵니다.',
    whatToSee: '봐야 했던 것',
    puzzleRating: '퍼즐 레이팅: {cote}',
    skip: '건너뛰기',
    restart: '처음부터',
    myQuests: '내 퀘스트',
    leaveDaily: '다른 퍼즐',
    seeCategory: '분류 보기',
    accountHint: '계정을 만들면 퍼즐 레이팅을 보고 같은 포지션을 피할 수 있습니다.',
    themeNames: {
      all: '전체',
      fork: '포크',
      pin: '핀',
      skewer: '스큐어',
      discoveredAttack: '디스커버드 어택',
      hangingPiece: '무방비 기물',
      mateIn1: '1수 메이트',
      mateIn2: '2수 메이트',
      backRankMate: '백랭크 메이트',
      sacrifice: '희생',
      promotion: '승진',
      zugzwang: '추크츠방',
      trappedPiece: '갇힌 기물',
      quietMove: '조용한 수',
    },
    dailyPuzzle: '오늘의 퍼즐',
  },

  session: {
    badge: '세션',
    opponentLevel: '{elo} Elo · 레벨 {niveau}',
    atThisTier: '이 단계에서: {n}',
    title: '훈련 대국',
    countOne: '세션 {n}회',
    countMany: '세션 {n}회',
    intro:
      '컴퓨터와 두는 한 판입니다. 비슷한 수준의 상대와 미리 정한 주제로 두고, 끝나면 그 주제가 어디서 나왔는지 알려 줍니다.',
    whichLevel: '어떤 수준으로',
    opponentBefore: '상대:',
    opponentAfter:
      ', 약 {elo} Elo로 내 수준과 비슷합니다. 실력 시험이 아닙니다. 상대가 너무 강하면 주제가 나올 기회가 없습니다.',
    whichTheme: '어떤 주제로',
    pickForMe: '대신 골라 주기',
    beforeStarting: '시작하기 전에',
    commentEachMove: '모든 수 해설',
    commentEachMoveHint:
      '내가 둘 때마다 이유와 함께 가장 좋은 세 가지 수를 보여 주고, 추천 수는 화살표로 표시합니다. 없어도 재미있습니다.',
    whatYouWatch: '눈여겨볼 것',
    atTheEnd: '끝나면',
    debriefPromise:
      '“{theme}”이(가) 나에게 유리하거나 불리하게 나온 포지션을 세고, 어떤 수였는지 알려 줍니다.',
    start: '세션 시작',
    pickTheme: '주제를 고르세요',
  },

  coach: {
    nav: '내 코치',
    navHint: 'Chess.com과 Lichess 대국을 살펴봅니다',
    metaTitle: '내 코치',
    metaDesc: '코치가 Chess.com과 Lichess 대국을 읽고 분석해 무엇을 연습할지 알려 줍니다.',
    title: '내 코치',
    intro: '자리에 없을 때도 Chess.com과 Lichess 대국을 분석합니다.',
    gateTitle: '코치를 쓰려면 계정이 필요합니다',
    gateWhy: '대국과 실수를 내 이름으로 보관합니다.',
    gain1: '저절로 분석되는 Chess.com과 Lichess 대국',
    gain2: '복습할 준비가 된 내 실수',
    gain3: '먼저 연습할 것',
    loadFailed: '코치에 연결할 수 없습니다.',
    saveFailed: '지금은 바꿀 수 없습니다.',
    toWorkOn: '연습할 것',
    opening: '오프닝',
    middlegame: '미들게임',
    endgame: '엔드게임',
    adviceOpening: '대국 초반에 가장 많이 잃습니다.',
    adviceMiddlegame: '대국 중반에 가장 많이 잃습니다.',
    adviceEndgame: '대국 후반에 가장 많이 잃습니다.',
    trainOpening: '내 오프닝 연습',
    trainMiddlegame: '퍼즐 풀기',
    trainEndgame: '엔드게임 두기',
    yourMistakes: '내 실수',
    nothingStandsOut: '특별한 점 없음',
    keepPlaying: '계속 두세요. 대국이 늘면 코치가 더 많이 알려 줍니다.',
    review: '내 실수 {n}개 복습',
    reviewOne: '내 실수 복습',
    won: '승',
    drawn: '무',
    lost: '패',
    accuracy: '정확도',
    lastGames: '최근 대국',
    noMistake: '실수 없음',
    mistakes: '실수 {n}개',
    mistakesOne: '실수 1개',
    accounts: '살펴보는 계정',
    follow: '살펴보기',
    stop: '그만하기',
    stopAria: '{service} 그만 살펴보기',
    homeLink: '내 코치 · 복습할 실수 {n}개',
    homeLinkOne: '내 코치 · 복습할 실수 1개',
    followThis: '코치가 내 대국을 살펴보게 하기',
    unknownPlayer: '이름을 찾을 수 없습니다.',
    stateWaiting: '코치가 대국을 찾는 중…',
    stateAnalysing: '대국 {n}개 분석 중…',
    stateAnalysingOne: '대국 1개 분석 중…',
    stateUpToDate: '최신 상태',
    stateTrouble: '응답이 없어 다시 시도합니다.',
  },

  revoir: {
    nav: '복습할 내 실수',
    navHint: '내가 한 실수를 알맞은 때에 다시',
    metaTitle: '복습할 내 실수',
    metaDesc: '분석에서 찾은 실수가 바르게 둘 때까지 점점 긴 간격으로 돌아옵니다.',
    title: '복습할 내 실수',
    intro: '분석에서 찾은 실수가 여기로 돌아옵니다. 수를 찾으면 나중에, 놓치면 내일 다시 나옵니다.',
    dueToday: '오늘 복습: {n}',
    box: '상자 {n} / {max}',
    findBetter: '{coup}보다 좋은 수 찾기',
    findBetterHint: '이 포지션에서 둔 수입니다. 더 좋은 수가 있었습니다.',
    dontKnow: '모르겠어요',
    notThis: '그 수가 아닙니다.',
    foundTitle: '찾았습니다',
    foundHint: '다시 나오는 날: {date}',
    missedTitle: '이번에는 아쉽네요',
    missedHint: '내일 다시 나옵니다.',
    bestWas: '최선의 수:',
    youPlayed: '내 대국에서:',
    why: '이유',
    next: '다음 포지션',
    finish: '끝내기',
    doneTitle: '복습 완료',
    doneScore: '오늘 찾은 수: {ok} / {n}',
    doneHint: '놓친 것은 내일, 나머지는 나중에 돌아옵니다.',
    backToProgress: '성장 페이지로 돌아가기',
    nothingDue: '오늘은 복습할 것이 없습니다',
    nothingDueHint: '다음 복습: {date}',
    noAnalysis: '아직 분석이 없습니다',
    noAnalysisHint:
      '로그인한 상태로 내 대국을 분석하면 실수가 여기로 오고, 바르게 둘 때까지 복습할 수 있습니다.',
    analyse: '대국 분석',
    noMistake: '실수를 찾지 못했습니다',
    noMistakeHint: '저장된 분석에 내 실수가 없거나 내 색을 알 수 없었습니다.',
    catchingUp: '분석에서 실수를 찾는 중…',
    loadFailed: '실수를 불러오지 못했습니다.',
    needsAccount: '실수 복습에는 계정이 필요합니다',
    needsAccountHint:
      '실수는 저장된 분석에서 나오고, 다음 날에도 나를 찾아와야 하므로 누구의 것인지 알아야 합니다.',
    gateTitle: '실수 복습에는 계정이 필요합니다',
    gateWhy: '포지션은 저장된 분석에서 나오고, 일정은 날마다 나를 기억해야 합니다.',
    gain1: '분석한 모든 대국에서 골라낸 내 실수',
    gain2: '찾아내는 동안 1, 2, 4, 8, 16일 뒤에 다시 나옵니다',
    gain3: '포지션을 두고 나면 실수마다 설명이 나옵니다',
  },

  mesOuvertures: {
    nav: '내 오프닝',
    navHint: '골라서 외울 때까지 반복하세요',
    metaTitle: '내 오프닝',
    metaDesc: '오프닝을 고르고, 점점 간격을 늘려 가며 한 수씩 외울 때까지 반복하세요.',
    title: '내 오프닝',
    intro: '오프닝을 고르고 외울 때까지 반복하세요.',
    asWhite: '백으로',
    asBlack: '흑으로',
    pickOne: '아래에서 첫 오프닝을 고르세요.',
    upToDate: '모두 끝냈습니다. 다음 연습: {date}.',
    today: '둘 변화 {n}개',
    todayOne: '둘 변화 1개',
    start: '시작',
    progressOf: '진행 상황: {nom}',
    replay: '다시 두기: {nom}',
    quit: '나가기',
    doneTitle: '연습 끝',
    doneHint: '변화는 알맞은 때에 다시 나옵니다.',
    backToList: '내 오프닝',
    yourMove: '어떤 수를 두시겠어요?',
    playThis: '{coup} 두기',
    alsoPlayed: '그 수도 둡니다. 다른 수를 찾아보세요.',
    showMe: '보여 주기',
    seen: '이제 도움 없이 직접 두세요',
    clean: '실수 없음',
    again: '연습 끝에 다시 나옵니다',
    fromMemory: '외워서 다시 두기',
    next: '계속',
    train: '연습하기',
  },

  rush: {
    errorsOf: '실수 {n} / {max}',
    errorsOfOne: '실수 {n} / {max}',
    title: '시간 도전',
    whiteToPlay: '백 차례: 빨리 수를 찾으세요.',
    blackToPlay: '흑 차례: 빨리 수를 찾으세요.',
    hint: '퍼즐이 이어지며 점점 어려워집니다. 세 번 틀리면 끝납니다.',
    threeMinutes: '3분',
    threeMinutesHint: '가장 긴장되는 모드. 계산 대신 알아보게 됩니다.',
    fiveMinutes: '5분',
    fiveMinutesHint: '리듬을 찾기에 알맞은 시간입니다.',
    survival: '서바이벌',
    survivalHint: '시계 없음. 세 번 틀리면 끝입니다.',
    preparing: '준비 중…',
    start: '시작',
    footer:
      '퍼즐은 찾는 법을, 이 러시는 알아보는 법을 가르칩니다. 빠른 대국에서 가장 부족한 능력입니다.',
    backToPuzzles: '퍼즐로 돌아가기',
    solvedCount: '푼 퍼즐',
    solvedOne: '개 해결',
    recordIs: '내 기록:',
    puzzlesWord: '퍼즐.',
    solvedWord: '해결',
    newRecord: '신기록',
    recordStays: '기록은 그대로 {n}입니다.',
    playAgain: '다시 하기',
    changeMode: '모드 변경',
    stopRun: '그만하기',
  },

  duel: {
    title: '퍼즐 대결',
    hint: '같은 퍼즐, 3분, 실수는 세 번까지. 더 많이 푼 사람이 이깁니다.',
    challenge: '도전',
    challengeFriend: '친구에게 도전',
    noFriends: '아직 도전할 상대가 없습니다',
    noFriendsHint: '친구를 추가한 뒤 돌아오세요.',
    addFriend: '친구 추가',
    needsAccount: '대결에는 계정이 필요합니다',
    from: '{pseudo}님이 퍼즐 대결을 신청했습니다',
    detail: '{n}분 · 같은 퍼즐',
    waitingAnswer: '{pseudo}님의 답을 기다리는 중…',
    waitingPlayer: '{pseudo}님을 기다리는 중…',
    waitingHint: '두 사람이 모두 오면 대결이 시작됩니다.',
    declined: '{pseudo}님이 거절했습니다.',
    gone: '이 대결은 더 이상 없습니다',
    allDuels: '친구 고르기',
    getReady: '준비됐나요?',
    seriesOver: '끝냈습니다!',
    waitingEnd: '{pseudo}님은 아직 푸는 중입니다.',
    won: '이겼습니다!',
    lost: '졌습니다',
    draw: '무승부',
    fewerErrors: '실수 수로 결정되었습니다.',
    rematch: '다시 대결',
    stop: '그만하기',
    offline: '연결이 끊겼습니다. 다시 시도하는 중…',
  },

  correspondence: {
    daysLeft: '{n}일 남음',
    dayLeftOne: '{n}일 남음',
    title: '통신 대국',
    hint: '편할 때 한 수씩. 화면 앞에서 기다리는 사람은 없습니다.',
    needsAccount: '통신 대국에는 계정이 필요합니다',
    needsAccountHint: '몇 주 동안 이어지는 대국은 매번 나를 찾을 수 있어야 합니다.',
    moveRefused: '수가 거부되었습니다.',
    noGame: '대국이 없습니다. 연락처의 누군가와 시작하세요.',
    newGame: '새 대국',
    newGameHint: '대국 화면에서 일 단위 시간을 고르면 시작됩니다.',
    playSomeone: '다른 사람과 두기',
    yourTurnIn: '내 차례: {temps}',
    waiting: '대기 중',
    finished: '종료 · {resultat}',
    yourTurnShort: '내 차례 · {temps}',
    waitingShort: '대기 중',
    overdue: '기한 지남',
    hoursLeft: '{n}시간 남음',
    resignConfirm: '이 대국을 기권할까요?',
    pickAGame: '왼쪽에서 대국을 고르거나 목록의 사람과 새로 시작하세요.',
    versus: '상대: {nom}',
    youPlayDay: '· 내 색: {couleur} · 한 수당 일수: {n}',
    youPlayDays: '· 내 색: {couleur} · 한 수당 일수: {n}',
    gameOver: '대국 종료: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: '기본 메이트',
        texte:
          '홀로 남은 킹을 메이트하기: 퀸, 룩, 룩 두 개, 비숍 두 개, 그리고 마지막으로 비숍과 나이트. 제대로 된 방법이 필요한 것은 마지막뿐입니다. 이 기술이 없으면 기물을 따도 소용이 없습니다.',
      },
      pawn: {
        nom: '폰 엔드게임',
        texte:
          '킹과 폰만 남습니다. 보기에는 가장 단순하지만 가장 냉정합니다. 느슨한 한 수가 승리를 무승부로 바꿉니다. 오포지션과 정사각형 규칙을 여기서 배웁니다.',
      },
      bishop: {
        nom: '비숍 엔드게임',
        texte:
          '비숍은 열린 포지션에서 강하지만 칸의 절반만 지배합니다. 그래서 색이 틀린 비숍의 함정이 생기고, 폰 하나 앞서 이겨야 할 엔드게임이 무승부가 됩니다.',
      },
      knight: {
        nom: '나이트 엔드게임',
        texte:
          '나이트는 느립니다. 보드를 가로지르는 데 여러 수가 걸립니다. 이 엔드게임에서는 나이트보다 킹의 위치가 훨씬 중요합니다.',
      },
      'knight-bishop': {
        nom: '비숍 대 나이트',
        texte:
          '고전적인 맞대결입니다. 양쪽 날개에 폰이 있는 열린 포지션이면 비숍이 지배하고, 폰이 막힌 닫힌 포지션이면 나이트가 앞섭니다.',
      },
      'rook-pawn': {
        nom: '룩과 폰 엔드게임',
        texte:
          '실전에서 단연 가장 흔합니다. 루세나, 필리도르, 통과한 폰 뒤의 룩. 핵심 포지션 몇 개면 수백 판을 살리거나 이길 수 있습니다.',
      },
      'rook-pieces': {
        nom: '룩 대 다른 기물',
        texte:
          '룩 대 비숍, 대 나이트, 대 마이너 기물 두 개. 균형이 다른 싸움이라 점수 계산이 거의 아무것도 말해 주지 않습니다.',
      },
      queen: {
        nom: '퀸 엔드게임',
        texte: '퀸은 끊임없이 체크를 겁니다. 강제 승리와 영구 체크 사이, 칼날 위의 엔드게임입니다.',
      },
    },
    configurations: '배치 {n}가지',
    solvedOf: '{n} / {total} 해결',
    drawHeld: '무승부를 지켰습니다!',
    missingBase: '엔드게임을 쓸 수 없음',
    source: '포지션 출처: {depot}, GPL-3.0 라이선스.',
    missingBaseHint: '엔드게임이 곧 돌아옵니다. 잠시 후 다시 시도하세요.',
    title: '엔드게임 훈련',
    intro:
      '분류된 포지션 {n}개. 이기기 또는 무승부 지키기라는 목표가 주어지고, 컴퓨터는 최선을 다해 막습니다. 끝까지 두어야 합니다. 외울 정답은 없습니다.',
    yourObjective: '내 목표',
    piecesCount: '기물 {n}개',
    solved: '해결한 엔드게임',
    difficultyOf: '난이도 {n}/5',
    spokenDraw: '내 색: {couleur}. 무승부를 지키세요.',
    spokenMate: ' 최선의 경우 {n}수 만에 메이트입니다.',
    playAndWin: '내 색: {couleur}. 이 포지션을 이기세요.{mat}',
    allFamilies: '모든 종류',
    win: '이기기',
    holdDraw: '무승부 지키기',
    mateIn: ' · {n}수 메이트',
    winWithMate: '이기기: 최선의 경우 {n}수 메이트',
    wonMessage: '이겼습니다. 이제 이 기술은 내 것입니다.',
    drawnMessage: '무승부를 지켰습니다. 바로 그것이 필요했습니다.',
    thisExercise: '이 연습',
    listenInstruction: '과제 듣기',
    youPlay: '내 색: {couleur}. 컴퓨터는 온 힘을 다해 막습니다. 아무것도 거저 주지 않습니다.',
    won: '이겼습니다!',
    missed: '목표 실패',
    lost: '진 포지션',
    retryWin:
      '이긴 포지션이었습니다. 다시 해 보세요. 엔드게임에서는 한 번의 부정확함으로 모두 날아갈 수 있습니다.',
    retryDraw: '버텨야 했습니다. 킹이 가야 할 정확한 칸을 찾으며 다시 해 보세요.',
    acquired: '기술을 익혔습니다. 조금 더 어려운 다음 포지션으로 넘어가세요.',
    fiftyMoves:
      '50수 규칙이 적용됩니다. 진전이 없으면 무승부로 끝나며, 이기는 것이 목표일 때는 실패입니다.',
  },

  clock: {
    noMove: '기록된 수가 없습니다.',
    noMoveHint: '전자 보드를 연결하면 대국이 저절로 기록됩니다.',
    intro:
      '두 사람 사이에 기기를 놓으세요. 수를 둔 뒤 각자 자기 쪽을 누릅니다. 기계식 시계와 같습니다. 전자 보드가 있으면 아무것도 누르지 않아도 됩니다. 수를 읽고, 시계를 바꾸고, 대국을 기록합니다.',
    start: '시작: 백 차례',
    startHint: '첫 터치는 시간을 줄이지 않고 백의 시계를 시작합니다.',
    analyse: '대국 분석',
    asSeenByBoard: '보드가 본 대국',
  },

  savedAnalyses: {
    sourceLocal: '여기서 둔 대국',
    sourceChesscom: 'Chess.com에서 가져옴',
    sourceLichess: 'Lichess에서 가져옴',
    sourcePgn: '붙여 넣은 PGN',
    depth: '깊이 {n}',
    accuracy: '정확도: {n}%',
    unshareAria: '{blancs} – {noirs} 분석 공유 중지',
    shareAria: '{blancs} – {noirs} 분석 공유',
    title: '내 분석',
    unshare: '공유 중지: 링크가 작동하지 않게 됩니다',
    share: '링크로 공유, 계정 불필요',
    forget: '이 분석 지우기',
    forgetNamed: '{blancs} – {noirs} 분석 지우기',
    removeFailed: '취소하지 못했습니다.',
    linkRemoved: '링크를 취소했습니다',
    linkRemovedHint: '이 링크로는 더 이상 분석을 열 수 없습니다.',
    shareFailed: '공유하지 못했습니다.',
    linkCopied: '링크를 복사했습니다',
    shareLink: '공유 링크',
    deleteFailed: '삭제하지 못했습니다.',
    hint: '이미 계산되어 바로 열립니다. 엔진이 다시 계산하지 않습니다.',
  },

  streak: {
    days: '{n}일',
    dayOne: '{n}일',
    daysShort: '{n}일',
    record: '최고: {n}',
    inARow: '{n}일 연속',
    inARowOne: '{n}일 연속',
    goToDaily: '일 연속: 오늘의 도전으로',
    seeStreak: '일 연속: 연속 기록 보기',
    streakOf: '연속 {n}',
    lastSevenDays: '최근 7일 · 오른쪽이 오늘',
    resetsToZero: '하루를 비우면 불꽃이 0부터 다시 시작합니다.',
    todayBefore: '오늘:',
    questsOf: '/ {total}개 임무.',
    questOf: '/ {total}개 임무.',
    atStake: ' 연속 기록이 끊길 수 있습니다.',
    dailyAlreadyDone: '오늘의 도전 완료',
    takeDaily: '오늘의 도전 하기',
    ofOneDay: '{n}일 연속',
    ofDays: '{n}일 연속',
    dayCounts: '임무 {n}개 중 하나만 끝내도 그날이 인정됩니다. 오늘의 도전도 그중 하나입니다.',
    otherQuests: '다른 임무 {n}개 보기',
  },

  stakes: {
    listenStakes: '핵심 듣기: {nom}',
    spoken:
      '{nom}. {idee} 구조: {structure} 백의 계획: {planBlancs} 흑의 계획: {planNoirs} 함정: {piege}',
    forWhite: '백을 위해',
    forBlack: '흑을 위해',
    whitePlan: '백의 계획',
    blackPlan: '흑의 계획',
    structure: '구조',
    trap: '함정',
    guidedLesson: '안내 레슨',
    seeOnBoard: '보드에서 보기',
  },

  errors: {
    somethingWrong: '문제가 생겼습니다',
    somethingWrongHint:
      '화면을 표시하지 못했습니다. 사용자 잘못이 아니며 아마 일시적일 것입니다. 보통 다시 시도하면 됩니다.',
    notFound: '없는 페이지입니다',
    notFoundHint: '주소가 오래되었거나, 찾는 대국, 프로필, 연구가 삭제되었을 수 있습니다.',
    incidentRef: '사고 번호:',
    backHome: '홈으로 돌아가기',
    playAGame: '대국하기',
  },

  arenas: {
    running: '진행 중',
    scheduled: '예정',
    finished: '종료',
    createFailed: '만들지 못했습니다.',
    created: '아레나를 만들었습니다.',
    createdHint: '5분 뒤에 시작합니다.',
    soloBlurb: '나 대 컴퓨터. 고른 실력 또는 다양한 실력의 상대 셋에서 일곱, 순위는 점수로.',
    title: '아레나',
    hint: '언제든 오고 가세요. 한 판이 끝나면 바로 새 상대가 정해집니다.',
    namePlaceholder: '아레나 이름: ‘목요일 블리츠’',
    nameAria: '새 아레나 이름',
    create: '만들기',
    createHint: '한 판 3분, 아레나 45분, 5분 뒤 시작.',
    none: '아레나 없음',
    noneSignedIn: '하나 만들어 보세요. 5분 뒤 시작하니 다른 사람도 올 수 있습니다.',
    noneSignedOut: '만들려면 로그인하세요.',
    footer:
      '아레나는 사람이 많아야 재미있습니다. 셋이면 대기실이나 다름없습니다. 열기 전에 친구들에게 알리세요.',
  },

  openings: {
    volumes: {
      A: {
        nom: '플랭크 오프닝',
        texte: '1.e4도 1.d4 d5도 아닌 모든 것: 잉글리시, 레티, 더치, 베노니.',
      },
      B: {
        nom: '세미 오픈 게임',
        texte: '1.e4에 1…e5 이외로 응수: 시실리안, 카로칸, 피르츠, 스칸디나비안.',
      },
      C: {
        nom: '오픈 게임과 프렌치',
        texte: '1.e4 e5: 루이 로페즈, 이탈리안, 킹스 갬빗, 그리고 프렌치 디펜스.',
      },
      D: {
        nom: '클로즈드 게임과 그륀펠트',
        texte: '1.d4 d5: 퀸스 갬빗과 수많은 갈래, 그리고 그륀펠트.',
      },
      E: {
        nom: '인디언 디펜스',
        texte: '2…d5 없는 1.d4 Nf6: 님조 인디언, 퀸스 인디언, 킹스 인디언, 카탈란.',
      },
    },
    englishName: '영어 이름: {nom}',
    movesCount: '{n}수',
    movesCountOne: '{n}수',
    gamesCount: '{n}국',
    moveGames: '{coup}: {n}국',
    title: '오프닝',
    whiteWins: '백',
    blackWins: '흑',
    catalogued: '오프닝 {n}개 수록.',
    bothColours: '양쪽 색을 모두 직접 둡니다',
    bothColoursAfter:
      '— 연구용 보드라 상대가 응수하지 않습니다. 한 수씩 두며 각 갈래가 어디로 가는지 살펴보세요.',
    stakesLink: '클럽에서 두는 오프닝 {n}개의 핵심',
    exactlyListed: '포지션이 정확히 등록되어 있습니다.',
    lastKnown: '알려진 마지막 포지션은 {n}수입니다. 이론을 벗어났습니다.',
    startHint:
      '보드에서 첫 수를 두거나 목록에서 오프닝을 고르세요. 가지마다 이름과 코드가 있어 오프닝이 점점 뚜렷해집니다.',
    unlisted: '목록에 없는 포지션입니다. 알려진 수를 두거나 오프닝을 고르세요.',
    continuations: '이론상 이어지는 수',
    searchOpening: '오프닝 또는 ECO 코드 검색…',
    searchAria: '오프닝 찾기',
    searchTitle: '오프닝 검색',
    searchHint: '이름(시실리안, 프렌치, 퀸스 갬빗)을 입력하거나 위에서 ECO 권을 고르세요.',
    datasetNote: '데이터 {source}, 퍼블릭 도메인(CC0).',
    bandBeginner: '초급',
    bandClub: '클럽',
    bandStrong: '강자',
    whatIsPlayed: '여기서 두는 수',
    coverageBefore: '통계가 다루는 범위는 처음',
    coverageStrong: '{n}수',
    coverageAfter: '입니다. 그 뒤로는 포지션이 너무 드물어 비율에 의미가 없습니다.',
    tooRare:
      '이 수준에서 이 포지션으로 둔 대국이 마흔 국보다 적어 솔직하게 말할 수 있는 것이 없습니다. 이미 잘 알려진 길을 벗어났습니다.',
    footer:
      '{parties}국 · {total}수 중 {coup}수 · 두 번째 비율은 둘 차례인 쪽의 득점률이며 무승부는 0.5점입니다.',
  },

  chapitres: {
    c1: {
      titre: '기물과 행마',
      objectif: '모든 기물을 움직이고 체크메이트를 알아봅니다.',
    },
    c2: {
      titre: '아무것도 내버려 두지 않기',
      objectif: '수를 두기 전마다 상대가 무엇을 잡을 수 있는지 확인합니다.',
    },
    c3: {
      titre: '기물 꺼내기',
      objectif: '전개, 캐슬링, 중앙 차지. 이 순서대로.',
    },
    c4: {
      titre: '포크와 핀',
      objectif: '가장 많은 대국을 이기게 하는 두 전술을 찾아냅니다.',
    },
    c5: {
      titre: '이긴 대국 마무리하기',
      objectif: '퀸으로, 그다음 룩으로 메이트. 망설임 없이.',
    },
    c6: {
      titre: '공격 버티기',
      objectif: '당황하지 말고 막은 다음 중앙에서 반격합니다.',
    },
    c7: {
      titre: '기물 계산하기',
      objectif: '교환하기 전에 좋은 교환인지 압니다.',
    },
    c8: {
      titre: '나만의 오프닝',
      objectif: '어느 색이든 처음 여덟 수를 생각 없이 둡니다.',
    },
    c9: {
      titre: '갬빗을 받을까 거절할까',
      objectif: '내준 폰과 그 대가로 드는 시간을 견줍니다.',
    },
    c10: {
      titre: '폰 엔드게임',
      objectif: '모두가 지는 엔드게임, 킹과 폰 싸움을 이깁니다.',
    },
    c11: {
      titre: '한 수가 아니라 계획',
      objectif: '상대 진영의 약점을 하나 골라 그쪽으로 세 수를 둡니다.',
    },
    c12: {
      titre: '안전망 없이',
      objectif: '힌트도 해설도 없는 온전한 한 판. 오직 나 혼자.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: '첫걸음',
      condition: '1장 마치기',
    },
    'sans-faute': {
      nom: '완벽',
      condition: '한 장에서 별 세 개 받기',
    },
    triplette: {
      nom: '해트트릭',
      condition: '세 장에서 별 세 개씩',
    },
    tacticien: {
      nom: '전술가',
      condition: '커리어 퍼즐 25개 풀기',
    },
    erudit: {
      nom: '박학다식',
      condition: '커리어 레슨 열두 개 모두 보기',
    },
    revanche: {
      nom: '설욕',
      condition: '3연패 뒤에 이기기',
    },
    expeditif: {
      nom: '질주',
      condition: '25수 안에 대국 이기기',
    },
    chirurgien: {
      nom: '침착한 손',
      condition: '도움 없이 대결 이기기',
    },
    'mi-chemin': {
      nom: '반환점',
      condition: '7장에 도달하기',
    },
    'sans-filet': {
      nom: '안전망 없이',
      condition: '12장 마치기',
    },
    couronne: {
      nom: '왕관',
      condition: '커리어 전체 마치기',
    },
  },

  career: {
    tag: '커리어 모드',
    intro:
      '“기물이 움직이는 법을 안다”에서 “도움 없이 한 판 전체”까지. 각 장에는 레슨 하나, 퍼즐 다섯 개, 그리고 연습할 내용에 맞춰 고른 상대가 있습니다.',
    needsAccount: '커리어는 진행 위치를 기억합니다.',
    needsAccountHint:
      '열두 장의 진행 상황을 저장하려면 계정이 필요합니다. 무료이며 이름과 비밀번호만 있으면 됩니다.',
    restartConfirm: '커리어를 1장부터 다시 시작할까요?',
    restartHint: '커리어의 별, 점수, 업적이 지워집니다.',
    restartAction: '처음부터',
    restarted: '커리어를 초기화했습니다.',
    restartFailed: '다시 시작하지 못했습니다.',
    finished: '커리어 완료.',
    finishedHint:
      '열두 장을 모두 마쳤습니다. 다음은 사람과의 대국입니다. 진짜 놀라움은 거기서 시작됩니다.',
    challengeSomeone: '누군가에게 도전하기',
    doItAllAgain: '모두 다시 하기',
    restart: '다시 시작',
    starsTitle: '모든 장에서 얻은 별',
    badgesTitle: '달성한 업적',
    losingStreak: '{n}연패: 그럴 수 있습니다.',
    easedBefore: '이번 시도에서는 상대 실력이 내려갑니다:',
    easedAfter:
      '– 감을 되찾을 수 있을 만큼입니다. 한 판 더 두기보다 레슨을 다시 보는 편이 도움이 될 때가 많습니다. 점수를 잃는 이유가 거기에 설명되어 있습니다.',
    easedNone:
      '상대는 이미 가장 약한 단계입니다. 더 쉬운 상대는 없습니다. 한 판 더 두기보다 레슨을 다시 보는 편이 도움이 될 때가 많습니다. 점수를 잃는 이유가 거기에 설명되어 있습니다.',
    reviewLesson: '레슨 복습',
    playAnyway: '그래도 두기',
    comingUp: '곧 공개',
    starsOf3: '별 {n}/3',
    chapterOf: '{total}장 중 {n}장',
    allDone: '모두 끝냈습니다. 다음 장이 열립니다.',
    streakNote: '{n}패: 불리하게 계산되지 않습니다. 승리만 앞으로 나아가게 합니다.',
    streakNotePlural: '{n}패: 불리하게 계산되지 않습니다. 승리만 앞으로 나아가게 합니다.',
    badges: '업적 · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: '{pseudo}님의 요청 거절',
    nowFriends: '{pseudo}님도 요청을 보냈습니다. 이제 친구입니다.',
    requestSent: '{pseudo}님에게 요청을 보냈습니다.',
    watchGameOf: '{pseudo} 대 {adversaire} 대국 관전',
    seeProfileOf: '{pseudo}님의 프로필 보기',
    title: '내 친구',
    hint: '함께 두는 사람을 추가하고 클릭 한 번으로 대국을 시작하세요.',
    needsAccount: '연락처에는 계정이 필요합니다',
    needsAccountHint:
      '친구는 사용자 이름으로 찾으므로 나도 이름이 필요합니다. 10초면 되고 이메일은 필요 없습니다.',
    challengeSent: '{pseudo}님에게 도전을 보냈습니다.',
    challengeSentHint: '답을 기다리는 중입니다.',
    copyRefused: '브라우저가 복사를 거부했습니다.',
    copyRefusedHint: '링크를 직접 선택하세요.',
    inviteTitle: '아직 여기 없는 사람 초대하기',
    inviteHint: '이 링크를 보내세요. 계정을 만들면 바로 친구가 됩니다.',
    oneRequest: '친구 요청 1건',
    manyRequests: '친구 요청 {n}건',
    accept: '수락',
    decline: '거절',
    addExisting: '이미 가입한 사람 추가',
    searchPlaceholder: '사용자 이름…',
    searchAria: '플레이어 찾기',
    nobodyNamed: '그 이름을 가진 사람이 없습니다. 초대 링크를 보내 보세요.',
    add: '추가',
    myBook: '내 연락처',
    timeControl: '제한 시간',
    emptyBook: '아직 아무도 없습니다. 초대 링크를 보내거나 가입한 사람의 이름을 찾아보세요.',
    cancelChallenge: '이 도전 취소',
    challengeSomeone: '{pseudo}님에게 도전',
    play: '대국',
    removeFromBook: '{pseudo}님을 목록에서 삭제',
    remove: '{pseudo}님 제거',
    pendingRequests: '대기 중인 친구 요청:',
    pendingGames: '대기 중인 대국',
    linkGame: '링크 대국',
    ratedSuffix: ' · 레이팅',
    join: '참가',
    deleteGame: '이 대국 삭제',
    expired: '만료됨',
    expiresIn: '{temps} 후 만료',
    online: '온라인',
    offline: '오프라인',
  },

  password: {
    title: '비밀번호 찾기',
    disabled: '이 서버에서는 이메일 복구가 켜져 있지 않습니다.',
    intro: '계정 주소를 적으면 새 비밀번호를 정할 링크를 보내 드립니다.',
    notPossible: '여기서는 아직 안 됩니다',
    notPossibleHint: '이 서버는 지금 이메일을 보내지 않아 링크를 보낼 수 없습니다.',
    askTheHost:
      '이 사이트 운영자에게 연락하면 다시 들어올 수 있습니다. 비밀번호는 바뀌지 않았습니다.',
    backToSignIn: '로그인으로 돌아가기',
    sent: '보냈습니다',
    sentBody: '이 주소의 계정이 있다면 링크가 가는 중입니다. 한 시간 동안 유효합니다.',
    checkSpam: '몇 분이 지나도 오지 않았나요? 스팸함을 확인하세요.',
    emailLabel: '이메일 주소',
    emailHint: '가입할 때 적은 주소입니다.',
    sending: '보내는 중…',
    sendLink: '링크 보내기',
    requestFailed: '요청에 실패했습니다.',
    serverUnreachable: '서버에 연결할 수 없습니다.',
    noEmailNote: '주소가 확인된 계정만 복구할 수 있습니다.',
  },

  profile: {
    unavailable: '프로필을 볼 수 없어요',
    addressConfirmed: '확인된 주소: {adresse}',
    eloAndPeak: 'Elo {elo} · 최고 {record}',
    winsShort: '{n}승',
    drawsShort: '{n}무',
    lossesShort: '{n}패',
    statistics: '통계',
    weaknesses: '연습할 것',
    memberSinceDate: '{date}부터 회원',
    sinceGames: '{date}부터, 레이팅 대국 {parties}국.',
    seeYouSoon: '또 만나요!',
    deleteFailed: '삭제하지 못했습니다.',
    gameNotFound: '대국을 찾을 수 없어요.',
    gameNotFoundHint: '삭제됐을 수 있어요.',
    analysisFailed: '분석할 수 없어요.',
    noSuchAccount: '‘{pseudo}’ 계정이 없습니다.',
    serviceDown: '프로필 서비스가 응답하지 않습니다. 잠시 후 다시 시도하세요.',
    seeLeaderboard: '순위표 보기',
    yourRatings: '내 레이팅',
    theirRatings: '상대의 레이팅',
    detailedStats: '자세한 통계',
    noRatedGame: '레이팅 대국 없음',
    noRatedGameHint: '다른 계정과 첫 레이팅 대국을 마치면 레이팅이 표시돼요.',
    challengeFriend: '친구에게 도전',
    ratingHistoryTitle: '레이팅 변화',
    recentGames: '최근 대국',
    noGameSaved: '저장된 대국 없음',
    unlistedOpening: '목록에 없는 오프닝',
    halfMoves: '반수 {n}개',
    accuracySuffix: ' · 정확도 {n}%',
    analyseThisGame: '이 대국 분석',
    analyseAgainst: '{adversaire}님과의 대국 분석',
    forgetThisGame: '이 대국을 기록에서 삭제',
    forgetAgainst: '{adversaire} 상대 대국 삭제',
    collapseList: '목록 접기',
    showOthers: '나머지 {n}국 보기',
    yourAccount: '내 계정',
    signOut: '로그아웃',
    highestLowest: '최고: {max} · 최저: {min}',
    today: '오늘',
    yesterday: '어제',
    daysAgo: '{n}일 전',
    weeksAgo: '{n}주 전',
    emailToConfirm: '확인이 필요한 주소',
    emailNoMail:
      ' 이 서버는 아직 메일을 보내지 않아요. 지금은 확인할 수 없지만 주소는 저장돼 있어요.',
    emailUntilThen: ' 그때까지는 비밀번호를 되찾는 데 쓸 수 없어요.',
    linkResent: '링크를 다시 보냈어요.',
    linkResentHint: '받은 편지함을 확인하세요.',
    emailSent: '보냄',
    emailUnavailable: '사용할 수 없음',
    emailConfirm: '확인',
  },

  stats: {
    whatMeans: '{mot}의 뜻',
    colourSplit: '백으로 {blancs}, 흑으로 {noirs}',
    title: '내 통계',
    hint: '끝난 대국 {n}국 기준.',
    needsAccount: '통계에는 계정이 필요합니다',
    needsAccountHint: '저장된 대국으로 계산하므로 어느 것이 내 대국인지 알아야 합니다.',
    noGame: '아직 레이팅 대국이 없습니다',
    noGameHint: '친구와 몇 판 두면 통계가 여기에 나타납니다.',
    days30: '30일',
    year1: '1년',
    all: '전체',
    allGames: '모든 대국',
    asWhite: '백으로',
    asBlack: '흑으로',
    gamesCount: '{n}국',
    weakSpot: '약점:',
    thisOpening: '이 오프닝',
    unlistedOpening: '목록에 없는 오프닝',
    weakSpotAfter: '— {parties}국에서 득점률 {taux}%. 가장 연습할 가치가 있는 변화입니다.',
    byOpening: '오프닝별',
    noOpening: '세 번 이상 둔 오프닝이 없습니다. 결론을 내리기에는 이릅니다.',
    bySpeed: '시간별',
    howGamesEnd: '대국이 끝나는 방식',
    wonCount: '{n}승',
    wonOne: '{n}승',
    scoreBefore: '가장 높은 득점률:',
    scoreAround: '({heure}시쯤). 가장 낮은 득점률:',
    scoreAgainst: '({heure}시쯤).',
    serverHour:
      '서버 시간이며 내 시간이 아닙니다. 시간대는 저장하지 않습니다. 차이는 의미가 있지만 정확한 시각은 덜합니다.',
    clickToExplain: '오프닝, 시간 방식, 엔드게임 이름을 누르면 무슨 뜻인지 볼 수 있습니다.',
    endings: {
      checkmate: '체크메이트',
      resigned: '기권',
      timeout: '시간 초과',
      draw: '무승부',
      stalemate: '스테일메이트',
      abandoned: '상대가 나감',
      aborted: '취소됨',
    },
  },

  systeme: {
    salon: {
      joined: '{name} 님이 대국에 들어왔어요.',
      disconnected: '{name} 님의 연결이 끊겼어요.',
      declined: '{name} 님이 대국을 원하지 않아요. 대국이 취소됐어요.',
      left: '{name} 님이 대국을 떠났어요.',
      drawDeclined: '무승부가 거절됐어요.',
      takeback: '수를 물렀어요.',
      hint: '{name} 님이 엔진에게 힌트를 요청했어요.',
      hintSomeone: '누군가 엔진에게 힌트를 요청했어요.',
      noShow: '{name} 님이 기다리지 않아 대국이 취소됐어요.',
      notReconnected: '{name} 님이 다시 연결하지 않았어요.',
      idleAborted: '아무도 두지 않아 대국이 취소됐어요.',
      aborted: '대국이 취소됐어요.',
      restarting: '서버가 다시 시작되는 중이에요. 대국은 곧 이어져요.',
    },
  },

  notifications: {
    title: '알림',
    thisDeviceOnly: '이 기기에서만.',
    channelInvitation: '대국 초대',
    channelFriends: '친구',
    channelCorrespondence: '통신 대국',
    channelDailyChallenge: '오늘의 도전',
    iosNeedsInstall:
      'iPhone과 iPad에서는 앱을 설치해야 알림이 옵니다. 공유 버튼을 누르고 “홈 화면에 추가”를 고른 뒤 아이콘으로 다시 들어오세요.',
    unsupported: '이 브라우저는 알림을 받을 수 없습니다.',
    needsAccount: '계정이 필요합니다. 초대는 받을 사람이 있어야 하니까요.',
    refused: '이 사이트의 알림이 거부되었습니다. 주소 옆 브라우저 설정에서 허용하세요.',
    refusedApp: '앱 알림이 꺼져 있습니다. 휴대폰 설정에서 켜세요: 앱, Le Coup Parfait, 알림.',
    active: '이 기기로 알림이 옵니다.',
    whenWaiting: '누군가 기다리고 있을 때',
    whenWaitingHint: '대국 제안, 친구 요청, 통신 대국에서 상대가 둔 수.',
    dailyChallenge: '오늘의 도전',
    dailyChallengeHint: '아직 하지 않았다면 하루가 끝날 때 알려 드립니다.',
    sendTest: '테스트 보내기',
    stop: '그만 받기',
    blurb: '친구의 초대와 오늘의 도전만 알려 드립니다. 그 밖에는 없습니다.',
    enable: '알림 켜기',
  },

  settings: {
    title: '설정',
    subtitle: '모든 설정은 바로 적용되고 브라우저에 저장됩니다.',
    tabsLabel: '설정 그룹',
    tabs: {
      apparence: '모양',
      echiquier: '체스판',
      son: '소리와 음성',
      ia: 'AI 도우미',
      notifications: '알림',
    },
    appearance: '모양',
    theme: '테마',
    themeHint: '앱 전체의 분위기를 바꿉니다.',
    themes: {
      aurora: '어둡게',
      clair: '밝게',
    },
    board: '체스판',
    boardTexture: '칸',
    pieceSet: '기물 세트',
    pieceSetHint: '모두 자유 라이선스입니다. 감사 페이지를 보세요.',
    display: '화면',
    defaultView: '기본 보기',
    pieceMaterial: '기물 재질',
    material: '재질',
    pieceColours: '기물 색',
    whitePiecesColour: '백 기물의 색',
    blackPiecesColour: '흑 기물의 색',
    white: '백',
    black: '흑',
    colours3dOnly: '3D 화면에만 적용됩니다. 2D 기물의 색은 고정입니다.',
    coordinates: '좌표',
    coordinatesHint: '체스판 가장자리의 글자와 숫자.',
    legalMoveHints: '가능한 수',
    legalMoveHintsHint: '선택한 기물이 갈 수 있는 칸을 보여 줍니다.',
    safetyHints: '위험도에 따라 수에 색칠하기',
    safetyHintsHint:
      '초록: 안전한 칸. 빨강: 기물을 잃습니다. 금색: 기물 이득을 봅니다. 학습용 도움이니 익숙해지면 끄세요.',
    memo: '매 수 전 점검 목록',
    memoHint:
      '보드 아래 네 가지 질문, 답은 없습니다: 상대 수가 무엇을 바꿨고 무엇을 공격하는지, 내가 무엇을 방치하는지, 가장 아픈 응수는 무엇인지. 레이팅 대국에서도 쓸 수 있습니다.',
    openingName: '대국 중 오프닝 이름 표시',
    openingNameHint: '두고 있는 오프닝의 이름을 한 수마다 보여 줍니다.',
    announceOpening: '오프닝 이름 읽어 주기',
    announceOpeningHint: '이름이 바뀔 때마다 코치가 말해 줍니다.',
    commentary: '해설 모드',
    commentaryHint:
      '한 수마다 둘 수 있었던 수와 이유를 엔진이 보여 줍니다. 친구와의 대국에서는 쓸 수 없습니다.',
    commentaryPause: '다 읽을 때까지 기다리기',
    commentaryPauseHint: '해설 모드에서는 ‘계속’을 누를 때까지 상대가 기다립니다.',
    lastMoveHighlight: '마지막 수 강조',
    notation: '기보 표기',
    notationLetters: '문자 — Nf3, Qxd5+',
    notationFigurine: '그림 기호 — ♘f3, ♕xd5+',
    notationHint: '그림 기호 표기는 책에서 쓰는 방식으로, 어떤 언어에도 의존하지 않습니다.',
    whiteAlwaysBottom: '백을 항상 아래에',
    whiteAlwaysBottomHint: '내 색 쪽으로 돌리지 않고 보드 방향을 고정합니다.',
    highlightCheck: '체크 표시',
    highlightCheckHint: '공격받는 킹 둘레에 붉은 빛.',
    premove: '미리 두기',
    premoveHint: '상대 차례에 미리 두면 상대가 둔 직후 실행됩니다.',
    evalBarInGame: '대국 중 평가 막대',
    evalBarInGameHint: '권장하지 않음: 두면서 평가를 보면 스스로 평가하는 법을 배우지 못합니다.',
    animationSpeed: '애니메이션 속도',
    animationInstant: '즉시',
    effects: '시각 효과',
    effectsHint: '화면이 끊기면 효과를 줄이세요.',
    effectsHigh: '화려하게',
    effectsLow: '성능 우선',
    effectsDetail:
      '화려한 모드: 그림자, 반사, 3D 접촉 그림자. 성능 모드: 모두 끔. 같은 앱이지만 더 단순하고 훨씬 가볍습니다.',
    sound: '소리와 음성',
    soundEffects: '효과음',
    soundEffectsHint: '이동, 잡기, 체크마다 다른 소리.',
    haptics: '진동',
    hapticsHint: '이동, 잡기, 체크메이트 때 휴대전화가 진동합니다.',
    voiceEnabled: '음성 해설',
    voiceEnabledHint: '레슨과 분석에서 코치가 설명을 읽어 줍니다.',
    volume: '음량',
    speechEngine: '음성 엔진',
    engineNeural: '신경망 음성(추천)',
    engineSystem: '브라우저 음성',
    engineHint:
      '신경망 음성은 내 서버에서 만들며 제삼자를 거치지 않습니다. 더 자연스럽지만 조금 늦게 시작합니다.',
    neuralVoice: '신경망 음성',
    neuralVoiceFirst: '사용 가능한 첫 음성',
    browserVoiceFallback: '브라우저 음성(예비)',
    voiceSelect: '음성',
    systemDefaultVoice: '시스템 기본 음성',
    voiceOnline: '(온라인)',
    noVoices: '이 언어의 음성이 없습니다. 시스템 설정에서 설치하세요.',
    voiceRate: '속도',
    voicePitch: '음높이',
    announceMoves: '모든 수 읽어 주기',
    announceMovesHint: '수를 소리 내어 읽습니다. 화면을 보지 않고 둘 때 편합니다.',
    testVoice: '음성 테스트',
    testVoiceNeural: '신경망 음성',
    testVoiceBrowser: '브라우저 음성',
    neuralUnavailable: '자연스러운 음성을 쓸 수 없어 기기 음성으로 말합니다.',
    language: '언어',
    languageHint: '화면 언어입니다. 레슨과 설명은 프랑스어나 영어로 남습니다.',
    languageGroupLabel: '화면 언어',
    languageCoverage:
      '프랑스어와 영어는 완성되었습니다. 다른 언어에서 아직 번역되지 않은 부분은 영어로 나옵니다.',
    account: '계정',
    reset: '기본 설정 복원',
    resetConfirm: '모든 설정을 초기화할까요?',
    preview: '실시간 미리 보기',
    previewHint: '칸 ‘{damier}’, 기물 ‘{pieces}’. 기물을 클릭하면 둘 수 있는 수가 보입니다.',
  },

  editor: {
    emptySquare: '{c}, 비어 있음',
    pieces: {
      wp: '백 폰',
      wn: '백 나이트',
      wb: '백 비숍',
      wr: '백 룩',
      wq: '백 퀸',
      wk: '백 킹',
      bp: '흑 폰',
      bn: '흑 나이트',
      bb: '흑 비숍',
      br: '흑 룩',
      bq: '흑 퀸',
      bk: '흑 킹',
    },
    legalMoves: '가능한 수 {n}개.',
    legalMovesOne: '가능한 수 {n}개.',
    title: '포지션 편집기',
    hint: '다른 곳에서 본 포지션을 만들어 분석하거나 두어 보세요.',
    needAKing: '색마다 킹이 하나씩 있어야 합니다.',
    oneKingEach: '킹은 색마다 하나만 가능합니다.',
    pawnOnEdge: '폰은 첫 번째나 마지막 랭크에 있을 수 없습니다.',
    impossible: '불가능한 포지션: 킹이 이미 잡힐 수 있습니다.',
    incomplete: '포지션이 완성되지 않았습니다.',
    startingPosition: '시작 포지션',
    analyseThis: '이 포지션 분석',
    playVsComputer: '컴퓨터와 두기',
    pieceToPlace: '놓을 기물',
    fenAria: 'FEN 형식 포지션',
  },

  board: {
    arrowExplanation: '{coup} 수 설명',
    title: '전자 보드',
    hint: '내 보드에서 두면 대국이 따라옵니다.',
    connect: '전자 보드 연결',
    promotionOn: '{case}에서 승진: 어떤 기물로 할까요?',
    pieceQueen: '퀸',
    pieceRook: '룩',
    pieceBishop: '비숍',
    pieceKnight: '나이트',
    pieceKing: '킹',
    piecePawn: '폰',
    disconnect: '연결 끊기',
    upsideDown: '보드가 반대로 놓였지만 반영했으니 그대로 두세요.',
    noLeds: '이 보드에는 불빛이 없어 고칠 칸을 여기에 표시합니다.',
    toFix: '고칠 칸',
    pieceInHand: '손에 든 기물',
    ready: '준비됨',
  },

  explain: {
    seeOnBoard: '보드에서 “{terme}” 보기',
    noExplanation: '“{cle}” 설명이 없습니다. 앱이 아직 이름 붙이지 못하는 경우입니다.',
    yourGamesBefore: '내 대국:',
    yourGamesAfter: '판, 득점률',
    pointsScored: '%.',
    endedThusBefore: '이렇게 끝난 대국:',
    endedThusMiddle: '판, 그중',
    wonSuffix: '승.',
    wonSuffixOne: '승.',
    definingMoves: '이 오프닝을 정하는 수',
    youPlayedItBefore: '둔 횟수:',
    youPlayedItAfter: '번, 그중',
    inGlossary: '용어집에서 “{terme}” 보기',
    readingBook: '오프닝 북을 읽는 중…',
    notInBook: '이 오프닝은 북에 없습니다. 이름은 저장된 대국에서 가져왔습니다.',
    withWhite: '백으로 {n}번, 득점률',
    exploreOpening: '이 오프닝 살펴보기',
  },

  homeIn: {
    seeTheMap: '지도 보기',
    hello: '안녕하세요, {pseudo}님',
    startCareer: '커리어 시작하기',
    reviewPath: '지나온 길 다시 보기',
    start: '시작',
    analyseAGame: '대국 분석',
  },

  chemin: {
    rankPoints: '{rang} · {xp}점',
    nextRankAt: '{seuil}에서 {rang}',
    topRank: '최고 등급',
    rankAria: '커리어 등급: {rang}, {xp}점. 커리어 보기',
    tierOf: '내 단계 · {total}단계 중 {n}',
    tierUnknown: '내 단계',
    tierBoundsTop: '{min} 이상',
    estimatedAt: '추정 {elo}',
    tierAria: '{total}단계 중 {n}, 다음까지 {pct}%',
    whatCostsPoints: '점수를 잃는 이유',
    noLevelTitle: '내 수준은 어디쯤일까요?',
    noLevelText: '포지션 {n}개면 {total}단계 중 어디인지, 무엇을 연습할지 알 수 있습니다.',
    takeTest: '레벨 테스트 보기',
    nextStep: '다음 단계 · {total}장 중 {n}장',
    chaptersAria: '{total}장 중 {n}장',
    stepDone: '완료',
    duelAgainst: '대결: {adversaire}',
    continue: '계속',
    careerDone: '커리어 완료',
    careerBlurb: '첫 수부터 첫 완승까지 {n}장.',
    daily: '오늘의 도전',
    dailyTodo: '할 일',
    dailyDone: '해결',
    dailyTodoHint: '포지션 하나 · 두기',
    dailyDoneHint: '오늘 {xp} / {total}점',
    streak: '연속',
    days: '{n}일',
    daysOne: '{n}일',
    alsoForYou: '추천',
    reviewLastGame: '지난 대국 복기하기',
    reviewLastGameAgainst: '{adversaire} 상대 대국 다시 보기',
  },

  daily: {
    pointsOf: '{n} / {total}점',
    title: '오늘',
    questsDone: '미션: {faites} / {total} · {xp} / {max}점 · 다음 포지션은 자정에 나옵니다',
    oneQuestDone: '미션: {faites} / {total} · {xp} / {max}점 · 다음 포지션은 자정에 나옵니다',
    drawing: '오늘의 포지션을 뽑는 중…',
    unavailable: '오늘의 도전을 이용할 수 없습니다. 퍼즐이 아직 등록되지 않았을 수 있습니다.',
    hint: '내 수준에 맞는 공통 도전 하나와 미션 셋, 자정까지입니다.',
    doneToday: '오늘의 도전 완료',
    harder: '더 어렵게:',
    otherQuests: '오늘의 다른 미션',
    pointsAria: '오늘의 점수',
    collapse: '오늘의 도전 접기',
    done: '도전 완료',
    findTheMove: '이기는 수를 찾으세요',
    tierLevel: '{tranche} · 레벨 {cote}',
    levelOnly: '레벨 {cote}',
    comeBackTomorrow: ' · 내일 다시 오세요',
    onePosition: ' · 포지션 하나뿐',
    needsAccount: '오늘의 도전에는 계정이 필요합니다. 무료이고 광고도 없습니다.',
    needsAccountHint:
      '모두에게 같은 문제이며 연속 기록에 들어갑니다. 계정이 없으면 기록할 수 없습니다. 대국, 학습, 분석은 계정 없이도 됩니다.',
  },

  auth: {
    signIn: '로그인',
    signUp: '계정 만들기',
    username: '사용자 이름',
    email: '이메일 주소',
    password: '비밀번호',
    passwordConfirm: '비밀번호 확인',
    submitSignIn: '로그인',
    submitSignUp: '내 계정 만들기',
    noAccount: '아직 계정이 없나요?',
    hasAccount: '이미 계정이 있나요?',
    orGuest: '또는 계정 없이 계속',
    emailOptional: '선택 사항, 비밀번호 재설정에만 사용',
    usernameHint: '3~20자: 영문자, 숫자, 하이픈, 밑줄.',
    passwordHint: '8자 이상.',
    signInTitle: '다시 만나서 반가워요',
    signUpTitle: '**Le Coup Parfait** 가입하기',
    signInBlurb: '레이팅, 대국, 진도를 이어 가세요.',
    signUpBlurb: '사용자 이름과 비밀번호. 그게 전부이고, 영원히 무료입니다.',
    usernameHintLong: '3~20자: 글자, 숫자, 하이픈, 밑줄.',
    passwordHintLong: '최소 8자. 기호보다 길이가 중요합니다.',
    forgotPassword: '비밀번호를 잊으셨나요?',
    emailHint: '선택 사항입니다. 비밀번호를 찾을 때만 쓰며 누구에게도 넘기지 않습니다.',
    emailHintNoMail:
      '선택 사항이며 지금은 쓸모가 없습니다. 이 서버는 아직 이메일을 보내지 않아 잃어버린 비밀번호를 복구할 수 없습니다. 기억할 만한 것을 고르세요.',
    trySuggestion: '‘{pseudo}’은 어떠세요',
    continueWithout: '또는 계정 없이 계속하기 →',
    whatAccountAdds:
      '대국, 학습, 퍼즐, 분석은 계정 없이도 됩니다. 계정이 있으면 커리어, 분석 저장, 오늘의 도전, 연속 기록, 레이팅, 기록이 더해집니다.',
    invitesYou: '{pseudo}님이 대국에 초대했습니다',
    pickNameAndPlay: '이름을 정하고 대국에 들어가세요. 계정은 필요 없습니다.',
    yourName: '이름',
    play: '대국',
    orSignUpBelow:
      '아니면 아래에서 계정을 만드세요. {pseudo} 님이 내 목록에 들어오고 레이팅도 대국마다 이어집니다.',
    gameFailed: '대국을 시작할 수 없습니다.',
    serverUnreachable: '서버에 연결할 수 없습니다.',
    accountsUnreachable: '계정 서비스에 연결할 수 없습니다. 계정 없이 계속 둘 수 있습니다.',
    welcome: '환영합니다, {pseudo}님.',
    welcomeBack: '다시 만나서 반가워요, {pseudo}님.',
    language: '언어',
    languageHint:
      '계정의 언어입니다. 로그인하는 모든 기기에서 같습니다. 설정에서 언제든 바꿀 수 있습니다.',
    welcomeHint: '계정이 만들어졌습니다. 몇 가지만 설정하면 바로 둘 수 있습니다.',
    skipAll: '건너뛰고 나중에 하기',
    nothingFinal: '모두 설정과 프로필에 있습니다. 언제든 바꿀 수 있습니다.',
    avatarTitle: '내 아바타입니다',
    avatarHint:
      '첫날부터 알아볼 수 있도록 무작위로 골랐습니다. 마음에 들지 않으면 다른 것을 누르세요.',
    avatarYours: '내 아바타',
    avatarPick: '이 아바타 선택',
    avatarFailed: '변경하지 못했습니다.',
    levelTitle: '대략 어느 정도 수준인가요?',
    levelHint: '처음 추천할 상대를 정합니다. 레이팅은 대국으로 얻습니다.',
    levelBeginner: '이제 시작합니다',
    levelBeginnerHint: '체스를 알아 가는 중이거나 규칙만 압니다.',
    levelCasual: '가끔 둡니다',
    levelCasualHint: '가족이나 친구와, 따로 공부하지는 않습니다.',
    levelRegular: '자주 둡니다',
    levelRegularHint: '온라인에서 두 판 중 한 판쯤 이깁니다.',
    levelClub: '클럽에서 둡니다',
    levelClubHint: '오프닝을 알고 흔한 전술이 보입니다.',
    levelStrong: '실력이 좋습니다',
    levelStrongHint: '공식 레이팅이 있거나 온라인에서 그에 준합니다.',
    eloTitle: 'Elo가 얼마인가요?',
    eloHint: '아신다면 연맹이나 다른 사이트의 점수를 적으세요. 첫 상대만 정합니다.',
    eloField: '내 Elo',
    orPlaceYourself: '또는 대략 고르기',
    orYourRating: '또는 내 Elo:',
    yourEloAria: '내 Elo 레이팅',
    dontKnow: '모르겠어요, 측정하기',
    dontKnowHint: '열두 포지션, 6분. 레이팅은 바뀌지 않습니다.',
    firstOpponentBefore: '첫 추천 상대:',
    firstOpponentLevel: '레벨 {niveau}',
    firstOpponentElo: '약 {elo} Elo',
    firstOpponentAfter: '{paliers}단계 모두 슬라이더로 고를 수 있습니다.',
    themeTitle: '분위기 고르기',
    themeHint: '바로 적용됩니다. ‘고대비’는 강한 햇빛이나 피로한 눈에 좋습니다.',
    coachTitle: '코치와 함께할까요?',
    coachHint: '한 수마다 그 수의 가치, 둘 수 있었던 수, 그 이유를 알려 줍니다.',
    coachCommentaryHint: '처음 시작할 때 권합니다. 대국 중 클릭 한 번으로 끌 수 있습니다.',
    coachVoice: '설명을 소리 내어 읽기',
    coachVoiceHint: '보드에서 눈을 떼지 않아도 됩니다. 무음 모드에서는 작동하지 않습니다.',
    notificationsTitle: '친구가 초대하면 알림 받기',
    notificationsHint:
      '초대는 5분 뒤 만료됩니다. 알림이 없으면 놓치기 쉽습니다. 그 밖에는 아무것도 보내지 않습니다.',
    notificationsOn: '이 기기에서 켜져 있습니다.',
    notificationsEnable: '알림 켜기',
    notificationsRefused:
      '브라우저가 이 사이트의 알림을 거부했습니다. 주소 옆에서 허용할 수 있습니다.',
    installManualTitle: '홈 화면에 두기',
    installManualHint:
      '브라우저의 공유 버튼을 누른 뒤 ‘홈 화면에 추가’를 누르세요. iPhone과 iPad에서는 알림도 켤 수 있게 됩니다.',
    installNoStore: '스토어에서 받을 것은 없습니다. 같은 사이트가 다른 앱 옆에 놓입니다.',
    installTitle: '앱 설치',
    installHint: '홈 화면 아이콘으로 전체 화면 실행. 스토어에서 받을 것이 없습니다.',
    install: '설치',
    installDone: '완료되었습니다. 또는 브라우저 메뉴에서 할 수 있습니다.',
    errors: {
      usernameTaken: '이미 사용 중인 사용자 이름입니다.',
      invalidCredentials: '사용자 이름 또는 비밀번호가 틀렸습니다.',
      weakPassword: '비밀번호가 너무 짧습니다(최소 8자).',
      usernameTooShort: '이름이 너무 짧습니다. 세 글자 이상이어야 합니다.',
      usernameTooLong: '이름이 너무 깁니다. 스무 글자까지입니다.',
      usernameCharacters:
        '사용자 이름에는 공백과 악센트를 쓸 수 없습니다. 프로필 주소이기도 하기 때문입니다. 영문자, 숫자, 하이픈, 밑줄만 됩니다.',
      linkExpired: '이 링크는 만료되었거나 맞는 것이 없습니다. 새로 요청하세요.',
      emailTaken: '이미 사용 중인 주소입니다.',
      generic: '문제가 생겼습니다. 다시 시도해 주세요.',
    },
    google: {
      button: 'Google로 계속',
      or: '또는',
      expired: '시간이 지났습니다. “Google로 계속”부터 다시 시작하세요.',
      alreadyUsed: '이 Google 계정은 이미 이 사이트의 다른 계정에 연결되어 있습니다.',
      failCancelled: 'Google 로그인이 취소되었습니다.',
      failRefused: 'Google에서 본인 확인을 하지 못했습니다. 다시 시도하세요.',
      failUnavailable: '이 서버는 Google 로그인을 제공하지 않습니다.',
      failKnownEmail:
        '이 사이트의 한 계정이 이미 이 Google 계정의 주소를 쓰고 있어 연결할 수 없습니다. 사용자 이름으로 로그인하세요.',
      chooseTitle: '사용자 이름만 정하면 됩니다',
      chooseHello: '{nom}님, 안녕하세요!',
      chooseBlurb: 'Google 계정이 확인되었습니다. 대국과 순위표에 표시할 이름을 고르세요.',
      chooseSubmit: '내 계정 만들기',
      chooseExpired: '이 가입은 만료되었습니다.',
      chooseRestart: 'Google로 다시 시작',
      mergeTitle: '이미 계정이 있나요?',
      mergeBlurb:
        '“{pseudo}” 계정이 이미 이 Google 계정의 주소를 쓰고 있습니다. 내 계정이라면 비밀번호를 입력하세요. 이후 Google로 로그인할 수 있습니다.',
      mergeSubmit: '내 계정에 연결',
      mergeOtherQuestion: '내 계정이 아닌가요?',
      mergeOtherLink: '새로 만들기',
      mergeWrongPassword: '이 계정의 비밀번호가 아닙니다.',
      mergeDone: 'Google이 {pseudo} 계정에 연결되었습니다. 이제 Google로 로그인할 수 있습니다.',
      link: '내 Google 계정 연결',
      linked: 'Google 로그인 사용 중',
      linkedNow: 'Google 계정이 연결되었습니다. 이제 Google로 로그인할 수 있습니다.',
      linkedElsewhere: '이 Google 계정은 이미 이 사이트의 다른 계정에 연결되어 있습니다.',
      noPasswordDelete:
        'Google로 만든 계정이라 비밀번호가 없습니다. 확인에는 사용자 이름이면 됩니다.',
    },
  },

  about: {
    licence: '자유 소프트웨어 · AGPL-3.0',
    title: 'Le Coup Parfait 소개',
    whatBefore: 'Le Coup Parfait는 체스 플랫폼이에요. 목적은',
    whatStrong: '배우기',
    whatAfter:
      ', 두기만이 아니에요. 차이는 하나예요. 실수했을 때 숫자만 보여 주지 않고, 무엇을 놓쳤는지 체스 플레이어들이 쓰는 말로 알려 줘요.',
    freeTitle: '왜 무료인가요',
    free1:
      '여기에는 비싼 것이 없으니까요. 엔진 Stockfish는 자유롭고 무료예요. 오프닝과 퍼즐 데이터는 Lichess가 제공한 퍼블릭 도메인이에요. 기물과 소리는 자유 라이선스예요. 음성은 이 서버의 자유 모델이나 운영체제에서 나와요. 어느 것도 유료 서비스를 거치지 않아요.',
    free2:
      '남는 것은 호스팅뿐이고, 이 앱은 소박한 컴퓨터에서도 돌아가도록 만들었어요. 그래서 유료 기능도, 구독도, 하루 제한도 없고, 앞으로도 계획이 없어요.',
    dataTitle: '내 데이터는 어떻게 되나요',
    data1:
      '추적기도, 광고도, 방문자 측정도 없어요. 글꼴은 이 서버에서 보내요. IP 주소가 다른 곳으로 가지 않게 하려는 거예요. 그래도 나가는 것, 그것도 사용할 때만 나가는 것(Lichess 테이블베이스로 보내는 엔드게임, 대국 가져오기, AI 도우미, 알림)은 개인정보 처리방침에 자세히 있어요.',
    data2:
      '설정은 브라우저에 저장돼요. 계정을 만들면 사용자 이름, 비밀번호 해시, 레이팅, 대국, 진행 상황을 보관해요. 이메일은 선택이고 잊은 비밀번호를 되찾을 때만 써요. 계정은 언제든 삭제할 수 있어요.',
    privacyLink: '개인정보 처리방침 읽기',
    howTitle: '진행 방식',
    how1: '두 엔진이 함께 일해요. 브라우저에서는 WebAssembly판 Stockfish가 매 수 뒤 바로 의견을 내고, 어디에도 아무것도 보내지 않아요. 서버에서는 네이티브판이 전력을 다해 대국 전체를 분석해요.',
    how2Before: '해설은 언어 모델이 쓰지 않아요. 쓰는 것은',
    how2Strong: '기하학적 분석기',
    how2After:
      '예요. 이 프로젝트를 위해 만들었고, 체스판에서 포크, 핀, 스큐어, 통과한 폰, 전초기지 등 마흔 가지쯤의 모티프를 알아보고 그것으로 글을 써요. 그래서 하는 말은 언제나 체스판에서 확인할 수 있고, 같은 포지션은 늘 같은 해설이 나와요.',
    selfHostTitle: '직접 호스팅하기',
    selfHostBefore: '코드는 AGPL이에요. 내려받아 고치고 집에서 돌릴 수 있어요.',
    selfHostAfter:
      '하나면 충분해요. 원래 그렇게 쓰라고 만들었어요. 나와 친구들만의, 누구에게도 기대지 않는 서버로요.',
    numbersTitle: '숫자로 보기',
    openings: '이름 있는 오프닝',
    puzzles: '전술 퍼즐',
    lessons: '안내 레슨',
    levels: '상대 레벨',
    personalities: '저마다 스타일이 다른 성격',
    chapters: '커리어 장',
    words: '쉬운 말로 풀이한 용어',
    tablebases: '기물 이하: 완벽하게 두는 엔드게임',
    credits: '사용한 자료의 출처와 라이선스',
  },

  lesson: {
    stepOf: '단계 {n} / {total}',
    wrongMove: '기대한 수가 아닙니다. 다시 해 보세요.',
    cannotShow: '여기서는 수를 보여 줄 수 없습니다.',
    notFound: '레슨을 찾을 수 없습니다',
    notFoundHint: '이 레슨은 없거나 이름이 바뀌었습니다.',
    backToCurriculum: '과정으로 돌아가기',
    yourTurn: '내 차례입니다.',
    coach: '코치',
    muteCoach: '코치 음소거',
    unmuteCoach: '코치 음성 켜기',
    replay: '다시 듣기',
    previous: '이전',
    nextLesson: '다음 레슨',
    replayStep: '이 단계 다시 하기',
    trapBrief: '시작하기 전에',
    trapOpening: '오프닝',
    trapSide: '내 색',
    trapSideWhite: '백으로 둡니다',
    trapSideBlack: '흑으로 둡니다',
    trapRisk: '상대가 걸려들지 않으면',
    trapTheme: '주제',
    trapLength: '{minutes}분 · {steps}단계',
    trapDiscover: '배우기',
    trapDiscoverHint: '코치가 모든 수를 설명합니다',
    trapResume: '이어하기',
    trapResumeHint: '{n}단계까지 진행 중',
    trapRevise: '복습',
    trapReviseHint: '도움 없이 변화를 다시 두기',
    trapVerified: '한 수씩 검증된 변화',
    trapBackToBrief: '소개로 돌아가기',
    revisionBadge: '복습',
    revisionSilent: '코치는 조용합니다. 기억으로 변화를 두세요.',
    revisionWatch: '보세요. 이 수는 저절로 둡니다.',
  },

  lessonNew: {
    appendixHeading: '부록',
    appendixInline: '부록',
  },

  lessonExtra: {
    theMoveWas: '정답은 {coup}였습니다. 그 수를 두고 계속하세요.',
    showMe: '보여 주기',
    finish: '끝내기',
    carryOn: '계속',
  },

  arena: {
    soloTitle: '컴퓨터와의 토너먼트',
    howMany: '상대 수',
    opponentsCount: '상대 {n}명',
    gamesToPlay: '남은 대국 {n}판',
    theirStrength: '상대의 실력',
    level: '레벨',
    randomRange: '상대는 약 {min}에서 {max} Elo 사이에서 뽑습니다.',
    sameStrength: '모든 상대가 약 {elo} Elo입니다.',
    opponentMissing: '상대를 찾을 수 없습니다.',
    roundOf: '{total}라운드 중 {n}라운드',
    rankOf: '{total}명 중 {rang}위. 점수: {points}.',
    rankOfOne: '{total}명 중 {rang}위. 점수: {points}.',
    newTournament: '새 토너먼트',
    standings: '순위',
    eloGamesPlayed: '{elo} Elo · 대국: {n}',
    eloOneGamePlayed: '{elo} Elo · 대국: {n}',
    yourRound: '{n}라운드 · 내 대국',
    youPlay: '{elo} Elo · 내 색: {couleur}',
    round: '{n}라운드',
    back: '← 토너먼트로 돌아가기',
    onlyHuman: '사람은 나 혼자입니다. 상대마다 한 번씩 두며 순위는 점수로 정합니다.',
    levelHint: '레벨은 기준점입니다. 무작위에서는 그 앞뒤에서 상대를 고릅니다.',
    variedStrengths: '다양한 실력',
    sameLevel: '모두 같은 레벨',
    aroundLevel: '레벨 전후',
    composeField: '상대 구성',
    recompose: '상대를 다시 구성하세요.',
    yourTournament: '내 토너먼트',
    youWin: '토너먼트에서 우승했습니다.',
    tryStronger: '더 강한 상대들과 다시 해 보세요. 그렇게 늡니다.',
    fullStandings: '전체 순위는 아래에 한 판씩 있습니다.',
    abandon: '이 토너먼트 그만두기',
    playThisGame: '이 대국 두기',
    results: '결과',
    simulatedTitle: '레이팅 차이에 따라 추첨한 결과이며, 실제로 두지 않은 대국입니다.',
    simulated: '모의',
  },

  studies: {
    noChapterShort: '챕터 없음',
    defaultChapterTitle: '챕터 {n}',
    title: '내 연구',
    hint: '메모를 단 포지션을 보관하세요. 내 오프닝, 이해하고 싶은 대국, 엔드게임 주제.',
    needsAccount: '연구에는 계정이 필요합니다',
    needsAccountHint: '연구는 내 것이고 다음에도 있어야 하므로 누구의 것인지 알아야 합니다.',
    createFailed: '만들지 못했습니다.',
    newTitlePlaceholder: '연구 제목: “1.e4에 맞서는 나의 수비”',
    newTitleAria: '새 연구 제목',
    create: '만들기',
    empty:
      '아직 연구가 없습니다. 가장 쓸모 있는 것부터 시작하세요. 두고는 있지만 아직 이해하지 못한 오프닝입니다.',
    chapters: '챕터: {n}',
    oneChapter: '챕터: {n}',
    updatedOn: ' · 업데이트: ',
    shareable: '링크로 공유 중',
    private: '비공개',
    shareableShort: '공유됨',
    linkCopied: '링크를 복사했습니다.',
    linkCopiedHint: '링크를 여는 사람은 이제 연구를 볼 수 있습니다.',
    copyRefused: '복사가 거부되었습니다.',
    copyRefusedHint: '주소를 직접 선택하세요.',
    notFound: '연구를 찾을 수 없습니다',
    notFoundHint: '없는 연구이거나 작성자가 공유하지 않았습니다.',
    noMoveYet: '아직 수가 없습니다.',
    noNoteOnMove: '이 수에는 메모가 없습니다.',
    copiedShort: '링크를 복사했습니다',
    share: '공유',
    playMoves: '보드에서 두면 수가 챕터에 추가됩니다.',
    browseMoves: '챕터의 수를 넘겨 보세요.',
    addChapter: '먼저 챕터를 추가하세요. 포지션 하나와 그다음 수들입니다.',
    noChapter: '이 연구에는 아직 챕터가 없습니다.',
    commentedMove: '이 수에 메모가 있습니다',
    noteOnStart: '시작 포지션 메모',
    noteOnMove: '이 수의 메모',
    notePlaceholder: '왜 이 수인가요? 무엇을 준비하나요?',
    noteAria: '수 메모',
    deleteChapter: '이 챕터 삭제',
  },

  reset: {
    incompleteLink: '불완전한 링크',
    incompleteLinkHint: '이메일에 있는 링크를 다시 입력하지 말고 그대로 여세요.',
    askNewLink: '새 링크 요청',
    title: '새 비밀번호',
    rule: '여덟 자 이상. 규칙은 이것뿐입니다.',
    newPassword: '새 비밀번호',
    repeat: '다시 입력',
    mismatch: '두 비밀번호가 일치하지 않습니다.',
    failed: '재설정하지 못했습니다.',
    changed: '비밀번호를 바꿨습니다.',
    changedHint: '새 비밀번호로 로그인하세요.',
    serverUnreachable: '서버에 연결할 수 없습니다.',
    sessionsClosed:
      '다른 기기를 포함해 열린 세션이 모두 닫힙니다. 모든 곳에서 다시 로그인해야 합니다.',
    saving: '저장 중…',
    submit: '비밀번호 바꾸기',
  },

  tournament: {
    streakDoubled: '{n}연승: 점수 두 배',
    notFound: '아레나를 찾을 수 없습니다',
    arenaLine: '{cadence} · {duree}분 아레나 · {debut}',
    notFoundHint: '존재하지 않거나 주소가 불완전합니다.',
    allArenas: '모든 아레나',
    nobodyRegistered: '아직 등록한 사람이 없습니다.',
    over: '아레나가 끝났습니다. 순위가 확정되었습니다.',
    signIn: '로그인',
    signInAfter: '하면 참가할 수 있습니다. 순위는 계정 없이도 볼 수 있습니다.',
    started: '아레나가 시작되었습니다. 참가하면 다음 라운드부터 둡니다.',
    startsAt: '{heure}에 시작.',
    gameRunning: '대국이 진행 중입니다. 그곳으로 이동합니다.',
    inQueue: '대기열에 있습니다. 상대가 비는 대로 짝지어집니다.',
    registered: '등록되었습니다. 아레나는 예정된 시간에 시작합니다.',
    takeABreak: '잠시 쉬기',
    paused: '일시 정지. 점수는 유지됩니다.',
    scoring:
      '승리 2점, 무승부 1점. 두 번째 연승부터 점수가 두 배가 되어 끝까지 우승할 수 있습니다.',
  },

  watch: {
    freeSeatName: '빈자리',
    versusWord: '대',
    yourFriend: '내 친구',
    join: '참가',
    spectators: '관전자 {n}명',
    spectatorsOne: '관전자 {n}명',
    secondsAgo: '{n}초 전',
    minutesAgo: '{n}분 전',
    intro: '진행 중인 대국, 상대를 찾는 대국, 친구들이 컴퓨터와 두는 대국.',
    backToLiveOne: '실시간으로 돌아가기: {n}수 뒤처짐',
    backToLiveMany: '실시간으로 돌아가기: {n}수 뒤처짐',
    noEval: '대국 중에는 평가를 표시하지 않습니다. {raison} 정리는 끝나고 나옵니다.',
    noEvalReason: '채팅으로 수를 알려 줄 수 있기 때문입니다.',
    serverDown: '대국 서버에 연결할 수 없습니다',
    serverDownHint: '누가 두고 있는지 알 수 없습니다. 대국 서버가 작동하는지 확인하세요.',
    noFriendPlaying: '지금 대국 중인 친구가 없습니다',
    noFriendPlayingHint: '친구가 대국을 시작하면 여기에 나타나고, 한 수씩 따라갈 수 있습니다.',
    seeAllGames: '모든 대국 보기',
    nobodyPlaying: '지금은 아무도 두고 있지 않습니다',
    nobodyPlayingHint: '시작된 대국이 여기에 나타나고, 한 수씩 따라갈 수 있습니다.',
    freeSeat: ' · 빈자리 있음',
    rated: ' · 레이팅',
    gameGone: '대국이 끝났거나 20분이 넘었을 수 있어요. 여기에는 친구들의 최근 대국만 보여요.',
    notPlaying: '{pseudo}님은 지금 두고 있지 않습니다',
    youAreWatching: '관전 중인 대국:',
    seeWhoPlays: '누가 두고 있는지 보기',
    readOnly: '. 보기 전용: 대신 둘 수는 없어요.',
  },

  entetes: {
    tournois: '지금 바로 컴퓨터와, 또는 접속 중인 사람들과 아레나에서.',
  },

  tools: {
    clockBlurb:
      '시계 두 개와 추가 시간, 수를 둔 뒤 자기 쪽을 누릅니다. 전자 보드에 연결하면 기보도 적습니다.',
  },

  community: {
    title: '커뮤니티',
    leaderboardBlurb:
      '누가 어떤 실력으로 두는지. 시간 방식마다 순위가 따로 있고 퍼즐은 별도로 셉니다.',
    statsBlurb:
      '대국이 말해 주는 내 스타일. 성적이 가장 낮은 오프닝, 맞는 시간 방식, 잘 안 풀리는 시간대.',
    intro:
      '다른 플레이어와 함께하는 것들. 비교하고, 다시 만나고, 대국이 내 스타일에 대해 말해 주는 것을 봅니다.',
  },

  misc: {
    collapse: '접기',
    readMore: '더 읽기',
    searchGlossary: '설명에서 단어나 개념 검색…',
    searchGlossaryAria: '용어집 검색',
    alsoIn: '{rubrique}의 다른 메뉴',
    glossaryNotOurWord: '여기서는 “{mot}”라는 말을 쓰지 않아요. 찾는 용어는 {termes}입니다.',
    glossaryNoMatch: '“{mot}”에 맞는 용어가 없어요.',
    loading3d: '3D 불러오는 중…',
    exitFullscreen: '전체 화면 끝내기',
    fullscreen: '전체 화면',
    dailyQuest: '오늘의 퀘스트',
    allQuestsDone: '오늘의 퀘스트를 모두 끝냈습니다. 다음 퀘스트는 자정에 나옵니다.',
    seeMyDay: '오늘 할 일 보기',
    backToQuests: '퀘스트로 돌아가기',
    opponentThinking: '상대가 생각 중입니다…',
    yourTurn: '내 차례',
    whiteToMove: '백 차례',
    blackToMove: '흑 차례',
    noRecentGame: '이 계정에 최근 일반 대국이 없어요.',
    fetchFailed: '가져오지 못했어요.',
    readingPublic: '공개 대국을 읽는 중…',
    notSaved: '이 대국들은 저장되지 않아요. 페이지를 떠나면 사라집니다.',
    wonShort: '승리',
    noResult: '결과 없음',
    seeAtSource: '원래 사이트에서 대국 보기',
    stopReading: '읽기 중지',
    listenDefinitionOf: '“{quoi}” 설명 듣기',
    listenDefinition: '설명 듣기',
    threeD: {
      unavailable: '여기서는 3D 보기를 쓸 수 없어요',
      interrupted: '3D 보기가 중단됐어요',
    },
    yourAccountsElsewhere: '다른 사이트의 내 계정',
    accountsElsewhereHint:
      '분석은 사용자 이름으로 Chess.com과 Lichess 대국을 찾아요. 여기에 한 번만 적어 두세요.',
    chesscomHandle: 'Chess.com 사용자 이름',
    lichessHandle: 'Lichess 사용자 이름',
    analyseOneOfThese: '이 대국 중 하나 분석하기',
    challengeExpired: '도전이 만료됐어요.',
    busyPlaying: '대국 중이에요. 수락하면 이 대국을 떠나게 돼요.',
    careerSuffix: '커리어',
    nothingYet: '아직 없어요. 첫 레슨을 마치면 {n}점을 얻어요.',
    whereTheyComeFrom: '어디서 얻었나',
    undetailed: '세부 내역 없음',
    footer:
      'Le Coup Parfait: AGPL-3.0 라이선스의 자유 소프트웨어. 광고 없음, 추적 없음, 데이터 판매 없음.',
    wholeSection: '섹션 전체를 크게',
  },

  quests: {
    column: '여덟 칸 오르기',
    left: '오늘 퀘스트가 {n}개 남았습니다.',
    leftOne: '오늘 퀘스트가 {n}개 남았습니다.',
    doneToast: '+{xp}점',
    doneToastStreak: '+{xp}점 · 연속: {jours}',
    daily: '오늘의 도전 풀기',
    dailyAction: '수 찾기',
    play: '대국하기',
    win: '대국 이기기',
    threePuzzles: '퍼즐 3개 연속 풀기',
    threePuzzlesDetail: '하루에 세 개 해결',
    solvePuzzles: '퍼즐 풀기',
  },

  last: {
    inProgress: '진행 중 {n}',
    hide: '접기',
    lastMoveSecondsAgo: '마지막 수 {n}초 전',
    lastMoveMinutesAgo: '마지막 수 {n}분 전',
    readMore: '더 읽기',
    wholeSection: '섹션 전체를 크게',
    installTitle: 'Le Coup Parfait 설치',
    installIos:
      '공유 버튼을 누른 다음 “홈 화면에 추가”를 누르세요. iPhone에서는 이렇게 해야 알림도 쓸 수 있어요.',
    installBlurb: '홈 화면 아이콘으로 전체 화면에서. 스토어가 필요 없습니다.',
    notifyTitle: '친구가 초대하면 알림 받기',
    notifyBlurb: '초대는 5분 뒤 만료돼요. 다른 것은 보내지 않으며 클릭 한 번으로 끌 수 있어요.',
    later: '나중에',
    askWhatToSee: '무엇을 봤어야 하나요?',
    askWhatThreatens: '상대는 지금 무엇을 노리나요?',
    askThePlan: '여기서 계획은 무엇인가요?',
    askWhatToWatch: '무엇을 조심해야 하나요?',
    muteCoach: '코치 음소거',
    unmuteCoach: '코치 음성 켜기',
    seatKept:
      '상대가 체스판에서 기다리지 않는 동안에는 자리가 유지돼요. 상대가 기다리고 있으면 제한 시간의 절반이 지난 뒤 기권패가 됩니다.',
    clickOn: '클릭:',
    train: '연습하기',
    board: '체스판',
    pointsCount: '{n}점',
    careerWord: '커리어',
    careerSuffix2: '커리어 점수',
    deadLink: '이 링크는 열 수 없어요',
    deadLinkHint: '분석 공유가 끝났거나 링크가 불완전할 수 있어요.',
    howRatingWorks: '이 레이팅의 계산 방법',
    seeThePage: '페이지 보기',
    confirming: '확인 중…',
    beforeYouPlay: '두기 전에',
    tenSeconds: '10초, 이 순서대로.',
    theirTurn: '상대 차례예요. 이 틈에 판을 둘러보세요.',
    whatEachLooksAt: '각 질문이 살펴보는 것',
    whyThisMove: '왜 이 수인가요?',
    replayMove: '이 수 다시 두기',
    ratedShort: ' · 레이팅',
    nowYourFriend: '{pseudo}님과 친구가 되었습니다.',
    friendRequests: '친구 요청 {n}건',
    youCanChallenge: '도전을 신청할 수 있어요.',
    oneFriendRequest: '친구 요청 1건',
    online: '온라인',
    friendsVsComputer: '컴퓨터와 두는 친구들',
    followGame: '대국 보기 →',
    gameInProgress: '진행 중인 대국',
    liveGameContinues: '실시간 대국이 계속되고 있어요',
    gameGone: '대국이 끝났거나 20분이 넘었을 수 있어요. 여기에는 친구들의 최근 대국만 보여요.',
    seeWhoPlays: '누가 두고 있는지 보기',
    readOnly: '. 보기 전용: 대신 둘 수는 없어요.',
  },

  mail: {
    verifySubject: '{pseudo} 님, 주소를 확인해 주세요',
    hello: '안녕하세요, {pseudo} 님.',
    verifyCreated: '계정이 만들어졌어요. 바로 대국하고 배울 수 있어요.',
    verifyOpenLink: '이제 이 링크를 열어 주소만 확인하면 돼요:',
    verifyValidity:
      '링크는 24시간 동안 유효해요. 확인하지 않아도 계정은 잘 작동하지만, 비밀번호를 잃어버렸을 때 이 주소로 되찾을 수 없어요.',
    verifyNoTracking: '뉴스레터 없음, 추적 없음, 데이터 판매 없음.',
    verifyNotYou: '가입한 적이 없다면 이 메일을 무시하세요.',
    signature: 'Le Coup Parfait: AGPL-3.0 라이선스의 자유 소프트웨어.',
    resetSubject: '비밀번호 재설정',
    resetAsked:
      '이 계정의 비밀번호 재설정이 요청됐어요. 본인이 요청했다면 이 링크를 열어 새 비밀번호를 정하세요:',
    resetValidity: '링크는 1시간 동안 유효하며 한 번만 쓸 수 있어요.',
    resetNotYou:
      '요청한 적이 없다면 이 메일을 무시하세요. 링크를 열지 않는 한 비밀번호는 바뀌지 않아요.',
  },

  api: {
    deleteAccountAdmin: '관리자 계정은 여기서 삭제할 수 없어요.',
    deleteAccountWrongName: '사용자 이름이 일치하지 않아요.',
    deleteAccountWrongPassword: '비밀번호가 틀렸어요.',
    unreadable: '요청을 읽을 수 없어요.',
    signInRequired: '로그인이 필요해요.',
    notFound: '찾을 수 없어요.',
    unavailable: '이용할 수 없어요.',
    actionFailed: '할 수 없는 작업이에요.',
    saveFailed: '저장할 수 없어요.',
    accountNotFound: '계정을 찾을 수 없어요.',
    passwordTooShort: '비밀번호가 너무 짧습니다(최소 8자).',
    gameNotFoundOrRated: '대국을 찾을 수 없거나 레이팅 대국이에요: 레이팅 대국은 지울 수 없어요.',
    noMoveToAnalyse: '분석할 기보가 없어요.',
    gameTooLongAnalysis: '대국이 너무 길어요(최대 300플라이).',
    tooManyRequests: '요청이 너무 많아요. 몇 분 뒤에 다시 시도하세요.',
    tooManyResends: '다시 보내기가 너무 많아요. 몇 분 뒤에 다시 시도하세요.',
    tooManyAttempts: '시도가 너무 많아요. 몇 분 뒤에 다시 시도하세요.',
    tooManyInvites: '초대를 너무 많이 보냈어요. 몇 분 뒤에 다시 시도하세요.',
    noAddressOnFile: '등록된 주소가 없어요.',
    noMailYet: '이 서버는 아직 메일을 보내지 못해요.',
    nameAndPasswordRequired: '사용자 이름과 비밀번호가 필요해요.',
    accountsDown: '계정 서비스를 이용할 수 없어요. 계정 없이 계속 둘 수 있어요.',
    leaderboardDown: '순위표를 잠시 이용할 수 없어요.',
    gameNotFound: '대국을 찾을 수 없어요.',
    notYourTurn: '내 차례가 아니에요.',
    illegalMove: '둘 수 없는 수입니다.',
    gameFinished: '이미 끝난 대국이에요.',
    gameCorrupt: '이 대국은 더 이상 읽을 수 없어요: 저장된 수가 손상됐어요.',
    gameChanged: '그사이 대국이 바뀌었어요. 두기 전에 다시 불러오세요.',
    friendUnknownUser: '이 이름을 쓰는 사람이 없어요.',
    friendSelf: '자기 자신과 친구가 되기는 어려워요.',
    friendAlready: '이미 연결되어 있어요.',
    analysisRefused: '분석 서버가 요청을 거절했어요.',
    analysisTimeout: '분석 시간이 초과됐어요.',
    analysisUnreachable:
      '분석 서버에 연결할 수 없어요. 분석은 브라우저에서 더 얕은 깊이로 계속돼요.',
    verifyLinkExpired: '링크가 만료됐어요. 프로필에서 새로 요청하세요.',
    verifyLinkUnknown: '이 링크에 해당하는 것이 없어요. 이미 사용했을 수도 있어요.',
    providerRefused: '제공업체가 요청을 거절했어요.',
    notInYourList: '이 사람은 주소록에 없어요.',
    playerNotFound: '플레이어를 찾을 수 없어요.',
    dailyUnavailable: '오늘의 도전을 이용할 수 없어요.',
    noPuzzle: '퍼즐이 곧 돌아옵니다. 잠시 후 다시 시도하세요.',
    pickAName: '사용자 이름을 고르세요.',
    inviteMatchesNobody: '이 초대 링크는 누구의 것도 아니에요.',
    gameNotSaved: '대국이 저장되지 않았어요.',
    challengeGoneOrExpired: '도전을 찾을 수 없거나 만료됐어요.',
    challengeNotFound: '도전을 찾을 수 없어요.',
    chapterNotFound: '장을 찾을 수 없어요.',
    studyNotFound: '연구를 찾을 수 없어요.',
    requestTooLarge: '요청이 너무 커요.',
    invalidName: '잘못된 이름이에요: 글자, 숫자, 하이픈, 밑줄만 쓸 수 있어요.',
    directoryDown: '목록을 이용할 수 없어요.',
    gameServerDown: '게임 서버에 연결할 수 없어요.',
    pushFailed: '보내지 못했어요. 휴대폰 설정에서 알림을 확인하세요.',
    notificationsUnconfigured: '이 서버에는 알림이 설정되지 않았어요.',
    deviceNotSubscribed: '이 기기는 구독되어 있지 않아요.',
    gameTooLong: '대국이 너무 길어요.',
    profilesDown: '프로필 서비스를 이용할 수 없어요.',
    puzzlesDown: '퍼즐 서비스를 이용할 수 없어요.',
    statsUnavailable: '통계를 이용할 수 없어요.',
    tournamentNotFound: '대회를 찾을 수 없어요.',
    tournamentGoneOrOver: '대회를 찾을 수 없거나 끝났어요.',
    neuralVoiceUnavailable: '신경망 음성을 이용할 수 없어요.',
  },

  motifs: {
    hangingPiece: {
      name: '무방비 기물',
      definition: '공격받는데 방어가 부족한 기물. 상대가 잡아서 기물 이득을 볼 수 있습니다.',
    },
    fork: {
      name: '포크',
      definition:
        '기물 하나가 두 개 이상의 목표를 한꺼번에 공격합니다. 한 번에 하나만 구할 수 있으니 다른 하나를 얻습니다.',
    },
    pin: {
      name: '핀',
      definition:
        '움직이면 뒤의 더 귀한 기물이 드러나서 움직일 수 없는 상태. 뒤가 킹이면 규칙상 아예 움직일 수 없습니다.',
    },
    skewer: {
      name: '스큐어',
      definition:
        '핀의 반대로, 귀한 기물이 앞에 있습니다. 달아나야 하고, 달아나면 뒤의 기물을 버리게 됩니다.',
    },
    discoveredAttack: {
      name: '디스커버드 어택',
      definition:
        '기물 하나가 움직여 다른 기물의 길이 열리고, 갑자기 목표를 때립니다. 한 수에서 위협 두 개가 생깁니다.',
    },
    doubleCheck: {
      name: '더블 체크',
      definition:
        '두 기물이 동시에 체크를 겁니다. 어떤 가로막기도 소용없고 킹이 움직여야만 합니다.',
    },
    removingTheDefender: {
      name: '수비 기물 제거',
      definition: '목표를 지키는 기물을 잡거나 쫓아내면, 다음 수에 목표가 떨어집니다.',
    },
    overloadedPiece: {
      name: '과부하된 기물',
      definition:
        '기물 하나가 혼자 두 가지 수비를 맡고 있습니다. 한쪽으로 끌어내면 다른 쪽이 무너집니다.',
    },
    trappedPiece: {
      name: '갇힌 기물',
      definition:
        '공격받고 있고 안전한 칸이 하나도 없는 기물. 아직 잡히지 않았어도 이미 잃은 것입니다.',
    },
    backRankMate: {
      name: '백랭크 메이트',
      definition:
        '캐슬링한 킹이 맨 뒷줄에서 자기 폰에 갇혀 있습니다. 그 줄에 룩이나 퀸이 오면 메이트입니다.',
    },
    smotheredMate: {
      name: '스머더드 메이트',
      definition:
        '킹이 자기 기물에 완전히 둘러싸여 있습니다. 이때 메이트할 수 있는 것은 뛰어넘는 나이트뿐입니다.',
    },
    mateIn1: {
      name: '1수 메이트',
      definition: '단 한 수로 대국이 끝납니다.',
    },
    mateIn2: {
      name: '2수 메이트',
      definition: '상대가 어떻게 응수하든 두 수 만에 메이트가 강제됩니다.',
    },
    mateIn3: {
      name: '3수 메이트',
      definition: '세 수 만에 메이트가 강제됩니다. 막을 방법이 없습니다.',
    },
    mateThreat: {
      name: '메이트 위협',
      definition: '아무것도 하지 않으면 다음 수에 메이트입니다.',
    },
    sacrifice: {
      name: '희생',
      definition: '공격, 열린 길, 드러난 킹 같은 다른 것을 얻으려고 일부러 기물을 내주는 것.',
    },
    promotion: {
      name: '승진',
      definition: '마지막 줄에 닿은 폰이 다른 기물로 바뀝니다. 거의 언제나 퀸입니다.',
    },
    underPromotion: {
      name: '언더프로모션',
      definition:
        '퀸이 아닌 기물로 승진하는 것. 결정적인 체크를 위한 나이트나 스테일메이트를 피하는 룩이 많습니다.',
    },
    enPassant: {
      name: '앙파상',
      definition:
        '두 칸 전진한 폰을 상대 폰이 한 칸만 전진한 것처럼 잡을 수 있습니다. 바로 다음 수에만 됩니다.',
    },
    passedPawn: {
      name: '통과한 폰',
      definition:
        '자기 파일에도 옆 파일에도 막을 상대 폰이 없는 폰. 엔드게임에서는 금만큼 귀합니다.',
    },
    protectedPassedPawn: {
      name: '보호받는 통과한 폰',
      definition: '다른 폰이 받쳐 주는 통과한 폰. 상대는 킹으로 막아도 지게 됩니다.',
    },
    isolatedPawn: {
      name: '고립된 폰',
      definition: '옆 파일에 이웃이 없는 폰. 지켜 줄 폰이 없어 기물이 맡아야 합니다.',
    },
    doubledPawns: {
      name: '겹친 폰',
      definition: '같은 파일에 있는 폰 두 개. 서로 방해하고, 잘 나아가지 못하고, 수비도 약합니다.',
    },
    backwardPawn: {
      name: '뒤처진 폰',
      definition: '이웃 폰이 더는 받쳐 줄 수 없고, 앞 칸은 상대가 지배하는 뒤처진 폰.',
    },
    outpost: {
      name: '전초 기지',
      definition:
        '폰이 지켜 주고 상대 폰은 공격할 수 없는 앞쪽 칸. 거기 있는 나이트는 거의 건드릴 수 없습니다.',
    },
    bishopPair: {
      name: '비숍 쌍',
      definition:
        '상대는 비숍이 하나인데 나는 둘 다 가진 상태. 모든 칸을 덮고, 열린 포지션에서 무서운 힘을 냅니다.',
    },
    badBishop: {
      name: '나쁜 비숍',
      definition: '자기 색 칸에 늘어선 자기 폰들에 막힌 비숍.',
    },
    openFile: {
      name: '열린 파일',
      definition: '폰이 하나도 없는 파일. 룩의 고속도로로, 여기를 통해 상대 진영으로 들어갑니다.',
    },
    semiOpenFile: {
      name: '반열린 파일',
      definition: '내 폰은 없고 상대 폰만 있는 파일. 공격할 목표입니다.',
    },
    seventhRank: {
      name: '7랭크의 룩',
      definition:
        '7랭크(흑은 2랭크)의 룩은 폰을 먹고 킹을 가둡니다. 룩 두 개면 그것만으로 이기는 일이 많습니다.',
    },
    exposedKing: {
      name: '노출된 킹',
      definition: '폰 방패가 없고 주변 칸을 상대가 지배하는 킹. 공격이 오고 있습니다.',
    },
    kingSafety: {
      name: '킹의 안전',
      definition: '캐슬링하고 자기 폰의 보호를 받으며 열린 길에서 먼 킹.',
    },
    development: {
      name: '늦은 전개',
      definition: '아직 시작 칸에 있는 기물들. 오프닝의 모든 수는 새 기물을 꺼내야 합니다.',
    },
    centreControl: {
      name: '중앙 지배',
      definition:
        '가운데 네 칸. 기물이 사방으로 뻗어 나가기 때문에 여기를 쥔 쪽이 대국을 이끕니다.',
    },
    oppositeCastling: {
      name: '반대쪽 캐슬링',
      definition:
        '두 킹이 서로 반대쪽으로 캐슬링한 상태. 자기 킹을 드러내지 않고 상대 킹에게 폰을 던질 수 있어 대국이 아주 날카로워집니다.',
    },
    fianchetto: {
      name: '피앙케토',
      definition: '전진한 폰 뒤 b2/g2(또는 b7/g7)에 전개되어 긴 대각선을 쓸어 가는 비숍.',
    },
    opposition: {
      name: '오포지션',
      definition:
        '킹과 폰 엔드게임에서 두 킹이 한 칸을 사이에 두고 마주 봅니다. 둘 차례가 아닌 쪽이 앞서며, 그것이 대국 전체를 정하는 일이 많습니다.',
    },
    rookBehindPasser: {
      name: '통과한 폰 뒤의 룩',
      definition:
        '타라시의 규칙: 룩은 통과한 폰 뒤에 둡니다. 내 폰이면 밀기 위해, 상대 폰이면 붙잡기 위해.',
    },
    wrongBishop: {
      name: '색이 틀린 비숍',
      definition:
        'a나 h 파일 폰과 승진 칸을 지배하지 못하는 비숍이라면, 폰이 하나 많아도 무승부입니다.',
    },
    kingActivity: {
      name: '활발한 킹',
      definition:
        '엔드게임에서 킹은 공격 기물이 됩니다. 중앙으로 보내는 것이 폰 하나보다 값질 때가 많습니다.',
    },
    zugzwang: {
      name: '추크츠방',
      definition:
        '어떤 수를 둬도 포지션이 나빠지는데 둬야만 하는 상황. 넘길 수 있다면 살겠지만, 허용되지 않습니다.',
    },
    blockade: {
      name: '봉쇄',
      definition:
        '상대 통과한 폰 바로 앞에 기물을 두어 멈추게 하는 것. 가장 좋은 봉쇄 기물은 나이트입니다.',
    },
    spaceAdvantage: {
      name: '공간 우위',
      definition:
        '상대보다 많은 칸을 지배하는 것. 상대 기물은 서로 걸리고 내 기물은 자유롭게 움직입니다.',
    },
    xRayAttack: {
      name: '엑스레이 공격',
      definition:
        '멀리 보는 기물이 다른 기물 너머로 작용합니다. 길이 열리기 전부터 위협은 이미 있습니다.',
    },
  },

  qualites: {
    brilliant: {
      label: '탁월한 수',
      description: '올바른 희생입니다. 기물을 내주면 포지션이 넉넉히 돌려줍니다.',
    },
    great: {
      label: '훌륭한 수',
      description: '버틸 수 있는 유일한 수입니다. 다른 수는 우위를 일부 잃었습니다.',
    },
    best: {
      label: '최선의 수',
      description: '엔진의 첫 번째 선택입니다.',
    },
    excellent: {
      label: '매우 좋은 수',
      description: '최선과 거의 같으며 차이를 느낄 수 없습니다.',
    },
    good: {
      label: '좋은 수',
      description: '거의 손해가 없는 건실한 수입니다.',
    },
    book: {
      label: '이론 수',
      description: '아주 오래전부터 두어 온 오프닝 이론의 수입니다.',
    },
    forced: {
      label: '강제된 수',
      description: '둘 수 있는 유일한 수입니다. 선택의 여지가 없었습니다.',
    },
    inaccuracy: {
      label: '부정확한 수',
      description: '둘 만하지만 조금 못합니다. 우위의 일부가 사라집니다.',
    },
    mistake: {
      label: '실수',
      description: '분명한 실수입니다. 평가가 눈에 띄게 바뀝니다.',
    },
    blunder: {
      label: '큰 실수',
      description: '한 수에 기물을 잃거나 포지션을 망쳤습니다.',
    },
    miss: {
      label: '놓친 승리',
      description: '놓친 기회입니다. 승리나 메이트가 가까이 있었습니다.',
    },
  },

  bots: {
    novice: {
      devise: '이거 잡아도 돼?',
      contre:
        '다음 수에 되잡을 수 있는 기물을 남겨 두세요. 거의 매번 뭅니다. 그가 모으는 동안 기물을 전개하세요. 그가 잊는 것이 바로 그것입니다.',
      lore1:
        '시리즈의 첫 조각이자 유일하게 손보지 않은 작품입니다. 보리수나무에는 끌 자국이 남아 있고, 귀는 목에 비해 너무 크고, 전체가 앞으로 기울어 있습니다. 조각가는 아무것도 고치지 않았습니다. 앞으로 나아가려는 표정은 바로 그 불균형에서 나옵니다.',
      lore2:
        '보드 위에서는 잡을 기물이 보이면 잡는 상대입니다. 욕심이 아니라 믿음 때문입니다. 기물이 일부러 놓일 수도 있다는 것을 아직 배우지 못했습니다. 첫 대국들의 상대이며, 여러분과 함께 배워 갑니다.',
      name: '핍',
      blurb: '함께 배우는 중. 그러면 안 될 때도 기물 잡기를 좋아합니다.',
    },
    prudent: {
      devise: '먼저 하시지요.',
      contre:
        '그가 기다리는 교환을 주지 마세요. 기물을 지키고, 공간을 차지하고, 두 번째 전선을 여세요. 그의 단단함은 지킬 곳이 하나일 때만 버팁니다.',
      lore1:
        '겨울을 밖에서 보낸 청회색 화강암 덩어리를 깎았습니다. 패인 곳에 낀 이끼도 그대로입니다. 목에 박은 철판은 쓰인 적이 없습니다. 거기까지 닿은 것이 없었으니까요.',
      lore2:
        '일찍 캐슬링하고, 제안만 오면 교환하고, 위험해 보이는 것은 모두 거절합니다. 성벽에게는 전술로 지는 것이 아닙니다. 있지도 않은 틈을 마흔 수 동안 찾다가 지쳐서 집니다.',
      name: '성벽',
      blurb: '단단하고 참을성 있습니다. 일찍 캐슬링하고, 기꺼이 교환하고, 위험은 피합니다.',
    },
    fonceur: {
      devise: '나중 일은 나중에.',
      contre:
        '밀려오는 폰 앞에서 물러서지 마세요. 민 폰은 수비하러 돌아오지 못합니다. 공격 기물을 교환하고 중앙을 지키면, 그의 공격은 약점의 줄이 됩니다.',
      lore1:
        '너무 뜨겁게 붓고 너무 빨리 식혔습니다. 청동은 굳으면서 갈라졌고 틈으로 아직도 빛이 새어 나옵니다. 조각가는 실패작을 남겨 두었습니다. 귀를 젖히고 콧구멍을 벌린 채 이미 달려 나간 그 움직임이 이후 작품에는 없었기 때문입니다.',
      lore2:
        '뒤에 무엇을 남기는지 묻지도 않고 킹을 향해 폰을 밉니다. 빠른 공격은 준비된 수비를 만나는 일이 드물어서 자주 통합니다. 통하지 않으면 남은 포지션이 없습니다.',
      name: '불꽃',
      blurb: '먼저 공격하고 생각은 나중에. 뒤도 안 보고 킹을 향해 폰을 밉니다.',
    },
    tacticien: {
      devise: '방금 뭘 남겼는지 봤어?',
      contre:
        '한 가지 습관이면 됩니다. 그가 둘 때마다 무엇이 떠 있고 무엇이 무엇을 겨누는지 보세요. 그는 틈을 만들지 않습니다. 주워 갈 뿐입니다.',
      lore1:
        '서리 낀 수정을 깨끗한 면으로 깎았습니다. 금 하나가 목을 가로지릅니다. 틀에서 생긴, 계획에 없던 금이지만 가장 먼저 눈이 가는 곳입니다.',
      lore2:
        '기물을 더 좋은 곳에 두려 하지 않습니다. 기다립니다. 지켜지지 않은 기물, 같은 대각선 위의 두 기물, 한 번 더 움직인 킹. 그는 찾아냅니다, 그것도 먼저. 건강한 포지션 앞에서는 딱히 할 말이 없습니다. 그는 혼란을 먹고 삽니다.',
      name: '섬광',
      blurb: '어디서나 콤비네이션을 봅니다. 기물을 내버려 두면 후회합니다.',
    },
    positionnel: {
      devise: '서두를 것 없지.',
      contre:
        '편히 정리하게 두지 마세요. 일찍 공간을 차지하고, 전개를 마치기 전에 불균형을 만드세요. 정돈할 수 없는 포지션에는 약합니다.',
      lore1:
        '녹이 깃든 황동과 짙은 자단을 다림줄에 맞춰 세웠습니다. 목 옆에 나침도가 새겨져 있지만, 그것이 가리키는 방향을 따르는 것은 조각 어디에도 없습니다. 여행자가 아니라 도구입니다.',
      lore2:
        '그는 공격하지 않습니다. 기물 하나를 좋게 하고, 또 하나를 좋게 하고, 쓸모를 알 수 없던 칸을 차지합니다. 서른 수 뒤에는 둘 수를 찾아도 없습니다.',
      name: '나침반',
      blurb: '천천히 두며 기물을 하나씩 좋게 하고, 모르는 사이에 숨을 조입니다.',
    },
    gambiteur: {
      devise: '자, 가져가.',
      contre:
        '받아도 되지만 조건이 하나 있습니다. 템포를 잃기 시작하면 바로 돌려주세요. 전개된 기물 셋과 킹 앞의 열린 파일에 비하면 폰 하나는 아무 가치가 없습니다.',
      lore1:
        '그을린 수지를 두 번 부었습니다. 윤곽은 겹치고 색은 살짝 어긋나며 목 뒤는 공기 속으로 흩어집니다. 작품이 어디서 끝나는지 정확히 말한 사람은 없습니다. 자동 오려내기도 마찬가지였습니다.',
      lore2:
        '오프닝에서 폰을, 때로는 기물을 내줍니다. 너그러움이 아닙니다. 그가 사는 것은 열린 길과 두 템포이고, 쓸 줄도 압니다. 거절이 옳을 때가 많지만, 그렇게 하는 사람은 드뭅니다.',
      name: '신기루',
      blurb: '길을 열려고 오프닝에서 기물을 내줍니다. 받는 것은 본인 책임입니다.',
    },
    machine: {
      devise: '덧붙일 말 없음.',
      contre:
        '파고들 약점이 없고, 바로 그것이 핵심입니다. 이기고 싶으면 레벨을 낮추고, 내 위치를 알고 싶으면 맨 위에 두세요. 신탁에게 지는 것은 아무것도 말해 주지 않습니다.',
      lore1:
        '무늬도 연장 자국도 없는 잘 닦인 흑요석. 시리즈에서 유일하게 정면을 보고, 유일하게 완전히 대칭입니다. 어느 각도에서도 더 돋보이지 않습니다.',
      lore2:
        '치우침도, 취향도, 안 좋은 날도 없습니다. 엔진이 찾은 최선의 수를 더도 덜도 없이 두고, 누구를 상대하든 똑같이 둡니다. 다른 여섯은 조금 사람을 닮도록 힘을 눌러 두었습니다. 이것만은 아닙니다.',
      name: '신탁',
      blurb: '스타일도 자비도 없습니다. 매번 최선의 수. 행운을 빕니다.',
    },
  },

  niveaux: {
    debutant: '초급',
    apprenti: '견습생',
    club: '클럽',
    confirme: '고급',
    fort: '강자',
    expert: '전문가',
  },

  rangs: {
    poulain: '망아지',
    cavale: '준마',
    eclaireur: '정찰병',
    francTireur: '저격수',
    stratege: '전략가',
    maitre: '준마의 대가',
  },

  axes: {
    capture: {
      attire: '기물 잡기',
      repousse: '잡을 기회 흘려보내기',
    },
    check: {
      attire: '체크 걸기',
      repousse: '체크 피하기',
    },
    pawnPush: {
      attire: '폰 밀기',
      repousse: '폰 제자리에 두기',
    },
    development: {
      attire: '기물 전개하기',
      repousse: '전개 소홀히 하기',
    },
    sacrifice: {
      attire: '기물 희생하기',
      repousse: '모든 희생 거절하기',
    },
    quiet: {
      attire: '조용한 수 두기',
      repousse: '절대 조용히 있지 않기',
    },
  },

  glossaire: {
    cadence: {
      name: '제한 시간',
      definition:
        '각 선수가 가진 시간. 숫자 두 개로 씁니다. **“3 | 2”는 처음에 3분, 그리고 한 수 둘 때마다 시계에 2초가 더해진다는 뜻입니다**. “5분”처럼 숫자가 하나면 돌려받는 시간이 없습니다. 시간이 다 되면 퀸 하나를 앞서도 집니다. 제한 시간은 대국의 종류도 정하며 종류마다 레이팅이 따로 있습니다. 3분 미만은 불릿, 10분까지 블리츠, 60분까지 래피드, 그 이상은 클래시컬. 천천히 둘수록 훨씬 빨리 늡니다.',
    },
    increment: {
      name: '증가 시간',
      definition:
        '한 수마다 돌려받는 초로, 제한 시간의 두 번째 숫자입니다. 목적은 하나, 이긴 포지션에서 마지막 뻔한 수를 둘 몇 초가 없어 시간패하는 일을 막는 것입니다. 증가 시간이 2초면 서른 수짜리 대국에서 1분을 돌려받습니다.',
    },
    roque: {
      name: '캐슬링',
      definition:
        '한 번에 기물 두 개를 움직이는 유일한 수. 킹이 룩 쪽으로 두 칸 가고, 룩이 킹을 뛰어넘습니다. 둘 다 움직인 적이 없어야 하고, 사이 칸은 비어 있어야 하며, 킹은 체크 상태가 아니고 공격받는 칸을 지나서도 안 됩니다. 킹 쪽은 킹사이드 캐슬링, 퀸 쪽은 퀸사이드 캐슬링.',
    },
    'prise-en-passant': {
      name: '앙파상',
      definition:
        '폰이 두 칸 나아가 상대 폰 옆에 서면, 그 폰은 한 칸만 나아간 것처럼 잡을 수 있습니다. **바로 다음 수에** 잡아야 하며 그러지 않으면 권리가 사라집니다. 초보자가 가장 자주 잊는 규칙입니다.',
    },
    promotion: {
      name: '승진',
      definition:
        '마지막 줄에 닿은 폰은 반드시 퀸, 룩, 비숍, 나이트 중 하나로 바뀝니다. 선택은 자유이고 이미 잡힌 기물과는 상관없습니다. 거의 모두 퀸을 고릅니다. 가끔 쓸모 있는 다른 선택은 나이트뿐인데, 퀸이 못 하는 움직임을 하기 때문입니다.',
    },
    'echec-et-mat': {
      name: '체크메이트',
      definition:
        '킹이 공격받고 있고 어떤 합법적인 수로도 막을 수 없습니다. 달아날 수도, 공격 기물을 잡을 수도, 가로막을 수도 없습니다. 대국은 그 자리에서 끝납니다. 이것이 게임의 유일한 목표이고 나머지는 모두 수단입니다.',
    },
    pat: {
      name: '스테일메이트',
      definition:
        '둘 차례인 쪽에 **합법적인 수가 하나도 없지만** 킹은 체크가 아닙니다. 기물 차이와 상관없이 무승부입니다. 퀸 하나 앞선 초보자의 전형적인 실망이고, 지고 있는 쪽의 구명줄입니다.',
    },
    'nulle-par-repetition': {
      name: '반복에 의한 무승부',
      definition:
        '같은 차례, 같은 캐슬링 권리로 같은 포지션이 세 번 나오면 무승부입니다. 그러지 않으면 질 쪽이 끝없이 체크하는 영구 체크로 자주 나옵니다.',
    },
    'regle-des-cinquante': {
      name: '50수 규칙',
      definition:
        '양쪽이 쉰 수씩 두는 동안 잡기도 폰 움직임도 없으면 무승부입니다. 아무도 이길 줄 모르는 엔드게임이 영원히 이어지는 것을 막습니다.',
    },
    'valeur-des-pieces': {
      name: '기물의 가치',
      definition:
        '공통의 잣대: 폰 1, 나이트와 비숍 3, 룩 5, 퀸 9. 킹은 교환할 수 없으니 값이 없습니다. 이 숫자는 쓸모 있는 어림값이지 진리가 아닙니다. 잘 놓인 나이트가 갇힌 룩보다 나을 때가 많습니다.',
    },
    'paire-de-fous': {
      name: '비숍 쌍',
      definition:
        '상대는 비숍이 하나인데 나는 둘 다 가진 상태. 비숍 하나는 한 색 칸만 보지만 둘이면 보드 전체를 덮습니다. 이 우위는 폰 반 개쯤으로 치며, 열린 포지션에서는 더 큽니다.',
    },
    'mauvais-fou': {
      name: '나쁜 비숍',
      definition:
        '자기 폰들이 같은 색 칸에 놓인 비숍. 그 폰들을 지키지도, 지나가지도 못합니다. 3점을 주고 산 기물이 이제 1점짜리입니다. 엔드게임에서는 색이 틀린 비숍이 폰 하나 앞선 포지션을 무승부로 만듭니다.',
    },
    qualite: {
      name: '교환 차이',
      definition:
        '룩과 마이너 기물의 차이로, 폰 두 개쯤입니다. “교환 이득”은 비숍이나 나이트를 주고 룩을 얻는 것입니다. “교환 희생”은 더 좋은 포지션을 대가로 일부러 합니다.',
    },
    'pion-passe': {
      name: '통과한 폰',
      definition:
        '이제 어떤 상대 폰도 막을 수 없는 폰. 자기 파일에도, 양옆 파일에도 없습니다. 승진을 위협하므로 상대는 계속 지켜봐야 합니다. 엔드게임에서는 이것 하나로 승부가 갈리는 일이 많습니다.',
    },
    'pions-doubles': {
      name: '겹친 폰',
      definition:
        '잡기의 결과로 같은 편 폰 두 개가 한 파일에 놓인 것. 서로 지켜 주지 못하고 잘 나아가지 못합니다. 흠은 진짜지만 결정적인 경우는 드뭅니다. 함께 생기는 열린 파일이 메워 주는 일이 많습니다.',
    },
    'pion-isole': {
      name: '고립된 폰',
      definition:
        '옆 파일에 이웃이 없는 폰. 어떤 폰도 다시는 지켜 줄 수 없습니다. 엔드게임에서는 약점이지만, 미들게임에서 주는 공간과 칸 덕분에 공격할 줄 아는 사람에게는 무기가 됩니다.',
    },
    ouverture: {
      name: '오프닝',
      definition:
        '처음 열 수에서 열다섯 수. 계산하기보다 세 가지 원칙을 따릅니다. 중앙을 차지하고, 기물을 꺼내고, 킹을 안전하게. 오프닝에 이름이 있는 것은 수백 년 동안 연구되었기 때문입니다.',
    },
    developpement: {
      name: '전개',
      definition:
        '기물을 시작 칸에서 쓸모 있는 칸으로 내보내는 것. 뒤에 남은 기물은 보드 위에 있어도 셈에 들지 않습니다. 오프닝에서 시간을 잃는 것은 기물 셋으로 다섯과 싸우는 것입니다.',
    },
    'milieu-de-partie': {
      name: '미들게임',
      definition:
        '이론이 끝나고 스스로 계획을 찾아야 하는 단계. 거의 모든 전술이 여기서 나오고, 초보자가 퍼즐 연습에서 가장 많이 얻는 곳입니다.',
    },
    finale: {
      name: '엔드게임',
      definition:
        '기물이 얼마 남지 않고, 킹은 목표물이 아니라 중앙으로 걸어가는 강한 기물이 됩니다. 미들게임의 규칙이 뒤집혀 주도권 대신 정확함이 중요합니다.',
    },
    transposition: {
      name: '수순 전환',
      definition:
        '평소와 다른 순서로 알려진 포지션에 이르는 것. 그래서 오프닝은 둔 순서가 아니라 도달한 포지션으로 알아봅니다.',
    },
    evaluation: {
      name: '평가치',
      definition:
        '엔진이 매기는 점수로 폰 단위입니다. +1.0은 “백이 폰 하나만큼 앞선다”는 뜻입니다. 양수면 백, 음수면 흑이 유리합니다. “M3”은 세 수 메이트입니다. 폰 반 개도 안 되는 차이는 의미가 없습니다.',
    },
    centipion: {
      name: '센티폰',
      definition:
        '폰의 100분의 1로, 엔진 내부 단위. “평균 손실 40센티폰”은 최선의 수에 비해 한 수마다 평균 폰 0.4개를 잃었다는 뜻입니다.',
    },
    precision: {
      name: '정확도',
      definition:
        '대국을 요약하는 백분율로, 둔 수가 최선의 수에 얼마나 가까웠는지를 보여 줍니다. 단순 평가치가 아니라 이길 가능성으로 계산합니다. 이긴 포지션에서 폰을 잃는 것과 비슷한 포지션에서 잃는 것은 다릅니다.',
    },
    elo: {
      name: 'Elo',
      definition:
        '선수의 실력 점수. 강한 상대를 이기면 많이 오르고 약한 상대에게 지면 그만큼 잃습니다. 초보자는 400에서 800쯤, 클럽 선수는 1600 안팎, 그랜드마스터는 2500 이상입니다.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Elo를 더 세밀하게 만든 것으로, 실력에 대한 **불확실성**도 추적합니다. 오래 쉬면 레이팅이 더 빨리 움직입니다. 시스템이 나를 덜 안다는 것을 알기 때문입니다. 여기서 쓰는 방식입니다.',
    },
    zugzwang: {
      name: '추크츠방',
      definition:
        '어떤 수를 둬도 포지션이 나빠지는데 둬야만 하는 상황. 차례를 넘기면 덜 잃겠지만 규칙이 금합니다. 엔드게임에서 흔하고, 바로 이것이 이기는 원리일 때가 많습니다.',
    },
    initiative: {
      name: '주도권',
      definition:
        '대국을 이끄는 것. 상대가 자기 위협을 펼치는 대신 내 위협에 답하게 만듭니다. 기물로 셀 수는 없지만 기물 이득으로 바뀌는 일이 많습니다.',
    },
    tempo: {
      name: '템포',
      definition:
        '시간의 단위로 본 한 수. “템포를 번다”는 것은 내 계획은 나아가면서 상대에게는 나아가지 못하는 수를 두게 하는 것입니다. 예를 들어 기물을 전개하며 상대 기물을 공격하는 수.',
    },
  },

  paliers: {
    regles: {
      nom: '한 판을 끝까지 두기',
      promesse:
        '기물이 어떻게 움직이는지는 알고 있어요. 아직 패인은 전략이 아니라 잊어버린 규칙이나 끝내지 못한 이긴 게임이에요.',
      leviers: {
        'les-trois-regles': {
          titre: '모두가 잊는 세 가지 규칙',
          pourquoi:
            '이 수준에서는 캐슬링, 앙파상, 승진이 나머지를 모두 합친 것보다 많은 게임을 결정해요. 앙파상을 반칙으로 알면 폰 하나를 잃고 상대가 속였다고 믿게 돼요.',
        },
        'mater-avec-roi': {
          titre: '킹과 룩으로 체크메이트',
          pourquoi:
            '가장 자주 나오지만 이기는 법을 모르는 엔드게임이에요. 크게 앞서고도 50수 규칙으로 무승부가 되는 일이 실제로 있고, 10분이면 막을 수 있어요.',
        },
        'mater-avec-la': {
          titre: '스테일메이트 없이 퀸으로 체크메이트',
          pourquoi:
            '퀸 하나 앞선 채 나오는 스테일메이트는 대표적인 실망이에요. 피하는 방법은 하나, 언제나 같아요.',
        },
        'combien-vaut-chaque': {
          titre: '기물의 가치',
          pourquoi:
            '“교환이니까” 하고 룩을 나이트와 바꾸면 폰 두 개를 손해 봐요. 점수는 짐작하는 게 아니라 한 번 배우는 거예요.',
        },
        'reconnaitre-un-mat': {
          titre: '한 수 체크메이트 알아보기',
          pourquoi:
            '계획을 찾기 전에 눈앞의 메이트부터 보여야 해요. 가장 빨리 느는 연습이기도 해요. 50개 포지션이면 눈이 알아서 찾아요.',
        },
      },
    },
    'pieces-en-prise': {
      nom: '기물을 공짜로 주지 않기',
      promesse:
        '게임을 끝까지 두고 체크메이트도 할 수 있어요. 지금 점수를 가장 많이 잃는 이유는 단순해요. 공격받는 칸에 기물을 두면 게임이 뒤집혀요.',
      leviers: {
        'voir-ce-qui': {
          titre: '잡힐 기물 보기',
          pourquoi:
            '이 단계에서 대부분의 게임은 콤비네이션이 아니라 지켜지지 않은 기물이 결정해요. 수백 점의 가치가 있는 유일한 반사 신경이에요.',
        },
        'la-fourchette-de': {
          titre: '나이트 포크',
          pourquoi:
            '초보자가 가장 못 보는 것이 나이트의 수이고, 벌도 가장 커요. 이 수준에서는 세 판에 한 판을 포크가 결정해요.',
        },
        'les-quatre-mats': {
          titre: '자주 걸리는 네 가지 메이트',
          pourquoi:
            '스콜라, 풀스, 레갈, 실링: 처음 열 판에서 모두 당하고도 이유를 몰라요. 알고 있으면 생각할 것도 없이 막아요.',
        },
        'le-mat-du': {
          titre: '백 랭크 메이트',
          pourquoi:
            '캐슬링한 킹 앞의 폰 세 개와 마지막 줄에 도착한 룩. 모든 수준에서 가장 흔한 메이트예요.',
        },
        'les-trois-principes': {
          titre: '오프닝의 세 가지 원칙',
          pourquoi:
            '이론은 필요 없어요. 폰은 중앙으로, 기물은 밖으로, 킹은 안전하게. 이 세 가지면 10수째에 지고 있지 않아요.',
        },
      },
    },
    'voir-ladversaire': {
      nom: '상대의 준비를 알아보기',
      promesse:
        '이제 기물을 거저 주지 않아요. 발목을 잡는 건 자기 수만 보고 상대 수를 보지 않는 거예요. 가장 비싼 전술은 오는 줄 몰랐던 전술이에요.',
      leviers: {
        'le-clouage': {
          titre: '핀',
          pourquoi:
            '킹 앞의 기물은 움직일 수 없고 누구나 공격할 수 있어요. 1000점 무렵 이름도 모른 채 가장 많이 당하는 모티프예요.',
        },
        'l-attaque-a': {
          titre: '디스커버드 어택',
          pourquoi:
            '다른 기물의 길을 여는 수: 한 번에 두 가지 위협이에요. 본 적이 없으면 막을 수 없어요.',
        },
        'le-memo-avant': {
          titre: '매 수 전의 점검 목록',
          pourquoi:
            '네 가지 질문, 10초. 무엇이 바뀌었나, 무엇을 노리나, 무엇을 그냥 두나, 내 수는 버티나. 1000과 1300의 측정 가능한 차이예요.',
        },
        'le-mat-en': {
          titre: '두 수 체크메이트',
          pourquoi:
            '강제된 두 수 앞을 봐요. 계산을 가르치는 연습이고, 메이트가 없는 포지션에서도 도움이 돼요.',
        },
        'les-quatre-erreurs': {
          titre: '오프닝의 네 가지 흔한 실수',
          pourquoi:
            '너무 이른 퀸, 같은 기물 두 번, 가장자리 폰, 잊은 캐슬링. 습관마다 한 판에 한 템포씩 손해예요.',
        },
      },
    },
    'un-plan': {
      nom: '계획을 가지고 두기',
      promesse:
        '양쪽의 전술이 다 보여요. 문제는 다른 데 있어요. 잡을 것이 없으면 무엇을 할지 몰라 상대의 실수만 기다려요.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: '열린 파일',
          pourquoi:
            '조용한 미들게임의 첫 질문: 룩은 어디로? 답은 거의 늘 같고, 폰 구조에서 읽을 수 있어요.',
        },
        'l-avant-poste': {
          titre: '전초기지',
          pourquoi:
            '어떤 폰도 공격할 수 없는 칸의 나이트는 자리 나쁜 룩보다 가치 있어요. 게임을 정말로 바꾸는 첫 포지션 개념이에요.',
        },
        'les-enjeux-de': {
          titre: '내 오프닝이 원하는 것',
          pourquoi:
            '11수째에 무엇을 찾는지 모르면 10수의 이론은 소용없어요. 계획은 오프닝마다 세 문장이면 돼요.',
        },
        'eliminer-le-defenseur': {
          titre: '수비수 제거',
          pourquoi:
            '계획을 위한 전술이에요. 모든 것을 지탱하는 기물을 없애면 포지션이 저절로 무너져요.',
        },
        'la-securite-du': {
          titre: '두 킹의 안전',
          pourquoi:
            '상대 킹을 언제 공격할지, 내 킹이 언제 위험한지 아는 것. 성급한 공격은 놓친 공격보다 비싸요.',
        },
      },
    },
    technique: {
      nom: '이기고 지켜 내기',
      promesse:
        '계획을 갖고 두고, 더는 기습당하지 않아요. 부족한 것은 기술이에요. 이긴 포지션이 무승부로 끝나고 엔드게임은 감으로 둬요.',
      leviers: {
        'l-opposition': {
          titre: '오포지션',
          pourquoi:
            '이 개념 없이는 어떤 폰 엔드게임도 이기거나 지킬 수 없어요. 레슨 하나로 배워 평생 써요.',
        },
        'la-regle-du': {
          titre: '정사각형 규칙',
          pourquoi:
            '킹이 폰을 따라잡는지 한눈에 알아요. 여섯 수 계산을 대신하고 절대 틀리지 않아요.',
        },
        'les-finales-objectif': {
          titre: '목표가 주어진 엔드게임',
          pourquoi:
            '정리된 3568개 포지션. 목표(승리 또는 무승부 지키기)가 제시되고 컴퓨터가 최선으로 수비해요. 이 단계에서 가장 효과적인 훈련이에요.',
        },
        'le-sacrifice-qui': {
          titre: '계산할 수 있는 희생',
          pourquoi:
            '1600 무렵에는 놓친 희생보다 잘못 둔 희생이 더 많아요. 주기 전에 확인하는 법을 배워요.',
        },
        'le-roi-devient': {
          titre: '킹도 싸우는 기물이 된다',
          pourquoi:
            '엔드게임에서는 킹이 공격해요. 여기서 멈춘 사람은 습관적으로 킹을 숨기고 매 수 템포를 잃어요.',
        },
      },
    },
    prophylaxie: {
      nom: '나아가기 전에 막기',
      promesse:
        '기술도 계획도 있어요. 2200까지 남은 것은 내 생각만이 아니라 상대의 생각에 맞서 두는 것, 그리고 이긴 게임을 다시는 지지 않는 것이에요.',
      leviers: {
        'les-enfilades-et': {
          titre: '스큐어와 엑스레이 공격',
          pourquoi:
            '높은 수준에서도 여전히 비싼 모티프예요. 기물 너머로 작용해서 시간에 쫓기면 확인하기 어려워요.',
        },
        'le-zugzwang': {
          titre: '추크츠방',
          pourquoi:
            '많은 엔드게임에서 유일하게 이기는 길이에요. 상대는 반드시 두어야 하고 어떤 수든 상황이 나빠져요. 우연히 찾는 게 아니라 준비하는 거예요.',
        },
        'relire-ses-propres': {
          titre: '내 게임 다시 읽기',
          pourquoi:
            '여기서는 일반 레슨의 효과가 작아요. 고칠 것은 개인적이고, 읽을 수 있는 곳은 내 게임뿐이에요.',
        },
        'les-positions-ou': {
          titre: '모든 것이 지켜진 포지션',
          pourquoi:
            '포지션 희생과 장기 공격: 전술이 없을 때 남는 것이에요. 1900 위의 점수는 거기서 나와요.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: '아무것도 걸어 두지 않기',
      consigne:
        '수를 두기 전마다 내 기물을 둘러보세요. 무엇이, 무엇에게 공격받고 있나요? 답을 찾기 전에는 두지 마세요.',
      aRegarder: '해설이 무방비 기물을 말할 때마다, 내 것이든 상대 것이든 주제가 나타난 거예요.',
    },
    fourchettes: {
      nom: '포크',
      consigne:
        '나이트가 두 기물에 동시에 닿는 칸을 찾으세요. 내 기물도 상대 기물도요. 퀸과 폰도 포크를 해요.',
      aRegarder: '같은 색 칸에 있고 나이트 한 걸음 거리인 기물 쌍을 찾아보세요.',
    },
    clouages: {
      nom: '핀과 스큐어',
      consigne:
        '내 룩과 퀸을 상대 기물과 같은 줄에 두고, 내 기물이 내 킹이나 퀸 앞에 늘어서지 않게 하세요.',
      aRegarder: '상대 킹과 퀸이 있는 대각선과 파일: 핀은 거기서 생겨요.',
    },
    couloir: {
      nom: '맨 뒷줄',
      consigne:
        '양쪽 맨 뒷줄을 지켜보세요. 상대 쪽은 들어가려고, 내 쪽은 갇히지 않으려고요. 킹에게 일찍 숨구멍을 내주세요.',
      aRegarder: '룩이나 퀸을 교환할 때마다 8랭크를 누가 지배하는지 물어보세요.',
    },
    developpement: {
      nom: '모든 기물 꺼내기',
      consigne:
        '중앙에 폰 하나, 그다음 매 수 새 기물. 모두 나오고 킹이 안전해질 때까지요. 같은 기물은 두 번 두지 않아요.',
      aRegarder:
        '10수째에 나온 기물을 세어 보세요. 여덟이면 훌륭해요. 넷이라면 다음 시간 주제도 이거예요.',
    },
    colonnes: {
      nom: '열린 파일',
      consigne:
        '폰이 없는 파일을 찾아 룩을 놓으세요. 그다음 두 번째 룩을 뒤에 두고 7랭크로 들어가세요.',
      aRegarder: '폰 구조: 열린 파일이 이미 그려져 있어요. 계산할 것이 없어요.',
    },
    'avant-poste': {
      nom: '전초기지',
      consigne:
        '상대 폰이 공격할 수 없는 앞쪽 칸을 찾아 나이트를 앉히세요. 끝까지 거기 남을 거예요.',
      aRegarder: '상대의 뒤처진 폰 앞 칸, 그리고 상대 구조가 완전히 포기한 칸.',
    },
    'roi-expose': {
      nom: '킹 공격하기',
      consigne:
        '공격하기 전에 공격수와 수비수를 세세요. 셋 대 둘이면 충분하고, 둘 대 셋은 절대 통하지 않아요.',
      aRegarder: '폰 방패: 킹 앞에 칸이 열리는 순간 주제가 거기 있어요.',
    },
    'pion-passe': {
      nom: '통과한 폰',
      consigne:
        '수가 더 많은 쪽에서 통과한 폰을 만들고, 밀고, 뒤에 룩을 두세요. 상대 것은 나이트로 막으세요.',
      aRegarder: '퀸이 사라지면 양쪽 날개의 폰을 세세요. 더 많은 쪽이 둘 곳을 알려 줘요.',
    },
    'deux-faiblesses': {
      nom: '두 약점의 원칙',
      consigne: '첫 약점을 고정한 뒤 반대편에 두 번째 전선을 여세요. 수비는 둘 다 막을 수 없어요.',
      aRegarder: '양쪽의 고립된 폰, 겹친 폰, 뒤처진 폰: 고정해야 할 약점이 바로 이것들이에요.',
    },
  },

  positions: {
    roque: {
      legende:
        '백의 킹사이드 캐슬링. 킹은 e1에서 g1로 가고, h1의 룩이 킹을 뛰어넘어 f1에 섭니다. 한 수에 기물 두 개.',
    },
    'prise-en-passant': {
      legende:
        '흑 폰이 백 폰을 피하려고 방금 두 칸 나아갔습니다. 그래도 백 폰은 잡습니다. 한 칸만 나아간 것처럼, 건너뛴 칸으로 들어갑니다.',
    },
    promotion: {
      legende:
        '폰이 마지막 줄에 닿아 바뀝니다. 거의 언제나 퀸이지만 선택은 자유이고, 때로는 나이트만이 이기는 수입니다.',
    },
    'echec-et-mat': {
      legende:
        '백랭크 메이트. 흑 킹은 자기 폰에 갇혀 있고 룩이 8랭크에 닿습니다. 달아날 곳도, 막을 수도, 잡을 수도 없습니다.',
    },
    pat: {
      legende:
        '흑이 둘 차례인데 합법적인 수가 하나도 없습니다. 그런데 킹은 체크가 아닙니다. 무승부입니다. 승리를 스스로 날린 것은 백 퀸입니다.',
    },
    'pion-passe': {
      legende:
        '이제 어떤 흑 폰도 막을 수 없습니다. 앞에도, 옆 파일에도 없습니다. 승진으로 가는 길이 열려 있고, 그래서 엔드게임에서 귀합니다.',
    },
    'pions-doubles': {
      legende:
        '같은 파일의 폰 두 개. 뒤의 폰은 앞의 폰을 결코 지켜 주지 못하고 줄지어 나아갑니다. 중앙 쪽으로 잡았을 때의 흔한 대가입니다.',
    },
    'pion-isole': {
      legende:
        '옆 파일에 우리 폰이 없어 아무도 지켜 줄 수 없습니다. 기물이 맡아야 하고, 지키느라 바쁜 기물은 다른 일을 못 합니다.',
    },
    'mauvais-fou': {
      legende:
        '비숍은 밝은 칸으로 다니는데, 자기 폰들이 앞의 밝은 칸을 차지하고 있습니다. 자기 창살 너머로 내다보는 셈입니다. 보드의 절반이 자기편 때문에 막혀 있습니다.',
    },
    zugzwang: {
      legende:
        '흑은 포지션이 아니라 둬야 한다는 의무 때문에 집니다. 킹을 어디로 옮기든 백 폰이 지나갑니다. 차례를 넘길 수 있다면 살았을 것입니다.',
    },
    'paire-de-fous': {
      legende:
        '하나는 밝은 칸, 하나는 어두운 칸의 비숍. 둘 사이에서 빠져나갈 칸은 없습니다. 열린 포지션에서 비숍과 나이트보다 값진 이유입니다.',
    },
    fork: {
      legende:
        '기물 하나로 목표 둘을 한꺼번에. 나이트가 킹에게 체크하며 룩을 공격합니다. 킹은 응해야 하고 다음 수에 룩이 떨어집니다.',
    },
    pin: {
      legende:
        '나이트는 더 움직일 수 없습니다. 움직이면 자기 킹이 드러납니다. 지켜지지 않은 채 그대로 있으니 천천히 공격하면 됩니다.',
    },
    skewer: {
      legende:
        '핀의 반대. 귀한 기물이 앞에 있어 체크에서 비켜야 하고, 뒤에 감춰 주던 기물이 잡힙니다.',
    },
    discoveredAttack: {
      legende:
        '나이트가 비켜서며 룩의 길이 열려 체크가 됩니다. 그 틈에 나이트는 퀸을 공격합니다. 체크에 응해야 하니 퀸을 구할 기물이 없습니다.',
    },
    doubleCheck: {
      legende:
        '두 기물이 동시에 체크합니다. 잡기도 가로막기도 둘 다에 답할 수는 없습니다. 무슨 일이 있어도 킹이 움직여야 합니다.',
    },
    smotheredMate: {
      legende:
        '킹은 자기 기물에 갇혀 있고, 유일하게 뛰어넘는 나이트가 구석에서 메이트합니다. 그 나이트를 잡을 기물은 없습니다.',
    },
    backRankMate: {
      legende:
        '폰 세 개는 움직인 적이 없고 킹에게는 창문이 없습니다. 룩이 그 줄에 닿으면 대국이 끝납니다. 초보자끼리 가장 흔한 메이트입니다.',
    },
    mateIn1: {
      legende:
        '한 수로 끝입니다. 1수 메이트 찾기는 상대 킹에게 없는 칸을 보는 눈을 가장 빨리 길러 주는 연습입니다.',
    },
    removingTheDefender: {
      legende:
        '흑 룩이 맨 뒷줄을 지키고 있었습니다. 그것을 교환하면 나이트가 중요한 칸에서 벗어나 되잡고, 두 번째 룩이 들어갑니다. 목표가 아니라 목표를 지키는 것을 노립니다.',
    },
    hangingPiece: {
      legende:
        '나이트가 비숍에게 공격받는데 아무도 지키지 않습니다. 공짜로 잡힙니다. 매 수마다, 양쪽 모두에서 가장 먼저 찾을 모양입니다.',
    },
    xRayAttack: {
      legende:
        '두 룩이 파일을 따라 마주 봅니다. 사이에 오는 기물은 양쪽에서 공격받고, 공격은 그 기물을 “통과”합니다.',
    },
    underPromotion: {
      legende:
        '퀸 대신 나이트로 승진합니다. 여기서 체크가 되는 것은 나이트뿐입니다. 드물지만, 규칙이 선택을 남겨 둔 것은 바로 이런 경우 때문입니다.',
    },
    opposition: {
      legende:
        '킹이 한 칸을 사이에 두고 마주 보고 흑이 둘 차례입니다. 흑은 비켜야 하고 백 킹이 나아갑니다. 오포지션은 둘 차례가 아닌 쪽의 것입니다.',
    },
    fianchetto: {
      legende:
        '비숍이 한 칸 나아간 폰 뒤, 긴 대각선에 자리 잡습니다. 보드에서 가장 긴 줄을 잡고 옆의 캐슬링한 킹도 지킵니다.',
    },
    outpost: {
      legende:
        '상대 진영에 자리 잡고 폰의 보호를 받으며 어떤 폰도 쫓아낼 수 없는 나이트. 자리가 나쁜 룩보다 훨씬 값집니다.',
    },
    openFile: {
      legende:
        '파일에 폰이 하나도 없어 룩이 끝에서 끝까지 봅니다. 룩이 있을 곳은 여기이고, 상대 진영으로 들어가는 문이 되는 일이 많습니다.',
    },
    seventhRank: {
      legende:
        '룩이 상대 폰들이 늘어선 줄에 자리 잡습니다. 한꺼번에 모두 공격하고 킹을 맨 뒷줄에 가둡니다. 7랭크의 룩은 폰 하나 값을 할 때가 많습니다.',
    },
    protectedPassedPawn: {
      legende:
        '다른 폰이 지켜 주는 통과한 폰. 상대 킹은 잡을 수도, 떠날 수도 없습니다. 폰 엔드게임에서 가장 결정적인 우위입니다.',
    },
    rookBehindPasser: {
      legende:
        '룩이 뒤에서 자기 폰을 밉니다. 폰이 나아갈수록 내 룩의 범위는 넓어지고 상대 룩은 좁아집니다. 타라시의 규칙, 지금도 통합니다.',
    },
    backwardPawn: {
      legende:
        'c3 폰은 이웃들에게 뒤처졌고 나아가면 잃습니다. 어떤 우리 폰도 다시는 지켜 주지 못합니다. 그 앞 칸은 상대에게 내준 전초 기지입니다.',
    },
  },

  explications: {
    checkmate: {
      titre: '체크메이트',
      texte:
        '킹이 공격받고 있고 어떤 합법적인 수로도 막을 수 없습니다. 달아날 수도, 공격 기물을 잡을 수도, 가로막을 수도 없습니다. 대국은 그 자리에서 끝납니다.',
      terme: '체크메이트',
    },
    stalemate: {
      titre: '스테일메이트',
      texte:
        '둘 차례인 쪽에 **합법적인 수가 하나도 없지만** 킹은 체크가 아닙니다. 기물 차이가 얼마든 무승부입니다. 통계에서 눈여겨볼 항목입니다. 스테일메이트는 거의 언제나 상대 킹에게 칸을 남기지 않아 막판에 놓친 승리입니다.',
      terme: '스테일메이트',
    },
    resigned: {
      titre: '기권',
      texte:
        '졌음을 인정하고 메이트 전에 대국을 멈춘 것입니다. 숙련자끼리는 가장 흔한 끝입니다. 희망이 없으면 남은 스무 수를 둬도 배우는 사람이 없습니다. **하지만 너무 이른 기권은 비싼 습관입니다**. “진” 포지션의 상당수는 비슷한 수준의 상대에게 아직 구할 수 있습니다.',
    },
    timeout: {
      titre: '시간 초과',
      texte:
        '시간이 다 됐습니다. 퀸 하나를 앞서도 지는 것이며, 상대에게 메이트할 기물이 없을 때만 무승부입니다. **같은 칸에 시간패가 많다면 제한 시간이 내 방식에 비해 너무 짧다는 뜻입니다**. 속도가 모자란 것이 아닙니다. 시간은 빨리 둬서가 아니라 덜 망설여서 법니다.',
      terme: '제한 시간',
    },
    draw: {
      titre: '무승부',
      texte:
        '아무도 이기지 않습니다. 합의, 같은 포지션 세 번 반복, 잡기도 폰 전진도 없는 쉰 수, 또는 메이트하기에 부족한 기물. 양쪽이 반 점씩 가져갑니다.',
      terme: '반복에 의한 무승부',
    },
    abandoned: {
      titre: '상대 이탈',
      texte:
        '한쪽이 대국을 끝내지 않고 떠났고 대기 시간이 끝났습니다. 결과는 포지션과 규칙을 따릅니다. **그래서 언제나 승리는 아니며**, 이 줄이 대국 수와 승수를 따로 세는 이유입니다.',
    },
    aborted: {
      titre: '중단됨',
      texte:
        '수가 너무 적어 제대로 시작하기 전에 멈춘 대국입니다. 레이팅에도 성적에도 영향이 없고, 기록으로만 남아 있습니다.',
    },
    ultraBullet: {
      titre: '울트라불릿',
      texte:
        '대국 전체가 30초 미만. 체스라기보다 손놀림 게임입니다. 계산이 아니라 익숙한 모양과 손으로 둡니다.',
      terme: '제한 시간',
    },
    bullet: {
      titre: '불릿',
      texte:
        '한 사람당 3분 미만. 계산이 아니라 알아보는 것입니다. 퍼즐 훈련이 가장 잘 통하는 제한 시간이고, 오프닝을 배우기에는 가장 나쁩니다.',
      terme: '제한 시간',
    },
    blitz: {
      titre: '블리츠',
      texte:
        '한 사람당 3분에서 10분. 계획을 세우기엔 충분하고 확인하기엔 모자랍니다. 온라인에서 가장 많이 두며, 아는 것과 두는 것의 차이가 가장 큰 제한 시간입니다.',
      terme: '제한 시간',
    },
    rapid: {
      titre: '래피드',
      texte:
        '한 사람당 10분에서 60분. 변화를 끝까지 계산할 시간이 있는 첫 제한 시간입니다. **가장 빨리 느는 곳입니다**. 한 판에 불릿 열 판보다 많은 숙고한 결정이 들어 있습니다.',
      terme: '제한 시간',
    },
    classical: {
      titre: '클래시컬',
      texte:
        '한 사람당 한 시간 이상. 오프라인 대회의 제한 시간입니다. 대국 수는 적지만 한 판 한 판을 나중에 줄 단위로 분석합니다.',
      terme: '제한 시간',
    },
    correspondence: {
      titre: '통신 대국',
      texte:
        '한 수에 하루에서 열나흘. 다른 일 사이사이에 두며, 기물을 움직여 살펴봐도 됩니다. 엔드게임을 가장 잘 가르쳐 주는 방식입니다.',
      terme: '제한 시간',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: '간결하고 현대적이에요.',
    },
    'pieces-rhos': {
      note: '평면 색상, 퍼블릭 도메인.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: '상대의 마지막 수가 무엇을 바꿨나요?',
      comment:
        '비워진 칸, 열린 라인, 이제 새로운 것을 공격하는 기물. 수는 언제나 무언가를 합니다. 나쁜 수라도요.',
    },
    'qu-est-ce-qu': {
      question: '상대가 무엇을 공격하나요?',
      comment:
        '내 기물을 하나씩 살펴보세요. 무엇이 공격받고, 무엇이 무엇으로 지켜지는지. 두 번 공격받고 한 번 지켜지는 기물은 잃습니다.',
    },
    'qu-est-ce-que-mon': {
      question: '내 수가 무엇을 무방비로 남기나요?',
      comment:
        '움직인 기물은 지키던 것을 더는 지키지 못하고, 새 칸이 공격받을 수도 있습니다. 1200 아래에서 점수를 가장 많이 잃는 실수입니다.',
    },
    's-il-joue-le': {
      question: '가장 까다로운 수에도 버티나요?',
      comment:
        '살펴볼 수는 하나, 상대의 가장 공격적인 수입니다. 체크, 잡기, 메이트 위협. 그 수에 버티면 괜찮습니다.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: '폰으로 중앙을 차지하세요.',
      pourquoi:
        '중앙의 폰은 공간을 잡고 기물의 길을 열어 주며, 보드 가장자리보다 두 배 많은 칸을 줍니다.',
      sauf: '킹스 인디언, 시실리안처럼 멀리서 중앙을 통제하는 오프닝은 나중에 치려고 일부러 내줍니다.',
    },
    'sors-les-cavaliers-avant': {
      regle: '비숍보다 나이트를 먼저 꺼내세요.',
      pourquoi:
        '대부분의 오프닝에서 나이트의 좋은 칸은 하나뿐이고 비숍은 서너 개입니다. 아는 것을 먼저 두고 선택은 나중으로 미룹니다.',
      sauf: '비숍이 먼저 나오는 시스템은 바로 그것을 위해 만들어졌습니다. 런던, 피앙케토처럼요.',
    },
    'ne-bouge-pas-deux': {
      regle: '이유 없이 같은 기물을 두 번 움직이지 마세요.',
      pourquoi:
        '잃은 한 수는 선물한 한 수입니다. 여덟 수에 기물 여덟 개를 전개하면 온전한 군대로 미들게임에 들어갑니다.',
      sauf: '상대의 수가 그 기물을 공격하고 물러나는 것이 가장 덜 나쁘다면 물러나세요.',
    },
    'roque-tot-et-du': {
      regle: '일찍, 그리고 알맞은 쪽으로 캐슬링하세요.',
      pourquoi:
        '중앙의 킹은 열리는 모든 줄의 표적입니다. 캐슬링은 한 수로 킹을 안전하게 하고 룩을 일하게 합니다.',
      sauf: '상대가 이미 반대쪽으로 캐슬링했고 폰 경주가 시작되었다면, 표적을 주지 않으려고 킹이 중앙에 남아도 됩니다.',
    },
    'ne-sors-pas-la': {
      regle: '퀸을 너무 일찍 꺼내지 마세요.',
      pourquoi:
        '퀸은 9점이라 공격하는 쪽은 언제나 템포를 법니다. 3수에 나온 퀸은 다음 열 수를 도망 다닙니다.',
      sauf: '처음부터 꺼내고 그것을 받아들이는 오프닝도 있습니다. 예를 들어 스칸디나비안에서는 계획을 갖고 a5에 자리 잡습니다.',
    },
    'ne-pousse-pas-les': {
      regle: '전개하기 전에 가장자리 폰을 밀지 마세요.',
      pourquoi: '나아간 폰은 돌아오지 않고, 뒤에는 이제 아무도 지키지 못하는 칸이 남습니다.',
      sauf: '시간이나 공간을 분명히 번다면 한 수의 값을 합니다. 핀을 막는 h3, 상대의 확장을 막는 a4처럼요.',
    },
    'connecte-tes-tours': {
      regle: '룩을 연결하세요.',
      pourquoi:
        '둘 사이에 아무것도 없으면 전개가 끝난 것입니다. 이제 이기려고 둬도 된다는 신호입니다.',
      sauf: '거의 없습니다. 이 목록에서 가장 믿을 만한 원칙입니다.',
    },
    'ne-cherche-pas-le': {
      regle: '4수 메이트를 노리지 마세요.',
      pourquoi: '스칼라 메이트와 그 친척들은 아는 사람에게는 지고, 전개에서 세 템포 뒤처집니다.',
      sauf: '막으려면 알아 두어야 합니다. “오프닝의 메이트” 장이 그래서 있습니다.',
    },
    'ameliore-ta-pire-piece': {
      regle: '가장 나쁜 기물을 개선하세요.',
      pourquoi:
        '계획이 떠오르지 않을 때 “내 기물 중 어느 것이 가장 일을 안 하지?”라고 물으면 매번 하나가 나옵니다.',
      sauf: '전술이 있으면 그것이 먼저입니다. 계획은 놓친 기물 하나를 메워 주지 못합니다.',
    },
    'les-tours-vont-sur': {
      regle: '룩은 열린 파일에 둡니다.',
      pourquoi: '룩은 멀리 볼 때만 5점의 가치가 있습니다. 닫힌 파일에서는 자기 폰만 바라봅니다.',
      sauf: '상대의 약한 폰이 있는 반열린 파일이 아무 데도 이르지 않는 열린 파일보다 낫습니다.',
    },
    'attaque-du-cote-ou': {
      regle: '공간이 넓은 쪽에서 공격하세요.',
      pourquoi: '공간은 나아간 폰으로 잽니다. 좁은 쪽에서 공격하면 기물 둘로 넷에 맞서는 셈입니다.',
      sauf: '상대 킹이 드러나 있으면 하나 대 셋이라도 어디서든 공격할 만합니다.',
    },
    'avant-d-attaquer-sur': {
      regle: '측면을 공격하기 전에 중앙을 단단히 하세요.',
      pourquoi:
        '측면 공격은 중앙의 한 수로 무너집니다. 내 킹이 있는 곳에서 줄이 열리고 공격은 도착할 시간이 없습니다.',
      sauf: '서로 반대쪽으로 캐슬링했다면 경주가 시작되고, 원칙 대신 템포를 셉니다.',
    },
    'n-echange-pas-sans': {
      regle: '무엇이 남는지 모른 채 교환하지 마세요.',
      pourquoi:
        '교환할 때마다 단순해지고, 단순해지면 기물이 앞선 쪽이 유리합니다. 그쪽이 상대라면 내가 손해입니다.',
      sauf: '내 킹을 공격하는 기물을 없애는 교환은 불리할 때도 거의 언제나 좋습니다.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: '약점은 하나보다 둘이 낫습니다.',
      pourquoi:
        '약점 하나로 무너지는 포지션은 거의 없습니다. 반대편에 두 번째를 만들면 수비가 둘 다 막지 못합니다.',
      sauf: '첫 약점만으로 지금 기물을 얻을 수 있다면 두 번째를 찾지 마세요.',
    },
    'regarde-le-coup-le': {
      regle: '두기 전에 상대의 가장 고약한 수를 보세요.',
      pourquoi:
        '점검표의 짧은 버전입니다. 상대의 가장 공격적인 수 하나만 살펴도 블런더가 거의 사라집니다.',
      sauf: '없습니다. 이 원칙에는 예외가 없습니다.',
    },
    'quand-tu-as-gagne': {
      regle: '기물을 앞서면 단순하게 만드세요.',
      pourquoi:
        '빈 보드에서는 기물 하나가 승부를 정하지만, 복잡한 포지션에서는 그 기물을 한 수에 잃습니다.',
      sauf: '본래 무승부인 엔드게임으로 단순화하지 마세요. 색이 틀린 비숍, a나 h 파일의 고립된 폰 같은 경우입니다.',
    },
    'active-ton-roi': {
      regle: '킹을 활동시키세요.',
      pourquoi:
        '퀸이 없으면 킹은 강하고 자유로운 기물입니다. 뒤에 두면 기물 하나 없이 두는 셈입니다.',
      sauf: '퀸이나 양쪽의 룩 두 개씩이 남아 있는 동안 킹은 표적입니다.',
    },
    'la-tour-se-place': {
      regle: '룩은 통과한 폰의 뒤에 둡니다.',
      pourquoi:
        '뒤에 있으면 폰이 나아갈수록 룩의 공간이 넓어집니다. 내 폰이든 상대 폰이든요. 앞에 있으면 밀려납니다.',
      sauf: '7랭크에서 폰을 잡아먹는 룩이 규칙보다 나을 때가 많습니다.',
    },
    'cree-un-pion-passe': {
      regle: '폰이 많은 쪽에서 통과한 폰을 만드세요.',
      pourquoi:
        '폰 둘 대 하나면 반드시 통과한 폰이 생깁니다. 엔드게임에서 가장 기계적인 계획입니다.',
      sauf: '내 다수가 상대 킹 쪽에 있다면, 만들어도 그 자리에서 막히는 통과한 폰뿐입니다.',
    },
    'prends-l-opposition': {
      regle: '오포지션을 잡으세요.',
      pourquoi:
        '킹과 폰의 엔드게임에서는 상대를 비키게 하는 쪽이 이깁니다. 오포지션은 그것을 미리 알려 줍니다.',
      sauf: '폰이 여럿이면 먼저 템포를 세어 결정됩니다. 오포지션은 단순한 경우만 결정합니다.',
    },
    'compte-avant-de-courir': {
      regle: '달리기 전에 세세요.',
      pourquoi:
        '정사각형 규칙이나 간단한 셈이면 킹이 폰을 따라잡는지 5초 만에 압니다. 어떤 직감보다 믿을 만합니다.',
      sauf: '서로 방해하는 폰이 있으면 정사각형이 깨집니다. 그때는 제대로 계산해야 합니다.',
    },
    'ne-te-precipite-pas': {
      regle: '서두르지 마세요.',
      pourquoi:
        '이긴 엔드게임은 한 수 한 수 포지션을 좋게 만들며 이깁니다. 이긴 포지션이 비기는 첫째 이유는 조급함입니다.',
      sauf: '50수 규칙이 있습니다. 아무것도 변하지 않으면 언젠가는 폰을 밀어야 합니다.',
    },
    'cherche-le-pat-quand': {
      regle: '지고 있을 때는 스테일메이트를 찾으세요.',
      pourquoi: '뒤진 쪽의 구명줄이며, 상대가 이겼다고 믿을 때 더 잘 통합니다.',
      sauf: '아직 버틸 수 있는 포지션을 버리면서까지 노리지 마세요. 있을 법한 무승부를 기적 같은 무승부와 바꾸지 않습니다.',
    },
    'echange-les-pieces-pas': {
      regle: '폰이 아니라 기물을 교환하세요.',
      pourquoi: '폰 하나 앞서면 기물을 교환할수록 승리에 가까워지고, 폰을 교환할수록 멀어집니다.',
      sauf: '폰 하나 뒤지면 정반대입니다. 폰을 교환하고 기물을 남기세요.',
    },
    'un-cavalier-veut-un': {
      regle: '나이트는 전초 기지를 원합니다.',
      pourquoi:
        '어떤 폰도 공격할 수 없고 내 폰이 지켜 주는 앞선 칸. 그곳에 자리 잡은 나이트는 떠나지 않습니다.',
      sauf: '중요한 것을 보지 않는 전초 기지는 그냥 예쁜 칸입니다.',
    },
    'un-fou-veut-des': {
      regle: '비숍은 열린 대각선을 원합니다.',
      pourquoi: '놓기는 쉽지만 길을 트기는 어렵습니다. 비숍이 아니라 폰을 움직입니다.',
      sauf: '포지션이 열릴 때까지 비숍이 폰 뒤에서 받쳐 줘도 됩니다.',
    },
    'la-paire-de-fous': {
      regle: '비숍 쌍은 열린 포지션을 좋아합니다.',
      pourquoi:
        '둘이 함께 두 색 칸을 모두 덮습니다. 우위는 폰 반 개쯤이고, 포지션이 열릴수록 커집니다.',
      sauf: '막힌 포지션에서는 아무것도 못 보는 비숍 둘보다 좋은 나이트 하나가 낫습니다.',
    },
    'ne-cree-pas-de': {
      regle: '대가 없이 폰의 약점을 만들지 마세요.',
      pourquoi:
        '고립된 폰, 겹친 폰, 뒤처진 폰은 영원한 표적입니다. 움직이지 못하고 지켜야만 합니다.',
      sauf: '고립된 폰은 미들게임에서 공간과 칸을 줍니다. 엔드게임의 흠을 활동성으로 치르는 것입니다.',
    },
    'les-cases-faibles-se': {
      regle: '약한 칸은 아쉬워할 것이 아니라 차지할 것입니다.',
      pourquoi: '상대 폰이 더는 지키지 못하는 칸은 바라보지 말고 기물로 차지합니다.',
      sauf: '유일하게 활발한 기물로 약한 칸을 차지하면 그 기물까지 둔해질 수 있습니다.',
    },
    'empeche-avant-de-faire': {
      regle: '나아가기 전에 막으세요.',
      pourquoi:
        '예방: 상대가 하려는 것을 보고 못 하게 만드는 일입니다. 1900과 2200을 가르는 능력입니다.',
      sauf: '막기만 하면 아무것도 못 합니다. 내 계획도 있어야 합니다.',
    },
    'le-pion-passe-protege': {
      regle: '보호받는 통과한 폰은 오래가는 우위입니다.',
      pourquoi: '잡히지 않고, 지켜봐야 하며, 대국이 끝날 때까지 상대 기물 하나를 묶어 둡니다.',
      sauf: '혼자서는 이기지 못합니다. 다른 곳에 두 번째 약점이 필요합니다.',
    },
    'une-colonne-se-prend': {
      regle: '파일은 룩 두 개로 차지합니다.',
      pourquoi: '첫 룩이 차지하고 둘째가 겹칩니다. 그렇게 열린 파일이 7랭크 침투로 바뀝니다.',
      sauf: '상대가 들어갈 칸을 통제한다면, 그 칸을 다투기 전에는 겹쳐도 소용없습니다.',
    },
    'les-pions-ne-reviennent': {
      regle: '폰은 뒤로 가지 않습니다.',
      pourquoi:
        '한번 밀면 끝입니다. 그래서 폰 구조가 기물의 위치보다 대국의 앞날을 더 잘 말해 줍니다.',
      sauf: '없습니다. 이것은 원칙이 아니라 게임의 규칙입니다.',
    },
    'bloque-le-pion-passe': {
      regle: '상대의 통과한 폰을 막으세요. 나이트라면 더 좋습니다.',
      pourquoi:
        '막힌 폰은 퀸이 되지 못하고, 막는 나이트는 활동성을 고스란히 지킵니다. 룩과는 다릅니다.',
      sauf: '막는 대신 얻을 수 있다면 얻으세요.',
    },
    'un-roi-expose-change': {
      regle: '드러난 킹은 모든 계산을 바꿉니다.',
      pourquoi:
        '피할 곳 없는 킹 앞에서는 기물 점수보다 킹을 겨누는 기물의 수가 중요합니다. 직감으로 희생해도 되는 유일한 상황입니다.',
      sauf: '드러났어도 잘 지켜진 킹은 잘 버팁니다. 무언가를 내주기 전에 공격자와 수비자를 세세요.',
    },
    'les-roques-opposes-veulent': {
      regle: '반대쪽 캐슬링에는 기물이 아니라 폰이 필요합니다.',
      pourquoi:
        '서로 자기 쪽에서 공격할 때는 폰이 나아가도 내 킹이 약해지지 않습니다. 빠른 쪽이 이깁니다.',
      sauf: '상대의 공격이 더 빠르면 막아야 합니다. 그 계산은 한 수 한 수 합니다.',
    },
    'echange-le-fou-qui': {
      regle: '공격하는 색의 칸을 지키는 비숍을 교환하세요.',
      pourquoi:
        '킹 주변의 어두운 칸을 지키는 기물을 없애면, 어두운 칸을 쓰는 내 기물이 모두 갑자기 쓸모 있어집니다.',
      sauf: '공격이 경주라면 두 템포를 들여서까지 할 일은 아닙니다.',
    },
    'quand-tu-ne-sais': {
      regle: '무엇을 할지 모르겠으면 폰을 보세요.',
      pourquoi:
        '구조는 어디를 공격할지, 공간이 어느 쪽에 있는지, 어떤 엔드게임이 기다리는지 말해 줍니다. 다른 것이 답하지 않을 때 답합니다.',
      sauf: '없습니다. 마지막에 기대는 원칙이며, 다른 원칙이 입을 다물 때를 위해 있습니다.',
    },
  },

  fiches: {
    italienne: {
      nom: '이탈리안 게임',
      alias: '이탈리안 게임, 이탈리안, 주오코 피아노',
      idee: '가장 직접적인 전개입니다. 중앙에 폰, 나이트, 비숍. 비숍은 f7을 노려봅니다. 흑 킹이 캐슬링하지 않은 동안 가장 약한 칸입니다.',
      structure:
        '폰은 e4 대 e5. 누군가 d4나 d5를 둘 때까지 닫혀 있는 대칭 중앙입니다. 그 중앙이 열리는 순간에 모든 것이 결정됩니다.',
      planBlancs:
        '캐슬링한 뒤 c3와 d4로 큰 폰 중앙을 만듭니다. 안 되면 느린 방식으로 d3, Nbd2, Nf1-g3를 두고 킹사이드에서 폰으로 공격합니다.',
      planNoirs:
        '같은 것을 거울처럼, c6와 d5. 아니면 ...Nf6로 더 날카로운 투 나이츠 디펜스로 갑니다.',
      piege:
        '스칼라 메이트를 바라고 Qh5를 두지 마세요. 흑은 전개하면서 막고, 나는 퀸을 데려오느라 세 수를 씁니다.',
    },
    espagnole: {
      nom: '루이 로페즈',
      alias: '루이 로페즈, 스페인 게임, 스패니시',
      idee: '폰이 아니라 지키는 기물을 공격합니다. b5의 비숍은 e5를 잡는 것이 아니라 그것을 지키는 나이트를 무력하게 합니다.',
      structure:
        'e4 대 e5의 중앙이며 백이 d3와 c3로 다시 닫는 일이 많습니다. 폰 교환 한 번 없이 오래 가는 대국입니다.',
      planBlancs:
        'c3, d3, Nbd2, 그리고 나이트를 f1로, 다시 g3나 e3로 돌립니다. 천천히 다시 배치하고 그다음 킹사이드를 공격합니다.',
      planNoirs: 'a6로 비숍을 쫓고 d6, Be7, 0-0, 그리고 ...b5로 퀸사이드 공간을 얻습니다.',
      piege: '노아의 방주: a6, b5, c4 다음에 흑 폰들이 백 비숍을 b3에 가두고 그대로 잡습니다.',
    },
    'deux-cavaliers': {
      nom: '투 나이츠 디펜스',
      alias: '투 나이츠 디펜스, 투 나이츠, 페가텔로, 프라이드 리버',
      idee: '흑은 f7에 대한 위협을 무시하고 전개합니다. 계산에 거는 도박이라 포지션이 곧바로 날카로워집니다.',
      structure: 'd4나 d5가 나오면 바로 열리는 중앙. 처음 열 수에서는 폰보다 시간이 중요합니다.',
      planBlancs:
        '곧바로 f7을 치는 Ng5, 또는 조용한 d4. 첫째는 페가텔로로, 둘째는 보통 대국으로 갑니다.',
      planNoirs: 'Ng5에 대한 답은 d5이고, 무엇보다 나이트로 d5를 되잡지 않아야 합니다.',
      piege:
        '페가텔로: 4.Ng5 d5 5.exd5 Nxd5는 6.Nxf7 Kxf7 7.Qf3+로 집니다. 옳은 수는 5…Na5로, 비숍을 쫓고 아무것도 잃지 않습니다.',
    },
    ecossaise: {
      nom: '스카치 게임',
      alias: '스카치 게임, 스카치',
      idee: '흑이 자리 잡기 전에 세 번째 수에 중앙을 엽니다. 외울 것이 없습니다. 기물은 뻔한 칸으로 나옵니다.',
      structure:
        '중앙이 바로 열립니다. 백과 흑의 폰이 d4에서 교환되고, 기물이 자유로운 두 진영이 남습니다.',
      planBlancs:
        '나이트로 d4를 되잡고 빨리 전개해 열린 파일을 차지합니다. 포지션이 단순하고 함정이 드뭅니다.',
      planNoirs: '...Bc5나 ...Nf6로 d4의 나이트를 공격하며 똑같이 자유롭게 전개합니다.',
      piege:
        '4…Bc5 다음에 습관적으로 Nxc6를 두지 마세요. 흑이 dxc6로 되잡으면 c5의 비숍이 대각선에서 아주 강해집니다.',
    },
    'gambit-roi': {
      nom: '킹스 갬빗',
      alias: '킹스 갬빗',
      idee: '폰 하나를 주고 중앙을 다 차지하며 흑 킹을 향해 f 파일을 엽니다. 가장 낭만적이고 가장 위험한 오프닝입니다.',
      structure:
        '백에게는 열린 f 파일, 흑에게는 폰 하나 이득, 그리고 위험하게 드러난 e1-h4 대각선.',
      planBlancs: 'Nf3, d4, Bc4를 두고, 흑이 앞선 폰을 다지기 전에 f 파일로 공격합니다.',
      planNoirs:
        '알맞은 때에 폰을 돌려주고 백 킹을 노립니다. g3 칸과 e1으로 가는 대각선이 약점입니다.',
      piege:
        '2.f4 exf4 다음에 룩이 어디로 갈지 모른 채 3.Nf3 g5 4.h4를 두지 마세요. h 파일은 양쪽으로 열립니다.',
    },
    petroff: {
      nom: '페트로프 디펜스',
      alias: '페트로프 디펜스, 페트로프, 러시안 게임',
      idee: '공격에 대칭 공격으로 답합니다. 1.e4에 맞서는 가장 견고한 오프닝이고 무승부가 가장 많습니다.',
      structure:
        '중앙 폰이 교환되어 거의 대칭인 포지션이 자주 나오고, 아주 작은 우위를 한 파일에서 다툽니다.',
      planBlancs: 'Nxe5 다음 d4, 또는 조용한 Nc3. 우위는 아주 작고 살리는 데 오래 걸립니다.',
      planNoirs:
        '3.Nxe5 다음에는 e4를 잡기 전에 d6로 나이트를 쫓으세요. 곧바로 3…Nxe4는 절대 안 됩니다.',
      piege:
        '3.Nxe5 Nxe4는 4.Qe2로 기물을 잃습니다. 흑 나이트가 공격받고 e 파일이 흑에게 등을 돌립니다.',
    },
    philidor: {
      nom: '필리도르 디펜스',
      alias: '필리도르 디펜스, 필리도르',
      idee: 'e5를 기물이 아니라 폰으로 지킵니다. 견고하고 일부러 수동적이라, 나중에 적극적인 계획이 필요합니다.',
      structure: 'e5와 d6의 흑 폰이 f8의 비숍을 가둡니다. 백은 대가 없이 공간을 더 가집니다.',
      planBlancs: 'd4로 열고 Nc3, Bc4. 흑이 비숍을 처리하는 동안 공간을 살립니다.',
      planNoirs:
        'Nf6, Be7, 0-0, 그다음 ...c6와 ...d5로 풀려나려 합니다. 그 수가 없으면 계속 답답합니다.',
      piege:
        '레갈의 메이트: 3…d6 4.Bc4 Bg4 5.h3 Bh5 다음 f3의 나이트를 잡으면 세 수 메이트를 허용합니다. 붙잡아 둘 수 없는 나이트를 핀하지 마세요.',
    },
    sicilienne: {
      nom: '시실리안 디펜스',
      alias: '시실리안 디펜스, 시실리안',
      idee: '첫수부터 대칭을 거부합니다. 흑은 측면 폰을 중앙 폰과 바꾸고 c 파일을 얻습니다.',
      structure: 'd4에서 교환한 뒤 백은 e4 폰과 d 파일을, 흑은 열린 c 파일과 중앙 다수를 가집니다.',
      planBlancs:
        '킹사이드를 공격합니다. f4, g4, 그리고 폰을 내달리려고 퀸사이드로 캐슬링하는 일이 많습니다. 경주가 이 오프닝의 주제입니다.',
      planNoirs:
        '백 킹을 향한 c 파일, ...b5, 그리고 c4나 d4의 나이트. 수비하기 전에 템포를 세세요.',
      piege:
        '세어 보지 않고 퀸으로 b2 폰을 잡지 마세요. 자주 갇히고, 백은 폰 하나로 공격을 얻습니다.',
    },
    najdorf: {
      nom: '시실리안 나이도르프',
      alias: '나이도르프',
      idee: '무엇보다 먼저 a6. 백 기물에게서 b5 칸을 빼앗고, 양보 없이 ...b5와 ...e5를 준비합니다.',
      structure: '열린 중앙, d6와 e6 또는 e5의 흑 폰, 그리고 백이 노리는 d5의 영원한 구멍.',
      planBlancs:
        'Be3, f3, Qd2, 퀸사이드 캐슬링, 그다음 g4와 h4. 또는 곧바로 공격하는 고전적인 Bg5.',
      planNoirs: '...e5나 ...e6, ...b5, 그리고 c 파일의 반격. d5 칸은 폰이 아니라 기물로 지킵니다.',
      piege:
        '잉글리시 어택은 빠릅니다. 아무것도 하지 않고 g4와 h4를 허용하면 캐슬링한 킹이 열 수 만에 무너집니다.',
    },
    francaise: {
      nom: '프렌치 디펜스',
      alias: '프렌치 디펜스, 프렌치',
      idee: '다음 수에 e4를 치려고 ...d5를 준비하며, 알려진 결점을 받아들입니다. c8의 비숍이 오래 갇힙니다.',
      structure:
        '폰 사슬 e6-d5 대 e4-d4, e5 다음에 자주 막힙니다. 백은 킹사이드 공간을, 흑은 c 파일과 공격할 밑동 d4를 가집니다.',
      planBlancs: 'e5로 닫고 킹을 공격합니다. f4, Nf3, 그리고 기물을 h5와 g5로.',
      planNoirs: '...c5로 사슬의 밑동을 치고 c8 비숍의 자리를 찾습니다. ...b6 다음의 b7, 또는 a6.',
      piege:
        '2.d4 d5 3.Nc3 Nf6 4.e5 다음에 나이트를 갈 곳 없이 f6에 두지 마세요. d7로 밀려나고 흑의 게임이 숨막힙니다.',
    },
    'caro-kann': {
      nom: '카로칸 디펜스',
      alias: '카로칸 디펜스, 카로칸',
      idee: '결점 없는 프렌치. e6가 아니라 c6 폰으로 ...d5를 준비하고, c8의 비숍은 대각선을 지킵니다.',
      structure:
        'd5의 흑 폰이 e4와 교환되는 일이 많고, 구조가 건강하며 약점이 없습니다. 엔드게임은 흑에게 좋습니다.',
      planBlancs:
        '어드밴스는 e5와 c4, 익스체인지는 exd5와 공간 싸움. 어느 쪽이든 흑이 다지지 못하게 빨리 두세요.',
      planNoirs: 'e6를 두기 전에 c8 비숍을 f5나 g4로 꺼내고, 깔끔하게 전개해 엔드게임을 노립니다.',
      piege:
        '2.d4 d5 3.exd5 cxd5 4.Bd3 다음 Bg4로 답하지 마세요. f3에 쫓겨 방금 번 템포를 잃습니다.',
    },
    scandinave: {
      nom: '스칸디나비안 디펜스',
      alias: '스칸디나비안 디펜스, 스칸디나비안, 센터 카운터',
      idee: '중앙 폰을 곧바로 교환하고, 대신 퀸이 일찍 나오는 것을 받아들입니다. 1.e4에 맞서 배우기 가장 쉬운 디펜스입니다.',
      structure: 'd4의 백 폰, 중앙에 흑 폰은 없고, a5나 d6에서 활발한 흑 퀸.',
      planBlancs:
        'Nc3로 퀸을 공격해 템포를 벌고 d4, Nf3, Bc4, 캐슬링. 빠른 전개가 우위의 전부입니다.',
      planNoirs:
        '퀸은 더는 쫓기지 않는 a5나 d6로, 그다음 Nf6, c6, Bf5, e6, 캐슬링. 계획은 매번 같습니다.',
      piege:
        '3.Nc3 다음 퀸을 d8로 되돌리면 두 템포를 거저 줍니다. 퀸이 a5로 간다면 Bd2 다음의 Nd5를 조심하세요.',
    },
    pirc: {
      nom: '피르츠 디펜스',
      alias: '피르츠 디펜스, 피르츠',
      idee: '백이 중앙을 다 차지하게 두고, 지키기 버거울 만큼 커지면 ...e5나 ...c5로 칩니다.',
      structure: 'e4-d4의 큰 백 중앙, 긴 대각선 위 g7의 흑 비숍, 그리고 견고한 흑 킹.',
      planBlancs:
        'f4로 오스트리안 어택, 또는 조용한 Be2와 0-0. 중앙을 지키는 것이 유일한 의무입니다.',
      planNoirs:
        'Bg7, 0-0, 그다음 백의 수에 따라 ...c5나 ...e5. g7 비숍이 끝내 d4를 보게 해야 합니다.',
      piege: '중앙을 치는 것을 잊으면 백이 e5를 두고, g7의 비숍은 끝까지 자기 나이트만 바라봅니다.',
    },
    alekhine: {
      nom: '알레힌 디펜스',
      alias: '알레힌 디펜스, 알레힌',
      idee: 'e5를 끌어내 백 폰이 지켜야 할 전진을 하게 하고, ...d6로 괴롭힙니다.',
      structure:
        '아주 멀리 나온 백 폰, 흔히 e5와 d4, 때로는 c4까지. 공간이 넓은 만큼 지킬 곳도 많습니다.',
      planBlancs: '위험을 좋아하면 e5, d4, c4, f4의 네 폰. 아니면 Nf3, Be2와 조용한 공간 싸움.',
      planNoirs: '...d6로 e5를 공격하고 교환해, 백 폰이 뒤에 남긴 칸을 이용합니다.',
      piege: '흑 나이트는 처음에 세 번 연달아 쫓깁니다. 내보내기 전에 물러날 칸을 잘 세어 두세요.',
    },
    'gambit-dame': {
      nom: '퀸스 갬빗',
      alias: '퀸스 갬빗',
      idee: '진짜 갬빗이 아닙니다. 흑이 c4를 잡아도 백은 e3나 Qa4로 언제든 폰을 되찾습니다.',
      structure: 'c4와 d5 사이의 중앙 긴장. 누가 먼저, 무엇으로 잡느냐에 모든 것이 달려 있습니다.',
      planBlancs:
        'Nc3, Nf3, Bg5, e3. 전개하며 긴장을 유지하고, 퀸사이드의 소수 공격은 나중에 합니다.',
      planNoirs: 'e6나 c6로 d5를 지키거나, c4를 잡고 전개를 대가로 중앙을 돌려줍니다.',
      piege:
        '엘리펀트 트랩: Bg5 Nbd7 다음 Nxd5로 잡으면 Nxd5 Bxd8 Bb4+로 기물을 잃습니다. 핀이 아닌 “핀된” 폰을 잡지 마세요.',
    },
    'gambit-dame-accepte': {
      nom: '퀸스 갬빗 억셉티드',
      alias: '퀸스 갬빗 억셉티드',
      idee: '곧바로 중앙을 돌려주고 시간을 벌어 기물을 놓습니다. 흑은 폰을 지키지 못하지만 그것이 목적은 아닙니다.',
      structure: 'e3-d4의 백 폰 대 c 파일 어딘가의 흑 폰. 백에게는 움직이는 중앙, 흑에게는 c 파일.',
      planBlancs:
        'e3나 e4, c4를 되잡고, 알맞은 때에 d4-d5로 밉니다. 이때 생기는 고립된 폰은 흠이 아니라 무기입니다.',
      planNoirs: '...e6, ...c5, ...Nc6로 d4를 공격합니다. c8의 비숍은 갇히기 전에 나옵니다.',
      piege: '...b5로 c4 폰을 지키려 하지 마세요. 백이 a4를 두면 퀸사이드 구조가 무너집니다.',
    },
    slave: {
      nom: '슬라브 디펜스',
      alias: '슬라브 디펜스, 슬라브',
      idee: 'e6가 아니라 c6로 d5를 지킵니다. c8의 비숍이 나갈 길을 지키며, 그것이 보통 퀸스 갬빗과의 차이 전부입니다.',
      structure:
        'c6와 d5의 아주 견고한 폰. 흑은 약점이 없지만 ...dxc4나 ...e6를 두기 전에는 활로도 없습니다.',
      planBlancs: 'Nf3, Nc3, e3, 그다음 Bd3와 0-0. 그 뒤 e4로 중앙을 열려 합니다.',
      planNoirs: '...dxc4 다음 ...Bf5나 ...b5, 또는 느린 계획 ...e6, ...Nbd7, 나중에 ...dxc4.',
      piege:
        '익스체인지의 함정: 3…c6 4.cxd5 cxd5 다음에는 완전히 대칭이라 백에게 남는 것이 없습니다. 무승부를 원할 때만 이렇게 교환하세요.',
    },
    londres: {
      nom: '런던 시스템',
      alias: '런던 시스템, 런던',
      idee: '가두지 않으려고 e3를 두기 전에 비숍을 꺼냅니다. 시스템이라 흑이 무엇을 두든 같은 여섯 수입니다.',
      structure: 'd4와 e3의 백 폰, d5의 흑 폰, 닫힌 중앙. 승부는 e5 칸과 킹사이드에서 갈립니다.',
      planBlancs:
        'e3, Bd3, Nbd2, c3, 그다음 Ne5와 흑 킹을 향한 느린 공격. 외울 것은 없고 이해할 것뿐입니다.',
      planNoirs:
        '...Nbd7과 ...c5로 e5를 다투거나 ...Bd6로 f4 비숍을 교환합니다. 그 비숍이 사라지면 시스템의 날이 무뎌집니다.',
      piege:
        'c8 비숍이 나오기 전에 Bd3를 두지 마세요. 흑이 Bf5로 답해 가장 좋은 공격 기물을 교환합니다.',
    },
    'nimzo-indienne': {
      nom: '님조 인디언 디펜스',
      alias: '님조 인디언 디펜스, 님조 인디언, 님조',
      idee: 'c3의 나이트를 핀해 e4를 막습니다. 흑은 비숍을 나이트와 바꾸고 밝은 칸을 장악합니다.',
      structure:
        '...Bxc3 다음 백의 c 폰이 겹치는 일이 많습니다. 비숍 쌍과 맞바꾼 약점입니다. 대국 전체가 그 교환에서 시작됩니다.',
      planBlancs:
        'a3로 교환을 강요하거나 Qc2로 피합니다. 그다음 무슨 일이 있어도 e4, 그리고 열린 포지션의 비숍 쌍.',
      planNoirs: '최대한 오래 e4를 막고, 겹친 c 폰을 묶어 두고 ...c5, ...d6, ...Nc6를 둡니다.',
      piege:
        'b4의 비숍을 거저 주지 마세요. a3를 끌어내지도 폰을 겹치게 하지도 못하고 떠나면, 흑은 비숍 쌍을 공짜로 잃은 것입니다.',
    },
    'est-indienne': {
      nom: '킹스 인디언 디펜스',
      alias: '킹스 인디언 디펜스, 킹스 인디언',
      idee: '백이 중앙을 모두 차지하게 두고, g7 비숍 뒤로 캐슬링한 다음 ...e5로 모든 것을 터뜨립니다.',
      structure: '큰 백 중앙, 폰 사슬, 그리고 양 날개의 싸움. 백은 퀸사이드, 흑은 킹사이드.',
      planBlancs:
        'e4, Be2, 0-0, 그다음 d5와 퀸사이드의 c5. 중앙을 지키고 흑의 공격을 너무 일찍 걱정하지 마세요.',
      planNoirs:
        '...e5, 그다음 ...f5, ...g4로 폰을 백 킹에게 보냅니다. 1.d4에 맞서는 가장 날카로운 오프닝입니다.',
      piege:
        'd5로 중앙이 닫혔는데 ...f5를 두지 않았다면 공격에 탄약이 없습니다. 경주는 시작도 하기 전에 진 것입니다.',
    },
    grunfeld: {
      nom: '그륀펠트 디펜스',
      alias: '그륀펠트 디펜스, 그륀펠트',
      idee: '캐슬링도 하기 전에 중앙을 칩니다. 흑은 중앙을 내주고 기물로 공격합니다. 하이퍼모던의 대표적인 오프닝입니다.',
      structure:
        'c3-d4-e4의 큰 백 폰 중앙 대 g7의 비숍과 ...c5의 폰. 모든 것은 그 중앙이 얼마나 견고한가에 달려 있습니다.',
      planBlancs: 'e4-d4-c3를 쌓고 나아갑니다. 중앙이 버티면 짓누릅니다. Be3, Nf3, Be2, 0-0.',
      planNoirs: '...Bg7, ...c5, ...Nc6와 d4에 대한 압박. g7의 비숍이 이 대국의 주인공입니다.',
      piege:
        '너무 일찍 퀸으로 d4 폰을 잡지 마세요. 백은 두 템포를 벌고 내 킹은 아직 캐슬링하지 못했습니다.',
    },
    catalane: {
      nom: '카탈란 오프닝',
      alias: '카탈란 오프닝, 카탈란',
      idee: 'g2의 비숍이 보드를 가로질러 d5를 바라봅니다. 느리고 위험 없는 압박이라, 계획 없이는 상대하기 아주 어렵습니다.',
      structure: 'd4의 백 폰, 흔히 c4에서 교환되는 d5의 흑 폰, 그리고 열린 긴 밝은 대각선.',
      planBlancs: 'Bg2, 0-0, Qc2나 Qa4로 c4를 되찾고, 그다음 e4 또는 c 파일과 d5에 대한 압박.',
      planNoirs: '...b5와 ...Bb7로 c4를 지키거나, 폰을 돌려주고 ...c5로 내 비숍의 대각선을 엽니다.',
      piege: '...c5를 얻지 못한 채 c4 폰을 돌려주면 흑은 스무 수 동안 아무 활로가 없습니다.',
    },
    hollandaise: {
      nom: '더치 디펜스',
      alias: '더치 디펜스, 더치',
      idee: '첫수부터 ...e5를 노리며 킹사이드 공격을 얻습니다. 대가는 알려져 있습니다. e6 칸과 킹으로 가는 대각선이 약해집니다.',
      structure: 'f5와, e6 또는 g6의 흑 폰, 닫힌 중앙, 그리고 양쪽 모두에게 쓸모 있는 f 파일.',
      planBlancs: '밝은 칸을 이용하는 g3와 Bg2, 또는 곧바로 여는 스턴튼 갬빗의 e4.',
      planNoirs:
        '...Nf6, ...e6, ...Be7, 0-0, 그다음 ...Qe8과 ...e5. e5를 미는 것이 이 오프닝의 목적 전부입니다.',
      piege:
        '처음 몇 수 동안 Qh5+와 g5의 비숍을 조심하세요. e6의 구멍과 h5-e8 대각선이 첫수의 흠입니다.',
    },
    anglaise: {
      nom: '잉글리시 오프닝',
      alias: '잉글리시 오프닝, 잉글리시',
      idee: '한 템포를 더 가진 뒤집힌 시실리안. 중앙 폰을 하나도 정하지 않고 d5를 통제합니다.',
      structure:
        '변화가 아주 많고 거의 무엇으로든 전환됩니다. 그것이 강점이며, 이론보다 시스템으로 두는 이유입니다.',
      planBlancs: 'Nc3, g3, Bg2, Nf3, 0-0, 그다음 흑의 배치에 따라 d4나 b4.',
      planNoirs:
        '대칭을 위한 ...e5, 퀸스 갬빗으로 전환하는 ...Nf6와 ...e6, 또는 퀸사이드 싸움을 위한 ...c5.',
      piege:
        'd4를 너무 일찍 두지 마세요. 퀸스 갬빗으로 전환되면 이 오프닝의 의미가 사라지고 피하려던 이론으로 들어갑니다.',
    },
    reti: {
      nom: '레티 오프닝',
      alias: '레티 오프닝, 레티',
      idee: '중앙에 폰을 하나도 두지 않고 멀리서 d5 폰을 공격합니다. 중앙은 폰이 아니라 기물로 차지합니다.',
      structure: '처음에는 중앙에 백 폰이 없고, g2의 비숍이 d5와 c6에 오래 압박을 겁니다.',
      planBlancs: 'g3, Bg2, 0-0, b3, Bb2. 긴 대각선 위의 두 비숍, 그리고 때가 무르익으면 d4나 e4.',
      planNoirs: '...c6와 ...e6로 d5를 지키거나, c4를 잡고 닫기 전에 ...Bf5로 비숍을 꺼냅니다.',
      piege:
        'c4를 잡고 그 폰을 지키려 하면 퀸사이드를 잃습니다. 백이 a4를 두면 흑의 구조가 풀어집니다.',
    },
  },

  lecons: {
    bases: {
      title: '기초',
      description:
        '보드, 여섯 가지 기물, 세 가지 특별 규칙. 한 시간이면 둬도 되는 수인지 고민하지 않고 대국 한 판을 둘 수 있습니다.',
      echiquier: {
        title: '보드와 칸',
        summary: '예순네 칸, 그리고 칸마다 이름. 이것이 게임의 언어입니다.',
        e1: {
          say: '체스 보드입니다. 예순네 칸, 파일 여덟 개와 랭크 여덟 개. 무엇보다 먼저 한 가지 규칙: 오른쪽 아래 칸은 언제나 밝은 칸이어야 합니다.',
        },
        e2: {
          say: '파일에는 왼쪽부터 a에서 h까지 글자가, 랭크에는 아래부터 1에서 8까지 숫자가 붙습니다.',
        },
        e3: {
          say: '그래서 모든 칸에 이름이 있습니다. 파일의 글자, 그다음 랭크의 숫자. 여기가 보드 한가운데의 e4입니다.',
        },
        e4: {
          say: '가운데 네 칸, d4, d5, e4, e5가 보드에서 가장 중요합니다. 중앙에 놓인 기물은 구석의 기물보다 훨씬 많은 칸을 통제합니다. 기억하세요. 전략의 첫 번째 규칙입니다.',
        },
        e5: {
          say: '시작 포지션입니다. 아래가 백, 위가 흑. 틀리지 않는 요령: 퀸은 자기 색 칸에 놓습니다. 백 퀸은 밝은 칸, 흑 퀸은 어두운 칸.',
        },
      },
      tour: {
        title: '룩',
        summary: '곧게, 원하는 만큼 갑니다. 가장 단순하면서도 무섭습니다.',
        e1: {
          say: '룩은 곧게 움직입니다. 파일을 따라, 또는 랭크를 따라. 길이 비어 있는 한 원하는 만큼 갑니다.',
        },
        e2: {
          say: '차례입니다. 룩을 파일 맨 위, d8로 옮기세요.',
          instruction: '룩을 d8로 두기',
          hint: '룩을 잡고 d8까지 위로 밀어 올리세요.',
        },
        e3: {
          say: '룩은 기물을 뛰어넘지 못합니다. 여기서는 g4의 흑 폰이 길을 막습니다. g4까지 가서 잡을 수는 있지만 그 너머로는 못 갑니다.',
        },
        e4: {
          say: '그 폰을 잡으세요. 기물을 잡으려면 내 기물을 그 자리에 놓기만 하면 됩니다.',
          instruction: 'g4의 폰 잡기',
          hint: '룩을 d4에서 g4로, 폰 위로 미세요.',
        },
        e5: {
          say: '됐습니다. 룩은 폰 다섯 개의 값입니다. 무겁고 귀한 기물이며, 엔드게임에서 파일이 열리면 아주 강해집니다.',
        },
      },
      fou: {
        title: '비숍',
        summary: '대각선을 달리며, 평생 한 색의 칸에만 머뭅니다.',
        e1: {
          say: '비숍은 대각선을 따라 원하는 만큼 움직입니다. 역시 아무것도 뛰어넘지 못합니다.',
        },
        e2: {
          say: '잘 보세요. 이 비숍은 어두운 칸에 있고, 갈 수 있는 칸도 모두 어둡습니다. 비숍은 칸 색을 절대 바꾸지 않습니다. 대국 내내 한 번도요.',
        },
        e3: {
          say: '그래서 비숍 쌍이라는 말을 씁니다. 둘이면 보드의 모든 칸을 덮습니다. 하나뿐이면 절반은 영원히 손이 닿지 않습니다.',
        },
        e4: {
          say: '차례입니다. f6의 흑 폰을 잡으세요.',
          instruction: 'f6의 폰 잡기',
          hint: '오른쪽 위로 대각선을 따라가세요. d4, e5, f6.',
        },
        e5: {
          say: '비숍은 나이트처럼 폰 세 개쯤의 값입니다. 중앙에 폰이 적은 열린 포지션에서는 둘 중 더 강한 경우가 많습니다.',
        },
      },
      dame: {
        title: '퀸',
        summary: '룩과 비숍을 하나로. 가장 강한 기물이고, 그래서 가장 위태로운 기물입니다.',
        e1: {
          say: '퀸은 룩과 비숍을 합친 것입니다. 곧게도 대각선으로도 원하는 만큼. 중앙에서는 스물일곱 칸을 통제합니다.',
        },
        e2: {
          say: '폰 아홉 개의 값입니다. 엄청나고, 바로 그것이 문제입니다. 어떤 상대 기물이든 잡을 수 있고, 그러면 바로 진 것이나 다름없습니다. 퀸은 돌봐야 합니다.',
        },
        e3: {
          say: 'd8의 흑 룩은 아무도 지켜 주지 않고, 내 퀸과 같은 파일에 있습니다. 잡으세요.',
          instruction: 'd8의 룩 잡기',
          hint: '퀸이 d 파일을 따라 곧장 올라갑니다.',
        },
        e4: {
          say: '아주 흔한 초보자 실수: 처음 몇 수 만에 퀸을 꺼내는 것입니다. 값싼 상대 기물들에게 쫓겨 다니고, 구하느라 시간을 잃습니다. 늦게 꺼내세요.',
        },
      },
      cavalier: {
        title: '나이트',
        summary: '유일하게 뛰어넘는 기물. 처음에는 당황스럽지만 길들이면 무섭습니다.',
        e1: {
          say: '나이트는 L자로 움직입니다. 한 방향으로 두 칸, 그다음 직각으로 한 칸. d4에서는 여덟 칸에 갈 수 있습니다.',
        },
        e2: {
          say: '틀리지 않는 요령: 나이트는 언제나 칸 색이 바뀝니다. 어두운 칸에서는 밝은 칸으로, 밝은 칸에서는 어두운 칸으로. 언제나 그렇습니다.',
        },
        e3: {
          say: '무엇보다 다른 기물을 뛰어넘는 유일한 기물입니다. 여기서 나이트는 완전히 둘러싸여 있는데도 나올 수 있습니다. 보세요.',
        },
        e4: {
          say: '차례입니다. 벽 밖으로 꺼내세요. 폰을 넘어 나이트를 c6로.',
          instruction: '나이트를 c6로 두기',
          hint: '위로 두 칸, 왼쪽으로 한 칸. 나이트는 무엇이든 넘어갑니다.',
        },
        e5: {
          say: '나이트는 폰 세 개의 값입니다. 비숍과 룩이 숨막혀 하는, 폰으로 빽빽한 닫힌 포지션에서 아주 좋습니다.',
        },
      },
      pion: {
        title: '폰',
        summary: '곧게 나아가지만 대각선으로 잡습니다. 그리고 절대 뒤로 가지 않습니다.',
        e1: {
          say: '폰은 가장 별난 기물입니다. 앞으로 한 칸씩 곧게 가고 절대 물러서지 않습니다. 나아간 폰은 돌아오지 않습니다.',
        },
        e2: {
          say: '예외가 하나 있습니다. 시작 칸에서는 한꺼번에 두 칸 나아갈 수 있습니다. 첫수에 단 한 번만요.',
        },
        e3: {
          say: '폰을 두 칸 나아가 d4로 두세요.',
          instruction: '폰을 d4로 두기',
          hint: '폰을 잡아 두 칸 위에 놓으세요.',
        },
        e4: {
          say: '처음에 모두가 헷갈리는 점입니다. 폰은 곧게 나아가지만 **대각선으로** 잡습니다. 이 두 흑 폰은 잡을 수 있습니다.',
        },
        e5: {
          say: '보세요. d2의 백 폰은 c3나 e3에서 잡을 수 있지만, 바로 앞 d3에 선 기물은 잡을 수 없습니다. 그 기물은 그저 길을 막을 뿐입니다.',
        },
        e6: {
          say: '두 폰 중 하나를 잡으세요.',
          instruction: '대각선의 폰 잡기',
          hint: '폰은 대각선으로 한 칸만 가서 잡습니다.',
        },
        e7: {
          say: '폰의 값은 1입니다. 게임 전체의 단위입니다. 그런데 보드 끝에 닿은 폰은 퀸으로 바뀝니다. 두 레슨 뒤에 다시 다룹니다.',
        },
      },
      roi: {
        title: '킹',
        summary: '한 칸씩만 움직이지만, 게임 전체가 킹을 중심으로 돕니다.',
        e1: {
          say: '킹은 한 칸만 움직이지만 모든 방향으로 갑니다. 중앙에서는 여덟 칸에 갈 수 있습니다.',
        },
        e2: {
          say: '킹은 절대 잡히지 않습니다. 공격받으면 체크라고 하며 반드시 대처해야 합니다. 방법은 세 가지: 킹을 옮기거나, 공격 기물을 잡거나, 사이에 기물을 놓습니다.',
        },
        e3: {
          say: '세 가지가 모두 안 되면 체크메이트, 대국이 끝납니다. 이것이 게임의 유일한 목표입니다.',
        },
        e4: {
          say: '마지막 규칙: 두 킹은 절대 붙을 수 없습니다. 언제나 적어도 한 칸은 떨어져 있어야 합니다. 아니면 서로를 체크하게 됩니다.',
        },
      },
      roque: {
        title: '캐슬링',
        summary: '한 수에 기물 두 개가 움직입니다. 게임에서 하나뿐인 수입니다.',
        e1: {
          say: '캐슬링은 킹을 안전하게 합니다. 킹과 룩, 두 기물이 동시에 움직이는 유일한 수입니다.',
        },
        e2: {
          say: '킹사이드 캐슬링: 킹이 룩 쪽으로 두 칸 가고, 룩이 킹을 뛰어넘어 바로 옆에 섭니다. 보세요.',
        },
        e3: {
          say: '킹사이드로 캐슬링하세요. 킹을 g1로 옮기면 룩은 저절로 따라옵니다.',
          instruction: '킹사이드 캐슬링하기',
          hint: 'e1의 킹을 잡아 g1에 놓으세요.',
        },
        e4: {
          say: '완벽합니다. 킹은 이제 움직이지 않은 폰 세 개 뒤에 있고, 룩은 구석에서 나왔습니다. 한 수로 두 문제를 풀었습니다.',
        },
        e5: {
          say: '캐슬링의 조건은 네 가지입니다. 킹이 한 번도 움직이지 않았을 것. 해당 룩도 한 번도 움직이지 않았을 것. 사이 칸이 비어 있을 것. 그리고 킹이 체크 상태가 아니고, 공격받는 칸을 지나지도 거기에 서지도 않을 것.',
        },
        e6: {
          say: '퀸사이드 캐슬링도 있습니다. 킹은 c1로, a1의 룩은 d1로 갑니다. 킹의 보호는 조금 덜하지만 룩이 더 빨리 활발해집니다.',
        },
      },
      'regles-speciales': {
        title: '앙파상과 승진',
        summary: '혼자서는 아무도 알아내지 못하는 두 규칙.',
        e1: {
          say: '앙파상. 흑 폰이 방금 내 폰 옆을 지나 한꺼번에 두 칸 나아갔습니다. 규칙에 따르면 한 칸만 나아간 것처럼 잡을 수 있습니다.',
        },
        e2: {
          say: '그래서 e5의 폰이 d6에서 잡고, 흑 폰은 d5에서 사라집니다. 해 보세요.',
          instruction: '앙파상으로 잡기: 폰을 d6로',
          hint: 'e5의 폰을 흑 폰 바로 뒤, d6에 놓으세요.',
        },
        e3: {
          say: '주의하세요. 이렇게 잡는 것은 **바로 다음에만** 가능합니다. 다른 수를 두면 기회는 영영 사라집니다.',
        },
        e4: {
          say: '이제 승진입니다. 마지막 줄에 닿은 폰은 다른 기물로 바뀝니다. 퀸, 룩, 비숍, 나이트 중에서 고릅니다.',
        },
        e5: {
          say: '폰을 d8로 나아가 퀸을 고르세요. 99퍼센트가 넘는 경우에 그렇게 합니다.',
          instruction: '폰을 퀸으로 승진시키기',
          hint: '폰을 한 칸 나아가고 메뉴에서 퀸을 고르세요.',
        },
        e6: {
          say: '값이 1이던 폰이 9짜리 기물이 됩니다. 그래서 엔드게임에서는 폰 하나하나가 아주 중요합니다. 기다리는 퀸이니까요.',
        },
      },
      'echec-mat-pat': {
        title: '체크, 메이트, 스테일메이트',
        summary: '어떻게 이기는지, 그리고 승리를 아슬아슬하게 놓치는 법.',
        e1: {
          say: '상대 킹과 같은 파일의 룩: 이것이 체크입니다. 흑 킹이 공격받았으니 응해야 합니다.',
        },
        e2: {
          say: '룩 두 개면 메이트를 강요할 수 있습니다. 계단 기법입니다. h7의 룩이 이미 7랭크를 막고 있으니, 마지막 줄에서 체크하기만 하면 됩니다.',
        },
        e3: {
          say: '룩을 a8로 두세요. 마지막 줄에서 체크하고, 다른 룩이 킹이 내려오는 것을 막습니다.',
          instruction: '룩을 a8로 두기',
          hint: 'a1의 룩을 파일 맨 위로 보내세요.',
        },
        e4: {
          say: '체크메이트. 흑 킹이 공격받고 있고, 다른 룩이 통제하는 7랭크로 달아날 수 없으며, 잡을 것도 가로막을 것도 없습니다. 대국 끝.',
        },
        e5: {
          say: '이제 모든 초보자를 화나게 하는 함정, 스테일메이트입니다. 여기는 흑 차례입니다. 킹은 체크가 **아닙니다**. 하지만 주변 칸이 모두 통제되고 다른 기물도 없습니다.',
        },
        e6: {
          say: '합법적인 수도 없고 체크도 아니면 스테일메이트이고, 대국은 무승부입니다. 백은 퀸 하나를 앞서고도 아무것도 얻지 못했습니다. 잘 기억하세요. 상대에게 거의 아무것도 남지 않았을 때는 언제나 칸 하나를 남겨 주세요.',
        },
      },
      valeurs: {
        title: '기물의 가치',
        summary: '교환할 때마다 이득인지 알려 주는 간단한 잣대입니다.',
        e1: {
          say: '공통의 잣대입니다. 폰은 1. 나이트와 비숍은 3. 룩은 5. 퀸은 9. 킹은 값이 없습니다. 그 모든 것 위에 있고 절대 교환되지 않으니까요.',
        },
        e2: {
          say: '어디에 쓰일까요? 교환이 좋은지 단번에 정하는 데 씁니다. 나이트를 주고 룩을 얻으면 3 대 5, 아주 좋습니다. 이것을 교환 이득이라고 합니다.',
        },
        e3: {
          say: '하지만 이 숫자는 출발점일 뿐입니다. 중앙에 잘 놓인 나이트는 구석에 갇힌 룩보다 값집니다. 그리고 메이트할 수 있다면 기물 값은 더는 중요하지 않습니다.',
        },
        e4: {
          say: '예를 들어 백이 방금 폰 하나를 얻으려고 3점짜리 비숍을 내줬습니다. 얼핏 보면 말도 안 됩니다. 하지만 흑 킹이 은신처에서 끌려 나왔고, 이어지는 공격은 3점보다 훨씬 값집니다.',
        },
        e5: {
          say: '그것이 이 게임의 아름다움입니다. 기물의 값은 나침반이지 법이 아닙니다. 언제 따르고 언제 어길지 배우게 될 것입니다.',
        },
      },
    },
    mats: {
      title: '메이트하는 법',
      description:
        '퀸을 따도 마무리하지 못하면 소용없습니다. 백랭크부터 비숍 두 개까지, 대국을 끝내는 다섯 가지 기술입니다.',
      'mat-couloir': {
        title: '백 랭크 메이트',
        summary: '가장 자주 나오는 메이트. 그리고 가장 걸려들기 쉬운 메이트입니다.',
        e1: {
          say: '흑 킹을 보세요. 캐슬링도 했고 잘 숨어 있습니다… 다만 자기 폰들이 출구를 모두 막고 있습니다. 마지막 줄에 갇혀 있습니다.',
        },
        e2: {
          say: '그 줄에 룩이 오면 바로 메이트입니다. 해 보세요.',
          instruction: '한 수 메이트 찾기',
          hint: '룩이 파일 맨 위로 갑니다.',
        },
        e3: {
          say: '체크메이트. 킹은 이미 맨 위라 올라갈 수 없고, 자기 폰들이 칸을 차지해 내려올 수도 없습니다. 이것을 백랭크 메이트라고 합니다.',
        },
        e4: {
          say: '해결책은 한 수면 됩니다. 폰을 밀어 숨구멍을 만드세요. 여기서는 흑이 h6를 두어, 킹이 h7로 빠져나갈 수 있습니다.',
        },
        e5: {
          say: '룩이 마지막 줄을 떠나면 바로 습관처럼 하세요. 킹에게 숨 쉴 곳을 주는 것입니다. 이미 이긴 대국들을 지켜 줄 것입니다.',
        },
      },
      'mat-escalier': {
        title: '계단 메이트',
        summary: '룩 두 개, 계산은 없음. 메이트까지 같은 기술을 되풀이합니다.',
        e1: {
          say: '룩 두 개면 혼자 남은 킹을 메이트할 수 있습니다. 내 킹의 도움조차 필요 없습니다. 원리: 룩 하나가 킹을 밀어내고, 다른 하나가 돌아오지 못하게 막습니다.',
        },
        e2: {
          say: '먼저 a2의 룩으로 7랭크에서 체크하세요. 흑 킹은 올라가야 합니다.',
          instruction: '룩을 a7로 두기',
          hint: 'a2의 룩이 a7로 올라갑니다.',
        },
        e3: {
          say: '흑 킹은 8랭크로 올라갈 수밖에 없습니다. 이제 a7의 룩이 다시 내려오지 못하게 막습니다.',
        },
        e4: {
          say: '이제 다른 룩이 와서 8랭크에서 체크합니다. 메이트입니다.',
          instruction: '룩을 b8로 두기',
          hint: 'b1의 룩이 맨 위까지 갑니다.',
        },
        e5: {
          say: '이것이 계단입니다. 룩들이 번갈아 한 계단씩 오르고, 킹은 물러나다 구석에 몰립니다. 계산은 없고 방법뿐입니다. 킹이 한 룩에 가까워지면 그 룩을 같은 줄의 반대쪽 끝으로 보내세요.',
        },
      },
      'mat-tour-roi': {
        title: '킹과 룩의 메이트',
        summary:
          '가장 자주 나오는 엔드게임. 룩은 혼자서 메이트하지 못합니다. 모든 것은 킹에 달려 있습니다.',
        e1: {
          say: '킹과 룩 대 킹 하나. 룩은 혼자서 절대 메이트하지 못합니다. 아무리 해 봐도 늘 한 칸이 모자랍니다. 일은 내 킹이 하고, 룩은 마지막 일격만 가합니다.',
        },
        e2: {
          say: '방법은 세 단계입니다. 룩이 한 줄을 끊어 흑 킹이 내려오지 못하게 합니다. 내 킹이 걸어가 합류합니다. 그리고 두 킹이 마주 보면 룩이 메이트합니다.',
        },
        e3: {
          say: '알아봐야 할 포지션이고, 기억할 것은 이것뿐입니다. 두 킹이 한 칸을 사이에 두고 마주 봅니다. 내 킹 혼자 앞의 세 칸 d7, e7, f7을 막습니다. 흑 킹에게 남은 것은 같은 줄의 d8과 f8뿐입니다.',
        },
        e4: {
          say: '그리고 룩은 한 수로 줄 전체를 차지합니다. 해 보세요.',
          instruction: '한 수 메이트 찾기',
          hint: '룩이 파일 맨 위로, 흑 킹에게서 되도록 멀리 갑니다.',
        },
        e5: {
          say: '체크메이트. 룩은 d8, e8, f8을, 내 킹은 d7, e7, f7을 잡고 있습니다. 둘이서 여섯 칸, 하나도 더 필요 없습니다.',
        },
        e6: {
          say: '첫 번째이자 단연 가장 흔한 실수: 너무 이른 체크. 여기서 두 킹은 마주 보지 않고 어긋나 있습니다. h8의 룩은 분명 체크지만, 흑 킹은 c7로 달아나고 처음부터 다시 해야 합니다.',
        },
        e7: {
          say: '그러니 그 체크를 하지 마세요. 킹을 먼저 제자리에 데려오고 그다음 메이트하세요. 이 엔드게임에서 메이트가 아닌 체크는 아무것도 얻지 못합니다. 상대 킹에게 자유를 돌려줄 뿐입니다.',
        },
        e8: {
          say: '두 번째 실수는 대국 전체를 날립니다. 룩을 킹 바로 옆에 두는 것입니다. 보세요. 흑 킹은 체크가 아니고 둘 수도 없습니다. 스테일메이트. 룩 하나를 앞서고도 무승부입니다.',
        },
        e9: {
          say: '그래서 규칙은 이렇습니다. 룩은 보드 반대편에서 메이트하고, 절대 킹 옆에서 하지 않습니다. 멀리 있으면 잡히지 않고 줄 전체를 잡습니다. 가까우면 잡히거나 무승부가 됩니다.',
        },
      },
      'mat-dame-roi': {
        title: '퀸으로 메이트',
        summary: '승진 뒤에 가장 자주 나오는 엔드게임. 완전히 익혀야 합니다.',
        e1: {
          say: '킹과 퀸 대 킹 하나. 방법: 퀸으로 상대 킹 주위의 우리를 좁히고, 내 킹을 가까이 데려와 마지막 일격을 가합니다.',
        },
        e2: {
          say: '칸을 찾는 요령이 있는데, 이름은 조금 헷갈립니다. **나이트 거리**입니다. 여기 나이트는 없습니다. **움직임의 모양**, 즉 L자를 말하는 것입니다. 표시된 여덟 칸은 흑 킹에게서 나이트 거리에 있습니다. 그중 하나에 놓인 퀸은 거의 모든 칸을 빼앗으면서도 완전히 가두지는 않습니다. 그래서 스테일메이트를 피할 수 있습니다.',
        },
        e3: {
          say: '그 여덟 칸 가운데 d1의 퀸이 갈 수 있는 곳은 d3, f3, g4, d7 넷뿐입니다. **d3**를 고르세요. 바로 앞으로 두 칸입니다.',
          instruction: '퀸을 d3로 두기',
          hint: '퀸이 파일을 두 칸 올라갑니다. d1에서 d3로.',
        },
        e4: {
          say: '결과를 보세요. 흑 킹은 여덟 칸이 있었는데 이제 e6, f6, f4 셋뿐입니다. 체크도 아니니 스테일메이트도 아닙니다. 킹이 움직일 때마다 되풀이하면 우리는 저절로 닫힙니다.',
        },
        e5: {
          say: '함정을 조심하세요. 여기서 f2의 퀸은 흑 킹에 바짝 붙어 있지만, 흑 차례인데 둘 수가 하나도 없습니다. 스테일메이트. 무승부. 퀸 하나를 앞서고도 점수는 없습니다.',
        },
        e6: {
          say: '황금률: 내 킹이 지켜 주지 않는 한 퀸을 상대 킹 옆에 두지 마세요. 킹을 먼저 데려오고, 메이트는 그다음입니다.',
        },
      },
      'mat-deux-fous': {
        title: '비숍 두 개로 메이트',
        summary:
          '나란히 선 비숍 두 개는 어떤 킹도 지나지 못하는 벽을 만듭니다. 그것이 보이기만 하면 됩니다.',
        e1: {
          say: '비숍 두 개는 혼자 남은 킹을 메이트합니다. 언제나 해내는 마이너 기물의 쌍은 이것뿐입니다. 원리: 각자는 한 색의 칸만 보지만, 둘이면 모든 것을 봅니다.',
        },
        e2: {
          say: '메이트는 구석이나 가장자리 바로 끝에서만 나옵니다. 여기서 흑 킹은 이미 h8에 있고, g6의 내 킹이 g7과 h7을 막습니다. 남은 칸은 하나, g8입니다.',
        },
        e3: {
          say: '그 칸은 이미 c4의 비숍이 대각선 끝에서 지켜봅니다. 그러니 흑 킹은 체크 없이 갇혀 있습니다. 빠진 것은 체크뿐입니다.',
        },
        e4: {
          say: '어두운 칸의 두 번째 비숍이 긴 대각선에 서서 h8에 닿기만 하면 됩니다.',
          instruction: '비숍을 c3로 두기',
          hint: 'd2의 비숍이 대각선으로 한 칸 옮겨 c3로 갑니다.',
        },
        e5: {
          say: '체크메이트. 이것이 벽입니다. 한 비숍이 대각선에서 체크하고, 다른 비숍이 옆 대각선에서 달아날 칸을 막고, 내 킹이 남은 두 칸을 잡습니다. 세 기물 모두 꼭 필요합니다.',
        },
        e6: {
          say: '한 문장으로 말하는 기술: 두 비숍을 나란히 두어 킹이 넘지 못하는 장벽을 만들고, 내 킹을 뒤에 두고 그 장벽을 가장자리로 밀고 갑니다. 비숍을 절대 떼어 놓지 마세요. 그것이 비결의 전부입니다.',
        },
      },
      'mat-etouffe': {
        title: '스머더드 메이트',
        summary:
          '자기 기물에 갇힌 킹을 나이트가 메이트합니다. 게임에서 가장 아름다운 메이트입니다.',
        e1: {
          say: '흑 킹을 보세요. 캐슬링을 해서 안전하지만 갇혀 있습니다. g8의 자기 룩과 g7, h7의 자기 폰들에게요. 빈칸이 하나도 없습니다.',
        },
        e2: {
          say: '이런 킹을 상대로는 나이트만이 의미가 있습니다. 룩이나 퀸은 잡히거나 기물을 끼워 막을 수 있습니다. 나이트는 아닙니다. 뛰어넘으니 그 체크는 절대 막을 수 없습니다.',
        },
        e3: {
          say: '나이트가 f7로 뜁니다. 거기서 h8에 닿고, 잡을 것도 가로막을 것도 없습니다.',
          instruction: '나이트를 f7로 두기',
          hint: 'g5의 나이트가 L자로 f7에 갑니다.',
        },
        e4: {
          say: '나이트 하나만으로 체크메이트. 이것을 스머더드 메이트라고 합니다. 킹이 자기 수비수들에게 숨막혀 끝나는 것입니다.',
        },
        e5: {
          say: '이제 유명한 형태인데, 한 가지가 빠져 있습니다. 폰들은 여전히 킹을 가두지만 룩은 f8에 있습니다. g8이 비어 있습니다. f7의 나이트는 그냥 체크일 뿐입니다.',
        },
        e6: {
          say: '그러니 g8을 막아야 하고, 거기 갈 수 있는 기물은 퀸뿐입니다. 거기서 퀸을 내줄 것입니다.',
        },
        e7: {
          say: '퀸이 g8로 가서 잡혀 줍니다. 헛되이 잃는 것이 아닙니다. h6의 나이트가 g8을 지켜보니 킹은 잡을 수 없습니다. 룩만 잡을 수 있습니다.',
          instruction: '퀸을 g8로 두기',
          hint: 'b3의 퀸이 대각선을 따라 g8까지 달립니다.',
        },
        e8: {
          say: '룩은 잡아야만 했습니다. 유일하게 합법적인 수였으니까요. 그리고 잡으면서, 킹이 빠져나갈 수 있었던 바로 그 칸에 들어앉았습니다.',
        },
        e9: {
          say: '우리는 닫혔고, 닫은 것은 흑 자신입니다. 마무리하세요.',
          instruction: '메이트 찾기',
          hint: 'h6의 나이트가 f7로 뜁니다.',
        },
        e10: {
          say: '메이트를 위해 내준 퀸. 필리도르의 유산이라 부르며, 기록된 것 가운데 가장 오래된 콤비네이션입니다. 간직할 반사 신경: 상대 킹이 캐슬링했는데 숨구멍이 없으면 나이트를 찾으세요.',
        },
      },
    },
    'mats-ouverture': {
      title: '오프닝의 메이트',
      description:
        '처음 열 수 안에 나오는 메이트들. 저마다 변화와 함께 봅니다. 메이트하는 길, 그것을 막는 답, 그리고 헛되이 시도했을 때 치르는 값입니다.',
      'mat-imbecile': {
        title: '풀스 메이트',
        summary: '두 수. 가장 빠른 메이트이고, 피하는 법을 알아야 하는 메이트입니다.',
        opening: '반스 오프닝',
        risk: '없음',
        theme: 'e1-h4 대각선',
        caution:
          '아무도 이것을 거저 주지 않습니다. 터무니없는 수가 두 번 연달아 나와야 합니다. 이 레슨은 시도하기 위한 것이 아니라 절대 당하지 않기 위한 것입니다.',
        e1: {
          say: '게임에서 가장 빠른 메이트는 두 수입니다. 상대가 도와줘야 하니 아마 직접 해낼 일은 없겠지만, 보드에서 가장 위험한 대각선을 가르쳐 줍니다.',
        },
        e2: {
          say: '백이 f 폰을 밀었습니다. 무엇이 열렸는지 보세요. h4에서 시작해 g3와 f2를 지나 곧장 킹으로 가는 대각선입니다.',
        },
        e3: {
          say: '흑으로 둡니다. 지극히 평범한 수, e5로 답하세요. 중앙을 차지하고, 같은 대각선으로 퀸의 길을 엽니다.',
          instruction: '폰을 e5로 두기',
          hint: 'e7의 폰이 두 칸 나아갑니다.',
        },
        e4: {
          say: '그리고 백이 g 폰을 밉니다. 두 번째 치명적인 수입니다. g3는 이제 아무도 지키지 않고, f2는 비었고, 대각선은 h4에서 백 킹까지 활짝 열려 있습니다.',
        },
        e5: {
          say: '차례입니다. 퀸이 대각선을 타고 내려가기만 하면 됩니다.',
          instruction: '메이트 찾기',
          hint: 'd8의 퀸이 대각선을 내려갑니다. e7, f6, g5, h4.',
        },
        e6: {
          say: '두 수 만에 체크메이트. 백 킹은 공격받고 아무것도 할 수 없습니다. 주위의 빈칸은 f2뿐인데 퀸이 지킵니다. g3에도 f2에도 끼워 넣을 것이 없고, 퀸에 닿는 기물도 없습니다.',
        },
        e7: {
          say: '변화가 있어도 달라지지 않습니다. f3 다음 g4, f4 다음 g4, g4 다음 f3. 메이트는 같습니다. 중요한 것은 수의 순서가 아니라 결과입니다. f와 g 폰이 모두 나가고 킹의 대각선에 아무도 남지 않는 것입니다.',
        },
        e8: {
          say: '이제 보드를 돌리세요. 레슨이 빛을 보는 곳은 여기입니다. 백으로 두는데 흑이 방금 f6에 이어 g5를 두었습니다. 똑같은 실수를 한 수 늦게 한 것입니다.',
        },
        e9: {
          say: '응징하세요.',
          instruction: '메이트 찾기',
          hint: 'd1의 퀸이 대각선을 따라 h5까지 내려갑니다.',
        },
        e10: {
          say: '이것이 진짜 교훈이고, 한 문장이면 됩니다. 캐슬링하기 전에는 f와 g 폰을 함께 밀지 마세요. 킹을 지키는 것은 그 폰들이고, 둘이 함께 지키거나 아예 못 지킵니다.',
        },
      },
      'mat-berger': {
        title: '스칼라 메이트',
        summary: '네 수면 대국 끝. 알아 두는 것은 무엇보다 걸려들지 않기 위해서입니다.',
        opening: '파럼 어택',
        risk: '퀸이 너무 일찍 나옵니다',
        theme: 'f7 메이트',
        caution:
          '두 번째 수에 퀸을 꺼내는 것은 원칙에 어긋난 실수입니다. 수비를 아는 상대라면 퀸이 쫓기며 템포를 잃고, 더 나쁜 포지션을 두게 됩니다.',
        e1: {
          say: '대국이 막 시작되었을 때 다른 어느 곳보다 약한 칸이 하나 있습니다. f7입니다. 누가 지키는지 보세요. 킹 자신 말고는 아무도 없습니다.',
        },
        e2: {
          say: '비숍이 c4로 나옵니다. 거기서 대각선을 따라 보드를 가로질러 f7을 바라봅니다.',
          instruction: '비숍을 c4로 두기',
          hint: 'f1의 비숍이 대각선으로 나옵니다. e2, d3, c4.',
        },
        e3: {
          say: '흑이 나이트를 전개했지만 f7은 지키지 않습니다. 이제 퀸을 h5로 데려오세요. 역시 f7을 겨눕니다. 공격 기물 둘에 수비수는 하나입니다.',
          instruction: '퀸을 h5로 두기',
          hint: 'd1의 퀸이 대각선을 따라 h5까지 내려갑니다.',
        },
        e4: {
          say: '흑이 두 번째 나이트를 꺼냅니다. 자연스러워 보이는 수입니다. 기물을 전개하고 퀸도 공격합니다. 그리고 다음 수에 대국을 집니다.',
        },
        e5: {
          say: '차례입니다. 퀸이 f7에서 잡고, 비숍이 지켜 줍니다.',
          instruction: '메이트 찾기',
          hint: 'h5의 퀸이 f7의 폰을 잡습니다.',
        },
        e6: {
          say: '체크메이트. c4의 비숍이 지키니 킹은 퀸을 잡을 수 없습니다. 달아날 수도 없습니다. 퀸이 e7과 d7을 막고, 자기 기물이 d8과 f8을 차지하고 있습니다.',
        },
        e7: {
          say: '첫 번째 변화이자 가장 중요한 수비입니다. 흑이 나이트 대신 g6로 폰을 밉니다. 한 수로 퀸을 쫓고 대각선도 막습니다. 이제 메이트는 없습니다.',
        },
        e8: {
          say: '두 번째 수비도 똑같이 좋습니다. 흑 퀸을 e7로. f7을 한 번 더 지키니, 공격 기물 둘과 수비수 둘로는 아무 일도 일어나지 않습니다.',
        },
        e9: {
          say: '세 번째 변화는 응징합니다. 흑이 바로 나이트를 f6로 꺼냈다면 절대로 퀸을 h5에 두지 마세요. 그 나이트가 h5를 지키고 있어 그냥 잡힙니다.',
        },
        e10: {
          say: '그리고 수비가 나온 뒤에 기다리는 것은 이렇습니다. 퀸은 f3로 물러나며 두 수를 잃었고, 흑은 나이트 둘을 전개하고 g6도 밀었습니다. 나는 세 템포 뒤지고, 퀸은 내 나이트의 길을 막고 있습니다.',
        },
        e11: {
          say: '그러니 양쪽을 모두 기억하세요. 퀸이 f7 칸을 겨누면 g6로 답하거나 퀸을 e7에 두어 지키세요. 그리고 이 메이트를 직접 기대하지 마세요. 상대가 안다면 퀸을 너무 일찍 꺼낸 것일 뿐이고, 대국 내내 퀸을 데리고 달아나게 됩니다.',
        },
      },
      'mat-shilling': {
        title: '실링 함정',
        summary: '흑이 폰을 내줍니다. 받는 쪽은 자기 기물들 때문에 일곱 수 만에 메이트됩니다.',
        opening: '이탈리안 게임',
        risk: '폰 하나',
        theme: '스머더드 메이트',
        caution:
          'Nd4는 객관적으로 의심스러운 수입니다. 백이 e5에서 잡지 않고 Nxd4로 두면 아무 대가 없이 폰 하나를 잃습니다.',
        e1: {
          say: '가장 많이 두는 이탈리안 게임. 흑으로 둡니다. 이 함정은 옛날 런던의 체스 카페에서 1실링짜리였습니다. 그 동전을 대국에 걸고, 땄습니다.',
        },
        e2: {
          say: '나이트를 d4로 두세요. 허허벌판에서 길을 잃은 듯 보이지만 그것이 바로 미끼입니다. f3의 나이트를 공격하면서 e5의 폰을 지키지 않고 둡니다.',
          instruction: '나이트를 d4로 두기',
          hint: 'c6의 나이트가 L자로 d4에 갑니다.',
        },
        e3: {
          say: '그리고 백이 폰을 잡습니다. 자연스러운 수입니다. 폰은 공짜이고 어차피 나이트는 공격받고 있었습니다. 그리고 지는 수이기도 합니다.',
        },
        e4: {
          say: '퀸이 g5로 나옵니다. e5의 나이트와 g2의 폰을 동시에 공격하고, 백은 둘 다 지킬 수 없습니다.',
          instruction: '퀸을 g5로 두기',
          hint: 'd8의 퀸이 대각선을 내려갑니다. e7, f6, g5.',
        },
        e5: {
          say: '백은 복잡한 싸움을 찾습니다. 나이트가 f7에서 잡으며 한 수로 퀸과 룩을 공격합니다. 어느 쪽도 구하지 마세요.',
        },
        e6: {
          say: '퀸으로 g2의 폰을 잡으세요. 이제 h1의 룩을 위협하고, 백 진영에 들어왔습니다.',
          instruction: 'g2의 폰 잡기',
          hint: 'g5의 퀸이 파일을 따라 g2까지 내려갑니다.',
        },
        e7: {
          say: '백은 룩을 f1에 둡니다. 거기서는 킹이 지켜 줍니다. 방금 막아 버린 칸을 잘 보세요. f1입니다. 킹에게 필요했던 칸입니다.',
        },
        e8: {
          say: '체크하면서 e4의 폰을 되잡으세요. 퀸이 백 킹의 파일에 섭니다.',
          instruction: 'e4의 폰 잡기',
          hint: 'g2의 퀸이 대각선으로 잡습니다. f3, e4.',
        },
        e9: {
          say: '백은 e2에 비숍을 끼웁니다. 그 비숍은 핀되어 있습니다. 내 퀸과 상대 킹 사이에 있어 끝까지 움직일 수 없습니다.',
        },
        e10: {
          say: '모두가 실수로 여긴 d4의 나이트가 f3로 뜁니다.',
          instruction: '나이트를 f3로 두기',
          hint: 'd4의 나이트가 L자로 f3에 갑니다.',
        },
        e11: {
          say: '체크메이트. 백 킹 주위의 칸을 세어 보세요. d1은 퀸, d2는 폰, e2는 비숍, f1은 룩, f2는 폰. 모두 자기 기물이 차지했습니다. 그리고 아무도 나이트를 잡을 수 없습니다. e2의 비숍은 핀되었고, f1의 룩은 자기 폰에 막혀 있습니다.',
        },
        e12: {
          say: '스머더드 메이트를 반대편에서 본 같은 그림입니다. 자기 수비수들 때문에 끝나는 킹과 나이트 하나. 이제부터 양쪽 방향 모두 알아볼 것입니다.',
        },
        e13: {
          say: '그리고 함정을 거절하는 변화, 반대편에서 알아야 할 수입니다. 폰이 아니라 나이트를 잡는 것입니다. 백이 d4에서 교환하면 g5의 퀸도 메이트도 없고, 백이 더 좋습니다.',
        },
        e14: {
          say: '가져갈 규칙 두 가지. 오프닝에서 누가 폰을 내주면 잡기 전에 이유를 물으세요. 이미 함정에 빠졌다면 상대 퀸을 쫓지 말고 바로 기물을 돌려주세요. 비숍을 f7에 체크로 던지는 것입니다.',
        },
      },
      'mat-legal': {
        title: '레갈의 메이트',
        summary: '핀된 기물도 움직일 수 있습니다. 잊는 쪽은 일곱 수 만에 집니다.',
        opening: '필리도르 디펜스',
        risk: '퀸',
        theme: '스머더드 메이트',
        caution:
          '정말로 퀸을 내줍니다. 흑이 거절하고 비숍을 물리면 헛되이 희생한 것입니다. Nxe5를 두기 전에 메이트할 기물이 모두 제자리에 있는지 확인하세요.',
        e1: {
          say: 'g4의 흑 비숍이 f3의 나이트를 겨누고, 그 나이트 뒤 d1에 내 퀸이 있습니다. 그러니 나이트는 핀되어 있습니다. 움직이면 퀸을 잃습니다.',
        },
        e2: {
          say: '다만 이 핀은 절대적이지 않습니다. 뒤에 있는 것은 킹이 아니라 퀸이니 나이트는 얼마든지 떠날 수 있습니다. 문제는 9점의 값어치가 있느냐뿐입니다.',
        },
        e3: {
          say: '핀된 나이트가 e5의 폰을 잡습니다. 동시에 c6의 나이트를 공격하고, f7로 가는 비숍의 대각선을 엽니다.',
          instruction: '나이트로 e5의 폰 잡기',
          hint: 'f3의 나이트가 e5의 폰 위로 뜁니다.',
        },
        e4: {
          say: '흑이 퀸을 잡았습니다. 9점을 앞섰지만 두 수 뒤에 집니다. 이것이 함정의 전부입니다. 욕심낸 수가 지는 수입니다.',
        },
        e5: {
          say: '비숍이 f7에 몸을 던집니다. 킹은 잡을 수 없습니다. e5의 나이트가 그 칸을 지킵니다.',
          instruction: '비숍으로 f7의 폰 잡기',
          hint: 'c4의 비숍이 f7의 폰을 잡습니다.',
        },
        e6: {
          say: '흑 킹에게 합법적인 수는 하나뿐이었습니다. 자기 기물들 한가운데 e7로 올라가 거기 갇힙니다.',
        },
        e7: {
          say: '세 번째 공격 기물이 도착합니다. c3의 나이트가 d5에 서고, 아무도 쫓아낼 수 없습니다.',
          instruction: '나이트를 d5로 두기',
          hint: 'c3의 나이트가 L자로 d5에 갑니다.',
        },
        e8: {
          say: '체크메이트. 비숍 하나와 나이트 둘로 퀸을 상대로요. 흑 킹은 자기편에 둘러싸여 있습니다. 퀸이 d8을, 비숍이 f8을 차지했고, 나머지는 내 세 기물이 모두 잡고 있습니다.',
        },
        e9: {
          say: '그리고 모든 것을 구하는 유일한 변화: 퀸을 잡는 대신 나이트를 되잡는 것입니다. 흑은 기물을 돌려주고 킹을 지키며, 대국은 거의 팽팽하게 이어집니다. 선물을 거절하기만 하면 되었습니다.',
        },
        e10: {
          say: '간직할 것 두 가지. 상대 기물이 킹이 아닌 기물 앞에 핀되어 있으면 움직일 수 있습니다. 떠나면서 무엇을 위협하는지 늘 확인하세요. 그리고 오프닝에서 누가 퀸을 내주면, 잡기 전에 내 킹을 노리는 기물을 세세요.',
        },
      },
    },
    pieges: {
      title: '함정을 놓고 피하기',
      description:
        '열네 가지 오프닝 함정을 양쪽에서 배웁니다. 먼저 놓아서 승리까지 가고, 그다음 알아보고 피합니다. 모두 실제로 두는 오프닝에 있고, 상대가 걸려들지 않으면 무엇을 치르는지도 알려 줍니다.',
      'piege-fegatello': {
        title: '페가텔로',
        summary:
          'f7을 노리는 기물 둘, 내준 나이트 하나, 그리고 7수째에 바깥으로 끌려 나온 흑 킹. 그다음 모든 것을 깨는 단 하나의 수.',
        opening: '이탈리안 게임, 투 나이츠 디펜스',
        risk: '나이트 하나',
        theme: '끌려 나온 킹',
        caution:
          '기물 이득이 아니라 공격을 위해 기물을 내줍니다. 흑이 Na5 수비를 안다면 아무 대가 없이 기물 하나가 모자랄 뿐입니다.',
        e1: {
          say: '페가텔로, 이탈리아어로 “간”. 백이 f7에서 나이트를 내주고 흑 킹을 끌어냅니다. 먼저 놓는 쪽부터 합니다.',
        },
        e2: {
          say: '늘 그렇듯 킹 앞의 폰.',
          instruction: 'e4 두기',
        },
        e3: {
          say: '나이트 f3, e5를 공격합니다.',
          instruction: '나이트를 f3로 두기',
        },
        e4: {
          say: '그리고 비숍을 c4로. 대각선을 잘 보세요. 끝이 f7입니다.',
          instruction: '비숍을 c4로 두기',
        },
        e5: {
          say: '흑은 나이트를 전개하고 f7을 신경 쓰지 않습니다. 둘 수 있는 수이지만 다음을 알아야 합니다.',
        },
        e6: {
          say: '나이트 g5. 이제 기물 둘이 f7을 공격하고, f7은 킹만 지킵니다.',
          instruction: '나이트를 g5로 두기',
        },
        e7: {
          say: '흑이 중앙에서 반격합니다. 폰을 잡으세요.',
          instruction: 'e 폰으로 d5에서 잡기',
        },
        e8: {
          say: '이것이 실수입니다. 나이트로 d5를 되잡으면 f7의 수비가 모자랍니다. 함정 전체가 이 한 수에 달려 있습니다.',
        },
        e9: {
          say: '나이트가 f7을 잡습니다. 기물 하나를 내주고, 이유도 압니다.',
          instruction: '나이트로 f7에서 잡기',
        },
        e10: {
          say: '퀸 f3. 체크이면서 동시에 d5의 핀된 나이트를 공격합니다.',
          instruction: '퀸을 f3로 두기',
        },
        e11: {
          say: '8수째에 흑 킹은 보드 한가운데 있고, d5의 나이트는 두 번 공격받고, 백은 아직 전개할 기물이 모두 남아 있습니다. 기물 하나 값으로는 넘칩니다.',
        },
        e12: {
          say: '이제 편을 바꿉니다. 흑으로 두면서 이 모든 것을 피해야 합니다.',
        },
        e13: {
          say: '중앙에서 답하세요.',
          instruction: 'e5 두기',
        },
        e14: {
          say: '폰을 지키세요.',
          instruction: '나이트를 c6로 두기',
        },
        e15: {
          say: '킹 쪽 나이트를 전개하세요.',
          instruction: '나이트를 f6로 두기',
        },
        e16: {
          say: '나이트가 g5에 왔습니다. 유일한 답은 중앙을 치는 것입니다.',
          instruction: 'd5 두기',
          hint: 'd7의 폰이 두 칸 나아가며, 지나는 길에 c4의 비숍을 공격합니다.',
        },
        e17: {
          say: '그리고 함정 전체를 깨는 수: 나이트 a5. d5를 되잡는 대신 c4의 비숍을 공격합니다.',
          instruction: '나이트를 c6에서 a5로 두기',
          hint: '폰을 되잡지 마세요. 백이 바로 그것을 기다립니다. 비숍을 노리세요.',
        },
        e18: {
          say: '비숍은 달아나야 하고, f7을 공격하는 기물은 하나뿐이며, 흑은 최악이라도 d5의 폰을 돌려줄 뿐입니다. 한 수로 페가텔로는 사라졌습니다.',
        },
      },
      'piege-elephant': {
        title: '엘리펀트 함정',
        summary:
          '거저 떨어질 듯한 폰, 그리고 기물을 따려고 내준 퀸. 퀸스 갬빗에서 가장 이득이 큰 함정입니다.',
        opening: '퀸스 갬빗 디클라인드',
        risk: '없음',
        theme: '과부하된 수비수',
        caution:
          '아무것도 유도하지 않습니다. 백이 둘 이유가 없는 d5 잡기를 기다릴 뿐입니다. 놓는 함정이 아니라 이용하는 함정입니다.',
        e1: {
          say: '놓기보다 당하는 일이 많은 함정입니다. 흑으로 두면서, 백이 잡을 수 없는 폰을 잡게 합니다.',
        },
        e2: {
          say: '대칭으로 답하세요.',
          instruction: 'd5 두기',
        },
        e3: {
          say: '퀸스 갬빗입니다. e 폰으로 d5의 폰을 받치세요.',
          instruction: 'e6 두기',
        },
        e4: {
          say: '킹 쪽 나이트를 전개하세요.',
          instruction: '나이트를 f6로 두기',
        },
        e5: {
          say: '비숍이 f6의 나이트를 퀸 앞에서 핀합니다. 백이 믿게 될 것은 바로 이 핀입니다.',
        },
        e6: {
          say: '나이트를 b8에서 d7로. f6에 수비를 하나 더하고, 함정을 놓습니다.',
          instruction: '나이트를 b8에서 d7로 두기',
          hint: 'b8의 나이트가 d7로 갑니다. 다른 곳이 아닙니다.',
        },
        e7: {
          say: 'e 폰으로 되잡으세요.',
          instruction: 'e6의 폰으로 d5에서 잡기',
        },
        e8: {
          say: '됐습니다. f6의 나이트가 핀되어 있으니 백이 d5에서 잡습니다. 하지만 진짜 핀이 아닙니다. 뒤에 있는 것이 곧 얻을 것보다 값이 낮습니다.',
        },
        e9: {
          say: 'f6의 나이트로 그 나이트를 잡으세요. 네, 퀸을 잃습니다.',
          instruction: 'f6의 나이트로 d5에서 잡기',
          hint: '핀된 나이트도 움직입니다. 두세요.',
        },
        e10: {
          say: '이제 함정의 핵심인 수: 비숍 b4, 체크.',
          instruction: '비숍을 f8에서 b4로 두기',
        },
        e11: {
          say: '백은 퀸으로 가로막아야 합니다. 잡으세요.',
          instruction: 'd2의 퀸 잡기',
        },
        e12: {
          say: '그리고 d8 칸에 눌러앉은 비숍도 되찾습니다.',
          instruction: '킹으로 d8에서 잡기',
        },
        e13: {
          say: '세어 보세요. 퀸과 비숍을 내주고 퀸, 나이트, 비숍을 얻었습니다. 기물 하나를 앞섰고 대국은 이겼습니다. 일반적인 교훈: 퀸 앞의 핀은 움직임을 금하지 않습니다. 계산을 요구할 뿐입니다.',
        },
      },
      'piege-kieninger': {
        title: '키닝거 함정',
        summary:
          '오프닝 한가운데, 8수째의 스머더드 메이트. 가장자리에서 잡은 폰이 아무도 보지 않던 파일을 열기 때문입니다.',
        opening: '부다페스트 갬빗',
        risk: '폰 하나',
        theme: '스머더드 메이트',
        caution:
          '부다페스트는 두 번째 수에 폰을 내주고 늘 되찾지는 못합니다. 올바른 수비를 만나면 조금 나쁜 포지션을 둡니다.',
        e1: {
          say: '부다페스트 갬빗, 그리고 가장 아름다운 오프닝 메이트. 흑으로 둡니다.',
        },
        e2: {
          say: '먼저 나이트 f6.',
          instruction: '나이트를 f6로 두기',
        },
        e3: {
          say: '이제 갬빗: e5. 기물을 활발하게 하려고 폰을 내줍니다.',
          instruction: 'e5 두기',
        },
        e4: {
          say: '나이트 g4. e5의 폰을 되찾으러 갑니다.',
          instruction: '나이트를 f6에서 g4로 두기',
        },
        e5: {
          say: '백이 폰을 지킵니다. 두 번째 공격 기물을 데려오세요.',
          instruction: '나이트를 c6로 두기',
        },
        e6: {
          say: '비숍 b4, 체크. 괜한 수가 아닙니다. 백이 b1의 나이트로 막게 만듭니다.',
          instruction: '비숍을 b4로 두기',
        },
        e7: {
          say: '퀸 e7. e 파일에 자리 잡습니다. 이 파일을 기억하세요. 메이트가 모두 거기 있습니다.',
          instruction: '퀸을 e7로 두기',
        },
        e8: {
          say: '백이 a3로 비숍을 공격합니다. 자연스러운 수이지만 실수입니다. 킹이 아직 중앙에 있는데 가장자리에 매달립니다.',
        },
        e9: {
          say: '비숍은 내버려 두세요. g4의 나이트로 e5의 폰을 되잡으세요.',
          instruction: 'g4의 나이트로 e5에서 잡기',
          hint: '잡는 것은 g4의 나이트이지 c6의 나이트가 아닙니다.',
        },
        e10: {
          say: '백이 비숍을 잡습니다. 이제 나이트 d3. 체크메이트.',
          instruction: '나이트를 e5에서 d3로 두기',
          hint: 'e5의 나이트가 d3로 뜁니다. 의심하기 전에 e 파일을 보세요.',
        },
        e11: {
          say: '스머더드 메이트. 킹에게 칸이 없습니다. 퀸, 비숍, 나이트가 둘러싸고 있습니다. e2의 폰도 나이트를 잡을 수 없습니다. e2를 떠나면 e7의 퀸에게 파일이 열리니까요.',
        },
      },
      'piege-lasker': {
        title: '라스커 함정',
        summary:
          '퀸으로 승진하면 지고 나이트로 승진하면 이기는 유일한 오프닝 함정. 7수째의 언더프로모션입니다.',
        opening: '퀸스 갬빗 디클라인드, 알빈 카운터갬빗',
        risk: '폰 하나',
        theme: '언더프로모션',
        caution:
          '알빈은 갬빗입니다. 보장 없이 폰을 내줍니다. 함정은 백이 5수째에 자연스러운 Bd2를 둘 때만 통합니다.',
        e1: {
          say: '알빈 카운터갬빗. 흑으로 두면서 결국 폰을 나이트로 승진시킵니다. 퀸이 아닙니다.',
        },
        e2: {
          say: 'd5로 답하세요.',
          instruction: 'd5 두기',
        },
        e3: {
          say: '그리고 알빈: e5.',
          instruction: 'e5 두기',
        },
        e4: {
          say: 'd 폰을 d4로 미세요. 거기서 몰아내기는 아주 어렵습니다.',
          instruction: 'd4 두기',
        },
        e5: {
          say: '백은 d4의 폰을 없애려고 e3를 둡니다. 이것이 함정의 실수입니다. 자기 킹으로 가는 대각선을 엽니다.',
        },
        e6: {
          say: '비숍 b4, 체크.',
          instruction: '비숍을 b4로 두기',
        },
        e7: {
          say: 'd4의 폰으로 e3에서 잡으세요.',
          instruction: 'e3에서 잡기',
        },
        e8: {
          say: '백은 비숍을 잡고 잘되고 있다고 생각합니다. 그런데 e3의 폰은 승진까지 두 칸이고, f2는 킹만 지킵니다.',
        },
        e9: {
          say: 'f2에서 잡으며 체크.',
          instruction: 'e3의 폰으로 f2에서 잡기',
        },
        e10: {
          say: '이제 이 레슨의 핵심인 수: g1의 나이트를 잡고 **나이트**로 승진하세요. 체크와 함께.',
          instruction: 'g1에서 잡고 나이트로 승진하기',
          hint: 'g1 칸에는 백 나이트가 있습니다. 승진 메뉴에서 퀸이 아니라 나이트를 고르세요.',
        },
        e11: {
          say: '룩이 되잡습니다. 비숍 g4, 체크. 백 퀸을 잃게 되었습니다.',
          instruction: '비숍을 g4로 두기',
        },
        e12: {
          say: '킹은 대각선으로 체크를 받고, 무엇을 하든 비숍이 d1의 퀸을 잡습니다. 퀸으로 승진해도 체크였겠지만 백이 잡아 버려 아무것도 남지 않았을 것입니다. 알아 두어야 할 단 하나의 오프닝 언더프로모션입니다.',
        },
      },
      'piege-arche-de-noe': {
        title: '노아의 방주',
        summary:
          '흑 폰 세 개가 나아가고, 백 비숍은 갈 칸이 하나도 없게 됩니다. 루이 로페즈에서 가장 오래된 함정입니다.',
        opening: '루이 로페즈',
        risk: '없음',
        theme: '갇힌 기물',
        caution:
          '백 비숍이 b3로 물러나고, a 폰과 b 폰이 반격 없이 나아가야 합니다. 누구에게나 되는 일은 아닙니다.',
        e1: {
          say: '루이 로페즈. 흑으로 두면서 백 비숍을 폰으로 가둡니다. 대홍수만큼 오래된 함정이라 노아의 방주라고 합니다.',
        },
        e2: {
          say: 'e5로 답하세요.',
          instruction: 'e5 두기',
        },
        e3: {
          say: '폰을 지키세요.',
          instruction: '나이트를 c6로 두기',
        },
        e4: {
          say: 'b5의 비숍이 e5를 지키는 기물을 공격합니다. a6로 쫓아내세요.',
          instruction: 'a6 두기',
        },
        e5: {
          say: 'e5의 폰을 한 번 더 받치세요.',
          instruction: 'd6 두기',
        },
        e6: {
          say: '백이 중앙을 엽니다. b5로 답하세요. 비숍은 벌써 칸이 모자랍니다.',
          instruction: 'b5 두기',
        },
        e7: {
          say: '비숍이 b3로 피합니다. 달아날 칸을 보세요. a2와 c2는 자기 폰이 차지했고, a4와 c4는 내 폰이 잡게 됩니다. 남은 것이 없습니다.',
        },
        e8: {
          say: '중앙에서 교환하세요. 나이트가 d4를 잡습니다.',
          instruction: '나이트로 d4에서 잡기',
        },
        e9: {
          say: '폰으로 되잡으세요.',
          instruction: 'e5의 폰으로 d4에서 잡기',
        },
        e10: {
          say: '이것이 실수입니다. 비숍을 돌보지 않고 퀸으로 d4를 되잡습니다. 이제 퀸을 쫓고, 쫓는 수마다 폰이 비숍 쪽으로 나아갑니다.',
        },
        e11: {
          say: '폰 c5: 퀸을 공격합니다.',
          instruction: 'c5 두기',
        },
        e12: {
          say: '비숍 e6: 전개하면서 또 쫓습니다.',
          instruction: '비숍을 e6로 두기',
        },
        e13: {
          say: '비숍으로 체크를 막으세요.',
          instruction: '비숍을 d7로 두기',
        },
        e14: {
          say: '그리고 마지막 폰: c4. b3의 비숍이 그물에 걸렸습니다.',
          instruction: 'c4 두기',
        },
        e15: {
          say: '비숍에게 칸이 없습니다. 자기 폰이 a2와 c2를 막고, 내 폰이 a4와 c4를 잡습니다. 다음 수에 떨어집니다. 수순보다 원리를 기억하세요. 폰은 기물을 가둘 수 있고, 가장자리로 물러난 비숍은 이미 잃은 경우가 많습니다.',
        },
      },
      'piege-englund': {
        title: '엥글룬드 함정',
        summary: '첫수에 폰을 내줍니다. 백이 비숍을 자연스럽게 전개하면 8수째에 메이트됩니다.',
        opening: '엥글룬드 갬빗',
        risk: '폰 하나',
        theme: '백랭크 메이트',
        caution:
          '이 함정은 바로 폰 하나를 치르고, 잘 두는 상대는 돌려주지 않습니다. 6수째에 Nc3를 두면 아무 대가 없이 나쁜 포지션이 됩니다. 빠른 대국용으로 아껴 두세요.',
        e1: {
          say: '백이 d4로 시작합니다. 엥글룬드 갬빗은 바로 폰을 내주며 답하고, 메이트로 끝나는 함정을 놓습니다.',
        },
        e2: {
          say: 'e5로 미세요. 백이 잡을 것이고, 바로 그것이 우리가 바라는 것입니다.',
          instruction: 'e5 두기',
        },
        e3: {
          say: '폰이 사라졌습니다. 되찾지 않고 공격합니다. 나이트를 c6로, e5의 폰을 노립니다.',
          instruction: '나이트를 c6로 두기',
        },
        e4: {
          say: '백이 f3의 나이트로 지킵니다. 공격 기물을 더하세요. 퀸을 e7로.',
          instruction: '퀸을 e7로 두기',
        },
        e5: {
          say: '백이 f4의 비숍으로 또 지킵니다. 이제 퀸이 b4를 칩니다. 체크이면서 f4의 비숍과 b2의 폰을 동시에 공격합니다.',
          instruction: '퀸을 b4로 두기, 체크',
        },
        e6: {
          say: '백이 d2의 비숍으로 막습니다. b2의 폰을 잡으세요. 퀸이 상대 진영으로 들어갑니다.',
          instruction: '퀸으로 b2에서 잡기',
        },
        e7: {
          say: '이것이 실수입니다. 비숍이 c3로 와서 퀸을 공격하고 파일을 막습니다. 강해 보이지만 집니다.',
        },
        e8: {
          say: '비숍 b4. c3의 비숍을 킹 앞에서 핀합니다. 움직일 수 없고, 퀸은 안전합니다.',
          instruction: '비숍을 b4로 두기',
          hint: 'f8의 비숍이 b4로 나옵니다. e1의 백 킹으로 이어지는 대각선입니다.',
        },
        e9: {
          say: '백이 퀸으로 비숍을 지킵니다. 그래도 잡으세요.',
          instruction: '비숍으로 c3에서 잡기',
        },
        e10: {
          say: '백이 퀸으로 되잡고 c1 칸이 빕니다. 퀸 c1: 체크메이트.',
          instruction: '퀸을 c1로 두기',
          hint: '백의 마지막 줄은 b1의 자기 나이트가 막고 있습니다. a1의 룩이 도우러 올 수 없습니다.',
        },
        e11: {
          say: '왜 메이트인지 보세요. b1의 나이트는 한 번도 움직이지 않았고, a1의 자기 룩이 c1에 가지 못하게 막습니다. 킹에게는 달아날 곳도 지켜 줄 기물도 없습니다. 여덟 수 만의 백랭크 메이트입니다.',
        },
        e12: {
          say: '이제 백으로 둡니다. 흑 퀸은 b2에 있습니다. 비숍을 c3로 두면 집니다. 버티는 수가 하나 있습니다.',
        },
        e13: {
          say: '나이트 c3. 비숍처럼 대각선을 막지만, 똑같이 치명적으로 킹 앞에 핀되지는 않습니다.',
          instruction: '나이트를 c3로 두기',
          hint: 'c3에 마이너 기물이 와야 합니다. 생각하는 그 기물이 아닙니다.',
        },
        e14: {
          say: '비숍은 그래도 b4로 오지만 핀은 더 이상 치명적이지 않습니다. a1의 룩이 마지막 줄을 지키고 퀸도 갇히지 않습니다. 폰 하나를 앞선 채입니다. 일반적인 교훈: 아주 일찍 폰을 내줄 때, 위험은 폰이 아니라 움직이라고 부추기는 그 기물입니다.',
        },
      },
      'piege-canne-a-peche': {
        title: '피싱 폴',
        summary: 'g4에 나이트를 미끼로 걸고 h5에 폰을 더합니다. 무는 쪽은 h 파일에서 메이트됩니다.',
        opening: '루이 로페즈',
        risk: '나이트 하나',
        theme: '캐슬링한 킹으로 열린 파일',
        caution:
          '백이 나이트를 잡지 않으면, 걸려 있는 나이트와 나아간 h 폰만 남습니다. 반사적으로 잡는 상대에게만 통하는 함정입니다.',
        e1: {
          say: '피싱 폴, 곧 낚싯대. g4에 세운 나이트가 미끼, h5의 폰이 낚싯줄입니다. 무는 쪽은 자기 킹으로 h 파일을 엽니다.',
        },
        e2: {
          say: '아주 평범한 루이 로페즈로 시작합니다. 중앙에서 답하세요.',
          instruction: 'e5 두기',
        },
        e3: {
          say: '나이트로 폰을 지키세요.',
          instruction: '나이트를 c6로 두기',
        },
        e4: {
          say: '비숍이 b5로 옵니다. 킹 쪽 나이트를 전개하세요.',
          instruction: '나이트를 f6로 두기',
        },
        e5: {
          say: '백이 캐슬링합니다. 이제 미끼: 나이트를 g4로. 거의 아무것도 위협하지 않고, 공격받을 수도 있습니다.',
          instruction: '나이트를 g4로 두기',
        },
        e6: {
          say: 'h3의 폰이 나이트를 공격합니다. 보통이라면 물러날 것입니다. 그대로 두세요.',
        },
        e7: {
          say: 'h5로 미세요. 나이트를 한 번 지키고, 무엇보다 h 파일을 열 준비를 합니다.',
          instruction: 'h5 두기',
          hint: 'h7의 폰이 두 칸 갑니다. 나이트는 그 자리에 있습니다.',
        },
        e8: {
          say: '백이 나이트를 잡았습니다. h 폰으로 되잡으세요. h 파일이 열리고, h8의 룩은 벌써 킹을 바라봅니다.',
          instruction: 'h 폰으로 g4에서 되잡기',
        },
        e9: {
          say: '백의 나이트가 h4를 지키려고 e1로 물러납니다. 그래도 퀸을 h4로 데려오세요.',
          instruction: '퀸을 h4로 두기',
        },
        e10: {
          say: '백이 f3로 폰을 쫓습니다. g3로 미세요. 퀸이 원하는 칸 h2를 공격합니다.',
          instruction: 'g3 두기',
          hint: 'g4의 폰이 한 칸 갑니다. 아무것도 잡지 않고 지켜 줍니다.',
        },
        e11: {
          say: '퀸 h2. g3의 폰이 지키니 킹은 잡을 수 없고 갈 칸도 없습니다. 메이트.',
          instruction: '퀸을 h2로 두기',
        },
        e12: {
          say: '이 원리는 이 함정을 훨씬 넘어 중요합니다. 퀸이 내려앉는 칸을 폰이 지켜 주면 평범한 체크가 메이트가 됩니다. 여기서는 g3의 폰이고, 세 수 전에 내준 나이트에서 나왔습니다.',
        },
        e13: {
          say: '백으로 둡니다. g4의 나이트는 공격받고 있고 h5가 지킵니다. 잡으면 내 h 파일이 열립니다. 잡지 마세요.',
        },
        e14: {
          say: '중앙에서 d4를 두세요. 미끼를 무시하고 포지션을 엽니다. 성급한 측면 공격에는 언제나 이것이 정답입니다.',
          instruction: 'd4 두기',
          hint: '측면 공격에는 중앙의 수로 답하세요.',
        },
        e15: {
          say: '나이트가 f2로 사냥을 나서지만 폰 하나일 뿐이고, 포지션은 튼튼합니다. 규칙을 기억하세요. 측면 공격에는 중앙에서 답합니다. 양쪽 모두에 통합니다.',
        },
      },
      'piege-damiano': {
        title: '다미아노 디펜스',
        summary: '흑이 f6로 폰을 지킵니다. 나이트를 내주고 네 수 뒤에 룩을 얻습니다.',
        opening: '오픈 게임',
        risk: '없음',
        theme: '달아날 칸이 없는 킹',
        caution:
          '이것은 놓는 함정이 아니라, 나타났을 때 내릴 줄 알아야 하는 벌입니다. f6는 미끼가 아니라 나쁜 수입니다.',
        e1: {
          say: '다미아노 디펜스는 수비가 아니라 실수입니다. 하지만 1000 아래에서는 아주 흔해서 응징하는 법을 알아야 합니다.',
        },
        e2: {
          say: '킹 앞의 폰.',
          instruction: 'e4 두기',
        },
        e3: {
          say: '나이트 f3, e5를 공격합니다.',
          instruction: '나이트를 f3로 두기',
        },
        e4: {
          say: '그리고 f6입니다. 흑이 폰을 지키는데, 하필이면 자기 킹에게서 f6를 빼앗고 e8로 가는 대각선을 퀸에게 열어 주는 단 하나의 수입니다.',
        },
        e5: {
          say: '나이트로 e5에서 잡으세요. 내주는 것이고, 이유도 압니다.',
          instruction: '나이트로 e5에서 잡기',
          hint: 'f3의 나이트가 e5의 폰을 잡습니다. 네, 바로 되잡힙니다.',
        },
        e6: {
          say: '흑이 되잡았습니다. 퀸 h5, 체크. f6의 폰이 떠나 대각선이 열렸고, 킹에게는 좋은 피난처가 없습니다.',
          instruction: '퀸을 h5로 두기, 체크',
        },
        e7: {
          say: '흑이 g6로 막습니다. 체크하면서 e5의 폰을 잡으세요. 대각선을 보세요. 이제 퀸이 h8의 룩을 노립니다.',
          instruction: '퀸으로 e5에서 잡기',
        },
        e8: {
          say: '흑이 퀸으로 체크를 막습니다. 룩을 잡으세요.',
          instruction: '퀸으로 h8에서 잡기',
          hint: 'e5의 퀸이 f6와 g7을 지나 h8까지 달립니다.',
        },
        e9: {
          say: '세어 보세요. 나이트를 내주고 폰 둘과 룩을 잡았습니다. 분명한 이득이고 흑의 포지션은 무너졌습니다.',
        },
        e10: {
          say: '이제 흑으로 둡니다. 나이트가 방금 e5에서 잡았습니다. 폰으로 되잡으면 집니다. 버티는 수가 하나 있습니다.',
        },
        e11: {
          say: '퀸 e7. 되잡지 않습니다. 나이트를 공격하고 e4의 폰도 노리면서, 킹도 계속 지킵니다.',
          instruction: '퀸을 e7로 두기',
          hint: '나이트를 잡지 마세요. 공격하세요.',
        },
        e12: {
          say: '나이트는 떠나야 하고, 그다음 e4의 폰을 얻습니다. 아직 조금 나쁘지만 살아 있습니다. 교훈: 킹 가까이에서 기물을 거저 줄 때는, 먼저 잡지 않으면 어떻게 되는지 계산하세요.',
        },
      },
      'piege-petroff': {
        title: '페트로프 함정',
        summary: '흑이 내 수를 한 번 더 많이 따라 합니다. 디스커버드 체크, 그리고 퀸이 떨어집니다.',
        opening: '페트로프 디펜스',
        risk: '없음',
        theme: '디스커버드 체크',
        caution:
          '흑에게는 간단하고 잘 알려진 수비가 있습니다. 페트로프를 정말로 두는 상대에게는 기대하지 마세요. 이론이 아니라 흉내를 노리는 함정입니다.',
        e1: {
          say: '페트로프: 흑이 나이트에 나이트로 답합니다. 생각은 옳지만, 한 수 더 따라 하면 퀸을 치릅니다.',
        },
        e2: {
          say: '킹 앞의 폰.',
          instruction: 'e4 두기',
        },
        e3: {
          say: '나이트 f3. 흑은 나이트 f6로 답합니다. 자기 폰을 지키지 않고 내 폰을 공격합니다.',
          instruction: '나이트를 f3로 두기',
        },
        e4: {
          say: 'e5에서 잡으세요. 흑은 대칭으로 되잡고 싶어질 것입니다.',
          instruction: '나이트로 e5에서 잡기',
        },
        e5: {
          say: '그리고 e4에서 잡았습니다. 전형적인 실수입니다. 나이트 둘 다 중앙에 있지만 내 차례입니다.',
        },
        e6: {
          say: '퀸 e2. 흑 킹의 파일에 서고 그 사이에 내 나이트가 있습니다. 바로 우리가 바라는 모양입니다.',
          instruction: '퀸을 e2로 두기',
          hint: 'e 파일에서 퀸을 상대 킹과 한 줄에 놓으세요.',
        },
        e7: {
          say: '흑이 나이트를 f6로 물립니다. 이제 퀸과 킹 사이에는 e5의 나이트뿐입니다. 움직이면 체크입니다.',
        },
        e8: {
          say: '나이트 c6. 디스커버드 체크이고, 도착하면서 나이트가 퀸을 공격합니다.',
          instruction: '나이트를 c6로 두기',
          hint: 'e5의 나이트가 d8의 퀸을 공격하며 떠나고, 내 퀸의 체크를 엽니다.',
        },
        e9: {
          say: '흑은 체크에 응해야 합니다. 퀸은 여전히 걸려 있습니다.',
          instruction: 'd8의 퀸 잡기',
        },
        e10: {
          say: '나이트 하나로 퀸을. 기억할 원리: 체크를 열며 떠나는 기물은 지켜지는 칸까지 포함해 어디든 갈 수 있습니다.',
        },
        e11: {
          say: '흑으로 둡니다. 나이트는 e4, 상대 퀸은 e2, 그 뒤에 내 킹이 있습니다. 나이트를 물리면 퀸을 잃습니다.',
        },
        e12: {
          say: '퀸 e7. 킹 앞에 퀸을 둡니다. 이제 상대 나이트가 떠나도 킹에게 디스커버드 체크는 없고 퀸 교환만 있습니다.',
          instruction: '퀸을 e7로 두기',
          hint: '나이트를 움직이지 마세요. 다른 방법으로 e 파일을 지키세요.',
        },
        e13: {
          say: '상대는 물러나야 하고, 폰을 되찾고, 대국은 팽팽합니다. 기억하세요. 멀리 있는 퀸이 내 기물을 핀하면, 답은 달아나기보다 내 퀸을 사이에 놓는 것일 때가 많습니다.',
        },
      },
      'piege-mortimer': {
        title: '모티머 함정',
        summary: '전개한 나이트를 일부러 물려 폰을 내줍니다. 잡는 쪽은 기물을 잃습니다.',
        opening: '루이 로페즈',
        risk: '폰 하나와 템포',
        theme: '체크를 곁들인 이중 공격',
        caution:
          '나이트를 e7로 물리는 것은 객관적으로 나쁜 수입니다. 템포를 잃고 내 비숍도 막습니다. 백이 거절하면 그냥 나빠질 뿐입니다.',
        e1: {
          say: '모티머 함정은 보기 싫은 수를 요구합니다. 전개한 나이트를 물려, 잡을 수 없는 폰을 내주는 것입니다.',
        },
        e2: {
          say: '평범한 루이 로페즈입니다. 중앙에서 답하세요.',
          instruction: 'e5 두기',
        },
        e3: {
          say: '폰을 지키세요.',
          instruction: '나이트를 c6로 두기',
        },
        e4: {
          say: '비숍이 b5로. 킹 쪽 나이트를 전개하세요.',
          instruction: '나이트를 f6로 두기',
        },
        e5: {
          say: '백이 조용히 d3를 둡니다. 잘 보세요. d2 칸이 비었고, a5-e1 대각선이 킹까지 이어집니다. 함정이 모두 거기 있습니다.',
        },
        e6: {
          say: 'c6의 나이트를 e7로 물리세요. e5의 폰을 내줍니다. 일부러입니다.',
          instruction: '나이트를 c6에서 e7로 두기',
          hint: '물러나는 것은 c6의 나이트이지 f6의 나이트가 아닙니다.',
        },
        e7: {
          say: '백이 폰을 잡았습니다. c6를 두세요. 비숍을 공격하고, 무엇보다 퀸에게 a5로 가는 길을 엽니다.',
          instruction: 'c6 두기',
          hint: 'c7의 폰이 한 칸 가서 b5의 비숍을 공격합니다.',
        },
        e8: {
          say: '비숍이 c4로 물러나고 b5가 빕니다. 퀸 a5: 체크이면서 5랭크를 따라 e5의 나이트를 바라봅니다.',
          instruction: '퀸을 a5로 두기, 체크',
        },
        e9: {
          say: '백이 c3의 나이트로 막습니다. e5의 나이트를 잡으세요.',
          instruction: '퀸으로 e5에서 잡기',
        },
        e10: {
          say: '폰 하나로 기물 하나. 이것을 가능하게 한 것은 상대의 d3입니다. 그것이 없었다면 a5는 체크가 아니었고 함정도 없었습니다.',
        },
        e11: {
          say: '백으로 둡니다. 흑 나이트가 방금 e7로 물러났고 e5의 폰이 공짜로 보입니다. 잡지 마세요.',
        },
        e12: {
          say: '캐슬링하세요. 독이 든 폰을 무시하고 킹을 숨깁니다. 흑이 방금 준 것은 폰이 아니라 템포입니다.',
          instruction: '킹사이드 캐슬링하기',
          hint: 'e5의 폰은 미끼입니다. 이 포지션에서 가장 견실한 수를 두세요.',
        },
        e13: {
          say: '킹은 안전하고, 상대 나이트는 두 수를 잃었고, e5의 폰은 나중에 좋은 조건으로 떨어집니다. 규칙: 나빠 보이는 수로 내준 폰에는 거의 언제나 독이 있습니다.',
        },
      },
      'piege-siberien': {
        title: '시베리안 함정',
        summary:
          '스미스-모라 갬빗을 상대로 퀸과 나이트가 h2에서 만납니다. 10수째에 메이트가 나옵니다.',
        opening: '시실리안, 스미스-모라 갬빗',
        risk: '없음. 이미 폰 하나를 앞서 있습니다',
        theme: '받쳐진 퀸의 메이트',
        caution:
          '함정은 백이 9수째에 h3를 둘 때만 통합니다. 스미스-모라를 아는 사람은 g3를 두고 아무 일도 없습니다. 그래도 폰은 내 것입니다.',
        e1: {
          say: '스미스-모라 갬빗: 백이 전개를 위해 폰을 내줍니다. 시베리안 함정은 모르고 두는 데 대한 벌입니다.',
        },
        e2: {
          say: '시실리안입니다.',
          instruction: 'c5 두기',
        },
        e3: {
          say: '백이 d4로 밉니다. 잡으세요.',
          instruction: 'c 폰으로 d4에서 잡기',
        },
        e4: {
          say: '그리고 갬빗: c3, 길을 열려고 두 번째 폰을 내줍니다. 받아들입니다.',
        },
        e5: {
          say: 'c3에서 잡기.',
          instruction: 'd 폰으로 c3에서 잡기',
        },
        e6: {
          say: '백이 나이트로 되잡습니다. 내 나이트를 전개하세요.',
          instruction: '나이트를 c6로 두기',
        },
        e7: {
          say: 'e6를 두세요. 견실하고 킹 쪽 비숍의 길을 엽니다.',
          instruction: 'e6 두기',
        },
        e8: {
          say: '백의 비숍이 c4로 옵니다. 퀸 c7: 앞으로 캐슬링할 킹 앞의 h2로 곧장 이어지는 대각선에 섭니다.',
          instruction: '퀸을 c7로 두기',
          hint: '퀸이 c7로, c7-h2 대각선에 나옵니다.',
        },
        e9: {
          say: '백이 캐슬링합니다. 킹 쪽 나이트를 전개하세요.',
          instruction: '나이트를 f6로 두기',
        },
        e10: {
          say: '백은 퀸 e2. 이제 미끼: 나이트를 g4로. 퀸이 가고 싶은 h2 칸을 지켜 줍니다.',
          instruction: '나이트를 g4로 두기',
          hint: 'f6의 나이트가 g4로 뜁니다. 도착해서 어느 칸을 지키는지 보세요.',
        },
        e11: {
          say: '백이 쫓으려고 h3를 둡니다. 이것이 실수입니다. 폰이 h2를 떠났고, 퀸은 거기 내려앉기만 하면 됩니다. 다만 템포를 벌어야 합니다.',
        },
        e12: {
          say: '나이트 d4. 물러나지 않고 상대 퀸을 공격해, 꼭 필요한 템포를 법니다.',
          instruction: '나이트를 c6에서 d4로 두기',
          hint: 'c6의 나이트가 d4로 뛰어 e2의 퀸을 공격합니다.',
        },
        e13: {
          say: '백이 나이트를 잡습니다. 퀸 h2: g4의 나이트가 지키니 킹은 잡을 수 없습니다. 메이트.',
          instruction: '퀸을 h2로 두기',
        },
        e14: {
          say: '한 기물이 다른 기물이 내려앉는 칸을 지켜 주면 기물 둘로 충분합니다. 체스에서 가장 이득이 큰 모양이고, 어디서나 보게 될 것입니다.',
        },
        e15: {
          say: '백으로 둡니다. 상대 나이트가 방금 g4에 왔고 퀸이 h2를 노립니다. h3는 바로 집니다.',
        },
        e16: {
          say: 'g3를 두세요. 폰이 c7-h2 대각선에 들어서서, 퀸에게는 길이 없고 함정은 사라집니다.',
          instruction: 'g3 두기',
          hint: '나이트를 쫓지 마세요. 퀸의 대각선을 끊으세요.',
        },
        e17: {
          say: '위협은 사라졌고 갬빗을 이어 갈 수 있습니다. 일반적인 답을 기억하세요. 퀸과 기물의 합동 공격에는 기물을 쫓기보다 길을 막는 편이 낫습니다.',
        },
      },
      'piege-francaise-avance': {
        title: '프렌치 어드밴스 함정',
        summary:
          'd4의 폰을 세 번 공격합니다. 비숍을 d3로 전개하면 사슬이 무너지고 폰 하나를 법니다.',
        opening: '프렌치 디펜스, 어드밴스 변화',
        risk: '없음',
        theme: '과부하된 수비수',
        caution:
          '이 함정은 기물이 아니라 폰을 법니다. 대신 끊임없이 나오고, 지는 수 Bd3는 아주 자연스럽습니다.',
        e1: {
          say: '프렌치 어드밴스. 백이 중앙을 잠그고, 대국 전체가 폰 하나, d4의 폰을 둘러싸고 돌아갑니다.',
        },
        e2: {
          say: '프렌치는 e6로 시작합니다.',
          instruction: 'e6 두기',
        },
        e3: {
          say: '그리고 d5, 중앙에 도전합니다.',
          instruction: 'd5 두기',
        },
        e4: {
          say: '백이 e5로 밀어 중앙을 닫습니다. e5의 폰은 d4가 지킵니다. d4야말로 이 변화 전체의 진짜 표적입니다.',
        },
        e5: {
          say: '밑동을 공격하세요. c5.',
          instruction: 'c5 두기',
        },
        e6: {
          say: '백이 c3로 지킵니다. 공격 기물을 더하세요. 나이트 c6.',
          instruction: '나이트를 c6로 두기',
        },
        e7: {
          say: '그리고 세 번째: 퀸 b6. d4의 폰은 세 번 공격받고 두 번 지켜집니다.',
          instruction: '퀸을 b6로 두기',
          hint: '퀸이 b6로, d4와 f2를 겨누는 대각선에 나옵니다.',
        },
        e8: {
          say: '이것이 실수입니다. 비숍 d3. 전개처럼 보이지만 d4를 지키던 퀸의 길을 막고, 나이트는 아직 b1에 있습니다.',
        },
        e9: {
          say: 'd4에서 잡기.',
          instruction: 'c 폰으로 d4에서 잡기',
        },
        e10: {
          say: '백이 c 폰으로 되잡습니다. 나이트로 다시 잡으세요.',
          instruction: '나이트로 d4에서 잡기',
          hint: 'c6의 나이트가 d4에서 잡습니다. 바로 되잡히더라도요.',
        },
        e11: {
          say: '그리고 퀸으로 되잡습니다. d4에 서면서 d3의 비숍도 공격합니다.',
          instruction: '퀸으로 d4에서 되잡기',
        },
        e12: {
          say: '깨끗한 폰 하나 이득이고, 상대 비숍은 아직 움직여야 합니다. 원리: 폰의 공격 기물과 수비수를 세고, 셈이 기우는 순간 치세요.',
        },
        e13: {
          say: '백으로 둡니다. d4의 폰이 세 번 공격받습니다. Bd3는 폰을 잃습니다. 셈을 지키는 수를 찾으세요.',
        },
        e14: {
          say: '비숍 e2. 소박하지만 d3 쪽 길을 막지 않고 d4의 수비수를 하나도 빼지 않습니다.',
          instruction: '비숍을 e2로 두기',
          hint: 'f1의 비숍이 나옵니다. 하지만 가장 활발해 보이는 칸으로는 아닙니다.',
        },
        e15: {
          say: '셈이 맞고 포지션은 둘 만합니다. 기억하세요. 닫힌 구조에서는 가장 활발한 칸이 늘 옳은 것은 아닙니다. 수비수의 수가 결정합니다.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: '퀸스 갬빗 억셉티드 함정',
        summary: '흑이 c4의 폰을 잡고 b5로 지키려 합니다. 두 수 뒤에 룩을 잡습니다.',
        opening: '퀸스 갬빗 억셉티드',
        risk: '폰 하나',
        theme: '열린 긴 대각선',
        caution:
          '함정은 흑이 b5를 두고 그다음 c 폰으로 b5에서 되잡을 때만 통합니다. 제대로 두는 상대는 폰을 돌려주고 아무 일도 없습니다.',
        e1: {
          say: '퀸스 갬빗: c4의 폰을 내줍니다. 잡는 것은 전혀 문제없습니다. 지키려는 것이 문제입니다.',
        },
        e2: {
          say: 'd4로 시작합니다.',
          instruction: 'd4 두기',
        },
        e3: {
          say: '그리고 c4, 갬빗. 흑이 잡습니다.',
          instruction: 'c4 두기',
        },
        e4: {
          say: '조용히 e3를 두세요. 비숍으로 폰을 되찾을 준비를 하고, 상대가 지키려 하는지 기다립니다.',
          instruction: 'e3 두기',
          hint: 'f1 비숍의 대각선을 여는 소박한 폰 수입니다.',
        },
        e5: {
          say: '그리고 b5입니다. 흑은 어떻게든 폰을 지키려 합니다. 그 결과를 보세요. b7 칸이 비었고, 긴 대각선이 a8의 룩으로 이어집니다.',
        },
        e6: {
          say: 'a4. 사슬을 밑동에서 공격합니다.',
          instruction: 'a4 두기',
        },
        e7: {
          say: '흑이 c6로 지킵니다. b5에서 잡으세요.',
          instruction: 'a 폰으로 b5에서 잡기',
        },
        e8: {
          say: '흑이 c 폰으로 되잡습니다. 이것이 결정적인 실수입니다. 이제 c6 칸도 비어 f3-a8 대각선이 완전히 열렸습니다.',
        },
        e9: {
          say: '퀸 f3. 보드를 가로질러 a8의 룩을 바라봅니다.',
          instruction: '퀸을 f3로 두기',
          hint: '퀸이 f3로, e4, d5, c6, b7을 지나는 대각선에 나옵니다.',
        },
        e10: {
          say: '흑이 c6의 나이트로 막지만 아무도 지켜 주지 않습니다. 체크하면서 잡으세요.',
          instruction: '퀸으로 c6에서 잡기',
        },
        e11: {
          say: '흑이 d7의 비숍으로 막습니다. 룩을 잡으세요.',
          instruction: '퀸으로 a8에서 잡기',
        },
        e12: {
          say: '폰 하나로 룩을. 교훈은 모든 갬빗에 통합니다. 문제는 잡은 폰이 아니라, 그것을 지키려고 지어내는 폰 수들입니다.',
        },
        e13: {
          say: '흑으로 두고 c4의 폰을 가졌는데 백이 a4를 둡니다. c6로 지키면 대각선이 열립니다. 훨씬 좋은 수가 있습니다.',
        },
        e14: {
          say: 'e6를 두세요. 폰을 놓아주고 전개합니다. 퀸스 갬빗 억셉티드는 늘 이렇게 두어 왔습니다.',
          instruction: 'e6 두기',
          hint: '폰 지키기를 그만두세요. 킹 쪽 비숍의 길을 여세요.',
        },
        e15: {
          say: '상대는 폰을 되찾고, 내 포지션은 튼튼하고, a8의 룩도 그대로 있습니다. 알맞은 때에 돌려준 폰이 잘못된 때에 지킨 폰보다 낫습니다.',
        },
      },
      'piege-ecossaise': {
        title: '스카치 함정',
        summary:
          '백이 c6에서 너무 일찍 교환합니다. 퀸이 f2와 나이트를 동시에 공격하고, 폰 하나를 앞선 채 상대 킹은 중앙에 묶입니다.',
        opening: '스카치 게임',
        risk: '없음',
        theme: '퀸의 이중 공격',
        caution:
          '이 함정은 기물이 아니라 폰 하나와 상대의 캐슬링 권리를 얻습니다. 백에게는 여기 보인 것보다 나은 수비가 있습니다. 이득은 작지만 진짜입니다.',
        e1: {
          say: '스카치는 아주 일찍 중앙을 엽니다. 양쪽 모두에게 기회가 생기고, 약한 칸이 하나 남습니다. f2입니다.',
        },
        e2: {
          say: '중앙에서 답하세요.',
          instruction: 'e5 두기',
        },
        e3: {
          say: '폰을 지키세요.',
          instruction: '나이트를 c6로 두기',
        },
        e4: {
          say: '백이 d4로 밉니다. 스카치입니다. 잡으세요.',
          instruction: 'e 폰으로 d4에서 잡기',
        },
        e5: {
          say: '백이 나이트로 되잡습니다. 비숍 c5: 상대 진영의 가장 약한 칸 f2를 겨누며 나옵니다.',
          instruction: '비숍을 c5로 두기',
        },
        e6: {
          say: '그리고 이것이 실수입니다. c6에서 교환합니다. 해롭지 않아 보이지만 f2의 수비를 소홀히 하고 나이트를 지키지 않은 채 둡니다.',
        },
        e7: {
          say: '퀸 f6. 한 수로 f2와 c6의 나이트를 공격합니다.',
          instruction: '퀸을 f6로 두기',
          hint: '퀸이 f6로 나옵니다. f 파일과 6랭크를 보세요.',
        },
        e8: {
          say: '백이 d2의 퀸으로 f2를 지킵니다. c6의 나이트는 이제 아무도 지키지 않습니다. 그런데 그것을 잡는 것보다 좋은 수가 있습니다.',
        },
        e9: {
          say: '체크하면서 f2에서 잡으세요. 퀸을 내주는 것이고, 무엇을 돌려받는지 압니다.',
          instruction: '퀸으로 f2에서 잡기, 체크',
          hint: '이 수를 판단하기 전에 앞으로 떨어질 기물을 세어 보세요.',
        },
        e10: {
          say: '백이 되잡습니다. 비숍 f2, 또 체크. 이번에는 상대 퀸을 잡습니다.',
          instruction: '비숍으로 f2에서 잡기',
        },
        e11: {
          say: '킹이 되잡습니다. 이제 c6의 나이트도 되찾습니다.',
          instruction: 'd 폰으로 c6에서 잡기',
        },
        e12: {
          say: '더해 보세요. 폰 하나를 앞섰고, 상대 킹은 중앙에 있고 다시는 캐슬링할 수 없습니다. 적으면서도 많은 것입니다. 이 수준에서는 캐슬링하지 못한 킹이 저절로 지는 일이 많습니다.',
        },
        e13: {
          say: '백으로 둡니다. 나이트는 d4, 흑 비숍은 c5. c6에서 교환하면 폰을 내주게 됩니다. 대신 전개하세요.',
        },
        e14: {
          say: '비숍 e3. d4의 나이트를 지키고, 간접적으로 f2를 받치고, 성가신 비숍의 교환을 제안합니다.',
          instruction: '비숍을 e3로 두기',
          hint: 'd4의 나이트를 받치면서 퀸 쪽 비숍을 전개하세요.',
        },
        e15: {
          say: '흑 퀸이 f6로 오지만 f2는 지켜지고 걸린 것이 없습니다. 기억하세요. “단순하게 만드는” 교환은 템포를 선물하는 일이 많습니다. 무엇을 더는 지키지 않게 되는지 확인하세요.',
        },
      },
    },
    repertoire: {
      title: '오프닝 이해하기',
      description:
        '가장 자주 만나는 여섯 가지 오프닝을 변화가 아니라 아이디어로 설명합니다. 목표: 상대가 책과 다르게 두더라도 8수째에 무엇을 할지 아는 것입니다.',
      italienne: {
        title: '이탈리안 게임',
        summary: '가장 오래되고 가장 자연스럽습니다. 모든 기물이 중앙으로, 돌아가지 않고.',
        e1: {
          say: '이탈리안은 가장 곧은 전개입니다. 중앙의 폰, 나이트, 비숍. 세 수로 세 원칙을 지킵니다.',
        },
        e2: {
          say: '킹 앞의 폰으로 시작하세요.',
          instruction: 'e4 두기',
        },
        e3: {
          say: '나이트 f3. e5의 폰을 공격하고 중앙을 노립니다.',
          instruction: '나이트를 f3로 두기',
        },
        e4: {
          say: '이제 오프닝에 이름을 준 수, 비숍 c4입니다. 킹이 캐슬링하기 전까지 흑 진영의 가장 약한 칸인 f7을 겨눕니다.',
          instruction: '비숍을 c4로 두기',
          hint: 'f1의 비숍이 대각선을 따라 c4까지 나옵니다.',
        },
        e5: {
          say: '이것이 전형적인 포지션입니다. 양쪽 모두 중앙에 폰이 있고 나이트와 비숍이 나와 있습니다. 주오코 피아노, 곧 “조용한 게임”입니다.',
        },
        e6: {
          say: '여기서 백의 생각: 캐슬링하고 c3와 d4로 큰 폰 중앙을 세우기. 흑의 생각: c6와 d5로 거울처럼 똑같이 하기.',
        },
        e7: {
          say: '알아 둘 함정: 빠른 메이트를 바라고 퀸을 h5로 두지 마세요. 흑은 막으면서 전개하고 퀸을 쫓습니다. 내가 세 템포를 잃고 상대가 세 템포를 법니다.',
        },
      },
      espagnole: {
        title: '루이 로페즈',
        summary: '150년 동안 최고 수준에서 가장 많이 둔 오프닝.',
        e1: {
          say: '시작은 이탈리안과 같지만 비숍이 c4가 아니라 b5로 갑니다. 이 작은 차이가 대국 전체를 바꿉니다.',
        },
        e2: {
          say: '비숍을 b5로 두세요. e5의 폰을 지키는 c6의 나이트를 공격합니다.',
          instruction: '비숍을 b5로 두기',
        },
        e3: {
          say: '흑은 거의 언제나 a6로 비숍을 쫓습니다. 모피의 수이고, 질문입니다. 비숍은 잡을까, 물러날까?',
        },
        e4: {
          say: 'c6에서 잡으면 흑은 겹친 폰이 생기지만 비숍 쌍을 얻습니다. 교환 변화이고, 두기 쉽고 단순합니다. a4로 물러나면 긴장이 이어집니다. 이것이 주된 길이고, 모든 세계 챔피언이 두었습니다.',
        },
        e5: {
          say: '루이 로페즈의 깊은 생각: c6에 대한 위협은 당장의 것이 아닙니다. e5의 폰을 바로 잡으면 d4에서 되찾깁니다. 스무 수 동안 흑을 괴롭히는 **장기적인** 압박입니다.',
        },
        e6: {
          say: '무엇보다 이것을 기억하세요. 루이 로페즈에서 백은 천천히 둡니다. c3, d3, Nbd2, Nf1, Ng3. 나이트가 보드를 빙 돌아 공격에 합류합니다. 스페인식 기동이라고 합니다.',
        },
      },
      sicilienne: {
        title: '시실리안 디펜스',
        summary: '1.e4에 대한 가장 전투적인 답. 첫수부터 균형이 깨집니다.',
        e1: {
          say: '1.e4에 시실리안은 c5로 답합니다. 대칭 대국이 되는 e5가 아니라, 바로 불균형을 만드는 c5입니다.',
        },
        e2: {
          say: 'c5를 두세요. 이 한 수가 수천 가지 변화의 문을 열지만, 그 뒤의 생각은 언제나 같습니다.',
          instruction: '폰을 c5로 두기',
        },
        e3: {
          say: '왜 e5가 아니라 c5일까요? c 폰은 흑 비숍의 대각선을 막지 않고 d4를 공격하기 때문입니다. 무엇보다 d4에서 교환한 뒤 흑은 중앙 폰이 둘, 백은 하나가 됩니다.',
        },
        e4: {
          say: 'd4 cxd4 뒤 백은 나이트로 되잡습니다. 구조를 보세요. 흑은 측면 폰을 중앙 폰과 바꿨습니다. 작지만 영구적인 이득입니다.',
        },
        e5: {
          say: '대신 백은 전개가 앞서고 열린 d 파일을 가집니다. 시실리안은 내기입니다. 구조의 이득 대 시간.',
        },
        e6: {
          say: '백은 보통 킹사이드를, 흑은 c 파일을 따라 퀸사이드를 공격합니다. 나란히 달리는 두 경주이고, 그래서 이 대국들은 아주 날카롭습니다.',
        },
        e7: {
          say: '막 시작했다면 이것만 기억하세요. c5, d6, Nf6, Nc6, e6, 그다음 Be7과 캐슬링. 스헤베닝언 배치이고, 무엇이든 버텨 냅니다.',
        },
      },
      francaise: {
        title: '프렌치 디펜스',
        summary: '바위처럼 단단하고, 흠은 단 하나. 그것을 고칠 계획도 있습니다.',
        e1: {
          say: '프렌치는 1.e4에 e6로 답합니다. 소박한 수이지만, 바로 중앙에 맞서는 d5를 준비합니다.',
        },
        e2: {
          say: 'e6를 두세요. 조용한 수이지만 다음 수에 진짜 답을 준비합니다.',
          instruction: '폰을 e6로 두기',
        },
        e3: {
          say: '이제 d5, 프렌치의 진짜 수입니다. 흑이 백의 중앙을 정면으로 공격합니다.',
          instruction: '폰을 d5로 두기',
        },
        e4: {
          say: '구조는 아주 단단합니다. 폰 두 개가 서로를 지킵니다. 하지만 유명한 흠이 있습니다. 밝은 칸 비숍이 e6와 d5의 자기 폰 뒤에 갇힙니다.',
        },
        e5: {
          say: '“프렌치의 나쁜 비숍”이라고 합니다. 흑의 계획은 오로지 그 출구를 찾는 것입니다. b6에 이은 Ba6, 또는 f6를 밀어 대각선 열기.',
        },
        e6: {
          say: '흑의 또 다른 계획은 언제나 같습니다. 백 폰 사슬의 밑동을 c5로 공격하는 것입니다. 프렌치에서 c5는 거의 매번 언젠가는 나옵니다.',
        },
      },
      'gambit-dame': {
        title: '퀸스 갬빗',
        summary: '내주는 듯하지만 사실은 내주지 않는 폰. 1.d4 뒤의 가장 견실한 오프닝입니다.',
        e1: {
          say: '1.d4 d5 뒤 백은 c4를 둡니다. 갬빗이라고 부르지만 느슨한 표현입니다. 폰을 정말로 내주는 것이 아니니까요.',
        },
        e2: {
          say: 'c4를 두어 d5의 폰을 옆에서 공격하세요. 이것이 퀸스 갬빗입니다.',
          instruction: '폰을 c4로 두기',
        },
        e3: {
          say: '흑이 c4에서 잡으면 백은 e3에 이은 Bxc4로 쉽게 폰을 되찾습니다. 그동안 중앙도 차지합니다. 그러니 잡는 것은 폰을 버는 것이 아니라 중앙을 내주는 것입니다.',
        },
        e4: {
          say: '흑에게 던져진 진짜 질문: d5를 어떻게 지킬까? e6라면 거절한 퀸스 갬빗, 단단하지만 비숍을 가둡니다. c6라면 슬라브, 비숍이 자유롭습니다.',
        },
        e5: {
          say: '이 모든 길에서 백의 계획은 같습니다. Nc3, Nf3, 핀하는 Bg5, e3, Bd3, 캐슬링, 그리고 알맞은 때에 e4를 밀어 중앙을 엽니다.',
        },
        e6: {
          say: '1.d4의 일반 원칙을 기억하세요. 1.e4 대국보다 느립니다. 기물을 움직여 더 좋은 자리로 옮기고, 우위를 열 수가 아니라 스무 수에 걸쳐 쌓습니다.',
        },
      },
      'est-indienne': {
        title: '킹스 인디언 디펜스',
        summary: '상대에게 중앙을 내주기… 나중에 더 잘 부수려고.',
        e1: {
          say: '킹스 인디언은 배운 것을 모두 뒤집습니다. 흑은 일부러 백에게 중앙 전체를 내줍니다.',
        },
        e2: {
          say: '먼저 나이트 f6.',
          instruction: '나이트를 f6로 두기',
        },
        e3: {
          say: '그다음 g6, 비숍의 피앙케토 준비입니다.',
          instruction: '폰을 g6로 두기',
        },
        e4: {
          say: '그리고 비숍을 g7로. 긴 대각선을 쓸며 중앙과 백의 퀸사이드를 곧장 겨눕니다.',
          instruction: '비숍을 g7로 두기',
        },
        e5: {
          say: '이것이 핵심입니다. g7의 비숍과 f6의 나이트가 멀리서 백의 중앙을 압박합니다. 흑은 중앙을 차지하지 않고 겨눕니다.',
        },
        e6: {
          say: '흑의 전형적인 계획: 캐슬링하고 d6를 두고, e5로 중앙을 칩니다. 백이 d5로 닫으면 흑은 f5, f4, g5를 밀며 킹을 공격합니다. 체스에서 가장 격렬한 대국들입니다.',
        },
        e7: {
          say: '주의하세요. 까다로운 오프닝입니다. 상대가 쌓아 가는 동안 당황하지 않고 기다려야 합니다. 닫힌 포지션이 편해진 다음에 시작하세요.',
        },
      },
    },
    ouverture: {
      title: '오프닝 잘 두기',
      description:
        '세 가지 원칙만 있으면 어떤 대국이든 처음 열 수를 제대로 둘 수 있습니다. 변화를 하나도 외우지 않고요.',
      'principes-ouverture': {
        title: '세 가지 원칙',
        summary: '중앙, 전개, 킹의 안전. 나머지는 모두 여기서 나옵니다.',
        e1: {
          say: '오프닝의 목표는 딱 세 가지입니다. 중앙을 차지한다. 기물을 꺼낸다. 킹을 안전하게 한다. 처음 열 수가 이 셋에 도움이 된다면 잘 두고 있는 것입니다.',
        },
        e2: {
          say: '첫 번째 원칙: 중앙. 중앙 폰을 두 칸 나아가세요. e4를 두세요.',
          instruction: '폰을 e4로 두기',
          hint: 'e2의 폰이 두 칸 나아갑니다.',
        },
        e3: {
          say: '훌륭합니다. 이 폰은 d5와 f5를 통제하고, 비숍과 퀸의 대각선을 열어 줍니다. 한 수에 세 가지 이득입니다.',
        },
        e4: {
          say: '두 번째 원칙: 전개. 마이너 기물을 중앙 쪽으로 꺼내세요. 나이트를 f3로 두는 것이 가장 자연스럽습니다. 벌써 e5의 폰을 공격합니다.',
          instruction: '나이트를 f3로 두기',
          hint: 'g1의 나이트가 f3로 뜁니다.',
        },
        e5: {
          say: '계속하세요. 비숍을 꺼냅니다. c4에서는 대국 초반 흑 진영의 가장 약한 곳, f7을 겨눕니다.',
          instruction: '비숍을 c4로 두기',
          hint: 'f1의 비숍이 대각선으로 나옵니다.',
        },
        e6: {
          say: '세 번째 원칙: 안전. 킹사이드의 두 기물이 나왔으니 캐슬링할 수 있습니다. 지금 하세요.',
          instruction: '킹사이드 캐슬링하기',
          hint: '킹을 잡아 g1에 놓으세요.',
        },
        e7: {
          say: '네 수 만에 중앙의 폰 하나, 전개된 기물 둘, 안전한 킹을 갖췄습니다. 완벽한 오프닝이고, 외운 것은 아무것도 없습니다.',
        },
      },
      'erreurs-ouverture': {
        title: '네 가지 전형적인 실수',
        summary: '모든 초보자가 하는 일, 그리고 왜 그렇게 비싼 값을 치르는지.',
        e1: {
          say: '첫 번째 실수: 퀸을 너무 일찍 꺼내기. 강하니까 솔깃합니다. 어떻게 되는지 봅시다.',
        },
        e2: {
          say: '백이 퀸을 h5로 둡니다. f7 메이트를 위협하지만, 흑은 쉽게 막고, 기물을 전개하면서 퀸을 쫓아 시간을 법니다.',
        },
        e3: {
          say: '흑이 수비하면서 나이트를 꺼냅니다. 흑은 전개하고 백은 못 합니다. 퀸을 쫓는 수마다 흑이 한 템포를 법니다.',
        },
        e4: {
          say: '두 번째 실수: 오프닝에서 같은 기물을 두 번 움직이기. 매 수 **새로운** 기물을 꺼내야 합니다. 전개할 기물은 여덟 개인데 쓸 수 있는 수는 열 수쯤뿐입니다.',
        },
        e5: {
          say: '세 번째 실수: 가장자리의 쓸데없는 폰 수. a3와 h3는 아무것도 전개하지 않고, 중앙도 차지하지 않으며, 포지션을 조금 약하게 만듭니다. 두 수를 버린 셈입니다.',
        },
        e6: {
          say: '네 번째 실수: 킹을 움직이기. 중앙에 남을 뿐 아니라 캐슬링할 권리를 영영 잃습니다. 대국이 아주 불편해집니다.',
        },
        e7: {
          say: '이것만 기억하세요. 매 수 새로운 기물을 중앙 쪽으로, 그리고 10수 전에 캐슬링. 이것만으로 나쁜 오프닝의 80퍼센트를 피합니다.',
        },
      },
    },
    milieu: {
      title: '미들게임',
      description:
        '기물은 나왔고 킹은 안전합니다… 이제 무엇을 할까요? 아무렇게나 두는 대신 계획을 찾는 법입니다.',
      'colonnes-ouvertes': {
        title: '열린 파일',
        summary: '폰이 없는 파일은 고속 도로입니다. 룩의 것입니다.',
        e1: {
          say: '열린 파일은 백이든 흑이든 폰이 하나도 없는 파일입니다. 여기서는 d 파일이 막 열렸습니다. 상대 진영으로 들어가는 길입니다.',
        },
        e2: {
          say: '거기에 룩을 두세요. 미들게임에서도 엔드게임에서도, 열린 파일의 룩은 자기 폰 뒤에 갇힌 룩보다 훨씬 값집니다.',
          instruction: '룩을 d1로 두기',
          hint: '룩 하나를 퀸 뒤 d1로 데려오세요.',
        },
        e3: {
          say: '원칙은 더 나아갑니다. 같은 열린 파일에 겹친 룩 두 개는 거의 막을 수 없습니다. 그리고 7랭크에 닿은 룩은 그곳의 폰들을 먹어 치웁니다.',
        },
        e4: {
          say: '열린 파일이 없으면 **반열린** 파일을 찾으세요. 내 폰은 없고 상대 폰만 있는 파일입니다. 그 폰은 움직이지 않는 표적이 됩니다.',
        },
      },
      'avant-poste': {
        title: '전초기지',
        summary: '내 나이트를 아무도 쫓아내지 못하는 앞쪽 칸. 모든 기물의 꿈입니다.',
        e1: {
          say: '전초 기지는 상대 진영의 앞쪽 칸으로, 내 폰이 지켜 주고 어떤 상대 폰도 결코 공격할 수 없는 곳입니다.',
        },
        e2: {
          say: '여기서 e5의 나이트가 전초 기지에 있습니다. 흑의 d 폰과 f 폰이 이미 지나갔거나 없어서, 어떤 흑 폰도 쫓아낼 수 없습니다. 대국 내내 거기 있을 것입니다.',
        },
        e3: {
          say: '상대 진영 한가운데 전초 기지에 선 나이트는 룩만큼 값질 때가 많습니다. 이런 칸을 늘 찾으세요. 상대가 폰을 나아가면 바로 생깁니다.',
        },
      },
      'securite-roi': {
        title: '킹의 안전',
        summary: '킹 앞에 움직이지 않은 폰 세 개. 아니면 공격이 옵니다.',
        e1: {
          say: '캐슬링한 킹 앞에 폰 세 개가 그대로 있으면 공격하기가 아주 어렵습니다. 지켜야 할 모양입니다.',
        },
        e2: {
          say: '킹 앞에서 나아간 폰은 모두 영구적인 약점을 만듭니다. 여기서 g6는 f6와 h6 칸을, 무엇보다 긴 대각선을 약하게 했습니다.',
        },
        e3: {
          say: '간단한 규칙: 킹 앞의 폰은 어쩔 수 없을 때나 숨구멍을 만들 때만 나아가세요. 한 번 밀 때마다 문 하나를 여는 것입니다.',
        },
        e4: {
          say: '그 반대도 성립합니다. 킹을 공격할 때는 수비수를 세세요. 공격 기물이 주위의 수비수보다 많으면 공격을 시작하세요. 아니면 먼저 기물을 더 좋은 자리로 옮기세요.',
        },
      },
    },
    finale: {
      title: '엔드게임',
      description:
        '기물은 적고 정확함은 많이 필요합니다. 팽팽한 대국은 여기서 승부가 나는데, 클럽 선수 대부분은 배운 적이 없습니다.',
      'roi-actif': {
        title: '킹도 싸우는 기물이 된다',
        summary: '대국 내내 숨어 있던 킹. 엔드게임에서는 앞장섭니다.',
        e1: {
          say: '보드에 퀸이 있는 동안 킹은 숨습니다. 퀸이 사라지는 순간 모든 것이 바뀝니다. 킹은 나이트만큼 강한 공격 기물이 됩니다.',
        },
        e2: {
          say: '엔드게임의 첫 반사 신경은 언제나 같습니다. 킹을 중앙으로. 중앙의 킹은 양쪽에 다 닿고, 구석의 킹은 언제나 늦습니다.',
        },
        e3: {
          say: '킹을 중앙으로 걸어가게 하세요.',
          instruction: '킹 전진시키기',
          hint: '킹이 중앙 쪽으로 한 칸 갑니다.',
        },
        e4: {
          say: '엔드게임에서 킹을 활용하는 것을 잊으면 충분히 지킬 수 있는 포지션도 집니다. 1200 Elo부터는 아마 가장 비싼 실수일 것입니다.',
        },
      },
      opposition: {
        title: '오포지션',
        summary: '모든 폰 엔드게임을 결정하는 킹들의 결투.',
        e1: {
          say: '한 칸을 사이에 두고 마주 본 두 킹: 이것이 오포지션입니다. 역설은 이렇습니다. **반드시 둬야 하는** 쪽이 오포지션을 잃습니다. 자리를 내줄 수밖에 없으니까요.',
        },
        e2: {
          say: '여기는 백 차례이므로 오포지션은 흑에게 있습니다. 백 킹은 비켜야 하고 흑 킹이 나아갑니다.',
        },
        e3: {
          say: '그래서 결정적입니다. 킹과 폰 대 킹에서, 수비하는 킹이 폰 앞에서 오포지션을 지키면 무승부입니다. 잃으면 폰이 지나갑니다.',
        },
        e4: {
          say: '이기는 기술: 폰보다 **킹**을 먼저 나아가세요. 킹이 길을 열고 폰이 따라갑니다. 폰을 먼저 미는 것이 승리를 무승부로 바꾸는 전형적인 실수입니다.',
        },
        e5: {
          say: '공식을 기억하세요. 폰 엔드게임에서는 킹이 먼저입니다. 언제나.',
        },
      },
      'regle-du-carre': {
        title: '정사각형 규칙',
        summary: '한 번만 봐도 킹이 폰을 따라잡는지 알 수 있습니다.',
        e1: {
          say: 'a2의 내 폰이 퀸이 되려 합니다. h4의 흑 킹은 멀리 있습니다. 따라잡을까요? 세지 않고 단번에 답하는 요령이 있습니다.',
        },
        e2: {
          say: '폰에서 승진 칸까지를 한 변으로 하는 정사각형을 그리세요. 여기서는 a2에서 a8까지 여섯 칸입니다. 그러니 정사각형은 여섯 칸씩, a2에서 f8까지입니다.',
        },
        e3: {
          say: '규칙: 상대 킹이 이 정사각형 **안에** 있거나 들어올 수 있으면 폰을 따라잡습니다. 밖에 있고 내 차례이면 폰이 지나갑니다.',
        },
        e4: {
          say: '여기서 흑 킹은 h4, 정사각형 밖에 있습니다. 폰을 밀면 절대 따라잡지 못합니다. 계산이 필요 없는 기하 규칙입니다.',
        },
        e5: {
          say: '주의하세요. 정사각형은 폰을 밀 때마다 줄어들지만, 2랭크에서 출발하는 폰은 두 칸 나아갈 수 있습니다. 그럴 때는 3랭크부터 셉니다.',
        },
      },
      'pion-passe': {
        title: '통과한 폰',
        summary: '어떤 상대 폰도 더는 막을 수 없습니다. 엔드게임에서는 금값입니다.',
        e1: {
          say: '통과한 폰은 자기 파일에서도 옆 파일에서도 막을 상대 폰이 없는 폰입니다. 이제 달리기만 하면 됩니다.',
        },
        e2: {
          say: '엔드게임에서 통과한 폰은 상대가 기물 하나를 감시에 묶어 두게 만듭니다. 끝내 승진하지 못해도 엄청난 이점입니다.',
        },
        e3: {
          say: '더 좋은 것은 다른 폰이 받쳐 주는 **보호받는** 통과한 폰입니다. 상대는 잡을 수도, 킹으로 오래 막아 둘 수도 없습니다.',
        },
        e4: {
          say: '그리고 꼭 기억해야 할 타라시의 규칙: 룩은 통과한 폰 **뒤**에 둡니다. 내 폰 뒤에서는 밀어 주고, 상대 폰 뒤에서는 붙잡아 둡니다.',
        },
      },
      'finales-de-tours': {
        title: '룩 엔드게임',
        summary: '무승부를 지키는 필리도르, 이기는 루세나. 외워 둘 두 포지션입니다.',
        e1: {
          say: '엔드게임의 거의 절반이 룩 엔드게임이고, 두 포지션이 그 핵심을 담고 있습니다. 첫 번째, 필리도르 포지션입니다. 폰 하나가 모자란 흑으로 수비합니다. 킹은 폰 앞에 있습니다. 룩은 내 쪽에서 세 번째 줄, 여기서는 6랭크를 잡고 있어 백 킹이 나아올 수 없습니다.',
        },
        e2: {
          say: '백이 나아갈 방법은 폰을 미는 것뿐이었습니다. 그런데 이제 백 킹 앞에는 숨을 곳이 없습니다. 그것이 신호입니다. 룩은 6랭크를 떠나 맨 뒤로 내려가 뒤에서 체크합니다.',
          instruction: '룩을 맨 뒤로 내리기',
          hint: '룩이 b 파일을 따라 백 킹에게서 되도록 멀리, b1까지 내려갑니다.',
        },
        e3: {
          say: '백 킹이 다가와 a8 메이트를 위협합니다. 당황하지 말고 뒤에서 체크하세요.',
          instruction: 'f 파일에서 체크하기',
          hint: '룩이 1랭크를 따라 b1에서 f1로 미끄러져 백 킹을 체크합니다.',
        },
        e4: {
          say: '그리고 계속합니다. 체크, 체크, 체크. 백 킹은 숨을 곳이 없습니다. 폰이 이제 앞으로 나가 있어 가려 주지 못합니다. 체크를 피해 멀어지면 폰이 떨어집니다. 무승부입니다. 기억하세요. 폰이 6랭크에 닿기 전까지는 룩을 6랭크에, 닿자마자 맨 뒤로.',
        },
        e5: {
          say: '두 번째, 루세나 포지션. 이번에는 백으로 공격합니다. 폰은 승진까지 한 걸음, 킹은 그 앞에 있습니다. 룩은 흑 킹이 f 파일을 넘지 못하게 막습니다. 문제는 킹이 갇혀 있다는 것입니다. 나오면 흑 룩이 체크로 괴롭힙니다.',
        },
        e6: {
          say: '답은 다리 놓기라고 합니다. 킹이 나오기 전에 룩을 4랭크로 올리세요. 나중에 피난처가 됩니다.',
          instruction: '룩을 f4로 올리기',
          hint: '룩이 f 파일에 머문 채 f1에서 f4로 갑니다.',
        },
        e7: {
          say: '이제 킹이 나옵니다.',
          instruction: '킹을 e7로 꺼내기',
          hint: '킹이 폰 옆 e7로 갑니다. 폰은 계속 보호받습니다.',
        },
        e8: {
          say: '체크. 킹은 폰을 절대 놓지 않으면서 지그재그로 자기 룩 쪽으로 내려갑니다.',
          instruction: '킹을 d6로 두기',
          hint: 'd6에서도 킹은 d7의 폰을 지킵니다.',
        },
        e9: {
          say: '또 체크. 지그재그가 이어집니다.',
          instruction: '킹을 e6로 두기',
          hint: 'e6에서도 킹은 d7의 폰을 지킵니다.',
        },
        e10: {
          say: '한 번 더. 한 걸음 남았습니다.',
          instruction: '킹을 d5로 두기',
          hint: '킹이 d5로 갑니다. 바로 뒤 d4 칸은 내 룩이 있는 랭크입니다.',
        },
        e11: {
          say: '그래서 룩이 4랭크에서 기다린 것입니다. 사이에 끼우세요. 그것이 다리입니다. 킹이 지켜 주니 체크를 완전히 멈춥니다.',
          instruction: '룩을 d4에 끼워 막기',
          hint: '룩이 f4에서 d4로 미끄러져 내 킹과 흑 룩 사이에 섭니다.',
        },
        e12: {
          say: '이제 체크는 없고 폰은 승진합니다. 두 동작을 기억하세요. 수비는 필리도르: 룩을 6랭크에 두었다가 폰이 나아가자마자 맨 뒤로. 공격은 루세나: 룩을 4랭크로, 그다음 킹이 나오고, 룩이 다리를 놓습니다.',
        },
      },
    },
    tactique: {
      title: '전술',
      description:
        '기물을 따는 모양들. 1500 아래 선수의 실력을 가장 크게 올려 주는 장입니다. 대부분의 대국은 이 여섯 가지 중 하나로 집니다.',
      'piece-en-prise': {
        title: '무방비 기물',
        summary: '대국을 지는 첫 번째 원인. 2초짜리 습관이면 충분합니다.',
        e1: {
          say: '무방비 기물은 공격받는데 아무도 지켜 주지 않는 기물입니다. 여기서 e5의 흑 폰은 나이트에게 공격받고, 지키는 흑 기물이 없습니다.',
        },
        e2: {
          say: '잡으세요. 공짜입니다.',
          instruction: 'e5의 폰 잡기',
          hint: '나이트가 f3에서 e5로 뜁니다.',
        },
        e3: {
          say: '이것이 길러야 할 반사 신경입니다. **매** 수 두기 전에 두 가지를 물으세요. 하나, 상대는 무엇을 공격하나? 둘, 무엇을 지키지 않고 두었나?',
        },
        e4: {
          say: '그래도 조심하세요. 여기서는 흑이 c6의 나이트로 폰을 지켰습니다. 지금 잡으면 선물이 아니라 그냥 교환입니다. 공격받지만 **보호받는** 기물은 무방비가 아닙니다.',
        },
      },
      fourchette: {
        title: '포크',
        summary: '기물 하나, 표적 둘. 모두 구할 수는 없습니다.',
        e1: {
          say: '포크는 기물 하나가 동시에 둘을 공격하는 것입니다. 모든 부문의 챔피언은 나이트입니다. 뛰어넘는 데다 오는 것이 잘 보이지 않으니까요.',
        },
        e2: {
          say: '보세요. 나이트가 c7에 닿으면 e8의 킹과 a8의 룩을 동시에 공격합니다.',
        },
        e3: {
          say: '차례입니다. 나이트는 지금 b5, c7까지 한 번 뛰면 됩니다. 그 칸에 놓고 흑에게 무슨 일이 생기는지 보세요.',
          instruction: '나이트를 c7로 두기',
          hint: 'b5의 나이트가 c7로 뜁니다. 킹에게 체크, 동시에 룩도 공격합니다.',
        },
        e4: {
          say: '흑 킹은 체크에 응해야 했습니다. 선택의 여지가 없고, 그것이 로열 포크의 힘입니다. 자기를 구하는 동안 룩을 버립니다. 잡으세요.',
          instruction: 'a8의 룩 잡기',
          hint: 'c7의 나이트가 a8의 룩을 잡으러 갑니다.',
        },
        e5: {
          say: '다른 상황도 있습니다. 내가 **당하는** 포크입니다. c6의 흑 나이트는 e5와 d4까지 한 번 뛰면 됩니다. 상대 나이트가 다가올 때마다 내 기물 둘을 동시에 건드릴 수 있는 칸을 찾으세요.',
        },
        e6: {
          say: '가장 이득이 큰 포크는 킹을 치는 것입니다. 상대는 **반드시** 체크에 응해야 하고 다른 기물은 떨어집니다. 이것을 로열 포크라고 합니다.',
        },
      },
      clouage: {
        title: '핀',
        summary: '더 귀한 기물 앞에 묶인 기물은 움직일 수 없습니다.',
        e1: {
          say: '핀. 더 귀한 기물 앞에 묶인 기물입니다. 움직이면 뒤의 기물이 떨어집니다.',
        },
        e2: {
          say: '비숍을 g5로 두세요. f6의 나이트를 겨누고, 바로 그 뒤 d8에 흑 퀸이 있습니다.',
          instruction: '비숍을 g5로 두기',
          hint: 'c1의 비숍이 대각선을 올라갑니다. d2, e3, f4, g5.',
        },
        e3: {
          say: '이것이 핀입니다. f6의 나이트는 퀸을 내주지 않고는 움직일 수 없습니다. 움직이지 않는 표적이 되었습니다. 얼마든지 공격해도 달아나지 못합니다.',
        },
        e4: {
          say: '핀에는 두 종류가 있습니다. 퀸 앞의 나이트 같은 **상대적** 핀: 기물은 움직일 수 있지만 값이 비쌉니다.',
        },
        e5: {
          say: '그리고 **절대적** 핀: 뒤에 킹이 있을 때입니다. 그때는 아예 움직일 수 없습니다. 규칙 위반이니까요. 여기서 c3의 나이트는 b4의 흑 퀸에게 핀되어 있습니다.',
        },
        e6: {
          say: '익혀야 할 반사 신경: 상대 기물이 핀되면 한 번 더 공격하세요. 달아날 수 없으니 결국 떨어집니다.',
        },
      },
      enfilade: {
        title: '스큐어',
        summary: '핀의 반대. 귀한 기물이 앞에 있고 움직여야 합니다.',
        e1: {
          say: '스큐어는 뒤집힌 핀입니다. 귀한 기물이 앞, 덜 귀한 기물이 뒤. 앞의 것을 공격하면 비켜야 하고, 뒤의 것을 잡습니다.',
        },
        e2: {
          say: '여기 흑 킹은 e8, 흑 룩은 d8, 같은 줄에 있습니다. 그 줄에 백 룩이 오면 킹에게 체크하고… 뒤의 룩까지 노립니다.',
        },
        e3: {
          say: '선 위에서도 마찬가지입니다. a1의 백 룩이 d1의 흑 룩을 겨누지만, 뒤에 있는 것은 백 킹입니다. 절대 이렇게 되게 두지 마세요.',
        },
        e4: {
          say: '실전에서는 상대 기물 둘이 한 줄에 놓일 때마다 스큐어를 찾으세요. 같은 랭크, 같은 파일, 같은 대각선. 매 수 이 배열을 확인하는 습관을 들이세요.',
        },
      },
      decouverte: {
        title: '디스커버드 어택',
        summary: '기물 하나가 비켜서며 다른 기물의 길을 엽니다. 한 수에 두 위협.',
        e1: {
          say: '이 배열을 보세요. e1의 백 룩, e5의 나이트, e8의 흑 킹. 셋 다 e 파일에 있습니다.',
        },
        e2: {
          say: '나이트가 룩의 길을 막습니다. 하지만 비키면 룩이 곧바로 체크합니다. 게다가 나이트는 어디든 갈 수 있습니다. 상대가 체크를 처리하는 동안 무언가를 잡으러 갈 수 있습니다.',
        },
        e3: {
          say: '나이트를 c6로 보내세요. 디스커버드 체크를 하면서 새 칸에서도 공격합니다.',
          instruction: '나이트를 c6로 두기',
          hint: '나이트가 어떻게 움직여도 파일이 열립니다. 하나 고르세요.',
        },
        e4: {
          say: '게임에서 가장 이득이 큰 전술입니다. 상대는 한 번에 위협 하나에만 답할 수 있고, 체크가 언제나 먼저이기 때문입니다.',
        },
        e5: {
          say: '그 절정이 더블 체크입니다. 나이트가 체크하고 **게다가** 룩의 길까지 엽니다. 어떤 수비도 통하지 않습니다. 잡기도 가로막기도 안 됩니다. 킹이 움직여야 할 뿐입니다.',
        },
      },
      'elimination-defenseur': {
        title: '수비수 제거',
        summary: '잘 지켜진 기물? 먼저 수비수부터 없애세요.',
        e1: {
          say: 'e5의 폰은 c6의 나이트가 지킵니다. 그러니 그냥 잡을 수 없습니다. 그런데 그 나이트가 사라지면 어떻게 될까요?',
        },
        e2: {
          say: '이것이 핵심입니다. 표적 대신 그 수비수를 공격합니다. 지키던 기물이 사라지면 표적은 저절로 떨어집니다.',
        },
        e3: {
          say: '그래서 루이 로페즈는 비숍을 b5로 두며 시작합니다. e5의 폰을 지키는 c6의 나이트를 공격합니다. 간접적인 위협이고, 오프닝 전체의 틀을 만듭니다.',
        },
        e4: {
          say: '상대 기물이 방해될 때 무턱대고 두드리지 마세요. 대신 물으세요. 누가 지키고 있나? 그리고 그것을 공격하세요.',
        },
      },
      'echecs-prises-menaces': {
        title: '체크, 잡기, 위협',
        summary: '이기는 수를 찾는 세 가지 질문. 매 수 두기 전에 돌려 보세요.',
        e1: {
          say: '이제 모양은 압니다. 어려운 것은 아무도 알려 주지 않는 실전에서 보는 것입니다. 그래서 세 단어 습관이 있습니다. **체크**, **잡기**, **위협**. 가장 강제적인 수부터 이 순서대로.',
        },
        e2: {
          say: '첫 단어: 체크. 바보 같아 보이는 것까지 모두 꼽으세요. 퀸에게는 셋이 있습니다. b3, d5, d8. d8에서는 잡힙니다. b3에서는 얻는 것이 없습니다. 그럼 d5는?',
          instruction: '이득이 되는 체크 하기',
          hint: 'd5의 퀸은 g8의 킹을, 그리고 다른 대각선으로 a8의 룩을 공격합니다.',
        },
        e3: {
          say: '킹은 비켜야 했습니다. 두 번째 단어: 잡기. 공격받는데 지켜지지 않는 것은? 룩입니다. 이제 내 것입니다.',
          instruction: 'a8의 룩 잡기',
          hint: '퀸이 대각선을 따라 d5에서 a8로 올라갑니다.',
        },
        e4: {
          say: '새 포지션. 습관대로 하세요. 체크가 있나요? 없습니다. 잡기는요? 역시 없습니다. 남은 세 번째 단어: 위협. 한 번에 둘을 공격하는 수를 찾으세요. 같은 랭크에 나란히 선 흑 비숍과 나이트를 보세요.',
        },
        e5: {
          say: '평범한 폰이 둘 다 공격할 수 있습니다. 어느 폰이, 어디로?',
          instruction: '폰으로 비숍과 나이트 공격하기',
          hint: 'e4의 폰이 e5로 갑니다. d6와 f6를 공격하고, d4의 폰이 지켜 줍니다.',
        },
        e6: {
          say: '나이트는 달아났습니다. 비숍은 동시에 달아날 수 없었습니다. 이제 내 것입니다.',
          instruction: 'd6의 비숍 잡기',
          hint: 'e5의 폰이 대각선으로 d6에서 잡습니다.',
        },
        e7: {
          say: '이것이 습관입니다. 체크, 잡기, 위협. 먼저 내 것, 그다음 상대 것. 처음에는 느립니다. 몇 주 뒤에는 2초면 되고, 내 포크도 상대의 포크도 놓치지 않게 됩니다.',
        },
      },
      defendre: {
        title: '수비하기',
        summary: '공격받는 기물? 답은 네 가지, 순서대로 해 보세요.',
        e1: {
          say: '상대가 무언가를 위협합니다. 답하는 방법은 네 가지입니다. 공격 기물을 잡기, 길 막기, 달아나기, 반격하기. 이 순서로 해 보세요. 여기서는 c2의 흑 나이트가 킹을 체크하면서 a1의 룩을 공격합니다.',
        },
        e2: {
          say: '첫 질문: 공격 기물을 잡을 수 있나요? 킹이 달아나면 룩이 떨어집니다. 하지만 퀸이 나이트에 닿습니다.',
          instruction: '나이트 잡기',
          hint: 'd1의 퀸은 c2의 나이트 바로 옆에 있습니다.',
        },
        e3: {
          say: '두 번째 답: 막기. 흑 룩이 1랭크를 따라 체크합니다. 잡을 수 없고 킹이 갈 칸도 없습니다. 사이에 기물을 놓아야 합니다.',
          instruction: '비숍을 f1에 끼워 막기',
          hint: 'd3의 비숍이 f1로 물러납니다. 룩이 잡으면 킹이 룩을 잡습니다.',
        },
        e4: {
          say: '세 번째 답: 달아나기. h6의 폰이 g5의 비숍을 공격합니다. 폰은 1점입니다. 비숍을 지켜 봐야 소용없습니다. 교환하면 그래도 2점을 잃습니다. 안전한 곳으로 옮기세요.',
          instruction: '비숍을 안전하게 옮기기',
          hint: '비숍을 h4나 f4 같은 곳으로 물리거나 f6의 나이트와 교환하세요. 하지만 h6는 안 됩니다. g7의 폰이 잡습니다.',
        },
        e5: {
          say: '네 번째이자 가장 멋진 답: 반격. 흑 퀸이 a4의 룩을 공격합니다. 옮겨도 되지만, 먼저 상대보다 더 큰 위협을 찾으세요. 다른 것도 함께 공격하는 체크입니다.',
          instruction: '체크로 반격하기',
          hint: '나이트가 f6로 뜁니다. 킹에게 체크, 그리고 d7의 퀸도 공격합니다.',
        },
        e6: {
          say: '킹은 체크를 처리해야 했습니다. 퀸은 룩을 잡을 틈이 없었습니다. 이제 퀸은 내 것입니다.',
          instruction: 'd7의 퀸 잡기',
          hint: 'f6의 나이트가 d7로 뜁니다.',
        },
        e7: {
          say: '순서를 기억하세요. 잡기, 막기, 달아나기, 반격하기. 무엇보다 위협은 떨어지기 전에 보세요. 앞 레슨의 습관을 상대에게 돌리는 것입니다. 매 수 두기 전에 상대가 무엇을 하려는지 물으세요.',
        },
      },
      sacrifice: {
        title: '희생',
        summary: '더 좋은 것을 얻으려고 기물을 내줍니다. 시간, 열린 길, 벌거벗은 킹.',
        e1: {
          say: '희생은 다른 것을 얻기 위해 일부러 기물을 내주는 것입니다. 길을 열거나, 킹을 드러내거나, 전개에서 세 템포를 법니다.',
        },
        e2: {
          say: 'f7에서의 전형적인 희생: 비숍이 몸을 던져 흑 킹을 은신처에서 끌어냅니다. 3점과 폰 하나의 교환이지만, 킹은 보드 한가운데로 나오게 됩니다.',
        },
        e3: {
          say: '희생이 옳은지 어떻게 알까요? 얻는 것을 점수가 아니라 **수로** 세세요. 상대가 킹을 되돌리는 데 세 수가 필요하면, 내 기물을 데려올 세 수가 있는 것입니다.',
        },
        e4: {
          say: '초보자를 위한 신중함의 규칙: 끝까지 보일 때만 희생하세요. 이유를 댈 수 없는 희생은 희생이 아니라 기물 하나를 잃은 것입니다.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — 배우고, 두고, 느는 체스',
    ogTitle: 'Le Coup Parfait — 드디어 설명된 체스',
    androidApp: 'Android 앱',
    privacy: '개인정보 처리방침',
    deleteAccount: '계정 삭제',
    installDesktop: '컴퓨터에 설치',
    about: '소개',
    admin: '관리',
    friends: '친구',
    analysis: '대국 분석',
    sharedAnalysis: '분석된 대국',
    learn: '배우기',
    debut: '첫 승리',
    debutDesc: '체스가 처음이세요? 기물, 체크메이트, 첫 승리까지 몇 분이면 됩니다.',
    levelTest: '레벨 테스트',
    tier: '내 단계',
    principles: '원칙과 점검표',
    career: '커리어',
    leaderboard: '순위표',
    community: '커뮤니티',
    signIn: '로그인',
    correspondence: '통신 대국',
    credits: '출처 및 라이선스',
    editor: '포지션 편집기',
    train: '훈련',
    study: '연구',
    studies: '연구',
    endgames: '엔드게임',
    glossary: '용어집',
    playFriend: '누군가와 두기',
    playLichess: 'Lichess 플레이어와 두기',
    play: '대국',
    local: '같은 화면',
    computer: '컴퓨터와 대국',
    computerDesc: '첫 수를 두는 사람부터 그랜드마스터까지, 단계별 상대.',
    liveGame: '실시간 대국',
    lesson: '수업 대국',
    watch: '대국 관전',
    watchSomeone: '{pseudo} 님의 대국',
    forgotten: '비밀번호 찾기',
    stakes: '오프닝에서 중요한 것',
    openings: '오프닝',
    more: '그 밖의 모든 것',
    settings: '설정',
    puzzles: '퍼즐',
    rush: 'Puzzle rush',
    duel: '퍼즐 대결',
    reset: '새 비밀번호',
    stats: '통계',
    tournament: '대회',
    tournaments: '토너먼트',
    computerTournament: '컴퓨터와의 토너먼트',
    verify: '주소 확인',
    vision: '보드 시야',
    lessonNotFound: '레슨을 찾을 수 없습니다',
  },

  crash: {
    title: 'Le Coup Parfait을 시작하지 못했습니다',
    blurb: '앱 자체에 문제가 생겼습니다. 다시 시도하면 모두 새로 불러옵니다.',
    retry: '다시 시도',
    reference: '사고 번호:',
  },

  bits: {
    challengeFrom: '{pseudo}님이 대국을 신청했습니다',
    unrecognisedFormat: '인식할 수 없는 형식',
    paste: '붙여넣기',
    asImage: '이미지',
    flip: '뒤집기',
    clear: '비우기',
    remove: '제거',
    toMove: '둘 차례',
    beforeEachMove: '매번 두기 전에',
    except: '예외:',
    syllabus: '과정',
    refresh: '새로 고침',
    chapter: '장',
    undo: '되돌리기',
    options: '옵션',
    seeMyTier: '내 단계 보기',
    whichGames: '표시할 대국',
    watch: '관전',
    back: '뒤로',
    startPosition: '시작 포지션',
    aNameAndPassword: '사용자 이름과 비밀번호',
    freeNoEmail: '무료, 이메일 불필요',
    playArrow: '두기 →',
    nextMove: '다음 수',
    toEnd: '끝',
    capturedPieces: '잡은 기물',
    send: '보내기',
    goDeeper: '더 알아보기',
    service: '서비스',
    load: '불러오기',
    mainNav: '주 메뉴',
    sections: '섹션',
    needsAccount: '계정 필요',
    quickNav: '빠른 메뉴',
    secondaryLinks: '기타 링크',
    erase: '지우기',
    invitation: '초대',
    notification: '알림',
    giveUp: '포기',
    reset: '초기화',
    analyse: '분석',
    goPlay: '두러 가기',
    deadLinkShort: '사용할 수 없는 링크',
    newRecord: '신기록!',
    show: '보기',
    hide: '숨기기',
  },

  rest: {
    boardFixSquares: '체스판에서 고칠 칸: {cases}.',
    doorLearn: '체스를 처음부터 배우기',
    doorAnalyse: '대국 분석',
    doorComputer: '컴퓨터와 대국하기',
    createAccount: '계정 만들기',
    community: '커뮤니티',
    communityIntro:
      '다른 플레이어와 함께하는 것들. 비교하고, 다시 만나고, 대국이 내 스타일에 대해 말해 주는 것을 봅니다.',
    leaderboardBlurb:
      '누가 어떤 실력으로 두는지. 시간 방식마다 순위가 따로 있고 퍼즐은 별도로 셉니다.',
    friendsBlurb:
      '내 주소록. 접속 중인 사람, 도전해 온 사람, 아직 계정이 없는 사람에게 보낼 초대 링크.',
    statsBlurb:
      '대국이 말해 주는 내 스타일. 성적이 가장 낮은 오프닝, 맞는 시간 방식, 잘 안 풀리는 시간대.',
    serverDown: '서버에 연결할 수 없습니다.',
    changeAvatar: '아바타 바꾸기',
    pickAvatar: '아바타 고르기',
    yourAvatar: '내 아바타',
    subscribeFailed: '구독을 저장하지 못했어요.',
    browserRefused: '브라우저가 구독을 거부했어요.',
    settingNotSaved: '설정이 저장되지 않았어요.',
    sendFailed: '보내지 못했습니다.',
    requestFailed: '요청에 실패했어요.',
    replayAnswer: '답변 다시 듣기',
    askPlaceholder: '질문을 입력하세요…',
    askAboutPosition: '이 국면에 대해 질문하기',
    driverChessnutUsb: 'Chessnut 케이블 연결',
    driverChessnutUsbModels: 'Air, Air+, Pro (실험적)',
    driverMillenniumUsb: 'Millennium 케이블 연결',
    driverMillenniumUsbModels: 'ChessLink USB 연결',
    driverPegasusModels: '기물 유무 감지, LED 있음',
    driverDgtModels: 'e-Board, Smart Board, USB-C (LED 없음)',
    noBluetooth: '이 브라우저는 Bluetooth를 지원하지 않아요.',
    noHid: '이 브라우저는 WebHID를 지원하지 않아요.',
    noSerial: '이 브라우저는 Web Serial을 지원하지 않아요.',
    noStreams: '시리얼 포트가 읽기도 쓰기도 지원하지 않습니다.',
    connectFailed: '연결할 수 없어요.',
    gattFailed: 'GATT 연결에 실패했습니다.',
    noCardChosen: '선택한 체스판이 없어요.',
    cardDisconnected: '체스판 연결이 끊겼어요.',
    cardDisconnectedWhy: '체스판 연결이 끊겼어요: {raison}',
    boardMismatch: '체스판이 대국과 달라요. 기물을 제자리에 놓으세요.',
    levelBeginner: '초급',
    levelIntermediate: '중급',
    levelAdvanced: '고급',
    copyPosition: '국면 복사 (Ctrl+Shift+C)',
    positionCopied: '포지션을 복사했습니다',
    copyFailed: '복사할 수 없음',
    clipboardRefused: '브라우저가 클립보드 접근을 허용하지 않았어요.',
    searchPlayer: '플레이어 찾기…',
    searchPlayerAria: '목록에서 플레이어 검색',
    nobodyByThatName: '그 이름을 가진 사람이 없습니다.',
    whiteToMove: '백 차례',
    blackToMove: '흑 차례',
    whiteFlagged: '시간 종료: 백의 시간이 다 됐어요.',
    blackFlagged: '시간 종료: 흑의 시간이 다 됐어요.',
    promotionChoice: '승격할 기물 선택',
    chapterDone: '장 완료',
    wellPlayed: '잘 두었습니다',
    hideOpening: '오프닝 이름 숨기기',
    hideOpeningTitle: '숨기기 (설정에서 다시 켤 수 있음)',
    won: '승리',
    lost: '패배',
    drawn: '무승부',
    noResult: '결과 없음',
    white: '백',
    black: '흑',
    rowStart: '줄의 처음 보기',
    rowNext: '줄의 나머지 보기',
    maiaDown: 'Maia에 연결할 수 없어요.',
    engineCouldntPlay: '엔진이 수를 두지 못했습니다. 다시 시도하거나 페이지를 새로 고치세요.',
    unreadableResponse: '제공업체의 응답을 읽을 수 없습니다.',
    noStream: '제공업체가 스트림을 보내지 않았습니다.',
    evalOverTime: '대국 중 평가의 변화',
    previousMove: '이전 수',
    seeYouSoon: '또 만나요!',
    installApp: '앱 설치',
    theOpponent: '상대',
    theComputer: '컴퓨터',
    justNow: '방금',
    liveServerDown: '대국 서버에 연결할 수 없어요. 그동안 컴퓨터와 두어 보세요.',
    explorer: '탐색기',
    openingExplorer: '오프닝 탐색기',
    computerTournament: '컴퓨터와의 토너먼트',
    today: '오늘,',
    ratingCurveAria: '{categorie} 레이팅: 처음 {depart}, 오늘 {arrivee}, {parties}국 기준.',
    askEngineConfirm: '엔진에게 최선의 수를 물어볼까요?\n\n상대에게 대국 채팅으로 알려집니다.',
  },

  catalog: {
    setMaison: '자체 제작',
    setMaisonHint: '작아도 또렷한 여섯 가지 꽉 찬 모양.',
    setStauntonHint: '1849년부터 이어진 대회 표준.',
    setMeridaHint: '또렷한 윤곽, 작아도 잘 보여요.',
    setAlphaHint: '군더더기 없는 묵직한 실루엣.',
    setChessnutHint: '간결하고 현대적이에요.',
    setFantasy: '판타지',
    setFantasyHint: '조각 같은 입체감, 부드러운 그림자.',
    setCeltic: '켈트',
    setCelticHint: '매듭 무늬와 새긴 선.',
    setSpatial: '우주',
    setSpatialHint: '원근감 있는 미래형 모양.',
    setRhosHint: '평면 색상, 퍼블릭 도메인.',
    setPixelHint: '8비트 체스판에 바치는 오마주.',
    setLetter: '글자',
    setLetterHint: '머리글자만: 가장 읽기 쉬워요.',
    boardAurore: '오로라',
    boardNoyer: '호두나무',
    boardMarbre: '대리석',
    boardArdoise: '점판암',
    boardMousse: '이끼',
    boardPapier: '종이',
    boardNeon: '네온',
    boardSepia: '세피아',
    matIvory: '상아',
    matMarble: '대리석',
    matGlass: '유리',
    colClassic: '상아와 흑단',
    colClassicHint: '진짜 대회용 세트의 색.',
    colPure: '흰색과 검은색',
    colPureHint: '가장 큰 대비, 헷갈릴 일이 없어요.',
    colWood: '단풍나무와 호두나무',
    colWoodHint: '따뜻한 두 가지 나무.',
    colMarble: '대리석',
    colMarbleHint: '차갑고 돌 같은 느낌.',
    colTheme: '테마 따르기',
    colThemeHint: '기물이 체스판의 색을 띠어요.',
    colCustom: '직접 고르기',
    colCustomHint: '두 색을 직접 골라요.',
    careerGate: '커리어에는 계정이 필요해요',
    careerGateWhy: '열두 개의 장과 남아 있는 진행 상황: 탭을 닫을 때 사라진다면 의미가 없겠죠.',
    careerGain1: '별, 등급, 업적이 저장돼요',
    careerGain2: '어떤 기기에서든 멈춘 곳부터 이어서',
    careerGain3: '장마다 실제 실력에 맞춘 상대',
    tourneyGate: '대회에는 계정이 필요해요',
    tourneyGateWhy:
      '아레나는 여러 라운드 동안 상대를 짝지어요. 대국 사이에 회원님을 찾을 수 있어야 해요.',
    tourneyGain1: '아레나를 만들고 다른 플레이어 등록하기',
    tourneyGain2: '라운드마다 이어지는 순위',
    tourneyGain3: '순위표가 있는 컴퓨터 상대 1인 대회',
    friendsGate: '친구 목록에는 계정이 필요해요',
    friendsGateWhy: '친구는 사용자 이름으로 서로를 찾아요. 그래서 이름이 필요해요.',
    friendsGain1: '링크 없이 클릭 한 번으로 도전',
    friendsGain2: '누가 접속 중인지, 누가 내 수를 기다리는지 보기',
    friendsGain3: '내 이름으로 된 초대 링크',
    corrGate: '통신 대국에는 계정이 필요해요',
    corrGateWhy:
      '며칠씩 이어지는 대국은 돌아올 때마다 알아봐야 해요. 아니면 탭을 처음 닫을 때 사라져요.',
    corrGain1: '내 속도로 여러 대국을 동시에',
    corrGain2: '어디가 내 차례인지 알려 주는 숫자',
    corrGain3: '수와 수 사이에 아무것도 열어 둘 필요 없음',
    statsGate: '통계에는 계정이 필요해요',
    statsGateWhy: '저장된 대국으로 계산해요. 계정이 없으면 어떤 대국도 주인이 없어요.',
    statsGain1: '대국마다 정확도와 예상 레이팅',
    statsGain2: '가장 많이 둔 오프닝과 그 성적',
    statsGain3: '점수를 가장 많이 잃는 대국 단계',
    studiesGate: '연구에는 계정이 필요해요',
    studiesGateWhy: '연구는 내 것이고 다음에도 남아 있어요. 누구 것인지 알아야 해요.',
    studiesGain1: '해설을 단 포지션을 저장하고 이어서',
    studiesGain2: '변화수를 해설과 함께 저장',
    dailyGate: '오늘의 도전에는 계정이 필요해요',
    dailyGateWhy: '모두에게 같은 포지션, 하루 한 번: 연속 기록은 시간을 두고 세는 거예요.',
    dailyGain1: '연속 일수와 최고 기록',
    dailyGain2: '그날의 목표와 점수',
    dailyGain3: '일반 퍼즐은 계속 자유롭고 무제한이에요',
  },

  announce: {
    fromTeam: '팀의 한마디',
    forYou: '나에게 온 메시지',
    signed: '{auteur} 보냄',
    dismiss: '메시지 닫기',
  },

  admin: {
    title: '관리',
    tabTools: '도구',
    halfMovesGames: '{n}국',
    announceSend: '보내기',
    notFound: '없는 페이지입니다',
    tryAgain: '잠시 후 다시 시도하세요.',
    serverDown: '서버에 연결할 수 없습니다.',
    modeComputer: '컴퓨터와 대국',
    modeTournament: '대회',
    modeCorrespondence: '통신 대국',
    paceRapid: '래피드',
    paceClassical: '클래식',
    puzzles: '퍼즐',
    statusCheckmate: '체크메이트',
    statusResign: '기권',
    statusTimeout: '시간 초과',
    statusStalemate: '스테일메이트',
    filterAll: '전체',
    filterOnline: '온라인',
    actionImpossible: '할 수 없는 작업이에요.',
    search: '찾기',
    online: '온라인',
    gamesCount: '{n}국',
    password: '비밀번호',
    onlineMeasure: '온라인',
    toFix: '고칠 칸',
    recentGames: '최근 대국',
    white: '백',
    black: '흑',
    deleteGame: '이 대국 삭제',
  },

  parts: {
    avatarChess: '체스',
    avatarChessHint: '주제에 맞게, 게임의 기물입니다.',
    avatarAnimals: '동물',
    avatarAnimalsHint: '작게 보여도 가장 알아보기 쉽습니다.',
    avatarCreatures: '상상의 존재',
    avatarCreaturesHint: '상상을 좋아하는 분께.',
    avatarNature: '자연',
    avatarNatureHint: '단순하고 알아보기 쉽고 소박합니다.',
    avatarObjects: '사물',
    avatarObjectsHint: '마스코트 없이 약간의 개성.',
    checkmate: '체크메이트',
    gains: '{n}점 이득',
    gainsOne: '{n}점 이득',
    loses: '{n}점 손해',
    losesOne: '{n}점 손해',
    evenTrade: '동등한 교환',
    safeSquare: '안전한 칸',
    withCheck: ' · 체크',
    defaultVoice: '기본 음성',
    systemDefaultVoice: '시스템 기본 음성',
    neuralDown: '신경망 음성 서버가 응답하지 않습니다.',
    engineSlow: '엔진 시작이 너무 오래 걸립니다.',
    engineStopped: '엔진 멈춤',
    engineNotStarted: '엔진이 시작되지 않음',
    analysisCancelled: '분석 취소됨',
    positionRejected: '잘못된 포지션: 엔진이 분석할 수 없습니다.',
    iaUnreadable: '제공업체의 응답을 읽을 수 없습니다.',
    iaNoStream: '제공업체가 스트림을 보내지 않았습니다.',
    loading3d: '3D 불러오는 중…',
    iaModelUnavailable: '이 모델은 내 키로 쓸 수 없습니다. 목록에서 다른 것을 고르세요.',
    iaKeyRefused: '키가 거부되었습니다. 설정에서 확인하세요.',
    iaOutOfCredit: '이 제공업체의 크레딧을 모두 썼습니다.',
    iaNoSuchModel: '이 제공업체에 없는 모델입니다. 다른 것을 고르세요.',
    iaTooMany: '연속 요청이 너무 많습니다. 몇 초 기다리세요.',
    iaUnreachable:
      '서비스에 연결할 수 없습니다. 내 컴퓨터에서 실행 중이라면 웹 페이지에 응답하도록 허용하세요(Ollama의 OLLAMA_ORIGINS 변수).',
    iaTimeout: '제공업체의 응답이 너무 오래 걸렸습니다.',
    iaPickModel: '먼저 모델을 고르세요.',
    iaEnterKey: '먼저 키를 입력하세요.',
    iaServerError: '제공업체에 문제가 있습니다(오류 {code}). 잠시 후 다시 시도하세요.',
    iaNoProvider: '설정된 제공업체가 없습니다.',
  },

  common: {
    readMore: '더 읽기',
    moveNumber: '{n}번째 수',
    moveNumberLower: '{n}번째 수',
    by: '작성: {nom}',
    assistant: '도우미',
    evaluation: '평가: {valeur}',
    minutes: '{n}분',
    minutesPlusSeconds: '{min}분 + {s}초',
    seconds: '{n}초',
    gamesShort: '{n}국',
    white: '백',
    black: '흑',
    bullet: '불릿',
    blitz: '블리츠',
    rapid: '래피드',
    classical: '클래식',
    correspondence: '통신 대국',
    puzzle: '퍼즐',
    versus: '상대: {nom}',
    loading: '불러오는 중…',
    error: '오류',
    retry: '다시 시도',
    cancel: '취소',
    confirm: '확인',
    close: '닫기',
    save: '저장',
    back: '뒤로',
    next: '다음',
    previous: '이전',
    copy: '복사',
    copied: '복사됨!',
    share: '공유',
    yes: '예',
    no: '아니요',
    of: '/',
    you: '나',
    computer: '컴퓨터',
    guest: '손님',
    anonymous: '익명',
  },
}
