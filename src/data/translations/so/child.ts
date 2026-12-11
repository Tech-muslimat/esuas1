import {
  buildTranslatedOverlay,
  LocaleLessonDictionary,
  TranslatedLessonSeed,
} from "../types";

type ChildSeed = Omit<
  TranslatedLessonSeed,
  "learnTitle" | "activityTitle" | "correctPrefix" | "incorrectPrefix"
>;

function childOverlay(seed: ChildSeed) {
  return buildTranslatedOverlay({
    ...seed,
    learnTitle: "Xasuuso Xeerka adiga iyo Selam",
    activityTitle: "La tababar Selam",
    correctPrefix: "Doorasho fiican!",
    incorrectPrefix: "Ma aha sax.",
  });
}

export const SOMALI_CHILD_LESSONS: LocaleLessonDictionary = {
  "child-1": childOverlay({
    moduleTitle: "Qaybta 1: Aniga iyo jidhkayga",
    moduleTag: "Qaybta 1",
    title: "Jidhkaygu waa kayga",
    shortDescription:
      "Almaz ma rabto inay marti dhunkato xafladda kaadhii, waxayna baraneysaa inay si edeb leh u tiraahdo «maya».",
    storyTitle: "Almaz oo joogta Xafladda Qaxwaha",
    storyBody:
      "Marti ayaa Almaz weydiisatay dhunkasho xafladda qaxwaha ee qoyska. Almaz way xishootay mana dareemin raaxo. Selam waxay xusuusisay inay dhoollacaddayn karto, gacanta haadin karto, si edeb lehna u dhihi karto «Maya mahadsanid».",
    keyTakeaway:
      "Jidhkaygu adiga ayuu kuu gaar yahay, adigaana dooran kara salaanta kuu raaxada leh.",
    actionSteps: [
      "Bixi gacan-haatis, feedh-is-taabasho, ama salaan edeb leh halkii aad ka bixin lahayd hab ama dhunkasho.",
      "U sheeg qof weyn oo ammaan ah haddii qofna uusan ixtiraamin «Maya»-daada.",
    ],
    question:
      "Haddii Almaz aysan rabin inay martida dhunkato, maxay samayn kartaa?",
    options: [
      "Si edeb leh u dheh «Maya mahadsanid» oo beddelkeeda gacanta haadi",
      "Aamus xitaa haddii aadan raaxo dareemayn",
      "Carar adigoon qofna u sheegin",
    ],
    correctIndex: 0,
    explanation:
      "Jidhkaygu waa kaaga. Mar walba waxaad dooran kartaa salaan kuu raaxada leh.",
  }),
  "child-2": childOverlay({
    moduleTitle: "Qaybta 1: Aniga iyo jidhkayga",
    moduleTag: "Qaybta 1",
    title: "Dareenkayga",
    shortDescription:
      "Chala wuxuu suuqa ku dareemaa farxad, cabsi ama jahwareer. Midabbadu waxay ka caawiyaan inuu dareenka magac u bixiyo.",
    storyTitle: "Dareenka Midabbada leh ee Chala",
    storyBody:
      "Suuqa mashquulka badan dhexdiisa, Chala wuxuu agtiisa meesha khudradda ku dareemaa farxad-jaalle ah, ka dibna cabsi-guduudan markuu habaryartiis waayo. U bixinta magacyo midab leh dareenkiisa waxay ka caawisaa inuu si deggan caawimaad u weydiisto.",
    keyTakeaway:
      "Dareen kasta waa tilmaan—magac u bixi oo la wadaag qof weyn oo la aamini karo.",
    actionSteps: [
      "Ogow haddii calooshaadu ciriiri noqoto ama aad cabsi dareento.",
      "Isla markiiba u sheeg qof weyn oo la aamini karo sida aad dareemayso.",
    ],
    question: "Maxay magac-bixinta dareenkeennu nooga caawisaa inaan badqabno?",
    options: [
      "Waxay naga caawisaa inaan ogaanno calaamadaha digniinta oo aan caawimaad weydiisanno",
      "Waxay ka dhigan tahay inaan qarinno dareenkeenna",
      "Dadka waaweyn oo keliya ayaa loo oggol yahay inay dareen yeeshaan",
    ],
    correctIndex: 0,
    explanation:
      "Magac-bixinta dareenku waxay carruurta ka caawisaa inay ogaadaan calaamadaha digniinta oo ay la hadlaan dadka waaweyn ee ammaanka ah.",
  }),
  "child-3": childOverlay({
    moduleTitle: "Qaybta 1: Aniga iyo jidhkayga",
    moduleTag: "Qaybta 1",
    title: "Taabasho badqab ah iyo mid aan badqab ahayn",
    shortDescription:
      "Qaybaha ay nigisku daboosho waa gaar. Dhakhtarku wuxuu baari karaa jidhka marka waalidku joogo.",
    storyTitle: "Xeerka Nigiska",
    storyBody:
      "Selam waxay baraysaa in qaybaha jidhkaaga ee ay nigisku daboosho ay yihiin kuwo gaar ah. Qofna ma aha inuu taabto ama weydiisto inuu arko, marka laga reebo dhakhtar ama kalkaaliye caafimaad marka waalidkaa ama mas'uulkaagu joogo.",
    keyTakeaway:
      "Qaybaha gaarka ah waxaa daboola nigiska—dheh MAYA oo sheeg haddii qof jebiyo xeerkan.",
    actionSteps: [
      "Xasuusnow xeerka nigiska ee qaybaha gaarka ah.",
      "Kaliya u oggolow dhakhtarku inuu ku baaro marka waalidkaa ama mas'uulkaagu kula joogo.",
    ],
    question: "Yaa loo oggol yahay inuu baaro qaybahaaga gaarka ah haddii aad bukooto?",
    options: [
      "Dhakhtar ama kalkaaliye caafimaad iyadoo waalidkaa ama mas'uulkaagu joogo",
      "Deris kasta oo weyn oo ku weydiista",
      "Qof ku yiraahda sir ku hay",
    ],
    correctIndex: 0,
    explanation:
      "Kaliya dhakhtar ama kalkaaliye caafimaad oo uu weheliyo waalid ama mas'uul ayaa caafimaad ahaan ku baari kara.",
  }),
  "child-4": childOverlay({
    moduleTitle: "Qaybta 1: Aniga iyo jidhkayga",
    moduleTag: "Qaybta 1",
    title: "Sirro wanaagsan iyo sirro xun",
    shortDescription:
      "Hadiyad la yaab leh oo dhalashada Hooyo loo diyaarinayo waa wanaagsan tahay. Sir ku dhaawacda ama ku cabsi gelisa, waa inaad sheegtaa.",
    storyTitle: "Yaabka Dhalashada Hooyo",
    storyBody:
      "Hana waxay caawisaa qarinta hadiyad yar oo dhalashada Hooyo ah—taasi waa yaab farxad leh oo dhawaan la wadaagi doono. Goor dambe, qof ayaa u sheegay inay qariso sir cabsi leh. Selam waxay sharraxaysaa in siraha xun aan marnaba la qarin.",
    keyTakeaway:
      "Yaabka farxadda lihi waa caadi; siraha ku dhaawaca ama ku cabsi geliya mar walba waa in la sheegaa.",
    actionSteps: [
      "Marnaba ha qarin sir kaa dhigta inaad dareento cabsi, murugo, ama jahwareer.",
      "U sheeg qof weyn oo la aamini karo xitaa haddii qof ku yiri ha sheegin.",
    ],
    question: "Sirtee ayaad isla markiiba u sheegi lahayd qof weyn oo la aamini karo?",
    options: [
      "Sir ku dhaawacda, ku cabsi gelisa, ama kaa dhigta inaad dareento amni-darro",
      "Kaadhka dhalashada ee yaabka ah ee Hooyo",
      "Ciyaar madadaalo leh oo aad qorshaynayso wakhtiga nasashada",
    ],
    correctIndex: 0,
    explanation:
      "Siraha xun ee ku dhaawaca ama ku cabsi geliya mar walba waa in lala wadaago qof weyn oo ammaan ah.",
  }),
  "child-5": childOverlay({
    moduleTitle: "Qaybta 1: Aniga iyo jidhkayga",
    moduleTag: "Qaybta 1",
    title: "Dheh «MAYA», tag, u sheeg",
    shortDescription: "Carruurtu waxay saddexdan tallaabo la tababaraan Selam.",
    storyTitle: "Saddexda Tallaabo ee Badqabka",
    storyBody:
      "Selam waxay ku tababarataa saddex tallaabo oo cad: 1) Ku dheh MAYA cod xooggan, 2) U tag meel ammaan ah, iyo 3) U sheeg qof weyn oo la aamini karo waxa dhacay.",
    keyTakeaway:
      "Dheh MAYA, u tag meel ammaan ah, oo u sheeg qof weyn oo la aamini karo.",
    actionSteps: [
      "Si cad oo adag u dheh «MAYA!».",
      "Si dhakhso leh uga dhaqaaq oo u sheeg qof weyn oo la aamini karo.",
    ],
    question:
      "Waa maxay saddexda tallaabo ee Selam barto haddii qof amni-darro kugu abuuro?",
    options: [
      "Dheh MAYA, tag, oo u sheeg qof weyn oo la aamini karo",
      "Aamus oo sug",
      "Ballanqaad inaad sir ku hayso",
    ],
    correctIndex: 0,
    explanation:
      "Dhahidda MAYA, ka tagista, iyo u sheegidda qof weyn oo la aamini karo ayaa ku ilaalinaysa.",
  }),
  "child-6": childOverlay({
    moduleTitle: "Qaybta 2: Noocyada dhibaatada",
    moduleTag: "Qaybta 2",
    title: "Hadallo ka xanuujiya",
    shortDescription: "Madaxaysiga iyo caayidda dugsiga dhexdiisa sidoo kale waa xanuun.",
    storyTitle: "Erayadu Gudaha Ayay Ka Xanuunjin Karaan",
    storyBody:
      "Wakhtiga nasashada, carruur ka weyn ayaa ku jeesjeesa Bekele oo ugu yeera magacyo xunxun. Selam waxay xusuusisaa in hadallada waxyeellada leh aysan ahayn wax lagu qoslo—way dhaawacaan dareenka, macallinkaagana waad u sheegi kartaa.",
    keyTakeaway:
      "Jeesjeeska xun iyo caayiddu ma habboona—si naxariis leh u hadal oo u sheeg qof weyn haddii ay dhacdo.",
    actionSteps: [
      "Erayo naxariis leh kula hadal ardayda fasalka.",
      "U sheeg macallin ama waalid haddii qof sii wado inuu ku caayo ama kugu jeesjeeso.",
    ],
    question:
      "Maxaad samayn lahayd haddii qof sii wado adeegsiga hadallo xanuun leh dugsiga?",
    options: [
      "Ka dhaqaaq oo u sheeg macallin ama qof weyn oo la aamini karo",
      "Dib u dharbaax",
      "Rumayso in hadallada xun ay run yihiin",
    ],
    correctIndex: 0,
    explanation:
      "Hadallada waxyeellada lihi waa nooc ka mid ah dhibaatada; u sheegidda macallin ama waalid waxay caawisaa joojinteeda.",
  }),
  "child-7": childOverlay({
    moduleTitle: "Qaybta 2: Noocyada dhibaatada",
    moduleTag: "Qaybta 2",
    title: "Garaacis xanuun leh",
    shortDescription:
      "Xeerarku waa fiican yihiin. Garaacis ku xanuujiya ama ku cabsi geliya ma habboona; qof ayaad u sheegi kartaa.",
    storyTitle: "Xeerarka Badqabka vs. Xanuunjinta",
    storyBody:
      "Xeerarka qoyska iyo dugsiga waxay caawiyaan in qof walba badqabo. Laakiin garaacista, laadista, ama tumidda jidhkaaga xanuujisa ama cabsi kugu abuurta marnaba ma habboona. Waxaad u sheegi kartaa qof weyn oo ammaan ah.",
    keyTakeaway:
      "Xeerarku way na ilaaliyaan, laakiin garaacis ku xanuujiya ama ku cabsi geliya marnaba ma habboona.",
    actionSteps: [
      "Ogow in qofna uusan dhaawicin jidhkaaga.",
      "U sheeg macallin, oday, ama xubin qoys oo la aamini karo haddii lagu dhaawacayo.",
    ],
    question: "Garaacis ilmo xanuujiya ama cabsi geliya ma habboon yahay?",
    options: [
      "Maya, garaacis ku xanuujiya ama ku cabsi geliya marnaba ma habboona",
      "Haa, haddii qof xanaaqsan yahay",
      "Haa, waana inaadan marnaba qofna u sheegin",
    ],
    correctIndex: 0,
    explanation:
      "Carruurtu waxay xaq u leeyihiin inay ka badqabaan garaacista iyo waxyeellada.",
  }),
  "child-8": childOverlay({
    moduleTitle: "Qaybta 2: Noocyada dhibaatada",
    moduleTag: "Qaybta 2",
    title: "Daryeel la'aan",
    shortDescription:
      "Xiruut waa gaajaysan tahay, bukootay ama dugsiga laga joojiyay, qofna ma caawinayo. Dadka waaweynu waa inay carruurta daryeelaan.",
    storyTitle: "Xiruut Waxay U Baahan Tahay Daryeel",
    storyBody:
      "Xiruut qandho ayaa haysa waxayna dugsiga ka maqan tahay maalmo iyadoon cunno ama dawo haysan. Macallinkeedu wuu ogaadaa wuxuuna qoyskeeda ku xidhaa taageerada bulshada. Carruurtu waxay mudan yihiin daryeel, cunno, iyo dugsi.",
    keyTakeaway:
      "Dadka waaweynu waa inay daryeelaan carruurta—cunnada, daryeelka caafimaadka, iyo dugsigu waa xuquuqdaada.",
    actionSteps: [
      "U sheeg macallin, shaqaale caafimaad, ama oday haddii aad gaajaysan tahay, bukooto, ama dugsiga lagaa joojiyo.",
      "Xasuusnow in weydiisashada daryeelku mar walba sax tahay.",
    ],
    question:
      "Maxaa habboon inay dhacdo haddii ilmo bukoodo, gaajoodo, ama dugsiga laga joojiyo?",
    options: [
      "Dadka waaweyn ee la aamini karo iyo caawiyayaashu waa inay soo farageliyaan si ay u daryeelaan ilmaha",
      "Ilmuhu waa inuu aamuso oo uu dugsiga weligiis ka maqnaado",
      "Qofna mas'uul kama aha caawinta carruurta",
    ],
    correctIndex: 0,
    explanation:
      "Dadka waaweynu waa inay daryeelaan cunnada, caafimaadka, iyo waxbarashada carruurta.",
  }),
  "child-9": childOverlay({
    moduleTitle: "Qaybta 2: Noocyada dhibaatada",
    moduleTag: "Qaybta 2",
    title: "Shaqo aad u badan",
    shortDescription:
      "Gurigu caawinta waa wanaagsan tahay. Culays culus qaadista ama shaqada dugsiga beddelkeeda ma habboona.",
    storyTitle: "Caawin vs. Shaqo Culus",
    storyBody:
      "Caawinta xaaqidda ama diyaarinta miiska waa wada-shaqayn fiican. Qaadista culays culus maalinta oo dhan ama shaqaynta halkii laga tegi lahaa dugsiga waxay dhaawacdaa jidhka ilmaha iyo mustaqbalkiisa.",
    keyTakeaway:
      "Hawlaha fudud ee gurigu waa fiican yihiin, laakiin shaqo culus oo dugsiga beddesha ma habboona.",
    actionSteps: [
      "Wadaag hawlo fudud oo guriga ah oo da'daada ku habboon.",
      "U sheeg macallin ama oday haddii shaqo culusi kaa hor istaagto dugsiga.",
    ],
    question: "Noocee shaqo ah ayaan u habboonayn carruurta da'doodu tahay 5–10 jir?",
    options: [
      "Qaadista culays culus ama shaqaynta halkii laga tegi lahaa dugsiga",
      "Hagaajinta buugaagtaada ka dib shaqada guriga ee dugsiga",
      "Caawinta dhaqidda koobabka yaryar ee guriga",
    ],
    correctIndex: 0,
    explanation:
      "Caawinta fudud waa wanaagsan tahay, laakiin shaqada culus ama ka maqnaanshaha dugsiga waa waxyeello.",
  }),
  "child-10": childOverlay({
    moduleTitle: "Qaybta 2: Noocyada dhibaatada",
    moduleTag: "Qaybta 2",
    title: "Wiilashuna waa dhaawacmi karaan",
    shortDescription:
      "Dawit, wiil adhijir ah, wuxuu baranayaa in xoog lahaanshuhu ay ku jirto codsiga caawimaad.",
    storyTitle: "Dawit Wuu Hadlaa",
    storyBody:
      "Dawit wuxuu riyaha raacaa dugsiga ka dib. Wiil ka weyn ayaa ku xadgudba oo cunnadiisa ka qaata. Dawit wuxuu u malaynayay in wiilashu aysan marnaba ooyin ama sheegin, laakiin Selam waxay u muujisay in caawimaad weydiisashadu tahay geesinimo dhab ah.",
    keyTakeaway:
      "Wiilashuna way dhaawacmi karaan—xoogga dhabta ahi wuxuu ka dhigan yahay in la hadlo oo caawimaad la weydiisto.",
    actionSteps: [
      "Marnaba ha qarin dhibaato sababtoo ah qof baa yiri «wiilashu ma ooyaan».",
      "U sheeg qof weyn oo la aamini karo mar kasta oo qof ku dhaawaco ama kugu xadgudbo.",
    ],
    question: "Maxaa uu Dawit ka bartay xoog lahaanshaha?",
    options: [
      "Xoogga dhabta ahi wuxuu ka mid yahay in la hadlo oo qof weyn oo la aamini karo caawimaad laga weydiisto",
      "Wiilashu waa inaysan marnaba qofna u sheegin haddii la dhaawaco",
      "Gabdhaha oo keliya ayaa u baahan ilaalin",
    ],
    correctIndex: 0,
    explanation:
      "Wiilasha iyo gabdhaha labaduba waxay mudan yihiin ilaalin waana inay mar walba caawimaad weydiistaan.",
  }),
  "child-11": childOverlay({
    moduleTitle: "Qaybta 3: Dadka iyo meelaha",
    moduleTag: "Qaybta 3",
    title: "Goobada kalsoonidayda",
    shortDescription:
      "Carruurtu waxay dooranayaan shan qof oo ay aamminsan yihiin: qoyska, macallin, odayaal, hogaamiye diineed iyo deris.",
    storyTitle: "Shanta Farood ee La Aamini Karo",
    storyBody:
      "Selam waxay kaa caawisaa inaad gacantaada sawirto oo aad magacowdo shan qof oo la aamini karo oo ku jira goobadaada kalsoonida: qoyska, macallin, oday, hoggaamiye diineed, iyo deris ammaan ah.",
    keyTakeaway:
      "Ogow shantaada qof ee la aamini karo si aad mar walba u ogaato cidda aad u jeesanayso.",
    actionSteps: [
      "Magacow shan qof oo weyn oo ammaan ah oo ku jira goobadaada kalsoonida.",
      "Haddii hal qof uusan dhegaysan, u sheeg qof kale oo gacantaada ku qoran.",
    ],
    question:
      "Maxaan ugu calaamadaysannaa shan qof oo la aamini karo goobada kalsoonideenna?",
    options: [
      "Si aan mar walba u haysanno dad waaweyn oo ammaan ah oo aan la hadalno haddii wax khaldan dareenno",
      "Si aynaan marnaba ula hadlin macallimiinta",
      "Si aan sir cabsi leh ula qarinno asxaabta",
    ],
    correctIndex: 0,
    explanation:
      "Haysashada shan qof oo weyn oo la aamini karo waxay hubisaa inaad mar walba haysato qof ku dhegaysta.",
  }),
  "child-12": childOverlay({
    moduleTitle: "Qaybta 3: Dadka iyo meelaha",
    moduleTag: "Qaybta 3",
    title: "Badqab dugsiga iyo jidka",
    shortDescription:
      "Koox ku socodka, iyo waxa la sameeyo haddii arday weyn ama qof weyn ay ku dhibaan.",
    storyTitle: "Wada Socodka Dugsiga",
    storyBody:
      "Marta iyo ardayda fasalkeedu waxay dugsiga ugu socdaan waddooyin iftiin leh iyagoo wada jira. Marka arday weyn uu jidka ka xiro, way wada joogaan, si dhakhso leh ayay ugu socdaan albaabka dugsiga, waxayna u sheegaan macallinka.",
    keyTakeaway:
      "Koox ku soco, ku joog waddooyin ammaan ah, oo u sheeg macallinka haddii qof ku dhibo.",
    actionSteps: [
      "La soco asxaabtaada ama dadka waaweyn ee la aamini karo marka aad dugsiga u socoto iyo marka aad ka soo noqonayso.",
      "U soo sheeg macallinkaaga ama waalidkaa qof kasta oo ku dhibaya.",
    ],
    question: "Waa maxay habka ugu badbaadsan ee dugsiga loogu lugeeyo?",
    options: [
      "Koox ku soco waddooyin la yaqaan oo u sheeg macallinka haddii lagu dhibo",
      "Keligaa ku soco waddooyin gaagaaban oo mugdi ah",
      "Ka aqbal raacid dad aadan aqoon",
    ],
    correctIndex: 0,
    explanation:
      "Koox ku socodka iyo u sheegidda dhibaatada macallimiinta ayaa ku ilaalinaysa.",
  }),
  "child-13": childOverlay({
    moduleTitle: "Qaybta 3: Dadka iyo meelaha",
    moduleTag: "Qaybta 3",
    title: "Badqab guriga iyo marti-yaalka",
    shortDescription: "Uma baahnid inaad kali la joogto qof ku diidsiiya.",
    storyTitle: "Dhegaysiga Gambaleelkaaga Digniinta",
    storyBody:
      "Haddii marti ama qof guriga jooga uu kaa dhigo inaad dareento amni-darro, waxaad geli kartaa qol ay joogaan xubnaha kale ee qoysku waxaadna u sheegi kartaa waalidkaa ama qof weyn oo la aamini karo.",
    keyTakeaway:
      "Marnaba khasab kuguma aha inaad keligaa la joogto qof kaa dhiga inaad dareento amni-darro.",
    actionSteps: [
      "U guur qol la wadaago oo u dhow xubnaha kale ee qoyska ee ammaanka ah.",
      "U sheeg waalid ama qof weyn oo ammaan ah haddii qof kaa dhigo inaad raaxo weydo.",
    ],
    question: "Haddii marti kaa dhigo inaad dareento amni-darro, maxaad samayn lahayd?",
    options: [
      "Ka bax qolka, la joog xubnaha qoyska ee ammaanka ah, oo u sheeg qof weyn oo la aamini karo",
      "Keligaa la joog si aad edeb u muujiso",
      "Sir ku hay",
    ],
    correctIndex: 0,
    explanation:
      "Badqabkaaga ayaa ugu horreeya—khasab kuguma aha inaad keligaa la joogto qof kaa dhiga inaad dareento amni-darro.",
  }),
  "child-14": childOverlay({
    moduleTitle: "Qaybta 3: Dadka iyo meelaha",
    moduleTag: "Qaybta 3",
    title: "Badqab dad-badan, suuqa iyo ciidaha",
    shortDescription:
      "Isku dhawaanshaha Meskel ama Timkat, qorshaha ilmaha lumay, iyo biyo soo qaadashada badqabka ah.",
    storyTitle: "Qorshaha Badqabka Meskel iyo Suuqa",
    storyBody:
      "Inta lagu jiro dabaaldegga Meskel iyo maalmaha suuqa ee mashquulka badan, carruurtu waxay qabsadaan gacmaha qoyskooda waxayna ku heshiiyaan meel lagu kulmo. Marka aad biyo soo qaadayso, la soco asxaabta ama dadka waaweyn wakhtiga maalinta.",
    keyTakeaway:
      "U dhowow dadkaaga meelaha dadka badan, ogow meesha lagu kulmo, oo biyo la soo qaad dad kale.",
    actionSteps: [
      "Ku heshiiya meel ammaan ah oo lagu kulmo ka hor inta aydaan gelin meelaha dadka badan ama suuqyada.",
      "Haddii aad lunto, ku joog hal meel oo muuqata oo weydiiso askari labbis qaba ama waalid carruur wata.",
    ],
    question:
      "Maxaa ka caawiya carruurta inay ku badqabaan suuqyada mashquulka badan ama ciidaha sida Meskel?",
    options: [
      "U dhawaanshaha qoyska iyo haysashada qorshe cad oo lagu kulmo haddii ilmo lumo",
      "Keligaa u dhex gelidda dadka badan",
      "La socodka qof aad hadda uun baratay",
    ],
    correctIndex: 0,
    explanation:
      "U dhawaanshaha iyo haysashada qorshe kulan waxay ka hortagtaa lumista.",
  }),
  "child-15": childOverlay({
    moduleTitle: "Qaybta 3: Dadka iyo meelaha",
    moduleTag: "Qaybta 3",
    title: "Badqab taleefannada iyo ciyaaraha",
    shortDescription:
      "Dad aan la aqoon onlayn, sawirro gaar ah, iyo u sheegidda qof weyn marka sir laguu weydiiyo.",
    storyTitle: "Xeerarka Taleefanka iyo Ciyaaraha",
    storyBody:
      "Inta lagu jiro ciyaar taleefan, qof aan la aqoon ayaa weydiista sawir wuxuuna yiraahdaa «tani sir ku hay». Selam waxay leedahay: marnaba ha dirin sawirro gaar ah, ha la sheekaysan dad aadan aqoon, isla markiibana tus qof weyn.",
    keyTakeaway:
      "Marnaba ha la wadaagin sawirro ama sir dad aadan aqoon taleefannada ama ciyaaraha—u sheeg qof weyn.",
    actionSteps: [
      "Marnaba ha u dirin sawirro ama xog gaar ah dad aadan aqoon oo online ah.",
      "Isla markiiba tus waalidkaa ama mas'uulkaaga haddii qof sir ku weydiisto.",
    ],
    question:
      "Maxaad samayn lahayd haddii qof ku jira ciyaar taleefan uu weydiisto sawir ama sir?",
    options: [
      "Jooji jawaabidda oo isla markiiba tus waalid ama qof weyn oo la aamini karo",
      "Dir sawir degdeg ah si uu u joojiyo weydiinta",
      "Ka qari qoyskaaga",
    ],
    correctIndex: 0,
    explanation:
      "Isla markiiba u sheeg qof weyn mar kasta oo qof online ah uu ku weydiisto sawirro ama sir.",
  }),
  "child-16": childOverlay({
    moduleTitle: "Qaybta 4: Xuquuqda iyo cadaalada",
    moduleTag: "Qaybta 4",
    title: "Gabdhaha iyo wiilashu waa siman yihiin",
    shortDescription: "Labaduba waxay tagaan dugsiga oo waxay wadaagaan shaqada guriga.",
    storyTitle: "Cadaaladda Guriga iyo Dugsiga",
    storyBody:
      "Liya iyo walaalkeed Yonatan labaduba waxay qabtaan shaqada guriga ee dugsiga, waxay ciyaaraan kubbadda cagta, waxayna wadaagaan weelka dhaqidda. Selam waxay u dabaaldegtaa in gabdhaha iyo wiilashu leeyihiin qiime siman, shaqo siman, iyo riyooyin siman.",
    keyTakeaway:
      "Gabdhaha iyo wiilashu waa siman yihiin—labaduba waxay mudan yihiin dugsi, ciyaar, iyo shaqo guriga oo la wadaago.",
    actionSteps: [
      "Si cadaalad ah u wadaaga shaqada guriga walaalaha wiilasha iyo gabdhaha.",
      "Ku dhiirrigeli gabadh kasta iyo wiil kasta inay dugsiga sii wataan.",
    ],
    question: "Weedhee ayaa run ah oo ku saabsan gabdhaha iyo wiilasha?",
    options: [
      "Gabdhaha iyo wiilasha labaduba waa siman yihiin waxayna mudan yihiin dugsi iyo shaqo la wadaago",
      "Wiilasha oo keliya ayaa dugsiga tegi kara",
      "Gabdhaha oo keliya ayaa qaban kara shaqada guriga",
    ],
    correctIndex: 0,
    explanation:
      "Gabdhaha iyo wiilashu waxay leeyihiin xuquuq siman oo ay wax ku bartaan, ku ciyaaraan, kuna wadaagaan mas'uuliyadaha.",
  }),
  "child-17": childOverlay({
    moduleTitle: "Qaybta 4: Xuquuqda iyo cadaalada",
    moduleTag: "Qaybta 4",
    title: "Xuquuq baan leeyahay",
    shortDescription: "Xaqa badqabka, barashada, ciyaarka iyo in la dhageysto.",
    storyTitle: "Xuquuqda Ilmo Kasta",
    storyBody:
      "Ilmo kasta oo ku nool Itoobiya wuxuu leeyahay xuquuq muhiim ah: xaqa inuu ka badqabo waxyeello, xaqa inuu wax ku barto dugsiga, xaqa inuu ciyaaro, iyo xaqa inay dhegaystaan dadka waaweyn ee daryeela.",
    keyTakeaway:
      "Waxaad xaq u leedahay inaad badqabto, wax barato, ciyaarto, oo lagu dhegaysto.",
    actionSteps: [
      "Si ixtiraam leh u hadal marka wax saameeyaan badqabkaaga.",
      "Xasuusnow in xuquuqdaadu ay leedahay ilmo kasta meel kasta.",
    ],
    question: "Kuwee ka mid ah kuwan waa xuquuq uu ilmo kasta leeyahay?",
    options: [
      "Xaqa badqabka, waxbarashada, ciyaarka, iyo in la dhegaysto",
      "Xaqa inaadan marnaba dugsi tegin",
      "Dadka waaweyn oo keliya ayaa leh xuquuq",
    ],
    correctIndex: 0,
    explanation:
      "Ilmo kasta wuxuu xaq u leeyahay badqab, waxbarasho, ciyaar, iyo in la dhegaysto.",
  }),
  "child-18": childOverlay({
    moduleTitle: "Qaybta 4: Xuquuqda iyo cadaalada",
    moduleTag: "Qaybta 4",
    title: "Guurku waa dadka waaweyn",
    shortDescription:
      "Sheeko jilicsan oo ku saabsan ina adeer oo waxbarashada sii wadatay. Da'da ugu yar ee sharci ee guurka waa 18. Caadooyinka waxyeellada leh waa in si taxadar leh loogu baro waalidiinta iyo hogaamiyeyaasha bulshada.",
    storyTitle: "Ku Joogista Dugsiga Ilaa 18+",
    storyBody:
      "Ina adeerka Aster oo ka weyn waxay rabtaa inay dhammaysato dugsiga sare ka hor inta aysan ka fikirin guur. Qoyskeedu wuu oggolaaday sababtoo ah sharciga Itoobiya wuxuu dhigayaa in guurku yahay dadka waaweyn ee da'doodu tahay 18 jir iyo ka weyn.",
    keyTakeaway:
      "Guurku waa dadka waaweyn (18+); carruurtu waxay ku habboon yihiin dugsiga.",
    actionSteps: [
      "Ogow in carruurtu xaq u leeyihiin inay dhammaystaan dugsiga.",
      "U sheeg macallin ama hoggaamiye bulsho oo la aamini karo haddii ilmo lagu cadaadiyo guur hore.",
    ],
    question: "Waa maxay da'da ugu yar ee sharciga ah ee guurka Itoobiya?",
    options: ["18 jir (dadka waaweyn)", "12 jir", "15 jir"],
    correctIndex: 0,
    explanation:
      "Sharciga Itoobiya wuxuu da'da ugu yar ee guurka ka dhigayaa 18 si carruurtu u koraan oo wax u bartaan.",
  }),
  "child-19": childOverlay({
    moduleTitle: "Qaybta 5: Helista caawimaad",
    moduleTag: "Qaybta 5",
    title: "Caawinta saaxiib",
    shortDescription:
      "Dhageyso; ha ballanqaadin inaad sirta ilaalin doonto; la tag saaxiibkaa oo u sheega qof weyn oo la aamini karo.",
    storyTitle: "Noqoshada Saaxiib Ammaan ah",
    storyBody:
      "Marka saaxiib kuu sheego in qof uu dhaawacayo oo uu kaa codsado inaad sir ku hayso, si naxariis leh u dhegayso, marnaba ha ballanqaadin inaad qariso sir aan ammaan ahayn, oo wada taga si aad ugu sheegtaan qof weyn oo la aamini karo.",
    keyTakeaway:
      "Si naxariis leh u dhegayso, marnaba ha qarin sir aan ammaan ahayn, oo wada sheega qof weyn oo la aamini karo.",
    actionSteps: [
      "U sheeg saaxiibkaa: «Waan ku daneeyaa, aan wada u sheegno qof weyn oo ammaan ah.»",
      "Marnaba ha eedayn saaxiib la dhaawacayo.",
    ],
    question:
      "Haddii saaxiib kuu sheego in qof uu dhaawacayo, maxaad samayn lahayd?",
    options: [
      "Dhegayso, sir ha ku hayn, oo wada u sheega qof weyn oo la aamini karo",
      "Ballanqaad inaadan marnaba qofna u sheegin",
      "Iska dhego-tir",
    ],
    correctIndex: 0,
    explanation:
      "Caawinta saaxiib waxay ka dhigan tahay inaad soo geliso qof weyn oo la aamini karo si uu u badbaadiyo.",
  }),
  "child-20": childOverlay({
    moduleTitle: "Qaybta 5: Helista caawimaad",
    moduleTag: "Qaybta 5",
    title: "Meesha caawimaadda laga helo",
    shortDescription:
      "Macallimiin, shaqaalaha caafimaadka, odayaal, waaxda booliiska haweenka iyo caruurta, iyo khadka caawimaadda caruurta (waa la dari doonaa). Waa weligeed ma aha ilmaha khaladkiisa. Sii wad inaad sheegto ilaa qof dhageysto.",
    storyTitle: "Caawiyayaal Meel Walba Jooga",
    storyBody:
      "Dad badan ayaa caawin kara: macallimiin, shaqaalaha caafimaadka, odayaal, waaxda booliiska haweenka iyo carruurta, iyo khadadka caawimaadda carruurta (936 / 911). Xasuusnow: marnaba ma aha khaladka ilmaha. Sii wad sheegista ilaa qof ku dhegaysto.",
    keyTakeaway:
      "Marnaba ma aha khaladkaaga—sii wad u sheegista caawiyayaasha la aamini karo ilaa qof ku dhegaysto.",
    actionSteps: [
      "La xidhiidh macallimiinta, shaqaalaha caafimaadka, odayaasha, waaxyaha booliiska, ama khadka caawimaadda 936.",
      "Haddii qofka weyn ee ugu horreeya uusan dhegaysan, u sheeg qof kale oo weyn oo la aamini karo.",
    ],
    question:
      "Maxaad samayn lahayd haddii qofka weyn ee ugu horreeya ee aad u sheegto uusan ku dhegaysan?",
    options: [
      "Sii wad inaad u sheegto qof kale oo weyn ama caawiye la aamini karo ilaa qof ku dhegaysto",
      "Is dhiib oo aamus",
      "Naftaada eedee",
    ],
    correctIndex: 0,
    explanation:
      "Marnaba ma aha khaladka ilmaha. Sii wad u sheegista caawiyayaasha la aamini karo ilaa aad hesho caawimaad.",
  }),
};
