/**
 * Bahasa Indonesia — l'indonésien.
 *
 * Traduction en cours : le menu, l'accueil, les réglages, l'inscription et la
 * partie. Le reste remonte à l'anglais, clé par clé ; `check:langues` mesure
 * ce qui manque.
 *
 * Les phrases qui portent un nombre évitent l'accord (« coups : {n} ») dans les
 * langues à plusieurs pluriels : `t()` ne choisit pas de forme plurielle.
 */

import type { Traduction } from '../dictionary.ts'

export const id: Traduction = {
  nav: {
    today: 'Hari ini',
    me: 'Aku',
    everything: 'Semua yang lain',
    everythingHint: 'Seluruh aplikasi, diurutkan menurut yang ingin kamu lakukan',
    restOfSection: 'Lainnya di bagian {rubrique}',
    home: 'Beranda',
    play: 'Main',
    career: 'Karier',
    careerHint: 'Dua belas bab, dari langkah pertama hingga kemenangan telak pertama',
    puzzles: 'Teka-teki',
    openings: 'Pembukaan',
    endgames: 'Permainan akhir',
    analysis: 'Analisis',
    vision: 'Visi papan',
    glossary: 'Glosarium',
    glossaryIntro:
      '{n} istilah dijelaskan dengan kata sederhana: aturan, materi, fase partai, dan pola yang bisa dikenali serta dinamai pelatih di partaimu. {illustres} di antaranya tampil di papan: namanya bertanda titik. Pengeras suara di kanan setiap kata membacakan penjelasannya.',
    famRegles: 'Aturan',
    famPieces: 'Buah catur dan materi',
    famPhases: 'Fase permainan',
    famEvaluation: 'Evaluasi dan permainan',
    famMotifs: 'Motif taktik',
    leaderboard: 'Papan peringkat',
    friends: 'Teman',
    editor: 'Editor',
    studies: 'Studi',
    settings: 'Pengaturan',
    signIn: 'Masuk',
    signUp: 'Buat akun',
    signOut: 'Keluar',
    menu: 'Menu',
    community: 'Komunitas',
    tools: 'Alat',
    more: 'Lainnya',
    moreHint: 'Komunitas, alat, akun, dan pengaturan',
    account: 'Akun',
    about: 'Tentang',
    credits: 'Kredit & lisensi',
    installDesktop: 'Pasang di komputer',
    privacy: 'Privasi',
    admin: 'Administrasi',
    updatesAvailable: '{n} pembaruan tersedia',
    vsComputer: 'Melawan komputer',
    vsFriend: 'Melawan seseorang',
    lichess: 'Melawan pemain Lichess',
    localGame: 'Berdua di layar ini',
    correspondence: 'Catur korespondensiku',
    tournaments: 'Turnamen',
    watch: 'Tonton partai',
    lessons: 'Pelajaran terpandu',
    palier: 'Levelmu',
    principes: 'Prinsip dan daftar periksa',
    puzzleRush: 'Puzzle rush',
    dailyChallenge: 'Tantangan harian',
    analyseGame: 'Analisis partai',
    stats: 'Statistik',
    myProfile: 'Profilku',
    clock: 'Jam catur',
    eloCalculator: 'Kalkulator Elo',
    draw: 'Undian',
    arbiter: 'Panduan wasit',
    vsComputerHint: '20 level, 7 kepribadian',
    vsFriendHint: 'tautan, atau beberapa hari per langkah',
    lichessHint: 'lawan sungguhan, kapan saja',
    localGameHint: 'dua pemain, satu perangkat',
    clockHint: 'jam untuk partaimu di papan sungguhan',
    eloCalculatorHint: 'untung atau rugimu dari sebuah turnamen',
    drawHint: 'warna, pasangan, urutan',
    arbiterHint: 'aturan yang sering diperdebatkan, dalam satu halaman',
    correspondenceHint: 'partai yang menunggumu',
    tournamentsHint: 'arena: masuk dan keluar sesukamu',
    leaderboardHint: 'siapa yang bermain di sini, dan seberapa hebat',
    friendsHint: 'kontakmu dan tantangan yang diterima',
    statsHint: 'apa kata partaimu tentang dirimu',
    watchHint: 'partai yang sedang berlangsung',
    lessonsHint: '{n} pelajaran, dari nol hingga punya repertoar',
    palierHint: 'yang membuatmu kehilangan poin di levelmu',
    principesHint: 'daftar periksa sebelum setiap langkah, dan prinsipnya',
    openingsHint: '3.810 pembukaan bernama',
    endgamesHint: '3.568 posisi terurut',
    visionHint: 'sebut nama petak dalam sekejap',
    glossaryHint: 'istilah yang dijelaskan',
    puzzlesHint: 'taktik sesuai levelmu',
    puzzleRushHint: 'sebanyak mungkin, melawan waktu',
    puzzleDuel: 'Duel teka-teki',
    puzzleDuelHint: 'melawan teman, dalam tiga menit',
    dailyChallengeHint: 'posisi yang sama untuk semua',
    analyseGameHint: 'langkah demi langkah, beserta alasannya',
    studiesHint: 'posisi beranotasimu',
    editorHint: 'susun sebuah posisi',
    levelTest: 'Tes level',
    levelTestHint: 'enam menit untuk tahu posisimu',
    firstWin: 'Kemenangan pertama',
    firstWinHint: 'buah catur dan skakmat, sambil bermain',
    progress: 'Berkembang',
    listen: 'Dengarkan programnya',
    listenHint: 'pelajaran yang dibacakan',
    groupLearn: 'Belajar',
    groupTrain: 'Berlatih',
    groupReference: 'Referensi',
  },

  home: {
    statsLevels: 'level lawan, dari {min} hingga {max} Elo',
    statsTablebase: 'buah: permainan akhir terpecahkan sempurna',
    heroSubtitle:
      'Mesin yang tidak hanya memberi tahu langkahnya, tetapi juga **alasannya**. Suara yang memandumu. Dan gratis, selamanya.',
    badge: '100% gratis · kode terbuka · tanpa iklan',
    heroTitleTop: 'Catur,',
    heroTitleBottom: 'akhirnya dijelaskan.',
    noSignup: 'Tak perlu mendaftar untuk bermain atau belajar.',
    accountBefore: 'Akun —',
    accountLink: 'gratis, nama pengguna dan kata sandi',
    accountAfter:
      '— menambahkan tantangan harian, rentetan harimu, rating per kontrol waktu, dan riwayat partaimu.',
    goFurther: 'Melangkah lebih jauh',
    statsPuzzles: 'teka-teki tersedia',
    statsOpenings: 'pembukaan dalam katalog',
    startTitle: 'Mulai dari mana?',
    discoverTitle: 'Aku baru mengenal catur',
    discoverHint: 'Pelajaran pertama · {lecon} · {minutes} mnt',
    discoverWin: 'Menangkan partai pertamamu',
    resumeTitle: 'Lanjut dari tempat terakhir',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: 'Aku sudah bisa bermain',
    knowHint: 'Tes level · {n} posisi',
    playTitle: 'Aku hanya ingin bermain',
    playHint: 'Melawan komputer · {n} level · tanpa akun',
    catalogTitle: 'Cukup untuk berkembang bertahun-tahun',
    dailyNeedsAccount: 'Perlu akun gratis — akun itu menyimpan rentetan harimu',
  },

  colonne: {
    metaTitle: 'Hari ini',
    metaDesc: 'Delapan latihan singkat sesuai levelmu. Di akhir, pionmu menjadi menteri.',
    avance: '{n} dari {total} petak',
    debutTitre: 'Delapan petak.',
    debutPhrase: 'Di akhir, pionmu menjadi menteri.',
    resteTitre: 'Tinggal {n} petak.',
    resteTitreUne: 'Tinggal satu petak.',
    restePhrase: 'Lalu pionmu menjadi menteri.',
    finiTitre: 'Menteri!',
    finiPhrase: 'Lajur berikutnya menunggumu besok.',
    commencer: 'Mulai',
    continuer: 'Lanjut',
    encore: 'Satu lajur lagi',
    jouerPartie: 'Main satu partai',
    choisir: 'Pilih sendiri',
    aide: 'Bantu aku',
    aideCoup: 'Tunjukkan langkahnya',
    juste: 'Itu dia.',
    justeMat: 'Skakmat.',
    rate: 'Bukan yang itu. Cari lagi.',
    suite: 'Bagus. Lalu sekarang?',
    serie: '{n} hari beruntun.',
    serieUne: 'Hari pertama rentetanmu.',
    visiteurTitre: 'Catur, delapan petak sehari.',
    visiteurPhrase: 'Belum bisa bermain? Kemenangan pertamamu tinggal lima menit lagi.',
    visiteurDebuter: 'Ayo mulai',
    visiteurReprendre: 'Lanjut dari tempat terakhir',
    visiteurSait: 'Aku sudah bisa bermain',
    q: {
      mat: 'Temukan jalan menuju mat.',
      matUn: 'Mat satu langkah.',
      matDeux: 'Mat dua langkah.',
      prise: 'Apa yang bisa kamu makan?',
      dame: 'Pionmu bisa menjadi menteri.',
      roque: 'Amankan rajamu: lakukan rokade.',
      passant: 'Makan pion itu dengan en passant.',
      double: 'Serang dua hal sekaligus.',
      clouage: 'Pin kuda di depan menterinya.',
      decouverte: 'Gerakkan satu buah, buah lain memberi skak.',
      parade: 'Skak! Tutup jalannya.',
      saut: 'Lompati dengan kudamu.',
      centre: 'Kuasai pusat dengan pion.',
      sortie: 'Keluarkan gajahmu.',
      gagnant: 'Temukan langkah terbaik.',
      erreur: 'Langkah ini pernah terlewat. Lalu sekarang?',
    },
  },

  ecrans: {
    quetes: 'Teka-teki dan misi harian',
    theme: 'Partai bertema',
    apprendre: 'Belajar',
    lecons: 'Pelajaran',
    programme: 'Program',
    principes: 'Prinsip',
    lexique: 'Glosarium',
    puzzles: 'Teka-teki',
    monNiveau: 'Sesuai levelku',
    defi: 'Teka-teki harian',
    rush: 'Melawan waktu',
    duel: 'Duel',
    vision: 'Mengenali petak',
    ouvertures: 'Pembukaan',
    explorer: 'Jelajahi',
    reviser: 'Latih milikku',
    idees: 'Gagasannya',
    finales: 'Permainan akhir',
    carriere: 'Karier',
    quelquun: 'Dengan seseorang',
    unAmi: 'Teman',
    surLichess: 'Di Lichess',
    correspondance: 'Korespondensi',
    memeEcran: 'Di layar ini',
    tournois: 'Turnamen',
    arenes: 'Arena',
    enDirect: 'Partai langsung',
    progres: 'Kemajuanku',
    palier: 'Tingkatku',
    erreurs: 'Kesalahanku',
    coach: 'Pelatihku',
    chiffres: 'Angka-angkaku',
    analyse: 'Analisis',
    unePartie: 'Satu partai',
    unePosition: 'Satu posisi',
    etudes: 'Studi saya',
    amis: 'Teman',
    mesAmis: 'Temanku',
    classement: 'Papan peringkat',
    pendule: 'Jam catur',
  },

  moi: {
    chercher: 'Cari di aplikasi',
    rien: 'Tak ada yang bernama itu.',
    title: 'Aku',
    metaDesc: 'Hari, level, partai, dan temanmu.',
    visiteur: 'Kamu',
    jours: '{n} hari terakhirmu',
    joursFaits: 'Bermain {faits} dari {n} hari',
    legende: 'Pion: kamu bermain. Menteri: lajurmu selesai.',
    compte: 'Buat akun untuk menyimpan hari dan partaimu.',
    creer: 'Buat akun',
    parties: 'Partaiku',
    erreurs: 'Kesalahanku untuk diulang',
    amis: 'Temanku',
    chiffres: 'Angka-angkaku',
    analyser: 'Analisis partai',
    reste: 'Semua yang lain',
    reglages: 'Pengaturan',
  },

  jouerNu: {
    niveauSur: 'Level {n} dari {total}',
    moinsFort: 'Lebih lemah',
    plusFort: 'Lebih kuat',
    sansPendule: 'Tanpa jam',
    minutes: '{n} mnt',
    pendule: 'Jam catur',
    jouer: 'Main',
    quelquun: 'Bermain dengan seseorang',
    reprendre: 'Lanjutkan partaiku',
    regler: 'Pilih warna, bantuan…',
    autres: 'Cara bermain lainnya',
  },

  debut: {
    accueilTitre: 'Menangkan partai pertamamu.',
    accueilPhrase: 'Belum pernah bermain? Sempurna. Kita mulai bersama.',
    commencer: 'Ayo mulai',
    saitDeja: 'Aku sudah bisa bermain',
    chemin: 'Langkah {n} / {total}',
    etoiles: 'Bintang yang harus diambil: {cases}',
    montre: 'Tunjukkan',
    bravo: 'Hebat!',
    pat: 'Rajanya akan terjepit tanpa diserang: remis. Coba yang lain.',
    tourPerdue: 'Hati-hati, rajanya akan memakan bentengmu. Coba yang lain.',
    pasMat: 'Belum: ia masih bisa lolos. Coba yang lain.',
    finTitre: 'Skakmat!',
    finPhrase: 'Kemenangan pertama.',
    vraiePartie: 'Mainkan partai penuh',
    lecons: 'Lihat pelajaran',
    recommencer: 'Mulai lagi',
    tour: {
      titre: 'Benteng',
      phrase: 'Ia berjalan lurus. Ambil bintangnya!',
    },
    fou: {
      titre: 'Gajah',
      phrase: 'Ia meluncur secara diagonal.',
    },
    dame: {
      titre: 'Menteri',
      phrase: 'Lurus atau diagonal: yang terkuat dari semuanya.',
    },
    cavalier: {
      titre: 'Kuda',
      phrase: 'Ia melompat: dua petak, lalu satu ke samping.',
    },
    roi: {
      titre: 'Raja',
      phrase: 'Satu petak setiap kali. Ia harus dilindungi.',
    },
    pion: {
      titre: 'Pion',
      phrase: 'Ia maju lurus dan memakan secara diagonal. Di akhir, ia menjadi menteri!',
    },
    mat: {
      titre: 'Skakmat',
      phrase: 'Satu benteng menutup jalan raja. Serang dengan yang lain!',
    },
    victoire: {
      titre: 'Giliranmu',
      phrase: 'Tinggal rajanya. Desak ke tepi, benteng demi benteng.',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · no. {niveau}',
  },

  credits: {
    title: 'Kredit & lisensi',
    engines: 'Mesin dan aturan',
    datasets: 'Data',
    assets: 'Grafis dan suara',
    libraries: 'Pustaka',
    intro:
      'Le Coup Parfait tak akan ada tanpa karya bebas orang lain. Semua di bawah ini dipakai sesuai lisensinya, dan halaman ini bagian darinya: beberapa lisensi jelas mewajibkan pencantuman nama.',
    licenceTitle: 'Lisensi Le Coup Parfait',
    licenceBefore: 'Le Coup Parfait diterbitkan di bawah',
    licenceStrong: 'GNU Affero General Public License v3 atau yang lebih baru',
    licenceAfter:
      '. Pilihan ini bukan kebetulan: Stockfish berlisensi GPL, dan setiap karya yang memuatnya harus memakai lisensi yang selaras. AGPL menambahkan syarat penentu bagi layanan daring: siapa pun yang menjalankan versi ubahan wajib menerbitkan kode sumbernya.',
    licenceConcretely:
      'Praktisnya: kamu boleh memakai, mengubah, menjalankannya untuk teman, dan menyebarkannya. Satu-satunya kewajiban: biarkan orang berikutnya melakukan hal yang sama.',
    nonCommercialBefore: 'Set buah catur berlisensi',
    nonCommercialAfter:
      '(nonkomersial) sengaja tidak dimasukkan, seindah apa pun: syaratnya akan membuat penyebaran bebas mustahil.',
    moreAboutProject: 'Selengkapnya tentang proyek',
    by: 'oleh {auteur}',
    librariesCount: '{n} pustaka yang tertanam di aplikasi.',
  },

  play: {
    title: 'Main',
    vsComputer: 'Melawan komputer',
    vsComputerBlurb: 'Lawan terkalibrasi, dari langkah pertama hingga grandmaster.',
    vsFriend: 'Melawan seseorang',
    vsFriendBlurb: 'Buat tautan, kirimkan, partai dimulai.',
    localGame: 'Layar yang sama',
    localBlurb: 'Dua pemain, satu perangkat.',
    watchGame: 'Tonton partai',
    watchBlurb: 'Ikuti partai yang berlangsung, langkah demi langkah.',
    correspondence: 'Korespondensi',
    correspondenceShort: 'satu langkah saat sempat, selama beberapa hari',
    correspondenceBlurb: 'Satu langkah saat sempat, selama beberapa hari.',
    arena: 'Arena',
    arenaBlurb: 'Turnamen yang bisa kamu masuki dan tinggalkan sesukamu.',
    lobbyIntro:
      'Melawan mesin untuk berlatih sesuai iramamu, melawan teman untuk bersenang-senang, atau berdua di satu layar.',
    vsComputerDetail: '20 level · 7 kepribadian · dari 100 hingga 3200 Elo',
    vsFriendDetail: 'Dari 15 detik hingga 14 hari per langkah · tautan atau teman',
    correspondenceDetail: 'Satu langkah saat sempat · 1 hingga 14 hari per langkah',
    localDetail: 'Papan berputar setiap langkah jika kamu mau',
    arenaDetail: 'Datang kapan saja, pergi kapan saja',
    watchDetail: 'Partai yang berlangsung, langkah demi langkah',
    opponentsHint:
      'Masing-masing benar-benar bermain berbeda: saat memilih langkah, ia condong ke hal yang disukainya.',
    allPortraits: 'Semua potret',
    white: 'Putih',
    black: 'Hitam',
    timeControl: 'Kontrol waktu',
    start: 'Mulai partai',
  },

  computer: {
    back: 'Kembali ke pilihan mode',
    intro: '{n} level, {p} kepribadian. Pilih lawan yang sedikit di atasmu.',
    badFen: 'Posisi ini tidak bisa dimainkan.',
    badFenHint:
      'Mungkin ada raja yang hilang, atau satu pihak sudah kena skak. Partai mulai seperti biasa.',
    resume: 'Ada partaimu yang sedang berlangsung',
    resumeDetail:
      'Melawan {moteur}, level {niveau} · {couleur} · {coups} setengah langkah, {depuis}.',
    forget: 'Lupakan',
    step1: 'Siapa lawanmu?',
    opponentGroup: 'Lawan',
    noneBeaten:
      'Belum ada level yang dikalahkan. Mulailah dari yang pertama — ia belajar bersamamu.',
    bestBeaten: 'Level tertinggi yang dikalahkan:',
    winsOf: '{victoires} kemenangan dari {parties} partai.',
    oneWinOf: '{victoires} kemenangan dari {parties} partai.',
    nextToBeat: 'Hadapi level {niveau}, target berikutnya',
    playStyle: 'Gaya bermain',
    styleHuman: 'Manusia (Maia)',
    styleHumanHint: 'Jaringan yang dilatih dengan jutaan partai nyata',
    styleEngine: 'Mesin (Stockfish)',
    styleEngineHint: 'Terkuat di dunia, dibatasi ke level pilihanmu',
    styleHumanNote: 'Maia salah seperti orang memang salah di level itu.',
    styleEngineNote: 'Stockfish bermain akurat, lalu tiba-tiba membuat langkah lemah.',
    styleOutOfRange:
      'Maia belajar dari partai manusia antara {min} dan {max} Elo dan tidak bermain di luar itu: di level {niveau}, Stockfish yang bermain. Untuk melawan Maia, pilih level antara {premier} dan {dernier}.',
    step2: 'Warnamu dan kontrol waktu',
    yourColour: 'Warnamu',
    colour: 'Warna',
    whiteStarts: 'Putih melangkah dulu. Untuk belajar, bergantianlah.',
    randomColour: 'Warna acak',
    step3: 'Selama partai',
    ratedNeedsAccount: 'Perlu akun: di sanalah rating disimpan.',
    ratedHint:
      'Hasilnya memperbarui ratingmu di kontrol waktu ini. Sebagai gantinya: tanpa batal langkah, tanpa petunjuk, tanpa komentar.',
    commentaryEach: 'Komentari setiap langkah',
    commentaryRated: 'Tidak tersedia di partai berating: komentar menunjukkan langkah terbaik.',
    commentaryHint:
      'Nilai langkahmu, pilihan terbaik dan alasannya, dibacakan. Disarankan untuk pemula.',
    commentaryOpponent: 'Komentari lawan juga',
    commentaryOpponentHint:
      'Komentar dua kali lebih banyak. Lebih untuk membedah partai daripada memainkannya.',
    summaryRated: 'partai berating',
    summaryCoach: 'pelatih aktif',
    summaryPlain: 'tanpa komentar',
    engineLoading: 'Memuat mesin…',
    thinking: 'berpikir…',
    engineLevel: 'Level {niveau}',
    backToGame: 'Kembali ke partai',
    continuePlays: 'Lanjut — giliran {adversaire}',
    reviewingGame: 'Kamu sedang meninjau partai. Tidak ada yang dihapus.',
    reviewingMove: 'Kamu sedang meninjau partai — langkah {coup}. Tidak ada yang dihapus.',
    shouldHavePlayed:
      'Seharusnya {conseille}, bukan {joue} — panah biru menunjukkan langkah itu di posisi sebelumnya, bukan langkah untuk sekarang.',
    enginePreferred:
      'Langkahmu baik. Mesin sedikit lebih menyukai {conseille} — panah biru menunjukkannya di posisi sebelumnya, bukan sebagai langkah untuk sekarang.',
    gameOptions: 'Opsi partai',
    yourMove: 'Langkahmu',
    advisedMove: 'Langkah yang disarankan (no. {rang})',
    evaluation: 'Evaluasi: {score}.',
    expectedLine: 'Kelanjutan yang diharapkan: {coups}.',
    engineTop: 'Mesin menempatkannya di urutan pertama pada kedalaman ini.',
    hintFailed: 'Petunjuk tidak dapat dihitung saat ini.',
    hintTitle: 'Tanyakan langkah terbaik kepada mesin',
    undoTitle: 'Membatalkan langkah terakhirmu dan balasan komputer',
    undoAria: 'Batalkan langkah terakhirmu',
    backToChapter: 'Kembali ke bab {n}',
    backToTournament: 'Kembali ke turnamen',
    otherSession: 'Sesi lain',
    usedHint:
      'kamu meminta petunjuk. Tanpa peringkat, karier, atau tugas harian, tetapi tidak ada yang hilang.',
    usedTakeback:
      'kamu membatalkan langkah. Tanpa peringkat, karier, atau tugas harian, tetapi tidak ada yang hilang.',
    ratedAnnounceFailed: 'partai ini tidak akan berperingkat',
    ratedAnnounceFailedHint:
      'Server gagal mencatat pengumuman. Kembali dan mulai lagi partainya agar dihitung.',
    unratedNoOpponent: 'lawan tidak punya peringkat yang diumumkan.',
    unratedUnverifiable:
      'kemenangan karena waktu atau karena komputer menyerah tidak terlihat di papan: tidak ada cara memeriksanya.',
    unratedSetupPosition: 'partai tidak dimulai dari posisi awal.',
    unratedNotAnnounced:
      'partai belum didaftarkan sebelum mulai. Mulai lagi dari layar pengaturan.',
    unratedMismatch: 'partai tidak cocok dengan pendaftaran: level, waktu, atau warna berubah.',
    unratedTooFast: 'partai terlalu cepat untuk benar-benar dimainkan.',
    unratedTooShort: 'kurang dari sepuluh setengah langkah.',
    unratedTooSoon: 'hanya satu partai berperingkat per menit.',
    unratedOpponentMoves:
      'langkah yang diterima bukan yang dimainkan server. Partai tetap ada di riwayatmu.',
    ratedServerLost: 'Server berhenti merespons. Partai berlanjut, tetapi tidak akan berperingkat.',
    unratedUnavailable: 'layanan peringkat tidak tersedia. Partai tetap tersimpan.',
    unratedUnknown: 'server tidak menghitungnya.',
    tcMinutes: '{m} mnt',
    tcUnlimited: 'Tanpa batas',
    tcHelp3: 'Masing-masing tiga menit, tanpa tambahan. Untuk refleks.',
    tcHelp5: 'Masing-masing lima menit, tanpa tambahan.',
    tcHelp5i3: 'Lima menit di awal, tambah tiga detik tiap langkah.',
    tcHelp10: 'Masing-masing sepuluh menit: tempo yang pas untuk belajar.',
    tcHelp10i5: 'Sepuluh menit di awal, tambah lima detik tiap langkah.',
    tcHelp15i10: 'Lima belas menit, sepuluh detik per langkah: ada waktu menghitung.',
    tcHelp30: 'Masing-masing tiga puluh menit, untuk partai yang benar-benar panjang.',
    tcHelpNone: 'Tanpa jam. Pikirkan selama yang kamu perlu.',
    opponentStrength: '≈ {elo} Elo · level {n} dari {total}',
    ladderLabel: 'Pilih level lawan, dari 1 hingga {n}',
    ladderCard: 'Level {n}, {nom}, sekitar {elo} Elo',
    ladderLevel: 'Level {n}',
    ladderBeaten: 'sudah dikalahkan',
    ladderTier: 'Tingkat “{palier}”. Tidak yakin levelmu?',
    ladderTest: 'Tes level akan memberitahumu',
    sessionToggle: 'Sesi bertema',
    sessionHint: 'Tema diumumkan di awal, lalu ringkasan tempat kemunculannya.',
    sessionRated: 'Tidak tersedia di partai berperingkat: sesi adalah latihan.',
    leaveTitle: 'Tinggalkan partai yang berlangsung?',
    leaveHint: 'Kamu kembali ke pengaturan untuk memulai yang lain.',
    leaveAction: 'Tinggalkan partai',
    sessionThemes: 'Tema untuk tingkat “{palier}”',
    ratedSession: 'Tidak tersedia dalam sesi bertema: ini latihan.',
    summarySession: 'Sesi “{theme}”',
  },

  live: {
    errors: {
      tooFast: 'Terlalu banyak tindakan sekaligus. Tunggu sebentar.',
      missingSlug: 'Kode partai tidak ada.',
      linkUsed: 'Tautan ini milik partai yang sudah selesai. Buat yang baru.',
      serverFull: 'Server sudah menampung partai sebanyak mungkin. Coba sebentar lagi.',
      tooManyRooms: 'Partai terbukamu terlalu banyak. Selesaikan satu sebelum membuat yang baru.',
      notAPlayer: 'Kamu bukan pemain di partai ini.',
      notPlaying: 'Partai tidak sedang berlangsung.',
      notYourTurn: 'Bukan giliranmu.',
      flagged: 'Waktu habis.',
      illegal: 'Langkah tidak sah.',
      unknown: 'Server menolak permintaan.',
    },
    connecting: 'Menghubungkan ke partai…',
    gameLabel: 'Partai {slug}',
    serverDown: 'Server permainan tidak terjangkau',
    serverDownHint:
      'Layanan langsung tidak merespons. Sementara itu lawan komputer: semuanya berjalan di browser.',
    reconnecting:
      'Koneksi terputus, menyambung lagi. Tempatmu aman: kamu hanya kalah jika lawan menunggu, dan tidak sebelum separuh waktu.',
    waitingPlayer: 'Menunggu…',
    disconnected: 'terputus',
    reviewOver: 'Kamu melihat langkah sebelumnya. Partai sudah selesai, santai saja.',
    reviewLive: 'Kamu melihat langkah sebelumnya. Jam tetap berjalan.',
    backToLive: 'Kembali ke partai',
    hintFailed: 'Petunjuk tidak dapat dihitung saat ini.',
    hintAlreadyTold: 'Lawanmu sudah tahu. Minta petunjuk lagi.',
    hintWillTell: 'Tanyakan langkah terbaik pada mesin. Lawanmu akan diberi tahu.',
    hintAria: 'Minta petunjuk',
    resignConfirm: 'Menyerah di partai ini?',
    resignAria: 'Menyerah',
    drawOffered: 'Lawanmu menawarkan remis.',
    drawOfferedHint: 'Terima atau tolak di bawah.',
    chat: 'Obrolan',
    chatDialog: 'Obrolan partai',
    chatClose: 'Tutup obrolan',
    chatEmpty: 'Sapa lawanmu.',
    messageActions: 'Laporkan atau blokir {nom}',
    report: 'Laporkan',
    reported: 'Dilaporkan',
    block: 'Blokir {nom}',
    reportedToast: 'Pesan dilaporkan. Terima kasih: administrator akan membacanya.',
    reportFailed: 'Laporan gagal dikirim. Coba lagi.',
    blockedToast: 'Kamu tidak akan melihat pesan {nom} lagi.',
    blockedLine: 'Kamu memblokir {nom}: pesannya disembunyikan.',
    unblock: 'Buka blokir',
    chatPlaceholder: 'Pesan…',
    chatAria: 'Pesan obrolan',
    chatSend: 'Kirim',
    waitingOpponent: 'Menunggu lawanmu…',
    waitingOpponentHint: 'Bagikan alamat halaman ini. Partai mulai begitu lawan datang.',
    copyLink: 'Salin tautan',
    coachPanel: 'Pelatih',
    aboutMove: 'Tentang {coup} ·',
  },

  appariement: {
    row: 'Cari lawan',
    rowDetail: 'Seseorang yang sedang mencari kontrol waktu yang sama. Tanpa tautan.',
    rowImpossible: 'Pencarian berlangsung langsung: pilih kontrol waktu dalam menit.',
    title: 'Cari lawan',
    intro: 'Pilih kontrol waktu: kamu akan melawan orang pertama yang mencari hal sama.',
    timeControl: 'Kontrol waktu yang dicari',
    categoryNote: '{categorie}. Berating jika kalian berdua sudah masuk, selain itu persahabatan.',
    search: 'Cari',
    back: 'Kembali',
    searching: 'Mencari lawan…',
    searchingHint:
      'Dengan {cadence}. Makin lama menunggu, makin lebar selisih rating yang diterima.',
    elapsed: 'Menunggu: {duree}',
    cancel: 'Batal',
    found: 'Lawan ditemukan: {pseudo}',
    errors: {
      badTimeControl: 'Kontrol waktu ini tidak tersedia untuk pencarian cepat.',
      queueFull: 'Terlalu banyak yang mencari saat ini. Coba lagi sebentar lagi.',
      replaced: 'Pencarianmu pindah ke tab lain.',
    },
  },

  lichess: {
    title: 'Bermain di Lichess',
    intro: 'Lawan sungguhan tanpa meninggalkan papan ini.',
    blurb: 'Lawan sungguhan kapan saja, dengan akun Lichess gratismu.',
    detail: '10 sampai 30 menit · persahabatan atau berperingkat',
    link: 'Hubungkan akun Lichess saya',
    linkHint: 'Lichess gratis dan tanpa iklan. Izinmu hanya diminta satu kali.',
    signUp: 'Belum punya akun? Buat dulu',
    linkedAs: 'Terhubung ke {pseudo}',
    unlink: 'Putuskan',
    linkErrors: {
      refusee: 'Kamu menolak akses. Akunmu tidak terhubung.',
      echec: 'Penghubungan gagal. Coba lagi.',
      expiree: 'Izin sudah kedaluwarsa. Hubungkan lagi akunmu.',
      appli: 'Perbarui aplikasi untuk menghubungkan akunmu.',
    },
    ongoing: 'Partaimu yang berjalan',
    stakes: 'Jenis partai',
    ratedHint: 'Masuk ke rating Lichess-mu.',
    noHelp: 'Tanpa pelatih dan petunjuk: itulah aturan Lichess.',
    searchErrors: {
      reseau: 'Lichess tidak menjawab. Periksa koneksimu.',
      attendre: 'Lichess meminta jeda. Coba satu menit lagi.',
      refus: 'Lichess menolak pencarian. Mungkin ada partai lain yang berjalan.',
      personne: 'Belum ada siapa pun. Coba lagi atau ganti waktu.',
    },
    newSearch: 'Pencarian baru',
    notFound: 'Partai ini tidak bisa dimainkan di sini.',
    firstMove: 'Giliranmu: segera melangkah',
    reconnecting: 'Menghubungkan kembali ke Lichess…',
    moveFailed: 'Langkahmu tidak sampai. Mainkan lagi.',
    actionFailed: 'Lichess tidak menerimanya. Coba lagi.',
    claimWin: 'Klaim kemenangan',
    abort: 'Batalkan partai',
    aborted: 'Partai dibatalkan, tanpa akibat.',
  },

  friendGame: {
    title: 'Main melawan seseorang',
    spectating: 'Kamu menonton partai ini. Kamu bisa menulis di obrolan, tetapi tidak bermain.',
    spectatingWithOthers:
      'Kamu menonton partai ini, penonton: {n}. Kamu bisa menulis di obrolan, tetapi tidak bermain.',
    introLive: 'Pilih waktu, lalu kirim tautan atau tantang kontakmu.',
    introDays:
      'Satu langkah tiap {jours} hari. Kalian berdua perlu akun: partainya harus bisa menunggu.',
    introOneDay: 'Satu langkah sehari. Kalian berdua perlu akun: partainya harus bisa menunggu.',
    timeControl: 'Kontrol waktu',
    timeControlHint: '“3 | 2” berarti 3 menit di awal dan tambahan 2 detik tiap langkahmu.',
    orOverDays: 'Atau selama beberapa hari',
    daysShort: 'kor.',
    dayUnit: '{n} h',
    sendLink: 'Kirim tautan partai',
    sendLinkDetail: 'Partai dengan siapa saja. Lawan tidak perlu akun: klik lalu main.',
    sendLinkImpossible: 'Untuk partai beberapa hari, pilih seseorang dari daftarmu.',
    inviteSomeone: 'Undang seseorang',
    inviteSomeoneDetail: 'Kirim tautanmu: setelah mendaftar kalian langsung berteman.',
    signInToChallenge: 'Masuk untuk menantang teman',
    signInToChallengeDetail:
      'Tanpa akun partai lewat tautan berjalan baik, tetapi tidak ada daftar teman.',
    yourFriends: 'Temanmu',
    nobodyYet: 'belum ada',
    manageBook: 'Kelola daftar',
    emptyBookBefore: 'Daftarmu kosong. Kirim tautan undangan atau',
    emptyBookLink: 'cari seseorang menurut nama',
    emptyBookAfter: 'jika sudah punya akun.',
    online: 'daring',
    offline: 'luring',
    challenge: 'Tantang',
    yourColour: 'Warnamu',
    colourRandom: 'Acak',
    colourWhite: 'Putih',
    colourBlack: 'Hitam',
    colourNote: 'Lawan mendapat warna lainnya. Setelah partai dibuka, warnanya tetap.',
    guestName: 'Namamu (opsional)',
    guestNameHint: 'Hanya agar lawan tahu siapa yang dihadapi.',
    ratedLabel: 'Partai berperingkat',
    ratedHint: 'Peringkat kedua pemain akan diperbarui. Keduanya perlu akun.',
    noAccountBefore:
      'Kamu bermain tanpa akun: partainya berjalan, tetapi tidak dihitung dan tidak bisa dicari nanti.',
    noAccountLink: 'Masuk atau buat akun',
    noAccountAfter: '— satu nama, satu kata sandi, selesai.',
    categoryNote:
      'Kategori bergantung pada lamanya partai empat puluh langkah: di bawah tiga menit bullet, di bawah delapan kilat, di bawah dua puluh lima cepat, lebih dari itu klasik. Masing-masing punya peringkat sendiri.',
    ready: 'Partai siap',
    readyHint: 'Kirim tautan ini ke lawanmu. Partai mulai begitu dibuka.',
    enterGame: 'Masuk ke partai',
    rated: 'Berperingkat',
    casual: 'Persahabatan',
    shareTitle: 'Partai catur di Le Coup Parfait',
    shareText: 'Ayo main satu partai!',
    inviteTitle: 'Temui aku di Le Coup Parfait',
    inviteText: 'Ayo main catur denganku.',
    linkCopied: 'Tautan disalin',
    linkCopiedHint: 'Kirim ke lawanmu.',
    inviteCopied: 'Tautan undangan disalin',
    copyFailed: 'Gagal menyalin',
    copyFailedHint: 'Pilih tautannya dan salin secara manual.',
    challengeFailed: 'Tantangan gagal.',
    challengeSent: 'Tantangan dikirim ke {pseudo}.',
    challengeSentHint: 'Menunggu jawaban.',
    createFailed: 'Partai tidak bisa dibuat.',
    started: 'Partai dimulai.',
    startedHint: 'Warna sudah diundi.',
    serverUnreachable: 'Server tidak bisa dihubungi.',
  },

  board3d: {
    noWebgl:
      'Browser ini tidak menyediakan akselerasi grafis. Tampilan 2D memainkan partai yang sama persis.',
    switchTo2d: 'Beralih ke 2D',
    contextLost:
      'Perangkatmu mengambil kembali memori grafis. Partai berlanjut, tidak ada yang hilang.',
    backTo2d: 'Kembali ke 2D',
  },

  vision: {
    mistakes: '{n} kesalahan',
    mistakesOne: '{n} kesalahan',
    intro:
      'Sebuah petak disebut, kamu mengekliknya. Tiga puluh detik. Selama kamu masih harus berpikir untuk menemukan “f6”, waktu itu diambil dari perhitungan.',
    foundAndAccuracy: 'petak ditemukan · akurasi {taux}%',
    over: 'Ronde selesai.',
    ready: 'Siap? Petak pertama akan muncul di sini.',
    time: 'Waktu',
    found: 'Ditemukan',
    record: 'Rekor',
    fromBlack: 'Lihat dari sisi Hitam',
    fromBlackHint:
      'Latihan yang berbeda, dan yang paling sering kurang: sisi sendiri hafal di luar kepala, sisi lain tidak pernah.',
    noPenalty:
      'Kesalahan tidak memotong waktu: tujuannya refleks, bukan tekanan. Bidik tiga puluh petak dalam tiga puluh detik.',
  },

  next: {
    dailyWorth: 'Sama untuk semua orang di levelmu, dan bernilai {xp} dari {total} poin hari ini. ',
    careerChapter: 'Karier · bab {n}',
    someoneWaits: 'Ada yang menunggumu',
    yourTurnAgainst: 'Giliranmu melawan {adversaire}',
    opponentOnline: 'Sedang daring, di depan papan.',
    opponentOffline: 'Koneksinya terputus, tetapi partai masih berlaku.',
    playMyMove: 'Mainkan langkahku',
    gamesWaiting: '{n} partai menunggu langkahmu',
    oneGameWaiting: 'Satu partai menunggu langkahmu',
    correspondenceDetail: 'Dalam korespondensi, kamu bermain kapan saja — tetapi tetap bermain.',
    goThere: 'Ke sana',
    gameInProgress: 'Partai berlangsung',
    gameContinues: 'Partaimu melawan {adversaire} berlanjut',
    gameWaitsOpponent: 'Partaimu menunggu lawan',
    thinking: 'Lawan sedang berpikir. Tempatmu tetap disimpan.',
    nobodyOpened: 'Belum ada yang membuka tautanmu.',
    backToBoard: 'Kembali ke papan',
    gameLeftOpen: 'Partai tertunda',
    computerLeftOpen: 'Partaimu melawan komputer masih terbuka',
    halfMovesPlayed: '{n} setengah langkah dimainkan. Partai menunggumu seperti semula.',
    oneHalfMovePlayed: '{n} setengah langkah dimainkan. Partai menunggumu seperti semula.',
    resume: 'Lanjutkan',
    dailyChallenge: 'Tantangan harian',
    onePositionOnly: 'Satu posisi saja, sampai tengah malam',
    otherQuestsWait: '{n} misi lain menunggu di bawah.',
    oneOtherQuestWaits: '{n} misi lain menunggu di bawah.',
    lastQuest: 'Ini misi terakhirmu hari ini.',
    findTheMove: 'Cari langkahnya',
    aDailyQuest: 'Misi harian',
    pointsOfDay: '{xp} / {total} poin hari ini.',
    questsLeft: ' {n} misi lagi sebelum tengah malam.',
    lastQuestBefore: ' Misi terakhir sebelum tengah malam.',
    careerResumes: 'Perjalananmu berlanjut dari tempat terakhir.',
    nothingUrgent: 'Tidak ada yang mendesak',
    allUpToDate: 'Semuanya beres',
    allUpToDateDetail:
      'Tantangan terpecahkan, tidak ada partai yang menunggu. Tinggal senangnya bermain.',
    playAGame: 'Main satu partai',
  },

  local: {
    flipBoard: 'Putar papan',
    undoLast: 'Batalkan langkah terakhir',
    gameOver: 'Partai selesai',
    boardTurning: 'Sudah melangkah: papan berputar…',
    turnTo: 'Giliran: {couleur}',
    toMove: 'Gilirannya',
    autoFlip: 'Putar otomatis',
    autoFlipHint:
      'Papan berputar setelah tiap langkah agar setiap pemain melihat dari sisinya. Papan menunggu sedetik supaya langkahnya terlihat. Praktis saat ponsel ada di antara kalian.',
  },

  today: {
    title: 'Hari ini',
    pointsAria: 'Poin hari ini',
  },

  myGames: {
    yourUsernameOn: 'namamu di {service}',
    usernameOn: 'Nama pengguna {service}',
    vsComputer: 'Melawan komputer',
    local: 'Berdua di satu layar',
    vsSomeone: 'Melawan seseorang',
    won: 'Menang',
    lost: 'Kalah',
    title: 'Partaimu',
    hint: 'Yang kamu mainkan di sini. Satu klik memuatnya, tinggal memulai analisis.',
    collapse: 'Ciutkan daftar',
    versus: 'melawan {nom}',
    someOpponent: 'lawan tak dikenal',
    level: '· level {n}',
    showOthers: 'Tampilkan {n} partai lain',
  },

  moveReport: {
    analysingProgress: 'analisis {n}/{total}',
    centipawnsLost: '{n} sentipion hilang',
    title: 'Mutu langkah',
    acplTitle: 'Rata-rata kerugian per langkah, dalam sentipion: satu pion bernilai seratus.',
    hideDetail: 'Sembunyikan rincian',
    showDetail: 'Tampilkan rincian per langkah',
  },

  guided2: {
    foundIt: 'Ketemu: itulah langkahnya.',
    startPosition: 'Posisi awal. Tekan “Berikutnya” untuk mulai.',
    otherSide: 'Lihat papan dari sisi lain',
    seeAnswer: 'Lihat jawabannya',
    endOfGame: 'Akhir partai',
    skip: 'Lewati',
    next: 'Berikutnya',
  },

  next2: {
    title: 'Sekarang apa?',
    andMistakes: ' dan {n} kesalahan serius.',
    andOneMistake: ' dan {n} kesalahan serius.',
    noSeriousMistake: ' tanpa kesalahan serius, tapi juga tanpa ketepatan.',
    phaseLine: '{phase}: akurasi {taux}% dalam {coups} langkah,{suite}',
    costliestPhase: 'Inilah fase yang paling merugikanmu.',
    whereItRecurs: 'Posisi tempat pola ini muncul lagi',
    whatProgresses: 'Yang membuatmu maju di tingkatmu',
  },

  guided: {
    lostGround: 'Di sini posisimu memburuk. Giliranmu mencari yang lebih baik.',
    tryFirst: 'Mainkan langkah yang seharusnya dimainkan, langsung di papan.',
    trySecond: 'Bukan yang itu. Lihat apa yang diancam lawan dan apa yang tidak dijaga.',
    tryMore: 'Masih belum: {n} percobaan. Jawabannya siap kalau kamu lebih suka melihatnya.',
  },

  career2: {
    pointsSuffix: 'poin karier',
    pointsAria: 'Poin karier: {n}',
    pointsBefore: '{n} poin lagi ke {rang}',
    rankProgress: 'Kemajuan dalam pangkat',
    lastRank: 'Pangkat terakhir: tidak ada lagi di atasnya.',
    oldScale:
      'Poin yang dicatat dengan skala lama, yang tidak bisa disusun ulang oleh rincian di atas.',
    dayPointsNote:
      '“Poin hari ini” di kartu Hari ini adalah penghitung lain: menghitung misi harianmu, dari {total}, dan kembali ke nol tengah malam.',
    seeCareerMap: 'Lihat peta karier',
    scale:
      'Satu pelajaran bernilai {lecon}, teka-teki karier {puzzle}, kemenangan duel {victoire}. Bab yang selesai memberi {chapitre}, ditambah {etoile} per bintang, dan bintang didapat jika berhasil {sansAide}.',
    noHelp: 'tanpa bantuan',
    xpLines: {
      lecon: 'pelajaran selesai',
      leconOne: 'pelajaran selesai',
      puzzle: 'teka-teki terpecahkan',
      puzzleOne: 'teka-teki terpecahkan',
      victoire: 'kemenangan duel',
      victoireOne: 'kemenangan duel',
      chapitre: 'bab selesai',
      chapitreOne: 'bab selesai',
      etoile: 'bintang diraih',
      etoileOne: 'bintang diraih',
    },
    steps: {
      lecon: 'Pelajaran',
      leconDetail: 'Dua sampai lima menit, di papan',
      puzzles: 'Latihan',
      puzzlesDetail: '{n} teka-teki tentang tema',
      puzzlesDetailOne: '{n} teka-teki tentang tema',
      duel: 'Duel',
      duelDetail: 'perlu {n} kemenangan',
      duelDetailOne: 'perlu {n} kemenangan',
      bilan: 'Rangkuman',
    },
    nextLesson: 'Mulai pelajaran',
    nextPuzzles: 'Lanjut ke teka-teki',
    morePuzzles: '{n} teka-teki lagi',
    morePuzzlesOne: '{n} teka-teki lagi',
    nextDuel: 'Hadapi lawan',
    moreDuel: 'Satu kemenangan lagi',
    pointsTowards: '{acquis} / {requis} poin ke {rang}',
    maxRank: 'Pangkat tertinggi tercapai',
    pointsWord: 'poin',
    newRank: 'Pangkat baru: {rang}',
    starsOutOf3: '{n}/3 bintang',
    starsOutOf3One: '{n}/3 bintang',
  },

  moves: {
    start: 'Awal',
    previous: 'Langkah sebelumnya',
    stopPlayback: 'Hentikan pemutaran',
    playThrough: 'Putar partai',
    playThroughLong: 'Putar partai langkah demi langkah',
    list: 'Daftar langkah',
    empty: 'Langkah yang dimainkan akan muncul di sini.',
    reviewGroup: 'Tinjau langkah',
    firstMove: 'Langkah pertama (Home)',
    previousArrow: 'Langkah sebelumnya (panah kiri)',
    nextArrow: 'Langkah berikutnya (panah kanan)',
    lastMove: 'Langkah terakhir (End)',
  },

  gate: {
    stillFree:
      'Bermain, belajar, memecahkan teka-teki, dan menganalisis partai tetap bebas, tanpa membuat apa pun. Akunnya gratis: satu nama, satu kata sandi, dan alamat email opsional.',
    lookAnyway: 'Tetap lihat',
  },

  appli: {
    title: 'Aplikasi Android',
    intro: 'Le Coup Parfait di ponselmu: ikon di layar utama, layar penuh, tanpa membuka browser.',
    download: 'Unduh aplikasi',
    fileLine: 'Versi {version} · berkas APK untuk Android',
    installTitle: 'Cara memasang',
    step1:
      'Di ponsel Android, ketuk “Unduh aplikasi”. Jika browser memperingatkan bahwa jenis berkas ini bisa berbahaya, konfirmasi unduhannya.',
    step2:
      'Buka berkas le-coup-parfait.apk dari notifikasi unduhan atau di aplikasi File, bagian Download.',
    step3:
      'Pertama kali, Android memblokir aplikasi yang bukan dari Play Store: ketuk “Setelan”, aktifkan “Izinkan dari sumber ini”, lalu kembali.',
    step4: 'Ketuk “Instal”. Kuda muncul di layar utamamu.',
    fromComputer: 'Di komputer? Buka halaman ini di ponselmu.',
    iphone:
      'Di iPhone atau iPad tidak ada berkas: tambahkan situs dari Safari dengan tombol bagikan, lalu “Tambah ke Layar Utama”.',
    updatesTitle: 'Pembaruan',
    updatesContent:
      'Isinya diperbarui sendiri: aplikasi menampilkan situs langsung, dan setiap hal baru tiba saat itu juga.',
    updatesShell:
      'Aplikasinya sendiri lebih jarang berubah. Saat ada versi baru, kamu akan ditawari dan versi itu dipasang di atas yang lama: akun, partai, dan pengaturan tetap ada.',
    notificationsTitle: 'Notifikasi',
    notificationsInApp:
      'Aplikasi memberi tahu seperti aplikasi lain: undangan bermain, permintaan pertemanan, langkah korespondensi, tantangan harian. Aktifkan di Pengaturan, tab Notifikasi.',
    yourApp: 'Aplikasimu',
    installedVersion: 'Versi {version}',
    upToDate: 'Terbaru',
    newVersion: 'Versi {version} sudah siap.',
    update: 'Perbarui',
    auto: 'Pembaruan otomatis',
    updatesByPlay: 'Pembaruan datang lewat Play Store, seperti aplikasimu yang lain.',
    autoHint:
      'Saat ada versi baru, aplikasi mengunduhnya sendiri dan membuka pemasang. Android selalu meminta konfirmasimu.',
    stepAuthorize:
      'Izinkan “Le Coup Parfait” memasang aplikasi, lalu kembali ke sini: pembaruan akan berlanjut sendiri.',
    stepDownload: 'Mengunduh pembaruan…',
    stepDownloadPercent: 'Mengunduh pembaruan… {pourcentage}%',
    stepInstaller: 'Konfirmasi pembaruan di jendela Android.',
    stepError: 'Pembaruan tidak bisa diunduh. Periksa koneksimu, lalu coba lagi.',
    signInTitle: 'Dapatkan kabar di ponsel ini',
    signInBlurb:
      'Masuk di aplikasi: kamu bisa menerima undangan, langkah korespondensi, dan pengingat tantangan harian.',
    bannerTitle: 'Versi baru aplikasi',
    bannerBlurb: 'Versi {version} dipasang di atas versi ini: akun dan partaimu tetap ada.',
  },

  suppressionCompte: {
    title: 'Hapus akunmu',
    intro: 'Ini permanen: tidak bisa dibatalkan.',
    erased:
      'Yang dihapus: alamat email, kata sandi, kemajuan, analisis dan studi, teman, tantangan, notifikasi, rating, dan riwayatnya.',
    kept: 'Yang tetap ada: partaimu, dengan nama anonim (joueur-…), karena juga milik lawanmu. Tidak ada lagi yang menunjuk ke akunmu.',
    password: 'Kata sandimu',
    confirmName: 'Ketik nama penggunamu, {pseudo}, untuk konfirmasi',
    button: 'Hapus akun saya selamanya',
    done: 'Akunmu sudah dihapus. Sampai jumpa!',
    signedOut: 'Masuk dulu: penghapusan dikonfirmasi dengan kata sandimu.',
    admin:
      'Akun administrator tidak bisa dihapus dari sini: namanya memberi hak, dan orang yang memakainya kemudian akan mendapatkannya.',
    forgot: 'Lupa kata sandi? Pulihkan dulu, lalu kembali ke sini.',
    link: 'Hapus akun saya',
  },

  confidentialite: {
    title: 'Kebijakan privasi',
    intro:
      'Apa yang Le Coup Parfait ketahui tentangmu, mengapa, berapa lama, dan cara menghapus semuanya. Tanpa iklan, tanpa pengukuran pengunjung, tanpa penjualan data: semua itu tidak ada di sini.',
    updated: 'Diperbarui: {date}',
    whoTitle: 'Siapa yang bertanggung jawab',
    who: 'Situs ini adalah instalasi Le Coup Parfait, sebuah perangkat lunak bebas. Situs ini dikelola oleh administratornya, satu-satunya yang punya akses ke server dan basis datanya.',
    contact: 'Untuk pertanyaan tentang datamu: {contact}.',
    contactUnknown: 'Untuk pertanyaan tentang datamu, tulis ke administrator situs ini.',
    withoutAccountTitle: 'Tanpa akun',
    withoutAccount:
      'Kamu bisa bermain, belajar, dan menganalisis tanpa akun. Pengaturan dan kemajuanmu tetap di peramban: server tidak melihatnya. Hanya satu kuki yang disimpan, untuk bahasa, agar pesan dari server memakai bahasa yang benar (satu tahun).',
    accountTitle: 'Dengan akun',
    accountPublic:
      'Nama pengguna, avatar, rating, statistik, dan partai terbarumu. Semuanya publik: begitulah cara kerja peringkat.',
    accountPassword: 'Hash kata sandimu, tidak pernah kata sandinya sendiri.',
    accountGoogle:
      'Jika kamu masuk dengan Google: pengenal akun Google-mu dan, jika terverifikasi, alamat emailmu. Google sendiri jadi tahu bahwa kamu masuk ke Le Coup Parfait.',
    accountEmail:
      'Alamat emailmu, jika kamu memberikannya: hanya dipakai untuk memulihkan kata sandi.',
    accountProgress:
      'Partaimu, kemajuanmu (pelajaran, teka-teki, karier, tantangan hari ini), analisis dan studi yang disimpan, akun yang diikuti pelatihmu, teman dan tantanganmu.',
    accountSessions:
      'Sesi masukmu, dengan nama peramban agar kamu mengenali perangkatmu, dan kuki yang membuatmu tetap masuk (30 hari).',
    notificationsTitle: 'Notifikasi',
    notifications:
      'Jika diaktifkan, perangkat didaftarkan bersama zona waktumu agar pengingat harian datang tepat waktu. Di peramban, isinya dienkripsi hanya untuk peramban itu: Google, Mozilla, atau Apple meneruskannya tanpa bisa membacanya. Di aplikasi Android, isinya lewat Firebase Cloud Messaging milik Google, yang bisa membaca judul dan teksnya, misalnya “Seseorang mengajakmu bermain”. “Berhenti menerima” menghapus pendaftaran itu.',
    outsideTitle: 'Apa yang keluar dari server',
    outsideTablebase:
      'Permainan akhir dengan tujuh buah atau kurang: hanya posisinya yang dikirim ke basis data permainan akhir Lichess.',
    outsideImport:
      'Mengimpor partaimu: nama pengguna yang kamu ketik dikirim ke chess.com atau Lichess.',
    outsideLichess:
      'Bermain di Lichess, jika kamu menautkan akun: perambanmu berbicara langsung dengan Lichess, yang melihat partai dan alamat IP-mu. Izinnya tetap di perangkatmu dan tidak pernah sampai ke server ini. “Putuskan” mencabutnya.',
    outsideCoach:
      'Pelatihmu, jika kamu membiarkannya mengikuti sebuah akun: nama penggunamu di Chess.com atau Lichess disimpan di sini, dan server kami rutin membaca partaimu di sana sampai kamu menghentikannya.',
    outsideAi:
      'Asisten AI, jika kamu menyiapkannya: posisi atau langkah, analisis, dan pertanyaanmu dikirim ke penyedia yang kamu pilih (OpenAI, Anthropic, Google, Mistral, OVHcloud…), tanpa nama pemain. Kuncimu, jika diperlukan, lewat server ini, yang tidak menyimpannya dan tidak menulisnya di log mana pun. Model lokal seperti Ollama dipanggil langsung oleh perambanmu.',
    outsideEmail: 'Email pemulihan kata sandi, ke alamatmu.',
    outsideVoice:
      'Sintesis suara perambanmu bisa memakai layanan daring, tergantung sistemmu. Suara milik server sendiri tetap di server.',
    outsideNothingElse:
      'Tidak ada yang lain: tidak ada fon, skrip, atau gambar yang dimuat dari situs lain.',
    chatTitle: 'Obrolan dalam partai',
    chat: 'Pesan dalam partai langsung hanya disimpan selama partai berlangsung. Jika kamu melaporkannya, pesan itu disimpan dengan nama penulisnya agar administrator bisa membacanya, lalu dihapus paling lambat setelah 90 hari. Pemain yang kamu blokir tetap tercatat di perambanmu.',
    retentionTitle: 'Berapa lama',
    retention:
      'Datamu tersimpan selama akunmu ada. Sesi berakhir setelah 30 hari. Basis data dicadangkan setiap hari dan tiap cadangan disimpan 14 hari: jadi data yang dihapus hilang sepenuhnya setelah dua minggu.',
    deleteTitle: 'Hapus akunmu',
    delete:
      'Kamu bisa menghapus akun kapan saja, dari profil atau halaman khusus, di aplikasi dan di peramban. Semua yang hanya milikmu dihapus. Partaimu, yang juga milik lawanmu, tetap ada dengan nama anonim, tanpa apa pun yang menunjuk kepadamu.',
    rightsTitle: 'Hak-hakmu',
    rights:
      'Kamu bisa meminta salinan datamu, perbaikan, atau penghapusannya dengan menulis ke kontak di atas. Jika tidak setuju, kamu juga bisa menghubungi otoritas perlindungan data.',
  },

  horsLigne: {
    title: 'Tidak ada koneksi',
    pageNeedsNetwork: 'Halaman ini membutuhkannya. Sementara itu, kamu bisa memakai:',
    stillWorks: 'Yang berfungsi tanpa koneksi',
    retry: 'Coba lagi',
    ratedNeedsNetwork: 'Partai berating membutuhkan koneksi.',
    engineTakesOver: 'Tidak ada koneksi: komputer melanjutkan dengan mesin di perangkatmu.',
    settingTitle: 'Luring',
    settingBlurb: 'Pelajaran, pembukaanmu, dan partai melawan komputer, bahkan di kereta.',
    ready: 'Siap',
    downloading: 'Mengunduh… {n}%',
    failed: 'Unduhan terhenti. Coba lagi.',
    download: 'Unduh',
    downloadSize: 'Unduh ({mo} MB)',
  },

  installDesktop: {
    title: 'Di komputermu',
    intro:
      'Ikon di desktop dan jendela sendiri, tanpa tab atau bilah alamat. Tidak ada yang diunduh: situsnya sama.',
    button: 'Pasang di komputer ini',
    done: 'Terpasang: Le Coup Parfait menunggu di desktop.',
    chrome: 'Chrome atau Edge: klik ikon pasang di sebelah kanan bilah alamat.',
    safari: 'Safari di Mac: menu File, lalu “Add to Dock”.',
    firefox: 'Firefox tidak bisa memasang situs: buka halaman ini di Chrome atau Edge.',
  },

  install: {
    alreadyDone: 'Sudah beres: kamu membacanya di aplikasi yang terpasang.',
    ios: 'Di iPhone dan iPad: bagikan, lalu “Tambah ke Layar Utama”. Itu juga membuka notifikasi.',
    blurb:
      'Ikon di layar utama, layar penuh, tanpa bilah alamat, dan tidak ada yang perlu diunduh dari toko: situsnya sama.',
    manual: 'Cari “Pasang” atau “Tambahkan ke layar utama” di menu browser.',
  },

  leaderboard: {
    unavailable: 'Papan peringkat tidak tersedia',
    unavailableHint: 'Segera kembali. Bagian lain situs tetap berjalan.',
    empty: 'Belum ada siapa pun di papan peringkat',
    intro: 'Rating Glicko-2, seperti di platform besar. Perlu minimal {n} partai untuk muncul.',
    gamesAndWinRate: '{n} partai · {taux}% menang',
    emptyHint:
      'Mainkan {n} partai berperingkat dengan waktu ini untuk muncul di sini. Kedua pemain perlu akun.',
    conservativeBefore: 'Urutannya memakai',
    conservativeStrong: 'rating hati-hati',
    conservativeAfter:
      ' — dikurangi dua simpangan baku. Pemain yang baru menang tiga partai masih belum pasti kekuatannya, jadi tidak langsung ke posisi pertama. Bermain rutin mengurangi ketidakpastian dan menaikkanmu.',
    provisionalNote:
      'Tanda tanya berarti rating sementara: masih banyak berubah. Perlu sekitar sepuluh partai agar lebih tepat, lebih banyak jika lawan jauh dari levelmu.',
  },

  verify: {
    alreadyDoneText:
      'Alamat {pseudo} sudah dikonfirmasi sebelumnya. Tidak ada lagi yang perlu dilakukan.',
    thanksText:
      'Terima kasih, {pseudo}. Alamatmu dipakai untuk memulihkan kata sandi yang hilang, dan tidak untuk hal lain.',
    incompleteLink: 'Tautan ini tidak lengkap.',
    serverUnreachable: 'Server tidak bisa dihubungi.',
    alreadyDone: 'Sudah dilakukan sebelumnya',
    confirmed: 'Alamat terkonfirmasi',
    accountWorks: 'Akunmu berfungsi: tinggal alamatnya yang perlu dikonfirmasi.',
  },

  stakesList: {
    pageIntro:
      '{n} pembukaan dijelaskan lewat tujuannya, bukan variasinya: gagasan, struktur bidak, rencana tiap pihak, dan jebakan sepuluh langkah pertama.',
    afterE4: 'Setelah 1.e4',
    afterE4Sub: 'Pusat langsung direbut, dan enam cara menjawabnya.',
    afterD4: 'Setelah 1.d4',
    afterD4Sub: 'Lebih lambat, lebih tertutup, dengan rencana sepanjang tiga puluh langkah.',
    noCentrePawn: 'Tanpa bidak di pusat',
    noCentrePawnSub: 'Inggris dan Réti: pusat dikuasai dari jauh, dengan buah catur.',
    title: 'Apa yang dipertaruhkan dalam pembukaan',
    intro:
      'Tak ada variasi yang perlu dihafal. Sepuluh langkah teori tak berguna kalau pada langkah kesebelas kamu tak tahu apa yang dicari, dan lawan hampir selalu keluar dari buku pada langkah keempat. Yang tersisa adalah rencana: tiga kalimat per pembukaan, berlaku sepanjang partai.',
    searchPlaceholder: 'Cari pembukaan, kode ECO, jebakan…',
    searchAria: 'Cari di kartu pembukaan',
    noMatch:
      'Tak ada kartu yang cocok dengan “{recherche}”. Penjelajah mengenal semua 3.810 pembukaan bernama.',
    explorerNote:
      'Pembukaanmu tak ada di sini? Penjelajah mengenal 3.810, mengenalinya lewat transposisi, dan memberi statistik per tingkat.',
  },

  game: {
    timeLeftOf: 'Sisa waktu {nom}',
    writesToYou: '{nom} mengirimimu pesan',
    unreadMessages: '{n} pesan belum dibaca',
    unreadMessagesOne: '{n} pesan belum dibaca',
    yourTurn: 'Giliranmu',
    check: 'Skak!',
    checkmate: 'Skakmat',
    draw: 'Remis',
    resign: 'Menyerah',
    offerDraw: 'Tawarkan remis',
    drawOffered: 'Remis ditawarkan',
    acceptDraw: 'Terima remis',
    declineDraw: 'Tolak',
    rematch: 'Tanding ulang',
    newGame: 'Partai baru',
    analyse: 'Analisis partai',
    moves: 'Langkah',
    hint: 'Petunjuk',
    itsADraw: 'Remis',
    byCheckmate: 'dengan skakmat',
    byResignation: 'karena menyerah',
    byTimeout: 'karena waktu habis',
    byFiftyMoves: 'dengan aturan lima puluh langkah',
    over: {
      whiteWins: 'Putih menang',
      blackWins: 'Hitam menang',
      win: 'Kamu menang!',
      loss: 'Kalah',
      draw: 'Remis',
      close: 'Tutup',
      against: 'melawan {adversaire}',
      moveCount: '{n} langkah',
      moveCountOne: '{n} langkah',
      share: 'Bagikan',
      shareWin: 'Aku mengalahkan {adversaire} dalam catur, {coups}. Giliranmu!',
      shareLoss: '{adversaire} mengalahkanku dalam catur, {coups}. Bisa lebih baik?',
      shareDraw: 'Remis melawan {adversaire} dalam {coups}. Bisa lebih baik?',
      shareLocal: 'Satu partai catur selesai dalam {coups}. Main, yuk?',
      shareCopied: 'Hasil disalin',
      shareCopiedHint: 'Tempel di mana saja.',
      shareFailed: 'Gagal menyalin',
      notRated: 'Partai tanpa rating:',
      timeoutNoMate: 'waktu habis, tetapi lawan sudah tidak bisa membuat skakmat',
      continueUntimed: 'Lanjut tanpa jam',
      continueUntimedHint:
        'Hasil karena waktu tetap berlaku; sisanya tidak dihitung dalam statistik.',
      continuedUntimed:
        'Partai dilanjutkan setelah selesai: hasil ini tidak dihitung dalam statistik.',
      rewindMate: 'Kembali ke sebelum mat',
      rewindMateHint:
        'Kekalahan tetap dihitung. Mainkan ulang akhirnya untuk melihat apa yang bisa dilakukan. “Batalkan” mundur lebih jauh.',
      pgnEvent: 'Partai Le Coup Parfait',
      seanceTheme: 'Tema sesi',
      seanceNever:
        'Temanya tidak muncul di partai ini. Itu biasa: coba sesi yang sama di partai lain.',
      seanceFor: 'menguntungkanmu',
      seanceAgainst: 'merugikanmu',
      seanceMovesBefore: 'Muncul di langkahmu',
      seanceMovesAfter: '— temukan di daftar langkah atau di analisis.',
      questTitle: 'Misi harian',
      questDone: '— selesai',
      questAllDone: 'Semua misi harian selesai.',
      questRemaining: 'Sisa {n} misi hari ini.',
      questRemainingPlural: 'Sisa {n} misi hari ini.',
      questTodo: 'Belum: perlu satu kemenangan. Satu partai lagi dan selesai.',
      backToQuests: 'Kembali ke misi harian',
      playAgain: 'Main lagi',
      backToMenu: 'Kembali ke menu',
    },
    reasons: {
      checkmate: 'dengan skakmat',
      stalemate: 'dengan pat — raja tidak diskak tetapi tidak ada langkah yang mungkin',
      resign: 'karena menyerah',
      timeout: 'karena waktu habis',
      draw: 'atas kesepakatan',
      insufficientMaterial: 'materi tidak cukup untuk skakmat',
      threefold: 'karena pengulangan posisi tiga kali',
      fiftyMoves: 'dengan aturan lima puluh langkah',
      aborted: 'partai dibatalkan',
      abandoned: 'partai ditinggalkan',
    },
    view2D: 'Tampilan 2D',
    view3D: 'Tampilan 3D',
    switchView: 'Ganti tampilan',
  },

  analysis: {
    pgnPlaceholder: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…\n\natau PGN lengkap, atau posisi FEN.',
    doneServer: 'Analisis selesai (mesin server).',
    doneBrowser: 'Analisis selesai (mesin browser).',
    engineServer: 'Stockfish di server',
    engineBrowser: 'Stockfish di browser',
    hideWhy: 'Sembunyikan',
    why: 'Mengapa?',
    winLossPoints: '−{n} poin',
    pageTitle: 'Analisis dengan penjelasan',
    tagShort: 'Langkah demi langkah: apa yang mengubah partai dan mana yang terbaik.',
    moveLine: 'Langkah {n} · {camp} · {avant} → {apres}',
    winLoss: ' · −{n} poin kemenangan',
    tagLong:
      'Tempel partai dan lihat langkah demi langkah apa yang membalikkannya: langkah terbaik di papan dan alasannya.',
    noMove: 'Tidak ada langkah yang dikenali.',
    noMoveHint: 'Tempel PGN, FEN, atau daftar langkah.',
    failed: 'Analisis gagal.',
    tryAgainSoon: 'Coba lagi sebentar.',
    notFound: 'Analisis tidak ditemukan.',
    notFoundHint: 'Mungkin sudah dihapus.',
    reopenFailed: 'Analisis itu tidak bisa dibuka.',
    handedOverEmpty: 'Partai yang diterima tidak berisi langkah.',
    handedOverEmptyHint: 'Tempel PGN secara manual atau main satu partai lagi.',
    clipboardUnavailable: 'Papan klip tidak tersedia.',
    clipboardUnavailableHint: 'Tempel teksnya secara manual.',
    onlineGames: 'Partai daringmu',
    onlineGamesHint:
      'Chess.com atau Lichess, cukup dengan nama pengguna. Tidak perlu akun di sini, dan tidak ada yang disimpan.',
    gameToAnalyse: 'Partai untuk dianalisis',
    halfMoves: '{n} setengah langkah',
    pastePlaceholder: 'Tempel PGN, daftar langkah, atau FEN',
    whichSide: 'Kamu di pihak mana?',
    neitherSide: 'Bukan keduanya',
    sideHint: 'Penjelasan ditujukan ke pemain ini, juga pada langkah lawannya.',
    depthLabel: 'Kedalaman analisis',
    depthHint:
      'Lebih dalam = lebih andal tetapi lebih lambat. 18 cukup untuk kesalahan pemain klub; 24 untuk membedakan dua langkah bagus.',
    handedOverReady:
      'Partaimu siap dan warnamu sudah diatur. Sesuaikan kedalaman kalau mau, lalu mulai analisis.',
    sharedServer:
      'Mesin memeriksa tiap posisi di server bersama: sekitar tiga puluh detik per partai. Gratis dan tanpa batas, tetapi mesinnya hanya satu.',
    phasePositionsServer: 'Menilai posisi (mesin server)',
    phasePositionsBrowser: 'Menilai posisi (mesin browser)',
    phaseWriting: 'Menulis penjelasan',
    abort: 'Batalkan analisis',
    engineNote:
      'Pertama dipakai Stockfish di server. Kalau tidak tersedia, analisis berlanjut di browsermu, sedikit lebih dangkal.',
    pgnEvent: 'Analisis Le Coup Parfait',
    pgnCopied: 'PGN disalin',
    pgnCopiedHint: 'Tempel di mana saja: catatannya ikut.',
    copyRefused: 'Browser menolak penyalinan',
    copyRefusedHint: 'Gunakan “PGN” untuk filenya.',
    imageFailed: 'Gambar tidak bisa dibuat',
    imageFailedHint: 'Browser tidak bisa menggambar posisinya.',
    imageSaved: 'Gambar disimpan',
    imageSavedHint: 'Posisinya, dengan langkah terakhir ditandai.',
    gameResult: 'Hasil partai',
    backToDashboard: 'Kembali ke ringkasan: kurva, alternatif, momen kunci',
    stepByStepTitle: 'Langkah demi langkah: satu papan, satu kalimat, satu tombol',
    stepByStep: 'Langkah demi langkah',
    voiceOn: 'Nyalakan suara',
    voiceOff: 'Matikan suara',
    copyPgnTitle: 'Salin PGN bercatatan untuk dianalisis di tempat lain',
    downloadPgnTitle: 'Unduh partai bercatatan sebagai PGN',
    saveImageTitle: 'Simpan posisi sebagai gambar PNG',
    analyseAGame: 'Analisis partai',
    otherGame: 'Partai lain',
    recommendedLine: 'Varian yang disarankan',
    notReplayable:
      'Langkah itu tidak bisa dimainkan ulang di posisi ini: penjelasannya akan mengada-ada.',
    whatYouCouldPlay: 'Yang bisa kamu mainkan',
    rankTitle: 'Langkah peringkat {rang} dari {total} menurut mesin',
    moveNotationTitle: 'Langkah dalam notasi catur',
    scoreTitle: 'Penilaian setelah langkah ini, dalam pion. Positif: putih lebih baik.',
    engineLineTitle: 'Varian yang diharapkan mesin: {coups}',
    playedTitle: 'Langkah yang kamu mainkan di partai',
    played: 'dimainkan',
    bestTitle: 'Pilihan pertama mesin di posisi ini: yang seharusnya dimainkan',
    best: 'terbaik',
    summary: 'Ringkasan partai',
    accuracy: 'akurasi',
    noTurningPoint:
      'Tidak ada langkah yang membalikkan partai: keunggulan tidak pernah tiba-tiba berpindah.',
    keyMoments: 'Momen penting',
    winner: 'Pemenang partai',
    averageLossOf: 'kehilangan rata-rata: {acpl} per seratus pion ·',
    performanceOf: 'performa di partai ini ≈ {elo} Elo',
    performanceTitle:
      'Nilai langkah-langkah di partai ini, bukan peringkatmu. Satu blunder cukup untuk kalah di partai yang bagus, dan lawan lemah mempercantik angkanya.',
    analyse: 'Mulai analisis',
    analysing: 'Menganalisis…',
    bestMove: 'Langkah terbaik',
    yourMove: 'Langkahmu',
    stopSpeaking: 'Berhenti membaca',
  },

  ia: {
    title: 'Asisten AI',
    optional: 'Opsional. Semua yang lain di aplikasi berjalan tanpanya.',
    blurbBefore:
      'Penjelasan tiap langkah ditulis aplikasi sendiri, luring dan tanpa kunci. Dengan menghubungkan akunmu, kamu mendapat satu hal lagi:',
    blurbStrong: 'seluruh partai ditinjau dan pertanyaanmu sendiri dijawab',
    blurbAfter: '— “bagaimana kalau aku main lain?”, “kenapa petak itu lemah?”.',
    enable: 'Aktifkan asisten',
    enableHint: 'Dengan akunmu sendiri, atau layanan gratis yang tidak memerlukannya.',
    provider: 'Penyedia',
    onYourMachine: 'di komputermu',
    keyRequired: 'perlu kunci',
    keyOptional: 'kunci opsional',
    apiKey: 'Kunci API',
    pasteKey: 'Tempel kuncimu di sini',
    keyOptionalPlaceholder: 'Biarkan kosong jika layanan tidak memintanya',
    keyStorage:
      'Hanya disimpan di peramban ini, tidak di server kami dan tidak terkait dengan akunmu.',
    model: 'Model',
    refreshList: 'Segarkan daftar',
    pickModel: '— pilih model —',
    savedModel: '{modele} (tersimpan)',
    noModelLocal:
      'Tidak ada model yang ditemukan. Jalankan layanannya, unduh sebuah model, lalu segarkan.',
    noModelRemote:
      'Masukkan kunci untuk melihat daftar, atau ketik pengenal model yang dipakai penyediamu.',
    retiredModel:
      'Model ini dari generasi yang sudah dihentikan. Panggilan pertama akan gagal, jadi pilih yang lebih baru.',
    seeModels: 'Lihat model dari {fournisseur} ↗',
    answerLength: 'Panjang jawaban',
    lengthShort: 'sangat singkat',
    lengthMedium: 'sedang',
    lengthLong: 'panjang',
    testConnection: 'Uji koneksi',
    testOk: 'menjawab',
    testKo: 'gagal',
    answers: 'Asisten menjawab.',
    noAnswer: 'Asisten tidak menjawab.',
    remoteKeyBefore: 'Kuncimu tersimpan di peramban ini dan hanya dikirim ke',
    remoteKeyMiddle: '. Karena peramban melarang panggilan langsung ke layanan ini, permintaannya',
    remoteKeyStrong: 'melewati server ini',
    remoteKeyAfter:
      ', yang meneruskannya tanpa menyimpan apa pun. Pada server yang tidak kamu kelola sendiri, itu berarti memercayai pengelolanya; layanan lokal tidak punya kelemahan ini.',
    localKeyBefore:
      'Layanan ini berjalan di komputermu: perambanmu berbicara langsung dengannya, dan',
    localKeyStrong: 'tidak ada yang melewati server kami',
    localKeyAfter:
      '. Jika panggilan gagal, biasanya layanan itu harus diizinkan menjawab halaman web (variabel',
    localKeyEnd: 'untuk Ollama).',
    keysCleared: 'Kunci dihapus dari peramban ini.',
    clearKeys: 'Hapus semua kunciku dari peramban ini',
    otherService: 'Layanan lain',
    removeProvider: 'Hapus {nom}',
    customName: 'Nama',
    customUrl: 'Alamat API',
    customUrlHint: 'Alamat dasar yang kompatibel dengan OpenAI, tanpa “/chat/completions”.',
    customAdd: 'Tambah',
    addOpenAiService: 'Tambah layanan yang kompatibel dengan OpenAI',
    badAddress: 'Alamat tidak valid.',
    badAddressHint: 'Contoh: https://api.groq.com/openai/v1',
    defaultCustomName: 'Layanan kompatibel OpenAI',
    groupFree: 'Gratis',
    groupAccount: 'Dengan akunmu',
    noKeyNeeded: 'tanpa kunci',
    freeKey: 'kunci gratis',
    someModelsFree: 'sebagian gratis',
    getKey: 'Buat kunci di {fournisseur} ↗',
    mayLog: 'Permintaan gratis mungkin disimpan oleh penyedia ini.',
    nonCommercial: 'Gratis hanya untuk penggunaan nonkomersial.',
    keyIsBilled: 'Gratis tanpa kunci. Jika kamu memasukkan kunci, pemakaian akan ditagih.',
    emptyAnswer:
      'Model tidak menjawab apa-apa. Coba lagi, atau pilih model lain di setelan asisten.',
    freeLimit:
      'Batas gratis layanan ini sudah tercapai. Pilih penyedia gratis lain, atau coba lagi nanti.',
    cutShort: 'Jawaban berhenti sebelum selesai.',
    gameTitle: 'Tinjauan partai oleh AI',
    gameInvite:
      'AI menelaah partaimu dari analisis mesin: apa yang menentukannya, dan apa yang perlu dilatih.',
    gameConnect: 'Hubungkan AI',
    gameStart: 'Tinjau partai',
    gameWarning: 'Ditulis oleh AI, jadi bisa keliru. Angka dari mesin yang berlaku.',
    gameSettings: 'Setelan asisten AI',
    askHabit: 'Kesalahan apa yang terus berulang?',
    askTraining: 'Apa yang harus kulatih minggu ini?',
  },

  commentary: {
    winChancesLost: ' · −{n} poin peluang menang',
    best: 'terbaik',
    listenWhy: 'Dengarkan alasan {coup}',
    listenExplanationOf: 'Dengarkan penjelasan {coup}',
    playInstead: '{coup}: lebih baik ini',
    notReplayable: 'Langkah itu tidak bisa diulang di posisi ini.',
    notReplayableHint: 'Menjelaskannya hanya akan mengarang.',
    placeholder:
      'Mode komentar aktif. Setelah setiap langkah kamu melihat apa yang bisa dimainkan: tiga pilihan terbaik beserta alasannya.',
    staleBefore: 'Tentang langkahmu',
    staleAfter: '– posisinya sudah berubah sejak itu.',
    check: 'Skak',
    mate: 'Skakmat',
    review: 'Lihat lagi',
    analysing: 'Menganalisis langkah…',
    muteVoice: 'Matikan suara',
    unmuteVoice: 'Nyalakan suara',
    replayFull: 'Dengarkan lagi penjelasan lengkap',
    replay: 'Dengarkan lagi penjelasan',
    hideBestMove: 'Sembunyikan langkah saran di papan',
    showBestMove: 'Tampilkan langkah saran di papan',
    bestMoveAria: 'Tampilkan langkah saran',
    resume: 'Lanjutkan partai',
    pauseToRead: 'Jeda untuk membaca',
    resumeShort: 'Lanjutkan',
    pauseShort: 'Jeda',
    whatYouCouldPlay: 'Yang bisa kamu mainkan',
    played: 'dimainkan',
    yourMoveBest: 'Langkahmu: yang terbaik',
    nothingBetter: 'Mesin tidak punya yang lebih baik.',
    disable: 'Matikan mode komentar',
    toggleTitle: 'Komentari setiap langkah secara langsung',
    mode: 'Mode komentar',
  },

  quality: {
    brilliant: 'Brilian',
    great: 'Langkah hebat',
    best: 'Langkah terbaik',
    excellent: 'Sangat baik',
    inaccuracy: 'Kurang akurat',
    mistake: 'Kesalahan',
    blunder: 'Blunder',
    miss: 'Kemenangan terlewat',
  },

  legend: {
    aria: 'Arti panah',
    safeWins: 'Kamu untung materi',
    safeWinsTitle: 'Langkah ini untungnya lebih besar daripada risikonya.',
    safeSquare: 'Petak aman',
    safeSquareTitle: 'Di sana buah tidak diserang, atau dilindungi.',
    evenTrade: 'Tukar seimbang',
    evenTradeTitle: 'Kamu kehilangan sebanyak yang kamu ambil.',
    losesPiece: 'Kamu kehilangan buah',
    losesPieceTitle: 'Buah akan diambil tanpa imbalan yang cukup.',
    played: 'Langkahmu',
    playedTitle: 'Langkah yang baru saja kamu mainkan.',
    playedBad: 'Langkahmu (kesalahan)',
    playedBadTitle: 'Langkah yang dimainkan: mesin menilainya jelas lebih buruk.',
    best: 'Lebih baik ini',
    bestTitle: 'Yang seharusnya dimainkan sebagai ganti langkahmu, di posisi sebelumnya.',
    hint: 'Petunjuk',
    hintTitle: 'Langkah yang disarankan petunjuk.',
    look: 'Perhatikan ini',
    lookTitle: 'Yang ditunjukkan pelatih kepadamu.',
    danger: 'Ancaman',
    dangerTitle: 'Langkah lawan yang perlu diwaspadai.',
    solution: 'Solusi',
    solutionTitle: 'Langkah yang diharapkan.',
    yourMoveNamed: '{coup}: langkahmu',
    insteadNamed: '{coup}: sebagai ganti langkahmu',
    playedNamed: '{coup}: langkah yang dimainkan',
    mistakeNamed: '{coup}: kesalahan',
  },

  learn: {
    title: 'Belajar',
    pageTitle: 'Belajar catur',
    intro:
      '{lecons} pelajaran terpandu, {etapes} langkah, dan suara yang menjelaskan setiap gerakan. Kamu bisa mulai dari nol: pelajaran pertama dimulai dengan papan kosong.',
    yourProgress: 'Kemajuanmu',
    lessonsOf: '{faites} / {total} pelajaran',
    resumeWhere: 'Lanjutkan dari tempat terakhir',
    whereToStart: 'Mulai dari mana',
    chapterN: 'bab {n}',
    stepOf: 'langkah {n} / {total}',
    stepsCount: '{n} langkah',
    chaptersCount: 'bab: {n}',
    expandAll: 'Buka semua',
    collapseAll: 'Tutup semua',
    chapterHeading: 'Bab {n}',
    doneOf: '{faites} / {total} selesai',
    resumable: 'bisa dilanjutkan',
    totalHours:
      'Seluruhnya sekitar {n} jam materi. Tidak ada pelajaran yang terkunci: pergi ke mana saja, dengan urutan apa saja.',
    palierTitle: 'Tingkatmu',
    palierBlurb:
      'Program yang diurutkan menurut hal yang paling banyak menghabiskan poin di tingkatmu, dan pola yang benar-benar kamu lewatkan.',
    palierDetail: 'Dari ratingmu atau tes dua belas posisi',
    principesTitle: 'Prinsip dan daftar periksa',
    principesBlurb:
      'Empat pertanyaan sebelum setiap langkah dan prinsip ketiga fase, masing-masing dengan pengecualiannya.',
    principesDetail: 'Daftar periksa juga muncul selama partaimu',
    ecouteTitle: 'Dengarkan programnya',
    ecouteBlurb:
      'Pelajaran dibacakan, tanpa menyentuh apa pun. Untuk mengulang sambil mengerjakan hal lain.',
    ecouteDetail: '{etapes} langkah berurutan',
    seanceTitle: 'Partai latihan',
    seanceShort: 'partai seputar satu tema',
    seanceBlurb:
      'Partai dengan tema yang diumumkan sebelum mulai dan rangkuman yang memberi tahu di mana tema itu muncul.',
    seanceDetail: 'Lawan sesuai tingkatmu',
    chapters: 'Bab',
    start: 'Mulai',
    resume: 'Lanjutkan',
    nextLesson: 'Pelajaran berikutnya',
    previousLesson: 'Pelajaran sebelumnya',
    correct: 'Benar!',
    showMe: 'Tunjukkan',
    levels: {
      beginner: 'Pemula',
      intermediate: 'Menengah',
      advanced: 'Mahir',
    },
  },

  train: {
    title: 'Latihan',
    intro:
      'Posisi yang sama, empat cara memakainya: mencari langkah tepat, mengenalinya dengan cepat, memecahkan satu per hari, atau mengukur tingkatmu.',
    puzzles: 'Teka-teki',
    puzzlesBlurb:
      'Satu posisi, satu langkah yang harus ditemukan. Kesulitannya mengikutimu, dan kesalahan tidak menutup latihan.',
    puzzlesDetail: '6 juta posisi · 12 tema · rating pribadi',
    rush: 'Puzzle rush',
    rushBlurb:
      'Sebanyak mungkin posisi sebelum waktu habis. Di sini tidak lagi menghitung, tapi mengenali.',
    rushDetail: '3 menit, 5 menit, atau bertahan hidup · tiga kesalahan dan babak selesai',
    daily: 'Tantangan harian',
    dailyBlurb:
      'Hanya satu posisi, sama untuk semua orang di tingkatmu. Berikutnya datang tengah malam.',
    dailyDetail: 'Dihitung untuk rangkaian dan misi harian',
    dailyDone: 'selesai',
    levelTest: 'Tes level',
    levelTestBlurb:
      'Dua belas posisi, lebih sulit atau lebih mudah sesuai jawabanmu. Di akhir, perkiraan tingkat dan apa yang perlu dilatih.',
    levelTestDetail: 'Enam menit · tidak mengubah Elo maupun rating teka-tekimu',
  },

  progress: {
    title: 'Berkembang',
    intro:
      'Pelajaran dan karier untuk belajar, posisi untuk berlatih, referensi di dekatmu. Tingkatmu memberi tahu harus mulai dari mana.',
    metaDesc: 'Tingkatmu, tes level, pelajaran terpandu, karier, dan teka-teki di satu tempat.',
    palier: 'Tingkatmu',
    palierBlurb: 'Yang paling banyak menghabiskan poin di levelmu dan pola yang kamu lewatkan.',
    palierDetail: 'Berdasarkan ratingmu atau tes level',
    levelTest: 'Tes level',
    levelTestBlurb:
      'Posisi yang makin sulit atau mudah sesuai jawabanmu. Di akhir, tingkat dan apa yang perlu dilatih.',
    levelTestDetail: 'Tidak mengubah Elo maupun rating teka-tekimu',
    lessons: 'Pelajaran terpandu',
    lessonsBlurb: 'Papan, suara yang menjelaskan tiap langkah, dan tidak ada yang terkunci.',
    lessonsDetail: '{n} pelajaran, dari aturan sampai repertoar pembukaan',
    career: 'Karier',
    careerBlurb: 'Bab untuk dilewati, masing-masing dengan pelajaran, teka-teki, dan duel.',
    careerDetail: 'Perlu akun agar kemajuanmu tersimpan',
    puzzles: 'Teka-teki',
    puzzlesBlurb: 'Satu posisi, satu langkah untuk ditemukan. Kesulitannya mengikutimu.',
    puzzlesDetail: 'Kesalahan tidak mengakhiri latihan',
    daily: 'Tantangan harian',
    dailyBlurb: 'Posisi yang sama untuk semua di levelmu. Berikutnya datang tengah malam.',
    dailyDetail: 'Dihitung untuk rangkaianmu',
    dailyDone: 'selesai',
  },

  level: {
    title: 'Tes level',
    intro:
      'Dua belas posisi, lebih sulit atau mudah sesuai jawabanmu. Di akhir, perkiraan level dan hal yang membuatmu maju.',
    howItWorks: 'Cara kerjanya',
    how1: 'Satu posisi, satu langkah, lalu berikutnya. Jika ketemu, berikutnya lebih sulit; jika tidak, lebih mudah. Tanpa petunjuk atau percobaan kedua.',
    how2: 'Posisi berasal dari katalog Lichess, dengan tingkat kesulitan yang diukur dari jutaan percobaan. Ini bukan pendapat, melainkan pengukuran.',
    how3: 'Tes ini tidak mengubah peringkat teka-teki maupun Elo-mu. Perlu enam menit.',
    lastTest: 'Tes terakhir: {elo}, {date}. Mengulang tes akan mengganti hasil itu.',
    start: 'Mulai tes',
    seeMyTier: 'Lihat tingkatku',
    loadFailed: 'Posisi gagal dimuat.',
    serviceDown: 'Layanan teka-teki tidak terjangkau.',
    needsCatalogue: 'Tes segera kembali. Sementara itu kamu bisa main satu partai.',
    levelSetFailed: 'Levelmu sudah terukur, tetapi lawan awal gagal diatur.',
    positionOf: 'Posisi {n} dari {total}',
    positionRating: 'peringkat {cote}',
    whiteToPlay: 'Giliran Putih: temukan langkah terbaik.',
    blackToPlay: 'Giliran Hitam: temukan langkah terbaik.',
    found: 'Ditemukan',
    missed: 'Meleset',
    theMoveWas: 'Langkahnya adalah',
    nothingToFix:
      'Belum ada yang perlu diperbaiki: tes mengukur, bukan mengajar. Motif ini akan muncul lagi di daftar akhir.',
    nextPosition: 'Posisi berikutnya',
    seeMyLevel: 'Lihat levelku',
    whereWeAre: 'Perkembangan pengukuran',
    nextAround: 'Posisi berikutnya sekitar',
    narrowing: 'Perkiraan makin tepat dengan setiap jawaban.',
    yourLevel: 'Perkiraan levelmu',
    foundOf: '{reussies} / {total} ditemukan',
    inGame: 'di partai, kira-kira: skala peringkat aplikasi',
    range: 'antara {bas} dan {haut}',
    pickedUp: 'Tes levelmu sudah diambil',
    pickedUpHint:
      'Peringkat awalmu {elo}, bukan dari nol. Partai-partai pertama akan menyesuaikannya.',
    unknownPosition: 'Salah satu posisi tes tidak ditemukan.',
    incoherentRun: 'Ini tidak tampak seperti tes yang diselesaikan.',
    onPuzzleScale: 'di skala teka-teki',
    twoNumbers:
      'Kedua angka berbeda dan itu wajar: teka-teki memberi tahu ada yang harus dicari, partai tidak pernah. Pakai yang pertama untuk memilih lawan, yang kedua untuk latihan.',
    yourTier: 'Tingkatmu',
    firstOpponentBefore: 'Lawan komputer pertama yang disarankan:',
    firstOpponentAfter:
      'Semua {paliers} tingkat tetap bisa dipilih dengan penggeser ke dua arah, dan ratingmu hanya berubah dengan bermain.',
    whatProgresses: 'Yang membuatku maju sekarang',
    playAtThisLevel: 'Main di level ini',
    retake: 'Ulangi tes',
  },

  tier: {
    sources: {
      partie: 'dari rating permainanmu',
      puzzle: 'perkiraan dari rating teka-tekimu',
      test: 'dari tes levelmu',
      declare: 'dari keteranganmu saat mendaftar',
    },
    title: 'Tingkatmu',
    intro:
      'Program yang disusun bukan per bab, tetapi menurut hal yang paling banyak merugikan poinmu di levelmu. Tidak ada materi baru, hanya urutannya.',
    yourLevel: 'Levelmu',
    nextTierFrom: 'Tingkat berikutnya mulai {min}: {nom}.',
    takeTest: 'Ikuti tes level',
    retake: 'Ulangi tes',
    fromDeclaration:
      'Angka ini berasal dari jawabanmu saat mendaftar, bukan dari pengukuran. Dua belas posisi cukup untuk memeriksanya.',
    stale:
      'Pengukuranmu berumur {jours} hari. Jika sejak itu kamu berlatih, program ini tidak cocok lagi.',
    testNeutral:
      'Dua belas posisi, enam menit. Tes tidak mengubah peringkatmu maupun peringkat teka-teki.',
    unknown:
      'Kami belum tahu levelmu: belum ada partai berperingkat atau teka-teki. Dua belas posisi cukup, dan tidak ada peringkat yang berubah.',
    showAnyway: 'Saya pemula, tetap tampilkan',
    weaknesses: 'Yang benar-benar kamu lewatkan',
    weaknessesCount: '{n} motif terukur',
    weaknessesHint:
      'Dihitung dari teka-tekimu, motif demi motif. Yang terlihat kurang dari lima kali tidak dihitung: dua salah dari dua tidak berarti apa-apa.',
    weaknessFound: '{n} dari {total} ditemukan',
    bestReturn: 'Yang paling menguntungkan sekarang',
    tierNamed: 'Tingkat',
    eloAndAbove: '{min} Elo ke atas',
    eloRange: '{min} – {max} Elo',
    leversCount: '{n} pengungkit, menurut hasilnya',
    practise: 'Praktikkan',
    practiseHint:
      'Partai latihan di tingkatmu: lawan sepadan, tema diumumkan dulu, mode komentar, dan ringkasan tempat tema itu muncul.',
    session: 'Partai latihan',
    sixTiers: 'Enam tingkat',
    backToMine: 'Kembali ke tingkatku',
    alreadySeen: 'sudah dilihat',
    lessonNamed: 'Pelajaran · {titre}',
    guidedLesson: 'Pelajaran terpandu',
    puzzlesOnTheme: 'Teka-teki tema ini',
    inGameSpeed: '({cadence}, partai: {parties})',
    inGameSpeedOne: '({cadence}, partai: {parties})',
    provisionalLeft: '— masih sementara: perlu setidaknya {n} partai lagi',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'Prinsip dan daftar periksa',
    intro:
      'Empat pertanyaan sebelum melangkah dan {n} prinsip panduan, masing-masing dengan kasus saat tidak berlaku.',
    theMemo: 'daftar periksa',
    beforeEveryMove: 'Sebelum setiap langkah.',
    memoHint:
      'Sepuluh detik, dengan urutan ini. Pertanyaan pertama paling penting dan paling sering dilupakan: di tingkat rendah, kesalahan tersering adalah memainkan rencana sendiri tanpa melihat langkah lawan.',
    showInGame: 'Tampilkan daftar selama partaiku',
    showInGameHint:
      'Panel lipat di bawah papan, saat melawan komputer. Matikan begitu sudah jadi kebiasaan: itulah tujuan setiap bantuan.',
    listTitle: 'Prinsip dan pengecualiannya',
    shownCount: '{n} ditampilkan',
    opening: 'Pembukaan',
    endgame: 'Permainan akhir',
    positional: 'Permainan posisional',
    phase: 'Fase partai',
    allPhases: 'Semua',
    middlegameShort: 'Permainan tengah',
    spokenPrinciple: '{regle} {pourquoi} Kecuali: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'Mempraktikkannya',
    practiseHint:
      'Prinsip yang dibaca tidak mengubah apa pun; prinsip yang diterapkan dua puluh kali berturut-turut mengubah segalanya. Karena itulah partai latihan mengumumkan tema sebelum dimulai.',
    readAloud: 'Setiap prinsip bisa didengarkan: pengeras suara di kanan.',
  },

  puzzles: {
    solutionSpoken: 'Jawabannya {coup}',
    title: 'Teka-teki',
    streakChip: '{n} beruntun',
    whiteToPlay: 'Putih melangkah',
    blackToPlay: 'Hitam melangkah',
    next: 'Teka-teki berikutnya',
    retry: 'Coba lagi',
    showSolution: 'Tampilkan solusi',
    themes: 'Tema',
    streak: 'Beruntun',
    loadFailed: 'Teka-teki gagal dimuat.',
    unusable: 'Teka-teki ini tidak bisa dipakai',
    unusableHint: 'Posisi teka-teki ini tidak cocok dengan solusinya. Yang berikutnya akan baik.',
    noneAvailable: 'Tidak ada teka-teki',
    emptyBase: 'Teka-teki segera kembali. Coba sebentar lagi.',
    serviceDown: 'Layanan teka-teki tidak terjangkau.',
    spokenWhite: 'Putih melangkah. Temukan langkah terbaik.',
    spokenBlack: 'Hitam melangkah. Temukan langkah terbaik.',
    onlyOne: 'Temukan langkah terbaik. Hanya ada satu.',
    findBest: '— temukan langkah terbaik',
    notIt: 'Bukan itu. Coba sekali lagi.',
    solutionIs: 'Solusi:',
    dailyDone: 'Tantangan hari ini selesai!',
    dailyAlreadyDone: 'sudah selesai hari ini',
    dailyOnlyOne: 'satu posisi saja',
    timedRun: 'Adu waktu',
    solvedTitle: 'Terpecahkan!',
    solvedDaily:
      'Itu posisi hari ini, sama untuk semua di levelmu. Berikutnya datang tengah malam.',
    solvedFirstTry: 'Sekali coba langsung benar. Itulah yang harus dilihat.',
    solvedAfterTries: 'Bagus. Kerjakan satu lagi bertema sama agar motifnya melekat.',
    failedTitle: 'Meleset',
    shouldHavePlayed: 'Langkahnya adalah',
    replayRevealed:
      'Mainkan lagi posisinya: dengan melangkah sendiri kamu akan mengenali motifnya sekali lihat.',
    replayOrReveal:
      'Mainkan lagi posisinya, atau minta solusi kalau buntu: dengan melangkah sendiri kamu akan mengenali motifnya.',
    whatToSee: 'Yang harus dilihat',
    puzzleRating: 'Peringkat teka-teki: {cote}',
    skip: 'Lewati',
    restart: 'Mulai lagi',
    myQuests: 'Misiku',
    leaveDaily: 'Teka-teki lain',
    seeCategory: 'Tampilkan kategori',
    accountHint:
      'Buat akun untuk mengikuti peringkat teka-teki dan tidak melihat posisi yang sama.',
    themeNames: {
      all: 'Semua',
      fork: 'Garpu',
      pin: 'Pin',
      skewer: 'Tusukan',
      discoveredAttack: 'Serangan terbuka',
      hangingPiece: 'Bidak menggantung',
      mateIn1: 'Mat 1 langkah',
      mateIn2: 'Mat 2 langkah',
      backRankMate: 'Mat baris belakang',
      sacrifice: 'Pengorbanan',
      promotion: 'Promosi',
      zugzwang: 'Zugzwang',
      trappedPiece: 'Bidak terjebak',
      quietMove: 'Langkah tenang',
    },
    dailyPuzzle: 'Teka-teki harian',
  },

  session: {
    badge: 'sesi',
    opponentLevel: '{elo} Elo · level {niveau}',
    atThisTier: 'di tingkat ini: {n}',
    title: 'Partai latihan',
    countOne: '{n} sesi',
    countMany: '{n} sesi',
    intro:
      'Satu partai lawan komputer: lawan setara, tema yang diumumkan lebih dulu, dan ringkasan yang memberi tahu di mana tema itu muncul.',
    whichLevel: 'Di level berapa',
    opponentBefore: 'Lawanmu:',
    opponentAfter:
      ', sekitar {elo} Elo, kira-kira setara denganmu. Sesi bukan uji kekuatan: kalau lawan terlalu kuat, temanya tidak pernah muncul.',
    whichTheme: 'Tentang tema apa',
    pickForMe: 'Pilihkan untukku',
    beforeStarting: 'Sebelum mulai',
    commentEachMove: 'Komentari setiap langkah',
    commentEachMoveHint:
      'Setelah tiap langkahmu, tiga pilihan terbaik beserta alasannya, dan yang disarankan diberi panah. Tanpa itu pun tetap enak dimainkan.',
    whatYouWatch: 'Yang kamu perhatikan',
    atTheEnd: 'Di akhir',
    debriefPromise:
      'Ringkasan akan menghitung posisi tempat “{theme}” muncul, untukmu dan melawanmu, dan menyebut langkahnya.',
    start: 'Mulai sesi',
    pickTheme: 'Pilih tema',
  },

  coach: {
    nav: 'Pelatihku',
    navHint: 'Mengikuti partaimu di Chess.com dan Lichess',
    metaTitle: 'Pelatihku',
    metaDesc:
      'Pelatih membaca partaimu di Chess.com dan Lichess, menganalisisnya, dan memberi tahu apa yang perlu dilatih.',
    title: 'Pelatihku',
    intro: 'Menganalisis partaimu di Chess.com dan Lichess, bahkan saat kamu tidak ada.',
    gateTitle: 'Pelatih memerlukan akun',
    gateWhy: 'Partai dan kesalahanmu disimpan atas namamu.',
    gain1: 'Partaimu di Chess.com dan Lichess, dianalisis otomatis',
    gain2: 'Kesalahanmu, siap diulang',
    gain3: 'Apa yang perlu dilatih dulu',
    loadFailed: 'Pelatihmu tidak bisa dihubungi.',
    saveFailed: 'Ini tidak bisa diubah sekarang.',
    toWorkOn: 'Perlu dilatih',
    opening: 'Pembukaan',
    middlegame: 'Permainan tengah',
    endgame: 'Permainan akhir',
    adviceOpening: 'Kamu paling banyak kehilangan di awal partai.',
    adviceMiddlegame: 'Kamu paling banyak kehilangan di tengah partai.',
    adviceEndgame: 'Kamu paling banyak kehilangan di akhir partai.',
    trainOpening: 'Latih pembukaanku',
    trainMiddlegame: 'Pecahkan teka-teki',
    trainEndgame: 'Mainkan permainan akhir',
    yourMistakes: 'Kesalahanmu',
    nothingStandsOut: 'Tidak ada yang menonjol',
    keepPlaying: 'Terus bermain: dengan lebih banyak partai, pelatihmu bisa bicara lebih banyak.',
    review: 'Ulangi {n} kesalahanku',
    reviewOne: 'Ulangi kesalahanku',
    won: 'Menang',
    drawn: 'Remis',
    lost: 'Kalah',
    accuracy: 'Akurasi',
    lastGames: 'Partai terakhir',
    noMistake: 'tanpa kesalahan',
    mistakes: '{n} kesalahan',
    mistakesOne: '1 kesalahan',
    accounts: 'Akun yang diikuti',
    follow: 'Ikuti',
    stop: 'Berhenti',
    stopAria: 'Berhenti mengikuti {service}',
    homeLink: 'Pelatihku · {n} kesalahan untuk diulang',
    homeLinkOne: 'Pelatihku · 1 kesalahan untuk diulang',
    followThis: 'Biarkan pelatih mengikuti partaiku',
    unknownPlayer: 'Nama tidak ditemukan.',
    stateWaiting: 'Pelatih mencari partaimu…',
    stateAnalysing: 'Menganalisis {n} partai…',
    stateAnalysingOne: 'Menganalisis 1 partai…',
    stateUpToDate: 'Terbaru',
    stateTrouble: 'Tidak ada jawaban, akan dicoba lagi.',
  },

  revoir: {
    nav: 'Kesalahanku untuk diulang',
    navHint: 'Kesalahanmu sendiri, muncul lagi di saat yang tepat',
    metaTitle: 'Kesalahanku untuk diulang',
    metaDesc:
      'Kesalahan dari analisismu kembali dengan jarak makin panjang sampai kamu memainkannya dengan benar.',
    title: 'Kesalahanku untuk diulang',
    intro:
      'Kesalahan dari analisismu datang ke sini. Temukan langkahnya dan posisi kembali nanti; kalau tidak, besok.',
    dueToday: 'Diulang hari ini: {n}',
    box: 'Kotak {n} dari {max}',
    findBetter: 'Temukan yang lebih baik dari {coup}',
    findBetterHint: 'Itu yang kamu mainkan di posisi ini. Ada yang lebih baik.',
    dontKnow: 'Aku tidak melihatnya',
    notThis: 'Bukan yang itu.',
    foundTitle: 'Ketemu',
    foundHint: 'Kembali: {date}.',
    missedTitle: 'Belum kali ini',
    missedHint: 'Kembali besok.',
    bestWas: 'Langkah terbaik:',
    youPlayed: 'Di partaimu:',
    why: 'Mengapa',
    next: 'Posisi berikutnya',
    finish: 'Selesai',
    doneTitle: 'Pengulangan selesai',
    doneScore: 'Ditemukan hari ini: {ok} dari {n}.',
    doneHint: 'Yang terlewat kembali besok, yang lain nanti.',
    backToProgress: 'Kembali ke Kemajuan',
    nothingDue: 'Tidak ada yang diulang hari ini',
    nothingDueHint: 'Pengulangan berikutnya: {date}.',
    noAnalysis: 'Belum ada analisis',
    noAnalysisHint:
      'Masuk lalu analisis salah satu partaimu: kesalahannya datang ke sini sampai kamu memainkannya dengan benar.',
    analyse: 'Analisis partai',
    noMistake: 'Tidak ada kesalahan',
    noMistakeHint: 'Analisis tersimpanmu tidak berisi kesalahanmu, atau warnamu tidak diketahui.',
    catchingUp: 'Mencari kesalahan di analisismu…',
    loadFailed: 'Kesalahanmu tidak bisa dimuat.',
    needsAccount: 'Mengulang kesalahan membutuhkan akun',
    needsAccountHint:
      'Kesalahan diambil dari analisis tersimpanmu, dan pengulangan harus menemukanmu esok hari: perlu diketahui milik siapa.',
    gateTitle: 'Mengulang kesalahan membutuhkan akun',
    gateWhy:
      'Posisinya diambil dari analisis tersimpanmu, dan jadwalnya harus mengingatmu dari hari ke hari.',
    gain1: 'Kesalahanmu dari setiap partai yang kamu analisis',
    gain2: 'Kembali setelah 1, 2, 4, 8, lalu 16 hari selama kamu menemukannya',
    gain3: 'Penjelasan tiap kesalahan setelah posisinya kamu mainkan',
  },

  mesOuvertures: {
    nav: 'Pembukaanku',
    navHint: 'Pilih lalu ulangi sampai hafal',
    metaTitle: 'Pembukaanku',
    metaDesc:
      'Pilih pembukaanmu dan ulangi langkah demi langkah, dengan jeda yang makin panjang, sampai hafal.',
    title: 'Pembukaanku',
    intro: 'Pilih pembukaanmu, lalu ulangi sampai hafal.',
    asWhite: 'Sebagai putih',
    asBlack: 'Sebagai hitam',
    pickOne: 'Pilih pembukaan pertama di bawah ini.',
    upToDate: 'Semua sudah selesai. Sesi berikutnya: {date}.',
    today: '{n} varian untuk dimainkan',
    todayOne: '1 varian untuk dimainkan',
    start: 'Mulai',
    progressOf: 'Kemajuan: {nom}',
    replay: 'Ulangi: {nom}',
    quit: 'Keluar',
    doneTitle: 'Sesi selesai',
    doneHint: 'Varianmu akan kembali pada waktu yang tepat.',
    backToList: 'Pembukaanku',
    yourMove: 'Apa langkahmu?',
    playThis: 'Mainkan {coup}',
    alsoPlayed: 'Itu juga dimainkan. Cari langkah yang satunya.',
    showMe: 'Tunjukkan',
    seen: 'Giliranmu, tanpa bantuan',
    clean: 'Tanpa kesalahan',
    again: 'Akan kembali di akhir sesi',
    fromMemory: 'Ulangi dari ingatan',
    next: 'Lanjut',
    train: 'Berlatih',
  },

  rush: {
    errorsOf: '{n} kesalahan dari {max}',
    errorsOfOne: '{n} kesalahan dari {max}',
    title: 'Adu waktu',
    whiteToPlay: 'Putih melangkah: temukan, cepat.',
    blackToPlay: 'Hitam melangkah: temukan, cepat.',
    hint: 'Teka-teki demi teka-teki, makin lama makin sulit. Tiga kesalahan dan selesai.',
    threeMinutes: '3 menit',
    threeMinutesHint: 'Paling menegangkan. Kamu berhenti menghitung dan mulai mengenali.',
    fiveMinutes: '5 menit',
    fiveMinutesHint: 'Cukup untuk menemukan ritme.',
    survival: 'Bertahan',
    survivalHint: 'Tanpa jam. Tiga kesalahan dan selesai.',
    preparing: 'Menyiapkan…',
    start: 'Mulai',
    footer:
      'Teka-teki mengajarimu menemukan; ini mengajarimu mengenali. Itulah yang paling kurang di partai cepat.',
    backToPuzzles: 'Kembali ke teka-teki',
    solvedCount: 'teka-teki selesai',
    solvedOne: 'teka-teki terpecahkan',
    recordIs: 'Rekormu:',
    puzzlesWord: 'teka-teki.',
    solvedWord: 'terpecahkan',
    newRecord: 'Rekor baru',
    recordStays: 'Rekormu tetap {n}.',
    playAgain: 'Main lagi',
    changeMode: 'Ganti mode',
    stopRun: 'Hentikan',
  },

  duel: {
    title: 'Duel teka-teki',
    hint: 'Teka-teki yang sama, tiga menit, paling banyak tiga kesalahan. Yang memecahkan lebih banyak menang.',
    challenge: 'Tantang',
    challengeFriend: 'Tantang teman',
    noFriends: 'Belum ada yang bisa ditantang',
    noFriendsHint: 'Tambahkan teman, lalu kembali ke sini.',
    addFriend: 'Tambah teman',
    needsAccount: 'Duel membutuhkan akun',
    from: '{pseudo} menantangmu duel teka-teki',
    detail: '{n} mnt · teka-teki yang sama',
    waitingAnswer: 'Menunggu jawaban {pseudo}…',
    waitingPlayer: 'Menunggu {pseudo}…',
    waitingHint: 'Duel dimulai begitu kalian berdua hadir.',
    declined: '{pseudo} menolak.',
    gone: 'Duel ini sudah tidak ada',
    allDuels: 'Pilih teman',
    getReady: 'Siap?',
    seriesOver: 'Kamu selesai!',
    waitingEnd: '{pseudo} masih bermain.',
    won: 'Kamu menang!',
    lost: 'Kamu kalah',
    draw: 'Seri',
    fewerErrors: 'Ditentukan oleh kesalahan.',
    rematch: 'Tanding ulang',
    stop: 'Berhenti',
    offline: 'Koneksi terputus. Mencoba lagi…',
  },

  correspondence: {
    daysLeft: 'sisa {n} hari',
    dayLeftOne: 'sisa {n} hari',
    title: 'Korespondensi',
    hint: 'Satu langkah saat kamu sempat. Tidak ada yang menunggu di depan layar.',
    needsAccount: 'Korespondensi memerlukan akun',
    needsAccountHint: 'Partai berminggu-minggu harus bisa menemukanmu lagi setiap kali.',
    moveRefused: 'Langkah ditolak.',
    noGame: 'Tidak ada partai. Mulai dengan seseorang dari kontakmu.',
    newGame: 'Partai baru',
    newGameHint: 'Dimulai dari layar main dengan memilih waktu dalam hari.',
    playSomeone: 'Main melawan seseorang',
    yourTurnIn: 'Giliranmu: {temps}',
    waiting: 'Menunggu',
    finished: 'selesai · {resultat}',
    yourTurnShort: 'giliranmu · {temps}',
    waitingShort: 'menunggu',
    overdue: 'lewat tenggat',
    hoursLeft: 'sisa {n} jam',
    resignConfirm: 'Menyerah di partai ini?',
    pickAGame: 'Pilih partai di kiri, atau mulai yang baru dengan seseorang dari daftarmu.',
    versus: 'melawan {nom}',
    youPlayDay: '· warnamu: {couleur} · hari per langkah: {n}',
    youPlayDays: '· warnamu: {couleur} · hari per langkah: {n}',
    gameOver: 'Partai selesai: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'Mat dasar',
        texte:
          'Mengemat raja sendirian: dengan menteri, benteng, dua benteng, dua gajah, dan akhirnya gajah dan kuda, satu-satunya yang butuh metode sungguhan. Tanpa teknik ini, unggul materi tidak ada gunanya.',
      },
      pawn: {
        nom: 'Permainan akhir pion',
        texte:
          'Hanya raja dan pion. Terlihat paling sederhana, tetapi paling kejam: satu langkah longgar mengubah menang menjadi remis. Di sinilah kamu belajar oposisi dan aturan bujur sangkar.',
      },
      bishop: {
        nom: 'Permainan akhir gajah',
        texte:
          'Gajah kuat di posisi terbuka tetapi hanya menguasai separuh petak. Dari situ muncul jebakan gajah salah warna, yang membuat permainan akhir unggul satu pion menjadi remis.',
      },
      knight: {
        nom: 'Permainan akhir kuda',
        texte:
          'Kuda itu lambat: perlu beberapa langkah untuk menyeberangi papan. Di sini letak raja jauh lebih menentukan daripada letak kuda.',
      },
      'knight-bishop': {
        nom: 'Gajah melawan kuda',
        texte:
          'Pertarungan klasik. Posisi terbuka dengan pion di kedua sayap: gajah berkuasa. Posisi tertutup dengan pion terkunci: kuda lebih unggul.',
      },
      'rook-pawn': {
        nom: 'Permainan akhir benteng dan pion',
        texte:
          'Paling sering muncul di partai sungguhan. Lucena, Philidor, benteng di belakang pion bebas: beberapa posisi kunci cukup untuk menyelamatkan atau memenangkan ratusan partai.',
      },
      'rook-pieces': {
        nom: 'Benteng melawan buah lain',
        texte:
          'Benteng melawan gajah, melawan kuda, melawan dua buah ringan. Kekuatan tak seimbang, tempat hitungan poin hampir tidak berarti.',
      },
      queen: {
        nom: 'Permainan akhir menteri',
        texte:
          'Menteri memberi skak terus-menerus: permainan akhir ini berjalan di ujung pisau, antara menang paksa dan skak abadi.',
      },
    },
    configurations: '{n} konfigurasi',
    solvedOf: '{n} / {total} terpecahkan',
    drawHeld: 'Remis bertahan!',
    missingBase: 'Permainan akhir tidak tersedia',
    source: 'Posisi diambil dari {depot}, dengan lisensi GPL-3.0.',
    missingBaseHint: 'Permainan akhir segera kembali. Coba lagi sebentar lagi.',
    title: 'Latihan permainan akhir',
    intro:
      '{n} posisi terklasifikasi. Kamu diberi tujuan, menang atau menahan remis, dan komputer bertahan sebaik mungkin. Harus dimainkan sampai selesai: tidak ada solusi untuk dihafal.',
    yourObjective: 'Tujuanmu',
    piecesCount: '{n} buah',
    solved: 'permainan akhir terpecahkan',
    difficultyOf: 'kesulitan {n}/5',
    spokenDraw: 'Kamu bermain {couleur}. Tahan remis.',
    spokenMate: ' Paling cepat mat dalam {n} langkah.',
    playAndWin: 'Kamu bermain {couleur}. Menangkan posisi ini.{mat}',
    allFamilies: 'Semua kelompok',
    win: 'Menang',
    holdDraw: 'Tahan remis',
    mateIn: ' · mat dalam {n}',
    winWithMate: 'Menang: paling cepat mat dalam {n} langkah',
    wonMessage: 'Menang. Tekniknya sudah kamu kuasai.',
    drawnMessage: 'Remis bertahan. Persis itu yang dibutuhkan.',
    thisExercise: 'latihan ini',
    listenInstruction: 'Dengarkan instruksi',
    youPlay:
      'Kamu bermain {couleur}. Komputer bertahan sekuat tenaga: tidak ada yang diberikan cuma-cuma.',
    won: 'Menang!',
    missed: 'Tujuan tidak tercapai',
    lost: 'Posisi kalah',
    retryWin:
      'Posisinya menang. Coba lagi: di permainan akhir, satu ketidaktepatan cukup untuk membuang semuanya.',
    retryDraw: 'Kamu harus bertahan. Coba lagi sambil mencari petak yang tepat untuk rajamu.',
    acquired: 'Teknik dikuasai. Lanjut ke posisi berikutnya, sedikit lebih sulit.',
    fiftyMoves:
      'Aturan lima puluh langkah berlaku: tanpa kemajuan, partai dinyatakan remis, dan itu kegagalan jika tujuannya menang.',
  },

  clock: {
    noMove: 'Belum ada langkah tercatat.',
    noMoveHint: 'Hubungkan papan elektronik agar partainya tercatat sendiri.',
    intro:
      'Letakkan perangkat di antara kedua pemain. Masing-masing menyentuh sisinya setelah melangkah, seperti jam mekanik. Dengan papan elektronik tidak perlu menyentuh apa pun: papan melihat langkah, mengganti jam, dan mencatat partai.',
    start: 'Mulai: putih melangkah',
    startHint: 'Sentuhan pertama menjalankan jam putih tanpa mengurangi waktu.',
    analyse: 'Analisis partai',
    asSeenByBoard: 'Partai seperti yang dilihat papan',
  },

  savedAnalyses: {
    sourceLocal: 'Partai yang dimainkan di sini',
    sourceChesscom: 'Diimpor dari Chess.com',
    sourceLichess: 'Diimpor dari Lichess',
    sourcePgn: 'PGN tempelan',
    depth: 'kedalaman {n}',
    accuracy: 'akurasi: {n}%',
    unshareAria: 'Berhenti membagikan analisis {blancs} – {noirs}',
    shareAria: 'Bagikan analisis {blancs} – {noirs}',
    title: 'Analisismu',
    unshare: 'Berhenti membagikan: tautannya tidak berfungsi lagi',
    share: 'Bagikan lewat tautan, tanpa akun',
    forget: 'Lupakan analisis ini',
    forgetNamed: 'Lupakan analisis {blancs} – {noirs}',
    removeFailed: 'Tidak bisa ditarik.',
    linkRemoved: 'Tautan ditarik',
    linkRemovedHint: 'Analisis tidak bisa dibuka lagi lewat tautan itu.',
    shareFailed: 'Tidak bisa dibagikan.',
    linkCopied: 'Tautan disalin',
    shareLink: 'Tautan berbagi',
    deleteFailed: 'Tidak bisa dihapus.',
    hint: 'Sudah dihitung: langsung terbuka, mesin tidak bekerja lagi.',
  },

  streak: {
    days: '{n} hari',
    dayOne: '{n} hari',
    daysShort: '{n} h',
    record: 'rekor: {n}',
    inARow: '{n} hari beruntun',
    inARowOne: '{n} hari beruntun',
    goToDaily: 'hari beruntun: ke tantangan harian',
    seeStreak: 'hari beruntun: lihat rangkaianmu',
    streakOf: '{n} beruntun',
    lastSevenDays: 'tujuh hari terakhir · hari ini di kanan',
    resetsToZero: 'Satu hari kosong, dan api mulai lagi dari nol.',
    todayBefore: 'Hari ini:',
    questsOf: 'dari {total} misi.',
    questOf: 'dari {total} misi.',
    atStake: ' Rangkaianmu terancam putus.',
    dailyAlreadyDone: 'Tantangan harian sudah selesai',
    takeDaily: 'Ke tantangan harian',
    ofOneDay: '{n} hari beruntun',
    ofDays: '{n} hari beruntun',
    dayCounts:
      'Satu hari dihitung begitu salah satu dari {n} misi selesai, dan tantangan harian adalah salah satunya.',
    otherQuests: 'Lihat {n} misi lainnya',
  },

  stakes: {
    listenStakes: 'Dengarkan intinya: {nom}',
    spoken:
      '{nom}. {idee} Struktur: {structure} Rencana Putih: {planBlancs} Rencana Hitam: {planNoirs} Jebakannya: {piege}',
    forWhite: 'untuk putih',
    forBlack: 'untuk hitam',
    whitePlan: 'Rencana putih',
    blackPlan: 'Rencana hitam',
    structure: 'Struktur',
    trap: 'Jebakan',
    guidedLesson: 'Pelajaran terpandu',
    seeOnBoard: 'Lihat di papan',
  },

  errors: {
    somethingWrong: 'Ada yang salah',
    somethingWrongHint:
      'Layar tidak bisa ditampilkan. Ini bukan salahmu dan mungkin tidak permanen: biasanya cukup coba lagi.',
    notFound: 'Halaman ini tidak ada',
    notFoundHint:
      'Alamatnya mungkin sudah lama, atau partai, profil, atau studi yang kamu cari sudah dihapus.',
    incidentRef: 'Nomor insiden:',
    backHome: 'Kembali ke beranda',
    playAGame: 'Main satu partai',
  },

  arenas: {
    running: 'Berlangsung',
    scheduled: 'Mendatang',
    finished: 'Selesai',
    createFailed: 'Gagal dibuat.',
    created: 'Arena dibuat.',
    createdHint: 'Mulai lima menit lagi.',
    soloBlurb:
      'Kamu melawan komputer. Tiga sampai tujuh lawan, kekuatan pilihan atau beragam, klasemen dari poin.',
    title: 'Arena',
    hint: 'Datang dan pergi sesukamu. Begitu partai selesai, kamu langsung dapat lawan baru.',
    namePlaceholder: 'Nama arena: “Blitz Kamis”',
    nameAria: 'Nama arena baru',
    create: 'Buat',
    createHint: '3 menit per partai, arena 45 menit, mulai 5 menit lagi.',
    none: 'Tidak ada arena',
    noneSignedIn: 'Buat satu: mulai lima menit lagi, cukup waktu untuk yang lain datang.',
    noneSignedOut: 'Masuk untuk membuat arena.',
    footer:
      'Arena hanya seru jika ramai: bertiga itu ruang tunggu yang menyamar. Beri tahu teman sebelum membukanya.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'Pembukaan sayap',
        texte: 'Semua yang bukan 1.e4 maupun 1.d4 d5: Inggris, Réti, Belanda, Benoni.',
      },
      B: {
        nom: 'Permainan setengah terbuka',
        texte: '1.e4 dijawab selain 1…e5: Sisilia, Caro-Kann, Pirc, Skandinavia.',
      },
      C: {
        nom: 'Permainan terbuka dan Prancis',
        texte: '1.e4 e5: Spanyol, Italia, Gambit Raja, ditambah Pertahanan Prancis.',
      },
      D: {
        nom: 'Permainan tertutup dan Grünfeld',
        texte: '1.d4 d5: Gambit Menteri dengan cabangnya yang tak terhitung, ditambah Grünfeld.',
      },
      E: {
        nom: 'Pertahanan India',
        texte: '1.d4 Nf6 tanpa 2…d5: Nimzo-India, India Menteri, India Raja, Katalan.',
      },
    },
    englishName: 'Nama Inggris: {nom}',
    movesCount: '{n} langkah',
    movesCountOne: '{n} langkah',
    gamesCount: '{n} partai',
    moveGames: '{coup}: {n} partai',
    title: 'Pembukaan',
    whiteWins: 'Putih',
    blackWins: 'Hitam',
    catalogued: '{n} pembukaan di katalog.',
    bothColours: 'Kamu memainkan kedua warna',
    bothColoursAfter:
      '— ini papan belajar, tidak ada yang membalas. Maju langkah demi langkah dan lihat ke mana tiap cabang menuju.',
    stakesLink: 'Inti dari {n} pembukaan tingkat klub',
    exactlyListed: 'Posisi tercatat persis.',
    lastKnown: 'Posisi terakhir yang dikenal pada langkah {n}. Kamu sudah keluar dari teori.',
    startHint:
      'Mainkan langkah pertama di papan atau pilih pembukaan dari daftar. Setiap cabang punya nama dan kode: kamu akan melihat pembukaannya makin jelas.',
    unlisted: 'Posisi ini tidak ada di katalog. Mainkan langkah yang dikenal atau pilih pembukaan.',
    continuations: 'Lanjutan teori',
    searchOpening: 'Cari pembukaan atau kode ECO…',
    searchAria: 'Cari pembukaan',
    searchTitle: 'Cari pembukaan',
    searchHint: 'Ketik nama (Sisilia, Prancis, Gambit Menteri) atau pilih jilid ECO di atas.',
    datasetNote: 'Data {source}, domain publik (CC0).',
    bandBeginner: 'Pemula',
    bandClub: 'Klub',
    bandStrong: 'Kuat',
    whatIsPlayed: 'Yang dimainkan di sini',
    coverageBefore: 'Statistik mencakup',
    coverageStrong: '{n} langkah pertama',
    coverageAfter: '. Setelah itu, setiap posisi terlalu jarang untuk membuat persentase bermakna.',
    tooRare:
      'Kurang dari empat puluh partai di tingkat ini dari posisi ini: terlalu sedikit untuk mengatakan sesuatu yang jujur. Kamu sudah di luar jalur umum.',
    footer:
      '{parties} partai · langkah {coup} dari {total} yang tercakup · persentase kedua adalah skor pihak yang melangkah, remis dihitung setengah poin.',
  },

  chapitres: {
    c1: {
      titre: 'Buah catur dan jalannya',
      objectif: 'Menjalankan semua buah, dan mengenali skakmat.',
    },
    c2: {
      titre: 'Jangan biarkan ada yang menggantung',
      objectif: 'Sebelum tiap langkah, periksa apa yang bisa dimakan lawan.',
    },
    c3: {
      titre: 'Keluarkan buahmu',
      objectif: 'Kembangkan, rokade, kuasai pusat, dalam urutan itu.',
    },
    c4: {
      titre: 'Garpu dan pin',
      objectif: 'Temukan dua motif yang paling banyak memenangkan partai.',
    },
    c5: {
      titre: 'Selesaikan partai yang menang',
      objectif: 'Mat dengan menteri, lalu dengan benteng. Tanpa ragu.',
    },
    c6: {
      titre: 'Bertahan dari serangan',
      objectif: 'Jangan panik: bertahan, lalu pukul di pusat.',
    },
    c7: {
      titre: 'Hitung materi',
      objectif: 'Ketahui apakah pertukaran itu bagus sebelum melakukannya.',
    },
    c8: {
      titre: 'Pembukaan milikmu sendiri',
      objectif: 'Mainkan delapan langkah pertama tanpa berpikir, dengan warna apa pun.',
    },
    c9: {
      titre: 'Terima atau tolak gambit',
      objectif: 'Timbang pion yang ditawarkan dengan waktu yang harus dibayar.',
    },
    c10: {
      titre: 'Permainan akhir pion',
      objectif: 'Menangkan permainan akhir yang semua orang kalah: raja dan pion.',
    },
    c11: {
      titre: 'Rencana, bukan langkah',
      objectif: 'Pilih satu kelemahan lawan, lalu mainkan tiga langkah ke arahnya.',
    },
    c12: {
      titre: 'Tanpa jaring pengaman',
      objectif: 'Satu partai penuh, tanpa petunjuk dan tanpa komentar. Hanya kamu.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'Langkah pertama',
      condition: 'Selesaikan bab 1',
    },
    'sans-faute': {
      nom: 'Tanpa cela',
      condition: 'Raih tiga bintang di satu bab',
    },
    triplette: {
      nom: 'Hat-trick',
      condition: 'Tiga bintang di tiga bab',
    },
    tacticien: {
      nom: 'Ahli taktik',
      condition: 'Pecahkan 25 teka-teki karier',
    },
    erudit: {
      nom: 'Berwawasan',
      condition: 'Lihat kedua belas pelajaran karier',
    },
    revanche: {
      nom: 'Balas dendam',
      condition: 'Menang setelah tiga kekalahan beruntun',
    },
    expeditif: {
      nom: 'Kilat',
      condition: 'Menangkan partai dalam kurang dari 25 langkah',
    },
    chirurgien: {
      nom: 'Tangan mantap',
      condition: 'Menangkan duel tanpa minta bantuan',
    },
    'mi-chemin': {
      nom: 'Setengah jalan',
      condition: 'Capai bab 7',
    },
    'sans-filet': {
      nom: 'Tanpa jaring pengaman',
      condition: 'Selesaikan bab 12',
    },
    couronne: {
      nom: 'Mahkota',
      condition: 'Selesaikan seluruh karier',
    },
  },

  career: {
    tag: 'Mode karier',
    intro:
      'Dari “tahu cara buah bergerak” sampai “satu partai penuh tanpa pengaman”. Setiap bab berisi satu pelajaran, lima teka-teki, dan lawan yang dipilih karena apa yang dilatihnya darimu.',
    needsAccount: 'Karier mengingat posisimu.',
    needsAccountHint:
      'Akun menyimpan kemajuanmu di dua belas bab. Gratis: nama pengguna dan kata sandi.',
    restartConfirm: 'Mulai lagi karier dari bab pertama?',
    restartHint: 'Bintang, poin, dan pencapaian kariermu akan dihapus.',
    restartAction: 'Mulai dari awal',
    restarted: 'Karier disetel ulang.',
    restartFailed: 'Tidak bisa memulai ulang.',
    finished: 'Karier selesai.',
    finishedHint:
      'Kedua belas bab sudah kamu lewati. Berikutnya dimainkan melawan manusia: di situlah kejutan sesungguhnya dimulai.',
    challengeSomeone: 'Tantang seseorang',
    doItAllAgain: 'Ulangi semuanya',
    restart: 'Mulai ulang',
    starsTitle: 'Bintang dari semua bab',
    badgesTitle: 'Pencapaian terbuka',
    losingStreak: '{n} kekalahan beruntun: biasa terjadi.',
    easedBefore: 'Lawan turun ke',
    easedAfter:
      'untuk percobaan ini, supaya kamu menemukan ritme lagi. Mengulang pelajaran sering lebih membantu daripada satu partai lagi: di sana dijelaskan apa yang menghabiskan poinmu.',
    easedNone:
      'Lawanmu sudah yang terlemah di tangga: tidak ada yang lebih ringan. Mengulang pelajaran sering lebih membantu daripada satu partai lagi: di sana dijelaskan apa yang menghabiskan poinmu.',
    reviewLesson: 'Ulangi pelajaran',
    playAnyway: 'Tetap main',
    comingUp: 'segera hadir',
    starsOf3: '{n}/3 bintang',
    chapterOf: 'Bab {n} dari {total}',
    allDone: 'Semua selesai: bab berikutnya terbuka.',
    streakNote: '{n} kekalahan: tidak dihitung merugikanmu, hanya kemenangan yang membawamu maju.',
    streakNotePlural:
      '{n} kekalahan: tidak dihitung merugikanmu, hanya kemenangan yang membawamu maju.',
    badges: 'Pencapaian · {obtenus} / {total}',
  },

  friends: {
    declineRequestOf: 'Tolak permintaan {pseudo}',
    nowFriends: '{pseudo} juga sudah memintamu: kini kalian berteman.',
    requestSent: 'Permintaan dikirim ke {pseudo}.',
    watchGameOf: 'Tonton partai {pseudo} melawan {adversaire}',
    seeProfileOf: 'Lihat profil {pseudo}',
    title: 'Temanku',
    hint: 'Tambahkan orang yang bermain denganmu dan mulai partai dengan satu klik.',
    needsAccount: 'Kontak memerlukan akun',
    needsAccountHint:
      'Teman dicari lewat nama pengguna, jadi kamu perlu satu. Sepuluh detik, tanpa email.',
    challengeSent: 'Tantangan dikirim ke {pseudo}.',
    challengeSentHint: 'Menunggu jawaban.',
    copyRefused: 'Browser menolak menyalin.',
    copyRefusedHint: 'Pilih tautannya secara manual.',
    inviteTitle: 'Undang orang yang belum ada di sini',
    inviteHint: 'Kirim tautan ini. Begitu akunnya dibuat, kalian langsung berteman.',
    oneRequest: 'Satu permintaan pertemanan',
    manyRequests: '{n} permintaan pertemanan',
    accept: 'Terima',
    decline: 'Tolak',
    addExisting: 'Tambah orang yang sudah terdaftar',
    searchPlaceholder: 'Nama pengguna…',
    searchAria: 'Cari pemain',
    nobodyNamed: 'Tidak ada yang bernama itu. Kirim saja tautan undangan.',
    add: 'Tambah',
    myBook: 'Kontakku',
    timeControl: 'Kontrol waktu',
    emptyBook:
      'Belum ada siapa pun. Kirim tautan undangan, atau cari nama orang yang sudah terdaftar.',
    cancelChallenge: 'Tarik tantangan ini',
    challengeSomeone: 'Tantang {pseudo}',
    play: 'Main',
    removeFromBook: 'Hapus {pseudo} dari daftar',
    remove: 'Hapus {pseudo}',
    pendingRequests: 'Permintaan pertemanan tertunda:',
    pendingGames: 'Partai menunggu',
    linkGame: 'Partai lewat tautan',
    ratedSuffix: ' · berperingkat',
    join: 'Gabung',
    deleteGame: 'Hapus partai ini',
    expired: 'kedaluwarsa',
    expiresIn: 'berakhir dalam {temps}',
    online: 'Daring',
    offline: 'Luring',
  },

  password: {
    title: 'Lupa kata sandi',
    disabled: 'Pemulihan lewat email tidak aktif di server ini.',
    intro: 'Tulis alamat akunmu: kami kirim tautan untuk memilih kata sandi baru.',
    notPossible: 'Belum bisa di sini',
    notPossibleHint: 'Server ini sedang tidak mengirim email, jadi tidak bisa mengirim tautan.',
    askTheHost:
      'Tulis ke pengelola situs ini: aksesmu bisa dikembalikan. Kata sandimu tidak berubah.',
    backToSignIn: 'Kembali ke halaman masuk',
    sent: 'Terkirim',
    sentBody: 'Jika alamat ini milik sebuah akun, tautannya sedang dikirim. Berlaku satu jam.',
    checkSpam: 'Belum ada setelah beberapa menit? Periksa folder spam.',
    emailLabel: 'Alamat email',
    emailHint: 'Alamat yang kamu berikan saat mendaftar.',
    sending: 'Mengirim…',
    sendLink: 'Kirim tautan',
    requestFailed: 'Permintaan gagal.',
    serverUnreachable: 'Server tidak bisa dihubungi.',
    noEmailNote: 'Hanya akun dengan alamat terkonfirmasi yang bisa dipulihkan.',
  },

  profile: {
    unavailable: 'Profil tidak tersedia',
    addressConfirmed: 'Alamat terkonfirmasi: {adresse}',
    eloAndPeak: 'Elo {elo} · tertinggi {record}',
    winsShort: '{n} M',
    drawsShort: '{n} R',
    lossesShort: '{n} K',
    statistics: 'Statistik',
    weaknesses: 'Perlu dilatih',
    memberSinceDate: 'Anggota sejak {date}',
    sinceGames: 'sejak {date}, dari {parties} partai berating.',
    seeYouSoon: 'Sampai jumpa!',
    deleteFailed: 'Tidak bisa dihapus.',
    gameNotFound: 'Partai tidak ditemukan.',
    gameNotFoundHint: 'Mungkin sudah dihapus.',
    analysisFailed: 'Analisis tidak bisa dilakukan.',
    noSuchAccount: 'Tidak ada akun bernama “{pseudo}”.',
    serviceDown: 'Layanan profil tidak merespons. Coba sebentar lagi.',
    seeLeaderboard: 'Lihat papan peringkat',
    yourRatings: 'Peringkatmu',
    theirRatings: 'Peringkat pemain',
    detailedStats: 'Statistik lengkap',
    noRatedGame: 'Tidak ada partai berperingkat',
    noRatedGameHint: 'Rating muncul setelah partai berating pertama melawan akun lain.',
    challengeFriend: 'Tantang teman',
    ratingHistoryTitle: 'Perkembangan peringkat',
    recentGames: 'Partai terbaru',
    noGameSaved: 'Tidak ada partai tersimpan',
    unlistedOpening: 'pembukaan tak terdaftar',
    halfMoves: '{n} setengah langkah',
    accuracySuffix: ' · akurasi {n}%',
    analyseThisGame: 'Analisis partai ini',
    analyseAgainst: 'Analisis partai melawan {adversaire}',
    forgetThisGame: 'Hapus partai ini dari riwayatmu',
    forgetAgainst: 'Hapus partai melawan {adversaire}',
    collapseList: 'Ciutkan daftar',
    showOthers: 'Tampilkan {n} partai lainnya',
    yourAccount: 'Akunmu',
    signOut: 'Keluar',
    highestLowest: 'Tertinggi: {max} · terendah: {min}',
    today: 'hari ini',
    yesterday: 'kemarin',
    daysAgo: '{n} hr lalu',
    weeksAgo: '{n} mgg lalu',
    emailToConfirm: 'Alamat perlu dikonfirmasi',
    emailNoMail:
      ' Server ini belum mengirim email: konfirmasi belum bisa dilakukan, tetapi alamatmu tetap tersimpan.',
    emailUntilThen:
      ' Sampai saat itu, alamat ini belum bisa dipakai untuk memulihkan kata sandimu.',
    linkResent: 'Tautan dikirim ulang.',
    linkResentHint: 'Periksa kotak masukmu.',
    emailSent: 'Terkirim',
    emailUnavailable: 'Tidak tersedia',
    emailConfirm: 'Konfirmasi',
  },

  stats: {
    whatMeans: 'Arti {mot}',
    colourSplit: '{blancs} dengan putih, {noirs} dengan hitam',
    title: 'Statistikku',
    hint: 'Dari {n} partaimu yang selesai.',
    needsAccount: 'Statistik memerlukan akun',
    needsAccountHint: 'Dihitung dari partai tersimpan: kami perlu tahu mana yang milikmu.',
    noGame: 'Belum ada partai berperingkat',
    noGameHint: 'Mainkan beberapa partai dengan teman: statistikmu akan muncul di sini.',
    days30: '30 hari',
    year1: '1 tahun',
    all: 'Semua',
    allGames: 'Semua partai',
    asWhite: 'Dengan Putih',
    asBlack: 'Dengan Hitam',
    gamesCount: '{n} partai',
    weakSpot: 'Titik lemahmu:',
    thisOpening: 'pembukaan ini',
    unlistedOpening: 'Pembukaan di luar katalog',
    weakSpotAfter: '— {taux}% poin dari {parties} partai. Inilah varian yang paling layak dilatih.',
    byOpening: 'Menurut pembukaan',
    noOpening: 'Belum ada pembukaan yang dimainkan tiga kali: terlalu dini untuk menyimpulkan.',
    bySpeed: 'Menurut kontrol waktu',
    howGamesEnd: 'Bagaimana partaimu berakhir',
    wonCount: '{n} menang',
    wonOne: '{n} menang',
    scoreBefore: 'Hasil terbaik:',
    scoreAround: '(sekitar pukul {heure}). Terendah:',
    scoreAgainst: '(sekitar pukul {heure}).',
    serverHour:
      'Waktu server, bukan waktumu: zona waktu tidak disimpan. Selisihnya tetap berarti, jam persisnya kurang.',
    clickToExplain:
      'Nama pembukaan, kontrol waktu, atau permainan akhir bisa dibuka: di sana ada artinya.',
    endings: {
      checkmate: 'Skakmat',
      resigned: 'Menyerah',
      timeout: 'Waktu habis',
      draw: 'Remis',
      stalemate: 'Pat',
      abandoned: 'Lawan pergi',
      aborted: 'Dibatalkan',
    },
  },

  systeme: {
    salon: {
      joined: '{name} bergabung ke partai.',
      disconnected: '{name} terputus.',
      declined: '{name} tidak mau bermain. Partai dibatalkan.',
      left: '{name} meninggalkan partai.',
      drawDeclined: 'Remis ditolak.',
      takeback: 'Langkah ditarik kembali.',
      hint: '{name} meminta petunjuk dari mesin.',
      hintSomeone: 'Seseorang meminta petunjuk dari mesin.',
      noShow: '{name} tidak menunggu. Partai dibatalkan.',
      notReconnected: '{name} tidak tersambung lagi.',
      idleAborted: 'Tidak ada yang melangkah: partai dibatalkan.',
      aborted: 'Partai dibatalkan.',
      restarting: 'Server sedang dimulai ulang; partai segera berlanjut.',
    },
  },

  notifications: {
    title: 'Notifikasi',
    thisDeviceOnly: 'Hanya di perangkat ini.',
    channelInvitation: 'Undangan bermain',
    channelFriends: 'Teman',
    channelCorrespondence: 'Korespondensi',
    channelDailyChallenge: 'Tantangan harian',
    iosNeedsInstall:
      'Di iPhone dan iPad, notifikasi hanya berfungsi jika aplikasi terpasang. Sentuh tombol bagikan, lalu “Tambah ke Layar Utama”, dan kembali ke sini lewat ikonnya.',
    unsupported: 'Peramban ini tidak bisa menerima notifikasi.',
    needsAccount: 'Perlu akun: undangan harus ditujukan ke seseorang.',
    refused:
      'Notifikasi ditolak untuk situs ini. Izinkan di pengaturan browser, di samping alamat.',
    refusedApp:
      'Notifikasi aplikasi ini mati. Nyalakan di pengaturan ponsel: Aplikasi, Le Coup Parfait, Notifikasi.',
    active: 'Perangkat ini akan diberi tahu.',
    whenWaiting: 'Saat ada yang menunggumu',
    whenWaitingHint:
      'Ajakan bermain, permintaan pertemanan, langkah lawan di partai korespondensi.',
    dailyChallenge: 'Tantangan harian',
    dailyChallengeHint: 'Pengingat di akhir hari kalau kamu belum menyentuhnya.',
    sendTest: 'Kirim uji coba',
    stop: 'Berhenti menerima',
    blurb: 'Kabar saat teman mengundangmu dan pengingat tantangan harian. Tidak ada yang lain.',
    enable: 'Nyalakan notifikasi',
  },

  settings: {
    title: 'Pengaturan',
    subtitle: 'Semua langsung berlaku dan tersimpan di perambanmu.',
    tabsLabel: 'Kelompok pengaturan',
    tabs: {
      apparence: 'Tampilan',
      echiquier: 'Papan',
      son: 'Bunyi dan suara',
      ia: 'Asisten AI',
      notifications: 'Notifikasi',
    },
    appearance: 'Tampilan',
    theme: 'Tema',
    themeHint: 'Mengubah suasana seluruh aplikasi.',
    themes: {
      aurora: 'Gelap',
      clair: 'Terang',
    },
    board: 'Papan',
    boardTexture: 'Petak',
    pieceSet: 'Set buah catur',
    pieceSetHint: 'Semua berlisensi bebas, lihat halaman kredit.',
    display: 'Tampilan',
    defaultView: 'Tampilan bawaan',
    pieceMaterial: 'Bahan buah catur',
    material: 'Bahan',
    pieceColours: 'Warna buah catur',
    whitePiecesColour: 'Warna buah putih',
    blackPiecesColour: 'Warna buah hitam',
    white: 'putih',
    black: 'hitam',
    colours3dOnly: 'Hanya untuk tampilan 3D: bidak 2D berwarna tetap.',
    coordinates: 'Koordinat',
    coordinatesHint: 'Huruf dan angka di tepi papan.',
    legalMoveHints: 'Langkah legal',
    legalMoveHintsHint: 'Menampilkan petak yang bisa dituju buah terpilih.',
    safetyHints: 'Warnai langkah menurut bahaya',
    safetyHintsHint:
      'Hijau: petak aman. Merah: bidak akan hilang. Emas: kamu untung materi. Bantuan belajar, matikan nanti.',
    memo: 'Daftar periksa sebelum tiap langkah',
    memoHint:
      'Empat pertanyaan di bawah papan, tanpa jawaban: apa yang diubah langkahnya, apa yang diserang, apa yang kamu biarkan lepas, dan balasan terburuknya. Juga di partai berperingkat.',
    openingName: 'Nama pembukaan selama partai',
    openingNameHint: 'Menampilkan nama pembukaan, langkah demi langkah.',
    announceOpening: 'Ucapkan nama pembukaan',
    announceOpeningHint: 'Pelatih menyebut namanya setiap kali berubah.',
    commentary: 'Mode komentar',
    commentaryHint:
      'Setelah tiap langkah, mesin menunjukkan apa yang bisa dimainkan dan alasannya. Tidak tersedia melawan teman.',
    commentaryPause: 'Tunggu sampai kamu selesai membaca',
    commentaryPauseHint: 'Dalam mode komentar, lawan menunggu sampai kamu memilih “Lanjutkan”.',
    lastMoveHighlight: 'Sorot langkah terakhir',
    notation: 'Notasi langkah',
    notationLetters: 'Huruf — Nf3, Qxd5+',
    notationFigurine: 'Gambar — ♘f3, ♕xd5+',
    notationHint: 'Notasi bergambar dipakai di buku: tidak bergantung pada bahasa apa pun.',
    whiteAlwaysBottom: 'Putih selalu di bawah',
    whiteAlwaysBottomHint: 'Menahan papan tetap, tidak diputar ke warnamu.',
    highlightCheck: 'Tandai skak',
    highlightCheckHint: 'Cahaya merah di sekitar raja yang diserang.',
    premove: 'Pralangkah',
    premoveHint: 'Mainkan saat giliran lawan; langkahmu dijalankan begitu ia selesai.',
    evalBarInGame: 'Bilah evaluasi selama partai',
    evalBarInGameHint:
      'Tidak disarankan: melihat evaluasi saat bermain membuatmu tidak belajar menilai sendiri.',
    animationSpeed: 'Kecepatan animasi',
    animationInstant: 'seketika',
    effects: 'Efek visual',
    effectsHint: 'Kurangi efek jika tampilan tersendat.',
    effectsHigh: 'Spektakuler',
    effectsLow: 'Performa',
    effectsDetail:
      'Mode spektakuler: bayangan, pantulan, dan bayangan kontak 3D. Mode performa: semuanya mati, aplikasi yang sama, hanya lebih sederhana dan jauh lebih ringan.',
    sound: 'Bunyi dan suara',
    soundEffects: 'Efek suara',
    soundEffectsHint: 'Suara berbeda untuk langkah, tangkapan, dan skak.',
    haptics: 'Getaran',
    hapticsHint: 'Ponselmu bergetar saat langkah, tangkapan, dan skakmat.',
    voiceEnabled: 'Komentar lisan',
    voiceEnabledHint: 'Pelatih membacakan penjelasannya di pelajaran dan analisis.',
    volume: 'Volume',
    speechEngine: 'Mesin suara',
    engineNeural: 'Suara neural (disarankan)',
    engineSystem: 'Suara peramban',
    engineHint:
      'Suara neural dibuat di servermu sendiri, tanpa pihak ketiga. Lebih alami, tetapi mulai sedikit lebih lambat.',
    neuralVoice: 'Suara neural',
    neuralVoiceFirst: 'Suara pertama yang tersedia',
    browserVoiceFallback: 'Suara peramban (cadangan)',
    voiceSelect: 'Suara',
    systemDefaultVoice: 'Suara bawaan sistem',
    voiceOnline: '(daring)',
    noVoices: 'Tidak ada suara untuk bahasa ini. Pasang dari pengaturan sistem.',
    voiceRate: 'Kecepatan',
    voicePitch: 'Nada',
    announceMoves: 'Ucapkan setiap langkah',
    announceMovesHint: 'Membacakan langkah. Berguna saat bermain tanpa menatap layar.',
    testVoice: 'Uji suara',
    testVoiceNeural: 'Suara neural',
    testVoiceBrowser: 'Suara peramban',
    neuralUnavailable: 'Suara alami tidak tersedia: suara perangkatmu yang berbicara.',
    language: 'Bahasa',
    languageHint:
      'Bahasa antarmuka. Pelajaran dan penjelasan tetap dalam bahasa Prancis atau Inggris.',
    languageGroupLabel: 'Bahasa antarmuka',
    languageCoverage:
      'Bahasa Prancis dan Inggris lengkap. Di bahasa lain, yang belum ada tampil dalam bahasa Inggris.',
    account: 'Akun',
    reset: 'Kembalikan pengaturan bawaan',
    resetConfirm: 'Kembalikan semua pengaturan?',
    preview: 'Pratinjau langsung',
    previewHint: 'Petak “{damier}”, bidak “{pieces}”. Klik bidak untuk melihat langkahnya.',
  },

  editor: {
    emptySquare: '{c}, kosong',
    pieces: {
      wp: 'Pion putih',
      wn: 'Kuda putih',
      wb: 'Gajah putih',
      wr: 'Benteng putih',
      wq: 'Menteri putih',
      wk: 'Raja putih',
      bp: 'Pion hitam',
      bn: 'Kuda hitam',
      bb: 'Gajah hitam',
      br: 'Benteng hitam',
      bq: 'Menteri hitam',
      bk: 'Raja hitam',
    },
    legalMoves: '{n} langkah sah.',
    legalMovesOne: '{n} langkah sah.',
    title: 'Editor posisi',
    hint: 'Susun posisi yang kamu lihat di tempat lain, lalu analisis atau mainkan.',
    needAKing: 'Harus ada satu raja untuk tiap warna.',
    oneKingEach: 'Hanya boleh ada satu raja per warna.',
    pawnOnEdge: 'Pion tidak bisa berada di baris pertama atau terakhir.',
    impossible: 'Posisi mustahil: raja sudah bisa dimakan.',
    incomplete: 'Posisi belum lengkap.',
    startingPosition: 'Posisi awal',
    analyseThis: 'Analisis posisi ini',
    playVsComputer: 'Mainkan melawan komputer',
    pieceToPlace: 'Buah yang akan ditaruh',
    fenAria: 'Posisi dalam format FEN',
  },

  board: {
    arrowExplanation: 'Penjelasan langkah {coup}',
    title: 'Papan elektronik',
    hint: 'Main di papanmu sendiri, partainya mengikuti.',
    connect: 'Hubungkan papan elektronik',
    promotionOn: 'Promosi di {case}: bidak apa?',
    pieceQueen: 'Menteri',
    pieceRook: 'Benteng',
    pieceBishop: 'Gajah',
    pieceKnight: 'Kuda',
    pieceKing: 'Raja',
    piecePawn: 'Pion',
    disconnect: 'Putuskan',
    upsideDown: 'Papan terpasang terbalik: sudah diperhitungkan, tidak perlu diubah.',
    noLeds: 'Papan ini tidak punya lampu: petak yang harus diperbaiki ditulis di sini.',
    toFix: 'Perlu diperbaiki',
    pieceInHand: 'Bidak di tangan',
    ready: 'Siap',
  },

  explain: {
    seeOnBoard: 'Lihat “{terme}” di papan',
    noExplanation: 'Tidak ada penjelasan untuk “{cle}”: aplikasi belum bisa menamai kasus ini.',
    yourGamesBefore: 'Partaimu:',
    yourGamesAfter: ', dengan',
    pointsScored: '% poin.',
    endedThusBefore: 'Partaimu yang berakhir seperti ini:',
    endedThusMiddle: ', di antaranya',
    wonSuffix: 'menang.',
    wonSuffixOne: 'menang.',
    definingMoves: 'Langkah-langkah yang menentukannya',
    youPlayedItBefore: 'Kamu sudah memainkannya',
    youPlayedItAfter: 'kali, di antaranya',
    inGlossary: 'Lihat “{terme}” di glosarium',
    readingBook: 'Membaca buku pembukaan…',
    notInBook: 'Pembukaan ini tidak ada di buku: namanya berasal dari partai tersimpan.',
    withWhite: '{n} sebagai putih, dengan',
    exploreOpening: 'Jelajahi pembukaan ini',
  },

  homeIn: {
    seeTheMap: 'Lihat peta',
    hello: 'Halo {pseudo}',
    startCareer: 'Mulai kariermu',
    reviewPath: 'Lihat lagi perjalananmu',
    start: 'Mulai',
    analyseAGame: 'Analisis partai',
  },

  chemin: {
    rankPoints: '{rang} · {xp} poin',
    nextRankAt: '{rang} pada {seuil}',
    topRank: 'pangkat tertinggi',
    rankAria: 'Pangkat karier: {rang}, {xp} poin. Lihat karier',
    tierOf: 'Tingkatmu · {n} dari {total}',
    tierUnknown: 'Tingkatmu',
    tierBoundsTop: '{min} ke atas',
    estimatedAt: 'perkiraan {elo}',
    tierAria: 'Tingkat {n} dari {total}, {pct}% menuju berikutnya',
    whatCostsPoints: 'Yang membuatmu kehilangan poin',
    noLevelTitle: 'Di mana levelmu?',
    noLevelText:
      '{n} posisi cukup untuk menempatkanmu di salah satu dari {total} tingkat dan tahu apa yang perlu dilatih.',
    takeTest: 'Ikuti tes level',
    nextStep: 'Langkah berikutnya · bab {n} dari {total}',
    chaptersAria: 'Bab {n} dari {total}',
    stepDone: 'selesai',
    duelAgainst: 'Duel melawan {adversaire}',
    continue: 'Lanjutkan',
    careerDone: 'Karier tuntas',
    careerBlurb: '{n} bab, dari langkah pertama sampai kemenangan bersih pertama.',
    daily: 'Tantangan harian',
    dailyTodo: 'Belum selesai',
    dailyDone: 'Terpecahkan',
    dailyTodoHint: 'Satu posisi · main',
    dailyDoneHint: '{xp} / {total} poin hari ini',
    streak: 'Beruntun',
    days: '{n} hari',
    daysOne: '{n} hari',
    alsoForYou: 'Juga untukmu',
    reviewLastGame: 'Tinjau partai terakhirmu',
    reviewLastGameAgainst: 'Tinjau partaimu melawan {adversaire}',
  },

  daily: {
    pointsOf: '{n} / {total} poin',
    title: 'Hari ini',
    questsDone:
      'Misi: {faites} / {total} · {xp} / {max} poin · posisi berikutnya datang tengah malam',
    oneQuestDone:
      'Misi: {faites} / {total} · {xp} / {max} poin · posisi berikutnya datang tengah malam',
    drawing: 'Mengundi posisi hari ini…',
    unavailable: 'Tantangan harian tidak tersedia: mungkin kumpulan teka-teki belum dimuat.',
    hint: 'Satu tantangan bersama di levelmu dan tiga misi, sampai tengah malam.',
    doneToday: 'Tantangan harian selesai',
    harder: 'Lebih sulit:',
    otherQuests: 'Misi lain hari ini',
    pointsAria: 'Poin hari ini',
    collapse: 'Ciutkan tantangan harian',
    done: 'Tantangan selesai',
    findTheMove: 'Temukan langkah yang menang',
    tierLevel: '{tranche} · level {cote}',
    levelOnly: 'Level {cote}',
    comeBackTomorrow: ' · kembali besok',
    onePosition: ' · satu posisi saja',
    needsAccount: 'Tantangan harian perlu akun, gratis dan tanpa iklan.',
    needsAccountHint:
      'Tantangannya sama untuk semua dan masuk ke rentetanmu: tanpa akun, tidak ada yang bisa dicatat. Bermain, belajar, dan menganalisis tetap terbuka.',
  },

  auth: {
    signIn: 'Masuk',
    signUp: 'Buat akun',
    username: 'Nama pengguna',
    email: 'Alamat email',
    password: 'Kata sandi',
    passwordConfirm: 'Konfirmasi kata sandi',
    submitSignIn: 'Masuk',
    submitSignUp: 'Buat akunku',
    noAccount: 'Belum punya akun?',
    hasAccount: 'Sudah punya akun?',
    orGuest: 'atau lanjut tanpa akun',
    emailOptional: 'opsional, hanya untuk mengatur ulang kata sandi',
    usernameHint: '3 sampai 20 karakter: huruf, angka, tanda hubung, dan garis bawah.',
    passwordHint: 'Minimal 8 karakter.',
    signInTitle: 'Senang bertemu lagi',
    signUpTitle: 'Gabung dengan **Le Coup Parfait**',
    signInBlurb: 'Lanjutkan peringkat, partai, dan kemajuanmu.',
    signUpBlurb: 'Satu nama pengguna, satu kata sandi. Itu saja, dan gratis selamanya.',
    usernameHintLong: '3 sampai 20 karakter: huruf, angka, tanda hubung, garis bawah.',
    passwordHintLong: 'Minimal 8 karakter. Panjang lebih penting daripada simbol.',
    forgotPassword: 'Lupa kata sandi?',
    emailHint: 'Opsional. Hanya untuk memulihkan kata sandi. Tidak diberikan kepada siapa pun.',
    emailHintNoMail:
      'Opsional, dan untuk sekarang tidak berguna: server ini belum mengirim email, jadi kata sandi yang hilang tidak bisa dipulihkan. Pilih yang akan kamu ingat.',
    trySuggestion: 'Coba “{pseudo}”',
    continueWithout: 'atau lanjut tanpa akun →',
    whatAccountAdds:
      'Bermain, belajar, teka-teki, dan analisis bisa tanpa akun. Akun menambahkan karier, analisis tersimpan, tantangan harian, rentetan, peringkat, dan riwayat.',
    invitesYou: '{pseudo} mengajakmu bermain',
    pickNameAndPlay: 'Pilih nama dan masuk ke partai. Tanpa akun.',
    yourName: 'Namamu',
    play: 'Main',
    orSignUpBelow:
      'Atau buat akun di bawah: {pseudo} masuk ke daftarmu, dan ratingmu tersimpan dari partai ke partai.',
    gameFailed: 'Partai tidak bisa dimulai.',
    serverUnreachable: 'Server tidak dapat dijangkau.',
    accountsUnreachable: 'Layanan akun tidak terjangkau. Kamu bisa terus bermain tanpa akun.',
    welcome: 'Selamat datang, {pseudo}.',
    welcomeBack: 'Senang bertemu lagi, {pseudo}.',
    language: 'Bahasa',
    languageHint:
      'Bahasa akunmu: tersedia di setiap perangkat tempat kamu masuk. Bisa diganti kapan saja di pengaturan.',
    welcomeHint: 'Akunmu sudah dibuat. Beberapa pengaturan, lalu main.',
    skipAll: 'Lewati, nanti saja',
    nothingFinal: 'Semuanya ada di pengaturan dan profil. Tidak ada yang permanen.',
    avatarTitle: 'Ini avatarmu',
    avatarHint:
      'Dipilih acak agar kamu dikenali sejak hari pertama. Sentuh yang lain jika tidak cocok.',
    avatarYours: 'Avatarmu',
    avatarPick: 'Pilih avatar ini',
    avatarFailed: 'Gagal diubah.',
    levelTitle: 'Kira-kira di mana levelmu?',
    levelHint: 'Ini menentukan lawan pertama. Peringkat didapat dengan bermain.',
    levelBeginner: 'Aku baru mulai',
    levelBeginnerHint: 'Baru mengenal catur, atau hanya tahu aturannya.',
    levelCasual: 'Aku kadang bermain',
    levelCasualHint: 'Dengan keluarga atau teman, tanpa belajar.',
    levelRegular: 'Aku rutin bermain',
    levelRegularHint: 'Di internet, menang sekitar satu dari dua.',
    levelClub: 'Aku bermain di klub',
    levelClubHint: 'Tahu pembukaan dan melihat taktik umum.',
    levelStrong: 'Aku pemain kuat',
    levelStrongHint: 'Dengan peringkat resmi atau setaranya di internet.',
    eloTitle: 'Berapa Elo-mu?',
    eloHint: 'Jika tahu, dari federasi atau situs lain. Hanya menentukan lawan pertama.',
    eloField: 'Elo-ku',
    orPlaceYourself: 'Atau perkirakan sendiri',
    orYourRating: 'Atau Elo-mu:',
    yourEloAria: 'Rating Elo-mu',
    dontKnow: 'Tidak tahu: ukur saja',
    dontKnowHint: 'Dua belas posisi, enam menit. Peringkatmu tidak berubah.',
    firstOpponentBefore: 'Lawan pertama:',
    firstOpponentLevel: 'level {niveau}',
    firstOpponentElo: 'sekitar {elo} Elo',
    firstOpponentAfter: 'Semua {paliers} tingkat tetap bisa dipilih dengan penggeser.',
    themeTitle: 'Pilih suasanamu',
    themeHint: 'Perubahan langsung terlihat. “Kontras” cocok untuk sinar matahari dan mata lelah.',
    coachTitle: 'Mau ditemani pelatih?',
    coachHint: 'Setelah tiap langkah: nilainya, apa yang bisa dimainkan, dan alasannya.',
    coachCommentaryHint: 'Disarankan untuk pemula. Bisa dimatikan saat bermain dengan satu klik.',
    coachVoice: 'Bacakan penjelasan',
    coachVoiceHint: 'Agar mata tetap di papan. Tidak berfungsi jika perangkat senyap.',
    notificationsTitle: 'Dapatkan kabar saat teman mengundangmu',
    notificationsHint:
      'Undangan berakhir dalam lima menit: tanpa notifikasi, kamu melewatkannya. Tidak ada kiriman lain.',
    notificationsOn: 'Aktif di perangkat ini.',
    notificationsEnable: 'Nyalakan notifikasi',
    notificationsRefused:
      'Browser menolaknya untuk situs ini. Kamu bisa mengizinkannya di samping alamat.',
    installManualTitle: 'Taruh di layar utama',
    installManualHint:
      'Sentuh tombol bagikan di browser, lalu “Tambah ke Layar Utama”. Di iPhone dan iPad, itu juga membuka notifikasi.',
    installNoStore:
      'Tidak ada yang perlu diunduh dari toko: ini situs yang sama, di samping aplikasimu yang lain.',
    installTitle: 'Pasang aplikasi',
    installHint: 'Ikon di layar utama, layar penuh. Tidak perlu unduh dari toko.',
    install: 'Pasang',
    installDone: 'Selesai, atau browser mengurusnya dari menunya.',
    errors: {
      usernameTaken: 'Nama pengguna itu sudah dipakai.',
      invalidCredentials: 'Nama pengguna atau kata sandi salah.',
      weakPassword: 'Kata sandi terlalu pendek (minimal 8 karakter).',
      usernameTooShort: 'Nama terlalu pendek: minimal tiga karakter.',
      usernameTooLong: 'Nama terlalu panjang: maksimal dua puluh karakter.',
      usernameCharacters:
        'Nama pengguna tidak memakai spasi atau aksen: itu juga alamat profilmu. Hanya huruf, angka, tanda hubung, dan garis bawah.',
      linkExpired: 'Tautan ini kedaluwarsa atau tidak cocok dengan apa pun. Minta yang baru.',
      emailTaken: 'Alamat itu sudah digunakan.',
      generic: 'Terjadi kesalahan. Coba lagi.',
    },
    google: {
      button: 'Lanjutkan dengan Google',
      or: 'atau',
      expired: 'Waktu habis: mulai lagi dari “Lanjutkan dengan Google”.',
      alreadyUsed: 'Akun Google ini sudah terhubung ke akun lain di situs ini.',
      failCancelled: 'Masuk dengan Google dibatalkan.',
      failRefused: 'Google tidak dapat memastikan identitasmu. Coba lagi.',
      failUnavailable: 'Masuk dengan Google tidak tersedia di server ini.',
      failKnownEmail:
        'Sebuah akun di situs ini sudah memakai alamat akun Google ini dan tidak bisa dihubungkan. Masuk dengan nama penggunamu.',
      chooseTitle: 'Tinggal nama pengguna',
      chooseHello: 'Halo {nom}!',
      chooseBlurb:
        'Akun Google-mu terverifikasi. Pilih nama yang tampil di partai dan papan peringkat.',
      chooseSubmit: 'Buat akunku',
      chooseExpired: 'Pendaftaran ini sudah kedaluwarsa.',
      chooseRestart: 'Mulai lagi dengan Google',
      mergeTitle: 'Sudah punya akun?',
      mergeBlurb:
        'Akun “{pseudo}” sudah memakai alamat akun Google-mu. Jika itu milikmu, tulis kata sandinya: setelah itu kamu bisa masuk dengan Google.',
      mergeSubmit: 'Hubungkan ke akun saya',
      mergeOtherQuestion: 'Bukan akunmu?',
      mergeOtherLink: 'Buat yang baru',
      mergeWrongPassword: 'Itu bukan kata sandi akun ini.',
      mergeDone: 'Google terhubung ke akunmu {pseudo}: sekarang kamu bisa masuk dengannya.',
      link: 'Hubungkan akun Google-ku',
      linked: 'Masuk dengan Google aktif',
      linkedNow: 'Akun Google-mu terhubung: sekarang kamu bisa masuk dengannya.',
      linkedElsewhere: 'Akun Google ini sudah terhubung ke akun lain di situs ini.',
      noPasswordDelete:
        'Akunmu dibuat dengan Google dan tidak punya kata sandi: nama penggunamu cukup untuk konfirmasi.',
    },
  },

  about: {
    licence: 'Perangkat lunak bebas · AGPL-3.0',
    title: 'Tentang Le Coup Parfait',
    whatBefore: 'Le Coup Parfait adalah platform catur yang dibuat untuk',
    whatStrong: 'belajar',
    whatAfter:
      ', bukan hanya untuk bermain. Bedanya satu: saat kamu salah, alat ini tidak sekadar menampilkan angka, tetapi mengatakan apa yang terlewat, dengan kata-kata para pecatur.',
    freeTitle: 'Mengapa gratis',
    free1:
      'Karena di sini tak ada yang mahal. Mesinnya, Stockfish, bebas dan gratis. Data pembukaan dan teka-teki adalah domain publik, pemberian Lichess. Buah catur dan suara berlisensi bebas. Suara bicara berasal dari model bebas di server ini atau dari sistem operasimu: tak satu pun lewat layanan berbayar.',
    free2:
      'Yang tersisa hanya hosting, dan aplikasi ini dibuat untuk mesin sederhana. Jadi tak ada fitur berbayar, langganan, atau batas harian, dan tak ada rencana ke sana.',
    dataTitle: 'Apa yang terjadi pada datamu',
    data1:
      'Tanpa pelacak, tanpa iklan, tanpa pengukuran pengunjung. Huruf disajikan dari server ini, justru agar alamat IP-mu tidak pergi ke tempat lain. Yang tetap keluar, dan hanya saat kamu memakainya (akhir permainan ke tabel Lichess, impor partai, asisten AI, notifikasi), dijelaskan di kebijakan privasi.',
    data2:
      'Pengaturanmu tersimpan di peramban. Kalau membuat akun, kami menyimpan nama pengguna, hash kata sandi, peringkat, partai, dan kemajuanmu. Alamat email opsional dan hanya untuk memulihkan kata sandi yang terlupa. Akun bisa kamu hapus kapan saja.',
    privacyLink: 'Baca kebijakan privasi',
    howTitle: 'Cara kerjanya',
    how1: 'Dua mesin bekerja bersama. Di peramban, versi WebAssembly Stockfish langsung memberi pendapat setelah tiap langkah, tanpa mengirim apa pun ke mana pun. Di server, versi asli berjalan dengan tenaga penuh untuk analisis partai lengkap.',
    how2Before: 'Penjelasannya bukan dari model bahasa, melainkan dari sebuah',
    how2Strong: 'penganalisis geometris',
    how2After:
      'yang ditulis untuk proyek ini: ia mengenali garpu, pin, tusukan, bidak bebas, dan pos terdepan di papan, sekitar empat puluh motif, lalu menulis dari situ. Karena itu semua yang dikatakannya bisa diperiksa di papan, dan posisi yang sama selalu memberi penjelasan yang sama.',
    selfHostTitle: 'Hosting sendiri',
    selfHostBefore:
      'Kodenya berlisensi AGPL. Kamu bisa mengunduh, mengubah, dan menjalankannya di rumah: satu',
    selfHostAfter:
      'sudah cukup. Memang begitulah tujuannya: satu instalasi untukmu dan teman-temanmu, tanpa bergantung pada siapa pun.',
    numbersTitle: 'Dalam angka',
    openings: 'pembukaan bernama',
    puzzles: 'teka-teki taktik',
    lessons: 'pelajaran terpandu',
    levels: 'tingkat lawan',
    personalities: 'kepribadian, masing-masing dengan gayanya',
    chapters: 'bab karier',
    words: 'kata yang dijelaskan dengan bahasa sederhana',
    tablebases: 'buah: akhir permainan yang sempurna',
    credits: 'Kredit dan lisensi sumber yang dipakai',
  },

  lesson: {
    stepOf: 'Tahap {n} / {total}',
    wrongMove: 'Bukan langkah yang diharapkan. Coba lagi.',
    cannotShow: 'Langkah tidak bisa ditampilkan di sini.',
    notFound: 'Pelajaran tidak ditemukan',
    notFoundHint: 'Pelajaran ini tidak ada, atau namanya berubah.',
    backToCurriculum: 'Kembali ke program',
    yourTurn: 'Giliranmu.',
    coach: 'Pelatih',
    muteCoach: 'Bisukan pelatih',
    unmuteCoach: 'Nyalakan suara pelatih',
    replay: 'Dengar lagi',
    previous: 'Sebelumnya',
    nextLesson: 'Pelajaran berikutnya',
    replayStep: 'Ulangi tahap ini',
    trapBrief: 'Sebelum mulai',
    trapOpening: 'Pembukaan',
    trapSide: 'Kamu main',
    trapSideWhite: 'Kamu main putih',
    trapSideBlack: 'Kamu main hitam',
    trapRisk: 'Jika lawan tidak terpancing',
    trapTheme: 'Motif',
    trapLength: '{minutes} mnt · {steps} tahap',
    trapDiscover: 'Pelajari',
    trapDiscoverHint: 'pelatih menjelaskan setiap langkah',
    trapResume: 'Lanjutkan',
    trapResumeHint: 'kamu di tahap {n}',
    trapRevise: 'Ulang',
    trapReviseHint: 'mainkan variannya tanpa bantuan',
    trapVerified: 'Varian diperiksa langkah demi langkah',
    trapBackToBrief: 'Kembali ke ringkasan',
    revisionBadge: 'Pengulangan',
    revisionSilent: 'Pelatih diam. Mainkan variannya dari ingatan.',
    revisionWatch: 'Lihat: langkah ini jalan sendiri.',
  },

  lessonNew: {
    appendixHeading: 'Lampiran',
    appendixInline: 'lampiran',
  },

  lessonExtra: {
    theMoveWas: 'Langkahnya {coup}. Mainkan untuk melanjutkan.',
    showMe: 'Tunjukkan',
    finish: 'Selesai',
    carryOn: 'Lanjutkan',
  },

  arena: {
    soloTitle: 'Turnamen melawan komputer',
    howMany: 'Berapa lawan',
    opponentsCount: '{n} lawan',
    gamesToPlay: '{n} partai lagi',
    theirStrength: 'Kekuatan mereka',
    level: 'Level',
    randomRange: 'Lawan akan diundi antara sekitar {min} dan {max} Elo.',
    sameStrength: 'Semua lawan sekitar {elo} Elo.',
    opponentMissing: 'Lawan tidak ditemukan.',
    roundOf: 'Ronde {n} dari {total}',
    rankOf: 'Peringkat {rang} dari {total}. Poin: {points}.',
    rankOfOne: 'Peringkat {rang} dari {total}. Poin: {points}.',
    newTournament: 'Turnamen baru',
    standings: 'Klasemen',
    eloGamesPlayed: '{elo} Elo · partai: {n}',
    eloOneGamePlayed: '{elo} Elo · partai: {n}',
    yourRound: 'Ronde {n} · partaimu',
    youPlay: '{elo} Elo · warnamu: {couleur}',
    round: 'Ronde {n}',
    back: '← Kembali ke turnamen',
    onlyHuman: 'Hanya kamu manusianya. Lawan setiap pemain sekali, klasemen dihitung dari poin.',
    levelHint: 'Level adalah patokan: dalam mode acak, lawan dipilih di sekitarnya.',
    variedStrengths: 'Kekuatan beragam',
    sameLevel: 'Semua di level yang sama',
    aroundLevel: 'Di sekitar level',
    composeField: 'Susun peserta',
    recompose: 'Susun lagi pesertanya.',
    yourTournament: 'Turnamenmu',
    youWin: 'Kamu memenangkan turnamen.',
    tryStronger: 'Kembali dengan lawan yang lebih kuat: begitulah belajar.',
    fullStandings: 'Klasemen lengkap ada di bawah, partai demi partai.',
    abandon: 'Tinggalkan turnamen ini',
    playThisGame: 'Mainkan partai ini',
    results: 'Hasil',
    simulatedTitle: 'Hasil diundi berdasarkan selisih rating; partainya tidak dimainkan.',
    simulated: 'simulasi',
  },

  studies: {
    noChapterShort: 'Belum ada bab',
    defaultChapterTitle: 'Bab {n}',
    title: 'Studi saya',
    hint: 'Simpan posisi bercatatan: pembukaanmu, partai yang ingin dipahami, tema permainan akhir.',
    needsAccount: 'Studi perlu akun',
    needsAccountHint:
      'Studi itu milikmu dan harus tetap ada lain kali: perlu diketahui siapa pemiliknya.',
    createFailed: 'Gagal dibuat.',
    newTitlePlaceholder: 'Judul studi: “Pertahananku melawan 1.e4”',
    newTitleAria: 'Judul studi baru',
    create: 'Buat',
    empty:
      'Belum ada studi. Mulai dari yang paling berguna: pembukaan yang kamu mainkan tetapi belum kamu pahami.',
    chapters: 'bab: {n}',
    oneChapter: 'bab: {n}',
    updatedOn: ' · diperbarui: ',
    shareable: 'Dibagikan lewat tautan',
    private: 'Pribadi',
    shareableShort: 'Dibagikan',
    linkCopied: 'Tautan disalin.',
    linkCopiedHint: 'Siapa pun yang membuka tautan kini bisa melihat studi ini.',
    copyRefused: 'Penyalinan ditolak.',
    copyRefusedHint: 'Pilih alamatnya secara manual.',
    notFound: 'Studi tidak ditemukan',
    notFoundHint: 'Tidak ada, atau penulisnya belum membagikannya.',
    noMoveYet: 'Belum ada langkah.',
    noNoteOnMove: 'Tidak ada catatan pada langkah ini.',
    copiedShort: 'Tautan disalin',
    share: 'Bagikan',
    playMoves: 'Mainkan di papan: langkah masuk ke bab.',
    browseMoves: 'Telusuri langkah di bab ini.',
    addChapter: 'Tambahkan bab untuk memulai: sebuah posisi dan kelanjutannya.',
    noChapter: 'Studi ini belum punya bab.',
    commentedMove: 'Langkah ini punya catatan',
    noteOnStart: 'Catatan posisi awal',
    noteOnMove: 'Catatan langkah ini',
    notePlaceholder: 'Mengapa langkah ini? Apa yang disiapkan?',
    noteAria: 'Catatan langkah',
    deleteChapter: 'Hapus bab ini',
  },

  reset: {
    incompleteLink: 'Tautan tidak lengkap',
    incompleteLinkHint: 'Buka tautan persis seperti di email, tanpa mengetik ulang.',
    askNewLink: 'Minta tautan baru',
    title: 'Kata sandi baru',
    rule: 'Minimal delapan karakter. Hanya itu aturannya.',
    newPassword: 'Kata sandi baru',
    repeat: 'Ulangi',
    mismatch: 'Kedua kata sandi tidak sama.',
    failed: 'Pengaturan ulang gagal.',
    changed: 'Kata sandi diubah.',
    changedHint: 'Masuk dengan yang baru.',
    serverUnreachable: 'Server tidak bisa dihubungi.',
    sessionsClosed:
      'Semua sesi yang terbuka akan ditutup, termasuk di perangkat lain. Kamu harus masuk lagi di mana-mana.',
    saving: 'Menyimpan…',
    submit: 'Ubah kata sandi',
  },

  tournament: {
    streakDoubled: '{n} kemenangan beruntun: poin dua kali lipat',
    notFound: 'Arena tidak ditemukan',
    arenaLine: '{cadence} · arena {duree} mnt · {debut}',
    notFoundHint: 'Arena ini tidak ada, atau alamatnya tidak lengkap.',
    allArenas: 'Semua arena',
    nobodyRegistered: 'Belum ada yang mendaftar.',
    over: 'Arena selesai. Klasemen sudah final.',
    signIn: 'Masuk',
    signInAfter: '— untuk ikut. Klasemen bisa diikuti tanpa akun.',
    started: 'Arena sudah mulai: kamu bisa bergabung dan main di ronde berikutnya.',
    startsAt: 'Mulai pukul {heure}.',
    gameRunning: 'Partaimu berlangsung: kami membawamu ke sana.',
    inQueue: 'Dalam antrean. Begitu ada lawan, kamu dipasangkan.',
    registered: 'Terdaftar. Arena mulai sesuai jadwal.',
    takeABreak: 'Istirahat dulu',
    paused: 'Dijeda. Poinmu tetap tersimpan.',
    scoring:
      'Dua poin untuk menang, satu untuk remis. Mulai kemenangan kedua beruntun poin digandakan: itu sebabnya arena bisa dimenangkan sampai akhir.',
  },

  watch: {
    freeSeatName: 'kursi kosong',
    versusWord: 'lawan',
    yourFriend: 'temanmu',
    join: 'gabung',
    spectators: '{n} orang menonton',
    spectatorsOne: '{n} orang menonton',
    secondsAgo: '{n} dtk lalu',
    minutesAgo: '{n} mnt lalu',
    intro:
      'Partai yang berlangsung, yang mencari lawan, dan yang dimainkan temanmu melawan komputer.',
    backToLiveOne: 'Kembali ke siaran langsung: tertinggal {n} langkah',
    backToLiveMany: 'Kembali ke siaran langsung: tertinggal {n} langkah',
    noEval:
      'Selama partai berlangsung penilaian tidak ditampilkan: {raison} Ringkasannya muncul di akhir.',
    noEvalReason: 'itu bisa jadi cara membisikkan langkah lewat obrolan.',
    serverDown: 'Server permainan tidak terjangkau',
    serverDownHint: 'Tidak bisa tahu siapa yang bermain. Periksa apakah server partai berjalan.',
    noFriendPlaying: 'Tidak ada temanmu yang bermain sekarang',
    noFriendPlayingHint:
      'Begitu temanmu memulai partai, partainya muncul di sini dan bisa kamu ikuti langkah demi langkah.',
    seeAllGames: 'Lihat semua partai',
    nobodyPlaying: 'Tidak ada yang bermain sekarang',
    nobodyPlayingHint:
      'Partai yang sudah mulai muncul di sini dan bisa kamu ikuti langkah demi langkah.',
    freeSeat: ' · ada kursi kosong',
    rated: ' · berperingkat',
    gameGone:
      'Partai mungkin sudah selesai atau lebih dari dua puluh menit. Di sini hanya terlihat partai terbaru teman-temanmu.',
    notPlaying: '{pseudo} sedang tidak bermain',
    youAreWatching: 'Kamu menonton partai',
    seeWhoPlays: 'Lihat siapa yang bermain',
    readOnly: '. Hanya lihat: kamu tidak bisa bermain menggantikannya.',
  },

  entetes: {
    tournois: 'Melawan komputer, sekarang juga, atau di arena dengan siapa pun yang daring.',
  },

  tools: {
    clockBlurb:
      'Dua jam, satu tambahan waktu, masing-masing menyentuh sisinya setelah melangkah. Terhubung ke papan elektronik, ia mencatat partai.',
  },

  community: {
    title: 'Komunitas',
    leaderboardBlurb:
      'Siapa yang bermain di sini dan di tingkat apa. Tiap kontrol waktu punya peringkat sendiri, teka-teki dihitung terpisah.',
    statsBlurb:
      'Apa kata partaimu tentang permainanmu: pembukaan dengan skor terendah, kontrol waktu yang cocok, jam saat kamu bermain buruk.',
    intro:
      'Pemain lain dan apa yang kamu lakukan bersama mereka: membandingkan diri, bertemu lagi, dan melihat apa kata partaimu tentang permainanmu.',
  },

  misc: {
    collapse: 'Ciutkan',
    readMore: 'Baca selengkapnya',
    searchGlossary: 'Cari kata atau gagasan di dalam definisi…',
    searchGlossaryAria: 'Cari di glosarium',
    alsoIn: 'Juga di {rubrique}',
    glossaryNotOurWord: 'Di sini kami tidak memakai kata “{mot}”. Yang kamu cari disebut {termes}.',
    glossaryNoMatch: 'Tidak ada istilah yang cocok dengan “{mot}”.',
    loading3d: 'Memuat 3D…',
    exitFullscreen: 'Keluar dari layar penuh',
    fullscreen: 'Layar penuh',
    dailyQuest: 'Misi harian',
    allQuestsDone: 'Semua misi hari ini selesai. Berikutnya datang tengah malam.',
    seeMyDay: 'Lihat hariku',
    backToQuests: 'Kembali ke misi',
    opponentThinking: 'Lawanmu sedang berpikir…',
    yourTurn: 'Giliranmu',
    whiteToMove: 'Giliran Putih',
    blackToMove: 'Giliran Hitam',
    noRecentGame: 'Tidak ada partai standar terbaru di akun ini.',
    fetchFailed: 'Gagal mengambilnya.',
    readingPublic: 'Membaca partai publik…',
    notSaved: 'Partai ini tidak disimpan: hilang saat kamu meninggalkan halaman.',
    wonShort: 'menang',
    noResult: 'tanpa hasil',
    seeAtSource: 'Lihat partai di situs asalnya',
    stopReading: 'Berhenti membaca',
    listenDefinitionOf: 'Dengarkan definisi “{quoi}”',
    listenDefinition: 'Dengarkan definisi',
    threeD: {
      unavailable: 'Tampilan 3D tidak tersedia di sini',
      interrupted: 'Tampilan 3D terputus',
    },
    yourAccountsElsewhere: 'Akunmu di tempat lain',
    accountsElsewhereHint:
      'Analisis menemukan partaimu di Chess.com dan Lichess dari nama pengguna. Catat di sini sekali saja.',
    chesscomHandle: 'namamu di Chess.com',
    lichessHandle: 'nama penggunamu di Lichess',
    analyseOneOfThese: 'Analisis salah satu partai ini',
    challengeExpired: 'Tantangan kedaluwarsa.',
    busyPlaying: 'Kamu sedang bermain: menerima berarti meninggalkan partai ini.',
    careerSuffix: 'karier',
    nothingYet: 'Belum ada. Pelajaran pertama memberi {n}.',
    whereTheyComeFrom: 'Dari mana asalnya',
    undetailed: 'tidak dirinci',
    footer:
      'Le Coup Parfait: perangkat lunak bebas berlisensi AGPL-3.0. Tanpa iklan, tanpa pelacak, tanpa penjualan data.',
    wholeSection: 'seluruh bagian, ukuran besar',
  },

  quests: {
    column: 'Naiki delapan petak',
    left: 'Sisa {n} misi hari ini.',
    leftOne: 'Sisa {n} misi hari ini.',
    doneToast: '+{xp} poin',
    doneToastStreak: '+{xp} poin · rentetan: {jours}',
    daily: 'Pecahkan tantangan harian',
    dailyAction: 'Cari langkahnya',
    play: 'Main satu partai',
    win: 'Menangkan satu partai',
    threePuzzles: '3 teka-teki beruntun',
    threePuzzlesDetail: 'tiga terpecahkan dalam sehari',
    solvePuzzles: 'Pecahkan teka-teki',
  },

  last: {
    inProgress: '{n} berlangsung',
    hide: 'Ciutkan',
    lastMoveSecondsAgo: 'langkah terakhir {n} dtk lalu',
    lastMoveMinutesAgo: 'langkah terakhir {n} mnt lalu',
    readMore: 'Baca selengkapnya',
    wholeSection: 'seluruh bagian, ukuran besar',
    installTitle: 'Pasang Le Coup Parfait',
    installIos:
      'Sentuh tombol bagikan, lalu “Tambah ke Layar Utama”. Ini juga yang membuka notifikasi di iPhone.',
    installBlurb: 'Ikon di layar utama, layar penuh. Tanpa toko aplikasi.',
    notifyTitle: 'Dapatkan kabar saat teman mengundangmu',
    notifyBlurb:
      'Undangan kedaluwarsa dalam lima menit. Tidak ada kiriman lain, dan bisa dimatikan dengan sekali klik.',
    later: 'Nanti',
    askWhatToSee: 'Apa yang seharusnya kulihat?',
    askWhatThreatens: 'Apa ancaman lawanku sekarang?',
    askThePlan: 'Apa rencananya dari sini?',
    askWhatToWatch: 'Apa yang harus kuwaspadai?',
    muteCoach: 'Bisukan pelatih',
    unmuteCoach: 'Nyalakan suara pelatih',
    seatKept:
      'Tempatmu dijaga selama lawan belum menunggu di papan. Jika ia menunggu, partai kalah setelah separuh waktu berlalu.',
    clickOn: 'Klik',
    train: 'latihan',
    board: 'Papan',
    pointsCount: '{n} poin',
    careerWord: 'karier',
    careerSuffix2: 'poin karier',
    deadLink: 'Tautan ini tidak menuju ke mana pun',
    deadLinkHint: 'Mungkin analisisnya tidak lagi dibagikan, atau tautannya tidak lengkap.',
    howRatingWorks: 'Cara rating ini dihitung',
    seeThePage: 'Lihat halaman',
    confirming: 'Mengonfirmasi…',
    beforeYouPlay: 'Sebelum melangkah',
    tenSeconds: 'Sepuluh detik, dengan urutan ini.',
    theirTurn: 'Giliran lawan: manfaatkan untuk melihat sekeliling.',
    whatEachLooksAt: 'Apa yang dilihat setiap pertanyaan',
    whyThisMove: 'Mengapa langkah ini?',
    replayMove: 'Ulangi langkah',
    ratedShort: ' · berperingkat',
    nowYourFriend: '{pseudo} kini temanmu.',
    friendRequests: '{n} permintaan pertemanan',
    youCanChallenge: 'Kamu bisa menantang mereka.',
    oneFriendRequest: 'Satu permintaan pertemanan',
    online: 'Daring',
    friendsVsComputer: 'Teman-temanmu melawan komputer',
    followGame: 'ikuti partai →',
    gameInProgress: 'Partai berlangsung',
    liveGameContinues: 'Partai langsungmu masih berjalan',
    gameGone:
      'Partai mungkin sudah selesai atau lebih dari dua puluh menit. Di sini hanya terlihat partai terbaru teman-temanmu.',
    seeWhoPlays: 'Lihat siapa yang bermain',
    readOnly: '. Hanya lihat: kamu tidak bisa bermain menggantikannya.',
  },

  mail: {
    verifySubject: 'Konfirmasi alamatmu, {pseudo}',
    hello: 'Halo {pseudo},',
    verifyCreated: 'Akunmu sudah dibuat: kamu bisa langsung bermain dan belajar.',
    verifyOpenLink: 'Tinggal mengonfirmasi alamatmu dengan membuka tautan ini:',
    verifyValidity:
      'Tautan berlaku dua puluh empat jam. Tanpa itu akunmu tetap berfungsi, tetapi alamatmu tidak bisa membantu memulihkan kata sandi yang hilang.',
    verifyNoTracking: 'Tanpa buletin, tanpa pelacak, tanpa penjualan data.',
    verifyNotYou: 'Jika bukan kamu yang mendaftar, abaikan pesan ini.',
    signature: 'Le Coup Parfait: perangkat lunak bebas berlisensi AGPL-3.0.',
    resetSubject: 'Atur ulang kata sandimu',
    resetAsked:
      'Seseorang meminta pengaturan ulang kata sandi akun ini. Jika itu kamu, buka tautan ini untuk memilih yang baru:',
    resetValidity: 'Tautan berlaku satu jam dan hanya bisa dipakai sekali.',
    resetNotYou:
      'Jika kamu tidak meminta apa pun, abaikan pesan ini: selama tautan tidak dibuka, kata sandimu tidak berubah.',
  },

  api: {
    deleteAccountAdmin: 'Akun administrator tidak bisa dihapus dari sini.',
    deleteAccountWrongName: 'Nama pengguna tidak cocok.',
    deleteAccountWrongPassword: 'Kata sandi salah.',
    unreadable: 'Permintaan tidak terbaca.',
    signInRequired: 'Perlu masuk dulu.',
    notFound: 'Tidak ditemukan.',
    unavailable: 'Tidak tersedia.',
    actionFailed: 'Tindakan tidak bisa dilakukan.',
    saveFailed: 'Tidak bisa menyimpan.',
    accountNotFound: 'Akun tidak ditemukan.',
    passwordTooShort: 'Kata sandi terlalu pendek (minimal 8 karakter).',
    gameNotFoundOrRated:
      'Partai tidak ditemukan atau berperingkat: partai berperingkat tidak bisa dihapus.',
    noMoveToAnalyse: 'Tidak ada langkah untuk dianalisis.',
    gameTooLongAnalysis: 'Partai terlalu panjang (maksimal 300 setengah langkah).',
    tooManyRequests: 'Terlalu banyak permintaan. Coba lagi beberapa menit lagi.',
    tooManyResends: 'Terlalu banyak kirim ulang. Coba lagi beberapa menit lagi.',
    tooManyAttempts: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.',
    tooManyInvites: 'Terlalu banyak undangan terkirim. Coba lagi beberapa menit lagi.',
    noAddressOnFile: 'Tidak ada alamat tersimpan.',
    noMailYet: 'Server ini belum mengirim email.',
    nameAndPasswordRequired: 'Nama pengguna dan kata sandi wajib diisi.',
    accountsDown: 'Layanan akun tidak tersedia. Kamu tetap bisa bermain tanpa akun.',
    leaderboardDown: 'Papan peringkat sementara tidak tersedia.',
    gameNotFound: 'Partai tidak ditemukan.',
    notYourTurn: 'Belum giliranmu.',
    illegalMove: 'Langkah tidak sah.',
    gameFinished: 'Partai ini sudah selesai.',
    gameCorrupt: 'Partai ini tidak bisa dibaca lagi: langkah yang tersimpan rusak.',
    gameChanged: 'Partai berubah sementara itu. Muat ulang sebelum melangkah.',
    friendUnknownUser: 'Tidak ada yang bernama ini di sini.',
    friendSelf: 'Sulit berteman dengan diri sendiri.',
    friendAlready: 'Kalian sudah terhubung.',
    analysisRefused: 'Server analisis menolak permintaan.',
    analysisTimeout: 'Analisis kehabisan waktu.',
    analysisUnreachable:
      'Server analisis tidak terjangkau. Analisis berlanjut di peramban, dengan kedalaman lebih rendah.',
    verifyLinkExpired: 'Tautan sudah kedaluwarsa. Minta yang baru dari profilmu.',
    verifyLinkUnknown: 'Tautan ini tidak cocok dengan apa pun. Mungkin sudah dipakai.',
    providerRefused: 'Penyedia menolak permintaan.',
    notInYourList: 'Orang ini tidak ada di buku alamatmu.',
    playerNotFound: 'Pemain tidak ditemukan.',
    dailyUnavailable: 'Tantangan harian tidak tersedia.',
    noPuzzle: 'Teka-teki segera kembali. Coba sebentar lagi.',
    pickAName: 'Pilih nama pengguna.',
    inviteMatchesNobody: 'Tautan undangan ini bukan milik siapa pun.',
    gameNotSaved: 'Partai tidak tersimpan.',
    challengeGoneOrExpired: 'Tantangan tidak ditemukan atau kedaluwarsa.',
    challengeNotFound: 'Tantangan tidak ditemukan.',
    chapterNotFound: 'Bab tidak ditemukan.',
    studyNotFound: 'Studi tidak ditemukan.',
    requestTooLarge: 'Permintaan terlalu besar.',
    invalidName: 'Nama tidak valid: hanya huruf, angka, tanda hubung, dan garis bawah.',
    directoryDown: 'Direktori tidak tersedia.',
    gameServerDown: 'Server permainan tidak terjangkau.',
    pushFailed: 'Pengiriman gagal. Periksa notifikasi di pengaturan ponselmu.',
    notificationsUnconfigured: 'Notifikasi belum disiapkan di server ini.',
    deviceNotSubscribed: 'Perangkat ini tidak berlangganan.',
    gameTooLong: 'Partai terlalu panjang.',
    profilesDown: 'Layanan profil tidak tersedia.',
    puzzlesDown: 'Layanan teka-teki tidak tersedia.',
    statsUnavailable: 'Statistik tidak tersedia.',
    tournamentNotFound: 'Turnamen tidak ditemukan.',
    tournamentGoneOrOver: 'Turnamen tidak ditemukan atau sudah selesai.',
    neuralVoiceUnavailable: 'Suara neural tidak tersedia.',
  },

  motifs: {
    hangingPiece: {
      name: 'Bidak menggantung',
      definition:
        'Buah yang diserang tetapi kurang dijaga: lawan bisa memakannya dan unggul materi.',
    },
    fork: {
      name: 'Garpu',
      definition:
        'Satu buah menyerang dua sasaran atau lebih sekaligus. Karena hanya satu yang bisa diselamatkan, yang lain didapat.',
    },
    pin: {
      name: 'Pin',
      definition:
        'Buah yang tidak bisa bergerak tanpa membuka buah lebih berharga di belakangnya. Jika di belakangnya raja, menurut aturan ia sama sekali tak boleh bergerak.',
    },
    skewer: {
      name: 'Tusukan',
      definition:
        'Kebalikan pin: buah berharga ada di depan. Ia harus lari, dan saat lari meninggalkan yang di belakangnya.',
    },
    discoveredAttack: {
      name: 'Serangan terbuka',
      definition:
        'Satu buah bergerak dan membuka jalur buah lain, yang tiba-tiba menghantam sasaran. Dua ancaman lahir dari satu langkah.',
    },
    doubleCheck: {
      name: 'Skak ganda',
      definition:
        'Dua buah memberi skak bersamaan. Tidak ada penghalang yang membantu: raja wajib bergerak.',
    },
    removingTheDefender: {
      name: 'Menyingkirkan penjaga',
      definition:
        'Kamu memakan atau mengusir buah yang menjaga sasaran, dan sasaran itu jatuh di langkah berikutnya.',
    },
    overloadedPiece: {
      name: 'Buah kelebihan beban',
      definition:
        'Satu buah mengerjakan dua tugas bertahan sendirian. Alihkan dari satu sisi, sisi lain runtuh.',
    },
    trappedPiece: {
      name: 'Buah terjebak',
      definition:
        'Buah yang diserang dan tidak punya petak aman lagi: sudah hilang, meski belum ada yang memakannya.',
    },
    backRankMate: {
      name: 'Mat baris belakang',
      definition:
        'Raja yang sudah rokade terkurung pionnya sendiri di baris belakang. Benteng atau menteri yang tiba di baris itu memberi mat.',
    },
    smotheredMate: {
      name: 'Mat tercekik',
      definition:
        'Raja sepenuhnya dikelilingi buahnya sendiri; saat itu hanya kuda yang bisa memberi mat, karena hanya kuda yang melompatinya.',
    },
    mateIn1: {
      name: 'Mat satu langkah',
      definition: 'Satu langkah saja mengakhiri partai.',
    },
    mateIn2: {
      name: 'Mat dua langkah',
      definition: 'Mat paksa dalam dua langkah, apa pun jawaban lawan.',
    },
    mateIn3: {
      name: 'Mat tiga langkah',
      definition: 'Mat paksa dalam tiga langkah: tidak ada pertahanan yang menahannya.',
    },
    mateThreat: {
      name: 'Ancaman mat',
      definition: 'Mat datang di langkah berikutnya jika tidak ada yang dilakukan.',
    },
    sacrifice: {
      name: 'Pengorbanan',
      definition:
        'Materi diserahkan dengan sengaja untuk mendapat hal lain: serangan, jalur terbuka, raja yang terbuka.',
    },
    promotion: {
      name: 'Promosi',
      definition:
        'Pion yang mencapai baris terakhir berubah menjadi buah lain, hampir selalu menteri.',
    },
    underPromotion: {
      name: 'Promosi rendah',
      definition:
        'Promosi selain menjadi menteri: sering kuda untuk skak penentu, atau benteng untuk menghindari pat.',
    },
    enPassant: {
      name: 'En passant',
      definition:
        'Pion yang maju dua petak bisa dimakan pion lawan seolah hanya maju satu, dan hanya tepat di langkah berikutnya.',
    },
    passedPawn: {
      name: 'Pion bebas',
      definition:
        'Pion yang tak bisa dihentikan pion lawan mana pun, baik di lajurnya maupun lajur sebelah. Di permainan akhir nilainya seperti emas.',
    },
    protectedPassedPawn: {
      name: 'Pion bebas terlindung',
      definition:
        'Pion bebas yang disokong pion lain: lawan bahkan tak bisa menahannya dengan raja tanpa kalah.',
    },
    isolatedPawn: {
      name: 'Pion terisolasi',
      definition:
        'Pion tanpa teman di lajur sebelahnya: tak ada pion yang bisa menjaganya, jadi harus buah lain.',
    },
    doubledPawns: {
      name: 'Pion ganda',
      definition:
        'Dua pion di lajur yang sama: saling menghalangi, sulit maju, dan bertahan lebih buruk.',
    },
    backwardPawn: {
      name: 'Pion terbelakang',
      definition:
        'Pion yang tertinggal, tak lagi bisa disokong tetangganya, dan petak di depannya dikuasai lawan.',
    },
    outpost: {
      name: 'Pos terdepan',
      definition:
        'Petak di depan yang dijaga pion dan tak bisa diserang pion lawan. Kuda di sana hampir tak tersentuh.',
    },
    bishopPair: {
      name: 'Pasangan gajah',
      definition:
        'Memiliki kedua gajah saat lawan hanya punya satu: mereka menutup semua petak dan menakutkan di posisi terbuka.',
    },
    badBishop: {
      name: 'Gajah buruk',
      definition: 'Gajah yang terhalang pionnya sendiri, semuanya di petak sewarna dengannya.',
    },
    openFile: {
      name: 'Lajur terbuka',
      definition: 'Lajur tanpa satu pion pun: jalan tol benteng untuk masuk ke wilayah lawan.',
    },
    semiOpenFile: {
      name: 'Lajur setengah terbuka',
      definition: 'Lajur tanpa pionmu tetapi ada pion lawan: sasaran untuk diserang.',
    },
    seventhRank: {
      name: 'Benteng di baris ketujuh',
      definition:
        'Benteng di baris ke-7 (ke-2 bagi Hitam) memakan pion dan mengurung raja. Dua benteng di sana sering menang sendiri.',
    },
    exposedKing: {
      name: 'Raja terbuka',
      definition:
        'Raja tanpa perisai pion, dikelilingi petak yang dikuasai lawan: serangan sedang datang.',
    },
    kingSafety: {
      name: 'Keamanan raja',
      definition: 'Raja yang sudah rokade, dilindungi pionnya, jauh dari jalur terbuka.',
    },
    development: {
      name: 'Perkembangan tertinggal',
      definition:
        'Buah yang masih di petak awal. Setiap langkah pembukaan sebaiknya mengeluarkan buah baru.',
    },
    centreControl: {
      name: 'Penguasaan pusat',
      definition:
        'Empat petak tengah: siapa memegangnya mengendalikan partai, karena dari sana buah menjangkau ke segala arah.',
    },
    oppositeCastling: {
      name: 'Rokade berlawanan',
      definition:
        'Kedua raja rokade ke sisi berbeda: masing-masing bisa melempar pion ke raja lawan tanpa membuka rajanya sendiri. Partai menjadi sangat tajam.',
    },
    fianchetto: {
      name: 'Fianchetto',
      definition:
        'Gajah yang dikembangkan di b2/g2 (atau b7/g7), di belakang pion yang maju, menyapu diagonal panjang.',
    },
    opposition: {
      name: 'Oposisi',
      definition:
        'Di permainan akhir raja dan pion, kedua raja berhadapan berjarak satu petak. Yang tidak mendapat giliran unggul posisi, dan itu sering menentukan seluruh partai.',
    },
    rookBehindPasser: {
      name: 'Benteng di belakang pion bebas',
      definition:
        'Aturan Tarrasch: benteng berada di belakang pion bebas, milikmu untuk mendorong, milik lawan untuk menahan.',
    },
    wrongBishop: {
      name: 'Gajah salah warna',
      definition:
        'Dengan pion lajur a atau h dan gajah yang tidak menguasai petak promosi, permainan akhir remis meski unggul satu pion.',
    },
    kingActivity: {
      name: 'Raja aktif',
      definition:
        'Di permainan akhir, raja menjadi buah penyerang. Membawanya ke pusat sering lebih berharga daripada sebuah pion.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Wajib melangkah padahal setiap langkah memperburuk posisimu. Melewatkan giliran akan menyelamatkanmu, tetapi itu tidak boleh.',
    },
    blockade: {
      name: 'Blokade',
      definition:
        'Menaruh buah tepat di depan pion bebas lawan untuk menghentikannya. Kuda adalah penahan terbaik.',
    },
    spaceAdvantage: {
      name: 'Keunggulan ruang',
      definition:
        'Menguasai lebih banyak petak daripada lawan: buah mereka saling menginjak, buahmu leluasa bermanuver.',
    },
    xRayAttack: {
      name: 'Serangan sinar-X',
      definition:
        'Buah jarak jauh bekerja menembus buah lain: ancamannya sudah ada, bahkan sebelum jalurnya terbuka.',
    },
  },

  qualites: {
    brilliant: {
      label: 'Brilian',
      description: 'Pengorbanan yang benar: kamu memberi materi dan posisinya membayar berlipat.',
    },
    great: {
      label: 'Langkah hebat',
      description: 'Satu-satunya langkah yang bertahan: yang lain melepas sebagian keunggulan.',
    },
    best: {
      label: 'Langkah terbaik',
      description: 'Pilihan pertama mesin.',
    },
    excellent: {
      label: 'Sangat baik',
      description: 'Sebaik yang terbaik, selisihnya tidak terasa.',
    },
    good: {
      label: 'Langkah bagus',
      description: 'Langkah sehat yang hampir tidak merugikan.',
    },
    book: {
      label: 'Langkah teori',
      description: 'Langkah teori pembukaan, sudah sangat lama dimainkan.',
    },
    forced: {
      label: 'Langkah terpaksa',
      description: 'Satu-satunya langkah sah: tidak ada pilihan.',
    },
    inaccuracy: {
      label: 'Kurang akurat',
      description: 'Bisa dimainkan tetapi lebih lemah: sebagian keunggulan hilang.',
    },
    mistake: {
      label: 'Kesalahan',
      description: 'Kesalahan jelas: penilaian berubah nyata.',
    },
    blunder: {
      label: 'Blunder',
      description: 'Materi hilang atau posisi rusak dalam satu langkah.',
    },
    miss: {
      label: 'Kemenangan terlewat',
      description: 'Peluang terlewat: kemenangan atau mat sudah terjangkau.',
    },
  },

  bots: {
    novice: {
      devise: 'Boleh kumakan?',
      contre:
        'Tinggalkan materi yang bisa kamu ambil kembali di langkah berikutnya: ia hampir selalu menggigit. Kembangkan buahmu selagi ia mengumpulkan, karena justru itu yang ia lupakan.',
      lore1:
        'Ukiran pertama dari seri ini, dan satu-satunya yang tak pernah dikerjakan ulang. Kayu lindennya masih berbekas pahat, telinganya terlalu besar untuk lehernya, dan semuanya condong ke depan. Pemahatnya tidak memperbaiki apa pun: dari ketidakseimbangan itulah datang kesan ingin terus maju.',
      lore2:
        'Di papan, ia melihat buah yang bisa dimakan lalu memakannya. Bukan karena rakus, tetapi karena percaya. Ia belum tahu bahwa buah bisa ditaruh di sana dengan sengaja. Ia lawan partai-partai pertamamu, dan akan belajar bersamamu.',
      name: 'Pip',
      blurb: 'Belajar bersamamu. Suka memakan buah, bahkan saat tidak seharusnya.',
    },
    prudent: {
      devise: 'Silakan duluan.',
      contre:
        'Jangan beri pertukaran yang ia tunggu: simpan buahmu, ambil ruang, dan buka front kedua. Kekokohannya bertahan selama hanya ada satu tempat yang harus dijaga.',
      lore1:
        'Dipahat dari bongkah granit biru kelabu yang melewati musim dingin di luar; lumut di lekuknya tidak dibuang. Pelat besi di lehernya tak pernah terpakai, karena belum ada yang sampai sejauh itu.',
      lore2:
        'Ia rokade lebih awal, bertukar setiap kali ditawari, dan menolak apa pun yang tampak berisiko. Kamu tidak kalah dari Tembok karena kombinasi, melainkan karena lelah, setelah empat puluh langkah mencari celah yang tidak ada.',
      name: 'Tembok',
      blurb: 'Kokoh dan sabar. Rokade lebih awal, senang bertukar, dan tidak mengambil risiko.',
    },
    fonceur: {
      devise: 'Urusan nanti.',
      contre:
        'Jangan mundur dari pion yang maju: setiap pion yang didorong tak akan kembali bertahan. Tukarkan penyerangnya, pegang pusat, dan serbuannya menjadi barisan kelemahan.',
      lore1:
        'Dicor terlalu panas, didinginkan terlalu cepat. Perunggunya retak saat membeku dan cahaya masih keluar dari celahnya. Pemahatnya menyimpan karya gagal itu: tak satu pun yang kemudian punya gerakan ini, telinga ke belakang, lubang hidung mengembang, sudah melesat.',
      lore2:
        'Ia mendorong pion ke arah rajamu tanpa bertanya apa yang ditinggalkannya. Sering berhasil, karena serangan cepat jarang bertemu pertahanan yang siap. Jika tidak berhasil, ia tak punya posisi lagi.',
      name: 'Bara',
      blurb: 'Menyerang dulu, berpikir kemudian. Mendorong pion ke arah rajamu tanpa menoleh.',
    },
    tacticien: {
      devise: 'Lihat apa yang baru saja kamu tinggalkan?',
      contre:
        'Satu disiplin sudah cukup: setelah tiap langkahnya, lihat apa yang menggantung dan apa yang membidik apa. Ia tidak menciptakan retakan, ia memungutnya.',
      lore1:
        'Kristal buram yang dipotong dengan sisi bersih. Satu retakan menembus seluruh leher: terjadi di cetakan, tidak direncanakan, dan itulah yang pertama dilihat orang.',
      lore2:
        'Ia tidak berusaha menempatkan buahnya lebih baik; ia menunggu. Buah tanpa penjaga, dua buah di diagonal yang sama, raja yang bergerak sekali terlalu banyak: ia menemukannya, dan lebih dulu darimu. Di depan posisi yang sehat ia tak punya banyak kata; ia hidup dari kekacauan.',
      name: 'Kilat',
      blurb:
        'Melihat kombinasi di mana-mana. Biarkan satu buah menggantung dan kamu akan menyesal.',
    },
    positionnel: {
      devise: 'Tidak usah buru-buru.',
      contre:
        'Jangan biarkan ia berbenah dengan tenang. Ambil ruang lebih awal, ciptakan ketidakseimbangan selagi ia menyelesaikan perkembangan: ia bermain buruk di posisi yang tak bisa dirapikan.',
      lore1:
        'Kuningan berpatina dan kayu rosewood gelap, dipasang lurus mengikuti unting-unting. Mawar angin terukir di sisi lehernya; ia menunjuk arah yang tidak diikuti apa pun di patung itu. Ia alat, bukan pengelana.',
      lore2:
        'Ia tidak akan menyerangmu. Ia memperbaiki satu buah, lalu buah lain, lalu mengambil petak yang tidak kamu pahami gunanya. Tiga puluh langkah kemudian kamu mencari langkah dan tidak ada.',
      name: 'Kompas',
      blurb: 'Bermain pelan, memperbaiki buahnya satu per satu, dan mencekikmu tanpa kamu sadari.',
    },
    gambiteur: {
      devise: 'Ayo, ambil saja.',
      contre:
        'Kamu boleh menerima, dengan satu syarat: kembalikan materinya begitu mulai memakan tempo. Satu pion lebih tidak berarti melawan tiga buah yang berkembang dan lajur terbuka ke rajamu.',
      lore1:
        'Resin berasap, dituang dua kali: garis luarnya berbayang, warnanya sedikit bergeser, dan tengkuknya larut di udara. Tak ada yang pernah bisa bilang persis di mana benda ini berakhir, begitu juga pemotong gambar otomatis.',
      lore2:
        'Ia menawarkan pion di pembukaan, kadang sebuah buah. Itu bukan kemurahan hati: yang ia beli adalah jalur terbuka dan dua tempo, dan ia tahu cara memakainya. Menolak sering kali pilihan yang tepat. Jarang ada yang melakukannya.',
      name: 'Fatamorgana',
      blurb: 'Menawarkan materi di pembukaan untuk membuka jalur. Terima dengan risiko sendiri.',
    },
    machine: {
      devise: 'Tidak ada yang perlu ditambahkan.',
      contre:
        'Tak ada celah gaya untuk dimanfaatkan, dan memang itu intinya: turunkan levelnya jika ingin menang, biarkan di puncak jika ingin tahu posisimu. Kalah dari Orakel tidak berkata apa-apa tentangmu.',
      lore1:
        'Obsidian yang dipoles, tanpa serat, tanpa bekas alat. Satu-satunya dalam seri yang menatap lurus ke depan, dan satu-satunya yang simetris sempurna: tak ada sudut yang lebih menguntungkan.',
      lore2:
        'Tanpa kecenderungan, tanpa selera, tanpa hari buruk. Ia memainkan langkah terbaik yang ditemukan mesin, tidak lebih tidak kurang, melawanmu sama seperti melawan siapa pun. Enam lainnya ditahan agar sedikit mirip denganmu. Yang ini tidak.',
      name: 'Orakel',
      blurb: 'Tanpa gaya, tanpa ampun. Selalu langkah terbaik. Semoga beruntung.',
    },
  },

  niveaux: {
    debutant: 'Pemula',
    apprenti: 'Magang',
    club: 'Klub',
    confirme: 'Mahir',
    fort: 'Kuat',
    expert: 'Ahli',
  },

  rangs: {
    poulain: 'Anak Kuda',
    cavale: 'Kuda Perang',
    eclaireur: 'Pengintai',
    francTireur: 'Penembak Jitu',
    stratege: 'Ahli Strategi',
    maitre: 'Master Kuda Perang',
  },

  axes: {
    capture: {
      attire: 'memakan materi',
      repousse: 'membiarkan peluang memakan lewat',
    },
    check: {
      attire: 'memberi skak',
      repousse: 'menghindari skak',
    },
    pawnPush: {
      attire: 'memajukan pion',
      repousse: 'menahan pion di tempatnya',
    },
    development: {
      attire: 'mengeluarkan buah',
      repousse: 'mengabaikan pengembangan',
    },
    sacrifice: {
      attire: 'mengorbankan materi',
      repousse: 'menolak semua pengorbanan',
    },
    quiet: {
      attire: 'memainkan langkah tenang',
      repousse: 'tidak pernah tenang',
    },
  },

  glossaire: {
    cadence: {
      name: 'Kontrol waktu',
      definition:
        'Waktu yang dimiliki tiap pemain. Ditulis dengan dua angka: **“3 | 2” berarti 3 menit di awal, ditambah 2 detik ke jammu untuk setiap langkah yang dimainkan**. Satu angka saja, “5 mnt”, berarti tidak ada yang kembali: waktu habis berarti kalah, meski unggul satu menteri. Kontrol waktu juga menentukan kategori partai, dan tiap kategori punya rating sendiri: bullet di bawah 3 menit, blitz sampai 10, rapid sampai 60, klasik di atasnya. Kamu maju jauh lebih cepat dengan bermain pelan.',
    },
    increment: {
      name: 'Tambahan waktu',
      definition:
        'Detik yang kembali pada setiap langkah, angka kedua dari kontrol waktu. Tujuannya jelas: tidak kalah waktu di posisi menang hanya karena kurang beberapa detik untuk langkah-langkah akhir yang sudah jelas. Dengan tambahan 2 detik, partai tiga puluh langkah mengembalikan satu menit.',
    },
    roque: {
      name: 'Rokade',
      definition:
        'Satu-satunya langkah yang memindahkan dua buah sekaligus: raja melangkah dua petak ke arah benteng, dan benteng melompatinya. Keduanya belum pernah bergerak, petak di antaranya kosong, dan raja tidak sedang diskak atau melewati petak yang diserang. Rokade pendek di sisi raja, rokade panjang di sisi menteri.',
    },
    'prise-en-passant': {
      name: 'En passant',
      definition:
        'Ketika pion maju dua petak dan mendarat di samping pion lawan, pion itu boleh memakannya seolah hanya maju satu petak. Harus dilakukan **segera**, tepat di langkah berikutnya, kalau tidak haknya hilang. Inilah aturan yang paling sering dilupakan pemula.',
    },
    promotion: {
      name: 'Promosi',
      definition:
        'Pion yang mencapai baris terakhir wajib berubah menjadi menteri, benteng, gajah, atau kuda, sesuai pilihanmu dan tanpa melihat buah yang sudah dimakan. Hampir semua orang memilih menteri; kuda satu-satunya pilihan lain yang kadang berguna, karena hanya ia yang bergerak dengan cara yang tak bisa dilakukan menteri.',
    },
    'echec-et-mat': {
      name: 'Skakmat',
      definition:
        'Raja diserang dan tidak ada langkah sah yang mengatasinya: tak bisa lari, tak bisa memakan penyerang, tak bisa menghalangi. Partai langsung berhenti. Inilah satu-satunya tujuan permainan; yang lain hanya cara.',
    },
    pat: {
      name: 'Pat',
      definition:
        'Pihak yang mendapat giliran **tidak punya langkah sah sama sekali**, tetapi rajanya tidak diskak. Partai remis, berapa pun selisih materinya. Kekecewaan klasik pemula yang unggul satu menteri: pat adalah pelampung bagi yang sedang kalah.',
    },
    'nulle-par-repetition': {
      name: 'Remis karena pengulangan',
      definition:
        'Posisi yang sama, dengan giliran dan hak rokade yang sama, muncul tiga kali: partai remis. Sering terjadi lewat skak abadi, ketika satu pihak terus memberi skak karena kalau tidak ia kalah.',
    },
    'regle-des-cinquante': {
      name: 'Aturan lima puluh langkah',
      definition:
        'Lima puluh langkah tiap pihak tanpa makan dan tanpa langkah pion: partai remis. Aturan ini mencegah permainan akhir yang tak bisa dimenangkan siapa pun berlangsung selamanya.',
    },
    'valeur-des-pieces': {
      name: 'Nilai buah catur',
      definition:
        'Ukuran umum: pion 1, kuda dan gajah 3, benteng 5, menteri 9. Raja tak bernilai karena tak bisa ditukar. Angka ini perkiraan yang berguna, bukan kebenaran: kuda di tempat bagus sering lebih berharga daripada benteng yang terkurung.',
    },
    'paire-de-fous': {
      name: 'Pasangan gajah',
      definition:
        'Memiliki kedua gajah saat lawan hanya punya satu. Tiap gajah hanya melihat satu warna petak; bersama-sama mereka menutup seluruh papan. Keunggulannya dihitung sekitar setengah pion, lebih besar di posisi terbuka.',
    },
    'mauvais-fou': {
      name: 'Gajah buruk',
      definition:
        'Gajah yang pion-pionnya sendiri berdiri di petak sewarna dengannya. Ia tak bisa menjaga mereka, juga tak bisa melewatinya: buah seharga tiga poin yang kini bernilai satu. Di permainan akhir, gajah salah warna membuat posisi unggul satu pion menjadi remis.',
    },
    qualite: {
      name: 'Kualitas',
      definition:
        'Selisih antara benteng dan buah ringan, kira-kira dua pion. “Menang kualitas” berarti mendapat benteng dengan memberi gajah atau kuda. “Mengorbankan kualitas” dilakukan dengan sengaja demi posisi yang lebih baik.',
    },
    'pion-passe': {
      name: 'Pion bebas',
      definition:
        'Pion yang tak bisa lagi dihentikan pion lawan: tidak di lajurnya, tidak pula di dua lajur sebelahnya. Ia mengancam jadi menteri, sehingga lawan terpaksa mengawasinya. Di permainan akhir, sering kali inilah satu-satunya penentu.',
    },
    'pions-doubles': {
      name: 'Pion ganda',
      definition:
        'Dua pion satu pihak di lajur yang sama, akibat sebuah pemakanan. Keduanya tak bisa saling menjaga dan sulit maju. Cacatnya nyata tetapi jarang menentukan: lajur terbuka yang menyertainya sering mengimbanginya.',
    },
    'pion-isole': {
      name: 'Pion terisolasi',
      definition:
        'Pion tanpa teman di lajur sebelahnya: tak akan ada pion yang bisa menjaganya lagi. Kelemahan di permainan akhir, tetapi ruang dan petak yang diberikannya di permainan tengah menjadikannya senjata bagi yang pandai menyerang.',
    },
    ouverture: {
      name: 'Pembukaan',
      definition:
        'Sepuluh sampai lima belas langkah pertama, saat kamu lebih menerapkan tiga prinsip daripada menghitung: kuasai pusat, keluarkan buah, amankan raja. Pembukaan punya nama karena sudah dipelajari berabad-abad.',
    },
    developpement: {
      name: 'Perkembangan',
      definition:
        'Membawa buah dari petak awal ke petak tempat mereka berguna. Buah yang tertinggal di belakang tidak dihitung meski ada di papan. Membuang waktu di pembukaan berarti bermain tiga buah melawan lima.',
    },
    'milieu-de-partie': {
      name: 'Permainan tengah',
      definition:
        'Fase ketika teori berhenti dan kamu harus mencari rencana sendiri. Hampir semua taktik terjadi di sini, dan di sinilah pemula paling banyak mendapat manfaat dari teka-teki.',
    },
    finale: {
      name: 'Permainan akhir',
      definition:
        'Buah tinggal sedikit, dan raja tak lagi menjadi sasaran, melainkan buah kuat yang berjalan ke pusat. Aturan permainan tengah terbalik: ketelitian menggantikan inisiatif.',
    },
    transposition: {
      name: 'Transposisi',
      definition:
        'Mencapai posisi yang sudah dikenal lewat urutan langkah yang berbeda. Karena itu pembukaan dikenali dari posisi yang dicapai, bukan dari urutan langkahnya.',
    },
    evaluation: {
      name: 'Evaluasi',
      definition:
        'Nilai yang diberikan mesin, dihitung dalam pion: +1.0 berarti “Putih unggul setara satu pion”. Positif untuk Putih, negatif untuk Hitam. “M3” berarti mat dalam tiga langkah. Di bawah setengah pion, selisihnya tidak berarti apa-apa.',
    },
    centipion: {
      name: 'Centipawn',
      definition:
        'Seperseratus pion, satuan internal mesin. “Rata-rata kehilangan 40 centipawn” berarti tiap langkah rata-rata merugi empat persepuluh pion dibanding langkah terbaik.',
    },
    precision: {
      name: 'Akurasi',
      definition:
        'Persentase yang merangkum partai: seberapa dekat langkah yang dimainkan dengan yang terbaik. Dihitung dari peluang menang, bukan evaluasi mentah: kehilangan pion di posisi menang tidak sama dengan kehilangannya di posisi seimbang.',
    },
    elo: {
      name: 'Elo',
      definition:
        'Peringkat kekuatan pemain. Mengalahkan yang lebih kuat memberi banyak, kalah dari yang lebih lemah mengurangi sebanyak itu. Pemula sekitar 400 sampai 800, pemain klub sekitar 1600, grandmaster di atas 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'Versi Elo yang lebih halus, yang juga melacak **ketidakpastian** tentang levelmu. Setelah lama absen, rating bergerak lebih cepat: sistem tahu bahwa ia kurang mengenalmu. Inilah yang dipakai di sini.',
    },
    zugzwang: {
      name: 'Zugzwang',
      definition:
        'Keadaan wajib melangkah padahal setiap langkah memperburuk posisi: melewatkan giliran akan lebih ringan, tetapi aturan melarangnya. Umum di permainan akhir, dan sering justru itulah mekanisme kemenangannya.',
    },
    initiative: {
      name: 'Inisiatif',
      definition:
        'Memimpin partai: memaksa lawan menjawab ancamanmu alih-alih mengembangkan ancamannya. Tidak terhitung sebagai materi, tetapi sering berubah menjadi materi.',
    },
    tempo: {
      name: 'Tempo',
      definition:
        'Satu langkah, dilihat sebagai satuan waktu. “Mendapat tempo” berarti memajukan permainanmu sambil memaksa lawan membuat langkah yang tidak memajukan permainannya, misalnya menyerang sebuah buah sambil mengembangkan buahmu.',
    },
  },

  paliers: {
    regles: {
      nom: 'Menyelesaikan satu partai penuh',
      promesse:
        'Kamu tahu cara bidak-bidak bergerak. Yang membuatmu kalah belum strategi, melainkan aturan yang terlupa atau partai menang yang tak bisa kamu tuntaskan.',
      leviers: {
        'les-trois-regles': {
          titre: 'Tiga aturan yang dilupakan semua orang',
          pourquoi:
            'Rokade, en passant, dan promosi menentukan lebih banyak partai di tingkat ini daripada gabungan semua hal lain. Mengira en passant tidak sah berarti kehilangan satu pion dan yakin lawan curang.',
        },
        'mater-avec-roi': {
          titre: 'Skakmat dengan raja dan benteng',
          pourquoi:
            'Permainan akhir yang paling sering muncul tanpa tahu cara memenangkannya. Remis karena aturan lima puluh langkah dengan keunggulan sebesar itu: bisa terjadi, dan sepuluh menit mencegahnya.',
        },
        'mater-avec-la': {
          titre: 'Skakmat dengan menteri tanpa stalemate',
          pourquoi:
            'Stalemate adalah kekecewaan klasik saat unggul satu menteri. Ada satu cara menghindarinya, selalu sama.',
        },
        'combien-vaut-chaque': {
          titre: 'Nilai setiap buah',
          pourquoi:
            'Menukar benteng dengan kuda “karena itu pertukaran” merugikan dua pion. Nilainya bukan ditebak, cukup dipelajari sekali.',
        },
        'reconnaitre-un-mat': {
          titre: 'Mengenali skakmat satu langkah',
          pourquoi:
            'Sebelum mencari rencana, kamu harus melihat skakmat saat itu ada. Ini juga yang paling cepat dilatih: lima puluh posisi, lalu mata menemukannya sendiri.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'Berhenti memberi buah gratis',
      promesse:
        'Kamu bisa menyelesaikan partai dan membuat skakmat. Yang kini paling banyak menghabiskan poin itu sederhana: satu buah di petak yang diserang, dan partai berbalik.',
      leviers: {
        'voir-ce-qui': {
          titre: 'Melihat yang menggantung',
          pourquoi:
            'Di tingkat ini, sebagian besar partai ditentukan oleh buah tanpa penjagaan, bukan kombinasi. Inilah satu-satunya refleks yang bernilai ratusan poin.',
        },
        'la-fourchette-de': {
          titre: 'Garpu kuda',
          pourquoi:
            'Langkah kuda paling sulit dilihat pemula, dan kuda paling keras menghukum. Di sini satu dari tiga partai ditentukan oleh garpu.',
        },
        'les-quatre-mats': {
          titre: 'Empat skakmat yang sering menjebak',
          pourquoi:
            'Scholar, Fool, Légal, Shilling: semuanya menimpamu dalam sepuluh partai pertama tanpa kamu paham. Yang mengenalnya menangkis tanpa berpikir.',
        },
        'le-mat-du': {
          titre: 'Skakmat baris belakang',
          pourquoi:
            'Tiga pion di depan raja yang sudah rokade dan benteng yang tiba di baris terakhir. Skakmat paling umum di semua tingkat.',
        },
        'les-trois-principes': {
          titre: 'Tiga prinsip pembukaan',
          pourquoi:
            'Tanpa teori: satu pion di tengah, buah keluar, raja aman. Tiga gagasan cukup agar tak lagi kalah di langkah kesepuluh.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'Melihat apa yang disiapkan lawan',
      promesse:
        'Kamu tak lagi membuang buah. Yang menahanmu adalah melihat langkahmu, bukan langkahnya: taktik termahal adalah yang tidak kamu lihat datang.',
      leviers: {
        'le-clouage': {
          titre: 'Pin',
          pourquoi:
            'Buah di depan raja tak bisa bergerak lagi, dan semua boleh menyerangnya. Sekitar 1000 poin, inilah motif yang paling sering merugikan tanpa diketahui namanya.',
        },
        'l-attaque-a': {
          titre: 'Serangan terbuka',
          pourquoi:
            'Langkah yang membuka garis buah lain: dua ancaman sekaligus. Mustahil ditangkis kalau belum pernah melihatnya.',
        },
        'le-memo-avant': {
          titre: 'Daftar periksa sebelum tiap langkah',
          pourquoi:
            'Empat pertanyaan, sepuluh detik: apa yang berubah, apa yang diserang, apa yang kubiarkan menggantung, apakah langkahku kokoh. Itulah beda terukur antara 1000 dan 1300.',
        },
        'le-mat-en': {
          titre: 'Skakmat dua langkah',
          pourquoi:
            'Dua langkah paksa ke depan. Latihan ini mengajari berhitung, dan berguna juga di posisi tanpa skakmat.',
        },
        'les-quatre-erreurs': {
          titre: 'Empat kesalahan klasik pembukaan',
          pourquoi:
            'Menteri terlalu dini, buah yang sama dua kali, pion pinggir, rokade terlupa. Tiap kebiasaan menghabiskan satu tempo per partai.',
        },
      },
    },
    'un-plan': {
      nom: 'Bermain dengan rencana',
      promesse:
        'Kamu melihat taktik kedua pihak. Masalahnya di tempat lain: saat tak ada yang bisa dimakan, kamu tak tahu harus apa dan menunggu lawan keliru.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'Lajur terbuka',
          pourquoi:
            'Pertanyaan pertama di permainan tengah yang tenang: ke mana bentengku? Jawabannya hampir selalu sama dan terbaca dari struktur pion.',
        },
        'l-avant-poste': {
          titre: 'Pos terdepan',
          pourquoi:
            'Kuda di petak yang tak bisa diserang pion mana pun lebih berharga daripada benteng yang salah tempat. Gagasan posisi pertama yang benar-benar mengubah partai.',
        },
        'les-enjeux-de': {
          titre: 'Yang dicari pembukaanmu',
          pourquoi:
            'Sepuluh langkah teori tak berguna jika di langkah kesebelas kamu tak tahu mencari apa. Rencananya cukup tiga kalimat per pembukaan.',
        },
        'eliminer-le-defenseur': {
          titre: 'Menyingkirkan penjaga',
          pourquoi:
            'Taktik yang melayani rencana: singkirkan buah yang menahan semuanya, dan posisi runtuh sendiri.',
        },
        'la-securite-du': {
          titre: 'Keamanan kedua raja',
          pourquoi:
            'Tahu kapan menyerang raja lawan dan kapan rajamu yang terancam. Serangan terlalu dini lebih mahal daripada yang terlewat.',
        },
      },
    },
    technique: {
      nom: 'Mewujudkan dan bertahan',
      promesse:
        'Kamu bermain dengan rencana dan tak lagi terkejut. Yang kurang adalah teknik: posisi menang yang berakhir remis dan permainan akhir berdasarkan naluri.',
      leviers: {
        'l-opposition': {
          titre: 'Oposisi',
          pourquoi:
            'Tanpa gagasan ini tak ada permainan akhir pion yang bisa dimenangkan atau dipertahankan. Dipelajari dalam satu pelajaran, berguna seumur hidup.',
        },
        'la-regle-du': {
          titre: 'Aturan persegi',
          pourquoi:
            'Sekali lihat tahu apakah raja mengejar pion. Menggantikan hitungan enam langkah dan tak pernah salah.',
        },
        'les-finales-objectif': {
          titre: 'Permainan akhir dengan tujuan jelas',
          pourquoi:
            '3568 posisi terurut dengan tujuan yang diberikan (menang atau menahan remis) dan komputer yang bertahan sebaik mungkin. Latihan paling berharga di tingkat ini.',
        },
        'le-sacrifice-qui': {
          titre: 'Pengorbanan yang dapat dihitung',
          pourquoi:
            'Sekitar 1600, pengorbanan yang terlewat lebih sedikit daripada yang dimainkan salah. Latihan ini mengajari memeriksa sebelum memberi.',
        },
        'le-roi-devient': {
          titre: 'Raja menjadi buah tempur',
          pourquoi:
            'Di permainan akhir, raja menyerang. Yang tertahan di sini menyembunyikannya karena kebiasaan dan kehilangan tempo tiap langkah.',
        },
      },
    },
    prophylaxie: {
      nom: 'Mencegah sebelum maju',
      promesse:
        'Kamu punya teknik dan rencana. Jarakmu ke 2200 adalah bermain melawan gagasan lawan, bukan hanya demi gagasanmu, dan tak pernah lagi kalah di partai yang sudah menang.',
      leviers: {
        'les-enfilades-et': {
          titre: 'Tusukan dan serangan sinar-X',
          pourquoi:
            'Motif yang tetap mahal di tingkat tinggi, karena bekerja menembus buah dan sulit diperiksa saat waktu menipis.',
        },
        'le-zugzwang': {
          titre: 'Zugzwang',
          pourquoi:
            'Satu-satunya jalan menang di banyak permainan akhir: lawan wajib melangkah dan setiap langkah memperburuk keadaan. Ia disiapkan, bukan ditemukan.',
        },
        'relire-ses-propres': {
          titre: 'Membaca ulang partaimu',
          pourquoi:
            'Di sini pelajaran umum sedikit membantu: yang tersisa untuk diperbaiki bersifat pribadi dan hanya terbaca di satu tempat, partaimu sendiri.',
        },
        'les-positions-ou': {
          titre: 'Posisi yang semuanya terjaga',
          pourquoi:
            'Pengorbanan posisional dan serangan jangka panjang: yang tersisa saat tak ada taktik. Di sanalah poin di atas 1900 diraih.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'Jangan biarkan ada yang menggantung',
      consigne:
        'Sebelum setiap langkah, periksa buah caturmu: mana yang diserang, dan oleh apa? Jangan melangkah sebelum ada jawabannya.',
      aRegarder:
        'Setiap kali komentar menyebut buah yang menggantung, milikmu atau lawan, temanya sedang muncul.',
    },
    fourchettes: {
      nom: 'Garpu',
      consigne:
        'Cari petak tempat kuda menjangkau dua buah sekaligus, milikmu atau lawan. Menteri dan bidak juga bisa membuat garpu.',
      aRegarder: 'Perhatikan pasangan buah di petak sewarna, berjarak satu lompatan kuda.',
    },
    clouages: {
      nom: 'Pin dan tusukan',
      consigne:
        'Sejajarkan buah beratmu dengan buah lawan, dan jangan jajarkan buahmu di depan raja atau menterimu sendiri.',
      aRegarder: 'Diagonal dan lajur tempat raja dan menteri lawan berdiri: di sanalah pin lahir.',
    },
    couloir: {
      nom: 'Baris terakhir',
      consigne:
        'Awasi kedua baris terakhir: milik lawan untuk masuk, milikmu agar tidak terkurung. Beri raja petak napas sejak dini.',
      aRegarder:
        'Setelah setiap pertukaran buah berat, tanyakan siapa yang menguasai baris kedelapan.',
    },
    developpement: {
      nom: 'Mengeluarkan semua buah',
      consigne:
        'Satu bidak di pusat, lalu buah baru setiap langkah sampai semuanya keluar dan raja aman. Tak ada buah yang dimainkan dua kali.',
      aRegarder:
        'Hitung buah yang sudah berkembang pada langkah kesepuluh. Delapan itu luar biasa; kalau empat, tema ini berlanjut lain kali.',
    },
    colonnes: {
      nom: 'Lajur terbuka',
      consigne:
        'Temukan lajur tanpa bidak dan taruh benteng di sana. Lalu benteng kedua di belakangnya, dan masuk ke baris ketujuh.',
      aRegarder:
        'Struktur bidak: lajur terbuka sudah tergambar di sana, tak ada yang perlu dihitung.',
    },
    'avant-poste': {
      nom: 'Pos terdepan',
      consigne:
        'Cari petak maju yang tak bisa diserang bidak lawan mana pun, dan tempatkan kuda di sana. Ia akan tinggal sampai akhir.',
      aRegarder:
        'Petak di depan bidak lawan yang tertinggal, dan petak yang sudah ditinggalkan strukturnya untuk selamanya.',
    },
    'roi-expose': {
      nom: 'Menyerang raja',
      consigne:
        'Sebelum menyerang, hitung penyerang dan pembela. Tiga lawan dua cukup; dua lawan tiga tak pernah berhasil.',
      aRegarder: 'Pelindung bidaknya: begitu ada petak terbuka di depan raja, temanya ada di sana.',
    },
    'pion-passe': {
      nom: 'Bidak bebas',
      consigne:
        'Buat bidak bebas di sisi yang kamu unggul jumlah, dorong, dan taruh benteng di belakangnya. Hadang milik lawan dengan kuda.',
      aRegarder:
        'Begitu menteri hilang, hitung bidak di tiap sayap: mayoritas menunjukkan di sisi mana bermain.',
    },
    'deux-faiblesses': {
      nom: 'Prinsip dua kelemahan',
      consigne:
        'Kunci kelemahan pertama, lalu buka front kedua di ujung lain. Pertahanan tak bisa menutup keduanya.',
      aRegarder:
        'Bidak terisolasi, bidak ganda, dan bidak tertinggal di kedua pihak: itulah kelemahan yang dikunci.',
    },
  },

  positions: {
    roque: {
      legende:
        'Putih rokade pendek: raja pergi dari e1 ke g1, dan benteng di h1 melompatinya lalu mendarat di f1. Satu langkah, dua buah.',
    },
    'prise-en-passant': {
      legende:
        'Pion hitam baru saja maju dua petak untuk melewati pion putih. Pion putih tetap memakannya, mendarat di petak yang dilompati, seolah ia hanya maju satu.',
    },
    promotion: {
      legende:
        'Pion mencapai baris terakhir dan berubah. Hampir selalu menjadi menteri, tetapi pilihannya bebas, dan kadang hanya kuda yang menang.',
    },
    'echec-et-mat': {
      legende:
        'Mat baris belakang: raja hitam terkurung pionnya sendiri, benteng tiba di baris kedelapan, dan tak ada jalan lari, penghalang, atau pemakan.',
    },
    pat: {
      legende:
        'Giliran Hitam dan tak ada langkah sah sama sekali, padahal rajanya tidak diskak. Partai remis: menteri putihlah yang merampas kemenangannya sendiri.',
    },
    'pion-passe': {
      legende:
        'Tak ada pion hitam yang bisa menghentikannya: tidak di depannya, tidak di lajur sebelahnya. Jalannya ke promosi terbuka, dan itulah nilainya di permainan akhir.',
    },
    'pions-doubles': {
      legende:
        'Dua pion di lajur yang sama: yang belakang tak akan pernah menjaga yang depan, dan mereka maju beriringan. Harga biasa dari memakan ke arah pusat.',
    },
    'pion-isole': {
      legende:
        'Tak ada pion kawan di lajur sebelahnya: tak ada yang bisa menjaganya lagi. Sebuah buah harus melakukannya, dan buah yang sibuk menjaga tak mengerjakan hal lain.',
    },
    'mauvais-fou': {
      legende:
        'Gajah bermain di petak terang, dan pionnya sendiri menempati petak terang di depannya. Ia memandang keluar lewat jerujinya sendiri: separuh papan tertutup oleh kubunya sendiri.',
    },
    zugzwang: {
      legende:
        'Hitam kalah bukan karena posisinya, melainkan karena wajib melangkah: langkah raja mana pun meloloskan pion putih. Andai boleh melewatkan giliran, ia selamat.',
    },
    'paire-de-fous': {
      legende:
        'Satu gajah di petak terang, satu di petak gelap: di antara keduanya tak ada petak yang lolos. Itulah yang lebih berharga daripada gajah dan kuda di posisi terbuka.',
    },
    fork: {
      legende:
        'Satu buah, dua sasaran sekaligus: kuda memberi skak kepada raja dan menyerang benteng. Raja harus menjawab, dan benteng jatuh di langkah berikutnya.',
    },
    pin: {
      legende:
        'Kuda tak bisa bergerak lagi: ia akan membuka rajanya sendiri. Ia diam tanpa penjaga, dan kamu bisa menyerangnya dengan santai.',
    },
    skewer: {
      legende:
        'Pin yang terbalik: buah berharga ada di depan, ia harus keluar dari skak, dan yang dilindunginya di belakang dimakan.',
    },
    discoveredAttack: {
      legende:
        'Kuda menyingkir dan membuka jalan benteng yang memberi skak. Sekalian ia menyerang menteri: skaknya harus dijawab, dan tak ada yang menyelamatkan menteri.',
    },
    doubleCheck: {
      legende:
        'Dua buah memberi skak bersamaan. Tak ada pemakanan atau penghalang yang menjawab keduanya: raja harus bergerak, apa pun harganya.',
    },
    smotheredMate: {
      legende:
        'Raja terkurung buahnya sendiri, dan kuda, satu-satunya yang melompat, datang memberi mat di sudutnya. Tak ada yang bisa memakan kuda itu.',
    },
    backRankMate: {
      legende:
        'Ketiga pion belum pernah bergerak, dan raja tak punya jendela: benteng tiba di baris itu dan partai selesai. Inilah mat paling umum di antara pemula.',
    },
    mateIn1: {
      legende:
        'Satu langkah, selesai. Mencari mat satu langkah adalah latihan tercepat untuk belajar melihat petak yang tidak dimiliki raja lawan.',
    },
    removingTheDefender: {
      legende:
        'Benteng hitam menjaga baris belakang: kamu menukarnya, kuda memakan balik dan meninggalkan petak penting, lalu benteng kedua masuk. Yang diincar bukan sasarannya, melainkan penjaganya.',
    },
    hangingPiece: {
      legende:
        'Kuda diserang gajah dan tak ada yang menjaganya: dimakan gratis. Inilah pola pertama yang harus dicari, di setiap langkah, di kedua pihak.',
    },
    xRayAttack: {
      legende:
        'Dua benteng saling menatap di sepanjang lajur: apa pun yang berada di antaranya diserang dari dua sisi, dan serangannya “menembus” buah itu.',
    },
    underPromotion: {
      legende:
        'Promosi menjadi kuda alih-alih menteri: di sini hanya kuda yang memberi skak. Jarang, tetapi justru untuk kasus seperti inilah aturan memberi pilihan.',
    },
    opposition: {
      legende:
        'Kedua raja berhadapan berjarak satu petak, dan giliran Hitam: ia harus menyingkir, dan raja putih akan maju. Oposisi milik yang tidak mendapat giliran.',
    },
    fianchetto: {
      legende:
        'Gajah menempati diagonal panjang, di belakang pion yang maju satu petak. Di sana ia memegang garis terpanjang di papan dan menjaga raja yang sudah rokade di sampingnya.',
    },
    outpost: {
      legende:
        'Kuda di wilayah lawan, dilindungi pion, dan tak ada pion yang bisa mengusirnya. Di sana nilainya jauh melebihi benteng yang salah tempat.',
    },
    openFile: {
      legende:
        'Tak ada lagi pion di lajur ini: benteng melihat dari ujung ke ujung. Di sinilah tempat benteng, dan sering menjadi pintu masuk ke wilayah lawan.',
    },
    seventhRank: {
      legende:
        'Benteng menempati baris pion lawan: ia menyerang semuanya sekaligus dan mengurung raja di baris belakang. Benteng di baris ketujuh sering senilai satu pion.',
    },
    protectedPassedPawn: {
      legende:
        'Pion bebas yang dijaga pion lain: raja lawan tak bisa memakannya, juga tak bisa meninggalkannya. Inilah keunggulan paling menentukan di permainan akhir pion.',
    },
    rookBehindPasser: {
      legende:
        'Benteng mendorong pionnya dari belakang: jangkauannya bertambah seiring pion maju, sedangkan benteng lawan kehilangan jangkauan. Aturan Tarrasch, dan masih berlaku.',
    },
    backwardPawn: {
      legende:
        'Pion c3 tertinggal dari tetangganya dan tak bisa maju tanpa hilang: tak ada pion kawan yang akan menjaganya. Petak di depannya adalah pos terdepan yang dihadiahkan.',
    },
  },

  explications: {
    checkmate: {
      titre: 'Skakmat',
      texte:
        'Raja diserang dan tidak ada langkah sah yang mengatasinya: tak bisa lari, tak bisa memakan penyerang, tak bisa menghalangi. Partai langsung berhenti.',
      terme: 'Skakmat',
    },
    stalemate: {
      titre: 'Pat',
      texte:
        'Pihak yang mendapat giliran **tidak punya langkah sah sama sekali**, tetapi rajanya tidak diskak: partai remis, berapa pun selisih materinya. Di statistikmu, inilah baris yang perlu diawasi: pat hampir selalu kemenangan yang lepas di akhir partai karena raja lawan tidak disisakan petak.',
      terme: 'Pat',
    },
    resigned: {
      titre: 'Menyerah',
      texte:
        'Seorang pemain mengakui kalah dan menghentikan partai sebelum mat. Ini akhir paling umum di antara pemain berpengalaman: jika posisi sudah tanpa harapan, dua puluh langkah sisanya tidak mengajarkan apa pun. **Sebaliknya, menyerah terlalu cepat adalah kebiasaan mahal**: banyak posisi “kalah” masih bisa diselamatkan melawan lawan setingkatmu.',
    },
    timeout: {
      titre: 'Waktu habis',
      texte:
        'Waktunya habis. Partai kalah meski unggul satu menteri penuh, kecuali lawan tak lagi punya cukup buah untuk mat; maka remis. **Banyak kekalahan waktu di kolom yang sama berarti kontrol waktunya terlalu pendek untuk cara bermainmu**, bukan kurang cepat: waktu tidak didapat dengan bermain lebih cepat, tetapi dengan lebih sedikit ragu.',
      terme: 'Kontrol waktu',
    },
    draw: {
      titre: 'Remis',
      texte:
        'Tidak ada yang menang: kesepakatan, posisi sama berulang tiga kali, lima puluh langkah tanpa makan dan tanpa langkah pion, atau materi tak cukup untuk mat. Tiap pihak mendapat setengah poin.',
      terme: 'Remis karena pengulangan',
    },
    abandoned: {
      titre: 'Lawan keluar',
      texte:
        'Seorang pemain meninggalkan partai sebelum selesai dan waktu tunggunya habis. Hasilnya mengikuti posisi dan aturan permainan: **jadi tidak selalu menang**, karena itu baris ini menghitung partai dan kemenangan secara terpisah.',
    },
    aborted: {
      titre: 'Dibatalkan',
      texte:
        'Partai berhenti sebelum benar-benar dimulai, terlalu sedikit langkah untuk dihitung. Tidak memengaruhi rating maupun skor, dan ada di sini sekadar catatan.',
    },
    ultraBullet: {
      titre: 'Ultrabullet',
      texte:
        'Kurang dari 30 detik untuk seluruh partai. Lebih merupakan permainan ketangkasan daripada catur: kamu bermain dengan pola yang dikenal dan tangan, tidak pernah dengan perhitungan.',
      terme: 'Kontrol waktu',
    },
    bullet: {
      titre: 'Bullet',
      texte:
        'Kurang dari 3 menit per pemain. Kamu tidak lagi menghitung, kamu mengenali: inilah kontrol waktu yang paling menghargai latihan teka-teki, dan yang terburuk untuk belajar pembukaan.',
      terme: 'Kontrol waktu',
    },
    blitz: {
      titre: 'Blitz',
      texte:
        'Dari 3 sampai 10 menit per pemain. Cukup untuk membuat rencana, terlalu sedikit untuk memeriksanya. Paling banyak dimainkan daring, dan di sinilah jarak antara yang kamu tahu dan yang kamu mainkan paling lebar.',
      terme: 'Kontrol waktu',
    },
    rapid: {
      titre: 'Rapid',
      texte:
        'Dari 10 sampai 60 menit per pemain. Kontrol waktu pertama yang memberimu waktu menghitung varian sampai habis. **Di sinilah kamu maju paling cepat**: satu partai berisi lebih banyak keputusan matang daripada sepuluh partai bullet.',
      terme: 'Kontrol waktu',
    },
    classical: {
      titre: 'Klasik',
      texte:
        'Lebih dari satu jam per pemain. Kontrol waktu turnamen tatap muka: partainya sedikit, tetapi tiap partai dianalisis sesudahnya baris demi baris.',
      terme: 'Kontrol waktu',
    },
    correspondence: {
      titre: 'Korespondensi',
      texte:
        'Dari satu sampai empat belas hari per langkah. Kamu bermain di sela kegiatan lain dan boleh menggerakkan buah untuk melihat-lihat: format inilah yang paling baik mengajarkan permainan akhir.',
      terme: 'Kontrol waktu',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'Sederhana dan modern.',
    },
    'pieces-rhos': {
      note: 'Warna datar, domain publik.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'Apa yang diubah langkah terakhir lawan?',
      comment:
        'Petak yang kosong, garis yang terbuka, buah yang kini menyerang sesuatu yang baru. Langkah selalu melakukan sesuatu, bahkan yang buruk.',
    },
    'qu-est-ce-qu': {
      question: 'Apa yang sedang diserang lawan?',
      comment:
        'Periksa buah-buahmu: mana yang diserang, mana yang dijaga, dan oleh apa. Buah yang diserang dua kali dan dijaga sekali akan hilang.',
    },
    'qu-est-ce-que-mon': {
      question: 'Apa yang dibiarkan tanpa penjagaan oleh langkahku?',
      comment:
        'Buah yang kamu gerakkan tidak lagi menjaga yang tadi dijaganya, dan petak barunya bisa diserang. Di bawah 1200, inilah kesalahan yang paling banyak menghabiskan poin.',
    },
    's-il-joue-le': {
      question: 'Tahankah terhadap langkah paling menyebalkan?',
      comment:
        'Satu langkah untuk diperiksa: yang paling agresif. Sekak, pemakanan, ancaman mat. Kalau tahan terhadap itu, berarti tahan.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'Kuasai pusat dengan pion.',
      pourquoi:
        'Pion di pusat merebut ruang, membuka garis untuk buahmu, dan memberi mereka dua kali lipat petak dibanding di tepi papan.',
      sauf: 'Pembukaan yang mengendalikannya dari jauh, seperti Hindia Raja dan Sisilia, sengaja melepaskannya untuk menyerangnya kemudian.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'Keluarkan kuda sebelum gajah.',
      pourquoi:
        'Di kebanyakan pembukaan kuda hanya punya satu petak bagus, gajah punya tiga atau empat. Mainkan dulu yang sudah pasti, simpan pilihan untuk nanti.',
      sauf: 'Sistem yang mengeluarkan gajah lebih dulu memang dibuat untuk itu: London, fianchetto.',
    },
    'ne-bouge-pas-deux': {
      regle: 'Jangan gerakkan buah yang sama dua kali tanpa alasan.',
      pourquoi:
        'Setiap langkah yang terbuang adalah hadiah. Mengembangkan delapan buah dalam delapan langkah berarti masuk permainan tengah dengan pasukan lengkap.',
      sauf: 'Jika langkah lawan menyerang buah itu dan mundur adalah pilihan paling ringan, mundurlah.',
    },
    'roque-tot-et-du': {
      regle: 'Rokade lebih awal, dan di sisi yang benar.',
      pourquoi:
        'Raja di pusat menjadi sasaran setiap garis yang terbuka. Rokade mengamankan raja dan mengaktifkan benteng dalam satu langkah.',
      sauf: 'Jika lawan sudah rokade di sisi berlawanan dan adu pion sudah dimulai, raja boleh tetap di pusat agar tidak menjadi sasaran.',
    },
    'ne-sors-pas-la': {
      regle: 'Jangan keluarkan menteri terlalu dini.',
      pourquoi:
        'Nilainya sembilan poin: apa pun yang menyerangnya mendapat tempo. Menteri yang keluar di langkah tiga menghabiskan sepuluh langkah berikutnya untuk lari.',
      sauf: 'Beberapa pembukaan langsung mengeluarkannya dan menerima risikonya, misalnya Skandinavia, tempat ia menetap di a5 dengan sebuah rencana.',
    },
    'ne-pousse-pas-les': {
      regle: 'Jangan dorong pion tepi sebelum perkembangan selesai.',
      pourquoi:
        'Pion yang maju tidak kembali, dan meninggalkan petak yang tak akan dijaga siapa pun lagi.',
      sauf: 'Keuntungan waktu atau ruang yang jelas sepadan dengan satu langkah: h3 untuk mencegah pin, a4 untuk menahan perluasan lawan.',
    },
    'connecte-tes-tours': {
      regle: 'Hubungkan kedua bentengmu.',
      pourquoi:
        'Ketika tak ada lagi yang di antara mereka, perkembangan selesai: tandanya kamu boleh mulai bermain untuk menang.',
      sauf: 'Hampir tidak ada. Inilah prinsip paling bisa diandalkan di daftar ini.',
    },
    'ne-cherche-pas-le': {
      regle: 'Jangan mengejar mat empat langkah.',
      pourquoi:
        'Mat anak sekolah dan kerabatnya kalah melawan siapa pun yang mengenalnya, dan kamu tertinggal tiga tempo perkembangan.',
      sauf: 'Tetap harus dikenal agar bisa ditangkis: untuk itulah bab “Mat di pembukaan”.',
    },
    'ameliore-ta-pire-piece': {
      regle: 'Perbaiki buah terburukmu.',
      pourquoi:
        'Saat tak ada rencana terlihat, pertanyaan “buahku yang mana yang paling sedikit bekerja?” selalu memunculkan satu.',
      sauf: 'Jika ada taktik, itu yang utama: rencana tak bisa mengganti buah yang bisa dimenangkan tetapi dibiarkan.',
    },
    'les-tours-vont-sur': {
      regle: 'Tempat benteng adalah lajur terbuka.',
      pourquoi:
        'Benteng bernilai lima poin hanya jika ia melihat jauh. Di lajur tertutup, ia cuma menatap pionnya sendiri.',
      sauf: 'Lajur setengah terbuka dengan pion lemah lawan lebih baik daripada lajur terbuka yang tak menuju ke mana-mana.',
    },
    'attaque-du-cote-ou': {
      regle: 'Serang di sisi tempat ruangmu lebih luas.',
      pourquoi:
        'Ruang diukur dari pion yang maju. Menyerang di tempat sempit berarti dua buah melawan empat.',
      sauf: 'Raja lawan yang terbuka membenarkan serangan di mana saja, bahkan satu lawan tiga.',
    },
    'avant-d-attaquer-sur': {
      regle: 'Sebelum menyerang di sayap, amankan pusat.',
      pourquoi:
        'Serangan sayap dibantah dengan satu langkah di pusat: garis terbuka di tempat rajamu, dan serangan tak sempat tiba.',
      sauf: 'Dengan rokade berlawanan, perlombaan dimulai dan hitungan tempo menggantikan prinsip ini.',
    },
    'n-echange-pas-sans': {
      regle: 'Jangan menukar tanpa tahu apa yang tersisa.',
      pourquoi:
        'Setiap pertukaran menyederhanakan, dan penyederhanaan menguntungkan pihak yang unggul materi. Kalau itu lawan, kamu yang rugi.',
      sauf: 'Menukar untuk menyingkirkan buah yang menyerang rajamu hampir selalu baik, bahkan saat posisimu lebih buruk.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'Dua kelemahan lebih baik daripada satu.',
      pourquoi:
        'Posisi jarang runtuh karena satu titik lemah: ciptakan yang kedua di ujung lain, dan pertahanan tak bisa menjaga keduanya.',
      sauf: 'Jika kelemahan pertama cukup untuk memenangkan materi sekarang, jangan cari yang kedua.',
    },
    'regarde-le-coup-le': {
      regle: 'Lihat langkah lawan yang paling jahat sebelum melangkah.',
      pourquoi:
        'Inilah versi singkat daftar periksa. Memeriksa satu langkah saja, yang paling agresif, mencegah hampir semua blunder.',
      sauf: 'Tidak ada. Prinsip ini tak mengenal pengecualian.',
    },
    'quand-tu-as-gagne': {
      regle: 'Setelah unggul materi, sederhanakan.',
      pourquoi:
        'Satu buah lebih di papan kosong menentukan partai; buah yang sama di posisi rumit hilang dalam satu langkah.',
      sauf: 'Jangan sederhanakan ke permainan akhir yang pada dasarnya remis: gajah salah warna, pion a atau h yang terisolasi.',
    },
    'active-ton-roi': {
      regle: 'Aktifkan rajamu.',
      pourquoi:
        'Tanpa menteri, raja menjadi buah yang kuat dan bebas. Yang membiarkannya di belakang bermain kurang satu buah.',
      sauf: 'Selama masih ada menteri atau dua benteng di tiap pihak, raja adalah sasaran.',
    },
    'la-tour-se-place': {
      regle: 'Benteng berdiri di belakang pion bebas.',
      pourquoi:
        'Di belakang, ruang benteng bertambah seiring majunya pion, milikmu ataupun milik lawan. Di depan, ia terdesak.',
      sauf: 'Di baris ketujuh, benteng yang memakan pion sering lebih baik daripada aturannya.',
    },
    'cree-un-pion-passe': {
      regle: 'Ciptakan pion bebas di sisi tempat kamu punya mayoritas.',
      pourquoi:
        'Dua pion melawan satu pasti menghasilkan pion bebas. Inilah rencana paling mekanis di permainan akhir.',
      sauf: 'Jika mayoritasmu ada di sisi raja lawan, hasilnya hanya pion bebas yang langsung ia hentikan.',
    },
    'prends-l-opposition': {
      regle: 'Ambil oposisi.',
      pourquoi:
        'Di permainan akhir raja dan pion, yang memaksa lawan menyingkir menang. Oposisi memberi tahu itu sejak awal.',
      sauf: 'Posisi dengan banyak pion diputuskan dulu dengan menghitung tempo; oposisi hanya menyelesaikan kasus sederhana.',
    },
    'compte-avant-de-courir': {
      regle: 'Hitung sebelum berlari.',
      pourquoi:
        'Aturan persegi, atau hitungan sederhana: dalam lima detik kamu tahu apakah raja mengejar pion. Lebih andal daripada firasat apa pun.',
      sauf: 'Pion yang saling menghalangi merusak persegi: saat itu kamu harus benar-benar menghitung.',
    },
    'ne-te-precipite-pas': {
      regle: 'Jangan terburu-buru.',
      pourquoi:
        'Permainan akhir yang unggul dimenangkan dengan memperbaiki posisi langkah demi langkah. Ketergesaan adalah penyebab utama remis di posisi menang.',
      sauf: 'Aturan lima puluh langkah itu ada: jika tak ada yang berubah, suatu saat pion harus didorong.',
    },
    'cherche-le-pat-quand': {
      regle: 'Cari pat saat kamu kalah.',
      pourquoi:
        'Inilah pelampung bagi yang tertinggal, dan paling manjur saat lawan mengira sudah menang.',
      sauf: 'Jangan bermain untuk pat dengan mengorbankan posisi yang masih bisa dipertahankan: remis yang mungkin tak ditukar dengan remis ajaib.',
    },
    'echange-les-pieces-pas': {
      regle: 'Tukar buah, bukan pion.',
      pourquoi:
        'Dengan pion lebih, setiap pertukaran buah mendekatkanmu ke kemenangan; setiap pertukaran pion menjauhkanmu.',
      sauf: 'Sebaliknya persis saat kamu kurang satu pion: tukar pion dan simpan buah.',
    },
    'un-cavalier-veut-un': {
      regle: 'Kuda ingin pos terdepan.',
      pourquoi:
        'Petak maju yang tak bisa diserang pion mana pun dan dijaga pionmu: kuda yang menetap di sana tak akan pergi.',
      sauf: 'Pos terdepan yang tak melihat apa pun yang penting hanyalah petak yang indah.',
    },
    'un-fou-veut-des': {
      regle: 'Gajah ingin diagonal terbuka.',
      pourquoi:
        'Menaruhnya mudah, membukakan jalannya sulit: yang digerakkan pionnya, bukan gajahnya.',
      sauf: 'Gajah boleh tetap di belakang pionnya untuk menopang, sampai posisi terbuka.',
    },
    'la-paire-de-fous': {
      regle: 'Pasangan gajah menyukai posisi terbuka.',
      pourquoi:
        'Bersama-sama mereka menguasai kedua warna petak: nilainya sekitar setengah pion, dan makin terbuka posisinya, makin besar.',
      sauf: 'Di posisi tertutup, satu kuda bagus lebih bernilai daripada dua gajah yang tak melihat apa-apa.',
    },
    'ne-cree-pas-de': {
      regle: 'Jangan ciptakan kelemahan pion tanpa imbalan.',
      pourquoi:
        'Pion terisolasi, ganda, atau terbelakang adalah sasaran tetap: ia tak bergerak lagi dan harus dijaga.',
      sauf: 'Pion terisolasi memberi ruang dan petak di permainan tengah. Ia cacat di permainan akhir yang dibayar dengan keaktifan.',
    },
    'les-cases-faibles-se': {
      regle: 'Petak lemah untuk direbut, bukan disesali.',
      pourquoi: 'Petak yang tak lagi dijaga pion lawan harus ditempati buah, bukan dipandangi.',
      sauf: 'Menempati petak lemah dengan satu-satunya buah aktifmu bisa membuat buah itu ikut pasif.',
    },
    'empeche-avant-de-faire': {
      regle: 'Cegah dulu, baru maju.',
      pourquoi:
        'Profilaksis: melihat apa yang diinginkan lawan dan membuatnya mustahil. Inilah kemampuan yang membedakan 1900 dari 2200.',
      sauf: 'Terlalu banyak mencegah berarti tidak berbuat apa-apa. Kamu juga butuh rencana sendiri.',
    },
    'le-pion-passe-protege': {
      regle: 'Pion bebas yang dijaga adalah keunggulan jangka panjang.',
      pourquoi:
        'Ia tak bisa dimakan, harus diawasi, dan mengikat satu buah lawan sampai partai usai.',
      sauf: 'Sendirian ia tak memenangkan apa-apa: kamu butuh kelemahan kedua di tempat lain.',
    },
    'une-colonne-se-prend': {
      regle: 'Lajur direbut dengan dua benteng.',
      pourquoi:
        'Benteng pertama menempati, yang kedua menggandakan. Begitulah lajur terbuka berubah menjadi penerobosan ke baris ketujuh.',
      sauf: 'Jika lawan menguasai petak masuk, menggandakan benteng percuma sebelum kamu merebut petak itu.',
    },
    'les-pions-ne-reviennent': {
      regle: 'Pion tidak bisa mundur.',
      pourquoi:
        'Setiap dorongan bersifat final. Karena itu struktur pion menceritakan sisa partai lebih baik daripada letak buah.',
      sauf: 'Tidak ada. Ini aturan permainan, bukan prinsip.',
    },
    'bloque-le-pion-passe': {
      regle: 'Blokade pion bebas lawan, sebaiknya dengan kuda.',
      pourquoi:
        'Pion yang diblokade tak bisa promosi, dan kuda yang memblokadenya tetap aktif sepenuhnya, tidak seperti benteng.',
      sauf: 'Kalau kamu bisa memenangkannya alih-alih memblokade, menangkan.',
    },
    'un-roi-expose-change': {
      regle: 'Raja yang terbuka mengubah semua perhitungan.',
      pourquoi:
        'Melawan raja tanpa perlindungan, materi kalah penting dari jumlah buah yang membidiknya. Hanya di sini orang berkorban dengan naluri.',
      sauf: 'Raja yang terbuka tetapi terjaga baik mampu bertahan: hitung penyerang dan penjaga sebelum memberi apa pun.',
    },
    'les-roques-opposes-veulent': {
      regle: 'Rokade berlawanan butuh pion, bukan buah.',
      pourquoi:
        'Saat tiap pihak menyerang di sayapnya sendiri, pion maju tanpa melemahkan rajamu. Yang lebih cepat menang.',
      sauf: 'Jika serangan mereka lebih cepat, kamu harus bertahan, dan itu dihitung langkah demi langkah.',
    },
    'echange-le-fou-qui': {
      regle: 'Tukar gajah yang menjaga warna petak yang kamu serang.',
      pourquoi:
        'Menyingkirkan penjaga petak gelap di sekitar raja membuat semua buahmu di petak gelap mendadak berguna.',
      sauf: 'Jangan sampai membayar dua tempo jika serangannya adalah perlombaan.',
    },
    'quand-tu-ne-sais': {
      regle: 'Kalau tak tahu harus berbuat apa, lihat pionnya.',
      pourquoi:
        'Struktur memberi tahu di mana menyerang, di sisi mana ruangnya, dan permainan akhir apa yang menanti. Ia menjawab saat yang lain diam.',
      sauf: 'Tidak ada. Ini prinsip cadangan, dan memang ada untuk saat prinsip lain bungkam.',
    },
  },

  fiches: {
    italienne: {
      nom: 'Pembukaan Italia',
      alias: 'pembukaan italia, italia, giuoco piano',
      idee: 'Perkembangan paling langsung yang ada: pion di pusat, kuda, gajah, dan gajah itu menatap f7, petak terlemah selama raja hitam belum rokade.',
      structure:
        'Pion e4 melawan e5, pusat simetris yang tetap tertutup sampai seseorang memainkan d4 atau d5. Semuanya ditentukan saat pusat itu terbuka.',
      planBlancs:
        'Rokade, lalu c3 dan d4 untuk membangun pusat pion yang besar. Kalau tidak bisa, versi lambat: d3, Nbd2, Nf1-g3 dan serangan pion di sisi raja.',
      planNoirs:
        'Hal yang sama dicerminkan, c6 dan d5, atau ...Nf6 menuju Pertahanan Dua Kuda yang lebih tajam.',
      piege:
        'Jangan pernah main Qh5 berharap mat anak sekolah: Hitam menangkis sambil berkembang, dan kamu menghabiskan tiga langkah untuk membawa menteri pulang.',
    },
    espagnole: {
      nom: 'Pembukaan Spanyol',
      alias: 'pembukaan spanyol, spanyol, ruy lopez',
      idee: 'Serang penjaganya, bukan pionnya: gajah di b5 tidak memakan e5, ia melumpuhkan kuda yang menjaganya.',
      structure:
        'Pusat e4 melawan e5, sering ditutup lagi dengan d3 dan c3 dari pihak putih. Partai seperti ini lama berjalan tanpa satu pun pertukaran pion.',
      planBlancs:
        'c3, d3, Nbd2, lalu manuver kuda ke f1 dan g3 atau e3. Kamu menata ulang pelan-pelan, baru menyerang di sisi raja.',
      planNoirs:
        'a6 untuk mengusir gajah, lalu d6, Be7, 0-0, dan dorongan ...b5 yang merebut ruang di sisi menteri.',
      piege:
        'Bahtera Nuh: setelah a6, b5, dan c4, pion-pion hitam mengurung gajah putih di b3 dan memenangkannya begitu saja.',
    },
    'deux-cavaliers': {
      nom: 'Pertahanan Dua Kuda',
      alias: 'pertahanan dua kuda, dua kuda, fegatello, fried liver',
      idee: 'Hitam mengabaikan ancaman terhadap f7 dan berkembang. Ini taruhan pada perhitungan: posisi langsung menjadi tajam.',
      structure:
        'Pusat terbuka begitu d4 atau d5 datang. Dalam sepuluh langkah pertama, pion kalah penting dari waktu.',
      planBlancs:
        'Ng5 untuk langsung memukul f7, atau d4 yang tenang. Yang pertama menuju Fegatello, yang kedua ke partai biasa.',
      planNoirs:
        'Setelah Ng5 jawabannya d5, dan yang terpenting jangan memakan balik di d5 dengan kuda.',
      piege:
        'Fegatello: 4.Ng5 d5 5.exd5 Nxd5 kalah oleh 6.Nxf7 Kxf7 7.Qf3+. Langkah yang benar 5…Na5, yang mengusir gajah dan menjaga semuanya.',
    },
    ecossaise: {
      nom: 'Pembukaan Skotlandia',
      alias: 'pembukaan skotlandia, skotlandia, scotch',
      idee: 'Buka pusat di langkah ketiga, sebelum Hitam sempat menata diri. Tak ada yang perlu dihafal: buah keluar ke petak yang jelas.',
      structure:
        'Pusat langsung terbuka. Pion putih dan hitam bertukar di d4, dan tersisa dua kubu dengan buah yang bebas.',
      planBlancs:
        'Makan balik di d4 dengan kuda, lalu berkembang cepat dan kuasai lajur terbuka. Posisinya sederhana dan jebakannya jarang.',
      planNoirs:
        '...Bc5 atau ...Nf6 untuk menyerang kuda di d4 dan mendapat perkembangan bebas yang sama.',
      piege:
        'Setelah 4…Bc5, jangan otomatis main Nxc6: Hitam memakan balik dengan dxc6 dan gajahnya di c5 menjadi sangat kuat di diagonal.',
    },
    'gambit-roi': {
      nom: 'Gambit Raja',
      alias: 'gambit raja',
      idee: 'Beri satu pion untuk merebut seluruh pusat dan membuka lajur f ke arah raja hitam. Pembukaan paling romantis dan paling berisiko.',
      structure:
        'Lajur f terbuka bagi Putih, pion lebih bagi Hitam, dan diagonal e1-h4 yang telanjang berbahaya.',
      planBlancs: 'Nf3, d4, Bc4 lalu serang lewat lajur f sebelum Hitam mengamankan pion lebihnya.',
      planNoirs:
        'Kembalikan pion di saat yang tepat dan bidik raja putih: petak g3 dan diagonal ke e1 adalah titik lemahnya.',
      piege:
        'Setelah 2.f4 exf4, jangan main 3.Nf3 g5 4.h4 tanpa tahu ke mana bentengmu pergi: lajur h terbuka ke dua arah.',
    },
    petroff: {
      nom: 'Pertahanan Petrov',
      alias: 'pertahanan petrov, petrov, pertahanan rusia',
      idee: 'Jawab serangan dengan serangan simetris. Pembukaan paling kokoh melawan 1.e4, dan yang paling sering berakhir remis.',
      structure:
        'Sering terjadi pertukaran pion pusat dan posisi hampir simetris, di mana keunggulan terkecil dimainkan di satu lajur saja.',
      planBlancs:
        'Nxe5 lalu d4, atau Nc3 yang tenang. Keunggulannya tipis dan butuh waktu lama untuk digarap.',
      planNoirs:
        'Setelah 3.Nxe5, main d6 untuk mengusir kuda sebelum makan di e4. Jangan pernah langsung 3…Nxe4.',
      piege:
        '3.Nxe5 Nxe4 kehilangan materi oleh 4.Qe2: kuda hitam diserang dan lajur e berbalik melawannya.',
    },
    philidor: {
      nom: 'Pertahanan Philidor',
      alias: 'pertahanan philidor, philidor',
      idee: 'Jaga e5 dengan pion, bukan dengan buah. Kokoh dan sengaja pasif: nanti kamu butuh rencana aktif.',
      structure:
        'Pion hitam di e5 dan d6 mengurung gajah f8. Putih punya ruang lebih tanpa membayar apa-apa.',
      planBlancs:
        'd4 untuk membuka, Nc3, Bc4, dan manfaatkan ruang selagi Hitam membereskan gajahnya.',
      planNoirs:
        'Nf6, Be7, 0-0, lalu cari ...c6 dan ...d5 untuk membebaskan diri. Tanpa dorongan itu posisi tetap sempit.',
      piege:
        'Mat Légal: setelah 3…d6 4.Bc4 Bg4 5.h3 Bh5, memakan kuda di f3 memberi mat tiga langkah. Jangan pin kuda yang tak bisa kamu tahan.',
    },
    sicilienne: {
      nom: 'Pertahanan Sisilia',
      alias: 'pertahanan sisilia, sisilia',
      idee: 'Tolak simetri sejak langkah pertama. Hitam menukar pion sayap dengan pion pusat dan mendapat lajur c.',
      structure:
        'Setelah pertukaran di d4, Putih punya pion e4 dan lajur d; Hitam punya lajur c terbuka dan mayoritas di pusat.',
      planBlancs:
        'Serang di sisi raja: f4, g4, dan sering rokade panjang untuk meluncurkan pion. Perlombaan adalah tema pembukaan ini.',
      planNoirs:
        'Lajur c ke arah raja putih, dorongan ...b5, dan kuda di c4 atau d4. Hitung tempo sebelum bertahan.',
      piege:
        'Jangan makan pion b2 dengan menteri tanpa menghitung: ia sering terperangkap, dan Putih mendapat serangan dengan harga satu pion.',
    },
    najdorf: {
      nom: 'Sisilia Najdorf',
      alias: 'najdorf',
      idee: 'Langkah a6 sebelum yang lain: ia merebut petak b5 dari buah putih dan menyiapkan ...b5 dan ...e5 tanpa konsesi.',
      structure:
        'Pusat terbuka, pion hitam di d6 dan e6 atau e5, dan lubang permanen di d5 yang dibidik Putih.',
      planBlancs:
        'Be3, f3, Qd2, rokade panjang, lalu g4 dan h4. Atau Bg5 yang klasik, yang langsung menyerang.',
      planNoirs:
        '...e5 atau ...e6, ...b5, dan serangan balik lewat lajur c. Petak d5 dijaga dengan buah, bukan pion.',
      piege:
        'Serangan Inggris datang cepat: kalau g4 dan h4 dibiarkan tanpa berbuat apa-apa, rajamu yang sudah rokade jatuh dalam sepuluh langkah.',
    },
    francaise: {
      nom: 'Pertahanan Prancis',
      alias: 'pertahanan prancis, prancis',
      idee: 'Siapkan ...d5 untuk memukul e4 di langkah berikutnya, dengan menerima kelemahan yang sudah dikenal: gajah c8 lama terkurung.',
      structure:
        'Rantai pion e6-d5 melawan e4-d4, sering terkunci setelah e5. Putih punya ruang di sisi raja, Hitam punya lajur c dan dasar d4 untuk diserang.',
      planBlancs: 'e5 untuk menutup, lalu serang raja: f4, Nf3, dan buah menuju h5 dan g5.',
      planNoirs:
        'Pukul dasar rantai dengan ...c5, dan carikan tempat bagi gajah c8: b7 setelah ...b6, atau a6.',
      piege:
        'Setelah 2.d4 d5 3.Nc3 Nf6 4.e5, jangan biarkan kudamu di f6 tanpa petak: ia berakhir di d7 dan permainan Hitam tercekik.',
    },
    'caro-kann': {
      nom: 'Pertahanan Caro-Kann',
      alias: 'pertahanan caro-kann, caro-kann, caro kann',
      idee: 'Prancis tanpa cacatnya: ...d5 disiapkan dengan pion c6, bukan e6, dan gajah c8 tetap punya diagonal.',
      structure:
        'Sering pion hitam d5 ditukar dengan e4, struktur sehat tanpa kelemahan. Permainan akhirnya bagus untuk Hitam.',
      planBlancs:
        'Varian Maju berarti e5 dan dorongan c4; varian Tukar berarti exd5 dan perebutan ruang. Yang mana pun, main cepat agar Hitam tak sempat kokoh.',
      planNoirs:
        'Keluarkan gajah c8 ke f5 atau g4 sebelum main e6, berkembang rapi, dan bidik permainan akhir.',
      piege:
        'Setelah 2.d4 d5 3.exd5 cxd5 4.Bd3, jangan jawab Bg4: gajah diusir f3 dan tempo yang baru kamu dapat hilang.',
    },
    scandinave: {
      nom: 'Pertahanan Skandinavia',
      alias: 'pertahanan skandinavia, skandinavia',
      idee: 'Tukar pion pusat segera, dengan harga menteri keluar lebih awal yang kamu terima. Pertahanan termudah dipelajari melawan 1.e4.',
      structure:
        'Pion putih di d4, tak ada pion hitam di pusat, dan menteri hitam yang aktif di a5 atau d6.',
      planBlancs:
        'Nc3 untuk mendapat tempo dari menteri, lalu d4, Nf3, Bc4 dan rokade: perkembangan lebih cepat adalah seluruh keunggulannya.',
      planNoirs:
        'Menteri ke a5 atau d6, tempat ia tak lagi diusir, lalu Nf6, c6, Bf5, e6 dan rokade. Rencananya sama setiap partai.',
      piege:
        'Menteri kembali ke d8 setelah 3.Nc3 memberi dua tempo cuma-cuma. Dan jika menteri ke a5, waspadai Bd2 yang disusul Nd5.',
    },
    pirc: {
      nom: 'Pertahanan Pirc',
      alias: 'pertahanan pirc, pirc',
      idee: 'Biarkan Putih merebut seluruh pusat, lalu pukul dengan ...e5 atau ...c5 begitu terlalu besar untuk dijaga.',
      structure:
        'Pusat putih yang besar di e4-d4, gajah hitam di g7 di diagonal panjang, dan raja hitam yang kokoh.',
      planBlancs:
        'f4 dan Serangan Austria, atau Be2 yang tenang dan 0-0. Menjaga pusat adalah satu-satunya kewajiban.',
      planNoirs:
        'Bg7, 0-0, lalu ...c5 atau ...e5 tergantung permainan Putih. Gajah g7 akhirnya harus melihat d4.',
      piege:
        'Kalau lupa memukul pusat, Putih main e5 dan gajah g7-mu menatap kudanya sendiri sampai akhir.',
    },
    alekhine: {
      nom: 'Pertahanan Alekhine',
      alias: 'pertahanan alekhine, alekhine',
      idee: 'Pancing e5 agar pion putih maju ke tempat yang harus ia jaga, lalu ganggu dengan ...d6.',
      structure:
        'Pion putih yang sangat maju, sering e5 dan d4 bahkan c4: ruang banyak, dan sebanyak itu pula titik yang harus dijaga.',
      planBlancs:
        'Empat Pion, e5, d4, c4, f4, kalau kamu suka risiko; kalau tidak, Nf3, Be2 dan permainan ruang yang tenang.',
      planNoirs:
        '...d6 untuk menyerang e5, tukar, dan manfaatkan petak yang ditinggalkan pion putih.',
      piege:
        'Kuda hitam diusir tiga kali berturut-turut di awal: hitung baik-baik petak mundurnya sebelum melibatkannya.',
    },
    'gambit-dame': {
      nom: 'Gambit Menteri',
      alias: 'gambit menteri',
      idee: 'Ini bukan gambit sungguhan: jika Hitam makan di c4, Putih mengambil kembali pionnya kapan saja dengan e3 atau Qa4.',
      structure:
        'Ketegangan di pusat antara c4 dan d5. Semuanya tergantung siapa yang makan duluan, dan dengan apa.',
      planBlancs:
        'Nc3, Nf3, Bg5, e3: kamu berkembang, menjaga ketegangan, dan serangan minoritas di sisi menteri datang kemudian.',
      planNoirs:
        'Jaga d5 dengan e6 atau c6, atau makan di c4 dan kembalikan pusat demi perkembangan.',
      piege:
        'Jebakan Gajah: setelah Bg5 Nbd7, memakan Nxd5 kehilangan satu buah oleh Nxd5 Bxd8 Bb4+. Jangan makan pion “terpin” yang sebenarnya tidak terpin.',
    },
    'gambit-dame-accepte': {
      nom: 'Gambit Menteri Diterima',
      alias: 'gambit menteri diterima',
      idee: 'Kembalikan pusat segera untuk mendapat waktu dan menata buah. Hitam tak akan bisa mempertahankan pionnya, dan memang bukan itu tujuannya.',
      structure:
        'Pion putih di e3-d4 melawan satu pion hitam di suatu tempat di lajur c; Putih punya pusat yang bergerak, Hitam punya lajur c.',
      planBlancs:
        'e3 atau e4, makan balik di c4, dan dorong d4-d5 di saat yang tepat. Pion terisolasi yang muncul adalah senjata, bukan cacat.',
      planNoirs: '...e6, ...c5 dan ...Nc6 untuk menyerang d4. Gajah c8 keluar sebelum terkurung.',
      piege:
        'Jangan coba mempertahankan pion c4 dengan ...b5: Putih main a4 dan struktur sisi menterimu runtuh.',
    },
    slave: {
      nom: 'Pertahanan Slavia',
      alias: 'pertahanan slavia, slavia',
      idee: 'Jaga d5 dengan c6, bukan e6: gajah c8 tetap punya jalan keluar, dan itulah seluruh bedanya dengan Gambit Menteri biasa.',
      structure:
        'Pion yang sangat kokoh di c6 dan d5. Hitam tak punya kelemahan, tetapi juga belum punya permainan sebelum ...dxc4 atau ...e6 dimainkan.',
      planBlancs: 'Nf3, Nc3, e3, lalu Bd3 dan 0-0; setelah itu cari e4 untuk membuka pusat.',
      planNoirs:
        '...dxc4 disusul ...Bf5 atau ...b5, atau rencana lambat ...e6, ...Nbd7 dan ...dxc4 kemudian.',
      piege:
        'Jebakan varian Tukar: setelah 3…c6 4.cxd5 cxd5 posisinya simetris sepenuhnya dan Putih tak mendapat apa-apa. Mainkan pertukaran itu hanya kalau kamu ingin remis.',
    },
    londres: {
      nom: 'Sistem London',
      alias: 'sistem london, london',
      idee: 'Keluarkan gajah sebelum main e3 agar tidak terkurung. Sebuah sistem: enam langkah yang sama apa pun permainan Hitam.',
      structure:
        'Pion putih di d4 dan e3, pion hitam di d5, pusat tertutup. Partai dimainkan di petak e5 dan di sisi raja.',
      planBlancs:
        'e3, Bd3, Nbd2, c3, lalu Ne5 dan serangan pelan ke raja hitam. Tak ada yang dihafal, semuanya dipahami.',
      planNoirs:
        'Perebutkan e5 dengan ...Nbd7 dan ...c5, atau tukar gajah f4 dengan ...Bd6. Begitu gajah itu hilang, sistemnya kehilangan taring.',
      piege:
        'Jangan main Bd3 sebelum gajah c8 keluar: Hitam menjawab Bf5 dan menukar penyerang terbaikmu.',
    },
    'nimzo-indienne': {
      nom: 'Pertahanan Nimzo-India',
      alias: 'pertahanan nimzo-india, nimzo-india, nimzo',
      idee: 'Pin kuda di c3 untuk mencegah e4. Hitam menukar gajah dengan kuda dan menguasai petak terang.',
      structure:
        'Pion c putih sering menjadi ganda setelah ...Bxc3: kelemahan melawan pasangan gajah. Seluruh partai berawal dari pertukaran itu.',
      planBlancs:
        'a3 untuk memaksa pertukaran, atau Qc2 untuk menghindarinya. Lalu e4 dengan segala cara, dan pasangan gajah di posisi terbuka.',
      planNoirs: 'Cegah e4 selama mungkin, kunci pion c yang ganda, dan main ...c5, ...d6, ...Nc6.',
      piege:
        'Jangan beri gajah di b4 cuma-cuma: jika ia pergi tanpa memancing a3 atau menggandakan pion, Hitam kehilangan pasangannya dengan gratis.',
    },
    'est-indienne': {
      nom: 'Pertahanan India Raja',
      alias: 'pertahanan india raja, india raja, hindia raja',
      idee: 'Biarkan Putih merebut seluruh pusat, rokade di belakang gajah g7, lalu ledakkan semuanya dengan ...e5.',
      structure:
        'Pusat putih yang besar, rantai pion, dan pertempuran sayap: Putih di sisi menteri, Hitam di sisi raja.',
      planBlancs:
        'e4, Be2, 0-0, lalu d5 dan dorongan c5 di sisi menteri. Jaga pusat dan jangan terlalu dini cemas akan serangan Hitam.',
      planNoirs:
        '...e5, lalu ...f5, ...g4 dan pion menyerbu raja putih. Pembukaan paling tajam melawan 1.d4.',
      piege:
        'Jika pusat ditutup dengan d5 dan kamu belum main ...f5, seranganmu tanpa amunisi: perlombaan kalah sebelum mulai.',
    },
    grunfeld: {
      nom: 'Pertahanan Grünfeld',
      alias: 'pertahanan grünfeld, grünfeld, grunfeld',
      idee: 'Pukul pusat bahkan sebelum rokade. Hitam melepas pusat untuk menyerangnya dengan buah: pembukaan hipermodern yang sejati.',
      structure:
        'Pusat pion putih yang besar di c3-d4-e4 melawan gajah g7 dan pion ...c5. Semuanya bergantung pada kokohnya pusat itu.',
      planBlancs:
        'Bangun e4-d4-c3 dan maju: kalau pusat bertahan, ia melindas. Be3, Nf3, Be2, 0-0.',
      planNoirs:
        '...Bg7, ...c5, ...Nc6 dan tekanan ke d4. Seluruh partai berputar di sekitar gajah g7.',
      piege:
        'Jangan makan pion d4 dengan menteri terlalu dini: Putih mendapat dua tempo dan rajamu belum rokade.',
    },
    catalane: {
      nom: 'Pembukaan Catalan',
      alias: 'pembukaan catalan, catalan',
      idee: 'Gajah di g2 menatap d5 menembus seluruh papan. Tekanan pelan tanpa risiko, dan sangat sulit dihadapi tanpa rencana.',
      structure:
        'Pion putih di d4, pion hitam di d5 yang sering ditukar di c4, dan diagonal putih panjang yang terbuka.',
      planBlancs:
        'Bg2, 0-0, Qc2 atau Qa4 untuk merebut kembali c4, lalu e4 atau tekanan di lajur c dan terhadap d5.',
      planNoirs:
        'Pertahankan c4 dengan ...b5 dan ...Bb7, atau kembalikan pionnya dan main ...c5 untuk membuka diagonal gajahmu.',
      piege:
        'Mengembalikan pion c4 tanpa mendapat ...c5 membuat Hitam tanpa permainan sama sekali selama dua puluh langkah.',
    },
    hollandaise: {
      nom: 'Pertahanan Belanda',
      alias: 'pertahanan belanda, belanda',
      idee: 'Incar ...e5 sejak langkah pertama dan dapatkan serangan di sisi raja. Harganya sudah dikenal: petak e6 dan diagonal ke raja melemah.',
      structure:
        'Pion hitam di f5 dan e6 atau g6, pusat tertutup, dan lajur f yang berguna bagi kedua pihak.',
      planBlancs:
        'g3 dan Bg2 untuk memanfaatkan petak terang, atau Gambit Staunton e4 untuk langsung membuka.',
      planNoirs:
        '...Nf6, ...e6, ...Be7, 0-0, lalu ...Qe8 dan ...e5. Dorongan e5 adalah seluruh tujuan pembukaan ini.',
      piege:
        'Waspadai Qh5+ dan gajah di g5 pada langkah-langkah awal: lubang di e6 dan diagonal h5-e8 adalah cacat langkah pertama.',
    },
    anglaise: {
      nom: 'Pembukaan Inggris',
      alias: 'pembukaan inggris',
      idee: 'Sisilia terbalik dengan tambahan satu tempo. Kamu menguasai d5 tanpa melibatkan satu pun pion pusat.',
      structure:
        'Sangat beragam: ia bertransposisi ke hampir apa saja. Itulah kekuatannya, dan sebabnya ia dimainkan sebagai sistem, bukan teori.',
      planBlancs: 'Nc3, g3, Bg2, Nf3, 0-0, lalu dorongan d4 atau b4 tergantung susunan Hitam.',
      planNoirs:
        '...e5 untuk simetri, ...Nf6 dan ...e6 untuk beralih ke Gambit Menteri, atau ...c5 untuk bertarung di sisi menteri.',
      piege:
        'Jangan main d4 terlalu dini: beralih ke Gambit Menteri menghapus tujuan pembukaan ini dan membawamu ke teori yang ingin dihindarinya.',
    },
    reti: {
      nom: 'Pembukaan Réti',
      alias: 'pembukaan réti, réti, reti',
      idee: 'Serang pion d5 dari jauh tanpa menaruh satu pion pun di pusat. Pusat direbut dengan buah, bukan pion.',
      structure:
        'Awalnya tak ada pion putih di pusat, gajah di g2, dan tekanan panjang terhadap d5 dan c6.',
      planBlancs:
        'g3, Bg2, 0-0, b3 dan Bb2: dua gajah di diagonal panjang, lalu d4 atau e4 saat posisinya matang.',
      planNoirs:
        'Jaga d5 dengan ...c6 dan ...e6, atau makan di c4 dan main ...Bf5 agar gajah keluar sebelum ditutup.',
      piege:
        'Makan di c4 lalu mencoba mempertahankan pionnya mengorbankan sisi menteri: Putih main a4 dan struktur hitam terurai.',
    },
  },

  lecons: {
    bases: {
      title: 'Dasar-dasar',
      description:
        'Papan, enam jenis buah, tiga aturan khusus. Dalam satu jam kamu bisa memainkan satu partai penuh tanpa pernah bertanya-tanya apakah sebuah langkah diperbolehkan.',
      echiquier: {
        title: 'Papan dan petaknya',
        summary:
          'Enam puluh empat petak, dan masing-masing punya nama. Inilah bahasa permainan ini.',
        e1: {
          say: 'Inilah papan catur. Enam puluh empat petak, delapan lajur dan delapan baris. Satu aturan sebelum yang lain: petak di kanan bawah harus selalu petak terang.',
        },
        e2: {
          say: 'Lajur diberi huruf dari a sampai h, mulai dari kiri. Baris diberi angka dari 1 sampai 8, mulai dari bawah.',
        },
        e3: {
          say: 'Jadi setiap petak punya nama: huruf lajurnya, lalu angka barisnya. Inilah e4, di jantung papan.',
        },
        e4: {
          say: 'Empat petak pusat ini, d4, d5, e4, e5, adalah yang terpenting di papan. Buah di pusat menguasai jauh lebih banyak petak daripada buah di sudut. Ingatlah: inilah aturan pertama strategi.',
        },
        e5: {
          say: 'Inilah posisi awal. Putih di bawah, Hitam di atas. Trik kecil agar tak pernah salah: menteri berdiri di petak yang sewarna dengannya. Menteri putih di petak terang, menteri hitam di petak gelap.',
        },
      },
      tour: {
        title: 'Benteng',
        summary: 'Ia berjalan lurus sejauh yang ia mau. Yang paling sederhana, dan menakutkan.',
        e1: {
          say: 'Benteng bergerak lurus: di sepanjang lajurnya atau di sepanjang barisnya. Sejauh apa pun, selama jalannya kosong.',
        },
        e2: {
          say: 'Giliranmu. Pindahkan benteng ke puncak lajurnya, ke d8.',
          instruction: 'Mainkan benteng ke d8',
          hint: 'Ambil benteng dan geser ke atas sampai d8.',
        },
        e3: {
          say: 'Benteng tak pernah melompati buah lain. Di sini pion hitam di g4 menutup jalannya: ia bisa sampai g4 untuk memakannya, tetapi tidak lebih jauh.',
        },
        e4: {
          say: 'Makan pion itu. Untuk memakan sebuah buah, kamu cukup menaruh buahmu di tempatnya.',
          instruction: 'Makan pion di g4',
          hint: 'Geser benteng dari d4 ke g4, ke atas pion itu.',
        },
        e5: {
          say: 'Nah. Benteng bernilai lima pion: buah yang berat dan berharga. Ia menjadi sangat kuat saat lajur terbuka di permainan akhir.',
        },
      },
      fou: {
        title: 'Gajah',
        summary: 'Ia berlari di diagonal, dan seumur hidup tinggal di petak satu warna.',
        e1: {
          say: 'Gajah bergerak di sepanjang diagonal sejauh yang ia mau. Ia juga tidak melompati apa pun.',
        },
        e2: {
          say: 'Perhatikan baik-baik: gajah ini ada di petak gelap, dan semua petak yang bisa ia capai juga gelap. Gajah tak pernah berganti warna petak. Tak sekali pun sepanjang partai.',
        },
        e3: {
          say: 'Itulah sebabnya kita bicara tentang pasangan gajah: dengan keduanya kamu menutup semua petak di papan. Dengan satu saja, separuhnya lolos selamanya.',
        },
        e4: {
          say: 'Giliranmu. Makan pion hitam di f6.',
          instruction: 'Makan pion di f6',
          hint: 'Ikuti diagonal ke kanan atas: d4, e5, f6.',
        },
        e5: {
          say: 'Gajah bernilai sekitar tiga pion, seperti kuda. Di posisi terbuka dengan sedikit pion di pusat, ia sering lebih kuat daripada kuda.',
        },
      },
      dame: {
        title: 'Menteri',
        summary: 'Benteng dan gajah dalam satu buah. Buah terkuat, dan karena itu paling rentan.',
        e1: {
          say: 'Menteri menggabungkan benteng dan gajah: garis lurus dan diagonal, sejauh yang ia mau. Dari pusat ia menguasai dua puluh tujuh petak.',
        },
        e2: {
          say: 'Nilainya sembilan pion. Besar sekali, dan justru itulah masalahnya: buah lawan mana pun bisa memakannya, dan partai langsung kalah. Menteri harus dijaga.',
        },
        e3: {
          say: 'Benteng hitam di d8 tak dijaga siapa pun, dan ia ada di lajur menterimu. Makanlah.',
          instruction: 'Makan benteng di d8',
          hint: 'Menteri naik lurus di lajur d.',
        },
        e4: {
          say: 'Kesalahan pemula yang sangat umum: mengeluarkan menteri di langkah-langkah awal. Ia dikejar buah lawan yang lebih murah, dan kamu kehilangan waktu menyelamatkannya. Keluarkan belakangan.',
        },
      },
      cavalier: {
        title: 'Kuda',
        summary: 'Satu-satunya yang melompat. Awalnya membingungkan, setelah jinak menakutkan.',
        e1: {
          say: 'Kuda bergerak membentuk huruf L: dua petak ke satu arah, lalu satu petak menyiku. Dari d4 ia bisa mencapai delapan petak.',
        },
        e2: {
          say: 'Trik agar tak pernah salah: kuda selalu berganti warna petak. Dari petak gelap ke petak terang, dan sebaliknya. Selalu.',
        },
        e3: {
          say: 'Dan yang terpenting: ia satu-satunya buah yang melompati buah lain. Di sini kuda terkepung rapat, tetapi ia tetap bisa keluar. Lihat.',
        },
        e4: {
          say: 'Giliranmu. Keluarkan ia dari tembok itu: mainkan kuda ke c6, melompati pion.',
          instruction: 'Mainkan kuda ke c6',
          hint: 'Dua petak ke atas, satu ke kiri. Kuda melewati segalanya.',
        },
        e5: {
          say: 'Kuda bernilai tiga pion. Ia hebat di posisi tertutup yang penuh pion, tempat gajah dan benteng tercekik.',
        },
      },
      pion: {
        title: 'Pion',
        summary: 'Ia maju lurus tetapi memakan secara diagonal. Dan ia tak pernah mundur.',
        e1: {
          say: 'Pion adalah buah paling aneh. Ia maju satu petak lurus ke depan, tak pernah mundur. Pion yang sudah maju tidak kembali.',
        },
        e2: {
          say: 'Satu pengecualian: dari petak awalnya ia boleh maju dua petak sekaligus. Hanya sekali, pada langkah pertamanya.',
        },
        e3: {
          say: 'Majukan pion dua petak, ke d4.',
          instruction: 'Mainkan pion ke d4',
          hint: 'Ambil pion dan taruh dua petak lebih tinggi.',
        },
        e4: {
          say: 'Inilah yang membingungkan semua orang di awal: pion maju lurus, tetapi ia memakan **secara diagonal**. Dua pion hitam ini ada dalam jangkauannya.',
        },
        e5: {
          say: 'Lihat: pion putih di d2 bisa memakan di c3 atau di e3, tetapi ia tak bisa memakan buah yang berdiri tepat di depannya di d3. Buah itu hanya menghalanginya.',
        },
        e6: {
          say: 'Makan salah satu dari dua pion itu.',
          instruction: 'Makan pion di diagonal',
          hint: 'Pion memakan secara diagonal, satu petak saja.',
        },
        e7: {
          say: 'Pion bernilai satu. Itulah satuan ukur seluruh permainan. Namun pion yang mencapai ujung papan berubah menjadi menteri; kita kembali ke sana dua pelajaran lagi.',
        },
      },
      roi: {
        title: 'Raja',
        summary: 'Ia hanya bergerak satu petak, tetapi seluruh permainan berputar mengelilinginya.',
        e1: {
          say: 'Raja hanya bergerak satu petak, tetapi ke segala arah. Ada delapan petak yang mungkin dari pusat.',
        },
        e2: {
          say: 'Raja tak pernah dimakan. Saat diserang, ia dikatakan kena skak, dan itu harus diatasi. Ada tiga cara: gerakkan raja, makan penyerangnya, atau taruh buah di antaranya.',
        },
        e3: {
          say: 'Jika ketiganya tak ada, itulah skakmat: partai selesai. Itulah satu-satunya tujuan permainan ini.',
        },
        e4: {
          say: 'Satu aturan terakhir: dua raja tak boleh bersentuhan. Harus selalu ada sedikitnya satu petak di antaranya, kalau tidak mereka saling memberi skak.',
        },
      },
      roque: {
        title: 'Rokade',
        summary:
          'Dua buah bergerak dalam satu langkah: satu-satunya langkah seperti itu dalam permainan.',
        e1: {
          say: 'Rokade mengamankan raja. Inilah satu-satunya langkah saat dua buah bergerak bersamaan: raja dan benteng.',
        },
        e2: {
          say: 'Rokade pendek: raja melangkah dua petak ke arah benteng, dan benteng melompatinya lalu mendarat tepat di sampingnya. Lihat.',
        },
        e3: {
          say: 'Lakukan rokade pendek. Ambil raja dan bawa ke g1: benteng akan ikut sendiri.',
          instruction: 'Lakukan rokade pendek',
          hint: 'Ambil raja di e1 dan taruh di g1.',
        },
        e4: {
          say: 'Sempurna. Rajamu kini di belakang tiga pion yang belum bergerak, dan bentengmu keluar dari sudut. Dua masalah selesai dalam satu langkah.',
        },
        e5: {
          say: 'Ada empat syarat rokade. Raja belum pernah bergerak. Benteng itu belum pernah bergerak. Petak di antaranya kosong. Dan raja tidak sedang kena skak, tidak melewati petak yang diserang, dan tidak mendarat di petak yang diserang.',
        },
        e6: {
          say: 'Ada juga rokade panjang: raja ke c1, benteng dari a1 ke d1. Raja sedikit kurang terlindung, tetapi benteng lebih cepat aktif.',
        },
      },
      'regles-speciales': {
        title: 'En passant dan promosi',
        summary: 'Dua aturan yang tak pernah ditemukan orang sendiri.',
        e1: {
          say: 'En passant. Pion hitam baru saja maju dua petak sekaligus, melewati pionmu. Menurut aturan, kamu boleh memakannya seolah ia hanya maju satu petak.',
        },
        e2: {
          say: 'Jadi pionmu di e5 memakan di d6, dan pion hitam menghilang dari d5. Cobalah.',
          instruction: 'Makan en passant: mainkan pion ke d6',
          hint: 'Taruh pion e5 di d6, tepat di belakang pion hitam.',
        },
        e3: {
          say: 'Hati-hati: cara makan ini hanya bisa dilakukan **segera**. Kalau kamu melangkah yang lain, kesempatannya hilang selamanya.',
        },
        e4: {
          say: 'Sekarang promosi. Pion yang mencapai baris terakhir berubah menjadi buah lain. Kamu memilih sendiri: menteri, benteng, gajah, atau kuda.',
        },
        e5: {
          say: 'Majukan pion ke d8 dan pilih menteri, pilihan di lebih dari sembilan puluh sembilan persen kasus.',
          instruction: 'Promosikan pion menjadi menteri',
          hint: 'Majukan pion satu petak, lalu pilih menteri dari menu.',
        },
        e6: {
          say: 'Pion bernilai satu menjadi buah bernilai sembilan. Itulah sebabnya setiap pion sangat berarti di permainan akhir: ia calon menteri.',
        },
      },
      'echec-mat-pat': {
        title: 'Skak, mat, dan pat',
        summary: 'Bagaimana cara menang, dan bagaimana kemenangan lolos tipis.',
        e1: {
          say: 'Benteng di lajur raja lawan: itulah skak. Raja hitam diserang dan harus bereaksi.',
        },
        e2: {
          say: 'Dengan dua benteng kamu bisa memaksa mat. Inilah teknik tangga: benteng di h7 sudah memotong baris ketujuh, tinggal memberi skak di baris terakhir.',
        },
        e3: {
          say: 'Mainkan benteng ke a8: ia memberi skak di baris terakhir, dan benteng satunya mencegah raja turun.',
          instruction: 'Mainkan benteng ke a8',
          hint: 'Benteng di a1 naik ke puncak lajurnya.',
        },
        e4: {
          say: 'Skakmat. Raja hitam diserang, tak bisa lari ke baris ketujuh karena dikuasai benteng satunya, dan tak ada yang bisa dimakan atau dijadikan penghalang. Partai selesai.',
        },
        e5: {
          say: 'Kini jebakan yang membuat kesal setiap pemula: pat. Di sini giliran Hitam. Rajanya **tidak** diskak. Namun semua petak di sekitarnya dikuasai, dan ia tak punya buah lain.',
        },
        e6: {
          say: 'Tak ada langkah sah dan tak ada skak: itulah pat, dan partai remis. Putih unggul satu menteri penuh dan tak mendapat apa-apa. Ingat baik-baik: saat lawan hampir tak punya apa-apa, selalu sisakan satu petak untuknya.',
        },
      },
      valeurs: {
        title: 'Nilai setiap buah',
        summary: 'Ukuran sederhana yang memberi tahu, di setiap pertukaran, apakah kamu untung.',
        e1: {
          say: 'Ukuran yang berlaku umum. Pion bernilai satu. Kuda dan gajah bernilai tiga. Benteng bernilai lima. Menteri bernilai sembilan. Raja tak punya nilai: ia di atas semuanya dan tak pernah ditukar.',
        },
        e2: {
          say: 'Untuk apa? Untuk memutuskan dalam sedetik apakah sebuah pertukaran bagus. Memberi kuda demi benteng berarti tiga lawan lima: luar biasa. Itu disebut menang kualitas.',
        },
        e3: {
          say: 'Namun angka-angka ini hanya titik awal. Kuda yang bagus di pusat lebih bernilai daripada benteng yang terjebak di sudut. Dan kalau kamu bisa memberi mat, materi tak dihitung lagi.',
        },
        e4: {
          say: 'Contoh: Putih baru saja memberikan gajah, tiga poin, demi satu pion. Sekilas tampak konyol. Namun raja hitam terseret keluar dari perlindungannya, dan serangan yang menyusul bernilai jauh lebih dari tiga poin.',
        },
        e5: {
          say: 'Itulah seluruh keindahan permainan ini: materi adalah kompas, bukan hukum. Kamu akan belajar kapan mengikutinya dan kapan mengabaikannya.',
        },
      },
    },
    mats: {
      title: 'Cara memberi mat',
      description:
        'Memenangkan menteri tak ada gunanya kalau kamu tak bisa menyelesaikan. Lima teknik yang mengakhiri partai, dari baris belakang sampai dua gajah.',
      'mat-couloir': {
        title: 'Skakmat baris belakang',
        summary: 'Mat yang paling sering terjadi. Dan yang paling mudah menjerat.',
        e1: {
          say: 'Lihat raja hitam. Ia sudah rokade, ia tersembunyi rapi… hanya saja pion-pionnya sendiri menutup semua jalan keluar. Ia terkurung di baris terakhirnya.',
        },
        e2: {
          say: 'Benteng yang tiba di baris itu langsung berarti mat. Ayo.',
          instruction: 'Temukan mat dalam satu langkah',
          hint: 'Benteng naik ke puncak lajurnya.',
        },
        e3: {
          say: 'Skakmat. Raja tak bisa naik karena sudah di puncak, dan tak bisa turun karena pion-pionnya menempati petak itu. Ini disebut mat baris belakang.',
        },
        e4: {
          say: 'Obatnya cukup satu langkah: dorong pion untuk membuat lubang napas. Di sini Hitam sudah memainkan h6, dan rajanya bisa menyelinap ke h7.',
        },
        e5: {
          say: 'Jadikan kebiasaan, begitu bentengmu meninggalkan baris belakang: beri rajamu udara. Itu akan menyelamatkan partai yang sudah kamu menangkan.',
        },
      },
      'mat-escalier': {
        title: 'Mat tangga',
        summary: 'Dua benteng, tanpa hitungan: tekniknya berulang sampai mat.',
        e1: {
          say: 'Dua benteng cukup untuk memberi mat pada raja yang sendirian, bahkan tanpa bantuan rajamu. Prinsipnya: satu benteng mendesak raja mundur, yang lain mencegahnya kembali.',
        },
        e2: {
          say: 'Mulailah dengan memberi skak memakai benteng a2, di baris ketujuh. Raja hitam harus naik.',
          instruction: 'Mainkan benteng ke a7',
          hint: 'Benteng di a2 naik ke a7.',
        },
        e3: {
          say: 'Raja hitam tak punya pilihan selain naik ke baris kedelapan. Kini benteng di a7 melarangnya turun lagi.',
        },
        e4: {
          say: 'Sekarang benteng satunya datang memberi skak di baris kedelapan. Itu mat.',
          instruction: 'Mainkan benteng ke b8',
          hint: 'Benteng di b1 naik sampai puncak.',
        },
        e5: {
          say: 'Itulah tangga: kedua benteng naik setingkat demi setingkat bergantian, raja mundur, dan akhirnya terpojok. Tanpa hitungan, hanya metode. Saat raja mendekati salah satu benteng, kirim benteng itu ke ujung lain barisnya.',
        },
      },
      'mat-tour-roi': {
        title: 'Mat dengan raja dan benteng',
        summary:
          'Permainan akhir yang paling sering muncul. Benteng tak pernah memberi mat sendirian: semuanya bergantung pada raja.',
        e1: {
          say: 'Raja dan benteng melawan raja sendirian. Benteng tak pernah memberi mat sendirian: coba sesukamu, selalu kurang satu petak. Rajamulah yang bekerja, benteng hanya memberi pukulan terakhir.',
        },
        e2: {
          say: 'Metodenya punya tiga tahap. Benteng memotong satu baris agar raja hitam tak bisa turun. Rajamu berjalan mendekat. Dan saat kedua raja berhadapan, benteng memberi mat.',
        },
        e3: {
          say: 'Inilah posisi yang harus dikenali, dan hanya ini yang perlu diingat. Kedua raja berhadapan, berjarak satu petak. Rajamu sendirian melarang tiga petak di depannya: d7, e7, dan f7. Raja hitam hanya punya d8 dan f8, di barisnya sendiri.',
        },
        e4: {
          say: 'Dan benteng mengambil satu baris penuh dalam satu langkah. Ayo.',
          instruction: 'Temukan mat dalam satu langkah',
          hint: 'Benteng naik ke puncak lajurnya, sejauh mungkin dari raja hitam.',
        },
        e5: {
          say: 'Skakmat. Benteng memegang d8, e8, dan f8; rajamu memegang d7, e7, dan f7. Enam petak untuk berdua, dan tak perlu satu pun lagi.',
        },
        e6: {
          say: 'Kesalahan pertama, dan jauh paling umum: memberi skak terlalu cepat. Di sini kedua raja tidak berhadapan, mereka bergeser. Benteng di h8 memang memberi skak, tetapi raja hitam lari ke c7 dan semuanya harus diulang.',
        },
        e7: {
          say: 'Jadi jangan beri skak itu. Tempatkan rajamu dulu, baru beri mat. Di permainan akhir ini, skak yang tidak mat tak menghasilkan apa-apa: ia hanya mengembalikan kebebasan raja lawan.',
        },
        e8: {
          say: 'Kesalahan kedua menghilangkan seluruh partai: menaruh benteng menempel pada raja. Lihat. Raja hitam tidak kena skak, dan ia tak punya langkah. Itulah pat. Remis, padahal unggul satu benteng.',
        },
        e9: {
          say: 'Maka aturannya: benteng memberi mat dari ujung lain papan, tak pernah dari samping raja. Dari jauh ia tak tersentuh dan memegang seluruh baris. Dari dekat ia dimakan atau membuat remis.',
        },
      },
      'mat-dame-roi': {
        title: 'Mat dengan menteri',
        summary: 'Permainan akhir yang paling sering muncul setelah promosi. Wajib dikuasai penuh.',
        e1: {
          say: 'Raja dan menteri melawan raja sendirian. Metodenya: persempit kandang di sekitar raja lawan dengan menteri, lalu dekatkan rajamu untuk memberi pukulan terakhir.',
        },
        e2: {
          say: 'Ada trik menemukan petaknya, dan namanya agak menyesatkan: **lompatan kuda**. Tidak ada kuda di sini: yang dimaksud adalah **bentuk langkahnya**, huruf L. Delapan petak yang ditandai berjarak satu lompatan kuda dari raja hitam. Menteri di salah satunya mengambil hampir semua petak tanpa mengurungnya sepenuhnya: itulah yang menghindarkan pat.',
        },
        e3: {
          say: 'Dari delapan petak itu, menterimu di d1 hanya mencapai empat: d3, f3, g4, dan d7. Pilih **d3**, dua petak lurus di depannya.',
          instruction: 'Mainkan menteri ke d3',
          hint: 'Menteri naik dua petak di lajurnya: dari d1 ke d3.',
        },
        e4: {
          say: 'Lihat hasilnya: raja hitam tadi punya delapan petak, kini tinggal tiga: e6, f6, dan f4. Dan ia tidak kena skak, jadi bukan pat. Ulangi setiap kali ia bergerak, dan kandangnya menutup sendiri.',
        },
        e5: {
          say: 'Awas jebakan: di sini menteri di f2 menempel pada raja hitam, tetapi giliran Hitam dan ia tak punya langkah sama sekali. Pat. Remis. Unggul satu menteri penuh tanpa poin.',
        },
        e6: {
          say: 'Aturan emas: jangan pernah menaruh menterimu di samping raja lawan kecuali rajamu melindunginya. Dekatkan raja dulu, mat kemudian.',
        },
      },
      'mat-deux-fous': {
        title: 'Mat dengan dua gajah',
        summary:
          'Dua gajah berdampingan membentuk tembok yang tak bisa dilewati raja mana pun. Tinggal melihatnya.',
        e1: {
          say: 'Dua gajah memberi mat pada raja sendirian, dan mereka satu-satunya pasangan perwira ringan yang selalu berhasil. Prinsipnya: masing-masing hanya melihat petak satu warna, tetapi bersama mereka melihat segalanya.',
        },
        e2: {
          say: 'Mat hanya terjadi di sudut atau tepat di tepi. Di sini raja hitam sudah di h8, dan rajamu di g6 melarangnya ke g7 dan h7. Tersisa satu petak: g8.',
        },
        e3: {
          say: 'Dan petak itu sudah diawasi gajahmu di c4, dari ujung jauh diagonalnya. Jadi raja hitam terkurung tanpa kena skak. Yang kurang hanya skaknya.',
        },
        e4: {
          say: 'Gajah keduamu, yang di petak gelap, cukup berdiri di diagonal panjang untuk menyentuh h8.',
          instruction: 'Mainkan gajah ke c3',
          hint: 'Gajah di d2 pindah satu petak di diagonal, ke c3.',
        },
        e5: {
          say: 'Skakmat. Itulah temboknya: satu gajah memberi skak di sebuah diagonal, yang lain menutup petak pelarian di diagonal sebelahnya, dan rajamu memegang dua petak yang tersisa. Ketiga buah itu semuanya mutlak perlu.',
        },
        e6: {
          say: 'Tekniknya dalam satu kalimat: taruh kedua gajah berdampingan, mereka membentuk penghalang yang tak bisa dilewati raja, lalu majukan penghalang itu ke tepi dengan rajamu di belakangnya. Jangan pernah memisahkan gajah: itulah seluruh rahasianya.',
        },
      },
      'mat-etouffe': {
        title: 'Mat tercekik',
        summary:
          'Kuda memberi mat pada raja yang dikurung buahnya sendiri. Yang terindah dalam permainan ini.',
        e1: {
          say: 'Lihat raja hitam. Ia sudah rokade, ia aman, dan ia terkurung: oleh bentengnya sendiri di g8 dan pionnya sendiri di g7 dan h7. Tak ada satu pun petak bebas.',
        },
        e2: {
          say: 'Terhadap raja seperti itu, hanya kuda yang berarti. Benteng atau menteri bisa dimakan, atau dihalangi buah yang menyela. Kuda tidak: ia melompat, dan skaknya tak pernah bisa dihalangi.',
        },
        e3: {
          say: 'Kuda melompat ke f7. Dari sana ia menyentuh h8, dan tak ada yang bisa memakannya atau menyela.',
          instruction: 'Mainkan kuda ke f7',
          hint: 'Kuda di g5 membentuk huruf L ke f7.',
        },
        e4: {
          say: 'Skakmat dengan seekor kuda saja. Itulah yang disebut mat tercekik: raja mati tercekik oleh pembelanya sendiri.',
        },
        e5: {
          say: 'Kini versi yang terkenal, dan ada satu hal yang kurang. Pion tetap mengurung raja, tetapi bentengnya di f8: petak g8 kosong. Kuda di f7 hanya akan menjadi skak biasa.',
        },
        e6: {
          say: 'Jadi g8 harus ditutup, dan satu-satunya buah yang bisa ke sana adalah menterimu. Kita akan mengorbankannya di sana.',
        },
        e7: {
          say: 'Menteri ke g8 dan membiarkan dirinya dimakan. Ia tidak hilang percuma: kudamu di h6 mengawasi g8, jadi raja tak bisa memakannya. Hanya benteng yang bisa.',
          instruction: 'Mainkan menteri ke g8',
          hint: 'Menteri di b3 berlari di diagonal sampai g8.',
        },
        e8: {
          say: 'Benteng harus memakan: itu satu-satunya langkah sahnya. Dan dengan memakan, ia mendarat tepat di petak yang bisa dipakai rajanya untuk lolos.',
        },
        e9: {
          say: 'Kandangnya tertutup, dan Hitam sendiri yang menutupnya. Selesaikan.',
          instruction: 'Temukan matnya',
          hint: 'Kuda di h6 melompat ke f7.',
        },
        e10: {
          say: 'Menteri demi mat. Ini disebut warisan Philidor, dan inilah kombinasi tertua yang tercatat. Refleks yang perlu disimpan: begitu raja lawan sudah rokade dan tak punya lubang napas, carilah kuda.',
        },
      },
    },
    'mats-ouverture': {
      title: 'Mat di pembukaan',
      description:
        'Mat yang terjadi dalam sepuluh langkah pertama. Masing-masing dengan variannya: jalur yang berujung mat, jawaban yang membantahnya, dan harga yang kamu bayar kalau mencobanya sia-sia.',
      'mat-imbecile': {
        title: 'Mat orang bodoh',
        summary:
          'Dua langkah. Mat tercepat yang ada, dan yang harus kamu tahu cara menghindarinya.',
        opening: 'Pembukaan Barnes',
        risk: 'Tidak ada',
        theme: 'Diagonal e1-h4',
        caution:
          'Tak ada yang akan menghadiahkannya kepadamu: perlu dua langkah konyol berturut-turut. Pelajaran ini agar kamu tak pernah terkena, bukan untuk mencobanya.',
        e1: {
          say: 'Mat tercepat dalam permainan ini butuh dua langkah. Kamu mungkin tak akan pernah memberikannya, karena lawan harus ikut membantu, tetapi ia mengajarkan diagonal paling berbahaya di papan.',
        },
        e2: {
          say: 'Putih mendorong pion f. Lihat apa yang baru dibukanya: diagonal yang mulai dari h4 dan lurus menuju rajanya, lewat g3 dan f2.',
        },
        e3: {
          say: 'Kamu memegang Hitam. Jawab e5, langkah yang sangat biasa: ia menduduki pusat dan membuka diagonal yang sama untuk menterimu.',
          instruction: 'Mainkan pion ke e5',
          hint: 'Pion e7 maju dua petak.',
        },
        e4: {
          say: 'Lalu Putih mendorong pion g. Itulah langkah fatal kedua: g3 kini tak dijaga siapa pun, f2 kosong, dan diagonal terbuka lebar dari h4 sampai raja putih.',
        },
        e5: {
          say: 'Giliranmu. Menterimu tinggal turun di diagonal.',
          instruction: 'Temukan matnya',
          hint: 'Menteri di d8 turun di diagonal: e7, f6, g5, h4.',
        },
        e6: {
          say: 'Skakmat dalam dua langkah. Raja putih diserang dan tak berdaya: f2 satu-satunya petak bebas di sekitarnya, dan menterimu menguasainya. Tak ada yang bisa menyela di g3 atau f2, dan tak ada yang menjangkau menterimu.',
        },
        e7: {
          say: 'Variannya tak mengubah apa-apa. f3 lalu g4, f4 lalu g4, atau g4 lalu f3: matnya sama. Yang penting bukan urutan langkahnya melainkan hasilnya: pion f dan g sama-sama pergi, dan tak ada lagi yang menjaga diagonal raja.',
        },
        e8: {
          say: 'Sekarang putar papannya, karena di sinilah pelajaran ini berguna. Kamu memegang Putih, dan Hitam baru saja memainkan f6 lalu g5. Ia membuat kesalahan yang persis sama, terlambat satu langkah.',
        },
        e9: {
          say: 'Hukum dia.',
          instruction: 'Temukan matnya',
          hint: 'Menteri di d1 berlari di diagonal sampai h5.',
        },
        e10: {
          say: 'Itulah pelajaran sebenarnya, cukup satu kalimat: jangan pernah mendorong pion f dan g bersama-sama sebelum rokade. Merekalah yang menjaga rajamu, dan mereka menjaganya berdua atau tidak sama sekali.',
        },
      },
      'mat-berger': {
        title: 'Mat anak sekolah',
        summary:
          'Empat langkah dan partai selesai. Mengenalnya terutama agar kamu tak pernah terjebak.',
        opening: 'Serangan Parham',
        risk: 'Menterimu keluar terlalu dini',
        theme: 'Mat di f7',
        caution:
          'Mengeluarkan menteri di langkah kedua melanggar prinsip. Melawan orang yang tahu pertahanannya, kamu kehilangan tempo saat menterimu dikejar dan bermain di posisi yang lebih buruk.',
        e1: {
          say: 'Di awal partai, ada satu petak yang lebih lemah dari semuanya: f7. Lihat siapa yang menjaganya. Tak ada, selain raja sendiri.',
        },
        e2: {
          say: 'Gajah keluar ke c4. Dari sana ia menatap f7 lewat diagonal, menyeberangi papan.',
          instruction: 'Mainkan gajah ke c4',
          hint: 'Gajah di f1 keluar lewat diagonal: e2, d3, c4.',
        },
        e3: {
          say: 'Hitam sudah mengembangkan kuda, tetapi kuda itu tak menjaga f7. Sekarang bawa menterimu ke h5: ia juga membidik f7. Dua penyerang melawan satu pembela.',
          instruction: 'Mainkan menteri ke h5',
          hint: 'Menteri di d1 berlari di diagonal sampai h5.',
        },
        e4: {
          say: 'Hitam mengeluarkan kuda keduanya. Langkahnya tampak wajar: mengembangkan buah dan menyerang menterimu. Dan ia kalah di langkah berikutnya.',
        },
        e5: {
          say: 'Giliranmu. Menteri memakan di f7, dan gajah melindunginya.',
          instruction: 'Temukan matnya',
          hint: 'Menteri di h5 memakan pion f7.',
        },
        e6: {
          say: 'Skakmat. Raja tak bisa memakan menteri karena gajah di c4 melindunginya. Ia juga tak bisa lari: menteri melarang e7 dan d7, dan buahnya sendiri menempati d8 dan f8.',
        },
        e7: {
          say: 'Varian pertama, dan inilah pertahanan utamanya. Alih-alih kuda, Hitam mendorong pion g6. Dalam satu langkah ia mengusir menteri dan menutup diagonalnya. Tak ada mat lagi.',
        },
        e8: {
          say: 'Pertahanan kedua, sama baiknya: menteri hitam ke e7. Ia menjaga f7 untuk kedua kalinya, dan dua penyerang melawan dua pembela tak menghasilkan apa-apa.',
        },
        e9: {
          say: 'Varian ketiga menghukum. Kalau Hitam langsung mengeluarkan kuda ke f6, jangan sekali-kali memainkan menteri ke h5: kuda itu menguasai h5 dan akan memakannya begitu saja.',
        },
        e10: {
          say: 'Dan inilah yang menantimu setelah pertahanannya datang. Menterimu harus mundur ke f3, kehilangan dua langkah, Hitam sudah mengembangkan dua kuda dan mendorong g6. Kamu tertinggal tiga tempo dengan menteri yang menghalangi kudamu sendiri.',
        },
        e11: {
          say: 'Jadi ingat kedua sisinya. Kalau menteri membidik petak f7-mu, jawab g6 atau jaga dengan menterimu di e7. Dan jangan mengandalkan mat ini: begitu lawan mengenalnya, kamu hanya mengeluarkan menteri terlalu dini, dan sepanjang partai kamu membawanya lari.',
        },
      },
      'mat-shilling': {
        title: 'Jebakan shilling',
        summary:
          'Hitam menawarkan pion. Siapa yang mengambilnya kena mat dalam tujuh langkah, oleh buahnya sendiri.',
        opening: 'Pembukaan Italia',
        risk: 'Satu pion',
        theme: 'Mat tercekik',
        caution:
          'Langkah Nd4 secara objektif meragukan. Kalau Putih memainkan Nxd4 dan bukan memakan di e5, kamu kurang satu pion tanpa hasil.',
        e1: {
          say: 'Pembukaan Italia, yang paling sering dimainkan. Kamu memegang Hitam. Jebakan ini dulu berharga satu shilling di kafe catur London: orang mempertaruhkan koin itu pada partainya, dan memenangkannya.',
        },
        e2: {
          say: 'Mainkan kudamu ke d4. Ia tampak tersesat entah di mana, dan itulah umpannya: ia menyerang kuda di f3 dan meninggalkan pion e5-mu tanpa penjaga.',
          instruction: 'Mainkan kuda ke d4',
          hint: 'Kuda di c6 membentuk huruf L ke d4.',
        },
        e3: {
          say: 'Dan Putih memakan pion. Itu langkah yang wajar: pionnya gratis, dan kudanya toh sedang diserang. Itu juga langkah yang kalah.',
        },
        e4: {
          say: 'Menterimu keluar ke g5. Ia menyerang kuda di e5 dan pion di g2 sekaligus, dan Putih tak bisa menjaga keduanya.',
          instruction: 'Mainkan menteri ke g5',
          hint: 'Menteri di d8 turun di diagonal: e7, f6, g5.',
        },
        e5: {
          say: 'Putih mencari kerumitan: kudanya memakan di f7 dan menyerang menteri dan bentengmu dalam satu langkah. Jangan selamatkan satu pun.',
        },
        e6: {
          say: 'Makan pion g2 dengan menterimu. Kini ia mengancam benteng di h1, dan ia sudah masuk ke kubu putih.',
          instruction: 'Makan pion di g2',
          hint: 'Menteri di g5 turun di lajurnya sampai g2.',
        },
        e7: {
          say: 'Putih menaruh bentengnya di f1, tempat rajanya melindunginya. Perhatikan petak yang baru ditutupnya: f1. Rajanya membutuhkannya.',
        },
        e8: {
          say: 'Ambil kembali pion e4 dengan skak. Menterimu mendarat di lajur raja putih.',
          instruction: 'Makan pion di e4',
          hint: 'Menteri di g2 memakan lewat diagonal: f3, e4.',
        },
        e9: {
          say: 'Putih menghalangi dengan gajah di e2. Dan gajah itu kena pin: ia berdiri di antara menterimu dan rajanya, dan tak bisa bergerak lagi sampai partai usai.',
        },
        e10: {
          say: 'Kudamu di d4, yang dikira semua orang sebagai blunder, melompat ke f3.',
          instruction: 'Mainkan kuda ke f3',
          hint: 'Kuda di d4 membentuk huruf L ke f3.',
        },
        e11: {
          say: 'Skakmat. Hitung petak di sekitar raja putih: d1 menterinya, d2 pionnya, e2 gajahnya, f1 bentengnya, f2 pionnya. Semua ditempati pasukannya sendiri. Dan tak ada yang bisa memakan kudamu: gajah di e2 kena pin, benteng di f1 terhalang pionnya sendiri.',
        },
        e12: {
          say: 'Ini gambar yang sama dengan mat tercekik, dilihat dari sisi lain: raja yang tewas oleh pembelanya sendiri, dengan seekor kuda. Mulai sekarang kamu akan mengenalinya dari dua arah.',
        },
        e13: {
          say: 'Dan varian yang menolak jebakan, yang perlu diketahui dari sisi lain: memakan kuda, bukan pion. Putih menukar di d4, tak ada menteri di g5, tak ada mat, dan Putihlah yang lebih baik.',
        },
        e14: {
          say: 'Dua aturan untuk dibawa pulang. Saat seseorang menawarimu pion di pembukaan, tanyakan mengapa sebelum memakannya. Dan kalau sudah masuk jebakan, segera kembalikan materi, gajah ke f7 dengan skak, daripada mengejar menteri lawan.',
        },
      },
      'mat-legal': {
        title: 'Mat Légal',
        summary: 'Buah yang kena pin bisa bergerak. Siapa yang lupa, kalah dalam tujuh langkah.',
        opening: 'Pertahanan Philidor',
        risk: 'Menterimu',
        theme: 'Mat tercekik',
        caution:
          'Kamu benar-benar memberikan menterimu. Kalau Hitam menolak dan memundurkan gajahnya, kamu berkorban sia-sia. Pastikan semua buah untuk mat sudah di tempatnya sebelum memainkan Nxe5.',
        e1: {
          say: 'Gajah hitam di g4 membidik kudamu di f3, dan di belakang kuda itu ada menterimu di d1. Jadi kuda kena pin: kalau ia bergerak, kamu kehilangan menteri.',
        },
        e2: {
          say: 'Hanya saja pin ini tidak mutlak. Yang di belakang bukan raja melainkan menteri, jadi kuda berhak penuh untuk pergi. Satu-satunya pertanyaan: apakah sepadan dengan sembilan poin.',
        },
        e3: {
          say: 'Kuda yang kena pin memakan pion e5. Sekaligus ia menyerang kuda di c6 dan membuka diagonal gajahmu ke f7.',
          instruction: 'Makan pion di e5 dengan kuda',
          hint: 'Kuda di f3 melompat ke pion e5.',
        },
        e4: {
          say: 'Hitam memakan menteri. Unggul sembilan poin, dan partainya kalah dalam dua langkah. Itulah seluruh jebakannya: langkah serakah adalah langkah yang kalah.',
        },
        e5: {
          say: 'Gajah menyerahkan diri di f7. Raja tak bisa memakannya, kudamu di e5 menjaga petak itu.',
          instruction: 'Makan pion di f7 dengan gajah',
          hint: 'Gajah di c4 memakan pion f7.',
        },
        e6: {
          say: 'Raja hitam hanya punya satu langkah sah. Ia naik ke e7, di tengah buahnya sendiri, dan di sana ia terkurung.',
        },
        e7: {
          say: 'Penyerang ketigamu datang. Kuda dari c3 mendarat di d5, dan tak ada yang bisa mengusirnya.',
          instruction: 'Mainkan kuda ke d5',
          hint: 'Kuda di c3 membentuk huruf L ke d5.',
        },
        e8: {
          say: 'Skakmat, dengan satu gajah dan dua kuda, melawan menteri. Raja hitam terjepit pihaknya sendiri: menterinya menempati d8, gajahnya menempati f8, dan ketiga buahmu memegang sisanya.',
        },
        e9: {
          say: 'Dan varian yang menyelamatkan semuanya, satu-satunya: mengambil kembali kuda, bukan memakan menteri. Hitam mengembalikan buah, rajanya selamat, dan partai berlanjut hampir seimbang. Ia cukup menolak hadiahnya.',
        },
        e10: {
          say: 'Dua hal untuk disimpan. Saat buah lawan kena pin di depan sesuatu selain raja, ia tetap bisa bergerak: selalu periksa apa yang ia ancam saat pergi. Dan saat seseorang menawarimu menteri di pembukaan, hitung buah yang menatap rajamu sebelum memakannya.',
        },
      },
    },
    pieges: {
      title: 'Memasang dan menghindari jebakan',
      description:
        'Empat belas jebakan pembukaan, dipelajari dari dua sisi: kamu memasangnya sampai menang, lalu kamu melihatnya datang dan menghindar. Semuanya ada di pembukaan yang benar-benar dimainkan, dan setiap penjelasan menyebut harganya kalau lawan tidak terpancing.',
      'piege-fegatello': {
        title: 'Fegatello',
        summary:
          'Dua buah ke f7, satu kuda dikorbankan, dan raja hitam di tempat terbuka pada langkah ketujuh. Lalu satu-satunya langkah yang membantah semuanya.',
        opening: 'Pembukaan Italia, Pertahanan Dua Kuda',
        risk: 'Satu kuda',
        theme: 'Raja terseret keluar',
        caution:
          'Kamu memberi satu buah demi serangan, bukan demi materi. Kalau Hitam tahu pertahanan Na5, kamu hanya kurang satu buah tanpa hasil apa pun.',
        e1: {
          say: 'Fegatello, bahasa Italia untuk “hati”. Putih mengorbankan kuda di f7 untuk menyeret raja hitam keluar. Kita mulai dengan memasangnya.',
        },
        e2: {
          say: 'Pion raja, seperti biasa.',
          instruction: 'Mainkan e4',
        },
        e3: {
          say: 'Kuda f3, menyerang e5.',
          instruction: 'Mainkan kuda ke f3',
        },
        e4: {
          say: 'Dan gajah ke c4. Perhatikan diagonalnya: ujungnya di f7.',
          instruction: 'Mainkan gajah ke c4',
        },
        e5: {
          say: 'Hitam mengembangkan kudanya dan mengabaikan f7. Bisa dimainkan, tetapi harus tahu lanjutannya.',
        },
        e6: {
          say: 'Kuda g5. Kini dua buah menyerang f7, dan f7 hanya dijaga raja.',
          instruction: 'Mainkan kuda ke g5',
        },
        e7: {
          say: 'Hitam menyerang balik di pusat. Makan pionnya.',
          instruction: 'Makan di d5 dengan pion e',
        },
        e8: {
          say: 'Itulah kesalahannya. Mengambil kembali di d5 dengan kuda membuat f7 kurang terjaga. Seluruh jebakan bertumpu pada satu langkah itu.',
        },
        e9: {
          say: 'Kuda memakan f7. Kamu memberi satu buah, dan kamu tahu alasannya.',
          instruction: 'Makan di f7 dengan kuda',
        },
        e10: {
          say: 'Menteri f3. Skak, dan sekaligus menyerang kuda di d5 yang kena pin.',
          instruction: 'Mainkan menteri ke f3',
        },
        e11: {
          say: 'Raja hitam di tengah papan pada langkah kedelapan, kuda di d5 diserang dua kali, dan Putih masih punya semua buah untuk dikembangkan. Itu lebih dari cukup untuk satu buah.',
        },
        e12: {
          say: 'Sekarang kita bertukar sisi. Kamu memegang Hitam, dan kamu harus menghindari semua itu.',
        },
        e13: {
          say: 'Jawab di pusat.',
          instruction: 'Mainkan e5',
        },
        e14: {
          say: 'Jaga pionmu.',
          instruction: 'Mainkan kuda ke c6',
        },
        e15: {
          say: 'Kembangkan kuda sisi raja.',
          instruction: 'Mainkan kuda ke f6',
        },
        e16: {
          say: 'Kuda tiba di g5. Satu-satunya jawaban adalah memukul di pusat.',
          instruction: 'Mainkan d5',
          hint: 'Pion d7 maju dua petak: sekalian ia menyerang gajah di c4.',
        },
        e17: {
          say: 'Dan inilah langkah yang membantah seluruh jebakan: kuda a5. Ia menyerang gajah di c4, bukan mengambil kembali di d5.',
          instruction: 'Mainkan kuda dari c6 ke a5',
          hint: 'Jangan ambil kembali pionnya: itulah yang ditunggu Putih. Serang gajahnya.',
        },
        e18: {
          say: 'Gajah harus lari, f7 kini hanya diserang satu buah, dan paling buruk Hitam mengembalikan pion d5. Satu langkah, dan Fegatello tak ada lagi.',
        },
      },
      'piege-elephant': {
        title: 'Jebakan Gajah',
        summary:
          'Pion yang tampak akan jatuh, dan menteri yang diberikan demi memenangkan satu buah. Jebakan paling menguntungkan di Gambit Menteri.',
        opening: 'Gambit Menteri Ditolak',
        risk: 'Tidak ada',
        theme: 'Pembela yang kelebihan beban',
        caution:
          'Kamu tidak memancing apa pun: kamu menunggu pemakanan di d5 yang tak ada alasannya bagi Putih. Ini jebakan yang kamu manfaatkan, bukan yang kamu pasang.',
        e1: {
          say: 'Yang ini lebih sering diderita daripada dipasang. Kamu memegang Hitam, dan kamu akan membiarkan Putih memakan pion yang tak bisa ia makan.',
        },
        e2: {
          say: 'Jawab secara simetris.',
          instruction: 'Mainkan d5',
        },
        e3: {
          say: 'Gambit Menteri. Topang pion d5-mu dengan pion e.',
          instruction: 'Mainkan e6',
        },
        e4: {
          say: 'Kembangkan kuda sisi raja.',
          instruction: 'Mainkan kuda ke f6',
        },
        e5: {
          say: 'Gajah mempin kudamu di f6 di depan menterimu. Pin itulah yang akan dipercaya Putih.',
        },
        e6: {
          say: 'Kuda dari b8 ke d7. Ia menambah pembela untuk f6, dan memasang jebakannya.',
          instruction: 'Mainkan kuda dari b8 ke d7',
          hint: 'Kuda dari b8 pergi ke d7, bukan ke tempat lain.',
        },
        e7: {
          say: 'Ambil kembali dengan pion e.',
          instruction: 'Makan di d5 dengan pion e6',
        },
        e8: {
          say: 'Nah. Putih memakan di d5 karena kudamu di f6 kena pin. Hanya saja ia tidak benar-benar terpin: yang ada di belakangnya kalah nilai dari yang akan kamu menangkan.',
        },
        e9: {
          say: 'Makan kuda itu dengan kudamu di f6. Ya, kamu kehilangan menteri.',
          instruction: 'Makan di d5 dengan kuda f6',
          hint: 'Kuda yang kena pin tetap bergerak. Lakukan.',
        },
        e10: {
          say: 'Dan kini langkah inti jebakan ini: gajah b4, skak.',
          instruction: 'Mainkan gajah dari f8 ke b4',
        },
        e11: {
          say: 'Putih harus menghalangi dengan menterinya. Makanlah.',
          instruction: 'Makan menteri di d2',
        },
        e12: {
          say: 'Dan kamu mengambil gajah yang bercokol di petak d8-mu.',
          instruction: 'Makan di d8 dengan raja',
        },
        e13: {
          say: 'Hitunglah: kamu memberi menteri dan gajah, kamu mendapat menteri, kuda, dan gajah. Unggul satu buah, dan partai dimenangkan. Ingat pelajaran umumnya: pin di depan menteri tidak melarang bergerak, ia menuntut perhitungan.',
        },
      },
      'piege-kieninger': {
        title: 'Jebakan Kieninger',
        summary:
          'Mat tercekik di langkah kedelapan, di tengah pembukaan, karena pion yang dimakan di pinggir membuka lajur yang tak dilihat siapa pun.',
        opening: 'Gambit Budapest',
        risk: 'Satu pion',
        theme: 'Mat tercekik',
        caution:
          'Budapest memberi pion di langkah kedua dan tidak selalu mendapatkannya kembali. Melawan pertahanan yang benar, posisimu sedikit lebih buruk.',
        e1: {
          say: 'Gambit Budapest, dan mat pembukaan terindah yang ada. Kamu memegang Hitam.',
        },
        e2: {
          say: 'Kuda f6 dulu.',
          instruction: 'Mainkan kuda ke f6',
        },
        e3: {
          say: 'Dan kini gambitnya: e5. Kamu menawarkan pion untuk mengaktifkan buahmu.',
          instruction: 'Mainkan e5',
        },
        e4: {
          say: 'Kuda g4. Ia kembali mengejar pion e5.',
          instruction: 'Mainkan kuda dari f6 ke g4',
        },
        e5: {
          say: 'Putih menjaga pionnya. Bawa penyerang kedua.',
          instruction: 'Mainkan kuda ke c6',
        },
        e6: {
          say: 'Gajah b4, skak. Ini bukan langkah kosong: Putih akan terpaksa menghalangi dengan kuda b1.',
          instruction: 'Mainkan gajah ke b4',
        },
        e7: {
          say: 'Menteri e7. Ia menempati lajur e. Ingat lajur itu, seluruh matnya ada di sana.',
          instruction: 'Mainkan menteri ke e7',
        },
        e8: {
          say: 'Putih menyerang gajahmu dengan a3. Langkah wajar, dan itulah kesalahannya: ia sibuk di pinggir sementara rajanya masih di pusat.',
        },
        e9: {
          say: 'Abaikan gajahnya. Ambil kembali pion e5 dengan kuda dari g4.',
          instruction: 'Makan di e5 dengan kuda g4',
          hint: 'Yang memakan adalah kuda dari g4, bukan yang di c6.',
        },
        e10: {
          say: 'Putih memakan gajah. Sekarang: kuda d3. Skakmat.',
          instruction: 'Mainkan kuda dari e5 ke d3',
          hint: 'Kuda di e5 melompat ke d3. Lihat lajur e sebelum meragukannya.',
        },
        e11: {
          say: 'Mat tercekik. Raja tak punya petak: menteri, gajah, dan kudanya mengelilinginya. Dan pion e2 tak bisa memakan kuda, karena meninggalkan e2 akan membuka lajur bagi menterimu di e7.',
        },
      },
      'piege-lasker': {
        title: 'Jebakan Lasker',
        summary:
          'Satu-satunya jebakan pembukaan di mana promosi menjadi menteri kalah dan promosi menjadi kuda menang. Promosi rendah, di langkah ketujuh.',
        opening: 'Gambit Menteri Ditolak, Gambit Balasan Albin',
        risk: 'Satu pion',
        theme: 'Promosi rendah',
        caution:
          'Albin adalah gambit: kamu memberi pion tanpa jaminan. Jebakannya hanya jalan kalau Putih memainkan Bd2 yang wajar di langkah kelima.',
        e1: {
          say: 'Gambit Balasan Albin. Kamu memegang Hitam, dan akhirnya kamu akan mempromosikan pion menjadi kuda, bukan menteri.',
        },
        e2: {
          say: 'Jawab d5.',
          instruction: 'Mainkan d5',
        },
        e3: {
          say: 'Dan Albin: e5.',
          instruction: 'Mainkan e5',
        },
        e4: {
          say: 'Dorong pion d-mu ke d4. Akan sangat sulit mengusirnya dari sana.',
          instruction: 'Mainkan d4',
        },
        e5: {
          say: 'Putih memainkan e3 untuk menyingkirkan pion d4. Itulah kesalahannya: langkah itu membuka diagonal ke rajanya.',
        },
        e6: {
          say: 'Gajah b4, skak.',
          instruction: 'Mainkan gajah ke b4',
        },
        e7: {
          say: 'Makan di e3 dengan pion d4-mu.',
          instruction: 'Makan di e3',
        },
        e8: {
          say: 'Putih memakan gajahmu dan merasa baik-baik saja. Sementara itu pion e3-mu dua petak lagi promosi, dan f2 hanya dijaga raja.',
        },
        e9: {
          say: 'Makan di f2, skak.',
          instruction: 'Makan di f2 dengan pion e3',
        },
        e10: {
          say: 'Dan kini langkah inti pelajaran ini: makan kuda di g1 dan promosi menjadi **kuda**. Dengan skak.',
          instruction: 'Makan di g1 dan promosi menjadi kuda',
          hint: 'Di petak g1 ada kuda putih. Pilih kuda di menu promosi, bukan menteri.',
        },
        e11: {
          say: 'Benteng mengambil kembali. Gajah g4, skak, dan menteri putih hilang.',
          instruction: 'Mainkan gajah ke g4',
        },
        e12: {
          say: 'Raja kena skak di diagonal, dan apa pun yang ia lakukan, gajah memakan menteri di d1. Promosi menjadi menteri juga memberi skak, tetapi Putih akan memakannya dan tak ada yang tersisa. Inilah satu-satunya promosi rendah di pembukaan yang perlu kamu tahu.',
        },
      },
      'piege-arche-de-noe': {
        title: 'Bahtera Nuh',
        summary:
          'Tiga pion hitam maju, dan gajah putih tak punya satu petak pun. Jebakan tertua di Pembukaan Spanyol.',
        opening: 'Pembukaan Spanyol',
        risk: 'Tidak ada',
        theme: 'Bidak terjebak',
        caution:
          'Gajah putih harus mundur ke b3 dan pion a serta b-mu harus maju tanpa perlawanan. Itu tidak terjadi melawan semua orang.',
        e1: {
          say: 'Pembukaan Spanyol. Kamu memegang Hitam, dan kamu akan mengurung gajah putih dengan pion. Namanya Bahtera Nuh karena jebakan ini setua air bah.',
        },
        e2: {
          say: 'Jawab e5.',
          instruction: 'Mainkan e5',
        },
        e3: {
          say: 'Jaga pionmu.',
          instruction: 'Mainkan kuda ke c6',
        },
        e4: {
          say: 'Gajah di b5 menyerang penjaga e5. Usir dengan a6.',
          instruction: 'Mainkan a6',
        },
        e5: {
          say: 'Topang pion e5-mu sekali lagi.',
          instruction: 'Mainkan d6',
        },
        e6: {
          say: 'Putih membuka pusat. Jawab b5: gajah itu mulai kekurangan petak.',
          instruction: 'Mainkan b5',
        },
        e7: {
          say: 'Gajah berlindung di b3. Lihat petak pelariannya: a2 dan c2 ditempati pionnya sendiri, a4 dan c4 akan dikuasai pionmu. Ia tak punya apa-apa lagi.',
        },
        e8: {
          say: 'Tukar di pusat: kuda memakan d4.',
          instruction: 'Makan di d4 dengan kuda',
        },
        e9: {
          say: 'Ambil kembali dengan pionmu.',
          instruction: 'Makan di d4 dengan pion e5',
        },
        e10: {
          say: 'Itulah kesalahannya: menteri mengambil kembali di d4, bukannya mengurus gajah. Kini kamu mengejarnya, dan setiap langkah pengejaran mendorong pionmu ke arah gajah.',
        },
        e11: {
          say: 'Pion c5: ia menyerang menteri.',
          instruction: 'Mainkan c5',
        },
        e12: {
          say: 'Gajah e6: kamu mengusirnya lagi sambil berkembang.',
          instruction: 'Mainkan gajah ke e6',
        },
        e13: {
          say: 'Halangi skak dengan gajahmu.',
          instruction: 'Mainkan gajah ke d7',
        },
        e14: {
          say: 'Dan pion terakhir: c4. Gajah di b3 terjaring.',
          instruction: 'Mainkan c4',
        },
        e15: {
          say: 'Gajah tak punya petak: pionnya sendiri menutup a2 dan c2, pionmu memegang a4 dan c4. Ia jatuh di langkah berikutnya. Ingat mekanismenya, bukan urutan langkahnya: pion bisa menjebak buah, dan gajah yang mundur ke pinggir sering sudah tak tertolong.',
        },
      },
      'piege-englund': {
        title: 'Jebakan Englund',
        summary:
          'Kamu memberi pion di langkah pertama, dan kalau Putih mengembangkan gajahnya secara wajar, ia kena mat di langkah kedelapan.',
        opening: 'Gambit Englund',
        risk: 'Satu pion',
        theme: 'Mat baris belakang',
        caution:
          'Jebakan ini langsung berharga satu pion, dan pemain bagus tak mengembalikannya. Kalau ia memainkan Nc3 di langkah keenam, posisimu lebih buruk tanpa imbalan. Simpan untuk partai cepat.',
        e1: {
          say: 'Putih membuka dengan d4. Gambit Englund menjawab dengan langsung menawarkan pion, dan memasang jebakan yang berakhir dengan mat.',
        },
        e2: {
          say: 'Dorong e5. Putih akan memakannya, dan itulah yang kita mau.',
          instruction: 'Mainkan e5',
        },
        e3: {
          say: 'Pionnya hilang. Kita tidak merebutnya kembali: kita menyerang. Kuda ke c6, menyasar pion e5.',
          instruction: 'Mainkan kuda ke c6',
        },
        e4: {
          say: 'Ia menjaganya dengan kuda di f3. Tambah penyerang: menteri ke e7.',
          instruction: 'Mainkan menteri ke e7',
        },
        e5: {
          say: 'Ia menjaganya lagi dengan gajah di f4. Kini menteri memukul di b4: skak, dan sekaligus mengenai gajah di f4 dan pion di b2.',
          instruction: 'Mainkan menteri ke b4, skak',
        },
        e6: {
          say: 'Ia menghalangi dengan gajah di d2. Makan pion di b2: menterimu masuk ke kubunya.',
          instruction: 'Makan di b2 dengan menteri',
        },
        e7: {
          say: 'Inilah kesalahannya. Gajah datang ke c3 untuk menyerang menterimu dan menutup lajur. Tampak kuat. Ternyata kalah.',
        },
        e8: {
          say: 'Gajah b4. Kamu mempin gajah di c3 di depan raja: ia tak bisa bergerak, dan menterimu aman.',
          instruction: 'Mainkan gajah ke b4',
          hint: 'Gajah f8 keluar ke b4, di diagonal yang menuju raja putih di e1.',
        },
        e9: {
          say: 'Ia menjaga gajah dengan menteri. Tetap makan.',
          instruction: 'Makan di c3 dengan gajah',
        },
        e10: {
          say: 'Ia mengambil kembali dengan menteri, dan petak c1 kosong. Menteri c1: skakmat.',
          instruction: 'Mainkan menteri ke c1',
          hint: 'Baris belakang Putih tertutup kudanya sendiri di b1. Benteng a1 tak bisa datang menolong.',
        },
        e11: {
          say: 'Lihat mengapa ini mat: kuda di b1 tak pernah bergerak, dan ia menghalangi bentengnya sendiri di a1 mencapai c1. Raja tak punya pelarian maupun pembela. Mat baris belakang, dalam delapan langkah.',
        },
        e12: {
          say: 'Sekarang kamu memegang Putih, menteri hitam ada di b2. Gajah ke c3 kalah. Ada satu langkah yang bertahan.',
        },
        e13: {
          say: 'Kuda c3. Ia menutup diagonal seperti gajah, tetapi tak bisa dipin di depan raja dengan cara mematikan yang sama.',
          instruction: 'Mainkan kuda ke c3',
          hint: 'Sebuah perwira ringan harus datang ke c3. Bukan yang kamu kira.',
        },
        e14: {
          say: 'Gajah tetap datang ke b4, tetapi pinnya tak lagi mematikan: bentengmu di a1 menjaga baris belakang dan menterimu tidak terkurung. Kamu tetap unggul satu pion. Pelajaran umumnya: saat seseorang menawarimu pion sangat dini, bahayanya bukan pion itu, melainkan buah yang ia undang untuk kamu gerakkan.',
        },
      },
      'piege-canne-a-peche': {
        title: 'Joran pancing',
        summary:
          'Kamu menggantung kuda di g4 sebagai umpan, menambah pion di h5, dan siapa yang menggigit kena mat di lajur h.',
        opening: 'Pembukaan Spanyol',
        risk: 'Satu kuda',
        theme: 'Lajur terbuka ke raja yang sudah rokade',
        caution:
          'Kalau Putih tidak memakan kuda, kudamu menggantung dan pion h-mu maju tanpa hasil. Jebakan ini hanya berhasil melawan orang yang memakan karena refleks.',
        e1: {
          say: 'Joran pancing: kuda yang bertengger di g4 adalah umpannya, pion h5 adalah talinya. Siapa yang menggigit membuka lajur h ke rajanya sendiri.',
        },
        e2: {
          say: 'Kita mulai dengan Pembukaan Spanyol yang sangat biasa. Jawab di pusat.',
          instruction: 'Mainkan e5',
        },
        e3: {
          say: 'Jaga pionmu dengan kuda.',
          instruction: 'Mainkan kuda ke c6',
        },
        e4: {
          say: 'Gajah datang ke b5. Kembangkan kuda sisi raja.',
          instruction: 'Mainkan kuda ke f6',
        },
        e5: {
          say: 'Putih rokade. Sekarang umpannya: kuda ke g4. Ia hampir tak mengancam apa-apa, dan ia bisa diserang.',
          instruction: 'Mainkan kuda ke g4',
        },
        e6: {
          say: 'Pion h3 menyerang kudamu. Pemain biasa akan memundurkannya. Kamu membiarkannya di sana.',
        },
        e7: {
          say: 'Dorong h5. Kamu menjaga kuda sekali, dan terutama bersiap membuka lajur h.',
          instruction: 'Mainkan h5',
          hint: 'Pion h7 maju dua petak. Kudanya tetap di tempat.',
        },
        e8: {
          say: 'Ia memakan kuda. Ambil kembali dengan pion h: lajur h terbuka, dan bentengmu di h8 sudah menatap rajanya.',
          instruction: 'Ambil kembali di g4 dengan pion h',
        },
        e9: {
          say: 'Kudanya mundur ke e1 untuk menjaga h4. Tetap bawa menteri ke h4.',
          instruction: 'Mainkan menteri ke h4',
        },
        e10: {
          say: 'Ia memainkan f3 untuk mengusir pionmu. Dorong ke g3: ia menyerang h2, petak yang diinginkan menterimu.',
          instruction: 'Mainkan g3',
          hint: 'Pion g4 maju satu petak. Ia tidak memakan apa pun, ia melindungi.',
        },
        e11: {
          say: 'Menteri h2. Pion g3 melindunginya, raja tak bisa memakan, dan ia tak punya petak. Mat.',
          instruction: 'Mainkan menteri ke h2',
        },
        e12: {
          say: 'Mekanisme ini penting jauh melampaui jebakan ini: pion yang melindungi petak tempat menteri mendarat mengubah skak biasa menjadi mat. Di sini pion g3, dan ia lahir dari kuda yang dikorbankan tiga langkah sebelumnya.',
        },
        e13: {
          say: 'Kamu memegang Putih. Kuda di g4 diserang dan dilindungi h5. Memakannya membuka lajur h-mu sendiri. Jangan dimakan.',
        },
        e14: {
          say: 'Mainkan d4, di pusat. Kamu mengabaikan umpan dan membuka posisimu: selalu jawaban yang benar untuk serangan sayap yang terlalu dini.',
          instruction: 'Mainkan d4',
          hint: 'Jawab serangan sayap dengan langkah di pusat.',
        },
        e15: {
          say: 'Kuda pergi berburu di f2, tetapi itu hanya satu pion, dan posisimu sehat. Ingat aturannya: jawab serangan sayap di pusat. Itu berlaku dua arah.',
        },
      },
      'piege-damiano': {
        title: 'Pertahanan Damiano',
        summary:
          'Hitam menjaga pion dengan f6. Kamu memberi kuda dan mendapat benteng empat langkah kemudian.',
        opening: 'Permainan Terbuka',
        risk: 'Tidak ada',
        theme: 'Raja tanpa petak pelarian',
        caution:
          'Ini bukan jebakan yang kamu pasang: ini hukuman yang harus bisa kamu jatuhkan saat kesempatannya muncul. f6 adalah langkah buruk, bukan umpan.',
        e1: {
          say: 'Pertahanan Damiano bukan pertahanan, itu kesalahan. Tetapi di bawah 1000 ia begitu umum sehingga kamu harus tahu cara menghukumnya.',
        },
        e2: {
          say: 'Pion raja.',
          instruction: 'Mainkan e4',
        },
        e3: {
          say: 'Kuda f3, menyerang e5.',
          instruction: 'Mainkan kuda ke f3',
        },
        e4: {
          say: 'Dan ini dia f6. Hitam menjaga pion, dengan satu-satunya langkah yang merebut f6 dari buahnya sendiri dan membuka diagonal menterimu ke e8.',
        },
        e5: {
          say: 'Makan di e5 dengan kuda. Kamu mengorbankannya, dan kamu tahu alasannya.',
          instruction: 'Makan di e5 dengan kuda',
          hint: 'Kuda f3 memakan pion e5. Ya, ia langsung diambil kembali.',
        },
        e6: {
          say: 'Ia mengambil kembali. Menteri h5, skak. Raja tak punya pelarian yang baik: pionnya sudah meninggalkan f6 dan diagonalnya terbuka.',
          instruction: 'Mainkan menteri ke h5, skak',
        },
        e7: {
          say: 'Ia menghalangi dengan g6. Makan pion e5 dengan skak, dan lihat diagonalnya: menterimu kini mengincar benteng di h8.',
          instruction: 'Makan di e5 dengan menteri',
        },
        e8: {
          say: 'Ia menghalangi skak dengan menteri. Makan bentengnya.',
          instruction: 'Makan di h8 dengan menteri',
          hint: 'Menteri di e5 berlari lewat f6 dan g7 ke h8.',
        },
        e9: {
          say: 'Hitung: kamu memberi satu kuda, kamu mengambil dua pion dan satu benteng. Keuntungan jelas, dan posisi Hitam hancur.',
        },
        e10: {
          say: 'Sekarang kamu memegang Hitam, dan kuda baru saja memakan di e5. Mengambil kembali dengan pion kalah. Ada satu langkah yang bertahan.',
        },
        e11: {
          say: 'Menteri e7. Kamu tidak mengambil kembali: kamu menyerang kuda sambil mengincar pion e4, dan rajamu tetap terlindung.',
          instruction: 'Mainkan menteri ke e7',
          hint: 'Jangan makan kudanya. Serang dia.',
        },
        e12: {
          say: 'Kuda harus pergi, dan setelah itu kamu memenangkan pion e4. Kamu masih sedikit lebih buruk, tetapi selamat. Pelajarannya: saat sebuah buah disodorkan di dekat rajamu, hitung dulu apa yang terjadi kalau kamu tidak memakannya.',
        },
      },
      'piege-petroff': {
        title: 'Jebakan Petrov',
        summary:
          'Hitam meniru langkahmu satu langkah terlalu banyak. Skak terbuka, dan menterinya jatuh.',
        opening: 'Pertahanan Petrov',
        risk: 'Tidak ada',
        theme: 'Skak terbuka',
        caution:
          'Hitam punya pertahanan sederhana yang terkenal. Jangan mengandalkannya melawan orang yang benar-benar memainkan Petrov: ini jebakan untuk peniru, bukan untuk teori.',
        e1: {
          say: 'Petrov: Hitam menjawab kuda dengan kuda. Gagasannya sehat, tetapi meniru satu langkah terlalu banyak berharga menteri.',
        },
        e2: {
          say: 'Pion raja.',
          instruction: 'Mainkan e4',
        },
        e3: {
          say: 'Kuda f3. Ia menjawab kuda f6: ia tidak menjaga pionnya, ia menyerang pionmu.',
          instruction: 'Mainkan kuda ke f3',
        },
        e4: {
          say: 'Makan di e5. Ia akan tergoda mengambil kembali secara simetris.',
          instruction: 'Makan di e5 dengan kuda',
        },
        e5: {
          say: 'Dan ia memakan di e4. Itulah kesalahan klasik: kedua kuda di pusat, tetapi giliranmu.',
        },
        e6: {
          say: 'Menteri e2. Ia berdiri di lajur raja hitam, dengan kudamu di antaranya: persis yang kamu inginkan.',
          instruction: 'Mainkan menteri ke e2',
          hint: 'Segariskan menterimu dengan rajanya di lajur e.',
        },
        e7: {
          say: 'Ia memundurkan kuda ke f6. Kini di antara menterimu dan rajanya hanya ada kudamu di e5. Kalau ia bergerak, itu skak.',
        },
        e8: {
          say: 'Kuda c6. Skak terbuka, dan saat tiba kuda menyerang menterinya.',
          instruction: 'Mainkan kuda ke c6',
          hint: 'Kuda e5 pergi sambil menyerang menteri di d8, dan membuka skak menterimu.',
        },
        e9: {
          say: 'Ia harus menjawab skak. Menterinya masih menggantung.',
          instruction: 'Makan menteri di d8',
        },
        e10: {
          say: 'Menteri ditukar kuda. Mekanisme yang perlu diingat: buah yang pergi sambil membuka skak bisa ke mana saja, termasuk ke petak yang dijaga.',
        },
        e11: {
          say: 'Kamu memegang Hitam. Kudamu di e4, menterinya di e2, dan rajamu di belakangnya. Memundurkan kuda berarti kehilangan menteri.',
        },
        e12: {
          say: 'Menteri e7. Kamu menaruh menteri di depan rajamu: kini kalau kudanya pergi, tak ada skak terbuka pada raja, hanya pertukaran menteri.',
          instruction: 'Mainkan menteri ke e7',
          hint: 'Jangan gerakkan kudanya. Lindungi lajur e dengan cara lain.',
        },
        e13: {
          say: 'Ia harus mundur, kamu mengambil kembali pionnya, dan partai seimbang. Ingat: saat buahmu dipin menteri dari jauh, jawabannya sering menyelipkan menterimu sendiri, bukan lari.',
        },
      },
      'piege-mortimer': {
        title: 'Jebakan Mortimer',
        summary:
          'Kamu sengaja memundurkan kuda yang sudah berkembang untuk menawarkan pion. Siapa yang memakannya kehilangan satu buah.',
        opening: 'Pembukaan Spanyol',
        risk: 'Satu pion dan satu tempo',
        theme: 'Serangan ganda dengan skak',
        caution:
          'Memundurkan kuda ke e7 secara objektif langkah buruk: kamu kehilangan tempo dan menutup gajahmu sendiri. Kalau Putih menolak, posisimu sekadar lebih buruk.',
        e1: {
          say: 'Jebakan Mortimer memintamu memainkan langkah jelek: memundurkan kuda yang sudah berkembang, demi menawarkan pion yang tak bisa dimakan.',
        },
        e2: {
          say: 'Pembukaan Spanyol biasa. Jawab di pusat.',
          instruction: 'Mainkan e5',
        },
        e3: {
          say: 'Jaga pionmu.',
          instruction: 'Mainkan kuda ke c6',
        },
        e4: {
          say: 'Gajah ke b5. Kembangkan kuda sisi raja.',
          instruction: 'Mainkan kuda ke f6',
        },
        e5: {
          say: 'Ia memainkan d3 dengan tenang. Perhatikan: petak d2 kini kosong, dan diagonal a5-e1 terbentang sampai rajanya. Seluruh jebakannya ada di sana.',
        },
        e6: {
          say: 'Mundurkan kuda c6 ke e7. Kamu merelakan pion e5. Itu disengaja.',
          instruction: 'Mainkan kuda dari c6 ke e7',
          hint: 'Kuda yang mundur adalah yang di c6, bukan yang di f6.',
        },
        e7: {
          say: 'Ia memakan pion. Mainkan c6: kamu menyerang gajahnya, dan terutama membuka jalan ke a5 untuk menterimu.',
          instruction: 'Mainkan c6',
          hint: 'Pion c7 maju satu petak dan menyerang gajah di b5.',
        },
        e8: {
          say: 'Gajah mundur ke c4, dan b5 kosong. Menteri a5: skak, dan ia menatap kuda di e5 di sepanjang baris kelima.',
          instruction: 'Mainkan menteri ke a5, skak',
        },
        e9: {
          say: 'Ia menghalangi dengan kuda di c3. Makan kuda di e5.',
          instruction: 'Makan di e5 dengan menteri',
        },
        e10: {
          say: 'Satu buah ditukar satu pion. Yang memungkinkan semua ini adalah langkah d3-nya: tanpa itu a5 bukan skak, dan jebakannya tidak ada.',
        },
        e11: {
          say: 'Kamu memegang Putih. Kuda hitam baru saja mundur ke e7 dan pion e5 tampak gratis. Jangan dimakan.',
        },
        e12: {
          say: 'Lakukan rokade. Kamu mengabaikan pion beracun dan mengamankan rajamu: yang baru diberikan Hitam adalah tempo, bukan pion.',
          instruction: 'Lakukan rokade pendek',
          hint: 'Pion e5 adalah umpan. Mainkan langkah paling sehat di posisi ini.',
        },
        e13: {
          say: 'Rajamu aman, kudanya kehilangan dua langkah, dan pion e5 akan jatuh nanti dengan syarat yang baik. Aturannya: pion yang ditawarkan lewat langkah yang tampak buruk hampir selalu beracun.',
        },
      },
      'piege-siberien': {
        title: 'Jebakan Siberia',
        summary:
          'Melawan Gambit Smith-Morra, menteri dan kudamu bertemu di h2. Mat datang di langkah kesepuluh.',
        opening: 'Sisilia, Gambit Smith-Morra',
        risk: 'Tidak ada: kamu sudah unggul satu pion',
        theme: 'Mat menteri yang ditopang',
        caution:
          'Jebakannya hanya jalan kalau Putih memainkan h3 di langkah kesembilan. Siapa yang mengenal Smith-Morra memainkan g3 dan kamu tak dapat apa-apa, tetapi pionmu tetap ada.',
        e1: {
          say: 'Gambit Smith-Morra: Putih memberi pion demi pengembangan. Jebakan Siberia adalah hukuman bagi yang memainkannya tanpa mengenalnya.',
        },
        e2: {
          say: 'Pertahanan Sisilia.',
          instruction: 'Mainkan c5',
        },
        e3: {
          say: 'Ia mendorong d4. Makan.',
          instruction: 'Makan di d4 dengan pion c',
        },
        e4: {
          say: 'Dan ini gambitnya: c3, menawarkan pion kedua untuk membuka garis. Kita terima.',
        },
        e5: {
          say: 'Makan di c3.',
          instruction: 'Makan di c3 dengan pion d',
        },
        e6: {
          say: 'Ia mengambil kembali dengan kuda. Kembangkan kudamu.',
          instruction: 'Mainkan kuda ke c6',
        },
        e7: {
          say: 'Mainkan e6. Kokoh, dan membuka jalan gajah sisi raja.',
          instruction: 'Mainkan e6',
        },
        e8: {
          say: 'Gajahnya tiba di c4. Menteri c7: ia berdiri di diagonal yang lurus menuju h2, di depan rajanya yang nanti rokade.',
          instruction: 'Mainkan menteri ke c7',
          hint: 'Menteri keluar ke c7, di diagonal c7-h2.',
        },
        e9: {
          say: 'Putih rokade. Kembangkan kuda sisi raja.',
          instruction: 'Mainkan kuda ke f6',
        },
        e10: {
          say: 'Ia memainkan menteri e2. Sekarang umpannya: kuda ke g4. Ia melindungi petak h2, tujuan menterimu.',
          instruction: 'Mainkan kuda ke g4',
          hint: 'Kuda f6 melompat ke g4. Lihat petak mana yang ia lindungi saat tiba.',
        },
        e11: {
          say: 'Ia memainkan h3 untuk mengusirnya. Itulah kesalahannya: pion meninggalkan h2, dan menterimu tinggal mendarat di sana, asalkan kamu mendapat satu tempo.',
        },
        e12: {
          say: 'Kuda d4. Kamu tidak mundur: kamu menyerang menterinya, dan mendapat tepat satu tempo yang kamu perlukan.',
          instruction: 'Mainkan kuda dari c6 ke d4',
          hint: 'Kuda c6 melompat ke d4 dan menyerang menteri di e2.',
        },
        e13: {
          say: 'Ia memakan kudamu. Menteri h2: kuda di g4 melindunginya, raja tak bisa memakan. Mat.',
          instruction: 'Mainkan menteri ke h2',
        },
        e14: {
          say: 'Dua buah sudah cukup, kalau yang satu melindungi petak tempat yang lain mendarat. Inilah pola paling menguntungkan dalam catur, dan kamu akan melihatnya di mana-mana.',
        },
        e15: {
          say: 'Kamu memegang Putih. Kudanya baru mendarat di g4 dan menterinya mengincar h2. Langkah h3 langsung kalah.',
        },
        e16: {
          say: 'Mainkan g3. Pion masuk ke diagonal c7-h2: menteri tak punya jalan lagi, dan jebakannya hilang.',
          instruction: 'Mainkan g3',
          hint: 'Jangan kejar kudanya. Potong diagonal menteri.',
        },
        e17: {
          say: 'Ancamannya mati dan kamu bisa melanjutkan gambitmu. Ingat jawaban umumnya: melawan menteri yang bekerja sama dengan buah lain, menutup garis lebih baik daripada mengejar buahnya.',
        },
      },
      'piege-francaise-avance': {
        title: 'Jebakan Prancis Maju',
        summary:
          'Kamu menyerang pion d4 tiga kali. Kalau gajahnya dikembangkan ke d3, rantainya runtuh dan kamu menang satu pion.',
        opening: 'Pertahanan Prancis, Varian Maju',
        risk: 'Tidak ada',
        theme: 'Pembela yang kelebihan beban',
        caution:
          'Jebakan ini memenangkan pion, bukan perwira. Sebagai gantinya ia terus-menerus muncul, dan langkah Bd3 yang kalah itu sangat wajar.',
        e1: {
          say: 'Prancis Maju. Putih mengunci pusat, dan seluruh partai berputar pada satu pion: pion d4.',
        },
        e2: {
          say: 'Pertahanan Prancis dimulai dengan e6.',
          instruction: 'Mainkan e6',
        },
        e3: {
          say: 'Dan d5, menantang pusat.',
          instruction: 'Mainkan d5',
        },
        e4: {
          say: 'Ia mendorong e5 dan menutup pusat. Pion e5-nya dijaga d4, dan d4 itulah sasaran sebenarnya dari seluruh varian.',
        },
        e5: {
          say: 'Serang pangkalnya: c5.',
          instruction: 'Mainkan c5',
        },
        e6: {
          say: 'Ia menjaga dengan c3. Tambah penyerang: kuda c6.',
          instruction: 'Mainkan kuda ke c6',
        },
        e7: {
          say: 'Dan yang ketiga: menteri b6. Pion d4 diserang tiga kali dan dijaga dua kali.',
          instruction: 'Mainkan menteri ke b6',
          hint: 'Menteri keluar ke b6, di diagonal yang membidik d4 dan f2.',
        },
        e8: {
          say: 'Inilah kesalahannya: gajah ke d3. Tampak seperti pengembangan, tetapi ia memutus penjagaan menterinya atas d4, dan kudanya masih di b1.',
        },
        e9: {
          say: 'Makan di d4.',
          instruction: 'Makan di d4 dengan pion c',
        },
        e10: {
          say: 'Ia mengambil kembali dengan pion c. Makan lagi, dengan kuda.',
          instruction: 'Makan di d4 dengan kuda',
          hint: 'Kuda c6 memakan di d4, walau langsung diambil kembali.',
        },
        e11: {
          say: 'Dan kamu mengambil kembali dengan menteri. Ia mendarat di d4 sambil mengenai gajah di d3.',
          instruction: 'Ambil kembali di d4 dengan menteri',
        },
        e12: {
          say: 'Untung bersih satu pion, dan gajahnya masih harus bergerak. Mekanismenya: hitung penyerang dan pembela sebuah pion, lalu pukul begitu hitungannya timpang.',
        },
        e13: {
          say: 'Kamu memegang Putih. Pion d4 diserang tiga kali. Langkah Bd3 kehilangan pion. Temukan langkah yang menjaga hitungan.',
        },
        e14: {
          say: 'Gajah e2. Sederhana, tetapi ia tidak menempati d3 dan tidak mengurangi satu pun pembela d4.',
          instruction: 'Mainkan gajah ke e2',
          hint: 'Gajah f1 keluar, tetapi bukan ke petak yang tampak paling aktif.',
        },
        e15: {
          say: 'Hitungannya pas dan posisinya tetap bisa dimainkan. Ingat: di struktur tertutup, petak paling aktif tidak selalu yang benar; jumlah pembela yang menentukan.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'Jebakan Gambit Menteri Diterima',
        summary:
          'Hitam memakan pion c4-mu dan mencoba mempertahankannya dengan b5. Dua langkah kemudian kamu memakan bentengnya.',
        opening: 'Gambit Menteri Diterima',
        risk: 'Satu pion',
        theme: 'Diagonal panjang terbuka',
        caution:
          'Jebakannya hanya jalan kalau Hitam memainkan b5 lalu mengambil kembali di b5 dengan pion c. Pemain yang cermat mengembalikan pionnya dan tak terjadi apa-apa.',
        e1: {
          say: 'Gambit Menteri: kamu menawarkan pion c4. Memakannya sah-sah saja, mencoba menyimpannya yang jadi masalah.',
        },
        e2: {
          say: 'Kita mulai dengan d4.',
          instruction: 'Mainkan d4',
        },
        e3: {
          say: 'Dan c4, gambitnya. Ia memakan.',
          instruction: 'Mainkan c4',
        },
        e4: {
          say: 'Mainkan e3 dengan tenang. Kamu bersiap mengambil kembali pion dengan gajah, dan menunggu apakah ia mencoba mempertahankannya.',
          instruction: 'Mainkan e3',
          hint: 'Langkah pion sederhana yang membuka diagonal gajah f1.',
        },
        e5: {
          say: 'Dan ini dia b5. Ia ingin menyimpan pion itu dengan segala cara. Lihat akibatnya: petak b7 kosong, dan diagonal panjang menuju bentengnya di a8.',
        },
        e6: {
          say: 'Langkah a4. Kamu menyerang rantai dari pangkalnya.',
          instruction: 'Mainkan a4',
        },
        e7: {
          say: 'Ia menjaga dengan c6. Makan di b5.',
          instruction: 'Makan di b5 dengan pion a',
        },
        e8: {
          say: 'Ia mengambil kembali dengan pion c, dan itulah kesalahan yang menentukan. Petak c6 kini juga kosong: diagonal f3-a8 benar-benar bersih.',
        },
        e9: {
          say: 'Menteri f3. Ia menatap benteng di a8 menyeberangi papan.',
          instruction: 'Mainkan menteri ke f3',
          hint: 'Menteri keluar ke f3, di diagonal lewat e4, d5, c6, dan b7.',
        },
        e10: {
          say: 'Ia menghalangi dengan kuda di c6, tetapi tak ada yang menjaganya. Makan dengan skak.',
          instruction: 'Makan di c6 dengan menteri',
        },
        e11: {
          say: 'Ia menghalangi dengan gajah di d7. Makan bentengnya.',
          instruction: 'Makan di a8 dengan menteri',
        },
        e12: {
          say: 'Benteng ditukar satu pion. Pelajarannya berlaku untuk semua gambit: masalahnya bukan pion yang kamu makan, melainkan rentetan langkah pion yang kamu karang untuk menyimpannya.',
        },
        e13: {
          say: 'Kamu memegang Hitam, kamu punya pion c4, dan Putih memainkan a4. Menjaganya dengan c6 akan membuka diagonal. Ada yang jauh lebih baik.',
        },
        e14: {
          say: 'Mainkan e6. Kamu melepaskan pion itu dan berkembang: begitulah Gambit Menteri Diterima selalu dimainkan.',
          instruction: 'Mainkan e6',
          hint: 'Berhenti menjaga pion itu. Buka jalan gajah sisi raja.',
        },
        e15: {
          say: 'Ia mendapatkan kembali pionnya, posisimu sehat, dan bentengmu di a8 masih ada. Pion yang dikembalikan pada saat yang tepat lebih baik daripada pion yang disimpan pada saat yang salah.',
        },
      },
      'piege-ecossaise': {
        title: 'Jebakan Skotlandia',
        summary:
          'Ia menukar di c6 terlalu dini. Menterimu mengenai f2 dan kuda sekaligus, dan kamu keluar unggul satu pion dengan rajanya tertahan di tengah.',
        opening: 'Pembukaan Skotlandia',
        risk: 'Tidak ada',
        theme: 'Serangan ganda menteri',
        caution:
          'Jebakan ini memenangkan satu pion dan hak rokadenya, bukan satu perwira. Putih punya pertahanan yang lebih baik daripada yang ditunjukkan di sini: untungnya sederhana, tetapi nyata.',
        e1: {
          say: 'Pembukaan Skotlandia membuka pusat sangat dini. Kedua pihak mendapat permainan, dan tertinggal satu petak rapuh: f2.',
        },
        e2: {
          say: 'Jawab di pusat.',
          instruction: 'Mainkan e5',
        },
        e3: {
          say: 'Jaga pionmu.',
          instruction: 'Mainkan kuda ke c6',
        },
        e4: {
          say: 'Ia mendorong d4, Pembukaan Skotlandia. Makan.',
          instruction: 'Makan di d4 dengan pion e',
        },
        e5: {
          say: 'Ia mengambil kembali dengan kuda. Gajah c5: ia keluar sambil membidik f2, petak terlemah di kubunya.',
          instruction: 'Mainkan gajah ke c5',
        },
        e6: {
          say: 'Dan inilah kesalahannya: ia menukar di c6. Tampak tak berbahaya, tetapi ia melalaikan penjagaan f2 dan meninggalkan kuda tanpa pelindung.',
        },
        e7: {
          say: 'Menteri f6. Ia menyerang f2 dan kuda di c6 dalam satu langkah.',
          instruction: 'Mainkan menteri ke f6',
          hint: 'Menteri keluar ke f6: lihat lajur f dan baris keenam.',
        },
        e8: {
          say: 'Ia menjaga f2 dengan menteri di d2. Kuda di c6 kini sama sekali tak dijaga, tetapi ada yang lebih baik daripada memakannya.',
        },
        e9: {
          say: 'Makan di f2 dengan skak. Kamu memberikan menterimu, dan kamu tahu apa yang kamu dapat kembali.',
          instruction: 'Makan di f2 dengan menteri, skak',
          hint: 'Hitung buah yang akan jatuh sebelum menilai langkah ini.',
        },
        e10: {
          say: 'Ia mengambil kembali. Gajah f2, skak lagi, dan kali ini kamu memakan menterinya.',
          instruction: 'Makan di f2 dengan gajah',
        },
        e11: {
          say: 'Raja mengambil kembali. Dan kini kamu mengambil kuda di c6.',
          instruction: 'Makan di c6 dengan pion d',
        },
        e12: {
          say: 'Jumlahkan: lebih satu pion, rajanya di tengah dan tak akan pernah bisa rokade lagi. Itu sedikit sekaligus banyak: di tingkat ini, raja yang tak pernah rokade sering kalah dengan sendirinya.',
        },
        e13: {
          say: 'Kamu memegang Putih, kuda di d4, gajah hitam di c5. Menukar di c6 menghadiahkan pion. Lebih baik berkembang.',
        },
        e14: {
          say: 'Gajah e3. Kamu menjaga kudamu di d4, memperkuat f2 secara tak langsung, dan menawarkan pertukaran gajah yang mengganggumu.',
          instruction: 'Mainkan gajah ke e3',
          hint: 'Kembangkan gajah sisi menteri sambil menopang kuda d4.',
        },
        e15: {
          say: 'Menteri hitam datang ke f6, tetapi f2 terjaga dan tak ada yang menggantung. Ingat: pertukaran yang “menyederhanakan” sering kali hadiah tempo; periksa apa yang berhenti ia jaga.',
        },
      },
    },
    repertoire: {
      title: 'Memahami pembukaan',
      description:
        'Enam pembukaan yang paling sering kamu temui, dijelaskan lewat gagasannya, bukan variannya. Tujuannya: tahu harus berbuat apa di langkah 8, bahkan saat lawan bermain di luar buku.',
      italienne: {
        title: 'Pembukaan Italia',
        summary: 'Yang tertua, yang paling wajar. Semua buah ke pusat, tanpa berputar-putar.',
        e1: {
          say: 'Italia adalah pengembangan paling langsung. Pion di pusat, kuda, gajah. Tiga langkah, tiga prinsip terpenuhi.',
        },
        e2: {
          say: 'Mulailah dengan pion raja.',
          instruction: 'Mainkan e4',
        },
        e3: {
          say: 'Kuda f3. Ia menyerang pion e5 dan mengincar pusat.',
          instruction: 'Mainkan kuda ke f3',
        },
        e4: {
          say: 'Dan kini langkah yang memberi nama pembukaan ini: gajah c4. Ia membidik f7, petak terlemah kubu hitam selama raja belum rokade.',
          instruction: 'Mainkan gajah ke c4',
          hint: 'Gajah di f1 keluar lewat diagonal ke c4.',
        },
        e5: {
          say: 'Inilah posisi khasnya. Kedua pihak punya satu pion di pusat, serta kuda dan gajah yang sudah keluar. Inilah Giuoco Piano, “permainan tenang”.',
        },
        e6: {
          say: 'Gagasan Putih dari sini: rokade, mainkan c3 dan d4 untuk membangun pusat pion yang besar. Gagasan Hitam: hal yang sama seperti cermin, dengan c6 dan d5.',
        },
        e7: {
          say: 'Jebakan yang perlu diketahui: jangan pernah memainkan menteri ke h5 demi mat cepat. Hitam menangkis dan mengejar menteri sambil berkembang. Kamu rugi tiga tempo, ia untung tiga.',
        },
      },
      espagnole: {
        title: 'Pembukaan Spanyol',
        summary:
          'Pembukaan yang paling banyak dimainkan di tingkat tertinggi selama seratus lima puluh tahun.',
        e1: {
          say: 'Awalnya sama dengan Italia, tetapi gajah pergi ke b5, bukan c4. Perubahan kecil itu mengubah seluruh partai.',
        },
        e2: {
          say: 'Mainkan gajah ke b5. Ia menyerang kuda di c6, yang menjaga pion e5.',
          instruction: 'Mainkan gajah ke b5',
        },
        e3: {
          say: 'Hitam hampir selalu menjawab a6 untuk mengusir gajah. Itulah langkah Morphy, dan itu sebuah pertanyaan: apakah gajah memakan, atau mundur?',
        },
        e4: {
          say: 'Memakan di c6 memberi Hitam pion ganda tetapi juga pasangan gajah: itulah Varian Pertukaran, mudah dimainkan dan sederhana. Mundur ke a4 menjaga ketegangan: itulah jalur utama, dan semua juara dunia pernah memainkannya.',
        },
        e5: {
          say: 'Gagasan dalam Pembukaan Spanyol: ancaman terhadap c6 tidak seketika, karena memakan pion e5 langsung akan diambil kembali di d4. Itu tekanan **jangka panjang** yang mengganggu Hitam selama dua puluh langkah.',
        },
        e6: {
          say: 'Ingat ini di atas segalanya: di Pembukaan Spanyol, Putih bermain pelan. c3, d3, Nbd2, Nf1, Ng3: kuda berkeliling papan untuk ikut menyerang. Itu disebut manuver Spanyol.',
        },
      },
      sicilienne: {
        title: 'Pertahanan Sisilia',
        summary: 'Jawaban paling agresif terhadap 1.e4. Tak seimbang sejak langkah pertama.',
        e1: {
          say: 'Terhadap 1.e4, Sisilia menjawab c5. Bukan e5, yang menghasilkan partai simetris, melainkan c5, yang langsung menciptakan ketidakseimbangan.',
        },
        e2: {
          say: 'Mainkan c5. Satu langkah ini membuka pintu ke ribuan varian, tetapi gagasan di baliknya selalu sama.',
          instruction: 'Mainkan pion ke c5',
        },
        e3: {
          say: 'Mengapa c5 dan bukan e5? Karena pion c menyerang d4 tanpa menutup diagonal gajah hitam, dan terutama karena setelah pertukaran di d4, Hitam punya dua pion pusat lawan satu.',
        },
        e4: {
          say: 'Setelah d4 cxd4, Putih memakan kembali dengan kuda. Lihat strukturnya: Hitam menukar pion sayap dengan pion pusat. Itu keuntungan kecil yang menetap.',
        },
        e5: {
          say: 'Sebagai gantinya, Putih unggul pengembangan dan punya lajur d yang terbuka. Sisilia adalah taruhan: keuntungan struktur lawan waktu.',
        },
        e6: {
          say: 'Putih biasanya menyerang di sisi raja, Hitam di sisi menteri lewat lajur c. Dua perlombaan sejajar, dan itulah yang membuat partainya begitu tajam.',
        },
        e7: {
          say: 'Kalau kamu baru mulai, ingat saja: mainkan c5, d6, Nf6, Nc6, e6, lalu Be7 dan rokade. Itulah susunan Scheveningen, dan ia tahan terhadap segalanya.',
        },
      },
      francaise: {
        title: 'Pertahanan Prancis',
        summary:
          'Kokoh seperti batu karang, dengan satu cacat saja, dan rencana untuk memperbaikinya.',
        e1: {
          say: 'Prancis menjawab 1.e4 dengan e6. Langkah sederhana yang menyiapkan d5 untuk segera menantang pusat.',
        },
        e2: {
          say: 'Mainkan e6. Langkah tenang, tetapi ia menyiapkan jawaban sesungguhnya di langkah berikutnya.',
          instruction: 'Mainkan pion ke e6',
        },
        e3: {
          say: 'Dan kini d5, langkah sejati Pertahanan Prancis: Hitam menyerang pusat putih dari depan.',
          instruction: 'Mainkan pion ke d5',
        },
        e4: {
          say: 'Strukturnya sangat kokoh: dua pion saling melindungi. Namun ada cacat yang terkenal: gajah petak terang terkurung di belakang pionnya sendiri di e6 dan d5.',
        },
        e5: {
          say: 'Ia disebut “gajah Prancis yang buruk”. Seluruh rencana Hitam adalah mencari jalan keluar untuknya: lewat b6 dan Ba6, atau dengan mendorong f6 untuk membuka diagonal.',
        },
        e6: {
          say: 'Rencana Hitam yang lain selalu sama: menyerang pangkal rantai pion putih dengan c5. Di Pertahanan Prancis, c5 cepat atau lambat hampir selalu datang.',
        },
      },
      'gambit-dame': {
        title: 'Gambit Menteri',
        summary:
          'Pion yang ditawarkan tetapi sebenarnya tidak. Pembukaan paling solid setelah 1.d4.',
        e1: {
          say: 'Setelah 1.d4 d5, Putih memainkan c4. Kita menyebutnya gambit, tetapi itu istilah yang longgar: pionnya tidak benar-benar diberikan.',
        },
        e2: {
          say: 'Mainkan c4, menyerang pion d5 dari samping. Itulah Gambit Menteri.',
          instruction: 'Mainkan pion ke c4',
        },
        e3: {
          say: 'Kalau Hitam memakan di c4, Putih mengambil kembali pionnya dengan mudah lewat e3 lalu Bxc4. Sementara itu ia sudah menduduki pusat. Jadi memakan bukan berarti menang pion, melainkan menyerahkan pusat.',
        },
        e4: {
          say: 'Pertanyaan sebenarnya bagi Hitam: bagaimana menjaga d5? Dengan e6, itulah Gambit Menteri Ditolak, kokoh tetapi mengurung gajah. Dengan c6, itulah Slavia, yang menjaga gajah tetap bebas.',
        },
        e5: {
          say: 'Rencana Putih di semua jalur ini sama: Nc3, Nf3, Bg5 untuk mempin, e3, Bd3, rokade, lalu mendorong e4 pada saat yang tepat untuk membuka pusat.',
        },
        e6: {
          say: 'Ingat prinsip umum 1.d4: partainya lebih lambat daripada 1.e4. Kamu bermanuver, memperbaiki posisi buah, dan keunggulan dibangun dalam dua puluh langkah, bukan sepuluh.',
        },
      },
      'est-indienne': {
        title: 'Pertahanan India Raja',
        summary: 'Membiarkan lawan memiliki pusat… agar bisa menghancurkannya nanti.',
        e1: {
          say: 'India Raja membalik semua yang kita pelajari: Hitam sengaja membiarkan Putih mengambil seluruh pusat.',
        },
        e2: {
          say: 'Kuda f6 dulu.',
          instruction: 'Mainkan kuda ke f6',
        },
        e3: {
          say: 'Lalu g6, untuk menyiapkan fianchetto gajah.',
          instruction: 'Mainkan pion ke g6',
        },
        e4: {
          say: 'Dan gajah ke g7. Ia menyapu diagonal panjang, lurus ke pusat dan sisi menteri putih.',
          instruction: 'Mainkan gajah ke g7',
        },
        e5: {
          say: 'Inilah gagasannya: gajah di g7 dan kuda di f6 menekan pusat putih dari jauh. Hitam tidak mendudukinya, ia membidiknya.',
        },
        e6: {
          say: 'Rencana klasik Hitam: rokade, mainkan d6, lalu e5 untuk memukul pusat. Kalau Putih menutup dengan d5, Hitam melancarkan f5, f4, g5 dan menyerang raja. Ini termasuk partai paling ganas dalam catur.',
        },
        e7: {
          say: 'Hati-hati: ini pembukaan yang menuntut. Kamu harus menunggu sementara lawan membangun, tanpa panik. Pakailah hanya kalau kamu sudah nyaman di posisi tertutup.',
        },
      },
    },
    ouverture: {
      title: 'Membuka dengan baik',
      description:
        'Tiga prinsip cukup untuk memainkan sepuluh langkah pertama partai apa pun dengan layak, tanpa menghafal satu varian pun.',
      'principes-ouverture': {
        title: 'Tiga prinsip',
        summary: 'Pusat, pengembangan, keamanan raja. Semua yang lain mengikuti dari situ.',
        e1: {
          say: 'Pembukaan punya tiga tujuan, dan hanya tiga. Menduduki pusat. Mengeluarkan buah. Mengamankan raja. Kalau sepuluh langkah pertamamu melayani ketiganya, kamu bermain baik.',
        },
        e2: {
          say: 'Prinsip pertama: pusat. Majukan pion tengah dua petak. Mainkan e4.',
          instruction: 'Mainkan pion ke e4',
          hint: 'Pion e2 maju dua petak.',
        },
        e3: {
          say: 'Bagus sekali. Pion itu menguasai d5 dan f5, dan membuka diagonal gajah serta menterimu. Satu langkah, tiga keuntungan.',
        },
        e4: {
          say: 'Prinsip kedua: pengembangan. Keluarkan perwira ringan ke arah pusat. Kuda ke f3 adalah langkah paling wajar: ia sudah menyerang pion e5.',
          instruction: 'Mainkan kuda ke f3',
          hint: 'Kuda di g1 melompat ke f3.',
        },
        e5: {
          say: 'Lanjutkan: keluarkan gajahmu. Di c4 ia membidik f7, titik terlemah kubu hitam di awal partai.',
          instruction: 'Mainkan gajah ke c4',
          hint: 'Gajah di f1 keluar lewat diagonal.',
        },
        e6: {
          say: 'Prinsip ketiga: keamanan. Kedua perwira di sisi raja sudah keluar, jadi kamu bisa rokade. Lakukan sekarang.',
          instruction: 'Lakukan rokade pendek',
          hint: 'Ambil raja dan taruh di g1.',
        },
        e7: {
          say: 'Dalam empat langkah kamu punya satu pion di pusat, dua buah yang berkembang, dan raja yang aman. Itu pembukaan yang sempurna, dan kamu tak menghafal apa pun.',
        },
      },
      'erreurs-ouverture': {
        title: 'Empat kesalahan klasik',
        summary: 'Yang dilakukan setiap pemula, dan mengapa harganya mahal.',
        e1: {
          say: 'Kesalahan pertama: mengeluarkan menteri terlalu dini. Menggoda, karena ia kuat. Mari lihat apa yang terjadi.',
        },
        e2: {
          say: 'Putih memainkan menteri ke h5. Ia mengancam mat di f7, tetapi Hitam menangkis dengan mudah, lalu mengejarnya sambil mengembangkan buah dan mendapat waktu.',
        },
        e3: {
          say: 'Hitam mengeluarkan kuda sambil bertahan. Ia berkembang, Putih tidak. Setiap langkah yang mengusir menteri memberi Hitam satu tempo.',
        },
        e4: {
          say: 'Kesalahan kedua: menggerakkan buah yang sama dua kali di pembukaan. Setiap langkah seharusnya mengeluarkan buah **baru**. Ada delapan buah yang harus dikembangkan dan hanya sekitar sepuluh langkah untuk itu.',
        },
        e5: {
          say: 'Kesalahan ketiga: langkah pion yang sia-sia di pinggir. a3 dan h3 tak mengembangkan apa pun, tak mengambil pusat, dan sedikit melemahkan posisi. Dua langkah terbuang.',
        },
        e6: {
          say: 'Kesalahan keempat: menggerakkan raja. Ia bukan hanya tertahan di pusat, ia juga kehilangan hak rokade selamanya. Partainya akan sangat tidak nyaman.',
        },
        e7: {
          say: 'Ingat saja: buah baru di setiap langkah, ke arah pusat, dan rokade sebelum langkah kesepuluh. Itu saja sudah menghindarkanmu dari delapan puluh persen pembukaan buruk.',
        },
      },
    },
    milieu: {
      title: 'Permainan tengah',
      description:
        'Buah sudah keluar, raja sudah aman… lalu apa? Begini cara menemukan rencana, bukan melangkah asal.',
      'colonnes-ouvertes': {
        title: 'Lajur terbuka',
        summary: 'Lajur tanpa pion adalah jalan tol. Itu milik benteng.',
        e1: {
          say: 'Lajur terbuka adalah lajur tanpa satu pion pun, putih maupun hitam. Di sini lajur d baru saja terbuka: itulah jalan masuk ke kubu lawan.',
        },
        e2: {
          say: 'Taruh bentengmu di sana. Di permainan tengah maupun akhir, benteng di lajur terbuka jauh lebih bernilai daripada benteng yang terkurung di belakang pionnya.',
          instruction: 'Mainkan benteng ke d1',
          hint: 'Bawa salah satu bentengmu ke d1, di belakang menteri.',
        },
        e3: {
          say: 'Prinsipnya lebih jauh lagi: dua benteng yang ditumpuk di lajur terbuka yang sama hampir tak tertahankan. Dan benteng yang mencapai baris ketujuh melahap pion di sana.',
        },
        e4: {
          say: 'Bila tak ada lajur terbuka, carilah lajur **setengah terbuka**: tanpa pionmu, tetapi ada pion lawan. Pion itu menjadi sasaran tetap.',
        },
      },
      'avant-poste': {
        title: 'Pos terdepan',
        summary: 'Petak di depan tempat kudamu tak bisa diusir. Impian setiap buah.',
        e1: {
          say: 'Pos terdepan adalah petak di depan dalam kubu lawan, dilindungi salah satu pionmu, yang tak bisa lagi diserang pion lawan mana pun.',
        },
        e2: {
          say: 'Di sini kuda di e5 menempati pos terdepan: tak ada pion hitam yang bisa mengusirnya, karena pion d dan f hitam sudah lewat atau tak ada. Ia akan tinggal di sana sepanjang partai.',
        },
        e3: {
          say: 'Kuda di pos terdepan di jantung kubu lawan sering bernilai sama dengan benteng. Selalu cari petak seperti ini: ia muncul begitu lawan memajukan pionnya.',
        },
      },
      'securite-roi': {
        title: 'Keamanan raja',
        summary: 'Tiga pion utuh di depannya, atau serangan akan datang.',
        e1: {
          say: 'Raja yang sudah rokade dengan tiga pion utuh di depannya sangat sulit diserang. Itulah susunan yang harus dijaga.',
        },
        e2: {
          say: 'Setiap pion yang maju di depan raja menimbulkan kelemahan permanen. Di sini g6 melemahkan petak f6 dan h6, dan terutama diagonal panjang.',
        },
        e3: {
          say: 'Aturan sederhana: majukan pion di depan rajamu hanya kalau terpaksa atau untuk membuat lubang napas. Setiap dorongan adalah pintu yang kamu buka.',
        },
        e4: {
          say: 'Dan sebaliknya: saat menyerang raja, hitung pembelanya. Kalau buah penyerangmu lebih banyak daripada pembela di sekitarnya, mulailah menyerang. Kalau tidak, perbaiki dulu posisi buahmu.',
        },
      },
    },
    finale: {
      title: 'Permainan akhir',
      description:
        'Sedikit buah, banyak ketelitian. Di sinilah partai seimbang dimenangkan, dan di sinilah kebanyakan pemain klub tak pernah belajar apa-apa.',
      'roi-actif': {
        title: 'Raja menjadi buah tempur',
        summary: 'Sepanjang partai ia bersembunyi. Di permainan akhir, ia maju ke garis depan.',
        e1: {
          say: 'Selama menteri masih di papan, raja bersembunyi. Begitu menteri lenyap, semuanya berubah: raja menjadi buah penyerang, kira-kira sekuat kuda.',
        },
        e2: {
          say: 'Di permainan akhir refleks pertama selalu sama: bawa rajamu ke pusat. Raja di pusat mencapai kedua sayap; raja di sudut selalu datang terlambat.',
        },
        e3: {
          say: 'Jalankan rajamu ke arah pusat.',
          instruction: 'Majukan raja',
          hint: 'Raja melangkah satu petak ke arah pusat.',
        },
        e4: {
          say: 'Siapa yang lupa mengaktifkan raja di permainan akhir akan kalah di posisi yang sebenarnya bisa ditahan. Mungkin inilah kesalahan termahal mulai dari 1200 Elo.',
        },
      },
      opposition: {
        title: 'Oposisi',
        summary: 'Duel raja yang menentukan setiap permainan akhir pion.',
        e1: {
          say: 'Dua raja berhadapan, berjarak satu petak: itulah oposisi. Dan inilah paradoksnya: siapa yang **harus** melangkah akan kehilangannya, karena ia terpaksa memberi jalan.',
        },
        e2: {
          say: 'Di sini giliran Putih, jadi Hitam memegang oposisi. Raja putih harus menyingkir, dan raja hitam akan maju.',
        },
        e3: {
          say: 'Itulah sebabnya ia menentukan. Raja dan pion melawan raja: kalau raja yang bertahan menjaga oposisi di depan pion, partai remis. Kalau ia kehilangannya, pion lolos.',
        },
        e4: {
          say: 'Teknik untuk menang: majukan **raja** sebelum pion. Raja membuka jalan, pion mengikuti. Mendorong pion lebih dulu adalah kesalahan klasik yang mengubah kemenangan menjadi remis.',
        },
        e5: {
          say: 'Ingat rumusnya: di permainan akhir pion, raja jalan duluan. Selalu.',
        },
      },
      'regle-du-carre': {
        title: 'Aturan persegi',
        summary: 'Sekali pandang sudah cukup untuk tahu apakah raja mengejar pion.',
        e1: {
          say: 'Pionmu di a2 ingin promosi. Raja hitam di h4 jauh. Apakah ia mengejarnya? Ada trik untuk menjawab dalam sedetik, tanpa menghitung.',
        },
        e2: {
          say: 'Gambarlah bujur sangkar dengan satu sisi dari pion sampai petak promosinya. Di sini dari a2 ke a8: enam petak. Jadi bujur sangkarnya enam kali enam, dari a2 sampai f8.',
        },
        e3: {
          say: 'Aturannya: kalau raja lawan ada **di dalam** bujur sangkar itu, atau bisa memasukinya, ia mengejar pion. Kalau ia di luar dan giliranmu, pion lolos.',
        },
        e4: {
          say: 'Di sini raja hitam ada di h4, di luar bujur sangkar. Kalau kamu mendorong pion, ia tak akan pernah mengejarnya. Aturan geometri, tanpa hitungan.',
        },
        e5: {
          say: 'Hati-hati: bujur sangkar mengecil setiap kali pion didorong, tetapi pion yang berangkat dari baris kedua bisa maju dua petak, jadi saat itu bujur sangkar dihitung dari baris ketiga.',
        },
      },
      'pion-passe': {
        title: 'Bidak bebas',
        summary:
          'Tak ada lagi pion lawan yang bisa menghentikannya. Di permainan akhir ia seberharga emas.',
        e1: {
          say: 'Pion bebas adalah pion yang tak bisa lagi dihentikan pion lawan mana pun: tidak di lajurnya, tidak di lajur tetangganya. Ia tinggal berlari.',
        },
        e2: {
          say: 'Di permainan akhir, pion bebas memaksa lawan mengikat satu buah untuk mengawasinya. Itu keuntungan besar, walau ia tak pernah promosi.',
        },
        e3: {
          say: 'Lebih baik lagi: pion bebas yang **terlindung**, ditopang pion lain. Lawan tak bisa memakannya, dan tak bisa menahannya lama dengan raja.',
        },
        e4: {
          say: 'Dan aturan Tarrasch, yang wajib diingat: tempat benteng adalah **di belakang** pion bebas. Di belakang pionmu untuk mendorongnya, di belakang pion lawan untuk menahannya.',
        },
      },
      'finales-de-tours': {
        title: 'Permainan akhir benteng',
        summary:
          'Philidor untuk menyelamatkan remis, Lucena untuk menang. Dua posisi yang harus dihafal.',
        e1: {
          say: 'Hampir separuh permainan akhir adalah permainan akhir benteng, dan dua posisi memberimu intinya. Inilah yang pertama, posisi Philidor. Kamu bertahan sebagai Hitam, kurang satu pion. Rajamu berdiri di depan pion. Bentengmu memegang baris ketiga dari sisimu, di sini baris keenam: raja putih tak bisa maju.',
        },
        e2: {
          say: 'Putih hanya punya satu cara untuk maju: mendorong pion. Namun kini rajanya tak punya tempat berlindung di depan. Itulah isyaratnya: bentengmu meninggalkan baris keenam dan turun sampai paling belakang, untuk memberi skak dari belakang.',
          instruction: 'Turunkan benteng sampai paling belakang',
          hint: 'Benteng turun di lajur b, sejauh mungkin dari raja putih: ke b1.',
        },
        e3: {
          say: 'Raja putih mendekat dan mengancam mat di a8. Jangan panik: skak dari belakang.',
          instruction: 'Beri skak di lajur f',
          hint: 'Benteng bergeser di baris pertama dari b1 ke f1: skak pada raja putih.',
        },
        e4: {
          say: 'Dan teruskan: skak, skak, skak. Raja putih tak punya tempat berlindung, pionnya kini di depan dan tak lagi menutupinya. Kalau ia menjauh dari skak, pionnya jatuh. Remis. Ingat: benteng di baris keenam selama pion belum sampai ke sana, lalu ke paling belakang begitu ia tiba.',
        },
        e5: {
          say: 'Posisi kedua, Lucena. Kali ini kamu menyerang sebagai Putih. Pionmu selangkah lagi promosi, rajamu di depannya. Bentengmu mencegah raja hitam menyeberangi lajur f. Masalahnya: rajamu terkurung. Kalau ia keluar, benteng hitam menghujaninya dengan skak.',
        },
        e6: {
          say: 'Jawabannya disebut membangun jembatan. Sebelum rajamu keluar, naikkan benteng ke baris keempat. Nanti ia menjadi tempat berlindung.',
          instruction: 'Naikkan benteng ke f4',
          hint: 'Benteng pindah dari f1 ke f4, tetap di lajur f.',
        },
        e7: {
          say: 'Sekarang raja keluar.',
          instruction: 'Keluarkan raja ke e7',
          hint: 'Raja ke e7, di samping pionnya, yang tetap terlindung.',
        },
        e8: {
          say: 'Skak. Rajamu turun berzig-zag ke arah bentengmu, tanpa pernah melepaskan pionnya.',
          instruction: 'Mainkan raja ke d6',
          hint: 'Di d6, raja masih menjaga pion d7.',
        },
        e9: {
          say: 'Skak lagi. Zig-zag berlanjut.',
          instruction: 'Mainkan raja ke e6',
          hint: 'Di e6, raja masih menjaga pion d7.',
        },
        e10: {
          say: 'Sekali lagi. Tinggal satu langkah.',
          instruction: 'Mainkan raja ke d5',
          hint: 'Raja ke d5. Tepat di belakangnya, petak d4 ada di baris bentengmu.',
        },
        e11: {
          say: 'Itulah sebabnya bentengmu menunggu di baris keempat. Taruh ia menghalangi: itulah jembatannya. Dilindungi rajamu, ia menghentikan skak untuk seterusnya.',
          instruction: 'Halangi dengan benteng di d4',
          hint: 'Benteng bergeser dari f4 ke d4, di antara rajamu dan benteng hitam.',
        },
        e12: {
          say: 'Tak ada skak lagi: pion promosi. Ingat dua gerakannya. Bertahan, Philidor: benteng di baris keenam, lalu ke paling belakang begitu pion maju. Menyerang, Lucena: benteng ke baris keempat, lalu raja keluar, dan benteng membangun jembatan.',
        },
      },
    },
    tactique: {
      title: 'Taktik',
      description:
        'Motif yang memenangkan materi. Inilah bab yang paling memajukan pemain di bawah 1500: kebanyakan partai kalah karena salah satu dari enam hal ini.',
      'piece-en-prise': {
        title: 'Buah yang menggantung',
        summary: 'Penyebab nomor satu kekalahan. Refleks dua detik sudah cukup.',
        e1: {
          say: 'Buah yang menggantung adalah buah yang diserang dan tak dijaga siapa pun. Di sini pion hitam di e5 diserang kuda, dan tak ada buah hitam yang melindunginya.',
        },
        e2: {
          say: 'Makanlah. Gratis.',
          instruction: 'Makan pion di e5',
          hint: 'Kuda melompat dari f3 ke e5.',
        },
        e3: {
          say: 'Itulah refleks yang harus dibangun. Sebelum **setiap** langkah, ajukan dua pertanyaan. Satu: apa yang diserang lawanku? Dua: apa yang ia biarkan tanpa penjaga?',
        },
        e4: {
          say: 'Tetap hati-hati: di sini Hitam sudah melindungi pion dengan kuda di c6. Memakannya sekarang hanya pertukaran biasa, bukan hadiah. Buah yang diserang **tetapi dilindungi** tidak menggantung.',
        },
      },
      fourchette: {
        title: 'Garpu',
        summary: 'Satu buah, dua sasaran. Tak semuanya bisa diselamatkan.',
        e1: {
          say: 'Garpu adalah satu buah yang menyerang dua sekaligus. Kuda juaranya di semua kelas, karena ia melompat dan kedatangannya sulit terlihat.',
        },
        e2: {
          say: 'Lihat: kalau kuda sampai di c7, ia menyerang raja di e8 dan benteng di a8 bersamaan.',
        },
        e3: {
          say: 'Giliranmu. Kuda kini di b5, satu lompatan dari c7. Taruh di petak itu dan lihat apa yang terjadi pada Hitam.',
          instruction: 'Mainkan kuda ke c7',
          hint: 'Dari b5 kuda melompat ke c7: skak pada raja, dan benteng terserang sekaligus.',
        },
        e4: {
          say: 'Raja hitam harus menjawab skak: ia tak punya pilihan, dan itulah seluruh kekuatan garpu raja. Sementara menyelamatkan diri, ia meninggalkan bentengnya. Makanlah.',
          instruction: 'Makan benteng di a8',
          hint: 'Kuda di c7 pergi memakan benteng di a8.',
        },
        e5: {
          say: 'Inilah situasi sebaliknya: garpu yang kamu **derita**. Kuda hitam di c6 itu satu lompatan dari e5 dan d4. Setiap kali kuda lawan mendekat, carilah petak tempat ia bisa menyentuh dua buahmu.',
        },
        e6: {
          say: 'Garpu yang paling menguntungkan adalah yang mengenai raja: lawanmu **wajib** menjawab skak, dan buah lainnya jatuh. Itulah yang disebut garpu raja.',
        },
      },
      clouage: {
        title: 'Pin',
        summary: 'Buah yang terjepit di depan buah yang lebih berharga tak bisa bergerak lagi.',
        e1: {
          say: 'Pin. Sebuah buah terjepit di depan buah yang lebih berharga: kalau ia bergerak, yang lain jatuh.',
        },
        e2: {
          say: 'Mainkan gajah ke g5. Ia membidik kuda di f6, dan tepat di belakang kuda itu ada menteri hitam di d8.',
          instruction: 'Mainkan gajah ke g5',
          hint: 'Gajah di c1 naik di diagonal: d2, e3, f4, g5.',
        },
        e3: {
          say: 'Itulah pin. Kuda di f6 tak bisa lagi bergerak tanpa menyerahkan menteri. Ia menjadi sasaran diam: serang sesering yang kamu mau, ia tak akan lolos.',
        },
        e4: {
          say: 'Ada dua jenis pin. Pin **relatif**, seperti kuda di depan menteri: buah itu boleh bergerak, tetapi harganya mahal.',
        },
        e5: {
          say: 'Dan pin **mutlak**: bila yang ada di belakang adalah raja. Saat itu buahnya sama sekali tak boleh bergerak, itu melanggar aturan. Di sini kuda di c3 dipin menteri hitam di b4.',
        },
        e6: {
          say: 'Refleks yang perlu dimiliki: saat buah lawan kena pin, serang sekali lagi. Ia tak bisa lari, dan akhirnya akan jatuh.',
        },
      },
      enfilade: {
        title: 'Tusukan',
        summary: 'Pin yang dibalik: buah berharga ada di depan, dan ia harus bergerak.',
        e1: {
          say: 'Tusukan adalah pin terbalik: buah berharga di depan, yang kurang berharga di belakang. Kamu menyerang yang pertama, ia harus menyingkir, dan kamu mengambil yang kedua.',
        },
        e2: {
          say: 'Di sini raja hitam di e8 dan benteng hitam di d8, di baris yang sama. Benteng putih yang datang ke baris itu memberi skak pada raja… dan mengincar benteng di belakangnya.',
        },
        e3: {
          say: 'Hal yang sama di sebuah garis. Benteng putih di a1 membidik benteng hitam di d1, tetapi yang ada di belakang justru raja putih. Ini tak boleh pernah kamu biarkan terjadi.',
        },
        e4: {
          say: 'Dalam praktik, cari tusukan setiap kali dua buah lawan segaris: baris yang sama, lajur yang sama, diagonal yang sama. Biasakan memeriksanya setiap langkah.',
        },
      },
      decouverte: {
        title: 'Serangan terbuka',
        summary:
          'Satu buah menyingkir dan membuka jalan buah lain. Dua ancaman dalam satu langkah.',
        e1: {
          say: 'Lihat garis ini: benteng putih di e1, kuda di e5, dan raja hitam di e8. Ketiganya di lajur e.',
        },
        e2: {
          say: 'Kuda menghalangi garis benteng. Kalau ia menyingkir, benteng langsung memberi skak. Dan kuda bebas ke mana saja: ia bisa pergi memakan sesuatu sementara lawan mengurus skaknya.',
        },
        e3: {
          say: 'Kirim kuda ke c6: ia memberi skak terbuka sekaligus menyerang dari petak barunya.',
          instruction: 'Mainkan kuda ke c6',
          hint: 'Langkah kuda apa pun membuka lajur. Pilih satu.',
        },
        e4: {
          say: 'Inilah taktik paling menguntungkan, karena lawan hanya bisa menjawab satu ancaman setiap kali, dan skak selalu didahulukan.',
        },
        e5: {
          say: 'Puncaknya adalah skak ganda: kuda memberi skak **dan** membuka benteng. Di situ tak ada pertahanan yang berhasil. Tak bisa makan, tak bisa menghalangi: raja harus bergerak, titik.',
        },
      },
      'elimination-defenseur': {
        title: 'Menyingkirkan penjaga',
        summary: 'Buah yang terjaga baik? Mulailah dengan menyingkirkan penjaganya.',
        e1: {
          say: 'Pion e5 dijaga kuda di c6. Jadi kamu tak bisa memakannya begitu saja. Tapi bagaimana kalau kuda itu menghilang?',
        },
        e2: {
          say: 'Itulah seluruh gagasannya: alih-alih menyerang sasaran, kamu menyerang pembelanya. Begitu penjaganya pergi, sasaran jatuh sendiri.',
        },
        e3: {
          say: 'Itulah sebabnya Pembukaan Spanyol dimulai dengan gajah ke b5: ia menyerang kuda di c6, yang menjaga pion e5. Ancaman tak langsung, dan itu membentuk seluruh pembukaan.',
        },
        e4: {
          say: 'Saat buah lawan menghalangimu, jangan menghantamnya terus. Tanyakan: siapa yang melindunginya? Lalu serang yang itu.',
        },
      },
      'echecs-prises-menaces': {
        title: 'Skak, makan, ancaman',
        summary:
          'Rutinitas tiga pertanyaan yang menemukan langkah pemenang. Jalankan sebelum setiap langkah.',
        e1: {
          say: 'Kamu sudah tahu motifnya. Yang sulit adalah melihatnya dalam partai, saat tak ada yang memberi tahu. Untuk itu ada rutinitas tiga kata: **skak**, **makan**, **ancaman**. Dalam urutan itu, dari langkah paling memaksa sampai yang paling tidak.',
        },
        e2: {
          say: 'Kata pertama: skak. Sebutkan semuanya, bahkan yang tampak konyol. Menterimu punya tiga: di b3, di d5, dan di d8. Di d8 ia dimakan. Di b3 ia tak memenangkan apa-apa. Dan di d5?',
          instruction: 'Beri skak yang memenangkan sesuatu',
          hint: 'Di d5 menteri mengenai raja di g8, dan di diagonal lainnya, benteng di a8.',
        },
        e3: {
          say: 'Raja harus menyingkir. Kata kedua: makan. Apa yang diserang dan tak dijaga? Benteng. Itu milikmu.',
          instruction: 'Makan benteng di a8',
          hint: 'Menteri naik di diagonal, dari d5 ke a8.',
        },
        e4: {
          say: 'Posisi baru. Jalankan rutinitasnya. Ada skak? Tidak. Ada yang bisa dimakan? Tidak juga. Tinggal kata ketiga: ancaman. Cari langkah yang menyerang dua hal sekaligus. Lihat gajah dan kuda hitam, berdampingan di baris yang sama.',
        },
        e5: {
          say: 'Pion biasa bisa menyerang keduanya. Yang mana, dan di mana?',
          instruction: 'Serang gajah dan kuda dengan pion',
          hint: 'Pion e4 melangkah ke e5: ia mengenai d6 dan f6, dan pion d4 melindunginya.',
        },
        e6: {
          say: 'Kuda lolos. Gajah tak bisa lolos pada saat yang sama. Itu milikmu.',
          instruction: 'Makan gajah di d6',
          hint: 'Pion e5 memakan secara diagonal, di d6.',
        },
        e7: {
          say: 'Itulah rutinitasnya: skak, makan, ancaman. Milikmu dulu, lalu milik lawan. Awalnya lambat. Setelah beberapa minggu cukup dua detik, dan kamu tak lagi melewatkan garpu, untukmu maupun melawanmu.',
        },
      },
      defendre: {
        title: 'Bertahan',
        summary: 'Buahmu diserang? Empat jawaban, dicoba berurutan.',
        e1: {
          say: 'Lawanmu mengancam sesuatu. Ada empat cara menjawab: makan penyerangnya, halangi garisnya, lari, atau serang balik. Coba dalam urutan itu. Di sini kuda hitam di c2 memberi skak pada rajamu dan menyerang bentengmu di a1.',
        },
        e2: {
          say: 'Pertanyaan pertama: bisakah kamu memakan penyerangnya? Kalau rajamu lari, benteng jatuh. Tetapi menterimu menjangkau kuda itu.',
          instruction: 'Makan kudanya',
          hint: 'Menteri di d1 tepat di samping kuda di c2.',
        },
        e3: {
          say: 'Jawaban kedua: halangi. Benteng hitam memberi skak di baris pertamamu. Kamu tak bisa memakannya, dan rajamu tak punya petak. Kamu perlu menaruh buah di antaranya.',
          instruction: 'Halangi dengan gajah di f1',
          hint: 'Gajah di d3 mundur ke f1. Kalau benteng memakannya, rajamu memakan benteng.',
        },
        e4: {
          say: 'Jawaban ketiga: lari. Pion h6 menyerang gajahmu di g5. Pion bernilai satu poin: menjaga gajah tak ada gunanya, pertukaran tetap merugikanmu dua poin. Bawa ke tempat aman.',
          instruction: 'Bawa gajah ke tempat aman',
          hint: 'Mundurkan gajah, misalnya ke h4 atau f4, atau tukar dengan kuda f6. Tapi jangan ke h6: pion g7 akan memakannya.',
        },
        e5: {
          say: 'Jawaban keempat, yang terindah: serangan balik. Menteri hitam menyerang bentengmu di a4. Kamu bisa memindahkannya. Tapi cari dulu ancaman yang lebih besar: skak yang juga menyerang hal lain.',
          instruction: 'Serang balik dengan skak',
          hint: 'Kuda melompat ke f6: skak pada raja, dan mengenai menteri di d7.',
        },
        e6: {
          say: 'Raja harus mengurus skak. Menteri tak sempat memakan bentengmu. Kini menteri itu milikmu.',
          instruction: 'Makan menteri di d7',
          hint: 'Kuda di f6 melompat ke d7.',
        },
        e7: {
          say: 'Ingat urutannya: makan, halangi, lari, serang balik. Dan yang terpenting, lihat ancaman sebelum ia menimpa. Itu rutinitas pelajaran sebelumnya yang diarahkan ke lawan: sebelum setiap langkah, tanyakan apa yang ingin ia lakukan.',
        },
      },
      sacrifice: {
        title: 'Pengorbanan',
        summary: 'Memberi materi demi sesuatu yang lebih baik: waktu, garis, raja yang telanjang.',
        e1: {
          say: 'Pengorbanan berarti sengaja memberi materi demi hal lain: membuka garis, menelanjangi raja, mendapat tiga tempo pengembangan.',
        },
        e2: {
          say: 'Pengorbanan klasik di f7: gajah menyerahkan diri untuk menarik raja hitam dari perlindungannya. Tiga poin lawan satu pion, tetapi raja akan berakhir di tengah papan.',
        },
        e3: {
          say: 'Bagaimana tahu pengorbanan itu benar? Hitung yang kamu dapat **dalam langkah**, bukan poin. Kalau lawan butuh tiga langkah untuk membawa rajanya pulang, kamu punya tiga langkah untuk mendatangkan buahmu.',
        },
        e4: {
          say: 'Aturan kehati-hatian bagi pemula: berkorbanlah hanya kalau kamu melihatnya sampai akhir. Pengorbanan yang tak bisa kamu jelaskan bukan pengorbanan, melainkan kehilangan satu buah.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — belajar, bermain, dan berkembang dalam catur',
    ogTitle: 'Le Coup Parfait — catur, akhirnya dijelaskan',
    androidApp: 'Aplikasi Android',
    privacy: 'Kebijakan privasi',
    deleteAccount: 'Hapus akunmu',
    installDesktop: 'Pasang di komputer',
    about: 'Tentang',
    admin: 'Administrasi',
    friends: 'Teman',
    analysis: 'Analisis partai',
    sharedAnalysis: 'Partai yang dianalisis',
    learn: 'Belajar',
    debut: 'Kemenangan pertama',
    debutDesc:
      'Belum pernah bermain catur? Buah catur, skakmat, dan kemenangan pertama dalam beberapa menit.',
    levelTest: 'Tes level',
    tier: 'Tingkatmu',
    principles: 'Prinsip dan daftar periksa',
    career: 'Karier',
    leaderboard: 'Papan peringkat',
    community: 'Komunitas',
    signIn: 'Masuk',
    correspondence: 'Korespondensi',
    credits: 'Kredit & lisensi',
    editor: 'Editor posisi',
    train: 'Latihan',
    study: 'Studi',
    studies: 'Studi',
    endgames: 'Permainan akhir',
    glossary: 'Glosarium',
    playFriend: 'Bermain melawan seseorang',
    playLichess: 'Melawan pemain Lichess',
    play: 'Main',
    local: 'Layar yang sama',
    computer: 'Melawan komputer',
    computerDesc: 'Lawan terkalibrasi, dari langkah pertama hingga grandmaster.',
    liveGame: 'Partai langsung',
    lesson: 'Partai pembelajaran',
    watch: 'Tonton partai',
    watchSomeone: 'Partai {pseudo}',
    forgotten: 'Lupa kata sandi',
    stakes: 'Apa yang dipertaruhkan dalam pembukaan',
    openings: 'Pembukaan',
    more: 'Semua yang lain',
    settings: 'Pengaturan',
    puzzles: 'Teka-teki',
    rush: 'Puzzle rush',
    duel: 'Duel teka-teki',
    reset: 'Kata sandi baru',
    stats: 'Statistik',
    tournament: 'Turnamen',
    tournaments: 'Turnamen',
    computerTournament: 'Turnamen melawan komputer',
    verify: 'Konfirmasi alamat',
    vision: 'Visi papan',
    lessonNotFound: 'Pelajaran tidak ditemukan',
  },

  crash: {
    title: 'Le Coup Parfait tidak bisa dimulai',
    blurb: 'Aplikasinya sendiri mengalami masalah. Mencoba lagi memuat ulang semuanya.',
    retry: 'Coba lagi',
    reference: 'Nomor insiden:',
  },

  bits: {
    challengeFrom: '{pseudo} menantangmu bermain',
    unrecognisedFormat: 'Format tidak dikenali',
    paste: 'Tempel',
    asImage: 'Gambar',
    flip: 'Balik',
    clear: 'Kosongkan',
    remove: 'Hapus',
    toMove: 'Giliran',
    beforeEachMove: 'Sebelum setiap langkah',
    except: 'Kecuali',
    syllabus: 'Program',
    refresh: 'Segarkan',
    chapter: 'Bab',
    undo: 'Urungkan',
    options: 'Opsi',
    seeMyTier: 'Lihat tingkatku',
    whichGames: 'Partai mana yang ditampilkan',
    watch: 'Tonton',
    back: 'Kembali',
    startPosition: 'Posisi awal',
    aNameAndPassword: 'nama pengguna dan kata sandi',
    freeNoEmail: 'gratis, tanpa wajib email',
    playArrow: 'Main →',
    nextMove: 'Langkah berikutnya',
    toEnd: 'Akhir',
    capturedPieces: 'Buah yang ditangkap',
    send: 'Kirim',
    goDeeper: 'Dalami',
    service: 'Layanan',
    load: 'Muat',
    mainNav: 'Navigasi utama',
    sections: 'Bagian',
    needsAccount: 'perlu akun',
    quickNav: 'Navigasi cepat',
    secondaryLinks: 'Tautan lain',
    erase: 'Hapus',
    invitation: 'Undangan',
    notification: 'Notifikasi',
    giveUp: 'Menyerah',
    reset: 'Atur ulang',
    analyse: 'Analisis',
    goPlay: 'Ayo main',
    deadLinkShort: 'Tautan tidak bisa dipakai',
    newRecord: 'Rekor baru!',
    show: 'Tampilkan',
    hide: 'Sembunyikan',
  },

  rest: {
    boardFixSquares: 'Perlu dibetulkan di papan: {cases}.',
    doorLearn: 'Belajar catur dari nol',
    doorAnalyse: 'Analisis partai',
    doorComputer: 'Main melawan komputer',
    createAccount: 'Buat akun',
    community: 'Komunitas',
    communityIntro:
      'Pemain lain dan apa yang kamu lakukan bersama mereka: membandingkan diri, bertemu lagi, dan melihat apa kata partaimu tentang permainanmu.',
    leaderboardBlurb:
      'Siapa yang bermain di sini dan di tingkat apa. Tiap kontrol waktu punya peringkat sendiri, teka-teki dihitung terpisah.',
    friendsBlurb:
      'Buku alamatmu: siapa yang daring, siapa yang menantangmu, dan tautan undangan bagi yang belum punya akun.',
    statsBlurb:
      'Apa kata partaimu tentang permainanmu: pembukaan dengan skor terendah, kontrol waktu yang cocok, jam saat kamu bermain buruk.',
    serverDown: 'Server tidak bisa dihubungi.',
    changeAvatar: 'Ganti avatar',
    pickAvatar: 'Pilih avatar',
    yourAvatar: 'Avatarmu',
    subscribeFailed: 'Langganan gagal disimpan.',
    browserRefused: 'Browser menolak langganan.',
    settingNotSaved: 'Pengaturan tidak tersimpan.',
    sendFailed: 'Pengiriman gagal.',
    requestFailed: 'Permintaan gagal.',
    replayAnswer: 'Dengarkan lagi jawabannya',
    askPlaceholder: 'Ajukan pertanyaanmu…',
    askAboutPosition: 'Ajukan pertanyaan tentang posisi ini',
    driverChessnutUsb: 'Chessnut lewat kabel',
    driverChessnutUsbModels: 'Air, Air+, Pro (eksperimental)',
    driverMillenniumUsb: 'Millennium lewat kabel',
    driverMillenniumUsbModels: 'ChessLink lewat USB',
    driverPegasusModels: 'deteksi keberadaan buah, dengan LED',
    driverDgtModels: 'e-Board, Smart Board, USB-C (tanpa LED)',
    noBluetooth: 'Browser ini tidak mendukung Bluetooth.',
    noHid: 'Browser ini tidak mendukung WebHID.',
    noSerial: 'Browser ini tidak mendukung Web Serial.',
    noStreams: 'Port serial tidak menyediakan baca maupun tulis.',
    connectFailed: 'Tidak bisa terhubung.',
    gattFailed: 'Koneksi GATT gagal.',
    noCardChosen: 'Belum ada papan yang dipilih.',
    cardDisconnected: 'Papan terputus.',
    cardDisconnectedWhy: 'Papan terputus: {raison}',
    boardMismatch: 'Papan tidak cocok dengan partai. Kembalikan buah ke tempatnya.',
    levelBeginner: 'Pemula',
    levelIntermediate: 'Menengah',
    levelAdvanced: 'Mahir',
    copyPosition: 'Salin posisi (Ctrl+Shift+C)',
    positionCopied: 'Posisi disalin',
    copyFailed: 'Tidak bisa menyalin',
    clipboardRefused: 'Browser tidak mengizinkan akses ke papan klip.',
    searchPlayer: 'Cari pemain…',
    searchPlayerAria: 'Cari pemain di direktori',
    nobodyByThatName: 'Tidak ada yang bernama itu di direktori.',
    whiteToMove: 'Giliran Putih',
    blackToMove: 'Giliran Hitam',
    whiteFlagged: 'Waktu habis: bendera Putih jatuh.',
    blackFlagged: 'Waktu habis: bendera Hitam jatuh.',
    promotionChoice: 'Pilihan buah promosi',
    chapterDone: 'Bab selesai',
    wellPlayed: 'Bagus sekali',
    hideOpening: 'Sembunyikan nama pembukaan',
    hideOpeningTitle: 'Sembunyikan (bisa diaktifkan lagi di pengaturan)',
    won: 'menang',
    lost: 'kalah',
    drawn: 'remis',
    noResult: 'tanpa hasil',
    white: 'Putih',
    black: 'Hitam',
    rowStart: 'Lihat awal baris',
    rowNext: 'Lihat sisa baris',
    maiaDown: 'Maia tidak dapat dijangkau.',
    engineCouldntPlay: 'Mesin tidak bisa melangkah. Coba lagi atau muat ulang halaman.',
    unreadableResponse: 'Jawaban penyedia tidak terbaca.',
    noStream: 'Penyedia tidak mengirim aliran data.',
    evalOverTime: 'Perubahan evaluasi sepanjang partai',
    previousMove: 'Langkah sebelumnya',
    seeYouSoon: 'Sampai jumpa!',
    installApp: 'Pasang aplikasi',
    theOpponent: 'lawan',
    theComputer: 'komputer',
    justNow: 'baru saja',
    liveServerDown: 'Server partai tidak dapat dijangkau. Sementara itu, lawan komputer dulu.',
    explorer: 'Penjelajah',
    openingExplorer: 'Penjelajah pembukaan',
    computerTournament: 'Turnamen melawan komputer',
    today: 'hari ini,',
    ratingCurveAria:
      'Rating {categorie}: {depart} di awal, {arrivee} hari ini, dari {parties} partai.',
    askEngineConfirm:
      'Minta langkah terbaik dari mesin?\n\nLawanmu akan diberi tahu di obrolan partai.',
  },

  catalog: {
    setMaison: 'Buatan sendiri',
    setMaisonHint: 'Enam bentuk padat yang tetap jelas saat kecil.',
    setStauntonHint: 'Standar turnamen sejak 1849.',
    setMeridaHint: 'Garis tegas, sangat mudah dibaca saat kecil.',
    setAlphaHint: 'Siluet padat, tanpa detail berlebihan.',
    setChessnutHint: 'Sederhana dan modern.',
    setFantasy: 'Fantasi',
    setFantasyHint: 'Bentuk terpahat, bayangan lembut.',
    setCeltic: 'Kelt',
    setCelticHint: 'Anyaman dan garis ukir.',
    setSpatial: 'Antariksa',
    setSpatialHint: 'Bentuk futuristis dengan perspektif.',
    setRhosHint: 'Warna datar, domain publik.',
    setPixelHint: 'Penghormatan untuk papan 8-bit.',
    setLetter: 'Huruf',
    setLetterHint: 'Hanya huruf awal: paling mudah dibaca.',
    boardAurore: 'Aurora',
    boardNoyer: 'Kenari',
    boardMarbre: 'Marmer',
    boardArdoise: 'Batu sabak',
    boardMousse: 'Lumut',
    boardPapier: 'Kertas',
    boardNeon: 'Neon',
    boardSepia: 'Sepia',
    matIvory: 'Gading',
    matMarble: 'Marmer',
    matGlass: 'Kaca',
    colClassic: 'Gading dan eboni',
    colClassicHint: 'Warna set turnamen sungguhan.',
    colPure: 'Putih dan hitam',
    colPureHint: 'Kontras tertinggi, tanpa ragu.',
    colWood: 'Maple dan kenari',
    colWoodHint: 'Dua kayu yang hangat.',
    colMarble: 'Marmer',
    colMarbleHint: 'Dingin seperti batu.',
    colTheme: 'Ikuti tema',
    colThemeHint: 'Buah catur mengambil warna papan.',
    colCustom: 'Khusus',
    colCustomHint: 'Pilih sendiri kedua warnanya.',
    careerGate: 'Karier memerlukan akun',
    careerGateWhy:
      'Dua belas bab dan kemajuan yang tersimpan: tak ada artinya kalau hilang saat tab ditutup.',
    careerGain1: 'Bintang, pangkat, dan pencapaianmu tersimpan',
    careerGain2: 'Lanjut dari tempat terakhir, di perangkat mana pun',
    careerGain3: 'Lawan sesuai tingkat aslimu, bab demi bab',
    tourneyGate: 'Turnamen memerlukan akun',
    tourneyGateWhy:
      'Arena memasangkan pemain selama beberapa babak: arena harus bisa menemukanmu di antara partai.',
    tourneyGain1: 'Buat arena dan daftarkan pemain lain',
    tourneyGain2: 'Klasemen yang berlanjut dari babak ke babak',
    tourneyGain3: 'Turnamen tunggal melawan komputer, dengan tabelnya',
    friendsGate: 'Daftar teman memerlukan akun',
    friendsGateWhy: 'Teman saling menemukan lewat nama pengguna: jadi kamu perlu punya.',
    friendsGain1: 'Tantang seseorang dengan sekali klik, tanpa tautan',
    friendsGain2: 'Lihat siapa yang daring dan siapa yang menunggu langkahmu',
    friendsGain3: 'Tautan undangan atas namamu',
    corrGate: 'Korespondensi memerlukan akun',
    corrGateWhy:
      'Partai yang berlangsung berhari-hari harus mengenalimu setiap kali kembali, kalau tidak hilang saat tab pertama ditutup.',
    corrGain1: 'Beberapa partai sekaligus, sesuai iramamu',
    corrGain2: 'Penghitung yang memberi tahu di mana giliranmu',
    corrGain3: 'Tak ada yang harus dibiarkan terbuka di antara dua langkah',
    statsGate: 'Statistik memerlukan akun',
    statsGateWhy:
      'Dihitung dari partai yang tersimpan: tanpa akun, tak ada partai yang dimiliki siapa pun.',
    statsGain1: 'Akurasi dan perkiraan Elo-mu, partai demi partai',
    statsGain2: 'Pembukaan yang paling sering kamu mainkan dan hasilnya',
    statsGain3: 'Fase partai yang paling banyak merugikan poinmu',
    studiesGate: 'Studi memerlukan akun',
    studiesGateWhy:
      'Studi adalah milikmu dan tetap ada lain kali: harus diketahui siapa pemiliknya.',
    studiesGain1: 'Posisi berkomentar, disimpan dan dilanjutkan',
    studiesGain2: 'Variasimu tersimpan bersama komentarnya',
    dailyGate: 'Tantangan harian memerlukan akun',
    dailyGateWhy:
      'Posisi yang sama untuk semua, sekali sehari: ini rentetan, dan rentetan dihitung dari waktu ke waktu.',
    dailyGain1: 'Hari berturut-turut dan rekormu',
    dailyGain2: 'Target hari itu dan poinnya',
    dailyGain3: 'Teka-teki biasa tetap bebas dan tanpa batas',
  },

  announce: {
    fromTeam: 'Sepatah kata dari tim',
    forYou: 'Pesan untukmu',
    signed: 'dari {auteur}',
    dismiss: 'Tutup pesan ini',
  },

  admin: {
    title: 'Administrasi',
    tabTools: 'Alat',
    halfMovesGames: '{n} partai',
    announceSend: 'Kirim',
    notFound: 'Halaman ini tidak ada',
    tryAgain: 'Coba lagi sebentar.',
    serverDown: 'Server tidak bisa dihubungi.',
    modeComputer: 'Melawan komputer',
    modeTournament: 'Turnamen',
    modeCorrespondence: 'Korespondensi',
    paceRapid: 'Cepat',
    paceClassical: 'Klasik',
    puzzles: 'Teka-teki',
    statusCheckmate: 'Skakmat',
    statusResign: 'Menyerah',
    statusTimeout: 'Waktu habis',
    statusStalemate: 'Pat',
    filterAll: 'Semua',
    filterOnline: 'Daring',
    actionImpossible: 'Tindakan tidak bisa dilakukan.',
    search: 'Cari',
    online: 'daring',
    gamesCount: '{n} partai',
    password: 'Kata sandi',
    onlineMeasure: 'Daring',
    toFix: 'Perlu diperbaiki',
    recentGames: 'Partai terakhir',
    white: 'Putih',
    black: 'Hitam',
    deleteGame: 'Hapus partai ini',
  },

  parts: {
    avatarChess: 'Catur',
    avatarChessHint: 'Buah caturnya sendiri, agar tetap sesuai tema.',
    avatarAnimals: 'Hewan',
    avatarAnimalsHint: 'Paling mudah dikenali dalam ukuran kecil.',
    avatarCreatures: 'Makhluk',
    avatarCreaturesHint: 'Bagi yang menyukai khayalan.',
    avatarNature: 'Alam',
    avatarNatureHint: 'Sederhana, jelas, tanpa pamer.',
    avatarObjects: 'Benda',
    avatarObjectsHint: 'Sedikit karakter, tanpa maskot.',
    checkmate: 'Skakmat',
    gains: 'Untung {n} poin',
    gainsOne: 'Untung {n} poin',
    loses: 'Rugi {n} poin',
    losesOne: 'Rugi {n} poin',
    evenTrade: 'Tukar seimbang',
    safeSquare: 'Petak aman',
    withCheck: ' · skak',
    defaultVoice: 'suara bawaan',
    systemDefaultVoice: 'suara bawaan sistem',
    neuralDown: 'Server suara neural tidak menjawab.',
    engineSlow: 'Mesin terlalu lama untuk mulai.',
    engineStopped: 'Mesin berhenti',
    engineNotStarted: 'Mesin belum berjalan',
    analysisCancelled: 'Analisis dibatalkan',
    positionRejected: 'Posisi tidak sah: mesin tidak bisa menganalisisnya.',
    iaUnreadable: 'Jawaban penyedia tidak terbaca.',
    iaNoStream: 'Penyedia tidak mengirim aliran data.',
    loading3d: 'Memuat 3D…',
    iaModelUnavailable: 'Model ini tidak tersedia untuk kuncimu. Pilih yang lain dari daftar.',
    iaKeyRefused: 'Kuncimu ditolak. Periksa di pengaturan.',
    iaOutOfCredit: 'Kreditmu di penyedia ini habis.',
    iaNoSuchModel: 'Model ini tidak ada di penyedia tersebut. Pilih yang lain.',
    iaTooMany: 'Terlalu banyak permintaan berturut-turut. Tunggu beberapa detik.',
    iaUnreachable:
      'Layanan tidak terjangkau. Jika berjalan di komputermu, izinkan ia menjawab halaman web (variabel OLLAMA_ORIGINS untuk Ollama).',
    iaTimeout: 'Penyedia terlalu lama menjawab.',
    iaPickModel: 'Pilih model dulu.',
    iaEnterKey: 'Masukkan kuncimu dulu.',
    iaServerError: 'Penyedia sedang bermasalah (galat {code}). Coba lagi sebentar lagi.',
    iaNoProvider: 'Belum ada penyedia yang diatur.',
  },

  common: {
    readMore: 'Baca selengkapnya',
    moveNumber: 'Langkah {n}',
    moveNumberLower: 'langkah {n}',
    by: 'oleh {nom}',
    assistant: 'Asisten',
    evaluation: 'Evaluasi: {valeur}',
    minutes: '{n} mnt',
    minutesPlusSeconds: '{min} mnt + {s} dtk',
    seconds: '{n} dtk',
    gamesShort: '{n} p.',
    white: 'Putih',
    black: 'Hitam',
    bullet: 'Bullet',
    blitz: 'Blitz',
    rapid: 'Cepat',
    classical: 'Klasik',
    correspondence: 'Korespondensi',
    puzzle: 'Teka-teki',
    versus: 'lawan {nom}',
    loading: 'Memuat…',
    error: 'Kesalahan',
    retry: 'Coba lagi',
    cancel: 'Batal',
    confirm: 'Konfirmasi',
    close: 'Tutup',
    save: 'Simpan',
    back: 'Kembali',
    next: 'Berikutnya',
    previous: 'Sebelumnya',
    copy: 'Salin',
    copied: 'Tersalin!',
    share: 'Bagikan',
    yes: 'Ya',
    no: 'Tidak',
    of: 'dari',
    you: 'Kamu',
    computer: 'Komputer',
    guest: 'Tamu',
    anonymous: 'Anonim',
  },
}
