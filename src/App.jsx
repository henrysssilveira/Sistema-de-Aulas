import { useState, useEffect } from "react";
import modules from "./data/modules.json";

const colorMap = {
  "#4A90D9": { border: "#2E72B8", badge: "#1A5F9E" },
  "#5B8C5A": { border: "#3D6E3C", badge: "#2A5529" },
  "#8B6914": { border: "#6B4F0E", badge: "#4A380A" },
  "#6B3FA0": { border: "#522D80", badge: "#3A1F60" },
  "#C0392B": { border: "#962D22", badge: "#6E2019" },
  "#D35400": { border: "#A84300", badge: "#7A3000" },
  "#1A7A6E": { border: "#135E55", badge: "#0C443D" },
  "#2C6FAC": { border: "#1E5589", badge: "#133D66" },
};

export default function App() {
  const [activeModule, setActiveModule] = useState(null);
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const mod = activeModule !== null ? modules[activeModule] : null;

  return (
    <div className={`max-w-[850px] mx-auto px-6 py-12 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <header className="mb-16 border-b border-[var(--border-fine)] pb-8 animate-reveal" style={{ animationDelay: '0.1s' }}>
        <div className="flex justify-between items-baseline mb-4">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent)]">Arquivo Educacional v.26</p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">Digital Library</p>
        </div>
        <h1 className="text-5xl md:text-7xl mb-4 leading-[0.9] text-[var(--text-main)] italic">
          Privacidade <br />& <span className="text-[var(--accent)]">Segurança</span>
        </h1>
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mt-6">
          <p className="text-sm italic text-[var(--text-muted)] max-w-sm">
            Um guia analítico sobre a Lei Geral de Proteção de Dados e as virtudes da segurança cibernética.
          </p>
          <div className="flex gap-4 font-mono text-[11px] border-l border-[var(--border-fine)] pl-6">
            <div>
              <span className="block opacity-50">Volume</span>
              <span>08 Capítulos</span>
            </div>
            <div>
              <span className="block opacity-50">Tempo</span>
              <span>~100 min</span>
            </div>
          </div>
        </div>
      </header>

      {activeModule === null ? (
        <main className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 animate-reveal" style={{ animationDelay: '0.3s' }}>
          {modules.map((m, i) => (
            <button 
              key={m.id} 
              onClick={() => { setActiveModule(i); setExpandedTopic(null); window.scrollTo({top: 0, behavior: 'smooth'}); }} 
              className="group text-left cursor-pointer transition-all duration-500 hover:translate-x-2"
            >
              <div className="flex items-start gap-4 mb-3">
                <span className="font-mono text-[12px] text-[var(--accent)] border border-[var(--accent)] w-8 h-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
                  0{m.id}
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl group-hover:italic transition-all duration-300">{m.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] font-mono mt-1 uppercase tracking-tighter opacity-70">{m.subtitle}</p>
                </div>
              </div>
              <div className="pl-12">
                <div className="h-[1px] w-full bg-[var(--border-fine)] group-hover:bg-[var(--accent)] transition-colors" />
                <div className="flex justify-between mt-2 font-mono text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explorar Conteúdo</span>
                  <span>{m.duration}</span>
                </div>
              </div>
            </button>
          ))}
        </main>
      ) : (
        <section className="animate-reveal" style={{ animationDelay: '0.2s' }}>
          <button 
            onClick={() => setActiveModule(null)} 
            className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-12 hover:text-[var(--accent)] transition-colors"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> Voltar ao Sumário
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="sticky top-12">
                <span className="font-mono text-[12px] text-[var(--accent)] mb-4 block">Capítulo 0{mod.id}</span>
                <h2 className="text-5xl mb-6 italic">{mod.title}</h2>
                <div className="p-8 bg-white border border-[var(--border-fine)] relative overflow-hidden">
                  <span className="absolute top-0 right-0 p-4 font-mono text-[40px] opacity-[0.03] pointer-events-none italic">Analogy</span>
                  <p className="text-lg leading-relaxed italic text-[var(--text-muted)]">
                    &ldquo;{mod.analogy}&rdquo;
                  </p>
                </div>
                
                {mod.connector && (
                  <div className="mt-12 pt-8 border-t border-dashed border-[var(--border-fine)]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2">Transição</p>
                    <p className="text-sm italic">{mod.connector}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-8">Pontos de Estudo</h4>
              <div className="space-y-4">
                {mod.topics.map((t, i) => (
                  <div 
                    key={i} 
                    className={`border-b border-[var(--border-fine)] transition-all duration-500 ${expandedTopic === i ? 'pb-8' : 'pb-4'}`}
                  >
                    <button 
                      onClick={() => setExpandedTopic(expandedTopic === i ? null : i)} 
                      className="w-full text-left flex items-center gap-4 group"
                    >
                      <span className="text-2xl grayscale group-hover:grayscale-0 transition-all">{t.icon}</span>
                      <span className="flex-1 text-xl font-display group-hover:italic transition-all">{t.label}</span>
                      <span className={`font-mono text-xs transition-transform duration-500 ${expandedTopic === i ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    <div className={`grid transition-all duration-500 ease-[cubic-bezier(0.16, 1, 0.3, 1)] ${expandedTopic === i ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden text-[var(--text-muted)] leading-relaxed pl-10 text-sm italic">
                        {t.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 p-8 bg-[var(--accent)] text-white">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em]">Avaliação Kahoot</h4>
                  <span className="font-mono text-[10px]">{mod.kahoot.length} Questões</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {mod.kahoot.map(q => (
                    <span key={q} className="border border-white/30 px-3 py-1 font-mono text-[10px]">Q{q}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="mt-32 pt-12 border-t border-[var(--border-fine)] flex flex-col md:flex-row justify-between items-center gap-6 animate-reveal" style={{ animationDelay: '0.5s' }}>
        <p className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-40">© 2026 Sistema de Aula Interativo</p>
        <div className="flex gap-8 font-mono text-[9px] uppercase tracking-[0.3em] opacity-40">
          <a href="#" className="hover:text-[var(--accent)] transition-colors">Privacidade</a>
          <a href="#" className="hover:text-[var(--accent)] transition-colors">Termos</a>
          <a href="#" className="hover:text-[var(--accent)] transition-colors">Contato</a>
        </div>
      </footer>
    </div>
  );
}
