import { buildTranslatedOverlay, LocaleLessonDictionary } from "../types";

const TEEN_STORY_TITLE = "Seenaa Itoophiyaa";
const TEEN_LEARN_TITLE = "Furtuu Seeraa fi Kaardii Gochaa";
const TEEN_ACTION_LABEL = "Tarkaanfii:";
const TEEN_ACTIVITY_TITLE = "Qormaata Murtee";
const TEEN_CORRECT_PREFIX = "Sirriidha.";
const TEEN_INCORRECT_PREFIX = "Sirrii miti.";

export const OROMO_TEEN_LESSONS: LocaleLessonDictionary = {
  "teen-1": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: MKH fi heyyama hubachuu",
    moduleTag: "Moojuulii 1",
    title: "MKH maali",
    shortDescription:
      "Miidhaa qaamaa, saalaa, miiraa, diinagdee fi toora interneetii; durbootaa fi ilmaan dhiiraa miidha.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Kilabii mana barumsaa sadarkaa lammaffaa Adaamaa tokko keessatti barattoonni miidhaan koorniyaa irratti hundaa'e (MKH) rukutaa qaamaa qofa akka hin taane—akkaataa saalaa ukkaamsuu, salphisuun itti fufaa, maallaqa ykn kaffaltii barnootaa dhorkachuu, fi sodaachisuu toora interneetii durbootaa fi ilmaan dhiiraa irratti raawwatamu akka dabalatu mari'atu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: MKH kabaja namoomaa bu'uuraa fi eegumsa nageenyaa seera Itoophiyaa jalatti durbootaa fi ilmaan dhiiraatiif kenname ni cabsa.",
    actionSteps: [
      "Gosoota miidhaa 5n maqaa dhahi: qaamaa, saalaa, miiraa, diinagdee fi toora interneetii.",
      "Gorsaa mana barumsaa, ga'oomsa amanamaa ykn lakkoofsa bilbilaa 936 / 911 quunnami.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Waa'ee miidhaa koorniyaa irratti hundaa'e (MKH) kan dhugaa ta'e isa kami?",
    options: [
      "Miidhaa qaamaa, saalaa, miiraa, diinagdee fi toora interneetii durbootaa fi ilmaan dhiiraa miidhu dabalata",
      "Rukutaa qaamaa qofa jechuu dha",
      "Ga'oomsa qofa miidha",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "MKH bifa hedduu qaba; durbootas ta'e ilmaan dhiiraa miidhuu danda'a.",
  }),

  "teen-2": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: MKH fi heyyama hubachuu",
    moduleTag: "Moojuulii 1",
    title: "Heyyama (Consent)",
    shortDescription:
      "Seenaa dhiibbaa hiriyyootaa wal-gaggaffii irratti. Cal'isuun ykn sodaan gonkumaa «eeyyee» miti.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Wal-ga'ii dhuma torbanii irratti hiriyoonni Roobeel Raahel gara kutaa dhuunfaatti akka seentu dhiibbaa irraan ga'u. Raahel sodaarraa kan ka'e ni goggogdi, homaas hin dubbattu. Heyyamni (Consent) eeyyee bilisa, ifa fi gammachuun kennamu jechuu dha—cal'isuun, sodaan ykn dhiibbaan gonkumaa heyyama miti.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seera Itoophiyaa jalatti heyyamni sirriin sodaa, dirqisiisuu ykn doorsisa malee bilisaan kennamuu qaba.",
    actionSteps: [
      "Yeroo hundaa «Lakki», mamii ykn cal'isa akka mallattoo dhaabuutti kabaji.",
      "Hiriyoota dhiibbaa hiriyyootaa keessa jiran bira dhaabadhuutii iddoo nageenya hin qabne waliin gadi lakkisaa.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Namni tokko waan sodaateef ykn dhiibbaaf jettee yoo cal'ise, sun heyyamaa dhaa?",
    options: [
      "Lakki—cal'isuun ykn sodaan gonkumaa «eeyyee» miti",
      "Eeyyee, yoo sagaleedhaan lakki hin jenne",
      "Eeyyee, wal-gaggaffii irratti",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Heyyamni bilisa, ifa fi fedhiidhaan kennama; cal'isuun ykn sodaan gonkumaa heyyama miti.",
  }),

  "teen-3": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: MKH fi heyyama hubachuu",
    moduleTag: "Moojuulii 1",
    title: "Walitti dhufeenya fayyaa qabu fi hin qabne",
    shortDescription:
      "Mallattoowwan akeekkachiisaa walitti dhufeenya to'atu keessatti. Rukutaan osoo hin jiru illee to'achuun miidhaa dha.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Barakkat guyyaa hundaa bilbila Maqdas ni sakatta'a, hiriyoota daree wajjin akka hin haasofne itti hima, yoo adaadaa ishee gaafachuu dhaqxes ni aara. Rukutaan osoo hin jiru illee eenyuun akka argitu ykn ergaa ergitu to'achuun miidhaa miiraa ti.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Dirqisiisuun, addaan baasuun fi doorsisuun gosoota miidhaa ti malee mallattoo kunuunsaa ykn jaalalaa miti.",
    actionSteps: [
      "Mallattoowwan akeekkachiisaa hubadhu: bilbila sakatta'uu, addaan baasuu, hinaaffaa fi doorsisa.",
      "Namni tokko jireenya kee to'achuuf yoo yaale ga'oomsa amanamaa ykn hiriyaatti dubbadhu.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Yeroo hunda bilbila sakatta'uu fi nama tokko hiriyoota irraa addaan baasuun gosa miidhaa ti?",
    options: [
      "Eeyyee—rukutaan osoo hin jiru illee to'annoo fi addaan baasuun miidhaa dha",
      "Lakki, kun jaalala cimaa agarsiisa",
      "Yoo namoota duratti ta'e qofa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Walitti dhufeenyi fayyaa qabu amantaa fi bilisummaa irratti ijaarama malee to'annoo irratti miti.",
  }),

  "teen-4": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: MKH fi heyyama hubachuu",
    moduleTag: "Moojuulii 1",
    title: "Humna fi sababoota saalaa",
    shortDescription:
      "Yaadota dogoggoraa akka «Dhiirri dhugaa gargaarsa hin gaafatu».",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Yoonaataan dargaggoo guddaa tokkoon ukkaamfamuu isaa yeroo dubbatu itti qoosama. Yaadonni dogoggoraa miidhaa qaban kan akka «dhiirri dhugaa cal'isee obsa» ykn «durboonni cal'isanii ajajamuu qabu» jedhan miidhaa raawwattoota eegu, miidhamtootas ni cal'isiisu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Namni hundi—durboonnis ta'e ilmaan dhiiraa—nageenya, kabajaa fi deeggarsa argachuuf mirga wal-qixaa qabu.",
    actionSteps: [
      "Yaadota dogoggoraa miidhamtoota komatan ykn ilmaan dhiiraa cal'isiisan mormi.",
      "Nama miidhaan irra ga'aa jiru kamiyyuu nageenyaan akka dubbatu jajjabeessi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Yaadni dogoggoraa «Dhiirri dhugaa gargaarsa hin gaafatu» jedhu maaliif miidhaa qaba?",
    options: [
      "Ilmaan dhiiraa miidhaman qaanessuun deeggarsa akka hin arganne ittisa",
      "Ilmaan dhiiraa nageenyaan akka turan gargaara",
      "Kutaan seera Itoophiyaa ti",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Ilmaan dhiiraas ta'e durboonni miidhamuu danda'u; qaanii malee deeggarsa argachuunis isaaniif mala.",
  }),

  "teen-5": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Mirgi kee seera Itoophiyaa keessatti",
    moduleTag: "Moojuulii 2",
    title: "Heera Mootummaa",
    shortDescription:
      "Mirgi dubartootaa (Keewwata 35) fi mirgi daa'immanii (Keewwata 36).",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Bahaar Daaritti daree barnoota lammummaa keessatti barattoonni Keewwata 35 fi Keewwata 36 Heera Mootummaa Itoophiyaa dubbisu. Keewwattoonni kun dubartootaaf mirga wal-qixaa mirkaneessu; daa'imman immoo miidhaa, dagatamuu fi hojii humnaa saamichaa irraa eegu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Heera Mootummaa RFDI Keewwata 35 (Mirga Dubartootaa) fi Keewwata 36 (Mirga Daa'immanii) kabaja, wal-qixxummaa fi nageenya eegu.",
    actionSteps: [
      "Eegumsa heera mootummaa kee Keewwata 35 fi 36 jalatti jiran beeki.",
      "Qajeelfama mirgaaf waajjira dhimma koorniyaa mana barumsaa ykn EWLA (7711) quunnami.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Keewwattoonni Heera Mootummaa Itoophiyaa mirga dubartootaa fi daa'immanii eegan kamfa'i?",
    options: [
      "Keewwata 35 fi 36",
      "Keewwata 1 fi 2",
      "Seera naannoo qofa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Keewwanni 35 mirga dubartootaa, Keewwanni 36 immoo mirga daa'immanii ilaallata.",
  }),

  "teen-6": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Mirgi kee seera Itoophiyaa keessatti",
    moduleTag: "Moojuulii 2",
    title: "Gaa'elaa fi umurii",
    shortDescription:
      "Seenaa durba gaa'elaaf dirqisiifamtu. Seerri Maatii umurii gadi aanaa waggaa 18 kaa'a; gaa'elli heyyama bilisaa gaafata.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Firoonni Tigist umuriin ishee waggaa 15 taatee gaa'ela dafaa qopheessu. Tigist itti gaafatamaa mana barumsaa ishee fi ogeessa dhimma dubartootaa naannoo wajjin dubbatti; isaanis waggaa 18 dura gaa'elli seeraan ala ta'uu ibsu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri Maatii Fooyya'e umurii gaa'elaa gadi aanaa waggaa 18 kaa'a; heyyama bilisaa fi guutuu fuudhaa fi heerumtuu ni gaafata.",
    actionSteps: [
      "Namni waggaa 18 gadi ta'e kamiyyuu seeraan gaa'elaaf dirqisiifamuu akka hin dandeenye yaadadhu.",
      "Dhiibbaa gaa'ela dafaa ykn dirqamaa barsiisota, poolisii (911) ykn EWLA (7711) tti gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Seera Maatii Fooyya'e Itoophiyaa jalatti gaa'ela sirriif maaltu barbaachisa?",
    options: [
      "Lamaanuu yoo xiqqaate waggaa 18 ta'uu fi heyyama bilisaa fi guutuu kennuu qabu",
      "Umurii 15tti waliigaltee maatii qofatu barbaachisa",
      "Heyyamni dirqama miti",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Umuriin gadi aanaa seeraa waggaa 18 dha; gareen lamaanuu bilisaan heyyamuu qabu.",
  }),

  "teen-7": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Mirgi kee seera Itoophiyaa keessatti",
    moduleTag: "Moojuulii 2",
    title: "Aadaa miidhaa qabu",
    shortDescription:
      "Butuu (butaa), Faana (FGM) fi gaa'ela dirqamaa: maaliif yakka ta'an, hawaasni akkamitti jijjiirama jiru.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Hoggantoonni dargaggootaa fi jaarsoliin Affaar fi Oromiyaa keessatti marii hawaasaa gaggeessuun Faana (FGM), butuun (butaa) fi gaa'elli dirqamaa fayyaa fi barnoota maaliif akka miidhan—akkasumas seerri Itoophiyaa maaliif akka yakkaatti akka ilaalu ibsu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri Yakkaa Itoophiyaa Faana (FGM), butuu gaa'elaaf ta'u, fi gaa'ela dirqamaa ykn dafaa akka yakkaatti adaba.",
    actionSteps: [
      "Marii hawaasaa fayyaa fi barnoota durbootaa eegu deeggari.",
      "Sodaachisa FGM ykn butuu kutaa Dubartootaa fi Daa'immanii Poolisii (911) ykn 936 tti gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Seerri Itoophiyaa Faana (FGM), butuu fi gaa'ela dirqamaa akkamitti ilaala?",
    options: [
      "Seera Yakkaa jalatti yakka dha",
      "Jaarsoliin yoo walii galan hayyamamaa dha",
      "Seera malee dhimma dhuunfaa ti",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Aadaan miidhaa qaban kan akka FGM fi butuu yakka seeraan adabamu dha.",
  }),

  "teen-8": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Mirgi kee seera Itoophiyaa keessatti",
    moduleTag: "Moojuulii 2",
    title: "Seera miidhaa saalaa",
    shortDescription:
      "Dirqisiisanii wal-quunnamuu fi miidhaa saalaa Seera Yakkaa jalatti. Namni miidhame gonkumaa dogoggora hin qabu.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Miidhaa booda Meeroon namoonni uffata ishee ykn sa'aatii guyyaa ni komatu jedhee yaaddofti. Gorsaan Giddugala Tajaajila Tokkoo (One-Stop Center) ishee jajjabeessa: seera jalatti kan itti gaafatamu miidhaa raawwataa qofa—namni miidhame gonkumaa dogoggora hin qabu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Dirqisiisanii wal-quunnamuun fi miidhaan saalaa Seera Yakkaa Itoophiyaa jalatti yakka cimaa dha. Miidhamtoonni gonkumaa dogoggora hin qaban.",
    actionSteps: [
      "Sa'aatii 72 keessatti Giddugala Tajaajila Tokkoo hospitaala mootummaatti yaalii fayyaa argadhu.",
      "Ofii kee ykn miidhamaa gonkumaa hin komatin—poolisiitti ykn gargaarsa seeraatti (7711) gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question: "Miidhaan saalaa yeroo raawwatamu eenyutu itti gaafatama?",
    options: [
      "Miidhaa raawwataa qofa—namni miidhame gonkumaa dogoggora hin qabu",
      "Yoo galgala deemaan turan miidhamaa dha",
      "Namoonni lamaanuu wal-qixa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Itti gaafatamummaan yeroo hunda miidhaa raawwataa irra jira malee miidhamaa irra miti.",
  }),

  "teen-9": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Mirgi kee seera Itoophiyaa keessatti",
    moduleTag: "Moojuulii 2",
    title: "Miidhaa mana keessaa",
    shortDescription:
      "Maaliif yakka malee dhimma maatii qofa hin taane, eegumsi maal akka jiru.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Ollaawwan mana dhiyoo tokko keessatti iyyaa fi miidhaa yeroo dhaga'an namni tokko «gidduu hin seenin, dhimma maatii ti» jedha. Itoophiyaa keessatti miidhaan mana keessaa yakka dha; miidhamtoonnis eegumsaa fi gargaarsa barbaaduu danda'u.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri Yakkaa Keewwanni 564 miidhaa hiriyaa gaa'elaa ykn miseensa maatii irratti raawwatamu ni adaba—kun yakka malee dhimma dhuunfaa miti.",
    actionSteps: [
      "Miidhaan mana keessaa seeraan ala ta'uu fi gargaarsi akka jiru beeki.",
      "Kutaa Eegumsa Dubartootaa fi Daa'immanii Poolisii (911) ykn EWLA (7711) quunnami.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Seera Itoophiyaa jalatti miidhaan mana keessaa dhimma maatii dhuunfaa qofa dhaa?",
    options: [
      "Lakki—yakka dha (Seera Yakkaa Keewwata 564), eegumsis ni jira",
      "Eeyyee, poolisiin mana maatii keessa gargaaruu hin danda'u",
      "Yoo lafeen cabe qofa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Miidhaan mana keessaa yakka seeraan adabamu dha; miidhamtoonnis eegumsa ni malu.",
  }),

  "teen-10": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Mirgi kee seera Itoophiyaa keessatti",
    moduleTag: "Moojuulii 2",
    title: "Mirga daa'immanii",
    shortDescription:
      "Mirga nageenyaan jiraachuu, barachuu fi dhaggeeffamuu; akkasumas hojii daa'immanii fi of-eeggannoo dhabuu.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Saamu'eel umuriin isaa waggaa 14 ta'e guyyaa guutuu xuubii ijaarsaa akka baatuuf mana barumsaa akka dhaabu godhame. Barsiisaan isaa Saamu'eel nageenyaan gara dareetti akka deebi'u maatii isaa deeggarsa hawaasaa wajjin wal-qunnamsiisa.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Heera Mootummaa Keewwanni 36 dargaggoota waggaa 18 gadi ta'an hojii daa'immanii balaa qabu, dagatamuu fi barnoota dhorkamuu irraa eega.",
    actionSteps: [
      "Hojii daa'immanii balaa qabuu fi barnoota irraa dagatamuu adda baasi.",
      "Gargaarsaaf bilbila gargaarsa daa'immanii 936 bilbili ykn gorsaa mana barumsaatti dubbadhu.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question: "Keewwanni 36 dargaggoota waggaa 18 gadii maali irraa eega?",
    options: [
      "Hojii balaa qabu, dagatamuu fi miidhaa irraa, barnootaa fi nageenya isaanii eegaa",
      "Mana barumsaa deemuu irraa",
      "Hiriyoota wajjin ispoortii taphachuu irraa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Daa'immanii fi dargaggoonni nageenya, barnootaa fi kunuunsaaf mirga heera mootummaa qabu.",
  }),

  "teen-11": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mana barumsaa fi jireenya guyyaa guyyaa",
    moduleTag: "Moojuulii 3",
    title: "Mana barumsaa keessatti ukkaamsuu",
    shortDescription:
      "Waajjira Dhimma Koorniyaa, gorsaa ykn poolisiitti gabaasi.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Barattuun Hawaasaa tokko naannoo kortoo mana barumsaatti tuqaa hin barbaadamnee fi doorsisa mudatti. Guyyoota barreessitee qabatti, hiriyaa amanamtuu fidatti, waajjira dhimma koorniyaa mana barumsaa fi gorsaatti gabaasti.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Manni barumsaa iddoo barumsaa nageenya qabu kan ukkaamsuu saalaa ykn jechaa irraa bilisa ta'e dhiyeessuu qaba.",
    actionSteps: [
      "Guyyoota, iddoowwan fi ragaawwan nageenyaan galmeessi.",
      "Waajjira dhimma koorniyaa mana barumsaa, gorsaa ykn poolisiitti (911) gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Mana barumsaa keessatti ukkaamsuu eessatti gabaasuu dandeessa?",
    options: [
      "Waajjira dhimma koorniyaa mana barumsaa, gorsaa, barsiisaa amanamaa ykn poolisiitti",
      "Eessayyuu miti—barattoonni obsuu qabu",
      "Miidiyaa hawaasaa ummataa irratti qofa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Waajjirri dhimma koorniyaa mana barumsaa, gorsitoonnii fi poolisiin karaa gabaasa seeraa ti.",
  }),

  "teen-12": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mana barumsaa fi jireenya guyyaa guyyaa",
    moduleTag: "Moojuulii 3",
    title: "Gidirsuu fi miidhaa garee",
    shortDescription: "Nageenyaan dhaabbadhu: galmeessi, himi, deeggari.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Gareen barattoota gurguddoo mana barumsaa booda mucaa xiqqaa tokko marsan. Namoonni bira turan balaa dabaluu dhiisanii barsiisaa waamuun, bal'ina isaa nageenyaan galmeessuun fi barataa sana gara kutaa nageenya qabuutti geessuun gargaaru.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Doorsisaa fi miidhaan garee adabamuu qaba; gochi namoota bira jiranii nageenya qabu hiriyoota eeguuf gargaara.",
    actionSteps: [
      "Gidduu hin seenin ykn miidhaa hin hammeessin—dursa nageenya kee eegi.",
      "Dhugaawwan galmeessi, ga'oomsa amanamaatti himi, barataa miidhamus deeggari.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Hiriyaa daree gidirsuu garee mudate gargaaruuf karaan hundarra nageenya qabu isa kami?",
    options: [
      "Nageenya kee eegi, barsiisaa/ga'oomsa beeksisi, bal'ina galmeessi, hiriyaa darees deeggari",
      "Lola guddaa kaasi",
      "Toora interneetii irratti qoosuu dhaaf waraabi",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Gochi namoota bira jiranii nageenya qabu—galmeessuu, himuu fi deeggaruun—gidirsuu dhaabuuf gargaara.",
  }),

  "teen-13": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mana barumsaa fi jireenya guyyaa guyyaa",
    moduleTag: "Moojuulii 3",
    title: "Imala fi hojii nageenya qabu",
    shortDescription:
      "Hojii manaa, mana barumsaatti imaluu, daldala namootaa (trafficking) fi dhiyeessii hojii sobaa.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Namni hin beekne tokko Salaamaawititti yoo warra isheetti hin himin yeruma san imalte «hojii magaalaa mindaa guddaa qabu» dhiyeessa. Adaadaan ishee dhiyeessiin hojii sobaa fi imalli ariifachiisaan kiyyoo daldala namootaa (trafficking) beekamaa ta'uu ishee akeekkachiifti.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri farra daldala namootaa qacarrii gowwoomsaa, hojii manaa dirqamaa fi saamicha daa'immanii ni dhorka.",
    actionSteps: [
      "Dhiyeessii hojii kamiyyuu maatii amanamaa ykn waajjira hojii naannoo wajjin mirkaneeffadhu.",
      "Yoo shakkisiise bilbila farra daldala namootaa 8797 (24/7) bilbili.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Mallattoon akeekkachiisaa guddaan daldala namootaa ykn kiyyoo hojii nageenya hin qabnee maali?",
    options: [
      "Namni hin beekne dhiyeessii hojii iccitii dhugaa hin fakkaanneef dafii akka imaltu si ariifachiisuu",
      "Leenjii hojii mana barumsaa mirkanaa'e kan hayyama warraa fi barsiisaa qabu",
      "Gareedhaan mana barumsaa deemuu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Dhiyeessiin hojii gowwoomsaa fi iccitiin mallattoowwan akeekkachiisaa daldala namootaa beekamoo dha.",
  }),

  "teen-14": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mana barumsaa fi jireenya guyyaa guyyaa",
    moduleTag: "Moojuulii 3",
    title: "Alkoolii, qorsaa fi heyyama",
    shortDescription:
      "Namni machoo'e heyyama kennuu hin danda'u. Hiriyoota kee eegi.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Kabaja eebbifamuu irratti namni tokko dhugaatii hiriyaa tokkotti alkoolii dabalataa naqa. Hiriyoonni mataan ishee akka naanna'e hubatanii cinaa ishee turu, namni kamiyyuu akka ishee hin fudhanne dhoowwu, obboleettii ishee guddoo waamanii nageenyaan mana geessu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Namni machoo'e, qorsaan qabame ykn of wallaale seeraan heyyama kennuu hin danda'u.",
    actionSteps: [
      "Hiriyaan kee yoo machoo'e ykn dhukkubsate gonkumaa kophaa hin dhiisin.",
      "Dhugaatii kee eegi, namoota amanamoo wajjin geejjiba nageenya qabu qopheessi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Namni machoo'e ykn of wallaale heyyama kennuu ni danda'aa?",
    options: [
      "Lakki—namni machoo'e heyyama kennuu hin danda'u",
      "Eeyyee, yoo duraan seeqe",
      "Eeyyee, yoo wal-gaggaffii dhufe",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Heyyamni sammuu ifaa fi fayyaa qabu barbaada. Hiriyoota kee eegi.",
  }),

  "teen-15": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Jireenya dijitaalaa",
    moduleTag: "Moojuulii 4",
    title: "Miidhaa toora interneetii fi sodaachisuu (Blackmail)",
    shortDescription:
      "Suuraa dhuunfaa heyyama malee tamsaasamu. Ragaa kuusi, ugguri (block), gabaasi.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Wal-dhabdee booda hiriyaan duraanii yoo isheen hin ajajamne suuraa dhuunfaa Haanaa akka tamsaasu sodaachisa. Haanaan kaffaluu ykn ajajamuu diddi—doorsisa sana iskirinshootii gootee kuusti, akkaawuntii uggurti, haadha ishee fi poolisiitti himti.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Heyyama malee suuraa qooduu fi toora interneetii irratti sodaachisuun (blackmail) Labsii Yakka Kompiyuutaraa fi Seera Yakkaa Itoophiyaa jalatti yakka dha.",
    actionSteps: [
      "Sodaachisaaf hin kaffalin ykn hin ajajamin—iskirinshootii akka ragaatti kuusi.",
      "Akkaawuntii ugguri, ga'oomsa amanamaatti himi, kutaa yakka saayibarii poolisiitti gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Namni tokko yoo hin ajajamne suuraa dhuunfaa kee akka tamsaasu yoo si sodaachise maal gochuu qabda?",
    options: [
      "Ragaa kuusi, ugguri, ga'oomsa amanamaatti himi, poolisiittis gabaasi",
      "Akka dhaabuuf maallaqa ykn suuraa dabalataa ergi",
      "Ragaa hunda haqiitii cal'isi",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Sodaachisaaf gonkumaa hin jilbeeffatin. Ragaa kuusi, ugguri, gabaasi.",
  }),

  "teen-16": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Jireenya dijitaalaa",
    moduleTag: "Moojuulii 4",
    title: "Qooduu fi iccitii",
    shortDescription:
      "Maal hin maxxansin, sirreeffamoota iccitii, fi gadi buusuu (takedown).",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Daawit sirreeffamoota miidiyaa hawaasaa isaa sakatta'a: piroofaayilii isaa gara dhuunfaatti jijjiira, mallattoo iddoo (location) naannoo mana barumsaa cufa, namni tokko hayyama malee suuraa isaa yoo maxxanse akkamitti akka gadi buusisu (takedown) barata.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Suuraa fi odeeffannoo dhuunfaa kee kan to'atu si'i; waltajjiileen fi seera raawwachiistonni qabiyyee miidhaa gadi buusuu (takedown) ni deeggaru.",
    actionSteps: [
      "Akkaawuntii dhuunfaa godhii qabadhu; yuuniformii mana barumsaa ykn iddoo manaa maxxansuu irraa of qusadhu.",
      "Namni kamiyyuu heyyama malee suuraa kee yoo qoode meeshaa gabaasa/gadi buusuu waltajjii fayyadami.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question: "Amalli kamtu iccitii dijitaalaa kee hundarra gaarii eega?",
    options: [
      "Sirreeffamoota akkaawuntii dhuunfaa fayyadamuu fi iddoo manaa/mana barumsaa ykn suuraa dhuunfaa qooduu dhiisuu",
      "Hordoftoota hin beekamne hunda simachuu",
      "Jecha iccitii (password) kee hiriyootaaf qooduu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Sirreeffamoonni iccitii cimaa fi of-eeggannoon qooduun balaa toora interneetii hir'isa.",
  }),

  "teen-17": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Haqa argachuu fi deeggarsa",
    moduleTag: "Moojuulii 5",
    title: "Akkamitti gabaasuu",
    shortDescription:
      "Kutaa Poolisii Dubartootaa fi Daa'immanii, buufata fayyaa, fi qorannoon fayyaa fi ragaan maaliif barbaachisaa ta'e.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Ogeessi fayyaa Giddugala Tajaajila Tokkoo Yaadannoo Gaandii keessatti hojjetu, sa'aatii 72 keessatti hospitaala deemuu qoricha hatattamaa (PEP/EC), deeggarsa miiraa fi waraqaa ragaa fayyaa seeraa poolisii fi mana murtiif ta'u akka kennu ibsa.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Giddugaloonni Tajaajila Tokkoo hospitaala mootummaa fi Kutaaleen Eegumsa Dubartootaa fi Daa'immanii Poolisii kunuunsa iccitii fi galmee seeraa ni kennu.",
    actionSteps: [
      "Hanga danda'ametti dafii (filannoon sa'aatii 72 keessatti) Giddugala Tajaajila Tokkootti yaalii fayyaa argadhu.",
      "911 (Poolisii), 936 (Bilbila Gargaarsa Daa'immanii) ykn 7711 (Gargaarsa Seeraa EWLA) bilbili.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Dafanii buufata fayyaa ykn Giddugala Tajaajila Tokkoo deemuun maaliif baay'ee barbaachisaa dha?",
    options: [
      "Yaalii fayyaa hatattamaa kenna, haqaafis ragaa seeraa eega",
      "Barbaachisummaa nageenyaa bakka bu'a",
      "Maallaqa yoo fidde qofa deemuu dandeessa",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Kunuunsi dafaa fayyaa eega; yoo gabaasuu filattes ragaa fayyaa kenna.",
  }),

  "teen-18": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Haqa argachuu fi deeggarsa",
    moduleTag: "Moojuulii 5",
    title: "Mana murtii deemuu",
    shortDescription:
      "Gargaarsa seeraa, ol'aantummaa, hawaasa dubartootaa, hojii dhuga-baatuun hojjetu, fi eenyummaa eegsisuu.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Dhuga-ba'uu dura dhuga-baatuun dargaggoo tokko abukaatoo gargaarsa seeraa EWLA wajjin wal-arga; abukaatichis mana murtii, abbaan alangaa akkamitti ragaa akka dhiyeessu fi dargaggoonni miidhaman akkamitti eegumsa iccitii gaafachuu akka danda'an ibsa.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Gargaarsi seeraa bilisaa (akka EWLA 7711) fi tarkaanfiiwwan eegumsa daa'immanii/miidhamtootaa miidhamtoonni nageenyaan mana murtii akka adeeman gargaaru.",
    actionSteps: [
      "Karaa EWLA (7711) ykn waajjiraalee haqaa naannoo gargaarsa seeraa bilisaa gaafadhu.",
      "Dhuga-baatonni dargaggoon iccitii fi deeggarsa nama amanamaa irraa gaafachuu akka danda'an beeki.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Miidhamtootaaf gorsa seeraa bilisaa fi deeggarsa mana murtii eenyutu kennuu danda'a?",
    options: [
      "Dhaabbilee gargaarsa seeraa akka EWLA (7711), abbootii alangaa fi waldaalee dubartootaa",
      "Abukaatota dhuunfaa gatii guddaa qaban qofa",
      "Mana murtii keessatti dargaggoota namni gargaaru hin jiru",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Gargaarsi seeraa bilisaa fi tajaajilli deeggarsa miidhamtootaa mirga kee eeguuf jiru.",
  }),

  "teen-19": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Haqa argachuu fi deeggarsa",
    moduleTag: "Moojuulii 5",
    title: "Hiriyaa deeggaruu",
    shortDescription:
      "Dhaggeeffadhu, amani, seenaa hin tamsaasin, gargaarsa akka argatu gargaari.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Saaraan waa'ee miidhaa tokkoo hiriyaa ishee baay'ee jaallattu Beetiitti yeroo himtu, Beetiin tasgabbiidhaan dhaggeeffatti, «Sin amana, dogoggora kees miti» jetti, odeeffannoo hamii irraa iccitiin eegdi, gorsaa biras waliin deemuu dhiyeessiti.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Deeggarsi miidhamaa giddugaleessa godhate amanuu, iccitii eeguu fi miidhamaan tarkaanfii itti aanu akka filatu hayyamuu dha.",
    actionSteps: [
      "«Sin amana. Dogoggora kee miti» jedhi.",
      "Oduu hin tamsaasin; ga'oomsa amanamaa ykn bilbila gargaarsaa wajjin wal-qunnamsiisuuf gargaari.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Yeroo hiriyaan tokko miidhaa ibsitu deebiin jalqabaa hundarra gaarii maali?",
    options: [
      "Tasgabbiidhaan dhaggeeffadhu, amani, iccitii eegi, deeggarsa akka argattu gargaari",
      "Daree guutuutti himi",
      "Maaliif akka hin lolle gaafadhu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Komii malee dhaggeeffachuun fi iccitii eeguun miidhamtoonni gargaarsa akka barbaadan gargaara.",
  }),

  "teen-20": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Haqa argachuu fi deeggarsa",
    moduleTag: "Moojuulii 5",
    title: "Geeddaruu fidaa ta'i",
    shortDescription: "Kilaboota mana barumsaa, garee hiriyyootaa fi sagalee hawaasaa.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Barattoonni Maqalee keessatti kilabii mana barumsaa «Kabajaa fi Nageenya» jedhu jalqabu. Poostaroota heyyamaa qopheessu, lakkoofsota bilbila gargaarsaa afaan naannootiin qoodu, jaarsolii fi warraas barnoota durbootaa akka deeggaran affeeru.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Hoggansi dargaggootaa kilaboota mana barumsaa fi garee hiriyyootaa keessatti hawaasa nageenya qabuu fi miidhaa irraa bilisa ta'e ijaara.",
    actionSteps: [
      "Kilabii nageenya mana barumsaa ykn humneessuu durbootaa/ilmaan dhiiraatti makami ykn jalqabi.",
      "Lakkoofsota bilbila gargaarsaa mirkanaa'an (911, 936, 7711, 8335) hiriyootaaf qoodi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Dargaggoonni mana barumsaa fi naannoo isaanii keessatti MKH ittisuuf akkamitti gargaaruu danda'u?",
    options: [
      "Kilaboota mana barumsaatti makamuun, kabaja agarsiisuun, hiriyoota deeggaruun fi madda gargaarsaa qooduun",
      "Ukkaamsuu naannoo isaanii tuffachuun",
      "Miidhamtoota komachuun",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Hoggansi hiriyyootaa fi hubannoo waliinii jijjiirama hawaasaa itti fufaa fida.",
  }),

  "teen-extra-1": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Maali, maaliif jireenya dhugaa hin taane",
    shortDescription:
      "Qabiyyee dhiyeessiin sirreeffame, qaamni dhugaa hin taane, heyyamni dhugaa hin jiru.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Qajeelfamni tasgabbaa'aa fi ifaan kun suuraan saalaa (pornography) miidiyaa taphatame, barreeffame fi gulaalame ta'uu isaa ibsa—walitti dhufeenya dhugaa, qaama dhugaa ykn heyyama waliinii dhugaa hin agarsiisu.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Yaada Ijoo: Suuraan saalaa agarsiisa daldalaa ti malee walitti dhufeenya dhihoo namaa ykn kabaja dhugaaf fakkeenya miti.",
    actionSteps: [
      "Miidiyaan daldalaa qophaa'ee fi gulaalame ta'uu isaa yaadadhu.",
      "Waa'ee walitti dhufeenya fayyaa qabuu barsiisota amanamoo fi madda fayyaa irraa baradhu.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Suuraan saalaa maaliif waa'ee walitti dhufeenyaa fakkii sobaa kenna?",
    options: [
      "Heyyama dhugaa ykn kabaja waliinii malee taphatamee fi gulaalamee waan qophaa'uuf",
      "Waa'ee jaalala dhugaa dookimantarii waan ta'eef",
      "Jireenya dhugaa keessatti namni hundi akkasitti waan hojjetuuf",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Miidiyaan ilaalamuu dhaaf qophaa'a malee walitti dhufeenya fayyaa qabuu fi heyyama irratti hundaa'e hin calaqqisiisu.",
  }),

  "teen-extra-2": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Yaada fi walitti dhufeenya irratti dhiibbaa",
    shortDescription:
      "Yaada fayyaa hin qabne waa'ee heyyamaa, bifa qaamaa fi abdii. Walitti dhiyeenyi dhugaa kabaja, heyyama fi wal-hubannoo irratti hundaa'a.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Qabiyyee saalaa irra deddeebi'anii ilaaluun waa'ee qaamaa abdii dhugaa hin taane uumuu, hiriyoota dhiibuu fi heyyama burjaajessuu danda'a. Walitti dhiyeenyi dhugaa kabaja, heyyama ifaa fi wal-hubannoo dhugaa irratti ijaarama.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Yaada Ijoo: Walitti dhufeenyi fayyaa qabu kabaja, wal-quunnamtii fi heyyama irratti hirkata—gonkumaa dhiibbaa irratti miti.",
    actionSteps: [
      "Miidiyaan bifa qaamaa fi abdii akkamitti akka jal'isu hubadhu.",
      "Hiriyummaa fi walitti dhufeenya keessatti wal-quunnamtii banaa fi kabaja waliiniif gatii kenni.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question: "Walitti dhiyeenyi dhugaa maal irratti hundaa'a?",
    options: [
      "Kabaja, heyyama bilisaa fi wal-quunnamtii dhugaa",
      "Viidiyoo saalaa keessaa fakkii garagalchuu",
      "Fudhatama argachuuf nama dhiibuu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Kabajni, heyyamni fi wal-quunnamtiin bu'uura walitti dhufeenya fayyaa qabuu ti.",
  }),

  "teen-extra-3": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Yoo tasa argite",
    shortDescription:
      "Dogoggora kee miti. Cufi, hin qoodin, ga'oomsa amanamaa tokkotti himi, sodaa malee gaaffii gaafadhu.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Yeroo tokko tokko pop-up ykn liinkiin garee haasaa keessatti tasa qabiyyee saalaa bana. Waan dogoggoraa hin hojjenne. Yeruma san cufi, hin dabarsin, yoo burjaajofte ykn aarte ga'oomsa amanamaa wajjin haasa'i.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Yaada Ijoo: Tasa arguun gonkumaa dogoggora kee miti—cufi, hin qoodin, ga'oomsa amanamaa gaafadhu.",
    actionSteps: [
      "Fuula sana cufi ykn yeruma san haasaa sana keessaa bahi.",
      "Gonkumaa hin dabarsin; warra, barsiisaa ykn gorsaa amanamaa wajjin haasa'i.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Yoo qabiyyeen saalaa tasa iskiriinii kee irratti mul'ate maal gochuu qabda?",
    options: [
      "Yeruma san cufi, hin qoodin, sodaa malee ga'oomsa amanamaa wajjin haasa'i",
      "Hiriyootaaf dabarsi",
      "Namni siif ergullee qaana'ii dhoksi",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Cufuu fi ga'oomsa amanamaa wajjin haasa'uun nageenyaa fi hubannoo kee eega.",
  }),

  "teen-extra-4": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Yoo namni sitti agarsiise ykn si dhiibe",
    shortDescription:
      "Kun gowwoomsuu (grooming) ykn miidhaa ta'uu danda'a. «Lakki» jedhi, bahi, nama tokkotti himi.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Dargaggoon guddaan ykn ga'oomsi tokko akka sitti hin tolle gochuuf ykn daangaa kee qoruuf viidiyoo saalaa yoo sitti agarsiise, sun mallattoo akeekkachiisaa gowwoomsuu (grooming) ykn miidhaa ti. Lakki jedhi, yeruma san bahi, ga'oomsa amanamaatti himi.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Daa'immanii fi dargaggoota qabiyyee saalaatiif saaxiluun ykn dhiibuun seera eegumsa daa'immanii jalatti gowwoomsuu (grooming) fi miidhaa dha.",
    actionSteps: [
      "Jabeenyaan lakki jedhiitii gara iddoo ummataa ykn maatii nageenya qabuutti siqi.",
      "Yeruma san ga'oomsa amanamaatti, barsiisaatti himi ykn 936 bilbili.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Namni tokko viidiyoo saalaa sitti agarsiisee yoo si dhiibe, sun mallattoo maaliiti?",
    options: [
      "Gowwoomsuu (grooming) ykn miidhaa ta'uu mala—lakki jedhi, bahi, ga'oomsa amanamaatti himi",
      "Hiriyummaa idilee",
      "Waan iccitii gochuu qabdu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Daangaa laaffisuuf miidiyaa saalaa fayyadamuun tooftaa gowwoomsuu ti; ga'oomsa nageenya qabutti himi.",
  }),

  "teen-extra-5": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Suuraa, ergaa saalaa (sexting) fi seera",
    shortDescription:
      "Suuraan saalaa nama umuriin isaa waggaa 18 gadi ta'e kan qabu akka qabiyyee miidhaa saalaa daa'immanii ilaalama. Hin ergin, hin darbin, hin qabaatin. Abukaatoon keewwattoota Labsii Yakka Kompiyuutaraa fi Seera Yakkaa sirriitti mirkaneessuu qaba.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Namni tokko «akka na amantu mirkaneessuuf» suuraa dhuunfaa yoo gaafatellee, suuraa saalaa nama waggaa 18 gadii qooduun ykn dabarsuun seera jalatti akka qabiyyee miidhaa saalaa daa'immaniitti ilaalama. Gonkumaa hin kaasin, hin ergin, hin dabarsin.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Labsiin Yakka Kompiyuutaraa fi Seerri Yakkaa suuraa saalaa daa'immanii (<18) oomishuu, qabaachuu ykn qooduu ni dhorku.",
    actionSteps: [
      "Suuraa dhuunfaa ykn saalaa kan kee ykn hiriyootaa gonkumaa hin ergin, hin dabarsin.",
      "Suuraa hin gaafatamne gargaarsa ga'oomsa amanamaatiin haqi/gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Dargaggoonni suuraa saalaa nama waggaa 18 gadii maaliif gonkumaa erguu, dabarsuu ykn qabaachuu hin qabne?",
    options: [
      "Seera eegumsa daa'immanii fi yakka saayibarii jalatti seeraan ala waan ta'eef, dargaggootas balaaf saaxila",
      "Haasaa dhuunfaa keessatti yoo ergame miidhaa hin qabu",
      "Seerri iccitii ga'oomsaa qofa eega",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Suuraan saalaa daa'immanii seeraan akka qabiyyee miidhaa saalaa daa'immaniitti ilaalama.",
  }),

  "teen-extra-6": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Sodaachisuu saalaa (Sextortion)",
    shortDescription:
      "Hin kaffalin, hin ajajamin. Ragaa kuusi, ugguri, ga'oomsa amanamaa tokkotti himi, kutaa yakka saayibarii poolisiitti gabaasi. Seera cabsaa jiru sodaachisaadha.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Gowwoomsitoonni toora interneetii yeroo baay'ee akka hiriyaa fakkaatanii suuraa gaafatu, sana booda maallaqa ykn suuraa dabalataa gaafatu. Hin kaffalin, hin ajajamin—seera cabsaa kan jiru isa sodaachisu dha. Iskirinshootii kuusi, ugguri, gabaasi.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Sodaachisuun saalaa (sextortion) fi doorsisni yakka cimaa dha. Seera cabsaa kan jiru sodaachisaa dha malee miidhamaa miti.",
    actionSteps: [
      "Wal-quunnamtii hunda dhaabi, gonkumaa maallaqa hin kaffalin ykn suuraa dabalataa hin ergin.",
      "Ragaa kuusi, ga'oomsa amanamaatti himi, kutaa yakka saayibarii poolisiitti (911) gabaasi.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Akkaawuntiin toora interneetii tokko suuraadhaan yoo si sodaachise eenyutu seera cabsaa jira?",
    options: [
      "Sodaachisaa—ragaa kuusi, ugguri, ga'oomsa amanamaa wajjin gabaasi",
      "Si'i, kanaaf cal'istee kaffaluu qabda",
      "Eenyullee miti, haasaan toora interneetii seera hin qabu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Sodaachisuun fi sextortion yakka dha; poolisiin fi ga'oomsi amanamoon dhaabuuf gargaaruu danda'u.",
  }),

  "teen-extra-7": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Suuraa saalaa fi miidhaa",
    shortDescription:
      "Miidhaan akka waan idilee ykn bareedaatti yoo agarsiifame, walitti dhufeenya dhugaaf fakkeenya miti.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Viidiyoowwan saalaa baay'een aarii, salphisuun ykn humna akka waan idileetti agarsiisu. Jireenya dhugaa keessatti miidhaan fi tuffiin miidhaa qaba, seeraan alas. Kunuunsi dhugaa gonkumaa nama hin miidhu, hin xureessus.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Yaada Ijoo: Miidhaan ykn dirqisiisuun walitti dhufeenya dhugaa keessatti gonkumaa idilee, jaalala ykn fudhatama hin qabu.",
    actionSteps: [
      "Miidiyaa miidhaa ykn tuffii akka waan idileetti ilaalu tuffadhu.",
      "Hiriyoonni nama miidhuu ykn dirqisiisuu irratti yoo qoosan dubbadhu.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Viidiyoon tokko miidhaa ykn humna akka waan idileetti yoo agarsiise maal yaadachuu qabda?",
    options: [
      "Soba fi miidhaa qaba—walitti dhufeenyi dhugaa nageenyaa fi kabaja irratti hundaa'a",
      "Ga'oomsi idileen akkasitti wal-keessummeessa",
      "Lamaanuu yoo gurguddaa ta'an rakkoo hin qabu",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Miidhaan gonkumaa walitti dhufeenya fayyaa qabu ykn seera qabeessaaf fakkeenya miti.",
  }),

  "teen-extra-8": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Amala fi gargaarsa argachuu",
    shortDescription:
      "Mallattoowwan rakkoo ta'aa jiraachuu fi tarkaanfiiwwan hojiirra oolan. Gorsaan ykn doktarri adaba malee gargaaruu danda'a.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Namni tokko qabiyyee saalaa ilaaluu keessatti qabamuu yoo itti dhaga'ame—hirriba dhabuu, bilbila dhoksuu ykn dhiphina dhaga'uu—isaan hamaa ykn cabaa miti. Tarkaanfiiwwan hojiirra oolan kan akka halkan meeshaa malee rafuu fi gorsaa ykn doktara wajjin haasa'uu adaba malee gargaaru.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Deeggarsaa: Gorsitoonni, doktaroonnii fi bilbilli gargaarsaa 8335 qaanii ykn adaba malee deeggarsa iccitii ni kennu.",
    actionSteps: [
      "Halkan bilbila kutaa ciisichaa keessaa baasii, filtaroota qabiyyee fayyadami.",
      "Gorsaa mana barumsaa, doktara ykn Bilbila Fayyaa Sammuu 8335 quunnami.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Amala hin barbaadamneef gorsaa ykn doktara irraa gargaarsa yoo gaafatte maaltu ta'a?",
    options: [
      "Adaba malee deeggarsa hojiirra ooluu fi iccitii kennuu danda'u",
      "Mana barumsaa irraa ari'amta",
      "Amala toora interneetii irratti namni gargaaruu danda'u hin jiru",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Gorsitoonnii fi doktaroonni kabajaa fi iccitiidhaan fayyaa kee deeggaru.",
  }),

  "teen-extra-9": buildTranslatedOverlay({
    moduleTitle:
      "Moojuulii dabalataa: Suuraa saalaa (Pornography), miidiyaa fi nageenya kee",
    moduleTag: "Moojuulii dabalataa",
    title: "Ga'oomsa amanamaa wajjin haasa'uu",
    shortDescription:
      "Shaakala haasaa fi yoo nama jalqabaa si hin dhaggeeffatin maal gochuu.",
    storyTitle: TEEN_STORY_TITLE,
    storyBody:
      "Jechoota salphaadhaan jalqabuu dandeessa: «Toora interneetii irratti wanta natti hin tolle argeera, gorsan barbaada.» Ga'oomsi jalqabaa yoo hojiin qabame ykn si hin dhaggeeffatin, ga'oomsa amanamaa biraa, gorsaa mana barumsaa ykn bilbila gargaarsaa yaali.",
    learnTitle: TEEN_LEARN_TITLE,
    actionLabel: TEEN_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Gochaa: Namni si dhaggeeffatee gargaarutti ga'oomsa amanamoo ykn bilbiloota gargaarsaa (936 / 8335) quunnamuu itti fufi.",
    actionSteps: [
      "Ga'oomsa amanamaa gorsa gaafachuuf sarara jalqabaa tasgabbaa'aa shaakali.",
      "Ga'oomsi tokko yoo si hin dhaggeeffatin gorsaa, barsiisaa ykn bilbila gargaarsaa wajjin haasa'i.",
    ],
    activityTitle: TEEN_ACTIVITY_TITLE,
    question:
      "Ga'oomsi jalqabaa itti haasofte yoo si hin dhaggeeffatin maal gochuu qabda?",
    options: [
      "Ga'oomsa amanamaa biraa, gorsaa mana barumsaa ykn bilbila gargaarsaa wajjin haasa'i",
      "Abdii kutadhuutii gonkumaa lammata hin gaafatin",
      "Waan hunda iccitii godhi",
    ],
    correctIndex: 0,
    correctPrefix: TEEN_CORRECT_PREFIX,
    incorrectPrefix: TEEN_INCORRECT_PREFIX,
    explanation:
      "Yeroo hunda ga'oomsi amanamoon biroo fi gorsitoonni dhaggeeffachuuf qophaa'an jiru.",
  }),
};
