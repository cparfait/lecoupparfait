/**
 * 日本語.
 *
 * Le Japon a sa propre tradition de jeu — le shōgi — et une communauté d'échecs
 * internationaux petite mais très active en ligne. Traduction complète.
 *
 * Le vocabulaire est celui de la fédération japonaise d'échecs : « チェス » et
 * non « 将棋 », « ポーン » pour le pion, « ナイト » pour le cavalier. Les termes
 * du shōgi induiraient en erreur des joueurs qui connaissent les deux jeux.
 */

import type { Traduction } from '../dictionary.ts'

export const ja: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: '見つけよう。毎回。',
    description:
      '自由なチェスのプラットフォーム。音声つきのレッスン、一手ごとに理由まで説明する解析、コンピューターや友だちとの対局。無料・広告なし・アカウント登録は不要です。',
  },

  nav: {
    today: '今日',
    me: '自分',
    everything: 'その他すべて',
    everythingHint: 'やりたいことで並べた、アプリの全機能',
    restOfSection: '「{rubrique}」のその他のページ',
    home: 'ホーム',
    play: '対局',
    career: 'キャリア',
    careerHint: '全12章、最初の一手からはじめての快勝まで',
    puzzles: '戦術問題',
    openings: 'オープニング',
    endgames: 'エンドゲーム',
    analysis: '解析',
    vision: '盤の見え方',
    glossary: '用語集',
    glossaryIntro:
      'やさしい言葉で説明した{n}語。ルール、駒の価値、対局の段階、そしてコーチがあなたの対局で見つけて名前を言えるパターン。うち{illustres}語は盤上で見られ、名前に点が付いています。各語の右のスピーカーが説明を読み上げます。',
    famRegles: 'ルール',
    famPieces: '駒と戦力',
    famPhases: '対局の段階',
    famEvaluation: '評価と指し方',
    famMotifs: '戦術のモチーフ',
    leaderboard: 'ランキング',
    friends: 'フレンド',
    editor: 'エディター',
    studies: 'スタディ',
    settings: '設定',
    signIn: 'ログイン',
    signUp: 'アカウントを作成',
    signOut: 'ログアウト',
    menu: 'メニュー',
    community: 'コミュニティ',
    tools: 'ツール',
    more: 'その他',
    moreHint: 'コミュニティ、ツール、アカウント、設定',
    account: 'アカウント',
    about: 'このサイトについて',
    credits: 'クレジットとライセンス',
    installDesktop: 'パソコンにインストール',
    privacy: 'プライバシー',
    admin: '管理',
    updatesAvailable: '{n} 件の更新があります',
    vsComputer: 'コンピューターと対局',
    vsFriend: '誰かと対局',
    lichess: 'Lichess のプレーヤーと対局',
    localGame: 'この画面で二人で',
    correspondence: '通信対局',
    tournaments: 'トーナメント',
    watch: '対局を観る',
    lessons: 'ガイド付きレッスン',
    palier: 'あなたのレベル',
    principes: '原則とチェックリスト',
    puzzleRush: 'パズルラッシュ',
    dailyChallenge: '今日の挑戦',
    analyseGame: '対局を解析する',
    stats: '統計',
    myProfile: 'マイプロフィール',
    clock: 'チェスクロック',
    eloCalculator: 'レーティング計算機',
    draw: '抽選',
    arbiter: '審判メモ',
    vsComputerHint: '20段階、7つの個性',
    vsFriendHint: 'リンク1本、または1手に数日',
    lichessHint: '本物の相手と、いつでも',
    localGameHint: '二人で、1台の端末で',
    clockHint: '実際の盤で指す対局用の時計',
    eloCalculatorHint: '大会で得られる点、失う点',
    drawHint: '先後、組み合わせ、順番',
    arbiterHint: 'もめやすいルールを1ページに',
    correspondenceHint: 'あなたの手番の対局',
    tournamentsHint: 'アリーナ：好きなときに入り、好きなときに抜ける',
    leaderboardHint: '誰がどのくらいの強さで指しているか',
    friendsHint: 'フレンド一覧と届いた挑戦',
    statsHint: 'あなたの対局が語ること',
    watchHint: '進行中の対局',
    lessonsHint: '{n}レッスン、ゼロからレパートリーまで',
    palierHint: 'いまのレベルで点を落としている原因',
    principesHint: '一手ごとのチェックリストと原則',
    openingsHint: '名前のついたオープニング3810',
    endgamesHint: '分類済みの局面3568',
    visionHint: 'マスをひと目で見分ける',
    glossaryHint: '用語を、ことばで',
    puzzlesHint: 'あなたのレベルの戦術',
    puzzleRushHint: '制限時間内にできるだけ多く',
    puzzleDuel: 'パズル対決',
    puzzleDuelHint: 'フレンドと3分間の勝負',
    dailyChallengeHint: '全員に同じ局面',
    analyseGameHint: '一手ごとに、理由つきで',
    studiesHint: '書き込んだ局面',
    editorHint: '局面をつくる',
    levelTest: 'レベルテスト',
    levelTestHint: '6分で今の実力がわかる',
    firstWin: '初勝利',
    firstWinHint: '指しながら覚える駒とチェックメイト',
    progress: '上達する',
    listen: 'カリキュラムを聴く',
    listenHint: 'レッスンの読み上げ',
    groupLearn: '学ぶ',
    groupTrain: '練習する',
    groupReference: '資料',
  },

  home: {
    statsLevels: '段階の対戦相手（Elo {min}〜{max}）',
    statsTablebase: '駒まで：終盤を完全解析',
    heroTitle: 'チェスを、ようやく説明してくれる場所。',
    heroSubtitle:
      'どの手を指すかだけでなく、**なぜ**かを教えてくれるエンジン。寄りそう声。そしてずっと無料。',
    ctaGuest: '登録なしで',
    features: {
      coachTitle: '話すコーチ',
      coachBody:
        'どの手にも音声の解説がつきます。ピン、フォーク、バックランクメイト——盤の上に現れたその瞬間に、名前を耳で聞けます。',
      analysisTitle: '説明つきの解析',
      analysisBody:
        'Stockfish 19 がサーバー上でフル稼働します。ミスは分類され、最善手が示され、なにより理由がことばで書かれています。',
      levelsTitle: '20段階、7つの性格',
      levelsBody:
        'レーティング320から3200まで。相手には棋風があります。攻める者、締めつける者、なんでも捨てる者。練習相手を選んでください。',
      dataTitle: '数百万の局面',
      dataBody:
        '名前のついたオープニング3810、採点とタグづけをされた戦術問題600万、7駒までの完全なエンドゲーム。すべて権利フリーです。',
      friendsTitle: '友だちと、リンク1本で',
      friendsBody: '対局をつくり、アドレスを送り、指すだけ。ゲストは登録不要、広告なし、制限なし。',
      freeTitle: '100 % 無料、100 % 自由',
      freeBody:
        '有料機能なし、トラッカーなし、データの転売なし。コードは AGPL ライセンス。自分で運用してもかまいません。',
    },
    badge: '100%無料 · オープンソース · 広告なし',
    heroTitleTop: 'チェスが、',
    heroTitleBottom: 'ついにわかる。',
    noSignup: '対局にも学習にも登録は不要です。',
    accountBefore: 'アカウントは —',
    accountLink: '無料で、ユーザー名とパスワードだけ',
    accountAfter: '— 今日のチャレンジ、連続記録、持ち時間別レーティング、対局履歴が加わります。',
    goFurther: 'さらに先へ',
    statsGames: '指された対局',
    statsPuzzles: '利用できる問題',
    statsOpenings: '収録オープニング',
    startTitle: 'どこから始める？',
    discoverTitle: 'チェスは初めて',
    discoverHint: '最初のレッスン · {lecon} · {minutes}分',
    discoverWin: '最初の一局に勝とう',
    resumeTitle: '続きから始める',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: 'もう指せる',
    knowHint: 'レベルテスト · {n} 局面',
    playTitle: 'とにかく指したい',
    playHint: 'コンピューター戦 · {n} レベル · アカウント不要',
    catalogTitle: '何年も上達し続けられる内容',
    dailyNeedsAccount: '無料アカウントが必要です。連続日数を記録します',
  },

  colonne: {
    metaTitle: '今日',
    metaDesc: 'あなたのレベルに合わせた短い練習が八つ。最後にポーンがクイーンになります。',
    avance: '{total}マス中{n}マス',
    debutTitre: '八つのマス。',
    debutPhrase: '最後にポーンがクイーンになります。',
    resteTitre: 'あと{n}マス。',
    resteTitreUne: 'あと1マス。',
    restePhrase: 'そしてポーンがクイーンになります。',
    finiTitre: 'クイーン！',
    finiPhrase: '次のファイルは明日。',
    commencer: '始める',
    continuer: '次へ',
    encore: 'もう1ファイル',
    jouerPartie: '対局する',
    choisir: '自分で選ぶ',
    aide: 'ヒント',
    aideCoup: '手を見せて',
    juste: 'その通り。',
    justeMat: 'チェックメイト。',
    rate: 'その手ではありません。もう少し探しましょう。',
    suite: 'いいですね。では次は？',
    serie: '{n}日連続。',
    serieUne: '連続記録の1日目。',
    visiteurTitre: 'チェスを、1日8マス。',
    visiteurPhrase: '指したことがない？初勝利まであと5分です。',
    visiteurDebuter: '始めよう',
    visiteurReprendre: '続きから始める',
    visiteurSait: 'もう指せる',
    q: {
      mat: 'チェックメイトへの道を見つけよう。',
      matUn: '1手メイト。',
      matDeux: '2手メイト。',
      prise: '何を取れますか？',
      dame: 'ポーンがクイーンになれます。',
      roque: 'キングを安全に。キャスリングしよう。',
      passant: 'アンパッサンでポーンを取ろう。',
      double: '二つを同時に攻撃しよう。',
      clouage: 'ナイトをクイーンの前でピンしよう。',
      decouverte: '一つの駒を動かし、別の駒でチェック。',
      parade: 'チェック！道をふさごう。',
      saut: 'ナイトで飛び越えよう。',
      centre: 'ポーンで中央を取ろう。',
      sortie: 'ビショップを出そう。',
      gagnant: '最善手を見つけよう。',
      erreur: '前に逃した手です。今度は？',
    },
  },

  ecrans: {
    quetes: '今日の問題とクエスト',
    theme: 'テーマ対局',
    apprendre: '学ぶ',
    lecons: 'レッスン',
    programme: 'プログラム',
    principes: '原則',
    lexique: '用語集',
    puzzles: '戦術問題',
    monNiveau: '自分のレベルで',
    defi: '今日の問題',
    rush: 'タイムアタック',
    duel: 'デュエル',
    vision: 'マスを見つける',
    ouvertures: 'オープニング',
    explorer: '探索する',
    reviser: '自分のを復習',
    idees: '考え方',
    finales: 'エンドゲーム',
    carriere: 'キャリア',
    quelquun: '誰かと',
    unAmi: '友だち',
    surLichess: 'Lichessで',
    correspondance: '通信対局',
    memeEcran: 'この画面で',
    tournois: 'トーナメント',
    arenes: 'アリーナ',
    enDirect: 'ライブ対局',
    progres: '自分の成長',
    palier: '自分の段階',
    erreurs: '自分のミス',
    coach: 'マイコーチ',
    chiffres: '自分の数字',
    analyse: '解析',
    unePartie: '対局',
    unePosition: '局面',
    etudes: '私のスタディ',
    amis: 'フレンド',
    mesAmis: '友達',
    classement: 'ランキング',
    pendule: 'チェスクロック',
  },

  moi: {
    chercher: 'アプリ内を検索',
    rien: 'その名前のものはありません。',
    title: '自分',
    metaDesc: 'あなたの日々、レベル、対局、友だち。',
    visiteur: 'あなた',
    jours: '最近の{n}日間',
    joursFaits: '{n}日中{faits}日プレー',
    legende: 'ポーンは指した日、クイーンはファイルを終えた日。',
    compte: 'アカウントを作ると、日々の記録と対局を残せます。',
    creer: 'アカウントを作成',
    parties: '自分の対局',
    erreurs: '復習するミス',
    amis: '友達',
    chiffres: '自分の数字',
    analyser: '対局を解析する',
    reste: 'その他すべて',
    reglages: '設定',
  },

  jouerNu: {
    niveauSur: 'レベル{n} / {total}',
    moinsFort: '弱く',
    plusFort: '強く',
    sansPendule: '時計なし',
    minutes: '{n}分',
    pendule: 'チェスクロック',
    jouer: '対局',
    quelquun: '誰かと指す',
    reprendre: '対局を再開',
    regler: '色やヘルプを選ぶ…',
    autres: 'ほかの遊び方',
  },

  debut: {
    accueilTitre: '最初の一局に勝とう。',
    accueilPhrase: '初めてですか？大丈夫。一緒に始めましょう。',
    commencer: '始めよう',
    saitDeja: 'もう指せる',
    chemin: 'ステップ {n} / {total}',
    etoiles: '集める星: {cases}',
    montre: '見せて',
    bravo: 'お見事！',
    pat: '相手のキングは動けませんが、攻撃されていないので引き分けです。別の手を試しましょう。',
    tourPerdue: '注意、相手のキングにルークを取られます。別の手を試しましょう。',
    pasMat: 'まだです。逃げられます。別の手を試しましょう。',
    finTitre: 'チェックメイト！',
    finPhrase: '初勝利。',
    vraiePartie: '一局通して指す',
    lecons: 'レッスンを見る',
    recommencer: '最初から',
    tour: {
      titre: 'ルーク',
      phrase: 'まっすぐ進みます。星を集めよう！',
    },
    fou: {
      titre: 'ビショップ',
      phrase: '斜めに滑るように進みます。',
    },
    dame: {
      titre: 'クイーン',
      phrase: 'まっすぐも斜めも。いちばん強い駒です。',
    },
    cavalier: {
      titre: 'ナイト',
      phrase: '跳びます。2マス進んで、横に1マス。',
    },
    roi: {
      titre: 'キング',
      phrase: '一度に1マスだけ。守ってあげましょう。',
    },
    pion: {
      titre: 'ポーン',
      phrase: 'まっすぐ進み、斜めに取ります。最後にはクイーンに！',
    },
    mat: {
      titre: 'チェックメイト',
      phrase: '片方のルークがキングの道をふさいでいます。もう片方で攻めよう！',
    },
    victoire: {
      titre: 'あなたの手番',
      phrase: '残りはキングだけ。二つのルークで交互に端へ追い込もう。',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · No. {niveau}',
  },

  credits: {
    title: 'クレジットとライセンス',
    engines: 'エンジンとルール',
    datasets: 'データ',
    assets: '画像と音',
    libraries: 'ライブラリ',
    intro:
      'Le Coup Parfait は、ほかの人たちの自由な仕事なしには存在しませんでした。以下はすべてライセンスに従って利用しています。このページもその一部で、いくつかのライセンスは表示を明確に求めています。',
    licenceTitle: 'Le Coup Parfait のライセンス',
    licenceBefore: 'Le Coup Parfait のライセンスは',
    licenceStrong: 'GNU Affero General Public License v3 以降',
    licenceAfter:
      'です。偶然の選択ではありません。Stockfish は GPL で、それを含む作品は互換性のあるライセンスが必要です。AGPL はオンラインサービスに決定的な条項を加えます。変更版をホストする人は、ソースコードを公開しなければなりません。',
    licenceConcretely:
      'つまり、使うことも、変えることも、友だちのためにホストすることも、再配布することもできます。義務はひとつ、次の人にも同じ自由を残すことです。',
    nonCommercialBefore: '次のライセンスの駒セットは',
    nonCommercialAfter:
      '（非営利）、どんなに美しくても意図的に外しました。その条項があると自由な再配布ができなくなるためです。',
    moreAboutProject: 'プロジェクトの詳細',
    by: '作者：{auteur}',
    librariesCount: 'アプリに含まれる{n}のライブラリ。',
  },

  play: {
    title: '対局',
    vsComputer: 'コンピューターと対局',
    vsComputerBlurb: '25段階。はじめの一手からグランドマスターまで。',
    vsFriend: '誰かと対局',
    vsFriendBlurb: '1手15秒から14日まで。リンク1本、または友だちと。',
    localGame: '同じ画面で',
    localBlurb: '二人、1台の端末。',
    watchGame: '対局を観る',
    watchBlurb: '他の人の対局を一手ずつ、リアルタイムで追えます。',
    correspondence: '通信対局',
    correspondenceShort: '好きなときに一手、数日かけて',
    correspondenceBlurb: '指せるときに1手ずつ、何日もかけて。画面の前で待つ必要はありません。',
    arena: 'アリーナ',
    arenaBlurb: '好きなときに入って抜けられる大会。1局終わるたびに新しい相手と組まれます。',
    lobbyIntro:
      '自分のペースで練習するならコンピューターと、楽しむなら友達と、または一つの画面で二人で。',
    vsComputerDetail: '20 レベル · 7 つの個性 · Elo 100〜3200',
    vsFriendDetail: '一手15秒から14日まで · リンクまたは友達',
    correspondenceDetail: '好きなときに一手 · 一手1〜14日',
    localDetail: '希望すれば一手ごとに盤が回転します',
    arenaDetail: '好きなときに来て、好きなときに抜ける',
    watchDetail: '進行中の対局を一手ずつ観戦',
    opponentsHint: '指し方は本当にそれぞれ違います。手を選ぶとき、好みの手に傾くからです。',
    allPortraits: 'すべての肖像',
    white: '白',
    black: '黒',
    timeControl: '持ち時間',
    start: '対局を始める',
  },

  computer: {
    back: 'モード選択に戻る',
    intro: '{n} レベル、{p} つの個性。自分より少し強い相手を選びましょう。',
    badFen: 'この局面では対局できません。',
    badFenHint:
      'キングが足りないか、すでに一方がチェックされているかもしれません。対局は通常どおり始まります。',
    resume: '進行中の対局があります',
    resumeDetail: '相手 {moteur}、レベル {niveau} · {couleur} · {coups} 手、{depuis}。',
    forget: '破棄する',
    step1: '誰と対戦する？',
    opponentGroup: '対戦相手',
    noneBeaten:
      'まだ勝ったレベルはありません。最初のレベルから始めましょう。相手もあなたと一緒に学びます。',
    bestBeaten: '勝った最高レベル：',
    winsOf: '{parties} 局中 {victoires} 勝。',
    oneWinOf: '{parties} 局中 {victoires} 勝。',
    nextToBeat: '次の目標、レベル {niveau} に挑む',
    playStyle: '指し方のスタイル',
    styleHuman: '人間風（Maia）',
    styleHumanHint: '何百万もの実戦で学習したネットワーク',
    styleEngine: 'エンジン（Stockfish）',
    styleEngineHint: '世界最強を、選んだレベルまで抑えたもの',
    styleHumanNote: 'Maiaは、そのレベルの人が実際にするミスをします。',
    styleEngineNote: 'Stockfishは正確に指し、突然弱い手を指します。',
    styleOutOfRange:
      'Maia は Elo {min}〜{max} の人間の対局から学習しており、その範囲外では指しません。レベル{niveau}では Stockfish が指します。Maia と対局するには、レベル{premier}〜{dernier}を選んでください。',
    step2: '手番の色と持ち時間',
    yourColour: '手番の色',
    colour: '色',
    whiteStarts: '白が先手です。学ぶなら交互に持ちましょう。',
    randomColour: 'ランダム',
    step3: '対局中',
    ratedNeedsAccount: 'アカウントが必要です。レーティングはそこに記録されます。',
    ratedHint:
      '結果がこの持ち時間のレーティングに反映されます。その代わり、待った、ヒント、解説はなしです。',
    commentaryEach: '一手ごとに解説する',
    commentaryRated: 'レーティング戦では使えません。解説が最善手を示すためです。',
    commentaryHint: '指した手の価値、最善の候補とその理由を読み上げます。初心者におすすめです。',
    commentaryOpponent: '相手の手も解説する',
    commentaryOpponentHint: '解説が2倍に。指すより、対局を分析したいときに。',
    summaryRated: 'レーティング戦',
    summaryCoach: 'コーチあり',
    summaryPlain: '解説なし',
    engineLoading: 'エンジンを読み込み中…',
    thinking: '考え中…',
    engineLevel: 'レベル {niveau}',
    backToGame: '対局に戻る',
    continuePlays: '続ける — {adversaire} の番',
    reviewingGame: '対局を見返しています。何も消えません。',
    reviewingMove: '対局を見返しています（{coup} 手目）。何も消えません。',
    shouldHavePlayed:
      '{joue} ではなく {conseille} を指すべきでした。青い矢印は一つ前の局面での手で、今指す手ではありません。',
    enginePreferred:
      'あなたの手は悪くありません。エンジンはわずかに {conseille} を好みました。青い矢印は一つ前の局面での手で、今指す手ではありません。',
    gameOptions: '対局オプション',
    yourMove: 'あなたの手',
    advisedMove: 'おすすめの手（{rang} 番目）',
    evaluation: '評価：{score}。',
    expectedLine: '予想される続き：{coups}。',
    engineTop: 'この深さではエンジンの第一候補です。',
    hintFailed: '今はヒントを計算できません。',
    hintTitle: 'エンジンに最善手を聞く',
    undoTitle: 'あなたの最後の手とコンピューターの応手を取り消します',
    undoAria: '最後の手を取り消す',
    backToChapter: '第 {n} 章に戻る',
    backToTournament: 'トーナメントに戻る',
    otherSession: '別のセッション',
    usedHint:
      'ヒントを使いました。レート、キャリア、今日の課題には入りませんが、失うものもありません。',
    usedTakeback:
      '手を戻しました。レート、キャリア、今日の課題には入りませんが、失うものもありません。',
    ratedAnnounceFailed: 'この対局はレート対象外です',
    ratedAnnounceFailedHint:
      'サーバーが宣言を記録できませんでした。対局を有効にするには、戻って最初からやり直してください。',
    unratedNoOpponent: '相手のレーティングが公表されていません。',
    unratedUnverifiable:
      '時間切れやコンピューターの投了による勝ちは盤上から確認できないため、検証できません。',
    unratedSetupPosition: '初期局面から始まっていません。',
    unratedNotAnnounced: '開始前に登録されていませんでした。設定画面から始め直してください。',
    unratedMismatch: '登録と一致しません。レベル、持ち時間、色のどれかが変わりました。',
    unratedTooFast: '実際に指したにしては速すぎました。',
    unratedTooShort: '10手（片側）に足りません。',
    unratedTooSoon: 'レート戦は1分に1局までです。',
    unratedOpponentMoves: '受け取った手が、サーバーの指した手と違います。対局は履歴に残ります。',
    ratedServerLost: 'サーバーが応答しなくなりました。対局は続きますが、レートには入りません。',
    unratedUnavailable: 'レーティングのサービスが使えませんでした。対局は保存されています。',
    unratedUnknown: 'サーバーが数えませんでした。',
    tcMinutes: '{m}分',
    tcUnlimited: '無制限',
    tcHelp3: '各3分、加算なし。反射神経を鍛えます。',
    tcHelp5: '各5分、加算なし。',
    tcHelp5i3: '持ち時間5分、1手ごとに3秒加算。',
    tcHelp10: '各10分。学ぶのにちょうどよいペースです。',
    tcHelp10i5: '持ち時間10分、1手ごとに5秒加算。',
    tcHelp15i10: '15分、1手ごとに10秒加算。読む時間があります。',
    tcHelp30: '各30分。本格的な長い対局に。',
    tcHelpNone: '時計なし。好きなだけ考えられます。',
    opponentStrength: '≈ {elo} Elo · レベル {n}/{total}',
    ladderLabel: '相手のレベルを 1〜{n} から選ぶ',
    ladderCard: 'レベル {n}、{nom}、約 {elo} Elo',
    ladderLevel: 'レベル {n}',
    ladderBeaten: '勝利済み',
    ladderTier: '「{palier}」の段階。自分のレベルがわからない？',
    ladderTest: 'レベルテストでわかります',
    sessionToggle: 'テーマ練習',
    sessionHint: '最初にテーマを示し、最後にどこで現れたかを振り返ります。',
    sessionRated: 'レート戦では使えません。これは練習です。',
    leaveTitle: '進行中の対局を離れますか？',
    leaveHint: '設定に戻り、別の対局を始められます。',
    leaveAction: '対局を離れる',
    sessionThemes: '「{palier}」段階のテーマ',
    ratedSession: 'テーマ練習中は使えません。これは練習です。',
    summarySession: '「{theme}」の練習',
  },

  live: {
    errors: {
      tooFast: '操作が多すぎます。少しお待ちください。',
      missingSlug: '対局の番号がありません。',
      linkUsed: 'このリンクは終了した対局のものです。新しい対局を作ってください。',
      serverFull: 'サーバーの対局数が上限です。少し待ってお試しください。',
      tooManyRooms: '開いている対局が多すぎます。1局終えてから作ってください。',
      notAPlayer: 'この対局の参加者ではありません。',
      notPlaying: 'この対局は進行中ではありません。',
      notYourTurn: 'あなたの手番ではありません。',
      flagged: '時間切れです。',
      illegal: '反則手です。',
      unknown: 'サーバーが要求を拒否しました。',
    },
    connecting: '対局に接続中…',
    gameLabel: '対局 {slug}',
    serverDown: '対局サーバーに接続できません',
    serverDownHint:
      'リアルタイムのサービスが応答しません。その間、コンピューターと対局できます。ブラウザーだけで動きます。',
    reconnecting:
      '接続が切れました。再接続中です。席は確保されています。負けになるのは相手が待っている場合だけで、持ち時間の半分が過ぎるまではありません。',
    waitingPlayer: '待機中…',
    disconnected: '切断中',
    reviewOver: '前の手を見ています。対局は終わっているので、ゆっくりどうぞ。',
    reviewLive: '前の手を見ています。時計は進み続けています。',
    backToLive: '現在の局面に戻る',
    hintFailed: '今はヒントを計算できません。',
    hintAlreadyTold: '相手にはすでに伝わっています。もう一つヒントをどうぞ。',
    hintWillTell: 'エンジンに最善手を尋ねます。相手に通知されます。',
    hintAria: 'ヒントを求める',
    resignConfirm: '投了しますか？',
    resignAria: '投了する',
    drawOffered: '相手がドローを提案しています。',
    drawOfferedHint: '下で承諾か拒否を選んでください。',
    chat: 'チャット',
    chatDialog: '対局チャット',
    chatClose: 'チャットを閉じる',
    chatEmpty: '相手にあいさつしましょう。',
    messageActions: '{nom}さんを通報またはブロック',
    report: '報告',
    reported: '報告済み',
    block: '{nom}をブロック',
    reportedToast: 'メッセージを報告しました。ありがとうございます。管理者が確認します。',
    reportFailed: '報告を送信できませんでした。もう一度お試しください。',
    blockedToast: '{nom}のメッセージは今後表示されません。',
    blockedLine: '{nom}をブロック中です。メッセージは非表示です。',
    unblock: 'ブロックを解除',
    chatPlaceholder: 'メッセージ…',
    chatAria: 'チャットのメッセージ',
    chatSend: '送信',
    waitingOpponent: '相手を待っています…',
    waitingOpponentHint: 'このページのアドレスを共有してください。相手が来たらすぐに始まります。',
    copyLink: 'リンクをコピー',
    coachPanel: 'コーチ',
    aboutMove: '{coup}について ·',
  },

  appariement: {
    row: '対戦相手を探す',
    rowDetail: '今、同じ持ち時間で相手を探している人と対局。リンクは不要です。',
    rowImpossible: '検索はリアルタイムです。分単位の持ち時間を選んでください。',
    title: '対戦相手を探す',
    intro: '持ち時間を選ぶと、同じ条件で最初に見つかった人と対局します。',
    timeControl: '探す持ち時間',
    categoryNote:
      '{categorie}。両者がログインしていればレート戦、そうでなければフレンドリー戦です。',
    search: '探す',
    back: '戻る',
    searching: '対戦相手を探しています…',
    searchingHint: '持ち時間 {cadence}。待つほど、許容されるレーティング差が広がります。',
    elapsed: '待ち時間：{duree}',
    cancel: 'キャンセル',
    found: '相手が見つかりました：{pseudo}',
    errors: {
      badTimeControl: 'この持ち時間はクイックマッチでは使えません。',
      queueFull: '現在、検索中の人が多すぎます。少し待ってからお試しください。',
      replaced: '検索は別のタブに移りました。',
    },
  },

  lichess: {
    title: 'Lichess で対局',
    intro: 'この盤のまま、本物の相手と。',
    blurb: '無料の Lichess アカウントで、いつでも本物の相手と。',
    detail: '10～30分 · 親善またはレート戦',
    link: 'Lichess アカウントを連携',
    linkHint: 'Lichess は無料で広告もありません。許可を求められるのは一度だけです。',
    signUp: 'アカウントがない？作成する',
    linkedAs: '{pseudo} と連携中',
    unlink: '連携を解除',
    linkErrors: {
      refusee: 'アクセスを拒否したため、連携されていません。',
      echec: '連携できませんでした。もう一度お試しください。',
      expiree: '許可の期限が切れました。もう一度連携してください。',
      appli: '連携するにはアプリを更新してください。',
    },
    ongoing: '進行中の対局',
    stakes: '対局の種類',
    ratedHint: 'Lichess のレーティングに反映されます。',
    noHelp: 'コーチとヒントは使えません。Lichess の規則です。',
    searchErrors: {
      reseau: 'Lichess が応答しません。接続を確認してください。',
      attendre: 'Lichess が休止を求めています。1分後にお試しください。',
      refus: 'Lichess が検索を拒否しました。ほかの対局が進行中かもしれません。',
      personne: '今は相手がいません。もう一度試すか、持ち時間を変えてください。',
    },
    newSearch: '新しく探す',
    notFound: 'この対局はここでは指せません。',
    firstMove: 'あなたの番です。早めに指してください',
    reconnecting: 'Lichess に再接続中…',
    moveFailed: '手が届きませんでした。もう一度指してください。',
    actionFailed: 'Lichess が受け付けませんでした。もう一度お試しください。',
    claimWin: '勝ちを申請',
    abort: '対局を取り消す',
    aborted: '対局を取り消しました。影響はありません。',
  },

  friendGame: {
    title: '誰かと対局',
    spectating: 'この対局を観戦中です。チャットには書けますが、指すことはできません。',
    spectatingWithOthers:
      'この対局を観戦中です（{n} 人）。チャットには書けますが、指すことはできません。',
    introLive: '持ち時間を選び、リンクを送るか連絡先の人に挑戦しましょう。',
    introDays: '{jours} 日に一手。対局が待てるように、二人ともアカウントが必要です。',
    introOneDay: '一日一手。対局が待てるように、二人ともアカウントが必要です。',
    timeControl: '持ち時間',
    timeControlHint: '「3 | 2」は最初に3分、一手ごとに2秒加算という意味です。',
    orOverDays: 'または数日かけて',
    daysShort: '通信',
    dayUnit: '{n}日',
    sendLink: '対局リンクを送る',
    sendLinkDetail: '誰とでも対局できます。相手にアカウントは不要で、クリックするだけです。',
    sendLinkImpossible: '数日かけて指すには、フレンド一覧から相手を選びます。',
    inviteSomeone: 'だれかを招待',
    inviteSomeoneDetail: '招待リンクを送ると、登録後すぐフレンドになります。',
    signInToChallenge: 'ログインしてフレンドに挑戦',
    signInToChallengeDetail:
      'アカウントがなくてもリンクで対局できますが、フレンド一覧は使えません。',
    yourFriends: '友だち',
    nobodyYet: 'まだいません',
    manageBook: '一覧を管理',
    emptyBookBefore: '一覧は空です。招待リンクを送るか、',
    emptyBookLink: 'ユーザー名で探して',
    emptyBookAfter: 'ください（相手が登録済みの場合）。',
    online: 'オンライン',
    offline: 'オフライン',
    challenge: '挑戦',
    yourColour: '手番の色',
    colourRandom: 'ランダム',
    colourWhite: '白',
    colourBlack: '黒',
    colourNote: '相手はもう一方の色になります。対局が開いた後は変えられません。',
    guestName: 'あなたの名前（任意）',
    guestNameHint: '相手に、だれと指すのかを知らせるためだけに使います。',
    ratedLabel: 'レート戦',
    ratedHint: '両方のレーティングが更新されます。二人ともアカウントが必要です。',
    noAccountBefore:
      'アカウントなしで対局中です。対局はできますが、レートは付かず、後から探せません。',
    noAccountLink: 'ログインまたは登録',
    noAccountAfter: '— 名前とパスワードだけです。',
    categoryNote:
      '区分は40手の対局にかかる時間で決まります。3分未満はバレット、8分未満はブリッツ、25分未満はラピッド、それ以上はクラシカル。レーティングは区分ごとに別です。',
    ready: '対局の準備ができました',
    readyHint: 'このリンクを相手に送ってください。開いた時点で始まります。',
    enterGame: '対局に入る',
    rated: 'レートあり',
    casual: 'フレンドリー',
    shareTitle: 'Le Coup Parfait でチェスを一局',
    shareText: '一局指しませんか！',
    inviteTitle: 'Le Coup Parfait で会いましょう',
    inviteText: '一緒にチェスを指しませんか。',
    linkCopied: 'リンクをコピーしました',
    linkCopiedHint: '相手に送ってください。',
    inviteCopied: '招待リンクをコピーしました',
    copyFailed: 'コピーできませんでした',
    copyFailedHint: 'リンクを選択して手でコピーしてください。',
    challengeFailed: '挑戦できませんでした。',
    challengeSent: '{pseudo}さんに挑戦を送りました。',
    challengeSentHint: '返事を待っています。',
    createFailed: '対局を作れませんでした。',
    started: '対局が始まりました。',
    startedHint: '色は抽選で決まりました。',
    serverUnreachable: 'サーバーに接続できません。',
  },

  board3d: {
    noWebgl: 'このブラウザーでは画像処理の高速化が使えません。2Dでもまったく同じ対局ができます。',
    switchTo2d: '2Dに切り替え',
    contextLost: '端末が画像用メモリーを回収しました。対局は続き、何も失われていません。',
    backTo2d: '2Dに戻る',
  },

  vision: {
    mistakes: 'ミス{n}回',
    mistakesOne: 'ミス{n}回',
    intro:
      'マスの名前が出たらクリックします。制限時間は30秒。「f6」を探すのに考えているうちは、その時間が読みから奪われています。',
    foundAndAccuracy: 'マス発見 · 正確さ{taux}%',
    over: 'ラウンド終了。',
    ready: '準備はいいですか？最初のマスがここに表示されます。',
    time: '時間',
    found: '発見',
    record: '記録',
    fromBlack: '黒側から見る',
    fromBlackHint:
      '別の練習で、最も不足しがちなものです。自分の側は暗記していても、反対側はなかなか覚えていません。',
    noPenalty:
      'ミスしても時間は減りません。目的は反射を身につけることで、焦ることではありません。30秒で30マスを目指しましょう。',
  },

  next: {
    dailyWorth:
      '同じレベルの全員に共通の問題で、今日の {total} ポイント中 {xp} ポイントになります。 ',
    careerChapter: 'キャリア · 第 {n} 章',
    someoneWaits: '誰かが待っています',
    yourTurnAgainst: 'あなたの番です（相手：{adversaire}）',
    opponentOnline: '相手はオンラインで、盤の前にいます。',
    opponentOffline: '相手の接続が切れましたが、対局は続いています。',
    playMyMove: '自分の手を指す',
    gamesWaiting: '{n} 局があなたの手を待っています',
    oneGameWaiting: '1 局があなたの手を待っています',
    correspondenceDetail: '通信対局は好きなときに指せます。でも、指しましょう。',
    goThere: '移動する',
    gameInProgress: '進行中の対局',
    gameContinues: '{adversaire} との対局が続いています',
    gameWaitsOpponent: '対局は相手を待っています',
    thinking: '相手は考え中です。席は確保されています。',
    nobodyOpened: 'まだ誰もリンクを開いていません。',
    backToBoard: '盤に戻る',
    gameLeftOpen: '途中の対局',
    computerLeftOpen: 'コンピューターとの対局が途中のままです',
    halfMovesPlayed: '{n} 手まで進んでいます。そのままの状態で待っています。',
    oneHalfMovePlayed: '{n} 手まで進んでいます。そのままの状態で待っています。',
    resume: '再開',
    dailyChallenge: '今日のチャレンジ',
    onePositionOnly: '真夜中まで、ただ一つの局面',
    otherQuestsWait: '下にあと {n} 件のクエストがあります。',
    oneOtherQuestWaits: '下にあと {n} 件のクエストがあります。',
    lastQuest: '今日最後のクエストです。',
    findTheMove: '手を探す',
    aDailyQuest: '今日のクエスト',
    pointsOfDay: '今日の {xp} / {total} ポイント。',
    questsLeft: ' 真夜中まであと {n} 件のクエスト。',
    lastQuestBefore: ' 真夜中までの最後のクエスト。',
    careerResumes: '前回の続きから再開します。',
    nothingUrgent: '急ぎはありません',
    allUpToDate: 'すべて完了',
    allUpToDateDetail: 'チャレンジは解決済み、待っている対局もありません。あとは指す楽しみだけ。',
    playAGame: '対局する',
  },

  local: {
    flipBoard: '盤を回転',
    undoLast: '最後の手を戻す',
    gameOver: '対局終了',
    boardTurning: '指しました。盤が回ります…',
    turnTo: '{couleur}の番',
    toMove: '手番',
    autoFlip: '自動回転',
    autoFlipHint:
      '一手ごとに盤が回り、それぞれが自分の側から見られます。直前の手が見えるよう1秒待ちます。間にスマートフォンを置くときに便利です。',
  },

  today: {
    title: '今日',
    pointsAria: '今日のポイント',
  },

  myGames: {
    yourUsernameOn: '{service}のユーザー名',
    usernameOn: '{service} のユーザー名',
    vsComputer: 'コンピューターと対局',
    local: '1つの画面で2人',
    vsSomeone: '誰かと対局',
    won: '勝ち',
    lost: '負け',
    title: 'あなたの対局',
    hint: 'ここで指した対局です。クリックすると読み込まれ、あとは解析を始めるだけです。',
    collapse: '一覧をたたむ',
    versus: '相手：{nom}',
    someOpponent: '不明',
    level: '・レベル{n}',
    showOthers: 'ほかの{n}局を表示',
  },

  moveReport: {
    analysingProgress: '分析 {n}/{total}',
    centipawnsLost: '{n}センチポーンの損',
    title: '手の質',
    acplTitle: '1手あたりの平均損失（センチポーン）。ポーン1つが100です。',
    hideDetail: '詳細を隠す',
    showDetail: '1手ごとの詳細を表示',
  },

  guided2: {
    foundIt: '正解です。その手でした。',
    startPosition: '初期局面。「次へ」を押して始めてください。',
    otherSide: '反対側から盤を見る',
    seeAnswer: '答えを見る',
    endOfGame: '対局終了',
    skip: 'スキップ',
    next: '次へ',
  },

  next2: {
    title: '次は何をする？',
    andMistakes: ' 重大なミス {n}回。',
    andOneMistake: ' 重大なミス {n}回。',
    noSeriousMistake: ' 重大なミスはないものの、正確さに欠けます。',
    phaseLine: '{phase}：{coups}手で精度 {taux}%、{suite}',
    costliestPhase: '最も損をしたのはこの段階です。',
    whereItRecurs: 'このパターンがまた現れる局面',
    whatProgresses: '今のレベルで上達につながること',
  },

  guided: {
    lostGround: 'ここで形勢が悪くなりました。もっと良い手を見つけましょう。',
    tryFirst: '指すべきだった手を、盤上で直接指してください。',
    trySecond: 'その手ではありません。相手の狙いと、守られていない駒を見てください。',
    tryMore: 'まだ違います（{n}回目）。答えを見たければ、いつでも見られます。',
  },

  career2: {
    pointsSuffix: 'キャリアポイント',
    pointsAria: 'キャリアポイント：{n}',
    pointsBefore: '{rang}まで {n}ポイント',
    rankProgress: 'この階級での進み具合',
    lastRank: '最高の階級です。これより上はありません。',
    oldScale: '以前の基準で記録されたポイントで、上の内訳では再現できません。',
    dayPointsNote:
      '「今日」のカードにある「今日のポイント」は別の数字です。その日のクエストを{total}点満点で数え、午前0時にゼロに戻ります。',
    seeCareerMap: 'キャリアの地図を見る',
    scale:
      'レッスンは{lecon}、キャリアのパズルは{puzzle}、対決の勝ちは{victoire}ポイント。章を終えると{chapitre}、さらに星1つにつき{etoile}ポイント。星は{sansAide}成功すると手に入ります。',
    noHelp: '助けなしで',
    xpLines: {
      lecon: 'レッスン修了',
      leconOne: 'レッスン修了',
      puzzle: 'パズル正解',
      puzzleOne: 'パズル正解',
      victoire: '対決の勝ち',
      victoireOne: '対決の勝ち',
      chapitre: '章を完了',
      chapitreOne: '章を完了',
      etoile: '獲得した星',
      etoileOne: '獲得した星',
    },
    steps: {
      lecon: 'レッスン',
      leconDetail: '盤上で2〜5分',
      puzzles: '練習',
      puzzlesDetail: 'テーマのパズル{n}問',
      puzzlesDetailOne: 'テーマのパズル{n}問',
      duel: '対決',
      duelDetail: '必要な勝ち {n}',
      duelDetailOne: '必要な勝ち {n}',
      bilan: '振り返り',
    },
    nextLesson: 'レッスンを始める',
    nextPuzzles: 'パズルへ進む',
    morePuzzles: 'あと{n}問',
    morePuzzlesOne: 'あと{n}問',
    nextDuel: '相手に挑む',
    moreDuel: 'あと1勝',
    pointsTowards: '{rang}まで {acquis} / {requis} ポイント',
    maxRank: '最高の階級に到達',
    pointsWord: 'ポイント',
    newRank: '新しい階級：{rang}',
    starsOutOf3: '星 {n}/3',
    starsOutOf3One: '星 {n}/3',
  },

  moves: {
    start: '最初',
    previous: '前の手',
    stopPlayback: '再生を止める',
    playThrough: '対局を再生',
    playThroughLong: '対局を一手ずつ再生',
    list: '指し手一覧',
    empty: '指した手がここに表示されます。',
    reviewGroup: '手を振り返る',
    firstMove: '最初の手（Home）',
    previousArrow: '前の手（左矢印）',
    nextArrow: '次の手（右矢印）',
    lastMove: '最後の手（End）',
  },

  gate: {
    stillFree:
      '対局、学習、パズル、対局の分析は、何も作らずに自由に使えます。アカウントは無料です。ユーザー名とパスワードだけで、メールアドレスは任意です。',
    lookAnyway: 'それでも見る',
  },

  appli: {
    title: 'Androidアプリ',
    intro:
      'スマホで Le Coup Parfait を。ホーム画面のアイコンから全画面で開き、ブラウザは要りません。',
    download: 'アプリをダウンロード',
    fileLine: 'バージョン {version} · Android 用 APK ファイル',
    installTitle: 'インストール方法',
    step1:
      'Android のスマホで「アプリをダウンロード」をタップします。この種のファイルは有害な可能性があるとブラウザが警告したら、ダウンロードを承認してください。',
    step2:
      'ダウンロードの通知、または「ファイル」アプリの「ダウンロード」から le-coup-parfait.apk を開きます。',
    step3:
      '初回は、Play ストア以外のアプリを Android がブロックします。「設定」をタップし、この提供元を許可してから戻ってください。',
    step4: '「インストール」をタップします。ナイトがホーム画面に現れます。',
    fromComputer: 'パソコンですか？スマホでこのページを開いてください。',
    iphone:
      'iPhone と iPad にはファイルがありません。Safari の共有ボタンから「ホーム画面に追加」を選んでください。',
    updatesTitle: 'アップデート',
    updatesContent:
      '内容は自動で新しくなります。アプリは現在のサイトをそのまま表示し、新機能も同時に届きます。',
    updatesShell:
      'アプリ本体の変更はまれです。新しい版が出ると案内があり、上書きで入ります。アカウント、対局、設定はそのままです。',
    notificationsTitle: '通知',
    notificationsInApp:
      'ほかのアプリと同じように知らせます。対局の招待、友達申請、通信戦の手、今日のチャレンジ。設定の「通知」タブで有効にしてください。',
    yourApp: 'あなたのアプリ',
    installedVersion: 'バージョン {version}',
    upToDate: '最新です',
    newVersion: 'バージョン {version} の準備ができました。',
    update: '更新',
    auto: '自動アップデート',
    updatesByPlay: 'アップデートは、ほかのアプリと同じく Play ストアから届きます。',
    autoHint:
      '新しい版が出ると、アプリが自分でダウンロードしてインストール画面を開きます。Android は必ず確認を求めます。',
    stepAuthorize:
      '「Le Coup Parfait」によるアプリのインストールを許可して、ここへ戻ってください。アップデートは自動で続きます。',
    stepDownload: 'アップデートをダウンロード中…',
    stepDownloadPercent: 'アップデートをダウンロード中… {pourcentage}%',
    stepInstaller: 'Android の画面でアップデートを承認してください。',
    stepError:
      'アップデートをダウンロードできませんでした。接続を確認して、もう一度お試しください。',
    signInTitle: 'このスマホで通知を受け取る',
    signInBlurb:
      'アプリでログインすると、招待、通信戦の手、今日のチャレンジのお知らせを受け取れます。',
    bannerTitle: 'アプリの新しい版',
    bannerBlurb: 'バージョン {version} は上書きで入ります。アカウントと対局はそのままです。',
  },

  suppressionCompte: {
    title: 'アカウントを削除',
    intro: '元に戻すことはできません。',
    erased:
      '消えるもの：メールアドレス、パスワード、進み具合、解析とスタディ、友達、挑戦、通知、レーティングとその履歴。',
    kept: '残るもの：対局は匿名（joueur-…）で残ります。相手のものでもあるからです。あなたのアカウントを示すものは何も残りません。',
    password: 'パスワード',
    confirmName: '確認のためユーザー名 {pseudo} を入力',
    button: 'アカウントを完全に削除',
    done: 'アカウントを削除しました。さようなら！',
    signedOut: '先にログインしてください。削除にはパスワードの確認が必要です。',
    admin:
      '管理者アカウントはここでは削除できません。名前に権限があり、次に使う人へ渡ってしまうためです。',
    forgot: 'パスワードを忘れましたか？先に再設定して、ここへ戻ってください。',
    link: 'アカウントを削除',
  },

  confidentialite: {
    title: 'プライバシーポリシー',
    intro:
      'Le Coup Parfait があなたについて何を、なぜ、どのくらいの期間保存し、どうすればすべて消せるか。広告も、アクセス解析も、データの転売も、ここには一切ない。',
    updated: '更新日：{date}',
    whoTitle: '管理者',
    who: 'このサイトは、自由ソフトウェア Le Coup Parfait を動かしている一つのサイト。運営は管理者が行い、サーバーとデータベースに入れるのも管理者だけ。',
    contact: 'データについての質問はこちらへ：{contact}',
    contactUnknown: 'データについての質問は、このサイトの管理者へ。',
    withoutAccountTitle: 'アカウントなしの場合',
    withoutAccount:
      'アカウントがなくても、対局、学習、解析ができる。設定と進み具合はブラウザーに残り、サーバーからは見えない。保存される Cookie は言語用の1つだけで、サーバーからのメッセージを正しい言語で出すため（1年間）。',
    accountTitle: 'アカウントがある場合',
    accountPublic:
      'ユーザー名、アバター、レーティング、統計、最近の対局。ランキングのために公開される。',
    accountPassword: 'パスワードのハッシュ。パスワードそのものは保存しない。',
    accountGoogle:
      'Google でログインする場合は、Google アカウントの識別子と、確認済みならメールアドレス。Google 側にも、Le Coup Parfait にログインしたことが伝わる。',
    accountEmail: 'メールアドレス（登録した場合）。使うのはパスワードの再設定だけ。',
    accountProgress:
      '対局、進み具合（レッスン、パズル、キャリア、今日のチャレンジ）、保存した解析とスタディ、コーチが見守るアカウント、友だち、対戦の申し込み。',
    accountSessions:
      'ログイン中のセッション（端末を見分けるためのブラウザー名つき）と、ログインを保つ Cookie（30日間）。',
    notificationsTitle: '通知',
    notifications:
      'オンにすると、毎日のお知らせが正しい時刻に届くよう、端末がタイムゾーンとともに登録される。ブラウザーでは、内容はそのブラウザーだけが読めるよう暗号化され、Google、Mozilla、Apple は中身を読めないまま届ける。Android アプリでは Google の Firebase Cloud Messaging を通り、「対局に招待されています」のような題名と本文を Google が読める。「受け取りをやめる」で登録は消える。',
    outsideTitle: 'サーバーの外に出るもの',
    outsideTablebase: '駒が7つ以下の終盤：局面だけを Lichess の終盤データベースに送る。',
    outsideImport: '対局の取り込み：入力したユーザー名を chess.com か Lichess に送る。',
    outsideLichess:
      'アカウントを連携して Lichess で指す場合：ブラウザーが Lichess と直接通信し、Lichess には対局と IP アドレスが見える。許可は端末に残り、このサーバーには届かない。「連携を解除」で取り消せる。',
    outsideCoach:
      'コーチにアカウントを見守らせる場合：Chess.com か Lichess のユーザー名をここに保存し、止めるまで、サーバーがそこの対局を定期的に読む。',
    outsideAi:
      'AI アシスタントを設定した場合：局面か手順、解析、質問が、選んだ事業者（OpenAI、Anthropic、Google、Mistral、OVHcloud など）に送られる。対局者の名前は含まない。キーが必要なら、このサーバーを通るが、保存も記録もしない。Ollama のようなローカルモデルは、ブラウザーが直接呼び出す。',
    outsideEmail: 'パスワード再設定のメールを、登録したアドレスに送る。',
    outsideVoice:
      'ブラウザーの音声合成は、環境によってはオンラインサービスを使うことがある。サーバー自身の音声はサーバーの外に出ない。',
    outsideNothingElse:
      'ほかにはない。フォントもスクリプトも画像も、ほかのサイトからは読み込まない。',
    chatTitle: '対局中のチャット',
    chat: 'ライブ対局のメッセージは、対局中だけ保存される。通報したメッセージは、管理者が読めるよう書いた人のユーザー名とともに保存され、遅くとも90日後に消える。ブロックした相手の一覧はブラウザーに残る。',
    retentionTitle: '保存期間',
    retention:
      'データはアカウントがある間だけ残る。セッションは30日で切れる。データベースは毎日バックアップされ、それぞれ14日間保存される。消したデータは2週間で完全になくなる。',
    deleteTitle: 'アカウントを削除',
    delete:
      'アカウントは、プロフィールか専用ページから、アプリでもブラウザーでもいつでも削除できる。自分だけのデータはすべて消える。対局は相手のものでもあるため、本人につながるものを残さず、匿名で残る。',
    rightsTitle: 'あなたの権利',
    rights:
      '上の連絡先に書けば、データの写し、訂正、削除を求められる。納得できない場合は、データ保護機関に相談することもできる。',
  },

  horsLigne: {
    title: '接続がありません',
    pageNeedsNetwork: 'このページには接続が必要です。その間に使えるもの：',
    stillWorks: 'オフラインで使えるもの',
    retry: '再試行',
    ratedNeedsNetwork: 'レート戦には接続が必要です。',
    engineTakesOver: '接続がないため、端末内のエンジンでコンピューターが続けます。',
    settingTitle: 'オフライン',
    settingBlurb: 'レッスン、自分のオープニング、コンピューター戦を電車の中でも。',
    ready: '準備完了',
    downloading: 'ダウンロード中… {n}%',
    failed: 'ダウンロードが止まりました。もう一度お試しください。',
    download: 'ダウンロード',
    downloadSize: 'ダウンロード（{mo} MB）',
  },

  installDesktop: {
    title: 'パソコンで使う',
    intro:
      'デスクトップのアイコンから、タブもアドレスバーもない専用ウィンドウで開きます。ダウンロードは不要、同じサイトです。',
    button: 'このパソコンにインストール',
    done: 'インストール完了：Le Coup Parfait がデスクトップにあります。',
    chrome: 'Chrome または Edge：アドレスバー右側のインストールアイコンをクリックします。',
    safari: 'Mac の Safari：「ファイル」メニューから「Dock に追加」を選びます。',
    firefox:
      'Firefox ではサイトをインストールできません。Chrome か Edge でこのページを開いてください。',
  },

  install: {
    alreadyDone: '設定済みです。インストールしたアプリで見ています。',
    ios: 'iPhoneとiPad：共有ボタンから「ホーム画面に追加」。通知も使えるようになります。',
    blurb:
      'ホーム画面のアイコンから全画面で、アドレスバーなし。ストアからのダウンロードも不要です。同じサイトですから。',
    manual: 'ブラウザーのメニューで「インストール」か「ホーム画面に追加」を探してください。',
  },

  leaderboard: {
    unavailable: 'ランキングを表示できません',
    unavailableHint: 'まもなく戻ります。サイトのほかの部分は使えます。',
    empty: 'ランキングにはまだ誰もいません',
    intro: '大手サイトと同じ Glicko-2 レーティングです。載るには最低 {n} 局が必要です。',
    gamesAndWinRate: '{n}局・勝率{taux}%',
    emptyHint:
      'この持ち時間でレート戦を {n} 局指すと、ここに載ります。二人ともアカウントが必要です。',
    conservativeBefore: '順位の基準は',
    conservativeStrong: '控えめなレーティング',
    conservativeAfter:
      ' — 標準偏差の2倍を引いた値です。3局勝ったばかりの人は実力がまだ読めないため、すぐには1位になりません。続けて指すと不確かさが減り、順位が上がります。',
    provisionalNote:
      '疑問符は暫定レーティングの印で、まだ大きく動きます。10局ほどで定まり、実力の離れた相手ばかりだともっとかかります。',
  },

  verify: {
    alreadyDoneText: '{pseudo}さんのアドレスは確認済みです。これ以上の操作は不要です。',
    thanksText:
      'ありがとうございます、{pseudo}さん。アドレスはパスワードを忘れたときの再設定にだけ使います。',
    incompleteLink: 'このリンクは不完全です。',
    serverUnreachable: 'サーバーに接続できません。',
    alreadyDone: 'すでに完了しています',
    confirmed: 'アドレスを確認しました',
    accountWorks: 'アカウントは使えます。あとはアドレスの確認だけです。',
  },

  stakesList: {
    pageIntro:
      '{n}のオープニングを、変化ではなく狙いで説明します。考え方、ポーン構造、それぞれの計画、最初の10手の罠。',
    afterE4: '1.e4 のあと',
    afterE4Sub: 'すぐに中央を取る手と、6つの答え方。',
    afterD4: '1.d4 のあと',
    afterD4Sub: 'よりゆっくり、より閉じた展開。計画は30手続きます。',
    noCentrePawn: '中央にポーンなし',
    noCentrePawnSub: 'イングリッシュとレティ。離れた駒で中央を支配します。',
    title: 'オープニングの狙い',
    intro:
      '暗記する変化はありません。11手目に何を目指すのかわからなければ、10手の定跡は役に立ちません。しかも相手はたいてい4手目で定跡を外れます。残るのは計画です。オープニングごとに3文、そして対局全体に通用します。',
    searchPlaceholder: 'オープニング、ECOコード、罠を検索…',
    searchAria: 'オープニングのページを検索',
    noMatch:
      '「{recherche}」に合うページはありません。エクスプローラーは名前のある3,810のオープニングをすべて収録しています。',
    explorerNote:
      '自分のオープニングがない？ エクスプローラーは3,810を収録し、手順前後でも見分け、レベル別の統計を示します。',
  },

  game: {
    timeLeftOf: '{nom} の残り時間',
    writesToYou: '{nom} からメッセージ',
    unreadMessages: '未読メッセージ {n} 件',
    unreadMessagesOne: '未読メッセージ {n} 件',
    yourTurn: 'あなたの手番',
    opponentTurn: '相手が考えています…',
    thinking: '考え中…',
    check: 'チェック！',
    checkmate: 'チェックメイト',
    stalemate: 'ステイルメイト — 引き分け',
    draw: '引き分け',
    resign: '投了',
    offerDraw: '引き分けを提案',
    drawOffered: '引き分けを提案済み',
    acceptDraw: '引き分けを受ける',
    declineDraw: '断る',
    takeback: '待ったをする',
    takebackRequested: '待ったを要求中',
    rematch: '再戦',
    newGame: '新しい対局',
    flipBoard: '盤を反転',
    analyse: 'この対局を解析',
    moves: '棋譜',
    captured: '取った駒',
    hint: 'ヒント',
    showThreats: '狙いを表示',
    youWon: '勝ちました！',
    youLost: '負けました',
    itsADraw: '引き分け',
    byCheckmate: 'チェックメイトで',
    byResignation: '投了で',
    byTimeout: '時間切れで',
    byStalemate: 'ステイルメイトで',
    byRepetition: '同一局面の反復で',
    byFiftyMoves: '50手ルールで',
    byInsufficientMaterial: '駒数不足',
    ratingChange: 'レーティング',
    over: {
      whiteWins: '白の勝ち',
      blackWins: '黒の勝ち',
      win: '勝利！',
      loss: '敗北',
      draw: '引き分け',
      close: '閉じる',
      against: '相手：{adversaire}',
      moveCount: '{n} 手',
      moveCountOne: '{n} 手',
      share: '共有',
      shareWin: 'チェスで {adversaire} に勝ちました（{coups}）。次はあなたの番！',
      shareLoss: 'チェスで {adversaire} に負けました（{coups}）。あなたならどう？',
      shareDraw: '{adversaire} と引き分けました（{coups}）。あなたならどう？',
      shareLocal: 'チェスの対局が {coups} で終わりました。一局どうですか？',
      shareCopied: '結果をコピーしました',
      shareCopiedHint: '好きな場所に貼り付けてください。',
      shareFailed: 'コピーできませんでした',
      notRated: 'レーティング対象外：',
      timeoutNoMate: '時間切れですが、相手はもうメイトできませんでした',
      continueUntimed: '時計なしで続ける',
      continueUntimedHint: '時間切れの結果は変わりません。続きは統計に入りません。',
      continuedUntimed: '終局後に続けた対局：この結果は統計に入りません。',
      rewindMate: 'メイトの前に戻る',
      rewindMateHint:
        '負けは負けのままです。終わりを指し直し、何ができたか見てみましょう。「戻す」でさらに前へ戻れます。',
      pgnEvent: 'Le Coup Parfait の対局',
      seanceTheme: '今回のテーマ',
      seanceNever:
        'この対局ではテーマが一度も現れませんでした。よくあることです。同じ練習を別の対局でどうぞ。',
      seanceFor: '自分に有利',
      seanceAgainst: '自分に不利',
      seanceMovesBefore: '現れたあなたの手：',
      seanceMovesAfter: '— 棋譜の一覧か解析で確認できます。',
      questTitle: '今日のクエスト',
      questDone: '— 達成',
      questAllDone: '今日のクエストはすべて達成しました。',
      questRemaining: '今日はあと {n} 件です。',
      questRemainingPlural: '今日はあと {n} 件です。',
      questTodo: 'まだです。勝利が必要です。もう一局で達成できます。',
      backToQuests: '今日のクエストに戻る',
      playAgain: 'もう一局指す',
      backToMenu: 'メニューに戻る',
    },
    reasons: {
      checkmate: 'チェックメイト',
      stalemate: 'ステイルメイト：チェックされていないが、指せる手がない',
      resign: '投了',
      timeout: '時間切れ',
      draw: '合意',
      insufficientMaterial: 'メイトに必要な駒が不足',
      threefold: '同一局面3回',
      fiftyMoves: '50手ルール',
      aborted: '対局中止',
      abandoned: '対局放棄',
    },
    view2D: '2D表示',
    view3D: '3D表示',
    switchView: '表示を切り替え',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nまたは PGN 全体、FEN の局面。',
    doneServer: '解析が終わりました（サーバーのエンジン）。',
    doneBrowser: '解析が終わりました（ブラウザのエンジン）。',
    engineServer: 'サーバーの Stockfish',
    engineBrowser: 'ブラウザの Stockfish',
    hideWhy: '隠す',
    why: 'なぜ？',
    winLossPoints: '−{n} 点',
    title: '解析',
    pageTitle: '解説つきの解析',
    tagShort: '一手ずつ、流れを変えた手と最善手を解説します。',
    moveLine: '{n} 手目 · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} 勝率ポイント',
    tagLong:
      '対局を貼り付けると、流れが変わった手が一手ずつわかります。最善手を盤に示し、理由も説明します。',
    noMove: '手を認識できませんでした。',
    noMoveHint: 'PGN、FEN、または手のリストを貼り付けてください。',
    failed: '解析に失敗しました。',
    tryAgainSoon: '少し後でもう一度お試しください。',
    notFound: '解析が見つかりません。',
    notFoundHint: '削除された可能性があります。',
    reopenFailed: 'この解析を開けませんでした。',
    handedOverEmpty: '渡された対局に手がありませんでした。',
    handedOverEmptyHint: 'PGN を手で貼り付けるか、もう一局指してください。',
    clipboardUnavailable: 'クリップボードを使えません。',
    clipboardUnavailableHint: 'テキストを手で貼り付けてください。',
    onlineGames: 'オンラインの対局',
    onlineGamesHint:
      'Chess.comかLichessのユーザー名だけでOK。ここではアカウント不要で、何も保存しません。',
    gameToAnalyse: '解析する対局',
    halfMoves: '{n} 手（半手）',
    pastePlaceholder: 'PGN、指し手一覧、FENを貼り付け',
    whichSide: 'あなたはどちら側？',
    neitherSide: 'どちらでもない',
    sideHint: '解説はこのプレイヤーに向けて書かれます。相手の手でも同じです。',
    depthLabel: '解析の深さ',
    depthHint:
      '深いほど正確ですが遅くなります。クラブ選手のミスなら 18 で十分、良い手どうしを見分けるなら 24。',
    handedOverReady:
      '対局の準備ができました。あなたの色も設定済みです。必要なら深さを変えて、解析を始めてください。',
    sharedServer:
      '共有サーバーのエンジンがすべての局面を調べます。一局で約30秒です。無料で回数制限もありませんが、機械は一台だけです。',
    phasePositionsServer: '局面を評価中（サーバーのエンジン）',
    phasePositionsBrowser: '局面を評価中（ブラウザのエンジン）',
    phaseWriting: '解説を作成中',
    abort: '解析を中止',
    engineNote:
      'まずサーバーの Stockfish を使います。使えないときは、ブラウザで少し浅めに続けます。',
    pgnEvent: 'Le Coup Parfait の解析',
    pgnCopied: 'PGN をコピーしました',
    pgnCopiedHint: 'どこにでも貼り付けられます。注釈も入っています。',
    copyRefused: 'ブラウザがコピーを拒否しました',
    copyRefusedHint: '「PGN」ボタンでファイルを取得できます。',
    imageFailed: '画像を作れませんでした',
    imageFailedHint: 'ブラウザが局面を描けませんでした。',
    imageSaved: '画像を保存しました',
    imageSavedHint: '最後の手に印を付けた局面です。',
    gameResult: '対局の結果',
    backToDashboard: '一覧に戻る：グラフ、別の手、重要な場面',
    stepByStepTitle: '一歩ずつ振り返る：盤、ひと言、ボタン',
    stepByStep: '一手ずつ',
    voiceOn: '音声をオン',
    voiceOff: '音声をオフ',
    copyPgnTitle: '注釈つき PGN をコピーして別の場所で解析',
    downloadPgnTitle: '注釈つきの対局を PGN で保存',
    saveImageTitle: '表示中の局面を PNG 画像で保存',
    analyseAGame: '対局を解析する',
    otherGame: '別の対局',
    recommendedLine: 'おすすめの手順',
    notReplayable: 'この局面ではその手を再現できません。解説すると作り話になってしまいます。',
    whatYouCouldPlay: '指せたはずの手',
    rankTitle: 'エンジンの順位：{total} 手中 {rang} 位',
    moveNotationTitle: 'チェスの記譜法で表した手',
    scoreTitle: 'この手の後の評価（ポーン単位）。プラスは白が有利。',
    engineLineTitle: 'エンジンが予想する手順：{coups}',
    playedTitle: '対局であなたが指した手',
    played: '実戦',
    bestTitle: 'この局面でのエンジンの第一候補。指すべき手です',
    best: '最善',
    summary: '対局のまとめ',
    accuracy: '正確度',
    noTurningPoint: '流れを変えた手はありません。優位が急に入れ替わることはありませんでした。',
    keyMoments: '分かれ目',
    winner: '対局の勝者',
    averageLossOf: '平均損失：{acpl} センチポーン ·',
    performanceOf: 'この対局の内容 ≈ {elo} Elo',
    performanceTitle:
      'この対局の手の質で、あなたのレーティングではありません。大悪手ひとつで良い対局も負けになり、相手が弱いと数字は高く出ます。',
    import: '対局を取り込む',
    importPlaceholder: 'PGN、FEN、または指し手の並びをここに貼りつけてください…',
    analyse: '解析を開始',
    analysing: '解析中…',
    depth: '深さ',
    bestMove: '最善手',
    yourMove: 'あなたの手',
    evaluation: '評価',
    evalBar: '評価バー',
    whyBetter: 'なぜそのほうがよいか',
    engineLines: 'エンジンの読み筋',
    openingPlayed: '指したオープニング',
    estimatedLevel: '推定レベル',
    averageLoss: '平均損失',
    exportPgn: 'PGNで書き出す',
    speak: '読み上げる',
    stopSpeaking: '読み上げを止める',
  },

  ia: {
    title: 'AIアシスタント',
    optional: '任意です。アプリのほかの機能はすべて、これがなくても使えます。',
    blurbBefore:
      '一手ごとの解説は、アプリがオフラインで、キーなしで書いています。自分のアカウントをつなぐと、もう一つできることが増えます。',
    blurbStrong: '対局全体を見直してもらい、自由に質問すること',
    blurbAfter: 'です。「別の手を指していたら？」「なぜそのマスは弱いの？」など。',
    enable: 'アシスタントを有効にする',
    enableHint: '自分のアカウント、またはアカウント不要の無料サービスで使えます。',
    provider: '提供元',
    onYourMachine: '自分のパソコン上',
    keyRequired: 'キーが必要',
    keyOptional: 'キーは任意',
    apiKey: 'APIキー',
    pasteKey: 'ここにキーを貼り付け',
    keyOptionalPlaceholder: 'サービスがキーを求めない場合は空欄のまま',
    keyStorage:
      'このブラウザにだけ保存されます。サーバーには送られず、アカウントとも結び付きません。',
    model: 'モデル',
    refreshList: '一覧を更新',
    pickModel: '— モデルを選択 —',
    savedModel: '{modele}（保存済み）',
    noModelLocal:
      'モデルが見つかりません。サービスを起動し、モデルをダウンロードしてから更新してください。',
    noModelRemote:
      'キーを入力すると一覧が表示されます。提供元のモデル識別子を直接入力することもできます。',
    retiredModel:
      'このモデルは提供が終わった世代のものです。最初の呼び出しで失敗します。新しいものを選んでください。',
    seeModels: '{fournisseur} のモデル一覧を見る ↗',
    answerLength: '回答の長さ',
    lengthShort: 'ごく短く',
    lengthMedium: 'ほどほど',
    lengthLong: '詳しく',
    testConnection: '接続をテスト',
    testOk: '応答あり',
    testKo: '失敗',
    answers: 'アシスタントが応答しています。',
    noAnswer: 'アシスタントが応答しません。',
    remoteKeyBefore: 'キーはこのブラウザに保存され、送信先は次だけです：',
    remoteKeyMiddle: '。ブラウザはこれらのサービスを直接呼び出せないため、リクエストは',
    remoteKeyStrong: 'このサーバーを経由し',
    remoteKeyAfter:
      '、サーバーは何も残さずに中継します。自分で運営していないサーバーでは、運営者を信頼することになります。ローカルのサービスにはこの難点がありません。',
    localKeyBefore: 'このサービスは自分のパソコン上で動きます。ブラウザが直接やり取りし、',
    localKeyStrong: '私たちのサーバーは何も経由しません',
    localKeyAfter:
      '。呼び出しに失敗する場合、たいていはウェブページへの応答を許可する必要があります（',
    localKeyEnd: '変数、Ollama の場合）。',
    keysCleared: 'このブラウザからキーを消去しました。',
    clearKeys: 'このブラウザからすべてのキーを消去',
    otherService: 'ほかのサービス',
    removeProvider: '{nom} を削除',
    customName: '名前',
    customUrl: 'APIのアドレス',
    customUrlHint: 'OpenAI互換のルート。「/chat/completions」は付けません。',
    customAdd: '追加',
    addOpenAiService: 'OpenAI互換サービスを追加',
    badAddress: '無効なアドレスです。',
    badAddressHint: '例：https://api.groq.com/openai/v1',
    defaultCustomName: 'OpenAI互換サービス',
    groupFree: '無料',
    groupAccount: '自分のアカウントで',
    noKeyNeeded: 'キー不要',
    freeKey: '無料キー',
    someModelsFree: '一部無料',
    getKey: '{fournisseur} でキーを作成 ↗',
    mayLog: '無料のリクエストは、この提供元に保存されることがあります。',
    nonCommercial: '無料枠は非商用利用に限られます。',
    keyIsBilled: 'キーなしなら無料です。キーを入力すると利用料がかかります。',
    emptyAnswer:
      'モデルが何も答えませんでした。もう一度試すか、アシスタントの設定で別のモデルを選んでください。',
    freeLimit:
      'このサービスの無料枠を使い切りました。別の無料の提供元を選ぶか、あとで試してください。',
    cutShort: '回答が途中で止まりました。',
    gameTitle: 'AIによる対局の見直し',
    gameInvite:
      'AIがエンジンの解析をもとに対局を振り返ります。何が勝敗を決めたのか、何を練習すべきか。',
    gameConnect: 'AIを接続',
    gameStart: '対局を見直す',
    gameWarning: 'AIが書いたものなので、間違いもあります。エンジンの数値が優先です。',
    gameSettings: 'AIアシスタントの設定',
    askHabit: '繰り返しているミスは何？',
    askTraining: '今週は何を練習すればいい？',
  },

  commentary: {
    winChancesLost: ' · 勝率 −{n} ポイント',
    best: '最善',
    listenWhy: 'なぜ {coup} なのかを聞く',
    listenExplanationOf: '{coup} の解説を聞く',
    playInstead: '{coup}：こちらが良い手',
    notReplayable: 'この局面ではその手を再現できません。',
    notReplayableHint: '解説しても憶測になってしまいます。',
    placeholder: '解説モードはオンです。1手ごとに、指せた手の候補上位3つとその理由が表示されます。',
    staleBefore: 'あなたの手について',
    staleAfter: '（その後、局面が変わりました）',
    check: 'チェック',
    mate: 'メイト',
    review: 'もう一度見る',
    analysing: '手を分析中…',
    muteVoice: '音声をオフ',
    unmuteVoice: '音声をオン',
    replayFull: '解説を全部もう一度聞く',
    replay: '解説をもう一度聞く',
    hideBestMove: '盤上のおすすめ手を隠す',
    showBestMove: '盤上におすすめ手を表示',
    bestMoveAria: 'おすすめ手を表示',
    resume: '対局を再開',
    pauseToRead: '止めて読む',
    resumeShort: '再開',
    pauseShort: '一時停止',
    whatYouCouldPlay: '指せたはずの手',
    played: '実戦',
    yourMoveBest: 'あなたの手：最善手',
    nothingBetter: 'エンジンにもこれ以上の手はありませんでした。',
    disable: '解説モードをオフにする',
    toggleTitle: '1手ごとにリアルタイムで解説',
    mode: '解説モード',
  },

  quality: {
    brilliant: '妙手',
    great: '唯一の好手',
    best: '最善手',
    excellent: '優秀',
    good: '良手',
    book: '定跡',
    forced: '一手',
    inaccuracy: '不正確',
    mistake: 'ミス',
    blunder: '大悪手',
    miss: '見逃し',
  },

  legend: {
    aria: '矢印の意味',
    safeWins: '駒得',
    safeWinsTitle: 'リスクより得るものが大きい手です。',
    safeSquare: '安全なマス',
    safeSquareTitle: 'そこでは駒が狙われていないか、守られています。',
    evenTrade: '対等な交換',
    evenTradeTitle: '取った分だけ失います。',
    losesPiece: '駒を失う',
    losesPieceTitle: '十分な代償なしに駒を取られます。',
    played: 'あなたの手',
    playedTitle: '今指した手です。',
    playedBad: 'あなたの手（ミス）',
    playedBadTitle: '指した手：エンジンの評価では明らかに劣ります。',
    best: 'こちらが良い手',
    bestTitle: '直前の局面で、あなたの手の代わりに指すべきだった手です。',
    hint: 'ヒント',
    hintTitle: 'ヒントが示す手です。',
    look: '注目',
    lookTitle: 'コーチが示している点です。',
    danger: '脅威',
    dangerTitle: '注意すべき相手の手です。',
    solution: '正解',
    solutionTitle: '期待される手です。',
    yourMoveNamed: '{coup}：あなたの手',
    insteadNamed: '{coup}：あなたの手の代わり',
    playedNamed: '{coup}：指した手',
    mistakeNamed: '{coup}：ミス',
  },

  learn: {
    title: '学ぶ',
    subtitle: 'ガイド付きレッスン。自分のペースで、盤と声とともに。',
    pageTitle: 'チェスを学ぶ',
    intro:
      'ガイド付きレッスン{lecons}本、{etapes}ステップ、すべての手を説明する音声。何も知らなくても始められます。最初のレッスンは空の盤から始まります。',
    yourProgress: 'あなたの進み具合',
    lessonsOf: '{faites} / {total} レッスン',
    resumeWhere: '前回の続きから',
    whereToStart: 'どこから始める？',
    chapterN: '第{n}章',
    stepOf: 'ステップ {n} / {total}',
    stepsCount: '{n}ステップ',
    chaptersCount: '章：{n}',
    expandAll: 'すべて開く',
    collapseAll: 'すべて閉じる',
    chapterHeading: '第 {n} 章',
    doneOf: '{faites} / {total} 完了',
    resumable: '再開できます',
    totalHours:
      '全部で約{n}時間分の内容です。ロックされたレッスンはありません。好きなところへ、好きな順番で。',
    palierTitle: 'あなたの段階',
    palierBlurb: '今のレベルで一番点を失う順に並べたカリキュラムと、実際に見逃しているパターン。',
    palierDetail: 'レーティング、または12局面のテストに基づく',
    principesTitle: '原則とチェックリスト',
    principesBlurb: '毎回指す前の4つの質問と、3つの段階の原則。それぞれに例外を添えて。',
    principesDetail: 'チェックリストは対局中にも表示されます',
    ecouteTitle: 'カリキュラムを聴く',
    ecouteBlurb: '何も触らずに聴けるレッスン。ほかのことをしながらの復習に。',
    ecouteDetail: '{etapes}ステップを続けて再生',
    seanceTitle: '練習対局',
    seanceShort: '1つのテーマに絞った対局',
    seanceBlurb: '始める前にテーマを告げ、終わったらどこに現れたかを教える対局。',
    seanceDetail: '段階に合わせた相手',
    chapters: '章',
    lessons: 'レッスン',
    minutes: '分',
    start: '始める',
    resume: '再開',
    completed: '完了',
    locked: '未解放',
    nextLesson: '次のレッスン',
    previousLesson: '前のレッスン',
    yourTurnToPlay: 'あなたの番です：示された手を指してください。',
    correct: 'そのとおり！',
    tryAgain: '惜しい——もう一度。',
    showMe: '見せて',
    replay: 'もう一度見る',
    progress: '進み具合',
    levels: {
      beginner: '入門',
      intermediate: '中級',
      advanced: '上級',
    },
  },

  train: {
    title: 'トレーニング',
    intro:
      '同じ局面を、4通りに使います。正しい手を探す、すばやく見抜く、1日1問解く、または自分のレベルを測る。',
    puzzles: '戦術問題',
    puzzlesBlurb:
      '1つの局面、見つけるのは1手。難しさはあなたに合わせて変わり、間違えても問題は終わりません。',
    puzzlesDetail: '600万の局面 · 12のテーマ · 個人レーティング',
    rush: 'パズルラッシュ',
    rushBlurb: '時間切れまでにできるだけ多くの局面を。ここでは計算ではなく、見抜く力です。',
    rushDetail: '3分、5分、またはサバイバル · 3回間違えると終了',
    daily: '今日の挑戦',
    dailyBlurb: '1つだけの局面。同じレベルの人には全員同じです。次は午前0時に届きます。',
    dailyDetail: '連続記録と今日のクエストに数えられます',
    dailyDone: '完了',
    levelTest: 'レベルテスト',
    levelTestBlurb:
      '答えに応じて難しくも易しくもなる12の局面。最後に推定レベルと取り組むべき内容が出ます。',
    levelTestDetail: '6分 · Elo にもパズルのレーティングにも影響しません',
  },

  progress: {
    title: '上達する',
    intro:
      '学ぶためのレッスンとキャリア、練習用の局面、すぐ手に取れる資料。どこから始めるかは、あなたの段階が教えます。',
    metaDesc: 'あなたの段階、レベルテスト、ガイド付きレッスン、キャリア、パズルを1か所に。',
    palier: 'あなたの段階',
    palierBlurb: 'あなたのレベルで最も点を失う点と、見落としているパターン。',
    palierDetail: 'レーティングまたはレベルテストに基づく',
    levelTest: 'レベルテスト',
    levelTestBlurb: '答えに合わせて難しさが変わる局面。最後に段階と練習すべき点が分かります。',
    levelTestDetail: 'Elo にもパズルのレーティングにも影響しません',
    lessons: 'ガイド付きレッスン',
    lessonsBlurb: '盤と、一手ずつ説明する声。すべて自由に使えます。',
    lessonsDetail: 'ルールからオープニングのレパートリーまで、{n}レッスン',
    career: 'キャリア',
    careerBlurb: 'レッスン、問題、対決のある章を進みます。',
    careerDetail: '進み具合を保存するにはアカウントが必要です',
    puzzles: '戦術問題',
    puzzlesBlurb: '1つの局面、見つける手は1つ。難しさはあなたに合わせます。',
    puzzlesDetail: '間違えても問題は終わりません',
    daily: '今日の挑戦',
    dailyBlurb: '同じレベルの全員に同じ局面。次は午前0時に届きます。',
    dailyDetail: '連続記録に数えられます',
    dailyDone: '完了',
  },

  level: {
    title: 'レベルテスト',
    intro:
      '12の局面で、難しさは答えに応じて変わります。最後に推定レベルと、上達に役立つことがわかります。',
    howItWorks: 'しくみ',
    how1: '1局面に1手、そして次へ。正解なら次は難しく、不正解なら易しくなります。ヒントもやり直しもありません。',
    how2: '局面はLichessの問題集からで、難しさは何百万回もの挑戦で測られています。意見ではなく測定です。',
    how3: 'パズルのレーティングにもEloにも影響しません。所要時間は6分です。',
    lastTest: '前回のテスト：{elo}（{date}）。やり直すとこの結果は置き換わります。',
    start: 'テストを始める',
    seeMyTier: '自分の段階を見る',
    loadFailed: '局面を読み込めませんでした。',
    serviceDown: 'パズルのサービスにつながりません。',
    needsCatalogue: 'テストはまもなく再開します。それまで対局をどうぞ。',
    levelSetFailed: 'レベルは測定できましたが、最初の相手を設定できませんでした。',
    positionOf: '局面 {n} / {total}',
    positionRating: 'レート {cote}',
    whiteToPlay: '白番：最善手を見つけましょう。',
    blackToPlay: '黒番：最善手を見つけましょう。',
    found: '正解',
    missed: '不正解',
    theMoveWas: '正解の手は',
    nothingToFix:
      '今は直すところはありません。テストは測るもので、教えるものではありません。このテーマは最後の一覧に出ます。',
    nextPosition: '次の局面',
    seeMyLevel: '自分のレベルを見る',
    whereWeAre: '測定の状況',
    nextAround: '次の局面のレートの目安：',
    narrowing: '答えるたびに推定が正確になります。',
    yourLevel: '推定レベル',
    foundOf: '{reussies} / {total} 正解',
    inGame: '対局での目安：アプリのレートの尺度',
    range: '{bas}から{haut}の間',
    pickedUp: 'レベルテストを引き継ぎました',
    pickedUpHint: 'ゼロからではなく{elo}から始まります。最初の数局で調整されます。',
    unknownPosition: 'テストの局面の一つが見つかりません。',
    incoherentRun: '最後まで解いたテストには見えません。',
    onPuzzleScale: 'パズルの尺度',
    twoNumbers:
      '2つの数字が違うのは普通です。パズルは何かがあると教えてくれますが、対局は教えてくれません。相手選びには前者、練習選びには後者を使いましょう。',
    yourTier: 'あなたの段階',
    firstOpponentBefore: 'コンピューター戦の最初のおすすめ：',
    firstOpponentAfter:
      '{paliers}段階すべてをスライダーでどちら向きにも選べます。レーティングは対局でのみ変わります。',
    whatProgresses: 'いま上達に役立つこと',
    playAtThisLevel: 'このレベルで対局',
    retake: 'テストをやり直す',
  },

  tier: {
    sources: {
      partie: '対局レーティングから',
      puzzle: 'パズルのレーティングから推定',
      test: 'レベルテストから',
      declare: '登録時の申告から',
    },
    title: 'あなたの段階',
    intro:
      '章の順ではなく、今のレベルで最も点を失っている順に並べた課程です。新しく覚えることはなく、取り組む順番だけがあります。',
    yourLevel: 'あなたのレベル',
    nextTierFrom: '次の段階は{min}から：{nom}。',
    takeTest: 'レベルテストを受ける',
    retake: 'テストをやり直す',
    fromDeclaration:
      'この数字は登録時の回答によるもので、測定ではありません。12局面で確かめられます。',
    stale: '測定から{jours}日たっています。その後に練習していれば、この課程はもう合っていません。',
    testNeutral: '12局面、6分。レートにもパズルのレートにも影響しません。',
    unknown:
      'まだレベルがわかりません。レート戦もパズルもないためです。12局面で十分で、レートは変わりません。',
    showAnyway: '初心者ですが、とにかく見せて',
    weaknesses: '本当に見落としているもの',
    weaknessesCount: '{n}個のテーマを測定',
    weaknessesHint:
      'パズルの結果からテーマごとに計算します。5回未満のものは数えません。2回中2回の失敗では何も言えないからです。',
    weaknessFound: '{total}問中{n}問正解',
    bestReturn: '今いちばん伸びるもの',
    tierNamed: '段階：',
    eloAndAbove: '{min} Elo以上',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n}個の要点、効果の大きい順',
    practise: '実戦で試す',
    practiseHint:
      'あなたの段階に合う練習対局：ちょうどよい相手、事前に示すテーマ、解説つき、最後にテーマが現れた場面の振り返り。',
    session: '練習対局',
    sixTiers: '6つの段階',
    backToMine: '自分の段階に戻る',
    alreadySeen: '確認済み',
    lessonNamed: 'レッスン · {titre}',
    guidedLesson: 'ガイド付きレッスン',
    puzzlesOnTheme: 'このテーマのパズル',
    inGameSpeed: '（{cadence}、対局数：{parties}）',
    inGameSpeedOne: '（{cadence}、対局数：{parties}）',
    provisionalLeft: '— まだ暫定：確定まで最低{n}局',
    testedOn: ' ({date})',
  },

  principles: {
    title: '原則とチェックリスト',
    intro: '指す前の4つの質問と、{n}の指針。それぞれに当てはまらない場合も添えています。',
    theMemo: 'チェックリスト',
    beforeEveryMove: '毎回、指す前に。',
    memoHint:
      'この順番で10秒。最初の質問が最も大切で、最も忘れられがちです。初級者に一番多い失敗は、相手の手を見ずに自分の計画だけを進めることです。',
    showInGame: '対局中にチェックリストを表示する',
    showInGameHint:
      'コンピューター戦で盤の下に出る、折りたためるパネル。習慣になったら消しましょう。すべての補助はそのためにあります。',
    listTitle: '原則とその例外',
    shownCount: '{n}件を表示',
    opening: 'オープニング',
    endgame: 'エンドゲーム',
    positional: 'ポジショナルプレー',
    phase: '対局の段階',
    allPhases: 'すべて',
    middlegameShort: 'ミドルゲーム',
    spokenPrinciple: '{regle} {pourquoi} 例外：{sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: '実際に使ってみる',
    practiseHint:
      '読んだだけの原則は何も変えません。20回続けて使った原則はすべてを変えます。だからこそ、指導対局は始める前にテーマを告げます。',
    readAloud: 'どの原則も読み上げできます。右のスピーカーから。',
  },

  puzzles: {
    solutionSpoken: '正解は{coup}です',
    title: '戦術問題',
    streakChip: '{n}連続',
    subtitle: '600万の戦術局面。テーマとレベルで整理されています。',
    yourRating: 'あなたの戦術レーティング',
    findTheMove: '最善手を見つけてください',
    whiteToPlay: '白番',
    blackToPlay: '黒番',
    correct: 'よく見えました！',
    incorrect: 'それではありません。',
    solved: '正解',
    next: '次の問題',
    retry: 'もう一度',
    showSolution: '答えを見る',
    themes: 'テーマ',
    allThemes: 'すべてのテーマ',
    streak: '連続正解',
    loadFailed: '問題を読み込めませんでした。',
    unusable: 'このパズルは使えません',
    unusableHint: 'このパズルの局面は正解と合っていません。次は大丈夫です。',
    noneAvailable: '利用できる問題がありません',
    emptyBase: 'パズルはまもなく戻ります。少し待ってお試しください。',
    serviceDown: 'パズルのサービスにつながりません。',
    spokenWhite: '白の番です。最善手を見つけましょう。',
    spokenBlack: '黒の番です。最善手を見つけましょう。',
    onlyOne: '最善手を見つけましょう。1つだけです。',
    findBest: '— 最善手を見つけよう',
    notIt: '違います。もう一度。',
    solutionIs: '答え：',
    dailyDone: '今日のチャレンジ達成！',
    dailyAlreadyDone: '今日は達成済み',
    dailyOnlyOne: '1局面だけ',
    timedRun: 'タイムアタック',
    solvedTitle: '正解！',
    solvedDaily: '今日の局面でした。同じレベルの人は全員同じです。次は午前0時に届きます。',
    solvedFirstTry: '一発で正解。まさに見るべき点でした。',
    solvedAfterTries: 'お見事。同じテーマをもう1問解いて定着させましょう。',
    failedTitle: '不正解',
    shouldHavePlayed: '正解は',
    replayRevealed:
      'もう一度指してみましょう。自分で手を指すことで、形がひと目でわかるようになります。',
    replayOrReveal:
      'もう一度指すか、行き詰まったら正解を見ましょう。自分で手を指すことで、形がわかるようになります。',
    whatToSee: '見るべきだった点',
    puzzleRating: '問題レート：{cote}',
    skip: 'スキップ',
    restart: '最初から',
    myQuests: 'マイクエスト',
    leaveDaily: '他の問題',
    seeCategory: 'カテゴリーを表示',
    accountHint: 'アカウントを作ると、パズルのレートを追え、同じ局面も避けられます。',
    themeNames: {
      all: 'すべて',
      fork: 'フォーク',
      pin: 'ピン',
      skewer: 'スキュア',
      discoveredAttack: 'ディスカバードアタック',
      hangingPiece: '浮き駒',
      mateIn1: '1手メイト',
      mateIn2: '2手メイト',
      backRankMate: 'バックランクメイト',
      sacrifice: 'サクリファイス',
      promotion: '昇格',
      zugzwang: 'ツークツワンク',
      trappedPiece: '捕まった駒',
      quietMove: '静かな手',
    },
    dailyPuzzle: '今日の問題',
  },

  session: {
    badge: 'セッション',
    opponentLevel: '{elo} Elo · レベル {niveau}',
    atThisTier: 'この段階：{n}',
    title: '練習対局',
    countOne: '{n} 回',
    countMany: '{n} 回',
    intro:
      'コンピューターとの一局です。同じくらいの強さの相手と、先に決めたテーマで指し、最後にそのテーマが出た場所を振り返ります。',
    whichLevel: 'どのレベルで',
    opponentBefore: '相手：',
    opponentAfter:
      '、約 {elo} Elo で、あなたとほぼ同じです。力試しではありません。相手が強すぎると、テーマは現れません。',
    whichTheme: 'どのテーマで',
    pickForMe: 'おまかせ',
    beforeStarting: '始める前に',
    commentEachMove: '一手ごとに解説する',
    commentEachMoveHint:
      '一手ごとに、理由つきの上位3手と、矢印つきのおすすめを表示します。なくても楽しめます。',
    whatYouWatch: '注目すること',
    atTheEnd: '最後に',
    debriefPromise: '「{theme}」が有利・不利に現れた局面を数え、どの手だったかを示します。',
    start: 'セッションを始める',
    pickTheme: 'テーマを選ぶ',
  },

  coach: {
    nav: 'マイコーチ',
    navHint: 'Chess.com と Lichess の対局を見守ります',
    metaTitle: 'マイコーチ',
    metaDesc: 'コーチが Chess.com と Lichess の対局を読み、分析し、取り組むべきことを伝えます。',
    title: 'マイコーチ',
    intro: 'あなたがいない間も、Chess.com と Lichess の対局を分析します。',
    gateTitle: 'コーチにはアカウントが必要です',
    gateWhy: '対局とミスをあなたの名前で保存します。',
    gain1: 'Chess.com と Lichess の対局を自動で分析',
    gain2: '復習できるように並べたミス',
    gain3: 'まず取り組むべきこと',
    loadFailed: 'コーチに接続できません。',
    saveFailed: '今は変更できません。',
    toWorkOn: '取り組むこと',
    opening: 'オープニング',
    middlegame: 'ミドルゲーム',
    endgame: 'エンドゲーム',
    adviceOpening: '一番損をしているのは序盤です。',
    adviceMiddlegame: '一番損をしているのは中盤です。',
    adviceEndgame: '一番損をしているのは終盤です。',
    trainOpening: 'オープニングを練習する',
    trainMiddlegame: 'パズルを解く',
    trainEndgame: 'エンドゲームを指す',
    yourMistakes: 'あなたのミス',
    nothingStandsOut: '特に目立つ点はありません',
    keepPlaying: '対局を続けましょう。増えるほどコーチの助言も増えます。',
    review: '{n}件のミスを復習する',
    reviewOne: 'ミスを復習する',
    won: '勝ち',
    drawn: '引き分け',
    lost: '負け',
    accuracy: '正確度',
    lastGames: '最近の対局',
    noMistake: 'ミスなし',
    mistakes: 'ミス{n}件',
    mistakesOne: 'ミス1件',
    accounts: '見守り中のアカウント',
    follow: '見守る',
    stop: 'やめる',
    stopAria: '{service} の見守りをやめる',
    homeLink: 'マイコーチ · 復習するミス{n}件',
    homeLinkOne: 'マイコーチ · 復習するミス1件',
    followThis: 'コーチに対局を見守ってもらう',
    unknownPlayer: 'ユーザー名が見つかりません。',
    stateWaiting: 'コーチが対局を探しています…',
    stateAnalysing: '{n}局を分析中…',
    stateAnalysingOne: '1局を分析中…',
    stateUpToDate: '最新の状態です',
    stateTrouble: '応答がありません。あとで再試行します。',
  },

  revoir: {
    nav: '復習するミス',
    navHint: '自分のミスが、ちょうどよい時期にもう一度',
    metaTitle: '復習するミス',
    metaDesc: '解析で見つかったミスが、正しく指せるまで間隔を広げながら戻ってきます。',
    title: '復習するミス',
    intro: '解析で見つかったミスがここに戻ってきます。正解すると後日、外すと明日また出ます。',
    dueToday: '今日の復習：{n}',
    box: 'ボックス {n} / {max}',
    findBetter: '{coup} より良い手を探す',
    findBetterHint: 'この局面で指した手です。もっと良い手がありました。',
    dontKnow: 'わからない',
    notThis: 'その手ではありません。',
    foundTitle: '正解',
    foundHint: '次回：{date}',
    missedTitle: '今回は残念',
    missedHint: '明日また出ます。',
    bestWas: '最善手：',
    youPlayed: 'あなたの対局：',
    why: '理由',
    next: '次の局面',
    finish: '終了',
    doneTitle: '復習完了',
    doneScore: '今日の正解：{ok} / {n}',
    doneHint: '外した問題は明日、ほかは後日戻ってきます。',
    backToProgress: '上達ページへ戻る',
    nothingDue: '今日の復習はありません',
    nothingDueHint: '次の復習：{date}',
    noAnalysis: '解析はまだありません',
    noAnalysisHint:
      'ログインして自分の対局を解析すると、ミスがここに届き、正しく指せるまで復習できます。',
    analyse: '対局を解析する',
    noMistake: 'ミスは見つかりませんでした',
    noMistakeHint: '保存した解析にあなたのミスがないか、どちら側か不明でした。',
    catchingUp: '解析からミスを探しています…',
    loadFailed: 'ミスを読み込めませんでした。',
    needsAccount: 'ミスの復習にはアカウントが必要です',
    needsAccountHint:
      'ミスは保存した解析から選ばれ、翌日もあなたに届ける必要があるため、誰のものか知る必要があります。',
    gateTitle: 'ミスの復習にはアカウントが必要です',
    gateWhy: '局面は保存した解析から選ばれ、日々の予定を覚えておく必要があります。',
    gain1: '解析したすべての対局から選んだミス',
    gain2: '正解が続くと 1、2、4、8、16 日後に再登場',
    gain3: '局面を指した後に、ミスごとの解説',
  },

  mesOuvertures: {
    nav: 'マイオープニング',
    navHint: '選んで、覚えるまで繰り返す',
    metaTitle: 'マイオープニング',
    metaDesc: 'オープニングを選び、少しずつ間隔を空けながら1手ずつ、覚えるまで繰り返します。',
    title: 'マイオープニング',
    intro: 'オープニングを選んで、覚えるまで繰り返しましょう。',
    asWhite: '白番',
    asBlack: '黒番',
    pickOne: '下から最初のオープニングを選んでください。',
    upToDate: 'すべて完了です。次回の練習：{date}。',
    today: '練習する手順 {n}本',
    todayOne: '練習する手順 1本',
    start: '始める',
    progressOf: '進み具合：{nom}',
    replay: '繰り返す：{nom}',
    quit: 'やめる',
    doneTitle: '練習終了',
    doneHint: '手順はちょうどよい時期にまた出てきます。',
    backToList: 'マイオープニング',
    yourMove: 'どの手を指しますか？',
    playThis: '{coup} と指す',
    alsoPlayed: 'それも指されます。もう一つの手を探しましょう。',
    showMe: '教えて',
    seen: 'ヒントなしで指してみよう',
    clean: 'ミスなし',
    again: '練習の最後にもう一度出ます',
    fromMemory: '記憶だけで繰り返す',
    next: '次へ',
    train: '練習する',
  },

  rush: {
    errorsOf: 'ミス {n} / {max}',
    errorsOfOne: 'ミス {n} / {max}',
    title: 'タイムアタック',
    whiteToPlay: '白の番：手を見つけて、速く。',
    blackToPlay: '黒の番：手を見つけて、速く。',
    hint: '問題が次々に出て、だんだん難しくなります。3回間違えると終了です。',
    threeMinutes: '3分',
    threeMinutesHint: '最も緊張感のあるモード。計算より、見て分かる力。',
    fiveMinutes: '5分',
    fiveMinutesHint: 'リズムをつかむのにちょうどよい長さです。',
    survival: 'サバイバル',
    survivalHint: '時計なし。3回間違えると終了です。',
    preparing: '準備中…',
    start: '始める',
    footer: 'ふつうのパズルは見つける力、これは気づく力を養います。早指しで最も足りない力です。',
    backToPuzzles: '問題に戻る',
    solvedCount: '解いたパズル',
    solvedOne: '問正解',
    recordIs: 'あなたの記録：',
    puzzlesWord: '問。',
    solvedWord: '正解',
    newRecord: '新記録',
    recordStays: '記録は{n}のままです。',
    playAgain: 'もう一度',
    changeMode: 'モードを変更',
    stopRun: 'やめる',
  },

  duel: {
    title: 'パズル対決',
    hint: '同じパズルで3分、ミスは3回まで。多く解いた方の勝ちです。',
    challenge: '挑戦する',
    challengeFriend: 'フレンドに挑戦',
    noFriends: '挑戦できる相手がまだいません',
    noFriendsHint: 'フレンドを追加してから戻ってきてください。',
    addFriend: 'フレンドを追加',
    needsAccount: '対決にはアカウントが必要です',
    from: '{pseudo} さんからパズル対決の挑戦です',
    detail: '{n}分 · 同じパズル',
    waitingAnswer: '{pseudo} さんの返事を待っています…',
    waitingPlayer: '{pseudo} さんを待っています…',
    waitingHint: '二人がそろうと始まります。',
    declined: '{pseudo} さんは辞退しました。',
    gone: 'この対決はもうありません',
    allDuels: 'フレンドを選ぶ',
    getReady: '準備はいい？',
    seriesOver: '終わりました！',
    waitingEnd: '{pseudo} さんはまだ解いています。',
    won: '勝ちました！',
    lost: '負けました',
    draw: '引き分け',
    fewerErrors: 'ミスの数で決まりました。',
    rematch: 'もう一度',
    stop: 'やめる',
    offline: '接続が切れました。再試行中…',
  },

  correspondence: {
    daysLeft: '残り{n}日',
    dayLeftOne: '残り{n}日',
    title: '通信対局',
    hint: '好きなときに一手。画面の前で待つ人はいません。',
    needsAccount: '通信対局にはアカウントが必要です',
    needsAccountHint: '何週間も続く対局では、毎回あなたを見分ける必要があります。',
    moveRefused: '手が拒否されました。',
    noGame: '対局はありません。アドレス帳の誰かと始めましょう。',
    newGame: '新しい対局',
    newGameHint: '対局画面で日数の持ち時間を選ぶと始まります。',
    playSomeone: '誰かと対局',
    yourTurnIn: 'あなたの番：{temps}',
    waiting: '待機中',
    finished: '終了 · {resultat}',
    yourTurnShort: 'あなたの番 · {temps}',
    waitingShort: '待機中',
    overdue: '期限切れ',
    hoursLeft: '残り{n}時間',
    resignConfirm: 'この対局を投了しますか？',
    pickAGame: '左の対局を選ぶか、一覧の誰かと新しく始めましょう。',
    versus: '相手：{nom}',
    youPlayDay: '· あなたは{couleur} · 1手の日数：{n}',
    youPlayDays: '· あなたは{couleur} · 1手の日数：{n}',
    gameOver: '対局終了：{resultat}。',
  },

  endgames: {
    familles: {
      basic: {
        nom: '基本のメイト',
        texte:
          '裸のキングをメイトする方法です。クイーン、ルーク、ルーク2個、ビショップ2個、そして最後にビショップとナイト。本当の手順が必要なのは最後の一つだけです。この技術がなければ、駒得しても意味がありません。',
      },
      pawn: {
        nom: 'ポーンのエンドゲーム',
        texte:
          'キングとポーンだけ。見た目は最も単純で、最も容赦がありません。一手の緩みで勝ちが引き分けになります。オポジションと正方形の法則はここで学びます。',
      },
      bishop: {
        nom: 'ビショップのエンドゲーム',
        texte:
          'ビショップは開いた局面で強い反面、マスの半分しか支配できません。そこから生まれるのが色違いビショップの落とし穴で、1ポーン多くて勝てるはずの終盤が引き分けになります。',
      },
      knight: {
        nom: 'ナイトのエンドゲーム',
        texte:
          'ナイトは遅い駒で、盤を横切るのに何手もかかります。この終盤を決めるのは、ナイトよりもキングの位置です。',
      },
      'knight-bishop': {
        nom: 'ビショップ対ナイト',
        texte:
          '昔からの好カード。開いた局面で両翼にポーンがあればビショップが優勢。閉じた局面でポーンが止まっていればナイトが上回ります。',
      },
      'rook-pawn': {
        nom: 'ルークとポーンのエンドゲーム',
        texte:
          '実戦で圧倒的に多い終盤です。ルセナ、フィリドール、パスポーンの後ろのルーク。いくつかの重要局面を知るだけで、何百局も救い、勝てます。',
      },
      'rook-pieces': {
        nom: 'ルーク対ほかの駒',
        texte:
          'ルーク対ビショップ、対ナイト、対マイナーピース2個。駒の釣り合いが崩れ、点数計算がほとんど役に立たない戦いです。',
      },
      queen: {
        nom: 'クイーンのエンドゲーム',
        texte:
          'クイーンは次々にチェックをかけます。強制的な勝ちとパーペチュアルチェックの間の、紙一重の終盤です。',
      },
    },
    configurations: '{n}通りの配置',
    solvedOf: '{n} / {total} 解決',
    drawHeld: '引き分けを守りました！',
    missingBase: 'エンドゲームは利用できません',
    source: '局面は {depot} より（GPL-3.0 ライセンス）。',
    missingBaseHint: 'エンドゲームはまもなく戻ります。少ししてからもう一度お試しください。',
    title: 'エンドゲームの練習',
    intro:
      '分類された{n}の局面。勝つ、または引き分けを守るという目標が与えられ、コンピューターは全力で守ります。最後まで指すことが必要で、暗記する答えはありません。',
    yourObjective: '目標',
    piecesCount: '駒 {n}個',
    solved: '解いたエンドゲーム',
    difficultyOf: '難しさ {n}/5',
    spokenDraw: 'あなたは{couleur}です。引き分けを守りましょう。',
    spokenMate: ' 最短{n}手でメイトです。',
    playAndWin: 'あなたは{couleur}です。この局面に勝ちましょう。{mat}',
    allFamilies: 'すべての種類',
    win: '勝つ',
    holdDraw: '引き分けを守る',
    mateIn: ' · {n}手メイト',
    winWithMate: '勝つ：最短{n}手でメイト',
    wonMessage: '勝ちました。この技術はもうあなたのものです。',
    drawnMessage: '引き分けを守りました。まさに必要なことでした。',
    thisExercise: 'この練習',
    listenInstruction: '課題を聴く',
    youPlay: 'あなたは{couleur}です。コンピューターは全力で守り、何も譲ってくれません。',
    won: '勝ちました！',
    missed: '目標を逃しました',
    lost: '負けの局面',
    retryWin:
      '勝てる局面でした。もう一度。エンドゲームでは、たった一つの不正確さで台無しになります。',
    retryDraw: '守りきる必要がありました。キングの正しいマスを探して、もう一度。',
    acquired: '技術を習得しました。少し難しい次の局面へ進みましょう。',
    fiftyMoves:
      '50手ルールが適用されます。進展がなければ引き分けとなり、勝つことが目標なら失敗です。',
  },

  clock: {
    noMove: '記録された手はありません。',
    noMoveHint: '電子ボードをつなぐと棋譜が自動で残ります。',
    intro:
      '2人の間に端末を置きます。指したら自分の側を押します。機械式の時計と同じです。電子ボードなら何も触りません。手を読み取り、時計を切り替え、棋譜を書きます。',
    start: '開始：白の番',
    startHint: '最初のタップで白の時計が動きます。時間は減りません。',
    analyse: '対局を解析',
    asSeenByBoard: 'ボードが見た対局',
  },

  savedAnalyses: {
    sourceLocal: 'ここで指した対局',
    sourceChesscom: 'Chess.com から取り込み',
    sourceLichess: 'Lichess から取り込み',
    sourcePgn: '貼り付けた PGN',
    depth: '深さ {n}',
    accuracy: '正確さ：{n}%',
    unshareAria: '{blancs} – {noirs} の解析の共有をやめる',
    shareAria: '{blancs} – {noirs} の解析を共有',
    title: 'あなたの解析',
    unshare: '共有をやめる：リンクは使えなくなります',
    share: 'リンクで共有（アカウント不要）',
    forget: 'この解析を消す',
    forgetNamed: '{blancs} – {noirs} の解析を消す',
    removeFailed: '取り消せませんでした。',
    linkRemoved: 'リンクを取り消しました',
    linkRemovedHint: 'このリンクでは解析を開けなくなりました。',
    shareFailed: '共有できませんでした。',
    linkCopied: 'リンクをコピーしました',
    shareLink: '共有リンク',
    deleteFailed: '削除できませんでした。',
    hint: '計算済みなのですぐに開きます。エンジンは動きません。',
  },

  streak: {
    days: '{n}日',
    dayOne: '{n}日',
    daysShort: '{n}日',
    record: '最高：{n}',
    inARow: '{n}日連続',
    inARowOne: '{n}日連続',
    goToDaily: '日連続：今日の挑戦へ',
    seeStreak: '日連続：連続記録を見る',
    streakOf: '連続 {n}',
    lastSevenDays: '過去7日間 · 右端が今日',
    resetsToZero: '1日何もしないと、炎はゼロからやり直しです。',
    todayBefore: '今日：',
    questsOf: '／{total} クエスト。',
    questOf: '／{total} クエスト。',
    atStake: ' 連続記録が途切れそうです。',
    dailyAlreadyDone: '今日の挑戦は完了済み',
    takeDaily: '今日の挑戦へ',
    ofOneDay: '{n}日連続',
    ofDays: '{n}日連続',
    dayCounts:
      '{n}個のクエストのどれか1つを達成すれば、その日は記録されます。今日の挑戦もその1つです。',
    otherQuests: 'ほかの{n}個のクエストを見る',
  },

  stakes: {
    listenStakes: '要点を聴く：{nom}',
    spoken:
      '{nom}。{idee} 構造：{structure} 白の計画：{planBlancs} 黒の計画：{planNoirs} 罠：{piege}',
    forWhite: '白向け',
    forBlack: '黒向け',
    whitePlan: '白のプラン',
    blackPlan: '黒のプラン',
    structure: '形',
    trap: '罠',
    guidedLesson: 'ガイド付きレッスン',
    seeOnBoard: '盤で見る',
  },

  errors: {
    somethingWrong: '問題が発生しました',
    somethingWrongHint:
      '画面を表示できませんでした。あなたのせいではなく、おそらく一時的なものです。もう一度試せばたいてい直ります。',
    notFound: 'このページは存在しません',
    notFoundHint:
      'アドレスが古いか、お探しの対局、プロフィール、研究が削除された可能性があります。',
    incidentRef: '問題の参照番号：',
    backHome: 'ホームに戻る',
    playAGame: '対局する',
  },

  arenas: {
    running: '進行中',
    scheduled: 'まもなく',
    finished: '終了',
    createFailed: '作成できませんでした。',
    created: 'アリーナを作成しました。',
    createdHint: '5分後に始まります。',
    soloBlurb: 'あなた対コンピューター。相手は3人から7人、強さは同じか混合、順位はポイント制。',
    title: 'アリーナ',
    hint: '出入りは自由。1局終わるとすぐ次の相手が決まります。',
    namePlaceholder: 'アリーナの名前：「木曜ブリッツ」',
    nameAria: '新しいアリーナの名前',
    create: '作成',
    createHint: '1局3分、アリーナは45分、5分後に開始。',
    none: 'アリーナはありません',
    noneSignedIn: '作ってみましょう。5分後に始まるので、ほかの人も間に合います。',
    noneSignedOut: '作るにはログインしてください。',
    footer:
      'アリーナは人が多いほど楽しいもの。3人では待合室と変わりません。始める前に友だちに声をかけましょう。',
  },

  openings: {
    volumes: {
      A: {
        nom: 'フランクオープニング',
        texte: '1.e4でも1.d4 d5でもないものすべて：イングリッシュ、レティ、ダッチ、ベノニ。',
      },
      B: {
        nom: 'セミオープンゲーム',
        texte: '1.e4に1…e5以外で応じるもの：シシリアン、カロカン、ピルツ、スカンジナビアン。',
      },
      C: {
        nom: 'オープンゲームとフレンチ',
        texte:
          '1.e4 e5：ルイ・ロペス、イタリアン、キングズギャンビット。フレンチディフェンスも含みます。',
      },
      D: {
        nom: 'クローズドゲームとグリュンフェルト',
        texte: '1.d4 d5：クイーンズギャンビットとその無数の変化、そしてグリュンフェルト。',
      },
      E: {
        nom: 'インディアンディフェンス',
        texte:
          '1.d4 Nf6で2…d5としないもの：ニムゾインディアン、クイーンズインディアン、キングズインディアン、カタラン。',
      },
    },
    englishName: '英語名：{nom}',
    movesCount: '{n} 手',
    movesCountOne: '{n} 手',
    gamesCount: '{n}局',
    moveGames: '{coup}：{n}局',
    title: 'オープニング',
    subtitle: '収録3810。説明つきで、その場で指せます。',
    explorer: 'エクスプローラー',
    searchPlaceholder: 'オープニング名かECOコードで検索…',
    variations: '変化',
    playThis: 'この手順を指す',
    mainLine: '主要変化',
    popularity: '人気',
    whiteWins: '白',
    draws: '引き分け',
    blackWins: '黒',
    catalogued: '{n}のオープニングを収録。',
    bothColours: '両方の色を自分で動かします',
    bothColoursAfter:
      '— 研究用の盤なので、相手は応じません。一手ずつ進めて、それぞれの枝の行き先を見ましょう。',
    stakesLink: 'クラブでよく指される{n}のオープニングの要点',
    exactlyListed: 'この局面はそのまま登録されています。',
    lastKnown: '最後に登録のある局面は{n}手目。定跡を外れました。',
    startHint:
      '盤上で最初の一手を指すか、一覧からオープニングを選んでください。どの枝にも名前とコードがあり、オープニングがはっきりしていくのが見えます。',
    unlisted: 'この局面は登録されていません。知られた手を指すか、オープニングを選んでください。',
    continuations: '定跡の続き',
    searchOpening: 'オープニングまたはECOコードを検索…',
    searchAria: 'オープニングを検索',
    searchTitle: 'オープニングを検索',
    searchHint:
      '名前（シシリアン、フレンチ、クイーンズギャンビット）を入力するか、上でECOの巻を選んでください。',
    datasetNote: 'データセット {source}、パブリックドメイン（CC0）。',
    bandBeginner: '入門',
    bandClub: 'クラブ',
    bandStrong: '強豪',
    whatIsPlayed: 'ここで指される手',
    coverageBefore: '統計の対象は最初の',
    coverageStrong: '{n}手',
    coverageAfter: 'です。それ以降は局面がまれになりすぎ、割合に意味がなくなります。',
    tooRare:
      'このレベルでこの局面からの対局は40局未満。確かなことを言うには少なすぎます。もう踏みならされた道の外です。',
    footer:
      '{parties}局 · 対象{total}手のうち{coup}手目 · 2つ目の割合は手番側の得点率で、引き分けは0.5点。',
    masterGames: 'マスターの対局',
  },

  chapitres: {
    c1: {
      titre: '駒とその動き方',
      objectif: 'すべての駒を動かせて、チェックメイトを見分けられる。',
    },
    c2: {
      titre: '駒を浮かせない',
      objectif: '毎手の前に、相手が何を取れるか確かめる。',
    },
    c3: {
      titre: '駒を展開する',
      objectif: '展開、キャスリング、中央の確保。この順番で。',
    },
    c4: {
      titre: 'フォークとピン',
      objectif: '最も多くの対局を決める二つの手筋を見つける。',
    },
    c5: {
      titre: '勝ちの対局を仕上げる',
      objectif: 'クイーンで、次にルークでメイト。迷わずに。',
    },
    c6: {
      titre: '攻めをしのぐ',
      objectif: '慌てない。まず守り、それから中央で反撃する。',
    },
    c7: {
      titre: '駒の価値を数える',
      objectif: '交換が得かどうか、する前に見極める。',
    },
    c8: {
      titre: '自分のオープニング',
      objectif: '白でも黒でも、最初の8手を考えずに指す。',
    },
    c9: {
      titre: 'ギャンビットを受けるか断るか',
      objectif: '差し出されたポーンと、それにかかる時間を比べる。',
    },
    c10: {
      titre: 'ポーンのエンドゲーム',
      objectif: '誰もが負ける終盤、キングとポーンの戦いに勝つ。',
    },
    c11: {
      titre: '一手より計画',
      objectif: '相手陣の弱点を一つ選び、そこへ向けて3手指す。',
    },
    c12: {
      titre: '命綱なし',
      objectif: 'ヒントも解説もない一局。頼れるのは自分だけ。',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: '最初の一歩',
      condition: '第1章を終える',
    },
    'sans-faute': {
      nom: '完璧',
      condition: '一つの章で星を三つ取る',
    },
    triplette: {
      nom: '三連続',
      condition: '三つの章で星を三つ',
    },
    tacticien: {
      nom: 'タクティシャン',
      condition: 'キャリアの問題を25問解く',
    },
    erudit: {
      nom: '博識',
      condition: 'キャリアの12レッスンをすべて見る',
    },
    revanche: {
      nom: 'リベンジ',
      condition: '3連敗のあとに勝つ',
    },
    expeditif: {
      nom: 'スピードスター',
      condition: '25手未満で勝つ',
    },
    chirurgien: {
      nom: '外科医',
      condition: '助けを借りずに対決に勝つ',
    },
    'mi-chemin': {
      nom: '折り返し',
      condition: '第7章に到達する',
    },
    'sans-filet': {
      nom: '命綱なし',
      condition: '第12章を終える',
    },
    couronne: {
      nom: '王冠',
      condition: 'キャリアをすべて終える',
    },
  },

  career: {
    tag: 'キャリアモード',
    intro:
      '「駒の動かし方がわかる」から「助けなしで1局を指しきる」まで。各章にレッスン1つ、パズル5問、そして練習になる理由で選ばれた相手がいます。',
    needsAccount: 'キャリアは進み具合を保存します。',
    needsAccountHint:
      '12章の進み具合を保存するにはアカウントが必要です。無料で、ユーザー名とパスワードだけです。',
    restartConfirm: 'キャリアを第1章からやり直しますか？',
    restartHint: 'キャリアの星、ポイント、実績が消えます。',
    restartAction: '最初から',
    restarted: 'キャリアをリセットしました。',
    restartFailed: 'やり直せませんでした。',
    finished: 'キャリア完了。',
    finishedHint: '12章を終えました。続きは人との対局です。本当の驚きはそこから始まります。',
    challengeSomeone: '誰かに挑戦する',
    doItAllAgain: '全部やり直す',
    restart: 'やり直す',
    starsTitle: '全章で獲得した星',
    badgesTitle: '獲得した実績',
    losingStreak: '{n}連敗。よくあることです。',
    easedBefore: '今回だけ、相手の強さが下がります：',
    easedAfter:
      '。調子を取り戻すためです。もう1局指すより、レッスンを見直すほうが役立つことも多いです。点を失う理由がそこで説明されています。',
    easedNone:
      '相手はすでに一番弱いレベルです。もう1局指すより、レッスンを見直すほうが役立つことも多いです。点を失う理由がそこで説明されています。',
    reviewLesson: 'レッスンを復習',
    playAnyway: 'それでも指す',
    comingUp: '近日公開',
    starsOf3: '星 {n}/3',
    chapterOf: '第{n}章（全{total}章）',
    allDone: 'すべて完了。次の章が開きます。',
    streakNote: '{n}敗。減点にはなりません。前に進むのは勝ちだけです。',
    streakNotePlural: '{n}敗。減点にはなりません。前に進むのは勝ちだけです。',
    badges: '実績 · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: '{pseudo}さんの申請を断る',
    nowFriends: '{pseudo}さんからも申請が来ていました。友だちになりました。',
    requestSent: '{pseudo}さんに申請を送りました。',
    watchGameOf: '{pseudo} 対 {adversaire} を観戦',
    seeProfileOf: '{pseudo}さんのプロフィール',
    title: '友達',
    hint: '一緒に指す人を追加して、ワンクリックで対局を始めましょう。',
    needsAccount: 'アドレス帳にはアカウントが必要です',
    needsAccountHint:
      '友だちはユーザー名で探すので、あなたにも必要です。10秒で作れ、メールは不要です。',
    challengeSent: '{pseudo}さんに挑戦を送りました。',
    challengeSentHint: '返事を待っています。',
    copyRefused: 'ブラウザーがコピーを拒否しました。',
    copyRefusedHint: 'リンクを手で選択してください。',
    inviteTitle: 'まだここにいない人を招待',
    inviteHint: 'このリンクを送ってください。アカウントを作るとすぐに友達になります。',
    oneRequest: '友だち申請が1件',
    manyRequests: '友達申請{n}件',
    accept: '承認',
    decline: '断る',
    addExisting: '登録済みの人を追加',
    searchPlaceholder: 'ユーザー名…',
    searchAria: 'プレイヤーを検索',
    nobodyNamed: 'その名前の人はいません。招待リンクを送りましょう。',
    add: '追加',
    myBook: 'アドレス帳',
    timeControl: '持ち時間',
    emptyBook: 'まだ誰もいません。招待リンクを送るか、登録済みの人をユーザー名で探しましょう。',
    cancelChallenge: 'この挑戦を取り下げる',
    challengeSomeone: '{pseudo}さんに挑戦',
    play: '対局',
    removeFromBook: '{pseudo}さんを一覧から外す',
    remove: '{pseudo}さんを削除',
    pendingRequests: '返事待ちの友だち申請：',
    pendingGames: '待機中の対局',
    linkGame: 'リンクで対局',
    ratedSuffix: ' · レート戦',
    join: '参加',
    deleteGame: 'この対局を削除',
    expired: '期限切れ',
    expiresIn: 'あと{temps}で期限切れ',
    online: 'オンライン',
    offline: 'オフライン',
  },

  password: {
    title: 'パスワードを忘れた',
    disabled: 'このサーバーではメールでの再設定が有効になっていません。',
    intro: 'アカウントのアドレスを入力すると、新しいパスワードを決めるリンクを送ります。',
    notPossible: 'ここではまだできません',
    notPossibleHint: 'このサーバーは今メールを送れないため、リンクを届けられません。',
    askTheHost:
      'このサイトの運営者に連絡すると、アクセスを戻してもらえます。パスワードは変わっていません。',
    backToSignIn: 'ログインへ戻る',
    sent: '送信しました',
    sentBody: 'このアドレスのアカウントがあれば、リンクが届きます。有効期限は1時間です。',
    checkSpam: '数分待っても届かないときは、迷惑メールを確認してください。',
    emailLabel: 'メールアドレス',
    emailHint: '登録時に入力したアドレスです。',
    sending: '送信中…',
    sendLink: 'リンクを送る',
    requestFailed: 'リクエストに失敗しました。',
    serverUnreachable: 'サーバーに接続できません。',
    noEmailNote: '再設定できるのは、アドレスを確認済みのアカウントだけです。',
  },

  profile: {
    unavailable: 'プロフィールを表示できません',
    addressConfirmed: '確認済みのアドレス：{adresse}',
    title: 'プロフィール',
    rating: 'レーティング',
    eloAndPeak: 'レート{elo}・最高{record}',
    winsShort: '{n}勝',
    drawsShort: '{n}分',
    lossesShort: '{n}敗',
    provisional: '暫定',
    gamesPlayed: '対局',
    winRate: '勝ち',
    bestWin: 'ベストな勝利',
    statistics: '統計',
    ratingHistory: 'レーティングの推移',
    strengths: '強み',
    weaknesses: '課題',
    memberSinceDate: '{date}から参加',
    sinceGames: '{date}から、レート戦{parties}局。',
    seeYouSoon: 'またね！',
    deleteFailed: '削除できませんでした。',
    gameNotFound: '対局が見つかりません。',
    gameNotFoundHint: '削除された可能性があります。',
    analysisFailed: '分析できません。',
    noSuchAccount: '「{pseudo}」というアカウントはありません。',
    serviceDown: 'プロフィールのサービスが応答しません。少し待ってお試しください。',
    seeLeaderboard: 'ランキングを見る',
    yourRatings: 'あなたのレート',
    theirRatings: 'この人のレーティング',
    detailedStats: '詳しい統計',
    noRatedGame: 'レート戦なし',
    noRatedGameHint: '他のアカウントとの最初のレート戦の後に、レーティングが表示されます。',
    challengeFriend: '友達に挑戦',
    ratingHistoryTitle: 'レートの推移',
    recentGames: '最近の対局',
    noGameSaved: '保存された対局はありません',
    unlistedOpening: '未収録のオープニング',
    halfMoves: '{n} 手（半手）',
    accuracySuffix: ' · 精度{n}%',
    analyseThisGame: 'この対局を解析',
    analyseAgainst: '{adversaire}との対局を解析',
    forgetThisGame: 'この対局を履歴から削除',
    forgetAgainst: '{adversaire}との対局を削除',
    collapseList: '一覧をたたむ',
    showOthers: 'ほかの{n}局を表示',
    yourAccount: 'あなたのアカウント',
    signOut: 'ログアウト',
    highestLowest: '最高：{max} · 最低：{min}',
    today: '今日',
    yesterday: '昨日',
    daysAgo: '{n}日前',
    weeksAgo: '{n}週間前',
    emailToConfirm: '未確認のアドレス',
    emailNoMail:
      ' このサーバーはまだメールを送信できません。今は確認できませんが、アドレスは保存されています。',
    emailUntilThen: ' それまでは、パスワードの再設定に使えません。',
    linkResent: 'リンクを再送しました。',
    linkResentHint: '受信トレイを確認してください。',
    emailSent: '送信済み',
    emailUnavailable: '利用できません',
    emailConfirm: '確定',
    memberSince: '登録',
  },

  stats: {
    whatMeans: '「{mot}」の意味',
    colourSplit: '白で{blancs}、黒で{noirs}',
    title: '統計',
    hint: '終了した{n}局から。',
    needsAccount: '統計にはアカウントが必要です',
    needsAccountHint: '保存した対局から計算するため、どれがあなたの対局か知る必要があります。',
    noGame: 'レート戦はまだありません',
    noGameHint: '友達と何局か指すと、ここに統計が表示されます。',
    days30: '30日',
    year1: '1年',
    all: 'すべて',
    allGames: 'すべての対局',
    asWhite: '白番',
    asBlack: '黒番',
    gamesCount: '{n}局',
    weakSpot: '弱点：',
    thisOpening: 'このオープニング',
    unlistedOpening: '未登録のオープニング',
    weakSpotAfter: '— {parties}局で得点率{taux}%。いちばん練習する価値のある変化です。',
    byOpening: 'オープニング別',
    noOpening: '3回以上指したオープニングがまだありません。判断には早すぎます。',
    bySpeed: '持ち時間別',
    howGamesEnd: '対局の終わり方',
    wonCount: '{n}勝',
    wonOne: '{n}勝',
    scoreBefore: '最高の得点率：',
    scoreAround: '（{heure}時ごろ）。最低：',
    scoreAgainst: '（{heure}時ごろ）。',
    serverHour:
      'サーバーの時刻です。時間帯は保存していません。差には意味がありますが、時刻そのものは目安です。',
    clickToExplain:
      'オープニング、持ち時間、エンドゲームの名前は開くことができ、意味が分かります。',
    endings: {
      checkmate: 'チェックメイト',
      resigned: '投了',
      timeout: '時間切れ',
      draw: '引き分け',
      stalemate: 'ステイルメイト',
      abandoned: '相手が退出',
      aborted: '中止',
    },
  },

  systeme: {
    salon: {
      joined: '{name}さんが対局に参加しました。',
      disconnected: '{name}さんの接続が切れました。',
      declined: '{name}さんは対局を辞退しました。対局は中止です。',
      left: '{name}さんが対局から離れました。',
      drawDeclined: '引き分けは拒否されました。',
      takeback: '手が取り消されました。',
      hint: '{name}さんがエンジンにヒントを求めました。',
      hintSomeone: 'プレイヤーがエンジンにヒントを求めました。',
      noShow: '{name}さんが離れたため、対局は中止です。',
      notReconnected: '{name}さんは再接続しませんでした。',
      idleAborted: '誰も指さなかったため、対局は中止です。',
      aborted: '対局は中止されました。',
      restarting: 'サーバーを再起動しています。対局はまもなく再開します。',
    },
  },

  notifications: {
    title: '通知',
    thisDeviceOnly: 'この端末のみ。',
    channelInvitation: '対局の招待',
    channelFriends: 'フレンド',
    channelCorrespondence: '通信対局',
    channelDailyChallenge: '今日の挑戦',
    iosNeedsInstall:
      'iPhone と iPad では、アプリをインストールした場合だけ通知が届きます。共有ボタンから「ホーム画面に追加」を選び、アイコンからここに戻ってください。',
    unsupported: 'このブラウザーは通知を受け取れません。',
    needsAccount: 'アカウントが必要です。招待には宛先が必要だからです。',
    refused:
      'このサイトの通知は拒否されています。ブラウザーの設定（アドレスの横）で許可してください。',
    refusedApp:
      'アプリの通知がオフです。スマートフォンの設定（アプリ、Le Coup Parfait、通知）でオンにしてください。',
    active: 'この端末に通知が届きます。',
    whenWaiting: '誰かがあなたを待っているとき',
    whenWaitingHint: '対局の誘い、フレンド申請、通信対局での相手の手。',
    dailyChallenge: '今日の挑戦',
    dailyChallengeHint: 'まだ取り組んでいなければ、一日の終わりにお知らせします。',
    sendTest: 'テストを送信',
    stop: '受け取りをやめる',
    blurb: '友達からの招待と、今日のチャレンジのお知らせだけです。',
    enable: '通知をオンにする',
  },

  settings: {
    title: '設定',
    subtitle: '設定はすぐに反映され、ブラウザーに保存されます。',
    tabsLabel: '設定グループ',
    tabs: {
      apparence: '外観',
      echiquier: '盤',
      son: '音',
      ia: 'AIアシスタント',
      notifications: '通知',
    },
    appearance: '外観',
    theme: 'テーマ',
    themeHint: 'アプリ全体の雰囲気が変わります。',
    themes: {
      aurora: 'ダーク',
      clair: 'ライト',
    },
    board: '盤',
    boardTexture: '盤の模様',
    pieceSet: '駒のデザイン',
    pieceSetHint: 'すべて自由なライセンスです。クレジットのページをご覧ください。',
    display: '表示',
    defaultView: '既定の表示',
    pieceMaterial: '駒の素材',
    material: '素材',
    pieceColours: '駒の色',
    whitePiecesColour: '白の駒の色',
    blackPiecesColour: '黒の駒の色',
    white: '白',
    black: '黒',
    colours3dOnly: '3D表示にだけ適用されます。2Dの駒の色は固定です。',
    coordinates: '座標を表示',
    coordinatesHint: '盤の端に文字と数字を表示します。',
    legalMoveHints: '合法手を表示',
    legalMoveHintsHint: '選んだ駒が動けるマスを表示します。',
    safetyHints: '危険度で手に色を付ける',
    safetyHintsHint:
      '緑：そのマスは安全。赤：駒を失う。金：駒得になる。学習の補助なので、慣れたら切りましょう。',
    memo: '1手ごとのチェックリスト',
    memoHint:
      '盤の下に出る4つの問い（答えは出ません）：相手の手は何を変え、何を狙うか。自分は何を取られやすくするか、最も厳しい応手は何か。レート戦でも使えます。',
    openingName: '対局中にオープニング名を表示',
    openingNameHint: '指しているオープニングの名前を一手ごとに表示します。',
    announceOpening: 'オープニング名を読み上げる',
    announceOpeningHint: 'オープニング名が変わるたびにコーチが読み上げます。',
    commentary: '解説モード',
    commentaryHint:
      '一手ごとに、ほかに指せた手とその理由をエンジンが示します。友だちとの対局では使えません。',
    commentaryPause: '読み終わるまで待つ',
    commentaryPauseHint: '解説モードでは「続ける」を押すまで相手が待ちます。',
    lastMoveHighlight: '直前の手を強調',
    notation: '指し手の表記',
    notationLetters: '文字 — Nf3, Qxd5+',
    notationFigurine: '図記号 — ♘f3, ♕xd5+',
    notationHint: '図記号の表記は本で使われるもので、どの言語にも依存しません。',
    whiteAlwaysBottom: '白を常に下に',
    whiteAlwaysBottomHint: '自分の色に合わせて盤を回さず、向きを固定します。',
    highlightCheck: 'チェックを知らせる',
    highlightCheckHint: '攻撃されたキングの周りが赤く光ります。',
    premove: 'プリムーブを許可',
    premoveHint: '相手の番に先に指すと、相手が指した直後に実行されます。',
    evalBarInGame: '対局中に評価バーを表示',
    evalBarInGameHint: 'おすすめしません。評価を見ながら指すと、自分で判断する力がつきません。',
    animationSpeed: 'アニメーション速度',
    animationInstant: '即時',
    effects: '視覚効果',
    effectsHint: '画面がカクつくときは効果を減らしましょう。',
    effectsHigh: '華やかに',
    effectsLow: '軽快に',
    effectsDetail:
      '華やかモードでは、影、反射、3Dの接地影が付きます。軽快モードではすべてオフ。アプリは同じで、より簡素でずっと軽くなります。',
    sound: '音',
    soundEffects: '効果音',
    soundEffectsHint: '移動、駒取り、チェックで音が変わります。',
    haptics: '振動',
    hapticsHint: '移動、駒取り、チェックメイトで振動します。',
    voiceEnabled: '音声解説',
    voiceEnabledHint: 'レッスンと解析で、コーチが説明を読み上げます。',
    volume: '音量',
    speechEngine: '音声エンジン',
    engineNeural: 'ニューラル音声（おすすめ）',
    engineSystem: 'ブラウザーの音声',
    engineHint:
      'ニューラル音声は自分のサーバーで作られ、第三者は関わりません。より自然ですが、少し遅れて始まります。',
    neuralVoice: 'ニューラル音声',
    neuralVoiceFirst: '最初に使える音声',
    browserVoiceFallback: 'ブラウザーの音声（予備）',
    voiceSelect: '声',
    systemDefaultVoice: 'システム標準の音声',
    voiceOnline: '（オンライン）',
    noVoices: 'この言語の音声がありません。システム設定から入れてください。',
    voiceRate: '話す速さ',
    voicePitch: '声の高さ',
    announceMoves: 'すべての手を読み上げる',
    announceMovesHint: '手を読み上げます。画面を見ずに指すときに便利です。',
    testVoice: '声を試す',
    testVoiceNeural: 'ニューラル音声',
    testVoiceBrowser: 'ブラウザーの音声',
    neuralUnavailable: '自然な音声が使えないため、端末の音声で読んでいます。',
    language: '言語',
    languageHint: '画面の言語です。レッスンと解説はフランス語か英語のままです。',
    languageGroupLabel: '表示言語',
    languageCoverage: 'フランス語と英語は完全です。ほかの言語では、未訳の部分が英語で出ます。',
    account: 'アカウント',
    reset: '初期設定に戻す',
    resetConfirm: 'すべての設定を初期化しますか？',
    preview: 'ライブプレビュー',
    previewHint: 'マス「{damier}」、駒「{pieces}」。駒をクリックすると動ける先が見えます。',
  },

  editor: {
    emptySquare: '{c}、空き',
    pieces: {
      wp: '白のポーン',
      wn: '白のナイト',
      wb: '白のビショップ',
      wr: '白のルーク',
      wq: '白のクイーン',
      wk: '白のキング',
      bp: '黒のポーン',
      bn: '黒のナイト',
      bb: '黒のビショップ',
      br: '黒のルーク',
      bq: '黒のクイーン',
      bk: '黒のキング',
    },
    legalMoves: '合法手 {n}通り。',
    legalMovesOne: '合法手 {n}通り。',
    title: '局面エディター',
    hint: 'ほかで見た局面を再現して、分析したり対局したりできます。',
    needAKing: '両方の色のキングが必要です。',
    oneKingEach: 'キングは各色1つだけです。',
    pawnOnEdge: 'ポーンは最初と最後の段には置けません。',
    impossible: 'ありえない局面：キングがすでに取られる状態です。',
    incomplete: '局面が未完成です。',
    startingPosition: '初期局面',
    analyseThis: 'この局面を分析',
    playVsComputer: 'コンピューターと対局',
    pieceToPlace: '置く駒',
    fenAria: 'FEN 形式の局面',
  },

  board: {
    arrowExplanation: '{coup}の解説',
    title: '電子ボード',
    hint: '自分の盤で指すと、対局がついてきます。',
    connect: '電子ボードを接続',
    promotionOn: '{case}で昇格：どの駒にしますか？',
    pieceQueen: 'クイーン',
    pieceRook: 'ルーク',
    pieceBishop: 'ビショップ',
    pieceKnight: 'ナイト',
    pieceKing: 'キング',
    piecePawn: 'ポーン',
    disconnect: '切断',
    upsideDown: '盤が逆向きですが、対応済みなのでそのままで大丈夫です。',
    noLeds: 'この盤にはライトがないため、直すマスをここに表示します。',
    toFix: '直すマス',
    pieceInHand: '手に持った駒',
    ready: '準備完了',
  },

  explain: {
    seeOnBoard: '「{terme}」を盤上で見る',
    noExplanation: '「{cle}」の説明はありません。まだこのアプリでは名前を付けられないケースです。',
    yourGamesBefore: '対局数：',
    yourGamesAfter: '局、得点率',
    pointsScored: '%。',
    endedThusBefore: 'この終わり方をした対局：',
    endedThusMiddle: '局、うち',
    wonSuffix: '勝。',
    wonSuffixOne: '勝。',
    definingMoves: 'このオープニングを決める手',
    youPlayedItBefore: '指した回数：',
    youPlayedItAfter: '回、うち',
    inGlossary: '「{terme}」を用語集で見る',
    readingBook: 'オープニング集を読み込み中…',
    notInBook: 'このオープニングは収録されていません。名前は保存された対局のものです。',
    withWhite: '白番{n}回、得点率',
    exploreOpening: 'このオープニングを調べる',
  },

  homeIn: {
    seeTheMap: 'マップを見る',
    hello: 'こんにちは、{pseudo}さん',
    startCareer: 'キャリアを始める',
    reviewPath: '歩んだ道を見直す',
    start: '始める',
    analyseAGame: '対局を解析する',
  },

  chemin: {
    rankPoints: '{rang} · {xp}点',
    nextRankAt: '{seuil}で{rang}',
    topRank: '最高ランク',
    rankAria: 'キャリアの位：{rang}、{xp}点。キャリアを見る',
    tierOf: 'あなたの段階 · {n} / {total}',
    tierUnknown: 'あなたの段階',
    tierBoundsTop: '{min}以上',
    estimatedAt: '推定{elo}',
    tierAria: '{total}段階中{n}、次まで{pct}%',
    whatCostsPoints: '点を失う原因',
    noLevelTitle: '今のレベルは？',
    noLevelText: '{n}局面で、{total}段階のどこにいるか、何を練習すべきかがわかります。',
    takeTest: 'レベルテストを受ける',
    nextStep: '次のステップ・第{n}章（全{total}章）',
    chaptersAria: '第{n}章（全{total}章）',
    stepDone: '完了',
    duelAgainst: '{adversaire}との対決',
    continue: '続ける',
    careerDone: 'キャリア達成',
    careerBlurb: '全{n}章、最初の一手から最初の快勝まで。',
    daily: '今日の挑戦',
    dailyTodo: '未完了',
    dailyDone: '正解',
    dailyTodoHint: '1局面 · 挑戦',
    dailyDoneHint: '今日 {xp} / {total}点',
    streak: '連続正解',
    days: '{n}日',
    daysOne: '{n}日',
    alsoForYou: 'こちらもおすすめ',
    reviewLastGame: '最後の対局を振り返る',
    reviewLastGameAgainst: '{adversaire} との対局を見直す',
  },

  daily: {
    pointsOf: '{n} / {total} ポイント',
    title: '今日',
    questsDone: 'クエスト：{faites} / {total} · {xp} / {max} ポイント · 次の局面は真夜中に届きます',
    oneQuestDone:
      'クエスト：{faites} / {total} · {xp} / {max} ポイント · 次の局面は真夜中に届きます',
    drawing: '今日の局面を選んでいます…',
    unavailable: '今日のチャレンジは利用できません。問題がまだ読み込まれていない可能性があります。',
    hint: 'あなたのレベルの共通問題と三つのクエスト。真夜中まで。',
    doneToday: '今日のチャレンジ完了',
    harder: 'もっと難しく：',
    otherQuests: '今日のほかのクエスト',
    pointsAria: '今日のポイント',
    collapse: '今日のチャレンジを閉じる',
    done: 'チャレンジ完了',
    findTheMove: '勝ちにつながる手を見つける',
    tierLevel: '{tranche} · レベル {cote}',
    levelOnly: 'レベル {cote}',
    comeBackTomorrow: ' · また明日',
    onePosition: ' · 一局面だけ',
    needsAccount: '今日のチャレンジにはアカウントが必要です。無料で広告もありません。',
    needsAccountHint:
      '全員に同じ問題で、連続記録に数えられます。アカウントがないと記録できません。対局、学習、解析はアカウントなしで使えます。',
  },

  auth: {
    signIn: 'ログイン',
    signUp: 'アカウントを作成',
    username: 'ユーザー名',
    email: 'メールアドレス',
    password: 'パスワード',
    passwordConfirm: 'パスワードの確認',
    submitSignIn: 'ログイン',
    submitSignUp: 'アカウントを作る',
    noAccount: 'アカウントはまだですか？',
    hasAccount: 'すでに登録済みですか？',
    orGuest: 'またはアカウントなしで続ける',
    emailOptional: '任意——パスワードの再発行にだけ使います',
    usernameHint: '3〜20文字：英数字、ハイフン、アンダースコア。',
    passwordHint: '8文字以上。',
    signInTitle: 'おかえりなさい',
    signUpTitle: '**Le Coup Parfait** に参加',
    signInBlurb: 'レート、対局、進み具合の続きから。',
    signUpBlurb: 'ユーザー名とパスワードだけ。ずっと無料です。',
    usernameHintLong: '3〜20文字：英字、数字、ハイフン、アンダースコア。',
    passwordHintLong: '8文字以上。記号よりも長さが大切です。',
    forgotPassword: 'パスワードを忘れましたか？',
    emailHint: '任意。パスワードの復旧にだけ使い、誰にも渡しません。',
    emailHintNoMail:
      '任意で、今は使われません。このサーバーはまだメールを送れないため、パスワードを忘れると再設定できません。覚えやすいものを選んでください。',
    trySuggestion: '「{pseudo}」はいかがですか',
    continueWithout: 'またはアカウントなしで続ける →',
    whatAccountAdds:
      '対局、学習、パズル、解析はアカウントなしで使えます。アカウントがあれば、キャリア、解析の保存、今日の挑戦、連続記録、レーティング、履歴が加わります。',
    invitesYou: '{pseudo}さんから対局の招待です',
    pickNameAndPlay: '名前を決めて対局へ。アカウントは不要です。',
    yourName: 'あなたの名前',
    play: '対局',
    orSignUpBelow:
      'または下でアカウントを作成。{pseudo} が友達リストに入り、レーティングも対局ごとに残ります。',
    gameFailed: '対局を開始できませんでした。',
    serverUnreachable: 'サーバーに接続できません。',
    accountsUnreachable:
      'アカウントのサービスに接続できません。アカウントなしで対局を続けられます。',
    welcome: 'ようこそ、{pseudo}さん。',
    welcomeBack: 'おかえりなさい、{pseudo}さん。',
    language: '言語',
    languageHint:
      'アカウントの言語です。ログインしたどの端末でも同じになり、設定でいつでも変えられます。',
    welcomeHint: 'アカウントができました。いくつか設定したら対局です。',
    skipAll: 'スキップして後で設定',
    nothingFinal: 'すべて設定とプロフィールにあります。いつでも変えられます。',
    avatarTitle: 'あなたのアバターです',
    avatarHint: '初日から見分けられるよう、ランダムに選びました。好みでなければ別のものをタップ。',
    avatarYours: 'あなたのアバター',
    avatarPick: 'このアバターを選ぶ',
    avatarFailed: '変更できませんでした。',
    levelTitle: 'だいたいどのくらいの強さですか？',
    levelHint: '最初におすすめする相手が決まります。レーティングは対局で得られます。',
    levelBeginner: '始めたばかり',
    levelBeginnerHint: 'これから知るところ、またはルールだけ知っている。',
    levelCasual: 'たまに指す',
    levelCasualHint: '家族や友だちと。勉強はしていない。',
    levelRegular: 'よく指す',
    levelRegularHint: 'オンラインで2局に1局ほど勝つ。',
    levelClub: 'クラブで指している',
    levelClubHint: 'オープニングを知り、よくある戦術が見える。',
    levelStrong: '強いほう',
    levelStrongHint: '公式レーティングか、オンラインで同等の力がある。',
    eloTitle: 'Eloはいくつですか？',
    eloHint: 'わかれば連盟や他サイトの値を。最初の相手を決めるだけです。',
    eloField: '自分のElo',
    orPlaceYourself: 'またはおおよそで選ぶ',
    orYourRating: 'またはElo：',
    yourEloAria: 'あなたの Elo レーティング',
    dontKnow: 'わからないので測る',
    dontKnowHint: '12の局面、6分。レーティングは変わりません。',
    firstOpponentBefore: '最初の相手：',
    firstOpponentLevel: 'レベル {niveau}',
    firstOpponentElo: '約 {elo} Elo',
    firstOpponentAfter: '{paliers}段階すべてをスライダーで選べます。',
    themeTitle: '雰囲気を選ぶ',
    themeHint: '変更はすぐ反映されます。「コントラスト」は強い日差しや疲れた目に。',
    coachTitle: 'コーチに付き添ってもらいますか？',
    coachHint: '一手ごとに、その価値、ほかに指せた手、その理由を伝えます。',
    coachCommentaryHint: '始めたばかりの人におすすめ。対局中にワンクリックで消せます。',
    coachVoice: '解説を読み上げる',
    coachVoiceHint: '盤から目を離さずにすみます。消音中は鳴りません。',
    notificationsTitle: '友達からの招待をお知らせ',
    notificationsHint:
      '招待は5分で期限切れになります。通知がないと逃してしまいます。ほかには何も送りません。',
    notificationsOn: 'この端末で有効です。',
    notificationsEnable: '通知をオンにする',
    notificationsRefused:
      'ブラウザーがこのサイトの通知を拒否しています。アドレスの横で許可できます。',
    installManualTitle: 'ホーム画面に置く',
    installManualHint:
      'ブラウザーの共有ボタンから「ホーム画面に追加」をタップ。iPhoneとiPadでは通知も使えるようになります。',
    installNoStore:
      'ストアからのダウンロードは不要です。同じサイトが、ほかのアプリの隣に並びます。',
    installTitle: 'アプリをインストール',
    installHint: 'ホーム画面のアイコンから全画面で。ストアでのダウンロードは不要です。',
    install: 'インストール',
    installDone: '完了です。またはブラウザーのメニューから行えます。',
    errors: {
      usernameTaken: 'そのユーザー名はすでに使われています。',
      invalidCredentials: 'ユーザー名かパスワードが違います。',
      weakPassword: 'パスワードが短すぎます（8文字以上）。',
      invalidUsername: '無効な名前です：3〜20文字の英数字。',
      usernameTooShort: 'ユーザー名が短すぎます。3文字以上にしてください。',
      usernameTooLong: 'ユーザー名が長すぎます。20文字までです。',
      usernameCharacters:
        'ユーザー名に空白やアクセント記号は使えません。プロフィールのアドレスにもなるためです。英字、数字、ハイフン、下線だけです。',
      linkExpired: 'このリンクは期限切れか、無効です。新しいリンクを請求してください。',
      emailTaken: 'そのアドレスはすでに使われています。',
      generic: '問題が起きました。もう一度お試しください。',
    },
    google: {
      button: 'Googleで続ける',
      or: 'または',
      expired: '時間切れです。「Googleで続ける」からやり直してください。',
      alreadyUsed: 'この Google アカウントは、すでにこのサイトの別のアカウントと連携しています。',
      failCancelled: 'Googleログインを取り消しました。',
      failRefused: 'Googleで本人確認ができませんでした。もう一度お試しください。',
      failUnavailable: 'このサーバーでは Google でのログインを提供していません。',
      failKnownEmail:
        'この Google アカウントのアドレスは、すでにこのサイトのアカウントで使われており、連携できません。ユーザー名でログインしてください。',
      chooseTitle: 'あとはユーザー名だけ',
      chooseHello: 'こんにちは、{nom}さん！',
      chooseBlurb:
        'Googleアカウントを確認しました。対局やランキングに表示する名前を選んでください。',
      chooseSubmit: 'アカウントを作る',
      chooseExpired: 'この登録は期限切れです。',
      chooseRestart: 'Google でやり直す',
      mergeTitle: 'すでにアカウントがありますか？',
      mergeBlurb:
        'アカウント「{pseudo}」が、すでに Google アカウントのアドレスを使っています。あなたのものなら、そのパスワードを入力してください。以後は Google でログインできます。',
      mergeSubmit: '自分のアカウントに連携',
      mergeOtherQuestion: 'あなたのアカウントではない？',
      mergeOtherLink: '新しく作成',
      mergeWrongPassword: 'このアカウントのパスワードではありません。',
      mergeDone:
        'Google をアカウント {pseudo} に連携しました。これからは Google でログインできます。',
      link: 'Googleアカウントを連携',
      linked: 'Googleログインが有効です',
      linkedNow: 'Google アカウントを連携しました。これからは Google でログインできます。',
      linkedElsewhere:
        'この Google アカウントは、すでにこのサイトの別のアカウントと連携しています。',
      noPasswordDelete:
        'このアカウントは Google で作成され、パスワードがありません。確認にはユーザー名だけで十分です。',
    },
  },

  about: {
    licence: '自由ソフトウェア · AGPL-3.0',
    title: 'Le Coup Parfait について',
    whatBefore: 'Le Coup Parfait は、指すためだけでなく',
    whatStrong: '学ぶ',
    whatAfter:
      'ためのチェスのプラットフォームです。違いはひとつ。間違えたとき、数字を見せるだけでなく、何を見落としたかをチェスプレーヤーの言葉で伝えます。',
    freeTitle: '無料の理由',
    free1:
      'ここには高くつくものがないからです。エンジンの Stockfish は自由で無料。オープニングとパズルのデータは Lichess が提供するパブリックドメイン。駒と音は自由なライセンス。音声はこのサーバーで動く自由なモデルか、お使いのOSのもので、有料サービスは通りません。',
    free2:
      '残るのはホスティングだけで、このアプリは控えめなマシンで動くように作られています。有料機能も、定額制も、1日の制限もありません。今後の予定もありません。',
    dataTitle: 'データの扱い',
    data1:
      '追跡も、広告も、アクセス解析もありません。フォントはこのサーバーから配信します。IPアドレスをよそへ渡さないためです。それでも外に出るもの（Lichess のテーブルベースに送るエンドゲーム、対局の取り込み、AIアシスタント、通知）は使ったときだけで、詳細はプライバシーポリシーにあります。',
    data2:
      '設定はブラウザーに保存されます。アカウントを作ると、ユーザー名、パスワードのハッシュ、レーティング、対局、進み具合を保存します。メールアドレスは任意で、忘れたパスワードの再設定にだけ使います。アカウントはいつでも削除できます。',
    privacyLink: 'プライバシーポリシーを読む',
    howTitle: 'しくみ',
    how1: '2つのエンジンが協力します。ブラウザーでは WebAssembly 版の Stockfish が毎手すぐに意見を出し、どこにも何も送りません。サーバーではネイティブ版が全力で対局全体を解析します。',
    how2Before: '解説は言語モデルではなく、',
    how2Strong: '幾何学的アナライザー',
    how2After:
      'が書いています。このプロジェクトのために作られ、盤上のフォーク、ピン、スキュア、パスポーン、アウトポストなど約40のモチーフを見分けて文章にします。だから内容はいつも盤上で確かめられ、同じ局面なら必ず同じ解説になります。',
    selfHostTitle: '自分でホストする',
    selfHostBefore: 'コードは AGPL です。ダウンロードも、変更も、自宅での実行もできます。',
    selfHostAfter:
      'だけで動きます。むしろそれが想定した使い方です。自分と友だちのための、誰にも頼らない場所を。',
    numbersTitle: '数字で見る',
    openings: '名前のあるオープニング',
    puzzles: 'タクティクスのパズル',
    lessons: 'ガイドつきレッスン',
    levels: '対戦相手のレベル',
    personalities: '個性、それぞれの棋風',
    chapters: 'キャリアの章',
    words: 'やさしく説明した用語',
    tablebases: '駒まで：完璧なエンドゲーム',
    credits: '使用リソースのクレジットとライセンス',
  },

  lesson: {
    stepOf: 'ステップ {n} / {total}',
    wrongMove: '想定の手ではありません。もう一度どうぞ。',
    cannotShow: 'ここではその手を示せません。',
    notFound: 'レッスンが見つかりません',
    notFoundHint: 'このレッスンは存在しないか、名前が変わりました。',
    backToCurriculum: '課程に戻る',
    yourTurn: 'あなたの番です。',
    coach: 'コーチ',
    muteCoach: 'コーチを消音',
    unmuteCoach: 'コーチの声をオン',
    replay: 'もう一度聞く',
    previous: '前へ',
    nextLesson: '次のレッスン',
    replayStep: 'このステップをやり直す',
    trapBrief: '始める前に',
    trapOpening: 'オープニング',
    trapSide: 'あなたの色',
    trapSideWhite: '白で指します',
    trapSideBlack: '黒で指します',
    trapRisk: '相手が乗ってこないとき',
    trapTheme: 'テーマ',
    trapLength: '{minutes}分 · {steps}ステップ',
    trapDiscover: '学ぶ',
    trapDiscoverHint: 'コーチが一手ずつ解説',
    trapResume: '再開',
    trapResumeHint: 'ステップ{n}まで進んでいます',
    trapRevise: '復習',
    trapReviseHint: 'ヒントなしで手順を再現',
    trapVerified: '手順は一手ずつ確認済み',
    trapBackToBrief: '概要に戻る',
    revisionBadge: '復習',
    revisionSilent: 'コーチは黙っています。記憶だけで手順を指しましょう。',
    revisionWatch: '見ていてください。この手は自動で進みます。',
  },

  lessonNew: {
    appendixHeading: '付録',
    appendixInline: '付録',
  },

  lessonExtra: {
    theMoveWas: '正解は {coup}。続けるにはその手を指してください。',
    showMe: '見せて',
    finish: '終了',
    carryOn: '続ける',
  },

  arena: {
    soloTitle: 'コンピューターとのトーナメント',
    howMany: '対戦相手の人数',
    opponentsCount: '対戦相手{n}人',
    gamesToPlay: '残り{n}局',
    theirStrength: '相手の強さ',
    level: 'レベル',
    randomRange: '相手は約{min}から{max} Eloの間で選ばれます。',
    sameStrength: '相手は全員{elo} Elo前後です。',
    opponentMissing: '相手が見つかりません。',
    roundOf: '第{n}回戦（全{total}回戦）',
    rankOf: '{total}人中{rang}位。ポイント：{points}。',
    rankOfOne: '{total}人中{rang}位。ポイント：{points}。',
    newTournament: '新しいトーナメント',
    standings: '順位表',
    eloGamesPlayed: '{elo} Elo · 対局数：{n}',
    eloOneGamePlayed: '{elo} Elo · 対局数：{n}',
    yourRound: '第{n}回戦 · あなたの対局',
    youPlay: '{elo} Elo · あなたは{couleur}',
    round: '第{n}回戦',
    back: '← トーナメント一覧へ',
    onlyHuman: '人間はあなただけです。各相手と1局ずつ指し、順位はポイントで決まります。',
    levelHint: 'レベルは目安です。ランダムでは、その前後から相手を選びます。',
    variedStrengths: 'さまざまな強さ',
    sameLevel: '全員同じレベル',
    aroundLevel: 'このレベル前後',
    composeField: '相手をそろえる',
    recompose: '相手をもう一度そろえてください。',
    yourTournament: 'あなたのトーナメント',
    youWin: 'トーナメント優勝です。',
    tryStronger: 'もっと強い相手とまたどうぞ。それが上達の道です。',
    fullStandings: '全順位は下に、一局ごとにあります。',
    abandon: 'このトーナメントをやめる',
    playThisGame: 'この対局を指す',
    results: '結果',
    simulatedTitle: '結果はレーティング差による抽選で決めました。対局は行われていません。',
    simulated: 'シミュレーション',
  },

  studies: {
    noChapterShort: '章なし',
    defaultChapterTitle: '第 {n} 章',
    title: '私のスタディ',
    hint: '注釈つきの局面を残せます。オープニング、理解したい対局、終盤のテーマなど。',
    needsAccount: 'スタディにはアカウントが必要です',
    needsAccountHint:
      'スタディはあなたのもので、次回も見つかる必要があるため、だれのものか知る必要があります。',
    createFailed: '作成できませんでした。',
    newTitlePlaceholder: 'スタディの題名：「1.e4 への守り方」',
    newTitleAria: '新しいスタディの題名',
    create: '作成',
    empty:
      'スタディはまだありません。いちばん役立つものから始めましょう。指しているのにまだよくわからないオープニングです。',
    chapters: '章：{n}',
    oneChapter: '章：{n}',
    updatedOn: ' · 更新： ',
    shareable: 'リンクで共有',
    private: '非公開',
    shareableShort: '共有中',
    linkCopied: 'リンクをコピーしました。',
    linkCopiedHint: 'リンクを開いた人がスタディを見られるようになりました。',
    copyRefused: 'コピーが拒否されました。',
    copyRefusedHint: 'アドレスを手で選択してください。',
    notFound: 'スタディが見つかりません',
    notFoundHint: '存在しないか、作者が共有していません。',
    noMoveYet: 'まだ手がありません。',
    noNoteOnMove: 'この手に注釈はありません。',
    copiedShort: 'リンクをコピーしました',
    share: '共有',
    playMoves: '盤で指すと、手が章に加わります。',
    browseMoves: '章の手をたどれます。',
    addChapter: 'まず章を加えてください。章は局面とその続きです。',
    noChapter: 'このスタディにはまだ章がありません。',
    commentedMove: 'この手には注釈があります',
    noteOnStart: '開始局面への注釈',
    noteOnMove: 'この手への注釈',
    notePlaceholder: 'なぜこの手？何を準備している？',
    noteAria: '手の注釈',
    deleteChapter: 'この章を削除',
  },

  reset: {
    incompleteLink: 'リンクが不完全です',
    incompleteLinkHint: 'メールに書かれているリンクを、入力し直さずにそのまま開いてください。',
    askNewLink: '新しいリンクを申請',
    title: '新しいパスワード',
    rule: '8文字以上。ルールはこれだけです。',
    newPassword: '新しいパスワード',
    repeat: 'もう一度入力',
    mismatch: '2つのパスワードが一致しません。',
    failed: '再設定できませんでした。',
    changed: 'パスワードを変更しました。',
    changedHint: '新しいパスワードでログインしてください。',
    serverUnreachable: 'サーバーに接続できません。',
    sessionsClosed:
      '他の端末も含め、すべてのログインが終了します。それぞれで再度ログインが必要です。',
    saving: '保存中…',
    submit: 'パスワードを変更',
  },

  tournament: {
    streakDoubled: '{n}連勝中：ポイント2倍',
    notFound: 'アリーナが見つかりません',
    arenaLine: '{cadence} · {duree}分アリーナ · {debut}',
    notFoundHint: '存在しないか、アドレスが不完全です。',
    allArenas: 'すべてのアリーナ',
    nobodyRegistered: 'まだ誰も登録していません。',
    over: 'アリーナは終了しました。順位は確定です。',
    signIn: 'ログイン',
    signInAfter: 'すると参加できます。順位はログインなしでも見られます。',
    started: 'アリーナは始まっています。参加すると次のラウンドから指せます。',
    startsAt: '{heure}開始。',
    gameRunning: '対局が進行中です。そちらへ移動します。',
    inQueue: '順番待ちです。相手が空きしだい決まります。',
    registered: '登録しました。予定の時刻に始まります。',
    takeABreak: '休憩する',
    paused: '休憩中。ポイントは残ります。',
    scoring:
      '勝ちは2点、引き分けは1点。2連勝目からは点が2倍。だから最後まで優勝のチャンスがあります。',
  },

  watch: {
    freeSeatName: '空席',
    versusWord: '対',
    yourFriend: '友だち',
    join: '参加',
    spectators: '観戦者{n}人',
    spectatorsOne: '観戦者{n}人',
    secondsAgo: '{n}秒前',
    minutesAgo: '{n}分前',
    intro: '進行中の対局、相手を募集中の対局、友達とコンピューターの対局。',
    backToLiveOne: 'ライブに戻る：{n}手遅れ',
    backToLiveMany: 'ライブに戻る：{n}手遅れ',
    noEval: '対局中は評価を表示しません。{raison}振り返りは最後に出ます。',
    noEvalReason: 'チャットで手を教えられてしまうためです。',
    serverDown: '対局サーバーに接続できません',
    serverDownHint: '誰が指しているかわかりません。対局サーバーの動作を確認してください。',
    noFriendPlaying: '今、対局中の友達はいません',
    noFriendPlayingHint: '友だちが対局を始めるとここに出て、一手ずつ観戦できます。',
    seeAllGames: 'すべての対局を見る',
    nobodyPlaying: '今は誰も対局していません',
    nobodyPlayingHint: '始まった対局がここに出て、一手ずつ観戦できます。',
    freeSeat: ' · 空席あり',
    rated: ' · レート戦',
    gameGone:
      '対局が終わったか、20分以上経過しています。ここにはフレンドの最近の対局だけが表示されます。',
    notPlaying: '{pseudo}さんは今対局していません',
    youAreWatching: '観戦中の対局：',
    seeWhoPlays: '対局中の人を見る',
    readOnly: '。観戦のみ：代わりに指すことはできません。',
  },

  entetes: {
    tournois: '今すぐコンピューターと。または、オンラインの人たちとアリーナで。',
  },

  tools: {
    clockBlurb: '2つの時計と加算時間。指したら自分の側をタップ。電子盤につなぐと棋譜も記録します。',
  },

  community: {
    title: 'コミュニティ',
    leaderboardBlurb:
      '誰がどのくらいの強さで指しているか。持ち時間ごとに順位があり、パズルは別に数えます。',
    statsBlurb:
      '対局が語るあなたの指し方。成績の悪いオープニング、合っている持ち時間、調子の悪い時間帯。',
    intro:
      'ほかのプレイヤーと、一緒にすること。比べたり、再会したり、対局があなたの指し方について語ることを見たり。',
  },

  misc: {
    collapse: '閉じる',
    readMore: '続きを読む',
    searchGlossary: '用語や考え方を説明から検索…',
    searchGlossaryAria: '用語集を検索',
    alsoIn: '「{rubrique}」の他のページ',
    glossaryNotOurWord: 'ここでは「{mot}」という言葉は使いません。お探しの用語は{termes}です。',
    glossaryNoMatch: '「{mot}」に一致する用語はありません。',
    loading3d: '3Dを読み込み中…',
    exitFullscreen: '全画面を終了',
    fullscreen: '全画面',
    dailyQuest: '今日のクエスト',
    allQuestsDone: '今日のクエストはすべて完了。次は午前0時に届きます。',
    seeMyDay: '今日の予定を見る',
    backToQuests: 'クエストに戻る',
    opponentThinking: '相手が考えています…',
    yourTurn: 'あなたの手番',
    whiteToMove: '白の手番',
    blackToMove: '黒の手番',
    noRecentGame: 'このアカウントに最近の標準対局はありません。',
    fetchFailed: '取得できませんでした。',
    readingPublic: '公開対局を読み込み中…',
    notSaved: 'これらの対局は保存されません。ページを離れると消えます。',
    wonShort: '勝ち',
    noResult: '結果なし',
    seeAtSource: '元のサイトで対局を見る',
    stopReading: '読み上げを止める',
    listenDefinitionOf: '「{quoi}」の説明を聞く',
    listenDefinition: '説明を聞く',
    threeD: {
      unavailable: 'ここでは3D表示を利用できません',
      interrupted: '3D表示が中断されました',
    },
    yourAccountsElsewhere: '他サイトのアカウント',
    accountsElsewhereHint:
      '分析では、ユーザー名から Chess.com と Lichess の対局を探します。ここに一度登録しておけば十分です。',
    chesscomHandle: 'Chess.comのユーザー名',
    lichessHandle: 'Lichess のユーザー名',
    analyseOneOfThese: 'この中の1局を分析する',
    challengeExpired: '挑戦の期限が切れました。',
    busyPlaying: '対局中です。受けると今の対局から離れます。',
    careerSuffix: 'キャリア',
    nothingYet: 'まだありません。最初のレッスンで{n}獲得できます。',
    whereTheyComeFrom: '獲得の内訳',
    undetailed: '内訳なし',
    footer:
      'Le Coup Parfait：AGPL-3.0 ライセンスのフリーソフトウェア。広告なし、追跡なし、データ販売なし。',
    wholeSection: 'セクション全体を大きく表示',
  },

  quests: {
    column: '8マスを登る',
    left: '今日はあと {n} 件です。',
    leftOne: '今日はあと {n} 件です。',
    doneToast: '+{xp} ポイント',
    doneToastStreak: '+{xp} ポイント · 連続：{jours}',
    daily: '今日のチャレンジを解く',
    dailyAction: '手を探す',
    play: '対局する',
    win: '対局に勝つ',
    threePuzzles: '3問連続で解く',
    threePuzzlesDetail: '1日に3問正解',
    solvePuzzles: '問題を解く',
  },

  last: {
    inProgress: '進行中 {n}',
    hide: '閉じる',
    lastMoveSecondsAgo: '最後の手は{n}秒前',
    lastMoveMinutesAgo: '最後の手は{n}分前',
    readMore: '続きを読む',
    wholeSection: 'セクション全体を大きく表示',
    installTitle: 'Le Coup Parfaitをインストール',
    installIos:
      '共有ボタンをタップし、「ホーム画面に追加」を選びます。iPhone ではこれで通知も使えるようになります。',
    installBlurb: 'ホーム画面にアイコンを追加して全画面で。ストアは不要です。',
    notifyTitle: '友達からの招待をお知らせ',
    notifyBlurb: '招待は5分で期限切れになります。それ以外は送られず、ワンクリックで停止できます。',
    later: 'あとで',
    askWhatToSee: '何を見るべきだった？',
    askWhatThreatens: '相手は今、何を狙っている？',
    askThePlan: 'ここからの作戦は？',
    askWhatToWatch: '何に気をつけるべき？',
    muteCoach: 'コーチを消音',
    unmuteCoach: 'コーチの声をオン',
    seatKept:
      '相手が盤の前で待っていない間は、席が確保されます。相手が待っている場合、持ち時間の半分が過ぎると放棄負けになります。',
    clickOn: 'クリック：',
    train: '練習する',
    board: '盤',
    pointsCount: '{n}ポイント',
    careerWord: 'キャリア',
    careerSuffix2: 'キャリアポイント',
    deadLink: 'このリンクは無効です',
    deadLinkHint: '分析の共有が終わったか、リンクが不完全な可能性があります。',
    howRatingWorks: 'レーティングの計算方法',
    seeThePage: 'ページを見る',
    confirming: '確認中…',
    beforeYouPlay: '指す前に',
    tenSeconds: '10秒、この順番で。',
    theirTurn: '相手の手番です。今のうちに全体を見渡しましょう。',
    whatEachLooksAt: 'それぞれの質問の見どころ',
    whyThisMove: 'なぜこの手？',
    replayMove: 'この手をやり直す',
    ratedShort: ' · レート戦',
    nowYourFriend: '{pseudo}さんと友達になりました。',
    friendRequests: '友達申請{n}件',
    youCanChallenge: '挑戦を申し込めます。',
    oneFriendRequest: '友だち申請が1件',
    online: 'オンライン',
    friendsVsComputer: 'フレンド対コンピューター',
    followGame: '対局を見る →',
    gameInProgress: '進行中の対局',
    liveGameContinues: 'ライブ対局が続いています',
    gameGone:
      '対局が終わったか、20分以上経過しています。ここにはフレンドの最近の対局だけが表示されます。',
    seeWhoPlays: '対局中の人を見る',
    readOnly: '。観戦のみ：代わりに指すことはできません。',
  },

  mail: {
    verifySubject: '{pseudo}さん、アドレスを確認してください',
    hello: '{pseudo}さん、こんにちは。',
    verifyCreated: 'アカウントができました。すぐに対局や学習を始められます。',
    verifyOpenLink: 'あとは次のリンクを開いてアドレスを確認するだけです：',
    verifyValidity:
      'リンクは24時間有効です。確認しなくてもアカウントは使えますが、パスワードを忘れたときにこのアドレスで再設定できません。',
    verifyNoTracking: 'メールマガジンなし、追跡なし、データ販売なし。',
    verifyNotYou: '登録した覚えがない場合は、このメールを無視してください。',
    signature: 'Le Coup Parfait：AGPL-3.0 ライセンスのフリーソフトウェア。',
    resetSubject: 'パスワードの再設定',
    resetAsked:
      'このアカウントのパスワード再設定が申請されました。ご本人の場合は、次のリンクを開いて新しいパスワードを設定してください：',
    resetValidity: 'リンクは1時間有効で、一度だけ使えます。',
    resetNotYou:
      '申請した覚えがない場合は、このメールを無視してください。リンクを開かない限り、パスワードは変わりません。',
  },

  api: {
    deleteAccountAdmin: '管理者アカウントはここからは削除できません。',
    deleteAccountWrongName: 'ユーザー名が一致しません。',
    deleteAccountWrongPassword: 'パスワードが違います。',
    unreadable: 'リクエストを読み取れません。',
    signInRequired: 'ログインが必要です。',
    notFound: '見つかりません。',
    unavailable: '利用できません。',
    actionFailed: '操作できません。',
    saveFailed: '保存できません。',
    accountNotFound: 'アカウントが見つかりません。',
    passwordTooShort: 'パスワードが短すぎます（8文字以上）。',
    gameNotFoundOrRated: '対局が見つからないか、レート対局です。レート対局は消せません。',
    noMoveToAnalyse: '解析する手がありません。',
    gameTooLongAnalysis: '対局が長すぎます（最大300プライ）。',
    tooManyRequests: 'リクエストが多すぎます。数分後にもう一度お試しください。',
    tooManyResends: '再送が多すぎます。数分後にもう一度お試しください。',
    tooManyAttempts: '試行回数が多すぎます。数分後にもう一度お試しください。',
    tooManyInvites: '招待の送信が多すぎます。数分後にもう一度お試しください。',
    noAddressOnFile: '登録されたアドレスがありません。',
    noMailYet: 'このサーバーはまだメールを送れません。',
    nameAndPasswordRequired: 'ユーザー名とパスワードが必要です。',
    accountsDown: 'アカウントのサービスが利用できません。アカウントなしで対局を続けられます。',
    leaderboardDown: 'ランキングは一時的に利用できません。',
    gameNotFound: '対局が見つかりません。',
    notYourTurn: 'あなたの番ではありません。',
    illegalMove: '反則手です。',
    gameFinished: 'この対局は終わっています。',
    gameCorrupt: 'この対局はもう読み込めません。保存された手が壊れています。',
    gameChanged: 'その間に対局が変わりました。指す前に再読み込みしてください。',
    friendUnknownUser: 'この名前の人はいません。',
    friendSelf: '自分と友だちになるのは難しいです。',
    friendAlready: 'すでにつながっています。',
    analysisRefused: '解析サーバーがリクエストを拒否しました。',
    analysisTimeout: '解析が時間切れになりました。',
    analysisUnreachable: '解析サーバーに接続できません。解析はブラウザーで、浅めの深さで続きます。',
    verifyLinkExpired: 'リンクの期限が切れています。プロフィールから新しいものを申請してください。',
    verifyLinkUnknown: 'このリンクに対応するものがありません。すでに使われたのかもしれません。',
    providerRefused: '提供元がリクエストを拒否しました。',
    notInYourList: 'この人はアドレス帳にいません。',
    playerNotFound: 'プレイヤーが見つかりません。',
    dailyUnavailable: '今日の挑戦は利用できません。',
    noPuzzle: 'パズルはまもなく戻ります。少し待ってお試しください。',
    pickAName: 'ユーザー名を選んでください。',
    inviteMatchesNobody: 'この招待リンクは誰のものでもありません。',
    gameNotSaved: '対局は保存されていません。',
    challengeGoneOrExpired: '挑戦が見つからないか、期限切れです。',
    challengeNotFound: '挑戦が見つかりません。',
    chapterNotFound: '章が見つかりません。',
    studyNotFound: 'スタディが見つかりません。',
    requestTooLarge: 'リクエストが大きすぎます。',
    invalidName: '無効な名前です。使えるのは文字、数字、ハイフン、アンダースコアだけです。',
    directoryDown: '名簿が利用できません。',
    gameServerDown: '対局サーバーに接続できません。',
    pushFailed: '送信できませんでした。スマートフォンの設定で通知を確認してください。',
    notificationsUnconfigured: 'このサーバーでは通知が設定されていません。',
    deviceNotSubscribed: 'この端末は登録されていません。',
    gameTooLong: '対局が長すぎます。',
    profilesDown: 'プロフィールのサービスが利用できません。',
    puzzlesDown: 'パズルのサービスが利用できません。',
    statsUnavailable: '統計は利用できません。',
    tournamentNotFound: 'トーナメントが見つかりません。',
    tournamentGoneOrOver: 'トーナメントが見つからないか、終了しています。',
    neuralVoiceUnavailable: 'ニューラル音声は利用できません。',
  },

  motifs: {
    hangingPiece: {
      name: '浮き駒',
      definition: '攻撃されているのに守りが足りない駒。相手はそれを取って駒得できる。',
    },
    fork: {
      name: 'フォーク',
      definition:
        '一つの駒が二つ以上の標的を同時に攻撃すること。一度に救えるのは一つだけなので、もう一方が取れる。',
    },
    pin: {
      name: 'ピン',
      definition:
        '動くと後ろのもっと価値の高い駒がさらされるため、動けない状態。後ろがキングなら、ルール上まったく動けない。',
    },
    skewer: {
      name: 'スキュア',
      definition:
        'ピンの逆で、価値の高い駒が前にいる。逃げるしかなく、逃げれば後ろの駒を見捨てることになる。',
    },
    discoveredAttack: {
      name: 'ディスカバードアタック',
      definition:
        'ある駒が動いて別の駒の筋が開き、突然標的を攻撃する。一手から二つの脅威が生まれる。',
    },
    doubleCheck: {
      name: 'ダブルチェック',
      definition: '二つの駒が同時にチェックをかける。どんな合駒も効かず、キングは動くしかない。',
    },
    removingTheDefender: {
      name: '守り駒の除去',
      definition: '標的を守っている駒を取るか追い払う。次の手で標的が落ちる。',
    },
    overloadedPiece: {
      name: '過負荷の駒',
      definition:
        '一つの駒が二つの守りを同時に担っている状態。片方に気を取らせれば、もう片方が崩れる。',
    },
    trappedPiece: {
      name: '捕まった駒',
      definition: '攻撃され、安全な逃げ場がない駒。まだ取られていなくても、もう失われている。',
    },
    backRankMate: {
      name: 'バックランクメイト',
      definition:
        'キャスリングしたキングが最下段で自分のポーンに閉じ込められている。その段にルークかクイーンが来ればメイト。',
    },
    smotheredMate: {
      name: '窒息メイト',
      definition:
        'キングが自分の駒に完全に囲まれている。こうなるとメイトできるのは駒を飛び越えるナイトだけ。',
    },
    mateIn1: {
      name: '1手メイト',
      definition: 'たった一手で対局が終わる。',
    },
    mateIn2: {
      name: '2手メイト',
      definition: '相手がどう応じても、2手で必ずメイトになる。',
    },
    mateIn3: {
      name: '3手メイト',
      definition: '3手で必ずメイトになる。どんな守りも防げない。',
    },
    mateThreat: {
      name: 'メイトの脅威',
      definition: '何もしなければ、次の手でメイトになる。',
    },
    sacrifice: {
      name: 'サクリファイス',
      definition:
        '攻撃、開いた筋、むき出しのキングなど、別のものを得るためにわざと駒を捨てること。',
    },
    promotion: {
      name: '昇格',
      definition: '最終段に着いたポーンが別の駒に変わる。ほとんどの場合はクイーン。',
    },
    underPromotion: {
      name: 'アンダープロモーション',
      definition:
        'クイーン以外に昇格すること。決定的なチェックのためのナイトや、ステイルメイトを避けるためのルークが多い。',
    },
    enPassant: {
      name: 'アンパッサン',
      definition:
        '2マス進んだポーンを、相手のポーンが1マスだけ進んだものとして取れる。ただし直後の一手だけ。',
    },
    passedPawn: {
      name: 'パスポーン',
      definition:
        '同じファイルにも隣のファイルにも、止められる敵ポーンがいないポーン。エンドゲームでは黄金の価値がある。',
    },
    protectedPassedPawn: {
      name: '守られたパスポーン',
      definition: '別のポーンに支えられたパスポーン。相手はキングでブロックしても負けてしまう。',
    },
    isolatedPawn: {
      name: '孤立ポーン',
      definition:
        '隣のファイルに味方のポーンがいないポーン。ポーンでは守れないので、駒が守ることになる。',
    },
    doubledPawns: {
      name: 'ダブルポーン',
      definition: '同じファイルに並んだ二つのポーン。互いに邪魔をし、進みにくく、守りも弱い。',
    },
    backwardPawn: {
      name: 'バックワードポーン',
      definition:
        '取り残されて隣のポーンが支えられず、進む先のマスも相手に押さえられているポーン。',
    },
    outpost: {
      name: 'アウトポスト',
      definition:
        'ポーンに守られ、敵のポーンが攻撃できない前方のマス。そこに入ったナイトはほぼ無敵。',
    },
    bishopPair: {
      name: 'ビショップペア',
      definition:
        '相手が一つしか持たないのに、自分はビショップを二つ持つこと。全マスをカバーし、開いた局面で恐ろしい力になる。',
    },
    badBishop: {
      name: '悪いビショップ',
      definition: '自分と同じ色のマスに並んだ味方のポーンに閉じ込められたビショップ。',
    },
    openFile: {
      name: 'オープンファイル',
      definition: 'ポーンが一つもないファイル。ルークの高速道路で、ここから敵陣に入り込む。',
    },
    semiOpenFile: {
      name: 'セミオープンファイル',
      definition: '自分のポーンはなく、敵のポーンがあるファイル。攻める標的になる。',
    },
    seventhRank: {
      name: '7段目のルーク',
      definition:
        '7段目（黒なら2段目）のルークはポーンを食べ、キングを閉じ込める。二つ並べばそれだけで勝てることも多い。',
    },
    exposedKing: {
      name: 'むき出しのキング',
      definition:
        'ポーンの盾がなく、周りのマスを相手に押さえられたキング。攻撃はもうそこまで来ている。',
    },
    kingSafety: {
      name: 'キングの安全',
      definition: 'キャスリングして味方のポーンに守られ、開いた筋から離れたキング。',
    },
    development: {
      name: '展開の遅れ',
      definition: 'まだ初期位置にいる駒。序盤の一手ごとに、新しい駒を出したい。',
    },
    centreControl: {
      name: '中央の支配',
      definition: '中央の4マス。ここを握れば対局を動かせる。駒が全方向に効くからだ。',
    },
    oppositeCastling: {
      name: '逆サイドキャスリング',
      definition:
        '両者が反対側にキャスリングした状態。自分のキングを危険にさらさず、ポーンを相手のキングに投げつけられる。激しい対局になる。',
    },
    fianchetto: {
      name: 'フィアンケット',
      definition:
        '進めたポーンの後ろ、b2/g2（または b7/g7）に展開したビショップ。長い対角線を支配する。',
    },
    opposition: {
      name: 'オポジション',
      definition:
        'キングとポーンの終盤で、キングが1マスを挟んで向かい合うこと。手番でない側が優位に立ち、それで対局が決まることも多い。',
    },
    rookBehindPasser: {
      name: 'パスポーンの後ろのルーク',
      definition:
        'タラッシュの法則。ルークはパスポーンの後ろに置く。自分のなら押すため、相手のなら止めるため。',
    },
    wrongBishop: {
      name: '色違いのビショップ',
      definition:
        '端のポーン（a または h）と、昇格マスを支配できないビショップの組み合わせ。ポーンが多くても引き分けになる。',
    },
    kingActivity: {
      name: '活発なキング',
      definition:
        'エンドゲームではキングも攻め駒になる。中央に出すことは、ポーン一つ以上の価値があることも多い。',
    },
    zugzwang: {
      name: 'ツークツワンク',
      definition:
        'どの手も局面を悪くするのに、指さなければならない状態。パスできれば助かるが、それは許されない。',
    },
    blockade: {
      name: 'ブロケード',
      definition: '敵のパスポーンのすぐ前に駒を置いて止めること。最も優れた止め役はナイト。',
    },
    spaceAdvantage: {
      name: 'スペースの優位',
      definition:
        '相手より多くのマスを支配すること。相手の駒は窮屈になり、自分の駒は自由に動ける。',
    },
    xRayAttack: {
      name: 'Xレイ攻撃',
      definition:
        '遠くまで効く駒が、別の駒越しに働くこと。筋が開く前から脅威はすでに存在している。',
    },
  },

  qualites: {
    brilliant: {
      label: '妙手',
      description: '正しいサクリファイス。駒を渡しても、局面が十分に返してくれます。',
    },
    great: {
      label: '唯一の好手',
      description: 'これしかない一手。ほかの手は優位の一部を失いました。',
    },
    best: {
      label: '最善手',
      description: 'エンジンの第一候補。',
    },
    excellent: {
      label: '優秀',
      description: '最善手とほぼ変わらない良さです。',
    },
    good: {
      label: '良い手',
      description: '堅実な手で、ほとんど損がありません。',
    },
    book: {
      label: '定跡手',
      description: 'オープニング理論の手。長く指し継がれています。',
    },
    forced: {
      label: '唯一の合法手',
      description: '合法手はこれだけ。選択の余地はありませんでした。',
    },
    inaccuracy: {
      label: '不正確',
      description: '指せますが少し劣り、優位の一部が消えます。',
    },
    mistake: {
      label: 'ミス',
      description: 'はっきりしたミス。評価が目に見えて動きます。',
    },
    blunder: {
      label: '大悪手',
      description: '一手で駒を失うか、局面を壊しました。',
    },
    miss: {
      label: '見逃し',
      description: '逃したチャンス。勝ちかメイトが手の届く所にありました。',
    },
  },

  bots: {
    novice: {
      devise: 'それ、取っていい？',
      contre:
        '次の手で取り返せる駒を置いておこう。ほぼ毎回食いつく。彼が集めている間に駒を展開すること。彼が忘れるのはまさにそれだ。',
      lore1:
        'シリーズ最初の彫刻で、唯一一度も直されていない。菩提樹にはまだノミの跡が残り、耳は首に対して大きすぎ、全体が前に傾いている。彫刻家は何も直さなかった。前へ進みたがっているような表情は、その不釣り合いから生まれている。',
      lore2:
        '盤上では、取れる駒を見れば取る相手になる。欲張りではなく、信じているからだ。駒がわざと置かれることがあるとは、まだ知らない。あなたの最初の対局の相手であり、あなたと一緒に学んでいく。',
      name: 'ピップ',
      blurb: 'あなたと一緒に学習中。取ってはいけないときでも駒を取りたがる。',
    },
    prudent: {
      devise: 'お先にどうぞ。',
      contre:
        '彼が待っている交換には応じないこと。駒を残し、スペースを取り、第二の戦線を開こう。堅さが続くのは、守る場所が一つだけの間だ。',
      lore1:
        'ひと冬を屋外で過ごした青灰色の花崗岩から削り出された。くぼみに残った苔はそのままだ。首に打ち付けた鉄板が役に立ったことは一度もない。そこまで届いたものが何もないからだ。',
      lore2:
        '早くキャスリングし、誘われれば交換し、危険に見えるものはすべて断る。城壁には、手筋で負けるのではない。ありもしない隙間を40手も探した末の疲れで負けるのだ。',
      name: '城壁',
      blurb: '堅実で辛抱強い。早めにキャスリングし、進んで交換し、危険は冒さない。',
    },
    fonceur: {
      devise: 'あとのことは、あとで。',
      contre:
        '進んでくるポーンから逃げないこと。突いたポーンは、もう守りに戻れない。攻め駒を交換し、中央を押さえれば、攻撃は弱点の列に変わる。',
      lore1:
        '熱すぎる鋳込み、速すぎる冷却。青銅は固まるときにひび割れ、裂け目から今も光が漏れている。彫刻家は失敗作を残した。後の作品のどれにも、耳を伏せ、鼻を広げ、もう駆け出しているこの動きがなかったからだ。',
      lore2:
        '後ろに何を残すかも考えず、あなたのキングへポーンを突いてくる。速い攻めに守りが間に合うことは少ないので、よく決まる。決まらなければ、もう陣形は残っていない。',
      name: '烈火',
      blurb: 'まず攻め、考えるのは後。振り返りもせず、あなたのキングへポーンを突く。',
    },
    tacticien: {
      devise: '今、何を残したか見えた？',
      contre:
        '必要な習慣は一つだけ。彼が指すたびに、何が浮いていて、何が何を狙っているかを見ること。彼は隙を作らない。拾うだけだ。',
      lore1:
        '曇りのある水晶を、きれいな面に切り出したもの。一本のひびが首を貫いている。型の中で生まれた予定外の傷だが、誰もがまずそこに目をやる。',
      lore2:
        '駒を良い場所に置こうとはしない。待っているのだ。守られていない駒、同じ対角線上の二つの駒、一度動きすぎたキング。それを見つける。しかもあなたより先に。健全な局面には特に言うことがない。乱れこそが彼の糧だ。',
      name: '閃光',
      blurb: 'どこにでも手筋を見つける。駒を浮かせたら後悔することになる。',
    },
    positionnel: {
      devise: '急がない。',
      contre:
        '落ち着いて整えさせないこと。早くスペースを取り、展開が終わる前に不均衡を作ろう。整理できない局面は苦手だ。',
      lore1:
        '古色のついた真鍮と濃いローズウッドを、下げ振りに合わせて組んだもの。首の側面に羅針図が彫られているが、その指す方向に従うものは像のどこにもない。旅人ではなく、道具なのだ。',
      lore2:
        '彼は攻めてこない。駒を一つ良くし、また一つ良くし、意味のわからないマスを一つ取る。30手後、あなたは指す手を探し、見つからない。',
      name: '羅針盤',
      blurb: 'ゆっくり指し、駒を一つずつ良くして、気付かないうちに締め上げる。',
    },
    gambiteur: {
      devise: 'どうぞ、取って。',
      contre:
        '受けてもいいが、条件が一つある。テンポを損し始めたら、すぐに駒を返すこと。展開した駒三つとキング前の開いたファイルに対して、余分なポーンは何の価値もない。',
      lore1:
        '燻した樹脂を二度流したもの。輪郭は二重になり、色はわずかにずれ、首の後ろは空気に溶けていく。どこまでが作品なのか、正確に言えた人はいない。自動の切り抜きにもできなかった。',
      lore2:
        '序盤にポーンを、ときには駒を差し出してくる。気前がいいのではない。買っているのは開いた筋と2テンポで、使い道もわかっている。断るのが正しいことも多い。だが、そうする人はめったにいない。',
      name: '蜃気楼',
      blurb: '筋を開くために、序盤で駒を差し出す。受けるなら自己責任で。',
    },
    machine: {
      devise: '付け加えることはない。',
      contre:
        '突ける癖はない。それこそが狙いだ。勝ちたければレベルを下げ、自分の実力を知りたければ最上位のままに。神託に負けても、あなたについて何もわからない。',
      lore1:
        '磨かれた黒曜石。木目も、道具の跡も一つもない。シリーズで唯一まっすぐ前を見ており、唯一の完全な左右対称。どの角度から見ても、ほかより見栄えがすることはない。',
      lore2:
        '偏りも、好みも、調子の悪い日もない。エンジンが見つけた最善手を、過不足なく指す。相手があなたでも、ほかの誰でも同じように。ほかの六人は、少しあなたに似るように力を抑えてある。これだけは違う。',
      name: '神託',
      blurb: '個性も情けもない。毎回最善手。健闘を祈る。',
    },
  },

  niveaux: {
    debutant: '入門',
    apprenti: '見習い',
    club: 'クラブ',
    confirme: '上級',
    fort: '強豪',
    expert: 'エキスパート',
  },

  rangs: {
    poulain: '子馬',
    cavale: '駿馬',
    eclaireur: '斥候',
    francTireur: '狙撃手',
    stratege: '戦略家',
    maitre: '駿馬の達人',
  },

  axes: {
    capture: {
      attire: '駒を取ること',
      repousse: '取れる駒を見送ること',
    },
    check: {
      attire: 'チェックをかけること',
      repousse: 'チェックを避けること',
    },
    pawnPush: {
      attire: 'ポーンを進めること',
      repousse: 'ポーンを動かさないこと',
    },
    development: {
      attire: '駒を展開すること',
      repousse: '展開をおろそかにすること',
    },
    sacrifice: {
      attire: '駒を捨てること',
      repousse: '捨て駒をすべて断ること',
    },
    quiet: {
      attire: '静かな手を指すこと',
      repousse: '決して静かにしないこと',
    },
  },

  glossaire: {
    cadence: {
      name: '持ち時間',
      definition:
        'それぞれのプレーヤーが使える時間。二つの数字で書く。**「3 | 2」は最初に3分、さらに一手指すごとに2秒が加わるという意味**。「5分」のように数字が一つなら、時間は増えない。時間がなくなれば、クイーン一つ分勝っていても負けになる。持ち時間は対局の種類も決め、それぞれに別のレーティングがある。3分未満がバレット、10分までがブリッツ、60分までがラピッド、それ以上がクラシカル。ゆっくり指すほうがずっと早く上達する。',
    },
    increment: {
      name: 'インクリメント',
      definition:
        '一手ごとに戻ってくる秒数で、持ち時間の二つ目の数字。目的は一つ、最後の当たり前の手を指す数秒が足りずに、勝ちの局面で時間切れ負けするのを防ぐこと。2秒のインクリメントなら、30手の対局で途中に1分が戻る。',
    },
    roque: {
      name: 'キャスリング',
      definition:
        '一度に二つの駒を動かせる唯一の手。キングがルークのほうへ2マス進み、ルークがそれを飛び越える。どちらも一度も動いておらず、間のマスは空いていて、キングはチェックされておらず、攻撃されているマスを通ってもいけない。キング側なら小さいキャスリング、クイーン側なら大きいキャスリング。',
    },
    'prise-en-passant': {
      name: 'アンパッサン',
      definition:
        'ポーンが2マス進んで敵のポーンの隣に来たとき、そのポーンは相手が1マスだけ進んだかのように取れる。**直後の一手で**取らなければ、権利は消える。初心者が最も忘れやすいルール。',
    },
    promotion: {
      name: '昇格',
      definition:
        '最終段に着いたポーンは、必ずクイーン、ルーク、ビショップ、ナイトのどれかに変わる。選ぶのは自由で、すでに取られた駒とは関係ない。ほとんどの人がクイーンを選ぶ。ほかに役立つことがあるのはナイトだけで、クイーンにはできない動きをするからだ。',
    },
    'echec-et-mat': {
      name: 'チェックメイト',
      definition:
        'キングが攻撃され、合法手では防げない。逃げることも、攻め駒を取ることも、間に駒を入れることもできない。対局はその場で終わる。これがゲームの唯一の目的で、ほかはすべて手段にすぎない。',
    },
    pat: {
      name: 'ステイルメイト',
      definition:
        '手番の側に**合法手が一つもない**が、キングはチェックされていない。駒の差に関係なく引き分けになる。クイーン一つ分勝っている初心者のよくある落胆であり、負けている側の命綱でもある。',
    },
    'nulle-par-repetition': {
      name: '同形反復による引き分け',
      definition:
        '同じ手番、同じキャスリングの権利で、同じ局面が三回現れると引き分け。負けそうな側がチェックをかけ続けるパーペチュアルチェックで起こることが多い。',
    },
    'regle-des-cinquante': {
      name: '50手ルール',
      definition:
        '双方が50手ずつ、駒取りもポーンの動きもなく指すと引き分け。誰も勝ち方を知らない終盤が永遠に続くのを防ぐ。',
    },
    'valeur-des-pieces': {
      name: '駒の価値',
      definition:
        '世界共通の物差し。ポーン1、ナイトとビショップ3、ルーク5、クイーン9。キングは交換できないので値がない。これは便利な目安であって真理ではない。良い位置のナイトは、閉じ込められたルークより価値があることも多い。',
    },
    'paire-de-fous': {
      name: 'ビショップペア',
      definition:
        '相手が一つしか持たないのに、ビショップを二つ持つこと。一つのビショップは一色のマスしか見られないが、二つなら盤全体をカバーする。その優位はポーン半分ほど、開いた局面ならそれ以上とされる。',
    },
    'mauvais-fou': {
      name: '悪いビショップ',
      definition:
        '自分のポーンが同じ色のマスに並んでしまったビショップ。ポーンを守ることも、越えていくこともできない。3点払ったのに1点の価値しかない駒だ。エンドゲームでは、色違いのビショップがポーン得の局面を引き分けにしてしまう。',
    },
    qualite: {
      name: 'エクスチェンジ',
      definition:
        'ルークとマイナーピースの差で、およそポーン二つ分。「エクスチェンジ得」とは、ビショップかナイトと引き換えにルークを取ること。「エクスチェンジ・サクリファイス」は、より良い局面のためにわざと行う。',
    },
    'pion-passe': {
      name: 'パスポーン',
      definition:
        '敵のポーンがもう止められないポーン。同じファイルにも、両隣のファイルにもいない。昇格を狙うため、相手は見張り続けなければならない。エンドゲームでは、これだけで勝負が決まることも多い。',
    },
    'pions-doubles': {
      name: 'ダブルポーン',
      definition:
        '駒を取った結果、同じ側の二つのポーンが同じファイルに並んだもの。互いに守れず、進みにくい。欠点は本物だが、決定的になることは少ない。一緒に生まれる開いたファイルが埋め合わせてくれることも多い。',
    },
    'pion-isole': {
      name: '孤立ポーン',
      definition:
        '隣のファイルに仲間がいないポーン。ほかのポーンが守ることは二度とできない。エンドゲームでは弱点だが、ミドルゲームではスペースとマスをもたらし、攻め方を知る人には武器になる。',
    },
    ouverture: {
      name: 'オープニング',
      definition:
        '最初の10手から15手。計算するより三つの原則に従う。中央を占め、駒を出し、キングを安全にする。オープニングに名前があるのは、何世紀も研究されてきたからだ。',
    },
    developpement: {
      name: '展開',
      definition:
        '駒を初期位置から、役に立つマスへ動かすこと。後ろに残った駒は、盤上にいても数に入らない。序盤で時間を失うのは、三つの駒で五つの駒と戦うようなものだ。',
    },
    'milieu-de-partie': {
      name: 'ミドルゲーム',
      definition:
        '定跡が終わり、自分で計画を見つける段階。手筋のほとんどはここで生まれ、初心者が問題練習から最も多くを得るのもここだ。',
    },
    finale: {
      name: 'エンドゲーム',
      definition:
        '駒が少なくなり、キングは標的ではなく、中央へ向かう強い駒になる。ミドルゲームの決まりは逆転し、主導権よりも正確さがものを言う。',
    },
    transposition: {
      name: 'トランスポジション',
      definition:
        'いつもと違う手順で、知られた局面にたどり着くこと。だからオープニングは、指した手の順番ではなく、到達した局面で判断される。',
    },
    evaluation: {
      name: '評価値',
      definition:
        'エンジンが付ける点数で、ポーン単位で数える。+1.0は「白がポーン一つ分良い」という意味。プラスなら白、マイナスなら黒が有利。「M3」は3手メイト。ポーン半分に満たない差には意味がない。',
    },
    centipion: {
      name: 'センチポーン',
      definition:
        'ポーンの100分の1で、エンジン内部の単位。「平均損失40センチポーン」とは、最善手と比べて一手あたり平均でポーン0.4個分を失ったということ。',
    },
    precision: {
      name: '精度',
      definition:
        '対局をまとめる割合。指した手が最善手にどれだけ近かったかを示す。生の評価値ではなく勝つ見込みで計算する。勝っている局面でポーンを失うのと、互角の局面で失うのは同じではない。',
    },
    elo: {
      name: 'Elo',
      definition:
        'プレーヤーの強さを表す数字。強い相手に勝てば大きく増え、弱い相手に負ければ同じだけ減る。初心者は400から800ほど、クラブプレーヤーは1600前後、グランドマスターは2500以上。',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Eloをより細かくしたもので、実力の**不確かさ**も追いかける。長く休んだあとはレーティングが速く動く。あなたのことをよく知らないと、仕組み自身がわかっているからだ。ここで使っているのはこれ。',
    },
    zugzwang: {
      name: 'ツークツワンク',
      definition:
        'どの手も局面を悪くするのに、指さなければならない状態。パスできれば損は少ないが、ルールで禁じられている。エンドゲームでよく現れ、これこそが勝つ仕組みになることも多い。',
    },
    initiative: {
      name: 'イニシアチブ',
      definition:
        '対局の主導権を握ること。相手に自分の狙いを進めさせず、こちらの脅威に応じさせる。駒の点数には表れないが、駒得に変わることが多い。',
    },
    tempo: {
      name: 'テンポ',
      definition:
        '時間の単位として見た一手。「テンポを稼ぐ」とは、自分は前進しながら、相手には前進にならない手を指させること。たとえば、駒を展開しながら相手の駒を攻撃する手。',
    },
  },

  paliers: {
    regles: {
      nom: '1局を最後まで指す',
      promesse:
        '駒の動かし方はもう知っている。負ける原因はまだ戦略ではなく、忘れたルールや、勝っているのに決めきれない対局だ。',
      leviers: {
        'les-trois-regles': {
          titre: 'みんなが忘れる3つのルール',
          pourquoi:
            'キャスリング、アンパッサン、プロモーションは、このレベルではほかのすべてを合わせたより多くの対局を決める。アンパッサンを反則だと思うと、ポーンを失い、相手がずるをしたと思い込む。',
        },
        'mater-avec-roi': {
          titre: 'キングとルークでメイト',
          pourquoi:
            'いちばんよく出てくるのに、勝ち方を知らない終盤。大差なのに50手ルールで引き分け、は実際に起こる。10分で防げる。',
        },
        'mater-avec-la': {
          titre: 'ステイルメイトにせずクイーンでメイト',
          pourquoi: 'クイーン得からのステイルメイトは定番の失敗。避ける方法は1つ、いつも同じ。',
        },
        'combien-vaut-chaque': {
          titre: '駒の価値',
          pourquoi:
            '「交換だから」とルークをナイトに換えると、ポーン2つの損。点数は勘ではなく、一度覚えるもの。',
        },
        'reconnaitre-un-mat': {
          titre: '1手メイトを見つける',
          pourquoi:
            '計画を探す前に、そこにあるメイトを見つけること。いちばん早く身につく練習でもある。50局面で、目が勝手に見つける。',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'もう駒をただで渡さない',
      promesse:
        '対局を最後まで指せて、メイトもできる。いま点を失う原因は単純だ。攻撃されているマスに駒を残し、形勢がひっくり返る。',
      leviers: {
        'voir-ce-qui': {
          titre: '取られそうな駒を見る',
          pourquoi:
            'この段階では、対局の多くを決めるのはコンビネーションではなく守りのない駒だ。数百点の価値がある唯一の反射。',
        },
        'la-fourchette-de': {
          titre: 'ナイトのフォーク',
          pourquoi:
            '初心者がいちばん見落とすのがナイトの動きで、罰もいちばん重い。このレベルでは3局に1局をフォークが決める。',
        },
        'les-quatre-mats': {
          titre: 'はまりやすい4つのメイト',
          pourquoi:
            'スカラーズ、フールズ、レガル、シリング。最初の10局で全部食らい、何が起きたか分からない。知っていれば考えずに防げる。',
        },
        'le-mat-du': {
          titre: 'バックランクメイト',
          pourquoi:
            'キャスリングしたキングの前にポーンが3つ、最下段に入るルーク。どのレベルでもいちばん多いメイト。',
        },
        'les-trois-principes': {
          titre: 'オープニングの3原則',
          pourquoi:
            '定跡は不要。ポーンを中央へ、駒を外へ、キングを安全に。この3つで、10手目に負けていることはなくなる。',
        },
      },
    },
    'voir-ladversaire': {
      nom: '相手の準備を見抜く',
      promesse:
        'もう駒をただで渡さない。足を引っぱるのは、自分の手ばかり見て相手の手を見ないこと。いちばん高くつくのは、来るのが見えなかった戦術だ。',
      leviers: {
        'le-clouage': {
          titre: 'ピン',
          pourquoi:
            'キングの前の駒は動けず、だれからも攻撃される。1000点前後で、名前も知らないままいちばん食らうモチーフ。',
        },
        'l-attaque-a': {
          titre: 'ディスカバードアタック',
          pourquoi: '別の駒のラインを開く手。1手で2つの狙い。見たことがなければ防げない。',
        },
        'le-memo-avant': {
          titre: '毎手の前の確認',
          pourquoi:
            '4つの質問、10秒。何が変わったか、何を狙われているか、何を浮かせるか、この手は成り立つか。1000と1300の測れる差がこれ。',
        },
        'le-mat-en': {
          titre: '2手メイト',
          pourquoi: '強制された2手先を読む。計算を教える練習で、メイトのない局面でも役に立つ。',
        },
        'les-quatre-erreurs': {
          titre: 'オープニングの4つの定番ミス',
          pourquoi:
            '早すぎるクイーン、同じ駒を2回、端のポーン、忘れたキャスリング。どの癖も1局につき1テンポの損。',
        },
      },
    },
    'un-plan': {
      nom: '計画を持って指す',
      promesse:
        '戦術は両者の分まで見えている。問題は別だ。取るものがないと何をすべきか分からず、相手のミスを待ってしまう。',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'オープンファイル',
          pourquoi:
            '静かな中盤の最初の問い、ルークはどこへ？ 答えはほぼいつも同じで、ポーンの形から読み取れる。',
        },
        'l-avant-poste': {
          titre: 'アウトポスト',
          pourquoi:
            'どのポーンにも攻撃されないマスのナイトは、位置の悪いルークより価値がある。対局を本当に変える最初の戦略的な考え。',
        },
        'les-enjeux-de': {
          titre: 'オープニングの狙い',
          pourquoi:
            '11手目に何を目指すか分からなければ、10手の定跡は役に立たない。計画は1つのオープニングにつき3文で足りる。',
        },
        'eliminer-le-defenseur': {
          titre: '守りの駒を消す',
          pourquoi: '計画のための戦術。すべてを支える駒を取り除けば、陣形は勝手に崩れる。',
        },
        'la-securite-du': {
          titre: '両者のキングの安全',
          pourquoi:
            '相手のキングをいつ攻めるか、自分のキングがいつ危ないかを知ること。早すぎる攻めは、逃した攻めより高くつく。',
        },
      },
    },
    technique: {
      nom: '勝ち切る、守り切る',
      promesse:
        '計画をもって指し、不意も打たれない。足りないのは技術だ。勝ちの局面が引き分けになり、終盤は勘で指している。',
      leviers: {
        'l-opposition': {
          titre: 'オポジション',
          pourquoi: 'これなしでは、どのポーン終盤も勝てず守れない。1レッスンで覚え、一生使える。',
        },
        'la-regle-du': {
          titre: '正方形のルール',
          pourquoi:
            'キングがポーンに追いつくか、ひと目で分かる。6手の計算の代わりになり、絶対に外れない。',
        },
        'les-finales-objectif': {
          titre: '目標つきの終盤',
          pourquoi:
            '分類された3568局面。目標（勝つ、または引き分けを守る）が示され、コンピューターが最善で守る。この段階でいちばん効く練習。',
        },
        'le-sacrifice-qui': {
          titre: '計算できるサクリファイス',
          pourquoi:
            '1600前後では、見逃すサクリファイスより、悪いサクリファイスのほうが多い。捨てる前に確かめることを学ぶ。',
        },
        'le-roi-devient': {
          titre: 'キングも戦力になる',
          pourquoi: '終盤ではキングが攻める。ここで止まる人は癖でキングを隠し、毎手テンポを失う。',
        },
      },
    },
    prophylaxie: {
      nom: '進む前に防ぐ',
      promesse:
        '技術も計画もある。2200までに足りないのは、自分の狙いだけでなく相手の狙いに対しても指すこと、そして勝ちの対局を二度と落とさないこと。',
      leviers: {
        'les-enfilades-et': {
          titre: 'スキュアとX線攻撃',
          pourquoi:
            '上のレベルでも高くつくモチーフ。駒越しに効くので、時間に追われると確かめにくい。',
        },
        'le-zugzwang': {
          titre: 'ツークツワンク',
          pourquoi:
            '多くの終盤で唯一の勝ち方。相手は指さなければならず、どの手も悪くなる。偶然見つけるものではなく、準備するもの。',
        },
        'relire-ses-propres': {
          titre: '自分の対局を読み返す',
          pourquoi:
            'ここでは一般的なレッスンの効果は小さい。直すべきことは人それぞれで、読める場所は自分の対局だけだ。',
        },
        'les-positions-ou': {
          titre: 'すべてが守られた局面',
          pourquoi:
            '戦略的なサクリファイスと長期の攻め。戦術がないときに残るもの。1900より上の点はそこで取る。',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: '駒を浮かせない',
      consigne:
        '毎手の前に自分の駒を見回しましょう。どれが、何に攻撃されているか。答えが出るまで指しません。',
      aRegarder: '解説が浮き駒の話をするたび、自分のでも相手のでも、テーマが現れています。',
    },
    fourchettes: {
      nom: 'フォーク',
      consigne:
        'ナイトが2つの駒を同時に狙えるマスを探しましょう。自分の駒も相手の駒も。クイーンやポーンもフォークをします。',
      aRegarder: '同じ色のマスにいて、ナイトの一跳びの距離にある駒のペアを見つけましょう。',
    },
    clouages: {
      nom: 'ピンとスキュア',
      consigne:
        '自分の大駒を相手の駒と同じ線に並べ、自分のキングやクイーンの前に駒を並べるのは避けます。',
      aRegarder: '相手のキングとクイーンがいる斜めと縦の線。ピンはそこで生まれます。',
    },
    couloir: {
      nom: '最下段',
      consigne:
        '両方の最下段を見張りましょう。相手側は侵入のため、自分側は閉じ込められないため。早めにキングの逃げ道を。',
      aRegarder: '大駒の交換のたびに、8段目を支配しているのは誰か考えましょう。',
    },
    developpement: {
      nom: 'すべての駒を出す',
      consigne:
        '中央にポーンを1つ、それから毎手新しい駒を。全部が出て、キングが安全になるまで。同じ駒は2度動かしません。',
      aRegarder:
        '10手目に展開した駒を数えましょう。8つなら上出来。4つなら、次回のテーマもこれです。',
    },
    colonnes: {
      nom: 'オープンファイル',
      consigne:
        'ポーンのない縦の線を見つけてルークを置きます。次に2つ目をその後ろに置き、7段目へ侵入します。',
      aRegarder: 'ポーン構造。オープンファイルはもうそこに描かれていて、計算はいりません。',
    },
    'avant-poste': {
      nom: 'アウトポスト',
      consigne:
        '相手のポーンが攻撃できない前方のマスを探し、ナイトを据えます。最後までそこに残ります。',
      aRegarder: '相手の遅れたポーンの前のマスと、相手の構造が完全に手放したマス。',
    },
    'roi-expose': {
      nom: 'キングを攻める',
      consigne:
        '攻める前に、攻め駒と守り駒を数えましょう。3対2なら十分、2対3は決してうまくいきません。',
      aRegarder: 'ポーンの囲い。キングの前にマスが開いた瞬間、テーマが現れます。',
    },
    'pion-passe': {
      nom: 'パスポーン',
      consigne:
        '多数のある側でパスポーンを作り、進め、後ろにルークを置きます。相手のパスポーンはナイトで止めましょう。',
      aRegarder: 'クイーンが消えたら、両翼のポーンを数えましょう。多いほうが、指すべき側です。',
    },
    'deux-faiblesses': {
      nom: '2つの弱点の原則',
      consigne: 'まず1つ目の弱点を固定し、反対側に2つ目の戦線を開きます。相手は両方を守れません。',
      aRegarder: '両者の孤立ポーン、ダブルポーン、遅れたポーン。固定すべき弱点はこれです。',
    },
  },

  positions: {
    roque: {
      legende:
        '白のキング側キャスリング。キングは e1 から g1 へ行き、h1 のルークがそれを飛び越えて f1 に入る。一手で二つの駒が動く。',
    },
    'prise-en-passant': {
      legende:
        '黒のポーンが、白のポーンをかわそうと2マス進んだところ。それでも白のポーンは取れる。相手が1マスだけ進んだかのように、飛び越えたマスに入る。',
    },
    promotion: {
      legende:
        'ポーンが最終段に着いて変身する。ほとんどはクイーンだが、選ぶのは自由で、ナイトだけが勝ちになることもある。',
    },
    'echec-et-mat': {
      legende:
        'バックランクメイト。黒のキングは自分のポーンに閉じ込められ、ルークが8段目に来る。逃げ道も、合駒も、取る手もない。',
    },
    pat: {
      legende:
        '黒の手番だが、合法手が一つもない。それでもキングはチェックされていない。対局は引き分け。勝ちを自分で手放したのは白のクイーンだ。',
    },
    'pion-passe': {
      legende:
        'もう黒のポーンでは止められない。前にも、隣のファイルにもいない。昇格への道は開けていて、だからこそエンドゲームで価値がある。',
    },
    'pions-doubles': {
      legende:
        '同じファイルに二つのポーン。後ろのポーンが前のポーンを守ることはなく、縦に並んで進むだけ。中央へ向かって取ったときの、よくある代償だ。',
    },
    'pion-isole': {
      legende:
        '隣のファイルに味方のポーンがいない。誰もポーンで守れないので、駒が守るしかない。守りに忙しい駒は、ほかに何もできない。',
    },
    'mauvais-fou': {
      legende:
        'ビショップは白マスを動くのに、前の白マスには自分のポーンが並んでいる。自分の檻の格子越しに外を見ているようなもので、盤の半分は味方にふさがれている。',
    },
    zugzwang: {
      legende:
        '黒が負けるのは局面のせいではなく、指さなければならないからだ。キングをどこに動かしても、白のポーンが通ってしまう。パスできれば助かるのに。',
    },
    'paire-de-fous': {
      legende:
        '一つは白マス、もう一つは黒マスのビショップ。二つ合わせれば、逃れられるマスはない。開いた局面でビショップとナイトより価値があるのはこのためだ。',
    },
    fork: {
      legende:
        '一つの駒で、標的は二つ同時。ナイトがキングにチェックをかけ、ルークも攻撃する。キングが応じれば、次の手でルークが落ちる。',
    },
    pin: {
      legende:
        'ナイトはもう動けない。動けば自分のキングをさらしてしまう。守られないままそこに残り、ゆっくり攻めることができる。',
    },
    skewer: {
      legende:
        'ピンの逆。価値の高い駒が前にいて、チェックから逃げるしかなく、後ろに隠していた駒が取られる。',
    },
    discoveredAttack: {
      legende:
        'ナイトがよけてルークの筋が開き、チェックになる。ナイトはそのついでにクイーンを攻撃する。チェックに応じなければならず、クイーンを救う者はいない。',
    },
    doubleCheck: {
      legende:
        '二つの駒が同時にチェックをかけている。取っても、間に入れても、両方には応じられない。どんな犠牲を払っても、キングが動くしかない。',
    },
    smotheredMate: {
      legende:
        'キングは自分の駒に閉じ込められ、唯一飛び越えられるナイトが隅でメイトにする。そのナイトを取れる駒はない。',
    },
    backRankMate: {
      legende:
        '三つのポーンは一度も動いておらず、キングに逃げ道がない。ルークがその段に来て対局は終わる。初心者同士で最も多いメイトだ。',
    },
    mateIn1: {
      legende:
        '一手で終わり。1手メイトを探すのは、敵のキングに残っていないマスを見る力が最も早く身につく練習だ。',
    },
    removingTheDefender: {
      legende:
        '黒のルークが最下段を守っていた。それを交換させ、取り返したナイトは大事なマスから離れ、二つ目のルークが入り込む。狙うのは標的ではなく、それを守っている駒だ。',
    },
    hangingPiece: {
      legende:
        'ナイトはビショップに攻撃され、誰も守っていない。ただで取れる。毎手、両方の側で最初に探すべき形だ。',
    },
    xRayAttack: {
      legende:
        '二つのルークがファイル越しに向き合っている。間に入る駒は両側から攻撃され、攻撃はその駒を「通り抜ける」。',
    },
    underPromotion: {
      legende:
        'クイーンではなくナイトに昇格する。ここでチェックになるのはナイトだけ。珍しいが、ルールが選択を許しているのは、まさにこういう場合のためだ。',
    },
    opposition: {
      legende:
        'キングが1マスを挟んで向き合い、黒の手番。黒はよけるしかなく、白のキングが前に進む。オポジションは手番でない側のもの。',
    },
    fianchetto: {
      legende:
        'ビショップが、1マス進めたポーンの後ろで長い対角線に陣取る。盤で最も長い筋を押さえ、隣のキャスリングしたキングも守る。',
    },
    outpost: {
      legende:
        '敵陣に入り、ポーンに守られ、どのポーンにも追い払えないナイト。置き場所の悪いルークよりずっと価値がある。',
    },
    openFile: {
      legende:
        'このファイルにはもうポーンがなく、ルークは端から端まで見渡せる。ルークの居場所はここで、敵陣への入口になることも多い。',
    },
    seventhRank: {
      legende:
        'ルークが敵のポーンの並ぶ段に入った。すべてを一度に攻撃し、キングを最下段に閉じ込める。7段目のルークはポーン一つ分の価値があることも多い。',
    },
    protectedPassedPawn: {
      legende:
        '別のポーンに守られたパスポーン。敵のキングは取ることも、離れることもできない。ポーンのエンドゲームで最も決定的な優位だ。',
    },
    rookBehindPasser: {
      legende:
        'ルークが後ろからポーンを押す。ポーンが進むほど味方のルークの利きは広がり、敵のルークは狭くなる。タラッシュの法則、今も有効だ。',
    },
    backwardPawn: {
      legende:
        'c3 のポーンは仲間に取り残され、進めば失われる。味方のポーンが守ることは二度とない。その前のマスは、相手に渡したアウトポストだ。',
    },
  },

  explications: {
    checkmate: {
      titre: 'チェックメイト',
      texte:
        'キングが攻撃され、合法手では防げない。逃げることも、攻め駒を取ることも、間に駒を入れることもできない。対局はその場で終わる。',
      terme: 'チェックメイト',
    },
    stalemate: {
      titre: 'ステイルメイト',
      texte:
        '手番の側に**合法手が一つもない**が、キングはチェックされていない。駒の差がどれだけあっても引き分けになる。統計で注目すべき項目だ。ステイルメイトのほとんどは、相手のキングに逃げ場を残さなかったせいで、終盤に逃した勝ちである。',
      terme: 'ステイルメイト',
    },
    resigned: {
      titre: '投了',
      texte:
        '負けを認め、メイトの前に対局をやめること。経験者同士では最も多い終わり方だ。望みがなくなれば、残り20手を指しても誰も何も学ばない。**ただし、早すぎる投了は高くつく癖だ**。「負け」に見える局面の多くは、同じくらいの相手ならまだ救える。',
    },
    timeout: {
      titre: '時間切れ',
      texte:
        '持ち時間がなくなった。クイーン一つ分勝っていても負けになる。ただし、相手にメイトできる駒が残っていなければ引き分け。**同じ列に時間切れ負けが多いのは、持ち時間が自分の指し方に対して短すぎるしるしだ**。速さが足りないのではない。時間は速く指すことではなく、迷いを減らすことで生まれる。',
      terme: '持ち時間',
    },
    draw: {
      titre: '引き分け',
      texte:
        'どちらも勝たない。合意、同じ局面が三回、駒取りもポーンの前進もない50手、またはメイトできる駒の不足。双方が半ポイントを得る。',
      terme: '同形反復による引き分け',
    },
    abandoned: {
      titre: '相手の離脱',
      texte:
        '一方が対局を終えずに離れ、待ち時間が切れた。結果は局面とルールで決まる。**つまり必ず勝ちになるわけではない**。だからこの行では、対局数と勝ち数を別々に数えている。',
    },
    aborted: {
      titre: '中止',
      texte:
        '手数が少なすぎて、本格的に始まる前に終わった対局。レーティングにもスコアにも影響せず、記録としてここにあるだけ。',
    },
    ultraBullet: {
      titre: 'ウルトラバレット',
      texte:
        '対局全体で30秒未満。チェスというより手さばきの勝負で、読みではなく、見慣れた形と手の速さで指す。',
      terme: '持ち時間',
    },
    bullet: {
      titre: 'バレット',
      texte:
        '一人3分未満。もう読むのではなく、見分けるだけ。問題練習の成果が最も出る持ち時間で、オープニングを覚えるには最も向かない。',
      terme: '持ち時間',
    },
    blitz: {
      titre: 'ブリッツ',
      texte:
        '一人3分から10分。計画を立てるには足りるが、確かめるには足りない。オンラインで最もよく指される持ち時間で、知っていることと実際に指すことの差が最も大きい。',
      terme: '持ち時間',
    },
    rapid: {
      titre: 'ラピッド',
      texte:
        '一人10分から60分。変化を最後まで読む時間がある最初の持ち時間。**最も速く上達するのはここだ**。一局の中に、バレット10局分より多くの考えた決断がある。',
      terme: '持ち時間',
    },
    classical: {
      titre: 'クラシカル',
      texte:
        '一人1時間以上。対面の大会の持ち時間。対局数は少ないが、一局ごとに後から変化を一つずつ分析する。',
      terme: '持ち時間',
    },
    correspondence: {
      titre: '通信対局',
      texte:
        '一手に1日から14日。ほかのことの合間に指し、駒を動かして調べてもよい。エンドゲームを学ぶのに最も向いた形式だ。',
      terme: '持ち時間',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: '簡素で現代的。',
    },
    'pieces-rhos': {
      note: '平塗りの色、パブリックドメイン。',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: '相手の最後の手で何が変わった？',
      comment:
        '空いたマス、開いたライン、これまで狙っていなかったものを狙う駒。どんな手にも必ず意味があります。悪い手でさえも。',
    },
    'qu-est-ce-qu': {
      question: '相手は何を攻めている？',
      comment:
        '自分の駒を見て回りましょう。どれが攻められ、どれが何に守られているか。2回攻められ1回しか守られていない駒は失われます。',
    },
    'qu-est-ce-que-mon': {
      question: '自分の手で何が浮き駒になる？',
      comment:
        '動かす駒は、それまで守っていたものを守れなくなり、移動先のマスが攻められていることもあります。1200以下で最も点を失うミスです。',
    },
    's-il-joue-le': {
      question: '一番嫌な手を指されても耐えられる？',
      comment:
        '調べるのは1手だけ、相手の最も攻撃的な手です。チェック、駒取り、メイトの脅し。それに耐えられれば大丈夫です。',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'ポーンで中央を占める。',
      pourquoi: '中央のポーンはスペースを取り、駒の筋を開き、盤の端の駒の倍のマスを与える。',
      sauf: 'キングズ・インディアンやシシリアンのように遠くから中央を押さえるオープニングは、後で叩くためにわざと譲る。',
    },
    'sors-les-cavaliers-avant': {
      regle: 'ビショップより先にナイトを出す。',
      pourquoi:
        'ナイトの良いマスはほとんどのオープニングで一つだけ、ビショップには三つか四つある。わかっている手を先に指し、選択は後に残す。',
      sauf: 'ビショップが先に出るシステムは、まさにそのために作られている。ロンドン、フィアンケットなど。',
    },
    'ne-bouge-pas-deux': {
      regle: '理由なく同じ駒を二度動かさない。',
      pourquoi:
        '失った一手は、相手に贈った一手。八つの駒を8手で展開すれば、全軍でミドルゲームを迎えられる。',
      sauf: '相手の手がその駒を攻撃し、引くのが一番ましなら、引く。',
    },
    'roque-tot-et-du': {
      regle: '早く、正しい側にキャスリングする。',
      pourquoi:
        '中央のキングは、開いた筋すべての標的になる。キャスリングは一手でキングを安全にし、ルークを働かせる。',
      sauf: '相手がすでに反対側へキャスリングし、ポーンの競争が始まっているなら、標的を与えないためにキングを中央に残してもよい。',
    },
    'ne-sors-pas-la': {
      regle: 'クイーンを早く出しすぎない。',
      pourquoi:
        'クイーンは9点。攻撃する側は必ずテンポを得る。3手目に出たクイーンは、次の10手を逃げて過ごす。',
      sauf: 'すぐに出すことを受け入れるオープニングもある。たとえばスカンジナビアンでは、計画を持って a5 に落ち着く。',
    },
    'ne-pousse-pas-les': {
      regle: '展開が終わる前に端のポーンを突かない。',
      pourquoi: '進んだポーンは戻らない。後ろには、もう誰も守れないマスが残る。',
      sauf: '明らかに時間やスペースを得るなら一手の価値がある。ピンを防ぐ h3、相手の拡張を止める a4 など。',
    },
    'connecte-tes-tours': {
      regle: 'ルークをつなげる。',
      pourquoi: '二つのルークの間に何もなくなれば、展開は完了。勝ちにいってよいという合図だ。',
      sauf: 'ほぼなし。この一覧で最も確かな原則だ。',
    },
    'ne-cherche-pas-le': {
      regle: '4手メイトを狙わない。',
      pourquoi: '学者のメイトとその仲間は、知っている相手には通じず、展開で3テンポ遅れる。',
      sauf: '防ぐためには知っておく必要がある。「オープニングのメイト」の章はそのためにある。',
    },
    'ameliore-ta-pire-piece': {
      regle: '最も悪い駒を良くする。',
      pourquoi: '計画が浮かばないときは「一番働いていない駒はどれか」と問えば、必ず一つ見つかる。',
      sauf: '手筋があるなら、それが先。取れる駒を見逃せば、計画では埋め合わせられない。',
    },
    'les-tours-vont-sur': {
      regle: 'ルークはオープンファイルへ。',
      pourquoi:
        'ルークは遠くまで見えてこそ5点の価値がある。閉じたファイルでは、自分のポーンを眺めているだけだ。',
      sauf: '相手の弱いポーンがいるセミオープンファイルは、どこにも通じないオープンファイルに勝る。',
    },
    'attaque-du-cote-ou': {
      regle: 'スペースの広い側で攻める。',
      pourquoi: 'スペースは進んだポーンで測る。狭い側で攻めるのは、二つの駒で四つに挑むことだ。',
      sauf: '敵のキングがむき出しなら、一対三でも、どこからでも攻めてよい。',
    },
    'avant-d-attaquer-sur': {
      regle: '端で攻める前に、中央を固める。',
      pourquoi:
        '端の攻撃は中央の一手で崩れる。自分のキングのいる場所で筋が開き、攻撃は間に合わない。',
      sauf: 'キャスリングが反対側なら競争になり、原則よりテンポを数えることが大事になる。',
    },
    'n-echange-pas-sans': {
      regle: '何が残るか知らずに交換しない。',
      pourquoi:
        '交換するたびに局面は単純になり、単純になれば駒得の側が有利。それが相手なら、損をする。',
      sauf: '自分のキングを攻めている駒を消す交換は、劣勢でもほとんど常に良い。',
    },
    'deux-faiblesses-valent-mieux': {
      regle: '弱点は一つより二つ。',
      pourquoi:
        '局面が一つの弱点だけで崩れることはほとんどない。反対側にもう一つ作れば、守りは両方をカバーできなくなる。',
      sauf: '最初の弱点だけで今すぐ駒得できるなら、二つ目を探さなくてよい。',
    },
    'regarde-le-coup-le': {
      regle: '指す前に、相手の最も嫌な手を見る。',
      pourquoi:
        'チェックリストの短縮版。相手の最も激しい手を一つ調べるだけで、大悪手のほとんどを防げる。',
      sauf: 'なし。これに例外はない。',
    },
    'quand-tu-as-gagne': {
      regle: '駒得したら単純にする。',
      pourquoi: '空いた盤では一つの駒得が勝負を決める。複雑な局面では、同じ駒が一手で失われる。',
      sauf: '本質的に引き分けのエンドゲームには単純化しない。色違いのビショップや、端の a・h ファイルの孤立ポーンなど。',
    },
    'active-ton-roi': {
      regle: 'キングを働かせる。',
      pourquoi:
        'クイーンがなければ、キングは自由で強い駒になる。後ろに置いたままなら、駒一つ少なく指すのと同じ。',
      sauf: 'クイーンや、互いに二つのルークが残っているうちは、キングは標的だ。',
    },
    'la-tour-se-place': {
      regle: 'ルークはパスポーンの後ろへ。',
      pourquoi:
        '後ろにいれば、ポーンが進むほどルークの利きは広がる。自分のポーンでも相手のポーンでも。前にいれば押し戻される。',
      sauf: '7段目でポーンを取るルークは、この原則より良いことが多い。',
    },
    'cree-un-pion-passe': {
      regle: 'ポーンの多い側でパスポーンを作る。',
      pourquoi: 'ポーン二つ対一つなら、必ずパスポーンができる。エンドゲームで最も機械的な計画だ。',
      sauf: '多数派が敵のキングの側にあるなら、できたパスポーンはその場で止められる。',
    },
    'prends-l-opposition': {
      regle: 'オポジションを取る。',
      pourquoi:
        'キングとポーンのエンドゲームでは、相手をどかせた側が勝つ。オポジションを見れば前もってわかる。',
      sauf: 'ポーンが多い局面は、まずテンポを数えて決まる。オポジションで決まるのは単純な場合だけ。',
    },
    'compte-avant-de-courir': {
      regle: '走る前に数える。',
      pourquoi:
        '正方形の法則か、簡単な数え算。キングがポーンに追いつくか5秒でわかる。どんな直感より確かだ。',
      sauf: '互いに邪魔し合うポーンがいると正方形は崩れる。そのときは本当に読む必要がある。',
    },
    'ne-te-precipite-pas': {
      regle: '急がない。',
      pourquoi:
        '勝っているエンドゲームは、一手ごとに局面を良くして勝つ。勝ちの局面が引き分けになる一番の原因は焦りだ。',
      sauf: '50手ルールがある。何も動かなければ、いつかポーンを進めなければならない。',
    },
    'cherche-le-pat-quand': {
      regle: '負けているときはステイルメイトを探す。',
      pourquoi: '劣勢の側の命綱。相手が勝ったと思っているときほど効く。',
      sauf: 'まだ守れる局面を犠牲にしてまで狙わない。有望な引き分けを、奇跡の引き分けと交換してはいけない。',
    },
    'echange-les-pieces-pas': {
      regle: 'ポーンではなく駒を交換する。',
      pourquoi: 'ポーン得なら、駒の交換は勝ちに近づき、ポーンの交換は勝ちから遠ざかる。',
      sauf: 'ポーンを損しているときは正反対。ポーンを交換し、駒を残す。',
    },
    'un-cavalier-veut-un': {
      regle: 'ナイトはアウトポストを求める。',
      pourquoi:
        '前に進んだマスで、敵のポーンに攻撃されず、自分のポーンに守られている。そこに落ち着いたナイトは動かない。',
      sauf: '大事なものを何も見ていないアウトポストは、ただのきれいなマスだ。',
    },
    'un-fou-veut-des': {
      regle: 'ビショップは開いた対角線を求める。',
      pourquoi: '置くのは簡単、道を開くのが大変。ビショップではなくポーンを動かす。',
      sauf: '局面が開くまで、ポーンの後ろで支えているのもよい。',
    },
    'la-paire-de-fous': {
      regle: 'ビショップペアは開いた局面を好む。',
      pourquoi: '二つで両方の色をカバーする。優位はポーン半分ほどで、局面が開くほど大きくなる。',
      sauf: '閉じた局面では、何も見えないビショップ二つより、良いナイト一つのほうが価値がある。',
    },
    'ne-cree-pas-de': {
      regle: '見返りなしにポーンの弱点を作らない。',
      pourquoi:
        '孤立ポーン、ダブルポーン、バックワードポーンは永遠の標的。動けず、守り続けなければならない。',
      sauf: '孤立ポーンはミドルゲームでスペースとマスをくれる。エンドゲームの欠点を、活動力で支払っている。',
    },
    'les-cases-faibles-se': {
      regle: '弱いマスは悔やむものではなく、取るもの。',
      pourquoi: '敵のポーンがもう守れないマスは、眺めるのではなく駒で占める。',
      sauf: '唯一働いている駒で弱いマスを占めると、その駒まで受け身になることがある。',
    },
    'empeche-avant-de-faire': {
      regle: '進める前に防ぐ。',
      pourquoi:
        'プロフィラクシス。相手のしたいことを見抜き、できなくすること。1900と2200を分ける力だ。',
      sauf: '防いでばかりでは何もできない。自分の計画も必要だ。',
    },
    'le-pion-passe-protege': {
      regle: '守られたパスポーンは長く続く優位。',
      pourquoi: '取られず、見張りが必要で、対局の最後まで敵の駒を一つ縛りつける。',
      sauf: 'それだけでは勝てない。別の場所に二つ目の弱点が必要だ。',
    },
    'une-colonne-se-prend': {
      regle: 'ファイルは二つのルークで取る。',
      pourquoi: '一つ目が占め、二つ目が重なる。こうして開いたファイルが7段目への侵入に変わる。',
      sauf: '侵入するマスを相手が押さえているなら、それを争うまで重ねても意味がない。',
    },
    'les-pions-ne-reviennent': {
      regle: 'ポーンは後戻りしない。',
      pourquoi: '突いた手は取り消せない。だから対局の行方は、駒の位置よりポーンの形がよく語る。',
      sauf: 'なし。これは原則ではなく、ゲームのルールだ。',
    },
    'bloque-le-pion-passe': {
      regle: '相手のパスポーンを止める。できればナイトで。',
      pourquoi: '止められたポーンは昇格できず、止めているナイトは働きを失わない。ルークとは違う。',
      sauf: '止めるより取れるなら、取る。',
    },
    'un-roi-expose-change': {
      regle: 'むき出しのキングはすべての計算を変える。',
      pourquoi:
        '守りのないキングに対しては、駒の点数より、キングを狙う駒の数が大事。直感で犠牲にしてよい唯一の場面だ。',
      sauf: 'むき出しでも守りの堅いキングはよく耐える。何かを捨てる前に、攻め駒と守り駒を数える。',
    },
    'les-roques-opposes-veulent': {
      regle: '反対側のキャスリングでは、駒でなくポーンで攻める。',
      pourquoi:
        '互いに自分の側で攻めるとき、ポーンが進んでも自分のキングは弱くならない。速いほうが勝つ。',
      sauf: '相手の攻めのほうが速ければ、守るしかない。その計算は一手ごとに行う。',
    },
    'echange-le-fou-qui': {
      regle: '攻めている色のマスを守るビショップを交換する。',
      pourquoi: 'キングの周りの黒マスを守る駒を消せば、黒マスに利く自分の駒がすべて急に働き出す。',
      sauf: '攻め合いの競争なら、2テンポを払ってまですることではない。',
    },
    'quand-tu-ne-sais': {
      regle: 'どうすればよいかわからないときは、ポーンを見る。',
      pourquoi:
        'ポーンの形は、どこを攻めるか、スペースはどちらにあるか、どんなエンドゲームになるかを教える。ほかが黙っていても答えてくれる。',
      sauf: 'なし。これは最後のよりどころで、ほかの原則が黙ったときのためにある。',
    },
  },

  fiches: {
    italienne: {
      nom: 'イタリアン・ゲーム',
      alias: 'イタリアン・ゲーム, イタリアン, ジュオコ・ピアノ',
      idee: '最も素直な展開。中央のポーン、ナイト、ビショップと出し、ビショップは f7 をにらむ。黒のキングがキャスリングしていない間、最も弱いマスだ。',
      structure:
        'e4 対 e5 のポーン。誰かが d4 か d5 を指すまで閉じたままの対称な中央。その中央が開く瞬間にすべてが決まる。',
      planBlancs:
        'キャスリングし、c3 と d4 で大きなポーンの中央を作る。できなければゆっくりした形で、d3、Nbd2、Nf1-g3 から、キング側でポーンの攻撃。',
      planNoirs:
        '鏡写しに同じこと、c6 と d5。または ...Nf6 で、より激しいツーナイツ・ディフェンスへ。',
      piege:
        '学者のメイトを期待して Qh5 と指さないこと。黒は展開しながら防ぎ、こちらはクイーンを連れ帰るのに3手使う。',
    },
    espagnole: {
      nom: 'ルイ・ロペス',
      alias: 'ルイ・ロペス, スパニッシュ・ゲーム, スパニッシュ',
      idee: 'ポーンではなく守り手を攻める。b5 のビショップは e5 を取るのではなく、それを守るナイトを無力にする。',
      structure:
        'e4 対 e5 の中央で、白が d3 と c3 で閉じ直すことが多い。ポーンの交換が一度もないまま長く続く対局になる。',
      planBlancs:
        'c3、d3、Nbd2、それからナイトを f1 へ、さらに g3 か e3 へ回す。ゆっくり組み替え、そのあとキング側を攻める。',
      planNoirs:
        'a6 でビショップを追い、d6、Be7、0-0、そして ...b5 と突いてクイーン側のスペースを得る。',
      piege:
        'ノアの方舟。a6、b5、c4 と進むと、黒のポーンが白のビショップを b3 に閉じ込め、そのまま取ってしまう。',
    },
    'deux-cavaliers': {
      nom: 'ツーナイツ・ディフェンス',
      alias: 'ツーナイツ・ディフェンス, ツーナイツ, フェガテッロ, フライドリバー',
      idee: '黒は f7 への脅威を無視して展開する。読みに賭ける指し方で、局面はすぐ激しくなる。',
      structure: 'd4 か d5 が来ればすぐに開く中央。最初の10手では、ポーンより時間が大事だ。',
      planBlancs:
        'すぐ f7 を狙う Ng5 か、穏やかな d4。前者はフェガテッロに、後者は普通の対局になる。',
      planNoirs: 'Ng5 への答えは d5。何より d5 をナイトで取り返さないこと。',
      piege:
        'フェガテッロ。4.Ng5 d5 5.exd5 Nxd5 は 6.Nxf7 Kxf7 7.Qf3+ で負ける。正しい手は 5…Na5 で、ビショップを追い、何も失わない。',
    },
    ecossaise: {
      nom: 'スコッチ・ゲーム',
      alias: 'スコッチ・ゲーム, スコッチ',
      idee: '黒が落ち着く前に、3手目で中央を開く。暗記するものはない。駒は見ればわかるマスへ出ていく。',
      structure: '中央はすぐに開く。白と黒のポーンが d4 で交換され、駒が自由に動ける両陣が残る。',
      planBlancs:
        'd4 をナイトで取り返し、素早く展開して開いたファイルを占める。局面は単純で、罠は少ない。',
      planNoirs: '...Bc5 か ...Nf6 で d4 のナイトを攻め、同じように自由に展開する。',
      piege:
        '4…Bc5 のあと、反射的に Nxc6 と指さないこと。黒は dxc6 と取り返し、c5 のビショップが対角線でとても強くなる。',
    },
    'gambit-roi': {
      nom: 'キングズ・ギャンビット',
      alias: 'キングズ・ギャンビット',
      idee: 'ポーンを一つ捨てて中央をすべて取り、黒のキングへ向かう f ファイルを開く。最もロマンチックで、最も危険なオープニング。',
      structure:
        '白には開いた f ファイル、黒には1ポーンの得、そして危険なほどむき出しの e1-h4 の対角線。',
      planBlancs: 'Nf3、d4、Bc4 から、黒がポーン得を固める前に f ファイルで攻める。',
      planNoirs:
        '頃合いを見てポーンを返し、白のキングを狙う。弱点は g3 のマスと e1 へ向かう対角線。',
      piege:
        '2.f4 exf4 のあと、ルークの行き先を知らずに 3.Nf3 g5 4.h4 と指さないこと。h ファイルは両方に開く。',
    },
    petroff: {
      nom: 'ペトロフ・ディフェンス',
      alias: 'ペトロフ・ディフェンス, ペトロフ, ロシアン・ゲーム',
      idee: '攻撃には対称の攻撃で答える。1.e4 に対する最も堅いオープニングで、引き分けも最も多い。',
      structure:
        '中央のポーンが交換され、ほぼ対称の局面になることが多い。わずかな優位を一つのファイルで争う。',
      planBlancs: 'Nxe5 から d4、または穏やかな Nc3。優位はごくわずかで、生かすには時間がかかる。',
      planNoirs: '3.Nxe5 のあと、e4 を取る前に d6 でナイトを追う。すぐに 3…Nxe4 は絶対にいけない。',
      piege: '3.Nxe5 Nxe4 は 4.Qe2 で駒を失う。黒のナイトは攻撃され、e ファイルが黒の敵になる。',
    },
    philidor: {
      nom: 'フィリドール・ディフェンス',
      alias: 'フィリドール・ディフェンス, フィリドール',
      idee: 'e5 を駒ではなくポーンで支える。堅く、あえて受け身。あとで積極的な計画が必要になる。',
      structure:
        'e5 と d6 の黒ポーンが f8 のビショップを閉じ込める。白は何も払わずにスペースを得る。',
      planBlancs: 'd4 で開き、Nc3、Bc4。黒がビショップの始末をしている間にスペースを生かす。',
      planNoirs:
        'Nf6、Be7、0-0、それから ...c6 と ...d5 で解放を目指す。この突きがなければ窮屈なまま。',
      piege:
        'レガルのメイト。3…d6 4.Bc4 Bg4 5.h3 Bh5 のあと、f3 のナイトを取ると3手メイトを許す。押さえきれないナイトをピンしないこと。',
    },
    sicilienne: {
      nom: 'シシリアン・ディフェンス',
      alias: 'シシリアン・ディフェンス, シシリアン',
      idee: '初手から対称を拒む。黒は端のポーンを中央のポーンと交換し、c ファイルを得る。',
      structure:
        'd4 での交換のあと、白には e4 のポーンと d ファイル、黒には開いた c ファイルと中央の多数派。',
      planBlancs:
        'キング側を攻める。f4、g4、多くは大きいキャスリングをしてポーンを走らせる。競争こそこのオープニングの主題だ。',
      planNoirs:
        '白のキングに向かう c ファイル、...b5 の突き、c4 か d4 のナイト。守る前にテンポを数えること。',
      piege:
        '数えずに b2 のポーンをクイーンで取らないこと。よく閉じ込められ、白はポーン一つで攻撃を手に入れる。',
    },
    najdorf: {
      nom: 'シシリアン・ナイドルフ',
      alias: 'ナイドルフ',
      idee: '何よりも先に a6。白の駒から b5 のマスを奪い、譲歩なしに ...b5 と ...e5 を準備する。',
      structure: '開いた中央、d6 と e6 または e5 の黒ポーン、そして白が狙い続ける d5 の穴。',
      planBlancs:
        'Be3、f3、Qd2、大きいキャスリング、それから g4 と h4。またはすぐに攻める古典的な Bg5。',
      planNoirs:
        '...e5 か ...e6、...b5、そして c ファイルでの反撃。d5 のマスはポーンではなく駒で守る。',
      piege:
        'イングリッシュ・アタックは速い。何もせず g4 と h4 を許せば、キャスリングしたキングは10手で落ちる。',
    },
    francaise: {
      nom: 'フレンチ・ディフェンス',
      alias: 'フレンチ・ディフェンス, フレンチ',
      idee: '次の手で e4 を叩く ...d5 を準備する。知られた欠点は受け入れる。c8 のビショップは長く閉じ込められる。',
      structure:
        'e6-d5 対 e4-d4 のポーンの鎖。e5 のあと固まることが多い。白はキング側のスペース、黒は c ファイルと、攻めるべき根元の d4。',
      planBlancs: 'e5 で閉じ、キングを攻める。f4、Nf3、そして駒を h5 と g5 へ。',
      planNoirs:
        '...c5 で鎖の根元を叩き、c8 のビショップの居場所を見つける。...b6 のあとの b7 か、a6。',
      piege:
        '2.d4 d5 3.Nc3 Nf6 4.e5 のあと、f6 のナイトを行き場なしにしないこと。d7 に下がり、黒の駒組みは息が詰まる。',
    },
    'caro-kann': {
      nom: 'カロ・カン・ディフェンス',
      alias: 'カロ・カン・ディフェンス, カロ・カン',
      idee: '欠点のないフレンチ。e6 ではなく c6 のポーンで ...d5 を準備し、c8 のビショップは対角線を保つ。',
      structure:
        'd5 の黒ポーンが e4 と交換されることが多く、健全な形で弱点がない。エンドゲームは黒に良い。',
      planBlancs:
        'アドバンスは e5 と c4 の突き。エクスチェンジは exd5 とスペース争い。どちらでも、黒が固める前に素早く指す。',
      planNoirs:
        'e6 を指す前に c8 のビショップを f5 か g4 へ出し、きれいに展開してエンドゲームを目指す。',
      piege:
        '2.d4 d5 3.exd5 cxd5 4.Bd3 のあと、Bg4 と応じないこと。f3 で追われ、稼いだばかりのテンポを失う。',
    },
    scandinave: {
      nom: 'スカンジナビアン・ディフェンス',
      alias: 'スカンジナビアン・ディフェンス, スカンジナビアン, センター・カウンター',
      idee: '中央のポーンをすぐに交換し、代わりにクイーンが早く出ることを受け入れる。1.e4 への防御で最も覚えやすい。',
      structure: 'd4 の白ポーン、中央に黒ポーンはなく、a5 か d6 で働く黒のクイーン。',
      planBlancs:
        'Nc3 でクイーンからテンポを稼ぎ、d4、Nf3、Bc4、キャスリング。速い展開こそ優位のすべてだ。',
      planNoirs:
        'クイーンは追われなくなる a5 か d6 へ。それから Nf6、c6、Bf5、e6、キャスリング。計画は毎局同じ。',
      piege:
        '3.Nc3 のあとクイーンを d8 に戻すと、二つのテンポをただで渡す。a5 へ行くなら、Bd2 から Nd5 に気をつけること。',
    },
    pirc: {
      nom: 'ピルツ・ディフェンス',
      alias: 'ピルツ・ディフェンス, ピルツ',
      idee: '白に中央をすべて取らせ、支えきれないほど大きくなったら ...e5 か ...c5 で叩く。',
      structure: 'e4-d4 の大きな白の中央、長い対角線の g7 に黒のビショップ、そして堅い黒のキング。',
      planBlancs:
        'f4 でオーストリアン・アタック、または穏やかな Be2 と 0-0。中央を保つことだけが義務だ。',
      planNoirs:
        'Bg7、0-0、それから白の指し手に応じて ...c5 か ...e5。g7 のビショップが最後に d4 を見るようにする。',
      piege:
        '中央を叩くのを忘れると白が e5 と指し、g7 のビショップは最後まで自分のナイトを眺めることになる。',
    },
    alekhine: {
      nom: 'アリョーヒン・ディフェンス',
      alias: 'アリョーヒン・ディフェンス, アリョーヒン',
      idee: 'e5 を誘い、白のポーンに守らなければならない前進をさせ、...d6 で悩ませる。',
      structure:
        'とても前に出た白ポーン。e5 と d4、c4 まで進むことも多い。広いスペースと、同じ数だけの守るべき点。',
      planBlancs:
        '危険を好むなら e5、d4、c4、f4 の四つのポーン。そうでなければ Nf3、Be2 と穏やかなスペース勝負。',
      planNoirs: '...d6 で e5 を攻め、交換し、白ポーンが後ろに残したマスを利用する。',
      piege: '黒のナイトは最初に三回続けて追われる。進める前に、退くマスをよく数えること。',
    },
    'gambit-dame': {
      nom: 'クイーンズ・ギャンビット',
      alias: 'クイーンズ・ギャンビット',
      idee: '本当のギャンビットではない。黒が c4 を取っても、白は e3 か Qa4 でいつでもポーンを取り返せる。',
      structure: 'c4 と d5 の間の中央の緊張。誰が先に、何で取るかですべてが決まる。',
      planBlancs:
        'Nc3、Nf3、Bg5、e3。展開して緊張を保ち、クイーン側のマイノリティ・アタックはそのあと。',
      planNoirs: 'e6 か c6 で d5 を支えるか、c4 を取り、展開と引き換えに中央を返す。',
      piege:
        'エレファント・トラップ。Bg5 Nbd7 のあと Nxd5 と取ると、Nxd5 Bxd8 Bb4+ で駒を失う。ピンされていない「ピンされた」ポーンを取らないこと。',
    },
    'gambit-dame-accepte': {
      nom: 'クイーンズ・ギャンビット・アクセプテッド',
      alias: 'クイーンズ・ギャンビット・アクセプテッド',
      idee: 'すぐに中央を返して時間を稼ぎ、駒を配置する。黒はポーンを守り続けられないが、それが目的ではない。',
      structure:
        'e3-d4 の白ポーンに対し、黒は c ファイルのどこかにポーン。白には動ける中央、黒には c ファイル。',
      planBlancs:
        'e3 か e4、c4 を取り返し、頃合いを見て d4-d5 と突く。できる孤立ポーンは欠点ではなく武器だ。',
      planNoirs: '...e6、...c5、...Nc6 で d4 を攻める。c8 のビショップは閉じ込められる前に出る。',
      piege: '...b5 で c4 のポーンを守ろうとしないこと。白が a4 と指し、クイーン側の形が崩れる。',
    },
    slave: {
      nom: 'スラブ・ディフェンス',
      alias: 'スラブ・ディフェンス, スラブ',
      idee: 'e6 ではなく c6 で d5 を守る。c8 のビショップの出口が残り、それが普通のクイーンズ・ギャンビットとの違いのすべてだ。',
      structure:
        'c6 と d5 のとても堅いポーン。黒に弱点はないが、...dxc4 か ...e6 を指すまでは動きもない。',
      planBlancs: 'Nf3、Nc3、e3、それから Bd3 と 0-0。その後 e4 で中央を開くことを狙う。',
      planNoirs:
        '...dxc4 に続けて ...Bf5 か ...b5。またはゆっくりした計画で ...e6、...Nbd7、あとから ...dxc4。',
      piege:
        'エクスチェンジの罠。3…c6 4.cxd5 cxd5 のあとは完全な対称で、白に何も残らない。引き分けがほしいときだけ指す。',
    },
    londres: {
      nom: 'ロンドン・システム',
      alias: 'ロンドン・システム, ロンドン',
      idee: '閉じ込めないよう、e3 の前にビショップを出す。システムなので、黒が何を指しても同じ6手。',
      structure:
        'd4 と e3 の白ポーン、d5 の黒ポーン、閉じた中央。勝負は e5 のマスとキング側で決まる。',
      planBlancs:
        'e3、Bd3、Nbd2、c3、それから Ne5 と黒のキングへのゆっくりした攻撃。暗記は不要、理解がすべて。',
      planNoirs:
        '...Nbd7 と ...c5 で e5 を争うか、...Bd6 で f4 のビショップを交換する。このビショップがいなくなれば、システムは鋭さを失う。',
      piege:
        'c8 のビショップが出る前に Bd3 と指さないこと。黒が Bf5 と応じ、最良の攻め駒が交換される。',
    },
    'nimzo-indienne': {
      nom: 'ニムゾ・インディアン・ディフェンス',
      alias: 'ニムゾ・インディアン・ディフェンス, ニムゾ・インディアン, ニムゾ',
      idee: 'c3 のナイトをピンして e4 を防ぐ。黒はビショップをナイトと交換し、白マスの支配を得る。',
      structure:
        '...Bxc3 のあと、白の c ポーンが重なることが多い。ビショップペアに対する弱点だ。対局全体がこの交換から始まる。',
      planBlancs:
        'a3 で交換を強いるか、Qc2 で避ける。それから何としても e4、そして開いた局面でビショップペア。',
      planNoirs:
        'できるだけ長く e4 を防ぎ、重なった c ポーンを固定し、...c5、...d6、...Nc6 と指す。',
      piege:
        'b4 のビショップをただで手放さないこと。a3 を誘うこともポーンを重ねることもなく去れば、黒は無償でペアを失ったことになる。',
    },
    'est-indienne': {
      nom: 'キングズ・インディアン・ディフェンス',
      alias: 'キングズ・インディアン・ディフェンス, キングズ・インディアン',
      idee: '白に中央をすべて取らせ、g7 のビショップの後ろにキャスリングし、...e5 ですべてを爆破する。',
      structure: '大きな白の中央、ポーンの鎖、両翼の戦い。白はクイーン側、黒はキング側。',
      planBlancs:
        'e4、Be2、0-0、それから d5 とクイーン側の c5 の突き。中央を保ち、黒の攻撃を早くから気にしすぎない。',
      planNoirs:
        '...e5、それから ...f5、...g4 と白のキングへポーンを走らせる。1.d4 に対する最も激しいオープニング。',
      piege:
        'd5 で中央が閉じ、まだ ...f5 を指していなければ攻撃に弾がない。競争は始まる前に負けている。',
    },
    grunfeld: {
      nom: 'グリュンフェルト・ディフェンス',
      alias: 'グリュンフェルト・ディフェンス, グリュンフェルト',
      idee: 'キャスリングより先に中央を叩く。黒は中央を譲り、それを駒で攻める。ハイパーモダンの代表的なオープニング。',
      structure:
        'c3-d4-e4 の大きな白ポーンの中央に対し、g7 のビショップと ...c5 のポーン。すべてはこの中央がどれだけ堅いかにかかる。',
      planBlancs: 'e4-d4-c3 と築いて前進する。中央がもてば押しつぶせる。Be3、Nf3、Be2、0-0。',
      planNoirs: '...Bg7、...c5、...Nc6 と d4 への圧力。この対局の主役は g7 のビショップだ。',
      piege:
        '早すぎる時点で d4 のポーンをクイーンで取らないこと。白は2テンポを得て、こちらのキングはまだキャスリングしていない。',
    },
    catalane: {
      nom: 'カタラン・オープニング',
      alias: 'カタラン・オープニング, カタラン',
      idee: 'g2 のビショップが盤を横切って d5 を見つめる。ゆっくりした、危険のない圧力で、計画なしに受けるのはとても難しい。',
      structure:
        'd4 の白ポーン、しばしば c4 で交換される d5 の黒ポーン、そして開いた白の長い対角線。',
      planBlancs:
        'Bg2、0-0、Qc2 か Qa4 で c4 を取り返し、それから e4 か、c ファイルと d5 への圧力。',
      planNoirs:
        '...b5 と ...Bb7 で c4 を守るか、ポーンを返し、...c5 で自分のビショップの対角線を開く。',
      piege: '...c5 と引き換えにせず c4 のポーンを返すと、黒は20手の間まったく動きがなくなる。',
    },
    hollandaise: {
      nom: 'ダッチ・ディフェンス',
      alias: 'ダッチ・ディフェンス, ダッチ',
      idee: '初手から ...e5 を目指し、キング側の攻撃を得る。代償は知られている。e6 のマスとキングへの対角線が弱くなる。',
      structure: 'f5 と、e6 または g6 の黒ポーン、閉じた中央、双方に役立つ f ファイル。',
      planBlancs: 'g3 と Bg2 で白マスを利用するか、すぐ開くスタントン・ギャンビットの e4。',
      planNoirs:
        '...Nf6、...e6、...Be7、0-0、それから ...Qe8 と ...e5。e5 の突きがこのオープニングの目的そのものだ。',
      piege:
        '最初の数手では Qh5+ と g5 のビショップに注意。e6 の穴と h5-e8 の対角線が、初手の弱点だ。',
    },
    anglaise: {
      nom: 'イングリッシュ・オープニング',
      alias: 'イングリッシュ・オープニング, イングリッシュ',
      idee: '1テンポ多い、逆向きのシシリアン。中央のポーンを一つも決めずに d5 を押さえる。',
      structure:
        'とても変化に富み、ほとんど何にでも移行する。それが強みで、定跡よりシステムとして指される理由でもある。',
      planBlancs: 'Nc3、g3、Bg2、Nf3、0-0、それから黒の組み方に応じて d4 か b4 を突く。',
      planNoirs:
        '対称にする ...e5、クイーンズ・ギャンビットへ移行する ...Nf6 と ...e6、またはクイーン側で戦う ...c5。',
      piege:
        'd4 を早く指しすぎないこと。クイーンズ・ギャンビットに移行すればこのオープニングの意味が消え、避けていた定跡に入ってしまう。',
    },
    reti: {
      nom: 'レティ・オープニング',
      alias: 'レティ・オープニング, レティ',
      idee: '中央にポーンを一つも置かず、遠くから d5 のポーンを攻める。中央はポーンではなく駒で取る。',
      structure: 'はじめは中央に白ポーンがなく、g2 のビショップが d5 と c6 に長く圧力をかける。',
      planBlancs:
        'g3、Bg2、0-0、b3、Bb2。長い対角線に二つのビショップを置き、局面が熟したら d4 か e4。',
      planNoirs:
        '...c6 と ...e6 で d5 を支えるか、c4 を取り、閉じる前に ...Bf5 でビショップを出す。',
      piege:
        'c4 を取ってポーンを守り続けようとすると、クイーン側を失う。白が a4 と指し、黒の形がほどけていく。',
    },
  },

  lecons: {
    bases: {
      title: '基本',
      description:
        '盤、六種類の駒、三つの特別なルール。1時間もすれば、指してよい手かどうか迷わずに一局を指せるようになります。',
      echiquier: {
        title: '盤とマス',
        summary: '64のマスと、それぞれの名前。これがゲームの言葉です。',
        e1: {
          say: 'これがチェス盤です。64マス、八つのファイルと八つの段。何よりも先に一つの決まり。右下のマスは必ず白マスです。',
        },
        e2: {
          say: 'ファイルには左から a から h までの文字、段には下から1から8までの数字が付いています。',
        },
        e3: {
          say: 'だからどのマスにも名前があります。ファイルの文字、それから段の数字。これが盤の中心にある e4 です。',
        },
        e4: {
          say: '中央の四つのマス d4、d5、e4、e5 は盤で最も重要です。中央に置いた駒は、隅の駒よりはるかに多くのマスを押さえます。覚えておきましょう。これが戦略の第一の法則です。',
        },
        e5: {
          say: 'これが最初の局面です。下が白、上が黒。間違えないコツは、クイーンは自分と同じ色のマスに置くこと。白のクイーンは白マス、黒のクイーンは黒マスです。',
        },
      },
      tour: {
        title: 'ルーク',
        summary: 'まっすぐ、好きなだけ進みます。最も単純で、とても強力です。',
        e1: {
          say: 'ルークはまっすぐ動きます。ファイルに沿って、または段に沿って。道が空いている限り、好きなだけ進めます。',
        },
        e2: {
          say: 'あなたの番です。ルークをファイルの一番上、d8 へ動かしましょう。',
          instruction: 'ルークを d8 へ',
          hint: 'ルークをつかみ、d8 まで上へ滑らせます。',
        },
        e3: {
          say: 'ルークは駒を飛び越えません。ここでは g4 の黒ポーンが道をふさいでいます。g4 まで進んで取ることはできますが、その先へは行けません。',
        },
        e4: {
          say: 'そのポーンを取りましょう。駒を取るには、自分の駒をその場所に置くだけです。',
          instruction: 'g4 のポーンを取る',
          hint: 'ルークを d4 から g4 のポーンの上へ滑らせます。',
        },
        e5: {
          say: 'できました。ルークはポーン五つ分の価値がある、重く貴重な駒です。エンドゲームでファイルが開くと、とても強くなります。',
        },
      },
      fou: {
        title: 'ビショップ',
        summary: '対角線を走り、一生同じ色のマスにとどまります。',
        e1: {
          say: 'ビショップは対角線に沿って、好きなだけ動きます。やはり何も飛び越えません。',
        },
        e2: {
          say: 'よく見てください。このビショップは黒マスにいて、行けるマスもすべて黒マスです。ビショップの色は決して変わりません。一局の間、一度もです。',
        },
        e3: {
          say: 'だから「ビショップペア」と言うのです。二つそろえば盤のすべてのマスに届きます。一つだけなら、半分には永遠に届きません。',
        },
        e4: {
          say: 'あなたの番です。f6 の黒ポーンを取りましょう。',
          instruction: 'f6 のポーンを取る',
          hint: '右上への対角線をたどります。d4、e5、f6。',
        },
        e5: {
          say: 'ビショップはナイトと同じく、およそポーン三つ分の価値です。中央にポーンの少ない開いた局面では、ナイトより強いことが多いです。',
        },
      },
      dame: {
        title: 'クイーン',
        summary: 'ルークとビショップを一つに。最も強い駒で、だからこそ最も狙われやすい駒です。',
        e1: {
          say: 'クイーンはルークとビショップを合わせた動きをします。まっすぐも斜めも、好きなだけ。中央からは27マスに利きます。',
        },
        e2: {
          say: '価値はポーン九つ分。とても大きく、そこが問題です。どの駒に取られても、その場で負けも同然です。クイーンは大切に守りましょう。',
        },
        e3: {
          say: 'd8 の黒ルークは誰にも守られておらず、あなたのクイーンと同じファイルにいます。取りましょう。',
          instruction: 'd8 のルークを取る',
          hint: 'クイーンは d ファイルをまっすぐ上がります。',
        },
        e4: {
          say: '初心者によくある失敗は、最初の数手でクイーンを出してしまうこと。価値の低い敵の駒に追い回され、逃がすのに時間を失います。遅めに出しましょう。',
        },
      },
      cavalier: {
        title: 'ナイト',
        summary: '飛び越えられる唯一の駒。最初は戸惑いますが、慣れれば強力です。',
        e1: {
          say: 'ナイトは L 字に動きます。一方向に2マス、それから直角に1マス。d4 からは八つのマスに行けます。',
        },
        e2: {
          say: '間違えないコツ。ナイトは必ずマスの色が変わります。黒マスからは白マスへ、白マスからは黒マスへ。いつもです。',
        },
        e3: {
          say: 'そして何より、ほかの駒を飛び越えられる唯一の駒です。ここではナイトが完全に囲まれていますが、それでも出られます。見てください。',
        },
        e4: {
          say: 'あなたの番です。ナイトを c6 へ、ポーンを越えて壁の外に出しましょう。',
          instruction: 'ナイトを c6 へ',
          hint: '上に2マス、左に1マス。ナイトは何でも飛び越えます。',
        },
        e5: {
          say: 'ナイトはポーン三つ分の価値です。ビショップやルークが息苦しくなる、ポーンで混み合った閉じた局面でとても働きます。',
        },
      },
      pion: {
        title: 'ポーン',
        summary: 'まっすぐ進みますが、取るときは斜め。そして決して後ろに下がりません。',
        e1: {
          say: 'ポーンは最も変わった駒です。まっすぐ前に1マスだけ進み、決して下がりません。進んだポーンは戻らないのです。',
        },
        e2: {
          say: '例外が一つ。初期位置からは一度に2マス進めます。最初の一手で、一度だけです。',
        },
        e3: {
          say: 'ポーンを2マス進めて d4 へ。',
          instruction: 'ポーンを d4 へ',
          hint: 'ポーンをつかみ、2マス上に置きます。',
        },
        e4: {
          say: '誰もが最初に戸惑うのがここです。ポーンはまっすぐ進みますが、取るときは**斜め**です。この二つの黒ポーンには手が届きます。',
        },
        e5: {
          say: '見てください。d2 の白ポーンは c3 か e3 で取れますが、真正面の d3 にいる駒は取れません。その駒に道をふさがれるだけです。',
        },
        e6: {
          say: '二つのポーンのどちらかを取りましょう。',
          instruction: '斜めのポーンを取る',
          hint: 'ポーンは斜めに、1マスだけ動いて取ります。',
        },
        e7: {
          say: 'ポーンの価値は1。ゲーム全体の物差しです。でも盤の端まで着いたポーンはクイーンに変わります。二つ先のレッスンで扱います。',
        },
      },
      roi: {
        title: 'キング',
        summary: '1マスしか動けませんが、ゲームはすべてキングを中心に回ります。',
        e1: {
          say: 'キングは1マスだけ、どの方向にも動けます。中央からは八つのマスに行けます。',
        },
        e2: {
          say: 'キングが取られることはありません。攻撃されたら「チェック」といい、必ず対処します。方法は三つ。キングを動かす、攻めている駒を取る、間に駒を入れる。',
        },
        e3: {
          say: '三つともできなければチェックメイト、対局は終わりです。これがゲームの唯一の目的です。',
        },
        e4: {
          say: '最後にもう一つ。二つのキングは決して隣り合えません。必ず1マス以上あけます。でなければ互いにチェックになってしまいます。',
        },
      },
      roque: {
        title: 'キャスリング',
        summary: '一手で二つの駒が動く、ゲームで唯一の手です。',
        e1: {
          say: 'キャスリングはキングを安全にします。キングとルークの二つの駒が同時に動く唯一の手です。',
        },
        e2: {
          say: '小さいキャスリングでは、キングがルークのほうへ2マス進み、ルークがそれを飛び越えてすぐ隣に入ります。見てください。',
        },
        e3: {
          say: '小さいキャスリングをしましょう。キングを g1 へ動かせば、ルークは自動でついてきます。',
          instruction: '小さいキャスリングをする',
          hint: 'e1 のキングをつかみ、g1 に置きます。',
        },
        e4: {
          say: '完璧です。キングは動いていない三つのポーンの後ろに入り、ルークは隅から出ました。一手で二つの問題が解決です。',
        },
        e5: {
          say: 'キャスリングの条件は四つ。キングが一度も動いていない。使うルークも一度も動いていない。間のマスが空いている。そしてキングがチェックされておらず、攻撃されたマスを通らず、そこに着きもしない。',
        },
        e6: {
          say: '大きいキャスリングもあります。キングは c1 へ、a1 のルークは d1 へ。キングの守りは少し薄くなりますが、ルークが早く働きます。',
        },
      },
      'regles-speciales': {
        title: 'アンパッサンと昇格',
        summary: '自分では思いつけない二つのルールです。',
        e1: {
          say: 'アンパッサン。黒のポーンが、あなたのポーンの隣を通って一度に2マス進みました。ルールでは、1マスだけ進んだかのように取ることができます。',
        },
        e2: {
          say: 'そこで e5 のポーンが d6 で取り、d5 の黒ポーンが消えます。やってみましょう。',
          instruction: 'アンパッサンで取る。ポーンを d6 へ',
          hint: 'e5 のポーンを、黒ポーンのすぐ後ろの d6 に置きます。',
        },
        e3: {
          say: '注意。この取り方ができるのは**直後だけ**です。ほかの手を指したら、機会は二度と戻りません。',
        },
        e4: {
          say: '次は昇格。最終段に着いたポーンは別の駒に変わります。クイーン、ルーク、ビショップ、ナイトから好きなものを選べます。',
        },
        e5: {
          say: 'ポーンを d8 へ進め、クイーンを選びましょう。100回のうち99回以上はこれを選びます。',
          instruction: 'ポーンをクイーンに昇格させる',
          hint: 'ポーンを1マス進め、メニューからクイーンを選びます。',
        },
        e6: {
          say: '1点のポーンが9点の駒になりました。だからエンドゲームではポーン一つ一つがとても大切です。クイーンの卵なのです。',
        },
      },
      'echec-mat-pat': {
        title: 'チェック、メイト、ステイルメイト',
        summary: 'どう勝つか、そしてどうやって勝ちをぎりぎりで逃すか。',
        e1: {
          say: '敵のキングと同じファイルにルーク。これがチェックです。黒のキングは攻撃されていて、応じなければなりません。',
        },
        e2: {
          say: 'ルークが二つあればメイトできます。これが階段の手順。h7 のルークが7段目をすでに押さえているので、あとは最終段でチェックするだけです。',
        },
        e3: {
          say: 'ルークを a8 へ。最終段でチェックし、もう一つのルークがキングが下りてくるのを防ぎます。',
          instruction: 'ルークを a8 へ',
          hint: 'a1 のルークをファイルの一番上へ。',
        },
        e4: {
          say: 'チェックメイト。黒のキングは攻撃されていますが、もう一つのルークが押さえているので7段目へ逃げられず、取る駒も間に入れる駒もありません。対局終了です。',
        },
        e5: {
          say: '次は、初心者を悔しがらせる罠、ステイルメイトです。ここは黒の手番。キングはチェックされて**いません**。でも周りのマスはすべて押さえられ、ほかに駒もありません。',
        },
        e6: {
          say: '合法手がなく、チェックもされていない。これがステイルメイトで、対局は引き分けです。白はクイーン一つ分勝っていたのに、何も得られません。よく覚えておきましょう。相手にほとんど何も残っていないときは、必ず一つマスを残してあげること。',
        },
      },
      valeurs: {
        title: '駒の価値',
        summary: '交換のたびに、得をしたかどうかがわかる簡単な物差しです。',
        e1: {
          say: '世界共通の物差しです。ポーンは1、ナイトとビショップは3、ルークは5、クイーンは9。キングには値がありません。すべてを超えた存在で、交換することはないからです。',
        },
        e2: {
          say: '何の役に立つのか？交換が得かどうかを一瞬で決めるためです。ナイトを渡してルークを取れば3対5で、とても得。これを「エクスチェンジ得」と言います。',
        },
        e3: {
          say: 'でもこの数字は出発点にすぎません。中央の良い位置のナイトは、隅に閉じ込められたルークより価値があります。そしてメイトできるなら、駒の点数はもう関係ありません。',
        },
        e4: {
          say: '例を見ましょう。白は今、3点のビショップを、たった一つのポーンと引き換えに捨てました。一見ばかげています。でも黒のキングは隠れ家から引きずり出され、そのあとの攻撃は3点よりずっと大きな価値があります。',
        },
        e5: {
          say: 'そこがこのゲームの美しさです。駒の点数は羅針盤であって、法律ではありません。いつ従い、いつ背くかを、これから学んでいきます。',
        },
      },
    },
    mats: {
      title: 'メイトのしかた',
      description:
        'クイーンを取っても、仕上げられなければ意味がありません。対局を終わらせる五つの技術を、バックランクから二つのビショップまで学びます。',
      'mat-couloir': {
        title: 'バックランクメイト',
        summary: 'いちばんよくあるメイト。そして、いちばんはまりやすいメイトです。',
        e1: {
          say: '黒のキングを見てください。キャスリングを済ませ、きちんと隠れています…が、自分のポーンが出口をすべてふさいでいます。最終段に閉じ込められているのです。',
        },
        e2: {
          say: 'その段にルークが来れば、すぐメイトです。どうぞ。',
          instruction: '1手メイトを見つける',
          hint: 'ルークがファイルの一番上へ行きます。',
        },
        e3: {
          say: 'チェックメイト。キングは一番上にいるので上へは行けず、下へも行けません。自分のポーンがマスを占めているからです。これをバックランクメイトと言います。',
        },
        e4: {
          say: '対策は一手で済みます。ポーンを突いて逃げ道を作るのです。ここでは黒が h6 と指していて、キングは h7 へ逃げられます。',
        },
        e5: {
          say: 'ルークが最終段を離れたら習慣にしましょう。キングに空気穴を。もう勝っていた対局を救ってくれます。',
        },
      },
      'mat-escalier': {
        title: '階段メイト',
        summary: 'ルーク二つ、計算なし。メイトまで同じ手順を繰り返すだけです。',
        e1: {
          say: '裸のキングをメイトするには、ルーク二つで十分です。自分のキングの助けさえいりません。原理はこうです。一つのルークがキングを追い、もう一つが戻れないようにします。',
        },
        e2: {
          say: 'まず a2 のルークで、7段目でチェックしましょう。黒のキングは上がるしかありません。',
          instruction: 'ルークを a7 へ',
          hint: 'a2 のルークが a7 へ上がります。',
        },
        e3: {
          say: '黒のキングは8段目へ上がるしかありません。もう a7 のルークが、下へ戻ることを禁じています。',
        },
        e4: {
          say: '今度はもう一つのルークが8段目でチェックします。メイトです。',
          instruction: 'ルークを b8 へ',
          hint: 'b1 のルークが一番上まで行きます。',
        },
        e5: {
          say: 'これが階段です。ルークが交互に一段ずつ上がり、キングは後退して追い詰められます。計算はいらず、手順だけ。キングが一方のルークに近づいたら、そのルークを同じ段の反対の端へ送ります。',
        },
      },
      'mat-tour-roi': {
        title: 'キングとルークのメイト',
        summary:
          'いちばんよく出るエンドゲーム。ルークだけではメイトできません。すべてはキング次第です。',
        e1: {
          say: 'キングとルーク対キング一つ。ルークだけでは決してメイトできません。何度試しても、必ず一マス足りないのです。働くのはあなたのキングで、ルークは最後の一撃を加えるだけです。',
        },
        e2: {
          say: '手順は三段階です。ルークが一つの段を切り、黒のキングが下りられないようにします。あなたのキングがそこへ歩いて行きます。そして二つのキングが向かい合ったとき、ルークがメイトします。',
        },
        e3: {
          say: '見分けるべき局面はこれ、覚えるのもこれだけです。二つのキングが一マスあけて向かい合っています。あなたのキングだけで、前の三つのマス d7、e7、f7 を禁じています。黒のキングに残るのは同じ段の d8 と f8 だけです。',
        },
        e4: {
          say: 'そしてルークは一手で段をまるごと取ります。どうぞ。',
          instruction: '1手メイトを見つける',
          hint: 'ルークはファイルの一番上へ、黒のキングからできるだけ遠くに行きます。',
        },
        e5: {
          say: 'チェックメイト。ルークが d8、e8、f8 を、あなたのキングが d7、e7、f7 を押さえています。二つで六マス、それ以上は一つもいりません。',
        },
        e6: {
          say: '一つ目の失敗、そして断然多いのが、早すぎるチェックです。ここではキングが向かい合っておらず、ずれています。h8 のルークは確かにチェックになりますが、黒のキングは c7 へ逃げ、すべてやり直しです。',
        },
        e7: {
          say: 'だからそのチェックはしないこと。まずキングを位置につかせ、それからメイトです。このエンドゲームでは、メイトにならないチェックは何も生みません。敵のキングに自由を返すだけです。',
        },
        e8: {
          say: '二つ目の失敗は対局そのものを台なしにします。ルークをキングのすぐ隣に置くことです。見てください。黒のキングはチェックされておらず、動ける手がありません。ステイルメイト。ルーク一つ分勝っているのに引き分けです。',
        },
        e9: {
          say: 'だから決まりはこうです。ルークは盤の反対側からメイトし、決してキングの隣からはしない。遠ければ取られず、段全体を押さえます。近いと取られるか、引き分けになります。',
        },
      },
      'mat-dame-roi': {
        title: 'クイーンのメイト',
        summary: '昇格のあとにいちばんよく出るエンドゲーム。完全に身につけるべきものです。',
        e1: {
          say: 'キングとクイーン対キング一つ。手順はこうです。クイーンで敵のキングの檻を小さくし、それから自分のキングを近づけて最後の一撃を加えます。',
        },
        e2: {
          say: 'マスを見つけるコツがあります。名前は少し紛らわしく、**ナイト跳び**です。ナイトはどこにもいません。指しているのは**動きの形**、つまり L 字です。印のついた八つのマスは、黒のキングからナイト跳びの位置にあります。そこにクイーンを置くと、完全に閉じ込めることなくほとんどのマスを奪えます。だからステイルメイトを避けられるのです。',
        },
        e3: {
          say: 'この八つのマスのうち、d1 のクイーンが行けるのは d3、f3、g4、d7 の四つだけです。**d3** を選びましょう。まっすぐ2マス前です。',
          instruction: 'クイーンを d3 へ',
          hint: 'クイーンがファイルを2マス上がります。d1 から d3 へ。',
        },
        e4: {
          say: '結果を見てください。黒のキングは八つのマスがあったのに、今は e6、f6、f4 の三つだけです。しかもチェックされていないので、ステイルメイトでもありません。キングが動くたびに同じことを繰り返せば、檻はひとりでに閉じていきます。',
        },
        e5: {
          say: '罠に注意。ここでは f2 のクイーンが黒のキングにぴったりくっついていますが、黒の手番で、指せる手が一つもありません。ステイルメイト、引き分けです。クイーン一つ分勝っていて、得点はなし。',
        },
        e6: {
          say: '鉄則です。自分のキングが守っていない限り、クイーンを敵のキングの隣に置かないこと。先にキングを近づけ、メイトはそのあとです。',
        },
      },
      'mat-deux-fous': {
        title: '二つのビショップのメイト',
        summary:
          '並んだ二つのビショップは、どんなキングも越えられない壁を作ります。あとはそれが見えるかどうかです。',
        e1: {
          say: '二つのビショップは裸のキングをメイトできます。必ずそれができるマイナーピースの組は、これだけです。原理はこうです。それぞれは一色のマスしか見ませんが、二つならすべてを見ます。',
        },
        e2: {
          say: 'メイトは隅か、端ぎりぎりでしか起こりません。ここでは黒のキングがすでに h8 にいて、g6 のあなたのキングが g7 と h7 を禁じています。残るマスは一つ、g8 です。',
        },
        e3: {
          say: 'そのマスも、c4 のビショップが対角線の端からすでに見張っています。黒のキングはチェックされないまま閉じ込められています。足りないのはチェックだけです。',
        },
        e4: {
          say: '黒マスにいる二つ目のビショップを、長い対角線に乗せて h8 に届かせればよいのです。',
          instruction: 'ビショップを c3 へ',
          hint: 'd2 のビショップが対角線を1マス移り、c3 へ行きます。',
        },
        e5: {
          say: 'チェックメイト。これが壁です。一つのビショップが対角線でチェックし、もう一つが隣の対角線で逃げ道を押さえ、あなたのキングが残り二つのマスを押さえています。三つの駒のどれも欠かせません。',
        },
        e6: {
          say: '技術を一文で言えばこうです。二つのビショップを並べてキングが越えられない柵を作り、キングを後ろにつけてその柵を端へ進めていく。ビショップを決して離さないこと。それが秘訣のすべてです。',
        },
      },
      'mat-etouffe': {
        title: '窒息メイト',
        summary:
          '自分の駒に閉じ込められたキングを、ナイトがメイトします。チェスでいちばん美しいメイトです。',
        e1: {
          say: '黒のキングを見てください。キャスリングを済ませて安全ですが、閉じ込められています。g8 の自分のルークと、g7 と h7 の自分のポーンに。空いたマスは一つもありません。',
        },
        e2: {
          say: 'こういうキングに対して意味を持つのはナイトだけです。ルークやクイーンは取られるか、間に駒を入れて止められます。ナイトは違います。飛び越えるので、そのチェックは決して止められません。',
        },
        e3: {
          say: 'ナイトが f7 へ跳びます。そこから h8 に届き、取る駒も、間に入れる駒もありません。',
          instruction: 'ナイトを f7 へ',
          hint: 'g5 のナイトが L 字で f7 へ行きます。',
        },
        e4: {
          say: 'ナイト一つだけでチェックメイト。これを窒息メイトと言います。キングは自分の守り駒に息を詰まらされて終わるのです。',
        },
        e5: {
          say: '次は有名な形ですが、一つ足りません。ポーンは相変わらずキングを閉じ込めていますが、ルークは f8 にいて、g8 のマスが空いています。f7 のナイトはただのチェックになってしまいます。',
        },
        e6: {
          say: 'だから g8 をふさがなければなりません。そこへ行ける駒はあなたのクイーンだけ。そこで捨てるのです。',
        },
        e7: {
          say: 'クイーンが g8 へ行き、取らせます。ただ失うわけではありません。h6 のナイトが g8 を見張っているので、キングは取れません。取れるのはルークだけです。',
          instruction: 'クイーンを g8 へ',
          hint: 'b3 のクイーンが対角線を g8 まで走ります。',
        },
        e8: {
          say: 'ルークは取るしかありませんでした。唯一の合法手だったのです。そして取ったことで、キングが逃げられたはずのまさにそのマスに入ってしまいました。',
        },
        e9: {
          say: '檻は黒自身の手で閉じられました。仕上げましょう。',
          instruction: 'メイトを見つける',
          hint: 'h6 のナイトが f7 へ跳びます。',
        },
        e10: {
          say: 'メイトのためにクイーンを渡す。これはフィリドールの遺産と呼ばれ、記録に残る最も古いコンビネーションです。身につけたい反射はこれです。敵のキングがキャスリングを済ませて逃げ道がなければ、すぐにナイトを探しましょう。',
        },
      },
    },
    'mats-ouverture': {
      title: 'オープニングのメイト',
      description:
        '最初の10手で決まるメイト。それぞれの変化つきで学びます。メイトになる手順、それを防ぐ答え、そして失敗したときの代償です。',
      'mat-imbecile': {
        title: 'フールズ・メイト',
        summary: '2手。いちばん速いメイト、そして避け方を知っておくべきメイトです。',
        opening: 'バーンズ・オープニング',
        risk: '代償なし',
        theme: 'e1-h4 の対角線',
        caution:
          '誰もこれをくれはしません。ばかげた手が二つ続かなければならないからです。このレッスンは狙うためではなく、決して食らわないためのものです。',
        e1: {
          say: 'チェスでいちばん速いメイトは2手です。相手が協力しないといけないので、おそらく自分で決めることはありません。でも、盤でいちばん危険な対角線を教えてくれます。',
        },
        e2: {
          say: '白が f ポーンを突きました。何が開いたか見てください。h4 から g3、f2 を通って、まっすぐキングへ向かう対角線です。',
        },
        e3: {
          say: 'あなたは黒です。まったく普通の手、e5 で答えましょう。中央を占め、同じ対角線にクイーンの道を開きます。',
          instruction: 'ポーンを e5 へ',
          hint: 'e7 のポーンが2マス進みます。',
        },
        e4: {
          say: 'そして白が g ポーンを突きます。これが二つ目の致命的な手です。g3 はもう誰も守らず、f2 は空き、対角線は h4 から白のキングまで開ききっています。',
        },
        e5: {
          say: 'あなたの番です。クイーンが対角線を下りるだけです。',
          instruction: 'メイトを見つける',
          hint: 'd8 のクイーンが対角線を下ります。e7、f6、g5、h4。',
        },
        e6: {
          say: '2手でチェックメイト。白のキングは攻撃され、何もできません。周りで空いているのは f2 だけで、クイーンが押さえています。g3 にも f2 にも駒を入れられず、クイーンに届く駒もありません。',
        },
        e7: {
          say: '変化は何も変えません。f3 から g4、f4 から g4、g4 から f3。メイトは同じです。大事なのは手の順番ではなく結果、つまり f と g のポーンが両方いなくなり、キングの対角線に誰も残っていないことです。',
        },
        e8: {
          say: 'では盤をひっくり返しましょう。このレッスンが役立つのはここです。あなたは白で、黒が f6、続いて g5 と指しました。まったく同じ失敗を、1手遅れでしたのです。',
        },
        e9: {
          say: 'とがめましょう。',
          instruction: 'メイトを見つける',
          hint: 'd1 のクイーンが対角線を h5 まで下ります。',
        },
        e10: {
          say: 'これが本当の教訓で、一文で言えます。キャスリングする前に f と g のポーンを一緒に突かないこと。キングを守っているのはこの二つで、二つそろって守るか、まったく守らないかのどちらかです。',
        },
      },
      'mat-berger': {
        title: '学者のメイト',
        summary: '4手で対局終了。知っておくのは、何よりかからないためです。',
        opening: 'パーハム・アタック',
        risk: 'クイーンを早く出しすぎること',
        theme: 'f7 のメイト',
        caution:
          '2手目にクイーンを出すのは原則に反する失敗です。受け方を知っている相手には、追われてテンポを失い、悪い局面を指すことになります。',
        e1: {
          say: '対局の始まりには、ほかのどこよりも弱いマスが一つあります。f7 です。誰が守っているか見てください。キング自身のほかには、誰もいません。',
        },
        e2: {
          say: 'ビショップが c4 へ出ます。そこから対角線で、盤を横切って f7 を見ています。',
          instruction: 'ビショップを c4 へ',
          hint: 'f1 のビショップが対角線に出ます。e2、d3、c4。',
        },
        e3: {
          say: '黒はナイトを展開しましたが、f7 は守っていません。クイーンを h5 へ出しましょう。これも f7 を狙います。攻め手二つに、守り手は一つです。',
          instruction: 'クイーンを h5 へ',
          hint: 'd1 のクイーンが対角線を h5 まで下ります。',
        },
        e4: {
          say: '黒が二つ目のナイトを出します。自然に見える手です。駒を展開し、クイーンも攻めています。そして次の手で負けになります。',
        },
        e5: {
          say: 'あなたの番です。クイーンが f7 で取り、ビショップが守ります。',
          instruction: 'メイトを見つける',
          hint: 'h5 のクイーンが f7 のポーンを取ります。',
        },
        e6: {
          say: 'チェックメイト。c4 のビショップが守っているので、キングはクイーンを取れません。逃げることもできません。クイーンが e7 と d7 を禁じ、自分の駒が d8 と f8 を占めています。',
        },
        e7: {
          say: '最初の変化は、いちばん大事な受けです。黒はナイトの代わりに g6 とポーンを突きます。一手でクイーンを追い、対角線もふさぎます。もうメイトはありません。',
        },
        e8: {
          say: '二つ目の受けも同じくらい良い手です。黒のクイーンを e7 へ。f7 を二重に守り、攻め手二つに守り手二つでは何も起こりません。',
        },
        e9: {
          say: '三つ目の変化は、とがめる手です。黒がすぐにナイトを f6 へ出したら、決してクイーンを h5 に出さないこと。そのナイトが h5 を押さえていて、ただで取られてしまいます。',
        },
        e10: {
          say: 'そして受けられたあとに待っているのがこれです。クイーンは f3 へ引かされて2手損し、黒はナイトを二つ展開して g6 も突きました。あなたは3テンポ遅れ、しかもクイーンが自分のナイトの邪魔をしています。',
        },
        e11: {
          say: 'だから両面を覚えましょう。クイーンが f7 を狙ってきたら、g6 と答えるか、クイーンを e7 に置いて守ること。そして自分ではこのメイトを当てにしないこと。相手が知っていれば、クイーンを早く出しすぎただけになり、逃げ回って対局が終わります。',
        },
      },
      'mat-shilling': {
        title: 'シリング・トラップ',
        summary:
          '黒がポーンを差し出します。取った側は7手でメイトされます。自分の駒に閉じ込められて。',
        opening: 'イタリアン・ゲーム',
        risk: 'ポーン一つ',
        theme: '窒息メイト',
        caution:
          'Nd4 は客観的には疑わしい手です。白が e5 を取らずに Nxd4 と指せば、ポーンを一つ、何の見返りもなく失います。',
        e1: {
          say: 'いちばん指されているイタリアン・ゲーム。あなたは黒です。この罠は昔、ロンドンのチェスカフェで1シリングの値打ちがありました。その硬貨を対局に賭け、そして勝ったのです。',
        },
        e2: {
          say: 'ナイトを d4 へ。何もないところで迷子に見えますが、それこそが餌です。f3 のナイトを攻めながら、e5 のポーンを守らずに残しています。',
          instruction: 'ナイトを d4 へ',
          hint: 'c6 のナイトが L 字で d4 へ。',
        },
        e3: {
          say: '白はポーンを取ります。自然な手です。ポーンはただで、どのみちナイトは攻められていました。そして、負ける手でもあります。',
        },
        e4: {
          say: 'クイーンが g5 へ出ます。e5 のナイトと g2 のポーンを同時に攻め、白は両方を守れません。',
          instruction: 'クイーンを g5 へ',
          hint: 'd8 のクイーンが対角線を下ります。e7、f6、g5。',
        },
        e5: {
          say: '白は複雑な戦いを求めます。ナイトが f7 で取り、クイーンとルークを一手で攻めます。どちらも助けないこと。',
        },
        e6: {
          say: 'クイーンで g2 のポーンを取りましょう。h1 のルークを狙いながら、白陣に入り込みました。',
          instruction: 'g2 のポーンを取る',
          hint: 'g5 のクイーンがファイルを g2 まで下ります。',
        },
        e7: {
          say: '白はルークを f1 へ。そこならキングが守ります。今ふさいだマスをよく見てください。f1 です。キングに必要だったマスです。',
        },
        e8: {
          say: 'チェックしながら e4 のポーンを取りましょう。クイーンが白のキングのファイルに来ます。',
          instruction: 'e4 のポーンを取る',
          hint: 'g2 のクイーンが対角線で取ります。f3、e4。',
        },
        e9: {
          say: '白は e2 にビショップを入れます。そのビショップはピンされています。あなたのクイーンと白のキングの間にいて、もう最後まで動けません。',
        },
        e10: {
          say: '誰もが失敗だと思った d4 のナイトが、f3 へ跳びます。',
          instruction: 'ナイトを f3 へ',
          hint: 'd4 のナイトが L 字で f3 へ。',
        },
        e11: {
          say: 'チェックメイト。白のキングの周りのマスを数えましょう。d1 はクイーン、d2 はポーン、e2 はビショップ、f1 はルーク、f2 はポーン。すべて自分の駒でふさがっています。そしてナイトは誰にも取れません。e2 のビショップはピンされ、f1 のルークは自分のポーンにふさがれています。',
        },
        e12: {
          say: '窒息メイトを反対側から見た、同じ絵です。自分の守り駒に殺されたキングと、ナイト一つ。これからは、どちら向きでも見分けられます。',
        },
        e13: {
          say: 'そして罠を断る変化。相手側として知っておくべき手です。ポーンではなくナイトを取ります。白が d4 で交換すれば、g5 のクイーンもメイトもなく、良いのは白のほうです。',
        },
        e14: {
          say: '持ち帰る決まりは二つ。オープニングでポーンを差し出されたら、取る前に理由を考えること。すでに罠にはまったら、敵のクイーンを追わずに、すぐ駒を返すこと。f7 にチェックでビショップを捨てるのです。',
        },
      },
      'mat-legal': {
        title: 'レガルのメイト',
        summary: 'ピンされた駒でも動けます。忘れた側は7手で負けます。',
        opening: 'フィリドール・ディフェンス',
        risk: 'クイーン',
        theme: '窒息メイト',
        caution:
          '本当にクイーンを捨てます。黒が応じずにビショップを引けば、何の見返りもない犠牲になります。Nxe5 を指す前に、メイトの駒がすべて位置についているか確かめましょう。',
        e1: {
          say: 'g4 の黒ビショップが f3 のナイトを狙い、その後ろの d1 にはあなたのクイーンがいます。だからナイトはピンされています。動けばクイーンを失います。',
        },
        e2: {
          say: 'ただし、このピンは絶対的ではありません。後ろにいるのはキングではなくクイーン。ナイトは堂々と動けます。問題は、それが9点に見合うかどうかだけです。',
        },
        e3: {
          say: 'ピンされたナイトが e5 のポーンを取ります。同時に c6 のナイトを攻め、ビショップの f7 への対角線を開きます。',
          instruction: 'ナイトで e5 のポーンを取る',
          hint: 'f3 のナイトが e5 のポーンに跳びます。',
        },
        e4: {
          say: '黒がクイーンを取りました。9点の得、そして2手で負けです。これが罠のすべてです。欲張った手が、負ける手なのです。',
        },
        e5: {
          say: 'ビショップが f7 に身を捨てます。キングは取れません。e5 のナイトがそのマスを守っています。',
          instruction: 'ビショップで f7 のポーンを取る',
          hint: 'c4 のビショップが f7 のポーンを取ります。',
        },
        e6: {
          say: '黒のキングには合法手が一つしかありませんでした。自分の駒の真ん中、e7 へ上がり、そこで閉じ込められます。',
        },
        e7: {
          say: '三つ目の攻め駒が来ます。c3 のナイトが d5 に着き、誰にも追い払えません。',
          instruction: 'ナイトを d5 へ',
          hint: 'c3 のナイトが L 字で d5 へ。',
        },
        e8: {
          say: 'チェックメイト。ビショップ一つとナイト二つで、クイーンを相手に。黒のキングは味方にはさまれています。クイーンが d8、ビショップが f8 を占め、残りはあなたの三つの駒がすべて押さえています。',
        },
        e9: {
          say: 'そしてすべてを救う唯一の変化。クイーンを取らずに、ナイトを取り返すことです。黒は駒を返し、キングは安全で、対局はほぼ互角のまま続きます。贈り物を断るだけでよかったのです。',
        },
        e10: {
          say: '覚えておくことは二つ。敵の駒がキング以外の駒の前でピンされているなら、動くことができます。動いたときに何を狙うか、必ず確かめましょう。そしてオープニングでクイーンを差し出されたら、取る前に、自分のキングを見ている駒を数えること。',
        },
      },
    },
    pieges: {
      title: '罠をしかけ、罠をかわす',
      description:
        '14のオープニングの罠を両側から学びます。まずしかけて勝ちまで進め、次に見抜いてかわします。どれも実際によく指されるオープニングの罠で、相手がかからなかったときの代償も説明の中で伝えます。',
      'piege-fegatello': {
        title: 'フェガテロ',
        summary:
          'f7 に二つの駒、捨てられたナイト、そして7手目で盤の真ん中に出された黒のキング。最後に、すべてを打ち消すただ一つの手。',
        opening: 'イタリアン・ゲーム、ツーナイツ・ディフェンス',
        risk: 'ナイト一つ',
        theme: '引きずり出されたキング',
        caution:
          '駒得のためではなく、攻撃のために駒を捨てます。黒が Na5 の受けを知っていれば、何の見返りもなく駒を一つ失うだけです。',
        e1: {
          say: 'フェガテロ、イタリア語で「レバー」。白は f7 でナイトを捨て、黒のキングを引きずり出します。まずは、しかける側から。',
        },
        e2: {
          say: 'いつものように、キングの前のポーンから。',
          instruction: 'e4 を指す',
        },
        e3: {
          say: 'ナイトを f3 へ。e5 を攻めます。',
          instruction: 'ナイトを f3 へ',
        },
        e4: {
          say: 'そしてビショップを c4 へ。対角線をよく見てください。行き着く先は f7 です。',
          instruction: 'ビショップを c4 へ',
        },
        e5: {
          say: '黒はナイトを展開し、f7 を気にしていません。指せる手ですが、続きを知っていなければなりません。',
        },
        e6: {
          say: 'ナイトを g5 へ。これで二つの駒が f7 を攻め、f7 を守るのはキングだけです。',
          instruction: 'ナイトを g5 へ',
        },
        e7: {
          say: '黒は中央で反撃します。ポーンを取りましょう。',
          instruction: 'e ポーンで d5 を取る',
        },
        e8: {
          say: 'これが失敗です。d5 をナイトで取り返すと、f7 の守りが足りなくなります。罠のすべてはこの一手にかかっています。',
        },
        e9: {
          say: 'ナイトで f7 を取ります。駒を一つ捨てますが、理由はわかっています。',
          instruction: 'ナイトで f7 を取る',
        },
        e10: {
          say: 'クイーンを f3 へ。チェック、そして同時に d5 のピンされたナイトも攻めます。',
          instruction: 'クイーンを f3 へ',
        },
        e11: {
          say: '8手目で黒のキングは盤の真ん中、d5 のナイトは二重に攻められ、白にはまだ展開する駒が全部残っています。駒一つの代償として十分すぎます。',
        },
        e12: {
          say: '今度は側を入れ替えます。あなたは黒で、これを全部避けなければなりません。',
        },
        e13: {
          say: '中央で答えましょう。',
          instruction: 'e5 を指す',
        },
        e14: {
          say: 'ポーンを守りましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e15: {
          say: 'キング側のナイトを展開しましょう。',
          instruction: 'ナイトを f6 へ',
        },
        e16: {
          say: 'ナイトが g5 に来ました。唯一の答えは、中央を叩くことです。',
          instruction: 'd5 を指す',
          hint: 'd7 のポーンが2マス進み、ついでに c4 のビショップを攻めます。',
        },
        e17: {
          say: 'そしてこれが罠全体を打ち消す手、ナイト a5 です。d5 を取り返す代わりに、c4 のビショップを攻めます。',
          instruction: 'c6 のナイトを a5 へ',
          hint: 'ポーンを取り返さないこと。白が待っているのはまさにそれです。ビショップを狙いましょう。',
        },
        e18: {
          say: 'ビショップは逃げるしかなく、f7 を攻める駒は一つだけになりました。黒は最悪でも d5 のポーンを返すだけです。たった一手で、フェガテロは消えました。',
        },
      },
      'piege-elephant': {
        title: 'エレファント・トラップ',
        summary:
          'ただで落ちそうに見えるポーンと、駒を得するために捨てるクイーン。クイーンズ・ギャンビットでいちばん得な罠です。',
        opening: 'クイーンズ・ギャンビット・ディクラインド',
        risk: '代償なし',
        theme: '働きすぎの守り駒',
        caution:
          '自分からは何もしかけません。白が指す理由のない d5 での取りを待つだけです。しかける罠ではなく、利用する罠です。',
        e1: {
          say: 'しかけるより、かかることのほうが多い罠です。あなたは黒で、白に取れないポーンを取らせます。',
        },
        e2: {
          say: '左右対称に答えましょう。',
          instruction: 'd5 を指す',
        },
        e3: {
          say: 'クイーンズ・ギャンビットです。d5 のポーンを e ポーンで支えましょう。',
          instruction: 'e6 を指す',
        },
        e4: {
          say: 'キング側のナイトを展開しましょう。',
          instruction: 'ナイトを f6 へ',
        },
        e5: {
          say: 'ビショップが f6 のナイトをクイーンの前でピンします。白が信じ込むのは、このピンです。',
        },
        e6: {
          say: 'ナイトを b8 から d7 へ。f6 の守りを増やし、そして罠をしかけます。',
          instruction: 'b8 のナイトを d7 へ',
          hint: 'b8 のナイトは d7 へ。ほかのどこでもありません。',
        },
        e7: {
          say: 'e ポーンで取り返しましょう。',
          instruction: 'e6 のポーンで d5 を取る',
        },
        e8: {
          say: 'これです。f6 のナイトがピンされているから、白は d5 で取りました。でも本当はピンされていません。後ろにあるものは、これから得るものより価値が低いのです。',
        },
        e9: {
          say: 'f6 のナイトで、そのナイトを取りましょう。そう、クイーンを失います。',
          instruction: 'f6 のナイトで d5 を取る',
          hint: 'ピンされていてもナイトは動けます。やりましょう。',
        },
        e10: {
          say: 'そして罠の主役の手、ビショップ b4、チェックです。',
          instruction: 'ビショップを f8 から b4 へ',
        },
        e11: {
          say: '白はクイーンを間に入れるしかありません。取りましょう。',
          instruction: 'd2 のクイーンを取る',
        },
        e12: {
          say: 'そして d8 のマスに居座っているビショップも取り返します。',
          instruction: 'キングで d8 を取る',
        },
        e13: {
          say: '数えましょう。クイーンとビショップを渡し、クイーンとナイトとビショップを得ました。駒を一つ得して、対局は勝ちです。教訓を覚えましょう。クイーンの前のピンは、動くことを禁じません。計算を求めるのです。',
        },
      },
      'piege-kieninger': {
        title: 'キーニンガー・トラップ',
        summary:
          'オープニングの真っ最中、8手目の窒息メイト。端で取ったポーンが、誰も見ていなかったファイルを開くからです。',
        opening: 'ブダペスト・ギャンビット',
        risk: 'ポーン一つ',
        theme: '窒息メイト',
        caution:
          'ブダペストは2手目でポーンを捨て、いつも取り返せるとは限りません。正しく受けられると、少し悪い局面を指すことになります。',
        e1: {
          say: 'ブダペスト・ギャンビット、そしていちばん美しいオープニングのメイト。あなたは黒です。',
        },
        e2: {
          say: 'まずナイトを f6 へ。',
          instruction: 'ナイトを f6 へ',
        },
        e3: {
          say: 'そしてギャンビット、e5 です。駒を働かせるためにポーンを差し出します。',
          instruction: 'e5 を指す',
        },
        e4: {
          say: 'ナイトを g4 へ。e5 のポーンを取り返しに行きます。',
          instruction: 'f6 のナイトを g4 へ',
        },
        e5: {
          say: '白がポーンを守りました。二つ目の攻め駒を加えましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e6: {
          say: 'ビショップ b4、チェック。無駄な手ではありません。白に b1 のナイトで防がせるのです。',
          instruction: 'ビショップを b4 へ',
        },
        e7: {
          say: 'クイーンを e7 へ。e ファイルに立ちます。このファイルを覚えておきましょう。メイトのすべてがここにあります。',
          instruction: 'クイーンを e7 へ',
        },
        e8: {
          say: '白は a3 でビショップを攻めます。自然な手ですが、失敗です。キングがまだ中央にいるのに、端のことにかまっています。',
        },
        e9: {
          say: 'ビショップは放っておきましょう。g4 のナイトで e5 のポーンを取り返します。',
          instruction: 'g4 のナイトで e5 を取る',
          hint: '取るのは g4 のナイトで、c6 のナイトではありません。',
        },
        e10: {
          say: '白がビショップを取りました。さあ、ナイト d3。チェックメイトです。',
          instruction: 'e5 のナイトを d3 へ',
          hint: 'e5 のナイトが d3 へ跳びます。疑う前に e ファイルを見てください。',
        },
        e11: {
          say: '窒息メイト。キングには行くマスがありません。クイーン、ビショップ、ナイトに囲まれています。e2 のポーンもナイトを取れません。e2 を離れれば、e7 のクイーンに向かってファイルが開くからです。',
        },
      },
      'piege-lasker': {
        title: 'ラスカー・トラップ',
        summary:
          'クイーンへの昇格で負け、ナイトへの昇格で勝つ、唯一のオープニングの罠。7手目のアンダープロモーションです。',
        opening: 'クイーンズ・ギャンビット・ディクラインド、アルビン・カウンターギャンビット',
        risk: 'ポーン一つ',
        theme: 'アンダープロモーション',
        caution:
          'アルビンはギャンビットです。保証なしにポーンを渡します。罠が決まるのは、白が5手目に自然な Bd2 を指したときだけです。',
        e1: {
          say: 'アルビン・カウンターギャンビット。あなたは黒で、最後にはポーンをナイトに昇格させます。クイーンではありません。',
        },
        e2: {
          say: 'd5 と答えましょう。',
          instruction: 'd5 を指す',
        },
        e3: {
          say: 'そしてアルビン、e5 です。',
          instruction: 'e5 を指す',
        },
        e4: {
          say: 'd ポーンを d4 へ突きましょう。そこからどかすのはとても大変です。',
          instruction: 'd4 を指す',
        },
        e5: {
          say: '白は d4 のポーンを片づけようと e3 を指します。これが罠の失敗です。自分のキングへの対角線を開いてしまいます。',
        },
        e6: {
          say: 'ビショップ b4、チェック。',
          instruction: 'ビショップを b4 へ',
        },
        e7: {
          say: 'd4 のポーンで e3 を取りましょう。',
          instruction: 'e3 で取る',
        },
        e8: {
          say: '白はビショップを取り、うまくいっていると思っています。ところが e3 のポーンは昇格まであと2マスで、f2 を守るのはキングだけです。',
        },
        e9: {
          say: 'f2 で取って、チェック。',
          instruction: 'e3 のポーンで f2 を取る',
        },
        e10: {
          say: 'そしてこのレッスンの主役の手。g1 のナイトを取り、**ナイト**に昇格します。チェックつきで。',
          instruction: 'g1 で取ってナイトに昇格する',
          hint: 'g1 には白のナイトがいます。昇格のメニューで、クイーンではなくナイトを選びましょう。',
        },
        e11: {
          say: 'ルークが取り返します。ビショップ g4、チェック。これで白のクイーンは助かりません。',
          instruction: 'ビショップを g4 へ',
        },
        e12: {
          say: 'キングは対角線でチェックされ、何をしてもビショップが d1 のクイーンを取ります。クイーンに昇格してもチェックにはなりますが、白に取られて何も残りません。知っておくべき、ただ一つのオープニングのアンダープロモーションです。',
        },
      },
      'piege-arche-de-noe': {
        title: 'ノアの箱舟',
        summary:
          '黒のポーンが三つ進み、白のビショップは行き場を失います。ルイ・ロペスでいちばん古い罠です。',
        opening: 'ルイ・ロペス',
        risk: '代償なし',
        theme: '捕まった駒',
        caution:
          '白のビショップが b3 へ引き、あなたの a と b のポーンが反撃を受けずに進めることが必要です。誰にでも通じるわけではありません。',
        e1: {
          say: 'ルイ・ロペス。あなたは黒で、白のビショップをポーンで閉じ込めます。大洪水と同じくらい古い罠なので、ノアの箱舟と呼ばれます。',
        },
        e2: {
          say: 'e5 と答えましょう。',
          instruction: 'e5 を指す',
        },
        e3: {
          say: 'ポーンを守りましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e4: {
          say: 'b5 のビショップが e5 の守り手を攻めています。a6 で追い払いましょう。',
          instruction: 'a6 を指す',
        },
        e5: {
          say: 'e5 のポーンをもう一度支えましょう。',
          instruction: 'd6 を指す',
        },
        e6: {
          say: '白が中央を開きました。b5 と答えましょう。ビショップはもうマスが足りません。',
          instruction: 'b5 を指す',
        },
        e7: {
          say: 'ビショップは b3 へ逃げ込みます。逃げ道を見てください。a2 と c2 は自分のポーンが占め、a4 と c4 はあなたのポーンが押さえます。もう何も残っていません。',
        },
        e8: {
          say: '中央で交換しましょう。ナイトで d4 を取ります。',
          instruction: 'ナイトで d4 を取る',
        },
        e9: {
          say: 'ポーンで取り返しましょう。',
          instruction: 'e5 のポーンで d4 を取る',
        },
        e10: {
          say: 'これが失敗です。白はビショップの心配をせず、クイーンで d4 を取り返しました。これからクイーンを追います。追う手の一つ一つが、ポーンをビショップへ近づけます。',
        },
        e11: {
          say: 'ポーンを c5 へ。クイーンを攻めます。',
          instruction: 'c5 を指す',
        },
        e12: {
          say: 'ビショップを e6 へ。もう一度追いながら展開します。',
          instruction: 'ビショップを e6 へ',
        },
        e13: {
          say: 'ビショップでチェックを防ぎましょう。',
          instruction: 'ビショップを d7 へ',
        },
        e14: {
          say: 'そして最後のポーン、c4 です。b3 のビショップは網にかかりました。',
          instruction: 'c4 を指す',
        },
        e15: {
          say: 'ビショップには行くマスがありません。a2 と c2 は自分のポーンがふさぎ、a4 と c4 はあなたのポーンが押さえています。次の手で落ちます。手順より仕組みを覚えましょう。ポーンは駒を捕まえられます。端へ引くビショップは、もう助からないことが多いのです。',
        },
      },
      'piege-englund': {
        title: 'エングルンド・トラップ',
        summary: '1手目でポーンを渡します。白がビショップを自然に展開すれば、8手目でメイトです。',
        opening: 'エングルンド・ギャンビット',
        risk: 'ポーン一つ',
        theme: 'バックランクメイト',
        caution:
          'この罠はすぐにポーン一つを失い、うまい相手は返してくれません。6手目に Nc3 と指されれば、悪い局面だけが残ります。早指しのために取っておきましょう。',
        e1: {
          say: '白は d4 と開きます。エングルンド・ギャンビットはすぐにポーンを差し出して答え、メイトで終わる罠をしかけます。',
        },
        e2: {
          say: 'e5 と突きましょう。白は取ります。まさにそれが狙いです。',
          instruction: 'e5 を指す',
        },
        e3: {
          say: 'ポーンはなくなりました。取り返すのではなく、攻めます。ナイトを c6 へ、e5 のポーンに当てます。',
          instruction: 'ナイトを c6 へ',
        },
        e4: {
          say: '白は f3 のナイトで守ります。攻め手をもう一つ、クイーンを e7 へ。',
          instruction: 'クイーンを e7 へ',
        },
        e5: {
          say: '白は f4 のビショップでまた守ります。ここでクイーンが b4 へ。チェックしながら、f4 のビショップと b2 のポーンに同時に当たります。',
          instruction: 'クイーンを b4 へ、チェック',
        },
        e6: {
          say: '白は d2 のビショップで防ぎます。b2 のポーンを取りましょう。クイーンが敵陣に入り込みます。',
          instruction: 'クイーンで b2 を取る',
        },
        e7: {
          say: 'これが失敗です。ビショップが c3 へ来て、クイーンを攻め、ファイルをふさぎます。強そうに見えます。でも負けです。',
        },
        e8: {
          say: 'ビショップ b4。c3 のビショップをキングの前でピンします。もう動けず、クイーンは安全です。',
          instruction: 'ビショップを b4 へ',
          hint: 'f8 のビショップが b4 へ出ます。e1 の白のキングに続く対角線です。',
        },
        e9: {
          say: '白はクイーンでビショップを守ります。かまわず取りましょう。',
          instruction: 'ビショップで c3 を取る',
        },
        e10: {
          say: '白はクイーンで取り返し、c1 のマスが空きます。クイーン c1、チェックメイトです。',
          instruction: 'クイーンを c1 へ',
          hint: '白の最下段は、b1 の自分のナイトがふさいでいます。a1 のルークは助けに来られません。',
        },
        e11: {
          say: 'なぜメイトなのか見てください。b1 のナイトは一度も動かず、a1 の自分のルークが c1 へ行くのを妨げています。キングには逃げ道も守り手もありません。8手でのバックランクメイトです。',
        },
        e12: {
          say: '今度は白を持ちます。黒のクイーンは b2 です。ビショップを c3 へ動かすと負けます。持ちこたえる手が一つあります。',
        },
        e13: {
          say: 'ナイト c3。ビショップと同じように対角線をふさぎますが、同じ致命的な形でキングの前にピンされることはありません。',
          instruction: 'ナイトを c3 へ',
          hint: 'c3 にマイナーピースを置かなければなりません。思いつくほうの駒ではありません。',
        },
        e14: {
          say: 'ビショップはやはり b4 へ来ますが、ピンはもう致命的ではありません。a1 のルークが最下段を守り、クイーンも閉じ込められていません。ポーン一つ得のままです。教訓。とても早くポーンを差し出されたら、危ないのはポーンではなく、動かすよう誘われている駒のほうです。',
        },
      },
      'piege-canne-a-peche': {
        title: 'フィッシング・ポール',
        summary:
          'g4 に餌としてナイトをぶら下げ、h5 にポーンを添えます。食いついた相手は h ファイルでメイトされます。',
        opening: 'ルイ・ロペス',
        risk: 'ナイト一つ',
        theme: 'キャスリングしたキングへの開いたファイル',
        caution:
          '白がナイトを取らなければ、ぶら下がったナイトと進んだ h ポーンだけが残り、見返りはありません。反射的に取る相手にしか効かない罠です。',
        e1: {
          say: 'フィッシング・ポール、つまり釣り竿。g4 に置いたナイトが餌、h5 のポーンが糸です。食いついた側は、自分のキングへの h ファイルを開いてしまいます。',
        },
        e2: {
          say: 'ごく普通のルイ・ロペスから始めます。中央で答えましょう。',
          instruction: 'e5 を指す',
        },
        e3: {
          say: 'ナイトでポーンを守りましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e4: {
          say: 'ビショップが b5 へ来ます。キング側のナイトを展開しましょう。',
          instruction: 'ナイトを f6 へ',
        },
        e5: {
          say: '白がキャスリングします。ここで餌です。ナイトを g4 へ。ほとんど何も狙っておらず、攻められるかもしれません。',
          instruction: 'ナイトを g4 へ',
        },
        e6: {
          say: 'h3 のポーンがナイトを攻めます。普通なら引くところです。そのまま置いておきましょう。',
        },
        e7: {
          say: 'h5 と突きましょう。ナイトを一度守り、何より h ファイルを開く準備をします。',
          instruction: 'h5 を指す',
          hint: 'h7 のポーンが2マス進みます。ナイトはその場に残ります。',
        },
        e8: {
          say: '白がナイトを取りました。h ポーンで取り返しましょう。h ファイルが開き、h8 のルークはもうキングを見ています。',
          instruction: 'h ポーンで g4 を取り返す',
        },
        e9: {
          say: '白のナイトは h4 を押さえるため e1 へ引きます。それでもクイーンを h4 へ。',
          instruction: 'クイーンを h4 へ',
        },
        e10: {
          say: '白は f3 でポーンを追います。g3 へ突きましょう。クイーンの行きたい h2 を攻めます。',
          instruction: 'g3 を指す',
          hint: 'g4 のポーンが1マス進みます。何も取りません。守るのです。',
        },
        e11: {
          say: 'クイーン h2。g3 のポーンが守っているのでキングは取れず、行くマスもありません。メイトです。',
          instruction: 'クイーンを h2 へ',
        },
        e12: {
          say: 'この仕組みは、この罠をはるかに超えて大切です。クイーンが着くマスをポーンが守っていれば、ただのチェックがメイトになります。ここでは g3 のポーンで、3手前に捨てたナイトから生まれました。',
        },
        e13: {
          say: 'あなたは白です。g4 のナイトは攻められていて、h5 が守っています。取れば自分の h ファイルが開きます。取らないこと。',
        },
        e14: {
          say: '中央で d4 と指しましょう。餌を無視して局面を開きます。早すぎる端の攻撃には、いつもこれが正解です。',
          instruction: 'd4 を指す',
          hint: '端の攻撃には、中央の手で答えましょう。',
        },
        e15: {
          say: 'ナイトは f2 へ狩りに来ますが、ポーン一つだけのことで、局面はしっかりしています。決まりを覚えましょう。端の攻撃には中央で答える。どちらの側でも通じます。',
        },
      },
      'piege-damiano': {
        title: 'ダミアーノ・ディフェンス',
        summary: '黒は f6 でポーンを守ります。ナイトを捨て、4手後にルークを取ります。',
        opening: 'オープンゲーム',
        risk: '代償なし',
        theme: '逃げ道のないキング',
        caution:
          'これはしかける罠ではありません。現れたときに加えられるようにしておく罰です。f6 は餌ではなく悪い手です。',
        e1: {
          say: 'ダミアーノ・ディフェンスは守りではなく失敗です。でも 1000 より下ではとても多いので、とがめ方を知っておく必要があります。',
        },
        e2: {
          say: 'キングの前のポーン。',
          instruction: 'e4 を指す',
        },
        e3: {
          say: 'ナイトを f3 へ、e5 を攻めます。',
          instruction: 'ナイトを f3 へ',
        },
        e4: {
          say: 'そして f6 です。黒はポーンを守りますが、よりによって、自分のキングから f6 を奪い、e8 への対角線をクイーンに開く、ただ一つの手です。',
        },
        e5: {
          say: 'ナイトで e5 を取りましょう。捨てるのです。理由もわかっています。',
          instruction: 'ナイトで e5 を取る',
          hint: 'f3 のナイトが e5 のポーンを取ります。そう、すぐに取り返されます。',
        },
        e6: {
          say: '黒が取り返しました。クイーン h5、チェック。f6 は自分のポーンが離れたばかりで、キングには良い逃げ場がありません。',
          instruction: 'クイーンを h5 へ、チェック',
        },
        e7: {
          say: '黒は g6 で防ぎます。チェックしながら e5 のポーンを取りましょう。対角線を見てください。クイーンが h8 のルークをにらんでいます。',
          instruction: 'クイーンで e5 を取る',
        },
        e8: {
          say: '黒はクイーンでチェックを防ぎます。ルークを取りましょう。',
          instruction: 'クイーンで h8 を取る',
          hint: 'e5 のクイーンが f6、g7 を通って h8 まで走ります。',
        },
        e9: {
          say: '数えましょう。ナイトを渡し、ポーン二つとルークを取りました。はっきりした得で、黒の局面はぼろぼろです。',
        },
        e10: {
          say: '今度はあなたが黒で、ナイトが e5 で取ったところです。ポーンで取り返すと負けます。持ちこたえる手が一つあります。',
        },
        e11: {
          say: 'クイーン e7。取り返しません。ナイトを攻め、e4 のポーンにもねらいをつけ、キングも守られたままです。',
          instruction: 'クイーンを e7 へ',
          hint: 'ナイトを取らないこと。攻めましょう。',
        },
        e12: {
          say: 'ナイトは去るしかなく、そのあと e4 のポーンを取れます。まだ少し悪いですが、生き延びました。教訓。キングの近くで駒を差し出されたら、まず取らなかったらどうなるかを考えましょう。',
        },
      },
      'piege-petroff': {
        title: 'ペトロフ・トラップ',
        summary:
          '黒があなたの手を1手よけいに真似します。ディスカバードチェック、そしてクイーンが落ちます。',
        opening: 'ペトロフ・ディフェンス',
        risk: '代償なし',
        theme: 'ディスカバードチェック',
        caution:
          '黒には単純でよく知られた受けがあります。本当にペトロフを指す相手には当てにしないこと。真似への罠で、定跡への罠ではありません。',
        e1: {
          say: 'ペトロフ。黒はナイトにナイトで答えます。考えは正しいのですが、1手よけいに真似るとクイーンを失います。',
        },
        e2: {
          say: 'キングの前のポーン。',
          instruction: 'e4 を指す',
        },
        e3: {
          say: 'ナイトを f3 へ。黒はナイト f6 と答えます。自分のポーンを守らず、あなたのポーンを攻めるのです。',
          instruction: 'ナイトを f3 へ',
        },
        e4: {
          say: 'e5 で取りましょう。黒は左右対称に取り返したくなります。',
          instruction: 'ナイトで e5 を取る',
        },
        e5: {
          say: 'そして黒が e4 で取りました。定番の失敗です。二つのナイトが中央にいますが、手番はあなたです。',
        },
        e6: {
          say: 'クイーン e2。黒のキングのファイルに立ち、間には自分のナイト。まさにそれが望みの形です。',
          instruction: 'クイーンを e2 へ',
          hint: 'e ファイルで、クイーンを敵のキングと並べましょう。',
        },
        e7: {
          say: '黒はナイトを f6 へ引きます。今、クイーンとキングの間にいるのは e5 のナイトだけ。動けばチェックです。',
        },
        e8: {
          say: 'ナイト c6。ディスカバードチェック、そして着いた先でナイトがクイーンを攻めます。',
          instruction: 'ナイトを c6 へ',
          hint: 'e5 のナイトは d8 のクイーンを攻めながら離れ、自分のクイーンのチェックを開きます。',
        },
        e9: {
          say: '黒はチェックに応じなければなりません。クイーンはまだ取られるままです。',
          instruction: 'd8 のクイーンを取る',
        },
        e10: {
          say: 'ナイト一つでクイーン。覚えたい仕組みはこれです。チェックを開きながら離れる駒は、守られたマスも含めて、どこへでも行けます。',
        },
        e11: {
          say: 'あなたは黒です。ナイトは e4、相手のクイーンは e2、そして後ろに自分のキング。ナイトを引けばクイーンを失います。',
        },
        e12: {
          say: 'クイーン e7。キングの前にクイーンを置きます。これで相手のナイトが離れても、キングへのディスカバードチェックはなく、クイーン交換になるだけです。',
          instruction: 'クイーンを e7 へ',
          hint: 'ナイトは動かさないこと。別の方法で e ファイルを守りましょう。',
        },
        e13: {
          say: '相手は引くしかなく、あなたはポーンを取り返し、対局は互角です。覚えましょう。遠くのクイーンに駒がピンされたら、逃げるより、自分のクイーンを間に入れるのが答えになることが多いのです。',
        },
      },
      'piege-mortimer': {
        title: 'モーティマー・トラップ',
        summary: '展開したナイトをわざと引き、ポーンを差し出します。取った側は駒を失います。',
        opening: 'ルイ・ロペス',
        risk: 'ポーン一つとテンポ',
        theme: 'チェックつきの両取り',
        caution:
          'ナイトを e7 へ引くのは、客観的には悪い手です。1テンポ失い、自分のビショップもふさぎます。白が断れば、ただ悪くなるだけです。',
        e1: {
          say: 'モーティマーの罠は醜い手を求めます。展開したナイトを引いて、取ってはいけないポーンを差し出すのです。',
        },
        e2: {
          say: '普通のルイ・ロペスです。中央で答えましょう。',
          instruction: 'e5 を指す',
        },
        e3: {
          say: 'ポーンを守りましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e4: {
          say: 'ビショップが b5 へ。キング側のナイトを展開しましょう。',
          instruction: 'ナイトを f6 へ',
        },
        e5: {
          say: '白は静かに d3 と指します。よく見てください。d2 のマスが空き、a5-e1 の対角線がキングまで通っています。罠のすべてがここにあります。',
        },
        e6: {
          say: 'c6 のナイトを e7 へ引きましょう。e5 のポーンを捨てます。わざとです。',
          instruction: 'c6 のナイトを e7 へ',
          hint: '引くのは c6 のナイトで、f6 のナイトではありません。',
        },
        e7: {
          say: '白がポーンを取りました。c6 と指しましょう。ビショップを攻め、何よりクイーンのために a5 への道を開けます。',
          instruction: 'c6 を指す',
          hint: 'c7 のポーンが1マス進み、b5 のビショップを攻めます。',
        },
        e8: {
          say: 'ビショップは c4 へ引き、b5 が空きます。クイーン a5。チェックしながら、5段目の e5 のナイトを見ています。',
          instruction: 'クイーンを a5 へ、チェック',
        },
        e9: {
          say: '白は c3 のナイトで防ぎます。e5 のナイトを取りましょう。',
          instruction: 'クイーンで e5 を取る',
        },
        e10: {
          say: 'ポーン一つで駒一つ。それを可能にしたのは相手の d3 です。これがなければ a5 はチェックにならず、罠もありませんでした。',
        },
        e11: {
          say: 'あなたは白です。黒のナイトが e7 へ引き、e5 のポーンはただに見えます。取らないこと。',
        },
        e12: {
          say: 'キャスリングしましょう。毒入りのポーンを無視し、キングを安全にします。黒がくれたのはポーンではなく、テンポなのです。',
          instruction: '小さいキャスリングをする',
          hint: 'e5 のポーンは餌です。この局面でいちばん堅実な手を指しましょう。',
        },
        e13: {
          say: 'キングは安全、相手のナイトは2手損し、e5 のポーンはあとで良い条件で落ちます。決まりはこうです。悪く見える手で差し出されたポーンは、ほとんどいつも毒入りです。',
        },
      },
      'piege-siberien': {
        title: 'シベリアン・トラップ',
        summary:
          'スミス・モラ・ギャンビットに対し、クイーンとナイトが h2 で出会います。10手目にメイトです。',
        opening: 'シシリアン、スミス・モラ・ギャンビット',
        risk: '代償なし。もうポーン一つ得です',
        theme: '支えられたクイーンのメイト',
        caution:
          '罠が決まるのは、白が9手目に h3 と指したときだけです。スミス・モラを知っている人は g3 と指し、何も起こりません。でもポーンはあなたの手元に残ります。',
        e1: {
          say: 'スミス・モラ・ギャンビット。白は展開のためにポーンを渡します。シベリアン・トラップは、知らずに指した人への罰です。',
        },
        e2: {
          say: 'シシリアンです。',
          instruction: 'c5 を指す',
        },
        e3: {
          say: '白が d4 と突きます。取りましょう。',
          instruction: 'c ポーンで d4 を取る',
        },
        e4: {
          say: 'そしてギャンビット、c3 です。線を開くため、二つ目のポーンを差し出します。受け入れましょう。',
        },
        e5: {
          say: 'c3 で取る。',
          instruction: 'd ポーンで c3 を取る',
        },
        e6: {
          say: '白がナイトで取り返します。あなたも展開しましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e7: {
          say: 'e6 と指しましょう。堅実で、キング側のビショップの道も開きます。',
          instruction: 'e6 を指す',
        },
        e8: {
          say: '白のビショップが c4 へ来ます。クイーン c7。やがてキャスリングする白のキングの前、h2 へまっすぐ続く対角線に立ちます。',
          instruction: 'クイーンを c7 へ',
          hint: 'クイーンが c7 へ、c7-h2 の対角線に出ます。',
        },
        e9: {
          say: '白がキャスリングします。キング側のナイトを展開しましょう。',
          instruction: 'ナイトを f6 へ',
        },
        e10: {
          say: '白はクイーンを e2 へ。ここで餌です。ナイトを g4 へ。クイーンが行きたい h2 のマスを守ります。',
          instruction: 'ナイトを g4 へ',
          hint: 'f6 のナイトが g4 へ跳びます。着いた先でどのマスを守るか見てください。',
        },
        e11: {
          say: '白は追い払おうと h3 と指します。これが失敗です。ポーンが h2 を離れ、クイーンはそこに着くだけ。ただし1テンポ稼げればの話です。',
        },
        e12: {
          say: 'ナイト d4。引かずに相手のクイーンを攻め、必要な1テンポをちょうど稼ぎます。',
          instruction: 'c6 のナイトを d4 へ',
          hint: 'c6 のナイトが d4 へ跳び、e2 のクイーンを攻めます。',
        },
        e13: {
          say: '白がナイトを取ります。クイーン h2。g4 のナイトが守っているので、キングは取れません。メイトです。',
          instruction: 'クイーンを h2 へ',
        },
        e14: {
          say: '片方が着地するマスをもう片方が守っていれば、二つの駒で十分です。チェスでいちばん得な形で、これからあらゆるところで目にします。',
        },
        e15: {
          say: 'あなたは白です。相手のナイトが g4 に来て、クイーンが h2 をにらんでいます。h3 はその場で負けです。',
        },
        e16: {
          say: 'g3 と指しましょう。ポーンが c7-h2 の対角線に入り、クイーンの道はなくなり、罠は消えます。',
          instruction: 'g3 を指す',
          hint: 'ナイトを追わないこと。クイーンの対角線を断ちましょう。',
        },
        e17: {
          say: '狙いは消え、ギャンビットを続けられます。一般的な答えを覚えましょう。クイーンと駒の連携には、駒を追うより線をふさぐほうが良いのです。',
        },
      },
      'piege-francaise-avance': {
        title: 'フレンチ・アドバンスの罠',
        summary:
          'd4 のポーンを三回攻めます。白がビショップを d3 へ展開すれば、ポーンの鎖が崩れ、ポーンを一つ得します。',
        opening: 'フレンチ・ディフェンス、アドバンス・バリエーション',
        risk: '代償なし',
        theme: '働きすぎの守り駒',
        caution:
          'この罠で得るのは駒ではなくポーンです。その代わり、とてもよく現れます。負けにつながる Bd3 が、まったく自然な手だからです。',
        e1: {
          say: 'フレンチのアドバンス。白が中央を閉じ、対局はたった一つのポーン、d4 を中心に回ります。',
        },
        e2: {
          say: 'フレンチは e6 から始まります。',
          instruction: 'e6 を指す',
        },
        e3: {
          say: 'そして d5、中央に挑みます。',
          instruction: 'd5 を指す',
        },
        e4: {
          say: '白は e5 と突いて中央を閉じます。e5 のポーンは d4 が守っています。d4 こそ、この変化全体の本当の標的です。',
        },
        e5: {
          say: '根元を攻めましょう。c5 です。',
          instruction: 'c5 を指す',
        },
        e6: {
          say: '白は c3 で守ります。攻め手を加えましょう。ナイト c6。',
          instruction: 'ナイトを c6 へ',
        },
        e7: {
          say: 'そして三つ目、クイーン b6。d4 のポーンは三回攻められ、二回守られています。',
          instruction: 'クイーンを b6 へ',
          hint: 'クイーンが b6 へ、d4 と f2 を狙う対角線に出ます。',
        },
        e8: {
          say: 'これが失敗、ビショップ d3 です。展開に見えますが、d ファイルでクイーンの d4 への守りをさえぎります。b1 のナイトもまだ動いていません。',
        },
        e9: {
          say: 'd4 で取る。',
          instruction: 'c ポーンで d4 を取る',
        },
        e10: {
          say: '白が c ポーンで取り返します。もう一度、ナイトで取りましょう。',
          instruction: 'ナイトで d4 を取る',
          hint: 'c6 のナイトが d4 で取ります。すぐ取り返されますが、かまいません。',
        },
        e11: {
          say: 'そしてクイーンで取り返します。d4 に着いて、ついでに d3 のビショップにも当たります。',
          instruction: 'クイーンで d4 を取り返す',
        },
        e12: {
          say: 'きれいにポーン一つ得、しかも相手のビショップはまだ動かなければなりません。仕組みはこうです。ポーンの攻め手と守り手を数え、釣り合いが崩れた瞬間に取る。',
        },
        e13: {
          say: 'あなたは白です。d4 のポーンが三回攻められています。Bd3 はポーンを失います。数を保つ手を見つけましょう。',
        },
        e14: {
          say: 'ビショップ e2。控えめですが、d3 への道をふさがず、d4 の守り手を一つも減らしません。',
          instruction: 'ビショップを e2 へ',
          hint: 'f1 のビショップが出ます。でも、いちばん働きそうに見えるマスではありません。',
        },
        e15: {
          say: '数は釣り合い、局面は指せます。覚えましょう。閉じた形では、いちばん働くマスが正しいとは限りません。決めるのは守り手の数です。',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'クイーンズ・ギャンビット・アクセプテッドの罠',
        summary: '黒が c4 のポーンを取り、b5 で守ろうとします。その2手後、ルークを取ります。',
        opening: 'クイーンズ・ギャンビット・アクセプテッド',
        risk: 'ポーン一つ',
        theme: '開いた長い対角線',
        caution:
          '罠が決まるのは、黒が b5 と指し、そのあと c ポーンで b5 を取り返したときだけです。きちんと指す相手はポーンを返し、何も起こりません。',
        e1: {
          say: 'クイーンズ・ギャンビット。c4 のポーンを差し出します。取るのはまったく問題ありません。守ろうとするのが問題なのです。',
        },
        e2: {
          say: 'd4 から始めます。',
          instruction: 'd4 を指す',
        },
        e3: {
          say: 'そして c4、ギャンビットです。黒が取ります。',
          instruction: 'c4 を指す',
        },
        e4: {
          say: '静かに e3 と指しましょう。ビショップでポーンを取り返す準備をして、相手が守ろうとするか待ちます。',
          instruction: 'e3 を指す',
          hint: 'f1 のビショップの対角線を開く、控えめなポーンの手です。',
        },
        e5: {
          say: 'そして b5 です。黒は何としてもポーンを守ろうとします。何が起きたか見てください。b7 のマスが空き、長い対角線が a8 のルークへ通りました。',
        },
        e6: {
          say: 'a4。ポーンの鎖を根元から攻めます。',
          instruction: 'a4 を指す',
        },
        e7: {
          say: '黒は c6 で守ります。b5 で取りましょう。',
          instruction: 'a ポーンで b5 を取る',
        },
        e8: {
          say: '黒は c ポーンで取り返します。これが決定的な失敗です。c6 のマスも空き、f3-a8 の対角線が完全に通りました。',
        },
        e9: {
          say: 'クイーン f3。盤を横切って a8 のルークを見ています。',
          instruction: 'クイーンを f3 へ',
          hint: 'クイーンが f3 へ、e4、d5、c6、b7 を通る対角線に出ます。',
        },
        e10: {
          say: '黒は c6 のナイトで防ぎますが、守る駒がありません。チェックしながら取りましょう。',
          instruction: 'クイーンで c6 を取る',
        },
        e11: {
          say: '黒は d7 のビショップで防ぎます。ルークを取りましょう。',
          instruction: 'クイーンで a8 を取る',
        },
        e12: {
          say: 'ポーン一つでルーク一つ。教訓はどのギャンビットにも通じます。問題は取ったポーンではなく、それを守るためにひねり出すポーンの手の連続なのです。',
        },
        e13: {
          say: 'あなたは黒で、c4 のポーンを得ています。白が a4 と指しました。c6 で守れば対角線が開きます。はるかに良い手があります。',
        },
        e14: {
          say: 'e6 と指しましょう。ポーンを手放して展開します。クイーンズ・ギャンビット・アクセプテッドは昔からこう指されてきました。',
          instruction: 'e6 を指す',
          hint: 'ポーンを守るのはやめましょう。キング側のビショップの道を開きます。',
        },
        e15: {
          say: '白はポーンを取り返しますが、あなたの局面は健全で、a8 のルークもそのままです。ちょうどよいときに返すポーンは、悪いときに守り続けるポーンに勝ります。',
        },
      },
      'piege-ecossaise': {
        title: 'スコッチの罠',
        summary:
          '白が c6 で早く交換しすぎます。クイーンが f2 とナイトに同時に当たり、ポーン一つ得、相手のキングは中央に取り残されます。',
        opening: 'スコッチ・ゲーム',
        risk: '代償なし',
        theme: 'クイーンの両取り',
        caution:
          'この罠で得るのは駒ではなく、ポーン一つと相手のキャスリングの権利です。白にはここで見せるより良い守りがあります。得は控えめですが、本物です。',
        e1: {
          say: 'スコッチはとても早く中央を開きます。両者に戦いが生まれ、弱いマスが一つ残ります。f2 です。',
        },
        e2: {
          say: '中央で答えましょう。',
          instruction: 'e5 を指す',
        },
        e3: {
          say: 'ポーンを守りましょう。',
          instruction: 'ナイトを c6 へ',
        },
        e4: {
          say: '白が d4 と突きます。スコッチです。取りましょう。',
          instruction: 'e ポーンで d4 を取る',
        },
        e5: {
          say: '白がナイトで取り返します。ビショップ c5。敵陣でいちばん弱い f2 を狙って出ます。',
          instruction: 'ビショップを c5 へ',
        },
        e6: {
          say: 'そしてこれが失敗、c6 での交換です。無害に見えますが、f2 の守りをおろそかにし、ナイトを守られないまま残します。',
        },
        e7: {
          say: 'クイーン f6。一手で f2 と c6 のナイトを攻めます。',
          instruction: 'クイーンを f6 へ',
          hint: 'クイーンが f6 へ出ます。f ファイルと6段目を見てください。',
        },
        e8: {
          say: '白は d2 のクイーンで f2 を守ります。c6 のナイトは今、誰にも守られていません。でも、それを取るより良い手があります。',
        },
        e9: {
          say: 'チェックしながら f2 で取りましょう。クイーンを捨てますが、何が戻ってくるかわかっています。',
          instruction: 'クイーンで f2 を取る、チェック',
          hint: 'この手を判断する前に、これから落ちる駒を数えましょう。',
        },
        e10: {
          say: '白が取り返します。ビショップ f2、またチェック。今度は相手のクイーンを取ります。',
          instruction: 'ビショップで f2 を取る',
        },
        e11: {
          say: 'キングが取り返します。そして c6 のナイトも取り返します。',
          instruction: 'd ポーンで c6 を取る',
        },
        e12: {
          say: '数えましょう。ポーン一つ得、相手のキングは中央にいて、もうキャスリングできません。わずかなようで大きい差です。このレベルでは、キャスリングできなかったキングはひとりでに負けることが多いのです。',
        },
        e13: {
          say: 'あなたは白で、ナイトは d4、黒のビショップは c5 です。c6 での交換はポーンを渡すことになります。代わりに展開しましょう。',
        },
        e14: {
          say: 'ビショップ e3。d4 のナイトを守り、間接的に f2 を固め、邪魔なビショップの交換を申し出ます。',
          instruction: 'ビショップを e3 へ',
          hint: 'd4 のナイトを支えながら、クイーン側のビショップを展開しましょう。',
        },
        e15: {
          say: '黒のクイーンが f6 へ来ても、f2 は守られ、浮いた駒はありません。覚えましょう。「単純にする」交換は、テンポの贈り物であることが多いのです。何の守りをやめることになるか、確かめましょう。',
        },
      },
    },
    repertoire: {
      title: 'オープニングを理解する',
      description:
        'いちばんよく出会う六つのオープニングを、変化ではなく考え方で説明します。目標は、相手が本と違う手を指しても、8手目に何をすべきかわかることです。',
      italienne: {
        title: 'イタリアン・ゲーム',
        summary: 'いちばん古く、いちばん自然。どの駒も中央へ、寄り道なし。',
        e1: {
          say: 'イタリアンはいちばん素直な展開です。中央のポーン、ナイト、ビショップ。3手で三つの原則を守ります。',
        },
        e2: {
          say: 'キングの前のポーンから始めましょう。',
          instruction: 'e4 を指す',
        },
        e3: {
          say: 'ナイトを f3 へ。e5 のポーンを攻め、中央をにらみます。',
          instruction: 'ナイトを f3 へ',
        },
        e4: {
          say: 'そしてこのオープニングの名前の由来になった手、ビショップ c4 です。キングがキャスリングするまで黒陣でいちばん弱いマス、f7 を狙います。',
          instruction: 'ビショップを c4 へ',
          hint: 'f1 のビショップが対角線を c4 まで出ます。',
        },
        e5: {
          say: 'これが典型的な局面です。両者とも中央にポーン、そしてナイトとビショップが出ています。ジオコ・ピアノ、つまり「静かなゲーム」です。',
        },
        e6: {
          say: 'ここからの白の狙いは、キャスリングし、c3 と d4 で大きなポーンの中央を作ること。黒の狙いは c6 と d5 で、鏡に映したように同じことをすることです。',
        },
        e7: {
          say: '知っておくべき罠。早いメイトを期待してクイーンを h5 に出さないこと。黒は受けながら展開し、クイーンを追い回します。あなたは3テンポ損し、相手は3テンポ得します。',
        },
      },
      espagnole: {
        title: 'ルイ・ロペス',
        summary: '150年にわたり、最高レベルでいちばん指されてきたオープニングです。',
        e1: {
          say: '始まりはイタリアンと同じですが、ビショップは c4 ではなく b5 へ行きます。この小さな違いが対局全体を変えます。',
        },
        e2: {
          say: 'ビショップを b5 へ。e5 のポーンを守っている c6 のナイトを攻めます。',
          instruction: 'ビショップを b5 へ',
        },
        e3: {
          say: '黒はほとんどいつも a6 でビショップを追います。モーフィーの手です。つまり問いかけです。ビショップは取るのか、引くのか？',
        },
        e4: {
          say: 'c6 で取ると、黒はダブルポーンになりますがビショップペアを得ます。エクスチェンジ・バリエーションで、指しやすく単純です。a4 へ引けば緊張が続きます。これが本筋で、歴代の世界チャンピオン全員が指してきました。',
        },
        e5: {
          say: 'ルイ・ロペスの深い考えはこうです。c6 への狙いはすぐには実現しません。すぐに e5 のポーンを取っても、d4 で駒を取り返されます。これは黒を20手にわたって悩ませる**長期の**圧力なのです。',
        },
        e6: {
          say: '何よりこれを覚えましょう。ルイ・ロペスで白はゆっくり指します。c3、d3、Nbd2、Nf1、Ng3 と、ナイトが盤をぐるりと回って攻撃に加わります。これをスペイン式の駒運びと言います。',
        },
      },
      sicilienne: {
        title: 'シシリアン・ディフェンス',
        summary: '1.e4 へのいちばん戦闘的な答え。最初の一手から均衡が崩れます。',
        e1: {
          say: '1.e4 に対し、シシリアンは c5 と答えます。左右対称になる e5 ではなく、すぐに不均衡を作る c5 です。',
        },
        e2: {
          say: 'c5 を指しましょう。この一手が何千もの変化への扉を開きますが、背後の考えはいつも同じです。',
          instruction: 'ポーンを c5 へ',
        },
        e3: {
          say: 'なぜ e5 でなく c5 なのか？c ポーンは黒のビショップの対角線をふさがずに d4 を攻めるからです。そして何より、d4 での交換のあと、黒は中央のポーンが二つ、白は一つになります。',
        },
        e4: {
          say: 'd4 cxd4 のあと、白はナイトで取り返します。形を見てください。黒は端寄りのポーンを中央のポーンと交換しました。小さいけれど消えない得です。',
        },
        e5: {
          say: 'その代わり、白は展開で先行し、開いた d ファイルを持ちます。シシリアンは賭けです。形の得か、時間の得か。',
        },
        e6: {
          say: '白はたいていキング側を、黒は c ファイル沿いにクイーン側を攻めます。二つの競走が並んで進むので、とても鋭い対局になります。',
        },
        e7: {
          say: '始めたばかりなら、これだけ覚えましょう。c5、d6、Nf6、Nc6、e6、それから Be7 とキャスリング。シェヴェニンゲンと呼ばれる陣形で、何に対しても持ちこたえます。',
        },
      },
      francaise: {
        title: 'フレンチ・ディフェンス',
        summary: '岩のように堅い守り。欠点は一つだけで、それを直す計画もあります。',
        e1: {
          say: 'フレンチは 1.e4 に e6 と答えます。控えめな手ですが、次の d5 ですぐ中央に挑む準備です。',
        },
        e2: {
          say: 'e6 を指しましょう。静かな手ですが、次に本当の答えを用意しています。',
          instruction: 'ポーンを e6 へ',
        },
        e3: {
          say: 'そして d5。フレンチの本命の手です。黒が白の中央に正面から挑みます。',
          instruction: 'ポーンを d5 へ',
        },
        e4: {
          say: '形はとても堅固です。二つのポーンが互いに守り合っています。でも有名な欠点があります。白マスのビショップが、e6 と d5 の自分のポーンの後ろに閉じ込められるのです。',
        },
        e5: {
          say: '「フレンチの悪いビショップ」と呼ばれます。黒の計画は、その出口を見つけることに尽きます。b6 から Ba6 か、f6 を突いて対角線を開くかです。',
        },
        e6: {
          say: '黒のもう一つの計画は決まりきったものです。白のポーンの鎖の根元を c5 で攻めること。フレンチでは、c5 が遅かれ早かれほぼ必ず指されます。',
        },
      },
      'gambit-dame': {
        title: 'クイーンズ・ギャンビット',
        summary:
          '差し出されたようで、実は差し出されていないポーン。1.d4 のあとでいちばん堅実なオープニングです。',
        e1: {
          say: '1.d4 d5 のあと、白は c4 を指します。ギャンビットと言いますが、大ざっぱな呼び方です。ポーンを本当に捨てているわけではありません。',
        },
        e2: {
          say: 'c4 を指し、d5 のポーンを横から攻めましょう。これがクイーンズ・ギャンビットです。',
          instruction: 'ポーンを c4 へ',
        },
        e3: {
          say: '黒が c4 で取れば、白は e3 から Bxc4 で楽に取り返します。その間に中央を占めています。つまり取ることはポーンの得ではなく、中央を手放すことなのです。',
        },
        e4: {
          say: '黒への本当の問いは、d5 をどう守るかです。e6 なら、断るクイーンズ・ギャンビット。堅固ですがビショップを閉じ込めます。c6 ならスラブ。ビショップは自由なままです。',
        },
        e5: {
          say: 'どの変化でも白の計画は同じです。Nc3、Nf3、ピンのための Bg5、e3、Bd3、キャスリング。そしてちょうどよいときに e4 を突いて中央を開きます。',
        },
        e6: {
          say: '1.d4 の一般原則を覚えましょう。1.e4 よりゆっくりした対局になります。駒を動かして良い位置へ移し、優位を10手ではなく20手かけて築きます。',
        },
      },
      'est-indienne': {
        title: 'キングズ・インディアン・ディフェンス',
        summary: '相手に中央を渡す…あとでそれを壊すために。',
        e1: {
          say: 'キングズ・インディアンは、これまで学んだことをすべてひっくり返します。黒はわざと白に中央を全部取らせるのです。',
        },
        e2: {
          say: 'まずナイトを f6 へ。',
          instruction: 'ナイトを f6 へ',
        },
        e3: {
          say: '次に g6。ビショップのフィアンケットの準備です。',
          instruction: 'ポーンを g6 へ',
        },
        e4: {
          say: 'そしてビショップを g7 へ。長い対角線を一掃し、中央と白のクイーン側をまっすぐ狙います。',
          instruction: 'ビショップを g7 へ',
        },
        e5: {
          say: 'これが考え方です。g7 のビショップと f6 のナイトが、離れたところから白の中央に圧力をかけます。黒は中央を占めずに、狙うのです。',
        },
        e6: {
          say: '黒の定番の計画。キャスリングし、d6 を指し、それから e5 で中央を叩きます。白が d5 で閉じれば、黒は f5、f4、g5 と進めてキングを攻めます。チェスでも指折りの激しい対局です。',
        },
        e7: {
          say: '注意。これは難しいオープニングです。相手が築いている間、あわてずに待つことを求められます。閉じた局面が得意になってから取り入れましょう。',
        },
      },
    },
    ouverture: {
      title: '上手なオープニング',
      description:
        '三つの原則だけで、どの対局の最初の10手もきちんと指せます。変化を一つも暗記せずに。',
      'principes-ouverture': {
        title: '三つの原則',
        summary: '中央、展開、キングの安全。ほかのことはすべてここから出てきます。',
        e1: {
          say: 'オープニングの目的は三つだけです。中央を占める。駒を出す。キングを安全にする。最初の10手がこの三つに役立っていれば、上手に指せています。',
        },
        e2: {
          say: '第一の原則は中央です。中央のポーンを2マス進めましょう。e4 です。',
          instruction: 'ポーンを e4 へ',
          hint: 'e2 のポーンが2マス進みます。',
        },
        e3: {
          say: 'すばらしい。このポーンは d5 と f5 を押さえ、ビショップとクイーンの対角線を開きます。一手で三つの得です。',
        },
        e4: {
          say: '第二の原則は展開です。マイナーピースを中央に向けて出しましょう。ナイトを f3 へがいちばん自然な手です。もう e5 のポーンを攻めています。',
          instruction: 'ナイトを f3 へ',
          hint: 'g1 のナイトが f3 へ跳びます。',
        },
        e5: {
          say: '続けて、ビショップを出しましょう。c4 なら、序盤の黒陣でいちばん弱い f7 を狙います。',
          instruction: 'ビショップを c4 へ',
          hint: 'f1 のビショップが対角線に出ます。',
        },
        e6: {
          say: '第三の原則は安全です。キング側のマイナーピースは二つとも出たので、キャスリングできます。今しましょう。',
          instruction: '小さいキャスリングをする',
          hint: 'キングをつかみ、g1 に置きます。',
        },
        e7: {
          say: '4手で中央にポーンが一つ、展開した駒が二つ、そして安全なキング。完璧なオープニングです。しかも何も暗記していません。',
        },
      },
      'erreurs-ouverture': {
        title: '定番の四つの失敗',
        summary: '初心者が必ずすること。そして、なぜ高くつくのか。',
        e1: {
          say: '失敗その一。クイーンを早く出しすぎること。強い駒なので、つい出したくなります。どうなるか見てみましょう。',
        },
        e2: {
          say: '白がクイーンを h5 へ。f7 のメイトを狙っています。でも黒は楽に受け、そのあと駒を展開しながらクイーンを追い、テンポを得ます。',
        },
        e3: {
          say: '黒は守りながらナイトを出します。黒は展開し、白はしません。クイーンを追う手の一つ一つが、黒に1テンポを与えます。',
        },
        e4: {
          say: '失敗その二。オープニングで同じ駒を二度動かすこと。一手ごとに**新しい**駒を出すべきです。出す駒は八つ、使えるのはおよそ10手しかありません。',
        },
        e5: {
          say: '失敗その三。端の無駄なポーンの手。a3 や h3 は何も展開せず、中央も取らず、陣形を少し弱めます。2手の無駄です。',
        },
        e6: {
          say: '失敗その四。キングを動かすこと。中央に残るだけでなく、キャスリングの権利を永久に失います。とても苦しい対局になります。',
        },
        e7: {
          say: 'これだけ覚えましょう。一手ごとに新しい駒を中央へ、そして10手目までにキャスリング。それだけで悪いオープニングの8割は避けられます。',
        },
      },
    },
    milieu: {
      title: 'ミドルゲーム',
      description:
        '駒は出た、キングは安全…さて、どうする？でたらめに指す代わりに、計画を見つける方法です。',
      'colonnes-ouvertes': {
        title: 'オープンファイル',
        summary: 'ポーンのないファイルは高速道路。ルークのものです。',
        e1: {
          say: 'オープンファイルとは、白も黒もポーンが一つもないファイルのことです。ここでは d ファイルが開いたばかり。敵陣への入り口です。',
        },
        e2: {
          say: 'そこにルークを置きましょう。ミドルゲームでもエンドゲームでも、オープンファイルのルークは、自分のポーンの後ろに閉じ込められたルークよりはるかに価値があります。',
          instruction: 'ルークを d1 へ',
          hint: 'ルークの一つを、クイーンの後ろの d1 へ持ってきます。',
        },
        e3: {
          say: '原則には続きがあります。同じオープンファイルに重ねた二つのルークは、ほとんど止められません。そして7段目に届いたルークは、そこのポーンを食べ尽くします。',
        },
        e4: {
          say: '開いたファイルがなければ、**セミオープン**ファイルを探しましょう。自分のポーンはなく、敵のポーンがあるファイルです。そのポーンは動かない標的になります。',
        },
      },
      'avant-poste': {
        title: 'アウトポスト',
        summary: 'あなたのナイトが手出しされない前線のマス。どの駒もあこがれる場所です。',
        e1: {
          say: 'アウトポストとは、敵陣にある前方のマスで、自分のポーンに守られ、敵のポーンが決して攻撃できないところです。',
        },
        e2: {
          say: 'ここでは e5 のナイトがアウトポストにいます。黒の d と f のポーンはもう通り過ぎたか、なくなっているので、どの黒ポーンも追い払えません。対局の間ずっとそこにいられます。',
        },
        e3: {
          say: '敵陣の真ん中のアウトポストにいるナイトは、ルークに匹敵することがよくあります。こうしたマスをいつも探しましょう。相手がポーンを進めると、すぐに現れます。',
        },
      },
      'securite-roi': {
        title: 'キングの安全',
        summary: '前に動いていないポーンが三つ。それがなければ攻撃が来ます。',
        e1: {
          say: 'キャスリングを済ませ、前の三つのポーンが動いていないキングは、とても攻めにくいものです。守るべき形はこれです。',
        },
        e2: {
          say: 'キングの前で進んだポーンは、どれも消えない弱点を作ります。ここでは g6 が f6 と h6 のマスを、そして何より長い対角線を弱めました。',
        },
        e3: {
          say: '簡単な決まりです。キングの前のポーンを進めるのは、強いられたときか、逃げ道を作るときだけ。一つ突くごとに、扉を一つ開けることになります。',
        },
        e4: {
          say: 'そして裏返せばこうです。キングを攻めるときは、守り駒の数を数えること。攻めの駒が周りの守りより多ければ、攻撃開始。そうでなければ、まず駒の位置を良くしましょう。',
        },
      },
    },
    finale: {
      title: 'エンドゲーム',
      description:
        '駒は少なく、求められるのは正確さ。互角の対局はここで勝負がつきます。なのに、クラブの選手の多くは一度も学んでいません。',
      'roi-actif': {
        title: 'キングも戦力になる',
        summary: '対局の間ずっと隠れていたキング。エンドゲームでは前線に立ちます。',
        e1: {
          say: '盤にクイーンがいる限り、キングは隠れます。いなくなった瞬間、すべてが変わります。キングはナイトと同じくらい強い、攻めの駒になるのです。',
        },
        e2: {
          say: 'エンドゲームの最初の反射はいつも同じ。キングを中央へ。中央のキングは両側に届きますが、隅のキングはいつも遅れます。',
        },
        e3: {
          say: 'キングを中央へ歩かせましょう。',
          instruction: 'キングを進める',
          hint: 'キングが中央へ1マス進みます。',
        },
        e4: {
          say: 'エンドゲームでキングを働かせるのを忘れると、十分守れる局面を落とします。1200 Elo あたりから上で、おそらくいちばん高くつく失敗です。',
        },
      },
      opposition: {
        title: 'オポジション',
        summary: 'すべてのポーンエンドゲームを決める、キング同士の決闘です。',
        e1: {
          say: '一マスあけて向かい合う二つのキング。これがオポジションです。不思議なのはここからで、**動かなければならない**ほうが失います。道を譲るしかないからです。',
        },
        e2: {
          say: 'ここは白の手番なので、オポジションを持っているのは黒です。白のキングは脇へよけ、黒のキングが進みます。',
        },
        e3: {
          say: 'だからこそ決定的なのです。キングとポーン対キングでは、守るキングがポーンの前でオポジションを保てば引き分け。失えばポーンは通ります。',
        },
        e4: {
          say: '勝つ技術はこれです。ポーンより先に**キング**を進める。キングが道を開け、ポーンがついていきます。先にポーンを突くのが、勝ちを引き分けに変える定番の失敗です。',
        },
        e5: {
          say: '合言葉はこうです。ポーンエンドゲームでは、キングが先。いつもです。',
        },
      },
      'regle-du-carre': {
        title: '正方形のルール',
        summary: 'ひと目見れば、キングがポーンに追いつくかわかります。',
        e1: {
          say: 'a2 のあなたのポーンはクイーンになろうとしています。h4 の黒のキングは遠くにいます。追いつくでしょうか？数えずに一瞬で答えるコツがあります。',
        },
        e2: {
          say: 'ポーンから昇格のマスまでを一辺とする正方形を描きます。ここでは a2 から a8 まで、六マス分。だから正方形は六マス四方、a2 から f8 までです。',
        },
        e3: {
          say: '決まりはこうです。敵のキングがその正方形の**中**にいるか、中に入れるなら、ポーンに追いつきます。外にいて、あなたの手番なら、ポーンは通ります。',
        },
        e4: {
          say: 'ここでは黒のキングは h4、正方形の外です。ポーンを突けば、もう追いつけません。計算のいらない、図形の決まりです。',
        },
        e5: {
          say: '注意。正方形はポーンを突くたびに小さくなりますが、2段目から出るポーンは2マス進めます。だからその場合は3段目から数えます。',
        },
      },
      'pion-passe': {
        title: 'パスポーン',
        summary:
          'もうどの敵のポーンにも止められません。エンドゲームでは金と同じ重さの価値があります。',
        e1: {
          say: 'パスポーンとは、自分のファイルにも隣のファイルにも、止められる敵のポーンがいないポーンです。あとは走るだけ。',
        },
        e2: {
          say: 'エンドゲームでは、パスポーンがあるだけで相手は駒を一つ見張りにつけなければなりません。たとえ昇格しなくても、とても大きな利点です。',
        },
        e3: {
          say: 'もっと良いのは**守られた**パスポーン。別のポーンが支えています。相手はそれを取ることも、キングで長く止めておくこともできません。',
        },
        e4: {
          say: 'そして絶対に覚えたいタラッシュの法則。ルークはパスポーンの**後ろ**に置く。自分のポーンの後ろなら押すために、相手のポーンの後ろなら引き止めるために。',
        },
      },
      'finales-de-tours': {
        title: 'ルークのエンドゲーム',
        summary: '引き分けを守るフィリドール、勝つためのルセナ。暗記すべき二つの局面です。',
        e1: {
          say: 'エンドゲームのほぼ半分はルークエンドゲームで、その要は二つの局面にあります。まずはフィリドールの局面。あなたは黒で、ポーンが一つ少なく守っています。キングはポーンの前。ルークは自分の3段目、ここでは盤の6段目を押さえ、白のキングは前へ出られません。',
        },
        e2: {
          say: '白が前進する方法は一つだけ、ポーンを突くことでした。でも、これでキングの前に隠れる場所がなくなりました。それが合図です。ルークは6段目を離れ、いちばん後ろまで下がって、背後からチェックします。',
          instruction: 'ルークをいちばん後ろまで下げる',
          hint: 'ルークは b ファイルを下り、白のキングからできるだけ遠い b1 へ行きます。',
        },
        e3: {
          say: '白のキングが近づき、a8 のメイトを狙っています。あわてずに、背後からチェック。',
          instruction: 'f ファイルでチェックする',
          hint: 'ルークが最下段を b1 から f1 へ滑り、白のキングにチェックします。',
        },
        e4: {
          say: 'あとは続けるだけ。チェック、チェック、チェック。白のキングには隠れる場所がありません。ポーンはもう前に出ていて、盾にならないのです。チェックを逃れて離れれば、ポーンが落ちます。引き分けです。覚えましょう。ポーンが6段目に来るまではルークを6段目に。来たらすぐ、いちばん後ろへ。',
        },
        e5: {
          say: '二つ目はルセナの局面。今度はあなたが白で攻めます。ポーンは昇格まであと一歩、キングはその前。ルークは黒のキングが f ファイルを越えるのを防いでいます。問題は、キングが閉じ込められていること。出れば黒のルークがチェックで追い回します。',
        },
        e6: {
          say: '答えは「橋を架ける」と呼ばれます。キングが出る前に、ルークを4段目へ上げましょう。あとで隠れ場所になります。',
          instruction: 'ルークを f4 へ上げる',
          hint: 'ルークは f ファイルのまま、f1 から f4 へ動きます。',
        },
        e7: {
          say: 'さあ、キングが出ます。',
          instruction: 'キングを e7 へ出す',
          hint: 'キングはポーンの隣の e7 へ。ポーンは守られたままです。',
        },
        e8: {
          say: 'チェック。キングはジグザグに自分のルークのほうへ下りていき、ポーンを決して手放しません。',
          instruction: 'キングを d6 へ',
          hint: 'd6 でも、キングは d7 のポーンを守っています。',
        },
        e9: {
          say: 'またチェック。ジグザグは続きます。',
          instruction: 'キングを e6 へ',
          hint: 'e6 でも、キングは d7 のポーンを守っています。',
        },
        e10: {
          say: 'もう一度。あと一歩です。',
          instruction: 'キングを d5 へ',
          hint: 'キングが d5 へ。すぐ後ろの d4 は、あなたのルークがいる段です。',
        },
        e11: {
          say: 'だからルークは4段目で待っていたのです。間に入れましょう。これが橋です。キングに守られ、チェックを完全に止めます。',
          instruction: 'd4 にルークを入れて受ける',
          hint: 'ルークが f4 から d4 へ滑り、あなたのキングと黒のルークの間に入ります。',
        },
        e12: {
          say: 'もうチェックはなく、ポーンは昇格します。二つの手順を覚えましょう。守りはフィリドール。ルークを6段目に置き、ポーンが進んだらすぐいちばん後ろへ。攻めはルセナ。ルークを4段目へ、それからキングが出て、ルークが橋を架けます。',
        },
      },
    },
    tactique: {
      title: 'タクティクス',
      description:
        '駒得につながる形。1500 より下の人がいちばん伸びる章です。ほとんどの対局は、この六つのどれかで負けています。',
      'piece-en-prise': {
        title: '浮き駒',
        summary: '負ける原因の第一位。2秒の習慣で十分防げます。',
        e1: {
          say: '浮き駒とは、攻撃されているのに誰も守っていない駒のことです。ここでは e5 の黒ポーンがナイトに攻められ、守っている黒の駒はありません。',
        },
        e2: {
          say: '取りましょう。ただです。',
          instruction: 'e5 のポーンを取る',
          hint: 'ナイトが f3 から e5 へ跳びます。',
        },
        e3: {
          say: 'これが身につけたい反射です。**毎回**指す前に、自分に二つ問いましょう。一つ、相手は何を攻めている？二つ、何を守らずに残している？',
        },
        e4: {
          say: 'ただし注意。ここでは黒が c6 のナイトでポーンを守りました。今取ってもただの交換で、もらいものではありません。攻撃されていても**守られている**駒は、浮き駒ではないのです。',
        },
      },
      fourchette: {
        title: 'フォーク',
        summary: '駒は一つ、標的は二つ。すべては救えません。',
        e1: {
          say: 'フォークとは、一つの駒が同時に二つを攻めることです。どんな場面でも名人はナイト。飛び越えるうえに、来るのが見えにくいからです。',
        },
        e2: {
          say: '見てください。ナイトが c7 に着けば、e8 のキングと a8 のルークを同時に攻めます。',
        },
        e3: {
          say: 'あなたの番です。ナイトは今 b5、c7 まで一跳びです。そのマスに置いて、黒がどうなるか見てみましょう。',
          instruction: 'ナイトを c7 へ',
          hint: 'b5 のナイトが c7 へ跳びます。キングにチェック、同時にルークにも当たります。',
        },
        e4: {
          say: '黒のキングはチェックに応じるしかありませんでした。選択肢がない、それがロイヤルフォークの強さのすべてです。自分が助かる間に、ルークを見捨てるのです。取りましょう。',
          instruction: 'a8 のルークを取る',
          hint: 'c7 のナイトが a8 のルークを取りに行きます。',
        },
        e5: {
          say: '逆の場面もあります。あなたが**受ける**フォークです。c6 の黒ナイトは e5 と d4 まで一跳び。敵のナイトが近づくたび、あなたの駒二つに同時に届くマスを探しましょう。',
        },
        e6: {
          say: 'いちばん得なのは、キングに当たるフォークです。相手はチェックに応じる**義務**があり、もう一つの駒が落ちます。これをロイヤルフォークと言います。',
        },
      },
      clouage: {
        title: 'ピン',
        summary: 'もっと価値の高い駒の前で動けなくなった駒です。',
        e1: {
          say: 'ピン。もっと価値の高い駒の前で駒が動けなくなります。動けば後ろの駒が落ちます。',
        },
        e2: {
          say: 'ビショップを g5 へ。f6 のナイトを狙い、そのすぐ後ろには d8 の黒クイーンがいます。',
          instruction: 'ビショップを g5 へ',
          hint: 'c1 のビショップが対角線を上がります。d2、e3、f4、g5。',
        },
        e3: {
          say: 'これがピンです。f6 のナイトは、もうクイーンを渡さずには動けません。動かない標的になりました。何度攻めても逃げられません。',
        },
        e4: {
          say: 'ピンには二種類あります。クイーンの前のナイトのような**相対的な**ピン。駒はルール上動けますが、高くつきます。',
        },
        e5: {
          say: 'そして**絶対的な**ピン。後ろにいるのがキングの場合です。駒はまったく動けません。反則になるからです。ここでは c3 のナイトが b4 の黒クイーンにピンされています。',
        },
        e6: {
          say: '身につけたい反射です。敵の駒がピンされたら、もう一度攻めること。逃げられないので、いずれ落ちます。',
        },
      },
      enfilade: {
        title: 'スキュア',
        summary: 'ピンの逆。価値の高い駒が前にいて、動かなければなりません。',
        e1: {
          say: 'スキュアはピンの裏返しです。価値の高い駒が前、低い駒が後ろ。前を攻めるとよけるしかなく、後ろを取れます。',
        },
        e2: {
          say: 'ここでは黒のキングが e8、黒のルークが d8、どちらも同じ段です。その段に白のルークが来れば、キングにチェック…そして後ろのルークもにらみます。',
        },
        e3: {
          say: '線の上でも同じです。a1 の白ルークは d1 の黒ルークを狙っていますが、後ろにいるのは白のキングです。決してこうさせてはいけません。',
        },
        e4: {
          say: '実戦では、敵の駒が二つ並んだらスキュアを探しましょう。同じ段、同じファイル、同じ対角線。毎手この並びを確かめる習慣をつけましょう。',
        },
      },
      decouverte: {
        title: 'ディスカバードアタック',
        summary: '一つの駒がよけて、別の駒の利きを開けます。一手で二つの狙いです。',
        e1: {
          say: 'この並びを見てください。e1 の白ルーク、e5 のナイト、e8 の黒キング。三つとも e ファイルです。',
        },
        e2: {
          say: 'ナイトがルークの線をふさいでいます。でもよければ、ルークがすぐチェックします。しかもナイトは好きなところへ行けます。相手がチェックに対処する間に、何かを取りに行けるのです。',
        },
        e3: {
          say: 'ナイトを c6 へ。ディスカバードチェックをしながら、新しいマスからも攻めます。',
          instruction: 'ナイトを c6 へ',
          hint: 'ナイトがどう動いてもファイルは開きます。一つ選びましょう。',
        },
        e4: {
          say: 'チェスでいちばん得なタクティクスです。相手は一度に一つの狙いにしか応じられず、チェックがいつも優先だからです。',
        },
        e5: {
          say: 'その極みがダブルチェックです。ナイトがチェックし、**さらに**ルークの利きも開きます。どんな受けも効きません。取るのも、間に入れるのも無理。キングが動くしかありません。',
        },
      },
      'elimination-defenseur': {
        title: '守りの駒を消す',
        summary: 'よく守られた駒？まず守り手を片づけましょう。',
        e1: {
          say: 'e5 のポーンは c6 のナイトに守られています。だからただでは取れません。でも、そのナイトがいなくなったら？',
        },
        e2: {
          say: 'これが考え方のすべてです。標的ではなく、その守り手を攻める。守り手がいなくなれば、標的はひとりでに落ちます。',
        },
        e3: {
          say: 'だからルイ・ロペスはビショップを b5 へ出すのです。e5 のポーンを守る c6 のナイトを攻めます。間接的な狙いで、オープニング全体を形作ります。',
        },
        e4: {
          say: '敵の駒が邪魔なとき、力任せに叩かないこと。こう問いましょう。誰が守っている？そして、そちらを攻めるのです。',
        },
      },
      'echecs-prises-menaces': {
        title: 'チェック、取る手、狙い',
        summary: '勝つ手を見つける三つの質問。毎手、指す前に確かめましょう。',
        e1: {
          say: 'もう形は知っています。難しいのは実戦で見つけること。誰も「あるよ」とは教えてくれません。そのための習慣が三語です。**チェック**、**取る手**、**狙い**。この順に、いちばん強制的な手から始めます。',
        },
        e2: {
          say: '一つ目はチェック。ばかげて見えるものも全部挙げましょう。クイーンには三つあります。b3、d5、d8。d8 では取られます。b3 では何も得ません。では d5 は？',
          instruction: '得をするチェックをかける',
          hint: 'd5 のクイーンは g8 のキングに、そしてもう一方の対角線で a8 のルークに当たります。',
        },
        e3: {
          say: 'キングはよけるしかありませんでした。二つ目は取る手。攻撃されていて守られていないのは？ルークです。あなたのものです。',
          instruction: 'a8 のルークを取る',
          hint: 'クイーンが対角線を d5 から a8 へ上がります。',
        },
        e4: {
          say: '新しい局面です。習慣どおりに。チェックは？ありません。取る手は？これもなし。残るは三つ目、狙いです。一度に二つを攻める手を探しましょう。同じ段に並んだ黒のビショップとナイトに注目です。',
        },
        e5: {
          say: 'ただのポーンが両方を攻められます。どのポーンで、どこへ？',
          instruction: 'ポーンでビショップとナイトを攻める',
          hint: 'e4 のポーンが e5 へ。d6 と f6 に当たり、d4 のポーンが守っています。',
        },
        e6: {
          say: 'ナイトは逃げました。ビショップは同時には逃げられません。あなたのものです。',
          instruction: 'd6 のビショップを取る',
          hint: 'e5 のポーンが斜めに d6 で取ります。',
        },
        e7: {
          say: 'これが習慣です。チェック、取る手、狙い。まず自分の、それから相手の。初めは時間がかかります。数週間もすれば2秒になり、自分のフォークも相手のフォークも見逃さなくなります。',
        },
      },
      defendre: {
        title: '守る',
        summary: '駒が攻撃された？答えは四つ、順番に試しましょう。',
        e1: {
          say: '相手が何かを狙っています。答え方は四つ。攻めている駒を取る、線をふさぐ、逃げる、反撃する。この順に試しましょう。ここでは c2 の黒ナイトがキングにチェックし、a1 のルークも攻めています。',
        },
        e2: {
          say: '最初の問い。攻めている駒を取れますか？キングが逃げればルークが落ちます。でもクイーンはナイトに届きます。',
          instruction: 'ナイトを取る',
          hint: 'd1 のクイーンは c2 のナイトのすぐ隣にいます。',
        },
        e3: {
          say: '二つ目の答え、ふさぐ。黒のルークが最下段でチェックしています。取ることはできず、キングには行くマスがありません。間に駒を入れる必要があります。',
          instruction: 'f1 にビショップを入れて受ける',
          hint: 'd3 のビショップが f1 へ戻ります。ルークが取れば、キングがルークを取ります。',
        },
        e4: {
          say: '三つ目の答え、逃げる。h6 のポーンが g5 のビショップを攻めています。ポーンは1点。ビショップを守っても無駄で、交換すれば2点の損です。安全な場所へ移しましょう。',
          instruction: 'ビショップを安全な場所へ',
          hint: 'ビショップを h4 や f4 などへ引くか、f6 のナイトと交換しましょう。ただし h6 はだめです。g7 のポーンに取られます。',
        },
        e5: {
          say: '四つ目の答え、いちばん見事なのが反撃です。黒のクイーンが a4 のルークを攻めています。動かしてもよいのですが、まず相手よりも大きな狙いを探しましょう。ほかの駒にも当たるチェックです。',
          instruction: 'チェックで反撃する',
          hint: 'ナイトが f6 へ跳びます。キングにチェック、そして d7 のクイーンにも当たります。',
        },
        e6: {
          say: 'キングはチェックに対処しなければなりませんでした。クイーンにルークを取る暇はありません。クイーンはあなたのものです。',
          instruction: 'd7 のクイーンを取る',
          hint: 'f6 のナイトが d7 へ跳びます。',
        },
        e7: {
          say: '順番を覚えましょう。取る、ふさぐ、逃げる、反撃する。そして何より、狙いは当たる前に見ること。前のレッスンの習慣を相手に向けるのです。毎手指す前に、相手は何をしたいのかと問いましょう。',
        },
      },
      sacrifice: {
        title: '犠牲',
        summary: 'もっと良いもののために駒を捨てます。時間、線、裸のキングのために。',
        e1: {
          say: '犠牲とは、別のものを得るためにわざと駒を捨てることです。線を開く、キングをさらす、展開で3テンポ得をする。',
        },
        e2: {
          say: 'f7 への定番の犠牲。ビショップが身を捨てて、黒のキングを隠れ家から引きずり出します。3点とポーン一つの交換ですが、キングは盤の真ん中に出ていくことになります。',
        },
        e3: {
          say: '犠牲が正しいかどうか、どうやってわかる？得るものを点数ではなく**手数で**数えましょう。相手がキングを戻すのに3手かかるなら、あなたには駒を連れてくる3手の余裕があります。',
        },
        e4: {
          say: '初心者のための用心の決まり。最後まで読めているときだけ犠牲にすること。理由を言えない犠牲は、犠牲ではなく駒損です。',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — チェスを学び、指し、上達する',
    ogTitle: 'Le Coup Parfait — ようやくわかるチェス',
    androidApp: 'Androidアプリ',
    privacy: 'プライバシーポリシー',
    deleteAccount: 'アカウントを削除',
    installDesktop: 'パソコンにインストール',
    about: 'このサイトについて',
    admin: '管理',
    friends: 'フレンド',
    analysis: '対局を解析する',
    sharedAnalysis: '解析済みの対局',
    learn: '学ぶ',
    debut: '初勝利',
    debutDesc: 'チェスは初めて？駒、チェックメイト、最初の勝利まで数分です。',
    levelTest: 'レベルテスト',
    tier: 'あなたの段階',
    principles: '原則とチェックリスト',
    career: 'キャリア',
    leaderboard: 'ランキング',
    community: 'コミュニティ',
    signIn: 'ログイン',
    correspondence: '通信対局',
    credits: 'クレジットとライセンス',
    editor: '局面エディター',
    train: 'トレーニング',
    study: 'スタディ',
    studies: 'スタディ',
    endgames: 'エンドゲーム',
    glossary: '用語集',
    playFriend: '誰かと対局',
    playLichess: 'Lichess のプレーヤーと対局',
    play: '対局',
    local: '同じ画面で',
    computer: 'コンピューターと対局',
    computerDesc: '25段階。はじめの一手からグランドマスターまで。',
    liveGame: 'ライブ対局',
    lesson: '指導対局',
    watch: '対局を観る',
    watchSomeone: '{pseudo}の対局',
    forgotten: 'パスワードを忘れた',
    stakes: 'オープニングの狙い',
    openings: 'オープニング',
    more: 'その他すべて',
    settings: '設定',
    puzzles: '戦術問題',
    rush: 'パズルラッシュ',
    duel: 'パズル対決',
    reset: '新しいパスワード',
    stats: '統計',
    tournament: 'トーナメント',
    tournaments: 'トーナメント',
    computerTournament: 'コンピューターとのトーナメント',
    verify: 'アドレスの確認',
    vision: '盤の見え方',
    lessonNotFound: 'レッスンが見つかりません',
  },

  crash: {
    title: 'Le Coup Parfait を起動できませんでした',
    blurb: 'アプリ自体に問題が起きました。もう一度試すと、すべて読み込み直します。',
    retry: 'もう一度',
    reference: '問題の参照番号：',
  },

  bits: {
    challengeFrom: '{pseudo}さんから挑戦です',
    unrecognisedFormat: '形式を認識できません',
    paste: '貼り付け',
    asImage: '画像',
    flip: '反転',
    clear: '空にする',
    remove: '削除',
    toMove: '手番',
    beforeEachMove: '毎回指す前に',
    except: '例外：',
    syllabus: 'カリキュラム',
    refresh: '更新',
    chapter: '章',
    undo: '元に戻す',
    options: 'オプション',
    seeMyTier: '自分の段階を見る',
    whichGames: '表示する対局',
    watch: '観戦',
    back: '戻る',
    startPosition: '初期局面',
    aNameAndPassword: 'ユーザー名とパスワード',
    freeNoEmail: '無料、メール不要',
    playArrow: 'プレイ →',
    nextMove: '次の手',
    toEnd: '最後',
    capturedPieces: '取った駒',
    send: '送信',
    goDeeper: 'もっと詳しく',
    service: 'サービス',
    load: '読み込む',
    mainNav: 'メインナビゲーション',
    sections: 'セクション',
    needsAccount: 'アカウントが必要',
    quickNav: 'クイックナビゲーション',
    secondaryLinks: 'その他のリンク',
    erase: '消去',
    invitation: '招待',
    notification: '通知',
    giveUp: 'あきらめる',
    reset: 'リセット',
    analyse: '解析',
    goPlay: '対局へ',
    deadLinkShort: '使えないリンク',
    newRecord: '新記録！',
    show: '表示',
    hide: '隠す',
  },

  rest: {
    boardFixSquares: '盤上で直すマス：{cases}。',
    doorLearn: 'チェスをゼロから学ぶ',
    doorAnalyse: '対局を解析する',
    doorComputer: 'コンピューターと対戦',
    createAccount: 'アカウントを作成',
    community: 'コミュニティ',
    communityIntro:
      'ほかのプレイヤーと、一緒にすること。比べたり、再会したり、対局があなたの指し方について語ることを見たり。',
    leaderboardBlurb:
      '誰がどのくらいの強さで指しているか。持ち時間ごとに順位があり、パズルは別に数えます。',
    friendsBlurb:
      'あなたのアドレス帳。オンラインの人、挑戦してきた人、まだアカウントのない人に送る招待リンク。',
    statsBlurb:
      '対局が語るあなたの指し方。成績の悪いオープニング、合っている持ち時間、調子の悪い時間帯。',
    serverDown: 'サーバーに接続できません。',
    changeAvatar: 'アバターを変更',
    pickAvatar: 'アバターを選ぶ',
    yourAvatar: 'あなたのアバター',
    subscribeFailed: '購読を保存できませんでした。',
    browserRefused: 'ブラウザーが購読を拒否しました。',
    settingNotSaved: '設定は保存されませんでした。',
    sendFailed: '送信に失敗しました。',
    requestFailed: 'リクエストに失敗しました。',
    replayAnswer: '回答をもう一度聞く',
    askPlaceholder: '質問を入力…',
    askAboutPosition: 'この局面について質問する',
    driverChessnutUsb: 'Chessnut（ケーブル接続）',
    driverChessnutUsbModels: 'Air, Air+, Pro（試験的）',
    driverMillenniumUsb: 'Millennium（ケーブル接続）',
    driverMillenniumUsbModels: 'ChessLink（USB接続）',
    driverPegasusModels: '駒の有無を検知、LED付き',
    driverDgtModels: 'e-Board, Smart Board, USB-C（LEDなし）',
    noBluetooth: 'このブラウザーは Bluetooth に対応していません。',
    noHid: 'このブラウザーは WebHID に対応していません。',
    noSerial: 'このブラウザーは Web Serial に対応していません。',
    noStreams: 'シリアルポートで読み書きができません。',
    connectFailed: '接続できません。',
    gattFailed: 'GATT接続に失敗しました。',
    noCardChosen: '盤が選ばれていません。',
    cardDisconnected: '盤の接続が切れました。',
    cardDisconnectedWhy: '盤の接続が切れました：{raison}',
    boardMismatch: '盤が対局と一致しません。駒を正しい位置に戻してください。',
    levelBeginner: '入門',
    levelIntermediate: '中級',
    levelAdvanced: '上級',
    copyPosition: '局面をコピー（Ctrl+Shift+C）',
    positionCopied: '局面をコピーしました',
    copyFailed: 'コピーできません',
    clipboardRefused: 'ブラウザーがクリップボードへのアクセスを許可しませんでした。',
    searchPlayer: 'プレイヤーを検索…',
    searchPlayerAria: '一覧からプレイヤーを検索',
    nobodyByThatName: 'その名前の人は見つかりません。',
    whiteToMove: '白の手番',
    blackToMove: '黒の手番',
    whiteFlagged: '時間切れ：白の時計が0になりました。',
    blackFlagged: '時間切れ：黒の時計が0になりました。',
    promotionChoice: '昇格する駒の選択',
    chapterDone: '章を完了',
    wellPlayed: 'お見事',
    hideOpening: 'オープニング名を隠す',
    hideOpeningTitle: '隠す（設定で戻せます）',
    won: '勝ち',
    lost: '負け',
    drawn: '引き分け',
    noResult: '結果なし',
    white: '白',
    black: '黒',
    rowStart: '列の先頭を見る',
    rowNext: '列の続きを見る',
    maiaDown: 'Maia に接続できません。',
    engineCouldntPlay:
      'エンジンが指せませんでした。もう一度試すか、ページを再読み込みしてください。',
    unreadableResponse: '提供元の応答を読み取れません。',
    noStream: '提供元からストリームが返りませんでした。',
    evalOverTime: '対局中の評価の推移',
    previousMove: '前の手',
    seeYouSoon: 'またね！',
    installApp: 'アプリをインストール',
    theOpponent: '相手',
    theComputer: 'コンピューター',
    justNow: 'たった今',
    liveServerDown: '対局サーバーに接続できません。その間はコンピューターと対局できます。',
    explorer: 'エクスプローラー',
    openingExplorer: 'オープニング・エクスプローラー',
    computerTournament: 'コンピューターとのトーナメント',
    today: '今日、',
    ratingCurveAria: '{categorie}レーティング：開始時 {depart}、現在 {arrivee}、{parties}局。',
    askEngineConfirm: 'エンジンに最善手を尋ねますか？\n\n相手には対局チャットで通知されます。',
  },

  catalog: {
    setMaison: 'オリジナル',
    setMaisonHint: '小さくても見やすい、六つの塗りつぶしの形。',
    setStauntonHint: '1849年からの大会標準。',
    setMeridaHint: 'くっきりした輪郭で、小さくても見やすい。',
    setAlphaHint: 'どっしりした形。余計な飾りはなし。',
    setChessnutHint: '簡素で現代的。',
    setFantasy: '幻想',
    setFantasyHint: '彫刻のような立体感、やわらかな影。',
    setCeltic: 'ケルト',
    setCelticHint: '組みひも模様と彫り線。',
    setSpatial: 'スペース',
    setSpatialHint: '遠近感のある未来的な形。',
    setRhosHint: '平塗りの色、パブリックドメイン。',
    setPixelHint: '8ビットの盤へのオマージュ。',
    setLetter: '文字',
    setLetterHint: '頭文字だけ。最高の見やすさ。',
    boardAurore: 'オーロラ',
    boardNoyer: 'ウォールナット',
    boardMarbre: '大理石',
    boardArdoise: 'スレート',
    boardMousse: '苔',
    boardPapier: '紙',
    boardNeon: 'ネオン',
    boardSepia: 'セピア',
    matIvory: '象牙',
    matMarble: '大理石',
    matGlass: 'ガラス',
    colClassic: '象牙と黒檀',
    colClassicHint: '本物の大会用セットの色。',
    colPure: '白と黒',
    colPureHint: '最大のコントラストで、迷いなし。',
    colWood: 'メープルとウォールナット',
    colWoodHint: '2種類の木、あたたかい色。',
    colMarble: '大理石',
    colMarbleHint: '冷たく石のように。',
    colTheme: 'テーマに合わせる',
    colThemeHint: '駒が盤の色になります。',
    colCustom: 'カスタム',
    colCustomHint: '2つの色を自分で選びます。',
    careerGate: 'キャリアにはアカウントが必要です',
    careerGateWhy: '12の章と、残り続ける進み具合。タブを閉じて消えてしまっては意味がありません。',
    careerGain1: '星、階級、実績が残ります',
    careerGain2: 'どの端末でも前回の続きから',
    careerGain3: '章ごとに、本当の実力に合わせた相手',
    tourneyGate: 'トーナメントにはアカウントが必要です',
    tourneyGateWhy:
      'アリーナは何ラウンドも組み合わせを作ります。対局の合間にあなたを見つけられなければなりません。',
    tourneyGain1: 'アリーナを作り、ほかのプレイヤーを登録',
    tourneyGain2: 'ラウンドをまたいで続く順位',
    tourneyGain3: 'コンピューター相手のひとり大会、順位表つき',
    friendsGate: '友だちリストにはアカウントが必要です',
    friendsGateWhy: '友だちはユーザー名で見つけ合います。まず名前が必要です。',
    friendsGain1: 'リンクなしで、ワンクリックで挑戦',
    friendsGain2: '誰がオンラインで、誰が手を待っているかがわかる',
    friendsGain3: 'あなたの名前の招待リンク',
    corrGate: '通信対局にはアカウントが必要です',
    corrGateWhy:
      '何日も続く対局は、戻るたびにあなたを見分けなければなりません。でないと最初にタブを閉じた時点で失われます。',
    corrGain1: '自分のペースで、いくつもの対局を同時に',
    corrGain2: 'どこで自分の番かを教えるカウンター',
    corrGain3: '手と手の間に何も開いておかなくていい',
    statsGate: '統計にはアカウントが必要です',
    statsGateWhy:
      '保存した対局から計算します。アカウントがなければ、どの対局も誰のものでもありません。',
    statsGain1: '対局ごとの正確度と推定レーティング',
    statsGain2: 'よく指すオープニングとその成績',
    statsGain3: '一番点を失っている局面の段階',
    studiesGate: 'スタディにはアカウントが必要です',
    studiesGateWhy:
      'スタディはあなたのもので、次に来たときも残っています。持ち主がわからなければなりません。',
    studiesGain1: '注釈つきの局面を保存して続きから',
    studiesGain2: '変化をコメントごと保存',
    dailyGate: '今日の挑戦にはアカウントが必要です',
    dailyGateWhy: '全員に同じ局面、1日1回。連続記録は時間をかけて数えるものです。',
    dailyGain1: '連続日数と自己記録',
    dailyGain2: 'その日の目標とポイント',
    dailyGain3: 'ふつうのパズルは、これまでどおり自由で無制限',
  },

  announce: {
    fromTeam: 'チームからひとこと',
    forYou: 'あなたへのメッセージ',
    signed: '{auteur} より',
    dismiss: 'このメッセージを閉じる',
  },

  admin: {
    title: '管理',
    tabTools: 'ツール',
    halfMovesGames: '{n}局',
    announceSend: '送信',
    notFound: 'このページは存在しません',
    tryAgain: '少し後でもう一度お試しください。',
    serverDown: 'サーバーに接続できません。',
    modeComputer: 'コンピューターと対局',
    modeTournament: 'トーナメント',
    modeCorrespondence: '通信対局',
    paceRapid: 'ラピッド',
    paceClassical: 'クラシカル',
    puzzles: '戦術問題',
    statusCheckmate: 'チェックメイト',
    statusResign: '投了',
    statusTimeout: '時間切れ',
    statusStalemate: 'ステイルメイト',
    filterAll: 'すべて',
    filterOnline: 'オンライン',
    actionImpossible: '操作できません。',
    search: '探す',
    online: 'オンライン',
    gamesCount: '{n}局',
    password: 'パスワード',
    onlineMeasure: 'オンライン',
    toFix: '直すマス',
    recentGames: '最近の対局',
    white: '白',
    black: '黒',
    deleteGame: 'この対局を削除',
  },

  parts: {
    avatarChess: 'チェス',
    avatarChessHint: 'ゲームの駒。テーマに合わせて。',
    avatarAnimals: '動物',
    avatarAnimalsHint: '小さくしても一番見分けやすい。',
    avatarCreatures: '空想の生き物',
    avatarCreaturesHint: '空想が好きな方に。',
    avatarNature: '自然',
    avatarNatureHint: 'シンプルで見やすく、控えめ。',
    avatarObjects: 'もの',
    avatarObjectsHint: 'マスコットではない、ちょっとした個性。',
    checkmate: 'チェックメイト',
    gains: '{n}点の得',
    gainsOne: '{n}点の得',
    loses: '{n}点の損',
    losesOne: '{n}点の損',
    evenTrade: '対等な交換',
    safeSquare: '安全なマス',
    withCheck: ' · チェック',
    defaultVoice: '標準の音声',
    systemDefaultVoice: 'システム標準の音声',
    neuralDown: 'ニューラル音声サーバーが応答しません。',
    engineSlow: 'エンジンの起動に時間がかかりすぎています。',
    engineStopped: 'エンジン停止',
    engineNotStarted: 'エンジン未起動',
    analysisCancelled: '解析を中止しました',
    positionRejected: '無効な局面です。エンジンで解析できません。',
    iaUnreadable: '提供元の応答を読み取れません。',
    iaNoStream: '提供元からストリームが返りませんでした。',
    loading3d: '3Dを読み込み中…',
    iaModelUnavailable:
      'このモデルはお使いのキーでは利用できません。一覧から別のものを選んでください。',
    iaKeyRefused: 'キーが拒否されました。設定で確認してください。',
    iaOutOfCredit: 'この提供元の利用枠を使い切りました。',
    iaNoSuchModel: 'このモデルは提供元にありません。別のものを選んでください。',
    iaTooMany: 'リクエストが続きすぎています。数秒お待ちください。',
    iaUnreachable:
      'サービスに接続できません。お使いのコンピューターで動かしている場合は、ウェブページへの応答を許可してください（Ollama では OLLAMA_ORIGINS 変数）。',
    iaTimeout: '提供元の応答に時間がかかりすぎました。',
    iaPickModel: '先にモデルを選んでください。',
    iaEnterKey: '先にキーを入力してください。',
    iaServerError:
      '提供元で問題が起きています（エラー {code}）。少ししてからもう一度お試しください。',
    iaNoProvider: '提供元が設定されていません。',
  },

  common: {
    readMore: '続きを読む',
    moveNumber: '{n} 手目',
    moveNumberLower: '{n} 手目',
    by: '作成：{nom}',
    assistant: 'アシスタント',
    evaluation: '評価値：{valeur}',
    minutes: '{n}分',
    minutesPlusSeconds: '{min}分 + {s}秒',
    seconds: '{n}秒',
    gamesShort: '{n}局',
    white: '白',
    black: '黒',
    bullet: 'ブレット',
    blitz: 'ブリッツ',
    rapid: 'ラピッド',
    classical: 'クラシカル',
    correspondence: '通信対局',
    puzzle: '戦術問題',
    versus: '相手：{nom}',
    loading: '読み込み中…',
    error: 'エラー',
    retry: 'もう一度',
    cancel: 'キャンセル',
    confirm: '確定',
    close: '閉じる',
    save: '保存',
    back: '戻る',
    next: '次へ',
    previous: '前へ',
    copy: 'コピー',
    copied: 'コピーしました！',
    share: '共有',
    yes: 'はい',
    no: 'いいえ',
    of: '/',
    you: 'あなた',
    computer: 'コンピューター',
    guest: 'ゲスト',
    anonymous: '匿名',
  },
}
