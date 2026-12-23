import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  FlaskConical,
  MessageSquare,
  Plus,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import {
  Appointment,
  AppointmentStatus,
  DemoTab,
  Doctor,
  ExpenseRecord,
  InventoryItem,
  LabOrder,
  Lang,
  Patient,
} from '../../types/dental';
import { BRAND_CONFIG } from '../../config/brand';

const APT_STATUS_META: Record<
  AppointmentStatus,
  { ar: string; en: string; dot: string; pill: string; border: string; nextAr: string; nextEn: string }
> = {
  booked: {
    ar: 'محجوز',
    en: 'Booked',
    dot: 'bg-slate-400',
    pill: 'bg-slate-100 text-slate-700',
    border: 'border-s-slate-400',
    nextAr: 'تسجيل وصول',
    nextEn: 'Check In',
  },
  arrived: {
    ar: 'في الانتظار',
    en: 'Waiting',
    dot: 'bg-amber-500',
    pill: 'bg-amber-50 text-amber-700',
    border: 'border-s-amber-500',
    nextAr: 'دخول الكرسي',
    nextEn: 'Seat Patient',
  },
  in_chair: {
    ar: 'على الكرسي',
    en: 'In Chair',
    dot: 'bg-blue-600',
    pill: 'bg-blue-50 text-blue-700',
    border: 'border-s-blue-600',
    nextAr: 'إنهاء الجلسة',
    nextEn: 'Complete',
  },
  completed: {
    ar: 'مكتمل',
    en: 'Completed',
    dot: 'bg-emerald-500',
    pill: 'bg-emerald-50 text-emerald-700',
    border: 'border-s-emerald-500',
    nextAr: '',
    nextEn: '',
  },
};

// ==================== DASHBOARD TAB (Zendenta Clean Grid) ====================
interface DashboardTabProps {
  lang: Lang;
  patients: Patient[];
  appointments: Appointment[];
  doctors: Doctor[];
  labOrders: LabOrder[];
  inventory: InventoryItem[];
  onAdvanceAppointment: (id: string) => void;
  onOpenPatient: (patientId: string) => void;
  onNavigateTab: (tab: DemoTab) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  lang,
  patients,
  appointments,
  doctors,
  labOrders,
  inventory,
  onAdvanceAppointment,
  onOpenPatient,
  onNavigateTab,
}) => {
  const isAr = lang === 'ar';
  const formatEGP = (v: number) =>
    `${v.toLocaleString('en-US')} ${isAr ? 'ج.م' : 'EGP'}`;

  const totalCollected = patients.reduce(
    (sum, p) => sum + p.payments.reduce((s, pay) => s + pay.amount, 0),
    0
  );
  const totalPlans = patients.reduce(
    (sum, p) => sum + p.treatments.reduce((s, t) => s + t.price, 0),
    0
  );
  const totalReceivables = Math.max(0, totalPlans - totalCollected);
  const readyLabs = labOrders.filter((l) => l.status === 'ready');
  const lowStock = inventory.filter((i) => i.quantity <= i.minStock);

  const weeklyBars = [
    { dayAr: 'السبت', dayEn: 'Sat', val: 8400 },
    { dayAr: 'الأحد', dayEn: 'Sun', val: 11200 },
    { dayAr: 'الاثنين', dayEn: 'Mon', val: 9600 },
    { dayAr: 'الثلاثاء', dayEn: 'Tue', val: 14500 },
    { dayAr: 'الأربعاء', dayEn: 'Wed', val: 12800 },
    { dayAr: 'الخميس', dayEn: 'Thu', val: 16200 },
  ];
  const maxBar = 18000;

  return (
    <div className="space-y-6">
      {/* 4 Clean Zendenta KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">
              {isAr ? 'إجمالي المتحصلات' : 'Collected Revenue'}
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <div className="tabular-nums mt-4 text-2xl font-extrabold text-slate-900">
            {formatEGP(totalCollected)}
          </div>
          <div className="mt-1.5 text-xs font-bold text-emerald-600">
            <span dir="ltr" className="inline-block">+14%</span>{' '}
            {isAr ? 'عن الأسبوع الماضي' : 'vs last week'}
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">
              {isAr ? 'متبقيات المرضى' : 'Patient Balances'}
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="tabular-nums mt-4 text-2xl font-extrabold text-slate-900">
            {formatEGP(totalReceivables)}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {isAr ? 'خطط علاج جارية' : 'Active treatment plans'}
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">
              {isAr ? 'مواعيد اليوم' : "Today's Visits"}
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
          <div className="tabular-nums mt-4 text-2xl font-extrabold text-slate-900">
            {appointments.length}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {appointments.filter((a) => a.status === 'completed').length}{' '}
            {isAr ? 'مكتمل حتى الآن' : 'completed today'}
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500">
              {isAr ? 'المعمل والنواقص' : 'Labs & Stock'}
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FlaskConical className="h-5 w-5" />
            </div>
          </div>
          <div className="tabular-nums mt-4 text-2xl font-extrabold text-slate-900">
            {readyLabs.length} / {lowStock.length}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {isAr ? 'جاهز من المعمل / نواقص' : 'Ready lab / Low stock'}
          </div>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Today's Queue */}
        <div className="card-surface overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h3 className="text-base font-extrabold text-slate-900">
              {isAr ? 'قائمة انتظار وكشوفات اليوم' : "Today's Queue"}
            </h3>
            <button
              onClick={() => onNavigateTab('appointments')}
              className="text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              {isAr ? 'عرض الجدول' : 'Full Schedule'}
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {appointments.map((apt) => {
              const pat = patients.find((p) => p.id === apt.patientId);
              const doc = doctors.find((d) => d.id === apt.doctorId);
              const st = APT_STATUS_META[apt.status];
              return (
                <div
                  key={apt.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50/60"
                >
                  <div className="flex items-center gap-4">
                    <span dir="ltr" className="tabular-nums inline-block rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700">
                      {apt.time}
                    </span>
                    <div>
                      <button
                        onClick={() => pat && onOpenPatient(pat.id)}
                        className="text-sm font-extrabold text-slate-900 hover:text-blue-600"
                      >
                        {pat ? (isAr ? pat.nameAr : pat.nameEn) : '—'}
                      </button>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {isAr ? apt.typeAr : apt.typeEn} •{' '}
                        {doc ? (isAr ? doc.nameAr : doc.nameEn) : ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${st.pill}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                      {st[lang]}
                    </span>
                    {apt.status !== 'completed' && (
                      <button
                        onClick={() => onAdvanceAppointment(apt.id)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        {isAr ? st.nextAr : st.nextEn}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly Chart + Alerts */}
        <div className="space-y-6 lg:col-span-5">
          <div className="card-surface p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? 'التحصيل الأسبوعي' : 'Weekly Revenue'}
              </h3>
              <span className="tabular-nums text-sm font-bold text-blue-600">
                {formatEGP(72700)}
              </span>
            </div>
            <div className="flex h-40 items-end justify-between gap-3 pt-2">
              {weeklyBars.map((bar, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                  <span className="tabular-nums text-xs font-semibold text-slate-400">
                    {(bar.val / 1000).toFixed(1)}k
                  </span>
                  <div
                    className="w-full rounded-t-xl bg-blue-600/90 transition hover:bg-blue-600"
                    style={{ height: `${Math.round((bar.val / maxBar) * 100)}px` }}
                  />
                  <span className="text-xs font-semibold text-slate-600">
                    {isAr ? bar.dayAr : bar.dayEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-6">
            <h3 className="mb-4 text-base font-extrabold text-slate-900">
              {isAr ? 'تنبيهات عاجلة' : 'Urgent Alerts'}
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => onNavigateTab('labs')}
                className="flex w-full items-start gap-3 rounded-xl bg-blue-50/70 p-3.5 text-start hover:bg-blue-50"
              >
                <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {isAr
                      ? 'طربوش زيركون #16 وصل وجاهز للبروفة'
                      : 'Zirconia Crown #16 arrived from lab'}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {isAr ? 'أحمد محمود • معمل رويال زيركون' : 'Ahmed Mahmoud • Royal Lab'}
                  </div>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('inventory')}
                className="flex w-full items-start gap-3 rounded-xl bg-red-50/70 p-3.5 text-start hover:bg-red-50"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {isAr
                      ? 'بنج أرتيكايين قرب انتهاء الصلاحية'
                      : 'Articaine Anesthetic expiring soon'}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {isAr
                      ? `ينتهي 2027-01-12 • +${lowStock.length} نواقص مخزن`
                      : `Expires 2027-01-12 • +${lowStock.length} low stock`}
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== FULL-WIDTH MULTI-CHAIR SCHEDULE + SLIDE-OVER DRAWER ====================
interface AppointmentsTabProps {
  lang: Lang;
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  labOrders: LabOrder[];
  onAdvanceAppointment: (id: string) => void;
  onAddAppointment: (apt: Omit<Appointment, 'id'>) => void;
  onOpenPatient: (patientId: string) => void;
}

const TIME_SLOTS = ['03:00 PM', '04:00 PM', '04:45 PM', '05:30 PM', '06:30 PM'];
const CHAIRS = [
  { id: 'Chair 1', ar: 'كرسي 1', en: 'Chair 1', doctorId: 'doc-1' },
  { id: 'Chair 2', ar: 'كرسي 2', en: 'Chair 2', doctorId: 'doc-2' },
  { id: 'Chair 3', ar: 'كرسي 3', en: 'Chair 3', doctorId: 'doc-3' },
];

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({
  lang,
  appointments,
  patients,
  doctors,
  labOrders,
  onAdvanceAppointment,
  onAddAppointment,
  onOpenPatient,
}) => {
  const isAr = lang === 'ar';
  const [drawerAptId, setDrawerAptId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [patId, setPatId] = useState(patients[0]?.id || 'pat-1');
  const [docId, setDocId] = useState(doctors[0]?.id || 'doc-1');
  const [chair, setChair] = useState('Chair 1');
  const [time, setTime] = useState('06:30 PM');
  const [typeText, setTypeText] = useState('كشف ومتابعة خطة علاج');

  const drawerApt = appointments.find((a) => a.id === drawerAptId) || null;
  const drawerPatient = drawerApt
    ? patients.find((p) => p.id === drawerApt.patientId)
    : null;
  const drawerDoctor = drawerApt
    ? doctors.find((d) => d.id === drawerApt.doctorId)
    : null;
  const drawerLab = drawerApt
    ? labOrders.find((l) => l.patientId === drawerApt.patientId && l.status !== 'delivered')
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAppointment({
      patientId: patId,
      doctorId: docId,
      chair,
      time,
      date: '2026-12-23',
      typeAr: typeText,
      typeEn: typeText,
      status: 'booked',
    });
    setShowAdd(false);
  };

  const waMessage =
    drawerApt && drawerPatient
      ? isAr
        ? `تذكير بموعدكم في ${BRAND_CONFIG.clinicName.ar}\nالاسم: ${drawerPatient.nameAr}\nالتاريخ: ${drawerApt.date} — الساعة ${drawerApt.time}\nالإجراء: ${drawerApt.typeAr}`
        : `Appointment Reminder — ${BRAND_CONFIG.clinicName.en}\nPatient: ${drawerPatient.nameEn}\nDate: ${drawerApt.date} at ${drawerApt.time}\nVisit: ${drawerApt.typeEn}`
      : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            {isAr ? 'جدول الكراسي اليومي — الأربعاء 23 ديسمبر' : 'Daily Chair Schedule — Wed, Dec 23'}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {isAr
              ? 'اضغط على أي موعد لعرض التفاصيل أو أي خانة فاضية لحجز موعد جديد'
              : 'Click any appointment to manage check-in, or click an open slot to book'}
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>{isAr ? 'حجز موعد جديد' : 'New Appointment'}</span>
        </button>
      </div>

      {/* FULL-WIDTH SPACIOUS CHAIR MATRIX */}
      <div className="card-surface overflow-x-auto">
        <div className="min-w-[780px]">
          <div className="grid grid-cols-[100px_1fr_1fr_1fr] border-b border-slate-100 bg-slate-50/80 text-sm">
            <div className="border-e border-slate-100 px-4 py-4 text-xs font-bold text-slate-400">
              {isAr ? 'الوقت' : 'TIME'}
            </div>
            {CHAIRS.map((c) => {
              const doc = doctors.find((d) => d.id === c.doctorId);
              return (
                <div
                  key={c.id}
                  className="border-e border-slate-100 px-5 py-3.5 last:border-e-0"
                >
                  <div className="font-extrabold text-slate-900">
                    {isAr ? c.ar : c.en}
                  </div>
                  <div className="text-xs text-slate-500">
                    {doc ? (isAr ? doc.nameAr : doc.nameEn) : ''}
                  </div>
                </div>
              );
            })}
          </div>

          {TIME_SLOTS.map((slot) => (
            <div
              key={slot}
              className="grid grid-cols-[100px_1fr_1fr_1fr] border-b border-slate-100 last:border-b-0"
            >
              <div className="tabular-nums border-e border-slate-100 bg-slate-50/40 px-4 py-5 text-xs font-bold text-slate-500">
                <span dir="ltr" className="inline-block">
                  {slot}
                </span>
              </div>

              {CHAIRS.map((c) => {
                const apt = appointments.find(
                  (a) => a.chair === c.id && a.time === slot
                );
                if (!apt) {
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setChair(c.id);
                        setDocId(c.doctorId);
                        setTime(slot);
                        setShowAdd(true);
                      }}
                      className="flex min-h-[96px] items-center justify-center border-e border-slate-100 p-3 text-xs font-bold text-transparent transition hover:bg-blue-50/40 hover:text-blue-600 last:border-e-0"
                    >
                      + {isAr ? 'حجز موعد' : 'Book Slot'}
                    </button>
                  );
                }

                const pat = patients.find((p) => p.id === apt.patientId);
                const st = APT_STATUS_META[apt.status];
                const lab = labOrders.find(
                  (l) => l.patientId === apt.patientId && l.status !== 'delivered'
                );

                return (
                  <div
                    key={c.id}
                    className="border-e border-slate-100 p-2.5 last:border-e-0"
                  >
                    <button
                      type="button"
                      onClick={() => setDrawerAptId(apt.id)}
                      className={`w-full rounded-xl border border-slate-200 border-s-4 bg-white p-3.5 text-start shadow-2xs transition hover:border-blue-300 hover:shadow-sm ${st.border}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-extrabold text-slate-900">
                          {pat ? (isAr ? pat.nameAr : pat.nameEn) : '—'}
                        </span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${st.pill}`}>
                          {st[lang]}
                        </span>
                      </div>
                      <div className="mt-1 truncate text-xs text-slate-600">
                        {isAr ? apt.typeAr : apt.typeEn}
                      </div>
                      {lab && (
                        <div className="mt-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                              lab.status === 'ready'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            <FlaskConical className="h-3 w-3" />
                            {lab.status === 'ready'
                              ? isAr
                                ? 'شغل المعمل جاهز'
                                : 'Lab Ready'
                              : isAr
                              ? 'بانتظار المعمل'
                              : 'Lab Pending'}
                          </span>
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* SLIDE-OVER APPOINTMENT DRAWER */}
      {drawerApt && drawerPatient && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[2px]">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {isAr ? drawerPatient.nameAr : drawerPatient.nameEn}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {drawerPatient.code} • {drawerPatient.phone}
                  </p>
                </div>
                <button
                  onClick={() => setDrawerAptId(null)}
                  className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3 rounded-2xl bg-slate-50 p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">{isAr ? 'الوقت والكرسي' : 'Slot & Chair'}</span>
                  <span className="tabular-nums font-bold text-slate-900">
                    {drawerApt.time} • {drawerApt.chair}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{isAr ? 'الطبيب' : 'Doctor'}</span>
                  <span className="font-bold text-slate-900">
                    {drawerDoctor ? (isAr ? drawerDoctor.nameAr : drawerDoctor.nameEn) : '—'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{isAr ? 'الإجراء' : 'Visit'}</span>
                  <span className="font-bold text-slate-900">
                    {isAr ? drawerApt.typeAr : drawerApt.typeEn}
                  </span>
                </div>
              </div>

              {drawerLab && (
                <div
                  className={`rounded-2xl p-4 text-sm ${
                    drawerLab.status === 'ready'
                      ? 'bg-emerald-50 text-emerald-900'
                      : 'bg-amber-50 text-amber-900'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    <FlaskConical className="h-4 w-4" />
                    <span>
                      {drawerLab.status === 'ready'
                        ? isAr
                          ? 'شغل المعمل وصل وجاهز بالعيادة'
                          : 'Lab work arrived & verified'
                        : isAr
                        ? 'شغل المعمل لم يُستلم بعد'
                        : 'Lab work still pending'}
                    </span>
                  </div>
                  <div className="mt-1 text-xs opacity-80">
                    {isAr ? drawerLab.workTypeAr : drawerLab.workTypeEn} (#
                    {drawerLab.toothNumber} • {drawerLab.shade})
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4">
              {drawerApt.status !== 'completed' && (
                <button
                  onClick={() => onAdvanceAppointment(drawerApt.id)}
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  {isAr
                    ? APT_STATUS_META[drawerApt.status].nextAr
                    : APT_STATUS_META[drawerApt.status].nextEn}
                </button>
              )}
              <button
                onClick={() => {
                  setDrawerAptId(null);
                  onOpenPatient(drawerPatient.id);
                }}
                className="w-full rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                {isAr ? 'فتح ملف المريض وخريطة الأسنان' : 'Open Patient Chart'}
              </button>
              <a
                href={`https://wa.me/2${drawerPatient.phone}?text=${encodeURIComponent(
                  waMessage
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-3 text-sm font-bold text-slate-700 hover:bg-slate-200"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{isAr ? 'إرسال تذكير واتساب' : 'Send WhatsApp Reminder'}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* NEW APPOINTMENT MODAL */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? 'حجز موعد جديد' : 'Book Appointment'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  {isAr ? 'المريض' : 'Patient'}
                </label>
                <select
                  value={patId}
                  onChange={(e) => setPatId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-semibold"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {isAr ? p.nameAr : p.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'الكرسي' : 'Chair'}
                  </label>
                  <select
                    value={chair}
                    onChange={(e) => setChair(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                  >
                    {CHAIRS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'الوقت' : 'Time'}
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  {isAr ? 'الطبيب' : 'Doctor'}
                </label>
                <select
                  value={docId}
                  onChange={(e) => setDocId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {isAr ? d.nameAr : d.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  {isAr ? 'سبب الزيارة' : 'Visit Reason'}
                </label>
                <input
                  required
                  value={typeText}
                  onChange={(e) => setTypeText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white"
              >
                {isAr ? 'تأكيد الحجز' : 'Book'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// ==================== FINANCE TAB ====================
interface FinanceTabProps {
  lang: Lang;
  patients: Patient[];
  doctors: Doctor[];
  expenses: ExpenseRecord[];
  onUpdateDoctorRate: (doctorId: string, rate: number) => void;
  onAddExpense: (title: string, amount: number, category: string) => void;
}

export const FinanceTab: React.FC<FinanceTabProps> = ({
  lang,
  patients,
  doctors,
  expenses,
  onUpdateDoctorRate,
  onAddExpense,
}) => {
  const isAr = lang === 'ar';
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');

  const formatEGP = (v: number) =>
    `${v.toLocaleString('en-US')} ${isAr ? 'ج.م' : 'EGP'}`;

  const allPayments = patients.flatMap((p) => p.payments);
  const cashTotal = allPayments
    .filter((p) => p.method === 'cash')
    .reduce((s, p) => s + p.amount, 0);
  const instapayTotal = allPayments
    .filter((p) => p.method === 'instapay')
    .reduce((s, p) => s + p.amount, 0);
  const cardTotal = allPayments
    .filter((p) => p.method === 'card')
    .reduce((s, p) => s + p.amount, 0);
  const totalIn = cashTotal + instapayTotal + cardTotal;
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  const netDrawer = totalIn - totalExp;
  const allTreatments = patients.flatMap((p) => p.treatments);

  const handleAddExp = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(expAmount);
    if (!expTitle.trim() || !amt) return;
    onAddExpense(expTitle.trim(), amt, isAr ? 'مصروفات عيادة' : 'Clinic Expense');
    setExpTitle('');
    setExpAmount('');
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="card-surface p-5">
          <div className="text-xs font-bold text-slate-500">{isAr ? 'كاش' : 'Cash'}</div>
          <div className="tabular-nums mt-1.5 text-xl font-extrabold text-slate-900">
            {formatEGP(cashTotal)}
          </div>
        </div>
        <div className="card-surface p-5">
          <div className="text-xs font-bold text-slate-500">{isAr ? 'إنستاباي' : 'InstaPay'}</div>
          <div className="tabular-nums mt-1.5 text-xl font-extrabold text-slate-900">
            {formatEGP(instapayTotal)}
          </div>
        </div>
        <div className="card-surface p-5">
          <div className="text-xs font-bold text-slate-500">{isAr ? 'بطاقة بنكية' : 'Card'}</div>
          <div className="tabular-nums mt-1.5 text-xl font-extrabold text-slate-900">
            {formatEGP(cardTotal)}
          </div>
        </div>
        <div className="card-surface p-5">
          <div className="text-xs font-bold text-slate-500">{isAr ? 'المصروفات' : 'Expenses'}</div>
          <div className="tabular-nums mt-1.5 text-xl font-extrabold text-red-600">
            -{formatEGP(totalExp)}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900 p-5 text-white">
          <div className="text-xs font-bold text-slate-400">{isAr ? 'صافي الخزنة' : 'Net Drawer'}</div>
          <div className="tabular-nums mt-1.5 text-xl font-extrabold">
            {formatEGP(netDrawer)}
          </div>
        </div>
      </div>

      {/* Doctor Commissions */}
      <div className="card-surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
          <h3 className="text-base font-extrabold text-slate-900">
            {isAr ? 'نسب ومستحقات الأطباء' : 'Doctor Commissions'}
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            {isAr ? 'المعادلة: (إجمالي الشغل − المعمل) × النسبة%' : '(Gross − Lab) × Rate%'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-start text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs text-slate-500">
                <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الطبيب' : 'Doctor'}</th>
                <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'إجمالي الشغل' : 'Production'}</th>
                <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'خصم المعمل' : 'Lab Cost'}</th>
                <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'الصافي' : 'Net'}</th>
                <th className="px-6 py-3.5 text-center font-bold">{isAr ? 'النسبة %' : 'Rate %'}</th>
                <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'المستحق' : 'Payout'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctors.map((doc) => {
                const docTrs = allTreatments.filter((t) => t.doctorId === doc.id);
                const gross = docTrs.reduce((s, t) => s + t.price, 0);
                const labs = docTrs.reduce((s, t) => s + t.labCost, 0);
                const net = Math.max(0, gross - labs);
                const payout = Math.round((net * doc.commissionRate) / 100);
                return (
                  <tr key={doc.id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">
                        {isAr ? doc.nameAr : doc.nameEn}
                      </div>
                      <div className="text-xs text-slate-500">
                        {isAr ? doc.specialtyAr : doc.specialtyEn}
                      </div>
                    </td>
                    <td className="tabular-nums px-6 py-4 text-end font-semibold text-slate-800">
                      {formatEGP(gross)}
                    </td>
                    <td className="tabular-nums px-6 py-4 text-end text-red-600">
                      -{formatEGP(labs)}
                    </td>
                    <td className="tabular-nums px-6 py-4 text-end font-bold text-slate-900">
                      {formatEGP(net)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={doc.commissionRate}
                          onChange={(e) =>
                            onUpdateDoctorRate(doc.id, Number(e.target.value))
                          }
                          className="tabular-nums w-11 bg-transparent text-center font-extrabold text-blue-600 outline-none"
                        />
                        <span className="text-slate-400">%</span>
                      </div>
                    </td>
                    <td className="tabular-nums px-6 py-4 text-end text-base font-extrabold text-emerald-600">
                      {formatEGP(payout)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expenses */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleAddExp} className="card-surface space-y-4 p-6 lg:col-span-5">
          <h3 className="text-base font-extrabold text-slate-900">
            {isAr ? 'تسجيل مصروف يومي' : 'Record Expense'}
          </h3>
          <input
            required
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            placeholder={isAr ? 'بيان المصروف' : 'Description'}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-600"
          />
          <input
            required
            type="number"
            min={1}
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}
            placeholder={isAr ? 'المبلغ (ج.م)' : 'Amount (EGP)'}
            className="tabular-nums w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
          >
            {isAr ? 'إضافة المصروف' : 'Post Expense'}
          </button>
        </form>

        <div className="card-surface overflow-hidden lg:col-span-7">
          <div className="border-b border-slate-100 px-6 py-4 text-base font-extrabold text-slate-900">
            {isAr ? 'مصروفات اليوم' : "Today's Expenses"}
          </div>
          <div className="divide-y divide-slate-100">
            {expenses.map((ex) => (
              <div
                key={ex.id}
                className="flex items-center justify-between px-6 py-4 text-sm"
              >
                <div>
                  <div className="font-bold text-slate-900">
                    {isAr ? ex.titleAr : ex.titleEn}
                  </div>
                  <div className="text-xs text-slate-500">
                    {isAr ? ex.categoryAr : ex.categoryEn} • {ex.date}
                  </div>
                </div>
                <span className="tabular-nums font-extrabold text-red-600">
                  -{formatEGP(ex.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
