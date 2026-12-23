/**
 * Türkçe.
 *
 * La Turquie est l'une des fédérations qui ont le plus grandi ces vingt
 * dernières années, avec un travail scolaire massif : les échecs y sont
 * enseignés à l'école primaire. Traduction complète.
 */

import type { Traduction } from '../dictionary.ts'

export const tr: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'Onu bul. Her seferinde.',
    description:
      'Özgür satranç platformu: sesli anlatımlı dersler, hamle hamle açıklanan analiz, bilgisayara ya da arkadaşlarına karşı oyunlar. Ücretsiz, reklamsız, zorunlu hesap olmadan.',
  },

  nav: {
    restOfSection: '{rubrique} bölümünün devamı',
    home: 'Ana sayfa',
    play: 'Oyna',
    career: 'Kariyer',
    careerHint: 'On iki bölüm: ilk hamleden ilk net galibiyete',
    puzzles: 'Problemler',
    openings: 'Açılışlar',
    endgames: 'Oyun sonları',
    analysis: 'Analiz',
    vision: 'Tahta görüşü',
    glossary: 'Sözlük',
    glossaryIntro:
      'Sade sözlerle açıklanan {n} terim: kurallar, materyal, oyunun evreleri ve koçun oyunlarında tanıyıp adlandırabildiği motifler. {illustres} tanesi tahtada gösterilir: adlarında bir nokta vardır. Her kelimenin sağındaki hoparlör açıklamayı sesli okur.',
    famRegles: 'Kurallar',
    famPieces: 'Taşlar ve materyal',
    famPhases: 'Oyunun evreleri',
    famEvaluation: 'Değerlendirme ve oyun',
    famMotifs: 'Taktik motifler',
    leaderboard: 'Sıralama',
    friends: 'Arkadaşlar',
    editor: 'Düzenleyici',
    studies: 'Etütler',
    settings: 'Tercihler',
    signIn: 'Giriş yap',
    signUp: 'Hesap oluştur',
    signOut: 'Çıkış yap',
    menu: 'Menü',
    community: 'Topluluk',
    tools: 'Araçlar',
    more: 'Daha fazla',
    moreHint: 'Topluluk, araçlar, hesap ve ayarlar',
    account: 'Hesap',
    about: 'Hakkında',
    credits: 'Katkılar ve lisanslar',
    installDesktop: 'Bilgisayara yükle',
    privacy: 'Gizlilik',
    admin: 'Yönetim',
    updatesAvailable: '{n} güncelleme var',
    vsComputer: 'Bilgisayara karşı',
    vsFriend: 'Birine karşı',
    lichess: "Lichess'ten birine karşı",
    localGame: 'Bu ekranda iki kişi',
    correspondence: 'Yazışmalı oyunlarım',
    tournaments: 'Turnuvalar',
    watch: 'Bir oyun izle',
    lessons: 'Rehberli dersler',
    palier: 'Senin seviyen',
    principes: 'İlkeler ve hatırlatma',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Günün meydan okuması',
    analyseGame: 'Bir oyunu analiz et',
    stats: 'İstatistikler',
    myProfile: 'Profilim',
    clock: 'Saat',
    eloCalculator: 'Elo hesaplayıcı',
    draw: 'Kura',
    arbiter: 'Hakemlik notları',
    vsComputerHint: '20 seviye, 7 karakter',
    vsFriendHint: 'bir bağlantı ya da hamle başına günler',
    lichessHint: 'gerçek rakipler, günün her saati',
    localGameHint: 'iki kişi, tek cihaz',
    clockHint: 'gerçek tahtadaki oyunun için saat',
    eloCalculatorHint: 'bir turnuvanın sana kazandırdığı ya da kaybettirdiği',
    drawHint: 'renkler, eşleşmeler, sıra',
    arbiterHint: 'tartışılan kurallar, tek sayfada',
    correspondenceHint: 'sıranın sende olduğu oyunlar',
    tournamentsHint: 'arena: istediğin zaman gelir, istediğin zaman gidersin',
    leaderboardHint: 'burada kim oynuyor ve ne seviyede',
    friendsHint: 'listen ve gelen meydan okumalar',
    statsHint: 'oyunlarının oyununa dair söyledikleri',
    watchHint: 'devam eden oyunlar',
    lessonsHint: '{n} ders, sıfırdan repertuvara',
    palierHint: 'senin seviyende sana puan kaybettiren şeyler',
    principesHint: 'her hamleden önceki hatırlatma ve ilkeler',
    openingsHint: '3810 adlandırılmış açılış',
    endgamesHint: '3568 sınıflandırılmış konum',
    visionHint: 'kareleri bir bakışta tanımak',
    glossaryHint: 'terimler, açıklanmış',
    puzzlesHint: 'taktik, senin seviyende',
    puzzleRushHint: 'olabildiğince çok, süreye karşı',
    puzzleDuel: 'Bulmaca düellosu',
    puzzleDuelHint: 'bir arkadaşa karşı, üç dakikada',
    dailyChallengeHint: 'herkes için aynı konum',
    analyseGameHint: 'hamle hamle, gerekçeleriyle',
    studiesHint: 'notlandırdığın konumlar',
    editorHint: 'bir konum kur',
    levelTest: 'Seviye testi',
    levelTestHint: 'nerede olduğunu öğrenmek için altı dakika',
    progress: 'Geliş',
    listen: 'Programı dinle',
    listenHint: 'sesli okunan dersler',
    groupLearn: 'Öğren',
    groupTrain: 'Çalış',
    groupReference: 'Başvuru',
  },

  home: {
    statsLevels: 'rakip seviyesi, {min} ile {max} Elo arası',
    statsTablebase: 'taş: kusursuz çözülmüş oyun sonları',
    heroTitle: 'Satranç, nihayet açıklanmış hâliyle.',
    heroSubtitle:
      'Sadece hangi hamlenin oynanacağını değil, **neden** oynanacağını da söyleyen bir motor. Sana eşlik eden bir ses. Ve sonsuza dek sıfır ücret.',
    ctaGuest: 'Kayıt olmadan',
    features: {
      coachTitle: 'Konuşan bir antrenör',
      coachBody:
        'Her hamle sesli olarak yorumlanır. Şiş, çatal, koridor matı: tahtanda belirdikleri anda adlarını duyarsın.',
      analysisTitle: 'Açıklamalı analiz',
      analysisBody:
        'Stockfish 19 sunucuda tam güçle çalışır. Her hata sınıflandırılır, en iyi hamle gösterilir — ve en önemlisi, gerekçesi açıkça yazılır.',
      levelsTitle: '20 seviye, 7 karakter',
      levelsBody:
        '320’den 3200 Elo’ya. Üslubu olan rakipler: biri saldırır, biri boğar, üçüncüsü her şeyi feda eder. Antrenman rakibini seç.',
      dataTitle: 'Milyonlarca konum',
      dataBody:
        '3810 adlandırılmış açılış, altı milyon puanlanmış ve etiketlenmiş problem, yedi taşa kadar kusursuz oyun sonları. Hepsi telifsiz.',
      friendsTitle: 'Arkadaşların, tek bağlantıyla',
      friendsBody:
        'Bir oyun oluştur, adresi paylaş, oynayın. Konuk için kayıt yok, reklam yok, sınır yok.',
      freeTitle: '%100 ücretsiz, %100 özgür',
      freeBody:
        'Ücretli özellik yok, izleyici yok, satılan veri yok. Kod AGPL lisanslı: istersen kendi sunucunda çalıştır.',
    },
    badge: '%100 ücretsiz · açık kaynak · reklamsız',
    heroTitleTop: 'Satranç,',
    heroTitleBottom: 'nihayet açıklandı.',
    noSignup: 'Oynamak ya da öğrenmek için kayıt gerekmez.',
    accountBefore: 'Bir hesap —',
    accountLink: 'ücretsiz, bir kullanıcı adı ve bir parola',
    accountAfter: '— günün görevini, serini, her tempo için puanını ve oyun geçmişini ekler.',
    goFurther: 'Daha ileri git',
    statsGames: 'oynanan oyun',
    statsPuzzles: 'mevcut problem',
    statsOpenings: 'kayıtlı açılış',
    startTitle: 'Nereden başlamalı?',
    discoverTitle: 'Satrancı yeni keşfediyorum',
    discoverHint: 'İlk ders · {lecon} · {minutes} dk',
    knowTitle: 'Oynamayı zaten biliyorum',
    knowHint: 'Seviye testi · {n} konum',
    playTitle: 'Sadece oynamak istiyorum',
    playHint: 'Bilgisayara karşı · {n} seviye · hesapsız',
    catalogTitle: 'Yıllarca gelişmeye yetecek kadar',
    dailyNeedsAccount: 'Ücretsiz hesap gerekir — gün serini o tutar',
  },

  opponent: {
    levelBadge: '≈ {elo} · no. {niveau}',
    notFound: 'Rakip bulunamadı',
    metaTitle: '{nom} — yapay rakip',
    all: 'Tüm rakipler',
    galleryIntro:
      '{total} seviyeye yayılmış yedi karakter. Her biri hamleleri kendince değerlendirir; sayfası sayıları ve onu nasıl yeneceğini gösterir.',
    whereYouMeet: 'Nerede karşına çıkar',
    atLevel: '{total} seviyenin {numeros}. seviyesinde, yani {min} Elo.',
    atLevels: '{total} seviyenin {numeros} arasında, yani {min} ile {max} Elo arası.',
    playAgainst: 'Rakip: {nom}, oyna',
    character: 'Karakteri',
    characterHint:
      'Değerlendirmesinin bir hamleye eklediği ya da çıkardığı, piyonun yüzde biri cinsinden. Onu böyle oynatan bu sayıdır.',
    noBias: 'Hiçbir eksende eğilimi yok. Grupta tek böyle olan o, bu yüzden bu kadar zorlu.',
    howToBeat: 'Onu nasıl yenersin',
  },

  credits: {
    title: 'Katkılar ve lisanslar',
    engines: 'Motorlar ve kurallar',
    datasets: 'Veriler',
    assets: 'Grafik ve sesler',
    libraries: 'Kitaplıklar',
    intro:
      'Le Coup Parfait, başkalarının özgür emeği olmasa var olamazdı. Aşağıdakilerin hepsi lisansına uygun kullanılır ve bu sayfa da bunun parçasıdır: bu lisansların birkaçı kaynak gösterilmesini açıkça ister.',
    licenceTitle: "Le Coup Parfait'nin lisansı",
    licenceBefore: "Le Coup Parfait'nin lisansı:",
    licenceStrong: 'GNU Affero General Public License v3 veya sonrası',
    licenceAfter:
      '. Bu seçim rastgele değil: Stockfish GPL lisanslıdır ve onu içeren her eser uyumlu bir lisans almak zorundadır. AGPL, çevrimiçi hizmetler için belirleyici bir madde ekler: değiştirilmiş bir sürümü barındıran, kaynak kodunu yayımlamalıdır.',
    licenceConcretely:
      'Uygulamada: kullanabilir, değiştirebilir, arkadaşların için barındırabilir, yeniden dağıtabilirsin. Tek yükümlülük, sonrakilere de aynı hakkı bırakmak.',
    nonCommercialBefore: 'Şu lisanslı taş takımları:',
    nonCommercialAfter:
      '(ticari olmayan kullanım), ne kadar güzel olsalar da bilerek dışarıda bırakıldı: bu madde özgür dağıtımı olanaksız kılardı.',
    moreAboutProject: 'Proje hakkında daha fazlası',
    by: '{auteur}',
    librariesCount: 'Uygulamada yer alan {n} kitaplık.',
  },

  play: {
    title: 'Oyna',
    vsComputer: 'Bilgisayara karşı',
    vsComputerBlurb: 'Yirmi beş seviye: ilk hamleden büyükustaya.',
    vsFriend: 'Birine karşı',
    vsFriendBlurb: 'Hamle başına on beş saniyeden on dört güne. Bir bağlantı ya da bir arkadaş.',
    localGame: 'Aynı ekranda',
    localBlurb: 'İki oyuncu, tek cihaz.',
    watchGame: 'Bir oyun izle',
    watchBlurb: 'Başkalarının başladığı oyunları canlı takip et, hamle hamle.',
    correspondence: 'Yazışmalı',
    correspondenceShort: 'vaktin oldukça bir hamle, günlere yayılmış',
    correspondenceBlurb:
      'Ne zaman uygunsa bir hamle, günler boyunca. Kimse ekran başında beklemez.',
    arena: 'Arena',
    arenaBlurb:
      'İstediğin zaman girip çıktığın, her oyun bitiminde yeniden eşleştirildiğin bir turnuva.',
    lobbyIntro:
      'Kendi temponda çalışmak için makineye karşı, keyif için bir arkadaşa karşı ya da aynı ekranda iki kişi.',
    vsComputerDetail: '20 seviye · 7 karakter · 100 ile 3200 Elo arası',
    vsFriendDetail: 'Hamle başına 15 saniyeden 14 güne · bir bağlantı ya da bir arkadaş',
    correspondenceDetail: 'Vaktin oldukça bir hamle · hamle başına 1–14 gün',
    localDetail: 'İstersen tahta her hamlede döner',
    arenaDetail: 'İstediğin zaman gel, istediğin zaman git',
    watchDetail: 'Süren oyunlar, hamle hamle',
    opponentsTitle: 'Yapay rakiplerin',
    opponentsHint: 'Her biri gerçekten farklı oynar: hamle seçerken sevdiği şeye yönelir.',
    allPortraits: 'Tüm portreler',
    white: 'beyaz',
    black: 'siyah',
    timeControl: 'Süre',
    start: 'Oyuna başla',
  },

  computer: {
    back: 'Mod seçimine dön',
    intro: '{n} seviye, {p} karakter. Kendinden biraz güçlü bir rakip seç.',
    badFen: 'Bu konum oynanamaz.',
    badFenHint: 'Bir şah eksik olabilir ya da bir taraf zaten şah altındadır. Oyun normal başlar.',
    resume: 'Süren bir oyunun var',
    resumeDetail: 'Rakip {moteur}, seviye {niveau} · {couleur} · {coups} yarım hamle, {depuis}.',
    forget: 'Unut',
    step1: 'Kiminle oynuyorsun?',
    opponentGroup: 'Rakip',
    noneBeaten: 'Henüz yenilen seviye yok. İlkiyle başla — o da seninle birlikte öğreniyor.',
    bestBeaten: 'Yenilen en yüksek seviye:',
    winsOf: '{parties} oyunda {victoires} galibiyet.',
    oneWinOf: '{parties} oyunda {victoires} galibiyet.',
    nextToBeat: 'Sıradaki rakiple oyna: seviye {niveau}',
    playStyle: 'Oyun tarzı',
    styleHuman: 'İnsan (Maia)',
    styleHumanHint: 'Milyonlarca gerçek oyunla eğitilmiş bir ağ',
    styleEngine: 'Motor (Stockfish)',
    styleEngineHint: 'Dünyanın en güçlüsü, seçtiğin seviyeye indirilmiş',
    styleHumanNote: 'Maia, o seviyedeki insanların gerçekten yaptığı hataları yapar.',
    styleEngineNote: 'Stockfish isabetli oynar, sonra birden zayıf bir hamle yapar.',
    styleOutOfRange:
      'Maia, {min} ile {max} Elo arasındaki insan oyunlarından öğrendi ve bunun dışında oynamaz: {niveau}. seviyede Stockfish oynar. Maia ile oynamak için {premier} ile {dernier} arasında bir seviye seç.',
    step2: 'Rengin ve tempo',
    yourColour: 'Rengin',
    colour: 'Renk',
    whiteStarts: 'Beyaz başlar. Öğrenmek için değiştirerek oyna.',
    randomColour: 'Rastgele renk',
    step3: 'Oyun sırasında',
    ratedNeedsAccount: 'Hesap gerekir: puan orada tutulur.',
    ratedHint:
      'Sonuç bu tempodaki puanını günceller. Karşılığında: geri alma yok, ipucu yok, yorum yok.',
    commentaryEach: 'Her hamleyi yorumla',
    commentaryRated: 'Puanlı oyunda kullanılamaz: yorum en iyi hamleyi gösterir.',
    commentaryHint:
      'Hamlenin değeri, en iyi seçenekler ve nedenleri, sesli okunur. Başlangıç için önerilir.',
    commentaryOpponent: 'Rakibi de yorumla',
    commentaryOpponentHint: 'İki kat yorum. Oynamaktan çok bir oyunu incelemek için.',
    summaryRated: 'puanlı oyun',
    summaryCoach: 'koç açık',
    summaryPlain: 'yorumsuz',
    summaryLine: '{adversaire} · ≈ {elo} Elo · {couleur} · {cadence} · {mode}',
    engineLoading: 'Motor yükleniyor…',
    thinking: 'düşünüyor…',
    engineLevel: 'Seviye {niveau}',
    backToGame: 'Oyuna dön',
    continuePlays: 'Devam — sıra {adversaire}',
    reviewingGame: 'Oyunu yeniden izliyorsun. Hiçbir şey silinmez.',
    reviewingMove: 'Oyunu yeniden izliyorsun — hamle {coup}. Hiçbir şey silinmez.',
    shouldHavePlayed:
      '{joue} yerine {conseille} oynanmalıydı — mavi ok o hamleyi önceki konumda gösterir, şimdi oynanacak bir hamle değildir.',
    enginePreferred:
      'Hamlen iyi. Motor az farkla {conseille} hamlesini yeğliyordu — mavi ok onu önceki konumda gösterir, şimdi oynanacak bir hamle değildir.',
    gameOptions: 'Oyun seçenekleri',
    yourMove: 'Senin hamlen',
    advisedMove: 'Önerilen hamle (no. {rang})',
    evaluation: 'Değerlendirme: {score}.',
    expectedLine: 'Beklenen devam: {coups}.',
    engineTop: 'Motor bu derinlikte onu ilk sıraya koyuyor.',
    hintFailed: 'Şu anda ipucu hesaplanamıyor.',
    hintTitle: 'Motora en iyi hamleyi sor',
    undoTitle: 'Son hamleni ve bilgisayarın yanıtını geri alır',
    undoAria: 'Son hamleni geri al',
    backToChapter: '{n}. bölüme dön',
    backToTournament: 'Turnuvaya dön',
    otherSession: 'Başka bir çalışma',
    usedHint: 'ipucu istedin. Puan, kariyer ve günün görevi yok, ama kaybın da yok.',
    usedTakeback: 'hamle geri aldın. Puan, kariyer ve günün görevi yok, ama kaybın da yok.',
    ratedAnnounceFailed: 'bu oyun puanlı olmayacak',
    ratedAnnounceFailedHint:
      'Sunucu duyuruyu kaydedemedi. Oyunun sayılması için geri dön ve yeniden başlat.',
    unratedNoOpponent: 'rakibin açıklanmış puanı yok.',
    unratedUnverifiable:
      'süreyle ya da bilgisayarın çekilmesiyle gelen galibiyet tahtadan okunamaz: doğrulanamaz.',
    unratedSetupPosition: 'oyun başlangıç konumundan başlamadı.',
    unratedNotAnnounced: 'başlamadan önce bildirilmemişti. Ayar ekranından yeniden başlat.',
    unratedMismatch: 'bildirilenle uyuşmuyor: seviye, süre veya renk değişti.',
    unratedTooFast: 'gerçekten oynanmış olamayacak kadar hızlı geçti.',
    unratedTooShort: 'on yarım hamleden kısa.',
    unratedTooSoon: 'dakikada yalnızca bir puanlı oyun.',
    unratedOpponentMoves: 'alınan hamleler sunucunun oynadıkları değil. Oyun geçmişinde kalıyor.',
    ratedServerLost: 'Sunucu yanıt vermiyor. Oyun sürüyor ama puana sayılmayacak.',
    unratedUnavailable: 'puan hizmeti kullanılamıyordu. Oyun arşivlendi.',
    unratedUnknown: 'sunucu saymadı.',
    tcMinutes: '{m} dk',
    tcIncrement: '{m} + {s}',
    tcUnlimited: 'Sınırsız',
    tcHelp3: 'Kişi başı üç dakika, eklemesiz. Refleksler için.',
    tcHelp5: 'Kişi başı beş dakika, eklemesiz.',
    tcHelp5i3: 'Başlangıçta beş dakika, her hamlede üç saniye ek.',
    tcHelp10: 'Kişi başı on dakika: öğrenmek için doğru tempo.',
    tcHelp10i5: 'Başlangıçta on dakika, her hamlede beş saniye ek.',
    tcHelp15i10: 'On beş dakika, hamle başına on saniye: hesaplamaya vakit var.',
    tcHelp30: 'Kişi başı otuz dakika, gerçek bir uzun oyun için.',
    tcHelpNone: 'Saat yok. İstediğin kadar düşün.',
    opponentStrength: '≈ {elo} Elo · seviye {n}/{total}',
    ladderLabel: 'Rakibin seviyesini seç, 1 ile {n} arası',
    ladderCard: 'Seviye {n}, {nom}, yaklaşık {elo} Elo',
    ladderLevel: 'Seviye {n}',
    ladderNameElo: '{nom} · ≈ {elo}',
    ladderBeaten: 'yenildi',
    ladderTier: '“{palier}” basamağı. Seviyeni bilmiyor musun?',
    ladderTest: 'Seviye testi söyler',
    sessionToggle: 'Konulu oturum',
    sessionHint: 'Başta bir konu, sonda nerede çıktığını gösteren bir özet.',
    sessionRated: 'Puanlı oyunda kullanılamaz: oturum bir alıştırmadır.',
    leaveTitle: 'Süren oyundan çıkılsın mı?',
    leaveHint: 'Yeni bir oyun başlatmak için ayarlara dönersin.',
    leaveAction: 'Oyundan çık',
    sessionThemes: '“{palier}” kademesi için temalar',
    ratedSession: 'Temalı çalışmada kullanılamaz: bu bir antrenman.',
    summarySession: '“{theme}” çalışması',
  },

  live: {
    errors: {
      tooFast: 'Aynı anda çok fazla işlem. Biraz bekle.',
      missingSlug: 'Oyun kimliği eksik.',
      linkUsed: 'Bu bağlantı bitmiş bir oyuna ait. Yeni bir oyun oluştur.',
      serverFull: 'Sunucu zaten olabildiğince çok oyun barındırıyor. Birazdan dene.',
      tooManyRooms: 'Çok fazla açık oyunun var. Yenisini açmadan birini bitir.',
      notAPlayer: 'Bu oyunda oyuncu değilsin.',
      notPlaying: 'Oyun sürmüyor.',
      notYourTurn: 'Sıra sende değil.',
      flagged: 'Süre doldu.',
      illegal: 'Geçersiz hamle.',
      unknown: 'Sunucu isteği reddetti.',
    },
    connecting: 'Oyuna bağlanılıyor…',
    gameLabel: 'Oyun {slug}',
    serverDown: 'Oyun sunucusuna ulaşılamıyor',
    serverDownHint:
      'Canlı hizmet yanıt vermiyor. Bu arada bilgisayara karşı oyna: tümüyle tarayıcında çalışır.',
    reconnecting:
      'Bağlantı koptu, yeniden bağlanılıyor. Yerin saklı: yalnızca rakibin beklerse kaybedersin, o da sürenin yarısından önce olmaz.',
    waitingPlayer: 'Bekleniyor…',
    disconnected: 'bağlantı kesildi',
    reviewOver: 'Önceki bir hamleye bakıyorsun. Oyun bitti, acele yok.',
    reviewLive: 'Önceki bir hamleye bakıyorsun. Saat ise işlemeye devam ediyor.',
    backToLive: 'Canlıya dön',
    hintFailed: 'Şu anda ipucu hesaplanamıyor.',
    hintAlreadyTold: 'Rakibinin zaten haberi var. Bir ipucu daha iste.',
    hintWillTell: 'Motordan en iyi hamleyi iste. Rakibine haber verilir.',
    hintAria: 'İpucu iste',
    resignConfirm: 'Oyunu terk etmek istiyor musun?',
    resignAria: 'Oyunu terk et',
    drawOffered: 'Rakibin beraberlik öneriyor.',
    drawOfferedHint: 'Aşağıdan kabul et veya reddet.',
    chat: 'Sohbet',
    chatDialog: 'Oyun sohbeti',
    chatClose: 'Sohbeti kapat',
    chatEmpty: 'Rakibine merhaba de.',
    messageActions: '{nom} adlı kişiyi bildir veya engelle',
    report: 'Bildir',
    reported: 'Bildirildi',
    block: 'Engelle: {nom}',
    reportedToast: 'Mesaj bildirildi. Teşekkürler: yönetici okuyacak.',
    reportFailed: 'Bildirim gönderilemedi. Tekrar dene.',
    blockedToast: '{nom} adlı oyuncunun mesajlarını artık görmeyeceksin.',
    blockedLine: '{nom} engellendi: mesajları gizli.',
    unblock: 'Engeli kaldır',
    chatPlaceholder: 'Mesaj…',
    chatAria: 'Sohbet mesajı',
    chatSend: 'Gönder',
    waitingOpponent: 'Rakibin bekleniyor…',
    waitingOpponentHint: 'Bu sayfanın adresini paylaş. Rakibin gelir gelmez oyun başlar.',
    copyLink: 'Bağlantıyı kopyala',
    coachPanel: 'Koç',
    aboutMove: '{coup} hakkında ·',
  },

  appariement: {
    row: 'Rakip bul',
    rowDetail: 'Şu anda aynı tempoyu arayan biri. Gönderilecek bağlantı yok.',
    rowImpossible: 'Arama gerçek zamanlıdır: dakikalık bir tempo seç.',
    title: 'Rakip bul',
    intro: 'Bir tempo seç: aynısını arayan ilk kişiyle oynarsın.',
    timeControl: 'Aranacak tempo',
    categoryNote: '{categorie}. İkiniz de oturum açtıysanız puanlı, değilse dostluk oyunu.',
    search: 'Ara',
    back: 'Geri',
    searching: 'Rakip aranıyor…',
    searchingHint: '{cadence} için. Bekledikçe kabul edilen puan farkı artar.',
    elapsed: 'Bekleme: {duree}',
    cancel: 'Vazgeç',
    found: 'Rakip bulundu: {pseudo}',
    errors: {
      badTimeControl: 'Bu tempo hızlı eşleşmede yok.',
      queueFull: 'Şu anda çok fazla kişi arıyor. Birazdan yeniden dene.',
      replaced: 'Araman başka bir sekmeye geçti.',
    },
  },

  lichess: {
    title: 'Lichess’te oyna',
    intro: 'Bu tahtadan ayrılmadan gerçek rakipler.',
    blurb: 'Ücretsiz Lichess hesabınla her saat gerçek rakipler.',
    detail: '10–30 dakika · dostluk ya da puanlı',
    link: 'Lichess hesabımı bağla',
    linkHint: 'Lichess ücretsiz ve reklamsızdır. Yalnızca bir kez izin ister.',
    signUp: 'Hesabın yok mu? Oluştur',
    linkedAs: '{pseudo} hesabına bağlı',
    unlink: 'Bağlantıyı kes',
    linkErrors: {
      refusee: 'Erişimi reddettin. Hesabın bağlı değil.',
      echec: 'Bağlama başarısız. Yeniden dene.',
      expiree: 'İzin süresi doldu. Hesabını yeniden bağla.',
      appli: 'Hesabını bağlamak için uygulamayı güncelle.',
    },
    ongoing: 'Süren oyunların',
    stakes: 'Oyunun türü',
    ratedHint: 'Lichess puanına sayılır.',
    noHelp: 'Koç ve ipucu yok: Lichess kuralları böyle.',
    searchErrors: {
      reseau: 'Lichess yanıt vermiyor. Bağlantını kontrol et.',
      attendre: 'Lichess ara istiyor. Bir dakika sonra dene.',
      refus: 'Lichess aramayı reddetti. Süren başka oyunun olabilir.',
      personne: 'Şimdilik kimse yok. Yeniden dene ya da tempoyu değiştir.',
    },
    newSearch: 'Yeni arama',
    notFound: 'Bu oyun burada oynanamaz.',
    firstMove: 'Sıra sende: çabuk oyna',
    reconnecting: 'Lichess’e yeniden bağlanılıyor…',
    moveFailed: 'Hamlen ulaşmadı. Yeniden oyna.',
    actionFailed: 'Lichess kabul etmedi. Yeniden dene.',
    claimWin: 'Galibiyet iste',
    abort: 'Oyunu iptal et',
    aborted: 'Oyun iptal edildi, sonucu yok.',
  },

  friendGame: {
    title: 'Biriyle oyna',
    spectating: 'Bu oyunu izliyorsun. Sohbete yazabilirsin ama oynayamazsın.',
    spectatingWithOthers:
      'Bu oyunu izliyorsun, izleyici: {n}. Sohbete yazabilirsin ama oynayamazsın.',
    introLive: 'Bir süre seç, sonra bağlantı gönder veya kişilerinden birine meydan oku.',
    introDays: '{jours} günde bir hamle. İkinize de hesap gerekir: oyun sizi bekleyebilmeli.',
    introOneDay: 'Günde bir hamle. İkinize de hesap gerekir: oyun sizi bekleyebilmeli.',
    timeControl: 'Süre',
    timeControlHint: '“3 | 2”: başta 3 dakika, her hamlende 2 saniye ek.',
    orOverDays: 'Ya da birkaç güne yayılan',
    daysShort: 'yaz.',
    dayUnit: '{n} g',
    sendLink: 'Oyun bağlantısı gönder',
    sendLinkDetail: 'İstediğin kişiyle oyun. Rakibine hesap gerekmez: tıklar ve oynar.',
    sendLinkImpossible: 'Günlerce süren oyun için listenden birini seçmelisin.',
    inviteSomeone: 'Birini davet et',
    inviteSomeoneDetail: 'Bağlantını gönder: kaydolunca hemen arkadaş olursunuz.',
    signInToChallenge: 'Arkadaşına meydan okumak için giriş yap',
    signInToChallengeDetail: 'Hesapsız da bağlantıyla oynanır ama arkadaş listesi olmaz.',
    yourFriends: 'Arkadaşların',
    nobodyYet: 'henüz kimse yok',
    manageBook: 'Listeyi yönet',
    emptyBookBefore: 'Listen boş. Davet bağlantısını gönder ya da',
    emptyBookLink: 'birini adıyla ara',
    emptyBookAfter: '(zaten hesabı varsa).',
    online: 'çevrimiçi',
    offline: 'çevrimdışı',
    challenge: 'Meydan oku',
    yourColour: 'Rengin',
    colourRandom: 'Rastgele',
    colourWhite: 'Beyaz',
    colourBlack: 'Siyah',
    colourNote: 'Rakibin öbür rengi alır. Oyun açılınca renk değişmez.',
    guestName: 'Adın (isteğe bağlı)',
    guestNameHint: 'Yalnızca rakibin kiminle oynadığını bilsin diye.',
    ratedLabel: 'Puanlı oyun',
    ratedHint: 'İki oyuncunun puanı da güncellenir. İkisine de hesap gerekir.',
    noAccountBefore: 'Hesapsız oynuyorsun: oyun çalışır ama puan sayılmaz ve sonra bulunamaz.',
    noAccountLink: 'Giriş yap ya da hesap oluştur',
    noAccountAfter: '— bir ad, bir parola, hepsi bu.',
    categoryNote:
      'Kategori, kırk hamlelik bir oyunun ne kadar süreceğine bağlıdır: üç dakikanın altı bullet, sekizin altı blitz, yirmi beşin altı hızlı, üstü klasik. Her birinin ayrı puanı vardır.',
    ready: 'Oyun hazır',
    readyHint: 'Bu bağlantıyı rakibine gönder. Açar açmaz oyun başlar.',
    enterGame: 'Oyuna gir',
    rated: 'Puanlı',
    casual: 'Dostluk',
    shareTitle: 'Le Coup Parfait’te bir satranç oyunu',
    shareText: 'Gel, bir oyun oynayalım!',
    inviteTitle: 'Le Coup Parfait’te bana katıl',
    inviteText: 'Gel, benimle satranç oyna.',
    linkCopied: 'Bağlantı kopyalandı',
    linkCopiedHint: 'Rakibine gönder.',
    inviteCopied: 'Davet bağlantısı kopyalandı',
    copyFailed: 'Kopyalanamadı',
    copyFailedHint: 'Bağlantıyı seçip elle kopyala.',
    challengeFailed: 'Meydan okuma başarısız.',
    challengeSent: '{pseudo} için meydan okuma gönderildi.',
    challengeSentHint: 'Yanıt bekleniyor.',
    createFailed: 'Oyun oluşturulamadı.',
    started: 'Oyun başladı.',
    startedHint: 'Renkler kurayla belirlendi.',
    serverUnreachable: 'Sunucuya ulaşılamıyor.',
  },

  board3d: {
    noWebgl: 'Bu tarayıcıda grafik hızlandırma yok. 2B görünüm aynı oyunu oynatır.',
    switchTo2d: "2B'ye geç",
    contextLost: 'Cihazın grafik belleğini geri aldı. Oyun sürüyor, kayıp yok.',
    backTo2d: "2B'ye dön",
  },

  vision: {
    mistakes: '{n} hata',
    mistakesOne: '{n} hata',
    intro:
      'Bir kare söylenir, sen ona tıklarsın. Otuz saniye. “f6”yı bulmak için düşündüğün süre, hesaplamadan çalınır.',
    foundAndAccuracy: 'kare bulundu · %{taux} isabet',
    over: 'Tur bitti.',
    ready: 'Hazır mısın? İlk kare burada görünecek.',
    time: 'Süre',
    found: 'Bulunan',
    record: 'Rekor',
    fromBlack: 'Siyahtan bak',
    fromBlackHint:
      'Başka bir alıştırma, en sık eksik kalanı da bu: kendi tarafını ezbere bilirsin, karşıyı asla.',
    noPenalty:
      'Hata süre götürmez: amaç baskı değil, refleks kazanmak. Otuz saniyede otuz kare hedefle.',
  },

  next: {
    dailyWorth: 'Seviyendeki herkes için aynı; günün {total} puanının {xp} puanı ondan gelir. ',
    careerChapter: 'Kariyer · bölüm {n}',
    someoneWaits: 'Biri seni bekliyor',
    yourTurnAgainst: 'Hamle sırası sende, rakip: {adversaire}',
    opponentOnline: 'Çevrimiçi, tahtanın başında.',
    opponentOffline: 'Bağlantısı koptu ama oyun hâlâ geçerli.',
    playMyMove: 'Hamlemi yap',
    gamesWaiting: '{n} oyun hamleni bekliyor',
    oneGameWaiting: 'Bir oyun hamleni bekliyor',
    correspondenceDetail: 'Yazışmalıda istediğin zaman oynarsın — ama oynarsın.',
    goThere: 'Oraya git',
    gameInProgress: 'Süren oyun',
    gameContinues: 'Oyunun sürüyor, rakip: {adversaire}',
    gameWaitsOpponent: 'Oyunun bir rakip bekliyor',
    thinking: 'Rakibin düşünüyor. Yerin korunuyor.',
    nobodyOpened: 'Bağlantını henüz kimse açmadı.',
    backToBoard: 'Tahtaya dön',
    gameLeftOpen: 'Yarım kalan oyun',
    computerLeftOpen: 'Bilgisayara karşı oyunun açık kaldı',
    halfMovesPlayed: '{n} yarım hamle oynandı. Bıraktığın gibi seni bekliyor.',
    oneHalfMovePlayed: '{n} yarım hamle oynandı. Bıraktığın gibi seni bekliyor.',
    resume: 'Sürdür',
    dailyChallenge: 'Günün görevi',
    onePositionOnly: 'Gece yarısına kadar tek bir konum',
    otherQuestsWait: 'Aşağıda {n} görev daha bekliyor.',
    oneOtherQuestWaits: 'Aşağıda {n} görev daha bekliyor.',
    lastQuest: 'Bugünkü son görevin bu.',
    findTheMove: 'Hamleyi bul',
    aDailyQuest: 'Bir günlük görev',
    pointsOfDay: 'Bugün için {xp} / {total} puan.',
    questsLeft: ' Gece yarısından önce {n} görev daha.',
    lastQuestBefore: ' Gece yarısından önce son görev.',
    careerResumes: 'Yolculuğun kaldığın yerden sürüyor.',
    nothingUrgent: 'Acele yok',
    allUpToDate: 'Her şey tamam',
    allUpToDateDetail: 'Görev çözüldü, bekleyen oyun yok. Geriye oynamanın keyfi kaldı.',
    playAGame: 'Bir oyun oyna',
  },

  local: {
    flipBoard: 'Tahtayı çevir',
    undoLast: 'Son hamleyi geri al',
    gameOver: 'Oyun bitti',
    boardTurning: 'Hamle oynandı: tahta dönüyor…',
    turnTo: 'Sıra: {couleur}',
    toMove: 'Sırası',
    autoFlip: 'Otomatik dönüş',
    autoFlipHint:
      'Tahta her hamleden sonra döner, herkes kendi tarafından görür. Hamleyi görebilmen için bir saniye bekler. Telefon aranızdayken kullanışlı.',
  },

  today: {
    title: 'Bugün',
    pointsAria: 'Bugünün puanları',
  },

  myGames: {
    yourUsernameOn: '{service} kullanıcı adın',
    usernameOn: '{service} kullanıcı adı',
    vsComputer: 'Bilgisayara karşı',
    local: 'Aynı ekranda iki kişi',
    vsSomeone: 'Birine karşı',
    won: 'Kazanıldı',
    lost: 'Kaybedildi',
    title: 'Oyunların',
    hint: 'Burada oynadıkların. Bir tıkla yüklenir, geriye analizi başlatmak kalır.',
    collapse: 'Listeyi daralt',
    versus: 'rakip: {nom}',
    someOpponent: 'bilinmiyor',
    level: '· seviye {n}',
    showOthers: 'Diğer {n} oyunu göster',
  },

  moveReport: {
    analysingProgress: 'analiz {n}/{total}',
    centipawnsLost: '{n} santipiyon kayıp',
    title: 'Hamle kalitesi',
    acplTitle: 'Hamle başına ortalama kayıp, santipiyon olarak: bir piyon yüz eder.',
    hideDetail: 'Ayrıntıyı gizle',
    showDetail: 'Hamle hamle ayrıntıyı göster',
  },

  guided2: {
    foundIt: 'Bulundu: hamle buydu.',
    startPosition: 'Başlangıç konumu. Başlamak için “Sonraki”ye bas.',
    otherSide: 'Tahtayı diğer taraftan gör',
    seeAnswer: 'Cevabı gör',
    endOfGame: 'Oyunun sonu',
    skip: 'Atla',
    next: 'İleri',
  },

  next2: {
    title: 'Şimdi ne olacak?',
    andMistakes: ' ve {n} ciddi hata.',
    andOneMistake: ' ve {n} ciddi hata.',
    noSeriousMistake: ' ciddi hata yok ama isabet de yok.',
    phaseLine: '{phase}: {coups} hamlede %{taux} isabet,{suite}',
    costliestPhase: 'Sana en pahalıya mal olan evre bu.',
    whereItRecurs: 'Bu motifin tekrarlandığı konumlar',
    whatProgresses: 'Seviyende seni ilerleten şeyler',
  },

  guided: {
    lostGround: 'Burada konumun kötüleşti. Sıra sende, daha iyisini bul.',
    tryFirst: 'Oynaman gereken hamleyi doğrudan tahtada oyna.',
    trySecond: 'Bu değil. Rakibin neyle tehdit ettiğine ve neyin korumasız olduğuna bak.',
    tryMore: 'Hâlâ değil: {n} deneme. Görmek istersen cevap hazır.',
  },

  career2: {
    pointsSuffix: 'kariyer puanı',
    pointsAria: 'Kariyer puanı: {n}',
    pointsBefore: '{rang} için {n} puan',
    rankProgress: 'Rütbe içindeki ilerleme',
    lastRank: 'Son rütbe: üstünde bir şey yok.',
    oldScale:
      'Önceki bir ölçekle kaydedilmiş puanlar; yukarıdaki döküm bunları yeniden oluşturamaz.',
    dayPointsNote:
      'Bugün kartındaki “bugünün puanları” başka bir sayaçtır: {total} üzerinden günlük görevlerini sayar ve gece yarısı sıfırlanır.',
    seeCareerMap: 'Kariyer haritasını gör',
    scale:
      'Bir ders {lecon}, bir kariyer problemi {puzzle}, bir düello galibiyeti {victoire} değerindedir. Biten bölüm {chapitre}, ayrıca yıldız başına {etoile} getirir; yıldızlar da {sansAide} başarınca kazanılır.',
    noHelp: 'yardımsız',
    xpLines: {
      lecon: 'yapılan ders',
      leconOne: 'yapılan ders',
      puzzle: 'çözülen problem',
      puzzleOne: 'çözülen problem',
      victoire: 'düello galibiyeti',
      victoireOne: 'düello galibiyeti',
      chapitre: 'biten bölüm',
      chapitreOne: 'biten bölüm',
      etoile: 'kazanılan yıldız',
      etoileOne: 'kazanılan yıldız',
    },
    steps: {
      lecon: 'Ders',
      leconDetail: 'İki ila beş dakika, tahtada',
      puzzles: 'Antrenman',
      puzzlesDetail: 'Tema üzerine {n} problem',
      puzzlesDetailOne: 'Tema üzerine {n} problem',
      duel: 'Düello',
      duelDetail: 'Kazanılacak {n} galibiyet',
      duelDetailOne: 'Kazanılacak {n} galibiyet',
      bilan: 'Değerlendirme',
    },
    nextLesson: 'Derse başla',
    nextPuzzles: 'Problemlere geç',
    morePuzzles: '{n} problem daha',
    morePuzzlesOne: '{n} problem daha',
    nextDuel: 'Rakiple karşılaş',
    moreDuel: 'Bir galibiyet daha',
    pointsTowards: '{rang} için {acquis} / {requis} puan',
    maxRank: 'En yüksek rütbeye ulaşıldı',
    pointsWord: 'puan',
    newRank: 'Yeni rütbe: {rang}',
    starsOutOf3: '{n}/3 yıldız',
    starsOutOf3One: '{n}/3 yıldız',
  },

  moves: {
    start: 'Baş',
    previous: 'Önceki hamle',
    stopPlayback: 'Oynatmayı durdur',
    playThrough: 'Oyunu oynat',
    playThroughLong: 'Oyunu hamle hamle oynat',
    list: 'Hamle listesi',
    empty: 'Oynanan hamleler burada görünecek.',
    reviewGroup: 'Hamleleri incele',
    firstMove: 'İlk hamle (Home)',
    previousArrow: 'Önceki hamle (sol ok)',
    nextArrow: 'Sonraki hamle (sağ ok)',
    lastMove: 'Son hamle (End)',
  },

  gate: {
    stillFree:
      'Oynamak, öğrenmek, problem çözmek ve oyunlarını analiz etmek tamamen serbest, hiçbir şey açmadan. Hesap ücretsiz: bir kullanıcı adı, bir şifre; e-posta isteğe bağlı.',
    lookAnyway: 'Yine de bak',
  },

  appli: {
    title: 'Android uygulaması',
    intro: 'Le Coup Parfait telefonunda: ana ekranda bir simge, tam ekran, tarayıcı açmak yok.',
    download: 'Uygulamayı indir',
    fileLine: 'Sürüm {version} · Android için APK dosyası',
    installTitle: 'Kurulum',
    step1:
      'Android telefonunda “Uygulamayı indir”e dokun. Tarayıcı bu tür dosyaların zararlı olabileceğini söylerse indirmeyi onayla.',
    step2:
      'le-coup-parfait.apk dosyasını indirme bildiriminden ya da Dosyalar uygulamasında İndirilenler’den aç.',
    step3:
      'İlk seferde Android, Play Store’dan gelmeyen uygulamaları engeller: “Ayarlar”a dokun, “Bu kaynaktan izin ver”i aç, sonra geri dön.',
    step4: '“Yükle”ye dokun. At, ana ekranında belirir.',
    fromComputer: 'Bilgisayarda mısın? Bu sayfayı telefonunda aç.',
    iphone:
      'iPhone ya da iPad’de yüklenecek dosya yok: siteyi Safari’de paylaş düğmesi, sonra “Ana Ekrana Ekle” ile ekle.',
    updatesTitle: 'Güncellemeler',
    updatesContent:
      'İçerik kendiliğinden güncellenir: uygulama canlı siteyi gösterir, her yenilik aynı anda gelir.',
    updatesShell:
      'Uygulamanın kendisi daha seyrek değişir. Yeni sürüm çıkınca sana önerir ve eskisinin üstüne kurulur: hesabın, oyunların ve tercihlerin kalır.',
    notificationsTitle: 'Bildirimler',
    notificationsInApp:
      'Uygulama seni telefondaki diğerleri gibi uyarır: oyun daveti, arkadaşlık isteği, yazışmalı hamle, günün bulmacası. Tercihler’de Bildirimler sekmesinden aç.',
    yourApp: 'Uygulaman',
    installedVersion: 'Sürüm {version}',
    upToDate: 'Güncel',
    newVersion: '{version} sürümü hazır.',
    update: 'Güncelle',
    auto: 'Otomatik güncelleme',
    updatesByPlay: 'Güncellemeler öbür uygulamaların gibi Play Store’dan gelir.',
    autoHint:
      'Yeni sürüm çıkınca uygulama onu kendisi indirir ve kurulumu açar. Android her zaman onayını ister.',
    stepAuthorize:
      '“Le Coup Parfait”nin uygulama yüklemesine izin ver, sonra buraya dön: güncelleme kendiliğinden sürer.',
    stepDownload: 'Güncelleme indiriliyor…',
    stepDownloadPercent: 'Güncelleme indiriliyor… %{pourcentage}',
    stepInstaller: 'Güncellemeyi Android penceresinde onayla.',
    stepError: 'Güncelleme indirilemedi. Bağlantını kontrol et, sonra yeniden dene.',
    signInTitle: 'Bu telefonda haberdar ol',
    signInBlurb:
      'Uygulamada giriş yap: davetleri, yazışmalı hamleleri ve günün bulmacası hatırlatmasını alabilirsin.',
    bannerTitle: 'Uygulamanın yeni sürümü',
    bannerBlurb: '{version} sürümü bunun üstüne kurulur: hesabın ve oyunların kalır.',
  },

  suppressionCompte: {
    title: 'Hesabını sil',
    intro: 'Bu kalıcıdır: geri dönüşü yok.',
    erased:
      'Silinenler: e-posta adresin, parolan, ilerlemen, analizlerin ve etütlerin, arkadaşların, meydan okumaların, bildirimlerin, puanın ve geçmişi.',
    kept: 'Kalanlar: oyunların, anonim bir adla (joueur-…), çünkü rakiplerine de aittir. İçlerinde artık hesabını gösteren bir şey yoktur.',
    password: 'Parolan',
    confirmName: 'Onaylamak için kullanıcı adını yaz: {pseudo}',
    button: 'Hesabımı kalıcı olarak sil',
    done: 'Hesabın silindi. Hoşça kal!',
    signedOut: 'Önce giriş yap: silme, parolanla onaylanır.',
    admin:
      'Yönetici hesabı buradan silinemez: adı yetki verir ve onu sonra alan kişi bu yetkileri de almış olur.',
    forgot: 'Parolanı mı unuttun? Önce kurtar, sonra buraya dön.',
    link: 'Hesabımı sil',
  },

  confidentialite: {
    title: 'Gizlilik politikası',
    intro:
      'Le Coup Parfait senin hakkında ne biliyor, neden, ne kadar süreyle ve hepsi nasıl silinir. Reklam yok, ziyaretçi ölçümü yok, satış yok: burada bunların hiçbiri yok.',
    updated: 'Güncelleme: {date}',
    whoTitle: 'Kim sorumlu',
    who: "Bu site, özgür bir yazılım olan Le Coup Parfait'nin bir kurulumudur. Onu yöneticisi işletir; sunucuya ve veritabanına yalnızca o erişebilir.",
    contact: 'Verilerinle ilgili her soru için: {contact}.',
    contactUnknown: 'Verilerinle ilgili her soru için bu kurulumun yöneticisine yaz.',
    withoutAccountTitle: 'Hesapsız',
    withoutAccount:
      'Hesapsız oynayabilir, öğrenebilir ve analiz yapabilirsin. O zaman ayarların ve ilerlemen tarayıcında kalır: sunucu görmez. Tek bir çerez bırakılır, dil için; böylece sunucu iletileri doğru dilde gelir (bir yıl).',
    accountTitle: 'Hesapla',
    accountPublic:
      'Kullanıcı adın, avatarın, puanların, istatistiklerin ve son oyunların. Herkese açıktır: sıralama tablosu böyle işler.',
    accountPassword: 'Parolanın özeti (hash), asla parolanın kendisi değil.',
    accountGoogle:
      "Google ile giriş yaparsan: Google hesabının kimliği ve doğrulanmışsa e-posta adresin. Google da Le Coup Parfait'ye giriş yaptığını öğrenir.",
    accountEmail: 'Verirsen e-posta adresin: yalnızca parolanı kurtarmaya yarar.',
    accountProgress:
      'Oyunların, ilerlemen (dersler, problemler, kariyer, günün görevi), kayıtlı analizlerin ve çalışmaların, antrenörünün izlediği hesaplar, arkadaşların ve meydan okumaların.',
    accountSessions:
      'Cihazlarını tanıman için tarayıcı adıyla birlikte oturumların ve oturumunu açık tutan çerez (30 gün).',
    notificationsTitle: 'Bildirimler',
    notifications:
      "Açarsan cihaz, günlük hatırlatma doğru saatte gelsin diye saat diliminle kaydedilir. Tarayıcıda içerik yalnızca o tarayıcı için şifrelenir: Google, Mozilla ya da Apple okuyamadan iletir. Android uygulamasında Google'ın Firebase Cloud Messaging hizmetinden geçer; başlığı ve metni okuyabilir, örneğin “Biri seni oynamaya davet ediyor”. “Artık alma” kaydı siler.",
    outsideTitle: 'Sunucudan ne çıkar',
    outsideTablebase:
      'Yedi taş ya da daha azıyla oyun sonları: Lichess oyun sonu tablolarına yalnızca konum gönderilir.',
    outsideImport:
      "Oyunlarını içe aktarma: yazdığın kullanıcı adı chess.com ya da Lichess'e gönderilir.",
    outsideLichess:
      "Lichess'te oynamak, hesabını bağlarsan: tarayıcın doğrudan Lichess ile konuşur; Lichess oyunlarını ve IP adresini görür. Yetki cihazında kalır, bu sunucuya hiç ulaşmaz. “Bağlantıyı kes” onu geri alır.",
    outsideCoach:
      'Antrenörün, bir hesabı izlemesine izin verirsen: Chess.com ya da Lichess kullanıcı adın burada saklanır ve sunucumuz, sen durdurana dek oyunlarını orada düzenli olarak okur.',
    outsideAi:
      'Yapay zekâ yardımcısı, kurarsan: konum ya da hamleler, analiz ve sorun seçtiğin sağlayıcıya gider (OpenAI, Anthropic, Google, Mistral, OVHcloud…), oyuncu adları olmadan. Gerekiyorsa anahtarın bu sunucudan geçer; sunucu onu saklamaz ve hiçbir günlüğe yazmaz. Ollama gibi yerel bir model doğrudan tarayıcından çağrılır.',
    outsideEmail: 'Adresine gönderilen parola kurtarma e-postaları.',
    outsideVoice:
      'Tarayıcının ses sentezi, sistemine göre çevrim içi bir hizmet kullanabilir. Sunucunun kendi sesi sunucuda kalır.',
    outsideNothingElse:
      'Başka hiçbir şey: hiçbir yazı tipi, betik ya da görsel başka bir siteden yüklenmez.',
    chatTitle: 'Oyunlardaki sohbet',
    chat: 'Canlı bir oyundaki iletiler yalnızca oyun süresince saklanır. Birini bildirirsen, yöneticinin okuyabilmesi için yazarının kullanıcı adıyla kaydedilir ve en geç 90 gün sonra silinir. Engellediğin oyuncular tarayıcında kalır.',
    retentionTitle: 'Ne kadar süre',
    retention:
      'Verilerin hesabın var oldukça kalır. Oturumlar 30 gün sonra sona erer. Veritabanı her gün yedeklenir ve her yedek 14 gün tutulur: silinen veriler iki hafta sonra tamamen yok olur.',
    deleteTitle: 'Hesabını sil',
    delete:
      'Hesabını istediğin an, profilinden ya da ayrılmış sayfadan, uygulamada ya da tarayıcıda silebilirsin. Yalnızca sana ait her şey silinir. Rakiplerine de ait olan oyunların anonim bir adla kalır, seni gösteren hiçbir şey kalmaz.',
    rightsTitle: 'Hakların',
    rights:
      'Yukarıdaki iletişim adresine yazarak verilerinin bir kopyasını, düzeltilmesini ya da silinmesini isteyebilirsin. Anlaşamazsan veri koruma kurumuna da başvurabilirsin.',
  },

  horsLigne: {
    title: 'Bağlantı yok',
    pageNeedsNetwork: 'Bu sayfa bağlantı ister. Bu arada şunları kullanabilirsin:',
    stillWorks: 'Çevrimdışı çalışanlar',
    retry: 'Yeniden dene',
    ratedNeedsNetwork: 'Puanlı oyunlar bağlantı ister.',
    engineTakesOver: 'Bağlantı yok: bilgisayar cihazındaki motorla devam ediyor.',
    settingTitle: 'Çevrimdışı',
    settingBlurb: 'Dersler, açılışların ve bilgisayara karşı oyunlar, trende bile.',
    ready: 'Hazır',
    downloading: 'İndiriliyor… %{n}',
    failed: 'İndirme durdu. Yeniden dene.',
    download: 'İndir',
    downloadSize: 'İndir ({mo} MB)',
  },

  installDesktop: {
    title: 'Bilgisayarında',
    intro:
      'Masaüstünde bir simge ve kendi penceresi, sekmesiz ve adres çubuksuz. İndirilecek bir şey yok: aynı site.',
    button: 'Bu bilgisayara yükle',
    done: 'Yüklendi: Le Coup Parfait masaüstünde seni bekliyor.',
    chrome: 'Chrome veya Edge: adres çubuğunun sağındaki yükleme simgesine tıkla.',
    safari: 'Mac’te Safari: Dosya menüsü, sonra “Dock’a Ekle”.',
    firefox: 'Firefox site yükleyemez: bu sayfayı Chrome veya Edge’de aç.',
  },

  install: {
    alreadyDone: 'Zaten tamam: bunu yüklü uygulamadan okuyorsun.',
    ios: "iPhone ve iPad'de paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun. Bildirimleri de açar.",
    blurb:
      'Ana ekranında bir simge, tam ekran, adres çubuğu yok ve mağazadan indirilecek bir şey yok: aynı site.',
    manual: 'Tarayıcı menüsünde “Yükle” veya “Ana ekrana ekle” seçeneğini ara.',
  },

  leaderboard: {
    unavailable: 'Sıralama kullanılamıyor',
    unavailableHint: 'Birazdan döner. Sitenin geri kalanı çalışıyor.',
    empty: 'Sıralamada henüz kimse yok',
    intro:
      'Büyük platformlardaki gibi Glicko-2 puanı. Burada görünmek için en az {n} oyun gerekir.',
    gamesAndWinRate: '{n} oyun · %{taux} galibiyet',
    emptyHint:
      'Burada görünmek için bu tempoda {n} puanlı oyun oyna. İki oyuncunun da hesabı olmalı.',
    conservativeBefore: 'Sıralamada kullanılan',
    conservativeStrong: 'temkinli puan',
    conservativeAfter:
      ' — iki standart sapma çıkarılır. Üç oyun yeni kazanmış birinin düzeyi hâlâ belirsizdir, hemen birinci olmaz. Düzenli oynamak belirsizliği azaltır ve seni yükseltir.',
    provisionalNote:
      'Soru işareti puanın geçici olduğunu gösterir: hâlâ çok oynar. Netleşmesi yaklaşık on oyun sürer, rakipler seviyenden uzaksa daha çok.',
  },

  verify: {
    alreadyDoneText: '{pseudo} adresi zaten onaylıydı. Yapılacak başka bir şey yok.',
    thanksText:
      'Teşekkürler {pseudo}. Adresin, şifreni kaybedersen onu kurtarmaya yarar, başka hiçbir şeye değil.',
    incompleteLink: 'Bu bağlantı eksik.',
    serverUnreachable: 'Sunucuya ulaşılamıyor.',
    alreadyDone: 'Zaten yapılmıştı',
    confirmed: 'Adres onaylandı',
    accountWorks: 'Hesabın çalışıyor: yalnızca adresin onaylanması kaldı.',
  },

  stakesList: {
    pageIntro:
      'Varyantlarıyla değil amaçlarıyla anlatılan {n} açılış: fikir, piyon yapısı, iki tarafın planı ve ilk on hamledeki tuzak.',
    afterE4: '1.e4 sonrası',
    afterE4Sub: 'Merkez hemen alınır; cevap vermenin altı yolu.',
    afterD4: '1.d4 sonrası',
    afterD4Sub: 'Daha yavaş, daha kapalı, otuz hamle süren planlar.',
    noCentrePawn: 'Merkezde piyon yok',
    noCentrePawnSub: 'İngiliz ve Réti: merkez uzaktan, taşlarla kontrol edilir.',
    title: 'Açılışlarda asıl mesele',
    intro:
      'Ezberlenecek varyant yok. On birinci hamlede ne aradığını bilmiyorsan on hamle teori işe yaramaz; rakibin de neredeyse her zaman dördüncüde kitaptan çıkar. Geriye plan kalır: her açılış için üç cümle ve oyun boyunca geçerli.',
    searchPlaceholder: 'Açılış, ECO kodu ya da tuzak ara…',
    searchAria: 'Açılış sayfalarında ara',
    noMatch: '“{recherche}” ile eşleşen sayfa yok. Gezgin, adı olan 3.810 açılışın hepsini bilir.',
    explorerNote:
      'Açılışın burada yok mu? Gezgin 3.810 açılış bilir, hamle sırası değişse de tanır ve seviyeye göre istatistik verir.',
  },

  game: {
    timeLeftOf: '{nom} için kalan süre',
    writesToYou: '{nom} sana yazıyor',
    unreadMessages: '{n} okunmamış mesaj',
    unreadMessagesOne: '{n} okunmamış mesaj',
    yourTurn: 'Sıra sende',
    opponentTurn: 'Rakip düşünüyor…',
    thinking: 'Düşünüyor…',
    check: 'Şah!',
    checkmate: 'Şah mat',
    stalemate: 'Pat — berabere',
    draw: 'Berabere',
    resign: 'Terk et',
    offerDraw: 'Beraberlik öner',
    drawOffered: 'Beraberlik önerildi',
    acceptDraw: 'Beraberliği kabul et',
    declineDraw: 'Reddet',
    takeback: 'Hamleyi geri al',
    takebackRequested: 'Geri alma istendi',
    rematch: 'Rövanş',
    newGame: 'Yeni oyun',
    flipBoard: 'Tahtayı çevir',
    analyse: 'Oyunu analiz et',
    moves: 'Hamleler',
    captured: 'Alınan taşlar',
    hint: 'İpucu',
    showThreats: 'Tehditleri göster',
    youWon: 'Kazandın!',
    youLost: 'Kaybettin',
    itsADraw: 'Berabere',
    byCheckmate: 'şah matla',
    byResignation: 'terkle',
    byTimeout: 'süreden',
    byStalemate: 'patla',
    byRepetition: 'tekrarla',
    byFiftyMoves: 'elli hamle kuralıyla',
    byInsufficientMaterial: 'yetersiz materyal',
    ratingChange: 'Derece',
    over: {
      whiteWins: 'Beyaz kazandı',
      blackWins: 'Siyah kazandı',
      win: 'Kazandın!',
      loss: 'Yenilgi',
      draw: 'Berabere',
      close: 'Kapat',
      against: 'rakip: {adversaire}',
      moveCount: '{n} hamle',
      moveCountOne: '{n} hamle',
      share: 'Paylaş',
      shareWin: 'Satrançta kazandım, rakip: {adversaire} ({coups}). Sıra sende!',
      shareLoss: '{adversaire} beni satrançta yendi ({coups}). Daha iyisini yapabilir misin?',
      shareDraw: 'Berabere, rakip: {adversaire} ({coups}). Daha iyisini yapabilir misin?',
      shareLocal: 'Bir satranç oyunu bitti ({coups}). Oynayalım mı?',
      shareCopied: 'Sonuç kopyalandı',
      shareCopiedHint: 'İstediğin yere yapıştır.',
      shareFailed: 'Kopyalanamadı',
      notRated: 'Puansız oyun:',
      timeoutNoMate: 'süre bitti ama rakip artık mat edemezdi',
      continueUntimed: 'Saatsiz devam et',
      continueUntimedHint: 'Süre sonucu geçerli kalır; gerisi istatistiklerine yazılmaz.',
      continuedUntimed: 'Oyun bittikten sonra sürdürüldü: bu sonuç istatistiklerine yazılmaz.',
      rewindMate: 'Mattan önceye dön',
      rewindMateHint:
        'Yenilgi yine sayılır. Sonu farklı oynayıp neler yapılabileceğini gör. “Geri al” daha da geriye gider.',
      pgnEvent: 'Le Coup Parfait oyunu',
      seanceTheme: 'Oturumun konusu',
      seanceNever: 'Konu bu oyunda hiç çıkmadı. Olur böyle: aynı oturumu başka oyunda dene.',
      seanceFor: 'senin lehine',
      seanceAgainst: 'senin aleyhine',
      seanceMovesBefore: 'Çıktığı hamlelerin:',
      seanceMovesAfter: '— onları hamle listesinde veya analizde bul.',
      questTitle: 'Günlük görev',
      questDone: '— tamam',
      questAllDone: 'Tüm günlük görevler tamamlandı.',
      questRemaining: 'Bugün {n} görevin kaldı.',
      questRemainingPlural: 'Bugün {n} görevin kaldı.',
      questTodo: 'Henüz değil: galibiyet gerekiyor. Bir oyun daha ve tamam.',
      backToQuests: 'Günlük görevlere dön',
      playAgain: 'Bir oyun daha oyna',
      backToMenu: 'Menüye dön',
    },
    reasons: {
      checkmate: 'şah mat',
      stalemate: 'pat — şah tehdit altında değil ama oynanabilecek hamle yok',
      resign: 'terk',
      timeout: 'süre bitti',
      draw: 'anlaşmayla',
      insufficientMaterial: 'mat için yetersiz materyal',
      threefold: 'üç kez konum tekrarı',
      fiftyMoves: 'elli hamle kuralı',
      aborted: 'oyun iptal edildi',
      abandoned: 'oyun yarıda bırakıldı',
    },
    view2D: '2B görünüm',
    view3D: '3B görünüm',
    switchView: 'Görünümü değiştir',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\nya da tam bir PGN veya bir FEN konumu.',
    doneServer: 'Analiz bitti (sunucu motoru).',
    doneBrowser: 'Analiz bitti (tarayıcı motoru).',
    engineServer: 'Sunucuda Stockfish',
    engineBrowser: 'Tarayıcıda Stockfish',
    hideWhy: 'Gizle',
    why: 'Neden?',
    winLossPoints: '−{n} puan',
    title: 'Analiz',
    pageTitle: 'Açıklamalı analiz',
    tagShort: 'Hamle hamle: oyunu ne değiştirdi, en iyisi neydi.',
    moveLine: 'Hamle {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} kazanma puanı',
    tagLong:
      'Bir oyun yapıştır ve onu neyin çevirdiğini hamle hamle gör: tahtada en iyi hamle ve açıklanan nedeni.',
    noMove: 'Hiçbir hamle tanınmadı.',
    noMoveHint: 'Bir PGN, FEN ya da hamle listesi yapıştır.',
    failed: 'Analiz başarısız oldu.',
    tryAgainSoon: 'Birazdan yeniden dene.',
    notFound: 'Analiz bulunamadı.',
    notFoundHint: 'Silinmiş olabilir.',
    reopenFailed: 'Bu analiz açılamadı.',
    handedOverEmpty: 'Gelen oyunda hamle yoktu.',
    handedOverEmptyHint: 'PGN’yi elle yapıştır ya da bir oyun daha oyna.',
    clipboardUnavailable: 'Pano kullanılamıyor.',
    clipboardUnavailableHint: 'Metni elle yapıştır.',
    onlineGames: 'Çevrimiçi oyunların',
    onlineGamesHint:
      'Chess.com veya Lichess, yalnızca kullanıcı adıyla. Burada hesap gerekmez ve hiçbir şey saklanmaz.',
    gameToAnalyse: 'Analiz edilecek oyun',
    halfMoves: '{n} yarım hamle',
    pastePlaceholder: 'PGN, hamle listesi veya FEN yapıştır',
    whichSide: 'Hangi taraf sensin?',
    neitherSide: 'Hiçbiri',
    sideHint: 'Açıklamalar, rakibin hamlelerinde de bu oyuncuya yöneliktir.',
    depthLabel: 'Analiz derinliği',
    depthHint:
      'Daha derin = daha güvenilir ama daha yavaş. 18, kulüp oyuncusunun hatalarına yeter; 24, iki iyi hamleyi ayırmak için.',
    handedOverReady:
      'Oyunun hazır, rengin ayarlı. İstersen derinliği değiştir, sonra analizi başlat.',
    sharedServer:
      'Motor her konumu ortak bir sunucuda inceler: oyun başına yaklaşık otuz saniye. Ücretsiz ve sınırsız ama tek bir makine var.',
    phasePositionsServer: 'Konumlar değerlendiriliyor (sunucu motoru)',
    phasePositionsBrowser: 'Konumlar değerlendiriliyor (tarayıcı motoru)',
    phaseWriting: 'Açıklamalar yazılıyor',
    abort: 'Analizi bırak',
    engineNote:
      'Analiz önce sunucudaki Stockfish ile çalışır. Kullanılamıyorsa tarayıcında, biraz daha az derin sürer.',
    pgnEvent: 'Le Coup Parfait analizi',
    pgnCopied: 'PGN kopyalandı',
    pgnCopiedHint: 'İstediğin yere yapıştır: notlar içinde.',
    copyRefused: 'Tarayıcı kopyalamayı reddetti',
    copyRefusedHint: 'Dosya için “PGN” düğmesini kullan.',
    imageFailed: 'Görüntü oluşturulamadı',
    imageFailedHint: 'Tarayıcı konumu çizemedi.',
    imageSaved: 'Görüntü kaydedildi',
    imageSavedHint: 'Son hamlesi işaretli konum.',
    gameResult: 'Oyunun sonucu',
    backToDashboard: 'Özete dön: eğri, seçenekler, önemli anlar',
    stepByStepTitle: 'Adım adım: bir tahta, bir cümle, bir düğme',
    stepByStep: 'Adım adım',
    voiceOn: 'Sesi aç',
    voiceOff: 'Sesi kapat',
    copyPgnTitle: 'Başka yerde analiz etmek için notlu PGN’yi kopyala',
    downloadPgnTitle: 'Notlu oyunu PGN olarak indir',
    saveImageTitle: 'Konumu PNG görüntüsü olarak kaydet',
    analyseAGame: 'Bir oyunu analiz et',
    otherGame: 'Başka oyun',
    recommendedLine: 'Önerilen devam yolu',
    notReplayable: 'Bu hamle bu konumda yeniden oynanamaz: açıklamak uydurmak olurdu.',
    whatYouCouldPlay: 'Ne oynayabilirdin',
    rankTitle: 'Motora göre {total} hamle içinde {rang}. sırada',
    moveNotationTitle: 'Satranç notasyonuyla hamle',
    scoreTitle: 'Bu hamleden sonraki değerlendirme, piyon cinsinden. Artı: beyaz daha iyi.',
    engineLineTitle: 'Motorun beklediği devam: {coups}',
    playedTitle: 'Oyunda oynadığın hamle',
    played: 'oynanan',
    bestTitle: 'Motorun bu konumdaki ilk tercihi: oynanması gereken',
    best: 'en iyi',
    summary: 'Oyun değerlendirmesi',
    accuracy: 'İsabet',
    noTurningPoint: 'Hiçbir hamle oyunu çevirmedi: üstünlük hiç birden taraf değiştirmedi.',
    keyMoments: 'Kilit anlar',
    winner: 'Oyunun galibi',
    averageLossOf: 'ortalama kayıp: {acpl} santipiyon ·',
    performanceOf: 'bu oyundaki performans ≈ {elo} Elo',
    performanceTitle:
      'Bu oyundaki hamlelerin değeri, senin puanın değil. Tek bir büyük hata iyi bir oyunu kaybettirir, zayıf rakip de ölçüyü şişirir.',
    import: 'Bir oyun içe aktar',
    importPlaceholder: 'Buraya bir PGN, FEN ya da hamle listesi yapıştır…',
    analyse: 'Analizi başlat',
    analysing: 'Analiz ediliyor…',
    depth: 'Derinlik',
    bestMove: 'En iyi hamle',
    yourMove: 'Senin hamlen',
    evaluation: 'Değerlendirme',
    evalBar: 'Değerlendirme çubuğu',
    whyBetter: 'Neden daha iyi',
    engineLines: 'Motor varyantları',
    openingPlayed: 'Oynanan açılış',
    estimatedLevel: 'Tahmini seviye',
    averageLoss: 'Ortalama kayıp',
    exportPgn: 'PGN olarak dışa aktar',
    speak: 'Sesli oku',
    stopSpeaking: 'Okumayı durdur',
  },

  ia: {
    title: 'Yapay zekâ yardımcısı',
    optional: 'İsteğe bağlı. Uygulamanın geri kalanı onsuz da çalışır.',
    blurbBefore:
      'Her hamlenin açıklamasını uygulama yazar, çevrim dışı ve hiçbir anahtar olmadan. Kendi hesabını bağlayınca bir şey daha eklenir:',
    blurbStrong: 'bütün bir oyunu incelettirmek ve kendi sorularını sormak',
    blurbAfter: ': “başka bir şey oynasaydım?”, “o kare neden zayıf?”.',
    enable: 'Yardımcıyı aç',
    enableHint: 'Kendi hesabınla ya da hesap istemeyen ücretsiz bir hizmetle.',
    provider: 'Sağlayıcı',
    onYourMachine: 'bilgisayarında',
    keyRequired: 'anahtar gerekli',
    keyOptional: 'anahtar isteğe bağlı',
    apiKey: 'API anahtarı',
    pasteKey: 'Anahtarını buraya yapıştır',
    keyOptionalPlaceholder: 'Hizmet istemiyorsa boş bırak',
    keyStorage:
      'Yalnızca bu tarayıcıda saklanır: asla sunucularımızda değil, asla hesabına bağlı değil.',
    model: 'Model',
    refreshList: 'Listeyi yenile',
    pickModel: '— bir model seç —',
    savedModel: '{modele} (kayıtlı)',
    noModelLocal: 'Model bulunamadı. Hizmeti başlat, bir model indir, sonra yenile.',
    noModelRemote:
      'Listeyi görmek için anahtarını gir ya da sağlayıcının kullandığı model adını yaz.',
    retiredModel:
      'Bu model kullanımdan kaldırılmış bir nesilden. İlk çağrıda başarısız olur: daha yeni birini seç.',
    seeModels: '{fournisseur} modellerini gör ↗',
    answerLength: 'Cevap uzunluğu',
    lengthShort: 'çok kısa',
    lengthMedium: 'ölçülü',
    lengthLong: 'ayrıntılı',
    testConnection: 'Bağlantıyı dene',
    testOk: 'cevap veriyor',
    testKo: 'başarısız',
    answers: 'Yardımcı cevap veriyor.',
    noAnswer: 'Yardımcı cevap vermiyor.',
    remoteKeyBefore: 'Anahtarın bu tarayıcıda saklanır ve yalnızca şuraya gönderilir:',
    remoteKeyMiddle: '. Tarayıcılar bu hizmetlerin doğrudan çağrılmasını yasakladığı için istek',
    remoteKeyStrong: 'bu sunucudan geçer',
    remoteKeyAfter:
      '; sunucu hiçbir şey saklamadan iletir. Kendin barındırmadığın bir kurulumda bu, barındırana güvenmek demektir; yerel bir hizmette bu sakınca yoktur.',
    localKeyBefore: 'Bu hizmet kendi bilgisayarında çalışır: tarayıcın onunla doğrudan konuşur ve',
    localKeyStrong: 'sunucularımızdan hiçbir şey geçmez',
    localKeyAfter:
      '. Çağrı başarısız olursa genellikle web sayfalarına cevap vermesine izin vermek gerekir (değişken:',
    localKeyEnd: ', Ollama için).',
    keysCleared: 'Anahtarlar bu tarayıcıdan silindi.',
    clearKeys: 'Bu tarayıcıdaki bütün anahtarlarımı sil',
    otherService: 'Başka bir hizmet',
    removeProvider: 'Kaldır: {nom}',
    customName: 'Ad',
    customUrl: 'API adresi',
    customUrlHint: 'OpenAI uyumlu kök adres, “/chat/completions” olmadan.',
    customAdd: 'Ekle',
    addOpenAiService: 'OpenAI uyumlu bir hizmet ekle',
    badAddress: 'Geçersiz adres.',
    badAddressHint: 'Örneğin: https://api.groq.com/openai/v1',
    defaultCustomName: 'OpenAI uyumlu hizmet',
    groupFree: 'Ücretsiz',
    groupAccount: 'Hesabınla',
    noKeyNeeded: 'anahtar gerekmez',
    freeKey: 'ücretsiz anahtar',
    someModelsFree: 'kısmen ücretsiz',
    getKey: '{fournisseur} üzerinde anahtar oluştur ↗',
    mayLog: 'Bu sağlayıcı ücretsiz istekleri saklayabilir.',
    nonCommercial: 'Ücretsiz teklif yalnızca ticari olmayan kullanım içindir.',
    keyIsBilled: 'Anahtarsız ücretsiz. Anahtar girersen kullanım ücretlendirilir.',
    emptyAnswer:
      'Model hiçbir cevap vermedi. Yeniden dene ya da yardımcı ayarlarından başka birini seç.',
    freeLimit:
      'Bu hizmetin ücretsiz sınırına ulaşıldı. Başka bir ücretsiz sağlayıcı seç ya da sonra yeniden dene.',
    cutShort: 'Cevap sona ermeden kesildi.',
    gameTitle: 'Yapay zekâdan oyun değerlendirmesi',
    gameInvite:
      'Yapay zekâ, motorun analizinden yola çıkarak oyununu gözden geçirir: onu ne belirledi, neye çalışmalı.',
    gameConnect: 'Yapay zekâ bağla',
    gameStart: 'Oyunu değerlendir',
    gameWarning: 'Yapay zekâ yazdı: yanılabilir. Motorun sayıları esastır.',
    gameSettings: 'Yapay zekâ yardımcısı ayarları',
    askHabit: 'En çok hangi hata tekrarlanıyor?',
    askTraining: 'Bu hafta neye çalışmalıyım?',
  },

  commentary: {
    winChancesLost: ' · −{n} puan kazanma şansı',
    best: 'en iyi',
    listenWhy: 'Neden {coup}, dinle',
    listenExplanationOf: '{coup} açıklamasını dinle',
    playInstead: '{coup}: bunu oyna',
    notReplayable: 'Bu hamle bu konumda yeniden oynanamaz.',
    notReplayableHint: 'Açıklamak uydurmak olurdu.',
    placeholder:
      'Yorum modu açık. Her hamleden sonra neler oynayabileceğini, en iyi üç seçeneği ve nedenlerini göreceksin.',
    staleBefore: 'Hamlen hakkında',
    staleAfter: ': konum o zamandan beri değişti.',
    check: 'Şah',
    mate: 'Mat',
    review: 'Yeniden bak',
    analysing: 'Hamle analiz ediliyor…',
    muteVoice: 'Sesi kapat',
    unmuteVoice: 'Sesi aç',
    replayFull: 'Açıklamanın tamamını yeniden dinle',
    replay: 'Açıklamayı yeniden dinle',
    hideBestMove: 'Önerilen hamleyi tahtada gizle',
    showBestMove: 'Önerilen hamleyi tahtada göster',
    bestMoveAria: 'Önerilen hamleyi göster',
    resume: 'Oyuna devam et',
    pauseToRead: 'Okumak için duraklat',
    resumeShort: 'Devam et',
    pauseShort: 'Duraklat',
    whatYouCouldPlay: 'Ne oynayabilirdin',
    played: 'oynanan',
    yourMoveBest: 'Hamlen: en iyisi',
    nothingBetter: 'Motorun daha iyisi yoktu.',
    disable: 'Yorum modunu kapat',
    toggleTitle: 'Her hamleyi canlı yorumla',
    mode: 'Yorum modu',
  },

  quality: {
    brilliant: 'Parlak',
    great: 'Tek hamle',
    best: 'En iyi hamle',
    excellent: 'Mükemmel',
    good: 'İyi hamle',
    book: 'Teori',
    forced: 'Zorunlu hamle',
    inaccuracy: 'Küçük yanlış',
    mistake: 'Hata',
    blunder: 'Büyük hata',
    miss: 'Kaçırılan fırsat',
  },

  legend: {
    aria: 'Okların anlamı',
    safeWins: 'Materyal kazanırsın',
    safeWinsTitle: 'Bu hamle riske attığından fazlasını kazandırır.',
    safeSquare: 'Güvenli kare',
    safeSquareTitle: 'Taş orada saldırı altında değil ya da korunuyor.',
    evenTrade: 'Eşit değişim',
    evenTradeTitle: 'Aldığın kadar kaybedersin.',
    losesPiece: 'Taşı kaybedersin',
    losesPieceTitle: 'Taş orada yeterli karşılık olmadan alınır.',
    played: 'Senin hamlen',
    playedTitle: 'Az önce oynadığın hamle.',
    playedBad: 'Hamlen (hata)',
    playedBadTitle: 'Oynanan hamle: motora göre belirgin biçimde daha kötü.',
    best: 'Bunu oyna',
    bestTitle: 'Önceki konumda senin hamlen yerine oynanması gereken.',
    hint: 'İpucu',
    hintTitle: 'İpucunun önerdiği hamle.',
    look: 'Buraya bak',
    lookTitle: 'Koçun sana gösterdiği.',
    danger: 'Tehdit',
    dangerTitle: 'Dikkat edilecek bir rakip hamlesi.',
    solution: 'Çözüm',
    solutionTitle: 'Beklenen hamle.',
    yourMoveNamed: '{coup}: senin hamlen',
    insteadNamed: '{coup}: senin hamlenin yerine',
    playedNamed: '{coup}: oynanan hamle',
    mistakeNamed: '{coup}: hata',
  },

  learn: {
    title: 'Öğren',
    subtitle: 'Rehberli dersler, kendi hızında, bir tahta ve bir sesle.',
    pageTitle: 'Satranç öğren',
    intro:
      '{lecons} rehberli ders, {etapes} adım ve her hamleyi açıklayan bir ses. Hiçbir şey bilmeden başlayabilirsin: ilk ders boş bir tahtayla başlar.',
    yourProgress: 'İlerlemen',
    lessonsOf: '{faites} / {total} ders',
    resumeWhere: 'Kaldığın yerden devam et',
    whereToStart: 'Nereden başlamalı',
    chapterN: 'bölüm {n}',
    stepOf: 'adım {n} / {total}',
    stepsCount: '{n} adım',
    chaptersCount: 'bölüm: {n}',
    expandAll: 'Hepsini aç',
    collapseAll: 'Hepsini kapat',
    chapterHeading: 'Bölüm {n}',
    doneOf: '{faites} / {total} tamam',
    resumable: 'devam edilebilir',
    totalHours:
      'Toplam yaklaşık {n} saatlik içerik. Hiçbir ders kilitli değil: istediğin yere, istediğin sırayla git.',
    palierTitle: 'Kademen',
    palierBlurb:
      'Seviyende en çok puan kaybettiren şeylere göre sıralanmış program ve gerçekten kaçırdığın motifler.',
    palierDetail: 'Puanına ya da on iki konumluk bir teste göre',
    principesTitle: 'İlkeler ve kontrol listesi',
    principesBlurb: 'Her hamleden önce dört soru ve üç evrenin ilkeleri, her biri istisnasıyla.',
    principesDetail: 'Liste oyunların sırasında da görünür',
    ecouteTitle: 'Programı dinle',
    ecouteBlurb:
      'Dersler sesli okunur, hiçbir şeye dokunman gerekmez. Başka bir iş yaparken tekrar etmek için.',
    ecouteDetail: '{etapes} adım, art arda',
    seanceTitle: 'Antrenman oyunu',
    seanceShort: 'tek bir tema etrafında bir oyun',
    seanceBlurb:
      'Teması başlamadan duyurulan bir oyun ve o temanın nerede ortaya çıktığını söyleyen bir değerlendirme.',
    seanceDetail: 'Kademene uygun rakip',
    chapters: 'Bölümler',
    lessons: 'ders',
    minutes: 'dk',
    start: 'Başla',
    resume: 'Devam et',
    completed: 'Tamamlandı',
    locked: 'Kilitli',
    nextLesson: 'Sonraki ders',
    previousLesson: 'Önceki ders',
    yourTurnToPlay: 'Sıra sende: gösterilen hamleyi oyna.',
    correct: 'Tam olarak!',
    tryAgain: 'Tam değil — tekrar dene.',
    showMe: 'Bana göster',
    replay: 'Tekrar izle',
    progress: 'İlerleme',
    levels: {
      beginner: 'Başlangıç',
      intermediate: 'Orta',
      advanced: 'İleri',
    },
  },

  train: {
    title: 'Antrenman',
    intro:
      'Aynı konumlar, dört farklı kullanım: doğru hamleyi aramak, onu çabuk tanımak, günde bir tane çözmek ya da seviyeni ölçmek.',
    puzzles: 'Problemler',
    puzzlesBlurb:
      'Bir konum, bulunacak bir hamle. Zorluk sana göre ayarlanır ve hata alıştırmayı kapatmaz.',
    puzzlesDetail: '6 milyon konum · 12 tema · kişisel puan',
    rush: 'Puzzle rush',
    rushBlurb: 'Süre bitmeden olabildiğince çok konum. Artık hesaplanmaz, tanınır.',
    rushDetail: '3 dakika, 5 dakika ya da hayatta kalma · üç hatada tur biter',
    daily: 'Günün meydan okuması',
    dailyBlurb: 'Tek bir konum, senin seviyendeki herkes için aynı. Sıradaki gece yarısı gelir.',
    dailyDetail: 'Seriye ve günün görevlerine sayılır',
    dailyDone: 'tamam',
    levelTest: 'Seviye testi',
    levelTestBlurb:
      'Cevaplarına göre zorlaşan ya da kolaylaşan on iki konum. Sonunda tahmini bir seviye ve çalışman gerekenler.',
    levelTestDetail: "Altı dakika · ne Elo'na ne de problem puanına dokunur",
  },

  progress: {
    title: 'Geliş',
    intro:
      'Öğrenmek için dersler ve kariyer, çalışmak için konumlar, elinin altında başvuru kaynakları. Kademen nereden başlayacağını söyler.',
    metaDesc: 'Kademen, seviye testi, rehberli dersler, kariyer ve problemler tek yerde.',
    palier: 'Kademen',
    palierBlurb: 'Seviyende en çok puan kaybettiren şeyler ve kaçırdığın motifler.',
    palierDetail: 'Puanına ya da seviye testine göre',
    levelTest: 'Seviye testi',
    levelTestBlurb:
      'Yanıtlarına göre zorlaşan ya da kolaylaşan konumlar. Sonunda bir kademe ve çalışılacaklar.',
    levelTestDetail: "Ne Elo'na ne de problem puanına dokunur",
    lessons: 'Rehberli dersler',
    lessonsBlurb: 'Bir tahta, her hamleyi açıklayan bir ses ve kilitli hiçbir şey yok.',
    lessonsDetail: '{n} ders: kurallardan açılış repertuarına',
    career: 'Kariyer',
    careerBlurb: 'Geçilecek bölümler: her birinde ders, bulmacalar ve bir düello.',
    careerDetail: 'İlerlemeni saklamak için hesap gerekir',
    puzzles: 'Problemler',
    puzzlesBlurb: 'Bir konum, bulunacak bir hamle. Zorluk sana göre ayarlanır.',
    puzzlesDetail: 'Hata alıştırmayı bitirmez',
    daily: 'Günün meydan okuması',
    dailyBlurb: 'Seviyendeki herkes için aynı konum. Sıradaki gece yarısı geliyor.',
    dailyDetail: 'Serine sayılır',
    dailyDone: 'tamam',
  },

  level: {
    title: 'Seviye testi',
    intro:
      'Cevaplarına göre zorlaşan veya kolaylaşan on iki konum. Sonunda tahmini seviyen ve seni geliştirecek konular.',
    howItWorks: 'Nasıl işliyor',
    how1: 'Bir konum, bir hamle, sonra diğeri. Bulursan sıradaki zorlaşır, yoksa kolaylaşır. İpucu ve ikinci deneme yok.',
    how2: 'Konumlar Lichess kataloğundan gelir; zorlukları milyonlarca denemeyle ölçülmüştür. Bu bir görüş değil, bir ölçüm.',
    how3: "Bu test ne bulmaca puanını ne de Elo'nu değiştirir. Altı dakika sürer.",
    lastTest: 'Son test: {elo}, {date}. Yeniden yapmak bu sonucun yerini alır.',
    start: 'Testi başlat',
    seeMyTier: 'Kadememe bak',
    loadFailed: 'Konum yüklenemedi.',
    serviceDown: 'Bulmaca hizmetine ulaşılamıyor.',
    needsCatalogue: 'Test yakında dönecek. Bu arada bir oyun oynayabilirsin.',
    levelSetFailed: 'Seviyen ölçüldü ama başlangıç rakibi ayarlanamadı.',
    positionOf: 'Konum {n} / {total}',
    positionRating: 'puan {cote}',
    whiteToPlay: 'Sıra beyazda: en iyi hamleyi bul.',
    blackToPlay: 'Sıra siyahta: en iyi hamleyi bul.',
    found: 'Buldun',
    missed: 'Kaçtı',
    theMoveWas: 'Doğru hamle:',
    nothingToFix:
      'Şimdi düzeltilecek bir şey yok: test ölçer, öğretmez. Bu motifi sondaki listede yine göreceksin.',
    nextPosition: 'Sonraki konum',
    seeMyLevel: 'Seviyemi gör',
    whereWeAre: 'Ölçüm ne durumda',
    nextAround: 'Sonraki konumun puanı yaklaşık',
    narrowing: 'Her yanıtla tahmin daralır.',
    yourLevel: 'Tahmini seviyen',
    foundOf: '{reussies} / {total} bulundu',
    inGame: 'oyunda, yaklaşık: uygulamadaki puan ölçeği',
    range: '{bas} ile {haut} arası',
    pickedUp: 'Seviye testin alındı',
    pickedUpHint: 'Başlangıç puanın sıfırdan değil, {elo}. İlk oyunların onu ayarlayacak.',
    unknownPosition: 'Testteki konumlardan biri bulunamadı.',
    incoherentRun: 'Bu gidişat sonuna kadar yapılmış bir teste benzemiyor.',
    onPuzzleScale: 'bulmaca ölçeğinde',
    twoNumbers:
      'İki sayı farklıdır ve bu normaldir: bulmaca bulunacak bir şey olduğunu söyler, oyun asla söylemez. İlkini rakip, ikincisini alıştırma seçmek için kullan.',
    yourTier: 'Kademen',
    firstOpponentBefore: 'Bilgisayara karşı önerilen ilk rakip:',
    firstOpponentAfter:
      '{paliers} kademenin hepsine kaydırıcıyla iki yönde de ulaşılır; puanın ise yalnızca oynayarak değişir.',
    whatProgresses: 'Beni şimdi ne geliştirir',
    playAtThisLevel: 'Bu seviyede oyna',
    retake: 'Testi tekrarla',
  },

  tier: {
    sources: {
      partie: 'oyun puanına göre',
      puzzle: 'bulmaca puanından tahmin',
      test: 'seviye testine göre',
      declare: 'kayıtta belirttiğine göre',
    },
    title: 'Kademen',
    intro:
      'Bölümlere göre değil, seviyende sana en çok puan kaybettiren şeylere göre sıralanmış program. Burada yeni bir şey yok, yalnızca sıra var.',
    yourLevel: 'Seviyen',
    nextTierFrom: 'Sonraki basamak {min} puandan: {nom}.',
    takeTest: 'Seviye testini yap',
    retake: 'Testi tekrarla',
    fromDeclaration:
      'Bu sayı kayıttaki yanıtından geliyor, ölçümden değil. Kontrol için on iki konum yeter.',
    stale: 'Ölçümün {jours} günlük. O zamandan beri çalıştıysan bu program artık sana göre değil.',
    testNeutral: 'On iki konum, altı dakika. Test ne puanını ne de bulmaca puanını değiştirir.',
    unknown:
      'Seviyeni henüz bilmiyoruz: puanlı oyun yok, bulmaca yok. On iki konum yeter ve hiçbir puan değişmez.',
    showAnyway: 'Yeni başlıyorum, yine de göster',
    weaknesses: 'Gerçekten kaçırdıkların',
    weaknessesCount: '{n} motif ölçüldü',
    weaknessesHint:
      'Bulmacalarından motif motif hesaplanır. Beşten az görülenler sayılmaz: ikide iki hata bir şey söylemez.',
    weaknessFound: '{total} içinden {n} bulundu',
    bestReturn: 'Şu anda en çok kazandıran',
    tierNamed: 'Basamak',
    eloAndAbove: '{min} Elo ve üzeri',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} kaldıraç, getiri sırasıyla',
    practise: 'Uygulamaya geçir',
    practiseHint:
      'Basamağına uygun bir antrenman oyunu: denk rakip, önceden söylenen tema, yorum modu ve temanın nerede çıktığını gösteren özet.',
    session: 'Antrenman oyunu',
    sixTiers: 'Altı basamak',
    backToMine: 'Basamağıma dön',
    alreadySeen: 'görüldü',
    lessonNamed: 'Ders · {titre}',
    guidedLesson: 'Rehberli ders',
    puzzlesOnTheme: 'Bu temadaki bulmacalar',
    inGameSpeed: '({cadence}, oyun: {parties})',
    inGameSpeedOne: '({cadence}, oyun: {parties})',
    provisionalLeft: '— henüz geçici: kesinleşmesi için en az {n} oyun',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'İlkeler ve kontrol listesi',
    intro:
      'Oynamadan önce sorulacak dört soru ve {n} temel ilke; her biri geçerli olmadığı durumla birlikte.',
    theMemo: 'kontrol listesi',
    beforeEveryMove: 'Her hamleden önce.',
    memoHint:
      'On saniye, bu sırayla. İlk soru en önemlisi ve en çok unutulanı: düşük seviyelerde en sık hata, karşı tarafın hamlesine bakmadan kendi planını oynamaktır.',
    showInGame: 'Listeyi oyunlarım sırasında göster',
    showInGameHint:
      'Bilgisayara karşı, tahtanın altında kapanabilir bir panel. Alışkanlık oluşunca kapat: her yardımın amacı budur.',
    listTitle: 'İlkeler ve istisnaları',
    shownCount: '{n} tanesi gösteriliyor',
    opening: 'Açılış',
    endgame: 'Oyun sonu',
    positional: 'Konumsal oyun',
    phase: 'Oyunun evresi',
    allPhases: 'Tümü',
    middlegameShort: 'Oyun ortası',
    spokenPrinciple: '{regle} {pourquoi} İstisna: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Uygulamaya geçirmek',
    practiseHint:
      'Okunan bir ilke hiçbir şeyi değiştirmez; art arda yirmi kez uygulanan bir ilke her şeyi değiştirir. Öğretici oyunlar tam da bu yüzden başlamadan önce bir tema duyurur.',
    readAloud: 'Her ilke sesli okunabilir: sağdaki hoparlör.',
  },

  elo: {
    title: 'Elo hesaplayıcı',
    intro:
      'Puanın, K katsayın, oyunların: turnuvanın sana oyun oyun ne kazandırdığı ya da kaybettirdiği ve performansın. Hesap FIDE’ninkidir.',
    yourRating: 'Puanın',
    ratingRange: '1000 ile 3500 arası.',
    coefficient: 'K katsayısı',
    k40: '30’dan az puanlı oyun ya da 18 yaş altı ve 2300’ün altı',
    k20: 'genel durum, 2400’ün altı',
    k10: '2400’e bir kez ulaşınca, sonra düşse bile',
    win: 'Galibiyet',
    drawResult: 'Beraberlik',
    loss: 'Yenilgi',
    gamesHint: 'rakibin puanı, sonra sonuç',
    yourGames: 'Oyunların',
    opponentRating: '{n}. rakibin puanı',
    gameResult: '{n}. oyunun sonucu',
    removeGame: '{n}. oyunu çıkar',
    addGame: 'Oyun ekle',
    summary: 'Özet',
    change: 'Değişim',
    newRating: 'yeni puan',
    score: 'Skor',
    expected: 'beklenen',
    performance: 'Performans',
    opponentsAt: 'rakipler:',
    onAverage: 'ortalama',
    formulaNote:
      'Beklenen skor lojistik formülle hesaplanır, fark FIDE’deki gibi 400 puanla sınırlıdır; performans onun dönüşüm tablosundan okunur, en çok ±800. Fransa federasyonu ulusal puanında aynı formülü kullanır.',
  },

  listen: {
    stepHeader: 'adım {n} / {total}',
    playing: 'çalıyor',
    paused: 'duraklatıldı',
    stepOf: 'adım {n} / {total}',
    title: 'Programı dinle',
    intro:
      'Program sesli okunur, hiçbir şeye dokunman gerekmez: koç konuşur, tahta izler, cümle bitince sonraki adım gelir. Başka bir iş yaparken tekrar etmek için.',
    revisionBefore:
      'Normalde senden hamle isteyen adımlar senin yerine oynanır: çözümü aramak yerine dinlersin. Yani bu bir',
    revisionStrong: 'tekrardır',
    revisionMiddle: ', öğrenme değil. İlk seferde',
    revisionLink: 'rehberli dersleri',
    revisionAfter: 'yap, sonra onları dinle.',
    wholeCurriculum: 'Programın tamamı',
    wouldAskYou: 'Derste burada sana şu sorulurdu: {consigne}. Hamle senin yerine oynanıyor.',
    previousStep: 'Önceki adım',
    nextStep: 'Sonraki adım',
    pause: 'Duraklat',
    listen: 'Dinle',
    previousLesson: 'Önceki ders',
    nextLesson: 'Sonraki ders',
    doItForReal:
      'Bu ders ilgini mi çekti? Gerçekten yap: {lecon}. Akılda kalan duyduğun değil, oynadığındır.',
  },

  puzzles: {
    solutionSpoken: 'Çözüm: {coup}',
    title: 'Problemler',
    streakChip: 'seri: {n}',
    subtitle: 'Altı milyon taktik konum, temaya ve seviyeye göre sıralanmış.',
    yourRating: 'Problem derecen',
    findTheMove: 'En iyi hamleyi bul',
    whiteToPlay: 'Beyaz oynar',
    blackToPlay: 'Siyah oynar',
    correct: 'İyi gördün!',
    incorrect: 'Bu değil.',
    solved: 'Çözüldü',
    next: 'Sonraki problem',
    retry: 'Tekrar dene',
    showSolution: 'Çözümü göster',
    themes: 'Temalar',
    allThemes: 'Tüm temalar',
    streak: 'Seri',
    loadFailed: 'Bulmaca yüklenemedi.',
    unusable: 'Bu bulmaca kullanılamıyor',
    unusableHint: 'Bu bulmacanın konumu çözümüyle uyuşmuyor. Sıradaki doğru olacak.',
    noneAvailable: 'Bulmaca yok',
    emptyBase: 'Bulmacalar yakında dönecek. Birazdan tekrar dene.',
    serviceDown: 'Bulmaca hizmetine ulaşılamıyor.',
    spokenWhite: 'Hamle beyazda. En iyi hamleyi bul.',
    spokenBlack: 'Hamle siyahta. En iyi hamleyi bul.',
    onlyOne: 'En iyi hamleyi bul. Yalnızca bir tane var.',
    findBest: '— en iyi hamleyi bul',
    notIt: 'Bu değil. Bir daha dene.',
    solutionIs: 'Çözüm:',
    dailyDone: 'Günün görevi tamam!',
    dailyAlreadyDone: 'bugün zaten yapıldı',
    dailyOnlyOne: 'tek bir konum',
    timedRun: 'Zamana karşı',
    solvedTitle: 'Çözüldü!',
    solvedDaily: 'Bu günün konumuydu, seviyendeki herkes için aynı. Sonraki gece yarısı gelir.',
    solvedFirstTry: 'İlk denemede buldun. Görülmesi gereken tam da buydu.',
    solvedAfterTries: 'İyi oynadın. Motifi pekiştirmek için aynı temadan bir tane daha yap.',
    failedTitle: 'Kaçtı',
    shouldHavePlayed: 'Doğru hamle',
    replayRevealed:
      'Konumu yeniden oyna: hamleyi kendin yaparak motifi ilk bakışta tanımaya başlarsın.',
    replayOrReveal:
      'Konumu yeniden oyna ya da takıldıysan çözümü iste: hamleyi kendin yaparak motifi tanımaya başlarsın.',
    whatToSee: 'Görülmesi gereken',
    puzzleRating: 'Bulmaca puanı: {cote}',
    skip: 'Atla',
    restart: 'Baştan başla',
    myQuests: 'Görevlerim',
    leaveDaily: 'Diğer bulmacalar',
    seeCategory: 'Kategoriyi göster',
    accountHint: 'Bulmaca puanını izlemek ve aynı konumları görmemek için hesap oluştur.',
    themeNames: {
      all: 'Tümü',
      fork: 'Çatal',
      pin: 'Açmaz',
      skewer: 'Şiş',
      discoveredAttack: 'Açarak saldırı',
      hangingPiece: 'Asılı taş',
      mateIn1: '1 hamlede mat',
      mateIn2: '2 hamlede mat',
      backRankMate: 'Son yatay matı',
      sacrifice: 'Feda',
      promotion: 'Terfi',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Kapana kısılmış taş',
      quietMove: 'Sessiz hamle',
    },
    dailyPuzzle: 'Günün problemi',
  },

  session: {
    badge: 'seans',
    opponentLevel: '{elo} Elo · seviye {niveau}',
    atThisTier: 'bu basamakta: {n}',
    title: 'Antrenman oyunu',
    countOne: '{n} seans',
    countMany: '{n} seans',
    intro:
      'Bilgisayara karşı bir oyun: seviyene uygun rakip, önceden söylenen bir tema ve temanın nerede çıktığını söyleyen bir özet.',
    whichLevel: 'Hangi seviyede',
    opponentBefore: 'Rakibin:',
    opponentAfter:
      ', yaklaşık {elo} Elo, yani aşağı yukarı senin seviyen. Seans bir güç sınavı değildir: rakip çok güçlüyse tema hiç çıkmaz.',
    whichTheme: 'Hangi tema',
    pickForMe: 'Benim için seç',
    beforeStarting: 'Başlamadan önce',
    commentEachMove: 'Her hamleyi yorumla',
    commentEachMoveHint:
      'Her hamlenden sonra nedenleriyle en iyi üç seçenek ve okla gösterilen öneri. Onsuz da güzel oynanır.',
    whatYouWatch: 'Neye dikkat ediyorsun',
    atTheEnd: 'Sonunda',
    debriefPromise:
      'Özet, “{theme}” temasının lehine ve aleyhine çıktığı konumları sayar ve hangi hamlelerde olduğunu söyler.',
    start: 'Seansı başlat',
    pickTheme: 'Bir tema seç',
  },

  coach: {
    nav: 'Koçum',
    navHint: 'Chess.com ve Lichess oyunlarını izler',
    metaTitle: 'Koçum',
    metaDesc:
      'Koç Chess.com ve Lichess oyunlarını okur, analiz eder ve ne çalışman gerektiğini söyler.',
    title: 'Koçum',
    intro: 'Sen yokken bile Chess.com ve Lichess oyunlarını analiz eder.',
    gateTitle: 'Koç için hesap gerekir',
    gateWhy: 'Oyunlarını ve hatalarını senin adına saklar.',
    gain1: 'Chess.com ve Lichess oyunların kendiliğinden analiz edilir',
    gain2: 'Hataların, tekrar edilmeye hazır',
    gain3: 'Önce ne çalışmalı',
    loadFailed: 'Koçuna ulaşılamıyor.',
    saveFailed: 'Bu şu anda değiştirilemiyor.',
    toWorkOn: 'Çalışılacaklar',
    opening: 'Açılış',
    middlegame: 'Oyun ortası',
    endgame: 'Oyun sonu',
    adviceOpening: 'En çok oyunun başında kaybediyorsun.',
    adviceMiddlegame: 'En çok oyunun ortasında kaybediyorsun.',
    adviceEndgame: 'En çok oyunun sonunda kaybediyorsun.',
    trainOpening: 'Açılışlarımı çalış',
    trainMiddlegame: 'Problem çöz',
    trainEndgame: 'Oyun sonu oyna',
    yourMistakes: 'Hataların',
    nothingStandsOut: 'Göze çarpan bir şey yok',
    keepPlaying: 'Oynamaya devam et: daha çok oyunla koçun daha çok şey söyler.',
    review: '{n} hatamı gözden geçir',
    reviewOne: 'Hatamı gözden geçir',
    won: 'Galibiyet',
    drawn: 'Beraberlik',
    lost: 'Yenilgi',
    accuracy: 'İsabet',
    percent: '%{n}',
    lastGames: 'Son oyunlar',
    noMistake: 'hata yok',
    mistakes: '{n} hata',
    mistakesOne: '1 hata',
    accounts: 'İzlenen hesaplar',
    follow: 'İzle',
    stop: 'Durdur',
    stopAria: '{service} izlemeyi bırak',
    homeLink: 'Koçum · gözden geçirilecek {n} hata',
    homeLinkOne: 'Koçum · gözden geçirilecek 1 hata',
    followThis: 'Oyunlarımı koç izlesin',
    unknownPlayer: 'Kullanıcı adı bulunamadı.',
    stateWaiting: 'Koç oyunlarını arıyor…',
    stateAnalysing: '{n} oyun analiz ediliyor…',
    stateAnalysingOne: '1 oyun analiz ediliyor…',
    stateUpToDate: 'Güncel',
    stateTrouble: 'Yanıt yok, yeniden denenecek.',
  },

  revoir: {
    nav: 'Tekrar edilecek hatalarım',
    navHint: 'Kendi hataların, doğru zamanda yeniden karşında',
    metaTitle: 'Tekrar edilecek hatalarım',
    metaDesc: 'Analizlerindeki hatalar, doğru oynayana kadar artan aralıklarla geri gelir.',
    title: 'Tekrar edilecek hatalarım',
    intro:
      'Analizlerindeki hatalar buraya gelir. Hamleyi bulursan konum daha sonra döner; bulamazsan yarın.',
    dueToday: 'Bugün tekrar: {n}',
    box: 'Kutu {n} / {max}',
    findBetter: '{coup} hamlesinden iyisini bul',
    findBetterHint: 'Bu konumda bunu oynadın. Daha iyisi vardı.',
    dontKnow: 'Göremiyorum',
    notThis: 'Bu değil.',
    foundTitle: 'Buldun',
    foundHint: 'Geri dönüş: {date}.',
    missedTitle: 'Bu sefer olmadı',
    missedHint: 'Yarın geri gelecek.',
    bestWas: 'En iyi hamle:',
    youPlayed: 'Senin oyununda:',
    why: 'Neden',
    next: 'Sonraki konum',
    finish: 'Bitir',
    doneTitle: 'Tekrar bitti',
    doneScore: 'Bugün bulunan: {ok} / {n}.',
    doneHint: 'Kaçırdıkların yarın, diğerleri daha sonra döner.',
    backToProgress: 'Gelişim sayfasına dön',
    nothingDue: 'Bugün tekrar yok',
    nothingDueHint: 'Sonraki tekrar: {date}.',
    noAnalysis: 'Henüz analiz yok',
    noAnalysisHint:
      'Giriş yapıp bir oyununu analiz et: hataları, doğru oynayana kadar tekrar etmen için buraya gelir.',
    analyse: 'Bir oyunu analiz et',
    noMistake: 'Hata bulunmadı',
    noMistakeHint: 'Kayıtlı analizlerinde sana ait hata yok ya da rengin bilinmiyordu.',
    catchingUp: 'Analizlerindeki hatalar aranıyor…',
    loadFailed: 'Hataların yüklenemedi.',
    needsAccount: 'Hatalarını tekrar etmek için hesap gerekir',
    needsAccountHint:
      'Hataların kayıtlı analizlerinden gelir ve tekrar seni ertesi gün bulmalıdır: kimin olduklarını bilmemiz gerekir.',
    gateTitle: 'Hatalarını tekrar etmek için hesap gerekir',
    gateWhy: 'Konumlar kayıtlı analizlerinden gelir ve takvim seni günden güne hatırlamalıdır.',
    gain1: 'Analiz ettiğin her oyundaki hataların',
    gain2: 'Buldukça 1, 2, 4, 8, sonra 16 gün arayla döner',
    gain3: 'Konumu oynadıktan sonra her hatanın açıklaması',
  },

  mesOuvertures: {
    nav: 'Açılışlarım',
    navHint: 'Seç ve öğrenene kadar tekrarla',
    metaTitle: 'Açılışlarım',
    metaDesc:
      'Açılışlarını seç ve öğrenene kadar, giderek uzayan aralıklarla hamle hamle tekrarla.',
    title: 'Açılışlarım',
    intro: 'Açılışlarını seç, sonra öğrenene kadar tekrarla.',
    asWhite: 'Beyazla',
    asBlack: 'Siyahla',
    pickOne: 'Aşağıdan ilk açılışını seç.',
    upToDate: 'Her şey tamam. Sonraki çalışma: {date}.',
    today: 'Oynanacak {n} varyant',
    todayOne: 'Oynanacak 1 varyant',
    start: 'Başla',
    progressOf: 'İlerleme: {nom}',
    replay: 'Tekrarla: {nom}',
    quit: 'Çık',
    doneTitle: 'Çalışma bitti',
    doneHint: 'Varyantların doğru zamanda geri gelecek.',
    backToList: 'Açılışlarım',
    yourMove: 'Hamlen ne?',
    playThis: '{coup} oyna',
    alsoPlayed: 'Bu da oynanır. Diğer hamleyi ara.',
    showMe: 'Göster',
    seen: 'Sıra sende, yardımsız',
    clean: 'Hatasız',
    again: 'Çalışmanın sonunda yeniden gelecek',
    fromMemory: 'Ezberden tekrarla',
    next: 'Devam',
    train: 'Çalış',
  },

  rush: {
    errorsOf: '{max} hatadan {n}',
    errorsOfOne: '{max} hatadan {n}',
    title: 'Zamana karşı',
    whiteToPlay: 'Hamle beyazda: hamleyi bul, çabuk.',
    blackToPlay: 'Hamle siyahta: hamleyi bul, çabuk.',
    hint: 'Art arda, gittikçe zorlaşan bulmacalar. Üç hatada biter.',
    threeMinutes: '3 dakika',
    threeMinutesHint: 'En yoğunu. Hesaplamayı bırakır, tanımaya başlarsın.',
    fiveMinutes: '5 dakika',
    fiveMinutesHint: 'Ritmini bulmaya yetecek kadar.',
    survival: 'Hayatta kalma',
    survivalHint: 'Saat yok. Üç hata ve bitti.',
    preparing: 'Hazırlanıyor…',
    start: 'Başla',
    footer:
      'Bulmacalar bulmayı, bu yarış tanımayı öğretir. Hızlı oyunlarda en çok eksik olan budur.',
    backToPuzzles: 'Bulmacalara dön',
    solvedCount: 'çözülen bulmaca',
    solvedOne: 'bulmaca çözüldü',
    recordIs: 'Rekorun:',
    puzzlesWord: 'bulmaca.',
    solvedWord: 'çözüldü',
    newRecord: 'Yeni rekor',
    recordStays: 'Rekorun hâlâ {n}.',
    playAgain: 'Tekrar oyna',
    changeMode: 'Modu değiştir',
    stopRun: 'Durdur',
  },

  duel: {
    title: 'Bulmaca düellosu',
    hint: 'Aynı bulmacalar, üç dakika, en çok üç hata. Daha çok çözen kazanır.',
    challenge: 'Meydan oku',
    challengeFriend: 'Bir arkadaşa meydan oku',
    noFriends: 'Meydan okuyacak kimse yok',
    noFriendsHint: 'Bir arkadaş ekle, sonra buraya dön.',
    addFriend: 'Arkadaş ekle',
    needsAccount: 'Düello için hesap gerekir',
    from: '{pseudo} seni bulmaca düellosuna çağırıyor',
    detail: '{n} dk · aynı bulmacalar',
    waitingAnswer: '{pseudo} yanıtı bekleniyor…',
    waitingPlayer: '{pseudo} bekleniyor…',
    waitingHint: 'İkiniz de burada olunca düello başlar.',
    declined: '{pseudo} kabul etmedi.',
    gone: 'Bu düello artık yok',
    allDuels: 'Bir arkadaş seç',
    getReady: 'Hazır mısın?',
    seriesOver: 'Bitirdin!',
    waitingEnd: '{pseudo} hâlâ oynuyor.',
    won: 'Kazandın!',
    lost: 'Kaybettin',
    draw: 'Berabere',
    fewerErrors: 'Sonucu hatalar belirledi.',
    rematch: 'Rövanş',
    stop: 'Durdur',
    offline: 'Bağlantı koptu. Yeniden deneniyor…',
  },

  correspondence: {
    daysLeft: '{n} gün kaldı',
    dayLeftOne: '{n} gün kaldı',
    title: 'Yazışmalı',
    hint: 'Ne zaman istersen bir hamle. Kimse ekran başında beklemez.',
    needsAccount: 'Yazışmalı oyun için hesap gerekir',
    needsAccountHint: 'Haftalarca süren bir oyun, her girişinde seni yeniden bulmalı.',
    moveRefused: 'Hamle reddedildi.',
    noGame: 'Oyun yok. Rehberinden biriyle başlat.',
    newGame: 'Yeni oyun',
    newGameHint: 'Oyun ekranından, gün cinsinden süre seçerek başlar.',
    playSomeone: 'Biriyle oyna',
    yourTurnIn: 'Sıra sende: {temps}',
    waiting: 'Bekleniyor',
    finished: 'bitti · {resultat}',
    yourTurnShort: 'sıra sende · {temps}',
    waitingShort: 'bekliyor',
    overdue: 'süre geçti',
    hoursLeft: '{n} saat kaldı',
    resignConfirm: 'Bu oyun terk edilsin mi?',
    pickAGame: 'Soldan bir oyun seç ya da listenden biriyle yeni bir oyun başlat.',
    versus: 'rakip: {nom}',
    youPlayDay: '· rengin: {couleur} · hamle başına gün: {n}',
    youPlayDays: '· rengin: {couleur} · hamle başına gün: {n}',
    gameOver: 'Oyun bitti: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Temel matlar',
        texte:
          'Tek kalan şahı mat etmek: vezirle, kaleyle, iki kaleyle, iki fille ve son olarak gerçek bir yöntem isteyen tek mat olan fil ve atla. Bu teknikler olmadan taş kazanmak işe yaramaz.',
      },
      pawn: {
        nom: 'Piyon oyunsonları',
        texte:
          'Sadece şahlar ve piyonlar. Görünüşte en basit, aslında en acımasız olanlar: tek bir özensiz hamle kazancı beraberliğe çevirir. Opozisyon ve kare kuralı burada öğrenilir.',
      },
      bishop: {
        nom: 'Fil oyunsonları',
        texte:
          'Fil açık konumlarda güçlüdür ama karelerin yalnızca yarısını kontrol eder. Yanlış renkli fil tuzağı buradan gelir: bir piyon fazlayla kazanılacak oyunsonları berabere biter.',
      },
      knight: {
        nom: 'At oyunsonları',
        texte:
          'At yavaştır: tahtanın bir ucundan diğerine birkaç hamlede gider. Bu oyunsonlarında şahın yeri, atın yerinden çok daha önemlidir.',
      },
      'knight-bishop': {
        nom: 'File karşı at',
        texte:
          'Klasik karşılaşma. Açık konum ve iki kanatta piyonlar: fil üstündür. Kapalı konum ve kilitli piyonlar: at öne geçer.',
      },
      'rook-pawn': {
        nom: 'Kale ve piyon oyunsonları',
        texte:
          'Pratikte açık ara en sık görülenler. Lucena, Philidor, geçer piyonun arkasındaki kale: birkaç anahtar konum yüzlerce oyunu kurtarmaya ya da kazanmaya yeter.',
      },
      'rook-pieces': {
        nom: 'Taşlara karşı kale',
        texte:
          'File, ata, iki hafif taşa karşı kale. Puan saymanın neredeyse hiçbir şey söylemediği dengesiz güçler.',
      },
      queen: {
        nom: 'Vezir oyunsonları',
        texte:
          'Vezir durmadan şah çeker: bu oyunsonları zorunlu kazanç ile sürekli şah arasında, bıçak sırtında oynanır.',
      },
    },
    configurations: '{n} düzen',
    solvedOf: '{n} / {total} çözüldü',
    drawHeld: 'Beraberlik korundu!',
    missingBase: 'Oyun sonları kullanılamıyor',
    source: 'Konumlar {depot} kaynağından, GPL-3.0 lisansıyla.',
    missingBaseHint: 'Oyun sonları yakında dönecek. Birazdan yeniden dene.',
    title: 'Oyun sonu antrenmanı',
    intro:
      '{n} sınıflandırılmış konum. Sana bir hedef verilir, kazanmak ya da beraberliği korumak, bilgisayar da elinden geldiğince savunur. Sonuna kadar oynaman gerekir: ezberlenecek bir çözüm yok.',
    yourObjective: 'Hedefin',
    piecesCount: '{n} taş',
    solved: 'çözülmüş oyun sonu',
    difficultyOf: 'zorluk {n}/5',
    spokenDraw: 'Rengin: {couleur}. Beraberliği koru.',
    spokenMate: ' En iyi ihtimalle {n} hamlede mat var.',
    playAndWin: 'Rengin: {couleur}. Bu konumu kazan.{mat}',
    allFamilies: 'Tüm aileler',
    win: 'Kazan',
    holdDraw: 'Beraberliği koru',
    mateIn: ' · {n} hamlede mat',
    winWithMate: 'Kazan: en iyi ihtimalle {n} hamlede mat',
    wonMessage: 'Kazandın. Teknik artık senin.',
    drawnMessage: 'Beraberlik korundu. Tam da gereken buydu.',
    thisExercise: 'bu alıştırma',
    listenInstruction: 'Yönergeyi dinle',
    youPlay:
      'Rengin: {couleur}. Bilgisayar elinden geldiğince savunur: sana hiçbir şey bağışlamaz.',
    won: 'Kazandın!',
    missed: 'Hedef kaçtı',
    lost: 'Konum kaybedildi',
    retryWin:
      'Konum kazançtı. Yeniden dene: bir oyun sonunda tek bir isabetsizlik her şeyi harcamaya yeter.',
    retryDraw: 'Dayanman gerekiyordu. Şahın için tam doğru kareyi arayarak yeniden dene.',
    acquired: 'Teknik kazanıldı. Bir tık daha zor olan sonraki konuma geç.',
    fiftyMoves:
      'Elli hamle kuralı geçerlidir: ilerleme olmazsa oyun berabere ilan edilir; hedef kazanmaksa bu başarısızlıktır.',
  },

  clock: {
    sideTime: '{camp} — {temps}',
    noMove: 'Kayıtlı hamle yok.',
    noMoveHint: 'Elektronik tahta bağla, oyun kendiliğinden yazılsın.',
    intro:
      'Cihazı iki oyuncunun arasına koy. Herkes hamlesinden sonra kendi tarafına dokunur, mekanik saatteki gibi. Elektronik tahtayla hiçbir şeye dokunman gerekmez: hamleyi görür, saati değiştirir, oyunu yazar.',
    start: 'Başla: hamle beyazda',
    startHint: 'İlk dokunuş beyazın saatini süre eksiltmeden başlatır.',
    analyse: 'Oyunu analiz et',
    asSeenByBoard: 'Tahtanın gördüğü oyun',
  },

  savedAnalyses: {
    sourceLocal: 'Burada oynanan oyun',
    sourceChesscom: 'Chess.com’dan aktarıldı',
    sourceLichess: 'Lichess’ten aktarıldı',
    sourcePgn: 'Yapıştırılan PGN',
    depth: 'derinlik {n}',
    accuracy: 'isabet: %{n}',
    unshareAria: '{blancs} – {noirs} analizinin paylaşımını durdur',
    shareAria: '{blancs} – {noirs} analizini paylaş',
    title: 'Analizlerin',
    unshare: 'Paylaşımı durdur: bağlantı çalışmaz olur',
    share: 'Bağlantıyla paylaş, hesap gerekmez',
    forget: 'Bu analizi unut',
    forgetNamed: '{blancs} – {noirs} analizini unut',
    removeFailed: 'Geri çekilemedi.',
    linkRemoved: 'Bağlantı kaldırıldı',
    linkRemovedHint: 'Analize artık bu bağlantıyla ulaşılamaz.',
    shareFailed: 'Paylaşılamadı.',
    linkCopied: 'Bağlantı kopyalandı',
    shareLink: 'Paylaşım bağlantısı',
    deleteFailed: 'Silinemedi.',
    hint: 'Zaten hesaplandı: hemen açılırlar, motor yeniden çalışmaz.',
  },

  streak: {
    days: '{n} gün',
    dayOne: '{n} gün',
    daysShort: '{n} g',
    record: 'rekor: {n}',
    inARow: 'Üst üste {n} gün',
    inARowOne: 'Üst üste {n} gün',
    goToDaily: 'gün üst üste: günün bulmacasına git',
    seeStreak: 'gün üst üste: serini gör',
    streakOf: 'Seri: {n}',
    lastSevenDays: 'son yedi gün · bugün sağda',
    resetsToZero: 'Boş geçen bir gün, alevi sıfırdan başlatır.',
    todayBefore: 'Bugün:',
    questsOf: '/ {total} görev.',
    questOf: '/ {total} görev.',
    atStake: ' Serin tehlikede.',
    dailyAlreadyDone: 'Günün bulmacası zaten çözüldü',
    takeDaily: 'Günün bulmacasına git',
    ofOneDay: '{n} günlük seri',
    ofDays: '{n} günlük seri',
    dayCounts:
      '{n} görevden biri bile yapılınca gün sayılır; günün bulmacası da bunlardan biridir.',
    otherQuests: 'Diğer {n} görevi gör',
  },

  stakes: {
    listenStakes: 'Ne söz konusu, dinle: {nom}',
    spoken:
      '{nom}. {idee} Yapı: {structure} Beyazın planı: {planBlancs} Siyahın planı: {planNoirs} Tuzak: {piege}',
    forWhite: 'beyaz için',
    forBlack: 'siyah için',
    whitePlan: 'Beyazın planı',
    blackPlan: 'Siyahın planı',
    structure: 'Yapı',
    trap: 'Tuzak',
    guidedLesson: 'Rehberli ders',
    seeOnBoard: 'Tahtada gör',
  },

  errors: {
    somethingWrong: 'Bir şeyler ters gitti',
    somethingWrongHint:
      'Ekran gösterilemedi. Senin hatan değil ve büyük olasılıkla kalıcı değil: genellikle yeniden denemek yeter.',
    notFound: 'Bu sayfa yok',
    notFoundHint: 'Adres eski olabilir ya da aradığın oyun, profil veya çalışma silinmiş olabilir.',
    incidentRef: 'Olay numarası:',
    backHome: 'Ana sayfaya dön',
    playAGame: 'Bir oyun oyna',
  },

  arenas: {
    running: 'Sürüyor',
    scheduled: 'Yaklaşan',
    finished: 'Bitti',
    createFailed: 'Oluşturulamadı.',
    created: 'Arena oluşturuldu.',
    createdHint: 'Beş dakika sonra başlıyor.',
    soloBlurb:
      'Bilgisayara karşı sen. Seçilen ya da değişen güçte üç ila yedi rakip, puana göre sıralama.',
    title: 'Arenalar',
    hint: 'İstediğinde gel, istediğinde git. Oyun biter bitmez yeni rakip bulunur.',
    namePlaceholder: 'Arenanın adı: “Perşembe blitz”',
    nameAria: 'Yeni arenanın adı',
    create: 'Oluştur',
    createHint: 'Oyun başına 3 dakika, 45 dakikalık arena, 5 dakika sonra başlar.',
    none: 'Arena yok',
    noneSignedIn: 'Bir tane oluştur: beş dakika sonra başlar, diğerleri de yetişir.',
    noneSignedOut: 'Oluşturmak için giriş yap.',
    footer:
      'Arena kalabalıkla güzeldir: üç kişiyle kılık değiştirmiş bir bekleme odasıdır. Açmadan önce arkadaşlarına haber ver.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Kanat açılışları',
        texte: '1.e4 ya da 1.d4 d5 ile başlamayan her şey: İngiliz, Réti, Hollanda, Benoni.',
      },
      B: {
        nom: 'Yarı açık oyunlar',
        texte: '1.e4 ve ardından 1…e5 dışında bir hamle: Sicilya, Caro-Kann, Pirc, İskandinav.',
      },
      C: {
        nom: 'Açık oyunlar ve Fransız',
        texte: '1.e4 e5: İspanyol, İtalyan, şah gambiti ve ayrıca Fransız savunması.',
      },
      D: {
        nom: 'Kapalı oyunlar ve Grünfeld',
        texte: '1.d4 d5: vezir gambiti ve sayısız kolu, ayrıca Grünfeld.',
      },
      E: {
        nom: 'Hint savunmaları',
        texte: '2…d5 olmadan 1.d4 Af6: Nimzo-Hint, Vezir Hint, Şah Hint, Katalan.',
      },
    },
    englishName: 'İngilizce adı: {nom}',
    movesCount: '{n} hamle',
    movesCountOne: '{n} hamle',
    gamesCount: '{n} oyun',
    moveGames: '{coup}: {n} oyun',
    title: 'Açılışlar',
    subtitle: '3810 kayıtlı açılış, açıklamalı ve oynanabilir.',
    explorer: 'Gezgin',
    searchPlaceholder: 'Bir açılış ya da ECO kodu ara…',
    variations: 'varyant',
    playThis: 'Bu varyantı oyna',
    mainLine: 'Ana varyant',
    popularity: 'Popülerlik',
    whiteWins: 'Beyaz',
    draws: 'Berabere',
    blackWins: 'Siyah',
    catalogued: 'Katalogda {n} açılış.',
    bothColours: 'İki rengi de sen oynarsın',
    bothColoursAfter:
      '— bu bir çalışma tahtası, kimse cevap vermez. Hamle hamle ilerle, her dalın nereye gittiğini gör.',
    stakesLink: 'Kulüp düzeyindeki {n} açılışın amacı',
    exactlyListed: 'Konum birebir kayıtlı.',
    lastKnown: 'Bilinen son konum: {n}. hamle. Teoriden çıktın.',
    startHint:
      'Tahtada ilk hamleyi oyna ya da listeden bir açılış seç. Her dalın adı ve kodu var: açılışın giderek netleştiğini göreceksin.',
    unlisted: 'Bu konum katalogda yok. Bilinen bir hamle oyna ya da bir açılış seç.',
    continuations: 'Teorik devam yolları',
    searchOpening: 'Açılış veya ECO kodu ara…',
    searchAria: 'Açılış ara',
    searchTitle: 'Açılış ara',
    searchHint: 'Bir ad yaz (Sicilya, Fransız, Vezir Gambiti) ya da yukarıdan bir ECO cildi seç.',
    datasetNote: 'Veri kümesi {source}, kamu malı (CC0).',
    bandBeginner: 'Başlangıç',
    bandClub: 'Kulüp',
    bandStrong: 'Güçlü',
    whatIsPlayed: 'Burada ne oynanıyor',
    coverageBefore: 'İstatistiklerin kapsadığı ilk hamleler:',
    coverageStrong: '{n}',
    coverageAfter: '. Sonrasında her konum, yüzdenin bir anlam taşıması için fazla seyrek.',
    tooRare:
      'Bu konumdan bu seviyede kırktan az oyun: dürüst bir şey söylemek için çok az. Bilinen yolların dışındasın.',
    footer:
      '{parties} oyun · kapsanan {total} hamleden {coup}. · ikinci yüzde, hamle sırası olan tarafın skoru; beraberlik yarım puan sayılır.',
    masterGames: 'Usta oyunları',
  },

  chapitres: {
    c1: {
      titre: 'Taşlar ve yolları',
      objectif: 'Her taşı oynatabilmek ve şah matı tanımak.',
    },
    c2: {
      titre: 'Asılı taş bırakmamak',
      objectif: 'Her hamleden önce rakibin ne alabileceğine bakmak.',
    },
    c3: {
      titre: 'Taşları çıkarmak',
      objectif: 'Gelişim, rok, merkez: bu sırayla.',
    },
    c4: {
      titre: 'Çatal ve açmaz',
      objectif: 'En çok oyun kazandıran iki motifi görmek.',
    },
    c5: {
      titre: 'Kazanılmış oyunu bitirmek',
      objectif: 'Önce vezirle, sonra kaleyle mat etmek. Duraksamadan.',
    },
    c6: {
      titre: 'Saldırıya dayanmak',
      objectif: 'Panik yok: savun, sonra merkezden vur.',
    },
    c7: {
      titre: 'Taşların değerini saymak',
      objectif: 'Bir değişimin iyi olup olmadığını yapmadan önce bilmek.',
    },
    c8: {
      titre: 'Kendi açılışın',
      objectif: 'İlk sekiz hamleyi düşünmeden oynamak, iki renkle de.',
    },
    c9: {
      titre: 'Gambiti almak ya da reddetmek',
      objectif: 'Sunulan piyon ile onun götürdüğü zaman arasında karar vermek.',
    },
    c10: {
      titre: 'Piyon oyunsonları',
      objectif: 'Herkesin kaybettiği oyunsonunu kazanmak: şah ve piyonlar.',
    },
    c11: {
      titre: 'Hamle değil, plan',
      objectif: 'Rakibin bir zayıflığını seçip ona doğru üç hamle oynamak.',
    },
    c12: {
      titre: 'Güvenlik ağı yok',
      objectif: 'İpucu ve yorum olmadan koca bir oyun. Sadece sen.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'İlk adım',
      condition: '1. bölümü bitir',
    },
    'sans-faute': {
      nom: 'Hatasız',
      condition: 'Bir bölümde üç yıldız al',
    },
    triplette: {
      nom: 'Üçleme',
      condition: 'Üç bölümde üçer yıldız',
    },
    tacticien: {
      nom: 'Taktik gözü',
      condition: 'Kariyerde 25 bulmaca çöz',
    },
    erudit: {
      nom: 'Bilgi küpü',
      condition: 'Kariyerin on iki dersini de gör',
    },
    revanche: {
      nom: 'Rövanş',
      condition: 'Üst üste üç yenilgiden sonra kazan',
    },
    expeditif: {
      nom: 'Hızlı tren',
      condition: '25 hamleden kısa sürede bir oyun kazan',
    },
    chirurgien: {
      nom: 'Sağlam el',
      condition: 'Yardım istemeden bir düello kazan',
    },
    'mi-chemin': {
      nom: 'Yolun yarısı',
      condition: '7. bölüme ulaş',
    },
    'sans-filet': {
      nom: 'Güvenlik ağı yok',
      condition: '12. bölümü bitir',
    },
    couronne: {
      nom: 'Taç',
      condition: 'Kariyerin tamamını bitir',
    },
  },

  career: {
    tag: 'Kariyer modu',
    intro:
      '“Taşların nasıl gittiğini bilmek”ten “desteksiz tam bir oyun”a. Her bölümde bir ders, beş problem ve sana çalıştırdığı şey için seçilmiş bir rakip var.',
    needsAccount: 'Kariyer kaldığın yeri saklar.',
    needsAccountHint:
      'On iki bölümdeki yerini saklamak için hesap gerekir. Ücretsizdir: bir ad ve bir şifre.',
    restartConfirm: 'Kariyere ilk bölümden yeniden başlansın mı?',
    restartHint: 'Kariyer yıldızların, puanların ve başarıların silinecek.',
    restartAction: 'Yeniden başla',
    restarted: 'Kariyer sıfırlandı.',
    restartFailed: 'Yeniden başlanamadı.',
    finished: 'Kariyer bitti.',
    finishedHint:
      'On iki bölüm geride kaldı. Devamı insanlara karşı oynanır: asıl sürprizler orada başlar.',
    challengeSomeone: 'Birine meydan oku',
    doItAllAgain: 'Hepsini yeniden yap',
    restart: 'Baştan başlat',
    starsTitle: 'Tüm bölümlerde kazanılan yıldızlar',
    badgesTitle: 'Açılan başarılar',
    losingStreak: 'Art arda {n} yenilgi: olur böyle.',
    easedBefore: 'Rakip bu denemede',
    easedAfter:
      'seviyesine iner; toparlanman için yeterli. Derse yeniden bakmak çoğu zaman bir oyun daha oynamaktan yararlıdır: puan kaybettiren şey orada açıklanır.',
    easedNone:
      'Rakibin zaten merdivenin en zayıfı: daha yumuşağı yok. Derse yeniden bakmak çoğu zaman bir oyun daha oynamaktan yararlıdır: puan kaybettiren şey orada açıklanır.',
    reviewLesson: 'Dersi tekrar et',
    playAnyway: 'Yine de oyna',
    comingUp: 'yakında',
    starsOf3: '{n}/3 yıldız',
    chapterOf: 'Bölüm {n} / {total}',
    allDone: 'Her şey tamam: sonraki bölüm açılıyor.',
    streakNote: '{n} yenilgi: aleyhine sayılmaz, seni yalnızca galibiyetler ilerletir.',
    streakNotePlural: '{n} yenilgi: aleyhine sayılmaz, seni yalnızca galibiyetler ilerletir.',
    badges: 'Başarılar · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: '{pseudo} isteğini reddet',
    nowFriends: '{pseudo} da sana istek göndermişti: artık arkadaşsınız.',
    requestSent: '{pseudo} için istek gönderildi.',
    watchGameOf: '{pseudo} – {adversaire} oyununu izle',
    seeProfileOf: '{pseudo} profilini gör',
    title: 'Arkadaşlarım',
    hint: 'Oynadığın kişileri ekle, tek tıkla oyun başlat.',
    needsAccount: 'Rehber için hesap gerekir',
    needsAccountHint:
      'Arkadaşlar kullanıcı adıyla bulunur, bu yüzden sana da biri gerek. On saniye sürer, e-posta istemez.',
    challengeSent: '{pseudo} için meydan okuma gönderildi.',
    challengeSentHint: 'Yanıt bekleniyor.',
    copyRefused: 'Tarayıcı kopyalamayı reddetti.',
    copyRefusedHint: 'Bağlantıyı elle seç.',
    inviteTitle: 'Henüz burada olmayan birini davet et',
    inviteHint: 'Bu bağlantıyı gönder. Hesap açınca hemen arkadaş olursunuz.',
    oneRequest: 'Bir arkadaşlık isteği',
    manyRequests: '{n} arkadaşlık isteği',
    accept: 'Kabul et',
    decline: 'Reddet',
    addExisting: 'Kayıtlı birini ekle',
    searchPlaceholder: 'Kullanıcı adı…',
    searchAria: 'Oyuncu ara',
    nobodyNamed: 'Bu adda kimse yok. Davet bağlantısını gönder.',
    add: 'Ekle',
    myBook: 'Rehberim',
    timeControl: 'Süre',
    emptyBook: 'Henüz kimse yok. Davet bağlantısını gönder ya da kayıtlıysa kullanıcı adını ara.',
    cancelChallenge: 'Bu meydan okumayı geri çek',
    challengeSomeone: '{pseudo} oyuncusuna meydan oku',
    play: 'Oyna',
    removeFromBook: '{pseudo} adlı kişiyi listeden çıkar',
    remove: '{pseudo} oyuncusunu çıkar',
    pendingRequests: 'Bekleyen arkadaşlık istekleri:',
    pendingGames: 'Bekleyen oyunlar',
    linkGame: 'Bağlantıyla oyun',
    ratedSuffix: ' · puanlı',
    join: 'Katıl',
    deleteGame: 'Bu oyunu sil',
    expired: 'süresi doldu',
    expiresIn: '{temps} içinde sona eriyor',
    online: 'Çevrimiçi',
    offline: 'Çevrimdışı',
  },

  password: {
    title: 'Unutulan parola',
    disabled: 'Bu sunucuda e-postayla kurtarma açık değil.',
    intro: 'Hesabının adresini yaz: yeni parola seçmen için bağlantı göndeririz.',
    notPossible: 'Burada henüz mümkün değil',
    notPossibleHint: 'Bu sunucu şu an e-posta göndermiyor, bu yüzden bağlantı yollayamaz.',
    askTheHost: 'Bu siteyi barındırana yaz: erişimini geri verebilir. Parolan değişmedi.',
    backToSignIn: 'Girişe dön',
    sent: 'Gönderildi',
    sentBody: 'Bu adres bir hesaba aitse bağlantı yolda. Bir saat geçerlidir.',
    checkSpam: 'Birkaç dakikada gelmedi mi? İstenmeyen klasörüne bak.',
    emailLabel: 'E-posta adresi',
    emailHint: 'Kaydolurken verdiğin adres.',
    sending: 'Gönderiliyor…',
    sendLink: 'Bağlantıyı gönder',
    requestFailed: 'İstek başarısız.',
    serverUnreachable: 'Sunucuya ulaşılamıyor.',
    noEmailNote: 'Yalnızca adresi onaylanmış hesap kurtarılabilir.',
  },

  profile: {
    unavailable: 'Profil kullanılamıyor',
    addressConfirmed: 'Adres onaylandı: {adresse}',
    title: 'Profil',
    rating: 'Derece',
    eloAndPeak: 'Elo {elo} · en yüksek {record}',
    winsShort: '{n} G',
    drawsShort: '{n} B',
    lossesShort: '{n} M',
    provisional: 'geçici',
    gamesPlayed: 'oyun',
    winRate: 'Galibiyet',
    bestWin: 'En iyi galibiyet',
    statistics: 'İstatistikler',
    ratingHistory: 'Derece geçmişi',
    strengths: 'Güçlü yanlar',
    weaknesses: 'Geliştirilecekler',
    memberSinceDate: 'Üyelik: {date}',
    sinceGames: '{date} tarihinden beri, {parties} puanlı oyunda.',
    seeYouSoon: 'Görüşürüz!',
    deleteFailed: 'Silinemedi.',
    gameNotFound: 'Oyun bulunamadı.',
    gameNotFoundHint: 'Silinmiş olabilir.',
    analysisFailed: 'Analiz yapılamıyor.',
    noSuchAccount: '“{pseudo}” adlı hesap yok.',
    serviceDown: 'Profil hizmeti yanıt vermiyor. Biraz sonra dene.',
    seeLeaderboard: 'Sıralamayı gör',
    yourRatings: 'Puanların',
    theirRatings: 'Puanları',
    detailedStats: 'Ayrıntılı istatistikler',
    noRatedGame: 'Puanlı oyun yok',
    noRatedGameHint: 'Puanlar, başka bir hesaba karşı ilk puanlı oyundan sonra görünür.',
    challengeFriend: 'Bir arkadaşa meydan oku',
    ratingHistoryTitle: 'Puanın gelişimi',
    recentGames: 'Son oyunlar',
    noGameSaved: 'Kayıtlı oyun yok',
    unlistedOpening: 'kayıtlı olmayan açılış',
    halfMoves: '{n} yarım hamle',
    accuracySuffix: ' · %{n} isabet',
    analyseThisGame: 'Bu oyunu analiz et',
    analyseAgainst: '{adversaire} ile oyunu analiz et',
    forgetThisGame: 'Bu oyunu geçmişinden sil',
    forgetAgainst: '{adversaire} ile oyunu sil',
    collapseList: 'Listeyi daralt',
    showOthers: 'Diğer {n} oyunu göster',
    yourAccount: 'Hesabın',
    signOut: 'Çıkış yap',
    highestLowest: 'En yüksek: {max} · en düşük: {min}',
    today: 'bugün',
    yesterday: 'dün',
    daysAgo: '{n} g önce',
    weeksAgo: '{n} hf önce',
    emailToConfirm: 'Onaylanacak adres',
    emailNoMail:
      ' Bu sunucu henüz e-posta göndermiyor: şimdilik onaylanamaz, ama adresin kayıtlı kalır.',
    emailUntilThen: ' O zamana kadar şifreni kurtarmak için kullanılamaz.',
    linkResent: 'Bağlantı yeniden gönderildi.',
    linkResentHint: 'Gelen kutuna bak.',
    emailSent: 'Gönderildi',
    emailUnavailable: 'Kullanılamıyor',
    emailConfirm: 'Onayla',
    memberSince: 'Üyelik başlangıcı',
  },

  stats: {
    whatMeans: '{mot} ne demek',
    colourSplit: 'Beyazla {blancs}, siyahla {noirs}',
    title: 'İstatistiklerim',
    hint: 'Biten {n} oyununa göre.',
    needsAccount: 'İstatistikler için hesap gerekir',
    needsAccountHint:
      'Kayıtlı oyunlarından hesaplanır: hangilerinin senin olduğunu bilmemiz gerekir.',
    noGame: 'Henüz puanlı oyun yok',
    noGameHint: 'Bir arkadaşınla birkaç oyun oyna: istatistiklerin burada görünecek.',
    days30: '30 gün',
    year1: '1 yıl',
    all: 'Tümü',
    allGames: 'Tüm oyunlar',
    asWhite: 'Beyazla',
    asBlack: 'Siyahla',
    gamesCount: '{n} oyun',
    weakSpot: 'Zayıf noktan:',
    thisOpening: 'bu açılış',
    unlistedOpening: 'Listede olmayan açılış',
    weakSpotAfter:
      '— {parties} oyunda puanların %{taux} kadarı. Çalışmaya en çok değen devam yolu bu.',
    byOpening: 'Açılışa göre',
    noOpening: 'En az üç kez oynanan açılış yok: sonuç çıkarmak için erken.',
    bySpeed: 'Süreye göre',
    howGamesEnd: 'Oyunların nasıl bitiyor',
    wonCount: '{n} galibiyet',
    wonOne: '{n} galibiyet',
    scoreBefore: 'En iyi oran:',
    scoreAround: '(saat {heure} civarı). En düşük:',
    scoreAgainst: '(saat {heure} civarı).',
    serverHour:
      'Sunucu saati, seninki değil: saat dilimleri kaydedilmez. Fark yine de anlamlı, tam saat daha az.',
    clickToExplain:
      'Bir açılışın, bir temponun ya da bir oyun sonunun adı açılabilir: ne anlama geldiğini orada bulursun.',
    endings: {
      checkmate: 'Şah mat',
      resigned: 'Terk',
      timeout: 'Süre bitti',
      draw: 'Beraberlik',
      stalemate: 'Pat',
      abandoned: 'Rakip ayrıldı',
      aborted: 'İptal',
    },
  },

  systeme: {
    salon: {
      joined: '{name} oyuna katıldı.',
      disconnected: '{name} bağlantısı koptu.',
      declined: '{name} oynamak istemiyor. Oyun iptal edildi.',
      left: '{name} oyundan ayrıldı.',
      drawDeclined: 'Beraberlik reddedildi.',
      takeback: 'Hamle geri alındı.',
      hint: '{name} motordan ipucu istedi.',
      hintSomeone: 'Biri motordan ipucu istedi.',
      noShow: '{name} beklemedi. Oyun iptal edildi.',
      notReconnected: '{name} yeniden bağlanmadı.',
      idleAborted: 'Kimse oynamadı: oyun iptal edildi.',
      aborted: 'Oyun iptal edildi.',
      restarting: 'Sunucu yeniden başlıyor; oyun birazdan sürecek.',
    },
  },

  notifications: {
    title: 'Bildirimler',
    thisDeviceOnly: 'Yalnızca bu cihazda.',
    channelInvitation: 'Oyun davetleri',
    channelFriends: 'Arkadaşlar',
    channelCorrespondence: 'Yazışmalı',
    channelDailyChallenge: 'Günün meydan okuması',
    iosNeedsInstall:
      'iPhone ve iPad’de bildirimler yalnızca uygulama yüklüyken çalışır. Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun ve buraya simgeden dön.',
    unsupported: 'Bu tarayıcı bildirim alamaz.',
    needsAccount: 'Hesap gerekli: davet birine gönderilir.',
    refused:
      'Bu site için bildirimler reddedildi. Tarayıcı ayarlarından, adresin yanından izin ver.',
    refusedApp:
      'Uygulamanın bildirimleri kapalı. Telefon ayarlarından aç: Uygulamalar, Le Coup Parfait, Bildirimler.',
    active: 'Bu cihaza bildirim gelecek.',
    whenWaiting: 'Biri seni beklediğinde',
    whenWaitingHint: 'Bir oyun daveti, arkadaşlık isteği, yazışmalı oyunda sana karşı bir hamle.',
    dailyChallenge: 'Günün meydan okuması',
    dailyChallengeHint: 'Henüz dokunmadıysan günün sonunda bir hatırlatma.',
    sendTest: 'Deneme gönder',
    stop: 'Artık alma',
    blurb:
      'Bir arkadaşın davet ettiğinde haber, bir de günün görevi için hatırlatma. Başka bir şey yok.',
    enable: 'Bildirimleri aç',
  },

  settings: {
    title: 'Tercihler',
    subtitle: 'Her şey hemen uygulanır ve tarayıcında saklanır.',
    tabsLabel: 'Ayar grupları',
    tabs: {
      apparence: 'Görünüm',
      echiquier: 'Tahta',
      son: 'Ses',
      ia: 'Yapay zekâ asistanı',
      notifications: 'Bildirimler',
    },
    appearance: 'Görünüm',
    theme: 'Tema',
    themeHint: 'Tüm uygulamanın havasını değiştirir.',
    themes: {
      aurora: 'Koyu',
      clair: 'Açık',
    },
    board: 'Tahta',
    boardTexture: 'Tahta deseni',
    pieceSet: 'Taş takımı',
    pieceSetHint: 'Hepsi özgür lisanslı, bkz. katkılar sayfası.',
    display: 'Görünüm',
    defaultView: 'Varsayılan görünüm',
    pieceMaterial: 'Taşların malzemesi',
    material: 'Malzeme',
    pieceColours: 'Taş renkleri',
    whitePiecesColour: 'Beyaz taşların rengi',
    blackPiecesColour: 'Siyah taşların rengi',
    white: 'beyaz',
    black: 'siyah',
    colours3dOnly: 'Yalnızca 3B görünüm için: 2B taşların renkleri sabittir.',
    coordinates: 'Koordinatları göster',
    coordinatesHint: 'Tahta kenarlarında harfler ve sayılar.',
    legalMoveHints: 'Kurallı hamleleri göster',
    legalMoveHintsHint: 'Seçili taşın gidebileceği kareleri gösterir.',
    safetyHints: 'Hamleleri tehlikeye göre renklendir',
    safetyHintsHint:
      'Yeşil: kare güvenli. Kırmızı: taşı kaybedersin. Altın: malzeme kazanırsın. Öğrenme desteğidir, sonra kapat.',
    memo: 'Her hamleden önce kontrol listesi',
    memoHint:
      'Tahtanın altında cevapsız dört soru: hamlesi neyi değiştirdi, neye saldırıyor, sen neyi açıkta bırakıyorsun, en kötü cevabı ne. Puanlı oyunlarda de açık.',
    openingName: 'Oyun sırasında açılışın adı',
    openingNameHint: 'Oynanan açılışın adını hamle hamle gösterir.',
    announceOpening: 'Açılışı sesli söyle',
    announceOpeningHint: 'Ad değiştikçe koç söyler.',
    commentary: 'Yorum modu',
    commentaryHint:
      'Her hamleden sonra motor, ne oynayabileceğini ve nedenini gösterir. Arkadaşa karşı kullanılamaz.',
    commentaryPause: 'Okumanı bekle',
    commentaryPauseHint: 'Yorum modunda rakibin “Devam” demeni bekler.',
    lastMoveHighlight: 'Son hamleyi vurgula',
    notation: 'Hamle notasyonu',
    notationLetters: 'Harfler — Nf3, Qxd5+',
    notationFigurine: 'Figürler — ♘f3, ♕xd5+',
    notationHint: 'Figürlü yazım kitaplarda kullanılır: hiçbir dile bağlı değildir.',
    whiteAlwaysBottom: 'Beyaz hep altta',
    whiteAlwaysBottomHint: 'Tahtayı senin rengine çevirmek yerine sabitler.',
    highlightCheck: 'Şahı göster',
    highlightCheckHint: 'Saldırıya uğrayan şahın çevresinde kırmızı ışık.',
    premove: 'Ön hamlelere izin ver',
    premoveHint: 'Rakibinin sırasında oyna; o oynar oynamaz hamlen yapılır.',
    evalBarInGame: 'Oyun sırasında değerlendirme çubuğu',
    evalBarInGameHint:
      'Önerilmez: oynarken değerlendirmeyi görmek, kendin değerlendirmeyi öğrenmeni engeller.',
    animationSpeed: 'Animasyon hızı',
    animationInstant: 'anında',
    effects: 'Görsel efektler',
    effectsHint: 'Arayüz takılıyorsa efektleri azalt.',
    effectsHigh: 'Gösterişli',
    effectsLow: 'Performans',
    effectsDetail:
      'Gösterişli: cam, gölge, ışıltı ve yansıma. Performans: hepsi kapalı, aynı uygulama ama daha hafif.',
    sound: 'Ses',
    soundEffects: 'Ses efektleri',
    soundEffectsHint: 'Hamle, alış ve şah için ayrı sesler.',
    haptics: 'Titreşim',
    hapticsHint: 'Telefonun hamlede, alışta ve matta titrer.',
    voiceEnabled: 'Sesli yorum',
    voiceEnabledHint: 'Koç, derslerde ve analizde açıklamalarını sesli okur.',
    volume: 'Ses düzeyi',
    speechEngine: 'Ses motoru',
    engineNeural: 'Nöral ses (önerilir)',
    engineSystem: 'Tarayıcı sesi',
    engineHint:
      'Nöral ses kendi sunucunda üretilir, üçüncü taraf yok. Daha doğal ama biraz geç başlar.',
    neuralVoice: 'Nöral ses',
    neuralVoiceFirst: 'İlk kullanılabilir ses',
    browserVoiceFallback: 'Tarayıcı sesi (yedek)',
    voiceSelect: 'Ses',
    systemDefaultVoice: 'Sistemin varsayılan sesi',
    voiceOnline: '(çevrimiçi)',
    noVoices: 'Bu dil için ses yok. Sistem ayarlarından yükle.',
    voiceRate: 'Konuşma hızı',
    voicePitch: 'Ses tonu',
    announceMoves: 'Her hamleyi söyle',
    announceMovesHint: 'Hamleyi sesli okur. Ekrana bakmadan oynamak için iyidir.',
    testVoice: 'Sesi dene',
    testVoiceNeural: 'Nöral ses',
    testVoiceBrowser: 'Tarayıcı sesi',
    neuralUnavailable: 'Doğal ses kullanılamıyor: cihazının sesi konuşuyor.',
    language: 'Dil',
    languageHint: 'Arayüzün dili. Dersler ve açıklamalar Fransızca ya da İngilizce kalır.',
    languageGroupLabel: 'Arayüz dili',
    languageCoverage:
      'Fransızca ve İngilizce tamdır. Diğer dillerde eksik kalanlar İngilizce görünür.',
    account: 'Hesap',
    reset: 'Varsayılan ayarlara dön',
    resetConfirm: 'Tüm ayarlar sıfırlansın mı?',
    preview: 'Canlı önizleme',
    previewHint: 'Kareler “{damier}”, taşlar “{pieces}”. Hamlelerini görmek için bir taşa tıkla.',
  },

  editor: {
    emptySquare: '{c}, boş',
    pieces: {
      wp: 'Beyaz piyon',
      wn: 'Beyaz at',
      wb: 'Beyaz fil',
      wr: 'Beyaz kale',
      wq: 'Beyaz vezir',
      wk: 'Beyaz şah',
      bp: 'Siyah piyon',
      bn: 'Siyah at',
      bb: 'Siyah fil',
      br: 'Siyah kale',
      bq: 'Siyah vezir',
      bk: 'Siyah şah',
    },
    legalMoves: '{n} kurallı hamle.',
    legalMovesOne: '{n} kurallı hamle.',
    title: 'Konum düzenleyici',
    hint: 'Başka yerde gördüğün bir konumu kur, sonra analiz et ya da oyna.',
    needAKing: 'Her renkten bir şah olmalı.',
    oneKingEach: 'Her renkten yalnızca bir şah olabilir.',
    pawnOnEdge: 'Piyon ilk ya da son yatayda duramaz.',
    impossible: 'İmkânsız konum: bir şah şimdiden alınabilir.',
    incomplete: 'Konum eksik.',
    startingPosition: 'Başlangıç konumu',
    analyseThis: 'Bu konumu analiz et',
    playVsComputer: 'Bilgisayara karşı oyna',
    pieceToPlace: 'Yerleştirilecek taş',
    fenAria: 'FEN biçiminde konum',
  },

  board: {
    arrowExplanation: '{coup} hamlesinin açıklaması',
    title: 'Elektronik tahta',
    hint: 'Kendi tahtanda oyna, oyun seni izler.',
    connect: 'Elektronik tahta bağla',
    promotionOn: '{case} karesinde terfi: hangi taş?',
    pieceQueen: 'Vezir',
    pieceRook: 'Kale',
    pieceBishop: 'Fil',
    pieceKnight: 'At',
    pieceKing: 'Şah',
    piecePawn: 'Piyon',
    disconnect: 'Bağlantıyı kes',
    upsideDown: 'Tahta ters kurulmuş: bunu hesaba katıyoruz, bir şey değiştirme.',
    noLeds: 'Bu tahtanın ışığı yok: düzeltilecek kareler burada listelenir.',
    toFix: 'Düzeltilecek',
    pieceInHand: 'Elde taş',
    ready: 'Hazır',
  },

  explain: {
    seeOnBoard: '“{terme}” terimini tahtada gör',
    noExplanation: '“{cle}” için açıklama yok: uygulama bu durumu henüz adlandıramıyor.',
    yourGamesBefore: 'Oyunların:',
    yourGamesAfter: '· alınan puan:',
    pointsScored: '%',
    endedThusBefore: 'Böyle biten oyunların:',
    endedThusMiddle: ', bunların',
    wonSuffix: 'tanesi kazanıldı.',
    wonSuffixOne: 'tanesi kazanıldı.',
    definingMoves: 'Onu belirleyen hamleler',
    youPlayedItBefore: 'Oynadığın oyun sayısı:',
    youPlayedItAfter: '·',
    inGlossary: '“{terme}” terimini sözlükte gör',
    readingBook: 'Açılış kitabı okunuyor…',
    notInBook: 'Bu açılış kitapta yok: adı oyunla birlikte kaydedilmiş.',
    withWhite: 'beyazla {n} · alınan puan:',
    exploreOpening: 'Bu açılışı incele',
  },

  homeIn: {
    seeTheMap: 'Haritayı gör',
    hello: 'Merhaba {pseudo}',
    startCareer: 'Kariyerine başla',
    reviewPath: 'Geçilen yola yeniden bak',
    start: 'Başla',
    analyseAGame: 'Bir oyunu analiz et',
  },

  chemin: {
    rankPoints: '{rang} · {xp} puan',
    nextRankAt: '{rang}: {seuil}',
    topRank: 'en yüksek rütbe',
    rankAria: 'Kariyer rütbesi: {rang}, {xp} puan. Kariyerini gör',
    tierOf: 'Basamağın · {n} / {total}',
    tierUnknown: 'Kademen',
    tierBounds: '{min} – {max}',
    tierBoundsTop: '{min} ve üzeri',
    estimatedAt: 'tahmini {elo}',
    tierAria: 'Basamak {n} / {total}, sonrakine giden yolun %{pct} kadarı',
    whatCostsPoints: 'Sana puan kaybettirenler',
    noLevelTitle: 'Hangi seviyedesin?',
    noLevelText:
      '{n} konum, seni {total} basamaktan birine yerleştirmeye ve neye çalışacağını bilmeye yeter.',
    takeTest: 'Seviye testini yap',
    nextStep: 'Sıradaki adım · bölüm {n} / {total}',
    chaptersAria: 'Bölüm {n} / {total}',
    stepDone: 'tamam',
    duelAgainst: 'Düello: {adversaire}',
    aboutElo: '≈ {elo}',
    continue: 'Devam et',
    careerDone: 'Kariyer tamamlandı',
    careerBlurb: 'İlk hamleden ilk temiz galibiyete {n} bölüm.',
    daily: 'Günün meydan okuması',
    dailyTodo: 'Yapılacak',
    dailyDone: 'Çözüldü',
    dailyTodoHint: 'Tek konum · oyna',
    dailyDoneHint: 'Bugün {xp} / {total} puan',
    streak: 'Seri',
    days: '{n} gün',
    daysOne: '{n} gün',
    alsoForYou: 'Senin için ayrıca',
    reviewLastGame: 'Son oyununu gözden geçir',
    reviewLastGameAgainst: '{adversaire} ile oyununu gözden geçir',
  },

  daily: {
    pointsOf: '{n} / {total} puan',
    title: 'Bugün',
    questsDone:
      'Görevler: {faites} / {total} · {xp} / {max} puan · sonraki konum gece yarısı gelir',
    oneQuestDone:
      'Görevler: {faites} / {total} · {xp} / {max} puan · sonraki konum gece yarısı gelir',
    drawing: 'Günün konumu seçiliyor…',
    unavailable: 'Günün görevi şu an yok: bulmaca veritabanı henüz yüklenmemiş olabilir.',
    hint: 'Seviyende ortak bir bulmaca ve üç görev, gece yarısına kadar.',
    doneToday: 'Günün bulmacası tamam',
    harder: 'Daha zor:',
    otherQuests: 'Günün diğer görevleri',
    pointsAria: 'Bugünün puanları',
    collapse: 'Günün bulmacasını kapat',
    done: 'Bulmaca tamam',
    findTheMove: 'Kazandıran hamleyi bul',
    tierLevel: '{tranche} · seviye {cote}',
    levelOnly: 'Seviye {cote}',
    comeBackTomorrow: ' · yarın yine gel',
    onePosition: ' · tek bir konum',
    needsAccount: 'Günün bulmacası için hesap gerekir, ücretsiz ve reklamsız.',
    needsAccountHint:
      'Herkes için aynıdır ve serine sayılır: hesap yoksa kimseye yazılamaz. Oynamak, öğrenmek ve analiz etmek hesapsız da açıktır.',
  },

  auth: {
    signIn: 'Giriş',
    signUp: 'Hesap oluştur',
    username: 'Kullanıcı adı',
    email: 'E-posta adresi',
    password: 'Parola',
    passwordConfirm: 'Parolayı doğrula',
    submitSignIn: 'Giriş yap',
    submitSignUp: 'Hesabımı oluştur',
    noAccount: 'Henüz hesabın yok mu?',
    hasAccount: 'Zaten kayıtlı mısın?',
    orGuest: 'ya da hesapsız devam et',
    emailOptional: 'isteğe bağlı — yalnızca parolanı kurtarmak için kullanılır',
    usernameHint: '3 ila 20 karakter: harf, rakam, tire ve alt çizgi.',
    passwordHint: 'En az 8 karakter.',
    signInTitle: 'Seni yeniden görmek güzel',
    signUpTitle: '**Le Coup Parfait** ailesine katıl',
    signInBlurb: 'Puanına, oyunlarına ve ilerlemene kaldığın yerden devam et.',
    signUpBlurb: 'Bir kullanıcı adı, bir parola. Hepsi bu ve sonsuza dek ücretsiz.',
    usernameHintLong: '3 ila 20 karakter: harf, rakam, tire, alt çizgi.',
    passwordHintLong: 'En az 8 karakter. Uzunluk, sembollerden daha önemlidir.',
    forgotPassword: 'Parolanı mı unuttun?',
    emailHint: 'İsteğe bağlı. Yalnızca şifreni kurtarmak için. Kimseyle paylaşılmaz.',
    emailHintNoMail:
      'İsteğe bağlı ve şimdilik işe yaramaz: bu sunucu henüz e-posta göndermiyor, kaybolan parola kurtarılamaz. Aklında kalacak birini seç.',
    trySuggestion: '“{pseudo}” adını dene',
    continueWithout: 'veya hesapsız devam et →',
    whatAccountAdds:
      'Oynamak, öğrenmek, bulmaca çözmek ve analiz hesapsız çalışır. Hesap; kariyeri, kayıtlı analizleri, günün görevini, serini, puanını ve geçmişini ekler.',
    invitesYou: '{pseudo} seni oynamaya davet ediyor',
    pickNameAndPlay: 'Bir ad seç ve oyuna gir. Hesap gerekmez.',
    yourName: 'Adın',
    play: 'Oyna',
    orSignUpBelow:
      'Ya da aşağıda hesap oluştur: {pseudo} listene katılır, puanın oyundan oyuna kalır.',
    gameFailed: 'Oyun başlatılamadı.',
    serverUnreachable: 'Sunucuya ulaşılamıyor.',
    accountsUnreachable: 'Hesap hizmetine ulaşılamıyor. Hesapsız oynamayı sürdürebilirsin.',
    welcome: 'Hoş geldin, {pseudo}.',
    welcomeBack: 'Seni yeniden görmek güzel, {pseudo}.',
    language: 'Dil',
    languageHint:
      'Hesabının dili: giriş yaptığın her cihazda onu bulursun. Tercihlerden istediğin zaman değiştirebilirsin.',
    welcomeHint: 'Hesabın hazır. Birkaç ayar, sonra oyun.',
    skipAll: 'Atla, sonra yaparım',
    nothingFinal: 'Hepsi ayarlarında ve profilinde. Hiçbiri kesin değil.',
    avatarTitle: 'İşte avatarın',
    avatarHint: 'Rastgele seçildi, ilk günden tanınasın diye. Beğenmezsen başka birine dokun.',
    avatarYours: 'Avatarın',
    avatarPick: 'Bu avatarı seç',
    avatarFailed: 'Değiştirilemedi.',
    levelTitle: 'Seviyen aşağı yukarı ne?',
    levelHint: 'Önerilecek ilk rakibi belirler. Puanını oynayarak kazanırsın.',
    levelBeginner: 'Yeni başlıyorum',
    levelBeginnerHint: 'Oyunu keşfediyorum ya da yalnızca kuralları biliyorum.',
    levelCasual: 'Ara sıra oynarım',
    levelCasualHint: 'Aileyle, arkadaşlarla, çalışmadan.',
    levelRegular: 'Düzenli oynarım',
    levelRegularHint: 'Çevrimiçi yaklaşık iki oyundan birini kazanırım.',
    levelClub: 'Kulüpte oynarım',
    levelClubHint: 'Açılışlarım var, yaygın taktikleri görürüm.',
    levelStrong: 'Güçlü oynarım',
    levelStrongHint: 'Resmî puanım ya da çevrimiçi dengi var.',
    eloTitle: "Elo'n kaç?",
    eloHint: 'Biliyorsan federasyondaki ya da başka sitedeki. Yalnızca ilk rakibi belirler.',
    eloField: "Elo'm",
    orPlaceYourself: 'Ya da kabaca seç',
    orYourRating: "Ya da Elo'n:",
    yourEloAria: 'Elo puanın',
    dontKnow: 'Bilmiyorum, ölç',
    dontKnowHint: 'On iki konum, altı dakika. Puanın değişmez.',
    firstOpponentBefore: 'Önerilen ilk rakip:',
    firstOpponentLevel: 'seviye {niveau}',
    firstOpponentElo: 'yaklaşık {elo} Elo',
    firstOpponentAfter: '{paliers} basamağın hepsine kaydırıcıyla ulaşabilirsin.',
    themeTitle: 'Havanı seç',
    themeHint: 'Değişiklik anında görünür. “Kontrast” güneş altında ve yorgun gözler için.',
    coachTitle: 'Koç sana eşlik etsin mi?',
    coachHint: 'Her hamleden sonra: değeri neydi, ne oynayabilirdin ve neden.',
    coachCommentaryHint: 'Başlarken önerilir. Oyun sırasında tek tıkla kapanır.',
    coachVoice: 'Açıklamaları sesli oku',
    coachVoiceHint: 'Gözünü tahtadan ayırmamak için. Cihaz sessizdeyse çalışmaz.',
    notificationsTitle: 'Arkadaşın davet edince haberin olsun',
    notificationsHint:
      'Davet beş dakikada biter: bildirim olmazsa kaçırırsın. Başka bir şey göndermeyiz.',
    notificationsOn: 'Bu cihazda açık.',
    notificationsEnable: 'Bildirimleri aç',
    notificationsRefused: 'Tarayıcın bu site için reddetti. Adresin yanından izin verebilirsin.',
    installManualTitle: 'Ana ekranına koy',
    installManualHint:
      "Tarayıcının paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun. iPhone ve iPad'de bildirimleri de açar.",
    installNoStore: 'Mağazadan indirilecek bir şey yok: aynı site, öbür uygulamalarının yanında.',
    installTitle: 'Uygulamayı yükle',
    installHint: 'Ana ekranında bir simge, tam ekran. Mağazadan indirecek bir şey yok.',
    install: 'Yükle',
    installDone: 'Tamam, ya da tarayıcın bunu menüsünden yapar.',
    errors: {
      usernameTaken: 'Bu kullanıcı adı alınmış.',
      invalidCredentials: 'Kullanıcı adı ya da parola hatalı.',
      weakPassword: 'Parola çok kısa (en az 8 karakter).',
      invalidUsername: 'Geçersiz ad: 3 ila 20 alfanümerik karakter.',
      usernameTooShort: 'Ad çok kısa: en az üç karakter.',
      usernameTooLong: 'Ad çok uzun: en çok yirmi karakter.',
      usernameCharacters:
        'Kullanıcı adında boşluk ve özel harf olmaz: aynı zamanda profilinin adresidir. Yalnızca harf, rakam, tire ve alt çizgi.',
      linkExpired: 'Bu bağlantının süresi doldu ya da hiçbir şeye ait değil. Yenisini iste.',
      emailTaken: 'Bu adres zaten kullanılıyor.',
      generic: 'Bir şeyler ters gitti. Tekrar dene.',
    },
    google: {
      button: 'Google ile devam et',
      or: 'veya',
      expired: 'Süre doldu: “Google ile devam et” ile baştan başla.',
      alreadyUsed: 'Bu Google hesabı bu sitede başka bir hesaba bağlı.',
      failCancelled: 'Google ile giriş iptal edildi.',
      failRefused: 'Google kimliğini doğrulayamadı. Tekrar dene.',
      failUnavailable: 'Bu sunucuda Google ile giriş yok.',
      failKnownEmail:
        'Bu sitedeki bir hesap bu Google hesabının adresini zaten kullanıyor ve ona bağlanamaz. Kullanıcı adınla gir.',
      chooseTitle: 'Geriye bir kullanıcı adı kaldı',
      chooseHello: 'Merhaba {nom}!',
      chooseBlurb: 'Google hesabın doğrulandı. Oyunlarda ve sıralamada görünecek adı seç.',
      chooseSubmit: 'Hesabımı oluştur',
      chooseExpired: 'Bu kaydın süresi doldu.',
      chooseRestart: 'Google ile baştan başla',
      mergeTitle: 'Zaten hesabın var mı?',
      mergeBlurb:
        '“{pseudo}” hesabı Google hesabının adresini zaten kullanıyor. Seninse parolasını yaz: sonra ona Google ile girebilirsin.',
      mergeSubmit: 'Hesabıma bağla',
      mergeOtherQuestion: 'Senin hesabın değil mi?',
      mergeOtherLink: 'Yeni bir tane oluştur',
      mergeWrongPassword: 'Bu hesabın parolası bu değil.',
      mergeDone: 'Google, {pseudo} hesabına bağlandı: artık onunla girebilirsin.',
      link: 'Google hesabımı bağla',
      linked: 'Google ile giriş açık',
      linkedNow: 'Google hesabın bağlandı: artık onunla girebilirsin.',
      linkedElsewhere: 'Bu Google hesabı bu sitede başka bir hesaba bağlı.',
      noPasswordDelete:
        'Hesabın Google ile oluşturuldu ve parolası yok: onay için kullanıcı adın yeter.',
    },
  },

  about: {
    licence: 'Özgür yazılım · AGPL-3.0',
    title: 'Le Coup Parfait hakkında',
    whatBefore: "Le Coup Parfait'nin amacı",
    whatStrong: 'öğrenmek',
    whatAfter:
      ', yalnızca oynamak değil. Fark tek bir şeyde: hata yaptığında araç sana sadece bir sayı göstermez, neyi kaçırdığını satranççıların kullandığı sözcüklerle söyler.',
    freeTitle: 'Neden ücretsiz',
    free1:
      "Çünkü burada hiçbir şey pahalı değil. Motor, Stockfish, özgür ve ücretsiz. Açılış ve problem verileri kamu malı, Lichess'in armağanı. Taşlar ve sesler özgür lisanslı. Ses, bu sunucuda çalışan özgür bir modelden ya da işletim sisteminden gelir: hiçbiri ücretli bir hizmetten geçmez.",
    free2:
      'Geriye yalnızca barındırma kalıyor ve bu uygulama mütevazı bir makinede çalışacak şekilde yapıldı. Ücretli özellik, abonelik ya da günlük sınır yok; ileride de planlanmıyor.',
    dataTitle: 'Verilerine ne oluyor',
    data1:
      'İzleyici yok, reklam yok, ziyaretçi ölçümü yok. Yazı tipleri bu sunucudan gelir, IP adresin başka yere gitmesin diye. Yine de dışarı çıkanlar, o da yalnızca kullandığında (Lichess tablolarına gönderilen oyun sonları, oyunlarını içe aktarma, yapay zekâ asistanı, bildirimler), gizlilik politikasında anlatılır.',
    data2:
      'Tercihlerin tarayıcında durur. Hesap açarsan kullanıcı adını, parolanın özetini, puanlarını, oyunlarını ve ilerlemeni saklarız. E-posta isteğe bağlıdır ve yalnızca unutulan parolayı kurtarmaya yarar. Hesabını istediğin an silebilirsin.',
    privacyLink: 'Gizlilik politikasını oku',
    howTitle: 'Nasıl işliyor',
    how1: "İki motor birlikte çalışır. Tarayıcında Stockfish'in WebAssembly sürümü her hamleden sonra hiçbir yere bir şey göndermeden anında görüş bildirir. Sunucuda yerel bir sürüm, tam oyun analizleri için tüm gücüyle çalışır.",
    how2Before: 'Açıklamalar bir dil modelinden değil, bu proje için yazılmış bir',
    how2Strong: 'geometrik çözümleyiciden',
    how2After:
      'gelir: tahtada çatalları, açmazları, şişleri, geçer piyonları ve ileri karakolları, kırk kadar motifi tanır ve metni bunlardan yazar. Bu yüzden söylediği her şey tahtada doğrulanabilir ve aynı konum her zaman aynı açıklamayı verir.',
    selfHostTitle: 'Kendin barındır',
    selfHostBefore:
      'Kod AGPL lisanslı. İndirebilir, değiştirebilir ve evinde çalıştırabilirsin: tek bir',
    selfHostAfter:
      'yeterli. Zaten böyle düşünüldü: sen ve arkadaşların için, kimseye bağlı olmayan bir kurulum.',
    numbersTitle: 'Birkaç sayıyla',
    openings: 'adı olan açılış',
    puzzles: 'taktik problemi',
    lessons: 'rehberli ders',
    levels: 'rakip seviyesi',
    personalities: 'kişilik, her biri kendi tarzında',
    chapters: 'kariyer bölümü',
    words: 'yalın dille açıklanan sözcük',
    tablebases: 'taş: kusursuz oynanan oyun sonları',
    credits: 'Kullanılan kaynakların emeği geçenleri ve lisansları',
  },

  lesson: {
    stepOf: 'Adım {n} / {total}',
    wrongMove: 'Beklenen hamle bu değil. Tekrar dene.',
    cannotShow: 'Hamle burada gösterilemiyor.',
    notFound: 'Ders bulunamadı',
    notFoundHint: 'Bu ders yok ya da adı değişti.',
    backToCurriculum: 'Programa dön',
    yourTurn: 'Sıra sende.',
    coach: 'Koç',
    muteCoach: 'Koçu sustur',
    unmuteCoach: 'Koçun sesini aç',
    replay: 'Tekrar dinle',
    previous: 'Önceki',
    nextLesson: 'Sonraki ders',
    replayStep: 'Bu adımı tekrarla',
    trapBrief: 'Başlamadan önce',
    trapOpening: 'Açılış',
    trapSide: 'Rengin',
    trapSideWhite: 'Beyazla oynuyorsun',
    trapSideBlack: 'Siyahla oynuyorsun',
    trapRisk: 'Rakip kanmazsa',
    trapTheme: 'Motif',
    trapLength: '{minutes} dk · {steps} adım',
    trapDiscover: 'Keşfet',
    trapDiscoverHint: 'koç her hamleyi açıklar',
    trapResume: 'Devam et',
    trapResumeHint: '{n}. adımdasın',
    trapRevise: 'Tekrar et',
    trapReviseHint: 'devam yolunu yardımsız oyna',
    trapVerified: 'Devam yolu hamle hamle doğrulandı',
    trapBackToBrief: 'Özete dön',
    revisionBadge: 'Tekrar',
    revisionSilent: 'Koç susuyor. Devam yolunu ezberden oyna.',
    revisionWatch: 'İzle: bu hamle kendiliğinden oynanır.',
  },

  lessonNew: {
    appendixHeading: 'Ek',
    appendixInline: 'ek',
  },

  lessonExtra: {
    theMoveWas: 'Hamle {coup} idi. Devam etmek için onu oyna.',
    showMe: 'Bana göster',
    finish: 'Bitir',
    carryOn: 'Devam et',
  },

  draw: {
    namesPlaceholder: 'Zeynep\nEmre\nElif\nMert',
    title: 'Kura',
    intro:
      'Bir oyunun renkleri, bir turun eşleşmeleri, sıra. Herkesin gördüğü, kimsenin itiraz etmediği bir kura.',
    what: 'Ne çekilecek',
    colours: 'Renkler',
    pairs: 'Eşleşmeler',
    firstPlayer: 'Birinci oyuncu',
    secondPlayer: 'İkinci oyuncu',
    player1: 'Oyuncu 1',
    player2: 'Oyuncu 2',
    drawAgain: 'Yeniden çek',
    white: 'Beyaz',
    black: 'Siyah',
    hasColour: 'rengi: {couleur}',
    playersCount: '{n} oyuncu',
    onePlayer: '{n} oyuncu',
    table: 'Masa {n}',
    sitsOut: 'bu turu boş geçiyor.',
    drawOrder: 'Sırayı çek',
    order: 'Sıra',
    drawColours: 'Renkleri çek',
    result: 'Kura sonucu',
    playersOnePerLine: 'Oyuncular, her satırda bir',
    noName: 'Henüz isim yok.',
    oddNumber: '— tek sayı: biri boş geçecek.',
    redoPairs: 'Eşleşmeleri yenile',
    makePairs: 'Eşleştir',
    tables: 'Masalar',
    reshuffle: 'Yeniden karıştır',
  },

  arena: {
    soloTitle: 'Bilgisayara karşı turnuva',
    howMany: 'Kaç rakip',
    opponentsCount: '{n} rakip',
    gamesToPlay: '{n} oyun oynanacak',
    theirStrength: 'Güçleri',
    level: 'Seviye',
    randomRange: 'Rakipler yaklaşık {min} ile {max} Elo arasından seçilir.',
    sameStrength: 'Bütün rakipler yaklaşık {elo} Elo olur.',
    opponentMissing: 'Rakip bulunamadı.',
    roundOf: 'Tur {n} / {total}',
    rankOf: 'Sıra: {rang} / {total}. Puan: {points}.',
    rankOfOne: 'Sıra: {rang} / {total}. Puan: {points}.',
    newTournament: 'Yeni turnuva',
    standings: 'Puan durumu',
    eloGamesPlayed: '{elo} Elo · oyun: {n}',
    eloOneGamePlayed: '{elo} Elo · oyun: {n}',
    yourRound: 'Tur {n} · senin oyunun',
    youPlay: '{elo} Elo · rengin: {couleur}',
    round: 'Tur {n}',
    back: '← Turnuvalara dön',
    onlyHuman: 'Tek insan sensin. Her rakiple bir kez oynarsın, sıralama puanla olur.',
    levelHint: 'Seviye bir referanstır: rastgele modda rakipler onun çevresinden seçilir.',
    variedStrengths: 'Farklı güçler',
    sameLevel: 'Hepsi aynı seviyede',
    aroundLevel: 'Seviye çevresinde',
    composeField: 'Kadroyu kur',
    recompose: 'Rakipleri yeniden seç.',
    yourTournament: 'Turnuvan',
    youWin: 'Turnuvayı kazandın.',
    tryStronger: 'Daha güçlü bir kadroyla dön: böyle öğrenilir.',
    fullStandings: 'Tam sıralama aşağıda, oyun oyun.',
    abandon: 'Bu turnuvayı bırak',
    playThisGame: 'Bu oyunu oyna',
    results: 'Sonuçlar',
    simulatedTitle: 'Sonuç Elo farkına göre kurayla belirlendi; oyun oynanmadı.',
    simulated: 'benzetim',
  },

  studies: {
    noChapterShort: 'Bölüm yok',
    defaultChapterTitle: 'Bölüm {n}',
    title: 'Etütlerim',
    hint: 'Notlu konumlar sakla: açılışların, anlamak istediğin bir oyun, bir oyunsonu teması.',
    needsAccount: 'Etütler için hesap gerekir',
    needsAccountHint:
      'Etüt sana aittir ve bir dahaki sefere yerinde olmalı: kime ait olduğunu bilmeliyiz.',
    createFailed: 'Oluşturulamadı.',
    newTitlePlaceholder: 'Etüdün adı: “1.e4’e karşı savunmam”',
    newTitleAria: 'Yeni etüdün adı',
    create: 'Oluştur',
    empty: 'Henüz etüt yok. En yararlısıyla başla: oynadığın ama henüz anlamadığın açılış.',
    chapters: 'bölüm: {n}',
    oneChapter: 'bölüm: {n}',
    updatedOn: ' · güncelleme: ',
    shareable: 'Bağlantıyla paylaşılıyor',
    private: 'Özel',
    shareableShort: 'Paylaşılan',
    linkCopied: 'Bağlantı kopyalandı.',
    linkCopiedHint: 'Bağlantıyı açan artık etüdü görebilir.',
    copyRefused: 'Kopyalama reddedildi.',
    copyRefusedHint: 'Adresi elle seç.',
    notFound: 'Etüt bulunamadı',
    notFoundHint: 'Yok ya da yazarı paylaşmamış.',
    noMoveYet: 'Henüz hamle yok.',
    noNoteOnMove: 'Bu hamlede not yok.',
    copiedShort: 'Bağlantı kopyalandı',
    share: 'Paylaş',
    playMoves: 'Tahtada oyna: hamleler bölüme eklenir.',
    browseMoves: 'Bölümün hamlelerinde gezin.',
    addChapter: 'Başlamak için bölüm ekle: bir konum ve devamı.',
    noChapter: 'Bu etütte henüz bölüm yok.',
    commentedMove: 'Bu hamlenin notu var',
    noteOnStart: 'Başlangıç konumu notu',
    noteOnMove: 'Bu hamlenin notu',
    notePlaceholder: 'Neden bu hamle? Neyi hazırlıyor?',
    noteAria: 'Hamle notu',
    deleteChapter: 'Bu bölümü sil',
  },

  reset: {
    incompleteLink: 'Bağlantı eksik',
    incompleteLinkHint: 'Bağlantıyı yeniden yazmadan, e-postada göründüğü gibi aç.',
    askNewLink: 'Yeni bağlantı iste',
    title: 'Yeni şifre',
    rule: 'En az sekiz karakter. Tek kural bu.',
    newPassword: 'Yeni şifre',
    repeat: 'Tekrarla',
    mismatch: 'İki şifre aynı değil.',
    failed: 'Sıfırlama başarısız.',
    changed: 'Şifre değişti.',
    changedHint: 'Yenisiyle oturum aç.',
    serverUnreachable: 'Sunucuya ulaşılamıyor.',
    sessionsClosed:
      'Diğer cihazlardakiler dahil tüm açık oturumlar kapanacak. Her yerde yeniden oturum açman gerekecek.',
    saving: 'Kaydediliyor…',
    submit: 'Şifremi değiştir',
  },

  tournament: {
    streakDoubled: 'Üst üste {n} galibiyet: puanlar iki katı',
    notFound: 'Arena bulunamadı',
    arenaLine: '{cadence} · {duree} dk arena · {debut}',
    notFoundHint: 'Böyle bir arena yok ya da adres eksik.',
    allArenas: 'Tüm arenalar',
    nobodyRegistered: 'Henüz kayıtlı kimse yok.',
    over: 'Arena bitti. Sıralama kesindir.',
    signIn: 'Giriş yap',
    signInAfter: '— katılmak için. Sıralamayı hesapsız izleyebilirsin.',
    started: 'Arena başladı: katılabilir, sonraki turda oynayabilirsin.',
    startsAt: 'Başlangıç: {heure}.',
    gameRunning: 'Oyunun sürüyor: seni oraya götürüyoruz.',
    inQueue: 'Sıradasın. Bir rakip boşalınca eşleşeceksin.',
    registered: 'Kaydın yapıldı. Arena planlanan saatte başlayacak.',
    takeABreak: 'Ara ver',
    paused: 'Duraklatıldı. Puanların saklanır.',
    scoring:
      'Galibiyete iki, beraberliğe bir puan. Üst üste ikinci galibiyetten sonra puanlar ikiye katlanır: arena sonuna kadar kazanılabilir kalır.',
  },

  watch: {
    freeSeatName: 'boş yer',
    versusWord: '–',
    yourFriend: 'arkadaşın',
    join: 'katıl',
    spectators: '{n} kişi izliyor',
    spectatorsOne: '{n} kişi izliyor',
    secondsAgo: '{n} sn önce',
    minutesAgo: '{n} dk önce',
    intro: 'Süren oyunlar, rakip arayanlar ve arkadaşlarının bilgisayarla oynadıkları.',
    backToLiveOne: 'Canlıya dön: {n} hamle geride',
    backToLiveMany: 'Canlıya dön: {n} hamle geride',
    noEval: 'Oyun sürerken değerlendirme gösterilmez: {raison} Özet sonda gelecek.',
    noEvalReason: 'sohbetten hamle fısıldamanın bir yolu olurdu.',
    serverDown: 'Oyun sunucusuna ulaşılamıyor',
    serverDownHint: 'Kimin oynadığı bilinemiyor. Oyun sunucusunun çalıştığını kontrol et.',
    noFriendPlaying: 'Şu an hiçbir arkadaşın oynamıyor',
    noFriendPlayingHint: 'Biri oyuna başlayınca burada görünür, hamle hamle izleyebilirsin.',
    seeAllGames: 'Tüm oyunları gör',
    nobodyPlaying: 'Şu an kimse oynamıyor',
    nobodyPlayingHint: 'Başlayan oyunlar burada görünür, hamle hamle izleyebilirsin.',
    freeSeat: ' · boş bir yer',
    rated: ' · puanlı',
    gameGone:
      'Oyun bitmiş ya da yirmi dakikadan eski olabilir. Burada yalnızca arkadaşlarının yakın tarihli oyunları görünür.',
    notPlaying: '{pseudo} şu anda oynamıyor',
    youAreWatching: 'İzlediğin oyun:',
    seeWhoPlays: 'Kimler oynuyor, gör',
    readOnly: '. Yalnızca izleme: onun yerine oynayamazsın.',
  },

  entetes: {
    tournois: 'Hemen bilgisayara karşı ya da çevrimiçi olanlarla bir arenada.',
  },

  tools: {
    clockBlurb:
      'İki saat, bir artış; herkes hamleden sonra kendi tarafına dokunur. Elektronik tahtaya bağlanınca oyunu yazar.',
    eloBlurb:
      'Elo’n, K katsayın, oyunların: turnuvanın sana kazandırdığı ya da kaybettirdiği ve performansın. FIDE formülüyle.',
    drawTitle: 'Kura',
    drawBlurb: 'Beyaz kimde, kim kiminle, hangi sırayla oynuyor. Herkesin gördüğü bir kura.',
    arbiterTitle: 'Hakemlik notları',
    arbiterBlurb:
      'Dokunulan taş, kural dışı hamle, bayrak, beraberlik talebi: FIDE kuralları ne diyor, tek sayfada.',
    intro:
      'Tahtanın çevresinde işe yarayanlar: gerçek taşlarla, karşında biriyle oynanan oyuna eşlik etmek için.',
  },

  community: {
    title: 'Topluluk',
    leaderboardBlurb:
      'Burada kim, hangi seviyede oynuyor. Her tempo için ayrı sıralama var, problemler ayrı sayılır.',
    statsBlurb:
      'Oyunlarının tarzın hakkında dedikleri: en az puan aldığın açılış, sana uyan tempo, kötü oynadığın saat.',
    intro:
      'Diğer oyuncular ve onlarla yaptıkların: kendini karşılaştır, buluşun ve oyunlarının tarzın hakkında ne dediğine bak.',
  },

  misc: {
    collapse: 'Daralt',
    readMore: 'Devamını oku',
    searchGlossary: 'Tanımlarda bir sözcük ya da fikir ara…',
    searchGlossaryAria: 'Sözlükte ara',
    alsoIn: '{rubrique} bölümünde ayrıca',
    glossaryNotOurWord: 'Burada “{mot}” sözcüğünü kullanmıyoruz. Aradığın şeyin adı: {termes}.',
    glossaryNoMatch: '“{mot}” ile eşleşen terim yok.',
    loading3d: '3D yükleniyor…',
    exitFullscreen: 'Tam ekrandan çık',
    fullscreen: 'Tam ekran',
    dailyQuest: 'Günlük görev',
    allQuestsDone: 'Günün tüm görevleri tamam. Sıradaki gece yarısı geliyor.',
    seeMyDay: 'Günümü gör',
    backToQuests: 'Görevlere dön',
    opponentThinking: 'Rakibin düşünüyor…',
    yourTurn: 'Sıra sende',
    whiteToMove: 'Sıra beyazda',
    blackToMove: 'Sıra siyahta',
    noRecentGame: 'Bu hesapta yakın tarihli standart oyun yok.',
    fetchFailed: 'Alınamadı.',
    readingPublic: 'Herkese açık oyunlar okunuyor…',
    notSaved: 'Bu oyunlar kaydedilmez: sayfadan ayrılınca kaybolur.',
    wonShort: 'kazanıldı',
    noResult: 'sonuç yok',
    seeAtSource: 'Oyunu kaynağında gör',
    stopReading: 'Okumayı durdur',
    listenDefinitionOf: '“{quoi}” tanımını dinle',
    listenDefinition: 'Tanımı dinle',
    threeD: {
      unavailable: '3B görünüm burada kullanılamıyor',
      interrupted: '3B görünüm kesildi',
    },
    yourAccountsElsewhere: 'Başka sitelerdeki hesapların',
    accountsElsewhereHint:
      'Analiz, Chess.com ve Lichess oyunlarını kullanıcı adından bulur. Buraya bir kez yazman yeterli.',
    chesscomHandle: 'Chess.com kullanıcı adın',
    lichessHandle: 'Lichess kullanıcı adın',
    analyseOneOfThese: 'Bu oyunlardan birini analiz et',
    challengeExpired: 'Meydan okumanın süresi doldu.',
    busyPlaying: 'Şu an oyundasın: kabul edersen bu oyundan ayrılırsın.',
    careerSuffix: 'kariyer',
    nothingYet: 'Henüz yok. İlk ders {n} kazandırır.',
    whereTheyComeFrom: 'Nereden geldikleri',
    undetailed: 'ayrıntısız',
    footer:
      'Le Coup Parfait: AGPL-3.0 lisanslı özgür yazılım. Reklam yok, izleyici yok, veri satışı yok.',
    wholeSection: 'bölümün tamamı, büyük boyda',
  },

  quests: {
    left: 'Bugün {n} görevin kaldı.',
    leftOne: 'Bugün {n} görevin kaldı.',
    doneToast: '+{xp} puan',
    doneToastStreak: '+{xp} puan · seri: {jours}',
    daily: 'Günün görevini çöz',
    dailyAction: 'Hamleyi bul',
    play: 'Bir oyun oyna',
    win: 'Bir oyun kazan',
    threePuzzles: 'Art arda 3 bulmaca çöz',
    threePuzzlesDetail: 'günde üç çözüm',
    solvePuzzles: 'Bulmaca çöz',
  },

  last: {
    inProgress: 'Süren: {n}',
    hide: 'Daralt',
    lastMoveSecondsAgo: 'son hamle {n} sn önce',
    lastMoveMinutesAgo: 'son hamle {n} dk önce',
    readMore: 'Devamını oku',
    wholeSection: 'bölümün tamamı, büyük boyda',
    installTitle: "Le Coup Parfait'yi yükle",
    installIos:
      'Paylaş düğmesine, ardından “Ana Ekrana Ekle”ye dokun. iPhone’da bildirimleri açan da budur.',
    installBlurb: 'Ana ekranında bir simge, tam ekran. Mağazaya gerek yok.',
    notifyTitle: 'Arkadaşın davet edince haberin olsun',
    notifyBlurb:
      'Bir davet beş dakikada sona erer. Başka bir şey gönderilmez, tek tıkla kapatılır.',
    later: 'Sonra',
    askWhatToSee: 'Neyi görmem gerekirdi?',
    askWhatThreatens: 'Rakibim şimdi neyle tehdit ediyor?',
    askThePlan: 'Buradan sonra plan ne?',
    askWhatToWatch: 'Neye dikkat etmeliyim?',
    muteCoach: 'Koçu sustur',
    unmuteCoach: 'Koçun sesini aç',
    seatKept:
      'Rakibin tahtada beklemediği sürece yerin korunur. Bekliyorsa, sürenin yarısı geçince oyun kaybedilir.',
    clickOn: 'Tıkla:',
    train: 'çalış',
    board: 'Tahta',
    pointsCount: '{n} puan',
    careerWord: 'kariyer',
    careerSuffix2: 'kariyer puanı',
    deadLink: 'Bu bağlantı hiçbir yere gitmiyor',
    deadLinkHint: 'Analiz artık paylaşılmıyor ya da bağlantı eksik olabilir.',
    howRatingWorks: 'Bu puan nasıl hesaplanır',
    seeThePage: 'Sayfayı gör',
    confirming: 'Onaylanıyor…',
    beforeYouPlay: 'Oynamadan önce',
    tenSeconds: 'On saniye, bu sırayla.',
    theirTurn: 'Sıra rakipte: etrafa bakmak için iyi bir an.',
    whatEachLooksAt: 'Her soru neye bakar',
    whyThisMove: 'Neden bu hamle?',
    replayMove: 'Hamleyi tekrar oyna',
    ratedShort: ' · puanlı',
    nowYourFriend: '{pseudo} artık arkadaşın.',
    friendRequests: '{n} arkadaşlık isteği',
    youCanChallenge: 'Onlara meydan okuyabilirsin.',
    oneFriendRequest: 'Bir arkadaşlık isteği',
    online: 'Çevrimiçi',
    friendsVsComputer: 'Arkadaşların bilgisayara karşı',
    followGame: 'oyunu izle →',
    gameInProgress: 'Süren oyun',
    liveGameContinues: 'Canlı oyunun sürüyor',
    gameGone:
      'Oyun bitmiş ya da yirmi dakikadan eski olabilir. Burada yalnızca arkadaşlarının yakın tarihli oyunları görünür.',
    seeWhoPlays: 'Kimler oynuyor, gör',
    readOnly: '. Yalnızca izleme: onun yerine oynayamazsın.',
  },

  mail: {
    verifySubject: 'Adresini onayla, {pseudo}',
    hello: 'Merhaba {pseudo},',
    verifyCreated: 'Hesabın oluşturuldu: hemen oynayıp öğrenebilirsin.',
    verifyOpenLink: 'Geriye yalnızca bu bağlantıyı açıp adresini onaylamak kaldı:',
    verifyValidity:
      'Bağlantı yirmi dört saat geçerlidir. Onaysız da hesabın çalışır, ama şifreni kaybedersen adresin onu kurtarmana yardım edemez.',
    verifyNoTracking: 'Bülten yok, izleyici yok, veri satışı yok.',
    verifyNotYou: 'Kaydolan sen değilsen bu mesajı dikkate alma.',
    signature: 'Le Coup Parfait: AGPL-3.0 lisanslı özgür yazılım.',
    resetSubject: 'Şifreni sıfırla',
    resetAsked:
      'Biri bu hesabın şifresini sıfırlamak istedi. Bu sensen, yeni bir şifre seçmek için bu bağlantıyı aç:',
    resetValidity: 'Bağlantı bir saat geçerlidir ve yalnızca bir kez çalışır.',
    resetNotYou:
      'Bir şey istemediysen bu mesajı dikkate alma: bağlantı açılmadıkça şifren değişmez.',
  },

  api: {
    deleteAccountAdmin: 'Yönetici hesabı buradan silinemez.',
    deleteAccountWrongName: 'Kullanıcı adı eşleşmiyor.',
    deleteAccountWrongPassword: 'Yanlış parola.',
    unreadable: 'Okunamayan istek.',
    signInRequired: 'Oturum açmak gerekir.',
    notFound: 'Bulunamadı.',
    unavailable: 'Kullanılamıyor.',
    actionFailed: 'İşlem yapılamıyor.',
    saveFailed: 'Kaydedilemiyor.',
    accountNotFound: 'Hesap bulunamadı.',
    passwordTooShort: 'Parola çok kısa (en az 8 karakter).',
    gameNotFoundOrRated: 'Oyun bulunamadı ya da puanlı: puanlı oyun silinemez.',
    noMoveToAnalyse: 'Analiz edilecek hamle yok.',
    gameTooLongAnalysis: 'Oyun çok uzun (en fazla 300 yarım hamle).',
    tooManyRequests: 'Çok fazla istek. Birkaç dakika sonra yeniden dene.',
    tooManyResends: 'Çok fazla yeniden gönderim. Birkaç dakika sonra yeniden dene.',
    tooManyAttempts: 'Çok fazla deneme. Birkaç dakika sonra yeniden dene.',
    tooManyInvites: 'Çok fazla davet gönderildi. Birkaç dakika sonra yeniden dene.',
    noAddressOnFile: 'Kayıtlı adres yok.',
    noMailYet: 'Bu sunucu henüz e-posta göndermiyor.',
    nameAndPasswordRequired: 'Kullanıcı adı ve parola gerekli.',
    accountsDown: 'Hesap hizmeti kullanılamıyor. Hesapsız oynamaya devam edebilirsin.',
    leaderboardDown: 'Sıralama şu anda kullanılamıyor.',
    gameNotFound: 'Oyun bulunamadı.',
    notYourTurn: 'Sıra sende değil.',
    illegalMove: 'Geçersiz hamle.',
    gameFinished: 'Bu oyun bitti.',
    gameCorrupt: 'Bu oyun artık okunamıyor: kayıtlı hamleleri bozuk.',
    gameChanged: 'Oyun bu arada değişti. Oynamadan önce yeniden yükle.',
    friendUnknownUser: 'Burada bu adda kimse yok.',
    friendSelf: 'İnsanın kendisiyle arkadaş olması zor.',
    friendAlready: 'Zaten bağlısınız.',
    analysisRefused: 'Analiz sunucusu isteği reddetti.',
    analysisTimeout: 'Analizin süresi doldu.',
    analysisUnreachable:
      'Analiz sunucusuna ulaşılamıyor. Analiz tarayıcında, daha az derinlikle sürecek.',
    verifyLinkExpired: 'Bu bağlantının süresi doldu. Profilinden yenisini iste.',
    verifyLinkUnknown: 'Bu bağlantı hiçbir şeyle eşleşmiyor. Belki daha önce kullanıldı.',
    providerRefused: 'Sağlayıcı isteği reddetti.',
    notInYourList: 'Bu kişi adres defterinde yok.',
    playerNotFound: 'Oyuncu bulunamadı.',
    dailyUnavailable: 'Günün meydan okuması kullanılamıyor.',
    noPuzzle: 'Bulmacalar yakında dönecek. Birazdan tekrar dene.',
    pickAName: 'Bir kullanıcı adı seç.',
    inviteMatchesNobody: 'Bu davet bağlantısı kimseye ait değil.',
    gameNotSaved: 'Oyun kaydedilmedi.',
    challengeGoneOrExpired: 'Meydan okuma bulunamadı ya da süresi doldu.',
    challengeNotFound: 'Meydan okuma bulunamadı.',
    chapterNotFound: 'Bölüm bulunamadı.',
    studyNotFound: 'Etüt bulunamadı.',
    requestTooLarge: 'İstek çok büyük.',
    invalidName: 'Geçersiz ad: yalnızca harf, rakam, tire ve alt çizgi.',
    directoryDown: 'Dizin kullanılamıyor.',
    gameServerDown: 'Oyun sunucusuna ulaşılamıyor.',
    pushFailed: 'Gönderilemedi. Telefonunun ayarlarından bildirimleri kontrol et.',
    notificationsUnconfigured: 'Bildirimler bu sunucuda ayarlı değil.',
    deviceNotSubscribed: 'Bu cihaz abone değil.',
    gameTooLong: 'Oyun çok uzun.',
    profilesDown: 'Profil hizmeti kullanılamıyor.',
    puzzlesDown: 'Problem hizmeti kullanılamıyor.',
    statsUnavailable: 'İstatistikler kullanılamıyor.',
    tournamentNotFound: 'Turnuva bulunamadı.',
    tournamentGoneOrOver: 'Turnuva bulunamadı ya da bitti.',
    neuralVoiceUnavailable: 'Nöral ses kullanılamıyor.',
  },

  motifs: {
    hangingPiece: {
      name: 'Asılı taş',
      definition:
        'Saldırı altında ve yeterince savunulmayan taş: rakip onu alıp malzeme kazanabilir.',
    },
    fork: {
      name: 'Çatal',
      definition:
        'Tek bir taş aynı anda iki ya da daha çok hedefe saldırır. Yalnızca biri kurtarılabilir, öbürü kazanılmıştır.',
    },
    pin: {
      name: 'Açmaz',
      definition:
        'Bir taş, arkasındaki daha değerli taşı açığa çıkarmadan kımıldayamaz. Arkasında şah varsa hiç kımıldayamaz.',
    },
    skewer: {
      name: 'Şiş',
      definition:
        'Açmazın tersi: değerli taş öndedir. Kaçmak zorundadır, kaçarken de arkasındakini bırakır.',
    },
    discoveredAttack: {
      name: 'Açarak saldırı',
      definition:
        'Bir taşın hareketi başka bir taşın hattını açar ve o da ansızın bir hedefi vurur. Tek hamleden iki tehdit doğar.',
    },
    doubleCheck: {
      name: 'Çifte şah',
      definition:
        'İki taş aynı anda şah çeker. Araya taş koymak işe yaramaz: şah oynamak zorundadır.',
    },
    removingTheDefender: {
      name: 'Savunucuyu ortadan kaldırma',
      definition: 'Bir hedefi savunan taşı alır ya da kovarsın, hedef sonraki hamlede düşer.',
    },
    overloadedPiece: {
      name: 'Aşırı yüklü taş',
      definition:
        'Bir taş iki savunma işini tek başına yapıyordur. Onu bir taraftan çek, öbürü çöker.',
    },
    trappedPiece: {
      name: 'Kapana kısılmış taş',
      definition:
        'Saldırı altında olup güvenli karesi kalmayan taş: henüz kimse almamış olsa da kayıptır.',
    },
    backRankMate: {
      name: 'Son yatay matı',
      definition:
        'Rok yapmış şah kendi piyonları yüzünden ilk yatayda hapistir. O yataya gelen kale ya da vezir mat eder.',
    },
    smotheredMate: {
      name: 'Boğma mat',
      definition:
        'Şah tamamen kendi taşlarıyla çevrilidir; o zaman yalnızca at mat edebilir, çünkü üstlerinden yalnızca o atlar.',
    },
    mateIn1: {
      name: 'Bir hamlede mat',
      definition: 'Tek hamle oyunu bitirir.',
    },
    mateIn2: {
      name: 'İki hamlede mat',
      definition: 'Cevap ne olursa olsun iki hamlede zorunlu mat.',
    },
    mateIn3: {
      name: 'Üç hamlede mat',
      definition: 'Üç hamlede zorunlu mat: hiçbir savunma durduramaz.',
    },
    mateThreat: {
      name: 'Mat tehdidi',
      definition: 'Hiçbir şey yapılmazsa bir sonraki hamlede mat gelir.',
    },
    sacrifice: {
      name: 'Feda',
      definition:
        'Başka bir şey elde etmek için bilerek malzeme verilir: bir saldırı, açık bir hat, açıkta bir şah.',
    },
    promotion: {
      name: 'Terfi',
      definition: 'Son yataya ulaşan piyon başka bir taş olur, neredeyse her zaman vezir.',
    },
    underPromotion: {
      name: 'Düşük terfi',
      definition:
        'Vezirden başka bir taşa terfi: çoğu zaman belirleyici bir şah için at, ya da patı önlemek için kale.',
    },
    enPassant: {
      name: 'Geçerken alma',
      definition:
        'İki kare ilerleyen piyonu rakip bir piyon, yalnızca bir kare gitmiş gibi ve yalnızca bir sonraki hamlede alabilir.',
    },
    passedPawn: {
      name: 'Geçer piyon',
      definition:
        'Ne kendi dikeyinde ne yandakilerde hiçbir rakip piyonun durduramadığı piyon. Oyun sonunda altın değerindedir.',
    },
    protectedPassedPawn: {
      name: 'Korunan geçer piyon',
      definition:
        'Başka bir piyonun desteklediği geçer piyon: rakip onu kaybetmeden şahıyla bile ablukaya alamaz.',
    },
    isolatedPawn: {
      name: 'İzole piyon',
      definition:
        'Bitişik dikeylerde komşusu olmayan piyon: hiçbir piyon savunamaz, bu işi bir taş yapmalıdır.',
    },
    doubledPawns: {
      name: 'Çift piyonlar',
      definition:
        'Aynı dikeyde iki piyon: birbirine engel olur, zor ilerler ve daha kötü savunurlar.',
    },
    backwardPawn: {
      name: 'Geri kalmış piyon',
      definition:
        'Geride kalmış, komşularının artık destekleyemediği ve önündeki kareyi rakibin tuttuğu piyon.',
    },
    outpost: {
      name: 'İleri karakol',
      definition:
        'Bir piyonun savunduğu, hiçbir rakip piyonun saldıramadığı ileri kare. Oradaki ata neredeyse dokunulamaz.',
    },
    bishopPair: {
      name: 'Fil çifti',
      definition:
        'Rakibin tek fili varken iki file de sahip olmak: her kareyi kapsarlar ve açık konumda korkutucudurlar.',
    },
    badBishop: {
      name: 'Kötü fil',
      definition: 'Hepsi kendi rengindeki karelerde duran kendi piyonlarıyla tıkanmış fil.',
    },
    openFile: {
      name: 'Açık dikey',
      definition: 'Hiç piyon bulunmayan dikey: kalelerin otoyolu, rakip alana buradan girerler.',
    },
    semiOpenFile: {
      name: 'Yarı açık dikey',
      definition:
        'Senin piyonunun olmadığı ama rakip piyonun bulunduğu dikey: saldırılacak bir hedef.',
    },
    seventhRank: {
      name: 'Yedinci yatayda kale',
      definition:
        '7. yataydaki kale (siyah için 2.) piyonları yer ve şahı hapseder. Orada iki kale çoğu zaman tek başına kazanır.',
    },
    exposedKing: {
      name: 'Açıkta şah',
      definition: 'Piyon kalkanı olmayan, rakibin tuttuğu karelerle çevrili şah: saldırı yoldadır.',
    },
    kingSafety: {
      name: 'Şah güvenliği',
      definition: 'Rok yapmış, piyonlarıyla korunan, bütün açık hatlardan uzak bir şah.',
    },
    development: {
      name: 'Gelişim geriliği',
      definition:
        'Hâlâ başlangıç karelerinde duran taşlar. Her açılış hamlesi yeni birini çıkarmalıdır.',
    },
    centreControl: {
      name: 'Merkez kontrolü',
      definition:
        'Dört merkez karesi: onları tutan oyunu yönetir, çünkü taşlar oradan her yöne etki eder.',
    },
    oppositeCastling: {
      name: 'Ters roklar',
      definition:
        'Şahlar ters taraflara rok yapmıştır: herkes kendi şahını açmadan piyonlarını öbür şaha sürebilir. Oyunlar çok keskinleşir.',
    },
    fianchetto: {
      name: 'Fianketto',
      definition:
        'b2/g2’ye (ya da b7/g7’ye), ilerlemiş bir piyonun arkasına geliştirilen ve uzun çaprazı tarayan fil.',
    },
    opposition: {
      name: 'Opozisyon',
      definition:
        'Piyon oyun sonlarında şahlar aralarında bir kareyle karşı karşıya durur. Oynamak zorunda olmayan alan kazanır ve bu çoğu zaman bütün oyunu belirler.',
    },
    rookBehindPasser: {
      name: 'Kale geçer piyonun arkasında',
      definition:
        'Tarrasch kuralı: kaleler geçer piyonların arkasına gider; seninkini sürmek, rakibinkini tutmak için.',
    },
    wrongBishop: {
      name: 'Yanlış renkli fil',
      definition:
        'Kenar piyonu ve terfi karesini tutmayan bir fille oyun sonu, bir piyon fazlayken bile beraberedir.',
    },
    kingActivity: {
      name: 'Etkin şah',
      definition:
        'Oyun sonunda şah bir saldırı taşı olur. Onu merkeze getirmek çoğu zaman bir piyondan değerlidir.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Her hamle konumunu kötüleştirirken oynamak zorunda olmak. Pas geçmek seni kurtarırdı ama izin yoktur.',
    },
    blockade: {
      name: 'Abluka',
      definition:
        'Rakip geçer piyonu durdurmak için tam önüne bir taş koymak. En iyi ablukacı attır.',
    },
    spaceAdvantage: {
      name: 'Alan üstünlüğü',
      definition:
        'Rakipten daha çok kare tutmak: onun taşları birbirine dolanır, seninkiler manevra yapabilir.',
    },
    xRayAttack: {
      name: 'Röntgen saldırısı',
      definition:
        'Uzun menzilli bir taş başka bir taşın içinden etki eder: hat açılmadan önce bile tehdit vardır.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Parlak',
      description: 'Doğru bir feda: malzeme verirsin, konum fazlasıyla geri öder.',
    },
    great: {
      label: 'Tek hamle',
      description: 'Tutan tek hamle: diğerleri üstünlüğün bir kısmını veriyordu.',
    },
    best: {
      label: 'En iyi hamle',
      description: 'Motorun ilk tercihi.',
    },
    excellent: {
      label: 'Mükemmel',
      description: 'En iyisi kadar iyi, fark sezilmez.',
    },
    good: {
      label: 'İyi hamle',
      description: 'Neredeyse hiçbir şeye mal olmayan sağlam bir hamle.',
    },
    book: {
      label: 'Kitap hamlesi',
      description: 'Çok uzun zamandır oynanan bir açılış teorisi hamlesi.',
    },
    forced: {
      label: 'Zorunlu hamle',
      description: 'Tek yasal hamle: seçenek yoktu.',
    },
    inaccuracy: {
      label: 'Küçük yanlış',
      description: 'Oynanır ama daha zayıf: üstünlüğün bir kısmı gider.',
    },
    mistake: {
      label: 'Hata',
      description: 'Açık bir hata: değerlendirme belirgin biçimde değişir.',
    },
    blunder: {
      label: 'Büyük hata',
      description: 'Malzeme kaybı ya da tek hamlede bozulan konum.',
    },
    miss: {
      label: 'Kaçırılan fırsat',
      description: 'Kaçan fırsat: kazanç ya da mat elinin altındaydı.',
    },
  },

  bots: {
    novice: {
      devise: 'Bunu alabilir miyim?',
      contre:
        'Bir sonraki hamlede geri alacağın yerde malzeme bırak: neredeyse her seferinde yutar. O toplarken sen taşlarını geliştir, çünkü unuttuğu tek şey budur.',
      lore1:
        'Serinin ilk oyması ve hiç elden geçirilmeyen teki. Ihlamur ağacında oluklu keskinin izleri hâlâ görülür, kulakları boynuna göre büyüktür ve her şey öne eğilir. Hiçbir şey düzeltilmedi: ileri atılmak ister gibi duruşu bu dengesizlikten gelir.',
      lore2:
        'Tahtada bu, alınacak bir taş görünce alan biri demektir. Açgözlülükten değil, güvenden. Bir taşın oraya bilerek konabileceğini henüz öğrenmemiştir. İlk oyunlarının rakibidir ve seninle birlikte öğrenecektir.',
      name: 'Pip',
      blurb: 'Seninle birlikte öğreniyor. Taş almayı sever, almaması gerektiğinde bile.',
    },
    prudent: {
      devise: 'Önce siz.',
      contre:
        'Beklediği değişimleri verme: taşlarını tut, alan kazan ve ikinci bir cephe aç. Sağlamlığı, savunacak tek yeri olduğu sürece dayanır.',
      lore1:
        'Kışı dışarıda geçirmiş mavi-gri bir granit bloktan yontuldu; oyuklardaki yosun temizlenmedi. Boynuna perçinlenen demir levhalar hiçbir işe yaramadı: şimdiye dek hiçbir şey o kadar ilerleyemedi.',
      lore2:
        'Erken rok yapar, her önerilen değişimi kabul eder ve riske benzeyen her şeyi reddeder. Sur’a bir kombinezonla kaybedilmez: var olmayan bir gedik aranan kırk hamlenin ardından yorgunluktan kaybedilir.',
      name: 'Sur',
      blurb: 'Sağlam ve sabırlı. Erken rok yapar, seve seve değişir, risk almaz.',
    },
    fonceur: {
      devise: 'Sonrasına bakarız.',
      contre:
        'İlerleyen piyonların önünde geri çekilme: sürülen her piyon, savunmaya dönmeyecek bir piyondur. Saldıran taşlarını değiş, merkezi tut, hücumu bir sıra zayıflığa dönüşür.',
      lore1:
        'Fazla sıcak döküldü, fazla hızlı soğudu. Bronz donarken çatladı ve ışık hâlâ çatlaklardan sızar. Kusurlu parça saklandı: sonrakilerin hiçbirinde bu devinim yoktu; kulaklar geride, burun delikleri açık, çoktan yola çıkmış.',
      lore2:
        'Ardında ne bıraktığını sormadan piyonlarını şahına sürer. Çoğu zaman işe yarar, çünkü hızlı gelen saldırı nadiren hazır bir savunma bulur. İşe yaramadığında elinde hiç konum kalmaz.',
      name: 'Kor',
      blurb: 'Önce saldırır, sonra düşünür. Arkasına bakmadan piyonlarını şahına sürer.',
    },
    tacticien: {
      devise: 'Az önce ne bıraktığını gördün mü?',
      contre:
        'Tek bir disiplin yeter: her hamlesinden sonra neyin asılı kaldığına ve neyin neyi hedeflediğine bak. Çatlakları o açmaz, toplar.',
      lore1:
        'Buzlu kristal, temiz yüzeylerle kesilmiş. Boynu boydan boya tek bir çatlak geçer: kalıpta oluştu, planlanmamıştı ve ilk bakılan şey odur.',
      lore2:
        'Taşlarını daha iyi yerleştirmeye çalışmaz, bekler. Savunmasız bir taş, aynı çaprazda iki taş, bir kez fazla oynamış bir şah: onu bulur, hem de senden önce. Sağlıklı bir konuma karşı söyleyecek özel bir şeyi yoktur; düzensizlikle beslenir.',
      name: 'Şimşek',
      blurb: 'Her yerde kombinezon görür. Bir taşını asılı bırak, pişman olursun.',
    },
    positionnel: {
      devise: 'Acele yok.',
      contre:
        'Rahatça düzen kurmasına izin verme. Erken alan kazan, gelişimini bitirirken bir dengesizlik yarat: düzene sokulamayan konumlarda kötü oynar.',
      lore1:
        'Patinalı pirinç ve koyu gül ağacı, şakul ile dikilmiş. Boynunun yanına bir rüzgâr gülü kazınmıştır; heykelde hiçbir şeyin izlemediği bir yönü gösterir. O bir alettir, yolcu değil.',
      lore2:
        'Sana saldırmaz. Bir taşını iyileştirir, sonra bir başkasını, sonra ne işe yaradığını görmediğin bir kareyi alır. Otuz hamle sonra oynayacak hamle ararsın ve hiç yoktur.',
      name: 'Pusula',
      blurb: 'Yavaş oynar, taşlarını tek tek iyileştirir ve sen fark etmeden seni boğar.',
    },
    gambiteur: {
      devise: 'Hadi, al.',
      contre:
        'Tek bir koşulla kabul edebilirsin: tempo kaybettirmeye başlar başlamaz malzemeyi geri ver. Fazla bir piyon, gelişmiş üç taşa ve şahına açılan bir hatta karşı hiçbir şey etmez.',
      lore1:
        'İki kez dökülmüş füme reçine: çevre çizgisi ikilenir, renk kıl payı kayar, ense havada erir. Nesnenin tam olarak nerede bittiğini kimse söyleyemedi, otomatik kırpma da.',
      lore2:
        'Açılışta bir piyon, bazen bir taş sunar. Cömertlik değildir: açık hatlar ve iki tempo satın alır ve bunlarla ne yapacağını bilir. Reddetmek çoğu zaman doğru seçimdir. Nadiren yapılan seçimdir.',
      name: 'Serap',
      blurb: 'Hatları açmak için açılışta malzeme verir. Kabul etmek sana kalmış.',
    },
    machine: {
      devise: 'Eklenecek bir şey yok.',
      contre:
        'Yararlanılacak bir üslup kusuru yoktur ve bütün mesele de budur: kazanmak istiyorsan seviyeyi düşür, nerede olduğunu bilmek istiyorsan en üstte bırak. Kâhin’e kaybetmek senin hakkında hiçbir şey söylemez.',
      lore1:
        'Cilalı obsidyen, ne damar ne alet izi. Serinin dümdüz önüne bakan ve tam simetrik olan tek parçası: onu daha hoş gösteren bir açı yoktur.',
      lore2:
        'Eğilimi yok, tercihi yok, kötü günü yok. Motorun bulduğu en iyi hamleyi oynar, ne eksik ne fazla; sana karşı da herkese karşı olduğu kadar iyi. Öteki altısı sana biraz benzesinler diye frenlendi. Bu frenlenmedi.',
      name: 'Kâhin',
      blurb: 'Üslup yok, merhamet yok. Her seferinde en iyi hamle. Bol şans.',
    },
  },

  niveaux: {
    debutant: 'Başlangıç',
    apprenti: 'Çırak',
    club: 'Kulüp',
    confirme: 'İleri',
    fort: 'Güçlü',
    expert: 'Uzman',
  },

  rangs: {
    poulain: 'Tay',
    cavale: 'Küheylan',
    eclaireur: 'Öncü',
    francTireur: 'Serbest Nişancı',
    stratege: 'Stratejist',
    maitre: 'Küheylan Ustası',
  },

  axes: {
    capture: {
      attire: 'taş almak',
      repousse: 'alışı pas geçmek',
    },
    check: {
      attire: 'şah çekmek',
      repousse: 'şahlardan kaçınmak',
    },
    pawnPush: {
      attire: 'piyonlarını sürmek',
      repousse: 'piyonlarını yerinde tutmak',
    },
    development: {
      attire: 'taşlarını çıkarmak',
      repousse: 'gelişimini ihmal etmek',
    },
    sacrifice: {
      attire: 'taş feda etmek',
      repousse: 'her fedayı reddetmek',
    },
    quiet: {
      attire: 'sakin hamleler oynamak',
      repousse: 'hiç sakin kalmamak',
    },
  },

  arbitrage: {
    title: 'Hakemlik notları',
    intro:
      "Turnuvalarda karşılaşılan durumlar ve FIDE Satranç Kuralları'nın 2023 sürümünün bunlar hakkında söylediği. Turnuva yönergesi bazı noktaları ayrıntılandırabilir: o önce gelir. Şüphede kalırsan saatleri durdur ve hakemi çağır.",
    sections: 'Bölümler',
    disclaimer:
      "Bu bir özet, resmî metin değil: geçerli olan FIDE Satranç Kuralları'nın yürürlükteki sürümüdür, her yarışma kendi hükümlerini ekleyebilir.",
    paceSlow: 'Klasik',
    paceRapid: 'Hızlı',
    paceBlitz: 'Yıldırım',
    'touche-joue': {
      titre: 'Dokunulan taş',
      p1: 'Bilerek dokunulan taş seninse oynanır, rakibinse alınır, yeter ki kurallı bir hamle buna izin versin.',
      p2: 'Bir taşı düzeltmek için dokunmadan önce “j’adoube” denir ve yalnızca sıra sendeyken.',
      p3: 'Hamle, taş karesine bırakılınca yapılmış, saate basılınca tamamlanmış olur. İkisi arasında geri dönüş yoktur.',
      p4: 'Rokta önce şaha ya da şahla kaleye birlikte dokunulur. Önce kaleye dokunduysan o hamlede onunla rok yapılamaz, kaleyi oynaman gerekir.',
      p5: 'Hamle tek elle yapılır ve saate aynı elle basılır.',
    },
    'coup-illegal': {
      titre: 'Kural dışı hamle',
      p1: 'Şah tehdit altında bırakılmış, taş hattından çıkmış, izinsiz rok, unutulan terfi: hamle öncesi konuma dönülür ve dokunulan taş kuralı uygulanır.',
      p2: 'Tamamlanan ilk kural dışı hamle: rakibe iki dakika. Aynı oyuncunun ikincisi: oyun kaybı, rakip mat edemiyorsa beraberlik.',
      p3: 'Fark edildiği anda, birkaç hamle sonra bile olsa: ondan önceki konuma dönülür.',
      p4: 'Yalnızca rakip sonraki hamlesini yapmadıysa. Sonrasında kural dışı hamle geçerli kalır ve oyun sürer.',
      p5: 'Şah asla alınmaz: şahı almak kural dışı hamledir, galibiyet değil.',
      p6: 'İki elle oynamak ya da hamle yapmadan saate basmak, kural dışı hamle gibi cezalandırılır.',
    },
    pendule: {
      titre: 'Saat ve bayrak',
      p1: 'Bayrak düştü, oyun kaybedildi; rakip hiçbir kurallı hamle dizisiyle mat edemiyorsa beraberlik.',
      p2: 'Hakem bayrağın düştüğünü saptar ve duyurur.',
      p3: 'Her masada hakem yoksa düşüşü oyuncu iddia eder; hakem bunu belirtmez.',
      p4: 'İki bayrak da düşmüş, hangisi önce belli değil: son sürede beraberlik, hızlı ve yıldırımda her zaman.',
      p5: 'Hamleden önce saate basılmaz, parmak üzerinde tutulmaz, saat kaldırılmaz, ona vurulmaz.',
      p6: 'Hakemi çağırmak için iki saat de durdurulur. Başka hiçbir neden buna izin vermez.',
    },
    nulle: {
      titre: 'Beraberlik: önermek, istemek, saptamak',
      p1: 'Beraberlik, hamleni yaptıktan sonra ve saate basmadan önce önerilir. Rakip sözle kabul, hamleyle reddeder. Sürekli önermek rahatsız eder ve cezalandırılır.',
      p2: 'Üç kez tekrar: aynı konum, aynı sıra, aynı rok ve geçerken alma hakları, üç kez, art arda olması gerekmez.',
      p3: 'Elli hamle: iki tarafın da taş almadan ve piyon sürmeden ellişer hamlesi.',
      p4: 'İstemek için sıradaki oyuncu konumu doğuran hamleyi yazar, oynamaz, saatleri durdurur ve hakemi çağırır. Doğruysa beraberlik. Yanlışsa rakibe iki dakika ve yazılan hamle oynanır.',
      p5: 'İstek olmasa da hakem beşinci tekrarda ya da alış ve piyon hamlesi olmadan geçen yetmiş beşinci hamlede beraberlik ilan eder.',
      p6: 'Ölü konum: artık kimse mat edemez (yalnız şah, şah ve fil, şah ve at). Oyun o anda berabere biter, sonra bayrak düşse bile.',
      p7: 'Burada, çevrim içi: üç kez tekrar ve elli hamle kuralı istek olmadan kendiliğinden uygulanır. Bayrak düşünce 6.9 maddesinin istisnası geçerlidir: rakip artık mat edemiyorsa beraberlik.',
    },
    'coups-speciaux': {
      titre: 'Rok, terfi, geçerken alma',
      p1: 'Şah ya da kale daha önce oynadıysa, şah tehdit altındaysa, saldırılan bir kareden geçiyor ya da oraya varıyorsa rok yoktur. Kale ise saldırı altında olabilir ya da saldırılan kareden geçebilir.',
      p2: 'Terfi zorunludur, taş serbestçe seçilir, vezir olması gerekmez. Seçim, yeni taş kareye değdiği anda yapılmış sayılır.',
      p3: 'Ters duran kale kaledir. İstediğin taş yoksa saatleri durdurup hakemden istersin.',
      p4: 'Geçerken alma yalnızca piyonun iki karelik hamlesinin hemen ardından mümkündür.',
    },
    notation: {
      titre: 'Oyunu yazmak',
      p1: 'Hamle hamle, okunaklı ve cebirsel notasyonla, hem seninki hem rakibinki yazılır. Hamleni oynamadan yazmak yasaktır, beraberlik istemek dışında.',
      p2: 'Beş dakikadan az süre ve en az otuz saniyelik ekleme yoksa yazmayı bırakabilirsin. Süre kontrolünden sonra kâğıt tamamlanır.',
      p3: 'Yazma zorunluluğu yoktur.',
      p4: 'Notasyon kâğıdı düzenleyiciye aittir. Sonunda iki oyuncu da sonucu yazıp imzalar.',
    },
    telephone: {
      titre: 'Telefon, çıkış, davranış',
      p1: 'Telefon ve iletişim kuran her cihaz oyun alanında yasaktır. Yönerge, kapalı ve çantada, erişilmez bir cihaza izin verebilir.',
      p2: 'Çalan ya da ellenen telefon: yönerge daha hafif ceza öngörmüyorsa oyun kaybı. Rakip kazanır, mat edemiyorsa beraberlik.',
      p3: 'Sıradaki oyuncu oyun alanından çıkmaz. Hakemin izni olmadan kimse çıkmaz.',
      p4: 'Not yok, salonda analiz yok, üçüncü kişiden öğüt yok, rakibi rahatsız eden hiçbir şey yok. Hakeme uymamak başlı başına ihlaldir.',
    },
    resultat: {
      titre: 'Gecikme, terk, sonuç',
      p1: "Gecikme: tolerans turnuva yönergesindekidir; FIDE'de varsayılan sıfır, Fransız yönergelerinde çoğu kez otuz dakika ya da bir saat. Aşılırsa, hakem başka karar vermezse hükmen yenilgi.",
      p2: 'Hamle kurallıysa mat, oynandığı anda oyunu bitirir: sonradan düşen bayrak hiçbir şeyi değiştirmez.',
      p3: 'Oyun, söylenerek terk edilir. Şahı yatırmak ya da el uzatmak sonuç değildir: önce duyurulur, sonra yazılır.',
      p4: 'Hakemin cezaları, hafiften ağıra: uyarı, rakibe süre ekleme, süre düşme, oyun kaybı, turnuvadan çıkarma.',
    },
  },

  glossaire: {
    cadence: {
      name: 'Oyun temposu',
      definition:
        'Her oyuncunun sahip olduğu süre. İki sayıyla yazılır: **“3 | 2”, başlangıçta 3 dakika ve oynanan her hamlede saatine eklenen 2 saniye demektir**. Tek sayı, “5 dk”, hiçbir şeyin geri gelmediği anlamına gelir: bayrak düşünce oyun kaybedilir, fazladan koca bir vezirle bile. Tempo oyunun kategorisini de belirler ve her birinin ayrı puanı vardır: 3 dakikanın altı bullet, 10’a kadar yıldırım, 60’a kadar hızlı, ötesi klasik. Yavaş oynayarak çok daha çabuk gelişirsin.',
    },
    increment: {
      name: 'Ekleme',
      definition:
        'Her hamlede geri verilen saniyeler, temponun ikinci sayısı. Net bir amacı vardır: kazanılmış bir konumda, sondaki belli hamleler için gereken birkaç saniye yok diye süreden kaybetmemek. 2 saniye eklemeyle otuz hamlelik bir oyun yol boyunca sana bir dakika geri verir.',
    },
    roque: {
      name: 'Rok',
      definition:
        'İki taşı aynı anda oynatan tek hamle: şah kaleye doğru iki adım atar, kale de üstünden atlar. İkisi de daha önce oynamamış, aralarındaki kareler boş olmalı; şah da şah altında olmamalı ve saldırı altındaki bir kareden geçmemelidir. Şah kanadında kısa, vezir kanadında uzun.',
    },
    'prise-en-passant': {
      name: 'Geçerken alma',
      definition:
        'Bir piyon iki kare ilerleyip rakip piyonun yanına gelince, o piyon onu yalnızca bir kare gitmiş gibi alabilir. Alış **hemen**, bir sonraki hamlede yapılmalıdır, yoksa hak kaybolur. Yeni başlayanların en çok kaçırdığı kural budur.',
    },
    promotion: {
      name: 'Terfi',
      definition:
        'Son yataya ulaşan piyon zorunlu olarak vezir, kale, fil ya da at olur; seçim senindir ve daha önce alınan taşlara bakılmaz. Neredeyse herkes veziri seçer; bazen işe yarayan tek başka seçenek attır, çünkü vezirin yapamadığı hamleleri yalnızca o yapar.',
    },
    'echec-et-mat': {
      name: 'Şah mat',
      definition:
        'Şaha saldırılıyordur ve hiçbir kurallı hamle çözmez: kaçamaz, saldıranı alamaz, araya bir şey koyamaz. Oyun o anda biter. Oyunun tek amacı budur, geri kalan her şey araçtır.',
    },
    pat: {
      name: 'Pat',
      definition:
        'Hamle sırası gelenin **hiçbir kurallı hamlesi yoktur** ama şahı şah altında değildir. Malzeme farkı ne olursa olsun oyun beraberedir. Fazladan bir veziri olan acemilerin klasik hayal kırıklığı: pat, kaybedenin can simididir.',
    },
    'nulle-par-repetition': {
      name: 'Tekrarla beraberlik',
      definition:
        'Aynı konum, sırada aynı oyuncu ve aynı rok haklarıyla üç kez oluşur: oyun beraberedir. Çoğu zaman sürekli şahla gelir; bir taraf yoksa kaybedeceği için durmadan şah çeker.',
    },
    'regle-des-cinquante': {
      name: 'Elli hamle kuralı',
      definition:
        'İki taraf da elli hamle boyunca taş almaz ve piyon oynatmaz: oyun beraberedir. Kimsenin kazanmayı bilmediği bir oyun sonunun sonsuza dek sürmesini önler.',
    },
    'valeur-des-pieces': {
      name: 'Taşların değeri',
      definition:
        'Evrensel ölçü: piyon 1, at ve fil 3, kale 5, vezir 9. Şahın değeri yoktur, çünkü değişilemez. Bu sayılar yararlı bir yaklaşıktır, mutlak doğru değil: iyi yerleşmiş bir at çoğu zaman hapsolmuş bir kaleden değerlidir.',
    },
    'paire-de-fous': {
      name: 'Fil çifti',
      definition:
        'Rakibin tek fili varken iki file de sahip olmak. Her fil tek renk kare görür; birlikte bütün tahtayı kapsarlar. Avantaj yaklaşık yarım piyon sayılır, açık konumda daha fazla.',
    },
    'mauvais-fou': {
      name: 'Kötü fil',
      definition:
        'Kendi piyonları kendi rengindeki karelerde duran fil. Onları ne iyi savunabilir ne de aralarından geçebilir: üç puana alınmış, şimdi bir eden bir taş. Oyun sonunda yanlış renkli fil, bir piyon fazlalı konumları berabere yapar.',
    },
    qualite: {
      name: 'Kalite',
      definition:
        'Kale ile hafif taş arasındaki fark, yaklaşık iki piyon. “Kalite kazanmak”, bir fil ya da at karşılığında kale almaktır. “Kalite feda etmek” bilerek yapılır, daha iyi bir konum karşılığında.',
    },
    'pion-passe': {
      name: 'Geçer piyon',
      definition:
        'Artık hiçbir rakip piyonun durduramadığı piyon: ne kendi dikeyinde ne yandaki ikisinde. Terfi etmekle tehdit eder, rakip onu beklemek zorundadır. Oyun sonunda çoğu zaman sonucu tek başına o belirler.',
    },
    'pions-doubles': {
      name: 'Çift piyonlar',
      definition:
        'Aynı tarafın aynı dikeyde duran iki piyonu, bir alışın sonucu. Birbirlerini savunamaz ve zor ilerlerler. Kusur gerçektir ama nadiren belirleyicidir: yanında gelen açık dikey çoğu zaman bunu telafi eder.',
    },
    'pion-isole': {
      name: 'İzole piyon',
      definition:
        'Bitişik dikeylerde komşusu olmayan piyon: onu hiçbir piyon savunamaz. Oyun sonunda zayıflıktır, ama oyun ortasında verdiği alan ve kareler onu saldırmayı bilenin silahı yapar.',
    },
    ouverture: {
      name: 'Açılış',
      definition:
        'Hesaptan çok üç ilkenin uygulandığı ilk on-on beş hamle: merkezi işgal et, taşlarını çıkar, şahını güvene al. Açılışların adı vardır, çünkü yüzyıllardır incelenirler.',
    },
    developpement: {
      name: 'Gelişim',
      definition:
        'Taşlarını başlangıç karelerinden bir iş gördükleri karelere çıkarmak. Geride kalan taş, tahtada olsa bile sayılmaz. Açılışta zaman kaybetmek beşe karşı üç taşla oynamaktır.',
    },
    'milieu-de-partie': {
      name: 'Oyun ortası',
      definition:
        'Teorinin bittiği ve planları kendi başına bulman gereken evre. Taktiklerin neredeyse tamamı burada olur ve yeni başlayan en çok burada, bulmaca çalışarak kazanır.',
    },
    finale: {
      name: 'Oyun sonu',
      definition:
        'Az taş kalmıştır ve şah hedef olmaktan çıkıp merkeze götürülen güçlü bir taş olur. Oyun ortasının kuralları tersine döner: inisiyatifin yerini kesinlik alır.',
    },
    transposition: {
      name: 'Hamle geçişi',
      definition:
        'Bilinen bir konuma alışılmıştan farklı bir hamle sırasıyla ulaşmak. Bu yüzden bir açılış hamle sırasından değil, ulaşılan konumdan tanınır.',
    },
    evaluation: {
      name: 'Değerlendirme',
      definition:
        'Motorun piyonla ölçülen notu: +1.0, “beyazın bir piyon fazlası kadar üstünlüğü var” demektir. Artı beyaza, eksi siyaha yarar. “M3” üç hamlede mat bildirir. Yarım piyonun altındaki fark hiçbir şey ifade etmez.',
    },
    centipion: {
      name: 'Santipiyon',
      definition:
        'Piyonun yüzde biri, motorların iç birimi. “Ortalama 40 santipiyon kayıp”, her hamlenin en iyisine göre ortalama onda dört piyona mal olduğu anlamına gelir.',
    },
    precision: {
      name: 'İsabet',
      definition:
        'Bir oyunu özetleyen yüzde: oynanan hamlelerin en iyilere ne kadar yakın olduğu. Ham değerlendirmeye değil, kazanma olasılığına göre hesaplanır: kazanılmış konumda piyon kaybetmek, eşit konumdaki kadar ağır sayılmaz.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Oyuncuların puanı. Senden güçlüyü yenmek çok kazandırır, senden zayıfa yenilmek o kadar kaybettirir. Yeni başlayan 400 ile 800 arasında, kulüp oyuncusu 1600 civarında, büyükusta 2500’ün üstündedir.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Elo’nun daha ince bir sürümü; seviyen hakkındaki **belirsizliği** de izler. Uzun bir aradan sonra puan daha hızlı değişir: sistem seni daha az tanıdığını bilir. Burada kullanılan budur.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Her hamlenin konumunu kötüleştirdiği bir anda oynamak zorunda olmak: sırayı savsan daha az kaybederdin ama kurallar bunu yasaklar. Oyun sonunda sıktır, çoğu zaman galibiyetin ta kendisidir.',
    },
    initiative: {
      name: 'İnisiyatif',
      definition:
        'Oyunu yönlendirmek: rakibi kendi tehditlerini kurmak yerine seninkilere cevap vermeye zorlamak. Malzemeyle sayılmaz ama çoğu zaman malzemeye dönüşür.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Zaman birimi olarak bir hamle. “Tempo kazanmak”, kendi oyununu ilerletirken rakibi onunkini ilerletmeyen bir hamleye zorlamaktır; örneğin bir taşını geliştirirken bir taşa saldırmak.',
    },
  },

  paliers: {
    regles: {
      nom: 'Bir oyunu sonuna kadar götürmek',
      promesse:
        'Taşların nasıl gittiğini biliyorsun. Sana oyun kaybettiren henüz strateji değil: unutulan bir kural ya da bitiremediğin kazanılmış bir oyun.',
      leviers: {
        'les-trois-regles': {
          titre: 'Herkesin unuttuğu üç kural',
          pourquoi:
            'Rok, geçerken alma ve terfi bu seviyede geri kalan her şeyden çok oyun belirler. Geçerken almayı kural dışı sanmak bir piyona ve rakibin hile yaptığı inancına mal olur.',
        },
        'mater-avec-roi': {
          titre: 'Şah ve kaleyle mat',
          pourquoi:
            'En sık ulaşılan ama kazanması bilinmeyen oyun sonu. Bunca üstünlükle elli hamle kuralından beraberlik: olur, on dakika bunu önler.',
        },
        'mater-avec-la': {
          titre: 'Pat yapmadan vezirle mat',
          pourquoi:
            'Pat, bir vezir önde olanın klasik hayal kırıklığıdır. Bunu önleyen tek bir yöntem var, hep aynısı.',
        },
        'combien-vaut-chaque': {
          titre: 'Her taşın değeri',
          pourquoi:
            '“Değişim işte” diye kaleyi ata vermek iki piyona mal olur. Ölçek tahmin edilmez, bir kez öğrenilir.',
        },
        'reconnaitre-un-mat': {
          titre: 'Tek hamlede matı tanımak',
          pourquoi:
            'Plan aramadan önce, oradayken matı görmek gerekir. En hızlı çalışılan şey de budur: elli konum ve göz bunu kendi yapar.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Artık taş hediye etmemek',
      promesse:
        'Bir oyunu bitirebiliyor ve mat edebiliyorsun. Şimdi en çok puan kaybettiren ince bir şey değil: saldırı altındaki karede bırakılan bir taş ve oyun el değiştirir.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Asılı olanı görmek',
          pourquoi:
            'Bu basamakta oyunların çoğunu bir kombinezon değil, savunmasız bir taş belirler. Yüzlerce puan değerindeki tek refleks budur.',
        },
        'la-fourchette-de': {
          titre: 'At çatalı',
          pourquoi:
            'Yeni başlayanların hamlelerini en az gördüğü taş attır, en çok cezalandıran da odur. Bu seviyede her üç oyundan birini bir çatal belirler.',
        },
        'les-quatre-mats': {
          titre: 'Düşülen dört mat',
          pourquoi:
            'Çoban, aptal, Légal, Shilling: ilk on oyununda hepsini yersin ve ne olduğunu anlamazsın. Bilen, düşünmeden savuşturur.',
        },
        'le-mat-du': {
          titre: 'Son yatay matı',
          pourquoi:
            'Rok yapmış şahın önünde üç piyon ve son yataya inen bir kale. Her seviyede en sık görülen mat.',
        },
        'les-trois-principes': {
          titre: 'Açılışın üç ilkesi',
          pourquoi:
            'Ezber yok: merkeze bir piyon, taşlar dışarı, şah güvende. Onuncu hamlede bir daha kaybetmiş olmamak için üç fikir yeter.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Rakibin ne hazırladığını görmek',
      promesse:
        'Artık taş hediye etmiyorsun. Seni tutan, kendi hamlelerine bakıp onunkilere bakmaman: pahalıya patlayan taktikler, geldiğini görmediklerindir.',
      leviers: {
        'le-clouage': {
          titre: 'Açmaz',
          pourquoi:
            'Şahın önündeki taş artık oynayamaz ve herkes ona saldırabilir. 1000 puan civarında adını bilmeden en çok çekilen motif budur.',
        },
        'l-attaque-a': {
          titre: 'Açarak saldırı',
          pourquoi:
            'Başka bir taşın hattını açan hamle: tek hamlede iki tehdit. Hiç görmediysen savuşturamazsın.',
        },
        'le-memo-avant': {
          titre: 'Her hamleden önce kontrol listesi',
          pourquoi:
            'Dört soru, on saniye: ne değişti, neye saldırıyor, neyi asılı bırakıyorum, hamlem tutuyor mu. 1000 ile 1300 arasındaki ölçülebilir fark budur.',
        },
        'le-mat-en': {
          titre: 'İki hamlede mat',
          pourquoi:
            'Zorunlu iki hamle ilerisi. Hesaplamayı öğreten alıştırma budur ve mat olmayan konumlarda da işe yarar.',
        },
        'les-quatre-erreurs': {
          titre: 'Dört klasik açılış hatası',
          pourquoi:
            'Veziri erken çıkarmak, aynı taşı iki kez oynamak, kenar piyonlarını sürmek, roku unutmak. Her alışkanlık oyun başına bir tempoya mal olur.',
        },
      },
    },
    'un-plan': {
      nom: 'Planla oynamak',
      promesse:
        'Taktikleri iki tarafta da görüyorsun. Sorun başka: alacak bir şey yokken ne yapacağını bilmiyor, rakibin hatasını bekliyorsun.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Açık sütunlar',
          pourquoi:
            'Sakin bir oyun ortasının ilk sorusu: kalelerim nereye? Cevap neredeyse hep aynıdır ve piyon yapısından okunur.',
        },
        'l-avant-poste': {
          titre: 'İleri karakol',
          pourquoi:
            'Hiçbir piyonun saldıramadığı karedeki at, kötü yerleşmiş bir kaleden değerlidir. Oyunları gerçekten değiştiren ilk konumsal fikir budur.',
        },
        'les-enjeux-de': {
          titre: 'Açılışın ne istiyor',
          pourquoi:
            'On birincide ne aradığını bilmiyorsan on hamle teori işe yaramaz. Plan, açılış başına üç cümledir.',
        },
        'eliminer-le-defenseur': {
          titre: 'Savunanı ortadan kaldırmak',
          pourquoi:
            'Bir plana hizmet eden taktik: her şeyi tutan taşı alırsın ve konum kendiliğinden çöker.',
        },
        'la-securite-du': {
          titre: 'İki şahın güvenliği',
          pourquoi:
            'Rakip şaha ne zaman saldırılacağını ve ne zaman kendi şahının tehlikede olduğunu bilmek. Erken saldırılar kaçırılanlardan pahalıdır.',
        },
      },
    },
    technique: {
      nom: 'Kazanca çevirmek ve direnmek',
      promesse:
        'Planla oynuyor ve artık gafil avlanmıyorsun. Eksik olan teknik: berabere biten kazanç konumları ve içgüdüyle oynanan oyun sonları.',
      leviers: {
        'l-opposition': {
          titre: 'Karşıtlık',
          pourquoi:
            'Bu fikir olmadan hiçbir piyon sonu kazanılmaz ya da tutulmaz. Bir derste öğrenilir, ömür boyu işe yarar.',
        },
        'la-regle-du': {
          titre: 'Kare kuralı',
          pourquoi:
            'Şahın piyona yetişip yetişmeyeceğini bir bakışta bilmek. Altı hamlelik hesabın yerini tek bakış alır ve hiç yanılmaz.',
        },
        'les-finales-objectif': {
          titre: 'Hedefi belli oyun sonları',
          pourquoi:
            'Hedefi verilmiş (kazan ya da beraberliği tut) 3.568 sıralı konum ve olabildiğince iyi savunan bir bilgisayar. Bu basamağın en verimli çalışması.',
        },
        'le-sacrifice-qui': {
          titre: 'Hesaplanabilen feda',
          pourquoi:
            '1600 civarında kaçırılan fedalardan çok kötü feda oynanır. Alıştırma, vermeden önce kontrol etmeyi öğretir.',
        },
        'le-roi-devient': {
          titre: 'Şah bir taşa dönüşür',
          pourquoi:
            'Oyun sonunda şah saldırır. Bu basamakta takılanlar onu alışkanlıkla saklar ve her hamlede tempo kaybeder.',
        },
      },
    },
    prophylaxie: {
      nom: 'İlerlemeden önce önlemek',
      promesse:
        'Tekniğin ve planların var. 2200 ile arandaki fark, yalnız kendi fikirlerin için değil rakibinkilere karşı oynamak ve bir daha kazanılmış oyun kaybetmemek.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Şişler ve röntgen saldırıları',
          pourquoi:
            'Yüksek seviyede de pahalı kalan motifler, çünkü taşların arasından etki eder ve süre baskısında iyi denetlenmezler.',
        },
        'le-zugzwang': {
          titre: 'Zugzwang',
          pourquoi:
            'Birçok oyun sonunda tek kazanma yolu: rakip oynamak zorundadır ve her hamle durumu kötüleştirir. Bulunmaz, hazırlanır.',
        },
        'relire-ses-propres': {
          titre: 'Kendi oyunlarını yeniden okumak',
          pourquoi:
            'Burada genel dersler az şey katar: düzeltilecek olan kişiseldir ve tek yerde okunur, kendi oyunlarında.',
        },
        'les-positions-ou': {
          titre: 'Her şeyin savunulduğu konumlar',
          pourquoi:
            'Konumsal feda ve uzun vadeli saldırı: hiç taktik yokken geriye kalan. 1900 üstü puanlar orada kazanılır.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Hiçbir şeyi asılı bırakmamak',
      consigne:
        'Her hamleden önce taşlarını gözden geçir: hangileri saldırı altında ve neyle. Cevabı bulmadan oynama.',
      aRegarder:
        'Yorum asılı bir taştan söz ettiğinde, senin ya da rakibin, tema kendini gösteriyor demektir.',
    },
    fourchettes: {
      nom: 'Çatallar',
      consigne:
        'Bir atın aynı anda iki taşa ulaşacağı kareleri ara, seninkilere de rakibinkilere de. Vezirler ve piyonlar da çatal atar.',
      aRegarder: 'Aynı renk karelerde, aralarında bir at hamlesi olan taş çiftlerini bul.',
    },
    clouages: {
      nom: 'Açmazlar ve şişler',
      consigne:
        'Ağır taşlarını rakibinkilerle aynı hatta diz; kendi taşlarını şahının ya da vezirinin önüne dizme.',
      aRegarder: 'Rakip şah ve vezirin durduğu çaprazlar ve sütunlar: açmazlar orada doğar.',
    },
    couloir: {
      nom: 'Son yatay',
      consigne:
        'İki son yatayı da izle: onunkine girmek, seninkinde sıkışmamak için. Şahına erkenden bir kaçış karesi aç.',
      aRegarder: 'Her ağır taş değişiminden sonra sekizinci yatayı kimin tuttuğunu sor.',
    },
    developpement: {
      nom: 'Bütün taşları çıkarmak',
      consigne:
        'Merkeze bir piyon, sonra her hamlede yeni bir taş; ta ki hepsi çıkana ve şah güvende olana dek. Hiçbir taş iki kez oynamasın.',
      aRegarder:
        'Onuncu hamlede gelişmiş taşlarını say. Sekiz mükemmel; dörtse bir sonraki çalışmanın teması da bu.',
    },
    colonnes: {
      nom: 'Açık sütunlar',
      consigne:
        'Piyonsuz sütunu bul ve oraya bir kale koy. Sonra ikincisini arkasına, ardından yedinci yataya gir.',
      aRegarder: 'Piyon yapısı: açık sütun zaten orada çizili, hesaplanacak bir şey yok.',
    },
    'avant-poste': {
      nom: 'İleri karakol',
      consigne:
        'Hiçbir rakip piyonun saldıramayacağı ileri bir kare bul ve oraya bir at yerleştir. Sonuna kadar orada kalır.',
      aRegarder:
        'Rakibin geri kalmış piyonlarının önündeki kareler ve yapısının tamamen bıraktığı kareler.',
    },
    'roi-expose': {
      nom: 'Şaha saldırmak',
      consigne:
        'Saldırıya geçmeden önce saldıranları ve savunanları say. İkiye karşı üç yeter; üçe karşı iki asla işe yaramaz.',
      aRegarder: 'Piyon sığınağı: şahın önünde bir kare açılır açılmaz tema oradadır.',
    },
    'pion-passe': {
      nom: 'Geçer piyon',
      consigne:
        'Çoğunlukta olduğun kanatta geçer piyon yarat, sür ve kaleni arkasına koy. Rakibinkini bir atla durdur.',
      aRegarder:
        'Vezirler gidince her kanattaki piyonları say: çoğunluk hangi tarafta oynayacağını söyler.',
    },
    'deux-faiblesses': {
      nom: 'İki zayıflık ilkesi',
      consigne:
        'İlk zayıflığı sabitle, sonra öbür uçta ikinci bir cephe aç. Savunma ikisini birden tutamaz.',
      aRegarder:
        'İki tarafın izole, çift ve geri kalmış piyonları: sabitlenen zayıflıklar bunlardır.',
    },
  },

  positions: {
    roque: {
      legende:
        'Beyazın kısa roku: şah e1’den g1’e gider, h1’deki kale üstünden atlayıp f1’e konar. Tek hamle, iki taş.',
    },
    'prise-en-passant': {
      legende:
        'Siyah piyon, beyaz piyonun yanından sıyrılmak için az önce iki kare ilerledi. Beyaz piyon onu yine de alır: yalnızca bir kare gitmiş gibi, atladığı kareye konar.',
    },
    promotion: {
      legende:
        'Piyon son yataya ulaşır ve değişir. Neredeyse hep vezire, ama seçim serbesttir ve bazen yalnızca at kazandırır.',
    },
    'echec-et-mat': {
      legende:
        'Son yatay matı: siyah şah kendi piyonlarıyla kapanmıştır, kale sekizinci yataya gelir; ne kaçış, ne kapatma, ne de alış vardır.',
    },
    pat: {
      legende:
        'Hamle siyahındır ve hiçbir kurallı hamlesi yoktur, oysa şahı şah altında değildir. Oyun beraberedir: beyaz vezir galibiyeti kendi elinden almıştır.',
    },
    'pion-passe': {
      legende:
        'Artık hiçbir siyah piyon onu durduramaz: ne önünde ne komşu dikeylerde. Terfi yolu açıktır ve onu oyun sonunda değerli kılan da budur.',
    },
    'pions-doubles': {
      legende:
        'Aynı dikeyde iki piyon: arkadaki öndekini asla korumaz ve biri diğerinin ardından ilerler. Merkeze doğru bir alışın olağan bedeli.',
    },
    'pion-isole': {
      legende:
        'Komşu dikeylerde kendi piyonu yoktur: onu kimse savunamaz. Bunu bir taş yapmak zorundadır ve savunmayla uğraşan taş başka bir şey yapmaz.',
    },
    'mauvais-fou': {
      legende:
        'Fil açık renkli karelerde oynar, kendi piyonları da önündeki açık renkli kareleri doldurur. Kendi parmaklıklarının ardından bakar: tahtanın yarısını ona kendi tarafı kapatmıştır.',
    },
    zugzwang: {
      legende:
        'Siyah konum yüzünden değil, oynama zorunluluğu yüzünden kaybeder: her şah hamlesi beyaz piyonu geçirir. Pas geçebilse kurtulurdu.',
    },
    'paire-de-fous': {
      legende:
        'Bir fil açık karelerde, biri koyu karelerde: ikisinden hiçbir kare kaçmaz. Bu yüzden açık konumda bir fil ve bir attan değerlidirler.',
    },
    fork: {
      legende:
        'Bir taş, aynı anda iki hedef: at şaha şah çeker ve kaleye saldırır. Şah cevap vermek zorundadır, kale sonraki hamlede düşer.',
    },
    pin: {
      legende:
        'At artık kımıldayamaz: kendi şahını açığa çıkarırdı. Savunmasız durur, sen de ona rahatça saldırabilirsin.',
    },
    skewer: {
      legende:
        'Açmazın tersi: değerli taş öndedir, şahtan çıkmak zorundadır ve arkasında koruduğu şey alınır.',
    },
    discoveredAttack: {
      legende:
        'At kenara çekilir ve şah çeken kaleyi açar. Bu arada vezire saldırır: şaha cevap verilmelidir ve veziri kurtaracak kimse yoktur.',
    },
    doubleCheck: {
      legende:
        'İki taş aynı anda şah çeker. Hiçbir alış ya da araya girme ikisine birden cevap vermez: şah ne pahasına olursa olsun oynamalıdır.',
    },
    smotheredMate: {
      legende:
        'Şah kendi taşlarıyla kapanmıştır ve atlayabilen tek taş olan at gelip onu köşesinde mat eder. Atı hiçbir şey alamaz.',
    },
    backRankMate: {
      legende:
        'Üç piyon hiç oynamamıştır ve şahın kaçış penceresi yoktur: kale yataya gelir ve oyun biter. Yeni başlayanlar arasında en sık görülen mattır.',
    },
    mateIn1: {
      legende:
        'Bir hamle ve bitti. Bir hamlede mat aramak, rakip şahın eksik karelerini görmeyi en hızlı öğreten alıştırmadır.',
    },
    removingTheDefender: {
      legende:
        'Siyah kale son yatayı tutuyordu: onu değişirsin, at geri alırken önemli kareden ayrılır ve ikinci kale içeri girer. Hedefe değil, onu koruyana saldırılır.',
    },
    hangingPiece: {
      legende:
        'Fil ata saldırıyordur ve onu kimse savunmaz: bedavaya alınır. Her hamlede, iki tarafta da aranacak ilk motif budur.',
    },
    xRayAttack: {
      legende:
        'İki kale dikey boyunca birbirine bakar: aralarına giren her şeye iki yandan saldırılır ve saldırı taşın “içinden geçer”.',
    },
    underPromotion: {
      legende:
        'Vezir yerine ata terfi: burada yalnızca at şah çeker. Nadirdir, ama kural seçimi tam da bu durumlar için bırakır.',
    },
    opposition: {
      legende:
        'Şahlar bir kare arayla karşı karşıyadır ve hamle siyahındır: yol vermek zorundadır, beyaz şah ilerler. Opozisyon, oynamak zorunda olmayanındır.',
    },
    fianchetto: {
      legende:
        'Fil, bir kare ilerlemiş piyonunun arkasında uzun çapraza yerleşir. Orada tahtanın en uzun hattını tutar ve rok yapmış şaha eşlik eder.',
    },
    outpost: {
      legende:
        'Rakip alanda, bir piyonla korunan ve hiçbir piyonun kovamadığı bir at. Orada kötü yerleşmiş bir kaleden çok daha değerlidir.',
    },
    openFile: {
      legende:
        'Dikeyde hiç piyon kalmamıştır: kale bir uçtan öbür uca görür. Kalelerin yeri orasıdır ve çoğu zaman rakip alana giriş kapısıdır.',
    },
    seventhRank: {
      legende:
        'Kale rakip piyonların yatayına yerleşir: hepsine birden saldırır ve şahı son yatayına hapseder. Yedinci yataydaki kale çoğu zaman bir piyon değerindedir.',
    },
    protectedPassedPawn: {
      legende:
        'Başka bir piyonun savunduğu geçer piyon: rakip şah onu ne alabilir ne bırakabilir. Piyon oyun sonlarının en belirleyici avantajıdır.',
    },
    rookBehindPasser: {
      legende:
        'Kale piyonunu arkadan iter: piyon ilerledikçe menzili artar, rakip kaleninki azalır. Tarrasch kuralı, ve işler.',
    },
    backwardPawn: {
      legende:
        'c3 piyonu komşularının gerisinde kalmıştır ve kaybedilmeden ilerleyemez: onu artık hiçbir piyon savunmaz. Önündeki kare hediye edilmiş bir ileri karakoldur.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Şah mat',
      texte:
        'Şaha saldırılıyordur ve hiçbir kurallı hamle çözmez: kaçamaz, saldıranı alamaz, araya bir şey koyamaz. Oyun o anda biter.',
      terme: 'Şah mat',
    },
    stalemate: {
      titre: 'Pat',
      texte:
        'Hamle sırası gelenin **hiçbir kurallı hamlesi yoktur** ama şahı şah altında değildir: malzeme farkı ne olursa olsun oyun beraberedir. İstatistiklerinde gözünün üstünde olması gereken satır budur: pat neredeyse her zaman, rakip şaha bir kare bırakılmadığı için sonda kaçırılmış bir galibiyettir.',
      terme: 'Pat',
    },
    resigned: {
      titre: 'Terk',
      texte:
        'Bir oyuncu oyunu kaybedilmiş sayıp mattan önce bitirdi. Deneyimli oyuncular arasında en sık görülen son budur: umutsuz konumda kalan yirmi hamle kimseye bir şey öğretmez. **Çok erken terk etmek ise pahalı bir alışkanlıktır**: “kayıp” sanılan pek çok konum, kendi seviyendeki birine karşı hâlâ kurtarılır.',
    },
    timeout: {
      titre: 'Süre bitti',
      texte:
        'Bayrak düştü. Fazladan koca bir vezirle bile oyun kaybedilir; rakibin mat edecek taşı kalmamışsa beraberedir. **Aynı sütunda süreden çok sayıda yenilgi, temponun oynayış biçimine göre kısa olduğunu gösterir**, yavaşlığı değil: zaman daha hızlı oynayarak değil, daha az duraksayarak kazanılır.',
      terme: 'Oyun temposu',
    },
    draw: {
      titre: 'Beraberlik',
      texte:
        'Kimse kazanmaz: oyuncuların anlaşması, aynı konumun üç kez tekrarı, taş alınmadan ve piyon oynanmadan geçen elli hamle ya da mat için yetersiz malzeme. İki taraf da yarım puan alır.',
      terme: 'Tekrarla beraberlik',
    },
    abandoned: {
      titre: 'Rakip ayrıldı',
      texte:
        'Bir oyuncu oyunu bitirmeden ayrıldı ve bekleme süresi doldu. Sonuç konuma ve oyunun kurallarına göre belirlenir: **yani her zaman galibiyet değildir**, bu satır da oyunları ve galibiyetleri bu yüzden ayrı sayar.',
    },
    aborted: {
      titre: 'İptal edildi',
      texte:
        'Oyun gerçekten başlamadan durdu: sayılmak için çok az hamle. Puana da skora da dokunmaz, yalnızca kayıt olarak buradadır.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Bütün oyun için 30 saniyeden az. Satrançtan çok el becerisi oyunudur: tanıdık kalıplarla ve elle oynanır, asla hesapla değil.',
      terme: 'Oyun temposu',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Oyuncu başına 3 dakikadan az. Artık hesaplanmaz, tanınır: bulmaca çalışmasını en çok ödüllendiren, açılış öğrenmek için ise en kötü tempodur.',
      terme: 'Oyun temposu',
    },
    blitz: {
      titre: 'Yıldırım',
      texte:
        'Oyuncu başına 3 ile 10 dakika. Plana yeter, onu denetlemeye yetmez. Çevrim içinde en çok oynanan tempodur ve bildiğinle oynadığın arasındaki farkın en büyük olduğu yerdir.',
      terme: 'Oyun temposu',
    },
    rapid: {
      titre: 'Hızlı',
      texte:
        'Oyuncu başına 10 ile 60 dakika. Bir varyantı sonuna kadar hesaplamaya zaman bulunan ilk tempo. **En hızlı burada gelişilir**: bir oyunda on bullet oyunundan daha çok düşünülmüş karar vardır.',
      terme: 'Oyun temposu',
    },
    classical: {
      titre: 'Klasik',
      texte:
        'Oyuncu başına bir saatten fazla. Tahta başı turnuvalarının temposu: az oyun oynanır, ama her biri sonra satır satır analiz edilir.',
      terme: 'Oyun temposu',
    },
    correspondence: {
      titre: 'Yazışmalı',
      texte:
        'Hamle başına bir ile on dört gün. Başka işlerin arasında oynarsın ve bakmak için taşları oynatabilirsin: oyun sonlarını en iyi öğreten biçimdir.',
      terme: 'Oyun temposu',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Sade ve çağdaş.',
    },
    'pieces-rhos': {
      note: 'Düz renkler, kamu malı.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Rakibin son hamlesi neyi değiştirdi?',
      comment:
        'Boşalan bir kare, açılan bir hat, önceden saldırmadığına şimdi saldıran bir taş. Bir hamle her zaman bir şey yapar, kötüsü bile.',
    },
    'qu-est-ce-qu': {
      question: 'Rakip neye saldırıyor?',
      comment:
        'Taşlarını gözden geçir: hangileri saldırı altında, hangileri korunuyor ve neyle. İki kez saldırılan ve bir kez korunan taş kaybedilir.',
    },
    'qu-est-ce-que-mon': {
      question: 'Hamlem neyi korumasız bırakıyor?',
      comment:
        "Oynadığın taş artık önceden koruduğunu korumaz ve yeni karesi saldırı altında olabilir. 1200'ün altında en çok puan kaybettiren hata budur.",
    },
    's-il-joue-le': {
      question: 'En can sıkıcı hamleye dayanır mı?',
      comment:
        'İncelenecek tek hamle: eldeki en saldırgan olanı. Bir şah, bir alış, bir mat tehdidi. Ona dayanıyorsa dayanır.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Merkezi bir piyonla işgal et.',
      pourquoi:
        'Merkezdeki bir piyon alan kazanır, taşlarına hatlar açar ve onlara kenardaki bir piyonun verdiğinin iki katı kare verir.',
      sauf: 'Merkezi uzaktan kontrol eden açılışlar (Şah Hint, Sicilya) onu bilerek bırakır, sonra ona vurmak için.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Atları fillerden önce çıkar.',
      pourquoi:
        'Çoğu açılışta atın tek bir iyi karesi vardır, filin üç ya da dört. Önce bildiğini oynarsın, seçimi sonraya saklarsın.',
      sauf: 'Filin önce çıktığı sistemler tam da bunun için kurulmuştur: Londra, fianketto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Aynı taşı sebepsiz yere iki kez oynama.',
      pourquoi:
        'Kaybedilen her hamle hediye edilmiş bir hamledir. Sekiz hamlede sekiz taş geliştirmek, oyun ortasına tam bir orduyla girmek demektir.',
      sauf: 'Rakibin hamlesi o taşa saldırıyorsa ve çekmek kötünün iyisiyse, çek.',
    },
    'roque-tot-et-du': {
      regle: 'Erken rok yap, doğru tarafa.',
      pourquoi:
        'Merkezdeki şah, açılan her hattın hedefidir. Rok tek hamlede şahı güvene alır ve kaleyi işe koyar.',
      sauf: 'Rakip ters tarafa rok yapmış ve piyon yarışı başlamışsa, şah hedef olmamak için merkezde kalabilir.',
    },
    'ne-sors-pas-la': {
      regle: 'Veziri çok erken çıkarma.',
      pourquoi:
        'Dokuz puan eder: ona saldıran her şey bir tempo kazanır. Üçüncü hamlede çıkan vezir sonraki on hamleyi kaçarak geçirir.',
      sauf: 'Bazı açılışlar onu hemen çıkarır ve bunu göze alır: örneğin İskandinav, orada bir planla a5’e yerleşir.',
    },
    'ne-pousse-pas-les': {
      regle: 'Gelişmeden önce kanat piyonlarını sürme.',
      pourquoi:
        'İlerleyen piyon geri dönmez ve ardında artık kimsenin savunmayacağı kareler bırakır.',
      sauf: 'Açık bir zaman ya da alan kazancı (açmazı önlemek için h3, rakibin yayılmasını durdurmak için a4) o hamleye değer.',
    },
    'connecte-tes-tours': {
      regle: 'Kalelerini bağla.',
      pourquoi:
        'Aralarında hiçbir şey kalmadığında gelişim bitmiştir: kazanmak için oynamaya başlayabileceğinin işaretidir.',
      sauf: 'Hiçbir şey, ya da neredeyse. Listenin en güvenilir ilkesidir.',
    },
    'ne-cherche-pas-le': {
      regle: 'Dört hamlede mat peşinde koşma.',
      pourquoi:
        'Çoban matı ve akrabaları onları bilen herkese kaybeder ve sana üç gelişim temposuna mal olur.',
      sauf: 'Yine de savunmak için bilmen gerekir: “Açılış matları” bölümü bunun için var.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'En kötü taşını iyileştir.',
      pourquoi:
        'Hiçbir plan akla gelmediğinde “taşlarımdan hangisi en az çalışıyor?” sorusu her seferinde bir plan üretir.',
      sauf: 'Bir taktik varsa önce o gelir: plan, masada bırakılan kazanılmış bir taşı telafi etmez.',
    },
    'les-tours-vont-sur': {
      regle: 'Kaleler açık dikeylere gider.',
      pourquoi:
        'Kale beş puanını ancak uzağı görürse hak eder. Kapalı bir dikeyde kendi piyonuna bakar.',
      sauf: 'Rakibin zayıf bir piyonunun durduğu yarı açık dikey, hiçbir yere varmayan açık dikeyden iyidir.',
    },
    'attaque-du-cote-ou': {
      regle: 'Daha çok alanın olan tarafta saldır.',
      pourquoi:
        'Alan, ilerlemiş piyonlarla ölçülür. Sıkışık olduğun yerde saldırmak, dörde karşı iki taşla saldırmaktır.',
      sauf: 'Rakip şah açıktaysa her yerde saldırmak haklıdır, üçe karşı bir bile olsa.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Kanatta saldırmadan önce merkezi sağlama al.',
      pourquoi:
        'Kanat saldırısı merkezde bir hamleyle çürütülür: hatlar şahının olduğu yerde açılır ve saldırı artık yetişmez.',
      sauf: 'Ters roklarda yarış başlamıştır, ilkenin yerini tempo saymak alır.',
    },
    'n-echange-pas-sans': {
      regle: 'Değişimin sana ne bıraktığını bilmeden değişme.',
      pourquoi:
        'Her değişim sadeleştirir, sadeleşme de malzemesi çok olana yarar. O karşı tarafsa bedelini sen ödersin.',
      sauf: 'Şahına saldıran taştan kurtulmak için değişmek, kötü durumdayken bile neredeyse hep iyidir.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'İki zayıflık birden iyidir.',
      pourquoi:
        'Bir konum neredeyse hiç tek zayıf noktadan yıkılmaz: öbür uçta bir tane daha yaratırsın, savunma ikisini birden tutamaz.',
      sauf: 'İlk zayıflık hemen malzeme kazanmaya yetiyorsa ikincisini arama.',
    },
    'regarde-le-coup-le': {
      regle: 'Kendi hamleni yapmadan önce rakibin en can yakıcı hamlesine bak.',
      pourquoi:
        'Kontrol listesinin kısa hâlidir. Tek bir hamleye, rakibin en saldırgan hamlesine bakmak neredeyse bütün büyük hataları eler.',
      sauf: 'Hiçbir şey. Bunun istisnası yoktur.',
    },
    'quand-tu-as-gagne': {
      regle: 'Malzeme kazandıysan sadeleştir.',
      pourquoi:
        'Boş tahtada fazladan bir taş oyunu bitirir; aynı taş karmaşık bir konumda tek hamlede kaybedilir.',
      sauf: 'Doğası gereği berabere olan bir oyun sonuna sadeleştirme: yanlış renkli fil, tek başına kenar piyonu.',
    },
    'active-ton-roi': {
      regle: 'Şahını etkinleştir.',
      pourquoi:
        'Vezirler gidince şah güçlü ve özgür bir taş olur. Onu geride tutan bir taş eksik oynar.',
      sauf: 'Vezirler ya da ikişer kale durdukça şah bir hedeftir.',
    },
    'la-tour-se-place': {
      regle: 'Kale geçer piyonun arkasına gider.',
      pourquoi:
        'Arkada, piyon ilerledikçe kale alan kazanır, piyon senin de olsa rakibin de. Önde ise geriye itilir.',
      sauf: 'Yedinci yatayda piyon yiyen bir kale çoğu zaman kuraldan daha iyi iş görür.',
    },
    'cree-un-pion-passe': {
      regle: 'Çoğunlukta olduğun tarafta geçer piyon yarat.',
      pourquoi:
        'Bire karşı iki piyon zorunlu olarak bir geçer piyon üretir. Oyun sonunun en mekanik planıdır.',
      sauf: 'Çoğunluğun rakip şahın tarafındaysa, yalnızca onun hemen durduracağı bir geçer piyon çıkar.',
    },
    'prends-l-opposition': {
      regle: 'Opozisyonu al.',
      pourquoi:
        'Piyon oyun sonlarında, diğerini yol vermeye zorlayan kazanır. Opozisyon bunu önceden bilmeni sağlar.',
      sauf: 'Birkaç piyonlu konumlar önce tempo sayarak çözülür; opozisyon yalnızca basit durumları halleder.',
    },
    'compte-avant-de-courir': {
      regle: 'Koşmadan önce say.',
      pourquoi:
        'Kare kuralı ya da iki sütun hesap: beş saniyede şahın piyonu yakalayıp yakalamadığını bilirsin. Her türlü sezgiden güvenilirdir.',
      sauf: 'Birbirinin yolunu kesen piyonlar kareyi bozar: o zaman gerçekten hesap yapmak gerekir.',
    },
    'ne-te-precipite-pas': {
      regle: 'Acele etme.',
      pourquoi:
        'Kazanılmış bir oyun sonu, konumu hamle hamle iyileştirerek kazanılır. Kazanılmış konumlarda beraberliğin baş nedeni aceledir.',
      sauf: 'Elli hamle kuralı vardır: hiçbir şey kımıldamıyorsa sonunda bir piyon sürmek gerekir.',
    },
    'cherche-le-pat-quand': {
      regle: 'Kaybediyorsan pat ara.',
      pourquoi:
        'Geride olanın can simididir ve karşı taraf kazandığına ne kadar inanırsa o kadar iyi işler.',
      sauf: 'Hâlâ tutulabilen bir konum pahasına pata oynama: olası bir beraberlik mucizevi olanla değişilmez.',
    },
    'echange-les-pieces-pas': {
      regle: 'Taş değiş, piyon değil.',
      pourquoi:
        'Bir piyon fazlayken değişilen her taş seni galibiyete yaklaştırır, değişilen her piyon uzaklaştırır.',
      sauf: 'Bir piyon eksikken tam tersi: piyonları değiş, taşları tut.',
    },
    'un-cavalier-veut-un': {
      regle: 'At bir ileri karakol ister.',
      pourquoi:
        'Hiçbir piyonun saldıramadığı, senin bir piyonunun savunduğu ileri bir kare: oraya yerleşen at bir daha gitmez.',
      sauf: 'Önemli hiçbir şeye bakmayan bir ileri karakol, yalnızca güzel bir karedir.',
    },
    'un-fou-veut-des': {
      regle: 'Fil açık çapraz ister.',
      pourquoi:
        'Yerleştirmesi bedava, kurtarması her şeye mal olur: hareket eden piyonlardır, fil değil.',
      sauf: 'Fil, konum açılana kadar piyonlarının arkasında durup onları tutabilir.',
    },
    'la-paire-de-fous': {
      regle: 'Fil çifti açık konumları sever.',
      pourquoi:
        'Birlikte iki renk kareyi de kapsarlar: avantaj yaklaşık yarım piyon eder ve konum açıldıkça önemi artar.',
      sauf: 'Tıkalı bir konumda iyi bir at, hiçbir şey görmeyen iki filden değerlidir.',
    },
    'ne-cree-pas-de': {
      regle: 'Karşılıksız piyon zayıflığı yaratma.',
      pourquoi:
        'İzole, çift ya da geri kalmış piyon kalıcı bir hedeftir: artık kımıldamaz ve beklenmesi gerekir.',
      sauf: 'İzole piyon oyun ortasında alan ve kare verir. Etkinlikle ödenen bir oyun sonu kusurudur.',
    },
    'les-cases-faibles-se': {
      regle: 'Zayıf kareler alınır, ardından üzülünmez.',
      pourquoi: 'Artık hiçbir rakip piyonun savunmadığı kareye bir taş konur, seyredilmez.',
      sauf: 'Zayıf kareye tek etkin taşını koymak, o taşı da edilgen yapabilir.',
    },
    'empeche-avant-de-faire': {
      regle: 'Yapmadan önce engelle.',
      pourquoi:
        'Profilaksi: rakibin ne yapmak istediğini görüp onu imkânsız kılmak. 1900’ü 2200’den ayıran beceri budur.',
      sauf: 'Fazla engellersen hiçbir şey yapmazsın. Kendi planın da olmalı.',
    },
    'le-pion-passe-protege': {
      regle: 'Korunan geçer piyon kalıcı bir avantajdır.',
      pourquoi: 'Alınamaz, beklenmesi gerekir ve oyunun sonuna kadar bir rakip taşı bağlar.',
      sauf: 'Tek başına hiçbir şey kazanmaz: başka yerde ikinci bir zayıflık gerekir.',
    },
    'une-colonne-se-prend': {
      regle: 'Bir dikey iki kaleyle alınır.',
      pourquoi:
        'İlk kale işgal eder, ikincisi arkasına dizilir. Açık bir dikey böyle yedinci yataya girişe dönüşür.',
      sauf: 'Giriş karesini rakip tutuyorsa, o kareyi tartışmaya açmadan dizilmek işe yaramaz.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Piyonlar geri dönmez.',
      pourquoi:
        'Her sürüş kesindir. Bu yüzden piyon yapısı oyunun geri kalanını taşların yerinden daha iyi anlatır.',
      sauf: 'Hiçbir şey. Bu bir ilke değil, oyunun kuralıdır.',
    },
    'bloque-le-pion-passe': {
      regle: 'Rakibin geçer piyonunu ablukaya al, tercihen bir atla.',
      pourquoi:
        'Ablukadaki piyon artık terfi edemez ve onu tutan at, kalenin aksine bütün etkinliğini korur.',
      sauf: 'Ablukaya almak yerine kazanabiliyorsan kazan.',
    },
    'un-roi-expose-change': {
      regle: 'Açıktaki şah bütün hesapları değiştirir.',
      pourquoi:
        'Sığınağı olmayan bir şaha karşı malzeme, ona bakan taşların sayısından daha az önemlidir. İçgüdüyle feda yapılan tek durumdur.',
      sauf: 'Açıkta ama iyi savunulan şah gayet iyi dayanır: bir şey vermeden önce saldıranları ve savunanları say.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Ters roklar taş değil, piyon ister.',
      pourquoi:
        'Herkes kendi kanadında saldırınca piyonlar kendi şahını zayıflatmadan gelir. Hızlı olan kazanır.',
      sauf: 'Rakibin saldırısı seninkinden hızlıysa savunmak gerekir ve bu hesap hamle hamle yapılır.',
    },
    'echange-le-fou-qui': {
      regle: 'Saldırdığın renkteki kareleri savunan fili değiş.',
      pourquoi:
        'Şahın çevresindeki siyah karelerin savunucusu gidince siyah karelerdeki bütün taşların birden işe yarar.',
      sauf: 'Saldırı bir yarışsa iki tempo pahasına değil.',
    },
    'quand-tu-ne-sais': {
      regle: 'Ne yapacağını bilmiyorsan piyonlara bak.',
      pourquoi:
        'Yapı nerede saldıracağını, alanın hangi tarafta olduğunu ve seni hangi oyun sonunun beklediğini söyler. Başka hiçbir şey cevap vermezken o verir.',
      sauf: 'Hiçbir şey: bu yedek ilkedir, tam da diğerleri sustuğunda işe yarar.',
    },
  },

  fiches: {
    italienne: {
      nom: 'İtalyan Açılışı',
      alias: 'italyan açılışı, italyan, giuoco piano',
      idee: 'Var olan en doğrudan gelişim: merkeze piyon, at, fil; fil de f7’ye bakar, siyah şah rok yapmadığı sürece en zayıf kareye.',
      structure:
        'e5’e karşı e4 piyonları, biri d4 ya da d5 oynayana kadar kapalı kalan simetrik bir merkez. Her şey o merkezin açıldığı anda belirlenir.',
      planBlancs:
        'Rok yap, sonra büyük bir piyon merkezi kurmak için c3 ve d4. Olmazsa yavaş sürüm: d3, Abd2, Af1-g3 ve şah kanadında piyon saldırısı.',
      planNoirs:
        'Aynısının aynadaki hâli, c6 ve d5, ya da daha keskin olan İki At Savunması’na doğru ...Af6.',
      piege:
        'Çoban matı umuduyla asla Vh5 oynama: siyah gelişerek savunur, sen de veziri eve getirmek için üç hamle harcarsın.',
    },
    espagnole: {
      nom: 'İspanyol Açılışı',
      alias: 'ispanyol açılışı, ispanyol, ruy lopez',
      idee: 'Piyona değil savunucusuna saldırmak: b5’teki fil e5’i almaz, onu koruyan atı etkisizleştirir.',
      structure:
        'e5’e karşı e4 merkezi, beyaz tarafında çoğu zaman d3 ve c3 ile yeniden kapanır. Bu oyunlar tek bir piyon değişimi olmadan uzun sürer.',
      planBlancs:
        'c3, d3, Abd2, sonra atın f1’e ve g3 ya da e3’e manevrası. Yavaşça yeniden düzenlenir, ardından şah kanadında saldırılır.',
      planNoirs:
        'Fili kovmak için a6, sonra d6, Fe7, 0-0 ve vezir kanadında alan kazanan ...b5 sürüşü.',
      piege:
        'Nuh’un Gemisi: a6, b5 ve c4’ten sonra siyah piyonlar beyaz fili b3’te kapatır ve düpedüz kazanır.',
    },
    'deux-cavaliers': {
      nom: 'İki At Savunması',
      alias: 'iki at savunması, iki at, fegatello',
      idee: 'Siyah f7’ye yönelik tehdidi umursamaz ve gelişir. Hesaba oynanan bir bahistir: konum hemen keskinleşir.',
      structure:
        'd4 ya da d5 gelir gelmez açık bir merkez. İlk on hamlede piyonlar zamandan daha az önemlidir.',
      planBlancs:
        'f7’yi hemen vurmak için Ag5, ya da sakin d4. İlki Fegatello’ya, ikincisi sıradan bir oyuna götürür.',
      planNoirs: 'Ag5’ten sonra cevap d5’tir ve en önemlisi d5’te atla geri almamaktır.',
      piege:
        'Fegatello: 4.Ag5 d5 5.exd5 Axd5, 6.Axf7 Şxf7 7.Vf3+ yüzünden kaybeder. Doğru hamle fili kovan ve her şeyi koruyan 5…Aa5’tir.',
    },
    ecossaise: {
      nom: 'İskoç Açılışı',
      alias: 'iskoç açılışı, iskoç',
      idee: 'Siyah yerleşmesini bitirmeden üçüncü hamlede merkezi açmak. Ezberlenecek bir şey yok: taşlar belli karelere çıkar.',
      structure:
        'Merkez hemen açılır. Beyaz ve siyah piyonlar d4’te değişilir, geriye taşları özgür iki taraf kalır.',
      planBlancs:
        'd4’te atla geri al, sonra hızla geliş ve açık dikeyleri işgal et. Konumlar basit, tuzaklar nadirdir.',
      planNoirs:
        'd4’teki ata saldırmak ve aynı özgür gelişimi elde etmek için ...Fc5 ya da ...Af6.',
      piege:
        '4…Fc5’ten sonra düşünmeden Axc6 oynama: siyah dxc6 ile geri alır ve c5’teki fili çaprazda çok güçlenir.',
    },
    'gambit-roi': {
      nom: 'Şah Gambiti',
      alias: 'şah gambiti',
      idee: 'Merkezin tamamını almak ve f dikeyini siyah şaha doğru açmak için bir piyon vermek. Açılışların en romantiği ve en risklisi.',
      structure:
        'Beyaza açık f dikeyi, siyaha bir fazla piyon ve tehlikeli biçimde çıplak kalan e1-h4 çaprazı.',
      planBlancs: 'Af3, d4, Fc4 ve siyah fazla piyonunu sağlamlaştırmadan f dikeyinden saldırı.',
      planNoirs:
        'Piyonu doğru anda geri vermek ve beyaz şahı hedef almak: g3 karesi ve e1’e giden çapraz zayıf noktalardır.',
      piege:
        '2.f4 exf4’ten sonra kalenin nereye gideceğini bilmeden 3.Af3 g5 4.h4 oynama: h dikeyi iki yöne de açılır.',
    },
    petroff: {
      nom: 'Petrov Savunması',
      alias: 'petrov, petrov savunması, rus savunması',
      idee: 'Saldırıya simetrik bir saldırıyla cevap vermek. 1.e4’e karşı en sağlam açılış ve en çok beraberlik getireni.',
      structure:
        'Çoğu zaman merkez piyonlarının değişimi ve en küçük avantajın tek bir dikeyde oynandığı, neredeyse simetrik bir konum.',
      planBlancs:
        'Axe5 ve ardından d4, ya da sakin Ac3. Avantaj çok küçüktür ve işlemek uzun sürer.',
      planNoirs:
        '3.Axe5’ten sonra e4’ü almadan önce atı kovmak için d6 oyna. Asla hemen 3…Axe4 değil.',
      piege:
        '3.Axe5 Axe4, 4.Ve2 yüzünden malzeme kaybeder: siyah ata saldırılır ve e dikeyi ona karşı döner.',
    },
    philidor: {
      nom: 'Philidor Savunması',
      alias: 'philidor, philidor savunması',
      idee: 'e5’i bir taşla değil piyonla tutmak. Sağlam ve bilerek edilgen: ileride etkin bir plan gerekecek.',
      structure:
        'e5 ve d6’daki siyah piyonlar f8’deki fili kapatır. Beyazın karşılığında hiçbir şey vermeden daha çok alanı vardır.',
      planBlancs: 'Açmak için d4, Ac3, Fc4 ve siyah filini yoluna koyarken alandan yararlanmak.',
      planNoirs:
        'Af6, Fe7, 0-0, sonra kurtulmak için ...c6 ve ...d5 aramak. Bu sürüş olmadan konum sıkışık kalır.',
      piege:
        'Légal matı: 3…d6 4.Fc4 Fg4 5.h3 Fh5’ten sonra f3’teki atı almak üç hamlede mat hediye eder. Tutamayacağın bir atı açmaza alma.',
    },
    sicilienne: {
      nom: 'Sicilya Savunması',
      alias: 'sicilya savunması, sicilya',
      idee: 'İlk hamleden itibaren simetriyi reddetmek. Siyah bir kanat piyonunu merkez piyonuyla değişir ve c dikeyini alır.',
      structure:
        'd4’teki değişimden sonra beyazın e4 piyonu ve d dikeyi, siyahın açık c dikeyi ve merkezde çoğunluğu vardır.',
      planBlancs:
        'Şah kanadında saldırı: f4, g4 ve piyonları salmak için çoğu zaman uzun rok. Açılışın konusu yarıştır.',
      planNoirs:
        'Beyaz şaha doğru c dikeyi, ...b5 sürüşü ve c4 ya da d4’te bir at. Savunmaya geçmeden önce tempoları say.',
      piege:
        'Saymadan b2 piyonunu vezirle alma: vezir çoğu zaman kapana kısılır ve beyaz bir piyona saldırıyı kazanır.',
    },
    najdorf: {
      nom: 'Sicilya Najdorf',
      alias: 'najdorf',
      idee: 'Her şeyden önce a6 hamlesi: beyaz taşlardan b5 karesini alır ve ödün vermeden ...b5 ile ...e5’i hazırlar.',
      structure:
        'Açık bir merkez, d6 ile e6 ya da e5’te siyah piyonlar ve d5’te beyazın hedef aldığı kalıcı bir delik.',
      planBlancs: 'Fe3, f3, Vd2, uzun rok, sonra g4 ve h4. Ya da hemen saldıran klasik Fg5.',
      planNoirs:
        '...e5 ya da ...e6, ...b5 ve c dikeyinden karşı saldırı. d5 karesi piyonlarla değil taşlarla savunulur.',
      piege:
        'İngiliz Saldırısı hızlı gelir: g4 ve h4’ün gelmesine bir şey yapmadan izin verirsen rok yapmış şahın on hamlede düşer.',
    },
    francaise: {
      nom: 'Fransız Savunması',
      alias: 'fransız savunması, fransız',
      idee: 'Bir sonraki hamlede e4’ü vurmak için ...d5’i hazırlamak ve bilinen bir kusuru kabul etmek: c8’deki fil uzun süre kapalı kalır.',
      structure:
        'e4-d4’e karşı e6-d5 piyon zinciri, e5’ten sonra çoğu zaman tıkanır. Beyazın şah kanadında alanı, siyahın c dikeyi ve saldıracağı d4 tabanı vardır.',
      planBlancs: 'Kapatmak için e5, sonra şaha saldırı: f4, Af3 ve taşlar h5 ile g5’e doğru.',
      planNoirs:
        '...c5 ile zincirin tabanını vurmak ve c8’deki file bir kare bulmak: ...b6’dan sonra b7, ya da a6.',
      piege:
        '2.d4 d5 3.Ac3 Af6 4.e5’ten sonra f6’daki atını karesiz bırakma: d7’ye düşer ve siyahın oyunu boğulur.',
    },
    'caro-kann': {
      nom: 'Caro-Kann Savunması',
      alias: 'caro-kann, caro kann, caro-kann savunması',
      idee: 'Kusursuz bir Fransız: ...d5, e6 yerine c6 piyonuyla hazırlanır ve c8’deki fil çaprazını korur.',
      structure:
        'Çoğu zaman e4 ile değişilen bir siyah d5 piyonu, sağlıklı ve zayıflıksız bir yapı. Oyun sonları siyah için iyidir.',
      planBlancs:
        'İlerleme varyantı e5 ve c4 sürüşüdür; Değişim varyantı exd5 ve bir alan savaşıdır. İkisinde de siyah sağlamlaşmasın diye hızlı oyna.',
      planNoirs:
        'e6 oynamadan önce c8’deki fili f5 ya da g4’e çıkarmak, düzgünce gelişmek ve oyun sonunu hedeflemek.',
      piege:
        '2.d4 d5 3.exd5 cxd5 4.Fd3’ten sonra Fg4 ile cevap verme: f3 fili kovar ve az önce kazandığın tempoyu kaybedersin.',
    },
    scandinave: {
      nom: 'İskandinav Savunması',
      alias: 'iskandinav savunması, iskandinav',
      idee: 'Göze alınan erken bir vezir çıkışı pahasına merkez piyonunu hemen değişmek. 1.e4’e karşı öğrenmesi en kolay savunma.',
      structure:
        'd4’te bir beyaz piyon, merkezde hiç siyah piyon yok ve a5 ya da d6’da etkin bir siyah vezir.',
      planBlancs:
        'Vezire karşı tempo kazanmak için Ac3, sonra d4, Af3, Fc4 ve rok: bütün avantaj daha hızlı gelişimdir.',
      planNoirs:
        'Vezir artık kovalanmadığı a5 ya da d6’ya, sonra Af6, c6, Ff5, e6 ve rok. Plan her oyunda aynıdır.',
      piege:
        '3.Ac3’ten sonra veziri d8’e geri götürmek iki tempoyu boşuna verir. Vezir a5’e giderse de Fd2 ve ardından Ad5’e dikkat.',
    },
    pirc: {
      nom: 'Pirc Savunması',
      alias: 'pirc, pirc savunması',
      idee: 'Beyazın bütün merkezi almasına izin vermek, sonra tutulamayacak kadar büyüyünce ...e5 ya da ...c5 ile vurmak.',
      structure:
        'e4-d4’te büyük bir beyaz merkez, uzun çaprazda g7’de bir siyah fil ve sağlam bir siyah şah.',
      planBlancs:
        'f4 ve Avusturya Saldırısı, ya da sakin Fe2 ve 0-0. Merkezi tutmak tek zorunluluktur.',
      planNoirs:
        'Fg7, 0-0, sonra beyazın oynadığına göre ...c5 ya da ...e5. g7’deki fil sonunda d4’ü görmelidir.',
      piege:
        'Merkezi vurmayı unutursan beyaz e5 oynar ve g7’deki filin sona kadar kendi atına bakar.',
    },
    alekhine: {
      nom: 'Alekhine Savunması',
      alias: 'alekhine, alekhine savunması',
      idee: 'Beyaz piyona savunmak zorunda kalacağı bir ilerleyiş yaptırmak için e5’i kışkırtmak, sonra onu ...d6 ile rahatsız etmek.',
      structure:
        'Çok ilerlemiş beyaz piyonlar, çoğu zaman e5 ve d4, hatta c4: çok alan ve bir o kadar da tutulacak nokta.',
      planBlancs:
        'Riski seviyorsan Dört Piyon, yani e5, d4, c4 ve f4; yoksa Af3, Fe2 ve sakin bir alan oyunu.',
      planNoirs:
        'e5’e saldırmak için ...d6, değişmek ve beyaz piyonların arkalarında bıraktığı karelerden yararlanmak.',
      piege:
        'Siyah at başta üst üste üç kez kovalanır: onu göndermeden önce geri çekilme karelerini dikkatle say.',
    },
    'gambit-dame': {
      nom: 'Vezir Gambiti',
      alias: 'vezir gambiti',
      idee: 'Gerçek bir gambit değildir: siyah c4’te alırsa beyaz piyonu istediği zaman e3 ya da Va4 ile geri kazanır.',
      structure:
        'Merkezde c4 ile d5 arasında gerilim. Her şey kimin, neyle önce aldığına bağlıdır.',
      planBlancs:
        'Ac3, Af3, Fg5, e3: gelişirsin, gerilimi korursun; vezir kanadındaki azınlık saldırısı sonra gelir.',
      planNoirs:
        'd5’i e6 ya da c6 ile tutmak, ya da c4’te alıp gelişim karşılığında merkezi geri vermek.',
      piege:
        'Fil tuzağı: Fg5 Abd7’den sonra Axd5 almak, Axd5 Fxd8 Fb4+ yüzünden bir taş kaybettirir. Açmazda olmayan “açmazdaki” bir piyonu alma.',
    },
    'gambit-dame-accepte': {
      nom: 'Kabul Edilen Vezir Gambiti',
      alias: 'kabul edilen vezir gambiti',
      idee: 'Zaman kazanmak ve taşları yerleştirmek için merkezi hemen geri vermek. Siyah piyonu tutamaz, zaten mesele de bu değildir.',
      structure:
        'c dikeyinde bir yerdeki siyah piyona karşı e3-d4’te beyaz piyonlar; beyazın hareketli bir merkezi, siyahın c dikeyi vardır.',
      planBlancs:
        'e3 ya da e4, c4’te geri almak ve doğru anda d4-d5 sürmek. Ortaya çıkan izole piyon kusur değil, silahtır.',
      planNoirs: 'd4’e saldırmak için ...e6, ...c5 ve ...Ac6. c8’deki fil kapanmadan önce çıkar.',
      piege:
        'c4 piyonunu ...b5 ile tutmaya çalışma: beyaz a4 oynar ve vezir kanadındaki yapın çöker.',
    },
    slave: {
      nom: 'Slav Savunması',
      alias: 'slav savunması, slav',
      idee: 'd5’i e6 yerine c6 ile savunmak: c8’deki fil çıkışını korur; olağan Vezir Gambiti’nden bütün farkı budur.',
      structure:
        'c6 ve d5’te çok sağlam piyonlar. Siyahın zayıflığı yoktur, ama ...dxc4 ya da ...e6 oynanana kadar oyunu da yoktur.',
      planBlancs: 'Af3, Ac3, e3, sonra Fd3 ve 0-0; ardından merkezi açmak için e4 aranır.',
      planNoirs:
        '...dxc4 ve ardından ...Ff5 ya da ...b5, ya da yavaş plan ...e6, ...Abd7 ve daha sonra ...dxc4.',
      piege:
        'Değişim tuzağı: 3…c6 4.cxd5 cxd5’ten sonra konum tam simetriktir ve beyaza hiçbir şey vermez. Bu değişimi ancak beraberlik istiyorsan yap.',
    },
    londres: {
      nom: 'Londra Sistemi',
      alias: 'londra sistemi, londra',
      idee: 'Kapanmasın diye fili e3 oynamadan önce çıkarmak. Bir sistem: siyah ne oynarsa oynasın aynı altı hamle.',
      structure:
        'd4 ve e3’te beyaz piyonlar, d5’te bir siyah piyon, kapalı bir merkez. Oyun e5 karesinde ve şah kanadında oynanır.',
      planBlancs:
        'e3, Fd3, Abd2, c3, sonra Ae5 ve siyah şaha yavaş bir saldırı. Ezberlenecek hiçbir şey yok, anlaşılacak her şey var.',
      planNoirs:
        '...Abd7 ve ...c5 ile e5 için mücadele etmek, ya da f4’teki fili ...Fd6 ile değişmek. O fil gidince sistem dişini kaybeder.',
      piege:
        'c8’deki fil çıkmadan Fd3 oynama: siyah Ff5 ile cevap verir ve en iyi saldırganını değişir.',
    },
    'nimzo-indienne': {
      nom: 'Nimzo-Hint Savunması',
      alias: 'nimzo-hint savunması, nimzo-hint, nimzo',
      idee: 'e4’ü önlemek için c3’teki atı açmaza almak. Siyah bir fili atla değişir ve açık renkli karelerin kontrolünü alır.',
      structure:
        '...Fxc3’ten sonra çoğu zaman c dikeyinde çift beyaz piyonlar: fil çiftine karşı bir zayıflık. Bütün oyun bu değişimden doğar.',
      planBlancs:
        'Değişimi zorlamak için a3, ya da çift piyondan kaçınmak için Vc2. Sonra ne pahasına olursa olsun e4 ve açık konumda fil çifti.',
      planNoirs:
        'e4’ü olabildiğince uzun süre önlemek, c dikeyindeki çift piyonları sabitlemek ve ...c5, ...d6, ...Ac6 oynamak.',
      piege:
        'b4’teki fili boş yere verme: a3’ü kışkırtmadan ya da piyonları çiftlemeden giderse siyah fil çiftini bedavaya kaybetmiştir.',
    },
    'est-indienne': {
      nom: 'Şah Hint Savunması',
      alias: 'şah hint savunması, şah hint',
      idee: 'Beyazın bütün merkezi almasına izin vermek, g7’deki filin arkasında rok yapmak, sonra ...e5 ile hepsini havaya uçurmak.',
      structure:
        'Büyük bir beyaz merkez, bir piyon zinciri ve kanatların savaşı: beyaz vezir kanadında, siyah şah kanadında.',
      planBlancs:
        'e4, Fe2, 0-0, sonra d5 ve vezir kanadında c5 sürüşü. Merkezi tut ve siyahın saldırısı için çok erken kaygılanma.',
      planNoirs:
        '...e5, sonra ...f5, ...g4 ve beyaz şaha karşı piyonlar. 1.d4’e karşı var olan en keskin açılış.',
      piege:
        'Merkez d5 ile kapanır ve sen ...f5 oynamamış olursan saldırının cephanesi yoktur: yarış başlamadan kaybedilmiştir.',
    },
    grunfeld: {
      nom: 'Grünfeld Savunması',
      alias: 'grünfeld, grunfeld, grünfeld savunması',
      idee: 'Daha rok bile yapmadan merkezi vurmak. Siyah, taşlarla saldırmak için merkezi bırakır: tam anlamıyla hipermodern açılış.',
      structure:
        'g7’deki bir file ve ...c5 piyonuna karşı c3-d4-e4’te büyük bir beyaz piyon merkezi. Her şey o merkezin ne kadar sağlam olduğuna bağlıdır.',
      planBlancs: 'e4-d4-c3 kurmak ve ilerlemek: merkez dayanırsa ezer. Fe3, Af3, Fe2, 0-0.',
      planNoirs: '...Fg7, ...c5, ...Ac6 ve d4’e baskı. Bütün oyun g7’deki filin etrafında döner.',
      piege:
        'd4 piyonunu vezirle çok erken alma: beyaz iki tempo kazanır ve senin şahın henüz rok yapmamıştır.',
    },
    catalane: {
      nom: 'Katalan Açılışı',
      alias: 'katalan açılışı, katalan',
      idee: 'Tahtanın bir ucundan öbürüne d5’e bakan g2’de bir fil. Yavaş, risksiz ve plansız karşılaması çok zor bir baskı.',
      structure:
        'd4’te bir beyaz piyon, çoğu zaman c4’te değişilen d5’teki siyah piyon ve açık bir uzun beyaz çapraz.',
      planBlancs:
        'c4’ü geri kazanmak için Fg2, 0-0, Vc2 ya da Va4, sonra e4 ya da c dikeyinde ve d5’e karşı baskı.',
      planNoirs:
        'c4’ü ...b5 ve ...Fb7 ile tutmak, ya da piyonu geri verip kendi filinin çaprazını açmak için ...c5 oynamak.',
      piege:
        'Karşılığında ...c5’i almadan c4 piyonunu geri vermek siyahı yirmi hamle boyunca oyunsuz bırakır.',
    },
    hollandaise: {
      nom: 'Hollanda Savunması',
      alias: 'hollanda savunması, hollanda',
      idee: 'İlk hamleden itibaren ...e5 için oynamak ve şah kanadında saldırı elde etmek. Bedeli bilinir: e6 karesi ve şaha giden çapraz zayıflar.',
      structure:
        'f5 ile e6 ya da g6’da siyah piyonlar, kapalı bir merkez ve iki tarafa da yarayan bir f dikeyi.',
      planBlancs:
        'Açık renkli karelerden yararlanmak için g3 ve Fg2, ya da hemen açmak için Staunton Gambiti e4.',
      planNoirs:
        '...Af6, ...e6, ...Fe7, 0-0, sonra ...Ve8 ve ...e5. e5 sürüşü açılışın bütün anlamıdır.',
      piege:
        'İlk hamlelerde Vh5+ ve g5’teki file dikkat et: e6’daki delik ve h5-e8 çaprazı ilk hamlenin kusurudur.',
    },
    anglaise: {
      nom: 'İngiliz Açılışı',
      alias: 'ingiliz açılışı, ingiliz',
      idee: 'Renkleri ters, bir tempo fazlası olan bir Sicilya. Tek bir merkez piyonunu bağlamadan d5 kontrol altına alınır.',
      structure:
        'Çok değişkendir: neredeyse her şeye geçer. Gücü budur ve teoriden çok sistemle oynanmasının nedeni de budur.',
      planBlancs: 'Ac3, g3, Fg2, Af3, 0-0, sonra siyahın kurduğuna göre d4 ya da b4 sürüşü.',
      planNoirs:
        'Simetri için ...e5, Vezir Gambiti’ne geçmek için ...Af6 ve ...e6, ya da vezir kanadında bir savaş için ...c5.',
      piege:
        'd4’ü çok erken oynama: Vezir Gambiti’ne geçmek açılışın anlamını yok eder ve seni İngiliz’in kaçındığı teoriye sokar.',
    },
    reti: {
      nom: 'Réti Açılışı',
      alias: 'réti açılışı, réti, reti',
      idee: 'Merkeze tek bir piyon koymadan d5 piyonuna uzaktan saldırmak. Merkez piyonlarla değil taşlarla alınır.',
      structure: 'Başta merkezde hiç beyaz piyon yok, g2’de bir fil ve d5 ile c6’ya kalıcı baskı.',
      planBlancs:
        'g3, Fg2, 0-0, b3 ve Fb2: uzun çaprazlarda iki fil, sonra konum olgunlaşınca d4 ya da e4.',
      planNoirs:
        'd5’i ...c6 ve ...e6 ile tutmak, ya da c4’te alıp kapatmadan önce fili çıkarmak için ...Ff5 oynamak.',
      piege:
        'c4’te alıp piyonu tutmaya çalışmak vezir kanadına mal olur: beyaz a4 oynar ve siyahın yapısı dağılır.',
    },
  },

  lecons: {
    bases: {
      title: 'Temeller',
      description:
        'Tahta, altı taş, üç özel kural. Bir saat sonra, bir hamlenin geçerli olup olmadığını hiç düşünmeden baştan sona bir oyun oynayabileceksin.',
      echiquier: {
        title: 'Tahta ve kareleri',
        summary: 'Altmış dört kare ve her birinin bir adı var. Oyunun dili bu.',
        e1: {
          say: 'İşte bir satranç tahtası. Altmış dört kare, sekiz dikey ve sekiz yatay. Her şeyden önce bir kural: sağ alttaki kare her zaman açık renkli olmalı.',
        },
        e2: {
          say: 'Dikeyler soldan başlayarak a’dan h’ye harflerle gösterilir. Yataylar alttan başlayarak 1’den 8’e sayılarla gösterilir.',
        },
        e3: {
          say: 'Yani her karenin bir adı var: dikeyinin harfi, sonra yatayının sayısı. İşte e4, tahtanın tam kalbinde.',
        },
        e4: {
          say: 'Bu dört merkez kare — d4, d5, e4, e5 — tahtanın en önemli kareleridir. Merkezdeki bir taş, köşedeki bir taştan çok daha fazla kareyi kontrol eder. Aklında tut: stratejinin ilk kuralı bu.',
        },
        e5: {
          say: 'İşte başlangıç konumu. Beyaz altta, siyah üstte. Hiç şaşırmamak için küçük bir ipucu: vezir kendi renginin karesinde durur. Beyaz vezir açık karede, siyah vezir koyu karede.',
        },
      },
      tour: {
        title: 'Kale',
        summary: 'Düz gider, istediği kadar uzağa. En basiti ve korkutucu olanı.',
        e1: {
          say: 'Kale düz gider: dikeyi boyunca ya da yatayı boyunca. Yol açık olduğu sürece istediği kadar uzağa.',
        },
        e2: {
          say: 'Sıra sende. Kaleyi dikeyinin en üstüne, d8’e götür.',
          instruction: 'Kaleyi d8’e oyna',
          hint: 'Kaleyi al ve yukarıya, d8’e kadar kaydır.',
        },
        e3: {
          say: 'Kale hiçbir taşın üstünden atlamaz. Burada g4’teki siyah piyon yolunu kesiyor: onu almak için g4’e kadar gidebilir, daha öteye gidemez.',
        },
        e4: {
          say: 'O piyonu al. Bir taşı almak için kendi taşını onun yerine koyman yeter.',
          instruction: 'g4’teki piyonu al',
          hint: 'Kaleyi d4’ten g4’e, piyonun üstüne kaydır.',
        },
        e5: {
          say: 'İşte bu. Kale beş piyon değerindedir: ağır ve kıymetli bir taş. Oyun sonunda dikeyler açılınca çok güçlenir.',
        },
      },
      fou: {
        title: 'Fil',
        summary: 'Çaprazlarda koşar ve ömrü boyunca tek renkteki karelerde kalır.',
        e1: {
          say: 'Fil çaprazlarda gider, istediği kadar uzağa. O da hiçbir şeyin üstünden atlamaz.',
        },
        e2: {
          say: 'Dikkatle bak: bu fil koyu bir karede ve ulaşabildiği her kare koyu. Fil hiçbir zaman kare rengi değiştirmez. Bütün oyun boyunca bir kez bile.',
        },
        e3: {
          say: 'Fil çiftinden bu yüzden söz edilir: ikisiyle tahtanın bütün karelerine ulaşırsın. Tek fille karelerin yarısı sonsuza dek elinden kaçar.',
        },
        e4: {
          say: 'Sıra sende. f6’daki siyah piyonu al.',
          instruction: 'f6’daki piyonu al',
          hint: 'Çaprazı sağ yukarı doğru izle: d4, e5, f6.',
        },
        e5: {
          say: 'Fil, at gibi yaklaşık üç piyon değerindedir. Merkezde az piyon olan açık bir konumda ikisinin çoğu zaman daha güçlüsüdür.',
        },
      },
      dame: {
        title: 'Vezir',
        summary: 'Kale ile fil bir arada. En güçlü taş, bu yüzden de en hassası.',
        e1: {
          say: 'Vezir kaleyle fili birleştirir: düz çizgiler ve çaprazlar, istediği kadar uzağa. Merkezden yirmi yedi kareyi kontrol eder.',
        },
        e2: {
          say: 'Dokuz piyon değerindedir. Bu çok büyük bir değer ve sorun tam da bu: herhangi bir rakip taş onu alabilir ve oyun o anda kaybedilir. Vezire iyi bakmak gerekir.',
        },
        e3: {
          say: 'd8’deki siyah kaleyi kimse korumuyor ve kale senin vezirinin dikeyinde. Al onu.',
          instruction: 'd8’deki kaleyi al',
          hint: 'Vezir d dikeyinde dümdüz yukarı çıkar.',
        },
        e4: {
          say: 'Yeni başlayanların çok sık yaptığı bir hata: veziri ilk hamlelerde çıkarmak. O zaman daha az değerli rakip taşlar onu kovalar ve sen onu kurtarmak için zaman kaybedersin. Onu geç çıkar.',
        },
      },
      cavalier: {
        title: 'At',
        summary: 'Atlayan tek taş. Başta şaşırtır, alışınca korkutucudur.',
        e1: {
          say: 'At L çizerek gider: bir yönde iki kare, sonra dik açıyla bir kare. d4’ten sekiz kareye ulaşabilir.',
        },
        e2: {
          say: 'Hiç şaşırmamak için ipucu: at her seferinde kare rengi değiştirir. Koyu kareden açığa, açıktan koyuya gider. Her zaman.',
        },
        e3: {
          say: 'En önemlisi: diğer taşların üstünden atlayan tek taştır. Burada at tamamen çevrili ama yine de çıkabilir. Bak.',
        },
        e4: {
          say: 'Sıra sende. Onu bu duvardan çıkar: atı piyonların üstünden c6’ya oyna.',
          instruction: 'Atı c6’ya oyna',
          hint: 'İki kare yukarı, bir kare sola. At her şeyin üstünden geçer.',
        },
        e5: {
          say: 'At üç piyon değerindedir. Piyonlarla dolu kapalı konumlarda çok iyidir; oralarda filler ve kaleler boğulur.',
        },
      },
      pion: {
        title: 'Piyon',
        summary: 'Düz gider ama çapraz alır. Ve asla geri dönmez.',
        e1: {
          say: 'Piyon en tuhaf taştır. Bir kare gider, dümdüz ileri, asla geri değil. İlerleyen piyon geri gelmez.',
        },
        e2: {
          say: 'Bir istisna: başlangıç karesinden bir seferde iki kare ilerleyebilir. Yalnızca bir kez, ilk hamlesinde.',
        },
        e3: {
          say: 'Piyonu iki kare ilerlet, d4’e.',
          instruction: 'Piyonu d4’e oyna',
          hint: 'Piyonu al ve iki kare yukarıya koy.',
        },
        e4: {
          say: 'Başta herkesi şaşırtan şey şu: piyon düz gider ama **çapraz** alır. Bu iki siyah piyon onun erişiminde.',
        },
        e5: {
          say: 'Bak: d2’deki beyaz piyon c3’te ya da e3’te alabilir ama tam önünde, d3’te duran bir taşı alamaz. O taş yalnızca yolunu keser.',
        },
        e6: {
          say: 'İki piyondan birini al.',
          instruction: 'Çapraz bir piyon al',
          hint: 'Piyon çapraz alır, yalnızca bir kare.',
        },
        e7: {
          say: 'Piyon bir değerindedir. Bütün oyunun ölçü birimidir. Ama tahtanın öbür ucuna varan piyon vezire dönüşür; buna iki ders sonra döneceğiz.',
        },
      },
      roi: {
        title: 'Şah',
        summary: 'Yalnızca bir kare gider ama bütün oyun onun çevresinde döner.',
        e1: {
          say: 'Şah yalnızca bir kare gider ama her yöne. Merkezden sekiz olası kare.',
        },
        e2: {
          say: 'Şah hiçbir zaman alınmaz. Saldırıya uğradığında şah çekildiği söylenir ve buna bir çare bulmak gerekir. Üç yol var: şahı oynamak, saldıranı almak ya da araya bir taş koymak.',
        },
        e3: {
          say: 'Bu üç cevaptan hiçbiri yoksa şah mattır: oyun biter. Oyunun tek amacı budur.',
        },
        e4: {
          say: 'Son bir kural: iki şah asla yan yana gelemez. Aralarında her zaman en az bir kare olmalı, yoksa birbirlerine şah çekmiş olurlardı.',
        },
      },
      roque: {
        title: 'Rok',
        summary: 'Bir hamlede iki taş: bütün oyunda böyle tek hamle.',
        e1: {
          say: 'Rok şahı güvene alır. İki taşın aynı anda oynadığı tek hamledir: şah ve bir kale.',
        },
        e2: {
          say: 'Kısa rok: şah kaleye doğru iki adım atar, kale de onun üstünden atlayıp hemen yanına konar. Bak.',
        },
        e3: {
          say: 'Kısa rok yap. Şahı al ve g1’e götür: kale kendiliğinden gelir.',
          instruction: 'Kısa rok yap',
          hint: 'e1’deki şahı al ve g1’e koy.',
        },
        e4: {
          say: 'Kusursuz. Şahın artık el değmemiş üç piyonun arkasında, kalen de köşesinden çıktı. Bir hamlede iki sorun çözüldü.',
        },
        e5: {
          say: 'Rok için dört koşul var. Şah hiç oynamamış olmalı. O kale hiç oynamamış olmalı. Aralarındaki kareler boş olmalı. Ve şah tehdit altında olmamalı, saldırılan bir kareden geçmemeli, saldırılan bir kareye varmamalı.',
        },
        e6: {
          say: 'Bir de uzun rok var: şah c1’e gider, a1’deki kale d1’e gelir. Şah biraz daha az korunur ama kale daha erken oyuna girer.',
        },
      },
      'regles-speciales': {
        title: 'Geçerken alma ve terfi',
        summary: 'Kimsenin kendi başına bulamadığı iki kural.',
        e1: {
          say: 'Geçerken alma. Siyah piyon az önce bir seferde iki kare ilerledi ve senin piyonunun yanından geçti. Kural der ki onu yalnızca bir kare ilerlemiş gibi alabilirsin.',
        },
        e2: {
          say: 'Yani e5’teki piyonun d6’da alır ve siyah piyon d5’ten kaybolur. Dene.',
          instruction: 'Geçerken al: piyonu d6’ya oyna',
          hint: 'e5’teki piyonunu d6’ya, siyah piyonun hemen arkasına koy.',
        },
        e3: {
          say: 'Dikkat: bu alış yalnızca **hemen** yapılabilir. Başka bir şey oynarsan fırsat sonsuza dek kaçar.',
        },
        e4: {
          say: 'Şimdi terfi. Son yataya ulaşan piyon başka bir taşa dönüşür. Seçim senin: vezir, kale, fil ya da at.',
        },
        e5: {
          say: 'Piyonu d8’e ilerlet ve bir vezir al; yüzde doksan dokuzdan fazlasında seçilen budur.',
          instruction: 'Piyonu vezire terfi ettir',
          hint: 'Piyonu bir kare ilerlet, sonra menüden veziri seç.',
        },
        e6: {
          say: 'Bir değerindeki piyon, dokuz değerinde bir taş olur. Oyun sonunda her piyon bu yüzden çok önemlidir: geleceğin veziridir.',
        },
      },
      'echec-mat-pat': {
        title: 'Şah, mat ve pat',
        summary: 'Nasıl kazanılır ve kazanç nasıl kıl payı kaçar.',
        e1: {
          say: 'Rakip şahın dikeyinde bir kale: bu bir şah çekmedir. Siyah şah saldırı altında, karşılık vermek zorunda.',
        },
        e2: {
          say: 'İki kaleyle matı zorlayabilirsin. Merdiven tekniği şöyle: h7’deki kale yedinci yatayı zaten kesiyor, geriye son yatayda şah çekmek kalıyor.',
        },
        e3: {
          say: 'Kaleyi a8’e oyna: son yatayda şah çeker, öbür kale de şahın aşağı inmesini engeller.',
          instruction: 'Kaleyi a8’e oyna',
          hint: 'a1’deki kale dikeyinin en üstüne gider.',
        },
        e4: {
          say: 'Şah mat. Siyah şah saldırı altında, yedinci yataya kaçamıyor çünkü orayı öbür kale kontrol ediyor, alacak ya da araya koyacak bir şeyi de yok. Oyun bitti.',
        },
        e5: {
          say: 'Şimdi her yeni başlayanı çıldırtan tuzak: pat. Burada sıra siyahta. Şahı tehdit altında **değil**. Ama çevresindeki her kare kontrol ediliyor ve başka taşı yok.',
        },
        e6: {
          say: 'Geçerli hamle yok, şah da yok: bu pattır ve oyun berabere biter. Beyazın koca bir vezir fazlası vardı ve hiçbir şey kazanamadı. İyi hatırla: rakibinde neredeyse hiçbir şey kalmadığında ona her zaman bir kare bırak.',
        },
      },
      valeurs: {
        title: 'Her taş ne kadar eder',
        summary: 'Her değişimde kârlı çıkıp çıkmadığını söyleyen basit bir ölçek.',
        e1: {
          say: 'Evrensel ölçek. Piyon bir değerindedir. At ve fil üç değerindedir. Kale beş değerindedir. Vezir dokuz değerindedir. Şahın değeri yoktur: hepsinin üstündedir ve asla değiştirilmez.',
        },
        e2: {
          say: 'Ne işe yarar? Bir değişimin iyi olup olmadığına bir saniyede karar vermeye. Bir kale için bir at vermek üçe karşı beştir: çok iyi. Buna kalite kazanmak denir.',
        },
        e3: {
          say: 'Ama bu sayılar yalnızca bir başlangıç noktası. Merkezde iyi duran bir at, köşede sıkışmış bir kaleden değerlidir. Mat edebiliyorsan malzemenin hiç önemi kalmaz.',
        },
        e4: {
          say: 'Bir örnek: beyaz az önce tek bir piyon için bir fil verdi, yani üç puan. İlk bakışta saçma. Ama siyah şah sığınağından dışarı sürükleniyor ve ardından gelen saldırı üç puandan çok daha değerli.',
        },
        e5: {
          say: 'Oyunun bütün güzelliği burada: malzeme bir pusuladır, yasa değil. Ona ne zaman uyacağını, ne zaman uymayacağını öğreneceksin.',
        },
      },
    },
    mats: {
      title: 'Mat etmeyi bilmek',
      description:
        'Oyunu bitiremiyorsan vezir kazanmanın bir faydası yok. Son yatay matından iki file, bir oyunu bitiren beş teknik.',
      'mat-couloir': {
        title: 'Son yatay matı',
        summary: 'Matların en sık görüleni. Ve tuzağına en kolay düşüleni.',
        e1: {
          say: 'Siyah şaha bak. Rok yapmış, güzelce saklanmış… ama kendi piyonları bütün çıkışları kapatıyor. Son yatayında kapalı kalmış.',
        },
        e2: {
          say: 'O yataya gelen bir kale hemen mat eder. Haydi.',
          instruction: 'Bir hamlede matı bul',
          hint: 'Kale dikeyinin en üstüne gider.',
        },
        e3: {
          say: 'Şah mat. Şah yukarı çıkamıyor, zaten en üstte; aşağı da inemiyor, kareleri kendi piyonları tutuyor. Buna son yatay matı denir.',
        },
        e4: {
          say: 'Çaresi bir hamle: bir piyonu sürüp kaçış karesi açmak. Burada siyah h6 oynamış ve şahı artık h7’ye kaçabilir.',
        },
        e5: {
          say: 'Kalelerin son yataydan ayrılır ayrılmaz bunu alışkanlık yap: şahına biraz hava ver. Zaten kazandığın oyunları kurtarır.',
        },
      },
      'mat-escalier': {
        title: 'Merdiven matı',
        summary: 'İki kale, hesap yok: teknik mata kadar tekrarlanır.',
        e1: {
          say: 'Yalnız bir şahı mat etmek için iki kale yeter, kendi şahının yardımına bile gerek yok. İlke şu: bir kale şahı geri iter, öbürü geri gelmesini engeller.',
        },
        e2: {
          say: 'a2’deki kaleyle yedinci yatayda şah çekerek başla. Siyah şah yukarı çıkmak zorunda kalacak.',
          instruction: 'Kaleyi a7’ye oyna',
          hint: 'a2’deki kale a7’ye çıkar.',
        },
        e3: {
          say: 'Siyah şahın sekizinci yataya çıkmaktan başka seçeneği yok. a7’deki kale artık aşağı inmesine izin vermiyor.',
        },
        e4: {
          say: 'Şimdi öbür kale sekizinci yatayda şah çekmeye geliyor. Bu mat.',
          instruction: 'Kaleyi b8’e oyna',
          hint: 'b1’deki kale en üste kadar gider.',
        },
        e5: {
          say: 'Merdiven işte bu: kaleler sırayla birer basamak çıkar, şah geri çekilir ve sonunda köşeye sıkışır. Hesap yok, yalnızca yöntem. Şah kalelerden birine yaklaşınca onu yatayının öbür ucuna gönderirsin.',
        },
      },
      'mat-tour-roi': {
        title: 'Şah ve kaleyle mat',
        summary: 'En sık görülen oyun sonu. Kale tek başına asla mat etmez: her şey şaha bağlı.',
        e1: {
          say: 'Yalnız şaha karşı şah ve kale. Kale kendi başına asla mat etmez: istediğin kadar dene, hep bir kare eksik kalır. İşi yapan senin şahındır, kale yalnızca son darbeyi vurur.',
        },
        e2: {
          say: 'Yöntemin üç aşaması var. Kale, siyah şah geri inmesin diye bir yatayı keser. Şahın yukarı, onun yanına yürür. İki şah karşı karşıya gelince kale mat eder.',
        },
        e3: {
          say: 'Tanıman gereken konum bu ve aklında tutman gereken tek konum da bu. İki şah karşı karşıya, aralarında bir kare var. Şahın tek başına önündeki üç kareyi yasaklıyor: d7, e7 ve f7. Siyah şaha kendi yatayında yalnızca d8 ve f8 kalıyor.',
        },
        e4: {
          say: 'Kale ise bir hamlede koca bir yatayı alır. Haydi.',
          instruction: 'Bir hamlede matı bul',
          hint: 'Kale dikeyinin en üstüne gider, siyah şahtan olabildiğince uzağa.',
        },
        e5: {
          say: 'Şah mat. Kale d8, e8 ve f8’i tutuyor; şahın d7, e7 ve f7’yi tutuyor. İkisi birlikte altı kare ve bir tane fazlasına bile gerek yok.',
        },
        e6: {
          say: 'İlk hata ve açık ara en yaygını: çok erken şah çekmek. Burada şahlar karşı karşıya değil, kaymış durumda. h8’e giden kale şah çeker, evet, ama siyah şah c7’ye kaçar ve her şeye baştan başlamak gerekir.',
        },
        e7: {
          say: 'Yani o şahı çekme. Önce şahını yerine getir, sonra mat et. Bu oyun sonunda mat olmayan bir şah çekme hiçbir işe yaramaz: yalnızca rakip şaha özgürlüğünü geri verir.',
        },
        e8: {
          say: 'İkinci hata bütün oyuna mal olur: kaleyi şahın hemen yanına koymak. Bak. Siyah şah tehdit altında değil ve hamlesi yok. Bu pat. Koca bir kale fazlayken beraberlik.',
        },
        e9: {
          say: 'Kural buradan geliyor: kale tahtanın öbür ucundan mat eder, asla şahın dibinden değil. Uzaktayken dokunulmazdır ve bütün yatayı tutar. Yakındayken ya alınır ya da oyun berabere biter.',
        },
      },
      'mat-dame-roi': {
        title: 'Vezirle mat',
        summary: 'Terfiden sonra en sık görülen oyun sonu. Tam olarak öğrenmen gerekir.',
        e1: {
          say: 'Yalnız şaha karşı şah ve vezir. Yöntem: vezirle rakip şahın çevresindeki kafesi daraltırsın, sonra son darbe için kendi şahını yaklaştırırsın.',
        },
        e2: {
          say: 'Kareyi bulmak için bir ipucu; adı yanıltıcı: **at sıçrayışı**. Burada at yok; kastedilen **hamlenin biçimi**, yani L. İşaretli sekiz kare siyah şahtan bir at sıçrayışı uzakta. Bunlardan birindeki vezir ona neredeyse hiçbir şey bırakmaz ama onu asla tamamen kapatmaz: pattan böyle kaçınılır.',
        },
        e3: {
          say: 'O sekiz kareden d1’deki vezirin yalnızca dördüne ulaşıyor: d3, f3, g4 ve d7. **d3** karesini seç, tam önünde iki kare ileride.',
          instruction: 'Veziri d3’e oyna',
          hint: 'Vezir dikeyinde iki kare yukarı çıkar: d1’den d3’e.',
        },
        e4: {
          say: 'Sonuca bak: siyah şahın sekiz karesi vardı, şimdi yalnızca üç karesi var: e6, f6 ve f4. Tehdit altında değil ama pat da değil. Her oynadığında aynı şeyi yinelersin ve kafes kendiliğinden kapanır.',
        },
        e5: {
          say: 'Tuzağa dikkat: burada f2’deki vezir siyah şahın dibinde ama sıra siyahta ve hiç hamlesi yok. Pat. Beraberlik. Koca bir vezir fazla ve galibiyet yok.',
        },
        e6: {
          say: 'Altın kural: kendi şahın korumuyorsa vezirini asla rakip şahın yanına koyma. Önce şahını yaklaştır, sonra mat et.',
        },
      },
      'mat-deux-fous': {
        title: 'İki fille mat',
        summary: 'Yan yana iki fil hiçbir şahın geçemediği bir duvar örer. Yeter ki onu gör.',
        e1: {
          say: 'İki fil yalnız bir şahı mat eder ve bunu her zaman başaran tek hafif taş çiftidir. İlke şu: her biri tek renk kareleri görür ama birlikte her şeyi görürler.',
        },
        e2: {
          say: 'Mat yalnızca bir köşede ya da kenarın dibinde olur. Burada siyah şah zaten h8’de ve g6’daki şahın ona g7 ile h7’yi yasaklıyor. Bir karesi kalıyor: g8.',
        },
        e3: {
          say: 'O kareyi de c4’teki filin çaprazının öbür ucundan zaten gözlüyor. Yani siyah şah tehdit altında değil ama kapalı. Tek eksik şah çekmek.',
        },
        e4: {
          say: 'İkinci filinin, koyu karelerdekinin, h8’e değmek için uzun çapraza geçmesi yeter.',
          instruction: 'Fili c3’e oyna',
          hint: 'd2’deki fil çaprazda bir kare gider, c3’e.',
        },
        e5: {
          say: 'Şah mat. İşte duvar: bir fil bir çaprazda şah çekiyor, öbürü komşu çaprazdaki kaçış karesini tutuyor, şahın da kalan iki kareyi tutuyor. Üç taş da vazgeçilmez.',
        },
        e6: {
          say: 'Teknik tek cümlede: iki filini yan yana getir, şahın geçemediği bir engel oluştururlar, sonra şahın arkada, engeli kenara doğru ilerlet. Filleri asla ayırma: bütün sır bu.',
        },
      },
      'mat-etouffe': {
        title: 'Boğma mat',
        summary: 'Kendi taşlarının kapattığı bir şahı at mat eder. Oyunun en güzel matı.',
        e1: {
          say: 'Siyah şaha bak. Rok yapmış, güvende ve kapalı: g8’deki kendi kalesi, g7 ve h7’deki kendi piyonları yüzünden. Tek bir boş karesi yok.',
        },
        e2: {
          say: 'Böyle bir şaha karşı önemli olan tek taş attır. Kale ya da vezir alınabilir veya araya taş konarak durdurulabilir. At durdurulamaz: atlar ve onun şahının önüne hiçbir şey konamaz.',
        },
        e3: {
          say: 'At f7’ye atlıyor. Oradan h8’e değiyor ve hiçbir şey onu alamıyor ya da araya giremiyor.',
          instruction: 'Atı f7’ye oyna',
          hint: 'g5’teki at L çizerek f7’ye gider.',
        },
        e4: {
          say: 'Yalnızca bir atla şah mat. Buna boğma mat denir: şah kendi savunucuları arasında boğulur.',
        },
        e5: {
          say: 'Şimdi ünlü sürümü; burada bir şey eksik. Piyonlar şahı hâlâ kapatıyor ama kale f8’de: g8 karesi boş. f7’deki at yalnızca şah çekmiş olur.',
        },
        e6: {
          say: 'Yani g8’i kapatmak gerek ve oraya gidebilecek tek taş senin vezirin. Onu orada feda edeceğiz.',
        },
        e7: {
          say: 'Vezir g8’e gider ve kendini aldırır. Boşa gitmiyor: h6’daki atın g8’i gözlüyor, bu yüzden şah onu alamaz. Yalnızca kale alabilir.',
          instruction: 'Veziri g8’e oyna',
          hint: 'b3’teki vezir çapraz boyunca g8’e gider.',
        },
        e8: {
          say: 'Kale almak zorundaydı; geçerli tek hamlesi buydu. Alırken de tam olarak şahının kaçabileceği kareye kondu.',
        },
        e9: {
          say: 'Kafesi siyah kendi eliyle kapattı. Bitir.',
          instruction: 'Matı bul',
          hint: 'h6’daki at f7’ye atlar.',
        },
        e10: {
          say: 'Bir mat için bir vezir. Buna Philidor’un mirası denir ve oyunun kayda geçmiş en eski kombinezonudur. Aklında kalması gereken refleks: rakip şah rok yapmışsa ve kaçış karesi yoksa bir at ara.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Açılış matları',
      description:
        'İlk on hamlede inen matlar. Her biri varyantlarıyla: mat eden devam, onu çürüten cevaplar ve boşuna denediğinde ödediğin bedel.',
      'mat-imbecile': {
        title: 'Aptal matı',
        summary: 'İki hamle. Var olan en hızlı mat, ve kaçınmayı bilmen gereken mat.',
        opening: 'Barnes Açılışı',
        risk: 'Hiçbir şey',
        theme: 'e1-h4 çaprazı',
        caution:
          'Kimse bunu sana hediye etmez: arka arkaya iki saçma hamle gerekir. Bu ders onu denemek için değil, asla yememek için.',
        e1: {
          say: 'Oyunun en hızlı matı iki hamle sürer. Büyük olasılıkla hiç yapmayacaksın, çünkü rakibin yardım etmesi gerekir; ama sana tahtanın en tehlikeli çaprazını öğretir.',
        },
        e2: {
          say: 'Beyaz f piyonunu sürdü. Az önce neyi açtığına bak: h4’ten başlayıp g3 ve f2 üzerinden doğruca kendi şahına giden bir çapraz.',
        },
        e3: {
          say: 'Siyahlar sende. e5 ile cevap ver, gayet normal bir hamle: merkezi alır ve vezirini tam o çapraz üzerinde serbest bırakır.',
          instruction: 'Piyonu e5’e oyna',
          hint: 'e7’deki piyon iki kare ilerler.',
        },
        e4: {
          say: 'Ve beyaz g piyonunu sürer. İkinci ölümcül hamle bu: g3’ü artık kimse korumuyor, f2 boş ve çapraz h4’ten beyaz şaha kadar ardına kadar açık.',
        },
        e5: {
          say: 'Sıra sende. Vezirinin yalnızca çaprazdan inmesi yeter.',
          instruction: 'Matı bul',
          hint: 'd8’deki vezir çaprazdan iner: e7, f6, g5, h4.',
        },
        e6: {
          say: 'İki hamlede şah mat. Beyaz şah saldırı altında ve hiçbir şey yapamaz: çevresindeki tek boş kare f2 ve onu vezirin tutuyor. g3’te ya da f2’de araya bir şey giremez ve vezirine hiçbir şey ulaşamaz.',
        },
        e7: {
          say: 'Varyantlar hiçbir şeyi değiştirmez. f3 sonra g4, f4 sonra g4 ya da g4 sonra f3: mat aynıdır. Önemli olan hamlelerin sırası değil sonuç: f ve g piyonları gitmiş, şahın çaprazında kimse kalmamış.',
        },
        e8: {
          say: 'Şimdi tahtayı çevir, çünkü ders asıl orada işe yarar. Beyazlar sende ve siyah az önce f6, ardından g5 oynadı. Tam olarak aynı hatayı, bir hamle geç yaptı.',
        },
        e9: {
          say: 'Cezasını ver.',
          instruction: 'Matı bul',
          hint: 'd1’deki vezir çaprazdan h5’e iner.',
        },
        e10: {
          say: 'Asıl ders bu ve tek cümleye sığar: rok atmadan önce f ve g piyonlarını asla birlikte sürme. Şahını onlar korur; ya ikisi birden korur ya da hiçbiri.',
        },
      },
      'mat-berger': {
        title: 'Çoban matı',
        summary: 'Dört hamle ve oyun biter. Onu bilmek en çok, asla içine düşmemek için işe yarar.',
        opening: 'Parham Saldırısı',
        risk: 'Vezirin çok erken çıkar',
        theme: 'f7’de mat',
        caution:
          'Veziri ikinci hamlede çıkarmak ilke hatasıdır. Savunmayı bilen birine karşı onu geri çekerken tempo kaybeder ve daha kötü bir konum oynarsın.',
        e1: {
          say: 'Oyunun en başında bir kare öbürlerinin hepsinden zayıftır: f7. Onu kimin koruduğuna bak. Şahın kendisi dışında hiç kimse.',
        },
        e2: {
          say: 'Fil c4’e çıkar. Oradan çapraz boyunca, tahtanın bir ucundan f7’ye bakar.',
          instruction: 'Fili c4’e oyna',
          hint: 'f1’deki fil çapraz boyunca çıkar: e2, d3, c4.',
        },
        e3: {
          say: 'Siyah bir at geliştirdi ama o at f7’yi korumuyor. Şimdi vezirini h5’e getir: o da f7’yi hedef alır. Tek savunana karşı iki saldıran.',
          instruction: 'Veziri h5’e oyna',
          hint: 'd1’deki vezir çaprazdan h5’e iner.',
        },
        e4: {
          say: 'Siyah ikinci atını çıkarır. Hamle doğal görünür, bir taş geliştirir ve vezirine saldırır; ve bir sonraki hamlede oyunu kaybettirir.',
        },
        e5: {
          say: 'Sıra sende. Vezir f7’de alır ve onu fil korur.',
          instruction: 'Matı bul',
          hint: 'h5’teki vezir f7’deki piyonu yemeye iner.',
        },
        e6: {
          say: 'Şah mat. Şah veziri alamaz, onu c4’teki fil koruyor. Kaçamaz da: vezir ona e7 ve d7’yi yasaklar, d8 ve f8’de ise kendi taşları durur.',
        },
        e7: {
          say: 'İlk varyant ve asıl savunma. Siyah at yerine g6 piyonunu sürer. Tek hamlede hem veziri kovar hem çaprazını kapatır. Artık mat yok.',
        },
        e8: {
          say: 'İkinci savunma, aynı derecede iyi: siyah vezir e7’ye. f7’yi ikinci kez korur ve iki savunana karşı iki saldıran hiçbir şey elde edemez.',
        },
        e9: {
          say: 'Üçüncü varyant, ve bu cezalandırır. Siyah atını hemen f6’ya çıkardıysa sakın veziri h5’e oynama: o at h5’i tutar ve veziri öylece alır.',
        },
        e10: {
          say: 'Savunma geldiğinde seni bekleyen de bu. Vezirin f3’e çekilmek zorunda kaldı, iki hamle kaybetti, siyah iki atını geliştirip g6 oynadı. Üç tempo geridesin ve vezirin kendi atının yolunu kapatıyor.',
        },
        e11: {
          say: 'O yüzden iki tarafı da aklında tut. Bir vezir f7 kareni hedef alıyorsa g6 ile cevap ver ya da vezirini e7’ye koyup savun. Bu mata da güvenme: rakibin onu biliyorsa yaptığın tek şey vezirini çok erken çıkarmaktır ve oyunu onunla kaçarak geçirirsin.',
        },
      },
      'mat-shilling': {
        title: 'Şilin tuzağı',
        summary: 'Siyah bir piyon sunar. Onu alan, kendi taşları yüzünden yedi hamlede mat olur.',
        opening: 'İtalyan Açılışı',
        risk: 'Bir piyon',
        theme: 'Boğma mat',
        caution:
          'Ad4 hamlesi nesnel olarak şüphelidir. Beyaz e5’te almak yerine Axd4 oynarsa boşuna bir piyon geridesin.',
        e1: {
          say: 'İtalyan Açılışı, hepsinin en çok oynananı. Siyahlar sende. Bu tuzak Londra’nın satranç kahvelerinde bir şiline satılırdı: o parayı oyuna yatırırdın ve kazanırdın.',
        },
        e2: {
          say: 'Atını d4’e oyna. Hiçliğin ortasında kaybolmuş gibi durur ve bütün yem de budur: f3’teki ata saldırır ve e5’teki piyonunu korumasız bırakır.',
          instruction: 'Atı d4’e oyna',
          hint: 'c6’daki at L çizerek d4’e gider.',
        },
        e3: {
          say: 'Ve beyaz piyonu alır. Doğal hamle budur: piyon bedava, atı da zaten saldırı altındaydı. Kaybeden hamle de budur.',
        },
        e4: {
          say: 'Vezirin g5’e çıkar. Aynı anda e5’teki ata ve g2’deki piyona saldırır ve beyaz ikisini birden koruyamaz.',
          instruction: 'Veziri g5’e oyna',
          hint: 'd8’deki vezir çaprazdan iner: e7, f6, g5.',
        },
        e5: {
          say: 'Beyaz karmaşa arar: atı f7’de alır ve tek hamlede vezirine ve kalene saldırır. İkisini de kurtarma.',
        },
        e6: {
          say: 'g2’deki piyonu vezirinle al. Artık h1’deki kaleyi tehdit ediyor ve beyaz cepheye yerleşti.',
          instruction: 'g2’deki piyonu al',
          hint: 'g5’teki vezir dikeyi boyunca g2’ye kadar iner.',
        },
        e7: {
          say: 'Beyaz kalesini, şahının koruduğu f1’e koyar. Az önce kapattığı kareye iyi bak: f1. O kare şahına lazımdı.',
        },
        e8: {
          say: 'e4’teki piyonu şah çekerek al. Vezirin beyaz şahın dikeyine iner.',
          instruction: 'e4’teki piyonu al',
          hint: 'g2’deki vezir çapraz boyunca alır: f3, e4.',
        },
        e9: {
          say: 'Beyaz filini e2’de araya koyar. Ve o fil açmazdadır: vezirinle şahının arasında durur ve oyun boyunca bir daha oynayamaz.',
        },
        e10: {
          say: 'Herkesin hata sandığı d4’teki atın f3’e atlar.',
          instruction: 'Atı f3’e oyna',
          hint: 'd4’teki at L çizerek f3’e gider.',
        },
        e11: {
          say: 'Şah mat. Beyaz şahın çevresindeki kareleri say: d1 veziri, d2 piyonu, e2 fili, f1 kalesi, f2 piyonu. Hepsi kendi taşlarıyla dolu. Ve kimse atını alamaz: e2’deki fil açmazda, f1’deki kale kendi piyonunun arkasında kapalı.',
        },
        e12: {
          say: 'Bu, boğma matın öbür taraftan görünen aynı resmi: kendi savunanlarının öldürdüğü bir şah, bir atla. Artık onu iki yönden de tanırsın.',
        },
        e13: {
          say: 'Bir de tuzağı reddeden, öbür taraftan bilmen gereken varyant var: piyon yerine atı almak. Beyaz d4’te değişir, g5’te vezir yok, mat yok ve daha iyi duran beyazdır.',
        },
        e14: {
          say: 'Yanına alacağın iki kural. Açılışta sana piyon sunulduğunda almadan önce nedenini sor. Ve zaten tuzağa düştüysen rakip veziri kovalamak yerine hemen malzeme geri ver: f7’de şah çeken fil.',
        },
      },
      'mat-legal': {
        title: 'Légal matı',
        summary: 'Açmazdaki taş oynayabilir. Bunu unutan yedi hamlede kaybeder.',
        opening: 'Philidor Savunması',
        risk: 'Vezirin',
        theme: 'Boğma mat',
        caution:
          'Vezirini gerçekten veriyorsun. Siyah kabul etmeyip filini çekerse boşuna feda etmiş olursun: Axe5 oynamadan önce mat edecek bütün taşların yerinde olduğunu kontrol et.',
        e1: {
          say: 'g4’teki siyah fil f3’teki atını hedef alıyor ve o atın arkasında d1’de vezirin duruyor. Yani at açmazda: oynarsa vezirini kaybedersin.',
        },
        e2: {
          say: 'Yalnız bu açmaz mutlak değil. Arkadaki şahın değil vezirin: atın gitmeye hakkı var. Tek soru bunun dokuz puana değip değmediği.',
        },
        e3: {
          say: 'Açmazdaki at e5’teki piyonu alır. Aynı anda c6’daki ata saldırır ve filinin f7’ye giden çaprazını açar.',
          instruction: 'e5’teki piyonu atla al',
          hint: 'f3’teki at e5’teki piyonun üstüne atlar.',
        },
        e4: {
          say: 'Siyah veziri aldı. Dokuz puan önde ve oyun iki hamlede kayıp. Bütün tuzak bu: açgözlü hamle kaybeden hamledir.',
        },
        e5: {
          say: 'Fil kendini f7’de verir. Şah onu alamaz, e5’teki atın o kareyi korur.',
          instruction: 'f7’deki piyonu fille al',
          hint: 'c4’teki fil f7’deki piyonu yer.',
        },
        e6: {
          say: 'Siyah şahın tek bir geçerli hamlesi vardı. e7’ye, kendi taşlarının ortasına çıkar ve orada kapana kısılır.',
        },
        e7: {
          say: 'Üçüncü saldıranın geliyor. c3’teki at d5’e iner ve onu kimse kovamaz.',
          instruction: 'Atı d5’e oyna',
          hint: 'c3’teki at L çizerek d5’e gider.',
        },
        e8: {
          say: 'Bir vezire karşı bir fil ve iki atla şah mat. Siyah şahı kendi taşları boğuyor: veziri d8’i, fili f8’i tutuyor, geri kalan her şeyi de senin üç taşın.',
        },
        e9: {
          say: 'Ve her şeyi kurtaran tek varyant: veziri almak yerine atı geri almak. Siyah taşı geri verir, şahını korur ve oyun aşağı yukarı eşit sürer. Hediyeyi reddetmek yeterdi.',
        },
        e10: {
          say: 'Aklında kalacak iki şey. Bir rakip taş şahtan başka bir şeye karşı açmazdaysa oynayabilir: giderken neyi tehdit ettiğine hep bak. Ve açılışta sana vezir sunulduğunda almadan önce şahına bakan taşları say.',
        },
      },
    },
    pieges: {
      title: 'Tuzak kurmak ve atlatmak',
      description:
        'On dört açılış tuzağı, iki taraftan da öğrenilir: önce kazanana kadar kurarsın, sonra geldiğini görür ve atlatırsın. Her biri gerçekten oynanan bir açılışta yaşar ve her tanıtım, yemi yutmazlarsa bunun neye mal olduğunu söyler.',
      'piege-fegatello': {
        title: 'Fegatello',
        summary:
          'f7’ye iki taş, verilen bir at ve yedinci hamlede açıkta kalan siyah şah. Sonra da hepsini çürüten tek hamle.',
        opening: 'İtalyan Açılışı, İki At Savunması',
        risk: 'Bir at',
        theme: 'Dışarı çekilen şah',
        caution:
          'Bir taşı malzeme için değil, saldırı için verirsin. Siyah Aa5 savunmasını biliyorsa karşılığı olmadan bir taş geridesin.',
        e1: {
          say: 'Fegatello, İtalyancada “kızarmış ciğer”. Beyaz, siyah şahı dışarı çekmek için f7’de bir at verir. Önce tuzağı biz kuruyoruz.',
        },
        e2: {
          say: 'Şah piyonu, her zamanki gibi.',
          instruction: 'e4 oyna',
        },
        e3: {
          say: 'At f3’e, e5’e saldırır.',
          instruction: 'Atı f3’e oyna',
        },
        e4: {
          say: 'Ve fil c4’e. Çaprazına iyi bak: f7’de biter.',
          instruction: 'Fili c4’e oyna',
        },
        e5: {
          say: 'Siyah atını geliştirir ve f7’yi umursamaz. Oynanabilir ama arkasından ne geleceğini bilmek gerekir.',
        },
        e6: {
          say: 'At g5’e. Artık f7’ye iki taş saldırıyor ve f7’yi yalnızca şah koruyor.',
          instruction: 'Atı g5’e oyna',
        },
        e7: {
          say: 'Siyah merkezde karşı saldırıya geçer. Piyonu al.',
          instruction: 'd5’te e piyonuyla al',
        },
        e8: {
          say: 'İşte hata. d5’te atla geri almak f7’yi yeterli savunmadan yoksun bırakır. Bütün tuzak o tek hamleye dayanır.',
        },
        e9: {
          say: 'At f7’yi alır. Bir taş veriyorsun ve nedenini biliyorsun.',
          instruction: 'f7’de atla al',
        },
        e10: {
          say: 'Vezir f3’e. Şah, ve aynı anda d5’teki açmazda olan ata saldırır.',
          instruction: 'Veziri f3’e oyna',
        },
        e11: {
          say: 'Sekizinci hamlede siyah şah tahtanın ortasında, d5’teki at iki kez saldırı altında ve beyazın geliştireceği bütün taşları duruyor. Bu, bir taşa fazlasıyla değer.',
        },
        e12: {
          say: 'Şimdi taraf değiştiriyoruz. Siyahla oynuyorsun ve bütün bunlardan kaçınman gerek.',
        },
        e13: {
          say: 'Merkezde cevap ver.',
          instruction: 'e5 oyna',
        },
        e14: {
          say: 'Piyonunu koru.',
          instruction: 'Atı c6’ya oyna',
        },
        e15: {
          say: 'Şah kanadı atını geliştir.',
          instruction: 'Atı f6’ya oyna',
        },
        e16: {
          say: 'At g5’e geliyor. Tek cevap merkezde vurmak.',
          instruction: 'd5 oyna',
          hint: 'd7’deki piyon iki kare ilerler: geçerken c4’teki file saldırır.',
        },
        e17: {
          say: 'Ve işte bütün tuzağı çürüten hamle: at a5’e. d5’te geri almak yerine c4’teki file saldırır.',
          instruction: 'Atı c6’dan a5’e oyna',
          hint: 'Piyonu geri alma: beyazın beklediği tam da bu. Filin peşine düş.',
        },
        e18: {
          say: 'Fil kaçmak zorunda, f7’ye artık tek taş saldırıyor ve siyah en kötü ihtimalle d5’teki piyonu geri verir. Tek hamle, ve Fegatello diye bir şey kalmaz.',
        },
      },
      'piege-elephant': {
        title: 'Fil tuzağı',
        summary:
          'Kendiliğinden düşer gibi görünen bir piyon ve bir taş kazanmak için verilen bir vezir. Vezir Gambiti’nin en kazançlı tuzağı.',
        opening: 'Reddedilmiş Vezir Gambiti',
        risk: 'Hiçbir şey',
        theme: 'Aşırı yüklü savunan',
        caution:
          'Hiçbir şeyi kışkırtmazsın: beyazın oynaması için bir neden olmayan d5’teki alışı beklersin. Bu, kurduğun değil, yararlandığın bir tuzaktır.',
        e1: {
          say: 'Bu tuzak kurulmaktan çok yenir. Siyahla oynuyorsun ve beyazın, alamayacağı bir piyonu almasına izin vereceksin.',
        },
        e2: {
          say: 'Simetrik cevap ver.',
          instruction: 'd5 oyna',
        },
        e3: {
          say: 'Vezir Gambiti. d5’teki piyonunu e piyonuyla destekle.',
          instruction: 'e6 oyna',
        },
        e4: {
          say: 'Şah kanadı atını geliştir.',
          instruction: 'Atı f6’ya oyna',
        },
        e5: {
          say: 'Fil, f6’daki atını vezirine karşı açmaza alıyor. Beyaz işte bu açmaza inanacak.',
        },
        e6: {
          say: 'At b8’den d7’ye. f6’ya bir savunan ekler ve tuzağı kurar.',
          instruction: 'Atı b8’den d7’ye oyna',
          hint: 'b8’deki at d7’ye gider, başka hiçbir yere değil.',
        },
        e7: {
          say: 'e piyonunla geri al.',
          instruction: 'd5’te e6’daki piyonla al',
        },
        e8: {
          say: 'İşte. Beyaz d5’te alır, çünkü f6’daki atın açmazda. Ama aslında değil: arkasında duran, kazanmak üzere olduğundan daha az değerli.',
        },
        e9: {
          say: 'Atı f6’daki atınla al. Evet, veziri kaybediyorsun.',
          instruction: 'd5’te f6’daki atla al',
          hint: 'Açmazdaki at yine de oynar. Yap bunu.',
        },
        e10: {
          say: 'Şimdi de bütün tuzağın döndüğü hamle: fil b4’e, şah.',
          instruction: 'Fili f8’den b4’e oyna',
        },
        e11: {
          say: 'Beyaz vezirini araya koymak zorunda. Al onu.',
          instruction: 'd2’deki veziri al',
        },
        e12: {
          say: 'Ve d8 karene yerleşmiş fili geri alırsın.',
          instruction: 'd8’de şahla al',
        },
        e13: {
          say: 'Say: bir vezir ve bir fil verdin; bir vezir, bir at ve bir fil aldın. Bir taş önde ve oyun kazanıldı. Genel dersi aklında tut: vezire karşı açmaz oynamayı yasaklamaz, hesap yapmayı gerektirir.',
        },
      },
      'piege-kieninger': {
        title: 'Kieninger tuzağı',
        summary:
          'Sekizinci hamlede, açılışın ortasında bir boğma mat; çünkü kanatta alınan bir piyon, kimsenin bakmadığı bir dikeyi açar.',
        opening: 'Budapeşte Gambiti',
        risk: 'Bir piyon',
        theme: 'Boğma mat',
        caution:
          'Budapeşte ikinci hamlede bir piyon verir ve onu her zaman geri almaz. Doğru savunmaya karşı biraz daha kötü bir konum oynarsın.',
        e1: {
          say: 'Budapeşte Gambiti ve var olan en güzel açılış matı. Siyahla oynuyorsun.',
        },
        e2: {
          say: 'Önce at f6’ya.',
          instruction: 'Atı f6’ya oyna',
        },
        e3: {
          say: 'Şimdi de gambit: e5. Taşlarını etkinleştirmek için bir piyon sunuyorsun.',
          instruction: 'e5 oyna',
        },
        e4: {
          say: 'At g4’e. e5’teki piyonun peşine düşüyor.',
          instruction: 'Atı f6’dan g4’e oyna',
        },
        e5: {
          say: 'Beyaz piyonunu korur. İkinci bir saldıran getir.',
          instruction: 'Atı c6’ya oyna',
        },
        e6: {
          say: 'Fil b4’e, şah. Boş bir hamle değil: beyazı b1’deki atıyla kapatmaya zorlayacak.',
          instruction: 'Fili b4’e oyna',
        },
        e7: {
          say: 'Vezir e7’ye. e dikeyini tutar. O dikeyi aklında tut, bütün mat orada.',
          instruction: 'Veziri e7’ye oyna',
        },
        e8: {
          say: 'Beyaz a3 ile filine saldırır. Doğal bir hamle ve hatanın ta kendisi: şahı hâlâ merkezdeyken kanatla uğraşıyor.',
        },
        e9: {
          say: 'Fili boş ver. e5’teki piyonu g4’teki atla geri al.',
          instruction: 'e5’te g4’teki atla al',
          hint: 'Alan at g4’teki, c6’daki değil.',
        },
        e10: {
          say: 'Beyaz fili alır. Şimdi: at d3’e. Şah mat.',
          instruction: 'Atı e5’ten d3’e oyna',
          hint: 'e5’teki at d3’e atlar. Şüphe etmeden önce e dikeyine bak.',
        },
        e11: {
          say: 'Boğma mat. Şahın karesi yok: veziri, fili ve atı onu çevreliyor. e2’deki piyon da atı alamaz, çünkü e2’den ayrılırsa dikeyi e7’deki vezirine açar.',
        },
      },
      'piege-lasker': {
        title: 'Lasker tuzağı',
        summary:
          'Vezire terfinin kaybettiği, ata terfinin kazandığı tek açılış tuzağı. Yedinci hamlede bir düşük terfi.',
        opening: 'Reddedilmiş Vezir Gambiti, Albin Karşı Gambiti',
        risk: 'Bir piyon',
        theme: 'Düşük terfi',
        caution:
          'Albin bir gambittir: hiçbir garanti olmadan bir piyon verirsin. Tuzak yalnızca beyaz beşinci hamlede doğal Fd2’yi oynarsa işler.',
        e1: {
          say: 'Albin Karşı Gambiti. Siyahla oynuyorsun ve sonunda bir piyonu vezire değil, ata terfi ettireceksin.',
        },
        e2: {
          say: 'd5 ile cevap ver.',
          instruction: 'd5 oyna',
        },
        e3: {
          say: 'Ve Albin: e5.',
          instruction: 'e5 oyna',
        },
        e4: {
          say: 'd piyonunu d4’e sür. Oradan sökmek çok zor olacak.',
          instruction: 'd4 oyna',
        },
        e5: {
          say: 'Beyaz, d4’teki piyondan kurtulmak için e3 oynar. Tuzağın hatası bu: hamle kendi şahına doğru bir çapraz açar.',
        },
        e6: {
          say: 'Fil b4’e, şah.',
          instruction: 'Fili b4’e oyna',
        },
        e7: {
          say: 'd4’teki piyonunla e3’te al.',
          instruction: 'e3’te al',
        },
        e8: {
          say: 'Beyaz filini alır ve iyi durduğunu sanır. Bu arada e3’teki piyonun terfiye iki kare uzakta ve f2’yi yalnızca şah tutuyor.',
        },
        e9: {
          say: 'f2’de al, şah.',
          instruction: 'f2’de e3’teki piyonla al',
        },
        e10: {
          say: 'Şimdi de bu dersin konusu olan hamle: g1’deki atı al ve **ata** terfi et. Şah çekerek.',
          instruction: 'g1’de al ve ata terfi et',
          hint: 'g1 karesinde beyaz at duruyor. Terfi seçiminde veziri değil, atı seç.',
        },
        e11: {
          say: 'Kale geri alır. Fil g4’e, şah, ve beyaz vezir kaybedildi.',
          instruction: 'Fili g4’e oyna',
        },
        e12: {
          say: 'Şah çaprazda şah altında ve ne yaparsa yapsın fil d1’deki veziri alır. Vezire terfi de şah çekerdi ama beyaz onu alırdı ve geriye hiçbir şey kalmazdı. Bilmen gereken tek açılış düşük terfisi budur.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Nuh’un Gemisi',
        summary:
          'Üç siyah piyon ilerler ve beyaz filin tek bir karesi kalmaz. İspanyol Açılışı’nın en eski tuzağı.',
        opening: 'İspanyol Açılışı',
        risk: 'Hiçbir şey',
        theme: 'Kapana kısılmış taş',
        caution:
          'Bunun için beyaz filin b3’e çekilmesi ve a ile b piyonlarının karşı oyun olmadan ilerlemesi gerekir. Bu herkese karşı olmaz.',
        e1: {
          say: 'İspanyol Açılışı. Siyahla oynuyorsun ve beyaz fili piyonlarla hapsedeceksin. Adı Nuh’un Gemisi, çünkü tuzak tufan kadar eski.',
        },
        e2: {
          say: 'e5 ile cevap ver.',
          instruction: 'e5 oyna',
        },
        e3: {
          say: 'Piyonunu koru.',
          instruction: 'Atı c6’ya oyna',
        },
        e4: {
          say: 'b5’teki fil e5’in savunanına saldırıyor. a6 ile kov onu.',
          instruction: 'a6 oyna',
        },
        e5: {
          say: 'e5’teki piyonunu ikinci kez destekle.',
          instruction: 'd6 oyna',
        },
        e6: {
          say: 'Beyaz merkezi açar. b5 ile cevap ver: filin kareleri şimdiden azaldı.',
          instruction: 'b5 oyna',
        },
        e7: {
          say: 'Fil b3’e sığınır. Kaçış karelerine bak: a2 ve c2 kendi piyonlarıyla dolu, a4 ve c4’ü seninkiler tutacak. Hiçbir yeri kalmadı.',
        },
        e8: {
          say: 'Merkezde değiş: at d4’ü alır.',
          instruction: 'd4’te atla al',
        },
        e9: {
          say: 'Piyonunla geri al.',
          instruction: 'd4’te e5’teki piyonla al',
        },
        e10: {
          say: 'İşte hata: beyaz file bakmak yerine d4’te vezirle geri alır. Şimdi onu kovalarsın ve her kovalama hamlesi piyonlarını file doğru iter.',
        },
        e11: {
          say: 'Piyon c5’e: vezire saldırır.',
          instruction: 'c5 oyna',
        },
        e12: {
          say: 'Fil e6’ya: veziri yine kovalarsın ve bu arada gelişirsin.',
          instruction: 'Fili e6’ya oyna',
        },
        e13: {
          say: 'Şahı filinle kapat.',
          instruction: 'Fili d7’ye oyna',
        },
        e14: {
          say: 'Ve son piyon: c4. b3’teki fil ağa yakalandı.',
          instruction: 'c4 oyna',
        },
        e15: {
          say: 'Filin karesi yok: kendi piyonları a2 ve c2’yi kapatıyor, seninkiler a4 ve c4’ü tutuyor. Bir sonraki hamlede düşer. Hamle sırasını değil, mekanizmayı aklında tut: piyonlar bir taşı kapana kıstırabilir ve kanada çekilen bir fil çoğu zaman zaten kaybedilmiştir.',
        },
      },
      'piege-englund': {
        title: 'Englund tuzağı',
        summary:
          'İlk hamlede bir piyon verirsin ve beyaz filini doğal biçimde geliştirirse sekizinci hamlede mat olur.',
        opening: 'Englund Gambiti',
        risk: 'Bir piyon',
        theme: 'Son yatay matı',
        caution:
          'Bu tuzak hemen bir piyona mal olur ve iyi oynayan biri onu geri vermez. Altıncı hamlede Ac3 gelirse konumun daha kötüdür ve karşılığında hiçbir şeyin yoktur. Onu hızlı oyunlara sakla.',
        e1: {
          say: 'Beyaz d4 ile açar. Englund Gambiti hemen bir piyon sunarak cevap verir ve matla biten bir tuzak kurar.',
        },
        e2: {
          say: 'e5 sür. Beyaz onu alacak ve bizim istediğimiz de bu.',
          instruction: 'e5 oyna',
        },
        e3: {
          say: 'Piyon gitti. Onu geri kazanmıyoruz: saldırıyoruz. At c6’ya, e5’teki piyona karşı.',
          instruction: 'Atı c6’ya oyna',
        },
        e4: {
          say: 'Beyaz f3’teki atla korur. Bir saldıran daha ekle: vezir e7’ye.',
          instruction: 'Veziri e7’ye oyna',
        },
        e5: {
          say: 'Beyaz f4’teki fille yeniden korur. Şimdi vezir b4’e vurur: şah, ve aynı anda f4’teki file ve b2’deki piyona dokunur.',
          instruction: 'Şah çekerek veziri b4’e oyna',
        },
        e6: {
          say: 'Beyaz d2’deki fille kapatır. b2’deki piyonu al: vezirin onun cephesine giriyor.',
          instruction: 'b2’de vezirle al',
        },
        e7: {
          say: 'İşte hata. Fil, vezirine saldırmak ve dikeyi kapatmak için c3’e gelir. Güçlü görünür. Kaybeder.',
        },
        e8: {
          say: 'Fil b4’e. c3’teki fili şaha karşı açmaza alırsın: oynayamaz ve vezirin güvende.',
          instruction: 'Fili b4’e oyna',
          hint: 'f8’deki fil b4’e, e1’deki beyaz şaha giden çapraza çıkar.',
        },
        e9: {
          say: 'Beyaz fili vezirle korur. Yine de al onu.',
          instruction: 'c3’te fille al',
        },
        e10: {
          say: 'Beyaz vezirle geri alır ve c1 karesi boşalır. Vezir c1’e: şah mat.',
          instruction: 'Veziri c1’e oyna',
          hint: 'Beyazın birinci yatayını b1’deki kendi atı kapatıyor. a1’deki kale yardıma gelemez.',
        },
        e11: {
          say: 'Neden mat olduğuna bak: b1’deki at hiç oynamadı ve a1’deki kendi kalesinin c1’e ulaşmasını engelliyor. Şahın ne kaçışı ne savunanı var. Sekiz hamlede bir son yatay matı.',
        },
        e12: {
          say: 'Şimdi beyazla oynuyorsun, siyah vezir b2’de. Filin c3’e gelmesi kaybettirir. Tutan bir hamle var.',
        },
        e13: {
          say: 'At c3’e. Çaprazı tıpkı fil gibi kapatır ama şaha karşı aynı ölümcül biçimde açmaza alınamaz.',
          instruction: 'Atı c3’e oyna',
          hint: 'c3’e hafif bir taş gelmeli. Düşündüğün taş değil.',
        },
        e14: {
          say: 'Fil yine b4’e gelir ama açmaz artık ölümcül değil: a1’deki kalen birinci yatayı tutuyor ve vezirin sıkışmış değil. Bir piyon önde kalırsın. Genel ders: sana çok erken bir piyon sunulduğunda tehlike piyon değil, oynamaya davet edildiğin taştır.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Olta',
        summary:
          'g4’te bir atı yem olarak asarsın, h5’teki piyonu eklersin ve yemi yutan h dikeyinden mat olur.',
        opening: 'İspanyol Açılışı',
        risk: 'Bir at',
        theme: 'Rok atmış şaha açık dikey',
        caution:
          'Beyaz atı almazsa boşuna asılı bir atın ve ilerlemiş bir h piyonun olur. Tuzak yalnızca refleksle alan birine karşı işler.',
        e1: {
          say: 'Olta: g4’e park etmiş at yemdir, h5’teki piyon da misina. Yutan, h dikeyini kendi şahına açar.',
        },
        e2: {
          say: 'Gayet normal bir İspanyol ile başlıyoruz. Merkezde cevap ver.',
          instruction: 'e5 oyna',
        },
        e3: {
          say: 'Piyonunu atla koru.',
          instruction: 'Atı c6’ya oyna',
        },
        e4: {
          say: 'Fil b5’e geliyor. Şah kanadı atını geliştir.',
          instruction: 'Atı f6’ya oyna',
        },
        e5: {
          say: 'Beyaz rok atar. Şimdi yem: at g4’e. Neredeyse hiçbir şeyi tehdit etmez ve saldırıya açıktır.',
          instruction: 'Atı g4’e oyna',
        },
        e6: {
          say: 'h3’teki piyon atına saldırıyor. Normalde geri çekilir. Sen onu orada bırakacaksın.',
        },
        e7: {
          say: 'h5 sür. Atı bir kez korursun ve en önemlisi h dikeyini açmaya hazırlanırsın.',
          instruction: 'h5 oyna',
          hint: 'h7’deki piyon iki kare ilerler. At olduğu yerde kalır.',
        },
        e8: {
          say: 'Atı aldılar. h piyonuyla geri al: h dikeyi açılır ve h8’deki kalen şimdiden beyaz şaha bakıyor.',
          instruction: 'g4’te h piyonuyla al',
        },
        e9: {
          say: 'Beyaz at h4’ü tutmak için e1’e çekilir. Yine de veziri h4’e getir.',
          instruction: 'Veziri h4’e oyna',
        },
        e10: {
          say: 'Beyaz piyonunu kovmak için f3 oynar. Onu g3’e sür: vezirinin istediği kare olan h2’ye saldırır.',
          instruction: 'g3 oyna',
          hint: 'g4’teki piyon bir kare ilerler. Hiçbir şey almaz, korur.',
        },
        e11: {
          say: 'Vezir h2’ye. g3’teki piyon onu korur, şah alamaz ve karesi de yok. Mat.',
          instruction: 'Veziri h2’ye oyna',
        },
        e12: {
          say: 'Bu mekanizma tuzağın çok ötesinde önemlidir: vezirin indiği kareyi koruyan bir piyon, sıradan bir şahı mata çevirir. Burada o g3’teki piyon ve üç hamle önce verilen bir attan doğdu.',
        },
        e13: {
          say: 'Beyazla oynuyorsun. g4’teki at saldırı altında ve onu h5 koruyor. Almak kendi h dikeyini açar. Alma.',
        },
        e14: {
          say: 'd4 oyna, merkezde. Yemi görmezden gelir ve konumunu açarsın: erken bir kanat saldırısına her zaman doğru cevap budur.',
          instruction: 'd4 oyna',
          hint: 'Kanat saldırısına merkezde bir hamleyle cevap ver.',
        },
        e15: {
          say: 'At f2’de ava çıkar ama bu yalnızca bir piyon ve konumun sağlam. Kuralı aklında tut: kanat saldırısına merkezde cevap verilir. İki yönde de geçerli.',
        },
      },
      'piege-damiano': {
        title: 'Damiano Savunması',
        summary: 'Siyah piyonu f6 ile korur. Bir at verirsin ve dört hamle sonra bir kale alırsın.',
        opening: 'Açık oyun',
        risk: 'Hiçbir şey',
        theme: 'Kaçış karesi olmayan şah',
        caution:
          'Bu kurduğun bir tuzak değil: fırsat çıktığında vermeyi bilmen gereken bir ceza. f6 kötü bir hamledir, yem değil.',
        e1: {
          say: 'Damiano Savunması bir savunma değil, bir hatadır. Ama 1000’in altında o kadar sık görülür ki cezalandırmayı bilmen gerekir.',
        },
        e2: {
          say: 'Şah piyonu.',
          instruction: 'e4 oyna',
        },
        e3: {
          say: 'At f3’e, e5’e saldırır.',
          instruction: 'Atı f3’e oyna',
        },
        e4: {
          say: 'Ve işte f6. Siyah piyonu, kendi şahından f6’yı alan ve vezirinin e8’e giden çaprazını açan tek hamleyle korur.',
        },
        e5: {
          say: 'e5’te atla al. Onu veriyorsun ve nedenini biliyorsun.',
          instruction: 'e5’te atla al',
          hint: 'f3’teki at e5’teki piyonu alır. Evet, hemen geri alınır.',
        },
        e6: {
          say: 'Geri aldılar. Vezir h5’e, şah. Şahın karesi yok: f6 kendi piyonuyla dolu.',
          instruction: 'Şah çekerek veziri h5’e oyna',
        },
        e7: {
          say: 'Siyah g6 ile kapatır. e5’teki piyonu şah çekerek al ve çapraza bak: vezirin artık h8’deki kaleyi hedefliyor.',
          instruction: 'e5’te vezirle al',
        },
        e8: {
          say: 'Siyah şahı veziriyle kapatır. Kaleyi al.',
          instruction: 'h8’de vezirle al',
          hint: 'e5’teki vezir f6 ve g7 üzerinden h8’e gider.',
        },
        e9: {
          say: 'Say: bir at verdin, iki piyon ve bir kale aldın. Bu açık bir kazanç ve siyahın konumu harabe.',
        },
        e10: {
          say: 'Şimdi siyahla oynuyorsun ve at az önce e5’te aldı. Piyonla geri almak kaybettirir. Tutan bir hamle var.',
        },
        e11: {
          say: 'Vezir e7’ye. Geri almazsın: ata, e4’teki piyona karşı açmaza alarak saldırır ve şahını kapalı tutarsın.',
          instruction: 'Veziri e7’ye oyna',
          hint: 'Atı alma. Ona saldır.',
        },
        e12: {
          say: 'At gitmek zorunda ve ardından e4’teki piyonu kazanırsın. Hâlâ biraz kötüsün ama hayattasın. Ders: şahının yanında sana bir taş sunulduğunda önce almazsan ne olacağını hesapla.',
        },
      },
      'piege-petroff': {
        title: 'Petrov tuzağı',
        summary: 'Siyah hamlelerini bir kez fazla kopyalar. Açarak şah, ve veziri düşer.',
        opening: 'Petrov Savunması',
        risk: 'Hiçbir şey',
        theme: 'Açarak şah',
        caution:
          'Siyahın basit ve bilinen bir savunması var. Petrov’u gerçekten oynayan birine karşı buna güvenme: bu, teoriye değil taklide karşı bir tuzak.',
        e1: {
          say: 'Petrov: siyah ata atla cevap verir. Fikir sağlam ama bir hamle fazla kopyalamak vezire mal olur.',
        },
        e2: {
          say: 'Şah piyonu.',
          instruction: 'e4 oyna',
        },
        e3: {
          say: 'At f3’e. Cevap at f6’ya: siyah kendi piyonunu korumaz, seninkine saldırır.',
          instruction: 'Atı f3’e oyna',
        },
        e4: {
          say: 'e5’te al. Siyahın içinden simetrik geri almak gelecek.',
          instruction: 'e5’te atla al',
        },
        e5: {
          say: 'Ve e4’te aldılar. Klasik hata bu: iki at da merkezde ama sıra sende.',
        },
        e6: {
          say: 'Vezir e2’ye. Siyah şahın dikeyine, arada kendi atınla yerleşir; ve istediğin de tam bu.',
          instruction: 'Veziri e2’ye oyna',
          hint: 'Vezirini e dikeyinde siyah şahla aynı hizaya getir.',
        },
        e7: {
          say: 'Siyah at f6’ya çekilir. Artık vezirinle siyah şah arasında duran tek şey e5’teki atın. Oynarsa şah olur.',
        },
        e8: {
          say: 'At c6’ya. Açarak şah, ve at varır varmaz siyah vezire saldırır.',
          instruction: 'Atı c6’ya oyna',
          hint: 'e5’teki at d8’deki vezire saldırarak gider ve vezirinin şahını açar.',
        },
        e9: {
          say: 'Siyah şaha cevap vermek zorunda. Vezir hâlâ asılı.',
          instruction: 'd8’deki veziri al',
        },
        e10: {
          say: 'Bir ata karşı bir vezir. Akılda kalacak mekanizma: açarak şahla giden bir taş her yere gidebilir, korunan bir kareye bile.',
        },
        e11: {
          say: 'Siyahla oynuyorsun. Atın e4’te, beyaz vezir e2’de ve atının arkasında şahın var. Atı çekmek veziri kaybettirir.',
        },
        e12: {
          say: 'Vezir e7’ye. Vezirini şahının önüne koyarsın: şimdi beyaz at giderse şaha açarak saldırı olmaz, yalnızca vezir değişimi olur.',
          instruction: 'Veziri e7’ye oyna',
          hint: 'Atı oynatma. e dikeyini başka bir yolla koru.',
        },
        e13: {
          say: 'Beyaz çekilmek zorunda, piyonu geri kazanırsın ve oyun eşittir. Aklında tut: taşın uzaktaki bir vezir yüzünden açmazdaysa cevap çoğu zaman kaçmak değil, kendi vezirini araya koymaktır.',
        },
      },
      'piege-mortimer': {
        title: 'Mortimer tuzağı',
        summary:
          'Bir piyon sunmak için gelişmiş bir atı bilerek geri çekersin. Onu alan bir taş kaybeder.',
        opening: 'İspanyol Açılışı',
        risk: 'Bir piyon ve bir tempo',
        theme: 'Şah çekerek çifte saldırı',
        caution:
          'Atı e7’ye çekmek nesnel olarak kötü bir hamledir: bir tempo kaybeder ve kendi filini kapatırsın. Beyaz kabul etmezse düpedüz daha kötüsün.',
        e1: {
          say: 'Mortimer tuzağı senden çirkin bir hamle ister: alınamayacak bir piyon sunmak için gelişmiş bir atı geri çekmek.',
        },
        e2: {
          say: 'Normal bir İspanyol. Merkezde cevap ver.',
          instruction: 'e5 oyna',
        },
        e3: {
          say: 'Piyonunu koru.',
          instruction: 'Atı c6’ya oyna',
        },
        e4: {
          say: 'Fil b5’e. Şah kanadı atını geliştir.',
          instruction: 'Atı f6’ya oyna',
        },
        e5: {
          say: 'Beyaz sakince d3 oynar. İyi bak: d2 karesi artık boş ve a5-e1 çaprazı doğruca onun şahına iniyor. Bütün tuzak tam orada.',
        },
        e6: {
          say: 'c6’daki atını e7’ye çek. e5’teki piyonu bırakıyorsun. Bilerek.',
          instruction: 'Atı c6’dan e7’ye oyna',
          hint: 'Geri çekilen at c6’daki, f6’daki değil.',
        },
        e7: {
          say: 'Piyonu aldılar. c6 oyna: beyaz file saldırırsın ve en önemlisi vezirine a5 karesini açarsın.',
          instruction: 'c6 oyna',
          hint: 'c7’deki piyon bir kare ilerler ve b5’teki file saldırır.',
        },
        e8: {
          say: 'Fil c4’e çekilir ve b5 boşalır. Vezir a5’e: şah, ve beşinci yatay boyunca e5’teki ata bakar.',
          instruction: 'Şah çekerek veziri a5’e oyna',
        },
        e9: {
          say: 'Beyaz c3’teki atla kapatır. e5’teki atı al.',
          instruction: 'e5’te vezirle al',
        },
        e10: {
          say: 'Bir piyona karşı bir taş. Bunu mümkün kılan hamle d3: o olmasa a5 şah olmazdı ve tuzak da olmazdı.',
        },
        e11: {
          say: 'Beyazla oynuyorsun. Siyah at az önce e7’ye çekildi ve e5’teki piyon bedava. Onu alma.',
        },
        e12: {
          say: 'Rok at. Zehirli piyonu görmezden gelir ve şahını güvene alırsın: siyahın sana az önce verdiği şey bir piyon değil, bir tempo.',
          instruction: 'Kısa rok yap',
          hint: 'e5’teki piyon yem. Konumun en sağlam hamlesini oyna.',
        },
        e13: {
          say: 'Şahın güvende, siyah at iki hamle kaybetti ve e5’teki piyon daha sonra iyi koşullarda düşecek. Kural: kötü görünen bir hamleyle sunulan piyon neredeyse her zaman zehirlidir.',
        },
      },
      'piege-siberien': {
        title: 'Sibirya tuzağı',
        summary:
          'Smith-Morra Gambiti’ne karşı vezirinle bir at h2’de buluşur. Mat onuncu hamlede gelir.',
        opening: 'Sicilya, Smith-Morra Gambiti',
        risk: 'Hiçbir şey: zaten bir piyon öndesin',
        theme: 'Destekli vezir matı',
        caution:
          'Tuzak yalnızca beyaz dokuzuncu hamlede h3 oynarsa işler. Smith-Morra’yı bilen g3 oynar ve hiçbir şey elde edemezsin ama piyonun sende kalır.',
        e1: {
          say: 'Smith-Morra Gambiti: beyaz gelişim için bir piyon verir. Sibirya tuzağı onu bilmeden oynamanın cezasıdır.',
        },
        e2: {
          say: 'Sicilya.',
          instruction: 'c5 oyna',
        },
        e3: {
          say: 'Beyaz d4 sürer. Al.',
          instruction: 'd4’te c piyonuyla al',
        },
        e4: {
          say: 'Ve işte gambit: c3, hatları açmak için ikinci bir piyon sunuluyor. Kabul ediyoruz.',
        },
        e5: {
          say: 'c3’te al.',
          instruction: 'c3’te d piyonuyla al',
        },
        e6: {
          say: 'Beyaz atla geri alır. Sen de atını geliştir.',
          instruction: 'Atı c6’ya oyna',
        },
        e7: {
          say: 'e6 oyna. Sağlam, ve şah kanadı filini serbest bırakır.',
          instruction: 'e6 oyna',
        },
        e8: {
          say: 'Beyaz fil c4’e gelir. Vezir c7’ye: ileride rok atacak şahın yanındaki h2’ye doğruca inen çapraza yerleşir.',
          instruction: 'Veziri c7’ye oyna',
          hint: 'Vezir c7’ye, c7-h2 çaprazına çıkar.',
        },
        e9: {
          say: 'Beyaz rok atar. Şah kanadı atını geliştir.',
          instruction: 'Atı f6’ya oyna',
        },
        e10: {
          say: 'Beyaz vezirini e2’ye oynar. Şimdi yem: at g4’e. Vezirinin gitmek istediği h2 karesini korur.',
          instruction: 'Atı g4’e oyna',
          hint: 'f6’daki at g4’e atlar. Varınca hangi kareyi koruduğuna bak.',
        },
        e11: {
          say: 'Beyaz onu kovmak için h3 oynar. Hata bu: piyon h2’den ayrılır ve bir tempo kazanırsan vezirinin oraya inmesi yeter.',
        },
        e12: {
          say: 'At d4’e. Geri çekilmezsin: beyaz vezire saldırır ve tam da ihtiyacın olan tempoyu kazanırsın.',
          instruction: 'Atı c6’dan d4’e oyna',
          hint: 'c6’daki at d4’e atlar ve e2’deki vezire saldırır.',
        },
        e13: {
          say: 'Atını aldılar. Vezir h2’ye: g4’teki at onu korur, şah alamaz. Mat.',
          instruction: 'Veziri h2’ye oyna',
        },
        e14: {
          say: 'İki taş yeter, biri öbürünün indiği kareyi koruyorsa. Bu satrancın en kazançlı kalıbıdır ve onu her yerde göreceksin.',
        },
        e15: {
          say: 'Beyazla oynuyorsun. Siyah at az önce g4’e indi ve siyah vezir h2’ye bakıyor. h3 anında kaybettirir.',
        },
        e16: {
          say: 'g3 oyna. Piyon c7-h2 çaprazına girer: vezirin yolu kalmaz ve tuzak artık yoktur.',
          instruction: 'g3 oyna',
          hint: 'Atı kovma. Vezirin çaprazını kes.',
        },
        e17: {
          say: 'Tehdit öldü ve gambitine devam edebilirsin. Genel cevabı aklında tut: vezir ve taş bataryasına karşı hattı kapatmak, taşı kovalamaktan iyidir.',
        },
      },
      'piege-francaise-avance': {
        title: 'Fransız İlerleme tuzağı',
        summary:
          'd4’teki piyona üç kez saldırırsın. Beyaz filini d3’e geliştirirse zincir çöker ve bir piyon kazanırsın.',
        opening: 'Fransız Savunması, İlerleme Varyantı',
        risk: 'Hiçbir şey',
        theme: 'Aşırı yüklü savunan',
        caution:
          'Bu tuzak bir taş değil, bir piyon kazandırır. Buna karşılık sürekli karşına çıkar ve kaybettiren Fd3 hamlesi son derece doğaldır.',
        e1: {
          say: 'Fransız İlerleme Varyantı. Beyaz merkezi kilitler ve bütün oyun tek bir piyonun etrafında döner: d4’teki.',
        },
        e2: {
          say: 'Fransız e6 ile başlar.',
          instruction: 'e6 oyna',
        },
        e3: {
          say: 'Ve merkeze meydan okuyan d5.',
          instruction: 'd5 oyna',
        },
        e4: {
          say: 'Beyaz e5 sürer ve merkezi kapatır. e5’teki piyonunu d4 korur ve bütün varyantın asıl hedefi d4’tür.',
        },
        e5: {
          say: 'Tabana saldır: c5.',
          instruction: 'c5 oyna',
        },
        e6: {
          say: 'Beyaz c3 ile korur. Bir saldıran ekle: at c6’ya.',
          instruction: 'Atı c6’ya oyna',
        },
        e7: {
          say: 'Ve üçüncüsü: vezir b6’ya. d4’teki piyon üç kez saldırı altında, iki kez korunuyor.',
          instruction: 'Veziri b6’ya oyna',
          hint: 'Vezir b6’ya, d4 ve f2’yi hedefleyen çapraza çıkar.',
        },
        e8: {
          say: 'İşte hata: fil d3’e. Gelişim gibi görünür ama b1’deki atın karesini alır ve d4’te hiçbir şeyi korumaz.',
        },
        e9: {
          say: 'd4’te al.',
          instruction: 'd4’te c piyonuyla al',
        },
        e10: {
          say: 'Beyaz c piyonuyla geri alır. Yine al, bu kez atla.',
          instruction: 'd4’te atla al',
          hint: 'c6’daki at hemen geri alınsa da d4’te alır.',
        },
        e11: {
          say: 'Ve sen vezirle geri alırsın. d4’e iner ve yol üstünde d3’teki file saldırır.',
          instruction: 'd4’te vezirle al',
        },
        e12: {
          say: 'Tertemiz bir piyon, üstelik beyaz filin hâlâ oynaması gerek. Mekanizma: bir piyonun saldıranlarını ve savunanlarını say, hesap bozulduğu anda vur.',
        },
        e13: {
          say: 'Beyazla oynuyorsun. d4’teki piyon üç kez saldırı altında. Fd3 bir piyon kaybettirir. Hesabı koruyan hamleyi bul.',
        },
        e14: {
          say: 'Fil e2’ye. Mütevazı ama d3’ü ata bırakır ve d4’ten hiçbir savunanı eksiltmez.',
          instruction: 'Fili e2’ye oyna',
          hint: 'f1’deki fil çıkar ama en etkin görünen kareye değil.',
        },
        e15: {
          say: 'Hesap tutuyor ve konum oynanabilir kalıyor. Aklında tut: kapalı bir yapıda en etkin kare her zaman doğru kare değildir, savunanların sayısı belirler.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Kabul Edilmiş Vezir Gambiti tuzağı',
        summary:
          'Siyah c4’teki piyonunu alır ve onu b5 ile tutmaya çalışır. İki hamle sonra kalesini alırsın.',
        opening: 'Kabul Edilmiş Vezir Gambiti',
        risk: 'Bir piyon',
        theme: 'Açık uzun çapraz',
        caution:
          'Tuzak yalnızca siyah b5 oynar ve sonra b5’te c piyonuyla geri alırsa işler. Doğru oynayan piyonu geri verir ve hiçbir şey olmaz.',
        e1: {
          say: 'Vezir Gambiti: c4’teki piyonu sunarsın. Onu almak gayet oynanabilir, tutmaya çalışmak değil.',
        },
        e2: {
          say: 'd4 ile başlıyoruz.',
          instruction: 'd4 oyna',
        },
        e3: {
          say: 'Ve c4, gambit. Siyah alır.',
          instruction: 'c4 oyna',
        },
        e4: {
          say: 'Sakince e3 oyna. Piyonu filinle geri kazanmaya hazırlanır ve siyahın onu tutmaya çalışıp çalışmayacağını beklersin.',
          instruction: 'e3 oyna',
          hint: 'f1’deki filin çaprazını açan mütevazı bir piyon hamlesi.',
        },
        e5: {
          say: 'Ve işte b5. Siyah piyonu ne pahasına olursa olsun tutmak istiyor. Bunun ne yaptığına bak: b7 karesi boş ve uzun çapraz a8’deki kaleye gidiyor.',
        },
        e6: {
          say: 'a4. Zincire tabanından saldırırsın.',
          instruction: 'a4 oyna',
        },
        e7: {
          say: 'Siyah c6 ile korur. b5’te al.',
          instruction: 'b5’te a piyonuyla al',
        },
        e8: {
          say: 'Siyah c piyonuyla geri alır ve belirleyici hata bu. Şimdi c6 karesi de boş: f3-a8 çaprazı tamamen açık.',
        },
        e9: {
          say: 'Vezir f3’e. Tahtanın bir ucundan a8’deki kaleye bakar.',
          instruction: 'Veziri f3’e oyna',
          hint: 'Vezir f3’e; e4, d5, c6 ve b7’den geçen çapraza çıkar.',
        },
        e10: {
          say: 'Siyah c6’daki atla kapatır ama onu hiçbir şey korumuyor. Onu şah çekerek al.',
          instruction: 'c6’da vezirle al',
        },
        e11: {
          say: 'Siyah d7’deki fille kapatır. Kaleyi al.',
          instruction: 'a8’de vezirle al',
        },
        e12: {
          say: 'Bir piyona karşı bir kale. Ders her gambit için geçerli: sorun aldığın piyon değil, onu tutmak için uydurduğun piyon hamleleri dizisidir.',
        },
        e13: {
          say: 'Siyahla oynuyorsun, c4’teki piyon sende ve beyaz a4 oynuyor. c6 ile korumak çaprazı açacak. Çok daha iyisi var.',
        },
        e14: {
          say: 'e6 oyna. Piyonu bırakır ve gelişirsin: Kabul Edilmiş Vezir Gambiti hep böyle oynanmıştır.',
          instruction: 'e6 oyna',
          hint: 'Piyonu korumayı bırak. Şah kanadı filini aç.',
        },
        e15: {
          say: 'Beyaz piyonunu geri alır, senin sağlam bir konumun var ve a8’deki kalen hâlâ yerinde. Doğru anda geri verilen piyon, yanlış anda tutulandan iyidir.',
        },
      },
      'piege-ecossaise': {
        title: 'İskoç tuzağı',
        summary:
          'Beyaz c6’da çok erken değişir. Vezirin aynı anda f2’yi ve atı vurur; bir piyon önde çıkarsın ve beyaz şah ortada kalır.',
        opening: 'İskoç Açılışı',
        risk: 'Hiçbir şey',
        theme: 'Vezirle çifte saldırı',
        caution:
          'Bu tuzak bir piyon ve beyazın rok hakkını kazandırır, bir taş değil. Beyazın burada gösterilenden daha iyi bir savunması var: kazanç mütevazı ama gerçek.',
        e1: {
          say: 'İskoç merkezi çok erken açar. Bu iki tarafa da oyun verir ve kırılgan bir kare bırakır: f2.',
        },
        e2: {
          say: 'Merkezde cevap ver.',
          instruction: 'e5 oyna',
        },
        e3: {
          say: 'Piyonunu koru.',
          instruction: 'Atı c6’ya oyna',
        },
        e4: {
          say: 'Beyaz d4 sürer, İskoç. Al.',
          instruction: 'd4’te e piyonuyla al',
        },
        e5: {
          say: 'Beyaz atla geri alır. Fil c5’e: beyaz cephenin en zayıf karesi olan f2’yi hedefleyerek çıkar.',
          instruction: 'Fili c5’e oyna',
        },
        e6: {
          say: 'Ve işte hata: beyaz c6’da değişir. Zararsız görünür ama f2’nin savunmasını bırakır ve bir atı korumasız kılar.',
        },
        e7: {
          say: 'Vezir f6’ya. Tek hamlede f2’ye ve c6’daki ata saldırır.',
          instruction: 'Veziri f6’ya oyna',
          hint: 'Vezir f6’ya çıkar: f dikeyine ve altıncı yataya bak.',
        },
        e8: {
          say: 'Beyaz f2’yi d2’deki vezirle korur. c6’daki at artık tamamen korumasız ama onu almaktan daha iyisi var.',
        },
        e9: {
          say: 'f2’de şah çekerek al. Vezirini veriyorsun ve karşılığında ne alacağını biliyorsun.',
          instruction: 'Şah çekerek f2’de vezirle al',
          hint: 'Hamleyi yargılamadan önce düşecek taşları say.',
        },
        e10: {
          say: 'Beyaz geri alır. Fil f2’ye, yine şah, ve bu kez onun vezirini alırsın.',
          instruction: 'f2’de fille al',
        },
        e11: {
          say: 'Şah geri alır. Şimdi de c6’daki atı geri kazanırsın.',
          instruction: 'c6’da d piyonuyla al',
        },
        e12: {
          say: 'Topla: bir piyon fazla ve beyaz şah ortada, bir daha asla rok atamaz. Bu hem az hem çok: bu düzeyde rok atmayan bir şah çoğu zaman kendiliğinden kaybeder.',
        },
        e13: {
          say: 'Beyazla oynuyorsun, at d4’te, siyah fil c5’te. c6’da değişmek bir piyon hediye eder. Onun yerine geliş.',
        },
        e14: {
          say: 'Fil e3’e. d4’teki atını korur, f2’yi dolaylı olarak sağlamlaştırır ve seni rahatsız eden fili değişmeyi önerirsin.',
          instruction: 'Fili e3’e oyna',
          hint: 'd4’teki atı desteklerken vezir kanadı filini geliştir.',
        },
        e15: {
          say: 'Siyah vezir f6’ya gelir ama f2 tutuluyor ve hiçbir şey asılı değil. Aklında tut: “sadeleştiren” bir değişim çoğu zaman hediye edilmiş bir tempodur, artık neyi korumadığına bak.',
        },
      },
    },
    repertoire: {
      title: 'Açılışları anlamak',
      description:
        'En sık karşılaşacağın altı açılış, varyantlarıyla değil fikirleriyle anlatılıyor. Amaç: rakibin kitaptan oynamasa bile 8. hamlede ne yapacağını bilmek.',
      italienne: {
        title: 'İtalyan Açılışı',
        summary: 'En eskisi, en doğalı. Bütün taşlar merkeze, dolanmadan.',
        e1: {
          say: 'İtalyan var olan en doğrudan gelişimdir. Merkeze piyon, at, fil. Üç hamle, uyulan üç ilke.',
        },
        e2: {
          say: 'Şah piyonuyla başla.',
          instruction: 'e4 oyna',
        },
        e3: {
          say: 'At f3’e. e5’teki piyona saldırır ve merkeze bakar.',
          instruction: 'Atı f3’e oyna',
        },
        e4: {
          say: 'Şimdi de açılışa adını veren hamle: fil c4’e. Şah rok atmadığı sürece siyah cephenin en zayıf karesi olan f7’yi hedef alır.',
          instruction: 'Fili c4’e oyna',
          hint: 'f1’deki fil çapraz boyunca c4’e çıkar.',
        },
        e5: {
          say: 'İşte tipik konum. İki tarafın da merkezde bir piyonu, oyunda bir atı ve bir fili var. Buna Giuoco Piano, “sakin oyun” denir.',
        },
        e6: {
          say: 'Beyazın buradan sonraki fikri: rok atmak, c3 ve d4 oynayarak büyük bir piyon merkezi kurmak. Siyahın fikri: aynısını ayna gibi, c6 ve d5 ile yapmak.',
        },
        e7: {
          say: 'Bilmen gereken tuzak: çabuk mat umuduyla veziri asla h5’e oynama. Siyah savunur ve gelişirken veziri kovalar. Sen üç tempo kaybedersin, o üç tempo kazanır.',
        },
      },
      espagnole: {
        title: 'İspanyol Açılışı',
        summary: 'Yüz elli yıldır en üst düzeyde en çok oynanan açılış.',
        e1: {
          say: 'İtalyan ile aynı başlangıç, ama fil c4 yerine b5’e gider. Bu küçük değişiklik bütün oyunu dönüştürür.',
        },
        e2: {
          say: 'Fili b5’e oyna. e5’teki piyonu koruyan c6’daki ata saldırır.',
          instruction: 'Fili b5’e oyna',
        },
        e3: {
          say: 'Siyah fili kovmak için neredeyse hep a6 ile cevap verir. Bu Morphy’nin hamlesidir ve bir sorudur: fil alır mı, çekilir mi?',
        },
        e4: {
          say: 'c6’da almak siyaha çift piyon verir ama fil çiftini de bırakır: bu Değişim Varyantı’dır, oynanabilir ve basittir. a4’e çekilmek gerilimi korur: bu ana varyanttır ve bütün dünya şampiyonları onu oynamıştır.',
        },
        e5: {
          say: 'İspanyol’un derin fikri: c6’ya karşı tehdit hemen işlemez, çünkü e5’teki piyonu hemen almak d4’te bir taş kaybettirir. Bu, siyahı yirmi hamle boyunca rahatsız eden **uzun vadeli** bir baskıdır.',
        },
        e6: {
          say: 'En çok şunu aklında tut: İspanyol’da beyaz yavaş oynar. c3, d3, Abd2, Af1, Ag3: at saldırıya katılmak için bütün tahtayı dolaşır. Buna İspanyol manevrası denir.',
        },
      },
      sicilienne: {
        title: 'Sicilya Savunması',
        summary: '1.e4’e verilen en savaşçı cevap. İlk hamleden dengesiz.',
        e1: {
          say: '1.e4’e karşı Sicilya c5 ile cevap verir. Simetrik oyun veren e5 değil: anında dengesizlik yaratan c5.',
        },
        e2: {
          say: 'c5 oyna. Bu tek hamle binlerce varyantın kapısını açar, ama altındaki fikir hep aynıdır.',
          instruction: 'Piyonu c5’e oyna',
        },
        e3: {
          say: 'Neden e5 değil de c5? Çünkü c piyonu siyah filin çaprazını kapatmadan d4’e saldırır; en önemlisi de d4’teki değişimden sonra siyahın bire karşı iki merkez piyonu kalır.',
        },
        e4: {
          say: 'd4 cxd4’ten sonra beyaz atla geri alır. Yapıya bak: siyah bir kanat piyonunu merkez piyonuyla değişti. Bu küçük ve kalıcı bir kazançtır.',
        },
        e5: {
          say: 'Karşılığında beyaz gelişimde öndedir ve açık d dikeyine sahiptir. Sicilya bir bahistir: zamana karşı yapı.',
        },
        e6: {
          say: 'Beyaz genellikle şah kanadında, siyah ise c dikeyi boyunca vezir kanadında saldırır. Bunlar iki paralel yarıştır ve oyunları bu kadar keskin yapan da budur.',
        },
        e7: {
          say: 'Yeni başlıyorsan yalnızca şunu aklında tut: c5, d6, Af6, Ac6, e6 oyna, sonra Fe7 ve rok. Bu Scheveningen dizilişidir ve her şeye karşı dayanır.',
        },
      },
      francaise: {
        title: 'Fransız Savunması',
        summary: 'Kaya gibi sağlam, tek bir kusuru var… ve onu giderecek bir planı.',
        e1: {
          say: 'Fransız, 1.e4’e e6 ile cevap verir. Merkeze hemen meydan okumak için d5’i hazırlayan alçakgönüllü bir hamle.',
        },
        e2: {
          say: 'e6 oyna. Sakin bir hamle ama asıl cevabı bir sonrakine hazırlar.',
          instruction: 'Piyonu e6’ya oyna',
        },
        e3: {
          say: 'Şimdi de d5, Fransız’ın asıl hamlesi: siyah beyaz merkeze doğrudan saldırır.',
          instruction: 'Piyonu d5’e oyna',
        },
        e4: {
          say: 'Yapı çok sağlamdır: birbirini koruyan iki piyon. Ama ünlü bir kusuru var: beyaz kare fili, e6 ve d5’teki kendi piyonlarının arkasında hapistir.',
        },
        e5: {
          say: 'Ona “kötü Fransız fili” derler. Siyahın bütün planı ona bir çıkış bulmaktır: ya b6 ve Fa6 ile ya da çaprazı açmak için f6 sürerek.',
        },
        e6: {
          say: 'Siyahın öbür, sistemli planı: beyaz piyon zincirinin tabanına c5 ile saldırmak. Fransız’da c5 er ya da geç neredeyse her zaman gelir.',
        },
      },
      'gambit-dame': {
        title: 'Vezir Gambiti',
        summary: 'Sunulan ama aslında sunulmayan bir piyon. 1.d4’ten sonra en sağlam açılış.',
        e1: {
          say: '1.d4 d5’ten sonra beyaz c4 oynar. Buna gambit deriz ama kelime tam yerinde değil: piyon gerçekten verilmez.',
        },
        e2: {
          say: 'c4 oyna ve d5’teki piyona yandan saldır. Vezir Gambiti budur.',
          instruction: 'Piyonu c4’e oyna',
        },
        e3: {
          say: 'Siyah c4’te alırsa beyaz piyonu e3 ve ardından Fxc4 ile zahmetsizce geri alır. Bu arada merkezi de ele geçirmiş olur. Yani almak piyon kazanmak değil, merkezi vermektir.',
        },
        e4: {
          say: 'Siyaha sorulan asıl soru şudur: d5 nasıl korunur? e6 ile Reddedilmiş Vezir Gambiti olur, sağlamdır ama fili hapseder. c6 ile Slav Savunması olur, fili serbest bırakır.',
        },
        e5: {
          say: 'Beyazın bütün bu varyantlardaki planı aynıdır: Ac3, Af3, açmaz için Fg5, e3, Fd3, rok, sonra merkezi açmak için doğru anda e4.',
        },
        e6: {
          say: '1.d4’ün genel ilkesini aklında tut: bu oyunlar 1.e4 oyunlarından yavaştır. Manevra yapar, taşlarını iyileştirirsin ve üstünlük on yerine yirmi hamlede kurulur.',
        },
      },
      'est-indienne': {
        title: 'Şah Hint Savunması',
        summary: 'Merkezi rakibe bırakmak… sonra daha iyi yıkmak için.',
        e1: {
          say: 'Şah Hint, öğrendiğimiz her şeyi ters yüz eder: siyah, beyazın bütün merkezi almasına bilerek izin verir.',
        },
        e2: {
          say: 'Önce at f6’ya.',
          instruction: 'Atı f6’ya oyna',
        },
        e3: {
          say: 'Sonra filin fianchettosunu hazırlamak için g6.',
          instruction: 'Piyonu g6’ya oyna',
        },
        e4: {
          say: 'Ve fil g7’ye. Uzun çaprazı tarar, doğrudan merkeze ve beyazın vezir kanadına.',
          instruction: 'Fili g7’ye oyna',
        },
        e5: {
          say: 'Fikir şu: g7’deki fil ve f6’daki at beyaz merkeze uzaktan baskı yapar. Siyah onu işgal etmez, ona nişan alır.',
        },
        e6: {
          say: 'Siyahın klasik planı: rok atmak, d6 oynamak, sonra merkeze vurmak için e5. Beyaz d5 ile kapatırsa siyah f5, f4, g5 ile atılır ve şaha saldırır. Bunlar satrancın en sert oyunlarındandır.',
        },
        e7: {
          say: 'Dikkat: bu zorlu bir açılıştır. Rakibin kurarken paniğe kapılmadan beklemeni ister. Ancak kapalı konumlarda rahat hissettiğinde benimse.',
        },
      },
    },
    ouverture: {
      title: 'İyi açılış yapmak',
      description:
        'Üç ilke, herhangi bir oyunun ilk on hamlesini düzgün oynamaya yeter; tek bir varyant ezberlemeden.',
      'principes-ouverture': {
        title: 'Üç ilke',
        summary: 'Merkez, gelişim, şah güvenliği. Geri kalan her şey bunlardan çıkar.',
        e1: {
          say: 'Açılışın üç amacı vardır, yalnızca üç. Merkezi tutmak. Taşları çıkarmak. Şahı güvene almak. İlk on hamlen bu üç amaca hizmet ediyorsa iyi oynuyorsun demektir.',
        },
        e2: {
          say: 'Birinci ilke: merkez. Bir merkez piyonunu iki kare ilerlet. e4 oyna.',
          instruction: 'Piyonu e4’e oyna',
          hint: 'e2’deki piyon iki kare ilerler.',
        },
        e3: {
          say: 'Mükemmel. Bu piyon d5 ve f5’i kontrol ediyor, filinin ve vezirinin çaprazını da açıyor. Bir hamle, üç kazanç.',
        },
        e4: {
          say: 'İkinci ilke: gelişim. Merkeze doğru bir hafif taş çıkar. Atı f3’e oynamak en doğal hamledir: hemen e5’teki piyona saldırır.',
          instruction: 'Atı f3’e oyna',
          hint: 'g1’deki at f3’e atlar.',
        },
        e5: {
          say: 'Devam et: filini çıkar. c4’ten f7’yi hedef alır, yani oyunun başında siyahın en zayıf noktasını.',
          instruction: 'Fili c4’e oyna',
          hint: 'f1’deki fil çapraz boyunca çıkar.',
        },
        e6: {
          say: 'Üçüncü ilke: güvenlik. Şah kanadındaki iki taşın da çıktı, artık rok yapabilirsin. Şimdi yap.',
          instruction: 'Kısa rok yap',
          hint: 'Şahı al ve g1’e koy.',
        },
        e7: {
          say: 'Dört hamlede merkezde bir piyonun, gelişmiş iki taşın ve güvende bir şahın var. Bu kusursuz bir açılış ve hiçbir şey ezberlemedin.',
        },
      },
      'erreurs-ouverture': {
        title: 'Dört klasik hata',
        summary: 'Başlangıçta herkesin yaptığı şeyler ve neden bu kadar pahalıya patladıkları.',
        e1: {
          say: 'Bir numaralı hata: veziri çok erken çıkarmak. Çekici gelir, güçlü bir taştır. Bakalım ne oluyor.',
        },
        e2: {
          say: 'Beyaz veziri h5’e oynuyor. f7’de mat tehdidi var ama siyah kolayca savunuyor, sonra da taşlarını tempo kazanarak geliştirirken veziri kovalıyor.',
        },
        e3: {
          say: 'Siyah savunurken bir at çıkarıyor. Siyah gelişiyor, beyaz gelişmiyor. Veziri kovalayan her hamle bir tempo kazandırır.',
        },
        e4: {
          say: 'İki numaralı hata: açılışta aynı taşı iki kez oynamak. Her hamle **yeni** bir taş çıkarmalı. Geliştirilecek sekiz taş ve bunun için yalnızca on kadar hamle var.',
        },
        e5: {
          say: 'Üç numaralı hata: kanatlarda gereksiz piyon hamleleri. a3 ve h3 hiçbir şey geliştirmez, merkezi almaz ve konumu biraz zayıflatır. İki hamle boşa gider.',
        },
        e6: {
          say: 'Dört numaralı hata: şahı oynamak. Merkezde kaldığı gibi rok hakkını da sonsuza dek kaybeder. Oyun çok rahatsız geçer.',
        },
        e7: {
          say: 'Yalnızca şunu aklında tut: her hamlede yeni bir taş, merkeze doğru ve onuncu hamleden önce rok. Yalnızca bu bile seni kötü açılışların yüzde sekseninden korur.',
        },
      },
    },
    milieu: {
      title: 'Oyun ortası',
      description:
        'Taşlar çıktı, şah güvende… peki şimdi? Rastgele oynamak yerine plan bulmanın yolu burada.',
      'colonnes-ouvertes': {
        title: 'Açık dikeyler',
        summary: 'Üzerinde piyon olmayan dikey bir otoyoldur. Kalelere aittir.',
        e1: {
          say: 'Açık dikey, üzerinde beyaz ya da siyah hiçbir piyon olmayan dikeydir. Burada d dikeyi az önce açıldı: rakip kampa giden yol orası.',
        },
        e2: {
          say: 'Kaleni oraya koy. Oyun ortasında ve oyun sonunda açık dikeydeki bir kale, piyonlarının arkasında sıkışmış bir kaleden çok daha değerlidir.',
          instruction: 'Bir kaleyi d1’e oyna',
          hint: 'Kalelerinden birini d1’e, vezirinin arkasına getir.',
        },
        e3: {
          say: 'İlke daha da ileri gider: aynı açık dikeyde çiftlenmiş iki kaleye neredeyse karşı konulmaz. Yedinci yataya ulaşan kale de oradaki piyonları silip süpürür.',
        },
        e4: {
          say: 'Açık dikey yoksa **yarı açık** bir dikey ara: senin piyonun yok ama rakibin piyonu var. O piyon sabit bir hedef olur.',
        },
      },
      'avant-poste': {
        title: 'İleri karakol',
        summary: 'Atının dokunulmaz olduğu ilerideki kare. Her taşın hayali.',
        e1: {
          say: 'İleri karakol, rakip kampta kendi piyonunun koruduğu ve hiçbir rakip piyonun asla saldıramayacağı bir karedir.',
        },
        e2: {
          say: 'e5’teki at burada ileri karakolda: hiçbir siyah piyon onu kovamaz, çünkü siyahın d ve f piyonları ya çoktan geçip gitti ya da yok. Bütün oyun boyunca orada kalacak.',
        },
        e3: {
          say: 'Rakip kampın kalbinde ileri karakoldaki bir at çoğu zaman bir kale eder. Bu kareleri hep ara: rakip piyonlarını sürer sürmez ortaya çıkarlar.',
        },
      },
      'securite-roi': {
        title: 'Şah güvenliği',
        summary: 'Önünde el değmemiş üç piyon, yoksa saldırı gelir.',
        e1: {
          say: 'Rok yapmış ve önünde el değmemiş üç piyonu olan bir şaha saldırmak çok zordur. Korunması gereken düzen bu.',
        },
        e2: {
          say: 'Şahın önünden ilerleyen her piyon kalıcı bir zayıflık yaratır. Burada g6 hem f6 ile h6 karelerini hem de en önemlisi uzun çaprazı zayıflattı.',
        },
        e3: {
          say: 'Basit bir kural: şahının önündeki piyonları yalnızca mecbursan ya da kaçış karesi açmak için ilerlet. Her sürüş, açtığın bir kapıdır.',
        },
        e4: {
          say: 'Ve sonucu: bir şaha saldırırken savunucularını say. Çevresindeki savunuculardan daha çok saldıran taşın varsa saldırıyı başlat. Yoksa önce taşlarını iyileştir.',
        },
      },
    },
    finale: {
      title: 'Oyun sonları',
      description:
        'Az taş, çok fazla kesinlik. Eşit oyunlar burada kazanılır ve kulüp oyuncularının çoğu burada hiçbir şey öğrenmemiştir.',
      'roi-actif': {
        title: 'Şah bir taşa dönüşüyor',
        summary: 'Bütün oyun saklanıyordu. Oyun sonunda cepheye gider.',
        e1: {
          say: 'Vezirler tahtadayken şah saklanır. Onlar gidince her şey değişir: şah, aşağı yukarı bir at kadar güçlü bir saldırı taşı olur.',
        },
        e2: {
          say: 'Oyun sonunda ilk refleks hep aynıdır: şahını merkeze getir. Merkezdeki şah iki kanada da yetişir; köşesindeki şah hep geç kalır.',
        },
        e3: {
          say: 'Şahını merkeze doğru yürüt.',
          instruction: 'Şahı ilerlet',
          hint: 'Şah merkeze doğru bir adım atar.',
        },
        e4: {
          say: 'Oyun sonunda şahını etkinleştirmeyi unutan, rahatça tutulabilecek konumları kaybeder. 1200 Elo’dan sonra belki de en pahalı hata budur.',
        },
      },
      opposition: {
        title: 'Opozisyon',
        summary: 'Her piyon oyun sonunu belirleyen şah düellosu.',
        e1: {
          say: 'Karşı karşıya duran iki şah, aralarında bir kare: opozisyon budur. Tuhaflık da burada: oynamak **zorunda** olan onu kaybeder, çünkü yer vermek zorundadır.',
        },
        e2: {
          say: 'Burada sıra beyazda, yani opozisyon siyahta. Beyaz şah kenara çekilmek zorunda kalacak, siyah şah ilerleyecek.',
        },
        e3: {
          say: 'Bu yüzden belirleyicidir. Şaha karşı şah ve piyon: savunan şah piyonun önünde opozisyonu korursa oyun berabere biter. Kaybederse piyon geçer.',
        },
        e4: {
          say: 'Kazanma tekniği: **şahını** piyonundan önce ilerlet. Şah yolu açar, piyon arkadan gelir. Önce piyonu sürmek, galibiyeti beraberliğe çeviren klasik hatadır.',
        },
        e5: {
          say: 'Formülü aklında tut: piyon oyun sonunda önce şah gider. Her zaman.',
        },
      },
      'regle-du-carre': {
        title: 'Kare kuralı',
        summary: 'Bir şahın piyonu yakalayıp yakalamadığını bir bakışta anlarsın.',
        e1: {
          say: 'a2’deki piyonun vezir olmak istiyor. h4’teki siyah şah uzakta. Onu yakalar mı? Saymadan, bir saniyede cevap vermenin bir yolu var.',
        },
        e2: {
          say: 'Bir kenarı piyondan terfi karesine uzanan bir kare çiz. Burada a2’den a8’e: altı kare. Demek ki altıya altı, a2’den f8’e uzanan bir alan.',
        },
        e3: {
          say: 'Kural: rakip şah bu alanın **içindeyse** ya da içine girebiliyorsa piyonu yakalar. Dışındaysa ve sıra sendeyse piyon geçer.',
        },
        e4: {
          say: 'Burada siyah şah h4’te, alanın dışında. Piyonu sürersen onu asla yakalayamaz. Geometrik bir kural, hesap yok.',
        },
        e5: {
          say: 'Dikkat: alan her piyon sürüşünde küçülür ama ikinci yatayından başlayan bir piyon iki kare ilerleyebilir; bu durumda alan üçüncü yataydan sayılır.',
        },
      },
      'pion-passe': {
        title: 'Geçer piyon',
        summary: 'Artık hiçbir rakip piyon onu durduramaz. Oyun sonunda altın değerindedir.',
        e1: {
          say: 'Geçer piyon, ne kendi dikeyinde ne komşu dikeylerde hiçbir rakip piyonun artık durduramadığı piyondur. Ona yalnızca koşmak kalır.',
        },
        e2: {
          say: 'Oyun sonunda geçer piyon, rakibini onu gözetlemek için bir taş ayırmaya zorlar. Hiç vezir olmasa bile bu çok büyük bir üstünlüktür.',
        },
        e3: {
          say: 'Daha da iyisi: başka bir piyonun desteklediği **korunan** geçer piyon. Rakip şah onu ne alabilir ne de uzun süre durdurabilir.',
        },
        e4: {
          say: 'Bir de mutlaka hatırlanması gereken Tarrasch kuralı: kalelerin yeri geçer piyonların **arkasıdır**. Seninkinin arkasında onu itmek için, rakibinkinin arkasında onu tutmak için.',
        },
      },
      'finales-de-tours': {
        title: 'Kale oyun sonları',
        summary:
          'Beraberliği kurtarmak için Philidor, kazanmak için Lucena. Ezbere bilinmesi gereken iki konum.',
        e1: {
          say: 'Oyun sonlarının neredeyse yarısı kale oyun sonudur ve iki konum sana işin özünü verir. İşte ilki, Philidor konumu. Bir piyon eksikle siyahla savunuyorsun. Şahın piyonun önünde duruyor. Kalen senin üçüncü yatayını, burada altıncı yatayı tutuyor: beyaz şah ilerleyemiyor.',
        },
        e2: {
          say: 'Beyazın ilerlemek için tek yolu vardı: piyonu sürmek. Ama artık şahının önünde sığınacak yer yok. İşaret bu: kalen altıncı yatayı bırakıp en dibe iner ve arkadan şah çeker.',
          instruction: 'Kaleni en dibe indir',
          hint: 'Kale b dikeyinden aşağı iner, beyaz şahtan olabildiğince uzağa: b1’e.',
        },
        e3: {
          say: 'Beyaz şah yaklaşıyor ve a8’de mat tehdit ediyor. Panik yok: arkadan şah çek.',
          instruction: 'f dikeyinde şah çek',
          hint: 'Kale birinci yatayda b1’den f1’e kayar: beyaz şaha şah.',
        },
        e4: {
          say: 'Ve sürdürürsün: şah, şah, şah. Beyaz şahın saklanacak yeri yok, piyonu artık arkasında değil önünde. Şahlardan kaçmak için uzaklaşırsa piyon düşer. Bu beraberlik. Aklında tut: piyon altıncı yataya varmadığı sürece kalen orada, varır varmaz en dipte.',
        },
        e5: {
          say: 'İkinci konum, Lucena. Bu kez beyazla sen saldırıyorsun. Piyonun vezir olmaya bir adım uzakta, önünde de şahın var. Kalen siyah şahın f dikeyini geçmesini engelliyor. Sorun şu: şahın kapalı. Dışarı çıkarsa siyah kale onu şahlarla bunaltır.',
        },
        e6: {
          say: 'Cevabın adı köprü kurmak. Şahın çıkmadan önce kaleni dördüncü yataya çıkar. İleride sığınak olacak.',
          instruction: 'Kaleyi f4’e çıkar',
          hint: 'Kale f1’den f4’e gider, f dikeyinde kalarak.',
        },
        e7: {
          say: 'Şimdi şah çıkıyor.',
          instruction: 'Şahı e7’ye çıkar',
          hint: 'Şah e7’ye, korunmaya devam eden piyonunun yanına gider.',
        },
        e8: {
          say: 'Şah. Şahın piyonunu hiç bırakmadan zikzak çizerek kalene doğru iner.',
          instruction: 'Şahı d6’ya oyna',
          hint: 'Şah d6’da hâlâ d7’deki piyonu koruyor.',
        },
        e9: {
          say: 'Bir şah daha. Zikzak sürüyor.',
          instruction: 'Şahı e6’ya oyna',
          hint: 'Şah e6’da hâlâ d7’deki piyonu koruyor.',
        },
        e10: {
          say: 'Bir tane daha. Yalnızca bir adım kaldı.',
          instruction: 'Şahı d5’e oyna',
          hint: 'Şah d5’e gider. Hemen arkasındaki d4 karesi kalenin yatayında.',
        },
        e11: {
          say: 'Kalen dördüncü yatayda işte bunun için bekliyordu. Onu araya koy: köprü bu. Şahın koruduğu kale, şahları kesin olarak bitirir.',
          instruction: 'Kaleyi araya, d4’e koy',
          hint: 'Kale f4’ten d4’e kayar, şahınla siyah kalenin arasına.',
        },
        e12: {
          say: 'Artık şah yok: piyon vezir oluyor. İki yöntemi aklında tut. Savunurken Philidor: kale altıncı yatayda, piyon ilerler ilerlemez en dibe. Saldırırken Lucena: kale dördüncü yataya, sonra şah çıkar, kale köprüyü kurar.',
        },
      },
    },
    tactique: {
      title: 'Taktik',
      description:
        'Malzeme kazandıran motifler. 1500’ün altında en çok ilerleten bölüm budur: oyunların çoğu bunlardan biri yüzünden kaybedilir.',
      'piece-en-prise': {
        title: 'Asılı taş',
        summary: 'Kaybedilen oyunların bir numaralı nedeni. İki saniyelik bir refleks yeter.',
        e1: {
          say: 'Asılı taş, saldırı altında olup kimsenin korumadığı taştır. Burada e5’teki siyah piyona at saldırıyor ve onu hiçbir siyah taş korumuyor.',
        },
        e2: {
          say: 'Al onu. Bedava.',
          instruction: 'e5’teki piyonu al',
          hint: 'At f3’ten e5’e atlar.',
        },
        e3: {
          say: 'Kazanman gereken refleks bu. **Her** hamleden önce kendine iki soru sor. Bir: rakibim neye saldırıyor? İki: neyi korumasız bırakıyor?',
        },
        e4: {
          say: 'Yine de dikkat: burada siyah, piyonu c6’daki atla korumuş. Şimdi almak hediye değil, düz bir değişim olur. Saldırı altında **ve korunan** bir taş asılı değildir.',
        },
      },
      fourchette: {
        title: 'Çatal',
        summary: 'Bir taş, iki hedef. Her şeyi kurtaramazsın.',
        e1: {
          say: 'Çatal, bir taşın aynı anda iki taşa saldırmasıdır. Bunun tartışmasız şampiyonu attır, çünkü atlar ve gelişi zor görülür.',
        },
        e2: {
          say: 'Bak: at c7’ye ulaşırsa e8’deki şaha ve a8’deki kaleye aynı anda saldırır.',
        },
        e3: {
          say: 'Sıra sende. At şimdi b5’te, c7’ye bir sıçrayış uzakta. Onu o kareye koy ve siyahın başına ne geldiğini gör.',
          instruction: 'Atı c7’ye oyna',
          hint: 'At b5’ten c7’ye atlar: şaha şah çeker, kale de aynı anda vurulur.',
        },
        e4: {
          say: 'Siyah şah, şah çekişe cevap vermek zorundaydı: seçeneği yoktu ve şah çatalının bütün gücü burada. Kendini kurtarırken kaleyi terk ediyor. Al onu.',
          instruction: 'a8’deki kaleyi al',
          hint: 'c7’deki at a8’deki kaleyi almaya gider.',
        },
        e5: {
          say: 'Bir de öbür durum var: **sana atılan** çatal. c6’daki o siyah at e5 ve d4’e bir sıçrayış uzakta. Bir rakip at taşlarına yaklaştığında, ikisine birden dokunabileceği kareleri ara.',
        },
        e6: {
          say: 'En kazançlı çatal şahı vurandır: rakibin şah çekişe cevap vermek **zorundadır** ve öbür taş düşer. Buna şah çatalı denir.',
        },
      },
      clouage: {
        title: 'Açmaz',
        summary: 'Daha değerli bir taşın önünde sıkışmış taş artık oynayamaz.',
        e1: {
          say: 'Açmaz. Bir taş daha değerli bir taşın önünde sıkışmıştır: oynarsa öbürü düşer.',
        },
        e2: {
          say: 'Fili g5’e oyna. f6’daki atı hedef alır ve o atın hemen arkasında d8’deki siyah vezir durur.',
          instruction: 'Fili g5’e oyna',
          hint: 'c1’deki fil çapraz boyunca yukarı çıkar: d2, e3, f4, g5.',
        },
        e3: {
          say: 'İşte açmaz. f6’daki at artık veziri vermeden oynayamaz. Hareketsiz bir hedef oldu: istediğin kadar saldırabilirsin, kaçamaz.',
        },
        e4: {
          say: 'İki tür açmaz vardır. **Göreli** açmaz, vezirin önündeki at gibi: taş kurala göre oynayabilir ama pahalıya patlar.',
        },
        e5: {
          say: 'Ve **mutlak** açmaz: arkada şah olduğunda. O zaman taş hiç oynayamaz, bu kurallara aykırı olur. Burada c3’teki at, b4’teki siyah vezir yüzünden açmazda.',
        },
        e6: {
          say: 'Edinmen gereken bir refleks: bir rakip taş açmazdaysa ona bir kez daha saldır. Kaçamaz ve sonunda düşer.',
        },
      },
      enfilade: {
        title: 'Şiş',
        summary: 'Açmazın tersi: değerli taş öndedir ve oynamak zorundadır.',
        e1: {
          say: 'Şiş, ters çevrilmiş açmazdır: değerli taş önde, daha az değerlisi arkada. Birincisine saldırırsın, kenara çekilmek zorunda kalır ve ikincisini alırsın.',
        },
        e2: {
          say: 'Burada e8’deki siyah şah ve d8’deki siyah kale aynı yatayda. O yataya gelen bir beyaz kale şaha şah çeker… ve arkasındaki kaleye göz diker.',
        },
        e3: {
          say: 'Aynı şey bir hat üzerinde. a1’deki beyaz kale d1’deki siyah kaleyi hedef alıyor ama arkada duran beyaz şah. Buna asla izin vermemelisin.',
        },
        e4: {
          say: 'Pratikte iki rakip taş aynı hizadaysa şiş ararsın: aynı yatay, aynı dikey, aynı çapraz. Bu hizaları her hamlede yoklama refleksini kazan.',
        },
      },
      decouverte: {
        title: 'Açarak saldırı',
        summary: 'Bir taş kenara çekilir ve öbürünün önünü açar. Bir hamlede iki tehdit.',
        e1: {
          say: 'Şu hizaya bak: e1’deki beyaz kale, e5’teki at ve e8’deki siyah şah. Üçü de e dikeyinde.',
        },
        e2: {
          say: 'At kalenin hattını kapatıyor. Ama kenara çekilirse kale hemen şah çeker. At da istediği yere gider: rakibin şahla uğraşırken bir şey almaya bile gidebilir.',
        },
        e3: {
          say: 'Atı c6’ya gönder: hem açarak şah çeker hem de yeni karesinden saldırır.',
          instruction: 'Atı c6’ya oyna',
          hint: 'Atın her hamlesi dikeyi açar. Birini seç.',
        },
        e4: {
          say: 'Oyunun en kazançlı taktiği budur, çünkü rakibin aynı anda yalnızca bir tehdide cevap verebilir ve şah her zaman önce gelir.',
        },
        e5: {
          say: 'Türün doruğu çifte şahtır: at şah çeker **ve** kalenin önünü açar. Orada hiçbir savunma işe yaramaz. Ne almak ne araya girmek: şah oynamak zorundadır, o kadar.',
        },
      },
      'elimination-defenseur': {
        title: 'Savunanı ortadan kaldırmak',
        summary: 'İyi korunan bir taş mı var? Önce bekçisinden kurtul.',
        e1: {
          say: 'e5’teki piyonu c6’daki at koruyor. Yani onu öylece alamazsın. Peki o at ortadan kalkarsa ne olur?',
        },
        e2: {
          say: 'Bütün fikir bu: hedefe saldırmak yerine onu savunana yönelirsin. Bekçi gidince hedef kendiliğinden düşer.',
        },
        e3: {
          say: 'İspanyol Açılışı bu yüzden filin b5’e çıkmasıyla başlar: e5’teki piyonu koruyan c6’daki ata saldırır. Bu dolaylı bir tehdittir ve bütün açılışa biçim verir.',
        },
        e4: {
          say: 'Bir rakip taş yolunu kesiyorsa ona yüklenip durma. Onun yerine kendine sor: onu kim koruyor? Ve ona saldır.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Şahlar, alışlar, tehditler',
        summary: 'Kazandıran hamleleri bulan üç soruluk düzen. Her hamleden önce uygula.',
        e1: {
          say: 'Motifleri artık biliyorsun. Zor olan, onları kimsenin seni uyarmadığı bir oyunda görmek. Bunun için üç sözcüklük bir düzen var: **şahlar**, **alışlar**, **tehditler**. Bu sırayla, en zorlayıcı hamleden en azına.',
        },
        e2: {
          say: 'Birinci sözcük: şahlar. Hepsini say, saçma görünenleri bile. Vezirinin üç şahı var: b3’te, d5’te ve d8’de. d8’de alınır. b3’te hiçbir şey kazanmaz. Peki ya d5’te?',
          instruction: 'Bir şey kazandıran şahı çek',
          hint: 'Vezir d5’te g8’deki şahı ve öbür çaprazda a8’deki kaleyi vurur.',
        },
        e3: {
          say: 'Şah kenara çekilmek zorunda kaldı. İkinci sözcük: alışlar. Ne saldırı altında ve korumasız? Kale. O senin.',
          instruction: 'a8’deki kaleyi al',
          hint: 'Vezir çapraz boyunca d5’ten a8’e çıkar.',
        },
        e4: {
          say: 'Yeni konum. Düzeni uygula. Şah var mı? Yok. Alış var mı? O da yok. Geriye üçüncü sözcük kalıyor: tehditler. Aynı anda iki şeye saldıran hamleyi ara. Aynı yatayda yan yana duran siyah fil ile ata bak.',
        },
        e5: {
          say: 'Sıradan bir piyon ikisine de saldırabilir. Hangisi ve nerede?',
          instruction: 'File ve ata bir piyonla saldır',
          hint: 'e4’teki piyon e5’e gider: d6 ve f6’yı vurur, d4’teki piyon da onu korur.',
        },
        e6: {
          say: 'At kaçtı. Fil aynı anda kaçamadı. O senin.',
          instruction: 'd6’daki fili al',
          hint: 'e5’teki piyon çapraz alır, d6’da.',
        },
        e7: {
          say: 'Düzen bu: şahlar, alışlar, tehditler. Önce seninkiler, sonra rakibininkiler. Başta yavaştır. Birkaç hafta sonra iki saniye sürer ve ne kendi çatallarını ne de sana atılanları kaçırırsın.',
        },
      },
      defendre: {
        title: 'Savunma',
        summary: 'Bir taşın mı saldırı altında? Sırayla denenecek dört cevap.',
        e1: {
          say: 'Rakibin bir şey tehdit ediyor. Dört cevabın var: saldıranı almak, hattı kapatmak, kaçmak ya da karşı saldırı. Bu sırayla dene. Burada c2’deki siyah at şahına şah çekiyor ve a1’deki kalene saldırıyor.',
        },
        e2: {
          say: 'İlk soru: saldıranı alabilir misin? Şahın kaçarsa kale düşer. Ama vezirin ata değiyor.',
          instruction: 'Atı al',
          hint: 'd1’deki vezir, c2’deki atın hemen yanında.',
        },
        e3: {
          say: 'İkinci cevap: kapatmak. Siyah kale birinci yatayında sana şah çekiyor. Onu alamazsın ve şahının karesi yok. Araya bir taş koyman gerek.',
          instruction: 'Fili araya, f1’e koy',
          hint: 'd3’teki fil f1’e geri çekilir. Kale onu alırsa şahın kaleyi alır.',
        },
        e4: {
          say: 'Üçüncü cevap: kaçmak. h6’daki piyon g5’teki filine saldırıyor. Piyon bir puan eder: fili korumak anlamsız, değişim sana yine iki puana mal olur. Onu güvene al.',
          instruction: 'Fili güvene al',
          hint: 'Fili geri çek, örneğin h4’e ya da f4’e, ya da f6’daki atla değiş. Ama h6’da değil: g7’deki piyon onu alır.',
        },
        e5: {
          say: 'Dördüncü cevap, en güzeli: karşı saldırı. Siyah vezir a4’teki kalene saldırıyor. Kaleyi oynayabilirsin. Ama önce onunkinden büyük bir tehdit ara: başka bir şeye de saldıran bir şah.',
          instruction: 'Şah çekerek karşı saldır',
          hint: 'At f6’ya atlar: şaha şah çeker ve d7’deki veziri vurur.',
        },
        e6: {
          say: 'Şah, şah çekişle ilgilenmek zorunda kaldı. Vezirin kaleni almaya hiç vakti olmadı. O senin.',
          instruction: 'd7’deki veziri al',
          hint: 'f6’daki at d7’ye atlar.',
        },
        e7: {
          say: 'Sırayı aklında tut: al, kapat, kaç, karşı saldır. En önemlisi de tehdidi inmeden görmek. Bu, önceki dersteki düzenin rakibine çevrilmiş hali: her hamleden önce onun ne yapmak istediğini sor.',
        },
      },
      sacrifice: {
        title: 'Feda',
        summary: 'Daha iyi bir şey için malzeme vermek: zaman, hatlar, çıplak bir şah.',
        e1: {
          say: 'Feda, başka bir şey elde etmek için bilerek malzeme vermektir: bir hat açmak, bir şahı açığa çıkarmak, gelişimde üç tempo kazanmak.',
        },
        e2: {
          say: 'f7’deki klasik feda: fil, siyah şahı sığınağından çıkarmak için kendini verir. Bir piyona karşı üç puan; ama şah tahtanın ortasında kalacak.',
        },
        e3: {
          say: 'Bir fedanın sağlam olup olmadığı nasıl anlaşılır? Kazandığını puanla değil, **hamleyle** say. Rakibin şahını geri getirmek için üç hamle harcamak zorundaysa, taşlarını yaklaştırmak için üç hamlen var demektir.',
        },
        e4: {
          say: 'Yeni başlayanlar için bir ihtiyat kuralı: yalnızca devamını sonuna kadar görüyorsan feda et. Haklı çıkaramadığın bir feda, feda değildir; eksik bir taştır.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — satranç öğren, oyna, geliş',
    ogTitle: 'Le Coup Parfait — satranç, sonunda açıklandı',
    androidApp: 'Android uygulaması',
    privacy: 'Gizlilik politikası',
    deleteAccount: 'Hesabını sil',
    installDesktop: 'Bilgisayara yükle',
    about: 'Hakkında',
    admin: 'Yönetim',
    friends: 'Arkadaşlar',
    analysis: 'Bir oyunu analiz et',
    sharedAnalysis: 'Analiz edilmiş bir oyun',
    listen: 'Programı dinle',
    learn: 'Öğren',
    levelTest: 'Seviye testi',
    tier: 'Kademen',
    principles: 'İlkeler ve kontrol listesi',
    career: 'Kariyer',
    leaderboard: 'Sıralama',
    community: 'Topluluk',
    signIn: 'Giriş',
    correspondence: 'Yazışmalı',
    credits: 'Katkılar ve lisanslar',
    editor: 'Konum düzenleyici',
    train: 'Antrenman',
    study: 'Etüt',
    studies: 'Etütler',
    endgames: 'Oyun sonları',
    glossary: 'Sözlük',
    opponents: 'Yapay rakipler',
    playFriend: 'Birine karşı oyna',
    playLichess: "Lichess'ten birine karşı",
    play: 'Oyna',
    local: 'Aynı ekranda',
    computer: 'Bilgisayara karşı',
    computerDesc: 'Yirmi beş seviye: ilk hamleden büyükustaya.',
    liveGame: 'Canlı oyun',
    lesson: 'Öğretici oyun',
    watch: 'Bir oyun izle',
    watchSomeone: 'Oyun: {pseudo}',
    forgotten: 'Unutulan parola',
    elo: 'Elo hesaplayıcı',
    arbitration: 'Hakemlik notları',
    tools: 'Araçlar',
    draw: 'Kura',
    stakes: 'Açılışlarda asıl mesele',
    openings: 'Açılışlar',
    more: 'Daha fazla',
    settings: 'Tercihler',
    puzzles: 'Problemler',
    rush: 'Puzzle rush',
    duel: 'Bulmaca düellosu',
    reset: 'Yeni şifre',
    stats: 'İstatistikler',
    tournament: 'Turnuva',
    tournaments: 'Turnuvalar',
    computerTournament: 'Bilgisayara karşı turnuva',
    verify: 'Adres onayı',
    vision: 'Tahta görüşü',
    lessonNotFound: 'Ders bulunamadı',
  },

  crash: {
    title: 'Le Coup Parfait başlatılamadı',
    blurb: 'Sorun uygulamanın kendisinde çıktı. Yeniden denemek her şeyi baştan yükler.',
    retry: 'Tekrar dene',
    reference: 'Olay numarası:',
  },

  bits: {
    challengeFrom: '{pseudo} seni oyuna çağırıyor',
    unrecognisedFormat: 'Biçim tanınmadı',
    paste: 'Yapıştır',
    asImage: 'Resim',
    flip: 'Çevir',
    clear: 'Boşalt',
    remove: 'Kaldır',
    toMove: 'Hamle sırası',
    beforeEachMove: 'Her hamleden önce',
    except: 'Şu hariç:',
    syllabus: 'Program',
    refresh: 'Yenile',
    chapter: 'Bölüm',
    undo: 'Geri al',
    options: 'Seçenekler',
    seeMyTier: 'Kadememe bak',
    whichGames: 'Hangi oyunlar gösterilsin',
    watch: 'İzle',
    back: 'Geri',
    startPosition: 'Başlangıç konumu',
    aNameAndPassword: 'bir kullanıcı adı ve bir parola',
    freeNoEmail: 'ücretsiz, e-posta zorunlu değil',
    playArrow: 'Oyna →',
    nextMove: 'Sonraki hamle',
    toEnd: 'Son',
    capturedPieces: 'Alınan taşlar',
    send: 'Gönder',
    goDeeper: 'Derinleş',
    service: 'Hizmet',
    load: 'Yükle',
    mainNav: 'Ana gezinme',
    sections: 'Bölümler',
    needsAccount: 'hesap gerektirir',
    quickNav: 'Hızlı gezinme',
    secondaryLinks: 'Diğer bağlantılar',
    erase: 'Temizle',
    invitation: 'Davet',
    notification: 'Bildirim',
    giveUp: 'Vazgeç',
    reset: 'Sıfırla',
    analyse: 'Analiz',
    goPlay: 'Oynamaya git',
    deadLinkShort: 'Bağlantı kullanılamıyor',
    newRecord: 'Yeni rekor!',
    show: 'Göster',
    hide: 'Gizle',
  },

  rest: {
    boardFixSquares: 'Tahtada düzeltilecekler: {cases}.',
    doorLearn: 'Satrancı sıfırdan öğren',
    doorAnalyse: 'Bir oyunu analiz et',
    doorComputer: 'Bilgisayara karşı oyna',
    createAccount: 'Hesap oluştur',
    community: 'Topluluk',
    communityIntro:
      'Diğer oyuncular ve onlarla yaptıkların: kendini karşılaştır, buluşun ve oyunlarının tarzın hakkında ne dediğine bak.',
    leaderboardBlurb:
      'Burada kim, hangi seviyede oynuyor. Her tempo için ayrı sıralama var, problemler ayrı sayılır.',
    friendsBlurb:
      'Adres defterin: kim çevrimiçi, kim meydan okudu ve henüz hesabı olmayanlar için davet bağlantısı.',
    statsBlurb:
      'Oyunlarının tarzın hakkında dedikleri: en az puan aldığın açılış, sana uyan tempo, kötü oynadığın saat.',
    serverDown: 'Sunucuya ulaşılamıyor.',
    changeAvatar: 'Avatarı değiştir',
    pickAvatar: 'Avatar seç',
    yourAvatar: 'Avatarın',
    subscribeFailed: 'Abonelik kaydedilemedi.',
    browserRefused: 'Tarayıcı aboneliği reddetti.',
    settingNotSaved: 'Ayar kaydedilmedi.',
    sendFailed: 'Gönderilemedi.',
    requestFailed: 'İstek başarısız oldu.',
    replayAnswer: 'Yanıtı yeniden dinle',
    askPlaceholder: 'Sorunu yaz…',
    askAboutPosition: 'Bu konum hakkında sorunu sor',
    driverChessnutUsb: 'Kablolu Chessnut',
    driverChessnutUsbModels: 'Air, Air+, Pro (deneysel)',
    driverMillenniumUsb: 'Kablolu Millennium',
    driverMillenniumUsbModels: 'USB üzerinden ChessLink',
    driverPegasusModels: 'varlık algılama, LED’li',
    driverDgtModels: 'e-Board, Smart Board, USB-C (LED’siz)',
    noBluetooth: 'Bu tarayıcı Bluetooth’u desteklemiyor.',
    noHid: 'Bu tarayıcı WebHID’i desteklemiyor.',
    noSerial: 'Bu tarayıcı Web Serial’i desteklemiyor.',
    noStreams: 'Seri bağlantı noktası okuma da yazma da sunmuyor.',
    connectFailed: 'Bağlanılamıyor.',
    gattFailed: 'GATT bağlantısı kurulamadı.',
    noCardChosen: 'Tahta seçilmedi.',
    cardDisconnected: 'Tahtanın bağlantısı kesildi.',
    cardDisconnectedWhy: 'Tahtanın bağlantısı kesildi: {raison}',
    boardMismatch: 'Tahta oyunla uyuşmuyor. Taşları yerine koy.',
    levelBeginner: 'Başlangıç',
    levelIntermediate: 'Orta',
    levelAdvanced: 'İleri',
    copyPosition: 'Konumu kopyala (Ctrl+Shift+C)',
    positionCopied: 'Konum kopyalandı',
    copyFailed: 'Kopyalanamıyor',
    clipboardRefused: 'Tarayıcı panoya erişime izin vermedi.',
    searchPlayer: 'Oyuncu ara…',
    searchPlayerAria: 'Dizinde oyuncu ara',
    nobodyByThatName: 'Dizinde bu adda kimse yok.',
    whiteToMove: 'Hamle sırası beyazda',
    blackToMove: 'Hamle sırası siyahta',
    whiteFlagged: 'Süre bitti: beyazın bayrağı düştü.',
    blackFlagged: 'Süre bitti: siyahın bayrağı düştü.',
    promotionChoice: 'Terfi taşı seçimi',
    chapterDone: 'Bölüm tamamlandı',
    wellPlayed: 'İyi oynadın',
    hideOpening: 'Açılış adını gizle',
    hideOpeningTitle: 'Gizle (ayarlardan yeniden açılabilir)',
    won: 'kazanıldı',
    lost: 'kaybedildi',
    drawn: 'berabere',
    noResult: 'sonuç yok',
    white: 'Beyaz',
    black: 'Siyah',
    rowStart: 'Sıranın başını gör',
    rowNext: 'Sıranın devamını gör',
    maiaDown: 'Maia’ya ulaşılamıyor.',
    engineCouldntPlay: 'Motor oynayamadı. Yeniden dene veya sayfayı yenile.',
    unreadableResponse: 'Sağlayıcıdan okunamayan yanıt.',
    noStream: 'Sağlayıcı veri akışı göndermedi.',
    evalOverTime: 'Oyun boyunca değerlendirmenin seyri',
    previousMove: 'Önceki hamle',
    seeYouSoon: 'Görüşürüz!',
    installApp: 'Uygulamayı yükle',
    theOpponent: 'rakip',
    theComputer: 'bilgisayar',
    justNow: 'az önce',
    liveServerDown: 'Oyun sunucusuna ulaşılamıyor. Bu arada bilgisayara karşı oyna.',
    explorer: 'Gezgin',
    openingExplorer: 'Açılış gezgini',
    computerTournament: 'Bilgisayara karşı turnuva',
    today: 'bugün,',
    ratingCurveAria: '{categorie} puanı: başlangıçta {depart}, bugün {arrivee}, {parties} oyunda.',
    askEngineConfirm:
      'Motordan en iyi hamle istensin mi?\n\nRakibine oyun sohbetinde haber verilecek.',
  },

  catalog: {
    setStauntonHint: '1849’dan beri turnuva standardı.',
    setMeridaHint: 'Net çizgiler, küçükken de çok okunaklı.',
    setAlphaHint: 'Dolu siluetler, fazla ayrıntı yok.',
    setChessnutHint: 'Sade ve çağdaş.',
    setFantasy: 'Fantezi',
    setFantasyHint: 'Yontulmuş hacimler, yumuşak gölgeler.',
    setCeltic: 'Kelt',
    setCelticHint: 'Örgüler ve oyma çizgiler.',
    setSpatial: 'Uzay',
    setSpatialHint: 'Perspektifli, gelecekten biçimler.',
    setRhosHint: 'Düz renkler, kamu malı.',
    setPixelHint: '8 bitlik tahtalara bir selam.',
    setLetter: 'Harfler',
    setLetterHint: 'Yalnızca baş harfler: en yüksek okunaklılık.',
    boardAurore: 'Kutup ışığı',
    boardNoyer: 'Ceviz',
    boardMarbre: 'Mermer',
    boardArdoise: 'Arduvaz',
    boardMousse: 'Yosun',
    boardPapier: 'Kâğıt',
    boardNeon: 'Neon',
    boardSepia: 'Sepya',
    matIvory: 'Fildişi',
    matMarble: 'Mermer',
    matGlass: 'Cam',
    colClassic: 'Fildişi ve abanoz',
    colClassicHint: 'Gerçek bir turnuva takımının renkleri.',
    colPure: 'Beyaz ve siyah',
    colPureHint: 'En yüksek karşıtlık, hiç belirsizlik yok.',
    colWood: 'Akçaağaç ve ceviz',
    colWoodHint: 'İki ağaç, sıcak tonlar.',
    colMarble: 'Mermer',
    colMarbleHint: 'Soğuk ve taşsı.',
    colTheme: 'Temaya uy',
    colThemeHint: 'Taşlar tahtanın renklerini alır.',
    colCustom: 'Özel',
    colCustomHint: 'İki rengi de sen seç.',
    careerGate: 'Kariyer için hesap gerekir',
    careerGateWhy:
      'On iki bölüm ve saklanan bir ilerleme: sekme kapanınca kaybolsa anlamı kalmazdı.',
    careerGain1: 'Yıldızların, rütben ve başarıların saklanır',
    careerGain2: 'Her cihazda kaldığın yerden devam',
    careerGain3: 'Gerçek seviyene göre rakip, bölüm bölüm',
    tourneyGate: 'Turnuvalar için hesap gerekir',
    tourneyGateWhy:
      'Arena oyuncuları birkaç tur boyunca eşleştirir: oyunlar arasında seni bulabilmeli.',
    tourneyGain1: 'Arena açıp başka oyuncuları kaydetmek',
    tourneyGain2: 'Turdan tura süren bir sıralama',
    tourneyGain3: 'Bilgisayara karşı tek kişilik turnuvalar, tablosuyla',
    friendsGate: 'Arkadaş listesi için hesap gerekir',
    friendsGateWhy: 'Arkadaşlar birbirini kullanıcı adıyla bulur: bir adın olmalı.',
    friendsGain1: 'Bağlantı olmadan tek tıkla meydan okumak',
    friendsGain2: 'Kim çevrimiçi, kim hamleni bekliyor görmek',
    friendsGain3: 'Adına bir davet bağlantısı',
    corrGate: 'Yazışmalı oyun için hesap gerekir',
    corrGateWhy:
      'Günlerce süren bir oyun her dönüşünde seni tanımalı, yoksa kapanan ilk sekmeyle kaybolur.',
    corrGain1: 'Kendi temponda birkaç oyun birden',
    corrGain2: 'Sıranın nerede sende olduğunu söyleyen bir sayaç',
    corrGain3: 'İki hamle arasında hiçbir şeyi açık bırakmak yok',
    statsGate: 'İstatistikler için hesap gerekir',
    statsGateWhy: 'Kayıtlı oyunlarından hesaplanır: hesap yoksa hiçbir oyun kimsenin değildir.',
    statsGain1: 'Oyun oyun isabetin ve tahmini Elo’n',
    statsGain2: 'En çok oynadığın açılışlar ve sonuçları',
    statsGain3: 'Oyunun sana en çok puan kaybettiren evresi',
    studiesGate: 'Etütler için hesap gerekir',
    studiesGateWhy:
      'Etüt senindir ve oturumlar arasında yeniden bulunur: kimin olduğunu bilmek gerekir.',
    studiesGain1: 'Notlu konumlar, saklanır ve sürdürülür',
    studiesGain2: 'Varyantların yorumlarıyla saklanır',
    dailyGate: 'Günün meydan okuması için hesap gerekir',
    dailyGateWhy: 'Herkese aynı konum, günde bir kez: bu bir seridir ve seri zaman içinde sayılır.',
    dailyGain1: 'Art arda günlerin ve rekorun',
    dailyGain2: 'Günün hedefleri ve puanları',
    dailyGain3: 'Sıradan problemler serbest ve sınırsız kalır',
  },

  announce: {
    fromTeam: 'Ekipten bir not',
    forYou: 'Sana mesaj',
    signed: '{auteur} gönderdi',
    dismiss: 'Bu mesajı kapat',
  },

  admin: {
    title: 'Yönetim',
    tabTools: 'Araçlar',
    halfMovesGames: '{n} oyun',
    announceSend: 'Gönder',
    notFound: 'Bu sayfa yok',
    tryAgain: 'Birazdan yeniden dene.',
    serverDown: 'Sunucuya ulaşılamıyor.',
    modeComputer: 'Bilgisayara karşı',
    modeTournament: 'Turnuva',
    modeCorrespondence: 'Yazışmalı',
    paceRapid: 'Hızlı',
    paceClassical: 'Klasik',
    puzzles: 'Problemler',
    statusCheckmate: 'Şah mat',
    statusResign: 'Terk',
    statusTimeout: 'Süre bitti',
    statusStalemate: 'Pat',
    filterAll: 'Tümü',
    filterOnline: 'Çevrimiçi',
    actionImpossible: 'İşlem yapılamıyor.',
    search: 'Ara',
    online: 'çevrimiçi',
    gamesCount: '{n} oyun',
    password: 'Parola',
    onlineMeasure: 'Çevrimiçi',
    toFix: 'Düzeltilecek',
    recentGames: 'Son oyunlar',
    white: 'Beyaz',
    black: 'Siyah',
    deleteGame: 'Bu oyunu sil',
  },

  parts: {
    avatarChess: 'Satranç',
    avatarChessHint: 'Konudan ayrılmamak için oyunun taşları.',
    avatarAnimals: 'Hayvanlar',
    avatarAnimalsHint: 'Küçükken en kolay tanınanlar.',
    avatarCreatures: 'Yaratıklar',
    avatarCreaturesHint: 'Hayali olanı sevenler için.',
    avatarNature: 'Doğa',
    avatarNatureHint: 'Sade, okunaklı, iddiasız.',
    avatarObjects: 'Eşyalar',
    avatarObjectsHint: 'Maskotsuz, biraz karakter.',
    checkmate: 'Şah mat',
    gains: '{n} puan kazandırır',
    gainsOne: '{n} puan kazandırır',
    loses: '{n} puan kaybettirir',
    losesOne: '{n} puan kaybettirir',
    evenTrade: 'Eşit değişim',
    safeSquare: 'Güvenli kare',
    withCheck: ' · şah',
    defaultVoice: 'varsayılan ses',
    systemDefaultVoice: 'sistemin varsayılan sesi',
    neuralDown: 'Nöral ses sunucusu yanıt vermiyor.',
    engineSlow: 'Motorun başlaması çok uzun sürüyor.',
    engineStopped: 'Motor durdu',
    engineNotStarted: 'Motor başlatılmadı',
    analysisCancelled: 'Analiz iptal edildi',
    positionRejected: 'Geçersiz konum: motor bunu analiz edemiyor.',
    iaUnreadable: 'Sağlayıcıdan okunamayan yanıt.',
    iaNoStream: 'Sağlayıcı veri akışı göndermedi.',
    loading3d: '3D yükleniyor…',
    iaModelUnavailable: 'Bu model anahtarın için kullanılamıyor. Listeden başka birini seç.',
    iaKeyRefused: 'Anahtarın reddedildi. Ayarlardan kontrol et.',
    iaOutOfCredit: 'Bu sağlayıcıdaki kredin tükendi.',
    iaNoSuchModel: 'Bu sağlayıcıda böyle bir model yok. Başka birini seç.',
    iaTooMany: 'Art arda çok fazla istek. Birkaç saniye bekle.',
    iaUnreachable:
      'Hizmete ulaşılamıyor. Kendi bilgisayarında çalışıyorsa web sayfalarına yanıt vermesine izin ver (Ollama için OLLAMA_ORIGINS değişkeni).',
    iaTimeout: 'Sağlayıcının yanıtı çok uzun sürdü.',
    iaPickModel: 'Önce bir model seç.',
    iaEnterKey: 'Önce anahtarını gir.',
    iaServerError: 'Sağlayıcı sorun yaşıyor (hata {code}). Biraz sonra yeniden dene.',
    iaNoProvider: 'Ayarlı sağlayıcı yok.',
  },

  common: {
    readMore: 'Devamını oku',
    moveNumber: 'Hamle {n}',
    moveNumberLower: 'hamle {n}',
    by: 'yazan: {nom}',
    assistant: 'Asistan',
    evaluation: 'Değerlendirme: {valeur}',
    minutes: '{n} dk',
    minutesPlusSeconds: '{min} dk + {s} sn',
    seconds: '{n} sn',
    gamesShort: '{n} o.',
    white: 'Beyaz',
    black: 'Siyah',
    bullet: 'Bullet',
    blitz: 'Yıldırım',
    rapid: 'Hızlı',
    classical: 'Klasik',
    correspondence: 'Yazışmalı',
    puzzle: 'Problemler',
    versus: 'rakip: {nom}',
    loading: 'Yükleniyor…',
    error: 'Hata',
    retry: 'Tekrar dene',
    cancel: 'Vazgeç',
    confirm: 'Onayla',
    close: 'Kapat',
    save: 'Kaydet',
    back: 'Geri',
    next: 'İleri',
    previous: 'Önceki',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    share: 'Paylaş',
    yes: 'Evet',
    no: 'Hayır',
    of: '/',
    you: 'Sen',
    computer: 'Bilgisayar',
    guest: 'Konuk',
    anonymous: 'Anonim',
  },
}
