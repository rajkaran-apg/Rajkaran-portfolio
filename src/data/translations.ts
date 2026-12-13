export type Language = 'en' | 'hi';

export interface TranslationSchema {
  identity: {
    codename: string;
    role: string;
    statusOnline: string;
    availability: string;
    location: string;
    tagline: string;
  };
  nav: {
    command: string;
    dossier: string;
    academics: string;
    certifications: string;
    hackathons: string;
    range: string;
    missions: string;
    transmit: string;
    network: string;
  };
  mobileNav: {
    home: string;
    dossier: string;
    records: string;
    work: string;
    contact: string;
  };
  hero: {
    clearanceBadge: string;
    designation: string;
    intro: string;
    ctaMissions: string;
    ctaContact: string;
    ctaDossier: string;
    telemetryMode: string;
    telemetryFocus: string;
    telemetryCity: string;
    scrollPrompt: string;
  };
  dossier: {
    sectionCode: string;
    title: string;
    subtitle: string;
    tabs: {
      brief: string;
      stack: string;
      education: string;
    };
    bioHeading: string;
    bioParagraph1: string;
    bioParagraph2: string;
    approachHeading: string;
    approachBody: string;
    interestsHeading: string;
    educationHeading: string;
    accoladesHeading: string;
    stackHeading: string;
    requestResumeBtn: string;
  };
  academics: {
    sectionCode: string;
    title: string;
    subtitle: string;
    encryptedBadge: string;
    decryptedBadge: string;
    sgpaLabel: string;
    cgpaLabel: string;
    creditsLabel: string;
    resultLabel: string;
    lockedNotice: string;
    unlockBtn: string;
    lockBtn: string;
    passphrasePlaceholder: string;
    submitKeyBtn: string;
    invalidKeyError: string;
    hintText: string;
    viewMarksheetBtn: string;
    hideMarksheetBtn: string;
    subjectCol: string;
    codeCol: string;
    creditCol: string;
    gradeCol: string;
    semesterWord: string;
  };
  certifications: {
    sectionCode: string;
    title: string;
    subtitle: string;
    issuerLabel: string;
    dateLabel: string;
    idLabel: string;
    inspectBtn: string;
    closePreview: string;
    filterAll: string;
    filterSecurity: string;
    filterCloudData: string;
    filterCore: string;
  };
  hackathons: {
    sectionCode: string;
    title: string;
    subtitle: string;
    organizerLabel: string;
    teamLabel: string;
    scopeLabel: string;
    viewProofBtn: string;
  };
  missions: {
    sectionCode: string;
    title: string;
    subtitle: string;
    roleLabel: string;
    durationLabel: string;
    statusLabel: string;
    stackLabel: string;
    liveDemoBtn: string;
    sourceCodeBtn: string;
    viewHeroShot: string;
    viewMapShot: string;
    placeholderBadge: string;
    placeholderTitle: string;
    placeholderDesc: string;
  };
  contact: {
    sectionCode: string;
    title: string;
    subtitle: string;
    directChannelLabel: string;
    copyEmail: string;
    copiedEmail: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorFallback: string;
    openMailClient: string;
    webRelaySubmit: string;
    activationNoticeTitle: string;
    activationNoticeBody: string;
    localhostHint: string;
    validationName: string;
    validationEmail: string;
    validationMessage: string;
    resumePrefill: string;
  };
  network: {
    sectionCode: string;
    title: string;
    subtitle: string;
    connectAction: string;
    resumeActionTitle: string;
    resumeActionDesc: string;
    resumeActionBtn: string;
  };
  range: {
    sectionCode: string;
    title: string;
    subtitle: string;
    modeEasy: string;
    modeTactical: string;
    modeRadiant: string;
    scoreLabel: string;
    accuracyLabel: string;
    streakLabel: string;
    reactionLabel: string;
    timeLabel: string;
    bestLabel: string;
    startBtn: string;
    restartBtn: string;
    idleTitle: string;
    idleHint: string;
    finishedTitle: string;
    bullseyeText: string;
    hitText: string;
  };
  sectorNav: {
    prev: string;
    next: string;
    returnHomeHint: string;
  };
  controls: {
    soundOn: string;
    soundOff: string;
    languageLabel: string;
    protocolHintDesktop: string;
    protocolHintMobile: string;
    skipBoot: string;
  };
  boot: {
    steps: string[];
    granted: string;
  };
  secret: {
    badge: string;
    title: string;
    subtitle: string;
    personalNoteTitle: string;
    personalNote: string;
    promptLabel: string;
    inputPlaceholder: string;
    closeBtn: string;
    quickCommandsLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    identity: {
      codename: 'RAJKARAN',
      role: 'Full Stack Developer',
      statusOnline: 'ONLINE // ACTIVE',
      availability: 'OPEN TO FREELANCE & FULL-TIME ROLES · ANY CITY IN INDIA',
      location: 'INDORE, INDIA',
      tagline: 'Architecting resilient full-stack systems, real-time backends & high-craft interfaces.',
    },
    nav: {
      command: 'COMMAND',
      dossier: 'DOSSIER',
      academics: 'RESULTS',
      certifications: 'CERTS',
      hackathons: 'HACKATHONS',
      range: 'AIM RANGE',
      missions: 'MISSIONS',
      transmit: 'CONTACT',
      network: 'NETWORK',
    },
    mobileNav: {
      home: 'HOME',
      dossier: 'DOSSIER',
      records: 'RECORDS',
      work: 'WORK',
      contact: 'LINK',
    },
    hero: {
      clearanceBadge: 'AGENT DOSSIER // L4 CLEARANCE',
      designation: 'FULL STACK DEVELOPER',
      intro:
        'Full Stack Developer & B.Tech CSE (Cyber Security) undergraduate specializing in real-time web architectures, Node.js/PostgreSQL backends, and responsive React interfaces. Technical Lead behind RapidResQ.',
      ctaMissions: 'EXPLORE MISSIONS',
      ctaContact: 'SECURE TRANSMIT',
      ctaDossier: 'OPEN DOSSIER',
      telemetryMode: 'OP-MODE: FULL-STACK + CYBERSEC',
      telemetryFocus: 'STACK: REACT · NODE · POSTGRES',
      telemetryCity: 'DEPLOY: PAN-INDIA',
      scrollPrompt: 'SCROLL TO INSPECT SECTORS',
    },
    dossier: {
      sectionCode: 'SEC-03 // CLASSIFIED FILE',
      title: 'AGENT DOSSIER',
      subtitle: 'Personnel background, engineering philosophy, academic trajectory & technical arsenal.',
      tabs: {
        brief: 'BRIEF & APPROACH',
        stack: 'TECH ARSENAL',
        education: 'EDUCATION',
      },
      bioHeading: 'PERSONNEL BRIEF',
      bioParagraph1:
        'I am Rajkaran, a B.Tech Computer Science & Engineering (Cyber Security) undergraduate at Acropolis Institute of Technology & Research, Indore. My journey began with C/C++ fundamentals and object-oriented systems, evolving into full-stack production architectures.',
      bioParagraph2:
        'From leading backend and system architecture for real-time emergency dispatch platforms (RapidResQ) to completing Fortinet cybersecurity certifications and national hackathons, I build software designed for speed, reliability, and clarity under pressure.',
      approachHeading: 'ENGINEERING APPROACH',
      approachBody:
        'Design systems first, enforce clean API contracts, secure every boundary by default, and refine the user interface until complex real-time workflows feel effortless on both desktop and mobile.',
      interestsHeading: 'TECHNICAL INTERESTS',
      educationHeading: 'ACADEMIC TIMELINE',
      accoladesHeading: 'SERVICE RECOGNITION',
      stackHeading: 'TECHNICAL ARSENAL',
      requestResumeBtn: 'REQUEST FULL RESUME PDF',
    },
    academics: {
      sectionCode: 'SEC-04 // ENCRYPTED VAULT',
      title: 'ACADEMIC RESULTS',
      subtitle:
        '4-semester B.Tech CSE (Cyber Security) performance log. Summary metrics are public; full subject transcripts and RGPV grade sheets are encrypted.',
      encryptedBadge: 'VAULT LOCKED // SUMMARY ONLY',
      decryptedBadge: 'VAULT DECRYPTED // FULL ACCESS',
      sgpaLabel: 'SGPA',
      cgpaLabel: 'CGPA',
      creditsLabel: 'CREDITS',
      resultLabel: 'STATUS',
      lockedNotice: 'Detailed subject grades & official marksheet scans are encrypted.',
      unlockBtn: 'DECRYPT DETAILED RESULTS',
      lockBtn: 'RE-LOCK VAULT',
      passphrasePlaceholder: 'Enter decryption key...',
      submitKeyBtn: 'UNLOCK',
      invalidKeyError: 'ACCESS DENIED — INVALID DECRYPTION KEY',
      hintText: 'AUTHORIZED PERSONNEL ONLY // ENTER 4-DIGIT ACCESS KEY',
      viewMarksheetBtn: 'INSPECT OFFICIAL MARKSHEET',
      hideMarksheetBtn: 'HIDE MARKSHEET',
      subjectCol: 'SUBJECT',
      codeCol: 'CODE',
      creditCol: 'CR',
      gradeCol: 'GRADE',
      semesterWord: 'SEMESTER',
    },
    certifications: {
      sectionCode: 'SEC-05 // VERIFIED CLEARANCES',
      title: 'CERTIFICATIONS',
      subtitle: 'Industry, national-level, and academic credentials in cybersecurity, cloud, data, and core CS.',
      issuerLabel: 'ISSUER',
      dateLabel: 'ISSUED',
      idLabel: 'CREDENTIAL ID',
      inspectBtn: 'INSPECT CREDENTIAL',
      closePreview: 'CLOSE PREVIEW',
      filterAll: 'ALL (08)',
      filterSecurity: 'CYBERSECURITY',
      filterCloudData: 'CLOUD & DATA',
      filterCore: 'NPTEL / CORE CS',
    },
    hackathons: {
      sectionCode: 'SEC-06 // FIELD OPERATIONS',
      title: 'HACKATHONS PARTICIPATED',
      subtitle: 'Rapid-prototyping sprints, national hackathons, and collaborative engineering challenges.',
      organizerLabel: 'ORGANIZER',
      teamLabel: 'SQUAD',
      scopeLabel: 'FORMAT',
      viewProofBtn: 'VIEW CERTIFICATE',
    },
    missions: {
      sectionCode: 'SEC-07 // MISSION ARCHIVES',
      title: 'DEPLOYED PROJECTS',
      subtitle: 'Production builds, real-time systems, and experimental engineering missions.',
      roleLabel: 'ROLE',
      durationLabel: 'TIMELINE',
      statusLabel: 'MISSION STATUS',
      stackLabel: 'TECH STACK',
      liveDemoBtn: 'LAUNCH LIVE DEMO',
      sourceCodeBtn: 'INSPECT REPOSITORY',
      viewHeroShot: 'CONTROL VIEW',
      viewMapShot: 'LIVE MAP VIEW',
      placeholderBadge: 'CLASSIFIED // UPCOMING',
      placeholderTitle: 'MISSION 02 — NEXT DEPLOYMENT SLOT',
      placeholderDesc:
        'Reserved slot for an upcoming full-stack / cybersecurity mission. Architecture details, live URL, and visual telemetry will be linked once deployment clears staging.',
    },
    contact: {
      sectionCode: 'SEC-08 // SECURE TRANSMISSION',
      title: 'ESTABLISH CONTACT',
      subtitle:
        'Transmit project inquiries, freelance scopes, or full-time engineering opportunities directly to my inbox.',
      directChannelLabel: 'DIRECT ENCRYPTED INBOX',
      copyEmail: 'COPY ADDRESS',
      copiedEmail: 'COPIED TO CLIPBOARD',
      nameLabel: 'CALLSIGN / NAME',
      namePlaceholder: 'Enter your full name',
      emailLabel: 'RETURN FREQUENCY / EMAIL',
      emailPlaceholder: 'recruiter@company.com',
      messageLabel: 'MISSION BRIEF / MESSAGE',
      messagePlaceholder: 'Share role details, project scope, or timeline...',
      sendBtn: 'TRANSMIT MESSAGE',
      sendingBtn: 'ENCRYPTING & SENDING...',
      successTitle: 'TRANSMISSION CONFIRMED',
      successBody:
        'Your message has been delivered to thisisrajkaransingh@gmail.com. Expect a response shortly.',
      errorTitle: 'RELAY REQUIRES WEB ACTIVATION OR ENV KEY',
      errorFallback:
        'FormSubmit AJAX blocks localhost origins until deployed on HTTPS (e.g. Render) or configured with VITE_WEB3FORMS_KEY. Click "SEND VIA WEB RELAY" below to transmit directly without opening an email app.',
      openMailClient: 'OPEN EMAIL APP',
      webRelaySubmit: 'SEND VIA WEB RELAY',
      activationNoticeTitle: 'ONE-TIME EMAIL ACTIVATION SENT',
      activationNoticeBody:
        'FormSubmit sent an activation link to thisisrajkaransingh@gmail.com. Open that email and click Activate once to enable instant JSON delivery.',
      localhostHint:
        'Tip: Add VITE_WEB3FORMS_KEY in .env for instant localhost & production delivery.',
      validationName: 'Please enter at least 2 characters for your name.',
      validationEmail: 'Please enter a valid email address.',
      validationMessage: 'Please enter a message of at least 10 characters.',
      resumePrefill:
        'Hello Rajkaran, I reviewed your Tactical Dossier and would like to request a copy of your full resume PDF.',
    },
    network: {
      sectionCode: 'SEC-09 // AGENT NETWORK',
      title: 'COMMS CHANNELS',
      subtitle: 'Verified developer profiles and direct professional networks.',
      connectAction: 'OPEN CHANNEL',
      resumeActionTitle: 'RESUME DOSSIER // ON REQUEST',
      resumeActionDesc: 'Request full printable CV via encrypted contact relay.',
      resumeActionBtn: 'REQUEST COPY',
    },
    range: {
      sectionCode: 'SEC-06B // TACTICAL AIM RANGE',
      title: 'SPIKE AIM CALIBRATION',
      subtitle:
        '30-second VALORANT-inspired reflex & precision trainer. Click or tap targets cleanly — center bullseyes award bonus points.',
      modeEasy: 'RECRUIT',
      modeTactical: 'TACTICAL',
      modeRadiant: 'RADIANT',
      scoreLabel: 'SCORE',
      accuracyLabel: 'ACCURACY',
      streakLabel: 'STREAK',
      reactionLabel: 'AVG REACT',
      timeLabel: 'TIME',
      bestLabel: 'BEST',
      startBtn: 'INITIATE RANGE',
      restartBtn: 'RECALIBRATE',
      idleTitle: 'RANGE STANDBY // READY FOR CALIBRATION',
      idleHint: 'Hit inner core for +150 BULLSEYE, outer ring for +100. Missing shots lowers accuracy.',
      finishedTitle: 'CALIBRATION COMPLETE',
      bullseyeText: 'BULLSEYE +150',
      hitText: '+100',
    },
    sectorNav: {
      prev: 'PREV SECTOR',
      next: 'NEXT SECTOR',
      returnHomeHint: 'RETURN TO COMMAND CENTER',
    },
    controls: {
      soundOn: 'SFX: ON',
      soundOff: 'SFX: OFF',
      languageLabel: 'LANG',
      protocolHintDesktop: 'PRESS [X] FOR SECRET PROTOCOL',
      protocolHintMobile: 'SYS.L4 // PROTOCOL',
      skipBoot: 'SKIP SEQUENCE',
    },
    boot: {
      steps: [
        'INITIALIZING SYSTEM...',
        'ESTABLISHING SECURE CONNECTION...',
        'VERIFYING AGENT IDENTITY...',
        'LOADING TACTICAL INTERFACE...',
      ],
      granted: 'ACCESS GRANTED — WELCOME RAJKARAN.',
    },
    secret: {
      badge: 'SECRET PROTOCOL ACTIVATED',
      title: 'OVERRIDE // PROTOCOL_X',
      subtitle: 'Hidden developer command console — dual-architecture telemetry & personal log.',
      personalNoteTitle: 'TRANSMISSION FROM RAJKARAN',
      personalNote:
        'Glad you found the hidden protocol! I believe great developer portfolios should feel engineered, not templated — separate desktop and mobile UX, clean security gates, real live projects, and zero bloat. Let’s build something memorable.',
      promptLabel: 'root@rajkaran-dossier:~$',
      inputPlaceholder: 'Type a command (help, whoami, stack, rapidresq, clear, exit)...',
      closeBtn: 'TERMINATE SESSION',
      quickCommandsLabel: 'QUICK COMMANDS',
    },
  },
  hi: {
    identity: {
      codename: 'राजकरण // RAJKARAN',
      role: 'Full Stack Developer',
      statusOnline: 'ऑनलाइन // सक्रिय',
      availability: 'फ्रीलांस और फुल-टाइम भूमिकाओं के लिए उपलब्ध · भारत के किसी भी शहर में',
      location: 'इंदौर, भारत',
      tagline: 'मजबूत full-stack सिस्टम, रियल-टाइम बैकएंड और सटीक इंटरफ़ेस का निर्माण।',
    },
    nav: {
      command: 'कमांड सेंटर',
      dossier: 'डोजियर',
      academics: 'शैक्षणिक परिणाम',
      certifications: 'प्रमाणपत्र',
      hackathons: 'हैकाथॉन',
      range: 'एम रेंज',
      missions: 'प्रोजेक्ट्स',
      transmit: 'संपर्क',
      network: 'नेटवर्क',
    },
    mobileNav: {
      home: 'होम',
      dossier: 'डोजियर',
      records: 'रिजल्ट्स',
      work: 'प्रोजेक्ट्स',
      contact: 'संपर्क',
    },
    hero: {
      clearanceBadge: 'एजेंट डोजियर // L4 क्लियरेंस',
      designation: 'FULL STACK DEVELOPER',
      intro:
        'Full Stack Developer और B.Tech CSE (Cyber Security) स्नातक छात्र, जो रियल-टाइम वेब आर्किटेक्चर, Node.js/PostgreSQL बैकएंड और रिस्पॉन्सिव React इंटरफ़ेस बनाने में विशेषज्ञ हैं। RapidResQ के Technical Lead।',
      ctaMissions: 'प्रोजेक्ट्स देखें',
      ctaContact: 'संदेश भेजें',
      ctaDossier: 'डोजियर खोलें',
      telemetryMode: 'मोड: FULL-STACK + CYBERSEC',
      telemetryFocus: 'टेक: REACT · NODE · POSTGRES',
      telemetryCity: 'उपलब्धता: संपूर्ण भारत',
      scrollPrompt: 'नीचे स्क्रॉल करें',
    },
    dossier: {
      sectionCode: 'SEC-03 // गोपनीय फ़ाइल',
      title: 'एजेंट डोजियर',
      subtitle: 'व्यक्तिगत परिचय, इंजीनियरिंग दृष्टिकोण, शिक्षा और तकनीकी कौशल।',
      tabs: {
        brief: 'परिचय और दृष्टिकोण',
        stack: 'टेक स्टैक',
        education: 'शिक्षा',
      },
      bioHeading: 'व्यक्तिगत परिचय',
      bioParagraph1:
        'मैं राजकरण हूँ, Acropolis Institute of Technology & Research, इंदौर से B.Tech CSE (Cyber Security) का छात्र। मेरी प्रोग्रामिंग यात्रा C/C++ और OOPs से शुरू होकर आधुनिक full-stack आर्किटेक्चर तक पहुँची है।',
      bioParagraph2:
        'रियल-टाइम इमरजेंसी रिस्पॉन्स प्लेटफॉर्म (RapidResQ) के बैकएंड नेतृत्व से लेकर Fortinet साइबर सुरक्षा प्रमाणपत्र और राष्ट्रीय हैकाथॉन तक, मैं तेज, सुरक्षित और भरोसेमंद सॉफ्टवेयर बनाने पर ध्यान केंद्रित करता हूँ।',
      approachHeading: 'डेवलपमेंट दृष्टिकोण',
      approachBody:
        'पहले सिस्टम आर्किटेक्चर और साफ API कॉन्ट्रैक्ट डिज़ाइन करना, सुरक्षा को डिफ़ॉल्ट रूप से लागू करना, और फिर डेस्कटॉप व मोबाइल दोनों के लिए सहज इंटरफ़ेस तैयार करना।',
      interestsHeading: 'तकनीकी रुचियां',
      educationHeading: 'शैक्षणिक यात्रा',
      accoladesHeading: 'उपलब्धियां एवं गतिविधियां',
      stackHeading: 'तकनीकी कौशल',
      requestResumeBtn: 'पूर्ण रिज़्यूमे PDF मांगें',
    },
    academics: {
      sectionCode: 'SEC-04 // एन्क्रिप्टेड वॉल्ट',
      title: 'शैक्षणिक परिणाम (4 सेमेस्टर)',
      subtitle:
        'B.Tech CSE (Cyber Security) के 4 सेमेस्टर का रिकॉर्ड। SGPA और CGPA सार्वजनिक हैं; विस्तृत विषय अंकतालिका पासवर्ड से सुरक्षित है।',
      encryptedBadge: 'लॉक // केवल सारांश दृश्य',
      decryptedBadge: 'अनलॉक // पूर्ण विवरण सक्रिय',
      sgpaLabel: 'SGPA',
      cgpaLabel: 'CGPA',
      creditsLabel: 'क्रेडिट्स',
      resultLabel: 'स्थिति',
      lockedNotice: 'विस्तृत विषय ग्रेड और आधिकारिक मार्कशीट एन्क्रिप्टेड हैं।',
      unlockBtn: 'पूर्ण परिणाम डिक्रिप्ट करें',
      lockBtn: 'वॉल्ट लॉक करें',
      passphrasePlaceholder: 'डिक्रिप्शन पासवर्ड दर्ज करें...',
      submitKeyBtn: 'अनलॉक',
      invalidKeyError: 'पहुंच अस्वीकृत — गलत पासवर्ड',
      hintText: 'अधिकृत उपयोगकर्ता // 4-अंकीय पासवर्ड दर्ज करें',
      viewMarksheetBtn: 'आधिकारिक मार्कशीट देखें',
      hideMarksheetBtn: 'मार्कशीट छिपाएं',
      subjectCol: 'विषय',
      codeCol: 'कोड',
      creditCol: 'क्रेडिट',
      gradeCol: 'ग्रेड',
      semesterWord: 'सेमेस्टर',
    },
    certifications: {
      sectionCode: 'SEC-05 // सत्यापित प्रमाणपत्र',
      title: 'प्रमाणपत्र (CERTIFICATIONS)',
      subtitle: 'साइबर सुरक्षा, क्लाउड, डेटा एनालिटिक्स और कोर कंप्यूटर साइंस के सत्यापित प्रमाणपत्र।',
      issuerLabel: 'जारीकर्ता',
      dateLabel: 'तिथि',
      idLabel: 'प्रमाणपत्र ID',
      inspectBtn: 'प्रमाणपत्र देखें',
      closePreview: 'बंद करें',
      filterAll: 'सभी (08)',
      filterSecurity: 'साइबर सुरक्षा',
      filterCloudData: 'क्लाउड और डेटा',
      filterCore: 'NPTEL / कोर CS',
    },
    hackathons: {
      sectionCode: 'SEC-06 // फील्ड ऑपरेशंस',
      title: 'हैकाथॉन भागीदारी',
      subtitle: 'राष्ट्रीय स्तर के हैकाथॉन, 36-घंटे के कोडिंग स्प्रिंट और टीम इंजीनियरिंग अनुभव।',
      organizerLabel: 'आयोजक',
      teamLabel: 'टीम',
      scopeLabel: 'स्तर',
      viewProofBtn: 'प्रमाणपत्र देखें',
    },
    missions: {
      sectionCode: 'SEC-07 // मिशन आर्काइव',
      title: 'प्रोजेक्ट्स',
      subtitle: 'प्रोडक्शन फुल-स्टैक एप्लिकेशन, रियल-टाइम सिस्टम और इंजीनियरिंग बिल्ड्स।',
      roleLabel: 'भूमिका',
      durationLabel: 'अवधि',
      statusLabel: 'मिशन स्थिति',
      stackLabel: 'टेक्नोलॉजी',
      liveDemoBtn: 'लाइव डेमो खोलें',
      sourceCodeBtn: 'GitHub कोड देखें',
      viewHeroShot: 'कंट्रोल व्यू',
      viewMapShot: 'लाइव मैप व्यू',
      placeholderBadge: 'गोपनीय // आगामी',
      placeholderTitle: 'मिशन 02 — आगामी प्रोजेक्ट स्लॉट',
      placeholderDesc:
        'अगले full-stack या cybersecurity प्रोजेक्ट के लिए आरक्षित स्लॉट। डिप्लॉयमेंट पूरा होते ही विवरण और लाइव लिंक यहां जोड़े जाएंगे।',
    },
    contact: {
      sectionCode: 'SEC-08 // सुरक्षित ट्रांसमिशन',
      title: 'संपर्क टर्मिनल',
      subtitle: 'नौकरी के अवसर, फ्रीलांस प्रोजेक्ट या तकनीकी चर्चा के लिए सीधे संदेश भेजें।',
      directChannelLabel: 'सीधा ईमेल पता',
      copyEmail: 'ईमेल कॉपी करें',
      copiedEmail: 'क्लिपबोर्ड पर कॉपी हो गया',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'अपना पूरा नाम लिखें',
      emailLabel: 'आपका ईमेल',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'संदेश / विवरण',
      messagePlaceholder: 'भूमिका, प्रोजेक्ट विवरण या समयसीमा साझा करें...',
      sendBtn: 'संदेश भेजें',
      sendingBtn: 'ट्रांसमिशन जारी है...',
      successTitle: 'संदेश सफलतापूर्वक प्राप्त हुआ',
      successBody:
        'आपका संदेश thisisrajkaransingh@gmail.com पर भेज दिया गया है। मैं शीघ्र उत्तर दूँगा।',
      errorTitle: 'रिले एक्टिवेशन या ENV कुंजी आवश्यक',
      errorFallback:
        'FormSubmit AJAX लाइव HTTPS (जैसे Render) पर या VITE_WEB3FORMS_KEY के साथ सीधे काम करता है। बिना ईमेल ऐप खोले भेजने के लिए नीचे "वेब रिले से भेजें" चुनें।',
      openMailClient: 'ईमेल ऐप खोलें',
      webRelaySubmit: 'वेब रिले से भेजें',
      activationNoticeTitle: 'एक-बार का ईमेल एक्टिवेशन भेजा गया',
      activationNoticeBody:
        'FormSubmit ने thisisrajkaransingh@gmail.com पर एक एक्टिवेशन लिंक भेजा है। एक बार Activate पर क्लिक करें।',
      localhostHint:
        'सुझाव: लोकल और लाइव डिलीवरी के लिए .env में VITE_WEB3FORMS_KEY जोड़ें।',
      validationName: 'कृपया कम से कम 2 अक्षरों का नाम दर्ज करें।',
      validationEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      validationMessage: 'कृपया कम से कम 10 अक्षरों का संदेश लिखें।',
      resumePrefill:
        'नमस्ते राजकरण, मैंने आपका Tactical Dossier देखा और मैं आपके पूर्ण रिज़्यूमे PDF की कॉपी प्राप्त करना चाहता हूँ।',
    },
    network: {
      sectionCode: 'SEC-09 // एजेंट नेटवर्क',
      title: 'प्रोफेशनल नेटवर्क्स',
      subtitle: 'सत्यापित डेवलपर प्रोफाइल और सीधे संपर्क माध्यम।',
      connectAction: 'चैनल खोलें',
      resumeActionTitle: 'रिज़्यूमे डोजियर // अनुरोध पर',
      resumeActionDesc: 'सुरक्षित संपर्क फॉर्म के माध्यम से पूर्ण रिज़्यूमे प्राप्त करें।',
      resumeActionBtn: 'अनुरोध भेजें',
    },
    range: {
      sectionCode: 'SEC-06B // टैक्टिकल एम रेंज',
      title: 'स्पाइक एम कैलिब्रेशन',
      subtitle:
        '30-सेकंड का VALORANT-प्रेरित रिफ्लेक्स और सटीकता मिनी-गेम। केंद्र पर सटीक क्लिक/टैप करने पर बोनस अंक मिलते हैं।',
      modeEasy: 'आसान',
      modeTactical: 'टैक्टिकल',
      modeRadiant: 'रेडियंट',
      scoreLabel: 'स्कोर',
      accuracyLabel: 'सटीकता',
      streakLabel: 'स्ट्रीक',
      reactionLabel: 'औसत प्रतिक्रिया',
      timeLabel: 'समय',
      bestLabel: 'सर्वश्रेष्ठ',
      startBtn: 'रेंज शुरू करें',
      restartBtn: 'पुनः खेलें',
      idleTitle: 'रेंज तैयार // कैलिब्रेशन के लिए प्रारंभ करें',
      idleHint: 'केंद्र पर +150 BULLSEYE और बाहरी रिंग पर +100 अंक मिलते हैं।',
      finishedTitle: 'कैलिब्रेशन पूर्ण',
      bullseyeText: 'बुलआई +150',
      hitText: '+100',
    },
    sectorNav: {
      prev: 'पिछला सेक्शन',
      next: 'अगला सेक्शन',
      returnHomeHint: 'कमांड सेंटर पर वापस जाएं',
    },
    controls: {
      soundOn: 'ध्वनि: चालू',
      soundOff: 'ध्वनि: बंद',
      languageLabel: 'भाषा',
      protocolHintDesktop: 'गुप्त प्रोटोकॉल के लिए [X] दबाएं',
      protocolHintMobile: 'SYS.L4 // प्रोटोकॉल',
      skipBoot: 'स्किप करें',
    },
    boot: {
      steps: [
        'सिस्टम प्रारंभ हो रहा है...',
        'सुरक्षित कनेक्शन स्थापित किया जा रहा है...',
        'एजेंट पहचान सत्यापित हो रही है...',
        'टैक्टिकल इंटरफ़ेस लोड हो रहा है...',
      ],
      granted: 'पहुंच स्वीकृत — स्वागत है राजकरण।',
    },
    secret: {
      badge: 'गुप्त प्रोटोकॉल सक्रिय',
      title: 'OVERRIDE // PROTOCOL_X',
      subtitle: 'हिडन डेवलपर कमांड कंसोल — सिस्टम टेलीमेट्री और व्यक्तिगत संदेश।',
      personalNoteTitle: 'राजकरण का संदेश',
      personalNote:
        'बढ़िया — आपने हिडन प्रोटोकॉल खोज लिया! मेरा मानना है कि एक डेवलपर पोर्टफोलियो सिर्फ टेम्पलेट नहीं, बल्कि खुद एक इंजीनियरिंग अनुभव होना चाहिए — अलग डेस्कटॉप/मोबाइल UI, एन्क्रिप्टेड ट्रांसक्रिप्ट लॉक और वास्तविक लाइव प्रोजेक्ट्स के साथ।',
      promptLabel: 'root@rajkaran-dossier:~$',
      inputPlaceholder: 'कमांड लिखें (help, whoami, stack, rapidresq, clear, exit)...',
      closeBtn: 'सत्र बंद करें',
      quickCommandsLabel: 'त्वरित कमांड',
    },
  },
};
