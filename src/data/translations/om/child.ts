import { buildTranslatedOverlay, LocaleLessonDictionary } from "../types";

const CHILD_LEARN_TITLE = "Seericha Selam wajjin yaadadhu";
const CHILD_ACTIVITY_TITLE = "Selam wajjin shaakali";
const CHILD_CORRECT_PREFIX = "Filannoo gaarii!";
const CHILD_INCORRECT_PREFIX = "Sirrii miti.";

export const OROMO_CHILD_LESSONS: LocaleLessonDictionary = {
  "child-1": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Ani fi qaamni koo",
    moduleTag: "Moojuulii 1",
    title: "Qaamni koo kan kooti",
    shortDescription:
      "Almaaz sirna buna irratti keessummaa dhungachuu hin barbaaddu; kabajaan «lakki» jechuu akka dandeessu ni baratti.",
    storyTitle: "Almaaz Sirna Buna Irratti",
    storyBody:
      "Sirna buna maatii irratti keessummaan tokko Almaaz dhungachuu gaafata. Almaaz ni saalfatti, itti hin tolus. Selam harka raasuudhaan, seequudhaan fi kabajaan «Lakki galatoomaa» jechuu akka dandeessu ishee yaadachiisti.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Qaamni kee kan keeti; nagaa gaafachuu sitti tolu filachuu ni dandeessa.",
    actionSteps: [
      "Hammaduu ykn dhungachuu bakka harka raasuu, harka walitti buusuu ykn kabajaan nagaa gaafachuu kenni.",
      "Namni kamiyyuu «Lakki» kee yoo hin kabajne ga'oomsa amanamaa tokkotti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Almaaz keessummaa dhungachuu yoo hin barbaanne, maal gochuu dandeessi?",
    options: [
      "Kabajaan «Lakki galatoomaa» jettee harka raasuu",
      "Yoo itti hin tolle illee cal'istee turuu",
      "Namattis osoo hin himin fiigdee baduu",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Qaamni kee kan keeti. Yeroo hundaa nagaa gaafachuu sitti tolu filachuu ni dandeessa.",
  }),

  "child-2": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Ani fi qaamni koo",
    moduleTag: "Moojuulii 1",
    title: "Miirri koo",
    shortDescription:
      "Chaalaa gabaa irratti gammachuu, sodaa ykn burjaajeessuu ni dhaga'ama. Halluuwwan miira isaa maqaa itti kennuuf isa gargaaru.",
    storyTitle: "Miira Halluu Chaalaa",
    storyBody:
      "Gabaa ho'aa keessatti Chaalaa bira muduraa gammachuu keelloo itti dhaga'ama, yeroo adaadaa isaa arguu dhabu immoo sodaa diimaa itti dhaga'ama. Miira isaa halluuwwaniin moggaasuun tasgabbiidhaan gargaarsa gaafachuuf isa gargaara.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Miirri hundi mallattoo dha—maqaa itti kenniitii ga'oomsa amanamaatti himi.",
    actionSteps: [
      "Garaan kee yoo dhiphate ykn yoo sodaatte hubadhu.",
      "Akkam akka sitti dhaga'amu yeruma san ga'oomsa amanamaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Miira keenya moggaasuun maaliif nageenya keenyaaf nu gargaara?",
    options: [
      "Mallattoowwan akeekkachiisaa hubannee gargaarsa gaafachuuf nu gargaara",
      "Miira keenya dhoksuu qabna jechuu dha",
      "Ga'oomsaa qofatu miira qabaachuu danda'a",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Miira moggaasuun ijoolleen mallattoowwan akeekkachiisaa hubatanii ga'oomsaa nageenya qabu wajjin haasa'uuf gargaara.",
  }),

  "child-3": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Ani fi qaamni koo",
    moduleTag: "Moojuulii 1",
    title: "Tuqaa nageenyaa fi nageenya hin qabne",
    shortDescription:
      "Qaama wayyaan keessaa haguugu kan dhuunfaati. Doktarri maatii dhiyaatee jiruun qaama ilaaluu danda'a.",
    storyTitle: "Seera Wayyaa Keessaa",
    storyBody:
      "Selam kutaan qaamaa wayyaa keessaa (underwear) haguugamu kan dhuunfaa ta'uu isaa barsiisti. Namni kamiyyuu tuquu ykn arguuf gaafachuu hin qabu, doktara ykn narsii yeroo warri ykn guddistoonni kee bira jiran qofa malee.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Kutaan qaamaa dhuunfaa wayyaa keessaatiin haguugama—namni seera kana cabse LAKKI jedhiitii himi.",
    actionSteps: [
      "Seera wayyaa keessaa kutaalee qaamaa dhuunfaatiif yaadadhu.",
      "Doktarri akka si ilaalu kan hayyamamu yeroo warri kee ykn guddistuun kee si bira jiran qofa.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Yoo dhukkubsatte kutaalee qaamaa dhuunfaa kee ilaaluuf eenyutu hayyama qaba?",
    options: [
      "Doktara ykn narsii yeroo warri ykn guddistuun kee bira jiran",
      "Ollaa guddaa gaafate kamiyyuu",
      "Nama iccitii eegi siin jedhe",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Fayyaaf kan ilaalu doktara ykn narsii yeroo warri/guddistuun bira jiran qofa.",
  }),

  "child-4": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Ani fi qaamni koo",
    moduleTag: "Moojuulii 1",
    title: "Iccitii gaarii fi iccitii hamaa",
    shortDescription:
      "Kennaa dinqisiisaa guyyaa dhaloota Haadhaaf qophaa'u rakkoo hin qabu. Iccitii si miidhu ykn sodaachisu garuu himuu qabda.",
    storyTitle: "Dinqisiisaa Guyyaa Dhalootaa Haadhaa",
    storyBody:
      "Haanaan kennaa guyyaa dhalootaa xiqqoo Haadhaaf dhoksuuf gargaarti—kun dinqisiisaa gammachuu dhiyootti qoodamu dha. Booda namni tokko iccitii sodaachisaa akka dhoksitu itti hima. Selam iccitiin hamaan gonkumaa dhokfamuu akka hin qabne ibsiti.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Dinqisiisaan gammachuu rakkoo hin qabu; iccitiin si miidhu ykn si sodaachisu garuu yeroo hunda himamuu qaba.",
    actionSteps: [
      "Iccitii si sodaachisu, si gaddisiisu ykn si burjaajessu gonkumaa hin dhoksin.",
      "Namni hin himin siin jedhullee ga'oomsa amanamaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Iccitii kamtu yeruma san ga'oomsa amanamaatti himuu qabda?",
    options: [
      "Iccitii si miidhu, si sodaachisu ykn nageenya akka hin qabne sitti dhaga'amu",
      "Kaardii dinqisiisaa guyyaa dhalootaa Haadhaa",
      "Tapha gammachuu boqonnaa irratti qophaa'u",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Iccitiin hamaan si miidhu ykn si sodaachisu yeroo hunda ga'oomsa nageenya qabutti himamuu qaba.",
  }),

  "child-5": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 1: Ani fi qaamni koo",
    moduleTag: "Moojuulii 1",
    title: "«Lakki» jedhi, deemi, himi",
    shortDescription: "Ijoolleen tarkaanfii sadan kana Selam wajjin shaakalu.",
    storyTitle: "Tarkaanfii Nageenyaa Sadan",
    storyBody:
      "Selam tarkaanfii ifaa sadan shaakalsiisti: 1) Sagalee jabaa dhaan LAKKI jedhi, 2) Iddoo nageenya qabutti deemi, 3) Waan ta'e ga'oomsa amanamaatti himi.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "LAKKI jedhi, iddoo nageenya qabutti deemi, ga'oomsa amanamaatti himi.",
    actionSteps: [
      "Ifaa fi jabeenyaan «LAKKI!» jedhi.",
      "Dafii fagaadhuutii ga'oomsa amanamaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Namni tokko nageenya kee yoo balleesse tarkaanfiin sadan Selam barsiistu maali?",
    options: [
      "LAKKI jedhi, deemi, ga'oomsa amanamaatti himi",
      "Cal'istee eegi",
      "Iccitii eeguuf waadaa gali",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "LAKKI jechuun, deemuun fi ga'oomsa amanamaatti himuun nageenya kee eega.",
  }),

  "child-6": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Gosoota miidhaa",
    moduleTag: "Moojuulii 2",
    title: "Jechoota miidhan",
    shortDescription:
      "Mana barumsaa keessatti qoosuu fi arrabsuun illee ni dhukkuba.",
    storyTitle: "Jechoonni Keessa Dhukkubsuu Danda'u",
    storyBody:
      "Yeroo boqonnaa ijoolleen gurguddoon tokko tokko Baqqalaa irratti qoosuu fi maqaa hamaa waamuu jalqabu. Selam jechoonni miidhan qoosaa akka hin taane—miira akka dhukkubsan fi barsiisaatti himuu akka danda'u isa yaadachiisti.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Qoosuun gara-jabeessaa fi arrabsoon sirrii miti—gaarummaan dubbadhu, yoo mudates ga'oomsaatti himi.",
    actionSteps: [
      "Hiriyoota daree wajjin jechoota gaarii fayyadami.",
      "Namni tokko itti fufee yoo si arrabse ykn sirratti qoose barsiisaa ykn warra keetti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Mana barumsaatti namni tokko jechoota miidhan fayyadamuu yoo itti fufe maal gochuu qabda?",
    options: [
      "Irraa fagaadhuutii barsiisaa ykn ga'oomsa amanamaatti himi",
      "Deebistee rukuti",
      "Jechoonni hamaan sun dhugaa dha jedhii amani",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Jechoonni miidhan gosa miidhaa ti; barsiisaa ykn warraatti himuun dhaabuuf gargaara.",
  }),

  "child-7": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Gosoota miidhaa",
    moduleTag: "Moojuulii 2",
    title: "Rukutaa dhukkubsu",
    shortDescription:
      "Seerri rakkoo hin qabu. Rukutaan dhukkubsu ykn sodaachisu garuu sirrii miti; nama tokkotti himuu dandeessa.",
    storyTitle: "Seera Nageenyaa fi Miidhaa",
    storyBody:
      "Seerri maatii fi mana barumsaa hundumtuu nageenyaan akka turru gargaara. Garuu rukutaan, dhiituun ykn reebichi qaama kee dhukkubsu ykn si sodaachisu gonkumaa sirrii miti. Ga'oomsa nageenya qabutti himuu dandeessa.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Seerri nageenya keenya eega, garuu rukutaan dhukkubsu ykn sodaachisu gonkumaa sirrii miti.",
    actionSteps: [
      "Namni kamiyyuu qaama kee miidhuu akka hin qabne beeki.",
      "Yoo miidhaan sirra ga'e barsiisaa, jaarsa ykn miseensa maatii amanamaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Rukutaan daa'ima dhukkubsu ykn sodaachisu sirrii dhaa?",
    options: [
      "Lakki, rukutaan dhukkubsu ykn sodaachisu gonkumaa sirrii miti",
      "Eeyyee, yoo namni aare",
      "Eeyyee, namattis himuu hin qabdu",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Daa'imman rukutaa fi miidhaa irraa bilisa ta'anii nageenyaan jiraachuuf mirga qabu.",
  }),

  "child-8": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Gosoota miidhaa",
    moduleTag: "Moojuulii 2",
    title: "Of-eeggannoo dhabuu",
    shortDescription:
      "Hiruut beela'aa, dhukkubsattee ykn mana barumsaa irraa hafteetti, namni gargaarus hin jiru. Ga'oomsi ijoollee kunuunsuu qaba.",
    storyTitle: "Hiruut Kunuunsa Barbaaddi",
    storyBody:
      "Hiruut ho'a qaamaa qabdi, nyaataa fi qoricha malee guyyootaaf mana barumsaa irraa hafteetti. Barsiistuun ishee kana hubattee maatii ishee deeggarsa hawaasaa wajjin wal-qunnamsiisti. Ijoolleen kunuunsa, nyaataa fi barnoota ni malu.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Ga'oomsi ijoollee kunuunsuu qaba—nyaanni, yaalli fayyaa fi manni barumsaa mirga keeti.",
    actionSteps: [
      "Yoo beela'e, dhukkubsatte ykn mana barumsaa irraa dhoowwamte barsiisaa, ogeessa fayyaa ykn jaarsaatti himi.",
      "Kunuunsa gaafachuun yeroo hunda sirrii ta'uu isaa yaadadhu.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Daa'imni tokko yoo dhukkubsate, beela'e ykn mana barumsaa irraa hafe maal ta'uu qaba?",
    options: [
      "Ga'oomsi amanamoonii fi gargaartonni daa'imicha kunuunsuuf gidduu seenuu qabu",
      "Daa'imni cal'isee barnoota irraa hafuu qaba",
      "Daa'imman gargaaruuf namni itti gaafatamu hin jiru",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Ga'oomsi nyaata, fayyaa fi barnoota daa'immanii kunuunsuu qabu.",
  }),

  "child-9": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Gosoota miidhaa",
    moduleTag: "Moojuulii 2",
    title: "Hojii ulfaataa",
    shortDescription:
      "Mana keessatti gargaaruun gaarii dha. Ba'aa ulfaataa baachuu ykn barnoota bakka hojii hojjechuun garuu sirrii miti.",
    storyTitle: "Gargaaruu fi Hojii Ulfaataa",
    storyBody:
      "Mana haruu ykn mi'a dhiqachuuf gargaaruun wal-gargaarsa gaarii dha. Guyyaa guutuu ba'aa ulfaataa baachuu ykn mana barumsaa deemuu dhiisanii hojjechuun garuu qaamaa fi egeree daa'imaa miidha.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Hojiin salphaan rakkoo hin qabu, garuu hojiin ulfaataan barnoota bakka bu'u sirrii miti.",
    actionSteps: [
      "Mana keessatti hojii salphaa umurii keetiin walsimu qooddadhu.",
      "Hojiin ulfaataan mana barumsaa irraa yoo si hambise barsiisaa ykn jaarsaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Hojiin akkamii ijoollee waggaa 5–10 tiif SIRRII MITI?",
    options: [
      "Ba'aa ulfaataa baachuu ykn mana barumsaa deemuu dhiisanii hojjechuu",
      "Hojii manaa booda kitaabota kee qindeessuu",
      "Mana keessatti kubbaayyaa xixiqqoo dhiqachuuf gargaaruu",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Salphaatti gargaaruun gaarii dha, garuu hojiin humnaa ol ta'ee fi barnoota irraa hafuun miidhaa qaba.",
  }),

  "child-10": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 2: Gosoota miidhaa",
    moduleTag: "Moojuulii 2",
    title: "Ilmaan dhiiraas ni miidhamu",
    shortDescription:
      "Daawit, ilma tiksaa, jabaachuun gargaarsa gaafachuu akka dabalatu ni baratti.",
    storyTitle: "Daawit Dubbate",
    storyBody:
      "Daawit mana barumsaa booda re'oota tiksa. Mucaan guddaan tokko isa gidirsee nyaata isaa irraa fudhata. Daawit dhiirri boo'uu ykn himuu hin qabu jedhee yaada ture, garuu Selam gargaarsa gaafachuun gootummaa dhugaa ta'uu isaa itti agarsiisti.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Ilmaan dhiiraas ni miidhamu—jabinni dhugaa dubbachuu fi gargaarsa gaafachuu dha.",
    actionSteps: [
      "Namni «dhiirri hin boo'u» waan jedheef miidhaa gonkumaa hin dhoksin.",
      "Namni kamiyyuu yoo si miidhe ykn si gidirse ga'oomsa amanamaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Daawit waa'ee jabaachuu maal barate?",
    options: [
      "Jabinni dhugaa dubbachuu fi ga'oomsa amanamaa gargaarsa gaafachuu dabalata",
      "Ilmaan dhiiraa yoo miidhaman namattis himuu hin qaban",
      "Durboota qofatu eegumsa barbaada",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Ilmaan dhiiraas ta'e durboonni eegumsa ni malu; yeroo hunda gargaarsa gaafachuu qabu.",
  }),

  "child-11": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Namootaa fi iddoowwan",
    moduleTag: "Moojuulii 3",
    title: "Marsaa amantaa koo",
    shortDescription:
      "Ijoolleen namoota amanan shan filatu: maatii, barsiisaa, jaarsa, hogganaa amantaa fi ollaa.",
    storyTitle: "Quba Shanii Amanamoo",
    storyBody:
      "Selam harka kee akka sarartuu fi marsaa amantaa kee keessatti namoota amanamoo shan akka moggaastu si gargaarti: maatii, barsiisaa, jaarsa, hogganaa amantaa fi ollaa nageenya qabu.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Yeroo hunda eenyuutti akka gara-galtu akka beektuuf namoota amanamoo shan beeki.",
    actionSteps: [
      "Marsaa amantaa kee keessatti ga'oomsa nageenya qaban shan moggaasi.",
      "Namni tokko yoo si hin dhaggeeffatin nama biraa harka kee irra jirutti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Maaliif marsaa amantaa keenya keessatti namoota amanamoo shan filanna?",
    options: [
      "Wanti tokko yoo dogoggore ga'oomsa nageenya qaban kan itti dubbannu yeroo hunda akka qabaannuuf",
      "Barsiisota wajjin gonkumaa akka hin haasofneef",
      "Hiriyoota wajjin iccitii sodaachisaa eeguuf",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Ga'oomsa amanamoo shan qabaachuun yeroo hunda namni si dhaggeeffatu akka jiru mirkaneessa.",
  }),

  "child-12": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Namootaa fi iddoowwan",
    moduleTag: "Moojuulii 3",
    title: "Mana barumsaa fi karaa irratti nageenya",
    shortDescription:
      "Garee ta'anii deemuu, fi ijoollee guddaa ykn ga'oomsa nama ukkaamsu irratti maal gochuu qabnu.",
    storyTitle: "Garee Ta'anii Mana Barumsaa Deemuu",
    storyBody:
      "Maartaa fi hiriyoonni daree ishee daandii ifaa irra waliin mana barumsaa deemu. Barataan guddaan tokko karaa yeroo cufu, waliin turu, dafanii gara balbala mana barumsaatti deemu, barsiisaattis himu.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Gareedhaan deemi, karaa nageenya qabu irra turi, namni si ukkaamse yoo jiraate barsiisaatti himi.",
    actionSteps: [
      "Hiriyoota ykn ga'oomsa amanamoo wajjin mana barumsaa deemiitii gali.",
      "Nama si jeequ kamiyyuu barsiisaa ykn warra keetti gabaasi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Karaan mana barumsaa deemuuf hundarra nageenya qabu isa kami?",
    options: [
      "Daandii beekamaa irra gareedhaan deemuu fi yoo jeeqaman barsiisaatti himuu",
      "Karaa dukkanaa gabaabaa irra kophaa deemuu",
      "Konkolaataa namoota hin beeknee yaabbachuu",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Gareedhaan deemuun fi rakkoo barsiisotaatti gabaasuun nageenya kee eega.",
  }),

  "child-13": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Namootaa fi iddoowwan",
    moduleTag: "Moojuulii 3",
    title: "Mana keessatti fi keessummaa wajjin nageenya",
    shortDescription: "Nama si hin amansiifne wajjin kophaa ta'uu hin qabdu.",
    storyTitle: "Bilbila Akeekkachiisaa Kee Dhaggeeffachuu",
    storyBody:
      "Keessummaan ykn namni mana keessaa tokko yoo si shakkisiise, gara kutaa miseensonni maatii biroon jiraniitti deemtee warra kee ykn ga'oomsa amanamaatti himuu dandeessa.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Nama si shakkisiisu wajjin gonkumaa kophaa turuu hin qabdu.",
    actionSteps: [
      "Gara kutaa waliinii miseensonni maatii amanamoon biroon jiraniitti siqi.",
      "Namni tokko yoo sitti hin tolle warra keetti ykn ga'oomsa nageenya qabutti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Keessummaan tokko yoo si shakkisiise maal gochuu qabda?",
    options: [
      "Kutaa keessaa bahii maatii nageenya qabu bira turi, ga'oomsa amanamaattis himi",
      "Kabajaaf jettee kophaa isaan wajjin turi",
      "Iccitii godhii dhoksi",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Nageenyi kee dursa qaba—nama si shakkisiisu kamiyyuu wajjin kophaa turuu hin qabdu.",
  }),

  "child-14": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Namootaa fi iddoowwan",
    moduleTag: "Moojuulii 3",
    title: "Namoota baay'ee, gabaa fi ayyaana irratti nageenya",
    shortDescription:
      "Ayyaana Masqalaa fi Fiixeessaa irratti walitti dhiyaatanii turuu; karoora ijoollee badee; bishaan waraanuu nageenyaan.",
    storyTitle: "Karoora Nageenyaa Masqalaa fi Gabaa",
    storyBody:
      "Ayyaana Masqalaa fi guyyoota gabaa ho'aa keessatti ijoolleen harka maatii isaanii qabatanii iddoo wal-argii irratti walii galu. Yeroo bishaan waraantan guyyaa keessa hiriyoota ykn ga'oomsa wajjin deemaa.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Namoota baay'ee keessatti walitti dhiyaadhu, iddoo wal-argii kee beeki, bishaanis namoota biroo wajjin waraabi.",
    actionSteps: [
      "Bakka namoonni baay'atan ykn gabaa seenuun dura iddoo wal-argii nageenya qabu irratti walii galaa.",
      "Yoo badde iddoo mul'atu tokko dhaabadhuutii poolisii ykn warra ijoollee qaban gaafadhu.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Gabaa ho'aa ykn ayyaana akka Masqalaa irratti maaltu nageenya ijoollee eeguuf gargaara?",
    options: [
      "Maatiitti dhiyaatanii turuu fi karoora wal-argii daa'ima badee qabaachuu",
      "Kophaa namoota baay'ee keessa deemuu",
      "Nama amma wal-barte wajjin deemuu",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Walitti dhiyaatanii turuun fi karoora wal-argii qabaachuun baduu irraa ittisa.",
  }),

  "child-15": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 3: Namootaa fi iddoowwan",
    moduleTag: "Moojuulii 3",
    title: "Bilbilaa fi taphaa irratti nageenya",
    shortDescription:
      "Namoota hin beekne toora interneetii irratti, suuraa dhuunfaa, fi iccitii yoo gaafatame ga'oomsa tokkotti himuu.",
    storyTitle: "Seera Bilbilaa fi Taphaa",
    storyBody:
      "Bilbila irratti tapha taphachaa osoo jirtuu, namni hin beekne suuraa gaafatee «kana iccitii godhi» jedha. Selam akkas jetti: suuraa dhuunfaa gonkumaa hin ergin, namoota hin beekne wajjin hin haasa'in, yeruma san ga'oomsaatti agarsiisi.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Bilbila ykn tapha irratti namoota hin beekneef suuraa ykn iccitii gonkumaa hin qoodin—ga'oomsaatti himi.",
    actionSteps: [
      "Toora interneetii irratti namoota hin beekneef suuraa ykn odeeffannoo dhuunfaa gonkumaa hin ergin.",
      "Namni iccitii yoo gaafate yeruma san warra kee ykn guddistuu keetti agarsiisi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Tapha bilbilaa keessatti namni tokko suuraa ykn iccitii yoo gaafate maal gochuu qabda?",
    options: [
      "Deebii kennuu dhaabii yeruma san warra kee ykn ga'oomsa amanamaatti agarsiisi",
      "Akka gaafachuu dhaabuuf suuraa ergi",
      "Maatii kee irraa iccitii godhii dhoksi",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Toora interneetii irratti namni suuraa ykn iccitii yoo gaafate yeruma san ga'oomsaatti himi.",
  }),

  "child-16": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Mirgaa fi qixxummaa",
    moduleTag: "Moojuulii 4",
    title: "Durboonni fi ilmaan dhiiraa wal-qixxee dha",
    shortDescription: "Lamaan isaaniis mana barumsaa deemu; hojii manaas qoodu.",
    storyTitle: "Haqummaa Manaa fi Mana Barumsaatti",
    storyBody:
      "Liyaa fi obboleessi ishee Yoonaataan lamaan isaaniis hojii manaa barnootaa hojjetu, kubbaa miillaa taphatu, mi'as wal-wajjin dhiqatu. Selam durboonni fi ilmaan dhiiraa gatii wal-qixaa, hojii manaa wal-qixaa fi abjuu wal-qixaa qabaachuu kabajji.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Durboonni fi ilmaan dhiiraa wal-qixxee dha—lamaan isaaniis mana barumsaa, taphaa fi hojii manaa qooddachuu ni malu.",
    actionSteps: [
      "Obbolaa dhiiraa fi dubaraa gidduutti hojii manaa haqummaan qooddadhaa.",
      "Durbaa fi dhiira hunduu mana barumsaa keessa akka turan jajjabeessi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Waa'ee durbootaa fi ilmaan dhiiraa kamtu dhugaa dha?",
    options: [
      "Durboonni fi ilmaan dhiiraa lamaanuu wal-qixxee dha; mana barumsaa fi hojii manaa qooddachuu ni malu",
      "Ilmaan dhiiraa qofatu mana barumsaa deemuu qaba",
      "Durboonni qofatu hojii manaa hojjechuu qaba",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Durboonni fi ilmaan dhiiraa barachuuf, taphachuuf fi itti gaafatamummaa qooddachuuf mirga wal-qixaa qabu.",
  }),

  "child-17": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Mirgaa fi qixxummaa",
    moduleTag: "Moojuulii 4",
    title: "Mirga qaba",
    shortDescription:
      "Mirga nageenyaan jiraachuu, barachuu, taphachuu fi dhaggeeffamuu.",
    storyTitle: "Mirga Daa'ima Hundaa",
    storyBody:
      "Itoophiyaa keessatti daa'imni hundi mirga barbaachisaa qaba: mirga miidhaa irraa nageenyaan jiraachuu, mirga mana barumsaatti barachuu, mirga taphachuu, fi mirga ga'oomsaa kunuunsuun dhaggeeffamuu.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Mirga nageenyaan jiraachuu, barachuu, taphachuu fi dhaggeeffamuu qabda.",
    actionSteps: [
      "Wanti tokko nageenya kee yoo tuqe kabajaan dubbadhu.",
      "Mirgi kee iddoo hundatti daa'ima hundaaf akka ta'e yaadadhu.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Kanneen keessaa mirgoonni daa'imni hundi qabu isa kami?",
    options: [
      "Mirga nageenyaan jiraachuu, barachuu, taphachuu fi dhaggeeffamuu",
      "Mirga gonkumaa mana barumsaa deemuu dhiisuu",
      "Ga'oomsa qofatu mirga qaba",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Daa'imni hundi nageenya, barnoota, taphaa fi dhaggeeffamuuf mirga qaba.",
  }),

  "child-18": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 4: Mirgaa fi qixxummaa",
    moduleTag: "Moojuulii 4",
    title: "Gaa'elli kan ga'oomsaati",
    shortDescription:
      "Seenaa laafaa ilma abbaa durbi barnoota ishee itti fufte irratti. Umuriin gaa'elaaf seeraan murtaa'e waggaa 18 dha. Aadaan miidhaa qabu waliin maatii fi hoggantoota hawaasaa wajjin of-eeggannoodhaan barsiisuu qabna.",
    storyTitle: "Hanga Waggaa 18+ Mana Barumsaa Keessa Turuu",
    storyBody:
      "Ilmi abbaa/adaadaa Asteer guddaan waa'ee gaa'elaa yaaduun dura mana barumsaa sadarkaa lammaffaa xumuruu barbaaddi. Maatiin ishees seerri Itoophiyaa gaa'elli ga'oomsa waggaa 18 fi isaa oliif ta'uu waan ibsuuf walii galan.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Gaa'elli kan ga'oomsaati (18+); iddoon ijoollee mana barumsaa dha.",
    actionSteps: [
      "Ijoolleen mana barumsaa xumuruuf mirga akka qaban beeki.",
      "Daa'imni dafee akka heerumu/fuudhu yoo dhiibame barsiisaa ykn hogganaa hawaasaa amanamaatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question: "Itoophiyaa keessatti umuriin gaa'elaaf seeraan murtaa'e meeqa?",
    options: [
      "Waggaa 18 (ga'oomsaaf)",
      "Waggaa 12",
      "Waggaa 15",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Seerri Itoophiyaa ijoolleen akka guddatanii fi baratan umurii gaa'elaa gadi aanaa waggaa 18 kaa'a.",
  }),

  "child-19": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Gargaarsa argachuu",
    moduleTag: "Moojuulii 5",
    title: "Hiriyaa gargaaruu",
    shortDescription:
      "Dhaggeeffadhu; iccitii eegaa jedhee hin waadaa galin; hiriyaa kee wajjin ta'uun ga'oomsa amanamaa tokkotti himaa.",
    storyTitle: "Hiriyaa Nageenya Qabu Ta'uu",
    storyBody:
      "Yeroo hiriyaan kee namni tokko akka ishee/isa miidhu hasaastee iccitii akka eegdu si gaafattu, gaarummaan dhaggeeffadhu, iccitii nageenya hin qabne eeguuf gonkumaa waadaa hin galin, waliin ta'aatii ga'oomsa amanamaatti himaa.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Gaarummaan dhaggeeffadhu, iccitii nageenya hin qabne gonkumaa hin eegin, waliin ta'aatii ga'oomsa amanamaatti himaa.",
    actionSteps: [
      "Hiriyaa keetiin «Siifan yaada, waliin ga'oomsa nageenya qabutti haa himnu» jedhi.",
      "Hiriyaa miidhamaa jiru gonkumaa hin komatin.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Hiriyaan kee namni tokko akka isa/ishee miidhu yoo sitti hime maal gochuu qabda?",
    options: [
      "Dhaggeeffadhu, iccitii hin godhin, waliin ta'aatii ga'oomsa amanamaatti himaa",
      "Namattis akka hin himne waadaa gali",
      "Isa/ishee tuffadhuu bira darbi",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Hiriyaa gargaaruu jechuun nageenya isaanii eeguuf ga'oomsa amanamaa gidduu galchuu dha.",
  }),

  "child-20": buildTranslatedOverlay({
    moduleTitle: "Moojuulii 5: Gargaarsa argachuu",
    moduleTag: "Moojuulii 5",
    title: "Gargaarsi eessatti argama",
    shortDescription:
      "Barsiisonni, ogeeyyii fayyaa, jaarsoliin, kutaa Poolisii Dubartootaa fi Daa'immanii, fi lakkoofsa bilbilaa gargaarsa ijoolleef (dabalama). Dogoggora ijoollee gonkumaa miti. Namni si dhaggeeffatutti hanga ga'utti himuu itti fufi.",
    storyTitle: "Gargaartonni Bakka Hundatti",
    storyBody:
      "Namoonni baay'een gargaaruu danda'u: barsiisonni, ogeeyyiin fayyaa, jaarsoliin, kutaan Poolisii Dubartootaa fi Daa'immanii, fi lakkoofsi bilbilaa gargaarsa daa'immanii (936 / 911). Yaadadhu: dogoggora daa'imaa gonkumaa miti. Namni si dhaggeeffatutti hanga argattutti himuu itti fufi.",
    learnTitle: CHILD_LEARN_TITLE,
    keyTakeaway:
      "Dogoggora kee gonkumaa miti—namni si dhaggeeffatutti gargaartota amanamootatti himuu itti fufi.",
    actionSteps: [
      "Barsiisota, ogeeyyii fayyaa, jaarsolii, kutaa poolisii ykn lakkoofsa bilbilaa 936 quunnami.",
      "Ga'oomsi jalqabaa yoo si hin dhaggeeffatin ga'oomsa amanamaa biraatti himi.",
    ],
    activityTitle: CHILD_ACTIVITY_TITLE,
    question:
      "Ga'oomsi jalqabaa itti himte yoo si dhaggeeffachuu dide maal gochuu qabda?",
    options: [
      "Namni si dhaggeeffatutti ga'oomsa amanamaa ykn gargaaraa biraatti himuu itti fufi",
      "Abdii kutadhuutii cal'isi",
      "Ofii kee komadhu",
    ],
    correctIndex: 0,
    correctPrefix: CHILD_CORRECT_PREFIX,
    incorrectPrefix: CHILD_INCORRECT_PREFIX,
    explanation:
      "Dogoggora daa'imaa gonkumaa miti. Gargaarsa hanga argattutti gargaartota amanamootatti himuu itti fufi.",
  }),
};
