// UI strings for English and Somali.
// TODO: Somali strings must be reviewed by a fluent Somali speaker before launch.

export type Lang = "en" | "so";

export const LANG_STORAGE_KEY = "hhr-lang";
export const THEME_STORAGE_KEY = "hhr-theme";

const en = {
  nav: {
    services: "Services",
    industries: "Industries",
    process: "How we work",
    about: "About",
    founder: "Founder",
    jobs: "Open roles",
    faq: "FAQ",
    contact: "Contact",
  },
  hero: {
    eyebrow: "HR Solutions Agency — Hargeisa, Somaliland",
    title: "The right people for Hargeisa's next chapter",
    subtitle:
      "We help organisations find, hire and develop great talent — and help job seekers find the right opportunity.",
    hireCta: "Hire talent",
    jobCta: "Need a Consultant",
  },
  paths: {
    title: "Who are you?",
    employer: "I'm an employer",
    seeker: "I'm a job seeker",
    employerBody:
      "Tell us about the role you need to fill and we'll handle the search, screening and placement.",
    seekerBody:
      "Browse open roles or send us your CV — we'll match you with opportunities that fit.",
    employerCta: "Start hiring",
    seekerCta: "Browse roles",
  },
  services: {
    title: "Our services",
    subtitle: "Everything you need to build and manage great teams.",
    learnMore: "Learn more",
    showLess: "Show less",
  },
  industries: {
    title: "Industries we serve",
    subtitle: "Deep experience across Hargeisa's growing sectors.",
  },
  partners: {
    title: "Our partners",
    subtitle: "Organisations we collaborate with across Hargeisa.",
    pause: "Pause partners slider",
    play: "Play partners slider",
  },
  process: {
    title: "How we work",
    subtitle: "A clear, proven process from first call to long-term success.",
    steps: ["Understand", "Search", "Screen", "Interview", "Place", "Follow up"],
  },
  quiz: {
    title: "Not sure what you need?",
    subtitle: "Answer five quick questions and we'll recommend the right services.",
    start: "Start the check",
    restart: "Start over",
    next: "Next",
    back: "Back",
    resultTitle: "Our recommendation",
    contactCta: "Send this to us",
    questions: [
      "What best describes you?",
      "What is your biggest HR challenge right now?",
      "How many people are you looking to hire?",
      "Do you need help with existing staff too?",
      "When do you need support?",
    ],
    options: [
      ["An employer / organisation", "A job seeker"],
      ["Finding the right people", "Retaining staff", "Payroll & admin", "Training & development", "Not sure"],
      ["1–5", "6–20", "21–50", "50+", "I'm a job seeker"],
      ["Yes", "No", "Maybe"],
      ["Right now", "Within a month", "Within 3 months", "Just exploring"],
    ],
  },
  about: {
    title: "About us",
    storyTitle: "Our story",
    missionTitle: "Our mission",
    valuesTitle: "Our values",
  },
  founder: {
    title: "Meet the founder",
    role: "CEO & Founder",
    cta: "Get in touch with Salma",
  },
  jobs: {
    title: "Open roles",
    subtitle: "Current opportunities across our client organisations.",
    emptyTitle: "Send us your CV for future roles",
    emptyBody:
      "We don't have open roles listed right now, but we're always interested in meeting great people. Send your CV and we'll keep you in mind.",
    emptyCta: "Send my CV",
    all: "All",
    apply: "Apply",
    type: "Type",
    location: "Location",
    badge: "Now hiring",
    search: "Search roles, departments or locations",
    results: (n: number) => `${n} open role${n === 1 ? "" : "s"}`,
    noResultsTitle: "No roles match your search",
    noResultsBody:
      "Try a different keyword or clear the filters to see all open roles.",
    clearFilters: "Clear filters",
    responsibilitiesTitle: "What you'll do",
    statsRoles: "Open roles",
    statsDepartments: "Departments",
    statsLocations: "Locations",
  },
  faq: {
    title: "Frequently asked questions",
  },
  contact: {
    title: "Get in touch",
    subtitle: "Tell us about your needs — we usually reply within one business day.",
    employerTab: "I'm an employer",
    seekerTab: "I'm a job seeker",
    name: "Full name",
    email: "Email address",
    phone: "Phone / WhatsApp",
    company: "Company name",
    role: "Role or position",
    message: "How can we help?",
    cv: "Upload your CV (PDF or DOCX, max 4 MB)",
    consent: "I agree that Hargeisa HR Solution may contact me about my enquiry.",
    submitEmployer: "Send enquiry",
    submitSeeker: "Send my application",
    sending: "Sending…",
    success: "Thank you! Your message has been sent. We'll be in touch soon.",
    error: "Something went wrong. Please try again or email us directly.",
    required: "This field is required",
    invalidEmail: "Enter a valid email address",
  },
  footer: {
    tagline: "HR solutions for Hargeisa and beyond.",
    quickLinks: "Quick links",
    servicesTitle: "Our services",
    contactTitle: "Contact",
    followUs: "Follow us",
    backToTop: "Back to top",
    ctaTitle: "Ready to build your dream team?",
    ctaBody:
      "Tell us about your hiring goals — or browse open roles and send your CV today.",
    ctaHire: "Hire talent",
    ctaJobs: "Find a job",
    privacy:
      "© 2025 Hargeisa HR Solution. All rights reserved. We respect your privacy — your details are used only to respond to your enquiry.",
  },
  a11y: {
    themeToggle: "Toggle dark mode",
    langToggle: "Switch language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    scrollProgress: "Reading progress",
  },
};

// TODO: review by a fluent Somali speaker before launch.
const so: typeof en = {
  nav: {
    services: "Adeegyada",
    industries: "Warshadaha",
    process: "Sida aan u shaqayno",
    about: "Naguerca",
    founder: "Aasaarihii",
    jobs: "Xarumaha furan",
    faq: "Su'aalaha",
    contact: "Xiriir",
  },
  hero: {
    eyebrow: "Hay'adda HR — Hargeysa, Somaliland",
    title: "Shaqaale saxda ah xagga bilowga soo socda ee Hargeysa",
    subtitle:
      "Waxaan u caawinnaa uruuradka inay helaan, iibsadaan oo horumariyaan shaqaale tayo leh, dojigaasha-na ka caawinna inay helaan fursad saxda ah.",
    hireCta: "Shaqo u qab",
    jobCta: "U baahan Konsultant",
  },
  paths: {
    title: "Adigu kee baad tahay?",
    employer: "Anigu waxaan ahay shaqo qabaha",
    seeker: "Waan doonayaa shaqo",
    employerBody:
      "Na u sheeg shaqada aad u baahan tahay, waan kuu caawinaynaa raadinta, shaandhaynta iyo gelinta.",
    seekerBody:
      "Eeg xarumaha furan ama noo soo dir CV-gii — waan kuu habeynaynaa fursadaha ku habboon.",
    employerCta: "Bilow shaqo qabista",
    seekerCta: "Eeg xarumaha",
  },
  services: {
    title: "Adeegyada anaga",
    subtitle: "Waxaad u baahan tahay oo dhan si aad u dhisaan oo maamushaan jagooyin tayo leh.",
    learnMore: "Wax badan baro",
    showLess: "Ka dib u dhig",
  },
  industries: {
    title: "Warshadaha aanu u adeegno",
    subtitle: "Khibrad qoto dheeri ah oo ku salaysan sectors-ka koraya ee Hargeysa.",
  },
  partners: {
    title: "Shuraako-dayada",
    subtitle: "Ururro aan la shaqayna Hargeysa.",
    pause: "Jooji slider-ka shuraakada",
    play: "Sii wad slider-ka shuraakada",
  },
  process: {
    title: "Sida aan u shaqayno",
    subtitle: "Hab cad oo la hubiyay laga bilaabo wicista ugu horreeya ilaa guusha muddada-dheer.",
    steps: ["Faham", "Raadi", "Shaandheyn", "Waraysi", "Qab", "Dib u dhac"],
  },
  quiz: {
    title: "Ma hubin baahidaada?",
    subtitle: "Jawaab shan su'aal oo fudud, waana kuugu talin doonnaa adeegyada saxda ah.",
    start: "Bilow hubinta",
    restart: "Dib u billow",
    next: "Xiga",
    back: "Dib u noqo",
    resultTitle: "Talo kuu habboon",
    contactCta: "Nala u dir natiijooyinkan",
    questions: [
      "Adigu kee baad tahay?",
      "Waa maxay caqabadahaaga HR ee ugu weyn hadda?",
      "Imisa qof ayaad u baahantahay inaad iibsato?",
      "Ma u baahan tahay caawimaad shaqaalehayga jira?",
      "Goorma ayaad u baahan tahay caawimaad?",
    ],
    options: [
      ["Shaqo qabaha / uruur", "Doonaya shaqo"],
      ["Helida kuwa saxda", "Haynta shaqaalehayga", "Lacagta iyo hawlaha", "Tababarka iyo horumarka", "Ma hubin"],
      ["1–5", "6–20", "21–50", "50+", "Waan doonayaa shaqo"],
      ["Haa", "Maya", "Eber"],
      ["Hadda", "Bil gudihiis", "3 bilood gudihiis", "Kaliya baadhayaam"],
    ],
  },
  about: {
    title: "Naguerca",
    storyTitle: "Sheekadayada",
    missionTitle: "Himilooyada",
    valuesTitle: "Qiimaynta anaga",
  },
  founder: {
    title: "La taabo Aasaarihii",
    role: "CEO & Aasaare",
    cta: "La xiriir Salma",
  },
  jobs: {
    title: "Xarumaha furan",
    subtitle: "Fursadaha hadda ee uruuradka iyo macaamiisha",
    emptyTitle: "Nala u soo dir CV-gii ee fursadaha furan",
    emptyBody:
      "Ma jiraan xarumo furan oo la liistay hadda. Soo dir CV-gii, waana kuu xiran doonnaa fursadaha sooooda.",
    emptyCta: "Soo dir CV-gayga",
    all: "Dhammaan",
    apply: "Codsi",
    type: "Nooca",
    location: "Goobta",
    badge: "Waa la iibsadaa",
    search: "Raadi xirfurada, dept ama goobaha",
    results: (n: number) => `${n} xarumo furan`,
    noResultsTitle: "Ma jiraan xirfur la mid ah raadkaaga",
    noResultsBody:
      "Isku day eray kale ama nadiifi shaandhaha si aad u aragto dhammaan xarumaha furan.",
    clearFilters: "Nadiifi shaandhaha",
    responsibilitiesTitle: "Wax aad sameyn doonto",
    statsRoles: "Xarumo furan",
    statsDepartments: "Waaxaha",
    statsLocations: "Goobaha",
  },
  faq: {
    title: "Su'aalaha la isweydiiyo",
  },
  contact: {
    title: "La xiriir nagaa",
    subtitle: "Noo sheeg baahidaada —ku jawaabaysanaa hal maalin oo shaqo.",
    employerTab: "Anigu waxaan ahay shaqo qabaha",
    seekerTab: "Waan doonayaa shaqo",
    name: "Magaca buuxa",
    email: "Cinwaanka email-ka",
    phone: "Telefoon / WhatsApp",
    company: "Magaca shirkadda",
    role: "Shaqada aad u baahantahay",
    message: "Sidee kuma caawinkari kartaa?",
    cv: "Soo dir CV-gii (PDF ama DOCX, ugu badnaan 4 MB)",
    consent: "Waan ogolaaday in Hargeisa HR Solution ay i soo wacato xiriirinta ku saabsan codsigaaga.",
    submitEmployer: "Dir su'aasha",
    submitSeeker: "Dir codsigayga",
    sending: "Waa lu dirayaa…",
    success: "Waad mahadsan tahay! Fariintaada waxay la gashay. Aan kuu xiriiri doonnaa dhawaan.",
    error: "Wax baa khaldan. Fadlan dib u day mar kale ama ii soo email noogu haye.",
    required: "Banankaani waa loo baahan yahay",
    invalidEmail: "Geli email saxda ah",
  },
  footer: {
    tagline: "Xalado HR ee Hargeysa iyo ka baxsan.",
    quickLinks: "Xiriirro dheereeya",
    servicesTitle: "Adeegyada",
    contactTitle: "Xiriir",
    followUs: "Nala soco",
    backToTop: "Kor u noqo",
    ctaTitle: "Diyaar ma u noqotay inaad dhisato jilashaadaada xigmadda?",
    ctaBody:
      "Noo sheeg yoolalkaaga shaqo qabista — ama eeg xaruntooda furan oo noo soo dir CV-gii maanta.",
    ctaHire: "Shaqo u qab",
    ctaJobs: "Shaqo raadi",
    privacy:
      "© 2025 Hargeisa HR Solution. Dhammaan xuquuqda way xiran tahay. Waxaan qiimeynaa asturnaantaada — faahfaahintaada waa la adeegsadaa oo keliya si loo jawaabo weydiintaada.",
  },
  a11y: {
    themeToggle: "Beddeli habka madow",
    langToggle: "Beddeli luugadda",
    menuOpen: "Fur liiska",
    menuClose: "Xir liiska",
    scrollProgress: "Horumarka firiiriya",
  },
};

export { en, so };
