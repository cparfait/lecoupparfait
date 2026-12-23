import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en japonais. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: null,
  formes: { nu: formes('ポーン', 'ナイト', 'ビショップ', 'ルーク', 'クイーン', 'キング', '駒') },
  points: { other: '{n} 点分' },
  phrases: {
    cible: '{c} の{p|nu}',
    avec: '{c} の{p|nu}',
    defenseur: '{c} の{p|nu}',
    et: '、',
    ou: 'か ',
    'pourquoi.deux': '{c} の{p|nu}が {x}と {y}を同時に攻めます。どちらかが落ちます。',
    'pourquoi.un': '{c} の{p|nu}が {x}を攻めます。',
    'pourquoi.defendu': 'このマスは {x}が守っています。',
    'mots.petitRoque': '小さいキャスリング：キングがキングサイドで安全になる',
    'mots.grandRoque': '大きいキャスリング：キングがクイーンサイドで安全になる',
    'mots.va': '{p|nu}が {c} へ',
    'mots.prend': '{p|nu}が {c} で取る',
    'mots.promotion': '、{p|nu}に昇格',
    'mots.echec': '、チェック',
    'mots.mat': '、チェックメイト',
    'hangingPiece.toi': 'あなたの {c} の{p|nu}は守りが足りません。取られて {points}の損です。',
    'hangingPiece.lui': '相手の {c} の{p|nu}は守りが足りません。取れば {points}の得です。',
    'hangingPiece.gain': '{c} にある相手の{p|nu}は守られていません。{points}の得が狙えます。',
    'hangingPiece.perte': 'あなたの {c} の{p|nu}が危険です。{points}がかかっています。',
    fork: 'フォーク：{c} の{p|nu}が {n} 個の駒を同時に攻めています（{cases}）。相手は全部は救えません。',
    'fork.subie': 'フォーク：{c} の{p|nu}が {n} 個の駒を同時に攻めています（{cases}）。',
    'pin.absolu':
      '絶対的なピン：{c} の{p|nu}は {d} の自分のキングの前にいて、まったく動けません。落ち着いて攻められます。',
    pin: 'ピン：{c} の{p|nu}が動くと {x}を失います。',
    skewer: 'スキュア：{c} の{p|nu}は逃げるしかなく、そのあと {x}が落ちます。',
    'discoveredAttack.echec':
      'ディスカバードチェック：{d} が空いて、{c} の{p|nu}からキングへの線が開きます。チェックに応じるほかありません。',
    discoveredAttack:
      'ディスカバードアタック：{d} が空いて、{c} の{p|nu}から {e} への線が開きます。',
    doubleCheck:
      'ダブルチェック！取ることも間に入れることもできません。キングが動くしかありません。',
    removingTheDefender:
      '守り駒の除去：{c} で取ると {cases} の守り手がいなくなり、取れるようになります。',
    overloadedPiece:
      '{c} の{p|nu}は負担が重すぎます。{cases} を同時に守っているからです。片方を攻めれば、もう片方が落ちます。',
    trappedPiece:
      '{c} の{p|nu}は閉じ込められています。逃げるマスはすべて押さえられ、助かりません。',
    backRankMate:
      'バックランクに注意：{c} のキングは自分のポーンに閉じ込められています。この段にルークかクイーンが来れば、すぐにメイトです。',
    smotheredMate:
      '窒息メイト：キングは自分の駒に囲まれて動けず、ナイトはどんな守りも跳び越えます。',
    'mateIn1.toi': '1手メイトがあります。決めるのはあなたです。',
    'mateIn1.lui': '注意：相手に1手メイトがあります。',
    'mateIn.toi': 'あなたに {n} 手の強制メイトがあります{ligne}。',
    'mateIn.lui': '相手に {n} 手の強制メイトがあります{ligne}。',
    'mateThreat.toi': 'メイトを狙っています。相手が受けなければ終わりです。',
    'mateThreat.lui': 'メイトを狙われています。すぐに受けましょう。',
    'sacrifice.perdant':
      '{c} での犠牲：{points}を渡して、代償がありません。エンジンから見て、その損に見合う攻めも開いた線もありません。',
    'sacrifice.gagnant':
      '{c} での犠牲：{points}を渡しましたが、その価値があります。局面から得られるもののほうが大きいのです。',
    sacrifice:
      '{c} での犠牲：{points}を渡して、別の得を狙います。時間、開いた線、むき出しのキングなどです。',
    promotion: 'ポーンが {c} に着き、クイーンになります。',
    underPromotion: '{p|nu}へのアンダープロモーション：ここではクイーンではうまくいきません。',
    enPassant: 'アンパッサン：{c} で、2マス進んだばかりのポーンを取ります。',
    passedPawn:
      '{c} のパスポーン：もうどのポーンにも止められません。エンドゲームではしばしば決め手になります。',
    protectedPassedPawn:
      '{c} の**守られた**パスポーン：別のポーンに支えられた、最高の強みの一つです。',
    isolatedPawn: '{c} の孤立ポーン：味方のポーンで守ることはもうできません。長く狙われる的です。',
    doubledPawns: '{c} のダブルポーン：互いに邪魔をしています。',
    backwardPawn:
      '{c} のバックワードポーン：もうどのポーンも支えられず、前のマスも押さえられています。',
    outpost: '{c} のアウトポスト：駒がポーンに支えられ、敵のポーンでは追い払えません。',
    'bishopPair.toi':
      'あなたにはビショップペアがあります。局面を開けば、価値はどんどん上がります。',
    'bishopPair.lui':
      '相手にはビショップペアがあります。局面を閉じておかないと、価値がどんどん上がります。',
    'badBishop.toi':
      '{c} の悪いビショップ：あなたのポーンが同じ色のマスに立ち、動きをふさいでいます。',
    'badBishop.lui':
      '{c} の悪いビショップ：相手のポーンが同じ色のマスに立ち、動きをふさいでいます。',
    'openFile.toi': 'あなたの {c} のルークはオープンファイルを押さえています。理想の場所です。',
    'openFile.lui': '相手の {c} のルークはオープンファイルを押さえています。理想の場所です。',
    semiOpenFile:
      '{c} のルークにはセミオープンファイルがあります。そのファイルの敵のポーンが的です。',
    seventhRank:
      '{c} のルークが7段目に入りました。ポーンを刈り取り、キングを最下段に閉じ込めます。',
    exposedKing: '{c} の敵のキングがむき出しです。駒得を数えるより、駒を集めるときです。',
    'exposedKing.subi': 'あなたの {c} のキングがむき出しです。攻める前に安全にしましょう。',
    'kingSafety.toi': 'あなたのキングは安全です。安心して両翼で指せます。',
    'kingSafety.lui': '敵のキングは安全です。直接攻めると高くつきます。',
    development: '{n} 個の駒がまだ最初のマスにいます（{cases}）。攻める前に出しましょう。',
    'development.adverse':
      '相手の {n} 個の駒がまだ最初のマスにいます（{cases}）。出てくる前に局面を開きましょう。',
    'centreControl.toi':
      'あなたが中央を押さえています。あなたの駒は相手より動けるマスが多くあります。',
    'centreControl.lui':
      '相手が中央を押さえています。相手の駒はあなたより動けるマスが多くあります。',
    oppositeCastling:
      '逆側のキャスリング：敵のキングへポーンを進め、テンポを数えましょう。これは競走です。',
    fianchetto: '{c} のフィアンケット：ビショップが長い対角線全体を押さえます。',
    'opposition.toi': 'あなたがオポジションを取っています。譲るのは相手のキングです。',
    'opposition.lui': '相手がオポジションを取っています。譲るのはあなたのキングです。',
    'rookBehindPasser.toi': 'あなたの {c} のルークはパスポーンの後ろ、まさに正しい場所にいます。',
    'rookBehindPasser.lui': '相手の {c} のルークはパスポーンの後ろ、まさに正しい場所にいます。',
    'wrongBishop.toi':
      '色の合わないビショップ：あなたのビショップは昇格のマスを押さえられず、理論上は引き分けのエンドゲームです。',
    'wrongBishop.lui':
      '色の合わないビショップ：相手のビショップは昇格のマスを押さえられず、理論上は引き分けのエンドゲームです。',
    kingActivity: 'エンドゲームではキングを前へ進めましょう。マイナーピース一つ分の働きをします。',
    zugzwang: 'ツークツワンク：相手は指さなければならず、どの手でも悪くなります。',
    blockade: '{c} のブロック：敵のパスポーンは完全に止まりました。',
    'spaceAdvantage.toi':
      'あなたのほうが広く使えています。交換は避けましょう。相手はマスが足りません。',
    'spaceAdvantage.lui':
      '相手のほうが広く使えています。交換を探しましょう。あなたの駒はマスが足りません。',
    xRayAttack: '{cases} へのX線攻撃。',
    connu: 'まだ知られた手順の中です。この局面には名前があります：{nom}。',
    mieux: 'もっと良い手：{coup}。',
    exemple: 'たとえば：{ligne}。',
    'suite.tuJoues': 'あなたは {c}',
    'suite.ilJoue': '相手は {c}',
    'suite.tuReponds': 'あなたは {c} と応じる',
    'suite.ilRepond': '相手は {c} と応じる',
    cetaitMat: 'メイトでした。',
    ceCoupPrend: 'この手で {c} の{p|nu}を取ります。',
    'titre.brilliant': '{san} — 妙手！',
    'titre.great': '{san} — 持ちこたえる唯一の手。',
    'titre.best': '{san} — 最善手。',
    'titre.excellent': '{san} — 優秀。',
    'titre.good': '{san} — 良い手。',
    'titre.book': '{san} — 定跡手。',
    'titre.forced': '{san} — 唯一の合法手。',
    'titre.inaccuracy': '{san} — 不正確。',
    'titre.mistake': '{san} — ミス。',
    'titre.miss': '{san} — 見逃し。',
    'titre.blunder': '{san} — 大悪手：勝つ見込みが {n} ポイント減りました。',
    'verdict.brilliant': '妙手',
    'verdict.great': '唯一の好手',
    'verdict.best': '最善手',
    'verdict.excellent': '優秀',
    'verdict.good': '良い手',
    'verdict.book': '定跡手',
    'verdict.forced': '唯一の合法手',
    'verdict.inaccuracy': '不正確',
    'verdict.mistake': 'ミス',
    'verdict.miss': '見逃し',
    'verdict.blunder': '大悪手',
    'apres.blancGagne': 'この手のあと、白は勝勢です。',
    'apres.blancMieux': 'この手のあと、白がはっきり優勢です。',
    'apres.blancLeger': 'この手のあと、白が少し優勢です。',
    'apres.egal': 'この手のあと、局面は互角のままです。',
    'apres.noirLeger': 'この手のあと、黒が少し優勢です。',
    'apres.noirMieux': 'この手のあと、黒がはっきり優勢です。',
    'apres.noirGagne': 'この手のあと、黒は勝勢です。',
    'apres.matBlanc': 'この手のあと、白の勝ちです：{n} 手でメイト。',
    'apres.matNoir': 'この手のあと、黒の勝ちです：{n} 手でメイト。',
    'roque.petit.toi':
      'あなたのキングはキングサイドのポーンの後ろで安全になり、ルークは中央から働き始めます。オープニングでいちばん得な手です。二つの問題が一度に片づきます。',
    'roque.petit.lui':
      '相手のキングはキングサイドのポーンの後ろで安全になり、ルークは中央から働き始めます。',
    'roque.grand.toi':
      'あなたのキングはクイーンサイドのポーンの後ろで安全になり、ルークは中央から働き始めます。オープニングでいちばん得な手です。二つの問題が一度に片づきます。',
    'roque.grand.lui':
      '相手のキングはクイーンサイドのポーンの後ろで安全になり、ルークは中央から働き始めます。',
    'attaque.toi': '{c} から、あなたの{p|nu}が {liste}を攻めます。',
    'attaque.lui': '{c} から、相手の{p|nu}が {liste}を攻めます。',
    'centre.toi': 'この手で中央の {cases} を押さえます。広さがあなたの駒の自由を決めます。',
    'centre.lui': 'この手で中央の {cases} を押さえます。広さが相手の駒の自由を決めます。',
    'protege.toi': 'あなたの {c} の{p|nu}が {x}を守るようになりました。',
    'protege.lui': '相手の {c} の{p|nu}が {x}を守るようになりました。',
    'reste.un.toi': 'また一つ駒が働き始めました。残りはあと一つ。何かを始める前に出しましょう。',
    'reste.un.lui': '相手の駒がまた一つ働き始めました。残りはあと一つです。',
    'reste.toi':
      'また一つ駒が働き始めました。まだ {n} 個が残っています。二つの駒だけの攻めは、ほとんどいつも失敗します。',
    'reste.lui':
      '相手の駒がまた一つ働き始めました。まだ {n} 個が残っています。二つの駒だけの攻めは、ほとんどいつも失敗します。',
    'ouvreLeFou.toi':
      'この手で対角線が開きます。あなたのビショップは {c} へ行き、安全な場所から長い対角線をにらめます。',
    'ouvreLeFou.lui':
      'この手で対角線が開きます。相手のビショップは {c} へ行き、安全な場所から長い対角線をにらめます。',
    attente: 'この手は敵の駒から {c} を奪います。待つ手です。何かを作るのではなく、防ぎます。',
    'soutien.toi':
      'あなたの {c} のポーンが {d} のポーンを支えます。支え合う二つのポーンは、孤立した二つよりずっと価値があります。',
    'soutien.lui':
      '相手の {c} のポーンが {d} のポーンを支えます。支え合う二つのポーンは、孤立した二つよりずっと価値があります。',
    avance: 'このポーンは {c} へ進み、場所を広げます。得たマスの分だけ、敵の駒のマスが減ります。',
    prepare:
      'このポーンは危険を冒さずに準備をします。味方の駒にマスを空け、攻撃の届かない所にいます。',
    'colonneLibre.toi':
      '{c} ファイルはあなたのルークの前で開いています。そこがいちばん働く場所です。',
    'colonneLibre.lui':
      '{c} ファイルは相手のルークの前で開いています。そこがいちばん働く場所です。',
    'prise.toi': 'あなたが {c} の{p|nu}を取ります。',
    'prise.lui': '相手があなたの {c} の{p|nu}を取ります。',
    'sansReprise.toi': '敵の駒は {c} で取り返せません。',
    'sansReprise.lui': 'あなたの駒は {c} で取り返せません。',
    'echange.toi':
      '相手は {c} で {liste}を使って取り返せますが、{a|nu}と{b|nu}の交換です。駒の数は釣り合ったままです。',
    'echange.lui':
      'あなたは {c} で {liste}を使って取り返せます。{a|nu}と{b|nu}の交換で、駒の数は釣り合ったままです。',
    'change.toi': '相手が {c} で取り返しても、あなたの得です。{b|nu}を渡して{a|nu}を取りました。',
    'change.lui':
      'あなたが {c} で取り返しても、相手の得です。相手は{b|nu}を渡して{a|nu}を取りました。',
    'bilan.ouverture': '{nom}（{eco}）を指し、定跡どおりに {n} 手（片側ずつ数えて）進みました。',
    'bilan.remarquables': '目立った好手：{n}。多くの人が見逃す手を見つけました。',
    'bilan.phase.opening': 'ミスのうち {n} 個がオープニングに集まっています。',
    'bilan.phase.middlegame': 'ミスのうち {n} 個がミドルゲームに集まっています。',
    'bilan.phase.endgame': 'ミスのうち {n} 個がエンドゲームに集まっています。',
    'bilan.titre.tresHaut': 'とても高いレベルの対局：精度 {pct}%。',
    'bilan.titre.belle': '良い対局：精度 {pct}%、むだはわずかです。',
    'bilan.titre.inegale':
      '波のある対局：見事な手もありましたが、直したい大悪手もあります（{n}）。',
    'bilan.titre.sansGaffe': '大悪手なし。これが土台で、守りきれました。精度 {pct}%。',
    'bilan.titre.progres': '精度 {pct}%。ここから早く伸びられます。',
    'bilan.conseil.enPrise':
      '今日の弱点：守られていない駒。毎手の前に2秒だけ、相手が何を攻めているか見ましょう。',
    'bilan.conseil.fourchette':
      'フォークが高くつきました。ナイトがあなたの駒二つに同時に届くマスを見つけておきましょう。',
    'bilan.conseil.clouage':
      'ピンに注意：キングやクイーンの前の駒は動けず、だれからも攻められます。',
    'bilan.conseil.couloir':
      'バックランク。ルークが最下段を離れたら、すぐキングに空気穴を作りましょう。',
    'bilan.conseil.ralentir':
      '最優先：ゆっくり指すこと。失点の多くは、静かな局面で急いだ手から来ています。',
    'bilan.conseil.calcul':
      '短い読みを鍛えましょう。いつも2手先を読めば、こうしたミスの大半は防げます。',
    'bilan.conseil.continuer': 'この調子です。毎日いくつか戦術パズルを足して、目を磨きましょう。',
  },
}
