// ==========================================================================
// GRAM PANCHAYAT TAPOWAN - ADMIN & CONTENT MANAGEMENT ENGINE
// ग्रामपंचायत तपोवन - प्रशासन, संपादन व योजना व्यवस्थापन प्रणाली
// ==========================================================================

// Default initial dataset
const defaultPortalData = {
  villageInfo: {
    name: "ग्रामपंचायत तपोवन",
    nameEn: "GRAM PANCHAYAT TAPOWAN",
    sub: "तालुका व जिल्हा प्रशासन • महाराष्ट्र शासन",
    tagline: "आदर्श, डिजिटल व पर्यावरणपूरक स्मार्ट ग्राम",
    tickerMsg: "📢 नवीन: आगामी ग्रामसभा शुक्रवार, दिनांक १५ रोजी सकाळी ११ वाजता ग्रामपंचायत भवनात आयोजित • प्रधानमंत्री आवास योजना (ग्रामीण) नवीन मंजूर यादी प्रसिद्ध • घरपट्टी व पाणीपट्टी वेळेत भरून १०% सवलत मिळवा!",
    stats: {
      population: "४,८५०+",
      wards: "७",
      waterConnection: "१००%",
      activeSchemes: "२०+"
    },
    facts: {
      area: "१,२४० हेक्टर",
      families: "९४० कुटुंबे",
      literacy: "९६.५%",
      health: "२४ तास कार्यरत"
    }
  },
  leadership: [
    {
      id: "sarpanch",
      role: "सरपंच",
      roleEn: "Sarpanch",
      name: "श्रीमती सुनिताताई रमेश देशमुख",
      photo: "assets/images/sarpanch.svg",
      phone: "9822001122",
      desc: "गावातील प्रत्येक घटकाचा विकास, महिला सबलीकरण आणि डिजिटल पारदर्शकता हेच आमचे प्रमुख ध्येय आहे."
    },
    {
      id: "upsarpanch",
      role: "उपसरपंच",
      roleEn: "Up-Sarpanch",
      name: "श्री. गजानन भास्करराव पाटील",
      photo: "assets/images/upsarpanch.svg",
      phone: "9822003344",
      desc: "पायाभूत सुविधा, रस्ते, पाणी आणि स्वच्छतेमध्ये तपोवनला महाराष्ट्रात अव्वल बनवण्यासाठी आम्ही कटिबद्ध आहोत."
    },
    {
      id: "gramsevak",
      role: "ग्रामविकास अधिकारी (ग्रामसेवक)",
      roleEn: "Village Development Officer (Gram Sevak)",
      name: "श्री. विजय के. मोरे",
      photo: "assets/images/gramsevak.svg",
      phone: "9822005566",
      desc: "नागरिकांना वेळेत सर्व शासकीय सेवा व दाखले उपलब्ध करून देणे आणि योजनांचा लाभ तळागाळापर्यंत पोहोचवणे."
    },
    {
      id: "talathi",
      role: "तलाठी (सज्जा तपोवन)",
      roleEn: "Talathi (Revenue Officer)",
      name: "श्री. आनंद आर. कांबळे",
      photo: "assets/images/talathi.svg",
      phone: "9822007788",
      desc: "जमीन महसूल, ७/१२ व ८-अ नोंदी, फेरफार आणि नैसर्गिक आपत्ती पंचनामे यांचे तत्पर व्यवस्थापन."
    }
  ],
  yojnas: [
    {
      id: "pmay",
      title: "प्रधानमंत्री आवास योजना (ग्रामीण)",
      category: "housing",
      badge: "गृहनिर्माण (Housing)",
      benefit: "₹१,२०,००० + मजुरी अनुदान",
      desc: "बेघर आणि कच्च्या घरात राहणाऱ्या ग्रामीण कुटुंबांना पक्के घर बांधण्यासाठी थेट बँक खात्यात आर्थिक सहाय्य.",
      highlights: "SECC-2011 यादीत नाव असणे किंवा आवास प्लस २०२४ सर्वेक्षणातील पात्र कुटुंब, स्वतःची जागा किंवा जागा उपलब्ध.",
      link: "https://pmayg.nic.in"
    },
    {
      id: "ladki_bahin",
      title: "मुख्यमंत्री माझी लाडकी बहीण योजना",
      category: "women",
      badge: "महिला कल्याण (Women)",
      benefit: "₹१,५०० दरमहा थेट खात्यात",
      desc: "महाराष्ट्रातील २१ ते ६५ वयोगटातील पात्र महिलांच्या आर्थिक स्वातंत्र्यासाठी आणि पोषणासाठी थेट मासिक आर्थिक मदत.",
      highlights: "कुटुंबाचे वार्षिक उत्पन्न ₹२.५० लाखांपेक्षा कमी, आधार संलग्न बँक खाते, अधिवास दाखला.",
      link: "https://ladkibahin.maharashtra.gov.in"
    },
    {
      id: "jal_jeevan",
      title: "जल जीवन मिशन (हर घर जल योजना)",
      category: "sanitation",
      badge: "पिण्याचे पाणी (Water)",
      benefit: "१००% मोफत नळ जोडणी",
      desc: "तपोवन गावातील प्रत्येक घराला दररोज प्रति व्यक्ती ५५ लिटर शुद्ध व सुरक्षित पिण्याच्या पाण्याचा अखंड पुरवठा.",
      highlights: "गावात नवीन पाण्याच्या टाक्या, सौरऊर्जा पंप आणि वॉटर एटीएमद्वारे शुद्ध पाणी उपलब्ध.",
      link: "https://jaljeevanmission.gov.in"
    },
    {
      id: "pm_kisan",
      title: "पीएम किसान + नमो शेतकरी सन्मान निधी",
      category: "agri",
      badge: "शेतकरी कल्याण (Agri)",
      benefit: "₹१२,००० दरवर्षी सन्मान निधी",
      desc: "शेतकऱ्यांना शेती खर्चासाठी केंद्र सरकारचे ₹६,००० आणि महाराष्ट्र शासनाचे ₹६,००० असे एकूण ₹१२,००० वार्षिक सहाय्य.",
      highlights: "स्वतःच्या नावावर शेतजमीन, ई-केवायसी (e-KYC) पूर्ण, आधार जोडलेले बँक खाते.",
      link: "https://pmkisan.gov.in"
    },
    {
      id: "mgnrega",
      title: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी",
      category: "agri",
      badge: "रोजगार हमी (MGNREGA)",
      benefit: "१०० दिवस हमी रोजगार",
      desc: "ग्रामीण कुटुंबातील अकुशल काम करू इच्छिणाऱ्या प्रौढ व्यक्तींना वर्षातून १०० दिवसांचे हक्काचे रोजगार व वेळेवर मजुरी.",
      highlights: "शेततळे, फळबाग लागवड, गोठा बांधकाम, विहीर पुनर्भरण, पांदण रस्ते विकास.",
      link: "https://nrega.nic.in"
    },
    {
      id: "swachh_bharat",
      title: "स्वच्छ भारत मिशन (ग्रामीण शौचालय योजना)",
      category: "sanitation",
      badge: "स्वच्छता (Swachh Bharat)",
      benefit: "₹१२,००० शौचालय प्रोत्साहन अनुदान",
      desc: "गावातील शौचालय नसलेल्या कुटुंबांना वैयक्तिक घरगुती पक्के शौचालय बांधण्यासाठी आर्थिक अनुदान.",
      highlights: "तपोवन गावाला १००% हागणदारीमुक्त (ODF Plus) आदर्श गाव ठेवणे.",
      link: "https://swachhbharatmission.gov.in"
    },
    {
      id: "sanjay_gandhi",
      title: "संजय गांधी निराधार व श्रावणबाळ योजना",
      category: "social",
      badge: "सामाजिक सुरक्षा (Social)",
      benefit: "₹१,५०० मासिक पेन्शन",
      desc: "निराधार वृद्ध, दिव्यांग व्यक्ती, विधवा महिला आणि अनाथ मुलांसाठी मासिक निर्वाह भत्ता पेन्शन योजना.",
      highlights: "६५ वर्षांवरील ज्येष्ठ नागरिक, किमान ४०% दिव्यांगत्व किंवा निराधार महिला, उत्पन्न मर्यादा ₹२१,०००/वर्ष.",
      link: "https://sjsa.maharashtra.gov.in"
    },
    {
      id: "kusum_solar",
      title: "पीएम कुसुम सौर कृषी पंप योजना",
      category: "agri",
      badge: "सौर कृषी ऊर्जा (Solar Pump)",
      benefit: "९०% ते ९५% शासकीय अनुदान",
      desc: "शेतकऱ्यांना सिंचनासाठी दिवसा वीज मिळावी म्हणून ३ HP, ५ HP व ७.५ HP सौर कृषी पंपांवर भरघोस अनुदान.",
      highlights: "लोडशेडिंगची चिंता मिटली, शून्य वीज बिल आणि पाण्याची शाश्वत उपलब्धता.",
      link: "https://pmkusum.mnre.gov.in"
    },
    {
      id: "mahila_shetakari",
      title: "महिला शेतकरी सक्षमीकरण योजना (MKSP)",
      category: "women agri portals",
      badge: "महिला व कृषी (Women & Agri)",
      benefit: "प्रशिक्षण, अवजारे व बीज अनुदान",
      desc: "ग्रामीण भागातील महिला शेतकऱ्यांचा शेतीमध्ये सहभाग वाढवून त्यांना आधुनिक सेंद्रिय शेती, औजारे बँक व स्वावलंबी शेतीसाठी आर्थिक व तांत्रिक सहाय्य.",
      highlights: "महिला शेतकरी उत्पादक गट (FPO), सेंद्रिय निविष्ठा उत्पादन व मूल्यवर्धन प्रशिक्षण. अधिकृत पोर्टल: mksp.gov.in",
      link: "https://mksp.gov.in/"
    },
    {
      id: "mahadbt_farmer",
      title: "महाडीबीटी शेतकरी लॉगिन (MahaDBT Farmer Portal)",
      category: "agri portals",
      badge: "थेट शेतकरी लाभ (MahaDBT)",
      benefit: "ट्रॅक्टर, सिंचन व औजारे १००% थेट लाभ",
      desc: "महाराष्ट्र शासनाच्या कृषी विभागाचे अधिकृत पोर्टल. शेती औजारे, ट्रॅक्टर, ठिबक व तुषार सिंचन, पीव्हीसी पाईप्स, शेततळे व फळबाग अनुदानासाठी थेट शेतकरी लॉगिन.",
      highlights: "एकाच अर्जावर अनेक कृषी योजनांचा लाभ, आधार संलग्न थेट बँक खात्यात अनुदान वितरण. अधिकृत पोर्टल: mahadbt.maharashtra.gov.in",
      link: "https://mahadbt.maharashtra.gov.in/farmer/login/login"
    },
    {
      id: "agristack",
      title: "अॅग्रीस्टॅक - डिजिटल शेतकरी ओळख (AgriStack)",
      category: "agri portals",
      badge: "डिजिटल कृषी (AgriStack)",
      benefit: "डिजिटल फार्मर आयडी (Farmer ID)",
      desc: "केंद्र व राज्य शासनाचा महत्त्वाकांक्षी डिजिटल कृषी प्रकल्प. शेतकऱ्यांचे डिजिटल ओळखपत्र (Farmer Registry), ई-पीक पाहणी, थेट पीक कर्ज व पीक विम्याची डिजिटल पडताळणी.",
      highlights: "आधार व ७/१२ संलग्न डिजिटल शेतकरी नोंद, मध्यस्थांशिवाय सर्व शासकीय योजनांचा पारदर्शक लाभ. अधिकृत पोर्टल: agristack.gov.in",
      link: "https://agristack.gov.in/"
    },
    {
      id: "csc",
      title: "सीएससी डिजिटल सेवा केंद्र (CSC Digital Seva)",
      category: "portals",
      badge: "ई-प्रशासन (Digital Seva)",
      benefit: "४००+ शासकीय व बँकिंग सेवा",
      desc: "कॉमन सर्व्हिस सेंटर (CSC) हे ग्रामीण भागातील नागरिकांना शासकीय दाखले, पॅन कार्ड, आधार सेवा, पेन्शन, विमा, बँकिंग व विविध स्पर्धा परीक्षा अर्ज भरण्यासाठीचे अधिकृत केंद्र आहे.",
      highlights: "ग्रामस्थांना तालुक्याला न जाता गावातील सीएससी केंद्रातून सर्व योजना व सेवा एकाच छताखाली उपलब्ध. अधिकृत पोर्टल: digitalseva.csc.gov.in",
      link: "https://digitalseva.csc.gov.in/"
    },
    {
      id: "mahabocw",
      title: "महाबीओसीडब्ल्यू कामगार कल्याण मंडळ (MahaBOCW)",
      category: "social portals",
      badge: "कामगार कल्याण (Labour Welfare)",
      benefit: "भांडी संच, सुरक्षा किट व पेन्शन",
      desc: "महाराष्ट्र इमारत व इतर बांधकाम कामगार कल्याणकारी मंडळ (MahaBOCW) अंतर्गत नोंदणीकृत कामगारांना मोफत संसारोपयोगी भांडी संच, सुरक्षा संच, आरोग्य विमा व मासिक पेन्शन सहाय्य.",
      highlights: "१८ ते ६० वयोगटातील ९० दिवस बांधकाम काम केलेले कामगार, स्मार्ट ओळखपत्र वाटप. अधिकृत पोर्टल: mahabocw.in",
      link: "https://mahabocw.in/"
    },
    {
      id: "ayushman",
      title: "आयुष्मान भारत - आभा व पीएम-जेएवाय (Ayushman Bharat)",
      category: "social portals",
      badge: "आरोग्य सुरक्षा (Health Shield)",
      benefit: "₹५,००,००० मोफत कॅशलेस उपचार",
      desc: "पंतप्रधान जन आरोग्य योजनेअंतर्गत देशातील व राज्यातील प्रमुख सरकारी व खाजगी रुग्णालयांमध्ये दरवर्षी ५ लाख रुपयांपर्यंत मोफत कॅशलेस उपचार व डिजिटल आभा कार्ड.",
      highlights: "गंभीर आजार, शस्त्रक्रिया, औषधे व तपासण्या मोफत. संपूर्ण कुटुंबासाठी एकाच कार्डावर संरक्षण. अधिकृत पोर्टल: beneficiary.nha.gov.in",
      link: "https://beneficiary.nha.gov.in/"
    },
    {
      id: "mahabms",
      title: "महाबीएमएस प्रणाली (MahaBMS - Works & Budget)",
      category: "portals",
      badge: "बांधकाम व निधी (Works & Budget)",
      benefit: "विकास निधी व अंदाजपत्रक व्यवस्थापन",
      desc: "महाराष्ट्र इमारत व विकासकामे बजेट व्यवस्थापन प्रणाली. ग्रामपंचायत, पंचायत समिती व जिल्हा परिषद अंतर्गत इमारती, रस्ते व पायाभूत विकासकामांच्या निधी वितरणाचे अधिकृत पोर्टल.",
      highlights: "शासकीय इमारती, शाळा, दवाखाने व विकासकामांच्या अंदाजपत्रकांची (Estimates) तपासणी व निधी ट्रॅकिंग. अधिकृत पोर्टल: mahabms.maharashtra.gov.in",
      link: "https://mahabms.maharashtra.gov.in/"
    },
    {
      id: "mahabhulekh",
      title: "महाभूलेख (MahaBhulekh - ७/१२ व ८-अ भूमी अभिलेख)",
      category: "agri portals",
      badge: "जमीन महसूल (Land Records)",
      benefit: "डिजिटल ७/१२, ८-अ व फेरफार ऑनलाईन",
      desc: "महाराष्ट्र शासनाच्या महसूल विभागाचे अधिकृत महाभूलेख पोर्टल. सर्व शेतजमिनींचे डिजिटल स्वाक्षरी असलेले ७/१२ व ८-अ उतारे आणि फेरफार स्थिती मोफत उपलब्ध.",
      highlights: "तलाठी कार्यालयात न जाता घरबसल्या मोबाइलवरून तात्काळ अधिकृत ७/१२ व ८-अ उतारा पहा व डाऊनलोड करा. अधिकृत पोर्टल: bhulekh.mahabhumi.gov.in",
      link: "https://bhulekh.mahabhumi.gov.in/"
    },
    {
      id: "rcms",
      title: "आरसीएमएस रेशन कार्ड पोर्टल (RCMS Maharashtra)",
      category: "social portals",
      badge: "अन्न व नागरी पुरवठा (Ration Portal)",
      benefit: "डिजिटल रेशन कार्ड व धान्य कोटा",
      desc: "अन्न, नागरी पुरवठा व ग्राहक संरक्षण विभागाचे अधिकृत रेशन कार्ड पोर्टल (RCMS). नवीन रेशन कार्ड अर्ज, विभक्त रेशन कार्ड, नाव जोडणे / कमी करणे व मासिक धान्य वाटप तपासणी.",
      highlights: "राष्ट्रीय अन्न सुरक्षा कायदा (NFSA) अंतर्गत मोफत रेशन धान्य कोटा, शिधापत्रिका ऑनलाइन पडताळणी. अधिकृत पोर्टल: rcms.mahafood.gov.in",
      link: "https://rcms.mahafood.gov.in/"
    },
    {
      id: "mahaonline",
      title: "महाऑनलाइन आपले सरकार पोर्टल (MahaOnline)",
      category: "portals",
      badge: "शासकीय सेवा (Aaple Sarkar)",
      benefit: "सर्व शासकीय दाखले व प्रमाणपत्रे",
      desc: "महाराष्ट्र शासनाचे नागरिक सेवा पोर्टल. जातीचा दाखला, उत्पन्नाचा दाखला, डोमिसाईल (अधिवास), नॉन-क्रिमीलेअर, वय व राष्ट्रीयत्व दाखल्यांसाठी थेट ऑनलाइन अर्ज.",
      highlights: "ठरवून दिलेल्या वेळेत डिजिटल स्वाक्षरीसह अधिकृत प्रमाणपत्र घरपोच उपलब्ध. अधिकृत पोर्टल: aaplesarkar.mahaonline.gov.in",
      link: "https://aaplesarkar.mahaonline.gov.in/"
    },
    {
      id: "pan_services",
      title: "पॅन कार्ड सेवा (PAN Services - NSDL / Protean)",
      category: "portals",
      badge: "आयकर व ओळख पुरावा (PAN ID)",
      benefit: "नवीन पॅन कार्ड व इन्स्टंट ई-पॅन",
      desc: "आयकर विभागाचे अधिकृत पॅन कार्ड अर्ज पोर्टल. नवीन पॅन कार्ड (Form 49A), पॅन कार्ड दुरुस्ती, हरवलेले पॅन कार्ड रीप्रिंट आणि आधार-पॅन लिंकिंग सेवा.",
      highlights: "आधार ई-केवायसीद्वारे काही मिनिटांत इन्स्टंट डिजिटल ई-पॅन आणि १० दिवसांत मूळ प्लास्टिक कार्ड घरी उपलब्ध.",
      link: "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html"
    },
    {
      id: "sarkari_vigyapan",
      title: "सरकारी विज्ञापन (Sarkari Vigyapan Portal)",
      category: "portals",
      badge: "योजना व भरती अपडेट्स (Daily Alerts)",
      benefit: "सर्व ताज्या शासकीय योजना व जाहिराती",
      desc: "केंद्र व राज्य शासनाच्या सर्व ताज्या योजना, नोकरी भरती जाहिराती, निकाल, प्रवेशपत्रे, शिष्यवृत्ती आणि शासकीय योजनांच्या अर्जांची संपूर्ण खात्रीशीर माहिती एकाच ठिकाणी.",
      highlights: "शेतकऱ्यांना, विद्यार्थ्यांना व तरुणांना सरकारी योजनांचे थेट अर्ज दुवे (Direct Links) व मोफत अलर्ट्स. अधिकृत संकेतस्थळ: sarkarivigyapan.com",
      link: "https://sarkarivigyapan.com/"
    },
    {
      id: "maha_gov",
      title: "महाराष्ट्र शासन अधिकृत संकेतस्थळ (Government of Maharashtra)",
      category: "portals",
      badge: "राज्य शासन मुख्य पोर्टल",
      benefit: "सर्व शासकीय विभाग, शासन निर्णय (GR) व सेवा",
      desc: "महाराष्ट्र शासनाचे अधिकृत मुख्य वेब पोर्टल. राज्य शासनाची सर्व मंत्रालये, विभाग, ताज्या अधिसूचना, शासन निर्णय (GR), लोककल्याणकारी धोरणे आणि शासकीय योजनांची अधिकृत माहिती.",
      highlights: "सर्व खाती, परिपत्रके, जीआर आणि थेट नागरिक सेवांचा एकात्मिक प्रवेशद्वार. अधिकृत संकेतस्थळ: maharashtra.gov.in",
      link: "https://maharashtra.gov.in/"
    },
    {
      id: "india_gov",
      title: "राष्ट्रीय पोर्टल - भारत सरकार (National Portal of India)",
      category: "portals",
      badge: "केंद्र शासन राष्ट्रीय पोर्टल",
      benefit: "भारतातील सर्व केंद्रीय सेवा व योजनांचा महासंग्रह",
      desc: "भारत सरकारचे अधिकृत एकल खिडकी राष्ट्रीय पोर्टल (National Portal of India). नागरिक, शेतकरी, व्यावसायिक आणि अनिवासी भारतीयांसाठी केंद्र व सर्व राज्य शासनांच्या १२,०००+ ऑनलाइन सेवांची संपूर्ण माहिती एकाच छताखाली.",
      highlights: "केंद्र सरकारच्या सर्व योजना, प्रमाणपत्रे, कायदे, निविदा व कल्याणकारी उपक्रमांची अधिकृत माहिती. अधिकृत पोर्टल: india.gov.in",
      link: "https://www.india.gov.in/"
    },
    {
      id: "egramswaraj",
      title: "ई-ग्रामस्वराज पोर्टल (eGramSwaraj - Panchayati Raj)",
      category: "portals",
      badge: "पंचायत राज मंत्रालय (MoPR)",
      benefit: "ग्रामपंचायत विकास आराखडा (GPDP), निधी व कामांची माहिती",
      desc: "केंद्रीय पंचायत राज मंत्रालयाचे अधिकृत ई-ग्रामस्वराज पोर्टल. ग्रामपंचायत विकास आराखडा (GPDP), १५ वा वित्त आयोग निधी, मंजूर विकासकामे, खर्च व लेखापरीक्षण अहवाल पारदर्शकपणे पाहण्यासाठी.",
      highlights: "गावातील सर्व कामांचा आराखडा, निधी विनियोग व प्रगती अहवाल थेट ऑनलाइन पहा. अधिकृत पोर्टल: egramswaraj.gov.in",
      link: "https://egramswaraj.gov.in/"
    },
    {
      id: "ecourts_filing",
      title: "ई-कोर्ट्स ई-फायलिंग पोर्टल (e-Courts Online Filing)",
      category: "portals",
      badge: "न्यायालयीन ई-सेवा (e-Courts)",
      benefit: "ऑनलाइन केस फायलिंग, निकाल व न्यायालयीन सेवा",
      desc: "भारत सरकारच्या न्याय विभागाचे अधिकृत ई-कोर्ट्स ई-फायलिंग पोर्टल. नागरिक व वकिलांसाठी ऑनलाइन खटला नोंदणी, कागदपत्रे सादर करणे, खटल्याची स्थिती आणि न्यायालयीन आदेश तपासण्याची सुविधा.",
      highlights: "घरबसल्या सुरक्षित ऑनलाइन न्यायालयीन फायलिंग व खटला माहिती सेवा. अधिकृत पोर्टल: filing.ecourts.gov.in",
      link: "https://filing.ecourts.gov.in/pdedev/"
    }
  ],
  worksSummary: {
    totalFund: "₹१.४५ कोटी",
    completedCount: "१८ कामे",
    ongoingCount: "४ कामे",
    solarCoverage: "१००% वॉर्ड"
  },
  works: [
    {
      id: "work_road",
      title: "मुख्य रस्ता ते शाळा सिमेंट काँक्रीट रस्ता",
      desc: "बस स्थानक ते जिल्हा परिषद शाळा दरम्यान अंतर्गत सिमेंट रस्ता व दोन्ही बाजूंना पेव्हर ब्लॉक फुटपाथ.",
      image: "assets/images/project-road.svg",
      statusType: "completed",
      progress: 100,
      progressText: "१००% पूर्ण",
      fund: "₹२२.५० लाख",
      source: "१५ वा वित्त आयोग",
      detail3: "वर्ष: २०२४-२५",
      detail4: "ठेकेदार: श्री समर्थ इन्फ्रा"
    },
    {
      id: "work_ro_water",
      title: "RO शुद्ध जल प्रकल्प व स्मार्ट वॉटर एटीएम",
      desc: "ग्रामस्थांना नाममात्र दरात (₹५ प्रति २० लिटर) २४ तास शुद्ध, क्षारमुक्त व थंड पिण्याचे पाणी उपलब्ध.",
      image: "assets/images/project-water.svg",
      statusType: "completed",
      progress: 100,
      progressText: "१००% पूर्ण",
      fund: "₹१४.०० लाख",
      source: "जल जीवन मिशन",
      detail3: "क्षमता: १०,००० लिटर/दिवस",
      detail4: "लाभार्थी: संपूर्ण गाव"
    },
    {
      id: "work_solar",
      title: "सर्व ७ प्रभागांत हाय-मास्ट व सौर पथदिवे",
      desc: "गावातील सर्व मुख्य चौक व गल्ल्यांमध्ये १२.५ मीटर हाय-मास्ट आणि १२० सौर एलईडी पथदिवे बसवण्यात आले.",
      image: "assets/images/project-solar.svg",
      statusType: "completed",
      progress: 100,
      progressText: "१००% पूर्ण",
      fund: "₹८.७५ लाख",
      source: "ग्रामनिधी / DPDC",
      detail3: "एकूण दिवे: १२० दिवे",
      detail4: "वार्षिक वीज बचत: ₹१.८० लाख"
    },
    {
      id: "work_drainage",
      title: "भूमिगत सांडपाणी गटारे व घनकचरा व्यवस्थापन",
      desc: "गावात डासांचा प्रादुर्भाव रोखण्यासाठी बंदिस्त आरसीसी ड्रेनेज व ओला-सुका कचरा प्रक्रिया शेड बांधकाम.",
      image: "assets/images/project-drainage.svg",
      statusType: "ongoing",
      progress: 80,
      progressText: "८०% पूर्ण",
      fund: "₹२८.५० लाख",
      source: "स्वच्छ भारत मिशन (ग्रा.)",
      detail3: "अपेक्षित पूर्णता: नोव्हेंबर २०२६",
      detail4: "ठेकेदार: पंचवटी कन्स्ट्रक्शन्स"
    },
    {
      id: "work_school",
      title: "आदर्श डिजिटल शाळा व ग्राम वाचनालय",
      desc: "जि. प. प्राथमिक शाळेत स्मार्ट इंटरअॅक्टिव्ह टीव्ही पॅनेल्स, सायन्स लॅब, संगणक कक्ष व स्पर्धा परीक्षा वाचनालय.",
      image: "assets/images/project-school.svg",
      statusType: "completed",
      progress: 100,
      progressText: "१००% पूर्ण",
      fund: "₹१६.०० लाख",
      source: "CSR व ग्राम निधी",
      detail3: "विद्यार्थी संख्या: २८० विद्यार्थी",
      detail4: "सुविधा: ई-लर्निंग, वायफाय"
    },
    {
      id: "work_gym",
      title: "खुले व्यायामशाळा (Open Gym) व क्रीडांगण",
      desc: "गावातील युवक, युवती व ज्येष्ठांच्या आरोग्यासाठी आधुनिक ओपन जीम साहित्य व जॉगिंग ट्रॅकची निर्मिती.",
      image: "assets/images/project-gym.svg",
      statusType: "completed",
      progress: 100,
      progressText: "१००% पूर्ण",
      fund: "₹७.५० लाख",
      source: "क्रीडा विकास निधी",
      detail3: "साहित्य: १२ प्रकारचे उपकरणे",
      detail4: "स्थान: मारुती मंदिर परिसर"
    }
  ],
  gallery: [
    {
      id: "gal_road",
      image: "assets/images/project-road.svg",
      caption: "प्रभाग १ सिमेंट काँक्रीट रस्ता व पेव्हर ब्लॉक"
    },
    {
      id: "gal_water",
      image: "assets/images/project-water.svg",
      caption: "नवीन RO पाणी प्रकल्प व वॉटर एटीएम"
    },
    {
      id: "gal_solar",
      image: "assets/images/project-solar.svg",
      caption: "चौकातील सौर हाय-मास्ट प्रकाश व्यवस्था"
    },
    {
      id: "gal_school",
      image: "assets/images/project-school.svg",
      caption: "आदर्श प्राथमिक डिजिटल शाळा संकुल"
    }
  ]
};

// Application state
let portalData = null;
let isAdminMode = false;
let pendingPostLoginTab = null;
let currentAppsFilter = 'all';
const ADMIN_STORAGE_KEY = 'tapowan_portal_data_v1';
const ADMIN_SESSION_KEY = 'tapowan_admin_active';
const ADMIN_PIN_STORAGE_KEY = 'tapowan_admin_pin_v1';
const DEFAULT_ADMIN_PIN = '1234';

function getAdminPassword() {
  try {
    return localStorage.getItem(ADMIN_PIN_STORAGE_KEY) || DEFAULT_ADMIN_PIN;
  } catch (e) {
    return DEFAULT_ADMIN_PIN;
  }
}

function setAdminPassword(newPassword) {
  try {
    localStorage.setItem(ADMIN_PIN_STORAGE_KEY, newPassword);
    return true;
  } catch (e) {
    console.error('Error saving admin password:', e);
    return false;
  }
}

// Load stored data or initialize
function loadPortalData() {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (raw) {
      portalData = JSON.parse(raw);
      // Auto-merge new default yojnas if missing from existing stored data
      if (Array.isArray(portalData.yojnas)) {
        defaultPortalData.yojnas.forEach(defYojna => {
          if (!portalData.yojnas.some(y => y.id === defYojna.id)) {
            portalData.yojnas.push(defYojna);
          }
        });
      }
      if (!portalData.worksSummary) {
        portalData.worksSummary = JSON.parse(JSON.stringify(defaultPortalData.worksSummary));
      }
      if (!Array.isArray(portalData.works)) {
        portalData.works = JSON.parse(JSON.stringify(defaultPortalData.works));
      }
      if (!Array.isArray(portalData.gallery)) {
        portalData.gallery = JSON.parse(JSON.stringify(defaultPortalData.gallery));
      }
    } else {
      portalData = JSON.parse(JSON.stringify(defaultPortalData));
      savePortalData();
    }
  } catch (err) {
    console.error('Error loading portal data:', err);
    portalData = JSON.parse(JSON.stringify(defaultPortalData));
  }
}

function savePortalData() {
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(portalData));
  } catch (err) {
    console.error('Error saving portal data:', err);
  }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  loadPortalData();
  renderAllDynamicContent();
  setupAdminControls();

  // Restore admin session if previously unlocked
  if (sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true') {
    enableAdminMode(false);
  }
});

/* ==========================================================================
   DYNAMIC RENDERING FUNCTIONS
   ========================================================================== */
function renderAllDynamicContent() {
  renderLeadership();
  renderYojnas();
  renderWorksSummary();
  renderWorks();
  renderGallery();
  renderHeroStats();
  renderTicker();
  renderVillageInfo();
}

// 1. Render Leadership (Sarpanch, Up-Sarpanch, Gram Sevak, Talathi, Members)
function renderLeadership() {
  const container = document.getElementById('leadershipGridContainer');
  if (!container || !portalData.leadership) return;

  container.innerHTML = portalData.leadership.map((leader, index) => {
    return `
      <div class="leader-card" data-leader-id="${leader.id}">
        <div class="admin-card-actions">
          <button class="btn-admin-pill btn-admin-edit" onclick="openLeaderEditModal('${leader.id}')" title="माहिती संपादित करा">
            ✏️ संपादन
          </button>
          ${leader.isCustom ? `
            <button class="btn-admin-pill btn-admin-delete" onclick="deleteCustomLeader('${leader.id}')" title="सदस्य हटवा">
              🗑️
            </button>
          ` : ''}
        </div>
        <div class="leader-photo-wrap">
          <img src="${leader.photo || 'assets/images/sarpanch.svg'}" alt="${leader.role}" class="leader-photo-img" onerror="this.src='assets/images/sarpanch.svg'">
        </div>
        <span class="leader-role">${leader.role}</span>
        <h3>${leader.name}</h3>
        <p class="leader-desc">${leader.desc}</p>
        <div class="leader-contact-links">
          <a href="tel:${leader.phone}" class="leader-phone-pill">📞 ${leader.phone}</a>
        </div>
      </div>
    `;
  }).join('');
}

// 2. Render Yojnas (Schemes Grid)
function renderYojnas() {
  const container = document.getElementById('schemesGridContainer');
  if (!container || !portalData.yojnas) return;

  container.innerHTML = portalData.yojnas.map((yojna) => {
    return `
      <div class="scheme-card" data-category="${yojna.category || 'all'}" data-yojna-id="${yojna.id}">
        <div class="admin-card-actions">
          <button class="btn-admin-pill btn-admin-edit" onclick="openYojnaEditModal('${yojna.id}')" title="योजना संपादित करा">
            ✏️ Edit
          </button>
          <button class="btn-admin-pill btn-admin-delete" onclick="deleteYojna('${yojna.id}')" title="योजना हटवा">
            🗑️ हटवा
          </button>
        </div>
        <div class="scheme-card-header">
          <span class="scheme-category-badge">${yojna.badge || 'शासकीय योजना'}</span>
          <span class="scheme-benefit-tag">${yojna.benefit || 'थेट शासकीय लाभ'}</span>
        </div>
        <div class="scheme-card-body">
          <div>
            <h3>${yojna.title}</h3>
            <p>${yojna.desc || ''}</p>
            <div class="scheme-highlights">
              ${yojna.highlights || ''}
            </div>
          </div>
          <div class="scheme-actions">
            ${yojna.link ? `
              <a href="${yojna.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                अधिकृत पोर्टलवर जा ↗
              </a>
            ` : ''}
            <button class="btn btn-outline-primary btn-sm btn-apply-service" data-service-name="${yojna.title}">
              मार्गदर्शन / नोंदणी
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-bind modal buttons
  document.querySelectorAll('#schemesGridContainer .btn-apply-service').forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service-name') || 'योजना मार्गदर्शन';
      const inputHidden = document.getElementById('modalServiceNameInput');
      const titleSpan = document.getElementById('modalServiceTitle');
      if (inputHidden) inputHidden.value = serviceName;
      if (titleSpan) titleSpan.textContent = serviceName;
      const receiptBox = document.getElementById('applicationReceiptResult');
      if (receiptBox) receiptBox.style.display = 'none';
      const serviceForm = document.getElementById('serviceApplicationForm');
      if (serviceForm) {
        serviceForm.style.display = 'block';
        serviceForm.reset();
      }
      openModal('serviceApplyModal');
    });
  });

  // Re-trigger current filter
  const activeFilterBtn = document.querySelector('.scheme-filter-btn.active');
  if (activeFilterBtn) {
    const cat = activeFilterBtn.getAttribute('data-category');
    document.querySelectorAll('.scheme-card').forEach(card => {
      const cardCats = (card.getAttribute('data-category') || '').split(' ');
      if (cat === 'all' || cardCats.includes(cat)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }
}

// 3. Render Hero Stats
function renderHeroStats() {
  const stats = portalData.villageInfo.stats;
  if (!stats) return;

  const statItems = document.querySelectorAll('.hero-stats-row .stat-item');
  if (statItems.length >= 4) {
    statItems[0].querySelector('.stat-number').textContent = stats.population || '४,८५०+';
    statItems[1].querySelector('.stat-number').textContent = stats.wards || '७';
    statItems[2].querySelector('.stat-number').textContent = stats.waterConnection || '१००%';
    statItems[3].querySelector('.stat-number').textContent = stats.activeSchemes || '२०+';
  }
}

// 4. Render Ticker
function renderTicker() {
  const tickerEl = document.querySelector('.ticker-text');
  if (tickerEl && portalData.villageInfo.tickerMsg) {
    tickerEl.textContent = portalData.villageInfo.tickerMsg;
  }
}

// 5. Render Village Info
function renderVillageInfo() {
  const info = portalData.villageInfo;
  if (!info) return;

  const titleEl = document.querySelector('.brand-titles h1');
  if (titleEl && info.name) titleEl.textContent = info.name;

  const subEl = document.querySelector('.brand-titles p');
  if (subEl && info.sub) subEl.textContent = info.sub;

  const tagEl = document.querySelector('.brand-titles .gov-sub');
  if (tagEl && info.tagline) tagEl.textContent = info.tagline;
}

// 6. Render Works Summary Overview
function renderWorksSummary() {
  const sum = portalData.worksSummary;
  const container = document.getElementById('worksStatGridContainer');
  if (!sum || !container) return;

  const boxes = container.querySelectorAll('.work-summary-box .summary-val');
  if (boxes.length >= 4) {
    boxes[0].textContent = sum.totalFund || '₹१.४५ कोटी';
    boxes[1].textContent = sum.completedCount || '१८ कामे';
    boxes[2].textContent = sum.ongoingCount || '४ कामे';
    boxes[3].textContent = sum.solarCoverage || '१००% वॉर्ड';
  }
}

// 7. Render Works Projects Grid
function renderWorks() {
  const container = document.getElementById('worksGridContainer');
  if (!container || !Array.isArray(portalData.works)) return;

  const esc = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v || '');

  container.innerHTML = portalData.works.map(work => {
    const isCompleted = work.statusType === 'completed';
    const badgeClass = isCompleted ? 'badge-completed' : 'badge-ongoing';
    const badgeLabel = isCompleted ? 'पूर्ण (Completed)' : 'प्रगतीपथावर (Ongoing)';
    const pct = Math.max(0, Math.min(100, parseInt(work.progress, 10) || 0));

    return `
      <div class="work-project-card" data-work-id="${esc(work.id)}">
        <div class="admin-card-actions">
          <button class="btn-admin-pill btn-admin-edit" onclick="openWorkEditModal('${esc(work.id)}')" title="विकासकाम संपादित करा">
            ✏️ Edit
          </button>
          <button class="btn-admin-pill btn-admin-delete" onclick="deleteWork('${esc(work.id)}')" title="विकासकाम हटवा">
            🗑️ हटवा
          </button>
        </div>
        <div class="work-image-wrap">
          <img src="${esc(work.image || 'assets/images/project-road.svg')}" alt="${esc(work.title)}" onerror="this.src='assets/images/project-road.svg'">
          <span class="work-status-badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <div class="work-body">
          <h3>${esc(work.title)}</h3>
          <p>${esc(work.desc)}</p>
          <div class="work-progress-meta">
            <span>प्रगती (Progress)</span>
            <span>${esc(work.progressText || `${pct}% पूर्ण`)}</span>
          </div>
          <div class="progress-bar-container">
            <div class="progress-bar-fill" style="width: ${pct}%;"></div>
          </div>
          <div class="work-details-list">
            <span><strong>मंजूर निधी:</strong> ${esc(work.fund || '-')}</span>
            <span><strong>निधी स्त्रोत:</strong> ${esc(work.source || '-')}</span>
            ${[work.detail3, work.detail4].map(d => {
              const s = String(d || '').trim();
              if (!s) return '';
              const idx = s.indexOf(':');
              if (idx > 0) {
                return `<span><strong>${esc(s.slice(0, idx + 1))}</strong> ${esc(s.slice(idx + 1).trim())}</span>`;
              }
              return `<span>${esc(s)}</span>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 8. Render Village Development Gallery Grid
function renderGallery() {
  const container = document.getElementById('galleryGridContainer');
  if (!container || !Array.isArray(portalData.gallery)) return;

  const esc = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v || '');

  container.innerHTML = portalData.gallery.map(item => {
    return `
      <div class="gallery-thumbnail" data-gallery-id="${esc(item.id)}">
        <div class="admin-card-actions">
          <button class="btn-admin-pill btn-admin-edit" onclick="openGalleryEditModal('${esc(item.id)}')" title="फोटो संपादित करा">
            ✏️ Edit
          </button>
          <button class="btn-admin-pill btn-admin-delete" onclick="deleteGalleryPhoto('${esc(item.id)}')" title="फोटो हटवा">
            🗑️
          </button>
        </div>
        <img src="${esc(item.image || 'assets/images/project-road.svg')}" alt="${esc(item.caption)}" onerror="this.src='assets/images/project-road.svg'">
        <div class="gallery-caption">${esc(item.caption)}</div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   ADMIN CONTROLS & EVENT SETUP
   ========================================================================== */
function setupAdminControls() {
  // Top bar Admin toggle button
  const toggleBtn = document.getElementById('adminModeToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', handleAdminToggleClick);
  }

  // Main nav Admin link
  const navAdminLink = document.getElementById('navAdminLink');
  if (navAdminLink) {
    navAdminLink.addEventListener('click', handleAdminToggleClick);
  }

  // Floating Admin Bar Buttons
  const btnOpenDashboard = document.getElementById('btnAdminOpenDashboard');
  if (btnOpenDashboard) {
    btnOpenDashboard.addEventListener('click', () => {
      openAdminDashboard();
    });
  }

  const btnAddNewYojnaFloat = document.getElementById('btnAdminAddYojnaFloat');
  if (btnAddNewYojnaFloat) {
    btnAddNewYojnaFloat.addEventListener('click', () => {
      openAdminDashboard('tabYojnas');
      openYojnaAddForm();
    });
  }

  const btnSaveAllFloat = document.getElementById('btnAdminSaveAll');
  if (btnSaveAllFloat) {
    btnSaveAllFloat.addEventListener('click', () => {
      savePortalData();
      showToast('✅ सर्व बदल यशस्वीरित्या सेव्ह झाले!');
    });
  }

  const btnExitAdminFloat = document.getElementById('btnAdminExitMode');
  if (btnExitAdminFloat) {
    btnExitAdminFloat.addEventListener('click', () => {
      disableAdminMode(true);
    });
  }

  // Dashboard Modal Logout button
  const btnDashboardLogout = document.getElementById('btnAdminDashboardLogout');
  if (btnDashboardLogout) {
    btnDashboardLogout.addEventListener('click', () => {
      disableAdminMode(true);
    });
  }

  // Floating change password button
  const btnChangePassFloat = document.getElementById('btnAdminChangePassFloat');
  if (btnChangePassFloat) {
    btnChangePassFloat.addEventListener('click', () => {
      openAdminDashboard('tabSecurity');
    });
  }

  // Toggle eye in login PIN modal
  const btnToggleLoginEye = document.getElementById('btnToggleLoginPinEye');
  if (btnToggleLoginEye) {
    btnToggleLoginEye.addEventListener('click', () => {
      const pinInput = document.getElementById('adminPinInput');
      if (pinInput) {
        const isPass = pinInput.type === 'password';
        pinInput.type = isPass ? 'text' : 'password';
        btnToggleLoginEye.textContent = isPass ? '🙈' : '👁️';
      }
    });
  }

  // In-section "आलेले सर्व अर्ज" button in Citizen Services section
  const btnAllAppsSection = document.getElementById('btnSectionAllApplications');
  if (btnAllAppsSection) {
    btnAllAppsSection.addEventListener('click', () => {
      if (!isAdminMode) {
        pendingPostLoginTab = 'tabApplications';
        promptAdminLogin();
      } else {
        openAdminDashboard('tabApplications');
      }
    });
  }

  // Floating bar "सर्व अर्ज" button
  const btnAppsFloat = document.getElementById('btnAdminApplicationsFloat');
  if (btnAppsFloat) {
    btnAppsFloat.addEventListener('click', () => {
      openAdminDashboard('tabApplications');
    });
  }

  // Floating bar "कामे व गॅलरी" button
  const btnWorksFloat = document.getElementById('btnAdminWorksFloat');
  if (btnWorksFloat) {
    btnWorksFloat.addEventListener('click', () => {
      openAdminDashboard('tabWorksGallery');
    });
  }

  // Applications filter buttons & search input
  document.querySelectorAll('.admin-apps-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentAppsFilter = btn.getAttribute('data-app-filter') || 'all';
      document.querySelectorAll('.admin-apps-filter-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.classList.toggle('btn-primary', active);
        b.classList.toggle('btn-outline-primary', !active);
      });
      populateAdminApplicationsList();
    });
  });

  const appsSearchInput = document.getElementById('adminAppsSearchInput');
  if (appsSearchInput) {
    appsSearchInput.addEventListener('input', () => {
      populateAdminApplicationsList();
    });
  }

  // In-section "+ नवीन विकासकाम जोडा / संपादन" button
  const btnAddWorkSection = document.getElementById('btnSectionAddWork');
  if (btnAddWorkSection) {
    btnAddWorkSection.addEventListener('click', () => {
      if (!isAdminMode) {
        pendingPostLoginTab = 'tabWorksGallery';
        promptAdminLogin();
      } else {
        openAdminDashboard('tabWorksGallery');
        openWorkAddForm();
      }
    });
  }

  // In-section "+ गॅलरी फोटो जोडा / संपादन" button
  const btnAddGallerySection = document.getElementById('btnSectionAddGallery');
  if (btnAddGallerySection) {
    btnAddGallerySection.addEventListener('click', () => {
      if (!isAdminMode) {
        pendingPostLoginTab = 'tabWorksGallery';
        promptAdminLogin();
      } else {
        openAdminDashboard('tabWorksGallery');
        openGalleryAddForm();
      }
    });
  }

  // In-section "+ नवीन योजना जोडा" button in Yojana section
  const btnAddYojnaSection = document.getElementById('btnSectionAddYojna');
  if (btnAddYojnaSection) {
    btnAddYojnaSection.addEventListener('click', () => {
      if (!isAdminMode) {
        pendingPostLoginTab = 'tabYojnas';
        promptAdminLogin();
      } else {
        openAdminDashboard('tabYojnas');
        openYojnaAddForm();
      }
    });
  }

  // In-section "+ पदाधिकारी बदला / जोडा" button
  const btnEditLeadersSection = document.getElementById('btnSectionEditLeaders');
  if (btnEditLeadersSection) {
    btnEditLeadersSection.addEventListener('click', () => {
      if (!isAdminMode) {
        pendingPostLoginTab = 'tabLeadership';
        promptAdminLogin();
      } else {
        openAdminDashboard('tabLeadership');
      }
    });
  }

  // Admin Dashboard Tabs Setup
  setupAdminDashboardTabs();

  // Admin Form Submissions
  setupAdminForms();
}

function handleAdminToggleClick() {
  if (isAdminMode) {
    openAdminDashboard();
  } else {
    pendingPostLoginTab = null;
    promptAdminLogin();
  }
}

// PIN prompt / login
function promptAdminLogin() {
  const pinModal = document.getElementById('adminLoginPinModal');
  if (pinModal) {
    const pinInput = document.getElementById('adminPinInput');
    if (pinInput) {
      pinInput.value = '';
      pinInput.type = 'password';
    }
    const btnEye = document.getElementById('btnToggleLoginPinEye');
    if (btnEye) btnEye.textContent = '👁️';
    const errAlert = document.getElementById('adminLoginErrorAlert');
    if (errAlert) errAlert.style.display = 'none';

    openModal('adminLoginPinModal');
    setTimeout(() => {
      if (pinInput) pinInput.focus();
    }, 200);
  } else {
    // Fallback if modal not present
    const pin = prompt('केवळ अधिकृत प्रशासक! कृपया पासवर्ड प्रविष्ट करा:');
    if (pin && pin.trim() === getAdminPassword()) {
      enableAdminMode(true);
      const targetTab = pendingPostLoginTab || 'tabLeadership';
      pendingPostLoginTab = null;
      openAdminDashboard(targetTab);
    } else if (pin !== null) {
      alert('❌ चुकीचा पासवर्ड! केवळ अधिकृत प्रशासक (Admin) संपादन करू शकतात.');
    }
  }
}

function enableAdminMode(showNotice = true) {
  isAdminMode = true;
  sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
  document.body.classList.add('admin-mode-active');

  const toggleBtn = document.getElementById('adminModeToggleBtn');
  if (toggleBtn) {
    toggleBtn.classList.add('active');
    toggleBtn.innerHTML = '⚙️ ॲडमिन चालू (Edit ON)';
  }

  // Re-render so in-place edit buttons appear
  renderLeadership();
  renderYojnas();
  renderWorks();
  renderGallery();

  if (showNotice) {
    showToast('🟢 ॲडमिन मोड सक्रिय झाला! आपण सरपंच, उपसरपंच, योजना, विकासकामे किंवा गॅलरी बदलू शकता.');
  }
}

function disableAdminMode(redirectToHome = true) {
  isAdminMode = false;
  pendingPostLoginTab = null;
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  document.body.classList.remove('admin-mode-active');

  if (typeof closeAllModals === 'function') {
    closeAllModals();
  }

  const toggleBtn = document.getElementById('adminModeToggleBtn');
  if (toggleBtn) {
    toggleBtn.classList.remove('active');
    toggleBtn.innerHTML = '⚙️ संपादन (Edit)';
  }

  // Re-render to hide edit buttons
  renderLeadership();
  renderYojnas();
  renderWorks();
  renderGallery();

  if (redirectToHome) {
    // Highlight Home nav link and redirect to Home Page
    document.querySelectorAll('.nav-links-list a').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#home');
    });
    if (window.location.hash !== '#home') {
      window.location.hash = '#home';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  showToast('🔒 ॲडमिन लॉगआउट झाले! मुख्यपृष्ठावर येत आहोत.');
}

/* ==========================================================================
   ADMIN DASHBOARD MODAL CONTROLLER
   ========================================================================== */
function openAdminDashboard(activeTab = 'tabLeadership') {
  if (!isAdminMode) {
    promptAdminLogin();
    return;
  }
  openModal('adminDashboardModal');
  switchAdminTab(activeTab);
  populateAdminDashboardData();
}

function setupAdminDashboardTabs() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-target-tab');
      switchAdminTab(targetTab);
    });
  });
}

function switchAdminTab(targetTabId) {
  document.querySelectorAll('.admin-tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-target-tab') === targetTabId);
  });
  document.querySelectorAll('.admin-tab-content-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === targetTabId);
  });
}

function populateAdminDashboardData() {
  populateAdminLeadershipList();
  populateAdminApplicationsList();
  populateAdminYojnaList();
  populateAdminWorksSummaryForm();
  populateAdminWorksList();
  populateAdminGalleryList();
  populateAdminStatsForm();
}

/* ==========================================================================
   WORKS & VILLAGE DEVELOPMENT GALLERY MANAGEMENT
   ========================================================================== */
function populateAdminWorksSummaryForm() {
  const sum = portalData.worksSummary;
  if (!sum) return;

  const elFund = document.getElementById('adminWorkSumFund');
  const elDone = document.getElementById('adminWorkSumDone');
  const elOng = document.getElementById('adminWorkSumOngoing');
  const elSol = document.getElementById('adminWorkSumSolar');

  if (elFund) elFund.value = sum.totalFund || '';
  if (elDone) elDone.value = sum.completedCount || '';
  if (elOng) elOng.value = sum.ongoingCount || '';
  if (elSol) elSol.value = sum.solarCoverage || '';
}

function populateAdminWorksList() {
  const container = document.getElementById('adminWorksList');
  if (!container || !Array.isArray(portalData.works)) return;

  const esc = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v || '');

  container.innerHTML = portalData.works.map((work, idx) => {
    const statusLabel = work.statusType === 'completed' ? '✅ पूर्ण' : '🚧 प्रगतीपथावर';
    return `
      <div class="admin-list-item-card">
        <div style="display:flex; align-items:center; gap:0.85rem; flex:1;">
          <img src="${esc(work.image || 'assets/images/project-road.svg')}" alt="${esc(work.title)}" style="width:56px; height:44px; border-radius:6px; object-fit:cover; border:1px solid var(--border-color); flex-shrink:0;" onerror="this.src='assets/images/project-road.svg'">
          <div class="admin-item-info" style="flex:1;">
            <h4>
              ${idx + 1}. ${esc(work.title)}
              <span class="admin-badge-category">${statusLabel} • ${esc(work.progressText || `${work.progress}%`)}</span>
            </h4>
            <p>💰 निधी: ${esc(work.fund)} | ${esc(work.source)}</p>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-shrink:0;">
          <button type="button" class="btn btn-sm btn-primary" onclick="openWorkEditModal('${esc(work.id)}')">
            ✏️ Edit
          </button>
          <button type="button" class="btn btn-sm btn-outline-primary" style="color:#dc2626; border-color:#dc2626;" onclick="deleteWork('${esc(work.id)}')">
            🗑️ हटवा
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openWorkAddForm() {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabWorksGallery';
    promptAdminLogin();
    return;
  }
  document.getElementById('workFormIdInput').value = '';
  document.getElementById('workFormTitle').textContent = '➕ नवीन विकासकाम जोडा';
  document.getElementById('workFormSubmitBtn').textContent = 'विकासकाम समाविष्ट करा';
  document.getElementById('workEditForm').reset();
  document.getElementById('workInputProgress').value = '100';
  document.getElementById('workInputProgressText').value = '१००% पूर्ण';
  document.getElementById('workInputImage').value = 'assets/images/project-road.svg';

  const container = document.getElementById('workEditFormContainer');
  container.style.display = 'block';
  container.scrollIntoView({ behavior: 'smooth' });
}

function openWorkEditModal(workId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabWorksGallery';
    promptAdminLogin();
    return;
  }
  const work = (portalData.works || []).find(w => w.id === workId);
  if (!work) return;

  openAdminDashboard('tabWorksGallery');

  document.getElementById('workFormIdInput').value = work.id;
  document.getElementById('workFormTitle').textContent = `✏️ विकासकाम संपादन: ${work.title}`;
  document.getElementById('workFormSubmitBtn').textContent = 'बदल सेव्ह करा';

  document.getElementById('workInputTitle').value = work.title || '';
  document.getElementById('workInputStatusType').value = work.statusType || 'completed';
  document.getElementById('workInputProgress').value = work.progress != null ? work.progress : 100;
  document.getElementById('workInputProgressText').value = work.progressText || '';
  document.getElementById('workInputFund').value = work.fund || '';
  document.getElementById('workInputSource').value = work.source || '';
  document.getElementById('workInputDetail3').value = work.detail3 || '';
  document.getElementById('workInputDetail4').value = work.detail4 || '';
  document.getElementById('workInputImage').value = work.image || 'assets/images/project-road.svg';
  document.getElementById('workInputDesc').value = work.desc || '';

  const fileEl = document.getElementById('workInputImageFile');
  if (fileEl) fileEl.value = '';

  const container = document.getElementById('workEditFormContainer');
  container.style.display = 'block';
  container.scrollIntoView({ behavior: 'smooth' });
}

function deleteWork(workId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabWorksGallery';
    promptAdminLogin();
    return;
  }
  const work = (portalData.works || []).find(w => w.id === workId);
  const title = work ? work.title : workId;
  if (!confirm(`आपण '${title}' हे विकासकाम खरोखर वेबसाइटवरून हटवू इच्छिता?`)) return;

  portalData.works = (portalData.works || []).filter(w => w.id !== workId);
  savePortalData();
  renderWorks();
  populateAdminWorksList();
  showToast(`🗑️ '${title}' विकासकाम हटवले!`);
}

function populateAdminGalleryList() {
  const container = document.getElementById('adminGalleryList');
  if (!container || !Array.isArray(portalData.gallery)) return;

  const esc = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v || '');

  container.innerHTML = portalData.gallery.map((item, idx) => {
    return `
      <div class="admin-list-item-card">
        <div style="display:flex; align-items:center; gap:0.85rem; flex:1;">
          <img src="${esc(item.image || 'assets/images/project-road.svg')}" alt="${esc(item.caption)}" style="width:64px; height:48px; border-radius:6px; object-fit:cover; border:1px solid var(--border-color); flex-shrink:0;" onerror="this.src='assets/images/project-road.svg'">
          <div class="admin-item-info" style="flex:1;">
            <h4>${idx + 1}. ${esc(item.caption)}</h4>
            <p>${esc((item.image || '').startsWith('data:') ? 'अपलोड केलेला फोटो (Uploaded Image)' : (item.image || ''))}</p>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; flex-shrink:0;">
          <button type="button" class="btn btn-sm btn-primary" onclick="openGalleryEditModal('${esc(item.id)}')">
            ✏️ Edit
          </button>
          <button type="button" class="btn btn-sm btn-outline-primary" style="color:#dc2626; border-color:#dc2626;" onclick="deleteGalleryPhoto('${esc(item.id)}')">
            🗑️ हटवा
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openGalleryAddForm() {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabWorksGallery';
    promptAdminLogin();
    return;
  }
  document.getElementById('galleryFormIdInput').value = '';
  document.getElementById('galleryFormTitle').textContent = '➕ गॅलरीमध्ये नवीन फोटो जोडा';
  document.getElementById('galleryFormSubmitBtn').textContent = 'फोटो समाविष्ट करा';
  document.getElementById('galleryEditForm').reset();
  document.getElementById('galleryInputImage').value = 'assets/images/project-road.svg';

  const container = document.getElementById('galleryEditFormContainer');
  container.style.display = 'block';
  container.scrollIntoView({ behavior: 'smooth' });
}

function openGalleryEditModal(galleryId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabWorksGallery';
    promptAdminLogin();
    return;
  }
  const item = (portalData.gallery || []).find(g => g.id === galleryId);
  if (!item) return;

  openAdminDashboard('tabWorksGallery');

  document.getElementById('galleryFormIdInput').value = item.id;
  document.getElementById('galleryFormTitle').textContent = `✏️ गॅलरी फोटो संपादन`;
  document.getElementById('galleryFormSubmitBtn').textContent = 'बदल सेव्ह करा';
  document.getElementById('galleryInputCaption').value = item.caption || '';
  document.getElementById('galleryInputImage').value = item.image || 'assets/images/project-road.svg';

  const fileEl = document.getElementById('galleryInputImageFile');
  if (fileEl) fileEl.value = '';

  const container = document.getElementById('galleryEditFormContainer');
  container.style.display = 'block';
  container.scrollIntoView({ behavior: 'smooth' });
}

function deleteGalleryPhoto(galleryId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabWorksGallery';
    promptAdminLogin();
    return;
  }
  const item = (portalData.gallery || []).find(g => g.id === galleryId);
  const caption = item ? item.caption : galleryId;
  if (!confirm(`आपण '${caption}' हा फोटो गॅलरीतून हटवू इच्छिता?`)) return;

  portalData.gallery = (portalData.gallery || []).filter(g => g.id !== galleryId);
  savePortalData();
  renderGallery();
  populateAdminGalleryList();
  showToast('🗑️ गॅलरी फोटो हटवला!');
}

/* ==========================================================================
   COLLECTED APPLICATION QUERIES & SUCCESS WHATSAPP NOTIFICATION
   ========================================================================== */
function normalizeWhatsAppPhone(phoneStr) {
  let digits = String(phoneStr || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    return '91' + digits;
  }
  return digits;
}

function buildApplicantDoneWhatsAppUrl(app) {
  const waPhone = normalizeWhatsAppPhone(app.mobile);
  const msgLines = [
    '🏛️ *ग्रामपंचायत तपोवन - दाखला / प्रमाणपत्र तयार सूचना*',
    '----------------------------------',
    `नमस्कार *${app.name}* जी,`,
    '',
    `आपला *${app.service}* चा अर्ज (संदर्भ क्र.: *${app.id}*) यशस्वीरित्या पूर्ण झाला आहे! ✅`,
    '',
    '🎉 *आपला दाखला / प्रमाणपत्र तयार आहे (Your certificate is done).*',
    'कृपया ग्रामपंचायत कार्यालयात येऊन आपला दाखला घेऊन जावा.',
    '----------------------------------',
    'धन्यवाद! - ग्रामपंचायत कार्यालय, तपोवन'
  ];
  return `https://wa.me/${waPhone}?text=${encodeURIComponent(msgLines.join('\n'))}`;
}

function populateAdminApplicationsList() {
  const container = document.getElementById('adminApplicationsList');
  if (!container || typeof loadSavedApplications !== 'function') return;

  const allApps = loadSavedApplications();
  const pendingCount = allApps.filter(a => a.status !== 'success').length;
  const successCount = allApps.filter(a => a.status === 'success').length;

  const elAll = document.getElementById('appsFilterCountAll');
  const elPending = document.getElementById('appsFilterCountPending');
  const elSuccess = document.getElementById('appsFilterCountSuccess');
  if (elAll) elAll.textContent = allApps.length;
  if (elPending) elPending.textContent = pendingCount;
  if (elSuccess) elSuccess.textContent = successCount;

  const searchTerm = (document.getElementById('adminAppsSearchInput')?.value || '').toLowerCase().trim();

  const filtered = allApps.filter(app => {
    const matchesStatus =
      currentAppsFilter === 'all' ||
      (currentAppsFilter === 'pending' && app.status !== 'success') ||
      (currentAppsFilter === 'success' && app.status === 'success');

    if (!matchesStatus) return false;
    if (!searchTerm) return true;

    const hay = `${app.id} ${app.name} ${app.mobile} ${app.service} ${app.ward} ${app.address}`.toLowerCase();
    return hay.includes(searchTerm);
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:2.5rem 1rem; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:var(--radius-md); color:var(--gray-medium);">
        <div style="font-size:2rem; margin-bottom:0.5rem;">📭</div>
        <div style="font-weight:700; color:var(--primary);">सध्या कोणताही अर्ज / क्वेरी आढळली नाही.</div>
        <p style="font-size:0.84rem; margin:0.35rem 0 0;">नागरिकांनी नागरी सेवा व ऑनलाइन दाखले फॉर्म भरल्यानंतर सर्व अर्ज येथे एकत्रित दिसतील.</p>
      </div>
    `;
    return;
  }

  const esc = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v || '');

  container.innerHTML = filtered.map(app => {
    const isSuccess = app.status === 'success';
    const waDoneUrl = buildApplicantDoneWhatsAppUrl(app);
    const hasValidPhone = Boolean(normalizeWhatsAppPhone(app.mobile));
    const statusBadge = isSuccess
      ? `<span style="background:#dcfce7; color:#15803d; padding:0.2rem 0.6rem; border-radius:999px; font-size:0.75rem; font-weight:700;">✅ पूर्ण / Success</span>`
      : `<span style="background:#fef3c7; color:#b45309; padding:0.2rem 0.6rem; border-radius:999px; font-size:0.75rem; font-weight:700;">⏳ प्रलंबित (Pending)</span>`;

    return `
      <div class="admin-list-item-card" style="flex-direction:column; align-items:stretch; border-left:4px solid ${isSuccess ? '#16a34a' : '#f59e0b'};">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; flex-wrap:wrap;">
          <div class="admin-item-info" style="flex:1;">
            <h4 style="flex-wrap:wrap;">
              <span>${esc(app.name)}</span>
              <span class="admin-badge-category">${esc(app.service)}</span>
              ${statusBadge}
            </h4>
            <p style="margin-top:0.3rem; line-height:1.5;">
              🆔 <strong>${esc(app.id)}</strong> | 📅 ${esc(app.date)} | 📱 <strong>${esc(app.mobile)}</strong> | 🏘️ प्रभाग ${esc(app.ward)}
              <br>🏠 पत्ता: ${esc(app.address)}${app.aadhaar ? ` | 🪪 आधार: ${esc(app.aadhaar)}` : ''}
              ${app.purpose ? `<br>📝 कारण: ${esc(app.purpose)}` : ''}
              ${app.attachedFileName ? `<br>📎 कागदपत्र: ${esc(app.attachedFileName)}` : ''}
              ${isSuccess && app.completedAt ? `<br><span style="color:#15803d; font-weight:600;">✓ काम पूर्ण दिनांक: ${esc(app.completedAt)}</span>` : ''}
            </p>
          </div>

          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
            ${!isSuccess ? `
              <button type="button" class="btn btn-sm btn-green" onclick="markApplicationSuccess('${esc(app.id)}')" title="काम पूर्ण करा आणि अर्जदाराच्या WhatsApp वर कळवा">
                ✅ Success (WhatsApp पाठवा)
              </button>
            ` : `
              ${hasValidPhone ? `
                <a href="${waDoneUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-green" title="अर्जदाराच्या WhatsApp वर पुन्हा कळवा">
                  💬 WhatsApp पाठवा (${esc(app.mobile)})
                </a>
              ` : ''}
              <button type="button" class="btn btn-sm btn-outline-primary" onclick="toggleApplicationPending('${esc(app.id)}')">
                ↩️ Pending
              </button>
            `}
            <button type="button" class="btn btn-sm btn-outline-primary" style="color:#dc2626; border-color:#dc2626;" onclick="deleteApplicationQuery('${esc(app.id)}')" title="अर्ज हटवा">
              🗑️ हटवा
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function markApplicationSuccess(appId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabApplications';
    promptAdminLogin();
    return;
  }

  const list = loadSavedApplications();
  const app = list.find(a => a.id === appId);
  if (!app) return;

  const today = new Date().toLocaleDateString('en-GB');
  app.status = 'success';
  app.statusText = 'दाखला तयार आहे (Success - Ready for Collection)';
  app.completedAt = today;

  saveApplicationsList(list);
  populateAdminApplicationsList();

  const waUrl = buildApplicantDoneWhatsAppUrl(app);
  const waPhone = normalizeWhatsAppPhone(app.mobile);

  showToast(`✅ '${app.name}' यांचा दाखला Success केला! WhatsApp (${app.mobile}) वर संदेश पाठवत आहे...`);

  if (waPhone) {
    const waWin = window.open(waUrl, '_blank');
    if (!waWin) {
      window.location.href = waUrl;
    }
  } else {
    alert('अर्जदाराचा वैध मोबाईल क्रमांक उपलब्ध नाही.');
  }
}

function toggleApplicationPending(appId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabApplications';
    promptAdminLogin();
    return;
  }

  const list = loadSavedApplications();
  const app = list.find(a => a.id === appId);
  if (!app) return;

  app.status = 'pending';
  app.statusText = 'अर्जाची नोंद झाली आहे (Pending)';
  delete app.completedAt;

  saveApplicationsList(list);
  populateAdminApplicationsList();
  showToast(`⏳ '${app.id}' पुन्हा प्रलंबित (Pending) केले.`);
}

function deleteApplicationQuery(appId) {
  if (!isAdminMode) {
    pendingPostLoginTab = 'tabApplications';
    promptAdminLogin();
    return;
  }

  if (!confirm(`आपण '${appId}' हा अर्ज खरोखर यादीतून हटवू इच्छिता?`)) return;

  const list = loadSavedApplications().filter(a => a.id !== appId);
  if (typeof applicationsDb === 'object' && applicationsDb[appId]) {
    delete applicationsDb[appId];
  }
  saveApplicationsList(list);
  populateAdminApplicationsList();
  showToast(`🗑️ अर्ज '${appId}' हटवला.`);
}

/* ==========================================================================
   LEADERSHIP MANAGEMENT (सरपंच, उपसरपंच, ग्रामसेवक, तलाठी)
   ========================================================================== */
function populateAdminLeadershipList() {
  const container = document.getElementById('adminLeadershipList');
  if (!container || !portalData.leadership) return;

  container.innerHTML = portalData.leadership.map(leader => {
    return `
      <div class="admin-list-item-card">
        <div style="display:flex; align-items:center; gap:0.85rem;">
          <img src="${leader.photo || 'assets/images/sarpanch.svg'}" alt="${leader.role}" style="width:50px; height:50px; border-radius:50%; object-fit:cover; border:2px solid var(--saffron);">
          <div class="admin-item-info">
            <h4>
              ${leader.name}
              <span class="admin-badge-category">${leader.role}</span>
            </h4>
            <p>📞 ${leader.phone} | ${leader.desc.substring(0, 75)}...</p>
          </div>
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-sm btn-primary" onclick="openLeaderEditModal('${leader.id}')">
            ✏️ संपादित करा
          </button>
          ${leader.isCustom ? `
            <button class="btn btn-sm btn-outline-primary" style="color:#dc2626; border-color:#dc2626;" onclick="deleteCustomLeader('${leader.id}')">
              🗑️
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function openLeaderEditModal(leaderId) {
  if (!isAdminMode) {
    promptAdminLogin();
    return;
  }
  const leader = portalData.leadership.find(l => l.id === leaderId);
  if (!leader) return;

  document.getElementById('editLeaderIdInput').value = leader.id;
  document.getElementById('editLeaderRoleInput').value = leader.role;
  document.getElementById('editLeaderNameInput').value = leader.name;
  document.getElementById('editLeaderPhoneInput').value = leader.phone;
  document.getElementById('editLeaderPhotoInput').value = leader.photo;
  document.getElementById('editLeaderDescInput').value = leader.desc;

  // Title in modal
  document.getElementById('leaderEditModalTitle').textContent = `${leader.role} माहिती संपादन`;

  openModal('editLeaderModal');
}

function deleteCustomLeader(leaderId) {
  if (!isAdminMode) {
    promptAdminLogin();
    return;
  }
  if (!confirm('आपण हा सदस्य खरोखर हटवू इच्छिता?')) return;

  portalData.leadership = portalData.leadership.filter(l => l.id !== leaderId);
  savePortalData();
  renderLeadership();
  populateAdminLeadershipList();
  showToast('सदस्य हटवण्यात आला.');
}

/* ==========================================================================
   YOJNA MANAGEMENT (योजना जोडा, संपादित करा, हटवा)
   ========================================================================== */
function populateAdminYojnaList() {
  const container = document.getElementById('adminYojnaList');
  if (!container || !portalData.yojnas) return;

  container.innerHTML = portalData.yojnas.map((y, idx) => {
    return `
      <div class="admin-list-item-card">
        <div class="admin-item-info" style="flex:1;">
          <h4>
            ${idx + 1}. ${y.title}
            <span class="admin-badge-category">${y.badge || y.category}</span>
          </h4>
          <p>
            <strong>लाभ:</strong> ${y.benefit || 'लागू नाही'} | 
            <strong>लिंक:</strong> ${y.link ? `<a href="${y.link}" target="_blank" style="color:var(--blue);">${y.link.substring(0, 35)}...</a>` : 'नाही'}
          </p>
        </div>
        <div style="display:flex; gap:0.4rem; flex-shrink:0;">
          <button class="btn btn-sm btn-primary" onclick="openYojnaEditModal('${y.id}')">
            ✏️ Edit
          </button>
          <button class="btn btn-sm btn-outline-primary" style="color:#dc2626; border-color:#dc2626;" onclick="deleteYojna('${y.id}')">
            🗑️ हटवा
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openYojnaAddForm() {
  if (!isAdminMode) {
    promptAdminLogin();
    return;
  }
  document.getElementById('yojnaFormIdInput').value = '';
  document.getElementById('yojnaFormTitle').textContent = '➕ नवीन शासकीय योजना जोडा';
  document.getElementById('yojnaFormSubmitBtn').textContent = 'योजना समाविष्ट करा';
  document.getElementById('yojnaEditForm').reset();

  // Scroll to form
  document.getElementById('yojnaEditFormContainer').style.display = 'block';
  document.getElementById('yojnaEditFormContainer').scrollIntoView({ behavior: 'smooth' });
}

function openYojnaEditModal(yojnaId) {
  if (!isAdminMode) {
    promptAdminLogin();
    return;
  }
  const yojna = portalData.yojnas.find(y => y.id === yojnaId);
  if (!yojna) return;

  openAdminDashboard('tabYojnas');

  document.getElementById('yojnaFormIdInput').value = yojna.id;
  document.getElementById('yojnaFormTitle').textContent = `✏️ योजना संपादन: ${yojna.title}`;
  document.getElementById('yojnaFormSubmitBtn').textContent = 'बदल सेव्ह करा';

  document.getElementById('yojnaInputTitle').value = yojna.title;
  document.getElementById('yojnaInputCategory').value = yojna.category.split(' ')[0] || 'agri';
  document.getElementById('yojnaInputBadge').value = yojna.badge || '';
  document.getElementById('yojnaInputBenefit').value = yojna.benefit || '';
  document.getElementById('yojnaInputDesc').value = yojna.desc || '';
  document.getElementById('yojnaInputHighlights').value = yojna.highlights || '';
  document.getElementById('yojnaInputLink').value = yojna.link || '';

  document.getElementById('yojnaEditFormContainer').style.display = 'block';
  document.getElementById('yojnaEditFormContainer').scrollIntoView({ behavior: 'smooth' });
}

function deleteYojna(yojnaId) {
  if (!isAdminMode) {
    promptAdminLogin();
    return;
  }
  const yojna = portalData.yojnas.find(y => y.id === yojnaId);
  const title = yojna ? yojna.title : yojnaId;

  if (!confirm(`आपण '${title}' ही योजना खरोखर वेबसाइटवरून हटवू इच्छिता?`)) {
    return;
  }

  portalData.yojnas = portalData.yojnas.filter(y => y.id !== yojnaId);
  savePortalData();
  renderYojnas();
  populateAdminYojnaList();
  showToast(`🗑️ '${title}' योजना यशस्वीरित्या हटवली!`);
}

/* ==========================================================================
   VILLAGE STATS & ANNOUNCEMENT TICKER FORM
   ========================================================================== */
function populateAdminStatsForm() {
  const info = portalData.villageInfo;
  if (!info) return;

  const nameInput = document.getElementById('adminInputPanchayatName');
  if (nameInput) nameInput.value = info.name || '';

  const taglineInput = document.getElementById('adminInputTagline');
  if (taglineInput) taglineInput.value = info.tagline || '';

  const tickerInput = document.getElementById('adminInputTicker');
  if (tickerInput) tickerInput.value = info.tickerMsg || '';

  if (info.stats) {
    const popInput = document.getElementById('adminInputPop');
    if (popInput) popInput.value = info.stats.population || '';

    const wardsInput = document.getElementById('adminInputWards');
    if (wardsInput) wardsInput.value = info.stats.wards || '';

    const waterInput = document.getElementById('adminInputWater');
    if (waterInput) waterInput.value = info.stats.waterConnection || '';

    const schemesInput = document.getElementById('adminInputSchemesCount');
    if (schemesInput) schemesInput.value = info.stats.activeSchemes || '';
  }
}

/* ==========================================================================
   SETUP ADMIN FORM SUBMISSIONS
   ========================================================================== */
function setupAdminForms() {
  // 1. PIN Login Form (Only Authorized Admin)
  const pinForm = document.getElementById('adminLoginForm');
  if (pinForm) {
    pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pinInput = document.getElementById('adminPinInput');
      const enteredPin = (pinInput ? pinInput.value : '').trim();
      const correctPin = getAdminPassword();
      const errBox = document.getElementById('adminLoginErrorAlert');

      if (enteredPin && enteredPin === correctPin) {
        if (errBox) errBox.style.display = 'none';
        closeAllModals();
        enableAdminMode(true);
        const targetTab = pendingPostLoginTab || 'tabLeadership';
        pendingPostLoginTab = null;
        openAdminDashboard(targetTab);
      } else {
        if (errBox) {
          errBox.style.display = 'block';
          errBox.innerHTML = '❌ <strong>चुकीचा पासवर्ड!</strong> केवळ अधिकृत प्रशासक (Admin) संपादन करू शकतात.';
        } else {
          alert('❌ चुकीचा पासवर्ड! केवळ अधिकृत प्रशासक (Admin) संपादन करू शकतात.');
        }
        if (pinInput) {
          pinInput.value = '';
          pinInput.focus();
        }
      }
    });
  }

  // 2. Leader Edit Form
  const leaderForm = document.getElementById('editLeaderForm');
  if (leaderForm) {
    leaderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('editLeaderIdInput').value;
      const role = document.getElementById('editLeaderRoleInput').value.trim();
      const name = document.getElementById('editLeaderNameInput').value.trim();
      const phone = document.getElementById('editLeaderPhoneInput').value.trim();
      const photo = document.getElementById('editLeaderPhotoInput').value.trim();
      const desc = document.getElementById('editLeaderDescInput').value.trim();

      const leader = portalData.leadership.find(l => l.id === id);
      if (leader) {
        leader.role = role;
        leader.name = name;
        leader.phone = phone;
        leader.photo = photo;
        leader.desc = desc;
      }

      savePortalData();
      renderLeadership();
      populateAdminLeadershipList();
      closeAllModals();
      showToast(`✅ ${role} माहिती यशस्वीरित्या अद्यतनित झाली!`);
    });
  }

  // 3. Add Custom Leader Form
  const addLeaderForm = document.getElementById('adminAddLeaderForm');
  if (addLeaderForm) {
    addLeaderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = document.getElementById('newLeaderRole').value.trim();
      const name = document.getElementById('newLeaderName').value.trim();
      const phone = document.getElementById('newLeaderPhone').value.trim();
      const photo = document.getElementById('newLeaderPhoto').value.trim() || 'assets/images/upsarpanch.svg';
      const desc = document.getElementById('newLeaderDesc').value.trim();

      const newId = 'member_' + Date.now();
      portalData.leadership.push({
        id: newId,
        role: role,
        name: name,
        phone: phone,
        photo: photo,
        desc: desc,
        isCustom: true
      });

      savePortalData();
      renderLeadership();
      populateAdminLeadershipList();
      addLeaderForm.reset();
      showToast(`✅ नवीन सदस्य '${name}' समाविष्ट करण्यात आला!`);
    });
  }

  // 4. Yojna Add / Edit Form
  const yojnaForm = document.getElementById('yojnaEditForm');
  if (yojnaForm) {
    yojnaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('yojnaFormIdInput').value;
      const title = document.getElementById('yojnaInputTitle').value.trim();
      const category = document.getElementById('yojnaInputCategory').value;
      const badge = document.getElementById('yojnaInputBadge').value.trim();
      const benefit = document.getElementById('yojnaInputBenefit').value.trim();
      const desc = document.getElementById('yojnaInputDesc').value.trim();
      const highlights = document.getElementById('yojnaInputHighlights').value.trim();
      const link = document.getElementById('yojnaInputLink').value.trim();

      if (editId) {
        // Update existing
        const yojna = portalData.yojnas.find(y => y.id === editId);
        if (yojna) {
          yojna.title = title;
          yojna.category = category;
          yojna.badge = badge || category;
          yojna.benefit = benefit;
          yojna.desc = desc;
          yojna.highlights = highlights;
          yojna.link = link;
        }
        showToast(`✅ '${title}' योजना अद्यतनित झाली!`);
      } else {
        // Create new
        const newId = 'yojna_' + Date.now();
        portalData.yojnas.unshift({
          id: newId,
          title: title,
          category: category,
          badge: badge || category,
          benefit: benefit || 'थेट लाभ',
          desc: desc,
          highlights: highlights,
          link: link,
          isCustom: true
        });
        showToast(`🎉 नवीन योजना '${title}' यशस्वीरित्या जोडली!`);
      }

      savePortalData();
      renderYojnas();
      populateAdminYojnaList();
      yojnaForm.reset();
      document.getElementById('yojnaEditFormContainer').style.display = 'none';
    });
  }

  // 5. Village Stats & Info Form
  const statsForm = document.getElementById('adminStatsForm');
  if (statsForm) {
    statsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      portalData.villageInfo.name = document.getElementById('adminInputPanchayatName').value.trim();
      portalData.villageInfo.tagline = document.getElementById('adminInputTagline').value.trim();
      portalData.villageInfo.tickerMsg = document.getElementById('adminInputTicker').value.trim();

      portalData.villageInfo.stats = {
        population: document.getElementById('adminInputPop').value.trim(),
        wards: document.getElementById('adminInputWards').value.trim(),
        waterConnection: document.getElementById('adminInputWater').value.trim(),
        activeSchemes: document.getElementById('adminInputSchemesCount').value.trim()
      };

      savePortalData();
      renderHeroStats();
      renderTicker();
      renderVillageInfo();
      showToast('✅ गाव आकडेवारी व सूचना यशस्वीरित्या सेव्ह झाली!');
    });
  }

  // 5b. Works Summary Overview Form
  const worksSummaryForm = document.getElementById('adminWorksSummaryForm');
  if (worksSummaryForm) {
    worksSummaryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      portalData.worksSummary = {
        totalFund: document.getElementById('adminWorkSumFund').value.trim(),
        completedCount: document.getElementById('adminWorkSumDone').value.trim(),
        ongoingCount: document.getElementById('adminWorkSumOngoing').value.trim(),
        solarCoverage: document.getElementById('adminWorkSumSolar').value.trim()
      };
      savePortalData();
      renderWorksSummary();
      showToast('✅ विकासकामे मुख्य आकडेवारी सेव्ह झाली!');
    });
  }

  // Image File Upload -> DataURL helper
  function bindImageUploadToInput(fileElId, textElId) {
    const fileEl = document.getElementById(fileElId);
    const textEl = document.getElementById(textElId);
    if (!fileEl || !textEl) return;
    fileEl.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        alert('कृपया २ MB पेक्षा लहान फोटो निवडा.');
        fileEl.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = (evt) => {
        textEl.value = evt.target.result;
        showToast('📷 फोटो अपलोड तयार! सेव्ह बटण दाबून जतन करा.');
      };
      reader.readAsDataURL(file);
    });
  }
  bindImageUploadToInput('workInputImageFile', 'workInputImage');
  bindImageUploadToInput('galleryInputImageFile', 'galleryInputImage');

  // 5c. Work Add / Edit Form
  const workForm = document.getElementById('workEditForm');
  if (workForm) {
    workForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!Array.isArray(portalData.works)) portalData.works = [];

      const editId = document.getElementById('workFormIdInput').value;
      const title = document.getElementById('workInputTitle').value.trim();
      const statusType = document.getElementById('workInputStatusType').value;
      const progress = Math.max(0, Math.min(100, parseInt(document.getElementById('workInputProgress').value, 10) || 0));
      const progressText = document.getElementById('workInputProgressText').value.trim() || `${progress}% पूर्ण`;
      const fund = document.getElementById('workInputFund').value.trim();
      const source = document.getElementById('workInputSource').value.trim();
      const detail3 = document.getElementById('workInputDetail3').value.trim();
      const detail4 = document.getElementById('workInputDetail4').value.trim();
      const image = document.getElementById('workInputImage').value.trim() || 'assets/images/project-road.svg';
      const desc = document.getElementById('workInputDesc').value.trim();

      if (editId) {
        const work = portalData.works.find(w => w.id === editId);
        if (work) {
          work.title = title;
          work.statusType = statusType;
          work.progress = progress;
          work.progressText = progressText;
          work.fund = fund;
          work.source = source;
          work.detail3 = detail3;
          work.detail4 = detail4;
          work.image = image;
          work.desc = desc;
        }
        showToast(`✅ '${title}' विकासकाम अद्यतनित झाले!`);
      } else {
        portalData.works.unshift({
          id: 'work_' + Date.now(),
          title,
          statusType,
          progress,
          progressText,
          fund,
          source,
          detail3,
          detail4,
          image,
          desc
        });
        showToast(`🎉 नवीन विकासकाम '${title}' जोडले!`);
      }

      savePortalData();
      renderWorks();
      populateAdminWorksList();
      workForm.reset();
      document.getElementById('workEditFormContainer').style.display = 'none';
    });
  }

  // 5d. Gallery Add / Edit Form
  const galleryForm = document.getElementById('galleryEditForm');
  if (galleryForm) {
    galleryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!Array.isArray(portalData.gallery)) portalData.gallery = [];

      const editId = document.getElementById('galleryFormIdInput').value;
      const caption = document.getElementById('galleryInputCaption').value.trim();
      const image = document.getElementById('galleryInputImage').value.trim() || 'assets/images/project-road.svg';

      if (editId) {
        const item = portalData.gallery.find(g => g.id === editId);
        if (item) {
          item.caption = caption;
          item.image = image;
        }
        showToast('✅ गॅलरी फोटो अद्यतनित झाला!');
      } else {
        portalData.gallery.unshift({
          id: 'gal_' + Date.now(),
          caption,
          image
        });
        showToast('🎉 नवीन फोटो गॅलरीमध्ये जोडला!');
      }

      savePortalData();
      renderGallery();
      populateAdminGalleryList();
      galleryForm.reset();
      document.getElementById('galleryEditFormContainer').style.display = 'none';
    });
  }

  // 6. Backup & Reset Handlers
  const btnExport = document.getElementById('btnExportBackupData');
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      const jsonStr = JSON.stringify(portalData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `grampanchayat_tapowan_data_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('📥 संपूर्ण वेबसाइट डेटा डाऊनलोड झाला!');
    });
  }

  const btnImport = document.getElementById('btnImportBackupData');
  const fileInput = document.getElementById('adminImportFileInput');
  if (btnImport && fileInput) {
    btnImport.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (imported.leadership && imported.yojnas) {
            if (!imported.worksSummary) imported.worksSummary = JSON.parse(JSON.stringify(defaultPortalData.worksSummary));
            if (!Array.isArray(imported.works)) imported.works = JSON.parse(JSON.stringify(defaultPortalData.works));
            if (!Array.isArray(imported.gallery)) imported.gallery = JSON.parse(JSON.stringify(defaultPortalData.gallery));
            portalData = imported;
            savePortalData();
            renderAllDynamicContent();
            populateAdminDashboardData();
            showToast('🎉 डेटा यशस्वीरित्या रिस्टोअर झाला!');
          } else {
            alert('अवैध डेटा फॉरमॅट! कृपया योग्य JSON फाईल निवडा.');
          }
        } catch (err) {
          alert('फाईल वाचण्यात त्रुटी: ' + err.message);
        }
      };
      reader.readAsText(file);
    });
  }

  const btnReset = document.getElementById('btnResetFactoryDefaults');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (confirm('⚠️ सावध रहा: सर्व केलेले बदल नष्ट होतील आणि मूळ डेटा पूर्ववत होईल. सुरू ठेवायचे?')) {
        portalData = JSON.parse(JSON.stringify(defaultPortalData));
        savePortalData();
        renderAllDynamicContent();
        populateAdminDashboardData();
        showToast('🔄 वेबसाइट मूळ डीफॉल्ट डेटावर पूर्ववत केली!');
      }
    });
  }

  // 7. Change Admin Password Form Handler
  const changePassForm = document.getElementById('adminChangePasswordForm');
  if (changePassForm) {
    changePassForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentPass = (document.getElementById('currentAdminPassword').value || '').trim();
      const newPass = (document.getElementById('newAdminPassword').value || '').trim();
      const confirmPass = (document.getElementById('confirmAdminPassword').value || '').trim();
      const alertBox = document.getElementById('passwordChangeAlert');

      function showPassAlert(msg, isSuccess = false) {
        if (!alertBox) return;
        alertBox.style.display = 'block';
        alertBox.style.background = isSuccess ? '#dcfce7' : '#fee2e2';
        alertBox.style.color = isSuccess ? '#15803d' : '#b91c1c';
        alertBox.style.border = `1px solid ${isSuccess ? '#86efac' : '#fca5a5'}`;
        alertBox.innerHTML = msg;
      }

      if (currentPass !== getAdminPassword()) {
        showPassAlert('❌ सध्याचा पासवर्ड चुकीचा आहे!');
        const currInput = document.getElementById('currentAdminPassword');
        if (currInput) currInput.focus();
        return;
      }

      if (newPass.length < 4) {
        showPassAlert('❌ नवीन पासवर्ड किमान ४ अक्षरांचा किंवा अंकांचा असावा!');
        const newInput = document.getElementById('newAdminPassword');
        if (newInput) newInput.focus();
        return;
      }

      if (newPass !== confirmPass) {
        showPassAlert('❌ नवीन पासवर्ड आणि कन्फर्म पासवर्ड जुळत नाहीत!');
        const confInput = document.getElementById('confirmAdminPassword');
        if (confInput) confInput.focus();
        return;
      }

      setAdminPassword(newPass);
      showPassAlert('✅ <strong>प्रशासक पासवर्ड यशस्वीरित्या बदलला आहे!</strong> कृपया हा नवीन पासवर्ड सुरक्षित ठेवा.', true);
      showToast('🔐 प्रशासक पासवर्ड यशस्वीरित्या बदलला!');
      changePassForm.reset();
    });
  }

  // Toggle Show/Hide Passwords in Change Password Tab
  const btnToggleShowPass = document.getElementById('btnToggleShowPasswords');
  if (btnToggleShowPass) {
    btnToggleShowPass.addEventListener('click', () => {
      const inputs = [
        document.getElementById('currentAdminPassword'),
        document.getElementById('newAdminPassword'),
        document.getElementById('confirmAdminPassword')
      ];
      const isPass = inputs[0] && inputs[0].type === 'password';
      inputs.forEach(inp => {
        if (inp) inp.type = isPass ? 'text' : 'password';
      });
      btnToggleShowPass.textContent = isPass ? '🙈 पासवर्ड लपवा' : '👁️ पासवर्ड दाखवा / लपवा';
    });
  }
}
