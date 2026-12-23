import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en vietnamien. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: null,
  formes: { nu: formes('tốt', 'mã', 'tượng', 'xe', 'hậu', 'vua', 'quân') },
  points: { other: '{n} điểm quân' },
  phrases: {
    cible: '{p|nu} ở {c}',
    avec: '{p|nu} ở {c}',
    defenseur: '{p|nu} ở {c}',
    et: ' và ',
    ou: ' hoặc ',
    'pourquoi.deux': '{p|Nu} ở {c} tấn công cùng lúc {x} và {y}: một trong hai sẽ mất.',
    'pourquoi.un': '{p|Nu} ở {c} tấn công {x}.',
    'pourquoi.defendu': ' Nó được {x} bảo vệ.',
    'mots.petitRoque': 'nhập thành ngắn: vua vào chỗ an toàn ở cánh vua',
    'mots.grandRoque': 'nhập thành dài: vua vào chỗ an toàn ở cánh hậu',
    'mots.va': '{p|nu} đến {c}',
    'mots.prend': '{p|nu} bắt ở {c}',
    'mots.promotion': ' và phong cấp thành {p|nu}',
    'mots.echec': ', kèm chiếu',
    'mots.mat': ', và là chiếu hết',
    'hangingPiece.toi': '{p|Nu} của bạn ở {c} không được bảo vệ đủ: nó sẽ mất, thiệt {points}.',
    'hangingPiece.lui': '{p|Nu} của đối thủ ở {c} không được bảo vệ đủ: nó sẽ mất, thiệt {points}.',
    'hangingPiece.gain': '{p|Nu} của đối thủ ở {c} không được bảo vệ: có thể lời {points}.',
    'hangingPiece.perte': '{p|Nu} của bạn ở {c} đang gặp nguy: {points} có thể mất.',
    fork: 'Đòn đôi: {p|nu} ở {c} tấn công {n} quân cùng lúc ({cases}). Đối thủ không thể cứu hết.',
    'fork.subie': 'Đòn đôi: {p|nu} ở {c} tấn công {n} quân cùng lúc ({cases}).',
    'pin.absolu':
      'Ghim tuyệt đối: {p|nu} ở {c} đứng trước vua của mình ở {d} và hoàn toàn không đi được, nên có thể thong thả tấn công.',
    pin: 'Ghim: {p|nu} ở {c} không thể rời đi mà không mất {x}.',
    skewer: 'Xiên: {p|nu} ở {c} buộc phải tránh, và khi đi sẽ để mất {x}.',
    'discoveredAttack.echec':
      'Chiếu mở: ô {d} trống ra, mở đường từ {p|nu} ở {c} đến vua. Phải đỡ chiếu, không làm được gì khác.',
    discoveredAttack: 'Tấn công mở: ô {d} vừa trống mở đường từ {p|nu} ở {c} đến {e}.',
    doubleCheck: 'Chiếu đôi! Không thể bắt cũng không thể chắn: vua phải đi, chỉ vậy thôi.',
    removingTheDefender:
      'Loại bỏ quân bảo vệ: nước bắt ở {c} lấy đi quân giữ {cases}, giờ có thể bắt ở đó.',
    overloadedPiece:
      '{p|Nu} ở {c} bị quá tải: nó bảo vệ cùng lúc {cases}. Tấn công một chỗ, chỗ kia sẽ mất.',
    trappedPiece: '{p|Nu} ở {c} bị nhốt: mọi ô thoát đều bị kiểm soát. Không cứu được nữa.',
    backRankMate:
      'Coi chừng hàng cuối: vua ở {c} bị chính tốt của mình nhốt lại. Một xe hay hậu trên hàng này là chiếu hết ngay.',
    smotheredMate:
      'Chiếu hết ngạt: vua bị chính quân của mình vây kín, và mã nhảy qua mọi lớp phòng thủ.',
    'mateIn1.toi': 'Có chiếu hết trong một nước, và nó là của bạn.',
    'mateIn1.lui': 'Cẩn thận: đối thủ có chiếu hết trong một nước.',
    'mateIn.toi': 'Bạn có chiếu hết bắt buộc trong {n} nước{ligne}.',
    'mateIn.lui': 'Đối thủ có chiếu hết bắt buộc trong {n} nước{ligne}.',
    'mateThreat.toi': 'Bạn đang dọa chiếu hết: nếu đối thủ không đỡ thì ván cờ kết thúc.',
    'mateThreat.lui': 'Bạn đang bị dọa chiếu hết: phải đỡ ngay.',
    'sacrifice.perdant':
      'Thí quân ở {c}: mất {points} mà không được gì. Máy không thấy đòn tấn công hay đường mở nào đáng với mất mát đó.',
    'sacrifice.gagnant':
      'Thí quân ở {c}: mất {points}, và rất đáng. Thứ thế cờ trả lại nặng hơn quân đã mất.',
    sacrifice:
      'Thí quân ở {c}: mất {points} để được lợi chỗ khác: thời gian, đường mở, vua đối thủ hở ra.',
    promotion: 'Tốt đến {c} và thành hậu.',
    underPromotion: 'Phong cấp thấp thành {p|nu}: ở đây hậu không hiệu quả.',
    enPassant: 'Bắt tốt qua đường: ở {c}, bắt con tốt vừa tiến hai ô.',
    passedPawn:
      'Tốt thông ở {c}: không tốt nào của đối thủ chặn được nó nữa. Trong tàn cuộc nó thường quyết định.',
    protectedPassedPawn:
      'Tốt thông **được bảo vệ** ở {c}: có tốt khác đỡ, đây là một trong những lợi thế tốt nhất.',
    isolatedPawn:
      'Tốt cô lập ở {c}: không tốt cùng màu nào bảo vệ được nó. Đó là mục tiêu lâu dài.',
    doubledPawns: 'Tốt chồng ở {c}: chúng cản trở lẫn nhau.',
    backwardPawn: 'Tốt lạc hậu ở {c}: không còn tốt nào đỡ được nó, và ô phía trước bị kiểm soát.',
    outpost: 'Tiền đồn ở {c}: quân được tốt đỡ, và không tốt nào của đối thủ đuổi được nó.',
    'bishopPair.toi': 'Bạn có cặp tượng: hãy mở thế cờ, chúng sẽ ngày càng có giá trị.',
    'bishopPair.lui':
      'Đối thủ có cặp tượng: hãy giữ thế cờ đóng, nếu không chúng sẽ ngày càng có giá trị.',
    'badBishop.toi': 'Tượng xấu ở {c}: tốt của bạn đứng trên các ô cùng màu và làm nó ngạt.',
    'badBishop.lui': 'Tượng xấu ở {c}: tốt của đối thủ đứng trên các ô cùng màu và làm nó ngạt.',
    'openFile.toi': 'Xe của bạn ở {c} chiếm cột mở, chỗ lý tưởng của nó.',
    'openFile.lui': 'Xe của đối thủ ở {c} chiếm cột mở, chỗ lý tưởng của nó.',
    semiOpenFile: 'Cột nửa mở cho xe ở {c}: tốt đối thủ trên cột đó là mục tiêu.',
    seventhRank: 'Xe trên hàng bảy, ở {c}: nó quét tốt và nhốt vua ở hàng cuối.',
    exposedKing: 'Vua đối thủ ở {c} đang hở. Đây là lúc đưa quân đến gần nó, hơn là đếm quân.',
    'exposedKing.subi': 'Vua của bạn ở {c} đang hở. Hãy đưa nó vào chỗ an toàn trước khi tấn công.',
    'kingSafety.toi': 'Vua của bạn an toàn: bạn có thể yên tâm chơi ở hai cánh.',
    'kingSafety.lui': 'Vua đối thủ an toàn: tấn công thẳng vào nó sẽ tốn kém.',
    development: 'Còn {n} quân ở ô ban đầu ({cases}). Hãy đưa chúng ra trước khi tấn công.',
    'development.adverse':
      'Đối thủ còn {n} quân ở ô ban đầu ({cases}). Hãy mở thế trận trước khi chúng ra quân.',
    'centreControl.toi': 'Bạn kiểm soát trung tâm: quân của bạn có nhiều ô hơn quân đối thủ.',
    'centreControl.lui': 'Đối thủ kiểm soát trung tâm: quân của họ có nhiều ô hơn quân bạn.',
    oppositeCastling:
      'Nhập thành khác cánh: đẩy tốt về phía vua đối thủ và đếm nhịp. Đây là cuộc đua.',
    fianchetto: 'Tượng fianchetto ở {c}: nó kiểm soát cả đường chéo dài.',
    'opposition.toi': 'Bạn có thế đối vua: vua đối thủ phải nhường đường.',
    'opposition.lui': 'Đối thủ có thế đối vua: vua của bạn phải nhường đường.',
    'rookBehindPasser.toi': 'Xe của bạn ở {c} đứng sau tốt thông, đúng chỗ của nó.',
    'rookBehindPasser.lui': 'Xe của đối thủ ở {c} đứng sau tốt thông, đúng chỗ của nó.',
    'wrongBishop.toi':
      'Tượng sai màu: tượng của bạn không kiểm soát ô phong cấp, tàn cuộc hòa theo lý thuyết.',
    'wrongBishop.lui':
      'Tượng sai màu: tượng của đối thủ không kiểm soát ô phong cấp, tàn cuộc hòa theo lý thuyết.',
    kingActivity: 'Trong tàn cuộc, hãy tiến vua: nó đáng giá thêm một quân nhẹ.',
    zugzwang: 'Zugzwang: đối thủ buộc phải đi, và nước nào cũng làm thế cờ xấu hơn.',
    blockade: 'Phong tỏa ở {c}: tốt thông của đối thủ bị chặn đứng.',
    'spaceAdvantage.toi': 'Bạn có nhiều không gian hơn: tránh đổi quân, đối thủ đang thiếu ô.',
    'spaceAdvantage.lui':
      'Đối thủ có nhiều không gian hơn: hãy tìm cách đổi quân, quân của bạn đang thiếu ô.',
    xRayAttack: 'Tấn công xuyên quân vào {cases}.',
    connu: 'Vẫn là những nước đã biết: thế cờ này có tên, {nom}.',
    mieux: 'Nước tốt hơn là {coup}.',
    exemple: 'Ví dụ: {ligne}.',
    'suite.tuJoues': 'bạn đi {c}',
    'suite.ilJoue': 'đối thủ đi {c}',
    'suite.tuReponds': 'bạn đáp {c}',
    'suite.ilRepond': 'đối thủ đáp {c}',
    cetaitMat: 'Đó đã là chiếu hết.',
    ceCoupPrend: 'Nước này bắt {p|nu} ở {c}.',
    'titre.brilliant': '{san} — xuất sắc!',
    'titre.great': '{san} — nước duy nhất giữ được thế cờ.',
    'titre.best': '{san} — nước hay nhất.',
    'titre.excellent': '{san} — tuyệt vời.',
    'titre.good': '{san} — nước tốt.',
    'titre.book': '{san} — nước lý thuyết.',
    'titre.forced': '{san} — nước bắt buộc.',
    'titre.inaccuracy': '{san} — thiếu chính xác.',
    'titre.mistake': '{san} — sai lầm.',
    'titre.miss': '{san} — bỏ lỡ chiến thắng.',
    'titre.blunder': '{san} — sai lầm nghiêm trọng: mất {n} điểm xác suất thắng.',
    'verdict.brilliant': 'Xuất sắc',
    'verdict.great': 'Nước rất mạnh',
    'verdict.best': 'Nước hay nhất',
    'verdict.excellent': 'Tuyệt vời',
    'verdict.good': 'Nước tốt',
    'verdict.book': 'Nước lý thuyết',
    'verdict.forced': 'Nước bắt buộc',
    'verdict.inaccuracy': 'Thiếu chính xác',
    'verdict.mistake': 'Sai lầm',
    'verdict.miss': 'Bỏ lỡ chiến thắng',
    'verdict.blunder': 'Sai lầm nghiêm trọng',
    'apres.blancGagne': 'Sau nước này, Trắng có thế thắng.',
    'apres.blancMieux': 'Sau nước này, Trắng hơn rõ rệt.',
    'apres.blancLeger': 'Sau nước này, Trắng hơn một chút.',
    'apres.egal': 'Sau nước này, thế cờ vẫn cân bằng.',
    'apres.noirLeger': 'Sau nước này, Đen hơn một chút.',
    'apres.noirMieux': 'Sau nước này, Đen hơn rõ rệt.',
    'apres.noirGagne': 'Sau nước này, Đen có thế thắng.',
    'apres.matBlanc': 'Sau nước này, Trắng thắng: chiếu hết trong {n} nước.',
    'apres.matNoir': 'Sau nước này, Đen thắng: chiếu hết trong {n} nước.',
    'roque.petit.toi':
      'Vua của bạn vào chỗ an toàn ở cánh vua, sau hàng tốt, và xe vào cuộc qua trung tâm. Đây là nước có lợi nhất của khai cuộc: giải quyết hai vấn đề cùng lúc.',
    'roque.petit.lui':
      'Vua của đối thủ vào chỗ an toàn ở cánh vua, sau hàng tốt, và xe vào cuộc qua trung tâm.',
    'roque.grand.toi':
      'Vua của bạn vào chỗ an toàn ở cánh hậu, sau hàng tốt, và xe vào cuộc qua trung tâm. Đây là nước có lợi nhất của khai cuộc: giải quyết hai vấn đề cùng lúc.',
    'roque.grand.lui':
      'Vua của đối thủ vào chỗ an toàn ở cánh hậu, sau hàng tốt, và xe vào cuộc qua trung tâm.',
    'attaque.toi': 'Từ {c}, {p|nu} của bạn tấn công {liste}.',
    'attaque.lui': 'Từ {c}, {p|nu} của đối thủ tấn công {liste}.',
    'centre.toi':
      'Nước này kiểm soát {cases} ở trung tâm: không gian quyết định quân của bạn tự do đến đâu.',
    'centre.lui':
      'Nước này kiểm soát {cases} ở trung tâm: không gian quyết định quân của đối thủ tự do đến đâu.',
    'protege.toi': '{p|Nu} của bạn ở {c} giờ bảo vệ {x}.',
    'protege.lui': '{p|Nu} của đối thủ ở {c} giờ bảo vệ {x}.',
    'reste.un.toi':
      'Thêm một quân vào cuộc. Còn một quân ở nhà: hãy đưa nó ra trước khi bắt đầu điều gì.',
    'reste.un.lui': 'Đối thủ có thêm một quân vào cuộc. Còn một quân ở nhà.',
    'reste.toi':
      'Thêm một quân vào cuộc. Còn {n} quân ở nhà: tấn công bằng hai quân gần như luôn thất bại.',
    'reste.lui':
      'Đối thủ có thêm một quân vào cuộc. Còn {n} quân ở nhà: tấn công bằng hai quân gần như luôn thất bại.',
    'ouvreLeFou.toi':
      'Nước này mở đường chéo: tượng của bạn có thể đến {c} và kiểm soát đường chéo dài từ chỗ an toàn.',
    'ouvreLeFou.lui':
      'Nước này mở đường chéo: tượng của đối thủ có thể đến {c} và kiểm soát đường chéo dài từ chỗ an toàn.',
    attente:
      'Nước này không cho quân bên kia dùng {c}. Đây là nước chờ: nó không tạo ra gì, nó ngăn cản.',
    'soutien.toi':
      'Tốt của bạn ở {c} đỡ một tốt khác ở {d}: hai tốt đỡ nhau đáng giá hơn nhiều so với hai tốt cô lập.',
    'soutien.lui':
      'Tốt của đối thủ ở {c} đỡ một tốt khác ở {d}: hai tốt đỡ nhau đáng giá hơn nhiều so với hai tốt cô lập.',
    avance:
      'Tốt này tiến đến {c} và chiếm không gian: mỗi ô giành được là một ô mất đi của quân bên kia.',
    prepare:
      'Tốt này chuẩn bị mà không mạo hiểm: nó mở một ô cho quân mình và vẫn ở ngoài tầm tấn công.',
    'colonneLibre.toi': 'Cột {c} trống trước xe của bạn: đó là nơi nó có giá trị nhất.',
    'colonneLibre.lui': 'Cột {c} trống trước xe của đối thủ: đó là nơi nó có giá trị nhất.',
    'prise.toi': 'Bạn bắt {p|nu} ở {c}.',
    'prise.lui': 'Đối thủ bắt {p|nu} của bạn ở {c}.',
    'sansReprise.toi': 'Không quân nào của đối thủ bắt lại được ở {c}.',
    'sansReprise.lui': 'Không quân nào của bạn bắt lại được ở {c}.',
    'echange.toi':
      'Đối thủ có thể bắt lại ở {c} bằng {liste}, nhưng đó là đổi quân: {a|nu} lấy {b|nu}, lực lượng vẫn cân bằng.',
    'echange.lui':
      'Bạn có thể bắt lại ở {c} bằng {liste}: đó là đổi quân, {a|nu} lấy {b|nu}, lực lượng vẫn cân bằng.',
    'change.toi': 'Dù đối thủ bắt lại ở {c}, bạn vẫn lời: được {a|nu}, mất {b|nu}.',
    'change.lui': 'Dù bạn bắt lại ở {c}, đối thủ vẫn lời: họ được {a|nu}, mất {b|nu}.',
    'bilan.ouverture': 'Bạn đã chơi {nom} ({eco}), theo lý thuyết trong {n} nửa nước.',
    'bilan.remarquables':
      'Nước đáng chú ý: {n}. Bạn đã tìm ra những khả năng mà nhiều người sẽ bỏ qua.',
    'bilan.phase.opening': '{n} sai lầm của bạn tập trung ở khai cuộc.',
    'bilan.phase.middlegame': '{n} sai lầm của bạn tập trung ở trung cuộc.',
    'bilan.phase.endgame': '{n} sai lầm của bạn tập trung ở tàn cuộc.',
    'bilan.titre.tresHaut': 'Ván cờ trình độ rất cao: độ chính xác {pct}%.',
    'bilan.titre.belle': 'Ván cờ hay: độ chính xác {pct}%, ít lãng phí thời gian.',
    'bilan.titre.inegale':
      'Ván cờ thất thường: có những phát hiện thật sự, nhưng cũng có sai lầm nghiêm trọng cần sửa ({n}).',
    'bilan.titre.sansGaffe':
      'Không có sai lầm nghiêm trọng: đó là nền tảng, và bạn đã giữ được. Độ chính xác {pct}%.',
    'bilan.titre.progres': 'Độ chính xác {pct}%. Ở đây bạn có thể tiến bộ nhanh.',
    'bilan.conseil.enPrise':
      'Điểm yếu hôm nay: quân không được bảo vệ. Trước mỗi nước, hãy dành hai giây xem đối thủ đang tấn công gì.',
    'bilan.conseil.fourchette':
      'Đòn đôi đã khiến bạn trả giá đắt. Hãy để ý những ô mà từ đó một mã chạm tới hai quân của bạn cùng lúc.',
    'bilan.conseil.clouage':
      'Cẩn thận với ghim: quân đứng trước vua hoặc hậu của bạn không đi được nữa, và ai cũng có thể tấn công nó.',
    'bilan.conseil.couloir': 'Hàng cuối. Hãy mở một ô thoát cho vua ngay khi các xe rời hàng cuối.',
    'bilan.conseil.ralentir':
      'Ưu tiên hàng đầu: chậm lại. Phần lớn điểm bạn mất đến từ những nước quá nhanh trong thế cờ yên tĩnh.',
    'bilan.conseil.calcul':
      'Luyện tính toán ngắn: luôn nhìn trước hai nước là đủ tránh phần lớn những sai lầm này.',
    'bilan.conseil.continuer':
      'Cứ tiếp tục như vậy, và thêm vài câu đố chiến thuật mỗi ngày để mắt tinh hơn.',
  },
}
