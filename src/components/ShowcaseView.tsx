import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  MessageSquare,
  Package,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { DemoTab, Lang } from '../types/dental';
import { BRAND_CONFIG } from '../config/brand';
import {
  MARKET_COMPARISON_ROWS,
  OPTIONAL_ADDONS,
  PACKAGE_TIERS,
} from '../data/showcaseContent';

interface ShowcaseViewProps {
  lang: Lang;
  onLaunchDemo: (tab?: DemoTab) => void;
}

export const ShowcaseView: React.FC<ShowcaseViewProps> = ({
  lang,
  onLaunchDemo,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  // ROI Calculator
  const [doctorsCount, setDoctorsCount] = useState(2);
  const [branchesCount, setBranchesCount] = useState(1);
  const [noShowsSaved, setNoShowsSaved] = useState(6);

  const localSaas3Year = Math.round(
    (10000 + (branchesCount - 1) * 3000 + (doctorsCount - 1) * 1000) * 3.3
  );
  const usdSaas3Year = Math.round(59 * 50 * 12 * 3 * branchesCount);
  const recoveredYearly = noShowsSaved * 1200 * 12;

  // Package Selection
  const [selectedTierId, setSelectedTierId] = useState<
    'essential' | 'pro' | 'enterprise'
  >('pro');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'hosting_support',
  ]);
  const [copied, setCopied] = useState(false);

  const selectedTier =
    PACKAGE_TIERS.find((t) => t.id === selectedTierId) || PACKAGE_TIERS[1];

  const oneTimeAddons = OPTIONAL_ADDONS.filter(
    (a) => selectedAddons.includes(a.id) && !a.isAnnual
  ).reduce((s, a) => s + a.price, 0);

  const annualAddons = OPTIONAL_ADDONS.filter(
    (a) => selectedAddons.includes(a.id) && a.isAnnual
  ).reduce((s, a) => s + a.price, 0);

  const totalOneTime = selectedTier.price + oneTimeAddons;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const formatEGP = (amount: number) =>
    `${amount.toLocaleString('en-US')} ${isAr ? 'ج.م' : 'EGP'}`;

  const modules: {
    tab: DemoTab;
    icon: React.ReactNode;
    title: { ar: string; en: string };
    desc: { ar: string; en: string };
  }[] = [
    {
      tab: 'patients',
      icon: <HeartPulse className="h-5 w-5" />,
      title: { ar: 'خريطة الأسنان وملف المريض', en: 'FDI Odontogram & Patient EMR' },
      desc: {
        ar: 'مخطط تفاعلي كامل للأسنان بنظام FDI مع تحديد الأسطح، تنبيهات التاريخ المرضي، وخطة العلاج والأقساط.',
        en: 'Interactive 32-tooth FDI odontogram with surface tagging, medical alerts, and live installment tracking.',
      },
    },
    {
      tab: 'appointments',
      icon: <Calendar className="h-5 w-5" />,
      title: { ar: 'جدول الكراسي والمواعيد', en: 'Multi-Chair Schedule' },
      desc: {
        ar: 'تنظيم مواعيد العيادة حسب الكرسي والطبيب مع مؤشر وصول شغل المعمل وتذكيرات الواتساب.',
        en: 'Clean chair-by-chair daily schedule with lab arrival indicators and direct WhatsApp reminders.',
      },
    },
    {
      tab: 'labs',
      icon: <FlaskConical className="h-5 w-5" />,
      title: { ar: 'معامل التركيبات وحساباتها', en: 'Dental Labs & Payables' },
      desc: {
        ar: 'متابعة كل تركيبة من الإرسال للبروفة للاستلام برقم السِنّة والـ Shade مع كشف حساب لكل معمل.',
        en: 'Track every crown and veneer from Sent to Try-In and Ready alongside each lab payable ledger.',
      },
    },
    {
      tab: 'inventory',
      icon: <Package className="h-5 w-5" />,
      title: { ar: 'المخزن وتنبيهات الصلاحية', en: 'Inventory & Expiry Alerts' },
      desc: {
        ar: 'أذون صرف للعيادة وتوريد من الموردين مع تنبيه تلقائي قبل نفاذ الخامات أو انتهاء الصلاحية.',
        en: 'Chair withdrawals and restocks with automated low-stock thresholds and expiry warnings.',
      },
    },
    {
      tab: 'finance',
      icon: <Wallet className="h-5 w-5" />,
      title: { ar: 'الخزنة ونسب الأطباء', en: 'Cash Drawer & Doctor Splits' },
      desc: {
        ar: 'تقفيل يومي (كاش / إنستاباي / فيزا) وحساب تلقائي لمستحقات كل طبيب بعد خصم المعمل.',
        en: 'Daily Cash, InstaPay & Card reconciliation with automated net-after-lab doctor commissions.',
      },
    },
    {
      tab: 'dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
      title: { ar: 'لوحة متابعة المالك', en: 'Owner Overview' },
      desc: {
        ar: 'ملخص فوري للإيرادات، المتبقيات عند المرضى، قائمة اليوم، والتنبيهات العاجلة من أي جهاز.',
        en: 'Instant visibility into revenue, receivables, daily queue, and urgent alerts from any device.',
      },
    },
  ];

  const buildSummaryText = () => {
    const addonNames = OPTIONAL_ADDONS.filter((a) =>
      selectedAddons.includes(a.id)
    )
      .map(
        (a) =>
          `- ${a.name[lang]} (${formatEGP(a.price)}${
            a.isAnnual ? (isAr ? '/سنة' : '/yr') : ''
          })`
      )
      .join('\n');

    if (isAr) {
      return `ملخص العرض — ${BRAND_CONFIG.systemName.ar}\nالباقة: ${selectedTier.name.ar} (${formatEGP(
        selectedTier.price
      )})\n${
        addonNames ? `الإضافات:\n${addonNames}\n` : ''
      }إجمالي التأسيس: ${formatEGP(totalOneTime)}${
        annualAddons > 0 ? `\nاستضافة ودعم سنوي: ${formatEGP(annualAddons)}/سنة` : ''
      }`;
    }
    return `Proposal Summary — ${BRAND_CONFIG.systemName.en}\nPackage: ${selectedTier.name.en} (${formatEGP(
      selectedTier.price
    )})\n${
      addonNames ? `Add-ons:\n${addonNames}\n` : ''
    }Total One-Time: ${formatEGP(totalOneTime)}${
      annualAddons > 0 ? `\nAnnual Hosting & Support: ${formatEGP(annualAddons)}/yr` : ''
    }`;
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#F5F7FB] pb-24">
      {/* CLEAN SPACIOUS HERO */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-slate-600">
            <span>{BRAND_CONFIG.preparedFor[lang]}</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-extrabold leading-[1.3] tracking-tight text-slate-900 sm:text-5xl">
            {isAr
              ? 'نظام إدارة عيادة أسنان مملوك بالكامل للعيادة، ببساطة ووضوح.'
              : 'A calm, fully owned dental clinic management system built for your team.'}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {isAr
              ? 'كل ما تحتاجه عيادة الأسنان في مكان واحد: جدول الكراسي، خريطة الأسنان التفاعلية، الأقساط والدفعات، معامل التركيبات، المخزن بالصلاحية، وحساب نسب الأطباء — بدون اشتراكات سنوية متزايدة.'
              : 'Everything a modern dental clinic needs in one clear workspace: chair scheduling, FDI tooth charting, installment billing, lab tracking, expiry inventory, and doctor commissions — with full data ownership.'}
          </p>

          <div className="no-print mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => onLaunchDemo('dashboard')}
              className="inline-flex items-center gap-2.5 rounded-xl bg-blue-600 px-7 py-3.5 text-base font-bold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700"
            >
              <span>{isAr ? 'فتح معاينة النظام' : 'Explore Live System'}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-bold text-slate-800 transition hover:bg-slate-50"
            >
              <span>{isAr ? 'الباقات والأسعار' : 'Packages & Pricing'}</span>
            </a>
          </div>

          {/* Spacious Metrics Strip */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-slate-100 pt-8">
            <div>
              <div className="tabular-nums text-2xl font-extrabold text-slate-900 sm:text-3xl">
                25k – 60k
              </div>
              <div className="mt-1 text-sm text-slate-500">
                {isAr ? 'ج.م — امتلاك دائم' : 'EGP — one-time ownership'}
              </div>
            </div>
            <div>
              <div className="tabular-nums text-2xl font-extrabold text-slate-900 sm:text-3xl">
                3 – 6 {isAr ? 'شهور' : 'mos'}
              </div>
              <div className="mt-1 text-sm text-slate-500">
                {isAr ? 'التنفيذ والتدريب' : 'Delivery & staff training'}
              </div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                AR / EN
              </div>
              <div className="mt-1 text-sm text-slate-500">
                {isAr ? 'تبديل فوري للغة' : 'Full bilingual interface'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES GRID */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-blue-600">
            {isAr ? 'وحدات النظام' : 'Core Modules'}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {isAr
              ? 'مصمم على واقع شغل عيادات الأسنان اليومي'
              : 'Designed around real daily dental clinic workflows'}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div
              key={m.tab}
              className="card-surface flex flex-col justify-between p-6 transition hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  {m.icon}
                </div>
                <h3 className="mt-5 text-base font-extrabold text-slate-900">
                  {m.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {m.desc[lang]}
                </p>
              </div>

              <button
                onClick={() => onLaunchDemo(m.tab)}
                className="no-print mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                <span>{isAr ? 'معاينة الشاشة' : 'View Screen'}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* MARKET COMPARISON & 3-YEAR CALCULATOR */}
      <section className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-blue-600">
              {isAr ? 'مقارنة السوق المصري' : 'Market Comparison'}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {isAr
                ? 'ليه الامتلاك الدائم أوفر من الاشتراكات الجاهزة؟'
                : 'Why one-time ownership beats recurring SaaS fees'}
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[700px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? 'المعيار' : 'Criteria'}
                  </th>
                  <th className="bg-blue-50/70 px-5 py-4 text-start font-extrabold text-blue-700">
                    {isAr ? 'النظام المقترح (تملك دائم)' : 'Our Custom System'}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr
                      ? 'برامج محلية (Dentolize / ثنايا)'
                      : 'Local SaaS (Dentolize / Thanaya)'}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr
                      ? 'برامج عالمية (DodoDentist)'
                      : 'Global USD SaaS (DodoDentist)'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MARKET_COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-5 py-4 font-bold text-slate-900">
                      {row.criterion[lang]}
                    </td>
                    <td className="bg-blue-50/35 px-5 py-4 font-bold text-slate-900">
                      {row.custom[lang]}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {row.localSaas[lang]}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {row.globalSaas[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Spacious ROI Calculator */}
          <div className="mt-10 grid items-center gap-8 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-lg font-extrabold text-slate-900">
                {isAr
                  ? 'حاسبة التكلفة والتوفير على 3 سنوات'
                  : '3-Year Cost & ROI Estimator'}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {isAr
                  ? 'عدّل حجم العيادة لمقارنة التكلفة التراكمية.'
                  : 'Adjust clinic size to compare 3-year total cost.'}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      {isAr ? 'عدد الأطباء' : 'Doctors'}
                    </span>
                    <span className="tabular-nums font-extrabold text-blue-600">
                      {doctorsCount}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={8}
                    value={doctorsCount}
                    onChange={(e) => setDoctorsCount(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-blue-600"
                  />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      {isAr ? 'عدد الفروع' : 'Branches'}
                    </span>
                    <span className="tabular-nums font-extrabold text-blue-600">
                      {branchesCount}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    value={branchesCount}
                    onChange={(e) => setBranchesCount(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-blue-600"
                  />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      {isAr ? 'مواعيد منقذة شهرياً بواتساب' : 'No-shows prevented / mo'}
                    </span>
                    <span className="tabular-nums font-extrabold text-blue-600">
                      {noShowsSaved}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={20}
                    value={noShowsSaved}
                    onChange={(e) => setNoShowsSaved(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="card-surface p-5">
                <div className="text-sm font-semibold text-slate-500">
                  {isAr ? 'باقة Pro (مرة واحدة)' : 'Custom Pro (One-Time)'}
                </div>
                <div className="tabular-nums mt-2 text-2xl font-extrabold text-blue-600">
                  {formatEGP(BRAND_CONFIG.pricing.pro)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {isAr ? 'ملكية كاملة بدون اشتراك سنوي' : 'Full ownership, zero seat fees'}
                </div>
              </div>

              <div className="card-surface p-5">
                <div className="text-sm font-semibold text-slate-500">
                  {isAr ? 'اشتراك محلي (3 سنوات)' : 'Local SaaS (3 Years)'}
                </div>
                <div className="tabular-nums mt-2 text-2xl font-extrabold text-slate-900">
                  {formatEGP(localSaas3Year)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {isAr ? 'يستمر الدفع سنوياً' : 'Recurring indefinitely'}
                </div>
              </div>

              <div className="card-surface p-5">
                <div className="text-sm font-semibold text-slate-500">
                  {isAr ? 'اشتراك عالمي بالدولار (3 سنوات)' : 'Global USD SaaS (3 Years)'}
                </div>
                <div className="tabular-nums mt-2 text-2xl font-extrabold text-slate-900">
                  {formatEGP(usdSaas3Year)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {isAr ? 'متأثر بسعر الصرف' : 'Exposed to USD rate'}
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900 p-5 text-white">
                <div className="text-sm font-semibold text-slate-300">
                  {isAr ? 'إيراد سنوي مسترد من تقليل الغياب' : 'Recovered Annual Revenue'}
                </div>
                <div className="tabular-nums mt-2 text-2xl font-extrabold text-white">
                  +{formatEGP(recoveredYearly)}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {isAr ? 'بمتوسط 1,200 ج.م للزيارة' : 'At 1,200 EGP average visit'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING TIERS */}
      <section id="packages" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-blue-600">
            {isAr ? 'الباقات والأسعار' : 'Pricing & Packages'}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {isAr ? 'اختر الباقة المناسبة لحجم العيادة' : 'Choose the right tier for your clinic'}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PACKAGE_TIERS.map((tier) => {
            const selected = tier.id === selectedTierId;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedTierId(tier.id)}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-7 transition ${
                  selected
                    ? 'border-blue-600 ring-2 ring-blue-600/15 shadow-md'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">
                      {tier.bestFor[lang]}
                    </span>
                    {tier.popular && (
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                        {isAr ? 'الأكثر طلباً' : 'Recommended'}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                    {tier.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500">
                    {tier.tagline[lang]}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2 border-y border-slate-100 py-5">
                    <span className="tabular-nums text-4xl font-extrabold text-slate-900">
                      {tier.price.toLocaleString('en-US')}
                    </span>
                    <span className="text-sm font-bold text-slate-500">
                      {isAr ? 'ج.م — دفعة واحدة' : 'EGP — one-time'}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((f, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{f[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`no-print mt-8 w-full rounded-xl py-3 text-sm font-bold transition ${
                    selected
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  {selected
                    ? isAr
                      ? 'الباقة المختارة'
                      : 'Selected Package'
                    : isAr
                    ? 'اختيار الباقة'
                    : 'Select Package'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Add-ons + Summary */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="card-surface p-7 lg:col-span-7">
            <h3 className="text-base font-extrabold text-slate-900">
              {isAr ? 'إضافات اختيارية' : 'Optional Add-ons'}
            </h3>
            <div className="mt-5 divide-y divide-slate-100">
              {OPTIONAL_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className="flex cursor-pointer items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-start gap-3.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-1 h-4 w-4 rounded accent-blue-600"
                      />
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {addon.name[lang]}
                        </div>
                        <div className="mt-0.5 text-xs leading-6 text-slate-500">
                          {addon.desc[lang]}
                        </div>
                      </div>
                    </div>
                    <div className="tabular-nums shrink-0 text-end text-sm font-extrabold text-slate-900">
                      +{formatEGP(addon.price)}
                      {addon.isAnnual && (
                        <div className="text-xs font-medium text-slate-500">
                          {isAr ? 'سنوياً' : '/ year'}
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="card-surface flex flex-col justify-between p-7 lg:col-span-5">
            <div>
              <div className="text-xs font-bold text-slate-400">
                {isAr ? 'ملخص العرض المختار' : 'Selected Proposal Summary'}
              </div>
              <div className="mt-1.5 text-lg font-extrabold text-slate-900">
                {selectedTier.name[lang]}
              </div>

              <div className="mt-5 space-y-3 border-y border-slate-100 py-5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>{isAr ? 'الباقة الأساسية' : 'Base Package'}</span>
                  <span className="tabular-nums font-bold text-slate-900">
                    {formatEGP(selectedTier.price)}
                  </span>
                </div>
                {oneTimeAddons > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>{isAr ? 'إضافات مرة واحدة' : 'One-Time Add-ons'}</span>
                    <span className="tabular-nums font-bold text-slate-900">
                      {formatEGP(oneTimeAddons)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-2 text-base font-extrabold text-slate-900">
                  <span>{isAr ? 'إجمالي التأسيس' : 'Total One-Time'}</span>
                  <span className="tabular-nums text-blue-600">
                    {formatEGP(totalOneTime)}
                  </span>
                </div>
                {annualAddons > 0 && (
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{isAr ? 'استضافة ودعم سنوي' : 'Annual Hosting & Support'}</span>
                    <span className="tabular-nums font-bold text-slate-700">
                      {formatEGP(annualAddons)} / {isAr ? 'سنة' : 'yr'}
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                {isAr
                  ? 'خطة الدفع: 40% تعاقد • 30% نسخة تجريبية • 30% عند الإطلاق والتدريب. يشمل 3 شهور دعم مجاني.'
                  : 'Milestones: 40% kickoff • 30% staging • 30% launch & training. Includes 3 months free support.'}
              </p>
            </div>

            <div className="no-print mt-6 flex gap-2.5">
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  buildSummaryText()
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{isAr ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
              </a>
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                <Copy className="h-4 w-4" />
                <span>{copied ? (isAr ? 'تم' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <ShieldCheck className="h-5 w-5 text-blue-600" />
            <span>
              {isAr
                ? 'ملكية 100% لبيانات العيادة • نسخ احتياطي يومي • تدريب كامل للفريق'
                : '100% Data Ownership • Daily Backups • Full Team Training'}
            </span>
          </div>
          <span>{BRAND_CONFIG.clinicName[lang]}</span>
        </div>
      </section>
    </div>
  );
};
