import React, { useState } from 'react';
import {
  Calendar,
  Check,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Package,
  RotateCcw,
  Search,
  Wallet,
} from 'lucide-react';
import {
  Appointment,
  AppointmentStatus,
  DemoTab,
  Doctor,
  ExpenseRecord,
  InventoryItem,
  LabOrder,
  LabStatus,
  Lang,
  Patient,
  PaymentRecord,
  ToothCondition,
  TreatmentItem,
} from '../types/dental';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_DOCTORS,
  INITIAL_EXPENSES,
  INITIAL_INVENTORY,
  INITIAL_LAB_ORDERS,
  INITIAL_PATIENTS,
} from '../data/demoData';
import { BRAND_CONFIG } from '../config/brand';
import { PatientsTab } from './demo/PatientsTab';
import { InventoryTab, LabsTab } from './demo/LabsAndInventoryTabs';
import {
  AppointmentsTab,
  DashboardTab,
  FinanceTab,
} from './demo/DashboardAppointmentsFinance';

interface DemoAppViewProps {
  lang: Lang;
  activeTab: DemoTab;
  onChangeTab: (tab: DemoTab) => void;
}

export const DemoAppView: React.FC<DemoAppViewProps> = ({
  lang,
  activeTab,
  onChangeTab,
}) => {
  const isAr = lang === 'ar';

  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    INITIAL_PATIENTS[0].id
  );
  const [appointments, setAppointments] =
    useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [labOrders, setLabOrders] = useState<LabOrder[]>(INITIAL_LAB_ORDERS);
  const [inventory, setInventory] =
    useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(INITIAL_EXPENSES);
  const [quickSearch, setQuickSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msgAr: string, msgEn: string) => {
    setToast(isAr ? msgAr : msgEn);
    setTimeout(() => setToast(null), 2600);
  };

  const handleResetDemo = () => {
    setPatients(INITIAL_PATIENTS);
    setSelectedPatientId(INITIAL_PATIENTS[0].id);
    setAppointments(INITIAL_APPOINTMENTS);
    setDoctors(INITIAL_DOCTORS);
    setLabOrders(INITIAL_LAB_ORDERS);
    setInventory(INITIAL_INVENTORY);
    setExpenses(INITIAL_EXPENSES);
    showToast('تمت إعادة ضبط البيانات', 'Demo data reset');
  };

  const handleAddTreatment = (
    patientId: string,
    toothNumber: number,
    condition: ToothCondition,
    item: Omit<TreatmentItem, 'id'>
  ) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id !== patientId
          ? p
          : {
              ...p,
              teeth: {
                ...p.teeth,
                [toothNumber]: {
                  toothNumber,
                  condition,
                  notes:
                    item.notes || (isAr ? item.procedureAr : item.procedureEn),
                },
              },
              treatments: [
                ...p.treatments,
                { ...item, id: `tr-${Date.now()}` },
              ],
            }
      )
    );
    showToast(
      `تم تسجيل الإجراء على السِنّة #${toothNumber}`,
      `Procedure added to tooth #${toothNumber}`
    );
  };

  const handleToggleTreatmentStatus = (
    patientId: string,
    treatmentId: string
  ) => {
    const nextMap: Record<TreatmentItem['status'], TreatmentItem['status']> = {
      planned: 'in_progress',
      in_progress: 'completed',
      completed: 'planned',
    };
    setPatients((prev) =>
      prev.map((p) =>
        p.id !== patientId
          ? p
          : {
              ...p,
              treatments: p.treatments.map((t) =>
                t.id === treatmentId ? { ...t, status: nextMap[t.status] } : t
              ),
            }
      )
    );
    showToast('تم تحديث حالة الإجراء', 'Procedure status updated');
  };

  const handleAddPayment = (
    patientId: string,
    payment: Omit<PaymentRecord, 'id'>
  ) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id !== patientId
          ? p
          : {
              ...p,
              payments: [
                ...p.payments,
                { ...payment, id: `pay-${Date.now()}` },
              ],
            }
      )
    );
    showToast('تم تحصيل الدفعة وتحديث الرصيد', 'Payment recorded');
  };

  const handleAddPatient = (
    nameAr: string,
    nameEn: string,
    phone: string,
    age: number,
    alertText?: string
  ) => {
    const newId = `pat-${Date.now()}`;
    const newPat: Patient = {
      id: newId,
      code: `DF-${1046 + patients.length}`,
      nameAr,
      nameEn,
      phone,
      age,
      gender: 'male',
      medicalAlerts: alertText
        ? [{ ar: alertText, en: alertText, severity: 'high' }]
        : [],
      teeth: {},
      treatments: [],
      payments: [],
      xrays: [],
    };
    setPatients((prev) => [newPat, ...prev]);
    setSelectedPatientId(newId);
    showToast('تم إنشاء ملف المريض', 'Patient created');
  };

  const handleAddXRay = (
    patientId: string,
    titleAr: string,
    titleEn: string
  ) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id !== patientId
          ? p
          : {
              ...p,
              xrays: [
                {
                  id: `xr-${Date.now()}`,
                  titleAr,
                  titleEn,
                  type: 'Periapical',
                  date: '2026-12-23',
                },
                ...p.xrays,
              ],
            }
      )
    );
    showToast('تم إرفاق الأشعة بالملف', 'X-Ray uploaded');
  };

  const handleAdvanceAppointment = (id: string) => {
    const order: AppointmentStatus[] = [
      'booked',
      'arrived',
      'in_chair',
      'completed',
    ];
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const idx = order.indexOf(a.status);
        return { ...a, status: order[Math.min(idx + 1, order.length - 1)] };
      })
    );
    showToast('تم تحديث حالة الموعد', 'Appointment status updated');
  };

  const handleAddAppointment = (apt: Omit<Appointment, 'id'>) => {
    setAppointments((prev) => [...prev, { ...apt, id: `apt-${Date.now()}` }]);
    showToast('تم حجز الموعد', 'Appointment booked');
  };

  const handleAdvanceLabStatus = (orderId: string) => {
    const flow: LabStatus[] = ['sent', 'try_in', 'ready', 'delivered'];
    setLabOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = flow.indexOf(o.status);
        return { ...o, status: flow[Math.min(idx + 1, flow.length - 1)] };
      })
    );
    showToast('تم تحديث مرحلة المعمل', 'Lab stage updated');
  };

  const handlePayLabOrder = (orderId: string, amount: number) => {
    setLabOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, paid: o.paid + amount } : o
      )
    );
    showToast('تم سداد حساب المعمل', 'Lab payment posted');
  };

  const handleAddLabOrder = (order: Omit<LabOrder, 'id'>) => {
    setLabOrders((prev) => [{ ...order, id: `lab-${Date.now()}` }, ...prev]);
    showToast('تم تسجيل طلب المعمل', 'Lab order added');
  };

  const handleAdjustStock = (itemId: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      )
    );
    showToast(
      delta > 0 ? 'تم تسجيل التوريد' : 'تم تسجيل إذن الصرف',
      delta > 0 ? 'Restocked' : 'Withdrawn'
    );
  };

  const handleAddInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
    setInventory((prev) => [{ ...item, id: `inv-${Date.now()}` }, ...prev]);
    showToast('تمت إضافة الصنف', 'Item added');
  };

  const handleUpdateDoctorRate = (doctorId: string, rate: number) => {
    const safe = Math.max(0, Math.min(100, rate));
    setDoctors((prev) =>
      prev.map((d) => (d.id === doctorId ? { ...d, commissionRate: safe } : d))
    );
  };

  const handleAddExpense = (title: string, amount: number, category: string) => {
    setExpenses((prev) => [
      {
        id: `exp-${Date.now()}`,
        titleAr: title,
        titleEn: title,
        amount,
        categoryAr: category,
        categoryEn: category,
        date: '2026-12-23',
      },
      ...prev,
    ]);
    showToast('تم تسجيل المصروف', 'Expense added');
  };

  const quickSearchMatches =
    quickSearch.trim().length > 0
      ? patients.filter(
          (p) =>
            p.nameAr.includes(quickSearch) ||
            p.nameEn.toLowerCase().includes(quickSearch.toLowerCase()) ||
            p.code.toLowerCase().includes(quickSearch.toLowerCase()) ||
            p.phone.includes(quickSearch)
        )
      : [];

  const navItems: {
    id: DemoTab;
    icon: React.ReactNode;
    ar: string;
    en: string;
    badge?: number;
  }[] = [
    {
      id: 'dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
      ar: 'لوحة المتابعة',
      en: 'Dashboard',
    },
    {
      id: 'appointments',
      icon: <Calendar className="h-5 w-5" />,
      ar: 'جدول المواعيد',
      en: 'Schedule',
      badge: appointments.filter((a) => a.status !== 'completed').length,
    },
    {
      id: 'patients',
      icon: <HeartPulse className="h-5 w-5" />,
      ar: 'المرضى والمخطط',
      en: 'Patients & Chart',
    },
    {
      id: 'labs',
      icon: <FlaskConical className="h-5 w-5" />,
      ar: 'معامل التركيبات',
      en: 'Dental Labs',
      badge: labOrders.filter((l) => l.status === 'ready').length,
    },
    {
      id: 'inventory',
      icon: <Package className="h-5 w-5" />,
      ar: 'المخزن والخامات',
      en: 'Inventory',
      badge: inventory.filter((i) => i.quantity <= i.minStock).length,
    },
    {
      id: 'finance',
      icon: <Wallet className="h-5 w-5" />,
      ar: 'الخزنة والأرباح',
      en: 'Finance & Profit',
    },
  ];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px]">
      {/* SPACIOUS ZENDENTA SIDEBAR */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-e border-slate-200/80 bg-white p-5 lg:flex">
        <div className="space-y-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={active ? 'text-blue-600' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{isAr ? item.ar : item.en}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`tabular-nums rounded-full px-2 py-0.5 text-xs font-bold ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-slate-900">
                {BRAND_CONFIG.doctorName[lang]}
              </div>
              <div className="text-xs text-slate-500">
                {BRAND_CONFIG.address[lang]}
              </div>
            </div>
            <button
              onClick={handleResetDemo}
              title={isAr ? 'إعادة ضبط البيانات' : 'Reset Data'}
              className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* WORKSPACE CANVAS */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Top Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 bg-white px-6 py-3.5">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute top-2.5 start-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder={
                isAr ? 'ابحث عن مريض بالاسم أو الكود...' : 'Search patient by name or ID...'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 ps-10 pe-4 text-sm outline-none focus:border-blue-600 focus:bg-white"
            />
            {quickSearchMatches.length > 0 && (
              <div className="absolute inset-x-0 top-12 z-40 rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl">
                {quickSearchMatches.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPatientId(p.id);
                      onChangeTab('patients');
                      setQuickSearch('');
                    }}
                    className="flex w-full items-center justify-between px-4 py-2 text-sm hover:bg-slate-50"
                  >
                    <span className="font-bold text-slate-900">
                      {isAr ? p.nameAr : p.nameEn}
                    </span>
                    <span className="text-xs text-slate-400">{p.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="text-sm font-semibold text-slate-500">
            {isAr ? 'الأربعاء، 23 ديسمبر 2026' : 'Wednesday, Dec 23, 2026'}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-5 py-2.5 lg:hidden">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-bold ${
                  active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {item.icon}
                <span>{isAr ? item.ar : item.en}</span>
              </button>
            );
          })}
        </div>

        {/* Generous Content Padding */}
        <div className="flex-1 p-6 sm:p-8">
          {activeTab === 'dashboard' && (
            <DashboardTab
              lang={lang}
              patients={patients}
              appointments={appointments}
              doctors={doctors}
              labOrders={labOrders}
              inventory={inventory}
              onAdvanceAppointment={handleAdvanceAppointment}
              onOpenPatient={(patId) => {
                setSelectedPatientId(patId);
                onChangeTab('patients');
              }}
              onNavigateTab={onChangeTab}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsTab
              lang={lang}
              appointments={appointments}
              patients={patients}
              doctors={doctors}
              labOrders={labOrders}
              onAdvanceAppointment={handleAdvanceAppointment}
              onAddAppointment={handleAddAppointment}
              onOpenPatient={(patId) => {
                setSelectedPatientId(patId);
                onChangeTab('patients');
              }}
            />
          )}

          {activeTab === 'patients' && (
            <PatientsTab
              lang={lang}
              patients={patients}
              doctors={doctors}
              selectedPatientId={selectedPatientId}
              onSelectPatient={setSelectedPatientId}
              onAddTreatment={handleAddTreatment}
              onToggleTreatmentStatus={handleToggleTreatmentStatus}
              onAddPayment={handleAddPayment}
              onAddPatient={handleAddPatient}
              onAddXRay={handleAddXRay}
            />
          )}

          {activeTab === 'labs' && (
            <LabsTab
              lang={lang}
              labOrders={labOrders}
              patients={patients}
              onAdvanceLabStatus={handleAdvanceLabStatus}
              onPayLabOrder={handlePayLabOrder}
              onAddLabOrder={handleAddLabOrder}
            />
          )}

          {activeTab === 'inventory' && (
            <InventoryTab
              lang={lang}
              inventory={inventory}
              onAdjustStock={handleAdjustStock}
              onAddInventoryItem={handleAddInventoryItem}
            />
          )}

          {activeTab === 'finance' && (
            <FinanceTab
              lang={lang}
              patients={patients}
              doctors={doctors}
              expenses={expenses}
              onUpdateDoctorRate={handleUpdateDoctorRate}
              onAddExpense={handleAddExpense}
            />
          )}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-xl">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};
