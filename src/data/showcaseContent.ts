import { BRAND_CONFIG } from '../config/brand';

export interface PackageTier {
  id: 'essential' | 'pro' | 'enterprise';
  price: number;
  popular?: boolean;
  name: { ar: string; en: string };
  tagline: { ar: string; en: string };
  bestFor: { ar: string; en: string };
  features: { ar: string; en: string }[];
}

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'essential',
    price: BRAND_CONFIG.pricing.essential,
    name: { ar: 'الباقة الأساسية (Essential)', en: 'Essential Package' },
    tagline: { ar: 'نواة رقمية متكاملة للاستغناء عن الورق', en: 'Complete digital core to go paperless' },
    bestFor: { ar: 'تنظيم الكشوفات والحسابات اليومية', en: 'Daily Visits & Billing Core' },
    features: [
      { ar: 'جدول مواعيد يومي بسيط وتتبع حالة الانتظار', en: 'Clean daily schedule & live waiting queue' },
      { ar: 'ملف المريض الطبي + تنبيهات التاريخ المرضي الحمراء', en: 'Patient EMR + red-flag medical alerts' },
      { ar: 'خريطة أسنان تفاعلية بنظام FDI وتحديد الأسطح', en: 'Interactive FDI Odontogram with surface tagging' },
      { ar: 'خطط العلاج متعددة الجلسات + متابعة الدفعات والمتبقي', en: 'Multi-session treatment plans & installments' },
      { ar: 'تقفيل الخزنة اليومي (كاش / إنستاباي / فيزا)', en: 'Daily cash closing (Cash / InstaPay / Card)' },
      { ar: 'طباعة روشتات وإيصالات بلوجو العيادة (عربي / إنجليزي)', en: 'Branded prescription & receipt printing (AR/EN)' },
    ],
  },
  {
    id: 'pro',
    price: BRAND_CONFIG.pricing.pro,
    popular: true,
    name: { ar: 'الباقة الاحترافية (Pro)', en: 'Pro Package' },
    tagline: { ar: 'السيطرة الكاملة على المعامل والمخزن وصافي الربح', en: 'Full control over labs, inventory & net clinic profit' },
    bestFor: { ar: 'الأنسب لعيادة د. أحمد عمرو', en: 'Best Fit for Dr. Ahmed Amr Clinic' },
    features: [
      { ar: 'كل مميزات الباقة الأساسية (Essential)', en: 'Everything in Essential Package' },
      { ar: 'إدارة معامل التركيبات (إرسال / بروفة / استلام / حساب المعمل)', en: 'Dental Lab Kanban (Sent / Try-in / Ready / Accounts)' },
      { ar: 'إدارة المخزن والخامات + تنبيه النواقص وتاريخ الصلاحية', en: 'Smart Inventory with Low-Stock & Expiry Alerts' },
      { ar: 'تقارير صافي أرباح العيادة تلقائياً بعد خصم المعامل والمصروفات', en: 'Automated net clinic profit after lab & operating costs' },
      { ar: 'أرشيف الأشعة والصور الإكلينيكية (قبل وبعد / OPG)', en: 'X-Ray & clinical before/after photo gallery' },
      { ar: 'إرسال تذكير المواعيد وخطة العلاج عبر واتساب بضغطة زر', en: 'One-click WhatsApp reminders & treatment quotes' },
    ],
  },
  {
    id: 'enterprise',
    price: BRAND_CONFIG.pricing.enterprise,
    name: { ar: 'باقة النمو والأتمتة (Growth)', en: 'Growth & Automation' },
    tagline: { ar: 'حجز أونلاين باسم العيادة، أتمتة واتساب، وجاهزية للتوسع', en: 'Online booking portal, WhatsApp automation & future scaling' },
    bestFor: { ar: 'جذب مرضى جدد وجاهزية للتوسع مستقبلاً', en: 'Patient Growth & Future Expansion' },
    features: [
      { ar: 'كل مميزات الباقة الاحترافية (Pro)', en: 'Everything in Pro Package' },
      { ar: 'موقع / صفحة حجز أونلاين باسم عيادة د. أحمد عمرو مربوطة بالجدول', en: 'Branded online patient booking portal synced to schedule' },
      { ar: 'أتمتة واتساب: تذكير قبل 24 ساعة + متابعة 6 شهور + تقييم جوجل', en: 'Automated WhatsApp reminders, 6-mo recall & Google reviews' },
      { ar: 'تحليلات متقدمة لربحية كل إجراء ومعدل التزام المرضى', en: 'Executive analytics for procedure profitability & retention' },
      { ar: 'جاهزية كاملة للتوسع المستقبلي (إضافة كراسي أو أطباء مساعدين لاحقاً)', en: 'Future-proof architecture to add chairs or doctors anytime' },
      { ar: 'خيار العمل السحابي أو سيرفر محلي داخل العيادة مع Backup يومي', en: 'Cloud or hybrid local-server deployment + daily backups' },
    ],
  },
];

export const OPTIONAL_ADDONS: {
  id: string;
  price: number;
  isAnnual?: boolean;
  name: { ar: string; en: string };
  desc: { ar: string; en: string };
}[] = [
  {
    id: 'hosting_support',
    price: 4500,
    isAnnual: true,
    name: { ar: 'استضافة سحابية + دومين + دعم فني سنوي', en: 'Cloud Hosting + Custom Domain + Annual Support' },
    desc: { ar: 'نسخ احتياطي يومي، شهادة أمان SSL، ودعم فني مستمر طوال السنة', en: 'Daily automated backups, SSL security & priority support' },
  },
  {
    id: 'whatsapp_api',
    price: 6000,
    name: { ar: 'تفعيل ربط WhatsApp Business API الأوتوماتيك', en: 'Automated WhatsApp Business API Integration' },
    desc: { ar: 'إرسال رسائل التذكير والمتابعة تلقائياً من رقم العيادة الرسمي', en: 'Auto-send appointment reminders from clinic number' },
  },
  {
    id: 'data_migration',
    price: 3500,
    name: { ar: 'نقل البيانات القديمة وتدريب ميداني بالعيادة', en: 'Legacy Data Migration & On-Site Training' },
    desc: { ar: 'استيراد ملفات المرضى السابقة وتدريب كامل للدكتور والاستقبال', en: 'Import existing patient records + hands-on training' },
  },
];

export const MARKET_ALTERNATIVES: {
  name: { ar: string; en: string };
  type: { ar: string; en: string };
  pricing: { ar: string; en: string };
  pros: { ar: string; en: string };
  cons: { ar: string; en: string };
  isOurs?: boolean;
}[] = [
  {
    name: { ar: 'Dentolize (دينتولايز)', en: 'Dentolize' },
    type: { ar: 'سحابي مصري (SaaS)', en: 'Egyptian Cloud SaaS' },
    pricing: {
      ar: 'اشتراك سنوي متجدد + ~2,000 ج/فرع إضافي + ~250 ج/مستخدم + حدود تخزين 10GB',
      en: 'Annual subscription + ~2,000 EGP/extra branch + ~250 EGP/user + 10GB cap',
    },
    pros: {
      ar: 'قوي جداً في خريطة الأسنان والمعامل والمخزن، وفريق دعم محلي',
      en: 'Rich dental charting, labs & inventory suite with Cairo support',
    },
    cons: {
      ar: 'معقد وزحمة شاشات على عيادة طبيب واحد، واشتراك سنوي متجدد بقيود مساحة',
      en: 'Over-complex for a solo 1-chair doctor; recurring fees & storage caps',
    },
  },
  {
    name: { ar: 'ثنايا (Thanaya — Codeiks)', en: 'Thanaya (Codeiks)' },
    type: { ar: 'سحابي مصري للأسنان', en: 'Egyptian Dental SaaS' },
    pricing: {
      ar: '6,000 ج.م/سنة (1–2 طبيب) حتى 12,000 ج.م/سنة للمراكز',
      en: '6,000 EGP/yr (1–2 doctors) up to 12,000 EGP/yr',
    },
    pros: {
      ar: 'متخصص أسنان، يشمل مخطط أسنان ومعامل وأقساط بتسعير محلي',
      en: 'Dental-focused with chart, labs & installments in EGP',
    },
    cons: {
      ar: 'اشتراك سنوي مستمر بدون امتلاك، وقالب ثابت غير قابل للتخصيص الخاص',
      en: 'Recurring annual fee forever; fixed template with limited customization',
    },
  },
  {
    name: { ar: 'Intelladent', en: 'Intelladent' },
    type: { ar: 'سحابي مصري اقتصادي', en: 'Budget Local SaaS' },
    pricing: {
      ar: 'سولو: 2,990 ج/سنة • أساسي: 5,990 ج/سنة • قياسي: 9,990 ج/سنة',
      en: 'Solo: 2,990 • Basic: 5,990 • Standard: 9,990 EGP/yr',
    },
    pros: {
      ar: 'سعر دخول اقتصادي مناسب للبدايات البسيطة',
      en: 'Low entry price for basic scheduling and records',
    },
    cons: {
      ar: 'إمكانيات محدودة في التخصيص والأتمتة، واشتراك متجدد بدون ملكية بيانات كاملة',
      en: 'Limited customization/automation and ongoing vendor dependency',
    },
  },
  {
    name: { ar: 'Modirify / Tabbaba / Docistra', en: 'Modirify / Tabbaba / Docistra' },
    type: { ar: 'برامج عيادات عامة (SaaS)', en: 'General Clinic SaaS' },
    pricing: {
      ar: '799 – 1,499 ج.م/شهر (~8,000 – 15,000+ ج.م/سنة)',
      en: '799 – 1,499 EGP/mo (~8,000 – 15,000+ EGP/yr)',
    },
    pros: {
      ar: 'واجهات عصرية مع تذكيرات واتساب وميزات ذكاء اصطناعي بالباقات العليا',
      en: 'Modern UI with WhatsApp reminders and AI add-ons on higher tiers',
    },
    cons: {
      ar: 'مصممة لكل التخصصات وليست متخصصة بعمق في خريطة الأسنان ومعامل التركيبات',
      en: 'General medical workflow — weak depth for FDI charting & dental labs',
    },
  },
  {
    name: { ar: 'DodoDentist', en: 'DodoDentist' },
    type: { ar: 'سحابي عالمي (بالدولار)', en: 'Global USD SaaS' },
    pricing: {
      ar: 'مجاني (33 موعد فقط) • $29–$39/شهر (سولو) • $69–$79/شهر (عيادة)',
      en: 'Free (33 visits cap) • $29–$39/mo (Solo) • $69–$79/mo (Clinic)',
    },
    pros: {
      ar: 'واجهة حديثة جداً، صفحة حجز أونلاين، وتذكير واتساب وتقييم جوجل',
      en: 'Sleek UI, online booking page, WhatsApp reminders & Google reviews',
    },
    cons: {
      ar: 'تسعير بالدولار (17,000 – 45,000+ ج/سنة) ولا يدعم معامل التركيبات بالنظام المصري',
      en: 'Expensive USD billing and lacks Egyptian lab/cost workflows',
    },
  },
  {
    name: { ar: 'نظامنا الخاص (عيادة د. أحمد عمرو)', en: 'Our Custom System (Dr. Ahmed Amr)' },
    type: { ar: 'تملك دائم (Cloud أو On-Premise)', en: 'Full Ownership (Cloud or On-Premise)' },
    pricing: {
      ar: '25,000 / 40,000 / 60,000 ج.م دفعة واحدة للبرنامج (صفر اشتراكات مع On-Premise • أو اشتراك استضافة سنوي ~4,500 ج مع Cloud)',
      en: '25k / 40k / 60k EGP one-time for software (0 recurring for On-Premise • ~4,500 EGP/yr hosting subscription if Cloud)',
    },
    pros: {
      ar: 'ملكية 100% للبيانات، متفصل لكرسي واحد بدون زحمة، معامل + مخزن بصلاحية + صافي أرباح، AR/EN',
      en: '100% data ownership, clutter-free 1-chair workflow, labs + expiry stock + net profit, AR/EN',
    },
    cons: {
      ar: 'دفعة تأسيس أعلى في السنة الأولى (لكنها تُوفر وتُمتلك بالكامل على المدى المتوسط)',
      en: 'Higher upfront setup vs year-1 SaaS, but pays off completely with permanent ownership',
    },
    isOurs: true,
  },
];

export const DEPLOYMENT_COMPARISON: {
  id: 'cloud' | 'onprem';
  recommended?: boolean;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  howItWorks: { ar: string; en: string };
  pros: { ar: string; en: string }[];
  considerations: { ar: string; en: string }[];
  costNote: { ar: string; en: string };
}[] = [
  {
    id: 'cloud',
    recommended: true,
    title: { ar: 'التشغيل السحابي (Cloud)', en: 'Cloud Hosting (Online)' },
    subtitle: {
      ar: 'النظام يعمل أونلاين على سيرفر مؤمّن بدومين خاص بالعيادة',
      en: 'Hosted on a dedicated, SSL-secured cloud server with your clinic domain',
    },
    howItWorks: {
      ar: 'يُفتح من المتصفح على كمبيوتر الاستقبال أو التابلت أو موبايل د. أحمد عمرو من أي مكان.',
      en: 'Accessible via browser from reception PC, clinic tablet, or Dr. Ahmed’s mobile anywhere.',
    },
    pros: [
      { ar: 'متابعة المواعيد والإيرادات والملفات من الموبايل والبيت في أي وقت', en: 'Monitor appointments, revenue & charts remotely from phone or home' },
      { ar: 'نسخ احتياطي يومي أوتوماتيك (البيانات محمية تماماً لو جهاز العيادة عطل)', en: 'Automated daily backups — zero risk if the clinic PC fails' },
      { ar: 'تحديثات ودعم فني عن بُعد فوري بدون الحاجة لزيارة ميدانية', en: 'Instant remote updates and technical support without site visits' },
      { ar: 'يدعم صفحة الحجز الأونلاين وتذكيرات الواتساب الأوتوماتيك بشكل مباشر', en: 'Enables online booking portal & automated WhatsApp reminders natively' },
    ],
    considerations: [
      { ar: 'يوجد اشتراك استضافة وسيرفر ودومين دوري (سنوي ~4,500 ج.م أو شهري) — بخلاف البرنامج نفسه المملوك بالكامل للعيادة', en: 'Requires a recurring cloud server & domain subscription (~4,500 EGP/yr or monthly) — separate from software ownership' },
      { ar: 'يحتاج اتصال إنترنت بالعيادة (يعمل حتى على باقة موبايل 4G كبديل عند انقطاع الراوتر)', en: 'Requires internet connection (works smoothly even over 4G mobile hotspot)' },
    ],
    costNote: { ar: 'يتضمن اشتراك سيرفر سحابي دوري (~4,500 ج.م/سنة) • موصى به لسهولة المتابعة والأمان', en: 'Includes recurring cloud hosting subscription (~4,500 EGP/yr) • Recommended for remote access & backups' },
  },
  {
    id: 'onprem',
    title: { ar: 'التشغيل المحلي داخل العيادة (On-Premise)', en: 'On-Premise (Local Clinic Server)' },
    subtitle: {
      ar: 'النظام وقاعدة البيانات مُثبّتان فعلياً على جهاز داخل العيادة فقط',
      en: 'Installed directly on a local machine inside the clinic over LAN / Wi-Fi',
    },
    howItWorks: {
      ar: 'يعمل جهاز العيادة كسيرفر داخلي وتدخل عليه شاشة الاستقبال أو تابلت الدكتور عبر الواي فاي المحلي بدون إنترنت.',
      en: 'Clinic PC acts as a local server accessed by reception/doctor devices over local Wi-Fi.',
    },
    pros: [
      { ar: 'يعمل 100% بكامل سرعته حتى لو الإنترنت مقطوع تماماً عن العيادة', en: 'Works 100% at full speed even with zero internet connectivity' },
      { ar: 'صفر مصاريف استضافة أو دومين سنوية — دفع مرة واحدة فقط', en: 'Zero annual hosting or domain fees — pure one-time investment' },
      { ar: 'قاعدة البيانات محفوظة مادياً داخل العيادة ولا تخرج على الإنترنت', en: 'All patient records stay physically inside the clinic premises' },
    ],
    considerations: [
      { ar: 'لا يمكن فتح السيستم من البيت أو الموبايل خارج العيادة (إلا بإعداد ربط خارجي إضافي)', en: 'Cannot be accessed remotely from home/mobile without extra VPN setup' },
      { ar: 'يحتاج التزاماً بنسخ احتياطي دوري على هارد خارجي / فلاشة لحماية البيانات لو الهارد تلف', en: 'Requires disciplined periodic backup to an external drive against hardware failure' },
      { ar: 'صفحة الحجز الأونلاين وأتمتة واتساب تحتاج جزءاً سحابياً للعمل 24 ساعة', en: '24/7 online booking & automated WhatsApp require a cloud component' },
    ],
    costNote: { ar: 'صفر اشتراكات دورية تماماً (دفع مرة واحدة فقط)', en: 'Zero recurring subscriptions — 100% one-time payment' },
  },
];

export const MARKET_COMPARISON_ROWS: {
  criterion: { ar: string; en: string };
  custom: { ar: string; en: string };
  localSaas: { ar: string; en: string };
  globalSaas: { ar: string; en: string };
}[] = [
  {
    criterion: { ar: 'نموذج التسعير', en: 'Pricing Model' },
    custom: { ar: 'دفع مرة واحدة (تملك دائم)', en: 'One-Time Payment (Full Ownership)' },
    localSaas: { ar: 'اشتراك سنوي متجدد (6,000 – 15,000+ ج/سنة)', en: 'Recurring Annual (6k – 15k+ EGP/yr)' },
    globalSaas: { ar: 'اشتراك دولاري ($29 – $59+/شهر)', en: 'USD Monthly ($29 – $59+/mo)' },
  },
  {
    criterion: { ar: 'ملكية بيانات المرضى', en: 'Patient Data Ownership' },
    custom: { ar: '100% ملك للعيادة بالكامل', en: '100% Owned by Your Clinic' },
    localSaas: { ar: 'على سيرفرات شركة طرف ثالث', en: 'Hosted on 3rd-party vendor servers' },
    globalSaas: { ar: 'خارج مصر / خاضع لسياساتهم', en: 'External servers & vendor lock-in' },
  },
  {
    criterion: { ar: 'البساطة وسرعة الاستخدام لطبيب واحد', en: 'Simplicity for a Solo Practice' },
    custom: { ar: 'واجهة هادية وسريعة بدون زحمة شاشات غير مستخدمة', en: 'Focused, clutter-free workflow for one doctor' },
    localSaas: { ar: 'شاشات معقدة ومليئة بخيارات مراكز كبيرة', en: 'Cluttered with enterprise menus you do not need' },
    globalSaas: { ar: 'محدود بعدد المواعيد شهرياً في الباقات الأولى', en: 'Capped monthly appointments on solo plans' },
  },
  {
    criterion: { ar: 'التخصيص وهوية العيادة', en: 'Customization & Branding' },
    custom: { ar: 'متفصل باسم د. أحمد عمرو ومعامله وأسعاره', en: 'Tailored to Dr. Ahmed Amr brand, labs & pricing' },
    localSaas: { ar: 'قالب ثابت موحد لكل العيادات', en: 'Fixed template for all clinics' },
    globalSaas: { ar: 'غير مصمم للسوق المصري ومعامل التركيبات', en: 'Not built for Egyptian lab workflows' },
  },
  {
    criterion: { ar: 'دعم العربية والإنجليزية معاً', en: 'Bilingual AR / EN Interface' },
    custom: { ar: 'تبديل فوري عربي / إنجليزي (RTL/LTR)', en: 'Instant AR/EN toggle (RTL/LTR)' },
    localSaas: { ar: 'متفاوت حسب البرنامج', en: 'Varies by provider' },
    globalSaas: { ar: 'إنجليزي أساساً / ترجمة جزئية', en: 'English-first / partial Arabic' },
  },
];
