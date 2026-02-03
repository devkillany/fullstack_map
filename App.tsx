
import React, { useState, useEffect, useMemo } from 'react';
import { UI_STRINGS } from './translations';
import { INITIAL_ROADMAP_DATA } from './constants';
import { RoadmapData, Phase } from './types';
import { ProgressBar } from './components/ProgressBar';
import { CheckIcon, ChevronDown, RocketIcon, GlobeIcon, ExternalIcon } from './components/Icons';

type Lang = 'ar' | 'en';

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('roadmap_lang') as Lang) || 'ar';
  });

  const [data, setData] = useState<RoadmapData>(() => {
    const saved = localStorage.getItem('roadmap_progress_v3');
    return saved ? JSON.parse(saved) : INITIAL_ROADMAP_DATA;
  });

  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>({ p1: true });

  const t = UI_STRINGS[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('roadmap_lang', lang);
  }, [lang, isRtl]);

  useEffect(() => {
    localStorage.setItem('roadmap_progress_v3', JSON.stringify(data));
  }, [data]);

  const toggleLang = () => setLang(l => l === 'ar' ? 'en' : 'ar');

  const updateItemStatus = (
    type: 'skill' | 'project' | 'bonus' | 'portfolio',
    id: string,
    isCompleted: boolean,
    phaseId?: string,
    weekId?: string
  ) => {
    setData(prev => {
      const next = { ...prev };
      if (type === 'bonus') next.bonusSkills = next.bonusSkills.map(s => s.id === id ? { ...s, isCompleted } : s);
      else if (type === 'portfolio') next.portfolioRequirements = next.portfolioRequirements.map(s => s.id === id ? { ...s, isCompleted } : s);
      else if (phaseId && weekId) {
        next.phases = next.phases.map(p => {
          if (p.id !== phaseId) return p;
          return {
            ...p,
            weeks: p.weeks.map(w => {
              if (w.id !== weekId) return w;
              if (type === 'skill') return { ...w, skills: w.skills.map(s => s.id === id ? { ...s, isCompleted } : s) };
              return { ...w, projects: w.projects.map(prj => prj.id === id ? { ...prj, isCompleted } : prj) };
            })
          };
        });
      }
      return next;
    });
  };

  const overallProgress = useMemo(() => {
    let total = 0, done = 0;
    data.phases.forEach(p => p.weeks.forEach(w => {
      w.skills.forEach(s => { total++; if (s.isCompleted) done++; });
      w.projects.forEach(prj => { total++; if (prj.isCompleted) done++; });
    }));
    return total > 0 ? (done / total) * 100 : 0;
  }, [data]);

  const phaseProgress = (phase: Phase) => {
    let total = 0, done = 0;
    phase.weeks.forEach(w => {
      w.skills.forEach(s => { total++; if (s.isCompleted) done++; });
      w.projects.forEach(prj => { total++; if (prj.isCompleted) done++; });
    });
    return total > 0 ? (done / total) * 100 : 0;
  };

  return (
    <div className={`min-h-screen bg-[#0a0f1a] text-slate-100 pb-24 ${isRtl ? 'font-cairo' : 'font-sans'}`}>
      {/* Dynamic Navbar */}
      <nav className="sticky top-0 z-[100] glass border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <RocketIcon />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-black tracking-tight text-white block leading-none">{t.brand}</span>
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Roadmap Console</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden md:block w-48 lg:w-64">
              <ProgressBar progress={overallProgress} size="sm" color="bg-blue-500" />
            </div>
            
            <div className="h-8 w-px bg-white/10 mx-2"></div>
            
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-xs font-bold"
            >
              <GlobeIcon />
              {t.langName}
            </button>

            <a 
              href="https://devkillany.github.io/portofolio/" 
              target="_blank" 
              className="p-2 bg-blue-600/10 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
              title="Mohamed Killany Portfolio"
            >
              <ExternalIcon />
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 space-y-20">
        {/* Modern Hero Section */}
        <section className="relative p-1 px-1 rounded-[2.5rem] bg-gradient-to-br from-blue-500/20 via-transparent to-indigo-500/20">
          <div className="glass rounded-[2.4rem] p-8 sm:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-black uppercase tracking-widest">
                  Personal Training System
                </div>
                <h2 className="text-4xl sm:text-6xl font-black text-white leading-[1.1]">
                  {t.heroTitle} <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                    {lang === 'ar' ? 'بلمسات برمجية عالمية' : 'With Global Tech Touch'}
                  </span>
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                  {t.heroSub}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="https://devkillany.github.io/portofolio/" target="_blank" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all transform hover:-translate-y-1">
                    {t.ctaPortfolio1}
                  </a>
                  <a href="https://devkillany.github.io/portofolio2/" target="_blank" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-2xl transition-all">
                    {t.ctaPortfolio2}
                  </a>
                </div>
              </div>
              <div className="hidden lg:flex justify-center relative">
                 <div className="w-80 h-80 rounded-full border border-white/5 flex items-center justify-center animate-pulse">
                    <div className="w-64 h-64 rounded-full border border-blue-500/20 flex items-center justify-center">
                       <RocketIcon />
                    </div>
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                       <div className="text-5xl font-black text-white mb-2">{Math.round(overallProgress)}%</div>
                       <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">Mastery Status</div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap Roadmap */}
        <section className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/5 pb-8">
             <div>
                <h3 className="text-3xl font-black text-white mb-2">{t.roadmapTitle}</h3>
                <p className="text-slate-500 font-medium">8 Phases of Intensive Development</p>
             </div>
             <div className="flex gap-2">
                <span className="px-4 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs font-bold">2025 Edition</span>
                <span className="px-4 py-2 bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 rounded-xl text-xs font-bold">Certified Path</span>
             </div>
          </div>

          <div className="space-y-8">
            {data.phases.map((phase, idx) => (
              <div key={phase.id} className="group/phase">
                <div className={`glass rounded-3xl overflow-hidden border transition-all duration-500 ${expandedPhases[phase.id] ? 'border-blue-500/40 shadow-2xl shadow-blue-500/5' : 'border-white/5'}`}>
                   <button 
                    onClick={() => setExpandedPhases(p => ({...p, [phase.id]: !p[phase.id]}))}
                    className="w-full flex items-center justify-between p-8 hover:bg-white/[0.02] transition-colors"
                   >
                     <div className="flex items-center gap-8">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-500 ${expandedPhases[phase.id] ? 'bg-blue-600 text-white rotate-6' : 'bg-slate-800 text-slate-500'}`}>
                           0{idx+1}
                        </div>
                        <div className="text-right flex-1">
                           <h4 className="text-xl font-black text-white mb-2">{phase.title[lang]}</h4>
                           <div className="flex items-center gap-4">
                              <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-md uppercase">{phase.duration[lang]}</span>
                              <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                 <div className="h-full bg-emerald-500" style={{width: `${phaseProgress(phase)}%`}}></div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className={`transition-transform duration-500 ${expandedPhases[phase.id] ? 'rotate-180 text-blue-500' : 'text-slate-600'}`}>
                        <ChevronDown />
                     </div>
                   </button>

                   {expandedPhases[phase.id] && (
                     <div className="p-8 border-t border-white/5 bg-slate-900/30 space-y-12 animate-in fade-in slide-in-from-top-4 duration-500">
                        {phase.weeks.map(week => (
                          <div key={week.id} className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                             <div className="lg:col-span-1">
                                <h5 className="text-lg font-black text-blue-400 mb-2">{week.title[lang]}</h5>
                                <div className="text-[10px] text-slate-600 font-black uppercase tracking-widest">{lang === 'ar' ? 'منهجية الأسبوع' : 'WEEKLY FOCUS'}</div>
                             </div>
                             
                             <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div>
                                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block">{t.skillsHeader}</label>
                                  <ul className="space-y-4">
                                    {week.skills.map(skill => (
                                      <li key={skill.id} className="flex items-center gap-4 group/skill">
                                        <label className="flex items-center gap-4 cursor-pointer">
                                          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${skill.isCompleted ? 'bg-blue-600 border-blue-600' : 'border-slate-700 group-hover/skill:border-blue-500'}`}>
                                             <input 
                                                type="checkbox" 
                                                className="hidden" 
                                                checked={skill.isCompleted} 
                                                onChange={(e) => updateItemStatus('skill', skill.id, e.target.checked, phase.id, week.id)}
                                              />
                                              {skill.isCompleted && <CheckIcon />}
                                          </div>
                                          <span className={`text-sm font-bold ${skill.isCompleted ? 'text-slate-600 line-through' : 'text-slate-300'}`}>{skill.name[lang]}</span>
                                        </label>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {week.projects.length > 0 && (
                                  <div className="bg-white/5 rounded-2xl p-6 border border-white/5 relative overflow-hidden">
                                     <div className="absolute top-0 right-0 p-2 opacity-10"><RocketIcon /></div>
                                     <label className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4 block">{t.projectsHeader}</label>
                                     <div className="space-y-4">
                                        {week.projects.map(prj => (
                                          <label key={prj.id} className="flex items-center gap-4 cursor-pointer group/prj">
                                            <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${prj.isCompleted ? 'bg-emerald-600 border-emerald-600' : 'border-slate-700 group-hover/prj:border-emerald-500'}`}>
                                                <input 
                                                  type="checkbox" 
                                                  className="hidden" 
                                                  checked={prj.isCompleted} 
                                                  onChange={(e) => updateItemStatus('project', prj.id, e.target.checked, phase.id, week.id)}
                                                />
                                                <CheckIcon />
                                            </div>
                                            <span className={`font-black ${prj.isCompleted ? 'text-emerald-500/50' : 'text-white'}`}>{prj.name[lang]}</span>
                                          </label>
                                        ))}
                                     </div>
                                  </div>
                                )}
                             </div>
                          </div>
                        ))}
                     </div>
                   )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer & Credits */}
        <footer className="pt-20 border-t border-white/5">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
              <div className="lg:col-span-2 space-y-6">
                 <h4 className="text-2xl font-black text-white">{t.brand}</h4>
                 <p className="text-slate-400 max-w-md">{t.quote}</p>
                 <div className="flex gap-4">
                    <a href="https://devkillany.github.io/portofolio/" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all"><ExternalIcon /></a>
                    <a href="https://devkillany.github.io/portofolio2/" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all"><GlobeIcon /></a>
                 </div>
              </div>
              <div className="space-y-4">
                 <h5 className="font-black text-white uppercase tracking-widest text-xs">Resources</h5>
                 <ul className="space-y-2 text-sm text-slate-500">
                    <li><a href="#" className="hover:text-blue-400">Documentation</a></li>
                    <li><a href="#" className="hover:text-blue-400">API Reference</a></li>
                 </ul>
              </div>
              <div className="space-y-4">
                 <h5 className="font-black text-white uppercase tracking-widest text-xs">System Status</h5>
                 <button 
                  onClick={() => { if(confirm(lang === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?')) { setData(INITIAL_ROADMAP_DATA); localStorage.removeItem('roadmap_progress_v3'); }}}
                  className="text-red-500/50 hover:text-red-500 font-bold transition-all text-sm uppercase tracking-widest underline underline-offset-8"
                 >
                   {t.resetBtn}
                 </button>
              </div>
           </div>
           
           <div className="text-center py-8 border-t border-white/5">
              <p className="text-xs text-slate-600 font-bold uppercase tracking-widest">
                {t.developedBy} &copy; 2025
              </p>
           </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
