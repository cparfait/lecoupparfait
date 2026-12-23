/**
 * Le texte des notifications poussées, dans la langue de son destinataire.
 *
 * Une notification part d'un serveur, à un moment où personne n'est devant la
 * page : il n'y a pas de fournisseur de traduction, pas de témoin de langue,
 * pas de requête dont on lirait l'en-tête. Toutes s'écrivaient donc en
 * français, et quelqu'un qui avait choisi l'anglais à l'inscription recevait
 * « Le défi du jour t'attend » sur l'écran verrouillé de son téléphone.
 *
 * La langue vient désormais du **compte du destinataire** (`preferences.locale`),
 * lue avec les abonnements. Le texte vit ici, et non dans les dictionnaires de
 * l'application web, parce que deux processus envoient des notifications :
 * les routes de Next (défi, ami, coup de correspondance) et le serveur Node
 * (rappel du défi du jour). Le second ne peut pas importer les dictionnaires —
 * son image ne contient que `packages/core`, `packages/db` et `apps/server`.
 *
 * Le français et l'anglais s'écrivent en fonctions, dix-huit autres langues en
 * modèles à trous (`MODELES`). Toute autre langue reçoit l'anglais.
 */

import type { Locale } from './phrases.ts'

/** Ce qu'une notification annonce, avec ce qu'il faut pour l'écrire. */
export type SujetDeNotification =
  | { sujet: 'defi'; auteur: string; minutes: number; increment: number }
  | { sujet: 'duel'; auteur: string }
  | { sujet: 'amiDemande'; auteur: string }
  | { sujet: 'amiAccepte'; auteur: string }
  | { sujet: 'correspondance'; auteur: string; jours: number }
  | { sujet: 'defiDuJour' }
  | { sujet: 'essai' }

export type LangueDeNotification = Locale

/**
 * La langue d'écriture pour un code de langue de compte.
 *
 * Un compte sans langue — tous ceux créés avant qu'elle soit demandée à
 * l'inscription — reçoit le français, qui était jusqu'ici la langue de toutes
 * les notifications : rien ne change pour lui.
 */
export function langueDeNotification(locale: string | null | undefined): LangueDeNotification {
  if (!locale) return 'fr'
  if (locale === 'fr' || Object.hasOwn(MODELES, locale)) return locale as LangueDeNotification
  return 'en'
}

/** La cadence telle qu'on la lit : « 5 min », « 3 min + 2 s ». */
function cadence(minutes: number, increment: number): string {
  return `${minutes} min${increment > 0 ? ` + ${increment} s` : ''}`
}

const TEXTES: Record<
  'fr' | 'en',
  {
    [S in SujetDeNotification['sujet']]: (s: Extract<SujetDeNotification, { sujet: S }>) => {
      titre: string
      corps: string
    }
  }
> = {
  fr: {
    defi: (s) => ({
      titre: `${s.auteur} te propose une partie`,
      corps: `${cadence(s.minutes, s.increment)} — l’invitation expire dans cinq minutes.`,
    }),
    duel: (s) => ({
      titre: `${s.auteur} te défie aux puzzles`,
      corps: 'Trois minutes, les mêmes puzzles — l’invitation expire dans cinq minutes.',
    }),
    amiDemande: (s) => ({
      titre: `${s.auteur} veut t’ajouter`,
      corps: 'Ouvre ton carnet pour accepter ou refuser.',
    }),
    amiAccepte: (s) => ({
      titre: `${s.auteur} et toi êtes amis`,
      corps: 'Ta demande a trouvé la sienne : vous pouvez vous défier.',
    }),
    correspondance: (s) => ({
      titre: `${s.auteur} a joué`,
      corps: `À toi de jouer — tu as ${s.jours} jour${s.jours > 1 ? 's' : ''} pour répondre.`,
    }),
    defiDuJour: () => ({
      titre: 'Le défi du jour t’attend',
      corps: 'Un puzzle, à ton niveau, valable jusqu’à minuit.',
    }),
    essai: () => ({
      titre: 'Le Coup Parfait',
      corps: 'Tout fonctionne : c’est ici que tes invitations arriveront.',
    }),
  },
  en: {
    defi: (s) => ({
      titre: `${s.auteur} wants to play`,
      corps: `${cadence(s.minutes, s.increment)} — the invitation expires in five minutes.`,
    }),
    duel: (s) => ({
      titre: `${s.auteur} challenges you to a puzzle duel`,
      corps: 'Three minutes, the same puzzles — the invitation expires in five minutes.',
    }),
    amiDemande: (s) => ({
      titre: `${s.auteur} wants to add you`,
      corps: 'Open your friends list to accept or decline.',
    }),
    amiAccepte: (s) => ({
      titre: `You and ${s.auteur} are friends`,
      corps: 'Your requests crossed: you can now challenge each other.',
    }),
    correspondance: (s) => ({
      titre: `${s.auteur} has moved`,
      corps: `Your move — you have ${s.jours} day${s.jours > 1 ? 's' : ''} to reply.`,
    }),
    defiDuJour: () => ({
      titre: 'Your daily challenge is waiting',
      corps: 'One puzzle, at your level, until midnight.',
    }),
    essai: () => ({
      titre: 'Le Coup Parfait',
      corps: 'It works: this is where your invitations will arrive.',
    }),
  },
}

/**
 * Titre et corps, pour les langues à table du cœur.
 *
 * `{a}` est l'auteur, `{c}` la cadence, `{j}` le nombre de jours : ce dernier
 * suit deux points, pour qu'aucune langue n'ait à accorder « jour ».
 */
const MODELES: Record<
  Exclude<LangueDeNotification, 'fr' | 'en'>,
  Record<SujetDeNotification['sujet'], readonly [titre: string, corps: string]>
> = {
  es: {
    defi: ['{a} te propone una partida', '{c}. La invitación caduca en cinco minutos.'],
    duel: [
      '{a} te reta a un duelo de puzles',
      'Tres minutos, los mismos puzles. La invitación caduca en cinco minutos.',
    ],
    amiDemande: ['{a} quiere añadirte', 'Abre tu lista de amigos para aceptar o rechazar.'],
    amiAccepte: ['{a} y tú sois amigos', 'Vuestras solicitudes se cruzaron: ya podéis retaros.'],
    correspondance: ['{a} ha jugado', 'Te toca. Días para responder: {j}.'],
    defiDuJour: ['El reto del día te espera', 'Un puzle a tu nivel, hasta medianoche.'],
    essai: ['Le Coup Parfait', 'Todo funciona: aquí llegarán tus invitaciones.'],
  },
  de: {
    defi: ['{a} möchte eine Partie spielen', '{c}. Die Einladung verfällt in fünf Minuten.'],
    duel: [
      '{a} fordert dich zum Aufgabenduell',
      'Drei Minuten, dieselben Aufgaben. Die Einladung verfällt in fünf Minuten.',
    ],
    amiDemande: [
      '{a} möchte dich hinzufügen',
      'Öffne deine Freundesliste, um anzunehmen oder abzulehnen.',
    ],
    amiAccepte: [
      '{a} und du seid befreundet',
      'Eure Anfragen haben sich gekreuzt: Ihr könnt euch jetzt herausfordern.',
    ],
    correspondance: ['{a} hat gezogen', 'Du bist am Zug. Tage zum Antworten: {j}.'],
    defiDuJour: [
      'Die Tagesaufgabe wartet auf dich',
      'Eine Aufgabe auf deinem Niveau, bis Mitternacht.',
    ],
    essai: ['Le Coup Parfait', 'Alles funktioniert: Hier kommen deine Einladungen an.'],
  },
  it: {
    defi: ['{a} ti propone una partita', '{c}. L’invito scade tra cinque minuti.'],
    duel: [
      '{a} ti sfida ai puzzle',
      'Tre minuti, gli stessi puzzle. L’invito scade tra cinque minuti.',
    ],
    amiDemande: ['{a} vuole aggiungerti', 'Apri la lista degli amici per accettare o rifiutare.'],
    amiAccepte: [
      'Tu e {a} siete amici',
      'Le vostre richieste si sono incrociate: ora potete sfidarvi.',
    ],
    correspondance: ['{a} ha mosso', 'Tocca a te. Giorni per rispondere: {j}.'],
    defiDuJour: ['La sfida del giorno ti aspetta', 'Un puzzle al tuo livello, fino a mezzanotte.'],
    essai: ['Le Coup Parfait', 'Funziona tutto: i tuoi inviti arriveranno qui.'],
  },
  pt: {
    defi: ['{a} quer jogar com você', '{c}. O convite expira em cinco minutos.'],
    duel: [
      '{a} desafia você nos puzzles',
      'Três minutos, os mesmos puzzles. O convite expira em cinco minutos.',
    ],
    amiDemande: ['{a} quer adicionar você', 'Abra sua lista de amigos para aceitar ou recusar.'],
    amiAccepte: [
      'Você e {a} agora são amigos',
      'Os pedidos se cruzaram: vocês já podem se desafiar.',
    ],
    correspondance: ['{a} jogou', 'Sua vez. Dias para responder: {j}.'],
    defiDuJour: ['O desafio do dia espera você', 'Um puzzle no seu nível, até a meia-noite.'],
    essai: ['Le Coup Parfait', 'Tudo funciona: seus convites vão chegar aqui.'],
  },
  nl: {
    defi: ['{a} wil een partij spelen', '{c}. De uitnodiging verloopt over vijf minuten.'],
    duel: [
      '{a} daagt je uit voor een puzzelduel',
      'Drie minuten, dezelfde puzzels. De uitnodiging verloopt over vijf minuten.',
    ],
    amiDemande: ['{a} wil je toevoegen', 'Open je vriendenlijst om te accepteren of te weigeren.'],
    amiAccepte: [
      '{a} en jij zijn vrienden',
      'Jullie verzoeken kruisten elkaar: jullie kunnen elkaar nu uitdagen.',
    ],
    correspondance: ['{a} heeft gezet', 'Jij bent aan zet. Dagen om te antwoorden: {j}.'],
    defiDuJour: [
      'De dagelijkse uitdaging wacht op je',
      'Eén puzzel op jouw niveau, tot middernacht.',
    ],
    essai: ['Le Coup Parfait', 'Alles werkt: hier komen je uitnodigingen binnen.'],
  },
  pl: {
    defi: ['{a} proponuje ci partię', '{c}. Zaproszenie wygasa za pięć minut.'],
    duel: [
      '{a} wyzywa cię na pojedynek w zadaniach',
      'Trzy minuty, te same zadania. Zaproszenie wygasa za pięć minut.',
    ],
    amiDemande: [
      '{a} chce dodać cię do znajomych',
      'Otwórz listę znajomych, aby przyjąć lub odrzucić.',
    ],
    amiAccepte: [
      '{a} i ty jesteście znajomymi',
      'Wasze zaproszenia się minęły: możecie już rzucać sobie wyzwania.',
    ],
    correspondance: ['Nowy ruch: {a}', 'Twoja kolej. Dni na odpowiedź: {j}.'],
    defiDuJour: ['Wyzwanie dnia czeka na ciebie', 'Jedno zadanie na twoim poziomie, do północy.'],
    essai: ['Le Coup Parfait', 'Wszystko działa: tutaj będą przychodzić zaproszenia.'],
  },
  ru: {
    defi: ['{a} предлагает тебе партию', '{c}. Приглашение действует пять минут.'],
    duel: [
      '{a} вызывает тебя на дуэль в задачах',
      'Три минуты, одни и те же задачи. Приглашение действует пять минут.',
    ],
    amiDemande: [
      '{a} хочет добавить тебя в друзья',
      'Открой список друзей, чтобы принять или отклонить.',
    ],
    amiAccepte: [
      '{a} и ты теперь друзья',
      'Ваши заявки совпали: теперь можно вызывать друг друга.',
    ],
    correspondance: ['Новый ход: {a}', 'Твоя очередь. Дней на ответ: {j}.'],
    defiDuJour: ['Задача дня ждёт тебя', 'Одна задача твоего уровня, до полуночи.'],
    essai: ['Le Coup Parfait', 'Всё работает: сюда будут приходить приглашения.'],
  },
  tr: {
    defi: ['{a} seninle oynamak istiyor', '{c}. Davetin süresi beş dakika sonra doluyor.'],
    duel: [
      '{a} seni bulmaca düellosuna çağırıyor',
      'Üç dakika, aynı bulmacalar. Davetin süresi beş dakika sonra doluyor.',
    ],
    amiDemande: [
      '{a} seni eklemek istiyor',
      'Kabul etmek ya da reddetmek için arkadaş listeni aç.',
    ],
    amiAccepte: [
      '{a} ile artık arkadaşsınız',
      'İstekleriniz karşılaştı: artık birbirinize meydan okuyabilirsiniz.',
    ],
    correspondance: ['{a} hamlesini yaptı', 'Sıra sende. Yanıt için kalan gün: {j}.'],
    defiDuJour: [
      'Günün meydan okuması seni bekliyor',
      'Seviyene uygun bir bulmaca, gece yarısına kadar.',
    ],
    essai: ['Le Coup Parfait', 'Her şey çalışıyor: davetlerin buraya gelecek.'],
  },
  hi: {
    defi: ['{a} की ओर से बाज़ी का न्योता', '{c}। निमंत्रण पाँच मिनट में ख़त्म हो जाएगा।'],
    duel: ['{a} की ओर से पहेलियों की चुनौती', 'तीन मिनट, वही पहेलियाँ। निमंत्रण पाँच मिनट में ख़त्म हो जाएगा।'],
    amiDemande: [
      '{a} की ओर से दोस्ती का अनुरोध',
      'स्वीकार या अस्वीकार करने के लिए अपनी दोस्तों की सूची खोलें।',
    ],
    amiAccepte: ['{a} और आप अब दोस्त हैं', 'दोनों के अनुरोध मिल गए: अब आप एक-दूसरे को चुनौती दे सकते हैं।'],
    correspondance: ['{a} ने चाल चल दी', 'आपकी बारी है। जवाब देने के लिए दिन: {j}।'],
    defiDuJour: ['आज की चुनौती आपका इंतज़ार कर रही है', 'आपके स्तर की एक पहेली, आधी रात तक।'],
    essai: ['Le Coup Parfait', 'सब ठीक चल रहा है: आपके निमंत्रण यहीं आएँगे।'],
  },
  zh: {
    defi: ['{a} 邀你下一盘棋', '{c}。邀请五分钟后失效。'],
    duel: ['{a} 向你发起谜题对决', '三分钟，同样的谜题。邀请五分钟后失效。'],
    amiDemande: ['{a} 想加你为好友', '打开好友列表来接受或拒绝。'],
    amiAccepte: ['你和 {a} 已成为好友', '你们互相发了申请：现在可以互相挑战了。'],
    correspondance: ['{a} 走棋了', '轮到你了。剩余答复天数：{j}。'],
    defiDuJour: ['今日挑战在等你', '一道适合你水平的谜题，午夜前有效。'],
    essai: ['Le Coup Parfait', '一切正常：你的邀请会出现在这里。'],
  },
  ja: {
    defi: ['{a}さんから対局のお誘い', '{c}。招待の期限は5分です。'],
    duel: ['{a}さんからパズル対決の挑戦', '3分間、同じパズルで勝負。招待の期限は5分です。'],
    amiDemande: [
      '{a}さんが友達に追加したがっています',
      '友達リストを開いて、承認するか断るか選びましょう。',
    ],
    amiAccepte: ['{a}さんと友達になりました', 'お互いの申請が重なりました。もう挑戦し合えます。'],
    correspondance: ['{a}さんが指しました', 'あなたの番です。返答までの日数：{j}。'],
    defiDuJour: ['今日の挑戦が待っています', 'あなたのレベルのパズルを1問、真夜中まで。'],
    essai: ['Le Coup Parfait', '正常に動いています。招待はここに届きます。'],
  },
  ar: {
    defi: ['دعوة إلى مباراة من {a}', '{c}. تنتهي الدعوة بعد خمس دقائق.'],
    duel: ['تحدي ألغاز من {a}', 'ثلاث دقائق، والألغاز نفسها. تنتهي الدعوة بعد خمس دقائق.'],
    amiDemande: ['طلب صداقة من {a}', 'افتح قائمة أصدقائك للقبول أو الرفض.'],
    amiAccepte: ['أنت و{a} صديقان الآن', 'تلاقى طلباكما: يمكنكما الآن تحدي بعضكما.'],
    correspondance: ['نقلة جديدة من {a}', 'الدور عليك. الأيام المتبقية للرد: {j}.'],
    defiDuJour: ['تحدي اليوم في انتظارك', 'لغز واحد بمستواك، حتى منتصف الليل.'],
    essai: ['Le Coup Parfait', 'كل شيء يعمل: هنا ستصل دعواتك.'],
  },
  ko: {
    defi: ['{a} 님이 대국을 제안했습니다', '{c}. 초대는 5분 뒤에 만료됩니다.'],
    duel: ['{a} 님이 퍼즐 대결을 신청했습니다', '3분 동안 같은 퍼즐. 초대는 5분 뒤에 만료됩니다.'],
    amiDemande: ['{a} 님이 친구로 추가하고 싶어 합니다', '친구 목록을 열어 수락하거나 거절하세요.'],
    amiAccepte: [
      '{a} 님과 친구가 되었습니다',
      '서로의 요청이 만났습니다. 이제 서로 도전할 수 있습니다.',
    ],
    correspondance: ['{a} 님이 수를 두었습니다', '내 차례입니다. 답할 수 있는 날: {j}일.'],
    defiDuJour: ['오늘의 도전이 기다립니다', '내 수준에 맞는 퍼즐 하나, 자정까지.'],
    essai: ['Le Coup Parfait', '잘 작동합니다. 초대가 여기로 옵니다.'],
  },
  uk: {
    defi: ['{a} пропонує тобі партію', '{c}. Запрошення діє п’ять хвилин.'],
    duel: [
      '{a} викликає тебе на дуель у задачах',
      'Три хвилини, ті самі задачі. Запрошення діє п’ять хвилин.',
    ],
    amiDemande: [
      '{a} хоче додати тебе в друзі',
      'Відкрий список друзів, щоб прийняти або відхилити.',
    ],
    amiAccepte: [
      '{a} і ти тепер друзі',
      'Ваші запити збіглися: тепер можна викликати одне одного.',
    ],
    correspondance: ['Новий хід: {a}', 'Твоя черга. Днів на відповідь: {j}.'],
    defiDuJour: ['Завдання дня чекає на тебе', 'Одна задача твого рівня, до півночі.'],
    essai: ['Le Coup Parfait', 'Усе працює: сюди надходитимуть запрошення.'],
  },
  vi: {
    defi: ['{a} mời bạn chơi một ván', '{c}. Lời mời hết hạn sau năm phút.'],
    duel: ['{a} thách bạn đấu câu đố', 'Ba phút, cùng các câu đố. Lời mời hết hạn sau năm phút.'],
    amiDemande: ['{a} muốn kết bạn với bạn', 'Mở danh sách bạn bè để chấp nhận hoặc từ chối.'],
    amiAccepte: [
      'Bạn và {a} đã là bạn bè',
      'Hai lời mời đã gặp nhau: giờ hai bạn có thể thách đấu nhau.',
    ],
    correspondance: ['{a} đã đi cờ', 'Đến lượt bạn. Số ngày để trả lời: {j}.'],
    defiDuJour: [
      'Thử thách hôm nay đang chờ bạn',
      'Một câu đố đúng trình độ của bạn, đến nửa đêm.',
    ],
    essai: ['Le Coup Parfait', 'Mọi thứ hoạt động tốt: lời mời sẽ đến ở đây.'],
  },
  id: {
    defi: ['{a} mengajakmu bermain', '{c}. Undangan berakhir dalam lima menit.'],
    duel: [
      '{a} menantangmu duel teka-teki',
      'Tiga menit, teka-teki yang sama. Undangan berakhir dalam lima menit.',
    ],
    amiDemande: ['{a} ingin menambahkanmu', 'Buka daftar temanmu untuk menerima atau menolak.'],
    amiAccepte: [
      'Kamu dan {a} kini berteman',
      'Permintaan kalian bertemu: sekarang kalian bisa saling menantang.',
    ],
    correspondance: ['{a} sudah melangkah', 'Giliranmu. Sisa hari untuk menjawab: {j}.'],
    defiDuJour: [
      'Tantangan hari ini menunggumu',
      'Satu teka-teki sesuai levelmu, sampai tengah malam.',
    ],
    essai: ['Le Coup Parfait', 'Semuanya berfungsi: undanganmu akan tiba di sini.'],
  },
  cs: {
    defi: ['{a} ti nabízí partii', '{c}. Pozvánka vyprší za pět minut.'],
    duel: [
      '{a} tě vyzývá na souboj v úlohách',
      'Tři minuty, stejné úlohy. Pozvánka vyprší za pět minut.',
    ],
    amiDemande: ['{a} si tě chce přidat', 'Otevři seznam přátel a přijmi, nebo odmítni.'],
    amiAccepte: [
      '{a} a ty jste přátelé',
      'Vaše žádosti se potkaly: teď se můžete navzájem vyzvat.',
    ],
    correspondance: ['Nový tah: {a}', 'Jsi na tahu. Dny na odpověď: {j}.'],
    defiDuJour: ['Výzva dne na tebe čeká', 'Jedna úloha na tvé úrovni, do půlnoci.'],
    essai: ['Le Coup Parfait', 'Všechno funguje: sem budou chodit pozvánky.'],
  },
  sv: {
    defi: ['{a} vill spela ett parti', '{c}. Inbjudan går ut om fem minuter.'],
    duel: [
      '{a} utmanar dig på en problemduell',
      'Tre minuter, samma problem. Inbjudan går ut om fem minuter.',
    ],
    amiDemande: ['{a} vill lägga till dig', 'Öppna din vänlista för att acceptera eller avböja.'],
    amiAccepte: ['Du och {a} är vänner', 'Era förfrågningar möttes: nu kan ni utmana varandra.'],
    correspondance: ['{a} har dragit', 'Din tur. Dagar kvar att svara: {j}.'],
    defiDuJour: ['Dagens utmaning väntar på dig', 'Ett problem på din nivå, fram till midnatt.'],
    essai: ['Le Coup Parfait', 'Allt fungerar: här kommer dina inbjudningar.'],
  },
}

/** Le titre et le corps d'une notification, dans la langue du destinataire. */
export function texteDeNotification(
  sujet: SujetDeNotification,
  locale: string | null | undefined,
): { titre: string; corps: string } {
  const langue = langueDeNotification(locale)
  if (langue !== 'fr' && langue !== 'en') {
    const trous: Record<string, string> = {
      a: 'auteur' in sujet ? sujet.auteur : '',
      c: sujet.sujet === 'defi' ? cadence(sujet.minutes, sujet.increment) : '',
      j: sujet.sujet === 'correspondance' ? String(sujet.jours) : '',
    }
    const remplir = (modele: string) => modele.replace(/\{(\w)\}/g, (_, nom) => trous[nom] ?? '')
    const [titre, corps] = MODELES[langue][sujet.sujet]
    return { titre: remplir(titre), corps: remplir(corps) }
  }
  const ecrire = TEXTES[langue][sujet.sujet] as (s: SujetDeNotification) => {
    titre: string
    corps: string
  }
  return ecrire(sujet)
}
