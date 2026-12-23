import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en indonésien. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: null,
  formes: {
    nu: formes('pion', 'kuda', 'gajah', 'benteng', 'menteri', 'raja', 'buah'),
    mu: formes('pionmu', 'kudamu', 'gajahmu', 'bentengmu', 'menterimu', 'rajamu', 'buahmu'),
  },
  points: { other: '{n} poin materi' },
  phrases: {
    cible: '{p|nu} di {c}',
    avec: '{p|nu} di {c}',
    defenseur: '{p|nu} di {c}',
    et: ' dan ',
    ou: ' atau ',
    'pourquoi.deux': '{p|Nu} di {c} menyerang {x} dan {y} sekaligus: salah satunya akan jatuh.',
    'pourquoi.un': '{p|Nu} di {c} menyerang {x}.',
    'pourquoi.defendu': ' Petak itu dijaga {x}.',
    'mots.petitRoque': 'rokade pendek: raja berlindung di sisi raja',
    'mots.grandRoque': 'rokade panjang: raja berlindung di sisi menteri',
    'mots.va': '{p|nu} ke {c}',
    'mots.prend': '{p|nu} makan di {c}',
    'mots.promotion': ' dan berpromosi menjadi {p|nu}',
    'mots.echec': ', dengan skak',
    'mots.mat': ', dan itu skakmat',
    'hangingPiece.toi': '{p|Mu} di {c} kurang terjaga: ia akan jatuh, rugi {points}.',
    'hangingPiece.lui': '{p|Nu} lawan di {c} kurang terjaga: ia akan jatuh, rugi {points}.',
    'hangingPiece.gain': '{p|Nu} lawan di {c} tidak terjaga: {points} bisa didapat.',
    'hangingPiece.perte': '{p|Mu} di {c} dalam bahaya: {points} dipertaruhkan.',
    fork: 'Garpu: {p|nu} di {c} menyerang {n} buah sekaligus ({cases}). Lawan tak bisa menyelamatkan semuanya.',
    'fork.subie': 'Garpu: {p|nu} di {c} menyerang {n} buah sekaligus ({cases}).',
    'pin.absolu':
      'Pin mutlak: {p|nu} di {c} berdiri di depan rajanya sendiri di {d} dan sama sekali tak bisa bergerak, jadi bisa diserang dengan tenang.',
    pin: 'Pin: {p|nu} di {c} tak bisa menyingkir tanpa merelakan {x}.',
    skewer: 'Tusukan: {p|nu} di {c} harus menyingkir, dan kepergiannya menjatuhkan {x}.',
    'discoveredAttack.echec':
      'Skak terbuka: petak {d} kosong dan membuka garis {p|nu} di {c} ke raja. Skak harus dijawab, tak ada pilihan lain.',
    discoveredAttack:
      'Serangan terbuka: petak {d} yang kini kosong membuka garis {p|nu} di {c} ke {e}.',
    doubleCheck: 'Skak ganda! Tak bisa memakan atau menghalangi: raja harus bergerak, titik.',
    removingTheDefender:
      'Menyingkirkan penjaga: makan di {c} menghilangkan penjaga {cases}, yang kini bisa dimakan.',
    overloadedPiece:
      '{p|Nu} di {c} terbebani: ia menjaga {cases} sekaligus. Serang salah satunya, yang lain akan jatuh.',
    trappedPiece: '{p|Nu} di {c} terjebak: semua petak pelariannya dijaga. Ia tak tertolong.',
    backRankMate:
      'Awas baris belakang: raja di {c} terkurung pionnya sendiri. Benteng atau menteri di baris ini langsung memberi mat.',
    smotheredMate:
      'Mat tercekik: raja terkurung buahnya sendiri, dan kuda melompati semua pertahanan.',
    'mateIn1.toi': 'Ada mat satu langkah, dan itu milikmu.',
    'mateIn1.lui': 'Awas: lawan punya mat satu langkah.',
    'mateIn.toi': 'Kamu punya mat paksa dalam {n} langkah{ligne}.',
    'mateIn.lui': 'Lawan punya mat paksa dalam {n} langkah{ligne}.',
    'mateThreat.toi': 'Kamu mengancam mat: kalau lawan tidak menangkisnya, selesai sudah.',
    'mateThreat.lui': 'Kamu diancam mat: harus segera ditangkis.',
    'sacrifice.perdant':
      'Pengorbanan di {c}: {points} dilepas tanpa imbalan. Mesin tak melihat serangan atau garis terbuka yang sepadan.',
    'sacrifice.gagnant':
      'Pengorbanan di {c}: {points} dilepas, dan sepadan. Yang diberikan posisi lebih berat daripada buahnya.',
    sacrifice:
      'Pengorbanan di {c}: {points} dilepas demi keuntungan lain: waktu, garis terbuka, raja yang terbuka.',
    promotion: 'Pion mencapai {c} dan menjadi menteri.',
    underPromotion: 'Promosi rendah menjadi {p|nu}: menteri tidak akan berhasil di sini.',
    enPassant: 'En passant: di {c}, memakan pion yang baru saja maju dua petak.',
    passedPawn:
      'Pion bebas di {c}: tak ada lagi pion lawan yang bisa menghentikannya. Di permainan akhir ia sering menentukan.',
    protectedPassedPawn:
      'Pion bebas **terlindung** di {c}: ditopang pion lain, ini salah satu aset terbaik.',
    isolatedPawn:
      'Pion terisolasi di {c}: tak ada pion sendiri yang bisa menjaganya. Ia sasaran jangka panjang.',
    doubledPawns: 'Pion ganda di {c}: keduanya saling menghalangi.',
    backwardPawn:
      'Pion terbelakang di {c}: tak ada pion yang bisa menopangnya lagi, dan petak di depannya dikuasai lawan.',
    outpost:
      'Pos terdepan di {c}: buahnya ditopang pion, dan tak ada pion lawan yang bisa mengusirnya.',
    'bishopPair.toi': 'Kamu punya pasangan gajah: buka posisinya, nilainya akan terus naik.',
    'bishopPair.lui':
      'Lawan punya pasangan gajah: jaga posisi tetap tertutup, kalau tidak nilainya akan terus naik.',
    'badBishop.toi': 'Gajah buruk di {c}: pionmu berdiri di petak sewarna dan mencekiknya.',
    'badBishop.lui': 'Gajah buruk di {c}: pion lawan berdiri di petak sewarna dan mencekiknya.',
    'openFile.toi': 'Bentengmu di {c} menguasai lajur terbuka, tempat idealnya.',
    'openFile.lui': 'Benteng lawan di {c} menguasai lajur terbuka, tempat idealnya.',
    semiOpenFile:
      'Lajur setengah terbuka untuk benteng di {c}: pion lawan di lajur itu adalah sasaran.',
    seventhRank:
      'Benteng di baris ketujuh, di {c}: ia menyapu pion dan mengurung raja di baris belakangnya.',
    exposedKing:
      'Raja lawan di {c} terbuka. Saatnya membawa buah ke arahnya, bukan menghitung materi.',
    'exposedKing.subi': 'Rajamu di {c} terbuka. Amankan dulu sebelum menyerang.',
    'kingSafety.toi': 'Rajamu aman: kamu bisa bermain di sayap tanpa khawatir.',
    'kingSafety.lui': 'Raja lawan aman: serangan langsung kepadanya akan mahal.',
    development: 'Masih ada {n} buah di petak awalnya ({cases}). Keluarkan sebelum menyerang.',
    'development.adverse':
      'Lawan masih punya {n} buah di petak awalnya ({cases}). Buka permainan sebelum mereka keluar.',
    'centreControl.toi':
      'Kamu menguasai pusat: buahmu punya lebih banyak petak daripada buah lawan.',
    'centreControl.lui': 'Lawan menguasai pusat: buahnya punya lebih banyak petak daripada buahmu.',
    oppositeCastling:
      'Rokade berlawanan: dorong pionmu ke raja lawan dan hitung temponya. Ini adu cepat.',
    fianchetto: 'Gajah fianchetto di {c}: ia menguasai seluruh diagonal panjang.',
    'opposition.toi': 'Kamu memegang oposisi: raja lawan harus mengalah.',
    'opposition.lui': 'Lawan memegang oposisi: rajamu harus mengalah.',
    'rookBehindPasser.toi': 'Bentengmu di {c} berdiri di belakang pion bebas, tepat di tempatnya.',
    'rookBehindPasser.lui':
      'Benteng lawan di {c} berdiri di belakang pion bebas, tepat di tempatnya.',
    'wrongBishop.toi':
      'Gajah salah warna: gajahmu tidak menguasai petak promosi, permainan akhirnya remis secara teori.',
    'wrongBishop.lui':
      'Gajah salah warna: gajah lawan tidak menguasai petak promosi, permainan akhirnya remis secara teori.',
    kingActivity:
      'Di permainan akhir, majukan rajamu: nilainya setara satu perwira ringan tambahan.',
    zugzwang: 'Zugzwang: lawan wajib melangkah, dan setiap langkah memperburuk posisinya.',
    blockade: 'Blokade di {c}: pion bebas lawan terhenti total.',
    'spaceAdvantage.toi': 'Ruangmu lebih luas: hindari pertukaran, lawan kekurangan petak.',
    'spaceAdvantage.lui': 'Ruang lawan lebih luas: cari pertukaran, buahmu kekurangan petak.',
    xRayAttack: 'Serangan sinar-X ke {cases}.',
    connu: 'Ini masih langkah yang dikenal: posisi ini punya nama, {nom}.',
    mieux: 'Lebih baik {coup}.',
    exemple: 'Misalnya: {ligne}.',
    'suite.tuJoues': 'kamu memainkan {c}',
    'suite.ilJoue': 'lawan memainkan {c}',
    'suite.tuReponds': 'kamu menjawab {c}',
    'suite.ilRepond': 'lawan menjawab {c}',
    cetaitMat: 'Itu tadi mat.',
    ceCoupPrend: 'Langkah ini memakan {p|nu} di {c}.',
    'titre.brilliant': '{san} — brilian!',
    'titre.great': '{san} — satu-satunya langkah yang bertahan.',
    'titre.best': '{san} — langkah terbaik.',
    'titre.excellent': '{san} — sangat baik.',
    'titre.good': '{san} — langkah bagus.',
    'titre.book': '{san} — langkah teori.',
    'titre.forced': '{san} — langkah terpaksa.',
    'titre.inaccuracy': '{san} — kurang akurat.',
    'titre.mistake': '{san} — kesalahan.',
    'titre.miss': '{san} — kemenangan terlewat.',
    'titre.blunder': '{san} — blunder: peluang menang turun {n} poin.',
    'verdict.brilliant': 'Brilian',
    'verdict.great': 'Langkah hebat',
    'verdict.best': 'Langkah terbaik',
    'verdict.excellent': 'Sangat baik',
    'verdict.good': 'Langkah bagus',
    'verdict.book': 'Langkah teori',
    'verdict.forced': 'Langkah terpaksa',
    'verdict.inaccuracy': 'Kurang akurat',
    'verdict.mistake': 'Kesalahan',
    'verdict.miss': 'Kemenangan terlewat',
    'verdict.blunder': 'Blunder',
    'apres.blancGagne': 'Setelah langkah ini, posisi Putih menang.',
    'apres.blancMieux': 'Setelah langkah ini, Putih jelas lebih baik.',
    'apres.blancLeger': 'Setelah langkah ini, Putih sedikit lebih baik.',
    'apres.egal': 'Setelah langkah ini, posisi tetap seimbang.',
    'apres.noirLeger': 'Setelah langkah ini, Hitam sedikit lebih baik.',
    'apres.noirMieux': 'Setelah langkah ini, Hitam jelas lebih baik.',
    'apres.noirGagne': 'Setelah langkah ini, posisi Hitam menang.',
    'apres.matBlanc': 'Setelah langkah ini, Putih menang: mat dalam {n} langkah.',
    'apres.matNoir': 'Setelah langkah ini, Hitam menang: mat dalam {n} langkah.',
    'roque.petit.toi':
      'Rajamu berlindung di sisi raja, di balik pionnya, dan bentengmu masuk permainan lewat pusat. Inilah langkah paling menguntungkan di pembukaan: dua masalah selesai sekaligus.',
    'roque.petit.lui':
      'Raja lawan berlindung di sisi raja, di balik pionnya, dan bentengnya masuk permainan lewat pusat.',
    'roque.grand.toi':
      'Rajamu berlindung di sisi menteri, di balik pionnya, dan bentengmu masuk permainan lewat pusat. Inilah langkah paling menguntungkan di pembukaan: dua masalah selesai sekaligus.',
    'roque.grand.lui':
      'Raja lawan berlindung di sisi menteri, di balik pionnya, dan bentengnya masuk permainan lewat pusat.',
    'attaque.toi': 'Dari {c}, {p|mu} menyerang {liste}.',
    'attaque.lui': 'Dari {c}, {p|nu} lawan menyerang {liste}.',
    'centre.toi': 'Langkah ini menguasai {cases} di pusat: ruang menentukan kebebasan buahmu.',
    'centre.lui': 'Langkah ini menguasai {cases} di pusat: ruang menentukan kebebasan buah lawan.',
    'protege.toi': '{p|Mu} di {c} kini menjaga {x}.',
    'protege.lui': '{p|Nu} lawan di {c} kini menjaga {x}.',
    'reste.un.toi':
      'Satu buah lagi masuk permainan. Tinggal satu di rumah: keluarkan sebelum memulai apa pun.',
    'reste.un.lui': 'Satu buah lawan lagi masuk permainan. Tinggal satu di rumah.',
    'reste.toi':
      'Satu buah lagi masuk permainan. Masih ada {n} di rumah: serangan dengan dua buah hampir selalu gagal.',
    'reste.lui':
      'Satu buah lawan lagi masuk permainan. Masih ada {n} di rumah: serangan dengan dua buah hampir selalu gagal.',
    'ouvreLeFou.toi':
      'Langkah ini membuka diagonal: gajahmu bisa ke {c} dan menguasai diagonal panjang dari tempat aman.',
    'ouvreLeFou.lui':
      'Langkah ini membuka diagonal: gajah lawan bisa ke {c} dan menguasai diagonal panjang dari tempat aman.',
    attente:
      'Langkah ini menutup {c} bagi buah pihak lain. Ini langkah menunggu: tidak menciptakan apa-apa, melainkan mencegah.',
    'soutien.toi':
      'Pionmu di {c} menopang pion lain di {d}: dua pion yang saling menopang jauh lebih berharga daripada dua pion terisolasi.',
    'soutien.lui':
      'Pion lawan di {c} menopang pion lain di {d}: dua pion yang saling menopang jauh lebih berharga daripada dua pion terisolasi.',
    avance:
      'Pion ini maju ke {c} dan merebut ruang: setiap petak yang didapat hilang dari buah pihak lain.',
    prepare:
      'Pion ini mempersiapkan medan tanpa risiko: ia membuka petak untuk buahnya dan tetap di luar jangkauan.',
    'colonneLibre.toi': 'Lajur {c} terbuka di depan bentengmu: di situlah ia paling berharga.',
    'colonneLibre.lui': 'Lajur {c} terbuka di depan benteng lawan: di situlah ia paling berharga.',
    'prise.toi': 'Kamu memakan {p|nu} di {c}.',
    'prise.lui': 'Lawan memakan {p|mu} di {c}.',
    'sansReprise.toi': 'Tak ada buah lawan yang bisa mengambil kembali di {c}.',
    'sansReprise.lui': 'Tak ada buahmu yang bisa mengambil kembali di {c}.',
    'echange.toi':
      'Lawan bisa mengambil kembali di {c} dengan {liste}, tetapi itu pertukaran: {a|nu} dengan {b|nu}, materi tetap seimbang.',
    'echange.lui':
      'Kamu bisa mengambil kembali di {c} dengan {liste}: itu pertukaran, {a|nu} dengan {b|nu}, materi tetap seimbang.',
    'change.toi': 'Walau lawan mengambil kembali di {c}, kamu untung: dapat {a|nu}, lepas {b|nu}.',
    'change.lui':
      'Walau kamu mengambil kembali di {c}, lawan untung: ia dapat {a|nu}, lepas {b|nu}.',
    'bilan.ouverture': 'Kamu memainkan {nom} ({eco}), mengikuti teori selama {n} setengah langkah.',
    'bilan.remarquables':
      'Langkah menonjol: {n}. Kamu menemukan kemungkinan yang akan dilewatkan banyak orang.',
    'bilan.phase.opening': '{n} kesalahanmu terkumpul di pembukaan.',
    'bilan.phase.middlegame': '{n} kesalahanmu terkumpul di permainan tengah.',
    'bilan.phase.endgame': '{n} kesalahanmu terkumpul di permainan akhir.',
    'bilan.titre.tresHaut': 'Partai tingkat sangat tinggi: akurasi {pct}%.',
    'bilan.titre.belle': 'Partai bagus: akurasi {pct}% dan sedikit waktu terbuang.',
    'bilan.titre.inegale':
      'Partai naik turun: ada temuan sungguhan, tetapi juga blunder yang perlu diperbaiki ({n}).',
    'bilan.titre.sansGaffe': 'Tanpa blunder: itulah dasarnya, dan kamu menjaganya. Akurasi {pct}%.',
    'bilan.titre.progres': 'Akurasi {pct}%. Di sini kamu bisa maju dengan cepat.',
    'bilan.conseil.enPrise':
      'Kelemahanmu hari ini: buah yang tak terjaga. Sebelum setiap langkah, luangkan dua detik untuk melihat apa yang diserang lawan.',
    'bilan.conseil.fourchette':
      'Garpu merugikanmu besar. Kenali petak tempat seekor kuda bisa mencapai dua buahmu sekaligus.',
    'bilan.conseil.clouage':
      'Awas pin: buah di depan raja atau menterimu tak bisa lagi bergerak, dan semua bisa menyerangnya.',
    'bilan.conseil.couloir':
      'Baris belakang. Beri rajamu petak pelarian begitu bentengmu meninggalkan baris belakang.',
    'bilan.conseil.ralentir':
      'Prioritas utama: pelan-pelan. Sebagian besar poinmu hilang karena langkah terlalu cepat di posisi tenang.',
    'bilan.conseil.calcul':
      'Latih perhitungan pendek: selalu melihat dua langkah ke depan cukup untuk menghindari sebagian besar kesalahan ini.',
    'bilan.conseil.continuer':
      'Teruskan, dan tambahkan beberapa teka-teki taktik setiap hari untuk mempertajam mata.',
  },
}
