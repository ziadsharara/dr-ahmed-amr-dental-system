import React, { useEffect, useState } from 'react';
import { AppView, DemoTab, Lang } from './types/dental';
import { Navbar } from './components/Navbar';
import { ShowcaseView } from './components/ShowcaseView';
import { DemoAppView } from './components/DemoAppView';

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [activeView, setActiveView] = useState<AppView>('showcase');
  const [demoTab, setDemoTab] = useState<DemoTab>('patients');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleLaunchDemo = (tab?: DemoTab) => {
    if (tab) setDemoTab(tab);
    setActiveView('demo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main>
        {activeView === 'showcase' ? (
          <ShowcaseView lang={lang} onLaunchDemo={handleLaunchDemo} />
        ) : (
          <DemoAppView
            lang={lang}
            activeTab={demoTab}
            onChangeTab={setDemoTab}
          />
        )}
      </main>
    </div>
  );
}

export default App;
