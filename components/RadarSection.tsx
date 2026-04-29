import SectionTag from "./SectionTag";

const matrixCells = [
  { title: "Alto impacto + Baixo esforço", text: "Encaminhar para teste imediato. Maior retorno com menor investimento.", priority: true },
  { title: "Alto impacto + Alto esforço", text: "Guardar como projeto futuro. Planejar com mais recursos e tempo.", priority: false },
  { title: "Baixo impacto + Baixo esforço", text: "Executar se houver capacidade disponível. Ganhos pontuais.", priority: false },
  { title: "Baixo impacto + Alto esforço", text: "Não priorizar no momento. Custo não justifica o retorno esperado.", priority: false, dim: true },
];

const radarCards = [
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9B71E8" strokeWidth={2}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>, label: "Banco de Dores" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2DDBB4" strokeWidth={2}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>, label: "Banco de Soluções" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5BA4F5" strokeWidth={2}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, label: "Teste Piloto" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E88FD0" strokeWidth={2}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>, label: "Aprendizados para cogestão" },
];

export default function RadarSection() {
  return (
    <section id="radar" style={{ position: "relative", padding: "100px 5vw", background: "var(--navy)", overflow: "hidden" }}>
      <div className="blob blob-violet" style={{ width: 600, height: 600, top: -100, left: -200 } as React.CSSProperties} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Radar EJUDI de Inovação</SectionTag>
        <h2 className="section-title reveal">O evento gera um banco real de oportunidades</h2>
        <p className="section-sub reveal reveal-delay-1">
          O Radar EJUDI transforma as dores e soluções do evento em insumos visuais para decisão, priorização e continuidade. Ele garante que as ideias não terminem apenas com aplausos.
        </p>

        <div className="reveal reveal-delay-1" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gridTemplateRows: "1fr auto", gap: 12, maxWidth: 700, margin: "0 auto 56px" }}>
          <div style={{ gridRow: 1, gridColumn: 1, display: "flex", alignItems: "center", justifyContent: "center", writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted2)", padding: "0 8px" }}>← Impacto →</div>
          <div style={{ gridRow: 1, gridColumn: 2, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 12 }}>
            {matrixCells.map((c) => (
              <div key={c.title} className={`matrix-cell${c.priority ? " priority" : ""}${c.dim ? " dim" : ""}`}>
                {c.priority && <span className="priority-glow">Priorizar</span>}
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <div style={{ gridRow: 2, gridColumn: 2, display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted2)", padding: "4px 8px" }}>
            <span>← Baixo esforço</span><span>Alto esforço →</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="radar-cards-grid">
          {radarCards.map((c) => (
            <div key={c.label} className="radar-card">
              <span style={{ fontSize: 24, marginBottom: 10, display: "block" }}>{c.icon}</span>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: "var(--off-white)", lineHeight: 1.4 }}>{c.label}</h4>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .matrix-cell { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px 24px; transition: transform 0.25s, box-shadow 0.25s; cursor: default; min-height: 140px; position: relative; overflow: hidden; }
        .matrix-cell:hover { transform: scale(1.03); }
        .matrix-cell.priority { border-color: rgba(45,219,180,0.45); background: rgba(45,219,180,0.06); }
        .matrix-cell.priority:hover { box-shadow: 0 0 40px rgba(45,219,180,0.2); }
        .matrix-cell.dim { opacity: 0.6; }
        .matrix-cell h4 { font-family: var(--font-display); font-size: 14px; font-weight: 700; color: var(--off-white); margin-bottom: 6px; }
        .matrix-cell p { font-size: 13px; color: var(--muted); line-height: 1.55; }
        .priority-glow { position: absolute; top: 12px; right: 12px; background: rgba(45,219,180,0.2); color: var(--mint); font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 50px; border: 1px solid rgba(45,219,180,0.3); }
        .radar-card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 24px 20px; text-align: center; transition: transform 0.2s, border-color 0.2s; }
        .radar-card:hover { transform: translateY(-4px); border-color: rgba(108,63,197,0.4); }
        @media (max-width: 768px) { .radar-cards-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </section>
  );
}
