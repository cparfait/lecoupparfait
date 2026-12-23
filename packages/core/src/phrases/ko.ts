import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en coréen. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: null,
  formes: {
    nu: formes('폰', '나이트', '비숍', '룩', '퀸', '킹', '기물'),
    suj: formes('폰이', '나이트가', '비숍이', '룩이', '퀸이', '킹이', '기물이'),
    theme: formes('폰은', '나이트는', '비숍은', '룩은', '퀸은', '킹은', '기물은'),
    obj: formes('폰을', '나이트를', '비숍을', '룩을', '퀸을', '킹을', '기물을'),
    par: formes('폰으로', '나이트로', '비숍으로', '룩으로', '퀸으로', '킹으로', '기물로'),
  },
  points: { other: '{n}점' },
  phrases: {
    cible: '{c}의 {p|obj}',
    avec: '{c}의 {p|par}',
    defenseur: '{c}의 {p|suj}',
    et: ', ',
    ou: ' 또는 ',
    'pourquoi.deux': '{c}의 {p|suj} {x}, {y} 동시에 공격합니다. 둘 중 하나는 떨어집니다.',
    'pourquoi.un': '{c}의 {p|suj} {x} 공격합니다.',
    'pourquoi.defendu': ' 이 칸은 {x} 지킵니다.',
    'mots.petitRoque': '짧은 캐슬링: 킹이 킹사이드에서 안전해집니다',
    'mots.grandRoque': '긴 캐슬링: 킹이 퀸사이드에서 안전해집니다',
    'mots.va': '{p|suj} {c}로',
    'mots.prend': '{p|suj} {c}에서 잡기',
    'mots.promotion': ', {p|par} 승진',
    'mots.echec': ', 체크',
    'mots.mat': ', 체크메이트',
    'hangingPiece.toi': '내 {c}의 {p|theme} 수비가 부족합니다. 잡히면 {points} 손해입니다.',
    'hangingPiece.lui': '상대 {c}의 {p|theme} 수비가 부족합니다. 잡히면 {points} 손해입니다.',
    'hangingPiece.gain': '{c}에 있는 상대 {p|theme} 무방비입니다. {points} 이득을 볼 수 있습니다.',
    'hangingPiece.perte': '내 {c}의 {p|suj} 위험합니다. {points}이 걸려 있습니다.',
    fork: '포크: {c}의 {p|suj} 기물 {n}개를 한꺼번에 공격합니다({cases}). 상대가 모두 구할 수는 없습니다.',
    'fork.subie': '포크: {c}의 {p|suj} 기물 {n}개를 한꺼번에 공격합니다({cases}).',
    'pin.absolu':
      '절대 핀: {c}의 {p|theme} {d}의 자기 킹 앞에 있어 전혀 움직일 수 없습니다. 차분히 공격할 수 있습니다.',
    pin: '핀: {c}의 {p|suj} 비키면 {x} 잃습니다.',
    skewer: '스큐어: {c}의 {p|theme} 비켜야 하고, 떠나면서 {x} 내줍니다.',
    'discoveredAttack.echec':
      '디스커버드 체크: {d} 칸이 비면서 {c}의 {p|nu}에서 킹으로 가는 길이 열립니다. 체크를 막는 것 말고는 아무것도 할 수 없습니다.',
    discoveredAttack:
      '디스커버드 어택: {d} 칸이 비면서 {c}의 {p|nu}에서 {e} 쪽으로 가는 길이 열립니다.',
    doubleCheck: '더블 체크! 잡을 수도 막을 수도 없습니다. 킹이 움직이는 수밖에 없습니다.',
    removingTheDefender:
      '수비수 제거: {c}에서 잡으면 {cases} 칸을 지키던 기물이 사라져, 이제 잡을 수 있습니다.',
    overloadedPiece:
      '{c}의 {p|theme} 짐이 너무 많습니다. {cases} 칸을 동시에 지키기 때문입니다. 하나를 공격하면 다른 하나가 떨어집니다.',
    trappedPiece: '{c}의 {p|theme} 갇혔습니다. 달아날 칸이 모두 막혀 구할 수 없습니다.',
    backRankMate:
      '백랭크 조심: {c}의 킹이 자기 폰에 갇혀 있습니다. 이 랭크에 룩이나 퀸이 오면 바로 메이트입니다.',
    smotheredMate:
      '스머더드 메이트: 킹이 자기 기물에 갇혀 있고, 나이트는 모든 수비를 뛰어넘습니다.',
    'mateIn1.toi': '1수 메이트가 있고, 내 차지입니다.',
    'mateIn1.lui': '조심하세요. 상대에게 1수 메이트가 있습니다.',
    'mateIn.toi': '내게 {n}수 강제 메이트가 있습니다{ligne}.',
    'mateIn.lui': '상대에게 {n}수 강제 메이트가 있습니다{ligne}.',
    'mateThreat.toi': '메이트를 위협하고 있습니다. 상대가 막지 못하면 끝입니다.',
    'mateThreat.lui': '메이트 위협을 받고 있습니다. 바로 막아야 합니다.',
    'sacrifice.perdant':
      '{c}에서의 희생: {points}을 내주고 얻는 것이 없습니다. 엔진이 보기에 그 손해만 한 공격도 열린 길도 없습니다.',
    'sacrifice.gagnant':
      '{c}에서의 희생: {points}을 내주었고, 그럴 만합니다. 포지션이 돌려주는 것이 기물보다 무겁습니다.',
    sacrifice:
      '{c}에서의 희생: {points}을 내주고 다른 이득을 노립니다. 시간, 열린 길, 드러난 킹 같은 것입니다.',
    promotion: '폰이 {c}에 도착해 퀸이 됩니다.',
    underPromotion: '{p|par} 언더프로모션: 여기서는 퀸이 통하지 않습니다.',
    enPassant: '앙파상: {c}에서 방금 두 칸 나아간 폰을 잡습니다.',
    passedPawn:
      '{c}의 통과한 폰: 이제 어떤 상대 폰도 막을 수 없습니다. 엔드게임에서는 승부를 가르는 일이 많습니다.',
    protectedPassedPawn:
      '{c}의 **보호받는** 통과한 폰: 다른 폰이 받쳐 주는, 가장 좋은 강점 가운데 하나입니다.',
    isolatedPawn: '{c}의 고립된 폰: 내 편 폰이 지켜 줄 수 없습니다. 오래도록 표적이 됩니다.',
    doubledPawns: '{c}의 겹친 폰: 서로를 막습니다.',
    backwardPawn: '{c}의 뒤처진 폰: 이제 어떤 폰도 받쳐 줄 수 없고, 앞 칸도 통제당하고 있습니다.',
    outpost: '{c}의 전초 기지: 기물을 폰이 받쳐 주고, 상대 폰은 쫓아낼 수 없습니다.',
    'bishopPair.toi': '내게 비숍 쌍이 있습니다. 포지션을 열면 가치가 점점 커집니다.',
    'bishopPair.lui':
      '상대에게 비숍 쌍이 있습니다. 포지션을 닫아 두지 않으면 가치가 점점 커집니다.',
    'badBishop.toi': '{c}의 나쁜 비숍: 내 폰들이 같은 색 칸에 서서 길을 막습니다.',
    'badBishop.lui': '{c}의 나쁜 비숍: 상대 폰들이 같은 색 칸에 서서 길을 막습니다.',
    'openFile.toi': '내 {c}의 룩이 열린 파일을 차지했습니다. 가장 이상적인 자리입니다.',
    'openFile.lui': '상대 {c}의 룩이 열린 파일을 차지했습니다. 가장 이상적인 자리입니다.',
    semiOpenFile: '{c}의 룩에게 반열린 파일이 있습니다. 그 파일의 상대 폰이 표적입니다.',
    seventhRank: '{c}의 룩이 7랭크에 들어섰습니다. 폰을 쓸어 담고 킹을 마지막 랭크에 가둡니다.',
    exposedKing:
      '{c}의 상대 킹이 드러났습니다. 기물 수를 셀 때가 아니라 기물을 킹 쪽으로 보낼 때입니다.',
    'exposedKing.subi': '내 {c}의 킹이 드러났습니다. 공격하기 전에 안전하게 하세요.',
    'kingSafety.toi': '내 킹은 안전합니다. 마음 놓고 측면에서 둘 수 있습니다.',
    'kingSafety.lui': '상대 킹은 안전합니다. 직접 공격하면 대가가 큽니다.',
    development: '기물 {n}개가 아직 처음 칸에 있습니다({cases}). 공격하기 전에 꺼내세요.',
    'development.adverse':
      '상대 기물 {n}개가 아직 처음 칸에 있습니다({cases}). 나오기 전에 게임을 여세요.',
    'centreControl.toi': '중앙을 지배하고 있습니다. 내 기물이 상대보다 갈 칸이 많습니다.',
    'centreControl.lui': '상대가 중앙을 지배하고 있습니다. 상대 기물이 나보다 갈 칸이 많습니다.',
    oppositeCastling: '반대쪽 캐슬링: 상대 킹 쪽으로 폰을 밀고 템포를 세세요. 경주입니다.',
    fianchetto: '{c}의 피앙케토: 비숍이 긴 대각선 전체를 지배합니다.',
    'opposition.toi': '내가 오포지션을 잡았습니다. 물러나야 하는 것은 상대 킹입니다.',
    'opposition.lui': '상대가 오포지션을 잡았습니다. 물러나야 하는 것은 내 킹입니다.',
    'rookBehindPasser.toi': '내 {c}의 룩이 통과한 폰 뒤에 있습니다. 바로 있어야 할 자리입니다.',
    'rookBehindPasser.lui': '상대 {c}의 룩이 통과한 폰 뒤에 있습니다. 바로 있어야 할 자리입니다.',
    'wrongBishop.toi':
      '색이 맞지 않는 비숍: 내 비숍이 승진 칸을 통제하지 못해, 이론상 무승부인 엔드게임입니다.',
    'wrongBishop.lui':
      '색이 맞지 않는 비숍: 상대 비숍이 승진 칸을 통제하지 못해, 이론상 무승부인 엔드게임입니다.',
    kingActivity: '엔드게임에서는 킹을 앞으로 보내세요. 마이너 기물 하나만큼의 값을 합니다.',
    zugzwang: '추크츠방: 상대는 두어야 하고, 어떤 수를 두어도 나빠집니다.',
    blockade: '{c}의 봉쇄: 상대의 통과한 폰이 완전히 멈췄습니다.',
    'spaceAdvantage.toi': '내 공간이 더 넓습니다. 교환을 피하세요. 상대는 칸이 모자랍니다.',
    'spaceAdvantage.lui': '상대 공간이 더 넓습니다. 교환을 찾으세요. 내 기물은 칸이 모자랍니다.',
    xRayAttack: '{cases} 칸을 향한 엑스레이 공격.',
    connu: '아직 알려진 수순입니다. 이 포지션에는 이름이 있습니다: {nom}.',
    mieux: '더 좋은 수: {coup}.',
    exemple: '예를 들면: {ligne}.',
    'suite.tuJoues': '나는 {c}',
    'suite.ilJoue': '상대는 {c}',
    'suite.tuReponds': '나는 {c}로 응수',
    'suite.ilRepond': '상대는 {c}로 응수',
    cetaitMat: '메이트였습니다.',
    ceCoupPrend: '이 수로 {c}의 {p|obj} 잡습니다.',
    'titre.brilliant': '{san} — 탁월한 수!',
    'titre.great': '{san} — 버티는 단 하나의 수.',
    'titre.best': '{san} — 최선의 수.',
    'titre.excellent': '{san} — 매우 좋은 수.',
    'titre.good': '{san} — 좋은 수.',
    'titre.book': '{san} — 이론 수.',
    'titre.forced': '{san} — 강제된 수.',
    'titre.inaccuracy': '{san} — 부정확한 수.',
    'titre.mistake': '{san} — 실수.',
    'titre.miss': '{san} — 놓친 승리.',
    'titre.blunder': '{san} — 큰 실수: 이길 확률이 {n}점 줄었습니다.',
    'verdict.brilliant': '탁월한 수',
    'verdict.great': '훌륭한 수',
    'verdict.best': '최선의 수',
    'verdict.excellent': '매우 좋은 수',
    'verdict.good': '좋은 수',
    'verdict.book': '이론 수',
    'verdict.forced': '강제된 수',
    'verdict.inaccuracy': '부정확한 수',
    'verdict.mistake': '실수',
    'verdict.miss': '놓친 승리',
    'verdict.blunder': '큰 실수',
    'apres.blancGagne': '이 수 뒤로 백이 이기는 포지션입니다.',
    'apres.blancMieux': '이 수 뒤로 백이 분명히 좋습니다.',
    'apres.blancLeger': '이 수 뒤로 백이 조금 좋습니다.',
    'apres.egal': '이 수 뒤에도 포지션은 팽팽합니다.',
    'apres.noirLeger': '이 수 뒤로 흑이 조금 좋습니다.',
    'apres.noirMieux': '이 수 뒤로 흑이 분명히 좋습니다.',
    'apres.noirGagne': '이 수 뒤로 흑이 이기는 포지션입니다.',
    'apres.matBlanc': '이 수 뒤로 백이 이깁니다: {n}수 메이트.',
    'apres.matNoir': '이 수 뒤로 흑이 이깁니다: {n}수 메이트.',
    'roque.petit.toi':
      '내 킹이 킹사이드의 폰 뒤에서 안전해지고, 룩은 중앙으로 들어옵니다. 오프닝에서 가장 이득이 큰 수입니다. 두 가지 문제가 한 번에 풀립니다.',
    'roque.petit.lui': '상대 킹이 킹사이드의 폰 뒤에서 안전해지고, 룩은 중앙으로 들어옵니다.',
    'roque.grand.toi':
      '내 킹이 퀸사이드의 폰 뒤에서 안전해지고, 룩은 중앙으로 들어옵니다. 오프닝에서 가장 이득이 큰 수입니다. 두 가지 문제가 한 번에 풀립니다.',
    'roque.grand.lui': '상대 킹이 퀸사이드의 폰 뒤에서 안전해지고, 룩은 중앙으로 들어옵니다.',
    'attaque.toi': '{c}에서 내 {p|suj} {liste} 공격합니다.',
    'attaque.lui': '{c}에서 상대 {p|suj} {liste} 공격합니다.',
    'centre.toi': '이 수로 중앙의 {cases} 칸을 통제합니다. 공간이 내 기물의 자유를 정합니다.',
    'centre.lui': '이 수로 중앙의 {cases} 칸을 통제합니다. 공간이 상대 기물의 자유를 정합니다.',
    'protege.toi': '내 {c}의 {p|suj} 이제 {x} 지킵니다.',
    'protege.lui': '상대 {c}의 {p|suj} 이제 {x} 지킵니다.',
    'reste.un.toi':
      '기물 하나가 더 나왔습니다. 하나가 아직 집에 있습니다. 무언가를 벌이기 전에 꺼내세요.',
    'reste.un.lui': '상대 기물 하나가 더 나왔습니다. 하나가 아직 집에 있습니다.',
    'reste.toi':
      '기물 하나가 더 나왔습니다. 아직 {n}개가 집에 있습니다. 기물 둘로 하는 공격은 거의 언제나 실패합니다.',
    'reste.lui':
      '상대 기물 하나가 더 나왔습니다. 아직 {n}개가 집에 있습니다. 기물 둘로 하는 공격은 거의 언제나 실패합니다.',
    'ouvreLeFou.toi':
      '이 수로 대각선이 열립니다. 내 비숍이 {c}로 가서 안전한 자리에서 긴 대각선을 지배할 수 있습니다.',
    'ouvreLeFou.lui':
      '이 수로 대각선이 열립니다. 상대 비숍이 {c}로 가서 안전한 자리에서 긴 대각선을 지배할 수 있습니다.',
    attente:
      '이 수는 상대편 기물에게서 {c} 칸을 빼앗습니다. 기다리는 수입니다. 무언가를 만들지 않고 막습니다.',
    'soutien.toi':
      '내 {c}의 폰이 {d}의 폰을 받쳐 줍니다. 서로 받치는 폰 둘은 고립된 폰 둘보다 훨씬 값집니다.',
    'soutien.lui':
      '상대 {c}의 폰이 {d}의 폰을 받쳐 줍니다. 서로 받치는 폰 둘은 고립된 폰 둘보다 훨씬 값집니다.',
    avance: '이 폰은 {c}로 나아가 공간을 넓힙니다. 얻은 칸만큼 상대편 기물의 칸이 줄어듭니다.',
    prepare:
      '이 폰은 위험 없이 준비를 합니다. 자기 기물에게 칸을 열어 주고 공격이 닿지 않는 곳에 머뭅니다.',
    'colonneLibre.toi': '내 룩 앞의 {c} 파일이 열려 있습니다. 룩이 가장 값진 자리입니다.',
    'colonneLibre.lui': '상대 룩 앞의 {c} 파일이 열려 있습니다. 룩이 가장 값진 자리입니다.',
    'prise.toi': '{c}의 {p|obj} 잡습니다.',
    'prise.lui': '상대가 내 {c}의 {p|obj} 잡습니다.',
    'sansReprise.toi': '상대의 어떤 기물도 {c}에서 되잡을 수 없습니다.',
    'sansReprise.lui': '내 어떤 기물도 {c}에서 되잡을 수 없습니다.',
    'echange.toi':
      '상대가 {c}에서 {liste} 되잡을 수 있지만 교환입니다. {a|nu} 대 {b|nu}, 기물 가치는 그대로 같습니다.',
    'echange.lui':
      '{c}에서 {liste} 되잡을 수 있습니다. 교환입니다. {a|nu} 대 {b|nu}, 기물 가치는 그대로 같습니다.',
    'change.toi': '상대가 {c}에서 되잡아도 내가 이득입니다. {b|obj} 주고 {a|obj} 얻었습니다.',
    'change.lui':
      '내가 {c}에서 되잡아도 상대가 이득입니다. 상대는 {b|obj} 주고 {a|obj} 얻었습니다.',
    'bilan.ouverture': '오프닝: {nom} ({eco}). 이론대로 둔 반수: {n}.',
    'bilan.remarquables': '눈에 띄는 수: {n}. 많은 사람이 놓칠 기회를 찾아냈습니다.',
    'bilan.phase.opening': '실수 가운데 {n}개가 오프닝에 몰려 있습니다.',
    'bilan.phase.middlegame': '실수 가운데 {n}개가 미들게임에 몰려 있습니다.',
    'bilan.phase.endgame': '실수 가운데 {n}개가 엔드게임에 몰려 있습니다.',
    'bilan.titre.tresHaut': '수준이 아주 높은 대국: 정확도 {pct}%.',
    'bilan.titre.belle': '좋은 대국: 정확도 {pct}%, 낭비가 거의 없습니다.',
    'bilan.titre.inegale': '기복이 있는 대국: 멋진 수도 있지만 고쳐야 할 큰 실수도 있습니다({n}).',
    'bilan.titre.sansGaffe': '큰 실수가 없습니다. 이것이 기본이고, 잘 지켰습니다. 정확도 {pct}%.',
    'bilan.titre.progres': '정확도 {pct}%. 여기서 빠르게 늘 수 있습니다.',
    'bilan.conseil.enPrise':
      '오늘의 약점: 지키지 않은 기물. 수를 두기 전마다 2초만 들여 상대가 무엇을 공격하는지 보세요.',
    'bilan.conseil.fourchette':
      '포크의 대가가 컸습니다. 나이트가 내 기물 둘에 한꺼번에 닿는 칸을 찾아 두세요.',
    'bilan.conseil.clouage':
      '핀을 조심하세요. 킹이나 퀸 앞의 기물은 움직일 수 없고, 누구나 공격할 수 있습니다.',
    'bilan.conseil.couloir':
      '백랭크. 룩이 마지막 랭크를 떠나면 바로 킹에게 숨구멍을 만들어 주세요.',
    'bilan.conseil.ralentir':
      '가장 먼저 할 일: 천천히 두기. 잃은 점수는 대부분 조용한 포지션에서 너무 빨리 둔 수에서 나왔습니다.',
    'bilan.conseil.calcul':
      '짧은 계산을 연습하세요. 늘 두 수 앞만 보아도 이런 실수는 대부분 피할 수 있습니다.',
    'bilan.conseil.continuer':
      '이대로 계속하고, 날마다 전술 퍼즐 몇 개를 더해 눈을 날카롭게 하세요.',
  },
}
