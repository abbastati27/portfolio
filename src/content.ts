// Every word on the site, in English and Arabic side by side.
// Only add details that are true and already public.

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;
export const t = (en: string, ar: string): Text => ({ en, ar });

export const ui = {
  name: t("Abbas Tati", "عباس تاتي"),
  role: t("AI Engineer in Dubai", "مهندس ذكاء اصطناعي في دبي"),
  open: t("Open to opportunities", "متاح لفرص جديدة"),
  claim: t(
    "I turn business problems into complete AI systems that work in real operations.",
    "أحوّل مشكلات الأعمال إلى أنظمة ذكاء اصطناعي متكاملة تعمل في بيئة العمل الفعلية.",
  ),
  lead: t(
    "I own the whole path: understand the problem, design the solution, build the full system, and connect it to the software the business already runs on.",
    "أتولى المسار كاملاً: أفهم المشكلة، وأصمم الحل، وأبني النظام بكامله، وأربطه بالبرامج التي تعتمد عليها الشركة.",
  ),
  email: t("Email me", "راسلني بالبريد"),
  resume: t("Resume", "السيرة الذاتية"),
  getResume: t("Download resume", "تحميل السيرة الذاتية"),
  photoAlt: t("Abbas Tati in a navy suit at a desk with a laptop", "عباس تاتي ببدلة كحلية على مكتب أمامه حاسوب محمول"),
  skip: t("Skip to content", "انتقل إلى المحتوى"),
  menu: t("Page sections", "أقسام الصفحة"),
  up: t("Back to top", "العودة إلى الأعلى"),
  other: t("العربية", "English"),
  metaTitle: t("Abbas Tati, AI engineer in Dubai", "عباس تاتي، مهندس ذكاء اصطناعي في دبي"),
  metaDescription: t(
    "Abbas Tati is an AI engineer in Dubai who turns business problems into complete AI systems: LLMs and RAG, AI agents, voice AI, automation, computer vision and backend. Open to opportunities.",
    "عباس تاتي مهندس ذكاء اصطناعي في دبي يحوّل مشكلات الأعمال إلى أنظمة ذكاء اصطناعي متكاملة: النماذج اللغوية وRAG والوكلاء والصوت والأتمتة والرؤية الحاسوبية. متاح لفرص جديدة.",
  ),
};

/** The resume in public/. To change it, replace that file; `save` is the name visitors get. */
export const resume = { file: "resume.pdf", save: "Abbas-Tati-AI-Engineer-Resume.pdf", about: t("PDF, two pages", "ملف PDF من صفحتين بالإنجليزية") };

export const nav = [
  { id: "skills", name: t("Skills", "المهارات") },
  { id: "experience", name: t("Experience", "الخبرة") },
  { id: "projects", name: t("Projects", "المشاريع") },
  { id: "about", name: t("About", "نبذة") },
  { id: "contact", name: t("Contact", "التواصل") },
];

export const proof = [
  { value: "29", label: t("products worked on in a team of six since May 2026", "منتجاً عملت عليه ضمن فريق من ستة منذ مايو 2026") },
  { value: "30+", label: t("workflow automations built for government-service work", "عملية أتمتة بنيتها لأعمال الخدمات الحكومية") },
];

export const coreTitle = t("Strongest skills", "أقوى مهاراتي");
export const core: { name: Text; text: Text }[] = [
  { name: t("Generative AI, LLMs and RAG", "الذكاء التوليدي والنماذج اللغوية وRAG"), text: t("Answers from a company's own documents, with sources", "إجابات من مستندات الشركة نفسها مع ذكر المصادر") },
  { name: t("AI agents and voice AI", "الوكلاء الأذكياء والصوت"), text: t("Agents that speak and take action, in English and Arabic", "وكلاء يتحدثون وينفذون المهام بالعربية والإنجليزية") },
  { name: t("Python and backend", "بايثون والأنظمة الخلفية"), text: t("APIs, databases, security rules and tests", "واجهات برمجية وقواعد بيانات وقواعد أمان واختبارات") },
  { name: t("RPA and workflow automation", "أتمتة العمليات وسير العمل"), text: t("Power Automate Desktop, Playwright and n8n", "Power Automate Desktop وPlaywright وn8n") },
  { name: t("Integrations and enterprise systems", "الربط وأنظمة المؤسسات"), text: t("Payments, WhatsApp, e-invoicing, accounting and ERP", "المدفوعات وواتساب والفوترة الإلكترونية والمحاسبة وERP") },
  { name: t("Computer vision and document AI", "الرؤية الحاسوبية وفهم المستندات"), text: t("Faces, IDs, passports, licences and invoices", "الوجوه والهويات والجوازات والرخص والفواتير") },
];

export const facts: { label: Text; items: { main: Text; note?: Text }[] }[] = [
  {
    label: t("Experience", "الخبرة"),
    items: [
      { main: t("AI Engineer at Emirates Secretarial Services", "مهندس ذكاء اصطناعي في Emirates Secretarial Services") },
      { main: t("Previous experience", "خبرة سابقة"), note: t("AppSynergies and Bharti Airtel", "AppSynergies وBharti Airtel") },
    ],
  },
  {
    label: t("Education", "التعليم"),
    items: [
      { main: t("MBA in Information System Management (in progress)", "ماجستير إدارة الأعمال في إدارة نظم المعلومات (قيد الدراسة)"), note: t("Manipal University Jaipur", "جامعة مانيبال جايبور") },
      { main: t("BBA (Computer Applications)", "بكالوريوس إدارة الأعمال (تطبيقات الحاسوب)"), note: t("BMCC Pune", "كلية BMCC في بونه") },
    ],
  },
  {
    label: t("Location & availability", "الموقع والتوفر"),
    items: [
      { main: t("Dubai, UAE", "دبي، الإمارات"), note: t("Open to UAE-wide, remote and relocation opportunities", "متاح لفرص في جميع أنحاء الإمارات أو عن بُعد أو مع الانتقال") },
      { main: t("30 days' notice", "فترة إشعار 30 يوماً") },
      { main: t("English (professional), Hindi (native)", "الإنجليزية (مستوى مهني) والهندية (اللغة الأم)") },
    ],
  },
];

export const skillsUi = {
  title: t("Skills", "المهارات"),
  lead: t(
    "Everything it takes to build one complete AI system, from the first input to the code it runs on.",
    "كل ما يلزم لبناء نظام ذكاء اصطناعي متكامل، من أول مدخل إلى الشيفرة التي يعمل بها.",
  ),
  note: t(
    "I use AI tools like Lovable and Claude Code to build faster, and I own the result: the architecture, the integrations, the debugging and the testing.",
    "أستخدم أدوات مثل Lovable وClaude Code لأبني أسرع، وأبقى مسؤولاً عن النتيجة: التصميم التقني والربط وتصحيح الأخطاء والاختبار.",
  ),
};

type Group = { name: Text; tools: (string | Text)[] };
/** The skills as one system: what comes in, what thinks, what gets done, and what it is built with. */
export const system: { part: "in" | "brain" | "out" | "base"; title: Text; groups: Group[] }[] = [
  {
    part: "in",
    title: t("What comes in", "ما يدخل إلى النظام"),
    groups: [
      { name: t("Voice AI", "الصوت"), tools: ["Retell AI", "ElevenLabs", "OpenAI Realtime", "WebRTC", t("Live speech to text", "تحويل الكلام إلى نص لحظياً"), t("Talking avatars", "شخصيات متحدثة")] },
      { name: t("Documents and vision", "المستندات والرؤية"), tools: ["OCR", t("ID and invoice reading", "قراءة الهويات والفواتير"), t("Face matching", "مطابقة الوجوه"), t("Fake-photo detection", "كشف الصور المزيفة"), "OpenCV", "ONNX Runtime", "AWS Rekognition"] },
    ],
  },
  {
    part: "brain",
    title: t("What does the thinking", "ما يفكر ويقرر"),
    groups: [
      { name: t("AI and LLMs", "الذكاء الاصطناعي والنماذج اللغوية"), tools: [t("AI agents", "وكلاء الذكاء الاصطناعي"), "RAG", t("Tool calling", "استدعاء الأدوات"), "MCP", t("Multi-agent systems", "أنظمة متعددة الوكلاء"), t("Vector search", "البحث المتجهي"), t("Prompt engineering", "هندسة الأوامر"), t("Human approval steps", "خطوات موافقة بشرية"), t("Fine-tuning (QLoRA)", "الضبط الدقيق (QLoRA)")] },
      { name: t("Models and frameworks", "النماذج وأطر العمل"), tools: ["Claude", "OpenAI", "Azure OpenAI", "Gemini", "DeepSeek", "Ollama", "LangChain"] },
    ],
  },
  {
    part: "out",
    title: t("What it gets done", "ما ينجزه"),
    groups: [
      { name: t("Automation", "الأتمتة"), tools: ["Power Automate Desktop", "Playwright", "n8n", "ManyChat", "Make", "Webhooks", t("Job queues", "طوابير المهام")] },
      { name: t("Integrations", "الربط مع الأنظمة"), tools: ["WhatsApp API", "Telegram", t("SMS and email", "الرسائل القصيرة والبريد"), t("Payment gateways", "بوابات الدفع"), t("E-invoicing", "الفوترة الإلكترونية"), "Google Maps"] },
    ],
  },
  {
    part: "base",
    title: t("What it's built with", "ما بُني به"),
    groups: [
      { name: t("Backend and data", "الخوادم والبيانات"), tools: ["Python", "SQL", "PostgreSQL", "Supabase", "FastAPI", t("REST API design", "تصميم واجهات REST"), "OAuth", t("Row-level security", "صلاحيات على مستوى الصف"), "Flask", "Node.js"] },
      { name: t("Machine learning", "التعلم الآلي"), tools: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "Transformers", "NLP", "CNNs", "Pandas", "NumPy"] },
      { name: t("Web, mobile and desktop", "الويب والجوال وسطح المكتب"), tools: ["TypeScript", "React", "React Native", "Electron", "Tailwind", "Streamlit", t("Arabic interfaces", "واجهات عربية")] },
      { name: t("Cloud and delivery", "السحابة والنشر"), tools: ["Docker", "AWS", "Cloudflare", "Git", "Linux", t("Domains and DNS", "النطاقات وDNS"), t("Email setup (SPF, DKIM, DMARC)", "إعداد البريد (SPF وDKIM وDMARC)"), "pytest", "Vitest"] },
    ],
  },
];

export type Logo = { src: string } | { icon: string; tint: string };
export const timelineUi = {
  title: t("Experience and education", "الخبرة والتعليم"),
  lead: t(
    "Two wires, one path. Follow my work and my studies side by side, from today back to my first line of Python.",
    "سلكان ومسار واحد. تابع عملي ودراستي جنباً إلى جنب، من اليوم رجوعاً إلى أول سطر كتبته ببايثون.",
  ),
  now: t("Now", "الآن"),
  work: t("Work", "العمل"),
  study: t("Study", "الدراسة"),
  start: { year: "2020", text: t("Where it started: Python and SQL", "من هنا بدأت: بايثون وSQL") },
  page: t("Want all of this in one document?", "هل تريد كل هذا في ملف واحد؟"),
};
export type Stop = { title: Text; place: Text; when: Text; where: Text; logo: Logo; numbers?: { value: string; label: Text }[]; lines: { skill: Text; text: Text }[] };
/** Newest first. Each stage pairs a job with what I studied around the same time. */
export const stages: { work: Stop; study: Stop }[] = [
  {
    work: {
      title: t("AI Engineer", "مهندس ذكاء اصطناعي"),
      place: t("Emirates Secretarial Services", "Emirates Secretarial Services"),
      when: t("May 2026 to now", "مايو 2026 حتى الآن"),
      where: t("Dubai, full-time, team of 6", "دبي، دوام كامل، فريق من 6"),
      logo: { src: "logo-ess.webp" },
      numbers: [
        { value: "29", label: t("products worked on, 24 of them now in use", "منتجاً عملت عليه، منها 24 قيد الاستخدام الآن") },
        { value: "30+", label: t("workflow automations built", "عملية أتمتة بنيتها") },
      ],
      lines: [
        { skill: t("AI agents", "الوكلاء"), text: t("Take real actions, with a person's approval before anything sensitive.", "ينفذون إجراءات فعلية بموافقة إنسان قبل أي خطوة حساسة.") },
        { skill: t("Voice AI", "الصوت"), text: t("English and Arabic assistants that speak in real time.", "مساعدات تتحدث لحظياً بالعربية والإنجليزية.") },
        { skill: t("Document AI", "قراءة المستندات"), text: t("Reads about 15,000 IDs, licences, invoices and other files a month.", "قراءة نحو 15,000 هوية ورخصة وفاتورة وملف آخر شهرياً.") },
        { skill: t("Computer vision", "الرؤية الحاسوبية"), text: t("Face attendance for about 500 people, with fake-photo checks.", "حضور بالوجه لنحو 500 شخص مع كشف الصور المزيفة.") },
        { skill: t("RAG", "RAG"), text: t("Answers from company documents, with sources.", "إجابات من مستندات الشركة مع مصادرها.") },
        { skill: t("Chat agents", "وكلاء المحادثة"), text: t("About 3,000 customer chats a month on WhatsApp, Telegram and web.", "نحو 3,000 محادثة مع العملاء شهرياً عبر واتساب وتيليجرام والموقع.") },
        { skill: t("Automation", "الأتمتة"), text: t("Government-service work. Three automations save an estimated 20 hours a day.", "أعمال الخدمات الحكومية. توفر ثلاث عمليات أتمتة نحو 20 ساعة عمل يومياً وفق تقديري.") },
        { skill: t("Full products", "منتجات متكاملة"), text: t("Payments, e-invoicing, accounting and an ERP.", "المدفوعات والفوترة الإلكترونية والمحاسبة ونظام ERP.") },
      ],
    },
    study: {
      title: t("MBA in Information System Management", "ماجستير إدارة الأعمال في إدارة نظم المعلومات"),
      place: t("Manipal University Jaipur", "جامعة مانيبال جايبور"),
      when: t("September 2026 to September 2028", "سبتمبر 2026 إلى سبتمبر 2028"),
      where: t("Online, alongside my job", "عن بُعد، إلى جانب عملي"),
      logo: { src: "logo-manipal.webp" },
      lines: [{ skill: t("In progress", "قيد الدراسة"), text: t("To pair engineering with how businesses run and choose their systems.", "لأجمع بين الهندسة وفهم كيف تدير الشركات أنظمتها وتختارها.") }],
    },
  },
  {
    work: {
      title: t("AI/ML Engineer", "مهندس ذكاء اصطناعي وتعلم آلي"),
      place: t("AppSynergies Technologies", "AppSynergies Technologies"),
      when: t("April 2025 to April 2026", "أبريل 2025 إلى أبريل 2026"),
      where: t("London, remote, full-time", "لندن، عن بُعد، دوام كامل"),
      logo: { src: "logo-appsynergies.webp" },
      numbers: [
        { value: "10,000+", label: t("documents searched by my RAG systems", "مستند تبحث فيه أنظمة RAG التي بنيتها") },
        { value: "500+", label: t("automated interactions a week", "تفاعل آلي أسبوعياً") },
      ],
      lines: [
        { skill: t("RAG", "RAG"), text: t("Systems for 3 to 5 AI assistants, built with LangChain, Supabase and n8n.", "أنظمة لثلاثة إلى خمسة مساعدين أذكياء باستخدام LangChain وSupabase وn8n.") },
        { skill: t("Voice AI", "الصوت"), text: t("Voice agents for bookings, support and feedback.", "وكلاء صوتيون للحجوزات والدعم وجمع الملاحظات.") },
        { skill: t("CRM platform", "منصة CRM"), text: t("12+ modules, connected to voice, WhatsApp and email.", "أكثر من 12 وحدة مرتبطة بالصوت وواتساب والبريد.") },
        { skill: t("Document tools", "أدوات المستندات"), text: t("One turns documents into clean data, another writes proposals.", "أداة تحول المستندات إلى بيانات نظيفة، وأخرى تكتب العروض.") },
      ],
    },
    study: {
      title: t("Two AI certificates", "شهادتان في الذكاء الاصطناعي"),
      place: t("Udemy", "Udemy"),
      when: t("May 2025", "مايو 2025"),
      where: t("Online", "عن بُعد"),
      logo: { icon: "Udemy", tint: "#8710d8" },
      lines: [
        { skill: t("AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents", "مسار مهندس الذكاء الاصطناعي: النماذج اللغوية وRAG وQLoRA والوكلاء"), text: t("Taught by Ed Donner.", "تقديم Ed Donner.") },
        { skill: t("Complete Data Science, Machine Learning, DL, NLP Bootcamp", "المعسكر الشامل لعلوم البيانات والتعلم الآلي والعميق ومعالجة اللغة"), text: t("Taught by Krish Naik.", "تقديم Krish Naik.") },
      ],
    },
  },
  {
    work: {
      title: t("Data Science Intern", "متدرب علوم بيانات"),
      place: t("Bharti Airtel", "Bharti Airtel"),
      when: t("January to April 2024", "يناير إلى أبريل 2024"),
      where: t("Gurugram, India", "غوروغرام، الهند"),
      logo: { icon: "Airtel", tint: "#e40000" },
      numbers: [{ value: "100,000+", label: t("records on plans and customer usage, cleaned and analysed", "سجل عن الباقات واستخدام العملاء، نظفتها وحللتها") }],
      lines: [{ skill: t("Multi-agent AI", "وكلاء متعددون"), text: t("Helped build an LLM system that analyses and sets up telecom plans.", "ساهمت في بناء نظام لغوي يحلل باقات الاتصالات ويجهزها.") }],
    },
    study: {
      title: t("BBA in Computer Applications", "بكالوريوس إدارة الأعمال في تطبيقات الحاسوب"),
      place: t("Brihan Maharashtra College of Commerce (BMCC)", "Brihan Maharashtra College of Commerce (BMCC)"),
      when: t("April 2022 to March 2025", "أبريل 2022 إلى مارس 2025"),
      where: t("Pune, India", "بونه، الهند"),
      logo: { src: "logo-bmcc.webp" },
      numbers: [{ value: "7.44", label: t("CGPA", "المعدل التراكمي") }],
      lines: [],
    },
  },
];

export const about = {
  title: t("About me", "نبذة عني"),
  story: t(
    "I started with Python and SQL in 2020 because I wanted to know how software works. Two years later I found machine learning, and computers that learn from data instead of following fixed rules. Today I build complete AI systems, and what I enjoy most is turning a complicated idea into something people use at work.",
    "بدأت ببايثون وSQL عام 2020 لأنني أردت أن أفهم كيف تعمل البرامج. وبعد عامين اكتشفت التعلم الآلي، وحواسيب تتعلم من البيانات بدل اتباع قواعد ثابتة. واليوم أبني أنظمة ذكاء اصطناعي كاملة، وأكثر ما أستمتع به هو تحويل فكرة معقدة إلى شيء يستخدمه الناس في عملهم.",
  ),
  photo: { src: "presenting.webp", w: 1000, h: 850, text: t("Abbas Tati presenting a new system to staff", "عباس تاتي يقدّم نظاماً جديداً للموظفين") },
  card: {
    title: t("My model card", "بطاقة النموذج الخاصة بي"),
    lead: t("AI models come with a card that says what they learned from and what they're for. This is mine.", "تأتي نماذج الذكاء الاصطناعي مع بطاقة توضح مما تعلمت وما الغرض منها. وهذه بطاقتي."),
    photo: { src: "abbas-standing.webp", w: 508, h: 960 },
    rows: [
      { name: t("Intended use", "الغرض"), text: t("Taking an idea or a business problem and turning it into a working AI system.", "أخذ فكرة أو مشكلة في العمل وتحويلها إلى نظام ذكاء اصطناعي يعمل فعلاً.") },
      { name: t("Training data", "بيانات التدريب"), text: t("Python and SQL first. Then machine learning, deep learning, language and vision. Now LLMs and generative AI.", "بايثون وSQL أولاً، ثم التعلم الآلي والتعلم العميق واللغة والرؤية، والآن النماذج اللغوية والذكاء الاصطناعي التوليدي.") },
      { name: t("Updates", "التحديثات"), text: t("Always learning. AI tools change fast, so I keep picking up new ones instead of staying with one.", "أتعلم باستمرار. أدوات الذكاء الاصطناعي تتغير بسرعة، لذلك أواصل تعلم الجديد منها بدل الاكتفاء بأداة واحدة.") },
      { name: t("Method", "طريقة العمل"), text: t("I learn how the business works, find where AI or automation makes sense, and build it from first idea to working product.", "أفهم كيف يسير العمل، وأحدد أين يفيد الذكاء الاصطناعي أو الأتمتة، ثم أبني الحل من الفكرة الأولى إلى منتج يعمل.") },
      { name: t("Tools", "الأدوات"), text: t("Lovable and Claude help me build faster. The architecture, integrations, debugging and testing are on me.", "يساعدني Lovable وClaude على البناء أسرع. أما البنية والربط وإصلاح الأخطاء والاختبار فهي مسؤوليتي.") },
      { name: t("Best output", "أفضل ما أبنيه"), text: t("Systems that understand information, talk with people and take over manual work.", "أنظمة تفهم المعلومات وتتحدث مع الناس وتتولى العمل اليدوي.") },
      { name: t("Guardrails", "الضوابط"), text: t("I care about AI that is human-centered and ethical.", "يهمني أن يكون الذكاء الاصطناعي أخلاقياً ومحوره الإنسان.") },
      { name: t("Languages", "اللغات"), text: t("I speak English and Hindi. The systems I build also speak Arabic.", "أتحدث الإنجليزية والهندية، والأنظمة التي أبنيها تتحدث العربية أيضاً.") },
      { name: t("When offline", "بعيداً عن الشاشة"), text: t("Football, cricket, volleyball, basketball and badminton. I bring the same discipline and teamwork to my job.", "كرة القدم والكريكيت والكرة الطائرة وكرة السلة والريشة الطائرة. وأحمل الانضباط وروح الفريق نفسها إلى عملي.") },
    ],
  },
  shots: t("Photos from work. Pick one to open it.", "صور من العمل. اختر صورة لفتحها."),
  photos: [
    { src: "stage.webp", w: 1300, h: 865, at: "84% 50%", text: t("UAE National Day with the whole team", "عيد الاتحاد مع الفريق كله") },
    { src: "erp-talk.webp", w: 900, h: 640, at: "71% 50%", text: t("Introducing our ERP to staff", "أقدّم نظام ERP للموظفين") },
    { src: "eid-trio.webp", w: 1100, h: 762, at: "46% 20%", text: t("National Day with two colleagues", "عيد الاتحاد مع زميلين") },
    { src: "training.webp", w: 1200, h: 762, at: "66% 50%", text: t("Showing staff how a new system works", "أشرح للموظفين كيف يعمل نظام جديد") },
    { src: "break.webp", w: 1300, h: 614, at: "76% 50%", text: t("Celebrating our successful ERP launch", "نحتفل بنجاح إطلاق نظام ERP") },
    { src: "eid-office.webp", w: 1100, h: 762, at: "9% 30%", text: t("National Day at the office", "عيد الاتحاد في المكتب") },
    { src: "at-desk.webp", w: 900, h: 834, at: "36% 30%", text: t("At my desk", "على مكتبي") },
  ],
};

export const contactUi = {
  title: t("Send me a message", "أرسل لي رسالة"),
  lead: t("Pick a topic and your first message is already written. You can change it before you send it.", "اختر موضوعاً وستجد رسالتك الأولى جاهزة. يمكنك تعديلها قبل الإرسال."),
  hello: t("Hi, I'm Abbas. What would you like to talk about?", "مرحباً، أنا عباس. عمّ تود أن نتحدث؟"),
  topic: t("Choose a topic", "اختر موضوعاً"),
  draft: t("Your message", "رسالتك"),
  email: t("Send by email", "أرسلها بالبريد"),
  whatsapp: t("Send on WhatsApp", "أرسلها عبر واتساب"),
  links: t("More ways to reach me", "طرق أخرى للتواصل"),
};
export const topics = [
  {
    id: "job",
    name: t("We're hiring", "لدينا وظيفة"),
    reply: t(
      "I'm open to AI Engineer, LLM Engineer and full-stack AI roles in the UAE, remote, or in a new city. I can start 30 days after an offer.",
      "أنا منفتح على وظائف مهندس ذكاء اصطناعي ومهندس نماذج لغوية ومطوّر ذكاء اصطناعي متكامل، في الإمارات أو عن بُعد أو في مدينة جديدة. وأستطيع البدء بعد 30 يوماً من تلقي العرض.",
    ),
    subject: t("AI role", "وظيفة في الذكاء الاصطناعي"),
    draft: t("Hi Abbas, I saw your portfolio. We're hiring for an AI role and I'd like to talk to you about it.", "مرحباً عباس، اطلعت على موقعك. لدينا وظيفة في الذكاء الاصطناعي وأود أن أتحدث معك عنها."),
  },
  {
    id: "cv",
    name: t("Send me your CV", "أرسل لي سيرتك الذاتية"),
    reply: t("Here it is. If you have a role in mind, tell me about it.", "تفضل. إذا كانت لديك وظيفة مناسبة، فأخبرني عنها."),
    subject: t("Your resume", "سيرتك الذاتية"),
    draft: t("Hi Abbas, I read your resume and I'd like to talk to you about this role: ", "مرحباً عباس، قرأت سيرتك الذاتية وأود أن أتحدث معك عن هذه الوظيفة: "),
  },
  {
    id: "work",
    name: t("I have a question", "لدي سؤال"),
    reply: t("Ask me anything about how I build AI agents, voice assistants, RAG or automations.", "اسألني عن أي شيء يتعلق ببناء الوكلاء الأذكياء والمساعدات الصوتية وRAG والأتمتة."),
    subject: t("A question about your work", "سؤال عن عملك"),
    draft: t("Hi Abbas, I saw your portfolio and I have a question about your work: ", "مرحباً عباس، اطلعت على موقعك ولدي سؤال عن عملك: "),
  },
  {
    id: "hello",
    name: t("Just saying hello", "أود إلقاء التحية"),
    reply: t("Hello! I always like meeting people who care about AI.", "أهلاً! يسعدني دائماً التعرف على من يهتمون بالذكاء الاصطناعي."),
    subject: t("Hello", "تحية"),
    draft: t("Hi Abbas, I came across your portfolio and wanted to say hello.", "مرحباً عباس، وجدت موقعك وأردت أن ألقي التحية."),
  },
];
export const email = "tati.abbu27@gmail.com";
export const contacts = [
  { label: t("WhatsApp", "واتساب"), value: "+971 52 686 4531", href: "https://wa.me/971526864531" },
  { label: t("Phone", "الهاتف"), value: "+971 52 686 4531", href: "tel:+971526864531" },
  { label: t("LinkedIn", "لينكدإن"), value: "abbas-tati", href: "https://www.linkedin.com/in/abbas-tati/" },
  { label: t("GitHub", "غيت هب"), value: "abbastati27", href: "https://github.com/abbastati27" },
  { label: t("Instagram", "إنستغرام"), value: "abbas______27", href: "https://www.instagram.com/abbas______27/" },
  { label: t("Facebook", "فيسبوك"), value: "abbas.tati.7", href: "https://www.facebook.com/abbas.tati.7" },
];
