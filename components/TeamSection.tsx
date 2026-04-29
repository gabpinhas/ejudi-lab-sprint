import SectionTag from "./SectionTag";

const team = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9B71E8" strokeWidth={2}><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>,
    title: "Coordenação Geral",
    desc: "Visão macro do evento, tomada de decisão e alinhamento entre as frentes.",
    delay: "",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2DDBB4" strokeWidth={2}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    title: "Conteúdo e Metodologia",
    desc: "Canvas, roteiro, critérios de avaliação e condução das dinâmicas.",
    delay: "reveal-delay-1",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5BA4F5" strokeWidth={2}><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>,
    title: "Comunicação e Engajamento",
    desc: "Convites, lembretes, materiais de divulgação interna e geração de expectativa.",
    delay: "reveal-delay-2",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E88FD0" strokeWidth={2}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    title: "Logística e Experiência",
    desc: "Sala, materiais físicos, ambientação, alimentação e fluxo do evento.",
    delay: "reveal-delay-3",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FAC775" strokeWidth={2}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    title: "Tecnologia e Dados",
    desc: "Formulários, ferramentas de colaboração, gravação e Radar de Inovação.",
    delay: "reveal-delay-4",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9B71E8" strokeWidth={2}><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
    title: "Pós-evento",
    desc: "Relatório final, encaminhamento das soluções, registro do legado e aprendizados.",
    delay: "reveal-delay-5",
  },
];

export default function TeamSection() {
  return (
    <section id="equipe" style={{ position: "relative", padding: "100px 5vw", background: "var(--navy)", overflow: "hidden" }}>
      <div
        className="blob blob-magenta"
        style={{ width: 400, height: 400, bottom: -50, right: -100, position: "absolute", borderRadius: "50%", filter: "blur(80px)", background: "rgba(192,63,160,0.12)", zIndex: 0, pointerEvents: "none" }}
      />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Equipe e responsabilidades</SectionTag>
        <h2 className="section-title reveal">Quem faz acontecer</h2>
        <p className="section-sub reveal reveal-delay-1">
          A Diretoria de Inovação divide a organização em frentes para garantir execução com foco e clareza.
        </p>
        <div className="team-grid">
          {team.map((t) => (
            <div key={t.title} className={`team-card reveal ${t.delay}`}>
              <div className="team-icon">{t.icon}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .team-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px 24px; transition: transform 0.2s, border-color 0.2s; }
        .team-card:hover { transform: translateY(-4px); border-color: rgba(108,63,197,0.4); }
        .team-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: rgba(108,63,197,0.15); margin-bottom: 16px; }
        .team-card h3 { font-family: var(--font-display); font-size: 15px; font-weight: 700; color: var(--off-white); margin-bottom: 6px; }
        .team-card p { font-size: 13px; color: var(--muted); line-height: 1.6; }
        @media (max-width: 768px) { .team-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .team-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
