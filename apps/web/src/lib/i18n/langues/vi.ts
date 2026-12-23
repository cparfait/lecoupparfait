/**
 * Tiếng Việt — le vietnamien.
 *
 * Traduction en cours : le menu, l'accueil, les réglages, l'inscription et la
 * partie. Le reste remonte à l'anglais, clé par clé ; `check:langues` mesure
 * ce qui manque.
 *
 * Les phrases qui portent un nombre évitent l'accord (« coups : {n} ») dans les
 * langues à plusieurs pluriels : `t()` ne choisit pas de forme plurielle.
 */

import type { Traduction } from '../dictionary.ts'

export const vi: Traduction = {
  nav: {
    today: 'Hôm nay',
    me: 'Tôi',
    everything: 'Mọi thứ khác',
    everythingHint: 'Toàn bộ ứng dụng, sắp theo việc bạn muốn làm',
    restOfSection: 'Phần còn lại của mục {rubrique}',
    home: 'Trang chủ',
    play: 'Chơi',
    career: 'Sự nghiệp',
    careerHint: 'Mười hai chương, từ nước đi đầu tiên đến chiến thắng rõ ràng đầu tiên',
    puzzles: 'Câu đố',
    openings: 'Khai cuộc',
    endgames: 'Tàn cuộc',
    analysis: 'Phân tích',
    vision: 'Nhìn bàn cờ',
    glossary: 'Thuật ngữ',
    glossaryIntro:
      '{n} thuật ngữ giải thích bằng lời đơn giản: luật chơi, lực lượng, các giai đoạn ván cờ và những mẫu mà huấn luyện viên nhận ra và gọi tên được trong ván của bạn. {illustres} thuật ngữ có minh họa trên bàn cờ: tên có một dấu chấm. Loa bên phải mỗi từ đọc to phần giải thích.',
    famRegles: 'Luật chơi',
    famPieces: 'Quân cờ và lực lượng',
    famPhases: 'Các giai đoạn của ván cờ',
    famEvaluation: 'Đánh giá và lối chơi',
    famMotifs: 'Mẫu chiến thuật',
    leaderboard: 'Bảng xếp hạng',
    friends: 'Bạn bè',
    editor: 'Trình dựng cờ',
    studies: 'Nghiên cứu',
    settings: 'Cài đặt',
    signIn: 'Đăng nhập',
    signUp: 'Tạo tài khoản',
    signOut: 'Đăng xuất',
    menu: 'Menu',
    community: 'Cộng đồng',
    tools: 'Công cụ',
    more: 'Thêm',
    moreHint: 'Cộng đồng, công cụ, tài khoản và cài đặt',
    account: 'Tài khoản',
    about: 'Giới thiệu',
    credits: 'Ghi công và giấy phép',
    installDesktop: 'Cài trên máy tính',
    privacy: 'Quyền riêng tư',
    admin: 'Quản trị',
    updatesAvailable: 'Có {n} bản cập nhật',
    vsComputer: 'Đấu với máy',
    vsFriend: 'Đấu với người khác',
    lichess: 'Với người chơi trên Lichess',
    localGame: 'Hai người trên màn hình này',
    correspondence: 'Ván cờ thư của tôi',
    tournaments: 'Giải đấu',
    watch: 'Xem một ván',
    lessons: 'Bài học có hướng dẫn',
    palier: 'Trình độ của bạn',
    principes: 'Nguyên tắc và ghi nhớ',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Thử thách trong ngày',
    analyseGame: 'Phân tích một ván',
    stats: 'Thống kê',
    myProfile: 'Hồ sơ của tôi',
    clock: 'Đồng hồ cờ',
    eloCalculator: 'Máy tính Elo',
    draw: 'Bốc thăm',
    arbiter: 'Sổ tay trọng tài',
    vsComputerHint: '20 cấp độ, 7 tính cách',
    vsFriendHint: 'một liên kết, hoặc nhiều ngày mỗi nước',
    lichessHint: 'đối thủ thật, bất cứ giờ nào',
    localGameHint: 'hai người chơi, một thiết bị',
    clockHint: 'đồng hồ cho ván cờ trên bàn thật',
    eloCalculatorHint: 'một giải đấu cho hay lấy của bạn bao nhiêu',
    drawHint: 'màu quân, bắt cặp, thứ tự',
    arbiterHint: 'những luật hay tranh cãi, trong một trang',
    correspondenceHint: 'các ván đang chờ bạn',
    tournamentsHint: 'đấu trường: vào ra lúc nào tùy bạn',
    leaderboardHint: 'ai chơi ở đây, và giỏi đến đâu',
    friendsHint: 'liên hệ của bạn và lời thách đấu đã nhận',
    statsHint: 'các ván cờ nói gì về bạn',
    watchHint: 'các ván đang diễn ra',
    lessonsHint: '{n} bài học, từ con số không đến một bộ khai cuộc',
    palierHint: 'điều khiến bạn mất điểm ở trình độ của mình',
    principesHint: 'danh sách kiểm tra trước mỗi nước đi, và các nguyên tắc',
    openingsHint: '3.810 khai cuộc có tên',
    endgamesHint: '3.568 thế cờ đã phân loại',
    visionHint: 'gọi tên ô cờ trong nháy mắt',
    glossaryHint: 'thuật ngữ được giải thích',
    puzzlesHint: 'chiến thuật vừa sức bạn',
    puzzleRushHint: 'càng nhiều càng tốt, đua với đồng hồ',
    puzzleDuel: 'Đấu câu đố',
    puzzleDuelHint: 'với bạn bè, trong ba phút',
    dailyChallengeHint: 'cùng một thế cờ cho mọi người',
    analyseGameHint: 'từng nước một, kèm lý do',
    studiesHint: 'các thế cờ có chú thích của bạn',
    editorHint: 'dựng một thế cờ',
    levelTest: 'Kiểm tra trình độ',
    levelTestHint: 'sáu phút để biết bạn đang ở đâu',
    firstWin: 'Chiến thắng đầu tiên',
    firstWinHint: 'các quân cờ và chiếu hết, vừa chơi vừa học',
    progress: 'Tiến bộ',
    listen: 'Nghe chương trình học',
    listenHint: 'các bài học được đọc thành tiếng',
    groupLearn: 'Học',
    groupTrain: 'Luyện tập',
    groupReference: 'Tra cứu',
  },

  home: {
    statsLevels: 'cấp độ đối thủ, từ {min} đến {max} Elo',
    statsTablebase: 'quân: tàn cuộc được giải hoàn hảo',
    heroSubtitle:
      'Một công cụ cờ không chỉ cho bạn biết nước đi mà cả **lý do**. Một giọng nói hướng dẫn bạn. Và miễn phí, mãi mãi.',
    badge: '100% miễn phí · mã nguồn mở · không quảng cáo',
    heroTitleTop: 'Cờ vua,',
    heroTitleBottom: 'cuối cùng cũng dễ hiểu.',
    noSignup: 'Không cần đăng ký để chơi hay học.',
    accountBefore: 'Một tài khoản —',
    accountLink: 'miễn phí, một tên người dùng và một mật khẩu',
    accountAfter:
      '— có thêm thử thách trong ngày, chuỗi ngày, điểm số theo từng loại thời gian và lịch sử các ván của bạn.',
    goFurther: 'Đi xa hơn',
    statsPuzzles: 'câu đố có sẵn',
    statsOpenings: 'khai cuộc trong danh mục',
    startTitle: 'Bắt đầu từ đâu?',
    discoverTitle: 'Tôi mới làm quen với cờ vua',
    discoverHint: 'Bài học đầu tiên · {lecon} · {minutes} phút',
    discoverWin: 'Thắng ván đầu tiên của bạn',
    resumeTitle: 'Tiếp tục chỗ đang dở',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: 'Tôi đã biết chơi',
    knowHint: 'Kiểm tra trình độ · {n} thế cờ',
    playTitle: 'Tôi chỉ muốn chơi',
    playHint: 'Đấu với máy · {n} cấp độ · không cần tài khoản',
    catalogTitle: 'Đủ để tiến bộ trong nhiều năm',
    dailyNeedsAccount: 'Cần tài khoản miễn phí — nơi giữ chuỗi ngày của bạn',
  },

  colonne: {
    metaTitle: 'Hôm nay',
    metaDesc: 'Tám bài tập ngắn hợp trình độ của bạn. Đến cuối, tốt của bạn thành hậu.',
    avance: '{n} trên {total} ô',
    debutTitre: 'Tám ô.',
    debutPhrase: 'Đến cuối, tốt của bạn thành hậu.',
    resteTitre: 'Còn {n} ô.',
    resteTitreUne: 'Còn một ô.',
    restePhrase: 'Rồi tốt của bạn thành hậu.',
    finiTitre: 'Hậu!',
    finiPhrase: 'Cột tiếp theo chờ bạn ngày mai.',
    commencer: 'Bắt đầu',
    continuer: 'Tiếp tục',
    encore: 'Thêm một cột',
    jouerPartie: 'Chơi một ván',
    choisir: 'Để tôi chọn',
    aide: 'Giúp tôi',
    aideCoup: 'Chỉ tôi nước đi',
    juste: 'Đúng rồi.',
    justeMat: 'Chiếu hết.',
    rate: 'Không phải nước đó. Tìm tiếp nhé.',
    suite: 'Tốt. Còn bây giờ?',
    serie: 'Chuỗi {n} ngày.',
    serieUne: 'Ngày đầu tiên của chuỗi.',
    visiteurTitre: 'Cờ vua, tám ô mỗi ngày.',
    visiteurPhrase: 'Chưa biết chơi? Chiến thắng đầu tiên chỉ cách năm phút.',
    visiteurDebuter: 'Bắt đầu nào',
    visiteurReprendre: 'Tiếp tục chỗ đang dở',
    visiteurSait: 'Tôi đã biết chơi',
    q: {
      mat: 'Tìm đường đến chiếu hết.',
      matUn: 'Chiếu hết trong một nước.',
      matDeux: 'Chiếu hết trong hai nước.',
      prise: 'Bạn bắt được quân nào?',
      dame: 'Tốt của bạn có thể thành hậu.',
      roque: 'Đưa vua vào chỗ an toàn: nhập thành.',
      passant: 'Bắt tốt qua đường.',
      double: 'Tấn công hai thứ cùng lúc.',
      clouage: 'Ghim mã trước hậu của nó.',
      decouverte: 'Đi một quân, quân khác sẽ chiếu.',
      parade: 'Chiếu! Chặn đường lại.',
      saut: 'Cho mã nhảy qua.',
      centre: 'Chiếm trung tâm bằng một tốt.',
      sortie: 'Đưa tượng ra.',
      gagnant: 'Tìm nước hay nhất.',
      erreur: 'Bạn đã bỏ lỡ nước này. Còn bây giờ?',
    },
  },

  ecrans: {
    quetes: 'Câu đố và nhiệm vụ trong ngày',
    theme: 'Ván theo chủ đề',
    apprendre: 'Học',
    lecons: 'Bài học',
    programme: 'Chương trình',
    principes: 'Nguyên tắc',
    lexique: 'Thuật ngữ',
    puzzles: 'Câu đố',
    monNiveau: 'Đúng trình độ của tôi',
    defi: 'Câu đố trong ngày',
    rush: 'Đua với thời gian',
    duel: 'Đấu tay đôi',
    vision: 'Nhận ra các ô',
    ouvertures: 'Khai cuộc',
    explorer: 'Khám phá',
    reviser: 'Ôn của tôi',
    idees: 'Các ý tưởng',
    finales: 'Tàn cuộc',
    carriere: 'Sự nghiệp',
    quelquun: 'Với ai đó',
    unAmi: 'Một người bạn',
    surLichess: 'Trên Lichess',
    correspondance: 'Cờ thư',
    memeEcran: 'Trên màn hình này',
    tournois: 'Giải đấu',
    arenes: 'Đấu trường',
    enDirect: 'Ván đang diễn ra',
    progres: 'Tiến bộ của tôi',
    palier: 'Bậc của tôi',
    erreurs: 'Lỗi của tôi',
    coach: 'Huấn luyện viên của tôi',
    chiffres: 'Số liệu của tôi',
    analyse: 'Phân tích',
    unePartie: 'Một ván cờ',
    unePosition: 'Một thế cờ',
    etudes: 'Nghiên cứu của tôi',
    amis: 'Bạn bè',
    mesAmis: 'Bạn bè của tôi',
    classement: 'Bảng xếp hạng',
    pendule: 'Đồng hồ cờ',
  },

  moi: {
    chercher: 'Tìm trong ứng dụng',
    rien: 'Không có gì mang tên đó.',
    title: 'Tôi',
    metaDesc: 'Những ngày, trình độ, ván cờ và bạn bè của bạn.',
    visiteur: 'Bạn',
    jours: '{n} ngày gần đây',
    joursFaits: 'Đã chơi {faits} trên {n} ngày',
    legende: 'Tốt: bạn đã chơi. Hậu: bạn đã xong cột của mình.',
    compte: 'Tạo tài khoản để giữ lại những ngày và ván cờ của bạn.',
    creer: 'Tạo tài khoản',
    parties: 'Ván cờ của tôi',
    erreurs: 'Lỗi của tôi cần ôn lại',
    amis: 'Bạn bè của tôi',
    chiffres: 'Số liệu của tôi',
    analyser: 'Phân tích một ván',
    reste: 'Mọi thứ khác',
    reglages: 'Cài đặt',
  },

  jouerNu: {
    niveauSur: 'Cấp {n} trên {total}',
    moinsFort: 'Yếu hơn',
    plusFort: 'Mạnh hơn',
    sansPendule: 'Không đồng hồ',
    minutes: '{n} phút',
    pendule: 'Đồng hồ cờ',
    jouer: 'Chơi',
    quelquun: 'Chơi với ai đó',
    reprendre: 'Chơi tiếp ván của tôi',
    regler: 'Chọn màu quân, trợ giúp…',
    autres: 'Cách chơi khác',
  },

  debut: {
    accueilTitre: 'Thắng ván đầu tiên của bạn.',
    accueilPhrase: 'Chưa chơi bao giờ? Tuyệt. Ta cùng bắt đầu.',
    commencer: 'Bắt đầu nào',
    saitDeja: 'Tôi đã biết chơi',
    chemin: 'Bước {n} / {total}',
    etoiles: 'Ngôi sao cần lấy: {cases}',
    montre: 'Chỉ cho tôi',
    bravo: 'Giỏi lắm!',
    pat: 'Vua đối phương sẽ hết đường mà không bị tấn công: hòa. Thử cách khác.',
    tourPerdue: 'Cẩn thận, vua đối phương sẽ bắt xe của bạn. Thử cách khác.',
    pasMat: 'Chưa đâu: vua còn chạy được. Thử cách khác.',
    finTitre: 'Chiếu hết!',
    finPhrase: 'Chiến thắng đầu tiên.',
    vraiePartie: 'Chơi một ván đầy đủ',
    lecons: 'Xem các bài học',
    recommencer: 'Bắt đầu lại',
    tour: {
      titre: 'Xe',
      phrase: 'Nó đi thẳng. Lấy hết ngôi sao nào!',
    },
    fou: {
      titre: 'Tượng',
      phrase: 'Nó lướt theo đường chéo.',
    },
    dame: {
      titre: 'Hậu',
      phrase: 'Thẳng hay chéo đều được: mạnh nhất trong các quân.',
    },
    cavalier: {
      titre: 'Mã',
      phrase: 'Nó nhảy: hai ô, rồi một ô sang bên.',
    },
    roi: {
      titre: 'Vua',
      phrase: 'Mỗi lần một ô. Phải bảo vệ nó.',
    },
    pion: {
      titre: 'Tốt',
      phrase: 'Nó đi thẳng và bắt chéo. Đến cuối, nó thành hậu!',
    },
    mat: {
      titre: 'Chiếu hết',
      phrase: 'Một xe chặn đường vua. Tấn công bằng xe kia!',
    },
    victoire: {
      titre: 'Đến lượt bạn',
      phrase: 'Chỉ còn lại vua. Đẩy nó ra rìa, lần lượt từng xe.',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · số {niveau}',
  },

  credits: {
    title: 'Ghi công và giấy phép',
    engines: 'Động cơ và luật chơi',
    datasets: 'Dữ liệu',
    assets: 'Hình ảnh và âm thanh',
    libraries: 'Thư viện',
    intro:
      'Le Coup Parfait sẽ không tồn tại nếu thiếu công sức tự do của người khác. Mọi thứ dưới đây được dùng theo đúng giấy phép, và trang này là một phần của điều đó: nhiều giấy phép yêu cầu rõ ràng phải ghi công.',
    licenceTitle: 'Giấy phép của Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait được phát hành theo',
    licenceStrong: 'GNU Affero General Public License v3 hoặc mới hơn',
    licenceAfter:
      '. Lựa chọn này không ngẫu nhiên: Stockfish dùng GPL, và mọi tác phẩm chứa nó phải chọn giấy phép tương thích. AGPL thêm một điều khoản quyết định cho dịch vụ trực tuyến: ai chạy phiên bản đã sửa phải công bố mã nguồn.',
    licenceConcretely:
      'Trên thực tế: bạn có thể dùng, sửa, chạy cho bạn bè và phân phối lại. Nghĩa vụ duy nhất là để người sau cũng được làm như vậy.',
    nonCommercialBefore: 'Các bộ quân có giấy phép',
    nonCommercialAfter:
      '(phi thương mại) đã được cố ý bỏ ra, dù đẹp đến đâu: điều khoản đó khiến việc phân phối tự do trở nên bất khả thi.',
    moreAboutProject: 'Thêm về dự án',
    by: 'tác giả: {auteur}',
    librariesCount: '{n} thư viện có trong ứng dụng.',
  },

  play: {
    title: 'Chơi',
    vsComputer: 'Đấu với máy',
    vsComputerBlurb: 'Các đối thủ được cân chỉnh, từ nước đi đầu tiên đến đại kiện tướng.',
    vsFriend: 'Đấu với người khác',
    vsFriendBlurb: 'Tạo liên kết, gửi đi, ván cờ bắt đầu.',
    localGame: 'Cùng màn hình',
    localBlurb: 'Hai người chơi, một thiết bị.',
    watchGame: 'Xem một ván',
    watchBlurb: 'Theo dõi các ván đang diễn ra, từng nước một.',
    correspondence: 'Cờ thư',
    correspondenceShort: 'đi một nước khi rảnh, trong nhiều ngày',
    correspondenceBlurb: 'Đi một nước khi rảnh, trong nhiều ngày.',
    arena: 'Đấu trường',
    arenaBlurb: 'Giải đấu mà bạn vào ra tùy ý.',
    lobbyIntro:
      'Đấu với máy để luyện theo nhịp của bạn, đấu với bạn bè cho vui, hoặc hai người trên cùng màn hình.',
    vsComputerDetail: '20 cấp độ · 7 tính cách · từ 100 đến 3200 Elo',
    vsFriendDetail: 'Từ 15 giây đến 14 ngày mỗi nước · một liên kết hoặc một người bạn',
    correspondenceDetail: 'Đi một nước khi rảnh · 1 đến 14 ngày mỗi nước',
    localDetail: 'Bàn cờ xoay sau mỗi nước nếu bạn muốn',
    arenaDetail: 'Đến lúc nào cũng được, đi lúc nào cũng được',
    watchDetail: 'Các ván đang diễn ra, từng nước một',
    opponentsHint:
      'Mỗi đối thủ thực sự chơi khác nhau: khi chọn nước đi, họ nghiêng về điều mình thích.',
    allPortraits: 'Tất cả chân dung',
    white: 'Trắng',
    black: 'Đen',
    timeControl: 'Thời gian',
    start: 'Bắt đầu ván',
  },

  computer: {
    back: 'Quay lại chọn chế độ',
    intro: '{n} cấp độ, {p} tính cách. Hãy chọn đối thủ mạnh hơn bạn một chút.',
    badFen: 'Thế cờ này không chơi được.',
    badFenHint: 'Có thể thiếu một vua, hoặc một bên đang bị chiếu. Ván cờ vẫn bắt đầu bình thường.',
    resume: 'Bạn có một ván đang dở',
    resumeDetail: 'Đấu với {moteur}, cấp {niveau} · quân {couleur} · {coups} nửa nước, {depuis}.',
    forget: 'Bỏ qua',
    step1: 'Bạn đấu với ai?',
    opponentGroup: 'Đối thủ',
    noneBeaten: 'Chưa thắng cấp nào. Hãy bắt đầu với cấp đầu tiên — nó học cùng lúc với bạn.',
    bestBeaten: 'Cấp cao nhất đã thắng:',
    winsOf: '{victoires} trận thắng trong {parties} ván.',
    oneWinOf: '{victoires} trận thắng trong {parties} ván.',
    nextToBeat: 'Đấu với cấp {niveau}, cấp tiếp theo cần thắng',
    playStyle: 'Phong cách chơi',
    styleHuman: 'Con người (Maia)',
    styleHumanHint: 'Mạng được huấn luyện trên hàng triệu ván thật',
    styleEngine: 'Máy (Stockfish)',
    styleEngineHint: 'Mạnh nhất thế giới, được hạ xuống cấp bạn chọn',
    styleHumanNote: 'Maia sai theo đúng cách con người thật sự sai ở trình độ đó.',
    styleEngineNote: 'Stockfish chơi chính xác, rồi bất ngờ đi một nước yếu.',
    styleOutOfRange:
      'Maia học từ ván của người chơi có Elo từ {min} đến {max} và không chơi ngoài khoảng đó: ở cấp {niveau}, Stockfish sẽ chơi. Muốn đấu với Maia, hãy chọn cấp từ {premier} đến {dernier}.',
    step2: 'Màu quân và thời gian',
    yourColour: 'Màu quân của bạn',
    colour: 'Màu quân',
    whiteStarts: 'Trắng đi trước. Để học, hãy đổi màu luân phiên.',
    randomColour: 'Màu ngẫu nhiên',
    step3: 'Trong ván cờ',
    ratedNeedsAccount: 'Cần tài khoản: điểm số được lưu ở đó.',
    ratedHint:
      'Kết quả cập nhật điểm của bạn ở loại thời gian này. Đổi lại: không đi lại, không gợi ý, không bình luận.',
    commentaryEach: 'Bình luận từng nước đi',
    commentaryRated: 'Không dùng được trong ván tính điểm: bình luận cho thấy nước tốt nhất.',
    commentaryHint:
      'Giá trị nước đi của bạn, các lựa chọn tốt nhất và lý do, được đọc thành tiếng. Nên dùng khi mới bắt đầu.',
    commentaryOpponent: 'Bình luận cả đối thủ',
    commentaryOpponentHint: 'Gấp đôi bình luận. Để mổ xẻ ván cờ hơn là để chơi.',
    summaryRated: 'ván tính điểm',
    summaryCoach: 'huấn luyện viên đang bật',
    summaryPlain: 'không bình luận',
    engineLoading: 'Đang tải máy cờ…',
    thinking: 'đang nghĩ…',
    engineLevel: 'Cấp {niveau}',
    backToGame: 'Quay lại ván cờ',
    continuePlays: 'Tiếp tục — {adversaire} đi',
    reviewingGame: 'Bạn đang xem lại ván cờ. Không có gì bị xóa.',
    reviewingMove: 'Bạn đang xem lại ván cờ — nước {coup}. Không có gì bị xóa.',
    shouldHavePlayed:
      'Đáng lẽ nên đi {conseille} thay vì {joue} — mũi tên xanh chỉ nước đó ở thế cờ trước, không phải nước cần đi bây giờ.',
    enginePreferred:
      'Nước của bạn ổn. Máy hơi thích {conseille} hơn — mũi tên xanh chỉ nước đó ở thế cờ trước, không phải nước cần đi bây giờ.',
    gameOptions: 'Tùy chọn ván cờ',
    yourMove: 'Nước của bạn',
    advisedMove: 'Nước gợi ý (số {rang})',
    evaluation: 'Đánh giá: {score}.',
    expectedLine: 'Diễn biến dự kiến: {coups}.',
    engineTop: 'Ở độ sâu này, máy xếp nó đầu tiên.',
    hintFailed: 'Hiện không tính được gợi ý.',
    hintTitle: 'Hỏi máy nước đi tốt nhất',
    undoTitle: 'Rút lại nước cuối của bạn và nước đáp của máy',
    undoAria: 'Rút lại nước cuối của bạn',
    backToChapter: 'Quay lại chương {n}',
    backToTournament: 'Quay lại giải đấu',
    otherSession: 'Buổi tập khác',
    usedHint:
      'bạn đã xin gợi ý. Không tính điểm, sự nghiệp hay nhiệm vụ ngày, nhưng cũng không mất gì.',
    usedTakeback:
      'bạn đã đi lại một nước. Không tính điểm, sự nghiệp hay nhiệm vụ ngày, nhưng cũng không mất gì.',
    ratedAnnounceFailed: 'ván này sẽ không tính điểm',
    ratedAnnounceFailedHint:
      'Máy chủ không ghi được thông báo. Hãy quay lại và bắt đầu ván mới để ván được tính.',
    unratedNoOpponent: 'đối thủ chưa có điểm công bố.',
    unratedUnverifiable:
      'thắng do hết giờ hoặc do máy xin thua không thấy được trên bàn cờ: không có gì để kiểm chứng.',
    unratedSetupPosition: 'ván cờ không bắt đầu từ thế ban đầu.',
    unratedNotAnnounced:
      'ván chưa được đăng ký trước khi bắt đầu. Hãy bắt đầu lại từ màn hình cài đặt.',
    unratedMismatch: 'ván không khớp với đăng ký: cấp độ, thời gian hoặc màu đã đổi.',
    unratedTooFast: 'ván diễn ra quá nhanh để là ván chơi thật.',
    unratedTooShort: 'ván chưa đủ mười nửa nước.',
    unratedTooSoon: 'mỗi phút chỉ một ván tính điểm.',
    unratedOpponentMoves:
      'các nước nhận được không phải nước máy chủ đã đi. Ván cờ vẫn nằm trong lịch sử của bạn.',
    ratedServerLost: 'Máy chủ không còn trả lời. Ván cờ vẫn tiếp tục nhưng sẽ không tính điểm.',
    unratedUnavailable: 'dịch vụ tính điểm không khả dụng. Ván cờ đã được lưu.',
    unratedUnknown: 'máy chủ không tính ván này.',
    tcMinutes: '{m} phút',
    tcUnlimited: 'Không giới hạn',
    tcHelp3: 'Mỗi bên ba phút, không cộng giờ. Để luyện phản xạ.',
    tcHelp5: 'Mỗi bên năm phút, không cộng giờ.',
    tcHelp5i3: 'Bắt đầu với năm phút, mỗi nước cộng ba giây.',
    tcHelp10: 'Mỗi bên mười phút: nhịp độ phù hợp để học.',
    tcHelp10i5: 'Bắt đầu với mười phút, mỗi nước cộng năm giây.',
    tcHelp15i10: 'Mười lăm phút, mỗi nước mười giây: đủ thời gian tính toán.',
    tcHelp30: 'Mỗi bên ba mươi phút, cho một ván dài thực sự.',
    tcHelpNone: 'Không đồng hồ. Cứ nghĩ bao lâu tùy bạn.',
    opponentStrength: '≈ {elo} Elo · cấp {n} trên {total}',
    ladderLabel: 'Chọn cấp đối thủ, từ 1 đến {n}',
    ladderCard: 'Cấp {n}, {nom}, khoảng {elo} Elo',
    ladderLevel: 'Cấp {n}',
    ladderBeaten: 'đã thắng',
    ladderTier: 'Bậc “{palier}”. Chưa rõ trình độ của mình?',
    ladderTest: 'Bài kiểm tra trình độ sẽ cho bạn biết',
    sessionToggle: 'Buổi tập theo chủ đề',
    sessionHint: 'Một chủ đề lúc đầu và bản tổng kết những chỗ nó xuất hiện.',
    sessionRated: 'Không dùng được ở ván tính điểm: đây là luyện tập.',
    leaveTitle: 'Rời ván đang chơi?',
    leaveHint: 'Bạn sẽ trở lại phần cài đặt để bắt đầu ván khác.',
    leaveAction: 'Rời ván cờ',
    sessionThemes: 'Chủ đề cho bậc “{palier}”',
    ratedSession: 'Không dùng được trong buổi tập theo chủ đề: đây là luyện tập.',
    summarySession: 'Buổi tập “{theme}”',
  },

  live: {
    errors: {
      tooFast: 'Quá nhiều thao tác cùng lúc. Hãy chờ một chút.',
      missingSlug: 'Thiếu mã ván cờ.',
      linkUsed: 'Liên kết này thuộc về ván đã kết thúc. Hãy tạo ván mới.',
      serverFull: 'Máy chủ đã chứa tối đa số ván. Hãy thử lại sau giây lát.',
      tooManyRooms: 'Bạn đang mở quá nhiều ván. Hãy kết thúc một ván trước khi tạo ván mới.',
      notAPlayer: 'Bạn không phải người chơi trong ván này.',
      notPlaying: 'Ván cờ không diễn ra.',
      notYourTurn: 'Chưa đến lượt bạn.',
      flagged: 'Hết giờ.',
      illegal: 'Nước đi không hợp lệ.',
      unknown: 'Máy chủ đã từ chối yêu cầu.',
    },
    connecting: 'Đang kết nối với ván cờ…',
    gameLabel: 'Ván {slug}',
    serverDown: 'Không kết nối được máy chủ',
    serverDownHint:
      'Dịch vụ trực tiếp không trả lời. Trong lúc đó hãy đấu với máy: mọi thứ chạy ngay trong trình duyệt.',
    reconnecting:
      'Mất kết nối, đang kết nối lại. Chỗ của bạn vẫn được giữ: bạn chỉ thua nếu đối thủ đang chờ, và không trước nửa thời gian.',
    waitingPlayer: 'Đang chờ…',
    disconnected: 'mất kết nối',
    reviewOver: 'Bạn đang xem một nước đi trước đó. Ván cờ đã xong, không cần vội.',
    reviewLive: 'Bạn đang xem một nước đi trước đó. Đồng hồ vẫn chạy.',
    backToLive: 'Quay lại trực tiếp',
    hintFailed: 'Hiện không tính được gợi ý.',
    hintAlreadyTold: 'Đối thủ đã được báo. Hãy xin thêm gợi ý.',
    hintWillTell: 'Hỏi máy nước đi tốt nhất. Đối thủ sẽ được báo.',
    hintAria: 'Xin gợi ý',
    resignConfirm: 'Xin thua ván này?',
    resignAria: 'Xin thua',
    drawOffered: 'Đối thủ đề nghị hòa.',
    drawOfferedHint: 'Chấp nhận hoặc từ chối bên dưới.',
    chat: 'Trò chuyện',
    chatDialog: 'Trò chuyện trong ván',
    chatClose: 'Đóng trò chuyện',
    chatEmpty: 'Hãy chào đối thủ của bạn.',
    messageActions: 'Báo cáo hoặc chặn {nom}',
    report: 'Báo cáo',
    reported: 'Đã báo cáo',
    block: 'Chặn {nom}',
    reportedToast: 'Đã báo cáo tin nhắn. Cảm ơn: quản trị viên sẽ đọc.',
    reportFailed: 'Không gửi được báo cáo. Hãy thử lại.',
    blockedToast: 'Bạn sẽ không còn thấy tin nhắn của {nom}.',
    blockedLine: 'Bạn đã chặn {nom}: tin nhắn đã bị ẩn.',
    unblock: 'Bỏ chặn',
    chatPlaceholder: 'Tin nhắn…',
    chatAria: 'Tin nhắn trò chuyện',
    chatSend: 'Gửi',
    waitingOpponent: 'Đang chờ đối thủ…',
    waitingOpponentHint: 'Chia sẻ địa chỉ trang này. Ván cờ bắt đầu ngay khi đối thủ đến.',
    copyLink: 'Sao chép liên kết',
    coachPanel: 'Huấn luyện viên',
    aboutMove: 'Về nước {coup} ·',
  },

  appariement: {
    row: 'Tìm đối thủ',
    rowDetail: 'Người đang tìm cùng thể thức ngay lúc này. Không cần gửi liên kết.',
    rowImpossible: 'Việc tìm diễn ra trực tiếp: hãy chọn thể thức tính bằng phút.',
    title: 'Tìm đối thủ',
    intro: 'Chọn thể thức: bạn sẽ đấu với người đầu tiên tìm cùng thể thức.',
    timeControl: 'Thể thức cần tìm',
    categoryNote: '{categorie}. Tính điểm nếu cả hai đã đăng nhập, nếu không thì giao hữu.',
    search: 'Tìm',
    back: 'Quay lại',
    searching: 'Đang tìm đối thủ…',
    searchingHint: 'Thể thức {cadence}. Chờ càng lâu, chênh lệch điểm được chấp nhận càng lớn.',
    elapsed: 'Đã chờ: {duree}',
    cancel: 'Hủy',
    found: 'Đã tìm thấy đối thủ: {pseudo}',
    errors: {
      badTimeControl: 'Thể thức này không dùng được cho ghép nhanh.',
      queueFull: 'Hiện có quá nhiều người đang tìm. Hãy thử lại sau giây lát.',
      replaced: 'Lượt tìm của bạn đã chuyển sang thẻ khác.',
    },
  },

  lichess: {
    title: 'Chơi trên Lichess',
    intro: 'Đối thủ thật mà không rời bàn cờ này.',
    blurb: 'Đối thủ thật mọi lúc, với tài khoản Lichess miễn phí của bạn.',
    detail: '10 đến 30 phút · giao hữu hoặc tính điểm',
    link: 'Liên kết tài khoản Lichess của tôi',
    linkHint: 'Lichess miễn phí và không quảng cáo. Trang chỉ xin phép bạn một lần.',
    signUp: 'Chưa có tài khoản? Tạo ngay',
    linkedAs: 'Đã liên kết với {pseudo}',
    unlink: 'Hủy liên kết',
    linkErrors: {
      refusee: 'Bạn đã từ chối quyền truy cập. Tài khoản chưa được liên kết.',
      echec: 'Liên kết không thành công. Hãy thử lại.',
      expiree: 'Quyền truy cập đã hết hạn. Hãy liên kết lại tài khoản.',
      appli: 'Cập nhật ứng dụng để liên kết tài khoản.',
    },
    ongoing: 'Các ván đang chơi của bạn',
    stakes: 'Loại ván',
    ratedHint: 'Tính vào điểm Lichess của bạn.',
    noHelp: 'Không huấn luyện viên, không gợi ý: đó là luật của Lichess.',
    searchErrors: {
      reseau: 'Lichess không phản hồi. Kiểm tra kết nối của bạn.',
      attendre: 'Lichess yêu cầu tạm nghỉ. Thử lại sau một phút.',
      refus: 'Lichess từ chối tìm đối thủ. Có thể bạn đang có ván khác.',
      personne: 'Hiện chưa có ai. Thử lại hoặc đổi thời gian.',
    },
    newSearch: 'Tìm lại',
    notFound: 'Không thể chơi ván này ở đây.',
    firstMove: 'Đến lượt bạn: hãy đi sớm',
    reconnecting: 'Đang kết nối lại với Lichess…',
    moveFailed: 'Nước đi chưa đến nơi. Hãy đi lại.',
    actionFailed: 'Lichess không chấp nhận. Hãy thử lại.',
    claimWin: 'Yêu cầu xử thắng',
    abort: 'Hủy ván',
    aborted: 'Đã hủy ván, không ảnh hưởng gì.',
  },

  friendGame: {
    title: 'Chơi với ai đó',
    spectating:
      'Bạn đang xem ván này. Bạn có thể viết trong khung trò chuyện nhưng không thể chơi.',
    spectatingWithOthers:
      'Bạn đang xem ván này, tổng số {n} người xem. Bạn có thể viết trong khung trò chuyện nhưng không thể chơi.',
    introLive: 'Chọn thời gian, rồi gửi liên kết hoặc thách đấu một người trong danh bạ.',
    introDays: 'Mỗi {jours} ngày một nước. Cả hai cần có tài khoản: ván cờ phải chờ được các bạn.',
    introOneDay: 'Mỗi ngày một nước. Cả hai cần có tài khoản: ván cờ phải chờ được các bạn.',
    timeControl: 'Thời gian',
    timeControlHint: '“3 | 2” nghĩa là 3 phút lúc đầu và thêm 2 giây cho mỗi nước của bạn.',
    orOverDays: 'Hoặc trong nhiều ngày',
    daysShort: 'thư',
    dayUnit: '{n} ng',
    sendLink: 'Gửi liên kết ván cờ',
    sendLinkDetail: 'Chơi với bất kỳ ai. Đối thủ không cần tài khoản: nhấp là chơi.',
    sendLinkImpossible: 'Với ván nhiều ngày, hãy chọn một người trong danh sách của bạn.',
    inviteSomeone: 'Mời ai đó',
    inviteSomeoneDetail: 'Gửi liên kết của bạn: đăng ký xong là hai bạn thành bạn bè.',
    signInToChallenge: 'Đăng nhập để thách đấu bạn bè',
    signInToChallengeDetail:
      'Không có tài khoản vẫn chơi tốt qua liên kết, chỉ là không có danh sách bạn bè.',
    yourFriends: 'Bạn bè của bạn',
    nobodyYet: 'chưa có ai',
    manageBook: 'Quản lý danh sách',
    emptyBookBefore: 'Danh sách của bạn trống. Hãy gửi liên kết mời hoặc',
    emptyBookLink: 'tìm ai đó theo tên',
    emptyBookAfter: 'nếu họ đã có tài khoản.',
    online: 'trực tuyến',
    offline: 'ngoại tuyến',
    challenge: 'Thách đấu',
    yourColour: 'Màu quân của bạn',
    colourRandom: 'Ngẫu nhiên',
    colourWhite: 'Trắng',
    colourBlack: 'Đen',
    colourNote: 'Đối thủ cầm màu còn lại. Khi ván đã mở, màu không đổi nữa.',
    guestName: 'Tên của bạn (không bắt buộc)',
    guestNameHint: 'Chỉ để đối thủ biết mình đang đấu với ai.',
    ratedLabel: 'Ván tính điểm',
    ratedHint: 'Điểm của cả hai sẽ được cập nhật. Cả hai cần có tài khoản.',
    noAccountBefore:
      'Bạn đang chơi không có tài khoản: ván vẫn chạy nhưng không tính điểm và sau này không tìm lại được.',
    noAccountLink: 'Đăng nhập hoặc tạo tài khoản',
    noAccountAfter: '— một tên, một mật khẩu, thế là xong.',
    categoryNote:
      'Thể loại tùy vào thời gian của một ván bốn mươi nước: dưới ba phút là siêu chớp, dưới tám là chớp, dưới hai mươi lăm là nhanh, hơn nữa là cổ điển. Mỗi thể loại có điểm riêng.',
    ready: 'Ván cờ đã sẵn sàng',
    readyHint: 'Gửi liên kết này cho đối thủ. Ván cờ bắt đầu khi họ mở.',
    enterGame: 'Vào ván cờ',
    rated: 'Tính điểm',
    casual: 'Giao hữu',
    shareTitle: 'Một ván cờ vua trên Le Coup Parfait',
    shareText: 'Vào chơi một ván nào!',
    inviteTitle: 'Đến với tôi trên Le Coup Parfait',
    inviteText: 'Hãy đến chơi cờ vua với tôi.',
    linkCopied: 'Đã sao chép liên kết',
    linkCopiedHint: 'Gửi cho đối thủ của bạn.',
    inviteCopied: 'Đã chép liên kết mời',
    copyFailed: 'Không sao chép được',
    copyFailedHint: 'Hãy chọn liên kết và tự chép.',
    challengeFailed: 'Thách đấu thất bại.',
    challengeSent: 'Đã gửi thách đấu đến {pseudo}.',
    challengeSentHint: 'Đang chờ trả lời.',
    createFailed: 'Không tạo được ván cờ.',
    started: 'Ván cờ đã bắt đầu.',
    startedHint: 'Màu quân đã được bốc thăm.',
    serverUnreachable: 'Không kết nối được máy chủ.',
  },

  board3d: {
    noWebgl: 'Trình duyệt này không có tăng tốc đồ họa. Chế độ 2D chơi đúng ván cờ đó.',
    switchTo2d: 'Chuyển sang 2D',
    contextLost: 'Thiết bị đã lấy lại bộ nhớ đồ họa. Ván cờ vẫn tiếp tục, không mất gì.',
    backTo2d: 'Về lại 2D',
  },

  vision: {
    mistakes: '{n} lỗi',
    mistakesOne: '{n} lỗi',
    intro:
      'Một ô được đọc tên, bạn nhấp vào ô đó. Ba mươi giây. Chừng nào còn phải nghĩ “f6” ở đâu, thời gian đó bị lấy khỏi việc tính toán.',
    foundAndAccuracy: 'ô đã tìm · chính xác {taux}%',
    over: 'Hết lượt.',
    ready: 'Sẵn sàng chưa? Ô đầu tiên sẽ hiện ở đây.',
    time: 'Thời gian',
    found: 'Đã tìm',
    record: 'Kỷ lục',
    fromBlack: 'Nhìn từ phía Đen',
    fromBlackHint:
      'Một bài tập khác, và là bài hay thiếu nhất: phía mình thì thuộc lòng, phía kia thì không bao giờ.',
    noPenalty:
      'Sai không bị trừ thời gian: mục đích là tạo phản xạ, không phải gây áp lực. Hãy nhắm ba mươi ô trong ba mươi giây.',
  },

  next: {
    dailyWorth:
      'Giống nhau cho mọi người ở trình độ của bạn, và đáng {xp} trong {total} điểm của ngày. ',
    careerChapter: 'Sự nghiệp · chương {n}',
    someoneWaits: 'Có người đang chờ bạn',
    yourTurnAgainst: 'Đến lượt bạn đấu với {adversaire}',
    opponentOnline: 'Đang trực tuyến, trước bàn cờ.',
    opponentOffline: 'Đã mất kết nối, nhưng ván cờ vẫn còn hiệu lực.',
    playMyMove: 'Đi nước của tôi',
    gamesWaiting: '{n} ván đang chờ nước đi của bạn',
    oneGameWaiting: 'Một ván đang chờ nước đi của bạn',
    correspondenceDetail: 'Cờ thư thì chơi lúc nào cũng được — nhưng phải chơi.',
    goThere: 'Đến đó',
    gameInProgress: 'Ván đang diễn ra',
    gameContinues: 'Ván của bạn với {adversaire} vẫn tiếp tục',
    gameWaitsOpponent: 'Ván của bạn đang chờ đối thủ',
    thinking: 'Đối thủ đang nghĩ. Chỗ của bạn vẫn được giữ.',
    nobodyOpened: 'Chưa ai mở liên kết của bạn.',
    backToBoard: 'Quay lại bàn cờ',
    gameLeftOpen: 'Ván bỏ dở',
    computerLeftOpen: 'Ván của bạn với máy vẫn còn mở',
    halfMovesPlayed: 'Đã đi {n} nửa nước. Ván cờ vẫn chờ bạn như cũ.',
    oneHalfMovePlayed: 'Đã đi {n} nửa nước. Ván cờ vẫn chờ bạn như cũ.',
    resume: 'Tiếp tục',
    dailyChallenge: 'Thử thách trong ngày',
    onePositionOnly: 'Một thế cờ duy nhất, đến nửa đêm',
    otherQuestsWait: 'Còn {n} nhiệm vụ khác chờ bên dưới.',
    oneOtherQuestWaits: 'Còn {n} nhiệm vụ khác chờ bên dưới.',
    lastQuest: 'Đây là nhiệm vụ cuối cùng trong ngày.',
    findTheMove: 'Tìm nước đi',
    aDailyQuest: 'Một nhiệm vụ trong ngày',
    pointsOfDay: '{xp} / {total} điểm hôm nay.',
    questsLeft: ' Còn {n} nhiệm vụ trước nửa đêm.',
    lastQuestBefore: ' Nhiệm vụ cuối cùng trước nửa đêm.',
    careerResumes: 'Hành trình của bạn tiếp tục từ nơi đã dừng.',
    nothingUrgent: 'Không có gì gấp',
    allUpToDate: 'Mọi thứ đã xong',
    allUpToDateDetail: 'Thử thách đã giải, không ván nào chờ. Chỉ còn niềm vui chơi cờ.',
    playAGame: 'Chơi một ván',
  },

  local: {
    flipBoard: 'Xoay bàn cờ',
    undoLast: 'Hoàn lại nước cuối',
    gameOver: 'Ván cờ kết thúc',
    boardTurning: 'Đã đi: bàn cờ đang xoay…',
    turnTo: 'Lượt: {couleur}',
    toMove: 'Đến lượt',
    autoFlip: 'Tự động xoay',
    autoFlipHint:
      'Bàn cờ xoay sau mỗi nước để mỗi người nhìn từ phía mình. Nó chờ một giây để kịp thấy nước vừa đi. Tiện khi điện thoại đặt giữa hai người.',
  },

  today: {
    title: 'Hôm nay',
    pointsAria: 'Điểm hôm nay',
  },

  myGames: {
    yourUsernameOn: 'tên của bạn trên {service}',
    usernameOn: 'Tên người dùng {service}',
    vsComputer: 'Đấu với máy',
    local: 'Hai người trên một màn hình',
    vsSomeone: 'Đấu với người khác',
    won: 'Thắng',
    lost: 'Thua',
    title: 'Các ván của bạn',
    hint: 'Những ván bạn đã chơi ở đây. Một lần bấm là tải, chỉ còn chạy phân tích.',
    collapse: 'Thu gọn danh sách',
    versus: 'đối thủ: {nom}',
    someOpponent: 'không rõ',
    level: '· cấp {n}',
    showOthers: 'Hiện {n} ván khác',
  },

  moveReport: {
    analysingProgress: 'phân tích {n}/{total}',
    centipawnsLost: 'mất {n} phần trăm tốt',
    title: 'Chất lượng nước đi',
    acplTitle: 'Mức mất trung bình mỗi nước, tính bằng phần trăm tốt: một quân tốt là một trăm.',
    hideDetail: 'Ẩn chi tiết',
    showDetail: 'Hiện chi tiết từng nước',
  },

  guided2: {
    foundIt: 'Đúng rồi: chính là nước đó.',
    startPosition: 'Thế ban đầu. Nhấn “Tiếp” để bắt đầu.',
    otherSide: 'Xem bàn cờ từ phía bên kia',
    seeAnswer: 'Xem đáp án',
    endOfGame: 'Hết ván',
    skip: 'Bỏ qua',
    next: 'Tiếp',
  },

  next2: {
    title: 'Giờ làm gì?',
    andMistakes: ' và {n} lỗi nghiêm trọng.',
    andOneMistake: ' và {n} lỗi nghiêm trọng.',
    noSeriousMistake: ' không có lỗi nghiêm trọng nhưng cũng chưa chính xác.',
    phaseLine: '{phase}: độ chính xác {taux}% trong {coups} nước,{suite}',
    costliestPhase: 'Đây là giai đoạn khiến bạn mất nhiều nhất.',
    whereItRecurs: 'Những thế cờ có lại mẫu này',
    whatProgresses: 'Điều giúp bạn tiến bộ ở trình độ của mình',
  },

  guided: {
    lostGround: 'Ở đây bạn mất ưu thế. Hãy tìm nước tốt hơn.',
    tryFirst: 'Đi thẳng trên bàn cờ nước mà bạn nên đi.',
    trySecond: 'Không phải nước đó. Xem đối phương đang dọa gì và quân nào chưa được bảo vệ.',
    tryMore: 'Vẫn chưa đúng: đã thử {n} lần. Đáp án luôn sẵn nếu bạn muốn xem.',
  },

  career2: {
    pointsSuffix: 'điểm sự nghiệp',
    pointsAria: 'Điểm sự nghiệp: {n}',
    pointsBefore: 'còn {n} điểm tới {rang}',
    rankProgress: 'Tiến độ trong hạng',
    lastRank: 'Hạng cuối: không còn gì cao hơn.',
    oldScale: 'Điểm ghi theo thang cũ, bảng chi tiết phía trên không dựng lại được.',
    dayPointsNote:
      '“Điểm hôm nay” trên thẻ Hôm nay là bộ đếm khác: tính nhiệm vụ trong ngày, trên {total}, và về không lúc nửa đêm.',
    seeCareerMap: 'Xem bản đồ sự nghiệp',
    scale:
      'Một bài học được {lecon}, một câu đố sự nghiệp {puzzle}, một trận đấu tay đôi thắng {victoire}. Xong một chương được {chapitre}, cộng {etoile} mỗi sao, và sao có được khi thành công {sansAide}.',
    noHelp: 'không cần trợ giúp',
    xpLines: {
      lecon: 'bài học đã học',
      leconOne: 'bài học đã học',
      puzzle: 'câu đố đã giải',
      puzzleOne: 'câu đố đã giải',
      victoire: 'trận tay đôi thắng',
      victoireOne: 'trận tay đôi thắng',
      chapitre: 'chương đã xong',
      chapitreOne: 'chương đã xong',
      etoile: 'sao đã đạt',
      etoileOne: 'sao đã đạt',
    },
    steps: {
      lecon: 'Bài học',
      leconDetail: 'Hai đến năm phút, trên bàn cờ',
      puzzles: 'Luyện tập',
      puzzlesDetail: '{n} câu đố về chủ đề',
      puzzlesDetailOne: '{n} câu đố về chủ đề',
      duel: 'Đấu tay đôi',
      duelDetail: 'cần thắng {n} ván',
      duelDetailOne: 'cần thắng {n} ván',
      bilan: 'Tổng kết',
    },
    nextLesson: 'Bắt đầu bài học',
    nextPuzzles: 'Sang phần câu đố',
    morePuzzles: 'Còn {n} câu đố',
    morePuzzlesOne: 'Còn {n} câu đố',
    nextDuel: 'Đối mặt với đối thủ',
    moreDuel: 'Thêm một ván thắng',
    pointsTowards: '{acquis} / {requis} điểm tới {rang}',
    maxRank: 'Đã đạt hạng cao nhất',
    pointsWord: 'điểm',
    newRank: 'Hạng mới: {rang}',
    starsOutOf3: '{n}/3 sao',
    starsOutOf3One: '{n}/3 sao',
  },

  moves: {
    start: 'Đầu',
    previous: 'Nước trước',
    stopPlayback: 'Dừng phát',
    playThrough: 'Phát lại ván cờ',
    playThroughLong: 'Phát lại ván cờ từng nước',
    list: 'Danh sách nước đi',
    empty: 'Các nước đã đi sẽ hiện ở đây.',
    reviewGroup: 'Xem lại các nước',
    firstMove: 'Nước đầu (Home)',
    previousArrow: 'Nước trước (mũi tên trái)',
    nextArrow: 'Nước sau (mũi tên phải)',
    lastMove: 'Nước cuối (End)',
  },

  gate: {
    stillFree:
      'Chơi, học, giải câu đố và phân tích ván đều hoàn toàn tự do, không cần tạo gì. Tài khoản miễn phí: một tên, một mật khẩu, còn email thì tùy ý.',
    lookAnyway: 'Vẫn xem',
  },

  appli: {
    title: 'Ứng dụng Android',
    intro:
      'Le Coup Parfait trên điện thoại: một biểu tượng ở màn hình chính, toàn màn hình, không cần mở trình duyệt.',
    download: 'Tải ứng dụng',
    fileLine: 'Phiên bản {version} · tệp APK cho Android',
    installTitle: 'Cài đặt',
    step1:
      'Trên điện thoại Android, chạm “Tải ứng dụng”. Nếu trình duyệt cảnh báo loại tệp này có thể gây hại, hãy xác nhận tải xuống.',
    step2:
      'Mở tệp le-coup-parfait.apk từ thông báo tải xuống hoặc trong ứng dụng Tệp, mục Tệp tải xuống.',
    step3:
      'Lần đầu, Android chặn ứng dụng không đến từ Play Store: chạm “Cài đặt”, bật “Cho phép từ nguồn này” rồi quay lại.',
    step4: 'Chạm “Cài đặt”. Quân mã xuất hiện trên màn hình chính.',
    fromComputer: 'Đang dùng máy tính? Mở trang này trên điện thoại.',
    iphone:
      'Trên iPhone hoặc iPad không có tệp để cài: thêm trang từ Safari bằng nút chia sẻ, rồi “Thêm vào Màn hình chính”.',
    updatesTitle: 'Cập nhật',
    updatesContent:
      'Nội dung tự cập nhật: ứng dụng hiển thị trực tiếp trang web, mọi điều mới đến cùng lúc.',
    updatesShell:
      'Bản thân ứng dụng ít thay đổi hơn. Khi có phiên bản mới, ứng dụng đề nghị bạn và cài đè lên bản cũ: tài khoản, ván cờ và cài đặt vẫn còn.',
    notificationsTitle: 'Thông báo',
    notificationsInApp:
      'Ứng dụng báo cho bạn như mọi ứng dụng khác: lời mời chơi, lời mời kết bạn, nước đi cờ thư, thử thách hằng ngày. Bật trong Cài đặt, thẻ Thông báo.',
    yourApp: 'Ứng dụng của bạn',
    installedVersion: 'Phiên bản {version}',
    upToDate: 'Đã mới nhất',
    newVersion: 'Phiên bản {version} đã sẵn sàng.',
    update: 'Cập nhật',
    auto: 'Tự động cập nhật',
    updatesByPlay: 'Bản cập nhật đến qua Play Store, như các ứng dụng khác của bạn.',
    autoHint:
      'Khi có phiên bản mới, ứng dụng tự tải về và mở trình cài đặt. Android luôn hỏi bạn xác nhận.',
    stepAuthorize:
      'Cho phép “Le Coup Parfait” cài ứng dụng rồi quay lại đây: việc cập nhật sẽ tự tiếp tục.',
    stepDownload: 'Đang tải bản cập nhật…',
    stepDownloadPercent: 'Đang tải bản cập nhật… {pourcentage}%',
    stepInstaller: 'Xác nhận cập nhật trong cửa sổ của Android.',
    stepError: 'Không tải được bản cập nhật. Kiểm tra kết nối rồi thử lại.',
    signInTitle: 'Nhận thông báo trên điện thoại này',
    signInBlurb:
      'Đăng nhập trong ứng dụng: bạn sẽ nhận được lời mời, nước đi cờ thư và lời nhắc thử thách hằng ngày.',
    bannerTitle: 'Phiên bản mới của ứng dụng',
    bannerBlurb: 'Phiên bản {version} cài đè lên bản này: tài khoản và ván cờ vẫn còn.',
  },

  suppressionCompte: {
    title: 'Xóa tài khoản của bạn',
    intro: 'Việc này là vĩnh viễn: không thể quay lại.',
    erased:
      'Những gì bị xóa: email, mật khẩu, tiến độ, các phân tích và nghiên cứu, bạn bè, lời thách đấu, thông báo, điểm và lịch sử điểm.',
    kept: 'Những gì còn lại: các ván của bạn, dưới tên ẩn danh (joueur-…), vì chúng cũng thuộc về đối thủ. Không còn gì trong đó chỉ đến tài khoản của bạn.',
    password: 'Mật khẩu của bạn',
    confirmName: 'Nhập tên người dùng {pseudo} để xác nhận',
    button: 'Xóa vĩnh viễn tài khoản của tôi',
    done: 'Tài khoản đã được xóa. Tạm biệt!',
    signedOut: 'Hãy đăng nhập trước: việc xóa được xác nhận bằng mật khẩu.',
    admin:
      'Không thể xóa tài khoản quản trị ở đây: tên của nó có quyền hạn, và người lấy tên đó sau này sẽ có chúng.',
    forgot: 'Quên mật khẩu? Hãy khôi phục trước rồi quay lại đây.',
    link: 'Xóa tài khoản của tôi',
  },

  confidentialite: {
    title: 'Chính sách quyền riêng tư',
    intro:
      'Le Coup Parfait biết gì về bạn, vì sao, trong bao lâu và cách xóa tất cả. Không quảng cáo, không đo lượt truy cập, không bán lại dữ liệu: ở đây không có những thứ đó.',
    updated: 'Cập nhật: {date}',
    whoTitle: 'Ai chịu trách nhiệm',
    who: 'Trang này là một bản cài đặt của Le Coup Parfait, một phần mềm tự do. Trang do quản trị viên vận hành, và chỉ người đó truy cập được máy chủ và cơ sở dữ liệu.',
    contact: 'Mọi câu hỏi về dữ liệu của bạn: {contact}.',
    contactUnknown: 'Mọi câu hỏi về dữ liệu của bạn, hãy viết cho quản trị viên của trang này.',
    withoutAccountTitle: 'Khi không có tài khoản',
    withoutAccount:
      'Bạn có thể chơi, học và phân tích mà không cần tài khoản. Khi đó cài đặt và tiến độ nằm trong trình duyệt của bạn: máy chủ không thấy. Chỉ lưu một cookie, cho ngôn ngữ, để thông báo của máy chủ đúng thứ tiếng (một năm).',
    accountTitle: 'Khi có tài khoản',
    accountPublic:
      'Tên người dùng, ảnh đại diện, điểm rating, thống kê và các ván gần đây. Chúng công khai: bảng xếp hạng hoạt động như vậy.',
    accountPassword: 'Mã băm (hash) của mật khẩu, không bao giờ là chính mật khẩu.',
    accountGoogle:
      'Nếu bạn đăng nhập bằng Google: mã định danh tài khoản Google và địa chỉ email nếu đã xác minh. Về phía mình, Google biết bạn đăng nhập vào Le Coup Parfait.',
    accountEmail: 'Địa chỉ email, nếu bạn cung cấp: chỉ dùng để khôi phục mật khẩu.',
    accountProgress:
      'Các ván cờ, tiến độ (bài học, câu đố, sự nghiệp, thử thách trong ngày), phân tích và bài nghiên cứu đã lưu, các tài khoản mà huấn luyện viên theo dõi, bạn bè và lời thách đấu.',
    accountSessions:
      'Các phiên đăng nhập, kèm tên trình duyệt để bạn nhận ra thiết bị của mình, và cookie giữ bạn đăng nhập (30 ngày).',
    notificationsTitle: 'Thông báo',
    notifications:
      'Nếu bật, thiết bị được đăng ký cùng múi giờ của bạn để lời nhắc hằng ngày đến đúng giờ. Trong trình duyệt, nội dung được mã hóa chỉ cho trình duyệt đó: Google, Mozilla hay Apple chuyển đi mà không đọc được. Trong ứng dụng Android, nội dung đi qua Firebase Cloud Messaging của Google, dịch vụ này đọc được tiêu đề và nội dung, ví dụ “Có người mời bạn chơi”. “Ngừng nhận” xóa đăng ký.',
    outsideTitle: 'Những gì rời khỏi máy chủ',
    outsideTablebase:
      'Tàn cuộc từ bảy quân trở xuống: chỉ thế cờ được gửi đến cơ sở dữ liệu tàn cuộc của Lichess.',
    outsideImport: 'Nhập các ván cờ: tên người dùng bạn gõ được gửi đến chess.com hoặc Lichess.',
    outsideLichess:
      'Chơi trên Lichess, nếu bạn liên kết tài khoản: trình duyệt nói chuyện trực tiếp với Lichess, nơi thấy các ván cờ và địa chỉ IP của bạn. Quyền truy cập nằm trên thiết bị của bạn và không bao giờ đến máy chủ này. “Hủy liên kết” thu hồi quyền đó.',
    outsideCoach:
      'Huấn luyện viên, nếu bạn cho theo dõi một tài khoản: tên của bạn trên Chess.com hoặc Lichess được lưu ở đây, và máy chủ của chúng tôi đọc các ván của bạn ở đó đều đặn cho đến khi bạn dừng lại.',
    outsideAi:
      'Trợ lý AI, nếu bạn thiết lập: thế cờ hoặc nước đi, phân tích và câu hỏi của bạn được gửi đến nhà cung cấp bạn chọn (OpenAI, Anthropic, Google, Mistral, OVHcloud…), không kèm tên người chơi. Khóa của bạn, nếu cần, đi qua máy chủ này nhưng không được lưu hay ghi vào nhật ký nào. Mô hình cục bộ như Ollama được trình duyệt gọi trực tiếp.',
    outsideEmail: 'Email khôi phục mật khẩu, gửi đến địa chỉ của bạn.',
    outsideVoice:
      'Bộ tổng hợp giọng nói của trình duyệt có thể dùng dịch vụ trực tuyến, tùy hệ thống. Giọng của chính máy chủ ở lại trên máy chủ.',
    outsideNothingElse:
      'Không còn gì khác: không phông chữ, tập lệnh hay hình ảnh nào được tải từ trang khác.',
    chatTitle: 'Trò chuyện trong ván',
    chat: 'Tin nhắn trong ván trực tiếp chỉ được giữ trong lúc chơi. Nếu bạn báo cáo một tin, tin đó được lưu cùng tên người viết để quản trị viên đọc, và bị xóa chậm nhất sau 90 ngày. Danh sách người bạn chặn nằm trong trình duyệt của bạn.',
    retentionTitle: 'Trong bao lâu',
    retention:
      'Dữ liệu còn lại chừng nào tài khoản còn. Phiên đăng nhập hết hạn sau 30 ngày. Cơ sở dữ liệu được sao lưu mỗi ngày, mỗi bản giữ 14 ngày: vì vậy dữ liệu đã xóa biến mất hoàn toàn sau hai tuần.',
    deleteTitle: 'Xóa tài khoản của bạn',
    delete:
      'Bạn có thể xóa tài khoản bất cứ lúc nào, từ hồ sơ hoặc trang riêng, trong ứng dụng và trình duyệt. Mọi thứ chỉ thuộc về bạn đều bị xóa. Các ván cờ, vốn cũng là của đối thủ, được giữ dưới tên ẩn danh, không còn gì chỉ đến bạn.',
    rightsTitle: 'Quyền của bạn',
    rights:
      'Bạn có thể yêu cầu bản sao dữ liệu, sửa hoặc xóa chúng bằng cách viết đến liên hệ ở trên. Nếu không đồng ý, bạn cũng có thể liên hệ cơ quan bảo vệ dữ liệu.',
  },

  horsLigne: {
    title: 'Không có kết nối',
    pageNeedsNetwork: 'Trang này cần kết nối. Trong lúc chờ, bạn có thể dùng:',
    stillWorks: 'Những gì dùng được khi ngoại tuyến',
    retry: 'Thử lại',
    ratedNeedsNetwork: 'Ván tính điểm cần có kết nối.',
    engineTakesOver: 'Không có kết nối: máy tiếp tục bằng chương trình cờ trên thiết bị của bạn.',
    settingTitle: 'Ngoại tuyến',
    settingBlurb: 'Bài học, khai cuộc của bạn và các ván với máy, ngay cả trên tàu.',
    ready: 'Sẵn sàng',
    downloading: 'Đang tải… {n}%',
    failed: 'Việc tải bị dừng. Hãy thử lại.',
    download: 'Tải xuống',
    downloadSize: 'Tải xuống ({mo} MB)',
  },

  installDesktop: {
    title: 'Trên máy tính của bạn',
    intro:
      'Một biểu tượng trên màn hình nền và cửa sổ riêng, không thẻ, không thanh địa chỉ. Không phải tải gì: vẫn là trang này.',
    button: 'Cài trên máy tính này',
    done: 'Đã cài: Le Coup Parfait đang chờ trên màn hình nền.',
    chrome: 'Chrome hoặc Edge: nhấp biểu tượng cài đặt ở bên phải thanh địa chỉ.',
    safari: 'Safari trên Mac: menu File, rồi “Add to Dock”.',
    firefox: 'Firefox không cài được trang web: hãy mở trang này bằng Chrome hoặc Edge.',
  },

  install: {
    alreadyDone: 'Đã xong: bạn đang đọc trong ứng dụng đã cài.',
    ios: 'Trên iPhone và iPad: chạm chia sẻ, rồi “Thêm vào MH chính”. Việc này cũng mở thông báo.',
    blurb:
      'Một biểu tượng trên màn hình chính, toàn màn hình, không thanh địa chỉ, và không cần tải gì từ cửa hàng: vẫn là trang này.',
    manual: 'Tìm “Cài đặt” hoặc “Thêm vào màn hình chính” trong menu trình duyệt.',
  },

  leaderboard: {
    unavailable: 'Bảng xếp hạng không khả dụng',
    unavailableHint: 'Sẽ trở lại ngay. Phần còn lại của trang vẫn chạy.',
    empty: 'Chưa có ai trên bảng xếp hạng',
    intro: 'Điểm Glicko-2, như trên các nền tảng lớn. Cần ít nhất {n} ván để xuất hiện.',
    gamesAndWinRate: '{n} ván · thắng {taux}%',
    emptyHint:
      'Chơi {n} ván tính điểm ở thời gian này để xuất hiện ở đây. Cả hai người chơi đều cần tài khoản.',
    conservativeBefore: 'Thứ hạng dựa trên',
    conservativeStrong: 'điểm thận trọng',
    conservativeAfter:
      ' — trừ đi hai độ lệch chuẩn. Người vừa thắng ba ván vẫn còn là ẩn số nên không lên ngay hạng nhất. Chơi đều đặn làm giảm độ bất định và giúp bạn đi lên.',
    provisionalNote:
      'Dấu hỏi nghĩa là điểm tạm thời: còn thay đổi nhiều. Cần khoảng mười ván để chính xác hơn, và nhiều hơn nếu đối thủ quá chênh trình độ.',
  },

  verify: {
    alreadyDoneText: 'Địa chỉ của {pseudo} đã được xác nhận từ trước. Không cần làm gì thêm.',
    thanksText:
      'Cảm ơn {pseudo}. Địa chỉ chỉ dùng để lấy lại mật khẩu nếu bạn quên, không dùng vào việc nào khác.',
    incompleteLink: 'Liên kết này bị thiếu.',
    serverUnreachable: 'Không kết nối được máy chủ.',
    alreadyDone: 'Việc này đã xong từ trước',
    confirmed: 'Đã xác nhận địa chỉ',
    accountWorks: 'Tài khoản của bạn dùng được: chỉ còn xác nhận địa chỉ.',
  },

  stakesList: {
    pageIntro:
      '{n} khai cuộc được giải thích bằng mục tiêu, không phải bằng biến: ý tưởng, cấu trúc tốt, kế hoạch mỗi bên và cái bẫy trong mười nước đầu.',
    afterE4: 'Sau 1.e4',
    afterE4Sub: 'Chiếm trung tâm ngay, và sáu cách đáp lại.',
    afterD4: 'Sau 1.d4',
    afterD4Sub: 'Chậm hơn, đóng hơn, với những kế hoạch dài ba mươi nước.',
    noCentrePawn: 'Không có tốt ở trung tâm',
    noCentrePawnSub: 'Khai cuộc Anh và Réti: kiểm soát trung tâm từ xa bằng quân.',
    title: 'Điều cốt lõi trong khai cuộc',
    intro:
      'Không có biến nào phải học thuộc. Biết mười nước lý thuyết cũng vô ích nếu đến nước mười một bạn không biết mình muốn gì, và đối thủ hầu như luôn rời sách ở nước thứ tư. Còn lại là kế hoạch: ba câu cho mỗi khai cuộc, đúng cho cả ván.',
    searchPlaceholder: 'Tìm khai cuộc, mã ECO, cái bẫy…',
    searchAria: 'Tìm trong các thẻ khai cuộc',
    noMatch:
      'Không có thẻ nào khớp với “{recherche}”. Trình khám phá biết đủ 3.810 khai cuộc có tên.',
    explorerNote:
      'Không thấy khai cuộc của bạn? Trình khám phá biết 3.810 khai cuộc, nhận ra cả khi đổi thứ tự nước đi và cho thống kê theo trình độ.',
  },

  game: {
    timeLeftOf: 'Thời gian còn lại của {nom}',
    writesToYou: '{nom} nhắn cho bạn',
    unreadMessages: '{n} tin nhắn chưa đọc',
    unreadMessagesOne: '{n} tin nhắn chưa đọc',
    yourTurn: 'Đến lượt bạn',
    check: 'Chiếu!',
    checkmate: 'Chiếu hết',
    draw: 'Hòa',
    resign: 'Đầu hàng',
    offerDraw: 'Đề nghị hòa',
    drawOffered: 'Đã đề nghị hòa',
    acceptDraw: 'Chấp nhận hòa',
    declineDraw: 'Từ chối',
    rematch: 'Đấu lại',
    newGame: 'Ván mới',
    analyse: 'Phân tích ván cờ',
    moves: 'Nước đi',
    hint: 'Gợi ý',
    itsADraw: 'Hòa',
    byCheckmate: 'chiếu hết',
    byResignation: 'đầu hàng',
    byTimeout: 'hết giờ',
    byFiftyMoves: 'luật năm mươi nước',
    over: {
      whiteWins: 'Trắng thắng',
      blackWins: 'Đen thắng',
      win: 'Chiến thắng!',
      loss: 'Thua',
      draw: 'Hòa',
      close: 'Đóng',
      against: 'đấu với {adversaire}',
      moveCount: '{n} nước',
      moveCountOne: '{n} nước',
      share: 'Chia sẻ',
      shareWin: 'Tôi đã thắng {adversaire} môn cờ vua ({coups}). Đến lượt bạn!',
      shareLoss: '{adversaire} đã thắng tôi môn cờ vua ({coups}). Bạn làm tốt hơn không?',
      shareDraw: 'Hòa với {adversaire} trong {coups}. Bạn làm tốt hơn không?',
      shareLocal: 'Một ván cờ vua kết thúc sau {coups}. Chơi một ván nhé?',
      shareCopied: 'Đã sao chép kết quả',
      shareCopiedHint: 'Dán vào đâu tùy bạn.',
      shareFailed: 'Không sao chép được',
      notRated: 'Ván không tính điểm:',
      timeoutNoMate: 'hết giờ, nhưng đối thủ không thể chiếu hết được nữa',
      continueUntimed: 'Chơi tiếp không đồng hồ',
      continueUntimedHint: 'Kết quả theo thời gian giữ nguyên; phần sau không tính vào thống kê.',
      continuedUntimed: 'Ván được chơi tiếp sau khi kết thúc: kết quả này không tính vào thống kê.',
      rewindMate: 'Quay lại trước chiếu hết',
      rewindMateHint:
        'Trận thua vẫn được tính. Hãy chơi lại phần cuối để xem có thể làm gì. “Đi lại” lùi xa hơn.',
      pgnEvent: 'Ván đấu Le Coup Parfait',
      seanceTheme: 'Chủ đề buổi tập',
      seanceNever: 'Chủ đề không xuất hiện trong ván này. Chuyện thường: hãy thử lại ở ván khác.',
      seanceFor: 'có lợi cho bạn',
      seanceAgainst: 'bất lợi cho bạn',
      seanceMovesBefore: 'Xuất hiện ở các nước của bạn:',
      seanceMovesAfter: '— tìm lại trong danh sách nước đi hoặc phần phân tích.',
      questTitle: 'Nhiệm vụ trong ngày',
      questDone: '— xong',
      questAllDone: 'Đã xong mọi nhiệm vụ trong ngày.',
      questRemaining: 'Hôm nay bạn còn {n} nhiệm vụ.',
      questRemainingPlural: 'Hôm nay bạn còn {n} nhiệm vụ.',
      questTodo: 'Chưa đâu: cần một trận thắng. Thêm một ván nữa là xong.',
      backToQuests: 'Quay lại nhiệm vụ trong ngày',
      playAgain: 'Chơi ván khác',
      backToMenu: 'Quay lại menu',
    },
    reasons: {
      checkmate: 'chiếu hết',
      stalemate: 'hết nước đi — vua không bị chiếu nhưng không còn nước hợp lệ',
      resign: 'đầu hàng',
      timeout: 'hết giờ',
      draw: 'hai bên thỏa thuận',
      insufficientMaterial: 'không đủ quân để chiếu hết',
      threefold: 'lặp lại thế cờ ba lần',
      fiftyMoves: 'luật năm mươi nước',
      aborted: 'ván cờ bị hủy',
      abandoned: 'ván cờ bị bỏ',
    },
    view2D: 'Chế độ 2D',
    view3D: 'Chế độ 3D',
    switchView: 'Đổi chế độ xem',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nhoặc một PGN đầy đủ, hoặc một thế cờ FEN.',
    doneServer: 'Phân tích xong (máy trên máy chủ).',
    doneBrowser: 'Phân tích xong (máy trong trình duyệt).',
    engineServer: 'Stockfish trên máy chủ',
    engineBrowser: 'Stockfish trong trình duyệt',
    hideWhy: 'Ẩn',
    why: 'Vì sao?',
    winLossPoints: '−{n} điểm',
    pageTitle: 'Phân tích có giải thích',
    tagShort: 'Từng nước một: điều gì xoay chuyển ván cờ và nước nào tốt nhất.',
    moveLine: 'Nước {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} điểm thắng',
    tagLong:
      'Dán một ván và xem từng nước điều gì đã xoay chuyển nó: nước hay nhất trên bàn cờ kèm lời giải thích.',
    noMove: 'Không nhận ra nước nào.',
    noMoveHint: 'Hãy dán PGN, FEN hoặc danh sách nước đi.',
    failed: 'Phân tích thất bại.',
    tryAgainSoon: 'Hãy thử lại sau giây lát.',
    notFound: 'Không tìm thấy phân tích.',
    notFoundHint: 'Có thể nó đã bị xóa.',
    reopenFailed: 'Không mở lại được phân tích này.',
    handedOverEmpty: 'Ván nhận được không có nước nào.',
    handedOverEmptyHint: 'Hãy tự dán PGN hoặc chơi thêm một ván.',
    clipboardUnavailable: 'Không dùng được bộ nhớ tạm.',
    clipboardUnavailableHint: 'Hãy tự dán văn bản.',
    onlineGames: 'Các ván trực tuyến của bạn',
    onlineGamesHint:
      'Chess.com hoặc Lichess, chỉ cần tên người dùng. Không cần tài khoản ở đây và không lưu gì cả.',
    gameToAnalyse: 'Ván cần phân tích',
    halfMoves: '{n} nửa nước',
    pastePlaceholder: 'Dán PGN, danh sách nước đi hoặc FEN',
    whichSide: 'Bạn là bên nào?',
    neitherSide: 'Không bên nào',
    sideHint: 'Lời giải thích hướng tới người chơi này, kể cả ở nước của đối thủ.',
    depthLabel: 'Độ sâu phân tích',
    depthHint:
      'Sâu hơn = đáng tin hơn nhưng chậm hơn. 18 đủ cho lỗi của người chơi câu lạc bộ; 24 để phân biệt hai nước hay.',
    handedOverReady:
      'Ván của bạn đã sẵn sàng, màu quân đã chọn. Chỉnh độ sâu nếu muốn rồi bắt đầu phân tích.',
    sharedServer:
      'Máy xem từng thế cờ trên một máy chủ dùng chung: khoảng ba mươi giây mỗi ván. Miễn phí và không giới hạn, nhưng chỉ có một máy.',
    phasePositionsServer: 'Đang đánh giá thế cờ (máy chủ)',
    phasePositionsBrowser: 'Đang đánh giá thế cờ (trình duyệt)',
    phaseWriting: 'Đang viết lời giải thích',
    abort: 'Bỏ phân tích',
    engineNote:
      'Trước tiên dùng Stockfish trên máy chủ. Nếu không có, phân tích tiếp tục trong trình duyệt của bạn, nông hơn một chút.',
    pgnEvent: 'Phân tích Le Coup Parfait',
    pgnCopied: 'Đã chép PGN',
    pgnCopiedHint: 'Dán vào đâu cũng được: có kèm chú thích.',
    copyRefused: 'Trình duyệt từ chối sao chép',
    copyRefusedHint: 'Dùng nút “PGN” để lấy tệp.',
    imageFailed: 'Không tạo được ảnh',
    imageFailedHint: 'Trình duyệt không vẽ được thế cờ.',
    imageSaved: 'Đã lưu ảnh',
    imageSavedHint: 'Thế cờ, có đánh dấu nước cuối.',
    gameResult: 'Kết quả ván cờ',
    backToDashboard: 'Về bảng tổng quan: đường cong, phương án, thời điểm then chốt',
    stepByStepTitle: 'Xem từng bước: một bàn cờ, một câu, một nút',
    stepByStep: 'Từng bước',
    voiceOn: 'Bật giọng nói',
    voiceOff: 'Tắt giọng nói',
    copyPgnTitle: 'Chép PGN có chú thích để phân tích nơi khác',
    downloadPgnTitle: 'Tải ván có chú thích dạng PGN',
    saveImageTitle: 'Lưu thế cờ thành ảnh PNG',
    analyseAGame: 'Phân tích một ván',
    otherGame: 'Ván khác',
    recommendedLine: 'Biến được đề xuất',
    notReplayable: 'Không thể đi lại nước này ở thế cờ này: giải thích sẽ là bịa đặt.',
    whatYouCouldPlay: 'Bạn đã có thể đi gì',
    rankTitle: 'Nước xếp thứ {rang} trên {total} theo máy',
    moveNotationTitle: 'Nước đi theo ký hiệu cờ vua',
    scoreTitle: 'Đánh giá sau nước này, tính bằng tốt. Dương: trắng tốt hơn.',
    engineLineTitle: 'Phương án máy dự đoán: {coups}',
    playedTitle: 'Nước bạn đã đi trong ván',
    played: 'đã đi',
    bestTitle: 'Lựa chọn đầu tiên của máy ở thế này: nước nên đi',
    best: 'tốt nhất',
    summary: 'Tóm tắt ván cờ',
    accuracy: 'độ chính xác',
    noTurningPoint: 'Không nước nào xoay chuyển ván cờ: ưu thế chưa từng đột ngột đổi bên.',
    keyMoments: 'Thời điểm then chốt',
    winner: 'Người thắng ván',
    averageLossOf: 'mất trung bình: {acpl} phần trăm tốt ·',
    performanceOf: 'thể hiện trong ván này ≈ {elo} Elo',
    performanceTitle:
      'Giá trị các nước trong ván này, không phải điểm xếp hạng của bạn. Một sai lầm nghiêm trọng là thua ván đang hay, và đối thủ yếu làm con số đẹp hơn.',
    analyse: 'Bắt đầu phân tích',
    analysing: 'Đang phân tích…',
    bestMove: 'Nước hay nhất',
    yourMove: 'Nước của bạn',
    stopSpeaking: 'Dừng đọc',
  },

  ia: {
    title: 'Trợ lý AI',
    optional: 'Không bắt buộc. Mọi thứ khác trong ứng dụng vẫn chạy khi không có nó.',
    blurbBefore:
      'Lời giải thích cho từng nước do chính ứng dụng viết, ngoại tuyến và không cần khóa. Kết nối tài khoản của bạn sẽ thêm một điều nữa:',
    blurbStrong: 'được xem lại cả ván cờ và đặt câu hỏi của riêng bạn',
    blurbAfter: '— “nếu tôi đi nước khác thì sao?”, “vì sao ô đó yếu?”.',
    enable: 'Bật trợ lý',
    enableHint: 'Bằng tài khoản của bạn, hoặc một dịch vụ miễn phí không cần tài khoản.',
    provider: 'Nhà cung cấp',
    onYourMachine: 'trên máy của bạn',
    keyRequired: 'cần khóa',
    keyOptional: 'khóa tùy chọn',
    apiKey: 'Khóa API',
    pasteKey: 'Dán khóa vào đây',
    keyOptionalPlaceholder: 'Để trống nếu dịch vụ không yêu cầu',
    keyStorage:
      'Chỉ lưu trong trình duyệt này, không lên máy chủ của chúng tôi, không gắn với tài khoản của bạn.',
    model: 'Mô hình',
    refreshList: 'Làm mới danh sách',
    pickModel: '— chọn một mô hình —',
    savedModel: '{modele} (đã lưu)',
    noModelLocal: 'Không tìm thấy mô hình nào. Hãy khởi động dịch vụ, tải một mô hình rồi làm mới.',
    noModelRemote: 'Nhập khóa để xem danh sách, hoặc gõ mã mô hình mà nhà cung cấp của bạn dùng.',
    retiredModel:
      'Mô hình này thuộc thế hệ đã ngừng. Nó sẽ lỗi ngay lần gọi đầu, hãy chọn mô hình mới hơn.',
    seeModels: 'Xem các mô hình của {fournisseur} ↗',
    answerLength: 'Độ dài câu trả lời',
    lengthShort: 'rất ngắn',
    lengthMedium: 'vừa phải',
    lengthLong: 'chi tiết',
    testConnection: 'Thử kết nối',
    testOk: 'có trả lời',
    testKo: 'thất bại',
    answers: 'Trợ lý trả lời.',
    noAnswer: 'Trợ lý không trả lời.',
    remoteKeyBefore: 'Khóa của bạn được lưu trong trình duyệt này và chỉ gửi đến',
    remoteKeyMiddle: '. Vì trình duyệt cấm gọi thẳng các dịch vụ này, yêu cầu',
    remoteKeyStrong: 'đi qua máy chủ này',
    remoteKeyAfter:
      ', máy chủ chuyển tiếp mà không giữ lại gì. Trên một máy chủ không do bạn vận hành, điều đó nghĩa là tin tưởng người vận hành; dịch vụ chạy tại chỗ không có nhược điểm này.',
    localKeyBefore: 'Dịch vụ này chạy trên máy của bạn: trình duyệt nói chuyện thẳng với nó, và',
    localKeyStrong: 'không có gì đi qua máy chủ của chúng tôi',
    localKeyAfter: '. Nếu lỗi, thường là do cần cho phép nó trả lời các trang web (biến',
    localKeyEnd: 'đối với Ollama).',
    keysCleared: 'Đã xóa khóa khỏi trình duyệt này.',
    clearKeys: 'Xóa mọi khóa của tôi khỏi trình duyệt này',
    otherService: 'Dịch vụ khác',
    removeProvider: 'Gỡ {nom}',
    customName: 'Tên',
    customUrl: 'Địa chỉ API',
    customUrlHint: 'Địa chỉ gốc tương thích OpenAI, không có “/chat/completions”.',
    customAdd: 'Thêm',
    addOpenAiService: 'Thêm dịch vụ tương thích OpenAI',
    badAddress: 'Địa chỉ không hợp lệ.',
    badAddressHint: 'Ví dụ: https://api.groq.com/openai/v1',
    defaultCustomName: 'Dịch vụ tương thích OpenAI',
    groupFree: 'Miễn phí',
    groupAccount: 'Bằng tài khoản của bạn',
    noKeyNeeded: 'không cần khóa',
    freeKey: 'khóa miễn phí',
    someModelsFree: 'miễn phí một phần',
    getKey: 'Tạo khóa tại {fournisseur} ↗',
    mayLog: 'Nhà cung cấp này có thể giữ lại các yêu cầu miễn phí.',
    nonCommercial: 'Chỉ miễn phí cho mục đích phi thương mại.',
    keyIsBilled: 'Miễn phí khi không có khóa. Nếu nhập khóa, bạn sẽ bị tính phí.',
    emptyAnswer:
      'Mô hình không trả lời gì. Hãy thử lại, hoặc chọn mô hình khác trong cài đặt trợ lý.',
    freeLimit:
      'Đã hết hạn mức miễn phí của dịch vụ này. Hãy chọn nhà cung cấp miễn phí khác, hoặc thử lại sau.',
    cutShort: 'Câu trả lời dừng trước khi kết thúc.',
    gameTitle: 'AI xem lại ván cờ',
    gameInvite:
      'AI đọc lại ván cờ của bạn dựa trên phân tích của máy: điều gì đã quyết định, và cần luyện gì.',
    gameConnect: 'Kết nối AI',
    gameStart: 'Xem lại ván cờ',
    gameWarning: 'Do AI viết nên có thể sai. Số liệu của máy phân tích là chuẩn.',
    gameSettings: 'Cài đặt trợ lý AI',
    askHabit: 'Sai lầm nào cứ lặp lại?',
    askTraining: 'Tuần này tôi nên luyện gì?',
  },

  commentary: {
    winChancesLost: ' · −{n} điểm cơ hội thắng',
    best: 'tốt nhất',
    listenWhy: 'Nghe vì sao {coup}',
    listenExplanationOf: 'Nghe giải thích nước {coup}',
    playInstead: '{coup}: nên đi nước này',
    notReplayable: 'Không thể đi lại nước này ở thế cờ hiện tại.',
    notReplayableHint: 'Giải thích thì chỉ là đoán mò.',
    placeholder:
      'Chế độ bình luận đang bật. Sau mỗi nước, bạn sẽ thấy mình có thể đi gì: ba lựa chọn tốt nhất kèm lý do.',
    staleBefore: 'Về nước đi của bạn',
    staleAfter: '– thế cờ đã thay đổi từ đó.',
    check: 'Chiếu',
    mate: 'Chiếu hết',
    review: 'Xem lại',
    analysing: 'Đang phân tích nước đi…',
    muteVoice: 'Tắt giọng nói',
    unmuteVoice: 'Bật giọng nói',
    replayFull: 'Nghe lại toàn bộ giải thích',
    replay: 'Nghe lại giải thích',
    hideBestMove: 'Ẩn nước gợi ý trên bàn cờ',
    showBestMove: 'Hiện nước gợi ý trên bàn cờ',
    bestMoveAria: 'Hiện nước gợi ý',
    resume: 'Tiếp tục ván',
    pauseToRead: 'Dừng để đọc',
    resumeShort: 'Tiếp tục',
    pauseShort: 'Tạm dừng',
    whatYouCouldPlay: 'Bạn đã có thể đi gì',
    played: 'đã đi',
    yourMoveBest: 'Nước của bạn: tốt nhất',
    nothingBetter: 'Máy cũng không có nước nào hay hơn.',
    disable: 'Tắt chế độ bình luận',
    toggleTitle: 'Bình luận trực tiếp từng nước',
    mode: 'Chế độ bình luận',
  },

  quality: {
    brilliant: 'Xuất sắc',
    great: 'Nước rất mạnh',
    best: 'Nước hay nhất',
    excellent: 'Tuyệt vời',
    inaccuracy: 'Thiếu chính xác',
    mistake: 'Sai lầm',
    blunder: 'Sai lầm nghiêm trọng',
    miss: 'Bỏ lỡ chiến thắng',
  },

  legend: {
    aria: 'Ý nghĩa các mũi tên',
    safeWins: 'Bạn được quân',
    safeWinsTitle: 'Nước này được nhiều hơn mất.',
    safeSquare: 'Ô an toàn',
    safeSquareTitle: 'Ở đó quân không bị tấn công, hoặc được bảo vệ.',
    evenTrade: 'Đổi ngang',
    evenTradeTitle: 'Bạn mất bằng với số bạn ăn.',
    losesPiece: 'Bạn mất quân',
    losesPieceTitle: 'Quân sẽ bị ăn mà không được bù đủ.',
    played: 'Nước của bạn',
    playedTitle: 'Nước bạn vừa đi.',
    playedBad: 'Nước của bạn (sai lầm)',
    playedBadTitle: 'Nước đã đi: máy đánh giá kém hơn rõ rệt.',
    best: 'Nên đi nước này',
    bestTitle: 'Nước đáng lẽ nên đi thay cho nước của bạn, ở thế cờ trước.',
    hint: 'Gợi ý',
    hintTitle: 'Nước mà gợi ý đề xuất.',
    look: 'Đáng chú ý',
    lookTitle: 'Điều huấn luyện viên đang chỉ cho bạn.',
    danger: 'Đe dọa',
    dangerTitle: 'Một nước của đối thủ cần đề phòng.',
    solution: 'Lời giải',
    solutionTitle: 'Nước được mong đợi.',
    yourMoveNamed: '{coup}: nước của bạn',
    insteadNamed: '{coup}: thay cho nước của bạn',
    playedNamed: '{coup}: nước đã đi',
    mistakeNamed: '{coup}: sai lầm',
  },

  learn: {
    title: 'Học',
    pageTitle: 'Học cờ vua',
    intro:
      '{lecons} bài học có hướng dẫn, {etapes} bước và một giọng nói giải thích từng nước. Bạn có thể bắt đầu từ con số không: bài đầu tiên bắt đầu với bàn cờ trống.',
    yourProgress: 'Tiến độ của bạn',
    lessonsOf: '{faites} / {total} bài',
    resumeWhere: 'Tiếp tục từ chỗ đã dừng',
    whereToStart: 'Bắt đầu từ đâu',
    chapterN: 'chương {n}',
    stepOf: 'bước {n} / {total}',
    stepsCount: '{n} bước',
    chaptersCount: 'số chương: {n}',
    expandAll: 'Mở tất cả',
    collapseAll: 'Thu gọn tất cả',
    chapterHeading: 'Chương {n}',
    doneOf: '{faites} / {total} đã xong',
    resumable: 'có thể tiếp tục',
    totalHours:
      'Tổng cộng khoảng {n} giờ nội dung. Không bài nào bị khóa: học bài nào, theo thứ tự nào tùy bạn.',
    palierTitle: 'Bậc của bạn',
    palierBlurb:
      'Chương trình xếp theo điều khiến bạn mất nhiều điểm nhất ở trình độ của mình, và những mẫu bạn thực sự bỏ lỡ.',
    palierDetail: 'Dựa trên điểm số hoặc bài kiểm tra mười hai thế cờ',
    principesTitle: 'Nguyên tắc và danh sách kiểm tra',
    principesBlurb:
      'Bốn câu hỏi trước mỗi nước và các nguyên tắc của ba giai đoạn, mỗi nguyên tắc kèm ngoại lệ.',
    principesDetail: 'Danh sách cũng hiện trong ván của bạn',
    ecouteTitle: 'Nghe chương trình học',
    ecouteBlurb: 'Các bài học được đọc to, không cần chạm gì. Để ôn lại trong lúc làm việc khác.',
    ecouteDetail: '{etapes} bước, nối tiếp nhau',
    seanceTitle: 'Ván luyện tập',
    seanceShort: 'một ván xoay quanh một chủ đề',
    seanceBlurb: 'Một ván có chủ đề báo trước và phần tổng kết cho biết chủ đề xuất hiện ở đâu.',
    seanceDetail: 'Đối thủ hợp với bậc của bạn',
    chapters: 'Chương',
    start: 'Bắt đầu',
    resume: 'Tiếp tục',
    nextLesson: 'Bài tiếp theo',
    previousLesson: 'Bài trước',
    correct: 'Đúng rồi!',
    showMe: 'Chỉ cho tôi',
    levels: {
      beginner: 'Mới chơi',
      intermediate: 'Trung cấp',
      advanced: 'Nâng cao',
    },
  },

  train: {
    title: 'Luyện tập',
    intro:
      'Cùng những thế cờ đó, bốn cách dùng: tìm nước đúng, nhận ra thật nhanh, giải mỗi ngày một thế, hoặc đo trình độ của bạn.',
    puzzles: 'Câu đố',
    puzzlesBlurb:
      'Một thế cờ, một nước cần tìm. Độ khó theo sức của bạn, và đi sai không kết thúc bài tập.',
    puzzlesDetail: '6 triệu thế cờ · 12 chủ đề · điểm số riêng',
    rush: 'Puzzle rush',
    rushBlurb:
      'Càng nhiều thế cờ càng tốt trước khi hết giờ. Ở đây không còn tính nữa, mà nhận ra.',
    rushDetail: '3 phút, 5 phút hoặc sinh tồn · sai ba lần là hết lượt',
    daily: 'Thử thách trong ngày',
    dailyBlurb:
      'Chỉ một thế cờ, giống nhau cho mọi người cùng trình độ. Thế tiếp theo đến lúc nửa đêm.',
    dailyDetail: 'Tính vào chuỗi và nhiệm vụ trong ngày',
    dailyDone: 'xong',
    levelTest: 'Kiểm tra trình độ',
    levelTestBlurb:
      'Mười hai thế cờ, khó hơn hay dễ hơn tùy câu trả lời. Cuối cùng là trình độ ước tính và những gì cần luyện.',
    levelTestDetail: 'Sáu phút · không đổi Elo hay điểm câu đố của bạn',
  },

  progress: {
    title: 'Tiến bộ',
    intro:
      'Bài học và sự nghiệp để học, thế cờ để luyện, tài liệu trong tầm tay. Bậc của bạn cho biết nên bắt đầu từ đâu.',
    metaDesc: 'Bậc của bạn, bài kiểm tra trình độ, bài học, sự nghiệp và câu đố, tất cả ở một nơi.',
    palier: 'Bậc của bạn',
    palierBlurb: 'Điều gì khiến bạn mất nhiều điểm nhất ở trình độ này và những mẫu bạn hay bỏ lỡ.',
    palierDetail: 'Dựa trên điểm số hoặc bài kiểm tra trình độ',
    levelTest: 'Kiểm tra trình độ',
    levelTestBlurb:
      'Các thế cờ khó hơn hoặc dễ hơn tùy câu trả lời. Cuối cùng là bậc và điều cần luyện.',
    levelTestDetail: 'Không đổi Elo hay điểm câu đố của bạn',
    lessons: 'Bài học có hướng dẫn',
    lessonsBlurb: 'Một bàn cờ, một giọng nói giải thích từng nước và không gì bị khóa.',
    lessonsDetail: '{n} bài học, từ luật chơi đến bộ khai cuộc',
    career: 'Sự nghiệp',
    careerBlurb: 'Các chương cần vượt qua, mỗi chương có bài học, câu đố và một trận đấu.',
    careerDetail: 'Cần tài khoản để lưu tiến độ',
    puzzles: 'Câu đố',
    puzzlesBlurb: 'Một thế cờ, một nước cần tìm. Độ khó theo bạn.',
    puzzlesDetail: 'Đi sai không kết thúc bài tập',
    daily: 'Thử thách trong ngày',
    dailyBlurb: 'Cùng một thế cờ cho mọi người ở trình độ của bạn. Thế tiếp theo có lúc nửa đêm.',
    dailyDetail: 'Tính vào chuỗi của bạn',
    dailyDone: 'xong',
  },

  level: {
    title: 'Kiểm tra trình độ',
    intro:
      'Mười hai thế cờ, khó hơn hoặc dễ hơn tùy câu trả lời. Cuối cùng là trình độ ước tính và điều giúp bạn tiến bộ.',
    howItWorks: 'Cách hoạt động',
    how1: 'Một thế cờ, một nước đi, rồi sang thế tiếp. Tìm ra thì thế sau khó hơn, không thì dễ hơn. Không gợi ý, không thử lại.',
    how2: 'Các thế cờ lấy từ kho Lichess, độ khó được đo qua hàng triệu lượt thử. Đây không phải ý kiến mà là phép đo.',
    how3: 'Bài kiểm tra không đổi điểm câu đố hay Elo của bạn. Mất khoảng sáu phút.',
    lastTest: 'Lần kiểm tra trước: {elo}, {date}. Làm lại sẽ thay kết quả đó.',
    start: 'Bắt đầu kiểm tra',
    seeMyTier: 'Xem bậc của tôi',
    loadFailed: 'Không tải được thế cờ.',
    serviceDown: 'Không kết nối được dịch vụ câu đố.',
    needsCatalogue: 'Bài kiểm tra sẽ sớm trở lại. Trong lúc chờ, bạn có thể chơi một ván.',
    levelSetFailed: 'Đã đo trình độ, nhưng không đặt được đối thủ khởi đầu.',
    positionOf: 'Thế cờ {n}/{total}',
    positionRating: 'điểm {cote}',
    whiteToPlay: 'Trắng đi: tìm nước tốt nhất.',
    blackToPlay: 'Đen đi: tìm nước tốt nhất.',
    found: 'Đã tìm ra',
    missed: 'Trượt',
    theMoveWas: 'Nước đúng là',
    nothingToFix:
      'Chưa có gì phải sửa: bài kiểm tra để đo, không để dạy. Bạn sẽ gặp lại mô típ này trong danh sách ở cuối.',
    nextPosition: 'Thế cờ tiếp theo',
    seeMyLevel: 'Xem trình độ của tôi',
    whereWeAre: 'Tiến trình đo',
    nextAround: 'Thế cờ tiếp theo khoảng',
    narrowing: 'Mỗi câu trả lời làm ước lượng chính xác hơn.',
    yourLevel: 'Trình độ ước tính của bạn',
    foundOf: 'Tìm ra {reussies} / {total}',
    inGame: 'trong ván cờ, khoảng: thang điểm của ứng dụng',
    range: 'từ {bas} đến {haut}',
    pickedUp: 'Đã lấy lại bài kiểm tra trình độ',
    pickedUpHint:
      'Điểm khởi đầu của bạn là {elo} thay vì từ số không. Những ván đầu sẽ điều chỉnh nó.',
    unknownPosition: 'Không tìm thấy một thế cờ trong bài kiểm tra.',
    incoherentRun: 'Đây không giống một bài kiểm tra làm đến cuối.',
    onPuzzleScale: 'theo thang câu đố',
    twoNumbers:
      'Hai con số khác nhau là bình thường: câu đố báo rằng có gì đó để tìm, ván cờ thì không. Dùng số đầu để chọn đối thủ, số sau để chọn bài tập.',
    yourTier: 'Bậc của bạn',
    firstOpponentBefore: 'Đối thủ máy đầu tiên được gợi ý:',
    firstOpponentAfter:
      'Cả {paliers} cấp vẫn chọn được bằng thanh trượt theo hai chiều, còn điểm số chỉ thay đổi khi chơi.',
    whatProgresses: 'Điều giúp tôi tiến bộ lúc này',
    playAtThisLevel: 'Chơi ở trình độ này',
    retake: 'Làm lại bài kiểm tra',
  },

  tier: {
    sources: {
      partie: 'theo điểm xếp hạng ván đấu của bạn',
      puzzle: 'ước tính từ điểm xếp hạng câu đố',
      test: 'theo bài kiểm tra trình độ',
      declare: 'theo thông tin lúc đăng ký',
    },
    title: 'Bậc của bạn',
    intro:
      'Chương trình không xếp theo chương mà theo những gì khiến bạn mất nhiều điểm nhất ở trình độ của mình. Không có gì mới, chỉ là thứ tự nên làm.',
    yourLevel: 'Trình độ của bạn',
    nextTierFrom: 'Bậc tiếp theo từ {min}: {nom}.',
    takeTest: 'Làm bài kiểm tra trình độ',
    retake: 'Làm lại bài kiểm tra',
    fromDeclaration:
      'Con số này lấy từ câu trả lời lúc đăng ký, không phải từ phép đo. Mười hai thế cờ là đủ để kiểm tra.',
    stale:
      'Lần đo của bạn đã {jours} ngày. Nếu đã luyện tập từ đó, chương trình này không còn hợp với bạn.',
    testNeutral:
      'Mười hai thế cờ, sáu phút. Bài kiểm tra không đổi điểm của bạn, kể cả điểm câu đố.',
    unknown:
      'Chưa biết trình độ của bạn: chưa có ván tính điểm hay câu đố nào. Mười hai thế cờ là đủ, và không điểm nào thay đổi.',
    showAnyway: 'Tôi mới bắt đầu, cứ cho xem',
    weaknesses: 'Điều bạn thật sự bỏ sót',
    weaknessesCount: 'Đã đo {n} mô típ',
    weaknessesHint:
      'Tính từ các câu đố của bạn, theo từng mô típ. Mô típ gặp dưới năm lần không được tính: sai hai trên hai chẳng nói lên điều gì.',
    weaknessFound: 'Tìm được {n}/{total}',
    bestReturn: 'Điều đáng làm nhất lúc này',
    tierNamed: 'Bậc',
    eloAndAbove: '{min} Elo trở lên',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} điểm mấu chốt, theo lợi ích',
    practise: 'Đưa vào thực hành',
    practiseHint:
      'Ván luyện tập ở bậc của bạn: đối thủ vừa sức, chủ đề báo trước, chế độ bình luận và tổng kết những chỗ chủ đề xuất hiện.',
    session: 'Ván luyện tập',
    sixTiers: 'Sáu bậc',
    backToMine: 'Về bậc của tôi',
    alreadySeen: 'đã xem',
    lessonNamed: 'Bài học · {titre}',
    guidedLesson: 'Bài học có hướng dẫn',
    puzzlesOnTheme: 'Câu đố về chủ đề này',
    inGameSpeed: '({cadence}, số ván: {parties})',
    inGameSpeedOne: '({cadence}, số ván: {parties})',
    provisionalLeft: '— còn tạm thời: cần ít nhất {n} ván nữa',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Nguyên tắc và danh sách kiểm tra',
    intro:
      'Bốn câu hỏi trước khi đi và {n} nguyên tắc chỉ đạo, mỗi nguyên tắc kèm trường hợp không áp dụng.',
    theMemo: 'danh sách kiểm tra',
    beforeEveryMove: 'Trước mỗi nước đi.',
    memoHint:
      'Mười giây, theo thứ tự này. Câu hỏi đầu quan trọng nhất và hay bị quên nhất: ở trình độ thấp, lỗi thường gặp nhất là theo kế hoạch của mình mà không nhìn nước của đối phương.',
    showInGame: 'Hiện danh sách trong các ván của tôi',
    showInGameHint:
      'Một khung gập được dưới bàn cờ, khi chơi với máy. Tắt đi khi đã thành thói quen: đó là mục đích của mọi sự trợ giúp.',
    listTitle: 'Các nguyên tắc và ngoại lệ',
    shownCount: 'Đang hiện: {n}',
    opening: 'Khai cuộc',
    endgame: 'Tàn cuộc',
    positional: 'Lối chơi thế trận',
    phase: 'Giai đoạn ván cờ',
    allPhases: 'Tất cả',
    middlegameShort: 'Trung cuộc',
    spokenPrinciple: '{regle} {pourquoi} Trừ khi: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Áp dụng vào thực tế',
    practiseHint:
      'Một nguyên tắc chỉ đọc thì không thay đổi gì; một nguyên tắc áp dụng hai mươi lần liên tiếp thay đổi tất cả. Chính vì thế các ván hướng dẫn báo trước một chủ đề.',
    readAloud: 'Mỗi nguyên tắc đều có thể nghe đọc: loa ở bên phải.',
  },

  puzzles: {
    solutionSpoken: 'Đáp án là {coup}',
    title: 'Câu đố',
    streakChip: 'chuỗi {n}',
    whiteToPlay: 'Trắng đi',
    blackToPlay: 'Đen đi',
    next: 'Câu đố tiếp theo',
    retry: 'Thử lại',
    showSolution: 'Xem lời giải',
    themes: 'Chủ đề',
    streak: 'Chuỗi',
    loadFailed: 'Không thể tải câu đố.',
    unusable: 'Câu đố này không dùng được',
    unusableHint: 'Thế cờ của câu đố không khớp với đáp án. Câu tiếp theo sẽ ổn.',
    noneAvailable: 'Không có câu đố nào',
    emptyBase: 'Câu đố sẽ sớm trở lại. Hãy thử lại sau giây lát.',
    serviceDown: 'Không kết nối được dịch vụ câu đố.',
    spokenWhite: 'Trắng đi. Hãy tìm nước hay nhất.',
    spokenBlack: 'Đen đi. Hãy tìm nước hay nhất.',
    onlyOne: 'Tìm nước đi tốt nhất. Chỉ có một.',
    findBest: '— tìm nước hay nhất',
    notIt: 'Không phải nước đó. Thử lại lần nữa.',
    solutionIs: 'Lời giải:',
    dailyDone: 'Hoàn thành thử thách hôm nay!',
    dailyAlreadyDone: 'hôm nay đã làm',
    dailyOnlyOne: 'chỉ một thế cờ',
    timedRun: 'Chạy đua thời gian',
    solvedTitle: 'Đã giải!',
    solvedDaily:
      'Đó là thế cờ hôm nay, giống nhau với mọi người cùng trình độ. Thế tiếp theo đến lúc nửa đêm.',
    solvedFirstTry: 'Đúng ngay lần đầu. Đó chính là điều cần thấy.',
    solvedAfterTries: 'Hay lắm. Giải thêm một câu cùng chủ đề để nhớ mô típ.',
    failedTitle: 'Trượt',
    shouldHavePlayed: 'Nước đúng là',
    replayRevealed:
      'Hãy chơi lại thế cờ: tự tay đi nước đó, bạn sẽ dần nhận ra mô típ ngay từ cái nhìn đầu tiên.',
    replayOrReveal:
      'Hãy chơi lại thế cờ, hoặc xem đáp án nếu bí: tự tay đi nước đó, bạn sẽ dần nhận ra mô típ.',
    whatToSee: 'Điều cần nhìn ra',
    puzzleRating: 'Điểm câu đố: {cote}',
    skip: 'Bỏ qua',
    restart: 'Làm lại từ đầu',
    myQuests: 'Nhiệm vụ của tôi',
    leaveDaily: 'Câu đố khác',
    seeCategory: 'Hiện chủ đề',
    accountHint: 'Tạo tài khoản để theo dõi điểm câu đố và không gặp lại thế cờ cũ.',
    themeNames: {
      all: 'Tất cả',
      fork: 'Đòn đôi',
      pin: 'Ghim',
      skewer: 'Xiên',
      discoveredAttack: 'Tấn công mở',
      hangingPiece: 'Quân treo',
      mateIn1: 'Chiếu hết 1 nước',
      mateIn2: 'Chiếu hết 2 nước',
      backRankMate: 'Chiếu hết hàng cuối',
      sacrifice: 'Thí quân',
      promotion: 'Phong cấp',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Quân bị bẫy',
      quietMove: 'Nước đi êm',
    },
    dailyPuzzle: 'Câu đố trong ngày',
  },

  session: {
    badge: 'buổi tập',
    opponentLevel: '{elo} Elo · cấp {niveau}',
    atThisTier: 'ở bậc này: {n}',
    title: 'Ván luyện tập',
    countOne: '{n} buổi tập',
    countMany: '{n} buổi tập',
    intro:
      'Một ván với máy: đối thủ hợp trình độ, chủ đề báo trước, và phần tổng kết cho biết chủ đề đó xuất hiện ở đâu.',
    whichLevel: 'Ở cấp nào',
    opponentBefore: 'Đối thủ của bạn:',
    opponentAfter:
      ', khoảng {elo} Elo, tức gần bằng trình độ của bạn. Buổi tập không phải bài thử sức: đối thủ quá mạnh thì chủ đề không bao giờ xuất hiện.',
    whichTheme: 'Về chủ đề nào',
    pickForMe: 'Chọn giúp tôi',
    beforeStarting: 'Trước khi bắt đầu',
    commentEachMove: 'Bình luận từng nước đi',
    commentEachMoveHint:
      'Sau mỗi nước của bạn, ba lựa chọn tốt nhất kèm lý do, và nước gợi ý có mũi tên. Không bật vẫn chơi tốt.',
    whatYouWatch: 'Điều cần để ý',
    atTheEnd: 'Cuối buổi',
    debriefPromise:
      'Phần tổng kết sẽ đếm các thế cờ có “{theme}”, có lợi và bất lợi cho bạn, và cho biết ở nước nào.',
    start: 'Bắt đầu buổi tập',
    pickTheme: 'Chọn chủ đề',
  },

  coach: {
    nav: 'Huấn luyện viên của tôi',
    navHint: 'Theo dõi các ván Chess.com và Lichess của bạn',
    metaTitle: 'Huấn luyện viên của tôi',
    metaDesc:
      'Huấn luyện viên đọc các ván Chess.com và Lichess của bạn, phân tích và cho biết cần luyện gì.',
    title: 'Huấn luyện viên của tôi',
    intro: 'Phân tích các ván Chess.com và Lichess của bạn, kể cả khi bạn vắng mặt.',
    gateTitle: 'Huấn luyện viên cần có tài khoản',
    gateWhy: 'Các ván và lỗi được lưu dưới tên bạn.',
    gain1: 'Các ván Chess.com và Lichess, tự động phân tích',
    gain2: 'Lỗi của bạn, sẵn sàng để ôn',
    gain3: 'Điều cần luyện trước tiên',
    loadFailed: 'Không liên lạc được với huấn luyện viên.',
    saveFailed: 'Hiện không thể thay đổi.',
    toWorkOn: 'Cần luyện',
    opening: 'Khai cuộc',
    middlegame: 'Trung cuộc',
    endgame: 'Tàn cuộc',
    adviceOpening: 'Bạn mất nhiều nhất ở đầu ván.',
    adviceMiddlegame: 'Bạn mất nhiều nhất ở giữa ván.',
    adviceEndgame: 'Bạn mất nhiều nhất ở cuối ván.',
    trainOpening: 'Luyện khai cuộc của tôi',
    trainMiddlegame: 'Giải câu đố',
    trainEndgame: 'Chơi tàn cuộc',
    yourMistakes: 'Lỗi của bạn',
    nothingStandsOut: 'Không có gì đặc biệt',
    keepPlaying: 'Hãy chơi tiếp: càng nhiều ván, huấn luyện viên càng nói được nhiều.',
    review: 'Ôn {n} lỗi của tôi',
    reviewOne: 'Ôn lỗi của tôi',
    won: 'Thắng',
    drawn: 'Hòa',
    lost: 'Thua',
    accuracy: 'Độ chính xác',
    lastGames: 'Các ván gần nhất',
    noMistake: 'không có lỗi',
    mistakes: '{n} lỗi',
    mistakesOne: '1 lỗi',
    accounts: 'Tài khoản đang theo dõi',
    follow: 'Theo dõi',
    stop: 'Dừng',
    stopAria: 'Ngừng theo dõi {service}',
    homeLink: 'Huấn luyện viên · {n} lỗi cần ôn',
    homeLinkOne: 'Huấn luyện viên · 1 lỗi cần ôn',
    followThis: 'Để huấn luyện viên theo dõi ván của tôi',
    unknownPlayer: 'Không tìm thấy tên này.',
    stateWaiting: 'Huấn luyện viên đang tìm ván của bạn…',
    stateAnalysing: 'Đang phân tích {n} ván…',
    stateAnalysingOne: 'Đang phân tích 1 ván…',
    stateUpToDate: 'Đã cập nhật',
    stateTrouble: 'Không có phản hồi, sẽ thử lại.',
  },

  revoir: {
    nav: 'Lỗi của tôi cần ôn lại',
    navHint: 'Lỗi của chính bạn, trở lại đúng lúc',
    metaTitle: 'Lỗi cần ôn của tôi',
    metaDesc:
      'Lỗi từ các phân tích của bạn trở lại với khoảng cách tăng dần cho đến khi bạn đi đúng.',
    title: 'Lỗi cần ôn của tôi',
    intro:
      'Lỗi từ các phân tích của bạn quay về đây. Tìm ra nước đi thì thế cờ trở lại sau; bỏ lỡ thì ngày mai.',
    dueToday: 'Cần ôn hôm nay: {n}',
    box: 'Hộp {n} trên {max}',
    findBetter: 'Tìm nước hay hơn {coup}',
    findBetterHint: 'Đó là nước bạn đã đi ở thế này. Có nước hay hơn.',
    dontKnow: 'Tôi không thấy',
    notThis: 'Không phải nước đó.',
    foundTitle: 'Đã tìm ra',
    foundHint: 'Sẽ trở lại: {date}.',
    missedTitle: 'Lần này chưa được',
    missedHint: 'Sẽ trở lại ngày mai.',
    bestWas: 'Nước hay nhất:',
    youPlayed: 'Trong ván của bạn:',
    why: 'Vì sao',
    next: 'Thế cờ tiếp theo',
    finish: 'Kết thúc',
    doneTitle: 'Ôn xong',
    doneScore: 'Tìm ra hôm nay: {ok} trên {n}.',
    doneHint: 'Câu bỏ lỡ trở lại ngày mai, các câu khác để sau.',
    backToProgress: 'Về trang Tiến bộ',
    nothingDue: 'Hôm nay không có gì để ôn',
    nothingDueHint: 'Lần ôn tiếp theo: {date}.',
    noAnalysis: 'Chưa có phân tích nào',
    noAnalysisHint:
      'Hãy đăng nhập và phân tích một ván của bạn: các lỗi sẽ đến đây để ôn cho đến khi bạn đi đúng.',
    analyse: 'Phân tích một ván',
    noMistake: 'Không tìm thấy lỗi',
    noMistakeHint: 'Các phân tích đã lưu không có lỗi nào của bạn, hoặc không rõ bạn cầm quân nào.',
    catchingUp: 'Đang tìm lỗi trong các phân tích của bạn…',
    loadFailed: 'Không tải được các lỗi của bạn.',
    needsAccount: 'Ôn lỗi cần có tài khoản',
    needsAccountHint:
      'Lỗi lấy từ các phân tích đã lưu, và lịch ôn phải tìm lại bạn vào hôm sau: cần biết chúng là của ai.',
    gateTitle: 'Ôn lỗi cần có tài khoản',
    gateWhy:
      'Các thế cờ lấy từ phân tích đã lưu của bạn, và lịch ôn phải nhớ bạn từ ngày này sang ngày khác.',
    gain1: 'Lỗi của bạn từ mỗi ván bạn phân tích',
    gain2: 'Trở lại sau 1, 2, 4, 8 rồi 16 ngày chừng nào bạn còn tìm ra',
    gain3: 'Lời giải thích từng lỗi sau khi bạn chơi thế cờ',
  },

  mesOuvertures: {
    nav: 'Khai cuộc của tôi',
    navHint: 'Chọn rồi chơi lại đến khi thuộc',
    metaTitle: 'Khai cuộc của tôi',
    metaDesc:
      'Chọn khai cuộc của bạn và chơi lại từng nước, với khoảng cách ngày càng dài, đến khi thuộc.',
    title: 'Khai cuộc của tôi',
    intro: 'Chọn khai cuộc của bạn rồi chơi lại đến khi thuộc.',
    asWhite: 'Quân Trắng',
    asBlack: 'Quân Đen',
    pickOne: 'Chọn khai cuộc đầu tiên bên dưới.',
    upToDate: 'Đã xong hết. Buổi tập tiếp theo: {date}.',
    today: '{n} biến cần chơi',
    todayOne: '1 biến cần chơi',
    start: 'Bắt đầu',
    progressOf: 'Tiến độ: {nom}',
    replay: 'Chơi lại: {nom}',
    quit: 'Thoát',
    doneTitle: 'Hết buổi tập',
    doneHint: 'Các biến sẽ quay lại đúng lúc.',
    backToList: 'Khai cuộc của tôi',
    yourMove: 'Nước đi của bạn là gì?',
    playThis: 'Đi {coup}',
    alsoPlayed: 'Nước này cũng có người đi. Hãy tìm nước kia.',
    showMe: 'Chỉ cho tôi',
    seen: 'Đến lượt bạn, không trợ giúp',
    clean: 'Không sai nước nào',
    again: 'Sẽ quay lại cuối buổi tập',
    fromMemory: 'Chơi lại theo trí nhớ',
    next: 'Tiếp tục',
    train: 'Luyện tập',
  },

  rush: {
    errorsOf: '{n} lỗi trên {max}',
    errorsOfOne: '{n} lỗi trên {max}',
    title: 'Chạy đua thời gian',
    whiteToPlay: 'Trắng đi: tìm nước, nhanh lên.',
    blackToPlay: 'Đen đi: tìm nước, nhanh lên.',
    hint: 'Hết câu này đến câu khác, càng lúc càng khó. Sai ba lần là hết.',
    threeMinutes: '3 phút',
    threeMinutesHint: 'Căng nhất. Bạn thôi tính toán và bắt đầu nhận ra.',
    fiveMinutes: '5 phút',
    fiveMinutesHint: 'Vừa đủ để vào nhịp.',
    survival: 'Sinh tồn',
    survivalHint: 'Không đồng hồ. Sai ba lần là hết.',
    preparing: 'Đang chuẩn bị…',
    start: 'Bắt đầu',
    footer:
      'Câu đố dạy bạn tìm ra; vòng này dạy bạn nhận ra. Đó là điều thiếu nhất trong cờ nhanh.',
    backToPuzzles: 'Quay lại câu đố',
    solvedCount: 'câu đố đã giải',
    solvedOne: 'câu đố đã giải',
    recordIs: 'Kỷ lục của bạn:',
    puzzlesWord: 'câu đố.',
    solvedWord: 'đã giải',
    newRecord: 'Kỷ lục mới',
    recordStays: 'Kỷ lục của bạn vẫn là {n}.',
    playAgain: 'Chơi lại',
    changeMode: 'Đổi chế độ',
    stopRun: 'Dừng',
  },

  duel: {
    title: 'Đấu câu đố',
    hint: 'Cùng những câu đố, ba phút, tối đa ba lỗi. Ai giải nhiều hơn thì thắng.',
    challenge: 'Thách đấu',
    challengeFriend: 'Thách đấu một người bạn',
    noFriends: 'Chưa có ai để thách đấu',
    noFriendsHint: 'Hãy thêm một người bạn rồi quay lại đây.',
    addFriend: 'Thêm bạn',
    needsAccount: 'Đấu câu đố cần có tài khoản',
    from: '{pseudo} thách bạn đấu câu đố',
    detail: '{n} phút · cùng những câu đố',
    waitingAnswer: 'Đang chờ {pseudo} trả lời…',
    waitingPlayer: 'Đang chờ {pseudo}…',
    waitingHint: 'Trận đấu bắt đầu khi cả hai đã có mặt.',
    declined: '{pseudo} đã từ chối.',
    gone: 'Trận đấu này không còn nữa',
    allDuels: 'Chọn một người bạn',
    getReady: 'Sẵn sàng chưa?',
    seriesOver: 'Bạn đã xong!',
    waitingEnd: '{pseudo} vẫn đang giải.',
    won: 'Bạn thắng!',
    lost: 'Bạn thua',
    draw: 'Hòa',
    fewerErrors: 'Phân định bằng số lỗi.',
    rematch: 'Đấu lại',
    stop: 'Dừng',
    offline: 'Mất kết nối. Đang thử lại…',
  },

  correspondence: {
    daysLeft: 'còn {n} ngày',
    dayLeftOne: 'còn {n} ngày',
    title: 'Cờ thư',
    hint: 'Đi một nước khi bạn rảnh. Không ai chờ trước màn hình.',
    needsAccount: 'Cờ thư cần có tài khoản',
    needsAccountHint: 'Ván cờ kéo dài nhiều tuần cần nhận ra bạn ở mỗi lần quay lại.',
    moveRefused: 'Nước đi bị từ chối.',
    noGame: 'Chưa có ván nào. Bắt đầu với ai đó trong danh bạ.',
    newGame: 'Ván mới',
    newGameHint: 'Bắt đầu từ màn hình chơi bằng cách chọn thời gian tính theo ngày.',
    playSomeone: 'Chơi với ai đó',
    yourTurnIn: 'Lượt bạn: {temps}',
    waiting: 'Đang chờ',
    finished: 'kết thúc · {resultat}',
    yourTurnShort: 'lượt bạn · {temps}',
    waitingShort: 'đang chờ',
    overdue: 'quá hạn',
    hoursLeft: 'còn {n} giờ',
    resignConfirm: 'Xin thua ván này?',
    pickAGame: 'Chọn một ván bên trái, hoặc bắt đầu ván mới với người trong danh sách.',
    versus: 'đối thủ: {nom}',
    youPlayDay: '· bạn cầm quân {couleur} · số ngày mỗi nước: {n}',
    youPlayDays: '· bạn cầm quân {couleur} · số ngày mỗi nước: {n}',
    gameOver: 'Ván cờ kết thúc: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Các thế chiếu hết cơ bản',
        texte:
          'Chiếu hết một vua đơn độc: bằng hậu, bằng xe, hai xe, hai tượng, và cuối cùng là tượng với mã, thế duy nhất cần một phương pháp thực sự. Thiếu những kỹ thuật này, hơn quân cũng vô ích.',
      },
      pawn: {
        nom: 'Tàn cuộc tốt',
        texte:
          'Chỉ có vua và tốt. Trông đơn giản nhất mà cũng khắc nghiệt nhất: một nước lỏng tay biến thắng thành hòa. Đây là nơi học thế đối vua và quy tắc hình vuông.',
      },
      bishop: {
        nom: 'Tàn cuộc tượng',
        texte:
          'Tượng mạnh ở thế cờ mở nhưng chỉ kiểm soát một nửa số ô. Từ đó có cái bẫy tượng sai màu, khiến những tàn cuộc hơn một tốt thành hòa.',
      },
      knight: {
        nom: 'Tàn cuộc mã',
        texte:
          'Mã chậm: cần nhiều nước để băng qua bàn cờ. Ở những tàn cuộc này, vị trí của vua quan trọng hơn vị trí của mã rất nhiều.',
      },
      'knight-bishop': {
        nom: 'Tượng đấu mã',
        texte:
          'Cặp đấu kinh điển. Thế mở, tốt ở cả hai cánh: tượng làm chủ. Thế đóng, tốt bị chặn: mã chiếm ưu thế.',
      },
      'rook-pawn': {
        nom: 'Tàn cuộc xe và tốt',
        texte:
          'Phổ biến nhất trong thực chiến, vượt xa phần còn lại. Lucena, Philidor, xe đứng sau tốt thông: vài thế then chốt đủ để cứu hoặc thắng hàng trăm ván.',
      },
      'rook-pieces': {
        nom: 'Xe đấu các quân',
        texte:
          'Xe đấu tượng, đấu mã, đấu hai quân nhẹ. Lực lượng không cân xứng, đếm điểm gần như không nói lên điều gì.',
      },
      queen: {
        nom: 'Tàn cuộc hậu',
        texte:
          'Hậu chiếu liên tục: những tàn cuộc này diễn ra trên lưỡi dao, giữa thắng cưỡng bức và chiếu vĩnh viễn.',
      },
    },
    configurations: '{n} cấu hình',
    solvedOf: '{n} / {total} đã giải',
    drawHeld: 'Đã giữ được hòa!',
    missingBase: 'Tàn cuộc chưa dùng được',
    source: 'Thế cờ lấy từ {depot}, giấy phép GPL-3.0.',
    missingBaseHint: 'Tàn cuộc sẽ sớm trở lại. Hãy thử lại sau giây lát.',
    title: 'Luyện tàn cuộc',
    intro:
      '{n} thế cờ đã phân loại. Bạn được giao mục tiêu, thắng hoặc giữ hòa, còn máy phòng thủ hết sức. Phải chơi đến cùng: không có đáp án để học thuộc.',
    yourObjective: 'Mục tiêu của bạn',
    piecesCount: '{n} quân',
    solved: 'tàn cuộc đã giải',
    difficultyOf: 'độ khó {n}/5',
    spokenDraw: 'Bạn cầm quân {couleur}. Hãy giữ hòa.',
    spokenMate: ' Nhanh nhất là chiếu hết trong {n} nước.',
    playAndWin: 'Bạn cầm quân {couleur}. Hãy thắng thế cờ này.{mat}',
    allFamilies: 'Tất cả nhóm',
    win: 'Thắng',
    holdDraw: 'Giữ hòa',
    mateIn: ' · chiếu hết trong {n} nước',
    winWithMate: 'Thắng: nhanh nhất là chiếu hết trong {n} nước',
    wonMessage: 'Thắng rồi. Kỹ thuật này đã là của bạn.',
    drawnMessage: 'Đã giữ được hòa. Đúng điều cần làm.',
    thisExercise: 'bài tập này',
    listenInstruction: 'Nghe đề bài',
    youPlay: 'Bạn cầm quân {couleur}. Máy phòng thủ hết sức: nó sẽ không cho không điều gì.',
    won: 'Thắng rồi!',
    missed: 'Chưa đạt mục tiêu',
    lost: 'Thế cờ đã thua',
    retryWin:
      'Thế cờ vốn thắng. Hãy thử lại: trong tàn cuộc, chỉ một nước thiếu chính xác là đủ mất hết.',
    retryDraw: 'Đáng ra phải giữ được. Hãy thử lại và tìm đúng ô cho vua của bạn.',
    acquired: 'Đã nắm được kỹ thuật. Sang thế tiếp theo, khó hơn một chút.',
    fiftyMoves:
      'Áp dụng luật năm mươi nước: không có tiến triển thì ván được xử hòa, và đó là thất bại khi mục tiêu là thắng.',
  },

  clock: {
    noMove: 'Chưa ghi nước nào.',
    noMoveHint: 'Kết nối bàn cờ điện tử để ván cờ tự ghi lại.',
    intro:
      'Đặt thiết bị giữa hai người chơi. Mỗi người chạm phía của mình sau khi đi, như đồng hồ cơ. Có bàn cờ điện tử thì không cần chạm gì: nó thấy nước đi, đổi đồng hồ và ghi ván cờ.',
    start: 'Bắt đầu: trắng đi',
    startHint: 'Lần chạm đầu tiên khởi động đồng hồ bên trắng mà không trừ thời gian.',
    analyse: 'Phân tích ván cờ',
    asSeenByBoard: 'Ván cờ theo bàn cờ ghi nhận',
  },

  savedAnalyses: {
    sourceLocal: 'Ván chơi tại đây',
    sourceChesscom: 'Nhập từ Chess.com',
    sourceLichess: 'Nhập từ Lichess',
    sourcePgn: 'PGN đã dán',
    depth: 'độ sâu {n}',
    accuracy: 'độ chính xác: {n}%',
    unshareAria: 'Ngừng chia sẻ phân tích {blancs} – {noirs}',
    shareAria: 'Chia sẻ phân tích {blancs} – {noirs}',
    title: 'Các phân tích của bạn',
    unshare: 'Ngừng chia sẻ: liên kết sẽ không dùng được nữa',
    share: 'Chia sẻ bằng liên kết, không cần tài khoản',
    forget: 'Xóa phân tích này',
    forgetNamed: 'Xóa phân tích {blancs} – {noirs}',
    removeFailed: 'Không thu hồi được.',
    linkRemoved: 'Đã thu hồi liên kết',
    linkRemovedHint: 'Không thể mở phân tích bằng liên kết đó nữa.',
    shareFailed: 'Không chia sẻ được.',
    linkCopied: 'Đã sao chép liên kết',
    shareLink: 'Liên kết chia sẻ',
    deleteFailed: 'Không xóa được.',
    hint: 'Đã tính sẵn: mở lại ngay, máy không phải tính lại.',
  },

  streak: {
    days: '{n} ngày',
    dayOne: '{n} ngày',
    daysShort: '{n} ng',
    record: 'kỷ lục: {n}',
    inARow: '{n} ngày liên tiếp',
    inARowOne: '{n} ngày liên tiếp',
    goToDaily: 'ngày liên tiếp: đến thử thách trong ngày',
    seeStreak: 'ngày liên tiếp: xem chuỗi của bạn',
    streakOf: 'Chuỗi {n}',
    lastSevenDays: 'bảy ngày gần nhất · hôm nay ở bên phải',
    resetsToZero: 'Một ngày bỏ trống là ngọn lửa bắt đầu lại từ số không.',
    todayBefore: 'Hôm nay:',
    questsOf: '/ {total} nhiệm vụ.',
    questOf: '/ {total} nhiệm vụ.',
    atStake: ' Chuỗi của bạn có thể bị đứt.',
    dailyAlreadyDone: 'Đã xong thử thách trong ngày',
    takeDaily: 'Làm thử thách trong ngày',
    ofOneDay: 'chuỗi {n} ngày',
    ofDays: 'chuỗi {n} ngày',
    dayCounts:
      'Một ngày được tính ngay khi xong một trong {n} nhiệm vụ, và thử thách trong ngày là một trong số đó.',
    otherQuests: 'Xem {n} nhiệm vụ còn lại',
  },

  stakes: {
    listenStakes: 'Nghe điều cốt yếu: {nom}',
    spoken:
      '{nom}. {idee} Cấu trúc: {structure} Kế hoạch của Trắng: {planBlancs} Kế hoạch của Đen: {planNoirs} Cái bẫy: {piege}',
    forWhite: 'cho trắng',
    forBlack: 'cho đen',
    whitePlan: 'Kế hoạch của trắng',
    blackPlan: 'Kế hoạch của đen',
    structure: 'Cấu trúc',
    trap: 'Cái bẫy',
    guidedLesson: 'Bài học có hướng dẫn',
    seeOnBoard: 'Xem trên bàn cờ',
  },

  errors: {
    somethingWrong: 'Đã có lỗi xảy ra',
    somethingWrongHint:
      'Không hiển thị được màn hình. Đây không phải lỗi của bạn và có lẽ chỉ tạm thời: thường chỉ cần thử lại.',
    notFound: 'Trang này không tồn tại',
    notFoundHint: 'Địa chỉ có thể đã cũ, hoặc ván cờ, hồ sơ hay nghiên cứu bạn tìm đã bị xóa.',
    incidentRef: 'Mã sự cố:',
    backHome: 'Về trang chủ',
    playAGame: 'Chơi một ván',
  },

  arenas: {
    running: 'Đang diễn ra',
    scheduled: 'Sắp tới',
    finished: 'Đã kết thúc',
    createFailed: 'Không tạo được.',
    created: 'Đã tạo đấu trường.',
    createdHint: 'Bắt đầu sau năm phút.',
    soloBlurb:
      'Bạn đấu với máy. Ba đến bảy đối thủ, sức mạnh tự chọn hoặc đa dạng, xếp hạng theo điểm.',
    title: 'Đấu trường',
    hint: 'Đến và đi lúc nào cũng được. Xong một ván là có ngay đối thủ mới.',
    namePlaceholder: 'Tên đấu trường: “Cờ chớp thứ Năm”',
    nameAria: 'Tên đấu trường mới',
    create: 'Tạo',
    createHint: 'Mỗi ván 3 phút, đấu trường 45 phút, bắt đầu sau 5 phút.',
    none: 'Chưa có đấu trường',
    noneSignedIn: 'Hãy tạo một đấu trường: năm phút nữa bắt đầu, đủ để người khác kịp đến.',
    noneSignedOut: 'Đăng nhập để tạo.',
    footer:
      'Đấu trường chỉ vui khi đông: ba người thì chỉ là phòng chờ trá hình. Hãy báo bạn bè trước khi mở.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Khai cuộc cánh',
        texte: 'Mọi thứ không phải 1.e4 cũng không phải 1.d4 d5: Anh, Réti, Hà Lan, Benoni.',
      },
      B: {
        nom: 'Khai cuộc nửa mở',
        texte: '1.e4 rồi đáp lại khác 1…e5: Sicilia, Caro-Kann, Pirc, Scandinavia.',
      },
      C: {
        nom: 'Khai cuộc mở và phòng thủ Pháp',
        texte: '1.e4 e5: Tây Ban Nha, Ý, Gambit Vua, cùng với phòng thủ Pháp.',
      },
      D: {
        nom: 'Khai cuộc đóng và Grünfeld',
        texte: '1.d4 d5: Gambit Hậu với vô số nhánh, cùng với Grünfeld.',
      },
      E: {
        nom: 'Các phòng thủ Ấn Độ',
        texte: '1.d4 Nf6 không có 2…d5: Nimzo-Ấn, Ấn Độ cánh hậu, Ấn Độ cánh vua, Catalan.',
      },
    },
    englishName: 'Tên tiếng Anh: {nom}',
    movesCount: '{n} nước',
    movesCountOne: '{n} nước',
    gamesCount: '{n} ván',
    moveGames: '{coup}: {n} ván',
    title: 'Khai cuộc',
    whiteWins: 'Trắng',
    blackWins: 'Đen',
    catalogued: '{n} khai cuộc trong danh mục.',
    bothColours: 'Bạn đi cả hai màu',
    bothColoursAfter:
      '— đây là bàn cờ học tập, không ai trả lời. Đi từng nước và xem mỗi nhánh dẫn đến đâu.',
    stakesLink: 'Điều cốt yếu trong {n} khai cuộc ở câu lạc bộ',
    exactlyListed: 'Thế cờ có đúng trong danh mục.',
    lastKnown: 'Thế cờ đã biết cuối cùng ở nước {n}. Bạn đã ra khỏi lý thuyết.',
    startHint:
      'Đi nước đầu tiên trên bàn cờ hoặc chọn khai cuộc trong danh sách. Mỗi nhánh có tên và mã: bạn sẽ thấy khai cuộc rõ dần.',
    unlisted: 'Thế cờ này chưa có trong danh mục. Hãy đi một nước quen thuộc hoặc chọn khai cuộc.',
    continuations: 'Các biến lý thuyết',
    searchOpening: 'Tìm khai cuộc hoặc mã ECO…',
    searchAria: 'Tìm khai cuộc',
    searchTitle: 'Tìm khai cuộc',
    searchHint: 'Nhập tên (Sicilia, Pháp, Gambit hậu) hoặc chọn một tập ECO ở trên.',
    datasetNote: 'Dữ liệu {source}, thuộc phạm vi công cộng (CC0).',
    bandBeginner: 'Mới chơi',
    bandClub: 'Câu lạc bộ',
    bandStrong: 'Mạnh',
    whatIsPlayed: 'Người ta chơi gì ở đây',
    coverageBefore: 'Thống kê bao gồm',
    coverageStrong: '{n} nước đầu',
    coverageAfter: '. Sau đó, mỗi thế cờ quá hiếm để tỷ lệ phần trăm có ý nghĩa.',
    tooRare:
      'Chưa đến bốn mươi ván ở trình độ này từ thế cờ này: quá ít để nói điều gì trung thực. Bạn đã ra ngoài lối mòn.',
    footer:
      '{parties} ván · nước {coup} trong {total} nước có số liệu · tỷ lệ thứ hai là kết quả của bên đến lượt, hòa tính nửa điểm.',
  },

  chapitres: {
    c1: {
      titre: 'Các quân và đường đi',
      objectif: 'Biết đi từng quân và nhận ra chiếu hết.',
    },
    c2: {
      titre: 'Không để quân nào bị treo',
      objectif: 'Trước mỗi nước, xem đối thủ có thể bắt gì.',
    },
    c3: {
      titre: 'Đưa quân ra',
      objectif: 'Phát triển, nhập thành, chiếm trung tâm, theo thứ tự đó.',
    },
    c4: {
      titre: 'Đòn đôi và ghim',
      objectif: 'Nhận ra hai đòn thắng nhiều ván nhất.',
    },
    c5: {
      titre: 'Kết thúc một ván đang thắng',
      objectif: 'Chiếu hết bằng hậu, rồi bằng xe. Không do dự.',
    },
    c6: {
      titre: 'Trụ vững trước tấn công',
      objectif: 'Đừng hoảng: phòng thủ, rồi đánh vào trung tâm.',
    },
    c7: {
      titre: 'Tính lực lượng',
      objectif: 'Biết một cuộc đổi quân có lợi hay không trước khi đổi.',
    },
    c8: {
      titre: 'Khai cuộc của riêng bạn',
      objectif: 'Đi tám nước đầu không cần nghĩ, dù cầm màu nào.',
    },
    c9: {
      titre: 'Nhận hay từ chối gambit',
      objectif: 'Cân nhắc giữa con tốt được mời và thời gian nó tốn.',
    },
    c10: {
      titre: 'Tàn cuộc tốt',
      objectif: 'Thắng thế tàn cuộc ai cũng thua: vua và tốt.',
    },
    c11: {
      titre: 'Kế hoạch, không phải nước đi',
      objectif: 'Chọn một điểm yếu của đối thủ và đi ba nước hướng về đó.',
    },
    c12: {
      titre: 'Không lưới an toàn',
      objectif: 'Trọn một ván, không gợi ý, không bình luận. Chỉ có bạn.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Bước đầu tiên',
      condition: 'Hoàn thành chương 1',
    },
    'sans-faute': {
      nom: 'Không tì vết',
      condition: 'Đạt ba sao ở một chương',
    },
    triplette: {
      nom: 'Cú ăn ba',
      condition: 'Ba sao ở ba chương',
    },
    tacticien: {
      nom: 'Nhà chiến thuật',
      condition: 'Giải 25 câu đố của sự nghiệp',
    },
    erudit: {
      nom: 'Uyên bác',
      condition: 'Xem đủ mười hai bài học của sự nghiệp',
    },
    revanche: {
      nom: 'Phục thù',
      condition: 'Thắng sau ba ván thua liên tiếp',
    },
    expeditif: {
      nom: 'Thần tốc',
      condition: 'Thắng một ván trong chưa đến 25 nước',
    },
    chirurgien: {
      nom: 'Bàn tay vững',
      condition: 'Thắng một trận đấu mà không xin trợ giúp',
    },
    'mi-chemin': {
      nom: 'Nửa chặng đường',
      condition: 'Đến chương 7',
    },
    'sans-filet': {
      nom: 'Không lưới an toàn',
      condition: 'Hoàn thành chương 12',
    },
    couronne: {
      nom: 'Vương miện',
      condition: 'Hoàn thành toàn bộ sự nghiệp',
    },
  },

  career: {
    tag: 'Chế độ sự nghiệp',
    intro:
      'Từ “biết quân đi thế nào” đến “trọn một ván không cần trợ giúp”. Mỗi chương có một bài học, năm câu đố và một đối thủ được chọn theo điều cần luyện.',
    needsAccount: 'Sự nghiệp lưu lại vị trí của bạn.',
    needsAccountHint:
      'Cần tài khoản để lưu tiến độ qua mười hai chương. Miễn phí: một tên và một mật khẩu.',
    restartConfirm: 'Bắt đầu lại sự nghiệp từ chương đầu?',
    restartHint: 'Sao, điểm và thành tích sự nghiệp của bạn sẽ bị xóa.',
    restartAction: 'Làm lại từ đầu',
    restarted: 'Đã đặt lại sự nghiệp.',
    restartFailed: 'Không bắt đầu lại được.',
    finished: 'Đã hoàn thành sự nghiệp.',
    finishedHint:
      'Mười hai chương đã ở phía sau. Tiếp theo là chơi với người thật: bất ngờ thực sự bắt đầu từ đó.',
    challengeSomeone: 'Thách đấu ai đó',
    doItAllAgain: 'Làm lại tất cả',
    restart: 'Khởi động lại',
    starsTitle: 'Số sao đạt được ở mọi chương',
    badgesTitle: 'Thành tích đã mở',
    losingStreak: 'Thua {n} ván liên tiếp: chuyện thường.',
    easedBefore: 'Đối thủ giảm xuống',
    easedAfter:
      'cho lần thử này, để bạn lấy lại nhịp. Xem lại bài học thường có ích hơn chơi thêm một ván: ở đó giải thích điều khiến bạn mất điểm.',
    easedNone:
      'Đối thủ đã là mức yếu nhất: không có mức nhẹ hơn. Xem lại bài học thường có ích hơn chơi thêm một ván: ở đó giải thích điều khiến bạn mất điểm.',
    reviewLesson: 'Ôn lại bài học',
    playAnyway: 'Vẫn chơi',
    comingUp: 'sắp có',
    starsOf3: '{n}/3 sao',
    chapterOf: 'Chương {n}/{total}',
    allDone: 'Đã xong tất cả: chương tiếp theo mở ra.',
    streakNote: 'Thua {n} ván: không bị trừ, chỉ ván thắng mới đưa bạn tiến lên.',
    streakNotePlural: 'Thua {n} ván: không bị trừ, chỉ ván thắng mới đưa bạn tiến lên.',
    badges: 'Thành tích · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Từ chối lời mời của {pseudo}',
    nowFriends: '{pseudo} cũng đã mời bạn: giờ hai người là bạn bè.',
    requestSent: 'Đã gửi lời mời đến {pseudo}.',
    watchGameOf: 'Xem ván {pseudo} đấu với {adversaire}',
    seeProfileOf: 'Xem hồ sơ của {pseudo}',
    title: 'Bạn bè của tôi',
    hint: 'Thêm những người bạn hay chơi cùng và bắt đầu ván cờ chỉ với một lần nhấp.',
    needsAccount: 'Danh bạ cần có tài khoản',
    needsAccountHint:
      'Tìm bạn bè bằng tên người dùng, nên bạn cũng cần một tên. Chỉ mười giây, không cần email.',
    challengeSent: 'Đã gửi thách đấu đến {pseudo}.',
    challengeSentHint: 'Đang chờ trả lời.',
    copyRefused: 'Trình duyệt từ chối sao chép.',
    copyRefusedHint: 'Hãy tự chọn liên kết.',
    inviteTitle: 'Mời người chưa có ở đây',
    inviteHint: 'Gửi liên kết này. Tạo tài khoản xong là thành bạn bè ngay.',
    oneRequest: 'Một lời mời kết bạn',
    manyRequests: '{n} lời mời kết bạn',
    accept: 'Chấp nhận',
    decline: 'Từ chối',
    addExisting: 'Thêm người đã có tài khoản',
    searchPlaceholder: 'Tên người dùng…',
    searchAria: 'Tìm người chơi',
    nobodyNamed: 'Không có ai tên như vậy. Hãy gửi liên kết mời.',
    add: 'Thêm',
    myBook: 'Danh bạ của tôi',
    timeControl: 'Thời gian',
    emptyBook: 'Chưa có ai. Hãy gửi liên kết mời, hoặc tìm tên người đã có tài khoản.',
    cancelChallenge: 'Rút lại lời thách đấu này',
    challengeSomeone: 'Thách đấu {pseudo}',
    play: 'Chơi',
    removeFromBook: 'Xóa {pseudo} khỏi danh sách',
    remove: 'Xóa {pseudo}',
    pendingRequests: 'Lời mời kết bạn đang chờ:',
    pendingGames: 'Các ván đang chờ',
    linkGame: 'Ván qua liên kết',
    ratedSuffix: ' · tính điểm',
    join: 'Tham gia',
    deleteGame: 'Xóa ván này',
    expired: 'hết hạn',
    expiresIn: 'hết hạn sau {temps}',
    online: 'Trực tuyến',
    offline: 'Ngoại tuyến',
  },

  password: {
    title: 'Quên mật khẩu',
    disabled: 'Khôi phục qua email chưa bật trên máy chủ này.',
    intro: 'Nhập địa chỉ của tài khoản: chúng tôi sẽ gửi liên kết để chọn mật khẩu mới.',
    notPossible: 'Ở đây chưa làm được',
    notPossibleHint: 'Máy chủ này hiện không gửi email nên không thể gửi liên kết.',
    askTheHost:
      'Hãy viết cho người quản lý trang này: họ có thể trả lại quyền truy cập. Mật khẩu của bạn không đổi.',
    backToSignIn: 'Quay lại đăng nhập',
    sent: 'Đã gửi',
    sentBody:
      'Nếu địa chỉ thuộc về một tài khoản, liên kết đang đến. Liên kết có hiệu lực một giờ.',
    checkSpam: 'Vài phút rồi chưa thấy gì? Xem trong thư rác.',
    emailLabel: 'Địa chỉ email',
    emailHint: 'Địa chỉ bạn đã dùng khi đăng ký.',
    sending: 'Đang gửi…',
    sendLink: 'Gửi liên kết',
    requestFailed: 'Yêu cầu không thành công.',
    serverUnreachable: 'Không kết nối được máy chủ.',
    noEmailNote: 'Chỉ khôi phục được tài khoản có địa chỉ đã xác nhận.',
  },

  profile: {
    unavailable: 'Không xem được hồ sơ',
    addressConfirmed: 'Địa chỉ đã xác nhận: {adresse}',
    eloAndPeak: 'Elo {elo} · cao nhất {record}',
    winsShort: '{n} T',
    drawsShort: '{n} H',
    lossesShort: '{n} B',
    statistics: 'Thống kê',
    weaknesses: 'Cần luyện',
    memberSinceDate: 'Thành viên từ {date}',
    sinceGames: 'từ {date}, qua {parties} ván tính điểm.',
    seeYouSoon: 'Hẹn gặp lại!',
    deleteFailed: 'Không xóa được.',
    gameNotFound: 'Không tìm thấy ván.',
    gameNotFoundHint: 'Có thể ván đã bị xóa.',
    analysisFailed: 'Không phân tích được.',
    noSuchAccount: 'Không có tài khoản tên “{pseudo}”.',
    serviceDown: 'Dịch vụ hồ sơ không trả lời. Hãy thử lại sau giây lát.',
    seeLeaderboard: 'Xem bảng xếp hạng',
    yourRatings: 'Điểm của bạn',
    theirRatings: 'Điểm của người chơi',
    detailedStats: 'Thống kê chi tiết',
    noRatedGame: 'Không có ván tính điểm',
    noRatedGameHint: 'Điểm sẽ hiện sau ván tính điểm đầu tiên với một tài khoản khác.',
    challengeFriend: 'Thách đấu bạn bè',
    ratingHistoryTitle: 'Diễn biến điểm số',
    recentGames: 'Ván gần đây',
    noGameSaved: 'Chưa lưu ván nào',
    unlistedOpening: 'khai cuộc chưa có trong danh mục',
    halfMoves: '{n} nửa nước',
    accuracySuffix: ' · chính xác {n}%',
    analyseThisGame: 'Phân tích ván này',
    analyseAgainst: 'Phân tích ván với {adversaire}',
    forgetThisGame: 'Xóa ván này khỏi lịch sử',
    forgetAgainst: 'Xóa ván với {adversaire}',
    collapseList: 'Thu gọn danh sách',
    showOthers: 'Hiện {n} ván còn lại',
    yourAccount: 'Tài khoản của bạn',
    signOut: 'Đăng xuất',
    highestLowest: 'Cao nhất: {max} · thấp nhất: {min}',
    today: 'hôm nay',
    yesterday: 'hôm qua',
    daysAgo: '{n} ngày trước',
    weeksAgo: '{n} tuần trước',
    emailToConfirm: 'Địa chỉ cần xác nhận',
    emailNoMail:
      ' Máy chủ này chưa gửi được email: hiện chưa thể xác nhận, nhưng địa chỉ vẫn được lưu.',
    emailUntilThen: ' Cho đến lúc đó, không thể dùng nó để lấy lại mật khẩu.',
    linkResent: 'Đã gửi lại liên kết.',
    linkResentHint: 'Hãy xem hộp thư của bạn.',
    emailSent: 'Đã gửi',
    emailUnavailable: 'Không khả dụng',
    emailConfirm: 'Xác nhận',
  },

  stats: {
    whatMeans: '{mot} nghĩa là gì',
    colourSplit: '{blancs} với quân trắng, {noirs} với quân đen',
    title: 'Thống kê của tôi',
    hint: 'Trên {n} ván đã kết thúc của bạn.',
    needsAccount: 'Thống kê cần có tài khoản',
    needsAccountHint: 'Thống kê tính từ các ván đã lưu: cần biết ván nào là của bạn.',
    noGame: 'Chưa có ván tính điểm nào',
    noGameHint: 'Chơi vài ván với bạn bè: thống kê sẽ hiện ở đây.',
    days30: '30 ngày',
    year1: '1 năm',
    all: 'Tất cả',
    allGames: 'Mọi ván',
    asWhite: 'Cầm Trắng',
    asBlack: 'Cầm Đen',
    gamesCount: '{n} ván',
    weakSpot: 'Điểm yếu của bạn:',
    thisOpening: 'khai cuộc này',
    unlistedOpening: 'Khai cuộc ngoài danh mục',
    weakSpotAfter: '— {taux}% số điểm trong {parties} ván. Đây là phương án đáng luyện nhất.',
    byOpening: 'Theo khai cuộc',
    noOpening: 'Chưa khai cuộc nào được chơi ít nhất ba lần: còn quá sớm để kết luận.',
    bySpeed: 'Theo thời gian',
    howGamesEnd: 'Các ván của bạn kết thúc thế nào',
    wonCount: 'thắng {n}',
    wonOne: 'thắng {n}',
    scoreBefore: 'Hiệu suất cao nhất:',
    scoreAround: '(khoảng {heure} giờ). Thấp nhất:',
    scoreAgainst: '(khoảng {heure} giờ).',
    serverHour:
      'Giờ của máy chủ, không phải giờ của bạn: múi giờ không được lưu. Khoảng chênh vẫn có ý nghĩa, giờ chính xác thì ít hơn.',
    clickToExplain:
      'Có thể mở tên một khai cuộc, một thể thức thời gian hay một tàn cuộc: ở đó giải thích ý nghĩa.',
    endings: {
      checkmate: 'Chiếu hết',
      resigned: 'Xin thua',
      timeout: 'Hết giờ',
      draw: 'Hòa',
      stalemate: 'Hết nước đi',
      abandoned: 'Đối thủ đã rời đi',
      aborted: 'Đã hủy',
    },
  },

  systeme: {
    salon: {
      joined: '{name} đã vào ván.',
      disconnected: '{name} mất kết nối.',
      declined: '{name} không muốn chơi. Ván bị hủy.',
      left: '{name} đã rời ván.',
      drawDeclined: 'Đề nghị hòa bị từ chối.',
      takeback: 'Đã đi lại nước.',
      hint: '{name} đã xin máy gợi ý.',
      hintSomeone: 'Có người đã xin máy gợi ý.',
      noShow: '{name} không chờ. Ván bị hủy.',
      notReconnected: '{name} không kết nối lại.',
      idleAborted: 'Không ai đi quân: ván bị hủy.',
      aborted: 'Ván bị hủy.',
      restarting: 'Máy chủ đang khởi động lại; ván sẽ tiếp tục sau giây lát.',
    },
  },

  notifications: {
    title: 'Thông báo',
    thisDeviceOnly: 'Chỉ trên thiết bị này.',
    channelInvitation: 'Lời mời chơi',
    channelFriends: 'Bạn bè',
    channelCorrespondence: 'Cờ thư',
    channelDailyChallenge: 'Thử thách trong ngày',
    iosNeedsInstall:
      'Trên iPhone và iPad, thông báo chỉ hoạt động khi đã cài ứng dụng. Chạm nút chia sẻ, chọn “Thêm vào MH chính”, rồi quay lại đây từ biểu tượng.',
    unsupported: 'Trình duyệt này không nhận được thông báo.',
    needsAccount: 'Cần có tài khoản: lời mời phải gửi đến một ai đó.',
    refused:
      'Thông báo đã bị từ chối cho trang này. Hãy cho phép trong cài đặt trình duyệt, cạnh địa chỉ.',
    refusedApp:
      'Thông báo của ứng dụng đang tắt. Bật lại trong cài đặt điện thoại: Ứng dụng, Le Coup Parfait, Thông báo.',
    active: 'Thiết bị này sẽ nhận thông báo.',
    whenWaiting: 'Khi có người đang chờ bạn',
    whenWaitingHint: 'Lời mời chơi, lời mời kết bạn, nước đi của đối thủ trong ván qua thư.',
    dailyChallenge: 'Thử thách trong ngày',
    dailyChallengeHint: 'Nhắc vào cuối ngày nếu bạn chưa làm.',
    sendTest: 'Gửi thử',
    stop: 'Ngừng nhận',
    blurb: 'Báo khi bạn bè mời chơi và nhắc thử thách hằng ngày. Không gì khác.',
    enable: 'Bật thông báo',
  },

  settings: {
    title: 'Cài đặt',
    subtitle: 'Mọi thứ có hiệu lực ngay và được lưu trong trình duyệt.',
    tabsLabel: 'Nhóm cài đặt',
    tabs: {
      apparence: 'Giao diện',
      echiquier: 'Bàn cờ',
      son: 'Âm thanh và giọng nói',
      ia: 'Trợ lý AI',
      notifications: 'Thông báo',
    },
    appearance: 'Giao diện',
    theme: 'Giao diện',
    themeHint: 'Đổi không khí của toàn bộ ứng dụng.',
    themes: {
      aurora: 'Tối',
      clair: 'Sáng',
    },
    board: 'Bàn cờ',
    boardTexture: 'Ô cờ',
    pieceSet: 'Bộ quân',
    pieceSetHint: 'Tất cả đều dùng giấy phép tự do: xem trang cảm ơn.',
    display: 'Hiển thị',
    defaultView: 'Chế độ xem mặc định',
    pieceMaterial: 'Chất liệu quân cờ',
    material: 'Chất liệu',
    pieceColours: 'Màu quân cờ',
    whitePiecesColour: 'Màu quân trắng',
    blackPiecesColour: 'Màu quân đen',
    white: 'trắng',
    black: 'đen',
    colours3dOnly: 'Chỉ dành cho 3D: quân cờ 2D có màu cố định.',
    coordinates: 'Tọa độ',
    coordinatesHint: 'Chữ và số dọc mép bàn cờ.',
    legalMoveHints: 'Nước đi hợp lệ',
    legalMoveHintsHint: 'Hiện các ô mà quân đã chọn có thể đến.',
    safetyHints: 'Tô màu nước đi theo mức nguy hiểm',
    safetyHintsHint:
      'Xanh: ô an toàn. Đỏ: sẽ mất quân. Vàng: ăn được quân. Trợ giúp khi học, sau này hãy tắt đi.',
    memo: 'Danh sách kiểm tra trước mỗi nước',
    memoHint:
      'Bốn câu hỏi dưới bàn cờ, không có đáp án: nước đi thay đổi gì, tấn công gì, bạn bỏ hở quân nào, và đòn trả nào tệ nhất. Dùng được cả ở ván tính điểm.',
    openingName: 'Tên khai cuộc trong ván',
    openingNameHint: 'Hiện tên khai cuộc đang chơi, theo từng nước.',
    announceOpening: 'Đọc to tên khai cuộc',
    announceOpeningHint: 'Huấn luyện viên đọc tên mỗi khi nó thay đổi.',
    commentary: 'Chế độ bình luận',
    commentaryHint:
      'Sau mỗi nước, máy cho thấy bạn có thể đi gì và vì sao. Không dùng được khi đấu với bạn bè.',
    commentaryPause: 'Chờ bạn đọc xong',
    commentaryPauseHint: 'Ở chế độ bình luận, đối thủ chờ bạn chọn “Tiếp tục”.',
    lastMoveHighlight: 'Tô sáng nước vừa đi',
    notation: 'Ký hiệu nước đi',
    notationLetters: 'Chữ — Nf3, Qxd5+',
    notationFigurine: 'Hình quân — ♘f3, ♕xd5+',
    notationHint: 'Ký hiệu bằng hình quân dùng trong sách: không phụ thuộc ngôn ngữ nào.',
    whiteAlwaysBottom: 'Trắng luôn ở dưới',
    whiteAlwaysBottomHint: 'Giữ yên bàn cờ thay vì xoay về phía màu của bạn.',
    highlightCheck: 'Báo chiếu',
    highlightCheckHint: 'Quầng đỏ quanh vua đang bị tấn công.',
    premove: 'Đi trước',
    premoveHint: 'Đi trong lượt đối thủ; nước của bạn được thực hiện ngay sau họ.',
    evalBarInGame: 'Thanh đánh giá trong ván',
    evalBarInGameHint:
      'Không nên: thấy đánh giá khi đang chơi khiến bạn không học được cách tự đánh giá.',
    animationSpeed: 'Tốc độ hiệu ứng',
    animationInstant: 'tức thì',
    effects: 'Hiệu ứng hình ảnh',
    effectsHint: 'Giảm hiệu ứng nếu giao diện bị giật.',
    effectsHigh: 'Ấn tượng',
    effectsLow: 'Hiệu năng',
    effectsDetail:
      'Chế độ hoành tráng: bóng đổ, phản chiếu và bóng tiếp xúc 3D. Chế độ hiệu năng: tắt hết, vẫn ứng dụng đó, chỉ đơn giản và nhẹ hơn nhiều.',
    sound: 'Âm thanh và giọng nói',
    soundEffects: 'Hiệu ứng âm thanh',
    soundEffectsHint: 'Âm thanh khác nhau cho nước đi, bắt quân và chiếu.',
    haptics: 'Rung',
    hapticsHint: 'Điện thoại rung khi đi quân, bắt quân và chiếu hết.',
    voiceEnabled: 'Bình luận bằng giọng nói',
    voiceEnabledHint: 'Huấn luyện viên đọc to lời giải thích trong bài học và phân tích.',
    volume: 'Âm lượng',
    speechEngine: 'Bộ đọc giọng nói',
    engineNeural: 'Giọng nơ-ron (khuyên dùng)',
    engineSystem: 'Giọng của trình duyệt',
    engineHint:
      'Giọng nơ-ron được tạo trên máy chủ của bạn, không qua bên thứ ba. Tự nhiên hơn nhưng bắt đầu chậm hơn một chút.',
    neuralVoice: 'Giọng nơ-ron',
    neuralVoiceFirst: 'Giọng khả dụng đầu tiên',
    browserVoiceFallback: 'Giọng của trình duyệt (dự phòng)',
    voiceSelect: 'Giọng',
    systemDefaultVoice: 'Giọng mặc định của hệ thống',
    voiceOnline: '(trực tuyến)',
    noVoices: 'Không có giọng cho ngôn ngữ này. Hãy cài trong cài đặt hệ thống.',
    voiceRate: 'Tốc độ',
    voicePitch: 'Cao độ',
    announceMoves: 'Đọc từng nước đi',
    announceMovesHint: 'Đọc to nước đi. Tiện khi chơi mà không nhìn màn hình.',
    testVoice: 'Thử giọng',
    testVoiceNeural: 'Giọng nơ-ron',
    testVoiceBrowser: 'Giọng của trình duyệt',
    neuralUnavailable: 'Giọng tự nhiên không khả dụng: đang dùng giọng của thiết bị.',
    language: 'Ngôn ngữ',
    languageHint: 'Ngôn ngữ giao diện. Bài học và giải thích vẫn bằng tiếng Pháp hoặc tiếng Anh.',
    languageGroupLabel: 'Ngôn ngữ giao diện',
    languageCoverage:
      'Tiếng Pháp và tiếng Anh đã đầy đủ. Ở ngôn ngữ khác, phần còn thiếu hiện bằng tiếng Anh.',
    account: 'Tài khoản',
    reset: 'Khôi phục cài đặt mặc định',
    resetConfirm: 'Khôi phục mọi cài đặt?',
    preview: 'Xem trước trực tiếp',
    previewHint: 'Ô “{damier}”, quân “{pieces}”. Nhấp vào một quân để xem nước đi.',
  },

  editor: {
    emptySquare: '{c}, trống',
    pieces: {
      wp: 'Tốt trắng',
      wn: 'Mã trắng',
      wb: 'Tượng trắng',
      wr: 'Xe trắng',
      wq: 'Hậu trắng',
      wk: 'Vua trắng',
      bp: 'Tốt đen',
      bn: 'Mã đen',
      bb: 'Tượng đen',
      br: 'Xe đen',
      bq: 'Hậu đen',
      bk: 'Vua đen',
    },
    legalMoves: '{n} nước hợp lệ.',
    legalMovesOne: '{n} nước hợp lệ.',
    title: 'Trình sửa thế cờ',
    hint: 'Dựng lại thế cờ bạn thấy ở nơi khác, rồi phân tích hoặc chơi tiếp.',
    needAKing: 'Mỗi bên phải có một vua.',
    oneKingEach: 'Mỗi bên chỉ được có một vua.',
    pawnOnEdge: 'Tốt không thể đứng ở hàng đầu hoặc hàng cuối.',
    impossible: 'Thế cờ không thể có: vua đã có thể bị bắt.',
    incomplete: 'Thế cờ chưa đủ.',
    startingPosition: 'Thế ban đầu',
    analyseThis: 'Phân tích thế cờ này',
    playVsComputer: 'Chơi với máy',
    pieceToPlace: 'Quân cần đặt',
    fenAria: 'Thế cờ dạng FEN',
  },

  board: {
    arrowExplanation: 'Giải thích nước {coup}',
    title: 'Bàn cờ điện tử',
    hint: 'Chơi trên bàn cờ của bạn, ván cờ sẽ theo cùng.',
    connect: 'Kết nối bàn cờ điện tử',
    promotionOn: 'Phong cấp ở {case}: chọn quân nào?',
    pieceQueen: 'Hậu',
    pieceRook: 'Xe',
    pieceBishop: 'Tượng',
    pieceKnight: 'Mã',
    pieceKing: 'Vua',
    piecePawn: 'Tốt',
    disconnect: 'Ngắt kết nối',
    upsideDown: 'Bàn cờ đặt ngược: đã được tính đến, bạn không cần đổi gì.',
    noLeds: 'Bàn cờ này không có đèn: các ô cần sửa được ghi ở đây.',
    toFix: 'Cần sửa',
    pieceInHand: 'Quân đang cầm',
    ready: 'Sẵn sàng',
  },

  explain: {
    seeOnBoard: 'Xem “{terme}” trên bàn cờ',
    noExplanation: 'Chưa có giải thích cho “{cle}”: ứng dụng chưa biết gọi tên trường hợp này.',
    yourGamesBefore: 'Số ván của bạn:',
    yourGamesAfter: ', đạt',
    pointsScored: '% số điểm.',
    endedThusBefore: 'Số ván kết thúc như vậy:',
    endedThusMiddle: ', trong đó',
    wonSuffix: 'thắng.',
    wonSuffixOne: 'thắng.',
    definingMoves: 'Các nước xác định khai cuộc này',
    youPlayedItBefore: 'Bạn đã chơi',
    youPlayedItAfter: 'lần, trong đó',
    inGlossary: 'Xem “{terme}” trong phần thuật ngữ',
    readingBook: 'Đang đọc sách khai cuộc…',
    notInBook: 'Khai cuộc này không có trong sách: tên lấy từ ván đã lưu.',
    withWhite: '{n} bằng quân Trắng, đạt',
    exploreOpening: 'Khám phá khai cuộc này',
  },

  homeIn: {
    seeTheMap: 'Xem bản đồ',
    hello: 'Xin chào {pseudo}',
    startCareer: 'Bắt đầu sự nghiệp',
    reviewPath: 'Xem lại chặng đường',
    start: 'Bắt đầu',
    analyseAGame: 'Phân tích một ván',
  },

  chemin: {
    rankPoints: '{rang} · {xp} đ',
    nextRankAt: '{rang} ở mức {seuil}',
    topRank: 'hạng cao nhất',
    rankAria: 'Hạng sự nghiệp: {rang}, {xp} điểm. Xem sự nghiệp',
    tierOf: 'Bậc của bạn · {n}/{total}',
    tierUnknown: 'Bậc của bạn',
    tierBoundsTop: '{min} trở lên',
    estimatedAt: 'ước tính {elo}',
    tierAria: 'Bậc {n}/{total}, đã đi {pct}% đường tới bậc sau',
    whatCostsPoints: 'Điều khiến bạn mất điểm',
    noLevelTitle: 'Bạn đang ở trình độ nào?',
    noLevelText: '{n} thế cờ là đủ để xếp bạn vào một trong {total} bậc và biết nên luyện gì.',
    takeTest: 'Làm bài kiểm tra trình độ',
    nextStep: 'Bước tiếp theo · chương {n}/{total}',
    chaptersAria: 'Chương {n}/{total}',
    stepDone: 'xong',
    duelAgainst: 'Đấu với {adversaire}',
    continue: 'Tiếp tục',
    careerDone: 'Hoàn thành sự nghiệp',
    careerBlurb: '{n} chương, từ nước đầu tiên đến chiến thắng trọn vẹn đầu tiên.',
    daily: 'Thử thách trong ngày',
    dailyTodo: 'Cần làm',
    dailyDone: 'Đã giải',
    dailyTodoHint: 'Một thế cờ · chơi',
    dailyDoneHint: 'Hôm nay {xp} / {total} điểm',
    streak: 'Chuỗi',
    days: '{n} ngày',
    daysOne: '{n} ngày',
    alsoForYou: 'Cũng dành cho bạn',
    reviewLastGame: 'Xem lại ván gần nhất',
    reviewLastGameAgainst: 'Xem lại ván với {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} điểm',
    title: 'Hôm nay',
    questsDone:
      'Nhiệm vụ: {faites} / {total} · {xp} / {max} điểm · thế cờ tiếp theo đến lúc nửa đêm',
    oneQuestDone:
      'Nhiệm vụ: {faites} / {total} · {xp} / {max} điểm · thế cờ tiếp theo đến lúc nửa đêm',
    drawing: 'Đang chọn thế cờ hôm nay…',
    unavailable: 'Thử thách hằng ngày chưa có: có thể kho câu đố chưa được nạp.',
    hint: 'Một thử thách chung đúng trình độ của bạn và ba nhiệm vụ, đến nửa đêm.',
    doneToday: 'Đã xong thử thách hằng ngày',
    harder: 'Khó hơn:',
    otherQuests: 'Các nhiệm vụ khác hôm nay',
    pointsAria: 'Điểm hôm nay',
    collapse: 'Thu gọn thử thách hằng ngày',
    done: 'Đã xong thử thách',
    findTheMove: 'Tìm nước thắng',
    tierLevel: '{tranche} · cấp {cote}',
    levelOnly: 'Cấp {cote}',
    comeBackTomorrow: ' · mai quay lại nhé',
    onePosition: ' · chỉ một thế cờ',
    needsAccount: 'Thử thách hằng ngày cần tài khoản, miễn phí và không quảng cáo.',
    needsAccountHint:
      'Thử thách giống nhau cho mọi người và tính vào chuỗi ngày của bạn: không có tài khoản thì không ghi cho ai được. Chơi, học và phân tích vẫn mở.',
  },

  auth: {
    signIn: 'Đăng nhập',
    signUp: 'Tạo tài khoản',
    username: 'Tên người dùng',
    email: 'Địa chỉ email',
    password: 'Mật khẩu',
    passwordConfirm: 'Xác nhận mật khẩu',
    submitSignIn: 'Đăng nhập',
    submitSignUp: 'Tạo tài khoản của tôi',
    noAccount: 'Chưa có tài khoản?',
    hasAccount: 'Đã có tài khoản?',
    orGuest: 'hoặc tiếp tục không cần tài khoản',
    emailOptional: 'không bắt buộc, chỉ để đặt lại mật khẩu',
    usernameHint: '3 đến 20 ký tự: chữ, số, gạch nối và gạch dưới.',
    passwordHint: 'Ít nhất 8 ký tự.',
    signInTitle: 'Rất vui được gặp lại',
    signUpTitle: 'Tham gia **Le Coup Parfait**',
    signInBlurb: 'Tiếp tục với điểm số, ván cờ và tiến bộ của bạn.',
    signUpBlurb: 'Một tên người dùng, một mật khẩu. Chỉ vậy thôi, và miễn phí mãi mãi.',
    usernameHintLong: '3 đến 20 ký tự: chữ, số, gạch nối, gạch dưới.',
    passwordHintLong: 'Tối thiểu 8 ký tự. Độ dài quan trọng hơn ký hiệu.',
    forgotPassword: 'Quên mật khẩu?',
    emailHint: 'Không bắt buộc. Chỉ để lấy lại mật khẩu. Không bao giờ chuyển cho ai.',
    emailHintNoMail:
      'Không bắt buộc, và hiện chưa dùng đến: máy chủ chưa gửi email, nên mật khẩu bị quên sẽ không khôi phục được. Hãy chọn mật khẩu dễ nhớ.',
    trySuggestion: 'Thử “{pseudo}”',
    continueWithout: 'hoặc tiếp tục không cần tài khoản →',
    whatAccountAdds:
      'Chơi, học, giải câu đố và phân tích đều không cần tài khoản. Tài khoản thêm sự nghiệp, phân tích đã lưu, thử thách trong ngày, chuỗi, điểm số và lịch sử.',
    invitesYou: '{pseudo} mời bạn chơi',
    pickNameAndPlay: 'Chọn một tên và vào ván. Không cần tài khoản.',
    yourName: 'Tên của bạn',
    play: 'Chơi',
    orSignUpBelow:
      'Hoặc tạo tài khoản bên dưới: {pseudo} vào danh sách của bạn, và điểm của bạn được giữ từ ván này sang ván khác.',
    gameFailed: 'Không thể bắt đầu ván cờ.',
    serverUnreachable: 'Không kết nối được máy chủ.',
    accountsUnreachable:
      'Không kết nối được dịch vụ tài khoản. Bạn vẫn có thể chơi tiếp mà không cần tài khoản.',
    welcome: 'Chào mừng, {pseudo}.',
    welcomeBack: 'Rất vui được gặp lại, {pseudo}.',
    language: 'Ngôn ngữ',
    languageHint:
      'Ngôn ngữ của tài khoản: có trên mọi thiết bị bạn đăng nhập. Bạn có thể đổi bất cứ lúc nào trong cài đặt.',
    welcomeHint: 'Tài khoản đã được tạo. Vài cài đặt nữa là chơi.',
    skipAll: 'Bỏ qua, tôi sẽ làm sau',
    nothingFinal: 'Mọi thứ nằm trong cài đặt và hồ sơ. Không có gì là cố định.',
    avatarTitle: 'Đây là ảnh đại diện của bạn',
    avatarHint: 'Chọn ngẫu nhiên để mọi người nhận ra bạn ngay. Chạm vào ảnh khác nếu không thích.',
    avatarYours: 'Ảnh đại diện của bạn',
    avatarPick: 'Chọn ảnh này',
    avatarFailed: 'Không đổi được.',
    levelTitle: 'Trình độ của bạn khoảng nào?',
    levelHint: 'Điều này chọn đối thủ đầu tiên. Điểm số có được nhờ chơi cờ.',
    levelBeginner: 'Tôi mới bắt đầu',
    levelBeginnerHint: 'Đang làm quen, hoặc chỉ biết luật.',
    levelCasual: 'Thỉnh thoảng tôi chơi',
    levelCasualHint: 'Với gia đình, bạn bè, không học thêm.',
    levelRegular: 'Tôi chơi đều đặn',
    levelRegularHint: 'Trên mạng tôi thắng khoảng một nửa số ván.',
    levelClub: 'Tôi chơi ở câu lạc bộ',
    levelClubHint: 'Tôi biết khai cuộc và thấy các đòn thường gặp.',
    levelStrong: 'Tôi chơi mạnh',
    levelStrongHint: 'Có Elo chính thức hoặc tương đương trên mạng.',
    eloTitle: 'Elo của bạn là bao nhiêu?',
    eloHint: 'Nếu biết, của liên đoàn hoặc trang khác. Chỉ dùng để chọn đối thủ đầu tiên.',
    eloField: 'Elo của tôi',
    orPlaceYourself: 'Hoặc tự ước lượng',
    orYourRating: 'Hoặc Elo của bạn:',
    yourEloAria: 'Điểm Elo của bạn',
    dontKnow: 'Tôi không biết: đo thử',
    dontKnowHint: 'Mười hai thế cờ, sáu phút. Điểm của bạn không đổi.',
    firstOpponentBefore: 'Đối thủ đầu tiên:',
    firstOpponentLevel: 'cấp {niveau}',
    firstOpponentElo: 'khoảng {elo} Elo',
    firstOpponentAfter: 'Cả {paliers} bậc vẫn chọn được bằng thanh trượt.',
    themeTitle: 'Chọn không khí của bạn',
    themeHint: 'Thay đổi hiện ngay. “Tương phản” dành cho nắng gắt và mắt mỏi.',
    coachTitle: 'Huấn luyện viên đi cùng nhé?',
    coachHint: 'Sau mỗi nước: giá trị của nó, bạn có thể đi gì và vì sao.',
    coachCommentaryHint: 'Nên bật khi mới chơi. Tắt trong ván chỉ bằng một lần nhấp.',
    coachVoice: 'Đọc to lời giải thích',
    coachVoiceHint: 'Để mắt bạn luôn nhìn bàn cờ. Không có tác dụng khi máy để im lặng.',
    notificationsTitle: 'Nhận thông báo khi bạn bè mời',
    notificationsHint:
      'Lời mời hết hạn sau năm phút: không có thông báo thì bạn sẽ lỡ. Chúng tôi không gửi gì khác.',
    notificationsOn: 'Đã bật trên thiết bị này.',
    notificationsEnable: 'Bật thông báo',
    notificationsRefused:
      'Trình duyệt đã từ chối cho trang này. Bạn có thể cho phép lại ở cạnh địa chỉ.',
    installManualTitle: 'Đặt lên màn hình chính',
    installManualHint:
      'Chạm nút chia sẻ của trình duyệt, rồi “Thêm vào MH chính”. Trên iPhone và iPad, việc này cũng mở thông báo.',
    installNoStore: 'Không cần tải gì từ cửa hàng: vẫn là trang này, nằm cạnh các ứng dụng khác.',
    installTitle: 'Cài ứng dụng',
    installHint: 'Biểu tượng trên màn hình chính, toàn màn hình. Không cần tải từ cửa hàng.',
    install: 'Cài đặt',
    installDone: 'Xong, hoặc trình duyệt sẽ làm từ menu của nó.',
    errors: {
      usernameTaken: 'Tên người dùng này đã có người dùng.',
      invalidCredentials: 'Sai tên người dùng hoặc mật khẩu.',
      weakPassword: 'Mật khẩu quá ngắn (ít nhất 8 ký tự).',
      usernameTooShort: 'Tên quá ngắn: ít nhất ba ký tự.',
      usernameTooLong: 'Tên quá dài: nhiều nhất hai mươi ký tự.',
      usernameCharacters:
        'Tên người dùng không có dấu cách và dấu tiếng Việt: đó cũng là địa chỉ hồ sơ của bạn. Chỉ dùng chữ cái, chữ số, gạch nối và gạch dưới.',
      linkExpired: 'Liên kết đã hết hạn hoặc không khớp với gì cả. Hãy yêu cầu liên kết mới.',
      emailTaken: 'Địa chỉ này đã được sử dụng.',
      generic: 'Đã có lỗi. Hãy thử lại.',
    },
    google: {
      button: 'Tiếp tục với Google',
      or: 'hoặc',
      expired: 'Hết thời gian: hãy bắt đầu lại từ “Tiếp tục với Google”.',
      alreadyUsed: 'Tài khoản Google này đã liên kết với một tài khoản khác trên trang.',
      failCancelled: 'Đã hủy đăng nhập bằng Google.',
      failRefused: 'Google không xác nhận được danh tính của bạn. Hãy thử lại.',
      failUnavailable: 'Máy chủ này không hỗ trợ đăng nhập bằng Google.',
      failKnownEmail:
        'Một tài khoản trên trang đã dùng địa chỉ của tài khoản Google này và không thể liên kết. Hãy đăng nhập bằng tên người dùng.',
      chooseTitle: 'Chỉ còn thiếu tên người dùng',
      chooseHello: 'Xin chào {nom}!',
      chooseBlurb:
        'Tài khoản Google đã được xác minh. Chọn tên hiện trong các ván và bảng xếp hạng.',
      chooseSubmit: 'Tạo tài khoản của tôi',
      chooseExpired: 'Lượt đăng ký này đã hết hạn.',
      chooseRestart: 'Bắt đầu lại với Google',
      mergeTitle: 'Đã có tài khoản?',
      mergeBlurb:
        'Tài khoản “{pseudo}” đã dùng địa chỉ của tài khoản Google của bạn. Nếu là của bạn, hãy nhập mật khẩu của nó: sau đó bạn có thể đăng nhập bằng Google.',
      mergeSubmit: 'Nối vào tài khoản của tôi',
      mergeOtherQuestion: 'Không phải tài khoản của bạn?',
      mergeOtherLink: 'Tạo tài khoản mới',
      mergeWrongPassword: 'Đó không phải mật khẩu của tài khoản này.',
      mergeDone: 'Google đã liên kết với tài khoản {pseudo}: giờ bạn có thể đăng nhập bằng Google.',
      link: 'Liên kết tài khoản Google của tôi',
      linked: 'Đã bật đăng nhập bằng Google',
      linkedNow: 'Tài khoản Google đã được liên kết: giờ bạn có thể đăng nhập bằng nó.',
      linkedElsewhere: 'Tài khoản Google này đã liên kết với một tài khoản khác trên trang.',
      noPasswordDelete:
        'Tài khoản của bạn được tạo bằng Google và không có mật khẩu: chỉ cần tên người dùng để xác nhận.',
    },
  },

  about: {
    licence: 'Phần mềm tự do · AGPL-3.0',
    title: 'Giới thiệu Le Coup Parfait',
    whatBefore: 'Le Coup Parfait là nền tảng cờ vua được làm ra để',
    whatStrong: 'học',
    whatAfter:
      ', không chỉ để chơi. Khác biệt nằm ở một điều: khi bạn mắc lỗi, công cụ không chỉ hiện một con số mà nói cho bạn biết đã bỏ lỡ điều gì, bằng chính lời của người chơi cờ.',
    freeTitle: 'Vì sao miễn phí',
    free1:
      'Vì ở đây chẳng có gì đắt đỏ. Động cơ Stockfish tự do và miễn phí. Dữ liệu khai cuộc và câu đố thuộc phạm vi công cộng, do Lichess tặng. Quân cờ và âm thanh có giấy phép tự do. Giọng nói đến từ một mô hình tự do chạy trên máy chủ này hoặc từ hệ điều hành của bạn: không cái nào đi qua dịch vụ trả phí.',
    free2:
      'Chỉ còn chi phí máy chủ, mà ứng dụng này chạy được trên một máy khiêm tốn. Vì vậy không có tính năng trả phí, không gói thuê bao, không giới hạn mỗi ngày, và sau này cũng không có kế hoạch đó.',
    dataTitle: 'Dữ liệu của bạn ra sao',
    data1:
      'Không theo dõi, không quảng cáo, không đo lượt truy cập. Phông chữ do máy chủ này cung cấp, chính là để địa chỉ IP của bạn không đi nơi khác. Những gì vẫn được gửi ra, và chỉ khi bạn dùng đến (tàn cuộc gửi tới bảng của Lichess, nhập ván cờ, trợ lý AI, thông báo), được nêu rõ trong chính sách quyền riêng tư.',
    data2:
      'Các tùy chọn nằm trong trình duyệt của bạn. Nếu tạo tài khoản, chúng tôi giữ tên người dùng, mã băm mật khẩu, điểm số, ván cờ và tiến độ. Email là tùy chọn, chỉ dùng để khôi phục mật khẩu đã quên. Bạn có thể xóa tài khoản bất cứ lúc nào.',
    privacyLink: 'Đọc chính sách quyền riêng tư',
    howTitle: 'Cách hoạt động',
    how1: 'Hai động cơ làm việc cùng nhau. Trong trình duyệt, bản WebAssembly của Stockfish cho ý kiến ngay sau mỗi nước đi mà không gửi gì đi đâu. Trên máy chủ, bản gốc chạy hết công suất để phân tích trọn ván.',
    how2Before: 'Lời giải thích không đến từ mô hình ngôn ngữ mà từ một',
    how2Strong: 'bộ phân tích hình học',
    how2After:
      'viết riêng cho dự án này: nó nhận ra trên bàn cờ đòn đôi, ghim, xiên, tốt thông và tiền đồn, khoảng bốn mươi mô típ, rồi viết dựa trên đó. Vì vậy mọi điều nó nói đều kiểm chứng được trên bàn cờ, và cùng một thế cờ luôn cho cùng một lời giải thích.',
    selfHostTitle: 'Tự cài đặt',
    selfHostBefore:
      'Mã nguồn dùng giấy phép AGPL. Bạn có thể tải về, chỉnh sửa và chạy tại nhà: chỉ cần một lệnh',
    selfHostAfter:
      'là đủ. Đó cũng chính là ý định: một bản riêng cho bạn và bạn bè, không phụ thuộc vào ai.',
    numbersTitle: 'Vài con số',
    openings: 'khai cuộc có tên',
    puzzles: 'câu đố chiến thuật',
    lessons: 'bài học có hướng dẫn',
    levels: 'trình độ đối thủ',
    personalities: 'tính cách, mỗi người một phong cách',
    chapters: 'chương sự nghiệp',
    words: 'từ được giải thích dễ hiểu',
    tablebases: 'quân: tàn cuộc chơi hoàn hảo',
    credits: 'Ghi công và giấy phép của các tài nguyên',
  },

  lesson: {
    stepOf: 'Bước {n} / {total}',
    wrongMove: 'Đó không phải nước mong đợi. Hãy thử lại.',
    cannotShow: 'Không thể hiện nước đi ở đây.',
    notFound: 'Không tìm thấy bài học',
    notFoundHint: 'Bài học này không tồn tại hoặc đã đổi tên.',
    backToCurriculum: 'Về chương trình',
    yourTurn: 'Đến lượt bạn.',
    coach: 'Huấn luyện viên',
    muteCoach: 'Tắt tiếng huấn luyện viên',
    unmuteCoach: 'Bật giọng huấn luyện viên',
    replay: 'Nghe lại',
    previous: 'Trước',
    nextLesson: 'Bài tiếp theo',
    replayStep: 'Làm lại bước này',
    trapBrief: 'Trước khi bắt đầu',
    trapOpening: 'Khai cuộc',
    trapSide: 'Bạn chơi',
    trapSideWhite: 'Bạn cầm quân trắng',
    trapSideBlack: 'Bạn cầm quân đen',
    trapRisk: 'Nếu đối thủ không mắc bẫy',
    trapTheme: 'Mô típ',
    trapLength: '{minutes} phút · {steps} bước',
    trapDiscover: 'Tìm hiểu',
    trapDiscoverHint: 'huấn luyện viên giải thích từng nước',
    trapResume: 'Tiếp tục',
    trapResumeHint: 'bạn đang ở bước {n}',
    trapRevise: 'Ôn tập',
    trapReviseHint: 'đi lại phương án không trợ giúp',
    trapVerified: 'Phương án đã kiểm tra từng nước',
    trapBackToBrief: 'Về phần giới thiệu',
    revisionBadge: 'Ôn tập',
    revisionSilent: 'Huấn luyện viên im lặng. Hãy đi phương án theo trí nhớ.',
    revisionWatch: 'Hãy xem: nước này tự đi.',
  },

  lessonNew: {
    appendixHeading: 'Phụ lục',
    appendixInline: 'phụ lục',
  },

  lessonExtra: {
    theMoveWas: 'Nước đúng là {coup}. Hãy đi nước đó để tiếp tục.',
    showMe: 'Chỉ cho tôi',
    finish: 'Kết thúc',
    carryOn: 'Tiếp tục',
  },

  arena: {
    soloTitle: 'Giải đấu với máy tính',
    howMany: 'Bao nhiêu đối thủ',
    opponentsCount: '{n} đối thủ',
    gamesToPlay: 'Còn {n} ván phải chơi',
    theirStrength: 'Sức mạnh của họ',
    level: 'Trình độ',
    randomRange: 'Đối thủ được bốc thăm trong khoảng {min} đến {max} Elo.',
    sameStrength: 'Mọi đối thủ đều khoảng {elo} Elo.',
    opponentMissing: 'Không tìm thấy đối thủ.',
    roundOf: 'Vòng {n}/{total}',
    rankOf: 'Hạng {rang}/{total}. Điểm: {points}.',
    rankOfOne: 'Hạng {rang}/{total}. Điểm: {points}.',
    newTournament: 'Giải đấu mới',
    standings: 'Bảng điểm',
    eloGamesPlayed: '{elo} Elo · số ván: {n}',
    eloOneGamePlayed: '{elo} Elo · số ván: {n}',
    yourRound: 'Vòng {n} · ván của bạn',
    youPlay: '{elo} Elo · bạn cầm quân {couleur}',
    round: 'Vòng {n}',
    back: '← Quay lại các giải đấu',
    onlyHuman: 'Bạn là người duy nhất. Gặp mỗi đối thủ một lần, xếp hạng theo điểm.',
    levelHint: 'Trình độ là mốc tham chiếu: khi chọn ngẫu nhiên, đối thủ nằm quanh mức đó.',
    variedStrengths: 'Sức mạnh khác nhau',
    sameLevel: 'Tất cả cùng trình độ',
    aroundLevel: 'Quanh mức này',
    composeField: 'Chọn đối thủ',
    recompose: 'Hãy chọn lại đối thủ.',
    yourTournament: 'Giải đấu của bạn',
    youWin: 'Bạn vô địch giải đấu.',
    tryStronger: 'Hãy quay lại với đối thủ mạnh hơn: học là như vậy.',
    fullStandings: 'Bảng điểm đầy đủ ở bên dưới, theo từng ván.',
    abandon: 'Bỏ giải đấu này',
    playThisGame: 'Chơi ván này',
    results: 'Kết quả',
    simulatedTitle: 'Kết quả bốc thăm theo chênh lệch điểm số; ván này không được chơi.',
    simulated: 'mô phỏng',
  },

  studies: {
    noChapterShort: 'Chưa có chương',
    defaultChapterTitle: 'Chương {n}',
    title: 'Nghiên cứu của tôi',
    hint: 'Lưu các thế cờ có ghi chú: khai cuộc của bạn, một ván cần hiểu, một chủ đề tàn cuộc.',
    needsAccount: 'Nghiên cứu cần tài khoản',
    needsAccountHint: 'Nghiên cứu là của bạn và phải còn đó lần sau: cần biết nó của ai.',
    createFailed: 'Không tạo được.',
    newTitlePlaceholder: 'Tên nghiên cứu: “Cách tôi chống 1.e4”',
    newTitleAria: 'Tên nghiên cứu mới',
    create: 'Tạo',
    empty:
      'Chưa có nghiên cứu nào. Bắt đầu từ cái hữu ích nhất: khai cuộc bạn hay chơi mà chưa hiểu.',
    chapters: 'số chương: {n}',
    oneChapter: 'số chương: {n}',
    updatedOn: ' · cập nhật: ',
    shareable: 'Chia sẻ bằng liên kết',
    private: 'Riêng tư',
    shareableShort: 'Đã chia sẻ',
    linkCopied: 'Đã sao chép liên kết.',
    linkCopiedHint: 'Ai mở liên kết giờ đều xem được nghiên cứu.',
    copyRefused: 'Sao chép bị từ chối.',
    copyRefusedHint: 'Hãy tự chọn địa chỉ.',
    notFound: 'Không tìm thấy nghiên cứu',
    notFoundHint: 'Nó không tồn tại, hoặc tác giả chưa chia sẻ.',
    noMoveYet: 'Chưa có nước đi nào.',
    noNoteOnMove: 'Nước này không có ghi chú.',
    copiedShort: 'Đã sao chép liên kết',
    share: 'Chia sẻ',
    playMoves: 'Đi trên bàn cờ: các nước được thêm vào chương.',
    browseMoves: 'Xem lần lượt các nước của chương.',
    addChapter: 'Thêm một chương để bắt đầu: một thế cờ và phần tiếp theo.',
    noChapter: 'Nghiên cứu này chưa có chương nào.',
    commentedMove: 'Nước này có ghi chú',
    noteOnStart: 'Ghi chú về thế cờ ban đầu',
    noteOnMove: 'Ghi chú về nước này',
    notePlaceholder: 'Vì sao đi nước này? Nó chuẩn bị điều gì?',
    noteAria: 'Ghi chú nước đi',
    deleteChapter: 'Xóa chương này',
  },

  reset: {
    incompleteLink: 'Liên kết không đầy đủ',
    incompleteLinkHint: 'Hãy mở liên kết đúng như trong email, đừng gõ lại.',
    askNewLink: 'Yêu cầu liên kết mới',
    title: 'Mật khẩu mới',
    rule: 'Ít nhất tám ký tự. Đó là quy tắc duy nhất.',
    newPassword: 'Mật khẩu mới',
    repeat: 'Nhập lại',
    mismatch: 'Hai mật khẩu không khớp.',
    failed: 'Đặt lại không thành công.',
    changed: 'Đã đổi mật khẩu.',
    changedHint: 'Hãy đăng nhập bằng mật khẩu mới.',
    serverUnreachable: 'Không kết nối được máy chủ.',
    sessionsClosed:
      'Mọi phiên đang mở sẽ bị đóng, kể cả trên thiết bị khác. Bạn sẽ phải đăng nhập lại ở mọi nơi.',
    saving: 'Đang lưu…',
    submit: 'Đổi mật khẩu',
  },

  tournament: {
    streakDoubled: 'Thắng {n} ván liền: điểm nhân đôi',
    notFound: 'Không tìm thấy đấu trường',
    arenaLine: '{cadence} · đấu trường {duree} phút · {debut}',
    notFoundHint: 'Không tồn tại, hoặc địa chỉ chưa đầy đủ.',
    allArenas: 'Mọi đấu trường',
    nobodyRegistered: 'Chưa có ai đăng ký.',
    over: 'Đấu trường đã kết thúc. Bảng điểm là chung cuộc.',
    signIn: 'Đăng nhập',
    signInAfter: '— để tham gia. Bạn có thể theo dõi bảng điểm mà không cần tài khoản.',
    started: 'Đấu trường đã bắt đầu: bạn có thể vào và chơi từ vòng sau.',
    startsAt: 'Bắt đầu lúc {heure}.',
    gameRunning: 'Ván của bạn đang diễn ra: đang đưa bạn đến đó.',
    inQueue: 'Đang xếp hàng. Có đối thủ rảnh là được ghép cặp.',
    registered: 'Đã đăng ký. Đấu trường bắt đầu đúng giờ.',
    takeABreak: 'Nghỉ một chút',
    paused: 'Đang tạm dừng. Điểm của bạn được giữ.',
    scoring:
      'Thắng hai điểm, hòa một điểm. Từ ván thắng liên tiếp thứ hai, điểm nhân đôi: nhờ vậy đấu trường còn cơ hội đến phút cuối.',
  },

  watch: {
    freeSeatName: 'chỗ trống',
    versusWord: 'đấu với',
    yourFriend: 'bạn của bạn',
    join: 'tham gia',
    spectators: '{n} người xem',
    spectatorsOne: '{n} người xem',
    secondsAgo: '{n} giây trước',
    minutesAgo: '{n} phút trước',
    intro: 'Các ván đang diễn ra, ván đang tìm đối thủ và ván bạn bè chơi với máy.',
    backToLiveOne: 'Về trực tiếp: chậm {n} nước',
    backToLiveMany: 'Về trực tiếp: chậm {n} nước',
    noEval: 'Không hiện đánh giá khi ván đang diễn ra: {raison} Phần tổng kết sẽ có ở cuối.',
    noEvalReason: 'nếu không, có thể mách nước qua trò chuyện.',
    serverDown: 'Không kết nối được máy chủ',
    serverDownHint: 'Không biết được ai đang chơi. Hãy kiểm tra máy chủ ván cờ có chạy không.',
    noFriendPlaying: 'Hiện không có bạn nào đang chơi',
    noFriendPlayingHint:
      'Khi một người bạn bắt đầu ván, nó sẽ hiện ở đây và bạn có thể theo dõi từng nước.',
    seeAllGames: 'Xem mọi ván',
    nobodyPlaying: 'Hiện không có ai đang chơi',
    nobodyPlayingHint: 'Các ván đã bắt đầu sẽ hiện ở đây và bạn có thể theo dõi từng nước.',
    freeSeat: ' · còn chỗ trống',
    rated: ' · tính điểm',
    gameGone:
      'Ván có thể đã xong hoặc đã quá hai mươi phút. Ở đây chỉ hiện các ván gần đây của bạn bè.',
    notPlaying: '{pseudo} hiện không chơi',
    youAreWatching: 'Bạn đang xem ván của',
    seeWhoPlays: 'Xem ai đang chơi',
    readOnly: '. Chỉ xem: bạn không thể đi thay người khác.',
  },

  entetes: {
    tournois: 'Đấu với máy ngay bây giờ, hoặc trong đấu trường với người đang trực tuyến.',
  },

  tools: {
    clockBlurb:
      'Hai đồng hồ, một khoản cộng giờ, mỗi người chạm bên mình sau khi đi. Nối với bàn cờ điện tử, nó ghi lại ván đấu.',
  },

  community: {
    title: 'Cộng đồng',
    leaderboardBlurb:
      'Ai chơi ở đây và trình độ nào. Mỗi thể thức thời gian có bảng riêng, câu đố tính riêng.',
    statsBlurb:
      'Các ván nói gì về lối chơi của bạn: khai cuộc kém nhất, thể thức hợp với bạn, giờ bạn chơi dở.',
    intro:
      'Những người chơi khác và những gì bạn làm cùng họ: so sánh, gặp lại nhau và xem các ván nói gì về lối chơi của bạn.',
  },

  misc: {
    collapse: 'Thu gọn',
    readMore: 'Đọc thêm',
    searchGlossary: 'Tìm một từ hoặc một ý trong phần định nghĩa…',
    searchGlossaryAria: 'Tìm trong bảng thuật ngữ',
    alsoIn: 'Cũng trong {rubrique}',
    glossaryNotOurWord: 'Ở đây không dùng từ “{mot}”. Thứ bạn tìm gọi là {termes}.',
    glossaryNoMatch: 'Không có thuật ngữ nào khớp với “{mot}”.',
    loading3d: 'Đang tải 3D…',
    exitFullscreen: 'Thoát toàn màn hình',
    fullscreen: 'Toàn màn hình',
    dailyQuest: 'Nhiệm vụ trong ngày',
    allQuestsDone: 'Đã xong mọi nhiệm vụ hôm nay. Nhiệm vụ tiếp theo có lúc nửa đêm.',
    seeMyDay: 'Xem ngày của tôi',
    backToQuests: 'Về lại nhiệm vụ',
    opponentThinking: 'Đối thủ đang suy nghĩ…',
    yourTurn: 'Đến lượt bạn',
    whiteToMove: 'Trắng đi',
    blackToMove: 'Đen đi',
    noRecentGame: 'Tài khoản này không có ván thường nào gần đây.',
    fetchFailed: 'Không tải được các ván.',
    readingPublic: 'Đang đọc các ván công khai…',
    notSaved: 'Các ván này không được lưu: chúng biến mất khi bạn rời trang.',
    wonShort: 'thắng',
    noResult: 'không có kết quả',
    seeAtSource: 'Xem ván ở trang gốc',
    stopReading: 'Dừng đọc',
    listenDefinitionOf: 'Nghe định nghĩa của “{quoi}”',
    listenDefinition: 'Nghe định nghĩa',
    threeD: {
      unavailable: 'Không dùng được chế độ 3D ở đây',
      interrupted: 'Chế độ 3D bị gián đoạn',
    },
    yourAccountsElsewhere: 'Tài khoản của bạn ở nơi khác',
    accountsElsewhereHint:
      'Phần phân tích tìm các ván Chess.com và Lichess của bạn theo tên người dùng. Chỉ cần ghi vào đây một lần.',
    chesscomHandle: 'tên của bạn trên Chess.com',
    lichessHandle: 'tên người dùng Lichess của bạn',
    analyseOneOfThese: 'Phân tích một trong các ván này',
    challengeExpired: 'Lời thách đấu đã hết hạn.',
    busyPlaying: 'Bạn đang chơi: chấp nhận sẽ khiến bạn rời ván này.',
    careerSuffix: 'sự nghiệp',
    nothingYet: 'Chưa có gì. Bài học đầu tiên cho {n}.',
    whereTheyComeFrom: 'Điểm đến từ đâu',
    undetailed: 'không có chi tiết',
    footer:
      'Le Coup Parfait: phần mềm tự do theo giấy phép AGPL-3.0. Không quảng cáo, không theo dõi, không bán dữ liệu.',
    wholeSection: 'cả mục, cỡ lớn',
  },

  quests: {
    column: 'Leo tám ô',
    left: 'Hôm nay bạn còn {n} nhiệm vụ.',
    leftOne: 'Hôm nay bạn còn {n} nhiệm vụ.',
    doneToast: '+{xp} điểm',
    doneToastStreak: '+{xp} điểm · chuỗi: {jours}',
    daily: 'Giải thử thách hằng ngày',
    dailyAction: 'Tìm nước đi',
    play: 'Chơi một ván',
    win: 'Thắng một ván',
    threePuzzles: 'Giải 3 câu đố liên tiếp',
    threePuzzlesDetail: 'giải ba câu trong ngày',
    solvePuzzles: 'Giải câu đố',
  },

  last: {
    inProgress: '{n} ván đang chơi',
    hide: 'Thu gọn',
    lastMoveSecondsAgo: 'nước cuối cách đây {n} giây',
    lastMoveMinutesAgo: 'nước cuối cách đây {n} phút',
    readMore: 'Đọc thêm',
    wholeSection: 'cả mục, cỡ lớn',
    installTitle: 'Cài đặt Le Coup Parfait',
    installIos:
      'Chạm nút chia sẻ, rồi “Thêm vào MH chính”. Cách này cũng bật được thông báo trên iPhone.',
    installBlurb: 'Một biểu tượng trên màn hình chính, toàn màn hình. Không cần cửa hàng ứng dụng.',
    notifyTitle: 'Nhận thông báo khi bạn bè mời',
    notifyBlurb: 'Lời mời hết hạn sau năm phút. Sẽ không gửi gì khác, và tắt chỉ bằng một cú nhấp.',
    later: 'Để sau',
    askWhatToSee: 'Tôi đáng lẽ phải thấy gì?',
    askWhatThreatens: 'Đối thủ đang đe dọa gì?',
    askThePlan: 'Kế hoạch từ đây là gì?',
    askWhatToWatch: 'Tôi cần đề phòng gì?',
    muteCoach: 'Tắt tiếng huấn luyện viên',
    unmuteCoach: 'Bật giọng huấn luyện viên',
    seatKept:
      'Chỗ của bạn được giữ khi đối thủ chưa chờ ở bàn cờ. Nếu đối thủ đang chờ, sau nửa thời gian ván cờ bị xử thua.',
    clickOn: 'Nhấp vào',
    train: 'luyện tập',
    board: 'Bàn cờ',
    pointsCount: '{n} điểm',
    careerWord: 'sự nghiệp',
    careerSuffix2: 'điểm sự nghiệp',
    deadLink: 'Liên kết này không dẫn đến đâu cả',
    deadLinkHint: 'Có thể bản phân tích không còn được chia sẻ, hoặc liên kết bị thiếu.',
    howRatingWorks: 'Cách tính điểm này',
    seeThePage: 'Xem trang',
    confirming: 'Đang xác nhận…',
    beforeYouPlay: 'Trước khi đi',
    tenSeconds: 'Mười giây, theo thứ tự này.',
    theirTurn: 'Đến lượt đối thủ: tranh thủ nhìn quanh bàn cờ.',
    whatEachLooksAt: 'Mỗi câu hỏi nhìn vào điều gì',
    whyThisMove: 'Vì sao nước này?',
    replayMove: 'Đi lại nước này',
    ratedShort: ' · tính điểm',
    nowYourFriend: '{pseudo} giờ đã là bạn của bạn.',
    friendRequests: '{n} lời mời kết bạn',
    youCanChallenge: 'Bạn có thể thách đấu họ.',
    oneFriendRequest: 'Một lời mời kết bạn',
    online: 'Trực tuyến',
    friendsVsComputer: 'Bạn bè của bạn đấu với máy',
    followGame: 'theo dõi ván →',
    gameInProgress: 'Ván đang diễn ra',
    liveGameContinues: 'Ván trực tiếp của bạn vẫn tiếp tục',
    gameGone:
      'Ván có thể đã xong hoặc đã quá hai mươi phút. Ở đây chỉ hiện các ván gần đây của bạn bè.',
    seeWhoPlays: 'Xem ai đang chơi',
    readOnly: '. Chỉ xem: bạn không thể đi thay người khác.',
  },

  mail: {
    verifySubject: 'Xác nhận địa chỉ của bạn, {pseudo}',
    hello: 'Chào {pseudo},',
    verifyCreated: 'Tài khoản của bạn đã được tạo: bạn có thể chơi và học ngay.',
    verifyOpenLink: 'Chỉ còn việc xác nhận địa chỉ bằng cách mở liên kết này:',
    verifyValidity:
      'Liên kết có hiệu lực trong hai mươi bốn giờ. Không xác nhận thì tài khoản vẫn dùng bình thường, nhưng địa chỉ sẽ không giúp bạn lấy lại mật khẩu nếu quên.',
    verifyNoTracking: 'Không bản tin, không theo dõi, không bán dữ liệu.',
    verifyNotYou: 'Nếu bạn không đăng ký, hãy bỏ qua thư này.',
    signature: 'Le Coup Parfait: phần mềm tự do theo giấy phép AGPL-3.0.',
    resetSubject: 'Đặt lại mật khẩu',
    resetAsked:
      'Có người yêu cầu đặt lại mật khẩu của tài khoản này. Nếu là bạn, hãy mở liên kết này để chọn mật khẩu mới:',
    resetValidity: 'Liên kết có hiệu lực trong một giờ và chỉ dùng được một lần.',
    resetNotYou:
      'Nếu bạn không yêu cầu gì, hãy bỏ qua thư này: chừng nào liên kết chưa được mở, mật khẩu vẫn giữ nguyên.',
  },

  api: {
    deleteAccountAdmin: 'Không thể xóa tài khoản quản trị từ đây.',
    deleteAccountWrongName: 'Tên người dùng không khớp.',
    deleteAccountWrongPassword: 'Sai mật khẩu.',
    unreadable: 'Không đọc được yêu cầu.',
    signInRequired: 'Cần đăng nhập.',
    notFound: 'Không tìm thấy.',
    unavailable: 'Không khả dụng.',
    actionFailed: 'Không thể thực hiện.',
    saveFailed: 'Không thể lưu.',
    accountNotFound: 'Không tìm thấy tài khoản.',
    passwordTooShort: 'Mật khẩu quá ngắn (ít nhất 8 ký tự).',
    gameNotFoundOrRated:
      'Không tìm thấy ván cờ, hoặc ván có tính điểm: ván tính điểm không thể xóa.',
    noMoveToAnalyse: 'Không có nước đi nào để phân tích.',
    gameTooLongAnalysis: 'Ván cờ quá dài (tối đa 300 nửa nước).',
    tooManyRequests: 'Quá nhiều yêu cầu. Thử lại sau vài phút.',
    tooManyResends: 'Gửi lại quá nhiều lần. Thử lại sau vài phút.',
    tooManyAttempts: 'Quá nhiều lần thử. Thử lại sau vài phút.',
    tooManyInvites: 'Đã gửi quá nhiều lời mời. Thử lại sau vài phút.',
    noAddressOnFile: 'Chưa có địa chỉ nào được lưu.',
    noMailYet: 'Máy chủ này chưa gửi được thư.',
    nameAndPasswordRequired: 'Cần có tên người dùng và mật khẩu.',
    accountsDown: 'Dịch vụ tài khoản không khả dụng. Bạn vẫn chơi được mà không cần tài khoản.',
    leaderboardDown: 'Bảng xếp hạng tạm thời không khả dụng.',
    gameNotFound: 'Không tìm thấy ván.',
    notYourTurn: 'Chưa đến lượt bạn.',
    illegalMove: 'Nước đi không hợp lệ.',
    gameFinished: 'Ván cờ này đã kết thúc.',
    gameCorrupt: 'Không còn đọc được ván cờ này: các nước đã lưu bị hỏng.',
    gameChanged: 'Ván cờ đã thay đổi trong lúc đó. Tải lại trước khi đi.',
    friendUnknownUser: 'Không ai ở đây có tên này.',
    friendSelf: 'Khó mà kết bạn với chính mình.',
    friendAlready: 'Hai bạn đã kết nối rồi.',
    analysisRefused: 'Máy chủ phân tích từ chối yêu cầu.',
    analysisTimeout: 'Phân tích đã hết thời gian.',
    analysisUnreachable:
      'Không kết nối được máy chủ phân tích. Phân tích sẽ tiếp tục trong trình duyệt, với độ sâu thấp hơn.',
    verifyLinkExpired: 'Liên kết đã hết hạn. Yêu cầu liên kết mới từ hồ sơ.',
    verifyLinkUnknown: 'Liên kết này không khớp với gì cả. Có thể nó đã được dùng.',
    providerRefused: 'Nhà cung cấp từ chối yêu cầu.',
    notInYourList: 'Người này không có trong danh bạ của bạn.',
    playerNotFound: 'Không tìm thấy người chơi.',
    dailyUnavailable: 'Thử thách trong ngày không khả dụng.',
    noPuzzle: 'Câu đố sẽ sớm trở lại. Hãy thử lại sau giây lát.',
    pickAName: 'Hãy chọn tên người dùng.',
    inviteMatchesNobody: 'Liên kết mời này không thuộc về ai.',
    gameNotSaved: 'Ván cờ chưa được lưu.',
    challengeGoneOrExpired: 'Lời thách đấu không tồn tại hoặc đã hết hạn.',
    challengeNotFound: 'Không tìm thấy lời thách đấu.',
    chapterNotFound: 'Không tìm thấy chương.',
    studyNotFound: 'Không tìm thấy nghiên cứu.',
    requestTooLarge: 'Yêu cầu quá lớn.',
    invalidName: 'Tên không hợp lệ: chỉ dùng chữ cái, chữ số, dấu gạch nối và gạch dưới.',
    directoryDown: 'Danh bạ không khả dụng.',
    gameServerDown: 'Không kết nối được máy chủ trò chơi.',
    pushFailed: 'Gửi không thành công. Kiểm tra thông báo trong cài đặt điện thoại.',
    notificationsUnconfigured: 'Máy chủ này chưa thiết lập thông báo.',
    deviceNotSubscribed: 'Thiết bị này chưa đăng ký.',
    gameTooLong: 'Ván cờ quá dài.',
    profilesDown: 'Dịch vụ hồ sơ không khả dụng.',
    puzzlesDown: 'Dịch vụ câu đố không khả dụng.',
    statsUnavailable: 'Thống kê không khả dụng.',
    tournamentNotFound: 'Không tìm thấy giải đấu.',
    tournamentGoneOrOver: 'Giải đấu không tồn tại hoặc đã kết thúc.',
    neuralVoiceUnavailable: 'Giọng nói nơ-ron không khả dụng.',
  },

  motifs: {
    hangingPiece: {
      name: 'Quân treo',
      definition: 'Quân bị tấn công mà không được bảo vệ đủ: đối thủ có thể bắt và hơn quân.',
    },
    fork: {
      name: 'Đòn đôi',
      definition:
        'Một quân tấn công hai mục tiêu trở lên cùng lúc. Mỗi lần chỉ cứu được một, nên mục tiêu kia bị bắt.',
    },
    pin: {
      name: 'Ghim',
      definition:
        'Một quân không thể đi mà không làm lộ quân giá trị hơn ở phía sau. Nếu phía sau là vua, luật không cho nó đi chút nào.',
    },
    skewer: {
      name: 'Xiên',
      definition:
        'Ngược với ghim: quân giá trị đứng trước. Nó phải chạy, và khi chạy nó bỏ lại quân phía sau.',
    },
    discoveredAttack: {
      name: 'Tấn công mở',
      definition:
        'Một quân đi mở đường cho quân khác, bất ngờ đánh vào mục tiêu. Hai đe dọa sinh ra từ một nước.',
    },
    doubleCheck: {
      name: 'Chiếu đôi',
      definition: 'Hai quân chiếu cùng lúc. Không cách chắn nào có tác dụng: vua buộc phải đi.',
    },
    removingTheDefender: {
      name: 'Loại bỏ quân phòng thủ',
      definition: 'Bắt hoặc đuổi quân đang bảo vệ mục tiêu, và mục tiêu rơi ở nước sau.',
    },
    overloadedPiece: {
      name: 'Quân quá tải',
      definition:
        'Một quân gánh một mình hai nhiệm vụ phòng thủ. Kéo nó khỏi bên này thì bên kia sụp.',
    },
    trappedPiece: {
      name: 'Quân bị bắt nhốt',
      definition: 'Quân bị tấn công và không còn ô an toàn: đã mất, dù chưa ai bắt.',
    },
    backRankMate: {
      name: 'Chiếu hết hàng cuối',
      definition:
        'Vua đã nhập thành bị chính tốt của mình nhốt ở hàng cuối. Xe hay hậu đến hàng đó là chiếu hết.',
    },
    smotheredMate: {
      name: 'Chiếu hết ngạt',
      definition:
        'Vua bị quân mình vây kín; khi đó chỉ mã chiếu hết được, vì chỉ mã nhảy qua chúng.',
    },
    mateIn1: {
      name: 'Chiếu hết trong một nước',
      definition: 'Chỉ một nước là xong ván.',
    },
    mateIn2: {
      name: 'Chiếu hết trong hai nước',
      definition: 'Chiếu hết cưỡng bức trong hai nước, dù đối thủ đáp thế nào.',
    },
    mateIn3: {
      name: 'Chiếu hết trong ba nước',
      definition: 'Chiếu hết cưỡng bức trong ba nước: không cách thủ nào ngăn được.',
    },
    mateThreat: {
      name: 'Đe dọa chiếu hết',
      definition: 'Nếu không làm gì, nước sau sẽ là chiếu hết.',
    },
    sacrifice: {
      name: 'Thí quân',
      definition:
        'Cố ý bỏ quân để đổi lấy thứ khác: một đợt tấn công, một đường mở, một vua bị lộ.',
    },
    promotion: {
      name: 'Phong cấp',
      definition: 'Tốt đến hàng cuối biến thành quân khác, hầu như luôn là hậu.',
    },
    underPromotion: {
      name: 'Phong cấp thấp',
      definition:
        'Phong thành quân khác hậu: thường là mã để chiếu quyết định, hoặc xe để tránh hết nước đi.',
    },
    enPassant: {
      name: 'Bắt tốt qua đường',
      definition:
        'Tốt tiến hai ô có thể bị tốt đối phương bắt như thể chỉ tiến một ô, và chỉ ngay nước kế tiếp.',
    },
    passedPawn: {
      name: 'Tốt thông',
      definition:
        'Tốt mà không tốt đối phương nào chặn được, cả trên cột của nó lẫn hai cột bên. Ở tàn cuộc nó quý như vàng.',
    },
    protectedPassedPawn: {
      name: 'Tốt thông được bảo vệ',
      definition: 'Tốt thông có tốt khác đỡ: đối thủ dùng vua chặn cũng vẫn thua.',
    },
    isolatedPawn: {
      name: 'Tốt cô lập',
      definition: 'Tốt không có bạn ở cột kề: không tốt nào bảo vệ được, nên phải nhờ quân khác.',
    },
    doubledPawns: {
      name: 'Tốt chồng',
      definition: 'Hai tốt trên cùng một cột: vướng nhau, tiến kém và thủ yếu hơn.',
    },
    backwardPawn: {
      name: 'Tốt lạc hậu',
      definition:
        'Tốt bị bỏ lại, tốt bên cạnh không đỡ được nữa, còn ô trước mặt thì đối thủ kiểm soát.',
    },
    outpost: {
      name: 'Tiền đồn',
      definition:
        'Ô phía trước được tốt bảo vệ, không tốt đối phương nào tấn công được. Mã đứng đó gần như bất khả xâm phạm.',
    },
    bishopPair: {
      name: 'Cặp tượng',
      definition:
        'Có đủ hai tượng khi đối thủ chỉ có một: chúng phủ mọi ô và rất đáng sợ ở thế mở.',
    },
    badBishop: {
      name: 'Tượng xấu',
      definition: 'Tượng bị chính tốt của mình nhốt, vì chúng đều đứng trên ô cùng màu.',
    },
    openFile: {
      name: 'Cột mở',
      definition: 'Cột không có tốt nào: xa lộ của xe, từ đó chúng vào trại đối phương.',
    },
    semiOpenFile: {
      name: 'Cột nửa mở',
      definition: 'Cột không có tốt của bạn nhưng có tốt đối phương: một mục tiêu để tấn công.',
    },
    seventhRank: {
      name: 'Xe ở hàng bảy',
      definition: 'Xe ở hàng 7 (hàng 2 với Đen) ăn tốt và nhốt vua. Hai xe ở đó thường tự thắng.',
    },
    exposedKing: {
      name: 'Vua bị lộ',
      definition:
        'Vua không có lá chắn tốt, quanh nó là các ô đối thủ kiểm soát: đợt tấn công đang đến.',
    },
    kingSafety: {
      name: 'An toàn của vua',
      definition: 'Vua đã nhập thành, có tốt che, xa mọi đường mở.',
    },
    development: {
      name: 'Phát triển chậm',
      definition: 'Các quân vẫn ở ô ban đầu. Mỗi nước khai cuộc nên đưa ra một quân mới.',
    },
    centreControl: {
      name: 'Kiểm soát trung tâm',
      definition: 'Bốn ô giữa: ai giữ chúng thì điều khiển ván cờ, vì từ đó quân tỏa ra mọi hướng.',
    },
    oppositeCastling: {
      name: 'Nhập thành ngược cánh',
      definition:
        'Hai vua nhập thành ở hai phía khác nhau: mỗi bên có thể ném tốt vào vua kia mà không làm lộ vua mình. Ván cờ trở nên rất gay gắt.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Tượng phát triển ở b2/g2 (hoặc b7/g7), sau một tốt đã tiến, quét đường chéo dài.',
    },
    opposition: {
      name: 'Đối vua',
      definition:
        'Trong tàn cuộc vua và tốt, hai vua đứng đối nhau cách một ô. Bên không phải đi được lợi đất, và điều đó thường quyết định cả ván.',
    },
    rookBehindPasser: {
      name: 'Xe sau tốt thông',
      definition:
        'Quy tắc Tarrasch: xe đứng sau tốt thông, của mình để đẩy, của đối thủ để giữ lại.',
    },
    wrongBishop: {
      name: 'Tượng sai màu',
      definition:
        'Với tốt cột a hoặc h và tượng không kiểm soát ô phong cấp, tàn cuộc hòa dù hơn một tốt.',
    },
    kingActivity: {
      name: 'Vua tích cực',
      definition:
        'Ở tàn cuộc, vua trở thành quân tấn công. Đưa vua vào trung tâm thường đáng giá hơn một tốt.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Buộc phải đi khi nước nào cũng làm thế cờ xấu đi. Bỏ lượt sẽ cứu được bạn, nhưng luật không cho.',
    },
    blockade: {
      name: 'Phong tỏa',
      definition:
        'Đặt một quân ngay trước tốt thông của đối phương để chặn nó. Mã là quân chặn tốt nhất.',
    },
    spaceAdvantage: {
      name: 'Lợi thế không gian',
      definition: 'Kiểm soát nhiều ô hơn đối thủ: quân họ vướng nhau, quân bạn xoay trở tự do.',
    },
    xRayAttack: {
      name: 'Tấn công tia X',
      definition:
        'Quân tầm xa tác động xuyên qua quân khác: đe dọa đã có sẵn, trước cả khi đường mở ra.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Xuất sắc',
      description: 'Thí quân đúng: bạn cho quân và thế cờ trả lại gấp bội.',
    },
    great: {
      label: 'Nước rất mạnh',
      description: 'Nước duy nhất giữ được: các nước khác đều mất một phần ưu thế.',
    },
    best: {
      label: 'Nước hay nhất',
      description: 'Lựa chọn đầu tiên của máy.',
    },
    excellent: {
      label: 'Tuyệt vời',
      description: 'Hay ngang nước tốt nhất, chênh lệch không đáng kể.',
    },
    good: {
      label: 'Nước tốt',
      description: 'Nước đi lành mạnh, gần như không mất gì.',
    },
    book: {
      label: 'Nước lý thuyết',
      description: 'Nước trong lý thuyết khai cuộc, được chơi từ rất lâu.',
    },
    forced: {
      label: 'Nước bắt buộc',
      description: 'Nước hợp lệ duy nhất: không có lựa chọn nào khác.',
    },
    inaccuracy: {
      label: 'Thiếu chính xác',
      description: 'Chơi được nhưng kém hơn: mất một phần ưu thế.',
    },
    mistake: {
      label: 'Sai lầm',
      description: 'Lỗi rõ ràng: đánh giá thay đổi thấy được.',
    },
    blunder: {
      label: 'Sai lầm nghiêm trọng',
      description: 'Mất quân hoặc hỏng thế cờ chỉ trong một nước.',
    },
    miss: {
      label: 'Bỏ lỡ chiến thắng',
      description: 'Cơ hội bị bỏ lỡ: chiến thắng hoặc chiếu hết đã trong tầm tay.',
    },
  },

  bots: {
    novice: {
      devise: 'Cái này bắt được không?',
      contre:
        'Để lại quân mà bạn bắt lại được ở nước sau: gần như lần nào cậu ta cũng cắn câu. Và hãy phát triển quân trong lúc cậu ta gom, đó chính là điều cậu ta quên.',
      lore1:
        'Tác phẩm đầu tiên của loạt tượng, và là tác phẩm duy nhất chưa từng sửa lại. Gỗ đoạn còn vết đục, tai quá to so với cổ, cả khối chúi về trước. Người tạc không sửa gì: chính sự mất cân đối đó tạo ra vẻ háo hức muốn tiến lên.',
      lore2:
        'Trên bàn cờ, đó là người thấy quân bắt được là bắt. Không phải tham, mà là tin. Cậu ta chưa học được rằng một quân có thể được đặt ở đó có chủ ý. Đây là đối thủ của những ván đầu tiên, và sẽ học cùng lúc với bạn.',
      name: 'Pip',
      blurb: 'Học cùng bạn. Thích bắt quân, kể cả khi không nên.',
    },
    prudent: {
      devise: 'Mời bạn trước.',
      contre:
        'Đừng cho anh ta những cuộc đổi quân anh ta chờ: giữ quân, chiếm không gian, mở mặt trận thứ hai. Sự vững chắc chỉ còn khi chỉ có một chỗ phải thủ.',
      lore1:
        'Tạc từ khối đá hoa cương xám xanh đã qua mùa đông ngoài trời; rêu trong các hốc không bị gỡ đi. Những tấm sắt tán vào cổ chưa bao giờ cần đến, vì chưa gì tới được đó.',
      lore2:
        'Anh ta nhập thành sớm, đổi quân mỗi khi được mời, và từ chối mọi thứ trông có vẻ liều. Bạn không thua Thành Lũy vì một đòn phối hợp, mà vì kiệt sức, sau bốn mươi nước tìm một khe hở không hề có.',
      name: 'Thành Lũy',
      blurb: 'Vững và kiên nhẫn. Nhập thành sớm, sẵn lòng đổi quân, không mạo hiểm.',
    },
    fonceur: {
      devise: 'Rồi tính sau.',
      contre:
        'Đừng lùi trước hàng tốt đang tiến: tốt đã đẩy sẽ không quay về thủ. Đổi bớt quân tấn công, giữ trung tâm, và đợt xung phong thành một hàng điểm yếu.',
      lore1:
        'Đúc quá nóng, làm nguội quá nhanh. Đồng nứt khi đông lại và ánh sáng vẫn lọt qua các khe. Người đúc giữ lại bản hỏng: không bản nào sau đó có được chuyển động ấy, tai cụp về sau, mũi phồng lên, đã lao đi rồi.',
      lore2:
        'Anh ta đẩy tốt về phía vua bạn mà không hỏi mình để lại gì phía sau. Thường là được, vì đợt tấn công nhanh hiếm khi gặp hàng thủ sẵn sàng. Khi không được, anh ta chẳng còn thế cờ nào.',
      name: 'Lửa',
      blurb: 'Tấn công trước, nghĩ sau. Đẩy tốt về phía vua bạn mà không ngoái lại.',
    },
    tacticien: {
      devise: 'Bạn thấy mình vừa bỏ lại gì chưa?',
      contre:
        'Chỉ cần một kỷ luật: sau mỗi nước của anh ta, xem quân nào đang treo và quân nào nhắm vào đâu. Anh ta không tạo ra vết nứt, anh ta nhặt chúng.',
      lore1:
        'Pha lê mờ cắt thành các mặt sắc nét. Một vết nứt duy nhất chạy suốt cổ: nó sinh ra trong khuôn, không hề dự tính, và là thứ đầu tiên người ta nhìn vào.',
      lore2:
        'Anh ta không tìm cách đặt quân tốt hơn, anh ta chờ. Một quân không được bảo vệ, hai quân trên cùng đường chéo, một vua đi thừa một lần: anh ta tìm ra, và tìm ra trước bạn. Trước một thế cờ lành mạnh anh ta chẳng có gì để nói; anh ta sống nhờ sự lộn xộn.',
      name: 'Tia Chớp',
      blurb: 'Thấy đòn phối hợp ở khắp nơi. Để quân treo là bạn sẽ hối tiếc.',
    },
    positionnel: {
      devise: 'Không vội.',
      contre:
        'Đừng để anh ta yên ổn sắp xếp. Chiếm không gian sớm, tạo mất cân bằng khi anh ta chưa phát triển xong: anh ta chơi kém ở những thế không thể sắp cho gọn.',
      lore1:
        'Đồng thau lên nước và gỗ hồng sẫm, dựng thẳng theo dây dọi. Một hoa gió khắc bên cổ; nó chỉ về hướng mà không gì trong bức tượng đi theo. Đó là dụng cụ, không phải lữ khách.',
      lore2:
        'Anh ta sẽ không tấn công bạn. Anh ta cải thiện một quân, rồi quân nữa, rồi chiếm một ô mà bạn không hiểu để làm gì. Ba mươi nước sau, bạn tìm một nước để đi và không còn nước nào.',
      name: 'La Bàn',
      blurb: 'Chơi chậm, cải thiện từng quân một, và bóp nghẹt bạn lúc nào không hay.',
    },
    gambiteur: {
      devise: 'Cứ lấy đi.',
      contre:
        'Bạn có thể nhận, với một điều kiện: trả lại quân ngay khi nó bắt đầu làm bạn mất nhịp. Một tốt hơn chẳng là gì trước ba quân đã phát triển và một cột mở vào vua bạn.',
      lore1:
        'Nhựa hun khói đổ hai lần: đường viền thành đôi, màu lệch đi một chút, gáy tan vào không khí. Chưa ai nói được chính xác vật thể dừng ở đâu, kể cả công cụ tách nền tự động.',
      lore2:
        'Anh ta mời một tốt ở khai cuộc, đôi khi cả một quân. Không phải hào phóng: thứ anh ta mua là đường mở và hai nhịp, và anh ta biết dùng chúng. Từ chối thường là lựa chọn đúng. Hiếm ai chọn thế.',
      name: 'Ảo Ảnh',
      blurb: 'Mời quân ở khai cuộc để mở đường. Nhận thì tự chịu rủi ro.',
    },
    machine: {
      devise: 'Không có gì để thêm.',
      contre:
        'Không có thói quen nào để khai thác, và đó chính là chủ ý: hạ cấp độ nếu muốn thắng, giữ mức cao nhất nếu muốn biết mình ở đâu. Thua Nhà Tiên Tri không nói gì về bạn.',
      lore1:
        'Đá vỏ chai đánh bóng, không vân, không vết dụng cụ. Bức duy nhất trong loạt nhìn thẳng về trước, và duy nhất đối xứng tuyệt đối: không góc nào đẹp hơn góc nào.',
      lore2:
        'Không thiên lệch, không sở thích, không ngày tồi. Nó đi nước hay nhất mà máy tìm được, không hơn không kém, với bạn cũng như với bất cứ ai. Sáu đối thủ kia được kìm lại để giống bạn một chút. Đối thủ này thì không.',
      name: 'Nhà Tiên Tri',
      blurb: 'Không phong cách, không khoan nhượng. Luôn là nước hay nhất. Chúc may mắn.',
    },
  },

  niveaux: {
    debutant: 'Mới chơi',
    apprenti: 'Học việc',
    club: 'Câu lạc bộ',
    confirme: 'Nâng cao',
    fort: 'Mạnh',
    expert: 'Chuyên gia',
  },

  rangs: {
    poulain: 'Ngựa non',
    cavale: 'Tuấn mã',
    eclaireur: 'Trinh sát',
    francTireur: 'Xạ thủ',
    stratege: 'Chiến lược gia',
    maitre: 'Bậc thầy Tuấn mã',
  },

  axes: {
    capture: {
      attire: 'ăn quân',
      repousse: 'bỏ qua nước ăn quân',
    },
    check: {
      attire: 'chiếu',
      repousse: 'tránh các nước chiếu',
    },
    pawnPush: {
      attire: 'đẩy tốt',
      repousse: 'giữ tốt tại chỗ',
    },
    development: {
      attire: 'triển khai quân',
      repousse: 'lơ là việc triển khai',
    },
    sacrifice: {
      attire: 'thí quân',
      repousse: 'từ chối mọi nước thí',
    },
    quiet: {
      attire: 'đi những nước êm',
      repousse: 'không bao giờ chơi êm',
    },
  },

  glossaire: {
    cadence: {
      name: 'Thời gian thi đấu',
      definition:
        'Thời gian mỗi người chơi có. Nó được viết bằng hai số: **“3 | 2” nghĩa là 3 phút ban đầu, cộng thêm 2 giây vào đồng hồ cho mỗi nước đã đi**. Một số duy nhất, “5 phút”, nghĩa là không được cộng gì: hết giờ là thua, dù đang hơn cả một hậu. Thời gian cũng quyết định thể loại ván cờ, và mỗi thể loại có hệ số riêng: bullet dưới 3 phút, blitz đến 10, rapid đến 60, trên nữa là cổ điển. Chơi chậm giúp bạn tiến bộ nhanh hơn nhiều.',
    },
    increment: {
      name: 'Giây cộng thêm',
      definition:
        'Số giây được trả lại sau mỗi nước, con số thứ hai của thời gian thi đấu. Mục đích rất rõ: không thua giờ ở thế đang thắng chỉ vì thiếu vài giây để đi những nước hiển nhiên cuối cùng. Với 2 giây cộng thêm, một ván ba mươi nước trả lại cho bạn một phút.',
    },
    roque: {
      name: 'Nhập thành',
      definition:
        'Nước duy nhất di chuyển hai quân cùng lúc: vua đi hai ô về phía xe, và xe nhảy qua vua. Cả hai chưa từng di chuyển, các ô ở giữa phải trống, vua không đang bị chiếu và không đi qua ô bị tấn công. Nhập thành ngắn ở cánh vua, nhập thành dài ở cánh hậu.',
    },
    'prise-en-passant': {
      name: 'Bắt tốt qua đường',
      definition:
        'Khi một tốt tiến hai ô và đứng cạnh tốt đối phương, tốt đó có thể bắt nó như thể nó chỉ tiến một ô. Phải bắt **ngay lập tức**, ở nước kế tiếp, nếu không quyền này mất. Đây là luật người mới hay quên nhất.',
    },
    promotion: {
      name: 'Phong cấp',
      definition:
        'Tốt đến hàng cuối bắt buộc biến thành hậu, xe, tượng hoặc mã, tùy bạn chọn, không phụ thuộc vào các quân đã bị bắt. Hầu như ai cũng chọn hậu; mã là lựa chọn khác duy nhất đôi khi có ích, vì chỉ nó đi được những nước hậu không đi được.',
    },
    'echec-et-mat': {
      name: 'Chiếu hết',
      definition:
        'Vua bị tấn công và không nước hợp lệ nào cứu được: không chạy, không bắt quân tấn công, không chắn được. Ván cờ dừng ngay. Đó là mục đích duy nhất của trò chơi, mọi thứ khác chỉ là phương tiện.',
    },
    pat: {
      name: 'Hết nước đi',
      definition:
        'Bên đến lượt **không còn nước hợp lệ nào**, nhưng vua không bị chiếu. Ván cờ hòa, dù chênh lệch quân thế nào. Đây là nỗi thất vọng quen thuộc của người mới đang hơn một hậu: hết nước đi là phao cứu sinh của bên đang thua.',
    },
    'nulle-par-repetition': {
      name: 'Hòa do lặp lại',
      definition:
        'Cùng một thế cờ, cùng bên đến lượt và cùng quyền nhập thành, xuất hiện ba lần: ván cờ hòa. Thường xảy ra do chiếu vĩnh viễn, khi một bên chiếu mãi vì nếu không sẽ thua.',
    },
    'regle-des-cinquante': {
      name: 'Luật năm mươi nước',
      definition:
        'Mỗi bên đi năm mươi nước mà không bắt quân, không đi tốt: ván cờ hòa. Luật này ngăn một tàn cuộc không ai biết cách thắng kéo dài mãi.',
    },
    'valeur-des-pieces': {
      name: 'Giá trị các quân',
      definition:
        'Thước đo chung: tốt 1, mã và tượng 3, xe 5, hậu 9. Vua không có giá trị vì không thể đổi. Những con số này là ước lượng hữu ích, không phải chân lý: một mã đứng tốt thường đáng giá hơn một xe bị nhốt.',
    },
    'paire-de-fous': {
      name: 'Cặp tượng',
      definition:
        'Có đủ hai tượng khi đối thủ chỉ có một. Mỗi tượng chỉ thấy ô một màu; cả hai cùng nhau phủ khắp bàn cờ. Lợi thế được tính khoảng nửa tốt, nhiều hơn ở thế mở.',
    },
    'mauvais-fou': {
      name: 'Tượng xấu',
      definition:
        'Tượng mà tốt của mình đứng trên các ô cùng màu với nó. Nó không bảo vệ được chúng cũng không vượt qua được: một quân mua giá ba điểm nay chỉ đáng một. Ở tàn cuộc, tượng sai màu khiến những thế hơn một tốt thành hòa.',
    },
    qualite: {
      name: 'Chênh lệch xe',
      definition:
        'Khoảng cách giữa xe và một quân nhẹ, chừng hai tốt. “Hơn chất” là được một xe đổi lấy tượng hoặc mã. “Thí chất” là làm điều đó có chủ ý, để đổi lấy thế cờ tốt hơn.',
    },
    'pion-passe': {
      name: 'Tốt thông',
      definition:
        'Tốt mà không tốt đối phương nào còn chặn được: không ở cột của nó, cũng không ở hai cột bên. Nó dọa phong hậu, buộc đối thủ phải canh chừng. Ở tàn cuộc, thường chỉ mình nó quyết định.',
    },
    'pions-doubles': {
      name: 'Tốt chồng',
      definition:
        'Hai tốt cùng bên trên cùng một cột, hậu quả của một lần bắt quân. Chúng không bảo vệ được nhau và tiến kém. Khuyết điểm có thật nhưng hiếm khi quyết định: cột mở đi kèm thường bù lại.',
    },
    'pion-isole': {
      name: 'Tốt cô lập',
      definition:
        'Tốt không có bạn ở cột kề: không tốt nào còn bảo vệ được nó. Ở tàn cuộc là điểm yếu, nhưng không gian và các ô nó mang lại ở trung cuộc biến nó thành vũ khí cho người biết tấn công.',
    },
    ouverture: {
      name: 'Khai cuộc',
      definition:
        'Mười đến mười lăm nước đầu, khi bạn áp dụng ba nguyên tắc hơn là tính toán: chiếm trung tâm, đưa quân ra, đặt vua vào chỗ an toàn. Khai cuộc có tên vì đã được nghiên cứu hàng thế kỷ.',
    },
    developpement: {
      name: 'Phát triển quân',
      definition:
        'Đưa quân từ ô ban đầu đến ô mà chúng làm được việc. Quân ở lại phía sau không được tính, dù vẫn trên bàn cờ. Mất thời gian ở khai cuộc là chơi ba quân chống năm quân.',
    },
    'milieu-de-partie': {
      name: 'Trung cuộc',
      definition:
        'Giai đoạn lý thuyết dừng lại và bạn phải tự tìm kế hoạch. Hầu hết đòn chiến thuật diễn ra ở đây, và đây là nơi người mới được lợi nhất từ việc luyện câu đố.',
    },
    finale: {
      name: 'Tàn cuộc',
      definition:
        'Còn ít quân, vua thôi là mục tiêu và trở thành quân mạnh đi về trung tâm. Các quy tắc của trung cuộc đảo ngược: độ chính xác thay cho thế chủ động.',
    },
    transposition: {
      name: 'Chuyển vị',
      definition:
        'Đến một thế cờ quen thuộc bằng thứ tự nước đi khác thường lệ. Vì vậy khai cuộc được nhận ra qua thế cờ đạt được, không bao giờ qua trình tự nước đi.',
    },
    evaluation: {
      name: 'Đánh giá',
      definition:
        'Điểm máy cho, tính bằng tốt: +1.0 nghĩa là “Trắng hơn tương đương một tốt”. Dương là lợi cho Trắng, âm là lợi cho Đen. “M3” báo chiếu hết trong ba nước. Dưới nửa tốt, chênh lệch chẳng có ý nghĩa gì.',
    },
    centipion: {
      name: 'Centipawn',
      definition:
        'Một phần trăm của tốt, đơn vị bên trong của máy. “Mất trung bình 40 centipawn” nghĩa là mỗi nước trung bình tốn bốn phần mười tốt so với nước hay nhất.',
    },
    precision: {
      name: 'Độ chính xác',
      definition:
        'Tỷ lệ phần trăm tóm tắt ván cờ: các nước đã đi gần với nước hay nhất đến mức nào. Nó tính theo cơ hội thắng, không theo điểm đánh giá thô: mất một tốt ở thế đang thắng không giống mất ở thế cân bằng.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Thước đo trình độ người chơi. Thắng người mạnh hơn được nhiều điểm, thua người yếu hơn mất cũng nhiều như vậy. Người mới khoảng 400 đến 800, kỳ thủ câu lạc bộ khoảng 1600, đại kiện tướng trên 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Phiên bản tinh tế hơn của Elo, theo dõi cả **độ bất định** về trình độ của bạn. Sau thời gian vắng dài, hệ số thay đổi nhanh hơn: hệ thống biết rằng nó hiểu bạn kém hơn. Đây là hệ thống dùng ở đây.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Tình huống buộc phải đi trong khi nước nào cũng làm thế cờ tệ hơn: bỏ lượt sẽ mất ít hơn, nhưng luật cấm. Thường gặp ở tàn cuộc, và nhiều khi chính nó là cơ chế để thắng.',
    },
    initiative: {
      name: 'Thế chủ động',
      definition:
        'Dẫn dắt ván cờ: buộc đối thủ đáp lại đe dọa của bạn thay vì phát triển đe dọa của họ. Nó không đếm được bằng quân, nhưng thường biến thành quân.',
    },
    tempo: {
      name: 'Nhịp',
      definition:
        'Một nước đi, xem như đơn vị thời gian. “Được nhịp” là tiến lên trong khi buộc đối thủ đi một nước không giúp họ tiến, chẳng hạn vừa tấn công một quân vừa phát triển quân mình.',
    },
  },

  paliers: {
    regles: {
      nom: 'Chơi trọn một ván cờ',
      promesse:
        'Bạn đã biết cách đi quân. Thứ khiến bạn thua chưa phải là chiến lược, mà là một luật bị quên hoặc một ván thắng mà bạn không biết kết thúc.',
      leviers: {
        'les-trois-regles': {
          titre: 'Ba luật mà ai cũng quên',
          pourquoi:
            'Nhập thành, bắt tốt qua đường và phong cấp quyết định ở trình độ này nhiều ván hơn mọi thứ khác cộng lại. Tưởng bắt tốt qua đường là sai luật thì mất một tốt và tin rằng đối thủ gian lận.',
        },
        'mater-avec-roi': {
          titre: 'Chiếu hết bằng vua và xe',
          pourquoi:
            'Tàn cuộc hay gặp nhất mà lại không biết cách thắng. Hòa vì luật năm mươi nước khi đang hơn nhiều: có xảy ra, và mười phút là tránh được.',
        },
        'mater-avec-la': {
          titre: 'Chiếu hết bằng hậu mà không bí nước',
          pourquoi:
            'Hòa do hết nước đi là nỗi thất vọng kinh điển khi hơn một hậu. Có một cách để tránh, lúc nào cũng vậy.',
        },
        'combien-vaut-chaque': {
          titre: 'Giá trị từng quân',
          pourquoi:
            'Đổi xe lấy mã “vì đó là đổi quân” là mất hai tốt. Thang điểm không đoán được, chỉ cần học một lần.',
        },
        'reconnaitre-un-mat': {
          titre: 'Nhận ra chiếu hết trong một nước',
          pourquoi:
            'Trước khi tìm kế hoạch, phải thấy nước chiếu hết khi nó ở đó. Đây cũng là thứ luyện nhanh nhất: năm mươi thế cờ, rồi mắt tự thấy.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Không còn biếu quân',
      promesse:
        'Bạn biết kết thúc ván cờ và chiếu hết. Điều làm mất nhiều điểm nhất bây giờ rất đơn giản: một quân để ở ô bị tấn công, và ván cờ đảo chiều.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Thấy quân đang treo',
          pourquoi:
            'Ở bậc này, phần lớn ván cờ do một quân không được bảo vệ quyết định, không phải đòn phối hợp. Đó là phản xạ duy nhất đáng giá hàng trăm điểm.',
        },
        'la-fourchette-de': {
          titre: 'Đòn bắt đôi của mã',
          pourquoi:
            'Nước đi của mã là thứ người mới khó thấy nhất, và nó cũng trừng phạt nặng nhất. Ở đây cứ ba ván thì một ván do bắt đôi quyết định.',
        },
        'les-quatre-mats': {
          titre: 'Bốn kiểu chiếu hết hay mắc',
          pourquoi:
            'Scholar, Fool, Légal, Shilling: bạn sẽ gặp đủ trong mười ván đầu mà không hiểu chuyện gì xảy ra. Biết rồi thì chống được mà không cần nghĩ.',
        },
        'le-mat-du': {
          titre: 'Chiếu hết hàng cuối',
          pourquoi:
            'Ba tốt trước vua đã nhập thành và một xe xuống hàng cuối. Kiểu chiếu hết phổ biến nhất ở mọi trình độ.',
        },
        'les-trois-principes': {
          titre: 'Ba nguyên tắc khai cuộc',
          pourquoi:
            'Không cần lý thuyết: một tốt ở trung tâm, đưa quân ra, vua an toàn. Ba ý là đủ để không còn thua ngay ở nước thứ mười.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Thấy điều đối thủ đang chuẩn bị',
      promesse:
        'Bạn không còn cho không quân nữa. Điều kìm bạn lại là nhìn nước của mình mà không nhìn nước của đối thủ: đắt nhất là đòn bạn không thấy trước.',
      leviers: {
        'le-clouage': {
          titre: 'Ghim quân',
          pourquoi:
            'Quân đứng trước vua không đi được nữa, và ai cũng tấn công được nó. Quanh mức 1000 điểm, đây là mô típ hay dính nhất mà không biết tên.',
        },
        'l-attaque-a': {
          titre: 'Tấn công mở',
          pourquoi:
            'Một nước mở đường cho quân khác: hai mối đe dọa cùng lúc. Không chống được nếu chưa từng thấy.',
        },
        'le-memo-avant': {
          titre: 'Danh sách kiểm tra trước mỗi nước',
          pourquoi:
            'Bốn câu hỏi, mười giây: điều gì vừa đổi, đối thủ đang tấn công gì, mình để treo gì, nước của mình có vững không. Đó là khác biệt đo được giữa 1000 và 1300.',
        },
        'le-mat-en': {
          titre: 'Chiếu hết trong hai nước',
          pourquoi:
            'Tính trước hai nước bắt buộc. Bài tập này dạy cách tính, và có ích cả khi không có chiếu hết.',
        },
        'les-quatre-erreurs': {
          titre: 'Bốn lỗi khai cuộc kinh điển',
          pourquoi:
            'Ra hậu quá sớm, đi một quân hai lần, đẩy tốt biên, quên nhập thành. Mỗi thói quen làm mất một nhịp mỗi ván.',
        },
      },
    },
    'un-plan': {
      nom: 'Chơi có kế hoạch',
      promesse:
        'Bạn thấy đòn chiến thuật của cả hai bên. Vấn đề ở chỗ khác: khi không có gì để ăn, bạn không biết làm gì và chờ đối thủ sai.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Cột mở',
          pourquoi:
            'Câu hỏi đầu tiên của trung cuộc yên tĩnh: xe đi đâu? Câu trả lời gần như luôn giống nhau và đọc được từ cấu trúc tốt.',
        },
        'l-avant-poste': {
          titre: 'Tiền đồn',
          pourquoi:
            'Một mã ở ô không tốt nào tấn công được đáng giá hơn một xe đứng sai chỗ. Ý tưởng thế trận đầu tiên thật sự thay đổi ván cờ.',
        },
        'les-enjeux-de': {
          titre: 'Khai cuộc của bạn muốn gì',
          pourquoi:
            'Mười nước lý thuyết chẳng ích gì nếu đến nước mười một không biết mình tìm gì. Kế hoạch gói trong ba câu cho mỗi khai cuộc.',
        },
        'eliminer-le-defenseur': {
          titre: 'Loại bỏ quân bảo vệ',
          pourquoi: 'Chiến thuật phục vụ kế hoạch: bỏ quân đang giữ tất cả, và thế cờ tự sụp đổ.',
        },
        'la-securite-du': {
          titre: 'An toàn của cả hai vua',
          pourquoi:
            'Biết khi nào tấn công vua đối phương và khi nào vua mình gặp nguy. Tấn công quá sớm đắt hơn tấn công bị bỏ lỡ.',
        },
      },
    },
    technique: {
      nom: 'Chuyển hóa và cầm cự',
      promesse:
        'Bạn chơi có kế hoạch và không còn bị bất ngờ. Điều còn thiếu là kỹ thuật: thế thắng kết thúc hòa và tàn cuộc chơi theo cảm tính.',
      leviers: {
        'l-opposition': {
          titre: 'Đối vua',
          pourquoi:
            'Thiếu ý này thì không tàn cuộc tốt nào thắng hay giữ được. Học trong một bài, dùng cả đời.',
        },
        'la-regle-du': {
          titre: 'Quy tắc hình vuông',
          pourquoi:
            'Liếc một cái là biết vua có đuổi kịp tốt không. Nó thay cho việc tính sáu nước và không bao giờ sai.',
        },
        'les-finales-objectif': {
          titre: 'Tàn cuộc có mục tiêu rõ ràng',
          pourquoi:
            '3568 thế cờ được sắp xếp, có mục tiêu cho sẵn (thắng hoặc giữ hòa) và máy tính phòng thủ tốt nhất có thể. Bài luyện có lợi nhất ở bậc này.',
        },
        'le-sacrifice-qui': {
          titre: 'Đòn thí quân tính được',
          pourquoi:
            'Quanh mức 1600, số lần bỏ lỡ thí quân ít hơn số lần thí sai. Bài tập dạy kiểm tra trước khi cho.',
        },
        'le-roi-devient': {
          titre: 'Vua trở thành quân chiến đấu',
          pourquoi:
            'Ở tàn cuộc, vua tấn công. Ai mắc lại ở đây thường giấu vua theo thói quen và mất nhịp ở từng nước.',
        },
      },
    },
    prophylaxie: {
      nom: 'Phòng ngừa trước khi tiến',
      promesse:
        'Bạn có kỹ thuật và kế hoạch. Khoảng cách tới 2200 là chơi chống lại ý tưởng của đối thủ, không chỉ vì ý tưởng của mình, và không bao giờ thua một ván đã thắng nữa.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Đòn xiên và tia X',
          pourquoi:
            'Những mô típ vẫn đắt giá ở trình độ cao, vì chúng tác động xuyên qua quân và khó kiểm tra khi thiếu thời gian.',
        },
        'le-zugzwang': {
          titre: 'Zugzwang',
          pourquoi:
            'Con đường thắng duy nhất trong nhiều tàn cuộc: đối thủ buộc phải đi và nước nào cũng làm mọi thứ tệ hơn. Nó được chuẩn bị, không phải tình cờ gặp.',
        },
        'relire-ses-propres': {
          titre: 'Đọc lại ván cờ của mình',
          pourquoi:
            'Đến đây bài học chung ít tác dụng: điều còn phải sửa là của riêng bạn và chỉ đọc được ở một nơi, trong các ván của bạn.',
        },
        'les-positions-ou': {
          titre: 'Những thế cờ mà mọi quân đều được bảo vệ',
          pourquoi:
            'Thí quân thế trận và tấn công dài hạn: thứ còn lại khi không có chiến thuật. Điểm trên 1900 nằm ở đó.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Không để quân nào treo',
      consigne:
        'Trước mỗi nước, hãy điểm lại các quân của bạn: quân nào bị tấn công, và bởi quân gì? Chưa có câu trả lời thì chưa đi.',
      aRegarder:
        'Mỗi khi lời bình nhắc đến một quân treo, của bạn hay của đối thủ, chủ đề đang xuất hiện.',
    },
    fourchettes: {
      nom: 'Đòn đôi',
      consigne:
        'Tìm những ô mà mã chạm được hai quân cùng lúc, của bạn hay của đối thủ. Hậu và tốt cũng tạo đòn đôi.',
      aRegarder: 'Để ý các cặp quân trên những ô cùng màu, cách nhau một bước mã.',
    },
    clouages: {
      nom: 'Ghim và xiên',
      consigne:
        'Đặt các quân nặng của bạn thẳng hàng với quân đối thủ, và tránh xếp quân mình trước vua hay hậu của mình.',
      aRegarder: 'Các đường chéo và cột nơi vua và hậu đối thủ đứng: đòn ghim sinh ra ở đó.',
    },
    couloir: {
      nom: 'Hàng cuối',
      consigne:
        'Canh cả hai hàng cuối: của đối thủ để đột nhập, của bạn để không bị nhốt. Sớm mở một ô thoát cho vua.',
      aRegarder: 'Sau mỗi lần đổi quân nặng, hãy hỏi ai đang kiểm soát hàng tám.',
    },
    developpement: {
      nom: 'Đưa hết quân ra',
      consigne:
        'Một tốt vào trung tâm, rồi mỗi nước một quân mới cho đến khi tất cả đã ra và vua an toàn. Không quân nào đi hai lần.',
      aRegarder:
        'Đếm số quân đã phát triển ở nước mười. Tám là tuyệt vời; nếu là bốn, lần sau vẫn chủ đề này.',
    },
    colonnes: {
      nom: 'Cột mở',
      consigne:
        'Tìm cột không có tốt và đặt một xe vào đó. Rồi xe thứ hai phía sau, và tiến vào hàng bảy.',
      aRegarder: 'Cấu trúc tốt: cột mở đã hiện sẵn ở đó, không cần tính toán gì.',
    },
    'avant-poste': {
      nom: 'Tiền đồn',
      consigne:
        'Tìm một ô phía trước mà không tốt nào của đối thủ tấn công được, và đặt mã vào đó. Nó sẽ ở lại đến cuối.',
      aRegarder: 'Những ô trước tốt lạc hậu của đối thủ, và những ô mà cấu trúc của họ đã bỏ hẳn.',
    },
    'roi-expose': {
      nom: 'Tấn công vua',
      consigne:
        'Trước khi tấn công, đếm quân công và quân thủ. Ba chọi hai là đủ; hai chọi ba không bao giờ thành công.',
      aRegarder: 'Hàng tốt che vua: ngay khi một ô mở ra trước vua, chủ đề đã ở đó.',
    },
    'pion-passe': {
      nom: 'Tốt thông',
      consigne:
        'Tạo tốt thông ở bên bạn có đa số, đẩy nó lên và đặt xe phía sau. Chặn tốt thông của đối thủ bằng mã.',
      aRegarder: 'Ngay khi hai hậu rời bàn, đếm tốt ở mỗi cánh: bên đa số cho biết nên chơi ở đâu.',
    },
    'deux-faiblesses': {
      nom: 'Nguyên tắc hai điểm yếu',
      consigne:
        'Cố định điểm yếu thứ nhất, rồi mở mặt trận thứ hai ở đầu kia. Hàng thủ không thể giữ cả hai.',
      aRegarder:
        'Tốt cô lập, tốt chồng và tốt lạc hậu của cả hai bên: đó là những điểm yếu cần cố định.',
    },
  },

  positions: {
    roque: {
      legende:
        'Trắng nhập thành ngắn: vua đi từ e1 đến g1, xe ở h1 nhảy qua vua và đáp xuống f1. Một nước, hai quân.',
    },
    'prise-en-passant': {
      legende:
        'Tốt đen vừa tiến hai ô để lách qua tốt trắng. Tốt trắng vẫn bắt nó, đứng vào ô bị nhảy qua, như thể nó chỉ tiến một ô.',
    },
    promotion: {
      legende:
        'Tốt đến hàng cuối và biến đổi. Hầu như luôn thành hậu, nhưng được tự do chọn, và đôi khi chỉ mã mới thắng.',
    },
    'echec-et-mat': {
      legende:
        'Chiếu hết hàng cuối: vua đen bị chính tốt của mình nhốt, xe đến hàng thứ tám, không có đường chạy, không chắn được, không bắt được.',
    },
    pat: {
      legende:
        'Đến lượt Đen mà không còn nước hợp lệ nào, trong khi vua không bị chiếu. Ván cờ hòa: chính hậu trắng đã tự đánh mất chiến thắng.',
    },
    'pion-passe': {
      legende:
        'Không tốt đen nào còn chặn được: không ở phía trước, không ở cột bên. Đường đến phong cấp đã thông, và vì thế nó quý ở tàn cuộc.',
    },
    'pions-doubles': {
      legende:
        'Hai tốt trên cùng một cột: tốt sau không bao giờ bảo vệ được tốt trước, và chúng tiến nối đuôi nhau. Cái giá thường thấy khi bắt quân về phía trung tâm.',
    },
    'pion-isole': {
      legende:
        'Không có tốt bạn ở các cột bên: không ai còn bảo vệ được nó. Một quân sẽ phải làm việc đó, và quân bận thủ thì không làm được gì khác.',
    },
    'mauvais-fou': {
      legende:
        'Tượng đi trên ô sáng, còn tốt của chính nó chiếm các ô sáng phía trước. Nó nhìn ra qua song sắt của mình: nửa bàn cờ bị chính phe mình đóng lại.',
    },
    zugzwang: {
      legende:
        'Đen thua không phải vì thế cờ mà vì buộc phải đi: nước vua nào cũng để tốt trắng đi qua. Nếu được bỏ lượt thì đã thoát.',
    },
    'paire-de-fous': {
      legende:
        'Một tượng trên ô sáng, một tượng trên ô tối: giữa chúng không ô nào thoát. Đó là điều đáng giá hơn tượng và mã ở thế mở.',
    },
    fork: {
      legende:
        'Một quân, hai mục tiêu cùng lúc: mã chiếu vua và tấn công xe. Vua phải đáp lại, và xe rơi ở nước sau.',
    },
    pin: {
      legende:
        'Mã không đi được nữa: nó sẽ làm lộ vua mình. Nó đứng yên, không ai bảo vệ, và bạn có thể thong thả tấn công.',
    },
    skewer: {
      legende:
        'Ghim ngược lại: quân giá trị đứng trước, phải thoát khỏi chiếu, và quân nó che phía sau bị bắt.',
    },
    discoveredAttack: {
      legende:
        'Mã tránh sang, mở đường cho xe chiếu. Nó nhân đó tấn công hậu: phải đáp lại nước chiếu, và không ai cứu hậu.',
    },
    doubleCheck: {
      legende:
        'Hai quân chiếu cùng lúc. Không cách bắt hay chắn nào đáp được cả hai: vua phải đi, bằng mọi giá.',
    },
    smotheredMate: {
      legende:
        'Vua bị quân mình nhốt kín, và mã, quân duy nhất biết nhảy, đến chiếu hết trong góc. Không quân nào bắt được mã.',
    },
    backRankMate: {
      legende:
        'Ba tốt chưa từng đi, và vua không có cửa sổ: xe đến hàng đó là ván cờ dừng. Đây là kiểu chiếu hết phổ biến nhất giữa người mới.',
    },
    mateIn1: {
      legende:
        'Một nước là xong. Tìm chiếu hết trong một nước là bài tập dạy nhanh nhất cách thấy những ô mà vua đối phương không có.',
    },
    removingTheDefender: {
      legende:
        'Xe đen đang giữ hàng cuối: bạn đổi nó, mã bắt lại và rời khỏi ô quan trọng, rồi xe thứ hai vào. Bạn không nhắm vào mục tiêu, mà nhắm vào quân canh nó.',
    },
    hangingPiece: {
      legende:
        'Mã bị tượng tấn công và không ai bảo vệ: bị bắt không mất gì. Đây là mẫu đầu tiên cần tìm, ở mỗi nước, cho cả hai bên.',
    },
    xRayAttack: {
      legende:
        'Hai xe nhìn nhau dọc theo cột: quân nào xen vào giữa cũng bị tấn công từ hai phía, và đòn tấn công “xuyên qua” quân đó.',
    },
    underPromotion: {
      legende:
        'Phong thành mã thay vì hậu: ở đây chỉ mã mới chiếu được. Hiếm, nhưng chính vì những trường hợp này mà luật cho quyền chọn.',
    },
    opposition: {
      legende:
        'Hai vua đối mặt, cách một ô, và đến lượt Đen: Đen phải tránh ra, vua trắng sẽ tiến. Thế đối vua thuộc về bên không phải đi.',
    },
    fianchetto: {
      legende:
        'Tượng đứng trên đường chéo dài, sau tốt đã tiến một ô. Ở đó nó giữ đường dài nhất bàn cờ và che chở vua đã nhập thành bên cạnh.',
    },
    outpost: {
      legende:
        'Mã đứng trong trại đối phương, được tốt bảo vệ, và không tốt nào đuổi được. Ở đó nó đáng giá hơn nhiều so với một xe đứng tồi.',
    },
    openFile: {
      legende:
        'Không còn tốt nào trên cột: xe nhìn từ đầu này đến đầu kia. Đó là chỗ của xe, và thường là lối vào trại đối phương.',
    },
    seventhRank: {
      legende:
        'Xe đứng trên hàng tốt của đối phương: nó tấn công tất cả cùng lúc và nhốt vua ở hàng cuối. Xe ở hàng bảy thường đáng giá một tốt.',
    },
    protectedPassedPawn: {
      legende:
        'Tốt thông được tốt khác bảo vệ: vua đối phương không bắt được cũng không bỏ đi được. Đó là lợi thế quyết định nhất trong tàn cuộc tốt.',
    },
    rookBehindPasser: {
      legende:
        'Xe đẩy tốt từ phía sau: tốt càng tiến, tầm của xe càng rộng, còn xe đối phương mất dần. Quy tắc Tarrasch, và nó vẫn đúng.',
    },
    backwardPawn: {
      legende:
        'Tốt c3 bị các bạn bỏ lại phía sau và không thể tiến mà không mất: không tốt bạn nào còn bảo vệ được nó. Ô trước mặt nó là một tiền đồn dâng cho đối thủ.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Chiếu hết',
      texte:
        'Vua bị tấn công và không nước hợp lệ nào cứu được: không chạy, không bắt quân tấn công, không chắn được. Ván cờ dừng ngay.',
      terme: 'Chiếu hết',
    },
    stalemate: {
      titre: 'Hết nước đi',
      texte:
        'Bên đến lượt **không còn nước hợp lệ nào**, nhưng vua không bị chiếu: ván cờ hòa, dù chênh lệch quân thế nào. Trong thống kê, đây là dòng cần để ý: hết nước đi gần như luôn là một ván thắng bị tuột ở cuối, vì không chừa cho vua đối phương một ô.',
      terme: 'Hết nước đi',
    },
    resigned: {
      titre: 'Xin thua',
      texte:
        'Một người nhận mình thua và dừng ván trước khi bị chiếu hết. Đây là cách kết thúc phổ biến nhất giữa người có kinh nghiệm: khi thế cờ vô vọng, đi nốt hai mươi nước chẳng dạy ai điều gì. **Ngược lại, xin thua quá sớm là thói quen đắt giá**: nhiều thế “thua” vẫn cứu được trước đối thủ ngang trình độ.',
    },
    timeout: {
      titre: 'Hết giờ',
      texte:
        'Đồng hồ đã hết. Ván cờ thua dù hơn cả một hậu, trừ khi đối thủ không đủ quân để chiếu hết, khi đó là hòa. **Thua giờ nhiều trong cùng một cột nghĩa là thời gian quá ngắn so với cách chơi của bạn**, không phải bạn thiếu nhanh: không ai có thêm giờ nhờ đi nhanh hơn, mà nhờ bớt do dự.',
      terme: 'Thời gian thi đấu',
    },
    draw: {
      titre: 'Hòa',
      texte:
        'Không ai thắng: hai bên đồng ý, cùng một thế lặp lại ba lần, năm mươi nước không bắt quân và không đẩy tốt, hoặc không đủ quân để chiếu hết. Mỗi bên được nửa điểm.',
      terme: 'Hòa do lặp lại',
    },
    abandoned: {
      titre: 'Đối thủ đã rời đi',
      texte:
        'Một người rời ván khi chưa xong và thời gian chờ đã hết. Kết quả theo thế cờ và luật chơi: **nên không phải lúc nào cũng là thắng**, vì vậy dòng này đếm riêng số ván và số ván thắng.',
    },
    aborted: {
      titre: 'Đã hủy',
      texte:
        'Ván cờ dừng trước khi thực sự bắt đầu, quá ít nước để được tính. Nó không ảnh hưởng đến hệ số hay thành tích, chỉ nằm đây để lưu lại.',
    },
    ultraBullet: {
      titre: 'Siêu bullet',
      texte:
        'Dưới 30 giây cho cả ván. Là trò khéo tay hơn là cờ vua: bạn chơi theo mẫu quen và theo tay, không bao giờ tính toán.',
      terme: 'Thời gian thi đấu',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Dưới 3 phút mỗi người. Không còn tính, chỉ nhận ra: đây là thể loại thưởng công luyện câu đố nhiều nhất, và tệ nhất để học khai cuộc.',
      terme: 'Thời gian thi đấu',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        'Từ 3 đến 10 phút mỗi người. Đủ để có kế hoạch, quá ít để kiểm tra lại. Đây là thể loại được chơi nhiều nhất trên mạng, và là nơi khoảng cách giữa điều bạn biết và điều bạn đi lớn nhất.',
      terme: 'Thời gian thi đấu',
    },
    rapid: {
      titre: 'Rapid',
      texte:
        'Từ 10 đến 60 phút mỗi người. Thể loại đầu tiên cho bạn thời gian tính một biến đến cùng. **Đây là nơi bạn tiến bộ nhanh nhất**: một ván chứa nhiều quyết định có suy nghĩ hơn mười ván bullet.',
      terme: 'Thời gian thi đấu',
    },
    classical: {
      titre: 'Cổ điển',
      texte:
        'Hơn một giờ mỗi người. Thời gian của các giải trực tiếp: chơi ít ván, nhưng ván nào cũng được phân tích lại từng dòng.',
      terme: 'Thời gian thi đấu',
    },
    correspondence: {
      titre: 'Cờ thư tín',
      texte:
        'Từ một đến mười bốn ngày mỗi nước. Bạn chơi xen giữa những việc khác và được phép di chuyển quân để xem thử: đây là thể thức dạy tàn cuộc tốt nhất.',
      terme: 'Thời gian thi đấu',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Giản dị và hiện đại.',
    },
    'pieces-rhos': {
      note: 'Màu phẳng, thuộc phạm vi công cộng.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Nước vừa rồi của đối phương thay đổi điều gì?',
      comment:
        'Một ô trống ra, một đường mở ra, một quân giờ tấn công mục tiêu mới. Nước đi nào cũng có tác dụng, kể cả nước dở.',
    },
    'qu-est-ce-qu': {
      question: 'Đối phương đang tấn công gì?',
      comment:
        'Điểm qua các quân của bạn: quân nào bị tấn công, quân nào được bảo vệ, bởi quân nào. Quân bị tấn công hai lần mà chỉ được bảo vệ một lần là mất.',
    },
    'qu-est-ce-que-mon': {
      question: 'Nước của tôi bỏ trống gì?',
      comment:
        'Quân bạn đi không còn bảo vệ thứ nó từng bảo vệ, và ô mới có thể bị tấn công. Dưới 1200, đây là lỗi mất nhiều điểm nhất.',
    },
    's-il-joue-le': {
      question: 'Có chịu được nước khó chịu nhất không?',
      comment:
        'Chỉ cần xét một nước: nước hung hăng nhất của đối phương. Chiếu, bắt quân, dọa chiếu hết. Chịu được nước đó là chịu được.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Chiếm trung tâm bằng một tốt.',
      pourquoi:
        'Tốt ở trung tâm chiếm không gian, mở đường cho các quân và cho chúng nhiều ô gấp đôi so với quân ở mép bàn cờ.',
      sauf: 'Những khai cuộc kiểm soát trung tâm từ xa, như Ấn Độ cánh vua, Sicilia, cố ý nhường nó để sau đó phản công.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Đưa mã ra trước tượng.',
      pourquoi:
        'Trong hầu hết khai cuộc, mã chỉ có một ô tốt, tượng có ba bốn ô. Đi trước điều đã rõ, để dành lựa chọn cho sau.',
      sauf: 'Những hệ thống đưa tượng ra trước được dựng nên đúng vì điều đó: London, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Đừng đi cùng một quân hai lần mà không có lý do.',
      pourquoi:
        'Mỗi nước mất là một nước tặng cho đối thủ. Phát triển tám quân trong tám nước là vào trung cuộc với cả đội quân.',
      sauf: 'Nếu một nước của đối thủ tấn công quân đó và lùi là ít hại nhất, hãy lùi.',
    },
    'roque-tot-et-du': {
      regle: 'Nhập thành sớm, và đúng cánh.',
      pourquoi:
        'Vua ở giữa là mục tiêu của mọi đường được mở. Nhập thành đưa vua vào chỗ an toàn và cho xe làm việc chỉ trong một nước.',
      sauf: 'Khi đối thủ đã nhập thành ở cánh kia và cuộc đua tốt đã bắt đầu, vua có thể ở lại giữa để không tạo mục tiêu.',
    },
    'ne-sors-pas-la': {
      regle: 'Đừng đưa hậu ra quá sớm.',
      pourquoi:
        'Hậu đáng giá chín điểm: quân nào tấn công nó cũng được nhịp. Hậu ra ở nước thứ ba sẽ mất mười nước sau để chạy.',
      sauf: 'Vài khai cuộc đưa hậu ra ngay và chấp nhận điều đó, như Scandinavia, nơi hậu đứng ở a5 với kế hoạch rõ ràng.',
    },
    'ne-pousse-pas-les': {
      regle: 'Đừng đẩy tốt biên trước khi phát triển xong.',
      pourquoi: 'Tốt đã tiến không quay lại, và để lại phía sau những ô không ai còn bảo vệ.',
      sauf: 'Được thời gian hay không gian rõ ràng thì đáng một nước: h3 để ngăn ghim, a4 để chặn đối thủ mở rộng.',
    },
    'connecte-tes-tours': {
      regle: 'Nối hai xe.',
      pourquoi:
        'Khi giữa chúng không còn gì, việc phát triển đã xong: đó là tín hiệu bạn có thể bắt đầu chơi để thắng.',
      sauf: 'Gần như không có. Đây là nguyên tắc đáng tin nhất trong danh sách.',
    },
    'ne-cherche-pas-le': {
      regle: 'Đừng tìm chiếu hết trong bốn nước.',
      pourquoi:
        'Chiếu hết học trò và họ hàng của nó thua bất kỳ ai biết chúng, và bạn chậm ba nhịp phát triển.',
      sauf: 'Vẫn phải biết để chống đỡ: chương “Chiếu hết trong khai cuộc” có mặt vì thế.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Cải thiện quân tệ nhất của bạn.',
      pourquoi:
        'Khi không thấy kế hoạch nào, câu hỏi “quân nào của tôi làm việc ít nhất?” lần nào cũng cho ra một kế hoạch.',
      sauf: 'Nếu có đòn chiến thuật thì nó đi trước: không kế hoạch nào bù được một quân thắng được mà bỏ lại trên bàn.',
    },
    'les-tours-vont-sur': {
      regle: 'Xe thuộc về các cột mở.',
      pourquoi:
        'Xe chỉ đáng năm điểm khi nó nhìn được xa. Trên cột đóng, nó chỉ nhìn tốt của mình.',
      sauf: 'Cột nửa mở có tốt yếu của đối thủ tốt hơn cột mở chẳng dẫn đến đâu.',
    },
    'attaque-du-cote-ou': {
      regle: 'Tấn công ở phía bạn có nhiều không gian hơn.',
      pourquoi:
        'Không gian được tính bằng những tốt đã tiến. Tấn công nơi chật chội là đem hai quân đánh bốn quân.',
      sauf: 'Vua đối phương hở cho phép tấn công ở bất cứ đâu, kể cả một chọi ba.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Trước khi tấn công ở cánh, hãy giữ vững trung tâm.',
      pourquoi:
        'Đòn tấn công cánh bị bác bỏ bằng một nước ở trung tâm: đường mở ngay chỗ vua bạn, và đòn tấn công không kịp đến.',
      sauf: 'Khi hai bên nhập thành khác cánh, cuộc đua bắt đầu và đếm nhịp thay cho nguyên tắc.',
    },
    'n-echange-pas-sans': {
      regle: 'Đừng đổi quân khi chưa biết còn lại gì.',
      pourquoi:
        'Mỗi lần đổi là đơn giản hóa, và đơn giản hóa có lợi cho bên hơn quân. Nếu đó là đối thủ, bạn chịu thiệt.',
      sauf: 'Đổi để loại quân đang tấn công vua mình hầu như luôn tốt, kể cả khi đang kém hơn.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Hai điểm yếu hơn một.',
      pourquoi:
        'Một thế cờ hiếm khi sụp đổ vì một điểm yếu duy nhất: tạo điểm thứ hai ở đầu kia, và bên thủ không lo nổi cả hai.',
      sauf: 'Nếu điểm yếu đầu tiên đủ để thắng quân ngay, đừng tìm điểm thứ hai.',
    },
    'regarde-le-coup-le': {
      regle: 'Nhìn nước hiểm nhất của đối thủ trước khi đi.',
      pourquoi:
        'Đây là bản rút gọn của danh sách kiểm tra. Chỉ xét một nước, nước hung hãn nhất của họ, đã loại gần hết sai lầm nặng.',
      sauf: 'Không có. Nguyên tắc này không có ngoại lệ.',
    },
    'quand-tu-as-gagne': {
      regle: 'Khi đã hơn quân, hãy đơn giản hóa.',
      pourquoi:
        'Hơn một quân trên bàn cờ trống là quyết định ván cờ; vẫn quân đó ở thế phức tạp có thể mất trong một nước.',
      sauf: 'Đừng đơn giản hóa vào tàn cuộc vốn hòa: tượng sai màu, tốt cô lập ở cột a hoặc h.',
    },
    'active-ton-roi': {
      regle: 'Cho vua hoạt động.',
      pourquoi:
        'Không còn hậu, vua trở thành quân mạnh và tự do. Ai để vua ở phía sau là chơi thiếu một quân.',
      sauf: 'Chừng nào còn hậu hoặc mỗi bên còn hai xe, vua vẫn là mục tiêu.',
    },
    'la-tour-se-place': {
      regle: 'Xe đứng sau tốt thông.',
      pourquoi:
        'Ở phía sau, xe càng rộng đường khi tốt tiến, dù là tốt của bạn hay của đối thủ. Ở phía trước, nó bị đẩy lùi.',
      sauf: 'Ở hàng bảy, xe ăn tốt thường tốt hơn là theo quy tắc.',
    },
    'cree-un-pion-passe': {
      regle: 'Tạo tốt thông ở phía bạn có đa số.',
      pourquoi:
        'Hai tốt chống một chắc chắn sinh ra tốt thông. Đó là kế hoạch máy móc nhất của tàn cuộc.',
      sauf: 'Nếu đa số của bạn ở phía vua đối phương, nó chỉ tạo ra một tốt thông bị chặn ngay tại chỗ.',
    },
    'prends-l-opposition': {
      regle: 'Giành thế đối vua.',
      pourquoi:
        'Trong tàn cuộc vua và tốt, ai buộc bên kia nhường đường thì thắng. Thế đối vua cho bạn biết trước điều đó.',
      sauf: 'Thế cờ nhiều tốt quyết định trước hết bằng cách đếm nhịp; đối vua chỉ giải quyết những trường hợp đơn giản.',
    },
    'compte-avant-de-courir': {
      regle: 'Đếm trước khi chạy.',
      pourquoi:
        'Quy tắc hình vuông, hoặc một phép đếm đơn giản: trong năm giây bạn biết vua có đuổi kịp tốt không. Đáng tin hơn mọi trực giác.',
      sauf: 'Các tốt cản nhau làm hỏng hình vuông: khi đó phải tính thật.',
    },
    'ne-te-precipite-pas': {
      regle: 'Đừng vội.',
      pourquoi:
        'Tàn cuộc thắng được thắng bằng cách cải thiện thế cờ từng nước một. Vội vàng là nguyên nhân số một khiến thế thắng thành hòa.',
      sauf: 'Có luật năm mươi nước: nếu không gì thay đổi, sớm muộn cũng phải đẩy một tốt.',
    },
    'cherche-le-pat-quand': {
      regle: 'Tìm hết nước đi khi đang thua.',
      pourquoi:
        'Đó là phao cứu sinh của bên đang kém, và càng hiệu quả khi đối thủ tưởng mình đã thắng.',
      sauf: 'Đừng đánh cho hết nước đi mà bỏ một thế còn giữ được: không ai đổi một ván hòa khả thi lấy một ván hòa thần kỳ.',
    },
    'echange-les-pieces-pas': {
      regle: 'Đổi quân, đừng đổi tốt.',
      pourquoi:
        'Khi hơn một tốt, mỗi lần đổi quân đưa bạn gần chiến thắng hơn; mỗi lần đổi tốt đưa bạn ra xa.',
      sauf: 'Hoàn toàn ngược lại khi kém một tốt: đổi tốt và giữ quân.',
    },
    'un-cavalier-veut-un': {
      regle: 'Mã muốn có tiền đồn.',
      pourquoi:
        'Một ô phía trước mà không tốt nào tấn công được, lại được tốt của bạn bảo vệ: mã đứng đó sẽ không rời đi.',
      sauf: 'Tiền đồn không nhìn vào điều gì quan trọng chỉ là một ô đẹp.',
    },
    'un-fou-veut-des': {
      regle: 'Tượng muốn các đường chéo mở.',
      pourquoi: 'Đặt tượng không tốn gì, khai thông cho nó mới tốn: ta đi tốt, không đi tượng.',
      sauf: 'Tượng có thể ở sau tốt để giữ chúng, cho đến khi thế cờ mở ra.',
    },
    'la-paire-de-fous': {
      regle: 'Cặp tượng thích thế mở.',
      pourquoi:
        'Cùng nhau chúng phủ cả hai màu ô: lợi thế chừng nửa tốt, và thế càng mở thì càng lớn.',
      sauf: 'Ở thế bị khóa, một mã tốt đáng giá hơn hai tượng chẳng thấy gì.',
    },
    'ne-cree-pas-de': {
      regle: 'Đừng tạo điểm yếu tốt mà không được bù lại.',
      pourquoi:
        'Tốt cô lập, tốt chồng hay tốt lạc hậu là mục tiêu vĩnh viễn: nó không đi được nữa và phải có người canh.',
      sauf: 'Tốt cô lập cho không gian và các ô ở trung cuộc. Đó là khuyết điểm của tàn cuộc, trả bằng sự năng động.',
    },
    'les-cases-faibles-se': {
      regle: 'Ô yếu là để chiếm, không phải để tiếc.',
      pourquoi:
        'Ô mà không tốt đối phương nào còn bảo vệ thì phải chiếm bằng một quân, đừng ngắm nó.',
      sauf: 'Chiếm ô yếu bằng quân năng động duy nhất có thể khiến chính quân đó thành thụ động.',
    },
    'empeche-avant-de-faire': {
      regle: 'Ngăn chặn trước khi tiến lên.',
      pourquoi:
        'Phòng ngừa: thấy điều đối thủ muốn làm và khiến nó không thể xảy ra. Đó là kỹ năng phân biệt 1900 với 2200.',
      sauf: 'Ngăn chặn quá nhiều thì chẳng làm được gì. Bạn cũng cần kế hoạch của riêng mình.',
    },
    'le-pion-passe-protege': {
      regle: 'Tốt thông được bảo vệ là lợi thế lâu dài.',
      pourquoi:
        'Nó không bị bắt được, phải bị canh chừng, và giữ chân một quân đối phương đến hết ván.',
      sauf: 'Một mình nó không thắng: bạn cần điểm yếu thứ hai ở nơi khác.',
    },
    'une-colonne-se-prend': {
      regle: 'Chiếm cột bằng hai xe.',
      pourquoi:
        'Xe thứ nhất chiếm, xe thứ hai chồng lên. Nhờ vậy cột mở biến thành đường xâm nhập hàng bảy.',
      sauf: 'Nếu đối thủ kiểm soát ô xâm nhập, chồng xe vô ích chừng nào bạn chưa tranh được ô đó.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Tốt không đi lùi.',
      pourquoi:
        'Mỗi lần đẩy là vĩnh viễn. Vì thế cấu trúc tốt kể về phần còn lại của ván cờ rõ hơn vị trí các quân.',
      sauf: 'Không có. Đây là luật chơi, không phải nguyên tắc.',
    },
    'bloque-le-pion-passe': {
      regle: 'Chặn tốt thông của đối thủ, tốt nhất là bằng mã.',
      pourquoi:
        'Tốt bị chặn không phong hậu được nữa, và mã chặn nó vẫn giữ trọn sự năng động, khác với xe.',
      sauf: 'Nếu bắt được nó thay vì chỉ chặn, hãy bắt.',
    },
    'un-roi-expose-change': {
      regle: 'Vua hở thay đổi mọi tính toán.',
      pourquoi:
        'Trước một vua không nơi trú, quân số kém quan trọng hơn số quân đang nhắm vào nó. Đây là lúc duy nhất thí quân theo trực giác.',
      sauf: 'Vua hở nhưng được thủ tốt vẫn trụ rất vững: đếm quân công và quân thủ trước khi cho đi thứ gì.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Nhập thành khác cánh cần tốt, không cần quân.',
      pourquoi:
        'Khi mỗi bên tấn công ở cánh của mình, tốt tiến lên mà không làm yếu vua mình. Ai nhanh hơn thì thắng.',
      sauf: 'Nếu đòn của họ nhanh hơn của bạn, phải phòng thủ, và điều đó được tính từng nước một.',
    },
    'echange-le-fou-qui': {
      regle: 'Đổi tượng đang giữ màu ô mà bạn tấn công.',
      pourquoi:
        'Loại quân bảo vệ các ô tối quanh vua khiến mọi quân đi ô tối của bạn bỗng trở nên hữu ích.',
      sauf: 'Đừng trả giá hai nhịp nếu cuộc tấn công là một cuộc đua.',
    },
    'quand-tu-ne-sais': {
      regle: 'Khi không biết làm gì, hãy nhìn các tốt.',
      pourquoi:
        'Cấu trúc cho biết nên tấn công ở đâu, không gian ở phía nào và tàn cuộc nào đang chờ. Nó trả lời khi mọi thứ khác im lặng.',
      sauf: 'Không có. Đây là nguyên tắc dự phòng, có mặt đúng cho lúc các nguyên tắc khác im tiếng.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Khai cuộc Ý',
      alias: 'khai cuộc ý, ván cờ ý, giuoco piano',
      idee: 'Cách phát triển trực tiếp nhất: tốt ở trung tâm, mã, tượng, và tượng nhìn vào f7, ô yếu nhất chừng nào vua đen chưa nhập thành.',
      structure:
        'Tốt e4 chống e5, một trung tâm đối xứng đóng kín cho đến khi có người đi d4 hoặc d5. Mọi thứ được quyết định lúc trung tâm ấy mở ra.',
      planBlancs:
        'Nhập thành, rồi c3 và d4 để dựng một trung tâm tốt lớn. Nếu không được thì đi chậm: d3, Nbd2, Nf1-g3 và tấn công bằng tốt ở cánh vua.',
      planNoirs:
        'Cùng việc đó như soi gương, c6 và d5, hoặc ...Nf6 để sang phòng thủ Hai Mã, sắc bén hơn.',
      piege:
        'Đừng bao giờ đi Qh5 để mong chiếu hết học trò: Đen vừa đỡ vừa phát triển, còn bạn mất ba nước để đưa hậu về.',
    },
    espagnole: {
      nom: 'Khai cuộc Tây Ban Nha',
      alias: 'khai cuộc tây ban nha, tây ban nha, ruy lopez',
      idee: 'Tấn công quân bảo vệ thay vì tấn công tốt: tượng ở b5 không bắt e5, nó vô hiệu hóa con mã đang giữ ô ấy.',
      structure:
        'Trung tâm e4 chống e5, thường được Trắng đóng lại bằng d3 và c3. Những ván này kéo dài mà không đổi tốt nào.',
      planBlancs:
        'c3, d3, Nbd2, rồi đưa mã về f1 và đến g3 hoặc e3. Bạn sắp xếp lại từ từ, sau đó mới tấn công cánh vua.',
      planNoirs: 'a6 để đuổi tượng, rồi d6, Be7, 0-0, và đẩy ...b5 để giành không gian ở cánh hậu.',
      piege: 'Con thuyền Noah: sau a6, b5 và c4, các tốt đen nhốt tượng trắng ở b3 và bắt trọn nó.',
    },
    'deux-cavaliers': {
      nom: 'Phòng thủ Hai Mã',
      alias: 'phòng thủ hai mã, hai mã, fegatello, fried liver',
      idee: 'Đen phớt lờ đe dọa vào f7 và phát triển quân. Đây là canh bạc về tính toán: thế cờ sắc bén ngay lập tức.',
      structure:
        'Trung tâm mở ngay khi có d4 hoặc d5. Trong mười nước đầu, tốt kém quan trọng hơn thời gian.',
      planBlancs:
        'Ng5 để đánh ngay vào f7, hoặc d4 êm ả. Cách đầu dẫn đến Fegatello, cách sau dẫn đến một ván bình thường.',
      planNoirs: 'Sau Ng5, câu trả lời là d5, và nhất là đừng bắt lại ở d5 bằng mã.',
      piege:
        'Fegatello: 4.Ng5 d5 5.exd5 Nxd5 thua vì 6.Nxf7 Kxf7 7.Qf3+. Nước đúng là 5…Na5, đuổi tượng và giữ được mọi thứ.',
    },
    ecossaise: {
      nom: 'Khai cuộc Scotland',
      alias: 'khai cuộc scotland, scotland, scotch',
      idee: 'Mở trung tâm ngay nước thứ ba, trước khi Đen ổn định. Không phải học thuộc gì: các quân ra những ô hiển nhiên.',
      structure:
        'Trung tâm mở ngay. Tốt trắng và tốt đen đổi nhau ở d4, còn lại hai phe với các quân tự do.',
      planBlancs:
        'Bắt lại ở d4 bằng mã, rồi phát triển nhanh và chiếm các cột mở. Thế cờ đơn giản, ít bẫy.',
      planNoirs: '...Bc5 hoặc ...Nf6 để tấn công mã ở d4 và cũng phát triển tự do như vậy.',
      piege:
        'Sau 4…Bc5, đừng đi Nxc6 theo phản xạ: Đen bắt lại bằng dxc6 và tượng ở c5 trở nên rất mạnh trên đường chéo.',
    },
    'gambit-roi': {
      nom: 'Gambit Vua',
      alias: 'gambit vua',
      idee: 'Cho một tốt để chiếm cả trung tâm và mở cột f về phía vua đen. Khai cuộc lãng mạn nhất và mạo hiểm nhất.',
      structure: 'Cột f mở cho Trắng, Đen hơn một tốt, và đường chéo e1-h4 trống trải nguy hiểm.',
      planBlancs: 'Nf3, d4, Bc4 rồi tấn công theo cột f trước khi Đen củng cố tốt hơn của mình.',
      planNoirs:
        'Trả lại tốt đúng lúc và nhắm vào vua trắng: ô g3 và đường chéo đến e1 là những điểm yếu.',
      piege:
        'Sau 2.f4 exf4, đừng đi 3.Nf3 g5 4.h4 khi chưa biết xe của mình đi đâu: cột h mở cho cả hai bên.',
    },
    petroff: {
      nom: 'Phòng thủ Petrov',
      alias: 'phòng thủ petrov, petrov, phòng thủ nga',
      idee: 'Đáp lại đòn tấn công bằng một đòn đối xứng. Khai cuộc vững nhất chống 1.e4, và cũng dẫn đến nhiều ván hòa nhất.',
      structure:
        'Thường đổi các tốt trung tâm và ra thế gần như đối xứng, nơi lợi thế nhỏ nhất được chơi trên một cột duy nhất.',
      planBlancs:
        'Nxe5 rồi d4, hoặc Nc3 êm ả. Lợi thế rất nhỏ và phải mất nhiều thời gian để khai thác.',
      planNoirs: 'Sau 3.Nxe5, đi d6 để đuổi mã trước khi bắt ở e4. Đừng bao giờ 3…Nxe4 ngay.',
      piege: '3.Nxe5 Nxe4 mất quân vì 4.Qe2: mã đen bị tấn công và cột e quay lại chống nó.',
    },
    philidor: {
      nom: 'Phòng thủ Philidor',
      alias: 'phòng thủ philidor, philidor',
      idee: 'Giữ e5 bằng tốt thay vì bằng quân. Vững và cố ý thụ động: sau này sẽ cần một kế hoạch năng động.',
      structure:
        'Tốt đen ở e5 và d6 nhốt tượng f8. Trắng có nhiều không gian hơn mà không phải trả gì.',
      planBlancs: 'd4 để mở, Nc3, Bc4, và tận dụng không gian trong lúc Đen lo cho tượng của mình.',
      planNoirs:
        'Nf6, Be7, 0-0, rồi tìm ...c6 và ...d5 để giải phóng. Không có nước đẩy ấy, thế cờ vẫn chật chội.',
      piege:
        'Chiếu hết Légal: sau 3…d6 4.Bc4 Bg4 5.h3 Bh5, bắt mã ở f3 là để đối phương chiếu hết trong ba nước. Đừng ghim con mã bạn không giữ nổi.',
    },
    sicilienne: {
      nom: 'Phòng thủ Sicilia',
      alias: 'phòng thủ sicilia, sicilia',
      idee: 'Từ chối sự đối xứng ngay nước đầu. Đen đổi một tốt cánh lấy một tốt trung tâm và có cột c.',
      structure:
        'Sau khi đổi ở d4, Trắng có tốt e4 và cột d; Đen có cột c mở và đa số ở trung tâm.',
      planBlancs:
        'Tấn công cánh vua: f4, g4, và thường nhập thành dài để tung các tốt. Cuộc đua là chủ đề của khai cuộc này.',
      planNoirs:
        'Cột c về phía vua trắng, nước đẩy ...b5, và một mã ở c4 hoặc d4. Đếm nhịp trước khi phòng thủ.',
      piege:
        'Đừng lấy tốt b2 bằng hậu mà không tính: hậu hay bị nhốt, và Trắng đổi một tốt lấy cả đòn tấn công.',
    },
    najdorf: {
      nom: 'Sicilia Najdorf',
      alias: 'najdorf',
      idee: 'Nước a6 trước mọi thứ: nó lấy đi ô b5 của các quân trắng và chuẩn bị ...b5 và ...e5 mà không nhượng bộ gì.',
      structure:
        'Trung tâm mở, tốt đen ở d6 và e6 hoặc e5, và một lỗ hổng vĩnh viễn ở d5 mà Trắng nhắm tới.',
      planBlancs: 'Be3, f3, Qd2, nhập thành dài, rồi g4 và h4. Hoặc Bg5 cổ điển, tấn công ngay.',
      planNoirs:
        '...e5 hoặc ...e6, ...b5, và phản công theo cột c. Ô d5 được giữ bằng quân, không bằng tốt.',
      piege:
        'Đòn tấn công Anh đến nhanh: nếu để g4 và h4 đi tới mà không làm gì, vua đã nhập thành sẽ sụp sau mười nước.',
    },
    francaise: {
      nom: 'Phòng thủ Pháp',
      alias: 'phòng thủ pháp',
      idee: 'Chuẩn bị ...d5 để đánh vào e4 ở nước sau, chấp nhận một nhược điểm ai cũng biết: tượng c8 bị nhốt rất lâu.',
      structure:
        'Chuỗi tốt e6-d5 chống e4-d4, thường bị khóa sau e5. Trắng có không gian cánh vua, Đen có cột c và chân chuỗi d4 để tấn công.',
      planBlancs: 'e5 để đóng, rồi tấn công vua: f4, Nf3, và các quân hướng về h5 và g5.',
      planNoirs: 'Đánh vào chân chuỗi bằng ...c5, và tìm chỗ cho tượng c8: b7 sau ...b6, hoặc a6.',
      piege:
        'Sau 2.d4 d5 3.Nc3 Nf6 4.e5, đừng để mã ở f6 không có ô lui: nó phải về d7 và thế trận của Đen ngạt thở.',
    },
    'caro-kann': {
      nom: 'Phòng thủ Caro-Kann',
      alias: 'phòng thủ caro-kann, caro-kann, caro kann',
      idee: 'Phòng thủ Pháp không có khuyết điểm: bạn chuẩn bị ...d5 bằng tốt c6 thay vì e6, và tượng c8 giữ được đường chéo.',
      structure:
        'Thường tốt đen d5 đổi lấy e4, cấu trúc lành mạnh và không điểm yếu. Các tàn cuộc đều tốt cho Đen.',
      planBlancs:
        'Biến Tiến tốt là e5 và nước đẩy c4; biến Đổi là exd5 và cuộc chiến giành không gian. Cách nào cũng phải đi nhanh để Đen không kịp củng cố.',
      planNoirs:
        'Đưa tượng c8 ra f5 hoặc g4 trước khi đi e6, phát triển gọn gàng và nhắm đến tàn cuộc.',
      piege:
        'Sau 2.d4 d5 3.exd5 cxd5 4.Bd3, đừng đáp Bg4: tượng bị f3 đuổi và bạn mất nhịp vừa được.',
    },
    scandinave: {
      nom: 'Phòng thủ Scandinavia',
      alias: 'phòng thủ scandinavia, scandinavia',
      idee: 'Đổi ngay tốt trung tâm, chấp nhận hậu phải ra sớm. Phòng thủ dễ học nhất để chống 1.e4.',
      structure:
        'Tốt trắng ở d4, không tốt đen nào ở trung tâm, và hậu đen năng động ở a5 hoặc d6.',
      planBlancs:
        'Nc3 để được nhịp trên hậu, rồi d4, Nf3, Bc4 và nhập thành: phát triển nhanh hơn là toàn bộ lợi thế.',
      planNoirs:
        'Hậu đến a5 hoặc d6, nơi nó không còn bị đuổi, rồi Nf6, c6, Bf5, e6 và nhập thành. Ván nào cũng cùng kế hoạch.',
      piege:
        'Đưa hậu về d8 sau 3.Nc3 là nhường không hai nhịp. Còn nếu hậu đến a5, hãy coi chừng Bd2 rồi Nd5.',
    },
    pirc: {
      nom: 'Phòng thủ Pirc',
      alias: 'phòng thủ pirc, pirc',
      idee: 'Để Trắng chiếm cả trung tâm, rồi đánh vào nó bằng ...e5 hoặc ...c5 khi nó đã quá lớn để giữ.',
      structure:
        'Trung tâm trắng lớn ở e4-d4, tượng đen ở g7 trên đường chéo dài, và vua đen vững chắc.',
      planBlancs:
        'f4 và đòn tấn công Áo, hoặc Be2 êm ả và 0-0. Giữ trung tâm là nghĩa vụ duy nhất.',
      planNoirs:
        'Bg7, 0-0, rồi ...c5 hoặc ...e5 tùy Trắng đã đi gì. Tượng g7 cuối cùng phải nhìn được d4.',
      piege:
        'Nếu quên đánh vào trung tâm, Trắng đi e5 và tượng g7 của bạn nhìn chính con mã của mình đến hết ván.',
    },
    alekhine: {
      nom: 'Phòng thủ Alekhine',
      alias: 'phòng thủ alekhine, alekhine',
      idee: 'Khiêu khích e5 để tốt trắng tiến đến chỗ phải bảo vệ, rồi quấy nhiễu nó bằng ...d6.',
      structure:
        'Tốt trắng tiến rất xa, thường là e5 và d4, có khi cả c4: nhiều không gian, và cũng ngần ấy điểm phải giữ.',
      planBlancs:
        'Bốn Tốt, e5, d4, c4, f4, nếu bạn thích mạo hiểm; nếu không thì Nf3, Be2 và lối chơi không gian êm ả.',
      planNoirs: '...d6 để tấn công e5, đổi, và khai thác những ô tốt trắng để lại phía sau.',
      piege: 'Mã đen bị đuổi ba lần liền ở đầu ván: hãy đếm kỹ các ô rút lui trước khi đưa nó vào.',
    },
    'gambit-dame': {
      nom: 'Gambit Hậu',
      alias: 'gambit hậu',
      idee: 'Đây không phải gambit thật: nếu Đen bắt ở c4, Trắng lấy lại tốt lúc nào cũng được bằng e3 hoặc Qa4.',
      structure:
        'Sức căng ở trung tâm giữa c4 và d5. Mọi thứ tùy thuộc vào ai bắt trước và bắt bằng gì.',
      planBlancs:
        'Nc3, Nf3, Bg5, e3: bạn phát triển, giữ sức căng, và đòn tấn công thiểu số ở cánh hậu đến sau.',
      planNoirs:
        'Giữ d5 bằng e6 hoặc c6, hoặc bắt ở c4 và trả lại trung tâm để đổi lấy phát triển.',
      piege:
        'Bẫy Voi: sau Bg5 Nbd7, bắt Nxd5 mất một quân vì Nxd5 Bxd8 Bb4+. Đừng bắt một tốt “bị ghim” mà thật ra không bị ghim.',
    },
    'gambit-dame-accepte': {
      nom: 'Gambit Hậu được nhận',
      alias: 'gambit hậu được nhận',
      idee: 'Trả lại trung tâm ngay để được thời gian và bố trí quân. Đen sẽ không giữ được tốt, và đó cũng không phải mục đích.',
      structure:
        'Tốt trắng ở e3-d4 chống một tốt đen đâu đó trên cột c; Trắng có trung tâm linh động, Đen có cột c.',
      planBlancs:
        'e3 hoặc e4, bắt lại ở c4, và đẩy d4-d5 đúng lúc. Tốt cô lập sinh ra là vũ khí, không phải khuyết điểm.',
      planNoirs: '...e6, ...c5 và ...Nc6 để tấn công d4. Tượng c8 ra trước khi bị nhốt.',
      piege: 'Đừng cố giữ tốt c4 bằng ...b5: Trắng đi a4 và cấu trúc cánh hậu của bạn sụp đổ.',
    },
    slave: {
      nom: 'Phòng thủ Slav',
      alias: 'phòng thủ slav, slav',
      idee: 'Bảo vệ d5 bằng c6 thay vì e6: tượng c8 giữ được lối ra, và đó là toàn bộ khác biệt với Gambit Hậu thông thường.',
      structure:
        'Tốt rất vững ở c6 và d5. Đen không có điểm yếu, nhưng cũng chưa có gì để chơi khi chưa đi ...dxc4 hoặc ...e6.',
      planBlancs: 'Nf3, Nc3, e3, rồi Bd3 và 0-0; sau đó tìm e4 để mở trung tâm.',
      planNoirs:
        '...dxc4 rồi ...Bf5 hoặc ...b5, hoặc kế hoạch chậm ...e6, ...Nbd7 và sau đó ...dxc4.',
      piege:
        'Bẫy của biến Đổi: sau 3…c6 4.cxd5 cxd5, thế cờ hoàn toàn đối xứng và Trắng chẳng được gì. Chỉ đổi như vậy nếu bạn muốn hòa.',
    },
    londres: {
      nom: 'Hệ thống London',
      alias: 'hệ thống london, london',
      idee: 'Đưa tượng ra trước khi đi e3 để không nhốt nó. Đây là một hệ thống: cùng sáu nước dù Đen đi gì.',
      structure:
        'Tốt trắng ở d4 và e3, tốt đen ở d5, trung tâm đóng. Ván cờ diễn ra ở ô e5 và cánh vua.',
      planBlancs:
        'e3, Bd3, Nbd2, c3, rồi Ne5 và tấn công chậm vào vua đen. Không phải thuộc gì, chỉ cần hiểu.',
      planNoirs:
        'Tranh ô e5 bằng ...Nbd7 và ...c5, hoặc đổi tượng f4 bằng ...Bd6. Mất tượng ấy, hệ thống hết sắc bén.',
      piege:
        'Đừng đi Bd3 trước khi tượng c8 ra: Đen đáp Bf5 và đổi mất quân tấn công tốt nhất của bạn.',
    },
    'nimzo-indienne': {
      nom: 'Phòng thủ Nimzo-Ấn Độ',
      alias: 'phòng thủ nimzo-ấn độ, nimzo-ấn độ, nimzo',
      idee: 'Ghim mã ở c3 để ngăn e4. Đen đổi tượng lấy mã và kiểm soát các ô sáng.',
      structure:
        'Tốt c trắng thường bị chồng sau ...Bxc3: một điểm yếu đổi lấy cặp tượng. Cả ván cờ bắt đầu từ lần đổi ấy.',
      planBlancs:
        'a3 để ép đổi, hoặc Qc2 để tránh. Rồi e4 bằng mọi giá, và cặp tượng trong thế mở.',
      planNoirs: 'Ngăn e4 càng lâu càng tốt, cố định các tốt c chồng và đi ...c5, ...d6, ...Nc6.',
      piege:
        'Đừng cho không tượng ở b4: nếu nó rời đi mà không khiêu khích a3 hay làm chồng tốt, Đen mất cặp tượng chẳng được gì.',
    },
    'est-indienne': {
      nom: 'Phòng thủ Ấn Độ cánh vua',
      alias: 'phòng thủ ấn độ cánh vua, ấn độ cánh vua',
      idee: 'Để Trắng chiếm toàn bộ trung tâm, nhập thành sau tượng g7, rồi phá tung tất cả bằng ...e5.',
      structure:
        'Trung tâm trắng lớn, một chuỗi tốt, và trận chiến hai cánh: Trắng ở cánh hậu, Đen ở cánh vua.',
      planBlancs:
        'e4, Be2, 0-0, rồi d5 và đẩy c5 ở cánh hậu. Giữ trung tâm và đừng lo đòn tấn công của Đen quá sớm.',
      planNoirs:
        '...e5, rồi ...f5, ...g4 và các tốt lao vào vua trắng. Khai cuộc sắc bén nhất chống 1.d4.',
      piege:
        'Nếu trung tâm đóng bằng d5 mà bạn chưa đi ...f5, đòn tấn công không có đạn: cuộc đua thua trước khi bắt đầu.',
    },
    grunfeld: {
      nom: 'Phòng thủ Grünfeld',
      alias: 'phòng thủ grünfeld, grünfeld, grunfeld',
      idee: 'Đánh vào trung tâm trước cả khi nhập thành. Đen nhường trung tâm để tấn công nó bằng quân: khai cuộc siêu hiện đại tiêu biểu.',
      structure:
        'Trung tâm tốt trắng lớn ở c3-d4-e4 chống tượng g7 và các tốt ...c5. Mọi thứ tùy vào trung tâm ấy vững đến đâu.',
      planBlancs:
        'Dựng e4-d4-c3 rồi tiến: nếu trung tâm trụ được, nó nghiền nát. Be3, Nf3, Be2, 0-0.',
      planNoirs: '...Bg7, ...c5, ...Nc6 và ép vào d4. Cả ván cờ xoay quanh tượng g7.',
      piege: 'Đừng lấy tốt d4 bằng hậu quá sớm: Trắng được hai nhịp và vua bạn chưa nhập thành.',
    },
    catalane: {
      nom: 'Khai cuộc Catalan',
      alias: 'khai cuộc catalan, catalan',
      idee: 'Tượng ở g2 nhìn vào d5 xuyên cả bàn cờ. Áp lực chậm, không rủi ro, rất khó chống nếu không có kế hoạch.',
      structure: 'Tốt trắng ở d4, tốt đen ở d5 thường đổi ở c4, và đường chéo trắng dài mở toang.',
      planBlancs: 'Bg2, 0-0, Qc2 hoặc Qa4 để lấy lại c4, rồi e4 hoặc ép theo cột c và vào d5.',
      planNoirs:
        'Giữ c4 bằng ...b5 và ...Bb7, hoặc trả tốt rồi đi ...c5 để mở đường chéo cho tượng của mình.',
      piege:
        'Trả tốt c4 mà không được ...c5 đổi lại khiến Đen không có gì để chơi suốt hai mươi nước.',
    },
    hollandaise: {
      nom: 'Phòng thủ Hà Lan',
      alias: 'phòng thủ hà lan, hà lan',
      idee: 'Hướng đến ...e5 ngay từ nước đầu và có đòn tấn công cánh vua. Cái giá ai cũng biết: ô e6 và đường chéo đến vua bị yếu.',
      structure: 'Tốt đen ở f5 và e6 hoặc g6, trung tâm đóng, và cột f có ích cho cả hai bên.',
      planBlancs: 'g3 và Bg2 để khai thác các ô sáng, hoặc Gambit Staunton e4 để mở ngay.',
      planNoirs:
        '...Nf6, ...e6, ...Be7, 0-0, rồi ...Qe8 và ...e5. Nước đẩy e5 là toàn bộ mục đích của khai cuộc.',
      piege:
        'Coi chừng Qh5+ và tượng ở g5 trong vài nước đầu: lỗ hổng e6 và đường chéo h5-e8 là khuyết điểm của nước đầu tiên.',
    },
    anglaise: {
      nom: 'Khai cuộc Anh',
      alias: 'khai cuộc anh',
      idee: 'Một Sicilia đảo ngược, thêm một nhịp. Bạn kiểm soát d5 mà chưa cam kết tốt trung tâm nào.',
      structure:
        'Rất biến hóa: nó chuyển được sang hầu như mọi thứ. Đó là sức mạnh của nó, và là lý do người ta chơi nó theo hệ thống hơn là theo lý thuyết.',
      planBlancs: 'Nc3, g3, Bg2, Nf3, 0-0, rồi đẩy d4 hoặc b4 tùy Đen đã dựng gì.',
      planNoirs:
        '...e5 để đối xứng, ...Nf6 và ...e6 để chuyển sang Gambit Hậu, hoặc ...c5 để chiến đấu ở cánh hậu.',
      piege:
        'Đừng đi d4 quá sớm: chuyển sang Gambit Hậu làm mất ý nghĩa của khai cuộc và đưa bạn vào đúng lý thuyết mà nó muốn tránh.',
    },
    reti: {
      nom: 'Khai cuộc Réti',
      alias: 'khai cuộc réti, réti, reti',
      idee: 'Tấn công tốt d5 từ xa mà không đặt tốt nào ở trung tâm. Trung tâm được chiếm bằng quân, không bằng tốt.',
      structure:
        'Ban đầu không có tốt trắng ở trung tâm, tượng ở g2, và áp lực lâu dài lên d5 và c6.',
      planBlancs:
        'g3, Bg2, 0-0, b3 và Bb2: hai tượng trên các đường chéo dài, rồi d4 hoặc e4 khi thế cờ đã chín.',
      planNoirs:
        'Giữ d5 bằng ...c6 và ...e6, hoặc bắt ở c4 rồi đi ...Bf5 để đưa tượng ra trước khi đóng lại.',
      piege:
        'Bắt ở c4 rồi cố giữ tốt phải trả giá bằng cánh hậu: Trắng đi a4 và cấu trúc đen tan rã.',
    },
  },

  lecons: {
    bases: {
      title: 'Căn bản',
      description:
        'Bàn cờ, sáu loại quân, ba luật đặc biệt. Trong một giờ, bạn sẽ chơi được cả một ván mà không bao giờ phải tự hỏi nước đi có được phép hay không.',
      echiquier: {
        title: 'Bàn cờ và các ô',
        summary: 'Sáu mươi tư ô, và mỗi ô một cái tên. Đây là ngôn ngữ của trò chơi.',
        e1: {
          say: 'Đây là bàn cờ. Sáu mươi tư ô, tám cột và tám hàng. Một quy tắc trước hết: ô dưới cùng bên phải luôn phải là ô sáng.',
        },
        e2: {
          say: 'Các cột mang chữ cái từ a đến h, bắt đầu từ bên trái. Các hàng mang số từ 1 đến 8, bắt đầu từ dưới lên.',
        },
        e3: {
          say: 'Vì vậy ô nào cũng có tên: chữ cái của cột, rồi số của hàng. Đây là e4, giữa lòng bàn cờ.',
        },
        e4: {
          say: 'Bốn ô trung tâm này, d4, d5, e4, e5, quan trọng nhất trên bàn cờ. Một quân ở trung tâm kiểm soát nhiều ô hơn hẳn một quân ở góc. Hãy nhớ: đây là quy tắc đầu tiên của chiến lược.',
        },
        e5: {
          say: 'Đây là thế cờ ban đầu. Trắng ở dưới, Đen ở trên. Một mẹo nhỏ để không bao giờ nhầm: hậu đứng trên ô cùng màu với mình. Hậu trắng ở ô sáng, hậu đen ở ô tối.',
        },
      },
      tour: {
        title: 'Xe',
        summary: 'Nó đi thẳng, xa bao nhiêu tùy ý. Đơn giản nhất mà đáng gờm.',
        e1: {
          say: 'Xe đi thẳng: dọc theo cột của nó, hoặc ngang theo hàng. Xa tùy ý, miễn là đường trống.',
        },
        e2: {
          say: 'Đến lượt bạn. Đưa xe lên đầu cột của nó, đến d8.',
          instruction: 'Đi xe đến d8',
          hint: 'Cầm xe và trượt nó lên trên, đến tận d8.',
        },
        e3: {
          say: 'Xe không bao giờ nhảy qua quân khác. Ở đây, tốt đen ở g4 chặn đường: xe có thể đến g4 để bắt nó, nhưng không xa hơn.',
        },
        e4: {
          say: 'Hãy bắt tốt đó. Để bắt một quân, bạn chỉ cần đặt quân mình vào chỗ của nó.',
          instruction: 'Bắt tốt ở g4',
          hint: 'Trượt xe từ d4 đến g4, lên trên tốt.',
        },
        e5: {
          say: 'Xong rồi. Xe đáng giá năm tốt: một quân nặng, quý giá. Nó trở nên rất mạnh khi các cột mở ra ở tàn cuộc.',
        },
      },
      fou: {
        title: 'Tượng',
        summary: 'Nó chạy trên các đường chéo, và cả đời chỉ ở trên các ô một màu.',
        e1: {
          say: 'Tượng đi theo đường chéo, xa tùy ý. Nó cũng không nhảy qua gì cả.',
        },
        e2: {
          say: 'Nhìn kỹ nhé: tượng này đứng ở ô tối, và mọi ô nó đến được đều là ô tối. Tượng không bao giờ đổi màu ô. Không một lần nào trong cả ván.',
        },
        e3: {
          say: 'Vì thế người ta nói đến cặp tượng: có cả hai, bạn phủ được mọi ô trên bàn cờ. Chỉ có một, một nửa số ô mãi mãi nằm ngoài tầm.',
        },
        e4: {
          say: 'Đến lượt bạn. Bắt tốt đen ở f6.',
          instruction: 'Bắt tốt ở f6',
          hint: 'Theo đường chéo lên phía phải: d4, e5, f6.',
        },
        e5: {
          say: 'Tượng đáng giá khoảng ba tốt, như mã. Ở thế mở, ít tốt ở trung tâm, nó thường mạnh hơn mã.',
        },
      },
      dame: {
        title: 'Hậu',
        summary: 'Xe và tượng gộp làm một. Quân mạnh nhất, và vì thế cũng dễ bị nhắm đến nhất.',
        e1: {
          say: 'Hậu kết hợp xe và tượng: đường thẳng và đường chéo, xa tùy ý. Từ trung tâm, nó kiểm soát hai mươi bảy ô.',
        },
        e2: {
          say: 'Nó đáng giá chín tốt. Rất lớn, và đó chính là vấn đề: quân đối phương nào cũng có thể bắt nó, và ván cờ coi như thua ngay. Hậu cần được chăm sóc.',
        },
        e3: {
          say: 'Xe đen ở d8 không ai bảo vệ, và nó nằm trên cột của hậu bạn. Hãy bắt nó.',
          instruction: 'Bắt xe ở d8',
          hint: 'Hậu đi thẳng lên theo cột d.',
        },
        e4: {
          say: 'Một lỗi rất hay gặp của người mới: đưa hậu ra trong những nước đầu. Nó bị các quân rẻ hơn của đối phương đuổi, và bạn mất thời gian cứu nó. Hãy đưa nó ra muộn.',
        },
      },
      cavalier: {
        title: 'Mã',
        summary: 'Quân duy nhất biết nhảy. Lúc đầu khó hiểu, khi quen rồi thì đáng gờm.',
        e1: {
          say: 'Mã đi hình chữ L: hai ô theo một hướng, rồi một ô vuông góc. Từ d4, nó đến được tám ô.',
        },
        e2: {
          say: 'Mẹo để không bao giờ nhầm: mã luôn đổi màu ô. Từ ô tối nó đến ô sáng, và ngược lại. Luôn luôn.',
        },
        e3: {
          say: 'Và quan trọng nhất: đó là quân duy nhất nhảy qua quân khác. Ở đây mã bị vây kín hoàn toàn mà vẫn ra được. Xem nhé.',
        },
        e4: {
          say: 'Đến lượt bạn. Đưa nó ra khỏi bức tường: đi mã đến c6, nhảy qua các tốt.',
          instruction: 'Đi mã đến c6',
          hint: 'Hai ô lên trên, một ô sang trái. Mã nhảy qua tất cả.',
        },
        e5: {
          say: 'Mã đáng giá ba tốt. Nó rất hay ở thế đóng, chật những tốt, nơi tượng và xe ngạt thở.',
        },
      },
      pion: {
        title: 'Tốt',
        summary: 'Nó đi thẳng nhưng bắt chéo. Và không bao giờ quay lại.',
        e1: {
          say: 'Tốt là quân kỳ lạ nhất. Nó đi thẳng tới một ô, không bao giờ lùi. Tốt đã tiến thì không trở về.',
        },
        e2: {
          say: 'Một ngoại lệ: từ ô ban đầu, nó có thể tiến hai ô một lúc. Chỉ một lần, ở nước đi đầu tiên của nó.',
        },
        e3: {
          say: 'Tiến tốt hai ô, đến d4.',
          instruction: 'Đi tốt đến d4',
          hint: 'Cầm tốt và đặt nó cao hơn hai ô.',
        },
        e4: {
          say: 'Đây là điều làm ai cũng bối rối lúc đầu: tốt đi thẳng, nhưng nó bắt quân **theo đường chéo**. Hai tốt đen này nằm trong tầm của nó.',
        },
        e5: {
          say: 'Nhìn này: tốt trắng ở d2 có thể bắt ở c3 hoặc e3, nhưng không bắt được quân đứng ngay trước mặt ở d3. Quân đó chỉ đơn giản là chặn đường nó.',
        },
        e6: {
          say: 'Hãy bắt một trong hai tốt.',
          instruction: 'Bắt một tốt theo đường chéo',
          hint: 'Tốt bắt theo đường chéo, chỉ một ô.',
        },
        e7: {
          say: 'Tốt đáng giá một. Đó là đơn vị đo của cả trò chơi. Nhưng tốt đến được cuối bàn cờ sẽ biến thành hậu; ta sẽ trở lại điều đó sau hai bài nữa.',
        },
      },
      roi: {
        title: 'Vua',
        summary: 'Mỗi lần chỉ đi một ô, nhưng cả trò chơi xoay quanh nó.',
        e1: {
          say: 'Vua chỉ đi một ô, nhưng theo mọi hướng. Từ trung tâm có tám ô có thể đến.',
        },
        e2: {
          say: 'Vua không bao giờ bị bắt. Khi nó bị tấn công, ta nói nó bị chiếu, và phải giải quyết. Có ba cách: đi vua, bắt quân tấn công, hoặc đặt một quân chắn đường.',
        },
        e3: {
          say: 'Nếu không có cách nào trong ba cách đó, là chiếu hết: ván cờ kết thúc. Đó là mục đích duy nhất của trò chơi.',
        },
        e4: {
          say: 'Quy tắc cuối cùng: hai vua không bao giờ được chạm nhau. Giữa chúng luôn phải còn ít nhất một ô, nếu không chúng sẽ chiếu lẫn nhau.',
        },
      },
      roque: {
        title: 'Nhập thành',
        summary: 'Hai quân di chuyển trong một nước: nước đi duy nhất như vậy trong trò chơi.',
        e1: {
          say: 'Nhập thành đưa vua vào chỗ an toàn. Đó là nước duy nhất mà hai quân đi cùng lúc: vua và một xe.',
        },
        e2: {
          say: 'Nhập thành ngắn: vua bước hai ô về phía xe, và xe nhảy qua để đứng ngay bên cạnh. Xem nhé.',
        },
        e3: {
          say: 'Hãy nhập thành ngắn. Cầm vua đưa đến g1: xe sẽ tự đi theo.',
          instruction: 'Nhập thành ngắn',
          hint: 'Cầm vua ở e1 và đặt vào g1.',
        },
        e4: {
          say: 'Hoàn hảo. Vua của bạn giờ ở sau ba tốt chưa di chuyển, và xe đã ra khỏi góc. Một nước giải quyết hai vấn đề.',
        },
        e5: {
          say: 'Có bốn điều kiện để nhập thành. Vua chưa từng di chuyển. Xe đó chưa từng di chuyển. Các ô ở giữa đều trống. Và vua không đang bị chiếu, không đi qua ô bị tấn công, cũng không dừng ở ô bị tấn công.',
        },
        e6: {
          say: 'Còn có nhập thành dài: vua đến c1, xe từ a1 đến d1. Vua được che chở kém hơn một chút, nhưng xe hoạt động sớm hơn.',
        },
      },
      'regles-speciales': {
        title: 'Bắt tốt qua đường và phong cấp',
        summary: 'Hai luật mà không ai tự nghĩ ra được.',
        e1: {
          say: 'Bắt tốt qua đường. Tốt đen vừa tiến hai ô một lúc, đi ngang qua tốt của bạn. Luật cho phép bạn bắt nó như thể nó chỉ tiến một ô.',
        },
        e2: {
          say: 'Vậy tốt của bạn ở e5 bắt ở d6, và tốt đen biến mất khỏi d5. Thử đi.',
          instruction: 'Bắt tốt qua đường: đi tốt đến d6',
          hint: 'Đặt tốt e5 vào d6, ngay sau tốt đen.',
        },
        e3: {
          say: 'Cẩn thận: cách bắt này chỉ thực hiện được **ngay lập tức**. Nếu bạn đi nước khác, cơ hội mất hẳn.',
        },
        e4: {
          say: 'Bây giờ là phong cấp. Tốt đến hàng cuối sẽ biến thành quân khác. Bạn chọn: hậu, xe, tượng hoặc mã.',
        },
        e5: {
          say: 'Tiến tốt đến d8 và chọn hậu, lựa chọn của hơn chín mươi chín phần trăm trường hợp.',
          instruction: 'Phong tốt thành hậu',
          hint: 'Tiến tốt một ô, rồi chọn hậu trong bảng chọn.',
        },
        e6: {
          say: 'Tốt giá trị một trở thành quân giá trị chín. Vì thế mỗi tốt đều rất quan trọng ở tàn cuộc: đó là một hậu đang chờ.',
        },
      },
      'echec-mat-pat': {
        title: 'Chiếu, chiếu hết và hết nước đi',
        summary: 'Cách để thắng, và cách để hụt chiến thắng trong gang tấc.',
        e1: {
          say: 'Một xe trên cột của vua đối phương: đó là chiếu. Vua đen bị tấn công và phải đáp lại.',
        },
        e2: {
          say: 'Với hai xe, bạn có thể ép chiếu hết. Đây là kỹ thuật bậc thang: xe ở h7 đã cắt hàng bảy, chỉ còn việc chiếu ở hàng cuối.',
        },
        e3: {
          say: 'Đi xe đến a8: nó chiếu ở hàng cuối, và xe kia không cho vua đi xuống.',
          instruction: 'Đi xe đến a8',
          hint: 'Xe ở a1 đi lên đầu cột của nó.',
        },
        e4: {
          say: 'Chiếu hết. Vua đen bị tấn công, không chạy xuống hàng bảy được vì xe kia kiểm soát, và không có gì để bắt hay chắn. Ván cờ kết thúc.',
        },
        e5: {
          say: 'Giờ đến cái bẫy làm người mới nào cũng tức: hết nước đi. Ở đây đến lượt Đen. Vua của họ **không** bị chiếu. Nhưng mọi ô quanh nó đều bị kiểm soát, và họ không còn quân nào khác.',
        },
        e6: {
          say: 'Không có nước hợp lệ, cũng không bị chiếu: đó là hết nước đi, và ván cờ hòa. Trắng hơn cả một hậu mà không được gì. Nhớ kỹ nhé: khi đối thủ gần như không còn gì, luôn chừa cho họ một ô.',
        },
      },
      valeurs: {
        title: 'Giá trị từng quân',
        summary: 'Thước đo đơn giản cho bạn biết mỗi lần đổi quân là lời hay lỗ.',
        e1: {
          say: 'Thước đo chung. Tốt đáng giá một. Mã và tượng đáng giá ba. Xe đáng giá năm. Hậu đáng giá chín. Vua không có giá trị: nó ở trên tất cả và không bao giờ bị đổi.',
        },
        e2: {
          say: 'Để làm gì? Để quyết định trong một giây xem đổi có lợi không. Cho mã lấy xe là ba đổi năm: tuyệt vời. Người ta gọi đó là hơn chất.',
        },
        e3: {
          say: 'Nhưng những con số này chỉ là điểm khởi đầu. Một mã đứng tốt ở trung tâm đáng giá hơn một xe kẹt trong góc. Và nếu bạn chiếu hết được, quân số chẳng còn nghĩa lý gì.',
        },
        e4: {
          say: 'Một ví dụ: Trắng vừa cho đi một tượng, ba điểm, để lấy một tốt duy nhất. Thoạt nhìn thật vô lý. Nhưng vua đen bị kéo ra khỏi chỗ trú, và đòn tấn công tiếp theo đáng giá hơn ba điểm nhiều.',
        },
        e5: {
          say: 'Đó là toàn bộ vẻ đẹp của trò chơi: quân số là la bàn, không phải luật. Bạn sẽ học khi nào nên theo và khi nào nên phá.',
        },
      },
    },
    mats: {
      title: 'Biết chiếu hết',
      description:
        'Ăn được hậu cũng vô ích nếu bạn không biết kết thúc. Năm kỹ thuật khép lại ván cờ, từ hàng cuối đến hai tượng.',
      'mat-couloir': {
        title: 'Chiếu hết hàng cuối',
        summary: 'Kiểu chiếu hết hay gặp nhất. Và cũng dễ mắc phải nhất.',
        e1: {
          say: 'Nhìn vua đen. Nó đã nhập thành, ẩn nấp kỹ… chỉ có điều chính các tốt của nó chặn mọi lối ra. Nó bị nhốt ở hàng cuối.',
        },
        e2: {
          say: 'Một xe đến hàng đó là chiếu hết ngay. Nào.',
          instruction: 'Tìm nước chiếu hết trong một nước',
          hint: 'Xe đi lên đầu cột của nó.',
        },
        e3: {
          say: 'Chiếu hết. Vua không lên được vì đã ở trên cùng, và không xuống được vì các tốt của nó chiếm hết ô. Đó gọi là chiếu hết hàng cuối.',
        },
        e4: {
          say: 'Cách chữa chỉ tốn một nước: đẩy một tốt để mở cửa thoát. Ở đây Đen đã đi h6, và vua của họ có thể thoát ra h7.',
        },
        e5: {
          say: 'Hãy tập thành thói quen, ngay khi các xe rời hàng cuối: cho vua một chỗ thở. Nó sẽ cứu những ván bạn đã thắng chắc.',
        },
      },
      'mat-escalier': {
        title: 'Chiếu hết bậc thang',
        summary: 'Hai xe, không cần tính toán: kỹ thuật lặp lại cho đến khi chiếu hết.',
        e1: {
          say: 'Hai xe là đủ để chiếu hết một vua đơn độc, thậm chí không cần vua bạn giúp. Nguyên tắc: một xe đẩy vua lùi, xe kia không cho nó quay lại.',
        },
        e2: {
          say: 'Bắt đầu bằng cách chiếu với xe ở a2, trên hàng bảy. Vua đen sẽ phải đi lên.',
          instruction: 'Đi xe đến a7',
          hint: 'Xe ở a2 đi lên a7.',
        },
        e3: {
          say: 'Vua đen không còn cách nào ngoài lên hàng tám. Giờ xe ở a7 cấm nó đi xuống lại.',
        },
        e4: {
          say: 'Giờ xe kia đến chiếu ở hàng tám. Đó là chiếu hết.',
          instruction: 'Đi xe đến b8',
          hint: 'Xe ở b1 đi lên tận trên cùng.',
        },
        e5: {
          say: 'Đó là bậc thang: hai xe thay nhau leo từng bậc, vua lùi và cuối cùng bị dồn vào đường cùng. Không tính toán, chỉ có phương pháp. Khi vua đến gần một xe, bạn đưa xe đó sang đầu kia của hàng.',
        },
      },
      'mat-tour-roi': {
        title: 'Chiếu hết bằng vua và xe',
        summary: 'Tàn cuộc hay gặp nhất. Xe không bao giờ chiếu hết một mình: tất cả nằm ở vua.',
        e1: {
          say: 'Vua và xe chống một vua đơn độc. Xe không bao giờ tự chiếu hết được: thử bao nhiêu cũng vậy, bạn luôn thiếu một ô. Chính vua của bạn làm việc, xe chỉ tung đòn cuối.',
        },
        e2: {
          say: 'Phương pháp có ba giai đoạn. Xe cắt một hàng để vua đen không đi xuống được. Vua của bạn đi đến hỗ trợ. Và khi hai vua đối diện nhau, xe chiếu hết.',
        },
        e3: {
          say: 'Đây là thế cờ cần nhận ra, và là thế duy nhất phải nhớ. Hai vua đối diện, cách nhau một ô. Riêng vua của bạn đã cấm ba ô trước mặt: d7, e7 và f7. Vua đen chỉ còn d8 và f8, trên hàng của nó.',
        },
        e4: {
          say: 'Và một xe chiếm cả hàng chỉ trong một nước. Nào.',
          instruction: 'Tìm nước chiếu hết trong một nước',
          hint: 'Xe đi lên đầu cột, càng xa vua đen càng tốt.',
        },
        e5: {
          say: 'Chiếu hết. Xe giữ d8, e8 và f8; vua của bạn giữ d7, e7 và f7. Sáu ô cho cả hai, và không cần thêm ô nào.',
        },
        e6: {
          say: 'Lỗi thứ nhất, và phổ biến nhất: chiếu quá sớm. Ở đây hai vua không đối diện mà lệch nhau. Xe đến h8 đúng là chiếu, nhưng vua đen chạy sang c7 và phải làm lại từ đầu.',
        },
        e7: {
          say: 'Vậy đừng chiếu nước đó. Đưa vua bạn vào vị trí trước, rồi hãy chiếu hết. Trong tàn cuộc này, một nước chiếu mà không hết thì chẳng được gì: nó chỉ trả tự do cho vua đối phương.',
        },
        e8: {
          say: 'Lỗi thứ hai làm mất cả ván: đặt xe sát ngay vua. Nhìn này. Vua đen không bị chiếu, và không có nước đi. Đó là hết nước đi. Hòa, trong khi hơn cả một xe.',
        },
        e9: {
          say: 'Từ đó có quy tắc: xe chiếu hết từ đầu kia bàn cờ, không bao giờ từ cạnh vua. Ở xa, không ai chạm được và nó giữ cả hàng. Ở gần, nó bị ăn hoặc gây hòa.',
        },
      },
      'mat-dame-roi': {
        title: 'Chiếu hết bằng hậu',
        summary: 'Tàn cuộc hay gặp nhất sau khi phong cấp. Cần nắm thật chắc.',
        e1: {
          say: 'Vua và hậu chống một vua đơn độc. Phương pháp: dùng hậu thu hẹp cái lồng quanh vua đối phương, rồi đưa vua của bạn đến gần để tung đòn cuối.',
        },
        e2: {
          say: 'Một mẹo để tìm ô, tên của nó hơi đánh lừa: **bước nhảy của mã**. Không có mã nào ở đây: ta nói về **hình dạng nước đi**, chữ L. Tám ô được đánh dấu cách vua đen một bước nhảy của mã. Hậu đặt vào một trong số đó lấy đi gần hết các ô mà không nhốt hẳn vua: nhờ vậy tránh được hết nước đi.',
        },
        e3: {
          say: 'Trong tám ô đó, hậu của bạn ở d1 chỉ đến được bốn: d3, f3, g4 và d7. Chọn **d3**, ngay trước mặt hai ô.',
          instruction: 'Đi hậu đến d3',
          hint: 'Hậu tiến hai ô trên cột của nó: từ d1 đến d3.',
        },
        e4: {
          say: 'Xem kết quả: vua đen có tám ô, giờ chỉ còn ba: e6, f6 và f4. Và nó không bị chiếu, nên không phải hết nước đi. Lặp lại mỗi khi nó di chuyển, và cái lồng tự khép lại.',
        },
        e5: {
          say: 'Coi chừng bẫy: ở đây hậu ở f2 sát ngay vua đen, nhưng đến lượt Đen và họ không có nước nào. Hết nước đi. Hòa. Hơn cả một hậu mà không được điểm nào.',
        },
        e6: {
          say: 'Quy tắc vàng: không bao giờ đặt hậu cạnh vua đối phương trừ khi vua của bạn bảo vệ nó. Đưa vua đến trước, chiếu hết sau.',
        },
      },
      'mat-deux-fous': {
        title: 'Chiếu hết bằng hai tượng',
        summary:
          'Hai tượng đứng cạnh nhau tạo thành bức tường không vua nào qua được. Chỉ còn việc nhìn ra nó.',
        e1: {
          say: 'Hai tượng chiếu hết được một vua đơn độc, và là cặp quân nhẹ duy nhất luôn làm được. Nguyên tắc: mỗi con chỉ nhìn các ô một màu, nhưng cùng nhau chúng nhìn thấy tất cả.',
        },
        e2: {
          say: 'Chiếu hết chỉ xảy ra ở góc hoặc sát mép. Ở đây vua đen đã ở h8, và vua của bạn ở g6 cấm nó g7 và h7. Nó chỉ còn một ô: g8.',
        },
        e3: {
          say: 'Và ô đó đã được tượng của bạn ở c4 canh, từ đầu xa của đường chéo. Vậy vua đen bị nhốt mà không bị chiếu. Chỉ còn thiếu nước chiếu.',
        },
        e4: {
          say: 'Tượng thứ hai của bạn, tượng ô tối, chỉ cần đứng lên đường chéo dài để chạm tới h8.',
          instruction: 'Đi tượng đến c3',
          hint: 'Tượng ở d2 đi một ô theo đường chéo, đến c3.',
        },
        e5: {
          say: 'Chiếu hết. Đó là bức tường: một tượng chiếu theo đường chéo, tượng kia che ô thoát trên đường chéo bên cạnh, và vua của bạn giữ hai ô còn lại. Cả ba quân đều không thể thiếu.',
        },
        e6: {
          say: 'Kỹ thuật trong một câu: đặt hai tượng cạnh nhau thành hàng rào mà vua không vượt được, rồi đẩy hàng rào về phía mép với vua của bạn theo sau. Đừng bao giờ tách hai tượng: đó là toàn bộ bí quyết.',
        },
      },
      'mat-etouffe': {
        title: 'Chiếu hết ngạt',
        summary:
          'Một mã chiếu hết vua bị chính quân mình nhốt. Kiểu chiếu hết đẹp nhất của trò chơi.',
        e1: {
          say: 'Nhìn vua đen. Nó đã nhập thành, nó an toàn, và nó bị nhốt: bởi chính xe của nó ở g8 và chính các tốt của nó ở g7 và h7. Không còn một ô trống nào.',
        },
        e2: {
          say: 'Trước một vua như thế, chỉ có mã là đáng kể. Xe hay hậu có thể bị bắt, hoặc bị một quân chen vào chắn. Mã thì không: nó nhảy, và nước chiếu của nó không bao giờ chắn được.',
        },
        e3: {
          say: 'Mã nhảy đến f7. Từ đó nó chạm tới h8, và không gì bắt được nó hay chen vào được.',
          instruction: 'Đi mã đến f7',
          hint: 'Mã ở g5 đi hình chữ L đến f7.',
        },
        e4: {
          say: 'Chiếu hết chỉ bằng một mã. Đó gọi là chiếu hết ngạt: vua chết ngạt vì chính những quân phòng thủ của mình.',
        },
        e5: {
          say: 'Giờ là phiên bản nổi tiếng, và nó thiếu một thứ. Các tốt vẫn nhốt vua, nhưng xe ở f8: ô g8 trống. Mã ở f7 sẽ chỉ là một nước chiếu.',
        },
        e6: {
          say: 'Vậy phải bịt g8, và quân duy nhất đến được đó là hậu của bạn. Ta sẽ thí hậu ở đấy.',
        },
        e7: {
          say: 'Hậu đến g8 và để cho bị bắt. Nó không mất vô ích: mã của bạn ở h6 canh g8, nên vua không ăn được. Chỉ xe mới ăn được.',
          instruction: 'Đi hậu đến g8',
          hint: 'Hậu ở b3 chạy theo đường chéo đến g8.',
        },
        e8: {
          say: 'Xe buộc phải bắt: đó là nước hợp lệ duy nhất. Và khi bắt, nó vừa đứng đúng vào ô mà vua của nó có thể thoát ra.',
        },
        e9: {
          say: 'Cái lồng đã đóng, chính Đen đóng nó. Kết thúc đi.',
          instruction: 'Tìm nước chiếu hết',
          hint: 'Mã ở h6 nhảy đến f7.',
        },
        e10: {
          say: 'Một hậu đổi lấy chiếu hết. Người ta gọi đó là di sản của Philidor, và đó là đòn phối hợp cổ nhất được ghi lại. Phản xạ cần giữ: hễ vua đối phương đã nhập thành mà không có cửa thoát, hãy tìm một con mã.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Chiếu hết trong khai cuộc',
      description:
        'Những kiểu chiếu hết xảy ra trong mười nước đầu. Mỗi kiểu kèm các biến: đường đi đến chiếu hết, những câu trả lời bác bỏ nó, và cái giá phải trả khi thử mà không được gì.',
      'mat-imbecile': {
        title: 'Chiếu hết kẻ ngốc',
        summary: 'Hai nước. Kiểu chiếu hết nhanh nhất, và là kiểu bạn cần biết cách tránh.',
        opening: 'Khai cuộc Barnes',
        risk: 'Không gì cả',
        theme: 'Đường chéo e1-h4',
        caution:
          'Chẳng ai dâng nó cho bạn đâu: phải có hai nước vô lý liên tiếp. Bài này để bạn không bao giờ mắc phải, chứ không phải để thử.',
        e1: {
          say: 'Kiểu chiếu hết nhanh nhất chỉ mất hai nước. Có lẽ bạn sẽ không bao giờ thực hiện được, vì đối thủ phải tiếp tay, nhưng nó dạy bạn đường chéo nguy hiểm nhất trên bàn cờ.',
        },
        e2: {
          say: 'Trắng đã đẩy tốt f. Nhìn thứ nó vừa mở ra: một đường chéo từ h4 chạy thẳng đến vua của họ, qua g3 và f2.',
        },
        e3: {
          say: 'Bạn cầm quân đen. Đáp e5, một nước hoàn toàn bình thường: nó chiếm trung tâm và mở cho hậu của bạn chính đường chéo đó.',
          instruction: 'Đi tốt đến e5',
          hint: 'Tốt e7 tiến hai ô.',
        },
        e4: {
          say: 'Rồi Trắng đẩy tốt g. Đó là nước chết người thứ hai: g3 giờ không ai bảo vệ, f2 trống, và đường chéo mở toang từ h4 đến vua trắng.',
        },
        e5: {
          say: 'Đến lượt bạn. Hậu chỉ cần đi xuống theo đường chéo.',
          instruction: 'Tìm nước chiếu hết',
          hint: 'Hậu ở d8 đi xuống theo đường chéo: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Chiếu hết trong hai nước. Vua trắng bị tấn công và không làm gì được: f2 là ô trống duy nhất quanh nó, và hậu của bạn giữ ô đó. Không gì chắn được ở g3 hay f2, và không gì chạm được hậu.',
        },
        e7: {
          say: 'Các biến không thay đổi gì. f3 rồi g4, f4 rồi g4, hay g4 rồi f3: vẫn chiếu hết như vậy. Quan trọng không phải thứ tự nước đi mà là kết quả: cả hai tốt f và g đã rời đi, và không còn ai trên đường chéo của vua.',
        },
        e8: {
          say: 'Giờ hãy xoay bàn cờ, vì đây mới là lúc bài học có ích. Bạn cầm quân trắng, và Đen vừa đi f6 rồi g5. Họ mắc đúng lỗi đó, chậm hơn một nước.',
        },
        e9: {
          say: 'Hãy trừng phạt họ.',
          instruction: 'Tìm nước chiếu hết',
          hint: 'Hậu ở d1 chạy theo đường chéo đến h5.',
        },
        e10: {
          say: 'Đó là bài học thật sự, gói trong một câu: đừng bao giờ đẩy tốt f và g cùng nhau trước khi nhập thành. Chúng canh giữ vua bạn, và chúng canh theo cặp hoặc không canh gì cả.',
        },
      },
      'mat-berger': {
        title: 'Chiếu hết học trò',
        summary: 'Bốn nước và ván cờ kết thúc. Biết nó chủ yếu là để không bao giờ mắc phải.',
        opening: 'Tấn công Parham',
        risk: 'Hậu của bạn ra quá sớm',
        theme: 'Chiếu hết ở f7',
        caution:
          'Đưa hậu ra ở nước thứ hai là sai về nguyên tắc. Trước người biết cách phòng thủ, bạn mất nhịp vì hậu bị đuổi và phải chơi thế kém hơn.',
        e1: {
          say: 'Ngay đầu ván, có một ô yếu hơn mọi ô khác: f7. Nhìn xem ai bảo vệ nó. Không ai cả, ngoài chính vua.',
        },
        e2: {
          say: 'Tượng ra c4. Từ đó nó nhìn f7 theo đường chéo, băng qua cả bàn cờ.',
          instruction: 'Đi tượng đến c4',
          hint: 'Tượng ở f1 đi ra theo đường chéo: e2, d3, c4.',
        },
        e3: {
          say: 'Đen đã phát triển một mã, nhưng nó không bảo vệ f7. Giờ đưa hậu đến h5: nó cũng nhắm vào f7. Hai quân tấn công chống một quân phòng thủ.',
          instruction: 'Đi hậu đến h5',
          hint: 'Hậu ở d1 chạy theo đường chéo đến h5.',
        },
        e4: {
          say: 'Đen đưa mã thứ hai ra. Nước đi trông tự nhiên: phát triển một quân và tấn công hậu của bạn. Và nó thua ván cờ ở nước kế tiếp.',
        },
        e5: {
          say: 'Đến lượt bạn. Hậu bắt ở f7, và tượng bảo vệ nó.',
          instruction: 'Tìm nước chiếu hết',
          hint: 'Hậu ở h5 ăn tốt f7.',
        },
        e6: {
          say: 'Chiếu hết. Vua không bắt được hậu vì tượng c4 bảo vệ nó. Cũng không chạy được: hậu cấm e7 và d7, và chính quân của nó chiếm d8 và f8.',
        },
        e7: {
          say: 'Biến thứ nhất, và là cách phòng thủ chính. Thay vì đi mã, Đen đẩy tốt g6. Một nước vừa đuổi hậu vừa chặn đường chéo của nó. Không còn chiếu hết nữa.',
        },
        e8: {
          say: 'Cách phòng thủ thứ hai, cũng tốt như vậy: hậu đen đến e7. Nó bảo vệ f7 lần thứ hai, và hai quân tấn công trước hai quân phòng thủ thì chẳng được gì.',
        },
        e9: {
          say: 'Biến thứ ba thì trừng phạt. Nếu Đen đưa mã ra f6 ngay, tuyệt đối đừng đi hậu đến h5: mã đó giữ h5, và nó sẽ ăn hậu dễ dàng.',
        },
        e10: {
          say: 'Và đây là điều chờ bạn khi họ đã phòng thủ đúng. Hậu phải lùi về f3, mất hai nước, Đen đã phát triển hai mã và đẩy g6. Bạn chậm ba nhịp, và hậu còn cản đường mã của mình.',
        },
        e11: {
          say: 'Vậy hãy nhớ cả hai mặt. Nếu một hậu nhắm vào ô f7 của bạn, đáp g6 hoặc bảo vệ bằng hậu ở e7. Và đừng trông vào kiểu chiếu hết này: khi đối thủ đã biết, bạn chỉ là đưa hậu ra quá sớm, và cả ván sẽ phải đưa nó chạy trốn.',
        },
      },
      'mat-shilling': {
        title: 'Bẫy shilling',
        summary:
          'Đen mời một tốt. Ai nhận sẽ bị chiếu hết trong bảy nước, bởi chính quân của mình.',
        opening: 'Khai cuộc Ý',
        risk: 'Một tốt',
        theme: 'Chiếu hết ngạt',
        caution:
          'Nước Nd4 xét khách quan là đáng ngờ. Nếu Trắng đi Nxd4 thay vì bắt ở e5, bạn kém một tốt mà không được gì.',
        e1: {
          say: 'Khai cuộc Ý, được chơi nhiều nhất. Bạn cầm quân đen. Cái bẫy này từng đáng giá một shilling trong các quán cờ ở London: người ta đặt đồng xu đó vào ván cờ, và thắng.',
        },
        e2: {
          say: 'Đi mã đến d4. Trông nó như lạc giữa hư không, và đó chính là miếng mồi: nó tấn công mã f3 và bỏ tốt e5 của bạn không ai giữ.',
          instruction: 'Đi mã đến d4',
          hint: 'Mã ở c6 đi hình chữ L đến d4.',
        },
        e3: {
          say: 'Và Trắng bắt tốt. Đó là nước tự nhiên: tốt miễn phí, và mã của họ đằng nào cũng bị tấn công. Đó cũng là nước thua.',
        },
        e4: {
          say: 'Hậu của bạn ra g5. Nó tấn công mã e5 và tốt g2 cùng lúc, và Trắng không thể giữ cả hai.',
          instruction: 'Đi hậu đến g5',
          hint: 'Hậu ở d8 đi xuống theo đường chéo: e7, f6, g5.',
        },
        e5: {
          say: 'Trắng tìm cách làm rối: mã của họ bắt ở f7 và tấn công hậu lẫn xe của bạn trong một nước. Đừng cứu quân nào cả.',
        },
        e6: {
          say: 'Bắt tốt g2 bằng hậu. Giờ nó dọa xe h1, và nó đã vào trong trại trắng.',
          instruction: 'Bắt tốt ở g2',
          hint: 'Hậu ở g5 đi hết cột của nó xuống g2.',
        },
        e7: {
          say: 'Trắng đặt xe ở f1, nơi vua bảo vệ nó. Nhìn kỹ ô họ vừa bịt: f1. Vua của họ cần ô đó.',
        },
        e8: {
          say: 'Lấy lại tốt e4 kèm nước chiếu. Hậu của bạn đứng vào cột của vua trắng.',
          instruction: 'Bắt tốt ở e4',
          hint: 'Hậu ở g2 bắt theo đường chéo: f3, e4.',
        },
        e9: {
          say: 'Trắng chắn bằng tượng ở e2. Và tượng đó bị ghim: nó đứng giữa hậu của bạn và vua của họ, và sẽ không đi được nữa đến hết ván.',
        },
        e10: {
          say: 'Mã của bạn ở d4, quân mà ai cũng tưởng là sai lầm, nhảy đến f3.',
          instruction: 'Đi mã đến f3',
          hint: 'Mã ở d4 đi hình chữ L đến f3.',
        },
        e11: {
          say: 'Chiếu hết. Đếm các ô quanh vua trắng: d1 là hậu, d2 là tốt, e2 là tượng, f1 là xe, f2 là tốt. Tất cả đều do quân mình chiếm. Và không ai bắt được mã của bạn: tượng e2 bị ghim, xe f1 bị chính tốt của nó chặn.',
        },
        e12: {
          say: 'Đó là cùng một bức tranh với chiếu hết ngạt, nhìn từ phía bên kia: một vua chết vì quân phòng thủ của mình, bởi một mã. Từ nay bạn sẽ nhận ra nó theo cả hai chiều.',
        },
        e13: {
          say: 'Và biến từ chối cái bẫy, biến cần biết khi ở phía bên kia: bắt mã thay vì bắt tốt. Trắng đổi quân ở d4, không có hậu ở g5, không có chiếu hết, và Trắng đứng tốt hơn.',
        },
        e14: {
          say: 'Hai quy tắc để mang theo. Khi ai đó mời bạn một tốt trong khai cuộc, hãy tự hỏi vì sao trước khi bắt. Và khi đã rơi vào bẫy, hãy trả lại quân ngay, tượng đến f7 kèm chiếu, thay vì đuổi theo hậu đối phương.',
        },
      },
      'mat-legal': {
        title: 'Chiếu hết Légal',
        summary: 'Quân bị ghim vẫn có thể đi. Ai quên điều đó sẽ thua trong bảy nước.',
        opening: 'Phòng thủ Philidor',
        risk: 'Hậu của bạn',
        theme: 'Chiếu hết ngạt',
        caution:
          'Bạn thật sự cho đi hậu. Nếu Đen từ chối và lùi tượng, bạn đã thí quân vô ích. Hãy kiểm tra mọi quân chiếu hết đã vào chỗ trước khi đi Nxe5.',
        e1: {
          say: 'Tượng đen g4 nhắm vào mã f3 của bạn, và sau mã đó là hậu của bạn ở d1. Vậy mã bị ghim: nếu nó đi, bạn mất hậu.',
        },
        e2: {
          say: 'Có điều ghim này không tuyệt đối. Phía sau không phải vua mà là hậu, nên mã hoàn toàn có quyền rời đi. Câu hỏi duy nhất là có đáng chín điểm không.',
        },
        e3: {
          say: 'Mã bị ghim bắt tốt e5. Cùng lúc nó tấn công mã c6 và mở đường chéo cho tượng của bạn đến f7.',
          instruction: 'Bắt tốt ở e5 bằng mã',
          hint: 'Mã ở f3 nhảy vào tốt e5.',
        },
        e4: {
          say: 'Đen đã bắt hậu. Hơn chín điểm, và thua ván cờ trong hai nước. Toàn bộ cái bẫy là vậy: nước tham lam chính là nước thua.',
        },
        e5: {
          say: 'Tượng tự hiến mình ở f7. Vua không bắt được nó vì mã e5 của bạn bảo vệ ô đó.',
          instruction: 'Bắt tốt ở f7 bằng tượng',
          hint: 'Tượng ở c4 ăn tốt f7.',
        },
        e6: {
          say: 'Vua đen chỉ có một nước hợp lệ. Nó lên e7, giữa đám quân của mình, và bị nhốt ở đó.',
        },
        e7: {
          say: 'Quân tấn công thứ ba đến. Mã từ c3 đứng vào d5, và không ai đuổi được nó.',
          instruction: 'Đi mã đến d5',
          hint: 'Mã ở c3 đi hình chữ L đến d5.',
        },
        e8: {
          say: 'Chiếu hết bằng một tượng và hai mã, chống lại một hậu. Vua đen bị phe mình vây kín: hậu chiếm d8, tượng chiếm f8, và ba quân của bạn giữ mọi ô còn lại.',
        },
        e9: {
          say: 'Và biến cứu được tất cả, biến duy nhất: lấy lại mã thay vì bắt hậu. Đen trả quân, giữ được vua, và ván cờ tiếp tục gần như cân bằng. Họ chỉ cần từ chối món quà.',
        },
        e10: {
          say: 'Hai điều cần giữ. Khi quân đối phương bị ghim trước thứ khác không phải vua, nó vẫn đi được: luôn kiểm tra xem nó dọa gì khi rời đi. Và khi ai đó mời bạn một hậu trong khai cuộc, hãy đếm số quân đang nhìn vua bạn trước khi bắt.',
        },
      },
    },
    pieges: {
      title: 'Giăng bẫy và tránh bẫy',
      description:
        'Mười bốn cái bẫy khai cuộc, học từ cả hai phía: bạn giăng bẫy cho đến khi thắng, rồi bạn nhận ra và tránh nó. Mỗi bẫy nằm trong một khai cuộc có người chơi thật, và phần giải thích cho biết bạn phải trả giá gì khi họ không mắc.',
      'piege-fegatello': {
        title: 'Fegatello',
        summary:
          'Hai quân nhắm vào f7, một mã đem thí, và vua đen lộ ra giữa bàn cờ ở nước thứ bảy. Rồi nước duy nhất bác bỏ tất cả.',
        opening: 'Khai cuộc Ý, phòng thủ Hai Mã',
        risk: 'Một mã',
        theme: 'Vua bị kéo ra ngoài',
        caution:
          'Bạn cho một quân để lấy thế tấn công, không phải để lấy quân. Nếu Đen biết cách đỡ Na5, bạn chỉ đơn giản là kém một quân mà không được gì.',
        e1: {
          say: 'Fegatello, tiếng Ý nghĩa là “gan”. Trắng thí một mã ở f7 để kéo vua đen ra. Ta bắt đầu bằng việc giăng bẫy.',
        },
        e2: {
          say: 'Tốt vua, như thường lệ.',
          instruction: 'Đi e4',
        },
        e3: {
          say: 'Mã f3, tấn công e5.',
          instruction: 'Đi mã đến f3',
        },
        e4: {
          say: 'Và tượng đến c4. Nhìn kỹ đường chéo của nó: nó kết thúc ở f7.',
          instruction: 'Đi tượng đến c4',
        },
        e5: {
          say: 'Đen phát triển mã và bỏ qua f7. Chơi được, nhưng phải biết điều gì đến tiếp theo.',
        },
        e6: {
          say: 'Mã g5. Giờ hai quân tấn công f7, và f7 chỉ có vua bảo vệ.',
          instruction: 'Đi mã đến g5',
        },
        e7: {
          say: 'Đen phản công ở trung tâm. Hãy bắt tốt.',
          instruction: 'Bắt ở d5 bằng tốt e',
        },
        e8: {
          say: 'Đó là sai lầm. Bắt lại ở d5 bằng mã khiến f7 không đủ phòng thủ. Cả cái bẫy dựa vào đúng một nước này.',
        },
        e9: {
          say: 'Mã bắt f7. Bạn cho đi một quân, và bạn biết vì sao.',
          instruction: 'Bắt ở f7 bằng mã',
        },
        e10: {
          say: 'Hậu f3. Chiếu, và cùng lúc tấn công mã bị ghim ở d5.',
          instruction: 'Đi hậu đến f3',
        },
        e11: {
          say: 'Vua đen ở giữa bàn cờ ở nước thứ tám, mã d5 bị tấn công hai lần, và Trắng còn mọi quân để phát triển. Đổi một quân lấy chừng đó là quá đủ.',
        },
        e12: {
          say: 'Giờ ta đổi bên. Bạn cầm quân đen, và phải tránh tất cả những điều đó.',
        },
        e13: {
          say: 'Đáp ở trung tâm.',
          instruction: 'Đi e5',
        },
        e14: {
          say: 'Bảo vệ tốt của bạn.',
          instruction: 'Đi mã đến c6',
        },
        e15: {
          say: 'Phát triển mã cánh vua.',
          instruction: 'Đi mã đến f6',
        },
        e16: {
          say: 'Mã đến g5. Câu trả lời duy nhất là đánh vào trung tâm.',
          instruction: 'Đi d5',
          hint: 'Tốt d7 tiến hai ô: tiện đường nó tấn công tượng c4.',
        },
        e17: {
          say: 'Và đây là nước bác bỏ cả cái bẫy: mã a5. Nó tấn công tượng c4 thay vì bắt lại ở d5.',
          instruction: 'Đi mã từ c6 đến a5',
          hint: 'Đừng bắt lại tốt: đó chính là điều Trắng chờ. Hãy nhắm vào tượng.',
        },
        e18: {
          say: 'Tượng phải chạy, f7 giờ chỉ còn một quân tấn công, và tệ nhất thì Đen trả lại tốt d5. Một nước, và Fegatello không còn nữa.',
        },
      },
      'piege-elephant': {
        title: 'Bẫy Con Voi',
        summary:
          'Một tốt trông như sắp rơi, và một hậu đem cho để ăn một quân. Cái bẫy có lợi nhất trong Gambit Hậu.',
        opening: 'Gambit Hậu bị từ chối',
        risk: 'Không gì cả',
        theme: 'Quân phòng thủ quá tải',
        caution:
          'Bạn không khiêu khích gì: bạn chờ Trắng bắt ở d5, một nước họ không có lý do để đi. Đây là cái bẫy để tận dụng, không phải để giăng.',
        e1: {
          say: 'Cái này người ta mắc nhiều hơn là giăng. Bạn cầm quân đen, và bạn sẽ để Trắng bắt một tốt mà họ không bắt được.',
        },
        e2: {
          say: 'Đáp đối xứng.',
          instruction: 'Đi d5',
        },
        e3: {
          say: 'Gambit Hậu. Chống đỡ tốt d5 bằng tốt e.',
          instruction: 'Đi e6',
        },
        e4: {
          say: 'Phát triển mã cánh vua.',
          instruction: 'Đi mã đến f6',
        },
        e5: {
          say: 'Tượng ghim mã f6 của bạn trước hậu. Trắng sẽ tin vào chính cái ghim đó.',
        },
        e6: {
          say: 'Mã từ b8 đến d7. Nó thêm một quân bảo vệ f6, và giăng bẫy.',
          instruction: 'Đi mã từ b8 đến d7',
          hint: 'Mã ở b8 đi đến d7, không phải chỗ nào khác.',
        },
        e7: {
          say: 'Bắt lại bằng tốt e.',
          instruction: 'Bắt ở d5 bằng tốt e6',
        },
        e8: {
          say: 'Đây rồi. Trắng bắt ở d5 vì mã f6 của bạn bị ghim. Có điều nó không thật sự bị ghim: thứ đứng sau nó kém giá trị hơn thứ bạn sắp ăn được.',
        },
        e9: {
          say: 'Bắt mã đó bằng mã f6 của bạn. Đúng, bạn mất hậu.',
          instruction: 'Bắt ở d5 bằng mã f6',
          hint: 'Mã bị ghim vẫn đi được. Làm đi.',
        },
        e10: {
          say: 'Và giờ là nước mà cả cái bẫy nhắm đến: tượng b4, chiếu.',
          instruction: 'Đi tượng từ f8 đến b4',
        },
        e11: {
          say: 'Trắng phải chắn bằng hậu. Bắt nó.',
          instruction: 'Bắt hậu ở d2',
        },
        e12: {
          say: 'Và bạn lấy lại con tượng đang đóng ở ô d8 của mình.',
          instruction: 'Bắt ở d8 bằng vua',
        },
        e13: {
          say: 'Tính lại: bạn cho một hậu và một tượng, bạn lấy một hậu, một mã và một tượng. Hơn một quân, và ván cờ đã thắng. Nhớ bài học chung: ghim trước hậu không cấm đi, nó đòi hỏi phải tính.',
        },
      },
      'piege-kieninger': {
        title: 'Bẫy Kieninger',
        summary:
          'Chiếu hết ngạt ở nước thứ tám, ngay giữa khai cuộc, vì một tốt bị bắt ở cánh mở ra một cột không ai để ý.',
        opening: 'Gambit Budapest',
        risk: 'Một tốt',
        theme: 'Chiếu hết ngạt',
        caution:
          'Budapest cho đi một tốt ở nước thứ hai và không phải lúc nào cũng lấy lại được. Trước cách phòng thủ đúng, bạn chơi một thế hơi kém.',
        e1: {
          say: 'Gambit Budapest, và kiểu chiếu hết khai cuộc đẹp nhất. Bạn cầm quân đen.',
        },
        e2: {
          say: 'Mã f6 trước.',
          instruction: 'Đi mã đến f6',
        },
        e3: {
          say: 'Và giờ là gambit: e5. Bạn mời một tốt để quân mình hoạt động.',
          instruction: 'Đi e5',
        },
        e4: {
          say: 'Mã g4. Nó quay lại đòi tốt e5.',
          instruction: 'Đi mã từ f6 đến g4',
        },
        e5: {
          say: 'Trắng bảo vệ tốt. Đưa thêm quân tấn công thứ hai.',
          instruction: 'Đi mã đến c6',
        },
        e6: {
          say: 'Tượng b4, chiếu. Không phải nước vô ích: nó sẽ buộc Trắng chắn bằng mã b1.',
          instruction: 'Đi tượng đến b4',
        },
        e7: {
          say: 'Hậu e7. Nó chiếm cột e. Hãy nhớ cột này, cả đòn chiếu hết nằm ở đó.',
          instruction: 'Đi hậu đến e7',
        },
        e8: {
          say: 'Trắng tấn công tượng của bạn bằng a3. Một nước tự nhiên, và là sai lầm: họ bận bịu ở cánh trong khi vua vẫn ở trung tâm.',
        },
        e9: {
          say: 'Mặc kệ tượng. Bắt lại tốt e5 bằng mã g4.',
          instruction: 'Bắt ở e5 bằng mã g4',
          hint: 'Quân bắt là mã g4, không phải mã c6.',
        },
        e10: {
          say: 'Trắng bắt tượng. Giờ thì: mã d3. Chiếu hết.',
          instruction: 'Đi mã từ e5 đến d3',
          hint: 'Mã ở e5 nhảy đến d3. Nhìn cột e trước khi nghi ngờ.',
        },
        e11: {
          say: 'Chiếu hết ngạt. Vua không có ô nào: hậu, tượng và mã của nó vây quanh nó. Và tốt e2 không bắt được mã, vì rời e2 sẽ mở cột cho hậu của bạn ở e7.',
        },
      },
      'piege-lasker': {
        title: 'Bẫy Lasker',
        summary:
          'Cái bẫy khai cuộc duy nhất mà phong hậu thì thua còn phong mã thì thắng. Phong cấp thấp, ở nước thứ bảy.',
        opening: 'Gambit Hậu bị từ chối, phản gambit Albin',
        risk: 'Một tốt',
        theme: 'Phong cấp thấp',
        caution:
          'Albin là một gambit: bạn cho một tốt mà không có gì bảo đảm. Bẫy chỉ thành khi Trắng đi nước tự nhiên Bd2 ở nước thứ năm.',
        e1: {
          say: 'Phản gambit Albin. Bạn cầm quân đen, và cuối cùng sẽ phong một tốt thành mã, không phải thành hậu.',
        },
        e2: {
          say: 'Đáp d5.',
          instruction: 'Đi d5',
        },
        e3: {
          say: 'Và Albin: e5.',
          instruction: 'Đi e5',
        },
        e4: {
          say: 'Đẩy tốt d đến d4. Rất khó đuổi nó khỏi đó.',
          instruction: 'Đi d4',
        },
        e5: {
          say: 'Trắng đi e3 để loại tốt d4. Đó là sai lầm: nước đi mở một đường chéo về phía vua của họ.',
        },
        e6: {
          say: 'Tượng b4, chiếu.',
          instruction: 'Đi tượng đến b4',
        },
        e7: {
          say: 'Bắt ở e3 bằng tốt d4.',
          instruction: 'Bắt ở e3',
        },
        e8: {
          say: 'Trắng bắt tượng của bạn và tưởng mình đang ổn. Còn tốt e3 của bạn cách ô phong cấp hai ô, và f2 chỉ có vua giữ.',
        },
        e9: {
          say: 'Bắt ở f2, chiếu.',
          instruction: 'Bắt ở f2 bằng tốt e3',
        },
        e10: {
          say: 'Và giờ là nước mà bài này nói đến: bắt mã ở g1 và phong thành **mã**. Kèm chiếu.',
          instruction: 'Bắt ở g1 và phong thành mã',
          hint: 'Ô g1 có mã trắng. Chọn mã trong bảng phong cấp, không phải hậu.',
        },
        e11: {
          say: 'Xe bắt lại. Tượng g4, chiếu, và hậu trắng mất.',
          instruction: 'Đi tượng đến g4',
        },
        e12: {
          say: 'Vua bị chiếu trên đường chéo, và dù nó làm gì, tượng cũng bắt hậu ở d1. Phong hậu cũng là chiếu, nhưng Trắng sẽ bắt nó và chẳng còn gì. Đó là nước phong cấp thấp duy nhất trong khai cuộc mà bạn cần biết.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Con tàu Noah',
        summary:
          'Ba tốt đen tiến lên, và tượng trắng không còn ô nào. Cái bẫy cổ nhất của khai cuộc Tây Ban Nha.',
        opening: 'Khai cuộc Tây Ban Nha',
        risk: 'Không gì cả',
        theme: 'Quân bị bẫy',
        caution:
          'Cần tượng trắng lùi về b3 và các tốt a, b của bạn tiến lên mà không bị phản công. Không phải ai cũng để bạn làm vậy.',
        e1: {
          say: 'Khai cuộc Tây Ban Nha. Bạn cầm quân đen, và bạn sẽ nhốt tượng trắng bằng tốt. Nó tên là Con tàu Noah vì cái bẫy cổ như trận đại hồng thủy.',
        },
        e2: {
          say: 'Đáp e5.',
          instruction: 'Đi e5',
        },
        e3: {
          say: 'Bảo vệ tốt của bạn.',
          instruction: 'Đi mã đến c6',
        },
        e4: {
          say: 'Tượng b5 tấn công quân bảo vệ e5. Đuổi nó bằng a6.',
          instruction: 'Đi a6',
        },
        e5: {
          say: 'Chống đỡ tốt e5 thêm lần nữa.',
          instruction: 'Đi d6',
        },
        e6: {
          say: 'Trắng mở trung tâm. Đáp b5: tượng đã bắt đầu thiếu ô.',
          instruction: 'Đi b5',
        },
        e7: {
          say: 'Tượng trú ở b3. Nhìn các ô thoát của nó: a2 và c2 do chính tốt của nó chiếm, a4 và c4 sẽ do tốt của bạn giữ. Nó không còn gì.',
        },
        e8: {
          say: 'Đổi ở trung tâm: mã bắt d4.',
          instruction: 'Bắt ở d4 bằng mã',
        },
        e9: {
          say: 'Bắt lại bằng tốt.',
          instruction: 'Bắt ở d4 bằng tốt e5',
        },
        e10: {
          say: 'Đó là sai lầm: hậu bắt lại ở d4 thay vì lo cho tượng. Giờ bạn đuổi nó, và mỗi nước đuổi lại đẩy tốt của bạn về phía tượng.',
        },
        e11: {
          say: 'Tốt c5: nó tấn công hậu.',
          instruction: 'Đi c5',
        },
        e12: {
          say: 'Tượng e6: bạn lại đuổi nó, vừa đuổi vừa phát triển.',
          instruction: 'Đi tượng đến e6',
        },
        e13: {
          say: 'Chắn nước chiếu bằng tượng.',
          instruction: 'Đi tượng đến d7',
        },
        e14: {
          say: 'Và tốt cuối cùng: c4. Tượng b3 đã mắc lưới.',
          instruction: 'Đi c4',
        },
        e15: {
          say: 'Tượng không có ô nào: tốt của nó chặn a2 và c2, tốt của bạn giữ a4 và c4. Nó sẽ mất ở nước sau. Hãy nhớ cơ chế hơn là thứ tự nước đi: tốt có thể bẫy được quân, và tượng lùi về cánh thường là đã mất.',
        },
      },
      'piege-englund': {
        title: 'Bẫy Englund',
        summary:
          'Bạn cho đi một tốt ở nước đầu, và nếu Trắng phát triển tượng một cách tự nhiên, họ bị chiếu hết ở nước thứ tám.',
        opening: 'Gambit Englund',
        risk: 'Một tốt',
        theme: 'Chiếu hết hàng cuối',
        caution:
          'Bẫy này mất ngay một tốt, và người chơi giỏi không trả lại. Nếu họ đi Nc3 ở nước thứ sáu, bạn có thế kém hơn mà không được gì. Hãy để dành cho các ván nhanh.',
        e1: {
          say: 'Trắng mở đầu bằng d4. Gambit Englund đáp lại bằng cách mời ngay một tốt, và giăng một cái bẫy kết thúc bằng chiếu hết.',
        },
        e2: {
          say: 'Đẩy e5. Trắng sẽ bắt, và đó chính là điều ta muốn.',
          instruction: 'Đi e5',
        },
        e3: {
          say: 'Tốt đã mất. Ta không đòi lại: ta tấn công. Mã đến c6, nhắm vào tốt e5.',
          instruction: 'Đi mã đến c6',
        },
        e4: {
          say: 'Họ bảo vệ bằng mã ở f3. Thêm một quân tấn công: hậu đến e7.',
          instruction: 'Đi hậu đến e7',
        },
        e5: {
          say: 'Họ lại bảo vệ bằng tượng ở f4. Giờ hậu đánh ở b4: chiếu, và đánh vào tượng f4 lẫn tốt b2 cùng lúc.',
          instruction: 'Đi hậu đến b4, chiếu',
        },
        e6: {
          say: 'Họ chắn bằng tượng ở d2. Bắt tốt b2: hậu của bạn bước vào trại của họ.',
          instruction: 'Bắt ở b2 bằng hậu',
        },
        e7: {
          say: 'Đây là sai lầm. Tượng đến c3 để tấn công hậu và chặn cột. Trông mạnh đấy. Nhưng thua.',
        },
        e8: {
          say: 'Tượng b4. Bạn ghim tượng c3 trước vua: nó không đi được, và hậu của bạn an toàn.',
          instruction: 'Đi tượng đến b4',
          hint: 'Tượng f8 ra b4, trên đường chéo dẫn đến vua trắng ở e1.',
        },
        e9: {
          say: 'Họ bảo vệ tượng bằng hậu. Cứ bắt.',
          instruction: 'Bắt ở c3 bằng tượng',
        },
        e10: {
          say: 'Họ bắt lại bằng hậu, và ô c1 trống. Hậu c1: chiếu hết.',
          instruction: 'Đi hậu đến c1',
          hint: 'Hàng cuối của Trắng bị chính mã b1 của họ chặn. Xe a1 không đến cứu được.',
        },
        e11: {
          say: 'Nhìn xem vì sao đó là chiếu hết: mã b1 chưa hề đi, và nó chặn chính xe a1 của mình đến c1. Vua không có lối thoát cũng không có quân bảo vệ. Chiếu hết hàng cuối, trong tám nước.',
        },
        e12: {
          say: 'Giờ bạn cầm quân trắng, hậu đen ở b2. Tượng đến c3 thì thua. Có một nước giữ được.',
        },
        e13: {
          say: 'Mã c3. Nó chặn đường chéo giống như tượng, nhưng không thể bị ghim trước vua theo cách chết người đó.',
          instruction: 'Đi mã đến c3',
          hint: 'Phải có một quân nhẹ đến c3. Không phải quân mà bạn nghĩ.',
        },
        e14: {
          say: 'Tượng vẫn đến b4, nhưng ghim không còn chết người: xe a1 của bạn giữ hàng cuối và hậu không bị nhốt. Bạn vẫn hơn một tốt. Bài học chung: khi ai đó mời bạn một tốt rất sớm, nguy hiểm không phải là tốt đó, mà là quân họ mời bạn di chuyển.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Cần câu',
        summary:
          'Bạn treo một mã ở g4 làm mồi, thêm tốt ở h5, và ai cắn câu sẽ bị chiếu hết trên cột h.',
        opening: 'Khai cuộc Tây Ban Nha',
        risk: 'Một mã',
        theme: 'Cột mở hướng vào vua đã nhập thành',
        caution:
          'Nếu Trắng không bắt mã, bạn có một mã treo và một tốt h đã tiến mà không được gì. Bẫy chỉ hiệu nghiệm với người bắt theo phản xạ.',
        e1: {
          say: 'Cần câu: mã đậu ở g4 là mồi, tốt h5 là dây. Ai cắn câu sẽ mở cột h vào chính vua của mình.',
        },
        e2: {
          say: 'Ta bắt đầu bằng một khai cuộc Tây Ban Nha hết sức bình thường. Đáp ở trung tâm.',
          instruction: 'Đi e5',
        },
        e3: {
          say: 'Bảo vệ tốt bằng mã.',
          instruction: 'Đi mã đến c6',
        },
        e4: {
          say: 'Tượng đến b5. Phát triển mã cánh vua.',
          instruction: 'Đi mã đến f6',
        },
        e5: {
          say: 'Trắng nhập thành. Giờ là mồi: mã đến g4. Nó hầu như không dọa gì, và có thể bị tấn công.',
          instruction: 'Đi mã đến g4',
        },
        e6: {
          say: 'Tốt h3 tấn công mã của bạn. Người chơi bình thường sẽ lùi nó. Bạn thì để nó ở đó.',
        },
        e7: {
          say: 'Đẩy h5. Bạn bảo vệ mã một lần, và nhất là chuẩn bị mở cột h.',
          instruction: 'Đi h5',
          hint: 'Tốt h7 đi hai ô. Mã ở nguyên chỗ cũ.',
        },
        e8: {
          say: 'Họ đã bắt mã. Bắt lại bằng tốt h: cột h mở ra, và xe h8 của bạn đã nhìn vào vua của họ.',
          instruction: 'Bắt lại ở g4 bằng tốt h',
        },
        e9: {
          say: 'Mã của họ lùi về e1 để giữ h4. Cứ đưa hậu đến h4.',
          instruction: 'Đi hậu đến h4',
        },
        e10: {
          say: 'Họ đi f3 để đuổi tốt của bạn. Đẩy nó đến g3: nó tấn công h2, ô mà hậu của bạn muốn.',
          instruction: 'Đi g3',
          hint: 'Tốt g4 đi một ô. Nó không bắt gì, nó bảo vệ.',
        },
        e11: {
          say: 'Hậu h2. Tốt g3 bảo vệ nó, vua không bắt được và không có ô nào. Chiếu hết.',
          instruction: 'Đi hậu đến h2',
        },
        e12: {
          say: 'Cơ chế này quan trọng vượt xa cái bẫy này: một tốt bảo vệ ô mà hậu đáp xuống biến một nước chiếu bình thường thành chiếu hết. Ở đây là tốt g3, và nó có được nhờ con mã thí ba nước trước.',
        },
        e13: {
          say: 'Bạn cầm quân trắng. Mã ở g4 bị tấn công và được h5 bảo vệ. Bắt nó là mở cột h của chính mình. Đừng bắt.',
        },
        e14: {
          say: 'Đi d4, ở trung tâm. Bạn mặc kệ mồi và mở thế cờ: luôn là câu trả lời đúng cho một đòn tấn công cánh quá sớm.',
          instruction: 'Đi d4',
          hint: 'Đáp đòn tấn công cánh bằng một nước ở trung tâm.',
        },
        e15: {
          say: 'Mã đi săn ở f2, nhưng đó chỉ là một tốt, và thế của bạn vững. Nhớ quy tắc: đáp đòn tấn công cánh ở trung tâm. Nó đúng cho cả hai phía.',
        },
      },
      'piege-damiano': {
        title: 'Phòng thủ Damiano',
        summary: 'Đen bảo vệ tốt bằng f6. Bạn cho đi một mã và lấy được một xe bốn nước sau.',
        opening: 'Khai cuộc mở',
        risk: 'Không gì cả',
        theme: 'Vua không có ô thoát',
        caution:
          'Đây không phải cái bẫy để giăng: đây là đòn trừng phạt bạn cần biết khi nó xuất hiện. f6 là nước tồi, không phải mồi.',
        e1: {
          say: 'Phòng thủ Damiano không phải phòng thủ, nó là sai lầm. Nhưng dưới 1000 nó phổ biến đến mức bạn phải biết cách trừng phạt.',
        },
        e2: {
          say: 'Tốt vua.',
          instruction: 'Đi e4',
        },
        e3: {
          say: 'Mã f3, tấn công e5.',
          instruction: 'Đi mã đến f3',
        },
        e4: {
          say: 'Và f6 đây. Đen bảo vệ tốt bằng đúng nước duy nhất lấy mất ô f6 của quân mình và mở cho hậu của bạn đường chéo đến e8.',
        },
        e5: {
          say: 'Bắt ở e5 bằng mã. Bạn thí nó, và bạn biết vì sao.',
          instruction: 'Bắt ở e5 bằng mã',
          hint: 'Mã f3 bắt tốt e5. Đúng, nó sẽ bị bắt lại ngay.',
        },
        e6: {
          say: 'Họ đã bắt lại. Hậu h5, chiếu. Vua không có chỗ trốn tốt: tốt đã rời f6 và đường chéo mở toang.',
          instruction: 'Đi hậu đến h5, chiếu',
        },
        e7: {
          say: 'Họ chắn bằng g6. Bắt tốt e5 kèm chiếu, và nhìn đường chéo: hậu của bạn giờ để mắt đến xe h8.',
          instruction: 'Bắt ở e5 bằng hậu',
        },
        e8: {
          say: 'Họ chắn nước chiếu bằng hậu. Bắt xe.',
          instruction: 'Bắt ở h8 bằng hậu',
          hint: 'Hậu ở e5 chạy qua f6 và g7 đến h8.',
        },
        e9: {
          say: 'Tính nhé: bạn cho một mã, bạn lấy hai tốt và một xe. Lời rõ ràng, và thế của Đen tan nát.',
        },
        e10: {
          say: 'Giờ bạn cầm quân đen, và mã vừa bắt ở e5. Bắt lại bằng tốt thì thua. Có một nước giữ được.',
        },
        e11: {
          say: 'Hậu e7. Bạn không bắt lại: bạn tấn công mã, nhắm luôn tốt e4, và vẫn che cho vua.',
          instruction: 'Đi hậu đến e7',
          hint: 'Đừng bắt mã. Hãy tấn công nó.',
        },
        e12: {
          say: 'Mã phải rời đi, và sau đó bạn ăn tốt e4. Bạn vẫn hơi kém, nhưng còn sống. Bài học: khi ai đó dâng một quân gần vua bạn, trước hết hãy tính xem điều gì xảy ra nếu bạn không bắt.',
        },
      },
      'piege-petroff': {
        title: 'Bẫy Petrov',
        summary: 'Đen sao chép nước đi của bạn quá một nước. Chiếu mở, và hậu của họ mất.',
        opening: 'Phòng thủ Petrov',
        risk: 'Không gì cả',
        theme: 'Chiếu mở',
        caution:
          'Đen có một cách phòng thủ đơn giản, ai cũng biết. Đừng trông vào nó trước người thật sự chơi Petrov: đây là bẫy dành cho sự bắt chước, không phải cho lý thuyết.',
        e1: {
          say: 'Petrov: Đen đáp mã bằng mã. Ý tưởng đúng, nhưng sao chép quá một nước thì mất hậu.',
        },
        e2: {
          say: 'Tốt vua.',
          instruction: 'Đi e4',
        },
        e3: {
          say: 'Mã f3. Họ đáp mã f6: họ không bảo vệ tốt của mình, họ tấn công tốt của bạn.',
          instruction: 'Đi mã đến f3',
        },
        e4: {
          say: 'Bắt ở e5. Họ sẽ muốn bắt lại một cách đối xứng.',
          instruction: 'Bắt ở e5 bằng mã',
        },
        e5: {
          say: 'Và họ đã bắt ở e4. Đó là lỗi kinh điển: cả hai mã ở trung tâm, nhưng đến lượt bạn.',
        },
        e6: {
          say: 'Hậu e2. Nó đứng vào cột của vua đen, với mã của bạn ở giữa: đúng điều bạn muốn.',
          instruction: 'Đi hậu đến e2',
          hint: 'Đặt hậu thẳng hàng với vua của họ trên cột e.',
        },
        e7: {
          say: 'Họ lùi mã về f6. Giờ giữa hậu của bạn và vua của họ chỉ còn mã e5. Nếu nó đi, là chiếu.',
        },
        e8: {
          say: 'Mã c6. Chiếu mở, và khi đến nơi mã tấn công hậu của họ.',
          instruction: 'Đi mã đến c6',
          hint: 'Mã e5 rời đi và tấn công hậu d8, đồng thời mở nước chiếu của hậu bạn.',
        },
        e9: {
          say: 'Họ phải đáp nước chiếu. Hậu vẫn đang bị treo.',
          instruction: 'Bắt hậu ở d8',
        },
        e10: {
          say: 'Một hậu đổi một mã. Cơ chế cần nhớ: quân rời đi kèm chiếu có thể đến bất cứ đâu, kể cả ô được bảo vệ.',
        },
        e11: {
          say: 'Bạn cầm quân đen. Mã của bạn ở e4, hậu của họ ở e2, và phía sau là vua bạn. Lùi mã là mất hậu.',
        },
        e12: {
          say: 'Hậu e7. Bạn đặt hậu trước vua: giờ nếu mã của họ rời đi thì không có chiếu mở vào vua, chỉ có đổi hậu.',
          instruction: 'Đi hậu đến e7',
          hint: 'Đừng đi mã. Bảo vệ cột e theo cách khác.',
        },
        e13: {
          say: 'Họ phải lùi, bạn lấy lại tốt, và ván cờ cân bằng. Hãy nhớ: khi quân của bạn bị một hậu ở xa ghim, câu trả lời thường là chen hậu của mình vào giữa, không phải chạy.',
        },
      },
      'piege-mortimer': {
        title: 'Bẫy Mortimer',
        summary: 'Bạn cố ý lùi một mã đã phát triển để mời một tốt. Ai bắt sẽ mất một quân.',
        opening: 'Khai cuộc Tây Ban Nha',
        risk: 'Một tốt và một nhịp',
        theme: 'Tấn công đôi kèm chiếu',
        caution:
          'Lùi mã về e7 xét khách quan là nước tồi: bạn mất một nhịp và chặn tượng của mình. Nếu Trắng từ chối, bạn đơn giản là kém hơn.',
        e1: {
          say: 'Bẫy Mortimer đòi bạn đi một nước xấu xí: lùi một mã đã phát triển, để mời một tốt không bắt được.',
        },
        e2: {
          say: 'Một khai cuộc Tây Ban Nha bình thường. Đáp ở trung tâm.',
          instruction: 'Đi e5',
        },
        e3: {
          say: 'Bảo vệ tốt của bạn.',
          instruction: 'Đi mã đến c6',
        },
        e4: {
          say: 'Tượng đến b5. Phát triển mã cánh vua.',
          instruction: 'Đi mã đến f6',
        },
        e5: {
          say: 'Họ đi d3, êm ả. Nhìn kỹ: ô d2 giờ trống, và đường chéo a5-e1 chạy thẳng đến vua của họ. Cả cái bẫy nằm ở đó.',
        },
        e6: {
          say: 'Lùi mã c6 về e7. Bạn bỏ tốt e5. Đó là cố ý.',
          instruction: 'Đi mã từ c6 đến e7',
          hint: 'Mã lùi là mã c6, không phải mã f6.',
        },
        e7: {
          say: 'Họ đã bắt tốt. Đi c6: bạn tấn công tượng của họ, và nhất là mở đường đến a5 cho hậu.',
          instruction: 'Đi c6',
          hint: 'Tốt c7 đi một ô và tấn công tượng b5.',
        },
        e8: {
          say: 'Tượng lùi về c4, và b5 trống. Hậu a5: chiếu, và nó nhìn mã e5 dọc hàng năm.',
          instruction: 'Đi hậu đến a5, chiếu',
        },
        e9: {
          say: 'Họ chắn bằng mã ở c3. Bắt mã e5.',
          instruction: 'Bắt ở e5 bằng hậu',
        },
        e10: {
          say: 'Một quân đổi một tốt. Nước làm nên tất cả là d3 của họ: không có nó, a5 không phải là chiếu, và cái bẫy không tồn tại.',
        },
        e11: {
          say: 'Bạn cầm quân trắng. Mã đen vừa lùi về e7 và tốt e5 trông như miễn phí. Đừng bắt.',
        },
        e12: {
          say: 'Nhập thành. Bạn mặc kệ tốt có độc và cất vua đi: thứ Đen vừa cho bạn là một nhịp, không phải một tốt.',
          instruction: 'Nhập thành ngắn',
          hint: 'Tốt e5 là mồi. Hãy đi nước vững chắc nhất trong thế cờ.',
        },
        e13: {
          say: 'Vua của bạn an toàn, mã của họ đã mất hai nước, và tốt e5 sẽ rơi sau này với điều kiện tốt. Quy tắc: một tốt được mời bằng nước trông tồi thì gần như luôn có độc.',
        },
      },
      'piege-siberien': {
        title: 'Bẫy Siberia',
        summary:
          'Chống Gambit Smith-Morra, hậu và một mã của bạn gặp nhau ở h2. Chiếu hết đến ở nước thứ mười.',
        opening: 'Sicilia, Gambit Smith-Morra',
        risk: 'Không gì cả: bạn đã hơn một tốt rồi',
        theme: 'Chiếu hết bằng hậu có quân đỡ',
        caution:
          'Bẫy chỉ thành nếu Trắng đi h3 ở nước thứ chín. Ai biết Smith-Morra sẽ đi g3 và bạn không được gì, nhưng bạn vẫn giữ tốt của mình.',
        e1: {
          say: 'Gambit Smith-Morra: Trắng cho một tốt để phát triển. Bẫy Siberia là đòn trừng phạt cho người chơi nó mà không hiểu nó.',
        },
        e2: {
          say: 'Phòng thủ Sicilia.',
          instruction: 'Đi c5',
        },
        e3: {
          say: 'Họ đẩy d4. Bắt đi.',
          instruction: 'Bắt ở d4 bằng tốt c',
        },
        e4: {
          say: 'Và đây là gambit: c3, mời thêm tốt thứ hai để mở đường. Ta nhận.',
        },
        e5: {
          say: 'Bắt ở c3.',
          instruction: 'Bắt ở c3 bằng tốt d',
        },
        e6: {
          say: 'Họ bắt lại bằng mã. Phát triển mã của bạn.',
          instruction: 'Đi mã đến c6',
        },
        e7: {
          say: 'Đi e6. Vững chắc, và mở đường cho tượng cánh vua.',
          instruction: 'Đi e6',
        },
        e8: {
          say: 'Tượng của họ đến c4. Hậu c7: nó đứng trên đường chéo chạy thẳng đến h2, trước vua sắp nhập thành của họ.',
          instruction: 'Đi hậu đến c7',
          hint: 'Hậu ra c7, trên đường chéo c7-h2.',
        },
        e9: {
          say: 'Trắng nhập thành. Phát triển mã cánh vua.',
          instruction: 'Đi mã đến f6',
        },
        e10: {
          say: 'Họ đi hậu e2. Giờ là mồi: mã đến g4. Nó bảo vệ ô h2, nơi hậu của bạn muốn đến.',
          instruction: 'Đi mã đến g4',
          hint: 'Mã f6 nhảy đến g4. Nhìn xem khi đến nơi nó bảo vệ ô nào.',
        },
        e11: {
          say: 'Họ đi h3 để đuổi nó. Đó là sai lầm: tốt rời h2, và hậu của bạn chỉ còn việc đáp xuống đó, miễn là bạn được lợi một nhịp.',
        },
        e12: {
          say: 'Mã d4. Bạn không lùi: bạn tấn công hậu của họ, và được đúng cái nhịp bạn cần.',
          instruction: 'Đi mã từ c6 đến d4',
          hint: 'Mã c6 nhảy đến d4 và tấn công hậu e2.',
        },
        e13: {
          say: 'Họ bắt mã của bạn. Hậu h2: mã g4 bảo vệ nó, vua không bắt được. Chiếu hết.',
          instruction: 'Đi hậu đến h2',
        },
        e14: {
          say: 'Hai quân là đủ, nếu một quân bảo vệ ô mà quân kia đáp xuống. Đó là mô típ có lợi nhất trong cờ vua, và bạn sẽ thấy nó khắp nơi.',
        },
        e15: {
          say: 'Bạn cầm quân trắng. Mã của họ vừa đến g4 và hậu của họ nhắm h2. Nước h3 thua ngay.',
        },
        e16: {
          say: 'Đi g3. Tốt bước vào đường chéo c7-h2: hậu không còn đường, và cái bẫy không còn nữa.',
          instruction: 'Đi g3',
          hint: 'Đừng đuổi mã. Cắt đường chéo của hậu.',
        },
        e17: {
          say: 'Mối đe dọa đã hết và bạn có thể tiếp tục gambit của mình. Hãy nhớ câu trả lời chung: trước một hậu phối hợp với một quân, chặn đường tốt hơn là đuổi quân.',
        },
      },
      'piege-francaise-avance': {
        title: 'Bẫy Pháp Tiến quân',
        summary:
          'Bạn tấn công tốt d4 ba lần. Nếu họ phát triển tượng đến d3, chuỗi tốt sụp đổ và bạn ăn được một tốt.',
        opening: 'Phòng thủ Pháp, biến Tiến quân',
        risk: 'Không gì cả',
        theme: 'Quân phòng thủ quá tải',
        caution:
          'Bẫy này ăn một tốt, không phải một quân. Bù lại nó xuất hiện liên tục, và nước thua Bd3 hoàn toàn tự nhiên.',
        e1: {
          say: 'Biến Tiến quân của phòng thủ Pháp. Trắng khóa trung tâm, và cả ván xoay quanh một tốt duy nhất: tốt d4.',
        },
        e2: {
          say: 'Phòng thủ Pháp bắt đầu bằng e6.',
          instruction: 'Đi e6',
        },
        e3: {
          say: 'Và d5, tranh trung tâm.',
          instruction: 'Đi d5',
        },
        e4: {
          say: 'Họ đẩy e5 và đóng trung tâm. Tốt e5 của họ được d4 bảo vệ, và d4 mới là mục tiêu thật của cả biến.',
        },
        e5: {
          say: 'Tấn công chân chuỗi: c5.',
          instruction: 'Đi c5',
        },
        e6: {
          say: 'Họ bảo vệ bằng c3. Thêm một quân tấn công: mã c6.',
          instruction: 'Đi mã đến c6',
        },
        e7: {
          say: 'Và quân thứ ba: hậu b6. Tốt d4 bị tấn công ba lần và được bảo vệ hai lần.',
          instruction: 'Đi hậu đến b6',
          hint: 'Hậu ra b6, trên đường chéo nhắm vào d4 và f2.',
        },
        e8: {
          say: 'Đây là sai lầm: tượng đến d3. Trông như phát triển quân, nhưng nó chắn mất sự bảo vệ của hậu cho d4, và mã vẫn còn ở b1.',
        },
        e9: {
          say: 'Bắt ở d4.',
          instruction: 'Bắt ở d4 bằng tốt c',
        },
        e10: {
          say: 'Họ bắt lại bằng tốt c. Bắt nữa, bằng mã.',
          instruction: 'Bắt ở d4 bằng mã',
          hint: 'Mã c6 bắt ở d4, dù sẽ bị bắt lại ngay.',
        },
        e11: {
          say: 'Và bạn bắt lại bằng hậu. Nó đứng ở d4 và tiện đường đánh vào tượng d3.',
          instruction: 'Bắt lại ở d4 bằng hậu',
        },
        e12: {
          say: 'Lời gọn một tốt, và tượng của họ vẫn phải đi. Cơ chế: đếm quân tấn công và quân bảo vệ một tốt, rồi ra đòn đúng lúc con số nghiêng về bạn.',
        },
        e13: {
          say: 'Bạn cầm quân trắng. Tốt d4 bị tấn công ba lần. Nước Bd3 mất một tốt. Tìm nước giữ được con số.',
        },
        e14: {
          say: 'Tượng e2. Khiêm tốn, nhưng nó không chiếm ô d3 và không lấy đi quân nào đang bảo vệ d4.',
          instruction: 'Đi tượng đến e2',
          hint: 'Tượng f1 ra quân, nhưng không đến ô trông tích cực nhất.',
        },
        e15: {
          say: 'Con số cân bằng và thế cờ vẫn chơi được. Hãy nhớ: trong cấu trúc đóng, ô tích cực nhất không phải lúc nào cũng đúng; số quân bảo vệ mới quyết định.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Bẫy Gambit Hậu được nhận',
        summary: 'Đen bắt tốt c4 của bạn và cố giữ nó bằng b5. Hai nước sau bạn bắt xe của họ.',
        opening: 'Gambit Hậu được nhận',
        risk: 'Một tốt',
        theme: 'Đường chéo dài mở',
        caution:
          'Bẫy chỉ thành nếu Đen đi b5 rồi bắt lại ở b5 bằng tốt c. Người chơi đúng sẽ trả lại tốt và không có gì xảy ra.',
        e1: {
          say: 'Gambit Hậu: bạn mời tốt c4. Bắt nó thì hoàn toàn được, cố giữ nó thì không.',
        },
        e2: {
          say: 'Ta bắt đầu bằng d4.',
          instruction: 'Đi d4',
        },
        e3: {
          say: 'Và c4, gambit. Họ bắt.',
          instruction: 'Đi c4',
        },
        e4: {
          say: 'Đi e3, êm ả. Bạn chuẩn bị lấy lại tốt bằng tượng, và chờ xem họ có cố giữ nó không.',
          instruction: 'Đi e3',
          hint: 'Một nước tốt khiêm tốn mở đường chéo cho tượng f1.',
        },
        e5: {
          say: 'Và b5 đây. Họ muốn giữ tốt bằng mọi giá. Nhìn hậu quả: ô b7 trống, và đường chéo dài chạy đến xe của họ ở a8.',
        },
        e6: {
          say: 'Nước a4. Bạn tấn công chuỗi tốt từ gốc.',
          instruction: 'Đi a4',
        },
        e7: {
          say: 'Họ bảo vệ bằng c6. Bắt ở b5.',
          instruction: 'Bắt ở b5 bằng tốt a',
        },
        e8: {
          say: 'Họ bắt lại bằng tốt c, và đó là sai lầm quyết định. Ô c6 giờ cũng trống: đường chéo f3-a8 hoàn toàn thông.',
        },
        e9: {
          say: 'Hậu f3. Nó nhìn xe a8 băng qua cả bàn cờ.',
          instruction: 'Đi hậu đến f3',
          hint: 'Hậu ra f3, trên đường chéo qua e4, d5, c6 và b7.',
        },
        e10: {
          say: 'Họ chắn bằng mã ở c6, nhưng không có gì bảo vệ nó. Bắt nó kèm chiếu.',
          instruction: 'Bắt ở c6 bằng hậu',
        },
        e11: {
          say: 'Họ chắn bằng tượng ở d7. Bắt xe.',
          instruction: 'Bắt ở a8 bằng hậu',
        },
        e12: {
          say: 'Một xe đổi một tốt. Bài học đúng cho mọi gambit: vấn đề không phải là tốt bạn đã bắt, mà là loạt nước tốt bạn nghĩ ra để giữ nó.',
        },
        e13: {
          say: 'Bạn cầm quân đen, bạn có tốt c4, và Trắng đi a4. Bảo vệ bằng c6 sẽ mở đường chéo. Có nước tốt hơn nhiều.',
        },
        e14: {
          say: 'Đi e6. Bạn buông tốt và phát triển quân: Gambit Hậu được nhận xưa nay vẫn được chơi như vậy.',
          instruction: 'Đi e6',
          hint: 'Thôi bảo vệ tốt đó. Mở đường cho tượng cánh vua.',
        },
        e15: {
          say: 'Họ lấy lại tốt, thế của bạn lành mạnh, và xe a8 vẫn còn đó. Một tốt trả lại đúng lúc hơn một tốt giữ không đúng lúc.',
        },
      },
      'piege-ecossaise': {
        title: 'Bẫy Scotland',
        summary:
          'Họ đổi ở c6 quá sớm. Hậu của bạn đánh cùng lúc vào f2 và mã, và bạn ra khỏi đó hơn một tốt với vua của họ kẹt ở giữa.',
        opening: 'Khai cuộc Scotland',
        risk: 'Không gì cả',
        theme: 'Hậu tấn công đôi',
        caution:
          'Bẫy này ăn một tốt và lấy đi quyền nhập thành của họ, không phải ăn một quân. Trắng có cách phòng thủ tốt hơn cách trình bày ở đây: cái lợi khiêm tốn, nhưng có thật.',
        e1: {
          say: 'Khai cuộc Scotland mở trung tâm rất sớm. Cả hai bên đều có cơ hội, và nó để lại một ô mong manh: f2.',
        },
        e2: {
          say: 'Đáp ở trung tâm.',
          instruction: 'Đi e5',
        },
        e3: {
          say: 'Bảo vệ tốt của bạn.',
          instruction: 'Đi mã đến c6',
        },
        e4: {
          say: 'Họ đẩy d4, khai cuộc Scotland. Bắt đi.',
          instruction: 'Bắt ở d4 bằng tốt e',
        },
        e5: {
          say: 'Họ bắt lại bằng mã. Tượng c5: nó ra quân và nhắm vào f2, ô yếu nhất trong trại của họ.',
          instruction: 'Đi tượng đến c5',
        },
        e6: {
          say: 'Và đây là sai lầm: họ đổi ở c6. Trông vô hại, nhưng nó bỏ quên việc phòng thủ f2 và để lại một mã không ai bảo vệ.',
        },
        e7: {
          say: 'Hậu f6. Nó tấn công f2 và mã c6 trong một nước.',
          instruction: 'Đi hậu đến f6',
          hint: 'Hậu ra f6: nhìn cột f và hàng sáu.',
        },
        e8: {
          say: 'Họ bảo vệ f2 bằng hậu ở d2. Mã c6 giờ hoàn toàn không được bảo vệ, nhưng có thứ tốt hơn là bắt nó.',
        },
        e9: {
          say: 'Bắt ở f2 kèm chiếu. Bạn cho đi hậu, và bạn biết mình lấy lại được gì.',
          instruction: 'Bắt ở f2 bằng hậu, chiếu',
          hint: 'Hãy đếm những quân sắp mất trước khi đánh giá nước này.',
        },
        e10: {
          say: 'Họ bắt lại. Tượng f2, lại chiếu, và lần này bạn bắt hậu của họ.',
          instruction: 'Bắt ở f2 bằng tượng',
        },
        e11: {
          say: 'Vua bắt lại. Và giờ bạn lấy lại mã ở c6.',
          instruction: 'Bắt ở c6 bằng tốt d',
        },
        e12: {
          say: 'Cộng lại: hơn một tốt, vua của họ ở giữa và không bao giờ nhập thành được nữa. Ít mà cũng nhiều: ở trình độ này, một vua không nhập thành thường tự thua.',
        },
        e13: {
          say: 'Bạn cầm quân trắng, mã ở d4, tượng đen ở c5. Đổi ở c6 là biếu một tốt. Hãy phát triển quân thay vì thế.',
        },
        e14: {
          say: 'Tượng e3. Bạn bảo vệ mã d4, gián tiếp củng cố f2, và đề nghị đổi con tượng làm phiền bạn.',
          instruction: 'Đi tượng đến e3',
          hint: 'Phát triển tượng cánh hậu đồng thời đỡ mã d4.',
        },
        e15: {
          say: 'Hậu đen đến f6, nhưng f2 được giữ và không quân nào bị treo. Hãy nhớ: nước đổi quân để “đơn giản hóa” thường là món quà về nhịp; hãy kiểm tra xem nó thôi bảo vệ cái gì.',
        },
      },
    },
    repertoire: {
      title: 'Hiểu các khai cuộc',
      description:
        'Sáu khai cuộc bạn gặp nhiều nhất, giải thích bằng ý tưởng chứ không bằng biến. Mục tiêu: biết phải làm gì ở nước 8, ngay cả khi đối thủ đi khác sách.',
      italienne: {
        title: 'Khai cuộc Ý',
        summary: 'Cổ nhất, tự nhiên nhất. Mọi quân hướng về trung tâm, không đi vòng.',
        e1: {
          say: 'Khai cuộc Ý là cách phát triển thẳng nhất. Tốt ở trung tâm, mã, tượng. Ba nước, ba nguyên tắc được tôn trọng.',
        },
        e2: {
          say: 'Bắt đầu với tốt vua.',
          instruction: 'Đi e4',
        },
        e3: {
          say: 'Mã f3. Nó tấn công tốt e5 và để mắt đến trung tâm.',
          instruction: 'Đi mã đến f3',
        },
        e4: {
          say: 'Và giờ là nước đi đặt tên cho khai cuộc: tượng c4. Nó nhắm vào f7, ô yếu nhất của phe Đen chừng nào vua chưa nhập thành.',
          instruction: 'Đi tượng đến c4',
          hint: 'Tượng ở f1 đi ra theo đường chéo đến c4.',
        },
        e5: {
          say: 'Đây là thế cờ điển hình. Cả hai bên có một tốt ở trung tâm, một mã và một tượng đã ra. Đó là Giuoco Piano, “ván cờ êm đềm”.',
        },
        e6: {
          say: 'Ý tưởng của Trắng từ đây: nhập thành, đi c3 và d4 để dựng một trung tâm tốt lớn. Ý tưởng của Đen: điều tương tự soi gương, với c6 và d5.',
        },
        e7: {
          say: 'Cái bẫy cần biết: đừng bao giờ đi hậu đến h5 với hy vọng chiếu hết nhanh. Đen đỡ và vừa đuổi hậu vừa phát triển. Bạn mất ba nhịp, họ được ba nhịp.',
        },
      },
      espagnole: {
        title: 'Khai cuộc Tây Ban Nha',
        summary: 'Khai cuộc được chơi nhiều nhất ở trình độ cao nhất suốt một trăm năm mươi năm.',
        e1: {
          say: 'Khởi đầu giống khai cuộc Ý, nhưng tượng đến b5 thay vì c4. Thay đổi nhỏ đó biến đổi cả ván cờ.',
        },
        e2: {
          say: 'Đi tượng đến b5. Nó tấn công mã c6, quân bảo vệ tốt e5.',
          instruction: 'Đi tượng đến b5',
        },
        e3: {
          say: 'Đen hầu như luôn đáp a6 để đuổi tượng. Đó là nước Morphy, và là một câu hỏi: tượng bắt, hay lùi?',
        },
        e4: {
          say: 'Bắt ở c6 làm Đen có tốt chồng nhưng được cặp tượng: đó là biến Đổi quân, dễ chơi và đơn giản. Lùi về a4 giữ sự căng thẳng: đó là biến chính, và mọi nhà vô địch thế giới đều từng chơi.',
        },
        e5: {
          say: 'Ý sâu xa của khai cuộc Tây Ban Nha: mối đe dọa vào c6 không tức thời, vì bắt ngay tốt e5 thì sẽ bị lấy lại ở d4. Đó là áp lực **dài hạn** làm Đen khó chịu suốt hai mươi nước.',
        },
        e6: {
          say: 'Trên hết hãy nhớ điều này: trong khai cuộc Tây Ban Nha, Trắng chơi chậm. c3, d3, Nbd2, Nf1, Ng3: mã đi vòng quanh bàn cờ để tham gia tấn công. Đó gọi là cách chuyển quân kiểu Tây Ban Nha.',
        },
      },
      sicilienne: {
        title: 'Phòng thủ Sicilia',
        summary: 'Câu trả lời hiếu chiến nhất cho 1.e4. Mất cân bằng ngay từ nước đầu.',
        e1: {
          say: 'Trước 1.e4, Sicilia đáp c5. Không phải e5, vốn cho một ván đối xứng, mà là c5, tạo ngay sự mất cân bằng.',
        },
        e2: {
          say: 'Hãy đi c5. Một nước này mở cửa cho hàng nghìn biến, nhưng ý tưởng phía sau luôn là một.',
          instruction: 'Đi tốt đến c5',
        },
        e3: {
          say: 'Vì sao c5 chứ không phải e5? Vì tốt c tấn công d4 mà không chặn đường chéo của tượng đen, và nhất là vì sau khi đổi ở d4, Đen có hai tốt trung tâm chống một.',
        },
        e4: {
          say: 'Sau d4 cxd4, Trắng bắt lại bằng mã. Nhìn cấu trúc: Đen đã đổi một tốt cánh lấy một tốt trung tâm. Đó là cái lợi nhỏ nhưng lâu bền.',
        },
        e5: {
          say: 'Đổi lại, Trắng dẫn trước về phát triển và có cột d mở. Sicilia là một cuộc đánh cược: lợi về cấu trúc đổi lấy thời gian.',
        },
        e6: {
          say: 'Trắng thường tấn công cánh vua, Đen ở cánh hậu dọc cột c. Hai cuộc đua song song, vì thế những ván này rất sắc.',
        },
        e7: {
          say: 'Nếu bạn mới bắt đầu, chỉ cần nhớ: đi c5, d6, Nf6, Nc6, e6, rồi Be7 và nhập thành. Đó là đội hình Scheveningen, và nó trụ được trước mọi thứ.',
        },
      },
      francaise: {
        title: 'Phòng thủ Pháp',
        summary: 'Vững như đá, với một khuyết điểm duy nhất, và một kế hoạch để chữa nó.',
        e1: {
          say: 'Phòng thủ Pháp đáp e6 trước 1.e4. Một nước khiêm tốn, chuẩn bị d5 để tranh trung tâm ngay.',
        },
        e2: {
          say: 'Hãy đi e6. Một nước lặng lẽ, nhưng chuẩn bị câu trả lời thật sự ở nước sau.',
          instruction: 'Đi tốt đến e6',
        },
        e3: {
          say: 'Và giờ là d5, nước đi thật sự của phòng thủ Pháp: Đen tấn công trực diện trung tâm của Trắng.',
          instruction: 'Đi tốt đến d5',
        },
        e4: {
          say: 'Cấu trúc rất vững: hai tốt bảo vệ lẫn nhau. Nhưng nó có một khuyết điểm nổi tiếng: tượng ô sáng bị nhốt sau chính các tốt e6 và d5 của mình.',
        },
        e5: {
          say: 'Người ta gọi nó là “tượng Pháp xấu”. Toàn bộ kế hoạch của Đen là tìm lối ra cho nó: hoặc b6 rồi Ba6, hoặc đẩy f6 để mở đường chéo.',
        },
        e6: {
          say: 'Kế hoạch khác của Đen, lần nào cũng dùng: tấn công chân chuỗi tốt trắng bằng c5. Trong phòng thủ Pháp, c5 sớm muộn gì cũng xuất hiện gần như mọi lần.',
        },
      },
      'gambit-dame': {
        title: 'Gambit Hậu',
        summary: 'Một tốt đem cho mà thật ra không cho. Khai cuộc vững chắc nhất sau 1.d4.',
        e1: {
          say: 'Sau 1.d4 d5, Trắng đi c4. Người ta gọi là gambit, nhưng dùng từ hơi thoáng: tốt không thật sự được cho đi.',
        },
        e2: {
          say: 'Hãy đi c4, tấn công tốt d5 từ bên cạnh. Đó là Gambit Hậu.',
          instruction: 'Đi tốt đến c4',
        },
        e3: {
          say: 'Nếu Đen bắt ở c4, Trắng lấy lại tốt dễ dàng bằng e3 rồi Bxc4. Trong lúc đó họ đã chiếm trung tâm. Vậy bắt không phải là được một tốt, mà là nhường trung tâm.',
        },
        e4: {
          say: 'Câu hỏi thật sự cho Đen là: bảo vệ d5 thế nào? Với e6, đó là Gambit Hậu bị từ chối, vững nhưng nhốt tượng. Với c6, đó là Slav, giữ cho tượng tự do.',
        },
        e5: {
          say: 'Kế hoạch của Trắng trong mọi biến này đều giống nhau: Nc3, Nf3, Bg5 để ghim, e3, Bd3, nhập thành, rồi đẩy e4 đúng lúc để mở trung tâm.',
        },
        e6: {
          say: 'Nhớ nguyên tắc chung của 1.d4: những ván này chậm hơn các ván 1.e4. Bạn chuyển quân, cải thiện vị trí quân, và lợi thế được xây trong hai mươi nước thay vì mười.',
        },
      },
      'est-indienne': {
        title: 'Phòng thủ Ấn Độ cánh vua',
        summary: 'Để đối thủ chiếm trung tâm… rồi phá nó tốt hơn về sau.',
        e1: {
          say: 'Phòng thủ Ấn Độ cánh vua đảo ngược mọi điều ta đã học: Đen cố ý để Trắng chiếm trọn trung tâm.',
        },
        e2: {
          say: 'Mã f6 trước.',
          instruction: 'Đi mã đến f6',
        },
        e3: {
          say: 'Rồi g6, để chuẩn bị fianchetto cho tượng.',
          instruction: 'Đi tốt đến g6',
        },
        e4: {
          say: 'Và tượng đến g7. Nó quét đường chéo dài, thẳng vào trung tâm và cánh hậu của Trắng.',
          instruction: 'Đi tượng đến g7',
        },
        e5: {
          say: 'Ý tưởng là vậy: tượng g7 và mã f6 gây áp lực lên trung tâm trắng từ xa. Đen không chiếm nó, họ nhắm vào nó.',
        },
        e6: {
          say: 'Kế hoạch kinh điển của Đen: nhập thành, đi d6, rồi e5 để đánh vào trung tâm. Nếu Trắng đóng lại bằng d5, Đen tung f5, f4, g5 và tấn công vua. Đó là những ván dữ dội bậc nhất trong cờ vua.',
        },
        e7: {
          say: 'Cẩn thận: đây là khai cuộc khó. Nó đòi hỏi bạn chờ trong khi đối thủ xây dựng, mà không hoảng. Chỉ nên chơi khi bạn đã quen với các thế đóng.',
        },
      },
    },
    ouverture: {
      title: 'Khai cuộc cho tốt',
      description:
        'Ba nguyên tắc là đủ để chơi đàng hoàng mười nước đầu của mọi ván cờ, không cần học thuộc một biến nào.',
      'principes-ouverture': {
        title: 'Ba nguyên tắc',
        summary: 'Trung tâm, phát triển quân, an toàn cho vua. Mọi thứ khác đều từ đó mà ra.',
        e1: {
          say: 'Khai cuộc có ba mục tiêu, và chỉ ba. Chiếm trung tâm. Đưa quân ra. Giữ vua an toàn. Nếu mười nước đầu của bạn phục vụ ba điều đó, bạn đang chơi tốt.',
        },
        e2: {
          say: 'Nguyên tắc thứ nhất: trung tâm. Tiến một tốt trung tâm hai ô. Hãy đi e4.',
          instruction: 'Đi tốt đến e4',
          hint: 'Tốt e2 tiến hai ô.',
        },
        e3: {
          say: 'Tuyệt vời. Tốt này kiểm soát d5 và f5, và mở đường chéo cho tượng lẫn hậu của bạn. Một nước, ba cái lợi.',
        },
        e4: {
          say: 'Nguyên tắc thứ hai: phát triển quân. Đưa một quân nhẹ ra phía trung tâm. Mã đến f3 là nước tự nhiên nhất: nó đã tấn công tốt e5.',
          instruction: 'Đi mã đến f3',
          hint: 'Mã ở g1 nhảy đến f3.',
        },
        e5: {
          say: 'Tiếp tục: đưa tượng ra. Ở c4 nó nhắm vào f7, điểm yếu nhất của phe Đen lúc đầu ván.',
          instruction: 'Đi tượng đến c4',
          hint: 'Tượng ở f1 đi ra theo đường chéo.',
        },
        e6: {
          say: 'Nguyên tắc thứ ba: an toàn. Hai quân cánh vua của bạn đã ra, vậy bạn nhập thành được. Làm ngay đi.',
          instruction: 'Nhập thành ngắn',
          hint: 'Cầm vua và đặt vào g1.',
        },
        e7: {
          say: 'Trong bốn nước, bạn có một tốt ở trung tâm, hai quân đã phát triển và vua an toàn. Đó là một khai cuộc hoàn hảo, mà bạn chẳng phải học thuộc gì.',
        },
      },
      'erreurs-ouverture': {
        title: 'Bốn lỗi kinh điển',
        summary: 'Điều người mới nào cũng làm, và vì sao nó đắt đến thế.',
        e1: {
          say: 'Lỗi thứ nhất: đưa hậu ra quá sớm. Rất hấp dẫn vì nó mạnh. Xem điều gì xảy ra nhé.',
        },
        e2: {
          say: 'Trắng đi hậu đến h5. Nó dọa chiếu hết ở f7, nhưng Đen đỡ dễ dàng, rồi vừa đuổi hậu vừa phát triển quân và được lợi thời gian.',
        },
        e3: {
          say: 'Đen đưa mã ra trong khi phòng thủ. Họ phát triển, Trắng thì không. Mỗi nước đuổi hậu cho Đen lợi một nhịp.',
        },
        e4: {
          say: 'Lỗi thứ hai: đi một quân hai lần trong khai cuộc. Mỗi nước nên đưa ra một quân **mới**. Có tám quân cần phát triển mà chỉ có khoảng mười nước để làm.',
        },
        e5: {
          say: 'Lỗi thứ ba: những nước tốt vô ích ở cánh. a3 và h3 không phát triển gì, không chiếm trung tâm, và làm thế cờ yếu đi một chút. Phí mất hai nước.',
        },
        e6: {
          say: 'Lỗi thứ tư: di chuyển vua. Nó không chỉ ở lại trung tâm mà còn mất hẳn quyền nhập thành. Ván cờ sẽ rất khó chịu.',
        },
        e7: {
          say: 'Chỉ cần nhớ: mỗi nước một quân mới, hướng về trung tâm, và nhập thành trước nước thứ mười. Riêng điều đó giúp bạn tránh tám mươi phần trăm khai cuộc tồi.',
        },
      },
    },
    milieu: {
      title: 'Trung cuộc',
      description: 'Quân đã ra, vua đã an toàn… rồi sao nữa? Cách tìm một kế hoạch thay vì đi bừa.',
      'colonnes-ouvertes': {
        title: 'Cột mở',
        summary: 'Một cột không có tốt là đường cao tốc. Nó thuộc về các xe.',
        e1: {
          say: 'Cột mở là cột không có tốt nào, cả trắng lẫn đen. Ở đây cột d vừa mở: đó là đường vào trại đối phương.',
        },
        e2: {
          say: 'Hãy đặt xe lên đó. Ở trung cuộc cũng như tàn cuộc, xe trên cột mở đáng giá hơn nhiều so với xe bị nhốt sau các tốt của mình.',
          instruction: 'Đi một xe đến d1',
          hint: 'Đưa một xe của bạn đến d1, sau lưng hậu.',
        },
        e3: {
          say: 'Nguyên tắc còn đi xa hơn: hai xe chồng trên cùng một cột mở gần như không thể cản. Và xe đến được hàng bảy sẽ ngốn sạch các tốt ở đó.',
        },
        e4: {
          say: 'Khi không có cột nào mở, hãy tìm một cột **nửa mở**: không có tốt của bạn, nhưng có tốt đối phương. Tốt đó trở thành mục tiêu cố định.',
        },
      },
      'avant-poste': {
        title: 'Tiền đồn',
        summary: 'Một ô ở phía trước nơi không ai đuổi được mã của bạn. Giấc mơ của mọi quân.',
        e1: {
          say: 'Tiền đồn là một ô phía trước trong trại đối phương, được một tốt của bạn bảo vệ, và không tốt đối phương nào còn tấn công được.',
        },
        e2: {
          say: 'Ở đây mã e5 đứng trên tiền đồn: không tốt đen nào đuổi được nó, vì các tốt d và f của Đen đã đi qua hoặc không còn. Nó sẽ ở đó suốt ván.',
        },
        e3: {
          say: 'Một mã trên tiền đồn giữa lòng trại đối phương thường đáng giá bằng một xe. Hãy luôn tìm những ô này: chúng xuất hiện ngay khi đối thủ đẩy tốt.',
        },
      },
      'securite-roi': {
        title: 'An toàn của vua',
        summary: 'Ba tốt còn nguyên trước mặt nó, nếu không đòn tấn công sẽ đến.',
        e1: {
          say: 'Một vua đã nhập thành với ba tốt còn nguyên trước mặt rất khó bị tấn công. Đó là đội hình cần giữ.',
        },
        e2: {
          say: 'Mỗi tốt tiến lên trước mặt vua để lại một điểm yếu vĩnh viễn. Ở đây g6 đã làm yếu các ô f6 và h6, và nhất là đường chéo dài.',
        },
        e3: {
          say: 'Quy tắc đơn giản: chỉ tiến các tốt trước vua khi bị buộc, hoặc để mở cửa thoát. Mỗi lần đẩy là một cánh cửa bạn mở ra.',
        },
        e4: {
          say: 'Và điều ngược lại: khi tấn công một vua, hãy đếm quân phòng thủ của nó. Nếu quân tấn công của bạn nhiều hơn quân phòng thủ quanh nó, hãy tấn công. Nếu không, trước hết hãy cải thiện vị trí quân mình.',
        },
      },
    },
    finale: {
      title: 'Tàn cuộc',
      description:
        'Ít quân, nhiều chính xác. Những ván cân bằng được quyết định ở đây, và phần lớn người chơi câu lạc bộ chưa từng học gì về nó.',
      'roi-actif': {
        title: 'Vua trở thành quân chiến đấu',
        summary: 'Suốt ván nó ẩn nấp. Đến tàn cuộc, nó ra mặt trận.',
        e1: {
          say: 'Khi hậu còn trên bàn cờ, vua phải trốn. Ngay khi hậu biến mất, mọi thứ thay đổi: vua trở thành quân tấn công, mạnh gần bằng mã.',
        },
        e2: {
          say: 'Ở tàn cuộc, phản xạ đầu tiên luôn giống nhau: đưa vua vào trung tâm. Vua ở trung tâm đến được cả hai cánh; vua trong góc luôn đến muộn.',
        },
        e3: {
          say: 'Đưa vua của bạn đi về phía trung tâm.',
          instruction: 'Tiến vua',
          hint: 'Vua bước một ô về phía trung tâm.',
        },
        e4: {
          say: 'Người quên đưa vua vào cuộc ở tàn cuộc sẽ thua những thế hoàn toàn giữ được. Có lẽ đó là lỗi đắt giá nhất từ mức 1200 Elo trở lên.',
        },
      },
      opposition: {
        title: 'Đối vua',
        summary: 'Cuộc đấu giữa hai vua quyết định mọi tàn cuộc tốt.',
        e1: {
          say: 'Hai vua đối diện, cách nhau một ô: đó là đối vua. Và nghịch lý là: ai **phải** đi thì mất thế đối vua, vì buộc phải nhường đường.',
        },
        e2: {
          say: 'Ở đây đến lượt Trắng, vậy Đen nắm thế đối vua. Vua trắng sẽ phải tránh sang bên, và vua đen tiến lên.',
        },
        e3: {
          say: 'Vì thế nó mang tính quyết định. Vua và tốt chống vua: nếu vua phòng thủ giữ được thế đối vua trước tốt, ván cờ hòa. Nếu mất, tốt đi qua.',
        },
        e4: {
          say: 'Kỹ thuật để thắng: đưa **vua** lên trước tốt. Vua mở đường, tốt theo sau. Đẩy tốt trước là lỗi kinh điển biến chiến thắng thành hòa.',
        },
        e5: {
          say: 'Nhớ công thức: trong tàn cuộc tốt, vua đi trước. Luôn luôn.',
        },
      },
      'regle-du-carre': {
        title: 'Quy tắc hình vuông',
        summary: 'Một cái nhìn là biết vua có đuổi kịp tốt hay không.',
        e1: {
          say: 'Tốt của bạn ở a2 muốn phong cấp. Vua đen ở h4 thì ở xa. Nó có đuổi kịp không? Có một mẹo để trả lời trong một giây, không cần đếm.',
        },
        e2: {
          say: 'Vẽ một hình vuông có cạnh đi từ tốt đến ô phong cấp. Ở đây từ a2 đến a8: sáu ô. Vậy hình vuông là sáu nhân sáu, từ a2 đến f8.',
        },
        e3: {
          say: 'Quy tắc: nếu vua đối phương ở **trong** hình vuông đó, hoặc bước vào được, nó đuổi kịp tốt. Nếu nó ở ngoài và đến lượt bạn, tốt đi qua.',
        },
        e4: {
          say: 'Ở đây vua đen ở h4, ngoài hình vuông. Nếu bạn đẩy tốt, nó sẽ không bao giờ đuổi kịp. Một quy tắc hình học, không cần tính.',
        },
        e5: {
          say: 'Cẩn thận: hình vuông nhỏ lại sau mỗi lần đẩy tốt, nhưng tốt xuất phát từ hàng hai có thể tiến hai ô, nên khi đó phải tính hình vuông từ hàng ba.',
        },
      },
      'pion-passe': {
        title: 'Tốt thông',
        summary: 'Không tốt đối phương nào cản được nó nữa. Ở tàn cuộc nó quý như vàng.',
        e1: {
          say: 'Tốt thông là tốt mà không tốt đối phương nào còn cản được: không trên cột của nó, cũng không trên các cột bên cạnh. Nó chỉ còn việc chạy.',
        },
        e2: {
          say: 'Ở tàn cuộc, một tốt thông buộc đối thủ phải dành một quân để canh nó. Đó là lợi thế rất lớn, dù nó không bao giờ phong cấp.',
        },
        e3: {
          say: 'Tốt hơn nữa: tốt thông **được bảo vệ**, có một tốt khác chống đỡ. Đối thủ không bắt được nó, cũng không chặn nó lâu dài bằng vua được.',
        },
        e4: {
          say: 'Và quy tắc Tarrasch, nhất định phải nhớ: chỗ của xe là **phía sau** tốt thông. Sau tốt của bạn để đẩy nó, sau tốt của đối thủ để giữ nó lại.',
        },
      },
      'finales-de-tours': {
        title: 'Tàn cuộc xe',
        summary: 'Philidor để giữ hòa, Lucena để thắng. Hai thế cờ phải thuộc lòng.',
        e1: {
          say: 'Gần một nửa số tàn cuộc là tàn cuộc xe, và hai thế cờ cho bạn phần cốt lõi. Đây là thế thứ nhất, thế Philidor. Bạn phòng thủ với quân đen, kém một tốt. Vua của bạn đứng trước tốt. Xe của bạn giữ hàng ba tính từ phía bạn, ở đây là hàng sáu: vua trắng không tiến lên được.',
        },
        e2: {
          say: 'Trắng chỉ có một cách tiến triển: đẩy tốt. Nhưng giờ vua của họ không còn chỗ nấp phía trước. Đó là tín hiệu: xe của bạn rời hàng sáu và lùi tận cùng để chiếu từ phía sau.',
          instruction: 'Lùi xe về tận cùng',
          hint: 'Xe đi xuống theo cột b, càng xa vua trắng càng tốt: đến b1.',
        },
        e3: {
          say: 'Vua trắng đến gần và dọa chiếu hết ở a8. Đừng hoảng: chiếu từ phía sau.',
          instruction: 'Chiếu trên cột f',
          hint: 'Xe trượt theo hàng một từ b1 đến f1: chiếu vua trắng.',
        },
        e4: {
          say: 'Và cứ tiếp tục: chiếu, chiếu, chiếu. Vua trắng không có chỗ nấp, tốt giờ ở phía trước nên không che được nữa. Nếu nó đi xa để tránh chiếu, tốt sẽ mất. Hòa. Nhớ nhé: xe ở hàng sáu khi tốt chưa đến đó, rồi lùi tận cùng ngay khi nó đến.',
        },
        e5: {
          say: 'Thế thứ hai, thế Lucena. Lần này bạn tấn công với quân trắng. Tốt còn một bước là phong cấp, vua đứng trước nó. Xe của bạn ngăn vua đen vượt cột f. Vấn đề: vua của bạn bị nhốt. Nếu nó bước ra, xe đen sẽ chiếu liên tục.',
        },
        e6: {
          say: 'Lời giải gọi là bắc cầu. Trước khi vua bước ra, đưa xe lên hàng bốn. Sau này nó sẽ là chỗ nấp.',
          instruction: 'Đưa xe lên f4',
          hint: 'Xe đi từ f1 đến f4, vẫn ở trên cột f.',
        },
        e7: {
          say: 'Giờ vua bước ra.',
          instruction: 'Đưa vua ra e7',
          hint: 'Vua đến e7, cạnh tốt của mình, và tốt vẫn được bảo vệ.',
        },
        e8: {
          say: 'Chiếu. Vua của bạn đi zích zắc xuống phía xe mình, không bao giờ rời tốt.',
          instruction: 'Đi vua đến d6',
          hint: 'Ở d6, vua vẫn giữ tốt d7.',
        },
        e9: {
          say: 'Lại chiếu. Zích zắc tiếp tục.',
          instruction: 'Đi vua đến e6',
          hint: 'Ở e6, vua vẫn giữ tốt d7.',
        },
        e10: {
          say: 'Một lần nữa. Chỉ còn một bước.',
          instruction: 'Đi vua đến d5',
          hint: 'Vua đến d5. Ngay phía sau, ô d4 nằm trên hàng của xe bạn.',
        },
        e11: {
          say: 'Vì thế xe đã chờ ở hàng bốn. Hãy đặt nó chắn đường: đó là cây cầu. Được vua bảo vệ, nó chặn đứng các nước chiếu.',
          instruction: 'Đặt xe chắn ở d4',
          hint: 'Xe trượt từ f4 đến d4, giữa vua bạn và xe đen.',
        },
        e12: {
          say: 'Không còn nước chiếu nào: tốt phong cấp. Hãy nhớ hai động tác. Phòng thủ, Philidor: xe ở hàng sáu, rồi lùi tận cùng ngay khi tốt tiến. Tấn công, Lucena: xe lên hàng bốn, rồi vua bước ra, và xe bắc cầu.',
        },
      },
    },
    tactique: {
      title: 'Chiến thuật',
      description:
        'Những mô típ giúp ăn quân. Đây là chương giúp người chơi dưới 1500 tiến bộ nhiều nhất: phần lớn các ván thua vì một trong sáu điều này.',
      'piece-en-prise': {
        title: 'Quân treo',
        summary: 'Nguyên nhân số một khiến người ta thua. Chỉ cần một phản xạ hai giây.',
        e1: {
          say: 'Quân treo là quân bị tấn công mà không ai bảo vệ. Ở đây, tốt đen e5 bị mã tấn công, và không quân đen nào giữ nó.',
        },
        e2: {
          say: 'Bắt đi. Miễn phí đấy.',
          instruction: 'Bắt tốt ở e5',
          hint: 'Mã nhảy từ f3 đến e5.',
        },
        e3: {
          say: 'Đó là phản xạ cần tập. Trước **mỗi** nước, hãy tự hỏi hai câu. Một: đối thủ đang tấn công gì? Hai: họ bỏ quân nào không được bảo vệ?',
        },
        e4: {
          say: 'Dù vậy hãy cẩn thận: ở đây Đen đã bảo vệ tốt bằng mã c6. Bắt lúc này chỉ là đổi quân, không phải món quà. Quân bị tấn công **nhưng được bảo vệ** thì không phải quân treo.',
        },
      },
      fourchette: {
        title: 'Đòn đôi',
        summary: 'Một quân, hai mục tiêu. Không thể cứu tất cả.',
        e1: {
          say: 'Đòn đôi là một quân tấn công hai quân cùng lúc. Mã là nhà vô địch mọi hạng, vì nó nhảy và khó thấy trước.',
        },
        e2: {
          say: 'Nhìn này: nếu mã đến được c7, nó tấn công cùng lúc vua ở e8 và xe ở a8.',
        },
        e3: {
          say: 'Đến lượt bạn. Mã giờ ở b5, cách c7 một bước nhảy. Đặt nó vào ô đó và xem chuyện gì xảy ra với Đen.',
          instruction: 'Đi mã đến c7',
          hint: 'Từ b5 mã nhảy đến c7: chiếu vua, và đánh vào xe cùng lúc.',
        },
        e4: {
          say: 'Vua đen buộc phải đáp lại nước chiếu: không có lựa chọn, và đó là toàn bộ sức mạnh của đòn đôi vào vua. Trong khi tự cứu mình, nó bỏ xe. Bắt xe đi.',
          instruction: 'Bắt xe ở a8',
          hint: 'Mã ở c7 đi ăn xe ở a8.',
        },
        e5: {
          say: 'Còn đây là tình huống kia: đòn đôi mà bạn **phải chịu**. Mã đen c6 cách e5 và d4 một bước nhảy. Mỗi khi mã đối phương đến gần, hãy tìm những ô mà từ đó nó chạm được hai quân của bạn.',
        },
        e6: {
          say: 'Đòn đôi lợi nhất là đòn đánh vào vua: đối thủ **buộc phải** đáp nước chiếu, và quân kia mất. Người ta gọi đó là đòn đôi vào vua.',
        },
      },
      clouage: {
        title: 'Ghim quân',
        summary: 'Một quân kẹt trước quân quý hơn thì không đi được nữa.',
        e1: {
          say: 'Ghim. Một quân kẹt trước quân quý hơn: nếu nó đi, quân kia sẽ mất.',
        },
        e2: {
          say: 'Đi tượng đến g5. Nó nhắm vào mã f6, và ngay sau mã đó là hậu đen ở d8.',
          instruction: 'Đi tượng đến g5',
          hint: 'Tượng ở c1 đi lên theo đường chéo: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Đó là ghim. Mã f6 không đi được nữa nếu không muốn dâng hậu. Nó thành mục tiêu bất động: bạn tấn công bao nhiêu lần tùy ý, nó không thoát.',
        },
        e4: {
          say: 'Có hai loại ghim. Ghim **tương đối**, như mã trước hậu: quân vẫn được phép đi, nhưng giá rất đắt.',
        },
        e5: {
          say: 'Và ghim **tuyệt đối**: khi phía sau là vua. Khi đó quân hoàn toàn không được đi, vì như thế là phạm luật. Ở đây mã c3 bị hậu đen b4 ghim.',
        },
        e6: {
          say: 'Phản xạ cần có: khi quân đối phương bị ghim, hãy tấn công nó thêm lần nữa. Nó không chạy được, và cuối cùng sẽ mất.',
        },
      },
      enfilade: {
        title: 'Xiên',
        summary: 'Ghim theo chiều ngược lại: quân quý ở phía trước, và nó phải đi.',
        e1: {
          say: 'Xiên là ghim đảo ngược: quân quý ở trước, quân kém giá trị hơn ở sau. Bạn tấn công quân trước, nó phải tránh, và bạn bắt quân sau.',
        },
        e2: {
          say: 'Ở đây vua đen ở e8 và xe đen ở d8, cùng một hàng. Một xe trắng đến hàng đó sẽ chiếu vua… và để mắt đến xe phía sau.',
        },
        e3: {
          say: 'Trên một đường thẳng cũng vậy. Xe trắng a1 nhắm xe đen d1, nhưng đứng sau lại là vua trắng. Đây là điều không bao giờ được để xảy ra.',
        },
        e4: {
          say: 'Trong thực tế, hãy tìm đòn xiên mỗi khi hai quân đối phương thẳng hàng: cùng hàng, cùng cột, cùng đường chéo. Hãy tập thói quen kiểm tra điều đó ở mỗi nước.',
        },
      },
      decouverte: {
        title: 'Tấn công mở',
        summary: 'Một quân tránh sang bên và để lộ quân khác. Hai mối đe dọa trong một nước.',
        e1: {
          say: 'Nhìn sự thẳng hàng này: xe trắng ở e1, mã ở e5, và vua đen ở e8. Cả ba trên cột e.',
        },
        e2: {
          say: 'Mã chắn đường của xe. Nhưng nếu nó tránh ra, xe chiếu ngay lập tức. Còn mã đi đâu tùy thích: nó có thể đi bắt gì đó trong khi đối thủ lo nước chiếu.',
        },
        e3: {
          say: 'Đưa mã đến c6: nó tạo nước chiếu mở, đồng thời tấn công từ ô mới.',
          instruction: 'Đi mã đến c6',
          hint: 'Nước mã nào cũng mở cột. Hãy chọn một nước.',
        },
        e4: {
          say: 'Đó là chiến thuật có lợi nhất trong cờ, vì đối thủ chỉ đáp được một mối đe dọa mỗi lần, và chiếu luôn đứng trước.',
        },
        e5: {
          say: 'Đỉnh cao là chiếu đôi: mã chiếu **và** mở đường cho xe chiếu. Khi đó không cách phòng thủ nào được. Không bắt, không chắn: vua phải đi, chỉ thế thôi.',
        },
      },
      'elimination-defenseur': {
        title: 'Loại bỏ quân bảo vệ',
        summary: 'Một quân được bảo vệ kỹ? Hãy bắt đầu bằng việc loại quân canh.',
        e1: {
          say: 'Tốt e5 được mã c6 bảo vệ. Vậy bạn không thể cứ thế mà bắt. Nhưng nếu mã đó biến mất thì sao?',
        },
        e2: {
          say: 'Toàn bộ ý tưởng là vậy: thay vì tấn công mục tiêu, bạn nhắm vào quân bảo vệ nó. Khi quân canh đi rồi, mục tiêu tự rơi.',
        },
        e3: {
          say: 'Vì thế khai cuộc Tây Ban Nha bắt đầu bằng tượng đến b5: nó tấn công mã c6, quân bảo vệ tốt e5. Một mối đe dọa gián tiếp, và nó định hình cả khai cuộc.',
        },
        e4: {
          say: 'Khi một quân đối phương cản đường, đừng cố đập vào nó. Hãy hỏi: ai bảo vệ nó? Rồi tấn công quân đó.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Chiếu, bắt quân, đe dọa',
        summary: 'Thói quen ba câu hỏi giúp tìm ra nước thắng. Dùng nó trước mỗi nước.',
        e1: {
          say: 'Bạn đã biết các mô típ. Cái khó là thấy chúng trong ván cờ, nơi không ai báo trước. Vì thế có thói quen ba từ: **chiếu**, **bắt quân**, **đe dọa**. Theo đúng thứ tự đó, từ nước cưỡng bức nhất đến ít nhất.',
        },
        e2: {
          say: 'Từ thứ nhất: chiếu. Liệt kê hết, kể cả những nước trông ngớ ngẩn. Hậu của bạn có ba: ở b3, ở d5 và ở d8. Ở d8 nó bị bắt. Ở b3 nó chẳng được gì. Còn ở d5?',
          instruction: 'Chiếu bằng nước có lợi',
          hint: 'Ở d5, hậu đánh vào vua g8, và theo đường chéo kia, vào xe a8.',
        },
        e3: {
          say: 'Vua buộc phải tránh. Từ thứ hai: bắt quân. Quân nào bị tấn công mà không được bảo vệ? Xe. Nó là của bạn.',
          instruction: 'Bắt xe ở a8',
          hint: 'Hậu đi lên theo đường chéo từ d5 đến a8.',
        },
        e4: {
          say: 'Thế cờ mới. Lặp lại thói quen. Có nước chiếu không? Không. Có nước bắt không? Cũng không. Còn lại từ thứ ba: đe dọa. Tìm nước tấn công hai thứ cùng lúc. Nhìn tượng và mã đen đứng cạnh nhau trên cùng một hàng.',
        },
        e5: {
          say: 'Một tốt bình thường tấn công được cả hai. Tốt nào, và ở đâu?',
          instruction: 'Dùng tốt tấn công tượng và mã',
          hint: 'Tốt e4 tiến lên e5: nó đánh vào d6 và f6, và tốt d4 bảo vệ nó.',
        },
        e6: {
          say: 'Mã đã thoát. Tượng không thể thoát cùng lúc. Nó là của bạn.',
          instruction: 'Bắt tượng ở d6',
          hint: 'Tốt e5 bắt chéo, ở d6.',
        },
        e7: {
          say: 'Đó là thói quen: chiếu, bắt quân, đe dọa. Của bạn trước, rồi của đối thủ. Lúc đầu thì chậm. Sau vài tuần chỉ mất hai giây, và bạn không còn bỏ sót đòn đôi nào, dù có lợi hay bất lợi cho mình.',
        },
      },
      defendre: {
        title: 'Phòng thủ',
        summary: 'Một quân bị tấn công? Bốn cách đáp, thử lần lượt.',
        e1: {
          say: 'Đối thủ đang dọa điều gì đó. Bạn có bốn cách đáp: bắt quân tấn công, chắn đường, bỏ chạy, hoặc phản công. Thử theo thứ tự đó. Ở đây mã đen c2 chiếu vua bạn và tấn công xe a1.',
        },
        e2: {
          say: 'Câu hỏi thứ nhất: có bắt được quân tấn công không? Nếu vua chạy, xe sẽ mất. Nhưng hậu của bạn chạm tới mã.',
          instruction: 'Bắt mã',
          hint: 'Hậu ở d1 đứng ngay cạnh mã c2.',
        },
        e3: {
          say: 'Cách thứ hai: chắn. Xe đen chiếu bạn dọc hàng một. Bạn không bắt được nó, và vua không có ô nào. Cần đặt một quân ở giữa.',
          instruction: 'Đặt tượng chắn ở f1',
          hint: 'Tượng ở d3 lùi về f1. Nếu xe bắt nó, vua bạn bắt xe.',
        },
        e4: {
          say: 'Cách thứ ba: bỏ chạy. Tốt h6 tấn công tượng g5 của bạn. Tốt đáng giá một điểm: bảo vệ tượng là vô ích, đổi rồi bạn vẫn mất hai điểm. Hãy đưa nó đến chỗ an toàn.',
          instruction: 'Đưa tượng đến chỗ an toàn',
          hint: 'Lùi tượng, ví dụ về h4 hoặc f4, hoặc đổi nó lấy mã f6. Nhưng đừng đến h6: tốt g7 sẽ bắt nó.',
        },
        e5: {
          say: 'Cách thứ tư, đẹp nhất: phản công. Hậu đen tấn công xe a4 của bạn. Bạn có thể đi xe. Nhưng trước hết hãy tìm một mối đe dọa lớn hơn của họ: một nước chiếu đồng thời tấn công thứ khác.',
          instruction: 'Phản công bằng nước chiếu',
          hint: 'Mã nhảy đến f6: chiếu vua, và đánh vào hậu d7.',
        },
        e6: {
          say: 'Vua phải lo nước chiếu. Hậu không kịp bắt xe của bạn. Giờ nó là của bạn.',
          instruction: 'Bắt hậu ở d7',
          hint: 'Mã ở f6 nhảy đến d7.',
        },
        e7: {
          say: 'Nhớ thứ tự: bắt, chắn, chạy, phản công. Và trên hết, hãy thấy mối đe dọa trước khi nó xảy ra. Đó là thói quen của bài trước, hướng về phía đối thủ: trước mỗi nước, hãy tự hỏi họ muốn làm gì.',
        },
      },
      sacrifice: {
        title: 'Thí quân',
        summary: 'Cho đi quân để được thứ tốt hơn: thời gian, đường mở, một vua trơ trọi.',
        e1: {
          say: 'Thí quân là cố ý cho đi quân để được thứ khác: mở một đường, phơi bày vua, lợi ba nhịp phát triển.',
        },
        e2: {
          say: 'Đòn thí kinh điển ở f7: tượng hy sinh để kéo vua đen ra khỏi chỗ trú. Ba điểm đổi một tốt, nhưng vua sẽ phải ra giữa bàn cờ.',
        },
        e3: {
          say: 'Làm sao biết một đòn thí có đúng không? Hãy đếm cái bạn được **bằng số nước**, không phải bằng điểm. Nếu đối thủ mất ba nước để đưa vua về, bạn có ba nước để đưa quân đến.',
        },
        e4: {
          say: 'Quy tắc thận trọng cho người mới: chỉ thí quân khi bạn nhìn được đến cùng. Một đòn thí không giải thích được thì không phải thí quân, mà là mất một quân.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — học, chơi và tiến bộ trong cờ vua',
    ogTitle: 'Le Coup Parfait — cờ vua, cuối cùng cũng được giải thích',
    androidApp: 'Ứng dụng Android',
    privacy: 'Chính sách quyền riêng tư',
    deleteAccount: 'Xóa tài khoản của bạn',
    installDesktop: 'Cài trên máy tính',
    about: 'Giới thiệu',
    admin: 'Quản trị',
    friends: 'Bạn bè',
    analysis: 'Phân tích một ván',
    sharedAnalysis: 'Một ván cờ đã phân tích',
    learn: 'Học',
    debut: 'Chiến thắng đầu tiên',
    debutDesc: 'Chưa từng chơi cờ vua? Các quân, chiếu hết và ván thắng đầu tiên, chỉ vài phút.',
    levelTest: 'Kiểm tra trình độ',
    tier: 'Bậc của bạn',
    principles: 'Nguyên tắc và danh sách kiểm tra',
    career: 'Sự nghiệp',
    leaderboard: 'Bảng xếp hạng',
    community: 'Cộng đồng',
    signIn: 'Đăng nhập',
    correspondence: 'Cờ thư',
    credits: 'Ghi công và giấy phép',
    editor: 'Trình sửa thế cờ',
    train: 'Luyện tập',
    study: 'Nghiên cứu',
    studies: 'Nghiên cứu',
    endgames: 'Tàn cuộc',
    glossary: 'Thuật ngữ',
    playFriend: 'Chơi với ai đó',
    playLichess: 'Với người chơi trên Lichess',
    play: 'Chơi',
    local: 'Cùng màn hình',
    computer: 'Đấu với máy',
    computerDesc: 'Các đối thủ được cân chỉnh, từ nước đi đầu tiên đến đại kiện tướng.',
    liveGame: 'Ván cờ trực tiếp',
    lesson: 'Ván cờ luyện tập',
    watch: 'Xem một ván',
    watchSomeone: 'Ván cờ của {pseudo}',
    forgotten: 'Quên mật khẩu',
    stakes: 'Điều cốt lõi trong khai cuộc',
    openings: 'Khai cuộc',
    more: 'Mọi thứ khác',
    settings: 'Cài đặt',
    puzzles: 'Câu đố',
    rush: 'Puzzle rush',
    duel: 'Đấu câu đố',
    reset: 'Mật khẩu mới',
    stats: 'Thống kê',
    tournament: 'Giải đấu',
    tournaments: 'Giải đấu',
    computerTournament: 'Giải đấu với máy tính',
    verify: 'Xác nhận địa chỉ',
    vision: 'Nhìn bàn cờ',
    lessonNotFound: 'Không tìm thấy bài học',
  },

  crash: {
    title: 'Le Coup Parfait không khởi động được',
    blurb: 'Chính ứng dụng gặp sự cố. Thử lại sẽ tải lại mọi thứ.',
    retry: 'Thử lại',
    reference: 'Mã sự cố:',
  },

  bits: {
    challengeFrom: '{pseudo} thách đấu bạn',
    unrecognisedFormat: 'Không nhận ra định dạng',
    paste: 'Dán',
    asImage: 'Hình ảnh',
    flip: 'Lật',
    clear: 'Làm trống',
    remove: 'Xóa',
    toMove: 'Lượt đi',
    beforeEachMove: 'Trước mỗi nước',
    except: 'Trừ khi',
    syllabus: 'Chương trình',
    refresh: 'Làm mới',
    chapter: 'Chương',
    undo: 'Hoàn tác',
    options: 'Tùy chọn',
    seeMyTier: 'Xem bậc của tôi',
    whichGames: 'Hiện những ván nào',
    watch: 'Xem',
    back: 'Quay lại',
    startPosition: 'Thế cờ ban đầu',
    aNameAndPassword: 'một tên người dùng và một mật khẩu',
    freeNoEmail: 'miễn phí, không bắt buộc email',
    playArrow: 'Chơi →',
    nextMove: 'Nước tiếp',
    toEnd: 'Cuối',
    capturedPieces: 'Quân đã bắt',
    send: 'Gửi',
    goDeeper: 'Tìm hiểu sâu hơn',
    service: 'Dịch vụ',
    load: 'Tải',
    mainNav: 'Điều hướng chính',
    sections: 'Các mục',
    needsAccount: 'cần có tài khoản',
    quickNav: 'Điều hướng nhanh',
    secondaryLinks: 'Liên kết khác',
    erase: 'Xóa',
    invitation: 'Lời mời',
    notification: 'Thông báo',
    giveUp: 'Bỏ cuộc',
    reset: 'Đặt lại',
    analyse: 'Phân tích',
    goPlay: 'Đi chơi',
    deadLinkShort: 'Liên kết không dùng được',
    newRecord: 'Kỷ lục mới!',
    show: 'Hiện',
    hide: 'Ẩn',
  },

  rest: {
    boardFixSquares: 'Cần sửa trên bàn cờ: {cases}.',
    doorLearn: 'Học cờ vua từ con số không',
    doorAnalyse: 'Phân tích một ván',
    doorComputer: 'Chơi với máy tính',
    createAccount: 'Tạo tài khoản',
    community: 'Cộng đồng',
    communityIntro:
      'Những người chơi khác và những gì bạn làm cùng họ: so sánh, gặp lại nhau và xem các ván nói gì về lối chơi của bạn.',
    leaderboardBlurb:
      'Ai chơi ở đây và trình độ nào. Mỗi thể thức thời gian có bảng riêng, câu đố tính riêng.',
    friendsBlurb:
      'Sổ địa chỉ: ai đang trực tuyến, ai thách đấu bạn và liên kết mời cho người chưa có tài khoản.',
    statsBlurb:
      'Các ván nói gì về lối chơi của bạn: khai cuộc kém nhất, thể thức hợp với bạn, giờ bạn chơi dở.',
    serverDown: 'Không kết nối được máy chủ.',
    changeAvatar: 'Đổi ảnh đại diện',
    pickAvatar: 'Chọn ảnh đại diện',
    yourAvatar: 'Ảnh đại diện của bạn',
    subscribeFailed: 'Không lưu được đăng ký.',
    browserRefused: 'Trình duyệt đã từ chối đăng ký.',
    settingNotSaved: 'Cài đặt chưa được lưu.',
    sendFailed: 'Gửi không thành công.',
    requestFailed: 'Yêu cầu thất bại.',
    replayAnswer: 'Nghe lại câu trả lời',
    askPlaceholder: 'Đặt câu hỏi…',
    askAboutPosition: 'Đặt câu hỏi về thế cờ này',
    driverChessnutUsb: 'Chessnut qua cáp',
    driverChessnutUsbModels: 'Air, Air+, Pro (thử nghiệm)',
    driverMillenniumUsb: 'Millennium qua cáp',
    driverMillenniumUsbModels: 'ChessLink qua USB',
    driverPegasusModels: 'phát hiện quân, có đèn LED',
    driverDgtModels: 'e-Board, Smart Board, USB-C (không đèn LED)',
    noBluetooth: 'Trình duyệt này không hỗ trợ Bluetooth.',
    noHid: 'Trình duyệt này không hỗ trợ WebHID.',
    noSerial: 'Trình duyệt này không hỗ trợ Web Serial.',
    noStreams: 'Cổng nối tiếp không cho đọc lẫn ghi.',
    connectFailed: 'Không kết nối được.',
    gattFailed: 'Kết nối GATT thất bại.',
    noCardChosen: 'Chưa chọn bàn cờ.',
    cardDisconnected: 'Bàn cờ đã ngắt kết nối.',
    cardDisconnectedWhy: 'Bàn cờ đã ngắt kết nối: {raison}',
    boardMismatch: 'Bàn cờ không khớp với ván. Hãy đặt lại các quân.',
    levelBeginner: 'Mới chơi',
    levelIntermediate: 'Trung cấp',
    levelAdvanced: 'Nâng cao',
    copyPosition: 'Sao chép thế cờ (Ctrl+Shift+C)',
    positionCopied: 'Đã sao chép thế cờ',
    copyFailed: 'Không thể sao chép',
    clipboardRefused: 'Trình duyệt không cho phép truy cập bộ nhớ tạm.',
    searchPlayer: 'Tìm người chơi…',
    searchPlayerAria: 'Tìm người chơi trong danh bạ',
    nobodyByThatName: 'Không có ai tên như vậy trong danh bạ.',
    whiteToMove: 'Trắng đi',
    blackToMove: 'Đen đi',
    whiteFlagged: 'Hết giờ: Trắng rụng cờ.',
    blackFlagged: 'Hết giờ: Đen rụng cờ.',
    promotionChoice: 'Chọn quân phong cấp',
    chapterDone: 'Đã xong chương',
    wellPlayed: 'Chơi hay lắm',
    hideOpening: 'Ẩn tên khai cuộc',
    hideOpeningTitle: 'Ẩn (bật lại được trong cài đặt)',
    won: 'thắng',
    lost: 'thua',
    drawn: 'hòa',
    noResult: 'không có kết quả',
    white: 'Trắng',
    black: 'Đen',
    rowStart: 'Xem đầu hàng',
    rowNext: 'Xem phần còn lại của hàng',
    maiaDown: 'Không kết nối được với Maia.',
    engineCouldntPlay: 'Máy không đi được. Hãy thử lại hoặc tải lại trang.',
    unreadableResponse: 'Không đọc được phản hồi của nhà cung cấp.',
    noStream: 'Nhà cung cấp không trả về luồng dữ liệu.',
    evalOverTime: 'Diễn biến đánh giá trong ván',
    previousMove: 'Nước trước',
    seeYouSoon: 'Hẹn gặp lại!',
    installApp: 'Cài đặt ứng dụng',
    theOpponent: 'đối thủ',
    theComputer: 'máy tính',
    justNow: 'vừa xong',
    liveServerDown: 'Không kết nối được máy chủ ván cờ. Trong lúc chờ, hãy chơi với máy.',
    explorer: 'Trình khám phá',
    openingExplorer: 'Trình khám phá khai cuộc',
    computerTournament: 'Giải đấu với máy tính',
    today: 'hôm nay,',
    ratingCurveAria: 'Điểm {categorie}: lúc đầu {depart}, hôm nay {arrivee}, qua {parties} ván.',
    askEngineConfirm:
      'Hỏi máy nước đi tốt nhất?\n\nĐối thủ sẽ được báo trong phần trò chuyện của ván.',
  },

  catalog: {
    setMaison: 'Của chúng tôi',
    setMaisonHint: 'Sáu hình khối đặc, nhỏ vẫn rõ.',
    setStauntonHint: 'Chuẩn thi đấu từ năm 1849.',
    setMeridaHint: 'Đường nét rõ, rất dễ đọc khi nhỏ.',
    setAlphaHint: 'Dáng chắc nịch, không chi tiết thừa.',
    setChessnutHint: 'Giản dị và hiện đại.',
    setFantasy: 'Kỳ ảo',
    setFantasyHint: 'Khối chạm khắc, bóng đổ mềm.',
    setCeltic: 'Celtic',
    setCelticHint: 'Hoa văn đan và nét khắc.',
    setSpatial: 'Không gian',
    setSpatialHint: 'Hình khối tương lai có phối cảnh.',
    setRhosHint: 'Màu phẳng, thuộc phạm vi công cộng.',
    setPixelHint: 'Lời chào tới những bàn cờ 8 bit.',
    setLetter: 'Chữ cái',
    setLetterHint: 'Chỉ chữ cái đầu: dễ đọc nhất.',
    boardAurore: 'Cực quang',
    boardNoyer: 'Óc chó',
    boardMarbre: 'Cẩm thạch',
    boardArdoise: 'Đá phiến',
    boardMousse: 'Rêu',
    boardPapier: 'Giấy',
    boardNeon: 'Neon',
    boardSepia: 'Nâu đỏ',
    matIvory: 'Ngà',
    matMarble: 'Cẩm thạch',
    matGlass: 'Thủy tinh',
    colClassic: 'Ngà và gỗ mun',
    colClassicHint: 'Màu của một bộ cờ thi đấu thật.',
    colPure: 'Trắng và đen',
    colPureHint: 'Tương phản tối đa, không thể nhầm.',
    colWood: 'Gỗ phong và óc chó',
    colWoodHint: 'Hai loại gỗ ấm.',
    colMarble: 'Cẩm thạch',
    colMarbleHint: 'Lạnh như đá.',
    colTheme: 'Theo chủ đề',
    colThemeHint: 'Quân cờ lấy màu của bàn cờ.',
    colCustom: 'Tùy chỉnh',
    colCustomHint: 'Tự chọn cả hai màu.',
    careerGate: 'Sự nghiệp cần tài khoản',
    careerGateWhy: 'Mười hai chương và tiến độ được giữ lại: sẽ vô nghĩa nếu nó mất khi đóng thẻ.',
    careerGain1: 'Sao, cấp bậc và thành tích được lưu',
    careerGain2: 'Tiếp tục từ chỗ dừng, trên mọi thiết bị',
    careerGain3: 'Đối thủ theo đúng trình độ của bạn, từng chương một',
    tourneyGate: 'Giải đấu cần tài khoản',
    tourneyGateWhy:
      'Đấu trường ghép cặp người chơi qua nhiều vòng: nó phải tìm được bạn giữa các ván.',
    tourneyGain1: 'Tạo đấu trường và ghi tên người chơi khác',
    tourneyGain2: 'Bảng xếp hạng nối tiếp từ vòng này sang vòng khác',
    tourneyGain3: 'Giải đơn với máy tính, kèm bảng điểm',
    friendsGate: 'Danh sách bạn bè cần tài khoản',
    friendsGateWhy: 'Bạn bè tìm nhau bằng tên người dùng: vì vậy cần có một tên.',
    friendsGain1: 'Thách đấu chỉ với một cú nhấp, không cần liên kết',
    friendsGain2: 'Xem ai đang trực tuyến và ai đang chờ nước đi của bạn',
    friendsGain3: 'Liên kết mời mang tên bạn',
    corrGate: 'Cờ thư cần tài khoản',
    corrGateWhy:
      'Ván cờ kéo dài nhiều ngày phải nhận ra bạn mỗi lần quay lại, nếu không nó mất ngay khi đóng thẻ.',
    corrGain1: 'Nhiều ván cùng lúc, theo nhịp của bạn',
    corrGain2: 'Bộ đếm cho biết ván nào đến lượt bạn',
    corrGain3: 'Không cần để gì mở giữa hai nước đi',
    statsGate: 'Thống kê cần tài khoản',
    statsGateWhy: 'Được tính từ các ván đã lưu: không có tài khoản, ván cờ không thuộc về ai.',
    statsGain1: 'Độ chính xác và Elo ước tính, từng ván một',
    statsGain2: 'Những khai cuộc bạn chơi nhiều nhất và kết quả',
    statsGain3: 'Giai đoạn khiến bạn mất nhiều điểm nhất',
    studiesGate: 'Nghiên cứu cần tài khoản',
    studiesGateWhy: 'Nghiên cứu là của bạn và vẫn còn đó lần sau: cần biết nó thuộc về ai.',
    studiesGain1: 'Các thế cờ có chú giải, được lưu và tiếp tục',
    studiesGain2: 'Các biến được lưu cùng chú giải',
    dailyGate: 'Thử thách trong ngày cần tài khoản',
    dailyGateWhy:
      'Cùng một thế cờ cho mọi người, mỗi ngày một lần: đó là chuỗi, và chuỗi được đếm theo thời gian.',
    dailyGain1: 'Số ngày liên tiếp và kỷ lục của bạn',
    dailyGain2: 'Mục tiêu trong ngày và điểm thưởng',
    dailyGain3: 'Các câu đố thường vẫn tự do và không giới hạn',
  },

  announce: {
    fromTeam: 'Đôi lời từ đội ngũ',
    forYou: 'Tin nhắn cho bạn',
    signed: 'từ {auteur}',
    dismiss: 'Đóng tin nhắn',
  },

  admin: {
    title: 'Quản trị',
    tabTools: 'Công cụ',
    halfMovesGames: '{n} ván',
    announceSend: 'Gửi',
    notFound: 'Trang này không tồn tại',
    tryAgain: 'Hãy thử lại sau giây lát.',
    serverDown: 'Không kết nối được máy chủ.',
    modeComputer: 'Đấu với máy',
    modeTournament: 'Giải đấu',
    modeCorrespondence: 'Cờ thư',
    paceRapid: 'Cờ nhanh',
    paceClassical: 'Cờ tiêu chuẩn',
    puzzles: 'Câu đố',
    statusCheckmate: 'Chiếu hết',
    statusResign: 'Xin thua',
    statusTimeout: 'Hết giờ',
    statusStalemate: 'Hết nước đi',
    filterAll: 'Tất cả',
    filterOnline: 'Trực tuyến',
    actionImpossible: 'Không thể thực hiện.',
    search: 'Tìm',
    online: 'trực tuyến',
    gamesCount: '{n} ván',
    password: 'Mật khẩu',
    onlineMeasure: 'Trực tuyến',
    toFix: 'Cần sửa',
    recentGames: 'Các ván gần nhất',
    white: 'Trắng',
    black: 'Đen',
    deleteGame: 'Xóa ván này',
  },

  parts: {
    avatarChess: 'Cờ vua',
    avatarChessHint: 'Các quân cờ, cho đúng chủ đề.',
    avatarAnimals: 'Động vật',
    avatarAnimalsHint: 'Dễ nhận ra nhất khi thu nhỏ.',
    avatarCreatures: 'Sinh vật',
    avatarCreaturesHint: 'Cho ai thích trí tưởng tượng.',
    avatarNature: 'Thiên nhiên',
    avatarNatureHint: 'Đơn giản, dễ nhìn, khiêm tốn.',
    avatarObjects: 'Đồ vật',
    avatarObjectsHint: 'Một chút cá tính, không cần linh vật.',
    checkmate: 'Chiếu hết',
    gains: 'Được {n} điểm',
    gainsOne: 'Được {n} điểm',
    loses: 'Mất {n} điểm',
    losesOne: 'Mất {n} điểm',
    evenTrade: 'Đổi ngang',
    safeSquare: 'Ô an toàn',
    withCheck: ' · chiếu',
    defaultVoice: 'giọng mặc định',
    systemDefaultVoice: 'giọng mặc định của hệ thống',
    neuralDown: 'Máy chủ giọng nói nơ-ron không phản hồi.',
    engineSlow: 'Động cơ khởi động quá lâu.',
    engineStopped: 'Động cơ đã dừng',
    engineNotStarted: 'Động cơ chưa khởi động',
    analysisCancelled: 'Đã hủy phân tích',
    positionRejected: 'Thế cờ không hợp lệ: động cơ không phân tích được.',
    iaUnreadable: 'Không đọc được phản hồi của nhà cung cấp.',
    iaNoStream: 'Nhà cung cấp không trả về luồng dữ liệu.',
    loading3d: 'Đang tải 3D…',
    iaModelUnavailable:
      'Mô hình này không dùng được với khóa của bạn. Hãy chọn mô hình khác trong danh sách.',
    iaKeyRefused: 'Khóa của bạn bị từ chối. Hãy kiểm tra trong cài đặt.',
    iaOutOfCredit: 'Bạn đã hết hạn mức ở nhà cung cấp này.',
    iaNoSuchModel: 'Nhà cung cấp này không có mô hình đó. Hãy chọn mô hình khác.',
    iaTooMany: 'Quá nhiều yêu cầu liên tiếp. Hãy đợi vài giây.',
    iaUnreachable:
      'Không kết nối được dịch vụ. Nếu nó chạy trên máy bạn, hãy cho phép nó trả lời trang web (biến OLLAMA_ORIGINS với Ollama).',
    iaTimeout: 'Nhà cung cấp phản hồi quá lâu.',
    iaPickModel: 'Hãy chọn mô hình trước.',
    iaEnterKey: 'Hãy nhập khóa trước.',
    iaServerError: 'Nhà cung cấp đang gặp sự cố (lỗi {code}). Hãy thử lại sau giây lát.',
    iaNoProvider: 'Chưa cấu hình nhà cung cấp nào.',
  },

  common: {
    readMore: 'Đọc thêm',
    moveNumber: 'Nước {n}',
    moveNumberLower: 'nước {n}',
    by: 'bởi {nom}',
    assistant: 'Trợ lý',
    evaluation: 'Đánh giá: {valeur}',
    minutes: '{n} phút',
    minutesPlusSeconds: '{min} phút + {s} giây',
    seconds: '{n} giây',
    gamesShort: '{n} v.',
    white: 'Trắng',
    black: 'Đen',
    bullet: 'Bullet',
    blitz: 'Cờ chớp',
    rapid: 'Cờ nhanh',
    classical: 'Cờ tiêu chuẩn',
    correspondence: 'Cờ thư',
    puzzle: 'Câu đố',
    versus: 'với {nom}',
    loading: 'Đang tải…',
    error: 'Lỗi',
    retry: 'Thử lại',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
    close: 'Đóng',
    save: 'Lưu',
    back: 'Quay lại',
    next: 'Tiếp',
    previous: 'Trước',
    copy: 'Sao chép',
    copied: 'Đã sao chép!',
    share: 'Chia sẻ',
    yes: 'Có',
    no: 'Không',
    of: 'trên',
    you: 'Bạn',
    computer: 'Máy',
    guest: 'Khách',
    anonymous: 'Ẩn danh',
  },
}
