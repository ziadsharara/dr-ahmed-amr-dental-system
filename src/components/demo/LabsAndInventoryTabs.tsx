import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  FlaskConical,
  LayoutGrid,
  List,
  Plus,
  X,
} from 'lucide-react';
import {
  InventoryItem,
  LabOrder,
  LabStatus,
  Lang,
  Patient,
} from '../../types/dental';

// ==================== LABS TAB ====================
interface LabsTabProps {
  lang: Lang;
  labOrders: LabOrder[];
  patients: Patient[];
  onAdvanceLabStatus: (orderId: string) => void;
  onPayLabOrder: (orderId: string, amount: number) => void;
  onAddLabOrder: (order: Omit<LabOrder, 'id'>) => void;
}

export const LabsTab: React.FC<LabsTabProps> = ({
  lang,
  labOrders,
  patients,
  onAdvanceLabStatus,
  onPayLabOrder,
  onAddLabOrder,
}) => {
  const isAr = lang === 'ar';
  const [viewMode, setViewMode] = useState<'kanban' | 'ledger'>('kanban');
  const [showAdd, setShowAdd] = useState(false);

  const [patientId, setPatientId] = useState(patients[0]?.id || 'pat-1');
  const [labName, setLabName] = useState('معمل رويال زيركون');
  const [workType, setWorkType] = useState('طربوش زيركون ألماني');
  const [toothNumber, setToothNumber] = useState(14);
  const [shade, setShade] = useState('A2');
  const [cost, setCost] = useState(1350);
  const [dueDate, setDueDate] = useState('2026-12-27');

  const formatEGP = (v: number) =>
    `${v.toLocaleString('en-US')} ${isAr ? 'ج.م' : 'EGP'}`;

  const columns: {
    status: LabStatus;
    ar: string;
    en: string;
    dot: string;
    nextAr: string;
    nextEn: string;
  }[] = [
    {
      status: 'sent',
      ar: 'أُرسل للمعمل',
      en: 'Sent to Lab',
      dot: 'bg-slate-400',
      nextAr: 'نقل للبروفة',
      nextEn: 'Move to Try-In',
    },
    {
      status: 'try_in',
      ar: 'مرحلة البروفة',
      en: 'Try-In',
      dot: 'bg-amber-500',
      nextAr: 'تأكيد الوصول',
      nextEn: 'Mark Ready',
    },
    {
      status: 'ready',
      ar: 'جاهز بالعيادة',
      en: 'Ready in Clinic',
      dot: 'bg-blue-600',
      nextAr: 'تسليم للمريض',
      nextEn: 'Deliver',
    },
    {
      status: 'delivered',
      ar: 'تم التسليم',
      en: 'Delivered',
      dot: 'bg-emerald-500',
      nextAr: '',
      nextEn: '',
    },
  ];

  const labSummaries = Object.values(
    labOrders.reduce<
      Record<
        string,
        { nameAr: string; nameEn: string; total: number; paid: number; count: number }
      >
    >((acc, o) => {
      const key = o.labNameEn;
      if (!acc[key]) {
        acc[key] = {
          nameAr: o.labNameAr,
          nameEn: o.labNameEn,
          total: 0,
          paid: 0,
          count: 0,
        };
      }
      acc[key].total += o.cost;
      acc[key].paid += o.paid;
      acc[key].count += 1;
      return acc;
    }, {})
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLabOrder({
      patientId,
      labNameAr: labName,
      labNameEn: labName,
      workTypeAr: workType,
      workTypeEn: workType,
      toothNumber: Number(toothNumber) || 11,
      shade,
      cost: Number(cost) || 0,
      paid: 0,
      sentDate: '2026-12-23',
      dueDate,
      status: 'sent',
    });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-extrabold text-slate-900">
            {isAr ? 'معامل التركيبات' : 'Dental Labs'}
          </h2>
          <div className="flex items-center rounded-xl bg-white p-1 border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-bold ${
                viewMode === 'kanban'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{isAr ? 'لوحة المراحل' : 'Board'}</span>
            </button>
            <button
              onClick={() => setViewMode('ledger')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-bold ${
                viewMode === 'ledger'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>{isAr ? 'حسابات المعامل' : 'Accounts'}</span>
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>{isAr ? 'طلب معمل جديد' : 'New Lab Order'}</span>
        </button>
      </div>

      {viewMode === 'kanban' ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {columns.map((col) => {
            const items = labOrders.filter((o) => o.status === col.status);
            return (
              <div
                key={col.status}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-slate-100/60 p-3.5"
              >
                <div className="mb-3 flex items-center justify-between px-1.5">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-800">
                    <span className={`h-2.5 w-2.5 rounded-full ${col.dot}`} />
                    <span>{col[lang]}</span>
                  </div>
                  <span className="tabular-nums rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-slate-500">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {items.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 py-8 text-center text-xs text-slate-400">
                      {isAr ? 'لا توجد حالات' : 'No cases'}
                    </div>
                  ) : (
                    items.map((order) => {
                      const pat = patients.find((p) => p.id === order.patientId);
                      const rem = Math.max(0, order.cost - order.paid);
                      return (
                        <div
                          key={order.id}
                          className="card-surface p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-extrabold text-slate-900">
                              {pat ? (isAr ? pat.nameAr : pat.nameEn) : '—'}
                            </span>
                            <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">
                              #{order.toothNumber} • {order.shade}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-700">
                              {isAr ? order.workTypeAr : order.workTypeEn}
                            </div>
                            <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                              <span>{isAr ? order.labNameAr : order.labNameEn}</span>
                              <span className="tabular-nums">{order.dueDate}</span>
                            </div>
                          </div>

                          <div className="border-t border-slate-100 pt-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="tabular-nums font-bold text-slate-800">
                                {formatEGP(order.cost)}
                              </span>
                              {rem > 0 ? (
                                <span className="tabular-nums font-bold text-red-600">
                                  {isAr ? 'متبقي:' : 'Owed:'} {rem.toLocaleString('en-US')}
                                </span>
                              ) : (
                                <span className="font-bold text-emerald-600">
                                  {isAr ? 'مسدد' : 'Paid'}
                                </span>
                              )}
                            </div>

                            <div className="mt-3 flex gap-2">
                              {col.status !== 'delivered' && (
                                <button
                                  onClick={() => onAdvanceLabStatus(order.id)}
                                  className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-bold text-white hover:bg-slate-800"
                                >
                                  {isAr ? col.nextAr : col.nextEn}
                                </button>
                              )}
                              {rem > 0 && (
                                <button
                                  onClick={() => onPayLabOrder(order.id, rem)}
                                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                >
                                  {isAr ? 'سداد' : 'Pay'}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {labSummaries.map((lab) => {
            const rem = Math.max(0, lab.total - lab.paid);
            return (
              <div key={lab.nameEn} className="card-surface p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <FlaskConical className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-slate-900">
                      {isAr ? lab.nameAr : lab.nameEn}
                    </div>
                    <div className="text-xs text-slate-500">
                      {lab.count} {isAr ? 'حالات مسجلة' : 'recorded cases'}
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-sm">
                  <div>
                    <div className="text-xs text-slate-500">{isAr ? 'الإجمالي' : 'Billed'}</div>
                    <div className="tabular-nums mt-0.5 font-extrabold text-slate-900">
                      {formatEGP(lab.total)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{isAr ? 'المدفوع' : 'Paid'}</div>
                    <div className="tabular-nums mt-0.5 font-extrabold text-emerald-600">
                      {formatEGP(lab.paid)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{isAr ? 'المتبقي' : 'Owed'}</div>
                    <div className="tabular-nums mt-0.5 font-extrabold text-red-600">
                      {formatEGP(rem)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? 'تسجيل حالة معمل جديدة' : 'New Lab Case'}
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
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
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
                    {isAr ? 'المعمل' : 'Lab'}
                  </label>
                  <input
                    required
                    value={labName}
                    onChange={(e) => setLabName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'التركيبة' : 'Work Type'}
                  </label>
                  <input
                    required
                    value={workType}
                    onChange={(e) => setWorkType(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'السِنّة' : 'Tooth'}
                  </label>
                  <input
                    type="number"
                    value={toothNumber}
                    onChange={(e) => setToothNumber(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'اللون' : 'Shade'}
                  </label>
                  <input
                    value={shade}
                    onChange={(e) => setShade(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {isAr ? 'التكلفة' : 'Cost'}
                  </label>
                  <input
                    type="number"
                    value={cost}
                    onChange={(e) => setCost(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">
                  {isAr ? 'تاريخ الاستلام' : 'Due Date'}
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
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
                {isAr ? 'حفظ الطلب' : 'Create Order'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// ==================== INVENTORY TAB ====================
interface InventoryTabProps {
  lang: Lang;
  inventory: InventoryItem[];
  onAdjustStock: (itemId: string, delta: number) => void;
  onAddInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
}

export const InventoryTab: React.FC<InventoryTabProps> = ({
  lang,
  inventory,
  onAdjustStock,
  onAddInventoryItem,
}) => {
  const isAr = lang === 'ar';
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('خامات حشو');
  const [qty, setQty] = useState(10);
  const [minStock, setMinStock] = useState(3);
  const [cost, setCost] = useState(500);
  const [expiry, setExpiry] = useState('2028-06-01');

  const formatEGP = (v: number) =>
    `${v.toLocaleString('en-US')} ${isAr ? 'ج.م' : 'EGP'}`;

  const isExpiringSoon = (expiryDate: string) => {
    const exp = new Date(expiryDate).getTime();
    const now = new Date('2026-12-23').getTime();
    return (exp - now) / (1000 * 60 * 60 * 24) <= 45;
  };

  const lowCount = inventory.filter((i) => i.quantity <= i.minStock).length;
  const expiringCount = inventory.filter((i) => isExpiringSoon(i.expiryDate)).length;
  const totalValue = inventory.reduce((s, i) => s + i.quantity * i.unitCost, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddInventoryItem({
      nameAr: name.trim(),
      nameEn: name.trim(),
      categoryAr: category,
      categoryEn: category,
      unitAr: 'علبة',
      unitEn: 'Unit',
      quantity: Number(qty) || 1,
      minStock: Number(minStock) || 2,
      unitCost: Number(cost) || 0,
      expiryDate: expiry,
      supplierAr: 'مورد مستلزمات طبية',
      supplierEn: 'Dental Supply Depot',
    });
    setName('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="card-surface p-6">
          <div className="text-sm font-semibold text-slate-500">
            {isAr ? 'قيمة المخزون الحالي' : 'Inventory Value'}
          </div>
          <div className="tabular-nums mt-2 text-2xl font-extrabold text-slate-900">
            {formatEGP(totalValue)}
          </div>
        </div>
        <div className="card-surface p-6">
          <div className="text-sm font-semibold text-slate-500">
            {isAr ? 'نواقص المخزون' : 'Low Stock Items'}
          </div>
          <div className="tabular-nums mt-2 text-2xl font-extrabold text-amber-600">
            {lowCount}
          </div>
        </div>
        <div className="card-surface p-6">
          <div className="text-sm font-semibold text-slate-500">
            {isAr ? 'صلاحية قريبة (< 45 يوم)' : 'Expiring Soon (< 45d)'}
          </div>
          <div className="tabular-nums mt-2 text-2xl font-extrabold text-red-600">
            {expiringCount}
          </div>
        </div>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <h3 className="text-base font-extrabold text-slate-900">
            {isAr ? 'المخزن والخامات الطبية' : 'Dental Supplies & Stock'}
          </h3>
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>{isAr ? 'إضافة صنف' : 'Add Supply'}</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-start text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs text-slate-500">
                <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الصنف / المورد' : 'Item & Supplier'}</th>
                <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الرصيد' : 'Stock'}</th>
                <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الصلاحية' : 'Expiry'}</th>
                <th className="px-6 py-3.5 text-start font-bold">{isAr ? 'الحالة' : 'Status'}</th>
                <th className="px-6 py-3.5 text-end font-bold">{isAr ? 'حركة المخزن' : 'Adjustment'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory.map((item) => {
                const isLow = item.quantity <= item.minStock;
                const expSoon = isExpiringSoon(item.expiryDate);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">
                        {isAr ? item.nameAr : item.nameEn}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {isAr ? item.categoryAr : item.categoryEn} •{' '}
                        {isAr ? item.supplierAr : item.supplierEn}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="tabular-nums text-base font-extrabold text-slate-900">
                        {item.quantity}
                      </span>{' '}
                      <span className="text-xs text-slate-500">
                        {isAr ? item.unitAr : item.unitEn}
                      </span>
                    </td>
                    <td className="tabular-nums px-6 py-4 font-semibold text-slate-700">
                      {item.expiryDate}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {isLow && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {isAr ? 'نقص' : 'Low'}
                          </span>
                        )}
                        {expSoon && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {isAr ? 'صلاحية قريبة' : 'Expiring'}
                          </span>
                        )}
                        {!isLow && !expSoon && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                            {isAr ? 'متوفر' : 'Healthy'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-end">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => onAdjustStock(item.id, -1)}
                          disabled={item.quantity === 0}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                        >
                          <ArrowUp className="h-3.5 w-3.5 text-red-500" />
                          <span>{isAr ? 'صرف -1' : 'Use -1'}</span>
                        </button>
                        <button
                          onClick={() => onAdjustStock(item.id, 1)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <ArrowDown className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{isAr ? 'توريد +1' : 'Add +1'}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? 'إضافة صنف للمخزن' : 'Add Supply Item'}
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
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isAr ? 'اسم الصنف' : 'Item name'}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                />
                <input
                  type="date"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                />
                <input
                  type="number"
                  value={minStock}
                  onChange={(e) => setMinStock(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                />
                <input
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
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
                {isAr ? 'حفظ' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
