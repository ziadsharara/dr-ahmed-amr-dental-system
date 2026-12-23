import React, { useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  Image as ImageIcon,
  MessageSquare,
  Plus,
  Printer,
  UserPlus,
  X,
} from 'lucide-react';
import {
  Doctor,
  Lang,
  Patient,
  PaymentRecord,
  ToothCondition,
  TreatmentItem,
} from '../../types/dental';
import { PROCEDURE_CATALOG } from '../../data/demoData';
import { CONDITION_META, ToothChart, ToothSurface } from './ToothChart';
import { BRAND_CONFIG } from '../../config/brand';

interface PatientsTabProps {
  lang: Lang;
  patients: Patient[];
  doctors: Doctor[];
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onAddTreatment: (
    patientId: string,
    toothNumber: number,
    condition: ToothCondition,
    item: Omit<TreatmentItem, 'id'>
  ) => void;
  onToggleTreatmentStatus: (patientId: string, treatmentId: string) => void;
  onAddPayment: (patientId: string, payment: Omit<PaymentRecord, 'id'>) => void;
  onAddPatient: (
    nameAr: string,
    nameEn: string,
    phone: string,
    age: number,
    alertText?: string
  ) => void;
  onAddXRay: (patientId: string, titleAr: string, titleEn: string) => void;
}

export const PatientsTab: React.FC<PatientsTabProps> = ({
  lang,
  patients,
  doctors,
  selectedPatientId,
  onSelectPatient,
  onAddTreatment,
  onToggleTreatmentStatus,
  onAddPayment,
  onAddPatient,
  onAddXRay,
}) => {
  const isAr = lang === 'ar';
  const [drawerTooth, setDrawerTooth] = useState<number | null>(null);
  const [selectedSurfaces, setSelectedSurfaces] = useState<ToothSurface[]>(['O']);
  const [filterCondition, setFilterCondition] = useState<ToothCondition | 'all'>('all');
  const [subTab, setSubTab] = useState<'plan' | 'ledger' | 'imaging'>('plan');

  // Procedure Drawer form
  const [procId, setProcId] = useState(PROCEDURE_CATALOG[0].id);
  const [procDoctorId, setProcDoctorId] = useState(doctors[0]?.id || 'doc-1');
  const [procPrice, setProcPrice] = useState(PROCEDURE_CATALOG[0].defaultPrice);
  const [procLabCost, setProcLabCost] = useState(PROCEDURE_CATALOG[0].defaultLabCost);
  const [procNotes, setProcNotes] = useState('');

  // Payment form
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState<'cash' | 'instapay' | 'card'>('instapay');
  const [payNote, setPayNote] = useState('');

  // Modals
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [newPatName, setNewPatName] = useState('');
  const [newPatPhone, setNewPatPhone] = useState('');
  const [newPatAge, setNewPatAge] = useState('30');
  const [newPatAlert, setNewPatAlert] = useState('');
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  const patient =
    patients.find((p) => p.id === selectedPatientId) || patients[0];

  const totalPlan = patient.treatments.reduce((sum, t) => sum + t.price, 0);
  const totalPaid = patient.payments.reduce((sum, p) => sum + p.amount, 0);
  const balance = Math.max(0, totalPlan - totalPaid);

  const formatEGP = (v: number) =>
    `${v.toLocaleString('en-US')} ${isAr ? 'ج.م' : 'EGP'}`;

  const toggleSurface = (surface: ToothSurface) => {
    setSelectedSurfaces((prev) =>
      prev.includes(surface)
        ? prev.filter((s) => s !== surface)
        : [...prev, surface]
    );
  };

  const handleSelectCatalogProc = (id: string) => {
    setProcId(id);
    const found = PROCEDURE_CATALOG.find((x) => x.id === id);
    if (found) {
      setProcPrice(found.defaultPrice);
      setProcLabCost(found.defaultLabCost);
    }
  };

  const handleSubmitProcedure = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawerTooth) return;
    const found =
      PROCEDURE_CATALOG.find((x) => x.id === procId) || PROCEDURE_CATALOG[0];
    const surfacePrefix =
      selectedSurfaces.length > 0 ? `[${selectedSurfaces.join('')}] ` : '';

    onAddTreatment(patient.id, drawerTooth, found.targetCondition, {
      toothNumber: drawerTooth,
      procedureAr: found.ar,
      procedureEn: found.en,
      doctorId: procDoctorId,
      price: Number(procPrice) || 0,
      labCost: Number(procLabCost) || 0,
      status: 'planned',
      date: '2026-12-23',
      notes: `${surfacePrefix}${procNotes.trim()}`.trim() || undefined,
    });
    setProcNotes('');
    setDrawerTooth(null);
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(payAmount);
    if (!num || num <= 0) return;
    onAddPayment(patient.id, {
      amount: num,
      method: payMethod,
      date: '2026-12-23',
      noteAr: payNote.trim() || 'دفعة تحت حساب خطة العلاج',
      noteEn: payNote.trim() || 'Treatment plan installment',
    });
    setPayAmount('');
    setPayNote('');
  };

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatName.trim()) return;
    onAddPatient(
      newPatName.trim(),
      newPatName.trim(),
      newPatPhone.trim() || '01000000000',
      Number(newPatAge) || 30,
      newPatAlert.trim() || undefined
    );
    setNewPatName('');
    setNewPatPhone('');
    setNewPatAge('30');
    setNewPatAlert('');
    setShowAddPatient(false);
  };

  const statusMeta = (st: TreatmentItem['status']) => {
    if (st === 'completed')
      return {
        dot: 'bg-emerald-500',
        cls: 'bg-emerald-50 text-emerald-700',
        label: isAr ? 'مكتمل' : 'Completed',
      };
    if (st === 'in_progress')
      return {
        dot: 'bg-blue-600',
        cls: 'bg-blue-50 text-blue-700',
        label: isAr ? 'قيد التنفيذ' : 'In Progress',
      };
    return {
      dot: 'bg-amber-500',
      cls: 'bg-amber-50 text-amber-700',
      label: isAr ? 'مخطط' : 'Planned',
    };
  };

  const whatsappQuoteText = isAr
    ? `ملخص خطة العلاج — ${BRAND_CONFIG.clinicName.ar}\nالمريض: ${patient.nameAr}\n\n${patient.treatments
        .map(
          (t) =>
            `- سِنّة #${t.toothNumber || '-'} | ${t.procedureAr}: ${formatEGP(t.price)}`
        )
        .join('\n')}\n\nالإجمالي: ${formatEGP(totalPlan)}\nالمدفوع: ${formatEGP(
        totalPaid
      )}\nالمتبقي: ${formatEGP(balance)}`
    : `Treatment Plan Summary — ${BRAND_CONFIG.clinicName.en}\nPatient: ${patient.nameEn}\n\n${patient.treatments
        .map(
          (t) =>
            `- Tooth #${t.toothNumber || '-'} | ${t.procedureEn}: ${formatEGP(t.price)}`
        )
        .join('\n')}\n\nTotal: ${formatEGP(totalPlan)}\nPaid: ${formatEGP(
        totalPaid
      )}\nBalance Due: ${formatEGP(balance)}`;

  return (
    <div className="space-y-6">
      {/* SPACIOUS PATIENT HEADER CARD */}
      <div className="card-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          {/* Patient Identity */}
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-base font-extrabold text-blue-700">
              {(isAr ? patient.nameAr : patient.nameEn).slice(0, 2)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative inline-flex items-center">
                  <select
                    value={patient.id}
                    onChange={(e) => onSelectPatient(e.target.value)}
                    style={{ appearance: 'none', WebkitAppearance: 'none' }}
                    className="cursor-pointer rounded-lg border border-transparent bg-transparent py-0.5 pe-6 text-lg font-extrabold text-slate-900 outline-none hover:border-slate-200 hover:bg-slate-50"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {isAr ? p.nameAr : p.nameEn}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute end-1 h-4 w-4 text-slate-400" />
                </div>
                <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-500">
                  {patient.code}
                </span>
              </div>
              <div className="mt-1 text-sm text-slate-500">
                {patient.age} {isAr ? 'سنة' : 'years'} • {patient.phone}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowQuoteModal(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              <MessageSquare className="h-4 w-4 text-slate-500" />
              <span>{isAr ? 'عرض سعر واتساب' : 'WhatsApp Quote'}</span>
            </button>
            <button
              onClick={() => setShowAddPatient(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              <UserPlus className="h-4 w-4" />
              <span>{isAr ? 'مريض جديد' : 'New Patient'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Alerts + Financial Summary (Spacious & Uncluttered) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            {patient.medicalAlerts.length > 0 ? (
              patient.medicalAlerts.map((al, i) => (
                <span
                  key={i}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
                    al.severity === 'high'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  <AlertCircle className="h-4 w-4" />
                  <span>{al[lang]}</span>
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-400">
                {isAr ? 'لا توجد موانع طبية مسجلة' : 'No medical alerts recorded'}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div>
              <span className="text-slate-500">{isAr ? 'إجمالي الخطة:' : 'Plan:'} </span>
              <span className="tabular-nums font-extrabold text-slate-900">
                {formatEGP(totalPlan)}
              </span>
            </div>
            <div>
              <span className="text-slate-500">{isAr ? 'المدفوع:' : 'Paid:'} </span>
              <span className="tabular-nums font-extrabold text-emerald-600">
                {formatEGP(totalPaid)}
              </span>
            </div>
            <div>
              <span className="text-slate-500">{isAr ? 'المتبقي:' : 'Balance:'} </span>
              <span className="tabular-nums font-extrabold text-red-600">
                {formatEGP(balance)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH ODONTOGRAM (100% width — Zero Crowding!) */}
      <ToothChart
        lang={lang}
        teeth={patient.teeth}
        selectedTooth={drawerTooth}
        filterCondition={filterCondition}
        onFilterChange={setFilterCondition}
        onSelectTooth={(t) => setDrawerTooth(t)}
      />

      {/* FULL-WIDTH TABBED CLINICAL RECORDS */}
      <div className="card-surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6">
          <div className="flex items-center gap-6">
            {[
              {
                id: 'plan' as const,
                label: `${isAr ? 'خطة العلاج' : 'Treatment Plan'} (${patient.treatments.length})`,
              },
              {
                id: 'ledger' as const,
                label: `${isAr ? 'الدفعات والأقساط' : 'Installments'} (${patient.payments.length})`,
              },
              {
                id: 'imaging' as const,
                label: `${isAr ? 'الأشعة والصور' : 'X-Rays'} (${patient.xrays.length})`,
              },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id)}
                className={`border-b-2 py-4 text-sm font-bold transition ${
                  subTab === t.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {subTab === 'ledger' && (
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900"
            >
              <Printer className="h-4 w-4" />
              <span>{isAr ? 'طباعة إيصال' : 'Print Receipt'}</span>
            </button>
          )}
          {subTab === 'imaging' && (
            <button
              onClick={() =>
                onAddXRay(
                  patient.id,
                  `أشعة ذروية جديدة — سِنّة #16`,
                  `New Periapical Radiograph — #16`
                )
              }
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <ImageIcon className="h-4 w-4" />
              <span>{isAr ? '+ إرفاق أشعة' : '+ Upload X-Ray'}</span>
            </button>
          )}
        </div>

        {/* TREATMENT PLAN TABLE */}
        {subTab === 'plan' && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-start text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs text-slate-500">
                  <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'السِنّة' : 'Tooth'}</th>
                  <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الإجراء الطبي' : 'Procedure'}</th>
                  <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الطبيب' : 'Doctor'}</th>
                  <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'السعر' : 'Fee'}</th>
                  <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'الحالة' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patient.treatments.map((tr) => {
                  const doc = doctors.find((d) => d.id === tr.doctorId);
                  const st = statusMeta(tr.status);
                  return (
                    <tr key={tr.id} className="hover:bg-slate-50/60">
                      <td className="tabular-nums px-6 py-4 font-extrabold text-blue-600">
                        <span dir="ltr" className="inline-block">
                          {tr.toothNumber ? `#${tr.toothNumber}` : '—'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">
                          {isAr ? tr.procedureAr : tr.procedureEn}
                        </div>
                        {tr.notes && (
                          <div className="mt-0.5 text-xs text-slate-500">{tr.notes}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {doc ? (isAr ? doc.nameAr : doc.nameEn) : '—'}
                      </td>
                      <td className="tabular-nums px-6 py-4 text-end font-bold text-slate-900">
                        {formatEGP(tr.price)}
                      </td>
                      <td className="px-6 py-4 text-end">
                        <button
                          onClick={() => onToggleTreatmentStatus(patient.id, tr.id)}
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold transition hover:opacity-80 ${st.cls}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                          <span>{st.label}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* BILLING LEDGER */}
        {subTab === 'ledger' && (
          <div className="grid gap-6 p-6 md:grid-cols-12">
            <form
              onSubmit={handleSubmitPayment}
              className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 md:col-span-5"
            >
              <h4 className="text-sm font-extrabold text-slate-900">
                {isAr ? 'تسجيل دفعة جديدة' : 'Record New Payment'}
              </h4>
              <input
                type="number"
                required
                min={1}
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                placeholder={balance > 0 ? String(balance) : '500'}
                className="tabular-nums w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold outline-none focus:border-blue-600"
              />
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'cash', ar: 'كاش', en: 'Cash' },
                    { id: 'instapay', ar: 'إنستاباي', en: 'InstaPay' },
                    { id: 'card', ar: 'فيزا', en: 'Card' },
                  ] as const
                ).map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setPayMethod(m.id)}
                    className={`rounded-xl border py-2 text-xs font-bold ${
                      payMethod === m.id
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {m[lang]}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={payNote}
                onChange={(e) => setPayNote(e.target.value)}
                placeholder={isAr ? 'بيان الدفعة (اختياري)' : 'Payment note'}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
              >
                {isAr ? 'تأكيد التحصيل' : 'Post Payment'}
              </button>
            </form>

            <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 md:col-span-7">
              {patient.payments.map((pay) => (
                <div
                  key={pay.id}
                  className="flex items-center justify-between px-5 py-4 text-sm"
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      {isAr ? pay.noteAr : pay.noteEn}
                    </div>
                    <div className="tabular-nums mt-0.5 text-xs text-slate-500">
                      {pay.date} • <span className="uppercase">{pay.method}</span>
                    </div>
                  </div>
                  <span className="tabular-nums text-base font-extrabold text-emerald-600">
                    +{formatEGP(pay.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* IMAGING */}
        {subTab === 'imaging' && (
          <div className="p-6">
            {patient.xrays.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-sm text-slate-500">
                {isAr ? 'لا توجد أشعة مرفقة حالياً' : 'No X-rays uploaded yet'}
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-3">
                {patient.xrays.map((xr) => (
                  <div
                    key={xr.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-white"
                  >
                    <div className="relative flex h-36 items-center justify-center bg-slate-800 p-4">
                      <svg viewBox="0 0 180 70" className="h-24 w-full opacity-75" fill="none">
                        <path
                          d="M15 35 C45 10, 135 10, 165 35 C135 60, 45 60, 15 35Z"
                          stroke="#94a3b8"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                        />
                        {[35, 52, 69, 86, 103, 120, 137].map((x, idx) => (
                          <rect key={idx} x={x} y="19" width="10" height="14" rx="2.5" fill="#e2e8f0" opacity="0.35" />
                        ))}
                        {[35, 52, 69, 86, 103, 120, 137].map((x, idx) => (
                          <rect key={`b-${idx}`} x={x} y="37" width="10" height="14" rx="2.5" fill="#cbd5e1" opacity="0.3" />
                        ))}
                      </svg>
                      <span className="absolute top-3 start-3 rounded-lg bg-white/15 px-2 py-0.5 text-xs font-bold">
                        {xr.type}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-bold">
                        {isAr ? xr.titleAr : xr.titleEn}
                      </div>
                      <div className="tabular-nums mt-1 text-xs text-slate-400">{xr.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* SLIDE-OVER TOOTH ACTION DRAWER (Opens cleanly ONLY when a tooth is clicked!) */}
      {drawerTooth && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[2px]">
          <form
            onSubmit={handleSubmitProcedure}
            className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl overflow-y-auto"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {isAr ? `السِنّة رقم #${drawerTooth}` : `Tooth #${drawerTooth}`}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr ? 'الحالة الحالية:' : 'Current status:'}{' '}
                    <span className="font-bold text-slate-800">
                      {CONDITION_META[patient.teeth[drawerTooth]?.condition || 'healthy'][lang]}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  onClick={() => setDrawerTooth(null)}
                  className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Surface Tags */}
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-500">
                  {isAr ? 'تحديد الأسطح (اختياري)' : 'Surfaces (Optional)'}
                </label>
                <div className="flex gap-2">
                  {(['M', 'O', 'D', 'B', 'L'] as ToothSurface[]).map((s) => {
                    const active = selectedSurfaces.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggleSurface(s)}
                        className={`h-10 flex-1 rounded-xl border text-sm font-bold transition ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Procedure Picker */}
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-500">
                  {isAr ? 'اختر الإجراء الطبي' : 'Select Procedure'}
                </label>
                <div className="space-y-1.5">
                  {PROCEDURE_CATALOG.map((item) => {
                    const active = procId === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => handleSelectCatalogProc(item.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition ${
                          active
                            ? 'border-blue-600 bg-blue-50/70 font-bold text-slate-900'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{item[lang]}</span>
                        <span className="tabular-nums text-xs font-bold text-slate-500">
                          {formatEGP(item.defaultPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-500">
                    {isAr ? 'السعر (ج.م)' : 'Fee (EGP)'}
                  </label>
                  <input
                    type="number"
                    value={procPrice}
                    onChange={(e) => setProcPrice(Number(e.target.value))}
                    className="tabular-nums w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-500">
                    {isAr ? 'تكلفة المعمل' : 'Lab Cost'}
                  </label>
                  <input
                    type="number"
                    value={procLabCost}
                    onChange={(e) => setProcLabCost(Number(e.target.value))}
                    className="tabular-nums w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-500">
                  {isAr ? 'الطبيب المعالج' : 'Doctor'}
                </label>
                <select
                  value={procDoctorId}
                  onChange={(e) => setProcDoctorId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-blue-600"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {isAr ? d.nameAr : d.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-500">
                  {isAr ? 'ملاحظات إكلينيكية' : 'Clinical Notes'}
                </label>
                <input
                  type="text"
                  value={procNotes}
                  onChange={(e) => setProcNotes(e.target.value)}
                  placeholder={isAr ? 'مثال: لون A2، جلسة أولى' : 'e.g. Shade A2'}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setDrawerTooth(null)}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                <span>{isAr ? 'حفظ وتحديث المخطط' : 'Save to Chart'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD PATIENT MODAL */}
      {showAddPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={handleCreatePatient}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? 'تسجيل مريض جديد' : 'Register New Patient'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddPatient(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  {isAr ? 'الاسم بالكامل' : 'Full Name'}
                </label>
                <input
                  required
                  value={newPatName}
                  onChange={(e) => setNewPatName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 outline-none focus:border-blue-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'رقم الهاتف' : 'Phone'}
                  </label>
                  <input
                    required
                    value={newPatPhone}
                    onChange={(e) => setNewPatPhone(e.target.value)}
                    placeholder="010xxxxxxxx"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'السن' : 'Age'}
                  </label>
                  <input
                    type="number"
                    value={newPatAge}
                    onChange={(e) => setNewPatAge(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 outline-none focus:border-blue-600"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-red-600">
                  {isAr ? 'تنبيه طبي / تاريخ مرضي (اختياري)' : 'Medical Alert (Optional)'}
                </label>
                <input
                  value={newPatAlert}
                  onChange={(e) => setNewPatAlert(e.target.value)}
                  placeholder={isAr ? 'سكر، ضغط، حساسية بنج...' : 'Diabetes, allergies...'}
                  className="w-full rounded-xl border border-red-200 bg-red-50/40 px-3.5 py-2.5 outline-none focus:border-red-400"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowAddPatient(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white"
              >
                {isAr ? 'حفظ الملف' : 'Save Patient'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* WHATSAPP QUOTE MODAL */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? 'عرض سعر خطة العلاج — واتساب' : 'WhatsApp Treatment Quote'}
              </h3>
              <button
                onClick={() => setShowQuoteModal(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-sans text-sm leading-7 text-slate-700">
              {whatsappQuoteText}
            </pre>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                onClick={() => setShowQuoteModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
              <a
                href={`https://wa.me/2${patient.phone}?text=${encodeURIComponent(
                  whatsappQuoteText
                )}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
              >
                {isAr ? 'فتح في واتساب' : 'Open WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
