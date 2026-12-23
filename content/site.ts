// Central content for Hargeisa HR Solution.
// Edit copy here — components never hard-code text.
// Anything unknown is marked TODO and its section hides itself when empty.

export const site = {
  name: "Hargeisa HR Solution",
  shortName: "Hargeisa HR",
  founded: 2025,
  headquarters: "Hargeisa, Somaliland",
  ceo: {
    name: "Salma Mohamed Aidid",
    title: "CEO & Founder",
    // TODO: add approved bio once provided
    bio: "",
    // TODO: needs Salma's approval before publishing
    quote: "",
  },
  contact: {
    email: "hargeisa-hr@gmail.com",
    phone: "+252 63 3143921",
    phoneHref: "tel:+252633143921",
    whatsapp: "252633143921",
    whatsappMessage:
      "Hello Hargeisa HR Solution, I would like to get in touch.",
  },
  socials: {
    // TODO: add real profile URLs when available
    linkedin: "",
    facebook: "",
    instagram: "",
  },
  // TODO: confirm all services before launch
  services: [
    { id: "recruitment", title: "Recruitment", icon: "Users", status: "TODO: confirm" },
    { id: "executive-search", title: "Executive Search", icon: "Briefcase", status: "TODO: confirm" },
    { id: "hr-consulting", title: "HR Consulting", icon: "Compass", status: "TODO: confirm" },
    { id: "payroll-admin", title: "Payroll & HR Administration", icon: "Calculator", status: "TODO: confirm" },
    { id: "training", title: "Training & Development", icon: "GraduationCap", status: "TODO: confirm" },
    { id: "performance", title: "Performance Management", icon: "TrendingUp", status: "TODO: confirm" },
    { id: "policy-compliance", title: "HR Policy & Compliance", icon: "ShieldCheck", status: "TODO: confirm" },
    { id: "outsourcing", title: "HR Outsourcing", icon: "Handshake", status: "TODO: confirm" },
  ],
  // TODO: confirm industries before launch
  industries: [
    "Telecommunications",
    "Banking & Finance",
    "NGOs",
    "Healthcare",
    "Education",
    "Logistics",
    "Construction",
    "Hospitality",
  ],
  process: [
    { id: "understand", title: "Understand", icon: "MessageSquare" },
    { id: "search", title: "Search", icon: "Search" },
    { id: "screen", title: "Screen", icon: "ClipboardCheck" },
    { id: "interview", title: "Interview", icon: "Users" },
    { id: "place", title: "Place", icon: "MapPin" },
    { id: "follow-up", title: "Follow up", icon: "HeartHandshake" },
  ],
  about: {
    // TODO: confirm story, mission and values copy before launch
    story:
      "Hargeisa HR Solution is an HR solutions agency founded in 2025 and headquartered in Hargeisa, Somaliland. We help organisations find, hire and develop the right people — and help job seekers find the right opportunity.",
    mission:
      "To connect Hargeisa's employers and talent through thoughtful, professional HR solutions.",
    values: [
      { title: "Integrity", description: "Honest, transparent practices in every placement." },
      { title: "Excellence", description: "High standards in search, screening and service." },
      { title: "People first", description: "Candidates and clients treated with respect." },
    ],
  },
  faq: [
    {
      q: "What services does Hargeisa HR Solution offer?",
      // TODO: confirm — update when service scope is final
      a: "We offer recruitment, executive search, HR consulting, payroll and HR administration, training and development, performance management, HR policy and compliance, and HR outsourcing.",
    },
    {
      q: "How do I apply for a job?",
      a: "Browse our open roles and send your CV through the contact form, or reach us on WhatsApp. If there are no open roles that fit, send your CV for future opportunities.",
    },
    {
      q: "How does the recruitment process work?",
      a: "We start by understanding your needs, search and screen candidates, coordinate interviews, complete the placement and follow up afterwards.",
    },
    {
      q: "Is there a fee for job seekers?",
      // TODO: confirm fee policy before launch
      a: "TODO: confirm whether candidates pay any fees.",
    },
    {
      q: "How quickly can you fill a position?",
      // TODO: confirm realistic timelines
      a: "TODO: confirm typical timelines per role type.",
    },
    {
      q: "How can I contact you?",
      a: "Email hargeisa-hr@gmail.com, call or WhatsApp +252 63 3143921, or use the contact form on this page.",
    },
  ],
} as const;
