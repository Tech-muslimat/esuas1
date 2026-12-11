import {
  buildTranslatedOverlay,
  LocaleLessonDictionary,
  TranslatedLessonSeed,
} from "../types";

type TeenSeed = Omit<
  TranslatedLessonSeed,
  | "storyTitle"
  | "learnTitle"
  | "actionLabel"
  | "activityTitle"
  | "correctPrefix"
  | "incorrectPrefix"
>;

function teenOverlay(seed: TeenSeed) {
  return buildTranslatedOverlay({
    ...seed,
    storyTitle: "Sheeko Itoobiyaan ah",
    learnTitle: "Furaha Sharciga & Kaarka Tallaabada",
    actionLabel: "Tallaabo:",
    activityTitle: "Imtixaanka Go'aanka",
    correctPrefix: "Waa sax.",
    incorrectPrefix: "Ma aha sax.",
  });
}

export const SOMALI_TEEN_LESSONS: LocaleLessonDictionary = {
  "teen-1": teenOverlay({
    moduleTitle: "Qaybta 1: Fahamka RKJ iyo oggolaanshaha",
    moduleTag: "Qaybta 1",
    title: "Waa maxay RKJ",
    shortDescription:
      "Rabshad jidh, galmo, dareen, dhaqaale iyo onlayn ah; gabdhaha iyo wiilashaba way dhibaateeyaa.",
    storyBody:
      "Naadi dugsi sare oo ku yaalla Adama, ardaydu waxay ka wadahadlayaan sida rabshada ku salaysan jinsiga (RKJ) aysan ahayn oo keliya garaacis jidh—waxay sidoo kale ka kooban tahay dhibaato galmo, ceebayn joogto ah, haynta lacagta ama kharashka dugsiga, iyo hanjabaado online ah oo ka dhan ah gabdhaha iyo wiilasha labadaba.",
    keyTakeaway:
      "Furaha Sharciga: RKJ waxay xadgudub ku tahay sharafta aasaasiga ah ee aadanaha iyo ilaalinta badqabka ee sharciga Itoobiya ee gabdhaha iyo wiilasha labadaba.",
    actionSteps: [
      "Magacow dhammaan 5-ta nooc ee xadgudubka: jidh, galmo, dareen, dhaqaale, iyo online.",
      "La xidhiidh la-taliyaha dugsiga, qof weyn oo la aamini karo, ama khadka caawimaadda 936 / 911.",
    ],
    question: "Kuwani midkee ayaa run ah oo ku saabsan rabshada ku salaysan jinsiga (RKJ)?",
    options: [
      "Waxaa ku jira xadgudub jidh, galmo, dareen, dhaqaale, iyo mid online ah oo saameeya gabdhaha iyo wiilasha",
      "Waxay ka dhigan tahay garaacis jidh oo keliya",
      "Waxay saamaysaa dadka waaweyn oo keliya",
    ],
    correctIndex: 0,
    explanation:
      "RKJ waxay leedahay noocyo badan waxayna saamayn kartaa gabdhaha iyo wiilasha labadaba.",
  }),
  "teen-2": teenOverlay({
    moduleTitle: "Qaybta 1: Fahamka RKJ iyo oggolaanshaha",
    moduleTag: "Qaybta 1",
    title: "Oggolaansho (Consent)",
    shortDescription:
      "Sheeko ku saabsan cadaadiska asxaabta xafladda. Aamusnaanta ama cabsidu weligeed ma aha «haa».",
    storyBody:
      "Kulan dhammaadka toddobaadka ah, asxaabta Robel waxay ku cadaadiyaan Rahel inay gasho qol gaar ah. Rahel way qabowdaa cabsi darteedna waxba ma tiraahdo. Oggolaansho waxay ka dhigan tahay «haa» xor ah, cad, oo xamaasad leh—aamusnaanta, cabsidu, ama cadaadisku marnaba ma aha oggolaansho.",
    keyTakeaway:
      "Furaha Sharciga: Sharciga Itoobiya hoostiisa, oggolaanshaha saxda ah waa in si xor ah loo bixiyaa iyadoo aan cabsi, qasab, ama cabsi-gelin jirin.",
    actionSteps: [
      "Mar walba u ixtiraam «Maya», labalabeyn, ama aamusnaan sidii calaamad joojin ah.",
      "Garab istaag asxaabta wajahaya cadaadiska asxaabta oo wadaaga ka bixitaanka meelaha aan ammaanka ahayn.",
    ],
    question: "Haddii qof aamuso sababtoo ah wuu baqayaa ama waa la cadaadiyay, taasi ma oggolaansho baa?",
    options: [
      "Maya—aamusnaanta ama cabsidu marnaba ma aha «haa»",
      "Haa, haddii aysan cod dheer ku oran maya",
      "Haa, marka xaflad la joogo",
    ],
    correctIndex: 0,
    explanation:
      "Oggolaanshuhu waa mid xor ah, cad, oo ikhtiyaari ah; aamusnaanta ama cabsidu marnaba ma aha oggolaansho.",
  }),
  "teen-3": teenOverlay({
    moduleTitle: "Qaybta 1: Fahamka RKJ iyo oggolaanshaha",
    moduleTag: "Qaybta 1",
    title: "Xiriiro caafimaad qaba iyo kuwo aan caafimaad qabin",
    shortDescription:
      "Calaamadaha digniinta ee xiriir xakameynaya. Xakamaynta aan garaacis lahayn xitaa waa rabshad.",
    storyBody:
      "Bereket wuxuu maalin walba baaraa taleefanka Mekdes, wuxuu u sheegaa inaysan la hadli karin ardayda fasalka, wuuna xanaaqaa haddii ay booqato ina adeerkeed. Xitaa iyadoo aan garaacis jirin, xakamaynta cidda qofku arko ama farriinta u diro waa xadgudub dareen.",
    keyTakeaway:
      "Furaha Sharciga: Qasabka, go'doominta, iyo cabsi-gelintu waa noocyo xadgudub ah, ma aha calaamado daryeel ama jacayl.",
    actionSteps: [
      "Iska eeg calaamadaha digniinta: baaritaanka taleefanka, go'doominta, masayrka, iyo hanjabaadda.",
      "La hadal qof weyn oo la aamini karo ama saaxiib haddii qof isku dayo inuu xakameeyo noloshaada.",
    ],
    question:
      "Baaritaanka joogtada ah ee taleefanka iyo ka go'doominta qofka asxaabtiisa ma nooc xadgudub baa?",
    options: [
      "Haa—xakamaynta iyo go'doomintu waa xadgudub xitaa iyadoo aan garaacis jirin",
      "Maya, waxay muujinaysaa jacayl xooggan uun",
      "Kaliya haddii ay ka dhacdo meel fagaare ah",
    ],
    correctIndex: 0,
    explanation:
      "Xidhiidhada caafimaadka qaba waxay ku dhisan yihiin kalsooni iyo xorriyad, marnaba xakamayn ma aha.",
  }),
  "teen-4": teenOverlay({
    moduleTitle: "Qaybta 1: Fahamka RKJ iyo oggolaanshaha",
    moduleTag: "Qaybta 1",
    title: "Awood iyo fikrado jinsi",
    shortDescription: "Khuraafaad sida «Nin dhab ah caawimaad ma weydiisto».",
    storyBody:
      "Yonatan waa lagu jeesjeesaa markuu ka hadlo in dhallinyaro ka weyn ay dhibaataysay. Khuraafaadka waxyeellada leh sida «ragga dhabta ahi aamusnaan bay ku adkaystaan» ama «gabdhuhu waa inay si aamusnaan ah u addeecaan» waxay ilaaliyaan kuwa xadgudubka geysta waxayna aamusiyaan dhibbanayaasha.",
    keyTakeaway:
      "Furaha Sharciga: Qof walba—gabdhaha iyo wiilashaba—wuxuu xaq siman u leeyahay badqab, sharaf, iyo taageero.",
    actionSteps: [
      "Ka hor tag fikradaha khaldan ee eedeeya dhibbanayaasha ama aamusiya wiilasha.",
      "Ku dhiirrigeli qof kasta oo dhibaato la kulma inuu si badqab leh u hadlo.",
    ],
    question: "Maxay khuraafadda «Nin dhab ah caawimaad ma weydiisto» waxyeello u leedahay?",
    options: [
      "Waxay ceebaysaa wiilasha la kulma xadgudubka waxayna ka hor istaagtaa inay taageero helaan",
      "Waxay ka caawisaa wiilasha inay badqabaan",
      "Waa qayb ka mid ah sharciga Itoobiya",
    ],
    correctIndex: 0,
    explanation:
      "Wiilasha iyo gabdhaha labaduba way la kulmi karaan dhibaato waxayna mudan yihiin taageero bilaa ceeb ah.",
  }),
  "teen-5": teenOverlay({
    moduleTitle: "Qaybta 2: Xuquuqdaada sharciga Itoobiya",
    moduleTag: "Qaybta 2",
    title: "Distoorka",
    shortDescription: "Xuquuqda haweenka (Qodobka 35) iyo xuquuqda caruurta (Qodobka 36).",
    storyBody:
      "Fasalka barashada madaniga ee Bahir Dar, ardaydu waxay akhriyaan Qodobka 35 iyo Qodobka 36 ee Dastuurka Itoobiya. Qodobbadaasi waxay dammaanad qaadayaan xuquuqda siman ee haweenka waxayna carruurta ka ilaaliyaan waxyeellada, dayacidda, iyo shaqada lagu dhibaataysto.",
    keyTakeaway:
      "Furaha Sharciga: Dastuurka FDRE Qodobka 35 (Xuquuqda Haweenka) & Qodobka 36 (Xuquuqda Carruurta) waxay ilaaliyaan sharafta, sinnaanta, iyo badqabka.",
    actionSteps: [
      "Ogow ilaalinta dastuuriga ah ee aad ku leedahay Qodobbada 35 iyo 36.",
      "La xidhiidh xafiisyada jinsiga ee dugsiga ama EWLA (7711) si aad u hesho hagitaan xuquuqda ah.",
    ],
    question: "Qodobbadkee Dastuurka Itoobiya ayaa ilaaliya xuquuqda haweenka iyo carruurta?",
    options: ["Qodobbada 35 iyo 36", "Qodobbada 1 iyo 2", "Xeerarka maxalliga ah oo keliya"],
    correctIndex: 0,
    explanation:
      "Qodobka 35 wuxuu daboolaa xuquuqda haweenka, Qodobka 36-na wuxuu daboolaa xuquuqda carruurta.",
  }),
  "teen-6": teenOverlay({
    moduleTitle: "Qaybta 2: Xuquuqdaada sharciga Itoobiya",
    moduleTag: "Qaybta 2",
    title: "Guurka iyo da'da",
    shortDescription:
      "Sheeko gabadh guur lagu cadaadinayo. Xeerka Qoyska wuxuu da'da ugu yar ee guurka dejiyay 18; guurkuna wuxuu u baahan yahay oggolaansho xor ah.",
    storyBody:
      "Qaraabada Tigist oo 15 jir ah waxay qorsheynayaan guur hore. Tigist waxay la hadashaa maamulaha dugsigeeda iyo sarkaal arrimaha haweenka ee deegaanka, kuwaas oo u sharraxa in guurka ka horreeya 18 jir uusan sharci ahayn.",
    keyTakeaway:
      "Furaha Sharciga: Xeerka Qoyska ee La Cusboonaysiiyay wuxuu da'da ugu yar ee guurka ka dhigayaa 18 wuxuuna shardi uga dhigayaa oggolaansho xor ah oo buuxa oo labada lammaane ka timaadda.",
    actionSteps: [
      "Xasuusnow in qof ka yar 18 jir aan sharci ahaan lagu qasbi karin guur.",
      "U soo sheeg cadaadiska guurka hore ama khasabka ah macallimiinta, booliiska (911), ama EWLA (7711).",
    ],
    question: "Xeerka Qoyska ee La Cusboonaysiiyay ee Itoobiya hoostiisa, maxaa loo baahan yahay guur sax ah?",
    options: [
      "Labada qofba waa inay ugu yaraan 18 jir yihiin oo ay bixiyaan oggolaansho xor ah oo buuxa",
      "Heshiis qoys oo keliya ayaa loo baahan yahay da'da 15",
      "Oggolaanshuhu waa ikhtiyaari",
    ],
    correctIndex: 0,
    explanation:
      "Da'da ugu yar ee sharciga ah waa 18 labada dhinacna waa inay si xor ah u oggolaadaan.",
  }),
  "teen-7": teenOverlay({
    moduleTitle: "Qaybta 2: Xuquuqdaada sharciga Itoobiya",
    moduleTag: "Qaybta 2",
    title: "Caadooyinka waxyeellada leh",
    shortDescription:
      "Afduub, gudniinka gabdhaha (FGM) iyo guur khasab ah: sababta ay dambi u yihiin iyo sida bulshooyinku u beddelayaan.",
    storyBody:
      "Hoggaamiyeyaasha dhallinyarada iyo odayaasha ku sugan Afar iyo Oromia waxay qabtaan wada-hadallo bulsho oo sharraxaya sababta gudniinka gabdhaha (FGM), afduubka, iyo guurka khasabka ahi u dhaawacaan caafimaadka iyo waxbarashada—iyo sababta sharciga Itoobiya ula dhaqmo sidii dambiyo.",
    keyTakeaway:
      "Furaha Sharciga: Xeerka Ciqaabta Itoobiya wuxuu dambi ka dhigayaa gudniinka gabdhaha (FGM), afduubka guurka, iyo guurka khasabka ah ama kan da'da yar.",
    actionSteps: [
      "Taageer wada-hadallada bulshada ee ilaaliya caafimaadka iyo waxbarashada gabdhaha.",
      "U soo sheeg hanjabaadaha FGM ama afduubka waaxyaha booliiska Haweenka & Carruurta (911) ama 936.",
    ],
    question: "Sidee sharciga Itoobiya ula dhaqmaa FGM, afduubka, iyo guurka khasabka ah?",
    options: [
      "Waa dambiyo hoos yimaada Xeerka Ciqaabta",
      "Way bannaan yihiin haddii odayaashu oggolaadaan",
      "Waa arrimo gaar ah oo aan sharci lahayn",
    ],
    correctIndex: 0,
    explanation:
      "Caadooyinka waxyeellada leh sida FGM iyo afduubku waa dambiyo ciqaab leh.",
  }),
  "teen-8": teenOverlay({
    moduleTitle: "Qaybta 2: Xuquuqdaada sharciga Itoobiya",
    moduleTag: "Qaybta 2",
    title: "Sharciga rabshadaha galmada",
    shortDescription:
      "Kufsiga iyo weerarka galmada ee ku xusan Xeerka Ciqaabta. Qofka la dhibaateeyay weligiis ma qaldana.",
    storyBody:
      "Weerar ka dib, Meron waxay ka walwashaa in dadku eedeeyaan dharkeeda ama wakhtiga maalinta. La-taliye ku sugan Xarunta Hal-Joogsi (One-Stop Center) ayaa u xaqiijisa: sharciga hoostiisa, keliya dembiilaha ayaa mas'uul ah—qofka la dhibaateeyay marnaba ma qaldana.",
    keyTakeaway:
      "Furaha Sharciga: Kufsiga iyo weerarka galmadu waa dambiyo culus oo hoos yimaada Xeerka Ciqaabta Itoobiya. Dhibbanayaashu marnaba ma qaldana.",
    actionSteps: [
      "Raadi daryeel caafimaad 72 saacadood gudahood Xarunta Hal-Joogsi ee isbitaalka dadweynaha.",
      "Marnaba ha eedayn naftaada ama dhibbane—u soo sheeg booliiska ama caawimaadda sharciga (7711).",
    ],
    question: "Marka weerar galmo dhaco, yaa mas'uul ah?",
    options: [
      "Keliya dembiilaha—qofka la dhibaateeyay marnaba ma qaldana",
      "Dhibbanaha haddii uu xilli dambe socday",
      "Labada qof si siman",
    ],
    correctIndex: 0,
    explanation:
      "Mas'uuliyaddu mar walba waxay saaran tahay dembiilaha, marnaba dhibbanaha ma aha.",
  }),
  "teen-9": teenOverlay({
    moduleTitle: "Qaybta 2: Xuquuqdaada sharciga Itoobiya",
    moduleTag: "Qaybta 2",
    title: "Rabshadaha gurigu",
    shortDescription:
      "Sababta ay dambi u tahay oo aan ahayn arrin qoys oo keliya, iyo ilaalinta jirta.",
    storyBody:
      "Marka derisku maqlaan qaylo iyo rabshad ka dhacaysa guri u dhow, qof ayaa yiraahda «ha soo faragelin, waa arrin qoys». Itoobiya gudaheeda, rabshada gurigu waa dambi, dhibbanayaashuna waxay raadsan karaan ilaalin iyo caawimaad.",
    keyTakeaway:
      "Furaha Sharciga: Xeerka Ciqaabta Qodobka 564 wuxuu ciqaabaa rabshada ka dhanka ah lammaanaha guurka ama xubin qoyska ka mid ah—waa dambi, ma aha arrin gaar ah.",
    actionSteps: [
      "Ogow in rabshada gurigu sharci-darro tahay caawimaadna la heli karo.",
      "La xidhiidh miisaska Ilaalinta Haweenka & Carruurta ee booliiska (911) ama EWLA (7711).",
    ],
    question: "Rabshada gurigu ma arrin qoys oo gaar ah baa sharciga Itoobiya hoostiisa?",
    options: [
      "Maya—waa dambi (Xeerka Ciqaabta Qodobka 564) ilaalinna way jirtaa",
      "Haa, booliisku kama caawin karo guryaha qoyska",
      "Kaliya haddii laf jabo",
    ],
    correctIndex: 0,
    explanation:
      "Rabshada gurigu waa dambi ciqaab leh dhibbanayaashuna waxay mudan yihiin ilaalin.",
  }),
  "teen-10": teenOverlay({
    moduleTitle: "Qaybta 2: Xuquuqdaada sharciga Itoobiya",
    moduleTag: "Qaybta 2",
    title: "Xuquuqda caruurta",
    shortDescription:
      "Xaqa badqabka, barashada iyo in la dhageysto, oo ay weheliso shaqada caruurta iyo dayacidda.",
    storyBody:
      "Samuel oo 14 jir ah waxaa lagu khasbaa inuu dugsiga ka baxo si uu maalinta oo dhan u qaado lebenka dhismaha. Macallinkiisu wuxuu qoyskiisa ku xidhaa taageerada bulshada si Samuel uu si badqab leh fasalka ugu soo laabto.",
    keyTakeaway:
      "Furaha Sharciga: Dastuurka Qodobka 36 wuxuu dhallinyarada ka yar 18 ka ilaaliyaa shaqada carruurta ee khatarta ah, dayacidda, iyo u diididda waxbarashada.",
    actionSteps: [
      "Aqoonso shaqada carruurta ee khatarta ah iyo dayacidda waxbarashada.",
      "Wac khadka caawimaadda carruurta 936 ama la hadal la-taliyaha dugsiga si aad caawimaad u hesho.",
    ],
    question: "Maxay Qodobka 36 ka ilaaliyaan dhallinyarada ka yar 18 jir?",
    options: [
      "Shaqada khatarta ah, dayacidda, iyo xadgudubka, iyadoo la ilaalinayo waxbarashada iyo badqabka",
      "Aadista dugsiga",
      "Ciyaarista ciyaaraha asxaabta",
    ],
    correctIndex: 0,
    explanation:
      "Carruurta iyo dhallinyaradu waxay xaq dastuuri ah u leeyihiin badqabka, waxbarashada, iyo daryeelka.",
  }),
  "teen-11": teenOverlay({
    moduleTitle: "Qaybta 3: Dugsiga iyo nolosha maalinlaha ah",
    moduleTag: "Qaybta 3",
    title: "Dhibaatada dugsiga",
    shortDescription: "U sheeg xafiiska jinsiga, la-taliye ama booliis.",
    storyBody:
      "Ardayad ku sugan Hawassa waxay la kulantaa taabasho aan la rabin iyo hanjabaado agtiisa jaranjarada dugsiga. Waxay qortaa taariikhaha, waxay soo kaxaysataa saaxiib la aamini karo, waxayna u sheegtaa xafiiska jinsiga ee dugsiga iyo la-taliyaha.",
    keyTakeaway:
      "Furaha Sharciga: Dugsiyadu waa inay bixiyaan meelo waxbarasho oo badqab leh oo ka madax bannaan dhibaato galmo ama afka ah.",
    actionSteps: [
      "Si badqab leh u diiwaangeli taariikhaha, meelaha, iyo markhaatiyaasha.",
      "U sheeg xafiiska jinsiga ee dugsiga, la-taliyaha, ama booliiska (911).",
    ],
    question: "Xaggee ayaad ka sheegi kartaa dhibaatada dugsiga?",
    options: [
      "Xafiiska jinsiga ee dugsiga, la-taliye, macallin la aamini karo, ama booliiska",
      "Meelna—ardaydu waa inay u adkaystaan",
      "Kaliya baraha bulshada ee dadweynaha",
    ],
    correctIndex: 0,
    explanation:
      "Xafiisyada jinsiga ee dugsiga, la-taliyayaasha, iyo booliisku waa kanaallo rasmi ah oo wax lagu soo sheego.",
  }),
  "teen-12": teenOverlay({
    moduleTitle: "Qaybta 3: Dugsiga iyo nolosha maalinlaha ah",
    moduleTag: "Qaybta 3",
    title: "Cabsi-gelin iyo rabshad kooxeed",
    shortDescription: "Si badqab leh u istaag: duub, u sheeg, taageer.",
    storyBody:
      "Koox arday waaweyn ah ayaa gees ku xira wiil ka yar dugsiga ka dib. Dadka goobta jooga waxay ka fogaadaan sii hurinta khatarta iyagoo u yeeraya macallin, si badqab leh u qoraya faahfaahinta, una kaxaynaya ardayga qol ammaan ah.",
    keyTakeaway:
      "Furaha Sharciga: Cabsi-gelinta kooxeed iyo weerarku waa waxyeello la ciqaabo; ficilka badqabka ah ee goobjoogaha wuxuu caawiyaa ilaalinta asxaabta.",
    actionSteps: [
      "Ha ku biirin hana sii hurin rabshadda—marka hore badqab ahow.",
      "Qor xaqiiqooyinka, u sheeg qof weyn oo la aamini karo, oo taageer ardayga la bartilmaameedsaday.",
    ],
    question: "Waa maxay habka ugu badbaadsan ee lagu caawiyo arday fasalka ah oo wajahaya cabsi-gelin kooxeed?",
    options: [
      "Naftaada badqab ka dhig, u sheeg macallin/qof weyn, diiwaangeli faahfaahinta, oo taageer ardayga",
      "Bilow dagaal ka weyn",
      "Duub si aad ugu jeesjeesto online",
    ],
    correctIndex: 0,
    explanation:
      "Ficilka badqabka ah ee goobjoogaha—duub, u sheeg, oo taageer—wuxuu caawiyaa joojinta cabsi-gelinta.",
  }),
  "teen-13": teenOverlay({
    moduleTitle: "Qaybta 3: Dugsiga iyo nolosha maalinlaha ah",
    moduleTag: "Qaybta 3",
    title: "Safar iyo shaqo badqab leh",
    shortDescription:
      "Shaqada guriga, safarka dugsiga, ka ganacsiga dadka (trafficking) iyo ku-dhaqaaqyo shaqo oo been ah.",
    storyBody:
      "Qof aan la aqoon ayaa u bandhiga Selamawit «shaqo magaalada ah oo mushahar fiican leh» haddii ay isla markiiba safarto iyadoon u sheegin waalidkeed. Eeddadeed waxay uga digtaa in dalabyada shaqo ee been abuurka ah iyo safarka degdegga ahi yihiin dabinnada caadiga ah ee ka ganacsiga dadka.",
    keyTakeaway:
      "Furaha Sharciga: Sharciga ka-hortagga ka ganacsiga dadka wuxuu mamnuucayaa qorista khiyaanada ah, shaqada guriga ee khasabka ah, iyo ka faa'iidaysiga carruurta.",
    actionSteps: [
      "La xaqiiji dalab kasta oo shaqo qoyska la aamini karo ama xafiisyada shaqada ee deegaanka.",
      "Wac Khadka Ka-hortagga Ka Ganacsiga Dadka 8797 (24/7) haddii aad shaki qabto.",
    ],
    question: "Waa maxay calaamadda digniinta weyn ee dabin ka ganacsiga dadka ama shaqo aan badqab ahayn?",
    options: [
      "Qof aan la aqoon oo kugu degdegaya inaad u safarto dalab shaqo oo sir ah oo aad u fiican si loo rumaysto",
      "Tababar shaqo oo dugsiga laga xaqiijiyay oo oggolaansho waalid iyo macallin leh",
      "Koox ku socodka dugsiga",
    ],
    correctIndex: 0,
    explanation:
      "Dalabyada shaqo ee khiyaanada ah iyo qarsoodigu waa calaamadaha digniinta caadiga ah ee ka ganacsiga dadka.",
  }),
  "teen-14": teenOverlay({
    moduleTitle: "Qaybta 3: Dugsiga iyo nolosha maalinlaha ah",
    moduleTag: "Qaybta 3",
    title: "Khamriga, daroogada iyo oggolaanshaha",
    shortDescription: "Qof sakhraansan oggolaansho ma bixin karo. Ilaali asxaabtaada.",
    storyBody:
      "Xafladda qalin-jabinta, qof ayaa khamri dheeraad ah ku dara cabitaanka saaxiibad. Asxaabtu waxay ogaadaan inay dawakhsan tahay, way ag joogaan, way diidaan in qofna kaxeeyo, waxayna wacaan walaasheed ka weyn si ay si badqab leh guriga ugu kaxayso.",
    keyTakeaway:
      "Furaha Sharciga: Qof sakhraansan, daroogaysan, ama miyir beelay sharci ahaan ma bixin karo oggolaansho.",
    actionSteps: [
      "Marnaba ha uga tagin saaxiib keligiis haddii uu sakhraansan yahay ama xanuunsanayo.",
      "Ilaali cabitaankaaga oo diyaari gaadiid badqab leh oo guriga lagu tago lala joogo dad la aamini karo.",
    ],
    question: "Qof sakhraansan ama miyir beelay ma bixin karaa oggolaansho?",
    options: [
      "Maya—qof sakhraansan ma bixin karo oggolaansho",
      "Haa, haddii ay hore u dhoollacaddeeyeen",
      "Haa, haddii ay xafladda yimaadeen",
    ],
    correctIndex: 0,
    explanation:
      "Oggolaanshuhu wuxuu u baahan yahay maskax cad oo miyir qabta. Ilaali asxaabtaada.",
  }),
  "teen-15": teenOverlay({
    moduleTitle: "Qaybta 4: Nolosha dijitaalka ah",
    moduleTag: "Qaybta 4",
    title: "Rabshada onlayn iyo hanjabaad (Blackmail)",
    shortDescription:
      "Sawirro gaar ah oo oggolaansho la'aan loo wadaagay. Kaydi caddeyn, xidh (Block), soo sheeg.",
    storyBody:
      "Dood ka dib, saaxiib hore wuxuu ku hanjabaa inuu wadaagi doono sawirka gaarka ah ee Hana haddii aysan addeecin. Hana way diiddaa inay lacag bixiso ama addeecdo—waxay sawir ka qaaddaa (screenshot) hanjabaadaha, way xidhaa akoonka, waxayna u sheegtaa hooyadeed iyo booliiska.",
    keyTakeaway:
      "Furaha Sharciga: Wadaagidda sawirrada oggolaansho la'aan iyo hanjabaadda online-ka ahi waa dambiyo hoos yimaada Bayaanka Dambiyada Kombiyuutarka iyo Xeerka Ciqaabta Itoobiya.",
    actionSteps: [
      "Ha bixin lacag hana addeecin qof ku hanjabaya—kaydi screenshots caddeyn ahaan.",
      "Xidh akoonka, u sheeg qof weyn oo la aamini karo, oo u soo sheeg waaxyaha dambiyada saybarka ee booliiska.",
    ],
    question: "Haddii qof ku hanjabo inuu wadaago sawirkaaga gaarka ah haddii aadan addeecin, maxaad samayn lahayd?",
    options: [
      "Kaydi caddeyn, xidh iyaga, u sheeg qof weyn oo la aamini karo, oo u soo sheeg booliiska",
      "U dir lacag dheeraad ah ama sawirro si ay u joojiyaan",
      "Tirtir dhammaan caddeynta oo aamus",
    ],
    correctIndex: 0,
    explanation:
      "Marnaba ha u hoggaansamin hanjabaad. Kaydi caddeyn, xidh, oo soo sheeg.",
  }),
  "teen-16": teenOverlay({
    moduleTitle: "Qaybta 4: Nolosha dijitaalka ah",
    moduleTag: "Qaybta 4",
    title: "La wadaagidda iyo khaasnimada",
    shortDescription: "Waxa aan la dhigin, dejinta khaasnimada iyo ka saarista (takedown).",
    storyBody:
      "Dawit wuxuu dib u eegaa dejinta baraha bulshada: wuxuu boggiisa u beddelaa mid gaar ah (private), wuxuu damiyaa calaamadaynta goobta (location tagging) ee u dhow dugsigiisa, wuxuuna bartaa sida loo codsado ka saarista haddii qof sawirkiisa soo dhigo oggolaansho la'aan.",
    keyTakeaway:
      "Furaha Sharciga: Adiga ayaa maamula sawirkaaga iyo xogtaada gaarka ah; madalaha iyo sharci-fulintu waxay taageeraan ka saarista waxyaabaha xadgudubka ah.",
    actionSteps: [
      "Ka dhig akoonnada kuwo gaar ah kana fogow soo dhigista labbiska dugsiga ama goobta guriga.",
      "Isticmaal qalabka warbixinta/ka saarista ee madasha haddii qof wadaago sawirkaaga oggolaansho la'aan.",
    ],
    question: "Caadadee ayaa sida ugu fiican u ilaalisa khaasnimadaada dijitaalka ah?",
    options: [
      "Isticmaalka dejinta akoonka gaarka ah iyo inaan la wadaagin goobaha guriga/dugsiga ama sawirrada gaarka ah",
      "Aqbalaadda qof kasta oo aan la aqoon oo ku soo raaca",
      "La wadaagidda eraygaaga sirta ah asxaabta",
    ],
    correctIndex: 0,
    explanation:
      "Dejinta khaasnimada ee adag iyo wadaagidda taxaddarka leh waxay yareeyaan khataraha online-ka.",
  }),
  "teen-17": teenOverlay({
    moduleTitle: "Qaybta 5: Helista cadaalad iyo taageero",
    moduleTag: "Qaybta 5",
    title: "Sida loo soo sheego",
    shortDescription:
      "Waaxda booliiska haweenka iyo caruurta, xarumaha caafimaadka, iyo sababta baaritaanka caafimaadka iyo caddaynta ay muhiim u yihiin.",
    storyBody:
      "Shaqaale caafimaad oo ku sugan Xarunta Hal-Joogsi ee Gandhi Memorial waxay sharraxaysaa in booqashada isbitaalka 72 saacadood gudahood ay bixiso dawo degdeg ah (PEP/EC), taageero dareen, iyo shahaado caafimaad oo rasmi ah oo loogu talagalay booliiska iyo maxkamadda.",
    keyTakeaway:
      "Furaha Sharciga: Xarumaha Hal-Joogsi ee isbitaallada dadweynaha iyo Waaxyaha Ilaalinta Haweenka & Carruurta ee Booliisku waxay bixiyaan daryeel qarsoodi ah iyo dukumiinti sharci ah.",
    actionSteps: [
      "Raadi daryeel caafimaad Xarunta Hal-Joogsi sida ugu dhakhsaha badan (sida ugu fiican 72 saacadood gudahood).",
      "Wac 911 (Booliiska), 936 (Khadka Carruurta), ama 7711 (Caawimaadda Sharciga ee EWLA).",
    ],
    question: "Maxay goor hore u tagista xarunta caafimaadka ama Xarunta Hal-Joogsi aad muhiim u tahay?",
    options: [
      "Waxay bixisaa daryeel caafimaad oo degdeg ah waxayna ilaalisaa caddeyn rasmi ah oo cadaalad loo helo",
      "Waxay beddeshaa baahida badqabka",
      "Kaliya waxaad tegi kartaa haddii aad lacag keento",
    ],
    correctIndex: 0,
    explanation:
      "Daryeelka goor hore wuxuu ilaaliyaa caafimaadka wuxuuna bixiyaa dukumiinti caafimaad haddii aad doorato inaad soo sheegto.",
  }),
  "teen-18": teenOverlay({
    moduleTitle: "Qaybta 5: Helista cadaalad iyo taageero",
    moduleTag: "Qaybta 5",
    title: "Maxkamadda tagista",
    shortDescription:
      "Caawimaad sharci, xeer-ilaaliye, ururada haweenka, waxa markhaatigu sameeyo iyo ilaalinta aqoonsiga.",
    storyBody:
      "Kahor intaysan markhaati furin, markhaati da' yar ayaa la kulma qareen caawimaad sharci oo EWLA ah kaas oo sharraxa qolka maxkamadda, sida xeer-ilaaliyayaashu u soo bandhigaan caddeynta, iyo sida dhibbanayaasha dhallinyarada ahi u codsan karaan ilaalinta khaasnimada.",
    keyTakeaway:
      "Furaha Sharciga: Caawimaadda sharciga ee bilaashka ah (sida EWLA 7711) iyo tallaabooyinka ilaalinta carruurta/dhibbanayaasha waxay ka caawiyaan dhibbanayaasha inay si badqab leh maxkamadda u maraan.",
    actionSteps: [
      "Codso caawimaad sharci oo bilaash ah adigoo u maraya EWLA (7711) ama xafiisyada cadaaladda gobolka.",
      "Ogow in markhaatiyaasha dhallinyarada ahi codsan karaan khaasnimo iyo taageero ka timaadda qof la aamini karo.",
    ],
    question: "Yaa bixin kara talo sharci oo bilaash ah iyo taageero maxkamadeed oo loogu talagalay dhibbanayaasha?",
    options: [
      "Ururada caawimaadda sharciga sida EWLA (7711), xeer-ilaaliyayaasha, iyo ururada haweenka",
      "Qareennada gaarka ah ee qaaliga ah oo keliya",
      "Qofna kama caawiyo dhallinyarada maxkamadda",
    ],
    correctIndex: 0,
    explanation:
      "Caawimaadda sharciga ee bilaashka ah iyo adeegyada taageerada dhibbanayaasha ayaa jira si ay u ilaaliyaan xuquuqdaada.",
  }),
  "teen-19": teenOverlay({
    moduleTitle: "Qaybta 5: Helista cadaalad iyo taageero",
    moduleTag: "Qaybta 5",
    title: "Taageerida saaxiib",
    shortDescription: "Dhageyso, rumaysan, ha faafin sheekada, oo ka caawi inay caawimaad hesho.",
    storyBody:
      "Marka Sara ay saaxiibteed ugu dhow Beth u sheegto weerar ku dhacay, Beth si deggan bay u dhegaysataa, waxay tiraahdaa «Waan ku rumaysnahay mana aha khaladkaaga», way ka ilaalisaa xanta, waxayna u soo bandhigtaa inay la tagto la-taliye.",
    keyTakeaway:
      "Furaha Sharciga: Taageerada dhibbanaha ku salaysan waxay ka dhigan tahay rumaysasho, ilaalinta khaasnimada, iyo u oggolaanshaha dhibbanaha inuu doorto tallaabooyinka xiga.",
    actionSteps: [
      "Dheh «Waan ku rumaysnahay. Ma aha khaladkaaga.»",
      "Marnaba ha faafin warar xan ah; ka caawi inay ku xidhmaan qof weyn oo la aamini karo ama khadka caawimaadda.",
    ],
    question: "Waa maxay jawaabta ugu horreysa ee ugu fiican marka saaxiib shaaciyo xadgudub?",
    options: [
      "Si deggan u dhegayso, rumayso, ilaali khaasnimadooda, oo ka caawi inay gaaraan taageero",
      "U sheeg fasalka oo dhan",
      "Weydii sababta aysan ula dagaallamin",
    ],
    correctIndex: 0,
    explanation:
      "Dhegaysiga bilaa eedayn iyo ilaalinta khaasnimadu waxay ka caawiyaan dhibbanayaasha inay raadsadaan caawimaad.",
  }),
  "teen-20": teenOverlay({
    moduleTitle: "Qaybta 5: Helista cadaalad iyo taageero",
    moduleTag: "Qaybta 5",
    title: "Noqo beddelaad keene",
    shortDescription: "Naadiyada dugsiga, kooxaha asxaabta iyo codka bulshada.",
    storyBody:
      "Ardayda ku sugan Mekelle waxay bilaabaan naadi dugsi oo la yiraahdo «Ixtiraam & Badqab». Waxay diyaariyaan boodhadh ku saabsan oggolaanshaha, waxay ku wadaagaan lambarrada khadadka caawimaadda luqadaha maxalliga ah, waxayna ku casuumaan odayaasha iyo waalidiinta inay taageeraan waxbarashada gabdhaha.",
    keyTakeaway:
      "Furaha Sharciga: Hoggaanka dhallinyarada ee naadiyada dugsiga iyo kooxaha asxaabtu waxay dhisaan bulshooyin badqab leh oo rabshad ka caagan.",
    actionSteps: [
      "Ku biir ama bilow naadi badqabka dugsiga ama xoojinta gabdhaha/wiilasha.",
      "La wadaag asxaabtaada lambarrada khadadka caawimaadda ee la xaqiijiyay (911, 936, 7711, 8335).",
    ],
    question: "Sidee bay dhallinyaradu uga caawin karaan ka-hortagga RKJ dugsiyadooda iyo xaafadahooda?",
    options: [
      "Iyagoo ku biiraya naadiyada dugsiga, muujinaya ixtiraam, taageeraya asxaabta, oo wadaagaya ilaha caawimaadda",
      "Iyagoo iska dhego-tiraya dhibaatada hareerahooda ka jirta",
      "Iyagoo eedaynaya dhibbanayaasha",
    ],
    correctIndex: 0,
    explanation:
      "Hoggaanka asxaabta iyo wacyigelinta la wadaago waxay abuuraan isbeddel bulsho oo waara.",
  }),
  "teen-extra-1": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Waa maxay iyo sababta aanay u ahayn nolosha dhabta ah",
    shortDescription:
      "Waxyaabo la jilay oo la tafatiray, jidhka aan dhab ahayn iyo oggolaansho dhab ah la'aan.",
    storyBody:
      "Hagahan deggan ee aan muuqaalka cad lahayn wuxuu sharraxayaa in sawirrada galmadu (pornography) yihiin warbaahin la jilay, la qoray, oo la tafatiray—ma muujiyaan xiriiro dhab ah, jidh dhab ah, ama oggolaansho wadaag ah oo dhab ah.",
    keyTakeaway:
      "Qodobka Muhiimka ah: Sawirrada galmadu waa bandhig ganacsi, ma aha tusaale u ah dhowaanshaha dhabta ah ee aadanaha ama ixtiraamka.",
    actionSteps: [
      "Xasuusnow in warbaahinta ganacsigu tahay mid la jilay oo la tafatiray.",
      "Ka baro xiriirrada caafimaadka qaba macallimiinta la aamini karo iyo ilaha caafimaadka.",
    ],
    question: "Maxay sawirrada galmadu u bixiyaan sawir been ah oo xiriirrada ah?",
    options: [
      "Waa la jilay oo la tafatiray iyadoo aan oggolaansho dhab ah ama ixtiraam wadaag ah jirin",
      "Waa dukumiinti ku saabsan jacayl dhab ah",
      "Qof walba oo nolosha dhabta ah sidaas buu u dhaqmaa",
    ],
    correctIndex: 0,
    explanation:
      "Warbaahinta waxaa loo jilay daawasho mana muujiso xiriiro caafimaad qaba oo oggolaansho ku dhisan.",
  }),
  "teen-extra-2": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Saameynta fikirka iyo xiriirrada",
    shortDescription:
      "Fikrado aan caafimaad qabin oo ku saabsan oggolaanshaha, muuqaalka jidhka iyo rajooyinka. Dhowaanshaha dhabta ahi wuxuu ku salaysan yahay ixtiraam, oggolaansho iyo wada-hadal.",
    storyBody:
      "Daawashada soo noqnoqota ee waxyaabaha cad waxay abuuri kartaa rajooyin aan dhab ahayn oo ku saabsan jidhka, waxay cadaadis saari kartaa lammaanayaasha, waxayna qasin kartaa oggolaanshaha. Dhowaanshaha dhabta ahi wuxuu ku dhisan yahay ixtiraam, oggolaansho cad, iyo wada-hadal daacad ah.",
    keyTakeaway:
      "Qodobka Muhiimka ah: Xiriirrada caafimaadka qaba waxay ku tiirsan yihiin ixtiraam, wada-hadal, iyo oggolaansho—marnaba cadaadis ma aha.",
    actionSteps: [
      "Ogow sida warbaahintu u qalloocin karto muuqaalka jidhka iyo rajooyinka.",
      "Qiimee wada-hadalka furan iyo ixtiraamka wadaagga ah ee saaxiibtinnimada iyo xiriirrada.",
    ],
    question: "Maxay dhowaanshaha dhabta ahi ku salaysan tahay?",
    options: [
      "Ixtiraam, oggolaansho xor ah, iyo wada-hadal daacad ah",
      "Ku dayashada muuqaallada fiidiyowyada cad",
      "Ku cadaadinta qof si loo dareemo aqbalid",
    ],
    correctIndex: 0,
    explanation:
      "Ixtiraamka, oggolaanshaha, iyo wada-hadalku waa aasaaska xiriirrada caafimaadka qaba.",
  }),
  "teen-extra-3": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Haddii aad si kadis ah u aragto",
    shortDescription:
      "Ma aha khaladkaaga. Xidh, ha wadaagin, u sheeg qof weyn oo la aamini karo, oo su'aalo weydii cabsi la'aan.",
    storyBody:
      "Mararka qaarkood daaqad soo boodda (pop-up) ama xiriiriye ku jira sheeko kooxeed ayaa si kadis ah u fura waxyaabo cad. Wax khalad ah ma aadan samayn. Isla markiiba xidh bogga, ha gudbin, oo la hadal qof weyn oo la aamini karo haddii aad dareento jahwareer ama murugo.",
    keyTakeaway:
      "Qodobka Muhiimka ah: Si kadis ah u aragga marnaba ma aha khaladkaaga—xidh, ha wadaagin, oo weydii qof weyn oo la aamini karo.",
    actionSteps: [
      "Isla markiiba xidh bogga ama ka bax sheekada.",
      "Marnaba ha gudbin; la hadal waalid, macallin, ama la-taliye la aamini karo.",
    ],
    question: "Maxaad samayn lahayd haddii waxyaabo cad ay si kadis ah uga soo baxaan shaashaddaada?",
    options: [
      "Isla markiiba xidh, ha wadaagin, oo la hadal qof weyn oo la aamini karo cabsi la'aan",
      "U gudbi asxaabta",
      "Ceeb dareen oo qari xitaa haddii qof kuu soo diray",
    ],
    correctIndex: 0,
    explanation:
      "Xidhitaanka iyo la hadalka qof weyn oo la aamini karo waxay ku ilaaliyaan badqabkaaga iyo xog-ogaalnimadaada.",
  }),
  "teen-extra-4": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Marka qof ku tuso ama kugu cadaadiyo",
    shortDescription:
      "Tani waxay noqon kartaa kaxaynta (grooming) ama xadgudub. Dheh «maya», ka tag, u sheeg qof.",
    storyBody:
      "Haddii qof dhallinyaro ka weyn ama qof weyni ku tuso fiidiyowyo cad si uu kuu dareensiiyo raaxo-darro ama uu u tijaabiyo xuduudahaaga, taasi waa calaamad digniin ah oo kaxayn (grooming) ama xadgudub. Dheh maya, isla markiiba ka tag, oo u sheeg qof weyn oo la aamini karo.",
    keyTakeaway:
      "Furaha Sharciga: U soo bandhigidda carruurta waxyaabo cad ama ku cadaadintoodu waa kaxayn (grooming) iyo xadgudub hoos yimaada sharciyada ilaalinta carruurta.",
    actionSteps: [
      "Si adag u dheh maya oo u guur meel badqab leh, fagaare ah, ama meel qoys joogo.",
      "Isla markiiba u sheeg qof weyn oo la aamini karo, macallin, ama wac 936.",
    ],
    question: "Haddii qof ku tuso fiidiyowyo cad oo uu ku cadaadiyo, maxay taasi calaamad u tahay?",
    options: [
      "Kaxayn (grooming) ama xadgudub suurtagal ah—dheh maya, ka tag, oo u sheeg qof weyn oo la aamini karo",
      "Saaxiibtinnimo caadi ah",
      "Wax ay tahay inaad sir ku hayso",
    ],
    correctIndex: 0,
    explanation:
      "Isticmaalka warbaahinta cad si loo jebiyo xuduudaha waa xeelad kaxayn (grooming); u sheeg qof weyn oo ammaan ah.",
  }),
  "teen-extra-5": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Sawirrada, fariimaha galmada (sexting) iyo sharciga",
    shortDescription:
      "Sawirrada galmada ee qof ka yar 18 waxaa loo arkaa maaddada xadgudubka galmada ee caruurta. Ha dirin, ha gudbin, ha haysan. Fadlan qareen ha xaqiijiyo qodobbada saxda ah ee Axdiga Dambiyada Kombiyuutarka iyo Xeerka Ciqaabta.",
    storyBody:
      "Xitaa haddii qof ku weydiisto sawir gaar ah «si aad u caddayso inaad ku kalsoon tahay», wadaagidda ama gudbinta sawirrada galmada ee qof kasta oo ka yar 18 waxaa sharcigu u arkaa maaddada xadgudubka galmada ee carruurta. Marnaba ha qaadin, ha dirin, hana gudbin.",
    keyTakeaway:
      "Furaha Sharciga: Bayaanka Dambiyada Kombiyuutarka & Xeerka Ciqaabtu waxay mamnuucayaan soo saarista, haynta, ama wadaagidda sawirrada galmada ee carruurta (<18).",
    actionSteps: [
      "Marnaba ha dirin hana gudbin sawirrada gaarka ah ama kuwa galmada ee naftaada ama asxaabta.",
      "Tirtir/soo sheeg sawirrada aan la codsan adigoo kaashanaya qof weyn oo la aamini karo.",
    ],
    question:
      "Maxay dhallinyaradu uusan marnaba u dirin, u gudbin, ama u haysan sawirrada galmada ee qof ka yar 18?",
    options: [
      "Waa sharci-darro hoos timaada sharciyada ilaalinta carruurta & dambiyada saybarka waxayna dhallinyarada geliyaan khatar",
      "Wax dhibaato ah ma laha haddii lagu diro sheeko gaar ah",
      "Dadka waaweyn oo keliya ayay khuseeyaan sharciyada khaasnimadu",
    ],
    correctIndex: 0,
    explanation:
      "Sawirrada galmada ee carruurta waxaa sharcigu ula dhaqmaa sidii maaddada xadgudubka galmada ee carruurta.",
  }),
  "teen-extra-6": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Hanjabaadda galmada iyo lacag-boobka (Sextortion)",
    shortDescription:
      "Ha bixin, ha addeecin. Kaydi caddeyn, xidh, u sheeg qof weyn oo la aamini karo, oo u soo sheeg waaxda dambiyada saybarka ee booliiska. Qofka sharciga jebinaya waa kan hanjabaya.",
    storyBody:
      "Khiyaanoolayaasha online-ka ahi waxay inta badan iska dhigaan saaxiib, waxay weydiistaan sawir, ka dibna waxay dalbadaan lacag ama sawirro dheeraad ah. Ha bixin hana addeecin—qofka sharciga jebinaya waa kan hanjabaya. Kaydi screenshots, xidh, oo soo sheeg.",
    keyTakeaway:
      "Furaha Sharciga: Hanjabaadda galmada (sextortion) iyo lacag-boobku waa dambiyo culus. Qofka hanjabaya ayaa sharciga jebinaya, ma aha dhibbanaha.",
    actionSteps: [
      "Jooji dhammaan xidhiidhka marnaba ha bixin lacag hana dirin sawirro dheeraad ah.",
      "Kaydi caddeyn, u sheeg qof weyn oo la aamini karo, oo u soo sheeg waaxda dambiyada saybarka ee booliiska (911).",
    ],
    question: "Haddii akoon online ahi kugu hanjabo sawir, yaa sharciga jebinaya?",
    options: [
      "Qofka hanjabaya—kaydi caddeyn, xidh, oo la soo sheeg qof weyn oo la aamini karo",
      "Adiga, markaa waa inaad si aamusnaan ah lacag u siisaa",
      "Qofna, sheekooyinka online-ka ahi sharci ma laha",
    ],
    correctIndex: 0,
    explanation:
      "Hanjabaadda iyo sextortion-ku waa dambiyo; booliiska iyo dadka waaweyn ee la aamini karo waxay kaa caawin karaan joojinteeda.",
  }),
  "teen-extra-7": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Sawirrada galmada iyo xadgudubka",
    shortDescription:
      "Rabshadda marka loo muujiyo wax caadi ah ama soo jiidasho leh, tusaale xiriir dhab ah ma aha.",
    storyBody:
      "Fiidiyowyo badan oo cad waxay cadhada, ceebaynta, ama xoogga u muujiyaan wax caadi ah. Nolosha dhabta ah, rabshadda iyo ixtiraam-darradu waa waxyeello waana sharci-darro. Daryeelka dhabta ahi marnaba ma dhaawaco mana hoos u dhigo qofna.",
    keyTakeaway:
      "Qodobka Muhiimka ah: Rabshadda ama qasabku marnaba ma aha wax caadi ah, jacayl ah, ama la aqbali karo xiriirrada dhabta ah.",
    actionSteps: [
      "Diid warbaahinta ula dhaqanta rabshadda ama ixtiraam-darrada sidii wax caadi ah.",
      "Hadalka ka dhiibo haddii asxaabtu ku kaftamaan dhaawicidda ama qasbidda dadka kale.",
    ],
    question: "Maxaad xasuusan lahayd haddii fiidiyow uu muujiyo rabshad ama xoog sidii wax caadi ah?",
    options: [
      "Waa been waana waxyeello—xiriirrada dhabta ahi waxay ku salaysan yihiin badqab iyo ixtiraam",
      "Waa sida dadka waaweyni caadiyan isu la dhaqmaan",
      "Waa caadi haddii labada qofba waaweyn yihiin",
    ],
    correctIndex: 0,
    explanation:
      "Rabshaddu marnaba ma aha tusaale caafimaad qaba ama sharci ah oo xiriirrada ah.",
  }),
  "teen-extra-8": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "Caadooyinka iyo helista caawimaad",
    shortDescription:
      "Calaamadaha muujinaya inay dhibaato noqonayso iyo tallaabooyin wax ku ool ah. La-taliye ama dhakhtar ayaa caawin kara iyadoo aan ciqaab jirin.",
    storyBody:
      "Haddii qof dareemo inuu ku dhegay daawashada waxyaabaha cad—hurdo la'aan, qarinta taleefanka, ama dareen walwal—ma xuma mana jabna. Tallaabooyinka wax ku oolka ah sida wakhtiga hurdada oo taleefan la'aan ah iyo la hadalka la-taliye ama dhakhtar waxay caawiyaan iyadoo aan ciqaab jirin.",
    keyTakeaway:
      "Furaha Taageerada: La-taliyayaasha, dhakhaatiirta, iyo khadka caawimaadda 8335 waxay bixiyaan taageero qarsoodi ah iyadoo aan ceeb ama ciqaab jirin.",
    actionSteps: [
      "Ka fogee taleefannada qolalka hurdada habeenkii oo isticmaal shaandheeyayaasha waxyaabaha.",
      "La xidhiidh la-taliyaha dugsiga, dhakhtar, ama Khadka Caafimaadka Maskaxda 8335.",
    ],
    question: "Maxaa dhacaya haddii aad la-taliye ama dhakhtar ka codsato caawimaad caado aan la rabin?",
    options: [
      "Waxay bixin karaan taageero wax ku ool ah oo qarsoodi ah iyadoo aan ciqaab jirin",
      "Dugsiga ayaa lagaa eryayaa",
      "Qofna kama caawin karo caadooyinka online-ka",
    ],
    correctIndex: 0,
    explanation:
      "La-taliyayaasha iyo dhakhaatiirtu waxay ku taageeraan wanaaggaaga si ixtiraam iyo qarsoodi leh.",
  }),
  "teen-extra-9": teenOverlay({
    moduleTitle: "Qayb dheeraad ah: Sawirrada galmada (Pornography), warbaahinta iyo badqabkaaga",
    moduleTag: "Qayb dheeraad ah",
    title: "La hadalka qof weyn oo la aamini karo",
    shortDescription:
      "Wada-hadal tababar ah iyo waxa la sameeyo haddii qofka ugu horreeya aanu dhageysan.",
    storyBody:
      "Waxaad ku bilaabi kartaa erayo fudud: «Waxaan online ku arkay wax igu abuuray raaxo-darro waxaana u baahanahay talo.» Haddii qofka weyn ee ugu horreeya mashquul yahay ama uusan dhegaysan, isku day qof kale oo weyn oo la aamini karo, la-taliyaha dugsiga, ama khadka caawimaadda.",
    keyTakeaway:
      "Furaha Tallaabada: Sii wad la xidhiidhka dadka waaweyn ee la aamini karo ama khadadka caawimaadda (936 / 8335) ilaa qof ku dhegaysto oo ku caawiyo.",
    actionSteps: [
      "Ku tababbaro sadar furitaan oo deggan si aad qof weyn oo la aamini karo talo u weydiisato.",
      "Haddii hal qof weyn uusan dhegaysan, la hadal la-taliye, macallin, ama khadka caawimaadda.",
    ],
    question: "Maxaad samayn lahayd haddii qofka weyn ee ugu horreeya ee aad la hadasho uusan ku dhegaysan?",
    options: [
      "La hadal qof kale oo weyn oo la aamini karo, la-taliyaha dugsiga, ama khadka caawimaadda",
      "Is dhiib oo marnaba ha weydiin mar kale",
      "Wax walba sir ku hay",
    ],
    correctIndex: 0,
    explanation:
      "Mar walba waxaa jira dad kale oo waaweyn oo la aamini karo iyo la-taliyayaal diyaar u ah inay dhegaystaan.",
  }),
};
