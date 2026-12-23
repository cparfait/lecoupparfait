/**
 * العربية.
 *
 * L'arabe couvre vingt-cinq pays et une tradition ancienne : le jeu est passé
 * par le monde arabe avant d'atteindre l'Europe, et « échec et mat » vient de
 * « الشاه مات ». Traduction complète.
 *
 * ── L'écriture de droite à gauche ───────────────────────────────────────────
 *
 * La langue est marquée `rtl` dans le registre (voir `langues.ts`). Les textes
 * sont écrits sans supposer d'ordre : aucune flèche « → » dans une phrase,
 * aucune tournure qui dépende de la position d'un mot à l'écran.
 */

import type { Traduction } from '../dictionary.ts'

export const ar: Traduction = {
  app: {
    name: 'Le Coup Parfait',
    tagline: 'اعثر عليها. في كل مرة.',
    description:
      'منصّة شطرنج حرّة: دروس موجَّهة بالصوت، تحليل يشرح كل نقلة، مباريات ضد الحاسوب أو مع الأصدقاء. مجانًا، بلا إعلانات، وبلا حساب إجباري.',
  },

  nav: {
    today: 'اليوم',
    me: 'أنا',
    everything: 'كل ما تبقى',
    everythingHint: 'التطبيق كله، مرتبًا حسب ما تريد فعله',
    restOfSection: 'بقية قسم {rubrique}',
    home: 'الرئيسية',
    play: 'العب',
    career: 'المسيرة',
    careerHint: 'اثنا عشر فصلًا، من النقلة الأولى إلى أول فوز واضح',
    puzzles: 'الألغاز',
    openings: 'الافتتاحيات',
    endgames: 'نهايات المباراة',
    analysis: 'التحليل',
    vision: 'رؤية الرقعة',
    glossary: 'المصطلحات',
    glossaryIntro:
      'مصطلحات مشروحة بكلمات بسيطة ({n}): القواعد، والمادة، ومراحل المباراة، والأنماط التي يعرف المدرب تمييزها وتسميتها في مبارياتك. بعضها ({illustres}) يظهر على رقعة: بجانب اسمه نقطة. مكبّر الصوت بجانب كل كلمة يقرأ التعريف.',
    famRegles: 'القواعد',
    famPieces: 'القطع والمادة',
    famPhases: 'مراحل المباراة',
    famEvaluation: 'التقييم واللعب',
    famMotifs: 'الأنماط التكتيكية',
    leaderboard: 'الترتيب',
    friends: 'الأصدقاء',
    editor: 'المحرّر',
    studies: 'الدراسات',
    settings: 'التفضيلات',
    signIn: 'تسجيل الدخول',
    signUp: 'إنشاء حساب',
    signOut: 'تسجيل الخروج',
    menu: 'القائمة',
    community: 'المجتمع',
    tools: 'الأدوات',
    more: 'المزيد',
    moreHint: 'المجتمع والأدوات والحساب والإعدادات',
    account: 'الحساب',
    about: 'عن المشروع',
    credits: 'شكر وتراخيص',
    installDesktop: 'التثبيت على الحاسوب',
    privacy: 'الخصوصية',
    admin: 'الإدارة',
    updatesAvailable: 'التحديثات المتاحة: {n}',
    vsComputer: 'ضد الحاسوب',
    vsFriend: 'ضد شخص',
    lichess: 'ضد لاعب من Lichess',
    localGame: 'اثنان على هذه الشاشة',
    correspondence: 'مبارياتي بالمراسلة',
    tournaments: 'البطولات',
    watch: 'شاهد مباراة',
    lessons: 'دروس موجَّهة',
    palier: 'مستواك',
    principes: 'مبادئ وتذكِرة',
    puzzleRush: 'سباق الألغاز',
    dailyChallenge: 'تحدّي اليوم',
    analyseGame: 'حلّل مباراة',
    stats: 'الإحصاءات',
    myProfile: 'ملفي الشخصي',
    clock: 'الساعة',
    eloCalculator: 'حاسبة إيلو',
    draw: 'القرعة',
    arbiter: 'مذكّرة التحكيم',
    vsComputerHint: '20 مستوى، 7 طباع',
    vsFriendHint: 'رابط واحد، أو أيام لكل نقلة',
    lichessHint: 'خصوم حقيقيون في أي ساعة',
    localGameHint: 'اثنان، على جهاز واحد',
    clockHint: 'ساعة لمباراتك على رقعة حقيقية',
    eloCalculatorHint: 'ما تمنحه البطولة أو تأخذه منك',
    drawHint: 'الألوان والمواجهات وترتيب البدء',
    arbiterHint: 'القواعد المختلَف عليها، في صفحة واحدة',
    correspondenceHint: 'المباريات التي عليك الدور فيها',
    tournamentsHint: 'حلبة: تدخل وتخرج متى شئت',
    leaderboardHint: 'من يلعب هنا، وبأي مستوى',
    friendsHint: 'قائمتك والتحديات الواردة',
    statsHint: 'ما تقوله مبارياتك عن لعبك',
    watchHint: 'المباريات الجارية',
    lessonsHint: '{n} درسًا، من الصفر إلى ذخيرة افتتاحية',
    palierHint: 'ما يكلّفك نقاطًا في مستواك',
    principesHint: 'تذكِرة ما قبل كل نقلة، والمبادئ',
    openingsHint: '3810 افتتاحيات مسمّاة',
    endgamesHint: '3568 وضعية مصنَّفة',
    visionHint: 'تمييز المربّعات بنظرة واحدة',
    glossaryHint: 'المصطلحات، مشروحة',
    puzzlesHint: 'تكتيك في مستواك',
    puzzleRushHint: 'أكبر عدد ممكن، ضد الوقت',
    puzzleDuel: 'مبارزة ألغاز',
    puzzleDuelHint: 'ضد صديق، في ثلاث دقائق',
    dailyChallengeHint: 'الوضعية نفسها للجميع',
    analyseGameHint: 'نقلة بنقلة، مع الأسباب',
    studiesHint: 'وضعياتك المشروحة',
    editorHint: 'تركيب وضعية',
    levelTest: 'اختبار المستوى',
    levelTestHint: 'ست دقائق لتعرف مستواك',
    firstWin: 'أول فوز',
    firstWinHint: 'القطع والمات أثناء اللعب',
    progress: 'تحسين المستوى',
    listen: 'الاستماع إلى البرنامج',
    listenHint: 'الدروس مقروءة بصوت عالٍ',
    groupLearn: 'التعلّم',
    groupTrain: 'التدريب',
    groupReference: 'مراجع',
  },

  home: {
    statsLevels: 'مستوى للخصوم، من {min} إلى {max} إيلو',
    statsTablebase: 'قطع: نهايات محلولة بإتقان',
    heroTitle: 'الشطرنج، مشروحًا أخيرًا.',
    heroSubtitle:
      'محرّك لا يكتفي بقول أي نقلة تلعب، بل يقول **لماذا**. وصوت يرافقك. وبلا مقابل، إلى الأبد.',
    ctaGuest: 'بلا تسجيل',
    features: {
      coachTitle: 'مدرّب يتكلّم',
      coachBody:
        'كل نقلة يُعلَّق عليها بصوت عالٍ. التثبيت، الشوكة، مات الصف الأخير: تسمع أسماءها في اللحظة التي تظهر فيها على رقعتك.',
      analysisTitle: 'تحليل مشروح',
      analysisBody:
        'يعمل Stockfish 19 على الخادم بكامل قوّته. كل خطأ يُصنَّف، وأفضل نقلة تُعرض — والأهم أن السبب مكتوب بالكلمات.',
      levelsTitle: '20 مستوى، 7 طباع',
      levelsBody:
        'من 100 إلى 3200 في إيلو. خصوم لكلٍّ أسلوبه: واحد يهاجم، وآخر يخنق، وثالث يضحّي بكل شيء. اختر شريك تدريبك.',
      dataTitle: 'ملايين الوضعيات',
      dataBody:
        '3810 افتتاحيات مسمّاة، وستة ملايين لغز مُقيَّم وموسوم، ونهايات مثالية حتى سبع قطع. كل ذلك حرّ من الحقوق.',
      friendsTitle: 'أصدقاؤك، برابط واحد',
      friendsBody: 'أنشئ مباراة، وشارك العنوان، والعبوا. لا تسجيل للضيف، ولا إعلانات، ولا حدود.',
      freeTitle: '100 % مجاني، 100 % حرّ',
      freeBody:
        'لا ميزة مدفوعة، ولا متعقِّب، ولا بيانات تُباع. الشيفرة برخصة AGPL: استضفها بنفسك إن شئت.',
    },
    badge: 'مجاني 100% · مفتوح المصدر · بلا إعلانات',
    heroTitleTop: 'الشطرنج،',
    heroTitleBottom: 'مشروحًا أخيرًا.',
    noSignup: 'لا حاجة إلى التسجيل للعب أو التعلّم.',
    accountBefore: 'الحساب —',
    accountLink: 'مجاني، اسم مستخدم وكلمة مرور',
    accountAfter: '— يضيف تحدي اليوم وسلسلتك وتصنيفك في كل توقيت وسجل مبارياتك.',
    goFurther: 'المزيد',
    statsGames: 'مباراة لُعبت',
    statsPuzzles: 'لغزًا متاحًا',
    statsOpenings: 'افتتاحية مسجَّلة',
    startTitle: 'من أين أبدأ؟',
    discoverTitle: 'أكتشف الشطرنج لأول مرة',
    discoverHint: 'الدرس الأول · {lecon} · {minutes} د',
    discoverWin: 'اربح مباراتك الأولى',
    resumeTitle: 'المتابعة من حيث توقفت',
    resumeHint: '{etape} · {n} / {total}',
    knowTitle: 'أعرف اللعب مسبقًا',
    knowHint: 'اختبار المستوى · عدد الوضعيات: {n}',
    playTitle: 'أريد اللعب فقط',
    playHint: 'ضد الحاسوب · عدد المستويات: {n} · بلا حساب',
    catalogTitle: 'ما يكفي للتقدم سنوات',
    dailyNeedsAccount: 'يتطلب حسابًا مجانيًا يحفظ سلسلة أيامك',
  },

  colonne: {
    metaTitle: 'اليوم',
    metaDesc: 'ثمانية تمارين قصيرة تناسب مستواك. في النهاية يصبح بيدقك وزيرًا.',
    avance: '{n} من {total} مربعات',
    debutTitre: 'ثمانية مربعات.',
    debutPhrase: 'في النهاية يصبح بيدقك وزيرًا.',
    resteTitre: 'المربعات المتبقية: {n}.',
    resteTitreUne: 'بقي مربع واحد.',
    restePhrase: 'ثم يصبح بيدقك وزيرًا.',
    finiTitre: 'وزير!',
    finiPhrase: 'العمود التالي ينتظرك غدًا.',
    commencer: 'ابدأ',
    continuer: 'متابعة',
    encore: 'عمود آخر',
    jouerPartie: 'العب مباراة',
    choisir: 'أختار بنفسي',
    aide: 'ساعدني',
    aideCoup: 'أرني النقلة',
    juste: 'هذا هو.',
    justeMat: 'كش مات.',
    rate: 'ليست هذه. واصل البحث.',
    suite: 'جيد. والآن؟',
    serie: 'السلسلة: {n} أيام.',
    serieUne: 'اليوم الأول من سلسلتك.',
    visiteurTitre: 'الشطرنج، ثمانية مربعات في اليوم.',
    visiteurPhrase: 'لم تلعب من قبل؟ فوزك الأول على بعد خمس دقائق.',
    visiteurDebuter: 'هيا بنا',
    visiteurReprendre: 'المتابعة من حيث توقفت',
    visiteurSait: 'أعرف اللعب مسبقًا',
    q: {
      mat: 'اعثر على طريق المات.',
      matUn: 'مات في نقلة.',
      matDeux: 'مات في نقلتين.',
      prise: 'ماذا يمكنك أن تأخذ؟',
      dame: 'يمكن لبيدقك أن يصبح وزيرًا.',
      roque: 'ضع ملكك في أمان: بيّت.',
      passant: 'خذ البيدق بالتجاوز.',
      double: 'هاجم شيئين معًا.',
      clouage: 'ثبّت الحصان أمام وزيره.',
      decouverte: 'حرّك قطعة فتعطي أخرى كشًا.',
      parade: 'كش! سد الطريق.',
      saut: 'اقفز بحصانك من فوقها.',
      centre: 'احتل الوسط ببيدق.',
      sortie: 'أخرج فيلك.',
      gagnant: 'اعثر على أفضل نقلة.',
      erreur: 'فاتتك هذه النقلة من قبل. والآن؟',
    },
  },

  ecrans: {
    quetes: 'لغز اليوم ومهامه',
    theme: 'مباراة بموضوع',
    apprendre: 'التعلّم',
    lecons: 'الدروس',
    programme: 'البرنامج',
    principes: 'المبادئ',
    lexique: 'المصطلحات',
    puzzles: 'الألغاز',
    monNiveau: 'على مستواي',
    defi: 'لغز اليوم',
    rush: 'ضد الساعة',
    duel: 'مبارزة',
    vision: 'تحديد المربعات',
    ouvertures: 'الافتتاحيات',
    explorer: 'استكشاف',
    reviser: 'مراجعة افتتاحياتي',
    idees: 'الأفكار',
    finales: 'نهايات المباراة',
    carriere: 'المسيرة',
    quelquun: 'مع شخص ما',
    unAmi: 'صديق',
    surLichess: 'على Lichess',
    correspondance: 'بالمراسلة',
    memeEcran: 'على هذه الشاشة',
    tournois: 'البطولات',
    arenes: 'الساحات',
    enDirect: 'مباريات مباشرة',
    progres: 'تقدمي',
    palier: 'مرحلتي',
    erreurs: 'أخطائي',
    coach: 'مدربي',
    chiffres: 'أرقامي',
    analyse: 'التحليل',
    unePartie: 'مباراة',
    unePosition: 'وضعية',
    etudes: 'دراساتي',
    amis: 'الأصدقاء',
    mesAmis: 'أصدقائي',
    classement: 'الترتيب',
    pendule: 'الساعة',
  },

  moi: {
    chercher: 'ابحث في التطبيق',
    rien: 'لا شيء يحمل هذا الاسم.',
    title: 'أنا',
    metaDesc: 'أيامك ومستواك ومبارياتك وأصدقاؤك.',
    visiteur: 'أنت',
    jours: 'آخر أيامك: {n}',
    joursFaits: 'أيام اللعب: {faits} من {n}',
    legende: 'بيدق: لعبت. وزير: أنهيت عمودك.',
    compte: 'أنشئ حسابًا لتحتفظ بأيامك ومبارياتك.',
    creer: 'إنشاء حساب',
    parties: 'مبارياتي',
    erreurs: 'أخطائي للمراجعة',
    amis: 'أصدقائي',
    chiffres: 'أرقامي',
    analyser: 'حلّل مباراة',
    reste: 'كل ما تبقى',
    reglages: 'التفضيلات',
  },

  jouerNu: {
    niveauSur: 'المستوى {n} من {total}',
    moinsFort: 'أضعف',
    plusFort: 'أقوى',
    sansPendule: 'بلا ساعة',
    minutes: '{n} د',
    pendule: 'الساعة',
    jouer: 'العب',
    quelquun: 'اللعب مع شخص ما',
    reprendre: 'استئناف مباراتي',
    regler: 'اختيار اللون والمساعدة…',
    autres: 'طرق أخرى للعب',
  },

  debut: {
    accueilTitre: 'اربح مباراتك الأولى.',
    accueilPhrase: 'لم تلعب من قبل؟ ممتاز. نبدأ معًا.',
    commencer: 'هيا بنا',
    saitDeja: 'أعرف اللعب مسبقًا',
    chemin: 'الخطوة ⁦{n} / {total}⁩',
    etoiles: 'نجوم لتلتقطها: {cases}',
    montre: 'أرِني',
    bravo: 'أحسنت!',
    pat: 'سيُحبس ملكه دون أن يكون مهاجَمًا: تعادل. جرّب شيئًا آخر.',
    tourPerdue: 'انتبه، سيأخذ ملكه رخك. جرّب شيئًا آخر.',
    pasMat: 'ليس بعد: يستطيع الهرب. جرّب شيئًا آخر.',
    finTitre: 'كش مات!',
    finPhrase: 'أول فوز.',
    vraiePartie: 'العب مباراة كاملة',
    lecons: 'اطلع على الدروس',
    recommencer: 'البدء من جديد',
    tour: {
      titre: 'رخ',
      phrase: 'يسير في خط مستقيم. التقط النجوم!',
    },
    fou: {
      titre: 'فيل',
      phrase: 'ينطلق على الأقطار.',
    },
    dame: {
      titre: 'وزير',
      phrase: 'مستقيمًا أو قطريًا: أقوى القطع.',
    },
    cavalier: {
      titre: 'حصان',
      phrase: 'يقفز: مربعان ثم واحد إلى الجانب.',
    },
    roi: {
      titre: 'ملك',
      phrase: 'مربع واحد في كل مرة. يجب أن تحميه.',
    },
    pion: {
      titre: 'بيدق',
      phrase: 'يتقدم مستقيمًا ويأخذ قطريًا. وفي النهاية يصبح وزيرًا!',
    },
    mat: {
      titre: 'كش مات',
      phrase: 'رخ يسد الطريق على الملك. هاجم بالآخر!',
    },
    victoire: {
      titre: 'دورك',
      phrase: 'لم يبق له إلا الملك. ادفعه إلى الحافة، رخًا بعد رخ.',
    },
  },

  opponent: {
    levelBadge: '≈ {elo} · رقم {niveau}',
  },

  credits: {
    title: 'شكر وتراخيص',
    engines: 'المحركات والقواعد',
    datasets: 'البيانات',
    assets: 'الرسوم والأصوات',
    libraries: 'المكتبات',
    intro:
      'لم يكن Le Coup Parfait ليوجد لولا عمل الآخرين الحر. كل ما يلي مستعمل وفق رخصته، وهذه الصفحة جزء من ذلك: عدة رخص تشترط صراحة ذكر أصحابها.',
    licenceTitle: 'رخصة Le Coup Parfait',
    licenceBefore: 'يُنشر Le Coup Parfait برخصة',
    licenceStrong: 'GNU Affero General Public License v3 أو أحدث',
    licenceAfter:
      '. ليس الاختيار عشوائيًا: Stockfish برخصة GPL، وكل عمل يدمجه يجب أن يتخذ رخصة متوافقة. وتضيف AGPL بندًا حاسمًا للخدمات على الإنترنت: من يستضيف نسخة معدّلة عليه نشر شيفرتها المصدرية.',
    licenceConcretely:
      'عمليًا: يمكنك استعماله وتعديله واستضافته لأصدقائك وإعادة توزيعه. والواجب الوحيد أن تترك لمن بعدك الحق نفسه.',
    nonCommercialBefore: 'أطقم القطع ذات الرخصة',
    nonCommercialAfter:
      '(استعمال غير تجاري) استُبعدت عمدًا مهما كانت جميلة: فبندها يجعل إعادة التوزيع الحرة مستحيلة.',
    moreAboutProject: 'المزيد عن المشروع',
    by: 'من عمل {auteur}',
    librariesCount: 'المكتبات المدمجة في التطبيق: {n}.',
  },

  play: {
    title: 'العب',
    vsComputer: 'ضد الحاسوب',
    vsComputerBlurb: 'خمسة وعشرون مستوى، من أول نقلة إلى الأستاذ الكبير.',
    vsFriend: 'ضد شخص',
    vsFriendBlurb: 'من خمس عشرة ثانية إلى أربعة عشر يومًا لكل نقلة. رابط، أو صديق.',
    localGame: 'على الشاشة نفسها',
    localBlurb: 'لاعبان، جهاز واحد.',
    watchGame: 'شاهد مباراة',
    watchBlurb: 'تابع مباشرةً مباريات بدأها آخرون، نقلة بنقلة.',
    correspondence: 'بالمراسلة',
    correspondenceShort: 'نقلة متى استطعت، على مدى أيام',
    correspondenceBlurb: 'نقلة حين تستطيع، على مدى أيام. لا أحد ينتظر أمام الشاشة.',
    arena: 'الحلبة',
    arenaBlurb: 'بطولة تدخلها وتخرج منها متى شئت، مع مواجهة جديدة بعد كل مباراة.',
    lobbyIntro: 'ضد الآلة للتدرّب على وتيرتك، أو ضد صديق للمتعة، أو شخصان على الشاشة نفسها.',
    vsComputerDetail: '20 مستوى · 7 شخصيات · من 100 إلى 3200 إيلو',
    vsFriendDetail: 'من 15 ثانية إلى 14 يومًا للنقلة · رابط أو صديق',
    correspondenceDetail: 'نقلة متى استطعت · من يوم إلى 14 يومًا للنقلة',
    localDetail: 'تدور الرقعة بعد كل نقلة إن أردت',
    arenaDetail: 'تدخل متى شئت وتغادر متى شئت',
    watchDetail: 'المباريات الجارية، نقلة بنقلة',
    opponentsHint: 'لكل منهم أسلوب مختلف حقًا: عند اختيار النقلة يميل إلى ما يحبه.',
    allPortraits: 'كل الصور',
    white: 'الأبيض',
    black: 'الأسود',
    timeControl: 'التوقيت',
    start: 'ابدأ المباراة',
  },

  computer: {
    back: 'العودة إلى اختيار الوضع',
    intro: 'المستويات: {n}، الشخصيات: {p}. اختر خصمًا أقوى منك قليلًا.',
    badFen: 'لا يمكن لعب هذه الوضعية.',
    badFenHint: 'ربما ينقص ملك، أو أحد الطرفين في كش. تبدأ المباراة بشكل طبيعي.',
    resume: 'لديك مباراة جارية',
    resumeDetail: 'ضد {moteur}، المستوى {niveau} · {couleur} · أنصاف النقلات: {coups}، {depuis}.',
    forget: 'تجاهلها',
    step1: 'من ستواجه؟',
    opponentGroup: 'الخصم',
    noneBeaten: 'لم تهزم أي مستوى بعد. ابدأ بالأول، فهو يتعلّم معك.',
    bestBeaten: 'أعلى مستوى هزمته:',
    winsOf: 'الانتصارات: {victoires} من {parties}.',
    oneWinOf: 'الانتصارات: {victoires} من {parties}.',
    nextToBeat: 'واجه المستوى {niveau}، هدفك التالي',
    playStyle: 'أسلوب اللعب',
    styleHuman: 'بشري (Maia)',
    styleHumanHint: 'شبكة تدرّبت على ملايين المباريات الحقيقية',
    styleEngine: 'محرك (Stockfish)',
    styleEngineHint: 'الأقوى في العالم، مقيّد بالمستوى الذي تختاره',
    styleHumanNote: 'يخطئ Maia كما يخطئ الناس فعلًا في هذا المستوى.',
    styleEngineNote: 'يلعب Stockfish بدقة، ثم يلعب فجأة نقلة ضعيفة.',
    styleOutOfRange:
      'تعلّم Maia من مباريات بشرية بين {min} و{max} Elo ولا يلعب خارج هذا النطاق: في المستوى {niveau} يلعب Stockfish. لمواجهة Maia، اختر مستوى بين {premier} و{dernier}.',
    step2: 'لونك والتوقيت',
    yourColour: 'لونك',
    colour: 'اللون',
    whiteStarts: 'الأبيض يبدأ. لتتعلّم، بدّل بين اللونين.',
    randomColour: 'لون عشوائي',
    step3: 'أثناء المباراة',
    ratedNeedsAccount: 'يتطلب حسابًا، ففيه يُحفظ التصنيف.',
    ratedHint: 'تُحدّث النتيجة تصنيفك في هذا التوقيت. في المقابل: لا تراجع ولا تلميحات ولا تعليق.',
    commentaryEach: 'التعليق على كل نقلة',
    commentaryRated: 'غير متاح في مباراة مصنّفة: التعليق يُظهر أفضل نقلة.',
    commentaryHint: 'قيمة نقلتك وأفضل الخيارات وأسبابها، مقروءة بصوت عالٍ. موصى به للمبتدئين.',
    commentaryOpponent: 'التعليق على الخصم أيضًا',
    commentaryOpponentHint: 'ضعف التعليقات. لتشريح المباراة أكثر من لعبها.',
    summaryRated: 'مباراة مصنّفة',
    summaryCoach: 'المدرب مفعّل',
    summaryPlain: 'بلا تعليق',
    engineLoading: 'جارٍ تحميل المحرك…',
    thinking: 'يفكّر…',
    engineLevel: 'المستوى {niveau}',
    backToGame: 'العودة إلى المباراة',
    continuePlays: 'متابعة — الدور على {adversaire}',
    reviewingGame: 'أنت تراجع المباراة. لا يُمحى شيء.',
    reviewingMove: 'أنت تراجع المباراة — النقلة {coup}. لا يُمحى شيء.',
    shouldHavePlayed:
      'كان الأفضل لعب {conseille} بدلًا من {joue}. السهم الأزرق يُظهر تلك النقلة في الوضعية السابقة، لا نقلة تُلعب الآن.',
    enginePreferred:
      'نقلتك جيدة. فضّل المحرك {conseille} قليلًا. السهم الأزرق يُظهرها في الوضعية السابقة، لا كنقلة تُلعب الآن.',
    gameOptions: 'خيارات المباراة',
    yourMove: 'نقلتك',
    advisedMove: 'النقلة المقترحة (رقم {rang})',
    evaluation: 'التقييم: {score}.',
    expectedLine: 'التتمة المتوقعة: ⁦{coups}⁩.',
    engineTop: 'يضعها المحرك أولًا عند هذا العمق.',
    hintFailed: 'يتعذّر حساب تلميح الآن.',
    hintTitle: 'اطلب من المحرك أفضل نقلة',
    undoTitle: 'يتراجع عن نقلتك الأخيرة وردّ الحاسوب',
    undoAria: 'التراجع عن نقلتك الأخيرة',
    backToChapter: 'العودة إلى الفصل {n}',
    backToTournament: 'العودة إلى البطولة',
    otherSession: 'حصة أخرى',
    usedHint: 'طلبت تلميحًا. لا تقييم ولا مسيرة ولا مهمة يومية، ولا تخسر شيئًا أيضًا.',
    usedTakeback: 'تراجعت عن نقلة. لا تقييم ولا مسيرة ولا مهمة يومية، ولا تخسر شيئًا أيضًا.',
    ratedAnnounceFailed: 'هذه المباراة لن تُقيَّم',
    ratedAnnounceFailedHint:
      'لم يستطع الخادم تسجيل الإعلان. ارجع وابدأ المباراة من جديد لكي تُحتسب.',
    unratedNoOpponent: 'لا تقييم معلنًا للخصم.',
    unratedUnverifiable:
      'الفوز بالوقت أو باستسلام الحاسوب لا يظهر على الرقعة: لا شيء يتيح التحقق منه.',
    unratedSetupPosition: 'لم تبدأ المباراة من الوضع الابتدائي.',
    unratedNotAnnounced: 'لم تُعلن قبل البدء. ابدأها من جديد من شاشة الإعداد.',
    unratedMismatch: 'لا تطابق ما أُعلن: تغيّر المستوى أو الوقت أو اللون.',
    unratedTooFast: 'مرّت أسرع من أن تكون قد لُعبت فعلًا.',
    unratedTooShort: 'أقل من عشر أنصاف نقلات.',
    unratedTooSoon: 'مباراة مقيّمة واحدة فقط في الدقيقة.',
    unratedOpponentMoves: 'النقلات المستلمة ليست التي لعبها الخادم. تبقى المباراة في سجلك.',
    ratedServerLost: 'توقف الخادم عن الاستجابة. تستمر المباراة لكنها لن تُقيَّم.',
    unratedUnavailable: 'كانت خدمة التقييم غير متاحة. المباراة محفوظة.',
    unratedUnknown: 'لم يحتسبها الخادم.',
    tcMinutes: '{m} د',
    tcUnlimited: 'بلا حد',
    tcHelp3: 'ثلاث دقائق لكل لاعب، دون زيادة. لسرعة البديهة.',
    tcHelp5: 'خمس دقائق لكل لاعب، دون زيادة.',
    tcHelp5i3: 'خمس دقائق في البداية، وثلاث ثوانٍ إضافية مع كل نقلة.',
    tcHelp10: 'عشر دقائق لكل لاعب: الإيقاع المناسب للتعلّم.',
    tcHelp10i5: 'عشر دقائق في البداية، وخمس ثوانٍ إضافية مع كل نقلة.',
    tcHelp15i10: 'خمس عشرة دقيقة، وعشر ثوانٍ لكل نقلة: وقت للحساب.',
    tcHelp30: 'ثلاثون دقيقة لكل لاعب، لمباراة طويلة حقًا.',
    tcHelpNone: 'بلا ساعة. خذ ما تحتاجه من وقت.',
    opponentStrength: '≈ {elo} إيلو · المستوى {n} من {total}',
    ladderLabel: 'اختر مستوى الخصم، من 1 إلى {n}',
    ladderCard: 'المستوى {n}، {nom}، نحو {elo} إيلو',
    ladderLevel: 'المستوى {n}',
    ladderBeaten: 'هُزم مسبقًا',
    ladderTier: 'مرحلة «{palier}». لا تعرف مستواك؟',
    ladderTest: 'سيخبرك اختبار المستوى',
    sessionToggle: 'حصة بموضوع',
    sessionHint: 'موضوع يُعلن في البداية وملخص في النهاية لأماكن ظهوره.',
    sessionRated: 'غير متاحة في مباراة مقيّمة: الحصة تدريب.',
    leaveTitle: 'مغادرة المباراة الجارية؟',
    leaveHint: 'ستعود إلى الإعدادات لبدء مباراة أخرى.',
    leaveAction: 'مغادرة المباراة',
    sessionThemes: 'مواضيع مرحلة «{palier}»',
    ratedSession: 'غير متاح في حصة موضوعية: إنها تدريب.',
    summarySession: 'حصة «{theme}»',
  },

  live: {
    errors: {
      tooFast: 'إجراءات كثيرة دفعة واحدة. انتظر قليلًا.',
      missingSlug: 'معرّف المباراة ناقص.',
      linkUsed: 'هذا الرابط لمباراة منتهية. أنشئ مباراة جديدة.',
      serverFull: 'يستضيف الخادم أقصى عدد من المباريات. حاول بعد قليل.',
      tooManyRooms: 'لديك مباريات مفتوحة كثيرة. أنهِ واحدة قبل إنشاء أخرى.',
      notAPlayer: 'لست لاعبًا في هذه المباراة.',
      notPlaying: 'المباراة ليست جارية.',
      notYourTurn: 'ليس دورك.',
      flagged: 'انتهى الوقت.',
      illegal: 'نقلة غير قانونية.',
      unknown: 'رفض الخادم الطلب.',
    },
    connecting: 'جارٍ الاتصال بالمباراة…',
    gameLabel: 'المباراة {slug}',
    serverDown: 'خادم اللعب غير متاح',
    serverDownHint:
      'الخدمة المباشرة لا تستجيب. العب ضد الحاسوب في هذه الأثناء: يعمل كله في متصفحك.',
    reconnecting:
      'انقطع الاتصال، جارٍ إعادة الاتصال. مكانك محفوظ: لا تخسر إلا إذا كان الخصم ينتظر، وليس قبل نصف الوقت.',
    waitingPlayer: 'في الانتظار…',
    disconnected: 'غير متصل',
    reviewOver: 'أنت تشاهد نقلة سابقة. انتهت المباراة، لا داعي للعجلة.',
    reviewLive: 'أنت تشاهد نقلة سابقة. لكن الساعة مستمرة.',
    backToLive: 'العودة إلى المباشر',
    hintFailed: 'يتعذّر حساب تلميح الآن.',
    hintAlreadyTold: 'خصمك على علم بذلك. اطلب تلميحًا آخر.',
    hintWillTell: 'اسأل المحرك عن أفضل نقلة. سيتم إعلام خصمك.',
    hintAria: 'طلب تلميح',
    resignConfirm: 'هل تريد الانسحاب من المباراة؟',
    resignAria: 'الاستسلام',
    drawOffered: 'الخصم يعرض التعادل.',
    drawOfferedHint: 'اقبل أو ارفض أدناه.',
    chat: 'الدردشة',
    chatDialog: 'محادثة المباراة',
    chatClose: 'إغلاق المحادثة',
    chatEmpty: 'ألقِ التحية على خصمك.',
    messageActions: 'الإبلاغ عن {nom} أو حظره',
    report: 'إبلاغ',
    reported: 'تم الإبلاغ',
    block: 'حظر {nom}',
    reportedToast: 'تم الإبلاغ عن الرسالة. شكرًا: سيقرؤها المشرف.',
    reportFailed: 'تعذر إرسال البلاغ. حاول مجددًا.',
    blockedToast: 'لن ترى رسائل {nom} بعد الآن.',
    blockedLine: 'حظرت {nom}: الرسائل مخفية.',
    unblock: 'إلغاء الحظر',
    chatPlaceholder: 'رسالة…',
    chatAria: 'رسالة في المحادثة',
    chatSend: 'إرسال',
    waitingOpponent: 'في انتظار الخصم…',
    waitingOpponentHint: 'شارك عنوان هذه الصفحة. تبدأ المباراة فور وصول الخصم.',
    copyLink: 'نسخ الرابط',
    coachPanel: 'المدرب',
    aboutMove: 'حول {coup} ·',
  },

  appariement: {
    row: 'ابحث عن خصم',
    rowDetail: 'شخص يبحث الآن عن التوقيت نفسه. لا رابط لإرساله.',
    rowImpossible: 'البحث يجري مباشرة: اختر توقيتًا بالدقائق.',
    title: 'ابحث عن خصم',
    intro: 'اختر توقيتًا: ستلعب ضد أول من يبحث عن التوقيت نفسه.',
    timeControl: 'التوقيت المطلوب',
    categoryNote: '{categorie}. مصنّفة إن كنتما مسجّلي الدخول، وإلا فودية.',
    search: 'بحث',
    back: 'رجوع',
    searching: 'جارٍ البحث عن خصم…',
    searchingHint: 'بتوقيت ⁦{cadence}⁩. كلما طال انتظارك، اتسع فارق التصنيف المقبول.',
    elapsed: 'الانتظار: {duree}',
    cancel: 'إلغاء',
    found: 'عُثر على خصم: {pseudo}',
    errors: {
      badTimeControl: 'هذا التوقيت غير متاح للمطابقة السريعة.',
      queueFull: 'عدد الباحثين الآن كبير جدًا. حاول بعد قليل.',
      replaced: 'انتقل بحثك إلى تبويب آخر.',
    },
  },

  lichess: {
    title: 'العب على Lichess',
    intro: 'خصوم حقيقيون من دون مغادرة هذه الرقعة.',
    blurb: 'خصوم حقيقيون في كل وقت، بحسابك المجاني على Lichess.',
    detail: 'من 10 إلى 30 دقيقة · ودية أو مصنفة',
    link: 'ربط حسابي على Lichess',
    linkHint: '‏Lichess مجاني وبلا إعلانات. سيطلب إذنك مرة واحدة.',
    signUp: 'لا حساب بعد؟ أنشئ واحدًا',
    linkedAs: 'مرتبط بحساب {pseudo}',
    unlink: 'إلغاء الربط',
    linkErrors: {
      refusee: 'رفضتَ الوصول. حسابك غير مرتبط.',
      echec: 'لم ينجح الربط. أعد المحاولة.',
      expiree: 'انتهت صلاحية الإذن. اربط حسابك من جديد.',
      appli: 'حدّث التطبيق لربط حسابك.',
    },
    ongoing: 'مبارياتك الجارية',
    stakes: 'نوع المباراة',
    ratedHint: 'تُحسب في تصنيفك على Lichess.',
    noHelp: 'لا مدرب ولا تلميحات: هذه قواعد Lichess.',
    searchErrors: {
      reseau: '‏Lichess لا يستجيب. تحقق من اتصالك.',
      attendre: '‏Lichess يطلب استراحة. أعد المحاولة بعد دقيقة.',
      refus: 'رفض Lichess البحث. ربما لديك مباراة أخرى جارية.',
      personne: 'لا أحد الآن. أعد المحاولة أو غيّر الوقت.',
    },
    newSearch: 'بحث جديد',
    notFound: 'لا يمكن لعب هذه المباراة هنا.',
    firstMove: 'دورك: العب قريبًا',
    reconnecting: 'إعادة الاتصال بـ Lichess…',
    moveFailed: 'لم تصل نقلتك. العبها ثانية.',
    actionFailed: 'لم يقبل Lichess. أعد المحاولة.',
    claimWin: 'المطالبة بالفوز',
    abort: 'إلغاء المباراة',
    aborted: 'أُلغيت المباراة بلا عواقب.',
  },

  friendGame: {
    title: 'العب ضد شخص',
    spectating: 'أنت تشاهد هذه المباراة. يمكنك الكتابة في الدردشة لا اللعب.',
    spectatingWithOthers:
      'أنت تشاهد هذه المباراة، المشاهدون: {n}. يمكنك الكتابة في الدردشة لا اللعب.',
    introLive: 'اختر الوقت ثم أرسل رابطًا أو تحدَّ أحد جهات الاتصال.',
    introDays: 'نقلة كل {jours} أيام. يلزم حساب لكليكما: على المباراة أن تنتظركما.',
    introOneDay: 'نقلة واحدة يوميًا. يلزم حساب لكليكما: على المباراة أن تنتظركما.',
    timeControl: 'التوقيت',
    timeControlHint: '«⁦3 | 2⁩» تعني 3 دقائق في البداية وثانيتين إضافيتين مع كل نقلة لك.',
    orOverDays: 'أو على عدة أيام',
    daysShort: 'مراسلة',
    dayUnit: '{n} ي',
    sendLink: 'إرسال رابط مباراة',
    sendLinkDetail: 'مباراة مع أي شخص. لا يحتاج الخصم إلى حساب: ينقر ويلعب.',
    sendLinkImpossible: 'للعب على عدة أيام اختر شخصًا من قائمتك.',
    inviteSomeone: 'ادعُ شخصًا',
    inviteSomeoneDetail: 'أرسل رابطك: بعد التسجيل تصبحان صديقين فورًا.',
    signInToChallenge: 'سجّل الدخول لتتحدى صديقًا',
    signInToChallengeDetail: 'من دون حساب تعمل المباراة بالرابط جيدًا، لكن لا قائمة أصدقاء.',
    yourFriends: 'أصدقاؤك',
    nobodyYet: 'لا أحد بعد',
    manageBook: 'إدارة القائمة',
    emptyBookBefore: 'قائمتك فارغة. أرسل رابط الدعوة أو',
    emptyBookLink: 'ابحث عن شخص باسمه',
    emptyBookAfter: 'إن كان لديه حساب.',
    online: 'متصل',
    offline: 'غير متصل',
    challenge: 'تحدٍّ',
    yourColour: 'لونك',
    colourRandom: 'عشوائي',
    colourWhite: 'الأبيض',
    colourBlack: 'الأسود',
    colourNote: 'يأخذ خصمك اللون الآخر. بعد فتح المباراة لا يتغير.',
    guestName: 'اسمك (اختياري)',
    guestNameHint: 'فقط ليعرف خصمك مع من يلعب.',
    ratedLabel: 'مباراة مصنّفة',
    ratedHint: 'سيُحدّث تصنيف اللاعبين معًا. يلزم حساب لكليهما.',
    noAccountBefore: 'أنت تلعب بلا حساب: ستُلعب المباراة لكنها لن تُصنَّف ولن تُسترجع لاحقًا.',
    noAccountLink: 'سجّل الدخول أو أنشئ حسابًا',
    noAccountAfter: '— اسم وكلمة مرور فقط.',
    categoryNote:
      'تعتمد الفئة على مدة مباراة من أربعين نقلة: أقل من ثلاث دقائق رصاصة، وأقل من ثمانٍ خاطف، وأقل من خمس وعشرين سريع، وما فوقها كلاسيكي. لكل فئة تصنيفها.',
    ready: 'المباراة جاهزة',
    readyHint: 'أرسل هذا الرابط إلى خصمك. تبدأ المباراة فور فتحه.',
    enterGame: 'دخول المباراة',
    rated: 'مصنّفة',
    casual: 'ودية',
    shareTitle: 'مباراة شطرنج على Le Coup Parfait',
    shareText: 'تعال نلعب مباراة!',
    inviteTitle: 'انضم إليّ على Le Coup Parfait',
    inviteText: 'تعال نلعب الشطرنج.',
    linkCopied: 'تم نسخ الرابط',
    linkCopiedHint: 'أرسله إلى خصمك.',
    inviteCopied: 'نُسخ رابط الدعوة',
    copyFailed: 'تعذّر النسخ',
    copyFailedHint: 'حدد الرابط وانسخه يدويًا.',
    challengeFailed: 'فشل التحدي.',
    challengeSent: 'أُرسل التحدي إلى {pseudo}.',
    challengeSentHint: 'في انتظار الرد.',
    createFailed: 'تعذّر إنشاء المباراة.',
    started: 'بدأت المباراة.',
    startedHint: 'وُزعت الألوان بالقرعة.',
    serverUnreachable: 'تعذّر الوصول إلى الخادم.',
  },

  board3d: {
    noWebgl: 'لا يوفر هذا المتصفح تسريع الرسوم. العرض الثنائي يلعب المباراة نفسها تمامًا.',
    switchTo2d: 'الانتقال إلى 2D',
    contextLost: 'استعاد جهازك ذاكرة الرسوم. المباراة مستمرة ولم يضع شيء.',
    backTo2d: 'العودة إلى 2D',
  },

  vision: {
    mistakes: 'الأخطاء: {n}',
    mistakesOne: 'الأخطاء: {n}',
    intro:
      'يُعلن اسم مربع فتنقر عليه. ثلاثون ثانية. ما دمت تحتاج إلى التفكير لتجد «f6»، فذلك الوقت يُقتطع من الحساب.',
    foundAndAccuracy: 'مربعات صحيحة · الدقة {taux}%',
    over: 'انتهت الجولة.',
    ready: 'جاهز؟ سيظهر المربع الأول هنا.',
    time: 'الوقت',
    found: 'الصحيحة',
    record: 'الرقم القياسي',
    fromBlack: 'انظر من جهة الأسود',
    fromBlackHint: 'تمرين مختلف، وهو الأكثر نقصًا: تحفظ جهتك عن ظهر قلب، ولا تحفظ الأخرى أبدًا.',
    noPenalty:
      'الخطأ لا يكلّف وقتًا: الهدف بناء رد فعل، لا ضغط. استهدف ثلاثين مربعًا في ثلاثين ثانية.',
  },

  next: {
    dailyWorth: 'نفسه لكل من في مستواك، وقيمته {xp} من نقاط اليوم الـ{total}. ',
    careerChapter: 'المسيرة · الفصل {n}',
    someoneWaits: 'هناك من ينتظرك',
    yourTurnAgainst: 'دورك ضد {adversaire}',
    opponentOnline: 'الخصم متصل، أمام الرقعة.',
    opponentOffline: 'انقطع اتصال الخصم، لكن المباراة ما زالت قائمة.',
    playMyMove: 'العب نقلتي',
    gamesWaiting: 'مباريات تنتظر نقلتك: {n}',
    oneGameWaiting: 'مباراة تنتظر نقلتك',
    correspondenceDetail: 'في المراسلة تلعب متى شئت، لكنك تلعب.',
    goThere: 'اذهب إليها',
    gameInProgress: 'مباراة جارية',
    gameContinues: 'مباراتك ضد {adversaire} مستمرة',
    gameWaitsOpponent: 'مباراتك تنتظر خصمًا',
    thinking: 'الخصم يفكّر. مكانك محفوظ.',
    nobodyOpened: 'لم يفتح أحد رابطك بعد.',
    backToBoard: 'العودة إلى الرقعة',
    gameLeftOpen: 'مباراة معلّقة',
    computerLeftOpen: 'مباراتك ضد الحاسوب ما زالت مفتوحة',
    halfMovesPlayed: 'أنصاف النقلات الملعوبة: {n}. المباراة تنتظرك كما كانت.',
    oneHalfMovePlayed: 'أنصاف النقلات الملعوبة: {n}. المباراة تنتظرك كما كانت.',
    resume: 'استئناف',
    dailyChallenge: 'تحدي اليوم',
    onePositionOnly: 'وضعية واحدة فقط، حتى منتصف الليل',
    otherQuestsWait: 'مهام أخرى تنتظر في الأسفل: {n}.',
    oneOtherQuestWaits: 'مهام أخرى تنتظر في الأسفل: {n}.',
    lastQuest: 'هذه آخر مهمة لك اليوم.',
    findTheMove: 'ابحث عن النقلة',
    aDailyQuest: 'مهمة يومية',
    pointsOfDay: '⁦{xp} / {total}⁩ من نقاط اليوم.',
    questsLeft: ' المهام المتبقية قبل منتصف الليل: {n}.',
    lastQuestBefore: ' آخر مهمة قبل منتصف الليل.',
    careerResumes: 'يتواصل مسارك من حيث توقفت.',
    nothingUrgent: 'لا شيء مستعجل',
    allUpToDate: 'كل شيء مكتمل',
    allUpToDateDetail: 'حُلّ التحدي ولا مباراة تنتظر. بقيت متعة اللعب.',
    playAGame: 'العب مباراة',
  },

  local: {
    flipBoard: 'تدوير الرقعة',
    undoLast: 'التراجع عن آخر نقلة',
    gameOver: 'انتهت المباراة',
    boardTurning: 'لُعبت النقلة: الرقعة تدور…',
    turnTo: 'الدور: {couleur}',
    toMove: 'عليه الدور',
    autoFlip: 'دوران تلقائي',
    autoFlipHint:
      'تدور الرقعة بعد كل نقلة ليراها كل لاعب من جهته. تنتظر ثانية ليظهر ما لُعب. مفيد مع هاتف موضوع بينكما.',
  },

  today: {
    title: 'اليوم',
    pointsAria: 'نقاط اليوم',
  },

  myGames: {
    yourUsernameOn: 'اسمك على {service}',
    usernameOn: 'اسم المستخدم على {service}',
    vsComputer: 'ضد الحاسوب',
    local: 'اثنان على الشاشة نفسها',
    vsSomeone: 'ضد شخص',
    won: 'فوز',
    lost: 'خسارة',
    title: 'مبارياتك',
    hint: 'المباريات التي لعبتها هنا. نقرة واحدة تحمّلها، ولا يبقى إلا بدء التحليل.',
    collapse: 'طي القائمة',
    versus: 'ضد {nom}',
    someOpponent: 'خصم مجهول',
    level: '· المستوى {n}',
    showOthers: 'إظهار المباريات الأخرى: {n}',
  },

  moveReport: {
    analysingProgress: 'التحليل ⁦{n}/{total}⁩',
    centipawnsLost: 'الخسارة: {n} سنتي بيدق',
    title: 'جودة النقلات',
    acplTitle: 'متوسط الخسارة لكل نقلة بالسنتي بيدق: البيدق يساوي مئة.',
    hideDetail: 'إخفاء التفاصيل',
    showDetail: 'عرض التفاصيل نقلة بنقلة',
  },

  guided2: {
    foundIt: 'وجدتها: كانت هذه هي النقلة.',
    startPosition: 'الوضعية الابتدائية. اضغط «التالي» للبدء.',
    otherSide: 'شاهد الرقعة من الجهة الأخرى',
    seeAnswer: 'شاهد الجواب',
    endOfGame: 'نهاية المباراة',
    skip: 'تخطٍّ',
    next: 'التالي',
  },

  next2: {
    title: 'وماذا الآن؟',
    andMistakes: ' والأخطاء الجسيمة: {n}.',
    andOneMistake: ' والأخطاء الجسيمة: {n}.',
    noSeriousMistake: ' دون خطأ جسيم، لكن دون دقة أيضًا.',
    phaseLine: '{phase}: الدقة {taux}%، النقلات: {coups}،{suite}',
    costliestPhase: 'هذه هي المرحلة التي كلّفتك أكثر.',
    whereItRecurs: 'وضعيات يتكرر فيها هذا النمط',
    whatProgresses: 'ما يجعلك تتقدم في مستواك',
  },

  guided: {
    lostGround: 'هنا تراجعت وضعيتك. دورك لتجد أفضل منها.',
    tryFirst: 'العب مباشرة على الرقعة النقلة التي كان ينبغي لعبها.',
    trySecond: 'ليست هذه. انظر إلى ما يهدده الخصم وما هو بلا حماية.',
    tryMore: 'ليس بعد، عدد المحاولات: {n}. الجواب بانتظارك إن فضّلت رؤيته.',
  },

  career2: {
    pointsSuffix: 'نقاط المسيرة',
    pointsAria: 'نقاط المسيرة: {n}',
    pointsBefore: '{n} نقطة حتى {rang}',
    rankProgress: 'التقدم داخل الرتبة',
    lastRank: 'الرتبة الأخيرة: لا شيء فوقها.',
    oldScale: 'نقاط سُجّلت بمقياس سابق لا يستطيع التفصيل أعلاه إعادة تكوينه.',
    dayPointsNote:
      '«نقاط اليوم» في بطاقة اليوم عدّاد آخر: يحسب مهام يومك من {total}، ويعود إلى الصفر عند منتصف الليل.',
    seeCareerMap: 'شاهد خريطة المسيرة',
    scale:
      'الدرس يساوي {lecon}، ولغز المسيرة {puzzle}، والفوز في مبارزة {victoire}. الفصل المكتمل يمنح {chapitre}، مع {etoile} لكل نجمة، والنجوم تُكسب بالنجاح {sansAide}.',
    noHelp: 'دون مساعدة',
    xpLines: {
      lecon: 'دروس منجزة',
      leconOne: 'درس منجز',
      puzzle: 'ألغاز محلولة',
      puzzleOne: 'لغز محلول',
      victoire: 'انتصارات في المبارزات',
      victoireOne: 'انتصار في مبارزة',
      chapitre: 'فصول مكتملة',
      chapitreOne: 'فصل مكتمل',
      etoile: 'نجوم مكتسبة',
      etoileOne: 'نجمة مكتسبة',
    },
    steps: {
      lecon: 'الدرس',
      leconDetail: 'من دقيقتين إلى خمس، على الرقعة',
      puzzles: 'التدريب',
      puzzlesDetail: 'ألغاز حول الموضوع: {n}',
      puzzlesDetailOne: 'ألغاز حول الموضوع: {n}',
      duel: 'المبارزة',
      duelDetail: 'الانتصارات المطلوبة: {n}',
      duelDetailOne: 'الانتصارات المطلوبة: {n}',
      bilan: 'الخلاصة',
    },
    nextLesson: 'ابدأ الدرس',
    nextPuzzles: 'إلى الألغاز',
    morePuzzles: 'الألغاز المتبقية: {n}',
    morePuzzlesOne: 'الألغاز المتبقية: {n}',
    nextDuel: 'واجه الخصم',
    moreDuel: 'فوز واحد بعد',
    pointsTowards: '⁦{acquis} / {requis}⁩ نقطة حتى {rang}',
    maxRank: 'بلغت أعلى رتبة',
    pointsWord: 'نقاط',
    newRank: 'رتبة جديدة: {rang}',
    starsOutOf3: 'النجوم: ⁦{n}/3⁩',
    starsOutOf3One: 'النجوم: ⁦{n}/3⁩',
  },

  moves: {
    start: 'البداية',
    previous: 'النقلة السابقة',
    stopPlayback: 'إيقاف التشغيل',
    playThrough: 'تشغيل المباراة',
    playThroughLong: 'تشغيل المباراة نقلة نقلة',
    list: 'قائمة النقلات',
    empty: 'ستظهر النقلات هنا.',
    reviewGroup: 'مراجعة النقلات',
    firstMove: 'أول نقلة (Home)',
    previousArrow: 'النقلة السابقة (السهم الأيسر)',
    nextArrow: 'النقلة التالية (السهم الأيمن)',
    lastMove: 'آخر نقلة (End)',
  },

  gate: {
    stillFree:
      'اللعب والتعلّم وحل الألغاز وتحليل مبارياتك كلها حرة، دون إنشاء أي شيء. الحساب مجاني: اسم وكلمة مرور، والبريد اختياري.',
    lookAnyway: 'ألقِ نظرة رغم ذلك',
  },

  appli: {
    title: 'تطبيق Android',
    intro: '‏Le Coup Parfait على هاتفك: أيقونة على الشاشة الرئيسية، وشاشة كاملة، ولا متصفح تفتحه.',
    download: 'تنزيل التطبيق',
    fileLine: 'الإصدار {version} · ملف APK لنظام Android',
    installTitle: 'التثبيت',
    step1:
      'على هاتفك Android، المس «تنزيل التطبيق». إن نبّه المتصفح إلى أن هذا النوع من الملفات قد يكون ضارًا فأكّد التنزيل.',
    step2: 'افتح الملف le-coup-parfait.apk من إشعار التنزيل أو من تطبيق الملفات، في التنزيلات.',
    step3:
      'في المرة الأولى يحظر Android التطبيقات القادمة من خارج متجر Play: المس «الإعدادات»، واسمح بهذا المصدر، ثم عد.',
    step4: 'المس «تثبيت». يظهر الحصان على شاشتك الرئيسية.',
    fromComputer: 'على حاسوب؟ افتح هذه الصفحة من هاتفك.',
    iphone:
      'على iPhone أو iPad لا يوجد ملف للتثبيت: أضف الموقع من Safari بزر المشاركة ثم «إضافة إلى الشاشة الرئيسية».',
    updatesTitle: 'التحديثات',
    updatesContent: 'يتحدث المحتوى وحده: يعرض التطبيق الموقع مباشرة، وكل جديد يصل في الحال.',
    updatesShell:
      'التطبيق نفسه يتغير أقل. عند صدور إصدار جديد يعرضه عليك ويُثبَّت فوق القديم: حسابك ومبارياتك وتفضيلاتك باقية.',
    notificationsTitle: 'الإشعارات',
    notificationsInApp:
      'ينبهك التطبيق كأي تطبيق آخر: دعوة إلى اللعب، طلب صداقة، نقلة بالمراسلة، تحدي اليوم. فعّلها في التفضيلات، تبويب الإشعارات.',
    yourApp: 'تطبيقك',
    installedVersion: 'الإصدار {version}',
    upToDate: 'محدَّث',
    newVersion: 'الإصدار {version} جاهز.',
    update: 'تحديث',
    auto: 'تحديث تلقائي',
    updatesByPlay: 'تصل التحديثات عبر متجر Play كسائر تطبيقاتك.',
    autoHint:
      'عند صدور إصدار جديد ينزّله التطبيق وحده ويفتح المثبّت. يطلب منك Android التأكيد دائمًا.',
    stepAuthorize:
      'اسمح لتطبيق «Le Coup Parfait» بتثبيت التطبيقات ثم عد إلى هنا: سيستأنف التحديث وحده.',
    stepDownload: 'جارٍ تنزيل التحديث…',
    stepDownloadPercent: 'جارٍ تنزيل التحديث… {pourcentage}%',
    stepInstaller: 'أكّد التحديث في نافذة Android.',
    stepError: 'تعذّر تنزيل التحديث. تحقق من اتصالك ثم أعد المحاولة.',
    signInTitle: 'تلقَّ الإشعارات على هذا الهاتف',
    signInBlurb: 'سجّل الدخول في التطبيق: ستصلك الدعوات ونقلات المراسلة وتذكير تحدي اليوم.',
    bannerTitle: 'إصدار جديد من التطبيق',
    bannerBlurb: 'يُثبَّت الإصدار {version} فوق هذا: حسابك ومبارياتك باقية.',
  },

  suppressionCompte: {
    title: 'حذف حسابك',
    intro: 'هذا نهائي: لا رجعة فيه.',
    erased:
      'ما يُمحى: بريدك، وكلمة مرورك، وتقدمك، وتحليلاتك ودراساتك، وأصدقاؤك، وتحدياتك، وإشعاراتك، وتصنيفك وسجله.',
    kept: 'ما يبقى: مبارياتك باسم مجهول (joueur-…)، لأنها لخصومك أيضًا. لا شيء فيها يدل على حسابك.',
    password: 'كلمة مرورك',
    confirmName: 'اكتب اسم المستخدم {pseudo} للتأكيد',
    button: 'حذف حسابي نهائيًا',
    done: 'حُذف حسابك. إلى اللقاء!',
    signedOut: 'سجّل الدخول أولًا: يؤكَّد الحذف بكلمة مرورك.',
    admin: 'لا يُحذف حساب المشرف من هنا: اسمه يمنح صلاحيات، وتحريره يهبها لمن يأخذه بعده.',
    forgot: 'نسيت كلمة المرور؟ استعدها أولًا ثم عد إلى هنا.',
    link: 'حذف حسابي',
  },

  confidentialite: {
    title: 'سياسة الخصوصية',
    intro:
      'ما الذي يعرفه Le Coup Parfait عنك، ولماذا، وكم من الوقت، وكيف تمحو كل شيء. لا إعلانات، ولا قياس للزيارات، ولا بيع للبيانات: لا شيء من ذلك هنا.',
    updated: 'آخر تحديث: {date}',
    whoTitle: 'من المسؤول',
    who: 'هذا الموقع نسخة عاملة من Le Coup Parfait، وهو برنامج حر. يديره مشرفه، وهو وحده من يصل إلى الخادم وقاعدة بياناته.',
    contact: 'لأي سؤال عن بياناتك: {contact}.',
    contactUnknown: 'لأي سؤال عن بياناتك، اكتب إلى مشرف هذا الموقع.',
    withoutAccountTitle: 'بدون حساب',
    withoutAccount:
      'يمكنك اللعب والتعلم والتحليل بدون حساب. تبقى إعداداتك وتقدمك عندها في متصفحك: لا يراها الخادم. يُحفظ ملف ارتباط واحد للغتك، كي تأتي رسائل الخادم باللغة الصحيحة (سنة واحدة).',
    accountTitle: 'مع حساب',
    accountPublic:
      'اسم المستخدم والصورة الرمزية والتصنيفات والإحصاءات والمباريات الأخيرة. هي علنية: هكذا تعمل لوحة الترتيب.',
    accountPassword: 'بصمة (hash) لكلمة المرور، وليست كلمة المرور نفسها أبدًا.',
    accountGoogle:
      'إن دخلت بحساب Google: معرّف حسابك في Google، وعنوان بريدك إن كان موثقًا. ويعرف Google من جهته أنك تدخل إلى Le Coup Parfait.',
    accountEmail: 'عنوان بريدك إن قدمته: لا يُستخدم إلا لاستعادة كلمة المرور.',
    accountProgress:
      'مبارياتك وتقدمك (الدروس والألغاز والمسيرة وتحدي اليوم)، وتحليلاتك ودراساتك المحفوظة، والحسابات التي يتابعها مدربك، وأصدقاؤك وتحدياتك.',
    accountSessions:
      'جلسات دخولك مع اسم المتصفح كي تتعرف على أجهزتك، وملف الارتباط الذي يبقيك متصلًا (30 يومًا).',
    notificationsTitle: 'الإشعارات',
    notifications:
      'إن فعّلتها، يُسجَّل الجهاز مع منطقتك الزمنية كي يصل التذكير اليومي في وقته. في المتصفح يكون المحتوى مشفرًا له وحده: ينقله Google أو Mozilla أو Apple دون القدرة على قراءته. وفي تطبيق Android يمر عبر Firebase Cloud Messaging من Google، الذي يستطيع قراءة العنوان والنص، مثل «هناك من يدعوك إلى اللعب». زر «إيقاف استقبالها» يمحو التسجيل.',
    outsideTitle: 'ما الذي يغادر الخادم',
    outsideTablebase: 'النهايات بسبع قطع أو أقل: تُرسل الوضعية وحدها إلى قواعد نهايات Lichess.',
    outsideImport: 'استيراد مبارياتك: يُرسل اسم المستخدم الذي تكتبه إلى chess.com أو Lichess.',
    outsideLichess:
      'اللعب على Lichess إن ربطت حسابك: يتحدث متصفحك مباشرة مع Lichess، الذي يرى مبارياتك وعنوان IP. يبقى التصريح على جهازك ولا يصل إلى هذا الخادم أبدًا. زر «إلغاء الربط» يلغيه.',
    outsideCoach:
      'مدربك، إن سمحت له بمتابعة حساب: يُحفظ هنا اسمك على Chess.com أو Lichess، ويقرأ خادمنا مبارياتك هناك بانتظام إلى أن توقفه.',
    outsideAi:
      'مساعد الذكاء الاصطناعي إن أعددته: الوضعية أو النقلات والتحليل وسؤالك تذهب إلى المزوّد الذي اخترته (OpenAI وAnthropic وGoogle وMistral وOVHcloud…) دون أسماء اللاعبين. ويمر مفتاحك، إن لزم، عبر هذا الخادم الذي لا يحفظه ولا يكتبه في أي سجل. أما النموذج المحلي مثل Ollama فيستدعيه متصفحك مباشرة.',
    outsideEmail: 'رسائل استعادة كلمة المرور إلى بريدك.',
    outsideVoice:
      'قد يستخدم توليد الصوت في متصفحك خدمة على الإنترنت بحسب نظامك. أما صوت الخادم نفسه فيبقى على الخادم.',
    outsideNothingElse: 'لا شيء آخر: لا خط ولا نص برمجي ولا صورة تُحمَّل من موقع آخر.',
    chatTitle: 'المحادثة في المباريات',
    chat: 'رسائل المباراة المباشرة تُحفظ طوال المباراة فقط. إن أبلغت عن رسالة، تُحفظ مع اسم كاتبها كي يقرأها المشرف، ثم تُمحى خلال 90 يومًا على الأكثر. ويبقى من تحظرهم من اللاعبين في متصفحك.',
    retentionTitle: 'كم من الوقت',
    retention:
      'تبقى بياناتك ما دام حسابك موجودًا. تنتهي الجلسات بعد 30 يومًا. تُنسخ قاعدة البيانات يوميًا وتُحفظ كل نسخة 14 يومًا: فالبيانات الممحوة تختفي تمامًا بعد أسبوعين.',
    deleteTitle: 'حذف حسابك',
    delete:
      'يمكنك حذف حسابك في أي وقت، من ملفك أو من الصفحة المخصصة، في التطبيق أو المتصفح. يُمحى كل ما هو لك وحدك. أما مبارياتك، وهي لخصومك أيضًا، فتبقى باسم مجهول دون ما يدل عليك.',
    rightsTitle: 'حقوقك',
    rights:
      'يمكنك طلب نسخة من بياناتك أو تصحيحها أو حذفها بالكتابة إلى جهة الاتصال أعلاه. وعند الخلاف يمكنك أيضًا التوجه إلى هيئة حماية البيانات.',
  },

  horsLigne: {
    title: 'لا يوجد اتصال',
    pageNeedsNetwork: 'هذه الصفحة تحتاج إليه. في هذه الأثناء يمكنك استخدام:',
    stillWorks: 'ما يعمل دون اتصال',
    retry: 'أعد المحاولة',
    ratedNeedsNetwork: 'المباريات المصنّفة تحتاج إلى اتصال.',
    engineTakesOver: 'لا اتصال: يواصل الحاسوب بمحرك جهازك.',
    settingTitle: 'دون اتصال',
    settingBlurb: 'الدروس وافتتاحاتك ومباريات ضد الحاسوب، حتى في القطار.',
    ready: 'جاهز',
    downloading: 'جارٍ التنزيل… {n}%',
    failed: 'توقف التنزيل. أعد المحاولة.',
    download: 'تنزيل',
    downloadSize: 'تنزيل ({mo} م.ب)',
  },

  installDesktop: {
    title: 'على حاسوبك',
    intro:
      'أيقونة على سطح المكتب ونافذة خاصة، دون تبويبات ولا شريط عنوان. لا شيء للتنزيل: إنه الموقع نفسه.',
    button: 'ثبّت على هذا الحاسوب',
    done: 'تم التثبيت: Le Coup Parfait بانتظارك على سطح المكتب.',
    chrome: '‏Chrome أو Edge: انقر على أيقونة التثبيت عند طرف شريط العنوان.',
    safari: '‏Safari على Mac: قائمة «ملف»، ثم «إضافة إلى Dock».',
    firefox: 'لا يستطيع Firefox تثبيت موقع: افتح هذه الصفحة في Chrome أو Edge.',
  },

  install: {
    alreadyDone: 'تمّ بالفعل: أنت تقرأ هذا من التطبيق المثبَّت.',
    ios: 'على iPhone وiPad: المشاركة ثم «إضافة إلى الشاشة الرئيسية». يفعّل ذلك الإشعارات أيضًا.',
    blurb:
      'أيقونة على الشاشة الرئيسية، بملء الشاشة، دون شريط عنوان، ولا شيء تنزّله من متجر: إنه الموقع نفسه.',
    manual: 'ابحث عن «تثبيت» أو «إضافة إلى الشاشة الرئيسية» في قائمة المتصفح.',
  },

  leaderboard: {
    unavailable: 'الترتيب غير متاح',
    unavailableHint: 'سيعود بعد لحظة. بقية الموقع تعمل.',
    empty: 'لا أحد في الترتيب بعد',
    intro: 'تصنيف Glicko-2 كما في المنصات الكبرى. يلزم {n} مباريات على الأقل للظهور.',
    gamesAndWinRate: 'المباريات: {n} · الفوز: {taux}%',
    emptyHint: 'للظهور هنا، عدد المباريات المصنفة المطلوب بهذا الوقت: {n}. يلزم حساب للاعبَين.',
    conservativeBefore: 'يعتمد الترتيب على',
    conservativeStrong: 'تصنيف متحفظ',
    conservativeAfter:
      ' — يُطرح منه انحرافان معياريان. من فاز للتو بثلاث مباريات ما زال مستواه غير مؤكد فلا يقفز إلى المركز الأول. اللعب بانتظام يقلل الشك ويرفعك.',
    provisionalNote:
      'علامة الاستفهام تعني تصنيفًا مؤقتًا: ما زال يتغير كثيرًا. يلزم نحو عشر مباريات ليستقر، وأكثر مع خصوم بعيدين عن مستواك.',
  },

  verify: {
    alreadyDoneText: 'عنوان {pseudo} مؤكَّد من قبل. لا حاجة إلى شيء آخر.',
    thanksText: 'شكرًا {pseudo}. يفيد عنوانك في استعادة كلمة المرور إذا فقدتها، ولا شيء غير ذلك.',
    incompleteLink: 'هذا الرابط ناقص.',
    serverUnreachable: 'تعذّر الوصول إلى الخادم.',
    alreadyDone: 'تم ذلك من قبل',
    confirmed: 'تأكّد العنوان',
    accountWorks: 'حسابك يعمل: بقي فقط تأكيد العنوان.',
  },

  stakesList: {
    pageIntro:
      'افتتاحيات ({n}) تُشرح بما تسعى إليه لا بتفريعاتها: الفكرة، وبنية البيادق، وخطة كل طرف، وفخ النقلات العشر الأولى.',
    afterE4: 'بعد ⁦1.e4⁩',
    afterE4Sub: 'احتلال الوسط فورًا، وست طرق للرد.',
    afterD4: 'بعد ⁦1.d4⁩',
    afterD4Sub: 'أبطأ وأكثر انغلاقًا، بخطط تدوم ثلاثين نقلة.',
    noCentrePawn: 'بلا بيدق في الوسط',
    noCentrePawnSub: 'الإنجليزية وريتي: السيطرة على الوسط من بعيد، بالقطع.',
    title: 'رهانات الافتتاحيات',
    intro:
      'لا تفريعات للحفظ. عشر نقلات من النظرية لا تفيد إن لم تعرف ما تريد في الحادية عشرة، والخصم يغادر الكتاب في الرابعة غالبًا. تبقى الخطة: ثلاث جمل لكل افتتاحية، وتصلح للمباراة كلها.',
    searchPlaceholder: 'ابحث عن افتتاحية أو رمز ECO أو فخ…',
    searchAria: 'البحث في صفحات الافتتاحيات',
    noMatch: 'لا صفحة تطابق «{recherche}». المستكشف يعرف كل الافتتاحيات المسماة وعددها 3810.',
    explorerNote:
      'افتتاحيتك ليست هنا؟ المستكشف يعرف 3810 افتتاحية، ويتعرّف عليها ولو تغيّر ترتيب النقلات، ويعطي إحصاءات حسب المستوى.',
  },

  game: {
    timeLeftOf: 'الوقت المتبقي: {nom}',
    writesToYou: 'رسالة من {nom}',
    unreadMessages: 'رسائل غير مقروءة: {n}',
    unreadMessagesOne: 'رسائل غير مقروءة: {n}',
    yourTurn: 'دورك',
    opponentTurn: 'الخصم يفكّر…',
    thinking: 'يفكّر…',
    check: 'كش!',
    checkmate: 'كش مات',
    stalemate: 'جمود — تعادل',
    draw: 'تعادل',
    resign: 'استسلام',
    offerDraw: 'اعرض التعادل',
    drawOffered: 'عُرض التعادل',
    acceptDraw: 'اقبل التعادل',
    declineDraw: 'ارفض',
    takeback: 'تراجع عن النقلة',
    takebackRequested: 'طُلب التراجع',
    rematch: 'إعادة',
    newGame: 'مباراة جديدة',
    flipBoard: 'اقلب الرقعة',
    analyse: 'حلّل المباراة',
    moves: 'النقلات',
    captured: 'القطع المأخوذة',
    hint: 'تلميح',
    showThreats: 'أظهر التهديدات',
    youWon: 'فزت!',
    youLost: 'خسرت',
    itsADraw: 'تعادل',
    byCheckmate: 'بكش مات',
    byResignation: 'بالاستسلام',
    byTimeout: 'بانتهاء الوقت',
    byStalemate: 'بالجمود',
    byRepetition: 'بتكرار الوضعية',
    byFiftyMoves: 'بقاعدة الخمسين نقلة',
    byInsufficientMaterial: 'قطع غير كافية',
    ratingChange: 'التصنيف',
    over: {
      whiteWins: 'فاز الأبيض',
      blackWins: 'فاز الأسود',
      win: 'فوز!',
      loss: 'هزيمة',
      draw: 'تعادل',
      close: 'إغلاق',
      against: 'ضد {adversaire}',
      moveCount: 'النقلات: {n}',
      moveCountOne: 'النقلات: {n}',
      share: 'مشاركة',
      shareWin: 'فزت في الشطرنج على {adversaire} ({coups}). دورك الآن!',
      shareLoss: 'خسرت في الشطرنج أمام {adversaire} ({coups}). هل تستطيع أفضل من ذلك؟',
      shareDraw: 'تعادلت مع {adversaire} ({coups}). هل تستطيع أفضل من ذلك؟',
      shareLocal: 'انتهت مباراة شطرنج ({coups}). هل نلعب واحدة؟',
      shareCopied: 'نُسخت النتيجة',
      shareCopiedHint: 'الصقها حيث تشاء.',
      shareFailed: 'تعذّر النسخ',
      notRated: 'مباراة غير مصنّفة:',
      timeoutNoMate: 'انتهى الوقت، لكن الخصم لم يعد قادرًا على كش مات',
      continueUntimed: 'المتابعة دون ساعة',
      continueUntimedHint: 'تبقى نتيجة الوقت، والباقي لا يُحتسب في إحصاءاتك.',
      continuedUntimed: 'استؤنفت المباراة بعد نهايتها: هذه النتيجة لا تُحتسب في إحصاءاتك.',
      rewindMate: 'العودة إلى ما قبل المات',
      rewindMateHint:
        'تبقى الخسارة محسوبة. أعد لعب النهاية لترى ما كان ممكنًا. «تراجع» يعود إلى أبعد من ذلك.',
      pgnEvent: 'مباراة Le Coup Parfait',
      seanceTheme: 'موضوع الحصة',
      seanceNever: 'لم يظهر الموضوع في هذه المباراة. يحدث ذلك: جرّب الحصة نفسها في مباراة أخرى.',
      seanceFor: 'لصالحك',
      seanceAgainst: 'ضدك',
      seanceMovesBefore: 'ظهر في نقلاتك',
      seanceMovesAfter: '— تجدها في قائمة النقلات أو في التحليل.',
      questTitle: 'مهمة يومية',
      questDone: '— اكتملت',
      questAllDone: 'اكتملت كل مهام اليوم.',
      questRemaining: 'المهام المتبقية اليوم: {n}.',
      questRemainingPlural: 'المهام المتبقية اليوم: {n}.',
      questTodo: 'ليس بعد: يلزم فوز. مباراة أخرى وينتهي الأمر.',
      backToQuests: 'العودة إلى مهام اليوم',
      playAgain: 'العب مباراة أخرى',
      backToMenu: 'العودة إلى القائمة',
    },
    reasons: {
      checkmate: 'بكش مات',
      stalemate: 'بالجمود: الملك ليس في كش، لكن لا نقلة ممكنة',
      resign: 'بالاستسلام',
      timeout: 'بانتهاء الوقت',
      draw: 'باتفاق الطرفين',
      insufficientMaterial: 'مادة غير كافية لكش مات',
      threefold: 'بتكرار الوضعية ثلاث مرات',
      fiftyMoves: 'بقاعدة الخمسين نقلة',
      aborted: 'أُلغيت المباراة',
      abandoned: 'تُركت المباراة',
    },
    view2D: 'عرض ثنائي الأبعاد',
    view3D: 'عرض ثلاثي الأبعاد',
    switchView: 'غيّر العرض',
  },

  analysis: {
    pgnPlaceholder: '⁦1. e4 e5 2. Nf3 Nc6 3. Bb5 a6…⁩\n\nأو PGN كامل، أو وضعية FEN.',
    doneServer: 'انتهى التحليل (محرك الخادم).',
    doneBrowser: 'انتهى التحليل (محرك المتصفح).',
    engineServer: 'Stockfish على الخادم',
    engineBrowser: 'Stockfish في المتصفح',
    hideWhy: 'إخفاء',
    why: 'لماذا؟',
    winLossPoints: '⁦−{n}⁩ نقطة',
    title: 'التحليل',
    pageTitle: 'التحليل مع الشرح',
    tagShort: 'نقلة بنقلة: ما الذي قلب المباراة وما كان الأفضل.',
    moveLine: 'النقلة {n} · {camp} · ⁦{avant} → {apres}⁩',
    winLoss: ' · ⁦−{n}⁩ نقطة فوز',
    tagLong: 'الصق مباراة واكتشف نقلةً نقلةً ما الذي قلبها: أفضل نقلة على الرقعة مع شرح السبب.',
    noMove: 'لم يُتعرّف على أي نقلة.',
    noMoveHint: 'الصق PGN أو FEN أو قائمة نقلات.',
    failed: 'فشل التحليل.',
    tryAgainSoon: 'أعد المحاولة بعد لحظة.',
    notFound: 'التحليل غير موجود.',
    notFoundHint: 'ربما حُذف.',
    reopenFailed: 'تعذّر فتح هذا التحليل.',
    handedOverEmpty: 'المباراة المستلمة بلا نقلات.',
    handedOverEmptyHint: 'الصق PGN يدويًا أو العب مباراة أخرى.',
    clipboardUnavailable: 'الحافظة غير متاحة.',
    clipboardUnavailableHint: 'الصق النص يدويًا.',
    onlineGames: 'مبارياتك على الإنترنت',
    onlineGamesHint: 'Chess.com أو Lichess، باسم المستخدم فقط. لا حاجة إلى حساب هنا، ولا يُحفظ شيء.',
    gameToAnalyse: 'المباراة المراد تحليلها',
    halfMoves: 'أنصاف النقلات: {n}',
    pastePlaceholder: 'الصق PGN أو قائمة نقلات أو FEN',
    whichSide: 'أي جانب أنت؟',
    neitherSide: 'لا أحد منهما',
    sideHint: 'الشرح موجّه إلى هذا اللاعب، حتى عند نقلات خصمه.',
    depthLabel: 'عمق التحليل',
    depthHint: 'أعمق = أدق لكن أبطأ. ‏18 تكفي لأخطاء لاعب نادٍ، و24 للتمييز بين نقلتين جيدتين.',
    handedOverReady: 'مباراتك جاهزة ولونك محدد. اضبط العمق إن شئت ثم ابدأ التحليل.',
    sharedServer:
      'يحلل المحرك كل وضعية على خادم مشترك: نحو ثلاثين ثانية للمباراة. مجاني وبلا حد، لكنها آلة واحدة.',
    phasePositionsServer: 'تقييم الوضعيات (محرك الخادم)',
    phasePositionsBrowser: 'تقييم الوضعيات (محرك المتصفح)',
    phaseWriting: 'كتابة الشروح',
    abort: 'إلغاء التحليل',
    engineNote:
      'يعمل أولًا Stockfish على الخادم. إن لم يكن متاحًا تابع التحليل في متصفحك بعمق أقل قليلًا.',
    pgnEvent: 'تحليل Le Coup Parfait',
    pgnCopied: 'نُسخ PGN',
    pgnCopiedHint: 'الصقه حيث تشاء: الملاحظات بداخله.',
    copyRefused: 'رفض المتصفح النسخ',
    copyRefusedHint: 'استعمل «PGN» للحصول على الملف.',
    imageFailed: 'تعذّر إنشاء الصورة',
    imageFailedHint: 'لم يتمكن المتصفح من رسم الوضعية.',
    imageSaved: 'حُفظت الصورة',
    imageSavedHint: 'الوضعية مع إبراز آخر نقلة.',
    gameResult: 'نتيجة المباراة',
    backToDashboard: 'العودة إلى اللوحة: المنحنى والبدائل واللحظات الحاسمة',
    stepByStepTitle: 'خطوة بخطوة: رقعة وجملة وزر',
    stepByStep: 'خطوة بخطوة',
    voiceOn: 'تشغيل الصوت',
    voiceOff: 'إيقاف الصوت',
    copyPgnTitle: 'نسخ PGN المشروح لتحليله في مكان آخر',
    downloadPgnTitle: 'تنزيل المباراة المشروحة بصيغة PGN',
    saveImageTitle: 'حفظ الوضعية صورةً بصيغة PNG',
    analyseAGame: 'حلّل مباراة',
    otherGame: 'مباراة أخرى',
    recommendedLine: 'التكملة الموصى بها',
    notReplayable: 'لا يمكن إعادة هذه النقلة في هذه الوضعية: شرحها سيكون اختلاقًا.',
    whatYouCouldPlay: 'ما كان بإمكانك لعبه',
    rankTitle: 'النقلة رقم {rang} من {total} حسب المحرك',
    moveNotationTitle: 'النقلة بالتدوين الشطرنجي',
    scoreTitle: 'التقييم بعد هذه النقلة، بالبيادق. موجب: الأبيض أفضل.',
    engineLineTitle: 'التسلسل الذي يتوقعه المحرك: ⁦{coups}⁩',
    playedTitle: 'النقلة التي لعبتها في المباراة',
    played: 'ملعوبة',
    bestTitle: 'الخيار الأول للمحرك في هذه الوضعية: هي التي كان يجب لعبها',
    best: 'الأفضل',
    summary: 'حصيلة المباراة',
    accuracy: 'الدقّة',
    noTurningPoint: 'لم تقلب أي نقلة المباراة: لم تنتقل الأفضلية فجأة قط.',
    keyMoments: 'اللحظات الحاسمة',
    winner: 'الفائز بالمباراة',
    averageLossOf: 'متوسط الخسارة: {acpl} من مئة من البيدق ·',
    performanceOf: 'الأداء في هذه المباراة ≈ {elo} إيلو',
    performanceTitle:
      'قيمة نقلات هذه المباراة لا تصنيفك. خطأ فادح واحد يُضيع مباراة جيدة، والخصم الضعيف يجمّل الرقم.',
    import: 'استورد مباراة',
    importPlaceholder: 'ألصق هنا PGN أو FEN أو قائمة نقلات…',
    analyse: 'ابدأ التحليل',
    analysing: 'جارٍ التحليل…',
    depth: 'العمق',
    bestMove: 'أفضل نقلة',
    yourMove: 'نقلتك',
    evaluation: 'التقييم',
    evalBar: 'شريط التقييم',
    whyBetter: 'لماذا هي أفضل',
    engineLines: 'خطوط المحرّك',
    openingPlayed: 'الافتتاحية المُلعَبة',
    estimatedLevel: 'المستوى التقديري',
    averageLoss: 'متوسّط الخسارة',
    exportPgn: 'تصدير إلى PGN',
    speak: 'اقرأ بصوت عالٍ',
    stopSpeaking: 'أوقف القراءة',
  },

  ia: {
    title: 'مساعد الذكاء الاصطناعي',
    optional: 'اختياري. كل شيء آخر في التطبيق يعمل من دونه.',
    blurbBefore:
      'شرح كل نقلة يكتبه التطبيق نفسه، بلا اتصال وبلا مفتاح. وبربط حسابك الخاص تضيف شيئًا آخر:',
    blurbStrong: 'مراجعة مباراة كاملة وطرح أسئلتك الخاصة',
    blurbAfter: '— «ماذا لو لعبت شيئًا آخر؟»، «لماذا هذا المربع ضعيف؟».',
    enable: 'تفعيل المساعد',
    enableHint: 'بحسابك الخاص، أو بخدمة مجانية لا تحتاج إلى حساب.',
    provider: 'المزوّد',
    onYourMachine: 'على جهازك',
    keyRequired: 'المفتاح مطلوب',
    keyOptional: 'المفتاح اختياري',
    apiKey: 'مفتاح API',
    pasteKey: 'الصق مفتاحك هنا',
    keyOptionalPlaceholder: 'اتركه فارغًا إن لم تطلب الخدمة مفتاحًا',
    keyStorage: 'يُحفظ في هذا المتصفح فقط، لا على خوادمنا ولا مع حسابك.',
    model: 'النموذج',
    refreshList: 'تحديث القائمة',
    pickModel: '— اختر نموذجًا —',
    savedModel: '{modele} (محفوظ)',
    noModelLocal: 'لم يُعثر على أي نموذج. شغّل الخدمة ونزّل نموذجًا ثم حدّث القائمة.',
    noModelRemote: 'أدخل مفتاحك لرؤية القائمة، أو اكتب معرّف النموذج كما يستعمله مزوّدك.',
    retiredModel: 'ينتمي هذا النموذج إلى جيل متوقف. سيفشل عند أول طلب، فاختر نموذجًا أحدث.',
    seeModels: 'عرض نماذج {fournisseur} ↗',
    answerLength: 'طول الإجابة',
    lengthShort: 'قصيرة جدًا',
    lengthMedium: 'معتدلة',
    lengthLong: 'مفصّلة',
    testConnection: 'اختبار الاتصال',
    testOk: 'يستجيب',
    testKo: 'فشل',
    answers: 'المساعد يستجيب.',
    noAnswer: 'المساعد لا يستجيب.',
    remoteKeyBefore: 'مفتاحك محفوظ في هذا المتصفح، ولا يُرسل إلا إلى',
    remoteKeyMiddle: '. ولأن المتصفحات تمنع الاتصال المباشر بهذه الخدمات، فإن الطلب',
    remoteKeyStrong: 'يمر عبر هذا الخادم',
    remoteKeyAfter:
      '، الذي ينقله دون أن يحتفظ بشيء. وعلى نسخة لا تستضيفها بنفسك يعني ذلك الثقة بالمستضيف، أما الخدمة المحلية فليس فيها هذا العيب.',
    localKeyBefore: 'تعمل هذه الخدمة على جهازك: يتصل بها متصفحك مباشرة، و',
    localKeyStrong: 'لا يمر شيء عبر خوادمنا',
    localKeyAfter: '. إذا فشل الطلب فالسبب غالبًا أنه يجب السماح لها بالرد على صفحات الويب (المتغير',
    localKeyEnd: 'في Ollama).',
    keysCleared: 'مُحيت المفاتيح من هذا المتصفح.',
    clearKeys: 'محو كل مفاتيحي من هذا المتصفح',
    otherService: 'خدمة أخرى',
    removeProvider: 'إزالة {nom}',
    customName: 'الاسم',
    customUrl: 'عنوان API',
    customUrlHint: 'العنوان الأساسي المتوافق مع OpenAI، دون «/chat/completions».',
    customAdd: 'إضافة',
    addOpenAiService: 'إضافة خدمة متوافقة مع OpenAI',
    badAddress: 'عنوان غير صالح.',
    badAddressHint: 'مثال: https://api.groq.com/openai/v1',
    defaultCustomName: 'خدمة متوافقة مع OpenAI',
    groupFree: 'مجاني',
    groupAccount: 'بحسابك',
    noKeyNeeded: 'بلا مفتاح',
    freeKey: 'مفتاح مجاني',
    someModelsFree: 'مجاني جزئيًا',
    getKey: 'إنشاء مفتاح لدى {fournisseur} ↗',
    mayLog: 'قد يحتفظ هذا المزوّد بالطلبات المجانية.',
    nonCommercial: 'العرض المجاني للاستعمال غير التجاري فقط.',
    keyIsBilled: 'مجاني بلا مفتاح. إذا أدخلت مفتاحًا يُحتسب الاستعمال بمقابل.',
    emptyAnswer: 'لم يُجب النموذج بشيء. حاول مجددًا أو اختر نموذجًا آخر من إعدادات المساعد.',
    freeLimit: 'بلغت الحد المجاني لهذه الخدمة. اختر مزوّدًا مجانيًا آخر أو حاول لاحقًا.',
    cutShort: 'توقفت الإجابة قبل نهايتها.',
    gameTitle: 'مراجعة المباراة بالذكاء الاصطناعي',
    gameInvite:
      'يراجع الذكاء الاصطناعي مباراتك انطلاقًا من تحليل المحرك: ما الذي حسمها، وما الذي عليك التدرب عليه.',
    gameConnect: 'ربط ذكاء اصطناعي',
    gameStart: 'راجع المباراة',
    gameWarning: 'كتبه ذكاء اصطناعي وقد يخطئ. أرقام المحرك هي المرجع.',
    gameSettings: 'إعدادات مساعد الذكاء الاصطناعي',
    askHabit: 'ما الخطأ الذي يتكرر عندي؟',
    askTraining: 'على ماذا أتدرب هذا الأسبوع؟',
  },

  commentary: {
    winChancesLost: ' · ⁦−{n}⁩ نقطة من فرص الفوز',
    best: 'الأفضل',
    listenWhy: 'استمع لماذا ⁦{coup}⁩',
    listenExplanationOf: 'استمع إلى شرح ⁦{coup}⁩',
    playInstead: '⁦{coup}⁩: الأفضل هذه',
    notReplayable: 'لا يمكن إعادة هذه النقلة في هذه الوضعية.',
    notReplayableHint: 'سيكون شرحها مجرد تخمين.',
    placeholder:
      'وضع التعليق مفعّل. بعد كل نقلة سترى ما كان بإمكانك لعبه: أفضل ثلاثة خيارات وسبب كل منها.',
    staleBefore: 'عن نقلتك',
    staleAfter: '– تغيّرت الوضعية منذ ذلك الحين.',
    check: 'كش',
    mate: 'مات',
    review: 'انظر مجددًا',
    analysing: 'جارٍ تحليل النقلة…',
    muteVoice: 'كتم الصوت',
    unmuteVoice: 'تشغيل الصوت',
    replayFull: 'استمع مجددًا إلى الشرح كاملًا',
    replay: 'استمع مجددًا إلى الشرح',
    hideBestMove: 'إخفاء النقلة المقترحة على الرقعة',
    showBestMove: 'عرض النقلة المقترحة على الرقعة',
    bestMoveAria: 'عرض النقلة المقترحة',
    resume: 'استئناف المباراة',
    pauseToRead: 'توقف للقراءة',
    resumeShort: 'تابِع',
    pauseShort: 'توقف',
    whatYouCouldPlay: 'ما كان بإمكانك لعبه',
    played: 'ملعوبة',
    yourMoveBest: 'نقلتك: الأفضل',
    nothingBetter: 'لم يكن لدى المحرك أفضل منها.',
    disable: 'إيقاف وضع التعليق',
    toggleTitle: 'تعليق مباشر على كل نقلة',
    mode: 'وضع التعليق',
  },

  quality: {
    brilliant: 'رائعة',
    great: 'النقلة الوحيدة',
    best: 'أفضل نقلة',
    excellent: 'ممتازة',
    good: 'نقلة جيّدة',
    book: 'نظرية',
    forced: 'نقلة مُجبَرة',
    inaccuracy: 'عدم دقّة',
    mistake: 'خطأ',
    blunder: 'خطأ فادح',
    miss: 'فرصة ضائعة',
  },

  legend: {
    aria: 'ماذا تعني الأسهم',
    safeWins: 'تكسب مادة',
    safeWinsTitle: 'هذه النقلة تكسب أكثر مما تخاطر به.',
    safeSquare: 'مربع آمن',
    safeSquareTitle: 'القطعة هناك غير مهاجَمة، أو محمية.',
    evenTrade: 'تبادل متكافئ',
    evenTradeTitle: 'تخسر بقدر ما تأخذ.',
    losesPiece: 'تخسر القطعة',
    losesPieceTitle: 'ستؤخذ القطعة هناك دون تعويض كافٍ.',
    played: 'نقلتك',
    playedTitle: 'النقلة التي لعبتها للتو.',
    playedBad: 'نقلتك (خطأ)',
    playedBadTitle: 'النقلة الملعوبة: يراها المحرك أسوأ بوضوح.',
    best: 'الأفضل هذه',
    bestTitle: 'ما كان ينبغي لعبه بدلًا من نقلتك في الوضعية السابقة.',
    hint: 'تلميح',
    hintTitle: 'النقلة التي يقترحها التلميح.',
    look: 'انظر هنا',
    lookTitle: 'ما يريك إياه المدرب.',
    danger: 'تهديد',
    dangerTitle: 'نقلة للخصم ينبغي الحذر منها.',
    solution: 'الحل',
    solutionTitle: 'النقلة المتوقعة.',
    yourMoveNamed: '⁦{coup}⁩: نقلتك',
    insteadNamed: '⁦{coup}⁩: بدلًا من نقلتك',
    playedNamed: '⁦{coup}⁩: النقلة الملعوبة',
    mistakeNamed: '⁦{coup}⁩: خطأ',
  },

  learn: {
    title: 'تعلَّم',
    subtitle: 'دروس موجَّهة، على إيقاعك، مع رقعة وصوت.',
    pageTitle: 'تعلّم الشطرنج',
    intro:
      'دروس موجَّهة: {lecons}، خطوات: {etapes}، وصوت يشرح كل نقلة. يمكنك البدء من الصفر: يبدأ الدرس الأول برقعة فارغة.',
    yourProgress: 'تقدّمك',
    lessonsOf: 'الدروس: ⁦{faites} / {total}⁩',
    resumeWhere: 'تابع من حيث توقفت',
    whereToStart: 'من أين أبدأ',
    chapterN: 'الفصل {n}',
    stepOf: 'الخطوة ⁦{n} / {total}⁩',
    stepsCount: 'الخطوات: {n}',
    chaptersCount: 'الفصول: {n}',
    expandAll: 'توسيع الكل',
    collapseAll: 'طي الكل',
    chapterHeading: 'الفصل {n}',
    doneOf: 'المنجز: ⁦{faites} / {total}⁩',
    resumable: 'يمكن متابعته',
    totalHours: 'نحو {n} ساعة من المحتوى إجمالًا. لا درس مقفل: اذهب حيث تشاء وبالترتيب الذي تشاء.',
    palierTitle: 'مرحلتك',
    palierBlurb: 'البرنامج مرتّبًا حسب ما يكلّفك أكثر النقاط في مستواك، والأنماط التي تفوتك فعلًا.',
    palierDetail: 'بحسب تصنيفك أو اختبار من اثنتي عشرة وضعية',
    principesTitle: 'المبادئ وقائمة التحقق',
    principesBlurb: 'أربعة أسئلة قبل كل نقلة ومبادئ المراحل الثلاث، ولكل منها استثناؤه.',
    principesDetail: 'تظهر القائمة أيضًا أثناء مبارياتك',
    ecouteTitle: 'الاستماع إلى البرنامج',
    ecouteBlurb: 'الدروس مقروءة بصوت عالٍ دون أن تلمس شيئًا. للمراجعة أثناء عمل شيء آخر.',
    ecouteDetail: 'خطوات متتالية: {etapes}',
    seanceTitle: 'مباراة تدريب',
    seanceShort: 'مباراة حول موضوع واحد',
    seanceBlurb: 'مباراة بموضوع يُعلن قبل البدء، وخلاصة تخبرك أين ظهر.',
    seanceDetail: 'خصم يناسب مرحلتك',
    chapters: 'الفصول',
    lessons: 'دروس',
    minutes: 'دقيقة',
    start: 'ابدأ',
    resume: 'تابِع',
    completed: 'مُنجَز',
    locked: 'بانتظار الفتح',
    nextLesson: 'الدرس التالي',
    previousLesson: 'الدرس السابق',
    yourTurnToPlay: 'دورك: العب النقلة المشار إليها.',
    correct: 'بالضبط!',
    tryAgain: 'ليس تمامًا — حاول مرة أخرى.',
    showMe: 'أرِني',
    replay: 'شاهد مجددًا',
    progress: 'التقدّم',
    levels: {
      beginner: 'مبتدئ',
      intermediate: 'متوسّط',
      advanced: 'متقدّم',
    },
  },

  train: {
    title: 'التدريب',
    intro:
      'الوضعيات نفسها، وأربع طرق لاستعمالها: البحث عن النقلة الصحيحة، أو التعرّف إليها بسرعة، أو حل واحدة كل يوم، أو قياس مستواك.',
    puzzles: 'الألغاز',
    puzzlesBlurb: 'وضعية واحدة ونقلة تجدها. الصعوبة تتبع مستواك، والخطأ لا يُنهي التمرين.',
    puzzlesDetail: '6 ملايين وضعية · 12 موضوعًا · تصنيف شخصي',
    rush: 'سباق الألغاز',
    rushBlurb: 'أكبر عدد من الوضعيات قبل نفاد الوقت. هنا لا تحسب، بل تتعرّف.',
    rushDetail: '3 دقائق أو 5 دقائق أو البقاء · ثلاثة أخطاء وتنتهي الجولة',
    daily: 'تحدّي اليوم',
    dailyBlurb: 'وضعية واحدة، هي نفسها لكل من في مستواك. تصل التالية عند منتصف الليل.',
    dailyDetail: 'يُحتسب للسلسلة ولمهام اليوم',
    dailyDone: 'تم',
    levelTest: 'اختبار المستوى',
    levelTestBlurb:
      'اثنتا عشرة وضعية، أصعب أو أسهل حسب إجاباتك. في النهاية مستوى تقديري وما ينبغي العمل عليه.',
    levelTestDetail: 'ست دقائق · لا يمسّ تصنيف Elo ولا تصنيف الألغاز',
  },

  progress: {
    title: 'تحسين المستوى',
    intro:
      'الدروس والمسيرة للتعلّم، والوضعيات للتدرّب، والمراجع في متناول اليد. مرحلتك تخبرك من أين تبدأ.',
    metaDesc: 'مرحلتك واختبار المستوى والدروس الموجَّهة والمسيرة والألغاز، كلها في مكان واحد.',
    palier: 'مرحلتك',
    palierBlurb: 'أكثر ما يكلّفك النقاط في مستواك، والأنماط التي تفوتك.',
    palierDetail: 'بحسب تصنيفك أو اختبار المستوى',
    levelTest: 'اختبار المستوى',
    levelTestBlurb: 'أوضاع أصعب أو أسهل حسب إجاباتك. وفي النهاية مرحلة وما ينبغي التدرّب عليه.',
    levelTestDetail: 'لا يمسّ تصنيف Elo ولا تصنيف الألغاز',
    lessons: 'دروس موجَّهة',
    lessonsBlurb: 'رقعة وصوت يشرح كل نقلة، ولا شيء مقفل.',
    lessonsDetail: 'الدروس: {n}، من القواعد إلى مجموعة افتتاحيات',
    career: 'المسيرة',
    careerBlurb: 'فصول تجتازها، في كل منها درس وألغاز ومبارزة.',
    careerDetail: 'يلزم حساب لحفظ تقدّمك',
    puzzles: 'الألغاز',
    puzzlesBlurb: 'وضع واحد ونقلة واحدة تجدها. تتبع الصعوبة مستواك.',
    puzzlesDetail: 'الخطأ لا يُنهي التمرين',
    daily: 'تحدّي اليوم',
    dailyBlurb: 'الوضع نفسه لكل من في مستواك. يصل التالي عند منتصف الليل.',
    dailyDetail: 'يُحتسب لسلسلتك',
    dailyDone: 'تم',
  },

  level: {
    title: 'اختبار المستوى',
    intro:
      'اثنا عشر وضعًا، أصعب أو أسهل حسب إجاباتك. وفي النهاية مستوى تقديري وما يساعدك على التقدم.',
    howItWorks: 'كيف يعمل',
    how1: 'وضع واحد ونقلة واحدة ثم التالي. إن وجدتها كان التالي أصعب، وإلا أسهل. بلا تلميح ولا محاولة ثانية.',
    how2: 'الأوضاع من فهرس Lichess، وصعوبتها مقيسة بملايين المحاولات. ليس رأيًا، بل قياس.',
    how3: 'لا يغيّر الاختبار تقييم الألغاز ولا إيلو. يستغرق ست دقائق.',
    lastTest: 'آخر اختبار: {elo} في {date}. إعادته تستبدل هذه النتيجة.',
    start: 'بدء الاختبار',
    seeMyTier: 'عرض مرحلتي',
    loadFailed: 'تعذر تحميل الوضع.',
    serviceDown: 'خدمة الألغاز لا تستجيب.',
    needsCatalogue: 'سيعود الاختبار قريبًا. يمكنك لعب مباراة في هذه الأثناء.',
    levelSetFailed: 'قيس مستواك، لكن تعذر ضبط الخصم الأول.',
    positionOf: 'الوضع {n} من {total}',
    positionRating: 'تقييم {cote}',
    whiteToPlay: 'الدور للأبيض: جد أفضل نقلة.',
    blackToPlay: 'الدور للأسود: جد أفضل نقلة.',
    found: 'وجدتها',
    missed: 'لم تُصب',
    theMoveWas: 'النقلة كانت',
    nothingToFix:
      'لا شيء لتصحيحه الآن: الاختبار يقيس ولا يعلّم. ستجد هذا النمط في القائمة في النهاية.',
    nextPosition: 'الوضع التالي',
    seeMyLevel: 'عرض مستواي',
    whereWeAre: 'سير القياس',
    nextAround: 'الوضع التالي بتقييم نحو',
    narrowing: 'يزداد التقدير دقة مع كل إجابة.',
    yourLevel: 'مستواك التقديري',
    foundOf: '⁦{reussies} / {total}⁩ صحيحة',
    inGame: 'في المباريات تقريبًا: مقياس تقييم التطبيق',
    range: 'بين {bas} و{haut}',
    pickedUp: 'استُعيد اختبار مستواك',
    pickedUpHint: 'تقييمك الابتدائي {elo} بدل البدء من الصفر. ستضبطه مبارياتك الأولى.',
    unknownPosition: 'تعذر العثور على أحد أوضاع الاختبار.',
    incoherentRun: 'لا يبدو هذا اختبارًا مكتملًا.',
    onPuzzleScale: 'على مقياس الألغاز',
    twoNumbers:
      'الرقمان مختلفان وهذا طبيعي: اللغز يخبرك أن هناك ما تجده، والمباراة لا تفعل أبدًا. استخدم الأول لاختيار الخصوم والثاني للتمارين.',
    yourTier: 'مرحلتك',
    firstOpponentBefore: 'أول خصم مقترح ضد الحاسوب:',
    firstOpponentAfter:
      'تبقى كل الدرجات ({paliers}) متاحة بشريط التمرير في الاتجاهين، ولا يتغير تصنيفك إلا باللعب.',
    whatProgresses: 'ما يساعدني على التقدم الآن',
    playAtThisLevel: 'اللعب بهذا المستوى',
    retake: 'إعادة الاختبار',
  },

  tier: {
    sources: {
      partie: 'بحسب تصنيفك في المباريات',
      puzzle: 'تقدير من تصنيفك في الألغاز',
      test: 'بحسب اختبار مستواك',
      declare: 'بحسب ما ذكرته عند التسجيل',
    },
    title: 'مرحلتك',
    intro:
      'البرنامج مرتب لا حسب الفصول بل حسب ما يكلفك أكثر النقاط في مستواك. لا جديد لتتعلمه هنا، بل الترتيب فقط.',
    yourLevel: 'مستواك',
    nextTierFrom: 'الدرجة التالية من {min}: {nom}.',
    takeTest: 'أجرِ اختبار المستوى',
    retake: 'إعادة الاختبار',
    fromDeclaration: 'هذا الرقم من إجابتك عند التسجيل، لا من قياس. اثنا عشر وضعًا تكفي للتحقق.',
    stale: 'عمر قياسك {jours} يومًا. إن تدربت منذ ذلك الحين فلم يعد هذا البرنامج يناسبك.',
    testNeutral: 'اثنا عشر وضعًا، ست دقائق. لا يغيّر الاختبار تقييمك ولا تقييم الألغاز.',
    unknown: 'لا نعرف مستواك بعد: لا مباراة مقيّمة ولا لغز. اثنا عشر وضعًا تكفي ولا يتغير أي تقييم.',
    showAnyway: 'أنا في البداية، اعرضه مع ذلك',
    weaknesses: 'ما يفوتك حقًا',
    weaknessesCount: '{n} أنماط مقيسة',
    weaknessesHint:
      'محسوب من ألغازك نمطًا نمطًا. ما رأيته أقل من خمس مرات لا يُحتسب: خطآن من اثنين لا يعنيان شيئًا.',
    weaknessFound: 'وجدت {n} من {total}',
    bestReturn: 'الأكثر فائدة الآن',
    tierNamed: 'الدرجة',
    eloAndAbove: '{min} Elo فأكثر',
    eloRange: '⁦{min} – {max}⁩ Elo',
    leversCount: '{n} مفاتيح حسب الفائدة',
    practise: 'التطبيق العملي',
    practiseHint:
      'مباراة تدريب بدرجتك: خصم مناسب، وموضوع يُعلن مسبقًا، ووضع التعليق، وملخص لأماكن ظهور الموضوع.',
    session: 'مباراة تدريب',
    sixTiers: 'الدرجات الست',
    backToMine: 'العودة إلى درجتي',
    alreadySeen: 'سبق عرضه',
    lessonNamed: 'درس · {titre}',
    guidedLesson: 'درس موجّه',
    puzzlesOnTheme: 'ألغاز في هذا الموضوع',
    inGameSpeed: '({cadence}، المباريات: {parties})',
    inGameSpeedOne: '({cadence}، المباريات: {parties})',
    provisionalLeft: '— ما زال مؤقتًا: يلزم {n} مباريات على الأقل ليستقر',
    testedOn: ' ({date})',
  },

  principles: {
    title: 'المبادئ وقائمة التحقق',
    intro: 'أربعة أسئلة قبل اللعب ومبادئ إرشادية ({n})، ومع كل مبدأ الحالة التي لا ينطبق فيها.',
    theMemo: 'قائمة التحقق',
    beforeEveryMove: 'قبل كل نقلة.',
    memoHint:
      'عشر ثوانٍ، بهذا الترتيب. السؤال الأول هو الأهم والأكثر إهمالًا: في المستويات الضعيفة، أكثر الأخطاء شيوعًا هو اتباع خطتك دون النظر إلى نقلة الخصم.',
    showInGame: 'أظهر القائمة أثناء مبارياتي',
    showInGameHint:
      'لوحة قابلة للطي أسفل الرقعة، ضد الحاسوب. أوقفها حين تصبح عادة: هذه غاية كل مساعدة.',
    listTitle: 'المبادئ واستثناءاتها',
    shownCount: 'المعروض: {n}',
    opening: 'الافتتاحية',
    endgame: 'النهاية',
    positional: 'اللعب الموضعي',
    phase: 'مرحلة المباراة',
    allPhases: 'الكل',
    middlegameShort: 'الوسط',
    spokenPrinciple: '{regle} {pourquoi} إلا إذا: {sauf}',
    spokenMemo: '{rang}. {question} {comment}',
    practise: 'طبّقها عمليًا',
    practiseHint:
      'المبدأ الذي تقرؤه لا يغيّر شيئًا؛ والمبدأ الذي تطبّقه عشرين مرة متتالية يغيّر كل شيء. لهذا تعلن المباريات التعليمية موضوعًا قبل أن تبدأ.',
    readAloud: 'يمكن سماع كل مبدأ: مكبّر الصوت بجانبه.',
  },

  puzzles: {
    solutionSpoken: 'الحل هو {coup}',
    title: 'الألغاز',
    streakChip: 'سلسلة من {n}',
    subtitle: 'ستة ملايين وضعية تكتيكية، مرتّبة حسب الموضوع والمستوى.',
    yourRating: 'تصنيفك في الألغاز',
    findTheMove: 'اعثر على أفضل نقلة',
    whiteToPlay: 'الدور على الأبيض',
    blackToPlay: 'الدور على الأسود',
    correct: 'رأيتَها جيدًا!',
    incorrect: 'ليست هذه.',
    solved: 'حُلَّ',
    next: 'اللغز التالي',
    retry: 'حاول مجددًا',
    showSolution: 'اعرض الحل',
    themes: 'المواضيع',
    allThemes: 'كل المواضيع',
    streak: 'سلسلة',
    loadFailed: 'تعذّر تحميل لغز.',
    unusable: 'هذا اللغز غير صالح',
    unusableHint: 'وضع هذا اللغز لا يطابق حله. التالي سيكون سليمًا.',
    noneAvailable: 'لا يوجد لغز متاح',
    emptyBase: 'ستعود الألغاز قريبًا. حاول بعد قليل.',
    serviceDown: 'خدمة الألغاز لا تستجيب.',
    spokenWhite: 'الدور للأبيض. جد أفضل نقلة.',
    spokenBlack: 'الدور للأسود. جد أفضل نقلة.',
    onlyOne: 'جِد أفضل نقلة. هناك واحدة فقط.',
    findBest: '— جد أفضل نقلة',
    notIt: 'ليست هذه. حاول مرة أخرى.',
    solutionIs: 'الحل:',
    dailyDone: 'اكتمل تحدي اليوم!',
    dailyAlreadyDone: 'أُنجز اليوم',
    dailyOnlyOne: 'وضع واحد فقط',
    timedRun: 'سباق مع الوقت',
    solvedTitle: 'حُلّ اللغز!',
    solvedDaily: 'كان هذا وضع اليوم، نفسه لكل من في مستواك. التالي يصل عند منتصف الليل.',
    solvedFirstTry: 'من المحاولة الأولى. هذا بالضبط ما كان يجب رؤيته.',
    solvedAfterTries: 'أحسنت. حل لغزًا آخر من الموضوع نفسه لترسيخ النمط.',
    failedTitle: 'لم تُصب',
    shouldHavePlayed: 'النقلة كانت',
    replayRevealed: 'العب الوضع من جديد: بتنفيذك النقلة تتعلم تمييز النمط من نظرة.',
    replayOrReveal: 'العب الوضع من جديد، أو اطلب الحل إن تعثرت: بتنفيذك النقلة تتعلم تمييز النمط.',
    whatToSee: 'ما كان يجب رؤيته',
    puzzleRating: 'تصنيف الألغاز: {cote}',
    skip: 'تخطٍّ',
    restart: 'البدء من جديد',
    myQuests: 'مهماتي',
    leaveDaily: 'ألغاز أخرى',
    seeCategory: 'إظهار الفئة',
    accountHint: 'أنشئ حسابًا لمتابعة تقييم الألغاز وتجنب تكرار الأوضاع.',
    themeNames: {
      all: 'الكل',
      fork: 'شوكة',
      pin: 'تثبيت',
      skewer: 'سيخ',
      discoveredAttack: 'هجوم مكشوف',
      hangingPiece: 'قطعة معلقة',
      mateIn1: 'مات في 1',
      mateIn2: 'مات في 2',
      backRankMate: 'مات الصف الأخير',
      sacrifice: 'تضحية',
      promotion: 'ترقية',
      zugzwang: 'تسوغتسفانغ',
      trappedPiece: 'قطعة محاصرة',
      quietMove: 'نقلة هادئة',
    },
    dailyPuzzle: 'لغز اليوم',
  },

  session: {
    badge: 'حصة',
    opponentLevel: '{elo} إيلو · المستوى {niveau}',
    atThisTier: 'في هذه الدرجة: {n}',
    title: 'مباراة تدريب',
    countOne: 'الحصص: {n}',
    countMany: 'الحصص: {n}',
    intro: 'مباراة ضد الحاسوب: خصم في مستواك، وموضوع يُعلن مسبقًا، وخلاصة تبيّن أين ظهر.',
    whichLevel: 'بأي مستوى',
    opponentBefore: 'خصمك:',
    opponentAfter:
      '، نحو {elo} إيلو، أي قرب مستواك. الحصة ليست اختبار قوة: إن كان الخصم أقوى من اللازم فلن يظهر الموضوع أبدًا.',
    whichTheme: 'بأي موضوع',
    pickForMe: 'اختر لي',
    beforeStarting: 'قبل أن تبدأ',
    commentEachMove: 'التعليق على كل نقلة',
    commentEachMoveHint:
      'بعد كل نقلة لك، أفضل ثلاثة خيارات مع أسبابها، والمقترحة بسهم. واللعب ممتع من دونه أيضًا.',
    whatYouWatch: 'ما الذي تراقبه',
    atTheEnd: 'في النهاية',
    debriefPromise: 'ستحصي الخلاصة الوضعيات التي ظهر فيها «{theme}» لصالحك وضدك، وتذكر النقلات.',
    start: 'ابدأ الحصة',
    pickTheme: 'اختر موضوعًا',
  },

  coach: {
    nav: 'مدربي',
    navHint: 'يتابع مبارياتك على Chess.com وLichess',
    metaTitle: 'مدربي',
    metaDesc: 'يقرأ المدرب مبارياتك على Chess.com وLichess ويحللها ويخبرك بما ينبغي العمل عليه.',
    title: 'مدربي',
    intro: 'يحلل مبارياتك على Chess.com وLichess حتى في غيابك.',
    gateTitle: 'يحتاج المدرب إلى حساب',
    gateWhy: 'يحفظ مبارياتك وأخطاءك باسمك.',
    gain1: 'مبارياتك على Chess.com وLichess، تُحلَّل تلقائيًا',
    gain2: 'أخطاؤك جاهزة للمراجعة',
    gain3: 'ما ينبغي العمل عليه أولًا',
    loadFailed: 'تعذّر الاتصال بمدربك.',
    saveFailed: 'لا يمكن تغيير هذا الآن.',
    toWorkOn: 'للتدرّب',
    opening: 'الافتتاحية',
    middlegame: 'الوسط',
    endgame: 'النهاية',
    adviceOpening: 'أكثر ما تخسره في بداية المباراة.',
    adviceMiddlegame: 'أكثر ما تخسره في وسط المباراة.',
    adviceEndgame: 'أكثر ما تخسره في نهاية المباراة.',
    trainOpening: 'تدرّب على افتتاحاتي',
    trainMiddlegame: 'حل الألغاز',
    trainEndgame: 'العب النهايات',
    yourMistakes: 'أخطاؤك',
    nothingStandsOut: 'لا شيء لافت',
    keepPlaying: 'واصل اللعب: كلما زادت المباريات زاد ما يقوله مدربك.',
    review: 'راجع أخطائي: {n}',
    reviewOne: 'راجع خطئي',
    won: 'فوز',
    drawn: 'تعادل',
    lost: 'خسارة',
    accuracy: 'الدقّة',
    lastGames: 'آخر المباريات',
    noMistake: 'بلا أخطاء',
    mistakes: 'الأخطاء: {n}',
    mistakesOne: 'خطأ واحد',
    accounts: 'الحسابات المتابَعة',
    follow: 'متابعة',
    stop: 'إيقاف',
    stopAria: 'إيقاف متابعة {service}',
    homeLink: 'مدربي · أخطاء للمراجعة: {n}',
    homeLinkOne: 'مدربي · خطأ واحد للمراجعة',
    followThis: 'دع المدرب يتابع مبارياتي',
    unknownPlayer: 'الاسم غير موجود.',
    stateWaiting: 'يبحث المدرب عن مبارياتك…',
    stateAnalysing: 'مباريات قيد التحليل: {n}…',
    stateAnalysingOne: 'مباراة واحدة قيد التحليل…',
    stateUpToDate: 'محدَّث',
    stateTrouble: 'لا رد، ستُعاد المحاولة.',
  },

  revoir: {
    nav: 'أخطائي للمراجعة',
    navHint: 'أخطاؤك أنت، تعود في الوقت المناسب',
    metaTitle: 'أخطائي للمراجعة',
    metaDesc: 'أخطاء تحليلاتك تعود على فترات متزايدة حتى تلعبها صحيحة.',
    title: 'أخطائي للمراجعة',
    intro: 'أخطاء تحليلاتك تعود إلى هنا. إن وجدت النقلة عادت الوضعية لاحقًا، وإلا فغدًا.',
    dueToday: 'للمراجعة اليوم: {n}',
    box: 'الصندوق {n} من {max}',
    findBetter: 'جد أفضل من {coup}',
    findBetterHint: 'هذا ما لعبته في هذه الوضعية. كان هناك أفضل.',
    dontKnow: 'لا أراها',
    notThis: 'ليست هذه.',
    foundTitle: 'وجدتها',
    foundHint: 'ستعود: {date}.',
    missedTitle: 'ليس هذه المرة',
    missedHint: 'ستعود غدًا.',
    bestWas: 'أفضل نقلة:',
    youPlayed: 'في مباراتك:',
    why: 'لماذا',
    next: 'الوضع التالي',
    finish: 'إنهاء',
    doneTitle: 'انتهت المراجعة',
    doneScore: 'وُجد اليوم: {ok} من {n}.',
    doneHint: 'ما فاتك يعود غدًا، والباقي لاحقًا.',
    backToProgress: 'العودة إلى التقدم',
    nothingDue: 'لا شيء للمراجعة اليوم',
    nothingDueHint: 'المراجعة القادمة: {date}.',
    noAnalysis: 'لا تحليل بعد',
    noAnalysisHint: 'حلّل إحدى مبارياتك بعد تسجيل الدخول: ستأتي أخطاؤها إلى هنا حتى تلعبها صحيحة.',
    analyse: 'حلّل مباراة',
    noMistake: 'لم يُعثر على خطأ',
    noMistakeHint: 'تحليلاتك المحفوظة لا تحوي خطأ لك، أو لم يكن لونك معروفًا.',
    catchingUp: 'البحث عن الأخطاء في تحليلاتك…',
    loadFailed: 'تعذّر تحميل أخطائك.',
    needsAccount: 'مراجعة الأخطاء تحتاج إلى حساب',
    needsAccountHint:
      'أخطاؤك تأتي من تحليلاتك المحفوظة، ويجب أن تجدك المراجعة في اليوم التالي: لا بد من معرفة صاحبها.',
    gateTitle: 'مراجعة الأخطاء تحتاج إلى حساب',
    gateWhy: 'الوضعيات تأتي من تحليلاتك المحفوظة، والجدول يجب أن يتذكرك من يوم إلى آخر.',
    gain1: 'أخطاؤك من كل مباراة تحللها',
    gain2: 'تعود بعد 1 و2 و4 و8 ثم 16 يومًا ما دمت تجدها',
    gain3: 'شرح كل خطأ بعد أن تلعب الوضعية',
  },

  mesOuvertures: {
    nav: 'افتتاحاتي',
    navHint: 'اخترها وكررها حتى تحفظها',
    metaTitle: 'افتتاحاتي',
    metaDesc: 'اختر افتتاحاتك وأعد لعبها نقلة بنقلة، على فترات متباعدة أكثر فأكثر، حتى تحفظها.',
    title: 'افتتاحاتي',
    intro: 'اختر افتتاحاتك ثم كررها حتى تحفظها.',
    asWhite: 'بالأبيض',
    asBlack: 'بالأسود',
    pickOne: 'اختر أول افتتاح أدناه.',
    upToDate: 'كل شيء منجز. الحصة التالية: {date}.',
    today: 'تفريعات للّعب: {n}',
    todayOne: 'تفريعة واحدة للّعب',
    start: 'ابدأ',
    progressOf: 'التقدم: {nom}',
    replay: 'أعد اللعب: {nom}',
    quit: 'خروج',
    doneTitle: 'انتهت الحصة',
    doneHint: 'ستعود تفريعاتك في الوقت المناسب.',
    backToList: 'افتتاحاتي',
    yourMove: 'ما نقلتك؟',
    playThis: 'العب ⁦{coup}⁩',
    alsoPlayed: 'هذه تُلعب أيضًا. ابحث عن النقلة الأخرى.',
    showMe: 'أرني',
    seen: 'دورك، دون مساعدة',
    clean: 'بلا أخطاء',
    again: 'ستعود في نهاية الحصة',
    fromMemory: 'أعد اللعب من الذاكرة',
    next: 'متابعة',
    train: 'تدرّب',
  },

  rush: {
    errorsOf: '{n} أخطاء من {max}',
    errorsOfOne: '{n} أخطاء من {max}',
    title: 'سباق مع الوقت',
    whiteToPlay: 'الدور للأبيض: جد النقلة بسرعة.',
    blackToPlay: 'الدور للأسود: جد النقلة بسرعة.',
    hint: 'لغز بعد آخر، أصعب فأصعب. ثلاثة أخطاء وينتهي السباق.',
    threeMinutes: '3 دقائق',
    threeMinutesHint: 'الأشد توترًا. تتوقف عن الحساب وتبدأ بالتعرّف.',
    fiveMinutes: '5 دقائق',
    fiveMinutesHint: 'ما يكفي لتجد إيقاعك.',
    survival: 'البقاء',
    survivalHint: 'بلا ساعة. ثلاثة أخطاء وتنتهي.',
    preparing: 'جارٍ التحضير…',
    start: 'ابدأ',
    footer:
      'الألغاز تعلّمك أن تجد، وهذا السباق يعلّمك أن تتعرف. وهذا أكثر ما ينقص في المباريات السريعة.',
    backToPuzzles: 'العودة إلى الألغاز',
    solvedCount: 'ألغاز محلولة',
    solvedOne: 'لغز محلول',
    recordIs: 'رقمك القياسي:',
    puzzlesWord: 'لغزًا.',
    solvedWord: 'محلول',
    newRecord: 'رقم قياسي جديد',
    recordStays: 'رقمك القياسي لا يزال {n}.',
    playAgain: 'العب مجددًا',
    changeMode: 'تغيير الوضع',
    stopRun: 'إيقاف',
  },

  duel: {
    title: 'مبارزة ألغاز',
    hint: 'الألغاز نفسها، ثلاث دقائق، وثلاثة أخطاء على الأكثر. الفوز لمن يحل أكثر.',
    challenge: 'تحدٍّ',
    challengeFriend: 'تحدَّ صديقًا',
    noFriends: 'لا أحد لتحدّيه بعد',
    noFriendsHint: 'أضف صديقًا ثم عد إلى هنا.',
    addFriend: 'إضافة صديق',
    needsAccount: 'المبارزة تحتاج إلى حساب',
    from: 'تحدٍّ من {pseudo} في مبارزة ألغاز',
    detail: '{n} د · الألغاز نفسها',
    waitingAnswer: 'في انتظار رد {pseudo}…',
    waitingPlayer: 'في انتظار {pseudo}…',
    waitingHint: 'تبدأ المبارزة حين تكونان هنا معًا.',
    declined: 'رُفض التحدي: {pseudo}.',
    gone: 'هذه المبارزة لم تعد موجودة',
    allDuels: 'اختر صديقًا',
    getReady: 'هل نبدأ؟',
    seriesOver: 'انتهيت!',
    waitingEnd: 'ما زال {pseudo} يلعب.',
    won: 'فزت!',
    lost: 'خسرت',
    draw: 'تعادل',
    fewerErrors: 'حسمتها الأخطاء.',
    rematch: 'إعادة المبارزة',
    stop: 'إيقاف',
    offline: 'انقطع الاتصال. محاولة جديدة…',
  },

  correspondence: {
    daysLeft: 'الأيام المتبقية: {n}',
    dayLeftOne: 'بقي {n} يوم',
    title: 'مراسلة',
    hint: 'نقلة متى استطعت. لا أحد ينتظر أمام الشاشة.',
    needsAccount: 'تتطلب المراسلة حسابًا',
    needsAccountHint: 'مباراة تدوم أسابيع يجب أن تجدك في كل زيارة.',
    moveRefused: 'رُفضت النقلة.',
    noGame: 'لا مباريات. ابدأ واحدة مع أحد جهات اتصالك.',
    newGame: 'مباراة جديدة',
    newGameHint: 'تبدأ من شاشة اللعب باختيار وقت بالأيام.',
    playSomeone: 'العب ضد شخص',
    yourTurnIn: 'دورك: {temps}',
    waiting: 'في الانتظار',
    finished: 'انتهت · {resultat}',
    yourTurnShort: 'دورك · {temps}',
    waitingShort: 'في الانتظار',
    overdue: 'انتهت المهلة',
    hoursLeft: 'الساعات المتبقية: {n}',
    resignConfirm: 'هل تنسحب من هذه المباراة؟',
    pickAGame: 'اختر مباراة من القائمة، أو ابدأ واحدة مع شخص من قائمتك.',
    versus: 'ضد {nom}',
    youPlayDay: '· لونك: {couleur} · أيام لكل نقلة: {n}',
    youPlayDays: '· لونك: {couleur} · أيام لكل نقلة: {n}',
    gameOver: 'انتهت المباراة: {resultat}.',
  },

  endgames: {
    familles: {
      basic: {
        nom: 'المات الأساسي',
        texte:
          'كيف تميت ملكًا وحيدًا: بالوزير، بالرخ، برخين، بفيلين، وأخيرًا بالفيل والحصان، وهو الوحيد الذي يتطلب طريقة حقيقية. من دون هذه التقنيات لا ينفعك كسب القطع.',
      },
      pawn: {
        nom: 'نهايات البيادق',
        texte:
          'ملوك وبيادق فقط. تبدو الأبسط وهي الأقسى: نقلة واحدة غير دقيقة تحوّل الفوز إلى تعادل. هنا تتعلم المواجهة وقاعدة المربع.',
      },
      bishop: {
        nom: 'نهايات الأفيال',
        texte:
          'الفيل قوي في الوضعيات المفتوحة لكنه لا يسيطر إلا على نصف المربعات. من هنا فخ الفيل ذي اللون الخاطئ، الذي يجعل نهايات فائزة ببيدق إضافي تعادلًا.',
      },
      knight: {
        nom: 'نهايات الأحصنة',
        texte:
          'الحصان بطيء: يحتاج إلى عدة نقلات لعبور الرقعة. في هذه النهايات موقع الملك أهم بكثير من موقع الحصان.',
      },
      'knight-bishop': {
        nom: 'الفيل ضد الحصان',
        texte:
          'المواجهة الكلاسيكية. وضعية مفتوحة وبيادق على الجناحين: التفوق للفيل. وضعية مغلقة وبيادق متوقفة: الأفضلية للحصان.',
      },
      'rook-pawn': {
        nom: 'نهايات الأرخاخ والبيادق',
        texte:
          'الأكثر شيوعًا بفارق كبير في المباريات الحقيقية. لوسينا، فيليدور، الرخ خلف البيدق السالك: بضع وضعيات أساسية تكفي لإنقاذ مئات المباريات أو الفوز بها.',
      },
      'rook-pieces': {
        nom: 'الرخ ضد القطع',
        texte:
          'الرخ ضد فيل، ضد حصان، ضد قطعتين خفيفتين. قوى غير متوازنة لا يكاد عدّ النقاط يقول فيها شيئًا.',
      },
      queen: {
        nom: 'نهايات الوزير',
        texte:
          'يعطي الوزير كشًا تلو الآخر: تُلعب هذه النهايات على حد السكين، بين فوز إجباري وكش دائم.',
      },
    },
    configurations: 'التشكيلات: {n}',
    solvedOf: 'المحلول: ⁦{n} / {total}⁩',
    drawHeld: 'صمد التعادل!',
    missingBase: 'النهايات غير متاحة',
    source: 'الوضعيات من {depot} برخصة GPL-3.0.',
    missingBaseHint: 'ستعود النهايات قريبًا. حاول بعد قليل.',
    title: 'التدرّب على النهايات',
    intro:
      'وضعيات مصنّفة: {n}. يُعطى لك هدف، الفوز أو الحفاظ على التعادل، ويدافع الحاسوب بأفضل ما يستطيع. عليك أن تلعبها حتى النهاية: لا يوجد حل تحفظه.',
    yourObjective: 'هدفك',
    piecesCount: 'القطع: {n}',
    solved: 'نهاية محلولة',
    difficultyOf: 'الصعوبة ⁦{n}/5⁩',
    spokenDraw: 'تلعب {couleur}. حافظ على التعادل.',
    spokenMate: ' أسرع مات، عدد النقلات: {n}.',
    playAndWin: 'تلعب {couleur}. اربح هذه الوضعية.{mat}',
    allFamilies: 'كل العائلات',
    win: 'اربح',
    holdDraw: 'حافظ على التعادل',
    mateIn: ' · مات في {n}',
    winWithMate: 'اربح: أسرع مات، عدد النقلات: {n}',
    wonMessage: 'فوز. التقنية صارت لك.',
    drawnMessage: 'صمد التعادل. هذا هو المطلوب تمامًا.',
    thisExercise: 'هذا التمرين',
    listenInstruction: 'استمع إلى التعليمات',
    youPlay: 'تلعب {couleur}. يدافع الحاسوب بأقصى ما يستطيع: لن يمنحك شيئًا مجانًا.',
    won: 'فوز!',
    missed: 'لم يتحقق الهدف',
    lost: 'وضعية خاسرة',
    retryWin: 'كانت الوضعية رابحة. أعد المحاولة: في النهايات تكفي هفوة واحدة لضياع كل شيء.',
    retryDraw: 'كان عليك الصمود. أعد المحاولة باحثًا عن المربع الدقيق لملكك.',
    acquired: 'اكتسبت التقنية. انتقل إلى الوضعية التالية، وهي أصعب قليلًا.',
    fiftyMoves:
      'تُطبَّق قاعدة الخمسين نقلة: دون تقدّم تُعلن المباراة تعادلًا، وهذا إخفاق حين يكون الهدف الفوز.',
  },

  clock: {
    noMove: 'لا نقلات مسجلة.',
    noMoveHint: 'صِل رقعة إلكترونية لتُكتب المباراة وحدها.',
    intro:
      'ضع الجهاز بين اللاعبين. يلمس كل لاعب جهته بعد النقلة كما في الساعة الميكانيكية. مع رقعة إلكترونية لا تلمس شيئًا: ترى النقلة وتبدّل الساعة وتكتب المباراة.',
    start: 'ابدأ: الدور للأبيض',
    startHint: 'اللمسة الأولى تشغّل ساعة الأبيض دون خصم وقت.',
    analyse: 'تحليل المباراة',
    asSeenByBoard: 'المباراة كما رأتها الرقعة',
  },

  savedAnalyses: {
    sourceLocal: 'مباراة لُعبت هنا',
    sourceChesscom: 'مستوردة من Chess.com',
    sourceLichess: 'مستوردة من Lichess',
    sourcePgn: 'PGN ملصق',
    depth: 'العمق {n}',
    accuracy: 'الدقة: {n}%',
    unshareAria: 'إيقاف مشاركة التحليل {blancs} – {noirs}',
    shareAria: 'مشاركة التحليل {blancs} – {noirs}',
    title: 'تحليلاتك',
    unshare: 'إيقاف المشاركة: سيتوقف الرابط عن العمل',
    share: 'مشاركة برابط، من دون حساب',
    forget: 'حذف هذا التحليل',
    forgetNamed: 'حذف التحليل {blancs} – {noirs}',
    removeFailed: 'تعذّر السحب.',
    linkRemoved: 'سُحب الرابط',
    linkRemovedHint: 'لم يعد الوصول إلى التحليل ممكنًا بهذا الرابط.',
    shareFailed: 'تعذّرت المشاركة.',
    linkCopied: 'تم نسخ الرابط',
    shareLink: 'رابط المشاركة',
    deleteFailed: 'تعذّر الحذف.',
    hint: 'محسوبة من قبل: تُفتح فورًا ولا يعمل المحرك من جديد.',
  },

  streak: {
    days: 'الأيام: {n}',
    dayOne: '{n} يوم',
    daysShort: '{n} ي',
    record: 'الرقم القياسي: {n}',
    inARow: 'أيام متتالية: {n}',
    inARowOne: 'أيام متتالية: {n}',
    goToDaily: 'أيام متتالية: إلى تحدي اليوم',
    seeStreak: 'أيام متتالية: شاهد سلسلتك',
    streakOf: 'السلسلة: {n}',
    lastSevenDays: 'آخر سبعة أيام · اليوم في الطرف',
    resetsToZero: 'يوم واحد بلا شيء، وتعود الشعلة إلى الصفر.',
    todayBefore: 'اليوم:',
    questsOf: 'من {total} مهام.',
    questOf: 'من {total} مهام.',
    atStake: ' سلسلتك في خطر.',
    dailyAlreadyDone: 'تحدي اليوم منجز',
    takeDaily: 'إلى تحدي اليوم',
    ofOneDay: 'السلسلة: {n} يوم',
    ofDays: 'السلسلة: {n} أيام',
    dayCounts: 'يُحتسب اليوم بمجرد إنجاز أي من المهام ({n})، وتحدي اليوم واحد منها.',
    otherQuests: 'المهام الأخرى: {n}',
  },

  stakes: {
    listenStakes: 'استمع إلى الرهان: {nom}',
    spoken:
      '{nom}. {idee} البنية: {structure} خطة الأبيض: {planBlancs} خطة الأسود: {planNoirs} الفخ: {piege}',
    forWhite: 'للأبيض',
    forBlack: 'للأسود',
    whitePlan: 'خطة الأبيض',
    blackPlan: 'خطة الأسود',
    structure: 'البنية',
    trap: 'الفخ',
    guidedLesson: 'الدرس الموجَّه',
    seeOnBoard: 'شاهد على الرقعة',
  },

  errors: {
    somethingWrong: 'حدث خطأ ما',
    somethingWrongHint:
      'تعذّر عرض الشاشة. ليس الخطأ منك، والأرجح أنه مؤقت: تكفي عادةً إعادة المحاولة.',
    notFound: 'هذه الصفحة غير موجودة',
    notFoundHint: 'ربما كان العنوان قديمًا، أو حُذفت المباراة أو الملف أو الدراسة التي تبحث عنها.',
    incidentRef: 'رقم الحادث:',
    backHome: 'العودة إلى الصفحة الرئيسية',
    playAGame: 'العب مباراة',
  },

  arenas: {
    running: 'جارية',
    scheduled: 'قادمة',
    finished: 'منتهية',
    createFailed: 'تعذر الإنشاء.',
    created: 'أُنشئت الساحة.',
    createdHint: 'تبدأ بعد خمس دقائق.',
    soloBlurb: 'أنت ضد الحاسوب. من ثلاثة إلى سبعة خصوم بقوة مختارة أو متنوعة، والترتيب بالنقاط.',
    title: 'الساحات',
    hint: 'تعال وغادر متى شئت. فور انتهاء مباراة يُختار لك خصم جديد.',
    namePlaceholder: 'اسم الساحة: «خاطفة الخميس»',
    nameAria: 'اسم الساحة الجديدة',
    create: 'إنشاء',
    createHint: '3 دقائق للمباراة، ساحة من 45 دقيقة، تبدأ بعد 5 دقائق.',
    none: 'لا ساحات',
    noneSignedIn: 'أنشئ واحدة: تبدأ بعد خمس دقائق، وقت كافٍ لوصول الآخرين.',
    noneSignedOut: 'سجّل الدخول لإنشاء ساحة.',
    footer:
      'لا تحلو الساحة إلا بالجمع: بثلاثة لاعبين هي غرفة انتظار متنكّرة. أخبر أصدقاءك قبل أن تفتحها.',
  },

  openings: {
    volumes: {
      A: {
        nom: 'افتتاحيات الجناح',
        texte: 'كل ما ليس 1.e4 ولا 1.d4 d5: الإنجليزية، ريتي، الهولندية، بينوني.',
      },
      B: {
        nom: 'الألعاب شبه المفتوحة',
        texte: '1.e4 ثم أي رد غير 1…e5: الصقلية، كارو كان، بيرتس، الإسكندنافية.',
      },
      C: {
        nom: 'الألعاب المفتوحة والفرنسية',
        texte: '1.e4 e5: الإسبانية، الإيطالية، غامبيت الملك، ومعها الدفاع الفرنسي.',
      },
      D: {
        nom: 'الألعاب المغلقة وغرونفيلد',
        texte: '1.d4 d5: غامبيت الوزير وفروعه الكثيرة، ومعه غرونفيلد.',
      },
      E: {
        nom: 'الدفاعات الهندية',
        texte: '1.d4 Nf6 دون 2…d5: نيمزو الهندية، هندية الوزير، هندية الملك، الكتالونية.',
      },
    },
    englishName: 'الاسم الإنجليزي: {nom}',
    movesCount: 'النقلات: {n}',
    movesCountOne: 'النقلات: {n}',
    gamesCount: 'المباريات: {n}',
    moveGames: '⁦{coup}⁩، المباريات: {n}',
    title: 'الافتتاحيات',
    subtitle: '3810 افتتاحيات مسجَّلة، مشروحة وقابلة للّعب.',
    explorer: 'المستكشف',
    searchPlaceholder: 'ابحث عن افتتاحية أو رمز ECO…',
    variations: 'تفريعات',
    playThis: 'العب هذا الخط',
    mainLine: 'الخط الرئيسي',
    popularity: 'الانتشار',
    whiteWins: 'الأبيض',
    draws: 'تعادلات',
    blackWins: 'الأسود',
    catalogued: '{n} افتتاحية في الفهرس.',
    bothColours: 'تلعب باللونين',
    bothColoursAfter: '— هذه رقعة دراسة، لا أحد يرد. تقدّم نقلة نقلة وانظر إلى أين يقود كل فرع.',
    stakesLink: 'ما يدور حوله لعب افتتاحيات النوادي ({n})',
    exactlyListed: 'الوضعية مسجّلة بعينها.',
    lastKnown: 'آخر وضعية معروفة عند النقلة {n}. خرجت من النظرية.',
    startHint:
      'العب نقلة أولى على الرقعة أو اختر افتتاحًا من القائمة. لكل فرع اسم ورمز: سترى الافتتاح يتضح شيئًا فشيئًا.',
    unlisted: 'هذا الوضع غير مفهرس. العب نقلة معروفة أو اختر افتتاحًا.',
    continuations: 'تكملات نظرية',
    searchOpening: 'ابحث عن افتتاح أو رمز ECO…',
    searchAria: 'ابحث عن افتتاح',
    searchTitle: 'البحث عن افتتاح',
    searchHint: 'اكتب اسمًا (الصقلي، الفرنسي، مناورة الوزير) أو اختر مجلّد ECO أعلاه.',
    datasetNote: 'بيانات {source}، ملك عام (CC0).',
    bandBeginner: 'مبتدئ',
    bandClub: 'نادٍ',
    bandStrong: 'قوي',
    whatIsPlayed: 'ما يُلعب هنا',
    coverageBefore: 'تغطي الإحصاءات أولى النقلات:',
    coverageStrong: '{n}',
    coverageAfter: '. بعد ذلك تصبح كل وضعية نادرة إلى حد لا تعني معه النسبة شيئًا.',
    tooRare:
      'أقل من أربعين مباراة في هذا المستوى من هذه الوضعية: عدد لا يكفي لقول شيء أمين. لقد ابتعدت عن الدروب المطروقة.',
    footer:
      'المباريات: {parties} · النقلة {coup} من {total} مغطاة · النسبة الثانية هي نتيجة صاحب الدور، والتعادل نصف نقطة.',
    masterGames: 'مباريات الأساتذة',
  },

  chapitres: {
    c1: {
      titre: 'القطع وطريقها',
      objectif: 'حرّك كل قطعة، وتعرّف على الكش مات.',
    },
    c2: {
      titre: 'لا تترك شيئًا معلقًا',
      objectif: 'قبل كل نقلة، انظر ماذا يستطيع خصمك أن يأخذ.',
    },
    c3: {
      titre: 'أخرج قطعك',
      objectif: 'طوّر، بيّت، احتل الوسط، بهذا الترتيب.',
    },
    c4: {
      titre: 'الشوكة والتثبيت',
      objectif: 'اكتشف التكتيكين اللذين يكسبان أكثر المباريات.',
    },
    c5: {
      titre: 'أنهِ مباراة رابحة',
      objectif: 'أمِت بالوزير، ثم بالرخ. بلا تردد.',
    },
    c6: {
      titre: 'اصمد أمام الهجوم',
      objectif: 'لا تفزع: دافع، ثم اضرب في الوسط.',
    },
    c7: {
      titre: 'احسب القطع',
      objectif: 'اعرف إن كان التبادل جيدًا قبل أن تقوم به.',
    },
    c8: {
      titre: 'افتتاحية خاصة بك',
      objectif: 'العب النقلات الثماني الأولى دون تفكير، باللونين.',
    },
    c9: {
      titre: 'اقبل الغامبيت أو ارفضه',
      objectif: 'وازن بين البيدق المعروض والوقت الذي يكلّفه.',
    },
    c10: {
      titre: 'نهايات البيادق',
      objectif: 'اكسب النهاية التي يخسرها الجميع: الملك والبيادق.',
    },
    c11: {
      titre: 'الخطة لا النقلة',
      objectif: 'اختر نقطة ضعف لدى الخصم، والعب ثلاث نقلات نحوها.',
    },
    c12: {
      titre: 'بلا شبكة أمان',
      objectif: 'مباراة كاملة بلا تلميحات وبلا تعليق. أنت وحدك.',
    },
  },

  hautsFaits: {
    'premier-pas': {
      nom: 'الخطوة الأولى',
      condition: 'أنهِ الفصل 1',
    },
    'sans-faute': {
      nom: 'بلا خطأ',
      condition: 'احصل على ثلاث نجوم في فصل',
    },
    triplette: {
      nom: 'ثلاثية',
      condition: 'ثلاث نجوم في ثلاثة فصول',
    },
    tacticien: {
      nom: 'عين تكتيكية',
      condition: 'حل 25 لغزًا في المسيرة',
    },
    erudit: {
      nom: 'واسع المعرفة',
      condition: 'شاهد دروس المسيرة الاثني عشر',
    },
    revanche: {
      nom: 'الثأر',
      condition: 'فز بعد ثلاث خسارات متتالية',
    },
    expeditif: {
      nom: 'سريع',
      condition: 'فز بمباراة في أقل من 25 نقلة',
    },
    chirurgien: {
      nom: 'يد ثابتة',
      condition: 'فز بمبارزة دون طلب مساعدة',
    },
    'mi-chemin': {
      nom: 'منتصف الطريق',
      condition: 'صل إلى الفصل 7',
    },
    'sans-filet': {
      nom: 'بلا شبكة أمان',
      condition: 'أنهِ الفصل 12',
    },
    couronne: {
      nom: 'التاج',
      condition: 'أنهِ المسيرة كاملة',
    },
  },

  career: {
    tag: 'وضع المسيرة',
    intro:
      'من «أعرف كيف تتحرك القطع» إلى «مباراة كاملة بلا شبكة أمان». في كل فصل درس وخمسة ألغاز وخصم اختير لما يجعلك تتدرّب عليه.',
    needsAccount: 'تحفظ المسيرة مكانك.',
    needsAccountHint: 'يحفظ الحساب تقدمك في الفصول الاثني عشر. وهو مجاني: اسم وكلمة مرور.',
    restartConfirm: 'هل تبدأ المسيرة من جديد من الفصل الأول؟',
    restartHint: 'ستُمحى نجوم المسيرة ونقاطها وإنجازاتها.',
    restartAction: 'من البداية',
    restarted: 'أُعيد ضبط المسيرة.',
    restartFailed: 'تعذّرت إعادة البدء.',
    finished: 'اكتملت المسيرة.',
    finishedHint: 'الفصول الاثنا عشر وراءك. التالي يُلعب ضد بشر: هناك تبدأ المفاجآت الحقيقية.',
    challengeSomeone: 'تحدَّ شخصًا',
    doItAllAgain: 'أعد كل شيء',
    restart: 'إعادة البدء',
    starsTitle: 'النجوم المكتسبة في كل الفصول',
    badgesTitle: 'الإنجازات المفتوحة',
    losingStreak: 'خسارات متتالية: {n}. يحدث هذا.',
    easedBefore: 'ينخفض مستوى الخصم إلى',
    easedAfter:
      'في هذه المحاولة، ريثما تستعيد إيقاعك. مراجعة الدرس تفيد غالبًا أكثر من مباراة أخرى: هناك يُشرح ما يكلّفك النقاط.',
    easedNone:
      'خصمك هو الأضعف في السلّم أصلًا: لا يوجد أسهل منه. مراجعة الدرس تفيد غالبًا أكثر من مباراة أخرى: هناك يُشرح ما يكلّفك النقاط.',
    reviewLesson: 'مراجعة الدرس',
    playAnyway: 'العب على أي حال',
    comingUp: 'قريبًا',
    starsOf3: 'النجوم: ⁦{n}/3⁩',
    chapterOf: 'الفصل {n} من {total}',
    allDone: 'أُنجز كل شيء: يُفتح الفصل التالي.',
    streakNote: 'الخسارات: {n}. لا تُحسب ضدك، فالفوز وحده يدفعك إلى الأمام.',
    streakNotePlural: 'الخسارات: {n}. لا تُحسب ضدك، فالفوز وحده يدفعك إلى الأمام.',
    badges: 'الإنجازات · ⁦{obtenus} / {total}⁩',
  },

  friends: {
    declineRequestOf: 'رفض طلب {pseudo}',
    nowFriends: 'وصلك طلب من {pseudo} أيضًا: أصبحتما صديقين.',
    requestSent: 'أُرسل الطلب إلى {pseudo}.',
    watchGameOf: 'مشاهدة مباراة {pseudo} ضد {adversaire}',
    seeProfileOf: 'عرض ملف {pseudo}',
    title: 'أصدقائي',
    hint: 'أضف من تلعب معهم وابدأ مباراة بنقرة واحدة.',
    needsAccount: 'تتطلب جهات الاتصال حسابًا',
    needsAccountHint:
      'يُعثر على الأصدقاء باسم المستخدم، لذا تحتاج إلى واحد. عشر ثوانٍ دون بريد إلكتروني.',
    challengeSent: 'أُرسل التحدي إلى {pseudo}.',
    challengeSentHint: 'في انتظار الرد.',
    copyRefused: 'رفض المتصفح النسخ.',
    copyRefusedHint: 'حدد الرابط يدويًا.',
    inviteTitle: 'ادعُ شخصًا ليس هنا بعد',
    inviteHint: 'أرسل هذا الرابط. ما إن يُنشأ الحساب حتى تصبحا صديقين.',
    oneRequest: 'طلب صداقة واحد',
    manyRequests: 'طلبات الصداقة: {n}',
    accept: 'قبول',
    decline: 'ارفض',
    addExisting: 'إضافة شخص مسجل',
    searchPlaceholder: 'اسم المستخدم…',
    searchAria: 'البحث عن لاعب',
    nobodyNamed: 'لا أحد بهذا الاسم. أرسل رابط الدعوة بدلًا من ذلك.',
    add: 'إضافة',
    myBook: 'جهات اتصالي',
    timeControl: 'التوقيت',
    emptyBook: 'لا أحد بعد. أرسل رابط الدعوة، أو ابحث باسم من لديه حساب.',
    cancelChallenge: 'سحب هذا التحدي',
    challengeSomeone: 'تحدّي {pseudo}',
    play: 'العب',
    removeFromBook: 'إزالة {pseudo} من القائمة',
    remove: 'إزالة {pseudo}',
    pendingRequests: 'طلبات صداقة معلقة:',
    pendingGames: 'مباريات في الانتظار',
    linkGame: 'مباراة عبر رابط',
    ratedSuffix: ' · مقيّمة',
    join: 'انضمام',
    deleteGame: 'حذف هذه المباراة',
    expired: 'انتهت المهلة',
    expiresIn: 'تنتهي خلال {temps}',
    online: 'متصل',
    offline: 'غير متصل',
  },

  password: {
    title: 'كلمة مرور منسية',
    disabled: 'الاستعادة بالبريد غير مفعّلة على هذا الخادم.',
    intro: 'اكتب عنوان حسابك: سنرسل رابطًا لاختيار كلمة مرور جديدة.',
    notPossible: 'غير ممكن هنا بعد',
    notPossibleHint: 'هذا الخادم لا يرسل بريدًا حاليًا، فلا يمكنه إرسال رابط.',
    askTheHost: 'اكتب إلى من يستضيف هذا الموقع: يمكنه أن يعيد لك الوصول. كلمة مرورك لم تتغير.',
    backToSignIn: 'العودة إلى تسجيل الدخول',
    sent: 'أُرسل',
    sentBody: 'إن كان العنوان يخص حسابًا فالرابط في الطريق. وهو صالح لساعة.',
    checkSpam: 'لا شيء بعد دقائق؟ انظر في البريد المزعج.',
    emailLabel: 'البريد الإلكتروني',
    emailHint: 'العنوان الذي قدمته عند التسجيل.',
    sending: 'جارٍ الإرسال…',
    sendLink: 'أرسل الرابط',
    requestFailed: 'فشل الطلب.',
    serverUnreachable: 'تعذّر الوصول إلى الخادم.',
    noEmailNote: 'لا يمكن استعادة إلا حساب ذي عنوان مؤكد.',
  },

  profile: {
    unavailable: 'الملف غير متاح',
    addressConfirmed: 'عنوان مؤكَّد: {adresse}',
    title: 'الملف الشخصي',
    rating: 'التصنيف',
    eloAndPeak: 'إيلو {elo} · الأعلى {record}',
    winsShort: '{n} ف',
    drawsShort: '{n} ت',
    lossesShort: '{n} خ',
    provisional: 'مؤقّت',
    gamesPlayed: 'مباراة',
    winRate: 'الانتصارات',
    bestWin: 'أفضل فوز',
    statistics: 'الإحصاءات',
    ratingHistory: 'تطوّر التصنيف',
    strengths: 'نقاط القوة',
    weaknesses: 'للتحسين',
    memberSinceDate: 'عضو منذ {date}',
    sinceGames: 'منذ {date}، عدد المباريات المصنّفة: {parties}.',
    seeYouSoon: 'إلى اللقاء!',
    deleteFailed: 'تعذّر الحذف.',
    gameNotFound: 'لم يُعثر على المباراة.',
    gameNotFoundHint: 'ربما حُذفت.',
    analysisFailed: 'تعذّر التحليل.',
    noSuchAccount: 'لا حساب باسم «{pseudo}».',
    serviceDown: 'خدمة الملفات لا تستجيب. حاول بعد قليل.',
    seeLeaderboard: 'عرض الترتيب',
    yourRatings: 'تصنيفاتك',
    theirRatings: 'تقييمات اللاعب',
    detailedStats: 'إحصاءات مفصّلة',
    noRatedGame: 'لا مباراة مصنّفة',
    noRatedGameHint: 'تظهر التصنيفات بعد أول مباراة مصنّفة ضد حساب آخر.',
    challengeFriend: 'تحدَّ صديقًا',
    ratingHistoryTitle: 'تطوّر التصنيف',
    recentGames: 'المباريات الأخيرة',
    noGameSaved: 'لا مباراة محفوظة',
    unlistedOpening: 'افتتاح غير مدرج',
    halfMoves: 'أنصاف النقلات: {n}',
    accuracySuffix: ' · الدقة {n}%',
    analyseThisGame: 'تحليل هذه المباراة',
    analyseAgainst: 'تحليل المباراة ضد {adversaire}',
    forgetThisGame: 'احذف هذه المباراة من سجلك',
    forgetAgainst: 'احذف المباراة ضد {adversaire}',
    collapseList: 'طي القائمة',
    showOthers: 'عرض المباريات الأخرى ({n})',
    yourAccount: 'حسابك',
    signOut: 'تسجيل الخروج',
    highestLowest: 'الأعلى: {max} · الأدنى: {min}',
    today: 'اليوم',
    yesterday: 'أمس',
    daysAgo: 'قبل {n} ي',
    weeksAgo: 'قبل {n} أسابيع',
    emailToConfirm: 'عنوان بانتظار التأكيد',
    emailNoMail: ' هذا الخادم لا يرسل بريدًا بعد: التأكيد غير ممكن حاليًا، لكن العنوان محفوظ.',
    emailUntilThen: ' حتى ذلك الحين، لا يمكن استخدامه لاستعادة كلمة المرور.',
    linkResent: 'أُعيد إرسال الرابط.',
    linkResentHint: 'تحقق من بريدك.',
    emailSent: 'أُرسل',
    emailUnavailable: 'غير متاح',
    emailConfirm: 'تأكيد',
    memberSince: 'عضو منذ',
  },

  stats: {
    whatMeans: 'معنى {mot}',
    colourSplit: '{blancs} بالأبيض، {noirs} بالأسود',
    title: 'إحصاءاتي',
    hint: 'من مبارياتك المنتهية ({n}).',
    needsAccount: 'تتطلب الإحصاءات حسابًا',
    needsAccountHint: 'تُحسب من مبارياتك المحفوظة: يجب أن نعرف أيها لك.',
    noGame: 'لا مباريات مصنّفة بعد',
    noGameHint: 'العب بضع مباريات مع صديق وستظهر إحصاءاتك هنا.',
    days30: '30 يومًا',
    year1: 'سنة',
    all: 'الكل',
    allGames: 'كل المباريات',
    asWhite: 'بالأبيض',
    asBlack: 'بالأسود',
    gamesCount: 'المباريات: {n}',
    weakSpot: 'نقطة ضعفك:',
    thisOpening: 'هذه الافتتاحية',
    unlistedOpening: 'افتتاحية غير مدرجة',
    weakSpotAfter: '— {taux}% من النقاط في {parties} مباريات. هذا الخط هو الأجدر بالتدريب.',
    byOpening: 'حسب الافتتاح',
    noOpening: 'لا افتتاحية لُعبت ثلاث مرات على الأقل: من المبكر الاستنتاج.',
    bySpeed: 'حسب الوقت',
    howGamesEnd: 'كيف تنتهي مبارياتك',
    wonCount: '{n} فوز',
    wonOne: '{n} فوز',
    scoreBefore: 'أفضل نسبة:',
    scoreAround: '(نحو الساعة {heure}). الأدنى:',
    scoreAgainst: '(نحو الساعة {heure}).',
    serverHour:
      'وقت الخادم لا وقتك: لا نحفظ المناطق الزمنية. يبقى الفارق معبّرًا، والساعة الدقيقة أقل.',
    clickToExplain: 'يمكن فتح اسم الافتتاحية أو زمن اللعب أو النهاية: ستجد هناك معناه.',
    endings: {
      checkmate: 'كش مات',
      resigned: 'استسلام',
      timeout: 'انتهى الوقت',
      draw: 'تعادل',
      stalemate: 'خنق',
      abandoned: 'غادر الخصم',
      aborted: 'ملغاة',
    },
  },

  systeme: {
    salon: {
      joined: 'انضم {name} إلى المباراة.',
      disconnected: 'انقطع اتصال {name}.',
      declined: '{name}: لا رغبة في اللعب. أُلغيت المباراة.',
      left: 'غادر {name} المباراة.',
      drawDeclined: 'رُفض التعادل.',
      takeback: 'أُلغيت النقلة.',
      hint: 'طلب {name} تلميحًا من المحرك.',
      hintSomeone: 'طُلب تلميح من المحرك.',
      noShow: 'لم ينتظر {name}. أُلغيت المباراة.',
      notReconnected: 'لم يعد {name} إلى الاتصال.',
      idleAborted: 'لم يلعب أحد: أُلغيت المباراة.',
      aborted: 'أُلغيت المباراة.',
      restarting: 'يُعاد تشغيل الخادم؛ ستُستأنف المباراة بعد لحظات.',
    },
  },

  notifications: {
    title: 'الإشعارات',
    thisDeviceOnly: 'على هذا الجهاز فقط.',
    channelInvitation: 'دعوات اللعب',
    channelFriends: 'الأصدقاء',
    channelCorrespondence: 'مراسلة',
    channelDailyChallenge: 'تحدّي اليوم',
    iosNeedsInstall:
      'على iPhone وiPad، لا تعمل الإشعارات إلا بعد تثبيت التطبيق. المس زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية»، وعُد إلى هنا من الأيقونة.',
    unsupported: 'لا يستطيع هذا المتصفح تلقّي الإشعارات.',
    needsAccount: 'يلزم حساب: الدعوة تُوجَّه إلى شخص ما.',
    refused: 'الإشعارات مرفوضة لهذا الموقع. اسمح بها في إعدادات المتصفح بجانب العنوان.',
    refusedApp:
      'إشعارات التطبيق معطّلة. فعّلها من إعدادات الهاتف: التطبيقات، Le Coup Parfait، الإشعارات.',
    active: 'سيتلقى هذا الجهاز الإشعارات.',
    whenWaiting: 'عندما ينتظرك أحد',
    whenWaitingHint: 'عرض مباراة، طلب صداقة، نقلة ضدك في مباراة بالمراسلة.',
    dailyChallenge: 'تحدّي اليوم',
    dailyChallengeHint: 'تذكير في نهاية اليوم إن لم تبدأه بعد.',
    sendTest: 'إرسال تجربة',
    stop: 'إيقاف استقبالها',
    blurb: 'تنبيه عندما يدعوك صديق، وتذكير بتحدي اليوم. لا شيء غير ذلك.',
    enable: 'تفعيل الإشعارات',
  },

  settings: {
    title: 'التفضيلات',
    subtitle: 'يُطبَّق كل شيء فورًا ويُحفظ في متصفحك.',
    tabsLabel: 'مجموعات الإعدادات',
    tabs: {
      apparence: 'المظهر',
      echiquier: 'الرقعة',
      son: 'الصوت',
      ia: 'مساعد الذكاء الاصطناعي',
      notifications: 'الإشعارات',
    },
    appearance: 'المظهر',
    theme: 'السمة',
    themeHint: 'يغيّر أجواء التطبيق كله.',
    themes: {
      aurora: 'داكن',
      clair: 'فاتح',
    },
    board: 'الرقعة',
    boardTexture: 'نقش الرقعة',
    pieceSet: 'طقم القطع',
    pieceSetHint: 'كلها برخص حرة، انظر صفحة الشكر.',
    display: 'العرض',
    defaultView: 'العرض الافتراضي',
    pieceMaterial: 'خامة القطع',
    material: 'الخامة',
    pieceColours: 'ألوان القطع',
    whitePiecesColour: 'لون القطع البيضاء',
    blackPiecesColour: 'لون القطع السوداء',
    white: 'بالأبيض',
    black: 'بالأسود',
    colours3dOnly: 'للعرض ثلاثي الأبعاد فقط: ألوان القطع الثنائية ثابتة.',
    coordinates: 'أظهر الإحداثيات',
    coordinatesHint: 'حروف وأرقام على حواف الرقعة.',
    legalMoveHints: 'أظهر النقلات القانونية',
    legalMoveHintsHint: 'يعرض المربعات التي يمكن للقطعة المختارة الذهاب إليها.',
    safetyHints: 'تلوين النقلات حسب الخطر',
    safetyHintsHint:
      'أخضر: المربع آمن. أحمر: ستخسر القطعة. ذهبي: تكسب مادة. مساعدة للتعلم، أوقفها لاحقًا.',
    memo: 'قائمة تحقق قبل كل نقلة',
    memoHint:
      'أربعة أسئلة تحت الرقعة بلا أجوبة: ماذا غيّرت نقلته، وماذا تهاجم، وماذا تترك بلا حماية، وما أسوأ رد. متاحة في المباريات المقيّمة أيضًا.',
    openingName: 'اسم الافتتاح أثناء المباراة',
    openingNameHint: 'يعرض اسم الافتتاحية الجارية نقلة نقلة.',
    announceOpening: 'نطق اسم الافتتاح',
    announceOpeningHint: 'ينطق المدرب الاسم كلما تغيّر.',
    commentary: 'وضع التعليق',
    commentaryHint: 'بعد كل نقلة يعرض المحرك ما كان يمكن لعبه ولماذا. غير متاح ضد صديق.',
    commentaryPause: 'الانتظار حتى تنتهي من القراءة',
    commentaryPauseHint: 'في وضع التعليق ينتظر الخصم حتى تختار «متابعة».',
    lastMoveHighlight: 'أبرِز النقلة الأخيرة',
    notation: 'تدوين النقلات',
    notationLetters: 'أحرف — ⁦Nf3, Qxd5+⁩',
    notationFigurine: 'رموز — ⁦♘f3, ♕xd5+⁩',
    notationHint: 'الترميز بالرموز هو المستخدم في الكتب: لا يرتبط بأي لغة.',
    whiteAlwaysBottom: 'الأبيض دائمًا في الأسفل',
    whiteAlwaysBottomHint: 'يثبّت الرقعة بدل تدويرها نحو لونك.',
    highlightCheck: 'الإشارة إلى الكش',
    highlightCheckHint: 'هالة حمراء حول الملك المهاجَم.',
    premove: 'اسمح بالنقلات المسبقة',
    premoveHint: 'العب في دور خصمك؛ تُنفَّذ نقلتك فور أن يلعب.',
    evalBarInGame: 'شريط التقييم أثناء المباراة',
    evalBarInGameHint: 'غير مستحسن: رؤية التقييم أثناء اللعب تمنعك من تعلّم التقييم بنفسك.',
    animationSpeed: 'سرعة الحركة',
    animationInstant: 'فوري',
    effects: 'المؤثرات البصرية',
    effectsHint: 'قلّل المؤثرات إذا كانت الواجهة تتقطع.',
    effectsHigh: 'مبهرة',
    effectsLow: 'الأداء',
    effectsDetail:
      'في الوضع المبهر: ظلال وانعكاسات وظلال تلامس ثلاثية الأبعاد. في وضع الأداء كل ذلك متوقف: التطبيق نفسه، لكنه أبسط وأخف بكثير.',
    sound: 'الصوت',
    soundEffects: 'المؤثرات الصوتية',
    soundEffectsHint: 'صوت مختلف للنقلة والأسر والكش.',
    haptics: 'الاهتزاز',
    hapticsHint: 'يهتز هاتفك عند النقلات والأسر والكش مات.',
    voiceEnabled: 'تعليق منطوق',
    voiceEnabledHint: 'يقرأ المدرب شروحه بصوت عالٍ في الدروس والتحليل.',
    volume: 'مستوى الصوت',
    speechEngine: 'محرك الصوت',
    engineNeural: 'صوت عصبي (موصى به)',
    engineSystem: 'صوت المتصفح',
    engineHint: 'الصوت العصبي يُنشأ على خادمك دون طرف ثالث. أقرب للطبيعي لكنه يبدأ متأخرًا قليلًا.',
    neuralVoice: 'صوت عصبي',
    neuralVoiceFirst: 'أول صوت متاح',
    browserVoiceFallback: 'صوت المتصفح (احتياطي)',
    voiceSelect: 'الصوت',
    systemDefaultVoice: 'صوت النظام الافتراضي',
    voiceOnline: '(عبر الإنترنت)',
    noVoices: 'لا يوجد صوت لهذه اللغة. ثبّت واحدًا من إعدادات النظام.',
    voiceRate: 'سرعة الكلام',
    voicePitch: 'حدّة الصوت',
    announceMoves: 'نطق كل نقلة',
    announceMovesHint: 'يقرأ النقلة بصوت عالٍ. مفيد للعب دون النظر إلى الشاشة.',
    testVoice: 'جرّب الصوت',
    testVoiceNeural: 'صوت عصبي',
    testVoiceBrowser: 'صوت المتصفح',
    neuralUnavailable: 'الصوت الطبيعي غير متاح: يتحدث صوت جهازك.',
    language: 'اللغة',
    languageHint: 'لغة الواجهة. تبقى الدروس والشروح بالفرنسية أو الإنجليزية.',
    languageGroupLabel: 'لغة الواجهة',
    languageCoverage: 'الفرنسية والإنجليزية كاملتان. في اللغات الأخرى يظهر الناقص بالإنجليزية.',
    account: 'الحساب',
    reset: 'استعادة الإعدادات الافتراضية',
    resetConfirm: 'هل تريد استعادة كل الإعدادات؟',
    preview: 'معاينة مباشرة',
    previewHint: 'المربعات «{damier}»، القطع «{pieces}». انقر قطعة لترى نقلاتها.',
  },

  editor: {
    emptySquare: '{c}، فارغ',
    pieces: {
      wp: 'بيدق أبيض',
      wn: 'حصان أبيض',
      wb: 'فيل أبيض',
      wr: 'رخ أبيض',
      wq: 'وزير أبيض',
      wk: 'ملك أبيض',
      bp: 'بيدق أسود',
      bn: 'حصان أسود',
      bb: 'فيل أسود',
      br: 'رخ أسود',
      bq: 'وزير أسود',
      bk: 'ملك أسود',
    },
    legalMoves: 'النقلات القانونية: {n}.',
    legalMovesOne: 'النقلات القانونية: {n}.',
    title: 'محرر الوضعيات',
    hint: 'ركّب وضعية رأيتها في مكان آخر، ثم حلّلها أو العبها.',
    needAKing: 'يجب أن يكون هناك ملك من كل لون.',
    oneKingEach: 'لا يمكن أن يكون هناك أكثر من ملك لكل لون.',
    pawnOnEdge: 'لا يمكن أن يكون البيدق على الصف الأول أو الأخير.',
    impossible: 'وضعية مستحيلة: يمكن أخذ أحد الملكين بالفعل.',
    incomplete: 'الوضعية ناقصة.',
    startingPosition: 'الوضعية الابتدائية',
    analyseThis: 'حلّل هذه الوضعية',
    playVsComputer: 'العبها ضد الحاسوب',
    pieceToPlace: 'القطعة المراد وضعها',
    fenAria: 'الوضعية بصيغة FEN',
  },

  board: {
    arrowExplanation: 'شرح النقلة {coup}',
    title: 'رقعة إلكترونية',
    hint: 'العب على رقعتك، والمباراة تتبعك.',
    connect: 'توصيل رقعة إلكترونية',
    promotionOn: 'ترقية في {case}: أي قطعة؟',
    pieceQueen: 'وزير',
    pieceRook: 'رخ',
    pieceBishop: 'فيل',
    pieceKnight: 'حصان',
    pieceKing: 'ملك',
    piecePawn: 'بيدق',
    disconnect: 'قطع الاتصال',
    upsideDown: 'الرقعة موضوعة بالعكس: أخذنا ذلك في الحسبان، لا تغيّر شيئًا.',
    noLeds: 'لا أضواء في هذه الرقعة: المربعات المطلوب تصحيحها مكتوبة هنا.',
    toFix: 'للتصحيح',
    pieceInHand: 'قطعة في اليد',
    ready: 'جاهز',
  },

  explain: {
    seeOnBoard: 'شاهد «{terme}» على الرقعة',
    noExplanation: 'لا شرح لـ«{cle}»: حالة لا يعرف التطبيق تسميتها بعد.',
    yourGamesBefore: 'مبارياتك:',
    yourGamesAfter: '، بنسبة',
    pointsScored: '% من النقاط.',
    endedThusBefore: 'مبارياتك التي انتهت هكذا:',
    endedThusMiddle: '، منها',
    wonSuffix: 'فوز.',
    wonSuffixOne: 'فوز.',
    definingMoves: 'النقلات التي تحدّده',
    youPlayedItBefore: 'عدد مرات لعبك له:',
    youPlayedItAfter: '– منها',
    inGlossary: 'شاهد «{terme}» في المسرد',
    readingBook: 'جارٍ قراءة كتاب الافتتاحات…',
    notInBook: 'هذا الافتتاح ليس في الكتاب: اسمه من المباراة المحفوظة.',
    withWhite: '{n} بالأبيض، بنسبة',
    exploreOpening: 'استكشف هذا الافتتاح',
  },

  homeIn: {
    seeTheMap: 'عرض الخريطة',
    hello: 'مرحبًا {pseudo}',
    startCareer: 'ابدأ مسيرتك',
    reviewPath: 'استعرض الطريق المقطوع',
    start: 'ابدأ',
    analyseAGame: 'حلّل مباراة',
  },

  chemin: {
    rankPoints: '{rang} · {xp} نقطة',
    nextRankAt: '{rang} عند {seuil}',
    topRank: 'أعلى رتبة',
    rankAria: 'رتبة المسيرة: {rang}، {xp} نقطة. اعرض المسيرة',
    tierOf: 'درجتك · {n} من {total}',
    tierUnknown: 'مرحلتك',
    tierBoundsTop: '{min} فأكثر',
    estimatedAt: 'مقدّر بـ {elo}',
    tierAria: 'الدرجة {n} من {total}، {pct}% من الطريق إلى التالية',
    whatCostsPoints: 'ما يكلّفك النقاط',
    noLevelTitle: 'ما مستواك؟',
    noLevelText: '{n} أوضاع تكفي لتحديد مكانك بين {total} درجات ومعرفة ما تتدرب عليه.',
    takeTest: 'أجرِ اختبار المستوى',
    nextStep: 'الخطوة التالية · الفصل {n} من {total}',
    chaptersAria: 'الفصل {n} من {total}',
    stepDone: 'تم',
    duelAgainst: 'مبارزة مع {adversaire}',
    continue: 'متابعة',
    careerDone: 'اكتملت المسيرة',
    careerBlurb: '{n} فصول، من أول نقلة إلى أول فوز نظيف.',
    daily: 'تحدّي اليوم',
    dailyTodo: 'للإنجاز',
    dailyDone: 'محلول',
    dailyTodoHint: 'وضع واحد · العب',
    dailyDoneHint: '⁦{xp} / {total}⁩ نقطة اليوم',
    streak: 'سلسلة',
    days: 'الأيام: {n}',
    daysOne: '{n} يوم',
    alsoForYou: 'لك أيضًا',
    reviewLastGame: 'راجع مباراتك الأخيرة',
    reviewLastGameAgainst: 'راجع مباراتك ضد {adversaire}',
  },

  daily: {
    pointsOf: '⁦{n} / {total}⁩ نقطة',
    title: 'اليوم',
    questsDone:
      'المهام: ⁦{faites} / {total}⁩ · ⁦{xp} / {max}⁩ نقطة · الوضعية التالية عند منتصف الليل',
    oneQuestDone:
      'المهام: ⁦{faites} / {total}⁩ · ⁦{xp} / {max}⁩ نقطة · الوضعية التالية عند منتصف الليل',
    drawing: 'سحب وضعية اليوم…',
    unavailable: 'تحدي اليوم غير متاح: ربما لم تُستورد قاعدة الألغاز بعد.',
    hint: 'تحدٍّ مشترك في مستواك وثلاث مهام، حتى منتصف الليل.',
    doneToday: 'أُنجز تحدي اليوم',
    harder: 'أصعب:',
    otherQuests: 'مهام اليوم الأخرى',
    pointsAria: 'نقاط اليوم',
    collapse: 'طي تحدي اليوم',
    done: 'أُنجز التحدي',
    findTheMove: 'جد النقلة الرابحة',
    tierLevel: '{tranche} · المستوى {cote}',
    levelOnly: 'المستوى {cote}',
    comeBackTomorrow: ' · عد غدًا',
    onePosition: ' · وضعية واحدة',
    needsAccount: 'تحدي اليوم يحتاج إلى حساب مجاني وبلا إعلانات.',
    needsAccountHint:
      'هو نفسه للجميع ويُحسب في سلسلتك: من دون حساب لا يمكن نسبته إلى أحد. اللعب والتعلم والتحليل متاحة من دونه.',
  },

  auth: {
    signIn: 'تسجيل الدخول',
    signUp: 'إنشاء حساب',
    username: 'اسم المستخدم',
    email: 'البريد الإلكتروني',
    password: 'كلمة السر',
    passwordConfirm: 'أكّد كلمة السر',
    submitSignIn: 'ادخل',
    submitSignUp: 'أنشئ حسابي',
    noAccount: 'ليس لديك حساب بعد؟',
    hasAccount: 'مسجَّل من قبل؟',
    orGuest: 'أو تابِع بلا حساب',
    emailOptional: 'اختياري — يُستعمل فقط لاستعادة كلمة السر',
    usernameHint: 'من 3 إلى 20 محرفًا: حروف وأرقام وشرطة وشرطة سفلية.',
    passwordHint: '8 محارف على الأقل.',
    signInTitle: 'سعداء برؤيتك من جديد',
    signUpTitle: 'انضم إلى **Le Coup Parfait**',
    signInBlurb: 'استعد تصنيفك ومبارياتك وتقدّمك.',
    signUpBlurb: 'اسم مستخدم وكلمة مرور. هذا كل شيء، ومجاني إلى الأبد.',
    usernameHintLong: 'من 3 إلى 20 حرفًا: حروف وأرقام وشرطة وشرطة سفلية.',
    passwordHintLong: '8 أحرف على الأقل. الطول أهم من الرموز.',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    emailHint: 'اختياري. لاستعادة كلمة المرور فقط، ولا يُعطى لأحد.',
    emailHintNoMail:
      'اختياري وبلا فائدة حاليًا: هذا الخادم لا يرسل بريدًا بعد، فلا تُستعاد كلمة مرور ضائعة. اختر كلمة تتذكرها.',
    trySuggestion: 'جرّب «{pseudo}»',
    continueWithout: 'أو تابع دون حساب ←',
    whatAccountAdds:
      'اللعب والتعلم والألغاز والتحليل تعمل دون حساب. يضيف الحساب المسيرة والتحليلات المحفوظة وتحدي اليوم والتتابع والتقييم والسجل.',
    invitesYou: 'دعوة للعب من {pseudo}',
    pickNameAndPlay: 'اختر اسمًا وادخل المباراة. لا حاجة إلى حساب.',
    yourName: 'اسمك',
    play: 'العب',
    orSignUpBelow: 'أو أنشئ حسابًا أدناه: ينضم {pseudo} إلى قائمتك ويبقى تصنيفك من مباراة إلى أخرى.',
    gameFailed: 'تعذّر بدء المباراة.',
    serverUnreachable: 'تعذّر الوصول إلى الخادم.',
    accountsUnreachable: 'خدمة الحسابات لا تستجيب. يمكنك مواصلة اللعب من دون حساب.',
    welcome: 'مرحبًا، {pseudo}.',
    welcomeBack: 'سعداء برؤيتك من جديد، {pseudo}.',
    language: 'اللغة',
    languageHint:
      'لغة حسابك: تجدها على كل جهاز تسجّل الدخول منه. يمكنك تغييرها متى شئت في التفضيلات.',
    welcomeHint: 'تم إنشاء حسابك. بضعة إعدادات ثم تلعب.',
    skipAll: 'تخطٍّ، لاحقًا',
    nothingFinal: 'كل شيء في الإعدادات والملف الشخصي. لا شيء نهائي.',
    avatarTitle: 'هذه صورتك الرمزية',
    avatarHint: 'اختيرت عشوائيًا لتُعرف من اليوم الأول. المس غيرها إن لم تعجبك.',
    avatarYours: 'صورتك الرمزية',
    avatarPick: 'اختيار هذه الصورة',
    avatarFailed: 'تعذر التغيير.',
    levelTitle: 'ما مستواك تقريبًا؟',
    levelHint: 'يحدد هذا أول خصم مقترح. أما التقييم فتكسبه باللعب.',
    levelBeginner: 'في البداية',
    levelBeginnerHint: 'أكتشف اللعبة، أو أعرف القواعد فقط.',
    levelCasual: 'ألعب أحيانًا',
    levelCasualHint: 'مع العائلة أو الأصدقاء، بلا دراسة.',
    levelRegular: 'ألعب بانتظام',
    levelRegularHint: 'أفوز عبر الإنترنت بنحو مباراة من اثنتين.',
    levelClub: 'ألعب في نادٍ',
    levelClubHint: 'أعرف افتتاحيات وأرى التكتيكات الشائعة.',
    levelStrong: 'مستواي قوي',
    levelStrongHint: 'بتقييم رسمي أو ما يعادله عبر الإنترنت.',
    eloTitle: 'كم تقييم إيلو لديك؟',
    eloHint: 'إن كنت تعرفه، من اتحادك أو موقع آخر. يحدد أول خصم فقط.',
    eloField: 'إيلو الخاص بي',
    orPlaceYourself: 'أو قدّر مستواك',
    orYourRating: 'أو إيلو:',
    yourEloAria: 'تصنيفك إيلو',
    dontKnow: 'لا أعرف: قِسه',
    dontKnowHint: 'اثنا عشر وضعًا، ست دقائق. لا يتغير تقييمك.',
    firstOpponentBefore: 'أول خصم مقترح:',
    firstOpponentLevel: 'المستوى {niveau}',
    firstOpponentElo: 'نحو {elo} إيلو',
    firstOpponentAfter: 'تبقى المستويات كلها ({paliers}) متاحة بشريط التمرير.',
    themeTitle: 'اختر الأجواء',
    themeHint: 'يظهر التغيير فورًا. «التباين» مناسب لضوء الشمس والعيون المتعبة.',
    coachTitle: 'هل يرافقك المدرب؟',
    coachHint: 'بعد كل نقلة: قيمتها، وما كان يمكنك لعبه، ولماذا.',
    coachCommentaryHint: 'ينصح به في البداية. يُطفأ أثناء اللعب بنقرة.',
    coachVoice: 'قراءة الشرح بصوت عالٍ',
    coachVoiceHint: 'لتبقى عيناك على الرقعة. لا يعمل في الوضع الصامت.',
    notificationsTitle: 'اعرف متى يدعوك صديق',
    notificationsHint: 'تنتهي الدعوة بعد خمس دقائق: دون إشعار ستفوتك. لن نرسل شيئًا آخر.',
    notificationsOn: 'مفعّلة على هذا الجهاز.',
    notificationsEnable: 'تفعيل الإشعارات',
    notificationsRefused: 'رفضها متصفحك لهذا الموقع. يمكنك السماح بها بجانب العنوان.',
    installManualTitle: 'ضعه على شاشتك الرئيسية',
    installManualHint:
      'المس زر المشاركة في المتصفح ثم «إضافة إلى الشاشة الرئيسية». على iPhone وiPad يفعّل ذلك الإشعارات أيضًا.',
    installNoStore: 'لا شيء للتنزيل من متجر: إنه الموقع نفسه بجانب تطبيقاتك الأخرى.',
    installTitle: 'تثبيت التطبيق',
    installHint: 'أيقونة على الشاشة الرئيسية وبملء الشاشة. لا تنزيل من متجر.',
    install: 'تثبيت',
    installDone: 'تم، أو يتولى المتصفح ذلك من قائمته.',
    errors: {
      usernameTaken: 'هذا الاسم مأخوذ بالفعل.',
      invalidCredentials: 'اسم المستخدم أو كلمة السر غير صحيحة.',
      weakPassword: 'كلمة السر قصيرة جدًا (8 محارف على الأقل).',
      invalidUsername: 'اسم غير صالح: من 3 إلى 20 محرفًا أبجديًا رقميًا.',
      usernameTooShort: 'الاسم قصير جدًا: ثلاثة أحرف على الأقل.',
      usernameTooLong: 'الاسم طويل جدًا: عشرون حرفًا على الأكثر.',
      usernameCharacters:
        'لا مسافات ولا علامات في اسم المستخدم: فهو أيضًا عنوان ملفك. حروف لاتينية وأرقام وشرطة وشرطة سفلية فقط.',
      linkExpired: 'انتهت صلاحية الرابط أو لا يطابق شيئًا. اطلب رابطًا جديدًا.',
      emailTaken: 'هذا العنوان مستعمل بالفعل.',
      generic: 'حدث خلل ما. حاول مرة أخرى.',
    },
    google: {
      button: 'المتابعة عبر Google',
      or: 'أو',
      expired: 'انتهى الوقت: ابدأ من جديد بزر «المتابعة عبر Google».',
      alreadyUsed: 'حساب Google هذا مرتبط بالفعل بحساب آخر في الموقع.',
      failCancelled: 'أُلغي الدخول عبر Google.',
      failRefused: 'لم تتمكن Google من تأكيد هويتك. حاول مجددًا.',
      failUnavailable: 'الدخول عبر Google غير متاح على هذا الخادم.',
      failKnownEmail:
        'يستخدم حساب في الموقع عنوان حساب Google هذا بالفعل ولا يمكن ربطه به. ادخل باسم المستخدم.',
      chooseTitle: 'بقي اسم المستخدم فقط',
      chooseHello: 'مرحبًا {nom}!',
      chooseBlurb: 'تم التحقق من حساب Google. اختر الاسم الظاهر في المباريات والترتيب.',
      chooseSubmit: 'أنشئ حسابي',
      chooseExpired: 'انتهت صلاحية هذا التسجيل.',
      chooseRestart: 'البدء من جديد عبر Google',
      mergeTitle: 'لديك حساب بالفعل؟',
      mergeBlurb:
        'الحساب «{pseudo}» يستخدم عنوان حسابك على Google. إن كان لك فاكتب كلمة مروره: ثم يمكنك دخوله عبر Google.',
      mergeSubmit: 'الربط بحسابي',
      mergeOtherQuestion: 'ليس حسابك؟',
      mergeOtherLink: 'أنشئ حسابًا جديدًا',
      mergeWrongPassword: 'هذه ليست كلمة مرور هذا الحساب.',
      mergeDone: 'رُبط Google بحسابك {pseudo}: يمكنك الآن الدخول به.',
      link: 'ربط حسابي في Google',
      linked: 'الدخول عبر Google مفعّل',
      linkedNow: 'رُبط حسابك على Google: يمكنك الآن الدخول به.',
      linkedElsewhere: 'حساب Google هذا مرتبط بالفعل بحساب آخر في الموقع.',
      noPasswordDelete: 'أُنشئ حسابك عبر Google وليست له كلمة مرور: يكفي اسم المستخدم للتأكيد.',
    },
  },

  about: {
    licence: 'برنامج حر · AGPL-3.0',
    title: 'عن Le Coup Parfait',
    whatBefore: 'المنصة Le Coup Parfait صُنعت من أجل',
    whatStrong: 'التعلّم',
    whatAfter:
      '، لا من أجل اللعب فقط. الفرق أمر واحد: حين تخطئ، لا تعرض الأداة رقمًا فحسب، بل تقول لك ما فاتك، بالكلمات التي يستعملها لاعبو الشطرنج.',
    freeTitle: 'لماذا هو مجاني',
    free1:
      'لأن لا شيء هنا مكلف. المحرك Stockfish حر ومجاني. بيانات الافتتاحيات والألغاز ملك عام، هدية من Lichess. القطع والأصوات برخص حرة. الصوت المنطوق يأتي من نموذج حر على هذا الخادم أو من نظام تشغيلك: لا يمر أيّهما بخدمة مدفوعة.',
    free2:
      'لا تبقى إلا الاستضافة، وقد صُنع هذا التطبيق ليعمل على جهاز متواضع. فلا ميزة مدفوعة، ولا اشتراك، ولا حد يومي، ولا شيء من ذلك مخطط له لاحقًا.',
    dataTitle: 'ماذا يحدث لبياناتك',
    data1:
      'لا تتبّع، ولا إعلانات، ولا قياس للزيارات. الخطوط تأتي من هذا الخادم كي لا يذهب عنوان IP الخاص بك إلى مكان آخر. وما يخرج مع ذلك، وفقط حين تستعمله (النهايات المرسلة إلى جداول Lichess، واستيراد مبارياتك، ومساعد الذكاء الاصطناعي، والإشعارات)، تفصّله سياسة الخصوصية.',
    data2:
      'تفضيلاتك محفوظة في متصفحك. وإن أنشأت حسابًا، نحفظ اسم المستخدم وبصمة كلمة المرور وتصنيفاتك ومبارياتك وتقدّمك. البريد اختياري ولا يفيد إلا في استعادة كلمة مرور منسية. ويمكنك حذف حسابك متى شئت.',
    privacyLink: 'قراءة سياسة الخصوصية',
    howTitle: 'كيف يعمل',
    how1: 'محركان يعملان معًا. في متصفحك، تعطي نسخة WebAssembly من Stockfish رأيًا فوريًا بعد كل نقلة دون إرسال شيء إلى أي مكان. وعلى الخادم، تعمل نسخة أصلية بكامل قوتها لتحليل المباريات الكاملة.',
    how2Before: 'الشروح لا تأتي من نموذج لغوي، بل من',
    how2Strong: 'محلّل هندسي',
    how2After:
      'كُتب لهذا المشروع: يتعرّف على الرقعة إلى الشوكات والتثبيت والسيخ والبيادق السالكة والمخافر الأمامية، نحو أربعين نمطًا، ويكتب انطلاقًا منها. لذلك يمكن التحقق من كل ما يقوله على الرقعة، والوضعية نفسها تعطي دائمًا الشرح نفسه.',
    selfHostTitle: 'استضِفه بنفسك',
    selfHostBefore: 'الشيفرة برخصة AGPL. يمكنك تنزيلها وتعديلها وتشغيلها في بيتك: يكفي الأمر',
    selfHostAfter: 'وحده. وهذا هو الاستعمال المقصود: نسخة لك ولأصدقائك، دون الاعتماد على أحد.',
    numbersTitle: 'بالأرقام',
    openings: 'افتتاحيات مسمّاة',
    puzzles: 'ألغاز تكتيكية',
    lessons: 'دروس موجّهة',
    levels: 'مستويات الخصوم',
    personalities: 'شخصيات، لكلٍّ أسلوبها',
    chapters: 'فصول المسيرة',
    words: 'كلمات مشروحة ببساطة',
    tablebases: 'قطع: نهايات تُلعب بإتقان تام',
    credits: 'المساهمون ورخص الموارد المستعملة',
  },

  lesson: {
    stepOf: 'الخطوة ⁦{n} / {total}⁩',
    wrongMove: 'ليست النقلة المنتظرة. حاول ثانية.',
    cannotShow: 'لا يمكن عرض النقلة هنا.',
    notFound: 'الدرس غير موجود',
    notFoundHint: 'هذا الدرس غير موجود أو تغيّر اسمه.',
    backToCurriculum: 'العودة إلى البرنامج',
    yourTurn: 'دورك.',
    coach: 'المدرب',
    muteCoach: 'كتم صوت المدرب',
    unmuteCoach: 'تشغيل صوت المدرب',
    replay: 'الاستماع ثانية',
    previous: 'السابق',
    nextLesson: 'الدرس التالي',
    replayStep: 'إعادة هذه الخطوة',
    trapBrief: 'قبل أن تبدأ',
    trapOpening: 'الافتتاحية',
    trapSide: 'لونك',
    trapSideWhite: 'تلعب بالأبيض',
    trapSideBlack: 'تلعب بالأسود',
    trapRisk: 'إن لم يقع في الفخ',
    trapTheme: 'النمط',
    trapLength: '{minutes} د · {steps} خطوات',
    trapDiscover: 'اكتشف',
    trapDiscoverHint: 'يشرح المدرب كل نقلة',
    trapResume: 'تابِع',
    trapResumeHint: 'أنت في الخطوة {n}',
    trapRevise: 'مراجعة',
    trapReviseHint: 'إعادة الخط دون مساعدة',
    trapVerified: 'خط متحقق منه نقلة نقلة',
    trapBackToBrief: 'العودة إلى الملخص',
    revisionBadge: 'مراجعة',
    revisionSilent: 'المدرب صامت. العب الخط من الذاكرة.',
    revisionWatch: 'انظر: هذه النقلة تُلعب وحدها.',
  },

  lessonNew: {
    appendixHeading: 'ملحق',
    appendixInline: 'ملحق',
  },

  lessonExtra: {
    theMoveWas: 'كانت النقلة ⁦{coup}⁩. العبها للمتابعة.',
    showMe: 'أرِني',
    finish: 'إنهاء',
    carryOn: 'متابعة',
  },

  arena: {
    soloTitle: 'بطولة ضد الحاسوب',
    howMany: 'عدد الخصوم',
    opponentsCount: 'الخصوم: {n}',
    gamesToPlay: '{n} مباريات للعب',
    theirStrength: 'قوتهم',
    level: 'المستوى',
    randomRange: 'يُختار الخصوم بين نحو {min} و{max} Elo.',
    sameStrength: 'كل الخصوم نحو {elo} Elo.',
    opponentMissing: 'الخصم غير موجود.',
    roundOf: 'الجولة {n} من {total}',
    rankOf: 'المركز {rang} من {total}. النقاط: {points}.',
    rankOfOne: 'المركز {rang} من {total}. النقاط: {points}.',
    newTournament: 'بطولة جديدة',
    standings: 'الترتيب',
    eloGamesPlayed: '{elo} Elo · المباريات: {n}',
    eloOneGamePlayed: '{elo} Elo · المباريات: {n}',
    yourRound: 'الجولة {n} · مباراتك',
    youPlay: '{elo} Elo · لونك: {couleur}',
    round: 'الجولة {n}',
    back: '→ العودة إلى البطولات',
    onlyHuman: 'أنت الإنسان الوحيد. تواجه كل خصم مرة والترتيب بالنقاط.',
    levelHint: 'المستوى مرجع: في الوضع العشوائي يُختار الخصوم حوله.',
    variedStrengths: 'قوى متنوعة',
    sameLevel: 'الجميع في المستوى نفسه',
    aroundLevel: 'حول المستوى',
    composeField: 'تكوين المشاركين',
    recompose: 'أعد تكوين المشاركين.',
    yourTournament: 'بطولتك',
    youWin: 'فزت بالبطولة.',
    tryStronger: 'عد مع خصوم أقوى: هكذا يكون التعلم.',
    fullStandings: 'الترتيب الكامل في الأسفل، مباراة مباراة.',
    abandon: 'الانسحاب من هذه البطولة',
    playThisGame: 'العب هذه المباراة',
    results: 'النتائج',
    simulatedTitle: 'نتيجة بالقرعة حسب فارق التصنيف؛ لم تُلعب المباراة.',
    simulated: 'محاكاة',
  },

  studies: {
    noChapterShort: 'لا فصول',
    defaultChapterTitle: 'الفصل {n}',
    title: 'دراساتي',
    hint: 'احفظ وضعيات مشروحة: افتتاحياتك، ومباراة تريد فهمها، وموضوع نهاية.',
    needsAccount: 'الدراسات تحتاج إلى حساب',
    needsAccountHint: 'الدراسة ملكك ويجب أن تجدها في المرة القادمة: لا بد من معرفة صاحبها.',
    createFailed: 'تعذر الإنشاء.',
    newTitlePlaceholder: 'عنوان الدراسة: «دفاعي ضد ⁦1.e4⁩»',
    newTitleAria: 'عنوان الدراسة الجديدة',
    create: 'إنشاء',
    empty: 'لا دراسات بعد. ابدأ بالأنفع: الافتتاحية التي تلعبها ولا تفهمها بعد.',
    chapters: 'الفصول: {n}',
    oneChapter: 'الفصول: {n}',
    updatedOn: ' · آخر تحديث: ',
    shareable: 'متاحة برابط',
    private: 'خاصة',
    shareableShort: 'مشتركة',
    linkCopied: 'نُسخ الرابط.',
    linkCopiedHint: 'من يفتح الرابط يمكنه الآن رؤية الدراسة.',
    copyRefused: 'رُفض النسخ.',
    copyRefusedHint: 'حدد العنوان يدويًا.',
    notFound: 'الدراسة غير موجودة',
    notFoundHint: 'غير موجودة، أو لم يشاركها صاحبها.',
    noMoveYet: 'لا نقلات بعد.',
    noNoteOnMove: 'لا ملاحظة على هذه النقلة.',
    copiedShort: 'تم نسخ الرابط',
    share: 'مشاركة',
    playMoves: 'العب على الرقعة: تُضاف النقلات إلى الفصل.',
    browseMoves: 'تصفح نقلات الفصل.',
    addChapter: 'أضف فصلًا للبدء: وضعية وما يليها.',
    noChapter: 'لا فصول في هذه الدراسة بعد.',
    commentedMove: 'على هذه النقلة ملاحظة',
    noteOnStart: 'ملاحظة على الوضعية الأولى',
    noteOnMove: 'ملاحظة على هذه النقلة',
    notePlaceholder: 'لماذا هذه النقلة؟ ماذا تُعد؟',
    noteAria: 'ملاحظة النقلة',
    deleteChapter: 'حذف هذا الفصل',
  },

  reset: {
    incompleteLink: 'رابط ناقص',
    incompleteLinkHint: 'افتح الرابط كما يظهر في الرسالة تمامًا، دون إعادة كتابته.',
    askNewLink: 'اطلب رابطًا جديدًا',
    title: 'كلمة مرور جديدة',
    rule: 'ثمانية أحرف على الأقل. هذه هي القاعدة الوحيدة.',
    newPassword: 'كلمة مرور جديدة',
    repeat: 'أعد كتابتها',
    mismatch: 'كلمتا المرور غير متطابقتين.',
    failed: 'فشلت إعادة التعيين.',
    changed: 'تغيّرت كلمة المرور.',
    changedHint: 'سجّل الدخول بالجديدة.',
    serverUnreachable: 'تعذّر الوصول إلى الخادم.',
    sessionsClosed:
      'ستُغلق كل الجلسات المفتوحة، حتى على الأجهزة الأخرى. سيلزمك تسجيل الدخول من جديد في كل مكان.',
    saving: 'جارٍ الحفظ…',
    submit: 'غيّر كلمة المرور',
  },

  tournament: {
    streakDoubled: '{n} انتصارات متتالية: النقاط مضاعفة',
    notFound: 'الساحة غير موجودة',
    arenaLine: '{cadence} · ساحة {duree} دقيقة · {debut}',
    notFoundHint: 'غير موجودة، أو أن العنوان ناقص.',
    allArenas: 'كل الساحات',
    nobodyRegistered: 'لم يسجّل أحد بعد.',
    over: 'انتهت الساحة. الترتيب نهائي.',
    signIn: 'تسجيل الدخول',
    signInAfter: '— للمشاركة. يمكنك متابعة الترتيب دون حساب.',
    started: 'بدأت الساحة: يمكنك الانضمام واللعب من الجولة التالية.',
    startsAt: 'تبدأ الساعة {heure}.',
    gameRunning: 'مباراتك جارية: سننقلك إليها.',
    inQueue: 'في الانتظار. ستلعب فور توفر خصم.',
    registered: 'تم التسجيل. تبدأ الساحة في الموعد.',
    takeABreak: 'خذ استراحة',
    paused: 'متوقف مؤقتًا. نقاطك محفوظة.',
    scoring:
      'نقطتان للفوز وواحدة للتعادل. من الفوز الثاني المتتالي تتضاعف النقاط: لذلك تبقى الساحة مفتوحة حتى النهاية.',
  },

  watch: {
    freeSeatName: 'مقعد شاغر',
    versusWord: 'ضد',
    yourFriend: 'صديقك',
    join: 'انضمام',
    spectators: 'المشاهدون: {n}',
    spectatorsOne: 'المشاهدون: {n}',
    secondsAgo: 'قبل {n} ث',
    minutesAgo: 'قبل {n} د',
    intro: 'المباريات الجارية، والتي تبحث عن خصم، وما يلعبه أصدقاؤك ضد الحاسوب.',
    backToLiveOne: 'العودة إلى المباشر: متأخر {n} نقلات',
    backToLiveMany: 'العودة إلى المباشر: متأخر {n} نقلات',
    noEval: 'لا يظهر تقييم أثناء اللعب: {raison} يأتي الملخص في النهاية.',
    noEvalReason: 'سيكون ذلك وسيلة لهمس النقلة عبر المحادثة.',
    serverDown: 'خادم اللعب غير متاح',
    serverDownHint: 'لا يمكن معرفة من يلعب. تحقق من عمل خادم المباريات.',
    noFriendPlaying: 'لا أحد من أصدقائك يلعب الآن',
    noFriendPlayingHint: 'حين يبدأ أحد الأصدقاء مباراة ستظهر هنا ويمكنك متابعتها نقلة نقلة.',
    seeAllGames: 'عرض كل المباريات',
    nobodyPlaying: 'لا أحد يلعب الآن',
    nobodyPlayingHint: 'ستظهر المباريات التي بدأت هنا ويمكنك متابعتها نقلة نقلة.',
    freeSeat: ' · مقعد شاغر',
    rated: ' · مقيّمة',
    gameGone:
      'ربما انتهت المباراة أو مضى عليها أكثر من عشرين دقيقة. لا تظهر هنا إلا مباريات أصدقائك الحديثة.',
    notPlaying: '{pseudo} لا يلعب الآن',
    youAreWatching: 'تشاهد مباراة',
    seeWhoPlays: 'شاهد من يلعب',
    readOnly: '. للمشاهدة فقط: لا يمكنك اللعب بدلًا من غيرك.',
  },

  entetes: {
    tournois: 'ضد الحاسوب فورًا، أو في ساحة مع المتصلين الآن.',
  },

  tools: {
    clockBlurb:
      'ساعتان وزيادة زمنية، وكل لاعب يلمس جهته بعد نقلته. ومع رقعة إلكترونية تدوّن المباراة.',
  },

  community: {
    title: 'المجتمع',
    leaderboardBlurb: 'من يلعب هنا وبأي مستوى. لكل نظام وقت ترتيبه، والألغاز تُحسب وحدها.',
    statsBlurb:
      'ما تقوله مبارياتك عن لعبك: أضعف افتتاح لديك، ونظام الوقت الذي يناسبك، والساعة التي يسوء فيها لعبك.',
    intro: 'اللاعبون الآخرون وما تفعله معهم: تقارن نفسك، وتلتقون، وترى ما تقوله مبارياتك عن لعبك.',
  },

  misc: {
    collapse: 'طيّ',
    readMore: 'اقرأ المزيد',
    searchGlossary: 'ابحث عن كلمة أو فكرة في التعريفات…',
    searchGlossaryAria: 'ابحث في المسرد',
    alsoIn: 'أيضًا في {rubrique}',
    glossaryNotOurWord: 'لا نستخدم هنا كلمة «{mot}». ما تبحث عنه اسمه {termes}.',
    glossaryNoMatch: 'لا يوجد مصطلح يطابق «{mot}».',
    loading3d: 'جارٍ تحميل ‏3D…',
    exitFullscreen: 'الخروج من ملء الشاشة',
    fullscreen: 'ملء الشاشة',
    dailyQuest: 'مهمة يومية',
    allQuestsDone: 'اكتملت كل مهمات اليوم. تصل التالية عند منتصف الليل.',
    seeMyDay: 'عرض يومي',
    backToQuests: 'العودة إلى المهام',
    opponentThinking: 'خصمك يفكّر…',
    yourTurn: 'دورك',
    whiteToMove: 'الدور للأبيض',
    blackToMove: 'الدور للأسود',
    noRecentGame: 'لا توجد مباراة عادية حديثة في هذا الحساب.',
    fetchFailed: 'تعذّر جلبها.',
    readingPublic: 'جارٍ قراءة المباريات العامة…',
    notSaved: 'هذه المباريات لا تُحفظ: تختفي عند مغادرة الصفحة.',
    wonShort: 'فوز',
    noResult: 'بلا نتيجة',
    seeAtSource: 'عرض المباراة في موقعها الأصلي',
    stopReading: 'أوقف القراءة',
    listenDefinitionOf: 'استمع إلى تعريف «{quoi}»',
    listenDefinition: 'استمع إلى التعريف',
    threeD: {
      unavailable: 'العرض ثلاثي الأبعاد غير متاح هنا',
      interrupted: 'انقطع العرض ثلاثي الأبعاد',
    },
    yourAccountsElsewhere: 'حساباتك في مواقع أخرى',
    accountsElsewhereHint:
      'يعثر التحليل على مبارياتك في Chess.com وLichess من اسم المستخدم. يكفي تسجيله هنا مرة واحدة.',
    chesscomHandle: 'اسمك على Chess.com',
    lichessHandle: 'اسم المستخدم في Lichess',
    analyseOneOfThese: 'حلّل إحدى هذه المباريات',
    challengeExpired: 'انتهت مهلة التحدي.',
    busyPlaying: 'أنت في مباراة: قبول التحدي يخرجك منها.',
    careerSuffix: 'المسيرة',
    nothingYet: 'لا شيء بعد. الدرس الأول يمنح {n}.',
    whereTheyComeFrom: 'من أين جاءت',
    undetailed: 'دون تفصيل',
    footer: '‏Le Coup Parfait: برنامج حر برخصة AGPL-3.0. بلا إعلانات، بلا تتبّع، بلا بيع للبيانات.',
    wholeSection: 'القسم كله بحجم كبير',
  },

  quests: {
    column: 'اصعد المربعات الثمانية',
    left: 'المهام المتبقية اليوم: {n}.',
    leftOne: 'المهام المتبقية اليوم: {n}.',
    doneToast: 'النقاط: ⁦+{xp}⁩',
    doneToastStreak: 'النقاط: ⁦+{xp}⁩ · السلسلة: {jours}',
    daily: 'حلّ تحدي اليوم',
    dailyAction: 'ابحث عن النقلة',
    play: 'العب مباراة',
    win: 'اربح مباراة',
    threePuzzles: 'حلّ 3 ألغاز متتالية',
    threePuzzlesDetail: 'ثلاثة محلولة في اليوم',
    solvePuzzles: 'حلّ الألغاز',
  },

  last: {
    inProgress: '{n} قيد اللعب',
    hide: 'طيّ',
    lastMoveSecondsAgo: 'آخر نقلة قبل {n} ث',
    lastMoveMinutesAgo: 'آخر نقلة قبل {n} د',
    readMore: 'اقرأ المزيد',
    wholeSection: 'القسم كله بحجم كبير',
    installTitle: 'تثبيت Le Coup Parfait',
    installIos:
      'المس زر المشاركة ثم «إضافة إلى الشاشة الرئيسية». هذا ما يتيح الإشعارات أيضًا على iPhone.',
    installBlurb: 'أيقونة على شاشتك الرئيسية، بملء الشاشة. دون أي متجر.',
    notifyTitle: 'اعرف متى يدعوك صديق',
    notifyBlurb: 'تنتهي الدعوة بعد خمس دقائق. لن يصلك شيء آخر، ويمكن إيقافها بنقرة واحدة.',
    later: 'لاحقًا',
    askWhatToSee: 'ماذا كان ينبغي أن أرى؟',
    askWhatThreatens: 'بمَ يهدد خصمي الآن؟',
    askThePlan: 'ما الخطة من هنا؟',
    askWhatToWatch: 'ممَّ يجب أن أحذر؟',
    muteCoach: 'كتم صوت المدرب',
    unmuteCoach: 'تشغيل صوت المدرب',
    seatKept:
      'يبقى مكانك محفوظًا ما دام الخصم لا ينتظر أمام الرقعة. إن كان ينتظر، تُخسر المباراة بعد مرور نصف الوقت.',
    clickOn: 'انقر على',
    train: 'تدرّب',
    board: 'الرقعة',
    pointsCount: 'النقاط: {n}',
    careerWord: 'المسيرة',
    careerSuffix2: 'نقاط المسيرة',
    deadLink: 'هذا الرابط لا يؤدي إلى أي مكان',
    deadLinkHint: 'ربما توقفت مشاركة التحليل، أو أن الرابط ناقص.',
    howRatingWorks: 'كيف يُحسب هذا التصنيف',
    seeThePage: 'عرض الصفحة',
    confirming: 'جارٍ التأكيد…',
    beforeYouPlay: 'قبل أن تلعب',
    tenSeconds: 'عشر ثوانٍ، بهذا الترتيب.',
    theirTurn: 'الدور للخصم: فرصة لتلقي نظرة شاملة.',
    whatEachLooksAt: 'ما الذي ينظر إليه كل سؤال',
    whyThisMove: 'لماذا هذه النقلة؟',
    replayMove: 'إعادة النقلة',
    ratedShort: ' · مقيّمة',
    nowYourFriend: 'أصبح {pseudo} من أصدقائك.',
    friendRequests: 'طلبات الصداقة: {n}',
    youCanChallenge: 'يمكنك تحدّيهم.',
    oneFriendRequest: 'طلب صداقة واحد',
    online: 'متصل',
    friendsVsComputer: 'أصدقاؤك ضد الحاسوب',
    followGame: 'تابع المباراة ←',
    gameInProgress: 'مباراة جارية',
    liveGameContinues: 'مباراتك المباشرة مستمرة',
    gameGone:
      'ربما انتهت المباراة أو مضى عليها أكثر من عشرين دقيقة. لا تظهر هنا إلا مباريات أصدقائك الحديثة.',
    seeWhoPlays: 'شاهد من يلعب',
    readOnly: '. للمشاهدة فقط: لا يمكنك اللعب بدلًا من غيرك.',
  },

  mail: {
    verifySubject: 'أكّد عنوانك يا {pseudo}',
    hello: 'مرحبًا {pseudo}،',
    verifyCreated: 'حسابك جاهز: يمكنك اللعب والتعلم فورًا.',
    verifyOpenLink: 'بقي فقط تأكيد عنوانك بفتح هذا الرابط:',
    verifyValidity:
      'الرابط صالح لأربع وعشرين ساعة. يعمل حسابك من دونه، لكن عنوانك لن يساعدك حينها على استعادة كلمة المرور إذا فقدتها.',
    verifyNoTracking: 'بلا نشرة بريدية، بلا تتبّع، بلا بيع للبيانات.',
    verifyNotYou: 'إن لم تسجّل، فتجاهل هذه الرسالة.',
    signature: '‏Le Coup Parfait: برنامج حر برخصة AGPL-3.0.',
    resetSubject: 'إعادة تعيين كلمة المرور',
    resetAsked:
      'طُلبت إعادة تعيين كلمة مرور هذا الحساب. إن كان الطلب منك، فافتح هذا الرابط لاختيار كلمة جديدة:',
    resetValidity: 'الرابط صالح لساعة واحدة ويعمل مرة واحدة فقط.',
    resetNotYou:
      'إن لم تطلب شيئًا، فتجاهل هذه الرسالة: ما دام الرابط لم يُفتح، تبقى كلمة المرور كما هي.',
  },

  api: {
    deleteAccountAdmin: 'لا يمكن حذف حساب مدير من هنا.',
    deleteAccountWrongName: 'اسم المستخدم غير مطابق.',
    deleteAccountWrongPassword: 'كلمة المرور خاطئة.',
    unreadable: 'طلب غير مقروء.',
    signInRequired: 'يلزم تسجيل الدخول.',
    notFound: 'غير موجود.',
    unavailable: 'غير متاح.',
    actionFailed: 'إجراء غير ممكن.',
    saveFailed: 'تعذّر الحفظ.',
    accountNotFound: 'الحساب غير موجود.',
    passwordTooShort: 'كلمة السر قصيرة جدًا (8 محارف على الأقل).',
    gameNotFoundOrRated: 'المباراة غير موجودة أو محتسبة في التصنيف: المحتسبة لا تُمحى.',
    noMoveToAnalyse: 'لا نقلات لتحليلها.',
    gameTooLongAnalysis: 'المباراة طويلة جدًا (300 نصف نقلة كحد أقصى).',
    tooManyRequests: 'طلبات كثيرة. أعد المحاولة بعد بضع دقائق.',
    tooManyResends: 'إعادات إرسال كثيرة. أعد المحاولة بعد بضع دقائق.',
    tooManyAttempts: 'محاولات كثيرة. أعد المحاولة بعد بضع دقائق.',
    tooManyInvites: 'أُرسلت دعوات كثيرة. أعد المحاولة بعد بضع دقائق.',
    noAddressOnFile: 'لا عنوان مسجّل.',
    noMailYet: 'هذا الخادم لا يرسل البريد بعد.',
    nameAndPasswordRequired: 'اسم المستخدم وكلمة المرور مطلوبان.',
    accountsDown: 'خدمة الحسابات غير متاحة. يمكنك متابعة اللعب دون حساب.',
    leaderboardDown: 'الترتيب غير متاح مؤقتًا.',
    gameNotFound: 'لم يُعثر على المباراة.',
    notYourTurn: 'ليس دورك.',
    illegalMove: 'نقلة غير قانونية.',
    gameFinished: 'انتهت هذه المباراة.',
    gameCorrupt: 'لم تعد هذه المباراة قابلة للقراءة: نقلاتها المحفوظة تالفة.',
    gameChanged: 'تغيّرت المباراة في هذه الأثناء. أعد تحميلها قبل اللعب.',
    friendUnknownUser: 'لا أحد يحمل هذا الاسم هنا.',
    friendSelf: 'من الصعب أن تصادق نفسك.',
    friendAlready: 'أنتما على اتصال بالفعل.',
    analysisRefused: 'رفض خادم التحليل الطلب.',
    analysisTimeout: 'انتهى وقت التحليل.',
    analysisUnreachable: 'تعذّر الوصول إلى خادم التحليل. سيستمر التحليل في متصفحك بعمق أقل.',
    verifyLinkExpired: 'انتهت صلاحية الرابط. اطلب غيره من ملفك الشخصي.',
    verifyLinkUnknown: 'لا يطابق هذا الرابط شيئًا. ربما استُخدم من قبل.',
    providerRefused: 'رفض المزوّد الطلب.',
    notInYourList: 'هذا الشخص ليس في دفتر عناوينك.',
    playerNotFound: 'اللاعب غير موجود.',
    dailyUnavailable: 'تحدّي اليوم غير متاح.',
    noPuzzle: 'ستعود الألغاز قريبًا. حاول بعد قليل.',
    pickAName: 'اختر اسم مستخدم.',
    inviteMatchesNobody: 'رابط الدعوة هذا لا يخصّ أحدًا.',
    gameNotSaved: 'لم تُحفظ المباراة.',
    challengeGoneOrExpired: 'التحدّي غير موجود أو انتهت مدته.',
    challengeNotFound: 'التحدّي غير موجود.',
    chapterNotFound: 'الفصل غير موجود.',
    studyNotFound: 'الدراسة غير موجودة.',
    requestTooLarge: 'الطلب كبير جدًا.',
    invalidName: 'اسم غير صالح: حروف وأرقام وشرطات وشرطات سفلية فقط.',
    directoryDown: 'الدليل غير متاح.',
    gameServerDown: 'تعذّر الوصول إلى خادم اللعب.',
    pushFailed: 'فشل الإرسال. تحقّق من الإشعارات في إعدادات هاتفك.',
    notificationsUnconfigured: 'الإشعارات غير مضبوطة على هذا الخادم.',
    deviceNotSubscribed: 'هذا الجهاز غير مشترك.',
    gameTooLong: 'المباراة طويلة جدًا.',
    profilesDown: 'خدمة الملفات الشخصية غير متاحة.',
    puzzlesDown: 'خدمة الألغاز غير متاحة.',
    statsUnavailable: 'الإحصاءات غير متاحة.',
    tournamentNotFound: 'البطولة غير موجودة.',
    tournamentGoneOrOver: 'البطولة غير موجودة أو انتهت.',
    neuralVoiceUnavailable: 'الصوت العصبي غير متاح.',
  },

  motifs: {
    hangingPiece: {
      name: 'قطعة معلقة',
      definition: 'قطعة مهاجَمة لا يكفي الدفاع عنها: يستطيع الخصم أخذها وكسب مادة.',
    },
    fork: {
      name: 'شوكة',
      definition:
        'قطعة واحدة تهاجم هدفين أو أكثر معًا. وبما أنه لا يمكن إنقاذ إلا هدف واحد، يُكسب الآخر.',
    },
    pin: {
      name: 'تثبيت',
      definition:
        'قطعة لا تستطيع التحرك دون كشف قطعة أثمن خلفها. وإن كان الملك خلفها فلا يجوز لها التحرك أصلًا.',
    },
    skewer: {
      name: 'سيخ',
      definition: 'عكس التثبيت: القطعة الثمينة في الأمام. عليها أن تهرب، فتترك القطعة التي خلفها.',
    },
    discoveredAttack: {
      name: 'هجوم مكشوف',
      definition: 'تتحرك قطعة فتفتح خط قطعة أخرى تضرب هدفًا فجأة. تهديدان يولدان من نقلة واحدة.',
    },
    doubleCheck: {
      name: 'كش مزدوج',
      definition: 'قطعتان تعطيان الكش في اللحظة نفسها. لا يفيد أي حاجز: الملك مجبر على التحرك.',
    },
    removingTheDefender: {
      name: 'إزالة المدافع',
      definition: 'تأخذ القطعة التي تدافع عن هدف أو تطردها، فيسقط الهدف في النقلة التالية.',
    },
    overloadedPiece: {
      name: 'قطعة مثقلة',
      definition: 'قطعة واحدة تقوم وحدها بمهمتي دفاع. اشغلها من جهة تنهَر الأخرى.',
    },
    trappedPiece: {
      name: 'قطعة محاصرة',
      definition: 'قطعة مهاجَمة لم يبق لها مربع آمن: لقد ضاعت، حتى لو لم يأخذها أحد بعد.',
    },
    backRankMate: {
      name: 'مات الصف الأخير',
      definition:
        'الملك المبيّت محبوس خلف بيادقه على صفه الأخير. يصل رخ أو وزير إلى ذلك الصف فيكون المات.',
    },
    smotheredMate: {
      name: 'المات المخنوق',
      definition: 'الملك محاط تمامًا بقطعه؛ لا يستطيع إماتته حينها إلا الحصان لأنه وحده يقفز فوقها.',
    },
    mateIn1: {
      name: 'مات في نقلة',
      definition: 'نقلة واحدة تنهي المباراة.',
    },
    mateIn2: {
      name: 'مات في نقلتين',
      definition: 'مات إجباري في نقلتين مهما كان رد الخصم.',
    },
    mateIn3: {
      name: 'مات في ثلاث نقلات',
      definition: 'مات إجباري في ثلاث نقلات: لا دفاع يمنعه.',
    },
    mateThreat: {
      name: 'تهديد بالمات',
      definition: 'يأتي المات في النقلة التالية إن لم يُفعل شيء.',
    },
    sacrifice: {
      name: 'تضحية',
      definition: 'التخلي عن مادة عمدًا للحصول على شيء آخر: هجوم، خط مفتوح، ملك مكشوف.',
    },
    promotion: {
      name: 'ترقية',
      definition: 'بيدق يبلغ الصف الأخير فيتحول إلى قطعة أخرى، وغالبًا ما تكون وزيرًا.',
    },
    underPromotion: {
      name: 'ترقية دنيا',
      definition: 'الترقية إلى غير الوزير: غالبًا حصان لكش حاسم، أو رخ لتجنب الخنق.',
    },
    enPassant: {
      name: 'الأخذ بالتجاوز',
      definition:
        'بيدق تقدم مربعين يمكن لبيدق خصم أن يأخذه كأنه تقدم مربعًا واحدًا، وذلك في النقلة التالية مباشرة فقط.',
    },
    passedPawn: {
      name: 'بيدق سالك',
      definition:
        'بيدق لا يستطيع أي بيدق خصم إيقافه، لا على عموده ولا على العمودين المجاورين. في النهاية يساوي وزنه ذهبًا.',
    },
    protectedPassedPawn: {
      name: 'بيدق سالك محمي',
      definition: 'بيدق سالك يسنده بيدق آخر: لا يستطيع الخصم حتى سدّ طريقه بملكه دون أن يخسر.',
    },
    isolatedPawn: {
      name: 'بيدق معزول',
      definition: 'بيدق بلا جار على العمودين المجاورين: لا بيدق يحميه، فلا بد من قطعة تفعل ذلك.',
    },
    doubledPawns: {
      name: 'بيدقان مزدوجان',
      definition: 'بيدقان على العمود نفسه: يعيق أحدهما الآخر، ويتقدمان بصعوبة ويدافعان أقل.',
    },
    backwardPawn: {
      name: 'بيدق متأخر',
      definition: 'بيدق تخلّف فلم يعد جاراه يسندانه، والمربع الذي أمامه يسيطر عليه الخصم.',
    },
    outpost: {
      name: 'مخفر أمامي',
      definition: 'مربع متقدم يحميه بيدق ولا يستطيع أي بيدق خصم مهاجمته. الحصان فيه يكاد لا يُمس.',
    },
    bishopPair: {
      name: 'زوج الفيلين',
      definition:
        'أن تملك الفيلين وخصمك فيل واحد: يغطيان كل المربعات ويصبحان مرعبين في وضعية مفتوحة.',
    },
    badBishop: {
      name: 'فيل سيئ',
      definition: 'فيل تسدّ عليه بيادقه الطريق، وكلها على مربعات لونه.',
    },
    openFile: {
      name: 'عمود مفتوح',
      definition: 'عمود لا بيدق عليه إطلاقًا: الطريق السريع للأرخاخ، ومنه تدخل معسكر الخصم.',
    },
    semiOpenFile: {
      name: 'عمود نصف مفتوح',
      definition: 'عمود لا بيدق لك عليه وفيه بيدق خصم: هدف للهجوم.',
    },
    seventhRank: {
      name: 'الرخ على الصف السابع',
      definition:
        'رخ على الصف السابع (الثاني للأسود) يلتهم البيادق ويحبس الملك. ورخان هناك يفوزان كثيرًا وحدهما.',
    },
    exposedKing: {
      name: 'ملك مكشوف',
      definition: 'ملك بلا درع من البيادق، حوله مربعات يسيطر عليها الخصم: الهجوم قادم.',
    },
    kingSafety: {
      name: 'أمان الملك',
      definition: 'ملك مبيّت تحميه بيادقه، بعيد عن كل خط مفتوح.',
    },
    development: {
      name: 'تأخر في التطوير',
      definition: 'قطع ما زالت على مربعاتها الأولى. ينبغي لكل نقلة في الافتتاح أن تُخرج قطعة جديدة.',
    },
    centreControl: {
      name: 'السيطرة على الوسط',
      definition:
        'المربعات الأربعة في الوسط: من يمسكها يقود المباراة، لأن القطع تشعّ منها في كل اتجاه.',
    },
    oppositeCastling: {
      name: 'تبييتان متعاكسان',
      definition:
        'بيّت الملكان في جهتين مختلفتين: يستطيع كل طرف أن يرمي بيادقه على ملك الآخر دون كشف ملكه. تصبح المباريات حادة جدًا.',
    },
    fianchetto: {
      name: 'فيانكيتو',
      definition: 'فيل مطوّر على b2/g2 (أو b7/g7) خلف بيدق متقدم، يجتاح القطر الطويل.',
    },
    opposition: {
      name: 'المواجهة',
      definition:
        'في نهايات الملك والبيادق يتقابل الملكان وبينهما مربع واحد. من ليس عليه الدور يكسب الأرض، وكثيرًا ما يحسم ذلك المباراة كلها.',
    },
    rookBehindPasser: {
      name: 'الرخ خلف البيدق السالك',
      definition: 'قاعدة تاراش: مكان الرخ خلف البيادق السالكة، بيادقك لدفعها وبيادق خصمك لإيقافها.',
    },
    wrongBishop: {
      name: 'فيل ذو لون خاطئ',
      definition:
        'مع بيدق على العمود a أو h وفيل لا يسيطر على مربع الترقية، تكون النهاية تعادلًا حتى مع بيدق إضافي.',
    },
    kingActivity: {
      name: 'ملك نشط',
      definition: 'في النهاية يصبح الملك قطعة هجومية. ووضعه في الوسط يساوي كثيرًا أكثر من بيدق.',
    },
    zugzwang: {
      name: 'تسوغتسفانغ',
      definition:
        'أن تُجبر على اللعب وكل نقلة تُفسد وضعيتك. لو جاز لك أن تمرر الدور لنجوت، لكن ذلك ممنوع.',
    },
    blockade: {
      name: 'الحصار',
      definition: 'وضع قطعة أمام بيدق سالك للخصم مباشرة لإيقافه. والحصان أفضل من يفعل ذلك.',
    },
    spaceAdvantage: {
      name: 'أفضلية المساحة',
      definition: 'أن تسيطر على مربعات أكثر من خصمك: قطعه تتزاحم، وقطعك تناور بحرية.',
    },
    xRayAttack: {
      name: 'هجوم الأشعة السينية',
      definition: 'قطعة بعيدة المدى تعمل من خلال قطعة أخرى: التهديد موجود قبل أن يُفتح الخط.',
    },
  },

  qualites: {
    brilliant: {
      label: 'رائعة',
      description: 'تضحية سليمة: تعطي مادة وتردها الوضعية أضعافًا.',
    },
    great: {
      label: 'النقلة الوحيدة',
      description: 'النقلة الوحيدة الصامدة: غيرها كان يفقد جزءًا من الأفضلية.',
    },
    best: {
      label: 'أفضل نقلة',
      description: 'الخيار الأول للمحرك.',
    },
    excellent: {
      label: 'ممتازة',
      description: 'بجودة الأفضل، بفارق لا يُلحظ.',
    },
    good: {
      label: 'نقلة جيدة',
      description: 'نقلة سليمة لا تكلف شيئًا يُذكر.',
    },
    book: {
      label: 'نقلة نظرية',
      description: 'نقلة من نظرية الافتتاحيات، تُلعب منذ زمن طويل.',
    },
    forced: {
      label: 'نقلة إجبارية',
      description: 'النقلة القانونية الوحيدة: لم يكن هناك خيار.',
    },
    inaccuracy: {
      label: 'عدم دقّة',
      description: 'تُلعب لكنها أضعف: يضيع جزء من الأفضلية.',
    },
    mistake: {
      label: 'خطأ',
      description: 'خطأ واضح: يتغير التقييم بوضوح.',
    },
    blunder: {
      label: 'خطأ فادح',
      description: 'مادة ضائعة أو وضعية أفسدتها نقلة واحدة.',
    },
    miss: {
      label: 'فرصة ضائعة',
      description: 'فرصة ضائعة: كان الفوز أو المات في المتناول.',
    },
  },

  bots: {
    novice: {
      devise: 'هل يمكنني أخذ هذه؟',
      contre:
        'اترك له قطعة تستردها في النقلة التالية: يبتلع الطعم في كل مرة تقريبًا. وطوّر قطعك بينما يجمع، فهذا بالضبط ما ينساه.',
      lore1:
        'أول منحوتة في السلسلة، والوحيدة التي لم يُعد العمل عليها. ما زالت آثار الإزميل على خشب الزيزفون، والأذنان أكبر من العنق، والكل مائل إلى الأمام. لم يصحح النحات شيئًا: من هذا الاختلال تأتي هيئة الراغب في التقدم.',
      lore2:
        'على الرقعة تجد من يرى قطعة فيأخذها. لا طمعًا بل ثقةً. لم يتعلم بعد أن القطعة قد توضع هناك عمدًا. هو خصم مبارياتك الأولى، وسيتعلم معك في الوقت نفسه.',
      name: 'بيب',
      blurb: 'يتعلم إلى جانبك. يحب أخذ القطع حتى حين لا ينبغي.',
    },
    prudent: {
      devise: 'تفضل أنت أولًا.',
      contre:
        'لا تعطه التبادلات التي ينتظرها: احتفظ بقطعك، وخذ المساحة، وافتح جبهة ثانية. صلابته تدوم ما دام لديه مكان واحد يدافع عنه.',
      lore1:
        'نُحت من كتلة غرانيت رمادية مزرقة قضت الشتاء في الخارج، ولم يُنزع الطحلب العالق في تجاويفها. الصفائح الحديدية المثبتة على العنق لم تنفع يومًا: لم يصل شيء إلى ذلك الحد.',
      lore2:
        'يبيّت مبكرًا، ويبادل كلما عُرض عليه، ويرفض كل ما يشبه المخاطرة. لا تخسر أمام السور بتركيبة، بل من الإرهاق، بعد أربعين نقلة تبحث فيها عن ثغرة لم تكن موجودة.',
      name: 'السور',
      blurb: 'صلب وصبور. يبيّت مبكرًا، ويبادل بسرور، ولا يخاطر.',
    },
    fonceur: {
      devise: 'سنرى لاحقًا.',
      contre:
        'لا تتراجع أمام البيادق المتقدمة: كل بيدق دُفع لن يعود للدفاع. بادل مهاجميه، وأمسك الوسط، فيصبح هجومه صفًا من نقاط الضعف.',
      lore1:
        'صُبّ ساخنًا جدًا وبُرّد سريعًا جدًا. تشقق البرونز وهو يتصلب، وما زال الضوء يخرج من الشقوق. احتفظ النحات بالقطعة الفاشلة: لم تملك أي قطعة لاحقة هذه الحركة، أذنان إلى الخلف، ومنخران متسعان، وقد انطلق.',
      lore2:
        'يدفع بيادقه نحو ملكك دون أن يسأل عما يتركه خلفه. ينجح ذلك كثيرًا، لأن الهجوم السريع قلما يجد دفاعًا جاهزًا. وحين لا ينجح، لا تبقى له وضعية.',
      name: 'الجمر',
      blurb: 'يهاجم أولًا ويفكر لاحقًا. يدفع بيادقه نحو ملكك دون أن يلتفت.',
    },
    tacticien: {
      devise: 'هل رأيت ما تركته للتو؟',
      contre:
        'يكفيك انضباط واحد: بعد كل نقلة منه، انظر ما المعلق وما الذي يستهدف ماذا. هو لا يصنع الشقوق، بل يلتقطها.',
      lore1:
        'بلور مصنفر مقطوع بأوجه نظيفة. شق واحد يعبر العنق كله: حدث في القالب ولم يكن مخططًا، وهو أول ما تنظر إليه.',
      lore2:
        'لا يحاول تحسين مواقع قطعه، بل ينتظر. قطعة بلا دفاع، قطعتان على القطر نفسه، ملك تحرك مرة زائدة: يجدها، ويجدها قبلك. أمام وضعية سليمة ليس لديه ما يقوله، فهو يتغذى على الفوضى.',
      name: 'البرق',
      blurb: 'يرى التركيبات في كل مكان. اترك قطعة معلقة وستندم.',
    },
    positionnel: {
      devise: 'لا داعي للعجلة.',
      contre:
        'لا تدعه يرتب بهدوء. خذ المساحة مبكرًا، واصنع اختلالًا قبل أن ينهي تطويره: يلعب بشكل سيئ في الوضعيات التي لا يمكن ترتيبها.',
      lore1:
        'نحاس معتّق وخشب ورد داكن، رُكّبا على خيط الشاقول. نُقشت وردة الرياح على جانب العنق، وتشير إلى جهة لا يتبعها شيء في المنحوتة. إنه أداة لا مسافر.',
      lore2:
        'لن يهاجمك. سيحسّن قطعة، ثم أخرى، ثم يأخذ مربعًا لم تفهم فائدته. بعد ثلاثين نقلة ستبحث عن نقلة تلعبها فلا تجدها.',
      name: 'البوصلة',
      blurb: 'يلعب ببطء، ويحسّن قطعه واحدة واحدة، ويخنقك دون أن تنتبه.',
    },
    gambiteur: {
      devise: 'هيا، خذها.',
      contre:
        'يمكنك القبول بشرط واحد: أعد المادة حالما تبدأ بتكليفك زمنًا. بيدق إضافي لا يساوي شيئًا أمام ثلاث قطع مطورة وعمود مفتوح نحو ملكك.',
      lore1:
        'راتنج مدخّن صُبّ مرتين: الحدود مزدوجة، واللون ينزاح قليلًا، ومؤخرة العنق تذوب في الهواء. لم يستطع أحد أن يحدد أين تنتهي القطعة بالضبط، ولا حتى القص الآلي.',
      lore2:
        'يعرض بيدقًا في الافتتاح، وأحيانًا قطعة. ليس كرمًا: ما يشتريه خطوط مفتوحة ونقلتان من الزمن، وهو يعرف ما يفعل بهما. الرفض هو الخيار الصحيح غالبًا، لكنه نادرًا ما يُختار.',
      name: 'السراب',
      blurb: 'يعرض مادة في الافتتاح لفتح الخطوط. اقبل على مسؤوليتك.',
    },
    machine: {
      devise: 'لا شيء يُضاف.',
      contre:
        'لا عيب في أسلوبه تستغله، وهذا هو المقصود: خفّض المستوى إن أردت الفوز، وأبقه في الأعلى إن أردت معرفة موقعك. الخسارة أمام العرّاف لا تقول شيئًا عنك.',
      lore1:
        'سبج مصقول بلا عروق ولا أثر أداة. الوحيد في السلسلة الذي ينظر إلى الأمام مباشرة، والوحيد المتناظر تمامًا: لا زاوية تُظهره أجمل من أخرى.',
      lore2:
        'لا تحيّز ولا تفضيل ولا أيام سيئة. يلعب أفضل نقلة يجدها المحرك، لا أكثر ولا أقل، ويلعبها ضدك كما يلعبها ضد أي أحد. الستة الآخرون كُبحوا ليشبهوك قليلًا. أما هذا فلا.',
      name: 'العرّاف',
      blurb: 'بلا أسلوب وبلا رحمة. أفضل نقلة في كل مرة. حظًا طيبًا.',
    },
  },

  niveaux: {
    debutant: 'مبتدئ',
    apprenti: 'متدرّب',
    club: 'نادٍ',
    confirme: 'متقدّم',
    fort: 'قوي',
    expert: 'خبير',
  },

  rangs: {
    poulain: 'مُهر',
    cavale: 'جواد',
    eclaireur: 'كشّاف',
    francTireur: 'قنّاص',
    stratege: 'استراتيجي',
    maitre: 'سيّد الجواد',
  },

  axes: {
    capture: {
      attire: 'أخذ القطع',
      repousse: 'تفويت الأخذ',
    },
    check: {
      attire: 'إعطاء الكش',
      repousse: 'تجنّب الكش',
    },
    pawnPush: {
      attire: 'دفع البيادق',
      repousse: 'إبقاء البيادق في مكانها',
    },
    development: {
      attire: 'إخراج القطع',
      repousse: 'إهمال التطوير',
    },
    sacrifice: {
      attire: 'التضحية بالقطع',
      repousse: 'رفض كل تضحية',
    },
    quiet: {
      attire: 'لعب نقلات هادئة',
      repousse: 'عدم الهدوء أبدًا',
    },
  },

  glossaire: {
    cadence: {
      name: 'الإيقاع الزمني',
      definition:
        'الوقت المتاح لكل لاعب. يُكتب برقمين: **«3 | 2» يعني 3 دقائق في البداية، ثم ثانيتين تُضافان إلى ساعتك مع كل نقلة تلعبها**. أما الرقم الواحد، «5 دقائق»، فيعني أنه لا شيء يُستعاد: حين ينتهي الوقت تُخسر المباراة حتى مع وزير إضافي. ويحدد الإيقاع أيضًا فئة المباراة، ولكل فئة تصنيفها: بوليت دون 3 دقائق، بليتز حتى 10، رابيد حتى 60، وكلاسيكي بعد ذلك. تتحسن أسرع بكثير حين تلعب ببطء.',
    },
    increment: {
      name: 'الزيادة الزمنية',
      definition:
        'الثواني التي تعود إليك مع كل نقلة، وهي الرقم الثاني في الإيقاع. لها غاية محددة: ألا تخسر بالوقت وضعية رابحة لأنك تفتقر إلى الثواني القليلة اللازمة للنقلات البديهية في النهاية. مع زيادة ثانيتين تعيد إليك مباراة من ثلاثين نقلة دقيقة كاملة.',
    },
    roque: {
      name: 'التبييت',
      definition:
        'النقلة الوحيدة التي تحرك قطعتين معًا: يخطو الملك مربعين نحو الرخ، فيقفز الرخ فوقه. يجب ألا يكون أي منهما قد تحرك، وأن تكون المربعات بينهما فارغة، وألا يكون الملك في كش ولا يعبر مربعًا مهاجَمًا. تبييت قصير جهة الملك، وطويل جهة الوزير.',
    },
    'prise-en-passant': {
      name: 'الأخذ بالتجاوز',
      definition:
        'حين يتقدم بيدق مربعين ويقف بجانب بيدق خصم، يستطيع هذا الأخير أخذه كأنه تقدم مربعًا واحدًا. يجب أن يتم الأخذ **فورًا** في النقلة التالية وإلا ضاع الحق. إنها القاعدة التي ينساها المبتدئون أكثر من غيرها.',
    },
    promotion: {
      name: 'الترقية',
      definition:
        'البيدق الذي يبلغ الصف الأخير يتحول إلزاميًا إلى وزير أو رخ أو فيل أو حصان، كما تختار، وبصرف النظر عن القطع المأخوذة. يختار الجميع تقريبًا الوزير؛ والحصان هو الخيار الآخر الوحيد المفيد أحيانًا، لأنه وحده يتحرك كما لا يستطيع الوزير.',
    },
    'echec-et-mat': {
      name: 'كش مات',
      definition:
        'الملك مهاجَم ولا نقلة قانونية تعالج ذلك: لا يستطيع الهرب ولا أخذ المهاجم ولا وضع قطعة بينهما. تتوقف المباراة فورًا. هذا هو الهدف الوحيد للعبة، وكل ما عداه وسيلة.',
    },
    pat: {
      name: 'الخنق',
      definition:
        'من عليه الدور **ليس لديه أي نقلة قانونية**، لكن ملكه ليس في كش. المباراة تعادل مهما كان فارق المادة. إنها خيبة المبتدئ المعتادة وهو متقدم بوزير: الخنق طوق نجاة الخاسر.',
    },
    'nulle-par-repetition': {
      name: 'التعادل بالتكرار',
      definition:
        'تظهر الوضعية نفسها ثلاث مرات، والدور على اللاعب نفسه وبحقوق التبييت نفسها: المباراة تعادل. يحدث ذلك كثيرًا بالكش الدائم، حين يعطي أحد الطرفين كشًا بلا نهاية لأنه سيخسر لولا ذلك.',
    },
    'regle-des-cinquante': {
      name: 'قاعدة الخمسين نقلة',
      definition:
        'خمسون نقلة لكل طرف دون أخذ ودون تحريك بيدق: المباراة تعادل. تمنع القاعدة أن تستمر إلى الأبد نهاية لا يعرف أحد كيف يفوز بها.',
    },
    'valeur-des-pieces': {
      name: 'قيم القطع',
      definition:
        'المقياس العام: البيدق 1، الحصان والفيل 3، الرخ 5، الوزير 9. لا قيمة للملك لأنه لا يُبادل. هذه الأرقام تقريب مفيد لا حقيقة مطلقة: حصان في مكان جيد كثيرًا ما يساوي أكثر من رخ محبوس.',
    },
    'paire-de-fous': {
      name: 'زوج الفيلين',
      definition:
        'أن تملك الفيلين وخصمك فيل واحد. كل فيل لا يرى إلا لونًا واحدًا من المربعات، ومعًا يغطيان الرقعة كلها. تُقدّر الأفضلية بنحو نصف بيدق، وأكثر في وضعية مفتوحة.',
    },
    'mauvais-fou': {
      name: 'فيل سيئ',
      definition:
        'فيل تقف بيادقه على مربعات لونه. لا يستطيع حمايتها ولا تجاوزها: قطعة دُفع ثمنها ثلاث نقاط ولم تعد تساوي إلا واحدة. وفي النهاية، الفيل ذو اللون الخاطئ يجعل وضعيات متقدمة ببيدق تعادلًا.',
    },
    qualite: {
      name: 'فارق الرخ',
      definition:
        'الفرق بين رخ وقطعة خفيفة، نحو بيدقين. «كسب الفارق» يعني أخذ رخ مقابل فيل أو حصان. و«التضحية بالفارق» تُفعل عمدًا مقابل وضعية أفضل.',
    },
    'pion-passe': {
      name: 'البيدق السالك',
      definition:
        'بيدق لم يعد أي بيدق خصم قادرًا على إيقافه، لا على عموده ولا على العمودين بجانبه. يهدد بالترقية فيجبر خصمك على مراقبته. وفي النهاية كثيرًا ما يكون العامل الحاسم وحده.',
    },
    'pions-doubles': {
      name: 'بيدقان مزدوجان',
      definition:
        'بيدقان للطرف نفسه على العمود نفسه نتيجة أخذ. لا يستطيع أحدهما حماية الآخر ويتقدمان بصعوبة. العيب حقيقي لكنه قلما يكون حاسمًا، فالعمود المفتوح الذي يرافقهما كثيرًا ما يعوضه.',
    },
    'pion-isole': {
      name: 'بيدق معزول',
      definition:
        'بيدق بلا جار على العمودين المجاورين: لن يستطيع أي بيدق حمايته أبدًا. ضعف في النهاية، لكن المساحة والمربعات التي يمنحها في وسط المباراة تجعله سلاحًا لمن يجيد الهجوم.',
    },
    ouverture: {
      name: 'الافتتاح',
      definition:
        'النقلات العشر إلى الخمس عشرة الأولى، حيث تطبق ثلاثة مبادئ بدل الحساب: احتل الوسط، أخرج قطعك، ضع ملكك في أمان. للافتتاحيات أسماء لأنها تُدرس منذ قرون.',
    },
    developpement: {
      name: 'التطوير',
      definition:
        'إخراج القطع من مربعاتها الأولى إلى مربعات تفعل فيها شيئًا. القطعة الباقية في الخلف لا تُحسب وإن كانت على الرقعة. إضاعة الوقت في الافتتاح تعني اللعب بثلاث قطع ضد خمس.',
    },
    'milieu-de-partie': {
      name: 'وسط المباراة',
      definition:
        'المرحلة التي تتوقف فيها النظرية وعليك أن تجد الخطط بنفسك. فيها تقع أغلب التكتيكات، وفيها يستفيد المبتدئ أكثر من حل الألغاز.',
    },
    finale: {
      name: 'النهاية',
      definition:
        'تبقى قطع قليلة، ويتوقف الملك عن كونه هدفًا ليصبح قطعة قوية تسير نحو الوسط. تنقلب قواعد وسط المباراة: الدقة تحل محل المبادرة.',
    },
    transposition: {
      name: 'تبديل الترتيب',
      definition:
        'بلوغ وضعية معروفة بترتيب نقلات غير المعتاد. لذلك تُعرف الافتتاحية بالوضعية التي تصل إليها، لا بتسلسل النقلات أبدًا.',
    },
    evaluation: {
      name: 'التقييم',
      definition:
        'الدرجة التي يعطيها المحرك محسوبة بالبيادق: +1.0 تعني «لدى الأبيض ما يعادل بيدقًا إضافيًا». الموجب لصالح الأبيض والسالب للأسود. و«M3» تعلن ماتًا في ثلاث نقلات. ما دون نصف بيدق لا يعني شيئًا.',
    },
    centipion: {
      name: 'جزء المئة من البيدق',
      definition:
        'الوحدة الداخلية للمحركات. «متوسط خسارة 40» يعني أن كل نقلة كلفت في المتوسط أربعة أعشار بيدق مقارنة بأفضل نقلة.',
    },
    precision: {
      name: 'الدقة',
      definition:
        'نسبة مئوية تلخص المباراة: مدى قرب النقلات الملعوبة من الأفضل. تُحسب على فرص الفوز لا على التقييم الخام: خسارة بيدق في وضعية رابحة ليست كخسارته في وضعية متكافئة.',
    },
    elo: {
      name: 'Elo',
      definition:
        'تصنيف اللاعبين. الفوز على الأقوى يمنح كثيرًا، والخسارة أمام الأضعف تكلّف مثل ذلك. المبتدئ بين 400 و800 تقريبًا، ولاعب النادي نحو 1600، والأستاذ الكبير فوق 2500.',
    },
    'glicko-2': {
      name: 'Glicko-2',
      definition:
        'نسخة أدق من Elo تتابع أيضًا **عدم اليقين** في مستواك. بعد غياب طويل يتحرك التصنيف أسرع: يعرف النظام أنه يعرفك أقل. وهو المستعمل هنا.',
    },
    zugzwang: {
      name: 'تسوغتسفانغ',
      definition:
        'وضعية تُجبر فيها على اللعب وكل نقلة تزيدها سوءًا: كنت ستخسر أقل لو مررت الدور، والقواعد تمنع ذلك. شائعة في النهاية، وكثيرًا ما تكون هي آلية الفوز نفسها.',
    },
    initiative: {
      name: 'المبادرة',
      definition:
        'قيادة المباراة: أن تجبر خصمك على الرد على تهديداتك بدل تطوير تهديداته. لا تُحسب بالمادة، لكنها كثيرًا ما تتحول إلى مادة.',
    },
    tempo: {
      name: 'الزمن (تيمبو)',
      definition:
        'نقلة منظورًا إليها كوحدة زمن. «كسب زمن» يعني أن تتقدم في لعبك وتجبر خصمك على نقلة لا تقدمه، كأن تهاجم قطعة وأنت تطوّر إحدى قطعك.',
    },
  },

  paliers: {
    regles: {
      nom: 'إكمال مباراة حتى نهايتها',
      promesse:
        'تعرف كيف تتحرك القطع. ما يجعلك تخسر ليس الاستراتيجية بعد، بل قاعدة منسية أو مباراة رابحة لا تعرف كيف تنهيها.',
      leviers: {
        'les-trois-regles': {
          titre: 'القواعد الثلاث التي ينساها الجميع',
          pourquoi:
            'التبييت والأخذ بالتجاوز والترقية تحسم في هذا المستوى مباريات أكثر من كل ما عداها. من يظن الأخذ بالتجاوز مخالفًا يخسر بيدقًا ويقتنع بأن الخصم غش.',
        },
        'mater-avec-roi': {
          titre: 'الإماتة بالملك والرخ',
          pourquoi:
            'أكثر نهاية تصل إليها من دون أن تعرف كيف تفوز بها. تعادل بقاعدة الخمسين نقلة رغم كل هذا التفوق: يحدث ذلك، وعشر دقائق تمنعه.',
        },
        'mater-avec-la': {
          titre: 'الإماتة بالوزير دون خنق',
          pourquoi:
            'الخنق هو الخيبة المعتادة لمن يملك وزيرًا زائدًا. هناك طريقة واحدة لتجنبه، هي نفسها دائمًا.',
        },
        'combien-vaut-chaque': {
          titre: 'قيمة كل قطعة',
          pourquoi:
            'إعطاء رخ مقابل حصان «لأنه تبادل» يكلف بيدقين. القيم لا تُخمَّن، بل تُتعلَّم مرة واحدة.',
        },
        'reconnaitre-un-mat': {
          titre: 'رؤية الإماتة في نقلة',
          pourquoi:
            'قبل البحث عن خطة، يجب أن ترى الإماتة حين تكون أمامك. وهي أسرع ما يُتدرَّب عليه: خمسون وضعية ثم تراها العين وحدها.',
        },
      },
    },
    'pieces-en-prise': {
      nom: 'الكفّ عن إهداء القطع',
      promesse:
        'تعرف كيف تنهي مباراة وتميت الملك. ما يكلفك الآن أكثر النقاط أمر بسيط: قطعة تُترك على مربع مهدد، فتنقلب المباراة.',
      leviers: {
        'voir-ce-qui': {
          titre: 'رؤية القطع المعلقة',
          pourquoi:
            'في هذه الدرجة تحسم معظم المباريات قطعة بلا حماية، لا تركيبة. إنه رد الفعل الوحيد الذي يساوي مئات النقاط.',
        },
        'la-fourchette-de': {
          titre: 'شوكة الحصان',
          pourquoi:
            'نقلات الحصان هي أقل ما يراه المبتدئون، وهو أشد القطع عقابًا. الشوكة تحسم هنا مباراة من كل ثلاث.',
        },
        'les-quatre-mats': {
          titre: 'الإماتات الأربع التي يقع فيها الجميع',
          pourquoi:
            'الراعي والمغفل وليغال والشلن: ستقع فيها كلها في مبارياتك العشر الأولى دون أن تفهم. ومن يعرفها يصدها بلا تفكير.',
        },
        'le-mat-du': {
          titre: 'إماتة الصف الأخير',
          pourquoi:
            'ثلاثة بيادق أمام ملك مبيّت ورخ يصل إلى الصف الأخير. أكثر الإماتات شيوعًا في كل المستويات.',
        },
        'les-trois-principes': {
          titre: 'مبادئ الافتتاح الثلاثة',
          pourquoi:
            'لا نظرية: بيدق في المركز، والقطع إلى الخارج، والملك في أمان. ثلاث أفكار تكفي كي لا تكون خاسرًا عند النقلة العاشرة.',
        },
      },
    },
    'voir-ladversaire': {
      nom: 'رؤية ما يحضّره الخصم',
      promesse:
        'لم تعد تهدي القطع. ما يعيقك أنك تنظر إلى نقلاتك لا إلى نقلاته: أغلى التكتيكات هي التي لم ترها قادمة.',
      leviers: {
        'le-clouage': {
          titre: 'التثبيت',
          pourquoi:
            'القطعة أمام الملك لا تستطيع التحرك، والكل يستطيع مهاجمتها. قرب 1000 نقطة هو أكثر نمط يعانيه اللاعبون دون أن يعرفوا اسمه.',
        },
        'l-attaque-a': {
          titre: 'الهجوم المكشوف',
          pourquoi: 'نقلة تفتح خط قطعة أخرى: تهديدان في واحد. لا يمكن صده إن لم تره من قبل.',
        },
        'le-memo-avant': {
          titre: 'القائمة قبل كل نقلة',
          pourquoi:
            'أربعة أسئلة في عشر ثوان: ما الذي تغيّر، ماذا يهاجم، ماذا أترك معلقًا، هل تصمد نقلتي. هذا هو الفرق القابل للقياس بين 1000 و1300.',
        },
        'le-mat-en': {
          titre: 'الإماتة في نقلتين',
          pourquoi: 'نقلتان إجباريتان إلى الأمام. تمرين يعلّم الحساب، ويفيد حتى حيث لا إماتة.',
        },
        'les-quatre-erreurs': {
          titre: 'أخطاء الافتتاح الأربعة المعتادة',
          pourquoi:
            'الوزير مبكرًا، القطعة نفسها مرتين، بيادق الأطراف، التبييت المنسي. كل عادة تكلف إيقاعًا في المباراة.',
        },
      },
    },
    'un-plan': {
      nom: 'اللعب بخطة',
      promesse:
        'ترى تكتيكات الطرفين. المشكلة في مكان آخر: حين لا يوجد ما يؤخذ لا تعرف ماذا تفعل، فتنتظر خطأ الخصم.',
      leviers: {
        'les-colonnes-ouvertes': {
          titre: 'الأعمدة المفتوحة',
          pourquoi:
            'السؤال الأول في وسط لعب هادئ: إلى أين تذهب الرخاخ؟ الجواب واحد تقريبًا دائمًا، ويُقرأ في بنية البيادق.',
        },
        'l-avant-poste': {
          titre: 'المخفر الأمامي',
          pourquoi:
            'حصان على مربع لا يهاجمه أي بيدق أثمن من رخ سيئ الموضع. أول فكرة موضعية تغيّر المباريات حقًا.',
        },
        'les-enjeux-de': {
          titre: 'ماذا يريد افتتاحك',
          pourquoi:
            'عشر نقلات من النظرية لا تفيد إن لم تعرف في الحادية عشرة عمّ تبحث. الخطة ثلاث جمل لكل افتتاح.',
        },
        'eliminer-le-defenseur': {
          titre: 'إزالة المدافع',
          pourquoi: 'التكتيك في خدمة خطة: تزيل القطعة التي تمسك كل شيء، فتنهار الوضعية وحدها.',
        },
        'la-securite-du': {
          titre: 'أمان الملكين',
          pourquoi:
            'أن تعرف متى تهاجم ملك الخصم ومتى يكون ملكك هو المهدد. الهجمات المبكرة أغلى من الهجمات الضائعة.',
        },
      },
    },
    technique: {
      nom: 'التحويل والصمود',
      promesse:
        'تلعب بخطط ولم تعد تُفاجأ. ما ينقص هو التقنية: وضعيات رابحة تنتهي بالتعادل ونهايات تُلعب بالحدس.',
      leviers: {
        'l-opposition': {
          titre: 'المواجهة',
          pourquoi:
            'الفكرة التي لا تُربح ولا تُنقذ أي نهاية بيادق من دونها. تُتعلَّم في درس واحد وتنفع العمر كله.',
        },
        'la-regle-du': {
          titre: 'قاعدة المربع',
          pourquoi: 'أن تعرف بنظرة إن كان الملك يلحق بالبيدق. تغني عن حساب ست نقلات ولا تخطئ أبدًا.',
        },
        'les-finales-objectif': {
          titre: 'نهايات بهدف معلن',
          pourquoi:
            '3568 وضعية مرتبة، بهدف محدد (الفوز أو الحفاظ على التعادل) وحاسوب يدافع بأفضل ما يمكن. أكثر تدريبات هذه الدرجة فائدة.',
        },
        'le-sacrifice-qui': {
          titre: 'التضحية المحسوبة',
          pourquoi:
            'قرب 1600 تضيع تضحيات أقل مما يُلعب منها خطأ. التمرين يعلّمك أن تتحقق قبل أن تعطي.',
        },
        'le-roi-devient': {
          titre: 'الملك يصبح قطعة',
          pourquoi:
            'في النهاية يهاجم الملك. من يتوقف عند هذه الدرجة يخفيه عادةً، ويخسر الإيقاع في كل نقلة.',
        },
      },
    },
    prophylaxie: {
      nom: 'الوقاية قبل التقدّم',
      promesse:
        'لديك التقنية والخطط. ما يفصلك عن 2200 هو أن تلعب ضد أفكار الخصم لا من أجل أفكارك فقط، وألا تخسر بعد اليوم مباراة رابحة.',
      leviers: {
        'les-enfilades-et': {
          titre: 'السيخ والهجوم بالأشعة',
          pourquoi:
            'أنماط تبقى مكلفة حتى في المستوى العالي، لأنها تعمل من خلال القطع ويصعب التحقق منها عند ضيق الوقت.',
        },
        'le-zugzwang': {
          titre: 'تسوغتسفانغ',
          pourquoi:
            'في نهايات كثيرة هو طريق الفوز الوحيد: الخصم مجبر على اللعب وكل نقلة تزيد وضعه سوءًا. يُحضَّر له ولا يُعثر عليه.',
        },
        'relire-ses-propres': {
          titre: 'إعادة قراءة مبارياتك',
          pourquoi:
            'الدروس العامة تفيد هنا قليلًا: ما بقي للتصحيح شخصي، ولا يُقرأ إلا في مكان واحد، مبارياتك أنت.',
        },
        'les-positions-ou': {
          titre: 'وضعيات كل شيء فيها محمي',
          pourquoi:
            'التضحية الموضعية والهجوم طويل الأمد: ما يبقى حين لا يوجد تكتيك. هناك تُكسب النقاط فوق 1900.',
        },
      },
    },
  },

  seances: {
    'rien-en-prise': {
      nom: 'لا تترك شيئًا معلّقًا',
      consigne: 'قبل كل نقلة، راجع قطعك: أيّها مهدَّد، وبماذا. لا تلعب حتى تجد الجواب.',
      aRegarder: 'كلما تحدّث التعليق عن قطعة معلّقة، لك أو للخصم، فالموضوع يظهر.',
    },
    fourchettes: {
      nom: 'الشوكات',
      consigne:
        'ابحث عن المربعات التي يصل منها حصان إلى قطعتين معًا، لك أو للخصم. الوزراء والبيادق تصنع الشوكات أيضًا.',
      aRegarder: 'انتبه لأزواج القطع على مربعات من اللون نفسه، بينها قفزة حصان.',
    },
    clouages: {
      nom: 'التثبيت والسيخ',
      consigne: 'ضع قطعك الثقيلة على خط قطع الخصم، ولا تصفّ قطعك أمام ملكك أو وزيرك.',
      aRegarder: 'الأقطار والأعمدة التي يقف عليها ملك الخصم ووزيره: هناك يولد التثبيت.',
    },
    couloir: {
      nom: 'الصف الأخير',
      consigne:
        'راقب الصفين الأخيرين: صف الخصم للدخول، وصفك كي لا تُحاصَر. افتح مربع هروب للملك مبكرًا.',
      aRegarder: 'بعد كل تبادل للقطع الثقيلة، اسأل من يسيطر على الصف الثامن.',
    },
    developpement: {
      nom: 'إخراج كل القطع',
      consigne:
        'بيدق في الوسط، ثم قطعة جديدة في كل نقلة حتى يخرج الجميع ويأمن الملك. لا قطعة تُلعب مرتين.',
      aRegarder:
        'عدّ قطعك المطوَّرة عند النقلة العاشرة. ثمانٍ ممتاز؛ وأربع تعني أن هذا موضوع الجلسة القادمة أيضًا.',
    },
    colonnes: {
      nom: 'الأعمدة المفتوحة',
      consigne:
        'جد العمود الخالي من البيادق وضع فيه رخًا. ثم الثاني خلف الأول، وادخل إلى الصف السابع.',
      aRegarder: 'بنية البيادق: العمود المفتوح مرسوم فيها أصلًا، ولا شيء يُحسب.',
    },
    'avant-poste': {
      nom: 'المخفر الأمامي',
      consigne:
        'ابحث عن مربع متقدم لا يستطيع أي بيدق للخصم مهاجمته، وثبّت فيه حصانًا. سيبقى حتى النهاية.',
      aRegarder: 'المربعات أمام بيادق الخصم المتخلفة، وتلك التي تخلّت عنها بنيته نهائيًا.',
    },
    'roi-expose': {
      nom: 'الهجوم على الملك',
      consigne:
        'قبل الهجوم، عدّ المهاجمين والمدافعين. ثلاثة ضد اثنين تكفي؛ واثنان ضد ثلاثة لا ينجحان أبدًا.',
      aRegarder: 'ملجأ البيادق: ما إن يُفتح مربع أمام الملك حتى يحضر الموضوع.',
    },
    'pion-passe': {
      nom: 'البيدق السالك',
      consigne: 'اصنع بيدقًا سالكًا حيث لك الأغلبية، وادفعه، وضع الرخ خلفه. أوقف بيدق الخصم بحصان.',
      aRegarder: 'ما إن يغادر الوزيران، عدّ بيادق كل جناح: الأغلبية تقول أين تلعب.',
    },
    'deux-faiblesses': {
      nom: 'مبدأ نقطتي الضعف',
      consigne:
        'ثبّت نقطة ضعف أولى، ثم افتح جبهة ثانية في الطرف الآخر. لا يستطيع الدفاع تغطيتهما معًا.',
      aRegarder: 'البيادق المعزولة والمزدوجة والمتخلفة لدى الطرفين: هذه نقاط الضعف التي تُثبَّت.',
    },
  },

  positions: {
    roque: {
      legende:
        'الأبيض يبيّت قصيرًا: يذهب الملك من e1 إلى g1، ويقفز رخ h1 فوقه ليستقر على f1. نقلة واحدة وقطعتان.',
    },
    'prise-en-passant': {
      legende:
        'تقدم البيدق الأسود للتو مربعين ليتجاوز البيدق الأبيض. يأخذه البيدق الأبيض رغم ذلك، ويستقر على المربع الذي قُفز فوقه كأنه تقدم مربعًا واحدًا.',
    },
    promotion: {
      legende:
        'يبلغ البيدق الصف الأخير ويتغير. غالبًا إلى وزير، لكن الاختيار حر، والحصان أحيانًا هو النقلة الوحيدة الرابحة.',
    },
    'echec-et-mat': {
      legende:
        'مات الصف الأخير: الملك الأسود محبوس خلف بيادقه، ويصل الرخ إلى الصف الثامن، ولا هرب ولا حاجز ولا أخذ.',
    },
    pat: {
      legende:
        'على الأسود أن يلعب وليس لديه أي نقلة قانونية، ومع ذلك ملكه ليس في كش. المباراة تعادل: الوزير الأبيض هو من حرم نفسه الفوز.',
    },
    'pion-passe': {
      legende:
        'لم يعد أي بيدق أسود قادرًا على إيقافه: لا أمامه ولا على العمودين المجاورين. طريقه إلى الترقية مفتوح، وهذا ما يجعله ثمينًا في النهاية.',
    },
    'pions-doubles': {
      legende:
        'بيدقان على العمود نفسه: لن يحمي الخلفي الأمامي أبدًا، ويتقدمان واحدًا خلف الآخر. الثمن المعتاد للأخذ نحو الوسط.',
    },
    'pion-isole': {
      legende:
        'لا بيدق صديقًا على العمودين المجاورين: لن يستطيع أحد حمايته. ستضطر قطعة إلى ذلك، والقطعة المنشغلة بالدفاع لا تفعل شيئًا آخر.',
    },
    'mauvais-fou': {
      legende:
        'يلعب الفيل على المربعات البيضاء، وبيادقه تشغل المربعات البيضاء أمامه. ينظر من خلف قضبانه: نصف الرقعة مغلق في وجهه بسبب معسكره.',
    },
    zugzwang: {
      legende:
        'لا يخسر الأسود بسبب الوضعية بل بسبب إلزامه باللعب: أي نقلة ملك تفسح الطريق للبيدق الأبيض. لو استطاع أن يمرر الدور لنجا.',
    },
    'paire-de-fous': {
      legende:
        'فيل على المربعات البيضاء وآخر على السوداء: لا يفلت منهما مربع. هذا ما يجعلهما أثمن من فيل وحصان في وضعية مفتوحة.',
    },
    fork: {
      legende:
        'قطعة واحدة وهدفان معًا: يعطي الحصان كشًا للملك ويهاجم الرخ. على الملك أن يرد، فيسقط الرخ في النقلة التالية.',
    },
    pin: {
      legende:
        'لم يعد الحصان قادرًا على التحرك: سيكشف ملكه. يبقى مكانه بلا دفاع، وتستطيع مهاجمته على مهل.',
    },
    skewer: {
      legende:
        'التثبيت معكوسًا: القطعة الثمينة في الأمام، عليها أن تخرج من الكش، فتؤخذ القطعة التي كانت تحميها خلفها.',
    },
    discoveredAttack: {
      legende:
        'يتنحى الحصان فيكشف الرخ الذي يعطي كشًا. وينتهز الفرصة ليهاجم الوزير: يجب الرد على الكش، ولا أحد ينقذ الوزير.',
    },
    doubleCheck: {
      legende:
        'قطعتان تعطيان الكش معًا. لا أخذ ولا حاجز يرد على الاثنين: على الملك أن يتحرك مهما كان الثمن.',
    },
    smotheredMate: {
      legende:
        'الملك محبوس بين قطعه، والحصان، وهو الوحيد الذي يقفز، يأتي ليميته في زاويته. لا شيء يستطيع أخذ الحصان.',
    },
    backRankMate: {
      legende:
        'البيادق الثلاثة لم تتحرك قط، ولا نافذة للملك: يصل الرخ إلى الصف فتتوقف المباراة. إنه أكثر مات شيوعًا بين المبتدئين.',
    },
    mateIn1: {
      legende:
        'نقلة واحدة وانتهى الأمر. البحث عن المات في نقلة هو التمرين الذي يعلمك أسرع من غيره رؤية المربعات التي لا يملكها ملك الخصم.',
    },
    removingTheDefender: {
      legende:
        'كان الرخ الأسود يحرس الصف الأخير: تبادله، فيستعيد الحصان بعيدًا عن المربع المهم، ويدخل الرخ الثاني. لا تستهدف الهدف بل ما يحرسه.',
    },
    hangingPiece: {
      legende:
        'يهاجم الفيل الحصان ولا أحد يحميه: يؤخذ مجانًا. إنه أول نمط يُبحث عنه، في كل نقلة، ولدى الطرفين.',
    },
    xRayAttack: {
      legende:
        'ينظر الرخان أحدهما إلى الآخر على العمود: كل ما يقف بينهما يُهاجَم من الجهتين، والهجوم «يعبر» القطعة.',
    },
    underPromotion: {
      legende:
        'الترقية إلى حصان بدل وزير: هنا لا يعطي الكش إلا الحصان. نادر، لكن من أجل هذه الحالات بالذات تترك القاعدة لك الاختيار.',
    },
    opposition: {
      legende:
        'يتقابل الملكان وبينهما مربع واحد، والدور على الأسود: عليه أن يتنحى فيتقدم الملك الأبيض. المواجهة لمن ليس عليه الدور.',
    },
    fianchetto: {
      legende:
        'يستقر الفيل على القطر الطويل خلف بيدقه المتقدم مربعًا واحدًا. هناك يمسك أطول خط على الرقعة ويحرس الملك المبيّت بجانبه.',
    },
    outpost: {
      legende:
        'حصان في معسكر الخصم يحميه بيدق ولا يستطيع أي بيدق طرده. يساوي هناك أكثر بكثير من رخ سيئ الموقع.',
    },
    openFile: {
      legende:
        'لم يبق أي بيدق على العمود: يرى الرخ من طرف إلى طرف. هنا مكان الأرخاخ، وكثيرًا ما يكون المدخل إلى معسكر الخصم.',
    },
    seventhRank: {
      legende:
        'يستقر الرخ على صف بيادق الخصم: يهاجمها كلها معًا ويحبس الملك على صفه الأخير. الرخ على الصف السابع كثيرًا ما يساوي بيدقًا.',
    },
    protectedPassedPawn: {
      legende:
        'بيدق سالك يحميه بيدق آخر: لا يستطيع ملك الخصم أخذه ولا تركه. إنها أكثر أفضلية حسمًا في نهايات البيادق.',
    },
    rookBehindPasser: {
      legende:
        'يدفع الرخ بيدقه من الخلف: يكسب مدى كلما تقدم البيدق، بينما يفقده رخ الخصم. قاعدة تاراش، وما زالت صحيحة.',
    },
    backwardPawn: {
      legende:
        'تخلّف بيدق c3 عن جيرانه ولا يستطيع التقدم دون أن يضيع: لن يحميه أي بيدق صديق. والمربع أمامه مخفر أمامي أُهدي إلى الخصم.',
    },
  },

  explications: {
    checkmate: {
      titre: 'كش مات',
      texte:
        'الملك مهاجَم ولا نقلة قانونية تعالج ذلك: لا يستطيع الهرب ولا أخذ المهاجم ولا وضع قطعة بينهما. تتوقف المباراة فورًا.',
      terme: 'كش مات',
    },
    stalemate: {
      titre: 'الخنق',
      texte:
        'من عليه الدور **ليس لديه أي نقلة قانونية**، لكن ملكه ليس في كش: المباراة تعادل مهما كان فارق المادة. في إحصاءاتك هذا هو السطر الذي يستحق المراقبة، فالخنق يكاد يكون دائمًا فوزًا ضاع في نهاية المباراة لأن ملك الخصم لم يُترك له مربع.',
      terme: 'الخنق',
    },
    resigned: {
      titre: 'الاستسلام',
      texte:
        'أقرّ أحد الطرفين بخسارته وأوقف المباراة قبل المات. إنها النهاية الأكثر شيوعًا بين أصحاب الخبرة: حين تصبح الوضعية ميؤوسًا منها، لا يتعلم أحد شيئًا من النقلات العشرين الباقية. **أما الاستسلام المبكر فعادة مكلفة**: كثير من الوضعيات «الخاسرة» تُنقذ أمام خصم من مستواك.',
    },
    timeout: {
      titre: 'انتهاء الوقت',
      texte:
        'انتهى الوقت. تُخسر المباراة حتى مع وزير إضافي، إلا إذا لم يبق لدى خصمك ما يكفي للمات فتكون تعادلًا. **كثرة الخسارات بالوقت في العمود نفسه تعني إيقاعًا أقصر مما يناسب طريقتك**، لا نقصًا في السرعة: لا تكسب الوقت باللعب أسرع، بل بالتردد أقل.',
      terme: 'الإيقاع الزمني',
    },
    draw: {
      titre: 'تعادل',
      texte:
        'لا أحد يفوز: اتفاق بين الطرفين، أو تكرار الوضعية نفسها ثلاث مرات، أو خمسون نقلة بلا أخذ ولا دفع بيدق، أو مادة لا تكفي للمات. ينال كل طرف نصف نقطة.',
      terme: 'التعادل بالتكرار',
    },
    abandoned: {
      titre: 'غادر الخصم',
      texte:
        'غادر أحد الطرفين المباراة دون إنهائها وانقضت مهلة الانتظار. تتبع النتيجة الوضعية وقواعد اللعبة: **فهي ليست فوزًا دائمًا**، ولهذا يعدّ هذا السطر المباريات والانتصارات كلًا على حدة.',
    },
    aborted: {
      titre: 'أُلغيت',
      texte:
        'توقفت المباراة قبل أن تبدأ فعلًا، بنقلات أقل من أن تُحتسب. لا تمس التصنيف ولا الحصيلة، وهي هنا للسجل فقط.',
    },
    ultraBullet: {
      titre: 'ألترا بوليت',
      texte:
        'أقل من 30 ثانية للمباراة كلها. لعبة مهارة يد أكثر منها شطرنج: تلعب بالأنماط المألوفة وباليد، لا بالحساب أبدًا.',
      terme: 'الإيقاع الزمني',
    },
    bullet: {
      titre: 'بوليت',
      texte:
        'أقل من 3 دقائق لكل لاعب. لا تحسب بل تتعرّف: إنه الإيقاع الذي يكافئ التدرب على الألغاز أكثر من غيره، والأسوأ لتعلم افتتاحية.',
      terme: 'الإيقاع الزمني',
    },
    blitz: {
      titre: 'بليتز',
      texte:
        'من 3 إلى 10 دقائق لكل لاعب. يكفي لوضع خطة ولا يكفي للتحقق منها. إنه الأكثر لعبًا على الإنترنت، والذي تتسع فيه الفجوة أكثر بين ما تعرفه وما تلعبه.',
      terme: 'الإيقاع الزمني',
    },
    rapid: {
      titre: 'رابيد',
      texte:
        'من 10 إلى 60 دقيقة لكل لاعب. أول إيقاع يتاح لك فيه حساب تفريعة حتى نهايتها. **فيه تتحسن أسرع**: في مباراة واحدة قرارات مدروسة أكثر من عشر مباريات بوليت.',
      terme: 'الإيقاع الزمني',
    },
    classical: {
      titre: 'كلاسيكي',
      texte:
        'أكثر من ساعة لكل لاعب. إيقاع البطولات الحضورية: تلعب مباريات قليلة، لكن كل واحدة تُحلل بعدها خطًا خطًا.',
      terme: 'الإيقاع الزمني',
    },
    correspondence: {
      titre: 'بالمراسلة',
      texte:
        'من يوم إلى أربعة عشر يومًا للنقلة. تلعب مباراتك بين أمور أخرى، ويُسمح لك بتحريك القطع للنظر: إنها أفضل صيغة لتعلم النهايات.',
      terme: 'الإيقاع الزمني',
    },
  },

  creditsNotes: {
    'pieces-chessnut': {
      note: 'بسيط ومعاصر.',
    },
    'pieces-rhos': {
      note: 'ألوان مسطّحة، ملك عام.',
    },
  },

  memo: {
    'qu-est-ce-que': {
      question: 'ماذا غيّرت آخر نقلة للخصم؟',
      comment:
        'مربع خلا، أو خط انفتح، أو قطعة تهاجم الآن ما لم تكن تهاجمه. كل نقلة تفعل شيئًا دائمًا، حتى السيئة.',
    },
    'qu-est-ce-qu': {
      question: 'ماذا يهاجم الخصم؟',
      comment:
        'استعرض قطعك: أيها مهاجَم وأيها محميّ وبماذا. القطعة المهاجَمة مرتين والمحميّة مرة واحدة ضائعة.',
    },
    'qu-est-ce-que-mon': {
      question: 'ماذا تترك نقلتي بلا حماية؟',
      comment:
        'القطعة التي تحركها لم تعد تحمي ما كانت تحميه، وقد يكون مربعها الجديد مهاجَمًا. تحت 1200، هذا الخطأ يكلّف أكبر عدد من النقاط.',
    },
    's-il-joue-le': {
      question: 'هل تصمد أمام أكثر النقلات إزعاجًا؟',
      comment:
        'نقلة واحدة تفحصها: أشدّها هجومًا. كش، أو أخذ، أو تهديد بالمات. إن صمدت أمامها فهي صامدة.',
    },
  },

  principesListe: {
    'occupe-le-centre-avec': {
      regle: 'احتل الوسط ببيدق.',
      pourquoi:
        'البيدق في الوسط يأخذ مساحة ويفتح الخطوط لقطعك ويمنحها ضعف ما تملكه قطعة على حافة الرقعة من مربعات.',
      sauf: 'الافتتاحيات التي تسيطر عليه من بعيد، كالهندية الملكية والصقلية، تتركه عمدًا لتضربه بعد ذلك.',
    },
    'sors-les-cavaliers-avant': {
      regle: 'أخرج الحصانين قبل الفيلين.',
      pourquoi:
        'للحصان مربع جيد واحد في معظم الافتتاحيات، وللفيل ثلاثة أو أربعة. العب ما تعرفه أولًا واترك الاختيار لما بعد.',
      sauf: 'الأنظمة التي يخرج فيها الفيل أولًا بُنيت لذلك تحديدًا، مثل لندن والفيانكيتو.',
    },
    'ne-bouge-pas-deux': {
      regle: 'لا تحرك القطعة نفسها مرتين دون سبب.',
      pourquoi:
        'كل نقلة ضائعة هدية. تطوير ثماني قطع في ثماني نقلات يعني دخول وسط المباراة بجيش كامل.',
      sauf: 'إن هاجمت نقلة الخصم تلك القطعة وكان التراجع أهون الشرين، فتراجع.',
    },
    'roque-tot-et-du': {
      regle: 'بيّت باكرًا وفي الجهة الصحيحة.',
      pourquoi: 'الملك في الوسط هدف لكل خط يُفتح. التبييت يؤمّن الملك ويشغّل الرخ بنقلة واحدة.',
      sauf: 'إن كان خصمك قد بيّت في الجهة المقابلة وبدأ سباق البيادق، يمكن للملك أن يبقى في الوسط حتى لا يقدم هدفًا.',
    },
    'ne-sors-pas-la': {
      regle: 'لا تخرج الوزير باكرًا جدًا.',
      pourquoi:
        'يساوي تسع نقاط، فكل ما يهاجمه يكسب زمنًا. الوزير الخارج في النقلة الثالثة يقضي العشر التالية هاربًا.',
      sauf: 'بعض الافتتاحيات تخرجه فورًا وتقبل ذلك، كالإسكندنافية حيث يستقر على a5 بخطة.',
    },
    'ne-pousse-pas-les': {
      regle: 'لا تدفع بيادق الأطراف قبل أن تطوّر.',
      pourquoi: 'البيدق الذي يتقدم لا يعود، ويترك خلفه مربعات لن يحميها أحد بعد ذلك.',
      sauf: 'كسب واضح في الزمن أو المساحة يستحق النقلة: h3 لمنع تثبيت، أو a4 لوقف توسع الخصم.',
    },
    'connecte-tes-tours': {
      regle: 'صِل رخّيك.',
      pourquoi: 'حين لا يبقى شيء بينهما يكون التطوير قد انتهى: إنها إشارة البدء في اللعب للفوز.',
      sauf: 'لا شيء تقريبًا. إنه أكثر مبادئ القائمة موثوقية.',
    },
    'ne-cherche-pas-le': {
      regle: 'لا تبحث عن المات في أربع نقلات.',
      pourquoi: 'مات نابليون وأقاربه يخسر أمام كل من يعرفه، وتتخلف ثلاث نقلات في التطوير.',
      sauf: 'يجب مع ذلك أن تعرفه لتتصدى له: لهذا وُجد فصل «مات الافتتاح».',
    },
    'ameliore-ta-pire-piece': {
      regle: 'حسّن أسوأ قطعك.',
      pourquoi: 'حين لا تلوح خطة، يعطيك السؤال «أي قطعي تعمل أقل؟» خطةً في كل مرة.',
      sauf: 'إن توفر تكتيك فهو أولًا: لا تعوض خطة قطعةً رابحة تُركت على الطاولة.',
    },
    'les-tours-vont-sur': {
      regle: 'مكان الأرخاخ الأعمدة المفتوحة.',
      pourquoi: 'لا يساوي الرخ نقاطه الخمس إلا إن رأى بعيدًا. على عمود مغلق يحدّق في بيدقه.',
      sauf: 'عمود نصف مفتوح فيه بيدق ضعيف للخصم خير من عمود مفتوح لا يؤدي إلى شيء.',
    },
    'attaque-du-cote-ou': {
      regle: 'هاجم في الجهة التي تملك فيها مساحة أكبر.',
      pourquoi: 'تُقاس المساحة بالبيادق المتقدمة. الهجوم حيث أنت محصور هجوم بقطعتين ضد أربع.',
      sauf: 'ملك خصم مكشوف يبرر الهجوم في أي مكان، ولو واحدًا ضد ثلاثة.',
    },
    'avant-d-attaquer-sur': {
      regle: 'قبل الهجوم على الجناح أمّن الوسط.',
      pourquoi: 'يُدحض هجوم الجناح بنقلة في الوسط: تُفتح الخطوط حيث ملكك، ولا يبقى للهجوم وقت ليصل.',
      sauf: 'إذا كان التبييتان متعاكسين بدأ السباق، وحلّ عدّ النقلات محل المبدأ.',
    },
    'n-echange-pas-sans': {
      regle: 'لا تبادل دون أن تعرف ما يبقى لك.',
      pourquoi: 'كل تبادل يبسّط، والتبسيط لصالح المتقدم في المادة. إن كان خصمك فأنت من يدفع.',
      sauf: 'التبادل للتخلص من القطعة التي تهاجم ملكك جيد دائمًا تقريبًا، ولو كنت في وضع أسوأ.',
    },
    'deux-faiblesses-valent-mieux': {
      regle: 'نقطتا ضعف خير من واحدة.',
      pourquoi:
        'قلما تسقط وضعية بسبب نقطة ضعف وحيدة: اصنع ثانية في الطرف الآخر فلا يستطيع الدفاع تغطية الاثنتين.',
      sauf: 'إن كانت الأولى تكفي لكسب مادة الآن، فلا تبحث عن الثانية.',
    },
    'regarde-le-coup-le': {
      regle: 'انظر إلى أخبث نقلة للخصم قبل أن تلعب.',
      pourquoi:
        'إنها النسخة القصيرة من قائمة التحقق. فحص نقلة واحدة، هي أشدها عدوانية، يمنع معظم الأخطاء الفادحة.',
      sauf: 'لا شيء. هذا المبدأ لا يعرف استثناء.',
    },
    'quand-tu-as-gagne': {
      regle: 'إذا كسبت مادة فبسّط.',
      pourquoi:
        'قطعة إضافية على رقعة خالية تحسم المباراة، والقطعة نفسها في وضعية معقدة تضيع بنقلة.',
      sauf: 'لا تبسّط إلى نهاية تعادلها طبيعي: فيل باللون الخاطئ، أو بيدق معزول على عمود a أو h.',
    },
    'active-ton-roi': {
      regle: 'فعّل ملكك.',
      pourquoi: 'بلا وزيرين يصبح الملك قطعة قوية حرة. من يتركه في الخلف يلعب بقطعة أقل.',
      sauf: 'ما دام الوزيران أو رخّان لكل طرف باقين، فالملك هدف.',
    },
    'la-tour-se-place': {
      regle: 'الرخ خلف البيدق السالك.',
      pourquoi:
        'من الخلف يكسب الرخ مساحة كلما تقدم البيدق، سواء كان لك أو لخصمك. ومن الأمام يُدفع إلى الوراء.',
      sauf: 'على الصف السابع، رخ يأكل البيادق كثيرًا ما يكون أفضل من القاعدة.',
    },
    'cree-un-pion-passe': {
      regle: 'اصنع بيدقًا سالكًا حيث لديك الأغلبية.',
      pourquoi: 'بيدقان ضد واحد ينتجان بيدقًا سالكًا بالقوة. إنها أكثر خطط النهايات آلية.',
      sauf: 'إن كانت أغلبيتك في جهة ملك الخصم فلن تنتج إلا بيدقًا يوقفه في مكانه.',
    },
    'prends-l-opposition': {
      regle: 'خذ المواجهة.',
      pourquoi:
        'في نهايات الملك والبيادق يفوز من يجبر الآخر على التنحي. والمواجهة تخبرك بذلك مسبقًا.',
      sauf: 'الوضعيات ذات البيادق الكثيرة تُحسم أولًا بعدّ النقلات؛ والمواجهة لا تحسم إلا الحالات البسيطة.',
    },
    'compte-avant-de-courir': {
      regle: 'احسب قبل أن تركض.',
      pourquoi:
        'قاعدة المربع أو حساب بسيط: تعرف في خمس ثوانٍ هل يلحق الملك بالبيدق. وهذا أوثق من أي حدس.',
      sauf: 'البيادق التي يعيق بعضها بعضًا تكسر المربع: عندها يجب أن تحسب فعلًا.',
    },
    'ne-te-precipite-pas': {
      regle: 'لا تتعجل.',
      pourquoi:
        'تُكسب النهاية الرابحة بتحسين وضعيتك نقلة بعد نقلة. العجلة أول أسباب التعادل في الوضعيات الرابحة.',
      sauf: 'قاعدة الخمسين نقلة موجودة: إن لم يتغير شيء فلا بد يومًا من دفع بيدق.',
    },
    'cherche-le-pat-quand': {
      regle: 'ابحث عن الخنق وأنت خاسر.',
      pourquoi: 'إنه طوق نجاة المتأخر، وينجح أكثر حين يظن الخصم أنه فاز.',
      sauf: 'لا تلعب للخنق على حساب وضعية ما زالت قابلة للدفاع: لا يُستبدل تعادل محتمل بتعادل معجز.',
    },
    'echange-les-pieces-pas': {
      regle: 'بادل القطع لا البيادق.',
      pourquoi: 'مع بيدق إضافي، كل تبادل للقطع يقرّبك من الفوز، وكل تبادل للبيادق يبعدك عنه.',
      sauf: 'والعكس تمامًا حين تكون ناقصًا بيدقًا: بادل البيادق واحتفظ بالقطع.',
    },
    'un-cavalier-veut-un': {
      regle: 'الحصان يريد مخفرًا أماميًا.',
      pourquoi: 'مربع متقدم لا يهاجمه أي بيدق ويحميه أحد بيادقك: الحصان الذي يستقر فيه لن يغادر.',
      sauf: 'المخفر الذي لا يطل على شيء مهم مجرد مربع جميل.',
    },
    'un-fou-veut-des': {
      regle: 'الفيل يريد أقطارًا مفتوحة.',
      pourquoi: 'وضعه لا يكلف شيئًا، وفتح طريقه يكلف كل شيء: تُحرَّك البيادق لا الفيل.',
      sauf: 'يمكن للفيل أن يبقى خلف بيادقه ليسندها حتى تنفتح الوضعية.',
    },
    'la-paire-de-fous': {
      regle: 'زوج الفيلين يحب الوضعيات المفتوحة.',
      pourquoi: 'معًا يغطيان لوني المربعات: الأفضلية نحو نصف بيدق، وتزداد كلما انفتحت الوضعية.',
      sauf: 'في وضعية مغلقة، حصان جيد يساوي أكثر من فيلين لا يريان شيئًا.',
    },
    'ne-cree-pas-de': {
      regle: 'لا تصنع ضعفًا في بيادقك بلا مقابل.',
      pourquoi: 'البيدق المعزول أو المزدوج أو المتأخر هدف دائم: لم يعد يتحرك ويحتاج إلى حراسة.',
      sauf: 'البيدق المعزول يمنح مساحة ومربعات في وسط المباراة. إنه عيب في النهاية يُدفع ثمنه نشاطًا.',
    },
    'les-cases-faibles-se': {
      regle: 'المربعات الضعيفة تُؤخذ ولا يُندم عليها.',
      pourquoi: 'المربع الذي لم يعد يحميه أي بيدق خصم يُحتل بقطعة ولا يُتأمل.',
      sauf: 'احتلال مربع ضعيف بقطعتك النشطة الوحيدة قد يجعلها بدورها خاملة.',
    },
    'empeche-avant-de-faire': {
      regle: 'امنع قبل أن تتقدم.',
      pourquoi:
        'الوقاية: أن ترى ما يريده خصمك وتجعله مستحيلًا. هذه المهارة هي ما يفصل 1900 عن 2200.',
      sauf: 'إن أكثرت من المنع لم تفعل شيئًا. تحتاج أيضًا إلى خطة تخصك.',
    },
    'le-pion-passe-protege': {
      regle: 'البيدق السالك المحمي أفضلية دائمة.',
      pourquoi: 'لا يُؤخذ، ويحتاج إلى مراقبة، ويشغل قطعة للخصم حتى نهاية المباراة.',
      sauf: 'لا يكسب شيئًا وحده: تلزمك نقطة ضعف ثانية في مكان آخر.',
    },
    'une-colonne-se-prend': {
      regle: 'العمود يُؤخذ برخّين.',
      pourquoi: 'الأول يحتل والثاني يضاعف. هكذا يتحول العمود المفتوح إلى اختراق للصف السابع.',
      sauf: 'إن كان الخصم يسيطر على مربع الدخول فلا نفع من المضاعفة قبل منازعته عليه.',
    },
    'les-pions-ne-reviennent': {
      regle: 'البيادق لا تعود إلى الخلف.',
      pourquoi: 'كل دفعة نهائية. لذلك تحكي بنية البيادق بقية المباراة أفضل من مواقع القطع.',
      sauf: 'لا شيء. هذه قاعدة من قواعد اللعبة لا مبدأ.',
    },
    'bloque-le-pion-passe': {
      regle: 'احصر بيدق الخصم السالك، ويفضل بحصان.',
      pourquoi: 'البيدق المحصور لا يترقى، والحصان الذي يحصره يحتفظ بكل نشاطه، بخلاف الرخ.',
      sauf: 'إن استطعت كسبه بدل حصره فاكسبه.',
    },
    'un-roi-expose-change': {
      regle: 'الملك المكشوف يغيّر كل الحسابات.',
      pourquoi:
        'أمام ملك بلا مأوى تهم المادة أقل من عدد القطع التي تنظر إليه. هنا وحده تُضحّي بالحدس.',
      sauf: 'الملك المكشوف جيد الدفاع يصمد جيدًا: عُدّ المهاجمين والمدافعين قبل أن تعطي شيئًا.',
    },
    'les-roques-opposes-veulent': {
      regle: 'التبييتان المتعاكسان يريدان بيادق لا قطعًا.',
      pourquoi: 'حين يهاجم كل طرف في جناحه تصل البيادق دون إضعاف ملكك. والأسرع يفوز.',
      sauf: 'إن كان هجومهم أسرع من هجومك فعليك أن تدافع، ويُحسب ذلك نقلة بنقلة.',
    },
    'echange-le-fou-qui': {
      regle: 'بادل الفيل الذي يحمي لون المربعات التي تهاجمها.',
      pourquoi:
        'إبعاد حامي المربعات السوداء حول الملك يجعل كل قطعك العاملة على السوداء نافعة فجأة.',
      sauf: 'ليس على حساب نقلتين إن كان الهجوم سباقًا.',
    },
    'quand-tu-ne-sais': {
      regle: 'حين لا تعرف ماذا تفعل، انظر إلى البيادق.',
      pourquoi: 'البنية تقول أين تهاجم، وأين المساحة، وأي نهاية تنتظرك. تجيب حين لا يجيب غيرها.',
      sauf: 'لا شيء. إنه مبدأ الملاذ الأخير، وهو هنا تحديدًا لحين تصمت المبادئ الأخرى.',
    },
  },

  fiches: {
    italienne: {
      nom: 'الافتتاحية الإيطالية',
      alias: 'الافتتاحية الإيطالية, الإيطالية, جوكو بيانو',
      idee: 'أكثر تطوير مباشرة: بيدق في الوسط، ثم الحصان، ثم الفيل، والفيل ينظر إلى f7، أضعف المربعات ما دام الملك الأسود لم يبيّت.',
      structure:
        'بيدق e4 ضد e5، ووسط متناظر يبقى مغلقًا حتى يلعب أحد d4 أو d5. كل شيء يُحسم لحظة انفتاح هذا الوسط.',
      planBlancs:
        'بيّت، ثم c3 و d4 لبناء وسط كبير من البيادق. وإن تعذر، فالنسخة البطيئة: d3 ثم Nbd2 ثم Nf1-g3 وهجوم بيادق على جناح الملك.',
      planNoirs: 'الشيء نفسه معكوسًا، c6 و d5، أو ...Nf6 نحو دفاع الحصانين، وهو أشد حدة.',
      piege:
        'لا تلعب Qh5 أبدًا أملًا في مات نابليون: يتصدى الأسود وهو يطوّر، وتقضي ثلاث نقلات في إعادة وزيرك.',
    },
    espagnole: {
      nom: 'الافتتاحية الإسبانية',
      alias: 'الافتتاحية الإسبانية, الإسبانية, روي لوبيز',
      idee: 'هاجم المدافع لا البيدق: الفيل على b5 لا يأخذ e5، بل يشل الحصان الذي يحرسه.',
      structure:
        'وسط e4 ضد e5، كثيرًا ما يُغلق من جديد بـ d3 و c3 من جهة الأبيض. تطول هذه المباريات دون أي تبادل للبيادق.',
      planBlancs:
        'c3 ثم d3 ثم Nbd2، ثم مناورة الحصان نحو f1 ثم g3 أو e3. تعيد الترتيب ببطء ثم تهاجم جناح الملك.',
      planNoirs: 'a6 لطرد الفيل، ثم d6 و Be7 و 0-0، ودفعة ...b5 التي تكسب مساحة على جناح الوزير.',
      piege: 'سفينة نوح: بعد a6 و b5 و c4 تحبس البيادق السوداء الفيل الأبيض على b3 وتكسبه تمامًا.',
    },
    'deux-cavaliers': {
      nom: 'دفاع الحصانين',
      alias: 'دفاع الحصانين, الفيغاتيلو, الكبد المقلي',
      idee: 'يتجاهل الأسود التهديد على f7 ويطوّر. إنه رهان على الحساب: تصبح الوضعية حادة فورًا.',
      structure:
        'وسط ينفتح ما إن تأتي d4 أو d5. في النقلات العشر الأولى، البيادق أقل أهمية من الوقت.',
      planBlancs:
        'Ng5 لضرب f7 فورًا، أو d4 الهادئة. الأولى تقود إلى الفيغاتيلو، والثانية إلى مباراة عادية.',
      planNoirs: 'بعد Ng5 الجواب هو d5، والأهم ألا تستعيد على d5 بالحصان.',
      piege:
        'الفيغاتيلو: 4.Ng5 d5 5.exd5 Nxd5 يخسر أمام 6.Nxf7 Kxf7 7.Qf3+. النقلة الصحيحة 5…Na5 التي تطرد الفيل وتحافظ على كل شيء.',
    },
    ecossaise: {
      nom: 'الافتتاحية الاسكتلندية',
      alias: 'الافتتاحية الاسكتلندية, الاسكتلندية',
      idee: 'افتح الوسط في النقلة الثالثة قبل أن يستقر الأسود. لا شيء للحفظ: تخرج القطع إلى مربعات بديهية.',
      structure: 'ينفتح الوسط فورًا. يتبادل البيدقان الأبيض والأسود على d4، ويبقى معسكران بقطع حرة.',
      planBlancs:
        'استعد على d4 بالحصان، ثم طوّر بسرعة واحتل الأعمدة المفتوحة. الوضعيات بسيطة والفخاخ نادرة.',
      planNoirs: '...Bc5 أو ...Nf6 لمهاجمة الحصان على d4 ونيل التطوير الحر نفسه.',
      piege:
        'بعد 4…Bc5 لا تلعب Nxc6 تلقائيًا: يستعيد الأسود بـ dxc6 ويصبح فيله على c5 قويًا جدًا على القطر.',
    },
    'gambit-roi': {
      nom: 'غامبيت الملك',
      alias: 'غامبيت الملك',
      idee: 'أعطِ بيدقًا لتأخذ الوسط كله وتفتح عمود f نحو الملك الأسود. أكثر الافتتاحيات رومانسية وأكثرها مخاطرة.',
      structure: 'عمود f مفتوح للأبيض، وبيدق إضافي للأسود، وقطر e1-h4 مكشوف بخطورة.',
      planBlancs: 'Nf3 و d4 و Bc4 ثم الهجوم على عمود f قبل أن يثبّت الأسود بيدقه الإضافي.',
      planNoirs:
        'أعد البيدق في الوقت المناسب وصوّب نحو الملك الأبيض: المربع g3 والقطر نحو e1 هما نقطتا الضعف.',
      piege:
        'بعد 2.f4 exf4 لا تلعب 3.Nf3 g5 4.h4 دون أن تعرف أين يذهب رخك: عمود h ينفتح في الاتجاهين.',
    },
    petroff: {
      nom: 'دفاع بتروف',
      alias: 'دفاع بتروف, بتروف, الدفاع الروسي',
      idee: 'الرد على الهجوم بهجوم متناظر. أمتن افتتاحية ضد 1.e4، وأكثرها إفضاءً إلى التعادل.',
      structure:
        'كثيرًا ما يُتبادل بيدقا الوسط وتنشأ وضعية شبه متناظرة تُلعب فيها أصغر أفضلية على عمود واحد.',
      planBlancs: 'Nxe5 ثم d4، أو Nc3 الهادئة. الأفضلية ضئيلة ويحتاج استثمارها وقتًا طويلًا.',
      planNoirs: 'بعد 3.Nxe5 العب d6 لطرد الحصان قبل الأخذ على e4. لا تلعب أبدًا 3…Nxe4 مباشرة.',
      piege: '3.Nxe5 Nxe4 يخسر مادة أمام 4.Qe2: الحصان الأسود مهاجَم وعمود e ينقلب عليه.',
    },
    philidor: {
      nom: 'دفاع فيليدور',
      alias: 'دفاع فيليدور, فيليدور',
      idee: 'احمِ e5 ببيدق لا بقطعة. متين وخامل عن قصد، وستحتاج لاحقًا إلى خطة نشطة.',
      structure: 'بيدقا الأسود على e5 و d6 يحبسان فيل f8. لدى الأبيض مساحة أكبر بلا مقابل.',
      planBlancs: 'd4 للفتح، ثم Nc3 و Bc4، واستفد من المساحة بينما يعالج الأسود أمر فيله.',
      planNoirs:
        'Nf6 و Be7 و 0-0، ثم ابحث عن ...c6 و ...d5 لتتحرر. دون هذه الدفعة تبقى الوضعية ضيقة.',
      piege:
        'مات ليغال: بعد 3…d6 4.Bc4 Bg4 5.h3 Bh5 يمنح أخذ الحصان على f3 ماتًا في ثلاث نقلات. لا تثبّت حصانًا لا تستطيع إمساكه.',
    },
    sicilienne: {
      nom: 'الدفاع الصقلي',
      alias: 'الدفاع الصقلي, الصقلي, الصقلية',
      idee: 'ارفض التناظر من النقلة الأولى. يبادل الأسود بيدق جناح ببيدق وسط ويحصل على عمود c.',
      structure:
        'بعد التبادل على d4 يملك الأبيض بيدق e4 وعمود d، ويملك الأسود عمود c المفتوح وأغلبية في الوسط.',
      planBlancs:
        'هاجم جناح الملك: f4 و g4، وكثيرًا مع تبييت طويل لإطلاق البيادق. السباق هو موضوع هذه الافتتاحية.',
      planNoirs:
        'عمود c نحو الملك الأبيض، ودفعة ...b5، وحصان على c4 أو d4. عُدّ النقلات قبل أن تدافع.',
      piege: 'لا تأخذ بيدق b2 بالوزير دون حساب: كثيرًا ما يُحبس، ويكسب الأبيض الهجوم مقابل بيدق.',
    },
    najdorf: {
      nom: 'الصقلي نايدورف',
      alias: 'نايدورف',
      idee: 'النقلة a6 قبل كل شيء: تحرم القطع البيضاء من المربع b5 وتحضّر ...b5 و ...e5 دون تنازل.',
      structure:
        'وسط مفتوح، وبيدقان أسودان على d6 و e6 أو e5، وثغرة دائمة على d5 يصوّب الأبيض نحوها.',
      planBlancs: 'Be3 و f3 و Qd2 وتبييت طويل، ثم g4 و h4. أو Bg5 الكلاسيكية التي تهاجم فورًا.',
      planNoirs:
        '...e5 أو ...e6، و ...b5، والهجوم المضاد على عمود c. يُدافَع عن المربع d5 بالقطع لا بالبيادق.',
      piege:
        'الهجوم الإنجليزي سريع: إن تركت g4 و h4 تصلان دون أن تفعل شيئًا، سقط ملكك المبيّت في عشر نقلات.',
    },
    francaise: {
      nom: 'الدفاع الفرنسي',
      alias: 'الدفاع الفرنسي, الفرنسي',
      idee: 'حضّر ...d5 لضرب e4 في النقلة التالية، قابلًا عيبًا معروفًا: فيل c8 يبقى محبوسًا طويلًا.',
      structure:
        'سلسلة بيادق e6-d5 ضد e4-d4، كثيرًا ما تُغلق بعد e5. للأبيض مساحة على جناح الملك، وللأسود عمود c وقاعدة d4 ليهاجمها.',
      planBlancs: 'e5 للإغلاق ثم مهاجمة الملك: f4 و Nf3 والقطع نحو h5 و g5.',
      planNoirs: 'اضرب قاعدة السلسلة بـ ...c5، وجد مكانًا لفيل c8: المربع b7 بعد ...b6، أو a6.',
      piege:
        'بعد 2.d4 d5 3.Nc3 Nf6 4.e5 لا تترك حصانك على f6 بلا مربع: ينتهي على d7 ويختنق لعب الأسود.',
    },
    'caro-kann': {
      nom: 'دفاع كارو-كان',
      alias: 'دفاع كارو-كان, كارو-كان, كارو كان',
      idee: 'الفرنسي بلا عيبه: تحضّر ...d5 ببيدق c6 لا e6، ويحتفظ فيل c8 بقطره.',
      structure:
        'كثيرًا ما يُتبادل بيدق d5 الأسود مع e4، فتبقى بنية سليمة بلا ضعف. النهايات جيدة للأسود.',
      planBlancs:
        'في التقدم e5 ودفعة c4، وفي التبادل exd5 ومعركة على المساحة. في الحالتين العب بسرعة لتمنع الأسود من التماسك.',
      planNoirs: 'أخرج فيل c8 إلى f5 أو g4 قبل أن تلعب e6، وطوّر بنظافة، واقصد النهاية.',
      piege: 'بعد 2.d4 d5 3.exd5 cxd5 4.Bd3 لا ترد بـ Bg4: تطرده f3 فتخسر الزمن الذي كسبته للتو.',
    },
    scandinave: {
      nom: 'الدفاع الإسكندنافي',
      alias: 'الدفاع الإسكندنافي, الإسكندنافي, الإسكندنافية',
      idee: 'بادل بيدق الوسط فورًا، مقابل خروج مبكر للوزير تقبله. أبسط دفاع يمكن تعلمه ضد 1.e4.',
      structure: 'بيدق أبيض على d4، ولا بيدق أسود في الوسط، ووزير أسود نشيط على a5 أو d6.',
      planBlancs:
        'Nc3 لكسب زمن على الوزير، ثم d4 و Nf3 و Bc4 والتبييت: التطوير الأسرع هو الأفضلية كلها.',
      planNoirs:
        'الوزير إلى a5 أو d6 حيث لا يُطرد بعد ذلك، ثم Nf6 و c6 و Bf5 و e6 والتبييت. الخطة نفسها في كل مباراة.',
      piege:
        'إعادة الوزير إلى d8 بعد 3.Nc3 تمنح نقلتين بلا مقابل. وإن ذهب إلى a5 فاحذر Bd2 تتبعها Nd5.',
    },
    pirc: {
      nom: 'دفاع بيرتس',
      alias: 'دفاع بيرتس, بيرتس',
      idee: 'دع الأبيض يأخذ الوسط كله، ثم اضربه بـ ...e5 أو ...c5 حين يكبر عن أن يُحمى.',
      structure: 'وسط أبيض كبير على e4-d4، وفيل أسود على g7 على القطر الطويل، وملك أسود متين.',
      planBlancs: 'f4 والهجوم النمساوي، أو Be2 الهادئة ثم 0-0. الاحتفاظ بالوسط هو الواجب الوحيد.',
      planNoirs:
        'Bg7 و 0-0، ثم ...c5 أو ...e5 بحسب ما لعبه الأبيض. يجب أن ينتهي فيل g7 بأن يرى d4.',
      piege: 'إن نسيت ضرب الوسط لعب الأبيض e5، وظل فيلك على g7 يحدّق في حصانك حتى النهاية.',
    },
    alekhine: {
      nom: 'دفاع أليخين',
      alias: 'دفاع أليخين, أليخين',
      idee: 'استدرج e5 لتمنح البيدق الأبيض تقدمًا سيضطر إلى حمايته، ثم ضايقه بـ ...d6.',
      structure:
        'بيادق بيضاء متقدمة جدًا، غالبًا e5 و d4 وأحيانًا c4: مساحة كبيرة، ونقاط بالعدد نفسه تحتاج إلى حماية.',
      planBlancs:
        'البيادق الأربعة، e5 و d4 و c4 و f4، إن أحببت المخاطرة؛ وإلا Nf3 و Be2 ولعب هادئ على المساحة.',
      planNoirs: '...d6 لمهاجمة e5، ثم التبادل واستغلال المربعات التي خلّفتها البيادق البيضاء.',
      piege:
        'يُطرد الحصان الأسود ثلاث مرات متتالية في البداية: عُدّ مربعات انسحابه جيدًا قبل أن تزج به.',
    },
    'gambit-dame': {
      nom: 'غامبيت الوزير',
      alias: 'غامبيت الوزير',
      idee: 'ليس غامبيتًا حقيقيًا: إن أخذ الأسود على c4 استعاد الأبيض البيدق متى شاء بـ e3 أو Qa4.',
      structure: 'توتر في الوسط بين c4 و d5. كل شيء يتوقف على من يأخذ أولًا وبماذا.',
      planBlancs:
        'Nc3 و Nf3 و Bg5 و e3: تطوّر وتحافظ على التوتر، ويأتي هجوم الأقلية على جناح الوزير لاحقًا.',
      planNoirs: 'احمِ d5 بـ e6 أو c6، أو خذ على c4 وأعد الوسط مقابل التطوير.',
      piege:
        'فخ الفيل: بعد Bg5 Nbd7 يخسر الأخذ Nxd5 قطعة أمام Nxd5 Bxd8 Bb4+. لا تأخذ بيدقًا «مثبتًا» وهو ليس كذلك.',
    },
    'gambit-dame-accepte': {
      nom: 'غامبيت الوزير المقبول',
      alias: 'غامبيت الوزير المقبول',
      idee: 'أعد الوسط فورًا لتكسب وقتًا وتضع قطعك. لن يحتفظ الأسود بالبيدق، وليس هذا هو الهدف.',
      structure:
        'بيدقا الأبيض على e3-d4 ضد بيدق أسود في مكان ما على عمود c؛ للأبيض وسط متحرك وللأسود عمود c.',
      planBlancs:
        'e3 أو e4، ثم الاستعادة على c4 ودفع d4-d5 في الوقت المناسب. البيدق المعزول الناتج سلاح لا عيب.',
      planNoirs: '...e6 و ...c5 و ...Nc6 لمهاجمة d4. ويخرج فيل c8 قبل أن يُحبس.',
      piege: 'لا تحاول الاحتفاظ ببيدق c4 بـ ...b5: يلعب الأبيض a4 وتنهار بنيتك على جناح الوزير.',
    },
    slave: {
      nom: 'الدفاع السلافي',
      alias: 'الدفاع السلافي, السلافي',
      idee: 'احمِ d5 بـ c6 لا بـ e6: يحتفظ فيل c8 بمخرجه، وهذا كل الفرق عن غامبيت الوزير العادي.',
      structure:
        'بيدقان متينان جدًا على c6 و d5. لا ضعف لدى الأسود، ولا لعب أيضًا ما لم تُلعب ...dxc4 أو ...e6.',
      planBlancs: 'Nf3 و Nc3 و e3، ثم Bd3 و 0-0؛ وبعدها تسعى إلى e4 لفتح الوسط.',
      planNoirs:
        '...dxc4 تتبعها ...Bf5 أو ...b5، أو الخطة البطيئة ...e6 و ...Nbd7 ثم ...dxc4 لاحقًا.',
      piege:
        'فخ التبادل: بعد 3…c6 4.cxd5 cxd5 تصبح الوضعية متناظرة تمامًا ولا تعطي الأبيض شيئًا. لا تلعب هذا التبادل إلا إن أردت التعادل.',
    },
    londres: {
      nom: 'نظام لندن',
      alias: 'نظام لندن, لندن',
      idee: 'أخرج الفيل قبل لعب e3 حتى لا تحبسه. إنه نظام: النقلات الست نفسها مهما لعب الأسود.',
      structure:
        'بيدقان أبيضان على d4 و e3، وبيدق أسود على d5، ووسط مغلق. تُلعب المباراة على المربع e5 وجناح الملك.',
      planBlancs:
        'e3 و Bd3 و Nbd2 و c3، ثم Ne5 وهجوم بطيء على الملك الأسود. لا شيء للحفظ، وكل شيء للفهم.',
      planNoirs:
        'نازع على e5 بـ ...Nbd7 و ...c5، أو بادل فيل f4 بـ ...Bd6. حين يذهب هذا الفيل يفقد النظام أنيابه.',
      piege: 'لا تلعب Bd3 قبل خروج فيل c8: يرد الأسود Bf5 ويبادل أفضل مهاجميك.',
    },
    'nimzo-indienne': {
      nom: 'دفاع نيمزو-الهندي',
      alias: 'دفاع نيمزو-الهندي, نيمزو-الهندي, نيمزو',
      idee: 'ثبّت الحصان على c3 لتمنع e4. يبادل الأسود فيلًا بحصان ويسيطر على المربعات البيضاء.',
      structure:
        'كثيرًا ما تتضاعف بيادق c البيضاء بعد ...Bxc3: ضعف مقابل زوج الفيلين. من هذا التبادل تبدأ المباراة كلها.',
      planBlancs: 'a3 لفرض التبادل، أو Qc2 لتجنبه. ثم e4 بأي ثمن، وزوج الفيلين في وضعية مفتوحة.',
      planNoirs: 'امنع e4 أطول مدة ممكنة، وثبّت بيادق c المزدوجة، والعب ...c5 و ...d6 و ...Nc6.',
      piege:
        'لا تعطِ الفيل على b4 بلا مقابل: إن غادر دون أن يستدرج a3 أو يضاعف البيادق، فقد خسر الأسود الزوج مجانًا.',
    },
    'est-indienne': {
      nom: 'الدفاع الهندي الملكي',
      alias: 'الدفاع الهندي الملكي, الهندي الملكي, الهندية الملكية',
      idee: 'دع الأبيض يأخذ الوسط كله، وبيّت خلف فيل g7، ثم فجّر كل شيء بـ ...e5.',
      structure:
        'وسط أبيض كبير، وسلسلة بيادق، ومعركة أجنحة: الأبيض على جناح الوزير والأسود على جناح الملك.',
      planBlancs:
        'e4 و Be2 و 0-0، ثم d5 ودفعة c5 على جناح الوزير. احتفظ بالوسط ولا تقلق مبكرًا من هجوم الأسود.',
      planNoirs: '...e5 ثم ...f5 و ...g4 والبيادق نحو الملك الأبيض. أحدّ افتتاحية ضد 1.d4.',
      piege: 'إن أُغلق الوسط بـ d5 ولم تكن قد لعبت ...f5 فلا ذخيرة لهجومك: السباق خاسر قبل أن يبدأ.',
    },
    grunfeld: {
      nom: 'دفاع غرونفيلد',
      alias: 'دفاع غرونفيلد, غرونفيلد',
      idee: 'اضرب الوسط قبل التبييت نفسه. يتخلى الأسود عن الوسط ليهاجمه بالقطع: الافتتاحية فائقة الحداثة بامتياز.',
      structure:
        'وسط بيادق أبيض كبير على c3-d4-e4 ضد فيل g7 وبيادق ...c5. كل شيء يتوقف على متانة هذا الوسط.',
      planBlancs: 'ابنِ e4-d4-c3 وتقدم: إن صمد الوسط سحق. Be3 و Nf3 و Be2 و 0-0.',
      planNoirs:
        '...Bg7 و ...c5 و ...Nc6 والضغط على d4. فيل g7 هو القطعة التي تدور حولها المباراة.',
      piege: 'لا تأخذ بيدق d4 بالوزير مبكرًا جدًا: يكسب الأبيض نقلتين وملكك لم يبيّت بعد.',
    },
    catalane: {
      nom: 'الافتتاحية الكتالانية',
      alias: 'الافتتاحية الكتالانية, الكتالانية',
      idee: 'فيل على g2 ينظر إلى d5 عبر الرقعة كلها. ضغط بطيء بلا مخاطرة، ومواجهته صعبة جدًا دون خطة.',
      structure:
        'بيدق أبيض على d4، وبيدق أسود على d5 كثيرًا ما يُتبادل على c4، وقطر أبيض طويل مفتوح.',
      planBlancs: 'Bg2 و 0-0 و Qc2 أو Qa4 لاستعادة c4، ثم e4 أو الضغط على عمود c وعلى d5.',
      planNoirs: 'احمِ c4 بـ ...b5 و ...Bb7، أو أعد البيدق والعب ...c5 لتفتح قطر فيلك.',
      piege: 'إعادة بيدق c4 دون الحصول على ...c5 في المقابل تترك الأسود بلا أي لعب عشرين نقلة.',
    },
    hollandaise: {
      nom: 'الدفاع الهولندي',
      alias: 'الدفاع الهولندي, الهولندي',
      idee: 'اقصد ...e5 من النقلة الأولى واحصل على هجوم على جناح الملك. الثمن معروف: يضعف المربع e6 والقطر نحو الملك.',
      structure: 'بيدقان أسودان على f5 و e6 أو g6، ووسط مغلق، وعمود f يخدم الطرفين.',
      planBlancs: 'g3 و Bg2 لاستغلال المربعات البيضاء، أو غامبيت ستاونتون e4 للفتح فورًا.',
      planNoirs:
        '...Nf6 و ...e6 و ...Be7 و 0-0، ثم ...Qe8 و ...e5. دفعة e5 هي غاية الافتتاحية كلها.',
      piege:
        'احذر Qh5+ والفيل على g5 في النقلات الأولى: ثغرة e6 والقطر h5-e8 هما عيب النقلة الأولى.',
    },
    anglaise: {
      nom: 'الافتتاحية الإنجليزية',
      alias: 'الافتتاحية الإنجليزية, الإنجليزية',
      idee: 'صقلية معكوسة بنقلة إضافية. تسيطر على d5 دون أن تلزم بيدقًا مركزيًا واحدًا.',
      structure:
        'متغيرة جدًا: تتحول إلى كل شيء تقريبًا. هذه قوتها، ولهذا تُلعب كنظام أكثر من كونها نظرية.',
      planBlancs: 'Nc3 و g3 و Bg2 و Nf3 و 0-0، ثم دفعة d4 أو b4 بحسب ما بناه الأسود.',
      planNoirs:
        '...e5 للتناظر، أو ...Nf6 و ...e6 للتحول نحو غامبيت الوزير، أو ...c5 لمعركة على جناح الوزير.',
      piege:
        'لا تلعب d4 مبكرًا جدًا: التحول إلى غامبيت الوزير يلغي فائدة الافتتاحية ويعيدك إلى النظرية التي كانت الإنجليزية تتجنبها.',
    },
    reti: {
      nom: 'افتتاحية ريتي',
      alias: 'افتتاحية ريتي, ريتي',
      idee: 'هاجم بيدق d5 من بعيد دون أن تضع بيدقًا واحدًا في الوسط. يُؤخذ الوسط بالقطع لا بالبيادق.',
      structure: 'لا بيدق أبيض في الوسط في البداية، وفيل على g2، وضغط دائم على d5 و c6.',
      planBlancs:
        'g3 و Bg2 و 0-0 و b3 و Bb2: فيلان على القطرين الطويلين، ثم d4 أو e4 حين تنضج الوضعية.',
      planNoirs: 'احمِ d5 بـ ...c6 و ...e6، أو خذ على c4 والعب ...Bf5 لتخرج الفيل قبل الإغلاق.',
      piege:
        'الأخذ على c4 ومحاولة الاحتفاظ بالبيدق يكلفان جناح الوزير: يلعب الأبيض a4 وتتفكك البنية السوداء.',
    },
  },

  lecons: {
    bases: {
      title: 'الأساسيات',
      description:
        'الرقعة والقطع الست والقواعد الخاصة الثلاث. في ساعة ستستطيع لعب مباراة كاملة دون أن تتساءل أبدًا هل النقلة مسموحة.',
      echiquier: {
        title: 'الرقعة ومربعاتها',
        summary: 'أربعة وستون مربعًا، ولكل منها اسم. هذه هي لغة اللعبة.',
        e1: {
          say: 'هذه رقعة الشطرنج. أربعة وستون مربعًا، ثمانية أعمدة وثمانية صفوف. قاعدة قبل كل شيء: المربع الأسفل يمينًا يجب أن يكون أبيض دائمًا.',
        },
        e2: {
          say: 'تحمل الأعمدة حروفًا من a إلى h ابتداءً من اليسار. وتحمل الصفوف أرقامًا من 1 إلى 8 ابتداءً من الأسفل.',
        },
        e3: {
          say: 'هكذا يكون لكل مربع اسم: حرف عموده ثم رقم صفه. هذا هو e4، في قلب الرقعة.',
        },
        e4: {
          say: 'هذه المربعات المركزية الأربعة، d4 و d5 و e4 و e5، هي الأهم على الرقعة. القطعة في الوسط تسيطر على مربعات أكثر بكثير من قطعة في الزاوية. تذكّر ذلك: إنها القاعدة الأولى في الاستراتيجية.',
        },
        e5: {
          say: 'هذه وضعية البداية. الأبيض في الأسفل والأسود في الأعلى. حيلة صغيرة كي لا تخطئ أبدًا: يوضع الوزير على مربع من لونه. الوزير الأبيض على مربع أبيض، والأسود على مربع أسود.',
        },
      },
      tour: {
        title: 'الرخ',
        summary: 'يسير في خط مستقيم إلى أي مسافة يريد. الأبسط، وهو مخيف.',
        e1: {
          say: 'يتحرك الرخ في خط مستقيم: على عموده أو على صفه. إلى أي مسافة، ما دام الطريق خاليًا.',
        },
        e2: {
          say: 'دورك. حرّك الرخ إلى أعلى عموده، إلى d8.',
          instruction: 'العب الرخ إلى d8',
          hint: 'خذ الرخ وازلقه إلى الأعلى حتى d8.',
        },
        e3: {
          say: 'الرخ لا يقفز فوق أي قطعة. هنا البيدق الأسود على g4 يسد طريقه: يستطيع الوصول إلى g4 ليأخذه، لا أبعد من ذلك.',
        },
        e4: {
          say: 'خذ هذا البيدق. لأخذ قطعة تضع قطعتك مكانها ببساطة.',
          instruction: 'خذ البيدق على g4',
          hint: 'ازلق الرخ من d4 إلى g4 فوق البيدق.',
        },
        e5: {
          say: 'هكذا. يساوي الرخ خمسة بيادق: قطعة ثقيلة وثمينة. ويصبح قويًا جدًا حين تنفتح الأعمدة في النهاية.',
        },
      },
      fou: {
        title: 'الفيل',
        summary: 'يجري على الأقطار، ويبقى طوال حياته على مربعات لون واحد.',
        e1: {
          say: 'يتحرك الفيل على الأقطار إلى أي مسافة. وهو أيضًا لا يقفز فوق شيء.',
        },
        e2: {
          say: 'انظر جيدًا: هذا الفيل على مربع أسود، وكل مربع يستطيع بلوغه أسود. الفيل لا يغيّر لون مربعه أبدًا، ولا مرة في المباراة كلها.',
        },
        e3: {
          say: 'لهذا نتحدث عن زوج الفيلين: بهما معًا تغطي كل مربعات الرقعة. وبفيل واحد يفلت منك نصفها إلى الأبد.',
        },
        e4: {
          say: 'دورك. خذ البيدق الأسود على f6.',
          instruction: 'خذ البيدق على f6',
          hint: 'اتبع القطر نحو الأعلى يمينًا: d4 ثم e5 ثم f6.',
        },
        e5: {
          say: 'يساوي الفيل نحو ثلاثة بيادق، كالحصان. في وضعية مفتوحة قليلة البيادق في الوسط، كثيرًا ما يكون الأقوى بينهما.',
        },
      },
      dame: {
        title: 'الوزير',
        summary: 'رخ وفيل في قطعة واحدة. أقوى القطع، ولذلك أكثرها عرضة للخطر.',
        e1: {
          say: 'يجمع الوزير بين الرخ والفيل: خطوط مستقيمة وأقطار إلى أي مسافة. من الوسط يسيطر على سبعة وعشرين مربعًا.',
        },
        e2: {
          say: 'يساوي تسعة بيادق. هذا كثير، وهنا المشكلة تحديدًا: أي قطعة خصم تستطيع أخذه، فتُخسر المباراة في الحال. الوزير يحتاج إلى عناية.',
        },
        e3: {
          say: 'الرخ الأسود على d8 لا يحميه أحد، وهو على عمود وزيرك. خذه.',
          instruction: 'خذ الرخ على d8',
          hint: 'يصعد الوزير مستقيمًا على العمود d.',
        },
        e4: {
          say: 'خطأ شائع جدًا لدى المبتدئين: إخراج الوزير في النقلات الأولى. تطارده قطع الخصم الأقل قيمة، وتضيع الوقت في إنقاذه. أخرجه متأخرًا.',
        },
      },
      cavalier: {
        title: 'الحصان',
        summary: 'الوحيد الذي يقفز. محيّر في البداية، ومخيف حين تروضه.',
        e1: {
          say: 'يتحرك الحصان على شكل حرف L: مربعان في اتجاه، ثم مربع بزاوية قائمة. من d4 يستطيع بلوغ ثمانية مربعات.',
        },
        e2: {
          say: 'الحيلة كي لا تخطئ: يغيّر الحصان لون مربعه دائمًا. من مربع أسود إلى أبيض، والعكس. دائمًا.',
        },
        e3: {
          say: 'والأهم: إنه القطعة الوحيدة التي تقفز فوق غيرها. هنا الحصان محاصر تمامًا، ومع ذلك يستطيع الخروج. انظر.',
        },
        e4: {
          say: 'دورك. أخرجه من هذا الجدار: العب الحصان إلى c6 فوق البيادق.',
          instruction: 'العب الحصان إلى c6',
          hint: 'مربعان إلى الأعلى وواحد إلى اليسار. الحصان يمر فوق كل شيء.',
        },
        e5: {
          say: 'يساوي الحصان ثلاثة بيادق. وهو ممتاز في الوضعيات المغلقة المزدحمة بالبيادق، حيث تختنق الفيلة والأرخاخ.',
        },
      },
      pion: {
        title: 'البيدق',
        summary: 'يسير إلى الأمام ويأخذ قطريًا. ولا يعود أبدًا.',
        e1: {
          say: 'البيدق أغرب القطع. يتقدم مربعًا واحدًا إلى الأمام، ولا يرجع أبدًا. البيدق الذي تقدم لا يعود.',
        },
        e2: {
          say: 'استثناء واحد: من مربعه الأول يستطيع أن يتقدم مربعين دفعة واحدة. مرة واحدة فقط، في نقلته الأولى.',
        },
        e3: {
          say: 'قدّم البيدق مربعين إلى d4.',
          instruction: 'العب البيدق إلى d4',
          hint: 'خذ البيدق وضعه أعلى بمربعين.',
        },
        e4: {
          say: 'هذا ما يحيّر الجميع في البداية: البيدق يسير إلى الأمام، لكنه يأخذ **قطريًا**. هذان البيدقان الأسودان في متناوله.',
        },
        e5: {
          say: 'انظر: البيدق الأبيض على d2 يستطيع الأخذ على c3 أو على e3، لكنه لا يستطيع أخذ قطعة تقف أمامه مباشرة على d3. تلك القطعة تسد طريقه فحسب.',
        },
        e6: {
          say: 'خذ أحد البيدقين.',
          instruction: 'خذ بيدقًا على القطر',
          hint: 'يأخذ البيدق قطريًا، مربعًا واحدًا فقط.',
        },
        e7: {
          say: 'يساوي البيدق واحدًا. إنه وحدة قياس اللعبة كلها. لكن البيدق الذي يبلغ آخر الرقعة يتحول إلى وزير، وسنعود إلى ذلك بعد درسين.',
        },
      },
      roi: {
        title: 'الملك',
        summary: 'يتحرك مربعًا واحدًا فقط، لكن اللعبة كلها تدور حوله.',
        e1: {
          say: 'يتحرك الملك مربعًا واحدًا، لكن في كل الاتجاهات. ثمانية مربعات ممكنة من الوسط.',
        },
        e2: {
          say: 'الملك لا يُؤخذ أبدًا. حين يُهاجَم نقول إنه في كش، ويجب معالجة ذلك. هناك ثلاث طرق: حرّك الملك، أو خذ المهاجم، أو ضع قطعة في الطريق.',
        },
        e3: {
          say: 'إن لم يوجد أي من هذه الحلول الثلاثة فهو كش مات: انتهت المباراة. هذا هو الهدف الوحيد للعبة.',
        },
        e4: {
          say: 'قاعدة أخيرة: لا يمكن أن يتلامس الملكان أبدًا. يجب أن يبقى بينهما مربع على الأقل، وإلا وضع كل منهما الآخر في كش.',
        },
      },
      roque: {
        title: 'التبييت',
        summary: 'قطعتان تتحركان في نقلة واحدة: النقلة الوحيدة من نوعها في اللعبة.',
        e1: {
          say: 'التبييت يؤمّن الملك. إنه النقلة الوحيدة التي تتحرك فيها قطعتان معًا: الملك ورخ.',
        },
        e2: {
          say: 'التبييت القصير: يخطو الملك خطوتين نحو الرخ، فيقفز الرخ فوقه ليستقر بجانبه تمامًا. انظر.',
        },
        e3: {
          say: 'بيّت قصيرًا. خذ الملك وضعه على g1: سيتبعه الرخ وحده.',
          instruction: 'بيّت قصيرًا',
          hint: 'خذ الملك من e1 وضعه على g1.',
        },
        e4: {
          say: 'ممتاز. ملكك الآن خلف ثلاثة بيادق لم تتحرك، ورخك خرج من زاويته. حُلّت مشكلتان بنقلة واحدة.',
        },
        e5: {
          say: 'للتبييت أربعة شروط. لم يتحرك الملك قط. ولم يتحرك الرخ المعني قط. والمربعات بينهما فارغة. والملك ليس في كش، ولا يعبر مربعًا مهاجَمًا، ولا يستقر على مربع مهاجَم.',
        },
        e6: {
          say: 'هناك أيضًا التبييت الطويل: يذهب الملك إلى c1 ويأتي رخ a1 إلى d1. حماية الملك أقل قليلًا، لكن الرخ ينشط أسرع.',
        },
      },
      'regles-speciales': {
        title: 'الأخذ بالتجاوز والترقية',
        summary: 'القاعدتان اللتان لا يكتشفهما أحد وحده.',
        e1: {
          say: 'الأخذ بالتجاوز. تقدم البيدق الأسود للتو مربعين دفعة واحدة ومرّ بجانب بيدقك. تقول القاعدة إن بإمكانك أخذه كأنه تقدم مربعًا واحدًا.',
        },
        e2: {
          say: 'فيأخذ بيدقك من e5 على d6، ويختفي البيدق الأسود من d5. جرّب.',
          instruction: 'خذ بالتجاوز: العب البيدق إلى d6',
          hint: 'ضع بيدق e5 على d6، خلف البيدق الأسود مباشرة.',
        },
        e3: {
          say: 'انتبه: هذا الأخذ ممكن **فورًا** فقط. إن لعبت شيئًا آخر ضاعت الفرصة نهائيًا.',
        },
        e4: {
          say: 'الآن الترقية. البيدق الذي يبلغ الصف الأخير يتحول إلى قطعة أخرى. تختار ما تشاء: وزيرًا أو رخًا أو فيلًا أو حصانًا.',
        },
        e5: {
          say: 'قدّم البيدق إلى d8 وخذ وزيرًا، وهو الاختيار في أكثر من تسع وتسعين بالمئة من الحالات.',
          instruction: 'رقِّ البيدق إلى وزير',
          hint: 'قدّم البيدق مربعًا ثم اختر الوزير من القائمة.',
        },
        e6: {
          say: 'بيدق يساوي واحدًا أصبح قطعة تساوي تسعة. لهذا يهم كل بيدق كثيرًا في النهاية: إنه وزير ينتظر.',
        },
      },
      'echec-mat-pat': {
        title: 'الكش والمات والخنق',
        summary: 'كيف تفوز، وكيف يفوتك الفوز بشعرة.',
        e1: {
          say: 'رخ على عمود ملك الخصم: هذا كش. الملك الأسود مهاجَم وعليه أن يرد.',
        },
        e2: {
          say: 'برخّين يمكنك فرض المات. هذه تقنية السلّم: الرخ على h7 يقطع الصف السابع، ولم يبق إلا الكش على الصف الأخير.',
        },
        e3: {
          say: 'العب الرخ إلى a8: يعطي كشًا على الصف الأخير، ويمنع الرخ الآخر الملك من النزول.',
          instruction: 'العب الرخ إلى a8',
          hint: 'يذهب رخ a1 إلى أعلى عموده.',
        },
        e4: {
          say: 'كش مات. الملك الأسود مهاجَم، ولا يستطيع الهرب إلى الصف السابع لأن الرخ الآخر يسيطر عليه، وليس لديه ما يأخذه أو يضعه حاجزًا. انتهت المباراة.',
        },
        e5: {
          say: 'والآن الفخ الذي يغيظ كل مبتدئ: الخنق. هنا الدور على الأسود. ملكه **ليس** في كش. لكن كل المربعات حوله مسيطر عليها، وليس لديه قطعة أخرى.',
        },
        e6: {
          say: 'لا نقلة قانونية ولا كش: هذا هو الخنق، والمباراة تعادل. كان الأبيض متقدمًا بوزير كامل ولم يربح شيئًا. تذكّر جيدًا: حين لا يبقى لخصمك شيء تقريبًا، اترك له دائمًا مربعًا.',
        },
      },
      valeurs: {
        title: 'قيمة كل قطعة',
        summary: 'مقياس بسيط يخبرك عند كل تبادل هل خرجت رابحًا.',
        e1: {
          say: 'المقياس العام. البيدق يساوي واحدًا. الحصان والفيل ثلاثة. الرخ خمسة. الوزير تسعة. لا قيمة للملك: إنه فوق كل ذلك ولا يُبادل أبدًا.',
        },
        e2: {
          say: 'ما فائدته؟ أن تقرر في ثانية هل التبادل جيد. إعطاء حصان مقابل رخ هو ثلاثة مقابل خمسة: ممتاز. يسمى ذلك كسب الفارق.',
        },
        e3: {
          say: 'لكن هذه الأرقام نقطة انطلاق فقط. حصان في مكان جيد في الوسط يساوي أكثر من رخ عالق في زاوية. وإن استطعت أن تميت فلا قيمة للمادة أصلًا.',
        },
        e4: {
          say: 'مثال: أعطى الأبيض للتو فيلًا، ثلاث نقاط، مقابل بيدق واحد. يبدو ذلك عبثًا للوهلة الأولى. لكن الملك الأسود سُحب من مخبئه، والهجوم الذي يليه يساوي أكثر بكثير من ثلاث نقاط.',
        },
        e5: {
          say: 'هذا هو جمال اللعبة كله: المادة بوصلة لا قانون. ستتعلم متى تتبعها ومتى تخالفها.',
        },
      },
    },
    mats: {
      title: 'تعلّم الإماتة',
      description:
        'كسب الوزير لا ينفع إن لم تعرف كيف تنهي. التقنيات الخمس التي تنهي المباراة، من الصف الأخير إلى الفيلين.',
      'mat-couloir': {
        title: 'إماتة الصف الأخير',
        summary: 'أكثر أنواع المات شيوعًا. وأسهلها وقوعًا فيه.',
        e1: {
          say: 'انظر إلى الملك الأسود. لقد بيّت، وهو مختبئ جيدًا… إلا أن بيادقه نفسها تسد كل المخارج. إنه محبوس على صفه الأخير.',
        },
        e2: {
          say: 'رخ يصل إلى ذلك الصف هو مات فوري. هيا.',
          instruction: 'اعثر على المات في نقلة',
          hint: 'يذهب الرخ إلى أعلى عموده.',
        },
        e3: {
          say: 'كش مات. لا يستطيع الملك الصعود، فهو في الأعلى، ولا يستطيع النزول، فبيادقه تشغل المربعات. يسمى هذا مات الصف الأخير.',
        },
        e4: {
          say: 'العلاج نقلة واحدة: ادفع بيدقًا لتصنع منفذًا. هنا لعب الأسود h6، وصار ملكه يستطيع الإفلات إلى h7.',
        },
        e5: {
          say: 'اجعلها عادة ما إن تغادر أرخاخك الصف الأخير: امنح ملكك هواء. سينقذ لك ذلك مباريات كنت قد ربحتها.',
        },
      },
      'mat-escalier': {
        title: 'مات السلّم',
        summary: 'رخّان، بلا حساب: تتكرر التقنية حتى المات.',
        e1: {
          say: 'رخّان يكفيان لإماتة ملك وحيد، حتى من دون مساعدة ملكك. المبدأ: رخ يدفع الملك إلى الخلف، والآخر يمنعه من العودة.',
        },
        e2: {
          say: 'ابدأ بكش من الرخ على a2، على الصف السابع. سيضطر الملك الأسود إلى الصعود.',
          instruction: 'العب الرخ إلى a7',
          hint: 'يصعد رخ a2 إلى a7.',
        },
        e3: {
          say: 'لا خيار للملك الأسود سوى الصعود إلى الصف الثامن. الرخ على a7 يمنعه الآن من النزول.',
        },
        e4: {
          say: 'والآن يأتي الرخ الآخر ليعطي كشًا على الصف الثامن. إنه مات.',
          instruction: 'العب الرخ إلى b8',
          hint: 'يصعد رخ b1 إلى أقصى الأعلى.',
        },
        e5: {
          say: 'هذا هو السلّم: يصعد الرخّان درجة درجة بالتناوب، ويتراجع الملك حتى ينحصر. لا حساب، بل الطريقة وحدها. وحين يقترب الملك من أحد الرخين ترسله إلى الطرف الآخر من صفه.',
        },
      },
      'mat-tour-roi': {
        title: 'المات بالملك والرخ',
        summary: 'أكثر النهايات شيوعًا. الرخ لا يميت وحده أبدًا: كل شيء يعتمد على الملك.',
        e1: {
          say: 'ملك ورخ ضد ملك وحيد. لا يميت الرخ وحده أبدًا: حاول ما شئت، سينقصك دائمًا مربع. ملكك هو من يقوم بالعمل، والرخ يوجّه الضربة الأخيرة فقط.',
        },
        e2: {
          say: 'للطريقة ثلاث مراحل. يقطع الرخ صفًا ليمنع الملك الأسود من النزول. ثم يمشي ملكك لينضم إليه. وحين يتواجه الملكان يميت الرخ.',
        },
        e3: {
          say: 'هذه الوضعية التي يجب أن تعرفها، وهي الوحيدة التي عليك حفظها. الملكان متواجهان وبينهما مربع واحد. ملكك وحده يمنع المربعات الثلاثة أمامه: d7 و e7 و f7. ولا يبقى للملك الأسود سوى d8 و f8 على صفه.',
        },
        e4: {
          say: 'والرخ يأخذ صفًا كاملًا بنقلة واحدة. هيا.',
          instruction: 'اعثر على المات في نقلة',
          hint: 'يذهب الرخ إلى أعلى عموده، أبعد ما يمكن عن الملك الأسود.',
        },
        e5: {
          say: 'كش مات. الرخ يمسك d8 و e8 و f8، وملكك يمسك d7 و e7 و f7. ستة مربعات بينهما، ولا حاجة إلى مربع واحد إضافي.',
        },
        e6: {
          say: 'الخطأ الأول، وهو الأكثر شيوعًا بكثير: الكش المبكر. هنا الملكان غير متواجهين، بل متباعدان جانبًا. الرخ على h8 سيعطي كشًا فعلًا، لكن الملك الأسود سيهرب إلى c7 وتعيد كل شيء من البداية.',
        },
        e7: {
          say: 'فلا تعطِ ذلك الكش. ضع ملكك في مكانه أولًا، ثم أمِت. الكش الذي لا يميت لا يفيد شيئًا في هذه النهاية: إنه يعيد إلى ملك الخصم حريته فقط.',
        },
        e8: {
          say: 'الخطأ الثاني يكلّف المباراة كلها: وضع الرخ ملاصقًا للملك. انظر. الملك الأسود ليس في كش، وليس لديه نقلة. هذا خنق. تعادل وأنت متقدم برخ كامل.',
        },
        e9: {
          say: 'ومن هنا القاعدة: الرخ يميت من الطرف الآخر للرقعة، لا من جانب الملك أبدًا. بعيدًا لا يُمس ويمسك الصف كله. وقريبًا يُؤخذ أو يصنع تعادلًا.',
        },
      },
      'mat-dame-roi': {
        title: 'المات بالوزير',
        summary: 'أكثر النهايات شيوعًا بعد الترقية. يجب إتقانها تمامًا.',
        e1: {
          say: 'ملك ووزير ضد ملك وحيد. الطريقة: تضيّق القفص حول ملك الخصم بالوزير، ثم تقرّب ملكك لتوجّه الضربة الأخيرة.',
        },
        e2: {
          say: 'حيلة للعثور على المربع، واسمها مضلل قليلًا: **قفزة الحصان**. لا حصان هنا، بل نقصد **شكل الحركة**، أي حرف L. المربعات الثمانية المعلَّمة على بعد قفزة حصان من الملك الأسود. الوزير الموضوع على أحدها يأخذ منه كل شيء تقريبًا دون أن يحبسه تمامًا، وهذا ما يجنّبك الخنق.',
        },
        e3: {
          say: 'من هذه المربعات الثمانية يصل وزيرك من d1 إلى أربعة فقط: d3 و f3 و g4 و d7. اختر **d3**، على بعد مربعين أمامه مباشرة.',
          instruction: 'العب الوزير إلى d3',
          hint: 'يصعد الوزير مربعين على عموده: من d1 إلى d3.',
        },
        e4: {
          say: 'انظر إلى النتيجة: كان للملك الأسود ثمانية مربعات، ولم يبق له إلا ثلاثة: e6 و f6 و f4. وهو ليس في كش، فلا خنق. كرّر العملية كلما تحرك، ويُغلق القفص وحده.',
        },
        e5: {
          say: 'احذر الفخ: هنا الوزير على f2 ملاصق للملك الأسود، لكن الدور على الأسود وليس لديه أي نقلة. خنق. تعادل. متقدم بوزير كامل ولا نقطة.',
        },
        e6: {
          say: 'القاعدة الذهبية: لا تضع وزيرك أبدًا بجانب ملك الخصم إلا إذا كان ملكك يحميه. قرّب ملكك أولًا، ثم أمِت.',
        },
      },
      'mat-deux-fous': {
        title: 'المات بالفيلين',
        summary: 'فيلان جنبًا إلى جنب يصنعان جدارًا لا يعبره أي ملك. يبقى أن تراه.',
        e1: {
          say: 'الفيلان يميتان ملكًا وحيدًا، وهما الزوج الوحيد من القطع الخفيفة الذي ينجح دائمًا. المبدأ: كل منهما يرى مربعات لون واحد، ومعًا يريان كل شيء.',
        },
        e2: {
          say: 'لا يأتي المات إلا في زاوية أو على الحافة تمامًا. هنا الملك الأسود على h8 أصلًا، وملكك على g6 يمنعه من g7 و h7. بقي له مربع واحد: g8.',
        },
        e3: {
          say: 'وهذا المربع يراقبه فيلك على c4 من آخر قطره. فالملك الأسود محبوس دون أن يكون في كش. لا ينقص إلا الكش.',
        },
        e4: {
          say: 'يكفي أن يقف فيلك الثاني، فيل المربعات السوداء، على القطر الطويل ليصل إلى h8.',
          instruction: 'العب الفيل إلى c3',
          hint: 'ينتقل فيل d2 مربعًا واحدًا على القطر إلى c3.',
        },
        e5: {
          say: 'كش مات. هذا هو الجدار: فيل يعطي الكش على قطر، والآخر يغطي مربع الهروب على القطر المجاور، وملكك يمسك المربعين الباقيين. القطع الثلاث كلها ضرورية.',
        },
        e6: {
          say: 'التقنية في جملة: ضع فيليك جنبًا إلى جنب فيشكلان حاجزًا لا يعبره الملك، ثم قدّم الحاجز نحو حافة وملكك خلفه. لا تفرّق الفيلين أبدًا، هذا هو السر كله.',
        },
      },
      'mat-etouffe': {
        title: 'المات المخنوق',
        summary: 'حصان يميت ملكًا حبسته قطعه. أجمل مات في اللعبة.',
        e1: {
          say: 'انظر إلى الملك الأسود. لقد بيّت، وهو في أمان، وهو محبوس: برخه على g8 وببيادقه على g7 و h7. ليس لديه مربع حر واحد.',
        },
        e2: {
          say: 'أمام ملك كهذا، الحصان هو القطعة الوحيدة المهمة. الرخ أو الوزير يمكن أخذه أو صدّه بقطعة تعترض. أما الحصان فلا: إنه يقفز، ولا يمكن اعتراض كشه أبدًا.',
        },
        e3: {
          say: 'يقفز الحصان إلى f7. من هناك يصل إلى h8، ولا شيء يستطيع أخذه أو الاعتراض.',
          instruction: 'العب الحصان إلى f7',
          hint: 'يرسم حصان g5 حرف L إلى f7.',
        },
        e4: {
          say: 'كش مات بحصان ولا شيء سواه. هذا ما نسميه المات المخنوق: يموت الملك مخنوقًا بمدافعيه.',
        },
        e5: {
          say: 'والآن الصيغة الشهيرة، وينقصها شيء واحد. البيادق ما زالت تحبس الملك، لكن الرخ على f8: مربع g8 حر. سيكون الحصان على f7 مجرد كش.',
        },
        e6: {
          say: 'إذن يجب سد g8، والقطعة الوحيدة التي تستطيع الذهاب إليه هي وزيرك. سنضحي به هناك.',
        },
        e7: {
          say: 'يذهب الوزير إلى g8 ويدع نفسه يُؤخذ. ليس ضائعًا: حصانك على h6 يراقب g8، فلا يستطيع الملك أخذه. الرخ وحده يستطيع.',
          instruction: 'العب الوزير إلى g8',
          hint: 'ينزلق وزير b3 على القطر حتى g8.',
        },
        e8: {
          say: 'كان على الرخ أن يأخذ، فهي نقلته القانونية الوحيدة. وبأخذه استقر تمامًا على المربع الذي كان ملكه سيهرب منه.',
        },
        e9: {
          say: 'أُغلق القفص، والأسود هو من أغلقه. أنهِ الأمر.',
          instruction: 'اعثر على المات',
          hint: 'يقفز حصان h6 إلى f7.',
        },
        e10: {
          say: 'وزير مقابل مات. يسمى إرث فيليدور، وهو أقدم توليفة مسجلة في اللعبة. رد الفعل الذي تحتفظ به: ما إن يبيّت ملك الخصم ولا يملك منفذًا، ابحث عن حصان.',
        },
      },
    },
    'mats-ouverture': {
      title: 'مات الافتتاحيات',
      description:
        'حالات المات التي تقع في النقلات العشر الأولى. كل منها مع تفريعاتها: الخط الذي يميت، والردود التي تفنّده، والثمن الذي تدفعه حين تجربه بلا نتيجة.',
      'mat-imbecile': {
        title: 'مات الأحمق',
        summary: 'نقلتان. أسرع مات ممكن، والذي يجب أن تعرف كيف تتجنبه.',
        opening: 'افتتاحية بارنز',
        risk: 'لا شيء',
        theme: 'القطر e1-h4',
        caution:
          'لن يقدمه لك أحد أبدًا: يتطلب نقلتين سخيفتين متتاليتين. هذا الدرس كي لا تتلقاه أبدًا، لا كي تجربه.',
        e1: {
          say: 'أسرع مات في اللعبة يستغرق نقلتين. على الأرجح لن تعطيه أبدًا، فعلى الخصم أن يساعدك، لكنه يعلّمك أخطر قطر على الرقعة.',
        },
        e2: {
          say: 'دفع الأبيض بيدق f. انظر إلى ما فتحه: قطر يبدأ من h4 ويتجه مباشرة إلى ملكه مرورًا بـ g3 و f2.',
        },
        e3: {
          say: 'أنت بالأسود. رد بـ e5، نقلة عادية تمامًا: تحتل الوسط، وتفتح الطريق لوزيرك على القطر نفسه.',
          instruction: 'العب البيدق إلى e5',
          hint: 'يتقدم بيدق e7 مربعين.',
        },
        e4: {
          say: 'ثم يدفع الأبيض بيدق g. هذه النقلة القاتلة الثانية: لم يعد أحد يحمي g3، و f2 فارغ، والقطر مفتوح تمامًا من h4 إلى الملك الأبيض.',
        },
        e5: {
          say: 'دورك. ليس على وزيرك إلا أن ينزل على القطر.',
          instruction: 'اعثر على المات',
          hint: 'ينزل وزير d8 على القطر: e7 ثم f6 ثم g5 ثم h4.',
        },
        e6: {
          say: 'كش مات في نقلتين. الملك الأبيض مهاجَم ولا يستطيع شيئًا: f2 هو المربع الحر الوحيد حوله، ووزيرك يغطيه. لا شيء يعترض على g3 أو f2، ولا شيء يصل إلى وزيرك.',
        },
        e7: {
          say: 'التفريعات لا تغيّر شيئًا. f3 ثم g4، أو f4 ثم g4، أو g4 ثم f3: المات واحد. المهم ليس ترتيب النقلات بل النتيجة: ذهب بيدقا f و g معًا، ولم يبق أحد على قطر الملك.',
        },
        e8: {
          say: 'الآن اقلب الرقعة، فهنا يؤتي الدرس ثماره. أنت بالأبيض، والأسود لعب للتو f6 ثم g5. ارتكب الخطأ نفسه تمامًا متأخرًا نقلة واحدة.',
        },
        e9: {
          say: 'عاقبه.',
          instruction: 'اعثر على المات',
          hint: 'ينزل وزير d1 على القطر حتى h5.',
        },
        e10: {
          say: 'هذا هو الدرس الحقيقي، وتكفيه جملة: لا تدفع بيدقي f و g معًا قبل أن تبيّت. هما من يحرس ملكك، ويحرسانه معًا أو لا يحرسانه أبدًا.',
        },
      },
      'mat-berger': {
        title: 'مات نابليون',
        summary: 'أربع نقلات وتنتهي المباراة. معرفته تفيد أساسًا كي لا تقع فيه أبدًا.',
        opening: 'هجوم بارهام',
        risk: 'وزيرك يخرج مبكرًا جدًا',
        theme: 'المات على f7',
        caution:
          'إخراج الوزير في النقلة الثانية خطأ في المبدأ. أمام من يعرف الدفاع تخسر الوقت وهو يطارد وزيرك، وتلعب وضعية أسوأ.',
        e1: {
          say: 'في بداية المباراة مربع واحد أضعف من كل المربعات: f7. انظر من يحميه. لا أحد سوى الملك نفسه.',
        },
        e2: {
          say: 'يخرج الفيل إلى c4. من هناك ينظر إلى f7 على القطر عبر الرقعة كلها.',
          instruction: 'العب الفيل إلى c4',
          hint: 'يخرج فيل f1 على القطر: e2 ثم d3 ثم c4.',
        },
        e3: {
          say: 'طوّر الأسود حصانًا، لكنه لا يحمي f7. أحضر وزيرك إلى h5: يصوّب نحو f7 أيضًا. مهاجمان مقابل مدافع واحد.',
          instruction: 'العب الوزير إلى h5',
          hint: 'ينزل وزير d1 على القطر حتى h5.',
        },
        e4: {
          say: 'يُخرج الأسود حصانه الثاني. تبدو النقلة طبيعية: تطوّر قطعة وتهاجم وزيرك. وهي تخسر المباراة في النقلة التالية.',
        },
        e5: {
          say: 'دورك. يأخذ الوزير على f7 والفيل يحميه.',
          instruction: 'اعثر على المات',
          hint: 'ينزل وزير h5 ليلتهم بيدق f7.',
        },
        e6: {
          say: 'كش مات. لا يستطيع الملك أخذ الوزير، ففيل c4 يحميه. ولا يستطيع الهرب: الوزير يمنعه من e7 و d7، وقطعه نفسها تشغل d8 و f8.',
        },
        e7: {
          say: 'التفريعة الأولى، وهي الدفاع الرئيسي. بدل الحصان يدفع الأسود البيدق إلى g6. يطرد الوزير ويسد قطره بنقلة واحدة. لم يعد هناك مات.',
        },
        e8: {
          say: 'دفاع ثانٍ لا يقل جودة: الوزير الأسود إلى e7. يحمي f7 مرة ثانية، ومهاجمان أمام مدافعين لا يحققان شيئًا.',
        },
        e9: {
          say: 'تفريعة ثالثة، وهذه تعاقب. إن أخرج الأسود حصانه إلى f6 فورًا، فلا تلعب الوزير إلى h5 أبدًا: ذلك الحصان يغطي h5، وسيأخذه ببساطة.',
        },
        e10: {
          say: 'وهذا ما ينتظرك حين يأتي الدفاع. اضطر وزيرك إلى التراجع إلى f3، وخسر نقلتين، وطوّر الأسود حصانين ودفع g6. أنت متأخر بثلاث نقلات، ووزيرك يعيق حصانك.',
        },
        e11: {
          say: 'فتذكّر الوجهين. إن صوّب وزير نحو مربعك f7 فرد بـ g6 أو احمِ بوزيرك على e7. ولا تعتمد أنت على هذا المات: ما إن يعرفه خصمك حتى تكون قد أخرجت وزيرك مبكرًا فحسب، وستقضي المباراة هاربًا به.',
        },
      },
      'mat-shilling': {
        title: 'فخ الشلن',
        summary: 'يعرض الأسود بيدقًا. من يأخذه يموت في سبع نقلات، بقطعه هو.',
        opening: 'الافتتاحية الإيطالية',
        risk: 'بيدق',
        theme: 'المات المخنوق',
        caution:
          'النقلة Nd4 مشكوك فيها موضوعيًا. إن لعب الأبيض Nxd4 بدل الأخذ على e5 نقصك بيدق بلا مقابل.',
        e1: {
          say: 'الافتتاحية الإيطالية، الأكثر لعبًا. أنت بالأسود. كان هذا الفخ يساوي شلنًا في مقاهي الشطرنج بلندن: تراهن بتلك القطعة النقدية على المباراة، وتربحها.',
        },
        e2: {
          say: 'العب حصانك إلى d4. يبدو ضائعًا في العدم، وهذا هو الطُّعم كله: يهاجم الحصان على f3 ويترك بيدقك على e5 بلا حماية.',
          instruction: 'العب الحصان إلى d4',
          hint: 'يرسم حصان c6 حرف L إلى d4.',
        },
        e3: {
          say: 'ويأخذ الأبيض البيدق. إنها النقلة الطبيعية: البيدق مجاني، وحصانه كان مهاجَمًا على كل حال. وهي أيضًا النقلة الخاسرة.',
        },
        e4: {
          say: 'يخرج وزيرك إلى g5. يهاجم الحصان على e5 والبيدق على g2 معًا، ولا يستطيع الأبيض حماية الاثنين.',
          instruction: 'العب الوزير إلى g5',
          hint: 'ينزل وزير d8 على القطر: e7 ثم f6 ثم g5.',
        },
        e5: {
          say: 'يبحث الأبيض عن التعقيدات: يأخذ حصانه على f7 ويهاجم وزيرك ورخك بنقلة واحدة. لا تنقذ أيًا منهما.',
        },
        e6: {
          say: 'خذ بيدق g2 بوزيرك. إنه يهدد الآن الرخ على h1، وقد دخل معسكر الأبيض.',
          instruction: 'خذ البيدق على g2',
          hint: 'ينزل وزير g5 على عموده كله حتى g2.',
        },
        e7: {
          say: 'يضع الأبيض رخه على f1 حيث يحميه ملكه. انظر جيدًا إلى المربع الذي سدّه للتو: f1. كان ملكه بحاجة إليه.',
        },
        e8: {
          say: 'استعد بيدق e4 مع كش. يستقر وزيرك على عمود الملك الأبيض.',
          instruction: 'خذ البيدق على e4',
          hint: 'يأخذ وزير g2 على القطر: f3 ثم e4.',
        },
        e9: {
          say: 'يعترض الأبيض بفيله على e2. وذلك الفيل مثبَّت: يقف بين وزيرك وملكه، ولن يتحرك حتى نهاية المباراة.',
        },
        e10: {
          say: 'حصانك على d4، الذي ظنه الجميع خطأً فادحًا، يقفز إلى f3.',
          instruction: 'العب الحصان إلى f3',
          hint: 'يرسم حصان d4 حرف L إلى f3.',
        },
        e11: {
          say: 'كش مات. عُدّ المربعات حول الملك الأبيض: d1 وزيره، و d2 بيدقه، و e2 فيله، و f1 رخه، و f2 بيدقه. كلها مشغولة بقطعه. ولا أحد يستطيع أخذ حصانك: فيل e2 مثبَّت، ورخ f1 يسده بيدقه.',
        },
        e12: {
          say: 'إنها صورة المات المخنوق نفسها من الجهة الأخرى: ملك قتله مدافعوه، بحصان. ستعرفها من الآن في الاتجاهين.',
        },
        e13: {
          say: 'والتفريعة التي ترفض الفخ، وهي التي تعرفها من الجهة الأخرى: أخذ الحصان بدل البيدق. يبادل الأبيض على d4، فلا وزير على g5 ولا مات، والأبيض هو الأفضل.',
        },
        e14: {
          say: 'قاعدتان تأخذهما معك. حين يُعرض عليك بيدق في الافتتاحية، اسأل نفسك لماذا قبل أن تأخذه. وحين تكون في الفخ فعلًا، أعد المادة فورًا، بالفيل على f7 مع كش، بدل مطاردة وزير الخصم.',
        },
      },
      'mat-legal': {
        title: 'مات ليغال',
        summary: 'القطعة المثبَّتة تستطيع الحركة. من ينسى ذلك يخسر في سبع نقلات.',
        opening: 'دفاع فيليدور',
        risk: 'وزيرك',
        theme: 'المات المخنوق',
        caution:
          'إنك تعطي وزيرك حقًا. إن رفض الأسود وأرجع الفيل، فقد ضحيت بلا مقابل. تأكد أن كل قطع المات في مكانها قبل أن تلعب Nxe5.',
        e1: {
          say: 'الفيل الأسود على g4 يصوّب نحو حصانك على f3، وخلف ذلك الحصان وزيرك على d1. فالحصان مثبَّت: إن تحرك خسرت وزيرك.',
        },
        e2: {
          say: 'لكن هذا التثبيت ليس مطلقًا. ليس ملكك في الخلف بل وزيرك، فللحصان كل الحق في الذهاب. السؤال الوحيد هو هل يستحق الأمر تسع نقاط.',
        },
        e3: {
          say: 'يأخذ الحصان المثبَّت بيدق e5. وفي الوقت نفسه يهاجم الحصان على c6 ويفتح قطر فيلك نحو f7.',
          instruction: 'خذ البيدق على e5 بالحصان',
          hint: 'يقفز حصان f3 على بيدق e5.',
        },
        e4: {
          say: 'أخذ الأسود الوزير. متقدم بتسع نقاط، والمباراة خاسرة في نقلتين. هذا هو الفخ كله: النقلة الطمّاعة هي الخاسرة.',
        },
        e5: {
          say: 'يبذل الفيل نفسه على f7. لا يستطيع الملك أخذه، فحصانك على e5 يحمي المربع.',
          instruction: 'خذ البيدق على f7 بالفيل',
          hint: 'يلتهم فيل c4 بيدق f7.',
        },
        e6: {
          say: 'لم يكن للملك الأسود إلا نقلة قانونية واحدة. يصعد إلى e7 وسط قطعه، وهناك يُحبس.',
        },
        e7: {
          say: 'يصل مهاجمك الثالث. يستقر حصان c3 على d5، ولا يستطيع أحد طرده.',
          instruction: 'العب الحصان إلى d5',
          hint: 'يرسم حصان c3 حرف L إلى d5.',
        },
        e8: {
          say: 'كش مات بفيل وحصانين ضد وزير. الملك الأسود محاصر بفريقه: وزيره يشغل d8 وفيله يشغل f8، وقطعك الثلاث تمسك كل ما بقي.',
        },
        e9: {
          say: 'والتفريعة التي تنقذ كل شيء، وهي الوحيدة: استعادة الحصان بدل أخذ الوزير. يعيد الأسود القطعة ويحتفظ بملكه، وتستمر المباراة متعادلة تقريبًا. كان يكفي رفض الهدية.',
        },
        e10: {
          say: 'أمران تحتفظ بهما. حين تكون قطعة خصم مثبَّتة أمام غير الملك فإنها تستطيع الحركة، فتحقق دائمًا مما تهدده عند خروجها. وحين يُعرض عليك وزير في الافتتاحية، عُدّ القطع التي تنظر إلى ملكك قبل أن تأخذه.',
        },
      },
    },
    pieges: {
      title: 'نصب الفخاخ وتجنبها',
      description:
        'أربعة عشر فخًا في الافتتاحيات، تتعلمها من الجهتين: تنصبها حتى الفوز، ثم تراها قادمة فتتجنبها. كل منها في افتتاحية تُلعب فعلًا، وكل شرح يخبرك كم يكلفك إن لم يقع الخصم.',
      'piege-fegatello': {
        title: 'الفيغاتيلو',
        summary:
          'قطعتان على f7، وحصان مضحى به، وملك أسود في العراء في النقلة السابعة. ثم النقلة الوحيدة التي تفنّد كل ذلك.',
        opening: 'الافتتاحية الإيطالية، دفاع الحصانين',
        risk: 'حصان',
        theme: 'ملك مسحوب إلى الخارج',
        caution:
          'تعطي قطعة مقابل هجوم لا مقابل مادة. إن عرف الأسود الدفاع Na5 نقصتك قطعة بلا مقابل، لا أكثر.',
        e1: {
          say: 'الفيغاتيلو، أي «الكبد» بالإيطالية. يضحي الأبيض بحصان على f7 ليسحب الملك الأسود. نبدأ بنصبه.',
        },
        e2: {
          say: 'بيدق الملك كالعادة.',
          instruction: 'العب e4',
        },
        e3: {
          say: 'الحصان إلى f3، يهاجم e5.',
          instruction: 'العب الحصان إلى f3',
        },
        e4: {
          say: 'والفيل إلى c4. انظر جيدًا إلى قطره: ينتهي عند f7.',
          instruction: 'العب الفيل إلى c4',
        },
        e5: {
          say: 'يطوّر الأسود حصانه ويتجاهل f7. هذا ممكن، لكنه يتطلب معرفة ما يلي.',
        },
        e6: {
          say: 'الحصان إلى g5. الآن تهاجم قطعتان f7، ولا يحمي f7 إلا الملك.',
          instruction: 'العب الحصان إلى g5',
        },
        e7: {
          say: 'يقوم الأسود بهجوم مضاد في الوسط. خذ البيدق.',
          instruction: 'خذ على d5 ببيدق e',
        },
        e8: {
          say: 'هذا هو الخطأ. الاستعادة على d5 بالحصان تترك f7 بلا دفاع كافٍ. الفخ كله يقوم على هذه النقلة وحدها.',
        },
        e9: {
          say: 'الحصان يأخذ f7. تعطي قطعة، وتعرف لماذا.',
          instruction: 'خذ على f7 بالحصان',
        },
        e10: {
          say: 'الوزير إلى f3. كش، وفي الوقت نفسه يهاجم الحصان المثبَّت على d5.',
          instruction: 'العب الوزير إلى f3',
        },
        e11: {
          say: 'الملك الأسود في منتصف الرقعة في النقلة الثامنة، والحصان على d5 مهاجَم مرتين، وما زال للأبيض كل قطعه ليطوّرها. هذا أكثر من كافٍ مقابل قطعة.',
        },
        e12: {
          say: 'الآن نتبادل الجهتين. تلعب بالأسود، وعليك أن تتجنب كل ذلك.',
        },
        e13: {
          say: 'رد في الوسط.',
          instruction: 'العب e5',
        },
        e14: {
          say: 'احمِ بيدقك.',
          instruction: 'العب الحصان إلى c6',
        },
        e15: {
          say: 'طوّر حصان جناح الملك.',
          instruction: 'العب الحصان إلى f6',
        },
        e16: {
          say: 'يصل الحصان إلى g5. الرد الوحيد هو الضرب في الوسط.',
          instruction: 'العب d5',
          hint: 'يتقدم بيدق d7 مربعين: ويهاجم الفيل على c4 في طريقه.',
        },
        e17: {
          say: 'وهذه النقلة التي تفنّد الفخ كله: الحصان إلى a5. يهاجم الفيل على c4 بدل الاستعادة على d5.',
          instruction: 'العب الحصان من c6 إلى a5',
          hint: 'لا تستعد البيدق: هذا بالضبط ما ينتظره الأبيض. هاجم الفيل.',
        },
        e18: {
          say: 'على الفيل أن يهرب، ولم تعد تهاجم f7 إلا قطعة واحدة، وفي أسوأ الأحوال يرد الأسود بيدق d5. نقلة واحدة، ولم يعد للفيغاتيلو وجود.',
        },
      },
      'piege-elephant': {
        title: 'فخ الفيل',
        summary: 'بيدق يبدو كأنه يسقط وحده، ووزير يُعطى لكسب قطعة. أربح فخ في غامبيت الوزير.',
        opening: 'غامبيت الوزير المرفوض',
        risk: 'لا شيء',
        theme: 'مدافع مثقل',
        caution:
          'لا تستفز شيئًا: تنتظر أخذًا على d5 لا سبب للأبيض كي يلعبه. إنه فخ تستفيد منه، لا فخ تنصبه.',
        e1: {
          say: 'هذا الفخ يُتلقى أكثر مما يُنصب. تلعب بالأسود، وستدع الأبيض يأخذ بيدقًا لا يستطيع أخذه.',
        },
        e2: {
          say: 'رد بالتناظر.',
          instruction: 'العب d5',
        },
        e3: {
          say: 'غامبيت الوزير. ادعم بيدقك على d5 ببيدق e.',
          instruction: 'العب e6',
        },
        e4: {
          say: 'طوّر حصان جناح الملك.',
          instruction: 'العب الحصان إلى f6',
        },
        e5: {
          say: 'يثبّت الفيل حصانك على f6 أمام وزيرك. وهذا التثبيت هو ما سيصدقه الأبيض.',
        },
        e6: {
          say: 'الحصان من b8 إلى d7. يضيف مدافعًا إلى f6، وينصب الفخ.',
          instruction: 'العب الحصان من b8 إلى d7',
          hint: 'يذهب حصان b8 إلى d7، لا إلى أي مكان آخر.',
        },
        e7: {
          say: 'استعد ببيدق e.',
          instruction: 'خذ على d5 ببيدق e6',
        },
        e8: {
          say: 'ها هو. يأخذ الأبيض على d5 لأن حصانك على f6 مثبَّت. لكنه ليس مثبَّتًا حقًا: ما يقف خلفه أقل قيمة مما ستربحه.',
        },
        e9: {
          say: 'خذ الحصان بحصانك على f6. نعم، ستخسر الوزير.',
          instruction: 'خذ على d5 بحصان f6',
          hint: 'الحصان المثبَّت يتحرك رغم ذلك. افعلها.',
        },
        e10: {
          say: 'والآن النقلة التي يقوم عليها الفخ كله: الفيل إلى b4، كش.',
          instruction: 'العب الفيل من f8 إلى b4',
        },
        e11: {
          say: 'على الأبيض أن يعترض بوزيره. خذه.',
          instruction: 'خذ الوزير على d2',
        },
        e12: {
          say: 'وتستعيد الفيل المقيم على مربعك d8.',
          instruction: 'خذ على d8 بالملك',
        },
        e13: {
          say: 'احسبها: أعطيت وزيرًا وفيلًا، واستعدت وزيرًا وحصانًا وفيلًا. قطعة زائدة، والمباراة مكسوبة. احفظ الدرس العام: التثبيت أمام الوزير لا يمنع الحركة، بل يدعو إلى الحساب.',
        },
      },
      'piege-kieninger': {
        title: 'فخ كينينغر',
        summary:
          'مات مخنوق في النقلة الثامنة وسط الافتتاحية، لأن بيدقًا أُخذ على الجناح فتح عمودًا لم ينظر إليه أحد.',
        opening: 'غامبيت بودابست',
        risk: 'بيدق',
        theme: 'المات المخنوق',
        caution:
          'يعطي البودابست بيدقًا في النقلة الثانية ولا يستعيده دائمًا. أمام دفاع صحيح تلعب وضعية أسوأ قليلًا.',
        e1: {
          say: 'غامبيت بودابست، وأجمل مات في الافتتاحيات. تلعب بالأسود.',
        },
        e2: {
          say: 'الحصان إلى f6 أولًا.',
          instruction: 'العب الحصان إلى f6',
        },
        e3: {
          say: 'والآن الغامبيت: e5. تعرض بيدقًا لتنشيط قطعك.',
          instruction: 'العب e5',
        },
        e4: {
          say: 'الحصان إلى g4. يعود لأخذ بيدق e5.',
          instruction: 'العب الحصان من f6 إلى g4',
        },
        e5: {
          say: 'يحمي الأبيض بيدقه. أحضر مهاجمًا ثانيًا.',
          instruction: 'العب الحصان إلى c6',
        },
        e6: {
          say: 'الفيل إلى b4، كش. ليست نقلة بلا هدف: ستجبر الأبيض على السد بحصانه من b1.',
          instruction: 'العب الفيل إلى b4',
        },
        e7: {
          say: 'الوزير إلى e7. يستقر على العمود e. تذكّر هذا العمود، فالمات كله هناك.',
          instruction: 'العب الوزير إلى e7',
        },
        e8: {
          say: 'يهاجم الأبيض فيلك بـ a3. نقلة طبيعية، وهي الخطأ: ينشغل بالجناح وملكه ما زال في الوسط.',
        },
        e9: {
          say: 'تجاهل الفيل. استعد بيدق e5 بحصان g4.',
          instruction: 'خذ على e5 بحصان g4',
          hint: 'الذي يأخذ هو حصان g4، لا حصان c6.',
        },
        e10: {
          say: 'يأخذ الأبيض الفيل. والآن: الحصان إلى d3. كش مات.',
          instruction: 'العب الحصان من e5 إلى d3',
          hint: 'يقفز حصان e5 إلى d3. انظر إلى العمود e قبل أن تشك.',
        },
        e11: {
          say: 'مات مخنوق. ليس للملك مربع: وزيره وفيله وحصانه يحيطون به. ولا يستطيع بيدق e2 أخذ الحصان، لأن ترك e2 يفتح العمود على وزيرك في e7.',
        },
      },
      'piege-lasker': {
        title: 'فخ لاسكر',
        summary:
          'الفخ الوحيد في الافتتاحيات الذي تخسر فيه الترقية إلى وزير وتفوز الترقية إلى حصان. ترقية أدنى في النقلة السابعة.',
        opening: 'غامبيت الوزير المرفوض، غامبيت ألبين المضاد',
        risk: 'بيدق',
        theme: 'ترقية دنيا',
        caution:
          'الألبين غامبيت: تعطي بيدقًا بلا ضمان. ولا ينجح الفخ إلا إذا لعب الأبيض Bd2 الطبيعية في النقلة الخامسة.',
        e1: {
          say: 'غامبيت ألبين المضاد. تلعب بالأسود، وسينتهي بك الأمر إلى ترقية بيدق إلى حصان، لا إلى وزير.',
        },
        e2: {
          say: 'رد بـ d5.',
          instruction: 'العب d5',
        },
        e3: {
          say: 'والألبين: e5.',
          instruction: 'العب e5',
        },
        e4: {
          say: 'ادفع بيدق d إلى d4. سيكون من الصعب جدًا إزاحته من هناك.',
          instruction: 'العب d4',
        },
        e5: {
          say: 'يلعب الأبيض e3 ليتخلص من بيدق d4. هذا هو خطأ الفخ: النقلة تفتح قطرًا نحو ملكه.',
        },
        e6: {
          say: 'الفيل إلى b4، كش.',
          instruction: 'العب الفيل إلى b4',
        },
        e7: {
          say: 'خذ على e3 ببيدق d4.',
          instruction: 'خذ على e3',
        },
        e8: {
          say: 'يأخذ الأبيض فيلك ويظن أنه بخير. أما بيدقك على e3 فعلى بعد مربعين من الترقية، و f2 لا يمسكه إلا الملك.',
        },
        e9: {
          say: 'خذ على f2، كش.',
          instruction: 'خذ على f2 ببيدق e3',
        },
        e10: {
          say: 'والآن النقلة موضوع الدرس: خذ الحصان على g1 ورقِّ إلى **حصان**. مع كش.',
          instruction: 'خذ على g1 ورقِّ إلى حصان',
          hint: 'على المربع g1 يقف الحصان الأبيض. اختر الحصان في قائمة الترقية لا الوزير.',
        },
        e11: {
          say: 'يستعيد الرخ. الفيل إلى g4، كش، وضاع الوزير الأبيض.',
          instruction: 'العب الفيل إلى g4',
        },
        e12: {
          say: 'الملك في كش على القطر، ومهما فعل سيأخذ الفيل الوزير على d1. الترقية إلى وزير كانت ستعطي كشًا أيضًا، لكن الأبيض كان سيأخذه ولا يبقى شيء. إنها الترقية الأدنى الوحيدة في الافتتاحيات التي يجب أن تعرفها.',
        },
      },
      'piege-arche-de-noe': {
        title: 'سفينة نوح',
        summary:
          'تتقدم ثلاثة بيادق سوداء، فيجد الفيل الأبيض نفسه بلا مربع واحد. أقدم فخ في الافتتاحية الإسبانية.',
        opening: 'الافتتاحية الإسبانية',
        risk: 'لا شيء',
        theme: 'قطعة محاصرة',
        caution:
          'يلزم أن يتراجع الفيل الأبيض إلى b3 وأن يتقدم بيدقاك a و b دون لعب مضاد. لا يحدث هذا أمام الجميع.',
        e1: {
          say: 'الافتتاحية الإسبانية. تلعب بالأسود، وستحبس الفيل الأبيض بالبيادق. يسمى سفينة نوح لأن الفخ قديم قدم الطوفان.',
        },
        e2: {
          say: 'رد بـ e5.',
          instruction: 'العب e5',
        },
        e3: {
          say: 'احمِ بيدقك.',
          instruction: 'العب الحصان إلى c6',
        },
        e4: {
          say: 'الفيل على b5 يهاجم مدافع e5. اطرده بـ a6.',
          instruction: 'العب a6',
        },
        e5: {
          say: 'ادعم بيدق e5 مرة ثانية.',
          instruction: 'العب d6',
        },
        e6: {
          say: 'يفتح الأبيض الوسط. رد بـ b5: بدأت المربعات تنقص الفيل.',
          instruction: 'العب b5',
        },
        e7: {
          say: 'يلجأ الفيل إلى b3. انظر إلى مربعات هروبه: a2 و c2 تشغلهما بيادقه، و a4 و c4 ستمسكهما بيادقك. لم يبق له شيء.',
        },
        e8: {
          say: 'بادل في الوسط: الحصان يأخذ d4.',
          instruction: 'خذ على d4 بالحصان',
        },
        e9: {
          say: 'استعد ببيدقك.',
          instruction: 'خذ على d4 ببيدق e5',
        },
        e10: {
          say: 'هذا هو الخطأ: يستعيد الوزير على d4 بدل الاهتمام بالفيل. الآن تطارده، وكل نقلة مطاردة تدفع بيادقك نحو الفيل.',
        },
        e11: {
          say: 'البيدق إلى c5: يهاجم الوزير.',
          instruction: 'العب c5',
        },
        e12: {
          say: 'الفيل إلى e6: تطارده مرة أخرى وأنت تطوّر.',
          instruction: 'العب الفيل إلى e6',
        },
        e13: {
          say: 'سد الكش بفيلك.',
          instruction: 'العب الفيل إلى d7',
        },
        e14: {
          say: 'والبيدق الأخير: c4. وقع الفيل على b3 في الشبكة.',
          instruction: 'العب c4',
        },
        e15: {
          say: 'ليس للفيل مربع: بيادقه تسد a2 و c2، وبيادقك تمسك a4 و c4. سيسقط في النقلة التالية. احفظ الآلية لا ترتيب النقلات: البيادق تستطيع حبس قطعة، والفيل الذي يتراجع على الجناح كثيرًا ما يكون قد ضاع.',
        },
      },
      'piege-englund': {
        title: 'فخ إنغلوند',
        summary:
          'تعطي بيدقًا في النقلة الأولى، وإن طوّر الأبيض الفيل بشكل طبيعي مات في النقلة الثامنة.',
        opening: 'غامبيت إنغلوند',
        risk: 'بيدق',
        theme: 'مات الصف الأخير',
        caution:
          'هذا الفخ يكلف بيدقًا فورًا، واللاعب الجيد لا يعيده. إن لعب Nc3 في النقلة السادسة فوضعيتك أسوأ بلا مقابل. احتفظ به للمباريات السريعة.',
        e1: {
          say: 'يفتتح الأبيض بـ d4. يرد غامبيت إنغلوند بعرض بيدق على الفور، وينصب فخًا ينتهي بالمات.',
        },
        e2: {
          say: 'ادفع e5. سيأخذه الأبيض، وهذا بالضبط ما نريده.',
          instruction: 'العب e5',
        },
        e3: {
          say: 'ذهب البيدق. لا نستعيده بل نهاجم. الحصان إلى c6 ضد بيدق e5.',
          instruction: 'العب الحصان إلى c6',
        },
        e4: {
          say: 'يحمي بالحصان على f3. أضف مهاجمًا: الوزير إلى e7.',
          instruction: 'العب الوزير إلى e7',
        },
        e5: {
          say: 'يحمي مجددًا بالفيل على f4. الآن يضرب الوزير على b4: كش، ويصيب الفيل على f4 والبيدق على b2 معًا.',
          instruction: 'العب الوزير إلى b4 مع كش',
        },
        e6: {
          say: 'يسد بالفيل على d2. خذ البيدق على b2: وزيرك يدخل معسكره.',
          instruction: 'خذ على b2 بالوزير',
        },
        e7: {
          say: 'هذا هو الخطأ. يأتي الفيل إلى c3 ليهاجم وزيرك ويسد العمود. تبدو نقلة قوية. وهي تخسر.',
        },
        e8: {
          say: 'الفيل إلى b4. تثبّت الفيل على c3 أمام الملك: لا يستطيع الحركة، ووزيرك في أمان.',
          instruction: 'العب الفيل إلى b4',
          hint: 'يخرج فيل f8 إلى b4، على القطر المؤدي إلى الملك الأبيض على e1.',
        },
        e9: {
          say: 'يحمي الفيل بالوزير. خذه رغم ذلك.',
          instruction: 'خذ على c3 بالفيل',
        },
        e10: {
          say: 'يستعيد بالوزير، ويفرغ المربع c1. الوزير إلى c1: كش مات.',
          instruction: 'العب الوزير إلى c1',
          hint: 'صف الأبيض الأخير يسده حصانه على b1. لا يستطيع رخ a1 أن يأتي للنجدة.',
        },
        e11: {
          say: 'انظر لماذا هو مات: لم يتحرك حصان b1 قط، ويمنع رخه على a1 من الوصول إلى c1. ليس للملك مهرب ولا مدافع. مات الصف الأخير في ثماني نقلات.',
        },
        e12: {
          say: 'الآن تلعب بالأبيض، والوزير الأسود على b2. الفيل إلى c3 يخسر. هناك نقلة تصمد.',
        },
        e13: {
          say: 'الحصان إلى c3. يسد القطر كالفيل تمامًا، لكن لا يمكن تثبيته أمام الملك بالطريقة القاتلة نفسها.',
          instruction: 'العب الحصان إلى c3',
          hint: 'يجب أن تأتي قطعة خفيفة إلى c3. ليست التي تظنها.',
        },
        e14: {
          say: 'يأتي الفيل إلى b4 مع ذلك، لكن التثبيت لم يعد قاتلًا: رخك على a1 يحرس الصف الأخير ووزيرك ليس محبوسًا. تبقى متقدمًا ببيدق. الدرس العام: حين يُعرض عليك بيدق مبكرًا جدًا، فالخطر ليس البيدق بل القطعة التي يدعونك إلى تحريكها.',
        },
      },
      'piege-canne-a-peche': {
        title: 'صنارة الصيد',
        summary: 'تعلّق حصانًا على g4 طُعمًا، وتضيف البيدق على h5، ومن يعضّ يموت على العمود h.',
        opening: 'الافتتاحية الإسبانية',
        risk: 'حصان',
        theme: 'عمود مفتوح على الملك المبيَّت',
        caution:
          'إن لم يأخذ الأبيض الحصان فلديك حصان معلق وبيدق h متقدم بلا مقابل. لا ينجح الفخ إلا ضد من يأخذ بلا تفكير.',
        e1: {
          say: 'صنارة الصيد: الحصان الواقف على g4 هو الطُّعم، وبيدق h5 هو الخيط. من يعضّ يفتح العمود h على ملكه.',
        },
        e2: {
          say: 'نبدأ بافتتاحية إسبانية عادية تمامًا. رد في الوسط.',
          instruction: 'العب e5',
        },
        e3: {
          say: 'احمِ بيدقك بالحصان.',
          instruction: 'العب الحصان إلى c6',
        },
        e4: {
          say: 'يأتي الفيل إلى b5. طوّر حصان جناح الملك.',
          instruction: 'العب الحصان إلى f6',
        },
        e5: {
          say: 'يبيّت الأبيض. الآن الطُّعم: الحصان إلى g4. لا يهدد شيئًا يُذكر، ويمكن مهاجمته.',
          instruction: 'العب الحصان إلى g4',
        },
        e6: {
          say: 'بيدق h3 يهاجم حصانك. لاعب عادي كان سيُرجعه. أما أنت فستتركه هناك.',
        },
        e7: {
          say: 'ادفع h5. تحمي الحصان مرة، وقبل كل شيء تستعد لفتح العمود h.',
          instruction: 'العب h5',
          hint: 'يتقدم بيدق h7 مربعين. ويبقى الحصان في مكانه.',
        },
        e8: {
          say: 'أخذ الحصان. استعد ببيدق h: ينفتح العمود h، ورخك على h8 ينظر إلى ملكه من الآن.',
          instruction: 'استعد على g4 ببيدق h',
        },
        e9: {
          say: 'يتراجع حصانه إلى e1 ليغطي h4. أحضر الوزير إلى h4 رغم ذلك.',
          instruction: 'العب الوزير إلى h4',
        },
        e10: {
          say: 'يلعب f3 ليطرد بيدقك. ادفعه إلى g3: يهاجم h2، المربع الذي يريده وزيرك.',
          instruction: 'العب g3',
          hint: 'يتقدم بيدق g4 مربعًا. لا يأخذ شيئًا، بل يحمي.',
        },
        e11: {
          say: 'الوزير إلى h2. يحميه بيدق g3، فلا يستطيع الملك أخذه، وليس له مربع. مات.',
          instruction: 'العب الوزير إلى h2',
        },
        e12: {
          say: 'هذه الآلية مهمة أبعد من هذا الفخ بكثير: بيدق يحمي المربع الذي ينزل عليه الوزير يحوّل كشًا عاديًا إلى مات. هنا هو بيدق g3، وقد جاء من حصان ضُحي به قبل ثلاث نقلات.',
        },
        e13: {
          say: 'تلعب بالأبيض. الحصان على g4 مهاجَم ويحميه h5. أخذه يفتح عمودك h. لا تأخذه.',
        },
        e14: {
          say: 'العب d4 في الوسط. تتجاهل الطُّعم وتفتح وضعيتك: هذا دائمًا الرد الصحيح على هجوم جناح مبكر.',
          instruction: 'العب d4',
          hint: 'رد على هجوم الجناح بنقلة في الوسط.',
        },
        e15: {
          say: 'يذهب الحصان إلى الصيد على f2، لكنه مجرد بيدق، ووضعيتك متينة. احفظ القاعدة: رد على هجوم الجناح في الوسط. وهي تصلح في الاتجاهين.',
        },
      },
      'piege-damiano': {
        title: 'دفاع داميانو',
        summary: 'يحمي الأسود البيدق بـ f6. تعطي حصانًا وتسترد رخًا بعد أربع نقلات.',
        opening: 'افتتاحية مفتوحة',
        risk: 'لا شيء',
        theme: 'ملك بلا مربع هروب',
        caution:
          'هذا ليس فخًا تنصبه: إنه عقاب عليك أن تعرف كيف تنزله حين يظهر. f6 نقلة سيئة، لا طُعم.',
        e1: {
          say: 'دفاع داميانو ليس دفاعًا بل خطأ. لكنه شائع جدًا دون 1000 فيجب أن تعرف كيف تعاقبه.',
        },
        e2: {
          say: 'بيدق الملك.',
          instruction: 'العب e4',
        },
        e3: {
          say: 'الحصان إلى f3، يهاجم e5.',
          instruction: 'العب الحصان إلى f3',
        },
        e4: {
          say: 'وها هي f6. يحمي الأسود البيدق، بالنقلة الوحيدة التي تحرم ملكه من f6 وتفتح لوزيرك القطر نحو e8.',
        },
        e5: {
          say: 'خذ على e5 بالحصان. إنك تضحي به، وتعرف لماذا.',
          instruction: 'خذ على e5 بالحصان',
          hint: 'يأخذ حصان f3 بيدق e5. نعم، سيُستعاد فورًا.',
        },
        e6: {
          say: 'استعاد. الوزير إلى h5، كش. ليس للملك مهرب جيد: بيدق f6 غادر وترك القطر مفتوحًا.',
          instruction: 'العب الوزير إلى h5 مع كش',
        },
        e7: {
          say: 'يسد بـ g6. خذ بيدق e5 مع كش، وانظر إلى القطر: وزيرك يراقب الآن الرخ على h8.',
          instruction: 'خذ على e5 بالوزير',
        },
        e8: {
          say: 'يسد الكش بالوزير. خذ الرخ.',
          instruction: 'خذ على h8 بالوزير',
          hint: 'يجري وزير e5 عبر f6 و g7 إلى h8.',
        },
        e9: {
          say: 'احسبها: أعطيت حصانًا وأخذت بيدقين ورخًا. مكسب واضح، ووضعية الأسود خراب.',
        },
        e10: {
          say: 'الآن تلعب بالأسود، والحصان أخذ للتو على e5. الاستعادة بالبيدق تخسر. هناك نقلة تصمد.',
        },
        e11: {
          say: 'الوزير إلى e7. لا تستعيد: تهاجم الحصان وتضع عينك على بيدق e4، ويبقى ملكك محميًا.',
          instruction: 'العب الوزير إلى e7',
          hint: 'لا تأخذ الحصان. هاجمه.',
        },
        e12: {
          say: 'على الحصان أن يرحل، ثم تربح بيدق e4. ما زلت أسوأ قليلًا، لكنك حي. الدرس: حين تُقدَّم لك قطعة قرب ملكك، احسب أولًا ماذا يحدث إن لم تأخذها.',
        },
      },
      'piege-petroff': {
        title: 'فخ بتروف',
        summary: 'ينسخ الأسود نقلاتك نقلة زائدة. كش مكشوف، ويسقط وزيره.',
        opening: 'دفاع بتروف',
        risk: 'لا شيء',
        theme: 'كش مكشوف',
        caution:
          'لدى الأسود دفاع بسيط ومعروف. لا تعتمد على هذا أمام من يلعب بتروف حقًا: إنه فخ ضد التقليد لا ضد النظرية.',
        e1: {
          say: 'بتروف: يرد الأسود على الحصان بحصان. الفكرة سليمة، لكن النسخ نقلة زائدة يكلف الوزير.',
        },
        e2: {
          say: 'بيدق الملك.',
          instruction: 'العب e4',
        },
        e3: {
          say: 'الحصان إلى f3. يرد بالحصان إلى f6: لا يحمي بيدقه بل يهاجم بيدقك.',
          instruction: 'العب الحصان إلى f3',
        },
        e4: {
          say: 'خذ على e5. سيغريه أن يستعيد بالتناظر.',
          instruction: 'خذ على e5 بالحصان',
        },
        e5: {
          say: 'وأخذ على e4. هذا هو الخطأ الكلاسيكي: الحصانان في الوسط، لكن الدور عليك.',
        },
        e6: {
          say: 'الوزير إلى e2. يقف على عمود الملك الأسود وحصانك بينهما، وهذا بالضبط ما تريده.',
          instruction: 'العب الوزير إلى e2',
          hint: 'ضع وزيرك على خط واحد مع ملكه على العمود e.',
        },
        e7: {
          say: 'يرجع الحصان إلى f6. الآن لا شيء بين وزيرك وملكه إلا حصانك على e5. إن تحرك كان كشًا.',
        },
        e8: {
          say: 'الحصان إلى c6. كش مكشوف، وعند وصوله يهاجم الحصان وزيره.',
          instruction: 'العب الحصان إلى c6',
          hint: 'يغادر حصان e5 مهاجمًا الوزير على d8، ويكشف كش وزيرك.',
        },
        e9: {
          say: 'عليه أن يرد على الكش. وما زال الوزير معلقًا.',
          instruction: 'خذ الوزير على d8',
        },
        e10: {
          say: 'وزير مقابل حصان. الآلية التي تحفظها: القطعة التي تغادر مع كش تستطيع الذهاب إلى أي مكان، حتى مربع محمي.',
        },
        e11: {
          say: 'تلعب بالأسود. حصانك على e4، ووزيره على e2، وملكك في الخلف. إرجاع الحصان يخسر الوزير.',
        },
        e12: {
          say: 'الوزير إلى e7. تضع وزيرك أمام ملكك: الآن إن غادر حصانه فلا كشف على الملك، بل تبادل وزيرين فقط.',
          instruction: 'العب الوزير إلى e7',
          hint: 'لا تحرك الحصان. احمِ العمود e بطريقة أخرى.',
        },
        e13: {
          say: 'عليه أن يتراجع، فتستعيد البيدق، والمباراة متعادلة. تذكّر: حين يثبّت وزير بعيد قطعتك، كثيرًا ما يكون الرد أن تضع وزيرك بينهما، لا أن تهرب.',
        },
      },
      'piege-mortimer': {
        title: 'فخ مورتيمر',
        summary: 'تُرجع عمدًا حصانًا مطوَّرًا لتعرض بيدقًا. من يأخذه يخسر قطعة.',
        opening: 'الافتتاحية الإسبانية',
        risk: 'بيدق ونقلة',
        theme: 'هجوم مزدوج مع كش',
        caution:
          'إرجاع الحصان إلى e7 نقلة سيئة موضوعيًا: تخسر نقلة وتسد طريق فيلك. إن رفض الأبيض فوضعيتك أسوأ فحسب.',
        e1: {
          say: 'يطلب منك فخ مورتيمر أن تلعب نقلة قبيحة: أن تُرجع حصانًا مطوَّرًا لتعرض بيدقًا لا يمكن أخذه.',
        },
        e2: {
          say: 'افتتاحية إسبانية عادية. رد في الوسط.',
          instruction: 'العب e5',
        },
        e3: {
          say: 'احمِ بيدقك.',
          instruction: 'العب الحصان إلى c6',
        },
        e4: {
          say: 'الفيل إلى b5. طوّر حصان جناح الملك.',
          instruction: 'العب الحصان إلى f6',
        },
        e5: {
          say: 'يلعب d3 بهدوء. انظر جيدًا: صار المربع d2 فارغًا، والقطر a5-e1 يمتد حتى ملكه. الفخ كله هناك.',
        },
        e6: {
          say: 'أرجع حصان c6 إلى e7. تتخلى عن بيدق e5. هذا مقصود.',
          instruction: 'العب الحصان من c6 إلى e7',
          hint: 'الحصان الذي يتراجع هو حصان c6، لا حصان f6.',
        },
        e7: {
          say: 'أخذ البيدق. العب c6: تهاجم فيله، وقبل كل شيء تفتح الطريق إلى a5 لوزيرك.',
          instruction: 'العب c6',
          hint: 'يتقدم بيدق c7 مربعًا ويهاجم الفيل على b5.',
        },
        e8: {
          say: 'يتراجع الفيل إلى c4، ويخلو b5. الوزير إلى a5: كش، وينظر إلى الحصان على e5 عبر الصف الخامس.',
          instruction: 'العب الوزير إلى a5 مع كش',
        },
        e9: {
          say: 'يسد بالحصان على c3. خذ الحصان على e5.',
          instruction: 'خذ على e5 بالوزير',
        },
        e10: {
          say: 'قطعة مقابل بيدق. النقلة التي جعلت كل ذلك ممكنًا هي d3 التي لعبها: من دونها لم تكن a5 كشًا، ولم يكن الفخ موجودًا.',
        },
        e11: {
          say: 'تلعب بالأبيض. تراجع الحصان الأسود للتو إلى e7 وبيدق e5 يبدو مجانيًا. لا تأخذه.',
        },
        e12: {
          say: 'بيّت. تتجاهل البيدق المسموم وتؤمّن ملكك: ما أعطاك إياه الأسود هو نقلة لا بيدق.',
          instruction: 'بيّت قصيرًا',
          hint: 'بيدق e5 طُعم. العب أمتن نقلة في الوضعية.',
        },
        e13: {
          say: 'ملكك في أمان، وحصانه خسر نقلتين، وسيسقط بيدق e5 لاحقًا بشروط جيدة. القاعدة: البيدق المعروض بنقلة تبدو سيئة مسموم دائمًا تقريبًا.',
        },
      },
      'piege-siberien': {
        title: 'الفخ السيبيري',
        summary: 'ضد غامبيت سميث-مورا، يلتقي وزيرك وحصانك على h2. يأتي المات في النقلة العاشرة.',
        opening: 'الصقلي، غامبيت سميث-مورا',
        risk: 'لا شيء، فأنت متقدم ببيدق أصلًا',
        theme: 'مات بالوزير المدعوم',
        caution:
          'لا ينجح الفخ إلا إذا لعب الأبيض h3 في النقلة التاسعة. من يعرف سميث-مورا يلعب g3 فلا تكسب شيئًا، لكنك تحتفظ ببيدقك.',
        e1: {
          say: 'غامبيت سميث-مورا: يعطي الأبيض بيدقًا مقابل التطوير. والفخ السيبيري عقاب من يلعبه دون أن يعرفه.',
        },
        e2: {
          say: 'الدفاع الصقلي.',
          instruction: 'العب c5',
        },
        e3: {
          say: 'يدفع d4. خذ.',
          instruction: 'خذ على d4 ببيدق c',
        },
        e4: {
          say: 'وهذا هو الغامبيت: c3، يعرض بيدقًا ثانيًا لفتح الخطوط. نقبل.',
        },
        e5: {
          say: 'خذ على c3.',
          instruction: 'خذ على c3 ببيدق d',
        },
        e6: {
          say: 'يستعيد بالحصان. طوّر حصانك.',
          instruction: 'العب الحصان إلى c6',
        },
        e7: {
          say: 'العب e6. متينة، وتفتح طريق فيل جناح الملك.',
          instruction: 'العب e6',
        },
        e8: {
          say: 'يصل فيله إلى c4. الوزير إلى c7: يقف على القطر المتجه مباشرة إلى h2، أمام ملكه بعد أن يبيّت.',
          instruction: 'العب الوزير إلى c7',
          hint: 'يخرج الوزير إلى c7، على القطر c7-h2.',
        },
        e9: {
          say: 'يبيّت الأبيض. طوّر حصان جناح الملك.',
          instruction: 'العب الحصان إلى f6',
        },
        e10: {
          say: 'يلعب الوزير إلى e2. الآن الطُّعم: الحصان إلى g4. يحمي المربع h2 حيث يريد وزيرك أن يذهب.',
          instruction: 'العب الحصان إلى g4',
          hint: 'يقفز حصان f6 إلى g4. انظر أي مربع يحميه عند وصوله.',
        },
        e11: {
          say: 'يلعب h3 ليطرده. هذا هو الخطأ: يغادر البيدق h2، ولم يبق لوزيرك إلا أن ينزل هناك، بشرط أن تكسب نقلة.',
        },
        e12: {
          say: 'الحصان إلى d4. لا تتراجع: تهاجم وزيره، وتكسب بالضبط النقلة التي تحتاجها.',
          instruction: 'العب الحصان من c6 إلى d4',
          hint: 'يقفز حصان c6 إلى d4 ويهاجم الوزير على e2.',
        },
        e13: {
          say: 'يأخذ حصانك. الوزير إلى h2: يحميه الحصان على g4، فلا يستطيع الملك أخذه. مات.',
          instruction: 'العب الوزير إلى h2',
        },
        e14: {
          say: 'قطعتان تكفيان إن حمت إحداهما المربع الذي تنزل عليه الأخرى. إنه أربح شكل في الشطرنج، وستراه في كل مكان.',
        },
        e15: {
          say: 'تلعب بالأبيض. وصل حصانه للتو إلى g4 ووزيره يراقب h2. النقلة h3 تخسر فورًا.',
        },
        e16: {
          say: 'العب g3. يدخل البيدق في القطر c7-h2: لم يعد للوزير طريق، ولم يعد الفخ موجودًا.',
          instruction: 'العب g3',
          hint: 'لا تطارد الحصان. اقطع قطر الوزير.',
        },
        e17: {
          say: 'مات التهديد وتستطيع مواصلة الغامبيت. تذكّر الرد العام: أمام وزير وقطعة يعملان معًا، سد الخط أفضل من مطاردة القطعة.',
        },
      },
      'piege-francaise-avance': {
        title: 'فخ الفرنسي المتقدم',
        summary: 'تهاجم بيدق d4 ثلاث مرات. إن طوّر الفيل إلى d3 انهارت السلسلة وكسبت بيدقًا.',
        opening: 'الدفاع الفرنسي، تفريعة التقدم',
        risk: 'لا شيء',
        theme: 'مدافع مثقل',
        caution: 'هذا الفخ يكسب بيدقًا لا قطعة. لكنه يتكرر دائمًا، والنقلة الخاسرة Bd3 طبيعية تمامًا.',
        e1: {
          say: 'الفرنسي المتقدم. يغلق الأبيض الوسط، وتدور المباراة كلها حول بيدق واحد: بيدق d4.',
        },
        e2: {
          say: 'يبدأ الفرنسي بـ e6.',
          instruction: 'العب e6',
        },
        e3: {
          say: 'ثم d5 لتحدي الوسط.',
          instruction: 'العب d5',
        },
        e4: {
          say: 'يدفع e5 ويغلق الوسط. بيدق e5 يحميه d4، و d4 هو الهدف الحقيقي للتفريعة كلها.',
        },
        e5: {
          say: 'هاجم القاعدة: c5.',
          instruction: 'العب c5',
        },
        e6: {
          say: 'يحمي بـ c3. أضف مهاجمًا: الحصان إلى c6.',
          instruction: 'العب الحصان إلى c6',
        },
        e7: {
          say: 'والثالث: الوزير إلى b6. بيدق d4 مهاجَم ثلاث مرات ومحمي مرتين.',
          instruction: 'العب الوزير إلى b6',
          hint: 'يخرج الوزير إلى b6، على القطر المصوَّب نحو d4 و f2.',
        },
        e8: {
          say: 'هذا هو الخطأ: الفيل إلى d3. تبدو نقلة تطوير، لكنها تقطع حماية وزيره لـ d4، والحصان ما زال على b1.',
        },
        e9: {
          say: 'خذ على d4.',
          instruction: 'خذ على d4 ببيدق c',
        },
        e10: {
          say: 'يستعيد ببيدق c. خذ مرة أخرى بالحصان.',
          instruction: 'خذ على d4 بالحصان',
          hint: 'يأخذ حصان c6 على d4، حتى وإن استُعيد فورًا.',
        },
        e11: {
          say: 'وتستعيد بالوزير. ينزل على d4 ويصيب الفيل على d3 في طريقه.',
          instruction: 'استعد على d4 بالوزير',
        },
        e12: {
          say: 'بيدق صافٍ، وما زال على فيله أن يتحرك. الآلية: عُدّ مهاجمي البيدق ومدافعيه، واضرب لحظة اختلال العدد.',
        },
        e13: {
          say: 'تلعب بالأبيض. بيدق d4 مهاجَم ثلاث مرات. النقلة Bd3 تخسر بيدقًا. اعثر على النقلة التي تحافظ على العدد.',
        },
        e14: {
          say: 'الفيل إلى e2. نقلة متواضعة، لكنها لا تسد المربع d3 ولا تسحب أي مدافع عن d4.',
          instruction: 'العب الفيل إلى e2',
          hint: 'يخرج فيل f1، لكن ليس إلى المربع الذي يبدو الأكثر نشاطًا.',
        },
        e15: {
          say: 'العدد متوازن والوضعية صالحة للعب. تذكّر: في البنية المغلقة ليس المربع الأكثر نشاطًا هو الصحيح دائمًا، بل عدد المدافعين هو الذي يقرر.',
        },
      },
      'piege-gambit-dame-accepte': {
        title: 'فخ غامبيت الوزير المقبول',
        summary: 'يأخذ الأسود بيدقك على c4 ويحاول الاحتفاظ به بـ b5. وبعد نقلتين تأخذ رخه.',
        opening: 'غامبيت الوزير المقبول',
        risk: 'بيدق',
        theme: 'قطر طويل مفتوح',
        caution:
          'لا ينجح الفخ إلا إذا لعب الأسود b5 ثم استعاد على b5 ببيدق c. اللاعب الدقيق يعيد البيدق ولا يحدث شيء.',
        e1: {
          say: 'غامبيت الوزير: تعرض بيدق c4. أخذه مقبول تمامًا، أما محاولة الاحتفاظ به فلا.',
        },
        e2: {
          say: 'نبدأ بـ d4.',
          instruction: 'العب d4',
        },
        e3: {
          say: 'ثم c4، الغامبيت. يأخذ.',
          instruction: 'العب c4',
        },
        e4: {
          say: 'العب e3 بهدوء. تستعد لاستعادة البيدق بفيلك، وتنتظر لترى هل يحاول الاحتفاظ به.',
          instruction: 'العب e3',
          hint: 'نقلة بيدق متواضعة تفتح قطر فيل f1.',
        },
        e5: {
          say: 'وها هي b5. يريد الاحتفاظ بالبيدق بأي ثمن. انظر ماذا فعلت: المربع b7 فارغ، والقطر الطويل يصل إلى رخه على a8.',
        },
        e6: {
          say: 'النقلة a4. تهاجم السلسلة من قاعدتها.',
          instruction: 'العب a4',
        },
        e7: {
          say: 'يحمي بـ c6. خذ على b5.',
          instruction: 'خذ على b5 ببيدق a',
        },
        e8: {
          say: 'يستعيد ببيدق c، وهذا هو الخطأ الحاسم. صار المربع c6 فارغًا أيضًا: القطر f3-a8 خالٍ تمامًا.',
        },
        e9: {
          say: 'الوزير إلى f3. ينظر إلى الرخ على a8 عبر الرقعة كلها.',
          instruction: 'العب الوزير إلى f3',
          hint: 'يخرج الوزير إلى f3، على القطر المار بـ e4 و d5 و c6 و b7.',
        },
        e10: {
          say: 'يسد بالحصان على c6، لكن لا شيء يحميه. خذه مع كش.',
          instruction: 'خذ على c6 بالوزير',
        },
        e11: {
          say: 'يسد بالفيل على d7. خذ الرخ.',
          instruction: 'خذ على a8 بالوزير',
        },
        e12: {
          say: 'رخ مقابل بيدق. الدرس يصلح لكل غامبيت: المشكلة ليست البيدق الذي أخذته، بل سلسلة نقلات البيادق التي تخترعها للاحتفاظ به.',
        },
        e13: {
          say: 'تلعب بالأسود ومعك بيدق c4، والأبيض يلعب a4. الحماية بـ c6 ستفتح القطر. هناك أفضل بكثير.',
        },
        e14: {
          say: 'العب e6. تترك البيدق وتطوّر: هكذا لُعب غامبيت الوزير المقبول دائمًا.',
          instruction: 'العب e6',
          hint: 'كفّ عن حماية البيدق. افتح طريق فيل جناح الملك.',
        },
        e15: {
          say: 'يستعيد بيدقه، ووضعيتك متينة، ورخك على a8 ما زال هناك. بيدق يُعاد في الوقت المناسب خير من بيدق يُحتفظ به في الوقت الخطأ.',
        },
      },
      'piege-ecossaise': {
        title: 'الفخ الاسكتلندي',
        summary:
          'يبادل على c6 مبكرًا جدًا. يصيب وزيرك f2 والحصان معًا، وتخرج متقدمًا ببيدق وملكه عالق في الوسط.',
        opening: 'الافتتاحية الاسكتلندية',
        risk: 'لا شيء',
        theme: 'هجوم مزدوج بالوزير',
        caution:
          'هذا الفخ يكسب بيدقًا وحق تبييت الخصم، لا قطعة. لدى الأبيض دفاع أفضل من المعروض هنا: المكسب متواضع لكنه حقيقي.',
        e1: {
          say: 'تفتح الاسكتلندية الوسط مبكرًا جدًا. هذا يعطي الطرفين لعبًا، ويترك مربعًا هشًا واحدًا: f2.',
        },
        e2: {
          say: 'رد في الوسط.',
          instruction: 'العب e5',
        },
        e3: {
          say: 'احمِ بيدقك.',
          instruction: 'العب الحصان إلى c6',
        },
        e4: {
          say: 'يدفع d4، الاسكتلندية. خذ.',
          instruction: 'خذ على d4 ببيدق e',
        },
        e5: {
          say: 'يستعيد بالحصان. الفيل إلى c5: يخرج مصوّبًا نحو f2، أضعف مربع في معسكره.',
          instruction: 'العب الفيل إلى c5',
        },
        e6: {
          say: 'وهذا هو الخطأ: يبادل على c6. تبدو نقلة بريئة، لكنها تهمل الدفاع عن f2 وتترك حصانًا بلا حماية.',
        },
        e7: {
          say: 'الوزير إلى f6. يهاجم f2 والحصان على c6 بنقلة واحدة.',
          instruction: 'العب الوزير إلى f6',
          hint: 'يخرج الوزير إلى f6: انظر إلى العمود f والصف السادس.',
        },
        e8: {
          say: 'يحمي f2 بالوزير على d2. صار الحصان على c6 بلا أي حماية، لكن هناك ما هو أفضل من أخذه.',
        },
        e9: {
          say: 'خذ على f2 مع كش. إنك تعطي وزيرك، وتعرف ما ستستعيده.',
          instruction: 'خذ على f2 بالوزير مع كش',
          hint: 'عُدّ القطع التي ستسقط قبل أن تحكم على النقلة.',
        },
        e10: {
          say: 'يستعيد. الفيل إلى f2، كش من جديد، وهذه المرة تأخذ وزيره.',
          instruction: 'خذ على f2 بالفيل',
        },
        e11: {
          say: 'يستعيد الملك. والآن تسترد الحصان على c6.',
          instruction: 'خذ على c6 ببيدق d',
        },
        e12: {
          say: 'اجمعها: بيدق زائد، وملكه في الوسط ولن يبيّت أبدًا. هذا قليل وكثير معًا: في هذا المستوى كثيرًا ما يخسر الملك الذي لا يبيّت من تلقاء نفسه.',
        },
        e13: {
          say: 'تلعب بالأبيض، حصانك على d4 والفيل الأسود على c5. المبادلة على c6 تهدي بيدقًا. طوّر بدلًا من ذلك.',
        },
        e14: {
          say: 'الفيل إلى e3. تحمي حصانك على d4، وتدعم f2 بشكل غير مباشر، وتعرض مبادلة الفيل الذي يزعجك.',
          instruction: 'العب الفيل إلى e3',
          hint: 'طوّر فيل جناح الوزير وأنت تدعم حصان d4.',
        },
        e15: {
          say: 'يأتي الوزير الأسود إلى f6، لكن f2 محمي ولا شيء معلق. تذكّر: المبادلة التي «تبسّط» كثيرًا ما تكون هدية نقلة، فتحقق مما تتوقف عن حمايته.',
        },
      },
    },
    repertoire: {
      title: 'فهم الافتتاحيات',
      description:
        'الافتتاحيات الست التي تقابلها أكثر من غيرها، مشروحة بأفكارها لا بتفريعاتها. الهدف: أن تعرف ماذا تفعل في النقلة 8، حتى لو لعب خصمك غير ما في الكتاب.',
      italienne: {
        title: 'الافتتاحية الإيطالية',
        summary: 'الأقدم والأكثر طبيعية. كل قطعة نحو الوسط، بلا لف ولا دوران.',
        e1: {
          say: 'الإيطالية هي التطوير الأكثر مباشرة. بيدق في الوسط، ثم حصان، ثم فيل. ثلاث نقلات، ثلاثة مبادئ محترمة.',
        },
        e2: {
          say: 'ابدأ ببيدق الملك.',
          instruction: 'العب e4',
        },
        e3: {
          say: 'الحصان إلى f3. يهاجم بيدق e5 ويراقب الوسط.',
          instruction: 'العب الحصان إلى f3',
        },
        e4: {
          say: 'والآن النقلة التي أعطت الافتتاحية اسمها: الفيل إلى c4. يصوّب نحو f7، أضعف مربع في معسكر الأسود ما دام الملك لم يبيّت.',
          instruction: 'العب الفيل إلى c4',
          hint: 'يخرج فيل f1 على القطر حتى c4.',
        },
        e5: {
          say: 'هذه هي الوضعية النموذجية. لكل طرف بيدق في الوسط وحصان وفيل خارجان. إنها جوكو بيانو، أي «اللعبة الهادئة».',
        },
        e6: {
          say: 'فكرة الأبيض من هنا: التبييت، ثم c3 و d4 لبناء وسط كبير من البيادق. وفكرة الأسود: الشيء نفسه معكوسًا، بـ c6 و d5.',
        },
        e7: {
          say: 'الفخ الذي يجب معرفته: لا تلعب الوزير إلى h5 أملًا في مات سريع. يصدّ الأسود ويطارد الوزير وهو يطوّر. تخسر ثلاث نقلات، ويكسب هو ثلاثًا.',
        },
      },
      espagnole: {
        title: 'الافتتاحية الإسبانية',
        summary: 'أكثر الافتتاحيات لعبًا في أعلى مستوى منذ مئة وخمسين عامًا.',
        e1: {
          say: 'البداية نفسها كالإيطالية، لكن الفيل يذهب إلى b5 بدل c4. هذا التغيير الصغير يحوّل المباراة كلها.',
        },
        e2: {
          say: 'العب الفيل إلى b5. يهاجم الحصان على c6 الذي يحمي بيدق e5.',
          instruction: 'العب الفيل إلى b5',
        },
        e3: {
          say: 'يرد الأسود دائمًا تقريبًا بـ a6 لطرد الفيل. إنها نقلة مورفي، وهي سؤال: هل يأخذ الفيل أم يتراجع؟',
        },
        e4: {
          say: 'الأخذ على c6 يعطي الأسود بيدقين مضاعفين لكنه يعطيه زوج الفيلين: هذه تفريعة التبادل، سهلة اللعب وبسيطة. والتراجع إلى a4 يحافظ على التوتر: هذا هو الخط الرئيسي، وقد لعبه كل أبطال العالم.',
        },
        e5: {
          say: 'الفكرة العميقة في الإسبانية: التهديد على c6 ليس فوريًا، فأخذ بيدق e5 مباشرة يُسترد على d4. إنه ضغط **طويل الأمد** يزعج الأسود عشرين نقلة.',
        },
        e6: {
          say: 'تذكّر هذا قبل كل شيء: في الإسبانية يلعب الأبيض ببطء. c3 و d3 و Nbd2 و Nf1 و Ng3: يدور الحصان حول الرقعة لينضم إلى الهجوم. تسمى المناورة الإسبانية.',
        },
      },
      sicilienne: {
        title: 'الدفاع الصقلي',
        summary: 'الرد الأكثر قتالية على 1.e4. غير متوازن من النقلة الأولى.',
        e1: {
          say: 'على 1.e4 يرد الصقلي بـ c5. ليس e5 التي تعطي مباراة متناظرة، بل c5 التي تخلق اختلالًا فوريًا.',
        },
        e2: {
          say: 'العب c5. هذه النقلة وحدها تفتح الباب لآلاف التفريعات، لكن الفكرة وراءها واحدة دائمًا.',
          instruction: 'العب البيدق إلى c5',
        },
        e3: {
          say: 'لماذا c5 لا e5؟ لأن بيدق c يهاجم d4 دون سد قطر الفيل الأسود، والأهم أنه بعد التبادل على d4 يصبح لدى الأسود بيدقان مركزيان مقابل واحد.',
        },
        e4: {
          say: 'بعد d4 cxd4 يستعيد الأبيض بالحصان. انظر إلى البنية: بادل الأسود بيدقًا جانبيًا ببيدق مركزي. إنه مكسب صغير دائم.',
        },
        e5: {
          say: 'في المقابل يتقدم الأبيض في التطوير ويملك العمود المفتوح d. الصقلي رهان: مكسب في البنية مقابل الوقت.',
        },
        e6: {
          say: 'يهاجم الأبيض عادةً في جناح الملك، والأسود في جناح الوزير على العمود c. سباقان متوازيان، ولهذا تكون هذه المباريات حادة جدًا.',
        },
        e7: {
          say: 'إن كنت مبتدئًا فتذكّر فقط: العب c5 و d6 و Nf6 و Nc6 و e6، ثم Be7 والتبييت. إنه ترتيب شيفينينغن، ويصمد أمام كل شيء.',
        },
      },
      francaise: {
        title: 'الدفاع الفرنسي',
        summary: 'صلب كالصخر، بعيب واحد فقط، وخطة لإصلاحه.',
        e1: {
          say: 'يرد الفرنسي على 1.e4 بـ e6. نقلة متواضعة تحضّر d5 لتحدي الوسط فورًا.',
        },
        e2: {
          say: 'العب e6. نقلة هادئة، لكنها تحضّر الرد الحقيقي في التي تليها.',
          instruction: 'العب البيدق إلى e6',
        },
        e3: {
          say: 'والآن d5، النقلة الحقيقية في الفرنسي: يهاجم الأسود وسط الأبيض وجهًا لوجه.',
          instruction: 'العب البيدق إلى d5',
        },
        e4: {
          say: 'البنية متينة جدًا: بيدقان يحمي أحدهما الآخر. لكن فيها عيبًا مشهورًا: فيل المربعات البيضاء محبوس خلف بيدقيه على e6 و d5.',
        },
        e5: {
          say: 'يسمونه «الفيل الفرنسي السيئ». خطة الأسود كلها أن يجد له مخرجًا: إما بـ b6 ثم Ba6، وإما بدفع f6 لفتح القطر.',
        },
        e6: {
          say: 'وخطة الأسود الأخرى منهجية: مهاجمة قاعدة سلسلة البيادق البيضاء بـ c5. في الفرنسي تأتي c5 عاجلًا أو آجلًا في كل مرة تقريبًا.',
        },
      },
      'gambit-dame': {
        title: 'غامبيت الوزير',
        summary: 'بيدق معروض وليس معروضًا حقًا. أمتن افتتاحية بعد 1.d4.',
        e1: {
          say: 'بعد 1.d4 d5 يلعب الأبيض c4. نسميها غامبيت، لكنه استعمال متساهل للكلمة: البيدق لا يُعطى حقًا.',
        },
        e2: {
          say: 'العب c4 لتهاجم بيدق d5 من الجانب. هذا هو غامبيت الوزير.',
          instruction: 'العب البيدق إلى c4',
        },
        e3: {
          say: 'إن أخذ الأسود على c4 استعاد الأبيض البيدق بسهولة بـ e3 ثم Bxc4. ويكون قد احتل الوسط في الأثناء. فالأخذ ليس كسب بيدق، بل تنازل عن الوسط.',
        },
        e4: {
          say: 'السؤال الحقيقي للأسود: كيف يحمي d5؟ بـ e6 يكون غامبيت الوزير المرفوض، متين لكنه يحبس الفيل. وبـ c6 يكون السلافي، ويبقى الفيل حرًا.',
        },
        e5: {
          say: 'خطة الأبيض في كل هذه الخطوط واحدة: Nc3 و Nf3 و Bg5 للتثبيت و e3 و Bd3 والتبييت، ثم دفع e4 في اللحظة المناسبة لفتح الوسط.',
        },
        e6: {
          say: 'تذكّر المبدأ العام لـ 1.d4: هذه المباريات أبطأ من مباريات 1.e4. تناور وتحسّن قطعك، وتُبنى الأفضلية على عشرين نقلة بدل عشر.',
        },
      },
      'est-indienne': {
        title: 'الدفاع الهندي الملكي',
        summary: 'أن تترك الوسط لخصمك… لتدمّره بعد ذلك بشكل أفضل.',
        e1: {
          say: 'يقلب الدفاع الهندي الملكي كل ما تعلمناه رأسًا على عقب: يترك الأسود الوسط كله للأبيض عمدًا.',
        },
        e2: {
          say: 'الحصان إلى f6 أولًا.',
          instruction: 'العب الحصان إلى f6',
        },
        e3: {
          say: 'ثم g6 لتحضير فيانكيتو الفيل.',
          instruction: 'العب البيدق إلى g6',
        },
        e4: {
          say: 'والفيل إلى g7. يكنس القطر الطويل، مباشرة نحو الوسط وجناح الوزير الأبيض.',
          instruction: 'العب الفيل إلى g7',
        },
        e5: {
          say: 'هذه هي الفكرة: الفيل على g7 والحصان على f6 يضغطان على وسط الأبيض من بعيد. الأسود لا يحتله، بل يصوّب نحوه.',
        },
        e6: {
          say: 'خطة الأسود الكلاسيكية: التبييت، ثم d6، ثم e5 لضرب الوسط. إن أغلق الأبيض بـ d5 أطلق الأسود f5 و f4 و g5 وهاجم الملك. إنها من أعنف المباريات في الشطرنج.',
        },
        e7: {
          say: 'انتبه: هذه افتتاحية صعبة. تطلب منك أن تنتظر وخصمك يبني، دون ارتباك. لا تتخذها إلا حين ترتاح في الوضعيات المغلقة.',
        },
      },
    },
    ouverture: {
      title: 'افتتاح جيد',
      description:
        'ثلاثة مبادئ تكفي لتلعب النقلات العشر الأولى من أي مباراة كما يجب، دون حفظ تفريعة واحدة.',
      'principes-ouverture': {
        title: 'المبادئ الثلاثة',
        summary: 'الوسط والتطوير وأمان الملك. وكل ما عداها ينبع منها.',
        e1: {
          say: 'للافتتاحية ثلاثة أهداف لا غير. احتلال الوسط. إخراج القطع. تأمين الملك. إن خدمت نقلاتك العشر الأولى هذه الأهداف فأنت تلعب جيدًا.',
        },
        e2: {
          say: 'المبدأ الأول: الوسط. قدّم بيدقًا مركزيًا مربعين. العب e4.',
          instruction: 'العب البيدق إلى e4',
          hint: 'يتقدم بيدق e2 مربعين.',
        },
        e3: {
          say: 'ممتاز. هذا البيدق يسيطر على d5 و f5، ويفتح قطر الفيل وقطر الوزير. نقلة واحدة وثلاث فوائد.',
        },
        e4: {
          say: 'المبدأ الثاني: التطوير. أخرج قطعة خفيفة نحو الوسط. الحصان إلى f3 هو النقلة الأكثر طبيعية، فهو يهاجم بيدق e5 من الآن.',
          instruction: 'العب الحصان إلى f3',
          hint: 'يقفز حصان g1 إلى f3.',
        },
        e5: {
          say: 'واصل: أخرج فيلك. من c4 يصوّب نحو f7، أضعف نقطة في معسكر الأسود في بداية المباراة.',
          instruction: 'العب الفيل إلى c4',
          hint: 'يخرج فيل f1 على القطر.',
        },
        e6: {
          say: 'المبدأ الثالث: الأمان. قطعتاك الخفيفتان في جناح الملك خرجتا، فتستطيع التبييت. افعلها الآن.',
          instruction: 'بيّت قصيرًا',
          hint: 'خذ الملك وضعه على g1.',
        },
        e7: {
          say: 'في أربع نقلات صار لديك بيدق في الوسط وقطعتان مطوَّرتان وملك في أمان. هذه افتتاحية مثالية، ولم تحفظ شيئًا.',
        },
      },
      'erreurs-ouverture': {
        title: 'الأخطاء الأربعة الكلاسيكية',
        summary: 'ما يفعله كل مبتدئ، ولماذا يكلّف كثيرًا.',
        e1: {
          say: 'الخطأ الأول: إخراج الوزير مبكرًا جدًا. الأمر مغرٍ، فهو قوي. لنرَ ما يحدث.',
        },
        e2: {
          say: 'يلعب الأبيض الوزير إلى h5 مهددًا بالمات على f7، لكن الأسود يصدّ بسهولة، ثم يطارده وهو يطوّر قطعه ويكسب الوقت.',
        },
        e3: {
          say: 'يُخرج الأسود حصانًا وهو يدافع. هو يطوّر، والأبيض لا. كل نقلة تطارد الوزير تكسب الأسود وقتًا.',
        },
        e4: {
          say: 'الخطأ الثاني: تحريك القطعة نفسها مرتين في الافتتاحية. كل نقلة يجب أن تُخرج قطعة **جديدة**. هناك ثماني قطع لتطويرها، ونحو عشر نقلات فقط لذلك.',
        },
        e5: {
          say: 'الخطأ الثالث: نقلات بيادق بلا فائدة على الأطراف. a3 و h3 لا تطوّران شيئًا، ولا تأخذان الوسط، وتضعفان الوضعية قليلًا. نقلتان ضائعتان.',
        },
        e6: {
          say: 'الخطأ الرابع: تحريك الملك. لا يبقى في الوسط فحسب، بل يفقد حق التبييت نهائيًا. ستكون المباراة مزعجة جدًا.',
        },
        e7: {
          say: 'تذكّر هذا فقط: قطعة جديدة في كل نقلة، نحو الوسط، والتبييت قبل النقلة العاشرة. هذا وحده يجنّبك ثمانين بالمئة من الافتتاحيات السيئة.',
        },
      },
    },
    milieu: {
      title: 'وسط المباراة',
      description: 'خرجت القطع والملك في أمان… والآن ماذا؟ كيف تجد خطة بدل أن تلعب عشوائيًا.',
      'colonnes-ouvertes': {
        title: 'الأعمدة المفتوحة',
        summary: 'عمود بلا بيادق طريق سريع. وهو للأرخاخ.',
        e1: {
          say: 'العمود المفتوح عمود لا بيدق عليه إطلاقًا، لا أبيض ولا أسود. هنا انفتح العمود d للتو: إنه الطريق إلى معسكر الخصم.',
        },
        e2: {
          say: 'ضع رخك عليه. في وسط المباراة وفي النهاية، الرخ على عمود مفتوح يساوي أكثر بكثير من رخ محبوس خلف بيادقه.',
          instruction: 'العب رخًا إلى d1',
          hint: 'أحضر أحد رخّيك إلى d1، خلف وزيرك.',
        },
        e3: {
          say: 'ويمتد المبدأ أبعد: رخّان مضاعفان على العمود المفتوح نفسه لا يكاد شيء يقاومهما. والرخ الذي يبلغ الصف السابع يلتهم البيادق هناك.',
        },
        e4: {
          say: 'حين لا يوجد عمود مفتوح، ابحث عن عمود **نصف مفتوح**: لا بيدق لك عليه، بل بيدق للخصم. يصبح ذلك البيدق هدفًا ثابتًا.',
        },
      },
      'avant-poste': {
        title: 'المخفر الأمامي',
        summary: 'مربع متقدم لا يستطيع أحد طرد حصانك منه. حلم كل قطعة.',
        e1: {
          say: 'المخفر الأمامي مربع متقدم في معسكر الخصم، يحميه أحد بيادقك، ولا يستطيع أي بيدق خصم مهاجمته أبدًا.',
        },
        e2: {
          say: 'الحصان على e5 في مخفر أمامي هنا: لن يستطيع أي بيدق أسود طرده، لأن بيدقي الأسود في d و f تجاوزاه أو غائبان. سيبقى هناك طوال المباراة.',
        },
        e3: {
          say: 'حصان في مخفر أمامي في قلب معسكر الخصم كثيرًا ما يساوي رخًا. ابحث عن هذه المربعات دائمًا: تظهر ما إن يقدّم الخصم بيادقه.',
        },
      },
      'securite-roi': {
        title: 'أمان الملك',
        summary: 'ثلاثة بيادق لم تتحرك أمامه، وإلا وصل الهجوم.',
        e1: {
          say: 'الملك المبيَّت وأمامه بيادقه الثلاثة دون حركة صعب المهاجمة جدًا. هذا هو الترتيب الذي تحافظ عليه.',
        },
        e2: {
          say: 'كل بيدق يتقدم أمام الملك يصنع ضعفًا دائمًا. هنا أضعفت g6 المربعين f6 و h6، وقبل كل شيء القطر الطويل.',
        },
        e3: {
          say: 'قاعدة بسيطة: لا تقدّم البيادق أمام ملكك إلا مضطرًا أو لتصنع منفذًا. كل دفعة باب تفتحه.',
        },
        e4: {
          say: 'والوجه الآخر: حين تهاجم ملكًا، عُدّ مدافعيه. إن كانت قطعك المهاجمة أكثر من المدافعين حوله، فأطلق الهجوم. وإلا فحسّن قطعك أولًا.',
        },
      },
    },
    finale: {
      title: 'النهايات',
      description:
        'قطع قليلة ودقة كبيرة. هنا تُربح المباريات المتعادلة، وهنا لم يتعلم معظم لاعبي الأندية شيئًا قط.',
      'roi-actif': {
        title: 'الملك يصبح قطعة',
        summary: 'طوال المباراة كان مختبئًا. وفي النهاية يذهب إلى الجبهة.',
        e1: {
          say: 'ما دام الوزيران على الرقعة يختبئ الملك. وما إن يختفيا حتى يتغير كل شيء: يصبح الملك قطعة هجوم بقوة حصان تقريبًا.',
        },
        e2: {
          say: 'في النهاية رد الفعل الأول هو نفسه دائمًا: ضع ملكك في الوسط. الملك في الوسط يصل إلى الجناحين، والملك في زاويته يصل دائمًا متأخرًا.',
        },
        e3: {
          say: 'امشِ بملكك نحو الوسط.',
          instruction: 'قدّم الملك',
          hint: 'يخطو الملك مربعًا نحو الوسط.',
        },
        e4: {
          say: 'من ينسى تنشيط ملكه في النهاية يخسر وضعيات يمكن الصمود فيها تمامًا. لعله أغلى خطأ ابتداءً من تصنيف 1200 Elo.',
        },
      },
      opposition: {
        title: 'المواجهة',
        summary: 'مبارزة الملكين التي تحسم كل نهايات البيادق.',
        e1: {
          say: 'ملكان متواجهان بينهما مربع واحد: هذه هي المواجهة. وهنا المفارقة: من **يجب عليه** أن يلعب يخسرها، لأنه مضطر إلى إفساح الطريق.',
        },
        e2: {
          say: 'هنا الدور على الأبيض، فالمواجهة للأسود. سيضطر الملك الأبيض إلى التنحي، وسيتقدم الملك الأسود.',
        },
        e3: {
          say: 'لهذا هي حاسمة. ملك وبيدق ضد ملك: إن حافظ الملك المدافع على المواجهة أمام البيدق فالمباراة تعادل. وإن فقدها مرّ البيدق.',
        },
        e4: {
          say: 'تقنية الفوز: قدّم **ملكك** قبل بيدقك. الملك يفتح الطريق والبيدق يتبعه. دفع البيدق أولًا هو الخطأ الكلاسيكي الذي يحوّل الفوز إلى تعادل.',
        },
        e5: {
          say: 'احفظ الصيغة: في نهاية البيادق، الملك أولًا. دائمًا.',
        },
      },
      'regle-du-carre': {
        title: 'قاعدة المربع',
        summary: 'نظرة واحدة تخبرك هل يلحق الملك بالبيدق.',
        e1: {
          say: 'بيدقك على a2 يريد الترقية. الملك الأسود على h4 بعيد. هل يلحق به؟ هناك حيلة للإجابة في ثانية دون عدّ.',
        },
        e2: {
          say: 'ارسم مربعًا ضلعه من البيدق إلى مربع ترقيته. هنا من a2 إلى a8: ستة مربعات. فالشكل ستة في ستة، من a2 إلى f8.',
        },
        e3: {
          say: 'القاعدة: إن كان ملك الخصم **داخل** هذا الشكل أو يستطيع دخوله فإنه يلحق بالبيدق. وإن كان خارجه والدور عليك، مرّ البيدق.',
        },
        e4: {
          say: 'هنا الملك الأسود على h4 خارج الشكل. إن دفعت البيدق فلن يلحق به أبدًا. قاعدة هندسية بلا حساب.',
        },
        e5: {
          say: 'انتبه: يصغر الشكل مع كل دفعة، لكن البيدق المنطلق من صفه الثاني يستطيع التقدم مربعين، فيُحسب الشكل عندها من الصف الثالث.',
        },
      },
      'pion-passe': {
        title: 'البيدق السالك',
        summary: 'لم يعد أي بيدق خصم يستطيع إيقافه. في النهاية يساوي وزنه ذهبًا.',
        e1: {
          say: 'البيدق السالك هو بيدق لا يستطيع أي بيدق خصم إيقافه: لا على عموده ولا على العمودين المجاورين. لم يبق له إلا أن يركض.',
        },
        e2: {
          say: 'في النهاية يجبر البيدق السالك خصمك على ربط قطعة بمراقبته. هذه أفضلية هائلة حتى لو لم يترقَّ أبدًا.',
        },
        e3: {
          say: 'والأفضل: البيدق السالك **المحمي**، الذي يسنده بيدق آخر. لا يستطيع خصمك أخذه ولا إيقافه طويلًا بملكه.',
        },
        e4: {
          say: 'وقاعدة تاراش التي لا بد من حفظها: مكان الأرخاخ **خلف** البيادق السالكة. خلف بيدقك لتدفعه، وخلف بيدق خصمك لتوقفه.',
        },
      },
      'finales-de-tours': {
        title: 'نهايات الأرخاخ',
        summary: 'فيليدور لإنقاذ التعادل، ولوسينا للفوز. الوضعيتان اللتان تُحفظان عن ظهر قلب.',
        e1: {
          say: 'نحو نصف النهايات كلها نهايات أرخاخ، ووضعيتان تعطيانك جوهرها. هذه الأولى، وضعية فيليدور. تدافع بالأسود وينقصك بيدق. ملكك أمام البيدق. ورخك يمسك صفك الثالث، وهو هنا السادس: لا يستطيع الملك الأبيض التقدم.',
        },
        e2: {
          say: 'لم يكن للأبيض إلا طريقة واحدة للتقدم: دفع البيدق. لكن ملكه لم يعد لديه الآن مخبأ أمامه. هذه هي الإشارة: يترك رخك الصف السادس وينزل إلى الآخر تمامًا، ليعطي الكش من الخلف.',
          instruction: 'أنزل رخك إلى الآخر تمامًا',
          hint: 'ينزل الرخ على العمود b، أبعد ما يمكن عن الملك الأبيض: إلى b1.',
        },
        e3: {
          say: 'يقترب الملك الأبيض ويهدد بالمات على a8. لا داعي للقلق: كش من الخلف.',
          instruction: 'أعطِ كشًا على العمود f',
          hint: 'ينزلق الرخ على الصف الأول من b1 إلى f1: كش للملك الأبيض.',
        },
        e4: {
          say: 'وتستمر: كش، كش، كش. لا مخبأ للملك الأبيض، فبيدقه صار أمامه ولم يعد يحميه. إن ابتعد هربًا من الكش سقط البيدق. إنه تعادل. تذكّر: رخك على الصف السادس ما دام البيدق لم يبلغه، ثم إلى الآخر تمامًا حين يبلغه.',
        },
        e5: {
          say: 'الوضعية الثانية، لوسينا. هذه المرة تهاجم بالأبيض. بيدقك على بعد خطوة من الترقية وملكك أمامه. رخك يمنع الملك الأسود من عبور العمود f. المشكلة: ملكك محبوس. إن خرج لاحقه الرخ الأسود بالكش.',
        },
        e6: {
          say: 'الحل اسمه بناء الجسر. قبل أن يخرج ملكك ارفع رخك إلى الصف الرابع. سيكون ملجأً فيما بعد.',
          instruction: 'ارفع الرخ إلى f4',
          hint: 'ينتقل الرخ من f1 إلى f4 ويبقى على العمود f.',
        },
        e7: {
          say: 'الآن يخرج الملك.',
          instruction: 'أخرج الملك إلى e7',
          hint: 'يذهب الملك إلى e7 بجانب بيدقه، فيبقى البيدق محميًا.',
        },
        e8: {
          say: 'كش. ينزل ملكك نحو رخك متعرجًا، دون أن يترك بيدقه أبدًا.',
          instruction: 'العب الملك إلى d6',
          hint: 'من d6 ما زال الملك يحمي بيدق d7.',
        },
        e9: {
          say: 'كش آخر. ويستمر التعرج.',
          instruction: 'العب الملك إلى e6',
          hint: 'من e6 ما زال الملك يحمي بيدق d7.',
        },
        e10: {
          say: 'مرة أخرى. بقيت خطوة واحدة.',
          instruction: 'العب الملك إلى d5',
          hint: 'يذهب الملك إلى d5. وخلفه مباشرة المربع d4 على صف رخك.',
        },
        e11: {
          say: 'لهذا كان رخك ينتظر على الصف الرابع. ضعه في الطريق: هذا هو الجسر. محميًا بملكك، يوقف الكش نهائيًا.',
          instruction: 'ضع الرخ حاجزًا على d4',
          hint: 'ينزلق الرخ من f4 إلى d4، بين ملكك والرخ الأسود.',
        },
        e12: {
          say: 'لا كش بعد الآن: يترقى البيدق. احفظ الحركتين. في الدفاع فيليدور: الرخ على الصف السادس، ثم إلى الآخر تمامًا حين يتقدم البيدق. وفي الهجوم لوسينا: الرخ إلى الصف الرابع، ثم يخرج الملك، ويبني الرخ الجسر.',
        },
      },
    },
    tactique: {
      title: 'التكتيك',
      description:
        'الأشكال التي تكسب المادة. هذا هو الفصل الذي يطوّر اللاعب دون 1500 أكثر من غيره: معظم المباريات تُخسر بسبب واحد من هذه الأمور الستة.',
      'piece-en-prise': {
        title: 'القطعة المعلقة',
        summary: 'السبب الأول لخسارة المباريات. يكفي رد فعل من ثانيتين.',
        e1: {
          say: 'القطعة المعلقة قطعة مهاجَمة لا يدافع عنها أحد. هنا البيدق الأسود على e5 يهاجمه الحصان، ولا تحميه أي قطعة سوداء.',
        },
        e2: {
          say: 'خذه. إنه مجاني.',
          instruction: 'خذ البيدق على e5',
          hint: 'يقفز الحصان من f3 إلى e5.',
        },
        e3: {
          say: 'هذا هو رد الفعل الذي تبنيه. قبل **كل** نقلة اسأل نفسك سؤالين. الأول: ماذا يهاجم خصمي؟ والثاني: ماذا يترك بلا حماية؟',
        },
        e4: {
          say: 'لكن انتبه: هنا حمى الأسود البيدق بالحصان على c6. الأخذ الآن مجرد تبادل، لا هدية. القطعة المهاجَمة **والمحمية** ليست معلقة.',
        },
      },
      fourchette: {
        title: 'الشوكة',
        summary: 'قطعة واحدة وهدفان. لا يمكن إنقاذ كل شيء.',
        e1: {
          say: 'الشوكة قطعة واحدة تهاجم اثنتين معًا. والحصان هو البطل في كل الأصناف، لأنه يقفز ولأن قدومه يصعب توقعه.',
        },
        e2: {
          say: 'انظر: إن بلغ الحصان c7 هاجم الملك على e8 والرخ على a8 معًا.',
        },
        e3: {
          say: 'دورك. الحصان الآن على b5، على بعد قفزة من c7. ضعه على المربع وراقب ما يحدث للأسود.',
          instruction: 'العب الحصان إلى c7',
          hint: 'من b5 يقفز الحصان إلى c7: كش للملك، والرخ مهاجَم في الوقت نفسه.',
        },
        e4: {
          say: 'كان على الملك الأسود أن يرد على الكش. لا خيار له، وهذه كل قوة الشوكة الملكية: بينما ينجو بنفسه يترك الرخ. خذه.',
          instruction: 'خذ الرخ على a8',
          hint: 'يذهب حصان c7 ليلتهم الرخ على a8.',
        },
        e5: {
          say: 'وهذه الحالة الأخرى: الشوكة التي **تتلقاها**. ذلك الحصان الأسود على c6 على بعد قفزة من e5 و d4. كلما اقترب حصان خصم من قطعك، ابحث عن المربعات التي يصل منها إلى اثنتين.',
        },
        e6: {
          say: 'أربح شوكة هي التي تصيب الملك: خصمك **مجبر** على الرد على الكش، فتسقط القطعة الأخرى. هذا ما نسميه الشوكة الملكية.',
        },
      },
      clouage: {
        title: 'التثبيت',
        summary: 'قطعة عالقة أمام قطعة أثمن منها لا تستطيع الحركة.',
        e1: {
          say: 'التثبيت. قطعة عالقة أمام قطعة أثمن منها: إن تحركت سقطت الأخرى.',
        },
        e2: {
          say: 'العب الفيل إلى g5. يصوّب نحو الحصان على f6، وخلف ذلك الحصان تمامًا يقف الوزير الأسود على d8.',
          instruction: 'العب الفيل إلى g5',
          hint: 'يصعد فيل c1 على القطر: d2 ثم e3 ثم f4 ثم g5.',
        },
        e3: {
          say: 'هذا هو التثبيت. لا يستطيع حصان f6 أن يتحرك دون أن يسلّم الوزير. أصبح هدفًا ثابتًا: هاجمه كما تشاء، فلن يهرب.',
        },
        e4: {
          say: 'هناك نوعان من التثبيت. **النسبي**، كالحصان أمام الوزير: يحق للقطعة أن تتحرك، لكن الثمن غالٍ.',
        },
        e5: {
          say: 'و**المطلق**: حين يكون الملك في الخلف. عندها لا تستطيع القطعة الحركة إطلاقًا، فذلك مخالف للقانون. هنا الحصان على c3 مثبَّت بالوزير الأسود على b4.',
        },
        e6: {
          say: 'رد فعل تكتسبه: حين تكون قطعة خصم مثبَّتة، هاجمها مرة أخرى. لا تستطيع الهرب، وستسقط في النهاية.',
        },
      },
      enfilade: {
        title: 'السيخ',
        summary: 'التثبيت معكوسًا: القطعة الثمينة في الأمام، وعليها أن تتحرك.',
        e1: {
          say: 'السيخ تثبيت مقلوب: القطعة الثمينة في الأمام، والأقل قيمة خلفها. تهاجم الأولى فتضطر إلى التنحي، فتأخذ الثانية.',
        },
        e2: {
          say: 'هنا الملك الأسود على e8 والرخ الأسود على d8، على الصف نفسه. رخ أبيض يصل إلى ذلك الصف يعطي كشًا للملك… ويضع عينه على الرخ خلفه.',
        },
        e3: {
          say: 'الأمر نفسه على خط. الرخ الأبيض على a1 يصوّب نحو الرخ الأسود على d1، لكن الملك الأبيض هو من في الخلف. هذا ما لا يجوز أن تسمح به أبدًا.',
        },
        e4: {
          say: 'في اللعب ابحث عن السيخ كلما اصطفت قطعتان للخصم: صف واحد أو عمود واحد أو قطر واحد. ابنِ عادة فحص هذه الاصطفافات في كل نقلة.',
        },
      },
      decouverte: {
        title: 'الهجوم المكشوف',
        summary: 'قطعة تتنحى فتكشف أخرى. تهديدان في نقلة واحدة.',
        e1: {
          say: 'انظر إلى هذا الاصطفاف: الرخ الأبيض على e1، والحصان على e5، والملك الأسود على e8. الثلاثة على العمود e.',
        },
        e2: {
          say: 'الحصان يسد خط الرخ. لكن إن تنحى أعطى الرخ كشًا فورًا. والحصان يذهب حيث يشاء: يستطيع أن يأخذ شيئًا بينما يتعامل خصمك مع الكش.',
        },
        e3: {
          say: 'أرسل الحصان إلى c6: يعطي كشًا مكشوفًا ويهاجم من مربعه الجديد.',
          instruction: 'العب الحصان إلى c6',
          hint: 'أي نقلة للحصان تفتح العمود. اختر واحدة.',
        },
        e4: {
          say: 'إنه أربح تكتيك في اللعبة، لأن خصمك لا يستطيع الرد إلا على تهديد واحد في كل مرة، والكش يأتي أولًا دائمًا.',
        },
        e5: {
          say: 'والقمة هي الكش المزدوج: الحصان يعطي كشًا **ويكشف** الرخ أيضًا. هنا لا ينفع أي دفاع. لا أخذ ولا اعتراض: على الملك أن يتحرك، وانتهى الأمر.',
        },
      },
      'elimination-defenseur': {
        title: 'إزالة المدافع',
        summary: 'قطعة محمية جيدًا؟ ابدأ بالتخلص من حارسها.',
        e1: {
          say: 'بيدق e5 يحميه الحصان على c6. فلا يمكنك أخذه هكذا. لكن ماذا يحدث إن اختفى ذلك الحصان؟',
        },
        e2: {
          say: 'هذه هي الفكرة كلها: بدل مهاجمة الهدف، تهاجم مدافعه. ما إن يذهب الحارس حتى يسقط الهدف وحده.',
        },
        e3: {
          say: 'لهذا تبدأ الافتتاحية الإسبانية بالفيل إلى b5: يهاجم الحصان على c6 الذي يحمي بيدق e5. تهديد غير مباشر، وهو يشكّل الافتتاحية كلها.',
        },
        e4: {
          say: 'حين تعيقك قطعة خصم، لا تضربها بعناد. اسأل بدلًا من ذلك: من يحميها؟ وهاجم ذاك.',
        },
      },
      'echecs-prises-menaces': {
        title: 'الكش والأخذ والتهديد',
        summary: 'روتين الأسئلة الثلاثة الذي يجد النقلات الرابحة. نفّذه قبل كل نقلة.',
        e1: {
          say: 'أنت تعرف الأشكال الآن. الصعب أن تراها في مباراة لا ينبهك فيها أحد. لذلك هناك روتين من ثلاث كلمات: **الكش** ثم **الأخذ** ثم **التهديد**. بهذا الترتيب، من النقلة الأكثر إجبارًا إلى الأقل.',
        },
        e2: {
          say: 'الكلمة الأولى: الكش. عدّد كل نقلات الكش، حتى التي تبدو سخيفة. لوزيرك ثلاث: على b3 وعلى d5 وعلى d8. على d8 يُؤخذ. وعلى b3 لا يربح شيئًا. وعلى d5؟',
          instruction: 'أعطِ الكش الذي يربح شيئًا',
          hint: 'من d5 يصيب الوزير الملك على g8، وعلى القطر الآخر الرخ على a8.',
        },
        e3: {
          say: 'اضطر الملك إلى التنحي. الكلمة الثانية: الأخذ. ما المهاجَم بلا حماية؟ الرخ. إنه لك.',
          instruction: 'خذ الرخ على a8',
          hint: 'يصعد الوزير على القطر من d5 إلى a8.',
        },
        e4: {
          say: 'وضعية جديدة. نفّذ الروتين. هل من كش؟ لا. هل من أخذ؟ لا أيضًا. تبقى الكلمة الثالثة: التهديد. ابحث عن النقلة التي تهاجم شيئين معًا. انظر إلى الفيل والحصان الأسودين جنبًا إلى جنب على الصف نفسه.',
        },
        e5: {
          say: 'بيدق عادي يستطيع مهاجمة الاثنين. أي بيدق، وإلى أين؟',
          instruction: 'هاجم الفيل والحصان ببيدق',
          hint: 'يتقدم بيدق e4 إلى e5: يصيب d6 و f6، ويحميه بيدق d4.',
        },
        e6: {
          say: 'نجا الحصان. ولم يستطع الفيل أن ينجو في الوقت نفسه. إنه لك.',
          instruction: 'خذ الفيل على d6',
          hint: 'يأخذ بيدق e5 قطريًا على d6.',
        },
        e7: {
          say: 'هذا هو الروتين: كش وأخذ وتهديد. نقلاتك أولًا، ثم نقلات خصمك. في البداية يكون بطيئًا. وبعد أسابيع يستغرق ثانيتين، ولا تفوتك الشوكات بعدها، لك أو عليك.',
        },
      },
      defendre: {
        title: 'الدفاع',
        summary: 'قطعة مهاجَمة؟ أربعة ردود تجربها بالترتيب.',
        e1: {
          say: 'خصمك يهدد شيئًا. لديك أربع طرق للرد: خذ المهاجم، أو سد الخط، أو اهرب، أو قم بهجوم مضاد. جربها بهذا الترتيب. هنا الحصان الأسود على c2 يعطي كشًا لملكك ويهاجم رخك على a1.',
        },
        e2: {
          say: 'السؤال الأول: هل تستطيع أخذ المهاجم؟ إن هرب ملكك سقط الرخ. لكن وزيرك يصل إلى الحصان.',
          instruction: 'خذ الحصان',
          hint: 'وزير d1 ملاصق للحصان على c2.',
        },
        e3: {
          say: 'الرد الثاني: السد. الرخ الأسود يعطيك كشًا على صفك الأول. لا تستطيع أخذه، وليس لملكك مربع. يجب أن تضع قطعة بينهما.',
          instruction: 'ضع الفيل حاجزًا على f1',
          hint: 'يعود فيل d3 إلى f1. إن أخذه الرخ أخذ ملكك الرخ.',
        },
        e4: {
          say: 'الرد الثالث: الهرب. بيدق h6 يهاجم فيلك على g5. البيدق يساوي نقطة واحدة: لا فائدة من حماية الفيل، فالتبادل سيكلفك نقطتين على كل حال. انقله إلى مكان آمن.',
          instruction: 'انقل الفيل إلى مكان آمن',
          hint: 'أرجع الفيل إلى h4 أو f4 مثلًا، أو بادله بحصان f6. لكن ليس إلى h6: سيأخذه بيدق g7.',
        },
        e5: {
          say: 'الرد الرابع، وهو الأجمل: الهجوم المضاد. الوزير الأسود يهاجم رخك على a4. يمكنك تحريكه. لكن ابحث أولًا عن تهديد أكبر من تهديده: كش يهاجم شيئًا آخر أيضًا.',
          instruction: 'قم بهجوم مضاد مع كش',
          hint: 'يقفز الحصان إلى f6: كش للملك، ويصيب الوزير على d7.',
        },
        e6: {
          say: 'كان على الملك أن يعالج الكش. فلم يجد الوزير وقتًا ليأخذ رخك. إنه لك.',
          instruction: 'خذ الوزير على d7',
          hint: 'يقفز حصان f6 إلى d7.',
        },
        e7: {
          say: 'تذكّر الترتيب: خذ، سد، اهرب، ثم هجوم مضاد. وقبل كل شيء، انظر إلى التهديد قبل أن يقع. إنه روتين الدرس السابق موجَّهًا نحو خصمك: قبل كل نقلة اسأل نفسك ماذا يريد أن يفعل.',
        },
      },
      sacrifice: {
        title: 'التضحية',
        summary: 'تعطي مادة لتحصل على ما هو أفضل: الوقت أو الخطوط أو ملك مكشوف.',
        e1: {
          say: 'التضحية أن تعطي مادة عمدًا لتحصل على شيء آخر: فتح خط، أو كشف ملك، أو كسب ثلاث نقلات في التطوير.',
        },
        e2: {
          say: 'التضحية الكلاسيكية على f7: يبذل الفيل نفسه ليجذب الملك الأسود من مخبئه. ثلاث نقاط مقابل بيدق، لكن الملك سيجد نفسه في منتصف الرقعة.',
        },
        e3: {
          say: 'كيف تعرف أن التضحية سليمة؟ عُدّ ما تكسبه **بالنقلات** لا بالنقاط. إن كان على خصمك أن ينفق ثلاث نقلات ليعيد ملكه، فلديك ثلاث نقلات لتحضر قطعك.',
        },
        e4: {
          say: 'قاعدة حذر للمبتدئ: لا تضحِّ إلا إذا رأيتها حتى نهايتها. التضحية التي لا تستطيع تبريرها ليست تضحية، بل قطعة ناقصة.',
        },
      },
    },
  },

  meta: {
    rootTitle: 'Le Coup Parfait — تعلّم الشطرنج والعبه وتقدّم فيه',
    ogTitle: 'Le Coup Parfait — الشطرنج مشروحًا أخيرًا',
    androidApp: 'تطبيق Android',
    privacy: 'سياسة الخصوصية',
    deleteAccount: 'حذف حسابك',
    installDesktop: 'التثبيت على الحاسوب',
    about: 'عن المشروع',
    admin: 'الإدارة',
    friends: 'الأصدقاء',
    analysis: 'حلّل مباراة',
    sharedAnalysis: 'مباراة محلَّلة',
    learn: 'التعلّم',
    debut: 'أول فوز',
    debutDesc: 'لم تلعب الشطرنج قط؟ القطع والمات وأول مباراة تربحها، في دقائق قليلة.',
    levelTest: 'اختبار المستوى',
    tier: 'مرحلتك',
    principles: 'المبادئ وقائمة التحقق',
    career: 'المسيرة',
    leaderboard: 'الترتيب',
    community: 'المجتمع',
    signIn: 'تسجيل الدخول',
    correspondence: 'مراسلة',
    credits: 'شكر وتراخيص',
    editor: 'محرر الوضعيات',
    train: 'التدريب',
    study: 'دراسة',
    studies: 'الدراسات',
    endgames: 'نهايات المباراة',
    glossary: 'المصطلحات',
    playFriend: 'اللعب ضد شخص',
    playLichess: 'ضد لاعب من Lichess',
    play: 'العب',
    local: 'على الشاشة نفسها',
    computer: 'ضد الحاسوب',
    computerDesc: 'خمسة وعشرون مستوى، من أول نقلة إلى الأستاذ الكبير.',
    liveGame: 'مباراة مباشرة',
    lesson: 'مباراة تعليمية',
    watch: 'شاهد مباراة',
    watchSomeone: 'مباراة {pseudo}',
    forgotten: 'كلمة مرور منسية',
    stakes: 'رهانات الافتتاحيات',
    openings: 'الافتتاحيات',
    more: 'كل ما تبقى',
    settings: 'التفضيلات',
    puzzles: 'الألغاز',
    rush: 'سباق الألغاز',
    duel: 'مبارزة ألغاز',
    reset: 'كلمة مرور جديدة',
    stats: 'الإحصاءات',
    tournament: 'بطولة',
    tournaments: 'البطولات',
    computerTournament: 'بطولة ضد الحاسوب',
    verify: 'تأكيد العنوان',
    vision: 'رؤية الرقعة',
    lessonNotFound: 'الدرس غير موجود',
  },

  crash: {
    title: '‏Le Coup Parfait لم يتمكن من البدء',
    blurb: 'واجه التطبيق نفسه مشكلة. إعادة المحاولة تعيد تحميل كل شيء.',
    retry: 'حاول مجددًا',
    reference: 'رقم الحادث:',
  },

  bits: {
    challengeFrom: 'تحدٍّ لمباراة من {pseudo}',
    unrecognisedFormat: 'تنسيق غير معروف',
    paste: 'لصق',
    asImage: 'صورة',
    flip: 'قلب',
    clear: 'تفريغ',
    remove: 'إزالة',
    toMove: 'الدور',
    beforeEachMove: 'قبل كل نقلة',
    except: 'إلا:',
    syllabus: 'المنهج',
    refresh: 'تحديث',
    chapter: 'فصل',
    undo: 'تراجع',
    options: 'خيارات',
    seeMyTier: 'عرض مرحلتي',
    whichGames: 'أي المباريات تُعرض',
    watch: 'مشاهدة',
    back: 'رجوع',
    startPosition: 'الوضع الابتدائي',
    aNameAndPassword: 'اسم مستخدم وكلمة مرور',
    freeNoEmail: 'مجانًا ودون بريد إلزامي',
    playArrow: 'العب ←',
    nextMove: 'النقلة التالية',
    toEnd: 'النهاية',
    capturedPieces: 'القطع المأسورة',
    send: 'إرسال',
    goDeeper: 'التعمّق',
    service: 'الخدمة',
    load: 'تحميل',
    mainNav: 'التنقل الرئيسي',
    sections: 'الأقسام',
    needsAccount: 'يتطلب حسابًا',
    quickNav: 'تنقل سريع',
    secondaryLinks: 'روابط إضافية',
    erase: 'مسح',
    invitation: 'دعوة',
    notification: 'إشعار',
    giveUp: 'استسلام',
    reset: 'إعادة ضبط',
    analyse: 'التحليل',
    goPlay: 'اذهب للّعب',
    deadLinkShort: 'رابط غير صالح',
    newRecord: 'رقم قياسي جديد!',
    show: 'إظهار',
    hide: 'إخفاء',
  },

  rest: {
    boardFixSquares: 'للتصحيح على الرقعة: {cases}.',
    doorLearn: 'تعلّم الشطرنج من الصفر',
    doorAnalyse: 'حلّل مباراة',
    doorComputer: 'العب ضد الحاسوب',
    createAccount: 'إنشاء حساب',
    community: 'المجتمع',
    communityIntro:
      'اللاعبون الآخرون وما تفعله معهم: تقارن نفسك، وتلتقون، وترى ما تقوله مبارياتك عن لعبك.',
    leaderboardBlurb: 'من يلعب هنا وبأي مستوى. لكل نظام وقت ترتيبه، والألغاز تُحسب وحدها.',
    friendsBlurb: 'دفتر عناوينك: من المتصل، ومن تحداك، ورابط الدعوة لمن لا حساب له بعد.',
    statsBlurb:
      'ما تقوله مبارياتك عن لعبك: أضعف افتتاح لديك، ونظام الوقت الذي يناسبك، والساعة التي يسوء فيها لعبك.',
    serverDown: 'تعذّر الوصول إلى الخادم.',
    changeAvatar: 'تغيير الصورة الرمزية',
    pickAvatar: 'اختر صورة رمزية',
    yourAvatar: 'صورتك الرمزية',
    subscribeFailed: 'تعذّر حفظ الاشتراك.',
    browserRefused: 'رفض المتصفح الاشتراك.',
    settingNotSaved: 'لم يُحفظ الإعداد.',
    sendFailed: 'فشل الإرسال.',
    requestFailed: 'فشل الطلب.',
    replayAnswer: 'استمع إلى الإجابة مجددًا',
    askPlaceholder: 'اطرح سؤالك…',
    askAboutPosition: 'اطرح سؤالك عن هذه الوضعية',
    driverChessnutUsb: '‏Chessnut بالكابل',
    driverChessnutUsbModels: '‏Air, Air+, Pro (تجريبي)',
    driverMillenniumUsb: '‏Millennium بالكابل',
    driverMillenniumUsbModels: '‏ChessLink عبر USB',
    driverPegasusModels: 'كشف وجود القطع، مع مصابيح LED',
    driverDgtModels: '‏e-Board, Smart Board, USB-C (دون مصابيح LED)',
    noBluetooth: 'هذا المتصفح لا يدعم Bluetooth.',
    noHid: 'هذا المتصفح لا يدعم WebHID.',
    noSerial: 'هذا المتصفح لا يدعم Web Serial.',
    noStreams: 'لا يتيح المنفذ التسلسلي القراءة ولا الكتابة.',
    connectFailed: 'تعذّر الاتصال.',
    gattFailed: 'فشل اتصال GATT.',
    noCardChosen: 'لم تُختر أي رقعة.',
    cardDisconnected: 'انقطع اتصال الرقعة.',
    cardDisconnectedWhy: 'انقطع اتصال الرقعة: {raison}',
    boardMismatch: 'الرقعة لا تطابق المباراة. أعد القطع إلى أماكنها.',
    levelBeginner: 'مبتدئ',
    levelIntermediate: 'متوسّط',
    levelAdvanced: 'متقدّم',
    copyPosition: 'انسخ الوضعية (⁦Ctrl+Shift+C⁩)',
    positionCopied: 'نُسخ الوضع',
    copyFailed: 'تعذّر النسخ',
    clipboardRefused: 'لم يسمح المتصفح بالوصول إلى الحافظة.',
    searchPlayer: 'ابحث عن لاعب…',
    searchPlayerAria: 'ابحث عن لاعب في الدليل',
    nobodyByThatName: 'لا أحد بهذا الاسم في الدليل.',
    whiteToMove: 'الدور للأبيض',
    blackToMove: 'الدور للأسود',
    whiteFlagged: 'انتهى الوقت: سقط علم الأبيض.',
    blackFlagged: 'انتهى الوقت: سقط علم الأسود.',
    promotionChoice: 'اختيار قطعة الترقية',
    chapterDone: 'اكتمل الفصل',
    wellPlayed: 'أحسنت اللعب',
    hideOpening: 'إخفاء اسم الافتتاح',
    hideOpeningTitle: 'إخفاء (يمكن إعادته من الإعدادات)',
    won: 'فوز',
    lost: 'خسارة',
    drawn: 'تعادل',
    noResult: 'بلا نتيجة',
    white: 'الأبيض',
    black: 'الأسود',
    rowStart: 'عرض بداية الصف',
    rowNext: 'عرض بقية الصف',
    maiaDown: 'تعذّر الوصول إلى Maia.',
    engineCouldntPlay: 'لم يتمكن المحرك من اللعب. حاول مجددًا أو أعد تحميل الصفحة.',
    unreadableResponse: 'رد غير مقروء من المزوّد.',
    noStream: 'لم يُرسل المزوّد أي تدفّق.',
    evalOverTime: 'تطور التقييم خلال المباراة',
    previousMove: 'النقلة السابقة',
    seeYouSoon: 'إلى اللقاء!',
    installApp: 'تثبيت التطبيق',
    theOpponent: 'الخصم',
    theComputer: 'الحاسوب',
    justNow: 'الآن',
    liveServerDown: 'تعذّر الوصول إلى خادم المباريات. العب ضد الحاسوب في هذه الأثناء.',
    explorer: 'المستكشف',
    openingExplorer: 'مستكشف الافتتاحات',
    computerTournament: 'بطولة ضد الحاسوب',
    today: 'اليوم،',
    ratingCurveAria:
      'تصنيف {categorie}: ⁦{depart}⁩ في البداية، ⁦{arrivee}⁩ اليوم، عدد المباريات: {parties}.',
    askEngineConfirm: 'هل تطلب أفضل نقلة من المحرك؟\n\nسيُبلَّغ خصمك في دردشة المباراة.',
  },

  catalog: {
    setMaison: 'خاص بنا',
    setMaisonHint: 'ستة أشكال ممتلئة واضحة حتى في الحجم الصغير.',
    setStauntonHint: 'معيار البطولات منذ عام 1849.',
    setMeridaHint: 'خطوط واضحة، سهلة التمييز حتى بالحجم الصغير.',
    setAlphaHint: 'أشكال متينة بلا تفاصيل زائدة.',
    setChessnutHint: 'بسيط ومعاصر.',
    setFantasy: 'خيال',
    setFantasyHint: 'أحجام منحوتة وظلال ناعمة.',
    setCeltic: 'كلتي',
    setCelticHint: 'تشابكات وخطوط محفورة.',
    setSpatial: 'فضائي',
    setSpatialHint: 'أشكال مستقبلية بمنظور.',
    setRhosHint: 'ألوان مسطّحة، ملك عام.',
    setPixelHint: 'تحية لرقع زمن 8 بت.',
    setLetter: 'حروف',
    setLetterHint: 'الأحرف الأولى فقط: أقصى وضوح.',
    boardAurore: 'الشفق',
    boardNoyer: 'الجوز',
    boardMarbre: 'الرخام',
    boardArdoise: 'الأردواز',
    boardMousse: 'الطحلب',
    boardPapier: 'الورق',
    boardNeon: 'النيون',
    boardSepia: 'السيبيا',
    matIvory: 'العاج',
    matMarble: 'الرخام',
    matGlass: 'الزجاج',
    colClassic: 'العاج والأبنوس',
    colClassicHint: 'ألوان طقم بطولات حقيقي.',
    colPure: 'أبيض وأسود',
    colPureHint: 'أقصى تباين، بلا التباس.',
    colWood: 'القيقب والجوز',
    colWoodHint: 'خشبان دافئان.',
    colMarble: 'الرخام',
    colMarbleHint: 'بارد وحجري.',
    colTheme: 'حسب السمة',
    colThemeHint: 'تأخذ القطع ألوان الرقعة.',
    colCustom: 'مخصّص',
    colCustomHint: 'اختر اللونين بنفسك.',
    careerGate: 'المسيرة تحتاج إلى حساب',
    careerGateWhy: 'اثنا عشر فصلًا وتقدّم يُحفظ: لا معنى له إن اختفى بإغلاق النافذة.',
    careerGain1: 'نجومك ورتبتك وإنجازاتك محفوظة',
    careerGain2: 'المتابعة من حيث توقفت، على أي جهاز',
    careerGain3: 'خصم يناسب مستواك الحقيقي، فصلًا بعد فصل',
    tourneyGate: 'البطولات تحتاج إلى حساب',
    tourneyGateWhy: 'تقرن الساحة اللاعبين على عدة جولات: عليها أن تجدك بين المباريات.',
    tourneyGain1: 'إنشاء ساحة وتسجيل لاعبين آخرين فيها',
    tourneyGain2: 'ترتيب يستمر من جولة إلى أخرى',
    tourneyGain3: 'بطولات فردية ضد الحاسوب مع جدولها',
    friendsGate: 'قائمة الأصدقاء تحتاج إلى حساب',
    friendsGateWhy: 'يجد الأصدقاء بعضهم باسم المستخدم: لا بد من اسم.',
    friendsGain1: 'تحدّي شخص بنقرة واحدة دون رابط',
    friendsGain2: 'معرفة من المتصل ومن ينتظر نقلتك',
    friendsGain3: 'رابط دعوة باسمك',
    corrGate: 'المراسلة تحتاج إلى حساب',
    corrGateWhy: 'مباراة تدوم أيامًا يجب أن تتعرّف عليك كلما عدت، وإلا ضاعت مع أول نافذة تُغلق.',
    corrGain1: 'عدة مباريات جارية، على إيقاعك',
    corrGain2: 'عدّاد يخبرك أين حان دورك',
    corrGain3: 'لا شيء يبقى مفتوحًا بين نقلتين',
    statsGate: 'الإحصاءات تحتاج إلى حساب',
    statsGateWhy: 'تُحسب من مبارياتك المحفوظة: دون حساب لا مباراة تخصّ أحدًا.',
    statsGain1: 'دقّتك وتصنيفك التقديري، مباراة بعد مباراة',
    statsGain2: 'أكثر افتتاحاتك لعبًا ونتائجها',
    statsGain3: 'مرحلة المباراة التي تكلّفك أكثر النقاط',
    studiesGate: 'الدراسات تحتاج إلى حساب',
    studiesGateWhy: 'الدراسة ملكك وتجدها في كل زيارة: يجب معرفة صاحبها.',
    studiesGain1: 'وضعيات مشروحة، محفوظة ومستأنَفة',
    studiesGain2: 'تفريعاتك محفوظة مع تعليقاتها',
    dailyGate: 'تحدّي اليوم يحتاج إلى حساب',
    dailyGateWhy: 'الوضعية نفسها للجميع مرة في اليوم: إنها سلسلة، والسلسلة تُعدّ مع الزمن.',
    dailyGain1: 'أيامك المتتالية ورقمك القياسي',
    dailyGain2: 'أهداف اليوم ونقاطها',
    dailyGain3: 'تبقى الألغاز العادية حرّة وبلا حد',
  },

  announce: {
    fromTeam: 'كلمة من الفريق',
    forYou: 'رسالة لك',
    signed: 'من {auteur}',
    dismiss: 'إغلاق الرسالة',
  },

  admin: {
    title: 'الإدارة',
    tabTools: 'الأدوات',
    halfMovesGames: 'المباريات: {n}',
    announceSend: 'إرسال',
    notFound: 'هذه الصفحة غير موجودة',
    tryAgain: 'أعد المحاولة بعد لحظة.',
    serverDown: 'تعذّر الوصول إلى الخادم.',
    modeComputer: 'ضد الحاسوب',
    modeTournament: 'بطولة',
    modeCorrespondence: 'مراسلة',
    paceRapid: 'سريع',
    paceClassical: 'كلاسيكي',
    puzzles: 'الألغاز',
    statusCheckmate: 'كش مات',
    statusResign: 'استسلام',
    statusTimeout: 'انتهى الوقت',
    statusStalemate: 'خنق',
    filterAll: 'الكل',
    filterOnline: 'متصل',
    actionImpossible: 'إجراء غير ممكن.',
    search: 'بحث',
    online: 'متصل',
    gamesCount: 'المباريات: {n}',
    password: 'كلمة السر',
    onlineMeasure: 'متصل',
    toFix: 'للتصحيح',
    recentGames: 'آخر المباريات',
    white: 'الأبيض',
    black: 'الأسود',
    deleteGame: 'حذف هذه المباراة',
  },

  parts: {
    avatarChess: 'الشطرنج',
    avatarChessHint: 'قطع اللعبة، انسجامًا مع الموضوع.',
    avatarAnimals: 'حيوانات',
    avatarAnimalsHint: 'الأسهل تمييزًا بالحجم الصغير.',
    avatarCreatures: 'مخلوقات',
    avatarCreaturesHint: 'لمن يفضّل الخيال.',
    avatarNature: 'طبيعة',
    avatarNatureHint: 'بسيطة وواضحة ومتواضعة.',
    avatarObjects: 'أشياء',
    avatarObjectsHint: 'قليل من الشخصية دون تميمة.',
    checkmate: 'كش مات',
    gains: 'النقاط المكتسبة: {n}',
    gainsOne: 'النقاط المكتسبة: {n}',
    loses: 'النقاط المفقودة: {n}',
    losesOne: 'النقاط المفقودة: {n}',
    evenTrade: 'تبادل متكافئ',
    safeSquare: 'مربع آمن',
    withCheck: ' · كش',
    defaultVoice: 'الصوت الافتراضي',
    systemDefaultVoice: 'صوت النظام الافتراضي',
    neuralDown: 'خادم الصوت العصبي لا يستجيب.',
    engineSlow: 'المحرّك يستغرق وقتًا طويلًا للبدء.',
    engineStopped: 'توقف المحرّك',
    engineNotStarted: 'لم يبدأ المحرّك',
    analysisCancelled: 'أُلغي التحليل',
    positionRejected: 'وضعية غير صالحة: لا يستطيع المحرّك تحليلها.',
    iaUnreadable: 'رد غير مقروء من المزوّد.',
    iaNoStream: 'لم يُرسل المزوّد أي تدفّق.',
    loading3d: 'جارٍ تحميل ‏3D…',
    iaModelUnavailable: 'هذا النموذج غير متاح لمفتاحك. اختر غيره من القائمة.',
    iaKeyRefused: 'رُفض مفتاحك. تحقّق منه في الإعدادات.',
    iaOutOfCredit: 'نفد رصيدك لدى هذا المزوّد.',
    iaNoSuchModel: 'هذا النموذج غير موجود لدى هذا المزوّد. اختر غيره.',
    iaTooMany: 'طلبات كثيرة متتالية. انتظر بضع ثوانٍ.',
    iaUnreachable:
      'تعذّر الوصول إلى الخدمة. إن كانت تعمل على جهازك فاسمح لها بالرد على صفحات الويب (المتغيّر OLLAMA_ORIGINS في Ollama).',
    iaTimeout: 'تأخر المزوّد كثيرًا في الرد.',
    iaPickModel: 'اختر نموذجًا أولًا.',
    iaEnterKey: 'أدخل مفتاحك أولًا.',
    iaServerError: 'يواجه المزوّد مشكلة (الخطأ {code}). أعد المحاولة بعد قليل.',
    iaNoProvider: 'لا مزوّد مضبوط.',
  },

  common: {
    readMore: 'اقرأ المزيد',
    moveNumber: 'النقلة {n}',
    moveNumberLower: 'النقلة {n}',
    by: 'بواسطة {nom}',
    assistant: 'المساعد',
    evaluation: 'التقييم: ⁦{valeur}⁩',
    minutes: '{n} د',
    minutesPlusSeconds: '{min} د + {s} ث',
    seconds: '{n} ث',
    gamesShort: '{n} م.',
    white: 'الأبيض',
    black: 'الأسود',
    bullet: 'رصاصة',
    blitz: 'خاطف',
    rapid: 'سريع',
    classical: 'كلاسيكي',
    correspondence: 'مراسلة',
    puzzle: 'الألغاز',
    versus: 'ضد {nom}',
    loading: 'جارٍ التحميل…',
    error: 'خطأ',
    retry: 'حاول مجددًا',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    close: 'إغلاق',
    save: 'حفظ',
    back: 'رجوع',
    next: 'التالي',
    previous: 'السابق',
    copy: 'نسخ',
    copied: 'نُسخ!',
    share: 'مشاركة',
    yes: 'نعم',
    no: 'لا',
    of: 'من',
    you: 'أنت',
    computer: 'الحاسوب',
    guest: 'ضيف',
    anonymous: 'مجهول',
  },
}
