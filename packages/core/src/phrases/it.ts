import { formes, type TableDePhrases } from '../phrases.ts'

/** Le coach en italien. Voir `phrases.ts` pour l'écriture des phrases. */
export const table: TableDePhrases = {
  lettres: { N: 'C', B: 'A', R: 'T', Q: 'D', K: 'R' },
  formes: {
    nu: formes('pedone', 'cavallo', 'alfiere', 'torre', 'donna', 're', 'pezzo'),
    il: formes('il pedone', 'il cavallo', 'l’alfiere', 'la torre', 'la donna', 'il re', 'il pezzo'),
    dal: formes(
      'dal pedone',
      'dal cavallo',
      'dall’alfiere',
      'dalla torre',
      'dalla donna',
      'dal re',
      'dal pezzo',
    ),
    del: formes(
      'del pedone',
      'del cavallo',
      'dell’alfiere',
      'della torre',
      'della donna',
      'del re',
      'del pezzo',
    ),
    un: formes(
      'un pedone',
      'un cavallo',
      'un alfiere',
      'una torre',
      'una donna',
      'un re',
      'un pezzo',
    ),
    tuo: formes(
      'il tuo pedone',
      'il tuo cavallo',
      'il tuo alfiere',
      'la tua torre',
      'la tua donna',
      'il tuo re',
      'il tuo pezzo',
    ),
    suo: formes(
      'il pedone avversario',
      'il cavallo avversario',
      'l’alfiere avversario',
      'la torre avversaria',
      'la donna avversaria',
      'il re avversario',
      'il pezzo avversario',
    ),
    inchiodato: formes(
      'inchiodato',
      'inchiodato',
      'inchiodato',
      'inchiodata',
      'inchiodata',
      'inchiodato',
      'inchiodato',
    ),
    carico: formes(
      'sovraccarico',
      'sovraccarico',
      'sovraccarico',
      'sovraccarica',
      'sovraccarica',
      'sovraccarico',
      'sovraccarico',
    ),
    chiuso: formes(
      'intrappolato',
      'intrappolato',
      'intrappolato',
      'intrappolata',
      'intrappolata',
      'intrappolato',
      'intrappolato',
    ),
  },
  points: { one: '{n} punto di materiale', other: '{n} punti di materiale' },
  phrases: {
    cible: '{p|il} in {c}',
    avec: '{p|il} in {c}',
    defenseur: '{p|dal} in {c}',
    et: ' e ',
    ou: ' o ',
    'pourquoi.deux': '{p|Il} in {c} attacca insieme {x} e {y}: uno dei due cade.',
    'pourquoi.un': '{p|Il} in {c} attacca {x}.',
    'pourquoi.defendu': ' La difesa arriva {x}.',
    'mots.petitRoque': 'arrocco corto: il re si mette al sicuro sull’ala di re',
    'mots.grandRoque': 'arrocco lungo: il re si mette al sicuro sull’ala di donna',
    'mots.va': '{p|il} va in {c}',
    'mots.prend': '{p|il} cattura in {c}',
    'mots.promotion': ' e diventa {p|un}',
    'mots.echec': ', con scacco',
    'mots.mat': ', ed è scacco matto',
    'hangingPiece.toi':
      '{p|Tuo} in {c} resta senza difesa sufficiente: cadrà, e sono {points} in meno.',
    'hangingPiece.lui':
      '{p|Suo} in {c} resta senza difesa sufficiente: cadrà, e sono {points} da guadagnare.',
    'hangingPiece.gain': '{p|Suo} in {c} è in presa: {points} da guadagnare.',
    'hangingPiece.perte': '{p|Tuo} in {c} è in pericolo: {points} in gioco.',
    fork: 'Forchetta: {p|il} in {c} attacca {n} pezzi in un colpo ({cases}). L’avversario non può salvare tutto.',
    'fork.subie': 'Forchetta: {p|il} in {c} attacca {n} pezzi in un colpo ({cases}).',
    'pin.absolu':
      'Inchiodatura assoluta: {p|il} in {c} è {p|inchiodato} davanti al proprio re in {d}. Non può più muoversi, lo si può attaccare con calma.',
    pin: 'Inchiodatura: {p|il} in {c} non può spostarsi senza cedere {x}.',
    skewer: 'Infilata: {p|il} in {c} deve spostarsi, e andandosene lascia cadere {x}.',
    'discoveredAttack.echec':
      'Scacco di scoperta: liberando {d} si apre la linea {p|del} in {c} verso il re. Bisogna parare lo scacco, nient’altro è possibile.',
    discoveredAttack:
      'Attacco di scoperta: la casa {d}, ora libera, apre la linea {p|del} in {c} verso {e}.',
    doubleCheck:
      'Scacco doppio! Impossibile catturare o interporre qualcosa: il re deve muoversi, punto.',
    removingTheDefender:
      'Eliminazione del difensore: la cattura in {c} toglie la protezione a {cases}, che ora si può prendere.',
    overloadedPiece:
      '{p|Il} in {c} è {p|carico}: difende insieme {cases}. Attacca una delle due e l’altra cade.',
    trappedPiece:
      '{p|Il} in {c} è {p|chiuso}: tutte le case di fuga sono coperte. Non c’è salvezza.',
    backRankMate:
      'Attenzione al corridoio: il re in {c} è chiuso dai propri pedoni. Una torre o una donna su quella traversa dà matto subito.',
    smotheredMate:
      'Matto affogato: il re è prigioniero dei propri pezzi, e il cavallo salta sopra ogni difesa.',
    'mateIn1.toi': 'C’è matto in una mossa, ed è per te.',
    'mateIn1.lui': 'Attenzione: il tuo avversario ha matto in una mossa.',
    'mateIn.toi': 'Hai un matto forzato in {n} mosse{ligne}.',
    'mateIn.lui': 'Il tuo avversario ha un matto forzato in {n} mosse{ligne}.',
    'mateThreat.toi': 'Minacci matto: se l’avversario non para, è finita.',
    'mateThreat.lui': 'C’è una minaccia di matto contro di te: va parata subito.',
    'sacrifice.perdant':
      'Sacrificio in {c}: {points} ceduti e niente in cambio. Il motore non vede né attacco né linea aperta che valga questa perdita.',
    'sacrifice.gagnant':
      'Sacrificio in {c}: {points} ceduti, e li valgono: quello che la posizione dà in cambio pesa più del pezzo.',
    sacrifice:
      'Sacrificio in {c}: {points} ceduti per un vantaggio altrove: tempo, linee aperte, un re scoperto.',
    promotion: 'Il pedone arriva in {c} e diventa donna.',
    underPromotion: 'Sottopromozione a {p|nu}: qui la donna non andrebbe bene.',
    enPassant: 'Presa en passant: {c} cattura il pedone appena avanzato di due case.',
    passedPawn:
      'Pedone passato in {c}: nessun pedone avversario può più fermarlo. In finale è spesso decisivo.',
    protectedPassedPawn:
      'Pedone passato **protetto** in {c}: sostenuto da un altro pedone, è una delle migliori risorse che esistano.',
    isolatedPawn:
      'Pedone isolato in {c}: nessun pedone amico potrà mai difenderlo. È un bersaglio a lungo termine.',
    doubledPawns: 'Pedoni doppiati in {c}: si bloccano a vicenda.',
    backwardPawn:
      'Pedone arretrato in {c}: nessun pedone può più sostenerlo e la casa davanti è controllata.',
    outpost:
      'Avamposto in {c}: il pezzo è sostenuto da un pedone e nessun pedone avversario può scacciarlo.',
    'bishopPair.toi': 'Hai la coppia degli alfieri: apri la posizione, varranno sempre di più.',
    'bishopPair.lui':
      'Il tuo avversario ha la coppia degli alfieri: tieni chiusa la posizione, o varranno sempre di più.',
    'badBishop.toi':
      'Alfiere cattivo in {c}: i tuoi pedoni occupano le case del suo colore e lo soffocano.',
    'badBishop.lui':
      'Alfiere cattivo in {c}: i pedoni avversari occupano le case del suo colore e lo soffocano.',
    'openFile.toi': 'La tua torre in {c} occupa una colonna aperta: è il suo posto ideale.',
    'openFile.lui': 'La torre avversaria in {c} occupa una colonna aperta: è il suo posto ideale.',
    semiOpenFile:
      'Colonna semiaperta per la torre in {c}: il pedone avversario su quella colonna è un bersaglio.',
    seventhRank:
      'Torre in settima, in {c}: fa strage di pedoni e chiude il re sull’ultima traversa.',
    exposedKing:
      'Il re avversario in {c} è scoperto. È il momento di portare pezzi verso di lui, più che di contare il materiale.',
    'exposedKing.subi':
      'Il tuo re in {c} è scoperto. Mettilo al sicuro prima di lanciare un attacco.',
    'kingSafety.toi': 'Il tuo re è ben protetto: puoi giocare sulle ali senza paura.',
    'kingSafety.lui':
      'Il re avversario è ben protetto: un attacco diretto contro di lui costerà caro.',
    development:
      'Restano {n} pezzi sulla casa di partenza ({cases}). Falli uscire prima di lanciare un attacco.',
    'development.adverse':
      'L’avversario ha ancora {n} pezzi nella casa di partenza ({cases}). Apri il gioco prima che escano.',
    'centreControl.toi': 'Domini il centro: i tuoi pezzi hanno più case di quelli avversari.',
    'centreControl.lui':
      'Il tuo avversario domina il centro: i suoi pezzi hanno più case dei tuoi.',
    oppositeCastling:
      'Arrocchi opposti: lancia i pedoni contro il re avversario e conta i tempi. È una corsa.',
    fianchetto: 'Alfiere in fianchetto in {c}: controlla tutta la grande diagonale.',
    'opposition.toi': 'Hai l’opposizione: è il re avversario che deve cedere terreno.',
    'opposition.lui': 'Il tuo avversario ha l’opposizione: sarà il tuo re a dover cedere terreno.',
    'rookBehindPasser.toi':
      'La tua torre in {c} è dietro il pedone passato, proprio dove deve stare.',
    'rookBehindPasser.lui':
      'La torre avversaria in {c} è dietro il pedone passato, proprio dove deve stare.',
    'wrongBishop.toi':
      'Alfiere del colore sbagliato: il tuo non controlla la casa di promozione, il finale è teoricamente patta.',
    'wrongBishop.lui':
      'Alfiere del colore sbagliato: quello avversario non controlla la casa di promozione, il finale è teoricamente patta.',
    kingActivity: 'In finale, fai avanzare il re: vale un pezzo leggero in più.',
    zugzwang:
      'Zugzwang: l’avversario è costretto a muovere, e ogni mossa peggiora la sua posizione.',
    blockade: 'Blocco in {c}: il pedone passato avversario è fermato di netto.',
    'spaceAdvantage.toi': 'Hai più spazio: evita i cambi, all’avversario mancano le case.',
    'spaceAdvantage.lui':
      'Il tuo avversario ha più spazio: cerca i cambi, ai tuoi pezzi mancano le case.',
    xRayAttack: 'Attacco a raggi X su {cases}.',
    connu: 'Sei ancora nelle mosse conosciute: questa posizione ha un nome, {nom}.',
    mieux: 'Meglio era {coup}.',
    exemple: 'Per esempio: {ligne}.',
    'suite.tuJoues': 'giochi {c}',
    'suite.ilJoue': 'l’avversario gioca {c}',
    'suite.tuReponds': 'rispondi {c}',
    'suite.ilRepond': 'l’avversario risponde {c}',
    cetaitMat: 'Era matto.',
    ceCoupPrend: 'Questa mossa cattura {p|il} in {c}.',
    'titre.brilliant': '{san} — brillante!',
    'titre.great': '{san} — l’unica mossa che tiene.',
    'titre.best': '{san} — mossa migliore.',
    'titre.excellent': '{san} — eccellente.',
    'titre.good': '{san} — buona mossa.',
    'titre.book': '{san} — mossa di teoria.',
    'titre.forced': '{san} — mossa forzata.',
    'titre.inaccuracy': '{san} — imprecisione.',
    'titre.mistake': '{san} — errore.',
    'titre.miss': '{san} — occasione persa.',
    'titre.blunder': '{san} — errore grave: {n} punti di probabilità di vittoria persi.',
    'verdict.brilliant': 'Brillante',
    'verdict.great': 'Mossa unica',
    'verdict.best': 'Mossa migliore',
    'verdict.excellent': 'Eccellente',
    'verdict.good': 'Buona mossa',
    'verdict.book': 'Mossa di teoria',
    'verdict.forced': 'Mossa forzata',
    'verdict.inaccuracy': 'Imprecisione',
    'verdict.mistake': 'Errore',
    'verdict.miss': 'Occasione persa',
    'verdict.blunder': 'Errore grave',
    'apres.blancGagne': 'Dopo questa mossa, il Bianco ha una posizione vincente.',
    'apres.blancMieux': 'Dopo questa mossa, il Bianco sta nettamente meglio.',
    'apres.blancLeger': 'Dopo questa mossa, il Bianco sta un po’ meglio.',
    'apres.egal': 'Dopo questa mossa, la posizione resta in equilibrio.',
    'apres.noirLeger': 'Dopo questa mossa, il Nero sta un po’ meglio.',
    'apres.noirMieux': 'Dopo questa mossa, il Nero sta nettamente meglio.',
    'apres.noirGagne': 'Dopo questa mossa, il Nero ha una posizione vincente.',
    'apres.matBlanc': 'Dopo questa mossa, il Bianco vince: matto in {n}.',
    'apres.matNoir': 'Dopo questa mossa, il Nero vince: matto in {n}.',
    'roque.petit.toi':
      'Il tuo re si mette al sicuro sull’ala di re, dietro i suoi pedoni, e la torre entra in gioco dal centro. È la mossa più redditizia dell’apertura: due problemi risolti in un colpo.',
    'roque.petit.lui':
      'Il re avversario si mette al sicuro sull’ala di re, dietro i suoi pedoni, e la torre entra in gioco dal centro.',
    'roque.grand.toi':
      'Il tuo re si mette al sicuro sull’ala di donna, dietro i suoi pedoni, e la torre entra in gioco dal centro. È la mossa più redditizia dell’apertura: due problemi risolti in un colpo.',
    'roque.grand.lui':
      'Il re avversario si mette al sicuro sull’ala di donna, dietro i suoi pedoni, e la torre entra in gioco dal centro.',
    'attaque.toi': 'Da {c}, {p|tuo} attacca {liste}.',
    'attaque.lui': 'Da {c}, {p|suo} attacca {liste}.',
    'centre.toi':
      'Questa mossa prende il controllo di {cases} al centro: è lo spazio a decidere la libertà dei tuoi pezzi.',
    'centre.lui':
      'Questa mossa prende il controllo di {cases} al centro: è lo spazio a decidere la libertà dei pezzi avversari.',
    'protege.toi': '{p|Tuo} in {c} ora protegge {x}.',
    'protege.lui': '{p|Suo} in {c} ora protegge {x}.',
    'reste.un.toi':
      'Un pezzo in più in gioco. Te ne resta uno in fondo: fallo uscire prima di lanciare qualsiasi cosa.',
    'reste.un.lui': 'L’avversario ha un pezzo in più in gioco. Gliene resta uno in fondo.',
    'reste.toi':
      'Un pezzo in più in gioco. Te ne restano {n} in fondo: un attacco con due pezzi fallisce quasi sempre.',
    'reste.lui':
      'L’avversario ha un pezzo in più in gioco. Gliene restano {n} in fondo: un attacco con due pezzi fallisce quasi sempre.',
    'ouvreLeFou.toi':
      'Questa mossa apre la diagonale: il tuo alfiere può andare in {c} e spazzare la grande diagonale stando al sicuro.',
    'ouvreLeFou.lui':
      'Questa mossa apre la diagonale: l’alfiere avversario può andare in {c} e spazzare la grande diagonale stando al sicuro.',
    attente:
      'Questa mossa toglie {c} ai pezzi dell’altro campo. È una mossa d’attesa: non crea nulla, impedisce.',
    'soutien.toi':
      'Il tuo pedone in {c} ne sostiene un altro in {d}: due pedoni che si tengono valgono molto più di due pedoni isolati.',
    'soutien.lui':
      'Il pedone avversario in {c} ne sostiene un altro in {d}: due pedoni che si tengono valgono molto più di due pedoni isolati.',
    avance:
      'Questo pedone avanza in {c} e guadagna terreno: ogni casa conquistata è una in meno per i pezzi dell’altro campo.',
    prepare:
      'Questo pedone prepara il terreno senza esporsi: apre una casa ai suoi pezzi restando fuori tiro.',
    'colonneLibre.toi': 'La colonna {c} è libera davanti alla tua torre: è lì che vale di più.',
    'colonneLibre.lui':
      'La colonna {c} è libera davanti alla torre avversaria: è lì che vale di più.',
    'prise.toi': 'Catturi {p|il} in {c}.',
    'prise.lui': 'Il tuo avversario cattura {p|tuo} in {c}.',
    'sansReprise.toi': 'Nessun pezzo avversario può riprendere in {c}.',
    'sansReprise.lui': 'Nessuno dei tuoi pezzi può riprendere in {c}.',
    'echange.toi':
      'Il tuo avversario può riprendere in {c} con {liste}, ma è un cambio: {a|nu} per {b|nu}, il materiale resta pari.',
    'echange.lui':
      'Puoi riprendere in {c} con {liste}: è un cambio, {a|nu} per {b|nu}, il materiale resta pari.',
    'change.toi': 'Anche se il tuo avversario riprende in {c}, ci guadagni: {a|nu} per {b|nu}.',
    'change.lui': 'Anche se riprendi in {c}, ci guadagna il tuo avversario: {a|nu} per {b|nu}.',
    'bilan.ouverture': 'Hai giocato {nom} ({eco}), seguita per {n} semimosse.',
    'bilan.remarquables':
      'Mosse notevoli: {n}. Hai trovato risorse che molti si lascerebbero sfuggire.',
    'bilan.phase.opening': '{n} dei tuoi errori sono concentrati in apertura.',
    'bilan.phase.middlegame': '{n} dei tuoi errori sono concentrati nel mediogioco.',
    'bilan.phase.endgame': '{n} dei tuoi errori sono concentrati in finale.',
    'bilan.titre.tresHaut': 'Partita di altissimo livello: {pct}% di precisione.',
    'bilan.titre.belle': 'Bella partita: {pct}% di precisione e poco tempo perso.',
    'bilan.titre.inegale':
      'Partita altalenante: vere trovate, ma con errori gravi da correggere ({n}).',
    'bilan.titre.sansGaffe':
      'Nessun errore grave: è la base, e l’hai tenuta. {pct}% di precisione.',
    'bilan.titre.progres': '{pct}% di precisione. Qui c’è di che migliorare in fretta.',
    'bilan.conseil.enPrise':
      'Il tuo punto debole di oggi: i pezzi lasciati in presa. Prima di ogni mossa, prenditi due secondi per vedere che cosa attacca l’avversario.',
    'bilan.conseil.fourchette':
      'Le forchette ti sono costate care. Individua le case da cui un cavallo raggiungerebbe due tuoi pezzi insieme.',
    'bilan.conseil.clouage':
      'Attenzione alle inchiodature: un pezzo davanti al tuo re o alla tua donna non può più muoversi, e tutti possono attaccarlo.',
    'bilan.conseil.couloir':
      'Il corridoio. Dai una casa d’aria al re appena le torri lasciano l’ultima traversa.',
    'bilan.conseil.ralentir':
      'Priorità assoluta: rallentare. Gran parte dei punti persi viene da mosse giocate troppo in fretta in posizioni tranquille.',
    'bilan.conseil.calcul':
      'Allena il calcolo breve: due mosse in anticipo, sempre, basterebbero a evitare quasi tutti questi errori.',
    'bilan.conseil.continuer':
      'Continua così e aggiungi qualche puzzle tattico al giorno per affinare la vista.',
  },
}
