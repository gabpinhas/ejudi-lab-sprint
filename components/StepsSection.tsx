import SectionTag from "./SectionTag";

const steps = [
  { num: "01", title: "Diagnóstico", text: "Antes do evento, os membros enviam dores internas por formulário. Qualquer membro pode contribuir com o mapeamento." },
  { num: "02", title: "Organização", text: "A Diretoria de Inovação agrupa os problemas em eixos como comunicação, gestão de projetos, experiência do membro e gestão do conhecimento." },
  { num: "03", title: "Sprint", text: "No dia do evento, os participantes formam equipes mistas e escolhem uma dor para trabalhar em conjunto durante a noite." },
  { num: "04", title: "Protótipo", text: "Cada equipe transforma a dor em uma proposta simples, clara e com plano de teste. O objetivo é viabilidade, não perfeição." },
  { num: "05", title: "Continuidade", text: "As soluções são avaliadas por critérios de impacto e esforço. Pelo menos uma segue para teste piloto real dentro da EJUDI." },
];

export default function StepsSection() {
  return (
    <section id="metodologia" style={{ position: "relative", padding: "100px 5vw", background: "var(--navy)", overflow: "hidden" }}>
      <div className="blob blob-mint" style={{ width: 400, height: 400, bottom: -50, left: -100 } as React.CSSProperties} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Como funciona</SectionTag>
        <h2 className="section-title reveal">Uma jornada em 5 etapas</h2>
        <p className="section-sub reveal reveal-delay-1">Do diagnóstico coletivo à entrega de soluções concretas. Veja como o Lab Sprint se desdobra no tempo.</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative", maxWidth: 800, margin: "0 auto" }}>
          <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg, var(--violet) 0%, var(--mint) 100%)", borderRadius: 2 }} />
          {steps.map((s, i) => (
            <div key={s.num} className={`step-item reveal reveal-delay-${i}`} style={{ display: "flex", gap: 28, padding: "28px 0", position: "relative" }}>
              <div className="step-num">{s.num}</div>
              <div style={{ paddingTop: 12 }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--off-white)", marginBottom: 8, letterSpacing: "-0.02em" }}>{s.title}</h3>
                <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75 }}>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .step-num { width: 58px; height: 58px; flex-shrink: 0; border-radius: 50%; background: var(--surface2); border: 2px solid var(--violet); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 18px; font-weight: 800; color: var(--violet-light); position: relative; z-index: 1; transition: background 0.2s, border-color 0.2s, box-shadow 0.2s; }
        .step-item:hover .step-num { background: var(--violet); color: white; box-shadow: 0 0 24px rgba(108,63,197,0.5); }
      `}</style>
    </section>
  );
}
