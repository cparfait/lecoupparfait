import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en turc. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'A', B: 'F', R: 'K', Q: 'V', K: 'Ş' },
  formes: {
    nu: formes('piyon', 'at', 'fil', 'kale', 'vezir', 'şah', 'taş'),
    acc: formes('piyonu', 'atı', 'fili', 'kaleyi', 'veziri', 'şahı', 'taşı'),
    gen: formes('piyonun', 'atın', 'filin', 'kalenin', 'vezirin', 'şahın', 'taşın'),
    dat: formes('piyona', 'ata', 'file', 'kaleye', 'vezire', 'şaha', 'taşa'),
    ile: formes('piyonla', 'atla', 'fille', 'kaleyle', 'vezirle', 'şahla', 'taşla'),
    senin: formes('piyonun', 'atın', 'filin', 'kalen', 'vezirin', 'şahın', 'taşın'),
    seninki: formes('piyonunu', 'atını', 'filini', 'kaleni', 'vezirini', 'şahını', 'taşını'),
    rakip: formes(
      'rakip piyon',
      'rakip at',
      'rakip fil',
      'rakip kale',
      'rakip vezir',
      'rakip şah',
      'rakip taş',
    ),
  },
  points: { other: '{n} puan' },
  phrases: {
    cible: '{c} karesindeki {p|acc}',
    avec: '{c} karesindeki {p|ile}',
    defenseur: '{c} karesindeki {p|nu}',
    et: ' ve ',
    ou: ' veya ',
    'pourquoi.deux':
      '{c} karesindeki {p|nu} aynı anda {x} ve {y} tehdit ediyor: ikisinden biri düşer.',
    'pourquoi.un': '{c} karesindeki {p|nu}, {x} tehdit ediyor.',
    'pourquoi.defendu': ' Onu {x} koruyor.',
    'mots.petitRoque': 'kısa rok: şah, şah kanadında güvene geçer',
    'mots.grandRoque': 'uzun rok: şah, vezir kanadında güvene geçer',
    'mots.va': '{p|nu} {c} karesine gider',
    'mots.prend': '{p|nu} {c} karesinde alır',
    'mots.promotion': ' ve {p|dat} dönüşür',
    'mots.echec': ', şah çekerek',
    'mots.mat': ', ve bu şah mat',
    'hangingPiece.toi':
      '{c} karesindeki {p|senin} yeterince korunmuyor: alınacak ve {points} kaybedeceksin.',
    'hangingPiece.lui': '{c} karesindeki {p|rakip} yeterince korunmuyor: {points} kazanılabilir.',
    'hangingPiece.gain': '{c} karesindeki {p|rakip} asılı: {points} kazanılabilir.',
    'hangingPiece.perte': '{c} karesindeki {p|senin} tehlikede: {points} kaybedebilirsin.',
    fork: 'Çatal: {c} karesindeki {p|nu} aynı anda {n} taşı tehdit ediyor ({cases}). Rakip hepsini kurtaramaz.',
    'fork.subie': 'Çatal: {c} karesindeki {p|nu} aynı anda {n} taşı tehdit ediyor ({cases}).',
    'pin.absolu':
      'Mutlak açmaz: {c} karesindeki {p|nu}, {d} karesindeki kendi şahının önünde kilitli. Hiç oynayamaz, rahatça saldırılabilir.',
    pin: 'Açmaz: {c} karesindeki {p|nu} çekilirse {x} kaptırır.',
    skewer: 'Şiş: {c} karesindeki {p|nu} çekilmek zorunda ve çekilince {x} açıkta bırakır.',
    'discoveredAttack.echec':
      'Açarak şah: {d} boşalınca {c} karesindeki {p|gen} şaha giden hattı açılır. Şahı savuşturmak gerekir, başka bir şey yapılamaz.',
    discoveredAttack:
      'Açarak saldırı: boşalan {d} karesi, {c} karesindeki {p|gen} {e} karesine giden hattını açar.',
    doubleCheck: 'Çifte şah! Ne almak ne araya girmek mümkün: şah oynamak zorunda, o kadar.',
    removingTheDefender:
      'Savunucuyu ortadan kaldırma: {c} karesindeki alış {cases} için korumayı kaldırır, artık orası alınabilir.',
    overloadedPiece:
      '{c} karesindeki {p|nu} aşırı yüklü: aynı anda {cases} karelerini koruyor. Birine saldır, öteki düşer.',
    trappedPiece: '{c} karesindeki {p|nu} tuzakta: bütün kaçış kareleri kapalı. Kurtuluşu yok.',
    backRankMate:
      'Son yataya dikkat: {c} karesindeki şah kendi piyonlarınca kapatılmış. O yatayda bir kale ya da vezir hemen mat eder.',
    smotheredMate:
      'Boğma mat: şah kendi taşlarının arasında hapis, at ise bütün savunmaların üzerinden atlıyor.',
    'mateIn1.toi': 'Tek hamlede mat var, üstelik senin için.',
    'mateIn1.lui': 'Dikkat: rakibinin tek hamlede matı var.',
    'mateIn.toi': '{n} hamlede zorunlu matın var{ligne}.',
    'mateIn.lui': 'Rakibinin {n} hamlede zorunlu matı var{ligne}.',
    'mateThreat.toi': 'Mat tehdidin var: rakip savuşturmazsa oyun biter.',
    'mateThreat.lui': 'Sana karşı mat tehdidi var: hemen savuşturman gerekir.',
    'sacrifice.perdant':
      '{c} karesinde feda: {points} verildi, karşılığında hiçbir şey yok. Motor bu kayba değecek ne bir saldırı ne de açık bir hat görüyor.',
    'sacrifice.gagnant':
      '{c} karesinde feda: {points} verildi ve buna değer. Konumun karşılığında verdiği şey taştan daha ağır basıyor.',
    sacrifice:
      '{c} karesinde feda: başka yerde üstünlük için {points} verildi: zaman, açık hatlar, açıkta bir şah.',
    promotion: 'Piyon {c} karesine ulaşır ve vezir olur.',
    underPromotion: 'Düşük terfi, {p|dat}: vezir burada işe yaramazdı.',
    enPassant: 'Geçerken alma: {c}, az önce iki kare ilerleyen piyonu alır.',
    passedPawn:
      '{c} karesinde geçer piyon: artık hiçbir rakip piyon onu durduramaz. Oyun sonunda bu çoğu zaman belirleyicidir.',
    protectedPassedPawn:
      '{c} karesinde **korunan** geçer piyon: başka bir piyonun desteğiyle, var olan en iyi kozlardan biri.',
    isolatedPawn:
      '{c} karesinde izole piyon: hiçbir dost piyon onu asla koruyamaz. Uzun vadeli bir hedef.',
    doubledPawns: '{c} karesinde çift piyonlar: birbirlerini engelliyorlar.',
    backwardPawn:
      '{c} karesinde geri piyon: artık hiçbir piyon onu destekleyemez ve önündeki kare kontrol altında.',
    outpost:
      '{c} karesinde ileri karakol: taşı bir piyon destekliyor ve hiçbir rakip piyon onu kovamaz.',
    'bishopPair.toi': 'Fil çifti sende: konumu aç, filler giderek değerlenir.',
    'bishopPair.lui': 'Fil çifti rakibinde: konumu kapalı tut, yoksa filler giderek değerlenir.',
    'badBishop.toi':
      '{c} karesinde kötü fil: piyonların onun rengindeki kareleri tutup onu boğuyor.',
    'badBishop.lui':
      '{c} karesinde kötü fil: rakip piyonlar onun rengindeki kareleri tutup onu boğuyor.',
    'openFile.toi': '{c} karesindeki kalen açık bir dikeyde: ideal yeri orası.',
    'openFile.lui': '{c} karesindeki rakip kale açık bir dikeyde: ideal yeri orası.',
    semiOpenFile: '{c} karesindeki kale için yarı açık dikey: o dikeydeki rakip piyon bir hedef.',
    seventhRank:
      'Kale yedinci yatayda, {c} karesinde: piyonları toplar ve şahı son yataya kapatır.',
    exposedKing:
      '{c} karesindeki rakip şah açıkta. Malzeme saymak yerine ona doğru taş getirme zamanı.',
    'exposedKing.subi': '{c} karesindeki şahın açıkta. Saldırıya geçmeden önce onu güvene al.',
    'kingSafety.toi': 'Şahın güvende: kanatlarda korkmadan oynayabilirsin.',
    'kingSafety.lui': 'Rakip şah güvende: ona doğrudan saldırmak pahalıya patlar.',
    development:
      '{n} taş hâlâ başlangıç karesinde ({cases}). Saldırıya geçmeden önce onları çıkar.',
    'development.adverse':
      'Rakibin {n} taşı hâlâ başlangıç karesinde ({cases}). Onlar çıkmadan oyunu aç.',
    'centreControl.toi': 'Merkez sende: taşlarının rakibinkinden daha çok karesi var.',
    'centreControl.lui': 'Merkez rakibinde: onun taşlarının seninkilerden daha çok karesi var.',
    oppositeCastling:
      'Ters yönlere rok: piyonlarını rakip şahın üzerine sür ve tempoları say. Bu bir yarış.',
    fianchetto: '{c} karesinde fiyanketto fili: bütün büyük çaprazı tutuyor.',
    'opposition.toi': 'Opozisyon sende: yol vermek zorunda olan rakip şah.',
    'opposition.lui': 'Opozisyon rakibinde: yol vermek zorunda olan senin şahın.',
    'rookBehindPasser.toi':
      '{c} karesindeki kalen geçer piyonun arkasında, tam olması gereken yerde.',
    'rookBehindPasser.lui':
      '{c} karesindeki rakip kale geçer piyonun arkasında, tam olması gereken yerde.',
    'wrongBishop.toi':
      'Yanlış renkli fil: senin filin terfi karesini kontrol etmiyor, oyun sonu teoride berabere.',
    'wrongBishop.lui':
      'Yanlış renkli fil: rakibin fili terfi karesini kontrol etmiyor, oyun sonu teoride berabere.',
    kingActivity: 'Oyun sonunda şahını ilerlet: fazladan bir hafif taşa bedeldir.',
    zugzwang: 'Zugzwang: rakip oynamak zorunda ve her hamle konumunu kötüleştiriyor.',
    blockade: '{c} karesinde blokaj: rakibin geçer piyonu durduruldu.',
    'spaceAdvantage.toi': 'Alan üstünlüğü sende: değişimlerden kaçın, rakibin karesi az.',
    'spaceAdvantage.lui': 'Alan üstünlüğü rakibinde: değişim ara, taşlarının karesi az.',
    xRayAttack: '{cases} üzerinde röntgen saldırısı.',
    connu: 'Hâlâ bilinen hamlelerdesin: bu konumun bir adı var, {nom}.',
    mieux: '{coup} daha iyiydi.',
    exemple: 'Örneğin: {ligne}.',
    'suite.tuJoues': 'sen {c} oynarsın',
    'suite.ilJoue': 'rakip {c} oynar',
    'suite.tuReponds': 'sen {c} ile karşılık verirsin',
    'suite.ilRepond': 'rakip {c} ile karşılık verir',
    cetaitMat: 'Bu mattı.',
    ceCoupPrend: 'Bu hamle {c} karesindeki {p|acc} alır.',
    'titre.brilliant': '{san} — parlak!',
    'titre.great': '{san} — ayakta tutan tek hamle.',
    'titre.best': '{san} — en iyi hamle.',
    'titre.excellent': '{san} — mükemmel.',
    'titre.good': '{san} — iyi hamle.',
    'titre.book': '{san} — kitap hamlesi.',
    'titre.forced': '{san} — zorunlu hamle.',
    'titre.inaccuracy': '{san} — küçük yanlış.',
    'titre.mistake': '{san} — hata.',
    'titre.miss': '{san} — kaçırılan fırsat.',
    'titre.blunder': '{san} — büyük hata: {n} puanlık kazanma şansı gitti.',
    'verdict.brilliant': 'Parlak',
    'verdict.great': 'Tek hamle',
    'verdict.best': 'En iyi hamle',
    'verdict.excellent': 'Mükemmel',
    'verdict.good': 'İyi hamle',
    'verdict.book': 'Kitap hamlesi',
    'verdict.forced': 'Zorunlu hamle',
    'verdict.inaccuracy': 'Küçük yanlış',
    'verdict.mistake': 'Hata',
    'verdict.miss': 'Kaçırılan fırsat',
    'verdict.blunder': 'Büyük hata',
    'apres.blancGagne': 'Bu hamleden sonra beyaz kazanan konumda.',
    'apres.blancMieux': 'Bu hamleden sonra beyaz açıkça daha iyi.',
    'apres.blancLeger': 'Bu hamleden sonra beyaz biraz daha iyi.',
    'apres.egal': 'Bu hamleden sonra konum dengede kalıyor.',
    'apres.noirLeger': 'Bu hamleden sonra siyah biraz daha iyi.',
    'apres.noirMieux': 'Bu hamleden sonra siyah açıkça daha iyi.',
    'apres.noirGagne': 'Bu hamleden sonra siyah kazanan konumda.',
    'apres.matBlanc': 'Bu hamleden sonra beyaz kazanıyor: {n} hamlede mat.',
    'apres.matNoir': 'Bu hamleden sonra siyah kazanıyor: {n} hamlede mat.',
    'roque.petit.toi':
      'Şahın şah kanadında piyonlarının arkasında güvene geçiyor, kalen de merkezden oyuna giriyor. Açılışın en kârlı hamlesi: iki sorun birden çözülüyor.',
    'roque.petit.lui':
      'Rakip şah, şah kanadında piyonlarının arkasında güvene geçiyor, kalesi de merkezden oyuna giriyor.',
    'roque.grand.toi':
      'Şahın vezir kanadında piyonlarının arkasında güvene geçiyor, kalen de merkezden oyuna giriyor. Açılışın en kârlı hamlesi: iki sorun birden çözülüyor.',
    'roque.grand.lui':
      'Rakip şah, vezir kanadında piyonlarının arkasında güvene geçiyor, kalesi de merkezden oyuna giriyor.',
    'attaque.toi': '{c} karesindeki {p|senin}, {liste} tehdit ediyor.',
    'attaque.lui': '{c} karesindeki {p|rakip}, {liste} tehdit ediyor.',
    'centre.toi':
      'Bu hamle merkezde {cases} üzerinde kontrol kurar: taşlarının özgürlüğünü alan belirler.',
    'centre.lui':
      'Bu hamle merkezde {cases} üzerinde kontrol kurar: rakip taşların özgürlüğünü alan belirler.',
    'protege.toi': '{c} karesindeki {p|senin} artık {x} koruyor.',
    'protege.lui': '{c} karesindeki {p|rakip} artık {x} koruyor.',
    'reste.un.toi':
      'Oyuna bir taş daha girdi. Evde bir tane kaldı: bir şeye girişmeden önce onu çıkar.',
    'reste.un.lui': 'Rakibin oyununa bir taş daha girdi. Evde bir tane kaldı.',
    'reste.toi':
      'Oyuna bir taş daha girdi. Evde {n} tane kaldı: iki taşla yapılan saldırı neredeyse her zaman başarısız olur.',
    'reste.lui':
      'Rakibin oyununa bir taş daha girdi. Evde {n} tane kaldı: iki taşla yapılan saldırı neredeyse her zaman başarısız olur.',
    'ouvreLeFou.toi':
      'Bu hamle çaprazı açar: filin {c} karesine gelip büyük çaprazı güvenli bir yerden tarayabilir.',
    'ouvreLeFou.lui':
      'Bu hamle çaprazı açar: rakip fil {c} karesine gelip büyük çaprazı güvenli bir yerden tarayabilir.',
    attente:
      'Bu hamle {c} karesini karşı tarafın taşlarının elinden alır. Bir bekleme hamlesi: bir şey yaratmaz, engeller.',
    'soutien.toi':
      '{c} karesindeki piyonun {d} karesindekini destekliyor: birbirini tutan iki piyon, iki yalnız piyondan çok daha değerlidir.',
    'soutien.lui':
      '{c} karesindeki rakip piyon {d} karesindekini destekliyor: birbirini tutan iki piyon, iki yalnız piyondan çok daha değerlidir.',
    avance:
      'Bu piyon {c} karesine ilerleyip alan kazanıyor: kazanılan her kare, karşı tarafın taşları için bir kare eksik demek.',
    prepare:
      'Bu piyon kendini tehlikeye atmadan zemini hazırlıyor: taşlarına bir kare açıyor ve menzil dışında kalıyor.',
    'colonneLibre.toi': '{c} dikeyi kalenin önünde açık: en değerli olduğu yer orası.',
    'colonneLibre.lui': '{c} dikeyi rakip kalenin önünde açık: en değerli olduğu yer orası.',
    'prise.toi': '{c} karesindeki {p|acc} alıyorsun.',
    'prise.lui': 'Rakibin {c} karesindeki {p|seninki} alıyor.',
    'sansReprise.toi': 'Hiçbir rakip taş {c} karesinde geri alamaz.',
    'sansReprise.lui': 'Hiçbir taşın {c} karesinde geri alamaz.',
    'echange.toi':
      'Rakibin {c} karesinde {liste} geri alabilir, ama bu bir değişim: {a|nu} karşılığında {b|nu}, malzeme eşit kalır.',
    'echange.lui':
      '{c} karesinde {liste} geri alabilirsin: bu bir değişim, {a|nu} karşılığında {b|nu}, malzeme eşit kalır.',
    'change.toi': 'Rakibin {c} karesinde geri alsa bile kârlısın: {a|nu} karşılığında {b|nu}.',
    'change.lui': '{c} karesinde geri alsan bile kârlı çıkan rakibin: {a|nu} karşılığında {b|nu}.',
    'bilan.ouverture': '{nom} ({eco}) oynadın, {n} yarım hamle boyunca teoriye uygun.',
    'bilan.remarquables': 'Dikkate değer hamle: {n}. Pek çok kişinin kaçıracağı kaynakları buldun.',
    'bilan.phase.opening': 'Hatalarından {n} tanesi açılışta toplanıyor.',
    'bilan.phase.middlegame': 'Hatalarından {n} tanesi oyun ortasında toplanıyor.',
    'bilan.phase.endgame': 'Hatalarından {n} tanesi oyun sonunda toplanıyor.',
    'bilan.titre.tresHaut': 'Çok yüksek seviyede bir oyun: %{pct} doğruluk.',
    'bilan.titre.belle': 'Güzel oyun: %{pct} doğruluk ve az zaman kaybı.',
    'bilan.titre.inegale':
      'İnişli çıkışlı bir oyun: gerçek buluşlar var, ama düzeltilecek büyük hatalar da ({n}).',
    'bilan.titre.sansGaffe': 'Hiç büyük hata yok: temel budur ve sen onu korudun. %{pct} doğruluk.',
    'bilan.titre.progres': '%{pct} doğruluk. Burada hızla ilerlemek mümkün.',
    'bilan.conseil.enPrise':
      'Bugünkü zayıf noktan: asılı kalan taşlar. Her hamleden önce iki saniye ayırıp rakibin neye saldırdığına bak.',
    'bilan.conseil.fourchette':
      'Çatallar sana pahalıya patladı. Bir atın iki taşına birden ulaşacağı kareleri fark et.',
    'bilan.conseil.clouage':
      'Açmazlara dikkat: şahının ya da vezirinin önündeki taş artık oynayamaz ve herkes ona saldırabilir.',
    'bilan.conseil.couloir':
      'Son yatay. Kalelerin son yatayı terk eder etmez şahına bir kaçış karesi aç.',
    'bilan.conseil.ralentir':
      'En önemli öncelik: yavaşlamak. Kaybettiğin puanların çoğu sakin konumlarda çok hızlı oynanan hamlelerden geliyor.',
    'bilan.conseil.calcul':
      'Kısa hesaplamayı çalış: her zaman iki hamle ilerisi, bu hataların çoğunu önlemeye yeter.',
    'bilan.conseil.continuer':
      'Böyle devam et ve görüşünü keskinleştirmek için her gün birkaç taktik bulmaca ekle.',
  },
}
