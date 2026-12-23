import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en portugais du Brésil. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'C', B: 'B', R: 'T', Q: 'D', K: 'R' },
  formes: {
    nu: formes('peão', 'cavalo', 'bispo', 'torre', 'dama', 'rei', 'peça'),
    o: formes('o peão', 'o cavalo', 'o bispo', 'a torre', 'a dama', 'o rei', 'a peça'),
    pelo: formes(
      'pelo peão',
      'pelo cavalo',
      'pelo bispo',
      'pela torre',
      'pela dama',
      'pelo rei',
      'pela peça',
    ),
    do: formes('do peão', 'do cavalo', 'do bispo', 'da torre', 'da dama', 'do rei', 'da peça'),
    um: formes('um peão', 'um cavalo', 'um bispo', 'uma torre', 'uma dama', 'um rei', 'uma peça'),
    seu: formes(
      'seu peão',
      'seu cavalo',
      'seu bispo',
      'sua torre',
      'sua dama',
      'seu rei',
      'sua peça',
    ),
    rival: formes(
      'o peão adversário',
      'o cavalo adversário',
      'o bispo adversário',
      'a torre adversária',
      'a dama adversária',
      'o rei adversário',
      'a peça adversária',
    ),
    cravado: formes('cravado', 'cravado', 'cravado', 'cravada', 'cravada', 'cravado', 'cravada'),
    carregado: formes(
      'sobrecarregado',
      'sobrecarregado',
      'sobrecarregado',
      'sobrecarregada',
      'sobrecarregada',
      'sobrecarregado',
      'sobrecarregada',
    ),
    preso: formes('preso', 'preso', 'preso', 'presa', 'presa', 'preso', 'presa'),
  },
  points: { one: '{n} ponto de material', other: '{n} pontos de material' },
  phrases: {
    cible: '{p|o} em {c}',
    avec: '{p|o} em {c}',
    defenseur: '{p|pelo} em {c}',
    et: ' e ',
    ou: ' ou ',
    'pourquoi.deux': '{p|O} em {c} ataca ao mesmo tempo {x} e {y}: um dos dois cai.',
    'pourquoi.un': '{p|O} em {c} ataca {x}.',
    'pourquoi.defendu': ' A defesa é feita {x}.',
    'mots.petitRoque': 'roque pequeno: o rei se protege na ala do rei',
    'mots.grandRoque': 'roque grande: o rei se protege na ala da dama',
    'mots.va': '{p|o} vai para {c}',
    'mots.prend': '{p|o} captura em {c}',
    'mots.promotion': ' e vira {p|um}',
    'mots.echec': ', com xeque',
    'mots.mat': ', e é xeque-mate',
    'hangingPiece.toi':
      '{p|Seu} em {c} fica sem defesa suficiente: vai cair, e são {points} a menos.',
    'hangingPiece.lui':
      '{p|Rival} em {c} fica sem defesa suficiente: vai cair, e são {points} a ganhar.',
    'hangingPiece.gain': '{p|Rival} em {c} está sem defesa: {points} a ganhar.',
    'hangingPiece.perte': '{p|Seu} em {c} está em perigo: {points} em jogo.',
    fork: 'Garfo: {p|o} em {c} ataca {n} peças de uma vez ({cases}). O adversário não consegue salvar tudo.',
    'fork.subie': 'Garfo: {p|o} em {c} ataca {n} peças de uma vez ({cases}).',
    'pin.absolu':
      'Cravada absoluta: {p|o} em {c} está {p|cravado} na frente do próprio rei em {d}. Não pode mais se mover, dá para atacar com calma.',
    pin: 'Cravada: {p|o} em {c} não pode sair sem entregar {x}.',
    skewer: 'Espeto: {p|o} em {c} precisa sair e, ao sair, deixa cair {x}.',
    'discoveredAttack.echec':
      'Xeque descoberto: ao liberar {d}, abre-se a linha {p|do} em {c} até o rei. É preciso sair do xeque, nada mais é possível.',
    discoveredAttack:
      'Ataque descoberto: a casa {d}, agora livre, abre a linha {p|do} em {c} até {e}.',
    doubleCheck: 'Xeque duplo! Impossível capturar ou interpor: o rei precisa se mover, e ponto.',
    removingTheDefender:
      'Eliminação do defensor: a captura em {c} tira a proteção de {cases}, que agora pode ser tomada.',
    overloadedPiece:
      '{p|O} em {c} está {p|carregado}: defende ao mesmo tempo {cases}. Ataque uma das duas e a outra cai.',
    trappedPiece:
      '{p|O} em {c} está {p|preso}: todas as casas de fuga estão cobertas. Não tem salvação.',
    backRankMate:
      'Cuidado com o corredor: o rei em {c} está fechado pelos próprios peões. Uma torre ou uma dama nessa fileira dá mate na hora.',
    smotheredMate:
      'Mate sufocado: o rei está preso pelas próprias peças, e o cavalo salta por cima de todas as defesas.',
    'mateIn1.toi': 'Há mate em um lance, e é para você.',
    'mateIn1.lui': 'Cuidado: seu adversário tem mate em um lance.',
    'mateIn.toi': 'Você tem um mate forçado em {n} lances{ligne}.',
    'mateIn.lui': 'Seu adversário tem um mate forçado em {n} lances{ligne}.',
    'mateThreat.toi': 'Você ameaça mate: se o adversário não defender, acabou.',
    'mateThreat.lui': 'Há uma ameaça de mate contra você: é preciso defender já.',
    'sacrifice.perdant':
      'Sacrifício em {c}: {points} entregues e nada em troca. O motor não vê ataque nem linha aberta que valha essa perda.',
    'sacrifice.gagnant':
      'Sacrifício em {c}: {points} entregues, e valeram: o que a posição dá em troca pesa mais que a peça.',
    sacrifice:
      'Sacrifício em {c}: {points} entregues para ganhar vantagem em outro lugar: tempo, linhas abertas, um rei exposto.',
    promotion: 'O peão chega a {c} e vira dama.',
    underPromotion: 'Subpromoção a {p|nu}: a dama não serviria aqui.',
    enPassant: 'Captura en passant: {c} toma o peão que acabou de avançar duas casas.',
    passedPawn:
      'Peão passado em {c}: nenhum peão adversário pode mais detê-lo. No final, isso costuma decidir.',
    protectedPassedPawn:
      'Peão passado **protegido** em {c}: apoiado por outro peão, é um dos melhores trunfos que existem.',
    isolatedPawn:
      'Peão isolado em {c}: nenhum peão amigo poderá defendê-lo. É um alvo de longo prazo.',
    doubledPawns: 'Peões dobrados em {c}: um atrapalha o outro.',
    backwardPawn:
      'Peão atrasado em {c}: nenhum peão pode mais apoiá-lo e a casa à frente está controlada.',
    outpost:
      'Posto avançado em {c}: a peça está apoiada por um peão e nenhum peão adversário pode expulsá-la.',
    'bishopPair.toi': 'Você tem o par de bispos: abra a posição, eles vão valer cada vez mais.',
    'bishopPair.lui':
      'Seu adversário tem o par de bispos: mantenha a posição fechada, senão eles vão valer cada vez mais.',
    'badBishop.toi': 'Bispo ruim em {c}: seus peões ocupam as casas da cor dele e o sufocam.',
    'badBishop.lui':
      'Bispo ruim em {c}: os peões adversários ocupam as casas da cor dele e o sufocam.',
    'openFile.toi': 'Sua torre em {c} ocupa uma coluna aberta: é o lugar ideal dela.',
    'openFile.lui': 'A torre adversária em {c} ocupa uma coluna aberta: é o lugar ideal dela.',
    semiOpenFile:
      'Coluna semiaberta para a torre em {c}: o peão adversário nessa coluna é um alvo.',
    seventhRank: 'Torre na sétima, em {c}: ela varre os peões e prende o rei na última fileira.',
    exposedKing:
      'O rei adversário em {c} está exposto. É hora de levar peças até ele, mais do que de contar material.',
    'exposedKing.subi': 'Seu rei em {c} está exposto. Proteja o rei antes de lançar um ataque.',
    'kingSafety.toi': 'Seu rei está bem protegido: você pode jogar nas alas sem medo.',
    'kingSafety.lui':
      'O rei adversário está bem protegido: um ataque direto contra ele vai custar caro.',
    development:
      'Ainda há {n} peças na casa inicial ({cases}). Tire-as de lá antes de lançar um ataque.',
    'development.adverse':
      'O adversário ainda tem {n} peças na casa inicial ({cases}). Abra o jogo antes que elas saiam.',
    'centreControl.toi': 'Você domina o centro: suas peças têm mais casas que as do adversário.',
    'centreControl.lui':
      'Seu adversário domina o centro: as peças dele têm mais casas que as suas.',
    oppositeCastling:
      'Roques opostos: lance seus peões contra o rei adversário e conte os tempos. É uma corrida.',
    fianchetto: 'Bispo em fianqueto em {c}: ele controla toda a grande diagonal.',
    'opposition.toi': 'Você tem a oposição: é o rei adversário que precisa ceder terreno.',
    'opposition.lui': 'Seu adversário tem a oposição: seu rei vai precisar ceder terreno.',
    'rookBehindPasser.toi':
      'Sua torre em {c} está atrás do peão passado, exatamente onde deve estar.',
    'rookBehindPasser.lui':
      'A torre adversária em {c} está atrás do peão passado, exatamente onde deve estar.',
    'wrongBishop.toi':
      'Bispo da cor errada: o seu não controla a casa de promoção, o final é empate na teoria.',
    'wrongBishop.lui':
      'Bispo da cor errada: o do adversário não controla a casa de promoção, o final é empate na teoria.',
    kingActivity: 'No final, avance seu rei: ele vale uma peça menor a mais.',
    zugzwang: 'Zugzwang: o adversário é obrigado a jogar, e qualquer lance piora a posição.',
    blockade: 'Bloqueio em {c}: o peão passado adversário está totalmente parado.',
    'spaceAdvantage.toi': 'Você tem mais espaço: evite as trocas, faltam casas ao adversário.',
    'spaceAdvantage.lui':
      'Seu adversário tem mais espaço: procure as trocas, faltam casas às suas peças.',
    xRayAttack: 'Ataque de raio X sobre {cases}.',
    connu: 'Você ainda está nos lances conhecidos: esta posição tem nome, {nom}.',
    mieux: 'Melhor era {coup}.',
    exemple: 'Por exemplo: {ligne}.',
    'suite.tuJoues': 'você joga {c}',
    'suite.ilJoue': 'o adversário joga {c}',
    'suite.tuReponds': 'você responde {c}',
    'suite.ilRepond': 'o adversário responde {c}',
    cetaitMat: 'Era mate.',
    ceCoupPrend: 'Este lance captura {p|o} em {c}.',
    'titre.brilliant': '{san} — brilhante!',
    'titre.great': '{san} — o único lance que segura.',
    'titre.best': '{san} — melhor lance.',
    'titre.excellent': '{san} — excelente.',
    'titre.good': '{san} — bom lance.',
    'titre.book': '{san} — lance de livro.',
    'titre.forced': '{san} — lance forçado.',
    'titre.inaccuracy': '{san} — imprecisão.',
    'titre.mistake': '{san} — erro.',
    'titre.miss': '{san} — oportunidade perdida.',
    'titre.blunder': '{san} — erro grave: {n} pontos de chance de vitória perdidos.',
    'verdict.brilliant': 'Brilhante',
    'verdict.great': 'Lance único',
    'verdict.best': 'Melhor lance',
    'verdict.excellent': 'Excelente',
    'verdict.good': 'Bom lance',
    'verdict.book': 'Lance de livro',
    'verdict.forced': 'Lance forçado',
    'verdict.inaccuracy': 'Imprecisão',
    'verdict.mistake': 'Erro',
    'verdict.miss': 'Oportunidade perdida',
    'verdict.blunder': 'Erro grave',
    'apres.blancGagne': 'Depois deste lance, as brancas têm posição ganha.',
    'apres.blancMieux': 'Depois deste lance, as brancas estão claramente melhor.',
    'apres.blancLeger': 'Depois deste lance, as brancas estão um pouco melhor.',
    'apres.egal': 'Depois deste lance, a posição continua equilibrada.',
    'apres.noirLeger': 'Depois deste lance, as pretas estão um pouco melhor.',
    'apres.noirMieux': 'Depois deste lance, as pretas estão claramente melhor.',
    'apres.noirGagne': 'Depois deste lance, as pretas têm posição ganha.',
    'apres.matBlanc': 'Depois deste lance, as brancas ganham: mate em {n}.',
    'apres.matNoir': 'Depois deste lance, as pretas ganham: mate em {n}.',
    'roque.petit.toi':
      'Seu rei se protege na ala do rei, atrás dos peões, e sua torre entra no jogo pelo centro. É o lance mais rentável da abertura: dois problemas resolvidos de uma vez.',
    'roque.petit.lui':
      'O rei adversário se protege na ala do rei, atrás dos peões, e a torre entra no jogo pelo centro.',
    'roque.grand.toi':
      'Seu rei se protege na ala da dama, atrás dos peões, e sua torre entra no jogo pelo centro. É o lance mais rentável da abertura: dois problemas resolvidos de uma vez.',
    'roque.grand.lui':
      'O rei adversário se protege na ala da dama, atrás dos peões, e a torre entra no jogo pelo centro.',
    'attaque.toi': 'De {c}, {p|seu} ataca {liste}.',
    'attaque.lui': 'De {c}, {p|rival} ataca {liste}.',
    'centre.toi':
      'Este lance assume o controle de {cases} no centro: é o espaço que decide a liberdade das suas peças.',
    'centre.lui':
      'Este lance assume o controle de {cases} no centro: é o espaço que decide a liberdade das peças adversárias.',
    'protege.toi': '{p|Seu} em {c} agora protege {x}.',
    'protege.lui': '{p|Rival} em {c} agora protege {x}.',
    'reste.un.toi':
      'Uma peça a mais em jogo. Ainda falta uma no fundo: tire-a de lá antes de lançar qualquer coisa.',
    'reste.un.lui': 'O adversário tem uma peça a mais em jogo. Ainda falta uma no fundo.',
    'reste.toi':
      'Uma peça a mais em jogo. Ainda faltam {n} no fundo: um ataque com duas peças quase sempre fracassa.',
    'reste.lui':
      'O adversário tem uma peça a mais em jogo. Ainda faltam {n} no fundo: um ataque com duas peças quase sempre fracassa.',
    'ouvreLeFou.toi':
      'Este lance abre a diagonal: seu bispo pode ir para {c} e varrer a grande diagonal em segurança.',
    'ouvreLeFou.lui':
      'Este lance abre a diagonal: o bispo adversário pode ir para {c} e varrer a grande diagonal em segurança.',
    attente:
      'Este lance tira {c} das peças do outro lado. É um lance de espera: não cria nada, impede.',
    'soutien.toi':
      'Seu peão em {c} apoia outro em {d}: dois peões que se sustentam valem muito mais que dois peões isolados.',
    'soutien.lui':
      'O peão adversário em {c} apoia outro em {d}: dois peões que se sustentam valem muito mais que dois peões isolados.',
    avance:
      'Este peão avança para {c} e ganha terreno: cada casa ganha é uma a menos para as peças do outro lado.',
    prepare:
      'Este peão prepara o terreno sem se expor: abre uma casa para suas peças sem ficar ao alcance.',
    'colonneLibre.toi': 'A coluna {c} está livre na frente da sua torre: é ali que ela vale mais.',
    'colonneLibre.lui':
      'A coluna {c} está livre na frente da torre adversária: é ali que ela vale mais.',
    'prise.toi': 'Você captura {p|o} em {c}.',
    'prise.lui': 'Seu adversário captura {p|seu} em {c}.',
    'sansReprise.toi': 'Nenhuma peça adversária pode recapturar em {c}.',
    'sansReprise.lui': 'Nenhuma das suas peças pode recapturar em {c}.',
    'echange.toi':
      'Seu adversário pode recapturar em {c} com {liste}, mas é uma troca: {a|nu} por {b|nu}, o material continua igual.',
    'echange.lui':
      'Você pode recapturar em {c} com {liste}: é uma troca, {a|nu} por {b|nu}, o material continua igual.',
    'change.toi':
      'Mesmo que seu adversário recapture em {c}, você sai ganhando: {a|nu} por {b|nu}.',
    'change.lui':
      'Mesmo que você recapture em {c}, seu adversário sai ganhando: {a|nu} por {b|nu}.',
    'bilan.ouverture': 'Você jogou {nom} ({eco}), seguida por {n} meios-lances.',
    'bilan.remarquables':
      'Lances notáveis: {n}. Você achou recursos que muita gente deixaria passar.',
    'bilan.phase.opening': '{n} dos seus erros estão concentrados na abertura.',
    'bilan.phase.middlegame': '{n} dos seus erros estão concentrados no meio-jogo.',
    'bilan.phase.endgame': '{n} dos seus erros estão concentrados no final.',
    'bilan.titre.tresHaut': 'Partida de altíssimo nível: {pct}% de precisão.',
    'bilan.titre.belle': 'Bela partida: {pct}% de precisão e pouco tempo perdido.',
    'bilan.titre.inegale':
      'Partida de altos e baixos: verdadeiros achados, mas com erros graves a corrigir ({n}).',
    'bilan.titre.sansGaffe': 'Nenhum erro grave: é a base, e você a manteve. {pct}% de precisão.',
    'bilan.titre.progres': '{pct}% de precisão. Dá para evoluir rápido aqui.',
    'bilan.conseil.enPrise':
      'Seu ponto fraco do dia: peças penduradas. Antes de cada lance, gaste dois segundos para ver o que o adversário ataca.',
    'bilan.conseil.fourchette':
      'Os garfos custaram caro. Repare nas casas de onde um cavalo alcançaria duas peças suas de uma vez.',
    'bilan.conseil.clouage':
      'Cuidado com as cravadas: uma peça na frente do seu rei ou da sua dama não pode mais se mover, e todos podem atacá-la.',
    'bilan.conseil.couloir':
      'O corredor. Dê uma casa de fuga ao seu rei assim que as torres saírem da última fileira.',
    'bilan.conseil.ralentir':
      'Prioridade absoluta: jogar mais devagar. A maioria dos pontos perdidos vem de lances rápidos demais em posições calmas.',
    'bilan.conseil.calcul':
      'Treine o cálculo curto: dois lances de antecedência, sempre, evitariam a maioria desses erros.',
    'bilan.conseil.continuer':
      'Continue assim e acrescente alguns puzzles táticos por dia para afiar a visão.',
  },
}
