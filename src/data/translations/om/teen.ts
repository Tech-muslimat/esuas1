import { LocaleLessonDictionary } from "../types";

// Afaan Oromoo full translations for all 19 Teen Ethiopian Context Expansion lessons
// (`teen-4`, `teen-em-1..6`, `teen-school-1..5`, `teen-boys-1..3`, `teen-media-1..4`).
// Base Sections 5–8 cleanly fall back to English until the Afaan Oromoo Sections 5–8 PDF is provided.
export const OROMO_TEEN_LESSONS: LocaleLessonDictionary = {
  "teen-4": {
    moduleTitle: "Kutaa 2: Mirga Kee Seera Itoophiyaa Keessatti",
    moduleTag: "Dhiibbaa Hiriyaa",
    title: "5. Heera Mootummaa (Keewwata 35 fi 36) & Haala Itoophiyaa",
    shortDescription:
      "Mirga dubartootaa fi daa'immanii Heera Itoophiyaa jalatti fi gabatee haala Itoophiyaa.",
    learningObjectives: [
      "Tooftaawwan tasgabbiidhaan dhiibbaa hiriyaa ittiin didan fayyadamuu.",
      "Filannoowwan gargaarsa taajjabaa nageenya qaban (Xiyyeeffannoo jijjiiruu, Ga'eessatti himuu, Qulqulleeffachuu) hojiirra oolchuu.",
    ],
    slides: [
      {
        title: "Haala osoo hin hammeessin cichanii dhaabbachuu",
        body: "Jechoota kallattii akka 'Kun naaf hin mijatu' jedhaniin ykn mata duree jijjiiruudhaan gara garee nageenya qabuu deemuudhaan dhiibbaa hiriyaa tasgabbiidhaan diduu dandeessa.",
        simpleBody: "Tasgabbiidhaan 'Kun naaf hin mijatu' jedhiitii gara garee nageenya qabuu deemi.",
        keyTakeaway: "Daangaan ofitti amanamummaa qabu siinis ta'e hiriyoota kee ni eega.",
      },
      {
        title: "Deeggarsa taajjabaa nageenya qabu (D 3n)",
        body: "Yeroo shororkeessuun mul'atu filannoo nageenya qabu filadhu: haalicha tasgabbiidhaan addaan kutuu (Distract), barsiisaa/ga'eessa beeksisuu (Delegate), ykn booda kophaatti nama miidhame gaafachuu (Check In).",
        simpleBody: "Gargaaraa nageenyaa ta'i: tasgabbiidhaan xiyyeeffannoo jijjiiri, barsiisaa waami ykn booda haala nama sanaa gaafadhu.",
        keyTakeaway: "Gonkumaa balaa qaamaa keessa of hin galchin — nageenyi ni dursa.",
      },
    ],
    activity: {
      title: "Yaada Dhuunfaa Taajjabaa",
      prompt: "Marii garee keessatti barataa itti qoosame deeggaruuf wanti tasgabbiidhaan kophaatti itti himuu dandeessu tokko maali?",
      reflectionPrompt: "Fakkeenya: 'Akkam, mariin sun sirrii hin turre. Nageenya qabdaa?' (Astaantaa kee qofa irratti olkaa'ama.)",
    },
    transcript:
      "Kora: Yeroo namni tokko miidhamu wal-loluun si hin barbaachisu — xiyyeeffannoo jijjiiri, ga'eessatti himi ykn booda kophaatti gaafadhu.",
    quiz: [
      {
        question: "Kutaalee gidduutti barataan tokko yeroo marfamee itti qoosamu argita. Tarkaanfiin taajjabaa nageenya qabu isa kami?",
        options: [
          "Waraabanii interneetii irratti maxxansuu",
          "Tasgabbiidhaan xiyyeeffannoo jijjiiruu ykn dafanii barsiisaa amanamaa waamuu",
          "Akka sitti hin qoosamneef waliin kolfuu",
        ],
        explanation: "Xiyyeeffannoo jijjiiruun ykn ga'eessa amanamaa hirmaachisuun jeequmsa osoo hin dabalin miidhaa nageenyaan dhaaba.",
      },
    ],
  },
  "teen-em-1": {
    moduleTitle: "Kutaa 2: Mirga Kee Seera Itoophiyaa Keessatti",
    moduleTag: "Gaa'ila Yeroo Malee • Hayyama",
    settingTag: "Mana fi Hawaasa",
    title: "6. Gaa'ila fedhii koo malee qophaa'e (Tigist, waggaa 14)",
    shortDescription:
      "Umuriin gaa'ilaaf xiqqaan waggaa 18 dha; gaa'illi fedhii bilisaa lamaan isaanii barbaada.",
    rememberTakeaway: "Gaa'illi hayyama bilisaa fi ga'eessummaa (18+) barbaada; hiriyoota mana barumsaa dafii qunnami.",
    learningObjectives: [
      "Gaa'illi hayyama bilisaa fi guutuu malee taasifamu mirga bu'uuraa akka cabsu hubachuu.",
      "Barsiisaa amanamaa ykn garee mana barumsaa dafanii beeksisuuf mala nageenya qabu adda baasuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Yeroo karoorri maatii balbala cufame duubatti godhamu",
        body: "Meeroon umuriin ishee 15 taate firootni mooraa keessatti makara booda qophii cidhaa yeroo haasa'an dhageessi — namni tokkollee yaada ishee hin gaafanne ykn waa'ee qormaata kutaa 9 ishee hin kaasne.",
        simpleBody: "Meeroon firootni ishee osoo ishee hin gaafatin gaa'ila isheef karoorfatan dhageessi.",
        keyTakeaway: "Callisuun ykn aadaan maatii gonkumaa hayyama bilisaa kee hin bakka bu'u.",
      },
      {
        title: "2. Baradhu: Eegumsa hayyamaa fi umurii seeraa",
        body: "Akkaataa Seera Maatii Itoophiyaa Foyyeeffame (Labsii Lakk. 213/2000) jalatti, gaa'illi hayyama bilisaa fi guutuu lamaan isaanii kan barbaadu yoo ta'u, umuriin gaa'ilaaf xiqqaan waggaa 18 jedhamee kaa'ameera. Waajjiraaleen raawwachiisaa fi daandiin gabaasaa aanaa hundatti mirkanaa'uu qabu.",
        simpleBody: "Umuriin gaa'ilaa seeraa xiqqaan waggaa 18 dha, lamaan isaanii bilisaan walii galuu qabu.",
        keyTakeaway: "Dargaggeessi waggaa 18 gadii kamuu seeraan dirqamaan gaa'ilatti galuu hin danda'u.",
      },
      {
        title: "3. Qoradhu: Dafanii tarkaanfii fudhachuun filannoowwan banaa godha",
        body: "Yeroo gaa'illi yeroo malee amma iyyuu mariirra jiru — cidha ykn imala dura — barsiisonni amanamoon, hoogganoonni kilabii durbootaa fi firootni deeggaroo ta'an maatii wajjin nageenyaan mari'achuuf yeroo qabaatu.",
        simpleBody: "Daddaftee barsiisaa amanamaa ykn gorsaa kilabii durbootaatti himi.",
        keyTakeaway: "Dafanii dubbachuun ga'eessota amanamootaaf nageenyaan gargaaruuf yeroo kenna.",
      },
    ],
    activity: {
      title: "Murtee Akeekkachiisa Jalqabaa",
      prompt:
        "Haala uumamaa: Adaadaan kee maatiin ollaa torban dhufu waa'ee gaa'ila durbii kee waggaa 15 mari'achuuf jaarsolii erguu akka barbaadan himti. Tarkaanfiin jalqabaa nageenya qabu maali?",
      choices: [
        {
          label: "Suuta jedhanii barsiisaa amanamaa, gorsaa kilabii durbootaa ykn fira deeggaraa wajjin daddafanii haasa'uu",
          feedback: "Tarkaanfii nageenya qabu. Michuu mana barumsaa ykn maatii dafanii beeksisuun gargaarsa iccitii fi nageenya qabuuf carraa kenna.",
        },
        {
          label: "Hanga ganama cidhaatti eeganii kophaa ummata duratti falmuu",
          feedback: "Hanga daqiiqaa dhumaa eeguun dhiibbaa fi balaa dabala; gargaarsi jalqabaa ga'eessota nageenyaa irraa argamu caalaatti nagaa dha.",
        },
      ],
    },
    safeActionCard: {
      title: "Tarkaanfii Nageenyaa & Gargaarsa Amanamaa",
      steps: [
        "Daddaftee barsiisaa amanamaa, gorsaa mana barumsaa ykn qindeessituu kilabii durbootaatti iccitiin himi.",
        "Dhiibbaa hamaa kophaa kee hin mormin; ga'eessa deeggarsa barumsaa naannoo beeku barbaaddadhu.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjira Dhimma Dubartootaa fi Daa'immanii Aanaa kee ykn barsiisaa itti gaafatamaa eegumsa daa'immanii mana barumsaa mirkaneessi.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Gaa'illi waggaa 18 dura hayyama kee malee godhamu gonkumaa sirrii ykn dirqama miti. Dafii barsiisaa amanamaa, gorsaa mana barumsaa ykn fira deeggaraa bira gahi.",
    quiz: [
      {
        question: "Seerri Maatii Foyyeeffame waa'ee umurii gaa'ilaa fi hayyamaa maal jedha?",
        options: [
          "Jaarsoliin yoo walii galan firootni ijoollee waggaa 15f murteessuu danda'u",
          "Umuriin seeraa xiqqaan waggaa 18 yoo ta'u hayyama bilisaa fi guutuu barbaada",
          "Qabxiin mana barumsaa qofti gaa'ilaaf ga'umsa murteessa",
        ],
        explanation: "Seerri maatii Itoophiyaa waggaa 18 umurii gaa'ilaa xiqqaa godhee kaa'eera, hayyama bilisaas ni barbaada.",
      },
      {
        question: "Waa'ee karoora gaa'ila hin barbaadamne barsiisaa amanamaatti himuuf yeroon nageenya qabu yoomi?",
        options: [
          "Akkuma mariin jalqabaa dhaga'ameen daddafanii",
          "Gonkumaa homaa hin dubbatin",
          "Waggoota hedduu booda qofa",
        ],
        explanation: "Dafanii beeksisuun michoonni mana barumsaa fi maatii nageenyaan gidduu seenuuf yeroo kenna.",
      },
    ],
  },
  "teen-em-3": {
    moduleTitle: "Kutaa 2: Mirga Kee Seera Itoophiyaa Keessatti",
    moduleTag: "Gaa'ila Yeroo Malee • Butamuu",
    settingTag: "Imala Mana Barumsaa fi Hawaasa",
    title: "7. Butamuu fi gaa'ila dirqamaa (Telefa)",
    shortDescription:
      "Butamuu fi dirqisiisuun yakka ta'uu fi araarri filannoo miidhamtuu diiguu akka hin dandeenye.",
    learningObjectives: [
      "Telefaa/butamuun gaa'ila sirrii osoo hin taane sarbama cimaa ta'uu adda baasuu.",
      "Qaaniifi dhiibbaa hawaasaa sana booda gaa'ila dirqamaa akka fudhattu godhamu mormuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Sodaachisa booda barattuu wajjin dhaabbachuu",
        body: "Yeroo namni guddaan mana barumsaa booda butamuudhaan sodaachisu, hiriyoonni gareedhaan deemuun barbaachisaa ta'uu Tigistiif yaadachiisu — namni kamuu yoo miidhames qaanii kan ta'u gonkumaa durba miti.",
        simpleBody: "Garee nageenya qabuun deemaa; miidhaan gonkumaa balleessaa miidhamtuu akka hin taane yaadadhaa.",
        keyTakeaway: "Butamuun dirqisiisuu dha malee gonkumaa karaa gaa'ilaa fudhatamaa miti.",
      },
      {
        title: "2. Baradhu: Seera vs. dhiibbaa miidhaa qabu",
        body: "Seerri Yakkaa Itoophiyaa bara 2004 gaa'ilaaf butuu kan adabu yoo ta'u, fooyya'iinsi boodaa immoo qaawwa miidhamtoonni nama isaan bute akka fuudhan dirqisiisu cufeera (keewwattoonni murtaa'an: Wixinee — Mirkaneessa Seeraa Eegaa Jira). Jaarsoliin ykn taajjabdoonni miidhamtuun gaa'ilaan akka 'araaramtu' dirqisiisuu hin qaban.",
        simpleBody: "Butamuun seeraan ala, miidhamtuun kamiyyuu nama ishee bute fuudhuu hin qabdu.",
        keyTakeaway: "Haqaa fi nageenyi kan miidhamtuuti — araara dirqamaa miti.",
      },
      {
        title: "3. Qoradhu: Tarkaanfilee nageenyaa fi gamtaa hiriyaa",
        body: "Cimdiidhaan ykn gareedhaan daandii mul'atu irra deemaa, yeroo itti galtan maatiif himaa, namni tokko yoo bade ykn yoo sodaachifames daddaftanii ga'eessota amanamoo beeksisaa.",
        simpleBody: "Gareedhaan deemaa, namni kamuu yoo sodaachifame daddaftanii ga'eessota amanamoo beeksisaa.",
        keyTakeaway: "Hiriyoonni geengoo imala nageenyaa qindeessuu fi ga'eessota daddafanii beeksisuu danda'u.",
      },
    ],
    activity: {
      title: "Miidhamaa Qeequu Mormuu",
      prompt: "Ollaawwan 'Al tokko durbi yoo fudhatamte, maatiin ishee dubbii hambisuuf cidha irratti walii galuu qabu' jedhu. Dhugaan maali?",
      choices: [
        {
          label: "Soba — butamuun yakka, miidhamtuun kamiyyuu nama ishee bute akka fuutu dirqisiifamuu hin qabdu",
          feedback: "Sirrii dha. Itti gaafatamummaan kan nama butee malee miidhamtuu gaa'ilatti dirqisiisuu miti.",
        },
        {
          label: "Dhugaa — gaa'illi haalicha sirreessa",
          feedback: "Dogoggora — miidhamtuun nama ishee bute akka fuutu dirqisiisuun miidhaa dabala, seera Itoophiyaas ni cabsa.",
        },
      ],
    },
    safeActionCard: {
      title: "Qajeelfama Nageenyaa Ariifachiisaa",
      steps: [
        "Hiriyoota kutaalee amanamoo wajjin daandii ifaa fi namni irra deemuu baay'atu irra deemaa.",
        "Namni kamuu yoo sodaachifame ykn yoo fudhatame daddaftanii maatiitti, bulchiinsa mana barumsaa fi qaamolee naannoo mirkanaa'anitti beeksisaa.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraalee Eegumsa Dubartootaa fi Daa'immanii Poolisii naannoo mirkanaa'anii fi Giddugala Tajaajila Tokkee hospitaalaa fayyadamaa.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Telefaan gonkumaa gaa'ila sirrii miti. Miidhamaa gonkumaa hin qeeqinaa ykn namni gara mana barumsaa deemuu irratti yoo sodaachifame callisaa hin taa'inaa.",
    quiz: [
      {
        question: "Namni tokko yoo butame (telefa), maqaa eeguuf jecha gaa'ilatti dirqisiifamuu qabaa?",
        options: [
          "Lakki — butamuun sarbama seeraan alaa yoo ta'u miidhamtuun gonkumaa balleessaa hin qabdu",
          "Eeyyee — jaarsoliin yeroo hunda gaa'ila ni gaafatu",
          "Yoo mana barumsaa hafte qofa",
        ],
        explanation: "Butamuun dhorkamaa dha; miidhamtoonni nageenya, deeggarsa fi bilisummaa argachuu qabu.",
      },
    ],
  },
  "teen-em-2": {
    moduleTitle: "Kutaa 2: Mirga Kee Seera Itoophiyaa Keessatti",
    moduleTag: "Gaa'ila Yeroo Malee • Sababoota",
    settingTag: "Maatii fi Fayyaa",
    title: "8. Maaliif maatiin kana godhu, dhugumaan immoo maal ta'a",
    shortDescription:
      "Barnoota addaan citu, ulfa yeroo malee fi fistulaa — jaalala durbaaf qabnu barnoota fi fayyaa ishee eegnaan agarsiifna.",
    learningObjectives: [
      "Maatiin maaliif al tokko tokko gaa'ila yeroo malee akka yaadan (hiyyummaa, sodaa, aadaa) hubachuu.",
      "Miidhaa fayyaa, barnootaa fi of danda'uu gaa'illi yeroo malee fidu beekuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Sodaa akka eegumsaatti fakkaatu",
        body: "Maatiin hedduun waa'ee hiyyummaa, nageenya imala dheeraa gara mana barumsaa ykn oduu hawaasaa waan yaadda'aniif durba dafanii heerumsiisuun ishee eega ykn maatii soora jedhanii dogoggoraan amanu.",
        simpleBody: "Maatiin yeroo baay'ee miidhaa fidu illee yaaddoo maallaqaa ykn nageenyaa irraa ka'anii murteessu.",
        keyTakeaway: "Yaaddoo maatii hubachuun michoonni kabaja qaban ogummaadhaan deebii akka kennan gargaara.",
      },
      {
        title: "2. Baradhu: Dhugumaan dargaggoota irratti maal ta'a",
        body: "Gaa'illi yeroo malee yeroo baay'ee barnoota addaan kuta, qaamni dargaggootaa amma iyyuu guddachaa waan jiruuf balaa ulfa yeroo malee dabala, akkasumas dargaggoonni ogummaa galii malee hirkattuu akka ta'an godha. Lakkoofsonni biyyaalessaa naannoo fi bara qorannootiin garaagarummaa qabu (Wixinee — Mirkaneessa Seeraa Eegaa Jira).",
        simpleBody: "Gaa'illi yeroo malee barnoota addaan kuta, fayyaa fi bilisummaa dargaggootaa balaa irra buusa.",
        keyTakeaway: "Mana barumsaa keessa turuun fayyaa yeroo dheeraa fi kabaja maatii eega.",
      },
      {
        title: "3. Qoradhu: Eegumsi caalu jira",
        body: "Durbootaa fi ilmaan dhiiraa mana barumsaa keessatti tursuun, imala mana barumsaa nageenya qabu ijaaruu fi maatii rakkatu deeggarsa barnootaa hawaasaa wajjin walqunnamsiisuun ijoollummaa osoo hin dhaabin nageenya dhugaa kenna.",
        simpleBody: "Deeggarsi mana barumsaa fi imalli nageenya qabu gaa'ila yeroo malee caalaa dargaggoota eega.",
        keyTakeaway: "Barnootni dargaggootaa fi maatii lamaaniifuu wabii dhugaa ijaara.",
      },
    ],
    activity: {
      title: "Yaada Marii Hawaasaa",
      prompt: "Jaarsi tokko 'Gaa'illi yeroo malee egeree durbaa eega' yoo jedhe, yaadni tasgabbaa'aan waa'ee mana barumsaa fi fayyaa ga'eessi amanamaan qooduu danda'u maali?",
      reflectionPrompt: "Astaantaa dargaggeessaa kee qofa irratti iccitiin olkaa'ama.",
    },
    safeActionCard: {
      title: "Daandii Deeggarsaa",
      steps: [
        "Waa'ee balaa fayyaa ulfa yeroo malee gorsaa mana barumsaa ykn hojjetaa ekisteenshinii fayyaa naannoo wajjin haasa'i.",
        "Ga'eessa amanamaa waa'ee sagantaalee deeggarsa kaffaltii barumsaa ykn meeshaalee naannoo gaafadhu.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Hojjettoota ekisteenshinii fayyaa mirkanaa'anii fi itti gaafatamtoota barattoota tursiisuu mari'achiisi.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Maatiin gaa'illi yeroo malee eegumsa fida jedhanii yoo yaadan iyyuu, fayyaa ta'anii turuu fi mana barumsaa xumuruun egeree cimaa ijaara.",
    quiz: [
      {
        question: "Maatiin waa'ee nageenyaa ykn maallaqaa yoo yaadda'an illee maaliif gaa'illi yeroo malee miidhaa fida?",
        options: [
          "Barnoota addaan kuta, dargaggoota guddachaa jiraniifis balaa fayyaa cimaa dabala",
          "Battalumatti kolleejjii seenuu mirkaneessa",
          "Barnoota irratti dhiibbaa homaa hin qabu",
        ],
        explanation: "Gaa'illi yeroo malee barnoota, of danda'uu fi fayyaa dargaggootaa jeeqa.",
      },
    ],
  },
  "teen-em-4": {
    moduleTitle: "Kutaa 2: Mirga Kee Seera Itoophiyaa Keessatti",
    moduleTag: "Gaa'ila Yeroo Malee • Dhiibbaa Dinagdee",
    settingTag: "Dinagdee Maatii",
    title: "9. Dhiibbaa gaa'ilaa: gaadhee, dhaala fi liqii",
    shortDescription:
      "Daa'imni waan kaffaltiin jijjiiramu miti — filannoowwan akka nyaata mana barumsaa fi deggersa hawaasaa.",
    learningObjectives: [
      "Liqiin, gaadheen ykn dhaalni akkamitti akka meeshaa dhiibbaa miiraatti fayyadamamuu danda'u hubachuu.",
      "Daa'immanii fi dargaggoonni liqii maatii kaffaluuf jijjiiramuu akka hin dandeenye beekuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: 'Yeroo hongee nu gargaaran'",
        body: "Eessumni Haanaa bara darbe yuniformii mana barumsaa fi midhaan kaffalee, sana booda Haanaan ilma michuu isaa fuudhuudhaan abboomamuu akka qabdu akeeke. Haanaan galata kaffaluuf qabamteetti — hanga gorsaan mana barumsaa ishee kennaan jireenya namaa akka hin binne ibsutti.",
        simpleBody: "Kennaan maatii ykn liqiin gonkumaa mirga filannoo dargaggeessaa bituu hin danda'u.",
        keyTakeaway: "Galanni ykn liqiin nama kamiifuu abbummaa egeree kee irratti hin kennu.",
      },
      {
        title: "2. Baradhu: Dhiibbaa dinagdee adda baasuu",
        body: "Kennaan, maallaqni callaa, horiin ykn liqiin maatii hin kaffalamne gonkumaa akka waliigaltee dargaggeessa gaa'ilaaf dirqisiisuutti ilaalamuu hin qabu. Hayyamni bilisaa dhiibbaa malee ta'uu qaba.",
        simpleBody: "Kennaan ykn maallaqni hayyama bilisaa dhiibbaa hin qabne bakka bu'uu hin danda'u.",
        keyTakeaway: "Kabajni namummaa liqiidhaan bitamuu ykn jijjiiramuu hin danda'u.",
      },
    ],
    activity: {
      title: "Dhiibbaa Maallaqaa Adda Baasuu",
      prompt: "Firri tokko 'Kaffaltii mana barumsaa kee kaffalleerra, kanaaf amma gaa'ila kana fudhachuu qabda' jedha. Kana akkamitti ilaaluu qabda?",
      choices: [
        {
          label: "Dhiibbaa dinagdee sirrii hin taane — kennaan ykn kaffaltiin mirga fi hayyama dargaggeessaa hin haqu",
          feedback: "Sirrii dha. Deeggarsi barumsaa gonkumaa to'annoo jireenya dargaggeessaa irratti hin bitu.",
        },
        {
          label: "Waljijjiirraa haqa qabeessa dargaggeessi hundi fudhachuu qabu",
          feedback: "Namni kamuu kaffaltii, kennaa ykn liqiidhaan jijjiiramuu hin danda'u.",
        },
      ],
    },
    safeActionCard: {
      title: "Tarkaanfii Yeroo Liqiidhaan Dhiibamtu",
      steps: [
        "Waa'ee sodaachisa maallaqaa barsiisaa amanamaatti, gorsaa mana barumsaa ykn miseensa maatii deeggaraatti ifatti himi.",
        "Gaa'ila dirqamaa fudhachuu mannaa ga'eessota waa'ee gargaarsa kaffaltii mana barumsaa seera qabeessaa ykn sagantaalee deeggarsa dargaggootaa gaafadhu.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Kennaan, gaadheen ykn liqiin gonkumaa hayyama dargaggeessaa hin bitu. Yoo maallaqni si dhiibuuf oole gorsaa amanamaa ykn fira irraa gargaarsa gaafadhu.",
    quiz: [
      {
        question: "Liqiin maatii ykn kennaan dargaggeessa waggaa 18 gadii seeraan gaa'ilatti dirqisiisuu danda'aa?",
        options: [
          "Lakki — dargaggoonni maallaqa, kennaa ykn liqii irraa kan ka'e gaa'ilatti dirqisiifamuu hin danda'an",
          "Eeyyee — yoo yaadannoo keessatti barreeffame",
          "Yeroo boqonnaa mana barumsaa qofa",
        ],
        explanation: "Hayyamni maallaqaan, gaadheedhaan ykn liqiidhaan dirqisiifamuu hin danda'u.",
      },
    ],
  },
  "teen-em-6": {
    moduleTitle: "Kutaa 2: Mirga Kee Seera Itoophiyaa Keessatti",
    moduleTag: "Gaa'ila Yeroo Malee • Deeggarsa & Deebi'uu",
    settingTag: "Fayyaa fi Barnoota Itti Fufaa",
    title: "10. Dura heerumte ykn haadha dargaggoo ta'uu",
    shortDescription:
      "Tajaajila fayyaa eessaa argachuu, akkamitti gara barnootaatti deebi'uu fi nageenya mana keessaa.",
    learningObjectives: [
      "Tuffii dargaggoota duraan heeruman ykn haadholii dargaggoo irratti godhamu mormuu.",
      "Tarkaanfilee qabatamaa gara tajaajila fayyaa, nageenya miidhaa irraa fi barnoota itti fufuutti geessan beekuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Kabajaan deebi'uu",
        body: "Qaalkidaan umuriin ishee 17 taate bara darbe erga deessee booda barnoota galgalaa ykn deebi'ee seenuutti yoo deebite barattoonni kutaan natti kolfu jettee sodaattee turte. Gargaarsa hojjetaa fayyaa fi itti gaafatamaa mana barumsaa deeggaraa ta'aniin amma iyyuu mana barumsaa keessatti iddoo akka qabdu barte.",
        simpleBody: "Qaalkidaan deeggarsa fayyaa argatti, qaanii malees gara mana barumsaatti deebiti.",
        keyTakeaway: "Sababa heerumteef ykn daa'ima guddistuuf gonkumaa gatii kee ykn mirga barachuu kee hin dhabdu.",
      },
      {
        title: "2. Baradhu: Fayyaa, of danda'uu fi eegumsa miidhaa",
        body: "Heerumuun jechuun miidhaan, salphinni ykn tajaajila fayyaa dhorkachuun fudhatama qaba jechuu MITI. Haadholiin dargaggoo fi dargaggoonni heeruman daawwannaa fayyaa ulfaa fi da'umsa boodaa, gargaarsa kunuunsa daa'immanii fi eegumsa miidhaa irraa argachuu qabu.",
        simpleBody: "Gaa'illi gonkumaa miidhaa ykn tajaajila fayyaa fi barnoota dhorkachuu hin hayyamu.",
        keyTakeaway: "Kabajni, kunuunsi fayyaa fi eegumsi miidhaa irraa nama hundaaf ni mala.",
      },
    ],
    activity: {
      title: "Haadholii Dargaggoo Baga Nagaan Deebitan Jechuu",
      prompt: "Hiriyoonni waggaa 16 kan dhiheenya haadha taate ammas mana barumsaa deemuuf yaaluu qabaa laata jettee si gaafatti. Ergaan baay'ee gargaaru maali?",
      choices: [
        {
          label: "Barnoonni ishee amma iyyuu barbaachisaa ta'uu jaalalaan jajjabeessii barsiisaa deeggaraa ykn hojjetaa fayyaa wajjin akka haasoftu gargaari",
          feedback: "Deeggarsi hiriyaa jajjabeessaa fi loogii irraa bilisa ta'e balbaloota banaa godha!",
        },
        {
          label: "Haadholii dargaggootiif manni barumsaa xumurameera jedhii itti himi",
          feedback: "Loogiin dargaggoota nageenyaa fi egeree amma iyyuu isaanif malu irraa fageessa.",
        },
      ],
    },
    safeActionCard: {
      title: "Deeggarsa Dargaggoota Heerumanii fi Haadholii Dargaggootiif",
      steps: [
        "Waa'ee deeggarsa fayyaa haadholii fi dargaggootaa nageenya qabu keellaa fayyaa naannoo ykn narsii kilinikaa gaafadhu.",
        "Filannoowwan barumsaa mijatoo/deebi'anii seenuu irratti itti gaafatamaa mana barumsaa ykn gorsaa wajjin haasa'i.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Yoo dargaggummaatti duraan heerumte ykn daa'ima guddiftu ta'es, egereen kee hin xumuramne. Kunuunsa fayyaa, nageenya miidhaa irraa fi karaa simannaa gara barnootaatti deebi'u argachuu qabda.",
    quiz: [
      {
        question: "Yoo shamarreen tokko duraan heerumte ykn haadha dargaggoo taate, dhugaan itti fufu maali?",
        options: [
          "Amma iyyuu kunuunsa fayyaa, miidhaa irraa bilisa ta'uu fi barnoota itti fufuuf deeggarsa argachuu qabdi",
          "Mirga gargaarsa yaalaa ni dhabdi",
          "Miidhaan gaa'ila keessaa dhuunfaa waan ta'eef gargaaramuu hin danda'u",
        ],
        explanation: "Dargaggeessi hundi kabaja namummaa guutuu, tajaajila fayyaa fi miidhaa irraa bilisummaa qaba.",
      },
    ],
  },
  "teen-school-1": {
    moduleTitle: "Kutaa 3: Mana Barumsaa fi Jireenya Guyyaa Guyyaa",
    moduleTag: "Nageenya Mana Barumsaa • Aangoo Seeraan Ala Fayyadamuu",
    settingTag: "Kutaa Barumsaa fi Qabxii",
    title: "11. Qabxii argachuuf saalaa fi «Sugar Daddy»",
    shortDescription:
      "Gadi-fageessuu aangoo ta'uu, barataan gonkumaa balleessaa hin qabne, fi waajjira dubartootaa/poolisitti gabaasuu.",
    learningObjectives: [
      "Qabxii argachuuf saal-qunnamtii gaafachuu ykn sodaachisa qabxii akka sarbama aangoo cimaatti adda baasuu.",
      "Hojjetaa amala hin taane qabu kutaa duwwaa keessatti kophaa gonkumaa wal-arguu dhiisuu beekuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Dhiibbaa balbala waajjiraa duubaa",
        body: "Qormaata walakkaa erga kufee booda, leenjisaan guddaan tokko sa'aatii hojii booda gamoo kuusaa duubatti kophaatti yoo na argite 'qabxii Tigist sirreessuu' nan danda'a jedhee akeeka. Tigist qabxiin kan argamu qo'annoodhaan malee gatii dhuunfaatiin akka hin taane yaadatti.",
        simpleBody: "Barsiisaan tokko faayidaa dhuunfaatiin qabxii jijjiiruu akeeka — kun aangoo seeraan ala fayyadamuu dha.",
        keyTakeaway: "Barsiisaan ykn hojjetaan kamuu mirga faayidaa dhuunfaatiif qabxii jijjiiruu hin qabu.",
      },
      {
        title: "2. Baradhu: Aangoo seeraan ala fayyadamuun gonkumaa balleessaa barataa miti",
        body: "Barattoonni qabxii fi eebbaaf barsiisota irratti waan hirkatanif, qabxiidhaan sodaachisuun haqa irraa kan fagaate dha. Itti gaafatamummaan %100 ga'eessa aangoo seeraan ala fayyadamu irra jira.",
        simpleBody: "Aangoo seeraan ala fayyadamuun yeroo hunda balleessaa ga'eessichaa ti — gonkumaa kan barataa miti.",
        keyTakeaway: "Yeroo ga'eessi tokko sirrii hin taaneen dhihaatu gonkumaa kutaa adda baafame kophaa hin deemin.",
      },
    ],
    activity: {
      title: "Deebii Nageenyaa Dhiibbaa Qabxiitiif",
      prompt: "Barsiisaan tokko 'waa'ee qabxii qormaataa mari'achuuf' mooraa alatti kophaatti akka wal-argitan ergaa siif erga. Nageenyi caalu maali?",
      choices: [
        {
          label: "Wal-arguu kophaa diduu, ergaawwan nageenyaan olkaa'uu fi maatii ykn barsiisaa dubartii/daayireektara amanamaa wajjin gabaasuu",
          feedback: "Nageenya qabaa fi cimaa! Ragaalee eeguun fi michoota mana barumsaa/maatii amanamoo hirmaachisuun si eega.",
        },
        {
          label: "Barsiisicha akka hin mufachiisneef dafanii kophaa deemuu",
          feedback: "Nama daangaa qoratu wajjin iddoo kophaa keessatti gonkumaa kophaa hin argamin.",
        },
      ],
    },
    safeActionCard: {
      title: "Tarkaanfilee Nageenyaa Sarbama Aangoo",
      steps: [
        "Marii barnootaatiif yeroo hunda balballi banaa ta'uu ykn hiriyaa kutaa/maatii fiduu cimsii gaafadhu.",
        "Ergaawwan/yaadannoowwan olkaa'ii barsiisaa amanamaa, daayireektara mana barumsaa ykn maatiin gabaasi.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Qabxiidhaaf saal-qunnamtii gaafachuun aangoo seeraan ala fayyadamuu dha. Wal-ga'ii kophaa irraa fagaadhu, ergaawwan nageenyaan olkaa'i, maatii ykn hooggana mana barumsaa amanamaa wajjin dubbadhu.",
    quiz: [
      {
        question: "Hojjetaan tokko kophaatti yoo hin argamne ykn faayidaa hin barbaadamne yoo hin fudhanne qabxii nan gadi buusa jedhee yoo sodaachise balleessaan kan eenyuuti?",
        options: [
          "Hojjetaa aangoo seeraan ala fayyadamu — ga'eessota amanamoo wajjin nageenyaan gabaasi",
          "Barataa cimsee qo'ate",
          "Lamaanuu walqixa",
        ],
        explanation: "Aangoo seeraan ala fayyadamuun guutummaatti itti gaafatamummaa nama aangoo qabuu ti.",
      },
    ],
  },
  "teen-school-4": {
    moduleTitle: "Kutaa 3: Mana Barumsaa fi Jireenya Guyyaa Guyyaa",
    moduleTag: "Nageenya Mana Barumsaa • Nagaa",
    settingTag: "Naamusa Mana Barumsaa fi Hiriyoota",
    title: "12. Adaba qaamaa, ofitti tuffii fi shororkeessuu",
    shortDescription:
      "Adaba fi miidhaa addaan baasuu; akkamitti nageenya qabuun gabaasuun akka danda'amu.",
    learningObjectives: [
      "Adabni qaamaa fi tuffiin nageenya fi barnoota akka miidhan hubachuu.",
      "Karaalee gaarii manneen barnootaa fi barattoonni buleeyyiin barattoota haaraa ittiin simatan beekuu.",
    ],
    slides: [
      {
        title: "1. Baradhu: Naamusa kabaja qabu vs. miidhaa qaamaa",
        body: "Heerri Mootummaa FDRI Keewwata 36 daa'imman manneen barnootaa fi dhaabbilee keessatti adaba qaamaa ykn gocha gara-jabeessaa fi namummaa hin qabne irraa eega (qajeelfamoonni sadarkaa mana barumsaa: Wixinee — Mirkaneessa Seeraa Eegaa Jira). Barattoota rukutuun ykn salphisuun barumsa dhugaa osoo hin taane sodaa uuma.",
        simpleBody: "Keewwatni 36 dargaggoota adaba qaamaa irraa eega; sodaan gonkumaa barumsa dhugaa hin gargaaru.",
        keyTakeaway: "Hokkarri mana barumsaa keessaa — ga'eessotaan ta'e barattoota tuffataniin — fudhatama hin qabu.",
      },
      {
        title: "2. Qoradhu: Tuffii fi shororkeessuu buleeyyii dhaabuu",
        body: "Barattoonni buleeyyiin maallaqa gaafachuun, humnaan boorsaa baachisuun ykn barattoota kutaa 9 haaraa sodaachisuun shororkeessuu dha malee 'aadaa' miti. Buleeyyii kabaja qaban wajjin dhaabbadhaa, sodaachisa itti fufiinsa qabu hojjettoota mana barumsaa amanamootti himaa.",
        simpleBody: "Barattoota haaraa dararuun shororkeessuu dha malee aadaa miti — hiriyoota deeggaraatii hojjettoota amanamootti himaa.",
        keyTakeaway: "Barattoonni buleeyyiin dararuu mannaa gorsituu ta'uu filachuu danda'u.",
      },
    ],
    activity: {
      title: "Marsaa Dararaa Cabsuu",
      prompt: "Barattoonni buleeyyiin kutaa keessaniin 'Barataan haaraan hundi ji'a tokkoof boorsaa keenya baachuu fi maallaqa ciree kaffaluu qaba' jedhu. Tarkaanfii gaariin maali?",
      choices: [
        {
          label: "Hiriyoota wajjin gareedhaan turuu, saamicha tasgabbiidhaan diduu fi barsiisaa amanamaa ykn maatii beeksisuu",
          feedback: "Sirrii dha! Dararuun kophaa ta'uu fi callisuu irratti guddada — hiriyoonni + hojjettoonni amanamoon ni dhaabu.",
        },
        {
          label: "Amma fudhatanii barattoota kutaa 9 bara dhufuu irratti waan wal fakkaatu gochuu",
          feedback: "Dararuu irra deebi'uun mana barumsaa nageenya qabu ijaaruu mannaa shororkeessuu itti fufsiisa.",
        },
      ],
    },
    safeActionCard: {
      title: "Yeroo Shororkeessuun Mana Barumsaa ykn Adabni Cimaan Si Mudatu",
      steps: [
        "Mooraa mana barumsaa kophaa ta'e keessatti kophaa hin ta'in; kutaalee fi barsiisota bira turi.",
        "Yeroo dararuun ykn miidhaan qaamaa raawwatamu maatii fi hooggana mana barumsaa amanamaa wajjin haasa'i.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Adabni qaamaa fi dararuun buleeyyii barumsaa fi nageenya miidhu. Sodaachisuu irra gorsummaa filadhuutii hojjettoota amanamootti himi.",
    quiz: [
      {
        question: "Itoophiyaa keessatti daa'immanii fi dargaggoota adaba gara-jabeessa ykn qaamaa irraa kan eegu maali?",
        options: [
          "Heera Mootummaa FDRI Keewwata 36",
          "Aadaa kilabii barattoota buleeyyii",
          "Qabxii qormaataa",
        ],
        explanation: "Heerri Keewwata 36 ifatti daa'imman adaba qaamaa ykn salphina irraa eega.",
      },
    ],
  },
  "teen-school-2": {
    moduleTitle: "Kutaa 3: Mana Barumsaa fi Jireenya Guyyaa Guyyaa",
    moduleTag: "Nageenya Mana Barumsaa • Imala",
    settingTag: "Imala Mana Barumsaa",
    title: "13. Karaa dheeraa gara mana barumsaa fi hojii sobaa",
    shortDescription:
      "Garee ta'anii deemuu, bilbila ga'eessota amanamoo fi of-eeggannoo hojii sobaa.",
    learningObjectives: [
      "Ollaawwanii fi hiriyoota kutaa wajjin sagantaa imala garee qindeessuu.",
      "Konkolaachistoota mana barumsaa biraa irraa geejjiba ykn tola hin gaafatamne diduu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Sulula qaxxaamuranii daqiiqaa 45 deemuu",
        body: "Barattoonni aduun ba'uun dura ykn galgala booda fageenya dheeraa deeman yeroo baay'ee shororkeessuu daandii ykn konkolaachistoota hiriyyummaaf 'geejjiba bilisaa' dhiheessan ni mudatu. Garee imala ganamaa qindeessuun waan hunda jijjiira.",
        simpleBody: "Imalli garee fi daandiiwwan karoorfaman imala dheeraa gara mana barumsaa irratti balaa ni hir'isu.",
        keyTakeaway: "Hiriyoota wajjin deemuu fi geejjiba hin karoorfamne irraa fagaachuun imala nagaa godha.",
      },
      {
        title: "2. Baradhu: Itti gaafatamummaa hawaasaa daandiiwwan irratti",
        body: "Iddoowwan nageenyaa beekamoo — abbootiin suuqii amanamoon, firootni daandii irraa fi hojjettoonni balbala mana barumsaa — yoo hordofaman ykn dararaman iddoo amansiisaa barattoonni seenan kennu.",
        simpleBody: "Daandii kee irratti suuqota nagaa ykn iddoo maatii yeroo kamuu itti gortu adda baafadhu.",
        keyTakeaway: "Daandii dheeraa osoo hin deemin dura iddoowwan nageenyaa kee beeki.",
      },
    ],
    activity: {
      title: "Karoora Imala Nageenyaa",
      prompt: "Konkolaachisaan mootorsayikilii ykn minibaasii barattoota lamaan gara manaatti deeman bira dhaabbatee gaaffii dhuunfaa gaafachaa torban hunda geejjiba bilisaa dhiheessa. Filannoo gaariin maali?",
      choices: [
        {
          label: "Tasgabbiidhaan diduu, daandii guddaa irra waliin deemuu itti fufuu fi maatii fi barsiisota beeksisuu",
          feedback: "Filannoo ogummaa qabu. Tolli bilisaa konkolaachistoota hin beekamne irraa dhufu yeroo baay'ee eegumsa dhokataa qaba.",
        },
        {
          label: "Daqiiqaa 20 qusachuuf kophaa kee geejjiba fudhachuu",
          feedback: "Kophaa konkolaataa hin beekamne seenuun balaa nageenyaa cimaa dabala.",
        },
      ],
    },
    safeActionCard: {
      title: "Tarree Mirkaneeffannaa Nageenya Imalaa",
      steps: [
        "Hiriyoota imala ganamaa fi waaree boodaa ollaa ykn kilabii mana barumsaa wajjin qindeessi.",
        "Ga'eessonni akka to'atan ykn yeroo akka sirreessan bakkeewwan murtaa'oon daandii irratti balaa yoo qabaatan maatii/koree mana barumsaa beeksisi.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Hiriyoota kutaa wajjin deemi, daandii irra iddoo nageenyaa karoorfadhu, geejjiba bilisaa hin mirkanoofne didi.",
    quiz: [
      {
        question: "Imala baadiyyaa ykn magaalaa dheeraa gara mana barumsaatti balaa kan hir'isu maali?",
        options: [
          "Gareedhaan daandii guddaa irra deemuu fi iddoo nageenya ga'eessaa adda baasuu",
          "Namoota hin beekamne irraa geejjiba bilisaa fudhachuu",
          "Eenyuttis osoo hin himin dukkana keessa kophaa deemuu",
        ],
        explanation: "Imalli garee fi iddoon ga'eessota beekamoo nageenya imalaa fooyyessu.",
      },
    ],
  },
  "teen-school-3": {
    moduleTitle: "Kutaa 3: Mana Barumsaa fi Jireenya Guyyaa Guyyaa",
    moduleTag: "Nageenya Mana Barumsaa • Kabaja",
    settingTag: "Meeshaalee Mana Barumsaa fi Kabaja",
    title: "14. Ji'a-ji'aa, mana fincaanii fi qaanii dhaabuu",
    shortDescription:
      "Qeequun shororkeessuu ta'uu fi mana barumsaa irraa deggersa gaafachuu.",
    learningObjectives: [
      "Qaanii marsaa laguu diduu — laguun fayyaa idilee dha malee sababa qoosaa miti.",
      "Kilabiiwwan mana barumsaa karaa mana fincaanii cufamu, adda baafame, dhuunfaa fi paadii ariifachiisaa gaafachuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Ji'a hunda guyyoota afur hafuu",
        body: "Yeroo laguun ishee jalqabu hunda Salaam mana turti sababiin isaas manni fincaanii durbootaa balbala cabe, bishaan hin qabu, ilmaan dhiiraas daandicha bira dhaabbatu. Guyyoota hafuun laguun guutummaatti idilee ta'us suuta suutaan qabxii ishee gadi buusa.",
        simpleBody: "Manni fincaanii mana barumsaa cabe fi qoosuu barattoonni osoo hin barbaachisin kutaa akka hafan godha.",
        keyTakeaway: "Manni fincaanii qulqulluu, dhuunfaa fi cufamu fedhii bu'uuraa nageenyaa fi kabaja mana barumsaa ti.",
      },
      {
        title: "2. Baradhu: Kabaja ilmaan dhiiraa irraa fi meeshaalee nageenya qaban",
        body: "Durbootatti waa'ee laguu qoosuu gosa shororkeessuu barattoota barnootaa baasu dha. Ilmaan dhiiraa fi durboonni bakka mana barumsaa kabaja qabu ijaaruu fi itti gaafatamtoota/koree PTA cufaa, bishaanii fi paadii ariifachiisaa gaafachuu danda'u.",
        simpleBody: "Qoosaa laguu dhaabii mana fincaanii nageenya qabuu fi cufamuuf dubbadhu.",
        keyTakeaway: "Dargaggeessi kamuu sababa mana fincaanii balaa qabuu ykn qoosaa tiin barnoota hafuu hin qabu.",
      },
    ],
    activity: {
      title: "Kabaja Mana Barumsaa Keessatti",
      prompt: "Fooyya'iinsi qabatamaan tokko barattoonni fi PTAn manni fincaanii mana barumsaa nama hundaaf caalaatti nagaa fi dhuunfaa akka ta'u gaafachuu danda'an maali?",
      reflectionPrompt: "Fakkeenya: Cufaa balbalaa hojjetu, gamoowwan adda baafaman, bishaan argachuu fi seera achi dhaabbachuu dhorku.",
    },
    safeActionCard: {
      title: "Deeggarsa Kabaja Mana Barumsaa",
      steps: [
        "Callistee mana barumsaatii bahuu mannaa meeshaalee argachuuf kutaa kilabii durbootaa, narsii mana barumsaa ykn barsiisaa dubartii amanamtuu bira deemi.",
        "Yeroo gara mana fincaanii fagootti deemtu hiriyaa wajjin deemi.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Laguun fayyaa fi idilee dha. Manni fincaanii balaa qabuu fi hin cufamne akkasumas qoosuu barnoota miidha — hoggantoota mana barumsaa meeshaa nageenya qabuu fi dhuunfaa gaafadhaa.",
    quiz: [
      {
        question: "Maaliif hiriyoota kutaa waa'ee laguu qoosuu ykn manni fincaanii balaa qabaachuun dhimma mana barumsaa cimaa ta'a?",
        options: [
          "Kabaja cabsa, barattoonnis guyyoota barnootaa akka hafan taasisa",
          "Barattoonni cimaniitu akka qo'atan gargaara",
          "Qoosaa miidhaa hin qabne dha",
        ],
        explanation: "Kabajni, dhuunfaan fi hiriyoonni kabaja qaban barataa hunda kutaa keessa tursuuf gargaaru.",
      },
    ],
  },
  "teen-school-5": {
    moduleTitle: "Kutaa 3: Mana Barumsaa fi Jireenya Guyyaa Guyyaa",
    moduleTag: "Nageenya Mana Barumsaa • Cufamuu",
    settingTag: "Addaan Cituu Barnootaa",
    title: "15. Mana barumsaa yeroo nageenya hin qabne ykn cufamu",
    shortDescription:
      "Waraanaa, buqqa'insaa fi hongee keessatti iddoo daa'imman mijaa'aa argachuu fi barnootatti deebi'uu.",
    learningObjectives: [
      "Yeroo manni barumsaa yeroof cufamu balaawwan dabalan (gaa'ila yeroo malee, hojii balaa qabu, kophaa ta'uu) adda baasuu.",
      "Yeroo boqonnaa barnootaa adeemsa barachuu fi qunnamtii ga'eessota amanamoo itti fufsiisuu.",
    ],
    slides: [
      {
        title: "1. Baradhu: Cufamuun maaliif saaxilamummaa dabala",
        body: "Yeroo manni barumsaa boqonnaa dheeraaf, walitti bu'iinsaan ykn rakkina dinagdeetiin cufamu, dargaggoonni iddoo nageenyaa guyyaa guyyaa fi barsiisota amanamoo dhabu — kunis yaada gaa'ila yeroo malee, godaansa hojii balaa qabuu fi dhiibbaa daandii dabala.",
        simpleBody: "Cufamuun mana barumsaa dheeraan eegumsa guyyaa guyyaa balleessa, balaa gaa'ila yeroo malee ykn hojii balaa qabu dabala.",
        keyTakeaway: "Gareewwan barnootaa hawaasaa fi qunnamtiiwwan nageenyaa itti fufsiisuun cufamuu mana barumsaa darbuuf gargaara.",
      },
      {
        title: "2. Qoradhu: Nageenyaan walqunnamaa turuu",
        body: "Dubbisa of-line ykn gareewwan barnootaa raadiyoo/SMS hiriyoota amanamoo wajjin itti fufi, firoota nageenya qaban ykn gorsitoota dargaggootaa wajjin wal-argi, akkasumas carraa hojii tasaa magaalaa biraa keessatti dhiyaatu kamuu qoradhu.",
        simpleBody: "Gorsitoota nageenya qaban wajjin qunnami, carraa hojii magaalaa alaa tasaa dhufus gaafadhu.",
        keyTakeaway: "Adeemsi nageenya qabuu fi gorsitoonni amanamoon hanga kutaan banamutti egeree lubbuun tursiisu.",
      },
    ],
    activity: {
      title: "Karoora Itti Fufiinsaa",
      prompt: "Manni barumsaa ji'a lamaaf yoo dhaabate, maatii ykn ollaa kee keessaa eenyutu kitaabotaa fi gochaalee nageenya qaban wajjin walqunnamtee akka turtu si gargaaruu danda'a?",
      reflectionPrompt: "Astaantaa dargaggeessaa kee qofa irratti iccitiin olkaa'ama.",
    },
    safeActionCard: {
      title: "Yeroo Manni Barumsaa Cufamu",
      steps: [
        "Barsiisota amanamoo, gorsitoota hawaasaa ykn ga'eessota maatii nageenya qaban wajjin yeroo hunda walqunnami.",
        "Osoo hin imalin dura himannaa hojii ykn bakka jijjiiruu kamuu maatii fi jaarsolii hawaasaa amanamoo wajjin mirkaneessi.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Gamoowwan mana barumsaa yoo cufaman illee, nageenyi kee fi barnoonni kee barbaachisaa dha. Gorsitoota amanamoo wajjin qunnami, carraa imala tasaa balaa qabus gaafadhu.",
    quiz: [
      {
        question: "Maaliif cufamuun mana barumsaa nageenya dargaggootaaf xiyyeeffannoo dabalataa barbaada?",
        options: [
          "Dargaggoonni to'annoo barsiisaa guyyaa guyyaa dhabu, dhiibbaa gaa'ila yeroo malee ykn hojii balaa qabuu olaanaas ni mudatu",
          "Gamoowwan yoo cufaman balaawwan ni badu",
          "Yeroo cufamuu seeronni ni dhaabatu",
        ],
        explanation: "Gorsitoota nageenya qabanii fi gareewwan qo'annoo wajjin walqunnamuun balaa cufamuu hir'isuuf gargaara.",
      },
    ],
  },
  "teen-boys-1": {
    moduleTitle: "Kutaa 1: Miidhaa Saalaa (GBV) fi Walii Galtee Hubachuu",
    moduleTag: "Ilmaan Dhiiraa • Dhiirummaa Fayyaa Qabu",
    settingTag: "Dhiibbaa Hiriyaa fi Hawaasaa",
    title: "4. Ilmaan Dhiiraa: Dhiibbaa dhugaatii, jimaa fi dhiirummaa",
    shortDescription:
      "Dhiirummaa dhugaa ta'uu mirkaneessuuf dhugaatii, jimaa ykn wal-lolaa irratti dhiibbaa jiru diiguu.",
    learningObjectives: [
      "Dhiibbaa miidhaa qabu kan ilmaan dhiiraa loluu, dhugaatii, jimaa ykn mo'achuudhaan dhiirummaa akka mirkaneessan himu adda baasuu.",
      "Fayyaa miiraa fi of-to'annoo tasgabbaa'aa akka cimina dhugaatti beekuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Mana kubbaa taphaa ala barumsa booda",
        body: "Dargaggoonni gurguddoon Yonaas waggaa 15 'Kottaa nu wajjin dhugaa fi jimaa qama'aa — ijoolleen xixiqqoon qofti qo'achuuf kallattiin gara manaatti galu!' jedhanii qoru. Yonaas dhugaatiin alkoolii fi lolli galma kubbaa miilaa fi murtii ifaa isaa akka balleessan beeka.",
        simpleBody: "Dargaggoonni gurguddoon Yonaas cimaa fakkaachuuf akka dhugu, jimaa qama'u ykn lolu qoru.",
        keyTakeaway: "Qormaata balaa qabutti lakki jechuun harka kennachuu caalaa onnee barbaada.",
      },
      {
        title: "2. Baradhu: Ciminni dhugaan fayyaa sammuu fi qaamaa eega",
        body: "Eegumsi miidhaa qabu dargaggoonni dhiiraa dhiphina akka dhoksan, qormaata balaa qabu akka hordofan ykn durboota akka badhaasaatti akka ilaalan hima. Ciminni dhugaan fayyaa kee eeguu, hayyama kabajuu, aarii abbootii malee to'achuu fi galma kee irratti xiyyeeffachuu dha.",
        simpleBody: "Ciminni dhugaan sammuu keef yaaduu, warra kaan kabajuu fi of to'achuu dha.",
        keyTakeaway: "Dhiirummaan qulqullinaa fi kunuunsaan madaalama malee wantoota sammuu hadoochan ykn lolaan miti.",
      },
    ],
    activity: {
      title: "Tooftaa Ba'umsaa Tasgabbaa'aa",
      prompt: "Hiriyoonni barumsa booda alkoolii ykn jimaa diduu keetiif sitti kolfu. Deebiin tasgabbaa'aan kabaja kee eeguu fi nageenyaan bahu maali?",
      choices: [
        {
          label: "'Har'a anaaf hin ta'u — shaakala/qo'annoo qaba' jedhii gara hiriyoota nageenya qaban ykn manaatti deemi",
          feedback: "Ba'umsa cimaa! Osoo hin falmin murtoo kee tasgabbiidhaan qabachuun nageenya kee eega.",
        },
        {
          label: "Namni dadhabaa akka siin hin jenneef al tokko harka kennachuu",
          feedback: "Qormaata balaa qabuuf harka kennachuun hiriyoonni filannoo kee irratti to'annoo akka argatan godha.",
        },
      ],
    },
    safeActionCard: {
      title: "Dhiibbaa Araadaa fi Jabinaa To'achuu",
      steps: [
        "Jecha ba'umsaa gabaabaa fi tasgabbaa'aa qopheeffadhuutii gara hiriyoota nageenya qaban, leenjisaatti ykn manaatti deemi.",
        "Yoo dhiphinni ykn dhiibbaan hiriyaa ulfaate leenjisaa, barsiisaa ykn jaarsa maatii wajjin ifatti haasa'i.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Ciminni dhugaan abbootiidhaan, alkooliidhaan, jimaadhaan ykn dhaadachuudhaan hin mirkanaa'u. Sammuu kee eegi, galma kee qabadhu, hiriyoota daangaa kee kabajan filadhu.",
    quiz: [
      {
        question: "Himni khuraafaata dhiirummaa miidhaa qabu mormu isa kami?",
        options: [
          "Ciminni dhugaan of-to'annoo, hayyama kabajuu fi fayyaa sammuuf yaaduu dabalata",
          "Ilmaan dhiiraa dhugaan loluu fi dhuguudhaan jabina mirkaneessu",
          "Gargaarsa gaafachuun dadhabina agarsiisa",
        ],
        explanation: "Qaroominni miiraa, hayyamni fi fayyaan cimina dhugaa calaqqisiisu.",
      },
    ],
  },
  "teen-boys-2": {
    moduleTitle: "Kutaa 5: Haqa, Deeggarsa & Bilbila Gargaarsaa",
    moduleTag: "Ilmaan Dhiiraa • Gargaarsa Barbaaduu",
    settingTag: "Nageenya Dhuunfaa fi Amanamummaa",
    title: "18. Gargaarsa gaafachuun humna — Dargaggoota gurguddoo irraa eeguu",
    shortDescription:
      "Tikaa horii, mana jireenyaa ykn jireenya daandii irratti miidhaa himuu fi gargaarsa argachuu.",
    learningObjectives: [
      "Ilmaan dhiiraa fi dargaggoonnis miidhaa, dirqisiisuu fi saamicha saalaa mudachuu akka danda'an beekuu.",
      "Qaanii mo'anii ga'eessota amanamoo, hojjettoota fayyaa ykn gorsitoota bira nageenyaan gahuu.",
    ],
    slides: [
      {
        title: "1. Baradhu: Ilmaan dhiiraas eegumsa argachuu qabu",
        body: "Hawaasni yeroo baay'ee sobaan ilmaan dhiiraa 'miidhamuu hin danda'an' ykn 'waan hunda callisaan danda'uu qabu' jedhee yaada. Dhugaatti garuu dargaggoonni gurguddoon, leenjiftoonni, hojjechiistonni ykn ga'eessonni dargaggoota dhiiraa miidhuu, sodaachisuu ykn saamuu danda'u — miidhaan immoo gonkumaa balleessaa miidhamaa miti.",
        simpleBody: "Ilmaan dhiiraas dargaggoota gurguddoo ykn ga'eessota irraa miidhaa ykn dhiibbaa mudachuu danda'u — gonkumaa balleessaa kee miti.",
        keyTakeaway: "Callisuun miidhaa geessistoota eega; dubbachuun si eega.",
      },
      {
        title: "2. Qoradhu: Qaanii malee gargaarsa nageenya qabu",
        body: "Bal'ina hundumaa nama hundumaaf qooduun si hin barbaachisu — ga'eessa amanamaa TOKKO (maatii, gorsaa mana barumsaa, narsii, eessuma ykn leenjisaa) filadhuutii salphaatti jalqabi: 'Namni tokko nageenyi akka natti hin dhagahamne godhaa jira, gargaarsa nan barbaada.'",
        simpleBody: "Ga'eessa amanamaa tokko — maatii, narsii, gorsaa ykn barsiisaa — filadhuutii iccitiin dubbadhu.",
        keyTakeaway: "Deeggarsa barbaaduun tarkaanfiiwwan onnee qabeeyyii dargaggeessi fudhachuu danda'u keessaa tokko dha.",
      },
    ],
    activity: {
      title: "Ga'eessa Amanamaa Adda Baasuu",
      prompt: "Yoo dhiibbaan ykn balaan sitti dhagahame iccitiin wajjin haasa'uu dandeessu ga'eessa amanamaa tokko (maatii, eessuma, barsiisaa, leenjisaa ykn hojjetaa fayyaa) moggaasi.",
      reflectionPrompt: "Astaantaa dargaggeessaa kee qofa irratti iccitiin olkaa'ama.",
    },
    safeActionCard: {
      title: "Deeggarsa Dargaggoota Dhiiraatiif",
      steps: [
        "Yaadadhu: miidhaan ykn dirqisiisuun gonkumaa karaa keetiin mallattoo dadhabinaa ykn balleessaa miti.",
        "Ga'eessa amanamaa, gorsaa mana barumsaa ykn hojjetaa fayyaa dargaggootaaf mijatu wajjin iccitiin haasa'i.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Miidhaan hiriyoota gurguddoo ykn ga'eessota irraa dhufu ilmaan dhiiraa irrattis ni raawwatama — gonkumaa balleessaa kee miti. Ga'eessa amanamaa tokkotti himuun callisuu nageenyaan cabsa.",
    quiz: [
      {
        question: "Dargaggeessi guddaan ykn ga'eessi tokko gurbaa dargaggoo tokko yoo sodaachise, yoo dirqisiise ykn yoo miidhe dhugaan maali?",
        options: [
          "Gonkumaa balleessaa gurbaa miti, ga'eessa amanamaa ykn hojjetaa fayyaatti himuun onnee fi sirrii dha",
          "Ilmaan dhiiraa miidhaa kophaa callisaan dandamachuu qabu",
          "Gargaarsa gaafachuun akka dargaggeessaatti kufuu jechuu dha",
        ],
        explanation: "Saala osoo hin qoodin dargaggeessi hundi eegumsa, amanamuu fi gargaarsa nageenya qabu argachuu qaba.",
      },
    ],
  },
  "teen-boys-3": {
    moduleTitle: "Kutaa 5: Haqa, Deeggarsa & Hiriyaa Eeguu",
    moduleTag: "Ilmaan Dhiiraa • Itti Gaafatamummaa",
    settingTag: "Tarkaanfii Hawaasaa fi Hiriyaa",
    title: "20. Gochaalee garee miidhaa qabu (butuu, tuffii) lakki jechuu",
    shortDescription:
      "Akkamitti nageenya qabuun dhiibbaa garee diduun jijjiirama fiduu akka danda'amu.",
    learningObjectives: [
      "Hirmaannaa garee shororkeessuu, shororkeessuu daandii ykn butuu gargaaruu diduu.",
      "Namni tokko balaa keessa yeroo jiru jaarsolii, barsiisota ykn maatii amanamoo nageenyaan beeksisuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: 'Golee irra dhaabbadhuutii eegi qofa'",
        body: "Namni guddaan beekamu tokko Birhaanuu waggaa 17 'qoosaa ykn dhiibbaa gaa'ilaaf qofa' shamarree gara manaatti galtu marsuuf akka gargaaru gaafata. Birhaanuun miidhaa gargaaruun qaama hokkaraa isa taasisa jedhee hubatee ni dida, duubatti deebi'a, battalumattis barsiisaa amanamaa beeksisa.",
        simpleBody: "Hiriyoonni gurguddoon Birhaanuu nama tokko dararuuf ykn cufuuf akka gargaaru gaafatu — Birhaanuun didee ga'eessa amanamaa beeksisa.",
        keyTakeaway: "Butuu fi shororkeessuu keessatti hirmaachuun ykn dhoksuun jireenya miidha — didii ga'eessota nageenyaa beeksisi.",
      },
      {
        title: "2. Baradhu: Amanamummaan gonkumaa warra kaan miidhuu miti",
        body: "Hiriyyummaan dhugaan gonkumaa hiriyoota kutaa akka sodaachiftu, karaa namaa akka cuftu, durbootatti akka qooftu ykn telefaa keessatti akka gargaartu si hin gaafatu. Fagaachuun fi ga'eessa amanamaa beeksisuun lola malee miidhaa ittisa.",
        simpleBody: "Hiriyoonni dhugaan gonkumaa nama kamuu akka tuffattu, darartu ykn buttu si hin gaafatan.",
        keyTakeaway: "Qulqullina filadhuutii ga'eessota nageenyaa dafii beeksisi.",
      },
    ],
    activity: {
      title: "Dhiibbaa Garee Miidhaa Qabu Diduu",
      prompt: "Gareen dargaggoota gurguddoo barataa xiqqaa osoo sodaachisanii kutaalee gidduu akka cuftu si gaafatu. Maal gochuu qabda?",
      choices: [
        {
          label: "Hirmaachuu didi, battalumatti iddoo sana gadhiisii deemi, barsiisaa ykn waardiyyaa dhihoo jiru beeksisi",
          feedback: "Onnee qabeessaa fi naamusa qabeessa! Diduun fi gargaarsa ga'eessaa argachuun barataa miidhamaa eega.",
        },
        {
          label: "Akka amanamummaa dhabdetti hin mul'anneef dhaabbadhuutii eegi",
          feedback: "Eeguun shororkeessuu gargaara, balaa seeraa fi safuu miidhaa qabu keessas si galcha.",
        },
      ],
    },
    safeActionCard: {
      title: "Yeroo Nama Miidhuuf Dhiibamtu",
      steps: [
        "Battalumatti deemi — gonkumaa shororkeessuu ykn butuuf akka eegduutti ykn gargaaraatti hin dhaabbatin.",
        "Namni tokko balaa irra yoo jiraate battalumatti barsiisaa amanamaa, maatii ykn jaarsa nageenyaa/hawaasaa beeksisi.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Amanamummaan dhugaan gonkumaa akka tuffattu, darartu ykn nama miidhuuf akka gargaartu hin gaafatu. Cimsii didiitii gargaarsa ga'eessa amanamaa fidi.",
    quiz: [
      {
        question: "Hiriyoonni nama tokko dararuuf ykn marsuuf akka gargaaru yoo gaafatan gurbaan dargaggoo maal gochuu qaba?",
        options: [
          "Hirmaachuu diduu, nageenyaan deemuu fi barsiisaa ykn ga'eessa amanamaa beeksisuu",
          "Hiriyyummaa eeguuf al tokko gargaaruu",
          "Gidduu osoo hin seenin waliin kolfuu",
        ],
        explanation: "Miidhaa gargaaruu diduun fi ga'eessa amanamaa beeksisuun nageenya eega.",
      },
    ],
  },
  "teen-media-1": {
    moduleTitle: "Kutaa Bal'ate: Poornoograafii fi Miidiyaan Mana Barumsaa",
    moduleTag: "Balaa Miidiyaa fi Dijitaalaa",
    settingTag: "Bilbila Mana Barumsaa fi Suuqota",
    title: "1. Dargaggoonni Itoophiyaa akkamitti argu (Bluetooth, Telegram, Mana Viidiyoo)",
    shortDescription:
      "Yoo argite dogoggora kee miti; cufi, hin dabarsin, ga'eessa amanamaa himi.",
    learningObjectives: [
      "Faayiloonni saal-qunnamtii hin barbaadamne akkamitti Bluetooth, memory card, Telegram, TikTok fi mana viidiyoo naannootiin akka tamsa'an hubachuu.",
      "Hawwiin gara qaanii ykn balaa osoo hin jijjiiramin daangaa tasgabbaa'aa kaa'uu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Barumsa booda buufata taaksii biratti",
        body: "Yeroo boqonnaa, hiriyoonni kutaa memory card irratti muuziqaa wal-jijjiiru, chaanaalota Telegram hin to'atamnes ni banu; barumsa booda ilmaan dhiiraa gurguddoon Daawitiin gara mana viidiyoo dukkanaa'aa mooraa biraa jiruutti waamu. Daawit akka hin mijanne hubatee gowwaa osoo hin fakkaatin karaa salphaa ittiin bahu barbaada.",
        simpleBody: "Barattoonni al tokko tokko viidiyoowwan saal-qunnamtii memory card, Bluetooth, Telegram ykn mana viidiyoo dhihoo jiruun argu.",
        keyTakeaway: "Iskiriinii ykn mana viidiyoo hin mijanne dhiisanii bahuun of-kabajuu qaroo dha.",
      },
      {
        title: "2. Baradhu: Miidiyaan saal-qunnamtii maaliif walitti dhufeenya dhugaa jallisa",
        body: "Poornoograafiin daldalaa tapha qopheeffame malee hayyama dhugaa, kabaja ykn kunuunsa fayyaa qabu miti. Viidiyoo hin barbaadamne tasa arguun 'badaa' ykn kan cabe si hin taasisu; dabarsuus ta'e ilaaluu itti fufuu hin qabdu.",
        simpleBody: "Qabiyyee hin barbaadamne arguun badaa si hin taasisu — cufuu fi tasgabbiidhaan irra darbuu dandeessa.",
        keyTakeaway: "Hawwiin idilee dha, garuu miidiyaan fayyaa hin qabne kabaja hin barsiisu.",
      },
    ],
    activity: {
      title: "Faayiloota Qoodaman Nageenyaan Qabachuu",
      prompt: "Namni tokko garee Telegram kutaa keessatti viidiyoo saal-qunnamtii erga ykn barumsa booda SD card guutame dhiheessa. Tarkaanfiin fayyaa qabu maali?",
      choices: [
        {
          label: "Faayilicha haquu/callisuu, qindaa'ina dhuunfaa afeerraa garee sirreessuu fi osoo hin dabarsin irraa fagaachuu",
          feedback: "Filannoo gaarii. Gonkumaa dabarsuu dhiisuun hiriyoota nageenyaan eega, dhuunfaa kees ni tiksa.",
        },
        {
          label: "Maal akka ta'e gaafachuuf qofa hiriyoota sadiif dabarsuu",
          feedback: "Dabarsuun miidhaa tamsaasa, daa'imman umuriin hin geenyees qabiyyee miidhaa qabu ykn seeraan alaaf saaxiluu danda'a.",
        },
      ],
    },
    safeActionCard: {
      title: "Qulqullina Dijitaalaa Qabatamaa",
      steps: [
        "Telegram/WhatsApp keessatti ofumaan buusuu (auto-download) cufi, bakka ummataattis Bluetooth dhoksi.",
        "Qabiyyee jeequuf saaxilamteetta ykn mana interneetii/viidiyoo keessatti dhiibamteetta yoo ta'e, tasgabbiidhaan bahiitii ga'eessa amanamaa ykn narsii mana barumsaa wajjin haasa'i.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Buufata ofumaan Bluetooth/Telegram cufi, mana viidiyoo balaa qabu dhiisi, yaadadhu: yeroo irraa fagaattu waan hin barbaadamne arguun gonkumaa qaanii hin fidu.",
    quiz: [
      {
        question: "Bilbila hiriyaa ykn miidiyaa hawaasaa irratti tasa poornoograafii yoo argite dhugaan maali?",
        options: [
          "Ati nama badaa miti — tasgabbiidhaan cufuu, dabarsuu diduu fi yoo jeeqamte ga'eessa amanamaatti himuu dandeessa",
          "Hiriyoonni akka guddatte akka yaadan ilaaluu itti fufuu qabda",
          "Hiriyoota kutaatiif dabarsuu qabda",
        ],
        explanation: "Qaanii ykn dabarsuu malee tasgabbiidhaan irraa fagaachuun nama hunda eega.",
      },
    ],
  },
  "teen-media-2": {
    moduleTitle: "Kutaa Bal'ate: Poornoograafii fi Miidiyaan Mana Barumsaa",
    moduleTag: "Gowwoomsuu & Kiyoowwan",
    settingTag: "Interneetii fi Kaafeewwan",
    title: "4. Mallattoowwan gowwoomsuu fi hojii/carraa barnootaa sobaa",
    shortDescription:
      "Kennaa bilisaa, icciitii fi dhiibbaa — hin kaffalin, ragaa olkaa'i, ga'eessa amanamaa himi.",
    learningObjectives: [
      "Tarkaanfilee gowwoomsuu (grooming) adda baasuu: faarsuu garmalee, kaardii bilbilaa/kennaa, icciitii fi adda baasuu.",
      "Carraa barnootaa ykn hojii karaa mana barumsaa seera qabeessaan qofa mirkaneessuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: 'Gorsaa carraa barnootaa' TikTok irraa",
        body: "Akaawuntiin 'carraa barnootaa dargaggoota Finfinnee fi naannoo' deeggaruu himatu Meqdasif daataa bilisaa dhiheessee 'ga'umsa mirkaneessuuf' suuraa dhuunfaa akka ergituu fi haasaa isaanii maatii ishee irraa akka dhoksitu gaafata.",
        simpleBody: "Namni hin beekamne suuraa dhuunfaa fi icciitii gaafachaa daataa mobaayilaa fi carraa barnootaa dhiheessa.",
        keyTakeaway: "Carraan barnootaa dhugaa GONKUMAA suuraa dhuunfaa ykn icciitii hin gaafatu.",
      },
      {
        title: "2. Baradhu: Gowwoomsuun (Grooming) akkamitti hojjeta",
        body: "Ga'eessonni ykn namoonni gurguddoon dargaggoota gowwoomsan yeroo baay'ee kennaa xixiqqoo (kaardii bilbilaa, ciree, geejjiba) kennu, garmalee deeggaraa fakkaatu, suuta suutaan gaaffii dhuunfaa/qaamaa gaafatu, 'Maatii keetti hin himin — si hin hubatan' jedhaniis dirqisiisu.",
        simpleBody: "Gowwoomsuun kennaa, xiyyeeffannoo sobaa, daangaa qoruu fi icciitii cimaa walitti maka.",
        keyTakeaway: "Icciitii + kennaa + gaaffiin suuraa dhuunfaa yeroo hunda mallattoo diimaa guddaa dha.",
      },
    ],
    activity: {
      title: "Carraa Sobaa Adda Baasuu",
      prompt: "Hojjechiisaan interneetii tokko yoo halkan turtee haasofte fi barsiisota irraa iccitiin qabde carraa barnootaa addunyaa ykn hojii moodeelii kaffaltii olaanaa waadaa gala. Maal ta'aa jira?",
      choices: [
        {
          label: "Kiyoo gowwoomsuu/gowwoomsaa beekamaa — battalumatti cufi, carraawwan maatii ykn daayireektara mana barumsaa wajjin mirkaneessi",
          feedback: "Eeyyee! Carraan dhugaan hirmaannaa maatii fi barsiisaa ni simata.",
        },
        {
          label: "Af-gaaffii dhuunfaa idilee",
          feedback: "Hojiin dhugaa fi carraan barnootaa dargaggootaa iftoomina maatii/guddistuu fi ragaalee seera qabeessaa barbaadu.",
        },
      ],
    },
    safeActionCard: {
      title: "Yeroo Namni Tokko Interneetii Irratti Daangaa Kee Qoru",
      steps: [
        "Battalumatti deebii kennuu dhaabiitii suuraa fuulduraatti osoo hin dabarsin sodaachisa/odeeffannoo akaawuntii iskirinshoot godhi.",
        "Akka si eeganiif barsiisaa amanamaa, maatii ykn gorsaa mana barumsaatti agarsiisi.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Kennaan, daataan mobaayilaa fi carraan barnootaa sobaa icciitii wajjin hidhaman tooftaa gowwoomsuu ti. Carraan dhugaan ga'eessota amanamoo ni simata.",
    quiz: [
      {
        question: "Mallattoon ergaan carraa barnootaa ykn hojii tokko balaa qabaachuu mirkaneessu isa kami?",
        options: [
          "Suuraa dhuunfaa, bilbila viidiyoo halkanii ykn haasaa maatii irraa dhoksuu gaafata",
          "Gabatee beeksisa mana barumsaa kee seera qabeessaa irratti barsiisota tarreeffaman waliin maxxanfameera",
          "Maatiin unka hayyamaa akka mallatteessan gaafata",
        ],
        explanation: "Icciitiin fi gaaffiin miidiyaa dhuunfaa mallattoolee diimaa gowwoomsuu ti.",
      },
    ],
  },
  "teen-media-3": {
    moduleTitle: "Kutaa Bal'ate: Poornoograafii fi Miidiyaan Mana Barumsaa",
    moduleTag: "Sextortion & Dhuunfaa",
    settingTag: "Miidiyaa Hawaasaa fi Ergaa",
    title: "5. Sekstingii, suuraawwan mana barumsaa fi seera",
    shortDescription:
      "Suuraawwan saalaa nama waggaa 18 gadii hin ergin, hin dabarsin, hin olkaa'in [abukaatiin mirkaneessuu qaba].",
    learningObjectives: [
      "Suuraa dhuunfaa nama kamiyyuu hayyama malee qooduun miidhaa cimaa akka fidu hubachuu.",
      "Yeroo maallaqa/suuraan sodaachifamtu (sextortion) tarkaanfilee hatattamaa hordofuu.",
    ],
    slides: [
      {
        title: "1. Seenaa: Sodaachisa dhiibbaa",
        body: "Hiriyaa erga amanee booda, barataan tokko ergaa sodaachisaa argata: 'Hanga har'a galgalaatti qarshii 1,000 ykn suuraa dabalataa ergi, yookaan garee mana barumsaa kee hundaaf nan maxxansa.' Naasuun miidhamtoonni kophaa akka itti dhagahamu godha — garuu kaffaluun GONKUMAA sodaachisa hin dhaabu.",
        simpleBody: "Sodaachistoonni maallaqa ykn suuraa dabalataa gaafatu, garuu kaffaluun gonkumaa isaan hin dhaabu.",
        keyTakeaway: "Gonkumaa hin kaffalin, suuraa dabalataa hin ergin, battalumattis gargaarsa ga'eessa amanamaa argadhu.",
      },
      {
        title: "2. Baradhu: Suuraa dhuunfaa warra kaanii qooduu diduu",
        body: "Namni biraan suuraa dhuunfaa gara gareetti erge yoo ta'e illee, dabarsuun ykn itti kolfuun qaama miidhaa si taasisa. Haqi, oduuf gonkumaa iskirinshoot hin godhin, hiriyaa miidhames deeggari.",
        simpleBody: "Gonkumaa suuraa dhuunfaa hiriyoota kutaa hin dabarsin — haqiitii miidhaa dhaabi.",
        keyTakeaway: "Suuraa dhuunfaa namaa hayyama malee qooduun yeroo hunda dogoggora.",
      },
    ],
    activity: {
      title: "Karoora Deebii Sextortion",
      prompt: "Dargaggeessi tokko akaawuntiin tokko yoo suuraa dabalataa hin ergine suuraa dhuunfaa baasuuf waan sodaachiseef naasuudhaan gara kee dhufa. Gorsi baay'ee gargaaru maali?",
      choices: [
        {
          label: "Deebii kennuu dhaabi, maallaqa ykn suuraa dabalataa hin ergin, ragaa nageenyaan olkaa'ii battalumatti ga'eessa amanamaa fidi",
          feedback: "Deebii sirrii dha. Quunnamtii dhaabuu fi ga'eessota amanamoo hirmaachisuun qabannaa sodaachisaa cabsa.",
        },
        {
          label: "Isa jalqabaa akka haqan waadaa akka galaniif suuraa tokko dabalataa erguu",
          feedback: "Sodaachistoonni yeroo baay'ee suuraa hin haqan; dabalata erguun humna dabalataa qofa isaanif kenna.",
        },
      ],
    },
    safeActionCard: {
      title: "Tarkaanfilee Gochaa Sextortion",
      steps: [
        "Deebii hundumaa dhaabi — maallaqa, kaardii mobaayilaa ykn suuraa dabalataa hin ergin.",
        "Iskirinshootii sodaachisaa nageenyaan olkaa'ii battalumatti maatii, gorsaa mana barumsaa ykn ga'eessa amanamaa wajjin haasa'i.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Namni kamuu suuraa dhuunfaa kee qooduuf yoo sodaachise, deebii dhaabi, gonkumaa hin kaffalin ykn suuraa dabalataa hin ergin, ragaa nageenyaan olkaa'ii battalumatti ga'eessa amanamaatti himi.",
    quiz: [
      {
        question: "Maallaqa yoo hin kaffalle suuraa dhuunfaa kee qooduuf namni tokko yoo sodaachise maal gochuu qabda?",
        options: [
          "Deebii dhaabuu, kaffaluu ykn suuraa dabalataa erguu dhiisuu, ragaa nageenyaan olkaa'uu fi ga'eessa amanamaatti himuu",
          "Callisaan kaffaluu",
          "Mana barumsaa keessaa nama hunda irraa bara baraan dhokachuu",
        ],
        explanation: "Gonkumaa sodaachisaaf hin bitamin; battalumatti gargaarsa ga'eessa amanamaa barbaadi.",
      },
    ],
  },
  "teen-media-4": {
    moduleTitle: "Kutaa Bal'ate: Poornoograafii fi Miidiyaan Mana Barumsaa",
    moduleTag: "Khuraafaata Hayyamaa & Gargaarsa",
    settingTag: "Fayyaa fi Gorsa",
    title: "7. Amantaa sobaa diiguu fi ga'eessa amanamaa wajjin haasa'uu",
    shortDescription:
      "Amantaa sobaa kabajaa fi walii galteedhaan bakka buusuu fi gorsaa ykn ogeessa fayyaa wajjin dubbachuu.",
    learningObjectives: [
      "Khuraafaata miidhaa qabu kan poornoograafiin babal'isu (fkn. 'lakki jechuun cimsitee yaali jechuu dha') fashaleessuu.",
      "Qaanii malee barsiisaa amanamaa, maatii ykn hojjetaa fayyaa wajjin tasgabbiidhaan haasa'uu shaakaluu.",
    ],
    slides: [
      {
        title: "1. Baradhu: Hayyama dhugaa vs. asoosama miidiyaa",
        body: "Viidiyoowwan saal-qunnamtii yeroo baay'ee dhiibbaa, daangaa cabsamee fi hokkara hayyama dhugaa malee agarsiisu. Walitti dhufeenya namaa dhugaa keessatti garuu, 'Lakki', shakkiin ykn mijachuu dhabuun YEROO HUNDA battalumatti dhaabuu jechuu dha.",
        simpleBody: "Asoosamni miidiyaa hayyama tuffata; jireenya dhugaa keessatti 'Lakki' ykn mijachuu dhabuun yeroo hunda dhaabuu jechuu dha.",
        keyTakeaway: "Kabajni, gara-laafumni fi hayyamni fedhiidhaan kennamu walitti dhufeenya fayyaa qabu ibsu.",
      },
      {
        title: "2. Qoradhu: Qaanii malee ga'eessa amanamaatti dubbachuu",
        body: "Gaaffii fayyaa qabaattus, qabiyyee nama burjaajessu argitus ykn waa'ee dhiibbaa interneetii yaaddoftus, hojjetaan fayyaa mana barumsaa amanamaan, narsiin, barsiisaan ykn maatiin achi kan jiran tasgabbiidhaan deebii kennuuf malee si qaanessuuf miti.",
        simpleBody: "Barsiisonni amanamoon, maatiin fi hojjettoonni fayyaa kilinikaa osoo si hin qaanessin gaaffiiwwan deebisu.",
        keyTakeaway: "Gaaffii dhugaa gaafachuun nageenyaa fi beekumsa kee eega.",
      },
    ],
    activity: {
      title: "Banaa Gargaarsa Gaafachuu Shaakaluu",
      prompt: "Muuxannoo interneetii hin mijanne irratti yoo gargaarsa barbaadde narsii mana barumsaa ykn barsiisaa amanamaatti himuu dandeessu hima salphaa tokko barreessi.",
      reflectionPrompt: "Fakkeenya: 'Barsiisaa, waa'ee waan Telegram irratti nama burjaajessu tokkoo iccitiin gargaarsa gaafachuu nan danda'aa?'",
    },
    safeActionCard: {
      title: "Gargaarsa Iccitii",
      steps: [
        "Yeroo odeeffannoo fayyaa ykn nageenyaa sirrii barbaaddu narsii mana barumsaa, hojjetaa kilinikaa dargaggootaaf mijatu ykn gorsaa tasgabbiidhaan gaafadhu.",
        "Oduuwwan miidiyaa hawaasaa hin mirkanoofne waa'ee hayyamaa ykn fayyaa irraa fagaadhu.",
      ],
      helpGuidance:
        "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    },
    verificationNote:
      "Wixinee — Mirkaneessa Seeraa Eegaa Jira: Waajjiraaleen gabaasaa naannoo, bilbiloonni gargaarsaa fi qajeelfamoonni naannoo hojiirra ooluun dura mirkanaa'uu qabu.",
    transcript:
      "Kora: Walitti dhufeenyi fayyaa qabu kabaja irratti hundaa'a malee khuraafaata miidiyaa irratti miti. Barsiisaa, maatii ykn hojjetaa fayyaa bira gahuun bilchina dhugaa fudhata.",
    quiz: [
      {
        question: "Yoo miidiyaan ykn dhiibbaan interneetii si burjaajesse ykn si yaaddesse namni nageenya qabu wajjin haasoftu eenyu?",
        options: [
          "Barsiisaa amanamaa, maatii, gorsaa mana barumsaa ykn hojjetaa fayyaa kilinikaa",
          "Nama hin beekamne Telegram irraa",
          "Eenyuttis — qaanii irraa kan ka'e dhoksi",
        ],
        explanation: "Ga'eessonni amanamoon fi hojjettoonni fayyaa ogummaa qaban deeggarsa sirrii fi kabaja qabu kennu.",
      },
    ],
  },
};
