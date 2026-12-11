import {
  buildTranslatedOverlay,
  LocaleLessonDictionary,
  TranslatedLessonSeed,
} from "../types";

type AdultSeed = Omit<
  TranslatedLessonSeed,
  | "storyTitle"
  | "learnTitle"
  | "actionLabel"
  | "activityTitle"
  | "correctPrefix"
  | "incorrectPrefix"
>;

function adultOverlay(seed: AdultSeed) {
  return buildTranslatedOverlay({
    ...seed,
    storyTitle: "Xaaladda Nolosha Dhabta ah",
    learnTitle: "Furaha Sharciga & Kaarka Tallaabada",
    actionLabel: "Tallaabo:",
    activityTitle: "Imtixaanka Go'aanka",
    correctPrefix: "Waa sax.",
    incorrectPrefix: "Ma aha sax.",
  });
}

export const SOMALI_ADULT_LESSONS: LocaleLessonDictionary = {
  // =========================================================================
  // Dadka waaweyn 18+ aan guursan: Jaamacadda iyo goobta shaqada (20)
  // =========================================================================
  "adult-unmarried-1": adultOverlay({
    moduleTitle: "Qaybta 1: Nolosha campus-ka iyo xiriirrada",
    moduleTag: "Qaybta 1",
    title: "Oggolaansho dadka waaweyn dhexdooda",
    shortDescription:
      "Sheeko xafladda hoyga ardayda. Oggolaanshuhu waa xor, cad, joogto ah oo waa la celin karaa waqti kasta.",
    storyBody:
      "Kulan ka dhacay hoyga ardayda ee jaamacadda, laba arday ayaa ku heshiiya inay si gaar ah u wadahadlaan, ka dibna mid ka mid ah ayaa maskaxda beddela oo raba inuu baxo. Oggolaanshuhu waa inuu ahaado mid xor ah, cad, oo joogto ah—waana laga noqon karaa wakhti kasta.",
    keyTakeaway:
      "Furaha Sharciga: Sharciga Itoobiya hoostiisa, fal kasta oo galmo ah oo aan oggolaansho lahayn waa dambi ciqaab leh iyadoon loo eegin xidhiidhkii hore ama casuumaadda.",
    actionSteps: [
      "Si cad u hubi oo isla markiiba ixtiraam labalabeyn kasta ama «maya».",
      "Taageer asxaabta raba inay si badqab leh uga baxaan kulan.",
    ],
    question:
      "Haddii qof oggolaado in waqti la wada qaato ka dibna uu maskaxda beddelo, maxaa khuseeya?",
    options: [
      "Oggolaanshaha wakhti kasta waa laga noqon karaa waana in isla markiiba la ixtiraamo",
      "Mar haddii ay yiraahdeen haa, maskaxda ma beddeli karaan",
      "Aamusnaantu waxay ka dhigan tahay haa",
    ],
    correctIndex: 0,
    explanation:
      "Oggolaanshuhu waa mid joogto ah waana laga noqon karaa wakhti kasta.",
  }),
  "adult-unmarried-2": adultOverlay({
    moduleTitle: "Qaybta 1: Nolosha campus-ka iyo xiriirrada",
    moduleTag: "Qaybta 1",
    title: "Khamriga, qaadka iyo oggolaanshaha",
    shortDescription:
      "Qof sakhraansan, qaad cabay ama hurda oggolaansho ma bixin karo. Cabitaano la sumeeyay iyo ilaalinta asxaabta.",
    storyBody:
      "Marka arday uu aad u sakhraamo ama u lulmoodo cabitaanno wax lagu daray ama qaad dartiis, asxaabtu way soo farageliyaan si ay u ilaaliyaan, waxay wacaan saaxiibbada qolka ee la aamini karo, mana oggolaadaan in qofna ka faa'iidaysto xaaladdiisa.",
    keyTakeaway:
      "Furaha Sharciga: Qof ay awooddiisa waxyeellaysay khamri, qaad, daroogo, ama hurdo sharci ahaan ma bixin karo oggolaansho.",
    actionSteps: [
      "Marnaba ha uga tagin cabitaannada meel cidlo ah hana ka aqbalin cabitaanno furan dad aadan aqoon.",
      "La joog asxaabta xanuunsan oo diyaari gaadiid badqab leh oo guriga lagu tago.",
    ],
    question: "Qof sakhraansan, sarqaansan, ama hurda ma bixin karaa oggolaansho sax ah?",
    options: [
      "Maya—qof aan miyir qabin oggolaansho ma bixin karo",
      "Haa, haddii ay hore u dhoollacaddeeyeen",
      "Haa, haddii ay xafladda yimaadeen",
    ],
    correctIndex: 0,
    explanation:
      "Shakhsiyaadka aan miyirka qabin oggolaansho ma bixin karaan; ilaalinta asxaabtu waxay ka hortagtaa waxyeellada.",
  }),
  "adult-unmarried-3": adultOverlay({
    moduleTitle: "Qaybta 1: Nolosha campus-ka iyo xiriirrada",
    moduleTag: "Qaybta 1",
    title: "Jaceylka iyo calaamadaha digniinta",
    shortDescription: "Taleefan raadraac, go'doomin iyo cadho. Xakamayntu waa rabshad.",
    storyBody:
      "Lammaane ayaa dalbada erayada sirta ah ee taleefanka, raadraaca dhaqdhaqaaqa campus-ka, oo ka jara asxaabta waxbarashada. Dhaqanka xakamaynta, masayrka, iyo cabsi-gelintu waa calaamadaha digniinta hore ee xadgudubka—ma aha daryeel.",
    keyTakeaway:
      "Mabda'a Muhiimka ah: Xakamaynta qasabka ah, raadraaca (stalking), iyo hanjabaaduhu waxay ku xadgudbaan xorriyadda qofka iyo badqabka.",
    actionSteps: [
      "Aqoonso raadraaca taleefanka, go'doominta, iyo cadhada qaraxda sidii calaamado digniin ah.",
      "Goor hore u sheeg asxaabta la aamini karo ama la-taliyayaasha campus-ka.",
    ],
    question: "Dhaqankee ayaa calaamad digniin u ah xidhiidh jacayl oo aan caafimaad qabin ama xadgudub leh?",
    options: [
      "Raadraaca taleefankaaga, kaa go'doominta asxaabta, iyo adeegsiga cadhada si wax loo xakameeyo",
      "Ixtiraamka waqtigaaga waxbarashada iyo booskaaga gaarka ah",
      "Dhiirrigelinta yoolalkaaga shaqo",
    ],
    correctIndex: 0,
    explanation:
      "Xakamaynta, go'doominta, iyo cabsi-gelintu waa xadgudub xitaa iyadoo aan rabshad jidh jirin.",
  }),
  "adult-unmarried-4": adultOverlay({
    moduleTitle: "Qaybta 1: Nolosha campus-ka iyo xiriirrada",
    moduleTag: "Qaybta 1",
    title: "Cadaadis iyo xiriirro is-beddel ah",
    shortDescription:
      "Hadiyado, lacag ama hoy loogu beddelanayo galmo, iyo sida si badqab ah looga baxo.",
    storyBody:
      "Ardayad la halgamaysa kirada waxaa cadaadiya kafaala-qaade weyn oo leh hadiyadaha iyo hoygu waxay ka dhigan yihiin inay ku leedahay abaal galmo. Taageerada dhaqaale marnaba ma iibsato jidhka qofka mana meesha ka saarto xaqa uu u leeyahay inuu yiraahdo maya.",
    keyTakeaway:
      "Furaha Sharciga: Ku qasbidda abaal galmo iyadoo loo marayo awood dhaqaale, hanjabaado hoy, ama deyn waa ka faa'iidaysi.",
    actionSteps: [
      "Ogow in hadiyadaha ama lacagtu aysan marnaba abuurin waajib abaal galmo ah.",
      "Raadi kaalmada dhaqaale ee jaamacadda, ururada haweenka, ama caawimaadda sharciga (7711) si aad si badqab ah uga baxdo.",
    ],
    question: "Aqbalaadda hadiyadaha, lacagta, ama hoygu ma ku waajibiyaan qofka inuu bixiyo oggolaansho galmo?",
    options: [
      "Maya—hadiyadaha ama taageerada dhaqaale marnaba ma iibsadaan oggolaansho",
      "Haa, haddii hadiyaduhu qaali ahaayeen",
      "Kaliya haddii ay oggolaadeen inay qaxwo u kulmaan",
    ],
    correctIndex: 0,
    explanation:
      "Hadiyadaha ama lacagtu marnaba meesha kama saaraan xaqaaga aad ku tiraahdo maya oo aad si badqab ah uga tagto.",
  }),
  "adult-unmarried-5": adultOverlay({
    moduleTitle: "Qaybta 1: Nolosha campus-ka iyo xiriirrada",
    moduleTag: "Qaybta 1",
    title: "Ragga iyo wiilasha oo dhibbane ah",
    shortDescription: "Burburinta khuraafaadka ah in ragga aan dhibbane noqon karin.",
    storyBody:
      "Arday jaamacadeed oo wiil ah wuxuu la kulmaa qasab galmo iyo jeesjees, wuxuuna ka baqayaa in qofna uusan rumaysan doonin. Ragga iyo wiilashu sidoo kale way noqon karaan dhibbanayaasha RKJ—waxay mudan yihiin ixtiraam isku mid ah, daryeel caafimaad, iyo cadaalad.",
    keyTakeaway:
      "Furaha Sharciga: Ilaalinta sharciga Itoobiya, daryeelka caafimaadka, iyo adeegyada la-talintu waxay khuseeyaan dhammaan dhibbanayaasha iyadoon loo eegin jinsiga.",
    actionSteps: [
      "Diid khuraafaadka ceebeeya dhibbanayaasha ragga ah ee ka hortaga inay hadlaan.",
      "Ku xidh dhibbanayaasha la-talinta (8335), Xarumaha Hal-Joogsi, ama caawimaadda sharciga.",
    ],
    question: "Ragga iyo wiilashu ma la kulmi karaan rabshad galmo ama mid ku salaysan jinsiga?",
    options: [
      "Haa—qof walba way saamayn kartaa wuxuuna mudan yahay daryeel qarsoodi ah iyo cadaalad",
      "Maya, haweenka oo keliya ayaa noqon kara dhibbanayaal",
      "Raggu waa inaysan marnaba soo sheegin xadgudubka",
    ],
    correctIndex: 0,
    explanation:
      "Burburinta khuraafaadku waxay hubisaa in dhibbanayaasha ragga ahi helaan daryeel iyo taageero wakhtigeeda ah.",
  }),
  "adult-unmarried-6": adultOverlay({
    moduleTitle: "Qaybta 2: Awoodda iyo dhibaatada jaamacadda",
    moduleTag: "Qaybta 2",
    title: "Dhibaato galmo oo macallimiintu geystaan",
    shortDescription: "Qiimeyn la bixiyo si loogu soo celiyo gargaar waa xad-gudub awood.",
    storyBody:
      "Macallin jaamacadeed ayaa tilmaamaya in ardayaddu ay si gaar ah ugu kulanto huteel si ay u gudubto koorso. Ku beddelashada darajooyinka ama heerka waxbarasho abaal galmo waa dhibaato galmo oo is-beddel ah (quid-pro-quo) iyo xadgudub culus oo awoodeed.",
    keyTakeaway:
      "Furaha Sharciga: Siyaasadaha ka-hortagga dhibaatada ee jaamacadda iyo xeerarka ciqaabta/maamulka Itoobiya waxay mamnuucayaan ku beddelashada darajooyinka abaal galmo.",
    actionSteps: [
      "Si badqab leh u kaydi farriimaha, iimayllada, iyo diiwaannada imtixaanka.",
      "U soo sheeg Xafiiska Jinsiga / Waaxda Arrimaha Haweenka ee jaamacadda ama Xafiiska Anshaxa.",
    ],
    question: "Maxaa loogu yeeraa marka macallin uu bixiyo darajooyin si loogu beddelo abaal galmo?",
    options: [
      "Dhibaato galmo iyo xadgudub awoodeed oo la soo sheegi karo",
      "Hagitaan waxbarasho oo caadi ah",
      "Wax ardaydu ay tahay inay aqbalaan si ay u qalin-jebiyaan",
    ],
    correctIndex: 0,
    explanation:
      "Ku qasbidda abaal galmo si loo helo darajooyin waa dhibaato sharci-darro ah iyo xadgudub awoodeed.",
  }),
  "adult-unmarried-7": adultOverlay({
    moduleTitle: "Qaybta 2: Awoodda iyo dhibaatada jaamacadda",
    moduleTag: "Qaybta 2",
    title: "Dhibaato asxaabta iyo kooxaha",
    shortDescription:
      "Haweenka ugu yeedhid, taabasho oggolaansho la'aan, raadraac (stalking) iyo wada-hadallo kooxeed oo ceebeeya.",
    storyBody:
      "Ardaydu waxay la kulmaan qaylo-dhaan xun agtiisa albaabbada campus-ka, taabasho aan la rabin oo ka dhacda marinnada ciriiriga ah, iyo sawirro ceebays ah oo ku jira kooxaha Telegram-ka ee fasalka. Dhammaan kuwani waxay abuuraan jawi cadawtooyo mana ahan kuwo la aqbali karo.",
    keyTakeaway:
      "Furaha Sharciga: Dhibaatada afka ah, raadraaca (stalking), taabashada aan la rabin, iyo ceebaynta sheekada kooxeed waxay jebiyaan xeerarka campus-ka iyo sharciga ciqaabta.",
    actionSteps: [
      "Sawir ka qaad (screenshot) xadgudubka sheekada kooxeed oo qor goobaha/waqtiyada dhacdooyinka.",
      "U soo sheeg amniga campus-ka, arrimaha ardayda, ama xafiiska jinsiga.",
    ],
    question: "Sheekooyinka kooxeed ee fasalka ee ceebayska ah iyo qaylo-dhaanta xun ma loo arkaa dhibaato?",
    options: [
      "Haa—dhibaatada afka, jidhka, iyo tan online-ka ah ee asxaabtu waxay jebiyaan xeerarka badqabka campus-ka",
      "Maya, kaftanka sheekada kooxeed wax dhibaato ah ma laha",
      "Kaliya weerarka jidhka ah ayaa xisaabma",
    ],
    correctIndex: 0,
    explanation:
      "Dhibaatada asxaabta iyo kooxuhu waxay abuuraan jawi cadawtooyo waana in la soo sheego.",
  }),
  "adult-unmarried-8": adultOverlay({
    moduleTitle: "Qaybta 2: Awoodda iyo dhibaatada jaamacadda",
    moduleTag: "Qaybta 2",
    title: "Ka warbixinta campus-ka",
    shortDescription:
      "Xafiiska jinsiga ama waaxda arrimaha haweenka, habka anshaxa iyo hayaanka diiwaanka.",
    storyBody:
      "Ardayad waxay keentaa saaxiib la aamini karo iyo jadwalka dhacdooyinka oo qoran Xafiiska Jinsiga ee jaamacadda. Shaqaaluhu waxay sharraxaan habka anshaxa ee qarsoodiga ah, ilaalinta waxbarasho ee ku-meel-gaadhka ah, iyo sida diiwaannada si badqab leh loogu hayo.",
    keyTakeaway:
      "Furaha Sharciga: Xafiisyada Jinsiga ee Campus-ka iyo Waaxyaha Arrimaha Haweenku waxay maamulaan cabashooyinka qarsoodiga ah iyo gudbinta anshaxa.",
    actionSteps: [
      "Hay diiwaan taariikhaysan oo ku saabsan dhacdooyinka, farriimaha, iyo markhaatiyaasha.",
      "Isticmaal Xafiiska Jinsiga ee jaamacadda, Guddiga Anshaxa, ama caawimaadda sharciga ee dibadda (7711).",
    ],
    question: "Xafiiskee campus-ka ah ayaa si gaar ah loogu xilsaaray inuu helo warbixinnada dhibaatada?",
    options: [
      "Xafiiska Jinsiga ee jaamacadda ama Waaxda Arrimaha Haweenka",
      "Makhaayadda oo keliya",
      "Qofna campus-ka kuma maamulo dhibaatada",
    ],
    correctIndex: 0,
    explanation:
      "Xafiisyada Jinsiga ee Campus-ka iyo Waaxyaha Arrimaha Haweenku waxay taageeraan soo sheegista qarsoodiga ah.",
  }),
  "adult-unmarried-9": adultOverlay({
    moduleTitle: "Qaybta 2: Awoodda iyo dhibaatada jaamacadda",
    moduleTag: "Qaybta 2",
    title: "Hoyga iyo badqabka",
    shortDescription:
      "Hoyga ardayda, qolal kiro, milkiilayaasha, safarka habeenkii iyo qorshayaasha badqabka.",
    storyBody:
      "Ardayda kiraysta qolalka ka baxsan campus-ka waxay bartaan inay hubiyaan qufullada albaabbada, inay xuduudo cad la dhigaan milkiilayaasha, inay la socdaan saaxiibbo ka dib saacadaha maktabadda ee fiidkii, oo ay haystaan lambarrada degdegga ah.",
    keyTakeaway:
      "Furaha Badqabka: Milkiilayaasha iyo derisku xaq uma laha inay galaan qolalka kirada ah oggolaansho la'aan ama inay dhibaateeyaan kiraystayaasha.",
    actionSteps: [
      "Hubi qufullada, la wadaag jidkaaga fiidkii saaxiib la aamini karo, oo laba-laba u safar.",
      "U soo sheeg dhibaatada ama hanjabaadaha milkiilaha booliiska deegaanka (911) ama hoyga ardayda.",
    ],
    question: "Waa maxay caado badqab oo wax ku ool ah oo loogu talagalay ardayda ku nool hoyga ama qolalka kirada ah?",
    options: [
      "Hubi qufullada, la soco asxaabta la aamini karo habeenkii, oo diyaarso lambarrada degdegga ah",
      "Sii furayaasha dheeraadka ah dad aadan aqoon",
      "Keligaa ku soco waddooyin cidlo ah xilli dambe oo habeenkii ah",
    ],
    correctIndex: 0,
    explanation:
      "Qorshaynta waddooyin badqab leh, qufullo adag, iyo nidaamka saaxiibnimadu waxay yareeyaan khatarta.",
  }),
  "adult-unmarried-10": adultOverlay({
    moduleTitle: "Qaybta 2: Awoodda iyo dhibaatada jaamacadda",
    moduleTag: "Qaybta 2",
    title: "Deeqaha waxbarasho, tababarka shaqada iyo kormeerka cilmi-baarista",
    shortDescription:
      "Marka kormeeruhu mustaqbalkaaga haysto, ku qor caddeyn oo taageero raadso.",
    storyBody:
      "La-taliyaha cilmi-baarista (thesis) ee ardayad qalin-jabinaysa wuxuu dib u dhigaa jawaab-celinta wuxuuna ku cadaadiyaa ballamo gaar ah. Waxay kaydisaa dhammaan qabyada iimayllada, waxay madaxa waaxda ka codsataa la-taliye kale (co-advisor), waxayna la tashataa Xafiiska Jinsiga.",
    keyTakeaway:
      "Furaha Sharciga: Aargudashada waxbarashada ama qasabka kormeerayaashu waa dhaqan-xumo; ardaydu waxay codsan karaan kormeere wadaag ah iyo dib-u-eegis rasmi ah.",
    actionSteps: [
      "Ku hay dhammaan wada-xidhiidhka thesis-ka/tababarka qoraal ahaan (iimayl/kanaallo rasmi ah).",
      "U gudbi madaxda waaxda, Xafiiska Jinsiga, ama caawimaadda sharciga haddii lagu qasbo.",
    ],
    question: "Haddii kormeeraha thesis-ka ama tababarku ku xadgudbo awooddiisa, maxaa kaa caawinaya ilaalintaada?",
    options: [
      "Diiwaangelinta wada-xidhiidhka qoraal ahaan iyo raadinta taageero laga helo Xafiiska Jinsiga ama waaxda",
      "Tirtiridda dhammaan iimayllada",
      "Ka tanaasulidda deeqdaada waxbarasho si aamusnaan ah",
    ],
    correctIndex: 0,
    explanation:
      "Diiwaannada qoran iyo taageerada hay'addu waxay ka hortagaan aargudashada.",
  }),
  "adult-unmarried-11": adultOverlay({
    moduleTitle: "Qaybta 3: Xuquuqda iyo badqabka shaqada",
    moduleTag: "Qaybta 3",
    title: "Xuquuqdaada shaqada",
    shortDescription:
      "Sharciga shaqada Itoobiya iyo daaweyn cadaalad ah. Qareen ayaa waa inuu xaqiijiyaa axdiga iyo qodobbada saxda ah.",
    storyBody:
      "Iyadoo bilaabaysa shaqadeedii ugu horreysay Addis Ababa, Rahel waxay baranaysaa in sharciga shaqada Itoobiya uu dammaanad qaadayo la-dhaqan cadaalad ah, xaalado shaqo oo badqab leh, heshiisyo qoran, iyo ka ilaalin takoorka iyo dhibaatada goobta shaqada.",
    keyTakeaway:
      "Furaha Sharciga: Bayaanka Shaqada Itoobiya wuxuu ilaaliyaa sharafta shaqaalaha, mushaharka cadaaladda ah, iyo goobaha shaqada ee badqabka leh (la xaqiiji qodobbada gaarka ah caawimaadda sharciga).",
    actionSteps: [
      "Codso heshiis shaqo oo qoran oo hay diiwaannada mushaharka.",
      "La tasho xafiisyada shaqada ama EWLA (7711) si aad u xaqiijiso xuquuqda goobta shaqada.",
    ],
    question: "Maxaa uu sharciga shaqada Itoobiya ka ilaaliyaa shaqaalaha?",
    options: [
      "La-dhaqan cadaalad ah, xaalado shaqo oo badqab leh, iyo ka ilaalin dhibaatada",
      "Xuquuqda maamulayaasha oo keliya",
      "Saacado dheeraad ah oo bilaa mushahar ah oo aan oggolaansho lahayn",
    ],
    correctIndex: 0,
    explanation:
      "Sharciga shaqadu wuxuu ilaaliyaa sharafta, heshiisyada cadaaladda ah, iyo badqabka goobta shaqada.",
  }),
  "adult-unmarried-12": adultOverlay({
    moduleTitle: "Qaybta 3: Xuquuqda iyo badqabka shaqada",
    moduleTag: "Qaybta 3",
    title: "Dhibaato shaqada",
    shortDescription:
      "Maamulayaasha, macaamiisha iyo asxaabta shaqada, kuwa ka bilaabma kaftan iyo fariimo ilaa taabasho iyo hanjabaad.",
    storyBody:
      "Dhibaatada goobta shaqadu waxay ka imaan kartaa maamulayaasha, asxaabta shaqada, ama macaamiisha—laga bilaabo farriimaha xilli dambe ee aan habboonayn iyo kaftanka galmada ilaa taabasho aan la rabin ama hanjabaado ku saabsan amniga shaqada.",
    keyTakeaway:
      "Furaha Sharciga: Dhibaatada galmada ee goobta shaqada—hadday tahay kormeerayaal, asxaab shaqo, ama macaamiil—waa sharci-darro.",
    actionSteps: [
      "Kaydi farriimaha/iimayllada aan habboonayn oo qor taariikhaha iyo markhaatiyaasha.",
      "Ha u dulqaadan hanjabaadaha—isticmaal kanaallada HR, ururka shaqaalaha, ama xafiiska shaqada.",
    ],
    question: "Yaa mas'uul ka noqon kara dhibaatada goobta shaqada?",
    options: [
      "Maamulayaasha, asxaabta shaqada, ama macaamiisha—laga bilaabo farriimo iyo kaftan ilaa taabasho iyo hanjabaad",
      "Kaliya dadka aan la aqoon ee ka baxsan dhismaha",
      "Dhibaatadu waxay xisaabantaa oo keliya haddii ay dhacdo wakhtiga qadada",
    ],
    correctIndex: 0,
    explanation:
      "Dhibaatada ka timaadda maamulayaasha, asxaabta, ama macaamiishu waa mid aan la aqbali karin oo la soo sheegi karo.",
  }),
  "adult-unmarried-13": adultOverlay({
    moduleTitle: "Qaybta 3: Xuquuqda iyo badqabka shaqada",
    moduleTag: "Qaybta 3",
    title: "Wareysiyada shaqada iyo dalabyada been abuurka ah",
    shortDescription:
      "Khiyaano lacag, sawirro ama kulamo gaar ah weydiista, iyo khatarta ka ganacsiga dadka iyo dalabyada shaqada dibadda ee aan badqabka ahayn.",
    storyBody:
      "Qof shaqaale qore ah oo online ah ayaa weydiista lacag horumaris ah, sawirro gaar ah, iyo «wareysi» huteel fiidkii ah. Loo-shaqeeyayaasha sharciga ahi marnaba ma weydiistaan lacag, sawirro gaar ah, ama kulamo huteel oo cidlo ah.",
    keyTakeaway:
      "Furaha Sharciga: Shaqaale qorista khiyaanada ah iyo ka ganacsiga dadka ee dibadda waxay jabiyaan sharciyada ka-hortagga ka ganacsiga dadka ee Itoobiya.",
    actionSteps: [
      "Xaqiiji shirkadaha oo ku adkayso wareysiyo maalintii ah oo ka dhaca xafiisyo rasmi ah.",
      "Wac Khadka Ka-hortagga Ka Ganacsiga Dadka 8797 ka hor intaadan aqbalin dalabyo shaki leh ama kuwa dibadda ah.",
    ],
    question: "Codsigee wareysi shaqo ah ayaa calaamad weyn u ah khiyaano ama ka ganacsiga dadka?",
    options: [
      "Weydiisashada lacag horumaris ah, sawirro gaar ah, ama kulan huteel oo gaar ah xilli dambe",
      "Wareysi maalintii ah oo ka dhacaya xafiis shirkadeed oo diiwaangashan",
      "Bixinta CV iyo tixraacyada waxbarashada",
    ],
    correctIndex: 0,
    explanation:
      "Lacagta, sawirrada gaarka ah, iyo kulamada cidlo ah waa calaamado digniin oo waaweyn.",
  }),
  "adult-unmarried-14": adultOverlay({
    moduleTitle: "Qaybta 3: Xuquuqda iyo badqabka shaqada",
    moduleTag: "Qaybta 3",
    title: "Shaqada guriga iyo midda aan rasmiga ahayn",
    shortDescription: "Mushahar la'aan, xidhid iyo xadgudub.",
    storyBody:
      "Shaqaalaha aan rasmiga ahayn iyo kuwa guriga waxay mararka qaarkood la kulmaan mushahar la haysto, albaabbo la xidhay, aqoonsiyo la qaatay, ama xadgudub afka iyo jidhka ah. Shaqaale kasta wuxuu leeyahay xuquuqda aadanaha iyadoon loo eegin in shaqadu tahay mid rasmi ah ama aan rasmi ahayn.",
    keyTakeaway:
      "Furaha Sharciga: Xidhidda, shaqada khasabka ah, haynta aqoonsiyada, iyo xadgudubka jidhka/galmada waa dambiyo.",
    actionSteps: [
      "Si badqab leh u hay nuqul ka mid ah aqoonsigaaga iyo lambarrada degdegga ah ee la aamini karo.",
      "Caawimaad ka raadso deriska, booliiska (911), 8797, ama EWLA (7711) haddii lagu xidho ama lagugu xadgudbo.",
    ],
    question: "Shaqaalaha guriga iyo kuwa aan rasmiga ahayn ma xaq bay u leeyihiin mushahar, xorriyad, iyo badqab?",
    options: [
      "Haa—mushahar la'aanta, xidhidda, iyo xadgudubku waa sharci-darro shaqaale kasta",
      "Maya, shaqaalaha xafiisyada oo keliya ayaa xuquuq leh",
      "Loo-shaqeeyayaashu way ku xidhi karaan shaqaalaha gudaha",
    ],
    correctIndex: 0,
    explanation:
      "Dhammaan shaqaaluhu waxay mudan yihiin mushahar cadaalad ah, xorriyadda dhaqdhaqaaqa, iyo badqab.",
  }),
  "adult-unmarried-15": adultOverlay({
    moduleTitle: "Qaybta 3: Xuquuqda iyo badqabka shaqada",
    moduleTag: "Qaybta 3",
    title: "Ka warbixinta shaqada",
    shortDescription:
      "HR, ururka shaqaalaha, xafiiska shaqada, qareen ama booliis, iyo ka fogaanshaha aargudasho.",
    storyBody:
      "Marka HR-ka guduhu iska dhego-tiro cabasho, shaqaale waxay la xidhiidhaa ururka shaqaalaheeda, xafiiska Shaqada & Arrimaha Bulshada ee gobolka, iyo caawimaadda sharciga ee EWLA si ay u diiwaangeliso kiiska ugana ilaaliso shaqo-ka-eryid aan cadaalad ahayn.",
    keyTakeaway:
      "Furaha Sharciga: Shaqaaluhu waxay u gudbin karaan dhibaatada aan la xallin xafiisyada shaqada, ururada, qareennada, ama booliiska, aargudashaduna waa sharci-darro.",
    actionSteps: [
      "Ku hay nuqullada cabashooyinka, heshiisyada, iyo qiimaynta shaqada meel ka baxsan qalabka shaqada.",
      "U gudbi xafiisyada shaqada, ururada, ama EWLA (7711) haddii HR ku guul-darraysto inay wax ka qabato.",
    ],
    question: "Maxaad samayn kartaa haddii HR-ka goobta shaqadu iska dhego-tiro warbixinta dhibaatada?",
    options: [
      "U gudbi diiwaanno cad oo leh urur, xafiiska shaqada, caawimaadda sharciga, ama booliiska",
      "Tirtir diiwaannadaada",
      "Aqbal aargudashada",
    ],
    correctIndex: 0,
    explanation:
      "Xafiisyada shaqada ee dibadda, ururada, iyo caawimaadda sharcigu waxay bixiyaan ilaalin madax bannaan.",
  }),
  "adult-unmarried-16": adultOverlay({
    moduleTitle: "Qaybta 4: Badqabka dijitaalka",
    moduleTag: "Qaybta 4",
    title: "Rabshad onlayn iyo hanjabaad",
    shortDescription:
      "Sawirro daadanaya, hanjabaado iyo akoonno been ah. Kaydi caddeyn, xidh, oo u soo sheeg madasha iyo booliiska.",
    storyBody:
      "Qof ayaa abuura akoon baraha bulshada ah oo been ah isagoo isticmaalaya sawirrada ardayad wuxuuna u soo diraa hanjabaado lacag-boob ah. Waxay kaydisaa URL-yada iyo screenshots-ka, way xidhaa akoonka, waxayna u soo sheegtaa madasha iyo booliiska.",
    keyTakeaway:
      "Furaha Sharciga: Iska-dhigista online-ka, daba-galka saybarka, iyo baadda waxaa lagu ciqaabaa sharciyada dambiyada saybarka iyo ciqaabta.",
    actionSteps: [
      "Kaydi screenshots, xidhiidhiyayaasha bogga, iyo waqtiyada farriimaha.",
      "Xidh, u soo sheeg madasha, oo u soo sheeg baadda waaxyaha dambiyada saybarka ee booliiska.",
    ],
    question: "Waa maxay tallaabooyinka degdegga ah ee ugu fiican ee ka dhanka ah hanjabaadda online-ka ama akoonnada been abuurka ah?",
    options: [
      "Kaydi caddeyn, xidh, oo u soo sheeg madasha iyo booliiska labadaba",
      "Lacag sii qofka ku hanjabaya",
      "La wadaag eraygaaga sirta ah si loo xalliyo",
    ],
    correctIndex: 0,
    explanation:
      "Ilaalinta caddeynta, xidhitaanka, iyo soo sheegiddu waxay joojiyaan kuwa hanjabaya.",
  }),
  "adult-unmarried-17": adultOverlay({
    moduleTitle: "Qaybta 4: Badqabka dijitaalka",
    moduleTag: "Qaybta 4",
    title: "Sawirro gaar ah dadka waaweyn dhexdooda",
    shortDescription: "Oggolaansho la wadaag ma aha oggolaansho gudbin.",
    storyBody:
      "Xitaa haddii qof weyni si ikhtiyaari ah ula wadaago sawir gaar ah lammaane, gudbinta ama soo dhigista sawirkaas dadka kale oggolaansho la'aan waa xadgudub ka dhan ah oggolaanshaha, khaasnimada, iyo sharciga.",
    keyTakeaway:
      "Furaha Sharciga: Wadaagidda sawirrada dhow oggolaansho la'aan (xadgudubka sawirka ku salaysan) waa sharci-darro xitaa haddii sawirkii hore si gaar ah loo wadaagay.",
    actionSteps: [
      "Ixtiraam xuduudaha dijitaalka—marnaba ha gudbin hana tusin sawirrada gaarka ah ee dadka kale.",
      "Isla markiiba soo sheeg wadaagidda oggolaansho la'aanta ah si looga saaro loona qaado tallaabo sharci.",
    ],
    question: "Haddii qof lammaane la wadaagay sawir gaar ah, taasi ma siisaa oggolaansho lagu gudbiyo?",
    options: [
      "Maya—oggolaansho si gaar ah loo wadaagay marnaba ma aha oggolaansho lagu gudbiyo ama lagu soo dhigo",
      "Haa, ka dib kala-tagga",
      "Haa, sheekooyinka kooxeed ee gaarka ah",
    ],
    correctIndex: 0,
    explanation:
      "Gudbinta sawirrada gaarka ah oggolaansho la'aan waa xadgudub galmo oo sawir ku salaysan.",
  }),
  "adult-unmarried-18": adultOverlay({
    moduleTitle: "Qaybta 4: Badqabka dijitaalka",
    moduleTag: "Qaybta 4",
    title: "Sawirrada galmada iyo rajooyinka caafimaadka leh",
    shortDescription:
      "Cashar aan muuqaal cad ahayn oo ku saabsan ixtiraam, oggolaansho iyo helista caawimaad.",
    storyBody:
      "Warbaahinta dadka waaweyni waxay inta badan muujisaa jidh aan dhab ahayn, gardarro, iyo wada-hadal la'aan. Dhowaanshaha caafimaadka qaba ee dadka waaweyni wuxuu ku dhisan yahay ixtiraam wadaag ah, oggolaansho cad oo joogto ah, iyo wada-hadal furan—taageerana waa la heli karaa haddii caadooyinka warbaahintu dhibaato keenaan.",
    keyTakeaway:
      "Furaha Fayoobaanta: Dhowaanshaha dhabta ahi wuxuu u baahan yahay oggolaansho iyo ixtiraam; la-taliyayaasha (8335) waxay bixiyaan taageero qarsoodi ah.",
    actionSteps: [
      "Kala saar khiyaaliga warbaahinta ganacsiga iyo dhowaanshaha ixtiraamka leh ee nolosha dhabta ah.",
      "Raadi la-talin qarsoodi ah haddii isticmaalka warbaahintu saameeyo xiriirrada ama fayoobaanta.",
    ],
    question: "Maxaa kala saara dhowaanshaha caafimaadka qaba ee dadka waaweyn iyo sawirrada galmada ee ganacsiga?",
    options: [
      "Ixtiraam wadaag ah, oggolaansho joogto ah, iyo wada-hadal daacad ah",
      "Wada-hadal la'aan",
      "Qasab ama gardarro",
    ],
    correctIndex: 0,
    explanation:
      "Xiriirrada caafimaadka qaba waxay ku xidhan yihiin ixtiraam, wada-hadal, iyo oggolaansho wadaag ah.",
  }),
  "adult-unmarried-19": adultOverlay({
    moduleTitle: "Qaybta 5: Cadaalad, taageero iyo noqoshada la-shaqeeye",
    moduleTag: "Qaybta 5",
    title: "Weerar ka dib",
    shortDescription:
      "Badqab ahow; si dhaqso leh u hel daryeel caafimaad (daaweyn qaar waxay ugu fiican yihiin 72 saacadood gudahood); ilaali caddeynta; soo sheeg. Doorashadu waa tan qofka dhibbanaha; wax ka mid ah khaladkiisa/khaladkeeda ma aha.",
    storyBody:
      "Weerar ka dib, badqabka iyo caafimaadka ayaa ugu horreeya: tag meel ammaan ah, booqo Xarunta Hal-Joogsi ee isbitaalka sida ugu dhakhsaha badan (72 saacadood gudahood si aad u hesho PEP/daryeel degdeg ah), ilaali caddeynta haddii aad ka fikirayso inaad soo sheegto, ogowna in dhibbanuhu doorto tallaabooyinka xiga.",
    keyTakeaway:
      "Furaha Sharciga: Dhibbanayaashu waxay xaq u leeyihiin daryeel caafimaad oo qarsoodi ah, dukumiinti baaris sharci (forensic), iyo doorasho dhibbanaha ku salaysan.",
    actionSteps: [
      "Tag meel badqab leh oo raadi daryeel caafimaad Xarunta Hal-Joogsi 72 saacadood gudahood.",
      "Xasuusnow: wax ka mid ah khaladkaaga ma aha, adigaana dooranaya sida loo sii wado.",
    ],
    question: "Maxay raadinta daryeelka caafimaadka 72 saacadood gudahood weerar ka dib muhiim u tahay?",
    options: [
      "Daaweynka ka-hortagga (sida PEP) wuxuu ugu fiican yahay 72 saacadood gudahood daryeel/caddeynna waa la bixin karaa",
      "Isbitaalladu waxay daweeyaan dadka 1 bil ka dib oo keliya",
      "Waxay ku qasbaysaa dhibbanaha inuu isla markiiba maxkamad tago",
    ],
    correctIndex: 0,
    explanation:
      "Daryeelka caafimaadka ee wakhtigiisa ah wuxuu ilaaliyaa caafimaadka wuxuuna u ilaaliyaa ikhtiyaarrada dhibbanaha.",
  }),
  "adult-unmarried-20": adultOverlay({
    moduleTitle: "Qaybta 5: Cadaalad, taageero iyo noqoshada la-shaqeeye",
    moduleTag: "Qaybta 5",
    title: "Noqo la-shaqeeye",
    shortDescription:
      "Dareenka rid (Distract), u dhiib kale (Delegate), dib u dhig (Delay); saaxiib la taageer cadaadis la'aan, kooxda asxaabta bilow.",
    storyBody:
      "Makhaayadda campus-ka, dadka goobta jooga waxay ogaadaan qof gees ku xiraya arday aan raaxo qabin. Iyagoo adeegsanaya 4-ta D (Direct, Distract, Delegate, Delay), waxay si deggan u soo farageliyaan iyagoo weydiinaya tilmaan, ka dibna waxay hubiyaan ardayga cadaadis la'aan.",
    keyTakeaway:
      "Furaha Bulshada: Faragelinta badqabka ah ee goobjoogaha iyo kooxaha la-shaqeeyayaasha asxaabtu waxay ka hortagaan waxyeellada ka hor intaysan sii kordhin.",
    actionSteps: [
      "Si badqab leh u isticmaal Distract, Delegate, Delay, ama Direct marka aad aragto dhibaato.",
      "Taageer asxaabtaada cadaadis la'aan oo la wadaag buugaagta caawimaadda maxalliga ah ee la xaqiijiyay.",
    ],
    question: "Farsamadee goobjooge ah ayaa joojisa dhibaatada iyadoo aan khatarta jidhka sii kordhin?",
    options: [
      "Dareenka rid (tusaale, weydii su'aal) ama U dhiib (u sheeg amniga/shaqaalaha) oo si badqab leh u hubi",
      "Iska dhego-tir xaaladda gabi ahaanba",
      "Bilow dagaal jidhka ah",
    ],
    correctIndex: 0,
    explanation:
      "Dareen-rididda, u-dhiibidda, iyo taageeridda si badqab leh waxay ilaaliyaan qof walba oo ku lug leh.",
  }),

  // =========================================================================
  // Dadka waaweyn 18+ ee guursaday: Guurka iyo qoyska (20)
  // =========================================================================
  "adult-married-1": adultOverlay({
    moduleTitle: "Qaybta 1: Guur caafimaad qaba iyo sinnaan",
    moduleTag: "Qaybta 1",
    title: "Sidee u eg yahay guur caafimaad qaba",
    shortDescription: "Ixtiraam, wada-hadal iyo go'aanno wadajir ah.",
    storyBody:
      "Guri ixtiraam leh dhexdiisa, lammaanuhu way is dhegaystaan, waxay si wadajir ah uga wadahadlaan miisaaniyadda guriga iyo waxbarashada carruurta, waxayna xalliyaan khilaafaadka iyadoo aan cabsi, cay, ama rabshad jirin.",
    keyTakeaway:
      "Mabda'a Muhiimka ah: Guur adag oo ixtiraama diinta iyo qoyska wuxuu ku dhisan yahay sharaf, badqab, iyo daryeel wadaag ah.",
    actionSteps: [
      "Ku tababbaro dhegaysi deggan oo ixtiraam leh inta lagu jiro go'aannada guriga.",
      "Xasuusnow in rabshaddu aysan marnaba ahayn arrin gaar ah ama calaamad xoog.",
    ],
    question: "Waa maxay aasaaska guur caafimaad qaba?",
    options: [
      "Ixtiraam wadaag ah, wada-hadal daacad ah, iyo go'aan-qaadasho wadajir ah",
      "Hal lammaane oo wax walba ku xakameeya cabsi",
      "Qarinta dhibaatooyinka xitaa marka qof dhaawacmo",
    ],
    correctIndex: 0,
    explanation:
      "Guurarka caafimaadka qaba waxay ku kobcaan ixtiraamka, wada-hadalka, iyo go'aannada wadajirka ah.",
  }),
  "adult-married-2": adultOverlay({
    moduleTitle: "Qaybta 1: Guur caafimaad qaba iyo sinnaan",
    moduleTag: "Qaybta 1",
    title: "Lammaane siman",
    shortDescription: "Distoorka iyo Xeerka Qoyska waxay lammaanaha u arkaan siman.",
    storyBody:
      "Dastuurka Itoobiya (Qodobka 35) iyo Xeerka Qoyska ee La Cusboonaysiiyay waxay xaqiijinayaan in ninka iyo naagtu leeyihiin xuquuq siman oo guurka ah, mas'uuliyad waalidnimo oo la wadaago, iyo maamul wadajir ah oo hantida guud.",
    keyTakeaway:
      "Furaha Sharciga: Dastuurka FDRE Qodobka 35 & Xeerka Qoyska ee La Cusboonaysiiyay waxay dammaanad qaadayaan xuquuq siman iyo sharaf labada lammaane.",
    actionSteps: [
      "Ixtiraam iskaashiga siman ee shaqada guriga, dakhliga, iyo waalidnimada.",
      "La tasho EWLA (7711) ama caawimaadda sharciga wixii su'aalo ah oo ku saabsan sharciga qoyska.",
    ],
    question: "Sidee bay Dastuurka Itoobiya iyo Xeerka Qoysku u arkaan lammaanaha?",
    options: [
      "Sidii lammaane siman oo leh xuquuq iyo mas'uuliyado siman",
      "Hal lammaane ayaa iska leh kan kale",
      "Hal lammaane oo keliya ayaa leh xuquuq sharci",
    ],
    correctIndex: 0,
    explanation:
      "Dastuurka iyo Xeerka Qoysku labaduba waxay lammaanaha ula dhaqmaan sidii lammaane siman.",
  }),
  "adult-married-3": adultOverlay({
    moduleTitle: "Qaybta 1: Guur caafimaad qaba iyo sinnaan",
    moduleTag: "Qaybta 1",
    title: "Oggolaansho iyo dhowaansho guurka dhexdiisa",
    shortDescription:
      "Waxay ku salaysan tahay wada-hadal iyo daryeel. Qareen ayaa waa inuu xaqiijiyaa sida Xeerka Ciqaabtu u arko.",
    storyBody:
      "Dhowaanshaha guurku waa inuu keenaa is-faham, daryeel wadaag ah, iyo fayoobaan—marnaba cabsi, xanuun, ama xoog ma aha. Lammaanuhu waxay si furan uga wadahadlaan caafimaadka, daalka, iyo diyaargarowga.",
    keyTakeaway:
      "Furaha Sharciga & Caafimaadka: Ixtiraamka wadaagga ah iyo fayoobaantu waxay hagaan dhowaanshaha; la tasho qareen aqoon leh qodobbada gaarka ah ee Xeerka Ciqaabta.",
    actionSteps: [
      "Ixtiraam caafimaadka, nasashada, iyo dareenka lammaanahaaga iyadoo aan cadaadis jirin.",
      "Raadi la-talin lammaane oo taageero leh ama talo sharci haddii qasab dhaco.",
    ],
    question: "Maxaa habboon inuu hago dhowaanshaha guur caafimaad qaba dhexdiisa?",
    options: [
      "Wada-hadal furan, daryeel wadaag ah, iyo fayoobaanta labada lammaane",
      "Xoog ama hanjabaad",
      "Iska dhego-tiridda xanuunka ama diidmada lammaanaha",
    ],
    correctIndex: 0,
    explanation:
      "Ixtiraamka, wada-hadalka, iyo fayoobaantu waxay ilaaliyaan labada lammaane.",
  }),
  "adult-married-4": adultOverlay({
    moduleTitle: "Qaybta 1: Guur caafimaad qaba iyo sinnaan",
    moduleTag: "Qaybta 1",
    title: "Doorarka iyo khuraafaadka",
    shortDescription:
      "«Naag wanaagsan way dulqaadataa» iyo «nin dhab ah waa madaxa» waa khuraafaad.",
    storyBody:
      "Maahmaahyada bulshada sida «naag wanaagsan wax walba way u adkaysataa» ama «nin dhab ahi waa inuu cabsi ku xukumaa» waxay qoysaska ku xidhaan aamusnaan iyo waxyeello. Hoggaanka dhabta ah ee qoysku wuxuu ka dhigan yahay naxariis, cadaalad, iyo is-ilaalin.",
    keyTakeaway:
      "Mabda'a Muhiimka ah: Fikradaha khaldan ee waxyeellada leh marnaba ma cudurdaaraan xadgudubka; rabshaddu marnaba ma ahan mid la aqbali karo.",
    actionSteps: [
      "Ka hor tag hadallada u sheegaya lammaanaha inay si aamusnaan ah ugu dulqaataan rabshadda.",
      "U noqo tusaale iskaashi ixtiraam leh oo la wadaago carruurta iyo deriska.",
    ],
    question: "Maxay odhaahda «naag wanaagsan waxay u adkaysataa rabshadda si aamusnaan ah» waxyeello u leedahay?",
    options: [
      "Waxay aamusiisaa dhibbanayaasha waxayna cudurdaar u noqotaa xadgudubka halkii ay dhiirrigelin lahayd badqabka iyo ixtiraamka",
      "Waxay xoojisaa caafimaadka qoyska",
      "Sharciga ayaa faraya",
    ],
    correctIndex: 0,
    explanation:
      "Qofna ma aha inuu u adkaysto rabshadda; badqabka iyo ixtiraamku waxay ku habboon yihiin guri kasta.",
  }),
  "adult-married-5": adultOverlay({
    moduleTitle: "Qaybta 1: Guur caafimaad qaba iyo sinnaan",
    moduleTag: "Qaybta 1",
    title: "Guurka da'da yar iyo guurka khasabka ah",
    shortDescription:
      "Xeerka Qoyska wuxuu da'da ugu yar ee guurka dejiyay 18; guurkuna wuxuu u baahan yahay oggolaansho xor ah.",
    storyBody:
      "Waalidiintu waxay ka wadahadlaan sida sugitaanka ilaa ugu yaraan 18 jir iyo hubinta oggolaanshaha xorta ahi u ilaaliyaan caafimaadka gabdhahooda, waxbarashadooda, iyo xasilloonida guurka mustaqbalka.",
    keyTakeaway:
      "Furaha Sharciga: Xeerka Qoyska ee La Cusboonaysiiyay Qodobka 7 wuxuu da'da ugu yar ee guurka ka dhigayaa 18 wuxuuna shardi uga dhigayaa oggolaansho xor ah oo buuxa.",
    actionSteps: [
      "Taageer gabdhaha iyo wiilasha inay dugsiga ku sii jiraan ilaa qaan-gaarka (18+).",
      "U soo sheeg qorshayaasha guurka khasabka ah ama kan carruurta maamulka deegaanka ama EWLA (7711).",
    ],
    question: "Maxaa uu Xeerka Qoyska ee La Cusboonaysiiyay ee Itoobiya uga baahan yahay guurka?",
    options: [
      "Da'da ugu yar ee 18 iyo oggolaansho xor ah oo buuxa oo labada qof ah",
      "Guur da' kasta haddii waalidiintu oggolaadaan",
      "Oggolaansho looma baahna",
    ],
    correctIndex: 0,
    explanation:
      "Guurka ka yar 18 ama bilaa oggolaansho xor ah wuxuu jabiyaa sharciga Itoobiya.",
  }),
  "adult-married-6": adultOverlay({
    moduleTitle: "Qaybta 2: Aqoonsiga xadgudubka guriga",
    moduleTag: "Qaybta 2",
    title: "Dhammaan noocyada dhibaatada",
    shortDescription: "Rabshad jidh, galmo, dareen, dhaqaale iyo dijitaal ah.",
    storyBody:
      "Xadgudubka gurigu ma aha garaacis oo keliya—waxaa ku jira dhowaansho khasab ah, ceebayn joogto ah, qaadashada dakhliga lammaanaha ama lacagta cunnada, iyo la socodka ama hanjabaadda taleefanka.",
    keyTakeaway:
      "Furaha Sharciga: Xeerka Ciqaabta Qodobka 564 wuxuu ciqaabaa rabshadda u dhexeysa lammaanaha; noocyo badan oo xadgudub ahi waxay keenaan waxyeello culus.",
    actionSteps: [
      "Aqoonso dhammaan 5-ta nooc ee xadgudubka guriga.",
      "Si qarsoodi ah ula xidhiidh khadadka caawimaadda (911, 7711, 8335) marka xadgudub dhaco.",
    ],
    question: "Kuwee ka mid ah kuwan ayaa noqon kara noocyada xadgudubka guriga?",
    options: [
      "Xadgudub jidh, galmo, dareen, dhaqaale, iyo mid dijitaal ah",
      "Kaliya garaacis jidh oo nabar ka taga",
      "Kaliya doodo ku saabsan shaqada guriga",
    ],
    correctIndex: 0,
    explanation:
      "Xadgudubku wuxuu ka kooban yahay waxyeellada jidhka, galmada, dareenka, dhaqaalaha, iyo dijitaalka.",
  }),
  "adult-married-7": adultOverlay({
    moduleTitle: "Qaybta 2: Aqoonsiga xadgudubka guriga",
    moduleTag: "Qaybta 2",
    title: "Dhibaato dareen",
    shortDescription: "Caytan, hanjabaad, ceebeyn, go'doomin iyo masayr loo adeegsado xakamayn.",
    storyBody:
      "Lammaane ayaa si joogto ah loogu jeesjeesaa qaraabada hortooda, looga mamnuucaa booqashada waalidka, loona hanjabaa mar kasta oo uu hadlo. Xadgudubka dareenku wuxuu dhaawacaa kalsoonida wuxuuna ka go'doomiyaa dhibbanayaasha caawimaadda.",
    keyTakeaway:
      "Furaha Fayoobaanta & Badqabka: Ceebaynta joogtada ah, hanjabaaduhu, iyo go'doomintu waa xakamayn xadgudub leh.",
    actionSteps: [
      "Ku xidhnow qoyska la aamini karo, asxaabta, ama caawiyayaasha bulshada.",
      "Wac Khadka Caafimaadka Maskaxda 8335 ama raadi taageero la-talin oo la aamini karo.",
    ],
    question: "Sidee buu xadgudubka dareenku uga shaqeeyaa qoyska dhexdiisa?",
    options: [
      "Iyadoo loo marayo cay, hanjabaad, ceebayn, go'doomin, iyo masayr xakamayn ah",
      "Iyadoo loo marayo dhiirrigelin naxariis leh",
      "Iyadoo loo marayo khilaaf ixtiraam leh",
    ],
    correctIndex: 0,
    explanation:
      "Xadgudubka dareenku wuxuu adeegsadaa cabsi, ceeb, iyo go'doomin si uu u xakameeyo lammaanaha.",
  }),
  "adult-married-8": adultOverlay({
    moduleTitle: "Qaybta 2: Aqoonsiga xadgudubka guriga",
    moduleTag: "Qaybta 2",
    title: "Dhibaato dhaqaale",
    shortDescription:
      "Xakamaynta lacagta, qaadashada mushaharka, ka joojinta shaqada ama ka tagidda qoyska taageero la'aan. Xuquuqda hantida iyo nafaqada qareen ayaa waa inuu xaqiijiyaa.",
    storyBody:
      "Lammaane ayaa bil kasta qaata mushaharka lammaanihiisa, ka mamnuuca inuu shaqeeyo ama ganacsado, oo ka haysta lacagta cunnada iyo dawada carruurta. Xakamaynta lacagta si qof loo xidho waa xadgudub dhaqaale.",
    keyTakeaway:
      "Furaha Sharciga: Lammaanuhu waxay wadaagaan xuquuqda hantida guud ee guurka iyo nafaqada qoyska ee hoos timaada Xeerka Qoyska (faahfaahinta la xaqiiji caawimaadda sharciga).",
    actionSteps: [
      "Ku hay nuqullada dukumiintiyada guurka, dhulka, bangiga, iyo dakhliga meel ammaan ah.",
      "La tasho EWLA (7711) ama maxkamadaha qoyska ee deegaanka xuquuqda hantida iyo nafaqada.",
    ],
    question: "Waa maxay tusaale xadgudub dhaqaale ah?",
    options: [
      "Qaadashada mushaharka lammaanaha, ka joojinta shaqada, ama haynta taageerada",
      "Si wadajir ah u qorshaynta kharashka guriga",
      "Si wadajir ah u kaydinta kharashka dugsiga carruurta",
    ],
    correctIndex: 0,
    explanation:
      "Adeegsiga xakamaynta lacagta ama hantida si lammaanaha loo xidho ama loo diido waa xadgudub dhaqaale.",
  }),
  "adult-married-9": adultOverlay({
    moduleTitle: "Qaybta 2: Aqoonsiga xadgudubka guriga",
    moduleTag: "Qaybta 2",
    title: "Rabshad marka lammaanuhu cabbo ama qaad calaasho",
    shortDescription:
      "Walxuhu waxay xumeyn karaan dhibaatada laakiin ma cudurdaar yihiin. Qorshayaal badqab iyo daaweyn.",
    storyBody:
      "Mar kasta oo lammaane xilli dambe soo noqdo ka dib cabbid badan ama qaad, dooduhu waxay isu beddelaan rabshad. Walxuhu way sii xumeyn karaan cadhada iyo khatarta, laakiin marnaba ma cudurdaaraan rabshadda—qorshaynta badqabka iyo daaweyntu waa lama huraan.",
    keyTakeaway:
      "Furaha Sharciga: Sakhraannimadu ma cudurdaarto rabshadda guriga ee sharciga Itoobiya hoostiisa.",
    actionSteps: [
      "Diyaari qorshe badqab (qol ammaan ah, calaamad deris, dukumiintiyo, lacag degdeg ah).",
      "Dhiirrigeli daaweynta iyadoo marka hore la mudnaan siinayo badqabka qoyska.",
    ],
    question: "Isticmaalka khamriga ama qaadku ma cudurdaaraan rabshadda guriga?",
    options: [
      "Maya—walxuhu way sii xumeyn karaan xadgudubka, laakiin marnaba ma cudurdaaraan",
      "Haa, haddii qofku ilaawo subaxda dambe",
      "Kaliya haddii ay dhacdo dhammaadka toddobaadka",
    ],
    correctIndex: 0,
    explanation:
      "Rabshadda marnaba ma cudurdaarto khamriga ama qaadku; badqabka ayaa ugu horreeya.",
  }),
  "adult-married-10": adultOverlay({
    moduleTitle: "Qaybta 2: Aqoonsiga xadgudubka guriga",
    moduleTag: "Qaybta 2",
    title: "Marka ragga la dhibaateeyo",
    shortDescription: "Yaraynta ceebta iyo muujinta meesha caawimaadda laga helo.",
    storyBody:
      "Nin guursaday wuxuu guriga ku wajaha weerarro jidh oo soo noqnoqda iyo ceebayn laakiin wuu aamusaa xishood dartiis. Yaraynta ceebta waxay ka caawisaa ragga inay raadsadaan la-talin, badqab heshiisiin, iyo ilaalin sharci.",
    keyTakeaway:
      "Furaha Taageerada: Sharciyada rabshadda guriga, la-talinta (8335), iyo ilaalinta booliisku waxay khuseeyaan ragga iyo haweenka labadaba.",
    actionSteps: [
      "Bilaa ceeb ula hadal la-taliye la aamini karo, oday, ama khadka caawimaadda 8335.",
      "Diiwaangeli dhaawacyada ama hanjabaadaha oo raadi caawimaad caafimaad/booliis haddii loo baahdo.",
    ],
    question: "Xaggee bay ragga uu saameeyay xadgudubka gurigu ka heli karaan caawimaad?",
    options: [
      "La-taliyayaasha (8335), xarumaha caafimaadka, waaxyaha ilaalinta booliiska, iyo caawimaadda sharciga",
      "Meelna, raggu waa inay aamusaan",
      "Kaliya iyagoo dib ula dagaallamaya",
    ],
    correctIndex: 0,
    explanation:
      "Taageerada, la-talinta, iyo ilaalinta sharciga waxaa heli kara dhammaan dhibbanayaasha.",
  }),
  "adult-married-11": adultOverlay({
    moduleTitle: "Qaybta 3: Qoyska, bulshada iyo dhaqanka",
    moduleTag: "Qaybta 3",
    title: "Qaraabada lammaanaha iyo qoyska ballaaran",
    shortDescription: "Marka talada qoysku noqoto xakamayn.",
    storyBody:
      "Talada qoyska ballaaran waxay noqon kartaa mid taageero leh, laakiin marka qaraabada lammaanuhu ku cadaadiyaan lammaane inuu aqbalo xadgudub, qaataan mushahar, ama go'doomiyaan lammaane, xuduudaha caafimaadka qaba ayaa ilaaliya guurka.",
    keyTakeaway:
      "Mabda'a Muhiimka ah: Ixtiraamka odayaasha macnaheedu ma aha aqbalaadda xadgudubka ama luminta xuquuqdaada sharciga ah ee lammaane ahaan.",
    actionSteps: [
      "Ka wadahadla xuduudo cad oo ixtiraam leh lammaane ahaan.",
      "Raadi taageero dhexdhexaad ah haddii cadaadiska qoyska ballaaran uu keeno waxyeello.",
    ],
    question: "Goorma ayay ku lug lahaanshaha qoyska ballaaran noqotaa waxyeello?",
    options: [
      "Marka ay isu beddesho xakamayn, go'doomin, ama ku cadaadinta lammaane inuu aqbalo xadgudub",
      "Marka odayaashu bixiyaan caawimaad naxariis leh oo xannaanada carruurta ah",
      "Marka qoysku si wadajir ah ugu dabaaldego ciidaha",
    ],
    correctIndex: 0,
    explanation:
      "Qoyska taageerada lihi wuxuu ixtiraamaa xuduudaha mana cudurdaaro xadgudubka.",
  }),
  "adult-married-12": adultOverlay({
    moduleTitle: "Qaybta 3: Qoyska, bulshada iyo dhaqanka",
    moduleTag: "Qaybta 3",
    title: "Meher, hadiyado iyo hanti",
    shortDescription:
      "Xuquuqda hantida iyo dhaxalka haweenka guursaday iyo carmallada (waa in la xaqiijiyaa).",
    storyBody:
      "Qoysaska qaarkood waxay si been ah u sheegtaan in meherku ka dhigan yahay in xaasku aysan xaq u lahayn inay ka tagto guri xadgudub leh ama ay dhaxasho hanti. Sharciga Itoobiya wuxuu ilaaliyaa xuquuqda siman ee hantida iyo dhaxalka haweenka.",
    keyTakeaway:
      "Furaha Sharciga: Dastuurka Qodobka 35 wuxuu haweenka u dammaanad qaadayaa xuquuq siman oo ay ku helaan, ku maamulaan, ku xakameeyaan, kuna dhaxlaan hanti (faahfaahinta la xaqiiji caawimaadda sharciga).",
    actionSteps: [
      "Ogow in meherka ama hadiyaduhu aysan marnaba bixin lahaanshaha qof.",
      "La tasho EWLA (7711) ama maxkamadaha qoyska hantida guurka iyo dhaxalka.",
    ],
    question: "Bixinta meher ama hadiyado ma meesha ka saartaa xuquuqda hantida ama badqabka xaaska?",
    options: [
      "Maya—haweenku waxay leeyihiin xuquuq dastuuri ah oo siman oo badqab, hanti, iyo dhaxal ah",
      "Haa, way lumisaa dhammaan xuquuqda sharciga",
      "Carmallada oo keliya ayaa xuquuq leh",
    ],
    correctIndex: 0,
    explanation:
      "Hadiyadaha dhaqanku marnaba ma tirtiraan xuquuqda dastuuriga ah ee badqabka iyo hantida.",
  }),
  "adult-married-13": adultOverlay({
    moduleTitle: "Qaybta 3: Qoyska, bulshada iyo dhaqanka",
    moduleTag: "Qaybta 3",
    title: "Dhowr-xaasnimo iyo guur labaad",
    shortDescription: "Waxa Xeerka Qoysku sheego, iyo xuquuqda xaasaska iyo caruurta.",
    storyBody:
      "Qoysasku waxay bartaan waxa Xeerka Qoyska ee La Cusboonaysiiyay ee Itoobiya ka sheego guurka labaad/dhowr-xaasnimada, iyo sida xaasaska iyo carruurtu ugu sii lahaadaan xaq nafaqo, taageero, iyo ilaalin sharci.",
    keyTakeaway:
      "Furaha Sharciga: Xeerka Qoyska ee La Cusboonaysiiyay wuxuu wax ka qabtaa ansaxnimada guurka isagoo ilaalinaya xuquuqda taageerada carruurta iyo lammaanaha (la xaqiiji qareen).",
    actionSteps: [
      "Si rasmi ah u diiwaangeli guurarka iyo diiwaannada dhalashada carruurta.",
      "Raadi hagitaan sharci oo bilaash ah (7711) oo ku saabsan xuquuqda nafaqada lammaanaha iyo ilmaha.",
    ],
    question: "Iyadoon loo eegin khilaafaadka guurka, xuquuqdee ayay carruurtu mar walba haystaan?",
    options: [
      "Xaqa daryeelka, nafaqada, waxbarashada, iyo ilaalinta",
      "Carruurtu waxay lumiyaan xuquuqdooda khilaafaadka dhexdiisa",
      "Hal ilmo oo keliya ayaa xuquuq leh",
    ],
    correctIndex: 0,
    explanation:
      "Dhammaan carruurtu waxay haystaan xuquuq buuxda oo daryeel, nafaqo, iyo ilaalin ah.",
  }),
  "adult-married-14": adultOverlay({
    moduleTitle: "Qaybta 3: Qoyska, bulshada iyo dhaqanka",
    moduleTag: "Qaybta 3",
    title: "Heshiisiinta dhaqanka iyo diinta",
    shortDescription:
      "Odayaasha iyo hogaamiyeyaasha diinta waxay caawin karaan khilaafyo badan, laakiin rabshada looma xallin karo iyada oo aan la ilaalin badqabka iyo doorashada dhibbanaha. Kiisaska waa in loo gudbiyaa booliiska marka loo baahdo.",
    storyBody:
      "Odayaasha bulshada iyo hoggaamiyeyaasha diintu waxay door ixtiraam leh ka ciyaaraan xallinta khilaafaadka maalinlaha ah. Si kastaba ha ahaatee, marka rabshad jidh ama galmo dhacdo, heshiisiintu marnaba ma aha inay aamusiiso dhibbanaha ama ay xannibto u-gudbinta booliiska.",
    keyTakeaway:
      "Furaha Badqabka: Dambiyada rabshadda waa in loo gudbiyaa booliiska iyo adeegyada daryeelka; heshiisiintu marnaba ma aha inay wax u dhinto badqabka dhibbanaha.",
    actionSteps: [
      "Hubi in wada-hadal kasta oo bulsho uu mudnaanta siiyo badqabka iyo doorashada dhibbanaha.",
      "U gudbi rabshadda socota ama hanjabaadaha culus booliiska (911) iyo Xarumaha Hal-Joogsi.",
    ],
    question: "Sidee bay odayaasha iyo hoggaamiyeyaasha diintu u maamuli karaan kiisaska ku lug leh rabshad jidh ama galmo?",
    options: [
      "Mudnaan sii badqabka iyo doorashada dhibbanaha, oo u gudbi rabshadda dambiga ah booliiska/daryeelka",
      "Ku qasab dhibbanaha inuu aamuso si loo ilaaliyo sumcadda",
      "Diid in qofna la xidhiidho booliiska",
    ],
    correctIndex: 0,
    explanation:
      "Heshiisiinta nabadeed marnaba ma beddesho badqabka ama cadaaladda marka rabshad dhacdo.",
  }),
  "adult-married-15": adultOverlay({
    moduleTitle: "Qaybta 3: Qoyska, bulshada iyo dhaqanka",
    moduleTag: "Qaybta 3",
    title: "Caadooyinka waxyeellada leh",
    shortDescription: "Ilaalinta gabdhaha FGM-ka iyo ka dhaadhicinta qaraabada.",
    storyBody:
      "Hooyo iyo aabbe waxay la shaqeeyaan shaqaalaha caafimaadka ee la ixtiraamo iyo odayaasha si ay gabdhahooda uga ilaaliyaan FGM, iyagoo si deggan ugu sharraxaya qaraabada ballaaran waxyeellada caafimaad ee nolosha oo dhan iyo ciqaabaha sharciga ah.",
    keyTakeaway:
      "Furaha Sharciga: FGM iyo caadooyinka waxyeellada leh waxaa dambi ka dhigaya Xeerka Ciqaabta Itoobiya.",
    actionSteps: [
      "Adkayso si aad gabdhahaaga uga ilaaliso FGM iyo guurka da'da yar.",
      "Ka qayb-geli shaqaalaha caafimaadka iyo odayaasha taageerada leh si aad qaraabada u qanciso.",
    ],
    question: "Sidee bay waalidiintu gabdhahooda uga ilaalin karaan FGM?",
    options: [
      "Diid caadada, soo xigo ilaalinta caafimaadka iyo sharciga, oo ka qayb-geli shaqaalaha caafimaadka/odayaasha taageerada leh",
      "Si qarsoodi ah u raac cadaadiska qaraabada",
      "Sug ilaa ay goori goor tahay",
    ],
    correctIndex: 0,
    explanation:
      "Waalidiinta, shaqaalaha caafimaadka, iyo odayaasha xog-ogaalka ahi waxay si wadajir ah u joojin karaan FGM.",
  }),
  "adult-married-16": adultOverlay({
    moduleTitle: "Qaybta 4: Waalidnimada iyo wanaagga caruurta",
    moduleTag: "Qaybta 4",
    title: "Sida rabshaddu u saameyso caruurta",
    shortDescription: "Caruurta rabshadda arkaa sidoo kale way dhibaatoobaan.",
    storyBody:
      "Xitaa marka carruurta laftooda aan la garaacin, aragga qaylada, hanjabaadda, ama rabshadda u dhexeysa waalidiinta waxay keentaa cabsi qoto dheer, walwal, iyo dhibaatooyin dugsiga ah. Guryaha nabadda lihi waxay carruurta ka caawiyaan inay koraan.",
    keyTakeaway:
      "Furaha Wanaagga Carruurta: U soo bandhigidda rabshadda gurigu waxay waxyeellaysaa horumarka dareenka, jidhka, iyo waxbarashada carruurta.",
    actionSteps: [
      "Ka ilaali carruurta inay arkaan khilaaf ama rabshad.",
      "Raadi la-talin (8335) ama taageero qoys haddii carruurtu u muuqdaan kuwo baqaya ama iska baxa.",
    ],
    question: "Carruurtu ma saameysaa marka ay arkaan rabshad u dhexeysa dadka waaweyn ee guriga jooga?",
    options: [
      "Haa—aragga rabshaddu wuxuu waxyeelleeyaa wanaagga iyo waxbarashada carruurta",
      "Maya, ilaa inta aan ilmaha la taaban",
      "Carruurtu si dhakhso ah ayay wax walba u illoobaan",
    ],
    correctIndex: 0,
    explanation:
      "Carruurta arka rabshaddu waxay la kulmaan waxyeello dhab ah oo dareen iyo horumar ah.",
  }),
  "adult-married-17": adultOverlay({
    moduleTitle: "Qaybta 4: Waalidnimada iyo wanaagga caruurta",
    moduleTag: "Qaybta 4",
    title: "Koriinta caruur badqab leh",
    shortDescription:
      "Barista badqabka jidhka iyo ka jawaabidda si degan marka ilmuhu sheego.",
    storyBody:
      "Waalidiintu waxay carruurta goor hore baraan xeerarka badqabka jidhka waxayna ku tababbaraan inay si deggan uga jawaabaan haddii ilmo abid shaaciyo waxyeello: «Waad ku mahadsan tahay inaad ii sheegtay. Waan ku rumaysnahay. Ma aha khaladkaaga.»",
    keyTakeaway:
      "Furaha Waalidnimada: Rumaysashada deggan iyo tallaabo ilaalin oo degdeg ah waxay carruurta ka caawiyaan inay bogsadaan oo badqabaan.",
    actionSteps: [
      "Bar carruurta xeerka nigiska iyo Goobada Kalsoonida ee 5-ta qof ah.",
      "Si deggan uga jawaab cadho ama eedayn la'aan haddii ilmo abid kuu sheego wax aan badqab ahayn.",
    ],
    question: "Sidee bay waalidku ugu jawaabi lahaayeen haddii ilmo shaaciyo taabasho aan badqab ahayn ama xadgudub?",
    options: [
      "Si deggan u dhegayso, rumayso, u xaqiiji inaysan khaladkooda ahayn, oo ilaali",
      "Canaanto ilmaha hadalka dartiis",
      "U sheeg inay aamusiyaan",
    ],
    correctIndex: 0,
    explanation:
      "Jawaab deggan oo rumaysan waxay carruurta ka caawisaa inay badqabaan oo bogsadaan.",
  }),
  "adult-married-18": adultOverlay({
    moduleTitle: "Qaybta 4: Waalidnimada iyo wanaagga caruurta",
    moduleTag: "Qaybta 4",
    title: "Waalidnimo rabshad la'aan",
    shortDescription: "Edbin wax baraysa oo aan garaacis lahayn.",
    storyBody:
      "Edbinta wanaagsani waxay dejisaa xeerar cad oo joogto ah, waxay isticmaashaa sharraxaadyo deggan, waxayna tusaale u tahay ixtiraamka—iyadoo carruurta baraysa mas'uuliyadda iyadoo aan cabsi, cay, ama ciqaab jidheed jirin.",
    keyTakeaway:
      "Furaha Xuquuqda Carruurta: Dastuurka Qodobka 36 wuxuu carruurta ka ilaaliyaa waxyeellada jidheed iyo tan hoos u dhigista.",
    actionSteps: [
      "Isticmaal xuduudo deggan, jadwal cad, iyo ammaan doorashooyinka wanaagsan.",
      "Joogso oo deg ka hor intaadan jawaabin marka aad niyad-jabto.",
    ],
    question: "Maxay diiradda saartaa waalidnimada wax ku oolka ah ee rabshad la'aanta ahi?",
    options: [
      "Xeerar cad, hagitaan deggan, iyo waxbarid bilaa garaacis ama ceebayn ah",
      "Garaacista carruurta marka la xanaaqo",
      "Inaan xeerarba la lahayn",
    ],
    correctIndex: 0,
    explanation:
      "Edbinta wanaagsani waxay carruurta wax u bartaa si badqab leh waxayna dhistaa kalsooni nolosha oo dhan ah.",
  }),
  "adult-married-19": adultOverlay({
    moduleTitle: "Qaybta 5: Helista caawimaad iyo badqab",
    moduleTag: "Qaybta 5",
    title: "Qorshaynta badqabka iyo meesha la tago",
    shortDescription:
      "Meel badqab ah, qof la aamini karo, dukumiinti, lacag, caruur iyo lambarrada degdegga ah. Ururada haweenka, waaxyaha booliiska haweenka iyo caruurta, xarumaha caafimaadka, caawimaadda sharciga, maxkamadaha iyo hoyga ammaanka (lambarrada maxalliga ah ee la xaqiijiyay waa lagu dari doonaa).",
    storyBody:
      "Qorshe badqab oo wax ku ool ahi wuxuu diyaariyaa waxyaabaha muhiimka ah iyadoo aan la ogeysiin qofka xadgudubka geysanaya: ogaanshaha meel badqab leh oo la tago, deris ama qaraabo la aamini karo, haynta nuqullada aqoonsiyada/shahaadooyinka dhalashada iyo lacagta degdegga ah, iyo kaydinta lambarrada la xaqiijiyay (911, 7711, 8335).",
    keyTakeaway:
      "Furaha Badqabka: Isticmaal Baxitaanka Degdegga ah (Quick Exit: X / Esc×2) app-kan oo hayso lambarrada booliiska deegaanka, hoyga ammaanka, caafimaadka, iyo caawimaadda sharciga ee la xaqiijiyay.",
    actionSteps: [
      "Aqoonso meel badqab leh, qof la aamini karo, oo diyaarso dukumiintiyada muhiimka ah/lacagta degdegga ah.",
      "Kaydi 911 (Booliiska), 7711 (EWLA), iyo 8335 (Caafimaadka Maskaxda) magacyo badqab leh hoostooda haddii loo baahdo.",
    ],
    question: "Maxaa habboon inuu ku jiro qorshe badqab oo wax ku ool ah oo qoyska ah?",
    options: [
      "Meel badqab ah, qof la aamini karo, dukumiintiyo/lacag muhiim ah, badqabka carruurta, iyo lambarrada degdegga ah ee la xaqiijiyay",
      "Sugitaanka ilaa dhibaato dhacdo iyadoo aan qorshe jirin",
      "Ka tagista lambarrada muhiimka ah iyagoon la xaqiijin",
    ],
    correctIndex: 0,
    explanation:
      "Qorshaynta hore waxay kaa caawisaa ilaalintaada iyo carruurtaada si dhakhso ah xaalad degdeg ah.",
  }),
  "adult-married-20": adultOverlay({
    moduleTitle: "Qaybta 5: Helista caawimaad iyo badqab",
    moduleTag: "Qaybta 5",
    title: "Furiinka, xannaanada iyo xuquuqdaada",
    shortDescription:
      "Kala tegidda, xannaanada, nafaqada iyo hantida. Taageero ayaa sidoo kale la siiyaa kuwa ku sugnaada oo doonaya in rabshadu joogsato. Go'aanku waa kan dhibbanaha; cidna lama riixi karo.",
    storyBody:
      "Haddii dhibbanuhu doorto kala-tag/furiin ama uu doorto inuu sii joogo isagoo dalbanaya in rabshaddu joogsato, caawimaadda sharciga ee bilaashka ah iyo la-talintu waxay taageeraan xuquuqdooda—xannaanada carruurta, nafaqada, iyo qaybsiga cadaaladda ah ee hantida. Dhibbanaha ayaa go'aan ka gaara.",
    keyTakeaway:
      "Furaha Sharciga: Maxkamadaha qoyska iyo EWLA (7711) waxay ilaaliyaan xannaanada, nafaqada ilmaha/lammaanaha, iyo xuquuqda hantida guurka—mar walba iyadoo ku salaysan dhibbanaha.",
    actionSteps: [
      "La tasho EWLA (7711) ama caawimaadda sharciga gobolka ka hor intaadan saxiixin waraaqo hanti ama xannaano ah.",
      "Ixtiraam xawaaraha iyo go'aanka dhibbanaha cadaadis la'aan.",
    ],
    question: "Yaa go'aan ka gaari doona tallaabooyinka xiga ee xaalad xadgudub guri—in si badqab leh loo sii joogo iyadoo taageero la helayo ama la kala tago?",
    options: [
      "Dhibbanaha ayaa go'aan ka gaara, iyadoo lagu taageerayo macluumaad buuxa oo ku saabsan badqabka, xannaanada, iyo xuquuqda",
      "Derisku waa inay ku qasbaan go'aanka",
      "Ma jirto caawimaad sharci oo ku saabsan xannaanada ama hantida",
    ],
    correctIndex: 0,
    explanation:
      "Taageerada dhibbanaha ku salaysan waxay ixtiraamtaa doorashada dhibbanaha waxayna ilaalisaa xuquuqdiisa sharciga ah.",
  }),
};
