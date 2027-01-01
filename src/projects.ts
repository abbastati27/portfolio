import { t, type Text } from "./content";

/** What a step in a diagram is: a model at work, a rule that must pass, or a person deciding. */
export type Kind = "ai" | "check" | "person";
export type Step = { text: Text; kind?: Kind };
const s = (en: string, ar: string, kind?: Kind): Step => ({ text: t(en, ar), kind });

/** Skill groups, by their English name in `system`. */
export const groupIds = {
  ai: "AI and LLMs", models: "Models and frameworks", voice: "Voice AI", vision: "Documents and vision", automation: "Automation", integrations: "Integrations",
  backend: "Backend and data", ml: "Machine learning", web: "Web, mobile and desktop", cloud: "Cloud and delivery",
} as const;
export type GroupId = keyof typeof groupIds;

const dubai = t("Dubai, 2026", "دبي، 2026");
const london = t("London, remote, 2025 to 2026", "لندن، عن بُعد، 2025 إلى 2026");
const own = t("My own project", "مشروع شخصي");

export const projectsUi = {
  title: t("Projects", "المشاريع"),
  lead: t(
    "19 systems, each built around a different engineering problem. I've left the names out, but the architecture is real. In Dubai I build with a team of six.",
    "19 نظاماً، يدور كل منها حول مشكلة هندسية مختلفة. حذفت الأسماء، لكن البنية حقيقية. في دبي أعمل ضمن فريق من ستة.",
  ),
  filter: t("Filter by skill", "التصفية حسب المهارة"),
  all: t("All projects", "كل المشاريع"),
  pick: t("Pick a project to see how it works", "اختر مشروعاً لترى كيف يعمل"),
  prev: t("Previous project", "المشروع السابق"),
  next: t("Next project", "المشروع التالي"),
  count: (i: number, of: number) => t(`${i} of ${of}`, `${i} من ${of}`),
  legend: { ai: t("AI at work", "ذكاء اصطناعي"), check: t("Rule that must pass", "قاعدة يجب أن تتحقق"), person: t("Person decides", "قرار إنسان") } as Record<Kind, Text>,
};

/** Each flow runs from left to right. Steps in the same list happen side by side. */
export const projects: { id: string; area: Text; name: Text; text: Text; from: Text; flow: Step[][]; tools: Partial<Record<GroupId, string[]>> }[] = [
  {
    id: "pc",
    area: t("Desktop AI agent", "وكيل لسطح المكتب"),
    name: t("Voice assistant that works on a Windows PC", "مساعد صوتي ينجز العمل على حاسوب ويندوز"),
    text: t("In use on real websites and applications, in English and Arabic. It asks before it saves, sends or pays.", "يعمل على مواقع وتطبيقات حقيقية بالعربية والإنجليزية، ويسأل قبل أن يحفظ أو يرسل أو يدفع."),
    from: dubai,
    flow: [[s("Speech to text", "تحويل الكلام إلى نص", "ai")], [s("Claude picks the next step", "Claude يختار الخطوة التالية", "ai")], [s("Safety rules", "قواعد الأمان", "check")], [s("You say yes", "توافق أنت", "person")], [s("Chrome", "Chrome"), s("Excel and files", "Excel والملفات"), s("Windows programs", "برامج ويندوز")]],
    tools: { ai: ["AI agents", "Tool calling", "MCP", "Human approval steps"], models: ["Claude"], voice: ["Live speech to text"], automation: ["Playwright"], backend: ["Python", "Node.js"], web: ["Electron"] },
  },
  {
    id: "voice",
    area: t("Voice agent", "وكيل صوتي"),
    name: t("Voice agent that guides customers through a service", "وكيل صوتي يرشد العملاء خلال الخدمة"),
    text: t("It can't approve anything or take a payment by itself. The database checks every step.", "لا يستطيع الموافقة أو تحصيل المال وحده، فقاعدة البيانات تتحقق من كل خطوة."),
    from: dubai,
    flow: [[s("Customer speaks", "العميل يتحدث")], [s("Real-time speech", "كلام لحظي", "ai")], [s("Agent picks a tool", "الوكيل يختار الأداة", "ai")], [s("Database checks it", "قاعدة البيانات تتحقق", "check")], [s("Desktop robot does it", "روبوت سطح المكتب ينفذ")]],
    tools: { ai: ["AI agents", "Tool calling", "Human approval steps"], models: ["Claude"], voice: ["OpenAI Realtime", "ElevenLabs", "WebRTC", "Talking avatars"], automation: ["Power Automate Desktop"], backend: ["Supabase"], web: ["React", "Arabic interfaces"] },
  },
  {
    id: "face",
    area: t("Computer vision", "الرؤية الحاسوبية"),
    name: t("Staff attendance by face", "حضور الموظفين بالوجه"),
    text: t("Several separate checks tell a real person from a photo or a screen.", "عدة فحوص منفصلة تميز الشخص الحقيقي من صورة أو شاشة."),
    from: dubai,
    flow: [[s("Phone or office camera", "كاميرا الهاتف أو المكتب")], [s("Face match", "مطابقة الوجه", "ai"), s("Fake-photo check", "كشف الصور المزيفة", "ai"), s("Location check", "التحقق من الموقع", "check")], [s("All must pass", "يجب أن تنجح كلها", "check")], [s("Attendance saved", "تسجيل الحضور")]],
    tools: { vision: ["Face matching", "Fake-photo detection", "OpenCV", "ONNX Runtime", "AWS Rekognition"], backend: ["Python", "FastAPI"], cloud: ["Docker", "AWS", "Linux", "pytest"] },
  },
  {
    id: "erp",
    area: t("Document AI", "فهم المستندات"),
    name: t("Company ERP that reads IDs and helps staff", "نظام ERP يقرأ الهويات ويساعد الموظفين"),
    text: t("Each ID is read several times and compared, so one wrong reading doesn't decide.", "تُقرأ كل هوية عدة مرات وتُقارن النتائج حتى لا تحسم قراءة خاطئة واحدة."),
    from: dubai,
    flow: [[s("Photo of an ID", "صورة الهوية")], [s("Read 1", "القراءة 1", "ai"), s("Read 2", "القراءة 2", "ai"), s("Read n", "القراءة n", "ai")], [s("Compare each field", "مقارنة كل حقل", "check")], [s("Clear: saved", "واضح: يُحفظ"), s("Unclear: staff check it", "غير واضح: يراجعه موظف", "person")]],
    tools: { ai: ["Tool calling", "Human approval steps"], models: ["Gemini", "DeepSeek"], vision: ["OCR", "ID and invoice reading"], automation: ["Power Automate Desktop"], backend: ["SQL", "PostgreSQL", "Supabase", "Row-level security"], web: ["TypeScript", "React"] },
  },
  {
    id: "approve",
    area: t("Human approval", "موافقة بشرية"),
    name: t("Payments assistant that asks before it acts", "مساعد مدفوعات يستأذن قبل أن ينفذ"),
    text: t("Every change the assistant prepares waits for a click on Approve.", "كل تغيير يجهزه المساعد ينتظر الضغط على زر الموافقة."),
    from: dubai,
    flow: [[s("Merchant asks", "التاجر يطلب")], [s("Agent prepares the change", "الوكيل يجهز التغيير", "ai")], [s("Merchant clicks Approve", "التاجر يوافق", "person")], [s("Permissions checked again", "إعادة فحص الصلاحيات", "check")], [s("Change is made", "تنفيذ التغيير")]],
    tools: { ai: ["Tool calling", "Human approval steps"], models: ["Gemini"], voice: ["Talking avatars"], automation: ["Webhooks"], integrations: ["Payment gateways", "SMS and email"], backend: ["REST API design", "Supabase", "Row-level security"], cloud: ["Vitest", "Cloudflare"] },
  },
  {
    id: "rag",
    area: t("RAG", "RAG"),
    name: t("Knowledge assistants over 10,000+ documents", "مساعدات معرفية تبحث في أكثر من 10,000 مستند"),
    text: t("Answers come from the company's own documents instead of the model's memory.", "تأتي الإجابات من مستندات الشركة نفسها لا من ذاكرة النموذج."),
    from: london,
    flow: [[s("Documents", "المستندات"), s("Question", "السؤال")], [s("Turned into vectors", "تحويلها إلى متجهات", "ai")], [s("Closest passages found", "إيجاد أقرب المقاطع")], [s("LLM writes the answer", "النموذج يكتب الإجابة", "ai")]],
    tools: { ai: ["RAG", "Vector search", "Prompt engineering"], models: ["LangChain", "OpenAI"], automation: ["n8n"], backend: ["Supabase", "Node.js"] },
  },
  {
    id: "inbox",
    area: t("Multi-tenant platform", "منصة متعددة الشركات"),
    name: t("AI agents for WhatsApp, Telegram and web chat", "وكلاء لواتساب وتيليجرام ومحادثة الموقع"),
    text: t("One engine serves every channel, and the AI steps back as soon as a person takes over.", "محرك واحد يخدم كل القنوات، ويتوقف الذكاء الاصطناعي فور أن يتولى إنسان المحادثة."),
    from: dubai,
    flow: [[s("WhatsApp", "واتساب"), s("Telegram", "تيليجرام"), s("Web chat", "محادثة الموقع")], [s("One agent engine", "محرك وكيل واحد", "ai")], [s("Has a person taken over?", "هل تولى إنسان المحادثة؟", "check")], [s("No: AI replies", "لا: يرد الذكاء الاصطناعي", "ai"), s("Yes: team replies", "نعم: يرد الفريق", "person")]],
    tools: { ai: ["AI agents", "Prompt engineering"], models: ["OpenAI"], automation: ["Webhooks", "Job queues"], integrations: ["WhatsApp API", "Telegram"], backend: ["REST API design", "PostgreSQL", "Row-level security"], web: ["TypeScript", "React", "Tailwind", "Arabic interfaces"], cloud: ["Vitest"] },
  },
  {
    id: "robots",
    area: t("Robotic automation", "أتمتة بالروبوتات"),
    name: t("Robots for repetitive government-service work", "روبوتات لأعمال الخدمات الحكومية المتكررة"),
    text: t("30 to 40 automations. Unclear results are kept apart from failures, so nothing is repeated blindly.", "من 30 إلى 40 عملية أتمتة. تُفصل النتائج غير الواضحة عن الفاشلة حتى لا يتكرر شيء دون تحقق."),
    from: dubai,
    flow: [[s("Service request", "طلب خدمة")], [s("Job queue", "طابور المهام")], [s("Pick the right robot", "اختيار الروبوت المناسب", "check")], [s("Browser robot", "روبوت المتصفح"), s("Desktop robot", "روبوت سطح المكتب")], [s("Result saved", "حفظ النتيجة")]],
    tools: { automation: ["Power Automate Desktop", "Playwright", "Job queues", "Webhooks"], backend: ["Python", "PostgreSQL"] },
  },
  {
    id: "machine",
    area: t("Hardware and IoT", "الأجهزة وإنترنت الأشياء"),
    name: t("Power bank rental from a real machine", "تأجير بطاريات متنقلة من جهاز فعلي"),
    text: t("If the machine doesn't release a power bank, the customer is refunded automatically.", "إذا لم يُخرج الجهاز البطارية يُعاد المبلغ إلى العميل تلقائياً."),
    from: dubai,
    flow: [[s("ID is read", "قراءة الهوية", "ai"), s("Customer pays", "العميل يدفع")], [s("Machine told to release", "أمر الإخراج للجهاز")], [s("Did it come out?", "هل خرجت البطارية؟", "check")], [s("Yes: rental starts", "نعم: يبدأ التأجير"), s("No: refund", "لا: إعادة المبلغ")]],
    tools: { voice: ["Talking avatars"], vision: ["OCR", "ID and invoice reading"], automation: ["Webhooks"], integrations: ["Payment gateways", "SMS and email"], backend: ["REST API design", "Supabase"], web: ["Arabic interfaces"], cloud: ["Vitest"] },
  },
  {
    id: "invoice",
    area: t("Regulated systems", "أنظمة خاضعة للوائح"),
    name: t("UAE e-invoicing with safe retries", "فوترة إلكترونية للإمارات بإعادة محاولة آمنة"),
    text: t("It covers 16 kinds of invoice, and a retry can't send the same one twice.", "تغطي 16 نوعاً من الفواتير، ولا ترسل إعادة المحاولة الفاتورة نفسها مرتين."),
    from: dubai,
    flow: [[s("Invoice", "الفاتورة")], [s("Rules for its kind", "قواعد نوعها", "check")], [s("Saved, then sent", "تُحفظ ثم تُرسل")], [s("Answer: done", "وصل الرد: انتهى"), s("No answer: retry, same ID", "لا رد: إعادة بالرقم نفسه")]],
    tools: { vision: ["ID and invoice reading"], integrations: ["E-invoicing", "Payment gateways"], backend: ["OAuth", "PostgreSQL", "Supabase"], web: ["TypeScript", "Arabic interfaces"], cloud: ["Vitest"] },
  },
  {
    id: "ledger",
    area: t("Workflow engine", "محرك سير العمل"),
    name: t("Accounting system with approval steps", "نظام محاسبة بخطوات موافقة"),
    text: t("An invoice stays out of the books until everyone who has to approve it has done so.", "لا تدخل الفاتورة الدفاتر حتى يوافق عليها كل من يلزم موافقته."),
    from: dubai,
    flow: [[s("Sale, purchase or HR request", "طلب بيع أو شراء أو موارد بشرية")], [s("Department review", "مراجعة القسم", "person")], [s("Senior approval", "موافقة الإدارة العليا", "person")], [s("Debits equal credits", "المدين يساوي الدائن", "check")], [s("Books updated", "تحديث الدفاتر")]],
    tools: { backend: ["SQL", "PostgreSQL", "Row-level security"], web: ["TypeScript", "React"], cloud: ["Vitest"] },
  },
  {
    id: "research",
    area: t("Research agent", "وكيل بحث"),
    name: t("Company research that checks its sources", "بحث عن الشركات يتحقق من مصادره"),
    text: t("A phone number or email is kept only if it really appears on the page it came from.", "لا يُحفظ رقم الهاتف أو البريد إلا إذا ظهر فعلاً في الصفحة التي جاء منها."),
    from: dubai,
    flow: [[s("List of companies", "قائمة الشركات")], [s("Web search", "بحث في الويب")], [s("AI reads the pages", "الذكاء الاصطناعي يقرأ الصفحات", "ai")], [s("Is it in the source?", "هل هو في المصدر؟", "check")], [s("Yes: kept", "نعم: يُحفظ"), s("No: dropped", "لا: يُستبعد")]],
    tools: { ai: ["Prompt engineering"], models: ["OpenAI"], automation: ["Job queues"], backend: ["PostgreSQL", "Supabase"], web: ["TypeScript"] },
  },
  {
    id: "booking",
    area: t("Concurrency", "التزامن"),
    name: t("Chat booking without double bookings", "حجز بالمحادثة دون حجوزات مزدوجة"),
    text: t("The AI only fills in the form. The customer confirms, and the database refuses a clash.", "يملأ الذكاء الاصطناعي النموذج فقط، ثم يؤكد العميل وترفض قاعدة البيانات أي تعارض."),
    from: dubai,
    flow: [[s("Chat message", "رسالة محادثة")], [s("AI fills in the form", "الذكاء الاصطناعي يملأ النموذج", "ai")], [s("Customer confirms", "العميل يؤكد", "person")], [s("Is the slot still free?", "هل الموعد ما زال متاحاً؟", "check")], [s("Booked once", "حجز واحد")]],
    tools: { ai: ["Human approval steps"], models: ["OpenAI"], integrations: ["WhatsApp API"], backend: ["PostgreSQL", "Supabase"], web: ["React"], cloud: ["Vitest"] },
  },
  {
    id: "calls",
    area: t("Connected systems", "أنظمة مترابطة"),
    name: t("Phone agents linked to a CRM", "وكلاء هاتفيون مرتبطون بنظام CRM"),
    text: t("The voice agents handled 500+ interactions a week. WhatsApp and email joined the same flow.", "أدار الوكلاء الصوتيون أكثر من 500 تفاعل أسبوعياً، وانضم واتساب والبريد إلى المسار نفسه."),
    from: london,
    flow: [[s("Phone calls", "المكالمات"), s("WhatsApp", "واتساب"), s("Email", "البريد")], [s("Voice and chat agents", "وكلاء الصوت والمحادثة", "ai")], [s("Automatic workflow", "سير عمل آلي")], [s("CRM with 12+ modules", "نظام CRM بأكثر من 12 وحدة")]],
    tools: { ai: ["AI agents"], voice: ["Retell AI"], automation: ["n8n", "Webhooks"], integrations: ["WhatsApp API", "SMS and email"], backend: ["Supabase"] },
  },
  {
    id: "mobile",
    area: t("Web and mobile", "الويب والجوال"),
    name: t("Booking marketplace with a phone app", "سوق حجوزات مع تطبيق هاتف"),
    text: t("Web and phone share one backend, and the live location is deleted after the trip.", "يتشارك الموقع والتطبيق خلفية واحدة، ويُحذف الموقع المباشر بعد انتهاء الرحلة."),
    from: dubai,
    flow: [[s("Website", "الموقع"), s("Phone app", "تطبيق الهاتف")], [s("One shared API", "واجهة برمجية واحدة")], [s("Free slot and staff?", "هل يوجد موعد وموظف؟", "check")], [s("Customer", "العميل"), s("Business", "الشركة"), s("Staff on the way", "الموظف في الطريق")]],
    tools: { integrations: ["Google Maps", "SMS and email"], backend: ["REST API design", "PostgreSQL", "Row-level security"], web: ["React Native", "React", "TypeScript", "Tailwind", "Arabic interfaces"], cloud: ["Vitest"] },
  },
  {
    id: "scanner",
    area: t("Security engineering", "هندسة الأمان"),
    name: t("Website security scanner", "ماسح أمني للمواقع"),
    text: t("It looks for weak spots with passive checks, without attacking the site.", "يبحث عن نقاط الضعف بفحوص غير هجومية دون مهاجمة الموقع."),
    from: dubai,
    flow: [[s("Website address", "عنوان الموقع")], [s("Isolated Python worker", "عامل Python معزول")], [s("Encryption", "التشفير", "check"), s("Headers and cookies", "الترويسات والكوكيز", "check"), s("Old libraries", "المكتبات القديمة", "check")], [s("Report for review", "تقرير للمراجعة", "person")]],
    tools: { automation: ["Job queues"], backend: ["Python", "PostgreSQL"], cloud: ["Docker", "pytest", "Vitest"] },
  },
  {
    id: "infra",
    area: t("Infrastructure", "البنية التحتية"),
    name: t("Domains, hosting and email for company products", "النطاقات والاستضافة والبريد لمنتجات الشركة"),
    text: t("Company email is signed, so other mail servers can check it's really from us.", "بريد الشركة موقّع حتى تتحقق الخوادم الأخرى من أنه صادر عنا فعلاً."),
    from: dubai,
    flow: [[s("Domain name", "اسم النطاق")], [s("DNS records", "سجلات DNS")], [s("Website hosting", "استضافة الموقع"), s("Mailboxes", "صناديق البريد"), s("App emails", "رسائل التطبيقات")], [s("SPF, DKIM and DMARC", "SPF وDKIM وDMARC", "check")]],
    tools: { integrations: ["Google Maps"], cloud: ["Domains and DNS", "Email setup (SPF, DKIM, DMARC)", "Cloudflare", "AWS"] },
  },
  {
    id: "agents",
    area: t("Multi-agent system", "نظام متعدد الوكلاء"),
    name: t("Strategy game between five AI agents", "لعبة استراتيجية بين خمسة وكلاء"),
    text: t("The rules live in code, so an agent can't make an illegal move.", "القواعد مكتوبة في الشيفرة، فلا يستطيع أي وكيل القيام بحركة غير مسموحة."),
    from: own,
    flow: [[s("Agent 1", "الوكيل 1", "ai"), s("Agent 2", "الوكيل 2", "ai"), s("Agent 3", "الوكيل 3", "ai"), s("Agent 4", "الوكيل 4", "ai"), s("Agent 5", "الوكيل 5", "ai")], [s("Is the move legal?", "هل الحركة مسموحة؟", "check")], [s("Scores", "النقاط")], [s("You guess the winner", "أنت تخمن الفائز", "person")]],
    tools: { ai: ["Multi-agent systems", "Prompt engineering"], models: ["Ollama"], backend: ["Python", "FastAPI"], web: ["React"], cloud: ["Git"] },
  },
  {
    id: "models",
    area: t("Deep learning", "التعلم العميق"),
    name: t("Image, language and price models I trained", "نماذج صور ولغة وأسعار دربتها"),
    text: t("Three small learning projects I built to understand how models work inside.", "ثلاثة مشاريع تعليمية صغيرة بنيتها لأفهم كيف تعمل النماذج من الداخل."),
    from: own,
    flow: [[s("Leaf photos", "صور أوراق النبات"), s("Film dialogues", "حوارات أفلام"), s("House prices", "أسعار المنازل")], [s("CNN", "CNN", "ai"), s("LSTM encoder-decoder", "LSTM encoder-decoder", "ai"), s("Regression", "الانحدار", "ai")], [s("Small web apps", "تطبيقات ويب صغيرة")]],
    tools: { backend: ["Python", "Flask"], ml: ["TensorFlow", "Keras", "Scikit-learn", "NLP", "CNNs", "Pandas", "NumPy"], web: ["Streamlit"] },
  },
];
