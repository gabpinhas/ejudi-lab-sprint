import SectionTag from "./SectionTag";

const flow = ["Dor identificada", "Causa principal", "Público afetado", "Solução proposta", "Protótipo", "Plano de teste"];

const questions = [
  "Qual problema queremos resolver?",
  "Quem é afetado por esse problema?",
  "Por que esse problema acontece?",
  "Que solução simples podemos propor?",
  "Como essa solução funcionaria na prática?",
  "O que seria necessário para testar?",
  "Como saberemos se deu certo?",
];

export default function MethodologySection() {
  return (
    <section id="como-funciona" style={{ position: "relative", padding: "100px 5vw", background: "var(--midnight)", overflow: "hidden" }}>
      <div className="blob blob-violet" style={{ width: 500, height: 500, top: 0, right: -150 } as React.CSSProperties} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Metodologia da sprint</SectionTag>
        <h2 className="section-title reveal">Do problema ao protótipo</h2>
        <p className="section-sub reveal reveal-delay-1">Cada equipe percorre esse fluxo durante a sprint para transformar uma dor real em uma solução testável.</p>

        <div className="reveal reveal-delay-1" style={{ display: "flex", flexWrap: "wrap", gap: 0, alignItems: "center", marginBottom: 56 }}>
          {flow.map((label, i) => (
            <>
              <div key={label} className="method-card">
                <div style={{ fontSize: 11, color: "var(--violet-light)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "var(--off-white)", lineHeight: 1.3 }}>{label}</h4>
              </div>
              {i < flow.length - 1 && <span key={`arrow-${i}`} style={{ fontSize: 20, color: "var(--muted2)", padding: "0 6px", flexShrink: 0 }} className="method-arrow">→</span>}
            </>
          ))}
        </div>

        <div className="canvas-box reveal reveal-delay-2">
          <div style={{ position: "absolute", top: 20, right: 24, fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", color: "var(--muted2)" }}>CANVAS ORIENTADOR</div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "var(--off-white)", marginBottom: 24 }}>Perguntas orientadoras para cada equipe</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }} className="canvas-grid">
            {questions.map((q, i) => (
              <div key={q} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "14px 16px", borderRadius: 10, background: "var(--surface2)", border: "1px solid var(--border2)" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(108,63,197,0.25)", color: "var(--violet-light)", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .method-card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 20px 22px; flex: 1; min-width: 120px; transition: background 0.25s, border-color 0.25s, transform 0.25s; cursor: default; position: relative; overflow: hidden; }
        .method-card::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, var(--violet), var(--mint)); transform: scaleX(0); transition: transform 0.3s; transform-origin: left; }
        .method-card:hover { background: var(--surface2); transform: translateY(-4px); border-color: rgba(108,63,197,0.4); }
        .method-card:hover::after { transform: scaleX(1); }
        .canvas-box { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 36px; position: relative; overflow: hidden; }
        @media (max-width: 768px) { .method-arrow { display: none; } .method-card { min-width: 44%; } .canvas-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
