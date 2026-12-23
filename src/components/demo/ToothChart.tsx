import React from 'react';
import { Lang, ToothCondition, ToothRecord } from '../../types/dental';

export type ToothSurface = 'O' | 'M' | 'D' | 'B' | 'L';

interface ToothChartProps {
  lang: Lang;
  teeth: Record<number, ToothRecord>;
  selectedTooth: number | null;
  filterCondition: ToothCondition | 'all';
  onFilterChange: (filter: ToothCondition | 'all') => void;
  onSelectTooth: (toothNumber: number) => void;
}

const UPPER_RIGHT = [18, 17, 16, 15, 14, 13, 12, 11];
const UPPER_LEFT = [21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_RIGHT = [48, 47, 46, 45, 44, 43, 42, 41];
const LOWER_LEFT = [31, 32, 33, 34, 35, 36, 37, 38];

export const CONDITION_META: Record<
  ToothCondition,
  {
    ar: string;
    en: string;
    fill: string;
    stroke: string;
    dot: string;
    pill: string;
  }
> = {
  healthy: {
    ar: 'سليمة',
    en: 'Healthy',
    fill: '#ffffff',
    stroke: '#cbd5e1',
    dot: 'bg-slate-300',
    pill: 'bg-slate-100 text-slate-600',
  },
  caries: {
    ar: 'تسوس',
    en: 'Caries',
    fill: '#fef2f2',
    stroke: '#ef4444',
    dot: 'bg-red-500',
    pill: 'bg-red-50 text-red-700',
  },
  filling: {
    ar: 'حشو تجميلي',
    en: 'Composite',
    fill: '#eff6ff',
    stroke: '#2563eb',
    dot: 'bg-blue-600',
    pill: 'bg-blue-50 text-blue-700',
  },
  root_canal: {
    ar: 'علاج جذور',
    en: 'Root Canal',
    fill: '#f5f3ff',
    stroke: '#7c3aed',
    dot: 'bg-violet-600',
    pill: 'bg-violet-50 text-violet-700',
  },
  crown: {
    ar: 'تركيبة / طربوش',
    en: 'Crown',
    fill: '#ecfeff',
    stroke: '#0891b2',
    dot: 'bg-cyan-600',
    pill: 'bg-cyan-50 text-cyan-800',
  },
  implant: {
    ar: 'زراعة',
    en: 'Implant',
    fill: '#ecfdf5',
    stroke: '#059669',
    dot: 'bg-emerald-600',
    pill: 'bg-emerald-50 text-emerald-700',
  },
  missing: {
    ar: 'مفقودة',
    en: 'Missing',
    fill: '#f1f5f9',
    stroke: '#cbd5e1',
    dot: 'bg-slate-400',
    pill: 'bg-slate-100 text-slate-500',
  },
};

const ToothGraphic: React.FC<{
  toothNumber: number;
  condition: ToothCondition;
  isUpper: boolean;
}> = ({ toothNumber, condition, isUpper }) => {
  const unit = toothNumber % 10;
  const isMolar = unit >= 6;
  const isPremolar = unit === 4 || unit === 5;
  const meta = CONDITION_META[condition];
  const isMissing = condition === 'missing';

  return (
    <svg
      viewBox="0 0 36 48"
      className={`h-12 w-9 transition-transform group-hover:scale-105 ${
        isUpper ? '' : 'rotate-180'
      }`}
    >
      {isMolar ? (
        <path
          d="M6 22C4.5 15.5 5 8.5 9 6C12 4.2 15 6 18 6C21 6 24 4.2 27 6C31 8.5 31.5 15.5 30 22C29 28.5 28 39 25 42.5C23 44.5 21 37 18 34C15 37 13 44.5 11 42.5C8 39 7 28.5 6 22Z"
          fill={meta.fill}
          stroke={meta.stroke}
          strokeWidth="1.7"
          strokeDasharray={isMissing ? '3 3' : undefined}
          opacity={isMissing ? 0.45 : 1}
        />
      ) : isPremolar ? (
        <path
          d="M9 21C7.5 15 8.5 8 12.5 6C15.2 4.5 20.8 4.5 23.5 6C27.5 8 28.5 15 27 21C25.5 28 24.5 39 21.5 42.5C19.5 44 18 37.5 18 35.5C18 37.5 16.5 44 14.5 42.5C11.5 39 10.5 28 9 21Z"
          fill={meta.fill}
          stroke={meta.stroke}
          strokeWidth="1.7"
          strokeDasharray={isMissing ? '3 3' : undefined}
          opacity={isMissing ? 0.45 : 1}
        />
      ) : (
        <path
          d="M10 20C9 14 10 7.5 14 5.5C16.5 4.2 19.5 4.2 22 5.5C26 7.5 27 14 26 20C24.5 28.5 22 40 18 43.5C14 40 11.5 28.5 10 20Z"
          fill={meta.fill}
          stroke={meta.stroke}
          strokeWidth="1.7"
          strokeDasharray={isMissing ? '3 3' : undefined}
          opacity={isMissing ? 0.45 : 1}
        />
      )}

      {condition === 'root_canal' && (
        <path
          d="M15 16L14 36M21 16L22 36"
          stroke="#7c3aed"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {condition === 'implant' && (
        <g stroke="#059669" strokeWidth="1.7" strokeLinecap="round">
          <line x1="14" y1="27" x2="22" y2="27" />
          <line x1="14" y1="31.5" x2="22" y2="31.5" />
          <line x1="15" y1="36" x2="21" y2="36" />
        </g>
      )}
      {condition === 'caries' && (
        <circle cx="18" cy="13.5" r="3.5" fill="#ef4444" opacity="0.85" />
      )}
      {condition === 'filling' && (
        <rect x="13" y="10" width="10" height="6.5" rx="3" fill="#2563eb" opacity="0.75" />
      )}
      {condition === 'missing' && (
        <path
          d="M12 12L24 24M24 12L12 24"
          stroke="#94a3b8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export const ToothChart: React.FC<ToothChartProps> = ({
  lang,
  teeth,
  selectedTooth,
  filterCondition,
  onFilterChange,
  onSelectTooth,
}) => {
  const isAr = lang === 'ar';

  const renderArch = (
    rightQuad: number[],
    leftQuad: number[],
    isUpper: boolean
  ) => (
    <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
      <div className="flex items-center gap-1.5">
        {rightQuad.map((num) => {
          const cond: ToothCondition = teeth[num]?.condition || 'healthy';
          const selected = selectedTooth === num;
          const dimmed = filterCondition !== 'all' && cond !== filterCondition;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onSelectTooth(num)}
              className={`group flex flex-col items-center rounded-xl border px-2 py-2 transition ${
                selected
                  ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-600/15'
                  : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
              } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
              title={`#${num} — ${CONDITION_META[cond][lang]}`}
            >
              {!isUpper && (
                <span className="tabular-nums mb-1.5 text-xs font-bold text-slate-500">
                  {num}
                </span>
              )}
              <ToothGraphic toothNumber={num} condition={cond} isUpper={isUpper} />
              {isUpper && (
                <span className="tabular-nums mt-1.5 text-xs font-bold text-slate-500">
                  {num}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mx-2 h-16 w-px shrink-0 bg-slate-200" />

      <div className="flex items-center gap-1.5">
        {leftQuad.map((num) => {
          const cond: ToothCondition = teeth[num]?.condition || 'healthy';
          const selected = selectedTooth === num;
          const dimmed = filterCondition !== 'all' && cond !== filterCondition;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onSelectTooth(num)}
              className={`group flex flex-col items-center rounded-xl border px-2 py-2 transition ${
                selected
                  ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-600/15'
                  : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
              } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
              title={`#${num} — ${CONDITION_META[cond][lang]}`}
            >
              {!isUpper && (
                <span className="tabular-nums mb-1.5 text-xs font-bold text-slate-500">
                  {num}
                </span>
              )}
              <ToothGraphic toothNumber={num} condition={cond} isUpper={isUpper} />
              {isUpper && (
                <span className="tabular-nums mt-1.5 text-xs font-bold text-slate-500">
                  {num}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="card-surface p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            {isAr ? 'مخطط الأسنان التفاعلي (FDI)' : 'Interactive Dental Chart (FDI)'}
          </h3>
          <p className="mt-0.5 text-sm text-slate-500">
            {isAr
              ? 'اضغط على أي سِنّة لفتح لوحة الإجراءات وتحديث خطة العلاج'
              : 'Click any tooth to open the clinical drawer and log a procedure'}
          </p>
        </div>

        {/* Clean Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onFilterChange('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              filterCondition === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {isAr ? 'الكل' : 'All'}
          </button>
          {(
            ['caries', 'filling', 'root_canal', 'crown', 'implant'] as ToothCondition[]
          ).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onFilterChange(filterCondition === c ? 'all' : c)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                filterCondition === c
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${CONDITION_META[c].dot}`} />
              <span>{CONDITION_META[c][lang]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Width Spacious Arch (Always anatomical LTR) */}
      <div
        dir="ltr"
        className="rounded-2xl border border-slate-100 bg-[#FAFBFD] px-4 py-5"
      >
        <div className="mb-2 flex justify-between px-4 text-xs font-semibold text-slate-400">
          <span>Upper Right (Q1)</span>
          <span>Upper Left (Q2)</span>
        </div>

        {renderArch(UPPER_RIGHT, UPPER_LEFT, true)}

        <div className="my-4 border-t border-dashed border-slate-200" />

        {renderArch(LOWER_RIGHT, LOWER_LEFT, false)}

        <div className="mt-2 flex justify-between px-4 text-xs font-semibold text-slate-400">
          <span>Lower Right (Q4)</span>
          <span>Lower Left (Q3)</span>
        </div>
      </div>
    </div>
  );
};
