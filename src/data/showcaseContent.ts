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
    bestFor: { ar: 'عيادة طبيب واحد (كرسي واحد)', en: 'Solo Dental Practice (1 Chair)' },
    features: [
      { ar: 'الاستقبال وحجز المواعيد وتتبع الانتظار', en: 'Front-desk scheduling & live waiting queue' },
      { ar: 'ملف المريض الطبي + تنبيهات التاريخ المرضي الحمراء', en: 'Patient EMR + red-flag medical alerts' },
      { ar: 'خريطة أسنان تفاعلية (FDI Odontogram)', en: 'Interactive FDI Dental Chart (Odontogram)' },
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
    tagline: { ar: 'السيطرة الكاملة على المعامل والمخزن ونسب الأطباء', en: 'Full control over labs, inventory & doctor payouts' },
    bestFor: { ar: 'عيادة نشطة أو مركز صغير (2 – 4 أطباء)', en: 'Growing Clinic / Small Center (2–4 Doctors)' },
    features: [
      { ar: 'كل مميزات الباقة الأساسية (Essential)', en: 'Everything in Essential Package' },
      { ar: 'إدارة معامل التركيبات (إرسال / بروفة / استلام / حساب المعمل)', en: 'Dental Lab tracking (Sent / Try-in / Ready / Accounts)' },
      { ar: 'إدارة المخزن والخامات + تنبيه النواقص وتاريخ الصلاحية', en: 'Smart Inventory with Low-Stock & Expiry Alerts' },
      { ar: 'حساب نسب الأطباء تلقائياً بعد خصم المعمل', en: 'Automated doctor commissions (net after lab fees)' },
      { ar: 'أرشيف الأشعة والصور الإكلينيكية (قبل وبعد / OPG)', en: 'X-Ray & clinical photo gallery per patient' },
      { ar: 'إرسال تذكير المواعيد وخطة العلاج عبر واتساب بضغطة زر', en: 'One-click WhatsApp reminders & treatment quotes' },
    ],
  },
  {
    id: 'enterprise',
    price: BRAND_CONFIG.pricing.enterprise,
    name: { ar: 'باقة المراكز والتوسع (Enterprise)', en: 'Enterprise / Growth' },
    tagline: { ar: 'أتمتة كاملة، حجز أونلاين، وإدارة متعددة الفروع', en: 'Full automation, online booking & multi-branch control' },
    bestFor: { ar: 'مراكز الأسنان الكبرى ومتعددة الفروع', en: 'Multi-Branch & High-Volume Dental Centers' },
    features: [
      { ar: 'كل مميزات الباقة الاحترافية (Pro)', en: 'Everything in Pro Package' },
      { ar: 'موقع / صفحة حجز أونلاين باسم العيادة مربوطة بالجدول', en: 'Branded online patient booking portal' },
      { ar: 'تعدد الفروع والكراسي + سجل مراقبة كامل (Audit Log)', en: 'Multi-branch management + full Audit Logs' },
      { ar: 'أتمتة واتساب: تذكير قبل 24 ساعة + متابعة 6 شهور + تقييم جوجل', en: 'Automated WhatsApp reminders, 6-mo recall & Google reviews' },
      { ar: 'لوحة تحليلات تنفيذية للمالك (صافي الربح ومعدل الغياب)', en: 'Executive analytics dashboard & mobile owner view' },
      { ar: 'خيار العمل السحابي أو سيرفر محلي داخل العيادة مع Backup آلي', en: 'Cloud or hybrid local-server deployment + daily backups' },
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
    name: { ar: 'نقل البيانات القديمة وتدريب ميداني بالعيادة', en: 'Legacy Data Migration & On-Site Team Training' },
    desc: { ar: 'استيراد ملفات المرضى السابقة من Excel وتدريب كامل للفريق', en: 'Import existing Excel patient records + hands-on training' },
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
    globalSaas: { ar: 'اشتراك دولاري ($29 – $79+/شهر)', en: 'USD Monthly ($29 – $79+/mo)' },
  },
  {
    criterion: { ar: 'ملكية بيانات المرضى', en: 'Patient Data Ownership' },
    custom: { ar: '100% ملك العيادة بالكامل', en: '100% Owned by Your Clinic' },
    localSaas: { ar: 'على سيرفرات شركة طرف ثالث', en: 'Hosted on 3rd-party vendor servers' },
    globalSaas: { ar: 'خارج مصر / خاضع لسياساتهم', en: 'External servers & vendor lock-in' },
  },
  {
    criterion: { ar: 'حدود المستخدمين والمرضى ومساحة الأشعة', en: 'Users, Patients & X-Ray Limits' },
    custom: { ar: 'غير محدودة بدون رسوم مفاجئة', en: 'Unlimited — no per-seat surprises' },
    localSaas: { ar: 'رسوم لكل فرع / مستخدم / جيجا زيادة', en: 'Extra fees per branch, user & GB' },
    globalSaas: { ar: 'محدود بعدد المواعيد في الباقات الأولى', en: 'Capped monthly appointments' },
  },
  {
    criterion: { ar: 'التخصيص لطريقة شغل العيادة', en: 'Workflow Customization' },
    custom: { ar: 'متفصل على معامل ونسب وهوية عيادتك', en: 'Tailored to your labs, splits & brand' },
    localSaas: { ar: 'قالب ثابت لكل العيادات', en: 'Fixed template for all clinics' },
    globalSaas: { ar: 'غير مصمم للسوق المصري والمعامل', en: 'Not built for Egyptian lab/split rules' },
  },
  {
    criterion: { ar: 'دعم العربية والإنجليزية معاً', en: 'Bilingual AR / EN Interface' },
    custom: { ar: 'تبديل فوري عربي / إنجليزي (RTL/LTR)', en: 'Instant AR/EN toggle (RTL/LTR)' },
    localSaas: { ar: 'متفاوت حسب البرنامج', en: 'Varies by provider' },
    globalSaas: { ar: 'إنجليزي أساساً / ترجمة جزئية', en: 'English-first / partial Arabic' },
  },
];
