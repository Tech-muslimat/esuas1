import { buildTranslatedOverlay, LocaleLessonDictionary } from "../types";

const ADULT_STORY_TITLE = "Haala Jireenya Dhugaa";
const ADULT_LEARN_TITLE = "Furtuu Seeraa fi Kaardii Gochaa";
const ADULT_ACTION_LABEL = "Tarkaanfii:";
const ADULT_ACTIVITY_TITLE = "Qormaata Murtee";
const ADULT_CORRECT_PREFIX = "Sirriidha.";
const ADULT_INCORRECT_PREFIX = "Sirrii miti.";

export const OROMO_ADULT_LESSONS: LocaleLessonDictionary = {
  // =========================================================================
  // Ga'oomsa waggaa 18 ol kan hin fuune/hin heerumne: Yuunivarsiitii fi bakka hojii (20)
  // =========================================================================
  "adult-unmarried-1": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Jireenya kaampaasii fi walitti dhufeenya",
    moduleTag: "Moojuulii 1",
    title: "Ga'oomsa gidduutti heyyama",
    shortDescription:
      "Seenaa sirna dormii irratti. Heyyamni bilisa, ifa, itti fufaa fi yeroo kamiyyuu deebisuu danda'amu dha.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Wal-ga'ii dormii kaampaasii tokko irratti barattoonni lama kophaa haasa'uuf walii galu, sana booda tokko yaada isaa/ishee jijjiiree deemuu barbaada. Heyyamni bilisa, ifa fi itti fufaa ta'uu qaba—yeroo kamiyyuu deebifamuu danda'a.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seera Itoophiyaa jalatti gochi saalaa heyyama malee raawwatamu kamiyyuu walitti dhufeenya duraanii ykn affeerraa irraa kan hafe yakka dha.",
    actionSteps: [
      "Ifaan mirkaneeffadhu, mamii ykn «lakki» kamiyyuu yeruma san kabaji.",
      "Hiriyoota wal-ga'ii keessaa nageenyaan bahuu barbaadan deeggari.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Namni tokko yeroo waliin dabarsuuf walii galee sana booda yaada isaa yoo jijjiire maaltu hojjeta?",
    options: [
      "Heyyamni yeroo kamiyyuu deebifamuu ni danda'a; yeruma san kabajamuu qaba",
      "Erga eeyyee jedhanii booda yaada isaanii jijjiiruu hin danda'an",
      "Cal'isuun eeyyee jechuu dha",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Heyyamni itti fufaa dha; yeroo kamiyyuu deebifamuu danda'a.",
  }),

  "adult-unmarried-2": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Jireenya kaampaasii fi walitti dhufeenya",
    moduleTag: "Moojuulii 1",
    title: "Alkoolii, caatii fi heyyama",
    shortDescription:
      "Namni machoo'e, caatii nyaatee ykn rafe heyyama kennuu hin danda'u. Dhugaatii wal-makuu fi hiriyoota eeguu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barataan tokko dhugaatii makame ykn caatii irraa kan ka'e baay'ee yoo machoo'e ykn hirribaa yoo qabame, hiriyoonni nageenya isaa/ishee eeguuf gidduu seenu, hiriyoota kutaa amanamoo waamu, namni kamiyyuu haala isaanii irraa fayyadamuu akka hin dandeenye godhu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Namni alkooliin, caatiin, qorsaan ykn hirribaan dadhabe seeraan heyyama kennuu hin danda'u.",
    actionSteps: [
      "Dhugaatii osoo hin eegin hin dhiisin; dhugaatii banaa namoota hin beekne irraa hin fudhatin.",
      "Hiriyoota dhukkubsatan bira turi, geejjiba nageenya qabu gara manaatti qopheessi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Namni machoo'e, qorsaan qabame ykn rafe heyyama sirrii kennuu ni danda'aa?",
    options: [
      "Lakki—namni dadhabe heyyama kennuu hin danda'u",
      "Eeyyee, yoo duraan seeqe",
      "Eeyyee, yoo wal-gaggaffii irratti argame",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Namoonni dadhaban heyyama kennuu hin danda'an; hiriyoota eeguun miidhaa ittisa.",
  }),

  "adult-unmarried-3": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Jireenya kaampaasii fi walitti dhufeenya",
    moduleTag: "Moojuulii 1",
    title: "Jaalala fi mallattoo akeekkachiisaa",
    shortDescription:
      "Bilbila hordofuu, addaan baasuu fi aarii. To'achuun miidhaa dha.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Hiriyaan tokko jecha iccitii (password) bilbilaa gaafata, sochii kaampaasii hordofa, hiriyoota qo'annoo irraas addaan baasa. Amalli to'annoo, hinaaffaan fi doorsisni mallattoowwan akeekkachiisaa jalqabaa miidhaa ti malee kunuunsa miti.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Qajeelfama Ijoo: To'annoon dirqamaa, hordofuun (stalking) fi doorsisni bilisummaa fi nageenya dhuunfaa ni cabsa.",
    actionSteps: [
      "Bilbila hordofuu, addaan baasuu fi aarii dhoowaa akka mallattoo akeekkachiisaatti hubadhu.",
      "Dafii hiriyoota amanamoo ykn gorsitoota kaampaasiitti iccitii kee himi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Amalli kamtu mallattoo akeekkachiisaa walitti dhufeenya jaalalaa fayyaa hin qabnee ykn miidhaa qabuu ti?",
    options: [
      "Bilbila kee hordofuu, hiriyoota irraa si addaan baasuu fi to'achuuf aarii fayyadamuu",
      "Yeroo qo'annoo fi iddoo dhuunfaa kee kabajuu",
      "Galma hojii kee jajjabeessuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Miidhaan qaamaa osoo hin jiraatin illee to'annoon, addaan baasuun fi doorsisni miidhaa dha.",
  }),

  "adult-unmarried-4": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Jireenya kaampaasii fi walitti dhufeenya",
    moduleTag: "Moojuulii 1",
    title: "Dhiibbaa fi walitti dhufeenya jijjiirraa",
    shortDescription:
      "Kennaa, maallaqa ykn mana jireenyaa saalaaf jijjiiruu, fi akkamitti nageenyaan ba'uu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barattuun kiraa manaatiin rakkattu tokko ispoonsara guddaa tokkoon kennaa fi manni jireenyaa tajaajila saalaaf liqii akka uumu itti himuun dhiibamti. Deeggarsi maallaqaa gonkumaa qaama namaa hin bitu ykn mirga lakki jechuu hin balleessu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Humna maallaqaa, doorsisa mana jireenyaa ykn liqiitiin tajaajila saalaa dirqisiisuun saamicha dha.",
    actionSteps: [
      "Kennaan ykn maallaqni gonkumaa dirqama tajaajila saalaa akka hin uumne beeki.",
      "Nageenyaan bahuuf gargaarsa maallaqaa yuunivarsiitii, waldaalee dubartootaa ykn gargaarsa seeraa (7711) barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Kennaa, maallaqa ykn mana jireenyaa fudhachuun nama tokko heyyama saalaa kennuuf dirqisiisaa?",
    options: [
      "Lakki—kennaan ykn deeggarsi maallaqaa gonkumaa heyyama hin bitu",
      "Eeyyee, yoo kennaan gatii guddaa qabaate",
      "Buna dhuguuf wal-arguuf yoo walii galan qofa",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Kennaan ykn maallaqni mirga lakki jechuu fi nageenyaan bahuu kee gonkumaa hin balleessu.",
  }),

  "adult-unmarried-5": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Jireenya kaampaasii fi walitti dhufeenya",
    moduleTag: "Moojuulii 1",
    title: "Dhiirotaa fi ilmaan dhiiraa akka miidhamtootaatti",
    shortDescription:
      "Yaada dogoggoraa «dhiirri miidhamuu hin danda'u» jedhu diiguu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barataan yuunivarsiitii dhiiraa tokko dirqisiisuu saalaa fi qoosaa mudata, namnis na hin amanu jedhee sodaata. Dhiironnii fi ilmaan dhiiraas miidhamtoota MKH ta'uu danda'u—kabaja, yaalii fayyaa fi haqa wal-qixaa ni malu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Eegumsi seeraa Itoophiyaa, yaaliin fayyaa fi tajaajilli gorsaa saala osoo hin qoodin miidhamtoota hundaaf ni hojjeta.",
    actionSteps: [
      "Yaadota dogoggoraa miidhamtoota dhiiraa dubbachuu irraa qaanessan mormi.",
      "Miidhamtoota gorsaa (8335), Giddugaloota Tajaajila Tokkoo ykn gargaarsa seeraa wajjin wal-qunnamsiisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Dhiironnii fi ilmaan dhiiraa miidhaa saalaa ykn koorniyaa irratti hundaa'e mudachuu danda'uu?",
    options: [
      "Eeyyee—namni kamiyyuu miidhamuu danda'a; kunuunsa iccitii fi haqa ni mala",
      "Lakki, dubartoota qofatu miidhamuu danda'a",
      "Dhiironni gonkumaa miidhaa gabaasuu hin qaban",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Yaada dogoggoraa diiguun miidhamtoonni dhiiraa yeroon kunuunsaa fi deeggarsa akka argatan mirkaneessa.",
  }),

  "adult-unmarried-6": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Humna fi ukkaamsuu yuunivarsiitii keessatti",
    moduleTag: "Moojuulii 2",
    title: "Ukkaamsuu saalaa barsiisaan raawwatu",
    shortDescription:
      "Qabxii kennuuf faayidaa gaafachuun humna ofii balleessuu dha.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barsiisaan tokko koorsii darbuuf barattuun hoteelatti kophaa wal-arguu akka qabdu akeeka. Qabxii ykn sadarkaa barnootaa tajaajila saalaatiin jijjiiruun ukkaamsuu saalaa (quid-pro-quo) fi humna ofii seeraan ala fayyadamuu cimaa dha.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Imaammanni farra ukkaamsuu yuunivarsiitii fi seerri yakkaa/bulchiinsaa Itoophiyaa qabxii tajaajila saalaatiin jijjiiruu ni dhorku.",
    actionSteps: [
      "Ergaawwan, iimeelotaa fi galmee qormaataa nageenyaan kuusi.",
      "Waajjira Dhimma Koorniyaa / Kutaa Dubartootaa yuunivarsiitii ykn Waajjira Naamusaatti gabaasi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Barsiisaan tokko tajaajila saalaatiif qabxii yoo dhiyeesse maal jedhama?",
    options: [
      "Ukkaamsuu saalaa fi humna ofii balleessuu gabaafamuu danda'u",
      "Gorsa barnootaa idilee",
      "Waan barattoonni eebbifamuuf fudhachuu qaban",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Qabxiif tajaajila saalaa dirqisiisuun ukkaamsuu seeraan alaa fi humna ofii balleessuu dha.",
  }),

  "adult-unmarried-7": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Humna fi ukkaamsuu yuunivarsiitii keessatti",
    moduleTag: "Moojuulii 2",
    title: "Ukkaamsuu hiriyootaa fi garee",
    shortDescription:
      "Dubartoota waamuu, heyyama malee tuquu, hordofuu (stalking) fi marii garee namaa qaanessu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barattoonni naannoo balbala kaampaasiitti waamicha fokkisaa, koridarii dhiphaa keessatti tuqaa hin barbaadamne, fi garee Telegram daree keessatti miimii nama qaanessu mudatu. Kanneen hunduu naannoo diinaa uumu, fudhatamas hin qaban.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Ukkaamsuun jechaa, hordofuun (stalking), tuqaan hin barbaadamnee fi garee haasaa keessatti qaanessuun seera kaampaasii fi seera yakkaa ni cabsa.",
    actionSteps: [
      "Miidhaa garee haasaa iskirinshootii godhi, iddoo fi sa'aatii taateewwanii galmeessi.",
      "Nageenya kaampaasii, dhimma barattootaa ykn waajjira dhimma koorniyaatti gabaasi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Gareen haasaa daree nama qaanessuu fi waamichi fokkisaan akka ukkaamsuutti ilaalamuu?",
    options: [
      "Eeyyee—ukkaamsuun hiriyootaa jechaa, qaamaa fi toora interneetii seera nageenyaa kaampaasii ni cabsa",
      "Lakki, qoosaan garee haasaa miidhaa hin qabu",
      "Miidhaa qaamaa qofatu lakkaa'ama",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Ukkaamsuun hiriyootaa fi garee naannoo diinaa uuma; gabaafamuus qaba.",
  }),

  "adult-unmarried-8": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Humna fi ukkaamsuu yuunivarsiitii keessatti",
    moduleTag: "Moojuulii 2",
    title: "Kaampaasii keessatti gabaasuu",
    shortDescription:
      "Waajjira Dhimma Koorniyaa ykn Kutaa Dubartootaa, adeemsa adabbii fi galmee qabachuu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barattuun tokko hiriyaa amanamtuu fi tartiiba yeroo barreeffame gara Waajjira Dhimma Koorniyaa yuunivarsiitiitti fiddii dhufti. Hojjettoonni adeemsa adabbii iccitii, eegumsa barnootaa yeroo fi akkamitti galmeen nageenyaan akka eegamu ibsu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Waajjirri Dhimma Koorniyaa kaampaasii fi Kutaan Dubartootaa himannaa iccitii fi ergaa adabbii ni keessummeessu.",
    actionSteps: [
      "Galmee guyyaa qabu kan taateewwanii, ergaawwanii fi ragaawwanii qabadhu.",
      "Waajjira Dhimma Koorniyaa yuunivarsiitii, Koree Naamusaa ykn gargaarsa seeraa alaa (7711) fayyadami.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Waajjirri kaampaasii gabaasa ukkaamsuu fudhachuuf addatti aangoo qabu isa kami?",
    options: [
      "Waajjira Dhimma Koorniyaa ykn Kutaa Dhimma Dubartootaa yuunivarsiitii",
      "Kaafiteeriyaa qofa",
      "Kaampaasii keessatti ukkaamsuu namni ilaalu hin jiru",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Waajjirri Dhimma Koorniyaa kaampaasii fi Kutaan Dubartootaa gabaasa iccitii ni deeggaru.",
  }),

  "adult-unmarried-9": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Humna fi ukkaamsuu yuunivarsiitii keessatti",
    moduleTag: "Moojuulii 2",
    title: "Mana jireenyaa fi nageenya",
    shortDescription:
      "Dormii, kutaa kiraa, abbaa mana, halkan imaluu fi karoora nageenyaa.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Barattoonni kutaa kaampaasii ala kiraan jiraatan qulfii balbalaa sakatta'uu, abbaa manaa wajjin daangaa ifaa kaa'uu, sa'aatii mana kitaabaa galgalaa booda hiriyoota wajjin deemuu, fi lakkoofsa hatattamaa qopheessuu baratu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Nageenyaa: Abbaan manaa fi ollaan heyyama malee kutaa kiraa seenuuf ykn kireeffataa ukkaamsuuf mirga hin qaban.",
    actionSteps: [
      "Qulfii mirkaneeffadhu, daandii galgalaa kee hiriyaa amanamaaf qoodi, lama ta'aatii imalaa.",
      "Ukkaamsuu ykn doorsisa abbaa manaa poolisii naannoo (911) ykn mana jireenyaa barattootaatti gabaasi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Barattoota dormii ykn kutaa kiraa keessa jiraataniif amalli nageenyaa hojiirra oolu maali?",
    options: [
      "Qulfii mirkaneeffachuu, halkan hiriyoota amanamoo wajjin deemuu fi lakkoofsa hatattamaa qopheessuu",
      "Furtuu dabalataa namoota hin beekneef kennuu",
      "Halkan dhihoo daandii qofaa irra kophaa deemuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Daandii nageenyaa karoorfachuu, qulfii cimaa fi sirni hiriyaa balaa hir'isa.",
  }),

  "adult-unmarried-10": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Humna fi ukkaamsuu yuunivarsiitii keessatti",
    moduleTag: "Moojuulii 2",
    title: "Siikoolarshiippii, leenjii hojii fi hordoffii thesis",
    shortDescription:
      "Yeroo hordofaan egeree kee harka qabu, ragaa qabadhu, deeggarsa barbaadi.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Gorsaan thesis barattuu digirii lammaffaa tokko duub-deebii tursee beellama dhuunfaaf ishee dhiiba. Isheen wixinee iimeelii hunda kuusti, karaa itti gaafatamaa muummeetii gorsaa waliinii (co-advisor) gaafatti, Waajjira Dhimma Koorniyaas mari'achiisti.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Haaloo ba'uun barnootaa ykn dirqisiisuun hordoftootaan raawwatamu badii dha; barattoonni gorsaa waliinii fi gamaaggama seeraa gaafachuu danda'u.",
    actionSteps: [
      "Wal-quunnamtii thesis/leenjii hojii hunda barreeffamaan (iimeelii/karaa seeraa) qabadhu.",
      "Yoo dirqisiifamte itti gaafatamaa muummee, Waajjira Dhimma Koorniyaa ykn gargaarsa seeraatti ol-iyyadhu.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Hordofaan thesis ykn leenjii hojii humna isaa yoo balleesse maaltu si eeguuf gargaara?",
    options: [
      "Wal-quunnamtii barreeffamaan galmeessuu fi Waajjira Dhimma Koorniyaa ykn muummee irraa deeggarsa barbaaduu",
      "Iimeelota hunda haquu",
      "Cal'istee iskoolaarshiippii kee dhiisuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Galmeen barreeffamaa fi deeggarsi dhaabbataa haaloo ba'uu ittisuuf gargaaru.",
  }),

  "adult-unmarried-11": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mirga hojii fi nageenya",
    moduleTag: "Moojuulii 3",
    title: "Mirga kee hojii irratti",
    shortDescription:
      "Seera hojii Itoophiyaa fi walqixa ilaaluu. Abukaatoon labsii fi keewwata sirrii mirkaneessuu qaba.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Finfinnee keessatti hojii ishee jalqabaa jalqabaa osoo jirtuu, Raahel seerri hojii Itoophiyaa walqixa ilaalamuu, haala hojii nageenya qabu, waliigaltee barreeffamaa fi eegumsa loogii fi ukkaamsuu bakka hojii irraa akka mirkaneessu baratti.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Labsiin Hojii Itoophiyaa kabaja hojjettootaa, mindaa haqa qabeessaa fi bakka hojii nageenya qabu ni eega (keewwattoota addaa gargaarsa seeraatiin mirkaneeffadhu).",
    actionSteps: [
      "Waliigaltee hojii barreeffamaa gaafadhu, galmee mindaa eegi.",
      "Mirga bakka hojii mirkaneeffachuuf waajjiraalee hojii ykn EWLA (7711) mari'achiisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Seerri hojii Itoophiyaa hojjettootaaf maal eega?",
    options: [
      "Walqixa ilaalamuu, haala hojii nageenya qabuu fi ukkaamsuu irraa eegumsa",
      "Mirga hoggantootaa qofa",
      "Heyyama malee sa'aatii dabalataa kaffaltii malee hojjechuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Seerri hojii kabaja, waliigaltee haqa qabeessaa fi nageenya bakka hojii eega.",
  }),

  "adult-unmarried-12": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mirga hojii fi nageenya",
    moduleTag: "Moojuulii 3",
    title: "Hojii irratti ukkaamsuu",
    shortDescription:
      "Hoggantootaa, maamiltootaa fi hojjettoota irraa; qoosaa fi ergaa irraa hanga tuquu fi sodaachisuutti.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Ukkaamsuun bakka hojii hoggantoota, hojjettoota waliinii ykn maamiltoota irraa dhufuu danda'a—ergaa halkanii hin malle fi qoosaa saalaa irraa hanga tuqaa hin barbaadamnee ykn doorsisa wabii hojiitti.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Ukkaamsuun saalaa bakka hojii—hoggantootaan, hojjettoota waliiniin ykn maamiltootaan raawwatamus—seeraan ala dha.",
    actionSteps: [
      "Ergaawwan/iimeelota hin malle kuusi, guyyootaa fi ragaawwan barreessi.",
      "Doorsisa hin obsin—karaa HR, tokkummaa hojjettootaa ykn waajjira hojii fayyadami.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Bakka hojiitti ukkaamsuuf eenyutu itti gaafatamuu danda'a?",
    options: [
      "Hoggantoota, hojjettoota waliinii ykn maamiltoota—ergaa fi qoosaa irraa hanga tuquu fi doorsisuutti",
      "Namoota hin beekne gamoo alaa qofa",
      "Ukkaamsuun yoo yeroo laaqanaa ta'e qofa lakkaa'ama",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Ukkaamsuun hoggantoota, hiriyoota ykn maamiltoota irraa dhufu fudhatama hin qabu; gabaafamuus qaba.",
  }),

  "adult-unmarried-13": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mirga hojii fi nageenya",
    moduleTag: "Moojuulii 3",
    title: "Af-gaaffii hojii fi dhiyeessii sobaa",
    shortDescription:
      "Gowwoomsaa maallaqa, suuraa ykn wal-arguu dhuunfaa gaafatu; akkasumas balaa daldala namootaa fi dhiyeessii alaa nageenya hin qabne.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Qacaraan toora interneetii tokko kaffaltii duraa, suuraa dhuunfaa fi «af-gaaffii» hoteela galgalaa gaafata. Qacartoonni seera qabeeyyiin gonkumaa maallaqa, suuraa dhuunfaa ykn wal-arguu hoteela kophaa hin gaafatan.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Qacarrii gowwoomsaa fi daldalli namootaa biyya alaa seera farra daldala namootaa Itoophiyaa ni cabsu.",
    actionSteps: [
      "Dhaabbilee mirkaneeffadhu, waajjiraalee seeraa keessatti af-gaaffii guyyaa qofa gaafadhu.",
      "Dhiyeessii shakkisiisaa ykn biyya alaa fudhachuun dura Bilbila Farra Daldala Namootaa 8797 bilbili.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Gaaffiin af-gaaffii hojii kamtu mallattoo akeekkachiisaa guddaa gowwoomsaa ykn daldala namootaa ti?",
    options: [
      "Kaffaltii duraa, suuraa dhuunfaa ykn wal-arguu hoteela dhuunfaa halkan dhihoo gaafachuu",
      "Waajjira dhaabbata galmaa'e keessatti af-gaaffii guyyaa",
      "CV fi ragaa barnootaa dhiyeessuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Kaffaltiin, suuraan dhuunfaa fi wal-arguun kophaa mallattoowwan akeekkachiisaa guguddoo dha.",
  }),

  "adult-unmarried-14": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mirga hojii fi nageenya",
    moduleTag: "Moojuulii 3",
    title: "Hojii mana keessaa fi idilee hin taane",
    shortDescription: "Mindaa hin kaffalamne, hidhamuu fi miidhaa.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Hojjettoonni idilee hin taanee fi mana keessaa yeroo tokko tokko mindaa dhorkamuu, balbala cufamuu, waraqaa eenyummaa fudhatamuu ykn miidhaa jechaa fi qaamaa mudatu. Hojiin idilee ta'us ta'uu baatus hojjetaan hundi mirga namoomaa qaba.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Hidhuun, hojiin dirqamaa, waraqaa eenyummaa dhorkachuun fi miidhaan qaamaa/saalaa yakka dha.",
    actionSteps: [
      "Kooppii waraqaa eenyummaa kee fi lakkoofsa hatattamaa amanamoo nageenyaan kaa'adhu.",
      "Yoo hidhamte ykn miidhamte ollaa, poolisii (911), 8797 ykn EWLA (7711) irraa gargaarsa barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Hojjettoonni mana keessaa fi idilee hin taane mindaa, bilisummaa fi nageenyaaf mirga qabuu?",
    options: [
      "Eeyyee—mindaan hin kaffalamne, hidhamuun fi miidhaan hojjetaa kamiyyuu irratti seeraan ala dha",
      "Lakki, hojjettoota waajjiraa qofatu mirga qaba",
      "Qacartoonni hojjettoota keessatti cufuu danda'u",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Hojjettoonni hundi mindaa haqa qabeessaa, bilisummaa sochii fi nageenya ni malu.",
  }),

  "adult-unmarried-15": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Mirga hojii fi nageenya",
    moduleTag: "Moojuulii 3",
    title: "Hojii irratti gabaasuu",
    shortDescription:
      "HR, tokkummaa hojjettootaa, waajjira hojii, abukaatoo ykn poolisii; fi haaloo ba'uu irraa of eeguu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "HR keessaa himannaa tokko yeroo tuffatu, hojjettuun tokko tokkummaa hojjettootaa ishee, waajjira Hojii fi Dhimma Hawaasummaa naannoo fi gargaarsa seeraa EWLA quunnamuun dhimma sana galmeessitee ari'amuu haqa hin qabne irraa of eegdi.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Hojjettoonni ukkaamsuu hin furamne gara biiroo hojii, tokkummaa hojjettootaa, abukaatota ykn poolisiitti ol-iyyachuu danda'u; haaloo ba'uunis seeraan ala dha.",
    actionSteps: [
      "Kooppii himannaa, waliigaltee fi gamaaggama raawwii meeshaalee hojii alatti qabadhu.",
      "HR tarkaanfii yoo fudhachuu dide gara waajjira hojii, tokkummaa hojjettootaa ykn EWLA (7711) tti ol-iyyadhu.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "HR bakka hojii gabaasa ukkaamsuu yoo tuffate maal gochuu dandeessa?",
    options: [
      "Galmee ragaa qabuun gara tokkummaa hojjettootaa, waajjira hojii, gargaarsa seeraa ykn poolisiitti ol-iyyachuu",
      "Galmee kee haquu",
      "Haaloo ba'uu fudhachuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Waajjirri hojii alaa, tokkummaan hojjettootaa fi gargaarsi seeraa eegumsa walabaa kennu.",
  }),

  "adult-unmarried-16": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Nageenya dijitaalaa",
    moduleTag: "Moojuulii 4",
    title: "Miidhaa toora interneetii fi sodaachisuu",
    shortDescription:
      "Suuraa baqaqsame, ukkaamsuu fi akkaawuntii sobaa. Ragaa kuusi, ugguri, waltajjiif fi poolisiitti gabaasi.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Namni tokko suuraa barattuu tokkoo fayyadamuun akkaawuntii miidiyaa hawaasaa sobaa uumee doorsisa sodaachisuu erga. Isheen URL fi iskirinshootii qabatti, akkaawuntii uggurti, fakkeessuu (impersonation) waltajjiitti gabaasti, poolisiis quunnamti.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Toora interneetii irratti nama fakkeessuun, hordofuun (cyberstalking) fi saamuun seera yakka saayibarii fi yakkaa jalatti adabama.",
    actionSteps: [
      "Iskirinshootii, liinkii piroofaayilii fi yeroo ergaawwanii kuusi.",
      "Ugguri, waltajjiitti gabaasi, saamichas kutaa yakka saayibarii poolisiitti gabaasi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Sodaachisuu toora interneetii ykn akkaawuntii sobaa irratti tarkaanfiiwwan hatattamaa hundarra gaarii kamfa'i?",
    options: [
      "Ragaa kuusi, ugguri, waltajjiifis ta'e poolisiitti gabaasi",
      "Sodaachisaa kaffali",
      "Sirreessuuf jecha iccitii kee qoodi",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Ragaa eeguun, ugguruun fi gabaasuun sodaachistoota dhaaba.",
  }),

  "adult-unmarried-17": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Nageenya dijitaalaa",
    moduleTag: "Moojuulii 4",
    title: "Suuraa dhuunfaa ga'oomsa gidduu",
    shortDescription: "Qooduuf heyyamni kennamu darbuuf heyyama miti.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Ga'oomsi tokko fedhiidhaan hiriyaa isaa/isheef suuraa dhuunfaa yoo qoodellee, suuraa sana heyyama malee namoota biroof dabarsuun ykn maxxansuun heyyama, iccitii fi seera cabsuu dha.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Suuraan jalqabaa iccitiin yoo qoodamellee, heyyama malee suuraa dhuunfaa qooduun (miidhaa suuraa irratti hundaa'e) seeraan ala dha.",
    actionSteps: [
      "Daangaa dijitaalaa kabaji—suuraa dhuunfaa namoota biroo gonkumaa hin dabarsin ykn hin agarsiisin.",
      "Gadi buusuu fi tarkaanfii seeraaf yeruma san heyyama malee qooduu gabaasi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Namni tokko hiriyaa isaaf suuraa dhuunfaa yoo qoode, sun dabarsuuf hayyama ni kennaa?",
    options: [
      "Lakki—iccitiin qooduuf heyyamni kennamu gonkumaa dabarsuuf ykn maxxansuuf heyyama miti",
      "Eeyyee, erga addaan bahanii booda",
      "Eeyyee, garee haasaa dhuunfaa keessatti",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Heyyama malee suuraa dhuunfaa dabarsuun miidhaa saalaa suuraa irratti hundaa'e dha.",
  }),

  "adult-unmarried-18": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Nageenya dijitaalaa",
    moduleTag: "Moojuulii 4",
    title: "Suuraa saalaa fi abdii fayyaa",
    shortDescription:
      "Barnoota ifa hin taane waa'ee kabajaa, heyyamaa fi gargaarsa argachuu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Miidiyaan ga'oomsaa yeroo baay'ee qaama dhugaa hin taane, humnaa fi wal-quunnamtii dhabuu agarsiisa. Walitti dhiyeenyi ga'oomsaa fayyaa qabu kabaja waliinii, heyyama ifaa itti fufaa fi wal-quunnamtii banaa irratti ijaarama—amalli miidiyaa yoo miidhaa geessises deeggarsi ni jira.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Fayyaa: Walitti dhiyeenyi dhugaa heyyamaa fi kabaja barbaada; gorsitoonni (8335) deeggarsa iccitii ni kennu.",
    actionSteps: [
      "Abjuu miidiyaa daldalaa walitti dhiyeenya jireenya dhugaa kabaja qabu irraa adda baasi.",
      "Itti fayyadama miidiyaa walitti dhufeenya ykn fayyaa yoo tuqe gorsa iccitii barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Walitti dhiyeenya ga'oomsaa fayyaa qabu suuraa saalaa daldalaa irraa maaltu adda baasa?",
    options: [
      "Kabaja waliinii, heyyama itti fufaa fi wal-quunnamtii dhugaa",
      "Wal-quunnamtii dhabuu",
      "Dirqisiisuu ykn humna",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Walitti dhufeenyi fayyaa qabu kabaja, wal-quunnamtii fi heyyama waliinii irratti hirkata.",
  }),

  "adult-unmarried-19": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Haqa, deeggarsa fi michuu ta'uu",
    moduleTag: "Moojuulii 5",
    title: "Miidhaa booda",
    shortDescription:
      "Nageenyaan of eegi; yeroo danda'ame hundaaf yaalii fayyaa argadhu (yaalii tokko tokko sa'aatii 72 keessatti gaarii hojjeta); ragaa eegi; gabaasi. Filannoon kan miidhamtichaati; kana keessaa tokkollee dogoggora isaa/ishee miti.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Miidhaa booda nageenyii fi fayyaan dursa qaba: gara iddoo nageenya qabuutti deemi, hanga danda'ametti dafii Giddugala Tajaajila Tokkoo hospitaalaa deemii (PEP/kunuunsa hatattamaatiif sa'aatii 72 keessatti), yoo gabaasuu yaadde ragaa eegi, tarkaanfii itti aanus kan filatu miidhamaa ta'uu beeki.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Miidhamtoonni kunuunsa fayyaa iccitii, galmee qorannoo fi filannoo miidhamaa giddugaleessa godhateef mirga qabu.",
    actionSteps: [
      "Nageenya argadhuutii sa'aatii 72 keessatti Giddugala Tajaajila Tokkootti yaalii fayyaa barbaadi.",
      "Yaadadhu: kana keessaa tokkollee dogoggora kee miti, akkamitti akka itti fuftus situ filata.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Miidhaa booda sa'aatii 72 keessatti yaalii fayyaa barbaaduun maaliif murteessaa dha?",
    options: [
      "Yaaliiwwan ittisa (akka PEP) sa'aatii 72 keessatti hundarra gaarii hojjetu; kunuunsii fi ragaanis ni kennama",
      "Hospitaalonni ji'a 1 booda qofa namoota yaalu",
      "Miidhamaan yeruma san mana murtii akka deemu dirqisiisa",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Yaaliin fayyaa yeroon kennamu fayyaa eega, miidhamaafis filannoowwan eega.",
  }),

  "adult-unmarried-20": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Haqa, deeggarsa fi michuu ta'uu",
    moduleTag: "Moojuulii 5",
    title: "Michuu ta'i",
    shortDescription:
      "Xiyyeeffannaa jijjiiri (Distract), nama biraatti dabarsi (Delegate), turi (Delay); hiriyaa dhiibbaa malee deeggari fi garee hiriyyootaa jalqabi.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Kaafee kaampaasii keessatti namoonni bira turan namni tokko barataa itti hin tolle tokko yeroo marsu argu. Tooftaalee 4 D (Direct, Distract, Delegate, Delay) fayyadamuun kallattii gaafachuun tasgabbiin addaan kutu, sana booda dhiibbaa malee barataa sana sakatta'u.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Hawaasaa: Gidduu galuun namoota bira jiranii nageenya qabuu fi gareen michuu hiriyootaa miidhaan osoo hin hammaatin ittisu.",
    actionSteps: [
      "Yeroo ukkaamsuu argitu nageenyaan Distract, Delegate, Delay ykn Direct fayyadami.",
      "Hiriyoota dhiibbaa malee deeggari, tarree gargaarsa naannoo mirkanaa'an qoodi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Tooftaan nama bira jiruu kamtu balaa qaamaa osoo hin dabalin ukkaamsuu addaan kuta?",
    options: [
      "Distract (fkn gaaffii gaafachuu) ykn Delegate (nageenya/hojjettoota beeksisuu) fi nageenyaan sakatta'uu",
      "Haala sana guutummaatti tuffachuu",
      "Lola qaamaa jalqabuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Xiyyeeffannaa jijjiiruun, nama biraatti dabarsuun fi nageenyaan deeggaruun namoota hirmaatan hunda eega.",
  }),

  // =========================================================================
  // Ga'oomsa waggaa 18 ol kan fuudhe/heerumte: Gaa'ela fi maatii (20)
  // =========================================================================
  "adult-married-1": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Gaa'ela fayyaa qabu fi wal-qixxummaa",
    moduleTag: "Moojuulii 1",
    title: "Gaa'elli fayyaa qabu akkamii?",
    shortDescription: "Wal-kabajuu, wal-hubannoo fi murtee waliinii.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Mana kabaja qabu keessatti abbaan warraa fi haati warraa wal-dhaggeeffatu, baajata manaa fi barnoota ijoollee waliin mari'atu, wal-dhabdees sodaa, arrabsoo ykn miidhaa malee furu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Qajeelfama Ijoo: Gaa'elli cimaan amantaa fi maatii kabaju kabaja, nageenyaa fi kunuunsa waliinii irratti ijaarama.",
    actionSteps: [
      "Murteewwan mana keessaa irratti tasgabbiin, kabajaan wal-dhaggeeffachuu shaakali.",
      "Miidhaan gonkumaa dhimma dhuunfaa ykn mallattoo jabinaa akka hin taane yaadadhu.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Bu'uurri gaa'ela fayyaa qabuu maali?",
    options: [
      "Wal-kabajuu, wal-quunnamtii dhugaa fi murtee waliinii",
      "Hiriyaan tokko sodaadhaan waan hunda to'achuu",
      "Namni yoo miidhamellee rakkoo dhoksuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Gaa'elli fayyaa qabu kabaja, wal-quunnamtii fi murtee waliinii irratti dagaaga.",
  }),

  "adult-married-2": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Gaa'ela fayyaa qabu fi wal-qixxummaa",
    moduleTag: "Moojuulii 1",
    title: "Hiriyoota wal-qixa",
    shortDescription:
      "Heerri Mootummaa fi Seerri Maatii fuudhaa fi heerumtuu wal-qixa ilaala.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Heerri Mootummaa Itoophiyaa (Keewwata 35) fi Seerri Maatii Fooyya'e abbaan warraa fi haati warraa gaa'ela keessatti mirga wal-qixaa, itti gaafatamummaa warraa waliinii fi bulchiinsa qabeenya waliinii akka qaban mirkaneessu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Heera Mootummaa RFDI Keewwata 35 fi Seerri Maatii Fooyya'e fuudhaa fi heerumtuu lamaaniifuu mirga wal-qixaa fi kabaja mirkaneessu.",
    actionSteps: [
      "Hojii manaa, galii fi guddisa ijoollee keessatti hiriyummaa wal-qixaa kabaji.",
      "Gaaffiiwwan seera maatiif EWLA (7711) ykn gargaarsa seeraa mari'achiisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Heerri Mootummaa Itoophiyaa fi Seerri Maatii fuudhaa fi heerumtuu akkamitti ilaalu?",
    options: [
      "Akka hiriyoota wal-qixaa mirgaa fi itti gaafatamummaa wal-qixaa qabaniitti",
      "Hiriyaan tokko isa biraa akka qabutti",
      "Hiriyaa tokko qofatu mirga seeraa qaba",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Heerri Mootummaas ta'e Seerri Maatii fuudhaa fi heerumtuu akka hiriyoota wal-qixaatti ilaala.",
  }),

  "adult-married-3": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Gaa'ela fayyaa qabu fi wal-qixxummaa",
    moduleTag: "Moojuulii 1",
    title: "Gaa'ela keessatti heyyama fi walitti dhiyeenya",
    shortDescription:
      "Wal-hubannoo fi fayyaa irratti kan xiyyeeffate. Abukaatoon Seerri Yakkaa kana akkamitti akka ilaalu mirkaneessuu qaba.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Gaa'ela keessatti walitti dhiyeenyi walitti dhufeenya dhihoo, kunuunsa waliinii fi fayyaa fiduu qaba—gonkumaa sodaa, dhukkubbii ykn humna miti. Hiriyoonni gaa'elaa waa'ee fayyaa, dadhabbii fi qophaa'ummaa ifaan wal-quunnamu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa fi Fayyaa: Kabajni waliinii fi fayyaan walitti dhiyeenya qajeelchu; keewwattoota addaa Seera Yakkaa irratti abukaatoo ogeessa mari'achiisi.",
    actionSteps: [
      "Dhiibbaa malee fayyaa, boqonnaa fi miira hiriyaa gaa'elaa kee kabaji.",
      "Yoo dirqisiisuun mudate gorsa gaa'elaa deeggarsa qabu ykn gorsa seeraa barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Gaa'ela fayyaa qabu keessatti walitti dhiyeenya maaltu qajeelchuu qaba?",
    options: [
      "Wal-quunnamtii banaa, kunuunsa waliinii fi fayyaa hiriyoota lamaanii",
      "Humna ykn doorsisa",
      "Dhukkubbii ykn diddaa hiriyaa tuffachuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Kabajni, wal-quunnamtiin fi fayyaan fuudhaa fi heerumtuu lamaanuu eegu.",
  }),

  "adult-married-4": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Gaa'ela fayyaa qabu fi wal-qixxummaa",
    moduleTag: "Moojuulii 1",
    title: "Gahee fi yaada dogoggoraa",
    shortDescription:
      "«Niitiin gaariin obsiti» fi «dhiirri dhugaa angaa'aa dha» jedhan yaada dogoggoraa dha.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Jechamoonni hawaasaa kan akka «niitiin gaariin waan hunda obsiti» ykn «dhiirri dhugaa sodaadhaan bulchuu qaba» jedhan maatii cal'isaa fi miidhaa keessatti hidhu. Hoggansi dhugaa maatii keessatti gaarummaa, haqummaa fi wal-eeguu dha.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Qajeelfama Ijoo: Yaadonni dogoggoraa miidhaa qaban gonkumaa miidhaa hin haqa qabeessan; miidhaan gonkumaa fudhatama hin qabu.",
    actionSteps: [
      "Jechamoota fuudhaa fi heerumtuun cal'isanii miidhaa akka obsan himan mormi.",
      "Ijoollee fi ollaaf hiriyummaa kabaja qabuu fi waliinii agarsiisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Jechamni «niitiin gaariin miidhaa cal'istee obsiti» jedhu maaliif miidhaa qaba?",
    options: [
      "Nageenyaa fi kabaja jajjabeessuu mannaa miidhamtoota cal'isiisee miidhaa dhiifama godha",
      "Fayyaa maatii cimsa",
      "Seeraan dirqama",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Namni kamiyyuu miidhaa obsuu hin qabu; nageenyii fi kabajni mana hundaa keessa jiraachuu qaba.",
  }),

  "adult-married-5": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Gaa'ela fayyaa qabu fi wal-qixxummaa",
    moduleTag: "Moojuulii 1",
    title: "Dafee gaa'eluu fi gaa'ela dirqamaa",
    shortDescription:
      "Seerri Maatii umurii gadi aanaa waggaa 18 kaa'a; gaa'elli heyyama bilisaa gaafata.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Warri hanga yoo xiqqaate waggaa 18tti eeguun fi heyyama bilisaa mirkaneessuun fayyaa, barnootaa fi tasgabbii gaa'ela egeree intala isaanii akkamitti akka eegu mari'atu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri Maatii Fooyya'e Keewwanni 7 umurii gaa'elaa gadi aanaa waggaa 18 kaa'a; heyyama bilisaa fi guutuus ni gaafata.",
    actionSteps: [
      "Durboonni fi ilmaan dhiiraa hanga ga'oomsaatti (18+) mana barumsaa keessa akka turan deeggari.",
      "Karoora gaa'ela dirqamaa ykn daa'immanii abbootii taayitaa naannoo ykn EWLA (7711) tti gabaasi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Seerri Maatii Fooyya'e Itoophiyaa gaa'elaaf maal gaafata?",
    options: [
      "Umurii gadi aanaa waggaa 18 fi heyyama bilisaa fi guutuu namoota lamaanii",
      "Warri yoo walii galan umurii kamiyyuutti gaa'ela",
      "Heyyamni hin barbaachisu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Waggaa 18 gadiitti ykn heyyama bilisaa malee gaa'elli seera Itoophiyaa ni cabsa.",
  }),

  "adult-married-6": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Miidhaa mana keessaa beekuu",
    moduleTag: "Moojuulii 2",
    title: "Gosoota miidhaa hundaa",
    shortDescription:
      "Miidhaa qaamaa, saalaa, miiraa, diinagdee fi dijitaalaa.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Miidhaan mana keessaa rukutuu qofa miti—walitti dhiyeenya dirqamaa, salphisuun itti fufaa, mindaa ykn maallaqa nyaataa hiriyaa gaa'elaa fudhachuu, fi bilbilaan hordofuu ykn doorsisuu dabalata.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri Yakkaa Keewwanni 564 miidhaa fuudhaa fi heerumtuu ykn hiriyoota gidduutti raawwatamu ni adaba; gosoonni miidhaa hedduun miidhaa cimaa geessisu.",
    actionSteps: [
      "Mana keessatti gosoota miidhaa 5n adda baasi.",
      "Yeroo miidhaan mudatu iccitiidhaan bilbiloota gargaarsaa (911, 7711, 8335) quunnami.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Kanneen keessaa gosoota miidhaa mana keessaa ta'uu kan danda'an kamfa'i?",
    options: [
      "Miidhaa qaamaa, saalaa, miiraa, diinagdee fi dijitaalaa",
      "Rukutaa qaamaa godaannisa dhiisu qofa",
      "Wal-mormii waa'ee hojii manaa qofa",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Miidhaan miidhaa qaamaa, saalaa, miiraa, diinagdee fi dijitaalaa dabalata.",
  }),

  "adult-married-7": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Miidhaa mana keessaa beekuu",
    moduleTag: "Moojuulii 2",
    title: "Miidhaa miiraa",
    shortDescription:
      "Arrabsuu, sodaachisuu, qaanessuu, addaan baasuu fi hinaaffaa akka to'annootti.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Hiriyaan gaa'elaa tokko firoottan duratti yeroo hunda itti qoosama, warra isaa/ishee gaafachuu dhoowwama, yeroo dubbatus ni doorsifama. Miidhaan miiraa ofitti amanamummaa balleessa, miidhamtootas gargaarsa irraa addaan baasa.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Fayyaa fi Nageenyaa: Salphisuun itti fufaa, doorsisnii fi addaan baasuun to'annoo miidhaa qabu dha.",
    actionSteps: [
      "Maatii amanamoo, hiriyoota ykn gargaartota hawaasaa wajjin wal-quunnamtii qabaadhu.",
      "Bilbila Fayyaa Sammuu 8335 bilbili ykn deeggarsa gorsaa amanamaa barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Miidhaan miiraa mana keessatti akkamitti hojjeta?",
    options: [
      "Arrabsoo, doorsisa, qaanessuu, addaan baasuu fi hinaaffaa to'annootiin",
      "Jajjabina gaarummaatiin",
      "Walii galuu dhabuu kabaja qabuun",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Miidhaan miiraa hiriyaa to'achuuf sodaa, qaanii fi addaan baasuu fayyadama.",
  }),

  "adult-married-8": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Miidhaa mana keessaa beekuu",
    moduleTag: "Moojuulii 2",
    title: "Miidhaa diinagdee",
    shortDescription:
      "Maallaqa to'achuu, mindaa fudhachuu, hojii dhoowwuu ykn maatii deeggarsa malee dhiisuu. Mirga qabeenyaa fi jireenyaa abukaatoon mirkaneessuu qaba.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Hiriyaan gaa'elaa tokko ji'a ji'aan mindaa hiriyaa isaa/ishee fudhata, hojjechuu ykn daldaluu dhoowwa, maallaqa nyaataa fi qoricha ijoollees ni dhorkata. Nama tokko kiyyeessuuf maallaqa to'achuun miidhaa diinagdee dha.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Fuudhaa fi heerumtuun Seera Maatii jalatti qabeenya waliinii gaa'elaa fi kunuunsa maatii irratti mirga qooddatu (bal'ina isaa gargaarsa seeraatiin mirkaneeffadhu).",
    actionSteps: [
      "Kooppii sanadoota gaa'elaa, lafaa, baankii fi galii iddoo nageenya qabutti kaa'adhu.",
      "Mirga qabeenyaa fi deeggarsaa irratti EWLA (7711) ykn mana murtii maatii naannoo mari'achiisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Fakkeenyi miidhaa diinagdee maali?",
    options: [
      "Mindaa hiriyaa gaa'elaa fudhachuu, hojjechuu dhoowwuu ykn deeggarsa dhorkachuu",
      "Baasii manaa waliin baajata qopheessuu",
      "Kaffaltii mana barumsaa ijoolleef waliin qusachuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Hiriyaa gaa'elaa kiyyeessuuf ykn dhabsiisuuf to'annoo maallaqaa ykn qabeenyaa fayyadamuun miidhaa diinagdee dha.",
  }),

  "adult-married-9": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Miidhaa mana keessaa beekuu",
    moduleTag: "Moojuulii 2",
    title: "Yeroo hiriyaan dhuguu ykn caatii or'u miidhaa",
    shortDescription:
      "Qorsaan miidhaa hammeessuu danda'a, garuu ni dhiisa hin ta'u. Karoora nageenyaa fi yaalii.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Yeroo hunda hiriyaan gaa'elaa tokko dhugaatii cimaa ykn caatii booda galgala dhihoo deebi'u, wal-dhabdeen gara miidhaatti jijjiirama. Qorsaan aarii fi balaa hammeessuu danda'a, garuu miidhaa gonkumaa hin dhiisu—karoorri nageenyaa fi yaaliin murteessaa dha.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Machiin seera Itoophiyaa jalatti miidhaa mana keessaa dhiifama hin godhu.",
    actionSteps: [
      "Karoora nageenyaa qopheessi (kutaa nageenya qabu, mallattoo ollaa, sanadoota, maallaqa hatattamaa).",
      "Dursa nageenya maatiif kennaa yaalii jajjabeessi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Alkooliin ykn caatiin fayyadamuun miidhaa mana keessaatiif sababa dhiifamaa ni ta'aa?",
    options: [
      "Lakki—qorsaan miidhaa hammeessuu danda'a, garuu gonkumaa sababa hin ta'u",
      "Eeyyee, yoo namichi ganama itti aanu irraanfate",
      "Yoo dhuma torbanii irratti ta'e qofa",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Miidhaan gonkumaa alkooliin ykn caatiin dhiifama hin argatu; nageenyatu dursa.",
  }),

  "adult-married-10": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Miidhaa mana keessaa beekuu",
    moduleTag: "Moojuulii 2",
    title: "Yeroo dhiironni miidhaman",
    shortDescription:
      "Qaanii hir'isuu fi gargaarsi eessatti akka argamu agarsiisuu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Abbaan warraa tokko mana keessatti miidhaa qaamaa irra deddeebi'aa fi salphisuun irra ga'a, garuu qaanii irraa kan ka'e cal'isa. Qaanii hir'isuun dhiironni gorsa, nageenya araaraa fi eegumsa seeraa akka barbaadan gargaara.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Deeggarsaa: Seerri miidhaa mana keessaa, gorsi (8335) fi eegumsi poolisii akkuma dubartootaaf ta'u dhiiraafis ni hojjeta.",
    actionSteps: [
      "Qaanii malee gorsaa amanamaa, jaarsa ykn bilbila gargaarsaa 8335tti dubbadhu.",
      "Madaa ykn doorsisa galmeessi, yoo barbaachises gargaarsa fayyaa/poolisii barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Dhiironni miidhaa mana keessaatiin miidhaman eessatti gargaarsa argachuu danda'u?",
    options: [
      "Gorsitoota (8335), buufataalee fayyaa, kutaalee eegumsa poolisii fi gargaarsa seeraa",
      "Eessayyuu miti, dhiironni cal'isuu qabu",
      "Deebisanii loluun qofa",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Deeggarsi, gorsii fi eegumsi seeraa miidhamtoota hundaaf ni argama.",
  }),

  "adult-married-11": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Maatii, hawaasa fi aadaa",
    moduleTag: "Moojuulii 3",
    title: "Maatii abbaa fi haadha warraa fi gosa dheeraa",
    shortDescription: "Yeroo gorsi maatii to'annoo ta'u.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Gorsi maatii bal'aa deeggarsa ta'uu danda'a, garuu yeroo firoonni gaa'elaa hiriyaa tokko miidhaa akka fudhatu dhiiban, mindaa fudhatan ykn hiriyaa addaan baasan, daangaan fayyaa qabu gaa'ela eega.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Qajeelfama Ijoo: Jaarsolii kabajuun miidhaa fudhachuu ykn mirga seeraa kee akka hiriyaa gaa'elaatti dhabuu jechuu miti.",
    actionSteps: [
      "Akka abbaa fi haadha warraatti daangaa ifaa fi kabaja qabu mari'adhaa.",
      "Dhiibbaan maatii bal'aa yoo gara miidhaatti geesse deeggarsa loogii hin qabne barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Hirmaannaan maatii bal'aa yoom miidhaa qabaata?",
    options: [
      "Yeroo gara to'annoo, addaan baasuu ykn hiriyaa gaa'elaa miidhaa akka fudhatu dhiibuutti jijjiiramu",
      "Yeroo jaarsoliin gargaarsa daa'imman eeguu gaarii dhiyeessan",
      "Yeroo maatiin ayyaana waliin kabajan",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Maatiin deeggarsa kennu daangaa kabaja, gonkumaas miidhaa hin dhiifama godhu.",
  }),

  "adult-married-12": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Maatii, hawaasa fi aadaa",
    moduleTag: "Moojuulii 3",
    title: "Gatii dubartii (Bride price), kennaa fi qabeenya",
    shortDescription:
      "Mirga qabeenyaa fi dhaalaa niitotaa fi du'aa abbaa warraa (mirkaneeffamuu qaba).",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Maatiin tokko tokko gatiin dubartii (bride price) kaffalamuuniin haati warraa mana miidhaa qabu gadi lakkisuu ykn qabeenya dhaaluuf mirga hin qabdu jedhanii sobaan dubbatu. Seerri Itoophiyaa mirga qabeenyaa fi dhaalaa wal-qixaa dubartootaa ni eega.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Heera Mootummaa Keewwanni 35 dubartoonni qabeenya horachuu, bulchuu, to'achuu fi dhaaluuf mirga wal-qixaa akka qaban mirkaneessa (bal'ina isaa gargaarsa seeraatiin mirkaneeffadhu).",
    actionSteps: [
      "Gatiin dubartii ykn kennaan gonkumaa nama irratti abbummaa akka hin kennine beeki.",
      "Qabeenya gaa'elaa fi dhaala irratti EWLA (7711) ykn mana murtii maatii mari'achiisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Gatii dubartii ykn kennaa kaffaluun mirga qabeenyaa ykn nageenyaa haadha warraa ni balleessaa?",
    options: [
      "Lakki—dubartoonni nageenya, qabeenyaa fi dhaalaaf mirga heera mootummaa wal-qixaa qabu",
      "Eeyyee, mirga seeraa hunda ni dhabdi",
      "Dubartoonni abbaan warraa irraa du'e qofatu mirga qaba",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Kennaawwan aadaa mirga heera mootummaa nageenyaa fi qabeenyaa gonkumaa hin haqan.",
  }),

  "adult-married-13": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Maatii, hawaasa fi aadaa",
    moduleTag: "Moojuulii 3",
    title: "Niitii baay'ee fuudhuu fi gaa'ela lammaffaa",
    shortDescription:
      "Seerri Maatii maal akka jedhu, fi mirga niitotaa fi ijoollee.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Maatiin Seerri Maatii Fooyya'e Itoophiyaa waa'ee niitii baay'ee fuudhuu/gaa'ela lammaffaa maal akka jedhu, fi niitonni fi ijoolleen kunuunsa, deeggarsaa fi eegumsa seeraatiif akkamitti mirga akka qaban baratu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Seerri Maatii Fooyya'e fudhatama gaa'elaa ni ilaala, mirga deeggarsa ijoollee fi fuudhaa fi heerumtuus ni eega (abukaatoo wajjin mirkaneeffadhu).",
    actionSteps: [
      "Gaa'elaa fi galmee dhaloota ijoollee seeraan galmeessisi.",
      "Mirga kunuunsa hiriyaa gaa'elaa fi daa'immanii irratti gorsa seeraa bilisaa (7711) barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Wal-dhabdeen gaa'elaa maalillee yoo ta'e, ijoolleen yeroo hunda mirga akkamii eeggatu?",
    options: [
      "Mirga kunuunsaa, deeggarsaa, barnootaa fi eegumsaa",
      "Ijoolleen wal-dhabdee keessatti mirga isaanii ni dhabu",
      "Daa'ima tokko qofatu mirga qaba",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Ijoolleen hundi kunuunsa, deeggarsaa fi eegumsaaf mirga guutuu ni qabatu.",
  }),

  "adult-married-14": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Maatii, hawaasa fi aadaa",
    moduleTag: "Moojuulii 3",
    title: "Araara aadaa fi amantaa",
    shortDescription:
      "Jaarsoliin fi hoggantoonni amantaa walitti bu'iinsa baay'ee furuu ni danda'u, garuu miidhaan nageenya fi filannoo namni miidhame osoo hin eegin hin furamu. Yeroo barbaachisu dhimmoonni poolisiitti ergamuu qabu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Jaarsoliin hawaasaa fi hoggantoonni amantaa walitti bu'iinsa guyyaa guyyaa furuu keessatti gahee kabajamaa taphatu. Haa ta'u malee, miidhaan qaamaa ykn saalaa yeroo mudatu, araarri gonkumaa miidhamaa cal'isiisuu ykn gara poolisiitti erguu dhorkuu hin qabu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Nageenyaa: Yakkoonni miidhaa gara poolisii fi tajaajila kunuunsaatti ergamuu qabu; araarri gonkumaa nageenya miidhamaa balaaf saaxiluu hin qabu.",
    actionSteps: [
      "Mariin hawaasaa kamiyyuu nageenyaa fi filannoo miidhamaaf dursa akka kennu mirkaneessi.",
      "Miidhaa itti fufaa ykn doorsisa cimaa poolisii (911) fi Giddugaloota Tajaajila Tokkootti dabarsi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Jaarsoliin fi hoggantoonni amantaa dhimmoota miidhaa qaamaa ykn saalaa of keessaa qaban akkamitti qabuu qabu?",
    options: [
      "Nageenyaa fi filannoo miidhamaaf dursa kennuu, miidhaa yakkaas gara poolisii/kunuunsaatti erguu",
      "Maqaa gaarii eeguuf jecha miidhamaan akka cal'isu dirqisiisuu",
      "Namni kamiyyuu poolisii akka hin quunnamne dhoowwuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Araarri nagaa yeroo miidhaan mudatu gonkumaa nageenya ykn haqa bakka hin bu'u.",
  }),

  "adult-married-15": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Maatii, hawaasa fi aadaa",
    moduleTag: "Moojuulii 3",
    title: "Aadaa miidhaa qabu",
    shortDescription:
      "Durboota Faana (FGM) irraa eeguu fi firoota amansiisuu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Haatii fi abbaan ogeeyyii fayyaa kabajamoo fi jaarsolii wajjin hojjechuun ijoollee durbaa isaanii Faana (FGM) irraa eegu, miidhaa fayyaa bara guutuu fi adabbii seeraas tasgabbiin firoota bal'aaf ibsu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: FGM fi aadaan miidhaa qaban Seera Yakkaa Itoophiyaa jalatti yakka ta'aniiru.",
    actionSteps: [
      "Ijoollee durbaa FGM fi gaa'ela dafaa irraa eeguuf jabaadhuu dhaabbadhu.",
      "Firoota amansiisuuf ogeeyyii fayyaa fi jaarsolii deeggarsa qaban hirmaachisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question: "Warri ijoollee durbaa isaanii FGM irraa akkamitti eeguu danda'u?",
    options: [
      "Gocha kana diduu, eegumsa fayyaa fi seeraa eeruu, akkasumas ogeeyyii fayyaa/jaarsolii deeggarsa qaban hirmaachisuu",
      "Iccitiidhaan dhiibbaa firootaa hordofuu",
      "Hanga yeroon darbutti eeguu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Warri, ogeeyyiin fayyaa fi jaarsoliin hubannoo qaban waliin FGM dhaabuu danda'u.",
  }),

  "adult-married-16": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Guddistuu fi nageenya ijoollee",
    moduleTag: "Moojuulii 4",
    title: "Miidhaan ijoollee akkamitti miidha",
    shortDescription: "Ijoolleen miidhaa arge illee ni miidhamu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Ijoolleen ofii isaanii rukutamuu baatanis, iyyaa, doorsisa ykn miidhaa warra gidduutti ta'u arguun sodaa gadi fagoo, dhiphinaa fi rakkina mana barumsaa fida. Manni nagaa qabu ijoolleen akka guddatan gargaara.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Fayyaa Ijoollee: Miidhaa mana keessaatiif saaxilamuun guddina miiraa, qaamaa fi barnootaa ijoollee ni miidha.",
    actionSteps: [
      "Ijoollee walitti bu'iinsa ykn miidhaa arguu irraa eegi.",
      "Ijoolleen yoo sodaatan ykn ofitti deebi'an gorsa (8335) ykn deeggarsa maatii barbaadi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Ijoolleen mana keessatti ga'oomsa gidduutti miidhaa yoo argan ni miidhamuu?",
    options: [
      "Eeyyee—miidhaa arguun fayyaa fi barnoota ijoollee ni miidha",
      "Lakki, hanga daa'imni hin tuqamnetti",
      "Ijoolleen dafanii waan hunda irraanfatu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Ijoolleen miidhaa argan miidhaa miiraa fi guddinaa dhugaa mudatu.",
  }),

  "adult-married-17": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Guddistuu fi nageenya ijoollee",
    moduleTag: "Moojuulii 4",
    title: "Ijoollee nageenya qabu guddisuu",
    shortDescription:
      "Nageenya qaamaa barsiisuu fi yeroo ijoolleen himtu obsaan deebii kennuu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Warri dafanii ijoolleef seera nageenya qaamaa barsiisu, yoo daa'imni miidhaa himtes tasgabbiidhaan deebii kennuu shaakalu: «Waan natti himteef galatoomi. Sin amana. Dogoggora kee miti.»",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Guddistuu: Amanuu tasgabbaa'aa fi tarkaanfiin eegumsaa hatattamaa ijoolleen akka fayyan fi nageenyaan akka turan gargaaru.",
    actionSteps: [
      "Ijoolleef seera wayyaa keessaa fi Marsaa Amantaa nama 5 isaanii barsiisi.",
      "Daa'imni wanta nageenya hin qabne yoo sitti hime aarii ykn komii malee tasgabbiin deebisi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Daa'imni tuqaa nageenya hin qabne ykn miidhaa yoo ibse warri akkamitti deebisuu qabu?",
    options: [
      "Tasgabbiidhaan dhaggeeffachuu, amanuu, dogoggora isaanii akka hin taane mirkaneessuu fi isaan eeguu",
      "Daa'ima dubbachuu isaaf dheekkamuu",
      "Akka cal'isan itti himuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Deebiin tasgabbaa'aa fi amanu ijoolleen nageenyaan akka turanii fi akka fayyan gargaara.",
  }),

  "adult-married-18": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Guddistuu fi nageenya ijoollee",
    moduleTag: "Moojuulii 4",
    title: "Rukutaa malee guddisuu",
    shortDescription: "Adaba rukutaa malee barsiisu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Naamusni gaariin seera ifaa fi wal-fakkaataa kaa'a, ibsa tasgabbaa'aa fayyadama, kabajas agarsiisa—sodaa, arrabsoo ykn adabbii qaamaa malee ijoolleef itti gaafatamummaa barsiisa.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Mirga Daa'immanii: Heera Mootummaa Keewwanni 36 daa'imman miidhaa qaamaa fi salphisuu irraa eega.",
    actionSteps: [
      "Filannoo gaariif daangaa tasgabbaa'aa, hojmaata ifaa fi galata fayyadami.",
      "Yeroo aarte deebii kennuun dura dhaabbadhuutii qabbanaa'i.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Guddisni bu'a qabeessaa fi miidhaa hin qabne maal irratti xiyyeeffata?",
    options: [
      "Seera ifaa, qajeelfama tasgabbaa'aa fi rukutuu ykn qaanessuu malee barsiisuu",
      "Yeroo aaran ijoollee reebuu",
      "Seera tokkollee dhabuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Naamusni gaariin ijoollee nageenyaan barsiisa, amantaa bara guutuus ijaara.",
  }),

  "adult-married-19": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Gargaarsa fi nageenya argachuu",
    moduleTag: "Moojuulii 5",
    title: "Karoora nageenyaa fi eessa deemuu",
    shortDescription:
      "Iddoo nageenya qabu, nama amanamaa, sanada, maallaqa, ijoollee fi lakkoofsa bilbilaa yeroo ariifachiisaa. Hawaasa dubartootaa, kutaa poolisii dubartootaa fi daa'immanii, buufata fayyaa, gargaarsa seeraa, mana murtii fi iddoo fagoo (lakkoofsi naannoo mirkanaa'e ni dabalama).",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Karoorri nageenyaa hojiirra oolu miidhaa raawwataa osoo hin beeksisin wantoota barbaachisoo qopheessa: iddoo nageenya qabu itti deeman, ollaa ykn fira amanamaa beekuu, kooppii waraqaa eenyummaa/ragaa dhalootaa fi maallaqa hatattamaa kaa'achuu, fi lakkoofsota mirkanaa'an (911, 7711, 8335) kuusuu.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Nageenyaa: Appii kana irratti Bahiinsa Ariifachiisaa (X / Esc×2) fayyadami; lakkoofsota poolisii, iddoo fagoo, fayyaa fi gargaarsa seeraa naannoo mirkanaa'an qabadhu.",
    actionSteps: [
      "Iddoo nageenya qabu, nama amanamaa adda baasi; sanadoota ijoo/maallaqa hatattamaa qopheessi.",
      "Yoo barbaachise maqaa nageenya qabu jalatti 911 (Poolisii), 7711 (EWLA) fi 8335 (Fayyaa Sammuu) kuusi.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Karoorri nageenyaa maatii hojiirra oolu maal of keessaa qabaachuu qaba?",
    options: [
      "Iddoo nageenya qabu, nama amanamaa, sanadoota/maallaqa ijoo, nageenya ijoollee fi lakkoofsota hatattamaa mirkanaa'an",
      "Karoora malee hanga balaa cimaatti eeguu",
      "Lakkoofsota barbaachisoo osoo hin mirkaneessin dhiisuu",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Dursanii karoorfachuun yeroo hatattamaa keessatti sii fi ijoollee kee dafanii eeguuf gargaara.",
  }),

  "adult-married-20": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Gargaarsa fi nageenya argachuu",
    moduleTag: "Moojuulii 5",
    title: "Hiikkaa, eegumsa ijoollee fi mirga kee",
    shortDescription:
      "Addaan ba'uu, eegumsa ijoollee, jireenya fi qabeenya. Namoota gaa'ela keessa turan fi miidhaan akka dhaabbatu barbaadanis deeggarsi ni kennama. Murteen kan miidhamtichaati; nama tokkollee dhiibuu hin qabu.",
    storyTitle: ADULT_STORY_TITLE,
    storyBody:
      "Miidhamaan tokko addaan ba'uu/hiikkaa yoo filates ta'e miidhaan akka dhaabbatu gaafachaa gaa'ela keessa turuu yoo filate, gargaarsi seeraa bilisaa fi gorsi mirga isaanii—eegumsa ijoollee, kunuunsaa fi qoodinsa qabeenyaa haqa qabeessa—ni deeggaru. Miidhamaan murteessa.",
    learnTitle: ADULT_LEARN_TITLE,
    actionLabel: ADULT_ACTION_LABEL,
    keyTakeaway:
      "Furtuu Seeraa: Manni murtii maatii fi EWLA (7711) mirga eegumsa ijoollee, deeggarsa daa'imaa/hiriyaa gaa'elaa fi qabeenya gaa'elaa ni eegu—yeroo hunda miidhamaa giddugaleessa godhate.",
    actionSteps: [
      "Waraqaa qabeenyaa ykn eegumsa ijoollee kamiyyuu mallatteessuun dura EWLA (7711) ykn gargaarsa seeraa naannoo mari'achiisi.",
      "Saffisaa fi murtee miidhamaa dhiibbaa malee kabaji.",
    ],
    activityTitle: ADULT_ACTIVITY_TITLE,
    question:
      "Haala miidhaa mana keessaa keessatti tarkaanfii itti aanu—deeggarsaan nageenyaan turuu ykn addaan ba'uu—eenyutu murteessuu qaba?",
    options: [
      "Miidhamaan murteessa; odeeffannoo guutuu nageenya, eegumsa ijoollee fi mirga irratti deeggaramuun",
      "Ollaan murtee sana dirqisiisuu qaba",
      "Eegumsa ijoollee ykn qabeenyaaf gargaarsi seeraa hin jiru",
    ],
    correctIndex: 0,
    correctPrefix: ADULT_CORRECT_PREFIX,
    incorrectPrefix: ADULT_INCORRECT_PREFIX,
    explanation:
      "Deeggarsi miidhamaa giddugaleessa godhate filannoo miidhamaa kabaja, mirga seeraa isaaniis eega.",
  }),
};
