import React from 'react';
import { Globe, Printer } from 'lucide-react';
import { AppView, Lang } from '../types/dental';
import { BRAND_CONFIG } from '../config/brand';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  activeView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  activeView,
  onChangeView,
}) => {
  const isAr = lang === 'ar';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <button
          onClick={() => onChangeView('showcase')}
          className="flex items-center gap-3 text-start"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M7 3C4.5 3 3 5.2 3 8c0 3 1.5 5 2 8 .4 2.5 1.3 5 2.5 5 1.1 0 1.7-1.7 2.5-3.5.5-1.1 1.5-1.5 2-1.5s1.5.4 2 1.5c.8 1.8 1.4 3.5 2.5 3.5 1.2 0 2.1-2.5 2.5-5 .5-3 2-5 2-8 0-2.8-1.5-5-4-5-1.8 0-3.1.9-5 .9S8.8 3 7 3Z" />
            </svg>
          </div>
          <div className="text-start">
            <span className="block text-base font-extrabold leading-tight tracking-tight text-slate-900">
              {BRAND_CONFIG.clinicName[lang]}
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:block">
              {BRAND_CONFIG.systemName[lang]} • {isAr ? 'نظام إدارة العيادة' : 'Clinic Management OS'}
            </span>
          </div>
        </button>

        {/* Center Switch */}
        <div className="flex items-center rounded-xl bg-slate-100 p-1">
          <button
            onClick={() => onChangeView('showcase')}
            className={`rounded-lg px-4 py-1.5 text-sm font-bold transition ${
              activeView === 'showcase'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {isAr ? 'العرض والباقات' : 'Proposal'}
          </button>
          <button
            onClick={() => onChangeView('demo')}
            className={`rounded-lg px-4 py-1.5 text-sm font-bold transition ${
              activeView === 'demo'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {isAr ? 'معاينة النظام' : 'Live System'}
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {activeView === 'showcase' && (
            <button
              onClick={() => window.print()}
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 md:flex"
            >
              <Printer className="h-4 w-4 text-slate-500" />
              <span>{isAr ? 'طباعة' : 'Print'}</span>
            </button>
          )}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
          >
            <Globe className="h-4 w-4 text-blue-600" />
            <span>{isAr ? 'English' : 'العربية'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
