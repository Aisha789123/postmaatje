import type { Messages } from "./nl";

export const so: Messages = {
  meta: {
    description: "Sharaxaad warqadaha adag: waxa aad samaynayso iyo goorta.",
  },
  common: {
    disclaimer: "Tani waa sharaxaad, ma aha talo sharci.",
    skip: "U gudub nuxurka",
    error: "Wax baa khaldamay. Fadlan mar kale isku day.",
    example:
      "Nooc tijaabo ah: waxaad aragtaa sharaxaad tusaale ah, ma aha sharaxaadda warqaddaada.",
    notFound: "Boggan ma jiro.",
    home: "U gudub bogga hore",
    cancel: "Jooji",
  },
  nav: {
    upload: "Sharax warqad",
    letters: "Warqadahayga",
    privacy: "Arrimaha gaarka ah",
    about: "Ku saabsan PostMaatje",
    login: "Gal",
    account: "Akoonkayga",
    language: "Luqadda",
    main: "Liiska ugu weyn",
    register: "Samee akoon",
    settings: "Dejinta",
    accountMenu: "Liiska akoonka",
    organizations: "Hay'adaha",
    faq: "Su'aalaha badanaa la is weydiiyo",
    contact: "La xiriir",
    terms: "Shuruudaha",
    accessibility: "Helitaanka",
  },
  home: {
    title: "Warqad ma fahmin? Annaga ayaa kuu sharaxaya.",
    lead: "Sawir ka qaad warqaddaada. PostMaatje wuxuu erayo fudud kuugu sheegayaa waxa ku qoran, waxa aad samaynayso iyo goorta.",
    start: "Sharax warqad",
    stepsTitle: "Sida ay u shaqeyso",
    steps: [
      {
        title: "Sawir qaad",
        text: "Ama dooro PDF, ama dhig qoraalka. Warqad bogag badan leh sidoo kale waa suurtagal.",
      },
      {
        title: "Akhri sharaxaadda",
        text: "Af-Holland fudud ama luqaddaada. Sidoo kale waad dhegaysan kartaa.",
      },
      {
        title: "Samee waxa loo baahan yahay",
        text: "Calaamadee waxa aad samaysay. Taariikhda ku dar kalandarkaaga si aadan u illoobin.",
      },
    ],
    kindsTitle: "Tusaale ahaan warqadaha ka yimaada",
    kinds: [
      "Belastingdienst (canshuurta)",
      "Toeslagen (gargaarka)",
      "Gemeente (degmada)",
      "UWV (shaqada iyo gunnooyinka)",
      "Shirkad deyn ururisa ama deurwaarder",
      "Daryeelka caafimaadka iyo caymiska caafimaadka",
      "Caymis",
      "Milkiilaha guriga ama shirkadda guryaha",
    ],
    privacyTitle: "Warqaddaadu adiga ayay kuu tahay",
    privacyText:
      "Ma kaydinno sawirka ama faylka warqaddaada, haddii aadan adigu dooran. Wax walba waxaad ku tirtiri kartaa hal badhan.",
    privacyLink: "Wax badan ka akhri arrimaha gaarka ah",
    exampleTitle: "Sidaan ayay u eg tahay sharaxaaddu",
    exampleText: "Tusaale: xusuusin ka timid Belastingdienst (xafiiska canshuurta).",
    exampleMore: "Adigu isku day",
    faqTitle: "Su'aalo",
    faqMore: "Dhammaan su'aalaha iyo jawaabaha",
  },
  upload: {
    title: "Sharax warqad",
    lead: "Ku dar dhammaan bogagga warqadda. Hubi in sawirku cad yahay oo boggii oo dhan ka muuqdo.",
    camera: "Sawir qaad",
    file: "Dooro sawir ama PDF",
    pasteText: "Ama dhig qoraalka warqadda",
    textLabel: "Qoraalka warqadda",
    pagesTitle: "La daray",
    page: "Bogga {n}",
    pdf: "Fayl PDF ah",
    remove: "Tirtir bogga {n}",
    moveUp: "Bogga {n} kor u qaad",
    language: "Luqaddee ayaad sharaxaadda ku rabtaa?",
    submit: "Sharax warqaddayda",
    working: "Waxaan akhrinaynaa warqaddaada. Inta badan waxay qaadataa wax ka yar hal daqiiqo.",
    notSaved:
      "Ma aadan galin. Sharaxaaddu waxay ku jiraysaa qalabkan oo keliya. Gal si aad u kaydiso warqadahaaga iyo taariikhaha.",
  },
  errors: {
    tooMany: "Ugu badnaan waxaad ku dari kartaa {max} bog.",
    tooBig: "Faylkani aad buu u weyn yahay. Ugu badnaan waa {mb} MB.",
    wrongType: "Faylkan ma akhrin karno. Isticmaal sawir (JPG ama PNG) ama PDF.",
    empty: "Marka hore ku dar sawir, PDF ama qoraal.",
    pdfWithoutText:
      "PDF-kan wuxuu ka kooban yahay sawirka warqadda oo keliya. Fadlan sawir ka qaad warqadda.",
    taken: "Horeba akoon ayaa leh ciwaankan iimaylka.",
    invalid: "Geli iimayl sax ah iyo furaha sirta ah oo ugu yaraan 8 xaraf ah.",
    wrong: "Iimaylka ama furaha sirta ah sax ma aha.",
    email: "Geli iimayl sax ah.",
    wrongPassword: "Furahaaga sirta ah ee hadda sax ma aha.",
    password: "Furaha sirta ah waa inuu lahaado ugu yaraan 8 xaraf.",
  },
  result: {
    unreadable: "Si fiican uma akhrin karin warqadda",
    tryAgain: "Mar kale isku day",
    urgency: {
      calm: "Deggan",
      attention: "Feejignow",
      urgent: "Degdeg",
    },
    urgencyText: {
      calm: "Malaha waxba uma baahnid inaad samayso.",
      attention: "Waa inaad wax samaysaa, laakiin weli waqti ayaad haysataa.",
      urgent: "Tan si dhakhso ah u samee.",
    },
    from: "Ka socota",
    summaryTitle: "Maxay ku saabsan tahay?",
    stepsTitle: "Maxaad samaynaysaa?",
    noSteps: "Waxba uma baahnid inaad samayso.",
    progress: "{done} ka mid ah {total} waa la sameeyay",
    factsTitle: "Taariikhaha iyo lacagaha",
    factsText: "Had iyo jeer adigu warqadda ka hubi in tani sax tahay.",
    quote: "Warqadda waxaa ku qoran:",
    calendar: "Ku dar kalandarka",
    copy: "Koobiyee",
    copied: "Waa la koobiyeeyay",
    ifIgnoredTitle: "Maxaa dhacaya haddii aadan waxba samayn?",
    helpTitle: "Xaggee ka heli kartaa caawimaad?",
    helpText:
      "Lambarka taleefanka ama ciwaanka waxaad ka heli kartaa bogga internetka ee degmadaada ama maktabadda. Ama weydii qof aad aaminsan tahay.",
    draftTitle: "Tusaale jawaab ah",
    draftText:
      "Wax ka beddel qoraalka ka hor intaadan dirin. Adigu buuxi waxa u dhexeeya [ ]. Warqaddu waa Af-Holland, maxaa yeelay waxay u socotaa hay'ad Holland ah.",
    draftLabel: "Qoraalka jawaabtaada",
    download: "U soo deji fayl qoraal ah",
    language: "Sharaxaadda luqadda",
    translating: "Waa la turjumayaa...",
    read: "Kor u akhri",
    stopReading: "Jooji akhriska",
    noSpeech: "Kor u akhrisku kuma shaqeeyo luqaddan qalabkan.",
    status: "Xaaladda",
    statuses: {
      NEW: "Cusub",
      IN_PROGRESS: "Socda",
      DONE: "La dhammeeyay",
    },
    delete: "Tirtir warqaddan",
    deleteConfirm: "Ma hubtaa inaad rabto inaad tirtirto warqaddan? Tan dib looma celin karo.",
    another: "Sharax warqad kale",
    keep: "Ma rabtaa inaad kaydiso warqaddan oo aad hesho xusuusin? Markaas samee akoon.",
    keepButton: "Samee akoon",
    files: "Faylashaada la kaydiyay",
    file: "Eeg faylka {n}",
    missing: "Qalabkan sharaxaad kuma jirto. Malaha waa la tirtiray.",
  },
  help: {
    legal_aid: {
      name: "Het Juridisch Loket",
      text: "Talo bilaash ah oo ku saabsan xuquuqdaada, tusaale haddii aadan ku raacsanayn go'aan.",
    },
    digital_government: {
      name: "Informatiepunt Digitale Overheid",
      text: "Maktabadda dadweynaha. Caawimaad ku saabsan warqadaha iyo bogagga internetka ee dowladda.",
    },
    debt_help: {
      name: "Caawimaadda deynta ee degmada (schuldhulp)",
      text: "Caawimaad bilaash ah haddii aadan bixin karin biilasha.",
    },
    social_team: {
      name: "Wijkteam (kooxda xaafadda)",
      text: "Caawimaad degmada ah oo ku saabsan lacagta, daryeelka, guriga iyo shaqada.",
    },
    sender: {
      name: "Qofka ama hay'adda warqadda soo dirtay",
      text: "Wac ama u qor hay'adda. Xogtooda waxay ku qoran tahay warqadda.",
    },
    trusted_person: {
      name: "Qof aad aaminsan tahay",
      text: "Qoys, saaxiib ama tabaruce ayaa kula akhrin kara.",
    },
  },
  letters: {
    title: "Warqadahayga",
    soonTitle: "Dhowaan",
    noDeadlines: "Ma jiraan taariikho soo socda.",
    empty:
      "Marka aad warqad sharaxdo adigoo galay, halkan ayay ka muuqan doontaa. Waxaad sidoo kale arki doontaa taariikhaha soo socda iyo waxa aad weli samaynayso.",
    open: "Weli la samaynayo",
    done: "La dhammeeyay",
    added: "La daray {date}",
    emptyTitle: "Weli warqado ma jiraan",
  },
  auth: {
    loginTitle: "Gal",
    registerTitle: "Samee akoon",
    why: "Akoon ahaan waxaad kaydin kartaa warqadahaaga iyo taariikhaha, waxaadna helaysaa xusuusin ka hor waqtiga.",
    email: "Ciwaanka iimaylka",
    password: "Furaha sirta ah",
    passwordHint: "Ugu yaraan 8 xaraf.",
    login: "Gal",
    register: "Samee akoon",
    linkTitle: "Gal adigoon furaha sirta ah isticmaalin",
    linkText: "Waxaan kuu soo diraynaa iimayl leh link. Riix link-ga si aad u gasho.",
    linkButton: "Ii soo dir link",
    linkSent: "Eeg iimaylkaaga. Waxaan kuu soo dirnay link.",
    noAccount: "Akoon ma lihid?",
    hasAccount: "Horeba akoon ma leedahay?",
    logout: "Ka bax",
    mailSubject: "Gal PostMaatje",
    mailText: "Riix link-gan si aad u gasho PostMaatje:",
    mailIgnore: "Haddii aadan tan codsan, iska indho tir iimaylkan.",
  },
  account: {
    title: "Dejinta",
    loggedIn: "Waxaad ku gashay {email}.",
    settings: "Doorashooyinka",
    keepFiles: "Kaydi sawirrada iyo faylasha warqadahayga",
    keepFilesText:
      "Caadi ahaan waan tirtirnaa isla marka warqadda la sharaxo. Haddii aad kaydiso, waxaan tirtiraynaa kadib {days} maalmood.",
    emailReminders: "Sidoo kale ii soo dir xusuusin iimayl ah",
    saved: "Waa la kaydiyay",
    pushTitle: "Ogeysiisyada qalabkan",
    pushText: "Hel ogeysiis dhowr maalmood ka hor waqtiga.",
    pushOn: "Daar ogeysiisyada",
    pushOff: "Dami ogeysiisyada",
    pushEnabled: "Ogeysiisyadu way shidan yihiin.",
    pushBlocked: "Ogeysiisyada waa la xannibay. Waxaad ka beddeli kartaa dejinta browser-kaaga.",
    pushUnsupported:
      "Browser-kani ma bixin karo ogeysiisyo. PostMaatje ku dar shaashadda hore oo mar kale isku day.",
    deleteTitle: "Tirtir wax walba",
    deleteText:
      "Tirtir akoonkaaga iyo dhammaan warqadahaaga, taariikhaha iyo faylasha. Tan dib looma celin karo.",
    deleteButton: "Tirtir wax walba",
    deleteConfirm:
      "Ma hubtaa? Akoonkaaga iyo dhammaan warqadahaaga, taariikhaha iyo faylasha waa la tirtirayaa. Tan dib looma celin karo.",
    emailTitle: "Beddel iimaylka",
    newEmail: "Iimaylka cusub",
    currentPassword: "Furaha sirta ah ee hadda",
    passwordTitle: "Beddel furaha sirta ah",
    newPassword: "Furaha sirta ah ee cusub",
    noPassword:
      "Hadda waxaad ku gashaa link iimayl ah. Halkan waxaad sidoo kale ku dejin kartaa furaha sirta ah.",
    change: "Beddel",
    emailChanged: "Iimaylkaaga waa la beddelay.",
    passwordChanged: "Furahaaga sirta ah waa la beddelay.",
    exportTitle: "Soo deji xogtayda",
    exportText:
      "Waxaad helaysaa fayl (JSON) oo ay ku jiraan wax kasta oo aan kaa kaydinno: akoonkaaga, warqadahaaga iyo sharaxaaddooda, taariikhaha iyo faylasha la kaydiyay. Sharciga AVG ayaa xaqan ku siinaya.",
    exportButton: "Soo deji xogtayda",
  },
  reminder: {
    title: "Xusuusin: {subject}",
    body: "{label}: {date}",
    mailSubject: "Xusuusin ka timid PostMaatje: {subject}",
    mailText:
      'Salaan,\n\nTani waa xusuusin ku saabsan warqaddaada "{subject}".\n{label}: {date}\n\nEeg sharaxaadda: {url}\n\nHad iyo jeer adigu warqadda ka hubi in taariikhdu sax tahay.',
    calendarText: "Xusuusin ka timid PostMaatje. Warqadda ka hubi in taariikhdu sax tahay.",
  },
  install: {
    button: "Ku rakib",
    text: "PostMaatje ku dar shaashadda hore, si uu had iyo jeer kuu dhow yahay.",
    ios: "Taabo calaamadda wadaagista ee hoose oo dooro 'Add to Home Screen'.",
    close: "Xir",
  },
  privacy: {
    title: "Arrimaha gaarka ah",
    lead: "Warqaduhu badanaa waxay ku saabsan yihiin lacag, caafimaad ama shaqo. Sidaas darteed xogtaada si taxaddar leh ayaan ula dhaqannaa.",
    sections: [
      {
        title: "Maxaan ku samaynaa warqaddaada?",
        text: "Warqaddaada waxaan u dirnaa adeeg AI ah oo akhriya oo sharxa. Kadib isla markiiba waxaan tirtirnaa sawirka ama faylka. Sharaxaadda oo keliya ayaa hadha.",
      },
      {
        title: "Akoon la'aan",
        text: "Waxba kuma kaydinno server-keenna. Sharaxaaddu waxay ku jirtaa browser-ka qalabkaaga oo keliya.",
      },
      {
        title: "Akoon leh",
        text: "Waxaan kaydinnaa iimaylkaaga, sharaxaadda warqadahaaga, taariikhaha iyo waxa aad calaamadeysay. Sawirrada iyo faylasha waxaan kaydinnaa oo keliya haddii aad adigu daarto, ugu badnaan {days} maalmood.",
      },
      {
        title: "Adeegee AI ah?",
        text: "Taasi waxay ku xiran tahay sida PostMaatje loo dejiyay. Waa AI-ga Anthropic (Claude), ama model AI ah oo ka shaqeeya server-keenna.",
      },
      {
        title: "Diiwaannada",
        text: "Diiwaannadayada kuma jiraan magacyo, ciwaanno ama qoraal warqadaha ka mid ah.",
      },
      {
        title: "Tirtir wax walba",
        text: "Akoon leh: aad Akoonkayga oo dooro Tirtir wax walba. Akoon la'aan: isticmaal badhanka hoose.",
      },
    ],
    clearDevice: "Tirtir wax walba oo qalabkan ku jira",
    cleared: "Wax walba oo qalabkan ku jiray waa la tirtiray.",
  },
  about: {
    title: "Ku saabsan PostMaatje",
    paragraphs: [
      "PostMaatje wuxuu kaa caawiyaa warqadaha adag in la akhriyo. Tusaale ahaan kuwa ka yimaada Belastingdienst (canshuurta), degmada, UWV ama shirkad deyn ururisa.",
      "Waxaad helaysaa sharaxaad erayo fudud ah. Waxaad arkaysaa waxa aad samaynayso, goorta, iyo meesha aad caawimaad ka heli karto. Sharaxaaddu waxay noqon kartaa Af-Holland, Ingiriis, Carabi, Turki, Soomaali, Tigrinya, Boolish iyo Yukreeni.",
      "PostMaatje wuxuu isticmaalaa AI si uu u akhriyo warqaddaada. AI wuu qaladi karaa. Sidaas darteed taariikh kasta iyo lacag kasta waxaad ag arkaysaa jumladda warqadda, si aad adigu u hubiso.",
      "PostMaatje wuxuu bixiyaa sharaxaad, ma aha talo sharci. Ma shakisan tahay, mise lacag badan ayaa ku lug leh? Markaas caawimaad weydiiso, tusaale Het Juridisch Loket ama Informatiepunt Digitale Overheid ee maktabadda.",
    ],
  },
  languageOffer: {
    question: "Ma rabtaa boggan oo Af-Soomaali ah?",
    yes: "Haa",
    no: "Maya",
  },
  form: {
    name: "Magacaaga",
    email: "Iimaylkaaga",
    organization: "Magaca hay'addaada",
    message: "Fariintaada",
    send: "Dir",
    sent: "Mahadsanid. Waan helnay fariintaada, waxaanna kuu jawaabi doonnaa sida ugu dhakhsaha badan.",
    note: "Foomkan ha ku soo dirin warqado ama xog shakhsi ah sida lambarkaaga BSN.",
    website: "Meeshan madhan ka tag",
  },
  organizations: {
    title: "Hay'adaha",
    lead: "Degmooyinka, caawimaadda deynta, maktabadaha, kooxaha xaafadaha iyo ururrada tabarucayaasha ee dadka ka caawiya boostada.",
    benefitsTitle: "Waxa ay keento",
    benefits: [
      "Dadku si fiican ayay u fahmaan warqadahooda oo waxay garanayaan waxa ay samaynayaan, xitaa ballan la'aan.",
      "Shaqaalaha iyo tabarucayaashu waqti yar ayay ku bixiyaan akhrinta iyo sharaxaadda warqadaha.",
      "Taariikhaha si yar ayaa loo seegaa, sidaas darteed xusuusino iyo kharash dheeraad ah oo yar.",
      "Sharaxaad sideed luqadood ah oo kor loo akhrin karo, dadka cusub iyo kuwa akhrintu ku adag tahay.",
    ],
    howTitle: "Sida ay u shaqeyso",
    how: [
      "Qofku wuxuu sawir ka qaadaa warqadda, taleefankiisa ama idinka oo la jooga miiska.",
      "PostMaatje wuxuu warqadda ku sharxaa luqad fudud oo uu tallaabooyinka iyo taariikhaha isku xigxiga.",
      "Qofka u baahan caawimaad dheeraad ah waxaa loo diraa meesha saxda ah, tusaale saacadahiinna la-talinta.",
    ],
    privacyText:
      "Warqadaha lama kaydiyo akoon la'aan, hay'aduhuna marnaba ma arki karaan nuxurka warqadaha dadka.",
    formTitle: "Nala soo xiriir",
    formText:
      "Ma rabtaa inaad PostMaatje ku isticmaasho hay'addaada ama fikrad la wadaagto? Fariin noo reeb.",
  },
  faq: {
    title: "Su'aalaha badanaa la is weydiiyo",
    items: [
      {
        q: "Imisa ayuu ku kacaa PostMaatje?",
        a: "PostMaatje waa bilaash.",
      },
      {
        q: "Tani ma talo sharci baa?",
        a: "Maya. PostMaatje wuxuu sharxaa waxa warqadda ku qoran. Ma shakisan tahay mise lacag badan ayaa ku lug leh? Markaas caawimaad weydiiso, tusaale Het Juridisch Loket.",
      },
      {
        q: "Sharaxaaddu ma khaldami kartaa?",
        a: "Haa. Sharaxaadda waxaa sameeya AI, AI-guna wuu qaladi karaa. Sidaas darteed taariikh kasta iyo lacag kasta agteeda waxaad ku arkaysaa jumladda warqadda. Had iyo jeer adigu hubi.",
      },
      {
        q: "Maxaa ku dhacaya warqaddayda?",
        a: "Warqaddu waxay u socotaa adeeg AI ah oo sharxa. Kadib waan tirtirnaa sawirka ama faylka. Akoon la'aan waxba ma kaydinno. Wax badan ka akhri bogga arrimaha gaarka ah.",
      },
      {
        q: "Ma u baahanahay akoon?",
        a: "Maya. Akoon la'aan isla markiiba waad sharxi kartaa warqad. Akoon ahaan waxaad kaydinaysaa warqadahaaga oo aad helaysaa xusuusin ka hor waqtiga.",
      },
      {
        q: "Luqadee ayay sharaxaaddu ku jirtaa?",
        a: "Af-Holland, Ingiriis, Carabi, Turki, Soomaali, Tigrinya, Boolish iyo Yukreeni. Luqadda sidoo kale hadhow waad beddeli kartaa.",
      },
      {
        q: "Muxuu PostMaatje ku sameeyaa lambarkayga BSN?",
        a: "Lambarkaaga BSN waxaan ka saarnaa qoraalka ka hor intaanu AI-ga u gudbin, iyo sharaxaadda. Lambarkaaga BSN marnaba lama kaydiyo lamana muujiyo.",
      },
      {
        q: "PostMaatje ma iiga jawaabi karaa warqadda?",
        a: "Mararka qaarkood waxaad helaysaa tusaale jawaab ama diidmo ah. Adigu wax ka beddel oo adigu dir. PostMaatje marnaba waxba kuma diro magacaaga.",
      },
    ],
  },
  contact: {
    title: "La xiriir",
    lead: "Su'aal ma qabtaa, khalad ma heshay mise fikrad ayaad leedahay? Noo sheeg. Foomkan kaagama caawin karno warqaddaada; taas waxaad ka eegtaa caawimaadda ku qoran sharaxaadda.",
  },
  terms: {
    title: "Shuruudaha",
    sections: [
      {
        title: "Waa maxay PostMaatje",
        text: "PostMaatje waa qalab bilaash ah oo warqadaha ku sharxa luqad fudud. Waa sharaxaad, ma aha talo sharci, dhaqaale ama caafimaad.",
      },
      {
        title: "Adigu hubi",
        text: "Sharaxaadda waxaa sameeya AI, waxaana ku jiri kara khaladaad. Adiga ayaa mas'uul ka ah waxa aad ku samayso warqaddaada. Had iyo jeer taariikhaha, lacagaha iyo lambarrada akoonka ka hubi warqadda lafteeda.",
      },
      {
        title: "Ma aha xaaladaha degdegga ah",
        text: "Ha isticmaalin PostMaatje haddii arrintu aysan sugi karin. Markaas si toos ah ula xiriir qofka warqadda soo diray ama urur caawimaad.",
      },
      {
        title: "Akoonkaaga",
        text: "Adiga ayaa mas'uul ka ah furahaaga sirta ah. PostMaatje u isticmaal warqadahaaga oo keliya, ama ogolaanshaha qofka warqaddu u socoto. Haddii si xun loo isticmaalo, akoon waan xannibi karnaa.",
      },
      {
        title: "Isbeddello",
        text: "Waan beddeli karnaa PostMaatje iyo shuruudahan. Isbeddellada muhiimka ah waxaad ku arkaysaa boggan.",
      },
      {
        title: "Arrimaha gaarka ah",
        text: "Sida aan xogtaada ula dhaqanno waxaad ka akhrisan kartaa bogga arrimaha gaarka ah.",
      },
    ],
  },
  accessibility: {
    title: "Helitaanka",
    lead: "PostMaatje waa inuu u shaqeeyaa qof kasta, xitaa haddii akhrintu adag tahay, aragtidaadu liidato ama taleefankaagu duug yahay.",
    sections: [
      {
        title: "Waxa aan samayno",
        text: "Waxaan raacnaa tilmaamaha WCAG 2.1 heerka AA. Badhamo waaweyn, xarfo cad, kala duwanaansho midab oo wanaagsan, wax walbana waxay ku shaqeeyaan kiiboodhka iyo akhriyaha shaashadda. Isbeddel kasta si toos ah ayaa loo tijaabiyaa.",
      },
      {
        title: "Luqad fudud",
        text: "Waxaan ku qornaa heerka luqadda B1 ama ka hooseeya. Sharaxaadda warqadaha waxay ku jirtaa sideed luqadood waana la akhrin karaa kor.",
      },
      {
        title: "Waxa aan weli si fiican u shaqeyn",
        text: "Kor u akhrisku wuxuu isticmaalaa codadka taleefankaaga ama kumbiyuutarkaaga. Af-Soomaaliga iyo Tigrinya inta badan cod uma laha. Sharaxaadda waxaa sameeya AI mararka qaarkoodna ma aha mid fudud sida aan rabno.",
      },
      {
        title: "Dhib ma heshay?",
        text: "Wax ma kugu adkaaday? Nooga sheeg bogga la xiriirka. Waxaan isku dayi doonnaa inaan sida ugu dhakhsaha badan u xallino.",
      },
    ],
  },
};
